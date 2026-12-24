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

  function makeTopRow() {
    return '<div class="scene-top-row">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
        '<button class="hud-btn hud-interactive" id="btn-to-map">🌌 Vũ Trụ Kinh</button>' +
      '</div>' +
    '</div>';
  }

  function bindNav() {
    var b1 = document.getElementById('btn-back-hub');
    var b2 = document.getElementById('btn-to-map');
    if (b1) b1.addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('hub'); });
    if (b2) b2.addEventListener('click', function () { ns.Audio.wood(); ns.App.navigate('ban-do-kinh'); });
  }

  /* =========================================================================
     33. LẮNG NGHE PHỔ MÔN — Kinh Phổ Môn (Quán Thế Âm Bồ Tát)
     ========================================================================= */
  function mountPhoMonQuanAm(hudEl) {
    var waves = [
      { short: 'Nạn Lửa (Sân)', name: 'Nạn Lửa (Cơn Giận Đốt Cháy)', desc: 'Lòng sân hận bùng cháy như lửa dữ. Hạnh Lắng Nghe sâu làm dịu cơn nóng giận thành hồ sen mát.', color: 0xFF6B4A },
      { short: 'Nạn Nước (Tham)', name: 'Nạn Nước (Lũ Cuốn Tham Ái)', desc: 'Ham muốn bất tận cuốn ta chìm sâu. Biết dừng lại lắng nghe giúp bước lên vùng đất cạn bình an.', color: 0x4EA8DE },
      { short: 'Nạn Gió (Si)', name: 'Nạn Gió Đen (Cơn Lốc Si Mê)', desc: 'Mất phương hướng giữa tin giả và hoang mang. Ánh mắt Từ bi quán chiếu giúp giữ vững tay lái.', color: 0x8F7CE2 },
      { short: 'Gông Cùm (Lo Âu)', name: 'Nạn Gông Cùm (Lo Âu Tự Trói)', desc: 'Những nỗi sợ vô hình tự giam cầm tâm trí. Quán Thế Âm là bậc "Thí Vô Úy" — trao tặng sự không sợ hãi.', color: 0xE6B84C },
      { short: '32 Ứng Hóa Thân', name: '32 Ứng Hóa Thân — Lắng Nghe Đời Thường', desc: 'Bất cứ ai biết lắng nghe người khác bằng trái tim không phán xét, ngay lúc đó họ đang là hóa thân Quán Thế Âm!', color: 0xF598B8 }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="pm-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '33. Lắng Nghe Phổ Môn (Quán Thế Âm)',
      subtitle: 'Chạm trực tiếp từng vòng sóng khổ nạn 3D trên mặt hồ để hóa giải thành ao sen Vô Úy',
      progressText: 'Đã hóa giải: 0/5 đợt sóng'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 0.96, radius: 13.0, target: [0, 1.0, 0], autoRotate: true, autoRotateSpeed: 0.07 });

    var pond = new THREE.Mesh(
      new THREE.CircleGeometry(14, 56),
      new THREE.MeshStandardMaterial({ color: isDark ? 0x16293B : 0x6AB0C2, roughness: 0.16, metalness: 0.3 })
    );
    pond.rotation.x = -Math.PI / 2;
    scene.add(pond);

    var guanyinLotus = ns.Three.createLotusMesh(1.4, 0xFFF4F8);
    guanyinLotus.position.y = 0.25;
    scene.add(guanyinLotus);

    var halo = ns.Three.createGlowSprite('#FFE4F2', 5.0, 0.55);
    halo.position.y = 1.6;
    scene.add(halo);

    var waveRings = [];
    waves.forEach(function (w, i) {
      var r = 2.2 + i * 0.95;
      var rg = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.11, 12, 56),
        new THREE.MeshStandardMaterial({ color: w.color, emissive: w.color, emissiveIntensity: 0.55 })
      );
      rg.rotation.x = Math.PI / 2;
      rg.position.y = 0.2 + i * 0.08;
      scene.add(rg);
      waveRings.push({ mesh: rg, r: r });
    });

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFD8EC');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        pond.material.color.setHex(dark ? 0x16293B : 0x6AB0C2);
      },
      update: function (dt, elapsed) {
        guanyinLotus.rotation.y = elapsed * 0.2;
        waveRings.forEach(function (rg, i) {
          rg.mesh.position.y = 0.2 + Math.sin(elapsed * 2 + i) * 0.08;
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];

    function calmWave(idx) {
      if (idx !== step || step >= waves.length) return;
      ns.Audio.bell(260 + step * 30, 2.4);
      waveRings[step].mesh.material.color.setHex(0xFFF4F8);
      waveRings[step].mesh.material.emissive.setHex(0xF2A8C6);
      var lt = ns.Three.createLotusMesh(0.54, 0xF7C2D4);
      var a = step * 1.25;
      lt.position.set(Math.cos(a) * (2.2 + step * 0.9), 0.15, Math.sin(a) * (2.2 + step * 0.9));
      scene.add(lt);
      step++;
      syncPins();
    }

    function syncPins() {
      ns.SpatialUI.setStageProgress('Đã hóa giải: ' + step + '/5 đợt sóng', step >= waves.length);
      for (var i = 0; i < waves.length; i++) {
        var w = waves[i];
        var side = i % 2 === 0 ? 'right' : 'left';
        var ax = (side === 'right' ? 1 : -1) * waveRings[i].r;
        var state = i < step ? 'done' : i === step ? 'active' : 'pending';
        var cfg = {
          anchor: [ax, 0.55 + i * 0.06, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: 'Đợt sóng ' + (i + 1) + '/5',
          shortTitle: w.short,
          title: w.name,
          desc: w.desc,
          actionLabel: '🪷 Lắng nghe sâu & hóa giải',
          hint: 'Chạm vào vòng sóng 3D hoặc Đài Sen giữa hồ',
          onAction: (function (k) { return function () { if (k === step) calmWave(k); }; })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (step >= waves.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-pho-mon-quan-am');
        renderCardReveal('pm-reveal', 'kinh-pho-mon-quan-am', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🪷 Biển khổ đã hóa thành Ao Sen Vô Úy!', 'Trải nghiệm lại', function () {
          mountPhoMonQuanAm(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= waves.length) return [];
      return [
        { mesh: waveRings[step].mesh, onClick: function () { calmWave(step); } },
        { mesh: guanyinLotus, onClick: function () { calmWave(step); } }
      ];
    });

    syncPins();
  }

  /* =========================================================================
     34. ĐÈN NGUYỆN PHÁP TẠNG — Kinh Đại Thừa Vô Lượng Thọ (48 Đại Nguyện)
     ========================================================================= */
  function mountVoLuongTho48(hudEl) {
    var groups = [
      { short: 'Nguyện 1–10', title: 'Cụm Nguyện 1–10: Quốc Độ Bình Đẳng', desc: 'Không còn ba đường dữ, mọi chúng sinh đều bình đẳng trang nghiêm, không phân biệt xấu đẹp giàu nghèo.' },
      { short: 'Nguyện 11–17', title: 'Cụm Nguyện 11–17: Vô Lượng Quang & Thọ', desc: 'Ánh sáng trí tuệ và thọ mạng thanh tịnh chiếu khắp mười phương không chướng ngại.' },
      { short: 'Nguyện 18', title: 'Nguyện Thứ 18: Thập Niệm Tất Sanh', desc: 'Chí tâm tin ưa, thậm chí chỉ mười niệm chuyên nhất nhớ về sự thanh tịnh — liền được tiếp dẫn về an lạc.' },
      { short: 'Trừ Ngũ Ác', title: 'Tu Hành Hiện Tại: Trừ Ngũ Ác — Hành Ngũ Thiện', desc: 'Người hướng về Tịnh Độ dừng sát sinh, trộm cắp, tà hạnh, dối trá, buông lung ngay trong đời này.' },
      { short: 'Bồ-đề Tâm', title: 'Tam Bối Vãng Sanh: Phát Bồ-đề Tâm', desc: 'Dù bậc thượng, trung hay hạ đều cùng chung một cốt lõi: "Phát Bồ-đề tâm, nhất hướng chuyên niệm".' }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="vlt-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '34. 48 Đại Nguyện Pháp Tạng',
      subtitle: 'Chạm trực tiếp Đài Sen Vàng 3D ở tâm tinh cầu để thắp sáng trọn 48 ngôi sao Đại Nguyện',
      progressText: 'Đèn nguyện: 0 / 48'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 160);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.02, radius: 13.8, target: [0, 2.2, 0], autoRotate: true, autoRotateSpeed: 0.09 });

    var stars48 = [];
    for (var i = 0; i < 48; i++) {
      var phi = Math.acos(1 - 2 * (i + 0.5) / 48);
      var th = Math.PI * (1 + Math.sqrt(5)) * i;
      var rad = 4.6;
      var st = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, emissive: 0x22201E, emissiveIntensity: 0.2 })
      );
      st.position.set(rad * Math.sin(phi) * Math.cos(th), 2.4 + rad * Math.cos(phi) * 0.72, rad * Math.sin(phi) * Math.sin(th));
      scene.add(st);
      stars48.push(st);
    }

    var centerLotus = ns.Three.createLotusMesh(1.35, 0xF5C852);
    centerLotus.position.y = 2.0;
    scene.add(centerLotus);

    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A3');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerLotus.rotation.y = elapsed * 0.25;
        stars48.forEach(function (s, idx) { s.rotation.y += dt * (0.6 + (idx % 4) * 0.2); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var activePin = null;
    var doneAnchors = [[-4.4, 3.8, 0], [-4.5, 2.5, 0], [-4.2, 1.2, 0], [4.2, 3.8, 0], [4.2, 1.2, 0]];

    function lightCluster() {
      if (step >= groups.length) return;
      var cur = groups[step];
      ns.Audio.bell(256 + step * 30, 2.5);
      var startIdx = step * 10;
      var endIdx = step === 4 ? 48 : Math.min(48, startIdx + 10);
      for (var k = startIdx; k < endIdx; k++) {
        stars48[k].material.color.setHex(0xFFE48A);
        stars48[k].material.emissive.setHex(0xE6A22E);
        stars48[k].material.emissiveIntensity = 0.85;
        stars48[k].scale.setScalar(1.45);
      }
      ns.SpatialUI.addPin({
        anchor: doneAnchors[step],
        side: step < 3 ? 'left' : 'right',
        state: 'done',
        badge: 'Đã thắp sáng',
        shortTitle: cur.short,
        title: cur.title,
        desc: cur.desc
      });
      step++;
      syncSpatial();
    }

    function syncSpatial() {
      var litCnt = step === 5 ? 48 : step * 10;
      ns.SpatialUI.setStageProgress('Đèn nguyện: ' + litCnt + ' / 48', step >= groups.length);
      if (step >= groups.length) {
        if (activePin) ns.SpatialUI.updatePin(activePin, { visible: false });
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-vo-luong-tho');
        renderCardReveal('vlt-reveal', 'kinh-vo-luong-tho', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '✨ Trọn 48 Đại Nguyện đã rực sáng!', 'Thắp lại', function () {
          mountVoLuongTho48(hudEl);
        });
        return;
      }

      var cur = groups[step];
      var cfg = {
        anchor: centerLotus,
        offset: [1.55, 0.35, 0],
        side: 'right',
        state: 'active',
        badge: 'Cụm ' + (step + 1) + '/5',
        title: cur.title,
        desc: cur.desc,
        actionLabel: '✨ Thắp sáng cụm đại nguyện này',
        hint: 'Chạm trực tiếp Đài Sen Vàng 3D hoặc bấm nút',
        onAction: lightCluster,
        visible: true
      };
      if (!activePin) activePin = ns.SpatialUI.addPin(cfg);
      else ns.SpatialUI.updatePin(activePin, cfg);
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= groups.length) return [];
      return [{ mesh: centerLotus, onClick: lightCluster }];
    });

    syncSpatial();
  }

  /* =========================================================================
     35. NGÓN TAY CHỈ TRĂNG & BIỂN TÀNG THỨC — Kinh Lăng Già
     ========================================================================= */
  function mountLangGia(hudEl) {
    var windVal = 85;
    var unlocked = false;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.15rem">35. Biển Tàng Thức & Trăng Lăng Già</h3>' +
        '<p style="font-size:0.82rem;color:var(--ink-muted)">Kéo thanh lắng gió vọng tưởng để mặt <strong>Biển A-lại-da</strong> phẳng lặng soi rõ vầng trăng <strong>Tự Giác Thánh Trí</strong>:</p>' +
        '<div class="slider-box">' +
          '<label><span>Gió cảnh duyên (Vọng tưởng)</span><span id="lg-pct">85% — Sóng dữ</span></label>' +
          '<input type="range" id="lg-slider" min="0" max="100" value="85" />' +
        '</div>' +
        '<div id="lg-insight" class="slider-box" style="font-size:0.81rem;color:var(--ink-muted)">Sóng và nước vốn không hai — đừng chấp "ngón tay ngôn từ" mà quên nhìn trăng!</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="lg-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 1.08, radius: 12.2, target: [0, 1.5, 0] });

    var moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xFFF7DC })
    );
    moon.position.set(0, 5.2, -4.5);
    scene.add(moon);
    var moonGlow = ns.Three.createGlowSprite('#FFE8A6', 6.0, 0.72);
    moonGlow.position.copy(moon.position);
    scene.add(moonGlow);

    var moonReflect = new THREE.Mesh(
      new THREE.CircleGeometry(1.35, 32),
      new THREE.MeshBasicMaterial({ color: 0xFFF2C8, transparent: true, opacity: 0.15, side: THREE.DoubleSide })
    );
    moonReflect.rotation.x = -Math.PI / 2;
    moonReflect.position.set(0, 0.08, -1.0);
    scene.add(moonReflect);

    var oceanGeo = new THREE.PlaneGeometry(18, 18, 28, 28);
    oceanGeo.rotateX(-Math.PI / 2);
    var ocean = new THREE.Mesh(
      oceanGeo,
      new THREE.MeshStandardMaterial({ color: 0x2A6E8F, roughness: 0.18, metalness: 0.35, flatShading: true })
    );
    scene.add(ocean);

    var fireflies = ns.Three.createAmbientParticles(75, 18, '#FFE8B0');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        var amp = (windVal / 100) * 0.75;
        var pos = oceanGeo.attributes.position;
        for (var i = 0; i < pos.count; i++) {
          var x = pos.getX(i), z = pos.getZ(i);
          pos.setY(i, Math.sin(x * 0.8 + elapsed * 2.8) * amp * 0.55 + Math.cos(z * 0.9 + elapsed * 2.2) * amp * 0.45);
        }
        pos.needsUpdate = true;
        oceanGeo.computeVertexNormals();
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    ns.SpatialUI.addPin({ anchor: moon, offset: [1.3, 0.1, 0], side: 'right', state: 'info', shortTitle: '🌕 Tự Giác Thánh Trí' });
    var oceanPin = ns.SpatialUI.addPin({ anchor: moonReflect, offset: [1.6, 0.4, 0], side: 'right', state: 'info', shortTitle: '🌊 Biển A-lại-da (Sóng dữ)' });

    document.getElementById('lg-slider').addEventListener('input', function (e) {
      windVal = parseInt(e.target.value, 10);
      var lbl = windVal > 60 ? 'Sóng dữ' : windVal > 20 ? 'Đang lắng dịu' : 'Phẳng lặng soi trăng!';
      document.getElementById('lg-pct').textContent = windVal + '% — ' + lbl;
      moonReflect.material.opacity = 0.15 + (1 - windVal / 100) * 0.78;
      ns.SpatialUI.updatePin(oceanPin, {
        state: windVal <= 8 ? 'done' : 'info',
        shortTitle: windVal <= 8 ? '✨ Biển Tàng Thức Soi Trăng' : '🌊 Biển A-lại-da (' + lbl + ')'
      });
      if (!unlocked && windVal <= 8) {
        unlocked = true;
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-lang-gia-tam-an');
        renderCardReveal('lg-reveal', 'kinh-lang-gia-tam-an', isNew);
      }
    });
  }

  /* =========================================================================
     36. THẤT XỨ TRƯNG TÂM & NHĨ CĂN — Kinh Thủ Lăng Nghiêm
     ========================================================================= */
  function mountThuLangNghiem(hudEl) {
    var places = [
      { short: '1. Trong thân?', name: '1. Tâm ở trong thân?', why: 'Nếu tâm ở trong thân, lẽ ra ta phải thấy tim gan ruột trước khi thấy trời mây bên ngoài!' },
      { short: '2. Ngoài thân?', name: '2. Tâm ở ngoài thân?', why: 'Nếu tâm tách rời ngoài thân, khi thân bị đau hay chạm phải thì tâm chẳng cảm biết gì.' },
      { short: '3. Sau con mắt?', name: '3. Tâm nấp sau con mắt?', why: 'Nếu nấp sau mắt như đeo kính, lẽ ra ta phải thấy chính đôi mắt mình trước khi thấy cảnh vật.' },
      { short: '4. Nhắm mở mắt?', name: '4. Nhắm mắt thấy tối là trong, mở mắt thấy sáng là ngoài?', why: 'Ánh tối trước mắt vẫn nằm trước tầm nhìn, đâu phải nằm trong nội tạng!' },
      { short: '5–7. Tùy hợp?', name: '5–7. Tâm ở chỗ tùy hợp, chính giữa hay không chỗ chấp?', why: 'Cái tâm suy nghĩ chạy lăng xăng ấy chỉ là vọng tâm theo duyên — còn Tánh Thấy, Tánh Nghe chân thật vốn trùm khắp!' }
    ];
    var step = 0;
    var bellRung = false;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="ln-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '36. Thất Xứ Trưng Tâm (Lăng Nghiêm)',
      subtitle: 'Chạm từng quả cầu giả thuyết quanh Chuông Vàng để phá chấp, rồi thỉnh Chuông lắng nghe Tánh Nghe',
      progressText: 'Kiểm chứng: 0/5 giả thuyết'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 11.8, target: [0, 1.9, 0], autoRotate: true, autoRotateSpeed: 0.08 });

    var bellMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 1.05, 1.8, 28),
      new THREE.MeshStandardMaterial({ color: 0xD9A84C, metalness: 0.72, roughness: 0.25, emissive: 0x6B480A, emissiveIntensity: 0.25 })
    );
    bellMesh.position.y = 2.0;
    scene.add(bellMesh);

    var orbs = [];
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * Math.PI * 2;
      var om = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 18, 18),
        new THREE.MeshStandardMaterial({ color: 0xD96B43, emissive: 0x6E2412, emissiveIntensity: 0.4 })
      );
      om.position.set(Math.cos(a) * 3.3, 2.0, Math.sin(a) * 3.3);
      scene.add(om);
      orbs.push(om);
    }

    var soundWaves = [];
    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        bellMesh.rotation.y = Math.sin(elapsed * 0.8) * 0.1;
        for (var k = soundWaves.length - 1; k >= 0; k--) {
          soundWaves[k].scale.addScalar(dt * 2.2);
          soundWaves[k].material.opacity -= dt * 0.35;
          if (soundWaves[k].material.opacity <= 0) { scene.remove(soundWaves[k]); soundWaves.splice(k, 1); }
        }
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var orbPins = [];
    var bellPin = null;

    function checkOrb(idx) {
      if (idx !== step || step >= places.length) return;
      var cur = places[step];
      ns.Audio.chime();
      orbs[step].material.color.setHex(0x8AE0B8);
      orbs[step].material.emissive.setHex(0x267A52);
      orbs[step].scale.setScalar(0.58);
      ns.SpatialUI.showFeedback('<strong style="color:var(--sage)">✓ Phá chấp:</strong> ' + cur.why, 5000);
      step++;
      syncSpatial();
    }

    function ringBell() {
      if (step < places.length || bellRung) return;
      bellRung = true;
      ns.Audio.bell(256, 4.5);
      bellMesh.material.emissiveIntensity = 0.72;
      for (var w = 0; w < 3; w++) {
        var sw = new THREE.Mesh(
          new THREE.TorusGeometry(1.1 + w * 0.5, 0.04, 10, 48),
          new THREE.MeshBasicMaterial({ color: 0xFFE48A, transparent: true, opacity: 0.85 })
        );
        sw.rotation.x = Math.PI / 2;
        sw.position.y = 2.0;
        scene.add(sw);
        soundWaves.push(sw);
      }
      var isNew = ns.State.unlockCard('kinh-thu-lang-nghiem');
      renderCardReveal('ln-reveal', 'kinh-thu-lang-nghiem', isNew);
      ns.SpatialUI.setStageProgress('🔔 Nhĩ Căn Viên Thông!', true);
      ns.SpatialUI.updatePin(bellPin, {
        state: 'done',
        badge: 'Phản Văn Văn Tự Tánh',
        shortTitle: '🔔 Tánh Nghe Tròn Đầy 360°',
        title: 'Tiếng chuông tắt, nhưng Tánh Nghe vẫn tròn đầy!',
        desc: 'Âm thanh đến rồi đi, nhưng cái biết đang lắng nghe chưa bao giờ biến mất theo tiếng chuông.'
      });
      ns.SpatialUI.showCompletePill(hudEl, '🔔 Tiếng chuông có tắt, Tánh Nghe vẫn tròn đầy 360°!', 'Quán chiếu lại', function () {
        mountThuLangNghiem(hudEl);
      });
    }

    function syncSpatial() {
      ns.SpatialUI.setStageProgress(
        step >= places.length ? 'Hãy thỉnh Chuông Vàng ở giữa!' : 'Kiểm chứng: ' + step + '/5 giả thuyết',
        bellRung
      );
      for (var i = 0; i < places.length; i++) {
        var pl = places[i];
        var state = i < step ? 'done' : i === step ? 'active' : 'pending';
        var side = i % 2 === 0 ? 'right' : 'left';
        var cfg = {
          anchor: orbs[i],
          offset: [0, 0.45, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: 'Giả thuyết ' + (i + 1) + '/5',
          shortTitle: pl.short,
          title: pl.name,
          desc: i < step ? pl.why : 'Đức Phật hỏi Tôn giả A-nan: Tâm thật sự có nằm ở vị trí này không?',
          actionLabel: '🔍 Kiểm chứng giả thuyết này',
          hint: 'Chạm trực tiếp vào quả cầu đỏ 3D hoặc bấm nút',
          onAction: (function (k) { return function () { if (k === step) checkOrb(k); }; })(i)
        };
        if (!orbPins[i]) orbPins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(orbPins[i], cfg);
      }

      if (step >= places.length && !bellRung) {
        bellPin = ns.SpatialUI.addPin({
          anchor: bellMesh,
          offset: [0, 1.15, 0],
          side: 'top',
          state: 'active',
          badge: 'NHĨ CĂN VIÊN THÔNG',
          title: 'Thỉnh Chuông Lăng Nghiêm',
          desc: 'Âm thanh đến rồi tắt — hãy thỉnh chuông để lắng nghe <strong>cái biết đang nghe</strong> tròn đầy 360°!',
          actionLabel: '🔔 Thỉnh Chuông (Phản văn văn tự tánh)',
          hint: 'Chạm trực tiếp vào Chuông Vàng 3D ở giữa',
          onAction: ringBell
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (bellRung) return [];
      if (step >= places.length) return [{ mesh: bellMesh, onClick: ringBell }];
      return [{ mesh: orbs[step], onClick: function () { checkOrb(step); } }];
    });

    syncSpatial();
  }

  /* =========================================================================
     37. GỠ BỐN BỆNH THIỀN VIÊN GIÁC — Kinh Viên Giác
     ========================================================================= */
  function mountVienGiac(hudEl) {
    var ills = [
      { short: '1. Bệnh TÁC', name: '1. Bệnh TÁC (Cố gồng tạo tác)', desc: 'Cố ép tâm phải đạt trạng thái kỳ diệu nào đó — càng gồng càng mệt và xa rời sự tự nhiên.' },
      { short: '2. Bệnh NHẬM', name: '2. Bệnh NHẬM (Buông xuôi mặc kệ)', desc: 'Lấy cớ "tự nhiên" để thả trôi theo thói quen xấu và phóng dật, không còn tỉnh giác.' },
      { short: '3. Bệnh CHỈ', name: '3. Bệnh CHỈ (Đè nén suy nghĩ)', desc: 'Cố lấy đá đè cỏ, ép đầu óc không được nghĩ gì — vừa buông tay là vọng niệm bật dậy mạnh hơn.' },
      { short: '4. Bệnh DIỆT', name: '4. Bệnh DIỆT (Cầu trống rỗng vô tri)', desc: 'Muốn diệt sạch mọi cảm xúc thành như khúc gỗ tảng đá — nhầm lẫn tịch diệt với mê mờ.' }
    ];
    var cleared = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="vg-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '37. Gỡ Tứ Bệnh Thiền (Kinh Viên Giác)',
      subtitle: 'Chạm trực tiếp vào từng đám mây che trăng ("Tri huyễn tức ly") để làm sáng tỏ vầng trăng Viên Giác',
      progressText: 'Đã tan: 0/4 đám mây'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.25, phi: 1.06, radius: 11.0, target: [0, 2.0, 0] });

    var fullMoon = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 36, 36),
      new THREE.MeshStandardMaterial({ color: 0xFFF9E6, emissive: 0xFFE29E, emissiveIntensity: 0.75, roughness: 0.2 })
    );
    fullMoon.position.y = 2.0;
    scene.add(fullMoon);
    var glow = ns.Three.createGlowSprite('#FFF2CC', 5.8, 0.35);
    glow.position.y = 2.0;
    scene.add(glow);

    var clouds = [];
    var cPos = [[-1.7, 2.5, 1.8], [1.7, 2.3, 1.8], [-1.3, 1.35, 2.0], [1.4, 1.5, 1.9]];
    cPos.forEach(function (p) {
      var cl = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.15, 1),
        new THREE.MeshStandardMaterial({ color: 0x5E6472, roughness: 0.9, transparent: true, opacity: 0.88 })
      );
      cl.position.set(p[0], p[1], p[2]);
      scene.add(cl);
      clouds.push({ mesh: cl, gone: false });
    });

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFF0C2');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        fullMoon.rotation.y = elapsed * 0.15;
        clouds.forEach(function (c, i) {
          c.mesh.position.y += Math.sin(elapsed * 1.5 + i) * 0.002;
          if (c.gone && c.mesh.visible) {
            c.mesh.position.x += (i % 2 === 0 ? -1 : 1) * dt * 3.5;
            c.mesh.material.opacity -= dt * 1.1;
            if (c.mesh.material.opacity <= 0) c.mesh.visible = false;
          }
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];

    function clearCloud(idx) {
      if (clouds[idx].gone) return;
      ns.Audio.chime();
      clouds[idx].gone = true;
      cleared++;
      glow.material.opacity = 0.35 + cleared * 0.16;
      ns.SpatialUI.showFeedback('<strong style="color:var(--sage)">✨ Tri huyễn tức ly:</strong> Đã hóa giải ' + ills[idx].short + '!', 3600);
      syncClouds();
    }

    function syncClouds() {
      ns.SpatialUI.setStageProgress('Đã tan: ' + cleared + '/4 đám mây', cleared >= ills.length);
      var firstRemaining = -1;
      for (var j = 0; j < ills.length; j++) {
        if (!clouds[j].gone) { firstRemaining = j; break; }
      }
      for (var i = 0; i < ills.length; i++) {
        var il = ills[i];
        var isGone = clouds[i].gone;
        var side = i % 2 === 0 ? 'left' : 'right';
        var state = isGone ? 'done' : i === firstRemaining ? 'active' : 'info';
        var cfg = {
          anchor: isGone ? [side === 'left' ? -3.3 : 3.3, i < 2 ? 2.7 : 1.4, 0] : clouds[i].mesh,
          offset: [0, 0.3, 0],
          side: side,
          state: state,
          badge: 'Bệnh Thiền ' + (i + 1) + '/4',
          shortTitle: il.short,
          title: il.name,
          desc: il.desc,
          actionLabel: '✨ Tri huyễn tức ly (Tan mây này)',
          actionSage: true,
          hint: 'Chạm trực tiếp vào đám mây 3D hoặc bấm nút',
          onAction: (function (k) { return function () { clearCloud(k); }; })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (cleared >= ills.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-vien-giac');
        renderCardReveal('vg-reveal', 'kinh-vien-giac', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🌕 Tri huyễn tức ly — Vầng trăng Viên Giác sáng tỏ!', 'Trải nghiệm lại', function () {
          mountVienGiac(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      return clouds.map(function (c, idx) {
        return {
          mesh: c.mesh,
          isInteractive: function () { return !c.gone; },
          onClick: function () { clearCloud(idx); }
        };
      });
    });

    syncClouds();
  }

  /* =========================================================================
     38. ĐÓA HỒNG ĐẠI HIẾU VU LAN — Kinh Vu Lan & Báo Ân Cha Mẹ
     ========================================================================= */
  function mountVuLanBaoHieu(hudEl) {
    var acts = [
      { short: '1. Nhớ 10 Ơn Nặng', title: '1. Nhớ 10 Ơn Nặng Sinh Thành', desc: 'Từ 9 tháng cưu mang, nhường khô nằm ướt đến cả đời lo lắng dõi theo — nhớ ơn là cội nguồn nhân cách.' },
      { short: '2. Hiếu Dưỡng Hiện Tại', title: '2. Hiếu Dưỡng Ngay Hiện Tại (Ái Ngữ & Có Mặt)', desc: 'Không đợi đến khi cha mẹ không còn mới hối tiếc — một cuộc gọi ấm áp, lời nói dịu dàng hôm nay quý hơn mọi lễ lớn.' },
      { short: '3. Bát Cơm Tự Tứ', title: '3. Bát Cơm Hòa Hợp Ngày Tự Tứ', desc: 'Như Tôn giả Mục-kiền-liên nương năng lượng thanh tịnh của Tăng đoàn để hóa giải nghiệp chướng và chuyển hóa lòng tham sân.' },
      { short: '4. Đại Hiếu Chánh Pháp', title: '4. Đại Hiếu Chánh Pháp', desc: 'Sống tử tế, giữ tâm thiện lương và hướng gia đình đến đời sống tỉnh thức — đó là cách báo hiếu sâu dày nhất.' }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="vl-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '38. Đóa Hồng Đại Hiếu Vu Lan',
      subtitle: 'Chạm trực tiếp vào Bát Vu Lan ở giữa hoặc từng đóa sen 3D để dâng trọn 4 hạnh hiếu',
      progressText: 'Đã dâng: 0/4 hạnh hiếu'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.02, radius: 11.2, target: [0, 1.2, 0], autoRotate: true, autoRotateSpeed: 0.08 });

    var bowl = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 32, 16, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
      new THREE.MeshStandardMaterial({ color: 0xE2AE4B, metalness: 0.65, roughness: 0.28, side: THREE.DoubleSide })
    );
    bowl.position.y = 1.2;
    scene.add(bowl);

    var centerRose = ns.Three.createLotusMesh(0.9, 0xE85D75);
    centerRose.position.y = 1.05;
    scene.add(centerRose);

    var ringRoses = [];
    var rosePos = [];
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      var px = Math.cos(a) * 3.1, pz = Math.sin(a) * 3.1;
      rosePos.push([px, 0.4, pz]);
      var lt = ns.Three.createLotusMesh(0.7, i % 2 === 0 ? 0xEE728A : 0xF7B0C0);
      lt.position.set(px, 0.25, pz);
      lt.visible = false;
      scene.add(lt);
      ringRoses.push(lt);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFB8C8');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerRose.rotation.y = elapsed * 0.25;
        ringRoses.forEach(function (r) { if (r.visible) r.rotation.y += dt * 0.35; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];

    function offerAct(idx) {
      if (idx !== step || step >= acts.length) return;
      ns.Audio.chime();
      ringRoses[step].visible = true;
      step++;
      syncPins();
    }

    function syncPins() {
      ns.SpatialUI.setStageProgress('Đã dâng: ' + step + '/4 hạnh hiếu', step >= acts.length);
      for (var i = 0; i < acts.length; i++) {
        var ac = acts[i];
        var side = i % 2 === 0 ? 'right' : 'left';
        var state = i < step ? 'done' : i === step ? 'active' : 'pending';
        var cfg = {
          anchor: rosePos[i],
          offset: [0, 0.45, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: 'Hạnh Hiếu ' + (i + 1) + '/4',
          shortTitle: ac.short,
          title: ac.title,
          desc: ac.desc,
          actionLabel: '🌹 Thắp sáng hạnh hiếu này',
          hint: 'Chạm vào Bát Vu Lan 3D hoặc bấm nút',
          onAction: (function (k) { return function () { if (k === step) offerAct(k); }; })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (step >= acts.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-vu-lan-bao-hieu');
        renderCardReveal('vl-reveal', 'kinh-vu-lan-bao-hieu', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🌹 Vườn hoa Đại Hiếu đã nở rộ!', 'Dâng lại', function () {
          mountVuLanBaoHieu(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= acts.length) return [];
      return [
        { mesh: bowl, onClick: function () { offerAct(step); } },
        { mesh: centerRose, onClick: function () { offerAct(step); } }
      ];
    });

    syncPins();
  }

  /* =========================================================================
     39. NGỌN ĐUỐC DI GIÁO — Kinh Di Giáo & Phật Tổ Tam Kinh
     ========================================================================= */
  function mountDiGiaoTamKinh(hudEl) {
    var torches = [
      { short: '1. Dĩ Giới Vi Sư', title: '1. Dĩ Giới Vi Sư — Lấy Giới Làm Thầy', desc: 'Sau khi Đức Phật nhập diệt, đạo đức và kỷ luật tự giác chính là người Thầy lớn giữ ta vững vàng.' },
      { short: '2. Chế Tâm Nhất Xứ', title: '2. Chế Tâm Nhất Xứ — Gom Năng Lượng Một Chỗ', desc: 'Tâm tán loạn thì sức yếu; gom tâm về một điểm (như thấu kính hội tụ ánh nắng), việc gì cũng thành tựu!' },
      { short: '3. Thiểu Dục Tri Túc', title: '3. Thiểu Dục Tri Túc — Ít Muốn Biết Đủ', desc: 'Người biết đủ tuy nằm trên đất vẫn thấy an vui; người không biết đủ dù ở cung trời vẫn thấy thiếu thốn.' },
      { short: '4. Bát Đại Nhân Giác', title: '4. Bát Đại Nhân Giác — 8 Điều Tỉnh Thức', desc: 'Thấy thế gian vô thường, đa dục là khổ, thường hành bố thí và phát tâm cứu độ tất cả.' }
    ];
    var lit = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="dg-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '39. Ngọn Đuốc Di Giáo (Phật Tổ Tam Kinh)',
      subtitle: 'Chạm trực tiếp vào từng đài đuốc 3D để thắp sáng 4 lời di huấn đêm rừng Sa-la',
      progressText: 'Đã thắp: 0/4 ngọn đuốc'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.06, radius: 11.6, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.08 });

    var flames = [];
    var stands = [];
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      var stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.22, 2.2, 14),
        new THREE.MeshStandardMaterial({ color: 0x8A6A4A, roughness: 0.6 })
      );
      stand.position.set(Math.cos(a) * 2.9, 1.1, Math.sin(a) * 2.9);
      scene.add(stand);
      stands.push(stand);

      var fl = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.38, 1),
        new THREE.MeshStandardMaterial({ color: 0x555555, emissive: 0x111111 })
      );
      fl.position.set(Math.cos(a) * 2.9, 2.45, Math.sin(a) * 2.9);
      scene.add(fl);
      flames.push(fl);
    }

    var focusLens = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.08, 14, 48),
      new THREE.MeshStandardMaterial({ color: 0xE6B84C, metalness: 0.7, roughness: 0.2 })
    );
    focusLens.position.y = 2.0;
    scene.add(focusLens);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        focusLens.rotation.y = elapsed * 0.5;
        flames.forEach(function (f, idx) { f.rotation.y += dt * 1.1; f.position.y = 2.45 + Math.sin(elapsed * 2.5 + idx) * 0.08; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];

    function lightTorch(idx) {
      if (idx !== lit || lit >= torches.length) return;
      ns.Audio.bell(256 + lit * 35, 2.2);
      flames[lit].material.color.setHex(0xFFE48A);
      flames[lit].material.emissive.setHex(0xF09B2E);
      flames[lit].material.emissiveIntensity = 0.9;
      flames[lit].scale.setScalar(1.38);
      lit++;
      syncTorches();
    }

    function syncTorches() {
      ns.SpatialUI.setStageProgress('Đã thắp: ' + lit + '/4 ngọn đuốc', lit >= torches.length);
      for (var i = 0; i < torches.length; i++) {
        var tc = torches[i];
        var side = i % 2 === 0 ? 'right' : 'left';
        var state = i < lit ? 'done' : i === lit ? 'active' : 'pending';
        var cfg = {
          anchor: flames[i],
          offset: [0, 0.45, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: 'Di Huấn ' + (i + 1) + '/4',
          shortTitle: tc.short,
          title: tc.title,
          desc: tc.desc,
          actionLabel: '🔥 Thắp sáng ngọn đuốc này',
          hint: 'Chạm trực tiếp vào ngọn đuốc 3D hoặc bấm nút',
          onAction: (function (k) { return function () { if (k === lit) lightTorch(k); }; })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (lit >= torches.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-di-giao-tam-kinh');
        renderCardReveal('dg-reveal', 'kinh-di-giao-tam-kinh', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🔥 4 Ngọn Đuốc Di Giáo đã rực sáng!', 'Thắp lại', function () {
          mountDiGiaoTamKinh(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (lit >= torches.length) return [];
      return [
        { mesh: flames[lit], onClick: function () { lightTorch(lit); } },
        { mesh: stands[lit], onClick: function () { lightTorch(lit); } }
      ];
    });

    syncTorches();
  }

  /* =========================================================================
     40. QUÁN MẶT TRỜI LẶN & CỬU PHẨM SEN — Kinh Quán Vô Lượng Thọ (16 Phép Quán)
     ========================================================================= */
  function mountQuanVoLuongTho(hudEl) {
    var stages = [
      { short: 'Tam Phước', title: 'Nền Tảng: Tịnh Nghiệp Tam Phước', desc: 'Hiếu dưỡng cha mẹ, kính thầy, từ tâm không sát sinh, giữ giới và phát Bồ-đề tâm — nền móng cho mọi phép quán.' },
      { short: 'Quán 1: Nhật Quán', title: 'Quán 1: Nhật Quán (Mặt Trời Lặn)', desc: 'Chú tâm nhìn vầng thái dương đỏ tròn như chiếc trống treo giữa chân trời Tây để gom tâm tán loạn về một mối.' },
      { short: 'Quán 2–3: Lưu Ly', title: 'Quán 2–3: Thủy Quán & Địa Quán (Mặt Nước Lưu Ly)', desc: 'Thấy mặt nước trong vắt kết thành nền đất lưu ly phẳng lặng — biểu tượng của tâm thức trong sáng không còn gợn sóng.' },
      { short: 'Quán 4–13: Đài Sen', title: 'Quán 4–13: Bảo Thọ, Ao Bát Công Đức & Tòa Sen', desc: 'Từ tâm thanh tịnh hiện ra hàng cây báu, ao nước tám công đức và đài sen rực rỡ.' },
      { short: 'Quán 14–16: Cửu Phẩm', title: 'Quán 14–16: Cửu Phẩm Liên Hoa — Thị Tâm Tác Phật', desc: 'Chín phẩm sen đón tất cả mọi căn cơ — vì "Tâm này làm Phật, tâm này chính là Phật"!' }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="qvlt-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '40. Quán Mặt Trời Lặn (16 Phép Quán)',
      subtitle: 'Chạm trực tiếp vào Mặt Trời Hoàng Hôn, Mặt Nước Lưu Ly và Đài Sen 3D để đi trọn 16 Phép Quán',
      progressText: 'Tiến trình: 0/5'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.22, phi: 1.06, radius: 12.6, target: [0, 1.8, 0] });

    var sunsetSun = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xFF7B42 })
    );
    sunsetSun.position.set(0, 3.6, -5.5);
    scene.add(sunsetSun);
    var sunGlow = ns.Three.createGlowSprite('#FF9A5C', 7.5, 0.72);
    sunGlow.position.copy(sunsetSun.position);
    scene.add(sunGlow);

    var lapisGround = new THREE.Mesh(
      new THREE.CircleGeometry(10, 48),
      new THREE.MeshStandardMaterial({ color: 0x3A6E8C, roughness: 0.14, metalness: 0.35 })
    );
    lapisGround.rotation.x = -Math.PI / 2;
    scene.add(lapisGround);

    var nineLotuses = [];
    for (var i = 0; i < 9; i++) {
      var a = (i / 9) * Math.PI * 2;
      var rad = i === 0 ? 0 : 3.2;
      var lt = ns.Three.createLotusMesh(i === 0 ? 1.25 : 0.62, i % 2 === 0 ? 0xF598B8 : 0xFFE28A);
      lt.position.set(Math.cos(a) * rad, 0.15, Math.sin(a) * rad);
      lt.visible = false;
      scene.add(lt);
      nineLotuses.push(lt);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFD2A0');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        nineLotuses.forEach(function (l, idx) { if (l.visible) l.rotation.y += dt * (0.2 + idx * 0.03); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var activePin = null;

    function advanceStage() {
      if (step >= stages.length) return;
      ns.Audio.bell(256 + step * 32, 2.4);
      if (step === 1) sunsetSun.scale.setScalar(1.22);
      if (step === 2) lapisGround.material.color.setHex(0x4CC2E8);
      if (step === 3) nineLotuses[0].visible = true;
      if (step === 4) nineLotuses.forEach(function (l) { l.visible = true; });
      step++;
      syncSpatial();
    }

    function syncSpatial() {
      ns.SpatialUI.setStageProgress('Tiến trình: ' + step + '/5', step >= stages.length);
      if (step >= stages.length) {
        if (activePin) {
          ns.SpatialUI.updatePin(activePin, {
            anchor: nineLotuses[0],
            offset: [0, 1.1, 0],
            side: 'top',
            state: 'done',
            badge: 'Cửu Phẩm Liên Hoa',
            shortTitle: '🌅 Thị Tâm Tác Phật',
            title: 'Viên mãn 16 Phép Quán!',
            desc: 'Chín phẩm sen đón mọi căn cơ — tâm thanh tịnh chính là cõi Tịnh Độ.'
          });
        }
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-quan-vo-luong-tho');
        renderCardReveal('qvlt-reveal', 'kinh-quan-vo-luong-tho', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🌅 Viên mãn 16 Phép Quán & Cửu Phẩm Liên Hoa!', 'Quán chiếu lại', function () {
          mountQuanVoLuongTho(hudEl);
        });
        return;
      }

      var cur = stages[step];
      var anchors = [
        [0, 1.5, 0],
        sunsetSun,
        [2.2, 0.25, 1.2],
        [0, 1.1, 0],
        nineLotuses[0]
      ];
      var cfg = {
        anchor: anchors[step],
        offset: [step === 1 ? 1.8 : 0.9, 0.4, 0],
        side: step % 2 === 0 ? 'right' : 'left',
        state: 'active',
        badge: 'Bước ' + (step + 1) + '/5',
        title: cur.title,
        desc: cur.desc,
        actionLabel: '🌅 Thực hành phép quán này',
        hint: 'Chạm trực tiếp vào Mặt Trời, Hồ Lưu Ly hoặc Đài Sen 3D',
        onAction: advanceStage,
        visible: true
      };
      if (!activePin) activePin = ns.SpatialUI.addPin(cfg);
      else ns.SpatialUI.updatePin(activePin, cfg);
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= stages.length) return [];
      return [
        { mesh: sunsetSun, onClick: advanceStage },
        { mesh: lapisGround, onClick: advanceStage },
        { mesh: nineLotuses[0], onClick: advanceStage }
      ];
    });

    syncSpatial();
  }

  /* =========================================================================
     41. VIÊN NGỌC PHẬT TÁNH — Kinh Đại Bát Niết Bàn Đại Thừa
     ========================================================================= */
  function mountNietBanPhatTanh(hudEl) {
    var virtues = [
      { short: '1. Tứ Y Pháp', title: '1. Y Pháp Bất Y Nhân — Tứ Y Pháp', desc: 'Nương vào Chánh pháp, ý nghĩa chân thật và trí tuệ — không chạy theo uy danh cá nhân hay câu chữ bề mặt.' },
      { short: '2. Thường & Lạc', title: '2. Tứ Đức: THƯỜNG & LẠC', desc: 'Vượt qua sự biến hoại và bất an của chấp thủ, bản tâm sáng trong vốn thường trụ an lạc.' },
      { short: '3. Ngã & Tịnh', title: '3. Tứ Đức: NGÃ (Chân Ngã Tự Tại) & TỊNH', desc: 'Không còn bị phiền não sai khiến, tâm hoàn toàn làm chủ, trong sạch không nhiễm ô.' },
      { short: '4. Phật Tánh', title: '4. Nhất Thiết Chúng Sinh Giai Hữu Phật Tánh', desc: 'Mọi chúng sinh đều sẵn có hạt giống giác ngộ như viên ngọc giấu trong gấu áo!' }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="nb-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '41. Viên Ngọc Phật Tánh (Đại Bát Niết Bàn)',
      subtitle: 'Chạm trực tiếp vào khối đá vô minh 3D ở giữa để gọt bỏ 4 lớp vỏ, khai hiển Tứ Đức Niết Bàn',
      progressText: 'Độ sáng Phật Tánh: 0/4'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.06, radius: 10.6, target: [0, 1.9, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.15, 0),
      new THREE.MeshStandardMaterial({ color: 0xFFF2CC, emissive: 0xF2B830, emissiveIntensity: 0.75, metalness: 0.4, roughness: 0.1 })
    );
    diamond.position.y = 2.0;
    scene.add(diamond);

    var rockShell = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.78, 0),
      new THREE.MeshStandardMaterial({ color: 0x6A645E, roughness: 0.92, transparent: true, opacity: 0.95 })
    );
    rockShell.position.y = 2.0;
    scene.add(rockShell);

    var gemGlow = ns.Three.createGlowSprite('#FFE48A', 5.2, 0.2);
    gemGlow.position.y = 2.0;
    scene.add(gemGlow);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE8A3');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        diamond.rotation.y += dt * 0.7;
        diamond.position.y = 2.0 + Math.sin(elapsed * 2) * 0.08;
        rockShell.rotation.y -= dt * 0.25;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var activePin = null;
    var chipAnchors = [[-2.6, 3.1, 0], [-2.8, 2.0, 0], [-2.6, 1.0, 0], [2.6, 3.1, 0]];

    function chipRock() {
      if (step >= virtues.length) return;
      var cur = virtues[step];
      ns.Audio.chime();
      ns.SpatialUI.addPin({
        anchor: chipAnchors[step],
        side: step < 3 ? 'left' : 'right',
        state: 'done',
        badge: 'Tứ Đức • ' + (step + 1) + '/4',
        shortTitle: cur.short,
        title: cur.title,
        desc: cur.desc
      });
      step++;
      rockShell.material.opacity = Math.max(0, 0.95 - step * 0.25);
      rockShell.scale.setScalar(Math.max(0.1, 1 - step * 0.22));
      if (step >= 4) rockShell.visible = false;
      gemGlow.material.opacity = 0.2 + step * 0.2;
      syncSpatial();
    }

    function syncSpatial() {
      ns.SpatialUI.setStageProgress('Độ sáng Phật Tánh: ' + step + '/4', step >= virtues.length);
      if (step >= virtues.length) {
        if (activePin) ns.SpatialUI.updatePin(activePin, { visible: false });
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-niet-ban-dai-thua');
        renderCardReveal('nb-reveal', 'kinh-niet-ban-dai-thua', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '💎 Viên Ngọc Phật Tánh đã tỏa sáng rực rỡ!', 'Trải nghiệm lại', function () {
          mountNietBanPhatTanh(hudEl);
        });
        return;
      }

      var cur = virtues[step];
      var cfg = {
        anchor: diamond,
        offset: [1.65, 0.2, 0],
        side: 'right',
        state: 'active',
        badge: 'Lớp vô minh ' + (step + 1) + '/4',
        title: cur.title,
        desc: cur.desc,
        actionLabel: '✨ Gọt lớp vô minh này',
        hint: 'Chạm trực tiếp vào khối đá 3D để gọt vỏ',
        onAction: chipRock,
        visible: true
      };
      if (!activePin) activePin = ns.SpatialUI.addPin(cfg);
      else ns.SpatialUI.updatePin(activePin, cfg);
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= virtues.length) return [];
      return [
        { mesh: rockShell, onClick: chipRock },
        { mesh: diamond, onClick: chipRock }
      ];
    });

    syncSpatial();
  }

  /* =========================================================================
     42. TIẾNG HỐNG NHƯ LAI TẠNG — Kinh Thắng Man Sư Tử Hống
     ========================================================================= */
  function mountThangMan(hudEl) {
    var vows = [
      { short: '1. Không Khinh Mạn', title: 'Thọ Nguyện 1: Không Khởi Tâm Khinh Mạn & Phẫn Nộ', desc: 'Giữ lòng khiêm cung và hòa ái trước tất cả mọi người, không để cơn nóng giận chi phối.' },
      { short: '2. Không Đố Kỵ', title: 'Thọ Nguyện 2: Không Đố Kỵ Với Tài Năng Của Người', desc: 'Thấy ai giỏi hơn hay thành công hơn liền vui mừng tán thán thay vì ganh ghét.' },
      { short: '3. Cứu Người Cô Thế', title: 'Thọ Nguyện 3: Không Tích Trữ Ích Kỷ — Cứu Người Cô Thế', desc: 'Dùng tài lực và hiểu biết của mình để nâng đỡ người nghèo khó, bệnh tật và yếu thế.' },
      { short: '4. Nhất Thừa', title: 'Thọ Nguyện 4: Nhiếp Thọ Chánh Pháp (Nhất Thừa)', desc: 'Tất cả pháp môn đều hội về một biển Nhất Thừa bình đẳng — không chia rẽ tông phái.' },
      { short: '5. Như Lai Tạng', title: 'Sư Tử Hống: Tự Tánh Thanh Tịnh Tâm (Như Lai Tạng)', desc: 'Phiền não chỉ là "khách trần" ghé ngang — bản tâm thanh tịnh (Như Lai Tạng) chưa bao giờ bị ô nhiễm!' }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="tm-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '42. Tiếng Hống Như Lai Tạng (Thắng Man)',
      subtitle: 'Chạm trực tiếp vào từng vòng hào quang quanh Tòa Sen 3D để phát 5 Đại Nguyện Sư Tử Hống',
      progressText: 'Đã phát nguyện: 0/5'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.06, radius: 11.6, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.08 });

    var throne = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.6, 0.6, 32),
      new THREE.MeshStandardMaterial({ color: 0xDFB04F, metalness: 0.55, roughness: 0.3 })
    );
    throne.position.y = 0.2;
    scene.add(throne);

    var lotusThrone = ns.Three.createLotusMesh(1.5, 0xF5B8C8);
    lotusThrone.position.y = 0.6;
    scene.add(lotusThrone);

    var rings = [];
    for (var i = 0; i < 5; i++) {
      var r = 1.4 + i * 0.55;
      var rg = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.06, 12, 56),
        new THREE.MeshStandardMaterial({ color: 0x7A746E, emissive: 0x22201E })
      );
      rg.position.y = 1.9;
      rg.rotation.x = Math.PI / 2 + i * 0.15;
      scene.add(rg);
      rings.push({ mesh: rg, r: r });
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        lotusThrone.rotation.y = elapsed * 0.2;
        rings.forEach(function (rg, idx) { rg.mesh.rotation.z += dt * (0.3 + idx * 0.08); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];

    function takeVow(idx) {
      if (idx !== step || step >= vows.length) return;
      ns.Audio.bell(256 + step * 35, 2.3);
      rings[step].mesh.material.color.setHex(0xFFE28A);
      rings[step].mesh.material.emissive.setHex(0xE6A22E);
      rings[step].mesh.material.emissiveIntensity = 0.7;
      step++;
      syncVows();
    }

    function syncVows() {
      ns.SpatialUI.setStageProgress('Đã phát nguyện: ' + step + '/5', step >= vows.length);
      for (var i = 0; i < vows.length; i++) {
        var vw = vows[i];
        var side = i % 2 === 0 ? 'right' : 'left';
        var ax = (side === 'right' ? 1 : -1) * rings[i].r;
        var state = i < step ? 'done' : i === step ? 'active' : 'pending';
        var cfg = {
          anchor: [ax, 1.45 + i * 0.35, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: 'Thọ Nguyện ' + (i + 1) + '/5',
          shortTitle: vw.short,
          title: vw.title,
          desc: vw.desc,
          actionLabel: '🦁 Phát đại nguyện này',
          hint: 'Chạm trực tiếp vào vòng hào quang 3D hoặc Tòa Sen',
          onAction: (function (k) { return function () { if (k === step) takeVow(k); }; })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (step >= vows.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-thang-man');
        renderCardReveal('tm-reveal', 'kinh-thang-man', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🦁 Tiếng Hống Như Lai Tạng vang rền!', 'Phát nguyện lại', function () {
          mountThangMan(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= vows.length) return [];
      return [
        { mesh: rings[step].mesh, onClick: function () { takeVow(step); } },
        { mesh: lotusThrone, onClick: function () { takeVow(step); } }
      ];
    });

    syncVows();
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['pho-mon-quan-am'] = { mount: mountPhoMonQuanAm };
  ns.Scenes['vo-luong-tho-48'] = { mount: mountVoLuongTho48 };
  ns.Scenes['lang-gia-ngon-tay-trang'] = { mount: mountLangGia };
  ns.Scenes['thu-lang-nghiem-7-noi'] = { mount: mountThuLangNghiem };
  ns.Scenes['vien-giac-tu-benh'] = { mount: mountVienGiac };
  ns.Scenes['vu-lan-bao-hieu'] = { mount: mountVuLanBaoHieu };
  ns.Scenes['di-giao-tam-kinh'] = { mount: mountDiGiaoTamKinh };
  ns.Scenes['quan-vo-luong-tho-16'] = { mount: mountQuanVoLuongTho };
  ns.Scenes['niet-ban-phat-tanh'] = { mount: mountNietBanPhatTanh };
  ns.Scenes['thang-man-su-tu-hong'] = { mount: mountThangMan };
})(window);
