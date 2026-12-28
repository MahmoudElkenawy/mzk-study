/* ============================================================
   assets/app.js — التنقل، الحالة، الداشبورد، الفصل، الأدوات
   ============================================================ */
(function () {
  "use strict";

  var S = window.STUDY || { subjects: [] };
  /* اسم المنصة في مكان واحد: عدد المواد بيتغيّر، فالوصف مابيذكرش رقم. */
  var APP_TAG = "منصة مواد الفرقة الأولى";
  var APP_NAME = "FCIS Study · " + APP_TAG;
  /* خرائط الإنجليزي بتتقرأ وقت الاستخدام مش وقت التحميل: في التطبيق الرقيق
     المادة بتتحقن بعد ما الملف ده يشتغل، فالكائن اللي بنمسكه هنا بيبقى فاضي. */
  function enMap() { return window.STUDY_EN || {}; }
  /* دمج الأسئلة الإنجليزية: qAr/optsAr/whyAr بتتحفظ كسطر عربي مساند */
  function mergeQuizEn() {
    var QZ = window.STUDY_EN_QUIZ || {};
    (S.subjects || []).forEach(function (subj) {
      (subj.lectures || []).forEach(function (L) {
        var map = (QZ[subj.id] && QZ[subj.id][L.n]) || (subj.id === 'electronics' ? QZ[L.n] : null);
        if (!map || !L.quiz) return;
        L.quiz.forEach(function (q, i) {
          var e = map[i];
          if (!e) return;
          /* كل سطر بيتحفظ مرة واحدة: الدمج بيتنادى تاني بعد كل تبديل نسخة */
          if (e.q) { if (q.qAr == null) q.qAr = q.q; q.q = e.q; }
          if (e.opts) {
            if (!q.optsAr) {
              q.optsAr = q.opts.map(function (o) {
                return String(o).replace(/\s*[A-Za-z][A-Za-z0-9+'\u2019\-\s]*$/, "").trim();
              });
            }
            q.opts = e.opts;
          }
          if (e.why) { if (q.whyAr == null) q.whyAr = q.why; q.why = e.why; }
        });
      });
    });
  }
  mergeQuizEn();
  window.MZKMergeQuizEn = mergeQuizEn;
  var LS = "mzk.v2";
  /* مسح كل التقدم: بنمنع أي كتابة بعد المسح، لأن beforeunload كان بيكتب الحالة
     تاني في المفتاحين، والقارئ بيرجع للنسخة الاحتياطية لو الأساسي ناقص. */
  var SUPPRESS = false;
  var view = document.getElementById("view");
  var sideEl = document.getElementById("side");
  var readbar = document.getElementById("readbar");

  /* ---------------- state ---------------- */
  var DEF = {
    theme: "dark", palette: "teal", fs: 16, voice: "", rate: 1, mode: "full", autoScroll: true,
    last: null, prog: {}, tests: {}, bm: [], notes: [], quick: {},
    /* النسخ: ver = النسخة اللي بيتذاكر منها (فاضية = الأخيرة)،
       pv = النسخة اللي state.prog بتاعتها، vprog = تقدم النسخ القديمة،
       vmeta = اتفتحت/آخر فتح/عدد الفتحات لكل نسخة */
    ver: {}, pv: {}, vprog: {}, vmeta: {},
    /* المؤسسات: كل واحدة فاتحة ولا مقفولة في القايمة (بتتحفظ) */
    inst: {}
  };
  var state = load();
  var LSB = LS + ".bak";
  var STORE_OK = true;
  function parseState(raw) {
    var o = JSON.parse(raw) || {};
    for (var k in DEF) if (!(k in o)) o[k] = DEF[k];
    return o;
  }
  function load() {
    try {
      var raw = localStorage.getItem(LS);
      if (raw) return parseState(raw);
    } catch (e) {}
    try {
      var bak = localStorage.getItem(LSB);
      if (bak) return parseState(bak);
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEF));
  }
  var saveT = null;
  function save(now) {
    clearTimeout(saveT);
    if (now) { write(); return; }
    saveT = setTimeout(write, 500);
  }
  function write() {
    if (SUPPRESS) return;
    try {
      var raw = JSON.stringify(state);
      localStorage.setItem(LS, raw);
      localStorage.setItem(LSB, raw);
      STORE_OK = true;
    } catch (e) { STORE_OK = false; }
  }
  function storeCheck() {
    try {
      localStorage.setItem("mzk.probe", "1");
      var ok = localStorage.getItem("mzk.probe") === "1";
      localStorage.removeItem("mzk.probe");
      return ok;
    } catch (e) { return false; }
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function arNum(v) { return String(v).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  /* عزل نص لاتيني (زي 6.5-p1) في مقطع LTR: من غير كده بيتقلب لـ p1-6.5 في واجهة عربية */
  function iso(s) { return "\u2066" + String(s == null ? "" : s) + "\u2069"; }
  /* عدّ الكميات (محاضرات/دروس/أسئلة): أرقام لاتينية بفاصل آلاف، لأن الصفر العربي ٠ بيتقرأ كنقطة عشرية */
  function cnt(v) {
    var s = String(v == null ? 0 : v);
    if (!/^-?[0-9]+$/.test(s)) return s;
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-" : "") + s;
  }
  function toEn(s) { return String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); }
  function subj(id) {
    for (var i = 0; i < S.subjects.length; i++) if (S.subjects[i].id === id) return S.subjects[i];
    return null;
  }
  function lec(s, n) {
    if (!s || !s.lectures) return null;
    for (var i = 0; i < s.lectures.length; i++) if (s.lectures[i].n === n) return s.lectures[i];
    return null;
  }
  function stripHTML(h) {
    var d = document.createElement("div");
    d.innerHTML = h;
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  function norm(s) {
    return String(s).replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
  }
  /* ---------------- versions: الحالة ---------------- */
  function packInfo(id) {
    var idx = (window.PACKS_INDEX && window.PACKS_INDEX.packs) || [];
    for (var i = 0; i < idx.length; i++) if (idx[i].id === id) return idx[i];
    var s = subj(id);
    return (s && s.pack) || null;
  }
  function latestVer(id) {
    if (window.PACKS && typeof window.PACKS.latest === "function") {
      try { var l = +window.PACKS.latest(id); if (l) return l; } catch (e) {}
    }
    var p = packInfo(id);
    return (p && +p.version) || 1;
  }
  function activeVer(id) {
    var v = state.ver && state.ver[id];
    return v ? +v : latestVer(id);
  }
  function setActiveVer(id, v) {
    if (!state.ver) state.ver = {};
    if (+v === latestVer(id)) delete state.ver[id];
    else state.ver[id] = +v;
    save(true);
  }
  function loadedVerOf(id) {
    if (window.PACKS && typeof window.PACKS.loadedVersion === "function") {
      try { return +window.PACKS.loadedVersion(id) || 0; } catch (e) {}
    }
    var s = subj(id);
    return (s && s.lectures && s.lectures.length) ? latestVer(id) : 0;
  }
  /* النسخة اللي بتتعرض فعلاً: الاختيار لو موجود على الجهاز، وإلا الأخيرة.
     كاش لكل رسمة عشان pget بتتنادى لكل محاضرة. */
  var dvCache = null;
  /* كاش حالة النسخ في الرسمة الواحدة: dv وsubjectState وinstalledVer بيسألوا
     الحاوية عن نفس (المادة، النسخة) — نسأل مرة واحدة ونشارك الإجابة. */
  var stCache = null;
  /* كل شاشة بتسأل عن حالة باك بتسجّله هنا وهي بتبني نفسها، وطبقة الباكات
     بتسأل MZKPackView. القاعدة واحدة: أي شاشة بتعرض الباك ده بترسم على أحداثه.
     قبل كده كانت القاعدة قائمة مسارات (subject/versions/chapter) مكتوبة في
     مكان تاني، فأول ما زادت شاشة (الرئيسية) أحداثها بقت بتترمي. */
  var shownPacks = {};
  function pstat(id, v) {
    if (!id) return null;
    shownPacks[id] = 1;
    if (!window.PACKS) return null;
    var st = null;
    try { st = window.PACKS.status(id, +v); } catch (e) { st = null; }
    return st;
  }
  function pkStatus(id, v) {
    if (!window.PACKS) return null;
    if (!stCache) stCache = {};
    var k = id + "@" + (+v);
    if (Object.prototype.hasOwnProperty.call(stCache, k)) return stCache[k];
    var st = pstat(id, v);
    stCache[k] = st;
    return st;
  }
  function dv(id) {
    if (!dvCache) dvCache = {};
    if (dvCache[id] != null) return dvCache[id];
    var latest = latestVer(id);
    var av = activeVer(id);
    var out = latest;
    if (av !== latest && window.PACKS) {
      var st = null;
      st = pkStatus(id, av);
      if (st && (st.state === "present" || st.state === "preparing" || st.state === "downloading")) out = av;
    }
    dvCache[id] = out;
    return out;
  }
  /* تقدم كل نسخة في مكانه: النسخة الأخيرة في state.prog زي الأول،
     والقديمة في state.vprog. لو النسخة الأخيرة اتغيّرت، التقدم القديم
     بيتنقل لنسخته الحقيقية بدل ما يتحسب على الجديدة. */
  function progBucket(id, v) {
    var latest = latestVer(id);
    if (+v === latest) {
      if (state.pv[id] == null) state.pv[id] = latest;
      if (state.pv[id] !== latest) {
        var old = state.prog[id];
        if (old && Object.keys(old).length) {
          state.vprog[id] = state.vprog[id] || {};
          state.vprog[id][state.pv[id]] = old;
        }
        state.prog[id] = {};
        state.pv[id] = latest;
      }
      return state.prog[id] || (state.prog[id] = {});
    }
    state.vprog[id] = state.vprog[id] || {};
    return state.vprog[id][v] || (state.vprog[id][v] = {});
  }
  function rawBucket(id, v) {
    if (+v === latestVer(id)) { progBucket(id, v); return state.prog[id] || {}; }
    return (state.vprog[id] || {})[v] || {};
  }
  function verCounts(id, v) {
    var s = subj(id);
    if (s && s.lectures && s.lectures.length && loadedVerOf(id) === +v) {
      var sec = 0, q = 0;
      s.lectures.forEach(function (L) { sec += L.sections.length; q += L.quiz.length; });
      return { lectures: s.lectures.length, sections: sec, questions: q };
    }
    var m = (state.vmeta[id] || {})[v];
    if (m && m.counts) return m.counts;
    var rec = window.PACKS && typeof window.PACKS.versionInfo === "function" ? window.PACKS.versionInfo(id, v) : null;
    return (rec && rec.counts) || null;
  }
  function verPct(id, v) {
    var c = verCounts(id, v);
    var store = rawBucket(id, v);
    var seen = 0, qa = 0;
    for (var n in store) {
      var p = store[n] || {};
      seen += Object.keys(p.seen || {}).length;
      qa += Object.keys(p.qa || {}).length;
    }
    var total = c ? ((+c.sections || 0) + (+c.questions || 0)) : 0;
    if (!total) return (seen + qa) ? 0 : null;
    return Math.max(0, Math.min(100, Math.round((seen + qa) / total * 100)));
  }
  function verMeta(id, v) {
    var m = (state.vmeta[id] || {})[v];
    return m || null;
  }
  var openedNow = {};
  function markOpened(id, v) {
    var k = id + "@" + v;
    if (openedNow[k]) return;
    openedNow[k] = 1;
    state.vmeta[id] = state.vmeta[id] || {};
    var m = state.vmeta[id][v] || (state.vmeta[id][v] = { opens: 0 });
    m.opens = (m.opens || 0) + 1;
    if (!m.first) m.first = Date.now();
    m.last = Date.now();
    var c = verCounts(id, v);
    if (c) m.counts = c;
    save();
  }
  function fmtDate(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    var M = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
      "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    return arNum(d.getDate()) + " " + M[d.getMonth()] + " " + arNum(d.getFullYear());
  }
  function fmtWhen(ts) {
    if (!ts) return "";
    var d = new Date(ts), h = d.getHours(), m = d.getMinutes();
    var ap = h < 12 ? "ص" : "م";
    h = h % 12; if (!h) h = 12;
    return fmtDate(ts) + " · " + arNum(h) + ":" + arNum(m < 10 ? "0" + m : m) + " " + ap;
  }
  function mbOf(bytes) {
    if (!bytes) return "";
    return (Math.round(bytes / 1048576 * 10) / 10).toFixed(1) + " ميجا";
  }

  function pget(sid, n) {
    var s = progBucket(sid, dv(sid));
    var p = s[n] || (s[n] = { seen: {}, qa: {}, y: 0, at: 0 });
    if (!p.seen) p.seen = {};
    if (!p.qa) p.qa = {};
    return p;
  }
  function seenN(L, p) {
    var c = 0;
    for (var i = 0; i < L.sections.length; i++) if (p.seen[L.sections[i].id]) c++;
    return c;
  }
  function qaN(L, p) {
    var c = 0;
    for (var k in p.qa) if (p.qa[k] && +k < L.quiz.length) c++;
    return c;
  }
  function lecPct(L, p) {
    var t = L.sections.length + L.quiz.length;
    if (!t) return 0;
    return Math.max(0, Math.min(100, Math.round((seenN(L, p) + qaN(L, p)) / t * 100)));
  }
  function subjPct(s) {
    if (!s.lectures || !s.lectures.length) return 0;
    var sum = 0;
    s.lectures.forEach(function (L) { sum += lecPct(L, pget(s.id, L.n)); });
    return Math.round(sum / s.lectures.length);
  }
  function audioN(s) {
    if (!s || !s.lectures) return 0;
    return s.lectures.filter(function (L) { return L.audio && (L.audio.src || (L.audio.clips && L.audio.clips.length)); }).length;
  }
  function clock(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60), x = sec % 60;
    return arNum(m) + ":" + arNum(x < 10 ? "0" + x : x);
  }
  function bestOf(sid) {
    var t = state.tests[sid];
    return t && t.best != null ? t.best : null;
  }
  function readySubjects() {
    return S.subjects.filter(function (s) { return s.ready; });
  }
  function lastPlace() {
    if (!state.last) return null;
    var s = subj(state.last.s), L = s && lec(s, state.last.n);
    if (!s || !L) return null;
    return { s: s, L: L };
  }

  /* ---------------- icons ---------------- */
  var I = {
    play: '<path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    back: '<path d="M9 6l6 6-6 6"/>',
    next: '<path d="M15 6l-6 6 6 6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.1" fill="currentColor" stroke="none"/>',
    sound: '<path d="M4 9.5h3l4-3.2v11.4l-4-3.2H4z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M17.6 6.4a7.6 7.6 0 0 1 0 11.2"/>',
    quiz: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1.1 1-1.1 1.8"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 6.8"/>',
    star: '<path d="M12 4.5l2.3 4.9 5.2.7-3.8 3.7.9 5.2-4.6-2.5-4.6 2.5.9-5.2L4.5 10l5.2-.7z"/>',
    note: '<path d="M5 4.5h9l5 5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z"/><path d="M14 4.5V10h5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.5 12H2.1M21.9 12h-2.4M6.3 6.3L4.6 4.6M19.4 19.4l-1.7-1.7M17.7 6.3l1.7-1.7M4.6 19.4l1.7-1.7"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5"/>',
    down: '<path d="M12 4v10"/><path d="M8 11l4 4 4-4"/><path d="M5 19.5h14"/>',
    sigma: '<path d="M17 4H7l6 8-6 8h10"/>',
    list2: '<path d="M7 5h13M7 12h13M7 19h13"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4"/><circle cx="12" cy="17.4" r=".9" fill="currentColor" stroke="none"/>'
  };
  function ico(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (I[name] || "") + "</svg>";
  }

  /* ---------------- subject glyphs ---------------- */
  var GLYPH = {
    math: '<text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="Georgia,serif">∑</text>',
    electronics: '<path d="M2 12h4l2-5 3 10 2.5-7 2 4h2.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 9v6M21 9v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    computing: '<rect x="6" y="6" width="12" height="12" rx="2.5" stroke="currentColor" stroke-width="1.7" fill="none"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    comm: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.6 3.4V16H6.5A2.5 2.5 0 0 1 4 13.5z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><path d="M8.5 9h7M8.5 12h4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    programming: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    english: '<text x="12" y="17" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="Georgia,serif">Aa</text>'
  };
  /* أي مادة جديدة من غير أيقونة بتاخد أيقونة كتاب، مش مربع فاضي */
  var GLYPH_FALLBACK = '<path d="M6 4.5h8.5L19 9v10.5H6z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><path d="M14 4.5V9h4.5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><path d="M9 13h6M9 16h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
  function glyph(id) { return '<svg viewBox="0 0 24 24">' + (GLYPH[id] || GLYPH_FALLBACK) + "</svg>"; }

  /* ---------------- router ---------------- */
  function parse() {
    var h = (location.hash || "").replace(/^#/, "") || "/";
    var p = h.split("/").filter(Boolean);
    if (!p.length) return { v: "home" };
    if (p[0] === "s" && p[1]) {
      var s = subj(p[1]);
      if (!s) return { v: "home" };
      if (p[2] === "versions") return { v: "versions", s: s };
      if (p[2] === "l" && p[3]) return { v: "chapter", s: s, n: parseInt(toEn(p[3]), 10), sec: p[4] ? decodeURIComponent(p[4]) : null };
      return { v: "subject", s: s };
    }
    if (p[0] === "exam") return { v: "exam", s: p[1] ? subj(p[1]) : null };
    if (p[0] === "mistakes") return { v: "mistakes" };
    if (p[0] === "formulas") return { v: "formulas", s: p[1] ? subj(p[1]) : null };
    if (p[0] === "glossary") return { v: "glossary", s: p[1] ? subj(p[1]) : null };
    if (p[0] === "notes") return { v: "notes" };
    if (p[0] === "settings") return { v: "settings" };
    return { v: "home" };
  }

  /* ---------------- sidebar ---------------- */
  /* المؤسسات من الكتالوج. الافتراضي: اللي الكتالوج قال عليه open،
     وبعد كده اللي المستخدم فتحه أو قفله هو اللي يمشي. */
  function instList() {
    try {
      if (window.PACKS && typeof window.PACKS.institutions === "function") return window.PACKS.institutions();
    } catch (e) {}
    return [{ id: "mansoura", name: "جامعة المنصورة", open: true, empty: "" }];
  }
  function instOf(id) {
    try {
      if (window.PACKS && typeof window.PACKS.instOf === "function") return window.PACKS.instOf(id);
    } catch (e) {}
    var l = instList();
    return l[0].id;
  }
  function instOpen(x) {
    var m = state.inst || {};
    if (Object.prototype.hasOwnProperty.call(m, x.id)) return !!m[x.id];
    return !!x.open;
  }
  function toggleInst(id) {
    if (!id) return;
    var cur = null;
    for (var i = 0, l = instList(); i < l.length; i++) if (l[i].id === id) cur = l[i];
    if (!cur) return;
    state.inst = state.inst || {};
    state.inst[id] = !instOpen(cur);
    save(true);
    /* في الرئيسية بنعيد رسم الصفحة (المجموعات جزء منها)، وفي أي مكان تاني
       القايمة بس. render مش بتنقّل، فالسكرول مكانه ما بيتحركش. */
    if (parse().v === "home" || parse().v === "exam") render();
    else renderSide(parse());
  }

  /* مصدر واحد للمجموعات: القايمة والرئيسية بيقروا من هنا، فمستحيل يتفرقوا. */
  function subjectGroups() {
    var insts = instList();
    var groups = {}, order = [];
    insts.forEach(function (x) { groups[x.id] = []; order.push(x); });
    S.subjects.forEach(function (s) {
      var k = instOf(s.id);
      if (!groups[k]) { groups[k] = []; order.push({ id: k, name: k, open: false, empty: "" }); }
      groups[k].push(s);
    });
    return order.map(function (x) { return { inst: x, list: groups[x.id] || [] }; });
  }

  /* رأس المجموعة: نفس الشكل في القايمة وفي الرئيسية */
  function instHead(x, n) {
    var open = instOpen(x);
    return '<button type="button" class="inst' + (open ? " open" : "") + '" data-inst="' + esc(x.id) + '"' +
      ' aria-expanded="' + (open ? "true" : "false") + '">' +
      '<span class="iname">' + esc(x.name) + '</span>' +
      '<span class="icount">' + cnt(n) + '</span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' +
      '</button>';
  }

  function renderSide(r) {
    var h = '<h4>المواد</h4>';
    subjectGroups().forEach(function (g) {
      var x = g.inst, list = g.list;
      var open = instOpen(x);
      h += instHead(x, list.length);
      if (!open) return;
      if (!list.length) {
        h += '<p class="inst-empty">' + esc(x.empty || "مفيش مواد هنا لسه") + '</p>';
        return;
      }
      h += '<ul class="snav">';
      list.forEach(function (s) {
        var on = (r.s && r.s.id === s.id) ? " on" : "";
        /* نفس قاعدة الكارت: الحالة من اللي على الجهاز فعلاً، مش من «محقونة ولا لأ» */
        var stt = subjectState(s);
        var c = catalogCounts(s);
        var n = (stt === "ready") ? s.lectures.length : ((c && c.lectures) ? c.lectures : "·");
        var tag = "";
        if (stt === "absent") tag = ' <span style="font-size:10.5px;color:var(--ink3)">(تنزيل)</span>';
        else if (stt === "downloading") tag = ' <span style="font-size:10.5px;color:var(--ink3)">(بتنزّل)</span>';
        h += '<li><a class="' + on.trim() + '" href="#/s/' + s.id + '"><span class="n">' +
          n + '</span><span>' + esc(s.short || s.name) + tag + '</span></a></li>';
      });
      h += "</ul>";
    });

    if (r.s && r.s.ready) {
      h += '<h4>محاضرات ' + esc(r.s.short || r.s.name) + "</h4><ul class=\"snav\">";
      r.s.lectures.forEach(function (L) {
        var on = (r.v === "chapter" && r.n === L.n) ? " on" : "";
        var p = pget(r.s.id, L.n), pct = lecPct(L, p);
        h += '<li><a class="' + on.trim() + '" href="#/s/' + r.s.id + '/l/' + L.n + '"><span class="n">' +
          (pct >= 100 ? "✓" : arNum(L.n)) + '</span><span>' + esc(L.title) + '</span></a></li>';
      });
      h += "</ul>";
    }

    if (r.v === "chapter") {
      var L2 = lec(r.s, r.n);
      if (L2) {
        h += '<h4>أقسام المحاضرة</h4><ul class="snav" id="secnav">';
        L2.sections.forEach(function (sec, i) {
          h += '<li><a data-sec="' + sec.id + '" href="#/s/' + r.s.id + '/l/' + L2.n + '/' + sec.id + '">' +
            '<span class="dot"></span><span>' + esc(sec.title) + '</span></a></li>';
        });
        h += '<li><a data-sec="quiz" href="#/s/' + r.s.id + '/l/' + L2.n + '/quiz"><span class="dot"></span><span>اختبر نفسك</span></a></li>';
        h += "</ul>";
      }
    }

    h += '<div class="sub">' +
      '<a href="#/exam">' + ico("quiz") + ' بنك الأسئلة والامتحان</a>' +
      '<a href="#/mistakes">' + ico("alert") + ' مراجعة أخطائي</a>' +
      '<a href="#/formulas">' + ico("sigma") + ' ورقة القوانين</a>' +
      '<a href="#/glossary">' + ico("book") + ' قاموس المصطلحات</a>' +
      '<a href="#/notes">' + ico("star") + ' العلامات والملاحظات</a>' +
      '<a href="#/settings">' + ico("gear") + ' الإعدادات</a>' +
      "</div>";
    sideEl.innerHTML = h;
  }

  /* ---------------- dashboard ---------------- */
  /* أرقام المادة من الكتالوج: صح حتى لو المحتوى مش محقون لسه */
  function catalogCounts(s) {
    var rec = null;
    try {
      if (window.PACKS && typeof window.PACKS.versionInfo === "function") rec = window.PACKS.versionInfo(s.id, dv(s.id));
      if (!rec && window.PACKS && typeof window.PACKS.info === "function") rec = window.PACKS.info(s.id);
    } catch (e) { rec = null; }
    return (rec && rec.counts) || (s.pack && s.pack.counts) || null;
  }
  /* حالة المادة الحقيقية: محقونة / على الجهاز بس مش محقونة / بتتنزّل / محتاجة تنزيل */
  function subjectState(s) {
    if (s.lectures && s.lectures.length) return "ready";
    var pk = null;
    try { pk = pkStatus(s.id, dv(s.id)); } catch (e) { pk = null; }
    if (!pk) return "ready";
    if (pk.state === "present" || pk.state === "preparing") return "present";
    if (pk.state === "downloading") return "downloading";
    if (pk.canLoad) return "web";        /* على الموقع: ملفات النسخة على السيرفر، بتتحمّل عند الفتح */
    return "absent";
  }
  function countsLine(c) {
    var out = [];
    if (!c) return "";
    if (c.lectures) out.push('<span>' + cnt(c.lectures) + ' محاضرة</span>');
    if (c.questions) out.push('<span>·</span><span>' + cnt(c.questions) + ' سؤال</span>');
    if (c.audio) out.push('<span>·</span><span style="color:var(--teal-t)">صوت ' + cnt(c.audio) + ' من ' + cnt(c.lectures || c.audio) + '</span>');
    return out.join("");
  }

  /* عدد المواد في الرئيسية: إجمالي الكتالوج كله. مش بيتأثر بفتح أو قفل أي
     مجموعة في القايمة — عدد كل مجموعة مكانه في راسها. */
  function catalogTotal() {
    var n = (S.subjects || []).length;
    try {
      if (window.PACKS && typeof window.PACKS.list === "function") {
        var l = window.PACKS.list().length;
        if (l > n) n = l;
      }
    } catch (e) {}
    return n;
  }

  /* ---------------- عزل اللاتيني والرياضي داخل نص عربي ----------------
     في نص عربي، مقطع زي «−(1/2) sin 2x + C» بيتقلب: الإشارة والكسر يروحوا
     الناحية التانية، وفي سؤال اختيار ده يخلي الصح يبان غلط. القاعدة هنا
     مرة واحدة لكل باك: أي مقطع فيه حروف لاتينية أو أرقام جوه سؤال أو اختيار
     أو تفسير أو إجابة بيتحط في <bdi dir="ltr">، فاتجاهه مايتأثرش باتجاه السطر. */
  var BIDI_TARGETS = ".q,.opt,.exp,.answer,.qar,.num-in,.content .example .q,.content .card .q";
  var BIDI_RUN = new RegExp("[A-Za-z0-9\\u0370-\\u03FF\\u0410-\\u044F" +
    "\\u2212\\u00B1\\u00D7\\u00F7\\u2264\\u2265\\u2260\\u2248\\u221A\\u221E\\u222B\\u2211" +
    "\\u2070-\\u209F\\u2080-\\u209C" +
    "+\\-*/^=<>()\\[\\]{}.|,:\u00B7%\u00B0\u2032\u2033 ]+", "g");

  function bidiRuns(el) {
    if (!el || el.nodeType !== 1) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      var par = n.parentNode;
      if (!par) continue;
      var tag = par.nodeName;
      if (tag === "BDI" || tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") continue;
      if (par.getAttribute && par.getAttribute("dir")) continue;
      if (!n.nodeValue || !/[A-Za-z0-9]/.test(n.nodeValue)) continue;
      nodes.push(n);
    }
    for (var k = 0; k < nodes.length; k++) {
      var t = nodes[k], v = t.nodeValue, m, last = 0, any = false;
      var frag = document.createDocumentFragment();
      BIDI_RUN.lastIndex = 0;
      while ((m = BIDI_RUN.exec(v))) {
        var run = m[0];
        /* لازم يكون فيه حرف أو رقم فعلاً، ومش مجرد مسافة أو قوس */
        if (!/[A-Za-z0-9]/.test(run)) continue;
        if (run.replace(/[^A-Za-z0-9]/g, "").length === 0) continue;
        /* المسافات على الطرفين تفضل بره العزل، عشان الفصل بين الكلام يفضل طبيعي */
        var lead = run.match(/^ +/), trail = run.match(/ +$/);
        var pre = lead ? lead[0] : "", post = trail ? trail[0] : "";
        var core = run.slice(pre.length, run.length - post.length);
        if (!core) continue;
        var at = m.index;
        if (pre) { frag.appendChild(document.createTextNode(pre)); at += pre.length; }
        if (at > last) frag.appendChild(document.createTextNode(v.slice(last, at)));
        var b = document.createElement("bdi");
        b.setAttribute("dir", "ltr");
        b.textContent = core;
        frag.appendChild(b);
        if (post) frag.appendChild(document.createTextNode(post));
        last = m.index + run.length;
        any = true;
      }
      if (!any) continue;
      if (last < v.length) frag.appendChild(document.createTextNode(v.slice(last)));
      t.parentNode.replaceChild(frag, t);
    }
  }

  function isolateRuns(root) {
    if (!root || !root.querySelectorAll) return;
    var els = root.querySelectorAll(BIDI_TARGETS);
    for (var i = 0; i < els.length; i++) bidiRuns(els[i]);
  }

  /* كارت المادة في الرئيسية */
  /* جملة جوه المادة: فيه نسخة أحدث، وهنا مكان تنزيلها */
  function updNote(s) {
    try {
      var latest = window.PACKS && window.PACKS.latest ? +window.PACKS.latest(s.id) : 0;
      var have = deviceVer(s.id);
      if (!latest || !have || latest <= have) return '';
      return '<div class="vnote"><span>فيه نسخة جديدة من المادة (' + arNum(latest) +
        ') واللي على جهازك ' + arNum(have) + '. <a href="#/s/' + s.id + '/versions">نزّلها من النسخ</a>.</span></div>';
    } catch (e) { return ''; }
  }

  /* علامة «تحديث» جنب اسم المادة على الكارت: الفهرس فيه نسخة أحدث من اللي
     على الجهاز. لو النسخة مش معروفة (0) مفيش علامة، مش تخمين. */
  /* أعلى نسخة موجودة على الجهاز فعلًا: بنسأل status لكل نسخة في الفهرس،
     مش بنفترض إن اللي على الجهاز هي اللي في التخزين المحلي. */
  function deviceVer(id) {
    var best = 0;
    try { best = +window.PACKS.loadedVersion(id) || 0; } catch (e) { best = 0; }
    if (best) return best;
    var cat = [];
    try { cat = (window.PACKS && window.PACKS.versions) ? window.PACKS.versions(id) : []; } catch (e) { cat = []; }
    for (var i = 0; i < cat.length; i++) {
      var v = +cat[i].version || 0;
      if (!v) continue;
      var st = pstat(id, v);
      if (st && (st.state === 'present' || st.state === 'preparing')) { if (v > best) best = v; }
    }
    if (!best) best = +activeVer(id) || 0;
    return best;
  }

  function updMark(s) {
    try {
      var latest = window.PACKS && window.PACKS.latest ? +window.PACKS.latest(s.id) : 0;
      if (!latest) return false;
      var have = deviceVer(s.id);
      return have > 0 && latest > have;
    } catch (e) { return false; }
  }

  function subjCard(s) {
      var stt = subjectState(s);
      var best = bestOf(s.id);
      var pk = null;
      try { pk = pkStatus(s.id, dv(s.id)); } catch (e) { pk = null; }
      var pct = verPct(s.id, dv(s.id));
      if (pct == null) pct = 0;
      var c = (stt === "ready")
        ? { lectures: s.lectures.length, questions: s.lectures.reduce(function (a, L) { return a + L.quiz.length; }, 0), audio: audioN(s) }
        : catalogCounts(s);
      var pkMb = (pk && pk.bytes) ? mbOf(pk.bytes) : "";
      var pill, pillCls, meta;
      if (stt === "ready" || stt === "present" || stt === "web") {
        pillCls = "live";
        pill = (stt === "ready" && pct) ? "كمّلت " + arNum(pct) + "٪" : "جاهزة";
        meta = countsLine(c);
        if (best != null) meta += '<span>·</span><span>أفضل نتيجة ' + arNum(best) + '٪</span>';
      } else if (stt === "downloading") {
        pillCls = "soon"; pill = "بتنزّل";
        meta = '<span>بتنزّل دلوقتي' + (pkMb ? ' · ' + pkMb : '') + '</span>';
      } else {
        pillCls = "soon";
        var canGet = !!(pk && (pk.canDownload || pk.canLoad));
        pill = canGet ? "تنزيل" : "مش متاحة";
        meta = canGet
          ? '<span>محتاجة تنزيل' + (pkMb ? ' · ' + pkMb : '') + '</span>'
          : '<span>مش على الجهاز ومش متاحة للتنزيل دلوقتي</span>';
      }
      return '<a class="subcard" href="#/s/' + s.id + '">' +
        '<div class="ico">' + glyph(s.id) + '</div>' +
        '<h3>' + esc(s.name) + (updMark(s) ? ' <span class="tag">تحديث</span>' : '') + ' <em>' + esc(s.en) + '</em></h3>' +
        '<div class="meta"><span class="pill ' + pillCls + '">' + pill + '</span>' + meta + '</div>' +
        ((stt === "ready" || stt === "present" || stt === "web") ? '<div class="bar"><i style="width:' + pct + '%"></i></div>' : '') + '</a>';
  }

  /* باب التنزيل: القائمة بتيجي من PACKS نفسه مش من S.subjects، عشان تشتغل
     حتى لو مفيش مادة محمّلة في الشل الرقيق. */
  function packDoor() {
    var P = window.PACKS;
    if (!P || typeof P.list !== 'function') return '';
    var list = P.list() || [];
    if (!list.length) return '';
    var rows = [];
    list.forEach(function (p) {
      var st = null;
      try { st = P.status(p.id, p.version); } catch (e) { st = null; }
      if (!st) return;
      var latest = +p.version || 1;
      var have = 0;
      try { have = P.loadedVersion(p.id) || 0; } catch (e) { have = 0; }
      var bytes = +st.bytes || +p.bytes || 0;
      var mb = bytes ? (bytes / 1048576).toFixed(1) + ' م.ب' : '';
      var act = '';
      if (st.canDownload) {
        act = '<button class="btn sm primary" data-pdl="' + esc(p.id) + '">نزّل' + (mb ? ' · ' + mb : '') + '</button>';
      } else if (st.state === 'downloading') {
        act = '<span class="mut">بينزل… ' + arNum(st.pct > 0 ? st.pct : 0) + '٪</span>';
      } else if (st.state === 'present' || st.state === 'preparing' || have) {
        act = '<a class="btn sm ghost" href="#/s/' + esc(p.id) + '">افتح</a>';
      } else {
        act = '<span class="mut">' + esc(st.msg || st.message || 'مش متاح دلوقتي') + '</span>';
      }
      var newer = (latest > have && have) ? ' <span class="tag">تحديث جديد</span>' : '';
      rows.push('<div class="prow"><span class="pname">' + esc(p.name || p.id) + newer +
        '</span><span class="pact">' + act + '</span></div>');
    });
    if (!rows.length) return '';
    return '<section class="qwrap"><h2>المواد</h2><div class="plist">' + rows.join('') + '</div></section>';
  }

  /* التنزيل كله بيتعالج من مستمع واحد على المستند (data-pdl هناك)،
     فالربط هنا اتشال عشان الضغطة الواحدة ما تطلبش التنزيل مرتين. */
  function wirePackDoor() {}

  /* تطبيق لسه ما اترّكبش عليه محتوى: الشاشة ما ينفعش تبان مكسورة. بنقول
     الخطوة الوحيدة اللي محتاجة تحصل، وبنخليها بضغطة واحدة. */
  function firstRunNote() {
    try {
      if (!(window.MzkBundle || window.MzkContent || window.MzkPacks)) return "";
      var st = (typeof window.MZK_OTA_STATE === "function") ? window.MZK_OTA_STATE() : null;
      var card = (window.MZKUpdateUI && window.MZKUpdateUI.state) ? window.MZKUpdateUI.state() : null;
      /* «بينزّل» غير «فيه تحديث»: الأولى سطر مطمئن، والتانية زرار بيعمل حاجة. */
      var moving = !!(card && (card.phase === "start" || card.phase === "progress" || card.phase === "installing"));
      var none = !!(st && ((st.newer && st.newer.current === 0) || (st.last && st.last.current === 0)));
      if (!none && !moving) return "";
      return '<div class="vnote" id="firstRun">' + ico("alert") + '<span>' +
        (moving
          ? 'المحتوى لسه بينزّل. سيب التطبيق مفتوح لحد ما يخلص، وبعدها كل المواد هتفتح.'
          : 'التطبيق لسه ما نزّلش المحتوى، وده اللي بيخلي المواد تبان مقفولة. الخطوة كلها مرة واحدة.') +
        '</span>' + (moving ? '' : ' <button class="btn sm primary" id="frGo">تحديث الآن</button>') + '</div>';
    } catch (e) { return ""; }
  }
  function wireFirstRun() {
    var b = document.getElementById("frGo");
    if (!b) return;
    b.addEventListener("click", function () {
      b.disabled = true;
      b.textContent = "بنحدّث…";
      try { if (window.MZKUpdateUI && window.MZKUpdateUI.show) window.MZKUpdateUI.show(); } catch (e) {}
      try { if (typeof window.MZK_OTA_CHECK === "function") window.MZK_OTA_CHECK(); } catch (e) {}
      setTimeout(function () {
        if (!document.body.contains(b)) return;
        b.disabled = false;
        b.textContent = "تحديث الآن";
      }, 3000);
    });
  }

  function vHome() {
    var nLec = 0, nQ = 0, nSec = 0, nAudio = 0;
    S.subjects.forEach(function (s) {
      var stt = subjectState(s);
      if (stt !== "ready" && stt !== "present" && stt !== "web") return;
      if (stt === "ready") {
        nLec += s.lectures.length;
        nAudio += audioN(s);
        s.lectures.forEach(function (L) { nQ += L.quiz.length; nSec += L.sections.length; });
      } else {
        var c = catalogCounts(s) || {};
        nLec += +c.lectures || 0; nQ += +c.questions || 0; nSec += +c.sections || 0; nAudio += +c.audio || 0;
      }
    });
    var last = lastPlace();
    var h = firstRunNote() + '<section class="hero"><h1>أهلاً بيك</h1>' +
      '<p>' + APP_NAME + ': شرح كامل لكل محاضرة، أسئلة بتصحيح وتفسير، ' +
      'وقراءة صوتية بتظليل الفقرة اللي بتتقال. كل حاجة بتتحفظ على جهازك وبتشتغل أوفلاين.</p>' +
      '<div class="row">' +
      (last ? '<a class="btn primary" href="#/s/' + last.s.id + '/l/' + last.L.n + '" data-resume="1">' + ico("play") +
        '<span>كمّل من حيث وقفت<small>' + esc(last.s.short || last.s.name) + ' · محاضرة ' + arNum(last.L.n) + '</small></span></a>' : '') +
      (function () {
        var st = pstat('electronics', 5), can = !!(st && st.canDownload);
        var going = !!(st && st.state === 'downloading');
        /* الزرار اللي بيقول «نزّل» والتنزيل شغّال بيخلّي الواجهة كلها مش مصدّقة */
        return '<a class="btn' + (last ? ' ghost' : ' primary') + '" href="#/s/electronics"' +
          (can && !going ? ' data-pdl="electronics"' : '') + '>' +
          (going ? 'بتنزّل الإلكترونيات…' : (can ? 'نزّل الإلكترونيات' : 'افتح الإلكترونيات')) + '</a>';
      })() +
      '<a class="btn ghost" href="#/exam">' + ico("quiz") + ' امتحن نفسك</a>' +
      '</div><div class="stats">' +
      '<span class="stat"><b>' + cnt(nLec) + '</b> محاضرة جاهزة</span>' +
      '<span class="stat"><b>' + cnt(nSec) + '</b> درس</span>' +
      '<span class="stat"><b>' + cnt(nQ) + '</b> سؤال بتفسير</span>' +
      (nAudio ? '<span class="stat"><b>' + cnt(nAudio) + '</b> صوت</span>' : '') +
      '<span class="stat">التقدم محفوظ على الجهاز</span>' +
      '</div></section>';

    h += '<h2 class="h2">المواد <small>' + cnt(catalogTotal()) + ' مواد</small></h2>';
    /* نفس مجموعات القايمة بالظبط، من نفس الدالة */
    subjectGroups().forEach(function (g) {
      var x = g.inst, list = g.list, open = instOpen(x);
      h += '<section class="instgroup">' + instHead(x, list.length);
      if (open) {
        if (!list.length) {
          h += '<p class="inst-empty">' + esc(x.empty || "مفيش مواد هنا لسه") + '</p>';
        } else {
          h += '<div class="subs">' + list.map(subjCard).join("") + '</div>';
        }
      }
      h += '</section>';
    });
    h += '<p class="foot">الأسئلة اللي جوه المنصة تدريبية ومبنية على المحتوى، مش أسئلة امتحانات رسمية.</p>';
    return h;
  }

  /* ---------------- versions: الشاشة ---------------- */
  var vBusy = {};   /* id@v -> {phase:"opening"} أو {err:"..."} */
  /* أي فشل في الفتح لازم يتحوّل لرسالة بتظهر. رسالة فاضية = زرار ميّت. */
  /* القاعدة، في مكان واحد: كل مرحلة غير متزامنة ليها مهلة، وسبب ظاهر،
     ومخرج. اللي بيدخل «بنجهّز…» لازم يقدر يخرج منها لو النتيجة ما وصلتش. */
  var busyTimers = {};
  function busyEnd(k) {
    if (busyTimers[k]) { clearTimeout(busyTimers[k]); delete busyTimers[k]; }
  }
  function busyStart(k, ms) {
    busyEnd(k);
    vBusy[k] = { phase: "opening" };
    busyTimers[k] = setTimeout(function () {
      delete busyTimers[k];
      var b = vBusy[k];
      if (!b || b.phase !== "opening") return;
      vBusy[k] = { err: "الفتح أخد وقت طويل من غير ما يخلص. جرّب تاني." };
      dvCache = null;
      render();
    }, ms || 30000);
  }
  function msgOf(err) {
    var m = err && err.message ? String(err.message) : "";
    if (!m || m === "download") return "التنزيل ما خلصش. جرّب تاني بعد شوية.";
    if (m === "timeout") return "التنزيل أخد وقت طويل من غير ما يتحرك. جرّب تاني.";
    if (m === "unavailable") return "النسخة دي مش على الجهاز ومش متاحة على السيرفر.";
    return m;   /* رسائل packs.js عربية وجاهزة */
  }

  function verStatus(s, v) {
    var st = pstat(s.id, v);
    var b = vBusy[s.id + "@" + v];
    if (b && b.err) return { state: "error", msg: b.err, bytes: (st && st.bytes) || 0 };
    /* التنزيل الحقيقي أهم من «بنجهّز»: vBusy بيفضل opening طول ما open()
       معلّقة، وكان بيغطّي على حالة التنزيل فالصف يقول «بنجهّزها…» وما يتحركش. */
    if (st && st.state === "downloading") return st;
    if (b && b.phase === "opening") return { state: "preparing", bytes: (st && st.bytes) || 0 };
    return st || { state: "absent", bytes: 0, canDownload: false };
  }

  function vRow(s, rec, latest, show) {
    var v = +rec.version;
    var st = verStatus(s, v);
    var meta = verMeta(s.id, v);
    var pct = verPct(s.id, v);
    var isLatest = v === latest;
    var chosen = v === activeVer(s.id);
    var isShow = v === show;
    var counts = rec.counts || {};
    var bits = [];
    if (counts.lectures) bits.push(cnt(counts.lectures) + " محاضرة");
    if (counts.sections) bits.push(cnt(counts.sections) + " درس");
    if (counts.questions) bits.push(cnt(counts.questions) + " سؤال");

    var h = '<div class="vrow' + (isShow ? ' on' : '') + '" data-v="' + v + '">';
    h += '<div class="vhead"><b>نسخة ' + arNum(v) + '</b>' +
      (isLatest ? '<span class="vtag latest">latest</span>' : '') +
      /* نسخة لسه بتنزّل مش «بتذاكر منها دلوقتي» */
      (st.state === "downloading" ? '<span class="vtag wait">بتنزّل</span>'
        : (isShow ? '<span class="vtag act">بتذاكر منها دلوقتي</span>'
              : (chosen ? '<span class="vtag wait">مختارة · مش على الجهاز</span>' : ''))) +
      (st.state === "present" ? '<span class="vtag have">على الجهاز</span>' : '') +
      '</div>';
    if (bits.length) h += '<div class="vline">' + bits.join(" · ") + '</div>';
    if (rec.at) h += '<div class="vline dim">نُشرت ' + fmtDate(rec.at) + (rec.notes ? ' · <bdi>' + esc(rec.notes) + '</bdi>' : '') + '</div>';
    else if (rec.notes) h += '<div class="vline dim"><bdi>' + esc(rec.notes) + '</bdi></div>';
    var opened = !!(meta && meta.last);
    h += '<div class="vline">' + (opened
      ? 'اتفتحت قبل كده · آخر فتح ' + fmtWhen(meta.last)
      : 'لسه ما اتفتحتش') + '</div>';
    if (pct != null && pct > 0) {
      h += '<div class="vprog"><div class="bar"><i style="width:' + pct + '%"></i></div><span>' + arNum(pct) + '٪</span></div>';
    } else if (opened) {
      h += '<div class="vline dim">' + (pct === 0 ? 'لسه ما بدأتش في النسخة دي' : 'مفيش تقدم محسوب في النسخة دي') + '</div>';
    }
    var acts = "";
    if (st.state === "downloading") {
      var p2 = (typeof st.pct === "number" && st.pct >= 0) ? st.pct : -1;
      h += '<div class="vprog"><div class="bar"><i style="width:' + (p2 >= 0 ? p2 : 8) + '%"></i></div><span>' +
        (p2 >= 0 ? arNum(p2) + "٪" : "بنستنى…") + '</span></div>';
      h += '<div class="vline">بتنزّل دلوقتي — سيب الصفحة مفتوحة.</div>';
      if (st.warn) h += '<div class="vline bad">' + esc(st.warn) + '</div>';
    } else if (st.state === "preparing") {
      h += '<div class="vline">بنجهّزها…</div>';
    } else if (st.state === "error") {
      h += '<div class="vline bad">' + esc(st.msg || "النسخة دي ما فتحتش.") + '</div>';
      acts += '<button class="btn sm primary" data-open="' + v + '">حاول تاني</button>';
    } else if (st.state === "present") {
      acts += isShow
        ? '<a class="btn sm primary" href="#/s/' + s.id + '">كمّل فيها</a>'
        : '<button class="btn sm primary" data-open="' + v + '">افتح</button>';
      if (!isLatest && !isShow && st.canDelete) acts += '<button class="btn sm ghost" data-del="' + v + '">امسح</button>';
    } else if (st.canDownload) {
      var mb = mbOf(st.bytes || rec.bytes);
      acts += '<button class="btn sm primary" data-open="' + v + '">نزّل وافتح' + (mb ? " · " + mb : "") + '</button>';
    } else if (st.canLoad) {
      acts += '<button class="btn sm primary" data-open="' + v + '">افتح</button>';
    } else {
      h += '<div class="vline dim">النسخ القديمة محتاجة تحديث التطبيق.</div>';
    }
    if (acts) h += '<div class="row vact">' + acts + '</div>';
    return h + '</div>';
  }

  function vVersions(s) {
    var list = (window.PACKS && typeof window.PACKS.versions === "function") ? window.PACKS.versions(s.id) : [];
    var latest = latestVer(s.id);
    var show = dv(s.id);
    var h = '<section class="phead"><div class="kick">Versions · ' + esc(s.en || "") + '</div>' +
      '<h1>نسخ ' + esc(s.short || s.name) + '</h1>' +
      '<p>كل نسخة ليها تقدمها وآخر فتح ليها لوحدها. النسخة الأخيرة هي اللي بتتحمّل عادي، ' +
      'والقديمة بتتحمّل لما تفتحها بس، عشان المساحة.</p></section>';
    if (!list.length) {
      return h + '<div class="empty"><h3>مفيش نسخ معروفة</h3>' +
        '<p>لسه مفيش فهرس نسخ للمادة دي. النسخة اللي على جهازك شغالة عادي.</p>' +
        '<p style="margin-top:12px"><a class="btn ghost sm" href="#/s/' + s.id + '">رجوع للمادة</a></p></div>';
    }
    h += '<div class="vlist">' + list.map(function (r) { return vRow(s, r, latest, show); }).join("") + '</div>';
    h += '<p class="foot">التقدم محفوظ لكل نسخة لوحدها. لو مسحت نسخة، تقدمها بيفضل، ولو نزّلتها تاني بتكمل من نفس المكان.</p>';
    h += '<p style="margin-top:6px"><a class="btn ghost sm" href="#/s/' + s.id + '">رجوع للمادة</a></p>';
    return h;
  }

  function wireVersions(s) {
    var box = document.querySelector(".vlist");
    if (!box) return;
    box.addEventListener("click", function (e) {
      var t = e.target.closest("[data-open],[data-del]");
      if (!t) return;
      if (t.hasAttribute("data-del")) { delVersion(s, +t.getAttribute("data-del")); return; }
      openVersion(s, +t.getAttribute("data-open"), t);
    });
  }

  function openVersion(s, v, btn) {
    var k = s.id + "@" + v;
    var prev = state.ver[s.id];
    busyStart(k);
    if (btn) { btn.disabled = true; btn.textContent = "بنجهّز…"; }
    setActiveVer(s.id, v);
    dvCache = null;
    var p = window.PACKS ? window.PACKS.open(s.id, v) : Promise.reject(new Error("no packs"));
    p.then(function () {
      busyEnd(k);
      vBusy[k] = null;
      /* التنقل نفسه بيرسم؛ بنرسم بإيدينا بس لو إحنا واقفين على نفس المسار */
      if (location.hash !== "#/s/" + s.id) location.hash = "#/s/" + s.id;
      else render();
    }).catch(function (err) {
      busyEnd(k);
      vBusy[k] = { err: msgOf(err) };
      /* الاختيار يرجع زي ما كان لو الفتح فشل */
      if (prev == null) delete state.ver[s.id]; else state.ver[s.id] = prev;
      save(true);
      dvCache = null;
      render();
    });
  }

  function delVersion(s, v) {
    var rec = (window.PACKS && window.PACKS.versionInfo) ? window.PACKS.versionInfo(s.id, v) : null;
    var mb = mbOf((rec && rec.bytes) || 0);
    if (!confirm("هتمسح نسخة " + arNum(v) + " من الجهاز" + (mb ? " (" + mb + ")" : "") +
      ". تقدمها بيفضل محفوظ، ولو فتحتها تاني هتنزّلها من جديد. متأكد؟")) return;
    var ok = false;
    try { ok = !!(window.PACKS && window.PACKS.remove(s.id, v)); } catch (e) { ok = false; }
    if (!ok) { alert("المسح مش متاح في النسخة دي."); return; }
    dvCache = null;
    render();
  }

  /* ---------------- pack (needs download) ---------------- */
  function vPack(s, pk) {
    var p = s.pack || {};
    var c = pk.counts || p.counts || {};
    var v = +pk.version || activeVer(s.id);
    var latest = latestVer(s.id);
    var old = v !== latest;
    var bytes = pk.bytes || p.bytes || 0;
    var mbTxt = mbOf(bytes);
    var going = pk.state === "downloading";
    var preparing = pk.state === "preparing";
    var failed = pk.state === "error";
    var pct = typeof pk.pct === "number" ? pk.pct : -1;
    var lines = [];
    if (c.lectures) lines.push(arNum(c.lectures) + " محاضرة");
    if (c.sections) lines.push(arNum(c.sections) + " درس");
    if (c.questions) lines.push(arNum(c.questions) + " سؤال");
    if (c.audio) lines.push(arNum(c.audio) + " مقطع صوتي");

    var title = going ? "بتنزّل دلوقتي"
      : preparing ? "بنجهّز المادة"
      : failed ? "النسخة دي ما فتحتش"
      : (old ? "نسخة " + arNum(v) + " محتاجة تنزيل" : "المادة دي محتاجة تنزيل");
    var body;
    if (going) body = "سيب الصفحة مفتوحة لحد ما التنزيل يخلص، وبعدها المادة بتفتح زي أي مادة تانية." +
      (pk.warn ? " " + esc(pk.warn) : "");
    else if (preparing) body = "الملفات موجودة على الجهاز، بنفتحها دلوقتي. لو الشاشة ما اتغيرتش بعد لحظتين، ارجع للرئيسية وافتح المادة تاني.";
    else if (failed) body = pk.msg || "حصلت مشكلة وإحنا بنفتح النسخة دي.";
    else body = "محتوى " + (old ? "النسخة دي من المادة" : "المادة") + " مش على الجهاز لسه" +
      (mbTxt ? "، وحجمه " + mbTxt : "") +
      ". بيتنزّل مرة واحدة وبيفضل على الجهاز بعد كده، والقراءة الصوتية بتشتغل أوفلاين زيه زي باقي المواد.";

    var h = '<section class="phead"><div class="kick">' + esc(s.en || "") + '</div><h1>' + esc(s.name) + '</h1>' +
      (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') +
      (old ? '<div class="row" style="margin-top:10px"><a class="btn ghost sm" href="#/s/' + s.id + '/versions">' +
        ico("list") + ' النسخ · نسخة ' + arNum(v) + ' من ' + arNum(latest) + '</a></div>' : '') +
      '</section>';
    h += '<div class="empty"><h3>' + title + '</h3><p>' + body + '</p>';
    if (lines.length) h += '<p class="note-sm">' + lines.join(" · ") + '</p>';
    if (going || preparing) {
      h += '<div class="prog" style="max-width:420px;margin:16px auto 0"><div class="bar"><i style="width:' +
        (pct >= 0 ? pct : 8) + '%"></i></div><span>' + (preparing ? "بنجهّز…" : (pct >= 0 ? arNum(pct) + "٪" : "بنستنى أول بايت…")) + '</span></div>';
    } else {
      var label = "", canGo = true;
      if (failed) label = "حاول تاني";
      else if (pk.canDownload) label = "نزّل وافتح" + (mbTxt ? " · " + mbTxt : "");
      else if (pk.canLoad) label = "افتح النسخة";
      else canGo = false;
      h += '<div class="row" style="justify-content:center;margin-top:16px">' +
        (canGo
          ? '<button class="btn primary" id="pkGo">' + ico("down") + ' ' + label + '</button>'
          : '<span class="note-sm">' + (pk.reason === "container"
              ? "النسخ القديمة محتاجة تحديث التطبيق. النسخة الأخيرة بس هي المتاحة هنا."
              : ((window.MzkContent || window.MzkPacks)
                  ? "التطبيق اللي إنت فيه مش بيعرف ينزّل النسخة دي. حدّث التطبيق وجرّب تاني."
                  : "التنزيل بيتعمل من جوه التطبيق.")) + '</span>') + '</div>';
      h += '<p class="note-sm" id="pkMsg" style="margin-top:8px"></p>';
    }
    h += '<p style="margin-top:16px"><a class="btn ghost sm" href="#/">رجوع للرئيسية</a></p></div>';
    return h;
  }

  /* التنزيل كله بيتعالج من مستمع واحد على المستند (شوف addEventListener تحت).
     الربط المباشر هنا كان بيضاعف الطلب، وكان بيعلّق مؤقّت «مفيش رد» على زرار
     بيتشال مع أول إعادة رسم، فالمؤقّت ما كانش بيوصل أبدًا. */
  function wirePack(s) {}

  /* ---------------- subject ---------------- */
  function vSubject(s) {
    var latest = latestVer(s.id);
    var av = activeVer(s.id);
    var show = dv(s.id);
    var nVers = (window.PACKS && typeof window.PACKS.versions === "function") ? window.PACKS.versions(s.id).length : 1;
    var pk = pstat(s.id, show);
    /* الفشل بيتعرض قبل أي حالة تانية: قبل كده الشرط ده كان جوه فرع
       present/preparing بس، فلما open() ترفض والنسخة مش موجودة الكارت
       كان بيرجع زي ما هو بالظبط — الضغطة الصامتة. */
    var busy0 = vBusy[s.id + "@" + show];
    if (busy0 && busy0.err) {
      return updNote(s) + vPack(s, { state: "error", version: show, msg: busy0.err,
        bytes: (pk && pk.bytes) || 0, canDownload: !!(pk && pk.canDownload) });
    }
    var note = "";
    /* فيه نسخة أحدث من اللي على الجهاز: نقولها هنا، والعنوان بيودّي للنسخ */
    if (latest && av && latest > av) {
      note += '<div class="vnote"><span>فيه نسخة جديدة من المادة (' + arNum(latest) +
        ') واللي على جهازك ' + arNum(av) + '. <a href="#/s/' + s.id + '/versions">نزّلها من النسخ</a>.</span></div>';
    }
    if (av !== latest && show === latest) {
      /* النسخة اللي اختارها مش على الجهاز: بنعرض الأخيرة ونقول له */
      note = '<div class="vnote">' + ico("alert") + '<span>نسخة ' + arNum(av) +
        ' اللي اخترتها مش على الجهاز، فإنت شايف النسخة الأخيرة (' + arNum(latest) +
        '). <a href="#/s/' + s.id + '/versions">نزّلها من صفحة النسخ</a>.</span></div>';
    }
    if (pk && (pk.state === "present" || pk.state === "preparing") && loadedVerOf(s.id) !== show) {
      /* الملفات موجودة بس مش محقونة: بنجهّز ونعيد الرسم */
      var k = s.id + "@" + show;
      var busy = vBusy[k];
      if (busy && busy.err) {
        return updNote(s) + vPack(s, { state: "error", version: show, msg: busy.err, bytes: pk.bytes || 0 });
      }
      if (!busy) {
        busyStart(k);
        (window.PACKS ? window.PACKS.open(s.id, show) : Promise.reject(new Error("no packs")))
          .then(function () { busyEnd(k); vBusy[k] = null; dvCache = null; render(); })
          .catch(function (err) {
            busyEnd(k);
            vBusy[k] = { err: msgOf(err) }; dvCache = null; render();
          });
      }
      return vPack(s, { state: "preparing", version: show, bytes: pk.bytes || 0, done: 0, total: pk.bytes || 0, pct: -1, canDownload: false });
    }
    if (pk && pk.state !== "present" && pk.state !== "preparing") return updNote(s) + vPack(s, pk);
    if (!s.ready) {
      return '<section class="phead"><div class="kick">' + esc(s.en) + '</div><h1>' + esc(s.name) + '</h1>' +
        '<p>المادة دي لسه مش متبنية في المنصة.</p></section>' +
        '<div class="empty"><h3>المرحلة الجاية</h3><p>الهيكل جاهز (تنقّل، بحث، تقدّم، صوت، اختبارات)، والمحتوى بيتضاف مادة مادة من ملفات المنهج.</p>' +
        (s.note ? '<p class="note-sm">' + esc(s.note) + '</p>' : '') +
        '<p style="margin-top:12px"><a class="btn ghost sm" href="#/">رجوع للرئيسية</a></p></div>';
    }
    var pct = subjPct(s);
    var qTotal = s.lectures.reduce(function (a, L) { return a + L.quiz.length; }, 0);
    var secTotal = s.lectures.reduce(function (a, L) { return a + L.sections.length; }, 0);
    var lastP = null;
    s.lectures.forEach(function (L) {
      var p = pget(s.id, L.n);
      if (!lastP || (p.at || 0) > (lastP.p.at || 0)) lastP = { L: L, p: p };
    });
    var best = bestOf(s.id);

    var h = note + '<section class="phead"><div class="kick">' + esc(s.en) + '</div><h1>' + esc(s.name) + '</h1>' +
      '<p>' + esc(s.desc || "") + '</p><div class="row">' +
      (lastP && (lastP.p.at || seenN(lastP.L, lastP.p)) ?
        '<a class="btn primary" href="#/s/' + s.id + '/l/' + lastP.L.n + '" data-resume="1">' + ico("play") +
        '<span>كمّل من حيث وقفت<small>محاضرة ' + arNum(lastP.L.n) + '</small></span></a>' : '') +
      '<a class="btn" href="#/exam/' + s.id + '">' + ico("quiz") + ' امتحان على المادة</a>' +
      '<a class="btn ghost" href="#/formulas/' + s.id + '">' + ico("sigma") + ' ورقة القوانين</a>' +
      '<a class="btn ghost" href="#/glossary/' + s.id + '">' + ico("book") + ' المصطلحات</a>' +
      '<a class="btn ghost" href="#/s/' + s.id + '/versions">' + ico("list") +
        '<span>النسخ' + (nVers > 1 ? '<small>بتذاكر من نسخة ' + arNum(show) + ' من ' + arNum(latest) + '</small>' : '') + '</span></a>' +
      '</div><div class="prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span>' +
      (pct ? arNum(pct) + '٪ مكتمل' : 'لسه ما بدأتش') + '</span></div>' +
      '<div class="stats"><span class="stat"><b>' + cnt(s.lectures.length) + '</b> محاضرة</span>' +
      '<span class="stat"><b>' + cnt(secTotal) + '</b> درس</span>' +
      '<span class="stat"><b>' + cnt(qTotal) + '</b> سؤال</span>' +
      (audioN(s) ? '<span class="stat"><b>' + cnt(audioN(s)) + '</b> محاضرة بصوت مسجّل</span>' : '') +
      (best != null ? '<span class="stat">أفضل نتيجة <b>' + arNum(best) + '٪</b></span>' : '') +
      (s.meta && s.meta.staff ? '<span class="stat">' + esc(s.meta.staff) + '</span>' : '') +
      '</div></section>';

    if (s.tools && s.tools.indexOf("resistor") >= 0) h += resistorTool();

    h += '<h2 class="h2">المحاضرات <small>بالترتيب</small></h2><div class="lecs">';
    s.lectures.forEach(function (L) {
      var p = pget(s.id, L.n), lp = lecPct(L, p);
      h += '<a class="leccard' + (lp >= 100 ? " done" : "") + '" href="#/s/' + s.id + '/l/' + L.n + '">' +
        '<span class="n">' + (lp >= 100 ? ico("check") : arNum(L.n)) + '</span>' +
        '<span class="body"><h3>' + esc(L.title) + '</h3>' +
        '<span class="sub"><span>' + esc(L.en || "") + '</span><span>·</span><span>' + cnt(L.sections.length) + ' درس</span>' +
        '<span>·</span><span>' + cnt(L.quiz.length) + ' سؤال</span>' +
        (L.audio && (L.audio.src || (L.audio.clips && L.audio.clips.length)) ? '<span>·</span><span style="color:var(--teal-t)">🎧 مسجّلة</span>' : '') +
        (lp ? '<span>·</span><span>' + arNum(lp) + '٪</span>' : '') + '</span>' +
        '<div class="bar"><i style="width:' + lp + '%"></i></div></span>' +
        '<span class="chev">' + ico("next") + '</span></a>';
    });
    h += '</div><p class="foot">' + (s.meta && s.meta.uni ? esc(s.meta.uni) + ' · ' : '') +
      'الشرح مبني على سلايدات المادة. الأسئلة تدريبية مش امتحانات رسمية.</p>';
    return h;
  }

  /* ---------------- resistor tool ---------------- */
  var RCOL = [["أسود", 0, "#111"], ["بني", 1, "#7b4a2a"], ["أحمر", 2, "#d93b3b"], ["برتقالي", 3, "#e08a2e"],
    ["أصفر", 4, "#e6d24a"], ["أخضر", 5, "#3fa34d"], ["أزرق", 6, "#2f6bd8"], ["بنفسجي", 7, "#8a4fc9"],
    ["رمادي", 8, "#8b8b8b"], ["أبيض", 9, "#f2f2f2"]];
  var RTOL = [["بني ±1%", 1], ["أحمر ±2%", 2], ["ذهبي ±5%", 5], ["فضي ±10%", 10]];

  function resistorTool() {
    function opts(arr, valKey, txt) {
      return arr.map(function (c, i) {
        return '<option value="' + (valKey ? c[1] : i) + '">' + c[0] + "</option>";
      }).join("");
    }
    return '<details class="toc" style="margin-bottom:16px"><summary>' + ico("sigma") +
      ' حاسبة كود ألوان المقاومة <span class="cnt">4 و 5 باندات</span></summary>' +
      '<div style="padding:12px 15px 16px">' +
      '<div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">' +
      '<label style="font-size:12px;color:var(--ink3)">الباند الأول<select id="rb1" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' + opts(RCOL) + '</select></label>' +
      '<label style="font-size:12px;color:var(--ink3)">الباند الثاني<select id="rb2" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' + opts(RCOL) + '</select></label>' +
      '<label style="font-size:12px;color:var(--ink3)">الباند الثالث (5 باندات)<select id="rb3" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' + opts(RCOL) + '</select></label>' +
      '<label style="font-size:12px;color:var(--ink3)">المضاعف<select id="rb4" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' + opts(RCOL) + '</select></label>' +
      '<label style="font-size:12px;color:var(--ink3)">السماحية<select id="rb5" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' + opts(RTOL, 1) + '</select></label>' +
      '<label style="font-size:12px;color:var(--ink3)">عدد الباندات<select id="rbands" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)"><option value="4">4</option><option value="5">5</option></select></label>' +
      '</div>' +
      '<div id="rout" style="margin-top:12px;padding:12px 14px;border-radius:11px;background:rgba(45,212,191,.08);border:1px solid var(--cyan-line);display:flex;gap:12px;align-items:baseline;flex-wrap:wrap">' +
      '<b style="font-size:22px;color:var(--teal-t);direction:ltr">—</b><span style="color:var(--ink2);font-size:13px"></span></div>' +
      '<p class="note-sm">الباندات: في المقاومة 4 باندات القيمة = (رقم١ رقم٢) × ١٠^المضاعف. في 5 باندات بيبقى فيه رقم تالت قبل المضاعف. السماحية آخر باند.</p>' +
      '</div></details>';
  }

  function wireResistor() {
    var b1 = document.getElementById("rb1");
    if (!b1) return;
    var ids = ["rb1", "rb2", "rb3", "rb4", "rb5", "rbands"].map(function (i) { return document.getElementById(i); });
    function fmt(v) {
      if (v >= 1e6) return (v / 1e6).toFixed(v % 1e6 ? 2 : 0) + " MΩ";
      if (v >= 1e3) return (v / 1e3).toFixed(v % 1e3 ? 2 : 0) + " kΩ";
      return v + " Ω";
    }
    function calc() {
      var bands = +document.getElementById("rbands").value;
      var d1 = +b1.value, d2 = +ids[1].value, d3 = +ids[2].value, mult = +ids[3].value;
      var tol = +ids[4].value;
      var base = bands === 5 ? (d1 * 100 + d2 * 10 + d3) : (d1 * 10 + d2);
      var val = base * Math.pow(10, mult);
      var out = document.getElementById("rout");
      out.innerHTML = '<b style="font-size:22px;color:var(--teal-t);direction:ltr">' + fmt(val) + '</b>' +
        '<span style="color:var(--ink2);font-size:13px">±' + tol + '% · من ' + fmt(val * (1 - tol / 100)) +
        ' لـ ' + fmt(val * (1 + tol / 100)) + '</span>';
      ids[2].disabled = bands !== 5;
    }
    document.getElementById("rb1").value = "1";
    document.getElementById("rb2").value = "0";
    document.getElementById("rb3").value = "0";
    document.getElementById("rb4").value = "2";
    document.getElementById("rb5").value = "5";
    ids.forEach(function (el) { if (el) el.addEventListener("change", calc); });
    calc();
  }

  /* ---------------- chapter ---------------- */
  function vChapter(s, n) {
    var L = lec(s, n);
    if (!L) return '<div class="empty">المحاضرة مش موجودة. <a href="#/s/' + s.id + '">رجوع</a></div>';
    var prev = lec(s, n - 1), next = lec(s, n + 1);
    var p = pget(s.id, n);
    var isBm = state.bm.some(function (b) { return b.s === s.id && b.n === n; });

    var h = '<div class="chapbar">' +
      '<a class="iconbtn" href="#/s/' + s.id + '" aria-label="رجوع">' + ico("back") + '</a>' +
      '<span class="ttl">محاضرة ' + arNum(n) + ' · ' + esc(L.title) + '</span>' +
      '<button class="btn sm" id="btnListen">' + ico("sound") + ' اسمع</button>' +
      '<button class="btn sm ghost" id="btnToc">' + ico("list") + ' الفهرس</button>' +
      '</div>';

    h += '<div class="content" id="content">';
    h += '<section class="sec" id="lec-hero"><div class="hero">' +
      '<span class="kicker">' + (L.kicker || ("محاضرة " + arNum(n))) + '</span>' +
      '<h1>' + (L.h1 || esc(L.title)) + '</h1>' +
      (L.sub ? '<p class="sub">' + L.sub + '</p>' : '') +
      '<div class="meta"><span class="chip"><b>' + cnt(L.sections.length) + '</b> درس</span>' +
      '<span class="chip"><b>' + cnt(L.quiz.length) + '</b> سؤال</span>' +
      '<span class="chip">' + arNum(lecPct(L, p)) + '٪ مكتمل</span></div>' +
      '</div></section>';

    h += '<div class="ctools">' +
      '<button class="btn sm" id="btnQuick">' + ico("list2") + ' مراجعة سريعة</button>' +
      '<button class="btn sm" id="btnRecall">' + ico("alert") + ' اختبر حفظي</button>' +
      '<button class="btn sm' + (isBm ? " on" : "") + '" id="btnBm">' + ico("star") + ' علامة</button>' +
      '<button class="btn sm" id="btnNote">' + ico("note") + ' ملاحظة</button>' +
      '</div>';

    h += '<details class="toc" id="toc"><summary>' + ico("list") + ' فهرس المحاضرة <span class="cnt">' +
      cnt(L.sections.length) + ' درس · ' + cnt(L.quiz.length) + ' سؤال</span></summary><ol>';
    L.sections.forEach(function (sec, i) {
      h += '<li><a data-sec="' + sec.id + '" href="#/s/' + s.id + '/l/' + n + '/' + sec.id + '"><span class="i">' +
        arNum(i + 1) + '</span><span>' + esc(sec.title) + '</span></a></li>';
    });
    h += '<li><a data-sec="quiz" href="#/s/' + s.id + '/l/' + n + '/quiz"><span class="i">' + ico("quiz") + '</span><span>اختبر نفسك</span></a></li>';
    h += '</ol></details>';

    var enAll = enMap();
    var enNS = enAll[s.id] || (s.id === 'electronics' ? enAll : {});
    L.sections.forEach(function (sec, si) {
      var en = enNS[L.n] && enNS[L.n][sec.id];
      var TN = window.STUDY_EN_TITLES && (window.STUDY_EN_TITLES[s.id] || (s.id === 'electronics' ? window.STUDY_EN_TITLES : null));
      var titleEn = (TN && TN[L.n]) ? TN[L.n][sec.id] : null;
      var head;
      if (en) {
        head = '<div class="sec-head"><span class="num">' + arNum(si + 1) + '</span>' +
          '<h2><span class="ttl" dir="ltr">' + esc(titleEn || sec.title) + '</span> <span class="g">' + esc(sec.title) + '</span></h2>' +
          '<span class="en2">' + (L.en || '') + '</span></div>';
      } else {
        head = '';
      }
      h += '<section class="sec" id="' + sec.id + '" data-title="' + esc(sec.title) + '"' +
        (sec.quick ? ' data-quick="1"' : '') + '>' + (en ? head + '<div class="enwrap" dir="ltr">' + en + '</div>' : sec.html) + '</section>';
    });

    h += '<div id="quizslot"></div>';
    h += '<div class="row" style="margin-top:24px;padding-top:16px;border-top:1px solid var(--line)">' +
      (prev ? '<a class="btn" href="#/s/' + s.id + '/l/' + prev.n + '">' + ico("back") + ' المحاضرة ' + arNum(prev.n) + '</a>' : '') +
      (next ? '<a class="btn primary" href="#/s/' + s.id + '/l/' + next.n + '"> المحاضرة ' + arNum(next.n) + ' ' + ico("next") + '</a>'
        : '<a class="btn" href="#/exam/' + s.id + '">' + ico("quiz") + ' امتحان على المادة</a>') +
      '</div>';
    h += '<p class="foot">الشرح مبني على سلايدات المحاضرة · الأسئلة تدريبية.</p>';
    h += '</div>';
    return h;
  }

  /* ---------------- search ---------------- */
  var IDX = null;
  function buildIndex() {
    IDX = [];
    readySubjects().forEach(function (s) {
      s.lectures.forEach(function (L) {
        L.sections.forEach(function (sec) {
          var txt = stripHTML(sec.html);
          IDX.push({
            sid: s.id, sname: s.short || s.name, n: L.n, ltitle: L.title,
            sec: sec.id, stitle: sec.title, text: txt, nt: norm(txt), nst: norm(sec.title)
          });
        });
      });
    });
  }
  function runSearch(q) {
    if (!IDX) buildIndex();
    var t = norm(String(q || "").trim());
    if (t.length < 2) return [];
    var out = [];
    for (var i = 0; i < IDX.length; i++) {
      var r = IDX[i];
      var at = r.nt.indexOf(t);
      var inTitle = r.nst.indexOf(t) > -1;
      if (at < 0 && !inTitle) continue;
      out.push({ r: r, at: at < 0 ? 0 : at, score: (inTitle ? 1000 : 0) + (at < 0 ? 0 : 100) - i / 1000 });
    }
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 60);
  }

  var sp = document.getElementById("searchpanel");
  var sq = document.getElementById("sq");
  var sres = document.getElementById("sres");
  var sTimer = null, pendingTerm = null;

  function openSearch(prefill) {
    sp.hidden = false;
    document.body.style.overflow = "hidden";
    sq.value = prefill || "";
    setTimeout(function () { sq.focus(); }, 30);
    if (prefill) renderSearch(prefill);
    else sres.innerHTML = '<p class="hint">اكتب كلمة أو مصطلح — البحث بيدور في شرح كل المواد والدرس اللي فيه.</p>';
  }
  function closeSearch() {
    sp.hidden = true;
    document.body.style.overflow = "";
  }
  function renderSearch(q) {
    var hits = runSearch(q);
    sres.innerHTML = '<p class="hint" style="padding:0 4px 10px">' + cnt(hits.length) + ' نتيجة</p>';
    if (!hits.length) {
      sres.innerHTML = '<p class="hint">مفيش نتائج لـ «' + esc(q) + '». جرّب كلمة تانية أو المصطلح الإنجليزي.</p>';
      return;
    }
    sres.innerHTML += hits.map(function (h) {
      var r = h.r;
      var a = Math.max(0, h.at - 60), b = Math.min(r.text.length, h.at + norm(q).length + 110);
      var snip = (a > 0 ? "…" : "") + esc(r.text.slice(a, b)) + (b < r.text.length ? "…" : "");
      return '<a class="sres" href="#/s/' + r.sid + '/l/' + r.n + '/' + r.sec + '" data-term="' + esc(q) + '">' +
        '<div class="where">' + esc(r.sname) + ' · محاضرة ' + arNum(r.n) + ' · ' + esc(r.stitle) + '</div>' +
        '<div class="ttl">' + esc(r.ltitle) + '</div><div class="snip">' + snip + '</div></a>';
    }).join("");
  }
  if (sq) sq.addEventListener("input", function () {
    clearTimeout(sTimer);
    var v = sq.value;
    sTimer = setTimeout(function () { renderSearch(v); }, 150);
  });
  if (sres) sres.addEventListener("click", function (e) {
    var a = e.target.closest("a.sres");
    if (a) { pendingTerm = a.getAttribute("data-term"); closeSearch(); }
  });
  document.getElementById("sclose").addEventListener("click", closeSearch);
  sp.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSearch(); });
  var bsm = document.getElementById("btnSearchMobile");
  if (bsm) bsm.addEventListener("click", function () { openSearch(""); });
  var gq = document.getElementById("q");
  if (gq) {
    gq.addEventListener("focus", function () { var v = gq.value; gq.blur(); openSearch(v); });
    gq.addEventListener("keydown", function (e) { if (e.key === "Enter") openSearch(gq.value); });
  }

  /* ---------------- term highlight ---------------- */
  function nchar(c) {
    var m = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه" };
    return (m[c] || c).toLowerCase();
  }
  function normLen(s) { var o = ""; for (var i = 0; i < s.length; i++) o += nchar(s[i]); return o; }
  function markTerm(rootEl, term) {
    if (!term || !rootEl) return;
    var t = normLen(term), made = 0;
    var w = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      if (made >= 4) return;
      var txt = node.nodeValue;
      if (!txt || !/\S/.test(txt)) return;
      var at = normLen(txt).indexOf(t);
      if (at < 0) return;
      var r = document.createRange();
      r.setStart(node, at);
      r.setEnd(node, Math.min(node.nodeValue.length, at + t.length));
      var mk = document.createElement("mark");
      mk.className = "hit";
      try { r.surroundContents(mk); made++; } catch (e) {}
    });
  }

  /* ---------------- exam builder ---------------- */
  var examItems = [], examStore = { data: {} };

  /* أنواع الأسئلة: المحتوى بيكتب الاختيار من متعدد «mc» في مواد و«mcq» في مواد
     تانية، ونفس الحكاية في صح/خطأ. بنوحّدهم هنا، والمحتوى نفسه مايتلمسش. */
  var QTYPE_LABEL = { mc: "اختيار من متعدد", tf: "صح / خطأ", num: "رقمي" };
  function qtypeOf(q) {
    var t = String((q && q.type) || "").toLowerCase().trim();
    if (t === "mc" || t === "mcq" || t === "multi" || t === "choice") return "mc";
    if (t === "tf" || t === "truefalse" || t === "true-false" || t === "bool") return "tf";
    if (t === "num" || t === "number" || t === "numeric") return "num";
    return t || "mc";
  }
  function qtypeOrder(a, b) {
    var o = ["mc", "tf", "num"];
    var ia = o.indexOf(a), ib = o.indexOf(b);
    if (ia < 0) ia = 99;
    if (ib < 0) ib = 99;
    return ia - ib || (a < b ? -1 : a > b ? 1 : 0);
  }

  /* هل فيه أي نسخة من المادة دي على الجهاز؟ (مش الأخيرة بس)
     بنسأل الحاوية عن النسخ اللي نعرفها: الأخيرة، والنسخة اللي اختارها،
     والنسخ اللي اتفتحت قبل كده، وأي نسخة في فهرس النسخ. أول واحدة موجودة بترجع. */
  var instCache = {};
  function installedVer(id) {
    if (Object.prototype.hasOwnProperty.call(instCache, id)) return instCache[id];
    var cands = [];
    function add(v) { v = +v; if (v > 0 && cands.indexOf(v) < 0 && cands.length < 6) cands.push(v); }
    add(latestVer(id));
    try { add(state.ver && state.ver[id]); } catch (e) {}
    try {
      var vm = state.vmeta && state.vmeta[id];
      if (vm) Object.keys(vm).forEach(add);
    } catch (e) {}
    try {
      (window.PACKS ? window.PACKS.versions(id) : []).slice(0, 3).forEach(function (r) { add(r && r.version); });
    } catch (e) {}
    /* جهاز من إصدار أقدم من التطبيق: مفيش سجل عندنا، فبنسأل تحت الأخيرة
       بحد أقصى ٣ نسخ — مش بنلف على كل النسخ. */
    var latest = latestVer(id);
    for (var k = 1; k <= 3; k++) add(latest - k);
    for (var i = 0; i < cands.length; i++) {
      var st = pkStatus(id, cands[i]);
      if (st && (st.state === "present" || st.state === "preparing")) {
        instCache[id] = cands[i];
        return cands[i];
      }
    }
    instCache[id] = 0;
    return 0;
  }

  /* المادة المختارة في بنك الأسئلة (بتفضل مع الرسم) */
  var examPick = null;
  /* اللي ينفع نمتحن فيه: اللي محتواه محقون، أو اللي على الجهاز وهنحقنه، أو اللي على الموقع */
  function examUsable(s) {
    var st = subjectState(s);
    if (st === "ready" || st === "present" || st === "web") return true;
    return installedVer(s.id) > 0;      /* على الجهاز بنسخة أقدم من الأخيرة */
  }

  function vExam(s) {
    if (!readySubjects().length && !subjectGroups().some(function (g) {
      return g.list.some(function (x) { return subjectState(x) === "present" || subjectState(x) === "web"; });
    })) return '<div class="empty">مفيش محتوى جاهز بعد.</div>';
    if (!examPick || !subj(examPick)) {
      var firstUsable = null;
      subjectGroups().forEach(function (g) {
        if (firstUsable) return;
        for (var i = 0; i < g.list.length; i++) if (examUsable(g.list[i])) { firstUsable = g.list[i].id; break; }
      });
      examPick = (s && s.id) || (readySubjects()[0] && readySubjects()[0].id) || firstUsable || null;
    }
    var h = '<section class="phead"><div class="kick">Quiz Builder</div><h1>بنك الأسئلة والامتحان</h1>' +
      '<p>اختار المادة والمحاضرات ونوع الأسئلة وعددها، وبعدين ذاكر بوضع التدريب أو امتحن نفسك بمؤقت.</p></section>';
    h += '<div class="qwrap"><h2>' + ico("quiz") + ' إعداد الاختبار</h2><div style="display:grid;gap:12px">';
    /* المادة: نفس مجموعات الرئيسية والقايمة، من نفس الدالة */
    h += '<div><div style="font-size:12.5px;color:var(--ink3);margin-bottom:6px">المادة</div><div id="xs">';
    subjectGroups().forEach(function (g) {
      var x = g.inst, open = instOpen(x);
      var list = g.list.filter(examUsable);
      h += instHead(x, list.length);
      if (!open) return;
      if (!list.length) {
        h += '<p class="inst-empty">' + esc(x.empty || "مفيش مواد هنا لسه") + '</p>';
        return;
      }
      h += '<div class="qpicker">';
      list.forEach(function (sub) {
        var on = (examPick === sub.id) ? " on" : "";
        var stt = subjectState(sub);
        h += '<button type="button" class="qsub' + on + '" data-subj="' + esc(sub.id) + '"' +
          (stt === "ready" ? "" : ' data-need="1"') + '>' +
          '<span class="qi">' + glyph(sub.id) + '</span>' +
          '<span class="qn2">' + esc(sub.short || sub.name) + '</span>' +
          (stt === "web" ? '<span class="qw">من السيرفر</span>' : '') +
          '</button>';
      });
      h += '</div>';
    });
    h += '</div></div>';
    h += '<div><div style="font-size:12.5px;color:var(--ink3);margin-bottom:6px">المحاضرات</div><div id="xchaps" style="display:flex;flex-wrap:wrap;gap:8px"></div></div>';
    h += '<div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">' +
      '<label style="font-size:12.5px;color:var(--ink3)">نوع الأسئلة<select id="xtype" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' +
      '<option value="all">الكل</option></select></label>' +
      '<label style="font-size:12.5px;color:var(--ink3)">عدد الأسئلة<select id="xcount" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' +
      '<option value="10">10</option><option value="20" selected>20</option><option value="30">30</option><option value="0">كل الأسئلة</option></select></label>' +
      '<label style="font-size:12.5px;color:var(--ink3)">الوضع<select id="xmode" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' +
      '<option value="practice">تدريب (تصحيح فوري)</option><option value="exam">امتحان (مؤقت)</option></select></label>' +
      '<label style="font-size:12.5px;color:var(--ink3)">وقت الامتحان<select id="xmin" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' +
      '<option value="10">10 دقايق</option><option value="20" selected>20 دقيقة</option><option value="30">30 دقيقة</option><option value="45">45 دقيقة</option></select></label>' +
      '</div>';
    h += '<div class="row"><button class="btn primary" id="xgo">' + ico("play") + ' ابدأ</button></div></div></div>';
    h += '<div id="examslot"></div>';
    return h;
  }

  function wireExam(s) {
    var pick = document.getElementById("xs");
    if (!pick) return;
    pick.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-subj]") : null;
      if (!b) return;
      e.preventDefault();
      var id = b.getAttribute("data-subj");
      examPick = id;
      var x = subj(id);
      if (x && x.lectures && x.lectures.length) { render(); return; }
      /* مش محقونة: نفتح النسخة اللي على الجهاز لو فيه، وإلا الأخيرة، وبعدها نرسم تاني */
      if (window.PACKS && window.PACKS.open) {
        var v = installedVer(id) || dv(id);
        window.PACKS.open(id, v)
          .then(function () { dvCache = null; instCache = {}; render(); })
          .catch(function () {
            /* النسخة القديمة اللي على الجهاز مش معروف مانيفستها: نجرب الأخيرة */
            if (v && v !== dv(id)) {
              return window.PACKS.open(id, dv(id))
                .then(function () { dvCache = null; instCache = {}; render(); });
            }
            throw new Error("unavailable");
          })
          .catch(function () { alert("المادة دي مش جاهزة على الجهاز."); });
      }
    });
    /* الأنواع اللي موجودة فعلاً في المادة المختارة */
    function fillTypes() {
      var sel = document.getElementById("xtype");
      if (!sel) return;
      var x = subj(examPick) || { lectures: [] };
      var seen = {}, list = [];
      (x.lectures || []).forEach(function (L) {
        (L.quiz || []).forEach(function (q) {
          var t = qtypeOf(q);
          if (!seen[t]) { seen[t] = 1; list.push(t); }
        });
      });
      list.sort(qtypeOrder);
      var keep = sel.value;
      sel.innerHTML = '<option value="all">الكل</option>' + list.map(function (t) {
        return '<option value="' + esc(t) + '">' + esc(QTYPE_LABEL[t] || t) + '</option>';
      }).join("");
      if (keep && (keep === "all" || seen[keep])) sel.value = keep;
    }
    function chapList() {
      var x = subj(examPick) || { lectures: [] };
      fillTypes();
      var box = document.getElementById("xchaps");
      box.innerHTML = (x.lectures || []).map(function (L) {
        return '<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;color:var(--ink2);border:1px solid var(--line);border-radius:999px;padding:4px 10px;cursor:pointer">' +
          '<input type="checkbox" value="' + L.n + '" checked>' + arNum(L.n) + '. ' + esc(L.title) + "</label>";
      }).join("");
    }
    chapList();

    document.getElementById("xgo").addEventListener("click", function () {
      var x = subj(examPick);
      if (!x) { alert("اختار مادة الأول."); return; }
      var chaps = [].map.call(document.querySelectorAll("#xchaps input:checked"), function (i) { return +i.value; });
      if (!chaps.length) { alert("اختار محاضرة واحدة على الأقل."); return; }
      var type = document.getElementById("xtype").value;
      var count = +document.getElementById("xcount").value;
      var mode = document.getElementById("xmode").value;
      var mins = +document.getElementById("xmin").value;

      var pool = [];
      x.lectures.forEach(function (L) {
        if (chaps.indexOf(L.n) < 0) return;
        L.quiz.forEach(function (q) {
          if (type !== "all" && qtypeOf(q) !== type) return;
          pool.push({ q: q, tag: "محاضرة " + arNum(L.n) + " · " + L.title });
        });
      });
      if (!pool.length) { alert("مفيش أسئلة بالنوع ده في المحاضرات المختارة."); return; }
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), t = pool[i];
        pool[i] = pool[j]; pool[j] = t;
      }
      examItems = count ? pool.slice(0, Math.min(count, pool.length)) : pool;
      examStore = { data: {} };
      var slot = document.getElementById("examslot");
      slot.innerHTML = "";
      var wrap = document.createElement("div");
      slot.appendChild(wrap);
      window.QuizEngine.render(wrap, examItems, {
        mode: mode,
        minutes: mode === "exam" ? mins : 0,
        title: mode === "exam" ? "امتحان تجريبي" : "تدريب",
        note: cnt(examItems.length) + " سؤال من " + cnt(chaps.length) + " محاضرة · " +
          (mode === "exam" ? "الإجابات مخفية لحد التسليم، والوقت " + arNum(mins) + " دقيقة." : "تصحيح فوري مع تفسير كل إجابة.") +
          " الأسئلة تدريبية مش امتحانات رسمية.",
        store: {
          get: function (i) { return examStore.data[i]; },
          set: function (i, v) { examStore.data[i] = v; },
          clear: function () { examStore.data = {}; }
        },
        onSubmit: function (res) {
          var t = state.tests[x.id] || (state.tests[x.id] = {});
          if (t.best == null || res.pct > t.best) { t.best = res.pct; t.at = Date.now(); save(true); }
        }
      });
      slot.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------------- mistakes ---------------- */
  function collectMistakes() {
    var out = [];
    readySubjects().forEach(function (s) {
      s.lectures.forEach(function (L) {
        var p = pget(s.id, L.n);
        Object.keys(p.qa || {}).forEach(function (k) {
          var a = p.qa[k];
          var q = L.quiz[+k];
          if (!q || !a || a.ok) return;
          out.push({ s: s, L: L, i: +k, q: q, at: a.at || 0 });
        });
      });
    });
    out.sort(function (a, b) { return b.at - a.at; });
    return out;
  }
  function vMistakes() {
    var m = collectMistakes();
    var h = '<section class="phead"><div class="kick">Review</div><h1>مراجعة أخطائي</h1>' +
      '<p>كل سؤال غلطت فيه بيتجمع هنا لحد ما تحله صح في الدرس.</p></section>';
    if (!m.length) return h + '<div class="empty"><h3>مفيش أخطاء مسجّلة</h3><p>أول ما تحل أسئلة وتغلط في حاجة، هتلاقيها هنا للمراجعة.</p></div>';
    h += '<div class="list">' + m.map(function (x) {
      return '<a class="item" href="#/s/' + x.s.id + '/l/' + x.L.n + '/quiz">' +
        '<span class="k">' + arNum(x.L.n) + '</span><span class="t">' +
        window.QuizEngine.plain(x.q.q) + '<small>' + esc(x.s.short || x.s.name) + ' · محاضرة ' + arNum(x.L.n) + '</small></span></a>';
    }).join("") + '</div>';
    return h;
  }

  /* ---------------- formula sheet ---------------- */
  function formulasOf(s) {
    var out = [];
    s.lectures.forEach(function (L) {
      L.sections.forEach(function (sec) {
        if (sec.html.indexOf("formula") < 0) return;
        var d = document.createElement("div");
        d.innerHTML = sec.html;
        var fs = d.querySelectorAll(".formula");
        for (var i = 0; i < fs.length; i++) {
          out.push({ n: L.n, ltitle: L.title, sec: sec.id, stitle: sec.title, html: fs[i].outerHTML });
        }
      });
    });
    return out;
  }
  function vFormulas(s) {
    var list = [];
    if (s) list = formulasOf(s);
    else readySubjects().forEach(function (x) { formulasOf(x).forEach(function (f) { f.sname = x.short || x.name; list.push(f); }); });
    var h = '<section class="phead"><div class="kick">Formula Sheet</div><h1>ورقة القوانين</h1>' +
      '<p>كل القوانين اللي في المنهج في مكان واحد، بترتيب المحاضرات.</p></section>';
    if (!list.length) return h + '<div class="empty">مفيش قوانين مستخرجة.</div>';
    h += '<div class="content"><div style="display:flex;flex-direction:column;gap:10px">' + list.map(function (f) {
      return '<div><div style="font-size:11.5px;color:var(--ink3);margin-bottom:4px">' +
        (f.sname ? esc(f.sname) + " · " : "") + 'محاضرة ' + arNum(f.n) + ' · ' + esc(f.stitle) + '</div>' + f.html + '</div>';
    }).join("") + '</div></div>';
    return h;
  }

  /* ---------------- glossary ---------------- */
  var GLOSS = null;
  function buildGloss() {
    GLOSS = [];
    var seen = {};
    readySubjects().forEach(function (s) {
      s.lectures.forEach(function (L) {
        L.sections.forEach(function (sec) {
          var d = document.createElement("div");
          d.innerHTML = sec.html;
          var els = d.querySelectorAll(".en");
          for (var i = 0; i < els.length; i++) {
            var raw = (els[i].textContent || "").replace(/\s+/g, " ").trim();
            if (!raw || raw.length < 2 || raw.length > 60) continue;
            if (/[\u0600-\u06ff]/.test(raw)) continue;
            var block = els[i].closest("p,h3,li,td,th,div") || els[i].parentNode;
            var ctxAll = (block.textContent || "").replace(/\s+/g, " ").trim();
            var parts = raw.split(/\s*[,/·]\s*/).filter(function (x) { return x.length > 1 && x.length < 40; });
            if (!parts.length) parts = [raw];
            parts.forEach(function (term) {
              var key = norm(term);
              if (seen[key]) return;
              seen[key] = 1;
              var ctx = ctxAll.replace(raw, " ").replace(/\s+/g, " ").trim();
              if (ctx.length > 150) ctx = ctx.slice(0, 150) + "…";
              GLOSS.push({ term: term, ctx: ctx || ctxAll.slice(0, 120), sid: s.id, sname: s.short || s.name, n: L.n, sec: sec.id, stitle: sec.title });
            });
          }
        });
      });
    });
    return GLOSS;
  }
  function vGlossary(s) {
    var all = GLOSS || buildGloss();
    var list = s ? all.filter(function (g) { return g.sid === s.id; }) : all;
    var h = '<section class="phead"><div class="kick">Glossary</div><h1>قاموس المصطلحات</h1>' +
      '<p>المصطلح الإنجليزي وجنبه مكانه في الشرح. استخدم الفلتر للتصفية.</p>' +
      '<div class="row"><input id="gfilter" placeholder="فلتر: مثل voltage" style="flex:1;min-width:180px;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-family:inherit"></div></section>';
    h += '<div class="list" id="glist">' + list.map(function (g) {
      return '<a class="item" data-t="' + esc(g.term.toLowerCase()) + '" href="#/s/' + g.sid + '/l/' + g.n + '/' + g.sec + '">' +
        '<span class="k" style="direction:ltr;text-align:left">' + esc(g.term) + '</span>' +
        '<span class="t">' + esc(g.ctx) + '<small>' + esc(g.sname) + ' · محاضرة ' + arNum(g.n) + ' · ' + esc(g.stitle) + '</small></span></a>';
    }).join("") + "</div>";
    return h;
  }
  function wireGloss() {
    var f = document.getElementById("gfilter");
    if (!f) return;
    f.addEventListener("input", function () {
      var v = f.value.toLowerCase().trim();
      [].forEach.call(document.querySelectorAll("#glist .item"), function (el) {
        var t = el.getAttribute("data-t");
        el.style.display = (!v || t.indexOf(v) > -1) ? "" : "none";
      });
    });
  }

  /* ---------------- notes & bookmarks ---------------- */
  function vNotes() {
    var h = '<section class="phead"><div class="kick">Notebook</div><h1>العلامات والملاحظات</h1>' +
      '<p>العلامات بترجعك لنفس القسم، والملاحظات بتتحفظ على الجهاز.</p></section>';
    if (!state.bm.length && !state.notes.length) {
      return h + '<div class="empty"><h3>لسه فاضي</h3><p>من أي محاضرة اضغط «علامة» أو «ملاحظة» وهتلاقيها هنا.</p></div>';
    }
    if (state.bm.length) {
      h += '<h2 class="h2">العلامات <small>' + cnt(state.bm.length) + '</small></h2><div class="list">' +
        state.bm.map(function (b) {
          return '<a class="item" href="#/s/' + esc(b.s) + '/l/' + esc(b.n) + '/' + esc(b.sec || "") + '">' +
            '<span class="k">' + arNum(b.n) + '</span><span class="t">' + esc(b.title || "") +
            '<small>' + esc(b.sname || "") + '</small></span></a>';
        }).join("") + "</div>";
    }
    if (state.notes.length) {
      h += '<h2 class="h2">الملاحظات <small>' + cnt(state.notes.length) + '</small></h2><div class="list">' +
        state.notes.map(function (n) {
          return '<a class="item" href="#/s/' + esc(n.s) + '/l/' + esc(n.n) + '/' + esc(n.sec || "") + '">' +
            '<span class="k">' + arNum(n.n) + '</span><span class="t">' + esc(n.text) +
            '<small>' + esc(n.sname || "") + ' · ' + esc(n.title || "") + '</small></span></a>';
        }).join("") + "</div>";
    }
    return h;
  }

  /* عدد المحاضرات اللي ليها صوت مسجّل — بيتحسب من خريطة الصوت نفسها */
  function audioAvailLine() {
    var out = [];
    (S.subjects || []).forEach(function (subj) {
      var total = (subj.lectures || []).length;
      if (!total) return;
      var done = (subj.lectures || []).filter(function (L) { return L.audio && (L.audio.src || (L.audio.clips && L.audio.clips.length)); }).length;
      if (done === 0 && total > 0 && subj.ready === false) return;
      out.push(subj.short + ': ' + cnt(done) + ' من ' + cnt(total));
    });
    return 'الصوت المسجّل — ' + (out.length ? out.join(' · ') : 'لسه بيتبني');
  }

  /* ---------------- settings ---------------- */
  /* مكان نشر الباندل: بيتقرأ منه رقم المحتوى المنشور للمقارنة بس. */
  var PUB_BUNDLE = "https://mahmoudelkenawy.github.io/mzk-study/apk/p1/bundle.json";
  function vSettings() {
    var h = '<section class="phead"><div class="kick">Settings</div><h1>الإعدادات</h1>' +
      '<p>التقدم كله محفوظ في المتصفح على الجهاز ده.</p></section>';
    h += '<div class="qwrap"><h2>' + ico("gear") + ' العرض والصوت</h2><div style="display:grid;gap:12px">' +
      '<div class="row"><button class="btn sm" id="stTheme">تبديل الوضع الليلي/النهاري</button>' +
      '<button class="btn sm" id="stFs">حجم الخط: ' + arNum(state.fs) + '</button>' +
      '<button class="btn sm" id="stFocus">وضع التركيز</button></div>' +
      '<p class="note-sm" id="stAudioLine">' + audioAvailLine() + '</p>' +
      '<p class="note-sm">الصوت: بتختار الصوت والسرعة من شريط التشغيل تحت، والوضع (شرح كامل / خلاصة فقط) كمان.</p>' +
      '</div></div>';
    h += '<div class="qwrap"><h2>' + ico("note") + ' التقدم</h2>' +
      '<div class="row"><button class="btn sm" id="stExport">صدّر التقدم (JSON)</button>' +
      '<label class="btn sm" style="cursor:pointer">استورد التقدم<input type="file" id="stImport" accept="application/json" style="display:none"></label>' +
      '<button class="btn sm ghost" id="stReset">مسح كل التقدم</button></div>' +
      '<p class="note-sm">التصدير بينقل: آخر مكان، الأقسام اللي قريتها، إجابات الأسئلة، أفضل نتيجة، العلامات والملاحظات.</p></div>';
    h += '<div class="qwrap"><h2>' + ico("gear") + ' النسخة والتحديث</h2>' +
      '<p class="note-sm" id="stVer">إصدار التطبيق (الغلاف): بيتقرأ…</p>' +
      '<p class="note-sm" id="stContent">نسخة المحتوى: بيتقرأ…</p>' +
      '<div class="row"><button class="btn sm" id="stUpd">تحقق من التحديثات</button></div>' +
      '<p class="note-sm" id="stUpdMsg"></p></div>';
    return h;
  }
  function wireSettings() {
    var t = document.getElementById("stTheme");
    if (!t) return;
    t.addEventListener("click", function () { applyTheme(state.theme === "dark" ? "light" : "dark"); });
    document.getElementById("stFs").addEventListener("click", cycleFs);
    document.getElementById("stFocus").addEventListener("click", function () {
      document.body.classList.toggle("focus"); save();
    });
    var verEl = document.getElementById("stVer");
    if (verEl) {
      var setVer = function (v) {
        verEl.textContent = v ? "إصدار التطبيق (الغلاف): " + iso(v)
          : "إصدار التطبيق (الغلاف): مش متاح في نسخة الويب، بيبان جوه التطبيق.";
      };
      try {
        var info = window.MzkUpdateInfo;
        if (info && typeof info.get === "function") {
          var got = info.get();
          if (got && typeof got.then === "function") got.then(setVer).catch(function () { setVer(""); });
          else setVer(got);
        } else setVer("");
      } catch (e) { setVer(""); }
    }
    /* نسخة المحتوى: رقم الباندل اللي شغال دلوقتي، وجنبه هل فيه أحدث منه.
       الرقم بييجي من ميتا في الصفحة أو bundle.json جنب الصفحة،
       والأحدث من فحص الحاوية نفسها (MZKUpdateUI). */
    var contentEl = document.getElementById("stContent");
    if (contentEl) {
      var knownVer = 0, pubVer = 0, webVer = "";
      var paintContent = function () {
        var latest = pubVer;
        if (!latest) {
          try {
            var st = window.MZKUpdateUI && typeof window.MZKUpdateUI.state === "function" ? window.MZKUpdateUI.state() : null;
            if (st && st.avail) latest = +String(st.avail).replace(/^v/, "") || 0;
          } catch (e) {}
        }
        if (!knownVer) {
          /* ٠ معناها «ما اترّكبش محتوى»، مش نسخة رقم صفر */
          contentEl.textContent = (latest
            ? "نسخة المحتوى: لسه ما اترّكبش أي محتوى. آخر نسخة منشورة " + iso("v" + latest) +
              " — هتنزل لوحدها، أو اضغط «تحقق من التحديثات»."
            : "نسخة المحتوى: مش معروفة في النسخة دي — التطبيق بيقولك لو فيه تحديث لما تفتحه.") +
            (webVer ? " · نسخة الويب " + webVer : "");
          return;
        }
        contentEl.textContent = "نسخة المحتوى: " + iso("v" + knownVer) +
          (latest > knownVer ? " · فيه " + iso("v" + latest) + " متاح"
            : (latest ? " · محدّثة" : "")) +
          (webVer ? " · نسخة الويب " + webVer : "");
      };
      /* آخر نسخة منشورة على السيرفر — مقارنة بس اللي شغال عندنا */
      try {
        fetch(PUB_BUNDLE, { cache: "no-store" })
          .then(function (r) { return r && r.ok ? r.json() : null; })
          .then(function (j) { pubVer = (j && +j.version) || 0; paintContent(); })
          .catch(function () {});
      } catch (e) {}
      var localBundle = function () {
        try {
          var m = document.querySelector('meta[name="mzk-bundle"]');
          if (m && +m.getAttribute("content")) return Promise.resolve(+m.getAttribute("content"));
        } catch (e) {}
        if (+window.MZK_BUNDLE) return Promise.resolve(+window.MZK_BUNDLE);
        try {
          return fetch("bundle.json", { cache: "no-store" })
            .then(function (r) { return r && r.ok ? r.json() : null; })
            .then(function (j) { return (j && +j.version) || 0; })
            .catch(function () { return 0; });
        } catch (e) { return Promise.resolve(0); }
      };
      localBundle().then(function (v) { knownVer = +v || 0; paintContent(); });
      /* نسخة الويب: رقم بناء الغلاف اللي الصفحة شغّالة عليه دلوقتي،
         عشان «التحديث وصل ولا لأ» يبقى ظاهر على الشاشة مش في الكلام. */
      try {
        fetch("assets/version.json", { cache: "no-store" })
          .then(function (r) { return r && r.ok ? r.json() : null; })
          .then(function (j) {
            if (!j || !j.worker) return;
            webVer = j.worker + (j.built ? " · " + String(j.built).slice(0, 10) : "");
            paintContent();
          })
          .catch(function () {});
      } catch (e) {}
      setTimeout(paintContent, 3500);
    }
    var updBtn = document.getElementById("stUpd");
    if (updBtn) updBtn.addEventListener("click", function () {
      var msg = document.getElementById("stUpdMsg");
      var api = window.MzkUpdate;
      if (!api || typeof api.check !== "function") {
        if (msg) msg.textContent = "التحقق من التحديثات بيشتغل جوه تطبيق الأندرويد. إنت دلوقتي على نسخة الويب.";
        return;
      }
      var old = updBtn.textContent;
      updBtn.disabled = true; updBtn.textContent = "بيتحقق…";
      if (msg) msg.textContent = "بنسأل خدمة التحديث…";
      /* الحاوية بتبلّغ بحالتها في MZKUpdateUI.state(): بنقراها لحد ما تتغيّر
         أو الـ٨ ثواني يخلصوا. قبل كده كان فيه مسار بيرجّع رسالة فاضية بعد
         ٨٠٠ مللي، فرسالة «مفيش رد» ما كانتش بتوصل أبدًا بالبناء. */
      var readSt = function () {
        try {
          return (window.MZKUpdateUI && typeof window.MZKUpdateUI.state === "function")
            ? (window.MZKUpdateUI.state() || null) : null;
        } catch (e) { return null; }
      };
      var report = function (s2) {
        if (!s2 || !s2.phase) return null;
        var ph = String(s2.phase).toLowerCase();
        if (ph === "available") return "فيه تحديث جديد" + (s2.avail ? " · النسخة " + s2.avail : "") + ". التنزيل من خانة التحديث.";
        if (ph === "none" || ph === "idle") return "إنت على آخر نسخة. مفيش تحديث.";
        if (ph === "start" || ph === "progress") return "التحديث بينزّل دلوقتي.";
        if (ph === "installing") return "التحديث اتنزّل وبيتثبّت.";
        if (ph === "done") return "التحديث اتنزّل. اقفل التطبيق وافتحه عشان يثبت.";
        if (ph === "error") return s2.msg || "التحديث وقف. جرّب تاني.";
        if (ph === "need_permission") return s2.msg || "محتاج إذن التثبيت من إعدادات الجهاز.";
        return null;
      };
      /* فحص الملفات (MzkBundle) له حالة تانية غير حالة نسخة الغلاف: بنقراها
         كمان، عشان «تحقق» ما يفضلش ساكت لما التحديث يكون تحديث محتوى. */
      var readOta = function () {
        try { return (typeof window.MZK_OTA_STATE === "function") ? window.MZK_OTA_STATE() : null; }
        catch (e) { return null; }
      };
      var ph0 = String((readSt() || {}).phase || "").toLowerCase();
      var done = false, t0 = Date.now();
      var watch = null;
      var finish = function (t) {
        if (done) return; done = true;
        if (watch) clearInterval(watch);
        updBtn.disabled = false; updBtn.textContent = old;
        if (msg) msg.textContent = t || "";
      };
      watch = setInterval(function () {
        if (done) return;
        var s2 = readSt();
        var ph = String((s2 && s2.phase) || "").toLowerCase();
        var quiet = (!ph) || (ph === ph0 && (ph === "idle" || ph === "none"));
        if (!quiet) { var t = report(s2); if (t) { finish(t); return; } }
        var o2 = readOta();
        if (o2 && o2.newer) {
          finish("فيه محتوى جديد: النسخة " + iso("v" + o2.newer.version) +
            " (اللي عندك " + iso("v" + (o2.newer.current || 0)) + "). نزّله من خانة التحديث فوق.");
          return;
        }
        if (Date.now() - t0 > 8000) finish("مفيش رد من خدمة التحديث. جرّب تاني بعد شوية.");
      }, 400);
      try {
        /* «تحقق» بيسأل الاتنين: نسخة الغلاف والملفات */
        try { if (typeof window.MZK_OTA_CHECK === "function") window.MZK_OTA_CHECK(); } catch (e) {}
        var r = api.check();
        if (r && typeof r.then === "function") {
          r.then(function (res) {
            if (done) return;
            var t = report(readSt()) || (res && typeof res === "object" ? report(res) : null);
            if (t) finish(t);   /* وإلا المراقب فوق هو اللي بيقرر */
          }).catch(function () { finish("التحقق فشل. جرّب تاني."); });
        }
      } catch (e) { finish("التحقق فشل. جرّب تاني."); return; }
    });
    document.getElementById("stExport").addEventListener("click", exportProgress);
    document.getElementById("stImport").addEventListener("change", importProgress);
    document.getElementById("stReset").addEventListener("click", function () {
      if (!confirm("هتمسح كل التقدم والعلامات والملاحظات من الجهاز. متأكد؟")) return;
      SUPPRESS = true;
      clearTimeout(saveT);
      try {
        localStorage.removeItem(LS);
        localStorage.removeItem(LSB);
        localStorage.removeItem("mzk.probe");
      } catch (e) {}
      location.reload();
    });
  }
  function exportProgress() {
    var blob = new Blob([JSON.stringify(state, null, 1)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mzk-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  /* ملف التقدم بييجي من برّه الجهاز، فمينفعش نثق في شكله.
     بنبني حالة نضيفة من الحقول المعروفة بس: أي مفتاح غريب بيتشال، النصوص بتتقص،
     والمعرّفات بتتحقق — عشان الملف ما يقدرش يحقن HTML أو يخرّب الحالة. */
  function safeStr(v, max) { return typeof v === "string" ? v.slice(0, max || 200) : ""; }
  function safeId(v) { return typeof v === "string" && /^[A-Za-z0-9_-]{0,48}$/.test(v) ? v : ""; }
  function safeNum(v, lo, hi, dflt) {
    return (typeof v === "number" && isFinite(v)) ? Math.min(hi, Math.max(lo, v)) : dflt;
  }
  function safeObj(v) { return (v && typeof v === "object" && !Array.isArray(v)) ? v : null; }

  function sanitizeState(o) {
    var out = JSON.parse(JSON.stringify(DEF));
    o = safeObj(o);
    if (!o) return out;
    out.theme = o.theme === "light" ? "light" : "dark";
    out.palette = safeId(o.palette) || DEF.palette;
    out.fs = safeNum(o.fs, 12, 26, DEF.fs);
    out.rate = safeNum(o.rate, 0.5, 2, DEF.rate);
    out.zoom = safeNum(o.zoom, 0.8, 1.6, 1);
    out.voice = safeStr(o.voice, 200);
    out.mode = o.mode === "summary" ? "summary" : "full";
    out.autoScroll = o.autoScroll !== false;
    var last = safeObj(o.last);
    if (last) out.last = { s: safeId(last.s), n: safeNum(last.n, 0, 999, 0), sec: safeId(last.sec) };
    /* التقدّم: prog[مادة][محاضرة] وvprog[مادة][نسخة][محاضرة] — مستويين وتلاتة.
       أي حقل في DEF لازم يعدّي من هنا، وإلا الاستيراد بيسقطه بصمت. */
    function cleanProg(src) {
      var keep = {}, subj = safeObj(src);
      if (!subj) return keep;
      Object.keys(subj).slice(0, 300).forEach(function (lk) {
        if (!/^\d{1,3}$/.test(lk)) return;
        var q = safeObj(subj[lk]);
        if (!q) return;
        var p = { seen: {}, qa: {}, y: safeNum(q.y, 0, 200000, 0), apos: safeNum(q.apos, 0, 20000, 0),
                  abid: safeId(q.abid), at: safeNum(q.at, 0, 4e12, 0) };
        var seen = safeObj(q.seen);
        if (seen) Object.keys(seen).slice(0, 500).forEach(function (k) { var kk = safeId(k); if (kk) p.seen[kk] = 1; });
        var qa = safeObj(q.qa);
        if (qa) Object.keys(qa).slice(0, 500).forEach(function (k) {
          if (!/^\d{1,4}$/.test(k)) return;
          var a = safeObj(qa[k]);
          if (!a) return;
          var v = a.v;
          if (typeof v === "string") v = v.slice(0, 60);
          else if (typeof v !== "number") v = null;
          p.qa[k] = { v: v, ok: !!a.ok, revealed: !!a.revealed, at: safeNum(a.at, 0, 4e12, 0) };
        });
        keep[lk] = p;
      });
      return keep;
    }
    var prog = safeObj(o.prog);
    if (prog) Object.keys(prog).slice(0, 200).forEach(function (sid) {
      var id = safeId(sid);
      if (!id) return;
      var keep = cleanProg(prog[sid]);
      if (Object.keys(keep).length) out.prog[id] = keep;
    });
    /* vprog[مادة][نسخة][محاضرة] — تقدم النسخ القديمة */
    var vprog = safeObj(o.vprog);
    if (vprog) Object.keys(vprog).slice(0, 200).forEach(function (sid) {
      var id = safeId(sid), byVer = safeObj(vprog[sid]);
      if (!id || !byVer) return;
      var keepV = {};
      Object.keys(byVer).slice(0, 40).forEach(function (vk) {
        if (!/^\d{1,6}$/.test(vk)) return;
        var keep = cleanProg(byVer[vk]);
        if (Object.keys(keep).length) keepV[vk] = keep;
      });
      if (Object.keys(keepV).length) out.vprog[id] = keepV;
    });
    /* ver / pv: مادة -> رقم نسخة */
    var ver = safeObj(o.ver);
    if (ver) Object.keys(ver).slice(0, 200).forEach(function (sid) {
      var id = safeId(sid), v = ver[sid];
      if (id && typeof v === "number" && isFinite(v) && v > 0) out.ver[id] = v;
    });
    var pv = safeObj(o.pv);
    if (pv) Object.keys(pv).slice(0, 200).forEach(function (sid) {
      var id = safeId(sid), v = pv[sid];
      if (id && typeof v === "number" && isFinite(v) && v > 0) out.pv[id] = v;
    });
    /* vmeta[مادة][نسخة] = { opens, first, counts } */
    var vmeta = safeObj(o.vmeta);
    if (vmeta) Object.keys(vmeta).slice(0, 200).forEach(function (sid) {
      var id = safeId(sid), byVer = safeObj(vmeta[sid]);
      if (!id || !byVer) return;
      var keepM = {};
      Object.keys(byVer).slice(0, 40).forEach(function (vk) {
        if (!/^\d{1,6}$/.test(vk)) return;
        var m = safeObj(byVer[vk]);
        if (!m) return;
        var r = { opens: safeNum(m.opens, 0, 1e6, 0) };
        if (typeof m.first === "number" && isFinite(m.first)) r.first = safeNum(m.first, 0, 4e12, 0);
        var c = safeObj(m.counts);
        if (c) r.counts = { lectures: safeNum(c.lectures, 0, 1e4, 0), sections: safeNum(c.sections, 0, 1e5, 0),
                            questions: safeNum(c.questions, 0, 1e5, 0) };
        keepM[vk] = r;
      });
      if (Object.keys(keepM).length) out.vmeta[id] = keepM;
    });
    /* inst: مؤسسة -> فاتحة/مقفولة */
    var inst = safeObj(o.inst);
    if (inst) Object.keys(inst).slice(0, 200).forEach(function (k) {
      var id = safeId(k);
      if (id) out.inst[id] = !!inst[k];
    });
    var tests = safeObj(o.tests);
    if (tests) Object.keys(tests).slice(0, 200).forEach(function (sid) {
      var id = safeId(sid), t = safeObj(tests[sid]);
      if (!id || !t) return;
      out.tests[id] = { best: safeNum(t.best, 0, 100, null), at: safeNum(t.at, 0, 4e12, 0) };
    });
    if (Array.isArray(o.bm)) out.bm = o.bm.slice(0, 500).map(function (b) {
      b = safeObj(b) || {};
      return { s: safeId(b.s), n: safeNum(b.n, 0, 999, 0), sec: safeId(b.sec),
               title: safeStr(b.title, 200), sname: safeStr(b.sname, 120) };
    }).filter(function (b) { return b.s && b.n; });
    if (Array.isArray(o.notes)) out.notes = o.notes.slice(0, 500).map(function (n) {
      n = safeObj(n) || {};
      return { s: safeId(n.s), n: safeNum(n.n, 0, 999, 0), sec: safeId(n.sec),
               text: safeStr(n.text, 4000), title: safeStr(n.title, 200), sname: safeStr(n.sname, 120) };
    }).filter(function (n) { return n.text; });
    /* quick: مفاتيحه s.id + ":" + L.n، فالنقطتين جزء من المفتاح مش زينة */
    var quick = safeObj(o.quick);
    if (quick) Object.keys(quick).slice(0, 400).forEach(function (k) {
      var id = /^[A-Za-z0-9_:-]{1,80}$/.test(k) ? k : "";
      if (id) out.quick[id] = quick[k] ? 1 : 0;
    });
    return out;
  }

  function importProgress(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result);
        if (!o || typeof o !== "object" || Array.isArray(o)) { alert("الملف مش ملف تقدم صالح."); return; }
        var clean = sanitizeState(o);
        if (!Object.keys(clean.prog).length && !clean.bm.length && !clean.notes.length && !Object.keys(clean.tests).length) {
          alert("الملف مش ملف تقدم صالح.");
          return;
        }
        state = clean;
        save(true);
        alert("تم استيراد التقدم.");
        location.reload();
      } catch (err) { alert("الملف مش صالح."); }
    };
    r.readAsText(f);
  }

  /* ---------------- content enhancements ---------------- */
  function enhance(root) {
    var exs = root.querySelectorAll("[data-ex]");
    for (var e = 0; e < exs.length; e++) (function (ex) {
      var steps = [].slice.call(ex.querySelectorAll(".step"));
      var ans = ex.querySelector(".answer");
      var next = ex.querySelector("[data-next]");
      var all = ex.querySelector("[data-all]");
      var reset = ex.querySelector("[data-reset]");
      function show(n) {
        for (var i = 0; i < steps.length; i++) steps[i].classList.toggle("on", i < n);
        if (n >= steps.length && ans) ans.classList.add("on");
        if (next) next.disabled = n >= steps.length;
        if (all) all.disabled = n >= steps.length;
      }
      show(0);
      if (next) next.addEventListener("click", function () {
        var n = 0;
        for (var i = 0; i < steps.length; i++) if (steps[i].classList.contains("on")) n++;
        show(n + 1);
      });
      if (all) all.addEventListener("click", function () { show(steps.length); });
      if (reset) reset.addEventListener("click", function () {
        if (ans) ans.classList.remove("on");
        show(0);
      });
    })(exs[e]);

    /* resistor colour builder inside lecture 1 */
    var b1 = root.querySelector("#b1"), b2 = root.querySelector("#b2"),
        b3 = root.querySelector("#b3"), b4 = root.querySelector("#b4");
    if (b1 && b2 && b3 && b4) {
      var COLORS = [["أسود Black", "#111", 0], ["بني Brown", "#7b4a2a", 1], ["أحمر Red", "#d93b3b", 2],
        ["برتقالي Orange", "#e08a2e", 3], ["أصفر Yellow", "#e6d24a", 4], ["أخضر Green", "#3fa34d", 5],
        ["أزرق Blue", "#2f6bd8", 6], ["بنفسجي Violet", "#8a4fc9", 7], ["رمادي Grey", "#8b8b8b", 8], ["أبيض White", "#f2f2f2", 9]];
      var TOL = [["بني Brown ±1%", 1], ["أحمر Red ±2%", 2], ["ذهبي Gold ±5%", 5], ["فضي Silver ±10%", 10]];
      function fill(sel, arr, isTol) {
        sel.innerHTML = "";
        arr.forEach(function (c) {
          var o = document.createElement("option");
          o.value = isTol ? c[1] : c[2];
          o.textContent = c[0];
          sel.appendChild(o);
        });
      }
      fill(b1, COLORS); fill(b2, COLORS); fill(b3, COLORS); fill(b4, TOL, true);
      b1.value = 1; b2.value = 0; b3.value = 2; b4.value = 5;
      function fmt(v) {
        function trim(x, d) {
          var s = x.toFixed(d);
          if (s.indexOf(".") > -1) s = s.replace(/0+$/, "").replace(/\.$/, "");
          return s;
        }
        if (v >= 1e6) return trim(v / 1e6, 2) + " MΩ";
        if (v >= 1e3) return trim(v / 1e3, 2) + " kΩ";
        return v + " Ω";
      }
      function calc() {
        var val = (parseInt(b1.value, 10) * 10 + parseInt(b2.value, 10)) * Math.pow(10, parseInt(b3.value, 10));
        var tol = parseInt(b4.value, 10);
        var out = root.querySelector("#rOut"), note = root.querySelector("#rNote");
        if (out) out.textContent = fmt(val) + "  ±" + tol + "%";
        if (note) note.textContent = "القيمة من " + fmt(Math.round(val * (1 - tol / 100))) + " لـ " + fmt(Math.round(val * (1 + tol / 100)));
      }
      [b1, b2, b3, b4].forEach(function (s) { s.addEventListener("change", calc); });
      calc();
    }

    /* figure zoom */
    var figs = root.querySelectorAll(".fig");
    for (var f = 0; f < figs.length; f++) (function (fig) {
      var svg = fig.querySelector("svg");
      if (!svg) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "figzoom";
      btn.textContent = "⤢ تكبير";
      function toggle(ev) {
        if (ev) ev.stopPropagation();
        var on = fig.classList.toggle("zoomed");
        btn.textContent = on ? "✕ تصغير" : "⤢ تكبير";
        if (on) fig.scrollIntoView({ block: "start" });
      }
      btn.addEventListener("click", toggle);
      svg.addEventListener("click", toggle);
      fig.appendChild(btn);
    })(figs[f]);

    var pausers = root.querySelectorAll("[data-pause]");
    for (var p = 0; p < pausers.length; p++) (function (btn) {
      var fig = btn.closest(".fig");
      if (!fig) return;
      var svg = fig.querySelector("svg");
      if (!svg || !svg.pauseAnimations) return;
      var paused = false;
      btn.addEventListener("click", function () {
        paused = !paused;
        if (paused) svg.pauseAnimations(); else svg.unpauseAnimations();
        btn.textContent = paused ? "شغّل الحركة" : "إيقاف/تشغيل الحركة";
      });
    })(pausers[p]);

    var replays = root.querySelectorAll("[data-replay]");
    for (var rp = 0; rp < replays.length; rp++) (function (btn) {
      var fig = btn.closest(".fig");
      if (!fig) return;
      var svg = fig.querySelector("svg");
      if (!svg || !svg.setCurrentTime) return;
      btn.textContent = "أعد الحركة من الأول";
      btn.addEventListener("click", function () { svg.setCurrentTime(0); });
    })(replays[rp]);
  }

  /* ---------------- chapter quiz ---------------- */
  function mountQuiz(s, L) {
    var slot = document.getElementById("quizslot");
    if (!slot) return;
    var p = pget(s.id, L.n);
    var wrap = document.createElement("div");
    slot.appendChild(wrap);
    var items = L.quiz.map(function (q) {
      var ids = q.secs || (q.sec ? [q.sec] : []);
      var jumps = [];
      for (var j = 0; j < ids.length; j++) {
        for (var k = 0; k < L.sections.length; k++) {
          if (L.sections[k].id === ids[j]) {
            jumps.push({ id: ids[j], title: L.sections[k].title,
              href: "#/s/" + s.id + "/l/" + L.n + "/" + ids[j] });
          }
        }
      }
      return { q: q, jumps: jumps };
    });
    window.QuizEngine.render(wrap, items, {
      mode: "practice",
      title: "اختبر نفسك على المحاضرة",
      note: cnt(L.quiz.length) + " سؤال تدريبي على المحتوى · تصحيح فوري وكل إجابة ليها تفسير. " +
        "دي أسئلة تدريب مش أسئلة امتحان رسمي.",
      canClear: true,
      clearText: "هيمسح كل إجاباتك في مادة " + (s.name || s.id) + " كلها، في كل المحاضرات، ومش هينفع ترجّعها.",
      store: {
        get: function (i) { return p.qa[i]; },
        set: function (i, v) { p.qa[i] = v; p.at = Date.now(); save(true); updateProg(s, L); },
        del: function (i) { delete p.qa[i]; p.at = Date.now(); save(true); updateProg(s, L); },
        clear: function () { p.qa = {}; save(true); updateProg(s, L); },
        clearAll: function () {
          s.lectures.forEach(function (L2) {
            var pp = pget(s.id, L2.n);
            pp.qa = {}; pp.at = Date.now();
          });
          if (state.tests[s.id]) delete state.tests[s.id];
          save(true);
          updateProg(s, L);
        }
      },
      onUpdate: function () { updateProg(s, L); },
      onSubmit: function (res) {
        var t = state.tests[s.id] || (state.tests[s.id] = {});
        if (t.best == null || res.pct > t.best) { t.best = res.pct; t.at = Date.now(); save(true); }
      }
    });
    var q = wrap.querySelector(".qwrap");
    if (q) q.id = "quiz";
  }

  function updateProg(s, L) {
    var p = pget(s.id, L.n);
    var pct = lecPct(L, p);
    var chip = document.querySelector("#lec-hero .chip:last-child");
    if (chip) chip.innerHTML = "<b>" + arNum(pct) + "٪</b> مكتمل";
    var nav = document.querySelector('#secnav a[data-sec="quiz"]');
    if (nav) nav.style.opacity = qaN(L, p) === L.quiz.length ? ".7" : "";
  }

  /* ---------------- audio buttons per section ---------------- */
  function addSayButtons(root) {
    var secs = root.querySelectorAll("section.sec");
    for (var i = 0; i < secs.length; i++) {
      var sec = secs[i];
      var head = sec.querySelector(".sec-head");
      if (!head) continue;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "saybtn";
      b.innerHTML = ico("sound") + " اسمع من هنا";
      b.setAttribute("data-sec", sec.id);
      b.addEventListener("click", function (ev) {
        var id = ev.currentTarget.getAttribute("data-sec");
        window.AudioEngine.playSectionId(id);
      });
      head.appendChild(b);
    }
  }

  /* ---------------- chapter tracking ---------------- */
  var trackHandler = null;
  function track(s, L) {
    var secs = [].slice.call(document.querySelectorAll("#content section.sec"));
    var p = pget(s.id, L.n);
    var navLinks = [].slice.call(document.querySelectorAll("#secnav a"));
    function tick() {
      var h = window.innerHeight, active = null;
      for (var i = 0; i < secs.length; i++) {
        var r = secs[i].getBoundingClientRect();
        if (r.top < h * 0.6) {
          p.seen[secs[i].id] = 1;
          active = secs[i].id;
        }
      }
      p.y = window.scrollY;
      p.at = Date.now();
      state.last = { s: s.id, n: L.n, sec: active || "" };
      save();
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (readbar) readbar.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + "%";
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.toggle("on", navLinks[j].getAttribute("data-sec") === active);
      }
    }
    var raf = null;
    trackHandler = function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = null; tick(); });
    };
    window.addEventListener("scroll", trackHandler, { passive: true });
    tick();
  }
  function untrack() {
    if (trackHandler) window.removeEventListener("scroll", trackHandler);
    trackHandler = null;
  }

  /* ---------------- chapter tools ---------------- */
  function currentSectionId() {
    var secs = [].slice.call(document.querySelectorAll("#content section.sec"));
    var best = secs[0] ? secs[0].id : "";
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top < 140) best = secs[i].id;
    }
    return best;
  }
  function wireChapterTools(s, L) {
    var qb = document.getElementById("btnQuick");
    if (qb) {
      var on = !!state.quick[s.id + ":" + L.n];
      document.body.classList.toggle("quick", on);
      qb.classList.toggle("on", on);
      qb.addEventListener("click", function () {
        var v = !document.body.classList.contains("quick");
        document.body.classList.toggle("quick", v);
        qb.classList.toggle("on", v);
        state.quick[s.id + ":" + L.n] = v;
        save();
      });
    }
    var rb = document.getElementById("btnRecall");
    if (rb) {
      rb.addEventListener("click", function () {
        var v = document.body.classList.toggle("recall");
        rb.classList.toggle("on", v);
      });
    }
    var bb = document.getElementById("btnBm");
    if (bb) {
      bb.addEventListener("click", function () {
        var sec = currentSectionId();
        var i = -1;
        for (var k = 0; k < state.bm.length; k++) {
          if (state.bm[k].s === s.id && state.bm[k].n === L.n && state.bm[k].sec === sec) { i = k; break; }
        }
        if (i >= 0) { state.bm.splice(i, 1); bb.classList.remove("on"); }
        else {
          var title = "";
          var el = document.getElementById(sec);
          if (el) title = el.getAttribute("data-title") || "";
          state.bm.unshift({ s: s.id, n: L.n, sec: sec, title: title, sname: s.short || s.name, at: Date.now() });
          bb.classList.add("on");
        }
        save(true);
      });
    }
    var nb = document.getElementById("btnNote");
    if (nb) nb.addEventListener("click", function () {
      var sec = currentSectionId();
      var el = document.getElementById(sec);
      openModal("ملاحظة على: " + (el ? (el.getAttribute("data-title") || "") : ""), "", function (txt) {
        if (!txt.trim()) return;
        state.notes.unshift({
          s: s.id, n: L.n, sec: sec, text: txt.trim(),
          title: el ? (el.getAttribute("data-title") || "") : "",
          sname: s.short || s.name, at: Date.now()
        });
        save(true);
      });
    });
    var listen = document.getElementById("btnListen");
    if (listen) listen.addEventListener("click", function () { window.AudioEngine.play(); });
    var tocBtn = document.getElementById("btnToc");
    if (tocBtn) tocBtn.addEventListener("click", function () {
      var toc = document.getElementById("toc");
      if (toc) { toc.open = true; toc.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });

    /* toc links scroll in place (audio keeps its place) */
    [].forEach.call(document.querySelectorAll(".toc a[data-sec]"), function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var id = a.getAttribute("data-sec");
        var el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
        try { history.replaceState(null, "", "#/s/" + s.id + "/l/" + L.n + "/" + id); } catch (e) {}
      });
    });

    /* recall: tap a blurred block to reveal */
    document.getElementById("content").addEventListener("click", function (ev) {
      if (!document.body.classList.contains("recall")) return;
      var t = ev.target.closest(".formula .fx, .answer, .q .exp, .card p");
      if (t) t.classList.toggle("revealed");
    });
  }

  /* ---------------- modal ---------------- */
  var modal = document.getElementById("modal");
  var mscrim = document.getElementById("modalscrim");
  var mtitle = document.getElementById("mtitle");
  var mtext = document.getElementById("mtext");
  var msave = document.getElementById("msave");
  var mcancel = document.getElementById("mcancel");
  var mcb = null;
  function openModal(title, value, cb) {
    mtitle.textContent = title;
    mtext.value = value || "";
    mcb = cb;
    modal.style.display = "block";
    mscrim.style.display = "block";
    setTimeout(function () { mtext.focus(); }, 40);
  }
  function closeModal() {
    modal.style.display = "none";
    mscrim.style.display = "none";
    mcb = null;
  }
  if (msave) msave.addEventListener("click", function () {
    var cb = mcb, v = mtext.value;
    closeModal();
    if (cb) cb(v);
  });
  if (mcancel) mcancel.addEventListener("click", closeModal);
  if (mscrim) mscrim.addEventListener("click", closeModal);

  /* ---------------- render ---------------- */
  var currentKey = null;
  var lastRouteKey = null;
  var renderIsNavigation = false;
  function routeKey(r) {
    return r.v + "|" + (r.s ? r.s.id : "") + "|" + (r.n == null ? "" : r.n) + "|" + (r.sec || "");
  }
  /* أي استثناء في الرسم مايقفلش الصفحة: بنطلع رسالة واضحة بدل شاشة فاضية،
     وبنكتب الخطأ في الكونسول عشان يبقى معروف. */
  function renderBroken(err) {
    try { if (window.console && console.error) console.error("mzk render:", (err && err.stack) || err); } catch (e) {}
    try {
      view.innerHTML = '<section class="hero"><h1>أهلاً بيك</h1>' +
        '<p>حصلت مشكلة في تحميل الصفحة.</p><div class="row">' +
        '<a class="btn primary" href="#/" id="btnReload">حاول تاني</a></div></section>';
      var b = document.getElementById("btnReload");
      if (b) b.addEventListener("click", function (e) { e.preventDefault(); location.reload(); });
    } catch (e) {}
    try { renderSide(parse()); } catch (e) {}
  }

  function render() {
    try { renderInner(); }
    catch (err) { renderBroken(err); }
  }

  function renderInner() {
    var r = parse();
    untrack();
    dvCache = null;
    stCache = null;
    shownPacks = {};   /* بيتملي تاني وإحنا بنبني الشاشة */
    /* إعادة الرسم مش تنقّل: السكرول بيرجع لأوله لما المسار يتغير بس،
       مش كل مرة الحاوية تبعت تقدّم أو الفهرس يوصل. */
    var rk = routeKey(r);
    var navigated = rk !== lastRouteKey;
    lastRouteKey = rk;
    renderIsNavigation = navigated;
    if (navigated && r.v === "exam") instCache = {};   /* فحص جديد كل مرة يفتح الشاشة */

    var key = r.v === "chapter" ? r.s.id + ":" + r.n : null;
    if (currentKey && key !== currentKey) window.AudioEngine.stop();
    currentKey = key;

    document.body.classList.remove("drawer");
    document.body.classList.remove("quick");
    document.body.classList.remove("recall");

    /* لينك مباشر لمحاضرة/شاشة مادة ملفاتها مش محقونة لسه: نفتحها زي صفحة المادة */
    if (r.s && r.v !== "home" && r.v !== "versions" && window.PACKS) {
      try {
        if (!(r.s.lectures && r.s.lectures.length)) {
          var pkv = dv(r.s.id);
          var stv = window.PACKS.status(r.s.id, pkv);
          if (stv && (stv.state === "present" || stv.state === "preparing")) {
            var bk = r.s.id + "@" + pkv;
            if (!vBusy[bk]) {
              busyStart(bk);
              window.PACKS.open(r.s.id, pkv).then(function () { busyEnd(bk); vBusy[bk] = null; dvCache = null; })
                .catch(function (err) { busyEnd(bk); vBusy[bk] = { err: msgOf(err) }; });
            }
          }
        }
      } catch (e) {}
    }

    if (r.v === "home") { view.innerHTML = vHome(); try { wirePackDoor(); } catch (e) {} try { wireFirstRun(); } catch (e) {} }
    else if (r.v === "subject") view.innerHTML = vSubject(r.s);
    else if (r.v === "versions") view.innerHTML = vVersions(r.s);
    else if (r.v === "chapter") view.innerHTML = vChapter(r.s, r.n);
    else if (r.v === "exam") view.innerHTML = vExam(r.s);
    else if (r.v === "mistakes") view.innerHTML = vMistakes();
    else if (r.v === "formulas") view.innerHTML = vFormulas(r.s);
    else if (r.v === "glossary") view.innerHTML = vGlossary(r.s);
    else if (r.v === "notes") view.innerHTML = vNotes();
    else if (r.v === "settings") view.innerHTML = vSettings();

    isolateRuns(view);
    renderSide(r);

    if (r.v === "chapter") {
      var L = lec(r.s, r.n);
      if (L) {
        markOpened(r.s.id, activeVer(r.s.id));
        var content = document.getElementById("content");
        enhance(content);
        addSayButtons(content);
        window.AudioEngine.attach(content, "el" + L.n, { subject: r.s.name, chapter: L.title, n: L.n });
        curSid = r.s.id;
        curLec = L;
        var lp = pget(r.s.id, L.n);
        resumeAt = 0;
        /* خريطة عناوين الصوت بتملاها packs.js. في التطبيق بتملا وقت الحقن قبل
           الرندر، وعلى الموقع البيانات بتحمّل من index.html فممكن الرندر يسبقها —
           فبنملأها هنا قبل ما المحرك ياخد المسار. */
        try { if (typeof window.MZK_FILL_AUDIO === 'function') window.MZK_FILL_AUDIO(); } catch (e) {}
        if (L.audio && L.audio.clips && L.audio.clips.length) {
          var ci = 0, cat = 0;
          if (lp.apos > 10 && L.audio.dur && lp.apos < L.audio.dur - 5) {
            for (var k = 0; k < L.audio.clips.length; k++) {
              var c = L.audio.clips[k];
              if (lp.apos >= (c.t0 || 0)) { ci = k; cat = Math.max(0, lp.apos - (c.t0 || 0)); }
            }
          }
          resumeAt = (ci > 0 || cat > 0) ? lp.apos : 0;
          window.AudioEngine.mountFile({ clips: L.audio.clips, dur: L.audio.dur, startIndex: ci, startAt: cat });
        } else if (L.audio && L.audio.src) {
          /* نرجّعه لنفس الثانية اللي وقف عندها، لو محسوبة ومسجّلة */
          var start = (lp.apos > 10 && L.audio.dur && lp.apos < L.audio.dur - 10) ? lp.apos : 0;
          resumeAt = start;
          window.AudioEngine.mountFile({ src: L.audio.src, blocks: L.audio.blocks, dur: L.audio.dur, start: start });
        } else {
          /* محاضرة من غير تسجيل: نفكّ ملف المحاضرة اللي قبلها عشان مايتشغّلش بالغلط */
          window.AudioEngine.mountFile(null);
          if (lp.abid) window.AudioEngine.startBlock(lp.abid);
        }
        /* كل محاضرة بتغيّر حاجة: لو ليها تسجيل، صوت الجهاز بيتشال من الشاشة */
        fillVoiceSelect();
        wireChapterTools(r.s, L);
        mountQuiz(r.s, L);
        /* مكان الوقوف بيتقرا قبل track(): track بيكتب p.y فورًا بقيمة السكرول الحالية،
           فكان «كمّل من مكانك» بيرجّع لأول الصفحة بدل المكان المحفوظ. */
        var pnow = pendingResume ? pget(r.s.id, r.n) : null;
        var savedY = (pnow && typeof pnow.y === "number" && isFinite(pnow.y)) ? pnow.y : null;
        track(r.s, L);
        restore(r.s, L, r.sec, savedY);
      }
    } else if (r.v === "subject") {
      wireResistor();
      wirePack(r.s);
      markOpened(r.s.id, activeVer(r.s.id));
    } else if (r.v === "versions") {
      wireVersions(r.s);
    } else if (r.v === "exam") {
      wireExam(r.s);
    } else if (r.v === "glossary") {
      wireGloss();
    } else if (r.v === "settings") {
      wireSettings();
    }
    if (r.v !== "chapter" && readbar) readbar.style.width = "0%";
    if (navigated && r.v !== "chapter") window.scrollTo(0, 0);
    if (pendingScrollY != null) applyPendingScroll();
    updatePlayer();
  }

  function restore(s, L, secId, savedY) {
    var p = pget(s.id, L.n);
    var nav = renderIsNavigation && !restoringScroll;
    if (secId && secId !== "quiz") {
      var el = document.getElementById(secId);
      if (el) {
        if (nav) setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 60);
        if (pendingTerm) { markTerm(el, pendingTerm); pendingTerm = null; }
        return;
      }
    }
    if (secId === "quiz") {
      var q = document.getElementById("quiz");
      if (q) { if (nav) setTimeout(function () { q.scrollIntoView({ block: "start" }); }, 60); return; }
    }
    /* إعادة رسم نفس المحاضرة مش تنقّل: مكانه بيفضل زي ما هو.
       قبل كده كان أي رسم بيرجّعه لأول الصفحة (تحديث بيانات، باك، فهرس…). */
    var ry = (savedY != null) ? savedY : p.y;
    if (pendingResume && typeof ry === "number" && isFinite(ry)) {
      var y = ry;
      setTimeout(function () { window.scrollTo(0, y); }, 80);
    } else if (nav) {
      window.scrollTo(0, 0);
    }
    pendingResume = false;
  }
  var restoringScroll = false;
  var pendingResume = false;
  var curSid = null, curLec = null, resumeAt = 0;

  /* ---------------- theme / font size ---------------- */
  function applyTheme(t) {
    state.theme = t;
    document.documentElement.setAttribute("data-theme", t);
    var b = document.getElementById("btnTheme");
    if (b) b.innerHTML = t === "dark"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z"/></svg>';
    syncMeta();
    save();
  }
  /* ---------------- palettes ---------------- */
  var PALS = [
    { id: "teal", name: "فيروزي" },
    { id: "indigo", name: "نيلي" },
    { id: "plum", name: "برقوقي" },
    { id: "forest", name: "غابة" },
    { id: "ember", name: "جمر" },
    { id: "slate", name: "رمادي" },
    { id: "rose", name: "وردي" }
  ];
  function palColor(id, prop) {
    var d = document.createElement("div");
    d.setAttribute("data-theme", "dark");
    d.setAttribute("data-palette", id);
    d.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;pointer-events:none";
    document.body.appendChild(d);
    var v = getComputedStyle(d).getPropertyValue(prop).trim();
    if (d.parentNode) d.parentNode.removeChild(d);
    return v || "transparent";
  }
  function syncMeta() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
      if (bg) meta.setAttribute("content", bg);
    }
  }
  function markPalRows() {
    var rows = document.querySelectorAll("#palList .palrow");
    for (var i = 0; i < rows.length; i++) {
      var on = rows[i].getAttribute("data-pal") === state.palette;
      rows[i].setAttribute("aria-checked", on ? "true" : "false");
      var ck = rows[i].querySelector(".ck");
      if (ck) ck.textContent = on ? "✓" : "";
    }
  }
  function applyPalette(id) {
    var ok = false;
    for (var i = 0; i < PALS.length; i++) if (PALS[i].id === id) ok = true;
    if (!ok) id = "teal";
    state.palette = id;
    var root = document.documentElement;
    if (id === "teal") root.removeAttribute("data-palette");
    else root.setAttribute("data-palette", id);
    markPalRows();
    syncMeta();
    save();
  }
  function buildPalPanel() {
    var list = document.getElementById("palList");
    if (!list) return;
    list.innerHTML = "";
    for (var i = 0; i < PALS.length; i++) {
      (function (p) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "palrow";
        b.setAttribute("role", "radio");
        b.setAttribute("data-pal", p.id);
        b.setAttribute("aria-checked", "false");
        b.innerHTML = '<span class="sw">' +
          '<i style="background:' + palColor(p.id, "--bg") + '"></i>' +
          '<i style="background:' + palColor(p.id, "--panel") + '"></i>' +
          '<i style="background:' + palColor(p.id, "--cyan") + '"></i>' +
          '<i style="background:' + palColor(p.id, "--ink") + '"></i>' +
          '</span><span class="nm">' + p.name + '</span><span class="ck"></span>';
        b.addEventListener("click", function () { applyPalette(p.id); });
        list.appendChild(b);
      })(PALS[i]);
    }
    markPalRows();
  }
  function palOpen(open) {
    var panel = document.getElementById("palPanel");
    var btn = document.getElementById("btnPal");
    if (!panel) return;
    panel.hidden = !open;
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function applyFs(px) {
    state.fs = px;
    document.documentElement.style.setProperty("--fs", px + "px");
    if (ZOOM_NATIVE && state.zoom && state.zoom !== 1) {
      document.documentElement.style.setProperty("--fs", px + "px");
    }
    var b = document.getElementById("btnFs");
    if (b) b.textContent = px >= 19 ? "A" : "A+";
    save();
  }
  /* ---------------- zoom ---------------- */
  var ZOOM_STEPS = [0.5, 0.6, 0.75, 0.9, 1, 1.25, 1.5, 1.75, 2];
  var ZOOM_NATIVE = ("zoom" in document.documentElement.style);
  function applyZoom(z) {
    if (ZOOM_STEPS.indexOf(z) === -1) z = 1;
    state.zoom = z;
    var htmlEl = document.documentElement;
    var host = view || document.querySelector(".main");
    var sideEl = document.getElementById("side");
    /* التكبير بيخص المحتوى بس. قبل كده كان zoom على <html> كله، فلما تصغّر
       الصفحة بتبقى أقصر من الشاشة: القايمة والإطار بيقفوا في نص الشاشة ويفضل
       فراغ تحت. دلوقتي الإطار (الهيدر، القايمة، المشغّل) بيفضل مقاس الشاشة
       على أي نسبة، والمحتوى هو اللي بيكبر ويصغر جواه ويعيد ترتيب نفسه. */
    if (htmlEl.style.zoom) htmlEl.style.zoom = "";
    if (ZOOM_NATIVE && host) {
      host.style.zoom = z === 1 ? "" : String(z);
      /* القايمة الجانبية برّه المحتوى، فبتاخد نفس الزوم لوحدها عشان تصغر معاه،
         وطولها في CSS = 100vh / --z فبتفضل واخدة الشاشة كلها. */
      if (sideEl) {
        sideEl.style.zoom = z === 1 ? "" : String(z);
        sideEl.style.setProperty("--z", String(z));
      }
      htmlEl.style.removeProperty("--fs");
      htmlEl.style.setProperty("--fs", (state.fs || 16) + "px");
    } else {
      /* متصفح قديم من غير zoom: بنكبر حجم الخط كحل بديل */
      htmlEl.style.setProperty("--fs", Math.round((state.fs || 16) * z) + "px");
    }
    var v = document.getElementById("zoomVal");
    if (v) v.textContent = Math.round(z * 100) + "%";
    measurePlayer();
    save();
  }
  function zoomStep(dir) {
    var i = ZOOM_STEPS.indexOf(state.zoom || 1);
    if (i === -1) i = ZOOM_STEPS.indexOf(1);
    i = Math.max(0, Math.min(ZOOM_STEPS.length - 1, i + dir));
    applyZoom(ZOOM_STEPS[i]);
  }

  function cycleFs() {
    var steps = [15, 16, 18, 20];
    var i = steps.indexOf(state.fs);
    applyFs(steps[(i + 1) % steps.length]);
  }

  /* ---------------- player UI ---------------- */
  var P = {
    bar: document.getElementById("player"),
    play: document.getElementById("p-play"),
    prev: document.getElementById("p-prev"),
    next: document.getElementById("p-next"),
    stop: document.getElementById("p-stop"),
    meta: document.getElementById("p-meta"),
    mode: document.getElementById("p-mode"),
    rate: document.getElementById("p-rate"),
    voice: document.getElementById("p-voice"), /* اتشال من الواجهة */
    scroll: document.getElementById("p-scroll"),
    restart: document.getElementById("p-restart"),
    warn: document.getElementById("p-warn")
  };

  function measurePlayer() {
    if (!P.bar) return;
    var h = (P.bar.hidden ? 0 : Math.round(P.bar.offsetHeight || P.bar.getBoundingClientRect().height));
    document.documentElement.style.setProperty("--player-h", h + "px");
  }
  if (window.ResizeObserver && P.bar) {
    new ResizeObserver(function () { measurePlayer(); }).observe(P.bar);
  }

  function updatePlayer(info) {
    if (!P.bar) return;
    var AE = window.AudioEngine;
    var st = AE.state();
    P.bar.hidden = !document.getElementById("content");
    P.play.innerHTML = st === "playing" ? ico("pause") : ico("play");
    P.play.setAttribute("aria-label", st === "playing" ? "إيقاف مؤقت" : "تشغيل");
    P.stop.disabled = st === "idle";
    P.prev.disabled = st === "idle";
    P.next.disabled = st === "idle";
    P.mode.value = AE.getMode();
    P.rate.value = String(AE.rate());
    P.scroll.classList.toggle("on", AE.getAutoScroll());
    P.scroll.style.color = AE.getAutoScroll() ? "var(--cyan)" : "";
    /* نقطة الرجوع بتتشال لما التشغيل يعدّيها فعليًا، مش بمجرد تغيّر الحالة */
    if (resumeAt > 0 && AE.fileTime() > resumeAt + 3) resumeAt = 0;
    P.bar.classList.toggle("resume", resumeAt > 0 && AE.hasFile());
    var cur = AE.current();
    if (cur && resumeAt > 0) {
      P.meta.innerHTML = "<b>هيكمّل من " + clock(resumeAt) + "</b><span>الفقرة " +
        arNum(cur.index) + " من " + arNum(cur.total) + " · ↺ تبدأ من الأول</span>";
    } else if (cur) {
      P.meta.innerHTML = "<b>" + esc(cur.section || "الدرس") + "</b><span>الفقرة " +
        arNum(cur.index) + " من " + arNum(cur.total) + "</span>";
    } else if (st === "idle") {
      if (AE.hasFile() && resumeAt > 0) {
        P.meta.innerHTML = "<b>هيكمّل من " + clock(resumeAt) + "</b><span>اضغط تشغيل، أو ↺ تبدأ من الأول</span>";
      } else {
        P.meta.innerHTML = "<b>القراءة الصوتية</b><span>اضغط تشغيل عشان تسمع الدرس</span>";
      }
    }
    if (info && info.warn) {
      P.warn.textContent = info.warn;
      P.warn.hidden = false;
    }
    measurePlayer();
  }

  function fillVoiceSelect() {
    if (!window.AudioEngine) return;
    /* اختيار صوت الجهاز اتشال من المشغّل خلاص: الشرح المسجّل هو الأساس،
       ومفيش أي قائمة لغات (زي de-DE) تظهر للطالب. */
    var v = window.AudioEngine.voices();
    var list = v.ar.length ? v.ar : v.all;
    var hasFile = !!(window.AudioEngine.hasFile && window.AudioEngine.hasFile());
    if (P.restart) P.restart.hidden = !hasFile;
    if (P.warn) {
      if (hasFile) {
        P.warn.hidden = true;
        P.warn.textContent = "";
      } else {
        P.warn.textContent = "الصوت المسجّل للمحاضرة دي لسه مش جاهز، وهيتضاف مع الدفعة الجاية.";
        P.warn.hidden = false;
      }
    }
    if (hasFile) return; /* المحاضرة المسجّلة: صوت الجهاز مش مستخدم خالص */
    window.AudioEngine.setVoice(state.voice || (list[0] && list[0].voiceURI) || "");
  }

  /* ---------------- boot ---------------- */
  /* ---------------- مكان السكرول لو الصفحة اتحمّلت من الأول ----------------
     أي إعادة تحميل (تحديث، تثبيت نسخة، موت العملية) كانت بترجّعه لأول الصفحة.
     بنحفظ المسار والمكان، ولو الصفحة اتحمّلت reload بنرجّعه بالظبط. */
  var SCROLL_KEY = "mzk.scroll";
  var pendingScrollY = null;
  var scrollMemoT = null;
  function saveScrollMemo() {
    try {
      localStorage.setItem(SCROLL_KEY, JSON.stringify({
        k: lastRouteKey, y: Math.round(window.scrollY || 0), t: Date.now()
      }));
    } catch (e) {}
  }
  function readScrollMemo() {
    try {
      var o = JSON.parse(localStorage.getItem(SCROLL_KEY) || "null");
      if (o && o.k && typeof o.y === "number" && Date.now() - (o.t || 0) < 600000) return o;
    } catch (e) {}
    return null;
  }
  function navType() {
    try {
      var e = performance.getEntriesByType && performance.getEntriesByType("navigation");
      if (e && e[0] && e[0].type) return e[0].type;
    } catch (err) {}
    try { return (performance.navigation && performance.navigation.type === 1) ? "reload" : "navigate"; } catch (err) {}
    return "navigate";
  }
  function routeToHash(k) {
    var p = String(k || "").split("|");
    var v = p[0], id = p[1] || "", n = p[2] || "", sec = p[3] || "";
    if (v === "chapter" && id && n) return "#/s/" + id + "/l/" + n + (sec ? "/" + sec : "");
    if (v === "versions" && id) return "#/s/" + id + "/versions";
    if (v === "subject" && id) return "#/s/" + id;
    if (v === "exam") return "#/exam" + (id ? "/" + id : "");
    if (v === "formulas") return "#/formulas" + (id ? "/" + id : "");
    if (v === "glossary") return "#/glossary" + (id ? "/" + id : "");
    if (v === "home") return "#/";
    if (v === "notes" || v === "settings" || v === "mistakes") return "#/" + v;
    return "";
  }
  var scrollChain = false;
  function applyPendingScroll() {
    if (pendingScrollY == null || scrollChain) return;
    scrollChain = true;
    var y = pendingScrollY, t0 = Date.now();
    (function apply() {
      window.scrollTo(0, y);
      /* المحتوى ممكن يكون لسه بيطول (باكان بيتحقن، خط، صور): بنعيد المحاولة
         لحد ما نوصل أو ٣ ثواني تعدّي، من غير ما نمسك المكان غلط لو الصفحة قصيرة. */
      if (Math.abs(window.scrollY - y) <= 8 || Date.now() - t0 > 3000) {
        pendingScrollY = null; scrollChain = false; restoringScroll = false;
        return;
      }
      setTimeout(apply, 130);
    })();
  }
  function wireScrollMemo() {
    window.addEventListener("scroll", function () {
      if (scrollMemoT) return;
      scrollMemoT = setTimeout(function () { scrollMemoT = null; saveScrollMemo(); }, 250);
    }, { passive: true });
    window.addEventListener("pagehide", saveScrollMemo);
  }

  function boot() {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
    applyFs(state.fs || 16);
    applyTheme(state.theme || "dark");
    buildPalPanel();
    applyPalette(state.palette || "teal");
    (function () {
      var pb = document.getElementById("btnPal");
      if (pb) pb.addEventListener("click", function (e) {
        e.stopPropagation();
        palOpen(document.getElementById("palPanel").hidden);
      });
      document.addEventListener("click", function (e) {
        var panel = document.getElementById("palPanel");
        if (!panel || panel.hidden) return;
        if (panel.contains(e.target) || (e.target.closest && e.target.closest("#btnPal"))) return;
        palOpen(false);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") palOpen(false); });
    })();

    document.getElementById("btnTheme").addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
    /* العنوان من نفس المصدر، فمستحيل يفضل مكتوب فيه رقم مواد قديم */
    try { document.title = APP_NAME; } catch (e) {}
    /* محرك الاختبار بيعيد رسم الاختيارات والتفسير لوحده، فبنراقب ونعزل الجديد */
    try {
      if (window.MutationObserver && view) {
        var bidiQueued = false;
        var mo = new MutationObserver(function () {
          if (bidiQueued) return;
          bidiQueued = true;
          (window.requestAnimationFrame || function (f) { return setTimeout(f, 16); })(function () {
            bidiQueued = false;
            isolateRuns(view);
          });
        });
        mo.observe(view, { childList: true, subtree: true, characterData: true });
      }
    } catch (e) {}
    document.getElementById("btnFs").addEventListener("click", cycleFs);
    applyZoom(state.zoom || 1);
    document.getElementById("btnZoomIn").addEventListener("click", function () { zoomStep(1); });
    document.getElementById("btnZoomOut").addEventListener("click", function () { zoomStep(-1); });
    if (P.restart) P.restart.addEventListener("click", function () {
      resumeAt = 0;
      if (window.AudioEngine.hasFile()) { window.AudioEngine.fileSeek(0); }
    });
    document.getElementById("zoomVal").addEventListener("click", function () { applyZoom(1); });
    document.getElementById("btnFocus").addEventListener("click", function () {
      document.body.classList.toggle("focus");
      save();
    });
    /* رؤوس المؤسسات في القايمة وفي الرئيسية: مستمع واحد على المستند */
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-inst]") : null;
      if (!b) return;
      e.preventDefault();
      toggleInst(b.getAttribute("data-inst"));
    });
    document.getElementById("btnMenu").addEventListener("click", function () {
      document.body.classList.toggle("drawer");
    });
    document.getElementById("scrim").addEventListener("click", function () {
      document.body.classList.remove("drawer");
    });

    P.play.addEventListener("click", function () { window.AudioEngine.play(); });
    P.prev.addEventListener("click", function () { window.AudioEngine.prev(); });
    P.next.addEventListener("click", function () { window.AudioEngine.next(); });
    P.stop.addEventListener("click", function () { window.AudioEngine.stop(); });
    P.rate.addEventListener("change", function () {
      state.rate = parseFloat(P.rate.value);
      window.AudioEngine.setRate(state.rate);
      save();
    });
    P.mode.addEventListener("change", function () {
      state.mode = P.mode.value;
      window.AudioEngine.setMode(state.mode);
      save();
    });
    P.scroll.addEventListener("click", function () {
      state.autoScroll = !window.AudioEngine.getAutoScroll();
      window.AudioEngine.setAutoScroll(state.autoScroll);
      save();
    });

    window.AudioEngine.setHooks({
      onState: function (info) { updatePlayer(info); },
      onBlock: function (info) {
        updatePlayer();
        if (curLec && curSid && info && info.id) {
          var bp = pget(curSid, curLec.n);
          bp.abid = info.id;
          save();
        }
      },
      onPos: function (t) {
        if (!curLec || !curSid) return;
        var ap = pget(curSid, curLec.n);
        /* خلص المحاضرة؟ نمسح المكان عشان المرة الجاية تبدأ من الأول */
        if (curLec.audio && curLec.audio.dur && t > curLec.audio.dur - 12) ap.apos = 0;
        else ap.apos = Math.round(t);
        save();
      }
    });
    window.AudioEngine.setRate(state.rate || 1);
    window.AudioEngine.setMode(state.mode || "full");
    window.AudioEngine.setAutoScroll(state.autoScroll !== false);
    if (window.speechSynthesis) {
      setTimeout(fillVoiceSelect, 350);
      window.speechSynthesis.onvoiceschanged = fillVoiceSelect;
    }

    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-resume]");
      if (a) pendingResume = true;
      /* التنزيل مفوّض على المستند: زرار الكارت بيتعاد رسمه كتير، والربط المباشر
         كان بيضيع مع أول إعادة رسم فالزرار يبان ميّت. */
      var pkBtn = e.target.closest ? e.target.closest("#pkGo, [data-pdl]") : null;
      if (pkBtn && !pkBtn.disabled) {
        var pid = pkBtn.getAttribute("data-pdl") || curSid;
        /* curSid بيتحط في المحاضرة بس، فزرار صفحة المادة كان بياخد pid فاضي
           ويرجع من غير ما يعمل حاجة ولا يقول حاجة — الضغطة الصامتة. */
        if (!pid) { try { var rr0 = parse(); if (rr0 && rr0.s && rr0.s.id) pid = rr0.s.id; } catch (e) {} }
        if (pid) {
          var pv = activeVer(pid);
          pkBtn.disabled = true;
          var oldLabel = pkBtn.textContent;
          pkBtn.textContent = "بيبدأ التنزيل…";
          var pk0 = pid + "@" + pv;
          delete vBusy[pk0];   /* محاولة جديدة: نشيل فشل المحاولة اللي فاتت */
          var msgEl0 = document.getElementById("pkMsg");
          if (msgEl0) msgEl0.textContent = "";
          var pr = null;
          try { pr = window.PACKS ? window.PACKS.open(pid, pv) : null; } catch (err) { pr = null; }
          if (!pr) {
            pkBtn.disabled = false;
            pkBtn.textContent = oldLabel;
            if (msgEl0) msgEl0.textContent = "التنزيل ما بدأش. جرّب تاني بعد شوية.";
          } else if (typeof pr.catch === "function") {
            /* مفيش مؤقّت معلّق على الزرار: packs.js هو اللي بيكتشف التنزيل
               الواقف (٨ ثواني من غير أول بايت، ٢٠ ثانية من غير حركة) وبيعلن
               خطأ، والرسمة بتعرضه. كده الرسالة بتوصل مهما اتعاد رسم الشاشة. */
            pr.catch(function (err) {
              vBusy[pk0] = { err: msgOf(err) };
              dvCache = null;
              render();
            });
          }
        }
        return;
      }
      var link = e.target.closest("a[href^='#/']");
      if (link && window.innerWidth < 980) document.body.classList.remove("drawer");
    });

    window.addEventListener("resize", measurePlayer);
    window.addEventListener("hashchange", render);
    /* فهرس النسخ بيوصل بعد الرسم (من الحاوية أو من الموقع): نعيد الرسم لما يوصل */
    window.addEventListener("mzk-catalog", function () { dvCache = null; render(); });
    window.addEventListener("mzk-pack", function () { dvCache = null; });
    window.addEventListener("beforeunload", function () { if (!SUPPRESS) save(true); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && window.AudioEngine.state() === "playing") window.AudioEngine.pause();
    });

    wireScrollMemo();
    /* الصفحة اتحمّلت من الأول؟ نرجّعه لنفس المحاضرة ونفس المكان */
    try {
      var memo = readScrollMemo();
      if (memo) {
        /* reload: نرجّع نفس المسار كمان لو الصفحة قامت على مسار تاني.
           نفس الصفحة في أي حالة: نرجّع نفس المكان. */
        if (navType() === "reload" && memo.k !== routeKey(parse())) {
          var want = routeToHash(memo.k);
          if (want && want !== (location.hash || "#/")) {
            restoringScroll = true;
            location.replace(want);
          }
        }
        if (memo.k === routeKey(parse())) pendingScrollY = memo.y;
      }
    } catch (e) {}

    /* رجّع النسخة اللي كان بيتذاكر منها، لو موجودة على الجهاز */
    try {
      Object.keys(state.ver || {}).forEach(function (id) {
        var v = +state.ver[id];
        if (!v || v === latestVer(id)) return;
        var st = window.PACKS ? window.PACKS.status(id, v) : null;
        if (st && st.state === "present") {
          window.PACKS.open(id, v).then(function () { dvCache = null; render(); }).catch(function () {});
        }
      });
    } catch (e) {}

    render();
  }

  /* ---------------- self test ---------------- */
  /* الحاوية/طبقة الباكات بتنادي MZKRender كتير (تقدّم، فهرس، خلص). بنجمّعها في رسمة
     واحدة لكل إطار، وبنمنع أي رسم متداخل. */
  var renderQueued = false;
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    raf(function () { renderQueued = false; render(); });
  }
  window.MZKRender = scheduleRender;
  /* هل الشاشة الحالية بتعرض المادة دي؟ طبقة الباكات بتستخدمها عشان ما ترسمش
     الصفحة كلها على أحداث مادة مش قدامه. */
  window.MZKPackView = function (id) { return !!shownPacks[id]; };
  window.__selftest = function () {
    var out = [], ok = 0, bad = 0;
    function t(name, cond, extra) {
      if (cond) { ok++; out.push("PASS " + name + (extra ? " — " + extra : "")); }
      else { bad++; out.push("FAIL " + name + (extra ? " — " + extra : "")); }
    }
    var e = subj("electronics");
    t("subjects loaded", S.subjects.length >= 6, S.subjects.length + " subjects");
    var eHere = !!(e && e.lectures && e.lectures.length);
    t("electronics ready", !eHere || e.lectures.length === 12,
      eHere ? e.lectures.length + " lectures" : "pack not installed — skipped");
    if (!eHere) {
      /* شل رقيق: الإلكترونيات مش منزّلة، فاختباراتها مش بتتحسب فشل */
      out.push("SKIP electronics-specific checks — pack not installed");
      out.push("");
      out.push("TOTAL pass=" + ok + " fail=" + bad);
      return out.join("\n");
    }
    var nsec = 0, nq = 0, thin = [];
    e.lectures.forEach(function (L) {
      nsec += L.sections.length;
      nq += L.quiz.length;
      L.sections.forEach(function (s2) {
        if (stripHTML(s2.html).length < 120) thin.push(L.n + "/" + s2.id);
      });
    });
    t("sections >= 140", nsec >= 140, "" + nsec);
    t("questions >= 180", nq >= 180, "" + nq);
    t("no thin sections", thin.length === 0, thin.join(","));

    view.innerHTML = vHome();
    t("home renders", view.innerHTML.length > 2500, view.innerHTML.length + " chars");

    view.innerHTML = vSubject(e);
    t("subject lists 12 lectures", (view.innerHTML.match(/class="leccard/g) || []).length === 12);

    location.hash = "#/s/electronics/l/3";
    render();
    var secs = view.querySelectorAll("#content section.sec");
    t("chapter renders", secs.length >= 10, secs.length + " sections");
    t("quiz mounted", view.querySelectorAll("#quizslot .q").length >= 10,
      view.querySelectorAll("#quizslot .q").length + " questions");

    var AE = window.AudioEngine;
    t("audio blocks collected", AE.blockCount() > 100, AE.blockCount() + " blocks");
    t("audio queue built", AE.queueCount() > 50, AE.queueCount() + " in queue");
    var noText = AE.blocks().filter(function (b) { return !b.text || !b.text.trim(); }).length;
    t("every block has speech text", noText === 0, noText + " empty");
    var longChunks = 0;
    AE.blocks().forEach(function (b) {
      b.chunks.forEach(function (c) { if (c.length > 180) longChunks++; });
    });
    t("chunks <= 180 chars", longChunks === 0, longChunks + " long chunks");
    var ids = {};
    var dup = 0;
    AE.blocks().forEach(function (b) { if (ids[b.id]) dup++; ids[b.id] = 1; });
    t("audio ids unique", dup === 0, dup + " dups");

    var h1 = runSearch("كيرشوف"), h2 = runSearch("ohm");
    t("search arabic", h1.length > 0, h1.length + " hits");
    t("search english", h2.length > 0, h2.length + " hits");

    var f = formulasOf(e);
    t("formula sheet extracts", f.length > 10, f.length + " formulas");
    var g = buildGloss();
    t("glossary extracts", g.length > 50, g.length + " terms");

    var p = pget("electronics", 3);
    p.qa[0] = { v: 0, ok: true, revealed: true };
    t("progress computes", lecPct(lecOfSafe(e, 3), p) > 0, lecPct(lecOfSafe(e, 3), p) + "%");

    applyTheme("light");
    t("theme light applies", document.documentElement.getAttribute("data-theme") === "light");
    applyTheme("dark");
    t("theme dark applies", document.documentElement.getAttribute("data-theme") === "dark");

    t("localStorage works", (function () {
      try { localStorage.setItem("__t", "1"); var v = localStorage.getItem("__t") === "1"; localStorage.removeItem("__t"); return v; }
      catch (err) { return false; }
    })());

    out.push("");
    out.push("TOTAL pass=" + ok + " fail=" + bad);
    return out.join("\n");
  };
  function lecOfSafe(s, n) { return lec(s, n); }

  if (/selftest/.test(location.search)) {
    window.addEventListener("load", function () {
      setTimeout(function () {
        var pre = document.createElement("pre");
        pre.id = "selftest";
        pre.style.cssText = "position:fixed;inset:0;z-index:9999;background:#fff;color:#000;font:12px monospace;padding:10px;overflow:auto;white-space:pre-wrap";
        pre.textContent = window.__selftest();
        document.body.appendChild(pre);
      }, 800);
    });
  }

  try { boot(); }
  catch (err) { renderBroken(err); }
})();
