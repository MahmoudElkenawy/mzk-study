/* data/ml-audio.js — خرائط الصوت: ملف لكل محاضرة + إزاحة كل قسم بالثانية */
(function () {
  var M = {
 "1": {
  "src": "audio/ml-l01.ogg",
  "dur": 172.08,
  "blocks": [
   {
    "i": 0,
    "id": "def",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "vs",
    "t": 34.12
   },
   {
    "i": 2,
    "id": "data",
    "t": 70.2
   },
   {
    "i": 3,
    "id": "when",
    "t": 107.64
   },
   {
    "i": 4,
    "id": "where",
    "t": 140.84
   }
  ]
 },
 "2": {
  "src": "audio/ml-l02.ogg",
  "dur": 190.0,
  "blocks": [
   {
    "i": 0,
    "id": "sup",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "unsup",
    "t": 39.92
   },
   {
    "i": 2,
    "id": "reinf",
    "t": 74.24
   },
   {
    "i": 3,
    "id": "cmp",
    "t": 113.4
   },
   {
    "i": 4,
    "id": "choose",
    "t": 154.16
   }
  ]
 },
 "3": {
  "src": "audio/ml-l03.ogg",
  "dur": 176.76,
  "blocks": [
   {
    "i": 0,
    "id": "cls",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "reg",
    "t": 34.4
   },
   {
    "i": 2,
    "id": "feat",
    "t": 66.96
   },
   {
    "i": 3,
    "id": "err",
    "t": 101.6
   },
   {
    "i": 4,
    "id": "pick",
    "t": 139.32
   }
  ]
 },
 "4": {
  "src": "audio/ml-l04.ogg",
  "dur": 184.72,
  "blocks": [
   {
    "i": 0,
    "id": "s1",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "s2",
    "t": 36.68
   },
   {
    "i": 2,
    "id": "s3",
    "t": 73.2
   },
   {
    "i": 3,
    "id": "s4",
    "t": 109.2
   },
   {
    "i": 4,
    "id": "s5",
    "t": 148.44
   }
  ]
 },
 "5": {
  "src": "audio/ml-l05.ogg",
  "dur": 162.52,
  "blocks": [
   {
    "i": 0,
    "id": "split",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "model",
    "t": 34.12
   },
   {
    "i": 2,
    "id": "fit",
    "t": 63.72
   },
   {
    "i": 3,
    "id": "pred",
    "t": 97.96
   },
   {
    "i": 4,
    "id": "acc",
    "t": 127.04
   }
  ]
 },
 "6": {
  "src": "audio/ml-l06.ogg",
  "dur": 162.16,
  "blocks": [
   {
    "i": 0,
    "id": "why",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "over",
    "t": 33.88
   },
   {
    "i": 2,
    "id": "leak",
    "t": 69.72
   },
   {
    "i": 3,
    "id": "better",
    "t": 103.64
   },
   {
    "i": 4,
    "id": "limit",
    "t": 134.96
   }
  ]
 },
 "7": {
  "src": "audio/ml-l07.ogg",
  "dur": 175.64,
  "blocks": [
   {
    "i": 0,
    "id": "case",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "code",
    "t": 33.2
   },
   {
    "i": 2,
    "id": "read",
    "t": 77.08
   },
   {
    "i": 3,
    "id": "write",
    "t": 110.92
   },
   {
    "i": 4,
    "id": "next",
    "t": 147.04
   }
  ]
 }
};
  var S = window.STUDY || { subjects: [] };
  var subj = null;
  S.subjects.forEach(function (s) { if (s.id === 'ml') subj = s; });
  if (!subj || !subj.lectures) return;
  subj.lectures.forEach(function (L) { if (M[L.n]) L.audio = M[L.n]; });
})();
