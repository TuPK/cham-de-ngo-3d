(function (global) {
  var DB = global.ChamDeNgo.TinhThucDB;
  var APP_STATE_KEY = 'cham_de_ngo_3d_v2';
  var SESSION_AUTH_KEY = 'cham_de_ngo_admin_unlocked_v1';
  var EXPECTED_PASS = '10111993';

  var allPosts = [];
  var editingId = null;
  var pendingAudioBlob = null;
  var pendingAudioName = '';
  var existingAudioBlobId = '';
  var previewObjectUrl = null;

  // Mic Recorder state
  var mediaRecorder = null;
  var recordedChunks = [];
  var recTimerInterval = null;
  var recSeconds = 0;

  var CADENCE_LABELS = {
    daily: '☀️ Hàng ngày',
    weekly: '🌿 Hàng tuần',
    monthly: '🌕 Hàng tháng'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    var old = document.querySelector('.tt-toast');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var el = document.createElement('div');
    el.className = 'tt-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3200);
  }

  // ==================== THEME ====================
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

  // ==================== AUTH GATE (PASSWORD: 10111993) ====================
  function unlockStudio() {
    document.getElementById('lock-screen').style.display = 'none';
    document.getElementById('admin-app').style.display = 'block';
    resetForm();
    refreshPosts();
  }

  function lockStudio() {
    try { sessionStorage.removeItem(SESSION_AUTH_KEY); } catch (e) {}
    document.getElementById('admin-app').style.display = 'none';
    document.getElementById('lock-screen').style.display = 'flex';
    document.getElementById('pin-input').value = '';
    document.getElementById('lock-error').textContent = '';
    document.getElementById('pin-input').focus();
  }

  function bindAuth() {
    var isUnlocked = false;
    try { isUnlocked = sessionStorage.getItem(SESSION_AUTH_KEY) === 'ok'; } catch (e) {}
    if (isUnlocked) unlockStudio();

    document.getElementById('unlock-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var val = (document.getElementById('pin-input').value || '').trim();
      if (val === EXPECTED_PASS) {
        try { sessionStorage.setItem(SESSION_AUTH_KEY, 'ok'); } catch (err) {}
        document.getElementById('lock-error').textContent = '';
        unlockStudio();
      } else {
        document.getElementById('lock-error').textContent = 'Mật khẩu chưa đúng. Vui lòng thử lại.';
        document.getElementById('pin-input').select();
      }
    });

    document.getElementById('btn-lock').addEventListener('click', lockStudio);
  }

  // ==================== WORD COUNTER ====================
  function updateWordCounter() {
    var text = document.getElementById('f-content').value || '';
    var words = text.trim().split(/\s+/).filter(Boolean).length;
    var mins = Math.max(1, Math.round(words / 180));
    document.getElementById('word-counter').textContent = words + ' từ • ~' + mins + ' phút đọc';
  }

  // ==================== AUDIO HANDLING (UPLOAD / URL / RECORD) ====================
  function clearPreviewUrl() {
    if (previewObjectUrl) {
      try { URL.revokeObjectURL(previewObjectUrl); } catch (e) {}
      previewObjectUrl = null;
    }
  }

  function showAudioPreview(src, label, isObjectUrl) {
    clearPreviewUrl();
    if (isObjectUrl) previewObjectUrl = src;
    var wrap = document.getElementById('audio-preview-wrap');
    var nameEl = document.getElementById('audio-preview-name');
    var player = document.getElementById('audio-preview-player');
    nameEl.textContent = '🎧 ' + (label || 'Âm thanh đính kèm');
    player.src = src;
    wrap.style.display = 'block';
  }

  function clearAudioAttachment() {
    clearPreviewUrl();
    pendingAudioBlob = null;
    pendingAudioName = '';
    existingAudioBlobId = '';
    document.getElementById('f-audio-file').value = '';
    document.getElementById('f-audio-url').value = '';
    document.getElementById('audio-preview-player').removeAttribute('src');
    document.getElementById('audio-preview-wrap').style.display = 'none';
  }

  function switchAudioMode(mode) {
    document.querySelectorAll('[data-audio-mode]').forEach(function (btn) {
      var active = btn.getAttribute('data-audio-mode') === mode;
      btn.classList.toggle('tt-btn-primary', active);
    });
    document.getElementById('audio-panel-upload').style.display = mode === 'upload' ? 'block' : 'none';
    document.getElementById('audio-panel-url').style.display = mode === 'url' ? 'block' : 'none';
    document.getElementById('audio-panel-record').style.display = mode === 'record' ? 'block' : 'none';
  }

  function bindAudioControls() {
    document.querySelectorAll('[data-audio-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchAudioMode(btn.getAttribute('data-audio-mode'));
      });
    });

    document.getElementById('f-audio-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      pendingAudioBlob = file;
      pendingAudioName = file.name;
      existingAudioBlobId = '';
      var url = URL.createObjectURL(file);
      showAudioPreview(url, file.name, true);
    });

    document.getElementById('f-audio-url').addEventListener('change', function (e) {
      var val = (e.target.value || '').trim();
      if (val) {
        pendingAudioBlob = null;
        pendingAudioName = val.split('/').pop() || 'Link audio';
        existingAudioBlobId = '';
        showAudioPreview(val, pendingAudioName, false);
      }
    });

    document.getElementById('btn-clear-audio').addEventListener('click', clearAudioAttachment);

    // Live Mic Recording
    var startBtn = document.getElementById('btn-rec-start');
    var stopBtn = document.getElementById('btn-rec-stop');
    var statusEl = document.getElementById('rec-status');
    var timerEl = document.getElementById('rec-timer');

    startBtn.addEventListener('click', function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast('Trình duyệt của bạn không hỗ trợ ghi âm micro trực tiếp.');
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        recordedChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = function (ev) {
          if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
        };
        mediaRecorder.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          var blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
          pendingAudioBlob = blob;
          pendingAudioName = 'ghi-am-' + DB.todayStr() + '.webm';
          existingAudioBlobId = '';
          var url = URL.createObjectURL(blob);
          showAudioPreview(url, pendingAudioName, true);
          toast('🎙️ Đã thu xong bản ghi âm! Bạn có thể nghe thử bên dưới.');
        };
        mediaRecorder.start();
        recSeconds = 0;
        timerEl.textContent = '0:00';
        statusEl.style.display = 'inline-flex';
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-flex';
        recTimerInterval = setInterval(function () {
          recSeconds++;
          var m = Math.floor(recSeconds / 60);
          var s = String(recSeconds % 60).padStart(2, '0');
          timerEl.textContent = m + ':' + s;
        }, 1000);
      }).catch(function () {
        toast('Chưa được cấp quyền micro. Hãy cho phép micro trong trình duyệt.');
      });
    });

    stopBtn.addEventListener('click', function () {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
      if (recTimerInterval) {
        clearInterval(recTimerInterval);
        recTimerInterval = null;
      }
      statusEl.style.display = 'none';
      stopBtn.style.display = 'none';
      startBtn.style.display = 'inline-flex';
    });
  }

  // ==================== FORM CRUD ====================
  function resetForm() {
    editingId = null;
    document.getElementById('post-id').value = '';
    document.getElementById('f-title').value = '';
    document.getElementById('f-cadence').value = 'daily';
    document.getElementById('f-topic').value = 'Tỉnh giác';
    document.getElementById('f-date').value = DB.todayStr();
    document.getElementById('f-author').value = 'Tỉnh Thức Mỗi Ngày';
    document.getElementById('f-cover').value = 'sunrise';
    document.getElementById('f-status').value = 'published';
    document.getElementById('f-quote').value = '';
    document.getElementById('f-content').value = '';
    document.getElementById('f-reflection').value = '';
    document.getElementById('f-pinned').checked = false;
    clearAudioAttachment();
    updateWordCounter();

    document.getElementById('form-heading').textContent = '✍️ Đăng bài tỉnh thức mới';
    document.getElementById('btn-submit-post').textContent = '✨ Đăng bài lên Tỉnh Thức Mỗi Ngày';
    document.getElementById('btn-cancel-edit').style.display = 'none';
    renderPostList();
  }

  function loadPostIntoForm(post) {
    editingId = post.id;
    document.getElementById('post-id').value = post.id;
    document.getElementById('f-title').value = post.title || '';
    document.getElementById('f-cadence').value = post.cadence || 'daily';
    document.getElementById('f-topic').value = post.topic || 'Tỉnh giác';
    document.getElementById('f-date').value = post.date || DB.todayStr();
    document.getElementById('f-author').value = post.author || '';
    document.getElementById('f-cover').value = post.coverTheme || 'sunrise';
    document.getElementById('f-status').value = post.status || 'published';
    document.getElementById('f-quote').value = post.quote || '';
    document.getElementById('f-content').value = post.content || '';
    document.getElementById('f-reflection').value = post.reflection || '';
    document.getElementById('f-pinned').checked = !!post.pinned;

    clearAudioAttachment();
    existingAudioBlobId = post.audioBlobId || '';
    pendingAudioName = post.audioName || '';
    if (post.audioUrl) {
      document.getElementById('f-audio-url').value = post.audioUrl;
    }

    DB.resolveAudioSource(post).then(function (resolved) {
      if (resolved && resolved.src && editingId === post.id) {
        showAudioPreview(resolved.src, resolved.name, resolved.isObjectUrl);
      }
    });

    updateWordCounter();
    document.getElementById('form-heading').textContent = '✏️ Đang chỉnh sửa bài viết';
    document.getElementById('btn-submit-post').textContent = '💾 Lưu cập nhật bài viết';
    document.getElementById('btn-cancel-edit').style.display = 'inline-flex';
    renderPostList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    var title = (document.getElementById('f-title').value || '').trim();
    var content = (document.getElementById('f-content').value || '').trim();
    if (!title || !content) {
      toast('Vui lòng nhập đầy đủ tiêu đề và nội dung bài đọc.');
      return;
    }

    var existing = editingId ? allPosts.find(function (p) { return p.id === editingId; }) : null;
    var postObj = {
      id: editingId || ('tt-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6)),
      title: title,
      cadence: document.getElementById('f-cadence').value,
      topic: (document.getElementById('f-topic').value || 'Tỉnh giác').trim(),
      date: document.getElementById('f-date').value || DB.todayStr(),
      author: (document.getElementById('f-author').value || 'Tỉnh Thức Mỗi Ngày').trim(),
      coverTheme: document.getElementById('f-cover').value,
      status: document.getElementById('f-status').value,
      quote: (document.getElementById('f-quote').value || '').trim(),
      content: content,
      reflection: (document.getElementById('f-reflection').value || '').trim(),
      pinned: document.getElementById('f-pinned').checked,
      audioUrl: (document.getElementById('f-audio-url').value || '').trim(),
      audioBlobId: pendingAudioBlob ? '' : existingAudioBlobId,
      audioName: pendingAudioName || '',
      createdAt: existing ? (existing.createdAt || Date.now()) : Date.now()
    };

    DB.savePost(postObj, pendingAudioBlob).then(function () {
      toast(editingId ? '✅ Đã cập nhật bài viết!' : '✨ Đã đăng bài lên trang Tỉnh Thức Mỗi Ngày!');
      resetForm();
      refreshPosts();
    }).catch(function (err) {
      toast('Lỗi lưu bài: ' + (err && err.message ? err.message : 'Vui lòng thử lại.'));
    });
  }

  // ==================== STATS & LIST ====================
  function renderStats() {
    var total = allPosts.length;
    var daily = allPosts.filter(function (p) { return p.cadence === 'daily'; }).length;
    var weekly = allPosts.filter(function (p) { return p.cadence === 'weekly'; }).length;
    var monthly = allPosts.filter(function (p) { return p.cadence === 'monthly'; }).length;
    var audio = allPosts.filter(function (p) { return !!(p.audioBlobId || (p.audioUrl && p.audioUrl.trim())); }).length;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-daily').textContent = daily;
    document.getElementById('stat-weekly').textContent = weekly;
    document.getElementById('stat-monthly').textContent = monthly;
    document.getElementById('stat-audio').textContent = audio;
  }

  function renderPostList() {
    var listEl = document.getElementById('admin-post-list');
    var filter = document.getElementById('admin-filter').value;
    var q = (document.getElementById('admin-search').value || '').trim().toLowerCase();

    var filtered = allPosts.filter(function (p) {
      if (filter === 'draft') {
        if (p.status !== 'draft') return false;
      } else if (filter !== 'all') {
        if (p.cadence !== filter) return false;
      }
      if (q) {
        var hay = (p.title + ' ' + p.topic + ' ' + p.author + ' ' + p.quote).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = '<p style="font-size:0.86rem;color:var(--ink-soft);text-align:center;padding:24px 0">Chưa có bài viết nào trong mục này.</p>';
      return;
    }

    listEl.innerHTML = filtered.map(function (p) {
      var hasAud = !!(p.audioBlobId || (p.audioUrl && p.audioUrl.trim()));
      return '<div class="admin-post-item' + (editingId === p.id ? ' is-editing' : '') + '">' +
        '<div class="admin-post-head">' +
          '<div class="tt-badges">' +
            '<span class="tt-badge tt-badge-' + p.cadence + '">' + (CADENCE_LABELS[p.cadence] || '☀️ Hàng ngày') + '</span>' +
            (p.pinned ? '<span class="tt-badge tt-badge-monthly">⭐ Nổi bật</span>' : '') +
            (p.status === 'draft' ? '<span class="tt-badge tt-badge-topic">📝 Nháp</span>' : '') +
            (hasAud ? '<span class="tt-badge tt-badge-audio">🎧 Audio</span>' : '') +
          '</div>' +
          '<span style="font-size:0.75rem;color:var(--ink-soft)">' + escapeHtml(p.date || '') + '</span>' +
        '</div>' +
        '<div class="admin-post-title">' + escapeHtml(p.title) + '</div>' +
        '<div class="admin-post-actions">' +
          '<button class="tt-btn tt-btn-sm" data-edit="' + escapeHtml(p.id) + '" type="button">✏️ Sửa</button>' +
          '<button class="tt-btn tt-btn-sm" data-pin="' + escapeHtml(p.id) + '" type="button">' + (p.pinned ? 'Bỏ ghim' : '⭐ Ghim hôm nay') + '</button>' +
          '<button class="tt-btn tt-btn-sm tt-btn-danger" data-del="' + escapeHtml(p.id) + '" type="button">🗑️ Xóa</button>' +
        '</div>' +
      '</div>';
    }).join('');

    listEl.querySelectorAll('[data-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var found = allPosts.find(function (x) { return x.id === btn.getAttribute('data-edit'); });
        if (found) loadPostIntoForm(found);
      });
    });

    listEl.querySelectorAll('[data-pin]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var found = allPosts.find(function (x) { return x.id === btn.getAttribute('data-pin'); });
        if (!found) return;
        var updated = Object.assign({}, found, { pinned: !found.pinned });
        DB.savePost(updated, null).then(function () {
          toast(updated.pinned ? '⭐ Đã ghim làm bài nổi bật đầu trang!' : 'Đã bỏ ghim bài viết');
          refreshPosts();
        });
      });
    });

    listEl.querySelectorAll('[data-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-del');
        if (!confirm('Bạn có chắc muốn xóa bài viết này khỏi trang Tỉnh Thức Mỗi Ngày?')) return;
        DB.deletePost(id).then(function () {
          if (editingId === id) resetForm();
          toast('🗑️ Đã xóa bài viết');
          refreshPosts();
        });
      });
    });
  }

  function refreshPosts() {
    DB.getAllPosts(true).then(function (posts) {
      allPosts = posts;
      renderStats();
      renderPostList();
    });
  }

  // ==================== EXPORT / IMPORT ====================
  function downloadTextFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function bindExportImport() {
    document.getElementById('btn-export-js').addEventListener('click', function () {
      DB.exportAsSeedJs().then(function (jsCode) {
        downloadTextFile('tinh-thuc-data.js', jsCode, 'application/javascript;charset=utf-8');
        toast('📦 Đã tải xuống tinh-thuc-data.js! Hãy chép vào thư mục js/ khi deploy.');
      });
    });

    document.getElementById('btn-export-json').addEventListener('click', function () {
      DB.exportAsJson().then(function (jsonStr) {
        downloadTextFile('tinh-thuc-backup-' + DB.todayStr() + '.json', jsonStr, 'application/json;charset=utf-8');
        toast('💾 Đã tải file sao lưu JSON');
      });
    });

    var importInput = document.getElementById('import-json-input');
    document.getElementById('btn-import-json').addEventListener('click', function () {
      importInput.click();
    });
    importInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          DB.importFromJson(reader.result).then(function (count) {
            toast('📂 Đã nhập thành công ' + count + ' bài viết!');
            refreshPosts();
          });
        } catch (err) {
          toast('File JSON không hợp lệ.');
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadTheme();
    document.getElementById('btn-theme').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('f-content').addEventListener('input', updateWordCounter);
    document.getElementById('post-form').addEventListener('submit', handleFormSubmit);
    document.getElementById('btn-reset-form').addEventListener('click', resetForm);
    document.getElementById('btn-cancel-edit').addEventListener('click', resetForm);
    document.getElementById('admin-search').addEventListener('input', renderPostList);
    document.getElementById('admin-filter').addEventListener('change', renderPostList);

    bindAudioControls();
    bindExportImport();
    bindAuth();
  });
})(window);
