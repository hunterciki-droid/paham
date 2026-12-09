// Paham — logika remediasi 2 langkah + soal perbaikan.
// Data remediasi berasal dari data/misconceptions.json.
(function (root) {
  'use strict';

  function getRemediation(misconceptionId, misconceptionsById) {
    if (!misconceptionId || !misconceptionsById) return null;
    var m = misconceptionsById[misconceptionId];
    if (!m || !m.remediation) return null;
    return {
      id: m.id,
      name: m.name,
      definition: m.definition,
      step1: m.remediation.step1_conflict,
      step2: m.remediation.step2_repair,
      checkQuestions: m.remediation.checkQuestions || []
    };
  }

  // checkAnswers: array boolean (apakah tiap soal perbaikan dijawab benar)
  function checkPassed(checkAnswers) {
    if (!checkAnswers || checkAnswers.length === 0) return false;
    return checkAnswers.every(function (v) { return v === true; });
  }

  var api = { getRemediation: getRemediation, checkPassed: checkPassed };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PahamRemediation = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
