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
      { name: 'Nạn Lửa (Cơn Giận Đốt Cháy)', desc: 'Lòng sân hận bùng cháy như lửa dữ. Hạnh Lắng Nghe sâu làm dịu cơn nóng giận thành hồ sen mát.', color: 0xFF6B4A },
      { name: 'Nạn Nước (Lũ Cuốn Tham Ái)', desc: 'Ham muốn bất tận cuốn ta chìm sâu. Biết dừng lại lắng nghe giúp bước lên vùng đất cạn bình an.', color: 0x4EA8DE },
      { name: 'Nạn Gió Đen (Cơn Lốc Si Mê)', desc: 'Mất phương hướng giữa tin giả và hoang mang. Ánh mắt Từ bi quán chiếu giúp giữ vững tay lái.', color: 0x8F7CE2 },
      { name: 'Nạn Gông Cùm (Lo Âu Tự Trói)', desc: 'Những nỗi sợ vô hình tự giam cầm tâm trí. Quán Thế Âm là bậc "Thí Vô Úy" — trao tặng sự không sợ hãi.', color: 0xE6B84C },
      { name: '32 Ứng Hóa Thân — Lắng Nghe Đời Thường', desc: 'Bất cứ ai biết lắng nghe người khác bằng trái tim không phán xét, ngay lúc đó họ đang là hóa thân Quán Thế Âm!', color: 0xF598B8 }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">33. Lắng Nghe Phổ Môn</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Bồ-tát Quán Thế Âm là biểu tượng của <strong>lắng nghe tiếng khổ thế gian</strong> để hóa giải 7 nạn và 3 độc. Hãy dùng năng lượng Lắng Nghe chuyển hóa 5 đợt sóng:</p>' +
        '<div id="pm-box" class="slider-box"></div>' +
        '<div id="pm-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã hóa giải: 0/5 đợt sóng khổ nạn</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="pm-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.0, radius: 11.8, target: [0, 1.4, 0], autoRotate: true, autoRotateSpeed: 0.08 });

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
      var rg = new THREE.Mesh(
        new THREE.TorusGeometry(2.2 + i * 0.95, 0.08, 12, 56),
        new THREE.MeshStandardMaterial({ color: w.color, emissive: w.color, emissiveIntensity: 0.55 })
      );
      rg.rotation.x = Math.PI / 2;
      rg.position.y = 0.2 + i * 0.08;
      scene.add(rg);
      waveRings.push(rg);
    });

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFD8EC');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('pm-box');
      document.getElementById('pm-prog').textContent = 'Đã hóa giải: ' + step + '/5 đợt sóng khổ nạn';
      if (step >= waves.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-pho-mon-quan-am');
        renderCardReveal('pm-reveal', 'kinh-pho-mon-quan-am', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🪷 Biển khổ đã hóa thành Ao Sen Vô Úy!</div>' +
          '<button class="btn btn-secondary" id="btn-pm-retry">Trải nghiệm lại</button>';
        document.getElementById('btn-pm-retry').addEventListener('click', function () { mountPhoMonQuanAm(hudEl); });
        return;
      }
      var cur = waves[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-pm-calm" style="width:100%">🪷 Lắng nghe sâu & hóa giải sóng này</button>';

      document.getElementById('btn-pm-calm').addEventListener('click', function () {
        ns.Audio.bell(260 + step * 30, 2.4);
        waveRings[step].material.color.setHex(0xFFF4F8);
        waveRings[step].material.emissive.setHex(0xF2A8C6);
        var lt = ns.Three.createLotusMesh(0.52, 0xF7C2D4);
        var a = step * 1.25;
        lt.position.set(Math.cos(a) * (2.2 + step * 0.9), 0.15, Math.sin(a) * (2.2 + step * 0.9));
        scene.add(lt);
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        pond.material.color.setHex(dark ? 0x16293B : 0x6AB0C2);
      },
      update: function (dt, elapsed) {
        guanyinLotus.rotation.y = elapsed * 0.2;
        waveRings.forEach(function (rg, i) {
          rg.position.y = 0.2 + Math.sin(elapsed * 2 + i) * 0.08;
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     34. ĐÈN NGUYỆN PHÁP TẠNG — Kinh Đại Thừa Vô Lượng Thọ (48 Đại Nguyện)
     ========================================================================= */
  function mountVoLuongTho48(hudEl) {
    var groups = [
      { title: 'Cụm Nguyện 1–10: Quốc Độ Thanh Tịnh Bình Đẳng', desc: 'Không còn ba đường dữ, mọi chúng sinh đều bình đẳng trang nghiêm, không phân biệt xấu đẹp giàu nghèo.' },
      { title: 'Cụm Nguyện 11–17: Vô Lượng Quang & Vô Lượng Thọ', desc: 'Ánh sáng trí tuệ và thọ mạng thanh tịnh chiếu khắp mười phương không chướng ngại.' },
      { title: 'Nguyện Thứ 18: Thập Niệm Tất Sanh (Trái Tim 48 Nguyện)', desc: 'Chí tâm tin ưa, thậm chí chỉ mười niệm chuyên nhất nhớ về sự thanh tịnh — liền được tiếp dẫn về an lạc.' },
      { title: 'Tu Hành Hiện Tại: Trừ Ngũ Ác — Hành Ngũ Thiện', desc: 'Kinh Vô Lượng Thọ nhấn mạnh: người hướng về Tịnh Độ phải dừng sát sinh, trộm cắp, tà hạnh, dối trá, buông lung ngay đời này.' },
      { title: 'Tam Bối Vãng Sanh: Phát Bồ-đề Tâm', desc: 'Dù bậc thượng, trung hay hạ đều cùng chung một cốt lõi: "Phát Bồ-đề tâm, nhất hướng chuyên niệm".' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">34. 48 Đại Nguyện Pháp Tạng</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">48 ngôi sao trên bầu trời tượng trưng <strong>48 Đại Nguyện của Tỳ-khưu Pháp Tạng (Phật A Di Đà)</strong>. Hãy thắp sáng trọn 5 cụm đại nguyện:</p>' +
        '<div id="vlt-box" class="slider-box"></div>' +
        '<div id="vlt-prog" style="font-size:0.8rem;color:var(--ink-muted)">Số đèn nguyện đã thắp: 0 / 48</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="vlt-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 160);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.02, radius: 13.5, target: [0, 2.2, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var stars48 = [];
    for (var i = 0; i < 48; i++) {
      var phi = Math.acos(1 - 2 * (i + 0.5) / 48);
      var th = Math.PI * (1 + Math.sqrt(5)) * i;
      var rad = 4.6;
      var st = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, emissive: 0x22201E, emissiveIntensity: 0.2 })
      );
      st.position.set(rad * Math.sin(phi) * Math.cos(th), 2.4 + rad * Math.cos(phi) * 0.72, rad * Math.sin(phi) * Math.sin(th));
      scene.add(st);
      stars48.push(st);
    }

    var centerLotus = ns.Three.createLotusMesh(1.3, 0xF5C852);
    centerLotus.position.y = 2.0;
    scene.add(centerLotus);

    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A3');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('vlt-box');
      var litCnt = step === 5 ? 48 : step * 10;
      document.getElementById('vlt-prog').textContent = 'Số đèn nguyện đã thắp: ' + litCnt + ' / 48';
      if (step >= groups.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-vo-luong-tho');
        renderCardReveal('vlt-reveal', 'kinh-vo-luong-tho', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Trọn 48 Đại Nguyện đã rực sáng!</div>' +
          '<button class="btn btn-secondary" id="btn-vlt-retry">Thắp lại</button>';
        document.getElementById('btn-vlt-retry').addEventListener('click', function () { mountVoLuongTho48(hudEl); });
        return;
      }
      var cur = groups[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-vlt-lit" style="width:100%">✨ Thắp sáng cụm đại nguyện này</button>';

      document.getElementById('btn-vlt-lit').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 30, 2.5);
        var startIdx = step * 10;
        var endIdx = step === 4 ? 48 : Math.min(48, startIdx + 10);
        for (var k = startIdx; k < endIdx; k++) {
          stars48[k].material.color.setHex(0xFFE48A);
          stars48[k].material.emissive.setHex(0xE6A22E);
          stars48[k].material.emissiveIntensity = 0.85;
          stars48[k].scale.setScalar(1.45);
        }
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerLotus.rotation.y = elapsed * 0.25;
        stars48.forEach(function (s, i) { s.rotation.y += dt * (0.6 + (i % 4) * 0.2); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     35. NGÓN TAY CHỈ TRĂNG & BIỂN TÀNG THỨC — Kinh Lăng Già
     ========================================================================= */
  function mountLangGia(hudEl) {
    var windVal = 85;
    var unlocked = false;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">35. Biển Tàng Thức & Trăng Lăng Già</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Kinh Lăng Già (Tâm Ấn Tổ Đạt-ma) ví <strong>Biển A-lại-da</strong> nổi sóng 7 chuyển thức vì gió cảnh duyên. Hãy kéo thanh lắng gió để mặt biển soi rõ vầng trăng <strong>Tự Giác Thánh Trí</strong>:</p>' +
        '<div class="slider-box">' +
          '<label><span>Gió cảnh duyên (Vọng tưởng)</span><span id="lg-pct">85% — Sóng dữ</span></label>' +
          '<input type="range" id="lg-slider" min="0" max="100" value="85" />' +
        '</div>' +
        '<div id="lg-insight" class="slider-box" style="font-size:0.82rem;color:var(--ink-muted)">Sóng và nước vốn không hai — khi gió vọng tưởng lắng xuống, mặt trăng chân thật tự hiện rõ. Đừng chấp "ngón tay ngôn từ" mà quên nhìn trăng!</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="lg-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 1.08, radius: 12.2, target: [0, 1.5, 0] });

    // Moon high in sky + reflection in ocean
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

    // Animated Wave Grid (Biển Tàng Thức)
    var oceanGeo = new THREE.PlaneGeometry(18, 18, 28, 28);
    oceanGeo.rotateX(-Math.PI / 2);
    var ocean = new THREE.Mesh(
      oceanGeo,
      new THREE.MeshStandardMaterial({ color: 0x2A6E8F, roughness: 0.18, metalness: 0.35, flatShading: true })
    );
    scene.add(ocean);

    var fireflies = ns.Three.createAmbientParticles(75, 18, '#FFE8B0');
    scene.add(fireflies);

    document.getElementById('lg-slider').addEventListener('input', function (e) {
      windVal = parseInt(e.target.value, 10);
      var lbl = windVal > 60 ? 'Sóng dữ' : windVal > 20 ? 'Đang lắng dịu' : 'Phẳng lặng soi trăng!';
      document.getElementById('lg-pct').textContent = windVal + '% — ' + lbl;
      moonReflect.material.opacity = 0.15 + (1 - windVal / 100) * 0.78;
      if (!unlocked && windVal <= 8) {
        unlocked = true;
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-lang-gia-tam-an');
        renderCardReveal('lg-reveal', 'kinh-lang-gia-tam-an', isNew);
      }
    });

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
  }

  /* =========================================================================
     36. THẤT XỨ TRƯNG TÂM & NHĨ CĂN — Kinh Thủ Lăng Nghiêm
     ========================================================================= */
  function mountThuLangNghiem(hudEl) {
    var places = [
      { name: '1. Tâm ở trong thân?', why: 'Nếu tâm ở trong thân, lẽ ra ta phải thấy tim gan ruột trước khi thấy trời mây bên ngoài!' },
      { name: '2. Tâm ở ngoài thân?', why: 'Nếu tâm tách rời ngoài thân, khi thân bị đau hay chạm phải thì tâm chẳng cảm biết gì.' },
      { name: '3. Tâm nấp sau con mắt?', why: 'Nếu nấp sau mắt như đeo kính, lẽ ra ta phải thấy chính đôi mắt mình trước khi thấy cảnh vật.' },
      { name: '4. Nhắm mắt thấy tối là trong, mở mắt thấy sáng là ngoài?', why: 'Ánh tối trước mắt vẫn nằm trước tầm nhìn, đâu phải nằm trong nội tạng!' },
      { name: '5–7. Tâm ở chỗ tùy hợp, chính giữa hay không chỗ chấp?', why: 'Cái tâm suy nghĩ chạy lăng xăng ấy chỉ là vọng tâm theo duyên — còn Tánh Thấy, Tánh Nghe chân thật vốn trùm khắp không bị giới hạn!' }
    ];
    var step = 0;
    var bellRung = false;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">36. Thất Xứ Trưng Tâm (Lăng Nghiêm)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Đức Phật hỏi Tôn giả A-nan 7 lần: <em>"Tâm ông đang ở đâu?"</em> Hãy kiểm chứng <strong>Thất Xứ Trưng Tâm</strong> rồi lắng nghe <strong>Nhĩ Căn Viên Thông</strong>:</p>' +
        '<div id="ln-box" class="slider-box"></div>' +
        '<div id="ln-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="ln-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 11.2, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    // Central Golden Temple Bell for Nhĩ Căn Viên Thông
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
        new THREE.SphereGeometry(0.36, 18, 18),
        new THREE.MeshStandardMaterial({ color: 0xD96B43, emissive: 0x6E2412, emissiveIntensity: 0.4 })
      );
      om.position.set(Math.cos(a) * 3.2, 2.0, Math.sin(a) * 3.2);
      scene.add(om);
      orbs.push(om);
    }

    var soundWaves = [];
    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('ln-box');
      if (bellRung) {
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🔔 Tiếng chuông có tắt, nhưng Tánh Nghe vẫn tròn đầy 360°!</div>' +
          '<button class="btn btn-secondary" id="btn-ln-retry">Quán chiếu lại</button>';
        document.getElementById('btn-ln-retry').addEventListener('click', function () { mountThuLangNghiem(hudEl); });
        return;
      }
      if (step >= places.length) {
        box.innerHTML =
          '<div style="font-size:0.74rem;font-weight:700;color:var(--sage);margin-bottom:4px">NHĨ CĂN VIÊN THÔNG</div>' +
          '<p style="font-size:0.83rem;margin-bottom:12px">Thỉnh một tiếng chuông: âm thanh đến rồi tắt, nhưng <strong>cái biết đang lắng nghe</strong> có bao giờ biến mất theo tiếng chuông không?</p>' +
          '<button class="btn btn-primary" id="btn-ln-bell" style="width:100%">🔔 Thỉnh Chuông Lăng Nghiêm (Phản văn văn tự tánh)</button>';
        document.getElementById('btn-ln-bell').addEventListener('click', function () {
          bellRung = true;
          ns.Audio.bell(256, 4.5);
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
          renderStep();
        });
        return;
      }
      var cur = places[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">Kiểm chứng ' + (step + 1) + '/5</div>' +
        '<p style="font-family:var(--font-serif);font-size:0.98rem;margin-bottom:12px">' + cur.name + '</p>' +
        '<button class="btn btn-secondary" id="btn-ln-check" style="width:100%">🔍 Kiểm chứng giả thuyết này</button>';
      document.getElementById('btn-ln-check').addEventListener('click', function () {
        ns.Audio.chime();
        orbs[step].material.color.setHex(0x8AE0B8);
        orbs[step].material.emissive.setHex(0x267A52);
        orbs[step].scale.setScalar(0.5);
        document.getElementById('ln-fb').innerHTML = '<strong style="color:var(--sage)">✓ Phá chấp:</strong> ' + cur.why;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        bellMesh.rotation.y = Math.sin(elapsed * 0.8) * 0.1;
        for (var i = soundWaves.length - 1; i >= 0; i--) {
          soundWaves[i].scale.addScalar(dt * 2.2);
          soundWaves[i].material.opacity -= dt * 0.35;
          if (soundWaves[i].material.opacity <= 0) { scene.remove(soundWaves[i]); soundWaves.splice(i, 1); }
        }
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     37. GỠ BỐN BỆNH THIỀN VIÊN GIÁC — Kinh Viên Giác
     ========================================================================= */
  function mountVienGiac(hudEl) {
    var ills = [
      { name: '1. Bệnh TÁC (Cố gồng tạo tác)', desc: 'Cố ép tâm phải đạt trạng thái kỳ diệu nào đó — càng gồng càng mệt và xa rời sự tự nhiên.' },
      { name: '2. Bệnh NHẬM (Buông xuôi mặc kệ)', desc: 'Lấy cớ "tự nhiên" để thả trôi theo thói quen xấu và phóng dật, không còn tỉnh giác.' },
      { name: '3. Bệnh CHỈ (Đè nén suy nghĩ)', desc: 'Cố lấy đá đè cỏ, ép đầu óc không được nghĩ gì — vừa buông tay là vọng niệm bật dậy mạnh hơn.' },
      { name: '4. Bệnh DIỆT (Cầu trống rỗng vô tri)', desc: 'Muốn diệt sạch mọi cảm xúc thành như khúc gỗ tảng đá — nhầm lẫn tịch diệt với mê mờ.' }
    ];
    var cleared = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">37. Gỡ Tứ Bệnh Thiền (Viên Giác)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Vầng trăng <strong>Viên Giác</strong> sẵn có đang bị 4 đám mây <em>Tác – Nhậm – Chỉ – Diệt</em> che khuất. Áp dụng yếu quyết <strong>"Tri huyễn tức ly"</strong> (Biết là huyễn liền lìa):</p>' +
        '<div id="vg-box" class="slider-box"></div>' +
        '<div id="vg-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã tan: 0/4 đám mây bệnh thiền</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="vg-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 1.08, radius: 10.5, target: [0, 2.0, 0] });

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
    var cPos = [[-1.6, 2.4, 1.8], [1.6, 2.2, 1.8], [-1.2, 1.4, 2.0], [1.3, 1.6, 1.9]];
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

    function renderStep() {
      var box = document.getElementById('vg-box');
      document.getElementById('vg-prog').textContent = 'Đã tan: ' + cleared + '/4 đám mây bệnh thiền';
      if (cleared >= ills.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-vien-giac');
        renderCardReveal('vg-reveal', 'kinh-vien-giac', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌕 Tri huyễn tức ly — Vầng trăng Viên Giác sáng tỏ!</div>' +
          '<button class="btn btn-secondary" id="btn-vg-retry">Trải nghiệm lại</button>';
        document.getElementById('btn-vg-retry').addEventListener('click', function () { mountVienGiac(hudEl); });
        return;
      }
      var cur = ills[cleared];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-sage" id="btn-vg-clear" style="width:100%">✨ Nhận diện "Tri huyễn tức ly"</button>';
      document.getElementById('btn-vg-clear').addEventListener('click', function () {
        ns.Audio.chime();
        clouds[cleared].gone = true;
        glow.material.opacity = 0.35 + (cleared + 1) * 0.16;
        cleared++;
        renderStep();
      });
    }
    renderStep();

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
  }

  /* =========================================================================
     38. ĐÓA HỒNG ĐẠI HIẾU VU LAN — Kinh Vu Lan & Báo Ân Cha Mẹ
     ========================================================================= */
  function mountVuLanBaoHieu(hudEl) {
    var acts = [
      { title: '1. Nhớ 10 Ơn Nặng Sinh Thành', desc: 'Từ 9 tháng cưu mang, nhường khô nằm ướt đến cả đời lo lắng dõi theo — nhớ ơn là cội nguồn nhân cách.' },
      { title: '2. Hiếu Dưỡng Ngay Hiện Tại (Ái Ngữ & Có Mặt)', desc: 'Không đợi đến khi cha mẹ không còn mới hối tiếc — một cuộc gọi ấm áp, lời nói dịu dàng hôm nay quý hơn mọi lễ lớn.' },
      { title: '3. Bát Cơm Hòa Hợp Ngày Tự Tứ', desc: 'Như Tôn giả Mục-kiền-liên nương năng lượng thanh tịnh của Tăng đoàn để hóa giải nghiệp chướng và chuyển hóa lòng tham sân.' },
      { title: '4. Đại Hiếu Chánh Pháp', desc: 'Sống tử tế, giữ tâm thiện lương và hướng gia đình đến đời sống tỉnh thức — đó là cách báo hiếu sâu dày nhất.' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">38. Đóa Hồng Đại Hiếu Vu Lan</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Dâng trọn 4 hạnh hiếu từ <strong>Kinh Vu Lan Bồn & Kinh Báo Ân Cha Mẹ</strong> để thắp sáng vườn hoa hồng tri ân:</p>' +
        '<div id="vl-box" class="slider-box"></div>' +
        '<div id="vl-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã dâng: 0/4 hạnh hiếu</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="vl-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.04, radius: 10.5, target: [0, 1.2, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    // Golden Alms Bowl (Bát Vu Lan)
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
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      var lt = ns.Three.createLotusMesh(0.7, i % 2 === 0 ? 0xEE728A : 0xF7B0C0);
      lt.position.set(Math.cos(a) * 3.1, 0.25, Math.sin(a) * 3.1);
      lt.visible = false;
      scene.add(lt);
      ringRoses.push(lt);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFB8C8');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('vl-box');
      document.getElementById('vl-prog').textContent = 'Đã dâng: ' + step + '/4 hạnh hiếu';
      if (step >= acts.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-vu-lan-bao-hieu');
        renderCardReveal('vl-reveal', 'kinh-vu-lan-bao-hieu', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌹 Vườn hoa Đại Hiếu đã nở rộ!</div>' +
          '<button class="btn btn-secondary" id="btn-vl-retry">Dâng lại</button>';
        document.getElementById('btn-vl-retry').addEventListener('click', function () { mountVuLanBaoHieu(hudEl); });
        return;
      }
      var cur = acts[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-vl-act" style="width:100%">🌹 Thắp sáng hạnh hiếu này</button>';
      document.getElementById('btn-vl-act').addEventListener('click', function () {
        ns.Audio.chime();
        ringRoses[step].visible = true;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerRose.rotation.y = elapsed * 0.25;
        ringRoses.forEach(function (r, i) { if (r.visible) r.rotation.y += dt * 0.35; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     39. NGỌN ĐUỐC DI GIÁO — Kinh Di Giáo & Phật Tổ Tam Kinh
     ========================================================================= */
  function mountDiGiaoTamKinh(hudEl) {
    var torches = [
      { title: '1. Dĩ Giới Vi Sư — Lấy Giới Làm Thầy', desc: 'Sau khi Đức Phật nhập diệt, đạo đức và kỷ luật tự giác chính là người Thầy lớn giữ ta vững vàng.' },
      { title: '2. Chế Tâm Nhất Xứ — Gom Năng Lượng Một Chỗ', desc: 'Tâm tán loạn thì sức yếu; gom tâm về một điểm (như thấu kính hội tụ ánh nắng), việc gì cũng thành tựu!' },
      { title: '3. Thiểu Dục Tri Túc — Ít Muốn Biết Đủ', desc: 'Người biết đủ tuy nằm trên đất vẫn thấy an vui; người không biết đủ dù ở cung trời vẫn thấy thiếu thốn.' },
      { title: '4. Bát Đại Nhân Giác — 8 Điều Tỉnh Thức Bậc Đại Nhân', desc: 'Thấy thế gian vô thường, đa dục là khổ, thường hành bố thí và phát tâm cứu độ tất cả.' }
    ];
    var lit = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">39. Ngọn Đuốc Di Giáo</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Đêm cuối dưới rừng cây Sa-la, Đức Phật trao lại những lời di huấn tinh túy nhất (<strong>Phật Tổ Tam Kinh</strong>). Hãy thắp sáng 4 ngọn đuốc di huấn:</p>' +
        '<div id="dg-box" class="slider-box"></div>' +
        '<div id="dg-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã thắp: 0/4 ngọn đuốc</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="dg-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.06, radius: 11.2, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var flames = [];
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      var stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.22, 2.2, 14),
        new THREE.MeshStandardMaterial({ color: 0x8A6A4A, roughness: 0.6 })
      );
      stand.position.set(Math.cos(a) * 2.8, 1.1, Math.sin(a) * 2.8);
      scene.add(stand);

      var fl = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.35, 1),
        new THREE.MeshStandardMaterial({ color: 0x555555, emissive: 0x111111 })
      );
      fl.position.set(Math.cos(a) * 2.8, 2.45, Math.sin(a) * 2.8);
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

    function renderStep() {
      var box = document.getElementById('dg-box');
      document.getElementById('dg-prog').textContent = 'Đã thắp: ' + lit + '/4 ngọn đuốc';
      if (lit >= torches.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-di-giao-tam-kinh');
        renderCardReveal('dg-reveal', 'kinh-di-giao-tam-kinh', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🔥 4 Ngọn Đuốc Di Giáo đã rực sáng!</div>' +
          '<button class="btn btn-secondary" id="btn-dg-retry">Thắp lại</button>';
        document.getElementById('btn-dg-retry').addEventListener('click', function () { mountDiGiaoTamKinh(hudEl); });
        return;
      }
      var cur = torches[lit];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-dg-lit" style="width:100%">🔥 Thắp sáng ngọn đuốc này</button>';
      document.getElementById('btn-dg-lit').addEventListener('click', function () {
        ns.Audio.bell(256 + lit * 35, 2.2);
        flames[lit].material.color.setHex(0xFFE48A);
        flames[lit].material.emissive.setHex(0xF09B2E);
        flames[lit].material.emissiveIntensity = 0.9;
        flames[lit].scale.setScalar(1.35);
        lit++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        focusLens.rotation.y = elapsed * 0.5;
        flames.forEach(function (f, i) { f.rotation.y += dt * 1.1; f.position.y = 2.45 + Math.sin(elapsed * 2.5 + i) * 0.08; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     40. QUÁN MẶT TRỜI LẶN & CỬU PHẨM SEN — Kinh Quán Vô Lượng Thọ (16 Phép Quán)
     ========================================================================= */
  function mountQuanVoLuongTho(hudEl) {
    var stages = [
      { title: 'Nền Tảng: Tịnh Nghiệp Tam Phước', desc: 'Hiếu dưỡng cha mẹ, kính thầy, từ tâm không sát sinh, giữ giới và phát Bồ-đề tâm — nền móng cho mọi phép quán.' },
      { title: 'Quán 1: Nhật Quán (Mặt Trời Lặn)', desc: 'Chú tâm nhìn vầng thái dương đỏ tròn như chiếc trống treo giữa chân trời Tây để gom tâm tán loạn về một mối.' },
      { title: 'Quán 2–3: Thủy Quán & Địa Quán (Mặt Nước Lưu Ly)', desc: 'Thấy mặt nước trong vắt kết thành nền đất lưu ly phẳng lặng — biểu tượng của tâm thức trong sáng không còn gợn sóng.' },
      { title: 'Quán 4–13: Bảo Thọ, Ao Bát Công Đức & Tòa Sen', desc: 'Từ tâm thanh tịnh hiện ra hàng cây báu, ao nước tám công đức và đài sen rực rỡ.' },
      { title: 'Quán 14–16: Cửu Phẩm Liên Hoa — Thị Tâm Tác Phật', desc: 'Chín phẩm sen đón tất cả mọi căn cơ — vì "Tâm này làm Phật, tâm này chính là Phật"!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">40. Quán Mặt Trời Lặn (16 Phép Quán)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Đức Phật dạy Hoàng hậu Vi-đề-hy <strong>16 Phép Quán Tịnh Độ</strong> đi từ vầng thái dương hoàng hôn đến Cửu Phẩm Liên Hoa:</p>' +
        '<div id="qvlt-box" class="slider-box"></div>' +
        '<div id="qvlt-prog" style="font-size:0.8rem;color:var(--ink-muted)">Tiến trình phép quán: 0/5</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="qvlt-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.25, phi: 1.08, radius: 12.2, target: [0, 1.8, 0] });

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

    function renderStep() {
      var box = document.getElementById('qvlt-box');
      document.getElementById('qvlt-prog').textContent = 'Tiến trình phép quán: ' + step + '/5';
      if (step >= stages.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-quan-vo-luong-tho');
        renderCardReveal('qvlt-reveal', 'kinh-quan-vo-luong-tho', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌅 Viên mãn 16 Phép Quán & Cửu Phẩm Liên Hoa!</div>' +
          '<button class="btn btn-secondary" id="btn-qvlt-retry">Quán chiếu lại</button>';
        document.getElementById('btn-qvlt-retry').addEventListener('click', function () { mountQuanVoLuongTho(hudEl); });
        return;
      }
      var cur = stages[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-qvlt-next" style="width:100%">🌅 Thực hành phép quán này</button>';
      document.getElementById('btn-qvlt-next').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 32, 2.4);
        if (step === 1) sunsetSun.scale.setScalar(1.22);
        if (step === 2) lapisGround.material.color.setHex(0x4CC2E8);
        if (step === 3) nineLotuses[0].visible = true;
        if (step === 4) nineLotuses.forEach(function (l) { l.visible = true; });
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        nineLotuses.forEach(function (l, i) { if (l.visible) l.rotation.y += dt * (0.2 + i * 0.03); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     41. VIÊN NGỌC PHẬT TÁNH — Kinh Đại Bát Niết Bàn Đại Thừa
     ========================================================================= */
  function mountNietBanPhatTanh(hudEl) {
    var virtues = [
      { title: '1. Y Pháp Bất Y Nhân — Tứ Y Pháp', desc: 'Nương vào Chánh pháp, ý nghĩa chân thật và trí tuệ — không chạy theo uy danh cá nhân hay câu chữ bề mặt.' },
      { title: '2. Tứ Đức: THƯỜNG & LẠC', desc: 'Vượt qua sự biến hoại và bất an của chấp thủ, bản tâm sáng trong vốn thường trụ an lạc.' },
      { title: '3. Tứ Đức: NGÃ (Chân Ngã Tự Tại) & TỊNH', desc: 'Không còn bị phiền não sai khiến, tâm hoàn toàn làm chủ, trong sạch không nhiễm ô.' },
      { title: '4. Nhất Thiết Chúng Sinh Giai Hữu Phật Tánh', desc: 'Mọi chúng sinh (ngay cả người từng lầm lạc nhất — Nhất Xiển Đề) đều sẵn có hạt giống giác ngộ như viên ngọc giấu trong gấu áo!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">41. Viên Ngọc Phật Tánh</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Bên trong khối đá thô ráp phiền não là viên kim cương <strong>Phật Tánh</strong> sáng chói. Hãy gọt bỏ 4 lớp vỏ vô minh để khai hiển <strong>Tứ Đức Niết Bàn</strong>:</p>' +
        '<div id="nb-box" class="slider-box"></div>' +
        '<div id="nb-prog" style="font-size:0.8rem;color:var(--ink-muted)">Độ sáng Phật Tánh: 0/4</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="nb-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.06, radius: 10.2, target: [0, 1.9, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.15, 0),
      new THREE.MeshStandardMaterial({ color: 0xFFF2CC, emissive: 0xF2B830, emissiveIntensity: 0.75, metalness: 0.4, roughness: 0.1 })
    );
    diamond.position.y = 2.0;
    scene.add(diamond);

    var rockShell = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.75, 0),
      new THREE.MeshStandardMaterial({ color: 0x6A645E, roughness: 0.92, transparent: true, opacity: 0.95 })
    );
    rockShell.position.y = 2.0;
    scene.add(rockShell);

    var gemGlow = ns.Three.createGlowSprite('#FFE48A', 5.2, 0.2);
    gemGlow.position.y = 2.0;
    scene.add(gemGlow);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE8A3');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('nb-box');
      document.getElementById('nb-prog').textContent = 'Độ sáng Phật Tánh: ' + step + '/4';
      if (step >= virtues.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-niet-ban-dai-thua');
        renderCardReveal('nb-reveal', 'kinh-niet-ban-dai-thua', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">💎 Viên Ngọc Phật Tánh đã tỏa sáng rực rỡ!</div>' +
          '<button class="btn btn-secondary" id="btn-nb-retry">Trải nghiệm lại</button>';
        document.getElementById('btn-nb-retry').addEventListener('click', function () { mountNietBanPhatTanh(hudEl); });
        return;
      }
      var cur = virtues[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-nb-chip" style="width:100%">✨ Gọt lớp vô minh này</button>';
      document.getElementById('btn-nb-chip').addEventListener('click', function () {
        ns.Audio.chime();
        step++;
        rockShell.material.opacity = Math.max(0, 0.95 - step * 0.25);
        rockShell.scale.setScalar(Math.max(0.1, 1 - step * 0.22));
        if (step >= 4) rockShell.visible = false;
        gemGlow.material.opacity = 0.2 + step * 0.2;
        renderStep();
      });
    }
    renderStep();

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
  }

  /* =========================================================================
     42. TIẾNG HỐNG NHƯ LAI TẠNG — Kinh Thắng Man Sư Tử Hống
     ========================================================================= */
  function mountThangMan(hudEl) {
    var vows = [
      { title: 'Thọ Nguyện 1: Không Khởi Tâm Khinh Mạn & Phẫn Nộ', desc: 'Giữ lòng khiêm cung và hòa ái trước tất cả mọi người, không để cơn nóng giận chi phối.' },
      { title: 'Thọ Nguyện 2: Không Đố Kỵ Với Tài Năng Của Người', desc: 'Thấy ai giỏi hơn hay thành công hơn liền vui mừng tán thán thay vì ganh ghét.' },
      { title: 'Thọ Nguyện 3: Không Tích Trữ Ích Kỷ — Cứu Người Cô Thế', desc: 'Dùng tài lực và hiểu biết của mình để nâng đỡ người nghèo khó, bệnh tật và yếu thế.' },
      { title: 'Thọ Nguyện 4: Nhiếp Thọ Chánh Pháp (Nhất Thừa)', desc: 'Tất cả pháp môn đều hội về một biển Nhất Thừa bình đẳng — không chia rẽ tông phái.' },
      { title: 'Sư Tử Hống: Tự Tánh Thanh Tịnh Tâm (Như Lai Tạng)', desc: 'Phiền não chỉ là "khách trần" ghé ngang — bản tâm thanh tịnh (Như Lai Tạng) chưa bao giờ bị ô nhiễm!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">42. Tiếng Hống Như Lai Tạng</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Hoàng hậu Thắng Man — hình mẫu cư sĩ trí tuệ kiệt xuất — cất tiếng <strong>Sư Tử Hống</strong> phát <em>Thập Đại Thọ</em>. Hãy cùng phát 5 đại nguyện cốt lõi:</p>' +
        '<div id="tm-box" class="slider-box"></div>' +
        '<div id="tm-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã phát nguyện: 0/5</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="tm-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.06, radius: 11.0, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.1 });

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
      var rg = new THREE.Mesh(
        new THREE.TorusGeometry(1.4 + i * 0.55, 0.045, 12, 56),
        new THREE.MeshStandardMaterial({ color: 0x7A746E, emissive: 0x22201E })
      );
      rg.position.y = 1.9;
      rg.rotation.x = Math.PI / 2 + i * 0.15;
      scene.add(rg);
      rings.push(rg);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('tm-box');
      document.getElementById('tm-prog').textContent = 'Đã phát nguyện: ' + step + '/5';
      if (step >= vows.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-thang-man');
        renderCardReveal('tm-reveal', 'kinh-thang-man', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🦁 Tiếng Hống Như Lai Tạng vang rền!</div>' +
          '<button class="btn btn-secondary" id="btn-tm-retry">Phát nguyện lại</button>';
        document.getElementById('btn-tm-retry').addEventListener('click', function () { mountThangMan(hudEl); });
        return;
      }
      var cur = vows[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-tm-vow" style="width:100%">🦁 Phát đại nguyện này</button>';
      document.getElementById('btn-tm-vow').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 35, 2.3);
        rings[step].material.color.setHex(0xFFE28A);
        rings[step].material.emissive.setHex(0xE6A22E);
        rings[step].material.emissiveIntensity = 0.7;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        lotusThrone.rotation.y = elapsed * 0.2;
        rings.forEach(function (rg, i) { rg.rotation.z += dt * (0.3 + i * 0.08); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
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
