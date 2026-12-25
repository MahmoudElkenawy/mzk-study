/* شاشة تحديث التطبيق — الصفحة هي اللي بتملك الواجهة كلها.
   العقد مع الحاوية: window.MzkUpdateProgress(jsonString) بيتنادى من native،
   والصفحة بتنادي window.MzkUpdate.check() / .download()،
   وwindow.MzkUpdateInfo.get() بيرجّع نسخة التطبيق المثبتة. */
(function () {
  'use strict';

  var MB = 1024 * 1024;
  var S = { phase: 'idle', done: 0, total: 0, pct: -1, hidden: false, msg: '', ver: '', avail: '' };

  function $(id) { return document.getElementById(id); }
  function num(n) { return (Math.round(n * 10) / 10).toFixed(1); }
  function mb(b) { return num(b / MB) + ' ميجا'; }
  function pctOf() {
    if (S.total > 0) return Math.max(0, Math.min(100, Math.round((S.done / S.total) * 100)));
    if (S.pct >= 0) return Math.max(0, Math.min(100, Math.round(S.pct)));
    return -1;
  }

  function build() {
    if ($('updCard')) return;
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
    $('updGo').addEventListener('click', function () { startDownload(); });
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

  function render() {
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
      if (S.total > 0) msg = 'الحجم ' + mb(S.total) + (S.avail ? ' · النسخة ' + S.avail : '');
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
      showHide = false;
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
    $('updVer').textContent = S.ver ? 'النسخة ' + S.ver : '';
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
    var d = payload;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || typeof d !== 'object') return;
    var ph = String(d.phase || '').toLowerCase();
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
    if (ph === 'done' || ph === 'available' || ph === 'need_permission' || ph === 'error') {
      // لو كان مخفي، الخانة تفضل مخفية لكن الزر يفضل ظاهر
    }
    render();
  };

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
    if (window.MzkUpdate && typeof window.MzkUpdate.check === 'function') {
      setTimeout(function () { call('check'); }, 1200);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MZKUpdateUI = { push: window.MzkUpdateProgress, state: function () { return S; } };
})();
