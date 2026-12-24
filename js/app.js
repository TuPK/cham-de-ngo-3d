(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  var currentRoute = 'hub';
  var breathTimer = null;
  var modalCleanupFn = null;

  function init() {
    var st = ns.State.get();
    document.documentElement.setAttribute('data-theme', st.theme || 'light');
    ns.Audio.setEnabled(st.sound !== false);
    ns.Audio.initMusic(st.music !== false);
    ns.Audio.onMusicStateChange(updateHeaderUI);

    ns.Three.initRenderer(document.getElementById('webgl-stage'));
    bindTopbar();
    updateHeaderUI();
    navigate('hub');

    var loader = document.getElementById('loading-screen');
    if (loader) {
      setTimeout(function () { loader.classList.add('hidden'); }, 220);
    }

    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  function bindTopbar() {
    document.getElementById('brand-home').addEventListener('click', function () {
      ns.Audio.wood();
      navigate('hub');
    });

    var mapBtn = document.getElementById('btn-map');
    if (mapBtn) {
      mapBtn.addEventListener('click', function () {
        ns.Audio.wood();
        navigate('ban-do-kinh');
      });
    }

    var karmaBtn = document.getElementById('btn-karma-wheel');
    if (karmaBtn) {
      karmaBtn.addEventListener('click', function () {
        ns.Audio.chime();
        navigate('banh-xe-luan-hoi');
      });
    }

    var commentaryBtn = document.getElementById('btn-commentary');
    if (commentaryBtn) {
      commentaryBtn.addEventListener('click', function () {
        ns.Audio.wood();
        if (ns.SutraReader) ns.SutraReader.open(null);
      });
    }

    document.getElementById('btn-breath').addEventListener('click', openBreathModal);
    document.getElementById('btn-vault').addEventListener('click', openVaultModal);

    var musicBtn = document.getElementById('btn-music');
    if (musicBtn) {
      musicBtn.addEventListener('click', function () {
        var st = ns.State.get();
        if (!st.sound) {
          ns.State.setSound(true);
          ns.State.setMusic(true);
          updateHeaderUI();
          toast('🎵 Đã bật nhạc thiền êm dịu');
          return;
        }
        var next = !(st.music !== false);
        ns.State.setMusic(next);
        updateHeaderUI();
        toast(next ? '🎵 Đã bật nhạc thiền êm dịu' : '⏸️ Đã tạm dừng nhạc thiền');
      });
    }

    document.getElementById('btn-sound').addEventListener('click', function () {
      var next = !ns.State.get().sound;
      ns.State.setSound(next);
      if (next) ns.Audio.bell(330, 1.4);
      updateHeaderUI();
      toast(next ? 'Đã bật âm thanh & nhạc thiền' : 'Đã tắt toàn bộ âm thanh');
    });

    document.getElementById('btn-theme').addEventListener('click', function () {
      var next = ns.State.get().theme === 'dark' ? 'light' : 'dark';
      ns.State.setTheme(next);
      updateHeaderUI();
    });
  }

  function updateHeaderUI() {
    var st = ns.State.get();
    var totalCards = Object.keys(ns.Data.dharmaCards).length;
    document.getElementById('vault-count').textContent = (st.unlockedCards || []).length + '/' + totalCards;
    var musicBtn = document.getElementById('btn-music');
    if (musicBtn) {
      var musicOn = st.sound !== false && st.music !== false;
      var playing = ns.Audio.isMusicPlaying && ns.Audio.isMusicPlaying();
      musicBtn.textContent = musicOn ? (playing ? '🎵 Đang phát thiền' : '🎵 Nhạc thiền') : '🔇 Tắt nhạc';
      musicBtn.classList.toggle('music-playing', !!playing);
    }
    document.getElementById('btn-sound').textContent = st.sound ? '🔔 Âm thanh' : '🔇 Tắt tiếng';
    document.getElementById('btn-theme').textContent = st.theme === 'dark' ? '☀️ Ban ngày' : '🌙 Thiền tối';
  }

  function navigate(route, opts) {
    closeModal();
    if (ns.Audio && ns.Audio.stopNarration) {
      ns.Audio.stopNarration();
    }
    currentRoute = route;
    var hudEl = document.getElementById('scene-hud');
    hudEl.innerHTML = '';
    if (hudEl.dataset) hudEl.dataset.spatialMode = '';
    if (ns.Scenes && ns.Scenes[route]) {
      ns.Scenes[route].mount(hudEl, opts);
    }
    if (ns.SpatialUI && ns.SpatialUI.enhanceScenePanel) {
      ns.SpatialUI.enhanceScenePanel(route, hudEl);
    }
    if (ns.SutraReader && ns.SutraReader.updateContextButton) {
      ns.SutraReader.updateContextButton(route, opts);
    }
  }

  function openVaultModal() {
    var st = ns.State.get();
    var unlocked = st.unlockedCards || [];
    var allIds = Object.keys(ns.Data.dharmaCards);

    var cardsHtml = allIds.map(function (id) {
      var c = ns.Data.dharmaCards[id];
      var isOpen = unlocked.indexOf(id) !== -1;
      var vBadge = c.vehicle === 'tieu-thua'
        ? '<span class="veh-badge tieu-thua">Tiểu Thừa • ' + (c.group || '') + '</span>'
 : '<span class="veh-badge dai-thua">Đại Thừa • ' + (c.group || '') + '</span>';

      if (!isOpen) {
        return '<div class="vault-card locked">' + vBadge + '<div style="margin-top:6px"><strong>🔒 ' + c.title + '</strong></div><p style="font-size:0.82rem;color:var(--ink-muted);margin-top:4px">Khám phá trải nghiệm tương ứng trên Bản Đồ Kinh để tự tay mở khóa câu kinh này.</p>' +
 '<div style="margin-top:8px"><button class="hud-btn vault-read-btn" data-vault-read="' + id + '" style="padding:5px 10px;font-size:0.78rem">📖 Đọc giảng giải sâu →</button></div>' +
 '</div>';
      }
      return '<div class="vault-card">' +
        vBadge +
 '<div style="font-weight:700;color:var(--accent);font-size:0.86rem;margin:6px 0 4px">✨ ' + c.title + '</div>' +
 '<div style="font-family:var(--font-serif);font-size:1.05rem;margin-bottom:5px">“' + c.quote + '”</div>' +
 '<div style="font-size:0.78rem;color:var(--ink-soft);font-style:italic;margin-bottom:6px">— ' + c.source + '</div>' +
 '<div style="font-size:0.84rem;color:var(--ink-muted)">' + c.explain + '</div>' +
 '<div style="margin-top:8px"><button class="hud-btn vault-read-btn" data-vault-read="' + id + '" style="padding:5px 10px;font-size:0.78rem">📖 Đọc giảng giải sâu →</button></div>' +
 '</div>';
    }).join('');

    var journalHtml = (st.journal || []).length === 0
      ? '<p style="font-size:0.84rem;color:var(--ink-soft)">Chưa có ghi chép nào. Hãy viết một dòng ngắn về khoảnh khắc bạn kịp chậm lại hôm nay.</p>'
 : st.journal.map(function (j) {
          return '<div class="chibi-inline-box" style="padding:10px 12px;margin-bottom:8px">' +
 '<div style="font-size:0.74rem;color:var(--ink-soft)">' + j.date + '</div>' +
 '<div style="font-size:0.88rem;margin-top:2px">' + escapeHtml(j.text) + '</div>' +
 '</div>';
        }).join('');

    showModal(
 '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.45rem">📜 Tàng Kinh Nhỏ (' + unlocked.length + '/' + allIds.length + ')</h3>' +
 '<button class="hud-btn" id="modal-close" style="padding:6px 12px">✕ Đóng</button>' +
 '</div>' +
 '<p style="font-size:0.88rem;color:var(--ink-muted)">Trọn bộ 54 thẻ kinh chuẩn nguồn từ Tiểu Thừa / Nguyên Thủy đến Đại Thừa — mở khóa qua 54 trải nghiệm tương tác 3D.</p>' +
 '<div class="vault-grid">' + cardsHtml + '</div>' +
 '<hr style="border:none;border-top:2px dashed var(--chibi-border-soft);margin:20px 0">' +
 '<h4 style="font-family:var(--font-serif);font-size:1.18rem;margin-bottom:6px">✍️ Nhật ký quán chiếu một dòng</h4>' +
 '<textarea class="journal-input" id="journal-text" rows="3" placeholder="Điều gì hôm nay khiến bạn cảm thấy nhẹ lòng hơn?"></textarea>' +
 '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px">' +
 '<button class="btn btn-primary" id="btn-save-journal">Lưu dòng quán chiếu</button>' +
 '<button class="btn btn-ghost" id="btn-reset-all" style="font-size:0.78rem">Đặt lại tiến độ</button>' +
 '</div>' +
 '<div style="margin-top:14px">' + journalHtml + '</div>'
 );

    document.querySelectorAll('.vault-read-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cardId = btn.getAttribute('data-vault-read');
        ns.Audio.wood();
        closeModal();
        if (ns.SutraReader) ns.SutraReader.open(cardId, 'overview');
      });
    });

    document.getElementById('btn-save-journal').addEventListener('click', function () {
      var val = document.getElementById('journal-text').value;
      if (!val.trim()) return;
      ns.State.addJournal(val);
      ns.Audio.drop();
      toast('Đã lưu dòng quán chiếu vào máy của bạn.');
      openVaultModal();
    });

    document.getElementById('btn-reset-all').addEventListener('click', function () {
      if (confirm('Bạn muốn đặt lại toàn bộ thẻ kinh đã mở và nhật ký?')) {
        ns.State.resetProgress();
        closeModal();
        if (currentRoute === 'hub' || currentRoute === 'ban-do-kinh') navigate(currentRoute);
        toast('Đã đặt lại hành trình về ban đầu.');
      }
    });
  }

  function openBreathModal() {
    if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
    var phase = 0;
    var cycles = 0;

    showModal(
 '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.42rem">🔔 Dừng lại 3 nhịp thở</h3>' +
 '<button class="hud-btn" id="modal-close" style="padding:6px 12px">✕ Đóng</button>' +
 '</div>' +
 '<p style="font-size:0.88rem;color:var(--ink-muted);text-align:center">Thả lỏng hai vai, đặt tay nhẹ nhàng và thở theo vòng tròn này.</p>' +
 '<div class="breath-circle" id="breath-circle">Bắt đầu</div>' +
 '<p id="breath-guide" style="text-align:center;font-family:var(--font-serif);font-size:1.08rem;min-height:28px">Bấm nút dưới để thỉnh một tiếng chuông trầm</p>' +
 '<div style="text-align:center;margin-top:14px"><button class="btn btn-sage" id="btn-start-breath">Thỉnh chuông & thở 3 nhịp</button></div>',
      function () {
        if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
      }
 );

    document.getElementById('btn-start-breath').addEventListener('click', function () {
      this.style.display = 'none';
      ns.Audio.bell(256, 3.8);
      cycles = 0; phase = 0;
      stepBreath();
      breathTimer = setInterval(stepBreath, 4000);
    });

    function stepBreath() {
      var circle = document.getElementById('breath-circle');
      var guide = document.getElementById('breath-guide');
      if (!circle || !guide) { clearInterval(breathTimer); return; }
      if (cycles >= 3) {
        clearInterval(breathTimer);
        breathTimer = null;
        circle.className = 'breath-circle';
        circle.textContent = 'An yên';
        guide.textContent = 'Bạn đã quay về với hiện tại. Mọi việc có thể bắt đầu nhẹ nhàng hơn từ đây.';
        ns.Audio.bell(288, 3.6);
        return;
      }
      if (phase === 0) {
        circle.className = 'breath-circle inhale';
        circle.textContent = 'Hít vào...';
        guide.textContent = 'Hít vào, tôi biết mình đang hít vào (Nhịp ' + (cycles + 1) + '/3)';
        phase = 1;
      } else {
        circle.className = 'breath-circle exhale';
        circle.textContent = 'Thở ra...';
        guide.textContent = 'Thở ra, tôi thả lỏng đôi vai và gương mặt.';
        phase = 0;
        cycles++;
      }
    }
  }

  function showModal(html, onClose) {
    closeModal();
    modalCleanupFn = onClose || null;
    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop hud-interactive';
    backdrop.id = 'active-modal';
    backdrop.innerHTML = '<div class="modal-box">' + html + '</div>';
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.body.appendChild(backdrop);
    var closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  }

  function closeModal() {
    if (modalCleanupFn) { modalCleanupFn(); modalCleanupFn = null; }
    var el = document.getElementById('active-modal');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function toast(msg) {
    var old = document.querySelector('.toast');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3200);
  }

  function escapeHtml(str) {
    return String(str)
 .split('&').join('&amp;')
 .split('<').join('&lt;')
 .split('>').join('&gt;')
 .split('"').join('&quot;');
  }

  ns.App = {
    init: init,
    navigate: navigate,
    toast: toast,
    showModal: showModal,
    closeModal: closeModal,
    onThemeChanged: function (theme) {
      var ctrl = ns.Three.getActiveController();
      if (ctrl && ctrl.onThemeChange) ctrl.onThemeChange(theme === 'dark');
    },
    onStateChanged: function (newCardId) {
      updateHeaderUI();
      if (newCardId) toast('✨ Đã lưu thẻ kinh mới vào Tàng Kinh Nhỏ!');
    }
  };
})(window);
