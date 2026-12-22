(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  var DB_NAME = 'ChamDeNgo_TinhThuc_DB';
  var DB_VERSION = 1;
  var STORE_POSTS = 'posts';
  var STORE_AUDIO = 'audio_blobs';
  var USER_STATE_KEY = 'cham_de_ngo_tinh_thuc_user_v1';
  var SEED_DELETED_KEY = 'cham_de_ngo_tinh_thuc_hidden_seeds_v1';
  var CHANNEL_NAME = 'cham_de_ngo_tinh_thuc_sync';

  var dbPromise = null;
  var channel = null;

  try {
    if ('BroadcastChannel' in global) {
      channel = new global.BroadcastChannel(CHANNEL_NAME);
    }
  } catch (e) {}

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!global.indexedDB) {
        resolve(null);
        return;
      }
      var req = global.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_POSTS)) {
          db.createObjectStore(STORE_POSTS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_AUDIO)) {
          db.createObjectStore(STORE_AUDIO, { keyPath: 'id' });
        }
      };
      req.onsuccess = function (e) { resolve(e.target.result); };
      req.onerror = function () { resolve(null); };
    });
    return dbPromise;
  }

  function getHiddenSeeds() {
    try {
      var raw = global.localStorage.getItem(SEED_DELETED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function setHiddenSeeds(list) {
    try {
      global.localStorage.setItem(SEED_DELETED_KEY, JSON.stringify(list || []));
    } catch (e) {}
  }

  function notifySync(action) {
    try {
      if (channel) channel.postMessage({ type: 'sync', action: action, ts: Date.now() });
      global.localStorage.setItem('cham_de_ngo_tinh_thuc_ping', String(Date.now()));
    } catch (e) {}
  }

  function onSync(callback) {
    if (typeof callback !== 'function') return function () {};
    function handleChannel(e) {
      if (e && e.data && e.data.type === 'sync') callback(e.data);
    }
    function handleStorage(e) {
      if (e && e.key === 'cham_de_ngo_tinh_thuc_ping') callback({ type: 'sync' });
    }
    if (channel) channel.addEventListener('message', handleChannel);
    global.addEventListener('storage', handleStorage);
    return function () {
      if (channel) channel.removeEventListener('message', handleChannel);
      global.removeEventListener('storage', handleStorage);
    };
  }

  function getAllCustomPosts() {
    return openDB().then(function (db) {
      if (!db) return [];
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_POSTS, 'readonly');
        var store = tx.objectStore(STORE_POSTS);
        var req = store.getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { resolve([]); };
      });
    });
  }

  function getAllPosts(includeDrafts) {
    return getAllCustomPosts().then(function (customPosts) {
      var hiddenSeeds = getHiddenSeeds();
      var seedList = (ns.TinhThucSeed || []).filter(function (s) {
        return hiddenSeeds.indexOf(s.id) === -1;
      });

      var map = {};
      seedList.forEach(function (item) {
        map[item.id] = Object.assign({ isSeed: true }, item);
      });
      customPosts.forEach(function (item) {
        map[item.id] = Object.assign({ isSeed: false }, item);
      });

      var merged = Object.keys(map).map(function (k) { return map[k]; });
      if (!includeDrafts) {
        merged = merged.filter(function (p) { return p.status !== 'draft'; });
      }
      merged.sort(function (a, b) {
        if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
        var da = String(a.date || '');
        var db = String(b.date || '');
        if (db !== da) return db.localeCompare(da);
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      return merged;
    });
  }

  function savePost(post, audioBlob) {
    return openDB().then(function (db) {
      if (!db) throw new Error('Trình duyệt không hỗ trợ IndexedDB.');

      var cleanPost = Object.assign({
        id: 'tt-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        title: '',
        cadence: 'daily',
        topic: 'Tỉnh giác',
        date: new Date().toISOString().slice(0, 10),
        pinned: false,
        status: 'published',
        author: 'Tỉnh Thức Mỗi Ngày',
        coverTheme: 'sunrise',
        quote: '',
        content: '',
        reflection: '',
        audioUrl: '',
        audioBlobId: '',
        audioName: '',
        audioDuration: '',
        createdAt: Date.now(),
        updatedAt: Date.now()
      }, post);

      cleanPost.updatedAt = Date.now();

      // If this post was a hidden seed, unhide it
      var hidden = getHiddenSeeds();
      var hIdx = hidden.indexOf(cleanPost.id);
      if (hIdx !== -1) {
        hidden.splice(hIdx, 1);
        setHiddenSeeds(hidden);
      }

      var saveAudioPromise = Promise.resolve();
      if (audioBlob) {
        var blobId = cleanPost.audioBlobId || ('aud-' + cleanPost.id);
        cleanPost.audioBlobId = blobId;
        saveAudioPromise = new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_AUDIO, 'readwrite');
          tx.objectStore(STORE_AUDIO).put({
            id: blobId,
            blob: audioBlob,
            type: audioBlob.type || 'audio/mpeg',
            name: cleanPost.audioName || 'audio.mp3',
            updatedAt: Date.now()
          });
          tx.oncomplete = resolve;
          tx.onerror = reject;
        });
      }

      // If pinned is true, unpin other custom posts so only one spotlight is pinned
      var unpinPromise = Promise.resolve();
      if (cleanPost.pinned) {
        unpinPromise = getAllPosts(true).then(function (all) {
          var others = all.filter(function (p) { return p.id !== cleanPost.id && p.pinned; });
          if (!others.length) return;
          return new Promise(function (resolve) {
            var tx = db.transaction(STORE_POSTS, 'readwrite');
            var store = tx.objectStore(STORE_POSTS);
            others.forEach(function (o) {
              var updated = Object.assign({}, o, { pinned: false, updatedAt: Date.now() });
              delete updated.isSeed;
              store.put(updated);
            });
            tx.oncomplete = resolve;
            tx.onerror = resolve;
          });
        });
      }

      return Promise.all([saveAudioPromise, unpinPromise]).then(function () {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_POSTS, 'readwrite');
          var toStore = Object.assign({}, cleanPost);
          delete toStore.isSeed;
          tx.objectStore(STORE_POSTS).put(toStore);
          tx.oncomplete = function () {
            notifySync('save');
            resolve(cleanPost);
          };
          tx.onerror = reject;
        });
      });
    });
  }

  function deletePost(id) {
    return openDB().then(function (db) {
      var isSeed = (ns.TinhThucSeed || []).some(function (s) { return s.id === id; });
      if (isSeed) {
        var hidden = getHiddenSeeds();
        if (hidden.indexOf(id) === -1) {
          hidden.push(id);
          setHiddenSeeds(hidden);
        }
      }
      if (!db) {
        notifySync('delete');
        return;
      }
      return new Promise(function (resolve) {
        var tx = db.transaction([STORE_POSTS, STORE_AUDIO], 'readwrite');
        tx.objectStore(STORE_POSTS).delete(id);
        tx.objectStore(STORE_AUDIO).delete('aud-' + id);
        tx.oncomplete = function () {
          notifySync('delete');
          resolve();
        };
        tx.onerror = function () {
          notifySync('delete');
          resolve();
        };
      });
    });
  }

  function getAudioBlob(blobId) {
    if (!blobId) return Promise.resolve(null);
    return openDB().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_AUDIO, 'readonly');
        var req = tx.objectStore(STORE_AUDIO).get(blobId);
        req.onsuccess = function () {
          resolve(req.result ? req.result.blob : null);
        };
        req.onerror = function () { resolve(null); };
      });
    });
  }

  function resolveAudioSource(post) {
    if (!post) return Promise.resolve(null);
    if (post.audioBlobId) {
      return getAudioBlob(post.audioBlobId).then(function (blob) {
        if (blob) {
          return {
            src: URL.createObjectURL(blob),
            isObjectUrl: true,
            name: post.audioName || 'Âm thanh đã tải lên'
          };
        }
        if (post.audioUrl) {
          return { src: post.audioUrl, isObjectUrl: false, name: post.audioName || 'Audio' };
        }
        return null;
      });
    }
    if (post.audioUrl) {
      return Promise.resolve({ src: post.audioUrl, isObjectUrl: false, name: post.audioName || 'Audio' });
    }
    return Promise.resolve(null);
  }

  // ==================== USER READING PROGRESS (STREAKS, BOOKMARKS, REFLECTIONS) ====================
  function loadUserState() {
    try {
      var raw = global.localStorage.getItem(USER_STATE_KEY);
      if (!raw) {
        return { readIds: [], savedIds: [], activeDays: [], reflections: {}, fontSize: 18 };
      }
      return Object.assign({ readIds: [], savedIds: [], activeDays: [], reflections: {}, fontSize: 18 }, JSON.parse(raw));
    } catch (e) {
      return { readIds: [], savedIds: [], activeDays: [], reflections: {}, fontSize: 18 };
    }
  }

  function saveUserState(st) {
    try { global.localStorage.setItem(USER_STATE_KEY, JSON.stringify(st)); } catch (e) {}
  }

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function markRead(postId) {
    var st = loadUserState();
    if (st.readIds.indexOf(postId) === -1) st.readIds.push(postId);
    var t = todayStr();
    if (st.activeDays.indexOf(t) === -1) st.activeDays.push(t);
    saveUserState(st);
    return st;
  }

  function toggleSaved(postId) {
    var st = loadUserState();
    var idx = st.savedIds.indexOf(postId);
    var saved = false;
    if (idx === -1) {
      st.savedIds.push(postId);
      saved = true;
    } else {
      st.savedIds.splice(idx, 1);
      saved = false;
    }
    saveUserState(st);
    return { saved: saved, state: st };
  }

  function saveReflection(postId, text) {
    var st = loadUserState();
    var trimmed = (text || '').trim();
    if (trimmed) {
      st.reflections[postId] = {
        text: trimmed,
        date: new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      };
      var t = todayStr();
      if (st.activeDays.indexOf(t) === -1) st.activeDays.push(t);
    } else {
      delete st.reflections[postId];
    }
    saveUserState(st);
    return st;
  }

  function setFontSize(size) {
    var st = loadUserState();
    st.fontSize = Math.max(15, Math.min(24, Number(size) || 18));
    saveUserState(st);
    return st.fontSize;
  }

  function getStreakCount() {
    var st = loadUserState();
    var days = (st.activeDays || []).slice().sort().reverse();
    if (!days.length) return 0;
    var streak = 0;
    var cur = new Date();
    cur.setHours(0, 0, 0, 0);

    function fmt(dt) {
      return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
    }

    // Allow streak to start from today or yesterday
    if (days.indexOf(fmt(cur)) === -1) {
      cur.setDate(cur.getDate() - 1);
      if (days.indexOf(fmt(cur)) === -1) return 0;
    }
    while (days.indexOf(fmt(cur)) !== -1) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    }
    return streak;
  }

  // ==================== EXPORT / IMPORT FOR DEPLOYMENT ====================
  function exportAsSeedJs() {
    return getAllPosts(true).then(function (posts) {
      var clean = posts.map(function (p) {
        var copy = Object.assign({}, p);
        delete copy.isSeed;
        // Audio blobs stored locally can't be embedded directly in JS file cleanly without huge size;
        // keep audioUrl if set, and remind user to place local mp3 into ./audio/tinh-thuc/
        if (copy.audioBlobId && !copy.audioUrl) {
          copy.audioUrl = copy.audioName ? ('./audio/tinh-thuc/' + copy.audioName) : '';
        }
        delete copy.audioBlobId;
        return copy;
      });
      return '(function (global) {\n' +
        '  var ns = global.ChamDeNgo = global.ChamDeNgo || {};\n' +
        '  ns.TinhThucSeed = ' + JSON.stringify(clean, null, 2) + ';\n' +
        '})(window);\n';
    });
  }

  function exportAsJson() {
    return getAllPosts(true).then(function (posts) {
      return JSON.stringify({
        exportedAt: new Date().toISOString(),
        version: 1,
        posts: posts.map(function (p) {
          var copy = Object.assign({}, p);
          delete copy.isSeed;
          return copy;
        })
      }, null, 2);
    });
  }

  function importFromJson(jsonText) {
    var parsed = JSON.parse(jsonText);
    var list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.posts) ? parsed.posts : []);
    if (!list.length) return Promise.resolve(0);
    var chain = Promise.resolve();
    list.forEach(function (item) {
      chain = chain.then(function () {
        return savePost(item, null);
      });
    });
    return chain.then(function () { return list.length; });
  }

  ns.TinhThucDB = {
    getAllPosts: getAllPosts,
    savePost: savePost,
    deletePost: deletePost,
    getAudioBlob: getAudioBlob,
    resolveAudioSource: resolveAudioSource,
    onSync: onSync,
    loadUserState: loadUserState,
    markRead: markRead,
    toggleSaved: toggleSaved,
    saveReflection: saveReflection,
    setFontSize: setFontSize,
    getStreakCount: getStreakCount,
    todayStr: todayStr,
    exportAsSeedJs: exportAsSeedJs,
    exportAsJson: exportAsJson,
    importFromJson: importFromJson
  };
})(window);
