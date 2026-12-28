/* data/cs-audio.js — خرائط الصوت: ملف لكل محاضرة + إزاحة كل قسم بالثانية */
(function () {
  var M = {
 "1": {
  "src": "audio/cs-l01.ogg",
  "dur": 402.1,
  "blocks": [
   {
    "i": 0,
    "id": "what",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "think",
    "t": 52.75
   },
   {
    "i": 2,
    "id": "algo",
    "t": 113.74
   },
   {
    "i": 3,
    "id": "bits",
    "t": 166.49
   },
   {
    "i": 4,
    "id": "text",
    "t": 228.32
   },
   {
    "i": 5,
    "id": "comp",
    "t": 283.51
   },
   {
    "i": 6,
    "id": "areas",
    "t": 340.94
   }
  ]
 },
 "2": {
  "src": "audio/cs-l02.ogg",
  "dur": 352.53,
  "blocks": [
   {
    "i": 0,
    "id": "system",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "cpu",
    "t": 44.79
   },
   {
    "i": 2,
    "id": "cycle",
    "t": 97.78
   },
   {
    "i": 3,
    "id": "mem",
    "t": 139.49
   },
   {
    "i": 4,
    "id": "io",
    "t": 183.36
   },
   {
    "i": 5,
    "id": "os",
    "t": 226.11
   },
   {
    "i": 6,
    "id": "files",
    "t": 271.62
   },
   {
    "i": 7,
    "id": "perf",
    "t": 311.57
   }
  ]
 },
 "3": {
  "src": "audio/cs-l03.ogg",
  "dur": 384.89,
  "blocks": [
   {
    "i": 0,
    "id": "prog",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "vars",
    "t": 50.59
   },
   {
    "i": 2,
    "id": "io2",
    "t": 102.22
   },
   {
    "i": 3,
    "id": "str",
    "t": 147.21
   },
   {
    "i": 4,
    "id": "bool2",
    "t": 195.24
   },
   {
    "i": 5,
    "id": "if",
    "t": 243.83
   },
   {
    "i": 6,
    "id": "loop",
    "t": 288.34
   },
   {
    "i": 7,
    "id": "func",
    "t": 333.21
   }
  ]
 },
 "4": {
  "src": "audio/cs-l04.ogg",
  "dur": 318.02,
  "blocks": [
   {
    "i": 0,
    "id": "algos",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "search",
    "t": 47.51
   },
   {
    "i": 2,
    "id": "sort",
    "t": 92.1
   },
   {
    "i": 3,
    "id": "struct",
    "t": 138.37
   },
   {
    "i": 4,
    "id": "test",
    "t": 185.08
   },
   {
    "i": 5,
    "id": "recur",
    "t": 235.19
   },
   {
    "i": 6,
    "id": "eff",
    "t": 278.46
   }
  ]
 },
 "5": {
  "src": "audio/cs-l05.ogg",
  "dur": 258.75,
  "blocks": [
   {
    "i": 0,
    "id": "db1",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "keys",
    "t": 50.27
   },
   {
    "i": 2,
    "id": "select",
    "t": 91.5
   },
   {
    "i": 3,
    "id": "crud",
    "t": 135.53
   },
   {
    "i": 4,
    "id": "relate",
    "t": 180.52
   },
   {
    "i": 5,
    "id": "quality",
    "t": 220.59
   }
  ]
 },
 "6": {
  "src": "audio/cs-l06.ogg",
  "dur": 282.55,
  "blocks": [
   {
    "i": 0,
    "id": "net1",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "addr",
    "t": 54.23
   },
   {
    "i": 2,
    "id": "proto",
    "t": 101.74
   },
   {
    "i": 3,
    "id": "client",
    "t": 149.33
   },
   {
    "i": 4,
    "id": "web",
    "t": 197.92
   },
   {
    "i": 5,
    "id": "netsec",
    "t": 238.87
   }
  ]
 },
 "7": {
  "src": "audio/cs-l07.ogg",
  "dur": 264.99,
  "blocks": [
   {
    "i": 0,
    "id": "sdlc",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "git",
    "t": 50.03
   },
   {
    "i": 2,
    "id": "sec1",
    "t": 91.22
   },
   {
    "i": 3,
    "id": "phish",
    "t": 134.33
   },
   {
    "i": 4,
    "id": "ai",
    "t": 184.28
   },
   {
    "i": 5,
    "id": "resp",
    "t": 225.27
   }
  ]
 }
};
  var S = window.STUDY || { subjects: [] };
  var subj = null;
  S.subjects.forEach(function (s) { if (s.id === 'cs') subj = s; });
  if (!subj || !subj.lectures) return;
  subj.lectures.forEach(function (L) { if (M[L.n]) L.audio = M[L.n]; });
})();
