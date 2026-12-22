(function (global) {
 'use strict';

  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  ns.RealmBuilders = ns.RealmBuilders || {};

  /* ==================== SHARED ES5 UTILITIES (Three.js r128-r146) ==================== */
  function stdMat(color, opts) {
    var o = opts || {};
    var p = {
      color: color,
      roughness: o.roughness !== undefined ? o.roughness : 0.65,
      metalness: o.metalness !== undefined ? o.metalness : 0.08
    };
    if (o.emissive !== undefined) p.emissive = o.emissive;
    if (o.emissiveIntensity !== undefined) p.emissiveIntensity = o.emissiveIntensity;
    if (o.transparent) {
      p.transparent = true;
      p.opacity = o.opacity !== undefined ? o.opacity : 0.85;
    }
    if (o.side !== undefined) p.side = o.side;
    if (o.flatShading) p.flatShading = true;
    return new THREE.MeshStandardMaterial(p);
  }

  function addMesh(parent, geo, mat, x, y, z, rx, ry, rz) {
    var m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx) m.rotation.x = rx;
    if (ry) m.rotation.y = ry;
    if (rz) m.rotation.z = rz;
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function safeTag(addTag, parent, text, y, accentHex) {
    if (typeof addTag === 'function') {
      try { addTag(parent, text, y, accentHex); return; } catch (e) {}
    }
    if (ns.Sculpt && ns.Sculpt.buildFloatingTag) {
      var t = ns.Sculpt.buildFloatingTag(text, accentHex);
      t.position.y = y || 2.5;
      parent.add(t);
    }
  }

  function buildBalustradeRun(parent, length, posts, mat, capMat, x, y, z, ry) {
    var g = new THREE.Group();
    var n = Math.max(2, posts || 5);
    addMesh(g, new THREE.BoxGeometry(length, 0.1, 0.16), mat, 0, 0.68, 0);
    addMesh(g, new THREE.BoxGeometry(length, 0.14, 0.22), mat, 0, 0.07, 0);
    for (var i = 0; i < n; i++) {
      var px = (i / (n - 1) - 0.5) * length;
      addMesh(g, new THREE.BoxGeometry(0.16, 0.82, 0.18), mat, px, 0.41, 0);
      addMesh(g, new THREE.SphereGeometry(0.1, 8, 8), capMat || mat, px, 0.88, 0);
    }
    var inner = (n - 1) * 2;
    for (var j = 0; j < inner; j++) {
      var bx = ((j + 0.5) / inner - 0.5) * length;
      addMesh(g, new THREE.CylinderGeometry(0.036, 0.04, 0.58, 6), mat, bx, 0.38, 0);
    }
    g.position.set(x || 0, y || 0, z || 0);
    if (ry) g.rotation.y = ry;
    parent.add(g);
    return g;
  }

  function buildOctagonalTerrace(radius, height, topMat, sideMat, trimMat) {
    var g = new THREE.Group();
    addMesh(g, new THREE.CylinderGeometry(radius, radius * 1.05, height, 8), sideMat, 0, height * 0.5, 0);
    addMesh(g, new THREE.CylinderGeometry(radius * 0.99, radius, 0.12, 8), topMat, 0, height + 0.04, 0);
    var rim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.96, 0.06, 8, 8), trimMat);
    rim.rotation.x = Math.PI / 2;
    rim.rotation.z = Math.PI / 8;
    rim.position.y = height + 0.08;
    g.add(rim);
    return g;
  }

  function buildSquareTerrace(size, height, topMat, sideMat, trimMat) {
    var g = new THREE.Group();
    addMesh(g, new THREE.BoxGeometry(size, height, size), sideMat, 0, height * 0.5, 0);
    addMesh(g, new THREE.BoxGeometry(size * 0.98, 0.12, size * 0.98), topMat, 0, height + 0.04, 0);
    addMesh(g, new THREE.BoxGeometry(size * 1.02, 0.1, size * 1.02), trimMat, 0, height - 0.04, 0);
    return g;
  }

  function buildStaircase(width, steps, height, depth, mat) {
    var g = new THREE.Group();
    var sh = height / steps, sd = depth / steps;
    for (var i = 0; i < steps; i++) {
      var ch = sh * (steps - i);
      addMesh(g, new THREE.BoxGeometry(width, ch, sd + 0.02), mat, 0, ch * 0.5, (i - steps * 0.5 + 0.5) * sd);
    }
    return g;
  }

  function buildIncenseBurner(x, y, z, animItems) {
    var g = new THREE.Group();
    var bronze = stdMat(0x9C6E34, { roughness: 0.34, metalness: 0.78 });
    var dark = stdMat(0x5A3A1C, { roughness: 0.52, metalness: 0.65 });
    addMesh(g, new THREE.CylinderGeometry(0.42, 0.48, 0.14, 8), dark, 0, 0.07, 0);
    for (var l = 0; l < 3; l++) {
      var a = (l / 3) * Math.PI * 2;
      addMesh(g, new THREE.CylinderGeometry(0.055, 0.065, 0.45, 7), bronze, Math.cos(a) * 0.28, 0.32, Math.sin(a) * 0.28);
    }
    addMesh(g, new THREE.SphereGeometry(0.36, 14, 10, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.62), bronze, 0, 0.68, 0);
    addMesh(g, new THREE.TorusGeometry(0.34, 0.045, 7, 16), bronze, 0, 0.8, 0, Math.PI / 2, 0, 0);
    var wisps = [];
    for (var w = 0; w < 5; w++) {
      var wm = new THREE.Mesh(
        new THREE.SphereGeometry(0.09 + w * 0.03, 7, 7),
        new THREE.MeshBasicMaterial({ color: 0xFFFBF0, transparent: true, opacity: 0.25, depthWrite: false })
 );
      g.add(wm);
      wisps.push({ m: wm, ph: w * 1.1 });
    }
    if (animItems) {
      animItems.push(function (dt, el) {
        for (var i = 0; i < wisps.length; i++) {
          var p = ((el * 0.35 + wisps[i].ph) % 5.0) / 5.0;
          wisps[i].m.position.set(Math.sin(el * 1.2 + wisps[i].ph) * (0.06 + p * 0.25), 0.95 + p * 2.4, 0);
          wisps[i].m.scale.setScalar(0.75 + p * 1.8);
          wisps[i].m.material.opacity = (1 - p) * 0.25;
        }
      });
    }
    g.position.set(x, y, z);
    return g;
  }

  function buildPrayerFlags(p1, p2, sag, animItems) {
    var g = new THREE.Group();
    var pts = [];
    for (var i = 0; i <= 10; i++) {
      var t = i / 10;
      pts.push(new THREE.Vector3(
        p1[0] + (p2[0] - p1[0]) * t,
        p1[1] + (p2[1] - p1[1]) * t - Math.sin(t * Math.PI) * (sag || 0.45),
        p1[2] + (p2[2] - p1[2]) * t
 ));
    }
    var curve = new THREE.CatmullRomCurve3(pts);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.015, 5, false), new THREE.MeshBasicMaterial({ color: 0x524536 })));
    var cols = [0x2a76c7, 0xf2f0eb, 0xc93b32, 0x3b9b56, 0xe8c038];
    var flags = [];
    for (var f = 1; f < 10; f++) {
      var pt = curve.getPoint(f / 10);
      var fm = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.34), stdMat(cols[f % cols.length], { side: THREE.DoubleSide, roughness: 0.82 }));
      fm.position.set(pt.x, pt.y - 0.17, pt.z);
      g.add(fm);
      flags.push({ m: fm, ph: f * 0.65 });
    }
    if (animItems) {
      animItems.push(function (dt, el) {
        flags.forEach(function (fl) { fl.m.rotation.x = Math.sin(el * 2.8 + fl.ph) * 0.24; });
      });
    }
    return g;
  }

  function buildWaterfall(w, h, color, animItems, ph) {
    var g = new THREE.Group();
    var mat = new THREE.MeshBasicMaterial({ color: color || 0xD8F8FF, transparent: true, opacity: 0.68, side: THREE.DoubleSide, depthWrite: false });
    var sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    sheet.position.y = h * 0.5;
    g.add(sheet);
    var mist = new THREE.Mesh(new THREE.SphereGeometry(w * 0.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.34, depthWrite: false }));
    mist.scale.set(1.4, 0.48, 0.85);
    mist.position.y = 0.25;
    g.add(mist);
    if (animItems) {
      var p = ph || 0;
      animItems.push(function (dt, el) {
        mat.opacity = 0.58 + 0.16 * Math.sin(el * 3.2 + p);
        mist.scale.set(1.35 + 0.18 * Math.sin(el * 2.4 + p), 0.48, 0.85);
      });
    }
    return g;
  }

  function buildCraneFlock(parent, count, radius, baseY, animItems, tint) {
    var cranes = [];
    for (var i = 0; i < count; i++) {
      var c = ns.Sculpt.buildCreature('crane', 0.86);
      var a = (i / count) * Math.PI * 2;
      c.position.set(Math.cos(a) * radius, baseY + (i % 3) * 1.1, Math.sin(a) * radius - 4);
      if (tint) {
        c.traverse(function (ch) {
          if (ch.isMesh && ch.material && ch.material.color) ch.material.color.setHex(tint);
        });
      }
      parent.add(c);
      cranes.push({ m: c, a: a, r: radius + (i % 2) * 2.2, y: baseY + (i % 3) * 1.1 });
    }
    animItems.push(function (dt, el) {
      cranes.forEach(function (c, idx) {
        c.a += dt * 0.24;
        c.m.position.set(Math.cos(c.a) * c.r, c.y + Math.sin(el * 2.2 + idx) * 0.28, Math.sin(c.a) * c.r - 4);
        c.m.rotation.y = -c.a;
      });
    });
  }

  /* ==================== 1. NAM THIỆM BỘ CHÂU (bg_nam_thiem_bo_chau.jpg) ==================== */
  ns.RealmBuilders['nam-thiem-bo-chau'] = function (ctx) {
    var env = ctx.env, animItems = ctx.animItems, addTag = ctx.addTag;

    env.add(ns.Sculpt.buildSculptedTerrain({
      plateauRadius: 10.2, mountainHeight: 16.5, lowColor: 0x3B8E56, midColor: 0x58A666, highColor: 0x5B747E, peakColor: 0xFFFFFF, roughness: 0.78
    }));

    // Sweeping Snow-Capped Himalaya Range across the horizon
    var snowMat = stdMat(0xFFFFFF, { roughness: 0.55 });
    var rockMat = stdMat(0x647A88, { roughness: 0.88, flatShading: true });
    [[-22, 17, -25, 9], [-12, 20, -28, 10], [-2, 15, -30, 8], [8, 19, -29, 9.5], [19, 17, -26, 8.8]].forEach(function (pk) {
      addMesh(env, new THREE.ConeGeometry(pk[3], pk[1], 7), rockMat, pk[0], pk[1] * 0.42, pk[2]);
      addMesh(env, new THREE.ConeGeometry(pk[3] * 0.48, pk[1] * 0.42, 7), snowMat, pk[0], pk[1] * 0.72, pk[2]);
    });

    // Shimmering Turquoise Lake Anavatapta (Hồ A-nậu-đạt) & Winding River
    var lakeMat = stdMat(0x2DC4E0, { emissive: 0x1680A8, emissiveIntensity: 0.32, roughness: 0.12, metalness: 0.32 });
    var lake = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 8.6, 0.12, 32), lakeMat);
    lake.scale.set(1.4, 1, 0.75);
    lake.position.set(0, 0.08, -16.5);
    env.add(lake);

    // White Stupa on Far Shore
    var stupa = new THREE.Group();
    stupa.position.set(-5.8, 0.1, -13.5);
    var stWhite = stdMat(0xF8F6F0, { roughness: 0.55 });
    addMesh(stupa, new THREE.BoxGeometry(1.5, 0.5, 1.5), stWhite, 0, 0.25, 0);
    addMesh(stupa, new THREE.SphereGeometry(0.62, 14, 10), stWhite, 0, 0.85, 0);
    addMesh(stupa, new THREE.ConeGeometry(0.24, 1.15, 8), stdMat(0xE8B43C, { metalness: 0.7, roughness: 0.25 }), 0, 1.85, 0);
    env.add(stupa);

    // Winding river from Lake Anavatapta forward
    var rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.09, -15), new THREE.Vector3(2.2, 0.09, -9),
      new THREE.Vector3(-1.4, 0.09, -3.5), new THREE.Vector3(1.4, 0.09, 3.5), new THREE.Vector3(-0.6, 0.09, 13)
    ]);
    var river = new THREE.Mesh(new THREE.TubeGeometry(rCurve, 48, 1.55, 8, false), lakeMat);
    river.scale.set(1, 0.07, 1);
    env.add(river);

    // Left Foreground: White Marble Octagonal Bodhi Terrace, Balustrades, Incense Burners & Colossal Bodhi Tree
    var marbleMat = stdMat(0xF2EFE6, { roughness: 0.48, metalness: 0.1 });
    var goldTrim = stdMat(0xE5B43C, { roughness: 0.28, metalness: 0.72 });
    var bodhiTerrace = buildOctagonalTerrace(4.2, 0.9, marbleMat, stdMat(0xDCD6C8, { roughness: 0.65 }), goldTrim);
    bodhiTerrace.position.set(-7.6, 0, -1.8);
    env.add(bodhiTerrace);
    for (var bs = 0; bs < 6; bs++) {
      var ba = (bs / 6) * Math.PI * 2 + 0.5;
      buildBalustradeRun(env, 3.0, 4, marbleMat, goldTrim, -7.6 + Math.cos(ba) * 3.85, 0.9, -1.8 + Math.sin(ba) * 3.85, -ba + Math.PI / 2);
    }
    var bodhi = ns.Sculpt.buildOrganicTree({ scale: 2.25, leafColor: 0x52B85E, isBodhi: true });
    bodhi.position.set(-7.6, 0.95, -1.8);
    safeTag(addTag, bodhi, 'Đài Cây Bồ Đề', 6.4, '#2F9466');
    env.add(bodhi);
    env.add(buildIncenseBurner(-5.4, 0.95, 0.4, animItems));
    env.add(buildIncenseBurner(-9.4, 0.95, 0.6, animItems));

    // Drifting golden Bodhi leaves
    var leafPts = [];
    for (var lf = 0; lf < 45; lf++) {
      leafPts.push(-11 + Math.random() * 8, 1.2 + Math.random() * 6.5, -5 + Math.random() * 8);
    }
    var leafGeo = new THREE.BufferGeometry();
    leafGeo.setAttribute('position', new THREE.Float32BufferAttribute(leafPts, 3));
    var leafMesh = new THREE.Points(leafGeo, new THREE.PointsMaterial({ color: 0xFFE266, size: 0.2, transparent: true, opacity: 0.85 }));
    env.add(leafMesh);
    animItems.push(function (dt) {
      var p = leafGeo.attributes.position;
      for (var i = 0; i < p.count; i++) {
        var y = p.getY(i) - dt * 0.55;
        p.setY(i, y < 0.9 ? 7.5 : y);
      }
      p.needsUpdate = true;
    });

    // Right Foreground: 5-Tier Golden Pagoda Monastery Complex, Side Halls, Courtyard Walls & Lotus Ponds
    var monGroup = new THREE.Group();
    monGroup.position.set(8.6, 0, -3.5);
    var monBase = buildSquareTerrace(8.4, 0.8, marbleMat, stdMat(0xDFD8CA), goldTrim);
    monGroup.add(monBase);
    var pagoda = ns.Sculpt.buildGrandPagoda({ tiers: 5, baseRadius: 1.55, tierHeight: 1.05, bodyColor: 0xFFF4DC, roofColor: 0xE8A830, pillarColor: 0xB23026, glowColor: 0xFFE288 });
    pagoda.position.set(0, 0.85, -0.5);
    safeTag(addTag, pagoda, 'Bảo Tháp Kim Quang', 7.2, '#E8A830');
    monGroup.add(pagoda);
    [-3.1, 3.1].forEach(function (hx) {
      var hall = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 0.92, tierHeight: 0.85, bodyColor: 0xFFF4DC, roofColor: 0xE09C28, pillarColor: 0xA82E24, glowColor: 0xFFE288 });
      hall.position.set(hx, 0.85, 1.4);
      monGroup.add(hall);
    });
    var redWall = stdMat(0xA6362C, { roughness: 0.65 });
    buildBalustradeRun(monGroup, 8.2, 7, redWall, goldTrim, 0, 0.8, -4.1, 0);
    buildBalustradeRun(monGroup, 8.2, 7, redWall, goldTrim, -4.1, 0.8, 0, Math.PI / 2);
    buildBalustradeRun(monGroup, 8.2, 7, redWall, goldTrim, 4.1, 0.8, 0, Math.PI / 2);
    env.add(monGroup);

    // Twin Lotus Ponds & 2 Arched Stone Bridges
    [[6.2, 2.2], [11.0, 2.2]].forEach(function (pp) {
      var pond = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 2.2), lakeMat);
      pond.position.set(pp[0], 0.08, pp[1]);
      env.add(pond);
      for (var k = 0; k < 3; k++) {
        var lt = ns.Three.createLotusMesh(0.32, 0xFF9AC2);
        lt.position.set(pp[0] - 0.7 + k * 0.7, 0.18, pp[1] + (k % 2 === 0 ? -0.3 : 0.3));
        env.add(lt);
      }
    });
    var br1 = ns.Sculpt.buildArchBridge(5.2, 1.4, 0xEAE4D6);
    br1.position.set(-1.4, 0.12, -3.5);
    br1.rotation.y = 0.2;
    env.add(br1);
    var br2 = ns.Sculpt.buildArchBridge(5.2, 1.4, 0xEAE4D6);
    br2.position.set(8.6, 0.15, 2.2);
    br2.rotation.y = Math.PI / 2;
    env.add(br2);

    // Prayer flag line from mast to monastery
    var mast = addMesh(env, new THREE.CylinderGeometry(0.08, 0.12, 5.2, 8), stdMat(0x8C5E32), 4.6, 2.6, 1.8);
    env.add(buildPrayerFlags([4.6, 4.8, 1.8], [5.8, 3.6, -2.0], 0.42, animItems));

    // Rich 3D Character Cast: 6 Saffron Monks + 3 Courtyard Monks + 4 Laypeople + 5 Cranes
    for (var m = 0; m < 6; m++) {
      var ma = Math.PI * 0.18 + (m / 5) * Math.PI * 0.64;
      var mk = ns.Sculpt.buildHumanOrMonk({ monk: true, seated: true, robeColor: 0xDF8422, accentColor: 0xF5C444, scale: 0.92 });
      mk.position.set(Math.cos(ma) * 4.4, 0, Math.sin(ma) * 4.4);
      mk.lookAt(0, 1.0, 0);
      if (m === 2) safeTag(addTag, mk, 'Tăng Đoàn (Tỳ-kheo)', 2.1, '#DF8422');
      env.add(mk);
    }
    [[7.4, 0.85, -1.2], [9.8, 0.85, -1.0], [8.6, 0.85, 0.8]].forEach(function (mp) {
      var wm = ns.Sculpt.buildHumanOrMonk({ monk: true, seated: false, robeColor: 0xD97820, accentColor: 0xF5C444, scale: 0.86 });
      wm.position.set(mp[0], mp[1], mp[2]);
      wm.lookAt(0, 1.0, 0);
      env.add(wm);
    });
    [[-5.2, 3.8, 0x3A7CA8], [-3.8, 5.8, 0x5A8E62], [5.6, 4.2, 0xA85848], [4.2, 6.2, 0x7A6898]].forEach(function (lp, idx) {
      var lay = ns.Sculpt.buildHumanOrMonk({ monk: false, robeColor: lp[2], scale: 0.88 });
      lay.position.set(lp[0], 0, lp[1]);
      lay.lookAt(0, 1.0, 0);
      if (idx === 0) safeTag(addTag, lay, 'Cư Sĩ Nhân Gian', 2.45, '#2684D6');
      env.add(lay);
    });
    buildCraneFlock(env, 5, 11.5, 8.2, animItems);

    return {};
  };

  /* ==================== 2. ĐÔNG THẮNG THẦN CHÂU (SILVER CRESCENT & JADE MOON GATE) ==================== */
  ns.RealmBuilders['dong-thang-than-chau'] = function (ctx) {
    var env = ctx.env, animItems = ctx.animItems, addTag = ctx.addTag;

    env.add(ns.Sculpt.buildSculptedTerrain({
      plateauRadius: 9.8, mountainHeight: 13.0, lowColor: 0x4EA8A0, midColor: 0x76C6BE, highColor: 0xC0E2E6, peakColor: 0xFFFFFF, roughness: 0.62, metalness: 0.2
    }));

    var silverMat = stdMat(0xF4FAFA, { roughness: 0.2, metalness: 0.72 });
    var jadeMat = stdMat(0x46B8AE, { roughness: 0.28, metalness: 0.35 });
    var poolMat = stdMat(0x64D8D2, { emissive: 0x2A8A8E, emissiveIntensity: 0.3, roughness: 0.1, metalness: 0.42 });

    // Crescent silver-jade lake behind sanctuary
    var lake = new THREE.Mesh(new THREE.TorusGeometry(8.5, 2.2, 10, 48, Math.PI * 1.15), poolMat);
    lake.rotation.x = Math.PI / 2;
    lake.rotation.z = -0.5;
    lake.scale.set(1, 1, 0.06);
    lake.position.set(0, 0.08, -2.5);
    env.add(lake);

    // Grand Silver Moon-Gate Sanctuary Terrace
    var gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0, -7.2);
    gateGroup.add(buildSquareTerrace(9.2, 0.7, silverMat, jadeMat, silverMat));
    var moonGate = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.34, 14, 56, Math.PI), silverMat);
    moonGate.position.y = 0.7;
    gateGroup.add(moonGate);
    var innerRim = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.12, 10, 48, Math.PI), jadeMat);
    innerRim.position.y = 0.7;
    gateGroup.add(innerRim);
    safeTag(addTag, gateGroup, 'Cổng Bán Nguyệt Bạch Ngân', 6.4, '#46B2A8');
    env.add(gateGroup);

    // Silver Waterfall plunging into eastern crescent pool
    var wf = buildWaterfall(2.8, 7.6, 0xD8FAFA, animItems, 0.6);
    wf.position.set(11.8, 0, -9.2);
    wf.rotation.y = -0.55;
    env.add(wf);

    // Twin Jade-Roofed Pavilions & 2 White-Silver Arch Bridges
    [[-9.2, -4.6], [9.2, -4.6]].forEach(function (pp) {
      var pav = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.35, tierHeight: 1.15, bodyColor: 0xF5FCFC, roofColor: 0x46B2A8, pillarColor: 0xDCEEEE, glowColor: 0xC4FAF4 });
      pav.position.set(pp[0], 0.1, pp[1]);
      env.add(pav);
      var br = ns.Sculpt.buildArchBridge(5.4, 1.4, 0xEAF6F6);
      br.position.set(pp[0] * 0.62, 0.12, -1.8);
      br.rotation.y = pp[0] < 0 ? 0.45 : -0.45;
      env.add(br);
    });

    // 4 Silver-Crystal Lantern Pillars + Jade Trees
    [[-4.8, 3.2], [4.8, 3.2], [-6.8, -1.2], [6.8, -1.2]].forEach(function (lp) {
      env.add(ns.Sculpt.buildLanternPillar(lp[0], lp[1], 0xB8F8F4));
    });
    [[-11.8, 2.2], [11.8, 2.2], [-6.5, -10.5], [6.5, -10.5]].forEach(function (tp) {
      var tr = ns.Sculpt.buildOrganicTree({ scale: 1.4, leafColor: 0x76CECA, isJewel: true });
      tr.position.set(tp[0], 0, tp[1]);
      env.add(tr);
    });

    // Floating silver-white lotuses
    for (var l = 0; l < 10; l++) {
      var a = (l / 10) * Math.PI * 1.1 - 0.5;
      var lt = ns.Three.createLotusMesh(0.4, 0xE6FFFF);
      lt.position.set(Math.cos(a) * 8.4, 0.18, -2.5 + Math.sin(a) * 8.4);
      env.add(lt);
    }

    // 6 Eastern Scholars/Residents + 2 Monks + 4 Cranes
    for (var e = 0; e < 6; e++) {
      var ea = Math.PI * 0.15 + (e / 5) * Math.PI * 0.7;
      var res = ns.Sculpt.buildHumanOrMonk({ seated: e % 2 === 0, robeColor: 0xEEF6F8, accentColor: 0x46B2A8, metalness: 0.3, scale: 0.92 });
      res.position.set(Math.cos(ea) * 5.2, 0, Math.sin(ea) * 5.2);
      res.lookAt(0, 1.0, 0);
      if (e === 1) safeTag(addTag, res, 'Cư Dân Áo Bạc Phương Đông', 2.5, '#46B2A8');
      env.add(res);
    }
    buildCraneFlock(env, 4, 9.8, 6.8, animItems, 0xF2FFFF);

    return {};
  };

  /* ==================== 3. TÂY NGƯU HÓA CHÂU (RUBY SUNSET MEADOW, SHRINE & OX-HERDING) ==================== */
  ns.RealmBuilders['tay-nguu-hoa-chau'] = function (ctx) {
    var env = ctx.env, animItems = ctx.animItems, addTag = ctx.addTag;

    env.add(ns.Sculpt.buildSculptedTerrain({
      plateauRadius: 10.2, mountainHeight: 12.2, lowColor: 0xC27E4E, midColor: 0xDF9662, highColor: 0xC45644, peakColor: 0xFFB4A0, roughness: 0.78
    }));

    // Winding Rose-Gold Sunset River
    var rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4, 0.08, -22), new THREE.Vector3(2.2, 0.08, -12),
      new THREE.Vector3(-1.8, 0.08, -4), new THREE.Vector3(2.5, 0.08, 4), new THREE.Vector3(0, 0.08, 16)
    ]);
    var river = new THREE.Mesh(
      new THREE.TubeGeometry(rCurve, 48, 1.5, 8, false),
      stdMat(0xFFA078, { emissive: 0xD85E48, emissiveIntensity: 0.42, roughness: 0.14, metalness: 0.4 })
 );
    river.scale.set(1, 0.07, 1);
    env.add(river);
    var br = ns.Sculpt.buildArchBridge(5.2, 1.45, 0xD8986A);
    br.position.set(-0.2, 0.12, -2.5);
    br.rotation.y = 0.35;
    env.add(br);

    // Right: Red-Roofed Western Mountain Shrine Complex
    var shrine = ns.Sculpt.buildGrandPagoda({ tiers: 3, baseRadius: 1.5, tierHeight: 1.15, bodyColor: 0xFFF0DC, roofColor: 0xD24E3A, pillarColor: 0x8F2E22, glowColor: 0xFFC088 });
    shrine.position.set(8.6, 0.1, -4.8);
    safeTag(addTag, shrine, 'Tây Phương Hồng Ngọc Tự', 5.8, '#D85E48');
    env.add(shrine);
    env.add(buildPrayerFlags([5.8, 3.2, -3.5], [8.6, 3.8, -4.8], 0.45, animItems));

    // Left: Pastoral Wooden Pavilion & Golden-Amber Trees
    var pav = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.25, tierHeight: 1.05, bodyColor: 0xE6B882, roofColor: 0xB85638, pillarColor: 0x743822, glowColor: 0xFFD088 });
    pav.position.set(-8.6, 0.1, -4.2);
    env.add(pav);
    [[-10.8, 1.2], [11.2, 1.5], [-6.8, -9.5], [6.8, -9.5]].forEach(function (tp) {
      var tr = ns.Sculpt.buildOrganicTree({ scale: 1.5, leafColor: 0xE69244 });
      tr.position.set(tp[0], 0, tp[1]);
      env.add(tr);
    });

    // Pastoral Ox-Herding Scene (Thập Mục Ngưu Đồ): 3 Straw-Hat Shepherds + Herd of 6 Buffaloes
    [[-4.8, 3.8], [4.8, 4.2], [-2.2, 6.2]].forEach(function (sp, idx) {
      var sh = ns.Sculpt.buildHumanOrMonk({ hat: true, robeColor: 0xA85838, accentColor: 0xE8BC6A, scale: 0.96 });
      sh.position.set(sp[0], 0, sp[1]);
      sh.lookAt(0, 1.0, 0);
      if (idx === 0) safeTag(addTag, sh, 'Mục Đồng Chăn Trâu', 2.6, '#D85E48');
      env.add(sh);
    });
    [[-6.4, 1.2, 0.5], [-3.8, 6.4, 0.2], [5.8, 1.4, -0.6], [3.6, 6.2, -0.3], [-7.2, 4.6, 0.9], [7.2, 4.6, -0.8]].forEach(function (bp, idx) {
      var buf = ns.Sculpt.buildCreature('buffalo', 0.96);
      buf.position.set(bp[0], 0, bp[1]);
      buf.rotation.y = bp[2];
      if (idx === 2) safeTag(addTag, buf, 'Đàn Trâu Phương Tây', 2.2, '#C86442');
      env.add(buf);
    });
    buildCraneFlock(env, 4, 10.5, 7.2, animItems, 0xFFE4D6);

    return {};
  };

  /* ==================== 4. BẮC CÂU LÔ CHÂU (SQUARE GOLDEN TERRACE & KALPAVRIKSHA TREES) ==================== */
  ns.RealmBuilders['bac-cau-lo-chau'] = function (ctx) {
    var env = ctx.env, animItems = ctx.animItems, addTag = ctx.addTag;

    env.add(ns.Sculpt.buildSculptedTerrain({
      plateauRadius: 10.5, mountainHeight: 12.0, lowColor: 0xC89624, midColor: 0xE8BE44, highColor: 0xD6A224, peakColor: 0xFFF4AA, roughness: 0.48, metalness: 0.38
    }));

    var goldMat = stdMat(0xF0BC32, { roughness: 0.24, metalness: 0.72, emissive: 0x6E4C0A, emissiveIntensity: 0.16 });
    var creamMat = stdMat(0xFFF6DC, { roughness: 0.4, metalness: 0.25 });

    // Canonical Square Golden-Marble Stepped Paradise Terrace (Uttarakuru is square!)
    var terrace = buildSquareTerrace(14.0, 0.65, creamMat, goldMat, goldMat);
    env.add(terrace);
    [[0, 7.0, 0], [0, -7.0, Math.PI], [7.0, 0, Math.PI / 2], [-7.0, 0, -Math.PI / 2]].forEach(function (st) {
      var sr = buildStaircase(2.8, 4, 0.65, 1.4, creamMat);
      sr.position.set(st[0], 0, st[1]);
      sr.rotation.y = st[2];
      env.add(sr);
    });

    // 4 Golden Corner Pavilions
    [[-6.2, -6.2], [6.2, -6.2], [-6.2, 6.2], [6.2, 6.2]].forEach(function (cp) {
      var gp = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.25, tierHeight: 1.05, bodyColor: 0xFFF8E0, roofColor: 0xE8B228, pillarColor: 0xB8781A, glowColor: 0xFFE688 });
      gp.position.set(cp[0], 0.65, cp[1]);
      env.add(gp);
    });

    // Twin Radiant Golden Kalpavriksha (Cây Báu Kiếp Ba) with glowing golden fruit orbs
    [[-7.2, 1.6], [7.2, 1.6]].forEach(function (pos, idx) {
      var jt = ns.Sculpt.buildOrganicTree({ scale: 1.75, leafColor: 0xF5C232, isJewel: true });
      jt.position.set(pos[0], 0.65, pos[1]);
      for (var fr = 0; fr < 8; fr++) {
        var fa = (fr / 8) * Math.PI * 2;
        var orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), stdMat(0xFFF096, { emissive: 0xFFB81E, emissiveIntensity: 1.2, metalness: 0.7 }));
        orb.position.set(Math.cos(fa) * 1.4, 3.2 + (fr % 2) * 0.6, Math.sin(fa) * 1.4);
        jt.add(orb);
      }
      if (idx === 0) safeTag(addTag, jt, 'Cây Báu Kiếp Ba', 5.6, '#E0A41C');
      env.add(jt);
    });

    // Reflecting golden lotus canal rim
    var canal = new THREE.Mesh(new THREE.TorusGeometry(9.6, 1.2, 6, 4), stdMat(0x52C8E0, { emissive: 0x2088AA, emissiveIntensity: 0.28, roughness: 0.12 }));
    canal.rotation.x = Math.PI / 2;
    canal.rotation.z = Math.PI / 4;
    canal.scale.set(1, 1, 0.08);
    canal.position.y = 0.08;
    env.add(canal);

    // 6 Gold-Brocade Residents + 2 Brown-Robed Contemplative Monks + 4 Golden Cranes
    for (var b = 0; b < 6; b++) {
      var ba = Math.PI * 0.12 + (b / 5) * Math.PI * 0.76;
      var resB = ns.Sculpt.buildHumanOrMonk({ seated: b % 2 === 0, robeColor: 0xF0B830, accentColor: 0xFFF2AA, metalness: 0.45, scale: 0.92 });
      resB.position.set(Math.cos(ba) * 4.6, 0.65, Math.sin(ba) * 4.6);
      resB.lookAt(0, 1.5, 0);
      if (b === 1) safeTag(addTag, resB, 'Cư Dân Áo Gấm Vàng', 2.5, '#E0A41C');
      env.add(resB);
    }
    [[-4.8, 4.6], [4.8, 4.6]].forEach(function (mp, idx) {
      var sage = ns.Sculpt.buildHumanOrMonk({ monk: true, seated: true, robeColor: 0x7A5432, accentColor: 0xD4A24E, scale: 0.94 });
      sage.position.set(mp[0], 0.65, mp[1]);
      sage.lookAt(0, 1.5, 0);
      if (idx === 0) safeTag(addTag, sage, 'Hành Giả Quán Vô Thường', 2.3, '#7A5432');
      env.add(sage);
    });
    buildCraneFlock(env, 4, 10.5, 7.6, animItems, 0xFFF4CC);

    return {};
  };
})(window);
