// Paham — AI opsional (Gemini 2.5 Flash). Hanya memperhalus bahasa.
// Semua fitur inti jalan penuh tanpa AI. Key HANYA di localStorage perangkat
// pengguna, tidak pernah dikirim ke server lain, tidak pernah di-commit.
(function (root) {
  'use strict';

  var ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
  var SYSTEM_PROMPT = 'Kamu adalah guru matematika SD yang sabar. Gunakan Bahasa Indonesia sederhana. Jangan memberikan jawaban langsung. Gunakan analogi uang atau garis bilangan. Maksimal 80 kata.';
  var TIMEOUT_MS = 8000;
  var KEY_STORAGE = 'paham_gemini_key';

  function getKey() {
    try { return localStorage.getItem(KEY_STORAGE) || ''; } catch (e) { return ''; }
  }
  function setKey(k) {
    try {
      if (k) localStorage.setItem(KEY_STORAGE, k);
      else localStorage.removeItem(KEY_STORAGE);
    } catch (e) { /* abaikan */ }
  }
  function hasKey() { return !!getKey(); }

  function validResponse(text) {
    if (!text || !text.trim()) return false;
    var words = text.trim().split(/\s+/).length;
    if (words > 150) return false;
    if (/jawabannya adalah/i.test(text)) return false;
    return true;
  }

  function callGemini(prompt) {
    var key = getKey();
    if (!key) return Promise.resolve(null);
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    return fetch(ENDPOINT + '?key=' + encodeURIComponent(key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ parts: [{ text: prompt }] }]
      }),
      signal: controller.signal
    })
      .then(function (res) { clearTimeout(timer); return res.json(); })
      .then(function (data) {
        var text = '';
        try { text = data.candidates[0].content.parts.map(function (p) { return p.text; }).join(' '); } catch (e) { text = ''; }
        return validResponse(text) ? text.trim() : null;
      })
      .catch(function () { clearTimeout(timer); return null; });
  }

  function simplifyQuestion(item) {
    if (!item) return Promise.resolve(null);
    return callGemini('Sederhanakan soal ini untuk siswa kelas 5 SD tanpa mengubah makna matematikanya: ' + item.stem + ' Berikan 1 versi sederhana.');
  }

  function rewriteRemediation(remediation, studentLevel) {
    if (!remediation) return Promise.resolve(null);
    var text = 'Langkah 1: ' + remediation.step1 + ' Langkah 2: ' + remediation.step2;
    return callGemini('Tulis ulang penjelasan ini agar lebih mudah dipahami siswa kelas 5 SD' +
      (studentLevel ? ' (' + studentLevel + ')' : '') +
      ', maksimal 80 kata, tanpa memberikan jawaban soal perbaikan: ' + text);
  }

  var api = {
    callGemini: callGemini,
    simplifyQuestion: simplifyQuestion,
    rewriteRemediation: rewriteRemediation,
    getKey: getKey,
    setKey: setKey,
    hasKey: hasKey
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PahamAI = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
