/* ============================================================
   assets/app.js — التنقل، الحالة، الداشبورد، الفصل، الأدوات
   ============================================================ */
(function () {
  "use strict";

  var S = window.STUDY || { subjects: [] };
  var EN = window.STUDY_EN || {};
  /* دمج الأسئلة الإنجليزية: qAr/optsAr/whyAr بتتحفظ كسطر عربي مساند */
  (function mergeQuizEn() {
    var QZ = window.STUDY_EN_QUIZ || {};
    (S.subjects || []).forEach(function (subj) {
      (subj.lectures || []).forEach(function (L) {
        var map = (QZ[subj.id] && QZ[subj.id][L.n]) || (subj.id === 'electronics' ? QZ[L.n] : null);
        if (!map || !L.quiz) return;
        L.quiz.forEach(function (q, i) {
          var e = map[i];
          if (!e) return;
          if (e.q) { q.qAr = q.q; q.q = e.q; }
          if (e.opts) {
            q.optsAr = q.opts.map(function (o) {
              return String(o).replace(/\s*[A-Za-z][A-Za-z0-9+'\u2019\-\s]*$/, "").trim();
            });
            q.opts = e.opts;
          }
          if (e.why) { q.whyAr = q.why; q.why = e.why; }
        });
      });
    });
  })();
  var LS = "mzk.v2";
  /* لما المستخدم يمسح كل التقدم: بنمنع أي كتابة بعد كده، لأن beforeunload كان
     بيكتب الحالة تاني في المفتاحين، والقارئ بيرجع للنسخة الاحتياطية لو الأساسي ناقص. */
  var SUPPRESS = false;
  var view = document.getElementById("view");
  var sideEl = document.getElementById("side");
  var readbar = document.getElementById("readbar");

  /* ---------------- state ---------------- */
  var DEF = {
    theme: "dark", palette: "teal", fs: 16, voice: "", rate: 1, mode: "full", autoScroll: true,
    last: null, prog: {}, tests: {}, bm: [], notes: [], quick: {}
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
  function pget(sid, n) {
    var s = state.prog[sid] || (state.prog[sid] = {});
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
  function glyph(id) { return '<svg viewBox="0 0 24 24">' + (GLYPH[id] || "") + "</svg>"; }

  /* ---------------- router ---------------- */
  function parse() {
    var h = (location.hash || "").replace(/^#/, "") || "/";
    var p = h.split("/").filter(Boolean);
    if (!p.length) return { v: "home" };
    if (p[0] === "s" && p[1]) {
      var s = subj(p[1]);
      if (!s) return { v: "home" };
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
  function renderSide(r) {
    var h = '<h4>المواد</h4><ul class="snav">';
    S.subjects.forEach(function (s) {
      var on = (r.s && r.s.id === s.id) ? " on" : "";
      h += '<li><a class="' + on.trim() + '" href="#/s/' + s.id + '"><span class="n">' +
        (s.ready ? s.lectures.length : "·") + '</span><span>' + esc(s.short || s.name) +
        (s.ready ? "" : ' <span style="font-size:10.5px;color:var(--ink3)">' +
          ((window.PACKS && window.PACKS.status(s.id).state !== "present") ? "(تنزيل)" : "(قريبًا)") + '</span>') + '</span></a></li>';
    });
    h += "</ul>";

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
  function vHome() {
    var ready = readySubjects();
    var nLec = 0, nQ = 0, nSec = 0, nAudio = 0;
    ready.forEach(function (s) {
      nLec += s.lectures.length;
      nAudio += audioN(s);
      s.lectures.forEach(function (L) { nQ += L.quiz.length; nSec += L.sections.length; });
    });
    var last = lastPlace();
    var h = '<section class="hero"><h1>أهلاً بيك</h1>' +
      '<p>منصة مذاكرة للمواد الستة: شرح كامل لكل محاضرة، أسئلة بتصحيح وتفسير، ' +
      'وقراءة صوتية بتظليل الفقرة اللي بتتقال. كل حاجة بتتحفظ على جهازك وبتشتغل أوفلاين.</p>' +
      '<div class="row">' +
      (last ? '<a class="btn primary" href="#/s/' + last.s.id + '/l/' + last.L.n + '" data-resume="1">' + ico("play") +
        '<span>كمّل من حيث وقفت<small>' + esc(last.s.short || last.s.name) + ' · محاضرة ' + arNum(last.L.n) + '</small></span></a>' : '') +
      '<a class="btn' + (last ? ' ghost' : ' primary') + '" href="#/s/electronics">افتح الإلكترونيات</a>' +
      '<a class="btn ghost" href="#/exam">' + ico("quiz") + ' امتحن نفسك</a>' +
      '</div><div class="stats">' +
      '<span class="stat"><b>' + cnt(nLec) + '</b> محاضرة جاهزة</span>' +
      '<span class="stat"><b>' + cnt(nSec) + '</b> درس</span>' +
      '<span class="stat"><b>' + cnt(nQ) + '</b> سؤال بتفسير</span>' +
      (nAudio ? '<span class="stat"><b>' + cnt(nAudio) + '</b> صوت</span>' : '') +
      '<span class="stat">التقدم محفوظ على الجهاز</span>' +
      '</div></section>';

    h += '<h2 class="h2">المواد <small>' + cnt(S.subjects.length) + ' مواد</small></h2><div class="subs">';
    S.subjects.forEach(function (s) {
      var pct = s.ready ? subjPct(s) : 0;
      var best = bestOf(s.id);
      var pk = window.PACKS ? window.PACKS.status(s.id) : null;
      var absent = !!(pk && pk.state !== "present");
      var pkMb = (pk && pk.bytes) ? (Math.round(pk.bytes / 1048576 * 10) / 10).toFixed(1) + " ميجا" : "";
      var meta = s.ready
        ? '<span>' + cnt(s.lectures.length) + ' محاضرة</span><span>·</span><span>' +
          cnt(s.lectures.reduce(function (a, L) { return a + L.quiz.length; }, 0)) + ' سؤال</span>' +
          (audioN(s) ? '<span>·</span><span style="color:var(--teal-t)">صوت ' + cnt(audioN(s)) + ' من ' + cnt(s.lectures.length) + '</span>' : '') +
          (best != null ? '<span>·</span><span>أفضل نتيجة ' + arNum(best) + '٪</span>' : '')
        : (absent ? '<span>محتاجة تنزيل' + (pkMb ? ' · ' + pkMb : '') + '</span>' : '<span>مش متبنية في المرحلة دي</span>');
      h += '<a class="subcard" href="#/s/' + s.id + '">' +
        '<div class="ico">' + glyph(s.id) + '</div>' +
        '<h3>' + esc(s.name) + ' <em>' + esc(s.en) + '</em></h3>' +
        '<div class="meta"><span class="pill ' + (s.ready ? "live" : "soon") + '">' +
        (s.ready ? (pct ? "كمّلت " + arNum(pct) + "٪" : "جاهزة") : (absent ? "تنزيل" : "المرحلة الجاية")) + '</span>' + meta + '</div>' +
        (s.ready ? '<div class="bar"><i style="width:' + pct + '%"></i></div>' : '') + '</a>';
    });
    h += '</div><p class="foot">الأسئلة اللي جوه المنصة تدريبية ومبنية على المحتوى، مش أسئلة امتحانات رسمية.</p>';
    return h;
  }

  /* ---------------- pack (needs download) ---------------- */
  function vPack(s, pk) {
    var p = s.pack || {};
    var c = p.counts || {};
    var bytes = pk.bytes || p.bytes || 0;
    var mbTxt = bytes ? (Math.round(bytes / 1048576 * 10) / 10).toFixed(1) + " ميجا" : "";
    var going = pk.state === "downloading";
    var preparing = pk.state === "preparing";
    var pct = typeof pk.pct === "number" ? pk.pct : -1;
    var lines = [];
    if (c.lectures) lines.push(arNum(c.lectures) + " محاضرة");
    if (c.sections) lines.push(arNum(c.sections) + " درس");
    if (c.questions) lines.push(arNum(c.questions) + " سؤال");
    if (c.audio) lines.push(arNum(c.audio) + " مقطع صوتي");

    var h = '<section class="phead"><div class="kick">' + esc(s.en || "") + '</div><h1>' + esc(s.name) + '</h1>' +
      (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + '</section>';
    h += '<div class="empty"><h3>' + (going ? "بتنزّل دلوقتي" : (preparing ? "بنجهّز المادة" : "المادة دي محتاجة تنزيل")) + '</h3>' +
      '<p>' + (going
        ? "سيب الصفحة مفتوحة لحد ما التنزيل يخلص، وبعدها المادة بتفتح زي أي مادة تانية."
        : (preparing
          ? "الملفات موجودة على الجهاز، بنفتحها دلوقتي. لو الشاشة ما اتغيرتش بعد لحظتين، ارجع للرئيسية وافتح المادة تاني."
          : "محتوى المادة مش على الجهاز لسه" + (mbTxt ? "، وحجمه " + mbTxt : "") +
            ". بيتنزّل مرة واحدة وبيفضل على الجهاز بعد كده، والقراءة الصوتية بتشتغل أوفلاين زيه زي باقي المواد.")) + '</p>';
    if (lines.length) h += '<p class="note-sm">' + lines.join(" · ") + '</p>';
    if (going || preparing) {
      h += '<div class="prog" style="max-width:420px;margin:16px auto 0"><div class="bar"><i style="width:' +
        (pct >= 0 ? pct : 8) + '%"></i></div><span>' + (preparing ? "بنجهّز…" : (pct >= 0 ? arNum(pct) + "٪" : "بنستنى أول بايت…")) + '</span></div>';
    } else {
      h += '<div class="row" style="justify-content:center;margin-top:16px">' +
        (pk.canDownload
          ? '<button class="btn primary" id="pkGo">' + ico("down") + ' نزّل المادة' + (mbTxt ? ' · ' + mbTxt : '') + '</button>'
          : '<span class="note-sm">' + (pk.reason === "web"
              ? "النسخة دي بتفتح المادة من الموقع مباشرة، مش محتاجة تنزيل."
              : "التنزيل بيتعمل من جوه التطبيق.") + '</span>') + '</div>';
      h += '<p class="note-sm" id="pkMsg" style="margin-top:8px"></p>';
    }
    h += '<p style="margin-top:16px"><a class="btn ghost sm" href="#/">رجوع للرئيسية</a></p></div>';
    return h;
  }

  function wirePack(s) {
    var b = document.getElementById("pkGo");
    if (!b) return;
    b.addEventListener("click", function () {
      var msg = document.getElementById("pkMsg");
      var ok = !!(window.PACKS && window.PACKS.download(s.id));
      if (!ok) {
        if (msg) msg.textContent = "التنزيل مش متاح في النسخة دي.";
        return;
      }
      b.disabled = true;
      b.textContent = "بيبدأ التنزيل…";
      setTimeout(function () {
        if (!document.body.contains(b)) return;
        var st = window.PACKS ? window.PACKS.status(s.id) : null;
        if (st && st.state === "downloading") return;
        b.disabled = false;
        b.textContent = "إعادة المحاولة";
        if (msg) msg.textContent = "مفيش رد من خدمة التنزيل. جرّب تاني بعد شوية.";
      }, 8000);
    });
  }

  /* ---------------- subject ---------------- */
  function vSubject(s) {
    var pk = window.PACKS ? window.PACKS.status(s.id) : null;
    if (pk && pk.state === "present" && !(s.lectures && s.lectures.length)) {
      /* الحاوية بتقول الملفات موجودة بس الصفحة لسه محقنتهم: بنجهّز ونعيد الرسم */
      if (window.PACKS) window.PACKS.load(s.id).catch(function () {});
      return vPack(s, { state: "preparing", bytes: pk.bytes || 0, done: 0, total: pk.bytes || 0, pct: -1, canDownload: false });
    }
    if (pk && pk.state !== "present") return vPack(s, pk);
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

    var h = '<section class="phead"><div class="kick">' + esc(s.en) + '</div><h1>' + esc(s.name) + '</h1>' +
      '<p>' + esc(s.desc || "") + '</p><div class="row">' +
      (lastP && (lastP.p.at || seenN(lastP.L, lastP.p)) ?
        '<a class="btn primary" href="#/s/' + s.id + '/l/' + lastP.L.n + '" data-resume="1">' + ico("play") +
        '<span>كمّل من حيث وقفت<small>محاضرة ' + arNum(lastP.L.n) + '</small></span></a>' : '') +
      '<a class="btn" href="#/exam/' + s.id + '">' + ico("quiz") + ' امتحان على المادة</a>' +
      '<a class="btn ghost" href="#/formulas/' + s.id + '">' + ico("sigma") + ' ورقة القوانين</a>' +
      '<a class="btn ghost" href="#/glossary/' + s.id + '">' + ico("book") + ' المصطلحات</a>' +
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

    L.sections.forEach(function (sec, si) {
      var enNS = EN[s.id] || (s.id === 'electronics' ? EN : {});
      var en = enNS[L.n] && enNS[L.n][sec.id];
      /* العربي هو الأساس. قبل كده لو فيه نسخة إنجليزية للقسم، النص الإنجليزي كان
         بيحل محل جسم القسم كله، فالطالب يقرا إنجليزي وعربي صغير تحته — عكس المطلوب.
         دلوقتي العربي هو اللي بيتعرض، والإنجليزي بيتفتح عند الطلب. */
      h += '<section class="sec" id="' + sec.id + '" data-title="' + esc(sec.title) + '"' +
        (sec.quick ? ' data-quick="1"' : '') + '>' + sec.html +
        (en ? '<details class="enver" style="margin:16px 0 0"><summary style="cursor:pointer;color:var(--cyan);font-size:13px;list-style:none">English version ▾</summary>' +
          '<div class="enwrap" dir="ltr" style="margin-top:10px">' + en + '</div></details>' : '') +
        '</section>';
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

  function vExam(s) {
    var ready = readySubjects();
    if (!ready.length) return '<div class="empty">مفيش محتوى جاهز بعد.</div>';
    var h = '<section class="phead"><div class="kick">Quiz Builder</div><h1>بنك الأسئلة والامتحان</h1>' +
      '<p>اختار المادة والمحاضرات ونوع الأسئلة وعددها، وبعدين ذاكر بوضع التدريب أو امتحن نفسك بمؤقت.</p></section>';
    h += '<div class="qwrap"><h2>' + ico("quiz") + ' إعداد الاختبار</h2><div style="display:grid;gap:12px">';
    h += '<label style="font-size:12.5px;color:var(--ink3)">المادة<select id="xs" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' +
      ready.map(function (x) { return '<option value="' + x.id + '"' + (s && s.id === x.id ? " selected" : "") + '>' + esc(x.name) + "</option>"; }).join("") +
      "</select></label>";
    h += '<div><div style="font-size:12.5px;color:var(--ink3);margin-bottom:6px">المحاضرات</div><div id="xchaps" style="display:flex;flex-wrap:wrap;gap:8px"></div></div>';
    h += '<div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">' +
      '<label style="font-size:12.5px;color:var(--ink3)">نوع الأسئلة<select id="xtype" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--ink)">' +
      '<option value="all">الكل</option><option value="mc">اختيار من متعدد</option><option value="num">رقمي</option></select></label>' +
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
    var sel = document.getElementById("xs");
    if (!sel) return;
    function chapList() {
      var x = subj(sel.value);
      var box = document.getElementById("xchaps");
      box.innerHTML = (x.lectures || []).map(function (L) {
        return '<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;color:var(--ink2);border:1px solid var(--line);border-radius:999px;padding:4px 10px;cursor:pointer">' +
          '<input type="checkbox" value="' + L.n + '" checked>' + arNum(L.n) + '. ' + esc(L.title) + "</label>";
      }).join("");
    }
    sel.addEventListener("change", chapList);
    chapList();

    document.getElementById("xgo").addEventListener("click", function () {
      var x = subj(sel.value);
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
          if (type !== "all" && q.type !== type) return;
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
      '<p class="note-sm" id="stVer">الإصدار المثبت: بيتقرأ…</p>' +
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
        verEl.textContent = v ? "الإصدار المثبت: " + v
          : "الإصدار المثبت: مش متاح في نسخة الويب، بيبان جوه التطبيق.";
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
      if (msg) msg.textContent = "";
      var done = false;
      var finish = function (t) {
        if (done) return; done = true;
        updBtn.disabled = false; updBtn.textContent = old;
        if (msg && t) msg.textContent = t;
      };
      try {
        var r = api.check();
        if (r && typeof r.then === "function") r.then(function () { finish(""); }).catch(function () { finish("التحقق فشل. جرّب تاني."); });
        else setTimeout(function () { finish(""); }, 800);
      } catch (e) { finish("التحقق فشل. جرّب تاني."); return; }
      setTimeout(function () { if (!done) finish("مفيش رد من خدمة التحديث. جرّب تاني بعد شوية."); }, 8000);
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
      } catch (e) {}
      /* بنمسح كمان مكان آخر وقوف وأي مفاتيح قديمة، وإلا الصفحة بترجع لنفس النقطة */
      try { localStorage.removeItem("mzk.probe"); } catch (e) {}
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
    var prog = safeObj(o.prog);
    if (prog) {
      Object.keys(prog).slice(0, 200).forEach(function (sid) {
        var id = safeId(sid), src = safeObj(prog[sid]);
        if (!id || !src) return;
        var p = { seen: {}, qa: {}, y: safeNum(src.y, 0, 200000, 0), apos: safeNum(src.apos, 0, 20000, 0),
                  abid: safeId(src.abid), at: safeNum(src.at, 0, 4e12, 0) };
        var seen = safeObj(src.seen);
        if (seen) Object.keys(seen).slice(0, 500).forEach(function (k) { var kk = safeId(k); if (kk) p.seen[kk] = 1; });
        var qa = safeObj(src.qa);
        if (qa) Object.keys(qa).slice(0, 500).forEach(function (k) {
          if (!/^\d{1,4}$/.test(k)) return;
          var a = safeObj(qa[k]);
          if (!a) return;
          var v = a.v;
          if (typeof v === "string") v = v.slice(0, 60);
          else if (typeof v !== "number") v = null;
          p.qa[k] = { v: v, ok: !!a.ok, revealed: !!a.revealed, at: safeNum(a.at, 0, 4e12, 0) };
        });
        out.prog[id] = p;
      });
    }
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
    var quick = safeObj(o.quick);
    if (quick) Object.keys(quick).slice(0, 200).forEach(function (k) {
      var id = safeId(k);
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
  function render() {
    var r = parse();
    untrack();
    /* أي اختبار شغال بيتمسح مع الشاشة: المؤقت القديم مايفضلش شغال ويسلّم من جلسة متروكة */
    if (window.QuizEngine && window.QuizEngine.destroyAll) window.QuizEngine.destroyAll();

    var key = r.v === "chapter" ? r.s.id + ":" + r.n : null;
    if (currentKey && key !== currentKey) window.AudioEngine.stop();
    currentKey = key;

    document.body.classList.remove("drawer");
    document.body.classList.remove("quick");
    document.body.classList.remove("recall");

    if (r.v === "home") view.innerHTML = vHome();
    else if (r.v === "subject") view.innerHTML = vSubject(r.s);
    else if (r.v === "chapter") view.innerHTML = vChapter(r.s, r.n);
    else if (r.v === "exam") view.innerHTML = vExam(r.s);
    else if (r.v === "mistakes") view.innerHTML = vMistakes();
    else if (r.v === "formulas") view.innerHTML = vFormulas(r.s);
    else if (r.v === "glossary") view.innerHTML = vGlossary(r.s);
    else if (r.v === "notes") view.innerHTML = vNotes();
    else if (r.v === "settings") view.innerHTML = vSettings();

    renderSide(r);

    if (r.v === "chapter") {
      var L = lec(r.s, r.n);
      if (L) {
        var content = document.getElementById("content");
        enhance(content);
        addSayButtons(content);
        window.AudioEngine.attach(content, "el" + L.n, { subject: r.s.name, chapter: L.title, n: L.n });
        curSid = r.s.id;
        curLec = L;
        var lp = pget(r.s.id, L.n);
        resumeAt = 0;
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
        /* مكان الوقوف بيتقرا قبل track(): track بيكتب p.y فورًا بقيمة السكرول الحالية (صفر)،
           فكان «كمّل من مكانك» بيرجّع لأول الصفحة بدل المكان المحفوظ. */
        var savedY = pendingResume ? (pget(r.s.id, r.n).y || 0) : 0;
        track(r.s, L);
        restore(r.s, L, r.sec, savedY);
      }
    } else if (r.v === "subject") {
      wireResistor();
      wirePack(r.s);
    } else if (r.v === "exam") {
      wireExam(r.s);
    } else if (r.v === "glossary") {
      wireGloss();
    } else if (r.v === "settings") {
      wireSettings();
    }
    if (r.v !== "chapter" && readbar) readbar.style.width = "0%";
    if (r.v !== "chapter") window.scrollTo(0, 0);
    updatePlayer();
  }

  function restore(s, L, secId, savedY) {
    var p = pget(s.id, L.n);
    if (secId && secId !== "quiz") {
      var el = document.getElementById(secId);
      if (el) {
        setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 60);
        if (pendingTerm) { markTerm(el, pendingTerm); pendingTerm = null; }
        return;
      }
    }
    if (secId === "quiz") {
      var q = document.getElementById("quiz");
      if (q) { setTimeout(function () { q.scrollIntoView({ block: "start" }); }, 60); return; }
    }
    if (pendingResume && (savedY || p.y)) {
      var y = savedY || p.y;
      setTimeout(function () { window.scrollTo(0, y); }, 80);
    } else {
      window.scrollTo(0, 0);
    }
    pendingResume = false;
  }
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
    /* تكبير حقيقي للـ layout: الصفحة كلها بتصغر وتكبر مع بعض، والهيدر والمشغّل
       والقائمة بيكبروا معاها، والتصميم بيعيد ترتيب نفسه على العرض الجديد. */
    if (ZOOM_NATIVE) {
      document.documentElement.style.zoom = z === 1 ? "" : String(z);
      document.documentElement.style.removeProperty("--fs");
      document.documentElement.style.setProperty("--fs", (state.fs || 16) + "px");
    } else {
      /* متصفح قديم من غير zoom: بنكبر حجم الخط كحل بديل */
      document.documentElement.style.setProperty("--fs", Math.round((state.fs || 16) * z) + "px");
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
    document.getElementById("btnFs").addEventListener("click", cycleFs);
    applyZoom(state.zoom || 1);
    document.getElementById("btnZoomIn").addEventListener("click", function () { zoomStep(1); });
    document.getElementById("btnZoomOut").addEventListener("click", function () { zoomStep(-1); });
    if (P.restart) P.restart.addEventListener("click", function () {
      resumeAt = 0;
      if (window.AudioEngine.clearResume) window.AudioEngine.clearResume();
      if (window.AudioEngine.hasFile()) { window.AudioEngine.fileSeek(0); }
    });
    document.getElementById("zoomVal").addEventListener("click", function () { applyZoom(1); });
    document.getElementById("btnFocus").addEventListener("click", function () {
      document.body.classList.toggle("focus");
      save();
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
        /* حدث بموضع صفر قبل ما الصوت يبدأ بيمسح مكان الوقوف المحفوظ */
        if (!(t > 0) && resumeAt > 0) return;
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
      var link = e.target.closest("a[href^='#/']");
      if (link && window.innerWidth < 980) document.body.classList.remove("drawer");
    });

    window.addEventListener("resize", measurePlayer);
    window.addEventListener("hashchange", render);
    window.addEventListener("beforeunload", function () { if (!SUPPRESS) save(true); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && window.AudioEngine.state() === "playing") window.AudioEngine.pause();
    });

    render();
  }

  /* ---------------- self test ---------------- */
  window.MZKRender = render;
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

  boot();
})();
