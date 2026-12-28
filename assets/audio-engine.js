/* ============================================================
   assets/audio-engine.js — محرك القراءة الصوتية
   نظام كتل مرقّمة (data-audio-id) + تزامن بالأحداث (onstart/onend)
   لا مؤقتات عشوائية: المؤقت احتياطي فقط لو المتصفح ما أطلقش الحدث.
   ============================================================ */
window.AudioEngine = (function () {
  "use strict";

  var synth = ("speechSynthesis" in window) ? window.speechSynthesis : null;
  var blocks = [];          // [{id, el, text, chunks:[], quick, section}]
  var queue = [];           // indexes into blocks for the current mode
  var qi = 0;               // position in queue
  var ci = 0;               // chunk inside block
  var session = 0;          // playSessionId
  var st = "idle";          // idle | playing | paused
  var softPaused = false;
  var rate = 1;
  var voice = null;
  var autoScroll = true;
  var mode = "full";
  var rootEl = null;
  var meta = { subject: "", chapter: "", n: 0 };
  var tStart = null, tEnd = null, started = false;
  var hooks = { onState: function () {}, onBlock: function () {} };
  var file = { on: false, el: null, blocks: [], idx: -1, dur: 0, info: {}, clips: null };
  /* إحنا عايزين نعمل إيه، مش إحنا فاكرين إننا بنعمل إيه. play() بيرجّع وعد،
     ولو الوعد اترفض أو المستخدم وقف في نصه الحالة لازم تتبع النية. */
  var want = "idle";

  /* ---------- text preparation ---------- */
  var SYM = [
    [/\s*=\s*/g, " يساوي "],
    [/\s*≠\s*/g, " لا يساوي "],
    [/\s*≈\s*/g, " تقريباً "],
    [/\s*×\s*/g, " في "],
    [/\s*\*\s*/g, " في "],
    [/\s*÷\s*/g, " على "],
    [/\s*±\s*/g, " زائد أو ناقص "],
    [/\s*→\s*/g, " يعطي "],
    [/\s*←\s*/g, " يعطي "],
    [/\s*⇒\s*/g, " إذن "],
    [/\s*≤\s*/g, " أصغر من أو يساوي "],
    [/\s*≥\s*/g, " أكبر من أو يساوي "],
    [/\s*<\s*/g, " أصغر من "],
    [/\s*>\s*/g, " أكبر من "],
    [/Ω/g, " أوم "],
    [/Δ/g, " دلتا "],
    [/Σ/g, " مجموع "],
    [/µ|μ/g, " ميكرو "],
    [/%/g, " بالمئة "],
    [/°/g, " درجة "],
    [/₀/g, " صفر "],
    [/₁/g, " واحد "],
    [/₂/g, " اثنين "],
    [/₃/g, " ثلاثة "],
    [/₄/g, " أربعة "],
    [/∞/g, " ما لا نهاية "],
    [/✓|✔/g, " "],
    [/[•·]/g, "، "],
    [/[\u200f\u200e\u202a-\u202e]/g, ""],
    [/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " "]
  ];

  function speechify(txt) {
    var t = String(txt || "");
    for (var i = 0; i < SYM.length; i++) t = t.replace(SYM[i][0], SYM[i][1]);
    t = t.replace(/\s+/g, " ").replace(/\s+([،.:؛!؟])/g, "$1").trim();
    return t;
  }

  function splitSentences(t) {
    var out = [], start = 0, i, c;
    for (i = 0; i < t.length; i++) {
      c = t.charCodeAt(i);
      if (c === 46 || c === 33 || c === 63 || c === 1567 || c === 8230 || c === 58 || c === 1563) {
        var nx = t[i + 1];
        if (nx === undefined || /\s/.test(nx)) {
          out.push(t.slice(start, i + 1));
          start = i + 1;
        }
      }
    }
    if (start < t.length) out.push(t.slice(start));
    return out.filter(function (s) { return s.trim().length; });
  }

  function chunk(t, max) {
    max = max || 180;
    var sents = splitSentences(t), out = [], buf = "";
    for (var i = 0; i < sents.length; i++) {
      var s = sents[i].trim();
      if (!s) continue;
      if (buf && (buf.length + s.length + 1) > max) { out.push(buf); buf = s; }
      else buf = buf ? buf + " " + s : s;
      while (buf.length > max) {
        var cut = buf.lastIndexOf(" ", max);
        if (cut < 60) cut = max;
        out.push(buf.slice(0, cut));
        buf = buf.slice(cut).trim();
      }
    }
    if (buf) out.push(buf);
    return out.length ? out : [t];
  }

  /* ---------- collecting blocks ---------- */
  var SEL = "h2,h3,h4,p,li,dt,dd,td,th,figcaption,.callout>div,.formula .fx,.formula .lbl,.example .q";
  var SKIP = ".fig .ctrl,button,select,option,script,style,.step,.answer,.exp,.opt,.builder,.figzoom,.a-quizwrap,.toc,.chapbar,.ctools,.noaudio,svg";

  function collect(root, prefix) {
    blocks = [];
    var list = root.querySelectorAll(SEL);
    var seen = [];
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.closest(SKIP)) continue;
      // skip a block that contains other blocks (we take the inner ones)
      if (el.querySelector(SEL)) continue;
      var txt = (el.getAttribute("data-speech-text") || el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt.length < 3) continue;
      var sec = el.closest("section.sec");
      var id = prefix + "-b" + (blocks.length + 1);
      el.setAttribute("data-audio-id", id);
      var b = {
        id: id, el: el, text: speechify(txt), chunks: chunk(speechify(txt)),
        quick: !!(sec && sec.getAttribute("data-quick") === "1"),
        section: sec ? (sec.getAttribute("data-title") || "") : "",
        sectionId: sec ? sec.id : ""
      };
      blocks.push(b);
    }
    return blocks.length;
  }

  /* ---------- queue ---------- */
  function rebuildQueue(keepBlockId) {
    queue = [];
    for (var i = 0; i < blocks.length; i++) {
      if (mode === "summary" && !blocks[i].quick) continue;
      queue.push(i);
    }
    if (!queue.length) { queue = blocks.map(function (_, i) { return i; }); }
    if (keepBlockId) {
      for (var j = 0; j < queue.length; j++) {
        if (blocks[queue[j]].id === keepBlockId) { qi = j; return; }
      }
    }
    qi = 0;
  }

  /* ---------- highlight ---------- */
  function clearHL() {
    var on = document.querySelectorAll(".audio-active");
    for (var i = 0; i < on.length; i++) on[i].classList.remove("audio-active");
  }
  function highlight(idx) {
    clearHL();
    var b = blocks[idx];
    if (!b) return;
    b.el.classList.add("audio-active");
    if (autoScroll && b.el.scrollIntoView) {
      var r = b.el.getBoundingClientRect();
      if (r.top < 110 || r.bottom > window.innerHeight - 140) {
        b.el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    hooks.onBlock(current());
  }

  /* ---------- voices ---------- */
  function voices() {
    if (!synth) return { all: [], ar: [] };
    var all = synth.getVoices() || [];
    return { all: all, ar: all.filter(function (v) { return /^ar(-|_|$)/i.test(v.lang); }) };
  }
  function pickVoice(preferred) {
    var v = voices();
    var list = v.ar.length ? v.ar : v.all;
    if (preferred) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].voiceURI === preferred || list[i].name === preferred) return list[i];
      }
    }
    for (var j = 0; j < v.ar.length; j++) {
      if (/EG|Egypt/i.test(v.ar[j].lang + " " + v.ar[j].name)) return v.ar[j];
    }
    return list[0] || null;
  }

  /* ---------- speaking ---------- */
  function clearTimers() { clearTimeout(tStart); clearTimeout(tEnd); tStart = tEnd = null; }

  function armStart(mySession) {
    clearTimeout(tStart);
    tStart = setTimeout(function () {
      if (mySession !== session || st !== "playing" || started) return;
      hooks.onState({ warn: "الصوت مش بدأ. اضغط تشغيل تاني، أو اتأكد إن الجهاز فيه صوت عربي مثبّت." });
      stop();
    }, 7000);
  }
  function armEnd(mySession, text) {
    clearTimeout(tEnd);
    var ms = Math.max(6000, text.length * 110 / rate + 5000);
    tEnd = setTimeout(function () {
      if (mySession !== session || st !== "playing") return;
      advance();
    }, ms);
  }

  function speakChunk() {
    if (!synth) return;
    var b = blocks[queue[qi]];
    if (!b) { stop(); return; }
    var text = b.chunks[ci];
    if (!text) { advance(); return; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : "ar-EG";
    if (voice) u.voice = voice;
    u.rate = rate;
    u.pitch = 1;
    var mySession = session;
    started = false;
    u.onstart = function () {
      if (mySession !== session) return;
      started = true;
      clearTimeout(tStart);
      if (ci === 0) highlight(queue[qi]);
      armEnd(mySession, text);
      hooks.onState({});
    };
    u.onend = function () {
      if (mySession !== session) return;
      clearTimers();
      if (st !== "playing") return;
      ci++;
      if (ci < b.chunks.length) speakChunk();
      else advance();
    };
    u.onerror = function (ev) {
      if (mySession !== session) return;
      clearTimers();
      if (st !== "playing") return;
      var e = ev && ev.error;
      if (e === "interrupted" || e === "canceled") return;
      if (e === "not-allowed" || e === "audio-busy") {
        hooks.onState({ warn: "المتصفح منع الصوت. اضغط تشغيل تاني." });
        stop();
        return;
      }
      advance();
    };
    armStart(mySession);
    try { synth.speak(u); } catch (err) { stop(); }
  }

  function advance() {
    clearTimers();
    qi++;
    ci = 0;
    if (qi >= queue.length) { stop(); return; }
    speakChunk();
  }

  function startAt(qIndex) {
    if (file.on && file.el) { fileSeek(qIndex); return; }
    if (!synth) {
      /* مفيش تسجيل للمحاضرة دي، ومفيش نطق من الجهاز: نقول الحقيقة بهدوء، مش خطأ متصفح */
      hooks.onState({ warn: "الصوت المسجّل للمحاضرة دي لسه مش جاهز، وهيتضاف مع الدفعة الجاية." });
      return;
    }
    session++;
    var mySession = session;
    try { synth.cancel(); } catch (e) {}
    clearTimers();
    st = "playing";
    softPaused = false;
    qi = Math.max(0, Math.min(qIndex, queue.length - 1));
    ci = 0;
    hooks.onState({});
    setTimeout(function () { if (mySession === session) speakChunk(); }, 70);
  }

  /* تشغيل الملف: الحالة بتتكتب، والوعد هو اللي بيصحّحها. لو المستخدم داس
     وقف والملف لسه ساكت، الوعد لما ينجح بيلاقي want=paused فيوقف نفسه فورًا
     (قبل كده كان الصوت يبدأ والحالة تقول متوقف، أو العكس). */
  /* فشل حقيقي في تشغيل الملف: الحالة ترجع «واقف» والرسالة تظهر.
     قبل كده st كانت تفضل "playing" فالزرار يقول شغّال والصوت صفر ثانية،
     ولا رسالة ولا سبب — أقرب حاجة لكلمة «الصوت مش شغال». */
  function fileFail(msg) {
    want = "idle";
    st = "idle";
    hooks.onState({ warn: msg || "الصوت ما اشتغلش. جرّب تاني، ولو فضل واقف نزّل المحاضرة تاني من خانة التحديث." });
  }

  function filePlay(el) {
    want = "playing";
    st = "playing";
    hooks.onState({});
    var p = null, threw = false;
    try { p = el.play(); } catch (err) { threw = true; }
    /* play() بترمي استثناء متزامن لما الملف مش موجود أو مش مقروء، ومش كل
       المتصفحات بترجّع وعد. الاتنين كانوا بيتبلّعوا ويسيبوا الزرار على «شغّال». */
    if (threw) { fileFail(); return; }
    if (!p || typeof p.then !== "function") {
      if (el.error || el.readyState === 0) fileFail();
      return;
    }
    p.then(function () {
      if (want !== "playing") { try { el.pause(); } catch (e2) {} st = "paused"; hooks.onState({}); }
    }, function () {
      if (want !== "playing") return;
      fileFail();
    });
  }

  function pause() {
    if (st !== "playing") return;
    if (file.on && file.el) {
      want = "paused";
      try { file.el.pause(); } catch (e) {}
      st = "paused";
      hooks.onState({});
      return;
    }
    st = "paused";
    try { synth.pause(); } catch (e) {}
    hooks.onState({});
    setTimeout(function () {
      if (st === "paused" && !synth.paused) {
        softPaused = true;
        session++;
        try { synth.cancel(); } catch (e) {}
        hooks.onState({});
      }
    }, 400);
  }

  function resume() {
    if (st !== "paused") return;
    if (file.on && file.el) {
      file.el.playbackRate = rate;
      filePlay(file.el);
      return;
    }
    if (softPaused) { softPaused = false; startAt(qi); return; }
    st = "playing";
    try { synth.resume(); } catch (e) {}
    hooks.onState({});
  }

  function stop() {
    want = "idle";
    if (file.on) fileStop();
    session++;
    try { if (synth) synth.cancel(); } catch (e) {}
    clearTimers();
    clearHL();
    st = "idle";
    softPaused = false;
    hooks.onState({});
    hooks.onBlock(null);
  }

  /* ---------- recorded audio: one file per lecture + section offsets ---------- */
  function fileStop() {
    if (file.el) {
      try { file.el.pause(); } catch (e) {}
      try { file.el.currentTime = 0; } catch (e) {}
    }
    file.idx = -1;
  }
  function fileHighlight(i) {
    var b = file.blocks[i];
    if (!b) return;
    clearHL();
    var el = document.getElementById(b.id);
    if (el) {
      el.classList.add("audio-active");
      if (autoScroll) {
        var r = el.getBoundingClientRect();
        if (r.top < 110 || r.bottom > window.innerHeight - 140) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
    hooks.onBlock({ id: b.id, section: b.title || "", index: i + 1,
                    total: file.blocks.length, text: b.title || "", mode: "file" });
  }
  var lastPosAt = 0;
  function fileSync() {
    if (!file.on || !file.el) return;
    var t = file.el.currentTime || 0, i = -1;
    if (file.clips) {
      i = file.idx;
    } else {
      for (var k = 0; k < file.blocks.length; k++) {
        if (file.blocks[k].t <= t + 0.15) i = k; else break;
      }
    }
    if (i !== file.idx) { file.idx = i; if (i >= 0) fileHighlight(i); }
    /* بنبلّغ عن المكان كل ثانيتين، عشان لو قفل التطبيق نص المحاضرة نعرف نرجّعه */
    var now = Date.now();
    if (hooks.onPos && now - lastPosAt > 2000) {
      lastPosAt = now;
      var pos = t;
      if (file.clips && file.blocks[file.idx]) pos = (file.blocks[file.idx].t0 || 0) + t;
      hooks.onPos(pos);
    }
    hooks.onState({});
  }
  function mountFile(cfg) {
    stop();
    if (!cfg || (!cfg.src && !(cfg.clips && cfg.clips.length))) {
      file.on = false;
      file.blocks = [];
      file.idx = -1;
      /* attach() بيشتغل قبلنا وبيصفّر file.el، فلو اعتمدنا عليه هو بس، الملف
         القديم يفضل مربوط بالعنصر: محاضرة من غير تسجيل كانت بتفضل شايلة مسار
         المحاضرة اللي قبلها. بنجيب العنصر بالمعرّف كمان. */
      var dead = file.el || document.getElementById("lec-audio");
      if (dead) {
        try { dead.pause(); dead.removeAttribute("src"); dead.load(); } catch (e) {}
      }
      file.el = null;
      hooks.onState({});
      return 0;
    }
    file.on = true;
    file.clips = (cfg.clips && cfg.clips.length) ? cfg.clips : null;
    file.blocks = file.clips
      ? file.clips.map(function (c, i) { return { i: i, id: c.id, t: 0, t0: c.t0 || 0, src: c.src, dur: c.dur || 0 }; })
      : (cfg.blocks || []);
    file.idx = -1;
    file.info = cfg;
    /* مكان الاستكمال بيتحفظ هنا ويتطبّق أول مرة بس: زر التشغيل كان بينادي
       fileSeek(0) فبيرجّع لأول الملف رغم إن الشاشة بتقول «هيكمّل من …». */
    file.resumeAt = (cfg.start > 0 ? cfg.start : 0);
    var a = document.getElementById("lec-audio");
    if (!a) {
      a = document.createElement("audio");
      a.id = "lec-audio";
      a.preload = "metadata";
      document.body.appendChild(a);
    }
    if (file.clips) a.src = (window.AUDIO_DATA && window.AUDIO_DATA[file.clips[0].src]) || file.clips[0].src;
    else a.src = (window.AUDIO_DATA && window.AUDIO_DATA[cfg.src]) || cfg.src;
    a.playbackRate = rate;
    a.onloadedmetadata = function () {
      file.dur = a.duration || 0;
      if (cfg.start > 0) {
        try { a.currentTime = Math.min(cfg.start, Math.max(0, file.dur - 3)); } catch (e) {}
        file.idx = -1;
        fileSync();
      }
      hooks.onState({});
    };
    a.ontimeupdate = fileSync;
    a.onended = function () {
      if (file.clips && file.idx >= 0 && file.idx + 1 < file.blocks.length) {
        fileSeek(file.idx + 1, 0);
      } else {
        stop();
      }
    };
    a.onplay = function () { if (want === "playing") { st = "playing"; hooks.onState({}); } };
    a.onpause = function () { if (st === "playing") { st = "paused"; hooks.onState({}); } };
    file.el = a;
    /* حدث خطأ من العنصر نفسه (404، تلف، صيغة مش مدعومة) لازم يبان */
    a.onerror = function () { if (file.on && file.el === a && want === "playing") fileFail(); };
    /* الاستكمال داخل أول مقطع (startIndex = 0 وstartAt > 0) كان بيتجاهَل
       لأن الشرط كان startIndex > 0 بس، فالتشغيل بيرجع للثانية صفر. */
    if (file.clips && ((cfg.startIndex || 0) > 0 || (cfg.startAt || 0) > 0)) {
      fileSeek(cfg.startIndex || 0, cfg.startAt || 0);
    }
    hooks.onState({});
    return file.blocks.length;
  }
  function fileSeek(i, at) {
    if (!file.el) return;
    var rAt = file.resumeAt || 0;
    file.resumeAt = 0;
    var b = file.blocks[Math.max(0, Math.min(i, file.blocks.length - 1))];
    if (!b) return;
    if (file.clips) {
      file.el.src = (window.AUDIO_DATA && window.AUDIO_DATA[b.src]) || b.src;
      file.el.playbackRate = rate;
      var tgt = at || 0;
      try { file.el.currentTime = tgt; } catch (e) {}
      /* لو الـsrc لسه بيتحمّل، الإسناد بيتوه: بنعيده مرة واحدة بعد الميتاداتا */
      if (tgt > 0) {
        var el = file.el;
        var once = function () {
          el.removeEventListener('loadedmetadata', once);
          if (Math.abs((el.currentTime || 0) - tgt) > 0.75) { try { el.currentTime = tgt; } catch (e) {} }
        };
        el.addEventListener('loadedmetadata', once);
      }
      file.idx = Math.max(0, Math.min(i, file.blocks.length - 1));
      fileHighlight(file.idx);
      filePlay(file.el);
      return;
    }
    file.el.currentTime = (i === 0 && !at && rAt > 0) ? rAt : b.t;
    file.el.playbackRate = rate;
    file.idx = -1;
    fileHighlight(Math.max(0, Math.min(i, file.blocks.length - 1)));
    filePlay(file.el);
  }

  /* ---------- public ---------- */
  function current() {
    if (st === "idle") return null;
    if (file.on && file.blocks[file.idx]) {
      var fb = file.blocks[file.idx];
      return { id: fb.id, section: fb.title || "", text: fb.title || "",
               index: file.idx + 1, total: file.blocks.length, mode: "file" };
    }
    var b = blocks[queue[qi]];
    if (!b) return null;
    return {
      id: b.id, section: b.section, text: b.text,
      index: qi + 1, total: queue.length
    };
  }

  return {
    attach: function (root, prefix, info) {
      stop();
      file.on = false; file.el = null; file.blocks = [];
      rootEl = root;
      meta = info || meta;
      collect(root, prefix || "b");
      rebuildQueue();
      hooks.onState({});
      return blocks.length;
    },
    hooks: hooks,
    setHooks: function (h) { hooks = h || hooks; },
    play: function () {
      if (st === "playing") return pause();
      if (st === "paused") return resume();
      startAt(qi);
    },
    playBlockId: function (id) {
      for (var i = 0; i < queue.length; i++) {
        if (blocks[queue[i]].id === id) { startAt(i); return; }
      }
      startAt(0);
    },
    playSectionId: function (secId) {
      if (file.on) {
        for (var k = 0; k < file.blocks.length; k++) {
          if (file.blocks[k].id === secId) { fileSeek(k); return; }
        }
      }
      for (var i = 0; i < queue.length; i++) {
        if (blocks[queue[i]].sectionId === secId) { startAt(i); return; }
      }
    },
    pause: pause,
    resume: resume,
    stop: stop,
    next: function () {
      if (file.on) { fileSeek((file.idx < 0 ? 0 : file.idx + 1)); return; }
      if (st === "idle") return startAt(0);
      qi = Math.min(qi + 1, queue.length - 1); startAt(qi);
    },
    prev: function () {
      if (file.on) { fileSeek((file.idx < 0 ? 0 : file.idx - 1)); return; }
      if (st === "idle") return startAt(0);
      qi = Math.max(qi - 1, 0); startAt(qi);
    },
    setRate: function (r) {
      rate = r;
      if (file.on && file.el) { file.el.playbackRate = r; hooks.onState({}); return; }
      if (st === "playing") startAt(qi); else hooks.onState({});
    },
    setVoice: function (uri) {
      voice = pickVoice(uri);
      if (st === "playing") startAt(qi); else hooks.onState({});
    },
    voices: voices,
    pickVoice: pickVoice,
    setMode: function (m) {
      mode = (m === "summary") ? "summary" : "full";
      var cur = st !== "idle" ? blocks[queue[qi]] : null;
      rebuildQueue(cur ? cur.id : null);
      if (st === "playing") startAt(qi); else hooks.onState({});
      return queue.length;
    },
    getMode: function () { return mode; },
    setAutoScroll: function (v) { autoScroll = !!v; hooks.onState({}); },
    getAutoScroll: function () { return autoScroll; },
    /* القراءة بصوت الجهاز: نبدأ من بلوك معيّن (لما نرجّعه لمكان وقوفه) */
    startBlock: function (id) {
      if (!blocks.length || !id) return false;
      for (var k = 0; k < blocks.length; k++) {
        if (blocks[k].id === id) { rebuildQueue(id); return true; }
      }
      return false;
    },
    state: function () { return st; },
    rate: function () { return rate; },
    blockCount: function () { return blocks.length; },
    mountFile: mountFile,
    hasFile: function () { return !!(file.on && file.el); },
    fileDur: function () { return file.dur; },
    fileTime: function () { return file.el ? (file.el.currentTime || 0) : 0; },
    fileSeek: fileSeek,
    clearResume: function () { file.resumeAt = 0; },
    queueCount: function () { return queue.length; },
    current: current,
    blocks: function () { return blocks; }
  };
})();
