// ميديكا — يحفظ ملفات التطبيق ليفتح بسرعة وبدون إنترنت.
// غيّر رقم الإصدار عند كل تحديث للملفات علشان الأجهزة تاخد النسخة الجديدة.
const VERSION = 'medica-v9';
const SHELL = ['./', './index.html', './config.js', './policies.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/favicon.svg'];
const STATIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // صفحات التطبيق: من الشبكة أولًا (علشان التحديثات توصل)، ومن المحفوظ لو مفيش نت
  if (req.mode === 'navigate') {
    // no-cache: يسأل السيرفر كل مرة بدل نسخة المتصفح القديمة (GitHub Pages بيخليها ١٠ دقايق)
    // لو الشبكة اتأخرت أكتر من ٣ ثواني نفتح بالنسخة المحفوظة على طول، والشبكة تكمل تحدّثها للمرة الجاية
    const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; });
    const saved = () => caches.match(req).then(r => r || caches.match('./index.html'));
    e.respondWith(new Promise(resolve => {
      let done = false;
      const timer = setTimeout(() => saved().then(r => { if (r && !done) { done = true; resolve(r); } }), 3000);
      net.then(res => { if (!done) { done = true; clearTimeout(timer); resolve(res); } })
        .catch(() => saved().then(r => { if (!done) { done = true; clearTimeout(timer); resolve(r || Response.error()); } }));
    }));
    e.waitUntil(net.catch(() => {}));
    return;
  }

  // ملف الربط config.js: من الشبكة أولًا علشان أي تعديل فيه يوصل فورًا
  if (url.origin === location.origin && url.pathname.endsWith('/config.js')) {
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req)));
    return;
  }

  // ملفات التطبيق والخطوط ومكتبة Firebase: من المحفوظ فورًا مع تحديثه في الخلفية
  if (url.origin === location.origin || STATIC_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
  }
  // باقي الطلبات (قاعدة البيانات وتسجيل الدخول) تمر مباشرة بدون حفظ
});
