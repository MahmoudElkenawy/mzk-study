/* data/prog-audio.js — خرائط الصوت: ملف لكل محاضرة + إزاحة كل قسم بالثانية */
(function () {
  var M = {
 "1": {
  "src": "audio/prog-l01.ogg",
  "dur": 487.99,
  "blocks": [
   {
    "i": 0,
    "id": "parts",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "cycle",
    "t": 104.83
   },
   {
    "i": 2,
    "id": "units",
    "t": 187.86
   },
   {
    "i": 3,
    "id": "binary",
    "t": 249.21
   },
   {
    "i": 4,
    "id": "vars",
    "t": 368.92
   },
   {
    "i": 5,
    "id": "rep",
    "t": 432.11
   }
  ]
 },
 "2": {
  "src": "audio/prog-l02.ogg",
  "dur": 469.05,
  "blocks": [
   {
    "i": 0,
    "id": "def",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "index",
    "t": 77.31
   },
   {
    "i": 2,
    "id": "loop",
    "t": 140.82
   },
   {
    "i": 3,
    "id": "cin",
    "t": 198.01
   },
   {
    "i": 4,
    "id": "sum",
    "t": 251.28
   },
   {
    "i": 5,
    "id": "twoD",
    "t": 307.95
   },
   {
    "i": 6,
    "id": "func",
    "t": 361.34
   },
   {
    "i": 7,
    "id": "funcsum",
    "t": 418.45
   }
  ]
 },
 "3": {
  "src": "audio/prog-l03.ogg",
  "dur": 358.42,
  "blocks": [
   {
    "i": 0,
    "id": "for",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "count",
    "t": 57.59
   },
   {
    "i": 2,
    "id": "even",
    "t": 100.22
   },
   {
    "i": 3,
    "id": "dowhile",
    "t": 144.57
   },
   {
    "i": 4,
    "id": "ifelse",
    "t": 194.64
   },
   {
    "i": 5,
    "id": "bands",
    "t": 244.95
   },
   {
    "i": 6,
    "id": "fact",
    "t": 291.02
   }
  ]
 },
 "4": {
  "src": "audio/prog-l04.ogg",
  "dur": 338.71,
  "blocks": [
   {
    "i": 0,
    "id": "fn",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "params",
    "t": 53.59
   },
   {
    "i": 2,
    "id": "over",
    "t": 115.58
   },
   {
    "i": 3,
    "id": "rec",
    "t": 173.33
   },
   {
    "i": 4,
    "id": "str",
    "t": 219.04
   },
   {
    "i": 5,
    "id": "ptr",
    "t": 276.27
   }
  ]
 },
 "5": {
  "src": "audio/prog-l05.ogg",
  "dur": 321.67,
  "blocks": [
   {
    "i": 0,
    "id": "class",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "ctor",
    "t": 51.03
   },
   {
    "i": 2,
    "id": "inh",
    "t": 103.86
   },
   {
    "i": 3,
    "id": "poly",
    "t": 154.85
   },
   {
    "i": 4,
    "id": "tmpl",
    "t": 221.12
   },
   {
    "i": 5,
    "id": "io",
    "t": 271.11
   }
  ]
 },
 "6": {
  "src": "audio/prog-l06.ogg",
  "dur": 325.15,
  "blocks": [
   {
    "i": 0,
    "id": "qb-basics",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "qb-types",
    "t": 58.27
   },
   {
    "i": 2,
    "id": "qb-ops",
    "t": 114.38
   },
   {
    "i": 3,
    "id": "qb-io",
    "t": 172.73
   },
   {
    "i": 4,
    "id": "qb-tf",
    "t": 222.4
   },
   {
    "i": 5,
    "id": "qb-prog",
    "t": 274.23
   }
  ]
 }
};
  var S = window.STUDY || { subjects: [] };
  var subj = null;
  S.subjects.forEach(function (s) { if (s.id === 'prog') subj = s; });
  if (!subj || !subj.lectures) return;
  subj.lectures.forEach(function (L) { if (M[L.n]) L.audio = M[L.n]; });
})();
