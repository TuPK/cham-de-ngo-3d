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
     09. SẮC TỨC THỊ KHÔNG — Bát Nhã Ba La Mật Đa Tâm Kinh
     ========================================================================= */
  function mountBatNhaTamKinh(hudEl) {
    var depth = 0;
    var sawEmpty = false;
    var unlocked = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">09. Sắc Tức Thị Không</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Nhìn bằng mắt thường, khối tinh thể trước mặt có vẻ đặc cứng bất biến. Hãy kéo <strong>Thấu Kính Quán Chiếu</strong> để nhìn xuyên vào bản chất Ngũ Uẩn:</p>' +
 '<div class="slider-box">' +
 '<label><span>Độ sâu Quán Chiếu</span><span id="bn-stage" style="color:var(--accent)">0% — Khối Sắc Đặc</span></label>' +
 '<input type="range" id="bn-slider" min="0" max="100" value="0" />' +
 '<div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--ink-soft);margin-top:4px"><span>Sắc (Đặc)</span><span>Không (Duyên hợp)</span><span>Không tức Sắc</span></div>' +
 '</div>' +
 '<div id="bn-insight" class="slider-box" style="font-size:0.83rem;color:var(--ink-muted)">Kéo thanh trượt từ 0% → 50% để thấy khối đặc rã thành 2.400 hạt ánh sáng rỗng không, rồi kéo tiếp lên 100% để thấy Không Tánh hiện lại thành đóa hoa sen.</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="bn-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 160);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.15, radius: 9.8, target: [0, 1.6, 0], autoRotate: true, autoRotateSpeed: 0.15 });

    var stars = ns.Three.createStarfield(1200, 70);
    stars.visible = isDark;
    scene.add(stars);

    var solidMat = new THREE.MeshStandardMaterial({
      color: 0x937EE8,
      emissive: 0x3D2B82,
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.32,
      transparent: true,
      opacity: 0.92
    });
    var solidCrystal = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 2), solidMat);
    solidCrystal.position.y = 1.6;
    scene.add(solidCrystal);

    var coreHalo = ns.Three.createGlowSprite('#C8B4FF', 5.4, 0.52);
    coreHalo.position.y = 1.6;
    scene.add(coreHalo);

    // 2,400 multi-colored luminous particles (Form -> Emptiness -> Sacred Lotus)
    var COUNT = 2400;
    var pForm = new Float32Array(COUNT * 3);
    var pEmpty = new Float32Array(COUNT * 3);
    var pLotus = new Float32Array(COUNT * 3);
    var pCurr = new Float32Array(COUNT * 3);
    var pCols = new Float32Array(COUNT * 3);
    var pal = [new THREE.Color(0xD5C2FF), new THREE.Color(0xFFE49E), new THREE.Color(0x9BE0FF), new THREE.Color(0xFFB8D4)];

    for (var i = 0; i < COUNT; i++) {
      var u = Math.random(), v = Math.random();
      var th = u * Math.PI * 2, ph = Math.acos(2 * v - 1);
      var r0 = 1.52 + (Math.random() - 0.5) * 0.22;
      pForm[i * 3] = r0 * Math.sin(ph) * Math.cos(th);
      pForm[i * 3 + 1] = 1.6 + r0 * Math.cos(ph);
      pForm[i * 3 + 2] = r0 * Math.sin(ph) * Math.sin(th);

      var r1 = 2.6 + Math.random() * 4.5;
      pEmpty[i * 3] = r1 * Math.sin(ph) * Math.cos(th);
      pEmpty[i * 3 + 1] = 1.6 + (Math.random() - 0.5) * 5.2;
      pEmpty[i * 3 + 2] = r1 * Math.sin(ph) * Math.sin(th);

      var petal = i % 10;
      var baseAng = (petal / 10) * Math.PI * 2;
      var t = Math.random();
      var spread = (Math.random() - 0.5) * 0.48;
      var rad = 0.22 + t * 2.75;
      var h = Math.sin(t * Math.PI) * 1.25 + t * 0.7;
      pLotus[i * 3] = Math.cos(baseAng + spread * (1 - t * 0.42)) * rad;
      pLotus[i * 3 + 1] = 0.72 + h;
      pLotus[i * 3 + 2] = Math.sin(baseAng + spread * (1 - t * 0.42)) * rad;

      pCurr[i * 3] = pForm[i * 3];
      pCurr[i * 3 + 1] = pForm[i * 3 + 1];
      pCurr[i * 3 + 2] = pForm[i * 3 + 2];

      var c = pal[i % pal.length];
      pCols[i * 3] = c.r; pCols[i * 3 + 1] = c.g; pCols[i * 3 + 2] = c.b;
    }

    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pCurr, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));
    var pMat = new THREE.PointsMaterial({
      size: 0.22,
      map: ns.Three.getGlowTexture('#FFFFFF'),
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    var points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // 5 High-segment Orbiting Rings representing Ngũ Uẩn
    var rings = [];
    for (var r = 0; r < 5; r++) {
      var rg = new THREE.Mesh(
        new THREE.TorusGeometry(2.15 + r * 0.36, 0.022, 12, 72),
        new THREE.MeshBasicMaterial({ color: 0xCEBEFF, transparent: true, opacity: 0.32 })
 );
      rg.position.y = 1.6;
      rg.rotation.set(r * 0.5, r * 0.7, 0);
      scene.add(rg);
      rings.push(rg);
    }

    document.getElementById('bn-slider').addEventListener('input', function (e) {
      depth = parseInt(e.target.value, 10);
      var stEl = document.getElementById('bn-stage');
      var inEl = document.getElementById('bn-insight');
      if (depth < 35) {
        stEl.textContent = depth + '% — Khối Sắc Đặc';
        inEl.textContent = 'Khi mới nhìn, vật chất và cảm xúc có vẻ rắn chắc, cố định.';
      } else if (depth <= 70) {
        sawEmpty = true;
        stEl.textContent = depth + '% — Sắc Tức Thị Không';
        inEl.textContent = 'Quán chiếu sâu hơn: khối rắn tan thành muôn hạt duyên hợp giữa khoảng không mênh mông — không có "cái tôi" cố định nào bên trong!';
      } else {
        stEl.textContent = depth + '% — Không Tức Thị Sắc';
        inEl.textContent = 'Tánh Không không phải hư vô chết lặng: chính nhờ rỗng rang không cố chấp mà mọi điều tốt đẹp như hoa sen mới có thể kết duyên hiện hữu!';
        if (!unlocked && sawEmpty && depth >= 92) {
          unlocked = true;
          ns.Audio.bell(288, 4.0);
          var isNew = ns.State.unlockCard('bat-nha-tam-kinh');
          renderCardReveal('bn-reveal', 'bat-nha-tam-kinh', isNew);
        }
      }
    });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); stars.visible = dark; },
      update: function (dt, elapsed) {
        solidCrystal.rotation.y += dt * 0.35;
        solidCrystal.rotation.x += dt * 0.18;
        solidMat.opacity = Math.max(0, 1 - depth / 38);
        solidCrystal.visible = solidMat.opacity > 0.02;

        var pos = pGeo.attributes.position.array;
        for (var i = 0; i < COUNT; i++) {
          var i3 = i * 3;
          var tx, ty, tz;
          if (depth <= 50) {
            var t1 = depth / 50;
            tx = pForm[i3] + (pEmpty[i3] - pForm[i3]) * t1;
            ty = pForm[i3 + 1] + (pEmpty[i3 + 1] - pForm[i3 + 1]) * t1;
            tz = pForm[i3 + 2] + (pEmpty[i3 + 2] - pForm[i3 + 2]) * t1;
          } else {
            var t2 = (depth - 50) / 50;
            tx = pEmpty[i3] + (pLotus[i3] - pEmpty[i3]) * t2;
            ty = pEmpty[i3 + 1] + (pLotus[i3 + 1] - pEmpty[i3 + 1]) * t2;
            tz = pEmpty[i3 + 2] + (pLotus[i3 + 2] - pEmpty[i3 + 2]) * t2;
          }
          pos[i3] += (tx - pos[i3]) * Math.min(1, dt * 5.2);
          pos[i3 + 1] += (ty - pos[i3 + 1]) * Math.min(1, dt * 5.2);
          pos[i3 + 2] += (tz - pos[i3 + 2]) * Math.min(1, dt * 5.2);
        }
        pGeo.attributes.position.needsUpdate = true;
        points.rotation.y = elapsed * 0.16;

        rings.forEach(function (rg, rIdx) {
          rg.rotation.x += dt * (0.18 + rIdx * 0.05);
          rg.rotation.y -= dt * (0.14 + rIdx * 0.04);
        });
      }
    });
  }

  /* =========================================================================
     10. NGÔI NHÀ LỬA & BA CỖ XE — Kinh Diệu Pháp Liên Hoa
     ========================================================================= */
  function mountPhapHoaNhaLua(hudEl) {
    var rescued = [false, false, false];
    var merged = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">10. Ngôi Nhà Lửa & Ba Cỗ Xe</h3>' +
 '<p id="ph-desc" style="font-size:0.83rem;color:var(--ink-muted)">Ngôi nhà cũ đang bốc khói phiền não, nhưng 3 người bên trong vẫn mải mê đồ chơi. Hãy thử cách dẫn họ ra khoảng đất trống an lành:</p>' +
 '<div id="ph-actions" style="display:flex;flex-direction:column;gap:8px">' +
 '<button class="btn btn-secondary" id="btn-ph-yell">📢 Quát mắng ép ra ngay</button>' +
 '<button class="btn btn-primary" id="btn-ph-c1">🐐 Phương tiện 1: Mời bằng Xe Dê (Nhẹ nhàng)</button>' +
 '<button class="btn btn-primary" id="btn-ph-c2">🦌 Phương tiện 2: Mời bằng Xe Hươu (Khám phá)</button>' +
 '<button class="btn btn-primary" id="btn-ph-c3">🐂 Phương tiện 3: Mời bằng Xe Trâu (Rộng lớn)</button>' +
 '</div>' +
 '<div id="ph-status" class="slider-box" style="font-size:0.82rem">Đã ra vùng đất an toàn: 0 / 3 người</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="ph-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.55, phi: 1.05, radius: 13.8, target: [0.5, 1.3, 0] });

    var stoneTex = ns.Three.getStoneTexture();
    var groundL = new THREE.Mesh(new THREE.BoxGeometry(8, 0.35, 13), new THREE.MeshStandardMaterial({ color: 0x7A6454, map: stoneTex, roughness: 0.9 }));
    groundL.position.set(-4, -0.17, 0); groundL.receiveShadow = true;
    var groundR = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.35, 13), new THREE.MeshStandardMaterial({ color: 0x67946C, roughness: 0.85 }));
    groundR.position.set(5.2, -0.17, 0); groundR.receiveShadow = true;
    scene.add(groundL, groundR);

    // Detailed Two-Tier Traditional Wooden Pavilion (Burning House)
    var house = new THREE.Group();
    house.position.set(-4, 0, 0);
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.35, 4.2), new THREE.MeshStandardMaterial({ color: 0xB8A692, map: stoneTex }));
    plinth.position.y = 0.17;
    var walls = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.3, 3.4), new THREE.MeshStandardMaterial({ color: 0xEEDFC8, roughness: 0.85 }));
    walls.position.y = 1.45;
    var roof1 = new THREE.Mesh(new THREE.ConeGeometry(3.35, 1.35, 4), new THREE.MeshStandardMaterial({ color: 0xB04A34, roughness: 0.65 }));
    roof1.position.y = 3.15; roof1.rotation.y = Math.PI / 4;
    var roof2 = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.05, 4), new THREE.MeshStandardMaterial({ color: 0xC45C42, roughness: 0.65 }));
    roof2.position.y = 4.15; roof2.rotation.y = Math.PI / 4;
    house.add(plinth, walls, roof1, roof2);

    // Wooden corner pillars
    var pilMat = new THREE.MeshStandardMaterial({ color: 0x6D3E25, roughness: 0.7 });
    [[-1.85, -1.75], [1.85, -1.75], [-1.85, 1.75], [1.85, 1.75]].forEach(function (p) {
      var pil = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 2.4, 14), pilMat);
      pil.position.set(p[0], 1.5, p[1]);
      house.add(pil);
    });
    scene.add(house);

    // Animated warm fire sprites & glowing embers on roof
    var flames = [];
    for (var f = 0; f < 8; f++) {
      var fl = ns.Three.createGlowSprite(f % 2 === 0 ? '#FF7A38' : '#FFD166', 1.5, 0.85);
      fl.position.set(-4 + (Math.random() - 0.5) * 2.4, 3.5 + Math.random() * 1.1, (Math.random() - 0.5) * 2.2);
      fl.userData = { baseY: fl.position.y, phase: f * 0.9 };
      scene.add(fl);
      flames.push(fl);
    }

    // 3 Smooth Stylized Figures
    var kids = [];
    var kidCols = [0xF2A65A, 0x76B59C, 0x7DA7D9];
    for (var k = 0; k < 3; k++) {
      var kg = new THREE.Group();
      var body = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 20), new THREE.MeshStandardMaterial({ color: kidCols[k], roughness: 0.55 }));
      body.position.y = 0.48;
      var head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 20), new THREE.MeshStandardMaterial({ color: 0xF5D7B7, roughness: 0.5 }));
      head.position.y = 1.04;
      kg.add(body, head);
      kg.position.set(-2.2, 0, (k - 1) * 1.15);
      kg.userData = { targetX: -2.2, targetZ: (k - 1) * 1.15 };
      scene.add(kg);
      kids.push(kg);
    }

    // Radiant Grand White Ox Cart (Đại Bạch Ngưu Xa — Nhất Thừa) with spinning wheels & lotus crown
    var grandCart = new THREE.Group();
    var whitePearlMat = new THREE.MeshStandardMaterial({ color: 0xFFFDF8, emissive: 0xE0BC6B, emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.2 });
    var goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xE8C060, metalness: 0.65, roughness: 0.25 });
    var cartBody = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.0, 1.8), whitePearlMat);
    cartBody.position.y = 1.05;
    var canopy = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.1, 16), goldTrimMat);
    canopy.position.y = 2.2;
    var cartLotus = ns.Three.createLotusMesh(0.75, 0xFAD1DC);
    cartLotus.position.y = 2.75;
    var cartHalo = ns.Three.createGlowSprite('#FFE8A6', 5.5, 0.55);
    cartHalo.position.y = 1.8;
    var wheels = [];
    [[-0.85, -0.95], [0.85, -0.95], [-0.85, 0.95], [0.85, 0.95]].forEach(function (w) {
      var wh = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 12, 28), goldTrimMat);
      wh.position.set(w[0], 0.48, w[1]);
      grandCart.add(wh);
      wheels.push(wh);
    });
    grandCart.add(cartBody, canopy, cartLotus, cartHalo);
    grandCart.position.set(5.6, 0, 0);
    grandCart.visible = false;
    scene.add(grandCart);

    document.getElementById('btn-ph-yell').addEventListener('click', function () {
      ns.Audio.wood();
      document.getElementById('ph-desc').innerHTML =
 '<strong style="color:var(--accent)">Họ không nghe!</strong> Càng quát mắng ép buộc, người đang mải mê trong khổ đau càng co cụm lại. Hãy dùng <em>phương tiện thiện xảo</em> phù hợp từng người.';
    });

    function rescueKid(i, btnId, label) {
      if (rescued[i]) return;
      rescued[i] = true;
      ns.Audio.chime();
      kids[i].userData.targetX = 3.2;
      kids[i].userData.targetZ = (i - 1) * 1.4;
      var btn = document.getElementById(btnId);
      if (btn) { btn.disabled = true; btn.className = 'btn btn-sage'; btn.textContent = '✓ Đã ra an toàn (' + label + ')'; }
      var count = rescued.filter(Boolean).length;
      document.getElementById('ph-status').textContent = 'Đã ra vùng đất an toàn: ' + count + ' / 3 người';
      if (count === 3 && !merged) {
        merged = true;
        grandCart.visible = true;
        orbit.flyTo({ target: [4.4, 1.5, 0], radius: 11.5 });
        ns.Audio.bell(264, 4.0);
        document.getElementById('ph-desc').innerHTML =
 '<strong style="color:var(--sage)">✨ Cả 3 đều đã ra khỏi nhà lửa!</strong> Ba phương tiện nhỏ hợp nhất thành một cỗ <strong>Đại Bạch Ngưu Xa (Nhất Thừa)</strong> sáng rực bình đẳng cho tất cả.';
        var isNew = ns.State.unlockCard('phap-hoa-nha-lua');
        renderCardReveal('ph-reveal', 'phap-hoa-nha-lua', isNew);
      }
    }

    document.getElementById('btn-ph-c1').addEventListener('click', function () { rescueKid(0, 'btn-ph-c1', 'Xe Dê'); });
    document.getElementById('btn-ph-c2').addEventListener('click', function () { rescueKid(1, 'btn-ph-c2', 'Xe Hươu'); });
    document.getElementById('btn-ph-c3').addEventListener('click', function () { rescueKid(2, 'btn-ph-c3', 'Xe Trâu'); });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        flames.forEach(function (fl) {
          fl.position.y = fl.userData.baseY + Math.sin(elapsed * 6 + fl.userData.phase) * 0.25;
          fl.scale.setScalar(1.35 + Math.sin(elapsed * 8 + fl.userData.phase) * 0.3);
          fl.visible = !merged;
        });
        kids.forEach(function (kg, idx) {
          kg.position.x += (kg.userData.targetX - kg.position.x) * Math.min(1, dt * 3);
          kg.position.z += (kg.userData.targetZ - kg.position.z) * Math.min(1, dt * 3);
          kg.position.y = Math.abs(Math.sin(elapsed * 4 + idx)) * 0.1;
        });
        if (grandCart.visible) {
          grandCart.position.y = Math.sin(elapsed * 2) * 0.08;
          cartLotus.rotation.y += dt * 0.4;
          wheels.forEach(function (wh) { wh.rotation.z -= dt * 0.6; });
        }
      }
    });
  }

  /* =========================================================================
     11. LƯỚI NGỌC ĐẾ THÍCH — Kinh Hoa Nghiêm
     ========================================================================= */
  function mountLuoiNgocHoaNghiem(hudEl) {
    var ripplesSent = 0;
    var activeHex = 0x4EA8DE;
    var unlocked = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">11. Lưới Ngọc Đế Thích</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Chọn một sắc niệm lành rồi <strong>chạm vào bất kỳ viên ngọc nào</strong> (hoặc bấm nút dưới) để xem ánh sáng phản chiếu xuyên suốt toàn bộ mạng lưới:</p>' +
 '<div class="chip-wrap" id="hn-colors">' +
 '<button class="chip-btn active" data-col="0x4EA8DE">💙 Bình an</button>' +
 '<button class="chip-btn" data-col="0xF299B0">💗 Từ bi</button>' +
 '<button class="chip-btn" data-col="0xE8BD5A">💛 Trí tuệ</button>' +
 '<button class="chip-btn" data-col="0x68BA8E">💚 Biết ơn</button>' +
 '</div>' +
 '<button class="btn btn-primary" id="btn-hn-pulse">✨ Gửi ánh sáng vào 1 viên ngọc</button>' +
 '<div id="hn-count" style="font-size:0.8rem;color:var(--ink-muted)">Số lần lan tỏa tương duyên: 0 / 3</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="hn-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 160);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.15, radius: 13.5, target: [0, 1.5, 0], autoRotate: true, autoRotateSpeed: 0.14 });

    var stars = ns.Three.createStarfield(1400, 80);
    stars.visible = isDark;
    scene.add(stars);

    var jewels = [];
    var jewelMeshes = [];
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));
    var N = 26;
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2;
      var rad = Math.sqrt(1 - y * y);
      var theta = goldenAngle * i;
      var pos = new THREE.Vector3(Math.cos(theta) * rad * 4.4, 1.5 + y * 3.6, Math.sin(theta) * rad * 4.4);

      var mat = new THREE.MeshStandardMaterial({
        color: 0xD8E8F4,
        emissive: 0x2A3D52,
        emissiveIntensity: 0.48,
        roughness: 0.1,
        metalness: 0.42
      });
      var mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 2), mat);
      mesh.position.copy(pos);
      mesh.userData = { idx: i };
      var halo = ns.Three.createGlowSprite('#A8D8FF', 1.65, 0.42);
      mesh.add(halo);
      scene.add(mesh);
      jewelMeshes.push(mesh);
      jewels.push({ mesh: mesh, halo: halo, pos: pos, targetColor: new THREE.Color(0xD8E8F4), delay: 0 });
    }

    var linePts = [];
    for (var a = 0; a < N; a++) {
      for (var b = a + 1; b < N; b++) {
        if (jewels[a].pos.distanceTo(jewels[b].pos) < 3.9) {
          linePts.push(jewels[a].pos.x, jewels[a].pos.y, jewels[a].pos.z);
          linePts.push(jewels[b].pos.x, jewels[b].pos.y, jewels[b].pos.z);
        }
      }
    }
    var lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3));
    var lineMat = new THREE.LineBasicMaterial({ color: 0x9BC8E8, transparent: true, opacity: 0.45 });
    scene.add(new THREE.LineSegments(lineGeo, lineMat));

    function triggerJewel(originIdx) {
      var origin = jewels[originIdx].pos;
      var col = new THREE.Color(activeHex);
      lineMat.color.copy(col);
      ns.Audio.bell(320 + (originIdx % 5) * 35, 2.6);

      jewels.forEach(function (jw) {
        var dist = jw.pos.distanceTo(origin);
        jw.pendingColor = col.clone();
        jw.delay = dist * 0.07;
      });

      ripplesSent++;
      document.getElementById('hn-count').textContent = 'Số lần lan tỏa tương duyên: ' + Math.min(ripplesSent, 3) + ' / 3';
      if (!unlocked && ripplesSent >= 3) {
        unlocked = true;
        var isNew = ns.State.unlockCard('hoa-nghiem-luoi-ngoc');
        renderCardReveal('hn-reveal', 'hoa-nghiem-luoi-ngoc', isNew);
      }
    }

    hudEl.querySelectorAll('#hn-colors .chip-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        hudEl.querySelectorAll('#hn-colors .chip-btn').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        activeHex = parseInt(b.getAttribute('data-col'), 16);
        ns.Audio.wood();
      });
    });

    document.getElementById('btn-hn-pulse').addEventListener('click', function () {
      triggerJewel(Math.floor(Math.random() * N));
    });

    var dom = ns.Three.getDomElement();
    function onClick(e) {
      if (orbit.wasDrag()) return;
      var hits = ns.Three.raycastFromEvent(e, camera, jewelMeshes);
      if (hits.length > 0) triggerJewel(hits[0].object.userData.idx);
    }
    dom.addEventListener('click', onClick);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); stars.visible = dark; },
      update: function (dt) {
        jewels.forEach(function (jw) {
          jw.mesh.rotation.y += dt * 0.55;
          jw.mesh.rotation.x += dt * 0.3;
          if (jw.pendingColor) {
            jw.delay -= dt;
            if (jw.delay <= 0) {
              jw.targetColor.copy(jw.pendingColor);
              jw.halo.material.color.copy(jw.pendingColor);
              jw.mesh.scale.setScalar(1.45);
              jw.pendingColor = null;
            }
          }
          jw.mesh.material.color.lerp(jw.targetColor, Math.min(1, dt * 6));
          jw.mesh.material.emissive.lerp(jw.targetColor, Math.min(1, dt * 5));
          jw.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 4));
        });
      },
      cleanup: function () { dom.removeEventListener('click', onClick); }
    });
  }

  /* =========================================================================
     12. CĂN PHÒNG BẤT NHỊ — Kinh Duy Ma Cật
     ========================================================================= */
  function mountDuyMaCatBatNhi(hudEl) {
    var pairs = ns.Data.nonDualPairs;
    var mergedFlags = pairs.map(function () { return false; });
    var unlocked = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">12. Căn Phòng Bất Nhị</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Tâm trí thường bị xé đôi bởi các cặp đối lập. Hãy bấm hòa hợp từng cặp nhị nguyên để bước vào <strong>Cửa Bất Nhị</strong>:</p>' +
 '<div id="dm-buttons" style="display:flex;flex-direction:column;gap:8px"></div>' +
 '<div id="dm-insight" class="slider-box" style="font-size:0.83rem;color:var(--ink-muted)">Chọn một cặp đối lập bên trên để hòa hợp chúng vào Vòng Tròn Nhất Thể ở giữa.</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="dm-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.25, phi: 1.15, radius: 11.2, target: [0, 1.9, 0] });

    // Reflective Zen Stone Floor
    var floor = new THREE.Mesh(
      new THREE.CircleGeometry(10, 56),
      new THREE.MeshStandardMaterial({ color: isDark ? 0x1A1E28 : 0xD9CCBA, map: ns.Three.getStoneTexture(), roughness: 0.35, metalness: 0.2 })
 );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    var enso = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.085, 20, 80),
      new THREE.MeshStandardMaterial({ color: 0xE5BF6A, emissive: 0x7A5610, emissiveIntensity: 0.5, metalness: 0.55, roughness: 0.22 })
 );
    enso.position.y = 2.0;
    scene.add(enso);
    var ensoHalo = ns.Three.createGlowSprite('#FFE59E', 5.8, 0.34);
    ensoHalo.position.y = 2.0;
    scene.add(ensoHalo);

    var pairMeshes = [];
    pairs.forEach(function (pr, idx) {
      var y = 0.8 + idx * 0.85;
      var mL = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 1),
        new THREE.MeshStandardMaterial({ color: 0xDE7A58, roughness: 0.25, metalness: 0.25 })
 );
      mL.position.set(-3.4, y, 0);
      var mR = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 1),
        new THREE.MeshStandardMaterial({ color: 0x5A92C4, roughness: 0.25, metalness: 0.25 })
 );
      mR.position.set(3.4, y, 0);

      var mergedOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.44, 28, 28),
        new THREE.MeshStandardMaterial({ color: 0xFFF5E2, emissive: 0xD9A84E, emissiveIntensity: 0.6, roughness: 0.15, metalness: 0.2 })
 );
      mergedOrb.position.set(0, y, 0);
      mergedOrb.add(ns.Three.createGlowSprite('#FFE8A6', 1.8, 0.55));
      mergedOrb.visible = false;

      scene.add(mL, mR, mergedOrb);
      pairMeshes.push({ left: mL, right: mR, merged: mergedOrb, active: false });
    });

    var fireflies = ns.Three.createAmbientParticles(65, 16, '#FFE39E');
    scene.add(fireflies);

    var btnHost = document.getElementById('dm-buttons');
    pairs.forEach(function (pr, idx) {
      var b = document.createElement('button');
      b.className = 'btn btn-secondary';
      b.textContent = '☯️ Hòa hợp: ' + pr.left + ' ↔ ' + pr.right;
      b.addEventListener('click', function () {
        if (mergedFlags[idx]) return;
        mergedFlags[idx] = true;
        pairMeshes[idx].active = true;
        ns.Audio.chime();
        b.className = 'btn btn-sage';
        b.textContent = '✓ Bất Nhị: ' + pr.left + ' & ' + pr.right;
        document.getElementById('dm-insight').innerHTML = '<strong>✨ ' + pr.left + ' ↔ ' + pr.right + ':</strong> ' + pr.insight;
        if (!unlocked && mergedFlags.every(Boolean)) {
          unlocked = true;
          ns.Audio.bell(256, 4.2);
          var isNew = ns.State.unlockCard('duy-ma-cat-bat-nhi');
          renderCardReveal('dm-reveal', 'duy-ma-cat-bat-nhi', isNew);
        }
      });
      btnHost.appendChild(b);
    });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        floor.material.color.setHex(dark ? 0x1A1E28 : 0xD9CCBA);
      },
      update: function (dt, elapsed) {
        enso.rotation.z = elapsed * 0.25;
        pairMeshes.forEach(function (pm, idx) {
          pm.left.rotation.y += dt * 0.7;
          pm.right.rotation.y -= dt * 0.7;
          if (pm.active) {
            pm.left.position.x += (0 - pm.left.position.x) * Math.min(1, dt * 4);
            pm.right.position.x += (0 - pm.right.position.x) * Math.min(1, dt * 4);
            if (Math.abs(pm.left.position.x) < 0.2) {
              pm.left.visible = false;
              pm.right.visible = false;
              pm.merged.visible = true;
              pm.merged.scale.setScalar(1 + Math.sin(elapsed * 2.5 + idx) * 0.08);
            }
          }
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['bat-nha-tam-kinh'] = { mount: mountBatNhaTamKinh };
  ns.Scenes['phap-hoa-nha-lua'] = { mount: mountPhapHoaNhaLua };
  ns.Scenes['luoi-ngoc-hoa-nghiem'] = { mount: mountLuoiNgocHoaNghiem };
  ns.Scenes['duy-ma-cat-bat-nhi'] = { mount: mountDuyMaCatBatNhi };
})(window);
