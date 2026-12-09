// Paham — ringkasan kelas untuk guru: agregasi sesi + ekspor PDF/print.
(function (root) {
  'use strict';

  // sessions: array sesi siswa { name, classCode, diagnosis: {primary, score, level}, checkPassed, ... }
  function aggregateResults(sessions) {
    var perStudent = (sessions || []).map(function (s) {
      return {
        name: s.name || '(tanpa nama)',
        classCode: s.classCode || '-',
        diagnosis: s.diagnosis && s.diagnosis.primary ? s.diagnosis.primary : '-',
        level: s.diagnosis ? s.diagnosis.level : 'belum-terdiagnosis',
        score: s.diagnosis ? s.diagnosis.score : 0,
        checkPassed: !!s.checkPassed,
        timestamp: s.timestamp || ''
      };
    });
    var counts = {};
    perStudent.forEach(function (s) {
      if (s.diagnosis !== '-') counts[s.diagnosis] = (counts[s.diagnosis] || 0) + 1;
    });
    var perMisconception = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })
      .map(function (id) { return { id: id, count: counts[id] }; });
    var diagnosed = perStudent.filter(function (s) { return s.diagnosis !== '-'; }).length;
    var resolved = perStudent.filter(function (s) { return s.checkPassed; }).length;
    return {
      perStudent: perStudent,
      perMisconception: perMisconception,
      total: perStudent.length,
      diagnosed: diagnosed,
      resolved: resolved,
      mostCommon: perMisconception.length ? perMisconception[0].id : null
    };
  }

  function exportPDF() { window.print(); }

  var api = { aggregateResults: aggregateResults, exportPDF: exportPDF };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PahamTeacher = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
