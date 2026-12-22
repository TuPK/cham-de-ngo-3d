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
     18. LƯỚI TRÍ TUỆ PHẠM VÕNG — Kinh Phạm Võng (DN 1 — 62 Tà Kiến)
     ========================================================================= */
  function mountPhamVongDN1(hudEl) {
    var layers = [
      {
        name: 'Tầng 1: Phản ứng trước Khen & Chê',
        desc: 'Khi người khác chê bai hay ca tụng quá lời, nếu ta nổi giận hay tự đắc thì tâm lập tức mờ mịt, không thấy sự thật.',
        action: '🍃 Giữ tâm bình thản — không giận khi bị chê, không kiêu khi được khen',
        insight: 'Đức Phật dạy: chỉ khi không bị khen-chê làm dao động, ta mới đủ sáng suốt phân biệt đúng sai.'
      },
      {
        name: 'Tầng 2: Thường kiến (Chấp mọi thứ bất biến)',
        desc: '18 loại kiến chấp quá khứ cho rằng có một "linh hồn" hay danh vị trường tồn vĩnh viễn không bao giờ đổi thay.',
        action: '🕸️ Tháo lưới Thường kiến — thấy vạn pháp luôn vận động theo duyên',
        insight: 'Bám vào ảo tưởng "mãi mãi không đổi" chỉ sinh sợ hãi trước vô thường.'
      },
      {
        name: 'Tầng 3: Đoạn kiến (Chấp chết là hết sạch)',
        desc: 'Chủ nghĩa hư vô cho rằng làm thiện hay làm ác đều vô nghĩa, khiến con người sống buông thả vô trách nhiệm.',
        action: '🕸️ Tháo lưới Đoạn kiến — thấy nhân quả tiếp nối từng sát-na',
        insight: 'Vượt qua cả Thường kiến lẫn Đoạn kiến mới bước vào Trung Đạo.'
      },
      {
        name: 'Tầng 4: 62 Lưới Kiến Chấp suy diễn',
        desc: 'Mọi học thuyết đoán mò về quá khứ – tương lai đều xuất phát từ Xúc (tiếp xúc) sinh Thọ (cảm giác) rồi sinh Ái (chấp thủ).',
        action: '✨ Vượt thoát toàn bộ 62 lưới kiến chấp',
        insight: 'Thấy rõ nguồn gốc của mọi kiến chấp nằm ở Xúc và Thọ — tâm hoàn toàn tự do!'
      }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">18. Lưới Trí Tuệ Phạm Võng</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Quả cầu tâm đang bị 4 tầng lưới kiến chấp (tượng trưng 62 tà kiến trong Kinh Phạm Võng DN 1) giăng kín. Hãy lần lượt tháo gỡ từng tầng lưới:</p>' +
        '<div id="pv-box" class="slider-box"></div>' +
        '<div id="pv-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="pv-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.08, radius: 10.2, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.12 });

    var pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 3.1, 0.45, 40),
      new THREE.MeshStandardMaterial({ color: 0xD2C4B0, map: ns.Three.getStoneTexture(), roughness: 0.8 })
    );
    pedestal.position.y = -0.2;
    scene.add(pedestal);

    var corePearl = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 3),
      new THREE.MeshStandardMaterial({ color: 0xFFF3D4, emissive: 0xE6B84C, emissiveIntensity: 0.55, roughness: 0.15, metalness: 0.3 })
    );
    corePearl.position.y = 2.0;
    scene.add(corePearl);

    var coreGlow = ns.Three.createGlowSprite('#FFE496', 4.0, 0.45);
    coreGlow.position.y = 2.0;
    scene.add(coreGlow);

    var cages = [];
    var cageColors = [0xC95B48, 0xD48A3E, 0x8D6EA8, 0x5A7B9C];
    for (var i = 0; i < 4; i++) {
      var cage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.55 + i * 0.52, 1),
        new THREE.MeshBasicMaterial({ color: cageColors[i], wireframe: true, transparent: true, opacity: 0.78 })
      );
      cage.position.y = 2.0;
      scene.add(cage);
      cages.push({ mesh: cage, dissolving: false, scale: 1 });
    }

    var particles = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(particles);

    function renderStep() {
      var box = document.getElementById('pv-box');
      if (step >= layers.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-pham-vong-dn1');
        renderCardReveal('pv-reveal', 'kinh-pham-vong-dn1', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Toàn bộ 62 lưới kiến chấp đã tan biến!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Khi không bị khen-chê hay suy diễn cực đoan trói buộc, trí tuệ sáng trong tự nhiên hiển lộ.</p>' +
          '<button class="btn btn-secondary" id="btn-pv-retry">Trải nghiệm lại</button>';
        document.getElementById('btn-pv-retry').addEventListener('click', function () { mountPhamVongDN1(hudEl); });
        return;
      }
      var cur = layers[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + ' (' + (step + 1) + '/4)</div>' +
        '<p style="font-size:0.84rem;margin-bottom:12px;line-height:1.45">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-pv-dissolve" style="width:100%">' + cur.action + '</button>';

      document.getElementById('btn-pv-dissolve').addEventListener('click', function () {
        ns.Audio.chime();
        cages[3 - step].dissolving = true;
        document.getElementById('pv-fb').innerHTML = '<strong style="color:var(--sage)">✓ Đã gỡ:</strong> ' + cur.insight;
        coreGlow.material.opacity = 0.45 + (step + 1) * 0.14;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        corePearl.rotation.y += dt * 0.45;
        corePearl.position.y = 2.0 + Math.sin(elapsed * 2) * 0.08;
        cages.forEach(function (c, idx) {
          c.mesh.rotation.y += dt * (idx % 2 === 0 ? 0.35 : -0.28);
          c.mesh.rotation.x += dt * 0.18;
          if (c.dissolving && c.mesh.visible) {
            c.scale += dt * 2.2;
            c.mesh.scale.setScalar(c.scale);
            c.mesh.material.opacity -= dt * 1.4;
            if (c.mesh.material.opacity <= 0) c.mesh.visible = false;
          }
        });
        ns.Three.animateAmbientParticles(particles, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     19. BẬC THANG SA-MÔN QUẢ — Kinh Sa-môn Quả (DN 2)
     ========================================================================= */
  function mountSaMonQuaDN2(hudEl) {
    var stages = [
      { title: 'Bậc 1: Giới Hạnh Thanh Tịnh', desc: 'Không sát sinh, không trộm cắp, nói lời chân thật hòa ái — nền tảng khiến tâm không còn sợ hãi bất an.', color: 0x6BB58E },
      { title: 'Bậc 2: Hộ Trì Lục Căn & Tri Túc', desc: 'Biết đủ như cánh chim mang theo đôi cánh bay khắp trời, không để mắt tai cuốn theo tham ưu.', color: 0x5EA6B8 },
      { title: 'Bậc 3: Đoạn Trừ Năm Triền Cái', desc: 'Như người trả hết nợ, khỏi bệnh nặng, ra khỏi ngục tù — buông Tham dục, Sân hận, Hôn trầm, Trạo cử, Hoài nghi.', color: 0xD9A44E },
      { title: 'Bậc 4: Chứng Tứ Thiền Hỷ Lạc', desc: 'Niềm an lạc trong sáng thấm nhuần khắp thân tâm, không cần lệ thuộc vào bất kỳ dục lạc bên ngoài nào.', color: 0x8F7CE2 },
      { title: 'Bậc 5: Tam Minh & Giải Thoát Hiện Tại', desc: 'Vua A-xà-thế thốt lên: "Quả báo tu hành thật thiết thực ngay trong đời này!" — trăng rằm trí tuệ viên mãn.', color: 0xF2CE68 }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">19. Bậc Thang Sa-môn Quả</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Đêm trăng rằm tại vườn xoài Jīvaka, Vua A-xà-thế hỏi Đức Phật: <em>"Tu hành có quả báo thiết thực nào ngay trong đời hiện tại không?"</em> Hãy cùng bước lên 5 bậc thang chuyển hóa:</p>' +
        '<div id="smq-box" class="slider-box"></div>' +
        '<div id="smq-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã thắp sáng: 0/5 bậc quả báo</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="smq-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.6, phi: 1.05, radius: 13.5, target: [0, 2.2, 0] });

    // Full Moon above the Mango Grove
    var moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xFFF4D2 })
    );
    moon.position.set(0, 6.8, -5.5);
    scene.add(moon);
    var moonGlow = ns.Three.createGlowSprite('#FFE8A3', 6.5, 0.72);
    moonGlow.position.copy(moon.position);
    scene.add(moonGlow);

    // 5 Ascending Glowing Lotus Steps
    var stepMeshes = [];
    var lamps = [];
    for (var i = 0; i < 5; i++) {
      var stMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(2.2 - i * 0.18, 2.4 - i * 0.18, 0.45, 36),
        new THREE.MeshStandardMaterial({ color: 0x6F6B66, roughness: 0.72, metalness: 0.15 })
      );
      stMesh.position.set(0, i * 0.85, (2 - i) * 1.15);
      scene.add(stMesh);
      stepMeshes.push(stMesh);

      var lamp = ns.Three.createLotusMesh(0.55, stages[i].color);
      lamp.position.set(0, i * 0.85 + 0.25, (2 - i) * 1.15);
      lamp.visible = false;
      scene.add(lamp);
      lamps.push(lamp);
    }

    var pilgrim = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 2),
      new THREE.MeshStandardMaterial({ color: 0xFFE39E, emissive: 0xD9982E, emissiveIntensity: 0.75 })
    );
    pilgrim.position.set(0, 0.65, 3.5);
    scene.add(pilgrim);
    var targetPos = new THREE.Vector3(0, 0.65, 3.5);

    var fireflies = ns.Three.createAmbientParticles(90, 20, '#FFE8A6');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('smq-box');
      document.getElementById('smq-prog').textContent = 'Đã thắp sáng: ' + step + '/5 bậc quả báo';
      if (step >= stages.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-sa-mon-qua-dn2');
        renderCardReveal('smq-reveal', 'kinh-sa-mon-qua-dn2', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌕 Trọn vẹn bậc thang Sa-môn Quả!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Quả báo của đời sống tỉnh thức không phải đợi kiếp sau — nó là sự nhẹ nhõm, tự do và không sợ hãi ngay bây giờ.</p>' +
          '<button class="btn btn-secondary" id="btn-smq-retry">Đi lại từ đầu</button>';
        document.getElementById('btn-smq-retry').addEventListener('click', function () { mountSaMonQuaDN2(hudEl); });
        return;
      }
      var cur = stages[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.84rem;margin-bottom:12px;line-height:1.45">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-smq-step" style="width:100%">🪷 Bước lên bậc ' + (step + 1) + '</button>';

      document.getElementById('btn-smq-step').addEventListener('click', function () {
        ns.Audio.bell(256 + step * 32, 2.2);
        stepMeshes[step].material.color.setHex(cur.color);
        stepMeshes[step].material.emissive.setHex(cur.color);
        stepMeshes[step].material.emissiveIntensity = 0.25;
        lamps[step].visible = true;
        targetPos.set(0, step * 0.85 + 0.95, (2 - step) * 1.15);
        orbit.flyTo({ target: [0, 1.4 + step * 0.5, (2 - step) * 0.6], radius: 11.5 });
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        pilgrim.position.lerp(targetPos, Math.min(1, dt * 4.5));
        pilgrim.position.y += Math.sin(elapsed * 3) * 0.004;
        pilgrim.rotation.y += dt * 1.2;
        lamps.forEach(function (l, i) { if (l.visible) l.rotation.y += dt * (0.25 + i * 0.05); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     20. NHỊP THỞ 16 PHÉP — Kinh Quán Niệm Hơi Thở (MN 118)
     ========================================================================= */
  function mountQuanNiemHoiTho(hudEl) {
    var tetrads = [
      {
        name: 'Tứ Niệm 1: Quán Thân (Phép 1–4)',
        guide: 'Hít vào thở ra dài ngắn đều biết rõ — cảm nhận toàn thân và làm lắng dịu những căng thẳng trên vai.',
        color: 0x5EA88A,
        mantra: 'Hít vào, làm dịu thân hành • Thở ra, thả lỏng toàn thân'
      },
      {
        name: 'Tứ Niệm 2: Quán Thọ (Phép 5–8)',
        guide: 'Cảm nhận niềm vui nhẹ nhàng (Hỷ) và sự bình an sâu lắng (Lạc) có mặt ngay trong hơi thở bình thường.',
        color: 0x5BA8C4,
        mantra: 'Hít vào, cảm nhận hỷ lạc • Thở ra, mỉm cười với cảm thọ'
      },
      {
        name: 'Tứ Niệm 3: Quán Tâm (Phép 9–12)',
        guide: 'Nhận diện trạng thái tâm hiện tại — làm cho tâm tươi mát, định tĩnh và tháo gỡ những nút thắt lo âu.',
        color: 0x8F7CE2,
        mantra: 'Hít vào, biết rõ tâm mình • Thở ra, giải thoát tâm khỏi buộc ràng'
      },
      {
        name: 'Tứ Niệm 4: Quán Pháp (Phép 13–16)',
        guide: 'Quán tính vô thường, ly tham và buông xả — mỗi hơi thở ra là một lần mỉm cười trao trả mọi gánh nặng.',
        color: 0xE6B84C,
        mantra: 'Hít vào, thấy tính vô thường • Thở ra, nhẹ nhàng buông xả'
      }
    ];
    var curIdx = 0;
    var holding = false;
    var breathScale = 1.0;
    var cycleProgress = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">20. Nhịp Thở 16 Phép (MN 118)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Trải nghiệm trọn 4 Tứ Niệm (16 phép Quán Niệm Hơi Thở) bằng cách <strong>nhấn giữ để Hít vào</strong> cho quả cầu nở sáng, rồi thả ra thở êm:</p>' +
        '<div id="ana-box" class="slider-box"></div>' +
        '<div class="slider-box">' +
          '<label><span>Độ sâu hơi thở hiện tại</span><span id="ana-pct">0%</span></label>' +
          '<div class="meter-bar"><div class="meter-fill" id="ana-bar" style="width:0%;background:var(--sage)"></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="ana-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.12, radius: 9.8, target: [0, 1.8, 0] });

    // Bamboo grove pillars around meditation circle
    var bambooMat = new THREE.MeshStandardMaterial({ color: 0x4E825E, roughness: 0.55 });
    for (var b = 0; b < 10; b++) {
      var ba = (b / 10) * Math.PI * 2;
      var stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 7.5, 10), bambooMat);
      stalk.position.set(Math.cos(ba) * 5.2, 3.2, Math.sin(ba) * 5.2);
      scene.add(stalk);
    }

    var breathOrb = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 36, 36),
      new THREE.MeshStandardMaterial({ color: 0x5EA88A, emissive: 0x266B52, emissiveIntensity: 0.45, roughness: 0.15, transparent: true, opacity: 0.88 })
    );
    breathOrb.position.y = 2.0;
    scene.add(breathOrb);

    var haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.05, 14, 56),
      new THREE.MeshBasicMaterial({ color: 0xFFF3D4, transparent: true, opacity: 0.72 })
    );
    haloRing.position.y = 2.0;
    scene.add(haloRing);

    var orbGlow = ns.Three.createGlowSprite('#8AE0B8', 4.6, 0.55);
    orbGlow.position.y = 2.0;
    scene.add(orbGlow);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#B8F2D8');
    scene.add(fireflies);

    function onUp() { holding = false; }
    window.addEventListener('pointerup', onUp);

    function renderTetrad() {
      var box = document.getElementById('ana-box');
      if (curIdx >= tetrads.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-quan-niem-hoi-tho-mn118');
        renderCardReveal('ana-reveal', 'kinh-quan-niem-hoi-tho-mn118', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🌿 Viên mãn 4 Tứ Niệm (16 Phép Thở)!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Chỉ một hơi thở có chánh niệm cũng đủ đưa thân và tâm về lại ngôi nhà hiện tại.</p>' +
          '<button class="btn btn-secondary" id="btn-ana-retry">Thực hành thêm 4 nhịp</button>';
        document.getElementById('btn-ana-retry').addEventListener('click', function () { mountQuanNiemHoiTho(hudEl); });
        return;
      }
      var cur = tetrads[curIdx];
      breathOrb.material.color.setHex(cur.color);
      breathOrb.material.emissive.setHex(cur.color);
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + ' (' + (curIdx + 1) + '/4)</div>' +
        '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:8px">' + cur.guide + '</p>' +
        '<div style="font-family:var(--font-serif);font-size:0.95rem;margin-bottom:12px;color:var(--ink)">“' + cur.mantra + '”</div>' +
        '<button class="btn btn-sage" id="btn-ana-hold" style="width:100%">🌬️ Nhấn giữ để Hít vào trọn vẹn...</button>';

      var btn = document.getElementById('btn-ana-hold');
      btn.addEventListener('pointerdown', function (e) { e.preventDefault(); holding = true; ns.Audio.drop(); });
      btn.addEventListener('pointerleave', function () { holding = false; });
    }
    renderTetrad();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        if (curIdx < tetrads.length) {
          if (holding) {
            cycleProgress = Math.min(1, cycleProgress + dt * 0.42);
            if (cycleProgress >= 1) {
              holding = false;
              ns.Audio.bell(260 + curIdx * 34, 2.8);
              curIdx++;
              cycleProgress = 0;
              renderTetrad();
            }
          } else {
            cycleProgress = Math.max(0, cycleProgress - dt * 0.28);
          }
          var pct = Math.round(cycleProgress * 100);
          var bar = document.getElementById('ana-bar');
          var lbl = document.getElementById('ana-pct');
          if (bar) bar.style.width = pct + '%';
          if (lbl) lbl.textContent = pct + '%';
        }
        var targetS = 0.92 + cycleProgress * 0.65 + Math.sin(elapsed * 1.6) * 0.04;
        breathScale += (targetS - breathScale) * Math.min(1, dt * 6);
        breathOrb.scale.setScalar(breathScale);
        haloRing.scale.setScalar(breathScale * 1.08);
        haloRing.rotation.x = elapsed * 0.4;
        haloRing.rotation.y = elapsed * 0.55;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      },
      cleanup: function () { window.removeEventListener('pointerup', onUp); }
    });
  }

  /* =========================================================================
     21. 12 MẮT XÍCH DUYÊN KHỞI — Kinh Duyên Khởi (SN 12.2)
     ========================================================================= */
  function mountDuyenKhoi12(hudEl) {
    var links12 = [
      '1. Vô minh', '2. Hành', '3. Thức', '4. Danh Sắc',
      '5. Lục Nhập', '6. Xúc', '7. Thọ (Cảm giác)', '8. Ái (Khao khát)',
      '9. Thủ (Bám chấp)', '10. Hữu', '11. Sanh', '12. Lão Tử & Sầu Bi'
    ];
    var cutDone = false;
    var inspected = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">21. 12 Mắt Xích Duyên Khởi</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Vòng xoay 12 Nhân Duyên (Lưu chuyển) đang cuốn con người vào khổ đau. Bí mật giải thoát nằm đúng tại điểm chuyển tiếp <strong>Thọ (7) → Ái (8)</strong>:</p>' +
        '<div id="dk-box" class="slider-box"></div>' +
        '<div id="dk-status" style="font-size:0.82rem;color:var(--ink-muted)">Trạng thái vòng quay: <strong>Đang xoay Lưu Chuyển (Khổ tập)</strong></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="dk-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 0.96, radius: 13.5, target: [0, 1.4, 0] });

    var wheelGroup = new THREE.Group();
    wheelGroup.position.y = 1.6;
    scene.add(wheelGroup);

    var ringTrack = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.06, 12, 72),
      new THREE.MeshBasicMaterial({ color: 0xD96B43, transparent: true, opacity: 0.65 })
    );
    ringTrack.rotation.x = Math.PI / 2;
    wheelGroup.add(ringTrack);

    var nodeMeshes = [];
    for (var i = 0; i < 12; i++) {
      var ang = (i / 12) * Math.PI * 2;
      var isKey = (i === 6 || i === 7);
      var m = new THREE.Mesh(
        new THREE.OctahedronGeometry(isKey ? 0.52 : 0.36, 1),
        new THREE.MeshStandardMaterial({
          color: isKey ? 0xF5C84C : 0xC9624A,
          emissive: isKey ? 0xB87E14 : 0x4A1812,
          emissiveIntensity: isKey ? 0.65 : 0.25,
          roughness: 0.2
        })
      );
      m.position.set(Math.cos(ang) * 4.2, 0, Math.sin(ang) * 4.2);
      wheelGroup.add(m);
      nodeMeshes.push(m);
    }

    var centerLotus = ns.Three.createLotusMesh(1.0, 0x76B59C);
    centerLotus.position.y = 1.4;
    scene.add(centerLotus);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderUI() {
      var box = document.getElementById('dk-box');
      if (cutDone) {
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Đã cắt mắt xích Thọ → Ái bằng Chánh Niệm!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Cảm giác dễ chịu hay khó chịu (Thọ) vẫn đến, nhưng khi không chạy theo tham ái hay chống đối (Ái), cả chuỗi Thủ – Hữu – Khổ lập tức dừng lại!</p>' +
          '<button class="btn btn-secondary" id="btn-dk-retry">Quan sát lại</button>';
        document.getElementById('btn-dk-retry').addEventListener('click', function () { mountDuyenKhoi12(hudEl); });
        return;
      }
      box.innerHTML =
        '<div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px">' +
          '<strong>Bước 1:</strong> Quan sát chuỗi: <em>' + links12.slice(0, 6).join(' → ') + ' → </em><strong style="color:var(--accent)">Thọ → Ái</strong> → Thủ → Hữu → Sanh → Khổ.' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<button class="btn btn-secondary" id="btn-dk-try-bad">⚔️ Thử chặn ở Xúc (trốn tránh thế giới không thấy nghe)</button>' +
          '<button class="btn btn-sage" id="btn-dk-cut-right">🪷 Dùng Chánh Niệm cắt tại Thọ → Ái (Biết cảm giác, không dính mắc)</button>' +
        '</div>';

      document.getElementById('btn-dk-try-bad').addEventListener('click', function () {
        ns.Audio.wood();
        inspected++;
        document.getElementById('dk-status').innerHTML =
          '<strong style="color:var(--accent)">⚠ Không bền vững!</strong> Ta không thể bịt mắt bịt tai cả đời. Xúc và Thọ là tự nhiên — điểm chuyển hóa nằm ở <strong>Thọ → Ái</strong>!';
      });

      document.getElementById('btn-dk-cut-right').addEventListener('click', function () {
        cutDone = true;
        ns.Audio.bell(288, 4.0);
        ringTrack.material.color.setHex(0x62C99A);
        nodeMeshes.forEach(function (nm) {
          nm.material.color.setHex(0x76D4A8);
          nm.material.emissive.setHex(0x1E7A4B);
        });
        document.getElementById('dk-status').innerHTML =
          '<strong style="color:var(--sage)">✨ Hoàn Diệt môn khai mở!</strong> Cái này không có thì cái kia không có; Ái diệt thì Khổ diệt.';
        var isNew = ns.State.unlockCard('kinh-duyen-khoi-sn12');
        renderCardReveal('dk-reveal', 'kinh-duyen-khoi-sn12', isNew);
        renderUI();
      });
    }
    renderUI();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        wheelGroup.rotation.y += dt * (cutDone ? -0.35 : 0.65);
        centerLotus.rotation.y = elapsed * 0.3;
        nodeMeshes.forEach(function (m, i) { m.position.y = Math.sin(elapsed * 2.2 + i) * 0.14; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     22. LA BÀN SÁU PHƯƠNG — Kinh Giáo Thọ Thi-ca-la-việt (DN 31)
     ========================================================================= */
  function mountLeSauPhuong(hudEl) {
    var dirs = [
      { id: 'east', name: 'Phương Đông — Cha Mẹ', pos: [3.6, 0.5, 0], color: 0xE59A54, duty: 'Phụng dưỡng khi cha mẹ già yếu, làm tròn bổn phận gia đình, giữ gìn truyền thống tốt đẹp.' },
      { id: 'south', name: 'Phương Nam — Thầy Học', pos: [0, 0.5, 3.6], color: 0xD4A24C, duty: 'Kính trọng, siêng năng học hỏi, ghi nhớ và thực hành điều chân chính thầy trao truyền.' },
      { id: 'west', name: 'Phương Tây — Vợ Chồng', pos: [-3.6, 0.5, 0], color: 0xDF7A8E, duty: 'Tôn trọng, thủy chung, chia sẻ trách nhiệm gia đình và nâng đỡ nhau bình đẳng.' },
      { id: 'north', name: 'Phương Bắc — Bạn Bè', pos: [0, 0.5, -3.6], color: 0x5B9EA6, duty: 'Chân thành, không bỏ rơi lúc hoạn nạn, khuyên ngăn điều xấu và nâng đỡ nhau tiến bộ.' },
      { id: 'down', name: 'Phương Dưới — Đồng Nghiệp / Nhân Viên', pos: [0, -1.6, 0], color: 0x62A87C, duty: 'Giao việc đúng sức, trả công xứng đáng, chăm lo khi ốm đau và cho nghỉ ngơi hợp lý.' },
      { id: 'up', name: 'Phương Trên — Bậc Đạo Đức / Thiền Sư', pos: [0, 3.2, 0], color: 0x8F7CE2, duty: 'Mở lòng lắng nghe lời khuyên thiện lành, thực hành từ bi bằng thân – khẩu – ý.' }
    ];
    var lit = {};
    var litCount = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">22. La Bàn Sáu Phương (DN 31)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Chàng thanh niên Thi-ca-la-việt lạy 6 phương trời theo tập tục. Đức Phật dạy: <strong>6 phương thật sự chính là 6 mối quan hệ quanh ta!</strong> Hãy thắp sáng trọn 6 phương:</p>' +
        '<div id="lsp-btns" style="display:flex;flex-direction:column;gap:6px"></div>' +
        '<div id="lsp-detail" class="slider-box" style="font-size:0.82rem;color:var(--ink-muted)">Chọn từng phương để thắp sáng đạo đức cư sĩ (0/6).</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="lsp-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.55, phi: 1.05, radius: 11.8, target: [0, 0.8, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var compassBase = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.06, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xD9B058, metalness: 0.5, roughness: 0.3 })
    );
    compassBase.rotation.x = Math.PI / 2;
    compassBase.position.y = 0.5;
    scene.add(compassBase);

    var centerHeart = ns.Three.createLotusMesh(0.85, 0xF2C265);
    centerHeart.position.y = 0.45;
    scene.add(centerHeart);

    var orbMap = {};
    dirs.forEach(function (d) {
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 22, 22),
        new THREE.MeshStandardMaterial({ color: 0x7A7A7A, emissive: 0x222222, emissiveIntensity: 0.2, roughness: 0.3 })
      );
      orb.position.set(d.pos[0], d.pos[1], d.pos[2]);
      scene.add(orb);
      orbMap[d.id] = orb;

      var lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.5, 0),
        new THREE.Vector3(d.pos[0], d.pos[1], d.pos[2])
      ]);
      scene.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: d.color, transparent: true, opacity: 0.45 })));
    });

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderList() {
      var wrap = document.getElementById('lsp-btns');
      wrap.innerHTML = dirs.map(function (d) {
        var done = !!lit[d.id];
        return '<button class="btn ' + (done ? 'btn-sage' : 'btn-secondary') + '" data-dir="' + d.id + '" style="justify-content:space-between;padding:7px 11px;font-size:0.8rem">' +
          '<span>' + (done ? '✓ ' : '🧭 ') + d.name + '</span></button>';
      }).join('');

      wrap.querySelectorAll('[data-dir]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-dir');
          var d = dirs.find(function (x) { return x.id === id; });
          if (!d) return;
          if (!lit[id]) {
            lit[id] = true;
            litCount++;
            ns.Audio.chime();
            orbMap[id].material.color.setHex(d.color);
            orbMap[id].material.emissive.setHex(d.color);
            orbMap[id].material.emissiveIntensity = 0.65;
            orbMap[id].scale.setScalar(1.25);
          } else {
            ns.Audio.wood();
          }
          document.getElementById('lsp-detail').innerHTML =
            '<strong style="color:var(--accent)">' + d.name + ' (' + litCount + '/6):</strong> ' + d.duty;
          renderList();
          if (litCount === 6) {
            ns.Audio.bell(264, 4.0);
            var isNew = ns.State.unlockCard('giao-tho-thi-ca-la-viet');
            renderCardReveal('lsp-reveal', 'giao-tho-thi-ca-la-viet', isNew);
          }
        });
      });
    }
    renderList();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerHeart.rotation.y = elapsed * 0.25;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     23. THÁO RỜI NGŨ UẨN — Kinh Vô Ngã Tướng (SN 22.59)
     ========================================================================= */
  function mountVoNgaTuong(hudEl) {
    var skandhas = [
      { name: '1. Sắc Uẩn (Thân thể vật lý)', q: 'Bạn có thể ra lệnh cho thân thể: "Đừng bao giờ già, đừng bao giờ mệt hay đau ốm" không?', ans: 'Không! Sắc là vô thường, biến hoại — "Cái này không phải của tôi, không phải là tôi".', color: 0xD96B43 },
      { name: '2. Thọ Uẩn (Cảm giác vui – buồn)', q: 'Bạn có thể giữ mãi một cảm giác vui và cấm nỗi buồn ghé qua không?', ans: 'Không! Cảm thọ đến rồi đi theo duyên — không phải tự ngã bất biến.', color: 0xE2B254 },
      { name: '3. Tưởng Uẩn (Ký ức & nhận diện)', q: 'Ký ức và cách ta nhìn nhận sự việc có cố định mãi mãi hay đổi thay từng năm?', ans: 'Luôn đổi thay! Tưởng cũng vô thường, không phải "cái tôi" cứng nhắc.', color: 0x62A87C },
      { name: '4. Hành Uẩn (Thói quen & ý chí)', q: 'Những thói quen, suy nghĩ khởi lên trong đầu có hoàn toàn tuân lệnh ta 100% không?', ans: 'Không! Chúng vận hành theo duyên huân tập — nhận diện để chuyển hóa chứ không đồng hóa.', color: 0x4EA8DE },
      { name: '5. Thức Uẩn (Sự nhận biết giác quan)', q: 'Nhãn thức, nhĩ thức có tồn tại độc lập nếu không có mắt, tai và cảnh vật bên ngoài?', ans: 'Không! Thức nương duyên mà sinh — khi buông chấp 5 uẩn, gánh nặng "cái tôi" rơi xuống!', color: 0x8F7CE2 }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">23. Quán Ngũ Uẩn Vô Ngã (SN 22.59)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Bài pháp thứ hai của Đức Phật giúp cả 5 vị Tỳ-khưu đầu tiên giác ngộ: dùng công thức <em>Netaṃ mama</em> (Không phải của tôi — Không phải là tôi) để tháo 5 lớp chấp ngã:</p>' +
        '<div id="vn-box" class="slider-box"></div>' +
        '<div id="vn-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="vn-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.08, radius: 10.5, target: [0, 1.8, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var shells = [];
    skandhas.forEach(function (sk, i) {
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.0 + i * 0.45, 0.08, 16, 48),
        new THREE.MeshStandardMaterial({ color: sk.color, emissive: sk.color, emissiveIntensity: 0.35, roughness: 0.25 })
      );
      ring.position.y = 1.9;
      ring.rotation.x = i * 0.4;
      ring.rotation.y = i * 0.5;
      scene.add(ring);
      shells.push({ mesh: ring, opened: false });
    });

    var pureSpace = ns.Three.createGlowSprite('#FFF2CC', 3.4, 0.4);
    pureSpace.position.y = 1.9;
    scene.add(pureSpace);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('vn-box');
      if (step >= skandhas.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-vo-nga-tuong');
        renderCardReveal('vn-reveal', 'kinh-vo-nga-tuong', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">✨ Thấu suốt Ngũ Uẩn Vô Ngã!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Vô ngã không phải "tôi không tồn tại", mà là thấy rõ không có một "cái tôi" cố định nào để phải sợ hãi, bảo vệ hay tự ti.</p>' +
          '<button class="btn btn-secondary" id="btn-vn-retry">Quán chiếu lại</button>';
        document.getElementById('btn-vn-retry').addEventListener('click', function () { mountVoNgaTuong(hudEl); });
        return;
      }
      var cur = skandhas[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.name + ' (' + (step + 1) + '/5)</div>' +
        '<p style="font-family:var(--font-serif);font-size:0.98rem;margin-bottom:12px">' + cur.q + '</p>' +
        '<button class="btn btn-sage" id="btn-vn-release" style="width:100%">🍃 Quán: Không phải của tôi, không phải tự ngã</button>';

      document.getElementById('btn-vn-release').addEventListener('click', function () {
        ns.Audio.chime();
        shells[step].opened = true;
        document.getElementById('vn-fb').innerHTML = '<strong style="color:var(--sage)">✓ Tuệ quán:</strong> ' + cur.ans;
        pureSpace.material.opacity = 0.4 + (step + 1) * 0.12;
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        shells.forEach(function (s, i) {
          s.mesh.rotation.x += dt * (0.3 + i * 0.08);
          s.mesh.rotation.y += dt * (0.4 - i * 0.05);
          if (s.opened) {
            s.mesh.scale.lerp(new THREE.Vector3(2.4, 2.4, 2.4), dt * 2.5);
            s.mesh.material.transparent = true;
            s.mesh.material.opacity = Math.max(0.12, (s.mesh.material.opacity || 1) - dt * 0.9);
          }
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     24. THÁP 38 ĐIỀM LÀNH — Kinh Hạnh Phúc / Điềm Lành (Khp 5)
     ========================================================================= */
  function mountKinhHanhPhuc38(hudEl) {
    var tiers = [
      { title: 'Tầng 1: Môi Trường & Bạn Lành (Pháp 1–6)', desc: 'Không gần kẻ xấu, thân cận bậc trí, kính trọng người đáng kính, sống nơi thuận duyên.', color: 0x62A87C },
      { title: 'Tầng 2: Học Hỏi & Kỷ Luật (Pháp 7–10)', desc: 'Học rộng, thạo nghề lương thiện, có kỷ luật vững vàng và nói lời chân thật hòa ái.', color: 0x5B9EA6 },
      { title: 'Tầng 3: Hiếu Thảo & Trách Nhiệm (Pháp 11–18)', desc: 'Phụng dưỡng cha mẹ, chăm lo gia đình, nghề nghiệp trong sạch, bố thí và giúp đỡ bà con.', color: 0xE2A84B },
      { title: 'Tầng 4: Khiêm Cung & Biết Đủ (Pháp 19–28)', desc: 'Sống khiêm tốn, biết ơn, biết đủ, nhẫn nhục, lắng nghe Chánh pháp đúng thời.', color: 0xDF7A8E },
      { title: 'Tầng 5: Tâm Bất Động Giữa Bát Phong (Pháp 29–38)', desc: 'Chạm xúc việc đời (được–mất, khen–chê, vui–khổ) mà tâm không dao động, không sầu, vô nhiễm, an ổn!', color: 0xF5D26B }
    ];
    var built = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">24. Tháp 38 Điềm Lành (Khp 5)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Thay vì tìm "điềm lành" từ bói toán hay vật phẩm bên ngoài, Đức Phật dạy <strong>38 pháp hạnh phúc</strong> tự tay ta xây dựng. Hãy dựng đủ 5 tầng tháp ánh sáng:</p>' +
        '<div id="hp-box" class="slider-box"></div>' +
        '<div id="hp-prog" style="font-size:0.8rem;color:var(--ink-muted)">Đã xây: 0/5 tầng hạnh phúc</div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="hp-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.08, radius: 11.2, target: [0, 2.2, 0], autoRotate: true, autoRotateSpeed: 0.1 });

    var baseStone = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3.2, 0.4, 32),
      new THREE.MeshStandardMaterial({ color: 0xD6C7B2, map: ns.Three.getStoneTexture(), roughness: 0.8 })
    );
    baseStone.position.y = -0.2;
    scene.add(baseStone);

    var tierMeshes = [];
    tiers.forEach(function (t, i) {
      var grp = new THREE.Group();
      var r = 2.1 - i * 0.3;
      var body = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.88, r, 0.72, 8),
        new THREE.MeshStandardMaterial({ color: t.color, emissive: t.color, emissiveIntensity: 0.25, roughness: 0.3, metalness: 0.2 })
      );
      var rim = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.96, 0.05, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0xFFE39E, metalness: 0.6, roughness: 0.25 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.36;
      grp.add(body, rim);
      grp.position.y = 0.36 + i * 0.82;
      grp.visible = false;
      grp.scale.set(0.01, 0.01, 0.01);
      scene.add(grp);
      tierMeshes.push(grp);
    });

    var crownLotus = ns.Three.createLotusMesh(0.75, 0xFFE28A);
    crownLotus.position.y = 4.6;
    crownLotus.visible = false;
    scene.add(crownLotus);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('hp-box');
      document.getElementById('hp-prog').textContent = 'Đã xây: ' + built + '/5 tầng hạnh phúc';
      if (built >= tiers.length) {
        crownLotus.visible = true;
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-hanh-phuc-mangala');
        renderCardReveal('hp-reveal', 'kinh-hanh-phuc-mangala', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🏯 Tháp 38 Điềm Lành đã hoàn thiện!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Điềm lành tối thượng không nằm ở ngày giờ tốt xấu — mà ở nếp sống tử tế và tâm vững chãi trước mọi thăng trầm.</p>' +
          '<button class="btn btn-secondary" id="btn-hp-retry">Xây lại từ đầu</button>';
        document.getElementById('btn-hp-retry').addEventListener('click', function () { mountKinhHanhPhuc38(hudEl); });
        return;
      }
      var cur = tiers[built];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">' + cur.title + '</div>' +
        '<p style="font-size:0.84rem;margin-bottom:12px;line-height:1.45">' + cur.desc + '</p>' +
        '<button class="btn btn-primary" id="btn-hp-build" style="width:100%">✨ Đặt tầng hạnh phúc ' + (built + 1) + '</button>';

      document.getElementById('btn-hp-build').addEventListener('click', function () {
        ns.Audio.bell(240 + built * 36, 2.2);
        tierMeshes[built].visible = true;
        built++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        tierMeshes.forEach(function (g) {
          if (g.visible) g.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 6));
        });
        if (crownLotus.visible) {
          crownLotus.rotation.y = elapsed * 0.35;
          crownLotus.position.y = 4.6 + Math.sin(elapsed * 2) * 0.06;
        }
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  /* =========================================================================
     25. NGỌN ĐÈN HIỆN TẠI — Kinh Nhất Dạ Hiền Giả (MN 131)
     ========================================================================= */
  function mountNhatDaHienGia(hudEl) {
    var pulls = [
      { side: 'Quá khứ', text: '“Giá như năm ngoái mình đừng nói câu đó, đừng bỏ lỡ cơ hội đó...”', fix: 'Quá khứ đã đi qua — quay về hơi thở ngay giây phút này!' },
      { side: 'Tương lai', text: '“Lỡ tháng sau dự án thất bại, lỡ mọi chuyện không như ý thì sao?”', fix: 'Tương lai chưa tới — chỉ có hành động tỉnh thức hôm nay tạo nên ngày mai!' },
      { side: 'Quá khứ', text: '“Sao hồi xưa họ lại đối xử bất công với mình như vậy chứ?”', fix: 'Ôm nỗi đau cũ không đổi được quá khứ — buông xuống để lòng nhẹ ngay bây giờ.' },
      { side: 'Hiện tại', text: '“Ngay lúc này, mình đang có mặt trọn vẹn, vững chãi và không bị cuốn trôi.”', fix: 'An trú trọn vẹn trong pháp hiện tại — đó là một đêm đáng sống của bậc Hiền Giả!' }
    ];
    var step = 0;

    hudEl.innerHTML = makeTopRow() +
      '<div class="side-panel glass-card hud-interactive">' +
        '<h3 style="font-family:var(--font-serif);font-size:1.22rem">25. Ngọn Đèn Hiện Tại (MN 131)</h3>' +
        '<p style="font-size:0.83rem;color:var(--ink-muted)">Hai luồng sương <strong>Quá khứ</strong> (sau lưng) và <strong>Tương lai</strong> (phía trước) đang kéo tâm trí bạn đi lạc. Hãy gom ánh sáng về đúng điểm <strong>Hiện Tại</strong>:</p>' +
        '<div id="nd-box" class="slider-box"></div>' +
        '<div id="nd-fb" style="font-size:0.82rem;color:var(--ink-muted)"></div>' +
      '</div>' +
      '<div class="bottom-bar"><div id="nd-reveal"></div></div>';
    bindNav();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.55, phi: 1.08, radius: 11.2, target: [0, 1.4, 0] });

    // Path of time: Past (-x) --- Present (0) --- Future (+x)
    var bridge = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.35, 2.2),
      new THREE.MeshStandardMaterial({ color: 0xA89C8E, roughness: 0.85 })
    );
    bridge.position.y = -0.15;
    scene.add(bridge);

    var pastMist = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x6E6A7C, transparent: true, opacity: 0.7, roughness: 0.9 })
    );
    pastMist.position.set(-5.2, 1.5, 0);
    scene.add(pastMist);

    var futureMist = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x8C6B6E, transparent: true, opacity: 0.7, roughness: 0.9 })
    );
    futureMist.position.set(5.2, 1.5, 0);
    scene.add(futureMist);

    var presentLotus = ns.Three.createLotusMesh(1.1, 0xFFE28A);
    presentLotus.position.set(0, 0.1, 0);
    scene.add(presentLotus);

    var lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xFFF4D2, emissive: 0xE6A835, emissiveIntensity: 0.7 })
    );
    lantern.position.set(0, 1.6, 0);
    scene.add(lantern);

    var lanternGlow = ns.Three.createGlowSprite('#FFE28A', 3.4, 0.5);
    lanternGlow.position.copy(lantern.position);
    scene.add(lanternGlow);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    function renderStep() {
      var box = document.getElementById('nd-box');
      if (step >= pulls.length) {
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-nhat-da-hien-gia');
        renderCardReveal('nd-reveal', 'kinh-nhat-da-hien-gia', isNew);
        box.innerHTML =
          '<div style="font-weight:700;color:var(--sage);margin-bottom:6px">🕯️ Ánh sáng Hiện Tại bừng sáng!</div>' +
          '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Quá khứ không truy tìm, tương lai không ước vọng — chỉ sống trọn vẹn trong từng phút giây hiện tại.</p>' +
          '<button class="btn btn-secondary" id="btn-nd-retry">Thực hành lại</button>';
        document.getElementById('btn-nd-retry').addEventListener('click', function () { mountNhatDaHienGia(hudEl); });
        return;
      }
      var cur = pulls[step];
      box.innerHTML =
        '<div style="font-size:0.74rem;font-weight:700;color:var(--accent);margin-bottom:4px">Lực kéo từ: ' + cur.side + ' (' + (step + 1) + '/4)</div>' +
        '<div style="font-family:var(--font-serif);font-size:1.0rem;margin-bottom:12px">' + cur.text + '</div>' +
        '<button class="btn btn-sage" id="btn-nd-return" style="width:100%">🕯️ Trở về Hiện Tại — Ngay Lúc Này</button>';

      document.getElementById('btn-nd-return').addEventListener('click', function () {
        ns.Audio.chime();
        document.getElementById('nd-fb').innerHTML = '<strong style="color:var(--sage)">✓ Tỉnh thức:</strong> ' + cur.fix;
        pastMist.material.opacity = Math.max(0.08, pastMist.material.opacity - 0.16);
        futureMist.material.opacity = Math.max(0.08, futureMist.material.opacity - 0.16);
        lanternGlow.scale.setScalar(3.4 + (step + 1) * 0.8);
        step++;
        renderStep();
      });
    }
    renderStep();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        lantern.position.y = 1.6 + Math.sin(elapsed * 2) * 0.08;
        lanternGlow.position.y = lantern.position.y;
        presentLotus.rotation.y = elapsed * 0.25;
        pastMist.position.y = 1.5 + Math.sin(elapsed * 1.4) * 0.15;
        futureMist.position.y = 1.5 + Math.cos(elapsed * 1.4) * 0.15;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['pham-vong-luoi-tri-tue'] = { mount: mountPhamVongDN1 };
  ns.Scenes['sa-mon-qua-trang-ram'] = { mount: mountSaMonQuaDN2 };
  ns.Scenes['quan-niem-hoi-tho'] = { mount: mountQuanNiemHoiTho };
  ns.Scenes['duyen-khoi-12-mat-xich'] = { mount: mountDuyenKhoi12 };
  ns.Scenes['le-sau-phuong'] = { mount: mountLeSauPhuong };
  ns.Scenes['vo-nga-tuong'] = { mount: mountVoNgaTuong };
  ns.Scenes['kinh-hanh-phuc-38'] = { mount: mountKinhHanhPhuc38 };
  ns.Scenes['nhat-da-hien-gia'] = { mount: mountNhatDaHienGia };
})(window);
