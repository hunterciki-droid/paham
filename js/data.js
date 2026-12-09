// Paham — memuat konten JSON (topik, soal, miskonsepsi) + sesi localStorage.
(function (root) {
  'use strict';

  var SESSIONS_KEY = 'paham_sessions';
  var MAX_SESSIONS = 20;

  function loadJSON(path) {
    return fetch(path).then(function (res) {
      if (!res.ok) throw new Error('Gagal memuat ' + path);
      return res.json();
    });
  }

  function loadContent() {
    return Promise.all([
      loadJSON('data/desimal.json'),
      loadJSON('data/misconceptions.json')
    ]).then(function (results) {
      var topic = results[0];
      var mData = results[1];
      var itemsById = {};
      topic.items.forEach(function (it) { itemsById[it.id] = it; });
      var misconceptionsById = {};
      mData.misconceptions.forEach(function (m) { misconceptionsById[m.id] = m; });
      return {
        topic: topic,
        items: topic.items,
        itemsById: itemsById,
        misconceptions: mData.misconceptions,
        misconceptionsById: misconceptionsById
      };
    });
  }

  function loadSessions() {
    try {
      var raw = localStorage.getItem(SESSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function saveSession(session) {
    try {
      var list = loadSessions();
      list.push(session);
      if (list.length > MAX_SESSIONS) list = list.slice(list.length - MAX_SESSIONS);
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(list));
    } catch (e) { /* abaikan */ }
  }

  function clearSessions() {
    try { localStorage.removeItem(SESSIONS_KEY); } catch (e) { /* abaikan */ }
  }

  var api = {
    loadJSON: loadJSON,
    loadContent: loadContent,
    loadSessions: loadSessions,
    saveSession: saveSession,
    clearSessions: clearSessions,
    SESSIONS_KEY: SESSIONS_KEY
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PahamData = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
