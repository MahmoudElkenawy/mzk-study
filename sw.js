/* مذاكرة — service worker: المستند والـJSON من الشبكة الأول، والأصول من الكاش،
   والأوديو بيتخزّن كامل ويتنقّل بين النسخ. كل المسارات نسبية.
   الملف ده مولّد من build/gen_sw.js — متعدّلش بالإيد. */
var V = 'mzk-v31';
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
    var old = ks.filter(function (k) { return k !== V && k !== AUDIO_CACHE; });
    /* الأوديو اللي اتنزّل قبل التحديث ساكن في كاش النسخة القديمة: بننقله لكاش
       الأوديو الأول، وبعدين نمسح القديم. من غير النقل ده، أول تحديث بيرمي
       كل محاضرة نزّلها المستخدم. */
    return Promise.all(old.map(function (k) {
      return caches.open(k).then(function (c) {
        return c.keys().then(function (reqs) {
          var auds = reqs.filter(function (r) {
            try { return isAudio(new URL(r.url)); } catch (err) { return false; }
          });
          if (!auds.length) return;
          return caches.open(AUDIO_CACHE).then(function (ac) {
            return Promise.all(auds.map(function (r) {
              return c.match(r).then(function (res) {
                if (!res || res.status !== 200) return;
                return ac.put(r, res).catch(function () {});
              }).catch(function () {});
            }));
          });
        });
      }).catch(function () {});
    })).then(function () {
      return Promise.all(old.map(function (k) { return caches.delete(k); }));
    });
  }).then(function () { return self.clients.claim(); }));
});

/* ---- الأوديو: تخزين كامل، وفهرس للتنضيف بالعمر والحجم ---- */
var AUDIO_CAP = 700 * 1024 * 1024;          /* أقصى حجم لكاش الأوديو */
var AUDIO_MAX_AGE = 180 * 24 * 3600 * 1000; /* وأقدم من كده بيتشال */
var IDX_URL = './__audio_index__';

function readIdx() {
  return caches.open(AUDIO_CACHE).then(function (c) {
    return c.match(IDX_URL).then(function (r) { return r ? r.json() : {}; })
      .catch(function () { return {}; });
  }).catch(function () { return {}; });
}
function writeIdx(idx) {
  return caches.open(AUDIO_CACHE).then(function (c) {
    return c.put(IDX_URL, new Response(JSON.stringify(idx), { headers: { 'Content-Type': 'application/json' } }));
  }).catch(function () {});
}
/* التنضيف: بالعمر الأول، وبعدين الأقدم لحد ما الحجم يرجع تحت السقف */
function pruneAudio() {
  return readIdx().then(function (idx) {
    var now = Date.now(), keys = Object.keys(idx), total = 0;
    keys.forEach(function (k) { total += (idx[k] && idx[k].s) || 0; });
    var drop = [];
    keys.sort(function (a, b) { return ((idx[a] && idx[a].t) || 0) - ((idx[b] && idx[b].t) || 0); });
    keys.forEach(function (k) {
      var e = idx[k] || {};
      if (now - (e.t || 0) > AUDIO_MAX_AGE || total > AUDIO_CAP) { drop.push(k); total -= e.s || 0; }
    });
    if (!drop.length) return;
    return caches.open(AUDIO_CACHE).then(function (c) {
      return Promise.all(drop.map(function (k) {
        delete idx[k];
        return c.delete(k).catch(function () {});
      })).then(function () { return writeIdx(idx); });
    });
  }).catch(function () {});
}
/* الرد 206 (Range) مينفعش يتخزّن في Cache API — بيرمي TypeError. فاللي بيتخزّن
   هو تنزيل كامل من غير Range، وبيتعمل مرة واحدة في الخلفية. */
function cacheWholeAudio(req) {
  var href;
  try { href = new URL(req.url).href; } catch (err) { return Promise.resolve(); }
  return caches.open(AUDIO_CACHE).then(function (c) {
    return c.match(href).then(function (hit) { if (hit) return; return storeWholeAudio(href); });
  }).catch(function () {});
}
function storeWholeAudio(href) {
  return fetch(new Request(href, { cache: 'no-store', credentials: 'same-origin' })).then(function (res) {
    if (!res || res.status !== 200 || res.type === 'opaque') return;
    var len = +(res.headers.get('Content-Length') || 0);
    var copy = res.clone();
    return caches.open(AUDIO_CACHE).then(function (c) {
      return c.put(href, copy).then(function () {
        return readIdx().then(function (idx) {
          idx[href] = { t: Date.now(), s: len };
          return writeIdx(idx).then(pruneAudio);
        });
      });
    });
  }).catch(function () {});
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  /* المستند والـJSON: الشبكة الأول والكاش احتياطي. قبل كده كانوا كاش أول،
     فالفهرس وmanifests الباكات كانوا بيقعدوا على نسخة قديمة أبدًا. */
  if (req.mode === 'navigate' || /.json$/i.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res && res.status === 200 && res.type !== 'opaque') {
        var copy = res.clone();
        caches.open(V).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
      });
    }));
    return;
  }

  /* الأوديو: الكاش الأول، والتنزيل الكامل بيبدأ في الخلفية أول مرة */
  if (isAudio(url)) {
    /* التنزيل الكامل لازم يمشي جوّه waitUntil، وإلا الـSW بيتقفل بعد الرد
       والتنزيل بيتقطع في النص. وcacheWholeAudio بيرجع فورًا لو الملف متخزّن. */
    e.waitUntil(cacheWholeAudio(req));
    e.respondWith(caches.match(url.href).then(function (hit) {
      if (hit) return hit;
      return fetch(req).catch(function () { return caches.match(url.href); });
    }));
    return;
  }

  /* الباقي: أصول ثابتة، كاش أولًا */
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type !== 'opaque') {
        var copy = res.clone();
        caches.open(V).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }); });
  }));
});
