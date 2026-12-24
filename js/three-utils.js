(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  var renderer = null;
  var stageEl = null;
  var activeController = null;
  var rafId = null;
  var clock = null;
  var raycaster = null;
  var pointerNdc = null;
  var isPaused = false;
  var needsResizeOnResume = false;
  var glowCache = {};
  var texCache = {};
  var toonGradCache = {};
  var outlineMatCache = {};
  var faceTexCache = {};

  function initRenderer(containerEl) {
    stageEl = containerEl;
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.84;
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;

    stageEl.innerHTML = '';
    stageEl.appendChild(renderer.domElement);

    clock = new THREE.Clock();
    raycaster = new THREE.Raycaster();
    pointerNdc = new THREE.Vector2();

    window.addEventListener('resize', onResize);
    loop();
  }

  function onResize() {
    if (isPaused) {
      needsResizeOnResume = true;
      return;
    }
    if (!renderer || !activeController || !activeController.camera) return;
    var w = window.innerWidth, h = window.innerHeight;
    activeController.camera.aspect = w / h;
    activeController.camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function loop() {
    if (isPaused) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(loop);
    if (!activeController || !renderer) return;
    var dt = Math.min(clock.getDelta(), 0.05);
    var elapsed = clock.elapsedTime;
    if (activeController.orbit) activeController.orbit.update(dt);
    if (activeController.update) activeController.update(dt, elapsed);
    renderer.render(activeController.scene, activeController.camera);
    if (ns.SpatialUI && activeController.camera) {
      ns.SpatialUI.update(activeController.camera);
    }
  }

  function pause() {
    if (isPaused) return;
    isPaused = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (activeController) {
      if (activeController.orbit && activeController.orbit.state) {
        activeController.orbit.state._prevEnabled = activeController.orbit.state.enabled;
        activeController.orbit.state.enabled = false;
      }
      if (activeController.onPause) {
        try { activeController.onPause(); } catch (e) {}
      }
    }
    if (stageEl) {
      stageEl.style.display = 'none';
    }
  }

  function resume() {
    if (!isPaused) return;
    isPaused = false;
    if (stageEl) {
      stageEl.style.display = '';
    }
    if (activeController) {
      if (activeController.orbit && activeController.orbit.state) {
        if (activeController.orbit.state._prevEnabled !== undefined) {
          activeController.orbit.state.enabled = activeController.orbit.state._prevEnabled;
          delete activeController.orbit.state._prevEnabled;
        }
      }
      if (activeController.onResume) {
        try { activeController.onResume(); } catch (e) {}
      }
    }
    if (needsResizeOnResume) {
      needsResizeOnResume = false;
      onResize();
    }
    if (clock) {
      clock.oldTime = (typeof performance === 'undefined' ? Date : performance).now();
    }
    if (renderer && activeController && activeController.scene && activeController.camera) {
      renderer.render(activeController.scene, activeController.camera);
    }
    if (rafId === null) {
      loop();
    }
  }

  function getIsPaused() { return isPaused; }

  function setActiveController(ctrl) {
    if (ns.SpatialUI && ns.SpatialUI.clear) ns.SpatialUI.clear();
    if (activeController) {
      if (activeController.orbit) activeController.orbit.dispose();
      if (activeController.cleanup) activeController.cleanup();
      if (activeController.scene) disposeScene(activeController.scene);
    }
    activeController = ctrl;
    onResize();
  }

  function getActiveController() { return activeController; }
  function getDomElement() { return renderer ? renderer.domElement : null; }

  function disposeScene(scene) {
    scene.traverse(function (obj) {
      if (obj.geometry && obj.geometry.dispose) obj.geometry.dispose();
      if (obj.material) {
        var mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(function (m) {
          if (m.userData && m.userData.cached) return;
          if (m.map && (!m.map.userData || !m.map.userData.cached) && m.map.dispose) m.map.dispose();
          if (m.bumpMap && (!m.bumpMap.userData || !m.bumpMap.userData.cached) && m.bumpMap.dispose) m.bumpMap.dispose();
          if (m.dispose) m.dispose();
        });
      }
    });
  }

  /* ===== CHIBI CEL-SHADING (TOON) HELPERS ===== */
  function getToonGradient(steps) {
    steps = steps || 3;
    if (toonGradCache[steps]) return toonGradCache[steps];
    var data;
    if (steps === 2) {
      data = new Uint8Array([118, 118, 118, 255, 206, 206, 206, 255]);
    } else if (steps === 4) {
      data = new Uint8Array([
        86, 86, 86, 255,
        130, 130, 130, 255,
        172, 172, 172, 255,
        212, 212, 212, 255
      ]);
    } else {
      data = new Uint8Array([
        98, 98, 98, 255,
        152, 152, 152, 255,
        210, 210, 210, 255
      ]);
    }
    var tex = new THREE.DataTexture(data, steps, 1, THREE.RGBAFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    tex.userData = { cached: true };
    toonGradCache[steps] = tex;
    return tex;
  }

  function createToonMat(color, opts) {
    opts = opts || {};
    var params = {
      color: color,
      gradientMap: getToonGradient(opts.steps || 3)
    };
    if (opts.map) params.map = opts.map;
    if (opts.emissive !== undefined) {
      params.emissive = opts.emissive;
      params.emissiveIntensity = opts.emissiveIntensity !== undefined ? opts.emissiveIntensity : 0.16;
    }
    if (opts.transparent) {
      params.transparent = true;
      params.opacity = opts.opacity !== undefined ? opts.opacity : 0.9;
    }
    if (opts.side !== undefined) params.side = opts.side;
    if (opts.vertexColors) params.vertexColors = true;
    return new THREE.MeshToonMaterial(params);
  }

  function getOutlineMat(colorHex) {
    var key = String(colorHex !== undefined ? colorHex : 0x3D2922);
    if (outlineMatCache[key]) return outlineMatCache[key];
    var mat = new THREE.MeshBasicMaterial({
      color: colorHex !== undefined ? colorHex : 0x3D2922,
      side: THREE.BackSide
    });
    mat.userData = { cached: true };
    outlineMatCache[key] = mat;
    return mat;
  }

  function addOutline(mesh, scaleFactor, colorHex) {
    if (!mesh || !mesh.geometry) return null;
    var factor = scaleFactor || 1.055;
    var out = new THREE.Mesh(mesh.geometry, getOutlineMat(colorHex !== undefined ? colorHex : 0x3D2922));
    out.scale.setScalar(factor);
    out.userData.isOutline = true;
    mesh.add(out);
    return out;
  }

  function addGroupOutlines(group, scaleFactor, colorHex) {
    if (!group) return;
    var targets = [];
    group.traverse(function (child) {
      if (child.isMesh && !child.userData.isOutline && !child.userData.noOutline) {
        if (child.material && child.material.transparent && child.material.opacity < 0.7) return;
        if (child.material && child.material.visible === false) return;
        targets.push(child);
      }
    });
    targets.forEach(function (m) {
      addOutline(m, scaleFactor || 1.055, colorHex);
    });
  }

  /* ===== HAND-DRAWN CHIBI FACE CANVAS TEXTURE ===== */
  function createChibiFaceTexture(opts) {
    opts = opts || {};
    var mood = opts.mood || 'serene'; // serene | happy | fierce | cute | sad | bliss
    var skin = normalizeHexString(opts.skinColor, '#FCE8D5');
    var hair = opts.hairColor ? normalizeHexString(opts.hairColor, '#E8DAC8') : null;
    var blush = normalizeHexString(opts.blushColor, '#F8B0AA');
    var ink = normalizeHexString(opts.inkColor, '#3B2822');
    var key = [mood, skin, hair || 'none', blush, ink, opts.urna ? 'u' : '', opts.shaved ? 's' : ''].join('|');
    if (faceTexCache[key]) return faceTexCache[key];

    var w = 512, h = 512;
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var g = c.getContext('2d');

    // Fill warm soft skin tone
    g.fillStyle = skin;
    g.fillRect(0, 0, w, h);

    // Optional soft shaved head stubble (like cute little monk reference image!)
    if (opts.shaved) {
      var shaveCol = hair || '#E6DAC9';
      g.fillStyle = shaveCol;
      g.fillRect(0, 0, w, h * 0.44);
      // Curved gentle forehead hairline
      g.beginPath();
      g.ellipse(w * 0.5, h * 0.46, w * 0.24, h * 0.14, 0, Math.PI, Math.PI * 2, true);
      g.fillStyle = skin;
      g.fill();
      g.beginPath();
      g.arc(w * 0.5, h * 0.55, w * 0.19, Math.PI * 1.15, Math.PI * 1.85);
      g.fillStyle = skin;
      g.fill();
      // Subtle shiny highlight on crown
      g.fillStyle = 'rgba(255,255,255,0.65)';
      g.beginPath();
      g.ellipse(w * 0.56, h * 0.28, 22, 13, -0.35, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(w * 0.61, h * 0.31, 6, 0, Math.PI * 2);
      g.fill();
    }

    // Face center sits on UV u=0.5 (front +Z after sphere rotation -PI/2)
    var cx = w * 0.5;
    var cy = h * 0.55;

    // Soft pastel rosy blush cheeks
    g.fillStyle = blush;
    g.globalAlpha = 0.68;
    g.beginPath();
    g.ellipse(cx - 56, cy + 28, 28, 20, 0, 0, Math.PI * 2);
    g.ellipse(cx + 56, cy + 28, 28, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 1.0;

    g.strokeStyle = ink;
    g.fillStyle = ink;
    g.lineCap = 'round';
    g.lineJoin = 'round';

    if (mood === 'serene' || mood === 'bliss') {
      // Gentle arched eyebrows
      g.lineWidth = 4;
      g.beginPath();
      g.arc(cx - 40, cy - 16, 12, Math.PI * 1.18, Math.PI * 1.82);
      g.stroke();
      g.beginPath();
      g.arc(cx + 40, cy - 16, 12, Math.PI * 1.18, Math.PI * 1.82);
      g.stroke();

      // Closed peaceful smiling eyes with dainty lashes
      g.lineWidth = 6.5;
      g.beginPath();
      g.arc(cx - 40, cy - 2, 20, Math.PI * 0.14, Math.PI * 0.86);
      g.stroke();
      g.beginPath();
      g.arc(cx + 40, cy - 2, 20, Math.PI * 0.14, Math.PI * 0.86);
      g.stroke();

      // Cute tiny eyelash flicks
      g.lineWidth = 3.5;
      g.beginPath();
      g.moveTo(cx - 59, cy + 6); g.lineTo(cx - 67, cy + 12);
      g.moveTo(cx + 59, cy + 6); g.lineTo(cx + 67, cy + 12);
      g.stroke();

      // Sweet little smiling mouth
      g.lineWidth = 5;
      g.beginPath();
      g.arc(cx, cy + 24, 15, Math.PI * 0.2, Math.PI * 0.8);
      g.stroke();
    } else if (mood === 'happy') {
      // Joyful upside-down U eyes
      g.lineWidth = 6;
      g.beginPath();
      g.arc(cx - 38, cy + 8, 17, Math.PI * 1.12, Math.PI * 1.88);
      g.stroke();
      g.beginPath();
      g.arc(cx + 38, cy + 8, 17, Math.PI * 1.12, Math.PI * 1.88);
      g.stroke();
      // Open happy mouth
      g.fillStyle = '#E87C78';
      g.beginPath();
      g.arc(cx, cy + 26, 16, 0, Math.PI);
      g.fill();
      g.lineWidth = 4;
      g.stroke();
    } else if (mood === 'fierce') {
      // Cute fierce chibi guardian / Asura face
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(cx - 58, cy - 22); g.lineTo(cx - 20, cy - 8);
      g.moveTo(cx + 58, cy - 22); g.lineTo(cx + 20, cy - 8);
      g.stroke();
      g.fillStyle = '#FFF4B8';
      g.beginPath();
      g.ellipse(cx - 38, cy + 2, 13, 11, 0, 0, Math.PI * 2);
      g.ellipse(cx + 38, cy + 2, 13, 11, 0, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 4;
      g.stroke();
      // Cute determined mouth
      g.beginPath();
      g.arc(cx, cy + 38, 16, Math.PI * 1.2, Math.PI * 1.8);
      g.stroke();
    } else if (mood === 'sad') {
      // Gentle sympathetic eyes
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(cx - 52, cy - 8); g.lineTo(cx - 28, cy - 16);
      g.moveTo(cx + 52, cy - 8); g.lineTo(cx + 28, cy - 16);
      g.stroke();
      g.beginPath();
      g.arc(cx - 38, cy + 6, 8, 0, Math.PI * 2);
      g.arc(cx + 38, cy + 6, 8, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(cx, cy + 38, 12, Math.PI * 1.2, Math.PI * 1.8);
      g.stroke();
    } else {
      // Cute round sparkling eyes (chicks, animals, attendants)
      g.fillStyle = ink;
      g.beginPath();
      g.arc(cx - 38, cy + 2, 11, 0, Math.PI * 2);
      g.arc(cx + 38, cy + 2, 11, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#FFFFFF';
      g.beginPath();
      g.arc(cx - 42, cy - 2, 4, 0, Math.PI * 2);
      g.arc(cx + 34, cy - 2, 4, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 4.5;
      g.beginPath();
      g.arc(cx, cy + 22, 12, Math.PI * 0.18, Math.PI * 0.82);
      g.stroke();
    }

    // Optional golden urna dot (Bạch Hào)
    if (opts.urna) {
      g.fillStyle = '#FFE478';
      g.beginPath();
      g.arc(cx, cy - 30, 8, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#D99426';
      g.lineWidth = 2;
      g.stroke();
    }

    var tex = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.userData = { cached: true };
    faceTexCache[key] = tex;
    return tex;
  }

  /* ===== SMOOTH SPHERICAL ORBIT CONTROLLER ===== */
  function createOrbit(camera, opts) {
    opts = opts || {};
    var dom = renderer.domElement;
    var state = {
      enabled: opts.enabled !== false,
      autoRotate: opts.autoRotate || false,
      autoRotateSpeed: opts.autoRotateSpeed || 0.12,
      theta: opts.theta !== undefined ? opts.theta : 0.45,
      phi: opts.phi !== undefined ? opts.phi : 1.08,
      radius: opts.radius !== undefined ? opts.radius : 12,
      minPhi: opts.minPhi !== undefined ? opts.minPhi : 0.25,
      maxPhi: opts.maxPhi !== undefined ? opts.maxPhi : 1.5,
      minRadius: opts.minRadius !== undefined ? opts.minRadius : 4.0,
      maxRadius: opts.maxRadius !== undefined ? opts.maxRadius : 42,
      target: new THREE.Vector3().fromArray(opts.target || [0, 0.8, 0]),
      desiredTheta: opts.theta !== undefined ? opts.theta : 0.45,
      desiredPhi: opts.phi !== undefined ? opts.phi : 1.08,
      desiredRadius: opts.radius !== undefined ? opts.radius : 12,
      desiredTarget: new THREE.Vector3().fromArray(opts.target || [0, 0.8, 0])
    };

    var dragging = false;
    var lastX = 0, lastY = 0;
    var movedDist = 0;

    function onDown(e) {
      if (!state.enabled) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      movedDist = 0;
    }

    function onMove(e) {
      if (!dragging || !state.enabled) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      movedDist += Math.hypot(dx, dy);
      state.desiredTheta -= dx * 0.006;
      state.desiredPhi = Math.max(state.minPhi, Math.min(state.maxPhi, state.desiredPhi - dy * 0.0052));
    }

    function onUp() { dragging = false; }

    function onWheel(e) {
      if (!state.enabled) return;
      e.preventDefault();
      state.desiredRadius = Math.max(state.minRadius, Math.min(state.maxRadius, state.desiredRadius + e.deltaY * 0.01));
    }

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    function update(dt) {
      if (state.autoRotate && !dragging) {
        state.desiredTheta += state.autoRotateSpeed * dt;
      }
      var lerp = 1 - Math.exp(-5.8 * dt);
      state.theta += (state.desiredTheta - state.theta) * lerp;
      state.phi += (state.desiredPhi - state.phi) * lerp;
      state.radius += (state.desiredRadius - state.radius) * lerp;
      state.target.lerp(state.desiredTarget, lerp);

      var sinPhi = Math.sin(state.phi);
      camera.position.set(
        state.target.x + state.radius * sinPhi * Math.sin(state.theta),
        state.target.y + state.radius * Math.cos(state.phi),
        state.target.z + state.radius * sinPhi * Math.cos(state.theta)
      );
      camera.lookAt(state.target);
    }

    update(1);

    return {
      state: state,
      update: update,
      wasDrag: function () { return movedDist > 8; },
      flyTo: function (cfg) {
        if (cfg.theta !== undefined) state.desiredTheta = cfg.theta;
        if (cfg.phi !== undefined) state.desiredPhi = Math.max(state.minPhi, Math.min(state.maxPhi, cfg.phi));
        if (cfg.radius !== undefined) state.desiredRadius = Math.max(state.minRadius, Math.min(state.maxRadius, cfg.radius));
        if (cfg.target) state.desiredTarget.fromArray(cfg.target);
      },
      dispose: function () {
        dom.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        dom.removeEventListener('wheel', onWheel);
      }
    };
  }

  /* ===== BALANCED STORYBOOK CHIBI LIGHTING ===== */
  function createZenLighting(scene, isDark) {
    var hemi = new THREE.HemisphereLight(0xF6F2E8, 0x7CA87E, 0.72);
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(0xFFEBC8, 0.78);
    sun.position.set(12, 20, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.bias = -0.0005;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 65;
    sun.shadow.camera.left = -22;
    sun.shadow.camera.right = 22;
    sun.shadow.camera.top = 22;
    sun.shadow.camera.bottom = -22;
    scene.add(sun);

    var rim = new THREE.DirectionalLight(0x98C8E8, 0.34);
    rim.position.set(-14, 10, -14);
    scene.add(rim);

    var warmFill = new THREE.PointLight(0xFFD694, 0.24, 34);
    warmFill.position.set(0, 6, 8);
    scene.add(warmFill);

    var lights = { hemi: hemi, sun: sun, rim: rim, warmFill: warmFill };
    applyTheme(scene, lights, isDark);
    return lights;
  }

  function applyTheme(scene, lights, isDark) {
    if (isDark) {
      scene.background = new THREE.Color(0x161D33);
      scene.fog = new THREE.FogExp2(0x161D33, 0.013);
      if (lights) {
        lights.hemi.color.setHex(0xA6C0F2);
        lights.hemi.groundColor.setHex(0x2E3248);
        lights.hemi.intensity = 0.72;
        lights.sun.color.setHex(0xFFE0A8);
        lights.sun.intensity = 0.74;
        lights.rim.color.setHex(0x7CA8F0);
        lights.rim.intensity = 0.52;
        if (lights.warmFill) lights.warmFill.intensity = 0.52;
      }
    } else {
      // Soft, non-glaring pastel celadon-sage sky
      scene.background = new THREE.Color(0xC6E0D8);
      scene.fog = new THREE.FogExp2(0xC6E0D8, 0.0082);
      if (lights) {
        lights.hemi.color.setHex(0xF6F2E8);
        lights.hemi.groundColor.setHex(0x78A878);
        lights.hemi.intensity = 0.72;
        lights.sun.color.setHex(0xFFEAC4);
        lights.sun.intensity = 0.76;
        lights.rim.color.setHex(0x98C8E8);
        lights.rim.intensity = 0.32;
        if (lights.warmFill) lights.warmFill.intensity = 0.22;
      }
    }
  }

  /* ===== HIGH-CRAFT PROCEDURAL TEXTURES & SPRITES ===== */
  function normalizeHexString(hex, fallback) {
    if (typeof hex === 'number' && !isNaN(hex)) {
      return '#' + ('000000' + ((hex >>> 0) & 0xffffff).toString(16)).slice(-6);
    }
    if (typeof hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(hex.trim())) {
      return hex.trim();
    }
    if (typeof hex === 'string' && /^#[0-9a-fA-F]{3}$/.test(hex.trim())) {
      var s = hex.trim();
      return '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    }
    return fallback || '#FFD68A';
  }

  function getGlowTexture(hex) {
    hex = normalizeHexString(hex, '#FFD68A');
    if (glowCache[hex]) return glowCache[hex];
    var c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.22, hex);
    grad.addColorStop(0.55, hex + '44');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    var tex = new THREE.CanvasTexture(c);
    tex.userData = { cached: true };
    glowCache[hex] = tex;
    return tex;
  }

  function getStoneTexture() {
    if (texCache.stone) return texCache.stone;
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var g = c.getContext('2d');
    g.fillStyle = '#F2E5CF';
    g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 650; i++) {
      var v = 220 + Math.floor(Math.random() * 28);
      g.fillStyle = 'rgba(' + v + ',' + (v - 12) + ',' + (v - 28) + ',0.28)';
      g.beginPath();
      g.arc(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 5, 0, Math.PI * 2);
      g.fill();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.userData = { cached: true };
    texCache.stone = tex;
    return tex;
  }

  function getWaterBumpTexture() {
    if (texCache.waterBump) return texCache.waterBump;
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var g = c.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 65; i++) {
      var x = Math.random() * 256, y = Math.random() * 256, r = 12 + Math.random() * 34;
      var gr = g.createRadialGradient(x, y, 1, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.22)');
      gr.addColorStop(0.5, 'rgba(90,90,90,0.16)');
      gr.addColorStop(1, 'rgba(128,128,128,0)');
      g.fillStyle = gr;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 5);
    tex.userData = { cached: true };
    texCache.waterBump = tex;
    return tex;
  }

  function createGlowSprite(hex, scale, opacity) {
    var mat = new THREE.SpriteMaterial({
      map: getGlowTexture(hex || '#FFE29E'),
      transparent: true,
      opacity: opacity !== undefined ? opacity : 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    var sp = new THREE.Sprite(mat);
    sp.scale.set(scale || 2.2, scale || 2.2, 1);
    sp.userData.noOutline = true;
    return sp;
  }

  function createFloatingLabel(text, subText, accentHex) {
    var titleFont = 'bold 28px "Be Vietnam Pro", Inter, -apple-system, sans-serif';
    var subFont = '500 20px "Be Vietnam Pro", Inter, -apple-system, sans-serif';
    var mCv = document.createElement('canvas');
    var mCtx = mCv.getContext('2d');
    mCtx.font = titleFont;
    var tw = mCtx.measureText(text || '').width;
    var sw = 0;
    if (subText) {
      mCtx.font = subFont;
      sw = mCtx.measureText(subText).width;
    }

    var padX = 42;
    var margin = 12;
    var cardW = Math.max(280, Math.ceil(Math.max(tw, sw)) + padX * 2);
    var cardH = subText ? 96 : 66;
    var lw = cardW + margin * 2;
    var lh = cardH + margin * 2;
    var dpr = 2;

    var c = document.createElement('canvas');
    c.width = lw * dpr; c.height = lh * dpr;
    var g = c.getContext('2d');
    g.scale(dpr, dpr);

    var x = margin, y = margin, w = cardW, h = cardH, r = 24;
    g.fillStyle = 'rgba(255, 250, 240, 0.94)';
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
    g.fill();

    g.strokeStyle = accentHex || '#3B2822';
    g.lineWidth = 3.5;
    g.stroke();

    var cx = lw / 2;
    g.fillStyle = '#3B2822';
    g.font = titleFont;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, cx, subText ? (margin + 32) : (lh / 2), cardW - padX);

    if (subText) {
      g.fillStyle = '#6E5548';
      g.font = subFont;
      g.fillText(subText, cx, margin + 68, cardW - padX);
    }

    var tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    var mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    var sp = new THREE.Sprite(mat);
    var worldH = subText ? 0.98 : 0.72;
    sp.scale.set(worldH * (lw / lh), worldH, 1);
    sp.renderOrder = 10;
    return sp;
  }

  function createStarfield(count, radius) {
    count = count || 1600;
    radius = radius || 85;
    var pos = new Float32Array(count * 3);
    var cols = new Float32Array(count * 3);
    var palette = [
      new THREE.Color(0xFFF6E3),
      new THREE.Color(0xD8E8FF),
      new THREE.Color(0xFFE0B2),
      new THREE.Color(0xFFD6EE)
    ];
    for (var i = 0; i < count; i++) {
      var u = Math.random();
      var v = Math.random();
      var th = u * Math.PI * 2;
      var ph = Math.acos(2 * v - 1);
      var r = radius * (0.65 + Math.random() * 0.45);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph);
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);

      var col = palette[i % palette.length];
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    var mat = new THREE.PointsMaterial({
      size: 0.72,
      map: getGlowTexture('#FFFFFF'),
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    return new THREE.Points(geo, mat);
  }

  function createSymbolTexture(symbol, bg, fg) {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var g = c.getContext('2d');
    g.fillStyle = bg || '#FFF8EC';
    g.beginPath();
    g.arc(128, 128, 116, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = fg || '#B85D3B';
    g.lineWidth = 10;
    g.stroke();
    g.fillStyle = fg || '#B85D3B';
    g.font = 'bold 136px serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(symbol, 128, 136);
    return new THREE.CanvasTexture(c);
  }

  /* ===== PLUMP CHIBI TOON LOTUS ===== */
  function createLotusMesh(scale, petalHex) {
    scale = scale || 1;
    petalHex = petalHex || 0xFF9EB8;
    var group = new THREE.Group();

    // Cute rounded emerald lily pad
    var padGeo = new THREE.CylinderGeometry(1.18, 1.12, 0.08, 28);
    var pad = new THREE.Mesh(padGeo, createToonMat(0x74C468, { steps: 3 }));
    pad.position.y = -0.04;
    pad.receiveShadow = true;
    addOutline(pad, 1.03, 0x3A5E34);
    group.add(pad);

    var petalGeo = new THREE.SphereGeometry(0.32, 14, 12);
    petalGeo.scale(0.92, 1.48, 0.42);

    var outerMat = createToonMat(petalHex, { steps: 3, emissive: petalHex, emissiveIntensity: 0.08 });
    var midMat = createToonMat(new THREE.Color(petalHex).lerp(new THREE.Color(0xFFF5F8), 0.35), { steps: 3 });
    var innerMat = createToonMat(0xFFF3F6, { steps: 3 });

    for (var i = 0; i < 10; i++) {
      var ang = (i / 10) * Math.PI * 2;
      var p = new THREE.Mesh(petalGeo, outerMat);
      p.position.set(Math.cos(ang) * 0.50, 0.20, Math.sin(ang) * 0.50);
      p.rotation.y = -ang + Math.PI / 2;
      p.rotation.x = 0.88;
      addOutline(p, 1.06, 0x5C333B);
      group.add(p);
    }
    for (var m = 0; m < 8; m++) {
      var a2 = (m / 8) * Math.PI * 2 + 0.28;
      var p2 = new THREE.Mesh(petalGeo, midMat);
      p2.scale.set(0.86, 0.9, 0.86);
      p2.position.set(Math.cos(a2) * 0.33, 0.29, Math.sin(a2) * 0.33);
      p2.rotation.y = -a2 + Math.PI / 2;
      p2.rotation.x = 0.54;
      addOutline(p2, 1.06, 0x5C333B);
      group.add(p2);
    }
    for (var n = 0; n < 6; n++) {
      var a3 = (n / 6) * Math.PI * 2 + 0.55;
      var p3 = new THREE.Mesh(petalGeo, innerMat);
      p3.scale.set(0.68, 0.72, 0.68);
      p3.position.set(Math.cos(a3) * 0.19, 0.36, Math.sin(a3) * 0.19);
      p3.rotation.y = -a3 + Math.PI / 2;
      p3.rotation.x = 0.26;
      group.add(p3);
    }

    // Plump sunny golden seed pod
    var core = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 14),
      createToonMat(0xFFCE54, { emissive: 0xF5A824, emissiveIntensity: 0.28 })
    );
    core.scale.set(1, 0.76, 1);
    core.position.y = 0.32;
    addOutline(core, 1.07, 0x5A3A18);
    group.add(core);

    var glow = createGlowSprite('#FFE899', 1.4, 0.35);
    glow.position.y = 0.4;
    group.add(glow);

    group.scale.setScalar(scale);
    return group;
  }

  /* ===== PUFFY MARSHMALLOW CHIBI CLOUD ===== */
  function createCloudMesh() {
    var group = new THREE.Group();
    var mat = createToonMat(0xFFFDF8, { steps: 2, emissive: 0xFFF4E6, emissiveIntensity: 0.25 });
    var puffs = [
      [0, 0, 0, 1.18],
      [0.98, -0.06, 0.12, 0.9],
      [-0.92, -0.08, -0.1, 0.86],
      [0.36, 0.38, -0.14, 0.82],
      [-0.4, 0.3, 0.2, 0.72]
    ];
    puffs.forEach(function (pf) {
      var m = new THREE.Mesh(new THREE.SphereGeometry(pf[3], 18, 14), mat);
      m.position.set(pf[0], pf[1], pf[2]);
      m.scale.set(1.24, 0.72, 0.96);
      addOutline(m, 1.035, 0x8BA8AC);
      group.add(m);
    });
    return group;
  }

  function createAmbientParticles(count, spread, colorHex) {
    var pos = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = 0.4 + Math.random() * (spread * 0.44);
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    var mat = new THREE.PointsMaterial({
      size: 0.44,
      map: getGlowTexture(colorHex || '#FFE699'),
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    var pts = new THREE.Points(geo, mat);
    pts.userData.spread = spread;
    return pts;
  }

  function animateAmbientParticles(pts, dt, elapsed) {
    if (!pts) return;
    var attr = pts.geometry.attributes.position;
    var maxH = (pts.userData.spread || 22) * 0.46;
    for (var i = 0; i < attr.count; i++) {
      var y = attr.getY(i) + dt * 0.22;
      var x = attr.getX(i) + Math.sin(elapsed * 0.75 + i) * dt * 0.16;
      if (y > maxH) y = 0.35;
      attr.setXY(i, x, y);
    }
    attr.needsUpdate = true;
  }

  function raycastFromEvent(e, camera, objects) {
    if (isPaused || !renderer) return [];
    var rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return [];
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    return raycaster.intersectObjects(objects, true);
  }

  ns.Three = {
    initRenderer: initRenderer,
    pause: pause,
    resume: resume,
    isPaused: getIsPaused,
    setActiveController: setActiveController,
    getActiveController: getActiveController,
    getDomElement: getDomElement,
    createOrbit: createOrbit,
    createZenLighting: createZenLighting,
    applyTheme: applyTheme,
    getToonGradient: getToonGradient,
    createToonMat: createToonMat,
    getOutlineMat: getOutlineMat,
    addOutline: addOutline,
    addGroupOutlines: addGroupOutlines,
    createChibiFaceTexture: createChibiFaceTexture,
    getGlowTexture: getGlowTexture,
    getStoneTexture: getStoneTexture,
    getWaterBumpTexture: getWaterBumpTexture,
    createGlowSprite: createGlowSprite,
    createFloatingLabel: createFloatingLabel,
    createStarfield: createStarfield,
    createSymbolTexture: createSymbolTexture,
    createLotusMesh: createLotusMesh,
    createCloudMesh: createCloudMesh,
    createAmbientParticles: createAmbientParticles,
    animateAmbientParticles: animateAmbientParticles,
    raycastFromEvent: raycastFromEvent
  };
})(window);
