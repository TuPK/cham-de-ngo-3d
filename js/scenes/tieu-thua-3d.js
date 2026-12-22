(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function renderCardReveal(slotId, cardId, isNew) {
    var card = ns.Data.dharmaCards[cardId];
    var slot = document.getElementById(slotId);
    if (!slot || !card) return;
    slot.innerHTML =
 '<div class="dharma-toast-card hud-interactive">' +
 '<div class="dharma-label">✨ Khoảnh khắc ngộ ra' + (isNew ? ' • Đã mở khóa thẻ kinh!' : '') + '</div>' +
 '<div class="dharma-quote">“' + card.quote + '”</div>' +
 '<div class="dharma-source">— ' + card.source + '</div>' +
 '<div class="dharma-explain">' + card.explain + '</div>' +
 '</div>';
  }

  /* =========================================================================
     06. BÁNH XE CHUYỂN PHÁP LUÂN & TRUNG ĐẠO (Tương Ưng Bộ SN 56.11)
     ========================================================================= */
  function mountChuyenPhapLuan(hudEl) {
    var strings = [
      { id: 's1', name: 'Công việc ↔ Nghỉ ngơi', val: 88 },
      { id: 's2', name: 'Kỷ luật ↔ Thư giãn', val: 15 },
      { id: 's3', name: 'Nỗ lực ↔ Buông lỏng', val: 82 }
    ];
    var wheelSpins = 0;
    var unlocked = false;
    var eightPath = [
 'Chánh Kiến (Hiểu đúng)', 'Chánh Tư Duy (Nghĩ lành)', 'Chánh Ngữ (Nói chân thật)', 'Chánh Nghiệp (Làm tử tế)',
 'Chánh Mạng (Sống lương thiện)', 'Chánh Tinh Tấn (Nỗ lực đúng)', 'Chánh Niệm (Tỉnh thức)', 'Chánh Định (Tâm vững chãi)'
    ];

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">06. Chuyển Pháp Luân & Trung Đạo</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Đức Phật từng ví tâm người như dây đàn: quá căng thì đứt, quá chùng thì không vang. Hãy chỉnh cả 3 dây về vùng <strong>Trung Đạo (45–60%)</strong>:</p>' +
 '<div id="cpl-sliders" style="display:flex;flex-direction:column;gap:8px"></div>' +
 '<div id="cpl-status" class="slider-box" style="font-size:0.83rem">Chỉnh 3 dây đàn vào vùng cân bằng để khai mở Bánh Xe 8 Nan (Bát Chánh Đạo).</div>' +
 '<button class="btn btn-primary" id="btn-spin-wheel" style="display:none">☸️ Xoay Bánh Xe Bát Chánh Đạo</button>' +
 '</div>' +
 '<div class="bottom-bar"><div id="cpl-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.28, phi: 1.12, radius: 10.5, target: [0, 1.9, 0] });

    // Textured Carved Stone Pedestal + Lotus Rim
    var base = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 4.0, 0.55, 48),
      new THREE.MeshStandardMaterial({ color: 0xD2C2AC, map: ns.Three.getStoneTexture(), roughness: 0.8 })
 );
    base.position.y = -0.25;
    base.receiveShadow = true;
    scene.add(base);

    // Ornate 8-spoked Golden Dharmachakra Wheel (High-segment smooth geometry)
    var wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, 2.45, -1.0);
    var goldMat = new THREE.MeshStandardMaterial({ color: 0xE6B954, metalness: 0.68, roughness: 0.24, emissive: 0x6B480A, emissiveIntensity: 0.18 });
    var outerRim = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.13, 20, 64), goldMat);
    var midRim = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.05, 14, 56), goldMat);
    var innerHub = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.1, 16, 36), goldMat);
    var hubCore = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 24), goldMat);
    var wheelHalo = ns.Three.createGlowSprite('#FFE28F', 5.2, 0.28);
    wheelGroup.add(outerRim, midRim, innerHub, hubCore, wheelHalo);

    for (var i = 0; i < 8; i++) {
      var ang = (i / 8) * Math.PI * 2;
      var spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 4.0, 14), goldMat);
      spoke.rotation.z = ang;
      wheelGroup.add(spoke);
      var finial = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), goldMat);
      finial.position.set(Math.cos(ang) * 2.22, Math.sin(ang) * 2.22, 0);
      wheelGroup.add(finial);
    }
    scene.add(wheelGroup);

    // Sculpted Rosewood Lute Frame & 3 Luminous Strings
    var woodMat = new THREE.MeshStandardMaterial({ color: 0x6E472B, roughness: 0.42, metalness: 0.08 });
    var topBridge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.2, 0.32), woodMat);
    topBridge.position.set(0, 3.65, 1.7);
    var botBridge = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.26, 0.42), woodMat);
    botBridge.position.set(0, 0.16, 1.7);
    var sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.6, 16), woodMat);
    sideL.position.set(-1.85, 1.9, 1.7);
    var sideR = sideL.clone();
    sideR.position.x = 1.85;
    scene.add(topBridge, botBridge, sideL, sideR);

    var stringMeshes = [];
    for (var s = 0; s < 3; s++) {
      var sx = (s - 1) * 1.15;
      var peg = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), goldMat);
      peg.position.set(sx, 3.82, 1.7);
      scene.add(peg);

      var sMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.036, 3.45, 14),
        new THREE.MeshStandardMaterial({ color: 0xD9534F, emissive: 0x5A1A18, emissiveIntensity: 0.35, metalness: 0.4, roughness: 0.25 })
 );
      sMesh.position.set(sx, 1.9, 1.7);
      scene.add(sMesh);
      stringMeshes.push(sMesh);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function isBalanced(v) { return v >= 45 && v <= 60; }
    function allBalanced() { return strings.every(function (st) { return isBalanced(st.val); }); }

    var slidersHost = document.getElementById('cpl-sliders');
    strings.forEach(function (st) {
      var box = document.createElement('div');
      box.className = 'slider-box';
      box.innerHTML =
 '<label><span>' + st.name + '</span><span id="lbl-' + st.id + '"></span></label>' +
 '<input type="range" id="rng-' + st.id + '" min="5" max="95" value="' + st.val + '" />';
      slidersHost.appendChild(box);

      document.getElementById('rng-' + st.id).addEventListener('input', function (e) {
        st.val = parseInt(e.target.value, 10);
        if (isBalanced(st.val)) ns.Audio.chime();
        else ns.Audio.wood();
        updateState();
      });
    });

    var wheelVel = 0.25;
    function updateState() {
      strings.forEach(function (st, idx) {
        var lbl = document.getElementById('lbl-' + st.id);
        var m = stringMeshes[idx];
        if (st.val < 45) {
          lbl.textContent = 'Quá chùng (' + st.val + '%)';
          lbl.style.color = 'var(--ink-soft)';
          m.material.color.setHex(0x8A98A8);
          m.material.emissive.setHex(0x222A33);
        } else if (st.val > 60) {
          lbl.textContent = 'Quá căng! (' + st.val + '%)';
          lbl.style.color = 'var(--danger)';
          m.material.color.setHex(0xD94E4A);
          m.material.emissive.setHex(0x6E1815);
        } else {
          lbl.textContent = '✓ Trung Đạo (' + st.val + '%)';
          lbl.style.color = 'var(--sage)';
          m.material.color.setHex(0x68C996);
          m.material.emissive.setHex(0x1E7A4B);
        }
      });

      var ready = allBalanced();
      var spinBtn = document.getElementById('btn-spin-wheel');
      var statusEl = document.getElementById('cpl-status');
      if (ready) {
        goldMat.emissiveIntensity = 0.6;
        wheelHalo.material.opacity = 0.65;
        spinBtn.style.display = 'inline-flex';
        statusEl.innerHTML = '<strong style="color:var(--sage)">✨ Cả 3 dây đã hài hòa Trung Đạo!</strong> Hãy bấm nút dưới để xoay Bánh Xe Bát Chánh Đạo.';
      } else {
        goldMat.emissiveIntensity = 0.18;
        wheelHalo.material.opacity = 0.28;
        spinBtn.style.display = 'none';
      }
    }

    document.getElementById('btn-spin-wheel').addEventListener('click', function () {
      wheelVel = 4.2;
      wheelSpins++;
      ns.Audio.bell(288 + (wheelSpins % 4) * 32, 3.0);
      var pathItem = eightPath[(wheelSpins - 1) % eightPath.length];
      document.getElementById('cpl-status').innerHTML = '<strong>☸️ ' + pathItem + '</strong> — Bánh xe Pháp đang xoay đều êm ái (' + Math.min(wheelSpins, 2) + '/2 vòng).';
      if (!unlocked && wheelSpins >= 2) {
        unlocked = true;
        var isNew = ns.State.unlockCard('chuyen-phap-luan');
        renderCardReveal('cpl-reveal', 'chuyen-phap-luan', isNew);
      }
    });

    updateState();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        wheelVel = Math.max(allBalanced() ? 0.65 : 0.12, wheelVel - dt * 1.1);
        wheelGroup.rotation.z -= wheelVel * dt;
        stringMeshes.forEach(function (m, idx) {
          var v = strings[idx].val;
          var vib = v > 60 ? Math.sin(elapsed * 42) * 0.065 : isBalanced(v) ? Math.sin(elapsed * 12 + idx) * 0.022 : 0;
          m.position.x = (idx - 1) * 1.15 + vib;
          m.scale.x = v < 45 ? 1.32 : 1;
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     07. CHIẾC CÂN KALAMA (Tăng Chi Bộ AN 3.65)
     ========================================================================= */
  function mountCanKalama(hudEl) {
    var cases = ns.Data.kalamaCases;
    var idx = 0;
    var wiseCount = 0;
    var targetTilt = 0;
    var currentTilt = 0;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">07. Chiếc Cân Kalama</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Giữa muôn ngàn tin đồn, số đông và uy quyền — hãy đặt từng luồng tin lên <strong>Chiếc Cân Trí Tuệ</strong> để tự kiểm chứng.</p>' +
 '<div id="kalama-box" class="slider-box"></div>' +
 '<div id="kalama-fb" style="font-size:0.83rem;color:var(--ink-muted)"></div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="kalama-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 130);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.2, phi: 1.15, radius: 10.2, target: [0, 1.85, 0] });

    // Marble Base
    var marble = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3.2, 0.35, 48),
      new THREE.MeshStandardMaterial({ color: 0xDDD0BE, map: ns.Three.getStoneTexture(), roughness: 0.6 })
 );
    marble.position.y = -0.15;
    marble.receiveShadow = true;
    scene.add(marble);

    var brassMat = new THREE.MeshStandardMaterial({ color: 0xD4A44C, metalness: 0.72, roughness: 0.24 });
    var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.28, 3.45, 28), brassMat);
    pillar.position.y = 1.72;
    var finialTop = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), brassMat);
    finialTop.position.y = 3.55;
    var foot = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.55, 0.32, 36), brassMat);
    foot.position.y = 0.16;
    scene.add(pillar, finialTop, foot);

    var beamGroup = new THREE.Group();
    beamGroup.position.y = 3.38;
    var beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.4, 20), brassMat);
    beam.rotation.z = Math.PI / 2;
    beamGroup.add(beam);

    function createPan(xPos, panColor) {
      var panG = new THREE.Group();
      panG.position.set(xPos, -1.35, 0);
      var dish = new THREE.Mesh(
        new THREE.CylinderGeometry(1.02, 0.65, 0.2, 36),
        new THREE.MeshStandardMaterial({ color: panColor, metalness: 0.55, roughness: 0.28 })
 );
      var rim = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.035, 12, 36), brassMat);
      rim.rotation.x = Math.PI / 2; rim.position.y = 0.1;
      panG.add(dish, rim);

      // 3 delicate suspension cords
      for (var c = 0; c < 3; c++) {
        var ca = (c / 3) * Math.PI * 2;
        var cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.48, 8), brassMat);
        cord.position.set(Math.cos(ca) * 0.46, 0.72, Math.sin(ca) * 0.46);
        cord.rotation.z = Math.cos(ca) * 0.32;
        cord.rotation.x = -Math.sin(ca) * 0.32;
        panG.add(cord);
      }
      return panG;
    }

    var leftPan = createPan(-2.5, 0x8E7968);
    var rightPan = createPan(2.5, 0xE6C272);
    beamGroup.add(leftPan, rightPan);
    scene.add(beamGroup);

    var fireflies = ns.Three.createAmbientParticles(70, 16, '#FFD990');
    scene.add(fireflies);

    function addOrbToPan(isRight) {
      var orb = new THREE.Mesh(
        isRight ? new THREE.OctahedronGeometry(0.26, 1) : new THREE.DodecahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({
          color: isRight ? 0x6CD6A4 : 0xB85A56,
          emissive: isRight ? 0x247A52 : 0x521C1A,
          emissiveIntensity: 0.48,
          roughness: 0.18,
          metalness: 0.25
        })
 );
      var pan = isRight ? rightPan : leftPan;
      var cnt = pan.children.length - 5;
      orb.position.set(((cnt % 3) - 1) * 0.36, 0.26 + Math.floor(cnt / 3) * 0.35, ((cnt % 2) - 0.5) * 0.28);
      pan.add(orb);
    }

    function renderCase() {
      var box = document.getElementById('kalama-box');
      if (idx >= cases.length) {
        targetTilt = 0;
        ns.Audio.bell(264, 3.8);
        var isNew = ns.State.unlockCard('kinh-kalama');
        renderCardReveal('kalama-reveal', 'kinh-kalama', isNew);
        box.innerHTML =
 '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">⚖️ Bạn đã kiểm chứng xong ' + cases.length + ' tình huống (' + wiseCount + '/' + cases.length + ' sáng suốt)!</div>' +
 '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Chiếc cân Kalama đã về thế quân bình — không tin mù quáng, cũng không bác bỏ cực đoan.</p>' +
 '<button class="btn btn-secondary" id="btn-kalama-retry">Thử lại</button>';
        document.getElementById('btn-kalama-retry').addEventListener('click', function () { mountCanKalama(hudEl); });
        return;
      }
      var c = cases[idx];
      var isPositiveCase = (idx === 3);
      box.innerHTML =
 '<div style="font-size:0.72rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + c.tag + ' • Câu ' + (idx + 1) + '/' + cases.length + '</div>' +
 '<div style="font-family:var(--font-serif);font-size:1.02rem;margin-bottom:12px">' + c.claim + '</div>' +
 '<div style="display:flex;flex-direction:column;gap:7px">' +
 '<button class="btn btn-sage" id="btn-k-verify">🔍 ' + (isPositiveCase ? 'Thử nghiệm thấy an lạc → Đón nhận' : 'Tự kiểm chứng: thiếu căn cứ / gây hại → Chưa vội tin') + '</button>' +
 '<button class="btn btn-secondary" id="btn-k-blind">💨 ' + (isPositiveCase ? 'Bác bỏ ngay không thèm thử' : 'Tin ngay vì nghe số đông / uy quyền nói') + '</button>' +
 '</div>';

      document.getElementById('btn-k-verify').addEventListener('click', function () {
        ns.Audio.chime();
        wiseCount++;
        targetTilt = -0.22;
        addOrbToPan(true);
        document.getElementById('kalama-fb').innerHTML = '<strong style="color:var(--sage)">✓ Sáng suốt:</strong> ' + c.wiseFeedback;
        idx++;
        renderCase();
      });

      document.getElementById('btn-k-blind').addEventListener('click', function () {
        ns.Audio.wood();
        targetTilt = 0.28;
        addOrbToPan(false);
        document.getElementById('kalama-fb').innerHTML = '<strong style="color:var(--accent)">⚠ Lưu ý:</strong> ' + c.blindFeedback;
        idx++;
        renderCase();
      });
    }

    renderCase();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        currentTilt += (targetTilt - currentTilt) * Math.min(1, dt * 4);
        beamGroup.rotation.z = currentTilt + Math.sin(elapsed * 1.4) * 0.018;
        leftPan.rotation.z = -beamGroup.rotation.z;
        rightPan.rotation.z = -beamGroup.rotation.z;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     08. VÒNG SÓNG TỪ BI (Tiểu Bộ — Metta Sutta Sn 1.8)
     ========================================================================= */
  function mountVongSongTuBi(hudEl) {
    var ringsData = ns.Data.compassionRings;
    var activeStep = 0;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">08. Vòng Sóng Từ Bi</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Mặt hồ đang có những khối đá gai góc của căng thẳng và ác cảm. Hãy gửi từng đợt sóng Từ Bi từ tâm mình lan dần ra 4 vòng tròn:</p>' +
 '<div id="metta-card" class="slider-box"></div>' +
 '<div id="metta-progress" style="font-size:0.8rem;color:var(--ink-muted)">Tiến độ lan tỏa: 0/4 vòng</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="metta-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 0.96, radius: 13.5, target: [0, 0.5, 0], autoRotate: true, autoRotateSpeed: 0.09 });

    var waterBump = ns.Three.getWaterBumpTexture();
    var pond = new THREE.Mesh(
      new THREE.CircleGeometry(16, 64),
      new THREE.MeshStandardMaterial({
        color: isDark ? 0x162838 : 0x72ABB8,
        roughness: 0.16,
        metalness: 0.32,
        bumpMap: waterBump,
        bumpScale: 0.04
      })
 );
    pond.rotation.x = -Math.PI / 2;
    pond.receiveShadow = true;
    scene.add(pond);

    var heartLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.56, 28, 28),
      new THREE.MeshStandardMaterial({ color: 0xFFE6A8, emissive: 0xE59A54, emissiveIntensity: 0.85 })
 );
    heartLamp.position.y = 0.72;
    scene.add(heartLamp);
    var heartHalo = ns.Three.createGlowSprite('#FFD98F', 3.2, 0.65);
    heartHalo.position.y = 0.72;
    scene.add(heartHalo);

    var ringGroups = [];
    var pulseWaves = [];

    ringsData.forEach(function (rd, rIdx) {
      var rg = new THREE.Group();
      var circle = new THREE.Mesh(
        new THREE.RingGeometry(rd.radius - 0.045, rd.radius + 0.045, 72),
        new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
 );
      circle.rotation.x = -Math.PI / 2;
      circle.position.y = 0.04;
      rg.add(circle);

      var items = [];
      var count = 5 + rIdx * 2;
      for (var k = 0; k < count; k++) {
        var ang = (k / count) * Math.PI * 2 + rIdx * 0.4;
        var rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.32, 0),
          new THREE.MeshStandardMaterial({ color: 0x6E6A66, roughness: 0.88 })
 );
        rock.position.set(Math.cos(ang) * rd.radius, 0.28, Math.sin(ang) * rd.radius);
        rg.add(rock);

        var lotus = ns.Three.createLotusMesh(0.5, rd.color);
        lotus.position.set(Math.cos(ang) * rd.radius, 0.08, Math.sin(ang) * rd.radius);
        lotus.visible = false;
        rg.add(lotus);

        items.push({ rock: rock, lotus: lotus });
      }
      scene.add(rg);
      ringGroups.push({ circle: circle, items: items, data: rd });
    });

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFD8E0');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('metta-card');
      document.getElementById('metta-progress').textContent = 'Tiến độ lan tỏa: ' + activeStep + '/4 vòng';
      if (activeStep >= ringsData.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-tu-bi');
        renderCardReveal('metta-reveal', 'kinh-tu-bi', isNew);
        box.innerHTML =
 '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌸 Cả 4 vòng sóng Từ Bi đã nở hoa sen rực rỡ!</div>' +
 '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Khi lòng bạn ấm áp với chính mình, ánh sáng ấy tự nhiên lan ra cả những người khó mến nhất.</p>' +
 '<button class="btn btn-secondary" id="btn-metta-replay">Lan tỏa lại từ đầu</button>';
        document.getElementById('btn-metta-replay').addEventListener('click', function () { mountVongSongTuBi(hudEl); });
        return;
      }
      var cur = ringsData[activeStep];
      box.innerHTML =
 '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + '</div>' +
 '<div style="font-family:var(--font-serif);font-size:1.02rem;margin-bottom:12px">“' + cur.wish + '”</div>' +
 '<button class="btn btn-primary" id="btn-send-metta" style="width:100%">🌸 Gửi vòng sóng Từ Bi</button>';

      document.getElementById('btn-send-metta').addEventListener('click', function () {
        ns.Audio.bell(260 + activeStep * 36, 2.8);
        var rg = ringGroups[activeStep];
        rg.circle.material.color.setHex(cur.color);
        rg.circle.material.opacity = 0.78;
        rg.items.forEach(function (it) {
          it.rock.visible = false;
          it.lotus.visible = true;
        });

        var w = new THREE.Mesh(
          new THREE.RingGeometry(0.4, 0.75, 64),
          new THREE.MeshBasicMaterial({ color: cur.color, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
 );
        w.rotation.x = -Math.PI / 2;
        w.position.y = 0.12;
        scene.add(w);
        pulseWaves.push(w);

        activeStep++;
        renderStep();
      });
    }

    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        pond.material.color.setHex(dark ? 0x162838 : 0x72ABB8);
      },
      update: function (dt, elapsed) {
        waterBump.offset.x = elapsed * 0.012;
        heartLamp.position.y = 0.72 + Math.sin(elapsed * 2) * 0.08;
        heartHalo.position.y = heartLamp.position.y;
        heartLamp.scale.setScalar(1 + Math.sin(elapsed * 2.5) * 0.06);
        for (var i = pulseWaves.length - 1; i >= 0; i--) {
          var pw = pulseWaves[i];
          pw.scale.addScalar(dt * 4.5);
          pw.material.opacity -= dt * 0.55;
          if (pw.material.opacity <= 0) { scene.remove(pw); pulseWaves.splice(i, 1); }
        }
        ringGroups.forEach(function (rg, rIdx) {
          rg.items.forEach(function (it, k) {
            if (it.lotus.visible) {
              it.lotus.position.y = 0.08 + Math.sin(elapsed * 1.8 + k + rIdx) * 0.04;
              it.lotus.rotation.y += dt * 0.22;
            }
          });
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['chuyen-phap-luan'] = { mount: mountChuyenPhapLuan };
  ns.Scenes['can-kalama'] = { mount: mountCanKalama };
  ns.Scenes['vong-song-tu-bi'] = { mount: mountVongSongTuBi };
})(window);
