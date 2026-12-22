(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  var ctx = null;
  var enabled = true;

  // Background Meditation Music — ON by default when accessing the web
  var BGM_SRC = './audio/atlasaudio-calm-meditation-635573.mp3';
  var bgm = null;
  var musicEnabled = true;
  var musicTargetVolume = 0.38;
  var fadeTimer = null;
  var unlockBound = false;
  var listeners = [];

  function notifyMusicState() {
    var playing = isMusicPlaying();
    listeners.forEach(function (fn) {
      try { fn(playing, musicEnabled); } catch (e) {}
    });
  }

  function ensureBgm() {
    if (!bgm) {
      var domEl = global.document ? global.document.getElementById('bgm-meditation') : null;
      if (domEl) {
        bgm = domEl;
        bgm.loop = true;
        bgm.preload = 'auto';
      } else {
        bgm = new global.Audio(BGM_SRC);
        bgm.loop = true;
        bgm.preload = 'auto';
      }
      bgm.volume = musicTargetVolume;
      bgm.addEventListener('play', notifyMusicState);
      bgm.addEventListener('playing', notifyMusicState);
      bgm.addEventListener('pause', notifyMusicState);
    }
    return bgm;
  }

  function clearFade() {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function fadeVolumeTo(targetVol, durationMs, onDone) {
    var audio = ensureBgm();
    clearFade();
    var startVol = audio.volume;
    var diff = targetVol - startVol;
    if (Math.abs(diff) < 0.005 || durationMs <= 0) {
      audio.volume = Math.max(0, Math.min(1, targetVol));
      if (onDone) onDone();
      return;
    }
    var steps = Math.max(8, Math.round(durationMs / 40));
    var step = 0;
    fadeTimer = setInterval(function () {
      step++;
      var ratio = step / steps;
      var eased = ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      audio.volume = Math.max(0, Math.min(1, startVol + diff * eased));
      if (step >= steps) {
        clearFade();
        audio.volume = Math.max(0, Math.min(1, targetVol));
        if (onDone) onDone();
      }
    }, 40);
  }

  function bindAutoplayUnlock() {
    if (unlockBound) return;
    unlockBound = true;
    var unlockEvents = ['pointerdown', 'click', 'keydown', 'touchstart', 'wheel'];
    function onFirstGesture() {
      if (!enabled || !musicEnabled) {
        cleanupUnlock();
        return;
      }
      var audio = ensureBgm();
      var p;
      try {
        p = audio.play();
      } catch (e) {
        return;
      }
      if (p && typeof p.then === 'function') {
        p.then(function () {
          cleanupUnlock();
          audio.volume = 0.05;
          fadeVolumeTo(musicTargetVolume, 1200);
          notifyMusicState();
        }).catch(function () {});
      } else {
        cleanupUnlock();
        fadeVolumeTo(musicTargetVolume, 1200);
        notifyMusicState();
      }
    }
    function cleanupUnlock() {
      unlockEvents.forEach(function (ev) {
        global.removeEventListener(ev, onFirstGesture, true);
      });
      unlockBound = false;
    }
    unlockEvents.forEach(function (ev) {
      global.addEventListener(ev, onFirstGesture, true);
    });
  }

  function startMusic(fadeMs) {
    if (!enabled || !musicEnabled) return;
    var audio = ensureBgm();
    if (!audio.paused && audio.currentTime >= 0) {
      fadeVolumeTo(musicTargetVolume, fadeMs != null ? fadeMs : 800);
      notifyMusicState();
      return;
    }
    audio.volume = 0.05;
    var playPromise;
    try {
      playPromise = audio.play();
    } catch (e) {
      bindAutoplayUnlock();
      return;
    }
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(function () {
        fadeVolumeTo(musicTargetVolume, fadeMs != null ? fadeMs : 1200);
        notifyMusicState();
      }).catch(function () {
        // Browser policy blocked immediate unmuted autoplay — start automatically on first interaction
        bindAutoplayUnlock();
        notifyMusicState();
      });
    } else {
      fadeVolumeTo(musicTargetVolume, fadeMs != null ? fadeMs : 1200);
      notifyMusicState();
    }
  }

  function stopMusic(fadeMs) {
    if (!bgm) {
      notifyMusicState();
      return;
    }
    fadeVolumeTo(0, fadeMs != null ? fadeMs : 550, function () {
      if (bgm && (!enabled || !musicEnabled)) {
        bgm.pause();
        notifyMusicState();
      }
    });
  }

  function isMusicPlaying() {
    return !!(bgm && !bgm.paused && enabled && musicEnabled);
  }

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      var AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playBell(baseFreq, duration) {
    var c = ensureCtx();
    if (!c) return;
    var now = c.currentTime;
    var freq = baseFreq || 256;
    var dur = duration || 3.6;

    var master = c.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.22, now + 0.04);
    master.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    master.connect(c.destination);

    [1, 2.02, 2.98, 4.14].forEach(function (ratio, idx) {
      var gains = [1, 0.34, 0.16, 0.07];
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * ratio, now);
      g.gain.setValueAtTime(gains[idx], now);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    });
  }

  function playWaterDrop() {
    var c = ensureCtx();
    if (!c) return;
    var now = c.currentTime;
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.15);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  function playWoodKnock() {
    var c = ensureCtx();
    if (!c) return;
    var now = c.currentTime;
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(350, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.08);
    g.gain.setValueAtTime(0.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playSandGrain() {
    var c = ensureCtx();
    if (!c) return;
    var now = c.currentTime;
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880 + Math.random() * 580, now);
    g.gain.setValueAtTime(0.016, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.045);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function playWind(duration) {
    var c = ensureCtx();
    if (!c) return;
    var dur = duration || 3.4;
    var bufSize = Math.floor(c.sampleRate * dur);
    var buffer = c.createBuffer(1, bufSize, c.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * 0.42;
    var src = c.createBufferSource();
    src.buffer = buffer;

    var filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(380, c.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1250, c.currentTime + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(240, c.currentTime + dur);
    filter.Q.value = 1.5;

    var g = c.createGain();
    g.gain.setValueAtTime(0.001, c.currentTime);
    g.gain.linearRampToValueAtTime(0.2, c.currentTime + 0.45);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(c.destination);
    src.start();
  }

  function playChime() {
    playBell(528, 1.4);
  }

  // ==================== VOICE NARRATION (UNIVERSE & 14 WORLDS) ====================
  var NARRATION_BASE = './audio/narration/';
  var narrationAudio = null;
  var currentNarrationId = null;
  var narrationPlaying = false;
  var narrationPausedMid = false;
  var narrationPlayedIds = {};
  var narrationListeners = [];
  var bgmDuckVolume = 0.11;
  var bgmDucked = false;

  function getNarrationState() {
    var dur = (narrationAudio && isFinite(narrationAudio.duration)) ? narrationAudio.duration : 0;
    var cur = narrationAudio ? narrationAudio.currentTime : 0;
    return {
      id: currentNarrationId,
      playing: narrationPlaying,
      pausedMid: narrationPausedMid,
      playedOnce: !!(currentNarrationId && narrationPlayedIds[currentNarrationId]),
      currentTime: cur,
      duration: dur,
      progress: dur > 0 ? Math.max(0, Math.min(1, cur / dur)) : 0
    };
  }

  function notifyNarrationState() {
    var st = getNarrationState();
    narrationListeners.forEach(function (fn) {
      try { fn(st); } catch (e) {}
    });
  }

  function duckBgm(shouldDuck) {
    if (bgmDucked === shouldDuck) return;
    bgmDucked = shouldDuck;
    if (!bgm || !enabled || !musicEnabled || bgm.paused) return;
    fadeVolumeTo(shouldDuck ? Math.min(bgmDuckVolume, musicTargetVolume * 0.35) : musicTargetVolume, shouldDuck ? 420 : 750);
  }

  function ensureNarrationAudio() {
    if (!narrationAudio) {
      narrationAudio = new global.Audio();
      narrationAudio.preload = 'auto';
      narrationAudio.loop = false;
      narrationAudio.volume = 0.96;

      narrationAudio.addEventListener('play', function () {
        narrationPlaying = true;
        narrationPausedMid = false;
        if (currentNarrationId) narrationPlayedIds[currentNarrationId] = true;
        duckBgm(true);
        notifyNarrationState();
      });

      narrationAudio.addEventListener('pause', function () {
        var isEnded = narrationAudio.ended || (narrationAudio.duration > 0 && narrationAudio.currentTime >= narrationAudio.duration - 0.15);
        narrationPlaying = false;
        narrationPausedMid = !isEnded && narrationAudio.currentTime > 0.15;
        duckBgm(false);
        notifyNarrationState();
      });

      narrationAudio.addEventListener('ended', function () {
        narrationPlaying = false;
        narrationPausedMid = false;
        duckBgm(false);
        notifyNarrationState();
      });

      narrationAudio.addEventListener('timeupdate', function () {
        if (narrationPlaying) notifyNarrationState();
      });

      narrationAudio.addEventListener('error', function () {
        narrationPlaying = false;
        narrationPausedMid = false;
        duckBgm(false);
        notifyNarrationState();
      });
    }
    return narrationAudio;
  }

  function playNarration(id, opts) {
    if (!id) return;
    opts = opts || {};
    var audio = ensureNarrationAudio();
    var src = NARRATION_BASE + id + '.mp3';

    if (!enabled) {
      currentNarrationId = id;
      narrationPlaying = false;
      narrationPausedMid = false;
      notifyNarrationState();
      return;
    }

    var isSameTrack = currentNarrationId === id && audio.src && audio.src.indexOf(id + '.mp3') !== -1;
    currentNarrationId = id;

    if (!isSameTrack) {
      audio.pause();
      audio.src = src;
      audio.currentTime = 0;
    } else if (opts.restart !== false) {
      audio.currentTime = 0;
    }

    var p;
    try {
      p = audio.play();
    } catch (e) {
      narrationPlaying = false;
      notifyNarrationState();
      return;
    }

    if (p && typeof p.then === 'function') {
      p.catch(function () {
        narrationPlaying = false;
        narrationPausedMid = false;
        duckBgm(false);
        notifyNarrationState();
      });
    }
  }

  function toggleNarration(id) {
    if (!id) return;
    if (!enabled) {
      if (ns.State && ns.State.setSound) {
        ns.State.setSound(true);
      } else {
        enabled = true;
      }
    }
    var audio = ensureNarrationAudio();
    if (currentNarrationId === id && narrationPlaying) {
      audio.pause();
      return;
    }
    if (currentNarrationId === id && narrationPausedMid) {
      playNarration(id, { restart: false });
      return;
    }
    playNarration(id, { restart: true });
  }

  function stopNarration(onlyIfId) {
    if (onlyIfId && currentNarrationId !== onlyIfId) return;
    if (narrationAudio) {
      try {
        narrationAudio.pause();
        narrationAudio.currentTime = 0;
      } catch (e) {}
    }
    narrationPlaying = false;
    narrationPausedMid = false;
    duckBgm(false);
    notifyNarrationState();
  }

  function onNarrationStateChange(fn) {
    if (typeof fn !== 'function') return function () {};
    narrationListeners.push(fn);
    return function unsubscribe() {
      var idx = narrationListeners.indexOf(fn);
      if (idx !== -1) narrationListeners.splice(idx, 1);
    };
  }

  function narrationButtonHtml(id) {
    var st = getNarrationState();
    var isThis = st.id === id;
    var playing = isThis && st.playing;
    var pausedMid = isThis && st.pausedMid;
    var playedBefore = !!(id && narrationPlayedIds[id]);
    var label = playing
      ? 'Đang giới thiệu...'
      : (pausedMid ? 'Tiếp tục giới thiệu' : (playedBefore ? 'Nghe lại giới thiệu' : 'Nghe giới thiệu'));
    var icon = playing ? '❚❚' : '▶';
    var pct = isThis ? Math.round(st.progress * 100) : 0;

    return '<button class="hud-btn hud-interactive narration-pill' + (playing ? ' is-playing' : '') + '" id="btn-narration-play" type="button" title="Phát hoặc tạm dừng giọng đọc giới thiệu">' +
      '<span class="narration-icon-badge" aria-hidden="true">' + icon + '</span>' +
      '<span class="narration-label">' + label + '</span>' +
      '<span class="narration-wave" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="narration-progress"><span class="narration-progress-fill" style="width:' + pct + '%"></span></span>' +
    '</button>';
  }

  function syncNarrationButton(btn, id) {
    if (!btn) return;
    var st = getNarrationState();
    var isThis = st.id === id;
    var playing = isThis && st.playing;
    var pausedMid = isThis && st.pausedMid;
    var playedBefore = !!(id && narrationPlayedIds[id]);

    btn.classList.toggle('is-playing', playing);
    var iconEl = btn.querySelector('.narration-icon-badge');
    var labelEl = btn.querySelector('.narration-label');
    var fillEl = btn.querySelector('.narration-progress-fill');

    if (iconEl) iconEl.textContent = playing ? '❚❚' : '▶';
    if (labelEl) {
      labelEl.textContent = playing
        ? 'Đang giới thiệu...'
        : (pausedMid ? 'Tiếp tục giới thiệu' : (playedBefore ? 'Nghe lại giới thiệu' : 'Nghe giới thiệu'));
    }
    if (fillEl) {
      fillEl.style.width = (isThis ? Math.round(st.progress * 100) : 0) + '%';
    }
  }

  // Try starting meditation music immediately on script load
  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', function () {
        if (enabled && musicEnabled) startMusic(1200);
      });
    } else {
      startMusic(1200);
    }
  }

  ns.Audio = {
    setEnabled: function (val) {
      enabled = !!val;
      if (enabled && musicEnabled) startMusic(900);
      else stopMusic(500);
      if (!enabled) stopNarration();
    },
    isEnabled: function () { return enabled; },
    setMusicEnabled: function (val) {
      musicEnabled = !!val;
      if (enabled && musicEnabled) startMusic(900);
      else stopMusic(500);
    },
    isMusicEnabled: function () { return musicEnabled; },
    isMusicPlaying: isMusicPlaying,
    setMusicVolume: function (vol) {
      musicTargetVolume = Math.max(0.05, Math.min(1, Number(vol) || 0.38));
      if (isMusicPlaying()) fadeVolumeTo(bgmDucked ? Math.min(bgmDuckVolume, musicTargetVolume * 0.35) : musicTargetVolume, 250);
    },
    initMusic: function (shouldPlay) {
      musicEnabled = shouldPlay !== false;
      if (enabled && musicEnabled) startMusic(1400);
    },
    onMusicStateChange: function (fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },
    playNarration: playNarration,
    toggleNarration: toggleNarration,
    stopNarration: stopNarration,
    getNarrationState: getNarrationState,
    onNarrationStateChange: onNarrationStateChange,
    narrationButtonHtml: narrationButtonHtml,
    syncNarrationButton: syncNarrationButton,
    bell: playBell,
    drop: playWaterDrop,
    wood: playWoodKnock,
    sand: playSandGrain,
    wind: playWind,
    chime: playChime
  };
})(window);
