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
     43. TAM TỤ TỊNH GIỚI BỒ TÁT — Kinh Phạm Võng Bồ Tát Giới
     ========================================================================= */
  function mountPhamVongBoTat(hudEl) {
    var rings = [
      { title: '1. Nhiếp Luật Nghi Giới (Ngăn Điều Ác)', desc: '10 Giới Trọng bảo vệ sự sống, tài sản, sự trung thực và không tự khen chê người — dựng hàng rào đạo đức vững chắc.', color: 0x5EA88A },
      { title: '2. Nhiếp Thiện Pháp Giới (Chủ Động Làm Lành)', desc: 'Không chỉ tránh điều xấu mà còn chủ động học hỏi, chia sẻ trí tuệ và nuôi lớn lòng hiếu thuận ("Hiếu danh vi giới").', color: 0x4EA8DE },
      { title: '3. Nhiêu Ích Hữu Tình Giới (Lợi Ích Muôn Loài)', desc: '48 Giới Khinh dạy lòng nhân hậu thiết thực: chăm sóc người bệnh, cứu giúp kẻ gặp nạn, không làm ngơ trước nỗi đau của đời.', color: 0xE6B84C }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">43. Tam Tụ Tịnh Giới Bồ Tát</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)"><strong>Kinh Phạm Võng Bồ Tát Giới</strong> là bộ luật tối thượng của Đại Thừa: <em>"Hiếu danh vi giới"</em>. Hãy thắp sáng và hợp nhất 3 vòng Tam Tụ Tịnh Giới:</p>' +
        '<div id="pvbt-box" class="slider-box"></div>' +
        '<div id="pvbt-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã hợp nhất: 0/3 vòng Tịnh Giới</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="pvbt-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 10.5, target: [0, 1.9, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var ringMeshes = [];
    for (var i = 0; i < 3; i++) {
      var rg = new THREE.Mesh(
        new THREE.TorusGeometry(2.0, 0.11, 16, 56),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, roughness: 0.4, metalness: 0.3 })
      );
      rg.position.y = 2.0;
      rg.rotation.set(i * 1.05, i * 0.8, 0);
      scene.add(rg);
      ringMeshes.push(rg);
    }

    var coreLotus = ns.Three.createLotusMesh(0.85, 0xFFE28A);
    coreLotus.position.y = 1.8;
    scene.add(coreLotus);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('pvbt-box');
      document.getElementById('pvbt-prog').textContent = 'Đã hợp nhất: ' + step + '/3 vòng Tịnh Giới';
      if (step >= rings.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-pham-vong-bo-tat');
        renderCardReveal('pvbt-reveal', 'kinh-pham-vong-bo-tat', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Tam Tụ Tịnh Giới viên mãn rực sáng!</div>' +
          '<button class="btn btn-secondary" id="btn-pvbt-retry">Trải nghiệm lại</button>';
        document.getElementById('btn-pvbt-retry').addEventListener('click', function () { mountPhamVongBoTat(hudEl); });
        return;
      }
      var cur = rings[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-pvbt-lit" style="width:100%">🪷 Thắp sáng vòng giới này</button>';
      document.getElementById('btn-pvbt-lit').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 40, 2.3);
        ringMeshes[step].material.color.setHex(cur.color);
        ringMeshes[step].material.emissive.setHex(cur.color);
        ringMeshes[step].material.emissiveIntensity = 0.55;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        ringMeshes.forEach(function (rg, i) {
          rg.rotation.x += dt * (0.28 + i * 0.08);
          rg.rotation.y += dt * (0.35 - i * 0.06);
        });
        coreLotus.rotation.y = elapsed * 0.3;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     44. TIẾNG TRỐNG VÀNG SÁM HỐI — Kinh Kim Quang Minh Tối Thắng Vương
     ========================================================================= */
  function mountKimQuangMinh(hudEl) {
    var beats = [
      { title: 'Hồi 1: Mộng Thấy Trống Vàng Sám Hối', desc: 'Tiếng trống vàng ngân vang đánh tan sợ hãi và lầm lỗi cũ — người biết quay đầu nhận lỗi là bậc dũng cảm nhất.' },
      { title: 'Hồi 2: Tam Thân Như Lai (Pháp – Báo – Hóa Thân)', desc: 'Ánh sáng giác ngộ không giới hạn ở hình hài vật lý mà hiện hữu qua trí tuệ thanh tịnh và lòng thương yêu.' },
      { title: 'Hồi 3: Tứ Thiên Vương Hộ Quốc An Dân', desc: 'Quốc gia an thái bắt nguồn từ người lãnh đạo và mỗi công dân biết sống theo Chánh pháp, công bằng và nhân ái.' },
      { title: 'Hồi 4: Tiền Thân Bồ-tát Xả Thân Cứu Cọp Mẹ', desc: 'Đỉnh cao lòng từ bi vô ngã — dám đặt sự sống và bình an của kẻ yếu lên trên sự ích kỷ cá nhân.' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">44. Tiếng Trống Vàng Sám Hối</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Trong <strong>Kinh Kim Quang Minh</strong> (một trong Hộ Quốc Tam Kinh), Bồ-tát Tín Tướng mộng thấy chiếc <strong>Trống Vàng</strong> phát ra kệ sám hối. Hãy điểm 4 hồi trống vàng:</p>' +
        '<div id="kqm-box" class="slider-box"></div>' +
        '<div id="kqm-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã điểm: 0/4 hồi trống vàng</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="kqm-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.08, radius: 10.5, target: [0, 2.0, 0] });

    var drum = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.55, 1.4, 36),
      new THREE.MeshStandardMaterial({ color: 0xE6B84C, metalness: 0.7, roughness: 0.22, emissive: 0x7A540E, emissiveIntensity: 0.35 })
    );
    drum.rotation.x = Math.PI / 2;
    drum.position.y = 2.0;
    scene.add(drum);

    var drumPulse = 0;
    var rings = [];
    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('kqm-box');
      document.getElementById('kqm-prog').textContent = 'Đã điểm: ' + step + '/4 hồi trống vàng';
      if (step >= beats.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-kim-quang-minh');
        renderCardReveal('kqm-reveal', 'kinh-kim-quang-minh', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🥁 Tiếng Trống Kim Quang Minh vang khắp bốn phương!</div>' +
          '<button class="btn btn-secondary" id="btn-kqm-retry">Điểm lại</button>';
        document.getElementById('btn-kqm-retry').addEventListener('click', function () { mountKimQuangMinh(hudEl); });
        return;
      }
      var cur = beats[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-kqm-hit" style="width:100%">🥁 Điểm hồi trống vàng ' + (step + 1) + '</button>';
      document.getElementById('btn-kqm-hit').addEventListener('click', function () {
        ns.Audio.bell(220 + step * 35, 3.0);
        drumPulse = 1.0;
        var w = new THREE.Mesh(
          new THREE.TorusGeometry(1.6, 0.05, 10, 48),
          new THREE.MeshBasicMaterial({ color: 0xFFE28A, transparent: true, opacity: 0.9 })
        );
        w.position.y = 2.0;
        scene.add(w);
        rings.push(w);
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        drumPulse = Math.max(0, drumPulse - dt * 3.5);
        drum.scale.setScalar(1 + drumPulse * 0.14);
        drum.rotation.z = Math.sin(elapsed * 0.8) * 0.08;
        for (var i = rings.length - 1; i >= 0; i--) {
          rings[i].scale.addScalar(dt * 3.2);
          rings[i].material.opacity -= dt * 0.7;
          if (rings[i].material.opacity <= 0) { scene.remove(rings[i]); rings.splice(i, 1); }
        }
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     45. HỘI LONG HOA & NỘI VIỆN ĐÂU SUẤT — Kinh Di Lặc Thượng & Hạ Sanh
     ========================================================================= */
  function mountDiLacLongHoa(hudEl) {
    var practices = [
      { title: '1. Siêng Tu Các Pháp Lành (Lục Sự Hành)', desc: 'Gieo trồng công đức trong đời sống hàng ngày, không trì hoãn việc tử tế.' },
      { title: '2. Giữ Giới Thanh Tịnh & Sám Hối', desc: 'Giữ thân khẩu ý ngay thẳng để tâm luôn nhẹ nhàng, rộng mở.' },
      { title: '3. Nuôi Dưỡng Tâm Từ & Nụ Cười Hoan Hỷ', desc: 'Di Lặc (Maitreya) nghĩa là Từ Thị — người mang nụ cười bao dung, bụng rộng chứa hết chuyện thế gian.' },
      { title: '4. Kiến Tạo Nhân Gian Tịnh Độ — Hội Long Hoa', desc: 'Khi con người sống hiền hòa, đất đai sạch đẹp, lòng người biết thương nhau — cõi Long Hoa Tam Hội hiện ra ngay trần gian!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">45. Hội Long Hoa & Đâu Suất</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Dưới cội <strong>Cây Long Hoa</strong>, Đức Phật tương lai <strong>Di Lặc (Từ Thị)</strong> sẽ khai mở Long Hoa Tam Hội. Hãy gieo 4 hạnh lành làm nở hoa Long Hoa:</p>' +
        '<div id="dl-box" class="slider-box"></div>' +
        '<div id="dl-prog" style="font-size:0.8rem;color:var(--ink-muted)">Hoa Long Hoa đã nở: 0/4</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="dl-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.04, radius: 11.5, target: [0, 2.2, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.58, 3.6, 16),
      new THREE.MeshStandardMaterial({ color: 0x7A5432, roughness: 0.8 })
    );
    trunk.position.y = 1.8;
    scene.add(trunk);

    var blossoms = [];
    var coords = [[-1.6, 3.8, 0.5], [1.6, 4.0, -0.4], [0, 4.7, 0], [0.2, 3.6, 1.5]];
    coords.forEach(function (c) {
      var lt = ns.Three.createLotusMesh(0.85, 0xFFE07D);
      lt.position.set(c[0], c[1], c[2]);
      lt.visible = false;
      scene.add(lt);
      blossoms.push(lt);
    });

    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A3');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('dl-box');
      document.getElementById('dl-prog').textContent = 'Hoa Long Hoa đã nở: ' + step + '/4';
      if (step >= practices.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-di-lac-tam-kinh');
        renderCardReveal('dl-reveal', 'kinh-di-lac-tam-kinh', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌼 Cội Cây Long Hoa đã nở rộ rực rỡ!</div>' +
          '<button class="btn btn-secondary" id="btn-dl-retry">Gieo lại</button>';
        document.getElementById('btn-dl-retry').addEventListener('click', function () { mountDiLacLongHoa(hudEl); });
        return;
      }
      var cur = practices[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-dl-bloom" style="width:100%">🌼 Gieo hạnh Từ Thị này</button>';
      document.getElementById('btn-dl-bloom').addEventListener('click', function () {
        ns.Audio.chime();
        blossoms[step].visible = true;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        blossoms.forEach(function (b, i) { if (b.visible) b.rotation.y += dt * (0.25 + i * 0.05); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     46. THẬP ĐẠI NGUYỆN VƯƠNG — Kinh Phổ Hiền Hạnh Nguyện (Phẩm 40 Hoa Nghiêm)
     ========================================================================= */
  function mountPhoHienThapNguyen(hudEl) {
    var vows10 = [
      '1. Lễ kính chư Phật (Khiêm hạ phá ngã mạn)',
      '2. Xưng tán Như Lai (Nói lời nâng đỡ, trân trọng cái đẹp)',
      '3. Quảng tu cúng dường (Sẻ chia bằng thời gian, trí tuệ & tình thương)',
      '4. Sám hối nghiệp chướng (Dũng cảm nhận lỗi & chuyển hóa)',
      '5. Tùy hỷ công đức (Vui mừng thật lòng trước thành công của người khác)',
      '6. Thỉnh chuyển Pháp luân (Lan tỏa tri thức chân chính đến mọi người)',
      '7. Thỉnh Phật trụ thế (Giữ gìn ánh sáng đạo đức luôn có mặt giữa đời)',
      '8. Thường tùy Phật học (Khiêm tốn học hỏi suốt đời không ngừng nghỉ)',
      '9. Hằng thuận chúng sinh (Thấu hiểu, linh hoạt và tôn trọng sự khác biệt)',
      '10. Phổ giai hồi hướng (Gửi trọn công đức và bình an về muôn loài)'
    ];
    var lit = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">46. Thập Đại Nguyện Vương</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Bồ-tát Phổ Hiền dạy <strong>10 Đại Nguyện Vương</strong> chuyển hóa trí tuệ thành hành động cụ thể giữa cuộc đời. Hãy thắp trọn 10 ngọn đèn sen:</p>' +
        '<div id="ph-box" class="slider-box"></div>' +
        '<div id="ph-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã thắp: 0 / 10 Đại Nguyện Vương</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="ph-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.0, radius: 12.5, target: [0, 1.2, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var lamps = [];
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2;
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.36, 18, 18),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, roughness: 0.5 })
      );
      orb.position.set(Math.cos(a) * 4.2, 1.2, Math.sin(a) * 4.2);
      scene.add(orb);
      lamps.push(orb);
    }

    var centerLotus = ns.Three.createLotusMesh(1.3, 0xFFE28A);
    centerLotus.position.y = 0.6;
    scene.add(centerLotus);

    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A3');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('ph-box');
      document.getElementById('ph-prog').textContent = 'Đã thắp: ' + lit + ' / 10 Đại Nguyện Vương';
      if (lit >= vows10.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-pho-hien-hanh-nguyen');
        renderCardReveal('ph-reveal', 'kinh-pho-hien-hanh-nguyen', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🪷 Trọn vẹn 10 Đại Nguyện Vương Phổ Hiền!</div>' +
          '<button class="btn btn-secondary" id="btn-ph-retry">Thắp lại</button>';
        document.getElementById('btn-ph-retry').addEventListener('click', function () { mountPhoHienThapNguyen(hudEl); });
        return;
      }
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">Đại Nguyện ' + (lit + 1) + ' / 10</div>' +
        '<p style="font-family:var(--font-serif);font-size:0.98rem;margin-bottom:12px">' + vows10[lit] + '</p>' +
        '<button class="btn btn-primary" id="btn-ph-lit" style="width:100%">🕯️ Thắp sáng Đại Nguyện này</button>';
      document.getElementById('btn-ph-lit').addEventListener('click', function () {
        ns.Audio.chime();
        lamps[lit].material.color.setHex(0xFFE48A);
        lamps[lit].material.emissive.setHex(0xE6A22E);
        lamps[lit].material.emissiveIntensity = 0.85;
        lamps[lit].scale.setScalar(1.35);
        lit++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerLotus.rotation.y = elapsed * 0.25;
        lamps.forEach(function (l, i) { l.position.y = 1.2 + Math.sin(elapsed * 2 + i) * 0.14; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     47. VÒNG TAY THIÊN THỦ ĐẠI BI — Kinh Đại Bi Tâm Đà La Ni
     ========================================================================= */
  function mountDaiBiThienThu(hudEl) {
    var hearts = [
      { title: '1. Đại Bi Tâm & Bình Đẳng Tâm', desc: 'Thương yêu không phân biệt thân sơ — mọi nỗi đau của chúng sinh đều đáng được lắng nghe.' },
      { title: '2. Vô Vi Tâm & Vô Nhiễm Trược Tâm', desc: 'Giúp người không cầu danh lợi đổi chác, giữ trái tim trong sạch không vướng bụi tham cầu.' },
      { title: '3. Không Quán Tâm & Cung Kính Tâm', desc: 'Nhìn thấu tính vô thường của vạn vật nhưng vẫn đối đãi với từng con người bằng sự tôn trọng sâu sắc.' },
      { title: '4. Ty Hạ Tâm & Vô Tạp Loạn Tâm', desc: 'Sống khiêm cung như dòng nước chảy về chỗ thấp, giữ tâm chuyên nhất giữa bộn bề cuộc sống.' },
      { title: '5. Vô Kiến Thủ Tâm & Vô Thượng Bồ-đề Tâm', desc: 'Không cố chấp định kiến, hướng trọn đời mình đến tỉnh thức và lợi ích chung — đó là trái tim Chú Đại Bi!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">47. Thiên Thủ Đại Bi Tâm</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Chú Đại Bi không phải bùa phép huyền bí — cốt lõi của nó nằm ở <strong>10 Tâm Tướng Đại Bi</strong>. Hãy khai mở 5 cặp tâm tướng để tỏa rạng Vòng Hào Quang Thiên Thủ:</p>' +
        '<div id="db-box" class="slider-box"></div>' +
        '<div id="db-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã khai mở: 0/5 cặp tâm tướng (10 Tâm Đại Bi)</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="db-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.2, phi: 1.15, radius: 11.2, target: [0, 2.2, 0] });

    var centerOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 28, 28),
      new THREE.MeshStandardMaterial({ color: 0xFFE6A8, emissive: 0xE6A22E, emissiveIntensity: 0.7 })
    );
    centerOrb.position.y = 2.2;
    scene.add(centerOrb);

    var raysGroup = new THREE.Group();
    raysGroup.position.y = 2.2;
    scene.add(raysGroup);

    var rays = [];
    for (var i = 0; i < 20; i++) {
      var a = (i / 20) * Math.PI * 2;
      var ray = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 2.6, 6),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, emissive: 0x22201E })
      );
      ray.position.set(Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0);
      ray.rotation.z = a - Math.PI / 2;
      raysGroup.add(ray);
      rays.push(ray);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('db-box');
      document.getElementById('db-prog').textContent = 'Đã khai mở: ' + step + '/5 cặp tâm tướng (10 Tâm Đại Bi)';
      if (step >= hearts.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-dai-bi-tam-da-la-ni');
        renderCardReveal('db-reveal', 'kinh-dai-bi-tam-da-la-ni', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Hào quang Thiên Thủ Thiên Nhãn rực sáng!</div>' +
          '<button class="btn btn-secondary" id="btn-db-retry">Khai mở lại</button>';
        document.getElementById('btn-db-retry').addEventListener('click', function () { mountDaiBiThienThu(hudEl); });
        return;
      }
      var cur = hearts[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-db-open" style="width:100%">🙏 Khai mở cặp tâm tướng này</button>';
      document.getElementById('btn-db-open').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 30, 2.3);
        for (var k = step * 4; k < step * 4 + 4; k++) {
          rays[k].material.color.setHex(0xFFE48A);
          rays[k].material.emissive.setHex(0xE69A28);
          rays[k].material.emissiveIntensity = 0.8;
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
        raysGroup.rotation.z = elapsed * 0.22;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     48. DÒNG NƯỚC TAM MUỘI THỦY SÁM — Kinh Từ Bi Thủy Sám Pháp
     ========================================================================= */
  function mountThuySamCamLo(hudEl) {
    var steps7 = [
      { title: '1. Sanh Đại Tàm Quý (Biết Hổ Thẹn)', desc: 'Dũng cảm nhìn thẳng vào lỗi lầm thay vì bao biện đổ lỗi cho hoàn cảnh.' },
      { title: '2. Sanh Khủng Bố Tâm (Thấy Rõ Nhân Quả)', desc: 'Hiểu sâu sắc mỗi hành động bất thiện đều để lại dư âm đau khổ cho mình và người.' },
      { title: '3. Sanh Yếm Ly Tâm (Dứt Khoát Đổi Mới)', desc: 'Nguyện không lặp lại thói quen cũ làm tổn thương bản thân và người xung quanh.' },
      { title: '4. Phát Bồ-đề Tâm & Bình Đẳng Oán Thân', desc: 'Cởi bỏ oan khiên mười đời như nước Tam Muội hóa giải mụn mặt người của Ngộ Đạt Quốc Sư.' },
      { title: '5. Quán Tội Tánh Bổn Không (Chuyển Hóa Tận Gốc)', desc: 'Khi tâm đã thật sự ăn năn và sống mới, bóng tối quá khứ tan như sương sớm dưới ánh mặt trời!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">48. Dòng Nước Tam Muội Thủy Sám</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Lấy cảm hứng từ tích truyện <strong>Ngộ Đạt Quốc Sư</strong> dùng nước Tam Muội rửa sạch oan khiên. Hãy thực hành 5 bước <strong>Thất Tâm Sám Hối</strong> để gột rửa khối đá tâm:</p>' +
        '<div id="ts-box" class="slider-box"></div>' +
        '<div id="ts-prog" style="font-size:0.8rem;color:var(--ink-muted)">Độ trong sáng của khối ngọc: 0%</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="ts-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 10.2, target: [0, 1.5, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var basin = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.8, 0.4, 40),
      new THREE.MeshStandardMaterial({ color: 0x4EA8DE, roughness: 0.16, metalness: 0.3 })
    );
    basin.position.y = -0.1;
    scene.add(basin);

    var heartStone = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.25, 2),
      new THREE.MeshStandardMaterial({ color: 0x4A4240, roughness: 0.88 })
    );
    heartStone.position.y = 1.65;
    scene.add(heartStone);

    var stream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.28, 3.8, 16),
      new THREE.MeshStandardMaterial({ color: 0x76E0F5, emissive: 0x2498C4, emissiveIntensity: 0.55, transparent: true, opacity: 0.65 })
    );
    stream.position.y = 3.5;
    scene.add(stream);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#8AE8FF');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('ts-box');
      document.getElementById('ts-prog').textContent = 'Độ trong sáng của khối ngọc: ' + (step * 20) + '%';
      if (step >= steps7.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-tu-bi-thuy-sam');
        renderCardReveal('ts-reveal', 'kinh-tu-bi-thuy-sam', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">💧 Khối đá oan khiên đã hóa ngọc lưu ly trong vắt!</div>' +
          '<button class="btn btn-secondary" id="btn-ts-retry">Thực hành lại</button>';
        document.getElementById('btn-ts-retry').addEventListener('click', function () { mountThuySamCamLo(hudEl); });
        return;
      }
      var cur = steps7[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-sage" id="btn-ts-wash" style="width:100%">💧 Rưới dòng nước Từ Bi Sám Hối</button>';
      document.getElementById('btn-ts-wash').addEventListener('click', function () {
        ns.Audio.drop();
        step++;
        var t = step / steps7.length;
        heartStone.material.color.copy(new THREE.Color(0x4A4240).lerp(new THREE.Color(0xD8F8FF), t));
        heartStone.material.emissive.copy(new THREE.Color(0x000000).lerp(new THREE.Color(0x3CA8D8), t));
        heartStone.material.emissiveIntensity = t * 0.55;
        heartStone.material.roughness = 0.88 - t * 0.72;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        heartStone.rotation.y += dt * 0.45;
        heartStone.position.y = 1.65 + Math.sin(elapsed * 2) * 0.08;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     49. RẠP NGỤ NGÔN KINH BÁCH DỤ — Kinh Bách Dụ (98 Truyện Ngụ Ngôn)
     ========================================================================= */
  function mountBachDuNguNgon(hudEl) {
    var stories = [
      {
        title: 'Truyện 1: Người Ngu Ăn Muối',
        story: 'Anh chàng thấy chủ nhà bỏ chút muối vào canh ăn ngon quá, bèn nghĩ: "Muối ngon thế thì ăn nguyên một bát muối cho đã!" — kết quả mặn đắng cả miệng.',
        wise: 'Điều tốt đẹp chỉ có ích khi đúng liều lượng Trung Đạo — cực đoan biến thuốc bổ thành độc!',
        fool: 'Chắc tại muối đó chưa đủ nhiều, phải ăn thêm hai bát nữa!'
      },
      {
        title: 'Truyện 2: Xây Lầu Tầng Ba Không Làm Tầng Dưới',
        story: 'Phú ông thấy nhà tầng ba của bạn thoáng mát đẹp quá, bèn bảo thợ: "Tôi không cần tầng một, tầng hai đâu, cứ xây thẳng cho tôi tầng ba trên không!"',
        wise: 'Muốn đạt thành quả cao (định, tuệ) phải xây nền móng vững chắc (giới hạnh, kiên nhẫn từng bước).',
        fool: 'Đúng rồi, bỏ qua nền tảng cho nhanh đỡ tốn thời gian!'
      },
      {
        title: 'Truyện 3: Chẻ Cây Tìm Trái Để Dành',
        story: 'Có cây xoài sai quả quanh năm, nhưng sợ trộm và muốn lấy hết một lần, ông chủ chặt gốc bổ đôi thân cây — thế là mất sạch cả cây lẫn quả.',
        wise: 'Lòng tham ngắn hạn tự hủy hoại nguồn phước lâu dài của chính mình.',
        fool: 'Lấy hết một lần cho chắc ăn, mai tính sau!'
      },
      {
        title: 'Truyện 4: Đổ Sữa Lại Vào Bụng Bò',
        story: 'Sắp có tiệc lớn sau 1 tháng, sợ vắt sữa sớm sẽ hỏng nên ông chủ để dành sữa trong bụng bò suốt tháng không vắt — đến ngày tiệc sữa cạn khô sạch.',
        wise: 'Kiến thức, kỹ năng và lòng tốt phải được thực hành sẻ chia mỗi ngày — cất giữ ích kỷ sẽ tự khô cạn!',
        fool: 'Để dành kỹ trong bụng bò chắc chắn sẽ càng ngày càng nhiều!'
      }
    ];
    var idx = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">49. Rạp Ngụ Ngôn Kinh Bách Dụ</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)"><strong>Kinh Bách Dụ</strong> gồm 98 truyện ngụ ngôn hài hước mà thâm thúy vạch trần thói si mê quen thuộc của con người. Hãy rút ra bài học trí tuệ từ 4 truyện kinh điển:</p>' +
        '<div id="bd-box" class="slider-box"></div>' +
        '<div id="bd-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="bd-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.05, radius: 10.5, target: [0, 1.6, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    // 3-story miniature wooden pavilion representing the iconic "3rd-floor house" parable
    var stageBase = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.6, 0.4, 32),
      new THREE.MeshStandardMaterial({ color: 0xD6C7B2, map: ns.Three.getStoneTexture(), roughness: 0.8 })
    );
    stageBase.position.y = -0.2;
    scene.add(stageBase);

    var floors = [];
    var fCols = [0x62A87C, 0x5B9EA6, 0xE6B84C, 0xDF7A8E];
    for (var i = 0; i < 4; i++) {
      var fl = new THREE.Mesh(
        new THREE.BoxGeometry(2.4 - i * 0.28, 0.72, 2.4 - i * 0.28),
        new THREE.MeshStandardMaterial({ color: 0x7A746E, roughness: 0.6 })
      );
      fl.position.y = 0.45 + i * 0.82;
      scene.add(fl);
      floors.push(fl);
    }

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStory() {
      var box = document.getElementById('bd-box');
      if (idx >= stories.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-bach-du');
        renderCardReveal('bd-reveal', 'kinh-bach-du', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🎭 Bạn đã cười tỉnh thức qua 4 ngụ ngôn Kinh Bách Dụ!</div>' +
          '<button class="btn btn-secondary" id="btn-bd-retry">Xem lại rạp ngụ ngôn</button>';
        document.getElementById('btn-bd-retry').addEventListener('click', function () { mountBachDuNguNgon(hudEl); });
        return;
      }
      var cur = stories[idx];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + ' (' + (idx + 1) + '/4)</div>' +
        '<p style="font-size:0.83rem;margin-bottom:10px;line-height:1.45">' + cur.story + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:7px">' +
          '<button class="btn btn-sage" id="btn-bd-wise">💡 ' + cur.wise + '</button>' +
          '<button class="btn btn-secondary" id="btn-bd-fool">🤪 ' + cur.fool + '</button>' +
        '</div>';

      document.getElementById('btn-bd-wise').addEventListener('click', function () {
        ns.Audio.chime();
        floors[idx].material.color.setHex(fCols[idx]);
        floors[idx].material.emissive.setHex(fCols[idx]);
        floors[idx].material.emissiveIntensity = 0.3;
        document.getElementById('bd-fb').innerHTML = '<strong style="color:var(--sage)">✓ Chính xác!</strong> Tiếng cười nhẹ nhàng giúp ta soi thấy cái si mê của chính mình.';
        idx++;
        renderStory();
      });

      document.getElementById('btn-bd-fool').addEventListener('click', function () {
        ns.Audio.wood();
        document.getElementById('bd-fb').innerHTML = '<strong style="color:var(--accent)">😄 Cẩn thận rơi đúng bẫy truyện ngụ ngôn!</strong> Hãy chọn góc nhìn trí tuệ hơn.';
      });
    }
    renderStory();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     50. THÀNH LŨY ĐỨC NHÂN & 5 BẬC NHẪN — Kinh Nhân Vương Hộ Quốc Bát Nhã
     ========================================================================= */
  function mountNhanVuongHoQuoc(hudEl) {
    var patiences = [
      { name: '1. Phục Nhẫn (Kìm Nén & Làm Chủ Cơn Bốc Đồng)', desc: 'Bậc đầu tiên của sức mạnh: biết dừng lại trước khi cơn giận hay lòng tham phá hủy sự hòa hợp.' },
      { name: '2. Tín Nhẫn (Niềm Tin Vững Chãi Vào Nhân Quả)', desc: 'Tin sâu vào điều thiện và trí tuệ Bát Nhã ngay cả khi gặp thử thách nghịch cảnh.' },
      { name: '3. Thuận Nhẫn (Uyển Chuyển Thuận Theo Duyên Lành)', desc: 'Không cố chấp cứng nhắc — biết lắng nghe thời thế và lấy đức Nhân trị quốc an tâm.' },
      { name: '4. Vô Sanh Nhẫn (Thấy Vạn Pháp Vô Thường 90 Sát-na)', desc: 'Một niệm có 90 sát-na sinh diệt — thấy rõ bản chất duyên sinh nên không còn sợ hãi mất mát.' },
      { name: '5. Tịch Diệt Nhẫn (Bình An Sâu Thẳm Hộ Trì Đời Sống)', desc: 'Bức tường thành vững chắc nhất bảo vệ một gia đình hay một đất nước chính là Đức Nhân và Trí Tuệ Bát Nhã!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">50. Thành Lũy Đức Nhân (5 Bậc Nhẫn)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)"><strong>Kinh Nhân Vương Hộ Quốc</strong> dạy rằng bảo hộ đất nước và tâm mình không bằng gươm giáo mà bằng <strong>Trí Tuệ Bát Nhã & 5 Bậc Nhẫn</strong>:</p>' +
        '<div id="nv-box" class="slider-box"></div>' +
        '<div id="nv-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã dựng: 0/5 trụ Ngũ Nhẫn</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="nv-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.05, radius: 11.8, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var citadel = ns.Three.createLotusMesh(1.3, 0xE6B84C);
    citadel.position.y = 0.5;
    scene.add(citadel);

    var towers = [];
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * Math.PI * 2;
      var tw = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.54, 3.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, roughness: 0.65 })
      );
      tw.position.set(Math.cos(a) * 3.6, 1.5, Math.sin(a) * 3.6);
      scene.add(tw);
      towers.push(tw);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('nv-box');
      document.getElementById('nv-prog').textContent = 'Đã dựng: ' + step + '/5 trụ Ngũ Nhẫn';
      if (step >= patiences.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-nhan-vuong-ho-quoc');
        renderCardReveal('nv-reveal', 'kinh-nhan-vuong-ho-quoc', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🏰 Thành Lũy Đức Nhân & Ngũ Nhẫn đã rực sáng!</div>' +
          '<button class="btn btn-secondary" id="btn-nv-retry">Dựng lại</button>';
        document.getElementById('btn-nv-retry').addEventListener('click', function () { mountNhanVuongHoQuoc(hudEl); });
        return;
      }
      var cur = patiences[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-nv-lit" style="width:100%">🛡️ Thắp sáng trụ Nhẫn này</button>';
      document.getElementById('btn-nv-lit').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 32, 2.2);
        towers[step].material.color.setHex(0x62C99A);
        towers[step].material.emissive.setHex(0x1E7A4B);
        towers[step].material.emissiveIntensity = 0.45;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        citadel.rotation.y = elapsed * 0.25;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     51. KHO BÁU ĐẠI BẢO TÍCH — Kinh Đại Bảo Tích (49 Pháp Hội)
     ========================================================================= */
  function mountDaiBaoTich(hudEl) {
    var gems = [
      { title: 'Viên Ngọc 1: Trung Đạo Thực Tướng (Phổ Minh Bồ-tát)', desc: 'Không chấp "có" cũng không chấp "không" — vượt hai cực đoan để thấy thực tướng trong sáng.' },
      { title: 'Viên Ngọc 2: Hạnh Vô Sân (Bất Động Như Lai)', desc: 'Phát đại nguyện không khởi tâm sân hận với bất kỳ ai — tâm vững chãi như núi Bất Động.' },
      { title: 'Viên Ngọc 3: Hạnh Cư Sĩ Tại Gia (Úc-già Trưởng Giả)', desc: 'Sống giữa gia đình và thương trường nhưng không bị tài sản hay danh lợi làm mờ trái tim từ bi.' },
      { title: 'Viên Ngọc 4: Kho Tàng Trí Tuệ 49 Pháp Hội', desc: 'Tích tụ vô lượng châu báu thiện pháp — kho báu quý nhất là trí tuệ không thể bị mất trộm hay hủy hoại!' }
    ];
    var opened = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">51. Kho Báu Đại Bảo Tích</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)"><strong>Kinh Đại Bảo Tích</strong> (một trong Ngũ Đại Bộ Kinh gồm 49 pháp hội) kết tụ những viên ngọc quý nhất của Bồ-tát đạo. Hãy khai mở 4 viên bảo châu:</p>' +
        '<div id="dbt-box" class="slider-box"></div>' +
        '<div id="dbt-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã khai mở: 0/4 bảo châu</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="dbt-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.05, radius: 10.8, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var chest = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.4, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x8F5A32, roughness: 0.5, metalness: 0.25 })
    );
    chest.position.y = 0.7;
    scene.add(chest);

    var gemColors = [0x4EA8DE, 0x62C99A, 0xE6B84C, 0xDF7A8E];
    var gemMeshes = [];
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      var gm = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.5, 0),
        new THREE.MeshStandardMaterial({ color: gemColors[i], emissive: gemColors[i], emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.35 })
      );
      gm.position.set(Math.cos(a) * 1.8, 2.3, Math.sin(a) * 1.8);
      gm.visible = false;
      scene.add(gm);
      gemMeshes.push(gm);
    }

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE8A3');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('dbt-box');
      document.getElementById('dbt-prog').textContent = 'Đã khai mở: ' + opened + '/4 bảo châu';
      if (opened >= gems.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-dai-bao-tich');
        renderCardReveal('dbt-reveal', 'kinh-dai-bao-tich', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">💎 Kho Báu Đại Bảo Tích đã tỏa sáng!</div>' +
          '<button class="btn btn-secondary" id="btn-dbt-retry">Mở lại</button>';
        document.getElementById('btn-dbt-retry').addEventListener('click', function () { mountDaiBaoTich(hudEl); });
        return;
      }
      var cur = gems[opened];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-dbt-open" style="width:100%">💎 Khai mở viên bảo châu này</button>';
      document.getElementById('btn-dbt-open').addEventListener('click', function () {
        ns.Audio.chime();
        gemMeshes[opened].visible = true;
        opened++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        gemMeshes.forEach(function (g, i) {
          if (g.visible) {
            g.rotation.y += dt * 1.1;
            g.position.y = 2.3 + Math.sin(elapsed * 2.2 + i) * 0.16;
          }
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     52. MỘT HẠT GIỐNG — VÔ LƯỢNG NGHĨA — Kinh Đại Thừa Vô Lượng Nghĩa
     ========================================================================= */
  function mountVoLuongNghia(hudEl) {
    var expansions = [
      { title: '1. Nhất Pháp Sinh Vô Lượng Nghĩa', desc: 'Tất cả 84.000 pháp môn sâu rộng đều sinh ra từ Một Pháp duy nhất: Thực Tướng Vô Tướng (bản thể tĩnh lặng không bị đóng khung).' },
      { title: '2. Ví Như Một Hạt Giống Sinh Trăm Ngàn Hoa Trái', desc: 'Từ một hạt giống nhỏ nảy sinh vô số cành lá hoa trái — từ một tâm sáng trong ứng hiện muôn ngàn cách giúp đời.' },
      { title: '3. Mười Công Đức Bất Tư Nghì', desc: 'Làm người chưa phát tâm biết phát tâm, người lo âu thành an ổn, người sân hận hóa từ bi ngay giữa đời thường.' },
      { title: '4. Khai Kinh Pháp Hoa — Hợp Nhất Về Nhất Thừa', desc: 'Ngắm vô lượng tia sáng tỏa ra rồi nhận ra tất cả đều chung một nguồn sáng duy nhất!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">52. Một Pháp — Vô Lượng Nghĩa</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)"><strong>Kinh Vô Lượng Nghĩa</strong> (Kinh Khai Kinh Pháp Hoa) chỉ rõ: <em>"Vô lượng nghĩa từ Một Pháp sinh"</em>. Hãy chạm vào Hạt Giống Nhất Pháp để chứng kiến sự nở rộ vô biên:</p>' +
        '<div id="vln-box" class="slider-box"></div>' +
        '<div id="vln-prog" style="font-size:0.8rem;color:var(--ink-muted)">Tầng khai triển: 0/4</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="vln-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 11.5, target: [0, 2.0, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var seedPearl = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xFFF7E0, emissive: 0xFFE28A, emissiveIntensity: 0.85, roughness: 0.1 })
    );
    seedPearl.position.y = 2.0;
    scene.add(seedPearl);

    var bloomNodes = [];
    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A3');
    scene.add(fireflies);

    function spawnBloomLayer(layerIdx) {
      var cnt = 8 + layerIdx * 4;
      var rad = 1.6 + layerIdx * 0.9;
      var cols = [0xFFE28A, 0x8AE0B8, 0x7AD8FF, 0xF598B8];
      for (var i = 0; i < cnt; i++) {
        var a = (i / cnt) * Math.PI * 2 + layerIdx * 0.3;
        var m = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.24, 0),
          new THREE.MeshStandardMaterial({ color: cols[layerIdx % 4], emissive: cols[layerIdx % 4], emissiveIntensity: 0.65 })
        );
        m.position.set(Math.cos(a) * rad, 2.0 + Math.sin(a * 2) * 0.5, Math.sin(a) * rad);
        scene.add(m);
        bloomNodes.push({ mesh: m, a: a, rad: rad, spd: 0.35 - layerIdx * 0.05 });
      }
    }

    function renderStep() {
      var box = document.getElementById('vln-box');
      document.getElementById('vln-prog').textContent = 'Tầng khai triển: ' + step + '/4';
      if (step >= expansions.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-vo-luong-nghia');
        renderCardReveal('vln-reveal', 'kinh-vo-luong-nghia', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Từ Một Pháp Vô Tướng nở rộ Vô Lượng Nghĩa!</div>' +
          '<button class="btn btn-secondary" id="btn-vln-retry">Quán chiếu lại</button>';
        document.getElementById('btn-vln-retry').addEventListener('click', function () { mountVoLuongNghia(hudEl); });
        return;
      }
      var cur = expansions[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-vln-expand" style="width:100%">✨ Khai triển từ Nhất Pháp</button>';
      document.getElementById('btn-vln-expand').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 36, 2.4);
        spawnBloomLayer(step);
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        seedPearl.scale.setScalar(1 + Math.sin(elapsed * 2.5) * 0.06);
        bloomNodes.forEach(function (bn) {
          bn.a += dt * bn.spd;
          bn.mesh.position.x = Math.cos(bn.a) * bn.rad;
          bn.mesh.position.z = Math.sin(bn.a) * bn.rad;
          bn.mesh.rotation.y += dt * 1.2;
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['pham-vong-bo-tat-gioi'] = { mount: mountPhamVongBoTat };
  ns.Scenes['kim-quang-minh-trong-vang'] = { mount: mountKimQuangMinh };
  ns.Scenes['di-lac-long-hoa'] = { mount: mountDiLacLongHoa };
  ns.Scenes['pho-hien-thap-nguyen'] = { mount: mountPhoHienThapNguyen };
  ns.Scenes['dai-bi-thien-thu'] = { mount: mountDaiBiThienThu };
  ns.Scenes['thuy-sam-cam-lo'] = { mount: mountThuySamCamLo };
  ns.Scenes['bach-du-ngu-ngon'] = { mount: mountBachDuNguNgon };
  ns.Scenes['nhan-vuong-ho-quoc'] = { mount: mountNhanVuongHoQuoc };
  ns.Scenes['dai-bao-tich-49'] = { mount: mountDaiBaoTich };
  ns.Scenes['vo-luong-nghia-mot-phap'] = { mount: mountVoLuongNghia };
})(window);
