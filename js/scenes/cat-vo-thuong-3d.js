(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function mount(hudEl) {
    var symmetry = 8;
    var activeHex = '#E6AD55';
    var drawMode = true; // true = pour sand directly on table; false = orbit camera
    var isDrawing = false;
    var dissolving = false;
    var dissolvedOnce = false;
    var soundTick = 0;

    var MAX_GRAINS = 14000;
    var grainCount = 0;
    var positions = new Float32Array(MAX_GRAINS * 3);
    var colors = new Float32Array(MAX_GRAINS * 3);
    var velocities = new Float32Array(MAX_GRAINS * 3);
    // Park unused vertices far away
    for (var initI = 0; initI < MAX_GRAINS; initI++) positions[initI * 3 + 1] = -999;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, {
      theta: 0, phi: 0.42, radius: 10.5, minPhi: 0.15, maxPhi: 1.25, target: [0, 0.4, 0], enabled: false
    });

    // Ornate Circular Wooden Mandala Altar Table
    var tableOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(4.55, 4.75, 0.48, 48),
      new THREE.MeshStandardMaterial({ color: 0x5B3F2E, roughness: 0.72 })
 );
    tableOuter.position.y = 0;
    tableOuter.receiveShadow = true;
    scene.add(tableOuter);

    // Dark Slate Sand Canvas Disc (Raycast target!)
    var sandDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.2, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x1C1816, roughness: 0.92 })
 );
    sandDisc.position.y = 0.24;
    sandDisc.receiveShadow = true;
    scene.add(sandDisc);

    // Subtle concentric gold guide rings on table
    [1.0, 2.0, 3.0, 3.9].forEach(function (r) {
      var gr = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.015, r + 0.015, 64),
        new THREE.MeshBasicMaterial({ color: 0xC29545, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
 );
      gr.rotation.x = -Math.PI / 2;
      gr.position.y = 0.285;
      scene.add(gr);
    });

    // 4 Warm Flickering 3D Candles around the Mandala Altar
    var candleFlames = [];
    var candleLights = [];
    for (var c = 0; c < 4; c++) {
      var ca = (c / 4) * Math.PI * 2 + Math.PI / 4;
      var cx = Math.cos(ca) * 4.85, cz = Math.sin(ca) * 4.85;
      var wax = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.16, 0.52, 12),
        new THREE.MeshStandardMaterial({ color: 0xF4E7CF, roughness: 0.65 })
 );
      wax.position.set(cx, 0.35, cz);
      var flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, 0.22, 8),
        new THREE.MeshBasicMaterial({ color: 0xFFCC66 })
 );
      flame.position.set(cx, 0.72, cz);
      scene.add(wax, flame);
      candleFlames.push(flame);

      if (c % 2 === 0) {
        var pl = new THREE.PointLight(0xFFB85C, 0.9, 10);
        pl.position.set(cx, 1.1, cz);
        scene.add(pl);
        candleLights.push(pl);
      }
    }

    // GPU Sand Points Mesh
    var sandGeo = new THREE.BufferGeometry();
    sandGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sandGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    var sandMat = new THREE.PointsMaterial({
      size: 0.15,
      map: ns.Three.getGlowTexture('#FFFFFF'),
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    var sandPoints = new THREE.Points(sandGeo, sandMat);
    scene.add(sandPoints);

    function addGrain(x, z, colObj) {
      var idx = grainCount % MAX_GRAINS;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = 0.31 + Math.random() * 0.08;
      positions[idx * 3 + 2] = z;
      colors[idx * 3] = colObj.r;
      colors[idx * 3 + 1] = colObj.g;
      colors[idx * 3 + 2] = colObj.b;
      velocities[idx * 3] = 0;
      velocities[idx * 3 + 1] = 0;
      velocities[idx * 3 + 2] = 0;
      grainCount = Math.min(MAX_GRAINS, grainCount + 1);
    }

    function pourSymmetric(wx, wz, hexStr, density) {
      var dist = Math.hypot(wx, wz);
      if (dist > 4.08) return;
      var baseAngle = Math.atan2(wz, wx);
      var col = new THREE.Color(hexStr || activeHex);
      for (var s = 0; s < symmetry; s++) {
        var stepAng = (s * Math.PI * 2) / symmetry;
        for (var mirror = -1; mirror <= 1; mirror += 2) {
          var a = mirror === 1 ? baseAngle + stepAng : -baseAngle + stepAng;
          var px = Math.cos(a) * dist;
          var pz = Math.sin(a) * dist;
          for (var g = 0; g < density; g++) {
            addGrain(px + (Math.random() - 0.5) * 0.12, pz + (Math.random() - 0.5) * 0.12, col);
          }
        }
      }
      sandGeo.attributes.position.needsUpdate = true;
      sandGeo.attributes.color.needsUpdate = true;
      var el = document.getElementById('grain-cnt');
      if (el) el.textContent = grainCount.toLocaleString('vi-VN');
    }

    // Seed delicate center golden lotus ring
    for (var s0 = 0; s0 < 40; s0++) {
      var a0 = (s0 / 40) * Math.PI * 2;
      addGrain(Math.cos(a0) * 0.45, Math.sin(a0) * 0.45, new THREE.Color('#E6AD55'));
    }
    sandGeo.attributes.position.needsUpdate = true;
    sandGeo.attributes.color.needsUpdate = true;

    // HUD
    var palettes = ['#E6AD55', '#DE6E4B', '#72B89B', '#F5EDE0', '#7098D4', '#E58FA5'];
    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-mode-toggle">✏️ Đang ở chế độ Rắc Cát (Bấm để Xoay)</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">03. Cát Vô Thường</h3>' +
 '<p style="font-size:0.82rem;color:var(--ink-muted)">Kéo trực tiếp trên mặt bàn tròn để rắc hàng ngàn hạt cát đối xứng lung linh.</p>' +
 '<div><div style="font-size:0.8rem;font-weight:600">Chọn màu cát khoáng:</div><div class="palette-row" id="m-palettes"></div></div>' +
 '<div class="slider-box">' +
 '<label><span>Số cánh đối xứng</span><span id="sym-lbl">8 cánh</span></label>' +
 '<input type="range" id="sym-range" min="6" max="12" step="2" value="8" />' +
 '</div>' +
 '<div class="slider-box">' +
 '<label><span>Hóa một chấp niệm thành cát</span></label>' +
 '<div style="display:flex;gap:6px"><input class="text-input" id="worry-inp" maxlength="36" placeholder="VD: Áp lực, sự tự hào..." /><button class="btn btn-secondary" id="btn-worry" style="padding:8px 12px">Rắc</button></div>' +
 '</div>' +
 '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
 '<button class="btn btn-primary" id="btn-wind" style="flex:1">🌬️ Thổi gió buông bỏ</button>' +
 '<button class="btn btn-ghost" id="btn-no-save">💾 Lưu ảnh?</button>' +
 '</div>' +
 '<div id="mandala-note" style="font-size:0.79rem;color:var(--ink-muted)">Đã rắc <strong id="grain-cnt">' + grainCount + '</strong> hạt cát.</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="mandala-reveal-slot"></div></div>' +
 '<div class="center-verse-overlay" id="kimcang-overlay">' +
 '<blockquote>“Tất cả pháp hữu vi<br>Như mộng, huyễn, bào, ảnh<br>Như sương cũng như điện<br>Hãy quán chiếu như vậy.”<div style="font-size:0.86rem;opacity:0.8;margin-top:8px">— Kinh Kim Cang</div></blockquote>' +
 '</div>';

    var stageEl = document.getElementById('webgl-stage');
    stageEl.classList.add('draw-mode');

    var palEl = document.getElementById('m-palettes');
    palettes.forEach(function (hex, idx) {
      var b = document.createElement('button');
      b.className = 'swatch' + (idx === 0 ? ' active' : '');
      b.style.background = hex;
      b.addEventListener('click', function () {
        palEl.querySelectorAll('.swatch').forEach(function (s) { s.classList.remove('active'); });
        b.classList.add('active');
        activeHex = hex;
      });
      palEl.appendChild(b);
    });

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.App.navigate('hub'); });

    document.getElementById('btn-mode-toggle').addEventListener('click', function () {
      drawMode = !drawMode;
      orbit.state.enabled = !drawMode;
      stageEl.classList.toggle('draw-mode', drawMode);
      this.textContent = drawMode
        ? '✏️ Đang ở chế độ Rắc Cát (Bấm để Xoay)'
 : '🌀 Đang ở chế độ Xoay (Bấm để Rắc Cát)';
      if (!drawMode) orbit.flyTo({ phi: 0.92, radius: 10.2 });
      else orbit.flyTo({ phi: 0.42, radius: 10.5 });
    });

    document.getElementById('sym-range').addEventListener('input', function (e) {
      symmetry = parseInt(e.target.value, 10);
      document.getElementById('sym-lbl').textContent = symmetry + ' cánh';
    });

    document.getElementById('btn-no-save').addEventListener('click', function () {
      ns.Audio.wood();
      document.getElementById('mandala-note').innerHTML =
 '<span style="color:var(--accent)"><strong>Cố tình không có nút Lưu!</strong> Giống nghi thức tranh cát Mạn-đà-la Tây Tạng, kiệt tác này sinh ra để bạn trọn vẹn thưởng thức rồi buông tay.</span>';
    });

    document.getElementById('btn-worry').addEventListener('click', function () {
      var inp = document.getElementById('worry-inp');
      var txt = (inp.value || '').trim();
      if (!txt || dissolving) return;
      var hash = 0;
      for (var i = 0; i < txt.length; i++) hash = ((hash << 5) - hash) + txt.charCodeAt(i);
      var baseR = 1.0 + (Math.abs(hash) % 24) * 0.11;
      for (var k = 0; k < 32; k++) {
        var ang = (k / 32) * (Math.PI * 2 / symmetry);
        var rad = baseR + Math.sin(k * 0.8 + hash) * 0.42;
        pourSymmetric(Math.cos(ang) * rad, Math.sin(ang) * rad, activeHex, 3);
      }
      ns.Audio.chime();
      ns.App.toast('“' + txt + '” đã hóa thành vòng cát lấp lánh.');
      inp.value = '';
    });

    document.getElementById('btn-wind').addEventListener('click', function () {
      if (dissolving) return;
      if (grainCount < 100) {
        ns.App.toast('Hãy rắc thêm vài nét cát trên mặt bàn trước khi thổi gió nhé!');
        return;
      }
      dissolving = true;
      ns.Audio.wind(3.8);
      setTimeout(function () { ns.Audio.bell(220, 4.4); }, 350);
      // Tilt camera down slightly so watching particles swirl skyward in 3D is breathtaking!
      orbit.flyTo({ phi: 0.95, radius: 11.2 });

      for (var i = 0; i < grainCount; i++) {
        var px = positions[i * 3], pz = positions[i * 3 + 2];
        var ang = Math.atan2(pz, px);
        velocities[i * 3] = -Math.sin(ang) * (1.8 + Math.random() * 2.4) + 1.2;
        velocities[i * 3 + 1] = 1.2 + Math.random() * 2.8;
        velocities[i * 3 + 2] = Math.cos(ang) * (1.8 + Math.random() * 2.4);
      }

      setTimeout(function () {
        var ov = document.getElementById('kimcang-overlay');
        if (ov) ov.classList.add('show');
      }, 800);

      setTimeout(function () {
        dissolving = false;
        grainCount = 0;
        for (var k = 0; k < MAX_GRAINS; k++) positions[k * 3 + 1] = -999;
        sandGeo.attributes.position.needsUpdate = true;
        var el = document.getElementById('grain-cnt');
        if (el) el.textContent = '0';
        var ov = document.getElementById('kimcang-overlay');
        if (ov) ov.classList.remove('show');
        if (drawMode) orbit.flyTo({ phi: 0.42, radius: 10.5 });

        if (!dissolvedOnce) {
          dissolvedOnce = true;
          var isNew = ns.State.unlockCard('kim-cang-vo-thuong');
          var card = ns.Data.dharmaCards['kim-cang-vo-thuong'];
          var slot = document.getElementById('mandala-reveal-slot');
          if (slot) {
            slot.innerHTML =
 '<div class="dharma-toast-card hud-interactive">' +
 '<div class="dharma-label">✨ Khoảnh khắc buông xả' + (isNew ? ' • Mở khóa thẻ kinh mới!' : '') + '</div>' +
 '<div class="dharma-quote">“' + card.quote + '”</div>' +
 '<div class="dharma-source">— ' + card.source + '</div>' +
 '<div class="dharma-explain">' + card.explain + '</div>' +
 '</div>';
          }
        }
      }, 4000);
    });

    var dom = ns.Three.getDomElement();
    function tryPour(e) {
      if (!drawMode || dissolving) return;
      var hits = ns.Three.raycastFromEvent(e, camera, [sandDisc]);
      if (hits.length > 0) {
        var pt = hits[0].point;
        pourSymmetric(pt.x, pt.z, activeHex, 2);
        soundTick++;
        if (soundTick % 4 === 0) ns.Audio.sand();
      }
    }

    function onDown(e) { if (drawMode && !dissolving) { isDrawing = true; tryPour(e); } }
    function onMove(e) { if (isDrawing && drawMode && !dissolving) tryPour(e); }
    function onUp() { isDrawing = false; }

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        candleFlames.forEach(function (fl, idx) {
          fl.scale.y = 0.9 + Math.sin(elapsed * 14 + idx * 2) * 0.16;
        });
        candleLights.forEach(function (pl, idx) {
          pl.intensity = 0.85 + Math.sin(elapsed * 11 + idx) * 0.18;
        });

        if (dissolving && grainCount > 0) {
          for (var i = 0; i < grainCount; i++) {
            var ix = i * 3;
            positions[ix] += velocities[ix] * dt;
            positions[ix + 1] += velocities[ix + 1] * dt;
            positions[ix + 2] += velocities[ix + 2] * dt;
            // Gentle spiral swirl
            var x = positions[ix], z = positions[ix + 2];
            velocities[ix] += (-z * 0.35 + 0.6) * dt;
            velocities[ix + 2] += (x * 0.35) * dt;
          }
          sandGeo.attributes.position.needsUpdate = true;
        }
      },
      cleanup: function () {
        stageEl.classList.remove('draw-mode');
        dom.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['cat-vo-thuong'] = { mount: mount };
})(window);
