// Uji mesin diagnosis Paham — 10 pola jawaban (Fase 1 desain Kiro).
// Jalankan: node tests/engine.test.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const engine = require('../js/engine.js');
const remediation = require('../js/remediation.js');
const teacher = require('../js/teacher.js');

const root = path.dirname(fileURLToPath(import.meta.url)) + '/..';
const desimal = JSON.parse(readFileSync(path.join(root, 'data/desimal.json'), 'utf8'));
const misc = JSON.parse(readFileSync(path.join(root, 'data/misconceptions.json'), 'utf8'));
const itemsById = {};
desimal.items.forEach((it) => { itemsById[it.id] = it; });
const miscById = {};
misc.misconceptions.forEach((m) => { miscById[m.id] = m; });

function reason(itemId, idx) {
  return itemsById[itemId].reasonOptions[idx].text;
}

let pass = 0;
let fail = 0;
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) { pass++; console.log('PASS  ' + name); }
  else { fail++; console.log('FAIL  ' + name + ' — dapat ' + JSON.stringify(actual) + ', harap ' + JSON.stringify(expected)); }
}

// Pola 1: M1 kuat — D1-B + alasan M1 + yakin (3), D2-B + alasan M1 + yakin (3) = 6
let d = engine.diagnose([
  { itemId: 'D1', option: 'B', reason: reason('D1', 0), confidence: 'yakin' },
  { itemId: 'D2', option: 'B', reason: reason('D2', 0), confidence: 'yakin' },
  { itemId: 'D3', option: 'A', reason: reason('D3', 1), confidence: 'yakin' },
  { itemId: 'D4', option: 'A', reason: reason('D4', 0), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 1 M1 kuat', [d.primary, d.level, d.score], ['M1', 'kuat', 6]);

// Pola 2: M2 sedang — D3-B + alasan M2 + ragu (2)
d = engine.diagnose([
  { itemId: 'D1', option: 'A', reason: reason('D1', 1), confidence: 'yakin' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'B', reason: reason('D3', 0), confidence: 'ragu' },
  { itemId: 'D4', option: 'A', reason: reason('D4', 0), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 2 M2 sedang', [d.primary, d.level, d.score], ['M2', 'sedang', 2]);

// Pola 3: semua benar — belum terdiagnosis
d = engine.diagnose(desimal.items.map((it) => ({
  itemId: it.id,
  option: it.options.find((o) => o.correct).id,
  reason: it.reasonOptions.find((r) => !r.misconception && r.text !== 'Tidak tahu').text,
  confidence: 'yakin'
})), itemsById);
check('Pola 3 semua benar', [d.primary, d.level], [null, 'belum-terdiagnosis']);

// Pola 4: tebak mengurangi bobot — D1-B + alasan M1 + tebak (1+1-1=1) -> belum terdiagnosis
d = engine.diagnose([
  { itemId: 'D1', option: 'B', reason: reason('D1', 0), confidence: 'tebak' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'A', reason: reason('D3', 1), confidence: 'yakin' },
  { itemId: 'D4', option: 'A', reason: reason('D4', 0), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 4 tebak M1 skor 1', [d.primary, d.score], [null, 1]);

// Pola 5: M3 kuat — D3-C + alasan M3 + yakin (3), D4-B + alasan M3 + yakin (3) = 6
d = engine.diagnose([
  { itemId: 'D1', option: 'A', reason: reason('D1', 1), confidence: 'yakin' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'C', reason: reason('D3', 2), confidence: 'yakin' },
  { itemId: 'D4', option: 'B', reason: reason('D4', 1), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 5 M3 kuat', [d.primary, d.level, d.score], ['M3', 'kuat', 6]);

// Pola 6: M6 — D6-B + alasan M6 + yakin (3) = sedang
d = engine.diagnose([
  { itemId: 'D1', option: 'A', reason: reason('D1', 1), confidence: 'yakin' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'A', reason: reason('D3', 1), confidence: 'yakin' },
  { itemId: 'D4', option: 'A', reason: reason('D4', 0), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'B', reason: reason('D6', 0), confidence: 'yakin' }
], itemsById);
check('Pola 6 M6 sedang', [d.primary, d.level, d.score], ['M6', 'sedang', 3]);

// Pola 7: alasan tidak konsisten — D1-B + alasan benar + yakin (1+0+1=2) = sedang
d = engine.diagnose([
  { itemId: 'D1', option: 'B', reason: reason('D1', 1), confidence: 'yakin' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'A', reason: reason('D3', 1), confidence: 'yakin' },
  { itemId: 'D4', option: 'A', reason: reason('D4', 0), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 7 alasan tak konsisten', [d.primary, d.level, d.score], ['M1', 'sedang', 2]);

// Pola 8: M5 — D1-C + alasan M5 + yakin (3) = sedang
d = engine.diagnose([
  { itemId: 'D1', option: 'C', reason: reason('D1', 2), confidence: 'yakin' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'A', reason: reason('D3', 1), confidence: 'yakin' },
  { itemId: 'D4', option: 'A', reason: reason('D4', 0), confidence: 'yakin' },
  { itemId: 'D5', option: 'A', reason: reason('D5', 0), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 8 M5 sedang', [d.primary, d.level, d.score], ['M5', 'sedang', 3]);

// Pola 9: M4 — D5-B + alasan M4 + yakin (3), D4-D + alasan M4 + yakin (3) = 6 kuat
d = engine.diagnose([
  { itemId: 'D1', option: 'A', reason: reason('D1', 1), confidence: 'yakin' },
  { itemId: 'D2', option: 'A', reason: reason('D2', 1), confidence: 'yakin' },
  { itemId: 'D3', option: 'A', reason: reason('D3', 1), confidence: 'yakin' },
  { itemId: 'D4', option: 'D', reason: reason('D4', 2), confidence: 'yakin' },
  { itemId: 'D5', option: 'B', reason: reason('D5', 1), confidence: 'yakin' },
  { itemId: 'D6', option: 'A', reason: reason('D6', 1), confidence: 'yakin' }
], itemsById);
check('Pola 9 M4 kuat', [d.primary, d.level, d.score], ['M4', 'kuat', 6]);

// Pola 10: demo Budi (dari js/demo.js) -> M1 kuat skor 6
const demo = require('../js/demo.js');
d = engine.diagnose(demo.DEMO_ANSWERS, itemsById);
check('Pola 10 demo Budi M1 kuat', [d.primary, d.level, d.score], ['M1', 'kuat', 6]);

// Remediasi + guru (sanity)
const r = remediation.getRemediation('M1', miscById);
check('Remediasi M1 ada 2 soal perbaikan', r.checkQuestions.length, 2);
check('checkPassed semua benar', remediation.checkPassed([true, true]), true);
check('checkPassed ada yang salah', remediation.checkPassed([true, false]), false);
const agg = teacher.aggregateResults([
  { name: 'Budi', classCode: '5A', diagnosis: { primary: 'M1', score: 6, level: 'kuat' }, checkPassed: true },
  { name: 'Ani', classCode: '5A', diagnosis: { primary: 'M1', score: 3, level: 'sedang' }, checkPassed: false }
]);
check('Agregasi guru', [agg.total, agg.diagnosed, agg.resolved, agg.mostCommon], [2, 2, 1, 'M1']);

console.log('\n' + pass + ' lolos, ' + fail + ' gagal');
process.exit(fail ? 1 : 0);
