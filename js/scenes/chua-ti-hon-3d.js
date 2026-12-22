(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function toon(color, opts) {
    return ns.Three.createToonMat(color, opts);
  }
  function out(mesh, f, col) {
    return ns.Three.addOutline(mesh, f || 1.05, col !== undefined ? col : 0x3D2922);
  }

  function mount(hudEl) {
    var items = ns.Data.templeItems;
    var activeId = items[0].id;
    var bellSwing = 0;
    var bellVel = 0;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);
    var orbit = ns.Three.createOrbit(camera, {
      theta: 0.36, phi: 1.06, radius: 13.8, minRadius: 3.6, maxRadius: 24, target: [0, 1.5, 0]
    });

    var pickTargets = [];
    var pulseRings = [];

    function registerHotspot(meshOrGroup, id, name, ringPos) {
      meshOrGroup.traverse(function (child) {
        if (child.isMesh && !child.userData.isOutline) child.userData = { hotspotId: id, name: name };
      });
      pickTargets.push(meshOrGroup);

      if (ringPos) {
        var r = new THREE.Mesh(
          new THREE.RingGeometry(0.32, 0.44, 24),
          new THREE.MeshBasicMaterial({ color: 0xFFCA48, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
        );
        r.position.fromArray(ringPos);
        r.rotation.x = -Math.PI / 2;
        r.userData = { phase: Math.random() * 6 };
        scene.add(r);
        pulseRings.push(r);
      }
    }

    // ===== LUSH CHIBI GRASSY COURTYARD ISLAND =====
    var grassMat = toon(isDark ? 0x2F523A : 0x8ED86A, { steps: 3 });
    var courtyard = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 9.6, 0.72, 36), grassMat);
    courtyard.position.y = -0.36;
    courtyard.receiveShadow = true;
    out(courtyard, 1.018, 0x3A5E34);
    scene.add(courtyard);

    // Cream sandstone inner courtyard paving
    var innerPlaza = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.4, 0.12, 28), toon(0xF6E8CC, { steps: 2 }));
    innerPlaza.position.y = 0.02;
    innerPlaza.receiveShadow = true;
    scene.add(innerPlaza);

    // Cute colorful wildflowers, pebbles & bushes framing the yard
    var flowers = ns.Sculpt.buildWildflowerCluster(34, 4.6, 8.2);
    flowers.position.y = 0.02;
    scene.add(flowers);

    var sakuraL = ns.Sculpt.buildOrganicTree({ scale: 1.08, leafColor: 0xFFAEC8 });
    sakuraL.position.set(-6.2, 0, -2.4);
    var bodhiR = ns.Sculpt.buildOrganicTree({ scale: 1.15, leafColor: 0x7ED86E, isBodhi: true });
    bodhiR.position.set(6.0, 0, -2.8);
    var sakuraBack = ns.Sculpt.buildOrganicTree({ scale: 0.92, leafColor: 0xFFE27C, isBodhi: true });
    sakuraBack.position.set(-3.2, 0, -5.6);
    var greenBack = ns.Sculpt.buildOrganicTree({ scale: 0.95, leafColor: 0x6EC864 });
    greenBack.position.set(3.4, 0, -5.8);
    scene.add(sakuraL, bodhiR, sakuraBack, greenBack);

    var bush1 = ns.Sculpt.buildChibiShrub(0.75, 0x6EC85E);
    bush1.position.set(-5.2, 0, 3.6);
    var bush2 = ns.Sculpt.buildChibiShrub(0.72, 0xFFB4CC);
    bush2.position.set(5.4, 0, 3.8);
    scene.add(bush1, bush2);

    // Stepping stone path leading to the main hall
    for (var stIdx = 0; stIdx < 4; stIdx++) {
      var stone = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.08, 12), toon(0xFFF4E0, { steps: 2 }));
      stone.position.set((stIdx % 2 === 0 ? -0.14 : 0.14), 0.06, 2.8 + stIdx * 0.95);
      out(stone, 1.06, 0x6A584A);
      scene.add(stone);
    }

    // Floating marshmallow clouds above the temple
    for (var cl = 0; cl < 4; cl++) {
      var cloud = ns.Three.createCloudMesh();
      cloud.position.set(-9 + cl * 6, 7.6 + (cl % 2) * 1.1, -6.5 + (cl % 2) * 2.5);
      cloud.scale.setScalar(0.85 + (cl % 2) * 0.25);
      scene.add(cloud);
    }

    // ===== MAIN CHIBI PAGODA HALL (Back-Center) =====
    var hallBase = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.48, 3.9), toon(0xEEDDC2, { steps: 2 }));
    hallBase.position.set(0, 0.24, -2.0);
    hallBase.receiveShadow = true;
    out(hallBase, 1.022, 0x3D2922);
    scene.add(hallBase);

    var backWall = new THREE.Mesh(new THREE.BoxGeometry(5.1, 2.7, 0.28), toon(0xFFF7E8, { steps: 2 }));
    backWall.position.set(0, 1.8, -3.55);
    out(backWall, 1.025, 0x3D2922);
    scene.add(backWall);

    var pillarMat = toon(0xD4523A, { steps: 3 });
    [[-2.2, -0.4], [2.2, -0.4], [-2.2, -3.4], [2.2, -3.4]].forEach(function (p) {
      var pil = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.8, 12), pillarMat);
      pil.position.set(p[0], 1.84, p[1]);
      pil.castShadow = true;
      out(pil, 1.06, 0x3D2922);
      scene.add(pil);
    });

    var roofMat = toon(0xDF6A46, { steps: 3 });
    var roof1 = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.38, 4), roofMat);
    roof1.position.set(0, 3.88, -1.9);
    roof1.rotation.y = Math.PI / 4;
    roof1.scale.set(1.06, 1, 0.84);
    roof1.castShadow = true;
    out(roof1, 1.028, 0x3D2922);
    var roof2 = new THREE.Mesh(new THREE.ConeGeometry(2.85, 1.18, 4), roofMat);
    roof2.position.set(0, 4.86, -1.9);
    roof2.rotation.y = Math.PI / 4;
    roof2.scale.set(1.06, 1, 0.84);
    out(roof2, 1.032, 0x3D2922);
    var roofFinial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), toon(0xF7CA52, { steps: 2 }));
    roofFinial.position.set(0, 5.52, -1.9);
    out(roofFinial, 1.08, 0x3D2922);
    scene.add(roof1, roof2, roofFinial);

    // ===== HOTSPOT 1: TƯỢNG ĐỨC PHẬT (CHIBI!) =====
    var buddhaObj = ns.Sculpt.buildBuddhaStatue({ role: 'shakyamuni', scale: 0.72 });
    var buddhaGroup = buddhaObj.group;
    buddhaGroup.position.set(0, 0.50, -1.9);
    scene.add(buddhaGroup);
    registerHotspot(buddhaGroup, 'tuong-phat', 'Tượng Đức Phật', null);

    // ===== HOTSPOT 2: CHỮ VẠN (卍) =====
    var vanTex = ns.Three.createSymbolTexture('卍', '#FFF8EB', '#C84E32');
    var vanBadge = new THREE.Mesh(
      new THREE.CircleGeometry(0.24, 24),
      new THREE.MeshBasicMaterial({ map: vanTex, side: THREE.DoubleSide })
    );
    vanBadge.position.set(0, 1.72, -1.28);
    scene.add(vanBadge);
    registerHotspot(vanBadge, 'chu-van', 'Chữ Vạn (卍)', null);

    // ===== HOTSPOT 3: BÀN TAY BẮT ẤN =====
    var mudraGroup = new THREE.Group();
    mudraGroup.position.set(-0.56, 1.52, -1.28);
    var mudraOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 14, 14),
      toon(0xFFE07C, { emissive: 0xF5A824, emissiveIntensity: 0.5 })
    );
    out(mudraOrb, 1.08, 0x6E4212);
    var mudraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.03, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0xFFE899 })
    );
    mudraGroup.add(mudraOrb, mudraRing);
    scene.add(mudraGroup);
    registerHotspot(mudraGroup, 'bat-an', 'Bàn Tay Bắt Ấn', null);

    // ===== COZY CHIBI LITTLE MONK + TREE STUMP + 2 CHICKS IN COURTYARD =====
    var stumpCorner = ns.Sculpt.buildChibiTreeStump(0.58);
    stumpCorner.position.set(-2.35, 0.02, 2.75);
    scene.add(stumpCorner);
    var littleMonk = ns.Sculpt.buildHumanOrMonk({ monk: true, seated: true, scale: 0.72 });
    littleMonk.position.set(-2.35, 0.39, 2.75);
    littleMonk.rotation.y = 0.45;
    scene.add(littleMonk);

    var chick1 = ns.Sculpt.buildChibiChick(0.75);
    chick1.position.set(-1.35, 0.06, 3.25);
    chick1.rotation.y = -0.35;
    scene.add(chick1);
    var chick2 = ns.Sculpt.buildChibiChick(0.68);
    chick2.position.set(-0.82, 0.06, 3.05);
    chick2.rotation.y = -0.9;
    scene.add(chick2);

    var leaves = ns.Sculpt.buildFloatingLeaves(12, 4.8);
    scene.add(leaves);

    // ===== HOTSPOT 4: LƯ HƯƠNG & NÉN NHANG =====
    var incenseGroup = new THREE.Group();
    incenseGroup.position.set(0, 0, 1.35);
    var burner = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.44, 0.72, 18), toon(0x9A6A46, { steps: 3 }));
    burner.position.y = 0.46;
    burner.castShadow = true;
    out(burner, 1.05, 0x3D2922);
    var ash = new THREE.Mesh(new THREE.CircleGeometry(0.48, 16), toon(0xDFD4C4));
    ash.rotation.x = -Math.PI / 2; ash.position.y = 0.84;
    incenseGroup.add(burner, ash);

    for (var st = -1; st <= 1; st++) {
      var stick = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.58, 6), toon(0xA84E32));
      stick.position.set(st * 0.14, 1.12, 0);
      stick.rotation.z = st * 0.08;
      var ember = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), new THREE.MeshBasicMaterial({ color: 0xFF6A2A }));
      ember.position.set(st * 0.12, 1.41, 0);
      incenseGroup.add(stick, ember);
    }
    scene.add(incenseGroup);
    registerHotspot(incenseGroup, 'nhang', 'Lư Hương & Nén Nhang', [0, 0.08, 1.35]);

    var smokes = [];
    for (var sm = 0; sm < 12; sm++) {
      var sp = new THREE.Mesh(
        new THREE.SphereGeometry(0.09 + Math.random() * 0.07, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.4 })
      );
      sp.position.set((Math.random() - 0.5) * 0.25, 1.5 + Math.random() * 1.4, 1.35);
      sp.userData = { phase: Math.random() * 6 };
      scene.add(sp);
      smokes.push(sp);
    }

    // ===== HOTSPOT 5: ĐẠI HỒNG CHUNG =====
    var bellPav = new THREE.Group();
    bellPav.position.set(-3.9, 0, 0.6);
    var bRoof = new THREE.Mesh(new THREE.ConeGeometry(1.68, 0.88, 4), roofMat);
    bRoof.position.y = 3.05; bRoof.rotation.y = Math.PI / 4;
    out(bRoof, 1.04, 0x3D2922);
    [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(function (c) {
      var p = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 2.7, 8), pillarMat);
      p.position.set(c[0], 1.35, c[1]);
      out(p, 1.08, 0x3D2922);
      bellPav.add(p);
    });
    var bellPivot = new THREE.Group();
    bellPivot.position.set(0, 2.55, 0);
    var bellMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.56, 1.05, 18), toon(0x5E8272, { steps: 3 }));
    bellMesh.position.y = -0.7;
    bellMesh.castShadow = true;
    out(bellMesh, 1.05, 0x263830);
    bellPivot.add(bellMesh);
    bellPav.add(bRoof, bellPivot);
    scene.add(bellPav);
    registerHotspot(bellPav, 'chuong', 'Đại Hồng Chung', [-3.9, 0.08, 0.6]);

    // ===== HOTSPOT 6: HỒ HOA SEN =====
    var pondGroup = new THREE.Group();
    pondGroup.position.set(3.6, 0, 2.0);
    var pondWater = new THREE.Mesh(new THREE.CylinderGeometry(1.82, 1.82, 0.16, 28), toon(0x6ED4D8, { steps: 2 }));
    pondWater.position.y = 0.06;
    var pondRim = new THREE.Mesh(new THREE.TorusGeometry(1.84, 0.16, 10, 32), toon(0xD8C6B2, { steps: 2 }));
    pondRim.rotation.x = Math.PI / 2; pondRim.position.y = 0.1;
    out(pondRim, 1.04, 0x4A3C34);
    var l1 = ns.Three.createLotusMesh(0.58, 0xFF9EB8); l1.position.set(-0.42, 0.18, -0.2);
    var l2 = ns.Three.createLotusMesh(0.46, 0xFFE28A); l2.position.set(0.62, 0.18, 0.45);
    pondGroup.add(pondWater, pondRim, l1, l2);
    scene.add(pondGroup);
    registerHotspot(pondGroup, 'hoa-sen', 'Hồ Hoa Sen', [3.6, 0.08, 2.0]);

    // ===== HOTSPOT 7: NGỌN ĐÈN TRÍ TUỆ =====
    var lanternGroup = ns.Sculpt.buildLanternPillar(3.4, -1.6, '#FFE478');
    var lanternLight = new THREE.PointLight(0xFFCC66, 1.2, 12);
    lanternLight.position.set(3.4, 2.2, -1.6);
    scene.add(lanternGroup, lanternLight);
    registerHotspot(lanternGroup, 'den-dau', 'Ngọn Đèn Trí Tuệ', [3.4, 0.08, -1.6]);

    var fireflies = ns.Three.createAmbientParticles(70, 18, '#FFE888');
    scene.add(fireflies);

    // HUD
    hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<button class="hud-btn hud-interactive" id="btn-overview">🔭 Toàn cảnh chùa</button>' +
 '<span class="glass-pill" id="temple-prog">Đã chạm: 0 / 7 vật thể</span>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive">' +
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">05. Ngôi Chùa Tí Hon</h3>' +
 '<p style="font-size:0.81rem;color:var(--ink-muted)">Xoay mô hình & bấm trực tiếp vào từng vật thể (hoặc chọn thẻ dưới đây) để nghe chúng tự giải ảo mê tín:</p>' +
 '<div class="chip-wrap" id="temple-chips"></div>' +
 '<div id="temple-story" style="margin-top:6px"></div>' +
 '</div>' +
 '<div class="bottom-bar"><div id="temple-reveal-slot"></div></div>';

    document.getElementById('btn-back-hub').addEventListener('click', function () { ns.App.navigate('hub'); });
    document.getElementById('btn-overview').addEventListener('click', function () {
      orbit.flyTo({ target: [0, 1.5, 0], theta: 0.36, phi: 1.06, radius: 13.8 });
    });

    function selectHotspot(id, flyCamera) {
      activeId = id;
      ns.State.markTempleItem(id);
      if (id === 'chuong') {
        ns.Audio.bell(210, 4.2);
        bellVel = 2.6;
      } else if (id === 'hoa-sen') {
        ns.Audio.drop();
      } else {
        ns.Audio.wood();
      }

      var item = items.filter(function (x) { return x.id === id; })[0];
      if (flyCamera && item && item.focus) orbit.flyTo(item.focus);

      var seen = ns.State.get().templeSeen || [];
      document.getElementById('temple-prog').textContent = 'Đã chạm: ' + seen.length + ' / ' + items.length + ' vật thể';

      var chipsEl = document.getElementById('temple-chips');
      chipsEl.innerHTML = items.map(function (it) {
        var isSeen = seen.indexOf(it.id) !== -1;
        return '<button class="chip-btn' + (isSeen ? ' seen' : '') + (it.id === activeId ? ' active' : '') + '" data-id="' + it.id + '">' + (isSeen ? '✓ ' : '') + it.name + '</button>';
      }).join('');
      chipsEl.querySelectorAll('.chip-btn').forEach(function (b) {
        b.addEventListener('click', function () { selectHotspot(b.getAttribute('data-id'), true); });
      });

      document.getElementById('temple-story').innerHTML =
 '<div style="font-size:0.72rem;text-transform:uppercase;color:var(--accent);font-weight:700;letter-spacing:0.07em;margin-bottom:4px">Vật thể lên tiếng</div>' +
 '<h4 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:8px">' + item.name + '</h4>' +
 '<div style="padding:10px 12px;border-radius:10px;background:var(--accent-soft);font-size:0.82rem;margin-bottom:10px"><strong>🤔 ' + item.myth + '</strong></div>' +
 '<p style="font-size:0.86rem;line-height:1.58;margin-bottom:10px">' + item.truth + '</p>' +
 '<blockquote style="border-left:3px solid var(--gold);padding-left:10px;font-family:var(--font-serif);font-style:italic;color:var(--ink-muted);font-size:0.9rem">“' + item.quote + '”</blockquote>';

      if (seen.length >= items.length) {
        var isNew = ns.State.unlockCard('giai-ao-chua-ti-hon');
        if (isNew) ns.Audio.bell(264, 4.2);
        var card = ns.Data.dharmaCards['giai-ao-chua-ti-hon'];
        document.getElementById('temple-reveal-slot').innerHTML =
 '<div class="dharma-toast-card hud-interactive">' +
 '<div class="dharma-label">✨ Đã giải mã trọn vẹn 7 biểu tượng chùa' + (isNew ? ' • Mở khóa thẻ kinh mới!' : '') + '</div>' +
 '<div class="dharma-quote">“' + card.quote + '”</div>' +
 '<div class="dharma-source">— ' + card.source + '</div>' +
 '<div class="dharma-explain">' + card.explain + '</div>' +
 '</div>';
      }
    }

    var dom = ns.Three.getDomElement();
    var hoverLabel = document.getElementById('hover-label');

    function onMove(e) {
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0 && hits[0].object.userData.hotspotId) {
        dom.style.cursor = 'pointer';
        hoverLabel.style.display = 'block';
        hoverLabel.style.left = e.clientX + 'px';
        hoverLabel.style.top = e.clientY + 'px';
        hoverLabel.textContent = '✨ ' + hits[0].object.userData.name + ' — Bấm để nghe';
      } else {
        dom.style.cursor = 'grab';
        hoverLabel.style.display = 'none';
      }
    }

    function onClick(e) {
      if (orbit.wasDrag()) return;
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0 && hits[0].object.userData.hotspotId) {
        selectHotspot(hits[0].object.userData.hotspotId, true);
      }
    }

    dom.addEventListener('pointermove', onMove);
    dom.addEventListener('click', onClick);

    selectHotspot(activeId, false);

    ns.Three.setActiveController({
      scene: scene, camera: camera, orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        courtyard.material.color.setHex(dark ? 0x2F523A : 0x8ED86A);
      },
      update: function (dt, elapsed) {
        var acc = -12 * bellSwing - 1.6 * bellVel;
        bellVel += acc * dt;
        bellSwing += bellVel * dt;
        bellPivot.rotation.z = bellSwing;

        chick1.position.y = 0.06 + Math.abs(Math.sin(elapsed * 3.2)) * 0.11;
        chick2.position.y = 0.06 + Math.abs(Math.sin(elapsed * 2.8 + 1.4)) * 0.14;
        littleMonk.scale.set(0.72, 0.72 + Math.sin(elapsed * 1.5) * 0.015, 0.72);

        if (leaves.userData.leaves) {
          leaves.userData.leaves.forEach(function (lf) {
            var u = lf.userData;
            lf.position.y = u.baseY + Math.sin(elapsed * u.speed + u.phase) * 0.35;
            lf.rotation.z += dt * 0.6;
          });
        }

        smokes.forEach(function (sp) {
          sp.position.y += dt * 0.35;
          sp.position.x = Math.sin(elapsed * 1.4 + sp.userData.phase) * 0.18;
          sp.material.opacity = Math.max(0, 0.42 * (1 - (sp.position.y - 1.45) / 1.9));
          if (sp.position.y > 3.3) sp.position.y = 1.45;
        });

        lanternLight.intensity = 1.15 + Math.sin(elapsed * 9) * 0.18;
        mudraRing.rotation.z = elapsed * 0.8;
        l1.rotation.y += dt * 0.2;
        l2.rotation.y -= dt * 0.18;

        pulseRings.forEach(function (pr) {
          var t = ((elapsed * 0.7 + pr.userData.phase) % 2) / 2;
          pr.scale.setScalar(0.9 + t * 0.85);
          pr.material.opacity = (1 - t) * 0.8;
        });

        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      },
      cleanup: function () {
        dom.removeEventListener('pointermove', onMove);
        dom.removeEventListener('click', onClick);
        hoverLabel.style.display = 'none';
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['chua-ti-hon'] = { mount: mount };
})(window);
