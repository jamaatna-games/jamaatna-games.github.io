self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#13231f;color:#f4efe4;font-family:sans-serif;text-align:center;padding:60px 20px"><h1>ما فيه إنترنت 📶</h1><p>شيّك على اتصالك وارجع حدّث الصفحة.</p></body></html>', { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});
