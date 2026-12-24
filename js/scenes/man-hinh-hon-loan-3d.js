(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function mount(hudEl) {
    var running = false;
    var paused = false;
    var pausedByReader = false;
    var holding = false;
    var progress = 0; // 0..100
    var caught = 0;
    var resisted = 0;
    var trapIndex = 0;
    var activeTraps = [];
    var spawnTimer = null;
    var keyDownFn = null;
    var keyUpFn = null;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.32, phi: 1.04, radius: 7.4, target: [0, 1.0, 0] });

    // Wooden Zen Tea Tray & Table
    var tray = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.22, 3.6),
      new THREE.MeshStandardMaterial({ color: 0x6E4D36, roughness: 0.72 })
 );
    tray.receiveShadow = true;
    scene.add(tray);

    // Ceramic Teacup (Open hollow cylinder + base)
    var cupOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.56, 1.1, 28, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xEDE3D4, roughness: 0.35, side: THREE.DoubleSide })
 );
    cupOuter.position.set(0, 0.66, 0);
    cupOuter.castShadow = true;
    var cupBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.54, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: 0xD8CCB8, roughness: 0.5 })
 );
    cupBottom.position.set(0, 0.16, 0);
    scene.add(cupOuter, cupBottom);

    // Rising Tea Liquid inside cup
    var teaLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.54, 0.9, 24),
      new THREE.MeshStandardMaterial({ color: 0x9C632E, roughness: 0.16, metalness: 0.15, transparent: true, opacity: 0.92 })
 );
    teaLiquid.position.set(0, 0.25, 0);
    teaLiquid.scale.y = 0.02;
    scene.add(teaLiquid);

    // 3D Teapot positioned to the right, tilts smoothly when pouring!
    var teapot = new THREE.Group();
    var potBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 22, 18),
      new THREE.MeshStandardMaterial({ color: 0x8F4B35, roughness: 0.42 })
 );
    potBody.scale.set(1.08, 0.85, 1.08);
    var potLid = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0x7A3D2A, roughness: 0.45 })
 );
    potLid.position.y = 0.68;
    potLid.scale.set(1, 0.42, 1);
    var knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), new THREE.MeshStandardMaterial({ color: 0xC29545 }));
    knob.position.y = 0.9;
    var spout = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.16, 0.95, 12),
      new THREE.MeshStandardMaterial({ color: 0x8F4B35, roughness: 0.42 })
 );
    spout.position.set(-0.92, 0.22, 0);
    spout.rotation.z = 0.92;
    var handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.08, 8, 18, Math.PI * 1.15),
      new THREE.MeshStandardMaterial({ color: 0x6E3726, roughness: 0.5 })
 );
    handle.position.set(0.85, 0.12, 0);
    handle.rotation.z = -Math.PI / 2;
    teapot.add(potBody, potLid, knob, spout, handle);
    teapot.position.set(2.1, 2.35, 0);
    scene.add(teapot);

    // Golden Tea Pouring Stream (visible while holding!)
    var streamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.9, 2.2, 0),
      new THREE.Vector3(0.32, 1.75, 0),
      new THREE.Vector3(0.02, 0.5, 0)
    ]);
    var pourStream = new THREE.Mesh(
      new THREE.TubeGeometry(streamCurve, 18, 0.048, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xD29346, emissive: 0x5E380B, emissiveIntensity: 0.35, transparent: true, opacity: 0.85 })
 );
    pourStream.visible = false;
    scene.add(pourStream);

    // Warm Bamboo Tea Candle on Left
    var candle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.7, 14), new THREE.MeshStandardMaterial({ color: 0xF5E7CE }));
    candle.position.set(-1.9, 0.46, -0.6);
    var flame = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 8), new THREE.MeshBasicMaterial({ color: 0xFFD066 }));
    flame.position.set(-1.9, 0.95, -0.6);
    var candleLight = new THREE.PointLight(0xFFC066, 1.1, 9);
    candleLight.position.set(-1.9, 1.2, -0.6);
    scene.add(candle, flame, candleLight);

    // Rising Soft Steam Puffs
    var steam = [];
    for (var s = 0; s < 14; s++) {
      var st = new THREE.Mesh(
        new THREE.SphereGeometry(0.14 + Math.random() * 0.1, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.14 })
 );
      st.position.set((Math.random() - 0.5) * 0.4, 1.2 + Math.random() * 1.6, (Math.random() - 0.5) * 0.4);
      st.userData = { speed: 0.35 + Math.random() * 0.35, phase: Math.random() * 6 };
      scene.add(st);
      steam.push(st);
    }

    // HUD
    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<div class="glass-pill">🍵 Tách trà: <strong id="tea-pct">0%</strong> &nbsp;•&nbsp; Bỏ qua: <strong id="res-cnt">0</strong> bẫy &nbsp;•&nbsp; Bị kéo đi: <strong id="cat-cnt">0</strong></div>' +
 '</div>' +
 '<div class="tea-hold-dock hud-interactive">' +
 '<div id="chaos-reveal-slot"></div>' +
 '<button class="tea-hold-btn" id="btn-hold-tea" type="button">🍵 Nhấn giữ (hoặc phím Space) để rót trà</button>' +
 '<button class="btn btn-ghost" id="btn-tea-reset" style="font-size:0.78rem;padding:6px 12px">Làm mới tách trà</button>' +
 '</div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.App.navigate('hub'); });

    var holdBtn = document.getElementById('btn-hold-tea');

    function startHold() {
      if (paused || progress >= 100) return;
      if (!running) beginSession();
      holding = true;
      holdBtn.classList.add('holding');
      holdBtn.textContent = '🍵 Đang rót trà... hít thở đều, mặc kệ thông báo';
    }

    function stopHold() {
      holding = false;
      holdBtn.classList.remove('holding');
      if (progress < 100 && !paused) holdBtn.textContent = '🍵 Nhấn giữ (hoặc Space) để rót tiếp';
    }

    holdBtn.addEventListener('pointerdown', function (e) { e.preventDefault(); startHold(); });
    window.addEventListener('pointerup', stopHold);
    holdBtn.addEventListener('pointerleave', stopHold);

    keyDownFn = function (e) { if (e.code === 'Space') { e.preventDefault(); if (!holding) startHold(); } };
    keyUpFn = function (e) { if (e.code === 'Space') { e.preventDefault(); stopHold(); } };
    document.addEventListener('keydown', keyDownFn);
    document.addEventListener('keyup', keyUpFn);

    document.getElementById('btn-tea-reset').addEventListener('click', function () {
      clearTraps();
      mount(hudEl);
    });

    function clearTraps() {
      activeTraps.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      activeTraps = [];
      if (spawnTimer) { clearInterval(spawnTimer); spawnTimer = null; }
    }

    function beginSession() {
      running = true;
      ns.Audio.bell(312, 2.2);
      spawnTimer = setInterval(function () {
        if (!paused && running && progress < 100) spawnTrap();
      }, 3000);
    }

    function spawnTrap() {
      var list = ns.Data.chaosTraps;
      var data = list[trapIndex % list.length];
      trapIndex++;

      var slots = [
        { top: '96px', left: '22px' },
        { top: '96px', right: '22px' },
        { bottom: '126px', left: '22px' },
        { bottom: '126px', right: '22px' }
      ];
      var pos = slots[Math.floor(Math.random() * slots.length)];

      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'chaos-trap hud-interactive';
      Object.keys(pos).forEach(function (k) { el.style[k] = pos[k]; });
      el.innerHTML =
 '<div class="trap-badge">● ' + data.badge + '</div>' +
 '<div style="font-size:0.84rem;font-weight:700;line-height:1.3;margin-bottom:4px">' + data.title + '</div>' +
 '<div style="font-size:0.75rem;font-weight:600;color:var(--accent)">' + data.cta + '</div>';

      el.addEventListener('click', function (e) {
        e.stopPropagation();
        triggerFreeze(data);
      });
      document.body.appendChild(el);
      activeTraps.push(el);
      ns.Audio.wood();

      setTimeout(function () {
        var i = activeTraps.indexOf(el);
        if (i !== -1 && !paused && progress < 100) {
          activeTraps.splice(i, 1);
          if (el.parentNode) el.parentNode.removeChild(el);
          resisted++;
          var rEl = document.getElementById('res-cnt');
          if (rEl) rEl.textContent = resisted;
        }
      }, 5000);
    }

    function triggerFreeze(data) {
      paused = true;
      holding = false;
      holdBtn.classList.remove('holding');
      caught++;
      var cEl = document.getElementById('cat-cnt');
      if (cEl) cEl.textContent = caught;
      activeTraps.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      activeTraps = [];
      ns.Audio.bell(215, 2.8);

      ns.App.showModal(
 '<div style="text-align:center">' +
 '<div style="display:inline-block;padding:4px 12px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:0.75rem;font-weight:700;margin-bottom:10px">THỜI GIAN ĐÓNG BĂNG • BẮT QUẢ TANG TÂM ' + data.type + '</div>' +
 '<h3 style="font-family:var(--font-serif);font-size:1.38rem;margin-bottom:8px">' + data.insight + '</h3>' +
 '<p style="font-size:0.92rem;color:var(--ink-muted);margin-bottom:18px">' + data.tip + '</p>' +
 '<button class="btn btn-primary" id="btn-resume-pour">Mỉm cười & quay lại rót trà →</button>' +
 '</div>',
        function () { paused = false; }
 );
      document.getElementById('btn-resume-pour').addEventListener('click', function () {
        ns.App.closeModal();
        paused = false;
      });
    }

    function completeTea() {
      paused = true;
      holding = false;
      clearTraps();
      holdBtn.classList.remove('holding');
      holdBtn.textContent = '✨ Tách trà đã đầy 100% — An trú trọn vẹn!';
      ns.Audio.bell(264, 4.2);

      var isNew = ns.State.unlockCard('tu-niem-xu-tinh-thuc');
      var card = ns.Data.dharmaCards['tu-niem-xu-tinh-thuc'];
      var slot = document.getElementById('chaos-reveal-slot');
      if (slot) {
        slot.innerHTML =
 '<div class="dharma-toast-card" style="margin-bottom:10px">' +
 '<div class="dharma-label">✨ Hoàn thành tách trà chánh niệm' + (isNew ? ' • Mở khóa thẻ kinh mới!' : '') + '</div>' +
 '<div class="dharma-quote">“' + card.quote + '”</div>' +
 '<div class="dharma-source">— ' + card.source + '</div>' +
 '<div class="dharma-explain">' + card.explain + '</div>' +
 '</div>';
      }
    }

    var potTilt = 0;

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onPause: function () {
        if (!paused) {
          pausedByReader = true;
          paused = true;
        }
        holding = false;
        if (holdBtn) holdBtn.classList.remove('holding');
      },
      onResume: function () {
        if (pausedByReader) {
          pausedByReader = false;
          if (progress < 100) paused = false;
        }
      },
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        var targetTilt = (holding && !paused && progress < 100) ? 0.56 : 0;
        potTilt += (targetTilt - potTilt) * Math.min(1, dt * 8);
        teapot.rotation.z = potTilt;
        teapot.position.y = 2.35 + Math.sin(elapsed * 1.5) * 0.04;
        pourStream.visible = potTilt > 0.35;

        if (holding && !paused && progress < 100) {
          progress = Math.min(100, progress + dt * 4.4);
          var pEl = document.getElementById('tea-pct');
          if (pEl) pEl.textContent = Math.floor(progress) + '%';
          var frac = Math.max(0.02, progress / 100);
          teaLiquid.scale.y = frac;
          teaLiquid.position.y = 0.22 + frac * 0.44;
          if (progress >= 100) completeTea();
        }

        flame.scale.y = 0.9 + Math.sin(elapsed * 13) * 0.15;
        candleLight.intensity = 1.0 + Math.sin(elapsed * 10) * 0.15;

        steam.forEach(function (st) {
          st.position.y += dt * st.userData.speed;
          st.position.x += Math.sin(elapsed + st.userData.phase) * dt * 0.12;
          st.material.opacity = Math.max(0, 0.16 * (1 - (st.position.y - 1.1) / 2.2));
          if (st.position.y > 3.2) {
            st.position.y = 1.1;
            st.position.x = (Math.random() - 0.5) * 0.35;
          }
        });
      },
      cleanup: function () {
        clearTraps();
        if (keyDownFn) document.removeEventListener('keydown', keyDownFn);
        if (keyUpFn) document.removeEventListener('keyup', keyUpFn);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['man-hinh-hon-loan'] = { mount: mount };
})(window);
