(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  var INK = 0x3D2922;

  function toon(color, opts) {
    if (ns.Three && ns.Three.createToonMat) return ns.Three.createToonMat(color, opts);
    return new THREE.MeshStandardMaterial({ color: color, roughness: 0.65 });
  }
  function out(mesh, f, col) {
    if (ns.Three && ns.Three.addOutline) return ns.Three.addOutline(mesh, f || 1.055, col !== undefined ? col : INK);
    return null;
  }
  function faceTex(opts) {
    if (ns.Three && ns.Three.createChibiFaceTexture) return ns.Three.createChibiFaceTexture(opts);
    return null;
  }

  /* ==================== DETERMINISTIC NOISE ==================== */
  function hash2(x, z) {
    var h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
    return h - Math.floor(h);
  }
  function smoothNoise(x, z) {
    var ix = Math.floor(x), iz = Math.floor(z);
    var fx = x - ix, fz = z - iz;
    var ux = fx * fx * (3 - 2 * fx);
    var uz = fz * fz * (3 - 2 * fz);
    var a = hash2(ix, iz), b = hash2(ix + 1, iz);
    var c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  }
  function fbm(x, z, octaves) {
    var val = 0, amp = 0.5, freq = 1;
    for (var i = 0; i < (octaves || 4); i++) {
      val += amp * smoothNoise(x * freq, z * freq);
      freq *= 2.04;
      amp *= 0.5;
    }
    return val;
  }

  /* ==================== CHIBI LIVING SCENERY EXTRAS ==================== */
  function buildChibiChick(scale) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var bodyMat = toon(0xFFE46B, { steps: 3, emissive: 0xFFB820, emissiveIntensity: 0.1 });
    var beakMat = toon(0xFF9142, { steps: 2 });
    var blushMat = toon(0xFF9E98, { steps: 2 });
    var eyeMat = new THREE.MeshBasicMaterial({ color: INK });

    var body = new THREE.Mesh(new THREE.SphereGeometry(0.28 * s, 18, 16), bodyMat);
    body.scale.set(1.06, 0.96, 1.02);
    body.position.y = 0.32 * s;
    body.castShadow = true;
    out(body, 1.08, INK);
    g.add(body);

    // Cute tiny head tuft
    var tuft = new THREE.Mesh(new THREE.ConeGeometry(0.055 * s, 0.12 * s, 6), bodyMat);
    tuft.position.set(0, 0.60 * s, 0.02 * s);
    tuft.rotation.x = -0.25;
    out(tuft, 1.12, INK);
    g.add(tuft);

    // Tiny wing nubs
    [-1, 1].forEach(function (side) {
      var wing = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 12, 10), bodyMat);
      wing.scale.set(0.6, 0.72, 1.15);
      wing.position.set(side * 0.27 * s, 0.30 * s, -0.02 * s);
      wing.rotation.z = side * 0.45;
      out(wing, 1.1, INK);
      g.add(wing);

      // Thin cute legs
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * s, 0.018 * s, 0.16 * s, 6), beakMat);
      leg.position.set(side * 0.08 * s, 0.08 * s, 0);
      g.add(leg);
      var foot = new THREE.Mesh(new THREE.SphereGeometry(0.032 * s, 8, 6), beakMat);
      foot.scale.set(1.1, 0.45, 1.6);
      foot.position.set(side * 0.08 * s, 0.02 * s, 0.04 * s);
      g.add(foot);

      // Dot eyes
      var eye = new THREE.Mesh(new THREE.SphereGeometry(0.028 * s, 8, 8), eyeMat);
      eye.position.set(side * 0.10 * s, 0.36 * s, 0.26 * s);
      g.add(eye);

      // Rosy blush
      var cheek = new THREE.Mesh(new THREE.SphereGeometry(0.042 * s, 8, 8), blushMat);
      cheek.scale.set(1.2, 0.7, 0.4);
      cheek.position.set(side * 0.15 * s, 0.28 * s, 0.23 * s);
      g.add(cheek);
    });

    // Cute tiny orange beak
    var beak = new THREE.Mesh(new THREE.ConeGeometry(0.042 * s, 0.095 * s, 6), beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.31 * s, 0.30 * s);
    out(beak, 1.12, INK);
    g.add(beak);

    return g;
  }

  function buildChibiTreeStump(scale) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var barkMat = toon(0xC98D63, { steps: 3 });
    var topMat = toon(0xFAD5A5, { steps: 2 });
    var grassMat = toon(0x98D86E, { steps: 3 });
    var tuftMat = toon(0x6EB84C, { steps: 2 });

    // Lush circular pastel grass patch
    var patch = new THREE.Mesh(new THREE.CylinderGeometry(2.35 * s, 2.55 * s, 0.14 * s, 32), grassMat);
    patch.position.y = 0.02 * s;
    patch.receiveShadow = true;
    g.add(patch);

    // Flared cozy tree stump
    var stump = new THREE.Mesh(new THREE.CylinderGeometry(1.18 * s, 1.48 * s, 0.58 * s, 24), barkMat);
    stump.position.y = 0.32 * s;
    stump.castShadow = true;
    stump.receiveShadow = true;
    out(stump, 1.045, INK);
    g.add(stump);

    // Flared cute roots around base
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2 + 0.3;
      var root = new THREE.Mesh(new THREE.ConeGeometry(0.24 * s, 0.72 * s, 8), barkMat);
      root.position.set(Math.cos(a) * 1.45 * s, 0.14 * s, Math.sin(a) * 1.45 * s);
      root.rotation.z = Math.cos(a) * -1.12;
      root.rotation.x = Math.sin(a) * 1.12;
      out(root, 1.08, INK);
      g.add(root);
    }

    // Smooth wooden top disc with growth ring accents
    var topDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.16 * s, 1.16 * s, 0.05 * s, 24), topMat);
    topDisc.position.y = 0.62 * s;
    topDisc.receiveShadow = true;
    g.add(topDisc);

    [0.82, 0.52].forEach(function (rr) {
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(rr * s, 0.018 * s, 6, 32),
        toon(0xD9A272, { steps: 2 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.648 * s;
      g.add(ring);
    });

    // Cute tufted grass blades around the stump
    for (var t = 0; t < 14; t++) {
      var ta = (t / 14) * Math.PI * 2 + (t % 2) * 0.14;
      var tr = (1.68 + (t % 3) * 0.24) * s;
      var blade = new THREE.Mesh(new THREE.ConeGeometry(0.08 * s, 0.28 * s, 5), tuftMat);
      blade.position.set(Math.cos(ta) * tr, 0.18 * s, Math.sin(ta) * tr);
      blade.rotation.z = (Math.random() - 0.5) * 0.45;
      blade.rotation.x = (Math.random() - 0.5) * 0.35;
      g.add(blade);
    }

    return g;
  }

  function buildFloatingLeaves(count, radius) {
    var g = new THREE.Group();
    var leafMat = toon(0x98DA78, { steps: 2, side: THREE.DoubleSide });
    var leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.16, 0.18, 0, 0.44);
    leafShape.quadraticCurveTo(-0.16, 0.18, 0, 0);
    var leafGeo = new THREE.ShapeGeometry(leafShape);

    var items = [];
    for (var i = 0; i < (count || 12); i++) {
      var a = (i / (count || 12)) * Math.PI * 2 + Math.random() * 0.5;
      var r = (radius || 2.8) * (0.55 + Math.random() * 0.65);
      var m = new THREE.Mesh(leafGeo, leafMat);
      m.position.set(Math.cos(a) * r, 0.8 + Math.random() * 2.8, Math.sin(a) * r);
      m.rotation.set(Math.random() * 1.4, Math.random() * Math.PI * 2, Math.random() * 1.2);
      m.scale.setScalar(0.65 + Math.random() * 0.65);
      m.userData = {
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 0.8,
        baseY: m.position.y,
        baseX: m.position.x,
        baseZ: m.position.z
      };
      g.add(m);
      items.push(m);
    }
    g.userData.leaves = items;
    return g;
  }

  function buildChibiShrub(scale, leafHex) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var mat = toon(leafHex || 0x72C864, { steps: 3 });
    var puffs = [[0, 0.34, 0, 0.44], [-0.32, 0.24, 0.1, 0.3], [0.3, 0.26, -0.08, 0.32], [0.06, 0.28, 0.28, 0.26]];
    puffs.forEach(function (p) {
      var m = new THREE.Mesh(new THREE.SphereGeometry(p[3] * s, 14, 12), mat);
      m.scale.set(1.12, 0.88, 1.06);
      m.position.set(p[0] * s, p[1] * s, p[2] * s);
      m.castShadow = true;
      out(m, 1.06, 0x365C2E);
      g.add(m);
    });
    // Tiny cute blossoms on bush
    var fCols = [0xFFB5C8, 0xFFE678, 0xFFFFFF];
    for (var i = 0; i < 4; i++) {
      var fl = new THREE.Mesh(new THREE.SphereGeometry(0.065 * s, 8, 8), toon(fCols[i % fCols.length], { steps: 2 }));
      fl.position.set((Math.random() - 0.5) * 0.56 * s, (0.36 + Math.random() * 0.24) * s, (Math.random() * 0.32 + 0.1) * s);
      g.add(fl);
    }
    return g;
  }

  function buildWildflowerCluster(count, innerR, outerR) {
    var g = new THREE.Group();
    var stemMat = toon(0x5CA844, { steps: 2 });
    var petalColors = [0xFFA8C4, 0xFFE46E, 0xFFFFFF, 0xC8B4FF, 0xFFB888];
    var centerMat = toon(0xFFA834, { steps: 2 });
    var stoneMat = toon(0xDDD5C8, { steps: 2 });

    var n = count || 28;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var r = (innerR || 2.0) + Math.random() * ((outerR || 6.0) - (innerR || 2.0));
      var fx = Math.cos(a) * r;
      var fz = Math.sin(a) * r;

      if (i % 6 === 0) {
        // Cute smooth rounded pebble / mossy stone
        var rock = new THREE.Mesh(new THREE.SphereGeometry(0.18 + Math.random() * 0.14, 10, 8), stoneMat);
        rock.scale.set(1.25, 0.52, 0.95);
        rock.position.set(fx, 0.05, fz);
        out(rock, 1.07, 0x5A524A);
        g.add(rock);
      } else {
        var f = new THREE.Group();
        f.position.set(fx, 0, fz);
        var h = 0.16 + Math.random() * 0.16;
        var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, h, 5), stemMat);
        stem.position.y = h * 0.5;
        f.add(stem);

        var pMat = toon(petalColors[i % petalColors.length], { steps: 2 });
        var head = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), pMat);
        head.scale.set(1.3, 0.55, 1.3);
        head.position.y = h;
        out(head, 1.12, 0x5C3A32);
        f.add(head);

        var core = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), centerMat);
        core.position.y = h + 0.025;
        f.add(core);
        g.add(f);
      }
    }
    return g;
  }

  /* ==================== 1. SCULPTED CHIBI PASTEL TERRAIN ==================== */
  function buildSculptedTerrain(opts) {
    var size = opts.size || 78;
    var segs = opts.segs || 88;
    var plateauR = opts.plateauRadius || 8.5;
    var mountainH = opts.mountainHeight || 11.0;
    var valleyDepth = opts.valleyDepth || 0.0;
    var lowCol = new THREE.Color(opts.lowColor || 0x7ED06E);
    var midCol = new THREE.Color(opts.midColor || 0xA8E07E);
    var highCol = new THREE.Color(opts.highColor || 0xD8C6B4);
    var peakCol = new THREE.Color(opts.peakColor || 0xFFFBF2);
    var seed = opts.seed || 1.7;

    var geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    var pos = geo.attributes.position;
    var colors = new Float32Array(pos.count * 3);
    var tmpCol = new THREE.Color();

    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i);
      var z = pos.getZ(i);
      var dist = Math.sqrt(x * x + z * z);

      var frontOpen = Math.max(0, Math.min(1, (z - 4) / 22));
      var rimFactor = Math.max(0, Math.min(1, (dist - plateauR) / (size * 0.34)));
      var n = fbm(x * 0.085 + seed, z * 0.085 - seed, 4);
      var ridge = Math.pow(Math.abs(n * 2 - 1), 0.75);

      var y = 0;
      if (dist <= plateauR) {
        y = (fbm(x * 0.25 + seed, z * 0.25, 2) - 0.5) * 0.14;
      } else {
        var hMult = 1.0 - frontOpen * 0.78;
        y = (rimFactor * rimFactor) * mountainH * (0.35 + ridge * 1.15) * hMult - valleyDepth * (1 - rimFactor);
      }

      if (opts.heightMod) y = opts.heightMod(x, z, dist, y, n);
      pos.setY(i, y);

      if (y < 0.25) {
        tmpCol.copy(lowCol).lerp(midCol, Math.max(0, (y + 1.2) / 1.45));
      } else if (y < mountainH * 0.48) {
        tmpCol.copy(midCol).lerp(highCol, (y - 0.25) / Math.max(0.1, mountainH * 0.48 - 0.25));
      } else {
        tmpCol.copy(highCol).lerp(peakCol, Math.min(1, (y - mountainH * 0.48) / Math.max(0.1, mountainH * 0.38)));
      }
      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    var mesh = new THREE.Mesh(geo, toon(0xFFFFFF, { vertexColors: true, steps: 3 }));
    mesh.receiveShadow = true;
    return mesh;
  }

  /* ==================== 2. CHIBI LOTUS THRONE ==================== */
  function buildLotusThrone(scale, petalHex, goldHex) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var goldMat = toon(goldHex || 0xF5C854, { steps: 3, emissive: 0xB87A14, emissiveIntensity: 0.14 });
    var basePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(1.48 * s, 0.0),
      new THREE.Vector2(1.44 * s, 0.22 * s),
      new THREE.Vector2(1.18 * s, 0.32 * s),
      new THREE.Vector2(1.06 * s, 0.48 * s),
      new THREE.Vector2(1.30 * s, 0.68 * s),
      new THREE.Vector2(0.0, 0.68 * s)
    ];
    var pedestal = new THREE.Mesh(new THREE.LatheGeometry(basePts, 20), goldMat);
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    out(pedestal, 1.035, 0x5A3A18);
    g.add(pedestal);

    var petalGeo = new THREE.SphereGeometry(0.32 * s, 14, 12);
    petalGeo.scale(1.05, 1.5, 0.46);
    var petalMat = toon(petalHex || 0xFFA2BE, { steps: 3, emissive: petalHex || 0xFFA2BE, emissiveIntensity: 0.08 });

    for (var tier = 0; tier < 2; tier++) {
      var count = tier === 0 ? 10 : 12;
      var rad = (tier === 0 ? 1.15 : 1.02) * s;
      var py = (tier === 0 ? 0.68 : 0.88) * s;
      for (var i = 0; i < count; i++) {
        var ang = (i / count) * Math.PI * 2 + tier * 0.24;
        var p = new THREE.Mesh(petalGeo, petalMat);
        p.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        p.rotation.y = -ang + Math.PI / 2;
        p.rotation.x = tier === 0 ? 0.8 : -0.35;
        out(p, 1.06, 0x5C333B);
        g.add(p);
      }
    }

    var cushion = new THREE.Mesh(new THREE.CylinderGeometry(1.02 * s, 0.96 * s, 0.22 * s, 28), goldMat);
    cushion.position.y = 0.88 * s;
    out(cushion, 1.03, 0x5A3A18);
    g.add(cushion);
    return g;
  }

  /* ==================== 3. CHIBI SACRED MANDORLA HALO ==================== */
  function buildSacredMandorla(scale, accentHex) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var col = accentHex || '#FFD866';
    var ringMat = toon(0xFFDA68, { steps: 2, emissive: new THREE.Color(col), emissiveIntensity: 0.45 });

    var outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.42 * s, 0.075 * s, 10, 40), ringMat);
    outerRing.position.y = 0.4 * s;
    out(outerRing, 1.06, 0x7A4A12);
    g.add(outerRing);

    var headHalo = new THREE.Mesh(new THREE.TorusGeometry(0.92 * s, 0.05 * s, 10, 36), ringMat);
    headHalo.position.y = 0.92 * s;
    g.add(headHalo);

    var glowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.38 * s, 32),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(col),
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    glowDisc.position.set(0, 0.42 * s, -0.04);
    g.add(glowDisc);

    return g;
  }

  /* ==================== 4. ADORABLE CHIBI BUDDHA / BODHISATTVA / LITTLE MONK ==================== */
  function buildBuddhaStatue(opts) {
    var cfg = opts || {};
    var role = cfg.role || 'shakyamuni';
    var s = cfg.scale || 1.0;
    var root = new THREE.Group();

    var palettes = {
      shakyamuni:      { skin: 0xF2CFA8, robe: 0x6E321E, inner: 0xE8A22C, sash: 0xE5A824, petal: 0xF284A8, accent: '#F2C044', hair: 0xD8C4AE, shaved: true },
      diatang:         { skin: 0xF5D2AC, robe: 0xBA2E20, inner: 0xEAA82C, sash: 0xE5A824, petal: 0xF09B42, accent: '#F2B83A', hair: 0x3D2E28, shaved: false },
      guanyin:         { skin: 0xF8DEC6, robe: 0xE6F2F2, inner: 0x52C0B2, sash: 0x2A988A, petal: 0xF5A4C0, accent: '#42C6BC', hair: 0x3B2D2B, shaved: false },
      amitabha:        { skin: 0xF2CFA8, robe: 0xC42E46, inner: 0xEAA82C, sash: 0xE5A824, petal: 0xF078A8, accent: '#F078A8', hair: 0x3A3248, shaved: false },
      dai_the_chi:     { skin: 0xF2CFA8, robe: 0x2F5EC4, inner: 0x9AC4F8, sash: 0xE5A824, petal: 0x7AB4F0, accent: '#5A9EF0', hair: 0x2F3652, shaved: false },
      medicine_buddha: { skin: 0x4CB4F0, robe: 0xE5A420, inner: 0x7ED4F8, sash: 0x38B8E8, petal: 0x42B4F0, accent: '#32AEE8', hair: 0x1E5288, shaved: false },
      nhat_quang:      { skin: 0xF2CFA8, robe: 0xDC5E1E, inner: 0xF2BE42, sash: 0xE5A824, petal: 0xF29B4E, accent: '#EE8B2E', hair: 0x3A2E26, shaved: false },
      nguyet_quang:    { skin: 0xF5E0CC, robe: 0x3A74C4, inner: 0xB8D8FA, sash: 0xDCE8F8, petal: 0x8CC4F5, accent: '#7AB8F0', hair: 0x2F3E56, shaved: false },
      deva:            { skin: 0xF0C49A, robe: 0x265AB8, inner: 0xF0B232, sash: 0xE09C18, petal: 0xF294B2, accent: '#E5AA28', hair: 0x362C28, shaved: false },
      thanh_van:       { skin: 0xF2CFA8, robe: 0x783C24, inner: 0xE8A832, sash: 0xE5A824, petal: 0xE8BA88, accent: '#D8A24E', hair: 0xD8C4AE, shaved: true },
      duyen_giac:      { skin: 0xF2CFA8, robe: 0x2D8860, inner: 0xE5B83E, sash: 0xD8A228, petal: 0x78CCA2, accent: '#4EB888', hair: 0xD8C4AE, shaved: true }
    };
    var pal = palettes[role] || palettes.shakyamuni;

    var skinMat = toon(pal.skin, { steps: 3 });
    var robeMat = toon(pal.robe, { steps: 3 });
    var innerMat = toon(pal.inner, { steps: 3 });
    var goldMat = toon(pal.sash, { steps: 3, emissive: 0xC88A18, emissiveIntensity: 0.16 });
    var hairMat = toon(pal.hair, { steps: 2 });

    // 1) Plump Chibi Lotus Throne
    var throne = buildLotusThrone(1.12 * s, pal.petal, 0xF5C854);
    root.add(throne);

    var body = new THREE.Group();
    body.position.y = 1.06 * s;
    root.add(body);

    // 2) Cute Crossed Lotus Legs (Kiết Già)
    var legGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.62 * s, 0.2 * s, 0.04 * s),
        new THREE.Vector3(-0.38 * s, 0.22 * s, 0.44 * s),
        new THREE.Vector3(0.0, 0.20 * s, 0.48 * s),
        new THREE.Vector3(0.38 * s, 0.22 * s, 0.44 * s),
        new THREE.Vector3(0.62 * s, 0.2 * s, 0.04 * s)
      ]), 24, 0.22 * s, 12, false
    );
    var legs = new THREE.Mesh(legGeo, robeMat);
    legs.castShadow = true;
    out(legs, 1.07, INK);
    body.add(legs);

    var lapBase = new THREE.Mesh(new THREE.CylinderGeometry(0.56 * s, 0.72 * s, 0.34 * s, 20), robeMat);
    lapBase.position.y = 0.18 * s;
    out(lapBase, 1.045, INK);
    body.add(lapBase);

    // 3) Compact Plump Chibi Torso with yellow inner robe + brown/colored outer kasaya
    var innerTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * s, 0.52 * s, 0.92 * s, 20), innerMat);
    innerTorso.position.y = 0.62 * s;
    innerTorso.castShadow = true;
    out(innerTorso, 1.055, INK);
    body.add(innerTorso);

    // Draped diagonal outer kasaya cloak across left shoulder (like reference image!)
    var cloak = new THREE.Mesh(
      new THREE.CylinderGeometry(0.39 * s, 0.56 * s, 0.88 * s, 20, 1, false, Math.PI * 0.05, Math.PI * 1.28),
      robeMat
    );
    cloak.position.y = 0.62 * s;
    cloak.rotation.y = 0.28;
    out(cloak, 1.055, INK);
    body.add(cloak);

    // Signature round wooden/gold clasp ring on kasaya!
    var clasp = new THREE.Mesh(new THREE.TorusGeometry(0.095 * s, 0.025 * s, 8, 20), goldMat);
    clasp.position.set(0.24 * s, 0.78 * s, 0.42 * s);
    out(clasp, 1.12, INK);
    body.add(clasp);

    // Cute tiny folded arms & plump hands resting on lap
    [-1, 1].forEach(function (side) {
      var armMat = side === -1 ? innerMat : robeMat;
      var arm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.36 * s, 0.88 * s, 0.02 * s),
        new THREE.Vector3(side * 0.50 * s, 0.54 * s, 0.22 * s),
        new THREE.Vector3(side * 0.20 * s, 0.38 * s, 0.44 * s)
      ]), 14, 0.145 * s, 10, false), armMat);
      out(arm, 1.08, INK);
      body.add(arm);

      var hand = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 12, 10), skinMat);
      hand.position.set(side * 0.14 * s, 0.38 * s, 0.46 * s);
      out(hand, 1.1, INK);
      body.add(hand);
    });

    // Cute short neck
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.16 * s, 0.20 * s, 14), skinMat);
    neck.position.y = 1.12 * s;
    out(neck, 1.08, INK);
    body.add(neck);

    // 4) HUGE ADORABLE CHIBI HEAD with hand-drawn Canvas face!
    var headGroup = new THREE.Group();
    headGroup.position.y = 1.72 * s;
    body.add(headGroup);

    var headMat = toon(0xFFFFFF, {
      steps: 2,
      map: faceTex({
        mood: 'serene',
        skinColor: pal.skin,
        hairColor: pal.hair,
        shaved: pal.shaved,
        urna: role !== 'thanh_van' && role !== 'duyen_giac',
        blushColor: role === 'medicine_buddha' ? '#A8E4FF' : '#F8B0AA'
      })
    });
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.66 * s, 32, 26), headMat);
    head.scale.set(1.04, 0.96, 0.96);
    head.rotation.y = -Math.PI / 2; // Align UV center u=0.5 to front +Z!
    head.castShadow = true;
    out(head, 1.045, INK);
    headGroup.add(head);

    // Plump cute rounded ears
    [-1, 1].forEach(function (side) {
      var ear = new THREE.Mesh(new THREE.SphereGeometry(0.14 * s, 14, 12), skinMat);
      ear.scale.set(0.65, 1.25, 0.8);
      ear.position.set(side * 0.65 * s, -0.06 * s, -0.02 * s);
      out(ear, 1.09, INK);
      headGroup.add(ear);
    });

    // Cute hair / crown for Bodhisattvas & Devas
    if (role === 'diatang' || role === 'deva' || role === 'guanyin') {
      var crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.50 * s, 0.54 * s, 0.16 * s, 18), goldMat);
      crownBand.position.y = 0.50 * s;
      out(crownBand, 1.06, INK);
      headGroup.add(crownBand);
      var leaves = role === 'deva' ? 7 : 5;
      for (var c = 0; c < leaves; c++) {
        var ca = ((c - (leaves - 1) / 2) / leaves) * Math.PI * 0.95;
        var crest = new THREE.Mesh(new THREE.ConeGeometry(0.11 * s, 0.36 * s, 6), goldMat);
        crest.position.set(Math.sin(ca) * 0.44 * s, 0.70 * s, Math.cos(ca) * 0.44 * s);
        crest.rotation.z = -Math.sin(ca) * 0.25;
        out(crest, 1.08, INK);
        headGroup.add(crest);
      }
    } else if (!pal.shaved) {
      var hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.675 * s, 26, 20, 0, Math.PI * 2, 0, Math.PI * 0.46), hairMat);
      hairCap.scale.set(1.05, 0.98, 0.97);
      hairCap.position.y = 0.06 * s;
      out(hairCap, 1.04, INK);
      headGroup.add(hairCap);
      var ushnisha = new THREE.Mesh(new THREE.SphereGeometry(0.22 * s, 16, 14), hairMat);
      ushnisha.position.y = 0.64 * s;
      out(ushnisha, 1.07, INK);
      headGroup.add(ushnisha);
      var jewel = new THREE.Mesh(new THREE.SphereGeometry(0.08 * s, 10, 10), goldMat);
      jewel.position.set(0, 0.62 * s, 0.19 * s);
      headGroup.add(jewel);
    }

    // Floating sacred prop
    var floatingProp = null;
    if (role === 'diatang') {
      var staff = new THREE.Group();
      staff.position.set(0.68 * s, 0.75 * s, 0.36 * s);
      var rod = new THREE.Mesh(new THREE.CylinderGeometry(0.036 * s, 0.036 * s, 2.35 * s, 10), goldMat);
      out(rod, 1.12, INK);
      staff.add(rod);
      var finial = new THREE.Mesh(new THREE.TorusGeometry(0.22 * s, 0.04 * s, 8, 22), goldMat);
      finial.position.y = 1.24 * s;
      out(finial, 1.1, INK);
      staff.add(finial);
      body.add(staff);

      floatingProp = new THREE.Mesh(new THREE.SphereGeometry(0.18 * s, 16, 14), toon(0xFFF6C2, { emissive: 0xFFD24C, emissiveIntensity: 0.7 }));
      floatingProp.position.set(-0.22 * s, 0.66 * s, 0.56 * s);
      out(floatingProp, 1.08, 0x8A5C12);
      body.add(floatingProp);
    } else if (role === 'guanyin') {
      floatingProp = new THREE.Mesh(new THREE.SphereGeometry(0.16 * s, 14, 12), toon(0x98F2E6, { emissive: 0x38C4B4, emissiveIntensity: 0.3 }));
      floatingProp.scale.set(0.85, 1.35, 0.85);
      floatingProp.position.set(0.0, 0.58 * s, 0.52 * s);
      out(floatingProp, 1.09, 0x24685E);
      body.add(floatingProp);
    } else if (role === 'medicine_buddha') {
      floatingProp = new THREE.Mesh(new THREE.SphereGeometry(0.18 * s, 16, 14), toon(0x7EE6FF, { emissive: 0x28A8FF, emissiveIntensity: 0.65 }));
      floatingProp.scale.set(1.15, 0.82, 1.15);
      floatingProp.position.set(0.0, 0.52 * s, 0.50 * s);
      out(floatingProp, 1.08, 0x1B5482);
      body.add(floatingProp);
    } else if (role === 'amitabha') {
      floatingProp = ns.Three.createLotusMesh(0.28 * s, 0xFF9AC2);
      floatingProp.position.set(0.0, 0.52 * s, 0.50 * s);
      body.add(floatingProp);
    }

    // 5) Glowing Pastel Chibi Halo
    var mandorla = buildSacredMandorla(1.06 * s, pal.accent);
    mandorla.position.set(0, 1.36 * s, -0.58 * s);
    body.add(mandorla);

    var aura = ns.Three.createGlowSprite(pal.accent, 4.8 * s, 0.36);
    aura.position.set(0, 2.4 * s, -0.6 * s);
    root.add(aura);

    return { group: root, mandorla: mandorla, floatingProp: floatingProp, aura: aura, baseY: 0 };
  }

  /* ==================== 5. CUTE CHIBI 4-ARMED ASURA WARRIOR ==================== */
  function buildAsuraStatue(scale) {
    var s = scale || 1.0;
    var root = new THREE.Group();
    var rockMat = toon(0x5E3E38, { steps: 3 });
    var armorMat = toon(0xD4483A, { steps: 3 });
    var goldMat = toon(0xF7C44A, { steps: 3 });
    var skinMat = toon(0xE8826E, { steps: 3 });
    var fireMat = toon(0xFF9238, { steps: 2, emissive: 0xFF5218, emissiveIntensity: 0.55 });

    var base = new THREE.Mesh(new THREE.CylinderGeometry(1.3 * s, 1.6 * s, 0.65 * s, 12), rockMat);
    base.position.y = 0.32 * s;
    out(base, 1.045, INK);
    root.add(base);

    var body = new THREE.Group();
    body.position.y = 0.65 * s;
    root.add(body);

    var chest = new THREE.Mesh(new THREE.CylinderGeometry(0.54 * s, 0.44 * s, 0.96 * s, 16), armorMat);
    chest.position.y = 1.02 * s;
    out(chest, 1.055, INK);
    body.add(chest);

    var headMat = toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'fierce', skinColor: 0xE8826E, blushColor: 0xFF9E8A }) });
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.58 * s, 26, 22), headMat);
    head.rotation.y = -Math.PI / 2;
    head.position.y = 2.02 * s;
    out(head, 1.05, INK);
    body.add(head);

    [-1, 1].forEach(function (side) {
      var horn = new THREE.Mesh(new THREE.ConeGeometry(0.11 * s, 0.44 * s, 6), goldMat);
      horn.position.set(side * 0.42 * s, 2.52 * s, 0.04 * s);
      horn.rotation.z = -side * 0.48;
      out(horn, 1.09, INK);
      body.add(horn);

      var pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.24 * s, 12, 10), goldMat);
      pauldron.position.set(side * 0.58 * s, 1.42 * s, 0);
      out(pauldron, 1.08, INK);
      body.add(pauldron);

      // Upper arms
      var uArm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.52 * s, 1.38 * s, 0),
        new THREE.Vector3(side * 0.98 * s, 1.65 * s, 0.18 * s)
      ]), 10, 0.12 * s, 8, false), skinMat);
      out(uArm, 1.09, INK);
      body.add(uArm);
    });

    var sword = new THREE.Mesh(new THREE.ConeGeometry(0.11 * s, 1.35 * s, 4), fireMat);
    sword.position.set(1.12 * s, 2.28 * s, 0.25 * s);
    sword.rotation.z = -0.28;
    out(sword, 1.09, 0x6E1E08);
    body.add(sword);

    var shield = new THREE.Mesh(new THREE.CylinderGeometry(0.48 * s, 0.44 * s, 0.1 * s, 16), goldMat);
    shield.rotation.x = Math.PI / 2;
    shield.position.set(-1.12 * s, 1.65 * s, 0.34 * s);
    out(shield, 1.07, INK);
    body.add(shield);

    var mandorla = new THREE.Mesh(new THREE.TorusGeometry(1.52 * s, 0.085 * s, 10, 36), fireMat);
    mandorla.position.set(0, 1.72 * s, -0.5 * s);
    body.add(mandorla);

    var aura = ns.Three.createGlowSprite('#FF7844', 4.6 * s, 0.36);
    aura.position.set(0, 2.2 * s, -0.5 * s);
    root.add(aura);
    return { group: root, mandorla: mandorla, aura: aura, baseY: 0 };
  }

  /* ==================== 6. PLUSH CHIBI WHITE ELEPHANT & GOLDEN DEER ==================== */
  function buildWhiteElephantAndDeer(scale) {
    var s = scale || 1.0;
    var root = new THREE.Group();

    var elGroup = new THREE.Group();
    elGroup.position.set(-0.95 * s, 0, 0);
    elGroup.rotation.y = 0.32;
    root.add(elGroup);

    var ivoryMat = toon(0xFFFDF7, { steps: 3 });
    var tuskMat = toon(0xFFF3C8, { steps: 2 });
    var clothMat = toon(0xE85A52, { steps: 3 });
    var goldMat = toon(0xF7CA52, { steps: 3 });

    var torso = new THREE.Mesh(new THREE.SphereGeometry(1.0 * s, 22, 18), ivoryMat);
    torso.scale.set(1.0, 0.94, 1.24);
    torso.position.set(0, 1.32 * s, 0);
    out(torso, 1.05, INK);
    elGroup.add(torso);

    var saddle = new THREE.Mesh(new THREE.CylinderGeometry(0.95 * s, 0.98 * s, 0.85 * s, 18, 1, true), clothMat);
    saddle.rotation.x = Math.PI / 2;
    saddle.position.set(0, 1.38 * s, 0);
    out(saddle, 1.04, INK);
    elGroup.add(saddle);

    [[-0.52, 0.62], [0.52, 0.62], [-0.52, -0.62], [0.52, -0.62]].forEach(function (p) {
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.32 * s, 0.95 * s, 14), ivoryMat);
      leg.position.set(p[0] * s, 0.48 * s, p[1] * s);
      out(leg, 1.07, INK);
      elGroup.add(leg);
    });

    var headMat = toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'cute', skinColor: 0xFFFDF7, blushColor: 0xFFB8BE }) });
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.84 * s, 22, 18), headMat);
    head.rotation.y = -Math.PI / 2;
    head.position.set(0, 1.88 * s, 1.08 * s);
    out(head, 1.05, INK);
    elGroup.add(head);

    [-1, 1].forEach(function (side) {
      var ear = new THREE.Mesh(new THREE.SphereGeometry(0.58 * s, 14, 12), ivoryMat);
      ear.scale.set(0.22, 0.95, 0.85);
      ear.position.set(side * 0.78 * s, 1.9 * s, 0.88 * s);
      ear.rotation.y = side * 0.42;
      out(ear, 1.07, INK);
      elGroup.add(ear);

      for (var t = 0; t < 3; t++) {
        var tk = new THREE.Mesh(new THREE.ConeGeometry(0.055 * s, 0.56 * s, 8), tuskMat);
        tk.position.set(side * (0.34 + t * 0.14) * s, (1.58 + t * 0.04) * s, 1.82 * s);
        tk.rotation.x = 1.15;
        tk.rotation.z = -side * 0.2;
        out(tk, 1.1, INK);
        elGroup.add(tk);
      }
    });

    var trunk = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.72 * s, 1.78 * s),
      new THREE.Vector3(0, 1.25 * s, 2.02 * s),
      new THREE.Vector3(0, 1.38 * s, 2.28 * s)
    ]), 14, 0.16 * s, 10, false), ivoryMat);
    out(trunk, 1.09, INK);
    elGroup.add(trunk);

    // Cute Chibi Golden Deer
    var deer = new THREE.Group();
    deer.position.set(2.05 * s, 0, 0.72 * s);
    deer.rotation.y = -0.58;
    root.add(deer);

    var deerMat = toon(0xF7C658, { steps: 3 });
    var dBody = new THREE.Mesh(new THREE.SphereGeometry(0.48 * s, 16, 14), deerMat);
    dBody.scale.set(0.88, 0.88, 1.28);
    dBody.position.set(0, 0.96 * s, 0);
    out(dBody, 1.06, INK);
    deer.add(dBody);

    [[-0.2, 0.4], [0.2, 0.4], [-0.2, -0.4], [0.2, -0.4]].forEach(function (p) {
      var dl = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * s, 0.07 * s, 0.78 * s, 8), deerMat);
      dl.position.set(p[0] * s, 0.39 * s, p[1] * s);
      out(dl, 1.1, INK);
      deer.add(dl);
    });

    var dHeadMat = toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'cute', skinColor: 0xF7C658, blushColor: 0xFFA298 }) });
    var dHead = new THREE.Mesh(new THREE.SphereGeometry(0.42 * s, 18, 16), dHeadMat);
    dHead.rotation.y = -Math.PI / 2;
    dHead.position.set(0, 1.62 * s, 0.56 * s);
    out(dHead, 1.06, INK);
    deer.add(dHead);

    [-1, 1].forEach(function (side) {
      var ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * s, 0.035 * s, 0.48 * s, 6), goldMat);
      ant.position.set(side * 0.2 * s, 2.08 * s, 0.52 * s);
      ant.rotation.z = -side * 0.35;
      out(ant, 1.14, INK);
      deer.add(ant);
    });

    var aura = ns.Three.createGlowSprite('#FFE899', 4.8 * s, 0.32);
    aura.position.set(0.4 * s, 2.0 * s, 0);
    root.add(aura);
    return { group: root, mandorla: null, aura: aura, baseY: 0 };
  }

  /* ==================== 7. COLORFUL CHIBI PAGODA, TREES, BRIDGE & LANDSCAPES ==================== */
  function buildGrandPagoda(opts) {
    opts = opts || {};
    var tiers = opts.tiers || 3;
    var baseR = opts.baseRadius || 1.4;
    var tierH = opts.tierHeight || 1.15;
    var bodyHex = opts.bodyColor || opts.wallColor || opts.baseColor || 0xFFF5DF;
    var roofHex = opts.roofColor || 0xDF6A46;
    var pillarHex = opts.pillarColor || 0xC84634;
    var glowHex = opts.glowColor || opts.trimColor || opts.goldColor || 0xFFE27C;
    var scale = opts.scale || 1.0;

    var g = new THREE.Group();
    var bodyMat = toon(bodyHex, { steps: 3 });
    var roofMat = toon(roofHex, { steps: 3 });
    var pillarMat = toon(pillarHex, { steps: 3 });
    var warmMat = toon(glowHex, { steps: 2, emissive: glowHex, emissiveIntensity: 0.72 });
    var goldMat = toon(0xF7CA52, { steps: 3 });

    var plinth = new THREE.Mesh(new THREE.CylinderGeometry(baseR * 1.24, baseR * 1.4, tierH * 0.48, 12), toon(0xE8D8BE, { steps: 2 }));
    plinth.position.y = tierH * 0.24;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    out(plinth, 1.03, INK);
    g.add(plinth);

    var y = tierH * 0.48;
    for (var i = 0; i < tiers; i++) {
      var sc = Math.pow(0.82, i);
      var r = baseR * sc;
      var h = tierH * (0.98 - i * 0.04);

      var core = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.76, h * 0.72, 10), bodyMat);
      core.position.y = y + h * 0.36;
      core.castShadow = true;
      out(core, 1.04, INK);
      g.add(core);

      var win = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.74, r * 0.74, h * 0.28, 10), warmMat);
      win.position.y = y + h * 0.38;
      g.add(win);

      for (var c = 0; c < 6; c++) {
        var ca = (c / 6) * Math.PI * 2 + Math.PI / 6;
        var col = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.075, r * 0.085, h * 0.72, 8), pillarMat);
        col.position.set(Math.cos(ca) * r * 0.88, y + h * 0.36, Math.sin(ca) * r * 0.88);
        out(col, 1.09, INK);
        g.add(col);
      }

      var pts = [
        new THREE.Vector2(r * 0.16, h * 0.58),
        new THREE.Vector2(r * 0.72, h * 0.28),
        new THREE.Vector2(r * 1.26, h * 0.04),
        new THREE.Vector2(r * 1.44, h * 0.22),
        new THREE.Vector2(r * 0.82, 0)
      ];
      var roof = new THREE.Mesh(new THREE.LatheGeometry(pts, 8), roofMat);
      roof.position.y = y + h * 0.68;
      roof.castShadow = true;
      out(roof, 1.038, INK);
      g.add(roof);
      y += h * 0.94;
    }

    var spire = new THREE.Mesh(new THREE.ConeGeometry(baseR * 0.18, tierH * 1.15, 10), goldMat);
    spire.position.y = y + tierH * 0.5;
    out(spire, 1.08, INK);
    g.add(spire);
    if (scale !== 1.0) g.scale.setScalar(scale);
    return g;
  }

  function buildOrganicTree(opts) {
    opts = opts || {};
    var s = opts.scale || 1.0;
    var leafHex = opts.leafColor || 0x72C864;
    var isBodhi = !!opts.isBodhi;
    var isJewel = !!opts.isJewel;
    var g = new THREE.Group();

    var barkMat = toon(isJewel ? 0xE6AE48 : 0xBA825A, { steps: 3 });
    var trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.12 * s, 0.95 * s, 0.08 * s),
      new THREE.Vector3(-0.06 * s, 1.95 * s, -0.04 * s)
    ]);
    var trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 10, 0.26 * s, 10, false), barkMat);
    trunk.castShadow = true;
    out(trunk, 1.07, INK);
    g.add(trunk);

    var leafMat = toon(leafHex, {
      steps: 3,
      emissive: isBodhi ? 0x6AA82E : (isJewel ? 0xB87E18 : 0x000000),
      emissiveIntensity: isBodhi || isJewel ? 0.18 : 0
    });

    var puffs = [
      [0, 2.55, 0, 1.32],
      [-0.95, 2.15, 0.35, 0.98],
      [0.98, 2.20, -0.28, 1.02],
      [0.32, 2.12, 0.88, 0.92],
      [-0.38, 2.26, -0.82, 0.94]
    ];
    var outlineCol = new THREE.Color(leafHex).multiplyScalar(0.45).getHex();
    puffs.forEach(function (b) {
      var puff = new THREE.Mesh(new THREE.SphereGeometry(b[3] * s, 16, 14), leafMat);
      puff.scale.set(1.12, 0.84, 1.08);
      puff.position.set(b[0] * s, b[1] * s, b[2] * s);
      puff.castShadow = true;
      out(puff, 1.045, outlineCol);
      g.add(puff);
    });

    // Cute tiny fruits or blossoms on the canopy!
    var dotCol = isBodhi ? 0xFFE678 : (isJewel ? 0x9AF2FF : 0xFFB8CE);
    var dotMat = toon(dotCol, { steps: 2, emissive: dotCol, emissiveIntensity: 0.25 });
    for (var i = 0; i < 6; i++) {
      var da = (i / 6) * Math.PI * 2;
      var dot = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 8, 8), dotMat);
      dot.position.set(Math.cos(da) * 1.12 * s, (2.15 + (i % 2) * 0.42) * s, Math.sin(da) * 1.08 * s);
      g.add(dot);
    }
    return g;
  }

  function buildArchBridge(length, width, colorHex) {
    var archH = 0.72;
    var trimHex = null;
    if (length && typeof length === 'object') {
      var o = length;
      length = o.length || o.span || 5.2;
      width = o.width || 1.5;
      archH = o.archHeight || 0.78;
      colorHex = o.color || o.colorHex || 0xE66448;
      trimHex = o.trimColor || 0xF7CA52;
    }
    length = Number(length) || 5.2;
    width = Number(width) || 1.5;
    var g = new THREE.Group();
    var mat = toon(colorHex || 0xE66448, { steps: 3 });
    var railMat = toon(trimHex || 0xF7CA52, { steps: 3 });
    var pts = [];
    for (var i = 0; i <= 14; i++) {
      var t = i / 14;
      pts.push(new THREE.Vector3(0, Math.sin(t * Math.PI) * archH, (t - 0.5) * length));
    }
    for (var s = 0; s < pts.length - 1; s++) {
      var a = pts[s], b = pts[s + 1];
      var segLen = a.distanceTo(b) + 0.05;
      var plank = new THREE.Mesh(new THREE.BoxGeometry(width, 0.16, segLen), mat);
      plank.position.copy(a).lerp(b, 0.5);
      plank.lookAt(b);
      out(plank, 1.04, INK);
      g.add(plank);
    }
    [-1, 1].forEach(function (side) {
      var railPts = pts.map(function (p) { return new THREE.Vector3(side * (width * 0.48), p.y + 0.56, p.z); });
      var rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 20, 0.075, 8, false), railMat);
      out(rail, 1.09, INK);
      g.add(rail);
      for (var p = 0; p < pts.length; p += 4) {
        var post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.72, 8), railMat);
        post.position.set(side * (width * 0.48), pts[p].y + 0.34, pts[p].z);
        out(post, 1.09, INK);
        g.add(post);
      }
    });
    return g;
  }

  function buildCloudIsland(radius, cloudColor, trimColor) {
    if (radius && typeof radius === 'object') {
      var o = radius;
      radius = o.radius || 2.5;
      cloudColor = o.cloudColor || o.color || 0xFFFDF8;
      trimColor = o.trimColor || o.glowColor || 0xF7CA52;
    }
    radius = Number(radius) || 2.5;
    var g = new THREE.Group();
    var cMat = toon(cloudColor || 0xFFFDF8, { steps: 2, emissive: 0xFFF0DE, emissiveIntensity: 0.2 });
    for (var i = 0; i < 8; i++) {
      var a = (i / 8) * Math.PI * 2;
      var puff = new THREE.Mesh(new THREE.SphereGeometry(radius * (0.4 + (i % 2) * 0.08), 14, 12), cMat);
      puff.scale.set(1.22, 0.56, 1.12);
      puff.position.set(Math.cos(a) * radius * 0.65, (i % 2) * 0.1, Math.sin(a) * radius * 0.65);
      out(puff, 1.04, 0x8BA8AC);
      g.add(puff);
    }
    var deck = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.88, radius * 0.66, 0.36, 22), toon(0x98DC74, { steps: 3 }));
    g.add(deck);
    var goldRim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.88, 0.055, 10, 40), toon(trimColor || 0xF7CA52, { steps: 2 }));
    goldRim.rotation.x = Math.PI / 2;
    goldRim.position.y = 0.18;
    out(goldRim, 1.05, INK);
    g.add(goldRim);
    return g;
  }

  function buildLanternPillar(x, z, glowHex) {
    var g = new THREE.Group();
    g.position.set(x, 0, z);
    var stone = toon(0xE8D8BE, { steps: 2 });
    var col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.95, 10), stone);
    col.position.y = 0.98;
    out(col, 1.06, INK);
    g.add(col);
    var lamp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.30, 0.28, 0.48, 8),
      toon(glowHex || 0xFFE68A, { steps: 2, emissive: glowHex || 0xFFB838, emissiveIntensity: 0.9 })
    );
    lamp.position.y = 2.22;
    out(lamp, 1.07, 0x8A5218);
    g.add(lamp);
    var cap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.38, 8), toon(0xDF6A46, { steps: 2 }));
    cap.position.y = 2.66;
    out(cap, 1.06, INK);
    g.add(cap);
    var halo = ns.Three.createGlowSprite(glowHex || '#FFE084', 2.6, 0.45);
    halo.position.y = 2.22;
    g.add(halo);
    return g;
  }

  /* ==================== 8. CHIBI ENSEMBLE CHARACTERS & CREATURES ==================== */
  function buildPretaFigure(scale) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var skinMat = toon(0xB8AEAC, { steps: 3 });
    var loinMat = toon(0x7A5E4E, { steps: 2 });
    var belly = new THREE.Mesh(new THREE.SphereGeometry(0.42 * s, 16, 14), skinMat);
    belly.position.y = 0.72 * s;
    out(belly, 1.06, INK);
    g.add(belly);
    var cloth = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * s, 0.32 * s, 0.28 * s, 12), loinMat);
    cloth.position.y = 0.56 * s;
    g.add(cloth);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.44 * s, 20, 16), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'sad', skinColor: 0xB8AEAC, blushColor: 0xC8A8B2 }) }));
    head.rotation.y = -Math.PI / 2;
    head.position.y = 1.48 * s;
    out(head, 1.055, INK);
    g.add(head);
    return g;
  }

  function buildHellGuard(scale) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var armorMat = toon(0x463C4A, { steps: 3 });
    var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * s, 0.34 * s, 0.88 * s, 12), armorMat);
    torso.position.y = 0.78 * s;
    out(torso, 1.06, INK);
    g.add(torso);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.46 * s, 20, 16), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'fierce', skinColor: 0xD46858, blushColor: 0xE88278 }) }));
    head.rotation.y = -Math.PI / 2;
    head.position.y = 1.56 * s;
    out(head, 1.06, INK);
    g.add(head);
    [-1, 1].forEach(function (side) {
      var horn = new THREE.Mesh(new THREE.ConeGeometry(0.08 * s, 0.36 * s, 6), toon(0xF5D278, { steps: 2 }));
      horn.position.set(side * 0.32 * s, 1.98 * s, 0);
      horn.rotation.z = -side * 0.45;
      out(horn, 1.1, INK);
      g.add(horn);
    });
    return g;
  }

  function buildSufferingBeing(isCold, scale) {
    var s = scale || 1.0;
    var g = new THREE.Group();
    var col = isCold ? 0x9CD4FA : 0xDE8876;
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.36 * s, 0.72 * s, 14), toon(col, { steps: 2 }));
    body.position.y = 0.42 * s;
    out(body, 1.06, INK);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.38 * s, 18, 16), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'sad', skinColor: col }) }));
    head.rotation.y = -Math.PI / 2;
    head.position.y = 1.08 * s;
    out(head, 1.06, INK);
    g.add(head);
    return g;
  }

  /* ===== ADORABLE CHIBI LITTLE MONK / LAYPERSON (MATCHES REFERENCE IMAGE!) ===== */
  function buildHumanOrMonk(opts) {
    var cfg = opts || {};
    var s = cfg.scale || 1.0;
    var g = new THREE.Group();
    var isMonk = cfg.monk !== false;
    var skinHex = cfg.skinColor || 0xFCE8D5;
    var innerHex = cfg.innerColor || (isMonk ? 0xF7BC4E : (cfg.robeColor || 0xE88D4F));
    var robeHex = cfg.robeColor || (isMonk ? 0x7A3A26 : 0xD9822B);
    var accentHex = cfg.accentColor || 0xF5C856;

    var skinMat = toon(skinHex, { steps: 3 });
    var innerMat = toon(innerHex, { steps: 3 });
    var robeMat = toon(robeHex, { steps: 3 });
    var accentMat = toon(accentHex, { steps: 3 });

    var seated = !!cfg.seated;
    if (cfg.inLotus) {
      g.add(ns.Three.createLotusMesh(0.76 * s, cfg.lotusColor || 0xFFA2BE));
    }

    var bodyY = seated ? 0.24 * s : 0.0;
    if (!seated) {
      var skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.44 * s, 0.72 * s, 16), robeMat);
      skirt.position.y = 0.36 * s;
      skirt.castShadow = true;
      out(skirt, 1.055, INK);
      g.add(skirt);
    } else {
      var lap = new THREE.Mesh(new THREE.CylinderGeometry(0.46 * s, 0.56 * s, 0.28 * s, 18), robeMat);
      lap.position.y = bodyY;
      out(lap, 1.05, INK);
      g.add(lap);
    }

    var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.40 * s, 0.68 * s, 16), innerMat);
    torso.position.y = bodyY + (seated ? 0.44 : 0.88) * s;
    torso.castShadow = true;
    out(torso, 1.06, INK);
    g.add(torso);

    // Draped brown kasaya over left shoulder with signature ring clasp!
    var cloak = new THREE.Mesh(new THREE.CylinderGeometry(0.30 * s, 0.42 * s, 0.64 * s, 16, 1, false, Math.PI * 0.08, Math.PI * 1.25), robeMat);
    cloak.position.y = torso.position.y;
    cloak.rotation.y = 0.25;
    out(cloak, 1.06, INK);
    g.add(cloak);

    if (isMonk) {
      var clasp = new THREE.Mesh(new THREE.TorusGeometry(0.075 * s, 0.02 * s, 8, 18), accentMat);
      clasp.position.set(0.18 * s, torso.position.y + 0.14 * s, 0.33 * s);
      out(clasp, 1.12, INK);
      g.add(clasp);
    }

    // Folded meditation hands
    var hands = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 12, 10), skinMat);
    hands.scale.set(1.25, 0.78, 0.9);
    hands.position.set(0, torso.position.y - 0.18 * s, 0.36 * s);
    out(hands, 1.1, INK);
    g.add(hands);

    // HUGE adorable Chibi head with serene closed eyes & rosy cheeks!
    var headMat = toon(0xFFFFFF, {
      steps: 2,
      map: faceTex({
        mood: cfg.mood || 'serene',
        skinColor: skinHex,
        hairColor: isMonk ? 0xE6D8C8 : 0x3D2E28,
        shaved: isMonk
      })
    });
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.50 * s, 28, 22), headMat);
    head.rotation.y = -Math.PI / 2;
    head.position.y = torso.position.y + 0.80 * s;
    head.castShadow = true;
    out(head, 1.05, INK);
    g.add(head);

    [-1, 1].forEach(function (side) {
      var ear = new THREE.Mesh(new THREE.SphereGeometry(0.105 * s, 12, 10), skinMat);
      ear.scale.set(0.65, 1.2, 0.8);
      ear.position.set(side * 0.49 * s, head.position.y - 0.04 * s, -0.02 * s);
      out(ear, 1.1, INK);
      g.add(ear);
    });

    if (cfg.hat) {
      var hat = new THREE.Mesh(new THREE.ConeGeometry(0.64 * s, 0.28 * s, 16), toon(0xE8C884, { steps: 2 }));
      hat.position.y = head.position.y + 0.42 * s;
      out(hat, 1.05, INK);
      g.add(hat);
    } else if (!isMonk) {
      var hair = new THREE.Mesh(new THREE.SphereGeometry(0.515 * s, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.48), toon(0x3D2E28, { steps: 2 }));
      hair.position.y = head.position.y + 0.05 * s;
      out(hair, 1.045, INK);
      g.add(hair);
    }

    return g;
  }

  function buildHeavenlyGuardian(opts) {
    var cfg = opts || {};
    var s = cfg.scale || 1.0;
    var g = new THREE.Group();
    var armorHex = cfg.armorColor || cfg.color || 0xE5A824;
    var isWhiteArmor = new THREE.Color(armorHex).getHSL({ h: 0, s: 0, l: 0 }).l > 0.85;
    var armorColor = isWhiteArmor ? 0xD2DEE8 : armorHex;
    var armorMat = toon(armorColor, { steps: 3 });
    var trimMat = toon(cfg.trimColor || 0xE5AA28, { steps: 3 });
    var bootMat = toon(0x3E3446, { steps: 2 });
    var sashMat = toon(isWhiteArmor ? 0xC83E32 : 0xBA3228, { steps: 2 });
    var skinHex = cfg.skinColor || 0xF0C69E;
    var skinMat = toon(skinHex, { steps: 3 });
    var woodMat = toon(0x8C522E, { steps: 2 });
    var steelMat = toon(0xC2D4E4, { steps: 3 });

    // Sturdy boots & legs
    [-1, 1].forEach(function (side) {
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.16 * s, 0.36 * s, 10), bootMat);
      leg.position.set(side * 0.18 * s, 0.18 * s, 0);
      out(leg, 1.08, INK);
      g.add(leg);
      var foot = new THREE.Mesh(new THREE.SphereGeometry(0.15 * s, 10, 8), bootMat);
      foot.scale.set(1.0, 0.55, 1.35);
      foot.position.set(side * 0.18 * s, 0.06 * s, 0.08 * s);
      out(foot, 1.08, INK);
      g.add(foot);
    });

    // Armored skirt / faulds + waist belt
    var skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.32 * s, 0.44 * s, 0.36 * s, 12), armorMat);
    skirt.position.y = 0.46 * s;
    out(skirt, 1.055, INK);
    g.add(skirt);
    var belt = new THREE.Mesh(new THREE.TorusGeometry(0.35 * s, 0.055 * s, 8, 20), trimMat);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.62 * s;
    out(belt, 1.08, INK);
    g.add(belt);

    // Armored chest + golden chest plate
    var chest = new THREE.Mesh(new THREE.CylinderGeometry(0.38 * s, 0.33 * s, 0.58 * s, 14), armorMat);
    chest.position.y = 0.88 * s;
    chest.castShadow = true;
    out(chest, 1.055, INK);
    g.add(chest);
    var frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.36 * s, 0.34 * s, 0.12 * s), trimMat);
    frontPlate.position.set(0, 0.90 * s, 0.32 * s);
    out(frontPlate, 1.08, INK);
    g.add(frontPlate);

    // Flowing colored scarf / cape behind
    var cape = new THREE.Mesh(new THREE.BoxGeometry(0.62 * s, 0.78 * s, 0.08 * s), sashMat);
    cape.position.set(0, 0.74 * s, -0.36 * s);
    cape.rotation.x = 0.18;
    out(cape, 1.06, INK);
    g.add(cape);

    // Golden shoulder pauldrons & cute warrior arms
    [-1, 1].forEach(function (side) {
      var pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.22 * s, 12, 10), trimMat);
      pauldron.scale.set(1.12, 0.82, 1.0);
      pauldron.position.set(side * 0.42 * s, 1.08 * s, 0);
      out(pauldron, 1.08, INK);
      g.add(pauldron);

      var arm = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * s, 0.10 * s, 0.48 * s, 10), armorMat);
      arm.position.set(side * 0.46 * s, 0.84 * s, 0.14 * s);
      arm.rotation.z = side * 0.25;
      arm.rotation.x = -0.55;
      out(arm, 1.08, INK);
      g.add(arm);

      var hand = new THREE.Mesh(new THREE.SphereGeometry(0.10 * s, 10, 8), skinMat);
      hand.position.set(side * 0.50 * s, 0.68 * s, 0.32 * s);
      out(hand, 1.1, INK);
      g.add(hand);
    });

    // Cute heroic Chibi head
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.46 * s, 24, 20), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: cfg.mood || 'happy', skinColor: skinHex, blushColor: '#F29A8E' }) }));
    head.rotation.y = -Math.PI / 2;
    head.position.y = 1.62 * s;
    head.castShadow = true;
    out(head, 1.05, INK);
    g.add(head);

    // Ornate golden helmet with crest & wing fins
    var helmBand = new THREE.Mesh(new THREE.CylinderGeometry(0.44 * s, 0.48 * s, 0.18 * s, 16), trimMat);
    helmBand.position.y = 1.98 * s;
    out(helmBand, 1.06, INK);
    g.add(helmBand);
    var helmDome = new THREE.Mesh(new THREE.SphereGeometry(0.45 * s, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), armorMat);
    helmDome.position.y = 1.94 * s;
    out(helmDome, 1.055, INK);
    g.add(helmDome);
    var helmSpire = new THREE.Mesh(new THREE.ConeGeometry(0.14 * s, 0.44 * s, 8), trimMat);
    helmSpire.position.y = 2.42 * s;
    out(helmSpire, 1.08, INK);
    g.add(helmSpire);
    [-1, 1].forEach(function (side) {
      var fin = new THREE.Mesh(new THREE.ConeGeometry(0.08 * s, 0.32 * s, 5), sashMat);
      fin.position.set(side * 0.44 * s, 2.14 * s, -0.02 * s);
      fin.rotation.z = -side * 0.72;
      out(fin, 1.1, INK);
      g.add(fin);
    });

    // Iconic 4 Heavenly King weapons (clear visual distinction!)
    var wp = cfg.weapon || '';
    if (wp === 'lute') {
      var lute = new THREE.Group();
      lute.position.set(0.18 * s, 0.90 * s, 0.48 * s);
      lute.rotation.set(0.15, -0.2, 0.45);
      var lBody = new THREE.Mesh(new THREE.SphereGeometry(0.24 * s, 12, 10), woodMat);
      lBody.scale.set(0.88, 1.25, 0.45);
      out(lBody, 1.08, INK);
      lute.add(lBody);
      var lNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * s, 0.055 * s, 0.65 * s, 8), trimMat);
      lNeck.position.y = 0.46 * s;
      out(lNeck, 1.1, INK);
      lute.add(lNeck);
      g.add(lute);
    } else if (wp === 'sword') {
      var sword = new THREE.Group();
      sword.position.set(0.56 * s, 1.05 * s, 0.38 * s);
      sword.rotation.z = -0.18;
      var blade = new THREE.Mesh(new THREE.BoxGeometry(0.11 * s, 1.18 * s, 0.04 * s), steelMat);
      blade.position.y = 0.56 * s;
      out(blade, 1.08, INK);
      sword.add(blade);
      var guard = new THREE.Mesh(new THREE.BoxGeometry(0.32 * s, 0.08 * s, 0.1 * s), trimMat);
      out(guard, 1.08, INK);
      sword.add(guard);
      g.add(sword);
    } else if (wp === 'pagoda' || wp === 'stupa') {
      var stupa = new THREE.Group();
      stupa.position.set(-0.52 * s, 0.92 * s, 0.44 * s);
      var sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.22 * s, 0.22 * s, 6), trimMat);
      out(sBase, 1.08, INK);
      stupa.add(sBase);
      var sMid = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.17 * s, 0.22 * s, 6), sashMat);
      sMid.position.y = 0.2 * s;
      out(sMid, 1.08, INK);
      stupa.add(sMid);
      var sTop = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 0.28 * s, 6), trimMat);
      sTop.position.y = 0.42 * s;
      out(sTop, 1.08, INK);
      stupa.add(sTop);
      g.add(stupa);
    } else if (wp === 'umbrella' || wp === 'parasol') {
      var par = new THREE.Group();
      par.position.set(0.54 * s, 1.12 * s, 0.36 * s);
      par.rotation.z = -0.12;
      var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.036 * s, 0.036 * s, 1.55 * s, 8), trimMat);
      pole.position.y = 0.15 * s;
      out(pole, 1.1, INK);
      par.add(pole);
      var canopy = new THREE.Mesh(new THREE.ConeGeometry(0.56 * s, 0.34 * s, 10), sashMat);
      canopy.position.y = 0.92 * s;
      out(canopy, 1.06, INK);
      par.add(canopy);
      var rim = new THREE.Mesh(new THREE.TorusGeometry(0.54 * s, 0.035 * s, 6, 18), trimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.76 * s;
      par.add(rim);
      g.add(par);
    } else if (wp === 'spear') {
      var spear = new THREE.Group();
      spear.position.set(0.56 * s, 1.0 * s, 0.32 * s);
      var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038 * s, 0.038 * s, 1.85 * s, 8), woodMat);
      out(shaft, 1.1, INK);
      spear.add(shaft);
      var tip = new THREE.Mesh(new THREE.ConeGeometry(0.11 * s, 0.38 * s, 4), steelMat);
      tip.position.y = 1.05 * s;
      out(tip, 1.08, INK);
      spear.add(tip);
      g.add(spear);
    }

    return g;
  }

  function buildApsaraCelestial(opts) {
    var cfg = opts || {};
    var s = cfg.scale || 1.0;
    var g = new THREE.Group();
    var silkHex = cfg.silkColor || cfg.ribbonColor || 0xF06E9E;
    var silkMat = toon(silkHex, { steps: 3, emissive: silkHex, emissiveIntensity: 0.14 });
    var skinMat = toon(0xF5D2B2, { steps: 2 });
    var hairMat = toon(0x3B2822, { steps: 2 });
    var goldMat = toon(0xE5AA28, { steps: 2 });

    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.38 * s, 0.94 * s, 14), silkMat);
    body.rotation.x = 0.65;
    out(body, 1.06, INK);
    g.add(body);

    var head = new THREE.Mesh(new THREE.SphereGeometry(0.32 * s, 18, 16), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'bliss', skinColor: 0xF5D2B2, blushColor: '#F294A4' }) }));
    head.rotation.y = -Math.PI / 2;
    head.position.set(0, 0.56 * s, 0.44 * s);
    out(head, 1.06, INK);
    g.add(head);

    var bun = new THREE.Mesh(new THREE.SphereGeometry(0.18 * s, 12, 10), hairMat);
    bun.position.set(0, 0.84 * s, 0.34 * s);
    out(bun, 1.08, INK);
    g.add(bun);
    var pin = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * s, 0.025 * s, 0.44 * s, 6), goldMat);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(0, 0.86 * s, 0.34 * s);
    g.add(pin);

    [-1, 1].forEach(function (side) {
      var arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055 * s, 0.05 * s, 0.38 * s, 8), skinMat);
      arm.position.set(side * 0.28 * s, 0.34 * s, 0.26 * s);
      arm.rotation.z = side * 0.9;
      out(arm, 1.08, INK);
      g.add(arm);

      var rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.16 * s, 0.35 * s, 0.22 * s),
        new THREE.Vector3(side * 0.72 * s, 0.62 * s, -0.32 * s),
        new THREE.Vector3(side * 0.46 * s, 0.18 * s, -1.05 * s)
      ]), 14, 0.06 * s, 6, false), silkMat);
      out(rib, 1.08, new THREE.Color(silkHex).multiplyScalar(0.55).getHex());
      g.add(rib);
    });
    return g;
  }

  function buildCreature(type, scale) {
    var s = scale || 1.0;
    if (type === 'chick') return buildChibiChick(s);
    var g = new THREE.Group();
    if (type === 'buffalo') {
      var bMat = toon(0x6E6460, { steps: 3 });
      var body = new THREE.Mesh(new THREE.SphereGeometry(0.62 * s, 18, 14), bMat);
      body.scale.set(0.95, 0.88, 1.28);
      body.position.y = 0.88 * s;
      out(body, 1.055, INK);
      g.add(body);
      var hd = new THREE.Mesh(new THREE.SphereGeometry(0.46 * s, 16, 14), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'cute', skinColor: 0x6E6460 }) }));
      hd.rotation.y = -Math.PI / 2;
      hd.position.set(0, 1.18 * s, 0.78 * s);
      out(hd, 1.06, INK);
      g.add(hd);
    } else if (type === 'crane') {
      var wMat = toon(0xFFFDF8, { steps: 2 });
      var bd = new THREE.Mesh(new THREE.SphereGeometry(0.32 * s, 14, 12), wMat);
      bd.scale.set(0.85, 0.85, 1.35);
      out(bd, 1.07, INK);
      g.add(bd);
      [-1, 1].forEach(function (side) {
        var wing = new THREE.Mesh(new THREE.BoxGeometry(1.12 * s, 0.06 * s, 0.42 * s), wMat);
        wing.position.set(side * 0.62 * s, 0.08 * s, 0);
        wing.rotation.z = side * 0.22;
        out(wing, 1.06, INK);
        g.add(wing);
      });
    } else if (type === 'lion') {
      var fur = toon(0xF2AE44, { steps: 3 });
      var mane = toon(0xC86828, { steps: 3 });
      var lbd = new THREE.Mesh(new THREE.SphereGeometry(0.52 * s, 16, 14), fur);
      lbd.scale.set(0.95, 0.9, 1.25);
      lbd.position.y = 0.78 * s;
      out(lbd, 1.06, INK);
      g.add(lbd);
      var mn = new THREE.Mesh(new THREE.SphereGeometry(0.48 * s, 16, 14), mane);
      mn.position.set(0, 1.12 * s, 0.6 * s);
      out(mn, 1.06, INK);
      g.add(mn);
      var lhd = new THREE.Mesh(new THREE.SphereGeometry(0.38 * s, 16, 14), toon(0xFFFFFF, { steps: 2, map: faceTex({ mood: 'cute', skinColor: 0xF2AE44 }) }));
      lhd.rotation.y = -Math.PI / 2;
      lhd.position.set(0, 1.14 * s, 0.84 * s);
      out(lhd, 1.06, INK);
      g.add(lhd);
    }
    return g;
  }

  function buildFloatingTag(text, accentHex) {
    var font = '700 22px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
    var meas = document.createElement('canvas').getContext('2d');
    meas.font = font;
    var tw = meas.measureText(text).width;
    var w = Math.max(150, Math.ceil(tw) + 44);
    var h = 50;
    var dpr = 2;
    var cv = document.createElement('canvas');
    cv.width = w * dpr;
    cv.height = h * dpr;
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);

    ctx.fillStyle = 'rgba(255, 251, 242, 0.96)';
    ctx.beginPath();
    var r = 18;
    if (ctx.roundRect) ctx.roundRect(4, 4, w - 8, h - 8, r);
    else ctx.rect(4, 4, w - 8, h - 8);
    ctx.fill();
    ctx.strokeStyle = accentHex || '#3B2822';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#3B2822';
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2);

    var tex = new THREE.CanvasTexture(cv);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    var worldH = 0.56;
    sp.scale.set(worldH * (w / h), worldH, 1);
    sp.renderOrder = 12;
    return sp;
  }

  ns.Sculpt = {
    buildSculptedTerrain: buildSculptedTerrain,
    buildLotusThrone: buildLotusThrone,
    buildSacredMandorla: buildSacredMandorla,
    buildBuddhaStatue: buildBuddhaStatue,
    buildAsuraStatue: buildAsuraStatue,
    buildWhiteElephantAndDeer: buildWhiteElephantAndDeer,
    buildGrandPagoda: buildGrandPagoda,
    buildOrganicTree: buildOrganicTree,
    buildArchBridge: buildArchBridge,
    buildCloudIsland: buildCloudIsland,
    buildLanternPillar: buildLanternPillar,
    buildPretaFigure: buildPretaFigure,
    buildHellGuard: buildHellGuard,
    buildSufferingBeing: buildSufferingBeing,
    buildHumanOrMonk: buildHumanOrMonk,
    buildHeavenlyGuardian: buildHeavenlyGuardian,
    buildApsaraCelestial: buildApsaraCelestial,
    buildCreature: buildCreature,
    buildChibiChick: buildChibiChick,
    buildChibiTreeStump: buildChibiTreeStump,
    buildFloatingLeaves: buildFloatingLeaves,
    buildChibiShrub: buildChibiShrub,
    buildWildflowerCluster: buildWildflowerCluster,
    buildFloatingTag: buildFloatingTag
  };
})(window);
