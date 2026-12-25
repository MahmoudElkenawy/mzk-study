/* مذاكرة — service worker: cache-first، كل المسارات نسبية */
var V = 'mzk-v11';
var SHELL = [
  './', './index.html',
  './assets/styles.css', './assets/palettes.css', './assets/shell.css', './assets/content.css',
  './assets/app.js', './assets/audio-engine.js', './assets/quiz-engine.js',
  './data/electronics.js', './data/electronics-en.js', './data/electronics-quiz-en.js',
  './data/electronics-audio.js', './data/math.js', './data/math-audio.js',
  './data/computing.js', './data/computing-audio.js', './data/comm.js', './data/programming.js',
  './data/english.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './audio/cmp-l01.ogg','./audio/cmp-l02.ogg','./audio/cmp-l03.ogg','./audio/cmp-l04.ogg','./audio/cmp-l05.ogg','./audio/cmp-l06.ogg','./audio/cmp-l07.ogg','./audio/mth-l01.ogg', './audio/mth-l02.ogg', './audio/mth-l03.ogg',
  './audio/mth-l04.ogg', './audio/mth-l05.ogg', './audio/mth-l06.ogg',
  './audio/mth-l07.ogg', './audio/mth-l08.ogg', './audio/mth-l09.ogg',
  './audio/el-l01.ogg',
  './audio/el-l02.ogg',
  './audio/el-l03.ogg',
  './audio/el-l04.ogg',
  './audio/el-l05.ogg',
  './audio/el-l06.ogg',
  './audio/el-l07.ogg',
  './audio/el-l08.ogg',
  './audio/el-l09.ogg',
  './audio/el-l10.ogg',
  './audio/el-l11.ogg',
  './audio/el-l12.ogg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    /* كل ملف لوحده: لو واحد ناقص الباقي يتخزّن برضه */
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; })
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
        caches.open(V).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      if (req.mode === 'navigate') return caches.match('./index.html');
      return caches.match(req, { ignoreSearch: true });
    });
  }));
});
