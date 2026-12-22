(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  var STORAGE_KEY = 'cham_de_ngo_3d_v2';

  var defaultState = {
    theme: 'light',
    sound: true,
    music: true,
    unlockedCards: [],
    templeSeen: [],
    journal: []
  };

  function load() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  var state = load();

  function save() {
    try { global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  ns.State = {
    get: function () { return state; },
    setTheme: function (theme) {
      state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      save();
      if (ns.App && ns.App.onThemeChanged) ns.App.onThemeChanged(theme);
    },
    setSound: function (flag) {
      state.sound = !!flag;
      if (ns.Audio) ns.Audio.setEnabled(state.sound);
      save();
    },
    setMusic: function (flag) {
      state.music = !!flag;
      if (ns.Audio) ns.Audio.setMusicEnabled(state.music);
      save();
    },
    unlockCard: function (cardId) {
      if (state.unlockedCards.indexOf(cardId) === -1) {
        state.unlockedCards.push(cardId);
        save();
        if (ns.App && ns.App.onStateChanged) ns.App.onStateChanged(cardId);
        return true;
      }
      return false;
    },
    markTempleItem: function (itemId) {
      if (state.templeSeen.indexOf(itemId) === -1) {
        state.templeSeen.push(itemId);
        save();
        if (ns.App && ns.App.onStateChanged) ns.App.onStateChanged();
      }
    },
    addJournal: function (text) {
      var trimmed = (text || '').trim();
      if (!trimmed) return;
      state.journal.unshift({
        id: Date.now(),
        date: new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        text: trimmed
      });
      if (state.journal.length > 40) state.journal.pop();
      save();
    },
    resetProgress: function () {
      state.unlockedCards = [];
      state.templeSeen = [];
      state.journal = [];
      save();
      if (ns.App && ns.App.onStateChanged) ns.App.onStateChanged();
    }
  };
})(window);
