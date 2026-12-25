/* assets/packs.js — باكات المواد.
   الموقع فيه الست مواد كاملة، فالباكس كلها موجودة والملف ده مالوش أي تأثير.
   في التطبيق الرقيق: أي مادة ملفاتها مش على الجهاز بتظهر بحالة «محتاجة تنزيل»
   بدل صفحة مكسورة، واللودر بيحقن سكربتات الباك بترتيب المانيفست.
   الصفحة مش بتنزّل بنفسها: الحاوية (native) هي اللي بتنزّل، والصفحة بتسأل وبتستقبل التقدم.

   العقد المقترح مع الحاوية (كله اختياري، وكل نداء ملفوف):
     window.MzkPacks.status(id)   -> {state:"present"|"absent"|"downloading", bytes, done, total, message} أو نفس الشكل كـJSON string
     window.MzkPacks.download(id) -> true/false
     window.MzkPackProgress(jsonString) -> الصفحة (phase: start|progress|done|error, id, done, total, pct)
*/
(function () {
  'use strict';

  var IDX = window.PACKS_INDEX || { packs: [] };
  var byId = {};
  (IDX.packs || []).forEach(function (p) { byId[p.id] = p; });

  var manifests = {};   /* id -> manifest بعد ما يتقرأ */
  var dl = {};          /* id -> {phase, done, total, pct} */
  var loading = {};     /* id -> Promise */

  function subs() {
    /* على جهاز جديد مفيش ولا مادة متحمّلة، فممكن STUDY نفسه مش موجود */
    if (!window.STUDY) window.STUDY = { subjects: [] };
    if (!window.STUDY.subjects) window.STUDY.subjects = [];
    return window.STUDY.subjects;
  }
  function findSubj(id) {
    var a = subs();
    for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
    return null;
  }
  function present(id) {
    var s = findSubj(id);
    return !!(s && s.lectures && s.lectures.length);
  }
  function info(id) { return byId[id] || null; }
  function bridge() { return window.MzkPacks || null; }
  function packOf(p) { return { version: p.version, bytes: p.bytes || 0, counts: p.counts || {} }; }

  /* مادة معروفة من الفهرس لكن ملفاتها مش موجودة: بنحط كائن ناقص بدل ما تختفي */
  function ensurePlaceholder(p) {
    if (present(p.id)) return;
    var s = findSubj(p.id);
    if (s) { s.installed = false; if (!s.pack) s.pack = packOf(p); return; }
    subs().push({
      id: p.id, name: p.name || p.id, en: p.en || '', short: p.short || '', color: p.color || '',
      desc: p.desc || '', ready: false, installed: false, lectures: [], pack: packOf(p)
    });
  }
  (IDX.packs || []).forEach(function (p) {
    try { ensurePlaceholder(p); } catch (e) {}
  });

  function pctOf(done, total, pct) {
    if (total > 0) return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
    if (typeof pct === 'number' && isFinite(pct)) return Math.max(0, Math.min(100, Math.round(pct)));
    return -1;
  }

  /* الحالة اللي الصفحة بتسأل عنها: موجودة / ناقصة بحجمها / بتتنزّل بتقدّمها */
  function status(id) {
    if (present(id)) return { state: 'present', bytes: 0, done: 0, total: 0, canDownload: false };
    var p = info(id) || {};
    var b = bridge();
    if (b && typeof b.status === 'function') {
      try {
        var r = b.status(id);
        if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e2) { r = null; } }
        if (r && typeof r === 'object' && r.state) {
          var st = String(r.state).toLowerCase();
          var bytes = +r.bytes || +p.bytes || 0;
          var done = +r.done || 0, total = +r.total || 0;
          return {
            state: st, bytes: bytes, done: done, total: total,
            pct: pctOf(done, total, r.pct),
            canDownload: typeof b.download === 'function',
            message: r.message || ''
          };
        }
      } catch (e) {}
    }
    var d = dl[id];
    if (d && d.phase && d.phase !== 'done') {
      var tot = d.total || +p.bytes || 0;
      return { state: 'downloading', bytes: +p.bytes || 0, done: d.done || 0, total: tot,
        pct: pctOf(d.done || 0, tot, d.pct), canDownload: true, message: '' };
    }
    return { state: 'absent', bytes: +p.bytes || 0, done: 0, total: +p.bytes || 0,
      pct: -1, canDownload: !!(b && typeof b.download === 'function'), message: '' };
  }

  function download(id) {
    var b = bridge();
    if (!b || typeof b.download !== 'function') return false;
    try {
      b.download(id);
      var rec = dl[id] || (dl[id] = {});
      rec.phase = 'start'; rec.done = 0; rec.total = (info(id) || {}).bytes || 0;
      return true;
    } catch (e) { return false; }
  }

  /* التحميل خلص: الملفات بقت على الجهاز، الصفحة بتحقن سكربتات الباك من نفس المسارات */
  function load(id) {
    if (present(id)) return Promise.resolve(true);
    if (loading[id]) return loading[id];
    var man = manifests[id];
    var get = man ? Promise.resolve(man) : fetchManifest(id);
    loading[id] = get
      .then(function (m) { return injectAll(m); })
      .then(function (ok) { loading[id] = null; if (ok) announce(id); return ok; },
            function (err) { loading[id] = null; throw err; });
    return loading[id];
  }

  function fetchManifest(id) {
    return fetch('packs/' + id + '/manifest.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('manifest ' + r.status); return r.json(); })
      .then(function (m) { manifests[id] = m; return m; });
  }

  function injectAll(m) {
    var entry = (m && m.entry) || [];
    return entry.reduce(function (p, src) {
      return p.then(function () { return injectScript(src); });
    }, Promise.resolve()).then(function () { return true; });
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

  function announce(id) {
    var arr = subs(), real = null, at = -1;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].id !== id) continue;
      if (arr[i].lectures && arr[i].lectures.length) real = arr[i];
      else at = i;
    }
    if (real) {
      real.installed = true;
      if (!real.pack && info(id)) real.pack = packOf(info(id));
      if (at >= 0 && at !== arr.indexOf(real)) arr.splice(at, 1);
    }
    try { window.dispatchEvent(new CustomEvent('mzk-pack', { detail: { id: id } })); } catch (e) {}
    try { if (typeof window.MZKRender === 'function') window.MZKRender(); } catch (e) {}
  }

  function progress(payload) {
    var d = payload;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || typeof d !== 'object') return;
    var id = d.id || d.subject || d.pack;
    if (!id) return;
    var ph = String(d.phase || d.state || '').toLowerCase();
    var rec = dl[id] || (dl[id] = { done: 0, total: 0 });
    if (ph) rec.phase = ph;
    if (typeof d.done === 'number' && isFinite(d.done)) rec.done = Math.max(0, d.done);
    if (typeof d.total === 'number' && isFinite(d.total)) rec.total = Math.max(0, d.total);
    if (typeof d.pct === 'number' && isFinite(d.pct)) rec.pct = d.pct;
    if (ph === 'done' || ph === 'installed' || ph === 'ready') {
      rec.phase = 'done';
      load(id).catch(function () {});
    }
    try { if (typeof window.MZKRender === 'function') window.MZKRender(); } catch (e) {}
  }

  /* نفس تحصين شاشة التحديث: الحدث ممكن يوصل قبل ما الملف ده يتحمّل، ومايرميش في وش native */
  window.MzkPackProgress = function (payload) {
    try { progress(payload); } catch (e) {}
  };

  window.PACKS = {
    index: IDX,
    list: function () { return (IDX.packs || []).slice(); },
    info: info,
    present: present,
    status: status,
    download: download,
    load: load,
    progress: progress,
    manifest: function (id) { return manifests[id] || null; }
  };

  /* أي حدث اتخزن قبل تحميل الملف ده (لو حد حطّ طابور) بيتفرّغ بالترتيب */
  try {
    var q = window.__mzkPackQ || [];
    window.__mzkPackQ = [];
    for (var qi = 0; qi < q.length; qi++) progress(q[qi]);
  } catch (e) {}
})();
