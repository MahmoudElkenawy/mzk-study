/* شاشة تحديث التطبيق — الصفحة هي اللي بتملك الواجهة كلها.
   العقد مع الحاوية: window.MzkUpdateProgress(jsonString) بيتنادى من native،
   والصفحة بتنادي window.MzkUpdate.check() / .download()،
   وwindow.MzkUpdateInfo.get() بيرجّع نسخة التطبيق المثبتة. */
(function () {
  'use strict';

  var MB = 1024 * 1024;
  // مفتاح إيقاف: لو الحاوية عندها مشكلة في مسار التحديث، ده بيخلي الشاشة كلها تتجاهل التحديث
  var OFF = false;
  try { OFF = !!window.__mzkUpdOff || localStorage.getItem('mzk-upd-off') === '1'; } catch (e) {}
  var S = { phase: 'idle', done: 0, total: 0, pct: -1, hidden: false, msg: '', ver: '', avail: '' };
  /* الزرار الأساسي: ota.js بيحط هنا مسار الملفات (MzkBundle.apply). قبل كده
     الكارت كان بينادي MzkUpdate.download اللي مالوش وجود في الحاوية دي،
     فالضغطة كانت بتقفل الكارت وما تعملش حاجة. */
  var action = null;
  function hasVer(v) { return !!(v && v !== 'v0' && v !== '0' && v !== 'v'); }

  function $(id) { return document.getElementById(id); }
  function num(n) { return (Math.round(n * 10) / 10).toFixed(1); }
  function mb(b) { return num(b / MB) + ' ميجا'; }
  function pctOf() {
    if (S.total > 0) return Math.max(0, Math.min(100, Math.round((S.done / S.total) * 100)));
    if (S.pct >= 0) return Math.max(0, Math.min(100, Math.round(S.pct)));
    return -1;
  }

  function build() {
    if (OFF || $('updCard')) return;
    var card = document.createElement('div');
    card.id = 'updCard';
    card.className = 'upd';
    card.setAttribute('role', 'status');
    card.setAttribute('aria-live', 'polite');
    card.hidden = true;
    card.innerHTML =
      '<div class="upd-head"><b id="updTitle">تحديث التطبيق</b><span class="upd-ver" id="updVer"></span></div>' +
      '<div class="upd-bar"><i id="updFill"></i></div>' +
      '<div class="upd-meta"><span id="updSize">0 ميجا</span><span id="updPct">0%</span></div>' +
      '<div class="upd-msg" id="updMsg"></div>' +
      '<div class="upd-actions">' +
      '<button type="button" class="upd-btn primary" id="updGo" hidden>تحديث الآن</button>' +
      '<button type="button" class="upd-btn primary" id="updRetry" hidden>إعادة المحاولة</button>' +
      '<button type="button" class="upd-btn" id="updHide">إخفاء</button>' +
      '<button type="button" class="upd-btn" id="updClose" hidden>تم</button>' +
      '</div>';
    document.body.appendChild(card);

    var chip = document.createElement('button');
    chip.type = 'button';
    chip.id = 'updChip';
    chip.className = 'upd-chip';
    chip.hidden = true;
    document.body.appendChild(chip);

    // الضغط على الخانة نفسها مايقفلهاش أبدًا
    card.addEventListener('click', function (e) { e.stopPropagation(); });
    $('updHide').addEventListener('click', function () { hide(); });
    $('updClose').addEventListener('click', function () { S.phase = 'idle'; render(); });
    $('updGo').addEventListener('click', function () { go(); });
    $('updRetry').addEventListener('click', function () { startDownload(); });
    chip.addEventListener('click', function () { show(); });
  }

  function call(name) {
    try {
      var api = window.MzkUpdate || {};
      if (typeof api[name] === 'function') { api[name](); return true; }
    } catch (e) {}
    return false;
  }

  function startDownload() {
    if (!call('download')) {
      // مفيش جسر: منقولش إننا بنزّل حاجة مش موجودة
      S.msg = 'التنزيل مش متاح في النسخة دي.';
      render();
      return false;
    }
    return true;
  }

  /* أي ضغطة على الزرار الأساسي لازم تبان: يا بتنزّل، يا بتقول ليه لأ. */
  function go() {
    var msg = $('updMsg');
    if (typeof action === 'function') {
      var ok = false;
      try { ok = action(); } catch (e) { ok = false; }
      if (ok === false) {
        S.msg = 'التحديث ما بدأش. جرّب تاني بعد شوية.';
        S.phase = 'error';
        render();
      }
      return;
    }
    if (!startDownload()) {
      S.msg = 'التحديث مش متاح في النسخة دي. جرّب من الإعدادات.';
      render();
    }
  }

  function hide() {
    S.hidden = true;
    try { sessionStorage.setItem('mzk-upd-hidden', '1'); } catch (e) {}
    render();
  }
  function show() {
    S.hidden = false;
    try { sessionStorage.removeItem('mzk-upd-hidden'); } catch (e) {}
    render();
  }

  /* كل حالة ليها مؤقّت بيخرج منها. التثبيت مش حالة نهائية: لو حدث التثبيت
     ما وصلش، الخانة كانت بتقعد على «بيتثبّت التحديث» من غير زرار واحد. */
  var installT = null, moveT = null;
  function armInstallWatch() {
    clearTimeout(installT);
    installT = setTimeout(function () {
      if (S.phase !== 'installing') return;
      S.phase = 'error';
      S.msg = 'التثبيت مبداش. اقفل التطبيق وافتحه تاني، ولو التحديث لسه ما اشتغلش اضغط إعادة المحاولة.';
      render();
    }, 45000);
  }
  function armMoveWatch(ms) {
    clearTimeout(moveT);
    moveT = setTimeout(function () {
      if (S.phase !== 'start' && S.phase !== 'progress') return;
      S.phase = 'error';
      S.msg = 'التنزيل واقف من غير ما يتحرك. جرّب تاني.';
      render();
    }, ms || 30000);
  }
  function render() {
    try { render2(); } catch (e) {}
  }
  function render2() {
    if (OFF) { var c0 = $('updCard'), h0 = $('updChip'); if (c0) c0.hidden = true; if (h0) h0.hidden = true; return; }
    build();
    var card = $('updCard'), chip = $('updChip');
    var p = S.phase;
    if (p === 'idle' || p === 'none') { card.hidden = true; chip.hidden = true; return; }

    var pct = pctOf();
    var indet = (p === 'start' || p === 'progress') && pct < 0;
    var finished = (p === 'done' || p === 'installing');
    var title = 'تحديث التطبيق';
    var msg = S.msg || '';
    var showGo = false, showRetry = false, showHide = true, showClose = false;

    if (p === 'available') {
      title = 'فيه تحديث جديد';
      showGo = true;
      if (!hasVer(S.ver)) {
        /* تطبيق جديد ما اترّكبش عليه محتوى: مفيش «نسخة 0» نقارنها بحاجة */
        msg = 'التطبيق لسه ما اترّكبش عليه محتوى' + (S.avail ? '. آخر نسخة ' + S.avail : '') +
          (S.total > 0 ? ' · ' + mb(S.total) : '') + '.';
      } else if (S.total > 0) msg = 'الحجم ' + mb(S.total) + (S.avail ? ' · النسخة ' + S.avail : '');
      else if (S.avail) msg = 'النسخة ' + S.avail + ' متاحة للتنزيل.';
    } else if (p === 'start') {
      title = 'بيبدأ التنزيل';
      msg = S.total > 0 ? 'من أصل ' + mb(S.total) : 'بنستنى أول بايت…';
    } else if (p === 'progress') {
      title = 'بيتم تنزيل التحديث';
      if (S.total > 0) msg = 'فاضل ' + mb(Math.max(0, S.total - S.done));
      else msg = 'حجم التحديث لسه مش معروف.';
    } else if (p === 'done') {
      title = 'خلص تنزيل التحديث';
      msg = S.total > 0 ? 'تم تنزيل ' + mb(S.total) + ' بالكامل.' : 'التنزيل خلص.';
      showHide = false; showClose = true;
    } else if (p === 'installing') {
      title = 'بيتثبّت التحديث';
      msg = 'سيب التطبيق مفتوح لحد ما التثبيت يخلص.';
      showHide = true;   /* لازم يبقى فيه مخرج ظاهر حتى لو التثبيت علّق */
    } else if (p === 'need_permission') {
      title = 'محتاج إذن التثبيت';
      msg = S.msg || 'التطبيق مش مسموح له يثبّت التحديث. افتح إعدادات الجهاز واسمح بالتثبيت للتطبيق ده، وبعدين اضغط إعادة المحاولة.';
      showRetry = true;
    } else if (p === 'error') {
      title = 'التحديث وقف';
      msg = S.msg || 'حصل خطأ أثناء التنزيل.';
      showRetry = true;
    }

    card.hidden = S.hidden;
    chip.hidden = !S.hidden;

    card.classList.toggle('done', finished);
    card.classList.toggle('err', p === 'error');
    card.classList.toggle('indet', indet);

    $('updTitle').textContent = title;
    $('updVer').textContent = hasVer(S.ver) ? 'النسخة ' + S.ver : '';
    var fill = $('updFill');
    fill.style.width = (pct >= 0 ? pct : 35) + '%';
    if (finished) fill.style.width = '100%';

    // الميجا الحقيقية دايمًا، والنسبة لو معروفة
    var size = S.total > 0
      ? num(S.done / MB) + ' من ' + num(S.total / MB) + ' ميجا'
      : (S.done > 0 ? num(S.done / MB) + ' ميجا اتنزّلت' : '0 ميجا');
    if (p === 'available' && S.total > 0) size = num(S.total / MB) + ' ميجا';
    $('updSize').textContent = size;
    $('updPct').textContent = finished ? '100%' : (p === 'available' ? '—' : (pct >= 0 ? pct + '%' : '—'));
    $('updMsg').textContent = msg;

    /* «إخفاء» مش إلغاء: التنزيل بيكمل في الخلفية. بنقولها على الزرار نفسه
       عشان محدش يفتكر إنه وقّف حاجة. */
    $('updHide').textContent = (p === 'start' || p === 'progress' || p === 'installing')
      ? 'إخفاء (التنزيل بيكمل)' : 'إخفاء';
    $('updGo').hidden = !showGo;
    $('updRetry').hidden = !showRetry;
    $('updHide').hidden = !showHide;
    $('updClose').hidden = !showClose;

    // الزر الصغير اللي بيرجّع الخانة
    chip.classList.toggle('busy', p === 'progress' || p === 'start' || p === 'installing');
    var left = S.total > 0 ? ' · فاضل ' + num(Math.max(0, S.total - S.done) / MB) + ' ميجا' : '';
    var tag = p === 'done' ? ' · خلص' : (finished ? '' : (pct >= 0 ? ' · ' + pct + '%' : ''));
    chip.innerHTML = '<span class="dot"></span><span>التحديث' + tag + left + '</span>';
  }

  // العقد مع الحاوية
  window.MzkUpdateProgress = function (payload) {
    try { ingest(payload); } catch (e) {}
  };
  function ingest(payload) {
    var d = payload;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || typeof d !== 'object') return;
    var ph = String(d.phase || '').toLowerCase();
    var prev = S.phase;
    /* «مفيش» بعد ما إحنا كنا بنستنى تنزيل معناه إن التنزيل ما بدأش. قبل كده
       كان الكارت بيختفي في صمت والبانر ما بيرجعش تاني. */
    if ((ph === 'none' || ph === 'idle') && !d.quiet &&
        (prev === 'available' || prev === 'start' || prev === 'progress')) {
      S.phase = 'error';
      S.msg = 'التحديث ما بدأش. اضغط «إعادة المحاولة»، ولو كررت، اقفل التطبيق وافتحه تاني.';
      render();
      return;
    }
    if (ph) S.phase = ph;
    if (typeof d.done === 'number' && isFinite(d.done)) S.done = Math.max(0, d.done);
    if (typeof d.total === 'number' && isFinite(d.total)) S.total = Math.max(0, d.total);
    if (typeof d.pct === 'number' && isFinite(d.pct)) S.pct = d.pct;
    if (d.version) S.ver = String(d.version);
    if (d.available || d.avail) S.avail = String(d.available || d.avail);
    if (d.message) S.msg = String(d.message);
    if (ph === 'none' || ph === 'idle') { S.done = 0; S.total = 0; S.pct = -1; S.msg = ''; }
    if (ph === 'start') { S.done = 0; S.msg = ''; }
    if (ph === 'done') { if (S.total > 0) S.done = S.total; S.pct = 100; }
    if (ph !== 'error' && ph !== 'need_permission') { if (d.message == null) S.msg = ''; }
    /* حالة التحديث بتغيّر شاشة الرئيسية كمان (سطر «لسه ما نزّلش المحتوى»)،
       فبنطلب رسمة من التطبيق لما المرحلة تتغيّر — مش مع كل نبضة تقدّم. */
    if (ph && ph !== prev) {
      try { if (typeof window.MZKRender === 'function') setTimeout(window.MZKRender, 0); } catch (e) {}
    }
    if (ph === 'installing') armInstallWatch();
    else clearTimeout(installT);
    /* «بيبدأ» مالوش أول بايت لسه: ٢٠ ثانية كفاية. «بيتم» عنده ٣٠. */
    if (ph === 'start') armMoveWatch(20000);
    else if (ph === 'progress') armMoveWatch(30000);
    else clearTimeout(moveT);
    render();
  }

  // لو الصفحة اتعملها reload وإحنا في نص التنزيل، نفضل مخفيين
  try { if (sessionStorage.getItem('mzk-upd-hidden') === '1') S.hidden = true; } catch (e) {}

  function boot() {
    build();
    if (window.MzkUpdateInfo && typeof window.MzkUpdateInfo.get === 'function') {
      try {
        var v = window.MzkUpdateInfo.get();
        if (v && typeof v.then === 'function') v.then(function (r) { if (r) { S.ver = String(r); render(); } });
        else if (v) { S.ver = String(v); render(); }
      } catch (e) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MZKUpdateUI = {
    push: window.MzkUpdateProgress,
    state: function () { return S; },
    setAction: function (f) { action = (typeof f === 'function') ? f : null; },
    show: function () { S.hidden = false; try { sessionStorage.removeItem('mzk-upd-hidden'); } catch (e) {} render(); }
  };

  // أي حدث وصَل من الحاوية قبل ما الملف ده يتحمّل بيتنفّذ دلوقتي بالترتيب
  try {
    var q = window.__mzkUpdQ || [];
    window.__mzkUpdQ = [];
    for (var qi = 0; qi < q.length; qi++) ingest(q[qi]);
  } catch (e) {}

})();
