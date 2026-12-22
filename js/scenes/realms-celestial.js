(function (global) {
 'use strict';

  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  ns.RealmBuilders = ns.RealmBuilders || {};

  /* =========================================================================
     SHARED ES5 PROCEDURAL HELPERS (Three.js r128-r146 compatible)
     ========================================================================= */

  function getSculpt() {
    return ns.Sculpt || {};
  }

  function getThreeHelpers() {
    return ns.Three || {};
  }

  function matStd(color, opts) {
    var o = opts || {};
    return new THREE.MeshStandardMaterial({
      color: color,
      roughness: o.roughness !== undefined ? o.roughness : 0.45,
      metalness: o.metalness !== undefined ? o.metalness : 0.15,
      emissive: o.emissive !== undefined ? o.emissive : 0x000000,
      emissiveIntensity: o.emissiveIntensity !== undefined ? o.emissiveIntensity : 0.0,
      transparent: o.transparent !== undefined ? o.transparent : false,
      opacity: o.opacity !== undefined ? o.opacity : 1.0,
      side: o.side !== undefined ? o.side : THREE.FrontSide,
      depthWrite: o.depthWrite !== undefined ? o.depthWrite : (o.transparent ? false : true),
      bumpMap: o.bumpMap || null,
      bumpScale: o.bumpScale !== undefined ? o.bumpScale : 0.05
    });
  }

  function matBasic(color, opts) {
    var o = opts || {};
    return new THREE.MeshBasicMaterial({
      color: color,
      transparent: o.transparent !== undefined ? o.transparent : false,
      opacity: o.opacity !== undefined ? o.opacity : 1.0,
      side: o.side !== undefined ? o.side : THREE.FrontSide,
      blending: o.blending !== undefined ? o.blending : THREE.NormalBlending,
      depthWrite: o.depthWrite !== undefined ? o.depthWrite : false
    });
  }

  function safeAddTag(ctx, parent, text, y, accentHex) {
    if (ctx && typeof ctx.addTag === 'function' && text) {
      ctx.addTag(parent, text, y, accentHex);
    } else if (getSculpt().buildFloatingTag && text) {
      var tag = getSculpt().buildFloatingTag(text, accentHex || '#f6d365');
      if (tag) {
        tag.position.set(0, y, 0);
        parent.add(tag);
      }
    }
  }

  function makeGlow(colorHex, size, opacity) {
    var TH = getThreeHelpers();
    if (typeof TH.createGlowSprite === 'function') {
      var sp = TH.createGlowSprite(colorHex, size, opacity);
      if (sp) return sp;
    }
    var g = new THREE.Mesh(
      new THREE.SphereGeometry(size * 0.25, 12, 12),
      matBasic(colorHex, {
        transparent: true,
        opacity: (opacity !== undefined ? opacity : 0.5) * 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
 );
    return g;
  }

  function makeLotus(scale, petalColor, centerColor) {
    var TH = getThreeHelpers();
    if (typeof TH.createLotusMesh === 'function') {
      var lm = TH.createLotusMesh(scale, petalColor, centerColor);
      if (lm) return lm;
    }
    var g = new THREE.Group();
    var pMat = matStd(petalColor || 0xff9ec4, {
      roughness: 0.35,
      emissive: petalColor || 0xff6fa8,
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide
    });
    var cMat = matStd(centerColor || 0xffd54f, {
      roughness: 0.3,
      metalness: 0.4,
      emissive: 0xffb300,
      emissiveIntensity: 0.45
    });
    var ring, count, i, a, petal;
    for (ring = 0; ring < 2; ring++) {
      count = ring === 0 ? 8 : 10;
      for (i = 0; i < count; i++) {
        a = (i / count) * Math.PI * 2 + ring * 0.2;
        petal = new THREE.Mesh(new THREE.ConeGeometry(0.18 * scale, 0.52 * scale, 5), pMat);
        petal.position.set(
          Math.cos(a) * (0.22 + ring * 0.14) * scale,
          (0.12 - ring * 0.04) * scale,
          Math.sin(a) * (0.22 + ring * 0.14) * scale
 );
        petal.rotation.z = -Math.cos(a) * (0.75 + ring * 0.35);
        petal.rotation.x = Math.sin(a) * (0.75 + ring * 0.35);
        g.add(petal);
      }
    }
    var core = new THREE.Mesh(new THREE.SphereGeometry(0.16 * scale, 10, 8), cMat);
    core.scale.y = 0.65;
    core.position.y = 0.12 * scale;
    g.add(core);
    return g;
  }

  function makeLilyPad(radius, color) {
    var padGeo = new THREE.CircleGeometry(radius, 18, 0.18, Math.PI * 2 - 0.36);
    padGeo.rotateX(-Math.PI / 2);
    var padMat = matStd(color || 0x2e7d5f, {
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    return new THREE.Mesh(padGeo, padMat);
  }

  function makeCloudIsland(radius, height, colorHex, glowHex) {
    var S = getSculpt();
    if (typeof S.buildCloudIsland === 'function') {
      var ci = S.buildCloudIsland({
        radius: radius,
        height: height,
        color: colorHex,
        glowColor: glowHex
      });
      if (ci) return ci;
    }
    var g = new THREE.Group();
    var cMat = matStd(colorHex || 0xfff8f0, {
      roughness: 0.75,
      metalness: 0.05,
      emissive: glowHex || 0xffe4b5,
      emissiveIntensity: 0.18
    });
    var base = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.48, height, 10), cMat);
    base.position.y = -height * 0.5;
    g.add(base);
    var puffs = 7;
    var i, a, r, p;
    for (i = 0; i < puffs; i++) {
      a = (i / puffs) * Math.PI * 2;
      r = radius * (0.58 + (i % 2) * 0.2);
      p = new THREE.Mesh(new THREE.SphereGeometry(radius * (0.34 + (i % 3) * 0.05), 10, 8), cMat);
      p.scale.set(1.2, 0.52, 1.1);
      p.position.set(Math.cos(a) * r, -height * 0.18, Math.sin(a) * r);
      g.add(p);
    }
    return g;
  }

  function buildOctagonalTerrace(radius, height, matTop, matSide, matGold, matSub) {
    var g = new THREE.Group();
    var main = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.04, height, 8), matSide);
    main.position.y = -height * 0.5;
    main.receiveShadow = true;
    g.add(main);

    var topCap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.99, radius, 0.14, 8), matTop);
    topCap.position.y = -0.04;
    topCap.receiveShadow = true;
    g.add(topCap);

    var goldRim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.02, radius * 1.02, 0.12, 8, 1, true), matGold);
    goldRim.position.y = -0.09;
    g.add(goldRim);

    var lowerRim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.06, radius * 1.08, 0.16, 8), matSub || matGold);
    lowerRim.position.y = -height + 0.08;
    g.add(lowerRim);

    var ringGeo = new THREE.TorusGeometry(radius * 0.72, 0.045, 6, 8);
    ringGeo.rotateX(Math.PI / 2);
    ringGeo.rotateY(Math.PI / 8);
    var inlay = new THREE.Mesh(ringGeo, matGold);
    inlay.position.y = 0.04;
    g.add(inlay);

    return g;
  }

  function isAngleOpen(angle, openAngles, halfWidth) {
    if (!openAngles || !openAngles.length) return false;
    var i, diff;
    for (i = 0; i < openAngles.length; i++) {
      diff = Math.atan2(Math.sin(angle - openAngles[i]), Math.cos(angle - openAngles[i]));
      if (Math.abs(diff) < halfWidth) return true;
    }
    return false;
  }

  function buildOctagonalBalustrade(radius, yBase, height, matStone, matGold, openIndices, capColor) {
    var g = new THREE.Group();
    var sides = 8;
    var i, a0, a1, x0, z0, x1, z1, mx, mz, len, ang;
    var postGeo = new THREE.CylinderGeometry(0.095, 0.115, height, 6);
    var capGeo = new THREE.SphereGeometry(0.11, 8, 8);
    var capMat = matStd(capColor !== undefined ? capColor : 0xf6d365, {
      roughness: 0.25,
      metalness: 0.65,
      emissive: capColor !== undefined ? capColor : 0xffaa33,
      emissiveIntensity: 0.25
    });

    for (i = 0; i < sides; i++) {
      a0 = (i / sides) * Math.PI * 2 + Math.PI / 8;
      x0 = Math.cos(a0) * radius;
      z0 = Math.sin(a0) * radius;

      var post = new THREE.Mesh(postGeo, matStone);
      post.position.set(x0, yBase + height * 0.5, z0);
      g.add(post);

      var finial = new THREE.Mesh(capGeo, capMat);
      finial.scale.set(0.9, 1.35, 0.9);
      finial.position.set(x0, yBase + height + 0.12, z0);
      g.add(finial);

      var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 6), matGold);
      collar.position.set(x0, yBase + height, z0);
      g.add(collar);
    }

    for (i = 0; i < sides; i++) {
      if (openIndices && openIndices.indexOf(i) !== -1) continue;
      a0 = (i / sides) * Math.PI * 2 + Math.PI / 8;
      a1 = ((i + 1) / sides) * Math.PI * 2 + Math.PI / 8;
      x0 = Math.cos(a0) * radius;
      z0 = Math.sin(a0) * radius;
      x1 = Math.cos(a1) * radius;
      z1 = Math.sin(a1) * radius;
      mx = (x0 + x1) * 0.5;
      mz = (z0 + z1) * 0.5;
      len = Math.sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
      ang = -Math.atan2(z1 - z0, x1 - x0);

      var seg = new THREE.Group();
      seg.position.set(mx, yBase, mz);
      seg.rotation.y = ang;

      var topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.09, 0.12), matStone);
      topRail.position.y = height - 0.05;
      seg.add(topRail);

      var trimRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.04, 0.14), matGold);
      trimRail.position.y = height + 0.01;
      seg.add(trimRail);

      var botRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.1, 0.12), matStone);
      botRail.position.y = 0.08;
      seg.add(botRail);

      var panel = new THREE.Mesh(new THREE.BoxGeometry(len - 0.18, height * 0.56, 0.05), matStone);
      panel.position.y = height * 0.44;
      seg.add(panel);

      var midCount = 3;
      var k, px, bal;
      for (k = 1; k <= midCount; k++) {
        px = -len * 0.5 + (k / (midCount + 1)) * len;
        bal = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, height * 0.72, 6), matGold);
        bal.position.set(px, height * 0.46, 0);
        seg.add(bal);
      }
      g.add(seg);
    }

    return g;
  }

  function buildStaircase(width, steps, rise, run, matStep, matRail, matGold) {
    var g = new THREE.Group();
    var i, step, h, zPos;
    var totalH = steps * rise;
    var totalD = steps * run;

    for (i = 0; i < steps; i++) {
      h = rise * (steps - i);
      zPos = (i + 0.5) * run;
      step = new THREE.Mesh(new THREE.BoxGeometry(width, h, run + 0.02), matStep);
      step.position.set(0, h * 0.5 - totalH, zPos);
      step.receiveShadow = true;
      g.add(step);
    }

    var slopeLen = Math.sqrt(totalH * totalH + totalD * totalD);
    var slopeAng = Math.atan2(totalH, totalD);
    var side, rail, postTop, postBot, fin;
    for (side = -1; side <= 1; side += 2) {
      rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, slopeLen + 0.18), matRail);
      rail.position.set(side * (width * 0.5 + 0.08), -totalH * 0.5 + 0.36, totalD * 0.5);
      rail.rotation.x = slopeAng;
      g.add(rail);

      postTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.78, 0.24), matRail);
      postTop.position.set(side * (width * 0.5 + 0.08), 0.36, 0.06);
      g.add(postTop);

      fin = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), matGold);
      fin.position.set(side * (width * 0.5 + 0.08), 0.84, 0.06);
      g.add(fin);

      postBot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.24), matRail);
      postBot.position.set(side * (width * 0.5 + 0.08), -totalH + 0.34, totalD + 0.04);
      g.add(postBot);

      fin = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), matGold);
      fin.position.set(side * (width * 0.5 + 0.08), -totalH + 0.76, totalD + 0.04);
      g.add(fin);
    }

    return g;
  }

  function buildCoveredGallery(length, height, width, matRoof, matPillar, matGold, matBase) {
    var g = new THREE.Group();
    var base = new THREE.Mesh(new THREE.BoxGeometry(length, 0.32, width), matBase);
    base.position.y = 0.16;
    g.add(base);

    var cols = Math.max(3, Math.floor(length / 1.55) + 1);
    var i, x, side, pil;
    for (i = 0; i < cols; i++) {
      x = -length * 0.46 + (i / (cols - 1)) * length * 0.92;
      for (side = -1; side <= 1; side += 2) {
        pil = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, height, 8), matPillar);
        pil.position.set(x, 0.32 + height * 0.5, side * (width * 0.4));
        g.add(pil);
      }
      var beam = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, width * 0.92), matGold);
      beam.position.set(x, 0.32 + height, 0);
      g.add(beam);
    }

    var eave = new THREE.Mesh(new THREE.BoxGeometry(length + 0.36, 0.18, width + 0.45), matGold);
    eave.position.y = 0.32 + height + 0.08;
    g.add(eave);

    var roofSlope;
    for (side = -1; side <= 1; side += 2) {
      roofSlope = new THREE.Mesh(new THREE.BoxGeometry(length + 0.65, 0.14, width * 0.72), matRoof);
      roofSlope.position.set(0, 0.32 + height + 0.44, side * width * 0.32);
      roofSlope.rotation.x = side * 0.44;
      g.add(roofSlope);
    }

    var ridge = new THREE.Mesh(new THREE.BoxGeometry(length + 0.85, 0.18, 0.22), matGold);
    ridge.position.y = 0.32 + height + 0.76;
    g.add(ridge);

    for (side = -1; side <= 1; side += 2) {
      var tip = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.34, 4), matGold);
      tip.position.set(side * (length * 0.5 + 0.42), 0.32 + height + 0.92, 0);
      tip.rotation.z = -side * 0.55;
      g.add(tip);
    }

    var backRail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.5, 0.08), matBase);
    backRail.position.set(0, 0.57, -width * 0.42);
    g.add(backRail);

    var topTrim = new THREE.Mesh(new THREE.BoxGeometry(length, 0.06, 0.12), matGold);
    topTrim.position.set(0, 0.84, -width * 0.42);
    g.add(topTrim);

    return g;
  }

  function buildVolumetricBeam(rTop, rBottom, height, colorHex, opacity) {
    var g = new THREE.Group();
    var outer = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop, rBottom, height, 16, 1, true),
      matBasic(colorHex, {
        transparent: true,
        opacity: opacity !== undefined ? opacity : 0.14,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
 );
    g.add(outer);

    var inner = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop * 0.48, rBottom * 0.45, height * 0.96, 12, 1, true),
      matBasic(0xffffff, {
        transparent: true,
        opacity: (opacity !== undefined ? opacity : 0.14) * 0.75,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
 );
    g.add(inner);
    return g;
  }

  function buildSunbeamRing(innerR, outerR, rayCount, colorHex, opacity) {
    var g = new THREE.Group();
    var rMat = matBasic(colorHex, {
      transparent: true,
      opacity: opacity !== undefined ? opacity : 0.24,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var len = outerR - innerR;
    var i, a, ray, geo;
    for (i = 0; i < rayCount; i++) {
      a = (i / rayCount) * Math.PI * 2;
      geo = new THREE.PlaneGeometry((i % 2 === 0 ? 0.55 : 0.28), len);
      ray = new THREE.Mesh(geo, rMat);
      var mid = innerR + len * 0.5;
      ray.position.set(Math.cos(a) * mid, Math.sin(a) * mid, (i % 3) * 0.02);
      ray.rotation.z = a - Math.PI * 0.5;
      g.add(ray);
    }
    return g;
  }

  function buildSacredMandala3D(opts) {
    var o = opts || {};
    var radius = o.radius || 7.5;
    var cGold = o.goldColor !== undefined ? o.goldColor : 0xf6d365;
    var cInner = o.innerColor !== undefined ? o.innerColor : 0xffffff;
    var cAccent = o.accentColor !== undefined ? o.accentColor : 0xc4b5fd;
    var root = new THREE.Group();
    var layers = [];

    var mGold = matStd(cGold, {
      roughness: 0.25,
      metalness: 0.85,
      emissive: cGold,
      emissiveIntensity: 0.55
    });
    var mInner = matStd(cInner, {
      roughness: 0.22,
      metalness: 0.45,
      emissive: cInner,
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide
    });
    var mAccent = matStd(cAccent, {
      roughness: 0.3,
      metalness: 0.6,
      emissive: cAccent,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });

    /* Core translucent halo disc */
    var halo = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.42, 32),
      matBasic(cInner, {
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
 );
    root.add(halo);

    /* Layer 1: Inner 12-petal lotus ring */
    var l1 = new THREE.Group();
    l1.add(new THREE.Mesh(new THREE.TorusGeometry(radius * 0.28, 0.055, 8, 48), mGold));
    var i, a, p;
    for (i = 0; i < 12; i++) {
      a = (i / 12) * Math.PI * 2;
      p = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.055, radius * 0.19, 4), mInner);
      p.scale.z = 0.28;
      p.position.set(Math.cos(a) * radius * 0.36, Math.sin(a) * radius * 0.36, 0.06);
      p.rotation.z = a - Math.PI * 0.5;
      l1.add(p);
    }
    root.add(l1);
    layers.push({ group: l1, speed: 0.18 });

    /* Layer 2: Interlaced Star-Octagram */
    var l2 = new THREE.Group();
    var s, sq;
    for (s = 0; s < 2; s++) {
      sq = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.52, 0.048, 6, 4), mGold);
      sq.rotation.z = s * (Math.PI / 4);
      sq.position.z = 0.1;
      l2.add(sq);
    }
    var sq2 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.56, 0.032, 6, 8), mAccent);
    sq2.position.z = 0.04;
    l2.add(sq2);
    root.add(l2);
    layers.push({ group: l2, speed: -0.11 });

    /* Layer 3: Mid 24-petal filigree ring */
    var l3 = new THREE.Group();
    l3.add(new THREE.Mesh(new THREE.TorusGeometry(radius * 0.68, 0.065, 8, 64), mGold));
    l3.add(new THREE.Mesh(new THREE.TorusGeometry(radius * 0.74, 0.025, 6, 64), mAccent));
    for (i = 0; i < 24; i++) {
      a = (i / 24) * Math.PI * 2;
      p = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.038, radius * 0.16, 4), i % 2 === 0 ? mGold : mInner);
      p.scale.z = 0.25;
      p.position.set(Math.cos(a) * radius * 0.77, Math.sin(a) * radius * 0.77, 0.04);
      p.rotation.z = a - Math.PI * 0.5;
      l3.add(p);
    }
    root.add(l3);
    layers.push({ group: l3, speed: 0.08 });

    /* Layer 4: Outer 32-petal & luminous bead filigree ring */
    var l4 = new THREE.Group();
    l4.add(new THREE.Mesh(new THREE.TorusGeometry(radius * 0.96, 0.085, 8, 72), mGold));
    l4.add(new THREE.Mesh(new THREE.TorusGeometry(radius * 1.03, 0.032, 6, 72), mInner));
    var beadGeo = new THREE.SphereGeometry(radius * 0.022, 6, 6);
    for (i = 0; i < 32; i++) {
      a = (i / 32) * Math.PI * 2;
      var bead = new THREE.Mesh(beadGeo, i % 2 === 0 ? mInner : mAccent);
      bead.position.set(Math.cos(a) * radius * 0.99, Math.sin(a) * radius * 0.99, 0.06);
      l4.add(bead);

      var pet = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.032, radius * 0.12, 4), mAccent);
      pet.scale.z = 0.22;
      pet.position.set(Math.cos(a) * radius * 1.08, Math.sin(a) * radius * 1.08, 0.0);
      pet.rotation.z = a - Math.PI * 0.5;
      l4.add(pet);
    }
    root.add(l4);
    layers.push({ group: l4, speed: -0.055 });

    /* Optional outer star rays */
    if (o.sunbeams && o.sunbeams > 0) {
      var rays = buildSunbeamRing(radius * 0.22, radius * 1.65, o.sunbeams, cGold, o.sunbeamOpacity || 0.18);
      rays.position.z = -0.15;
      root.add(rays);
      layers.push({ group: rays, speed: 0.03 });
    }

    return { group: root, layers: layers };
  }

  function buildSilkRibbon(points, radius, colorHex, opacity) {
    var curve = new THREE.CatmullRomCurve3(points);
    var geo = new THREE.TubeGeometry(curve, 36, radius, 6, false);
    var mat = matStd(colorHex, {
      roughness: 0.28,
      metalness: 0.2,
      emissive: colorHex,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: opacity !== undefined ? opacity : 0.65,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    return new THREE.Mesh(geo, mat);
  }

  function buildWaterfall(width, height, colorHex, animItems, phase) {
    var g = new THREE.Group();
    var matOuter = matBasic(colorHex || 0xe0f7fa, {
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var matInner = matBasic(0xffffff, {
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var main = new THREE.Mesh(new THREE.PlaneGeometry(width, height), matOuter);
    g.add(main);
    var core = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.55, height * 0.98), matInner);
    core.position.z = 0.04;
    g.add(core);

    var mist = new THREE.Mesh(
      new THREE.SphereGeometry(width * 0.72, 10, 8),
      matBasic(0xffffff, { transparent: true, opacity: 0.34, depthWrite: false })
 );
    mist.scale.set(1.4, 0.55, 0.9);
    mist.position.set(0, -height * 0.48, 0.2);
    g.add(mist);

    var p = phase || 0;
    animItems.push(function (dt, el) {
      matInner.opacity = 0.5 + 0.22 * Math.sin(el * 3.8 + p);
      mist.scale.set(1.3 + 0.18 * Math.sin(el * 2.5 + p), 0.5 + 0.08 * Math.cos(el * 3.1 + p), 0.9);
    });
    return g;
  }

  function buildMeruMountain(baseR, height, matRock, matGold, matCap) {
    var g = new THREE.Group();
    var tiers = 6;
    var i, t, rTop, rBot, h, seg;
    var yCur = 0;
    for (i = 0; i < tiers; i++) {
      t = i / tiers;
      rBot = baseR * (1.0 - t * 0.58) * (i % 2 === 0 ? 1.05 : 0.94);
      rTop = baseR * (1.0 - (t + 0.18) * 0.58) * (i === tiers - 1 ? 0.65 : 0.92);
      h = height / tiers;
      seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h * 1.12, 9), matRock);
      seg.position.y = yCur + h * 0.5;
      seg.rotation.y = i * 0.35;
      g.add(seg);

      var trim = new THREE.Mesh(
        new THREE.TorusGeometry((rTop + rBot) * 0.48, 0.11, 6, 9),
        matGold
 );
      trim.rotation.x = Math.PI / 2;
      trim.rotation.z = i * 0.35;
      trim.position.y = yCur + h * 0.96;
      g.add(trim);

      yCur += h * 0.92;
    }

    var summit = new THREE.Mesh(new THREE.CylinderGeometry(baseR * 0.38, baseR * 0.46, 0.85, 8), matCap || matGold);
    summit.position.y = yCur + 0.35;
    g.add(summit);
    g.userData.topY = yCur + 0.78;
    return g;
  }

  function buildMountainPeak(radius, height, matBody, matTop) {
    var g = new THREE.Group();
    var base = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 8), matBody);
    base.position.y = height * 0.5;
    g.add(base);

    var s1 = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.62, height * 0.68, 7), matBody);
    s1.position.set(radius * 0.42, height * 0.32, radius * 0.2);
    g.add(s1);

    var s2 = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.54, height * 0.55, 7), matBody);
    s2.position.set(-radius * 0.45, height * 0.26, -radius * 0.12);
    g.add(s2);

    if (matTop) {
      var cap = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.36, height * 0.32, 8), matTop);
      cap.position.y = height * 0.86;
      g.add(cap);
    }
    return g;
  }

  function buildWaterPlane(radius, colorHex, bumpMap, opacity, segments) {
    var geo = new THREE.CircleGeometry(radius, segments || 48);
    geo.rotateX(-Math.PI / 2);
    var mat = matStd(colorHex, {
      roughness: 0.14,
      metalness: 0.38,
      emissive: colorHex,
      emissiveIntensity: 0.18,
      transparent: opacity !== undefined && opacity < 1,
      opacity: opacity !== undefined ? opacity : 0.92,
      bumpMap: bumpMap || null,
      bumpScale: 0.06
    });
    return new THREE.Mesh(geo, mat);
  }

  function buildPetalsSwarm(count, radius, height, colors, animItems) {
    var g = new THREE.Group();
    var items = [];
    var geo = new THREE.CircleGeometry(0.11, 5);
    var i, c, mat, m;
    for (i = 0; i < count; i++) {
      c = colors[i % colors.length];
      mat = matBasic(c, {
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      m = new THREE.Mesh(geo, mat);
      var info = {
        mesh: m,
        angle: (i / count) * Math.PI * 2 + (i % 7) * 0.35,
        radius: radius * (0.38 + ((i * 37) % 100) / 140),
        yBase: 1.5 + ((i * 53) % 100) / 100 * height,
        speed: 0.18 + ((i * 19) % 10) * 0.032,
        fallSpeed: 0.35 + ((i * 13) % 10) * 0.04,
        phase: i * 1.13
      };
      m.position.set(
        Math.cos(info.angle) * info.radius,
        info.yBase,
        Math.sin(info.angle) * info.radius
 );
      g.add(m);
      items.push(info);
    }

    animItems.push(function (dt, el) {
      var k, it, y;
      for (k = 0; k < items.length; k++) {
        it = items[k];
        it.angle += dt * it.speed;
        y = 1.2 + ((it.yBase - el * it.fallSpeed) % height + height) % height;
        it.mesh.position.set(
          Math.cos(it.angle) * it.radius,
          y,
          Math.sin(it.angle) * it.radius
 );
        it.mesh.rotation.x = el * 1.4 + it.phase;
        it.mesh.rotation.y = el * 1.9 + it.phase;
      }
    });
    return g;
  }

  function buildWhiteCrane(scale, matBody, matWingTip, matBeak) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.SphereGeometry(0.24 * scale, 10, 8), matBody);
    body.scale.set(0.85, 0.72, 1.85);
    g.add(body);

    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.08 * scale, 0.52 * scale, 6), matBody);
    neck.position.set(0, 0.14 * scale, 0.48 * scale);
    neck.rotation.x = 1.15;
    g.add(neck);

    var head = new THREE.Mesh(new THREE.SphereGeometry(0.085 * scale, 8, 8), matBody);
    head.position.set(0, 0.25 * scale, 0.72 * scale);
    g.add(head);

    var beak = new THREE.Mesh(new THREE.ConeGeometry(0.03 * scale, 0.26 * scale, 5), matBeak);
    beak.rotation.x = Math.PI * 0.5;
    beak.position.set(0, 0.24 * scale, 0.88 * scale);
    g.add(beak);

    var wings = [];
    var side, wingGroup, wing, tip;
    for (side = -1; side <= 1; side += 2) {
      wingGroup = new THREE.Group();
      wingGroup.position.set(side * 0.16 * scale, 0.06 * scale, 0.04 * scale);
      wing = new THREE.Mesh(new THREE.BoxGeometry(0.95 * scale, 0.04 * scale, 0.42 * scale), matBody);
      wing.position.set(side * 0.48 * scale, 0, -0.05 * scale);
      wingGroup.add(wing);

      tip = new THREE.Mesh(new THREE.BoxGeometry(0.45 * scale, 0.035 * scale, 0.3 * scale), matWingTip);
      tip.position.set(side * 1.1 * scale, 0, -0.1 * scale);
      wingGroup.add(tip);

      g.add(wingGroup);
      wings.push(wingGroup);
    }

    var tail = new THREE.Mesh(new THREE.ConeGeometry(0.14 * scale, 0.38 * scale, 4), matWingTip);
    tail.rotation.x = -Math.PI * 0.5;
    tail.scale.y = 0.3;
    tail.position.set(0, 0.02 * scale, -0.52 * scale);
    g.add(tail);

    g.userData.wings = wings;
    return g;
  }

  function buildFallbackPagoda(tiers, roofColor, pillarColor, goldColor, scale) {
    var g = new THREE.Group();
    var s = scale || 1.0;
    var rMat = matStd(roofColor, { roughness: 0.32, metalness: 0.45, emissive: roofColor, emissiveIntensity: 0.12 });
    var pMat = matStd(pillarColor, { roughness: 0.55 });
    var gMat = matStd(goldColor, { roughness: 0.28, metalness: 0.8, emissive: goldColor, emissiveIntensity: 0.25 });
    var wMat = matStd(0xfff5cc, { roughness: 0.2, emissive: 0xffd54f, emissiveIntensity: 0.65 });
    var y = 0;
    var i, t, w, h, body, roof;
    for (i = 0; i < tiers; i++) {
      t = 1 - i * 0.14;
      w = 2.6 * t * s;
      h = 1.45 * (1 - i * 0.07) * s;
      body = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), pMat);
      body.position.y = y + h * 0.5;
      g.add(body);

      var win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.5, h * 0.52, w + 0.04 * s), wMat);
      win.position.y = y + h * 0.5;
      g.add(win);

      roof = new THREE.Mesh(new THREE.ConeGeometry(w * 1.06, 0.85 * s, 4), rMat);
      roof.rotation.y = Math.PI * 0.25;
      roof.position.y = y + h + 0.36 * s;
      g.add(roof);

      var rim = new THREE.Mesh(new THREE.BoxGeometry(w * 1.42, 0.08 * s, w * 1.42), gMat);
      rim.position.y = y + h + 0.02 * s;
      g.add(rim);

      y += h + 0.22 * s;
    }
    var spire = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 1.4 * s, 8), gMat);
    spire.position.y = y + 1.15 * s;
    g.add(spire);
    return g;
  }

  function buildPagoda(opts) {
    var S = getSculpt();
    if (typeof S.buildGrandPagoda === 'function') {
      var pg = S.buildGrandPagoda(opts);
      if (pg) return pg;
    }
    return buildFallbackPagoda(
      opts.tiers || 3,
      opts.roofColor || 0xf6b93b,
      opts.wallColor || opts.pillarColor || 0xfff8f0,
      opts.goldColor || 0xffd54f,
      opts.scale || 1.0
 );
  }

  function buildBridge(opts) {
    var S = getSculpt();
    if (typeof S.buildArchBridge === 'function') {
      var br = S.buildArchBridge(opts);
      if (br) return br;
    }
    var g = new THREE.Group();
    var len = opts.length || 5.2;
    var w = opts.width || 1.6;
    var archH = opts.archHeight || 1.0;
    var matStone = matStd(opts.color || 0x80cbc4, { roughness: 0.4, metalness: 0.15 });
    var matGold = matStd(opts.trimColor || 0xf6d365, { roughness: 0.3, metalness: 0.7 });
    var segs = 9;
    var i, t, x, y, plank;
    for (i = 0; i < segs; i++) {
      t = (i / (segs - 1)) * 2 - 1;
      x = t * len * 0.5;
      y = (1 - t * t) * archH;
      plank = new THREE.Mesh(new THREE.BoxGeometry(len / segs + 0.12, 0.22, w), matStone);
      plank.position.set(x, y, 0);
      g.add(plank);
      var railL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 0.16), matGold);
      railL.position.set(x, y + 0.32, w * 0.45);
      g.add(railL);
      var railR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 0.16), matGold);
      railR.position.set(x, y + 0.32, -w * 0.45);
      g.add(railR);
    }
    return g;
  }

  function buildGuardian(opts) {
    var S = getSculpt();
    if (typeof S.buildHeavenlyGuardian === 'function') {
      var hg = S.buildHeavenlyGuardian(opts);
      if (hg) return hg;
    }
    var g = new THREE.Group();
    var s = opts.scale || 1.0;
    var cMat = matStd(opts.color || 0xffffff, { roughness: 0.35, metalness: 0.45, emissive: opts.color || 0xffffff, emissiveIntensity: 0.15 });
    var gMat = matStd(0xf6d365, { roughness: 0.25, metalness: 0.75 });
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.32 * s, 0.45 * s, 1.5 * s, 8), cMat);
    body.position.y = 0.85 * s;
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.24 * s, 10, 10), matStd(0xffe0bd, { roughness: 0.5 }));
    head.position.y = 1.85 * s;
    g.add(head);
    var crown = new THREE.Mesh(new THREE.ConeGeometry(0.22 * s, 0.42 * s, 6), gMat);
    crown.position.y = 2.2 * s;
    g.add(crown);
    return g;
  }

  function buildApsara(opts) {
    var S = getSculpt();
    if (typeof S.buildApsaraCelestial === 'function') {
      var ap = S.buildApsaraCelestial(opts);
      if (ap) return ap;
    }
    var g = new THREE.Group();
    var s = opts.scale || 0.75;
    var cMat = matStd(opts.ribbonColor || 0xff9ec4, { roughness: 0.3, emissive: opts.ribbonColor || 0xff9ec4, emissiveIntensity: 0.35 });
    var robe = new THREE.Mesh(new THREE.ConeGeometry(0.28 * s, 1.1 * s, 8), cMat);
    robe.rotation.z = 0.65;
    g.add(robe);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.16 * s, 8, 8), matStd(0xffe0bd, { roughness: 0.5 }));
    head.position.set(-0.35 * s, 0.42 * s, 0);
    g.add(head);
    return g;
  }

  function buildMonk(opts) {
    var S = getSculpt();
    if (typeof S.buildHumanOrMonk === 'function') {
      var mk = S.buildHumanOrMonk(opts);
      if (mk) return mk;
    }
    var g = new THREE.Group();
    var s = opts.scale || 0.65;
    var rMat = matStd(opts.robeColor || 0xffb74d, { roughness: 0.55 });
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.3 * s, (opts.seated ? 0.65 : 1.15) * s, 8), rMat);
    body.position.y = (opts.seated ? 0.45 : 0.65) * s;
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.16 * s, 8, 8), matStd(0xffe0bd, { roughness: 0.5 }));
    head.position.y = (opts.seated ? 0.92 : 1.42) * s;
    g.add(head);
    return g;
  }

  function buildDevaStatue(opts) {
    var S = getSculpt();
    if (typeof S.buildBuddhaStatue === 'function') {
      var st = S.buildBuddhaStatue(opts);
      if (st) return st.group || st;
    }
    return buildMonk({ seated: true, scale: opts.scale || 0.62, robeColor: opts.color || 0xe3f2fd });
  }

  function buildJewelTree(opts) {
    var S = getSculpt();
    if (typeof S.buildOrganicTree === 'function') {
      var tr = S.buildOrganicTree(opts);
      if (tr) return tr;
    }
    var g = new THREE.Group();
    var s = opts.scale || 1.0;
    var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.24 * s, 2.5 * s, 7), matStd(0xd4af37, { roughness: 0.35, metalness: 0.7 }));
    trunk.position.y = 1.25 * s;
    g.add(trunk);
    var crownColors = [0xffb7d5, 0xffe082, 0x80deea, 0xe1bee7];
    var i, sp;
    for (i = 0; i < 4; i++) {
      sp = new THREE.Mesh(
        new THREE.SphereGeometry((0.92 - i * 0.1) * s, 10, 8),
        matStd(crownColors[i], { roughness: 0.35, emissive: crownColors[i], emissiveIntensity: 0.28 })
 );
      sp.position.set(Math.cos(i * 1.57) * 0.55 * s, (2.6 + (i % 2) * 0.35) * s, Math.sin(i * 1.57) * 0.55 * s);
      g.add(sp);
    }
    return g;
  }

  function addDirectionalLight(scene, color, intensity, x, y, z) {
    var l = new THREE.DirectionalLight(color, intensity);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }

  function addPointLight(scene, color, intensity, distance, x, y, z) {
    var l = new THREE.PointLight(color, intensity, distance);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }

  /* =========================================================================
     1. 'luc-duc-thien' — MOUNT MERU & SIX DESIRE HEAVENS
     ========================================================================= */
  ns.RealmBuilders['luc-duc-thien'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;

    var hemi = new THREE.HemisphereLight(0xf0e8d2, 0x4e749e, 0.55);
    scene.add(hemi);
    addDirectionalLight(scene, 0xffe4a8, 0.78, 10, 18, 12);
    addDirectionalLight(scene, 0x8ec4f2, 0.34, -14, 10, -8);
    var meruLight = addPointLight(scene, 0xf2bc44, 1.15, 42, 0, 12, -20);
    var courtLight = addPointLight(scene, 0xf5d68a, 0.78, 24, 0, 6, 2);

    var mGold = matStd(0xe2a21c, { roughness: 0.28, metalness: 0.72, emissive: 0xb07810, emissiveIntensity: 0.12 });
    var mJade = matStd(0x3ca492, { roughness: 0.32, metalness: 0.18, emissive: 0x1e685c, emissiveIntensity: 0.10 });
    var mMarble = matStd(0xe8dcca, { roughness: 0.48, metalness: 0.08 });
    var mMeruRock = matStd(0xb87e2a, { roughness: 0.48, metalness: 0.42, emissive: 0x6e440a, emissiveIntensity: 0.12 });
    var mVermilion = matStd(0xb82e22, { roughness: 0.45, metalness: 0.12 });
    var mCloud = matStd(0xd8e4f0, { roughness: 0.82, metalness: 0.04, emissive: 0x9ab4cc, emissiveIntensity: 0.10 });

    /* Distant golden Mount Meru (z: -22) */
    var meruGroup = new THREE.Group();
    meruGroup.position.set(0, -1.8, -22);
    var meru = buildMeruMountain(6.4, 11.2, mMeruRock, mGold, mMarble);
    meruGroup.add(meru);

    var sudarsana = buildPagoda({
      tiers: 3,
      roofColor: 0xf5b700,
      wallColor: 0xfff8e7,
      pillarColor: 0xb73225,
      goldColor: 0xffe066,
      scale: 1.05
    });
    sudarsana.position.y = meru.userData.topY;
    meruGroup.add(sudarsana);
    safeAddTag(ctx, sudarsana, 'Cung Thiện Kiến (Sudarśana)', 6.2, '#ffd54f');

    /* Concentric golden sunbeam rings & volumetric rays behind Mount Meru */
    var sunOuter = buildSunbeamRing(3.5, 16.5, 24, 0xe8b842, 0.14);
    sunOuter.position.set(0, meru.userData.topY + 1.8, -1.5);
    meruGroup.add(sunOuter);

    var sunInner = buildSunbeamRing(1.8, 10.5, 16, 0xffe8a0, 0.16);
    sunInner.position.set(0, meru.userData.topY + 1.8, -1.2);
    meruGroup.add(sunInner);

    var haloRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(6.8, 0.12, 8, 64),
      matBasic(0xffe066, { transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })
 );
    haloRing1.position.set(0, meru.userData.topY + 1.8, -1.1);
    meruGroup.add(haloRing1);

    var haloRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(9.6, 0.08, 8, 64),
      matBasic(0xfff5d6, { transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
 );
    haloRing2.position.set(0, meru.userData.topY + 1.8, -1.1);
    meruGroup.add(haloRing2);

    var meruBeam = buildVolumetricBeam(1.2, 5.2, 18, 0xffe082, 0.12);
    meruBeam.position.set(0, meru.userData.topY + 7.5, -0.5);
    meruGroup.add(meruBeam);
    env.add(meruGroup);

    /* 6 Floating Cloud-Islands with miniature golden pagodas & cloud-waterfalls */
    var sixHeavens = [
      { name: 'Tứ Thiên Vương', x: -13.5, y: 2.0, z: -15.5, s: 0.42 },
      { name: 'Đao Lợi Thiên',  x: 13.5,  y: 2.6, z: -15.5, s: 0.44 },
      { name: 'Dạ Ma Thiên',    x: -10.5, y: 6.2, z: -20.0, s: 0.40 },
      { name: 'Đâu Suất Thiên', x: 10.5,  y: 6.8, z: -20.0, s: 0.42 },
      { name: 'Hóa Lạc Thiên',  x: -6.2,  y: 9.8, z: -23.5, s: 0.36 },
      { name: 'Tha Hóa Tự Tại', x: 6.2,   y: 10.2, z: -23.5, s: 0.36 }
    ];
    var cloudIslands = [];
    var i, hData, isl, miniPg, wf;
    for (i = 0; i < sixHeavens.length; i++) {
      hData = sixHeavens[i];
      isl = makeCloudIsland(2.35, 1.35, 0xfff8ee, 0xffe099);
      isl.position.set(hData.x, hData.y, hData.z);
      miniPg = buildPagoda({
        tiers: 2,
        roofColor: 0xf6b93b,
        wallColor: 0xfffaf0,
        pillarColor: 0xb73225,
        goldColor: 0xffe066,
        scale: hData.s
      });
      isl.add(miniPg);
      wf = buildWaterfall(0.75, 4.8, 0xf2fbff, animItems, i * 1.1);
      wf.position.set(0, -2.7, 1.15);
      isl.add(wf);
      safeAddTag(ctx, isl, hData.name, 2.55, '#ffe082');
      env.add(isl);
      cloudIslands.push({ group: isl, baseY: hData.y, phase: i * 1.05 });
    }

    /* Grand Cloud Sea base below */
    var cloudSea = new THREE.Mesh(
      new THREE.CylinderGeometry(42, 46, 1.2, 32),
      matStd(0xa6c6e4, { roughness: 0.88, emissive: 0x7ea6cc, emissiveIntensity: 0.12 })
 );
    cloudSea.position.y = -2.4;
    env.add(cloudSea);

    /* Central Octagonal Golden-Trimmed Cloud Courtyard */
    var terrace = buildOctagonalTerrace(7.4, 1.15, mMarble, mCloud, mGold, mJade);
    env.add(terrace);

    /* Carved jade balustrades leaving front (+Z) and left/right bridge sides open */
    var balustrade = buildOctagonalBalustrade(7.15, 0, 0.92, mJade, mGold, [1, 2, 5, 7], 0xf6c945);
    env.add(balustrade);

    /* Foreground staircase (+Z) */
    var frontStair = buildStaircase(3.4, 5, 0.23, 0.38, mMarble, mJade, mGold);
    frontStair.position.set(0, 0, 6.8);
    env.add(frontStair);

    /* 2 Flanking Imperial Golden-Roofed Pavilions + Covered Galleries + Arched Golden Bridges */
    var side, pav, bridge, gallery, subIsl;
    for (side = -1; side <= 1; side += 2) {
      subIsl = makeCloudIsland(3.8, 1.2, 0xfff8ef, 0xffe4a3);
      subIsl.position.set(side * 10.6, -0.15, -3.8);
      env.add(subIsl);

      pav = buildPagoda({
        tiers: 2,
        roofColor: 0xf4b400,
        wallColor: 0xfff8f0,
        pillarColor: 0xb73225,
        goldColor: 0xffe066,
        scale: 0.92
      });
      pav.position.set(side * 10.6, 0, -3.8);
      env.add(pav);

      bridge = buildBridge({
        length: 4.5,
        width: 1.55,
        archHeight: 0.75,
        color: 0xf6c945,
        trimColor: 0xfff3c4
      });
      bridge.position.set(side * 7.8, -0.15, -1.8);
      bridge.rotation.y = side * 0.48;
      env.add(bridge);

      gallery = buildCoveredGallery(5.8, 2.2, 1.45, mGold, mVermilion, mGold, mMarble);
      gallery.position.set(side * 7.9, -0.05, -6.5);
      gallery.rotation.y = side * 0.58;
      env.add(gallery);
    }

    /* 4 Corner Pedestals & Tứ Đại Thiên Vương (Four Heavenly Kings) */
    var kings = [
      { name: 'Đông Trì Quốc Thiên Vương (Tỳ Bà)', x: 5.0,  z: 3.1,  color: 0xf8f9fa, accent: '#ffffff', weapon: 'lute',     rot: -0.75 },
      { name: 'Nam Tăng Trưởng Thiên Vương (Bảo Kiếm)', x: -5.0, z: 3.1,  color: 0x1e88e5, accent: '#64b5f6', weapon: 'sword',    rot: 0.75 },
      { name: 'Tây Quảng Mục Thiên Vương (Bảo Tháp)',   x: -5.2, z: -3.6, color: 0xd32f2f, accent: '#ef5350', weapon: 'pagoda',   rot: 0.55 },
      { name: 'Bắc Đa Văn Thiên Vương (Bảo Tán)',       x: 5.2,  z: -3.6, color: 0xf9a825, accent: '#ffd54f', weapon: 'umbrella', rot: -0.55 }
    ];
    for (i = 0; i < kings.length; i++) {
      var kd = kings[i];
      var ped = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.08, 0.52, 8), mJade);
      ped.position.set(kd.x, 0.26, kd.z);
      env.add(ped);
      var pedTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.08, 8), mGold);
      pedTrim.position.set(kd.x, 0.52, kd.z);
      env.add(pedTrim);

      var king = buildGuardian({
        role: 'heavenly-king',
        color: kd.color,
        weapon: kd.weapon,
        scale: 0.92
      });
      king.position.set(kd.x, 0.56, kd.z);
      king.rotation.y = kd.rot;
      env.add(king);
      safeAddTag(ctx, king, kd.name, 2.95, kd.accent);
    }

    /* 6 Flying Apsaras (Phi Thiên) circling overhead with colorful 3D silk ribbons */
    var apsaraColors = [0xff8a80, 0xffd54f, 0x80deea, 0xf48fb1, 0xb39ddb, 0xa5d6a7];
    var apsaras = [];
    for (i = 0; i < 6; i++) {
      var ang = (i / 6) * Math.PI * 2;
      var ap = buildApsara({ ribbonColor: apsaraColors[i], scale: 0.72 });
      var rib = buildSilkRibbon([
        new THREE.Vector3(0, 0.1, 0),
        new THREE.Vector3(0.75, 0.45, -0.35),
        new THREE.Vector3(1.55, -0.15, -0.65),
        new THREE.Vector3(2.25, 0.25, -0.25)
      ], 0.055, apsaraColors[i], 0.72);
      ap.add(rib);
      env.add(ap);
      apsaras.push({
        group: ap,
        angle: ang,
        radius: 6.2 + (i % 2) * 1.4,
        height: 4.9 + (i % 3) * 0.75,
        speed: 0.28 + (i % 2) * 0.06
      });
    }

    /* Glowing falling flower petals */
    env.add(buildPetalsSwarm(44, 9.5, 7.5, [0xffb7d5, 0xffe082, 0xffffff, 0xff8a80], animItems));

    /* Action pulse state */
    var actionPulse = 0;
    animItems.push(function (dt, el) {
      sunOuter.rotation.z = el * 0.045;
      sunInner.rotation.z = -el * 0.075;
      for (var k = 0; k < cloudIslands.length; k++) {
        cloudIslands[k].group.position.y = cloudIslands[k].baseY + Math.sin(el * 0.7 + cloudIslands[k].phase) * 0.28;
      }
      for (var a = 0; a < apsaras.length; a++) {
        var ap = apsaras[a];
        ap.angle += dt * ap.speed;
        ap.group.position.set(
          Math.cos(ap.angle) * ap.radius,
          ap.height + Math.sin(el * 1.6 + a) * 0.35,
          Math.sin(ap.angle) * ap.radius - 1.5
 );
        ap.group.rotation.y = -ap.angle;
      }
      if (actionPulse > 0) {
        actionPulse = Math.max(0, actionPulse - dt * 1.2);
        meruLight.intensity = 2.2 + actionPulse * 3.0;
        courtLight.intensity = 1.4 + actionPulse * 2.0;
        var sc = 1 + actionPulse * 0.14;
        haloRing1.scale.set(sc, sc, 1);
      }
    });

    return {
      onAction: function () {
        actionPulse = 1.0;
      }
    };
  };

  /* =========================================================================
     2. 'sac-gioi' — FORM REALM (TỨ THIỀN THIÊN & NGŨ TỊNH CƯ)
     ========================================================================= */
  ns.RealmBuilders['sac-gioi'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;

    var hemi = new THREE.HemisphereLight(0xc8e4f8, 0x2e5888, 0.56);
    scene.add(hemi);
    addDirectionalLight(scene, 0xd8ecfa, 0.74, 10, 16, 12);
    addDirectionalLight(scene, 0x64bce8, 0.38, -12, 8, -10);
    var coreLight = addPointLight(scene, 0x4ca4e8, 1.05, 32, 0, 5, 0);

    var mCrystal = matStd(0xb3e5fc, {
      roughness: 0.14,
      metalness: 0.35,
      emissive: 0x29b6f6,
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0.78
    });
    var mSapphire = matStd(0x1e88e5, {
      roughness: 0.16,
      metalness: 0.42,
      emissive: 0x0288d1,
      emissiveIntensity: 0.38,
      transparent: true,
      opacity: 0.82
    });
    var mMarble = matStd(0xf4f9ff, { roughness: 0.28, metalness: 0.18 });
    var mPlatinum = matStd(0xdce6f2, { roughness: 0.22, metalness: 0.88, emissive: 0x90caf9, emissiveIntensity: 0.18 });

    /* Azure luminous cloud sea far below */
    var cloudSea = new THREE.Mesh(
      new THREE.CylinderGeometry(40, 44, 1.0, 32),
      matStd(0xd4ecff, { roughness: 0.82, emissive: 0x4fc3f7, emissiveIntensity: 0.22 })
 );
    cloudSea.position.y = -2.8;
    env.add(cloudSea);

    /* Grand octagonal translucent crystal & white-marble terrace */
    var terrace = buildOctagonalTerrace(7.2, 1.05, mMarble, mCrystal, mPlatinum, mSapphire);
    env.add(terrace);

    var balustrade = buildOctagonalBalustrade(6.95, 0, 0.88, mPlatinum, mCrystal, [1, 2], 0x81d4fa);
    env.add(balustrade);

    /* 8 tall translucent sapphire-crystal pillars with glowing dharma lotus-lanterns */
    var pillars = [];
    var i, a, px, pz, pil, lantern, glow;
    for (i = 0; i < 8; i++) {
      a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      px = Math.cos(a) * 6.95;
      pz = Math.sin(a) * 6.95;

      pil = new THREE.Group();
      pil.position.set(px, 0, pz);

      var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 5.2, 8), mSapphire);
      shaft.position.y = 2.6;
      pil.add(shaft);

      var baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.28, 8), mPlatinum);
      baseRing.position.y = 0.14;
      pil.add(baseRing);

      var capRing = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 0.24, 8), mPlatinum);
      capRing.position.y = 5.2;
      pil.add(capRing);

      lantern = makeLotus(0.68, 0x81d4fa, 0xffffff);
      lantern.position.y = 5.45;
      pil.add(lantern);

      glow = makeGlow(0x4fc3f7, 2.2, 0.55);
      glow.position.y = 5.65;
      pil.add(glow);

      env.add(pil);
      pillars.push(glow);
    }

    /* 4 Ascending Dhyana Cloud Terraces with Crystal Pavilions & 4 Vertical Volumetric Azure Light Beams */
    var dhyanas = [
      { name: 'Sơ Thiền Thiên',          x: -9.8, y: 1.4, z: -6.2 },
      { name: 'Nhị Thiền Thiên',         x: 9.8,  y: 2.8, z: -6.2 },
      { name: 'Tam Thiền Thiên',         x: -6.8, y: 4.5, z: -12.8 },
      { name: 'Tứ Thiền & Ngũ Tịnh Cư',  x: 6.8,  y: 6.2, z: -12.8 }
    ];
    var dhyanaIslands = [];
    var beams = [];
    for (i = 0; i < dhyanas.length; i++) {
      var d = dhyanas[i];
      var isl = makeCloudIsland(2.85, 1.35, 0xe8f6ff, 0x81d4fa);
      isl.position.set(d.x, d.y, d.z);

      var pav = buildPagoda({
        tiers: 2,
        roofColor: 0x4fc3f7,
        wallColor: 0xf4fbff,
        pillarColor: 0xcfd8dc,
        goldColor: 0xb3e5fc,
        scale: 0.62
      });
      isl.add(pav);

      var deva = buildDevaStatue({ role: 'deva', scale: 0.62, color: 0xe3f2fd });
      deva.position.set(0, 0.15, 1.65);
      isl.add(deva);

      var beam = buildVolumetricBeam(0.7, 1.6, 22, 0x4fc3f7, 0.15);
      beam.position.set(0, 11.0, 0);
      isl.add(beam);
      beams.push(beam);

      safeAddTag(ctx, isl, d.name, 3.65, '#81d4fa');
      env.add(isl);
      dhyanaIslands.push({ group: isl, baseY: d.y, phase: i * 1.3 });
    }

    /* Delicate floating crystalline lotus accents */
    var i2;
    for (i2 = 0; i2 < 10; i2++) {
      var la = (i2 / 10) * Math.PI * 2;
      var lot = makeLotus(0.55, 0xb3e5fc, 0xffffff);
      lot.position.set(Math.cos(la) * 9.5, 0.8 + (i2 % 3) * 0.9, Math.sin(la) * 9.5 - 2);
      env.add(lot);
    }

    env.add(buildPetalsSwarm(32, 10, 7, [0xe1f5fe, 0x81d4fa, 0xffffff], animItems));

    var pulse = 0;
    animItems.push(function (dt, el) {
      for (var k = 0; k < dhyanaIslands.length; k++) {
        dhyanaIslands[k].group.position.y = dhyanaIslands[k].baseY + Math.sin(el * 0.65 + dhyanaIslands[k].phase) * 0.28;
      }
      if (pulse > 0) {
        pulse = Math.max(0, pulse - dt * 1.1);
        coreLight.intensity = 1.9 + pulse * 2.8;
        for (var b = 0; b < beams.length; b++) {
          beams[b].scale.set(1 + pulse * 0.45, 1, 1 + pulse * 0.45);
        }
      }
    });

    return {
      onAction: function () {
        pulse = 1.0;
      }
    };
  };

  /* =========================================================================
     3. 'vo-sac-gioi' — FORMLESS REALM & BOUNDLESS SPACE
     ========================================================================= */
  ns.RealmBuilders['vo-sac-gioi'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;

    var hemi = new THREE.HemisphereLight(0xe0d4f5, 0x322260, 0.54);
    scene.add(hemi);
    addDirectionalLight(scene, 0xf0e6dc, 0.66, 8, 12, 12);
    var mLight = addPointLight(scene, 0xa892f0, 1.15, 34, 0, 3.2, -5.5);

    /* Colossal rotating 3D concentric filigree Mandala backdrop (z: -8) */
    var mandala = buildSacredMandala3D({
      radius: 8.6,
      goldColor: 0xf6d365,
      innerColor: 0xffffff,
      accentColor: 0xc4b5fd,
      sunbeams: 16,
      sunbeamOpacity: 0.14
    });
    mandala.group.position.set(0, 3.2, -8.0);
    env.add(mandala.group);

    /* Secondary smaller softly-tilted halo Mandala for depth */
    var mandalaDepth = buildSacredMandala3D({
      radius: 5.2,
      goldColor: 0xe9d5ff,
      innerColor: 0xffffff,
      accentColor: 0xfde68a,
      sunbeams: 0
    });
    mandalaDepth.group.position.set(0, 3.2, -9.8);
    mandalaDepth.group.rotation.x = 0.18;
    env.add(mandalaDepth.group);

    /* Flowing translucent 3D silk-cloud ribbons framing the caller's Tứ Không Định rings */
    var ribbonColors = [0xffffff, 0xf6d365, 0xc4b5fd, 0x93c5fd, 0xe9d5ff, 0xfde68a];
    var ribbons = [];
    var i, r, pts, pIdx, a;
    for (i = 0; i < 6; i++) {
      pts = [];
      for (pIdx = 0; pIdx < 6; pIdx++) {
        a = (pIdx / 5) * Math.PI * 1.35 + (i / 6) * Math.PI * 2;
        pts.push(new THREE.Vector3(
          Math.cos(a) * (5.6 + (i % 2) * 1.8),
          0.6 + Math.sin(pIdx * 0.9 + i) * 2.4 + (i % 3) * 0.9,
          Math.sin(a) * (4.2 + (i % 2) * 1.4) - 2.2
 ));
      }
      r = buildSilkRibbon(pts, 0.085, ribbonColors[i], 0.42);
      env.add(r);
      ribbons.push({ mesh: r, speed: (i % 2 === 0 ? 1 : -1) * (0.06 + i * 0.012) });
    }

    /* Drifting luminous white-gold lotuses framing empty boundless space */
    var lotuses = [];
    for (i = 0; i < 12; i++) {
      a = (i / 12) * Math.PI * 2;
      var rad = 6.2 + (i % 3) * 1.8;
      var lot = makeLotus(0.55 + (i % 2) * 0.18, i % 2 === 0 ? 0xffffff : 0xede9fe, 0xfde68a);
      lot.position.set(Math.cos(a) * rad, 0.8 + (i % 4) * 1.25, Math.sin(a) * rad * 0.7 - 3.5);
      env.add(lot);
      lotuses.push({ mesh: lot, baseY: lot.position.y, phase: i * 0.9 });
    }

    /* Soft atmospheric star-like particles */
    env.add(buildPetalsSwarm(36, 11.5, 8.5, [0xffffff, 0xfde68a, 0xd8b4fe], animItems));

    var pulse = 0;
    animItems.push(function (dt, el) {
      var speedMult = 1 + pulse * 2.5;
      var k;
      for (k = 0; k < mandala.layers.length; k++) {
        mandala.layers[k].group.rotation.z += dt * mandala.layers[k].speed * speedMult;
      }
      for (k = 0; k < mandalaDepth.layers.length; k++) {
        mandalaDepth.layers[k].group.rotation.z -= dt * mandalaDepth.layers[k].speed * speedMult;
      }
      for (k = 0; k < ribbons.length; k++) {
        ribbons[k].mesh.rotation.y += dt * ribbons[k].speed * speedMult;
      }
      for (k = 0; k < lotuses.length; k++) {
        lotuses[k].mesh.position.y = lotuses[k].baseY + Math.sin(el * 0.9 + lotuses[k].phase) * 0.32;
        lotuses[k].mesh.rotation.y += dt * 0.18;
      }
      if (pulse > 0) {
        pulse = Math.max(0, pulse - dt * 0.9);
        mLight.intensity = 2.2 + pulse * 2.8;
        var sc = 1 + pulse * 0.08;
        mandala.group.scale.set(sc, sc, 1);
      }
    });

    return {
      onAction: function () {
        pulse = 1.0;
      }
    };
  };

  /* =========================================================================
     4. 'anh-sang-bo-de' — BODHI LIGHT & TỨ THÁNH PHÁP GIỚI
     ========================================================================= */
  ns.RealmBuilders['anh-sang-bo-de'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;

    var hemi = new THREE.HemisphereLight(0xf5eedc, 0xc8a454, 0.58);
    scene.add(hemi);
    addDirectionalLight(scene, 0xffecc0, 0.80, 8, 16, 14);
    var bodhiLight = addPointLight(scene, 0xf2cf6e, 1.22, 38, 0, 4.2, -5.0);

    var mGold = matStd(0xf6c945, { roughness: 0.22, metalness: 0.88, emissive: 0xe6b800, emissiveIntensity: 0.38 });
    var mWhiteMarble = matStd(0xfffdf8, { roughness: 0.25, metalness: 0.15, emissive: 0xfff8e1, emissiveIntensity: 0.15 });

    /* Colossal radiant white-gold Bodhi Mandala backdrop with 24 sunbeams (z: -7.5) */
    var mandala = buildSacredMandala3D({
      radius: 8.8,
      goldColor: 0xffd54f,
      innerColor: 0xffffff,
      accentColor: 0xfff3b0,
      sunbeams: 24,
      sunbeamOpacity: 0.22
    });
    mandala.group.position.set(0, 3.6, -7.5);
    env.add(mandala.group);

    /* Grand floating white-marble & gold lotus circular dais */
    var dais = new THREE.Group();
    var mainDisc = new THREE.Mesh(new THREE.CylinderGeometry(7.8, 8.2, 0.9, 32), mWhiteMarble);
    mainDisc.position.y = -0.45;
    mainDisc.receiveShadow = true;
    dais.add(mainDisc);

    var innerGold = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.06, 8, 48), mGold);
    innerGold.rotation.x = Math.PI / 2;
    innerGold.position.y = 0.04;
    dais.add(innerGold);

    var outerGold = new THREE.Mesh(new THREE.TorusGeometry(7.75, 0.11, 8, 48), mGold);
    outerGold.rotation.x = Math.PI / 2;
    outerGold.position.y = 0.02;
    dais.add(outerGold);
    env.add(dais);

    /* Golden filigree balustrades framing the dais (open front +Z) */
    var bal = buildOctagonalBalustrade(7.45, 0, 0.86, mWhiteMarble, mGold, [1, 2], 0xffe066);
    env.add(bal);

    var stair = buildStaircase(3.4, 5, 0.2, 0.36, mWhiteMarble, mWhiteMarble, mGold);
    stair.position.set(0, 0, 7.2);
    env.add(stair);

    /* 6 Floating Cloud-Lotus Islets framing Tứ Thánh Pháp Giới */
    var islets = [];
    var i, a, isl, lot;
    for (i = 0; i < 6; i++) {
      a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      if (Math.sin(a) > 0.72) continue; /* keep direct +Z camera clear */
      isl = makeCloudIsland(1.9, 0.85, 0xfffdf5, 0xffe082);
      isl.position.set(Math.cos(a) * 10.6, 0.6 + (i % 3) * 0.85, Math.sin(a) * 8.2 - 1.5);
      lot = makeLotus(0.95, 0xffffff, 0xffd54f);
      lot.position.y = 0.25;
      isl.add(lot);
      env.add(isl);
      islets.push({ group: isl, baseY: isl.position.y, phase: i * 1.1 });
    }

    /* Flowing golden-white cloud ribbons */
    var ribbons = [];
    for (i = 0; i < 4; i++) {
      var pts = [];
      for (var p = 0; p < 6; p++) {
        var pa = (p / 5) * Math.PI * 1.2 + i * 1.57;
        pts.push(new THREE.Vector3(
          Math.cos(pa) * 7.8,
          1.5 + Math.sin(p * 1.1 + i) * 2.0 + (i % 2) * 1.0,
          Math.sin(pa) * 5.2 - 3.0
 ));
      }
      var rb = buildSilkRibbon(pts, 0.08, i % 2 === 0 ? 0xffffff : 0xffe082, 0.48);
      env.add(rb);
      ribbons.push({ mesh: rb, speed: (i % 2 === 0 ? 0.05 : -0.04) });
    }

    /* 16 floating radiant white-gold lotuses drifting in space */
    var floatingLotuses = [];
    for (i = 0; i < 16; i++) {
      a = (i / 16) * Math.PI * 2;
      var rad = 6.5 + (i % 4) * 1.45;
      var fl = makeLotus(0.45 + (i % 3) * 0.14, i % 2 === 0 ? 0xffffff : 0xfff3b0, 0xffd54f);
      fl.position.set(Math.cos(a) * rad, 0.9 + (i % 4) * 1.35, Math.sin(a) * rad * 0.72 - 2.6);
      env.add(fl);
      floatingLotuses.push({ mesh: fl, baseY: fl.position.y, phase: i * 0.72 });
    }

    env.add(buildPetalsSwarm(40, 10.5, 8.0, [0xffffff, 0xffe082, 0xfff8e1], animItems));

    var pulse = 0;
    animItems.push(function (dt, el) {
      var k;
      for (k = 0; k < mandala.layers.length; k++) {
        mandala.layers[k].group.rotation.z += dt * mandala.layers[k].speed * (1 + pulse * 2.0);
      }
      for (k = 0; k < islets.length; k++) {
        islets[k].group.position.y = islets[k].baseY + Math.sin(el * 0.75 + islets[k].phase) * 0.22;
      }
      for (k = 0; k < ribbons.length; k++) {
        ribbons[k].mesh.rotation.y += dt * ribbons[k].speed;
      }
      for (k = 0; k < floatingLotuses.length; k++) {
        floatingLotuses[k].mesh.position.y = floatingLotuses[k].baseY + Math.sin(el * 0.85 + floatingLotuses[k].phase) * 0.28;
        floatingLotuses[k].mesh.rotation.y += dt * 0.2;
      }
      if (pulse > 0) {
        pulse = Math.max(0, pulse - dt * 0.95);
        bodhiLight.intensity = 2.5 + pulse * 3.2;
      }
    });

    return {
      onAction: function () {
        pulse = 1.0;
      }
    };
  };

  /* =========================================================================
     5. 'tinh-do-cuc-lac' — WESTERN PURE LAND (SUKHĀVATĪ)
     ========================================================================= */
  ns.RealmBuilders['tinh-do-cuc-lac'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;

    var hemi = new THREE.HemisphereLight(0xf5dcc0, 0xb88456, 0.56);
    scene.add(hemi);
    addDirectionalLight(scene, 0xf5cc8c, 0.78, 10, 16, 12);
    addDirectionalLight(scene, 0xf09cb4, 0.34, -12, 8, -8);
    var pondLight = addPointLight(scene, 0xf0be62, 1.0, 30, 0, 5.5, 0);

    var mGold = matStd(0xf6c945, { roughness: 0.25, metalness: 0.84, emissive: 0xd4a017, emissiveIntensity: 0.22 });
    var mJade = matStd(0xb2dfdb, { roughness: 0.3, metalness: 0.18, emissive: 0x4db6ac, emissiveIntensity: 0.12 });
    var mCream = matStd(0xfff6ec, { roughness: 0.36, metalness: 0.12 });
    var mRose = matStd(0xc6495c, { roughness: 0.42, metalness: 0.18 });

    /* Turquoise & pink-gold shimmering Seven-Jewel Lotus Pond */
    var pond = buildWaterPlane(24, 0x4db6ac, ctx.waterBump, 0.92, 48);
    pond.position.y = -0.35;
    env.add(pond);

    var pondGlowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(14.5, 48),
      matBasic(0xffc1d6, { transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false })
 );
    pondGlowDisc.rotation.x = -Math.PI / 2;
    pondGlowDisc.position.y = -0.31;
    env.add(pondGlowDisc);

    /* Central Octagonal Jade-Marble Terrace + Balustrades + 4 Arched Jade-Gold Bridges */
    var terrace = buildOctagonalTerrace(6.6, 0.95, mCream, mJade, mGold, mJade);
    env.add(terrace);

    var bal = buildOctagonalBalustrade(6.35, 0, 0.84, mJade, mGold, [0, 2, 4, 6], 0xffd54f);
    env.add(bal);

    var bAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    var i, ba, br;
    for (i = 0; i < 4; i++) {
      ba = bAngles[i];
      br = buildBridge({
        length: 4.8,
        width: 1.55,
        archHeight: 0.85,
        color: 0xa7dcd5,
        trimColor: 0xf6c945
      });
      br.position.set(Math.cos(ba) * 8.4, -0.3, Math.sin(ba) * 8.4);
      br.rotation.y = -ba;
      env.add(br);
    }

    /* Symmetric 3-tier golden-roofed pavilions (x: ±10, z: -6) + covered cloister corridors + 4 jewel trees */
    var side, pav, gallery, isl;
    for (side = -1; side <= 1; side += 2) {
      isl = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.7, 8), mCream);
      isl.position.set(side * 10.2, -0.15, -6.0);
      env.add(isl);

      pav = buildPagoda({
        tiers: 3,
        roofColor: 0xf5b700,
        wallColor: 0xfff8f0,
        pillarColor: 0xc6495c,
        goldColor: 0xffe066,
        scale: 0.82
      });
      pav.position.set(side * 10.2, 0.15, -6.0);
      env.add(pav);

      gallery = buildCoveredGallery(6.4, 2.1, 1.4, mGold, mRose, mGold, mCream);
      gallery.position.set(side * 6.5, -0.05, -7.8);
      gallery.rotation.y = side * 0.34;
      env.add(gallery);

      var tree1 = buildJewelTree({ isJewel: true, scale: 1.08 });
      tree1.position.set(side * 11.8, -0.2, 2.2);
      env.add(tree1);

      var tree2 = buildJewelTree({ isJewel: true, scale: 0.96 });
      tree2.position.set(side * 7.4, -0.2, -10.8);
      env.add(tree2);
    }

    /* Distant golden Mount Meru glowing on the far horizon (z: -28) */
    var meru = buildMeruMountain(
      7.2,
      12.5,
      matStd(0xe6b450, { roughness: 0.45, metalness: 0.58, emissive: 0xb87f14, emissiveIntensity: 0.25 }),
      mGold,
      mCream
 );
    meru.position.set(0, -1.8, -28);
    env.add(meru);
    var meruSun = buildSunbeamRing(2.8, 13.5, 16, 0xffe082, 0.18);
    meruSun.position.set(0, 9.5, -29.5);
    env.add(meruSun);

    /* 18 Giant blooming pink, gold & white lotuses with lily pads across the pond */
    var lotusColors = [0xff8ab8, 0xffd54f, 0xffffff];
    var lotusGroups = [];
    for (i = 0; i < 18; i++) {
      var la = (i / 18) * Math.PI * 2 + (i % 3) * 0.15;
      var lr = 8.4 + (i % 4) * 2.1;
      var lx = Math.cos(la) * lr;
      var lz = Math.sin(la) * lr;
      var pad = makeLilyPad(0.75 + (i % 2) * 0.22, 0x2e8b6a);
      pad.position.set(lx, -0.32, lz);
      env.add(pad);

      var lot = makeLotus(0.95 + (i % 3) * 0.22, lotusColors[i % 3], 0xffd54f);
      lot.position.set(lx, -0.28, lz);
      env.add(lot);
      lotusGroups.push({ mesh: lot, baseY: -0.28, phase: i * 0.65 });
    }

    /* 8 Lotus-Reborn Beings (Liên Hoa Hóa Sinh) praying inside blooming lotuses */
    for (i = 0; i < 8; i++) {
      var ra = (i / 8) * Math.PI * 2 + 0.38;
      var rx = Math.cos(ra) * 9.8;
      var rz = Math.sin(ra) * 9.8;
      var baseLot = makeLotus(1.18, i % 2 === 0 ? 0xff9ec4 : 0xffe082, 0xffd54f);
      baseLot.position.set(rx, -0.26, rz);
      env.add(baseLot);

      var reborn = buildMonk({ seated: true, inLotus: true, scale: 0.56, robeColor: i % 2 === 0 ? 0xffe0b2 : 0xfce4ec });
      reborn.position.set(rx, -0.05, rz);
      reborn.rotation.y = Math.atan2(-rx, -rz);
      env.add(reborn);
    }

    /* 4 Flying Apsaras with pink/gold ribbons */
    var apsaras = [];
    for (i = 0; i < 4; i++) {
      var ap = buildApsara({ ribbonColor: i % 2 === 0 ? 0xff9ec4 : 0xffd54f, scale: 0.68 });
      var rib = buildSilkRibbon([
        new THREE.Vector3(0, 0.1, 0),
        new THREE.Vector3(0.7, 0.38, -0.3),
        new THREE.Vector3(1.5, -0.1, -0.5)
      ], 0.05, i % 2 === 0 ? 0xff9ec4 : 0xffd54f, 0.68);
      ap.add(rib);
      env.add(ap);
      apsaras.push({ group: ap, angle: (i / 4) * Math.PI * 2, radius: 6.4, height: 5.2 + (i % 2) * 0.6 });
    }

    /* 4 White Cranes gliding above Tây Phương Tam Thánh */
    var mCraneBody = matStd(0xffffff, { roughness: 0.45 });
    var mCraneTip = matStd(0x263238, { roughness: 0.5 });
    var mCraneBeak = matStd(0xf59e0b, { roughness: 0.4 });
    var cranes = [];
    for (i = 0; i < 4; i++) {
      var cr = buildWhiteCrane(0.88, mCraneBody, mCraneTip, mCraneBeak);
      env.add(cr);
      cranes.push({ group: cr, angle: (i / 4) * Math.PI * 2 + 0.5, radius: 7.8 + (i % 2) * 1.6, height: 6.6 + (i % 2) * 0.8 });
    }

    env.add(buildPetalsSwarm(36, 11.5, 6.5, [0xffb7d5, 0xffe082, 0xffffff], animItems));

    var pulse = 0;
    animItems.push(function (dt, el) {
      meruSun.rotation.z = el * 0.04;
      var k;
      for (k = 0; k < lotusGroups.length; k++) {
        lotusGroups[k].mesh.position.y = lotusGroups[k].baseY + Math.sin(el * 1.1 + lotusGroups[k].phase) * 0.05;
      }
      for (k = 0; k < apsaras.length; k++) {
        var ap = apsaras[k];
        ap.angle += dt * 0.25;
        ap.group.position.set(Math.cos(ap.angle) * ap.radius, ap.height + Math.sin(el * 1.5 + k) * 0.28, Math.sin(ap.angle) * ap.radius - 1.5);
        ap.group.rotation.y = -ap.angle;
      }
      for (k = 0; k < cranes.length; k++) {
        var cr = cranes[k];
        cr.angle += dt * 0.34;
        cr.group.position.set(Math.cos(cr.angle) * cr.radius, cr.height + Math.sin(el * 1.3 + k) * 0.32, Math.sin(cr.angle) * cr.radius - 2.0);
        cr.group.rotation.y = -cr.angle + Math.PI;
        var wings = cr.group.userData.wings;
        if (wings && wings.length === 2) {
          var flap = Math.sin(el * 5.2 + k) * 0.42;
          wings[0].rotation.z = flap;
          wings[1].rotation.z = -flap;
        }
      }
      if (pulse > 0) {
        pulse = Math.max(0, pulse - dt * 1.0);
        pondLight.intensity = 1.8 + pulse * 2.5;
        pondGlowDisc.material.opacity = 0.14 + pulse * 0.28;
      }
    });

    return {
      onAction: function () {
        pulse = 1.0;
      }
    };
  };

  /* =========================================================================
     6. 'tinh-luu-ly' — EASTERN LAPIS LAZULI PURE LAND
     ========================================================================= */
  ns.RealmBuilders['tinh-luu-ly'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;

    var hemi = new THREE.HemisphereLight(0xbce2f2, 0x20525c, 0.56);
    scene.add(hemi);
    addDirectionalLight(scene, 0xd4f0f8, 0.78, 10, 18, 12);
    addDirectionalLight(scene, 0x3ca8e0, 0.38, -14, 9, -8);
    var lapisLight = addPointLight(scene, 0x1e9be0, 1.15, 34, 0, 8.5, -8.5);

    var mSapphire = matStd(0x1565c0, { roughness: 0.24, metalness: 0.58, emissive: 0x0d47a1, emissiveIntensity: 0.25 });
    var mGold = matStd(0xf6c945, { roughness: 0.25, metalness: 0.85, emissive: 0xc59217, emissiveIntensity: 0.22 });
    var mMarble = matStd(0xf5f9ff, { roughness: 0.3, metalness: 0.14 });
    var mJade = matStd(0x66bb9e, { roughness: 0.3, metalness: 0.2, emissive: 0x26735d, emissiveIntensity: 0.15 });
    var mCrimson = matStd(0xa93226, { roughness: 0.42, metalness: 0.15 });
    var mTurqRock = matStd(0x2d8a8a, { roughness: 0.62, metalness: 0.18, emissive: 0x114c52, emissiveIntensity: 0.16 });

    /* Crystal Turquoise-Lapis Lake */
    var lake = buildWaterPlane(26, 0x1e8fa3, ctx.waterBump, 0.92, 48);
    lake.position.y = -0.38;
    env.add(lake);

    /* Grand multi-stepped octagonal white-marble terrace */
    var baseStep = buildOctagonalTerrace(8.4, 0.58, mMarble, mMarble, mGold, mJade);
    baseStep.position.y = -0.2;
    env.add(baseStep);
    var mainTerrace = buildOctagonalTerrace(7.2, 0.72, mMarble, mMarble, mGold, mJade);
    env.add(mainTerrace);

    var bal = buildOctagonalBalustrade(7.0, 0, 0.86, mJade, mGold, [0, 1, 2, 4, 6], 0x4fc3f7);
    env.add(bal);

    /* 3 Front Staircases (+Z) */
    var sIdx, stX, st;
    for (sIdx = -1; sIdx <= 1; sIdx++) {
      stX = sIdx * 2.55;
      st = buildStaircase(1.75, 4, 0.18, 0.34, mMarble, mJade, mGold);
      st.position.set(stX, 0, 6.8);
      env.add(st);
    }

    /* Monumental 5-Tier Sapphire-Blue-Roofed Lapis Lazuli Pagoda (x: 0, z: -8.5) */
    var pagodaBase = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 0.75, 8), mMarble);
    pagodaBase.position.set(0, 0.35, -8.5);
    env.add(pagodaBase);

    var mainPagoda = buildPagoda({
      tiers: 5,
      roofColor: 0x1565c0,
      wallColor: 0xfff8f0,
      pillarColor: 0xa93226,
      goldColor: 0xf6c945,
      scale: 1.12
    });
    mainPagoda.position.set(0, 0.65, -8.5);
    env.add(mainPagoda);
    safeAddTag(ctx, mainPagoda, 'Lưu Ly Bảo Tháp', 10.6, '#4fc3f7');

    var pagodaBeam = buildVolumetricBeam(0.85, 3.4, 18, 0x4fc3f7, 0.12);
    pagodaBeam.position.set(0, 9.5, -8.5);
    env.add(pagodaBeam);

    /* Symmetric Covered Blue-Roofed Cloister Galleries, 2 Gold Side Halls & 2 Corner Bell Pavilions */
    var side, gal, sideHall, bellIsl, bellPav;
    for (side = -1; side <= 1; side += 2) {
      gal = buildCoveredGallery(6.4, 2.2, 1.45, mSapphire, mCrimson, mGold, mMarble);
      gal.position.set(side * 6.8, -0.05, -8.2);
      gal.rotation.y = side * 0.42;
      env.add(gal);

      sideHall = buildPagoda({
        tiers: 2,
        roofColor: 0xf5b700,
        wallColor: 0xfff8f0,
        pillarColor: 0xa93226,
        goldColor: 0xffe066,
        scale: 0.72
      });
      sideHall.position.set(side * 10.8, 0, -5.8);
      env.add(sideHall);

      bellIsl = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.5, 0.9, 7), mTurqRock);
      bellIsl.position.set(side * 11.2, -0.25, 3.4);
      env.add(bellIsl);

      bellPav = buildPagoda({
        tiers: 1,
        roofColor: 0x1565c0,
        wallColor: 0xfff8f0,
        pillarColor: 0xa93226,
        goldColor: 0xf6c945,
        scale: 0.58
      });
      bellPav.position.set(side * 11.2, 0.2, 3.4);
      env.add(bellPav);
    }

    /* 4 Graceful Arched Jade-Green Bridges */
    var bPositions = [
      { x: 0,    z: 9.2,  rot: Math.PI * 0.5 },
      { x: -9.0, z: 0.2,  rot: 0 },
      { x: 9.0,  z: 0.2,  rot: 0 },
      { x: -5.4, z: -13.4, rot: 0.65 }
    ];
    var i, bp, br;
    for (i = 0; i < bPositions.length; i++) {
      bp = bPositions[i];
      br = buildBridge({
        length: 4.5,
        width: 1.5,
        archHeight: 0.88,
        color: 0x5fb89d,
        trimColor: 0xf6c945
      });
      br.position.set(bp.x, -0.32, bp.z);
      br.rotation.y = bp.rot;
      env.add(br);
    }

    /* Flanking Turquoise-Emerald Mountain Peaks with Twin White Waterfalls */
    for (side = -1; side <= 1; side += 2) {
      var peak = buildMountainPeak(5.8, 12.6, mTurqRock, mJade);
      peak.position.set(side * 16.5, -0.6, -16.8);
      env.add(peak);

      var wf = buildWaterfall(1.4, 8.2, 0xd8f8ff, animItems, side > 0 ? 0 : 1.7);
      wf.position.set(side * 14.8, 3.6, -12.6);
      wf.rotation.y = -side * 0.35;
      env.add(wf);
    }

    /* 18 Blooming Gold, White & Blue Lotuses with Lily Pads */
    var lotusColors = [0xffd54f, 0xffffff, 0x4fc3f7];
    var lotusMeshes = [];
    for (i = 0; i < 18; i++) {
      var la = (i / 18) * Math.PI * 2 + 0.12;
      var lr = 8.6 + (i % 4) * 2.25;
      var lx = Math.cos(la) * lr;
      var lz = Math.sin(la) * lr;
      var pad = makeLilyPad(0.75 + (i % 2) * 0.2, 0x267a6b);
      pad.position.set(lx, -0.35, lz);
      env.add(pad);

      var lot = makeLotus(0.92 + (i % 3) * 0.2, lotusColors[i % 3], 0xffd54f);
      lot.position.set(lx, -0.31, lz);
      env.add(lot);
      lotusMeshes.push({ mesh: lot, baseY: -0.31, phase: i * 0.58 });
    }

    /* 6 Lapis-Armored Yaksha Generals (Thập Nhị Dược Xoa Đại Tướng) on terrace perimeter */
    for (i = 0; i < 6; i++) {
      var ya = (i / 6) * Math.PI * 2 + Math.PI / 6;
      if (Math.sin(ya) > 0.78) ya += 0.45;
      var yk = buildGuardian({
        role: 'yaksha',
        color: i % 2 === 0 ? 0x1e88e5 : 0x26a69a,
        scale: 0.74
      });
      yk.position.set(Math.cos(ya) * 6.0, 0, Math.sin(ya) * 5.6 - 0.8);
      yk.rotation.y = Math.atan2(-yk.position.x, -yk.position.z);
      env.add(yk);
    }

    /* 4 Devotees/Monks bowing on the front stairs */
    for (i = 0; i < 4; i++) {
      var mk = buildMonk({ seated: false, scale: 0.58, robeColor: i % 2 === 0 ? 0xffb74d : 0x80deea });
      mk.position.set((i - 1.5) * 1.6, 0.02, 5.25);
      mk.rotation.y = Math.PI;
      env.add(mk);
    }

    /* 4 Flying Apsaras with teal/peach ribbons */
    var apsaras = [];
    for (i = 0; i < 4; i++) {
      var rc = i % 2 === 0 ? 0x4dd0e1 : 0xffab91;
      var ap = buildApsara({ ribbonColor: rc, scale: 0.68 });
      var rib = buildSilkRibbon([
        new THREE.Vector3(0, 0.1, 0),
        new THREE.Vector3(0.7, 0.35, -0.35),
        new THREE.Vector3(1.5, -0.1, -0.5)
      ], 0.05, rc, 0.7);
      ap.add(rib);
      env.add(ap);
      apsaras.push({ group: ap, angle: (i / 4) * Math.PI * 2, radius: 6.2, height: 5.4 + (i % 2) * 0.7 });
    }

    /* 4 Golden Phoenixes / White Cranes soaring around the 5-tier sapphire pagoda spire */
    var birds = [];
    for (i = 0; i < 4; i++) {
      var isGold = i % 2 === 0;
      var bd = buildWhiteCrane(
        0.92,
        matStd(isGold ? 0xffd54f : 0xffffff, { roughness: 0.3, metalness: isGold ? 0.65 : 0.1, emissive: isGold ? 0xffb300 : 0x81d4fa, emissiveIntensity: 0.25 }),
        matStd(isGold ? 0xff6f00 : 0x1565c0, { roughness: 0.35 }),
        matStd(0xf59e0b, { roughness: 0.3 })
 );
      env.add(bd);
      birds.push({ group: bd, angle: (i / 4) * Math.PI * 2, radius: 5.2 + (i % 2) * 1.4, height: 7.4 + (i % 2) * 1.3 });
    }

    env.add(buildPetalsSwarm(36, 12.0, 8.0, [0x81d4fa, 0xffffff, 0xffe082], animItems));

    var pulse = 0;
    animItems.push(function (dt, el) {
      var k;
      for (k = 0; k < lotusMeshes.length; k++) {
        lotusMeshes[k].mesh.position.y = lotusMeshes[k].baseY + Math.sin(el * 1.15 + lotusMeshes[k].phase) * 0.05;
      }
      for (k = 0; k < apsaras.length; k++) {
        var ap = apsaras[k];
        ap.angle += dt * 0.26;
        ap.group.position.set(Math.cos(ap.angle) * ap.radius, ap.height + Math.sin(el * 1.5 + k) * 0.3, Math.sin(ap.angle) * ap.radius - 3.5);
        ap.group.rotation.y = -ap.angle;
      }
      for (k = 0; k < birds.length; k++) {
        var bd = birds[k];
        bd.angle += dt * 0.42;
        bd.group.position.set(Math.cos(bd.angle) * bd.radius, bd.height + Math.sin(el * 1.4 + k) * 0.35, Math.sin(bd.angle) * bd.radius - 8.5);
        bd.group.rotation.y = -bd.angle + Math.PI;
        var w = bd.group.userData.wings;
        if (w && w.length === 2) {
          var flap = Math.sin(el * 5.6 + k) * 0.44;
          w[0].rotation.z = flap;
          w[1].rotation.z = -flap;
        }
      }
      if (pulse > 0) {
        pulse = Math.max(0, pulse - dt * 0.95);
        lapisLight.intensity = 2.2 + pulse * 3.0;
        pagodaBeam.scale.set(1 + pulse * 0.42, 1, 1 + pulse * 0.42);
      }
    });

    return {
      onAction: function () {
        pulse = 1.0;
      }
    };
  };
})(window);
