/* تحديثات الصفحة كملفات: الكارت هو نفس كارت التحديث اللي يعرفه،
   بس الزرار بينزّل ملفات بدل ما يثبّت نسخة.

   العقد مع الحاوية:
     window.MzkBundle.check()  -> window.MzkBundleInfo(json)
     window.MzkBundle.apply()  -> window.MzkBundleProgress(json)
   لو الحاوية ماعندهاش MzkBundle (زي 6.7)، الملف ده مابيعملش أي حاجة. */
(function () {
  'use strict';

  var newer = null;   /* النسخة المنشورة لما تكون أحدث من اللي عندنا */

  function api() {
    try { return window.MzkBundle || null; } catch (e) { return null; }
  }

  function push(payload) {
    try {
      if (typeof window.MzkUpdateProgress === 'function') window.MzkUpdateProgress(payload);
    } catch (e) {}
  }

  function cardBusy() {
    /* لو فيه كارت تحديث نسخة ظاهر، مانغطيهوش بكارت ملفات */
    try {
      var ui = window.MZKUpdateUI;
      if (!ui || typeof ui.state !== 'function') return false;
      var s = ui.state();
      return !!(s && (s.phase === 'available' || s.phase === 'start'
                      || s.phase === 'progress' || s.phase === 'installing'));
    } catch (e) { return false; }
  }

  function showAvailable(info) {
    newer = info;
    var payload = {
      phase: 'available',
      version: 'v' + (info.current || 0),
      available: 'v' + info.version,
      total: info.bytes || 0,
      notes: info.notes || []
    };
    push(payload);
    try {
      if (window.MZKUpdateUI && typeof window.MZKUpdateUI.setAction === 'function') {
        window.MZKUpdateUI.setAction(applyNow);
      }
    } catch (e) {}
  }

  /* الحاوية بتبعت نتيجة الفحص */
  window.MzkBundleInfo = function (raw) {
    var info = raw;
    if (typeof info === 'string') { try { info = JSON.parse(info); } catch (e) { return; } }
    if (!info || info.error) return;
    if (typeof info.version !== 'number' || typeof info.current !== 'number') return;
    if (info.version <= info.current) return;
    if (cardBusy()) return;
    showAvailable(info);
  };

  /* الحاوية بتبعت تقدّم التنزيل */
  window.MzkBundleProgress = function (raw) {
    var d = raw;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || !d.phase) return;

    if (d.phase === 'progress') {
      push({ phase: 'progress', done: d.done || 0, total: d.total || 0, pct: d.pct });
      return;
    }
    if (d.phase === 'done') {
      push({ phase: 'done', total: d.total || 0,
             message: 'خلص. التحديث هيتفعّل أول ما تقفل التطبيق وتفتحه تاني.' });
      newer = null;
      return;
    }
    if (d.phase === 'none') {
      push({ phase: 'none' });
      newer = null;
      return;
    }
    if (d.phase === 'error') {
      push({ phase: 'error',
             message: 'التحديث مانزلش. جرّب تاني، والتطبيق زي ما هو.' });
    }
  };

  /* الزرار: بينزّل الملفات اللي اتغيرت بس، ومش بيثبّت أي حاجة */
  function applyNow() {
    var a = api();
    if (!a || typeof a.apply !== 'function') return false;
    push({ phase: 'start', total: newer ? (newer.bytes || 0) : 0 });
    try { a.apply(); } catch (e) { return false; }
    return true;
  }

  function check() {
    var a = api();
    if (!a || typeof a.check !== 'function') return;   /* نسخة ماعندهاش النظام ده */
    try { a.check(); } catch (e) {}
  }

  window.MZK_OTA_CHECK = check;
  setTimeout(check, 2600);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') setTimeout(check, 500);
  });
})();
