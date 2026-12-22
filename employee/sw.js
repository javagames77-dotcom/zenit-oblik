// Service worker PWA сотрудника: экран с кодом открывается без интернета
const CACHE = 'za-emp-v32';
const FILES = ['./', './index.html', './app.js', './crm.js', './crm-tasks.js', './crm-team.js', './crm-chats.js', './crm-mgr.js', './crm-driver.js', './manifest.webmanifest',
  '../shared/config.js', '../shared/i18n.js', '../shared/ui.js', '../shared/ui.css', '../shared/api.js',
  '../shared/zacrm-media.js', '../shared/zachat.js', '../shared/vendor/qrcode.js', '../shared/vendor/jsQR.js', '../shared/vendor/zxing/zxing-reader.js', '../shared/vendor/zxing/scanner.js', '../shared/vendor/zxing/zxing_reader.wasm', '../shared/logo.svg', '../shared/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && !k.startsWith('zacrm-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // API и шрифты — мимо кэша
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

// ---------- push-сповіщення CRM ----------
// Push приходить без вмісту: беремо адресу й токен, які зберіг застосунок, і забираємо текст із сервера.
async function crmAuth() { try { const r = await caches.match('/__zacrm_auth'); return r ? await r.json() : null; } catch (e) { return null; } }
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let items = [], unread = 0;
    const a = await crmAuth();
    if (a && a.api && a.token) {
      try {
        const r = await fetch(a.api + '/app', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ action: 'push_pull' }) });
        const j = await r.json(); if (j && j.success) { items = j.data.items || []; unread = j.data.unread || 0; }
      } catch (x) {}
    }
    const opt = { icon: '../shared/icon-192.png', badge: '../shared/icon-192.png', lang: 'uk' };
    if (!items.length) return self.registration.showNotification('Зеніт-Авто', Object.assign({ body: (a && a.lang === 'ru') ? 'Новое уведомление' : 'Нове сповіщення', tag: 'zacrm', data: { url: './#tasks' } }, opt));
    const n = items[0];
    if (n.chat_id) return self.registration.showNotification('Зеніт-Авто', Object.assign({ body: n.text, tag: 'zachat-' + n.chat_id, renotify: true,
      data: { url: './#chat-' + n.chat_id } }, opt));
    return self.registration.showNotification('Зеніт-Авто', Object.assign({ body: n.text + (unread > 1 ? ' (+' + (unread - 1) + ')' : ''), tag: 'zacrm', renotify: true,
      data: { url: n.task_id ? './#tasks-' + n.task_id : (/^(Новий рейс|Адреси й суми)/.test(n.text || '') ? './#drv' : './#tasks') } }, opt));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './#tasks', self.registration.scope).href;
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) { if (c.url.startsWith(self.registration.scope)) { try { await c.navigate(url); } catch (x) {} return c.focus(); } }
    return self.clients.openWindow(url);
  })());
});
