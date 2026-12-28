/* data/eng-audio.js — خرائط الصوت: ملف لكل محاضرة + إزاحة كل قسم بالثانية */
(function () {
  var M = {
 "1": {
  "src": "audio/eng-l01.ogg",
  "dur": 275.03,
  "blocks": [
   {
    "i": 0,
    "id": "why",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "sixp",
    "t": 52.59
   },
   {
    "i": 2,
    "id": "struct",
    "t": 116.14
   },
   {
    "i": 3,
    "id": "notes",
    "t": 162.09
   },
   {
    "i": 4,
    "id": "dos",
    "t": 196.72
   },
   {
    "i": 5,
    "id": "audience",
    "t": 236.03
   }
  ]
 },
 "2": {
  "src": "audio/eng-l02.ogg",
  "dur": 212.35,
  "blocks": [
   {
    "i": 0,
    "id": "open",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "move",
    "t": 39.03
   },
   {
    "i": 2,
    "id": "visuals",
    "t": 74.34
   },
   {
    "i": 3,
    "id": "close",
    "t": 112.85
   },
   {
    "i": 4,
    "id": "body",
    "t": 146.88
   },
   {
    "i": 5,
    "id": "time",
    "t": 180.15
   }
  ]
 },
 "3": {
  "src": "audio/eng-l03.ogg",
  "dur": 231.59,
  "blocks": [
   {
    "i": 0,
    "id": "types",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "star",
    "t": 39.47
   },
   {
    "i": 2,
    "id": "tell",
    "t": 86.74
   },
   {
    "i": 3,
    "id": "brain",
    "t": 125.69
   },
   {
    "i": 4,
    "id": "ask",
    "t": 165.4
   },
   {
    "i": 5,
    "id": "follow",
    "t": 199.47
   }
  ]
 },
 "4": {
  "src": "audio/eng-l04.ogg",
  "dur": 238.99,
  "blocks": [
   {
    "i": 0,
    "id": "stages",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "lang",
    "t": 41.27
   },
   {
    "i": 2,
    "id": "interest",
    "t": 79.5
   },
   {
    "i": 3,
    "id": "conflict",
    "t": 121.65
   },
   {
    "i": 4,
    "id": "nclose",
    "t": 158.28
   },
   {
    "i": 5,
    "id": "ethics",
    "t": 200.67
   }
  ]
 },
 "5": {
  "src": "audio/eng-l05.ogg",
  "dur": 237.87,
  "blocks": [
   {
    "i": 0,
    "id": "roles",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "agenda",
    "t": 43.47
   },
   {
    "i": 2,
    "id": "speak",
    "t": 81.26
   },
   {
    "i": 3,
    "id": "manage",
    "t": 122.85
   },
   {
    "i": 4,
    "id": "minutes",
    "t": 162.04
   },
   {
    "i": 5,
    "id": "actions",
    "t": 200.75
   }
  ]
 },
 "6": {
  "src": "audio/eng-l06.ogg",
  "dur": 245.11,
  "blocks": [
   {
    "i": 0,
    "id": "style",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "email",
    "t": 44.03
   },
   {
    "i": 2,
    "id": "report",
    "t": 89.82
   },
   {
    "i": 3,
    "id": "results",
    "t": 139.81
   },
   {
    "i": 4,
    "id": "cite",
    "t": 175.52
   },
   {
    "i": 5,
    "id": "edit",
    "t": 211.43
   }
  ]
 },
 "7": {
  "src": "audio/eng-l07.ogg",
  "dur": 255.07,
  "blocks": [
   {
    "i": 0,
    "id": "hw",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "sw",
    "t": 45.23
   },
   {
    "i": 2,
    "id": "net",
    "t": 89.9
   },
   {
    "i": 3,
    "id": "data",
    "t": 131.21
   },
   {
    "i": 4,
    "id": "sec",
    "t": 168.68
   },
   {
    "i": 5,
    "id": "study",
    "t": 215.35
   }
  ]
 }
};
  var S = window.STUDY || { subjects: [] };
  var subj = null;
  S.subjects.forEach(function (s) { if (s.id === 'eng') subj = s; });
  if (!subj || !subj.lectures) return;
  subj.lectures.forEach(function (L) { if (M[L.n]) L.audio = M[L.n]; });
})();
