// Paham — router layar, state global, inisialisasi.
(function () {
  'use strict';

  var state = {
    content: null,
    screen: 'home',
    student: { name: '', classCode: '' },
    answers: [],
    qIndex: 0,
    diagnosis: null,
    remediation: null,
    checkIndex: 0,
    checkAnswers: [],
    demoMode: false,
    aiRemediationText: null
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function show(screen) {
    state.screen = screen;
    document.querySelectorAll('.screen').forEach(function (el) {
      el.classList.toggle('active', el.id === 'screen-' + screen);
    });
    window.scrollTo(0, 0);
  }

  function levelLabel(level) {
    return level === 'kuat' ? 'Kuat' : level === 'sedang' ? 'Sedang' : 'Belum terdiagnosis';
  }

  // ---------- Home ----------
  function renderHome() {
    $('offline-badge').textContent = PahamAI.hasKey()
      ? 'AI aktif (Gemini)'
      : 'Mode offline — semua fitur jalan tanpa internet';
  }

  // ---------- Tes ----------
  function startTest(demo) {
    state.demoMode = !!demo;
    state.answers = [];
    state.qIndex = 0;
    state.diagnosis = null;
    state.remediation = null;
    state.checkAnswers = [];
    state.aiRemediationText = null;
    if (demo) {
      state.student = { name: PahamDemo.DEMO_STUDENT.name, classCode: PahamDemo.DEMO_STUDENT.classCode };
      state.answers = PahamDemo.DEMO_ANSWERS.slice();
      finishTest();
    } else {
      show('identity');
    }
  }

  function beginTest() {
    state.student = {
      name: ($('input-name').value || '').trim(),
      classCode: ($('input-class').value || '').trim()
    };
    state.answers = [];
    state.qIndex = 0;
    renderQuestion();
    show('test');
  }

  function renderQuestion() {
    var item = state.content.items[state.qIndex];
    $('test-progress').textContent = 'Soal ' + (state.qIndex + 1) + ' dari ' + state.content.items.length;
    $('test-stem').textContent = item.stem;
    $('test-options').innerHTML = item.options.map(function (o) {
      return '<label class="choice"><input type="radio" name="opt" value="' + o.id + '"> <span>' + esc(o.text) + '</span></label>';
    }).join('');
    $('test-reasons').innerHTML = item.reasonOptions.map(function (r) {
      return '<label class="choice"><input type="radio" name="reason" value="' + esc(r.text) + '"> <span>' + esc(r.text) + '</span></label>';
    }).join('');
    $('test-confidence').innerHTML = ['yakin', 'ragu', 'tebak'].map(function (c) {
      return '<label class="choice"><input type="radio" name="conf" value="' + c + '"> <span>' + c.charAt(0).toUpperCase() + c.slice(1) + '</span></label>';
    }).join('');
    $('test-next').textContent = state.qIndex === state.content.items.length - 1 ? 'Lihat Hasil' : 'Soal Berikutnya';
    $('ai-simplify-box').innerHTML = '';
  }

  function checkedValue(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }

  function nextQuestion() {
    var item = state.content.items[state.qIndex];
    var opt = checkedValue('opt');
    var reason = checkedValue('reason');
    var conf = checkedValue('conf');
    if (!opt || !reason || !conf) {
      $('test-error').textContent = 'Pilih jawaban, alasan, dan tingkat keyakinan dulu ya.';
      return;
    }
    $('test-error').textContent = '';
    state.answers.push({ itemId: item.id, option: opt, reason: reason, confidence: conf });
    state.qIndex++;
    if (state.qIndex >= state.content.items.length) finishTest();
    else renderQuestion();
  }

  function finishTest() {
    state.diagnosis = PahamEngine.diagnose(state.answers, state.content.itemsById);
    renderResult();
    show('result');
  }

  // ---------- Hasil ----------
  function renderResult() {
    var d = state.diagnosis;
    var box = $('result-box');
    if (!d.primary) {
      box.innerHTML = '<h2>Belum terdiagnosis</h2>' +
        '<p>Jawabanmu belum menunjukkan satu miskonsepsi yang jelas. Itu kabar baik — kemungkinan besar pemahaman dasarmu sudah kuat, atau kamu butuh soal tambahan.</p>' +
        '<p class="muted">Skor tertinggi: ' + d.score + ' (perlu minimal 2 untuk diagnosis).</p>';
      $('btn-to-remediation').style.display = 'none';
    } else {
      var m = state.content.misconceptionsById[d.primary];
      var confClass = d.level === 'kuat' ? 'strong' : 'medium';
      box.innerHTML = '<h2>Diagnosis: ' + esc(m.name) + '</h2>' +
        '<p class="diag-level ' + confClass + '">Tingkat: ' + levelLabel(d.level) + ' (skor ' + d.score + ')</p>' +
        '<p>' + esc(m.definition) + '</p>' +
        '<h3>Bukti jawabanmu</h3><ul>' +
        d.evidence.filter(function (e) { return e.misconception === d.primary; }).map(function (e) {
          return '<li>Soal ' + e.itemId + ' — jawaban ' + e.option + ' (' + e.confidence + ', bobot +' + e.weight + ')</li>';
        }).join('') + '</ul>' +
        '<h3>Semua skor</h3><ul>' +
        Object.keys(d.scores).map(function (id) {
          return '<li>' + id + ' (' + esc(state.content.misconceptionsById[id].name) + '): ' + d.scores[id] + '</li>';
        }).join('') + '</ul>';
      $('btn-to-remediation').style.display = '';
    }
    $('result-student').textContent = (state.student.name || 'Siswa') +
      (state.student.classCode ? ' — Kelas ' + state.student.classCode : '');
  }

  // ---------- Remediasi ----------
  function startRemediation() {
    var d = state.diagnosis;
    if (!d || !d.primary) return;
    state.remediation = PahamRemediation.getRemediation(d.primary, state.content.misconceptionsById);
    state.checkIndex = 0;
    state.checkAnswers = [];
    state.aiRemediationText = null;
    renderRemediationStep();
    show('remediation');
  }

  function renderRemediationStep() {
    var r = state.remediation;
    $('rem-title').textContent = 'Perbaikan: ' + r.name;
    $('rem-step1').textContent = r.step1;
    $('rem-step2').textContent = r.step2;
    $('rem-ai-box').innerHTML = '';
    $('rem-ai-btn').style.display = PahamAI.hasKey() ? '' : 'none';
    renderCheckQuestion();
  }

  function renderCheckQuestion() {
    var r = state.remediation;
    var q = r.checkQuestions[state.checkIndex];
    var box = $('rem-check');
    if (!q) {
      var passed = PahamRemediation.checkPassed(state.checkAnswers);
      box.innerHTML = passed
        ? '<h3>Teratasi!</h3><p>Kamu menjawab semua soal perbaikan dengan benar. Miskonsepsi ini sudah teratasi — bagus sekali!</p>'
        : '<h3>Belum teratasi</h3><p>Ada soal perbaikan yang belum benar. Coba baca lagi langkah perbaikannya, lalu ulangi dari awal.</p>';
      $('btn-rem-done').style.display = '';
      $('btn-check-next').style.display = 'none';
      return;
    }
    $('btn-rem-done').style.display = 'none';
    $('btn-check-next').style.display = '';
    box.innerHTML = '<p><strong>Soal perbaikan ' + (state.checkIndex + 1) + ' dari ' + r.checkQuestions.length + ':</strong> ' + esc(q.stem) + '</p>' +
      q.options.map(function (o, i) {
        return '<label class="choice"><input type="radio" name="checkopt" value="' + i + '"> <span>' + esc(o.text) + '</span></label>';
      }).join('') +
      '<p id="check-error" class="error"></p>';
  }

  function nextCheck() {
    var r = state.remediation;
    var q = r.checkQuestions[state.checkIndex];
    var val = checkedValue('checkopt');
    if (val === null) {
      var err = $('check-error');
      if (err) err.textContent = 'Pilih satu jawaban dulu.';
      return;
    }
    state.checkAnswers.push(q.options[parseInt(val, 10)].correct === true);
    state.checkIndex++;
    renderCheckQuestion();
  }

  function finishRemediation() {
    var passed = PahamRemediation.checkPassed(state.checkAnswers);
    var session = {
      studentId: 'S' + Date.now().toString(36),
      name: state.student.name,
      classCode: state.student.classCode,
      answers: state.answers,
      diagnosis: state.diagnosis,
      remediationDone: true,
      checkPassed: passed,
      timestamp: new Date().toISOString()
    };
    PahamData.saveSession(session);
    $('summary-box').innerHTML =
      '<h2>Ringkasan</h2>' +
      '<p><strong>' + esc(state.student.name || 'Siswa') + '</strong>' +
      (state.student.classCode ? ' — Kelas ' + esc(state.student.classCode) : '') + '</p>' +
      '<p>Diagnosis: <strong>' + (state.diagnosis.primary
        ? esc(state.content.misconceptionsById[state.diagnosis.primary].name) + ' (' + levelLabel(state.diagnosis.level) + ')'
        : 'Belum terdiagnosis') + '</strong></p>' +
      '<p>Soal perbaikan: <strong>' + (passed ? 'LOLOS — miskonsepsi teratasi' : 'Belum lolos — coba lagi') + '</strong></p>' +
      '<p class="muted">Hasil tersimpan di perangkat ini dan bisa dilihat guru di tab Guru.</p>';
    show('summary');
  }

  // ---------- Guru ----------
  function renderTeacher() {
    var sessions = PahamData.loadSessions();
    var agg = PahamTeacher.aggregateResults(sessions);
    var html = '<p>Total sesi: <strong>' + agg.total + '</strong> — Terdiagnosis: <strong>' + agg.diagnosed +
      '</strong> — Teratasi: <strong>' + agg.resolved + '</strong></p>';
    if (agg.mostCommon) {
      html += '<p>Miskonsepsi paling umum: <strong>' + agg.mostCommon + ' — ' +
        esc(state.content.misconceptionsById[agg.mostCommon].name) + '</strong> (' +
        agg.perMisconception[0].count + ' siswa)</p>';
    }
    if (agg.perStudent.length === 0) {
      html += '<p class="muted">Belum ada sesi tersimpan di perangkat ini. Minta siswa mengerjakan tes dulu, atau klik "Coba demo" lalu selesaikan remediasi.</p>';
    } else {
      html += '<table class="report"><thead><tr><th>Nama</th><th>Kelas</th><th>Diagnosis</th><th>Tingkat</th><th>Teratasi</th></tr></thead><tbody>' +
        agg.perStudent.map(function (s) {
          return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.classCode) + '</td><td>' +
            (s.diagnosis === '-' ? '-' : esc(s.diagnosis) + ' — ' + esc(state.content.misconceptionsById[s.diagnosis].name)) +
            '</td><td>' + levelLabel(s.level) + '</td><td>' + (s.checkPassed ? 'Ya' : 'Belum') + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    $('teacher-box').innerHTML = html;
  }

  // ---------- Cara kerja ----------
  function renderHow() {
    $('how-box').innerHTML =
      '<h3>Tiga lapis jawaban</h3><p>Setiap soal meminta tiga hal: <strong>jawaban</strong>, <strong>alasan</strong>, dan <strong>keyakinan</strong> (Yakin / Ragu / Tebak). Kombinasi ketiganya membedakan tebak-tebakan, keraguan, dan miskonsepsi yang diyakini kuat.</p>' +
      '<h3>Aturan skoring</h3><p>Jawaban salah yang cocok dengan satu miskonsepsi: +1. Alasan yang konsisten dengan miskonsepsi itu: +1. Keyakinan Yakin: +1, Ragu: 0, Tebak: −1. Skor tertinggi jadi diagnosis utama. Skor ≥ 4 = kuat, 2–3 = sedang, di bawah 2 = belum terdiagnosis.</p>' +
      '<h3>Katalog miskonsepsi (desimal)</h3><ul>' +
      state.content.misconceptions.map(function (m) {
        return '<li><strong>' + m.id + ' — ' + esc(m.name) + ':</strong> ' + esc(m.definition) + '</li>';
      }).join('') + '</ul>' +
      '<p class="muted">Semua aturan di atas berjalan 100% offline di perangkatmu. AI hanya dipakai untuk memperhalus bahasa penjelasan — tidak pernah menilai sendirian.</p>';
  }

  // ---------- Pengaturan ----------
  function renderSettings() {
    $('input-gemini-key').value = PahamAI.getKey();
    $('settings-note').textContent = PahamAI.hasKey()
      ? 'API key tersimpan di perangkat ini. AI aktif untuk menyederhanakan soal dan menulis ulang penjelasan.'
      : 'Tanpa API key, aplikasi tetap jalan penuh dengan mode offline. Key hanya tersimpan di perangkat ini.';
  }

  // ---------- AI ----------
  function simplifyCurrentQuestion() {
    var item = state.content.items[state.qIndex];
    $('ai-simplify-box').innerHTML = '<p class="muted">Meminta versi sederhana dari AI…</p>';
    PahamAI.simplifyQuestion(item).then(function (text) {
      $('ai-simplify-box').innerHTML = text
        ? '<p><strong>Versi sederhana (AI):</strong> ' + esc(text) + '</p>'
        : '<p class="muted">AI tidak menjawab — memakai soal asli (mode offline).</p>';
    });
  }

  function rewriteRemediationAI() {
    var r = state.remediation;
    if (!r) return;
    $('rem-ai-box').innerHTML = '<p class="muted">AI menulis ulang penjelasan…</p>';
    PahamAI.rewriteRemediation(r, 'kelas 5 SD').then(function (text) {
      $('rem-ai-box').innerHTML = text
        ? '<p><strong>Versi AI:</strong> ' + esc(text) + '</p>'
        : '<p class="muted">AI tidak menjawab — memakai penjelasan bawaan (mode offline).</p>';
    });
  }

  // ---------- Init ----------
  function bind() {
    $('btn-start').addEventListener('click', function () { startTest(false); });
    $('btn-demo').addEventListener('click', function () { startTest(true); });
    $('btn-teacher').addEventListener('click', function () { renderTeacher(); show('teacher'); });
    $('btn-how').addEventListener('click', function () { renderHow(); show('how'); });
    $('btn-settings').addEventListener('click', function () { renderSettings(); show('settings'); });
    document.querySelectorAll('[data-home]').forEach(function (el) {
      el.addEventListener('click', function () { renderHome(); show('home'); });
    });
    $('btn-begin-test').addEventListener('click', beginTest);
    $('test-next').addEventListener('click', nextQuestion);
    $('btn-ai-simplify').addEventListener('click', simplifyCurrentQuestion);
    $('btn-to-remediation').addEventListener('click', startRemediation);
    $('btn-result-home').addEventListener('click', function () { renderHome(); show('home'); });
    $('rem-ai-btn').addEventListener('click', rewriteRemediationAI);
    $('btn-check-next').addEventListener('click', nextCheck);
    $('btn-rem-done').addEventListener('click', finishRemediation);
    $('btn-summary-home').addEventListener('click', function () { renderHome(); show('home'); });
    $('btn-print').addEventListener('click', function () { PahamTeacher.exportPDF(); });
    $('btn-clear-sessions').addEventListener('click', function () {
      if (confirm('Hapus semua sesi tersimpan di perangkat ini?')) {
        PahamData.clearSessions();
        renderTeacher();
      }
    });
    $('btn-save-key').addEventListener('click', function () {
      PahamAI.setKey(($('input-gemini-key').value || '').trim());
      renderSettings();
      renderHome();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bind();
    PahamData.loadContent().then(function (content) {
      state.content = content;
      renderHome();
      show('home');
    }).catch(function (err) {
      document.body.innerHTML = '<main class="container"><h1>Paham</h1><p class="error">Gagal memuat data soal: ' +
        esc(err.message) + '. Pastikan file data/desimal.json dan data/misconceptions.json ada.</p></main>';
    });
  });
})();
