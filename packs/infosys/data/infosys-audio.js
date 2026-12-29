/* data/infosys-audio.js — خرائط الصوت: ملف لكل محاضرة + إزاحة كل قسم بالثانية */
(function () {
  window.INFOSYS_AUDIO = {
 "1": {
  "src": "audio/in-l01.ogg",
  "dur": 840.08,
  "blocks": [
   {
    "i": 0,
    "id": "dik",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "value",
    "t": 92.48
   },
   {
    "i": 2,
    "id": "components",
    "t": 165.4
   },
   {
    "i": 3,
    "id": "types",
    "t": 240.36
   },
   {
    "i": 4,
    "id": "ecom",
    "t": 301.88
   },
   {
    "i": 5,
    "id": "erp",
    "t": 367.16
   },
   {
    "i": 6,
    "id": "tps",
    "t": 436.2
   },
   {
    "i": 7,
    "id": "misdss",
    "t": 499.72
   },
   {
    "i": 8,
    "id": "kms",
    "t": 562.04
   },
   {
    "i": 9,
    "id": "ai",
    "t": 628.2
   },
   {
    "i": 10,
    "id": "esvr",
    "t": 691.52
   },
   {
    "i": 11,
    "id": "sdlc",
    "t": 758.8
   }
  ]
 },
 "2": {
  "src": "audio/in-l02.ogg",
  "dur": 482.16,
  "blocks": [
   {
    "i": 0,
    "id": "simon",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "dectypes",
    "t": 70.92
   },
   {
    "i": 2,
    "id": "models",
    "t": 131.24
   },
   {
    "i": 3,
    "id": "mis2",
    "t": 198.92
   },
   {
    "i": 4,
    "id": "funcmis",
    "t": 247.0
   },
   {
    "i": 5,
    "id": "dss",
    "t": 301.92
   },
   {
    "i": 6,
    "id": "gss",
    "t": 365.16
   },
   {
    "i": 7,
    "id": "ess",
    "t": 423.28
   }
  ]
 },
 "3": {
  "src": "audio/in-l03.ogg",
  "dur": 403.0,
  "blocks": [
   {
    "i": 0,
    "id": "kms3",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "kmtech",
    "t": 67.76
   },
   {
    "i": 2,
    "id": "aib",
    "t": 132.36
   },
   {
    "i": 3,
    "id": "es3",
    "t": 194.4
   },
   {
    "i": 4,
    "id": "vr3",
    "t": 260.24
   },
   {
    "i": 5,
    "id": "other3",
    "t": 333.88
   }
  ]
 },
 "4": {
  "src": "audio/in-l04.ogg",
  "dur": 360.12,
  "blocks": [
   {
    "i": 0,
    "id": "sd",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "why",
    "t": 71.56
   },
   {
    "i": 2,
    "id": "init",
    "t": 124.16
   },
   {
    "i": 3,
    "id": "feas",
    "t": 166.24
   },
   {
    "i": 4,
    "id": "proto",
    "t": 234.24
   },
   {
    "i": 5,
    "id": "case",
    "t": 294.16
   }
  ]
 }
};
  var S = window.STUDY || { subjects: [] };
  var subj = null;
  S.subjects.forEach(function (s) { if (s.id === 'infosys') subj = s; });
  if (!subj || !subj.lectures) return;
  subj.lectures.forEach(function (L) { if (window.INFOSYS_AUDIO[L.n]) L.audio = window.INFOSYS_AUDIO[L.n]; });
})();
