(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function toon(color, opts) {
    return ns.Three.createToonMat(color, opts);
  }
  function out(mesh, f, col) {
    return ns.Three.addOutline(mesh, f || 1.05, col !== undefined ? col : 0x3D2922);
  }

  function mount(hudEl) {
    var activeTab = 'all';
    var searchQuery = '';
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 240);
    var isDark = ns.State.get().theme === 'dark';
    var lights = ns.Three.createZenLighting(scene, isDark);

    var orbit = ns.Three.createOrbit(camera, {
      theta: 0.42,
      phi: 0.96,
      radius: 39.5,
      minRadius: 5.5,
      maxRadius: 42.0,
      minPhi: 0.38,
      maxPhi: 1.40,
      target: [0, 1.0, 0],
      autoRotate: true,
      autoRotateSpeed: 0.055
    });

    var starfield = ns.Three.createStarfield(1600, 110);
    starfield.visible = isDark;
    scene.add(starfield);

    // ===== 1. SHIMMERING PASTEL STORYBOOK WATER =====
    var waterBump = ns.Three.getWaterBumpTexture();
    var waterGeo = new THREE.CircleGeometry(72, 72);
    waterGeo.rotateX(-Math.PI / 2);
    var waterMat = toon(isDark ? 0x223858 : 0x7ED8D4, {
      steps: 3,
      transparent: true,
      opacity: 0.94
    });
    var water = new THREE.Mesh(waterGeo, waterMat);
    water.position.y = -0.14;
    water.receiveShadow = true;
    scene.add(water);

    // Soft foam ring around central island
    var foamRing = new THREE.Mesh(
      new THREE.RingGeometry(3.45, 3.85, 64),
      new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    foamRing.rotation.x = -Math.PI / 2;
    foamRing.position.y = -0.10;
    scene.add(foamRing);

    // ===== 2. CENTRAL CHIBI ZEN SANCTUARY (TREE STUMP + CHIBI MONK + CHICKS + LEAVES) =====
    var heroIsland = new THREE.Group();
    scene.add(heroIsland);

    // Lush plump grass base mound
    var islandBase = new THREE.Mesh(
      new THREE.CylinderGeometry(3.45, 4.05, 0.42, 36),
      toon(0x88D464, { steps: 3 })
    );
    islandBase.position.y = 0.02;
    islandBase.receiveShadow = true;
    out(islandBase, 1.022, 0x3A5E34);
    heroIsland.add(islandBase);

    // Cozy carved Chibi tree stump right in the center (matches reference image!)
    var stump = ns.Sculpt.buildChibiTreeStump(1.06);
    stump.position.y = 0.22;
    heroIsland.add(stump);

    // Colorful wildflowers & cute stepping pebbles around the grass
    var heroFlowers = ns.Sculpt.buildWildflowerCluster(26, 1.65, 3.25);
    heroFlowers.position.y = 0.22;
    heroIsland.add(heroFlowers);

    // Two adorable plump Chibi shrubs flanking the sanctuary
    var sh1 = ns.Sculpt.buildChibiShrub(0.68, 0x6EC85E);
    sh1.position.set(-2.45, 0.22, -1.25);
    var sh2 = ns.Sculpt.buildChibiShrub(0.62, 0xFFB0C8);
    sh2.position.set(2.55, 0.22, -1.05);
    heroIsland.add(sh1, sh2);

    // Adorable Chibi Shakyamuni / Little Monk seated on the stump!
    var centerBuddhaObj = ns.Sculpt.buildBuddhaStatue({ role: 'shakyamuni', scale: 0.92 });
    centerBuddhaObj.group.position.set(0, 0.86, 0);
    heroIsland.add(centerBuddhaObj.group);
    var centerBuddha = centerBuddhaObj.group;

    // Two super-cute hopping yellow Chibi chicks beside the stump!
    var chick1 = ns.Sculpt.buildChibiChick(0.95);
    chick1.position.set(1.45, 0.28, 1.38);
    chick1.rotation.y = -0.45;
    heroIsland.add(chick1);

    var chick2 = ns.Sculpt.buildChibiChick(0.86);
    chick2.position.set(2.35, 0.28, 0.85);
    chick2.rotation.y = -1.05;
    heroIsland.add(chick2);

    // Third shy chick peeking on the left!
    var chick3 = ns.Sculpt.buildChibiChick(0.76);
    chick3.position.set(-1.68, 0.28, 1.55);
    chick3.rotation.y = 0.65;
    heroIsland.add(chick3);

    // Drifting green leaves around the sanctuary!
    var floatingLeaves = ns.Sculpt.buildFloatingLeaves(14, 3.6);
    heroIsland.add(floatingLeaves);

    // Tiny decorative glowing lantern pillars on the island edge
    var lp1 = ns.Sculpt.buildLanternPillar(-2.35, 0.55, '#FFE482');
    lp1.scale.setScalar(0.55);
    lp1.position.y = 0.22;
    var lp2 = ns.Sculpt.buildLanternPillar(2.25, -0.45, '#FFE482');
    lp2.scale.setScalar(0.55);
    lp2.position.y = 0.22;
    heroIsland.add(lp1, lp2);

    // ===== 3. VIBRANT 360° STORYBOOK SCENERY ARCHIPELAGO =====
    var backdropGroup = new THREE.Group();
    scene.add(backdropGroup);

    var scenicSpots = [
      { ang: 0.45, dist: 19.5, r: 4.4, pagoda: true, roof: 0xDF6A46, tree: 0xFFADC8, tree2: 0x76CE66 },
      { ang: 1.52, dist: 21.0, r: 4.0, pagoda: false, tree: 0x7AD468, tree2: 0xFFE27C },
      { ang: 2.55, dist: 19.8, r: 4.6, pagoda: true, roof: 0x52B29C, tree: 0x72CC62, tree2: 0xFFAEC8 },
      { ang: 3.55, dist: 21.5, r: 4.2, pagoda: false, tree: 0xFFB8CE, tree2: 0x86DA6E },
      { ang: 4.60, dist: 20.2, r: 4.5, pagoda: true, roof: 0xE89838, tree: 0x6EC864, tree2: 0xFFE074 },
      { ang: 5.58, dist: 20.8, r: 4.0, pagoda: false, tree: 0x9AD872, tree2: 0xFFAEC8 }
    ];

    scenicSpots.forEach(function (sp, idx) {
      var sg = new THREE.Group();
      sg.position.set(Math.cos(sp.ang) * sp.dist, 0, Math.sin(sp.ang) * sp.dist);
      sg.rotation.y = -sp.ang + Math.PI / 2;

      // Plump layered grass hill mound
      var hill = new THREE.Mesh(
        new THREE.CylinderGeometry(sp.r * 0.92, sp.r * 1.18, 1.35, 20),
        toon(idx % 2 === 0 ? 0x84D462 : 0x96DC72, { steps: 3 })
      );
      hill.position.y = 0.25;
      hill.receiveShadow = true;
      out(hill, 1.02, 0x3A5E34);
      sg.add(hill);

      // Cute secondary rolling bump
      var mound = new THREE.Mesh(new THREE.SphereGeometry(sp.r * 0.62, 16, 12), toon(0x9AE078, { steps: 3 }));
      mound.scale.set(1.2, 0.48, 0.95);
      mound.position.set(-sp.r * 0.35, 0.72, -sp.r * 0.28);
      out(mound, 1.03, 0x3A5E34);
      sg.add(mound);

      if (sp.pagoda) {
        var pg = ns.Sculpt.buildGrandPagoda({
          tiers: idx === 0 ? 3 : 2,
          baseRadius: 1.15,
          tierHeight: 0.95,
          roofColor: sp.roof,
          scale: 0.95
        });
        pg.position.set(0.2, 0.9, -0.35);
        sg.add(pg);
      }

      // Blooming Chibi Trees (Sakura, Emerald, Bodhi Gold)
      var t1 = ns.Sculpt.buildOrganicTree({ scale: 0.92, leafColor: sp.tree, isBodhi: sp.tree === 0xFFE27C });
      t1.position.set(-sp.r * 0.48, 0.85, 0.45);
      var t2 = ns.Sculpt.buildOrganicTree({ scale: 0.74, leafColor: sp.tree2, isBodhi: sp.tree2 === 0xFFE074 });
      t2.position.set(sp.r * 0.48, 0.85, 0.35);
      sg.add(t1, t2);

      // Colorful shrubs & wildflowers
      var f = ns.Sculpt.buildWildflowerCluster(16, 0.8, sp.r * 0.82);
      f.position.y = 0.92;
      sg.add(f);

      var sB = ns.Sculpt.buildChibiShrub(0.82, idx % 2 === 0 ? 0x6EC85E : 0xFFB0C8);
      sB.position.set(0, 0.88, sp.r * 0.56);
      sg.add(sB);

      backdropGroup.add(sg);
    });

    // Decorative Floating Marshmallow Cloud Islands with Mini Trees
    var floatIslands = [];
    for (var fi = 0; fi < 4; fi++) {
      var fa = (fi / 4) * Math.PI * 2 + 0.78;
      var ci = ns.Sculpt.buildCloudIsland(2.1, 0xFFFDF8, 0xF7CA52);
      ci.position.set(Math.cos(fa) * 26.5, 5.2 + (fi % 2) * 2.1, Math.sin(fa) * 26.5);
      var miniTree = ns.Sculpt.buildOrganicTree({ scale: 0.55, leafColor: fi % 2 === 0 ? 0xFFAEC8 : 0x7ED86E });
      miniTree.position.y = 0.18;
      ci.add(miniTree);
      scene.add(ci);
      floatIslands.push({ mesh: ci, baseY: ci.position.y, phase: fi * 1.5 });
    }

    // Scattered colorful floating lotus pads & blooming lotuses across the pond!
    var pondLotuses = [];
    var lColors = [0xFFA2BE, 0xFFE28A, 0xFFF2F6, 0xB8E6FF];
    for (var pl = 0; pl < 16; pl++) {
      var pa = (pl / 16) * Math.PI * 2 + (pl % 3) * 0.15;
      var pr = pl % 2 === 0 ? (5.2 + (pl % 3) * 0.4) : (15.4 + (pl % 2) * 1.2);
      var lt = ns.Three.createLotusMesh(0.45 + (pl % 3) * 0.12, lColors[pl % lColors.length]);
      lt.position.set(Math.cos(pa) * pr, -0.05, Math.sin(pa) * pr);
      scene.add(lt);
      pondLotuses.push({ mesh: lt, phase: pl * 0.7 });
    }

    // Smooth concentric pastel orbital tracks
    var orbitTrackInner = new THREE.Mesh(
      new THREE.RingGeometry(7.72, 7.88, 96),
      new THREE.MeshBasicMaterial({ color: 0x76D4A6, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    orbitTrackInner.rotation.x = -Math.PI / 2;
    orbitTrackInner.position.y = -0.06;
    scene.add(orbitTrackInner);

    var orbitTrackOuter = new THREE.Mesh(
      new THREE.RingGeometry(12.52, 12.68, 120),
      new THREE.MeshBasicMaterial({ color: 0xFFCA5A, transparent: true, opacity: 0.52, side: THREE.DoubleSide })
    );
    orbitTrackOuter.rotation.x = -Math.PI / 2;
    orbitTrackOuter.position.y = -0.06;
    scene.add(orbitTrackOuter);

    var rippleRings = [];
    for (var r = 0; r < 3; r++) {
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(3.8 + r * 1.5, 3.9 + r * 1.5, 64),
        new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.08;
      ring.userData.phase = r * 2.1;
      scene.add(ring);
      rippleRings.push(ring);
    }

    // ===== 4. 52 CUTE CHIBI PORTAL PEDESTALS =====
    var portals = [];
    var pickTargets = [];
    var modules = ns.Data.modules;
    var unlocked = ns.State.get().unlockedCards || [];

    var innerMods = modules.filter(function (m) { return m.vehicle === 'tieu-thua'; });
    var outerMods = modules.filter(function (m) { return m.vehicle === 'dai-thua'; });

    function placeRing(list, dist, phaseOffset) {
      var pedScale = list.length > 16 ? 0.74 : 0.92;
      list.forEach(function (mod, idx) {
        var ang = (idx / list.length) * Math.PI * 2 - Math.PI / 2 + phaseOffset;
        var px = Math.cos(ang) * dist;
        var pz = Math.sin(ang) * dist;

        var group = new THREE.Group();
        group.position.set(px, 0, pz);
        group.scale.setScalar(pedScale);
        group.userData = { moduleId: mod.id, title: mod.num + '. ' + mod.title, baseY: 0 };

        // Cute plush rounded stepping-stone cushion base
        var base = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 1.15, 0.36, 20),
          toon(mod.vehicle === 'tieu-thua' ? 0xA2E082 : 0xFFE6B8, { steps: 2 })
        );
        base.position.y = 0.08;
        base.castShadow = true;
        base.receiveShadow = true;
        out(base, 1.045, 0x3D2922);
        group.add(base);

        var doneAll = mod.cardIds.every(function (id) { return unlocked.indexOf(id) !== -1; });
        var aura = new THREE.Mesh(
          new THREE.TorusGeometry(1.0, 0.055, 10, 28),
          new THREE.MeshBasicMaterial({ color: doneAll ? 0x58D090 : mod.color, transparent: true, opacity: 0.9 })
        );
        aura.rotation.x = Math.PI / 2;
        aura.position.y = 0.30;
        group.add(aura);

        var hexStr = '#' + ('000000' + mod.color.toString(16)).slice(-6);
        var glow = ns.Three.createGlowSprite(doneAll ? '#8AE8B8' : hexStr, 2.0, 0.34);
        glow.position.y = 1.18;
        group.add(glow);

        var totem = buildModuleTotem(mod.id, mod.color);
        totem.position.y = 1.24;
        group.add(totem);

        var hitSphere = new THREE.Mesh(
          new THREE.SphereGeometry(1.22, 10, 10),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hitSphere.position.y = 1.05;
        hitSphere.userData = { moduleId: mod.id, title: mod.num + '. ' + mod.title + ' (' + (mod.stageLabel ? mod.stageLabel + ' • ' : '') + mod.canonGroup + ')' };
        group.add(hitSphere);
        pickTargets.push(hitSphere);

        scene.add(group);
        portals.push({ group: group, totem: totem, aura: aura, mod: mod, phase: idx * 0.7 + phaseOffset });
      });
    }

    placeRing(innerMods, 7.8, 0);
    placeRing(outerMods, 12.6, 0.18);

    // Puffy drifting marshmallow clouds
    var clouds = [];
    for (var c = 0; c < 10; c++) {
      var cl = ns.Three.createCloudMesh();
      var ca = (c / 10) * Math.PI * 2;
      var rad = 22.0 + (c % 3) * 4.5;
      cl.position.set(Math.cos(ca) * rad, 8.2 + (c % 3) * 1.4, Math.sin(ca) * rad);
      cl.scale.setScalar(1.0 + (c % 3) * 0.28);
      scene.add(cl);
      clouds.push({ mesh: cl, angle: ca, rad: rad });
    }

    var fireflies = ns.Three.createAmbientParticles(140, 38, '#FFE888');
    scene.add(fireflies);

    var hoverLabel = document.getElementById('hover-label');
    var hoveredId = null;
    var dom = ns.Three.getDomElement();

    var currentPage = 0;
    var wheelLockUntil = 0;

    function getDockPageSize() {
      var w = window.innerWidth;
      if (w >= 1200) return 6;
      if (w >= 900) return 4;
      if (w >= 620) return 3;
      return 2;
    }

    function normalizeVi(str) {
      return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    function getFilteredModules() {
      var qNorm = normalizeVi(searchQuery.trim());
      return modules.filter(function (m) {
        if (activeTab.indexOf('stage-') === 0) {
          if (String(m.stage) !== activeTab.slice(6)) return false;
        } else if (activeTab !== 'all' && m.vehicle !== activeTab) {
          return false;
        }
        if (qNorm) {
          var hay = normalizeVi(m.num + ' ' + m.title + ' ' + m.shortDesc + ' ' + m.canonGroup + ' ' + (m.stageLabel || ''));
          if (hay.indexOf(qNorm) === -1) return false;
        }
        return true;
      });
    }

    function renderDockItems() {
      var dockEl = hudEl.querySelector('.hub-dock');
      if (!dockEl) return;
      var filtered = getFilteredModules();
      var pageSize = getDockPageSize();
      var totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      if (currentPage >= totalPages) currentPage = totalPages - 1;
      if (currentPage < 0) currentPage = 0;

      dockEl.style.setProperty('--dock-cols', String(pageSize));

      var prevBtn = hudEl.querySelector('#hub-dock-prev');
      var nextBtn = hudEl.querySelector('#hub-dock-next');
      var pageBadge = hudEl.querySelector('#hub-dock-page');
      if (prevBtn) prevBtn.disabled = currentPage <= 0;
      if (nextBtn) nextBtn.disabled = currentPage >= totalPages - 1;
      if (pageBadge) {
        pageBadge.textContent = filtered.length > 0 ? ('Trang ' + (currentPage + 1) + '/' + totalPages) : '0/0';
      }

      if (filtered.length === 0) {
        dockEl.innerHTML = '<div class="chibi-inline-box" style="grid-column:1/-1;padding:14px 18px;font-size:0.86rem;color:var(--ink-muted);text-align:center">Không tìm thấy thế giới kinh nào khớp với “' + searchQuery.replace(/</g, '&lt;') + '”.</div>';
        return;
      }

      var pageItems = filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

      dockEl.innerHTML = pageItems.map(function (m) {
        var doneCount = m.cardIds.filter(function (id) { return unlocked.indexOf(id) !== -1; }).length;
        var badge = doneCount === m.cardIds.length ? '<span class="done-tag">✓ Đã ngộ</span>' : (doneCount > 0 ? '<span class="done-tag">' + doneCount + '/' + m.cardIds.length + '</span>' : '');
        var sTag = m.stageLabel || (m.vehicle === 'tieu-thua' ? 'Tiểu Thừa' : 'Đại Thừa');
        return '<button class="dock-item hud-interactive" data-route="' + m.id + '">' +
 '<div class="dock-top"><span>' + m.icon + ' ' + m.num + ' • ' + sTag + '</span>' + badge + '</div>' +
 '<div class="dock-title">' + m.title + '</div>' +
 '<div class="dock-desc">' + m.shortDesc + '</div>' +
 '</button>';
      }).join('');

      dockEl.querySelectorAll('.dock-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ns.Audio.wood();
          ns.App.navigate(btn.getAttribute('data-route'));
        });
        btn.addEventListener('mouseenter', function () { hoveredId = btn.getAttribute('data-route'); });
        btn.addEventListener('mouseleave', function () { hoveredId = null; });
      });
    }

    function stepDockPage(delta) {
      var filtered = getFilteredModules();
      var pageSize = getDockPageSize();
      var totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      var next = Math.max(0, Math.min(totalPages - 1, currentPage + delta));
      if (next !== currentPage) {
        currentPage = next;
        ns.Audio.wood();
        renderDockItems();
      }
    }

    function onWindowResize() {
      renderDockItems();
    }
    window.addEventListener('resize', onWindowResize);

    function renderHubHUD() {
      var totalCards = Object.keys(ns.Data.dharmaCards || {}).length;
      var stages = ns.Data.stages || [];
      var stageBtnsHtml = stages.map(function (st) {
        var cnt = modules.filter(function (m) { return m.stage === st.id; }).length;
        var key = 'stage-' + st.id;
        return '<button class="subtab-btn' + (activeTab === key ? ' active' : '') + '" data-tab="' + key + '" title="' + st.title + '">' + st.icon + ' C' + st.id + ' (' + cnt + ')</button>';
      }).join('');
      hudEl.innerHTML =
 '<div class="hub-hero">' +
 '<span class="glass-pill">🪷 ' + modules.length + ' Thế Giới • ' + totalCards + ' Kinh Điển • Lộ Trình 6 Chặng (01 → ' + modules.length + ')</span>' +
 '<h1>Đừng đọc kinh vội<br>Hãy chạm vào tâm mình trước.</h1>' +
 '<p>Tất cả <strong>' + modules.length + ' thế giới 3D</strong> đã được sắp xếp theo <strong>lộ trình 6 chặng từ Zero đến Chuyên sâu</strong>, đồng bộ với Thư Viện Giảng Giải. Chạm từng đảo hoặc lọc theo chặng bên dưới.</p>' +
 '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
 '<button class="btn btn-primary hud-interactive" id="hub-open-map">🌌 Vũ Trụ Kinh Điển (' + totalCards + ' kinh)</button>' +
 '<button class="btn btn-secondary hud-interactive" id="hub-open-karma">☸️ Bánh Xe Nhân Quả & Luân Hồi</button>' +
 '</div>' +
 '</div>' +
 '<div class="hub-dock-wrap">' +
 '<div class="hub-dock-tabs hud-interactive" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
 '<div class="subtabs">' +
 '<button class="subtab-btn' + (activeTab === 'all' ? ' active' : '') + '" data-tab="all">Tất cả (' + modules.length + ')</button>' +
 stageBtnsHtml +
 '<button class="subtab-btn' + (activeTab === 'tieu-thua' ? ' active' : '') + '" data-tab="tieu-thua">🌿 Tiểu Thừa (' + innerMods.length + ')</button>' +
 '<button class="subtab-btn' + (activeTab === 'dai-thua' ? ' active' : '') + '" data-tab="dai-thua">🪷 Đại Thừa (' + outerMods.length + ')</button>' +
 '</div>' +
 '<input id="hub-search-input" type="search" value="' + searchQuery.replace(/"/g, '&quot;') + '" placeholder="🔍 Tìm tên kinh hoặc game..." style="padding:5px 12px;border-radius:999px;border:1px solid var(--border);background:var(--surface-glass);color:var(--ink);font-size:0.8rem;min-width:190px;outline:none" />' +
 '<span class="glass-pill hub-page-pill" id="hub-dock-page">Trang 1/1</span>' +
 '</div>' +
 '<div class="hub-slider-row hud-interactive">' +
 '<button class="hud-btn hub-slider-btn" id="hub-dock-prev" type="button" title="Trang trước" aria-label="Trang trước">‹</button>' +
 '<div class="hub-dock"></div>' +
 '<button class="hud-btn hub-slider-btn" id="hub-dock-next" type="button" title="Trang tiếp theo" aria-label="Trang tiếp theo">›</button>' +
 '</div>' +
 '</div>';

      renderDockItems();

      document.getElementById('hub-open-map').addEventListener('click', function () {
        ns.Audio.chime();
        ns.App.navigate('ban-do-kinh');
      });

      document.getElementById('hub-open-karma').addEventListener('click', function () {
        ns.Audio.chime();
        ns.App.navigate('banh-xe-luan-hoi');
      });

      document.getElementById('hub-dock-prev').addEventListener('click', function () {
        stepDockPage(-1);
      });
      document.getElementById('hub-dock-next').addEventListener('click', function () {
        stepDockPage(1);
      });

      var dockEl = hudEl.querySelector('.hub-dock');
      if (dockEl) {
        dockEl.addEventListener('wheel', function (e) {
          var absX = Math.abs(e.deltaX);
          var absY = Math.abs(e.deltaY);
          var dominant = absX >= absY ? e.deltaX : e.deltaY;
          if (Math.abs(dominant) < 12) return;
          e.preventDefault();
          var now = Date.now();
          if (now < wheelLockUntil) return;
          wheelLockUntil = now + 260;
          stepDockPage(dominant > 0 ? 1 : -1);
        }, { passive: false });

        var touchStartX = null;
        dockEl.addEventListener('touchstart', function (e) {
          if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
        }, { passive: true });
        dockEl.addEventListener('touchend', function (e) {
          if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
          var dx = e.changedTouches[0].clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(dx) > 40) stepDockPage(dx < 0 ? 1 : -1);
        }, { passive: true });
      }

      var searchEl = document.getElementById('hub-search-input');
      if (searchEl) {
        searchEl.addEventListener('input', function () {
          searchQuery = searchEl.value;
          currentPage = 0;
          renderDockItems();
        });
      }

      hudEl.querySelectorAll('.hub-dock-tabs .subtab-btn').forEach(function (tb) {
        tb.addEventListener('click', function () {
          activeTab = tb.getAttribute('data-tab');
          currentPage = 0;
          ns.Audio.wood();
          renderHubHUD();
        });
      });
    }

    renderHubHUD();

    function onPointerMove(e) {
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0) {
        var ud = hits[0].object.userData;
        hoveredId = ud.moduleId;
        dom.style.cursor = 'pointer';
        hoverLabel.style.display = 'block';
        hoverLabel.style.left = e.clientX + 'px';
        hoverLabel.style.top = e.clientY + 'px';
        hoverLabel.textContent = ud.title + ' — Bấm để bước vào →';
        hudEl.querySelectorAll('.dock-item').forEach(function (el) {
          el.classList.toggle('hovered', el.getAttribute('data-route') === hoveredId);
        });
      } else {
        hoveredId = null;
        dom.style.cursor = 'grab';
        hoverLabel.style.display = 'none';
        hudEl.querySelectorAll('.dock-item').forEach(function (el) { el.classList.remove('hovered'); });
      }
    }

    function onClick(e) {
      if (orbit.wasDrag()) return;
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0) {
        ns.Audio.chime();
        hoverLabel.style.display = 'none';
        ns.App.navigate(hits[0].object.userData.moduleId);
      }
    }

    dom.addEventListener('pointermove', onMove);
    function onMove(e) { onPointerMove(e); }
    dom.addEventListener('click', onClick);

    ns.Three.setActiveController({
      scene: scene,
      camera: camera,
      orbit: orbit,
      onThemeChange: function (dark) {
        ns.Three.applyTheme(scene, lights, dark);
        waterMat.color.setHex(dark ? 0x223858 : 0x7ED8D4);
        starfield.visible = dark;
      },
      update: function (dt, elapsed) {
        waterBump.offset.x = elapsed * 0.015;
        waterBump.offset.y = elapsed * 0.01;

        // Gentle breathing on the Chibi Buddha / Monk
        centerBuddha.position.y = 0.86 + Math.sin(elapsed * 1.5) * 0.04;
        centerBuddha.scale.set(0.92, 0.92 + Math.sin(elapsed * 1.5) * 0.015, 0.92);

        // Super cute hopping yellow Chibi chicks!
        chick1.position.y = 0.28 + Math.abs(Math.sin(elapsed * 3.4)) * 0.14;
        chick1.rotation.z = Math.sin(elapsed * 3.4) * 0.08;
        chick2.position.y = 0.28 + Math.abs(Math.sin(elapsed * 2.9 + 1.2)) * 0.18;
        chick2.rotation.z = Math.cos(elapsed * 2.9) * 0.09;
        chick3.position.y = 0.28 + Math.abs(Math.sin(elapsed * 3.1 + 2.4)) * 0.12;

        // Drifting pastel green leaves
        if (floatingLeaves.userData.leaves) {
          floatingLeaves.userData.leaves.forEach(function (lf) {
            var u = lf.userData;
            lf.position.y = u.baseY + Math.sin(elapsed * u.speed + u.phase) * 0.42;
            lf.position.x = u.baseX + Math.cos(elapsed * u.speed * 0.7 + u.phase) * 0.35;
            lf.rotation.z += dt * 0.65;
            lf.rotation.y += dt * 0.45;
          });
        }

        pondLotuses.forEach(function (pl) {
          pl.mesh.position.y = -0.05 + Math.sin(elapsed * 1.4 + pl.phase) * 0.04;
          pl.mesh.rotation.y += dt * 0.12;
        });

        floatIslands.forEach(function (fi) {
          fi.mesh.position.y = fi.baseY + Math.sin(elapsed * 0.8 + fi.phase) * 0.28;
        });

        rippleRings.forEach(function (rg) {
          var t = ((elapsed * 0.32 + rg.userData.phase) % 3) / 3;
          rg.scale.setScalar(0.85 + t * 0.8);
          rg.material.opacity = (1 - t) * 0.35;
        });

        portals.forEach(function (p) {
          var isHov = hoveredId === p.mod.id;
          p.totem.position.y = 1.24 + Math.sin(elapsed * 1.8 + p.phase) * 0.12 + (isHov ? 0.25 : 0);
          p.totem.rotation.y += dt * (isHov ? 1.8 : 0.55);
          p.aura.scale.setScalar(isHov ? 1.15 : 1 + Math.sin(elapsed * 2 + p.phase) * 0.04);
        });

        clouds.forEach(function (cl) {
          cl.angle += dt * 0.018;
          cl.mesh.position.x = Math.cos(cl.angle) * cl.rad;
          cl.mesh.position.z = Math.sin(cl.angle) * cl.rad;
        });

        ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
      },
      cleanup: function () {
        window.removeEventListener('resize', onWindowResize);
        dom.removeEventListener('pointermove', onMove);
        dom.removeEventListener('click', onClick);
        hoverLabel.style.display = 'none';
      }
    });
  }

  function buildModuleTotem(id, colorHex) {
    var g = new THREE.Group();
    if (id === 'choi-de-ngo') {
      var cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.34, 0.68, 22, 1, true),
        toon(0xE2F8FF, { transparent: true, opacity: 0.65, side: THREE.DoubleSide })
      );
      var w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.42, 20), toon(0x52C2CC));
      w.position.y = -0.1;
      g.add(cup, w);
    } else if (id === 'canh-buom') {
      var wingMat = toon(0xFFA85C, { side: THREE.DoubleSide });
      var w1 = new THREE.Mesh(new THREE.CircleGeometry(0.44, 20), wingMat); w1.position.set(-0.34, 0.1, 0); w1.rotation.y = 0.45;
      var w2 = new THREE.Mesh(new THREE.CircleGeometry(0.44, 20), wingMat); w2.position.set(0.34, 0.1, 0); w2.rotation.y = -0.45;
      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 10), toon(0x4A3226));
      out(w1, 1.08); out(w2, 1.08);
      g.add(w1, w2, body);
    } else if (id === 'chua-ti-hon' || id === 'phap-hoa-nha-lua') {
      var roof1 = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.42, 6), toon(colorHex));
      roof1.position.y = 0.2; out(roof1, 1.06);
      var hall = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.62), toon(0xFFF5DF));
      hall.position.y = -0.16; out(hall, 1.06);
      g.add(hall, roof1);
    } else if (id === 'vong-song-tu-bi' || id === 'ao-sen-tinh-do') {
      g.add(ns.Three.createLotusMesh(0.58, colorHex));
    } else {
      var gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 1), toon(colorHex, { emissive: colorHex, emissiveIntensity: 0.28 }));
      out(gem, 1.06);
      var halo = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.038, 10, 28), new THREE.MeshBasicMaterial({ color: 0xFFF2CC, transparent: true, opacity: 0.8 }));
      halo.rotation.x = Math.PI / 2.4;
      g.add(gem, halo);
    }
    return g;
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['hub'] = { mount: mount };
})(window);
