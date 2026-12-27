/* مذاكرة — service worker: cache-first، كل المسارات نسبية
   الملف ده مولّد من build/gen_sw.js — متعدّلش بالإيد. */
var V = 'mzk-v26';
var AUDIO_CACHE = 'mzk-audio-v1';
/* قائمة الـprecache: مولّدة من الموقع الحقيقي (https://mahmoudelkenawy.github.io/mzk-study) ومتحققة بـHEAD. الأوديو مش هنا — بيتخزّن عند الطلب. */
var SHELL = [
  "./",
  "./assets/app.js",
  "./assets/audio-engine.js",
  "./assets/packs-index.js",
  "./assets/packs.js",
  "./assets/palettes.css",
  "./assets/quiz-engine.js",
  "./assets/styles.css",
  "./assets/update-ui.js",
  "./assets/update.css",
  "./data/comm-audio.js",
  "./data/comm.js",
  "./data/computing-audio.js",
  "./data/computing.js",
  "./data/eco-audio.js",
  "./data/eco.js",
  "./data/electronics-audio.js",
  "./data/electronics-en.js",
  "./data/electronics-quiz-en.js",
  "./data/electronics.js",
  "./data/english-audio.js",
  "./data/english.js",
  "./data/infosys-audio.js",
  "./data/infosys.js",
  "./data/math-audio.js",
  "./data/math.js",
  "./data/math0-audio.js",
  "./data/math0.js",
  "./data/math1-audio.js",
  "./data/math1.js",
  "./data/prog-audio.js",
  "./data/prog.js",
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
  "./packs/cs/manifest.json",
  "./packs/eco/manifest.json",
  "./packs/electronics/manifest.json",
  "./packs/eng/manifest.json",
  "./packs/english/manifest.json",
  "./packs/index.json",
  "./packs/infosys/manifest.json",
  "./packs/math/manifest.json",
  "./packs/math0/manifest.json",
  "./packs/math1/manifest.json",
  "./packs/ml/manifest.json",
  "./packs/prog/manifest.json",
  "./packs/programming/manifest.json",
  "./packs/qadaya/manifest.json"
];

function isAudio(url) { return /\.(ogg|mp3|m4a|opus)$/i.test(url.pathname); }

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    /* أي ملف أساسي ناقص = تركيب فاشل، ومفيش catch صامت يخبّي الغلط. */
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {
        throw new Error('precache missing: ' + u);
      });
    }));
  }).then(function () { return self.skipWaiting(); })
    .catch(function (err) {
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
