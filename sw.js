/* مذاكرة — service worker: cache-first، كل المسارات نسبية
   الملف ده مولّد من build/gen_sw.js — متعدّلش بالإيد. */
var V = 'mzk-v22';
var AUDIO_CACHE = 'mzk-audio-v1';
/* قائمة الـprecache: مولّدة من الشجرة. الأوديو مش هنا — بيتخزّن عند الطلب. */
var SHELL = [
  "./",
  "./assets/app.js",
  "./assets/audio-engine.js",
  "./assets/content.css",
  "./assets/packs.js",
  "./assets/palettes.css",
  "./assets/quiz-engine.js",
  "./assets/shell.css",
  "./assets/styles.css",
  "./assets/update-ui.js",
  "./assets/update.css",
  "./data/comm-audio.js",
  "./data/comm.js",
  "./data/computing-audio.js",
  "./data/computing.js",
  "./data/electronics-audio.js",
  "./data/electronics-en.js",
  "./data/electronics-quiz-en.js",
  "./data/electronics.js",
  "./data/english-audio.js",
  "./data/english.js",
  "./data/math-audio.js",
  "./data/math.js",
  "./data/math0-audio.js",
  "./data/math0.js",
  "./data/packs-index.js",
  "./data/programming-audio.js",
  "./data/programming.js",
  "./data/qadaya-audio.js",
  "./data/qadaya.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./packs/comm/manifest.json",
  "./packs/computing/manifest.json",
  "./packs/electronics/manifest.json",
  "./packs/english/manifest.json",
  "./packs/index.json",
  "./packs/math/manifest.json",
  "./packs/math0/manifest.json",
  "./packs/programming/manifest.json",
  "./packs/qadaya/manifest.json"
];

function isAudio(url) { return /\.(ogg|mp3|m4a|opus)$/i.test(url.pathname); }

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    /* أي ملف أساسي ناقص = تركيب فاشل. قبل كده كان catch صامت، فالـSW بيتثبّت
       ناقص والتطبيق بيقع offline من غير ما حد يعرف. */
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function (err) {
        throw new Error('precache missing: ' + u);
      });
    }));
  }).then(function () { return self.skipWaiting(); })
    .catch(function (err) {
      /* تركيب فاشل: نمسح الكاش الناقص عشان مايفضلش زبالة على الجهاز */
      return caches.delete(V).then(function () { throw err; });
    }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    /* كاش الأوديو بيعيش عبر النسخ: التنزيل اللي المستخدم دفعه مايترميش مع كل تحديث */
    return Promise.all(ks.filter(function (k) { return k !== V && k !== AUDIO_CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type !== 'opaque') {
        var copy = res.clone();
        caches.open(isAudio(url) ? AUDIO_CACHE : V).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      if (req.mode === 'navigate') return caches.match('./index.html');
      return caches.match(req, { ignoreSearch: true });
    });
  }));
});
