// Paham — mesin diagnosis miskonsepsi (aturan, bukan AI).
// Aturan skoring (dari desain Kiro): jawaban salah -> miskonsepsi +1;
// alasan yang konsisten dengan miskonsepsi itu +1;
// keyakinan: Yakin +1, Ragu 0, Tebak -1.
// Diagnosis utama = miskonsepsi skor tertinggi. Skor < 2 = belum terdiagnosis.
// Ambang: >= 4 kuat, 2-3 sedang, < 2 belum terdiagnosis.
(function (root) {
  'use strict';

  var CONFIDENCE_WEIGHT = { yakin: 1, ragu: 0, tebak: -1 };
  var MISCONCEPTION_IDS = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'];

  // answer: { itemId, option (id opsi), reason (teks alasan), confidence }
  // item: soal dari desimal.json (punya options[] dengan .misconception)
  function matchMisconception(answer, item) {
    if (!answer || !item) return null;
    var opt = null;
    for (var i = 0; i < item.options.length; i++) {
      if (item.options[i].id === answer.option) { opt = item.options[i]; break; }
    }
    if (!opt || opt.correct) return null;
    return opt.misconception || null;
  }

  function reasonMisconception(answer, item) {
    if (!answer || !item || !answer.reason) return null;
    for (var i = 0; i < (item.reasonOptions || []).length; i++) {
      if (item.reasonOptions[i].text === answer.reason) {
        return item.reasonOptions[i].misconception || null;
      }
    }
    return null;
  }

  // answers: array jawaban; itemsById: { D1: item, ... }
  function calculateScore(answers, itemsById) {
    var scores = {};
    MISCONCEPTION_IDS.forEach(function (id) { scores[id] = 0; });
    var evidence = [];
    (answers || []).forEach(function (answer) {
      var item = itemsById[answer.itemId];
      if (!item) return;
      var m = matchMisconception(answer, item);
      if (!m) return;
      var w = 1;
      var r = reasonMisconception(answer, item);
      if (r === m) w += 1;
      w += (CONFIDENCE_WEIGHT[answer.confidence] || 0);
      scores[m] += w;
      evidence.push({
        itemId: answer.itemId,
        option: answer.option,
        misconception: m,
        weight: w,
        reasonMatch: r === m,
        confidence: answer.confidence || 'ragu'
      });
    });
    return { scores: scores, evidence: evidence };
  }

  function diagnose(answers, itemsById) {
    var result = calculateScore(answers, itemsById);
    var scores = result.scores;
    var best = null;
    var bestScore = 0;
    MISCONCEPTION_IDS.forEach(function (id) {
      if (scores[id] > bestScore) { bestScore = scores[id]; best = id; }
    });
    var level = bestScore >= 4 ? 'kuat' : (bestScore >= 2 ? 'sedang' : 'belum-terdiagnosis');
    return {
      primary: bestScore >= 2 ? best : null,
      score: bestScore,
      level: level,
      confidence: level === 'kuat' ? 'tinggi' : (level === 'sedang' ? 'sedang' : 'rendah'),
      scores: scores,
      evidence: result.evidence
    };
  }

  var api = {
    diagnose: diagnose,
    matchMisconception: matchMisconception,
    calculateScore: calculateScore,
    MISCONCEPTION_IDS: MISCONCEPTION_IDS,
    CONFIDENCE_WEIGHT: CONFIDENCE_WEIGHT
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PahamEngine = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
