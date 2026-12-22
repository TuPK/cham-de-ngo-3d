(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function mount(hudEl) {
    var step = 0;
    var history = [];
    var totalKarma = 0;
    var keyHandler = null;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, {
      theta: 0.25, phi: 1.18, radius: 10.5, target: [0, 1.5, 0], autoRotate: true, autoRotateSpeed: 0.12
    });

    // Reflective tranquil base
    var mirrorBase = new THREE.Mesh(
      new THREE.CircleGeometry(28, 40),
      new THREE.MeshStandardMaterial({ color: isDark ? 0x17202C : 0x97BFC6, roughness: 0.25, metalness: 0.35 })
 );
    mirrorBase.rotation.x = -Math.PI / 2;
    mirrorBase.position.y = -0.2;
    scene.add(mirrorBase);

    // Articulated 3D Glowing Butterfly
    var butterfly = new THREE.Group();
    var body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.04, 0.85, 8),
      new THREE.MeshStandardMaterial({ color: 0x3D2D23, roughness: 0.6 })
 );
    body.rotation.x = Math.PI / 2;
    butterfly.add(body);

    var wingMat = new THREE.MeshStandardMaterial({
      color: 0xEEAA55,
      emissive: 0x8A4B10,
      emissiveIntensity: 0.42,
      roughness: 0.3,
      side: THREE.DoubleSide
    });

    function makeWingPivot(side) {
      var pivot = new THREE.Group();
      var upper = new THREE.Mesh(new THREE.CircleGeometry(0.65, 16), wingMat);
      upper.scale.set(1.15, 0.82, 1);
      upper.position.set(side * 0.56, 0.18, 0.15);
      upper.rotation.x = -Math.PI / 2;
      var lower = new THREE.Mesh(new THREE.CircleGeometry(0.45, 14), wingMat);
      lower.position.set(side * 0.42, 0.08, -0.35);
      lower.rotation.x = -Math.PI / 2;
      pivot.add(upper, lower);
      return pivot;
    }

    var leftWing = makeWingPivot(-1);
    var rightWing = makeWingPivot(1);
    butterfly.add(leftWing, rightWing);
    butterfly.position.set(0, 2.3, 0);
    scene.add(butterfly);

    // 3D Karma Constellation Group
    var constellation = new THREE.Group();
    scene.add(constellation);
    var nodePositions = [];
    var nodeMeshes = [];

    var dust = ns.Three.createAmbientParticles(80, 20, '#FFD88A');
    scene.add(dust);

    function addKarmaNode(idx, karmaVal) {
      var angle = (idx / 5) * Math.PI * 1.8 - 1.2;
      var radius = 2.6 + idx * 0.35;
      var pos = new THREE.Vector3(Math.cos(angle) * radius, 0.8 + idx * 0.62, Math.sin(angle) * radius);
      nodePositions.push(pos);

      var col = karmaVal > 0 ? 0x6EC29C : 0xD95C54;
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 18, 18),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.25 })
 );
      orb.position.copy(pos);
      constellation.add(orb);
      nodeMeshes.push(orb);

      // Ring halo around node
      var halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.03, 8, 24),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.65 })
 );
      halo.position.copy(pos);
      halo.rotation.x = Math.PI / 2;
      constellation.add(halo);

      // Connect previous node with curved glowing 3D filament
      if (nodePositions.length >= 2) {
        var prev = nodePositions[nodePositions.length - 2];
        var mid = prev.clone().lerp(pos, 0.5);
        mid.y += 0.65;
        var curve = new THREE.CatmullRomCurve3([prev, mid, pos]);
        var tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.045, 8, false),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45 })
 );
        constellation.add(tube);
      }
    }

    function choose(dir) {
      var story = ns.Data.butterflyStory;
      if (step >= story.length) return;
      var s = story[step];
      var pick = dir === 'left' ? s.left : s.right;
      ns.Audio.wood();
      totalKarma += pick.karma;
      history.push({ scene: s, pick: pick });
      addKarmaNode(step, pick.karma);

      // Shift butterfly wing tint gently with karma
      wingMat.color.setHex(totalKarma >= 0 ? 0xF0B25A : 0xC9675B);

      var cardEl = document.getElementById('bf-card');
      if (cardEl) {
        cardEl.style.transform = dir === 'left' ? 'translateX(-70px) rotate(-5deg)' : 'translateX(70px) rotate(5deg)';
        cardEl.style.opacity = '0';
      }
      step++;
      setTimeout(renderHUD, 220);
    }

    keyHandler = function (e) {
      if (step >= ns.Data.butterflyStory.length) return;
      if (e.key === 'ArrowLeft') choose('left');
      if (e.key === 'ArrowRight') choose('right');
    };
    document.addEventListener('keydown', keyHandler);

    function renderHUD() {
      var story = ns.Data.butterflyStory;
      if (step < story.length) {
        var s = story[step];
        hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<span class="glass-pill">🦋 Cảnh ' + (step + 1) + ' / ' + story.length + ' • Dùng chuột hoặc phím ← / →</span>' +
 '</div>' +
 '<div class="reigns-float hud-interactive">' +
 '<div class="reigns-card" id="bf-card">' +
 '<div style="font-size:2.2rem;margin-bottom:4px">' + s.emoji + '</div>' +
 '<div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--accent);letter-spacing:0.07em;margin-bottom:6px">' + s.time + '</div>' +
 '<h3 style="font-family:var(--font-serif);font-size:1.28rem;line-height:1.3;margin-bottom:7px">' + s.title + '</h3>' +
 '<p style="font-size:0.88rem;color:var(--ink-muted)">' + s.desc + '</p>' +
 '</div>' +
 '<div class="reigns-choices">' +
 '<button class="choice-btn" id="pick-left"><div style="font-size:0.72rem;color:var(--ink-soft);font-weight:700">← QUẸT TRÁI</div><div style="font-weight:600;font-size:0.88rem">' + s.left.label + '</div></button>' +
 '<button class="choice-btn" id="pick-right"><div style="font-size:0.72rem;color:var(--ink-soft);font-weight:700">QUẸT PHẢI →</div><div style="font-weight:600;font-size:0.88rem">' + s.right.label + '</div></button>' +
 '</div>' +
 '</div>';

        document.getElementById('btn-back-hub').addEventListener('click', function () { ns.App.navigate('hub'); });
        document.getElementById('pick-left').addEventListener('click', function () { choose('left'); });
        document.getElementById('pick-right').addEventListener('click', function () { choose('right'); });
      } else {
        // Ending: Pull camera back to admire the full 3D Karma Constellation!
        orbit.flyTo({ radius: 13.5, phi: 1.02, target: [0, 2.0, 0] });
        ns.Audio.bell(248, 3.8);
        var isNew = ns.State.unlockCard('phap-cu-nhan-duyen');
        var card = ns.Data.dharmaCards['phap-cu-nhan-duyen'];

        var mapItems = history.map(function (h, i) {
          return '<div style="padding:10px;border-radius:10px;background:var(--surface-subtle);border-left:3px solid ' + (h.pick.karma > 0 ? 'var(--sage)' : 'var(--danger)') + ';font-size:0.8rem">' +
 '<div style="font-weight:700;color:var(--accent)">' + (i + 1) + '. ' + h.pick.tag + '</div>' +
 '<div style="margin:2px 0"><strong>Chọn:</strong> ' + h.pick.short + '</div>' +
 '<div style="color:var(--ink-muted)">↳ ' + h.pick.effect + '</div>' +
 '</div>';
        }).join('');

        hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<span class="glass-pill">✨ Kéo màn hình để xoay Chòm Sao Sợi Chỉ Nhân Duyên</span>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.28rem">' + (totalKarma >= 4 ? 'Một ngày nhẹ nhõm & sáng trong' : totalKarma >= 0 ? 'Giằng co giữa phản xạ & tỉnh thức' : 'Cơn bão tự lớn lên từ từng phản ứng') + '</h3>' +
 '<div style="display:flex;flex-direction:column;gap:8px">' + mapItems + '</div>' +
 '<button class="btn btn-primary" id="btn-bf-replay">Chơi lại & thử ngã rẽ khác</button>' +
 '</div>' +
 '<div class="bottom-bar">' +
 '<div class="dharma-toast-card hud-interactive">' +
 '<div class="dharma-label">✨ Kệ Pháp Cú mở khóa' + (isNew ? ' • Thẻ kinh mới!' : '') + '</div>' +
 '<div class="dharma-quote">“' + card.quote + '”</div>' +
 '<div class="dharma-source">— ' + card.source + '</div>' +
 '<div class="dharma-explain">' + card.explain + '</div>' +
 '</div>' +
 '</div>';

        document.getElementById('btn-back-hub').addEventListener('click', function () { ns.App.navigate('hub'); });
        document.getElementById('btn-bf-replay').addEventListener('click', function () { mount(hudEl); });
      }
    }

    renderHUD();

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        mirrorBase.material.color.setHex(dark ? 0x17202C : 0x97BFC6);
      },
      update: function (dt, elapsed) {
        var flap = Math.sin(elapsed * 11) * 0.65;
        leftWing.rotation.z = flap;
        rightWing.rotation.z = -flap;
        butterfly.position.x = Math.cos(elapsed * 0.7) * 2.1;
        butterfly.position.z = Math.sin(elapsed * 0.7) * 2.1;
        butterfly.position.y = 2.4 + Math.sin(elapsed * 2.2) * 0.35;
        butterfly.rotation.y = -elapsed * 0.7;

        nodeMeshes.forEach(function (orb, i) {
          orb.scale.setScalar(1 + Math.sin(elapsed * 2.5 + i) * 0.08);
        });
        ns.Three.animateAmbientParticles(dust, dt, elapsed);
      },
      cleanup: function () {
        if (keyHandler) document.removeEventListener('keydown', keyHandler);
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['canh-buom'] = { mount: mount };
})(window);
