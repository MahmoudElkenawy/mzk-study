/* تحديثات الصفحة كملفات: الكارت هو نفس كارت التحديث اللي يعرفه،
   بس الزرار بينزّل ملفات بدل ما يثبّت نسخة.

   العقد مع الحاوية:
     window.MzkBundle.check()  -> window.MzkBundleInfo(json)
     window.MzkBundle.apply()  -> window.MzkBundleProgress(json)
   لو الحاوية ماعندهاش MzkBundle (زي 6.7)، الملف ده مابيعملش أي حاجة. */
(function () {
  'use strict';

  var newer = null;   /* النسخة المنشورة لما تكون أحدث من اللي عندنا */
  var gotInfo = false, lastCheckAt = 0, checkTimers = [];
  var autoTries = 0, applyAt = 0, progressSeen = false, lastInfo = null;
  /* الفواصل بتطول مع كل محاولة: الحاوية ممكن تكون لسه بتفتح، أو الشبكة لسه
     ما قامتش. تطبيق جديد من غير محتوى بيحاول ٥ مرات في أول دقيقتين. */
  var AUTO_DELAYS = [1500, 6000, 15000, 30000, 45000];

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
      /* ٠ معناها «لسه ما اترّكبش محتوى»، مش نسخة رقم صفر */
      version: (info.current > 0) ? ('v' + info.current) : '',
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
    /* تطبيق جديد مفيهوش أي محتوى: التحديث بيوصل لوحده بدل ما يستنى ضغطة
       على زرار كان ما بيعملش حاجة. ولو المحاولة ما بدأتش، بيعيدها. */
    if (info.current === 0) autoApply(info);
  }

  function applying() {
    try {
      var s = (window.MZKUpdateUI && window.MZKUpdateUI.state) ? window.MZKUpdateUI.state() : null;
      return !!(s && (s.phase === 'start' || s.phase === 'progress' || s.phase === 'installing'));
    } catch (e) { return false; }
  }

  /* تطبيق جديد: المحتوى هو التطبيق كله، فبنحاول لحد ما يبدأ فعلًا. */
  function autoApply(info) {
    if (autoTries >= AUTO_DELAYS.length) {
      push({ phase: 'error',
             message: 'التحديث ما بداش لوحده. اضغط «تحديث الآن»، ولو كررت، اقفل التطبيق وافتحه تاني.' });
      return;
    }
    var delay = AUTO_DELAYS[autoTries];
    autoTries++;
    setTimeout(function () {
      if (!newer) return;             /* اتطبق أو اتلغي */
      if (applying()) return;         /* شغال فعلًا */
      if (!applyNow()) autoApply(newer);
    }, delay);
  }

  /* الحاوية بتبعت نتيجة الفحص */
  window.MzkBundleInfo = function (raw) {
    var info = raw;
    if (typeof info === 'string') { try { info = JSON.parse(info); } catch (e) { info = null; } }
    gotInfo = true;
    log('check reply', JSON.stringify(info));
    if (info && typeof info === 'object') lastInfo = info;
    /* كل رد بيبان: الفحص اللي بيرجع فاضي كان بيخلي الضغطة على «تحقق من
       التحديثات» من غير أي نتيجة، وده اللي خلّاه يقول إن الزرار ميّت. */
    if (!info || typeof info !== 'object' || info.error) {
      push({ phase: 'error', message: 'الفحص ما رجعش نتيجة. جرّب تاني بعد شوية.' });
      return;
    }
    if (typeof info.version !== 'number' || typeof info.current !== 'number') {
      push({ phase: 'error', message: 'رد الفحص مش مفهوم. جرّب تاني بعد شوية.' });
      return;
    }
    if (info.version <= info.current) {
      /* «إنت على آخر نسخة» مش حالة يعملها حاجة: السطح كله بيختفي في صمت -
         لا كارت، لا سطر، لا شيب. قبل كده كانت بتطلع كارت «التحديث وقف»
         بزرار إعادة محاولة، فالطبيعي كان بيبان كأنه عطل. */
      newer = null;
      push({ phase: 'none', quiet: true });
      return;
    }
    if (cardBusy()) return;
    showAvailable(info);
  };

  /* الحاوية بتبعت تقدّم التنزيل */
  window.MzkBundleProgress = function (raw) {
    var d = raw;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || !d.phase) return;
    /* سطر لكل حدث: بكده نقدر نقول من الـlog إذا كانت الحاوية بتبعت تقدّم
       أصلًا ولا لأ، بدل ما نخمّن من شاشة واقفة على ٠٪. */
    log('progress', d.phase, d.done || 0, d.total || 0, d.pct);
    if (d.phase === 'progress' || d.phase === 'start' || d.phase === 'done') progressSeen = true;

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
  function log() {
    try { if (window.console && console.log) console.log.apply(console, ['[mzk-bundle]'].concat([].slice.call(arguments))); } catch (e) {}
  }

  function applyNow() {
    var a = api();
    log('apply requested', !!a, a && typeof a.apply);
    if (!a || typeof a.apply !== 'function') return false;
    applyAt = Date.now();
    progressSeen = false;
    push({ phase: 'start', total: newer ? (newer.bytes || 0) : 0 });
    try { a.apply(); } catch (e) { return false; }
    /* لو الحاوية قبلت الطلب وما بعتتش أي تقدّم، الشاشة لازم تقول كده بدل
       ما تفضل على «بيبدأ التنزيل» للأبد. */
    setTimeout(function () {
      if (progressSeen || !newer) return;
      push({ phase: 'error',
             message: 'التنزيل ما بداش. اضغط «إعادة المحاولة»، ولو كررت، اقفل التطبيق وافتحه تاني.' });
    }, 20000);
    return true;
  }

  function check() {
    var a = api();
    if (!a || typeof a.check !== 'function') return false;   /* نسخة ماعندهاش النظام ده */
    gotInfo = false;
    lastCheckAt = Date.now();
    try { a.check(); } catch (e) { return false; }
    return true;
  }

  /* الفحص بيتبعت تاني لو الحاوية ما ردّتش: تطبيق جديد كان بيقعد من غير
     محتوى للأبد لأن المحاولة الوحيدة ضاعت. */
  function checkWithRetry() {
    check();   /* حتى لو الجسر لسه ما ظهرش: بنعيد على أي حال */
    [8000, 20000, 45000, 90000].forEach(function (ms) {
      checkTimers.push(setTimeout(function () {
        if (!gotInfo) { check(); return; }
        /* الجسر رد إن مفيش محتوى خالص (٠): لسه محتاجين نسخة، بنسأل تاني */
        if (lastInfo && lastInfo.current === 0 && !newer && !applying()) check();
      }, ms));
    });
  }

  window.MZK_OTA_CHECK = checkWithRetry;
  window.MZK_OTA_STATE = function () {
    return { checked: gotInfo, attempts: autoTries, applying: applying(),
             newer: newer ? { version: newer.version, current: newer.current, bytes: newer.bytes } : null,
             last: lastInfo ? { version: lastInfo.version, current: lastInfo.current } : null,
             at: lastCheckAt };
  };
  setTimeout(checkWithRetry, 2600);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') setTimeout(check, 500);
  });
})();
