(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  var layerEl = null;
  var pins = [];
  var clickCleanup = null;
  var feedbackTimer = null;
  var tempVec = null;

  // Routes that already have bespoke full dashboards/inspectors and should keep their layout
  var EXEMPT_PANEL_ROUTES = {
    'banh-xe-luan-hoi': true,
    'coi-the-gioi': true,
    'hub': true,
    'ban-do-kinh': true,
    'man-hinh-hon-loan': true
  };

  function getLayer() {
    if (!layerEl) {
      layerEl = document.getElementById('spatial-3d-layer');
      if (!layerEl) {
        layerEl = document.createElement('div');
        layerEl.id = 'spatial-3d-layer';
        document.body.appendChild(layerEl);
      }
    }
    return layerEl;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clear() {
    if (clickCleanup) {
      try { clickCleanup(); } catch (e) {}
      clickCleanup = null;
    }
    pins.forEach(function (p) {
      if (p.el && p.el.parentNode) p.el.parentNode.removeChild(p.el);
    });
    pins = [];
    var fb = document.getElementById('sp-feedback-pill');
    if (fb && fb.parentNode) fb.parentNode.removeChild(fb);
    if (feedbackTimer) {
      clearTimeout(feedbackTimer);
      feedbackTimer = null;
    }
    var dom = ns.Three && ns.Three.getDomElement ? ns.Three.getDomElement() : null;
    if (dom) dom.style.cursor = '';
  }

  /**
   * Create a 3D-anchored spatial pin/callout in #spatial-3d-layer.
   * opts: {
   *   id, anchor (THREE.Object3D | THREE.Vector3 | [x,y,z]),
   *   offset: [x,y,z],
   *   side: 'right' | 'left' | 'top' | 'bottom',
   *   state: 'pending' | 'active' | 'done' | 'info',
   *   number: '1',
   *   badge: 'Tầng 1/5',
   *   title: '...',
   *   shortTitle: '...',
   *   desc: '...',
   *   actionLabel: '✨ Đặt tầng này',
   *   actionSage: false,
   *   hint: 'Chạm vào khối 3D hoặc bấm nút',
   *   onAction: fn,
   *   visible: true
   * }
   */
  function addPin(opts) {
    var root = getLayer();
    var el = document.createElement('div');
    el.className = 'sp-pin';
    root.appendChild(el);

    var pin = {
      id: opts.id || ('pin-' + pins.length),
      anchor: opts.anchor,
      offset: opts.offset || [0, 0, 0],
      side: opts.side || 'right',
      state: opts.state || 'info',
      number: opts.number || '',
      badge: opts.badge || '',
      title: opts.title || '',
      shortTitle: opts.shortTitle || opts.title || '',
      desc: opts.desc || '',
      actionLabel: opts.actionLabel || '',
      actionSage: !!opts.actionSage,
      hint: opts.hint || '',
      onAction: opts.onAction || null,
      visible: opts.visible !== false,
      expanded: false,
      el: el
    };

    renderPin(pin);
    pins.push(pin);
    return pin;
  }

  function renderPin(pin) {
    var el = pin.el;
    el.className = 'sp-pin side-' + pin.side + ' is-' + pin.state +
      (pin.expanded ? ' is-expanded' : '') +
      (pin.onAction ? ' is-clickable' : '') +
      (!pin.visible ? ' is-hidden' : '');

    if (pin.state === 'pending') {
      el.innerHTML =
        '<div class="sp-anchor-dot" title="' + escapeHtml(pin.title) + '">' + escapeHtml(pin.number) + '</div>';
      var dot = el.querySelector('.sp-anchor-dot');
      if (dot && pin.onAction) {
        dot.addEventListener('click', function (e) {
          e.stopPropagation();
          pin.onAction(pin);
        });
      }
      return;
    }

    if (pin.state === 'active' || pin.expanded) {
      var isDoneExpanded = (pin.state === 'done' && pin.expanded);
      var closeHtml = isDoneExpanded
        ? '<button class="sp-card-close" type="button" aria-label="Thu gọn">✕</button>'
        : '';
      var actionHtml = (!isDoneExpanded && pin.actionLabel && pin.onAction)
        ? '<button class="sp-card-action' + (pin.actionSage ? ' is-sage' : '') + '" type="button">' + pin.actionLabel + '</button>'
        : '';
      var hintHtml = (!isDoneExpanded && pin.hint)
        ? '<div class="sp-card-hint">' + escapeHtml(pin.hint) + '</div>'
        : '';

      el.innerHTML =
        '<div class="sp-anchor-dot"></div>' +
        '<div class="sp-pin-body">' +
          '<div class="sp-connector"></div>' +
          '<div class="sp-card">' +
            '<div class="sp-card-head">' +
              '<span class="sp-card-badge">' + escapeHtml(pin.badge) + '</span>' +
              closeHtml +
            '</div>' +
            '<div class="sp-card-title">' + escapeHtml(pin.title) + '</div>' +
            (pin.desc ? '<div class="sp-card-desc">' + pin.desc + '</div>' : '') +
            actionHtml +
            hintHtml +
          '</div>' +
        '</div>';

      var actBtn = el.querySelector('.sp-card-action');
      if (actBtn && pin.onAction) {
        actBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          pin.onAction(pin);
        });
      }
      var closeBtn = el.querySelector('.sp-card-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          pin.expanded = false;
          renderPin(pin);
        });
      }
      var anchorDot = el.querySelector('.sp-anchor-dot');
      if (anchorDot) {
        anchorDot.addEventListener('click', function (e) {
          e.stopPropagation();
          if (isDoneExpanded) {
            pin.expanded = false;
            renderPin(pin);
          } else if (pin.onAction) {
            pin.onAction(pin);
          }
        });
      }
      return;
    }

    // Compact chip for 'done' or 'info'
    el.innerHTML =
      '<div class="sp-anchor-dot"></div>' +
      '<div class="sp-pin-body">' +
        '<div class="sp-connector"></div>' +
        '<button class="sp-chip" type="button" title="' + escapeHtml(pin.title) + '">' +
          (pin.state === 'done' ? '<span class="sp-check">✓</span>' : '') +
          '<span class="sp-chip-text">' + escapeHtml(pin.shortTitle) + '</span>' +
        '</button>' +
      '</div>';

    var chip = el.querySelector('.sp-chip');
    var dot2 = el.querySelector('.sp-anchor-dot');
    function handleChipClick(e) {
      e.stopPropagation();
      if (pin.state === 'done' && pin.desc) {
        // Collapse other expanded done pins so screen stays crisp
        pins.forEach(function (other) {
          if (other !== pin && other.expanded) {
            other.expanded = false;
            renderPin(other);
          }
        });
        pin.expanded = !pin.expanded;
        if (ns.Audio && ns.Audio.wood) ns.Audio.wood();
        renderPin(pin);
      } else if (pin.onAction) {
        pin.onAction(pin);
      }
    }
    if (chip) chip.addEventListener('click', handleChipClick);
    if (dot2) dot2.addEventListener('click', handleChipClick);
  }

  function updatePin(pin, patch) {
    if (!pin) return;
    Object.keys(patch).forEach(function (k) { pin[k] = patch[k]; });
    renderPin(pin);
  }

  function togglePinDetail(pin) {
    if (!pin || pin.state !== 'done' || !pin.desc) return;
    pins.forEach(function (other) {
      if (other !== pin && other.expanded) {
        other.expanded = false;
        renderPin(other);
      }
    });
    pin.expanded = !pin.expanded;
    renderPin(pin);
  }

  /**
   * Called every animation frame from ns.Three.loop() to project 3D anchors to 2D screen positions.
   */
  function update(camera) {
    if (!camera || !pins.length || !global.THREE) return;
    if (!tempVec) tempVec = new THREE.Vector3();

    var dom = ns.Three && ns.Three.getDomElement ? ns.Three.getDomElement() : null;
    if (!dom) return;
    var rect = dom.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    var w = rect.width;
    var h = rect.height;

    for (var i = 0; i < pins.length; i++) {
      var p = pins[i];
      if (!p.visible) continue;

      if (p.anchor && p.anchor.isObject3D) {
        p.anchor.getWorldPosition(tempVec);
      } else if (p.anchor && typeof p.anchor.x === 'number') {
        tempVec.copy(p.anchor);
      } else if (Array.isArray(p.anchor)) {
        tempVec.set(p.anchor[0], p.anchor[1], p.anchor[2]);
      } else {
        continue;
      }

      if (p.offset) {
        tempVec.x += p.offset[0] || 0;
        tempVec.y += p.offset[1] || 0;
        tempVec.z += p.offset[2] || 0;
      }

      tempVec.project(camera);

      // Hide if behind camera
      if (tempVec.z > 1) {
        p.el.style.opacity = '0';
        continue;
      }

      var sx = rect.left + (tempVec.x * 0.5 + 0.5) * w;
      var sy = rect.top + (-tempVec.y * 0.5 + 0.5) * h;

      // Keep anchor within visible viewport bounds with safe padding
      var padX = p.state === 'active' || p.expanded ? 42 : 24;
      var padTop = 76;
      var padBot = 68;
      sx = Math.max(padX, Math.min(w - padX, sx));
      sy = Math.max(padTop, Math.min(h - padBot, sy));

      p.el.style.opacity = '1';
      p.el.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, ' + sy.toFixed(1) + 'px, 0)';
    }
  }

  /**
   * Bind direct 3D raycast clicking + hover cursor feedback on scene meshes.
   * getTargets() returns array of { mesh, onClick, isInteractive? }
   */
  function bindMeshInteractions(camera, orbit, getTargets) {
    if (clickCleanup) {
      try { clickCleanup(); } catch (e) {}
      clickCleanup = null;
    }
    var dom = ns.Three && ns.Three.getDomElement ? ns.Three.getDomElement() : null;
    if (!dom) return;

    function resolveHit(e) {
      var list = typeof getTargets === 'function' ? getTargets() : getTargets;
      if (!list || !list.length) return null;
      var activeTargets = list.filter(function (t) {
        return t && t.mesh && t.mesh.visible && (!t.isInteractive || t.isInteractive());
      });
      if (!activeTargets.length) return null;
      var meshes = activeTargets.map(function (t) { return t.mesh; });
      var hits = ns.Three.raycastFromEvent(e, camera, meshes);
      if (!hits.length) return null;
      var hitObj = hits[0].object;
      for (var i = 0; i < activeTargets.length; i++) {
        var cur = hitObj;
        while (cur) {
          if (cur === activeTargets[i].mesh) return activeTargets[i];
          cur = cur.parent;
        }
      }
      return null;
    }

    function onMove(e) {
      var hit = resolveHit(e);
      dom.style.cursor = hit ? 'pointer' : '';
    }

    function onClick(e) {
      if (orbit && orbit.wasDrag && orbit.wasDrag()) return;
      var hit = resolveHit(e);
      if (hit && hit.onClick) {
        hit.onClick(hit);
      }
    }

    dom.addEventListener('pointermove', onMove);
    dom.addEventListener('click', onClick);

    clickCleanup = function () {
      dom.removeEventListener('pointermove', onMove);
      dom.removeEventListener('click', onClick);
      dom.style.cursor = '';
    };
    return clickCleanup;
  }

  /**
   * Render a clean Top-Center Stage Header pill inside #scene-hud for Full 3D Spatial scenes.
   */
  function renderStageHeader(hudEl, opts) {
    var old = hudEl.querySelector('.sp-stage-header');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var header = document.createElement('div');
    header.className = 'sp-stage-header hud-interactive';
    header.innerHTML =
      '<div class="sp-stage-header-text">' +
        '<div class="sp-stage-title">' + escapeHtml(opts.title) + '</div>' +
        (opts.subtitle ? '<div class="sp-stage-sub">' + escapeHtml(opts.subtitle) + '</div>' : '') +
      '</div>' +
      (opts.progressText ? '<span class="sp-stage-progress' + (opts.complete ? ' is-complete' : '') + '" id="sp-stage-progress">' + escapeHtml(opts.progressText) + '</span>' : '');
    hudEl.appendChild(header);
    return header;
  }

  function setStageProgress(text, isComplete) {
    var el = document.getElementById('sp-stage-progress');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-complete', !!isComplete);
  }

  function showCompletePill(hudEl, text, retryLabel, onRetry) {
    var old = hudEl.querySelector('.sp-complete-pill');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var pill = document.createElement('div');
    pill.className = 'sp-complete-pill hud-interactive';
    pill.innerHTML =
      '<span>' + escapeHtml(text) + '</span>' +
      (onRetry ? '<button class="btn btn-secondary" type="button" style="padding:6px 12px;font-size:0.78rem">' + escapeHtml(retryLabel || 'Trải nghiệm lại') + '</button>' : '');
    if (onRetry) {
      pill.querySelector('button').addEventListener('click', onRetry);
    }
    hudEl.appendChild(pill);
  }

  function showFeedback(html, durationMs) {
    var fb = document.getElementById('sp-feedback-pill');
    if (!fb) {
      fb = document.createElement('div');
      fb.id = 'sp-feedback-pill';
      fb.className = 'sp-feedback-pill';
      document.body.appendChild(fb);
    }
    fb.innerHTML = html;
    fb.classList.add('visible');
    if (feedbackTimer) clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(function () {
      fb.classList.remove('visible');
    }, durationMs || 4600);
  }

  /**
   * Automatically upgrades any standard sutra scene's old tall right-hand .side-panel
   * into a sleek, compact bottom-center Spatial Stage Dock (so the 3D scene takes center stage).
   * Scenes that already mounted their own Full 3D Spatial Pins mark hudEl.dataset.spatialMode = 'full'.
   */
  function enhanceScenePanel(route, hudEl) {
    if (!hudEl || EXEMPT_PANEL_ROUTES[route]) return;
    if (hudEl.dataset && hudEl.dataset.spatialMode === 'full') return;

    var panel = hudEl.querySelector('.side-panel');
    if (!panel || panel.classList.contains('sp-dock-mode') || panel.classList.contains('sp-hidden-panel')) return;

    panel.classList.add('sp-dock-mode');

    // Wrap the first <h3> inside a sleek dock bar with a Collapse/Expand toggle so user can admire pure 3D
    var h3 = panel.querySelector('h3');
    if (h3 && !panel.querySelector('.sp-dock-bar')) {
      var bar = document.createElement('div');
      bar.className = 'sp-dock-bar';
      h3.parentNode.insertBefore(bar, h3);
      bar.appendChild(h3);

      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'sp-dock-toggle';
      toggleBtn.textContent = '▾ Thu gọn';
      toggleBtn.addEventListener('click', function () {
        var collapsed = panel.classList.toggle('sp-collapsed');
        toggleBtn.textContent = collapsed ? '▴ Mở bảng' : '▾ Thu gọn';
      });
      bar.appendChild(toggleBtn);
    }
  }

  ns.SpatialUI = {
    clear: clear,
    addPin: addPin,
    updatePin: updatePin,
    togglePinDetail: togglePinDetail,
    update: update,
    bindMeshInteractions: bindMeshInteractions,
    renderStageHeader: renderStageHeader,
    setStageProgress: setStageProgress,
    showCompletePill: showCompletePill,
    showFeedback: showFeedback,
    enhanceScenePanel: enhanceScenePanel
  };
})(window);
