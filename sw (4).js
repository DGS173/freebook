/* T-GANCHEHO : service worker.
   À CHAQUE nouvelle version de l'application, changez le numéro ci-dessous (v1.6 -> v1.7...) :
   les clients voient alors « Mise à jour disponible ». */
const VERSION = "tg-v1.10";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Page de l'application : on l'affiche tout de suite depuis la mémoire de l'appareil (rapide, même sans Internet)
   et on la rafraîchit en arrière-plan. Les appels au serveur (paiements, comptes) ne passent JAMAIS par ici. */
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (u.origin === location.origin) {
    if (/\/admin(-d1)?\.html$/.test(u.pathname)) return; // l'espace admin n'est jamais mis en mémoire
    e.respondWith(swr(r, r.mode === "navigate" ? "index.html" : null));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(swr(r)); // polices
});

async function swr(req, fallbackKey) {
  const cache = await caches.open(VERSION);
  const key = req.mode === "navigate" ? new Request(new URL("index.html", self.registration.scope).href) : req;
  const hit = await cache.match(key, { ignoreSearch: true });
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(key, res.clone()); return res; }).catch(() => null);
  if (hit) { net.catch(() => {}); return hit; }
  const res = await net;
  if (res) return res;
  const fb = fallbackKey && await cache.match(new URL(fallbackKey, self.registration.scope).href);
  return fb || new Response("Hors ligne", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    for (const c of l) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
