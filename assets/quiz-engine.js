/* ============================================================
   assets/quiz-engine.js — محرك الاختبارات
   وضع التدريب: تصحيح فوري + تفسير.
   وضع الامتحان: مؤقت + إخفاء الإجابات حتى التسليم + تقرير.
   ============================================================ */
window.QuizEngine = (function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function arNum(v) { return String(v).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function toEn(s) { return String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); }
  function letter(i) { return "أبجد"[i] || (i + 1); }
  function fixBidi(h) {
    return String(h).replace(/<span class=(["']?)en\1>/g, function () {
      return '<span class="en" style="direction:ltr;unicode-bidi:isolate">';
    });
  }
  function plain(h) {
    var d = document.createElement("div");
    d.innerHTML = String(h || "");
    return d.textContent || "";
  }
  function dirAttr(t) { return /[\u0600-\u06ff]/.test(t) ? "" : ' dir="ltr" style="unicode-bidi:isolate"'; }

  function expHTML(q, saved) {
    if (!saved) return "";
    var head = saved.ok ? "✅ <b>صح.</b> " : (q.type === "num"
      ? "❌ <b>الإجابة الصح: " + arNum(q.a) + " " + esc(q.unit || "") + ".</b> "
      : "❌ <b>الإجابة الصح هي اللي بالأخضر.</b> ");
    /* العربي هو التفسير الأساسي، والإنجليزي سطر مساند تحته.
       قبل كده كان العكس: الطالب بيقرا تفسير إنجليزي وأصله العربي صغير تحته. */
    var w = head;
    if (q.whyAr) w += fixBidi(q.whyAr) + (q.why ? '<div class="qar en2">' + fixBidi(q.why) + '</div>' : '');
    else w += fixBidi(q.why || "");
    return w;
  }

  function jumpHTML(jumps, idx) {
    if (!jumps || !jumps.length) return "";
    var h = '<div class="qjump"><span class="jl">الشرح في:</span>';
    for (var i = 0; i < jumps.length; i++) {
      h += '<a class="jbtn" href="' + jumps[i].href + '" data-jump="' + idx + '" data-sec="' + esc(jumps[i].id) + '">' +
        '<span class="ja">↗</span><span>' + esc(jumps[i].title) + '</span></a>';
    }
    return h + '</div>';
  }

  function qHTML(q, idx, saved, tag, reveal, jumps) {
    var h = '<div class="q" data-q="' + idx + '">' +
      '<div class="qt">' + (tag ? '<span class="tag">' + esc(tag) + '</span>' : '') +
      '<span class="qn">' + arNum(idx + 1) + '.</span>' +
      (q.qAr ? fixBidi(q.qAr) + (q.q ? '<div class="qar en2">' + fixBidi(q.q) + '</div>' : '') : fixBidi(q.q)) + '</div>';
    if (q.type === "num") {
      var v = saved && saved.v != null ? saved.v : "";
      h += '<div class="num-in"><input type="text" inputmode="decimal" placeholder="اكتب الرقم" value="' + esc(v) + '"' +
        (reveal ? " disabled" : "") + ' aria-label="إجابة رقمية"><span class="unit">' + esc(q.unit || "") + '</span>' +
        (reveal ? "" : '<button class="btn sm" data-check>تحقق</button>') + '</div>';
    } else {
      h += '<div class="opts">';
      (q.opts || []).forEach(function (o, i) {
        var cls = "opt";
        if (reveal) {
          if (i === q.a) cls += " right";
          else if (saved && saved.v === i) cls += " wrong";
        } else if (saved && saved.v === i) cls += " sel";
        h += '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (reveal ? " disabled" : "") + '>' +
          '<span class="r">' + letter(i) + '</span><span' + dirAttr(plain(o)) + '>' + fixBidi(o) +
          ((q.optsAr && q.optsAr[i]) ? '<span class="g">' + fixBidi(q.optsAr[i]) + '</span>' : '') + '</span></button>';
      });
      h += '</div>';
    }
    var answered = !!(saved && saved.revealed);
    h += '<div class="exp' + (answered ? (saved.ok ? " on" : " bad on") : "") + '">' +
      (answered ? expHTML(q, saved) : "") +
      (answered && !reveal ? '<button type="button" class="undo" data-undo="' + idx + '">↺ تراجع عن الإجابة</button>' : "") +
      '</div>' + jumpHTML(jumps, idx) + '</div>';
    return h;
  }

  function render(container, items, opts) {
    opts = opts || {};
    var store = opts.store;
    var exam = opts.mode === "exam";
    var total = items.length;
    var submitted = false, dead = false;
    var startedAt = Date.now();
    var timerId = null, remain = (opts.minutes || 0) * 60;
    /* الوقت بيتحسب من موعد نهائي مش من عدّاد: العدّاد بيضيع لما التاب يتجمّد
       أو المستخدم يسيب الشاشة، فالطالب ممكن ياخد وقت أطول من المسموح. */
    var deadline = remain > 0 ? Date.now() + remain * 1000 : 0;

    var head = '<div class="qwrap"><h2>' + (opts.icon || "") + esc(opts.title || "اختبر نفسك") + '</h2>' +
      (opts.note ? '<p class="note">' + opts.note + '</p>' : "");

    if (exam) {
      head += '<div class="examhead"><span class="timer" data-timer>' + fmtTime(remain) + '</span>' +
        '<span style="font-size:12.5px;color:var(--ink3)">' + arNum(total) + ' سؤال · الإجابات مخفية لحد التسليم</span>' +
        '<span style="flex:1"></span><button class="btn primary sm" data-submit>سلّم الاختبار</button></div>';
    } else {
      head += '<div class="qbar"><span data-count></span><div class="bar"><i data-bar></i></div><span class="sc" data-score></span></div>';
      if (opts.canClear) head += '<div class="qactions"><button class="btn sm ghost" data-clearall>مسح كل الإجابات</button></div>';
    }

    container.innerHTML = head + '<div data-body></div>' +
      '<div class="qfoot">' +
      (exam ? "" : '<button class="btn sm ghost" data-retry>أعد المحاولة من الأول</button>') +
      '</div><div data-report></div></div>';

    var clearBtn = container.querySelector("[data-clearall]");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      var msg = opts.clearText || "هيمسح كل الإجابات. مش هينفع ترجّعها.";
      if (!window.confirm("متأكد؟\n\n" + msg)) return;
      if (store.clearAll) store.clearAll();
      body.innerHTML = items.map(function (it, i) { return qHTML(it.q, i, null, it.tag, false, it.jumps); }).join("");
      update();
    });
    var body = container.querySelector("[data-body]");
    var reportEl = container.querySelector("[data-report]");
    var bar = container.querySelector("[data-bar]");
    var cnt = container.querySelector("[data-count]");
    var sc = container.querySelector("[data-score]");

    function fmtTime(s) {
      if (s < 0) s = 0;
      var m = Math.floor(s / 60), ss = s % 60;
      return (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss;
    }
    function stats() {
      var a = 0, c = 0;
      for (var i = 0; i < total; i++) { var s = store.get(i); if (s && s.revealed) { a++; if (s.ok) c++; } }
      return { a: a, c: c };
    }
    function update() {
      var s = stats();
      if (cnt) cnt.textContent = arNum(s.a) + " / " + arNum(total);
      if (sc) sc.textContent = "صح: " + arNum(s.c);
      if (bar) bar.style.width = (s.a / total * 100) + "%";
      if (opts.onUpdate) opts.onUpdate(s, total);
    }
    function paint(i) {
      var el = body.querySelector('[data-q="' + i + '"]');
      if (!el) return;
      var it = items[i];
      var tmp = document.createElement("div");
      tmp.innerHTML = qHTML(it.q, i, store.get(i), it.tag, false, it.jumps);
      el.parentNode.replaceChild(tmp.firstChild, el);
    }
    function answerPractice(i, val, ok) {
      store.set(i, { v: val, ok: ok, revealed: true, at: Date.now() });
      paint(i);
      update();
    }

    body.addEventListener("click", function (e) {
      if (submitted) return;
      var opt = e.target.closest("[data-opt]");
      if (opt) {
        var box = opt.closest("[data-q]");
        if (!box) return;
        var i = +box.getAttribute("data-q");
        var pick = +opt.getAttribute("data-opt");
        if (exam) {
          store.set(i, { v: pick, ok: pick === items[i].q.a, revealed: false, at: Date.now() });
          var siblings = box.querySelectorAll("[data-opt]");
          for (var k = 0; k < siblings.length; k++) siblings[k].classList.remove("sel");
          opt.classList.add("sel");
          return;
        }
        if (store.get(i) && store.get(i).revealed) return;
        answerPractice(i, pick, pick === items[i].q.a);
        return;
      }
      var un = e.target.closest("[data-undo]");
      if (un) {
        var ui = +un.getAttribute("data-undo");
        if (store.del) store.del(ui);
        paint(ui);
        update();
        return;
      }
      var ca = e.target.closest("[data-clearall]");
      if (ca) {
        var msg = opts.clearText || "هيمسح كل الإجابات. مش هينفع ترجّعها.";
        if (window.confirm("متأكد؟\n\n" + msg)) {
          if (store.clearAll) store.clearAll();
          body.innerHTML = items.map(function (it, i) { return qHTML(it.q, i, null, it.tag, false, it.jumps); }).join("");
          update();
        }
        return;
      }
      var chk = e.target.closest("[data-check]");
      if (chk) {
        var bx = chk.closest("[data-q]");
        if (!bx) return;
        var idx = +bx.getAttribute("data-q");
        var inp = bx.querySelector("input");
        var v = parseFloat(toEn((inp.value || "").replace(/[,\s]/g, "")));
        if (isNaN(v)) { inp.focus(); return; }
        var q = items[idx].q;
        var ok = Math.abs(v - q.a) <= (q.tol || 0.0001);
        if (exam) {
          store.set(idx, { v: inp.value.trim(), ok: ok, revealed: false, at: Date.now() });
          return;
        }
        answerPractice(idx, inp.value.trim(), ok);
      }
    });
    body.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName === "INPUT") {
        var b = e.target.parentNode.querySelector("[data-check]");
        if (b) b.click();
      }
    });

    var retry = container.querySelector("[data-retry]");
    if (retry) retry.addEventListener("click", function () {
      store.clear();
      body.innerHTML = items.map(function (it, i) { return qHTML(it.q, i, null, it.tag, false, it.jumps); }).join("");
      submitted = false;
      update();
      if (opts.onRetry) opts.onRetry();
    });

    function submit(auto) {
      if (submitted) return;
      /* شاشة اتقفلت أو اتغيّرت: مفيش تسليم ومفيش نتيجة بتتسجّل من جلسة متروكة */
      if (dead || !container.isConnected) return;
      submitted = true;
      clearInterval(timerId);
      var used = Math.round((Date.now() - startedAt) / 1000);
      var answers = [];
      for (var i = 0; i < total; i++) {
        var a = store.get(i) || { v: null, ok: false };
        a.revealed = true;
        store.set(i, a);
        answers.push(a);
      }
      /* الإحصائيات بتتحسب بعد ما الإجابات اتكتبت — قبل كده كانت بتقرا حالة قديمة،
         وإجابات الامتحان بتتخزن revealed=false فالنتيجة كانت بتطلع صفر. */
      var s = stats();
      body.innerHTML = items.map(function (it, i) { return qHTML(it.q, i, store.get(i), it.tag, true); }).join("");
      var byTag = {};
      items.forEach(function (it, i) {
        var t = it.tag || "عام";
        byTag[t] = byTag[t] || { c: 0, t: 0 };
        byTag[t].t++;
        if (answers[i].ok) byTag[t].c++;
      });
      var pct = Math.round((s.c / total) * 100);
      var rows = Object.keys(byTag).map(function (t) {
        var r = byTag[t], p = Math.round(r.c / r.t * 100);
        return '<div class="box"><b>' + arNum(p) + '٪</b>' + esc(t) + ' · ' + arNum(r.c) + '/' + arNum(r.t) + '</div>';
      }).join("");
      reportEl.innerHTML = '<div class="report"><h3>' + (auto ? "انتهى الوقت — التقرير" : "تقرير الاختبار") + '</h3>' +
        '<div class="grid2"><div class="box"><b>' + arNum(s.c) + ' / ' + arNum(total) + '</b>إجابات صحيحة · ' + arNum(pct) + '٪</div>' +
        '<div class="box"><b>' + fmtTime(used) + '</b>الوقت المستغرق</div>' +
        '<div class="box"><b>' + (pct >= 80 ? "ممتاز" : pct >= 60 ? "كويس" : "محتاج مراجعة") + '</b>التقدير العام</div></div>' +
        '<h3 style="margin-top:16px">حسب المحاضرة</h3><div class="grid2">' + rows + '</div>' +
        '<p class="note-sm">الأسئلة تدريبية مبنية على المحتوى، مش أسئلة امتحانات رسمية.</p></div>';
      if (opts.onSubmit) opts.onSubmit({ correct: s.c, total: total, pct: pct, used: used, byTag: byTag });
    }

    var submitBtn = container.querySelector("[data-submit]");
    if (submitBtn) submitBtn.addEventListener("click", function () {
      if (confirm("تسلّم الاختبار وتشوف التقرير؟")) submit(false);
    });

    if (exam && remain > 0) {
      var tEl = container.querySelector("[data-timer]");
      timerId = setInterval(function () {
        remain = Math.max(0, Math.round((deadline - Date.now()) / 1000));
        if (tEl) {
          tEl.textContent = fmtTime(remain);
          tEl.classList.toggle("low", remain <= 60);
        }
        if (remain <= 0) { clearInterval(timerId); submit(true); }
      }, 250);
    }

    body.innerHTML = items.map(function (it, i) { return qHTML(it.q, i, store.get(i), it.tag, false, it.jumps); }).join("");
    update();

    var api = {
      submit: function () { submit(false); },
      destroy: function () {
        dead = true;
        clearInterval(timerId);
        var k = active.indexOf(api);
        if (k >= 0) active.splice(k, 1);
      },
      stats: stats
    };
    active.push(api);
    return api;
  }

  /* كل نسخة اختبار شغالة. الشاشة بتتبدّل بـinnerHTML، فالمؤقت القديم كان بيفضل شغال
     وبيسلّم امتحان من جلسة اتتركت. render() في app.js بينضّفهم قبل أي شاشة جديدة. */
  var active = [];
  function destroyAll() {
    while (active.length) active[0].destroy();
  }

  return { render: render, destroyAll: destroyAll, arNum: arNum, fixBidi: fixBidi, plain: plain };
})();
