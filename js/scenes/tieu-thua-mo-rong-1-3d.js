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
        short: 'Tầng 1: Khen & Chê',
        name: 'Tầng 1: Phản ứng trước Khen & Chê',
        desc: 'Khi bị chê bai hay ca tụng quá lời, nếu ta nổi giận hay tự đắc thì tâm lập tức mờ mịt, không thấy sự thật.',
        action: '🍃 Giữ tâm bình thản trước khen – chê',
        insight: 'Chỉ khi không bị khen-chê làm dao động, ta mới đủ sáng suốt phân biệt đúng sai.'
      },
      {
        short: 'Tầng 2: Thường Kiến',
        name: 'Tầng 2: Thường kiến (Chấp bất biến)',
        desc: '18 loại kiến chấp cho rằng có một "linh hồn" hay danh vị trường tồn vĩnh viễn không bao giờ đổi thay.',
        action: '🕸️ Tháo lưới Thường kiến',
        insight: 'Bám vào ảo tưởng "mãi mãi không đổi" chỉ sinh sợ hãi trước vô thường.'
      },
      {
        short: 'Tầng 3: Đoạn Kiến',
        name: 'Tầng 3: Đoạn kiến (Hư vô)',
        desc: 'Chủ nghĩa hư vô cho rằng làm thiện hay làm ác đều vô nghĩa, khiến con người sống buông thả vô trách nhiệm.',
        action: '🕸️ Tháo lưới Đoạn kiến',
        insight: 'Vượt qua cả Thường kiến lẫn Đoạn kiến mới bước vào Trung Đạo.'
      },
      {
        short: 'Tầng 4: 62 Kiến Chấp',
        name: 'Tầng 4: 62 Lưới Kiến Chấp suy diễn',
        desc: 'Mọi học thuyết đoán mò đều xuất phát từ Xúc (tiếp xúc) sinh Thọ (cảm giác) rồi sinh Ái (chấp thủ).',
        action: '✨ Vượt thoát toàn bộ 62 lưới kiến chấp',
        insight: 'Thấy rõ nguồn gốc kiến chấp nằm ở Xúc & Thọ — viên ngọc tâm hoàn toàn tự do!'
      }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="pv-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '18. Lưới Trí Tuệ Phạm Võng (DN 1)',
      subtitle: 'Chạm trực tiếp vào từng lớp lưới 3D bao quanh viên ngọc tâm để tháo gỡ 62 tà kiến',
      progressText: 'Đã gỡ: 0/4 lớp lưới'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.08, radius: 10.6, target: [0, 2.0, 0], autoRotate: true, autoRotateSpeed: 0.11 });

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
    var cageColors = [0x5A7B9C, 0x8D6EA8, 0xD48A3E, 0xC95B48];
    for (var i = 0; i < 4; i++) {
      var r = 1.55 + i * 0.52;
      var cage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(r, 1),
        new THREE.MeshBasicMaterial({ color: cageColors[i], wireframe: true, transparent: true, opacity: 0.8 })
      );
      cage.position.y = 2.0;
      scene.add(cage);
      cages.push({ mesh: cage, radius: r, dissolving: false, scale: 1 });
    }

    var particles = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(particles);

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

    var activePin = null;
    var pearlPin = null;

    function dissolveCurrent() {
      if (step >= layers.length) return;
      var cur = layers[step];
      ns.Audio.chime();
      cages[3 - step].dissolving = true;
      coreGlow.material.opacity = 0.45 + (step + 1) * 0.14;
      ns.SpatialUI.showFeedback('<strong style="color:var(--sage)">✓ Đã gỡ ' + cur.short + ':</strong> ' + cur.insight, 4800);
      step++;
      syncSpatial();
    }

    function syncSpatial() {
      ns.SpatialUI.setStageProgress('Đã gỡ: ' + step + '/4 lớp lưới', step >= layers.length);
      if (step >= layers.length) {
        if (activePin) ns.SpatialUI.updatePin(activePin, { visible: false });
        if (!pearlPin) {
          pearlPin = ns.SpatialUI.addPin({
            anchor: corePearl,
            offset: [0, 1.15, 0],
            side: 'top',
            state: 'done',
            badge: 'Tâm Tự Do • DN 1',
            shortTitle: 'Viên Ngọc Trí Tuệ Sáng Trong',
            title: 'Toàn bộ 62 lưới kiến chấp đã tan biến!',
            desc: 'Khi không bị khen-chê hay suy diễn cực đoan trói buộc, trí tuệ sáng trong tự nhiên hiển lộ.'
          });
        }
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-pham-vong-dn1');
        renderCardReveal('pv-reveal', 'kinh-pham-vong-dn1', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '✨ 62 lưới kiến chấp đã tan biến!', 'Trải nghiệm lại', function () {
          mountPhamVongDN1(hudEl);
        });
        return;
      }

      var cur = layers[step];
      var cageObj = cages[3 - step];
      var side = step % 2 === 0 ? 'right' : 'left';
      var offX = side === 'right' ? cageObj.radius * 0.82 : -cageObj.radius * 0.82;
      if (!activePin) {
        activePin = ns.SpatialUI.addPin({
          anchor: [offX, 2.25, 0],
          side: side,
          state: 'active',
          badge: 'Lớp lưới ' + (step + 1) + '/4',
          title: cur.name,
          desc: cur.desc,
          actionLabel: cur.action,
          hint: 'Chạm trực tiếp vào lưới 3D hoặc bấm nút',
          onAction: dissolveCurrent
        });
      } else {
        ns.SpatialUI.updatePin(activePin, {
          anchor: [offX, 2.25, 0],
          side: side,
          badge: 'Lớp lưới ' + (step + 1) + '/4',
          title: cur.name,
          desc: cur.desc,
          actionLabel: cur.action,
          visible: true
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= layers.length) return [];
      var targetCage = cages[3 - step];
      return [{ mesh: targetCage.mesh, onClick: dissolveCurrent }];
    });

    syncSpatial();
  }

  /* =========================================================================
     19. BẬC THANG SA-MÔN QUẢ — Kinh Sa-môn Quả (DN 2)
     ========================================================================= */
  function mountSaMonQuaDN2(hudEl) {
    var stages = [
      { short: 'Bậc 1: Giới Hạnh', title: 'Bậc 1: Giới Hạnh Thanh Tịnh', desc: 'Không sát sinh, không trộm cắp, nói lời chân thật hòa ái — nền tảng khiến tâm không còn sợ hãi bất an.', color: 0x6BB58E },
      { short: 'Bậc 2: Tri Túc', title: 'Bậc 2: Hộ Trì Lục Căn & Tri Túc', desc: 'Biết đủ như cánh chim mang theo đôi cánh bay khắp trời, không để mắt tai cuốn theo tham ưu.', color: 0x5EA6B8 },
      { short: 'Bậc 3: Trừ 5 Triền Cái', title: 'Bậc 3: Đoạn Trừ Năm Triền Cái', desc: 'Như người trả hết nợ, khỏi bệnh nặng, ra khỏi ngục tù — buông Tham dục, Sân hận, Hôn trầm, Trạo cử, Hoài nghi.', color: 0xD9A44E },
      { short: 'Bậc 4: Tứ Thiền', title: 'Bậc 4: Chứng Tứ Thiền Hỷ Lạc', desc: 'Niềm an lạc trong sáng thấm nhuần khắp thân tâm, không cần lệ thuộc vào dục lạc bên ngoài.', color: 0x8F7CE2 },
      { short: 'Bậc 5: Tam Minh', title: 'Bậc 5: Tam Minh & Giải Thoát Hiện Tại', desc: 'Vua A-xà-thế thốt lên: "Quả báo tu hành thật thiết thực ngay trong đời này!" — trăng rằm trí tuệ viên mãn.', color: 0xF2CE68 }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="smq-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '19. Bậc Thang Sa-môn Quả (DN 2)',
      subtitle: 'Chạm trực tiếp vào từng bậc đá 3D dưới ánh trăng rằm để thắp sáng 5 quả báo hiện tại',
      progressText: 'Đã thắp: 0/5 bậc'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.62, phi: 1.05, radius: 13.8, target: [0, 2.0, 0] });

    var moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xFFF4D2 })
    );
    moon.position.set(0, 6.8, -5.5);
    scene.add(moon);
    var moonGlow = ns.Three.createGlowSprite('#FFE8A3', 6.5, 0.72);
    moonGlow.position.copy(moon.position);
    scene.add(moonGlow);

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

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        pilgrim.position.lerp(targetPos, Math.min(1, dt * 4.5));
        pilgrim.position.y += Math.sin(elapsed * 3) * 0.004;
        pilgrim.rotation.y += dt * 1.2;
        lamps.forEach(function (l, idx) { if (l.visible) l.rotation.y += dt * (0.25 + idx * 0.05); });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];

    function ascendStep(idx) {
      if (idx !== step || step >= stages.length) return;
      var cur = stages[step];
      ns.Audio.bell(256 + step * 32, 2.2);
      stepMeshes[step].material.color.setHex(cur.color);
      stepMeshes[step].material.emissive.setHex(cur.color);
      stepMeshes[step].material.emissiveIntensity = 0.28;
      lamps[step].visible = true;
      targetPos.set(0, step * 0.85 + 0.95, (2 - step) * 1.15);
      orbit.flyTo({ target: [0, 1.4 + step * 0.45, (2 - step) * 0.5], radius: 12.2 });
      step++;
      syncPins();
    }

    function syncPins() {
      ns.SpatialUI.setStageProgress('Đã thắp: ' + step + '/5 bậc', step >= stages.length);
      for (var i = 0; i < stages.length; i++) {
        var st = stages[i];
        var state = i < step ? 'done' : i === step ? 'active' : 'pending';
        var side = i % 2 === 0 ? 'right' : 'left';
        var offX = (side === 'right' ? 1 : -1) * (1.7 - i * 0.12);
        var cfg = {
          anchor: stepMeshes[i],
          offset: [offX, 0.35, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: 'Bậc ' + (i + 1) + '/5',
          title: st.title,
          shortTitle: st.short,
          desc: st.desc,
          actionLabel: '🪷 Bước lên bậc ' + (i + 1),
          hint: 'Chạm vào bậc đá 3D hoặc bấm nút',
          onAction: (function (k) {
            return function () {
              if (k === step) ascendStep(k);
              else if (k > step) ns.SpatialUI.showFeedback('Hãy bước lên <strong>Bậc ' + (step + 1) + '</strong> trước nhé!', 2600);
            };
          })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (step >= stages.length) {
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-sa-mon-qua-dn2');
        renderCardReveal('smq-reveal', 'kinh-sa-mon-qua-dn2', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🌕 Trọn vẹn 5 bậc Sa-môn Quả! Chạm từng bậc để đọc lại', 'Đi lại từ đầu', function () {
          mountSaMonQuaDN2(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      return stepMeshes.map(function (m, idx) {
        return {
          mesh: m,
          onClick: function () {
            if (idx === step) ascendStep(idx);
            else if (idx < step) ns.SpatialUI.togglePinDetail(pins[idx]);
            else ns.SpatialUI.showFeedback('Hãy bước lên <strong>Bậc ' + (step + 1) + '</strong> trước nhé!', 2400);
          }
        };
      });
    });

    syncPins();
  }

  /* =========================================================================
     20. NHỊP THỞ 16 PHÉP — Kinh Quán Niệm Hơi Thở (MN 118)
     ========================================================================= */
  function mountQuanNiemHoiTho(hudEl) {
    var tetrads = [
      {
        short: '1. Quán Thân',
        name: 'Tứ Niệm 1: Quán Thân (Phép 1–4)',
        guide: 'Hít vào thở ra dài ngắn đều biết rõ — làm lắng dịu những căng thẳng trên vai.',
        color: 0x5EA88A,
        mantra: 'Hít vào, làm dịu thân hành • Thở ra, thả lỏng toàn thân'
      },
      {
        short: '2. Quán Thọ',
        name: 'Tứ Niệm 2: Quán Thọ (Phép 5–8)',
        guide: 'Cảm nhận niềm vui nhẹ nhàng (Hỷ) và sự bình an sâu lắng (Lạc) ngay trong hơi thở.',
        color: 0x5BA8C4,
        mantra: 'Hít vào, cảm nhận hỷ lạc • Thở ra, mỉm cười với cảm thọ'
      },
      {
        short: '3. Quán Tâm',
        name: 'Tứ Niệm 3: Quán Tâm (Phép 9–12)',
        guide: 'Nhận diện trạng thái tâm hiện tại — làm tâm tươi mát, định tĩnh và tháo gỡ lo âu.',
        color: 0x8F7CE2,
        mantra: 'Hít vào, biết rõ tâm mình • Thở ra, giải thoát tâm khỏi buộc ràng'
      },
      {
        short: '4. Quán Pháp',
        name: 'Tứ Niệm 4: Quán Pháp (Phép 13–16)',
        guide: 'Quán tính vô thường, ly tham và buông xả — mỗi hơi thở ra là một lần trao trả gánh nặng.',
        color: 0xE6B84C,
        mantra: 'Hít vào, thấy tính vô thường • Thở ra, nhẹ nhàng buông xả'
      }
    ];
    var curIdx = 0;
    var holding = false;
    var breathScale = 1.0;
    var cycleProgress = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="ana-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '20. Nhịp Thở 16 Phép (MN 118)',
      subtitle: 'Nhấn giữ nút Hít vào ngay cạnh quả cầu 3D để thở trọn 4 Tứ Niệm (16 phép)',
      progressText: 'Hoàn thành: 0/4 Tứ Niệm'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.12, radius: 10.2, target: [0, 1.9, 0] });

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
              renderSpatial();
            }
          } else {
            cycleProgress = Math.max(0, cycleProgress - dt * 0.28);
          }
          var pct = Math.round(cycleProgress * 100);
          var bar = document.getElementById('ana-sp-bar');
          var lbl = document.getElementById('ana-sp-pct');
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

    var orbPin = null;
    var doneChips = [];
    var chipOffsets = [[-2.6, 3.3, 0], [-2.8, 2.2, 0], [-2.6, 1.1, 0], [2.5, 3.3, 0]];

    function bindHoldButton() {
      var holdBtn = orbPin && orbPin.el ? orbPin.el.querySelector('.sp-card-action') : null;
      if (!holdBtn) return;
      holdBtn.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        e.stopPropagation();
        holding = true;
        ns.Audio.drop();
      });
      holdBtn.addEventListener('pointerleave', function () { holding = false; });
    }

    function renderSpatial() {
      ns.SpatialUI.setStageProgress('Hoàn thành: ' + curIdx + '/4 Tứ Niệm', curIdx >= tetrads.length);

      for (var d = 0; d < curIdx; d++) {
        if (!doneChips[d]) {
          var td = tetrads[d];
          doneChips[d] = ns.SpatialUI.addPin({
            anchor: chipOffsets[d],
            side: d < 3 ? 'left' : 'right',
            state: 'done',
            badge: 'Tứ Niệm ' + (d + 1) + '/4',
            shortTitle: td.short,
            title: td.name,
            desc: td.guide + '<br><em>“' + td.mantra + '”</em>'
          });
        }
      }

      if (curIdx >= tetrads.length) {
        if (orbPin) ns.SpatialUI.updatePin(orbPin, { visible: false });
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-quan-niem-hoi-tho-mn118');
        renderCardReveal('ana-reveal', 'kinh-quan-niem-hoi-tho-mn118', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🌿 Viên mãn 4 Tứ Niệm (16 Phép Thở)!', 'Thực hành thêm 4 nhịp', function () {
          mountQuanNiemHoiTho(hudEl);
        });
        return;
      }

      var cur = tetrads[curIdx];
      breathOrb.material.color.setHex(cur.color);
      breathOrb.material.emissive.setHex(cur.color);
      var descHtml =
        cur.guide +
        '<div style="font-family:var(--font-serif);font-style:italic;color:var(--ink);margin:6px 0 8px">“' + cur.mantra + '”</div>' +
        '<div style="display:flex;justify-content:space-between;font-size:0.74rem;color:var(--ink-muted);margin-bottom:4px"><span>Độ sâu hơi thở</span><strong id="ana-sp-pct">0%</strong></div>' +
        '<div class="meter-bar" style="margin-bottom:2px"><div class="meter-fill" id="ana-sp-bar" style="width:0%;background:var(--sage)"></div></div>';

      var cfg = {
        anchor: breathOrb,
        offset: [1.55, 0.2, 0],
        side: 'right',
        state: 'active',
        badge: 'Tứ Niệm ' + (curIdx + 1) + '/4',
        title: cur.name,
        desc: descHtml,
        actionLabel: '🌬️ Nhấn giữ để Hít vào...',
        actionSage: true,
        hint: 'Giữ nút cho đến khi quả cầu thở nở sáng 100%',
        onAction: function () {}
      };
      if (!orbPin) orbPin = ns.SpatialUI.addPin(cfg);
      else ns.SpatialUI.updatePin(orbPin, cfg);
      bindHoldButton();
    }

    renderSpatial();
  }

  /* =========================================================================
     21. 12 MẮT XÍCH DUYÊN KHỞI — Kinh Duyên Khởi (SN 12.2)
     ========================================================================= */
  function mountDuyenKhoi12(hudEl) {
    var cutDone = false;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="dk-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '21. 12 Mắt Xích Duyên Khởi (SN 12.2)',
      subtitle: 'Quan sát vòng xoay 12 Nhân Duyên và chạm vào điểm chuyển hóa Thọ (7) → Ái (8)',
      progressText: 'Đang xoay: Lưu Chuyển (Khổ tập)'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 150);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 0.94, radius: 13.8, target: [0, 1.4, 0] });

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
        new THREE.OctahedronGeometry(isKey ? 0.54 : 0.36, 1),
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

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        wheelGroup.rotation.y += dt * (cutDone ? -0.22 : 0.28);
        centerLotus.rotation.y = elapsed * 0.3;
        nodeMeshes.forEach(function (m, idx) { m.position.y = Math.sin(elapsed * 2.2 + idx) * 0.14; });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    function tryBlockXuc() {
      if (cutDone) return;
      ns.Audio.wood();
      ns.SpatialUI.showFeedback('<strong style="color:var(--accent)">⚠ Không bền vững!</strong> Ta không thể bịt mắt bịt tai trốn tránh Xúc cả đời — điểm chuyển hóa nằm ở <strong>Thọ (7) → Ái (8)</strong>!', 5000);
    }

    var keyPin = null;
    var xucPin = null;

    function cutThoAi() {
      if (cutDone) return;
      cutDone = true;
      ns.Audio.bell(288, 4.0);
      ringTrack.material.color.setHex(0x62C99A);
      nodeMeshes.forEach(function (nm) {
        nm.material.color.setHex(0x76D4A8);
        nm.material.emissive.setHex(0x1E7A4B);
      });
      ns.SpatialUI.setStageProgress('✨ Hoàn Diệt môn khai mở!', true);
      ns.SpatialUI.updatePin(keyPin, {
        state: 'done',
        badge: 'Điểm Giải Thoát',
        shortTitle: 'Đã cắt Thọ → Ái bằng Chánh Niệm',
        title: 'Hoàn Diệt Môn Khai Mở!',
        desc: 'Cảm giác vui–buồn (Thọ) vẫn đến, nhưng khi không chạy theo tham ái hay chống đối (Ái), cả chuỗi Thủ – Hữu – Khổ lập tức dừng lại!'
      });
      ns.SpatialUI.updatePin(xucPin, { visible: false });
      var isNew = ns.State.unlockCard('kinh-duyen-khoi-sn12');
      renderCardReveal('dk-reveal', 'kinh-duyen-khoi-sn12', isNew);
      ns.SpatialUI.showCompletePill(hudEl, '✨ Ái diệt thì Khổ diệt — Vòng xoay chuyển sang Hoàn Diệt!', 'Quan sát lại', function () {
        mountDuyenKhoi12(hudEl);
      });
    }

    // Landmark pins orbiting on key nodes of the 12-link wheel
    ns.SpatialUI.addPin({ anchor: nodeMeshes[0], offset: [0, 0.55, 0], side: 'top', state: 'info', shortTitle: '1. Vô Minh' });
    ns.SpatialUI.addPin({ anchor: nodeMeshes[11], offset: [0, 0.55, 0], side: 'top', state: 'info', shortTitle: '12. Lão Tử & Khổ' });

    xucPin = ns.SpatialUI.addPin({
      anchor: nodeMeshes[5],
      offset: [0, 0.6, 0],
      side: 'left',
      state: 'info',
      shortTitle: '⚔️ 6. Xúc (Thử chặn?)',
      title: 'Thử chặn ở Xúc (bịt mắt bịt tai)',
      onAction: tryBlockXuc
    });

    keyPin = ns.SpatialUI.addPin({
      anchor: nodeMeshes[7],
      offset: [0, 0.65, 0],
      side: 'right',
      state: 'active',
      badge: 'Điểm Chuyển Hóa • 7 → 8',
      title: 'Thọ (Cảm giác) → Ái (Khao khát)',
      desc: 'Cảm giác dễ chịu hay khó chịu là tự nhiên, nhưng chính phản ứng tham ái / chống đối kéo cả chuỗi Thủ – Hữu – Khổ.',
      actionLabel: '🪷 Cắt tại Thọ → Ái bằng Chánh Niệm',
      actionSage: true,
      hint: 'Chạm trực tiếp vào viên ngọc vàng 3D hoặc bấm nút',
      onAction: cutThoAi
    });

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (cutDone) return [];
      return [
        { mesh: nodeMeshes[6], onClick: cutThoAi },
        { mesh: nodeMeshes[7], onClick: cutThoAi },
        { mesh: nodeMeshes[5], onClick: tryBlockXuc }
      ];
    });
  }

  /* =========================================================================
     22. LA BÀN SÁU PHƯƠNG — Kinh Giáo Thọ Thi-ca-la-việt (DN 31)
     ========================================================================= */
  function mountLeSauPhuong(hudEl) {
    var dirs = [
      { id: 'east', short: 'Đông • Cha Mẹ', name: 'Phương Đông — Cha Mẹ', pos: [3.6, 0.5, 0], side: 'right', color: 0xE59A54, duty: 'Phụng dưỡng khi cha mẹ già yếu, làm tròn bổn phận gia đình, giữ gìn truyền thống tốt đẹp.' },
      { id: 'south', short: 'Nam • Thầy Học', name: 'Phương Nam — Thầy Học', pos: [0, 0.5, 3.6], side: 'right', color: 0xD4A24C, duty: 'Kính trọng, siêng năng học hỏi, ghi nhớ và thực hành điều chân chính thầy trao truyền.' },
      { id: 'west', short: 'Tây • Vợ Chồng', name: 'Phương Tây — Vợ Chồng', pos: [-3.6, 0.5, 0], side: 'left', color: 0xDF7A8E, duty: 'Tôn trọng, thủy chung, chia sẻ trách nhiệm gia đình và nâng đỡ nhau bình đẳng.' },
      { id: 'north', short: 'Bắc • Bạn Bè', name: 'Phương Bắc — Bạn Bè', pos: [0, 0.5, -3.6], side: 'left', color: 0x5B9EA6, duty: 'Chân thành, không bỏ rơi lúc hoạn nạn, khuyên ngăn điều xấu và nâng đỡ nhau tiến bộ.' },
      { id: 'down', short: 'Dưới • Đồng Nghiệp', name: 'Phương Dưới — Đồng Nghiệp / Nhân Viên', pos: [0, -1.6, 0], side: 'right', color: 0x62A87C, duty: 'Giao việc đúng sức, trả công xứng đáng, chăm lo khi ốm đau và cho nghỉ ngơi hợp lý.' },
      { id: 'up', short: 'Trên • Bậc Đạo Đức', name: 'Phương Trên — Bậc Đạo Đức / Thiền Sư', pos: [0, 3.2, 0], side: 'top', color: 0x8F7CE2, duty: 'Mở lòng lắng nghe lời khuyên thiện lành, thực hành từ bi bằng thân – khẩu – ý.' }
    ];
    var lit = {};
    var litCount = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="lsp-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '22. La Bàn Sáu Phương (DN 31)',
      subtitle: '6 phương thật sự là 6 mối quan hệ quanh ta — chạm trực tiếp từng quả cầu 3D để thắp sáng!',
      progressText: 'Đã thắp: 0/6 phương'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.55, phi: 1.04, radius: 12.6, target: [0, 0.8, 0], autoRotate: true, autoRotateSpeed: 0.08 });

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
        new THREE.SphereGeometry(0.48, 22, 22),
        new THREE.MeshStandardMaterial({ color: 0x857E78, emissive: d.color, emissiveIntensity: 0.16, roughness: 0.3 })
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

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        centerHeart.rotation.y = elapsed * 0.25;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pinMap = {};

    function activateDirection(d) {
      if (!lit[d.id]) {
        lit[d.id] = true;
        litCount++;
        ns.Audio.chime();
        orbMap[d.id].material.color.setHex(d.color);
        orbMap[d.id].material.emissive.setHex(d.color);
        orbMap[d.id].material.emissiveIntensity = 0.68;
        orbMap[d.id].scale.setScalar(1.28);

        // Collapse other expanded pins and expand the newly lit direction right in 3D!
        Object.keys(pinMap).forEach(function (k) {
          if (k !== d.id && pinMap[k].expanded) {
            ns.SpatialUI.updatePin(pinMap[k], { expanded: false });
          }
        });
        ns.SpatialUI.updatePin(pinMap[d.id], {
          state: 'done',
          expanded: true,
          badge: 'Đã thắp sáng (' + litCount + '/6)'
        });
        ns.SpatialUI.setStageProgress('Đã thắp: ' + litCount + '/6 phương', litCount === 6);

        if (litCount === 6) {
          ns.Audio.bell(264, 4.0);
          var isNew = ns.State.unlockCard('giao-tho-thi-ca-la-viet');
          renderCardReveal('lsp-reveal', 'giao-tho-thi-ca-la-viet', isNew);
          ns.SpatialUI.showCompletePill(hudEl, '🧭 Đã thắp sáng trọn 6 phương đạo đức cư sĩ!', 'Thắp lại', function () {
            mountLeSauPhuong(hudEl);
          });
        }
      } else {
        ns.Audio.wood();
        ns.SpatialUI.togglePinDetail(pinMap[d.id]);
      }
    }

    dirs.forEach(function (d) {
      pinMap[d.id] = ns.SpatialUI.addPin({
        anchor: orbMap[d.id],
        offset: [0, d.id === 'up' ? 0.6 : 0.45, 0],
        side: d.side,
        state: 'info',
        badge: 'Đạo đức cư sĩ',
        shortTitle: '🧭 ' + d.short,
        title: d.name,
        desc: d.duty,
        onAction: function () { activateDirection(d); }
      });
    });

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      return dirs.map(function (d) {
        return {
          mesh: orbMap[d.id],
          onClick: function () { activateDirection(d); }
        };
      });
    });
  }

  /* =========================================================================
     23. THÁO RỜI NGŨ UẨN — Kinh Vô Ngã Tướng (SN 22.59)
     ========================================================================= */
  function mountVoNgaTuong(hudEl) {
    var skandhas = [
      { short: '1. Sắc Uẩn', name: '1. Sắc Uẩn (Thân thể vật lý)', q: 'Bạn có thể ra lệnh cho thân thể: "Đừng bao giờ già, đừng bao giờ mệt hay đau ốm" không?', ans: 'Không! Sắc là vô thường, biến hoại — "Cái này không phải của tôi, không phải là tôi".', color: 0xD96B43 },
      { short: '2. Thọ Uẩn', name: '2. Thọ Uẩn (Cảm giác vui – buồn)', q: 'Bạn có thể giữ mãi một cảm giác vui và cấm nỗi buồn ghé qua không?', ans: 'Không! Cảm thọ đến rồi đi theo duyên — không phải tự ngã bất biến.', color: 0xE2B254 },
      { short: '3. Tưởng Uẩn', name: '3. Tưởng Uẩn (Ký ức & nhận diện)', q: 'Ký ức và cách ta nhìn nhận sự việc có cố định mãi mãi hay đổi thay từng năm?', ans: 'Luôn đổi thay! Tưởng cũng vô thường, không phải "cái tôi" cứng nhắc.', color: 0x62A87C },
      { short: '4. Hành Uẩn', name: '4. Hành Uẩn (Thói quen & ý chí)', q: 'Những thói quen, suy nghĩ khởi lên trong đầu có hoàn toàn tuân lệnh ta 100% không?', ans: 'Không! Chúng vận hành theo duyên huân tập — nhận diện để chuyển hóa chứ không đồng hóa.', color: 0x4EA8DE },
      { short: '5. Thức Uẩn', name: '5. Thức Uẩn (Nhận biết giác quan)', q: 'Nhãn thức, nhĩ thức có tồn tại độc lập nếu không có mắt, tai và cảnh vật bên ngoài?', ans: 'Không! Thức nương duyên mà sinh — khi buông chấp 5 uẩn, gánh nặng "cái tôi" rơi xuống!', color: 0x8F7CE2 }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="vn-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '23. Quán Ngũ Uẩn Vô Ngã (SN 22.59)',
      subtitle: 'Chạm trực tiếp từng vòng Ngũ Uẩn 3D để quán chiếu Netaṃ mama (Không phải của tôi)',
      progressText: 'Đã quán chiếu: 0/5 uẩn'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.35, phi: 1.08, radius: 11.0, target: [0, 1.9, 0], autoRotate: true, autoRotateSpeed: 0.09 });

    var shells = [];
    skandhas.forEach(function (sk, i) {
      var r = 1.0 + i * 0.45;
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.09, 16, 48),
        new THREE.MeshStandardMaterial({ color: sk.color, emissive: sk.color, emissiveIntensity: 0.35, roughness: 0.25 })
      );
      ring.position.y = 1.9;
      ring.rotation.x = i * 0.4;
      ring.rotation.y = i * 0.5;
      scene.add(ring);
      shells.push({ mesh: ring, radius: r, opened: false });
    });

    var pureSpace = ns.Three.createGlowSprite('#FFF2CC', 3.4, 0.4);
    pureSpace.position.y = 1.9;
    scene.add(pureSpace);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        shells.forEach(function (s, i) {
          s.mesh.rotation.x += dt * (0.3 + i * 0.08);
          s.mesh.rotation.y += dt * (0.4 - i * 0.05);
          if (s.opened) {
            s.mesh.scale.lerp(new THREE.Vector3(2.3, 2.3, 2.3), dt * 2.5);
            s.mesh.material.transparent = true;
            s.mesh.material.opacity = Math.max(0.14, (s.mesh.material.opacity || 1) - dt * 0.9);
          }
        });
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var activePin = null;
    var donePins = [];
    var donePositions = [[-3.1, 3.3, 0], [-3.3, 2.4, 0], [-3.1, 1.5, 0], [-2.8, 0.6, 0], [0, 3.6, 0]];

    function releaseCurrent() {
      if (step >= skandhas.length) return;
      var cur = skandhas[step];
      ns.Audio.chime();
      shells[step].opened = true;
      pureSpace.material.opacity = 0.4 + (step + 1) * 0.12;
      ns.SpatialUI.showFeedback('<strong style="color:var(--sage)">✓ Tuệ quán ' + cur.short + ':</strong> ' + cur.ans, 4800);

      donePins[step] = ns.SpatialUI.addPin({
        anchor: donePositions[step],
        side: step === 4 ? 'top' : 'left',
        state: 'done',
        badge: 'Ngũ Uẩn • ' + (step + 1) + '/5',
        shortTitle: cur.short,
        title: cur.name,
        desc: cur.ans
      });

      step++;
      syncSpatial();
    }

    function syncSpatial() {
      ns.SpatialUI.setStageProgress('Đã quán chiếu: ' + step + '/5 uẩn', step >= skandhas.length);
      if (step >= skandhas.length) {
        if (activePin) ns.SpatialUI.updatePin(activePin, { visible: false });
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-vo-nga-tuong');
        renderCardReveal('vn-reveal', 'kinh-vo-nga-tuong', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '✨ Thấu suốt Ngũ Uẩn Vô Ngã — nhẹ gánh chấp ngã!', 'Quán chiếu lại', function () {
          mountVoNgaTuong(hudEl);
        });
        return;
      }

      var cur = skandhas[step];
      var r = shells[step].radius;
      var cfg = {
        anchor: [r * 0.85, 2.05, 0],
        side: 'right',
        state: 'active',
        badge: 'Uẩn ' + (step + 1) + '/5',
        title: cur.name,
        desc: '<em>' + cur.q + '</em>',
        actionLabel: '🍃 Quán: Không phải của tôi, không phải tự ngã',
        actionSage: true,
        hint: 'Chạm trực tiếp vào vòng 3D hoặc bấm nút',
        onAction: releaseCurrent,
        visible: true
      };
      if (!activePin) activePin = ns.SpatialUI.addPin(cfg);
      else ns.SpatialUI.updatePin(activePin, cfg);
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= skandhas.length) return [];
      return [{ mesh: shells[step].mesh, onClick: releaseCurrent }];
    });

    syncSpatial();
  }

  /* =========================================================================
     24. THÁP 38 ĐIỀM LÀNH — Kinh Hạnh Phúc / Điềm Lành (Khp 5)
     ★ FLAGSHIP FULL 3D SPATIAL SHOWCASE ★
     ========================================================================= */
  function mountKinhHanhPhuc38(hudEl) {
    var tiers = [
      {
        short: 'Tầng 1: Bạn Lành',
        badge: 'Tầng 1/5 • Pháp 1–6',
        title: 'Môi Trường & Bạn Lành',
        desc: 'Không gần kẻ xấu, thân cận bậc trí, kính trọng người đáng kính, sống nơi thuận duyên.',
        color: 0x62A87C
      },
      {
        short: 'Tầng 2: Học Hỏi',
        badge: 'Tầng 2/5 • Pháp 7–10',
        title: 'Học Hỏi & Kỷ Luật',
        desc: 'Học rộng, thạo nghề lương thiện, có kỷ luật vững vàng và nói lời chân thật hòa ái.',
        color: 0x5B9EA6
      },
      {
        short: 'Tầng 3: Hiếu Thảo',
        badge: 'Tầng 3/5 • Pháp 11–18',
        title: 'Hiếu Thảo & Trách Nhiệm',
        desc: 'Phụng dưỡng cha mẹ, chăm lo gia đình, nghề nghiệp trong sạch, bố thí và giúp đỡ bà con.',
        color: 0xE2A84B
      },
      {
        short: 'Tầng 4: Khiêm Cung',
        badge: 'Tầng 4/5 • Pháp 19–28',
        title: 'Khiêm Cung & Biết Đủ',
        desc: 'Sống khiêm tốn, biết ơn, biết đủ, nhẫn nhục, lắng nghe Chánh pháp đúng thời.',
        color: 0xDF7A8E
      },
      {
        short: 'Tầng 5: Tâm Bất Động',
        badge: 'Tầng 5/5 • Pháp 29–38',
        title: 'Tâm Bất Động Giữa Bát Phong',
        desc: 'Chạm xúc việc đời (được–mất, khen–chê, vui–khổ) mà tâm không dao động, không sầu, vô nhiễm, an ổn!',
        color: 0xF5D26B
      }
    ];
    var built = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="hp-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '24. Tháp 38 Điềm Lành (Khp 5)',
      subtitle: 'Chạm trực tiếp vào từng tầng tháp 3D đang phát sáng để tự tay dựng 38 pháp hạnh phúc',
      progressText: 'Đã xây: 0/5 tầng'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.45, phi: 1.06, radius: 12.2, target: [0, 2.3, 0], autoRotate: true, autoRotateSpeed: 0.08 });

    var baseStone = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3.2, 0.4, 32),
      new THREE.MeshStandardMaterial({ color: 0xD6C7B2, map: ns.Three.getStoneTexture(), roughness: 0.8 })
    );
    baseStone.position.y = -0.2;
    scene.add(baseStone);

    var tierMeshes = [];
    var ghostMeshes = [];

    tiers.forEach(function (t, i) {
      var r = 2.1 - i * 0.3;
      var yPos = 0.36 + i * 0.82;

      // Solid built tier
      var grp = new THREE.Group();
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
      grp.position.y = yPos;
      grp.visible = false;
      grp.scale.set(0.01, 0.01, 0.01);
      scene.add(grp);
      tierMeshes.push({ grp: grp, r: r, y: yPos });

      // Translucent ghost preview silhouette for unbuilt tiers (directly clickable in 3D!)
      var ghostGrp = new THREE.Group();
      var ghostBody = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.88, r, 0.72, 8),
        new THREE.MeshStandardMaterial({
          color: t.color,
          emissive: t.color,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: i === 0 ? 0.34 : 0.12,
          roughness: 0.4
        })
      );
      var ghostRim = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.96, 0.03, 8, 28),
        new THREE.MeshBasicMaterial({ color: 0xFFE39E, transparent: true, opacity: i === 0 ? 0.72 : 0.22 })
      );
      ghostRim.rotation.x = Math.PI / 2;
      ghostRim.position.y = 0.36;
      ghostGrp.add(ghostBody, ghostRim);
      ghostGrp.position.y = yPos;
      scene.add(ghostGrp);
      ghostMeshes.push({ grp: ghostGrp, body: ghostBody, rim: ghostRim });
    });

    var crownLotus = ns.Three.createLotusMesh(0.78, 0xFFE28A);
    crownLotus.position.y = 4.68;
    crownLotus.visible = false;
    scene.add(crownLotus);

    var fireflies = ns.Three.createAmbientParticles(85, 18, '#FFE39E');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        tierMeshes.forEach(function (item) {
          if (item.grp.visible) item.grp.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 6.5));
        });
        ghostMeshes.forEach(function (gh, idx) {
          if (!gh.grp.visible) return;
          if (idx === built) {
            gh.body.material.opacity = 0.28 + Math.sin(elapsed * 3.4) * 0.1;
            gh.rim.material.opacity = 0.65 + Math.sin(elapsed * 3.4) * 0.22;
            gh.grp.scale.setScalar(1 + Math.sin(elapsed * 3.4) * 0.025);
          } else {
            gh.body.material.opacity = 0.11;
            gh.rim.material.opacity = 0.2;
            gh.grp.scale.setScalar(1);
          }
        });
        if (crownLotus.visible) {
          crownLotus.rotation.y = elapsed * 0.35;
          crownLotus.position.y = 4.68 + Math.sin(elapsed * 2) * 0.06;
        }
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    var pins = [];
    var crownPin = null;

    function buildTier(idx) {
      if (idx !== built || built >= tiers.length) return;
      ns.Audio.bell(240 + built * 36, 2.3);
      ghostMeshes[built].grp.visible = false;
      tierMeshes[built].grp.visible = true;
      built++;
      syncTowerPins();
    }

    function syncTowerPins() {
      ns.SpatialUI.setStageProgress('Đã xây: ' + built + '/5 tầng', built >= tiers.length);

      for (var i = 0; i < tiers.length; i++) {
        var t = tiers[i];
        var tm = tierMeshes[i];
        var side = i % 2 === 0 ? 'right' : 'left';
        var state = i < built ? 'done' : i === built ? 'active' : 'pending';
        var anchorX = (side === 'right' ? 1 : -1) * (tm.r * 0.92);
        var cfg = {
          anchor: [anchorX, tm.y + 0.06, 0],
          side: side,
          state: state,
          number: String(i + 1),
          badge: t.badge,
          title: t.title,
          shortTitle: t.short,
          desc: t.desc,
          actionLabel: '✨ Đặt tầng hạnh phúc ' + (i + 1),
          hint: 'Chạm trực tiếp vào tầng 3D này hoặc bấm nút',
          onAction: (function (k) {
            return function () {
              if (k === built) buildTier(k);
              else if (k > built) ns.SpatialUI.showFeedback('Hãy đặt <strong>Tầng ' + (built + 1) + '</strong> làm nền trước nhé!', 2400);
            };
          })(i)
        };
        if (!pins[i]) pins[i] = ns.SpatialUI.addPin(cfg);
        else ns.SpatialUI.updatePin(pins[i], cfg);
      }

      if (built >= tiers.length) {
        crownLotus.visible = true;
        if (!crownPin) {
          crownPin = ns.SpatialUI.addPin({
            anchor: crownLotus,
            offset: [0, 0.8, 0],
            side: 'top',
            state: 'done',
            badge: 'Hoàn Thiện • 38 Điềm Lành',
            shortTitle: '🪷 Đỉnh Sen Hạnh Phúc',
            title: 'Tháp 38 Điềm Lành đã viên mãn!',
            desc: 'Điềm lành tối thượng không nằm ở bói toán hay ngày giờ — mà ở nếp sống tử tế và tâm vững chãi trước mọi thăng trầm.'
          });
        }
        ns.Audio.bell(288, 4.0);
        var isNew = ns.State.unlockCard('kinh-hanh-phuc-mangala');
        renderCardReveal('hp-reveal', 'kinh-hanh-phuc-mangala', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🏯 Chạm từng tầng tháp 3D hoặc nhãn bên cạnh để xem lại 38 Điềm Lành', 'Xây lại từ đầu', function () {
          mountKinhHanhPhuc38(hudEl);
        });
      }
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      var list = [];
      for (var i = 0; i < tiers.length; i++) {
        (function (k) {
          if (ghostMeshes[k].grp.visible) {
            list.push({
              mesh: ghostMeshes[k].grp,
              onClick: function () {
                if (k === built) buildTier(k);
                else ns.SpatialUI.showFeedback('Hãy đặt <strong>Tầng ' + (built + 1) + '</strong> làm nền trước nhé!', 2400);
              }
            });
          }
          if (tierMeshes[k].grp.visible) {
            list.push({
              mesh: tierMeshes[k].grp,
              onClick: function () {
                ns.Audio.wood();
                ns.SpatialUI.togglePinDetail(pins[k]);
              }
            });
          }
        })(i);
      }
      return list;
    });

    syncTowerPins();
  }

  /* =========================================================================
     25. NGỌN ĐÈN HIỆN TẠI — Kinh Nhất Dạ Hiền Giả (MN 131)
     ========================================================================= */
  function mountNhatDaHienGia(hudEl) {
    var pulls = [
      { sideKey: 'past', side: 'Quá khứ', text: '“Giá như năm ngoái mình đừng nói câu đó, đừng bỏ lỡ cơ hội đó...”', fix: 'Quá khứ đã đi qua — quay về hơi thở ngay giây phút này!' },
      { sideKey: 'future', side: 'Tương lai', text: '“Lỡ tháng sau dự án thất bại, lỡ mọi chuyện không như ý thì sao?”', fix: 'Tương lai chưa tới — chỉ có hành động tỉnh thức hôm nay tạo nên ngày mai!' },
      { sideKey: 'past', side: 'Quá khứ', text: '“Sao hồi xưa họ lại đối xử bất công với mình như vậy chứ?”', fix: 'Ôm nỗi đau cũ không đổi được quá khứ — buông xuống để lòng nhẹ ngay bây giờ.' },
      { sideKey: 'present', side: 'Hiện tại', text: '“Ngay lúc này, mình đang có mặt trọn vẹn, vững chãi và không bị cuốn trôi.”', fix: 'An trú trọn vẹn trong pháp hiện tại — đó là một đêm đáng sống của bậc Hiền Giả!' }
    ];
    var step = 0;

    hudEl.dataset.spatialMode = 'full';
    hudEl.innerHTML = makeTopRow() + '<div class="bottom-bar"><div id="nd-reveal"></div></div>';
    bindNav();
    ns.SpatialUI.renderStageHeader(hudEl, {
      title: '25. Ngọn Đèn Hiện Tại (MN 131)',
      subtitle: 'Chạm trực tiếp vào Ngọn Đèn Hiện Tại ở giữa (hoặc nút trên thẻ 3D) để gom tâm khỏi sương Quá khứ & Tương lai',
      progressText: 'Đã gom tâm: 0/4'
    });

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, { theta: 0.18, phi: 1.08, radius: 12.2, target: [0, 1.5, 0] });

    var bridge = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.35, 2.2),
      new THREE.MeshStandardMaterial({ color: 0xA89C8E, roughness: 0.85 })
    );
    bridge.position.y = -0.15;
    scene.add(bridge);

    var pastMist = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x6E6A7C, transparent: true, opacity: 0.72, roughness: 0.9 })
    );
    pastMist.position.set(-5.2, 1.5, 0);
    scene.add(pastMist);

    var futureMist = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x8C6B6E, transparent: true, opacity: 0.72, roughness: 0.9 })
    );
    futureMist.position.set(5.2, 1.5, 0);
    scene.add(futureMist);

    var presentLotus = ns.Three.createLotusMesh(1.1, 0xFFE28A);
    presentLotus.position.set(0, 0.1, 0);
    scene.add(presentLotus);

    var lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xFFF4D2, emissive: 0xE6A835, emissiveIntensity: 0.72 })
    );
    lantern.position.set(0, 1.65, 0);
    scene.add(lantern);

    var lanternGlow = ns.Three.createGlowSprite('#FFE28A', 3.4, 0.5);
    lanternGlow.position.copy(lantern.position);
    scene.add(lanternGlow);

    var fireflies = ns.Three.createAmbientParticles(80, 18, '#FFE39E');
    scene.add(fireflies);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
      update: function (dt, elapsed) {
        lantern.position.y = 1.65 + Math.sin(elapsed * 2) * 0.08;
        lanternGlow.position.y = lantern.position.y;
        presentLotus.rotation.y = elapsed * 0.25;
        pastMist.position.y = 1.5 + Math.sin(elapsed * 1.4) * 0.15;
        futureMist.position.y = 1.5 + Math.cos(elapsed * 1.4) * 0.15;
        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      }
    });

    ns.SpatialUI.addPin({ anchor: pastMist, offset: [0, 1.75, 0], side: 'top', state: 'info', shortTitle: '🌫️ Quá Khứ (Đã qua)' });
    ns.SpatialUI.addPin({ anchor: futureMist, offset: [0, 1.75, 0], side: 'top', state: 'info', shortTitle: '🌫️ Tương Lai (Chưa tới)' });

    var activePin = null;

    function returnToPresent() {
      if (step >= pulls.length) return;
      var cur = pulls[step];
      ns.Audio.chime();
      ns.SpatialUI.showFeedback('<strong style="color:var(--sage)">✓ Tỉnh thức:</strong> ' + cur.fix, 4600);
      pastMist.material.opacity = Math.max(0.08, pastMist.material.opacity - 0.16);
      futureMist.material.opacity = Math.max(0.08, futureMist.material.opacity - 0.16);
      lanternGlow.scale.setScalar(3.4 + (step + 1) * 0.85);
      step++;
      syncSpatial();
    }

    function syncSpatial() {
      ns.SpatialUI.setStageProgress('Đã gom tâm: ' + step + '/4', step >= pulls.length);
      if (step >= pulls.length) {
        ns.SpatialUI.updatePin(activePin, {
          anchor: lantern,
          offset: [0, 1.0, 0],
          side: 'top',
          state: 'done',
          badge: 'Nhất Dạ Hiền Giả',
          shortTitle: '🕯️ Ánh Sáng Hiện Tại',
          title: 'An trú trọn vẹn trong Hiện Tại!',
          desc: 'Quá khứ không truy tìm, tương lai không ước vọng — chỉ sống trọn vẹn trong từng phút giây hiện tại.'
        });
        ns.Audio.bell(264, 4.0);
        var isNew = ns.State.unlockCard('kinh-nhat-da-hien-gia');
        renderCardReveal('nd-reveal', 'kinh-nhat-da-hien-gia', isNew);
        ns.SpatialUI.showCompletePill(hudEl, '🕯️ Ánh sáng Hiện Tại bừng sáng!', 'Thực hành lại', function () {
          mountNhatDaHienGia(hudEl);
        });
        return;
      }

      var cur = pulls[step];
      var anchor = cur.sideKey === 'past' ? pastMist : cur.sideKey === 'future' ? futureMist : lantern;
      var side = cur.sideKey === 'past' ? 'right' : cur.sideKey === 'future' ? 'left' : 'top';
      var cfg = {
        anchor: anchor,
        offset: [0, cur.sideKey === 'present' ? 0.95 : 0.2, 0],
        side: side,
        state: 'active',
        badge: 'Lực kéo từ ' + cur.side + ' (' + (step + 1) + '/4)',
        title: cur.text,
        desc: '',
        actionLabel: '🕯️ Trở về Hiện Tại — Ngay Lúc Này',
        actionSage: true,
        hint: 'Chạm trực tiếp vào Ngọn Đèn Hiện Tại ở giữa hoặc bấm nút',
        onAction: returnToPresent
      };
      if (!activePin) activePin = ns.SpatialUI.addPin(cfg);
      else ns.SpatialUI.updatePin(activePin, cfg);
    }

    ns.SpatialUI.bindMeshInteractions(camera, orbit, function () {
      if (step >= pulls.length) return [];
      return [
        { mesh: lantern, onClick: returnToPresent },
        { mesh: presentLotus, onClick: returnToPresent }
      ];
    });

    syncSpatial();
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
