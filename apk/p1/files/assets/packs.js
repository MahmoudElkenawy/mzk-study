/* assets/packs.js — باكات المواد + نسخ كل مادة.
   الموقع بيحمّل مواد المنهج كاملة، فالباكس كلها موجودة والملف ده مالوش أي تأثير.
   في التطبيق الرقيق: أي مادة ملفاتها مش على الجهاز بتظهر بحالة «محتاجة تنزيل»
   بدل صفحة مكسورة، واللودر بيحقن سكربتات الباك بترتيب المانيفست.
   الصفحة مش بتنزّل بنفسها: الحاوية (native) هي اللي بتنزّل، والصفحة بتسأل وبتستقبل التقدم.

   النسخ: كل مادة ليها فهرس نسخ (versions.json). النسخة الأخيرة بتتحمّل عادي،
   والقديمة بتتحمّل لما تفتحها بس. الصفحة بتحفظ تقدم كل نسخة لوحدها.

   العقد مع الحاوية (كله اختياري، وكل نداء ملفوف):
     window.MzkPacks.versions(id)          -> [{version, at, bytes, counts, entry, files, manifest, notes}] أو JSON string
     window.MzkPacks.status(id, version)   -> {state:"present"|"absent"|"downloading"|"preparing", version, bytes, done, total, pct, message}
     window.MzkPacks.download(id, version) -> true/false
     window.MzkPacks.remove(id, version)   -> true/false
     window.MzkPacks.manifest(id, version) -> مانيفست النسخة (JSON أو object) — اختياري
     window.MzkPackProgress(jsonString)    -> (phase: start|progress|done|error, id, version, done, total, pct)
   الرد من status لازم يحتوي version، وإلا الصفحة بتعتبر الحاوية مش عارفة النسخ
   وبتقول للمستخدم إن النسخ القديمة محتاجة تحديث التطبيق.
*/
(function () {
  'use strict';

  var IDX = window.PACKS_INDEX || { packs: [] };
  /* لازم الكائنات دي تكون موجودة قبل app.js، عشان app.js يقرا نفس الكائنات */
  window.STUDY = window.STUDY || { subjects: [] };
  if (!window.STUDY.subjects) window.STUDY.subjects = [];
  window.STUDY_EN = window.STUDY_EN || {};
  window.STUDY_EN_QUIZ = window.STUDY_EN_QUIZ || {};
  window.STUDY_EN_TITLES = window.STUDY_EN_TITLES || {};

  var byId = {};
  (IDX.packs || []).forEach(function (p) { byId[p.id] = p; });

  var catalogs = {};    /* id -> [rec] مرتبة من الأحدث */
  var catFetched = {};  /* id -> 1 لما versions.json يوصل فعلًا */
  var catPending = {};  /* id -> 1 وفيه محاولة شغالة */
  var manifests = {};   /* id@v -> manifest */
  var dl = {};          /* id@v -> {phase, done, total, pct} */
  var loading = {};     /* id@v -> Promise */
  var loaded = {};      /* id -> النسخة المحقونة دلوقتي */
  var gone = {};        /* id@v اللي اتشالت من الجهاز في الجلسة دي */

  function subs() { return window.STUDY.subjects; }
  function findSubj(id) {
    var a = subs();
    for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
    return null;
  }
  function info(id) { return byId[id] || null; }

  /* ---------------- المؤسسات ----------------
     الكتالوج هو اللي بيقول فيه كام مؤسسة واسم كل واحدة (institutions)،
     وكل باك بيقول تبع مين (inst). مفيش رقم مكتوب في الكود: لو الكتالوج
     مالوش مؤسسات خالص، بنعمل مؤسسة واحدة فيها كل المواد فمفيش حاجة تختفي،
     وأي مادة من غير inst بتقع في أول مؤسسة. */
  var FALLBACK_INST = { id: "mansoura", name: "جامعة المنصورة", open: true };
  function institutions() {
    var raw = (IDX.institutions || []).filter(function (x) { return x && x.id; });
    var out = raw.map(function (x) {
      return {
        id: String(x.id),
        name: String(x.name || x.short || x.id),
        open: !!x.open,
        empty: x.empty ? String(x.empty) : ""
      };
    });
    return out.length ? out : [{ id: FALLBACK_INST.id, name: FALLBACK_INST.name, open: true, empty: "" }];
  }
  function instOf(id) {
    var list = institutions();
    var p = info(id) || {};
    var k = p.inst || p.institution || "";
    for (var i = 0; i < list.length; i++) if (list[i].id === k) return k;
    return list[0].id;
  }
  /* الحاوية الحقيقية مبتعرّفش MzkPacks خالص: سطحها اسمه MzkContent، وفيه
     downloadVersion/removeVersion بدل download/remove. قبل كده bridge() كانت
     بترجّع null، فزرار التنزيل ما كانش بيترسم أصلًا ومافيش أي رسالة.
     MzkPacks بتفضل الأول: لو حاوية جديدة ظهرت بالاسم ده، هي اللي تكسب. */
  /* الجسر بيعلن بس اللي الحاوية عندها فعلًا. قبل كده كان بيلفّ downloadVersion
     وremoveVersion على طول، فلو واحدة منهم ناقصة، status() تفضل تقول
     canDownload: true (لأنها بتسأل هل b.download دالة)، وdownload() ترمي جوه
     try، وترجع false من غير أي رسالة ولا حالة — زرار بيتضغط وما يعملش حاجة. */
  function contentBridge() {
    var c = window.MzkContent;
    if (!c || typeof c !== 'object') return null;
    var out = { __adapter: 'MzkContent' };
    if (typeof c.versions === 'function') out.versions = function (id) { return c.versions(id); };
    if (typeof c.status === 'function') out.status = function (id, v) { return c.status(id, v); };
    if (typeof c.manifest === 'function') out.manifest = function (id, v) { return c.manifest(id, v); };
    if (typeof c.downloadVersion === 'function') out.download = function (id, v) { return c.downloadVersion(id, v); };
    if (typeof c.removeVersion === 'function') out.remove = function (id, v) { return c.removeVersion(id, v); };
    if (typeof c.verify === 'function') out.verify = function (id) { return c.verify(id); };
    return out;
  }
  function bridge() { return window.MzkPacks || contentBridge(); }
  function nameOf(id) {
    var p = info(id);
    if (p && p.name) return p.name;
    for (var i = 0; i < subs().length; i++) if (subs()[i].id === id) return subs()[i].name;
    return '';
  }
  function key(id, v) { return id + '@' + v; }
  /* ممنوع نخترع رقم نسخة: لو الفهرس مش عارف المادة، بنرجّع 0 وبنرفض التنزيل
     برسالة واضحة. قبل كده كان بيرجّع 1، فالحاوية كانت بتتطلب نسخة مش موجودة
     والزرار يبان كأنه بيعمل حاجة وهو بيطلب حاجة غلط. */
  function latestOf(id) {
    var p = info(id);
    if (p && +p.version) return +p.version;
    var cat = catalog(id);
    for (var i = 0; i < cat.length; i++) if (cat[i] && +cat[i].version) return +cat[i].version;
    return 0;
  }
  function pctOf(done, total, pct) {
    if (total > 0) return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
    if (typeof pct === 'number' && isFinite(pct)) return Math.max(0, Math.min(100, Math.round(pct)));
    return -1;
  }
  function callBridge(fn, args) {
    var b = bridge();
    if (!b || typeof b[fn] !== 'function') return null;
    try {
      var r = b[fn].apply(b, args);
      if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e) { /* سيبها string */ } }
      return r;
    } catch (e) { return null; }
  }

  /* مادة معروفة من الفهرس لكن ملفاتها مش موجودة: بنحط كائن ناقص بدل ما تختفي */
  function packOf(p) { return { version: p.version, bytes: p.bytes || 0, counts: p.counts || {} }; }
  function ensurePlaceholder(p) {
    var s = findSubj(p.id);
    if (s) { if (!s.pack) s.pack = packOf(p); return; }
    subs().push({
      id: p.id, name: p.name || p.id, en: p.en || '', short: p.short || '', color: p.color || '',
      desc: p.desc || '', ready: false, installed: false, lectures: [], pack: packOf(p)
    });
  }
  (IDX.packs || []).forEach(function (p) { try { ensurePlaceholder(p); } catch (e) {} });

  /* ---------------- فهرس النسخ ---------------- */
  function recFromIndex(p) {
    return {
      version: +p.version || 1, at: p.at || '', bytes: +p.bytes || 0, counts: p.counts || {},
      notes: p.notes || '', entry: p.entry || null, files: p.files || null,
      manifest: p.manifest || ('packs/' + p.id + '/manifest.json')
    };
  }
  function normalizeRec(id, r) {
    var v = +r.version;
    return {
      version: v, at: r.at || r.date || '', bytes: +r.bytes || 0, counts: r.counts || {},
      notes: r.notes || r.note || '', entry: r.entry || null, files: r.files || null,
      manifest: r.manifest || ('packs/' + id + (v === latestOf(id) ? '' : '/v' + v) + '/manifest.json')
    };
  }
  function sortRecs(list) {
    return list.sort(function (a, b) { return b.version - a.version; });
  }
  function catalog(id) {
    if (catalogs[id]) return catalogs[id];
    var p = info(id);
    var byVer = {};
    var order = [];
    /* 1) المنشور أولًا: كل النسخ اللي على السيرفر، مش اللي على جهازه بس.
       ده اللي بيخلّي صفحة النسخ تعرض نسخة ٥ جنب نسخة ٣ اللي عنده. */
    if (p && p.versions && p.versions.length) {
      p.versions.forEach(function (r) {
        var rec = normalizeRec(id, r);
        if (!r.manifest && r.version == p.version && p.manifest) rec.manifest = p.manifest;
        byVer[rec.version] = rec; order.push(rec.version);
      });
    }
    /* 2) الحاوية: بتضيف حالة الجهاز لكل نسخة (وحتى نسخة مش في الفهرس) */
    var raw = callBridge('versions', [id]);
    var list = raw && (raw.versions || raw);
    if (list && list.length) {
      list.forEach(function (r) {
        var rec = normalizeRec(id, r);
        if (byVer[rec.version]) {
          /* بنكمّل الناقص من بيانات الجهاز، من غير ما نمسح المنشور */
          var have = byVer[rec.version];
          for (var k in rec) if (rec[k] !== undefined && rec[k] !== null && rec[k] !== '') have[k] = rec[k];
        } else {
          byVer[rec.version] = rec; order.push(rec.version);
        }
      });
    }
    if (order.length) {
      catalogs[id] = sortRecs(order.map(function (v) { return byVer[v]; }));
      return catalogs[id];
    }
    /* 3) مفيش حاجة: نسخة واحدة من الفهرس، وبنحاول نجيب versions.json في الخلفية */
    catalogs[id] = p ? [recFromIndex(p)] : [];
    fetchCatalog(id);
    return catalogs[id];
  }
  /* الموقع: لو فيه versions.json منشور، بنقراه ونحدّث الفهرس */
  /* العلم بيتحط لما الطلب ينجح بس: قبل كده كان بيتحط قبل الطلب، فطلب واحد
     بيفشل كان بيقفل فهرس نسخ المادة لباقي الجلسة — من غير إعادة محاولة ومن
     غير رسالة. دلوقتي: محاولة تانية بعد ثانيتين، والعلم على النجاح. */
  function fetchCatalog(id, attempt) {
    if (catFetched[id] || catPending[id]) return;
    catPending[id] = 1;
    var again = function () {
      catPending[id] = 0;
      if ((attempt || 0) >= 1) return;
      setTimeout(function () { fetchCatalog(id, (attempt || 0) + 1); }, 2000);
    };
    var url = 'packs/' + id + '/versions.json';
    var pr;
    try { pr = fetch(url, { cache: 'no-store' }); } catch (e) { again(); return; }
    if (!pr || typeof pr.then !== 'function') { catPending[id] = 0; return; }
    pr.then(function (r) { return r && r.ok ? r.json() : null; }).then(function (j) {
      catPending[id] = 0;
      catFetched[id] = 1;
      var list = j && (j.versions || j);
      if (!list || !list.length) return;
      catalogs[id] = sortRecs(list.map(function (r) { return normalizeRec(id, r); }));
      try { window.dispatchEvent(new CustomEvent('mzk-catalog', { detail: { id: id } })); } catch (e) {}
    }).catch(function () { again(); });
  }
  function recOf(id, v) {
    var c = catalog(id);
    for (var i = 0; i < c.length; i++) if (+c[i].version === +v) return c[i];
    return null;
  }

  /* ---------------- الحالة ---------------- */
  function loadedVer(id) {
    if (loaded[id]) {
      if (gone[key(id, loaded[id])]) { loaded[id] = 0; return 0; }
      return +loaded[id];
    }
    /* الويب: الصفحة بتحمّل النسخة الأخيرة بنفسها من غير حقن */
    var s = findSubj(id);
    if (s && s.lectures && s.lectures.length) { loaded[id] = latestOf(id); return loaded[id]; }
    return 0;
  }
  function present(id) { return !!loadedVer(id); }

  function status(id, v) {
    var latest = latestOf(id);
    v = +v || latest;
    var rec = recOf(id, v) || {};
    var bytes = +rec.bytes || 0;
    var b = bridge();
    var canRemove = !!(b && typeof b.remove === 'function');

    if (loadedVer(id) === v) {
      return { state: 'present', version: v, bytes: bytes, done: 0, total: 0, pct: -1,
        canDownload: false, canDelete: v !== latest && canRemove, canLoad: false, message: '' };
    }

    var r = callBridge('status', [id, v]);
    if (r && r.state) {
      var echo = (r.version == null) ? null : +r.version;
      var stEarly = String(r.state).toLowerCase();
      /* حاوية ما بترجّعش رقم النسخة: لو قالت «موجودة» بنصدّقها (الملفات موجودة
         فعلًا)، ولو ما عرفناش نحددها بنقول كده بدل صف من غير أي زرار ولا سبب. */
      if (echo == null && v !== latest && stEarly !== 'present' && stEarly !== 'installed' && stEarly !== 'ready') {
        return { state: 'absent', version: v, bytes: bytes, done: 0, total: bytes, pct: -1,
          canDownload: typeof b.download === 'function', canDelete: false, canLoad: false,
          reason: 'container',
          msg: 'التطبيق مش عارف يحدد حالة النسخة دي. جرّب تفتحها، ولو ما فتحتش، نزّلها من جديد.',
          message: 'التطبيق مش عارف يحدد حالة النسخة دي. جرّب تفتحها، ولو ما فتحتش، نزّلها من جديد.' };
      }
      var st = stEarly;
      var done = +r.done || 0, total = +r.total || bytes;
      var local = dl[key(id, v)] || {};
      /* حراسة الوقوف: «بتنزّل» مش حالة دايمة. لو الحاوية قالت تمام وبعدها
         مفيش أول بايت في ٨ ثواني، أو مفيش حركة في ٢٠ ثانية، بنعلن خطأ باسم
         وسبب — بدل ما الشاشة تقعد على «يتم التنزيل» لحد آخر اليوم. */
      if (st === 'absent' && (local.phase === 'start' || local.phase === 'progress')) {
        var now0 = Date.now();
        if (!local.t0) local.t0 = now0;
        if (!local.lastMove) local.lastMove = now0;
        /* الحركة بتتقاس بأرقام الحاوية، مش بأرقامنا إحنا: قبل كده الـstatus
           كانت بترجّع done من السجل المحلي، فالمراقب كان بيقارن الرقم بنفسه
           وما يشوفش حركة أبدًا. */
        if (done && done !== local.done) { local.done = done; local.lastMove = now0; }
        if (total && total !== local.total) { local.total = total; }
        var rpct = pctOf(done, total, r.pct);
        if (rpct >= 0 && rpct !== local.pct) { local.pct = rpct; local.lastMove = now0; }
        var t0 = +local.t0;
        var lm = +local.lastMove;
        var stalled = (local.phase === 'start')
          ? (now0 - t0 > 8000 && !(+local.done > 0))
          : (now0 - lm > 20000);
        if (stalled) {
          local.message = (local.phase === 'start')
            ? 'مفيش رد من خدمة التنزيل. جرّب تاني.'
            : 'التنزيل واقف من غير ما يتحرك. جرّب تاني.';
          local.phase = 'error';
          stopPoll(id, v);
        }
      }
      if (st === 'absent' && local.phase === 'error') {
        return { state: 'error', version: v, bytes: bytes, done: 0, total: bytes, pct: -1,
          canDownload: typeof b.download === 'function', canDelete: false, canLoad: false,
          msg: local.message || '', message: local.message || '' };
      }
      if (st === 'absent' && (local.phase === 'start' || local.phase === 'progress')) {
        var lt = +local.total || bytes;
        return { state: 'downloading', version: v, bytes: bytes, done: +local.done || 0, total: lt,
          pct: (local.pct >= 0 ? local.pct : pctOf(+local.done || 0, lt, -1)),
          canDownload: typeof b.download === 'function',
          canDelete: false, canLoad: false, message: '', warn: local.warn || '' };
      }
      return {
        state: st, version: v, bytes: +r.bytes || bytes, done: done, total: total,
        pct: pctOf(done, total, r.pct),
        canDownload: typeof b.download === 'function',
        canDelete: v !== latest && canRemove && st === 'present',
        canLoad: false, message: r.message || ''
      };
    }

    /* فيه حاوية بس ما رجّعتش رد مفهوم: ده مش موقع، ده عطل. الفرع اللي تحت
       كان بيقول «إحنا على الموقع» وبيعرض «افتح النسخة»، فالزرار كان يحاول
       يحقن ملفات من الشبكة جوه تطبيق ويعمل حاجة غير مرئية. */
    if (b) {
      return { state: 'error', version: v, bytes: bytes, done: 0, total: bytes, pct: -1,
        canDownload: typeof b.download === 'function', canDelete: false, canLoad: false,
        msg: 'التطبيق ما ردّش على طلب حالة النسخة. اضغط «حاول تاني»، ولو كررت، اقفل التطبيق وافتحه.',
        message: 'التطبيق ما ردّش على طلب حالة النسخة. اضغط «حاول تاني»، ولو كررت، اقفل التطبيق وافتحه.' };
    }
    /* مفيش حاوية خالص: إحنا على الموقع، وملفات النسخة متاحة على السيرفر */
    return { state: 'absent', version: v, bytes: bytes, done: 0, total: bytes, pct: -1,
      canDownload: false, canDelete: false, canLoad: true, reason: 'web', message: '' };
  }

  /* ---------------- التنزيل ---------------- */
  function download(id, v) {
    var b = bridge();
    if (!b || typeof b.download !== 'function') {
      /* مفيش حاوية نفهمها: بنقول للمستخدم بالعربي بدل false ساكتة */
      var k0 = key(id, +v || latestOf(id));
      dl[k0] = { phase: 'error', done: 0, total: 0,
        message: (window.MzkContent || window.MzkPacks)
          ? 'الحاوية دي مش بتفهم طلب التنزيل. حدّث التطبيق وجرّب تاني.'
          : 'التنزيل بيشتغل جوه تطبيق الأندرويد. إنت دلوقتي على نسخة الويب.' };
      notifyPack(id);
      return false;
    }
    var latest = latestOf(id);
    v = +v || latest;
    if (!v) {
      /* مفيش رقم نسخة معروف: منطلبش من الحاوية حاجة عشوائية */
      var kk = key(id, 0);
      dl[kk] = { phase: 'error', done: 0, total: 0,
        message: 'مش عارف أنهي نسخة أنزّلها لمادة «' + (nameOf(id) || id) + '». افتح صفحة النسخ وجرّب تاني.' };
      notifyPack(id);
      return false;
    }
    try { if (window.console && console.log) console.log('[mzk] download', id, 'v' + v); } catch (e) {}
    /* الحاوية ممكن ترجّع true، أو مفيش حاجة (void)، أو Promise. !! على القيمة
       كان بيعتبر void فشل، فما بيتعملش سجل تنزيل ولا مراقب، وopen() تقع على
       «مش متاحة» — نفس شكل الزرار الميّت. الفشل الحقيقي هو false صريحة. */
    var ok = false, r = null;
    try { r = b.download(id, v); ok = (r !== false); } catch (e) { ok = false; r = null; }
    if (r && typeof r.then === 'function') {
      var stopWith = function (msg) {
        var kk = key(id, v);
        var rec = dl[kk] || (dl[kk] = { done: 0, total: 0 });
        rec.phase = 'error';
        rec.message = msg;
        stopPoll(id, v);
        notifyPack(id);
      };
      r.then(function (res) {
        /* وعد رجع false: الحاوية رفضت الطلب بهدوء. قبل كده كنا بنسيب السجل
           على start لحد ما حراسة الوقوف تقولها بعد ٨ ثواني. */
        if (res === false) stopWith('التنزيل ما بدأش في التطبيق. جرّب تاني بعد شوية.');
      }, function (err) {
        stopWith((err && err.message) ? String(err.message)
          : 'التنزيل ما بدأش في التطبيق. جرّب تاني بعد شوية.');
      });
    }
    if (ok) {
      var rec = recOf(id, v) || {};
      dl[key(id, v)] = { phase: 'start', done: 0, total: +rec.bytes || 0,
        t0: Date.now(), lastMove: Date.now() };
      notifyPack(id);   /* من غير كده الشاشة بتفضل واقفة لحد ما يوصل حدث من الحاوية */
      startPoll(id, v); /* وبنقيس التقدم بسؤال الحاوية، مش باستنظار أحداث */
    }
    return ok;
  }

  function remove(id, v) {
    var b = bridge();
    if (!b || typeof b.remove !== 'function') return false;
    v = +v || latestOf(id);
    /* نوع الإرجاع مش موثّق: true / void / Promise. بنقبل أي حاجة غير false
       صريحة، ولو رجع Promise واترفض، بنرجّع العلامة اللي حطّيناها — قبل كده
       النسخة كانت تختفي من القايمة وهي لسه على الجهاز. */
    var ok = false, r = null;
    var prevLoaded = loaded[id];   /* بنفكره عشان نرجّعه لو المسح فشل */
    try { r = b.remove(id, v); ok = (r !== false); } catch (e) { ok = false; r = null; }
    var undo = function () {
      delete gone[key(id, v)];
      if (prevLoaded) loaded[id] = prevLoaded;
      var rec = dl[key(id, v)];
      if (rec) { rec.phase = 'error'; rec.message = 'المسح ما نجحش. جرّب تاني.'; }
      notifyPack(id);
    };
    if (ok) {
      gone[key(id, v)] = 1;
      if (loaded[id] === +v) loaded[id] = 0;   /* الملفات اتشالت: الحالة بقت «مش على الجهاز» */
      if (r && typeof r.then === 'function') {
        /* وعد ممكن يرفض أو يرجّع false. الاتنين معناهم إن النسخة لسه على
           الجهاز، فلازم loaded[id] يرجع زي ما كان — قبل كده كان بيفضل صفر،
           فالمادة تبان مش منزّلة ومحتواها موجود. */
        r.then(function (res) { if (res === false) undo(); }, undo);
      }
    }
    return ok;
  }

  /* ---------------- الحقن ---------------- */
  function getManifest(id, v) {
    var k = key(id, v);
    if (manifests[k]) return Promise.resolve(manifests[k]);
    var r = callBridge('manifest', [id, v]);
    /* حاوية قديمة بترجّع مانيفست الأخيرة مهما طلبت: منستخدمهاش لنسخة تانية */
    if (r && r.entry && (!r.version || +r.version === +v)) { manifests[k] = r; return Promise.resolve(r); }
    var rec = recOf(id, v) || {};
    var url = rec.manifest || ('packs/' + id + '/manifest.json');
    var pr;
    try { pr = fetch(url, { cache: 'no-store' }); }
    catch (e) { return Promise.reject(new Error('تعذّر قراءة مانيفست النسخة دي. جرّب تاني.')); }
    return pr.then(function (res) {
      if (!res || !res.ok) throw new Error('مانيفست النسخة دي مش موجود على السيرفر (' + (res && res.status) + ').');
      return res.json();
    }).then(function (m) { manifests[k] = m; return m; },
            function () { throw new Error('تعذّر قراءة مانيفست النسخة دي. جرّب تاني.'); });
  }

  /* قبل حقن نسخة: بنفضّي خرائط الإنجليزي والأسئلة بتاعة المادة بس.
     المادة نفسها بتفضل مكانها في المصفوفة لحد ما الجديدة تتحقن، عشان
     القايمة ما تتقلبش والمحتوى ما يختفيش في نص الحقن. */
  function resetMaps(id) {
    var numeric = (id === 'electronics');
    [window.STUDY_EN, window.STUDY_EN_QUIZ, window.STUDY_EN_TITLES].forEach(function (m) {
      if (!m) return;
      delete m[id];
      if (!numeric) return;
      for (var k in m) if (/^\d+$/.test(k)) delete m[k];
    });
  }

  function injectScript(src) {
    return new Promise(function (res, rej) {
      var el = document.createElement('script');
      el.src = src;
      el.async = false;
      el.onload = function () { res(true); };
      el.onerror = function () { rej(new Error('تعذّر تحميل ' + src)); };
      document.head.appendChild(el);
    });
  }

  function injectAll(id, v, m) {
    var arr = subs();
    var oldIdx = -1, oldObj = null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { oldIdx = i; oldObj = arr[i]; break; }
    /* صور من الخرايط التلاتة قبل المسح: لو سكربت فشل في النص، المادة كانت
       بتفضل فاضية لحد ما التطبيق يتقفل ويتفتح. */
    var beforeSubs = subs().slice();   /* مين كان موجود قبل المحاولة دي */
    var snap = {};
    [window.STUDY_EN, window.STUDY_EN_QUIZ, window.STUDY_EN_TITLES].forEach(function (m2, ix) {
      if (!m2) return;
      snap[ix] = { own: m2[id], keys: {} };
      if (id === 'electronics') {
        for (var kk in m2) if (/^\d+$/.test(kk)) snap[ix].keys[kk] = m2[kk];
      }
    });
    var restore = function () {
      [window.STUDY_EN, window.STUDY_EN_QUIZ, window.STUDY_EN_TITLES].forEach(function (m2, ix) {
        var s2 = snap[ix];
        if (!m2 || !s2) return;
        if (s2.own !== undefined) m2[id] = s2.own;
        for (var kk in s2.keys) m2[kk] = s2.keys[kk];
      });
    };
    resetMaps(id);
    var entry = (m && m.entry) || [];
    var audioBase = packBase(id, v, m, entry);
    return entry.reduce(function (p, src) {
      return p.then(function () { return injectScript(src); });
    }, Promise.resolve()).catch(function (err) {
      restore();          /* السكربت فشل: المادة ترجع زي ما كانت، مش فاضية */
      /* والسكربت اللي وقع ممكن يكون دفع كائن مادة جديد قبل ما يفشل: بنشيله،
         وإلا المادة تبقى مكرّرة مرتين بنفس المعرف. */
      var now2 = subs();
      for (var j = now2.length - 1; j >= 0; j--) {
        if (now2[j] && now2[j].id === id && beforeSubs.indexOf(now2[j]) < 0) now2.splice(j, 1);
      }
      throw err;
    }).then(function () {
      /* السكربتات بتحط المادة الجديدة في آخر المصفوفة: بنرجّعها لمكانها
         ونشيل القديمة، بدل ما القايمة تتقلب وتحت الأرقام تنقص وتزيد. */
      var arr2 = subs(), nu = -1;
      for (var j = arr2.length - 1; j >= 0; j--) {
        if (arr2[j].id === id && arr2[j] !== oldObj) { nu = j; break; }
      }
      var fresh = null;
      if (nu >= 0) {
        fresh = arr2.splice(nu, 1)[0];
        var at = (oldIdx >= 0 && oldIdx <= arr2.length) ? oldIdx : arr2.length;
        arr2.splice(at, 0, fresh);
        var k = arr2.indexOf(oldObj);
        if (k >= 0) arr2.splice(k, 1);
      } else {
        fresh = findSubj(id);
      }
      if (fresh) {
        fresh.installed = true;
        fresh.pack = fresh.pack || {};
        fresh.pack.version = v;
        /* الحجم والكميات من الكائن القديم لو الجديد مش حاططها */
        if (oldObj && oldObj.pack) {
          if (!fresh.pack.bytes && oldObj.pack.bytes) fresh.pack.bytes = oldObj.pack.bytes;
          if (!fresh.pack.counts && oldObj.pack.counts) fresh.pack.counts = oldObj.pack.counts;
        }
      }
      /* عناوين الصوت: البيانات بتشاور على «audio/x.ogg» نسبةً للمستند، والمستند
         في التطبيق هو ملف الحزمة — فالصوت كان بيطلب مسار مش موجود ويقف ساكت.
         بنحوّل كل مصدر لمسار الحزمة الكامل وقت الحقن، من القاعدة اللي الحاوية
         بتبعتها (مطلقة) أو من packs/<id>/v<N>/ على الموقع. */
      try { fillAudio(fresh || findSubj(id), audioBase); } catch (e) {}
      try { if (typeof window.MZKMergeQuizEn === 'function') window.MZKMergeQuizEn(); } catch (e) {}
      return true;
    });
  }

  /* ---------------- عناوين الصوت المطلقة ----------------
     محرك الصوت بيدوّر على window.AUDIO_DATA[src] قبل ما يستخدم src زي ما هو.
     الحاجة دي كانت موجودة في المحرك ومحدش كان بيملاها، فكل مسار صوت كان
     بيتحسب نسبةً للمستند: على الموقع بيصادف /audio/*.ogg، وفي التطبيق بيصادف
     مجلد الحزمة اللي مافيهوش صوت خالص. */
  function absUrl(u) {
    try {
      var a = document.createElement('a');
      a.href = u;
      return a.href || u;
    } catch (e) { return u; }
  }
  /* قاعدة الحزمة: من أول مسار في المانيفست.
     - الحاوية بتسلّم مسارات مطلقة (base + packs/<id>/v<N>/data/…) → بنشيل جزء
       المسار النسبي من آخر العنوان وناخد اللي قبله.
     - الموقع بيسلّمها نسبةً لجذر الموقع → packs/<id>/v<N>/. */
  function packBase(id, v, m, entry) {
    var e0 = (entry && entry[0]) || '';
    if (typeof e0 !== 'string') e0 = '';
    var files = (m && m.files) || [];
    var rel = '';
    for (var i = 0; i < files.length; i++) {
      var fp = files[i] && files[i].path;
      if (fp && e0.length > fp.length && e0.slice(-fp.length) === fp) { rel = fp; break; }
    }
    if (rel) {
      var cut = e0.slice(0, e0.length - rel.length);
      if (/^[a-z][a-z0-9+.-]*:/i.test(cut) || cut.charAt(0) === '/') return absUrl(cut);
      if (/^packs\//i.test(cut)) return absUrl(cut);
      return absUrl('packs/' + id + '/' + (v ? 'v' + v + '/' : '') + cut);
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(e0) || e0.charAt(0) === '/') {
      return absUrl(e0.replace(/[^\/]*$/, '').replace(/[^\/]*\/$/, ''));
    }
    return absUrl('packs/' + id + '/' + (v ? 'v' + v + '/' : ''));
  }
  /* بتملا الخريطة لكل محاضرة ليها صوت، وللمقاطع كمان لو الحزمة مقسّمة مقاطع */
  function fillAudio(subj, base) {
    if (!subj || !base || !subj.lectures || !subj.lectures.length) return 0;
    var A = window.AUDIO_DATA || (window.AUDIO_DATA = {});
    var n = 0, i, j;
    for (i = 0; i < subj.lectures.length; i++) {
      var au = subj.lectures[i] && subj.lectures[i].audio;
      if (!au) continue;
      if (au.clips && au.clips.length) {
        for (j = 0; j < au.clips.length; j++) {
          var c = au.clips[j];
          if (c && c.src) { A[c.src] = absUrl(base + c.src); n++; }
        }
        continue;
      }
      if (au.src) { A[au.src] = absUrl(base + au.src); n++; }
    }
    return n;
  }
  /* المواد اللي محتواها محمّل أصلًا (الموقع: سكربتات data/*.js من index.html)
     مش بتعدّي على injectAll، فبنملأها مرة واحدة بعد ما الصفحة تحمّل. */
  function fillAllAudio() {
    var arr = subs();
    for (var i = 0; i < arr.length; i++) {
      var s = arr[i];
      if (!s || !s.id || !s.lectures || !s.lectures.length) continue;
      var v = loadedVer(s.id) || latestOf(s.id);
      var mm = manifests[key(s.id, v)];
      try { fillAudio(s, packBase(s.id, v, mm, (mm && mm.entry) || null)); } catch (e) {}
    }
  }
  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(fillAllAudio, 0); });
    else setTimeout(fillAllAudio, 0);
  } catch (e) {}
  window.MZK_FILL_AUDIO = fillAllAudio;

  function load(id, v) {
    var latest = latestOf(id);
    v = +v || latest;
    if (loadedVer(id) === v) return Promise.resolve(true);
    var k = key(id, v);
    if (loading[k]) return loading[k];
    /* قفل واحد لكل مادة، مش لكل (مادة، نسخة): النسختين بتكتبوا في نفس
       الخرايط المفتاحية بالمادة، فتحميل نسخة قديمة والتانية شغالة كان
       بيمسح شغل التانية ويخلّي loaded[id] يبقى اللي خلص آخر واحد. */
    if (loading['#' + id]) {
      return loading['#' + id].then(function () {
        if (loadedVer(id) === v) return true;
        return load(id, v);
      });
    }
    loading[k] = getManifest(id, v)
      .then(function (m) { return injectAll(id, v, m); })
      .then(function (ok) { delete loading[k]; delete loading['#' + id]; loaded[id] = v; announce(id, v); return ok; },
            function (err) { delete loading[k]; delete loading['#' + id]; throw err; });
    loading['#' + id] = loading[k];
    return loading[k];
  }

  /* نقطة واحدة للفتح: موجودة → احقنها، ناقصة → نزّلها واستنى، على الموقع → احقنها من السيرفر */
  function open(id, v) {
    var latest = latestOf(id);
    v = +v || latest;
    var st = status(id, v);
    if (st.state === 'present') return load(id, v);
    if (st.canDownload && download(id, v)) return waitFor(id, v);
    if (st.canLoad) return load(id, v);
    return Promise.reject(new Error('unavailable'));
  }

  function waitFor(id, v) {
    return new Promise(function (res, rej) {
      var t0 = Date.now();
      (function tick() {
        var st = status(id, v);
        if (st.state === 'present') {
          load(id, v).then(function () { res(true); }, rej);
          return;
        }
        /* الحاوية بعتت error: بلاش نستنى ١٥ دقيقة على حاجة فشلت */
        /* السبب اللي الحالة كتبته هو اللي بيوصل للمستخدم، مش كلمة «download» */
        if (st.state === 'error') { rej(new Error(st.msg || st.message || 'download')); return; }
        if (st.state === 'absent' && Date.now() - t0 > 2500) { rej(new Error('download')); return; }
        /* سقف حقيقي: ٣ دقايق، وبعده رسالة. الـ٩٠٠ ثانية كانت بتسيب الشاشة
           ساكتة ربع ساعة قبل ما تقول إنها فشلت. */
        if (Date.now() - t0 > 180000) { rej(new Error('timeout')); return; }
        setTimeout(tick, 600);
      })();
    });
  }

  function announce(id, v) {
    try { window.dispatchEvent(new CustomEvent('mzk-pack', { detail: { id: id, version: v } })); } catch (e) {}
    try { if (typeof window.MZKRender === 'function') window.MZKRender(); } catch (e) {}
  }

  /* ---------------- متابعة التنزيل ----------------
     مش معتمدين على إن الحاوية تبعت أحداث: بنسألها status كل شوية بنفسنا.
     ده بيدي تقدّم حقيقي على الشاشة، وكمان بيكشف التنزيل الواقف بدل ما
     المستخدم يفضل قاعد على «يتم التنزيل» للأبد. */
  var pollers = {};
  /* التنزيل الجاري بيتحفظ: قبل كده لو التطبيق اتقفل في نص التنزيل، الذاكرة
     بتفضى، والحالة تبقى «مش على الجهاز» بزرار تنزيل تاني — دعوة لتنزيل تاني
     فوق واحد شغال. */
  var DLKEY = 'mzk-dl';
  function saveDl() {
    try {
      var out = {};
      for (var kk in dl) {
        var r0 = dl[kk];
        if (!r0) continue;
        if (r0.phase === 'start' || r0.phase === 'progress') {
          out[kk] = { phase: r0.phase, t0: +r0.t0 || Date.now(), total: +r0.total || 0 };
        }
      }
      localStorage.setItem(DLKEY, JSON.stringify(out));
    } catch (e) {}
  }
  function rehydrate() {
    var raw = null;
    try { raw = localStorage.getItem(DLKEY); } catch (e) { return; }
    if (!raw) return;
    var o = null;
    try { o = JSON.parse(raw); } catch (e) { o = null; }
    if (!o) return;
    Object.keys(o).forEach(function (kk) {
      var parts = kk.split('@');
      var id = parts[0], v = +parts[1] || 0;
      var rec0 = o[kk] || {};
      if (!id || !v) return;
      var rec = dl[kk] || (dl[kk] = { done: 0, total: +rec0.total || 0 });
      rec.t0 = +rec0.t0 || Date.now();
      rec.lastMove = Date.now();
      /* لو الحاوية لسه بتقول إنها بتنزّل: نكمل مراقبة. لو خلصت: بنسأل الحالة
         عادي. لو ما بقى فيه حاجة: بنعلن خطأ بسبب وزرار. */
      var st = null;
      try { st = status(id, v); } catch (e) { st = null; }
      if (st && st.state === 'downloading') {
        rec.phase = 'progress';
        rec.message = 'بنكمّل متابعة التنزيل اللي كان شغال.';
        startPoll(id, v);
      } else if (st && st.state === 'present') {
        rec.phase = 'done'; rec.message = '';
      } else {
        rec.phase = 'error';
        rec.message = 'التنزيل اتقطع لما التطبيق اتقفل. اضغط «حاول تاني».';
      }
    });
    notifyPack(Object.keys(o)[0] ? Object.keys(o)[0].split('@')[0] : '');
  }

  function startPoll(id, v) {
    var k = key(id, v);
    if (pollers[k]) return;
    saveDl();
    var started = Date.now();
    /* ساعة واحدة للحركة: هي جوه status() نفسها. المراقب ده بس بيسأل ويعيد
       الرسم — قبل كده كان فيه ساعة تانية هنا بتقارن أرقام status بأرقام
       status، فكانت بتشوف حركة وهمية أو ما تشوفش حركة خالص. */
    pollers[k] = setInterval(function () {
      var st = null;
      try { st = status(id, v); } catch (e) { st = null; }
      if (!st) return;
      var rec = dl[k] || (dl[k] = { done: 0, total: 0, t0: Date.now(), lastMove: Date.now() });
      if (st.state === 'present') {
        rec.phase = 'done'; rec.message = '';
        stopPoll(id, v); saveDl(); notifyPack(id); return;
      }
      if (st.state === 'error') {
        rec.phase = 'error'; rec.message = st.msg || st.message || 'التنزيل وقف. جرّب تاني.';
        stopPoll(id, v); saveDl(); notifyPack(id); return;
      }
      if (rec.phase !== 'progress' && +rec.done > 0) rec.phase = 'progress';
      notifyPack(id);
      if (Date.now() - started > 1800000) {
        /* المراقب بيسيب الشاشة على آخر إطار ليها من غير كلمة. لو لسه مش
           موجودة بعد نص ساعة، الحالة بتبقى خطأ بسبب ظاهر وزرار. */
        if (status(id, v).state !== 'present') {
          rec.phase = 'error';
          rec.message = 'التنزيل أخد وقت طويل من غير ما يخلص. جرّب تاني.';
        }
        stopPoll(id, v);
        notifyPack(id);
      }
    }, 1200);
  }
  function stopPoll(id, v) {
    var k = key(id, v);
    if (pollers[k]) { clearInterval(pollers[k]); delete pollers[k]; }
    saveDl();
  }

  /* ---------------- التحقق بعد التنزيل ----------------
     الحاوية ممكن تقول «خلص» وفيه فهرس قديم من محاولة سابقة بيقول إن المادة
     موجودة، وهي مش موجودة. فبنروح نسألها verify(id) قبل ما نقول للمستخدم
     إن التنزيل تم، ولو قالت ناقص بنمسح وننزّل تاني مرة واحدة. */
  function normVerify(r) {
    if (r === true || r === 'true') return true;
    if (r && typeof r === 'object') {
      if (r.ok != null) return !!r.ok;
      if (r.present != null) return !!r.present;
      if (r.complete != null) return !!r.complete;
      if (r.state) return String(r.state).toLowerCase() === 'present';
      return false;
    }
    if (typeof r === 'string') {
      var t = r.trim();
      if (t === 'true' || t === 'ok') return true;
      if (t === 'false' || t === '') return false;
      try { return normVerify(JSON.parse(t)); } catch (e) { return false; }
    }
    return false;
  }
  function verifyPack(id) {
    var b = bridge();
    if (!b || typeof b.verify !== 'function') return Promise.resolve(true);
    try {
      var r = b.verify(id);
      if (r && typeof r.then === 'function') return r.then(normVerify).catch(function () { return true; });
      return Promise.resolve(normVerify(r));
    } catch (e) { return Promise.resolve(true); }
  }
  /* إصلاح تلقائي مرة واحدة: امسح النسخة الناقصة ونزّلها من جديد */
  function repairPack(id, v) {
    var k = key(id, v);
    var rec = dl[k] || (dl[k] = { done: 0, total: 0 });
    var fail = function (msg) {
      rec.phase = 'error';
      rec.message = msg;
      stopPoll(id, v);
      notifyPack(id);
      return false;
    };
    var b = bridge();
    if (!b) return fail('التطبيق ما بيعرفش يصلّح النسخة دي. اقفله وافتحه تاني.');
    rec.phase = 'progress';
    rec.message = 'بنمسح النسخة القديمة وننزّلها من جديد.';
    rec.t0 = Date.now();
    rec.lastMove = Date.now();
    notifyPack(id);
    var rmOk = false, rmR = null;
    try {
      rmR = (typeof b.remove === 'function') ? b.remove(id, v) : null;
      rmOk = (rmR !== false);
    } catch (e) { rmOk = false; rmR = null; }
    if (!rmOk) return fail('المسح ما نجحش. جرّب تاني بعد شوية.');
    var thenDownload = function () {
      var dlOk = false;
      try { dlOk = (typeof b.download === 'function') ? (b.download(id, v) !== false) : false; } catch (e) { dlOk = false; }
      if (!dlOk) { fail('التنزيل ما بدأش بعد المسح. جرّب تاني بعد شوية.'); return; }
      /* من غير المراقب ده، الكارت بيقعد على «بنمسح وننزّل» للأبد: مفيش حاجة
         تانية بتسأل عن المفتاح ده. */
      rec.phase = 'start';
      rec.t0 = Date.now();
      rec.lastMove = Date.now();
      startPoll(id, v);
      notifyPack(id);
    };
    /* المسح ممكن يكون وعد: لو بدأنا التنزيل قبل ما يخلص، المسح يمكن يوصل
       بعد الملفات الجديدة ويمسحها. بنستنى النتيجة. */
    if (rmR && typeof rmR.then === 'function') {
      rmR.then(function (res) {
        if (res === false) { fail('المسح ما نجحش. جرّب تاني بعد شوية.'); return; }
        thenDownload();
      }, function () { fail('المسح ما نجحش. جرّب تاني بعد شوية.'); });
    } else {
      setTimeout(thenDownload, 400);
    }
    return true;
  }

  /* ---------------- التقدم الجاي من الحاوية ---------------- */
  function progress(payload) {
    var d = payload;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || typeof d !== 'object') return;
    var id = d.id || d.subject || d.pack;
    if (!id) return;
    var v = +d.version || latestOf(id);
    var k = key(id, v);
    /* الحاوية ممكن تبلّغ برقم نسخة غير اللي الصفحة طلبته. الحدث كان بيتخزن
       تحت مفتاح محدش بيراقبه فالكارت ما بيتحركش أبدًا. بنطابقه على النسخة
       اللي إحنا طالبينها للمادة دي، وبنقول للمستخدم إن فيه اختلاف. */
    var asked = 0;
    Object.keys(dl).forEach(function (kk) {
      var parts = kk.split('@');
      if (parts[0] !== id) return;
      var rec0 = dl[kk];
      if (rec0 && (rec0.phase === 'start' || rec0.phase === 'progress')) asked = +parts[1] || asked;
    });
    if (asked && asked !== v && !dl[k]) {
      var rec1 = dl[key(id, asked)] || (dl[key(id, asked)] = { done: 0, total: 0, t0: Date.now() });
      rec1.warn = 'الحاوية بتبلّغ عن نسخة ' + v + ' بدل ' + asked + '.';
      k = key(id, asked);
    }
    var ph = String(d.phase || d.state || '').toLowerCase();
    /* الحاوية بتقول «موجودة» بأكتر من اسم؛ كلهم معناهم واحد: خلصت */
    if (ph === 'present' || ph === 'installed' || ph === 'ready') ph = 'done';
    if (ph === 'done') {
      /* «تم» مش بنقولها غير لما status تقول present. verify مش بتصلّح ومش
         موثوقة على الباكات بالنسخ، فمش بنبني عليها إصلاح. */
      var kk2 = key(id, v);
      var rr2 = dl[kk2] || (dl[kk2] = { done: 0, total: 0 });
      rr2.phase = 'progress';
      notifyPack(id, 'progress');
      startPoll(id, v);
    }
    var rec = dl[k] || (dl[k] = { done: 0, total: 0 });
    if (!rec.t0) rec.t0 = Date.now();
    var changed = false;
    if (ph && rec.phase !== ph) { rec.phase = ph; changed = true; }
    if (typeof d.done === 'number' && isFinite(d.done) && rec.done !== d.done) { rec.done = Math.max(0, d.done); changed = true; }
    if (typeof d.total === 'number' && isFinite(d.total) && rec.total !== d.total) { rec.total = Math.max(0, d.total); changed = true; }
    if (typeof d.pct === 'number' && isFinite(d.pct) && rec.pct !== d.pct) { rec.pct = d.pct; changed = true; }
    if (ph === 'error') {
      var m = d.message || d.msg || '';
      if (rec.message !== m) { rec.message = m; changed = true; }
    }
    if (ph === 'done' || ph === 'installed' || ph === 'ready') rec.phase = 'done';
    /* مهم: مفيش حقن من هنا. الحاوية بتبلّغ إن التنزيل خلص، والصفحة بس هي اللي بتحقن،
       ولما تفتح النسخة (open). قبل كده كان كل إعلان «خلص» بيحقن نسخة، والحاوية لما
       تعيد الإعلان كل شوية الصفحة كانت بتفضل تحقن وتشيل المادة وتعيد رسم كل حاجة. */
    if (!changed) return;
    rec.lastMove = Date.now();
    notifyPack(id);
  }

  /* بنعيد الرسم بس لو الشاشة اللي قدامه بتعرض المادة دي فعلاً */
  var repaintT = null, repaintPending = false;
  function notifyPack(id) {
    /* قاعدة واحدة: الشاشة نفسها بتقول إنها بتعرض الباك ده (MZKPackView)،
       ولو بتعرضه بترسم على أحداثه. مفيش قائمة مسارات هنا تتحدّث كل مرة
       تزيد شاشة — الرئيسية والنسخ والمادة كلهم تحت نفس القاعدة. */
    var showing = false;
    try { showing = !!(window.MZKPackView && window.MZKPackView(id)); } catch (e) { showing = false; }
    if (!showing) return;
    if (repaintPending) return;
    repaintPending = true;
    clearTimeout(repaintT);
    repaintT = setTimeout(function () {
      repaintPending = false;
      try { if (typeof window.MZKRender === "function") window.MZKRender(); } catch (e) {}
    }, 120);
  }

  /* نفس تحصين شاشة التحديث: الحدث ممكن يوصل قبل ما الملف ده يتحمّل، ومايرميش في وش native */
  window.MzkPackProgress = function (payload) {
    try { progress(payload); } catch (e) {}
  };

  /* الحاوية بتحط سبب الفشل في problems[0] مش في message، فالكارت كان بيطلع
     خطأ من غير سبب. بنرفعه هنا: نص زي ما هو، أو أول حقل مفيد لو كائن. */
  function reasonOf(d) {
    if (d.message) return String(d.message);
    if (d.msg) return String(d.msg);
    var p = d.problems;
    if (p && p.length) {
      var x = p[0];
      if (typeof x === 'string') return x;
      if (x && typeof x === 'object') {
        var bits = [];
        if (x.file || x.path) bits.push(String(x.file || x.path));
        if (x.message || x.error || x.reason) bits.push(String(x.message || x.error || x.reason));
        if (bits.length) return bits.join(' · ');
        try { return JSON.stringify(x).slice(0, 200); } catch (e) { return ''; }
      }
    }
    return '';
  }

  /* الحاوية بتنادي window.MzkContentEvent(json) بنوع الحدث في type،
     والصفحة بتفهم phase. الجسر ده بيترجم بينهم وبيوصل نفس الحقول. */
  window.MzkContentEvent = function (payload) {
    var d = payload;
    try { if (typeof d === 'string') d = JSON.parse(d); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    if (d.data && typeof d.data === 'object') d = d.data;   /* بعض الحاويات بتغلّف الحمولة */
    var map = { start: 'start', progress: 'progress', done: 'done',
                cancelled: 'error', error: 'error', state: 'progress' };
    var phase = map[String(d.type || d.phase || '').toLowerCase()];
    if (!phase) return;
    window.MzkPackProgress({
      phase: phase,
      id: d.id, version: d.version,
      done: d.done, total: d.total, pct: d.pct,
      message: reasonOf(d)
    });
  };

  window.PACKS = {
    index: IDX,
    list: function () { return (IDX.packs || []).slice(); },
    info: info,
    institutions: institutions,
    instOf: instOf,
    latest: latestOf,
    versions: function (id) { return catalog(id).slice(); },
    versionInfo: recOf,
    loadedVersion: loadedVer,
    present: present,
    status: status,
    download: download,
    remove: remove,
    open: open,
    load: load,
    progress: progress,
    refresh: function (id) { delete catalogs[id]; delete catFetched[id]; return catalog(id); },
    manifest: function (id, v) { return manifests[key(id, v || latestOf(id))] || null; },
    /* إعادة المحاولة: مسح نظيف (removeVersion) وبعدين تنزيل، مش verify */
    retry: function (id, v) {
      v = +v || latestOf(id);
      if (!v) return false;
      repairPack(id, v);
      return true;
    }
  };

  /* تنزيل كان شغال لما التطبيق اتقفل: بنكمّل متابعته أو بنقول إنه اتقطع. */
  try { rehydrate(); } catch (e) {}

  /* أي حدث اتخزن قبل تحميل الملف ده (لو حد حطّ طابور) بيتفرّغ بالترتيب */
  try {
    var q = window.__mzkPackQ || [];
    window.__mzkPackQ = [];
    for (var qi = 0; qi < q.length; qi++) progress(q[qi]);
  } catch (e) {}
})();
