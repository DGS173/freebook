/* TONTINE GANCHEHO : service worker. Réseau d'abord (toujours la dernière version), cache en secours hors ligne.
   MISE À JOUR : à chaque nouvelle version de l'application, changez la valeur de V ci-dessous (et APP_VERSION dans index.html).
   Les téléphones affichent alors « Mise à jour disponible ». */
const V = '2026-12-16-3';
const C = 'tg-' + V;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'icon-192.png'])).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // jamais les appels API ni les paiements
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
/* Notifications : clic = ouvre l'application ; « push » prêt pour les notifications serveur (étape suivante) */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { for (const c of l) if ('focus' in c) return c.focus(); return clients.openWindow('./'); }));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'TONTINE GANCHEHO', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'tg' }));
});
