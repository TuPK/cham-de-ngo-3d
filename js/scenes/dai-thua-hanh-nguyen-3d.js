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
     13. AO SEN THẤT BẢO — Kinh A Di Đà (Hệ Tịnh Độ)
     ========================================================================= */
  function mountAoSenTinhDo(hudEl) {
    var beats = 0;
    var unlocked = false;
    var jewelCols = [0xF5A3B7, 0xF2C166, 0x85D4A8, 0x7EC4E8, 0xC6A2F0, 0xF5B58C, 0xFFF2B8];

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">13. Ao Sen Thất Bảo</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Mặt hồ đang phủ sương mù vọng niệm. Hãy chạm giữ sự chuyên nhất qua <strong>7 nhịp chuông thanh tịnh</strong> để từng đóa sen ánh sáng nở rộ:</p>' +
 '<div class="slider-box">' +
 '<label><span>Nhịp Nhất Tâm</span><span id="td-count">0 / 7 đóa sen</span></label>' +
 '<div class="meter-bar"><div class="meter-fill" id="td-bar" style="width:0%;background:var(--gold)"></div></div>' +
 '</div>' +
 '<button class="btn btn-primary" id="btn-td-chant" style="width:100%">🪷 Thỉnh 1 nhịp Nhất Tâm</button>' +
 '</div>' +
 '<div class="bottom-bar"><div id="td-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 160);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.0, radius: 12.5, target: [0, 0.6, 0], autoRotate: true, autoRotateSpeed: 0.09 });

    var stars = ns.Three.createStarfield(1400, 80);
    stars.visible = isDark;
    scene.add(stars);

    var waterBump = ns.Three.getWaterBumpTexture();
    var water = new THREE.Mesh(
      new THREE.CircleGeometry(18, 64),
      new THREE.MeshStandardMaterial({
        color: isDark ? 0x132236 : 0x5594A8,
        roughness: 0.14,
        metalness: 0.38,
        bumpMap: waterBump,
        bumpScale: 0.04
      })
 );
    water.rotation.x = -Math.PI / 2;
    water.receiveShadow = true;
    scene.add(water);

    var mists = [];
    for (var m = 0; m < 7; m++) {
      var mc = ns.Three.createCloudMesh();
      var ma = (m / 7) * Math.PI * 2;
      mc.position.set(Math.cos(ma) * 3.8, 1.3 + (m % 2) * 0.5, Math.sin(ma) * 3.8);
      scene.add(mc);
      mists.push(mc);
    }

    var lotuses = [];
    var lotusCoords = [[0, 0], [2.4, 0.8], [-2.2, 1.3], [1.6, -2.1], [-1.9, -1.8], [3.5, -1.4], [-3.4, -0.4]];
    lotusCoords.forEach(function (c, i) {
      var lt = ns.Three.createLotusMesh(i === 0 ? 1.25 : 0.88, jewelCols[i]);
      lt.position.set(c[0], 0.08, c[1]);
      lt.scale.setScalar(0.01);
      lt.visible = false;
      scene.add(lt);
      lotuses.push({ mesh: lt, targetScale: i === 0 ? 1.25 : 0.88, open: false });
    });

    var fireflies = ns.Three.createAmbientParticles(110, 18, '#FFE8A6');
    scene.add(fireflies);

    document.getElementById('btn-td-chant').addEventListener('click', function () {
      if (beats >= 7) return;
      ns.Audio.bell(256 + beats * 24, 3.0);
      lotuses[beats].mesh.visible = true;
      lotuses[beats].open = true;
      if (mists[beats]) mists[beats].visible = false;
      beats++;
      document.getElementById('td-count').textContent = beats + ' / 7 đóa sen';
      document.getElementById('td-bar').style.width = Math.round((beats / 7) * 100) + '%';

      if (beats === 7 && !unlocked) {
        unlocked = true;
        ns.Audio.bell(320, 4.2);
        var btn = document.getElementById('btn-td-chant');
        btn.className = 'btn btn-sage';
        btn.textContent = '✨ Tâm Tịnh — Ao Sen Thất Bảo đã nở trọn!';
        var isNew = ns.State.unlockCard('tinh-do-ao-sen');
        renderCardReveal('td-reveal', 'tinh-do-ao-sen', isNew);
      }
    });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        water.material.color.setHex(dark ? 0x132236 : 0x5594A8);
        stars.visible = dark;
      },
      update: function (dt, elapsed) {
        waterBump.offset.x = elapsed * 0.014;
        lotuses.forEach(function (lt, i) {
          if (lt.open) {
            var s = lt.mesh.scale.x + (lt.targetScale - lt.mesh.scale.x) * Math.min(1, dt * 4);
            lt.mesh.scale.setScalar(s);
            lt.mesh.position.y = 0.08 + Math.sin(elapsed * 1.7 + i) * 0.04;
            lt.mesh.rotation.y += dt * 0.18;
          }
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     14. VƯỜN HẠT GIỐNG A-LẠI-DA — Kinh Giải Thâm Mật (Duy Thức)
     ========================================================================= */
  function mountDuyThucHatGiong(hudEl) {
    var seeds = ns.Data.alayaSeeds;
    var wateredTotal = 0;
    var goodTotal = 0;
    var unlocked = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">14. Hạt Giống A-Lại-Da</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Bên dưới tầng đất (A-lại-da thức) có đủ mọi hạt giống thiện và bất thiện. Hãy chọn <strong>tưới nước</strong> cho vài hạt giống để xem khu vườn tâm thức trỗi dậy điều gì:</p>' +
 '<div class="chip-wrap" id="dt-chips"></div>' +
 '<div id="dt-log" class="slider-box" style="font-size:0.82rem;color:var(--ink-muted)">Đã tưới: 0 hạt (hãy tưới ít nhất 3 hạt giống lành để chuyển hóa khu vườn).</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="dt-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.08, radius: 11.5, target: [0, 0.4, 0] });

    // Glass-Walled Terrarium Cross-Section
    var deepSoil = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 2.2, 5.2),
      new THREE.MeshStandardMaterial({ color: 0x4E3928, transparent: true, opacity: 0.62, roughness: 0.85 })
 );
    deepSoil.position.y = -1.15;
    scene.add(deepSoil);

    var glassFrame = new THREE.Mesh(
      new THREE.BoxGeometry(7.32, 2.28, 5.32),
      new THREE.MeshStandardMaterial({ color: 0xDFF2FA, transparent: true, opacity: 0.18, roughness: 0.1, metalness: 0.2 })
 );
    glassFrame.position.y = -1.15;
    scene.add(glassFrame);

    var topGrass = new THREE.Mesh(
      new THREE.BoxGeometry(7.36, 0.26, 5.36),
      new THREE.MeshStandardMaterial({ color: 0x629162, roughness: 0.82 })
 );
    topGrass.position.y = 0.06;
    topGrass.receiveShadow = true;
    scene.add(topGrass);

    var seedOrbs = [];
    seeds.forEach(function (sd, idx) {
      var x = -2.4 + (idx % 3) * 2.4;
      var z = idx < 3 ? -1.1 : 1.1;
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 20, 20),
        new THREE.MeshStandardMaterial({
          color: sd.good ? 0x86E0A2 : 0xC4625C,
          emissive: sd.good ? 0x267A40 : 0x561C18,
          emissiveIntensity: 0.5
        })
 );
      orb.position.set(x, -1.1, z);
      orb.add(ns.Three.createGlowSprite(sd.good ? '#86E0A2' : '#D46E68', 1.2, 0.45));
      scene.add(orb);
      seedOrbs.push({ orb: orb, x: x, z: z });
    });

    var sprouts = [];

    function waterSeed(sd, idx) {
      wateredTotal++;
      var pos = seedOrbs[idx];
      var sx = pos.x + (Math.random() - 0.5) * 0.55;
      var sz = pos.z + (Math.random() - 0.5) * 0.55;

      // Glowing root filament connecting underground seed -> surface
      var rootGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(pos.x, -1.1, pos.z),
        new THREE.Vector3(sx, 0.15, sz)
      ]);
      scene.add(new THREE.Line(rootGeo, new THREE.LineBasicMaterial({ color: sd.good ? 0x86E0A2 : 0xB8625C, transparent: true, opacity: 0.65 })));

      if (sd.good) {
        goodTotal++;
        ns.Audio.chime();
        var flower = ns.Three.createLotusMesh(0.62, 0xF2A3B0);
        flower.position.set(sx, 0.24, sz);
        flower.scale.setScalar(0.05);
        scene.add(flower);
        sprouts.push({ mesh: flower, target: 0.64 });
        document.getElementById('dt-log').innerHTML = '<strong style="color:var(--sage)">🌸 Tưới hạt "' + sd.name + '":</strong> ' + sd.desc + ' — Hoa lành vừa nở trên khu vườn!';
      } else {
        ns.Audio.wood();
        var thorn = new THREE.Mesh(
          new THREE.ConeGeometry(0.22, 0.98, 7),
          new THREE.MeshStandardMaterial({ color: 0x5A4848, roughness: 0.88 })
 );
        thorn.position.set(sx, 0.58, sz);
        thorn.scale.setScalar(0.05);
        scene.add(thorn);
        sprouts.push({ mesh: thorn, target: 1.0 });
        document.getElementById('dt-log').innerHTML = '<strong style="color:var(--accent)">🌵 Tưới hạt "' + sd.name + '":</strong> ' + sd.desc + ' — Bụi gai vừa trỗi dậy!';
      }

      if (!unlocked && goodTotal >= 3 && wateredTotal >= 4) {
        unlocked = true;
        ns.Audio.bell(288, 3.8);
        var isNew = ns.State.unlockCard('duy-thuc-hat-giong');
        renderCardReveal('dt-reveal', 'duy-thuc-hat-giong', isNew);
      }
    }

    var chipHost = document.getElementById('dt-chips');
    seeds.forEach(function (sd, idx) {
      var b = document.createElement('button');
      b.className = 'chip-btn';
      b.textContent = (sd.good ? '💧 ' : '🌧️ ') + sd.name;
      b.addEventListener('click', function () { waterSeed(sd, idx); });
      chipHost.appendChild(b);
    });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        seedOrbs.forEach(function (s, i) {
          s.orb.position.y = -1.1 + Math.sin(elapsed * 2 + i) * 0.08;
        });
        sprouts.forEach(function (sp) {
          var s = sp.mesh.scale.x + (sp.target - sp.mesh.scale.x) * Math.min(1, dt * 4);
          sp.mesh.scale.setScalar(s);
        });
      }
    });
  }

  /* =========================================================================
     15. CHIẾC GƯƠNG KHÔNG BỤI — Pháp Bảo Đàn Kinh (Thiền Tông)
     ========================================================================= */
  function mountThienTongGuongSang(hudEl) {
    var wipes = 0;
    var awakened = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">15. Chiếc Gương Không Bụi</h3>' +
 '<p id="tt-desc" style="font-size:0.83rem;color:var(--ink-muted)">Tấm gương đồng trước mặt liên tục bị mây bụi phiền não bám vào. Hãy thử lau chùi mặt gương:</p>' +
 '<div style="display:flex;flex-direction:column;gap:8px">' +
 '<button class="btn btn-secondary" id="btn-tt-wipe">🧹 Lau bụi trên gương (Tiệm tu)</button>' +
 '<button class="btn btn-primary" id="btn-tt-awaken" style="display:none">🌕 Nhìn thấu bản tâm — Xưa nay không một vật</button>' +
 '</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="tt-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.18, phi: 1.15, radius: 9.5, target: [0, 1.85, 0] });

    var stars = ns.Three.createStarfield(1400, 80);
    stars.visible = false;
    scene.add(stars);

    var mirrorGroup = new THREE.Group();
    mirrorGroup.position.y = 1.9;
    var rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.15, 20, 64),
      new THREE.MeshStandardMaterial({ color: 0xC4944E, metalness: 0.72, roughness: 0.28 })
 );
    var glass = new THREE.Mesh(
      new THREE.CircleGeometry(1.72, 64),
      new THREE.MeshStandardMaterial({ color: 0xE2ECF8, metalness: 0.85, roughness: 0.1, side: THREE.DoubleSide })
 );
    var stand = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.36, 0.95), new THREE.MeshStandardMaterial({ color: 0x6B472B, roughness: 0.45 }));
    stand.position.y = -1.88;
    mirrorGroup.add(rim, glass, stand);
    scene.add(mirrorGroup);

    var dusts = [];
    for (var d = 0; d < 32; d++) {
      var a = Math.random() * Math.PI * 2;
      var r = Math.random() * 1.48;
      var sp = new THREE.Mesh(
        new THREE.SphereGeometry(0.14 + Math.random() * 0.1, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x7E7870, transparent: true, opacity: 0.85 })
 );
      sp.position.set(Math.cos(a) * r, 1.9 + Math.sin(a) * r, 0.12);
      scene.add(sp);
      dusts.push(sp);
    }

    var fullMoon = new THREE.Group();
    fullMoon.position.set(0, 2.2, -3.5);
    var moonOrb = new THREE.Mesh(new THREE.SphereGeometry(2.1, 40, 40), new THREE.MeshBasicMaterial({ color: 0xFFF7DC }));
    var moonHalo = ns.Three.createGlowSprite('#FFF0B8', 8.5, 0.75);
    fullMoon.add(moonOrb, moonHalo);
    fullMoon.visible = false;
    scene.add(fullMoon);

    document.getElementById('btn-tt-wipe').addEventListener('click', function () {
      if (awakened) return;
      wipes++;
      ns.Audio.wind(0.8);
      dusts.forEach(function (sp) { sp.material.opacity = 0.16; });
      if (wipes === 1) {
        document.getElementById('tt-desc').textContent = 'Mặt gương sáng lên đôi chút, nhưng chỉ vài giây sau bụi phiền não lại bay tới bám tiếp... Thử lau thêm lần nữa xem!';
      } else {
        document.getElementById('tt-desc').innerHTML =
 'Cứ cố gồng mình lau mãi thật mệt mỏi! Kệ của Lục Tổ Huệ Năng bỗng vang lên: <em>"Bản tâm vốn rộng như bầu trời — nếu không chấp vào chiếc gương, bụi bám vào đâu?"</em>';
        document.getElementById('btn-tt-awaken').style.display = 'inline-flex';
      }
    });

    document.getElementById('btn-tt-awaken').addEventListener('click', function () {
      if (awakened) return;
      awakened = true;
      ns.Audio.bell(256, 4.4);
      mirrorGroup.visible = false;
      dusts.forEach(function (sp) { sp.visible = false; });
      fullMoon.visible = true;
      stars.visible = true;
      scene.background = new THREE.Color(0x0B101D);
      scene.fog = new THREE.FogExp2(0x0B101D, 0.014);
      document.getElementById('btn-tt-wipe').style.display = 'none';
      document.getElementById('btn-tt-awaken').textContent = '✨ Bản tâm trong vắt như trăng sáng';
      document.getElementById('btn-tt-awaken').className = 'btn btn-sage';
      var isNew = ns.State.unlockCard('thien-tong-guong-sang');
      renderCardReveal('tt-reveal', 'thien-tong-guong-sang', isNew);
    });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { if (!awakened) ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        if (!awakened) {
          dusts.forEach(function (sp) { sp.material.opacity = Math.min(0.85, sp.material.opacity + dt * 0.22); });
        } else {
          fullMoon.scale.setScalar(1 + Math.sin(elapsed * 1.5) * 0.03);
          stars.rotation.y = elapsed * 0.015;
        }
      }
    });
  }

  /* =========================================================================
     16. NGỌN ĐÈN TRONG HẦM TỐI — Kinh Địa Tạng
     ========================================================================= */
  function mountDiaTangDaiNguyen(hudEl) {
    var litCount = 0;
    var unlocked = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">16. Ngọn Đèn Trong Hầm Tối</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Trong không gian tối tăm có 5 ngọn đèn của những người đang lạc lối đã tắt. Bạn đang cầm viên <strong>Minh Châu</strong> — hãy mồi sáng từng ngọn đèn:</p>' +
 '<button class="btn btn-primary" id="btn-dt-light" style="width:100%">🏮 Thắp sáng 1 ngọn đèn cho người lạc</button>' +
 '<div id="dt-light-count" class="slider-box" style="font-size:0.82rem">Đã thắp sáng: 0 / 5 ngọn đèn</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="dt-lamp-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    scene.background = new THREE.Color(0x0A0D14);
    scene.fog = new THREE.FogExp2(0x0A0D14, 0.042);

    var amb = new THREE.AmbientLight(0x363D54, 0.45);
    scene.add(amb);
    var pearlLight = new THREE.PointLight(0xFFD57E, 1.6, 18);
    pearlLight.position.set(0, 1.8, 3.8);
    scene.add(pearlLight);

    var orbit = ns.Three.createOrbit(camera, { theta: 0.25, phi: 1.15, radius: 11.5, target: [0, 1.3, 0] });

    var path = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshStandardMaterial({ color: 0x2C303D, map: ns.Three.getStoneTexture(), roughness: 0.85 })
 );
    path.rotation.x = -Math.PI / 2;
    scene.add(path);

    // Floating Minh Chau Pearl with golden halo
    var pearl = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 28), new THREE.MeshBasicMaterial({ color: 0xFFECA8 }));
    pearl.position.set(0, 1.65, 3.5);
    pearl.add(ns.Three.createGlowSprite('#FFD87A', 2.8, 0.78));
    scene.add(pearl);

    var lanterns = [];
    var coords = [[-3.2, 1.6], [3.0, 1.2], [-2.5, -1.6], [2.6, -1.8], [0, -3.4]];
    coords.forEach(function (c) {
      var lg = new THREE.Group();
      lg.position.set(c[0], 0, c[1]);
      var base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.48, 0.25, 16), new THREE.MeshStandardMaterial({ color: 0x4E4A44 }));
      base.position.y = 0.12;
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.5, 14), new THREE.MeshStandardMaterial({ color: 0x56504A }));
      post.position.y = 0.85;
      var cap = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.3, 6), new THREE.MeshStandardMaterial({ color: 0x6E4832 }));
      cap.position.y = 2.15;
      var bulbMat = new THREE.MeshStandardMaterial({ color: 0x4A4E5A, emissive: 0x000000, emissiveIntensity: 0 });
      var bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.45, 6), bulbMat);
      bulb.position.y = 1.8;
      var halo = ns.Three.createGlowSprite('#FFCC70', 2.6, 0);
      halo.position.y = 1.8;
      var ptLight = new THREE.PointLight(0xFFC46B, 0, 14);
      ptLight.position.y = 1.85;
      lg.add(base, post, cap, bulb, halo, ptLight);
      scene.add(lg);
      lanterns.push({ bulbMat: bulbMat, halo: halo, light: ptLight, lit: false });
    });

    document.getElementById('btn-dt-light').addEventListener('click', function () {
      if (litCount >= lanterns.length) return;
      var lt = lanterns[litCount];
      lt.lit = true;
      lt.bulbMat.color.setHex(0xFFE6A3);
      lt.bulbMat.emissive.setHex(0xFFA83E);
      lt.bulbMat.emissiveIntensity = 1.2;
      lt.halo.material.opacity = 0.72;
      lt.light.intensity = 1.8;
      amb.intensity += 0.24;
      ns.Audio.bell(270 + litCount * 28, 2.8);
      litCount++;
      document.getElementById('dt-light-count').textContent = 'Đã thắp sáng: ' + litCount + ' / 5 ngọn đèn — Ánh sáng đang lan khắp lối đi!';

      if (litCount === lanterns.length && !unlocked) {
        unlocked = true;
        scene.fog.density = 0.014;
        var btn = document.getElementById('btn-dt-light');
        btn.className = 'btn btn-sage';
        btn.textContent = '✨ Cả con đường đã sáng rực ấm áp!';
        var isNew = ns.State.unlockCard('dia-tang-dai-nguyen');
        renderCardReveal('dt-lamp-reveal', 'dia-tang-dai-nguyen', isNew);
      }
    });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function () {},
      update: function (dt, elapsed) {
        pearl.position.y = 1.65 + Math.sin(elapsed * 2.2) * 0.12;
      }
    });
  }

  /* =========================================================================
     17. LƯU LY QUANG CHỮA LÀNH — Kinh Dược Sư (Mật Tông & Chữa Lành)
     ========================================================================= */
  function mountDuocSuLuuLy(hudEl) {
    var synced = { body: false, speech: false, mind: false };
    var unlocked = false;

    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">17. Lưu Ly Quang Chữa Lành</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">3 mảnh tinh thể Lưu Ly đang quay rời rạc vì căng thẳng. Hãy đồng bộ <strong>Tam Mật (Thân – Khẩu – Ý)</strong> để hàn gắn năng lượng chữa lành:</p>' +
 '<div style="display:flex;flex-direction:column;gap:8px">' +
 '<button class="btn btn-secondary" id="btn-ds-body">🧘 1. Thân Mật: Thả lỏng đôi vai & thở sâu</button>' +
 '<button class="btn btn-secondary" id="btn-ds-speech">🔔 2. Khẩu Mật: Thỉnh tiếng chuông dịu êm</button>' +
 '<button class="btn btn-secondary" id="btn-ds-mind">💠 3. Ý Mật: Khởi lời nguyện thân tâm an lành</button>' +
 '</div>' +
 '<div id="ds-status" class="slider-box" style="font-size:0.82rem;color:var(--ink-muted)">Đã hòa điệu: 0 / 3 trụ Tam Mật</div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="ds-reveal"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    document.getElementById('btn-to-map').addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.12, radius: 9.8, target: [0, 1.85, 0], autoRotate: true, autoRotateSpeed: 0.15 });

    var lapisMat = new THREE.MeshStandardMaterial({
      color: 0x3D94E6,
      emissive: 0x1652A8,
      emissiveIntensity: 0.62,
      roughness: 0.1,
      metalness: 0.42
    });

    // Radiant Golden Heart Core
    var goldCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.48, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xFFE8A6 })
 );
    goldCore.position.y = 1.85;
    var coreHalo = ns.Three.createGlowSprite('#6CC8FF', 5.2, 0.48);
    coreHalo.position.y = 1.85;
    scene.add(goldCore, coreHalo);

    var shards = [];
    var offsets = [[-2.3, 2.6, 0], [2.3, 1.85, 0.8], [0, 0.9, -2.1]];
    offsets.forEach(function (off) {
      var sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.96, 1), lapisMat);
      sh.position.set(off[0], off[1], off[2]);
      scene.add(sh);
      shards.push(sh);
    });

    var auraRings = [];
    for (var ar = 0; ar < 3; ar++) {
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.15 + ar * 0.35, 0.045, 14, 64),
        new THREE.MeshBasicMaterial({ color: 0x76C8FF, transparent: true, opacity: 0.25 })
 );
      ring.position.y = 1.85;
      ring.rotation.set(ar * 0.6, ar * 0.9, 0);
      scene.add(ring);
      auraRings.push(ring);
    }

    var fireflies = ns.Three.createAmbientParticles(95, 16, '#7EC8FF');
    scene.add(fireflies);

    function syncPart(key, btnId, doneLabel) {
      if (synced[key]) return;
      synced[key] = true;
      var btn = document.getElementById(btnId);
      btn.className = 'btn btn-sage';
      btn.textContent = '✓ ' + doneLabel;
      var cnt = (synced.body ? 1 : 0) + (synced.speech ? 1 : 0) + (synced.mind ? 1 : 0);
      ns.Audio.bell(256 + cnt * 48, 3.2);
      auraRings[cnt - 1].material.opacity = 0.78;
      document.getElementById('ds-status').textContent = 'Đã hòa điệu: ' + cnt + ' / 3 trụ Tam Mật';

      if (cnt === 3 && !unlocked) {
        unlocked = true;
        lapisMat.emissiveIntensity = 1.15;
        coreHalo.material.opacity = 0.88;
        var isNew = ns.State.unlockCard('duoc-su-luu-ly');
        renderCardReveal('ds-reveal', 'duoc-su-luu-ly', isNew);
      }
    }

    document.getElementById('btn-ds-body').addEventListener('click', function () { syncPart('body', 'btn-ds-body', 'Thân Mật đã thả lỏng'); });
    document.getElementById('btn-ds-speech').addEventListener('click', function () { syncPart('speech', 'btn-ds-speech', 'Khẩu Mật đã cộng hưởng'); });
    document.getElementById('btn-ds-mind').addEventListener('click', function () { syncPart('mind', 'btn-ds-mind', 'Ý Mật đã an định'); });

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        var flags = [synced.body, synced.speech, synced.mind];
        shards.forEach(function (sh, i) {
          sh.rotation.y += dt * (flags[i] ? 0.45 : 1.5);
          sh.rotation.x += dt * (flags[i] ? 0.2 : 0.9);
          var tx = flags[i] ? 0 : offsets[i][0];
          var ty = flags[i] ? 1.85 : offsets[i][1] + Math.sin(elapsed * 2 + i) * 0.15;
          var tz = flags[i] ? 0 : offsets[i][2];
          sh.position.x += (tx - sh.position.x) * Math.min(1, dt * 3.5);
          sh.position.y += (ty - sh.position.y) * Math.min(1, dt * 3.5);
          sh.position.z += (tz - sh.position.z) * Math.min(1, dt * 3.5);
        });
        auraRings.forEach(function (rg, i) {
          rg.rotation.y += dt * (0.35 + i * 0.12);
          rg.rotation.x += dt * (0.22 - i * 0.05);
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['ao-sen-tinh-do'] = { mount: mountAoSenTinhDo };
  ns.Scenes['duy-thuc-hat-giong'] = { mount: mountDuyThucHatGiong };
  ns.Scenes['thien-tong-guong-sang'] = { mount: mountThienTongGuongSang };
  ns.Scenes['dia-tang-dai-nguyen'] = { mount: mountDiaTangDaiNguyen };
  ns.Scenes['duoc-su-luu-ly'] = { mount: mountDuocSuLuuLy };
})(window);
