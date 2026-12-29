/* data/eco-audio.js — خرائط الصوت: ملف لكل محاضرة + إزاحة كل قسم بالثانية */
(function () {
  window.ECO_AUDIO = {
 "1": {
  "src": "audio/eco-l01.ogg",
  "dur": 491.4,
  "blocks": [
   {
    "i": 0,
    "id": "eco1-def",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco1-forms",
    "t": 84.88
   },
   {
    "i": 2,
    "id": "eco1-ecosystem",
    "t": 176.12
   },
   {
    "i": 3,
    "id": "eco1-balance",
    "t": 254.56
   },
   {
    "i": 4,
    "id": "eco1-levels",
    "t": 316.16
   },
   {
    "i": 5,
    "id": "eco1-factors",
    "t": 362.56
   },
   {
    "i": 6,
    "id": "eco1-spheres",
    "t": 433.56
   }
  ]
 },
 "2": {
  "src": "audio/eco-l02.ogg",
  "dur": 327.36,
  "blocks": [
   {
    "i": 0,
    "id": "eco2-what",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco2-types",
    "t": 68.8
   },
   {
    "i": 2,
    "id": "eco2-structure",
    "t": 144.96
   },
   {
    "i": 3,
    "id": "eco2-who",
    "t": 208.92
   },
   {
    "i": 4,
    "id": "eco2-numbers",
    "t": 266.16
   }
  ]
 },
 "3": {
  "src": "audio/eco-l03.ogg",
  "dur": 513.32,
  "blocks": [
   {
    "i": 0,
    "id": "eco3-def",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco3-sources",
    "t": 71.72
   },
   {
    "i": 2,
    "id": "eco3-gases",
    "t": 130.72
   },
   {
    "i": 3,
    "id": "eco3-pm",
    "t": 205.0
   },
   {
    "i": 4,
    "id": "eco3-smog",
    "t": 261.68
   },
   {
    "i": 5,
    "id": "eco3-acid",
    "t": 333.76
   },
   {
    "i": 6,
    "id": "eco3-control",
    "t": 396.44
   },
   {
    "i": 7,
    "id": "eco3-links",
    "t": 446.56
   }
  ]
 },
 "4": {
  "src": "audio/eco-l04.ogg",
  "dur": 359.84,
  "blocks": [
   {
    "i": 0,
    "id": "eco4-src",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco4-types",
    "t": 53.16
   },
   {
    "i": 2,
    "id": "eco4-indicators",
    "t": 99.48
   },
   {
    "i": 3,
    "id": "eco4-eutro",
    "t": 171.6
   },
   {
    "i": 4,
    "id": "eco4-heavy",
    "t": 216.92
   },
   {
    "i": 5,
    "id": "eco4-disease",
    "t": 265.52
   },
   {
    "i": 6,
    "id": "eco4-oil",
    "t": 317.2
   }
  ]
 },
 "5": {
  "src": "audio/eco-l05.ogg",
  "dur": 280.52,
  "blocks": [
   {
    "i": 0,
    "id": "eco5-what",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco5-types",
    "t": 65.44
   },
   {
    "i": 2,
    "id": "eco5-pesticides",
    "t": 113.92
   },
   {
    "i": 3,
    "id": "eco5-effects",
    "t": 177.8
   },
   {
    "i": 4,
    "id": "eco5-control",
    "t": 225.72
   }
  ]
 },
 "6": {
  "src": "audio/eco-l06.ogg",
  "dur": 267.04,
  "blocks": [
   {
    "i": 0,
    "id": "eco6-noise",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco6-light",
    "t": 77.6
   },
   {
    "i": 2,
    "id": "eco6-radio",
    "t": 139.92
   },
   {
    "i": 3,
    "id": "eco6-compare",
    "t": 206.6
   }
  ]
 },
 "7": {
  "src": "audio/eco-l07.ogg",
  "dur": 443.32,
  "blocks": [
   {
    "i": 0,
    "id": "eco7-map",
    "t": 0.0
   },
   {
    "i": 1,
    "id": "eco7-q12",
    "t": 58.76
   },
   {
    "i": 2,
    "id": "eco7-q3",
    "t": 122.72
   },
   {
    "i": 3,
    "id": "eco7-q4",
    "t": 172.52
   },
   {
    "i": 4,
    "id": "eco7-q5",
    "t": 220.2
   },
   {
    "i": 5,
    "id": "eco7-q6789",
    "t": 284.4
   },
   {
    "i": 6,
    "id": "eco7-table",
    "t": 344.8
   }
  ]
 }
};
  var S = window.STUDY || { subjects: [] };
  var subj = null;
  S.subjects.forEach(function (s) { if (s.id === 'eco') subj = s; });
  if (!subj || !subj.lectures) return;
  subj.lectures.forEach(function (L) { if (window.ECO_AUDIO[L.n]) L.audio = window.ECO_AUDIO[L.n]; });
})();
