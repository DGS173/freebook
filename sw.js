/* Afreasy : service worker.
   À CHAQUE nouvelle version de l'application, changez le numéro ci-dessous (v1.6 -> v1.7...) :
   les clients voient alors « Mise à jour disponible ». */
const VERSION = "tg-v2.77";
const SHELL = ["./", "index.html", "market.html", "manifest.webmanifest", "icon-afz-192.png", "icon-afz-512.png", "icon-afz-maskable-512.png", "logo-mark.png", "logo-full.png", "gv2.js", "grp.js", "xmas.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(() => self.clients.matchAll({ type: "window" })).then(cs => Promise.all(cs.filter(c => c.visibilityState === "hidden").map(c => c.navigate(c.url).catch(() => {})))));
});

/* Page de l'application : on l'affiche tout de suite depuis la mémoire de l'appareil (rapide, même sans Internet)
   et on la rafraîchit en arrière-plan. Les appels au serveur (paiements, comptes) ne passent JAMAIS par ici. */
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (u.origin === location.origin) {
    if (r.mode === "navigate" && /\/(telecharger|copier)\.html$/.test(u.pathname)) return; // la page de téléchargement se charge toujours depuis le réseau
    if (/\.(mp4|webm)$/.test(u.pathname)) return; // les vidéos ne passent pas par la mémoire
    if (/\/admin[^/]*\.(html|js)$/.test(u.pathname)) return; // l'espace admin (page et scripts) n'est jamais mis en mémoire
    e.respondWith(swr(r, r.mode === "navigate" ? "index.html" : null));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(swr(r)); // polices
});

async function swr(req, fallbackKey) {
  const cache = await caches.open(VERSION);
  const mk = req.mode === "navigate" && /\/market\.html$/.test(new URL(req.url).pathname);
  const key = req.mode === "navigate" ? new Request(new URL(mk ? "market.html" : "index.html", self.registration.scope).href) : req;
  const hit = await cache.match(key, { ignoreSearch: true });
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(key, res.clone()); return res; }).catch(() => null);
  if (hit) { net.catch(() => {}); return hit; }
  const res = await net;
  if (res) return res;
  const fb = fallbackKey && await cache.match(new URL(fallbackKey, self.registration.scope).href);
  return fb || new Response("Hors ligne", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

/* Notifications sur l'écran du téléphone : le serveur envoie un simple « réveil » (sans texte) ;
   le message est lu sur le serveur puis affiché. Rien de sensible ne passe par le service de push. */
async function metaGet(k) { try { const r = await (await caches.open("tg-meta")).match(k); return r ? await r.text() : ""; } catch (e) { return ""; } }
async function metaSet(k, v) { try { await (await caches.open("tg-meta")).put(k, new Response(String(v))); } catch (e) {} }
const ICON = "icon-afz-192.png";
async function lire() {
  const api = await metaGet("api"), sub = await self.registration.pushManager.getSubscription(), shown = [];
  if (api && sub) {
    try {
      const after = Number(await metaGet("last")) || 0, afterb = Number(await metaGet("lastb")) || 0;
      /* le téléphone vient de se réveiller : le réseau peut mettre quelques secondes à revenir, on réessaie */
      const peek = async (a, b) => {
        for (let t = 0; t < 3; t++) {
          try { const r = await fetch(api, { method: "POST", body: JSON.stringify({ a: "pushPeek", endpoint: sub.endpoint, after: a, afterb: b }) }); const x = await r.json(); if (x && x.notes) return x; } catch (e) {}
          await new Promise(ok => setTimeout(ok, 1500 * (t + 1)));
        }
        return { notes: [], bc: [] };
      };
      let j = await peek(after, afterb);
      if (!(j.notes || []).length && !(j.bc || []).length && after) j = await peek(0, afterb); // rien de neuf : on reprend les messages des 15 dernières minutes
      let max = after;
      for (const n of (j.notes || [])) {
        max = Math.max(max, n.id);
        const ride = n.kind === "ride", call = n.kind === "call"; // course de livraison ou appel entrant : alerte longue, reste affichée jusqu'à ce qu'on la touche
        if (call) { try { for (const c of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) c.postMessage({ call: 1 }); } catch (e) {} } // l'application ouverte fait sonner l'appel tout de suite
        shown.push(self.registration.showNotification(n.title, Object.assign({ body: n.body, icon: ICON, badge: ICON, vibrate: ride ? [600, 250, 600, 250, 600, 250, 600, 250, 600] : call ? [800, 300, 800, 300, 800, 300, 800, 300, 800] : [140, 70, 140], tag: ride ? "tg-ride" : call ? "tg-call" : "tg-n" + n.id, data: { url: n.url || ("?n=" + n.id) } }, ride || call ? { requireInteraction: true, renotify: true } : {})));
      }
      if (max > after) await metaSet("last", max);
      let maxb = afterb;
      for (const n of (j.bc || [])) { maxb = Math.max(maxb, n.id); shown.push(self.registration.showNotification(n.title, { body: n.body, icon: ICON, badge: ICON, vibrate: [140, 70, 140], tag: "tg-b" + n.id, data: { url: n.url } })); }
      if (maxb > afterb) await metaSet("lastb", maxb);
    } catch (e) {}
  }
  await Promise.all(shown);
  if (!shown.length) { // le navigateur exige une notification visible à chaque réveil : on n'en ajoute une que s'il n'y en a pas déjà
    const ex = await self.registration.getNotifications();
    if (!ex.length) await self.registration.showNotification("Afreasy", { body: "Vous avez un nouveau message. Touchez pour l’ouvrir.", icon: ICON, badge: ICON, vibrate: [140, 70, 140], tag: "tg-generic", data: { url: "?n=1" } });
  }
}
self.addEventListener("push", e => { e.waitUntil(lire()); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    const chat = /[?&](chat|call)=/.test(url);
    for (const c of l) if ("focus" in c) {
      if (chat && "navigate" in c) { try { return c.navigate(url).then(x => (x || c).focus()).catch(() => self.clients.openWindow(url)); } catch (e) {} }
      c.postMessage({ open: "notif" }); return c.focus();
    }
    return self.clients.openWindow(url);
  }));
});
