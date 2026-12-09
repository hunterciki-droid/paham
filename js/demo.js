// Paham — data demo untuk juri: satu klik, tanpa memasukkan data.
// Siswa contoh "Budi" dengan miskonsepsi M1 (bilangan lebih panjang = lebih besar).
(function (root) {
  'use strict';

  var DEMO_STUDENT = { name: 'Budi', classCode: '5A-2026' };

  // Pola jawaban demo: D1-B (M1, alasan M1, Yakin), D2-B (M1, alasan M1, Yakin),
  // D3-A benar, D4-A benar, D5-A benar, D6-A benar.
  // Skor M1: D1 = 1 + 1 (alasan cocok) + 1 (yakin) = 3; D2 = 3; total 6 -> kuat.
  var DEMO_ANSWERS = [
    { itemId: 'D1', option: 'B', reason: 'Karena 35 lebih besar dari 4', confidence: 'yakin' },
    { itemId: 'D2', option: 'B', reason: 'Karena bilangan yang digitnya lebih banyak pasti lebih besar', confidence: 'yakin' },
    { itemId: 'D3', option: 'A', reason: 'Karena 0,4 = 0,40, lalu 40 + 35 = 75, jadi 0,75', confidence: 'yakin' },
    { itemId: 'D4', option: 'A', reason: 'Karena nol di belakang tidak mengubah nilai', confidence: 'yakin' },
    { itemId: 'D5', option: 'A', reason: 'Karena angka 35 ada di tempat perseratusan', confidence: 'yakin' },
    { itemId: 'D6', option: 'A', reason: 'Karena 5 × 4 = 20, lalu letakkan koma hingga dua angka di belakang koma', confidence: 'yakin' }
  ];

  var api = { DEMO_STUDENT: DEMO_STUDENT, DEMO_ANSWERS: DEMO_ANSWERS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PahamDemo = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
