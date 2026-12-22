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
     26. CÂY NHÂN QUẢ NGHIỆP BÁO — Kinh Tiểu Nghiệp Phân Biệt (MN 135)
     ========================================================================= */
  function mountTieuNghiepPhanBiet(hudEl) {
    var pairs = [
      { seed: 'Từ bi bảo vệ sự sống', fruit: 'Trường thọ & khỏe mạnh an lành', bad: 'Sát sinh hại vật → bệnh tật, đoản thọ', color: 0x62C99A },
      { seed: 'Nhẫn nhục & không phẫn nộ', fruit: 'Gương mặt hiền hòa, được mọi người quý mến', bad: 'Nóng giận hận thù → dung sắc u tối, cô lập', color: 0xF2B880 },
      { seed: 'Rộng lượng sẻ chia (Bố thí)', fruit: 'Tài sản dồi dào, gặp nhiều quý nhân', bad: 'Keo kiệt bỏn sẻn → thiếu thốn, bất an', color: 0xE6C254 },
      { seed: 'Khiêm cung kính trọng người xứng đáng', fruit: 'Uy tín vững vàng, sinh nơi gia đình cao quý', bad: 'Kiêu mạn xem thường người → bị xa lánh', color: 0x8F7CE2 },
      { seed: 'Siêng học hỏi bậc trí (Thiện vs Bất thiện)', fruit: 'Trí tuệ sáng suốt, biết phân biệt đúng sai', bad: 'Lười học hỏi, chạy theo tin đồn → mê mờ', color: 0x4EA8DE }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">26. Cây Nhân Quả Nghiệp Báo (MN 135)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Thanh niên Subha hỏi Đức Phật: <em>"Vì sao con người sinh ra có người khỏe, người yếu, người trí, người mê?"</em> Hãy gieo 5 hạt giống thiện nghiệp để chuyển hóa Cây Đời 3D:</p>' +
        '<div id="tn-box" class="slider-box"></div>' +
        '<div id="tn-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="tn-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.05, radius: 11.2, target: [0, 2.2, 0], autoRotate: true, autoRotateSpeed: 0.09 });

    var mound = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.8, 0.45, 36),
      new THREE.MeshStandardMaterial({ color: 0x7A6D5E, roughness: 0.9 })
    );
    mound.position.y = -0.2;
    scene.add(mound);

    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.55, 3.4, 16),
      new THREE.MeshStandardMaterial({ color: 0x6E4D32, roughness: 0.85 })
    );
    trunk.position.y = 1.65;
    scene.add(trunk);

    var branchGroup = new THREE.Group();
    branchGroup.position.y = 3.2;
    scene.add(branchGroup);

    var canopies = [];
    for (var i = 0; i < 5; i++) {
      var ang = (i / 5) * Math.PI * 2;
      var br = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.14, 1.8, 10),
        new THREE.MeshStandardMaterial({ color: 0x6E4D32, roughness: 0.85 })
      );
      br.position.set(Math.cos(ang) * 0.75, 0.4, Math.sin(ang) * 0.75);
      br.rotation.z = -Math.cos(ang) * 0.75;
      br.rotation.x = Math.sin(ang) * 0.75;
      branchGroup.add(br);

      var orb = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.75, 1),
        new THREE.MeshStandardMaterial({ color: 0x6A6560, roughness: 0.85 })
      );
      orb.position.set(Math.cos(ang) * 1.65, 0.95 + (i % 2) * 0.35, Math.sin(ang) * 1.65);
      branchGroup.add(orb);
      canopies.push(orb);
    }

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('tn-box');
      if (step >= pairs.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-tieu-nghiep-phan-biet');
        renderCardReveal('tn-reveal', 'kinh-tieu-nghiep-phan-biet', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌳 Cây Thiện Nghiệp đã nở hoa rực rỡ!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Chúng sinh là chủ nhân của nghiệp, là người thừa tự của nghiệp — tương lai nằm ngay trong nhân lành bạn gieo hôm nay.</p>' +
          '<button class="btn btn-secondary" id="btn-tn-retry">Gieo lại từ đầu</button>';
        document.getElementById('btn-tn-retry').addEventListener('click', function () { mountTieuNghiepPhanBiet(hudEl); });
        return;
      }
      var cur = pairs[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">Cặp nhân quả ' + (step + 1) + '/5</div>' +
        '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:6px">Nhân xấu: <em>' + cur.bad + '</em></p>' +
        '<p style="font-family:var(--font-serif);font-size:0.98rem;margin-bottom:12px">Gieo nhân lành: <strong>' + cur.seed + '</strong></p>' +
        '<button class="btn btn-sage" id="btn-tn-plant" style="width:100%">🌱 Gieo hạt thiện nghiệp này</button>';

      document.getElementById('btn-tn-plant').addEventListener('click', function () {
        ns.Audio.chime();
        var orb = canopies[step];
        orb.material.color.setHex(cur.color);
        orb.material.emissive.setHex(cur.color);
        orb.material.emissiveIntensity = 0.38;
        orb.scale.setScalar(1.22);
        document.getElementById('tn-fb').innerHTML = '<strong style="color:var(--sage)">✨ Quả lành trổ sinh:</strong> ' + cur.fruit;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        canopies.forEach(function (c, i) { c.rotation.y += dt * (0.25 + i * 0.04); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     27. HAI BÓ LAU TƯƠNG Y — Kinh Đại Duyên (DN 15)
     ========================================================================= */
  function mountDaiDuyenDN15(hudEl) {
    var phase = 'standing'; // 'standing' | 'tested_fall' | 'restored' | 'cut_conflict'
    var reedAngle = 0.24;
    var targetAngle = 0.24;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">27. Hai Bó Lau Tương Y (DN 15)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Tôn giả A-nan nghĩ Duyên Khởi thật dễ hiểu. Đức Phật liền nhắc: <em>"Chớ nói vậy, A-nan!"</em> — <strong>Danh Sắc (Thân tâm)</strong> và <strong>Thức (Nhận biết)</strong> tựa vào nhau như hai bó lau:</p>' +
        '<div id="dd-box" class="slider-box"></div>' +
        '<div id="dd-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="dd-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.25, phi: 1.12, radius: 10.2, target: [0, 1.8, 0] });

    var ground = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.6, 0.35, 40),
      new THREE.MeshStandardMaterial({ color: 0xC8BCAA, map: ns.Three.getStoneTexture(), roughness: 0.8 })
    );
    ground.position.y = -0.18;
    scene.add(ground);

    function makeReedBundle(colHex) {
      var g = new THREE.Group();
      var mat = new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 0.22, roughness: 0.4 });
      for (var k = 0; k < 7; k++) {
        var ang = (k / 7) * Math.PI * 2;
        var r = k === 0 ? 0 : 0.16;
        var stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.2, 10), mat);
        stalk.position.set(Math.cos(ang) * r, 2.1, Math.sin(ang) * r);
        g.add(stalk);
      }
      var tie = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 24), new THREE.MeshStandardMaterial({ color: 0xFFE39E, metalness: 0.5 }));
      tie.rotation.x = Math.PI / 2;
      tie.position.y = 2.0;
      g.add(tie);
      return g;
    }

    var reedLeft = makeReedBundle(0x5EA88A); // Danh Sắc
    reedLeft.position.set(-1.15, 0, 0);
    scene.add(reedLeft);

    var reedRight = makeReedBundle(0xE6B84C); // Thức
    reedRight.position.set(1.15, 0, 0);
    scene.add(reedRight);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderUI() {
      var box = document.getElementById('dd-box');
      if (phase === 'standing') {
        box.innerHTML =
          '<p style="font-size:0.83rem;margin-bottom:10px">Bước 1: Thử rút <strong>Bó Lau Thức</strong> ra xem <strong>Bó Lau Danh Sắc</strong> có thể tự đứng một mình không:</p>' +
          '<button class="btn btn-secondary" id="btn-dd-pull" style="width:100%">💨 Thử rút 1 bó lau ra</button>';
        document.getElementById('btn-dd-pull').addEventListener('click', function () {
          ns.Audio.wood();
          phase = 'tested_fall';
          targetAngle = 1.42;
          document.getElementById('dd-fb').innerHTML = '<strong style="color:var(--accent)">💥 Cả hai cùng đổ!</strong> Không có cái tôi độc lập — Danh Sắc và Thức nương tựa vào nhau mà tồn tại.';
          renderUI();
        });
      } else if (phase === 'tested_fall') {
        box.innerHTML =
          '<p style="font-size:0.83rem;margin-bottom:10px">Bước 2: Dựng lại hai bó lau tương y, rồi nhận diện chuỗi <strong>9 mắt xích xã hội</strong> (Ái → Cầu → Đắc → Chấp thủ → Tranh chấp vũ khí):</p>' +
          '<button class="btn btn-primary" id="btn-dd-restore" style="width:100%">🌾 Dựng lại thế Tương Y & Hòa giải xung đột</button>';
        document.getElementById('btn-dd-restore').addEventListener('click', function () {
          ns.Audio.bell(264, 4.0);
          phase = 'done';
          targetAngle = 0.24;
          document.getElementById('dd-fb').innerHTML = '<strong style="color:var(--sage)">✨ Thấy rõ Đại Duyên:</strong> Chiến tranh và xung đột ngoài xã hội bắt nguồn từ Ái và Chấp thủ trong tâm mỗi người!';
          var isNew = ns.State.unlockCard('kinh-dai-duyen-dn15');
          renderCardReveal('dd-reveal', 'kinh-dai-duyen-dn15', isNew);
          renderUI();
        });
      } else {
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Thấu suốt vòng Tương Y Danh Sắc ↔ Thức!</div>' +
          '<button class="btn btn-secondary" id="btn-dd-retry">Thử lại</button>';
        document.getElementById('btn-dd-retry').addEventListener('click', function () { mountDaiDuyenDN15(hudEl); });
      }
    }
    renderUI();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        reedAngle += (targetAngle - reedAngle) * Math.min(1, dt * 5);
        reedLeft.rotation.z = -reedAngle;
        reedRight.rotation.z = reedAngle;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     28. BẢY CHIẾC KHIÊN LẬU HOẶC — Kinh Tất Cả Các Lậu Hoặc (MN 2)
     ========================================================================= */
  function mountBayPhepLauHoac(hudEl) {
    var challenges = [
      { situation: 'Suy nghĩ miên man: "Kiếp trước mình là ai? Có linh hồn bất tử không?"', correct: '1. Tri kiến (Như lý tác ý)', wrong: '5. Tránh né', explain: 'Những hoài nghi và thân kiến phải được đoạn trừ bằng Tri Kiến (hiểu đúng Tứ Diệu Đế).' },
      { situation: 'Lướt mạng thấy quảng cáo & drama kích động khiến mắt tai bồn chồn.', correct: '2. Phòng hộ (Thu thúc lục căn)', wrong: '3. Thọ dụng', explain: 'Thu thúc mắt – tai – ý khi tiếp xúc cảnh trần giúp phiền não không có cửa len vào.' },
      { situation: 'Ăn uống, mua sắm chạy theo khoe khoang hơn là nhu cầu thật sự.', correct: '3. Thọ dụng (Dùng đúng mục đích)', wrong: '4. Kham nhẫn', explain: 'Quán chiếu ăn để nuôi thân khỏe, mặc để che lạnh — không để tham ái sai sử.' },
      { situation: 'Thời tiết nóng lạnh khắc nghiệt, cơ thể mệt mỏi hay bị nói lời khó nghe.', correct: '4. Kham nhẫn (Chịu đựng vững vàng)', wrong: '2. Phòng hộ', explain: 'Kham nhẫn giúp ta không phản ứng bốc đồng trước nghịch cảnh và lời cay nghiệt.' },
      { situation: 'Bạn xấu rủ rê tụ điểm đỏ đen, rượu chè hoặc môi trường độc hại.', correct: '5. Tránh né (Rời xa duyên xấu)', wrong: '4. Kham nhẫn', explain: 'Đức Phật rất thực tế: gặp thú dữ hay môi trường độc hại thì khôn ngoan tránh né!' },
      { situation: 'Khởi lên ý nghĩ hại người, oán thù hay dục vọng đen tối trong đầu.', correct: '6. Trừ diệt (Cắt đứt ngay lập tức)', wrong: '3. Thọ dụng', explain: 'Không nuôi dưỡng ý niệm bất thiện — nhận ra là dập tắt ngay như dập tàn lửa.' },
      { situation: 'Muốn nuôi dưỡng nội lực vững bền để tâm an định dài lâu.', correct: '7. Tu tập (Thất Giác Chi)', wrong: '5. Tránh né', explain: 'Tu tập Niệm, Trạch pháp, Tinh tấn, Hỷ, Khinh an, Định, Xả làm nền tảng giải thoát bền vững.' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">28. Bảy Chiếc Khiên Lậu Hoặc (MN 2)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Mỗi loại phiền não (Lậu hoặc) cần đúng 1 trong <strong>7 phương pháp</strong> Đức Phật dạy trong Kinh MN 2. Hãy chọn đúng chiếc khiên hóa giải:</p>' +
        '<div id="lh-box" class="slider-box"></div>' +
        '<div id="lh-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="lh-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 11.5, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var centerCore = ns.Three.createLotusMesh(1.0, 0xFFE28A);
    centerCore.position.y = 1.4;
    scene.add(centerCore);

    var shields = [];
    for (var i = 0; i < 7; i++) {
      var a = (i / 7) * Math.PI * 2;
      var sh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.48, 0),
        new THREE.MeshStandardMaterial({ color: 0x7A6E6B, roughness: 0.65 })
      );
      sh.position.set(Math.cos(a) * 3.5, 1.8, Math.sin(a) * 3.5);
      scene.add(sh);
      shields.push(sh);
    }

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#9BE8C4');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('lh-box');
      if (step >= challenges.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-tat-ca-cac-lau-hoac');
        renderCardReveal('lh-reveal', 'kinh-tat-ca-cac-lau-hoac', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🛡️ Đã kích hoạt trọn vẹn 7 Phương Pháp đoạn Lậu Hoặc!</div>' +
          '<button class="btn btn-secondary" id="btn-lh-retry">Luyện lại</button>';
        document.getElementById('btn-lh-retry').addEventListener('click', function () { mountBayPhepLauHoac(hudEl); });
        return;
      }
      var cur = challenges[step];
      var flip = (step % 2 === 1);
      var btnA = flip ? { lbl: cur.wrong, ok: false } : { lbl: cur.correct, ok: true };
      var btnB = flip ? { lbl: cur.correct, ok: true } : { lbl: cur.wrong, ok: false };

      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">Tình huống ' + (step + 1) + '/7</div>' +
        '<p style="font-family:var(--font-serif);font-size:0.96rem;margin-bottom:12px">' + cur.situation + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:7px">' +
          '<button class="btn btn-sage" id="btn-lh-a">' + btnA.lbl + '</button>' +
          '<button class="btn btn-secondary" id="btn-lh-b">' + btnB.lbl + '</button>' +
        '</div>';

      function pick(isOk) {
        if (isOk) {
          ns.Audio.chime();
          shields[step].material.color.setHex(0x62C99A);
          shields[step].material.emissive.setHex(0x1E7A4B);
          shields[step].material.emissiveIntensity = 0.55;
          shields[step].scale.setScalar(1.25);
          document.getElementById('lh-fb').innerHTML = '<strong style="color:var(--sage)">✓ Chính xác:</strong> ' + cur.explain;
          step++;
          renderStep();
        } else {
          ns.Audio.wood();
          document.getElementById('lh-fb').innerHTML = '<strong style="color:var(--accent)">⚠ Chưa đúng phương thuốc!</strong> Hãy chọn phương pháp phù hợp hơn cho tình huống này.';
        }
      }
      document.getElementById('btn-lh-a').addEventListener('click', function () { pick(btnA.ok); });
      document.getElementById('btn-lh-b').addEventListener('click', function () { pick(btnB.ok); });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerCore.rotation.y = elapsed * 0.25;
        shields.forEach(function (sh, i) {
          sh.rotation.y += dt * 0.8;
          sh.position.y = 1.8 + Math.sin(elapsed * 2 + i) * 0.14;
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     29. NHỔ MŨI TÊN ĐỘC TRƯỚC — Tiểu Kinh Māluṅkya (MN 63)
     ========================================================================= */
  function mountMuiTenDocMN63(hudEl) {
    var poisonPct = 45;
    var pulled = false;
    var distractions = [
      '“Vũ trụ này là hữu biên hay vô biên?”',
      '“Thân xác và linh hồn là một hay khác nhau?”',
      '“Người bắn mũi tên này thuộc giai cấp nào, cao bao nhiêu?”',
      '“Lông đuôi mũi tên làm từ chim diều hâu hay chim công?”'
    ];
    var askIdx = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">29. Nhổ Mũi Tên Độc Trước (MN 63)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Một người trúng <strong>mũi tên tẩm độc</strong> nhưng nhất quyết chưa cho bác sĩ nhổ nếu chưa trả lời xong 10 câu hỏi siêu hình. Bạn sẽ chọn làm gì?</p>' +
        '<div class="slider-box">' +
          '<label><span>Độc tố khổ đau lan rộng</span><span id="mtd-pct">45%</span></label>' +
          '<div class="meter-bar"><div class="meter-fill" id="mtd-bar" style="width:45%;background:var(--danger)"></div></div>' +
        '</div>' +
        '<div id="mtd-box" class="slider-box"></div>' +
        '<div id="mtd-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="mtd-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 1.12, radius: 9.8, target: [0, 1.6, 0] });

    var bodyOrb = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 28, 28),
      new THREE.MeshStandardMaterial({ color: 0xD98A6C, emissive: 0x6E2618, emissiveIntensity: 0.35, roughness: 0.3 })
    );
    bodyOrb.position.y = 1.7;
    scene.add(bodyOrb);

    var poisonArrow = new THREE.Group();
    var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 10), new THREE.MeshStandardMaterial({ color: 0x7A2828, emissive: 0x520F0F, emissiveIntensity: 0.4 }));
    shaft.rotation.z = Math.PI / 2;
    var tip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0x4CE068, emissive: 0x1E8F34, emissiveIntensity: 0.7 }));
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 1.45;
    poisonArrow.add(shaft, tip);
    poisonArrow.position.set(-1.6, 1.7, 0);
    scene.add(poisonArrow);

    var fireflies = ns.Three.createAmbientParticles(70, 16, '#FFE39E');
    scene.add(fireflies);

    function renderUI() {
      var box = document.getElementById('mtd-box');
      if (pulled) {
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌿 Đã nhổ mũi tên độc & chữa lành vết thương!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Đạo Phật là y học thực tiễn: Đức Phật chỉ dạy 4 điều cấp bách nhất — Khổ, Nguyên nhân Khổ, Diệt Khổ và Con đường thoát Khổ.</p>' +
          '<button class="btn btn-secondary" id="btn-mtd-retry">Trải nghiệm lại</button>';
        document.getElementById('btn-mtd-retry').addEventListener('click', function () { mountMuiTenDocMN63(hudEl); });
        return;
      }
      box.innerHTML =
        '<div style="font-family:var(--font-serif);font-size:0.96rem;margin-bottom:10px">' + distractions[askIdx % distractions.length] + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<button class="btn btn-secondary" id="btn-mtd-debate">🗣️ Tiếp tục tranh luận siêu hình cho ra lẽ</button>' +
          '<button class="btn btn-sage" id="btn-mtd-pull">🩺 Gạt tranh luận suông — Nhổ mũi tên khổ đau ngay!</button>' +
        '</div>';

      document.getElementById('btn-mtd-debate').addEventListener('click', function () {
        ns.Audio.wood();
        askIdx++;
        poisonPct = Math.min(98, poisonPct + 18);
        document.getElementById('mtd-pct').textContent = poisonPct + '% (Nguy cấp!)';
        document.getElementById('mtd-bar').style.width = poisonPct + '%';
        document.getElementById('mtd-fb').innerHTML = '<strong style="color:var(--danger)">⚠ Độc đang lan!</strong> Tranh cãi những câu hỏi không giúp hết khổ chỉ làm lãng phí thời gian sống.';
        renderUI();
      });

      document.getElementById('btn-mtd-pull').addEventListener('click', function () {
        pulled = true;
        poisonPct = 0;
        ns.Audio.bell(264, 4.0);
        document.getElementById('mtd-pct').textContent = '0% — Đã an toàn';
        document.getElementById('mtd-bar').style.width = '0%';
        document.getElementById('mtd-bar').style.background = 'var(--sage)';
        bodyOrb.material.color.setHex(0x8AE0B8);
        bodyOrb.material.emissive.setHex(0x267A52);
        document.getElementById('mtd-fb').innerHTML = '<strong style="color:var(--sage)">✨ Sáng suốt!</strong> Nhổ mũi tên khổ đau trước bằng Tứ Diệu Đế mới là trí tuệ thực tế.';
        var isNew = ns.State.unlockCard('tieu-kinh-malunkya');
        renderCardReveal('mtd-reveal', 'tieu-kinh-malunkya', isNew);
        renderUI();
      });
    }
    renderUI();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        bodyOrb.position.y = 1.7 + Math.sin(elapsed * 2) * 0.08;
        if (pulled) {
          poisonArrow.position.x -= dt * 5.5;
          poisonArrow.visible = poisonArrow.position.x > -9;
        } else {
          poisonArrow.position.y = bodyOrb.position.y;
        }
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     30. DẬP LỬA SÁU CĂN — Kinh Lửa Cháy (SN 35.28)
     ========================================================================= */
  function mountKinhLuaChay(hudEl) {
    var senses = [
      { id: 'eye', name: '1. Mắt ↔ Hình sắc', desc: 'Mắt bốc cháy khi nhìn thứ đẹp sinh tham đắm, nhìn thứ xấu sinh khó chịu.' },
      { id: 'ear', name: '2. Tai ↔ Âm thanh', desc: 'Tai bốc cháy khi nghe lời khen sinh kiêu mạn, nghe lời chê sinh giận dữ.' },
      { id: 'nose', name: '3. Mũi ↔ Hương mùi', desc: 'Mũi bốc cháy khi chạy theo mùi thơm dễ chịu, ghét bỏ mùi khó ngửi.' },
      { id: 'tongue', name: '4. Lưỡi ↔ Vị nếm', desc: 'Lưỡi bốc cháy khi tham đắm vị ngon, bực tức khi bữa ăn không vừa ý.' },
      { id: 'body', name: '5. Thân ↔ Xúc chạm', desc: 'Thân bốc cháy khi tìm cảm giác êm ái, bồn chồn khi gặp nóng lạnh mệt mỏi.' },
      { id: 'mind', name: '6. Ý ↔ Pháp trần', desc: 'Ý bốc cháy dữ dội nhất vì liên tục đốt lên ký ức cũ, lo âu và phán xét!' }
    ];
    var cooled = {};
    var coolCount = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">30. Dập Lửa Sáu Căn (SN 35.28)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Bài pháp thứ ba giúp 1.000 vị đạo sĩ thờ lửa giác ngộ: <em>"Tất cả đang bốc cháy vì lửa Tham – Sân – Si!"</em> Hãy quán chiếu làm mát trọn 6 trụ Lục Căn:</p>' +
        '<div id="lc-btns" style="display:flex;flex-direction:column;gap:6px"></div>' +
        '<div id="lc-fb" class="slider-box" style="font-size:0.82rem;color:var(--ink-muted)">Đã làm mát: 0/6 căn</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="lc-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 11.5, target: [0, 1.5, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var pillarMap = {};
    senses.forEach(function (s, i) {
      var a = (i / 6) * Math.PI * 2;
      var grp = new THREE.Group();
      grp.position.set(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4);

      var pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.46, 2.2, 16),
        new THREE.MeshStandardMaterial({ color: 0x8E5648, roughness: 0.7 })
      );
      pillar.position.y = 1.1;
      var flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 1.2, 10),
        new THREE.MeshStandardMaterial({ color: 0xFF5A24, emissive: 0xFF3300, emissiveIntensity: 0.9, roughness: 0.2 })
      );
      flame.position.y = 2.65;
      grp.add(pillar, flame);
      scene.add(grp);
      pillarMap[s.id] = { pillar: pillar, flame: flame };
    });

    var centerPond = ns.Three.createLotusMesh(1.1, 0x5EC0E6);
    centerPond.position.y = 0.2;
    scene.add(centerPond);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#7AD8FF');
    scene.add(fireflies);

    function renderBtns() {
      var wrap = document.getElementById('lc-btns');
      wrap.innerHTML = senses.map(function (s) {
        var ok = !!cooled[s.id];
        return '<button class="btn ' + (ok ? 'btn-sage' : 'btn-secondary') + '" data-sense="' + s.id + '" style="padding:7px 11px;font-size:0.8rem">' +
          (ok ? '💧 ' : '🔥 ') + s.name + '</button>';
      }).join('');

      wrap.querySelectorAll('[data-sense]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-sense');
          var s = senses.find(function (x) { return x.id === id; });
          if (!cooled[id]) {
            cooled[id] = true;
            coolCount++;
            ns.Audio.drop();
            var obj = pillarMap[id];
            obj.pillar.material.color.setHex(0x52B4C2);
            obj.flame.material.color.setHex(0x76E0F5);
            obj.flame.material.emissive.setHex(0x1E88A8);
            obj.flame.scale.set(0.6, 0.4, 0.6);
          }
          document.getElementById('lc-fb').innerHTML = '<strong style="color:var(--sage)">💧 Thanh lương (' + coolCount + '/6):</strong> ' + s.desc;
          renderBtns();
          if (coolCount === 6) {
            ns.Audio.bell(288, 4.0);
            var isNew = ns.State.unlockCard('kinh-lua-chay-sn35');
            renderCardReveal('lc-reveal', 'kinh-lua-chay-sn35', isNew);
          }
        });
      });
    }
    renderBtns();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        senses.forEach(function (s, i) {
          var fl = pillarMap[s.id].flame;
          if (!cooled[s.id]) {
            fl.scale.y = 1 + Math.sin(elapsed * 12 + i) * 0.22;
          }
        });
        centerPond.rotation.y = elapsed * 0.25;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     31. TRỤ CỘT ĐÁ TAM BẢO — Kinh Châu Báu (Ratana Sutta — Snp 2.1)
     ========================================================================= */
  function mountKinhChauBau(hudEl) {
    var jewels = [
      { title: '1. Phật Bảo — Ánh Sáng Giác Ngộ', desc: 'Không châu báu nào trên trời dưới đất sánh bằng Đức Như Lai — bậc đã vượt qua mọi khổ đau và chỉ đường giải thoát.', color: 0xF5C84C },
      { title: '2. Pháp Bảo — Con Đường Ly Tham An Tịnh', desc: 'Chánh pháp diệt trừ phiền não, mang lại định tĩnh và bình an chân thật ngay trong hiện tại.', color: 0x52B8D4 },
      { title: '3. Tăng Bảo — Trụ Cột Đá Indakhīla Bất Động', desc: 'Người thấu suốt Tứ Diệu Đế vững chãi như trụ cột đá cắm sâu xuống lòng đất — gió bão bốn phương thổi không hề lay chuyển!', color: 0x62C99A }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">31. Trụ Cột Đá Tam Bảo (Ratana)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Thành Tỳ-xá-ly chìm trong u ám dịch bệnh. Tôn giả A-nan tụng <strong>Kinh Châu Báu</strong> gọi dậy năng lượng Tam Bảo và sự vững chãi như <strong>Trụ Cột Đá (Indakhīla)</strong>:</p>' +
        '<div id="cb-box" class="slider-box"></div>' +
        '<div id="cb-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã thắp sáng: 0/3 Châu Báu</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="cb-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 11.2, target: [0, 2.0, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    // Central Indakhila Stone Pillar deeply rooted in earth
    var pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.85, 4.4, 8),
      new THREE.MeshStandardMaterial({ color: 0x8E8A84, map: ns.Three.getStoneTexture(), roughness: 0.65, metalness: 0.15 })
    );
    pillar.position.y = 1.9;
    scene.add(pillar);

    var jewelMeshes = [];
    for (var i = 0; i < 3; i++) {
      var a = (i / 3) * Math.PI * 2;
      var jm = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.55, 1),
        new THREE.MeshStandardMaterial({ color: 0x6E6A66, roughness: 0.5 })
      );
      jm.position.set(Math.cos(a) * 2.6, 2.4, Math.sin(a) * 2.6);
      scene.add(jm);
      jewelMeshes.push(jm);
    }

    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A3');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('cb-box');
      document.getElementById('cb-prog').textContent = 'Đã thắp sáng: ' + step + '/3 Châu Báu';
      if (step >= jewels.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-chau-bau-ratana');
        renderCardReveal('cb-reveal', 'kinh-chau-bau-ratana', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">💎 Tam Bảo tỏa sáng — Trụ Cột Đá vững chãi!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Lời nguyện bình an lớn nhất đến từ sự trong sáng, trí tuệ và vững vàng trước mọi cơn gió đời.</p>' +
          '<button class="btn btn-secondary" id="btn-cb-retry">Thắp lại từ đầu</button>';
        document.getElementById('btn-cb-retry').addEventListener('click', function () { mountKinhChauBau(hudEl); });
        return;
      }
      var cur = jewels[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.84rem;margin-bottom:12px;line-height:1.45">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-cb-light" style="width:100%">💎 Thắp sáng Châu Báu này</button>';

      document.getElementById('btn-cb-light').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 40, 2.5);
        var jm = jewelMeshes[step];
        jm.material.color.setHex(cur.color);
        jm.material.emissive.setHex(cur.color);
        jm.material.emissiveIntensity = 0.65;
        jm.scale.setScalar(1.3);
        pillar.material.color.lerp(new THREE.Color(0xF0DFC2), 0.35);
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        jewelMeshes.forEach(function (jm, i) {
          jm.rotation.y += dt * 0.9;
          jm.position.y = 2.4 + Math.sin(elapsed * 2 + i * 2) * 0.16;
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     32. ĐÓNG 12 CỬA SUY ĐỒI — Kinh Bại Vong (Parābhava Sutta — Snp 1.6)
     ========================================================================= */
  function mountKinhBaiVong12(hudEl) {
    var doors = [
      { name: 'Cửa 1–2: Ghét điều thiện & kết thân bạn xấu', fix: 'Yêu mến Chánh pháp, chọn bạn chân thành nâng đỡ nhau tiến bộ.' },
      { name: 'Cửa 3–4: Mê ngủ, nóng nảy & bỏ mặc cha mẹ già', fix: 'Siêng năng tỉnh thức, hòa ái và hiếu dưỡng song thân khi còn có thể.' },
      { name: 'Cửa 5–6: Dối trá lừa lọc & giàu sang nhưng ích kỷ', fix: 'Giữ chữ tín, biết sẻ chia phước báu với cộng đồng.' },
      { name: 'Cửa 7–8: Kiêu mạn khinh người & nghiện rượu cờ bạc', fix: 'Sống khiêm hạ, giữ đầu óc tỉnh táo và tài chính lành mạnh.' },
      { name: 'Cửa 9–12: Tham dục bất trung, phung phí & chạy theo quyền lực mù quáng', fix: 'Thủy chung, biết đủ, quản trị đời mình bằng đạo đức và trí tuệ.' }
    ];
    var closed = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">32. Đóng 12 Cửa Suy Đồi (Snp 1.6)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Cặp bài trùng với Kinh Hạnh Phúc: <strong>Kinh Bại Vong</strong> chỉ rõ 12 cửa rò rỉ làm suy sụp sự nghiệp và bình an. Hãy đóng từng cửa suy đồi:</p>' +
        '<div id="bv-box" class="slider-box"></div>' +
        '<div id="bv-fb" style="font-size:0.82rem;color:var(--ink-muted)">Đã đóng: 0/5 nhóm cửa (12 nguyên nhân)</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="bv-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.08, radius: 11.5, target: [0, 1.6, 0], autoRotate: true, autoRotateSpeed: 0.09 });

    var house = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3.0, 2.2, 5),
      new THREE.MeshStandardMaterial({ color: 0xD9CBB8, roughness: 0.78 })
    );
    house.position.y = 1.1;
    scene.add(house);

    var roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.4, 1.6, 5),
      new THREE.MeshStandardMaterial({ color: 0xB85D3B, roughness: 0.65 })
    );
    roof.position.y = 2.95;
    scene.add(roof);

    var doorMeshes = [];
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * Math.PI * 2 + Math.PI / 5;
      var dm = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 1.45, 0.18),
        new THREE.MeshStandardMaterial({ color: 0xC94440, emissive: 0x6E1815, emissiveIntensity: 0.45 })
      );
      dm.position.set(Math.cos(a) * 2.55, 0.85, Math.sin(a) * 2.55);
      dm.lookAt(0, 0.85, 0);
      scene.add(dm);
      doorMeshes.push(dm);
    }

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('bv-box');
      if (closed >= doors.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-bai-vong-parabhava');
        renderCardReveal('bv-reveal', 'kinh-bai-vong-parabhava', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🏡 Ngôi nhà cuộc đời đã được bảo vệ vững vàng!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Thấy rõ 12 cửa bại vong để tránh xa — bậc trí tự nhiên bước lên con đường hưng thịnh bình an.</p>' +
          '<button class="btn btn-secondary" id="btn-bv-retry">Chẩn đoán lại</button>';
        document.getElementById('btn-bv-retry').addEventListener('click', function () { mountKinhBaiVong12(hudEl); });
        return;
      }
      var cur = doors[closed];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--danger);margin-bottom:4px">' + cur.name + '</div>' +
        '<p style="font-size:0.83rem;margin-bottom:12px">Cách chuyển hóa: <strong>' + cur.fix + '</strong></p>' +
        '<button class="btn btn-sage" id="btn-bv-close" style="width:100%">🚪 Đóng cửa suy đồi này (' + (closed + 1) + '/5)</button>';

      document.getElementById('btn-bv-close').addEventListener('click', function () {
        ns.Audio.chime();
        doorMeshes[closed].material.color.setHex(0x62C99A);
        doorMeshes[closed].material.emissive.setHex(0x1E7A4B);
        closed++;
        document.getElementById('bv-fb').innerHTML = '<strong style="color:var(--sage)">✓ Đã bảo vệ:</strong> ' + closed + '/5 nhóm cửa (12 nguyên nhân).';
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['tieu-nghiep-phan-biet'] = { mount: mountTieuNghiepPhanBiet };
  ns.Scenes['dai-duyen-danh-sac'] = { mount: mountDaiDuyenDN15 };
  ns.Scenes['bay-phep-lau-hoac'] = { mount: mountBayPhepLauHoac };
  ns.Scenes['mui-ten-doc-malunkya'] = { mount: mountMuiTenDocMN63 };
  ns.Scenes['kinh-lua-chay'] = { mount: mountKinhLuaChay };
  ns.Scenes['kinh-chau-bau-ratana'] = { mount: mountKinhChauBau };
  ns.Scenes['kinh-bai-vong-12'] = { mount: mountKinhBaiVong12 };
})(window);
