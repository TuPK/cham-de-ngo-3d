(function (global) {
 'use strict';
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  var FONT_KEY = 'cham_de_ngo_reader_font_v3';
  var CHECK_KEY = 'cham_de_ngo_reader_checks_v3';
  var READ_KEY = 'cham_de_ngo_reader_read_v3';
  var MODE_KEY = 'cham_de_ngo_reader_mode_v5';
  var BOOK_POS_KEY = 'cham_de_ngo_book_pos_v5';

  var TAB_DEFS = [
    { key: 'origin',   label: '📜 Duyên khởi & Nguyên văn' },
    { key: 'deep',     label: '🔍 Giảng giải từng đoạn' },
    { key: 'glossary', label: '🪷 Thuật ngữ & Ẩn dụ' },
    { key: 'myths',    label: '⚠️ Hiểu lầm & Biện chứng' },
    { key: 'practice', label: '🧘 Thực hành & Nguồn' },
    { key: 'qa',       label: '💬 Pháp đàm & Vấn đáp' },
    { key: 'masters',  label: '📚 Chư Thiền Sư & Lộ trình' }
  ];

  var TAB_ALIAS = {
    overview: 'origin',
    origin: 'origin',
    deep: 'deep',
    glossary: 'glossary',
    myths: 'myths',
    practice: 'practice',
    qa: 'qa',
    masters: 'masters'
  };

  var bookScriptPromises = {};

  var state = {
    isOpen: false,
    view: 'library',     // 'library' | 'article'
    filter: 'all',       // 'all' (54 Kinh cốt lõi) | 'tieu-thua' | 'dai-thua' | 'luan-thu'
    search: '',
    currentCardId: null,
    activeTab: 'origin',
    readMode: loadStr(MODE_KEY, 'full'), // 'full' | 'tabs' | 'books'
    activeBookIdx: 0,
    activeChapterIdx: 0,
    chapterSearch: '',
    bookLoading: false,
    bookError: '',
    tocOpenMobile: false,
    fontScale: parseFloat(loadStr(FONT_KEY, '1')) || 1
  };

  function loadStr(key, fallback) {
    try { return global.localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function saveStr(key, val) {
    try { global.localStorage.setItem(key, String(val)); } catch (e) {}
  }
  function loadJson(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJson(key, obj) {
    try { global.localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {}
  }

  function getList() {
    return ns.SutraCommentaries || [];
  }

  function findSutra(idOrEntry) {
    if (!idOrEntry) return null;
    var list = getList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].cardId === idOrEntry || list[i].entryId === idOrEntry) return list[i];
    }
    return null;
  }

  function markAsRead(cardId) {
    var map = loadJson(READ_KEY, {});
    map[cardId] = true;
    saveJson(READ_KEY, map);
  }

  function getSavedBookPos(entryId) {
    var map = loadJson(BOOK_POS_KEY, {});
    return map[entryId] || { bookIdx: 0, chapterIdx: 0 };
  }

  function saveBookPos(entryId, bookIdx, chapterIdx) {
    var map = loadJson(BOOK_POS_KEY, {});
    map[entryId] = { bookIdx: bookIdx, chapterIdx: chapterIdx };
    saveJson(BOOK_POS_KEY, map);
  }

  function escapeHtml(str) {
    return String(str || '')
 .replace(/&/g, '&amp;')
 .replace(/</g, '&lt;')
 .replace(/>/g, '&gt;')
 .replace(/"/g, '&quot;');
  }

  function stripAccents(str) {
    var s = String(str || '').toLowerCase();
    if (s.normalize) {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return s.replace(/đ/g, 'd');
  }

  function loadBookBundle(entryId) {
    ns.SutraBooks = ns.SutraBooks || {};
    if (ns.SutraBooks[entryId]) {
      return Promise.resolve(ns.SutraBooks[entryId]);
    }
    if (bookScriptPromises[entryId]) {
      return bookScriptPromises[entryId];
    }
    bookScriptPromises[entryId] = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = 'js/books/' + encodeURIComponent(entryId) + '.js';
      script.async = true;
      script.onload = function () {
        if (ns.SutraBooks && ns.SutraBooks[entryId]) {
          resolve(ns.SutraBooks[entryId]);
        } else {
          reject(new Error('Không tìm thấy dữ liệu sách sau khi tải.'));
        }
      };
      script.onerror = function () {
        delete bookScriptPromises[entryId];
        reject(new Error('Không thể tải tệp js/books/' + entryId + '.js'));
      };
      document.head.appendChild(script);
    });
    return bookScriptPromises[entryId];
  }

  function ensureOverlay() {
    var el = document.getElementById('sutra-reader-overlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'sutra-reader-overlay';
    el.className = 'sr-overlay hud-interactive';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.addEventListener('click', function (e) {
      if (e.target === el) close();
    });
    document.body.appendChild(el);
    return el;
  }

  function onKeyDown(e) {
    if (!state.isOpen) return;
    if (e.key === 'Escape') close();
  }

  function enterReadingPowerSave() {
    document.body.classList.add('sutra-reading-mode');
    var hoverLabel = document.getElementById('hover-label');
    if (hoverLabel) hoverLabel.style.display = 'none';
    if (ns.Three && ns.Three.pause) {
      ns.Three.pause();
    }
  }

  function exitReadingPowerSave() {
    document.body.classList.remove('sutra-reading-mode');
    if (ns.Three && ns.Three.resume) {
      ns.Three.resume();
    }
  }

  function open(cardIdOrEntry, tab) {
    state.isOpen = true;
    state.tocOpenMobile = false;
    state.chapterSearch = '';
    state.bookError = '';
    enterReadingPowerSave();
    if (cardIdOrEntry) {
      var found = findSutra(cardIdOrEntry);
      if (found) {
        state.view = 'article';
        state.currentCardId = found.cardId;
        var pos = getSavedBookPos(found.entryId);
        state.activeBookIdx = pos.bookIdx || 0;
        state.activeChapterIdx = pos.chapterIdx || 0;
        if (tab === 'books') {
          state.readMode = 'books';
          saveStr(MODE_KEY, 'books');
        } else if (tab && TAB_ALIAS[tab]) {
          state.activeTab = TAB_ALIAS[tab];
        } else {
          state.activeTab = 'origin';
        }
        markAsRead(found.cardId);
      } else {
        state.view = 'library';
        state.currentCardId = null;
      }
    } else {
      state.view = 'library';
      state.currentCardId = null;
    }
    document.addEventListener('keydown', onKeyDown);
    render();
  }

  function close() {
    state.isOpen = false;
    document.removeEventListener('keydown', onKeyDown);
    var el = document.getElementById('sutra-reader-overlay');
    if (el && el.parentNode) el.parentNode.removeChild(el);
    exitReadingPowerSave();
  }

  function render() {
    if (!state.isOpen) return;
    var overlay = ensureOverlay();
    if (state.view === 'library') {
      renderLibrary(overlay);
    } else {
      renderArticle(overlay);
    }
  }

  function matchesQuery(s, qRaw, qNorm) {
    if (!qRaw) return true;
    var booksText = (s.booksMeta || []).map(function (b) { return b.title + ' ' + b.author; }).join(' ');
    var hayRaw = (s.title + ' ' + s.paliSanskrit + ' ' + s.group + ' ' + s.tagline + ' ' + booksText + ' ' + (s.searchText || '')).toLowerCase();
    return hayRaw.indexOf(qRaw) !== -1 || stripAccents(hayRaw).indexOf(qNorm) !== -1;
  }

  function getBadgeClass(vehicle) {
    if (vehicle === 'tieu-thua') return 'sr-badge tieu-thua';
    if (vehicle === 'luan-thu') return 'sr-badge luan-thu';
    return 'sr-badge dai-thua';
  }

  function renderLibrary(overlay) {
    var list = getList();
    var coreList = list.filter(function (s) { return s.vehicle !== 'luan-thu'; });
    var luanList = list.filter(function (s) { return s.vehicle === 'luan-thu'; });
    var tieuCount = coreList.filter(function (s) { return s.vehicle === 'tieu-thua'; }).length;
    var daiCount = coreList.filter(function (s) { return s.vehicle === 'dai-thua'; }).length;
    var coreCount = coreList.length;
    var luanCount = luanList.length;
    var totalCommentaryWords = list.reduce(function (acc, s) { return acc + (s.wordCount || 0); }, 0);
    var totalBookWords = list.reduce(function (acc, s) { return acc + (s.bookTotalWords || 0); }, 0);
    var totalBooks = list.reduce(function (acc, s) { return acc + ((s.booksMeta && s.booksMeta.length) || 0); }, 0);
    var grandWords = totalCommentaryWords + totalBookWords;
    var readMap = loadJson(READ_KEY, {});
    var coreReadCount = coreList.filter(function (s) { return readMap[s.cardId]; }).length;
    var qRaw = (state.search || '').trim().toLowerCase();
    var qNorm = stripAccents(qRaw);

    var filtered = list.filter(function (s) {
      if (state.filter === 'all' && s.vehicle === 'luan-thu') return false;
      if (state.filter === 'tieu-thua' && s.vehicle !== 'tieu-thua') return false;
      if (state.filter === 'dai-thua' && s.vehicle !== 'dai-thua') return false;
      if (state.filter === 'luan-thu' && s.vehicle !== 'luan-thu') return false;
      return matchesQuery(s, qRaw, qNorm);
    });

    var luanMatchCount = (qRaw && state.filter !== 'luan-thu') ? luanList.filter(function (s) { return matchesQuery(s, qRaw, qNorm); }).length : 0;

    var refBannerHtml = state.filter === 'luan-thu'
      ? '<div class="sr-ref-banner">' +
        '<div class="sr-ref-banner-title">📜 Khu Vực Tham Khảo Mở Rộng — Luận Thư Kinh Điển (' + luanCount + ' bộ)</div>' +
        '<p class="sr-ref-banner-desc">Tập hợp các bộ Luận thư kinh điển của chư Tổ sư &amp; Luận sư (Phật Âm, Na-tiên, Mã Minh, Long Thọ, Thế Thân, Tịch Thiên, Vua Trần Thái Tông). Khu vực này được đặt tách riêng hoàn toàn để không làm phân tán khỏi <strong>' + coreCount + ' bộ Kinh Cốt Lõi</strong>.</p>' +
        '</div>'
      : '';

    var crossHintHtml = luanMatchCount > 0
      ? '<div class="sr-cross-hint"><span>💡 Có <strong>' + luanMatchCount + '</strong> kết quả phù hợp trong mục riêng <strong>Luận Thư Tham Khảo</strong>.</span><button type="button" class="sr-cross-hint-btn" data-filter="luan-thu">Mở Luận Thư →</button></div>'
      : '';

    function renderCardHtml(s) {
      var badgeCls = getBadgeClass(s.vehicle);
      var readBadge = readMap[s.cardId] ? '<span class="sr-read-tag">✓ Đã mở đọc</span>' : '';
      var bCount = (s.booksMeta && s.booksMeta.length) || 0;
      var bookPill = bCount > 0
        ? '<div class="sr-lib-book-row">' +
 '<span class="sr-book-pill">📚 ' + bCount + ' sách PDF toàn văn (' + (s.bookTotalChapters || 0) + ' chương • ~' + (s.bookTotalWords || 0).toLocaleString('vi-VN') + ' từ)</span>' +
 '<button type="button" class="sr-book-quick-btn" data-open-sutra-books="' + s.cardId + '">Đọc sách →</button>' +
 '</div>'
 : '';
      return '<article class="sr-lib-card' + (s.vehicle === 'luan-thu' ? ' sr-card-ref' : '') + '" data-open-sutra="' + s.cardId + '">' +
 '<div class="sr-lib-card-top">' +
 '<span class="sr-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
 '<span class="' + badgeCls + '">' + escapeHtml(s.vehicleLabel) + '</span>' +
          readBadge +
 '</div>' +
 '<h3 class="sr-lib-title">' + escapeHtml(s.title) + '</h3>' +
 '<div class="sr-lib-sub">' + escapeHtml(s.paliSanskrit) + '</div>' +
 '<p class="sr-lib-tagline">' + escapeHtml(s.tagline) + '</p>' +
        bookPill +
 '<div class="sr-lib-foot">' +
 '<span class="sr-lib-meta">📖 Giảng giải 10 chương (~' + (s.wordCount || 0).toLocaleString('vi-VN') + ' từ)</span>' +
 '<span class="sr-lib-cta">Đọc chuyên sâu →</span>' +
 '</div>' +
 '</article>';
    }

    var bodyGridHtml = '';
    if (state.filter === 'all' && !qRaw) {
      var stages = [];
      var stageMap = {};
      filtered.forEach(function (s) {
        var sid = s.stage || 'stage-other';
        if (!stageMap[sid]) {
          stageMap[sid] = { id: sid, title: s.stageTitle || 'Kinh Cốt Lõi', desc: s.stageDesc || '', items: [] };
          stages.push(stageMap[sid]);
        }
        stageMap[sid].items.push(s);
      });
      var stageJumpHtml = '<div class="sr-stage-jumpbar">' +
        '<span class="sr-stage-jump-label">🗺️ Lộ trình tu học từ Zero:</span>' +
        stages.map(function (st, i) {
          var shortLbl = st.title.split(':')[0];
          return '<button type="button" class="sr-stage-chip" data-jump-stage="' + st.id + '">' + escapeHtml(shortLbl) + ' (' + st.items.length + ')</button>';
        }).join('') +
        '</div>';
      bodyGridHtml = stageJumpHtml + stages.map(function (st) {
        var stRead = st.items.filter(function (x) { return readMap[x.cardId]; }).length;
        return '<section class="sr-stage-section" id="sr-sec-' + st.id + '">' +
          '<div class="sr-stage-head">' +
            '<div class="sr-stage-head-row">' +
              '<h3 class="sr-stage-title">' + escapeHtml(st.title) + '</h3>' +
              '<span class="sr-stage-progress">' + stRead + '/' + st.items.length + ' bài đã mở</span>' +
            '</div>' +
            (st.desc ? '<p class="sr-stage-desc">' + escapeHtml(st.desc) + '</p>' : '') +
          '</div>' +
          '<div class="sr-lib-grid">' + st.items.map(renderCardHtml).join('') + '</div>' +
        '</section>';
      }).join('');
    } else {
      var cardsHtml = filtered.map(renderCardHtml).join('');
      bodyGridHtml = '<div class="sr-lib-grid">' +
        (cardsHtml || '<p class="sr-empty">Không tìm thấy bài giảng giải phù hợp với từ khóa này.</p>') +
        '</div>';
    }

    overlay.innerHTML =
 '<div class="sr-modal sr-modal-lib">' +
 '<header class="sr-header">' +
 '<div>' +
 '<h2 class="sr-main-title">📖 Thư Viện Giảng Giải Kinh Điển &amp; Tủ Sách PDF Toàn Văn</h2>' +
 '<p class="sr-main-sub">Hệ <strong>' + coreCount + ' Kinh Cốt Lõi</strong> (' + tieuCount + ' Tiểu Thừa • ' + daiCount + ' Đại Thừa) + mục riêng <strong>' + luanCount + ' Luận Thư Tham Khảo</strong> • ' + totalBooks + ' sách PDF toàn văn (~' + grandWords.toLocaleString('vi-VN') + ' từ) • Đã đọc ' + coreReadCount + '/' + coreCount + ' kinh cốt lõi</p>' +
 '</div>' +
 '<button class="hud-btn sr-close-btn" id="sr-btn-close" type="button">✕ Đóng</button>' +
 '</header>' +
 '<div class="sr-lib-controls">' +
 '<div class="sr-filter-pills">' +
 '<button class="sr-pill' + (state.filter === 'all' ? ' active' : '') + '" data-filter="all">⭐ Kinh Cốt Lõi (' + coreCount + ')</button>' +
 '<button class="sr-pill' + (state.filter === 'tieu-thua' ? ' active' : '') + '" data-filter="tieu-thua">🌿 Tiểu Thừa (' + tieuCount + ')</button>' +
 '<button class="sr-pill' + (state.filter === 'dai-thua' ? ' active' : '') + '" data-filter="dai-thua">🪷 Đại Thừa (' + daiCount + ')</button>' +
 '<span class="sr-pill-divider" aria-hidden="true"></span>' +
 '<button class="sr-pill sr-pill-ref' + (state.filter === 'luan-thu' ? ' active' : '') + '" data-filter="luan-thu">📜 Luận Thư Tham Khảo (' + luanCount + ')</button>' +
 '</div>' +
 '<input type="search" id="sr-search-input" class="sr-search" placeholder="Tìm không dấu hoặc có dấu: dia tang, pho mon, thanh tinh dao..." value="' + escapeHtml(state.search) + '" />' +
 '</div>' +
 '<div class="sr-lib-scroll">' +
        refBannerHtml +
        crossHintHtml +
        bodyGridHtml +
 '</div>' +
 '</div>';

    document.getElementById('sr-btn-close').addEventListener('click', close);
    overlay.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filter = btn.getAttribute('data-filter');
        if (ns.Audio) ns.Audio.wood();
        renderLibrary(overlay);
      });
    });

    overlay.querySelectorAll('[data-jump-stage]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sid = btn.getAttribute('data-jump-stage');
        var sec = document.getElementById('sr-sec-' + sid);
        var sc = overlay.querySelector('.sr-lib-scroll');
        if (sec && sc) {
          if (ns.Audio) ns.Audio.wood();
          sc.scrollTo({ top: Math.max(0, sec.offsetTop - 16), behavior: 'smooth' });
        }
      });
    });

    var searchEl = document.getElementById('sr-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.search = searchEl.value;
        var pos = searchEl.selectionStart;
        renderLibrary(overlay);
        var nextInput = document.getElementById('sr-search-input');
        if (nextInput) {
          nextInput.focus();
          try { nextInput.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }

    overlay.querySelectorAll('[data-open-sutra-books]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var cid = btn.getAttribute('data-open-sutra-books');
        if (ns.Audio) ns.Audio.chime();
        open(cid, 'books');
      });
    });

    overlay.querySelectorAll('[data-open-sutra]').forEach(function (card) {
      card.addEventListener('click', function () {
        var cid = card.getAttribute('data-open-sutra');
        if (ns.Audio) ns.Audio.chime();
        if (state.readMode === 'books') {
          state.readMode = 'full';
          saveStr(MODE_KEY, 'full');
        }
        open(cid, 'origin');
      });
    });
  }

  function buildPracticeChecklist(sutra) {
    var steps = sutra.practiceSteps || [];
    if (!steps.length) return '';
    var allChecks = loadJson(CHECK_KEY, {});
    var doneMap = allChecks[sutra.cardId] || {};
    var doneCnt = 0;
    var itemsHtml = steps.map(function (st, idx) {
      var checked = !!doneMap[idx];
      if (checked) doneCnt++;
      return '<label class="sr-check-item' + (checked ? ' checked' : '') + '">' +
 '<input type="checkbox" data-check-idx="' + idx + '"' + (checked ? ' checked' : '') + ' />' +
 '<span>' + escapeHtml(st) + '</span>' +
 '</label>';
    }).join('');
    return '<div class="sr-checklist-box">' +
 '<div class="sr-checklist-head">' +
 '<strong>🧘 Bảng theo dõi thực hành (' + doneCnt + '/' + steps.length + ')</strong>' +
 '<span>Lưu tự động trên máy của bạn</span>' +
 '</div>' +
 '<div class="sr-checklist-items">' + itemsHtml + '</div>' +
 '</div>';
  }

  function buildBooksBanner(sutra) {
    var booksMeta = sutra.booksMeta || [];
    if (!booksMeta.length) return '';
    var rows = booksMeta.map(function (b, idx) {
      return '<div class="sr-banner-book-item">' +
 '<div class="sr-banner-book-info">' +
 '<div class="sr-banner-book-title">📘 ' + escapeHtml(b.title) + '</div>' +
 '<div class="sr-banner-book-meta">' + escapeHtml(b.author) + ' • ' + escapeHtml(b.source) + ' • ' + b.pages + ' trang • ' + b.chapterCount + ' chương • ~' + (b.wordCount || 0).toLocaleString('vi-VN') + ' từ</div>' +
 '</div>' +
 '<button type="button" class="btn btn-primary sr-banner-open-btn" data-open-book-idx="' + idx + '">Đọc toàn văn →</button>' +
 '</div>';
    }).join('');

    return '<div class="sr-books-banner">' +
 '<div class="sr-books-banner-head">' +
 '<strong>📚 Sách PDF Giảng Giải Toàn Văn Tích Hợp Trực Tiếp (' + booksMeta.length + ' cuốn • ~' + (sutra.bookTotalWords || 0).toLocaleString('vi-VN') + ' từ)</strong>' +
 '<span>Toàn bộ nội dung sách đã được chuyển trực tiếp vào ứng dụng — đọc trọn bộ từng chương ngay tại đây, không cần tải PDF.</span>' +
 '</div>' +
 '<div class="sr-books-banner-list">' + rows + '</div>' +
 '</div>';
  }

  function renderArticle(overlay) {
    var list = getList();
    var sutra = findSutra(state.currentCardId);
    if (!sutra) {
      state.view = 'library';
      renderLibrary(overlay);
      return;
    }

    var isRef = sutra.vehicle === 'luan-thu';
    var sectionList = list.filter(function (item) { return isRef ? item.vehicle === 'luan-thu' : item.vehicle !== 'luan-thu'; });
    var idx = sectionList.indexOf(sutra);
    var prevSutra = idx > 0 ? sectionList[idx - 1] : null;
    var nextSutra = idx < sectionList.length - 1 ? sectionList[idx + 1] : null;
    var badgeCls = getBadgeClass(sutra.vehicle);
    var hasBooks = sutra.booksMeta && sutra.booksMeta.length > 0;

    // Trigger lazy load if in 'books' mode and not loaded yet
    var loadedBooks = (ns.SutraBooks && ns.SutraBooks[sutra.entryId]) || null;
    if (state.readMode === 'books' && hasBooks && !loadedBooks && !state.bookLoading && !state.bookError) {
      state.bookLoading = true;
      loadBookBundle(sutra.entryId).then(function () {
        state.bookLoading = false;
        state.bookError = '';
        if (state.isOpen && state.currentCardId === sutra.cardId) {
          renderArticle(overlay);
        }
      }).catch(function (err) {
        state.bookLoading = false;
        state.bookError = err && err.message ? err.message : 'Lỗi tải sách.';
        if (state.isOpen && state.currentCardId === sutra.cardId) {
          renderArticle(overlay);
        }
      });
    }

    var sidebarHeaderTitle = state.readMode === 'books' ? '📚 Mục lục Sách PDF' : '📑 Mục lục 10 chương';
    var tocHtml = '';
    var bodyHtml = '';
    var subBarHtml = '';
    var footerFileNote = sutra.file;

    if (state.readMode === 'books') {
      if (!hasBooks) {
        bodyHtml = '<p class="sr-empty">Chưa có sách PDF toàn văn cho kinh này.</p>';
      } else if (state.bookLoading || !loadedBooks) {
        if (state.bookError) {
          bodyHtml = '<div class="sr-book-status sr-book-error">⚠️ ' + escapeHtml(state.bookError) + '</div>';
        } else {
          bodyHtml = '<div class="sr-book-status">⏳ Đang nạp toàn văn sách PDF giảng giải (' + (sutra.bookTotalWords || 0).toLocaleString('vi-VN') + ' từ)...</div>';
        }
      } else {
        if (state.activeBookIdx >= loadedBooks.length) state.activeBookIdx = 0;
        var book = loadedBooks[state.activeBookIdx];
        var chapters = book.chapters || [];
        if (state.activeChapterIdx >= chapters.length) state.activeChapterIdx = 0;
        var ch = chapters[state.activeChapterIdx];
        footerFileNote = book.mdFile || sutra.file;

        // Book switcher bar
        subBarHtml = '<div class="sr-book-switcher">' +
          loadedBooks.map(function (b, bIdx) {
            return '<button type="button" class="sr-tab-btn' + (bIdx === state.activeBookIdx ? ' active' : '') + '" data-select-book="' + bIdx + '">' +
 '📘 ' + escapeHtml(b.title) + ' (' + b.chapters.length + ' chương • ~' + (b.wordCount || 0).toLocaleString('vi-VN') + ' từ)' +
 '</button>';
          }).join('') +
 '</div>';

        // Sidebar chapter list with accent-insensitive search
        var cqRaw = (state.chapterSearch || '').trim().toLowerCase();
        var cqNorm = stripAccents(cqRaw);
        var filteredCh = chapters.map(function (c, cIdx) { return { ch: c, idx: cIdx }; }).filter(function (item) {
          if (!cqRaw) return true;
          var t = item.ch.title.toLowerCase();
          return t.indexOf(cqRaw) !== -1 || stripAccents(t).indexOf(cqNorm) !== -1;
        });

        tocHtml = '<div class="sr-ch-search-wrap">' +
 '<input type="search" id="sr-ch-search" class="sr-ch-search" placeholder="Lọc nhanh chương..." value="' + escapeHtml(state.chapterSearch) + '" />' +
 '</div>' +
          filteredCh.map(function (item) {
            var activeCls = item.idx === state.activeChapterIdx ? ' active-ch' : '';
            return '<button type="button" class="sr-toc-item level-2 in-view' + activeCls + '" data-select-chapter="' + item.idx + '">' +
 '<span>' + escapeHtml(item.ch.title) + '</span>' +
 '<small class="sr-ch-wc">~' + (item.ch.wordCount || 0).toLocaleString('vi-VN') + ' từ</small>' +
 '</button>';
          }).join('');

        var chNavBar = '<div class="sr-ch-nav">' +
          (state.activeChapterIdx > 0
            ? '<button type="button" class="hud-btn" data-select-chapter="' + (state.activeChapterIdx - 1) + '">← Chương trước</button>'
 : '<span></span>') +
 '<span class="sr-ch-counter">Chương ' + (state.activeChapterIdx + 1) + ' / ' + chapters.length + '</span>' +
          (state.activeChapterIdx < chapters.length - 1
            ? '<button type="button" class="btn btn-primary" data-select-chapter="' + (state.activeChapterIdx + 1) + '">Chương tiếp theo →</button>'
 : '<span></span>') +
 '</div>';

        bodyHtml =
 '<div class="sr-book-header-card">' +
 '<div class="sr-book-header-kicker">📘 SÁCH GIẢNG GIẢI TOÀN VĂN (ĐỌC TRỰC TIẾP TRONG ỨNG DỤNG)</div>' +
 '<h2 class="sr-book-header-title">' + escapeHtml(book.title) + '</h2>' +
 '<div class="sr-book-header-meta">' +
 '<span>✍️ ' + escapeHtml(book.author) + '</span>' +
 '<span>🏛️ Nguồn: ' + escapeHtml(book.source) + '</span>' +
 '<span>📄 ' + book.pages + ' trang • ' + chapters.length + ' chương • ~' + (book.wordCount || 0).toLocaleString('vi-VN') + ' từ</span>' +
 '</div>' +
 '</div>' +
          chNavBar +
 '<section class="sr-section sr-book-chapter">' +
 '<h2 class="sr-h2">' + escapeHtml(ch.title) + '</h2>' +
            ch.html +
 '</section>' +
          chNavBar;
      }
    } else {
      tocHtml = (sutra.toc || []).map(function (item) {
        var isInActiveTab = state.readMode === 'full' || item.tab === state.activeTab;
        var cls = 'sr-toc-item level-' + item.level + (isInActiveTab ? ' in-view' : '');
        return '<button type="button" class="' + cls + '" data-toc-id="' + item.id + '" data-toc-tab="' + item.tab + '">' +
          escapeHtml(item.title) +
 '</button>';
      }).join('');

      if (state.readMode === 'full') {
        bodyHtml =
          buildBooksBanner(sutra) +
          sutra.tabs.origin +
          sutra.tabs.deep +
          sutra.tabs.glossary +
          sutra.tabs.myths +
          buildPracticeChecklist(sutra) +
          sutra.tabs.practice +
          (sutra.tabs.qa || '') +
          (sutra.tabs.masters || '');
      } else {
        subBarHtml = '<nav class="sr-tabs-bar">' +
          TAB_DEFS.map(function (t) {
            return '<button type="button" class="sr-tab-btn' + (state.activeTab === t.key ? ' active' : '') + '" data-tab="' + t.key + '">' + t.label + '</button>';
          }).join('') +
 '</nav>';

        if (state.activeTab === 'practice') {
          bodyHtml = buildPracticeChecklist(sutra) + sutra.tabs.practice;
        } else if (state.activeTab === 'masters') {
          bodyHtml = buildBooksBanner(sutra) + (sutra.tabs.masters || '');
        } else {
          bodyHtml = sutra.tabs[state.activeTab] || sutra.tabs.origin;
        }
      }
    }

    var booksBtnLabel = hasBooks
      ? '📚 Sách PDF (' + sutra.booksMeta.length + ')'
 : '📚 Sách PDF';

    overlay.innerHTML =
 '<div class="sr-modal sr-modal-article">' +
 '<div class="sr-progress-track"><div class="sr-progress-bar" id="sr-progress-bar"></div></div>' +
 '<header class="sr-art-topbar">' +
 '<div class="sr-art-left">' +
 '<button type="button" class="hud-btn" id="sr-btn-back-lib">' + (isRef ? '← Luận Thư Tham Khảo (' + sectionList.length + ')' : '← Kinh Cốt Lõi (' + sectionList.length + ')') + '</button>' +
 '<button type="button" class="hud-btn sr-toc-toggle-mobile" id="sr-btn-toc-mobile">☰ Mục lục</button>' +
 '</div>' +
 '<div class="sr-art-tools">' +
 '<div class="sr-mode-switch">' +
 '<button type="button" class="sr-mode-btn' + (state.readMode === 'full' ? ' active' : '') + '" data-read-mode="full">📜 Toàn bài (10 ch)</button>' +
 '<button type="button" class="sr-mode-btn' + (state.readMode === 'tabs' ? ' active' : '') + '" data-read-mode="tabs">📑 Theo 7 phần</button>' +
              (hasBooks ? '<button type="button" class="sr-mode-btn sr-mode-books' + (state.readMode === 'books' ? ' active' : '') + '" data-read-mode="books">' + booksBtnLabel + '</button>' : '') +
 '</div>' +
 '<div class="sr-font-controls">' +
 '<button type="button" class="hud-btn" id="sr-font-dec" title="Giảm cỡ chữ">A-</button>' +
 '<button type="button" class="hud-btn" id="sr-font-inc" title="Tăng cỡ chữ">A+</button>' +
 '</div>' +
 '<button type="button" class="btn btn-primary sr-play-3d-btn" id="sr-btn-play-3d">🎮 Trải nghiệm →</button>' +
 '<button type="button" class="hud-btn sr-close-btn" id="sr-btn-close">✕</button>' +
 '</div>' +
 '</header>' +
        subBarHtml +
 '<div class="sr-art-layout">' +
 '<aside class="sr-toc-sidebar' + (state.tocOpenMobile ? ' open-mobile' : '') + '" id="sr-toc-sidebar">' +
 '<div class="sr-toc-header">' +
 '<span>' + sidebarHeaderTitle + '</span>' +
 '<button type="button" class="sr-toc-close-mobile" id="sr-toc-close-mobile">✕</button>' +
 '</div>' +
 '<div class="sr-toc-list">' + tocHtml + '</div>' +
 '</aside>' +
 '<main class="sr-art-scroll" id="sr-art-scroll">' +
 '<div class="sr-art-container" style="font-size:' + (state.fontScale * 100).toFixed(0) + '%">' +
 '<div class="sr-hero">' +
 '<div class="sr-hero-badges">' +
 '<span class="' + badgeCls + '">' + escapeHtml(sutra.vehicleLabel) + '</span>' +
                  (sutra.stageTitle ? '<span class="sr-stage-pill">' + escapeHtml(sutra.stageTitle.split(':')[0]) + '</span>' : '') +
 '<span class="sr-meta-pill">📖 Giảng giải: ~' + (sutra.wordCount || 0).toLocaleString('vi-VN') + ' từ</span>' +
                  (hasBooks ? '<span class="sr-meta-pill sr-meta-book-pill">📚 Sách PDF tích hợp: ~' + (sutra.bookTotalWords || 0).toLocaleString('vi-VN') + ' từ</span>' : '') +
 '</div>' +
 '<h1 class="sr-hero-title">' + escapeHtml(sutra.title) + '</h1>' +
 '<div class="sr-hero-pali">' + escapeHtml(sutra.group) + ' • ' + escapeHtml(sutra.paliSanskrit) + '</div>' +
 '<p class="sr-hero-tagline">' + escapeHtml(sutra.tagline) + '</p>' +
 '</div>' +
 '<div class="sr-content-body">' + bodyHtml + '</div>' +
 '<footer class="sr-art-footer">' +
 '<div class="sr-prev-next">' +
                  (prevSutra ? '<button type="button" class="hud-btn" data-jump-sutra="' + prevSutra.cardId + '">← ' + escapeHtml(prevSutra.shortTitle) + '</button>' : '<span></span>') +
                  (nextSutra ? '<button type="button" class="hud-btn" data-jump-sutra="' + nextSutra.cardId + '">' + escapeHtml(nextSutra.shortTitle) + ' →</button>' : '<span></span>') +
 '</div>' +
 '<div class="sr-file-note">Tài liệu gốc lưu tại: <code>' + escapeHtml(footerFileNote) + '</code></div>' +
 '</footer>' +
 '</div>' +
 '</main>' +
 '</div>' +
 '</div>';

    document.getElementById('sr-btn-close').addEventListener('click', close);
    document.getElementById('sr-btn-back-lib').addEventListener('click', function () {
      if (ns.Audio) ns.Audio.wood();
      if (isRef) state.filter = 'luan-thu';
      else if (state.filter === 'luan-thu') state.filter = 'all';
      state.view = 'library';
      renderLibrary(overlay);
    });

    var tocMobBtn = document.getElementById('sr-btn-toc-mobile');
    if (tocMobBtn) {
      tocMobBtn.addEventListener('click', function () {
        state.tocOpenMobile = !state.tocOpenMobile;
        var sb = document.getElementById('sr-toc-sidebar');
        if (sb) sb.classList.toggle('open-mobile', state.tocOpenMobile);
      });
    }
    var tocCloseMob = document.getElementById('sr-toc-close-mobile');
    if (tocCloseMob) {
      tocCloseMob.addEventListener('click', function () {
        state.tocOpenMobile = false;
        var sb = document.getElementById('sr-toc-sidebar');
        if (sb) sb.classList.remove('open-mobile');
      });
    }

    overlay.querySelectorAll('[data-read-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-read-mode');
        if (mode === state.readMode) return;
        state.readMode = mode;
        state.bookError = '';
        saveStr(MODE_KEY, mode);
        if (ns.Audio) ns.Audio.wood();
        renderArticle(overlay);
      });
    });

    overlay.querySelectorAll('[data-open-book-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bIdx = parseInt(btn.getAttribute('data-open-book-idx'), 10) || 0;
        state.activeBookIdx = bIdx;
        state.activeChapterIdx = 0;
        state.readMode = 'books';
        state.bookError = '';
        saveStr(MODE_KEY, 'books');
        saveBookPos(sutra.entryId, bIdx, 0);
        if (ns.Audio) ns.Audio.chime();
        renderArticle(overlay);
      });
    });

    overlay.querySelectorAll('[data-select-book]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bIdx = parseInt(btn.getAttribute('data-select-book'), 10) || 0;
        if (bIdx === state.activeBookIdx) return;
        state.activeBookIdx = bIdx;
        state.activeChapterIdx = 0;
        state.chapterSearch = '';
        saveBookPos(sutra.entryId, bIdx, 0);
        if (ns.Audio) ns.Audio.wood();
        renderArticle(overlay);
      });
    });

    overlay.querySelectorAll('[data-select-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cIdx = parseInt(btn.getAttribute('data-select-chapter'), 10) || 0;
        state.activeChapterIdx = cIdx;
        state.tocOpenMobile = false;
        saveBookPos(sutra.entryId, state.activeBookIdx, cIdx);
        if (ns.Audio) ns.Audio.wood();
        renderArticle(overlay);
        var sc = document.getElementById('sr-art-scroll');
        if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    var chSearchEl = document.getElementById('sr-ch-search');
    if (chSearchEl) {
      chSearchEl.addEventListener('input', function () {
        state.chapterSearch = chSearchEl.value;
        var pos = chSearchEl.selectionStart;
        renderArticle(overlay);
        var nextIn = document.getElementById('sr-ch-search');
        if (nextIn) {
          nextIn.focus();
          try { nextIn.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }

    overlay.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTab = btn.getAttribute('data-tab');
        if (ns.Audio) ns.Audio.wood();
        renderArticle(overlay);
      });
    });

    document.getElementById('sr-font-dec').addEventListener('click', function () {
      state.fontScale = Math.max(0.85, +(state.fontScale - 0.08).toFixed(2));
      saveStr(FONT_KEY, state.fontScale);
      var c = overlay.querySelector('.sr-art-container');
      if (c) c.style.fontSize = (state.fontScale * 100).toFixed(0) + '%';
    });
    document.getElementById('sr-font-inc').addEventListener('click', function () {
      state.fontScale = Math.min(1.35, +(state.fontScale + 0.08).toFixed(2));
      saveStr(FONT_KEY, state.fontScale);
      var c = overlay.querySelector('.sr-art-container');
      if (c) c.style.fontSize = (state.fontScale * 100).toFixed(0) + '%';
    });

    document.getElementById('sr-btn-play-3d').addEventListener('click', function () {
      if (ns.Audio) ns.Audio.chime();
      var r = sutra.route;
      var lb = sutra.lab;
      close();
      if (ns.App && ns.App.navigate && r) {
        ns.App.navigate(r, lb ? { lab: lb } : undefined);
      }
    });

    overlay.querySelectorAll('[data-toc-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-toc-id');
        var targetTab = btn.getAttribute('data-toc-tab');
        state.tocOpenMobile = false;
        if (state.readMode === 'tabs' && targetTab && targetTab !== state.activeTab) {
          state.activeTab = targetTab;
          renderArticle(overlay);
          setTimeout(function () { scrollToHeading(targetId); }, 40);
        } else {
          var sb = document.getElementById('sr-toc-sidebar');
          if (sb) sb.classList.remove('open-mobile');
          scrollToHeading(targetId);
        }
      });
    });

    overlay.querySelectorAll('[data-jump-sutra]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = btn.getAttribute('data-jump-sutra');
        if (ns.Audio) ns.Audio.chime();
        open(cid, state.readMode === 'books' ? 'books' : 'origin');
      });
    });

    overlay.querySelectorAll('[data-check-idx]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var idxStr = cb.getAttribute('data-check-idx');
        var allChecks = loadJson(CHECK_KEY, {});
        allChecks[sutra.cardId] = allChecks[sutra.cardId] || {};
        allChecks[sutra.cardId][idxStr] = cb.checked;
        saveJson(CHECK_KEY, allChecks);
        if (ns.Audio) ns.Audio.drop();
        var lbl = cb.closest('.sr-check-item');
        if (lbl) lbl.classList.toggle('checked', cb.checked);
        var head = overlay.querySelector('.sr-checklist-head strong');
        if (head) {
          var total = (sutra.practiceSteps || []).length;
          var cnt = Object.keys(allChecks[sutra.cardId]).filter(function (k) { return allChecks[sutra.cardId][k]; }).length;
          head.textContent = '🧘 Bảng theo dõi thực hành (' + cnt + '/' + total + ')';
        }
      });
    });

    var scrollEl = document.getElementById('sr-art-scroll');
    var progBar = document.getElementById('sr-progress-bar');
    if (scrollEl && progBar) {
      scrollEl.addEventListener('scroll', function () {
        var maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
        var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollEl.scrollTop / maxScroll) * 100)) : 0;
        progBar.style.width = pct.toFixed(1) + '%';
      });
    }
  }

  function scrollToHeading(targetId) {
    var scrollEl = document.getElementById('sr-art-scroll');
    var target = document.getElementById(targetId);
    if (!scrollEl || !target) return;
    var top = target.offsetTop - 20;
    scrollEl.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function syncContextOffset() {
    var wrap = document.getElementById('sutra-context-pill-wrap');
    if (!wrap) {
      document.documentElement.style.setProperty('--sr-context-offset', '0px');
      return;
    }
    var h = wrap.offsetHeight || 0;
    document.documentElement.style.setProperty('--sr-context-offset', h > 0 ? (h + 14) + 'px' : '0px');
  }

  global.addEventListener('resize', syncContextOffset);

  function updateContextButton(route, opts) {
    var old = document.getElementById('sutra-context-pill-wrap');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    if (!route || route === 'hub' || route === 'ban-do-kinh' || route === 'coi-the-gioi') {
      syncContextOffset();
      return;
    }

    var list = getList();
    var matches = list.filter(function (s) { return s.route === route && s.vehicle !== 'luan-thu'; });
    if (!matches.length) {
      syncContextOffset();
      return;
    }

    if (opts && opts.lab) {
      var exact = matches.filter(function (s) { return s.lab === opts.lab; });
      if (exact.length) matches = exact;
    }

    var wrap = document.createElement('div');
    wrap.id = 'sutra-context-pill-wrap';
    wrap.className = 'sr-context-wrap hud-interactive';

    matches.forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-btn sr-context-pill';
      btn.innerHTML = '📖 Giảng giải: <strong>' + escapeHtml(s.shortTitle) + '</strong>';
      btn.addEventListener('click', function () {
        if (ns.Audio) ns.Audio.wood();
        open(s.cardId, 'origin');
      });
      wrap.appendChild(btn);
    });

    document.body.appendChild(wrap);
    syncContextOffset();
    if (global.requestAnimationFrame) {
      global.requestAnimationFrame(syncContextOffset);
    }
  }

  ns.SutraReader = {
    open: open,
    close: close,
    isOpen: function () { return state.isOpen; },
    updateContextButton: updateContextButton
  };
})(window);
