/* مذاكرة — service worker.
   المستند والـJSON من الشبكة الأول، الأصول من الكاش، والأوديو بيتخزّن كامل.
   الـprecache بيحدّث الملفات اللي اتغيّرت بس (فهرس revisions)، مش الشل كله. */
var V = 'mzk-v34';
var AUDIO_CACHE = 'mzk-audio-v1';
/* كاش الشل ثابت الاسم: لو اتسمّى باسم النسخة، كل تحديث بينزّل الشل كله تاني. */
var SHELL_CACHE = 'mzk-shell-v1';
var REV_URL = './__rev_index__';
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
  "./assets/version.json",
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

function isAudio(url) { return /.(ogg|mp3|m4a|opus)$/i.test(url.pathname); }

function readRev(c) {
  return c.match(REV_URL).then(function (r) { return r ? r.json() : {}; }).catch(function () { return {}; });
}
function writeRev(c, idx) {
  return c.put(REV_URL, new Response(JSON.stringify(idx), { headers: { 'Content-Type': 'application/json' } })).catch(function () {});
}
/* بصمة الملف من الرد: ETag الأول، وبعده Last-Modified */
function revOf(res) {
  try {
    return res.headers.get('ETag') || res.headers.get('Last-Modified') || '';
  } catch (e) { return ''; }
}

/* التثبيت: طلب شرطي لكل مسار. اللي بصمته زي المخزّنة بيتخطّى من غير ما ينزل،
   واللي اتغيّر بيتنزّل ويتخزّن. ده اللي بيخلّي التحديث كيلوبايتات مش ميجابايت. */
function precache() {
  return caches.open(SHELL_CACHE).then(function (c) {
    return readRev(c).then(function (old) {
      var idx = {};
      var chain = Promise.resolve();
      SHELL.forEach(function (u) {
        chain = chain.then(function () {
          return c.match(u).then(function (have) {
            return fetch(u, { cache: 'no-cache' }).then(function (res) {
              if (!res || !res.ok) {
                if (have) { idx[u] = old[u] || ''; return; }
                throw new Error('precache missing: ' + u);
              }
              var rev = revOf(res);
              if (have && rev && old[u] === rev) { idx[u] = rev; return; }
              return c.put(u, res.clone()).then(function () { idx[u] = rev; });
            }).catch(function (err) {
              if (have) { idx[u] = old[u] || ''; return; }   /* أوفلاين وقت التثبيت */
              throw err;
            });
          });
        });
      });
      return chain.then(function () {
        /* مسارات اتشالت من القائمة: تتمسح من الكاش */
        return c.keys().then(function (reqs) {
          return Promise.all(reqs.map(function (r) {
            var u = r.url;
            if (/__rev_index__$/.test(u)) return;
            var rel = u.indexOf(self.registration.scope) === 0 ? './' + u.slice(self.registration.scope.length) : u;
            if (SHELL.indexOf(rel) >= 0) return;
            return c.delete(r).catch(function () {});
          }));
        }).then(function () { return writeRev(c, idx); });
      });
    });
  });
}

self.addEventListener('install', function (e) {
  e.waitUntil(precache().then(function () { return self.skipWaiting(); })
    .catch(function (err) {
      /* تثبيت فاشل: منمسحش الكاش القديم، النسخة الشغّالة تفضل شغّالة */
      throw err;
    }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    var old = ks.filter(function (k) { return k !== SHELL_CACHE && k !== AUDIO_CACHE; });
    /* ننقل اللي موجود في كاش النسخ القديمة للكاشين الجداد قبل المسح،
       فالتنزيلات اللي المستخدم دفعها ما تترميش. */
    return caches.open(SHELL_CACHE).then(function (sc) {
      return caches.open(AUDIO_CACHE).then(function (ac) {
        return Promise.all(old.map(function (k) {
          return caches.open(k).then(function (c) {
            return c.keys().then(function (reqs) {
              return Promise.all(reqs.map(function (r) {
                var aud = false;
                try { aud = isAudio(new URL(r.url)); } catch (err) {}
                var dst = aud ? ac : sc;
                return dst.match(r).then(function (already) {
                  if (already) return;
                  return c.match(r).then(function (res) {
                    if (!res || res.status !== 200) return;
                    return dst.put(r, res).catch(function () {});
                  });
                }).catch(function () {});
              }));
            });
          }).catch(function () {});
        }));
      });
    }).then(function () {
      return Promise.all(old.map(function (k) { return caches.delete(k); }));
    });
  }).then(function () { return self.clients.claim(); }));
});

/* ---- الأوديو: تخزين كامل، وفهرس للتنضيف بالعمر والحجم ---- */
var AUDIO_CAP = 700 * 1024 * 1024;
var AUDIO_MAX_AGE = 180 * 24 * 3600 * 1000;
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
/* الرد 206 (Range) مينفعش يتخزّن في Cache API — بيرمي TypeError.
   فاللي بيتخزّن تنزيل كامل من غير Range، مرة واحدة في الخلفية. */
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

  /* المستند والـJSON: الشبكة الأول والكاش احتياطي. */
  if (req.mode === 'navigate' || /.json$/i.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res && res.status === 200 && res.type !== 'opaque') {
        var copy = res.clone();
        caches.open(SHELL_CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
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

  /* الأوديو: الكاش الأول، والتنزيل الكامل جوّه waitUntil عشان ما يتقطعش. */
  if (isAudio(url)) {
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
        caches.open(SHELL_CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }); });
  }));
});
