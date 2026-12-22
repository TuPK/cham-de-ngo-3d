(function (global) {
  var DB = global.ChamDeNgo.TinhThucDB;
  var APP_STATE_KEY = 'cham_de_ngo_3d_v2';

  var allPosts = [];
  var activeCadence = 'all';
  var activeTopic = 'Tất cả';
  var searchQuery = '';
  var currentPost = null;

  // Audio player state
  var voiceAudio = new Audio();
  var activeObjectUrl = null;
  var ambientBgm = null;
  var ambientEnabled = false;
  var playbackRate = 1;
  var ttsActive = false;
  var audioCtx = null;

  var CADENCE_LABELS = {
    daily: '☀️ Hàng ngày',
    weekly: '🌿 Hàng tuần',
    monthly: '🌕 Hàng tháng'
  };

  function playBell(freq, dur) {
    try {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var base = freq || 256;
      var length = dur || 3.8;
      var master = audioCtx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.exponentialRampToValueAtTime(0.2, now + 0.05);
      master.gain.exponentialRampToValueAtTime(0.0008, now + length);
      master.connect(audioCtx.destination);

      [1, 2.01, 2.98, 4.12].forEach(function (ratio, idx) {
        var gains = [1, 0.34, 0.15, 0.06];
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(base * ratio, now);
        g.gain.setValueAtTime(gains[idx], now);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + length + 0.05);
      });
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function estimateReadMins(text) {
    var words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 180));
  }

  function formatDateVi(iso) {
    if (!iso) return '';
    var parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  }

  function hasAudio(post) {
    return !!(post && (post.audioBlobId || (post.audioUrl && post.audioUrl.trim())));
  }

  function toast(msg) {
    var old = document.querySelector('.tt-toast');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var el = document.createElement('div');
    el.className = 'tt-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3000);
  }

  // ==================== THEME SYNC ====================
  function loadTheme() {
    var theme = 'light';
    try {
      var raw = localStorage.getItem(APP_STATE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.theme) theme = parsed.theme;
      }
    } catch (e) {}
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = document.getElementById('btn-theme');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Ban ngày' : '🌙 Thiền tối';
    try {
      var raw = localStorage.getItem(APP_STATE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      parsed.theme = theme;
      localStorage.setItem(APP_STATE_KEY, JSON.stringify(parsed));
    } catch (e) {}
  }

  // ==================== GREETING & STREAK ====================
  function renderGreeting() {
    var h = new Date().getHours();
    var dateStr = new Date().toLocaleDateString('vi-VN', {
      weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'
    });
    var greeting = '🌿 Chào buổi sáng an lành';
    var headline = 'Bắt đầu ngày mới bằng một hơi thở thật sâu';
    if (h >= 11 && h < 14) {
      greeting = '☀️ Giữa trưa thong dong';
      headline = 'Tạm gác lại bộn bề, cho tâm trí vài phút nghỉ ngơi';
    } else if (h >= 14 && h < 18) {
      greeting = '🍃 Buổi chiều dịu nhẹ';
      headline = 'Dừng lại một chút, để lòng kịp theo kịp bước chân';
    } else if (h >= 18 || h < 5) {
      greeting = '🌙 Buổi tối buông thư';
      headline = 'Đặt xuống những lo âu hôm nay, trở về với bình yên';
    }
    document.getElementById('greeting-kicker').textContent = greeting + ' • ' + dateStr;
    document.getElementById('greeting-title').textContent = headline;
  }

  function renderStreak() {
    var st = DB.loadUserState();
    var streak = DB.getStreakCount();
    document.getElementById('streak-num').textContent = streak;
    document.getElementById('streak-sub').textContent =
      'Đã đọc ' + (st.readIds || []).length + ' bài • Đã lưu ' + (st.savedIds || []).length + ' bài';
  }

  // ==================== HERO SPOTLIGHT ====================
  function renderHero() {
    var wrap = document.getElementById('hero-container');
    if (!allPosts.length) {
      wrap.innerHTML = '';
      return;
    }
    var featured = allPosts.find(function (p) { return p.pinned; }) || allPosts[0];
    var coverClass = 'cover-' + (featured.coverTheme || 'sunrise');
    var firstPara = String(featured.content || '').split(/\n\s*\n/)[0] || '';
    var mins = estimateReadMins(featured.content);
    var audioBadge = hasAudio(featured)
      ? '<span class="tt-badge tt-badge-audio">🎧 Có bản Audio</span>'
      : '';

    wrap.innerHTML =
      '<div class="tt-hero ' + coverClass + '">' +
        '<div class="tt-hero-top">' +
          '<div class="tt-badges">' +
            '<span class="tt-badge tt-badge-' + featured.cadence + '">' + (CADENCE_LABELS[featured.cadence] || '☀️ Hàng ngày') + '</span>' +
            '<span class="tt-badge tt-badge-topic">' + escapeHtml(featured.topic || 'Tỉnh giác') + '</span>' +
            audioBadge +
          '</div>' +
          '<span class="tt-hero-meta">✨ Thông điệp nổi bật • ' + formatDateVi(featured.date) + ' • Đọc ~' + mins + ' phút</span>' +
        '</div>' +
        '<h2 class="tt-hero-title">' + escapeHtml(featured.title) + '</h2>' +
        (featured.quote ? '<div class="tt-hero-quote">“' + escapeHtml(featured.quote) + '”</div>' : '') +
        '<p class="tt-hero-excerpt">' + escapeHtml(firstPara) + '</p>' +
        '<div class="tt-hero-actions">' +
          '<button class="tt-btn tt-btn-primary" id="hero-read-btn" type="button">📖 Đọc trọn bài</button>' +
          '<button class="tt-btn tt-btn-sage" id="hero-listen-btn" type="button">' + (hasAudio(featured) ? '🎧 Nghe âm thanh' : '🗣️ Nghe đọc bài') + '</button>' +
          '<span class="tt-hero-meta" style="margin-left:auto">— ' + escapeHtml(featured.author || 'Tỉnh Thức Mỗi Ngày') + '</span>' +
        '</div>' +
      '</div>';

    document.getElementById('hero-read-btn').addEventListener('click', function () {
      openReader(featured, false);
    });
    document.getElementById('hero-listen-btn').addEventListener('click', function () {
      openReader(featured, true);
    });
  }

  // ==================== TOPICS & GRID ====================
  function renderTopics() {
    var topicSet = ['Tất cả'];
    allPosts.forEach(function (p) {
      if (p.topic && topicSet.indexOf(p.topic) === -1) topicSet.push(p.topic);
    });
    var bar = document.getElementById('topic-bar');
    bar.innerHTML = topicSet.map(function (tp) {
      return '<button class="tt-chip' + (tp === activeTopic ? ' active' : '') + '" data-topic="' + escapeHtml(tp) + '" type="button">' + escapeHtml(tp) + '</button>';
    }).join('');

    bar.querySelectorAll('.tt-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTopic = btn.getAttribute('data-topic');
        renderTopics();
        renderGrid();
      });
    });
  }

  function getFilteredPosts() {
    var st = DB.loadUserState();
    var q = searchQuery.trim().toLowerCase();
    return allPosts.filter(function (p) {
      if (activeCadence === 'daily' || activeCadence === 'weekly' || activeCadence === 'monthly') {
        if (p.cadence !== activeCadence) return false;
      } else if (activeCadence === 'audio') {
        if (!hasAudio(p)) return false;
      } else if (activeCadence === 'saved') {
        if ((st.savedIds || []).indexOf(p.id) === -1) return false;
      }
      if (activeTopic !== 'Tất cả' && p.topic !== activeTopic) return false;
      if (q) {
        var hay = (p.title + ' ' + p.quote + ' ' + p.content + ' ' + p.author + ' ' + p.topic).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderGrid() {
    var grid = document.getElementById('posts-grid');
    var st = DB.loadUserState();
    var list = getFilteredPosts();

    if (!list.length) {
      grid.innerHTML =
        '<div class="tt-empty" style="grid-column:1/-1">' +
          '<p style="font-family:var(--font-serif);font-size:1.2rem;margin-bottom:6px">Chưa có bài viết nào phù hợp bộ lọc này</p>' +
          '<p style="font-size:0.86rem">Hãy thử chọn mục "Tất cả" hoặc từ khóa khác nhé.</p>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(function (p) {
      var isRead = (st.readIds || []).indexOf(p.id) !== -1;
      var isSaved = (st.savedIds || []).indexOf(p.id) !== -1;
      var mins = estimateReadMins(p.content);
      var excerpt = p.quote || String(p.content || '').slice(0, 140);

      return '<article class="tt-card' + (isRead ? ' is-read' : '') + '" data-post-id="' + escapeHtml(p.id) + '">' +
        '<div class="tt-badges">' +
          '<span class="tt-badge tt-badge-' + p.cadence + '">' + (CADENCE_LABELS[p.cadence] || '☀️ Hàng ngày') + '</span>' +
          '<span class="tt-badge tt-badge-topic">' + escapeHtml(p.topic || 'Tỉnh giác') + '</span>' +
          (hasAudio(p) ? '<span class="tt-badge tt-badge-audio">🎧 Audio</span>' : '') +
          (isSaved ? '<span class="tt-badge tt-badge-topic" style="margin-left:auto">🔖</span>' : '') +
        '</div>' +
        '<h3 class="tt-card-title">' + escapeHtml(p.title) + '</h3>' +
        '<p class="tt-card-quote">“' + escapeHtml(excerpt) + '”</p>' +
        '<div class="tt-card-foot">' +
          '<span>' + formatDateVi(p.date) + ' • ~' + mins + ' phút' + (isRead ? ' • ✓ Đã đọc' : '') + '</span>' +
          '<span class="tt-card-cta">' + (hasAudio(p) ? 'Đọc &amp; Nghe →' : 'Đọc sâu →') + '</span>' +
        '</div>' +
      '</article>';
    }).join('');

    grid.querySelectorAll('.tt-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var id = card.getAttribute('data-post-id');
        var found = allPosts.find(function (item) { return item.id === id; });
        if (found) openReader(found, false);
      });
    });
  }

  // ==================== FOCUS READER & AUDIO PLAYER ====================
  function stopAllAudio() {
    try {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
    } catch (e) {}
    if (ambientBgm) {
      try { ambientBgm.pause(); } catch (e) {}
    }
    if (global.speechSynthesis) {
      try { global.speechSynthesis.cancel(); } catch (e) {}
    }
    ttsActive = false;
    if (activeObjectUrl) {
      try { URL.revokeObjectURL(activeObjectUrl); } catch (e) {}
      activeObjectUrl = null;
    }
  }

  function applyReaderFontSize(size) {
    var body = document.getElementById('reader-body');
    if (body) body.style.fontSize = size + 'px';
  }

  function openReader(post, autoListen) {
    stopAllAudio();
    currentPost = post;
    DB.markRead(post.id);
    renderStreak();
    renderGrid();

    var st = DB.loadUserState();
    applyReaderFontSize(st.fontSize || 18);

    var badgesEl = document.getElementById('reader-badges');
    badgesEl.innerHTML =
      '<span class="tt-badge tt-badge-' + post.cadence + '">' + (CADENCE_LABELS[post.cadence] || '☀️ Hàng ngày') + '</span>' +
      '<span class="tt-badge tt-badge-topic">' + escapeHtml(post.topic || 'Tỉnh giác') + '</span>';

    document.getElementById('reader-title').textContent = post.title;
    document.getElementById('reader-meta').textContent =
      (post.author || 'Tỉnh Thức Mỗi Ngày') + ' • ' + formatDateVi(post.date) + ' • Đọc ~' + estimateReadMins(post.content) + ' phút';

    var quoteEl = document.getElementById('reader-quote');
    if (post.quote && post.quote.trim()) {
      quoteEl.style.display = 'block';
      quoteEl.textContent = '“' + post.quote.trim() + '”';
    } else {
      quoteEl.style.display = 'none';
    }

    var proseEl = document.getElementById('reader-prose');
    var paragraphs = String(post.content || '').split(/\n\s*\n/).filter(function (p) { return p.trim(); });
    proseEl.innerHTML = paragraphs.map(function (para) {
      return '<p>' + escapeHtml(para.trim()) + '</p>';
    }).join('');

    // Bookmark button
    var isSaved = (st.savedIds || []).indexOf(post.id) !== -1;
    var bmBtn = document.getElementById('btn-bookmark');
    bmBtn.textContent = isSaved ? '🔖 Đã lưu' : '🔖 Lưu bài';

    // Reflection prompt
    var refQ = post.reflection && post.reflection.trim()
      ? post.reflection.trim()
      : 'Câu nào trong bài hôm nay chạm vào lòng bạn nhất?';
    document.getElementById('reader-reflection-q').textContent = refQ;
    var savedRef = st.reflections && st.reflections[post.id] ? st.reflections[post.id].text : '';
    document.getElementById('reader-reflection-input').value = savedRef;

    // Setup Audio area
    setupReaderAudio(post, autoListen);

    var backdrop = document.getElementById('reader-backdrop');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.getElementById('reader-body').scrollTop = 0;
  }

  function setupReaderAudio(post, autoListen) {
    var area = document.getElementById('reader-audio-area');
    area.innerHTML = '';

    DB.resolveAudioSource(post).then(function (resolved) {
      if (currentPost !== post) return;

      if (resolved && resolved.src) {
        if (resolved.isObjectUrl) activeObjectUrl = resolved.src;
        voiceAudio.src = resolved.src;
        voiceAudio.playbackRate = playbackRate;
        voiceAudio.load();

        area.innerHTML =
          '<div class="tt-player">' +
            '<div class="tt-player-head">' +
              '<div class="tt-player-title">🎧 Nghe bản thu âm tỉnh thức</div>' +
              '<span style="font-size:0.76rem;color:var(--ink-soft)">' + escapeHtml(resolved.name || '') + '</span>' +
            '</div>' +
            '<div class="tt-player-controls">' +
              '<button class="tt-play-circle" id="audio-play-btn" type="button" aria-label="Phát hoặc tạm dừng">▶</button>' +
              '<button class="tt-btn tt-btn-sm" id="audio-back-10" type="button">-10s</button>' +
              '<div class="tt-seek-wrap">' +
                '<input type="range" id="audio-seek" min="0" max="100" value="0" step="0.1" />' +
                '<div class="tt-time-row"><span id="audio-cur">0:00</span><span id="audio-dur">0:00</span></div>' +
              '</div>' +
              '<button class="tt-btn tt-btn-sm" id="audio-fwd-15" type="button">+15s</button>' +
            '</div>' +
            '<div class="tt-player-extras">' +
              '<button class="tt-btn tt-btn-sm" id="audio-speed-btn" type="button">Tốc độ: ' + playbackRate + 'x</button>' +
              '<button class="tt-btn tt-btn-sm' + (ambientEnabled ? ' tt-btn-sage' : '') + '" id="audio-ambient-btn" type="button">🎵 Nhạc thiền nền: ' + (ambientEnabled ? 'Bật' : 'Tắt') + '</button>' +
            '</div>' +
          '</div>';

        var playBtn = document.getElementById('audio-play-btn');
        var seekEl = document.getElementById('audio-seek');
        var curEl = document.getElementById('audio-cur');
        var durEl = document.getElementById('audio-dur');
        var speedBtn = document.getElementById('audio-speed-btn');
        var ambBtn = document.getElementById('audio-ambient-btn');

        function syncPlayUI() {
          if (!playBtn) return;
          playBtn.textContent = voiceAudio.paused ? '▶' : '❚❚';
        }

        playBtn.addEventListener('click', function () {
          if (voiceAudio.paused) {
            voiceAudio.play().then(function () {
              syncPlayUI();
              if (ambientEnabled && ambientBgm) {
                ambientBgm.volume = 0.16;
                ambientBgm.play().catch(function () {});
              }
            }).catch(function () {
              toast('Không thể phát file âm thanh này. Hãy kiểm tra lại đường dẫn audio.');
            });
          } else {
            voiceAudio.pause();
            if (ambientBgm) ambientBgm.pause();
            syncPlayUI();
          }
        });

        document.getElementById('audio-back-10').addEventListener('click', function () {
          voiceAudio.currentTime = Math.max(0, voiceAudio.currentTime - 10);
        });
        document.getElementById('audio-fwd-15').addEventListener('click', function () {
          voiceAudio.currentTime = Math.min(voiceAudio.duration || 0, voiceAudio.currentTime + 15);
        });

        seekEl.addEventListener('input', function () {
          if (isFinite(voiceAudio.duration) && voiceAudio.duration > 0) {
            voiceAudio.currentTime = (Number(seekEl.value) / 100) * voiceAudio.duration;
          }
        });

        speedBtn.addEventListener('click', function () {
          var speeds = [0.85, 1, 1.15, 1.25];
          var idx = speeds.indexOf(playbackRate);
          playbackRate = speeds[(idx + 1) % speeds.length];
          voiceAudio.playbackRate = playbackRate;
          speedBtn.textContent = 'Tốc độ: ' + playbackRate + 'x';
        });

        ambBtn.addEventListener('click', function () {
          ambientEnabled = !ambientEnabled;
          ambBtn.textContent = '🎵 Nhạc thiền nền: ' + (ambientEnabled ? 'Bật' : 'Tắt');
          ambBtn.classList.toggle('tt-btn-sage', ambientEnabled);
          if (ambientBgm) {
            if (ambientEnabled && !voiceAudio.paused) {
              ambientBgm.volume = 0.16;
              ambientBgm.play().catch(function () {});
            } else {
              ambientBgm.pause();
            }
          }
        });

        voiceAudio.onloadedmetadata = function () {
          if (durEl) durEl.textContent = formatTime(voiceAudio.duration);
        };
        voiceAudio.ontimeupdate = function () {
          if (curEl) curEl.textContent = formatTime(voiceAudio.currentTime);
          if (seekEl && isFinite(voiceAudio.duration) && voiceAudio.duration > 0) {
            seekEl.value = (voiceAudio.currentTime / voiceAudio.duration) * 100;
          }
        };
        voiceAudio.onended = function () {
          syncPlayUI();
          if (ambientBgm) ambientBgm.pause();
          playBell(288, 3.2);
        };

        if (autoListen) {
          playBtn.click();
        }
      } else {
        // Text-only post: offer gentle Web Speech Vietnamese TTS listening mode
        area.innerHTML =
          '<div class="tt-player">' +
            '<div class="tt-player-head">' +
              '<div class="tt-player-title">🗣️ Chế độ nghe nhắm mắt (Giọng đọc tự động)</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                '<button class="tt-btn tt-btn-sage tt-btn-sm" id="tts-toggle-btn" type="button">▶ Nghe đọc bài này</button>' +
                '<button class="tt-btn tt-btn-sm' + (ambientEnabled ? ' tt-btn-sage' : '') + '" id="tts-ambient-btn" type="button">🎵 Nhạc thiền nền: ' + (ambientEnabled ? 'Bật' : 'Tắt') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>';

        var ttsBtn = document.getElementById('tts-toggle-btn');
        var ttsAmbBtn = document.getElementById('tts-ambient-btn');

        function toggleTts() {
          if (!('speechSynthesis' in global)) {
            toast('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói tự động.');
            return;
          }
          if (ttsActive) {
            global.speechSynthesis.cancel();
            if (ambientBgm) ambientBgm.pause();
            ttsActive = false;
            ttsBtn.textContent = '▶ Nghe đọc bài này';
            return;
          }
          global.speechSynthesis.cancel();
          var fullText = post.title + '. ' + (post.quote ? post.quote + '. ' : '') + post.content;
          var utter = new SpeechSynthesisUtterance(fullText);
          utter.lang = 'vi-VN';
          utter.rate = 0.92;
          utter.onend = function () {
            ttsActive = false;
            if (ambientBgm) ambientBgm.pause();
            if (ttsBtn) ttsBtn.textContent = '▶ Nghe lại bài này';
            playBell(288, 3.2);
          };
          utter.onerror = function () {
            ttsActive = false;
            if (ambientBgm) ambientBgm.pause();
            if (ttsBtn) ttsBtn.textContent = '▶ Nghe đọc bài này';
          };
          ttsActive = true;
          ttsBtn.textContent = '⏹ Dừng nghe';
          if (ambientEnabled && ambientBgm) {
            ambientBgm.volume = 0.14;
            ambientBgm.play().catch(function () {});
          }
          global.speechSynthesis.speak(utter);
        }

        ttsBtn.addEventListener('click', toggleTts);
        ttsAmbBtn.addEventListener('click', function () {
          ambientEnabled = !ambientEnabled;
          ttsAmbBtn.textContent = '🎵 Nhạc thiền nền: ' + (ambientEnabled ? 'Bật' : 'Tắt');
          ttsAmbBtn.classList.toggle('tt-btn-sage', ambientEnabled);
          if (ambientBgm) {
            if (ambientEnabled && ttsActive) {
              ambientBgm.volume = 0.14;
              ambientBgm.play().catch(function () {});
            } else {
              ambientBgm.pause();
            }
          }
        });

        if (autoListen) toggleTts();
      }
    });
  }

  function closeReader() {
    stopAllAudio();
    var backdrop = document.getElementById('reader-backdrop');
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    currentPost = null;
  }

  // ==================== DATA LOAD & EVENTS ====================
  function refreshPosts() {
    DB.getAllPosts(false).then(function (posts) {
      allPosts = posts;
      renderHero();
      renderTopics();
      renderGrid();
      renderStreak();
    });
  }

  function bindEvents() {
    document.getElementById('btn-chime').addEventListener('click', function () {
      playBell(256, 4.0);
      toast('🔔 Thở vào thật sâu... thở ra thật chậm...');
    });

    document.getElementById('btn-theme').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    document.querySelectorAll('#cadence-tabs .tt-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('#cadence-tabs .tt-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        activeCadence = tab.getAttribute('data-cadence');
        renderGrid();
      });
    });

    document.getElementById('search-input').addEventListener('input', function (e) {
      searchQuery = e.target.value || '';
      renderGrid();
    });

    document.getElementById('btn-reader-close').addEventListener('click', closeReader);
    document.getElementById('reader-backdrop').addEventListener('click', function (e) {
      if (e.target.id === 'reader-backdrop') closeReader();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && currentPost) closeReader();
    });

    document.getElementById('btn-font-dec').addEventListener('click', function () {
      var st = DB.loadUserState();
      var next = DB.setFontSize((st.fontSize || 18) - 1);
      applyReaderFontSize(next);
    });
    document.getElementById('btn-font-inc').addEventListener('click', function () {
      var st = DB.loadUserState();
      var next = DB.setFontSize((st.fontSize || 18) + 1);
      applyReaderFontSize(next);
    });

    document.getElementById('btn-bookmark').addEventListener('click', function () {
      if (!currentPost) return;
      var res = DB.toggleSaved(currentPost.id);
      document.getElementById('btn-bookmark').textContent = res.saved ? '🔖 Đã lưu' : '🔖 Lưu bài';
      renderStreak();
      renderGrid();
      toast(res.saved ? '🔖 Đã lưu bài vào mục Đã lưu' : 'Đã bỏ lưu bài viết');
    });

    document.getElementById('btn-save-reflection').addEventListener('click', function () {
      if (!currentPost) return;
      var text = document.getElementById('reader-reflection-input').value;
      DB.saveReflection(currentPost.id, text);
      renderStreak();
      toast('🌱 Đã lưu dòng quán chiếu của riêng bạn');
    });

    document.getElementById('btn-end-bell').addEventListener('click', function () {
      playBell(288, 4.2);
      toast('🔔 Nguyện cho sự bình an này theo bạn suốt cả ngày');
    });

    // Live sync whenever new post is published from admin-tinh-thuc.html
    DB.onSync(function () {
      refreshPosts();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ambientBgm = document.getElementById('ambient-bgm');
    loadTheme();
    renderGreeting();
    bindEvents();
    refreshPosts();
  });
})(window);
