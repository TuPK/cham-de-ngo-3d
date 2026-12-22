/* global THREE */
(function (global) {
 'use strict';

  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  ns.RealmBuilders = ns.RealmBuilders || {};

  // ---------------------------------------------------------------------------
  // Shared ES5 Helpers & Procedural Utilities (Three.js r128-r146 compatible)
  // ---------------------------------------------------------------------------

  function getSculpt() { return ns.Sculpt || {}; }
  function getThreeH() { return ns.Three || {}; }

  function seededRand(seed) {
    var s = seed % 2147483647;
    if (s <= 0) { s += 2147483646; }
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function safeTag(addTag, parent, text, y, accentHex) {
    if (typeof addTag === 'function') {
      try { addTag(parent, text, y, accentHex); } catch (e) {}
    } else if (getSculpt().buildFloatingTag) {
      try {
        var tag = getSculpt().buildFloatingTag(text, accentHex);
        if (tag) {
          tag.position.set(0, y, 0);
          parent.add(tag);
        }
      } catch (e2) {}
    }
  }

  function makeCanvasTexture(w, h, drawFn, repeatX, repeatY) {
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var c = canvas.getContext('2d');
    drawFn(c, w, h);
    var tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    if (repeatX || repeatY) {
      tex.repeat.set(repeatX || 1, repeatY || 1);
    }
    return tex;
  }

  function makeRadialGlowTexture(innerHex, midHex) {
    return makeCanvasTexture(128, 128, function (c, w, h) {
      var g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
      g.addColorStop(0.0, '#ffffff');
      g.addColorStop(0.22, innerHex || '#ffdf88');
      g.addColorStop(0.55, midHex || 'rgba(255,190,60,0.35)');
      g.addColorStop(1.0, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }, 1, 1);
  }

  function safeGlow(colorHex, size, opacity) {
    var th = getThreeH();
    if (typeof th.createGlowSprite === 'function') {
      try {
        var sp = th.createGlowSprite(colorHex, size, opacity);
        if (sp) { return sp; }
      } catch (e) {}
    }
    var col = new THREE.Color(colorHex || 0xffdd77);
    var hexStr = '#' + col.getHexString();
    var tex = makeRadialGlowTexture(hexStr, 'rgba(' + Math.round(col.r * 255) + ',' + Math.round(col.g * 255) + ',' + Math.round(col.b * 255) + ',0.35)');
    var mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: opacity != null ? opacity : 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var sprite = new THREE.Sprite(mat);
    var s = size || 2.0;
    sprite.scale.set(s, s, 1);
    return sprite;
  }

  function safeLotus(scale, petalColor, coreColor) {
    var th = getThreeH();
    if (typeof th.createLotusMesh === 'function') {
      try {
        var lm = th.createLotusMesh(scale, petalColor, coreColor);
        if (lm) { return lm; }
      } catch (e) {}
    }
    var g = new THREE.Group();
    var pMat = new THREE.MeshStandardMaterial({
      color: petalColor != null ? petalColor : 0xffe49c,
      emissive: petalColor != null ? petalColor : 0xffaa22,
      emissiveIntensity: 0.45,
      roughness: 0.35,
      metalness: 0.1,
      side: THREE.DoubleSide
    });
    var cMat = new THREE.MeshStandardMaterial({
      color: coreColor != null ? coreColor : 0xfff3b0,
      emissive: coreColor != null ? coreColor : 0xffcc33,
      emissiveIntensity: 0.85,
      roughness: 0.2
    });
    var pGeo = new THREE.ConeGeometry(0.18, 0.55, 5);
    pGeo.scale(1.0, 1.0, 0.35);
    pGeo.translate(0, 0.26, 0);
    var layer, i, count, tilt, rad, petal;
    for (layer = 0; layer < 2; layer++) {
      count = layer === 0 ? 8 : 10;
      tilt = layer === 0 ? 0.65 : 1.08;
      rad = layer === 0 ? 0.14 : 0.24;
      for (i = 0; i < count; i++) {
        petal = new THREE.Mesh(pGeo, pMat);
        var ang = (i / count) * Math.PI * 2 + layer * 0.28;
        petal.position.set(Math.cos(ang) * rad, layer === 0 ? 0.04 : 0.0, Math.sin(ang) * rad);
        petal.rotation.y = -ang + Math.PI / 2;
        petal.rotation.x = tilt;
        g.add(petal);
      }
    }
    var core = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), cMat);
    core.scale.set(1, 0.55, 1);
    core.position.y = 0.08;
    g.add(core);
    var s = scale || 1.0;
    g.scale.set(s, s, s);
    return g;
  }

  function safePagoda(opts) {
    var sc = getSculpt();
    if (typeof sc.buildGrandPagoda === 'function') {
      try {
        var p = sc.buildGrandPagoda(opts);
        if (p) { return p; }
      } catch (e) {}
    }
    // High-detail procedural fallback multi-tier pagoda
    var tiers = (opts && opts.tiers) || 3;
    var baseColor = (opts && (opts.wallColor || opts.baseColor)) || 0xddeeff;
    var roofColor = (opts && opts.roofColor) || 0x4aa3df;
    var trimColor = (opts && (opts.trimColor || opts.goldColor)) || 0xf5d061;
    var scale = (opts && opts.scale) || 1.0;

    var g = new THREE.Group();
    var wMat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.55, metalness: 0.1 });
    var rMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.4, metalness: 0.25 });
    var tMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.3, metalness: 0.7, emissive: trimColor, emissiveIntensity: 0.15 });

    var plinth = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 2.8), wMat);
    plinth.position.y = 0.25;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    g.add(plinth);

    var y = 0.5;
    for (var i = 0; i < tiers; i++) {
      var frac = 1 - i * 0.22;
      var w = 2.0 * frac;
      var h = 1.15 * frac + 0.25;
      var body = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), wMat);
      body.position.y = y + h / 2;
      body.castShadow = true;
      g.add(body);

      // Glowing doorway / window niche
      var win = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.34, h * 0.48, w + 0.05),
        new THREE.MeshBasicMaterial({ color: trimColor, transparent: true, opacity: 0.75 })
 );
      win.position.y = y + h * 0.44;
      g.add(win);

      var roofW = w * 1.58;
      var roof = new THREE.Mesh(new THREE.ConeGeometry(roofW * 0.74, 0.58 * frac + 0.2, 4), rMat);
      roof.position.y = y + h + 0.24 * frac;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      g.add(roof);

      // Corner upturned eaves tips
      var cOff = roofW * 0.48;
      var corners = [[-cOff, -cOff], [cOff, -cOff], [cOff, cOff], [-cOff, cOff]];
      for (var c = 0; c < 4; c++) {
        var tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 4), tMat);
        tip.position.set(corners[c][0], y + h + 0.16, corners[c][1]);
        tip.rotation.z = corners[c][0] > 0 ? -0.65 : 0.65;
        tip.rotation.x = corners[c][1] > 0 ? 0.65 : -0.65;
        g.add(tip);
      }

      y += h + 0.32 * frac;
    }
    var spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.16, 1.1, 8), tMat);
    spire.position.y = y + 0.55;
    g.add(spire);
    var orb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), tMat);
    orb.position.y = y + 1.12;
    g.add(orb);
    g.scale.set(scale, scale, scale);
    return g;
  }

  function safeBridge(opts) {
    var sc = getSculpt();
    if (typeof sc.buildArchBridge === 'function') {
      try {
        var b = sc.buildArchBridge(opts);
        if (b) { return b; }
      } catch (e) {}
    }
    var span = (opts && (opts.length || opts.span)) || 5.5;
    var width = (opts && opts.width) || 1.45;
    var archH = (opts && opts.archHeight) || 1.15;
    var color = (opts && opts.color) || 0x88bbee;
    var trim = (opts && opts.trimColor) || 0xcceeff;
    var mat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.45, metalness: 0.3 });
    var tMat = new THREE.MeshStandardMaterial({ color: trim, roughness: 0.35, metalness: 0.45 });

    var g = new THREE.Group();
    var segs = 12;
    for (var i = 0; i <= segs; i++) {
      var t = i / segs;
      var x = (t - 0.5) * span;
      var y = Math.sin(t * Math.PI) * archH;
      var nextT = Math.min(1, t + 0.05);
      var dy = (Math.sin(nextT * Math.PI) - Math.sin(t * Math.PI)) * archH;
      var dx = 0.05 * span;
      var ang = Math.atan2(dy, dx);

      var plank = new THREE.Mesh(new THREE.BoxGeometry(span / segs + 0.08, 0.22, width), mat);
      plank.position.set(x, y, 0);
      plank.rotation.z = ang;
      plank.castShadow = true;
      plank.receiveShadow = true;
      g.add(plank);

      if (i % 2 === 0) {
        for (var side = -1; side <= 1; side += 2) {
          var post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.65, 0.11), tMat);
          post.position.set(x, y + 0.38, side * (width / 2 - 0.08));
          g.add(post);
        }
      }
    }
    // Side arched rails
    var railPtsL = [];
    var railPtsR = [];
    for (var j = 0; j <= 10; j++) {
      var rt = j / 10;
      var rx = (rt - 0.5) * span;
      var ry = Math.sin(rt * Math.PI) * archH + 0.62;
      railPtsL.push(new THREE.Vector3(rx, ry, width / 2 - 0.08));
      railPtsR.push(new THREE.Vector3(rx, ry, -width / 2 + 0.08));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPtsL), 16, 0.05, 6, false), tMat));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPtsR), 16, 0.05, 6, false), tMat));
    return g;
  }

  function safeFigure(fnName, arg, fallbackColor, scale, isWarrior) {
    var sc = getSculpt();
    if (typeof sc[fnName] === 'function') {
      try {
        var f = arg !== undefined ? sc[fnName](arg) : sc[fnName]();
        if (f) { return f; }
      } catch (e) {}
    }
    // Stylized sculpted humanoid fallback
    var g = new THREE.Group();
    var mat = new THREE.MeshStandardMaterial({
      color: fallbackColor,
      roughness: 0.55,
      metalness: isWarrior ? 0.55 : 0.15
    });
    var robe = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 0.95, 8), mat);
    robe.position.y = 0.48;
    robe.castShadow = true;
    g.add(robe);
    var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.55, 8), mat);
    torso.position.y = 1.15;
    torso.castShadow = true;
    g.add(torso);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), mat);
    head.position.y = 1.58;
    g.add(head);
    var armGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.62, 6);
    var aL = new THREE.Mesh(armGeo, mat);
    aL.position.set(-0.28, 1.18, 0.12);
    aL.rotation.set(-0.65, 0, 0.25);
    g.add(aL);
    var aR = new THREE.Mesh(armGeo, mat);
    aR.position.set(0.28, 1.18, 0.12);
    aR.rotation.set(-0.65, 0, -0.25);
    g.add(aR);
    if (isWarrior) {
      var spear = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 2.4, 6),
        new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: 0.8, roughness: 0.25 })
 );
      spear.position.set(0.38, 1.35, 0.18);
      spear.rotation.z = -0.14;
      g.add(spear);
    }
    var s = scale || 1.0;
    g.scale.set(s, s, s);
    return g;
  }

  function safeCreature(type, scale) {
    var sc = getSculpt();
    if (typeof sc.buildCreature === 'function') {
      try {
        var c = sc.buildCreature(type);
        if (c) {
          if (scale) { c.scale.set(scale, scale, scale); }
          return c;
        }
      } catch (e) {}
    }
    var g = new THREE.Group();
    if (type === 'crane') {
      var wMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, emissive: 0xdceeff, emissiveIntensity: 0.2 });
      var body = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 7), wMat);
      body.rotation.x = Math.PI / 2;
      g.add(body);
      var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.45, 6), wMat);
      neck.position.set(0, 0.08, 0.38);
      neck.rotation.x = 1.2;
      g.add(neck);
      var wingGeo = new THREE.BoxGeometry(0.95, 0.035, 0.28);
      var wingL = new THREE.Mesh(wingGeo, wMat);
      wingL.position.set(-0.46, 0.05, 0);
      wingL.name = 'wingL';
      g.add(wingL);
      var wingR = new THREE.Mesh(wingGeo, wMat);
      wingR.position.set(0.46, 0.05, 0);
      wingR.name = 'wingR';
      g.add(wingR);
    } else if (type === 'lion') {
      var lMat = new THREE.MeshStandardMaterial({ color: 0xc89648, roughness: 0.7 });
      var mMat = new THREE.MeshStandardMaterial({ color: 0x7b4c1d, roughness: 0.85 });
      var lBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.62, 1.35), lMat);
      lBody.position.y = 0.72;
      lBody.castShadow = true;
      g.add(lBody);
      var mane = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), mMat);
      mane.position.set(0, 0.96, 0.62);
      g.add(mane);
      var lHead = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 8), lMat);
      lHead.position.set(0, 0.96, 0.84);
      g.add(lHead);
      for (var li = -1; li <= 1; li += 2) {
        for (var lj = -1; lj <= 1; lj += 2) {
          var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.65, 6), lMat);
          leg.position.set(li * 0.25, 0.32, lj * 0.45);
          g.add(leg);
        }
      }
    } else {
      // buffalo
      var bMat = new THREE.MeshStandardMaterial({ color: 0x3b3d42, roughness: 0.75 });
      var hMat = new THREE.MeshStandardMaterial({ color: 0x222225, roughness: 0.5 });
      var bBody = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.72, 1.55), bMat);
      bBody.position.y = 0.78;
      bBody.castShadow = true;
      g.add(bBody);
      var bHead = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, 0.52), bMat);
      bHead.position.set(0, 0.88, 0.92);
      g.add(bHead);
      var hornL = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 6, 10, Math.PI * 0.85), hMat);
      hornL.position.set(-0.22, 1.04, 0.88);
      hornL.rotation.set(0.3, -0.5, 1.1);
      g.add(hornL);
      var hornR = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 6, 10, Math.PI * 0.85), hMat);
      hornR.position.set(0.22, 1.04, 0.88);
      hornR.rotation.set(0.3, 0.5, -1.1);
      g.add(hornR);
      for (var bi = -1; bi <= 1; bi += 2) {
        for (var bj = -1; bj <= 1; bj += 2) {
          var bLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.68, 6), bMat);
          bLeg.position.set(bi * 0.3, 0.34, bj * 0.52);
          g.add(bLeg);
        }
      }
    }
    var s = scale || 1.0;
    g.scale.set(s, s, s);
    return g;
  }

  function displaceGeometry(geo, amount, seed) {
    var rand = seededRand(seed || 17);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i);
      var y = pos.getY(i);
      var z = pos.getZ(i);
      var n = (Math.sin(x * 0.9 + seed) * Math.cos(z * 0.85 - seed) + (rand() - 0.5) * 0.8) * amount;
      pos.setXYZ(i, x + n * 0.6, y + n * 0.45, z + n * 0.6);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function buildRockSpire(rx, height, rz, color, emissive, emissiveInt, seed, opacity) {
    var geo = new THREE.ConeGeometry(Math.max(rx, rz), height, 7, 3);
    geo.scale(rx / Math.max(rx, rz), 1, rz / Math.max(rx, rz));
    displaceGeometry(geo, Math.min(rx, rz) * 0.25, seed || 11);
    var mat = new THREE.MeshStandardMaterial({
      color: color,
      emissive: emissive || 0x000000,
      emissiveIntensity: emissiveInt || 0,
      roughness: opacity && opacity < 1 ? 0.18 : 0.72,
      metalness: opacity && opacity < 1 ? 0.15 : 0.08,
      transparent: !!(opacity && opacity < 1),
      opacity: opacity != null ? opacity : 1.0
    });
    var m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function buildSteppedMesa(w, h, d, color, topColor, seed) {
    var g = new THREE.Group();
    var bodyGeo = new THREE.CylinderGeometry(w * 0.42, w * 0.56, h, 8, 2);
    bodyGeo.scale(1, 1, d / w);
    displaceGeometry(bodyGeo, w * 0.07, seed || 23);
    var bodyMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.88, metalness: 0.04 });
    var body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    var capGeo = new THREE.CylinderGeometry(w * 0.44, w * 0.45, Math.max(0.28, h * 0.09), 8);
    capGeo.scale(1, 1, d / w);
    var capMat = new THREE.MeshStandardMaterial({ color: topColor || color, roughness: 0.82, metalness: 0.05 });
    var cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = h - 0.06;
    cap.receiveShadow = true;
    g.add(cap);
    return g;
  }

  function buildLightShaft(height, topR, botR, color, opacity) {
    var g = new THREE.Group();
    var layers = 3;
    for (var i = 0; i < layers; i++) {
      var f = 0.48 + i * 0.28;
      var mat = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: (opacity || 0.22) * (1.0 - i * 0.26),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      var cone = new THREE.Mesh(new THREE.CylinderGeometry(topR * f, botR * f, height, 20, 1, true), mat);
      cone.position.y = -height / 2;
      g.add(cone);
    }
    return g;
  }

  function buildRiverTube(pts, radius, flattenY, color, emissive, emissiveInt, opacity, bumpMap) {
    var curve = new THREE.CatmullRomCurve3(pts);
    var geo = new THREE.TubeGeometry(curve, 52, radius, 10, false);
    var tex = makeCanvasTexture(128, 128, function (c, w, h) {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, w, h);
      for (var i = 0; i < 16; i++) {
        c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(180,220,255,0.18)';
        c.fillRect((i * 19) % w, 0, 10 + (i % 6) * 2, h);
      }
    }, 6, 1);
    var mat = new THREE.MeshStandardMaterial({
      color: color,
      emissive: emissive != null ? emissive : color,
      emissiveIntensity: emissiveInt != null ? emissiveInt : 0.45,
      map: tex,
      bumpMap: bumpMap || null,
      bumpScale: bumpMap ? 0.08 : 0,
      roughness: 0.16,
      metalness: 0.25,
      transparent: opacity != null && opacity < 1,
      opacity: opacity != null ? opacity : 0.92
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(1, flattenY != null ? flattenY : 0.16, 1);
    mesh.receiveShadow = true;
    return { mesh: mesh, tex: tex, curve: curve };
  }

  function buildWaterfall(opts) {
    var g = new THREE.Group();
    var w = opts.width || 2.0;
    var h = opts.height || 6.0;
    var color = opts.color || 0x88e8ff;
    var foamColor = opts.foamColor || 0xffffff;
    var opacity = opts.opacity != null ? opts.opacity : 0.72;

    var tex = makeCanvasTexture(128, 256, function (c, cw, ch) {
      c.clearRect(0, 0, cw, ch);
      var grad = c.createLinearGradient(0, 0, cw, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0.0)');
      grad.addColorStop(0.18, 'rgba(255,255,255,0.72)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.82, 'rgba(255,255,255,0.72)');
      grad.addColorStop(1, 'rgba(255,255,255,0.0)');
      c.fillStyle = grad;
      c.fillRect(0, 0, cw, ch);
      for (var i = 0; i < 24; i++) {
        c.fillStyle = 'rgba(255,255,255,0.38)';
        var sx = ((i * 37) % cw);
        var sy = ((i * 53) % ch);
        c.fillRect(sx, sy, 3 + (i % 4), 24 + (i % 3) * 14);
      }
    }, 1, 2);

    var mat = new THREE.MeshBasicMaterial({
      color: color,
      map: tex,
      transparent: true,
      opacity: opacity,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });

    var sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 4, 8), mat);
    sheet.position.y = h / 2;
    g.add(sheet);

    var mistPuffs = [];
    var puffMat = new THREE.MeshBasicMaterial({
      color: foamColor,
      transparent: true,
      opacity: opts.mistOpacity != null ? opts.mistOpacity : 0.32,
      depthWrite: false,
      blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    for (var m = 0; m < 6; m++) {
      var pf = new THREE.Mesh(new THREE.SphereGeometry(0.42 + (m % 3) * 0.2, 8, 6), puffMat);
      pf.position.set((m - 2.5) * (w * 0.18), 0.22 + (m % 2) * 0.25, 0.2 + (m % 3) * 0.16);
      pf.userData = { baseY: pf.position.y, phase: m * 1.1 };
      g.add(pf);
      mistPuffs.push(pf);
    }

    return { group: g, tex: tex, mistPuffs: mistPuffs };
  }

  function buildCrenellatedWall(len, height, thickness, mat, merlonCount) {
    var g = new THREE.Group();
    var wall = new THREE.Mesh(new THREE.BoxGeometry(len, height, thickness), mat);
    wall.position.y = height / 2;
    wall.castShadow = true;
    wall.receiveShadow = true;
    g.add(wall);
    var count = merlonCount || Math.max(3, Math.floor(len / 0.85));
    var step = len / count;
    for (var i = 0; i < count; i++) {
      var merlon = new THREE.Mesh(new THREE.BoxGeometry(step * 0.56, 0.55, thickness + 0.08), mat);
      merlon.position.set(-len / 2 + step * (i + 0.5), height + 0.27, 0);
      merlon.castShadow = true;
      g.add(merlon);
    }
    return g;
  }

  function buildWatchtower(radius, height, mat, trimMat, glowColor) {
    var g = new THREE.Group();
    var tower = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.88, radius, height, 8), mat);
    tower.position.y = height / 2;
    tower.castShadow = true;
    g.add(tower);
    var deck = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.12, radius * 0.96, 0.35, 8), trimMat || mat);
    deck.position.y = height + 0.15;
    g.add(deck);
    for (var i = 0; i < 8; i++) {
      var ang = (i / 8) * Math.PI * 2;
      var merlon = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 0.25), mat);
      merlon.position.set(Math.cos(ang) * radius * 0.98, height + 0.52, Math.sin(ang) * radius * 0.98);
      merlon.rotation.y = -ang + Math.PI / 2;
      g.add(merlon);
    }
    if (glowColor != null) {
      var brazier = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 8, 6),
        new THREE.MeshBasicMaterial({ color: glowColor })
 );
      brazier.position.y = height + 0.65;
      g.add(brazier);
      var glow = safeGlow(glowColor, 2.2, 0.65);
      glow.position.y = height + 0.72;
      g.add(glow);
    }
    return g;
  }

  function buildGnarledDeadTree(scale, seed) {
    var rand = seededRand(seed || 77);
    var g = new THREE.Group();
    var barkMat = new THREE.MeshStandardMaterial({ color: 0x4b2e21, roughness: 0.94, metalness: 0.02 });

    // Exposed twisted roots
    for (var r = 0; r < 5; r++) {
      var rAng = (r / 5) * Math.PI * 2 + rand() * 0.3;
      var rPts = [
        new THREE.Vector3(0, 0.55, 0),
        new THREE.Vector3(Math.cos(rAng) * 0.65, 0.18, Math.sin(rAng) * 0.65),
        new THREE.Vector3(Math.cos(rAng) * 1.45, -0.05, Math.sin(rAng) * 1.45)
      ];
      var rMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 8, 0.11, 6, false), barkMat);
      rMesh.castShadow = true;
      g.add(rMesh);
    }

    // Crooked main trunk
    var trunkPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3((rand() - 0.5) * 0.7, 1.3, (rand() - 0.5) * 0.4),
      new THREE.Vector3((rand() - 0.3) * 1.2, 2.7, (rand() - 0.5) * 0.6),
      new THREE.Vector3((rand() - 0.2) * 1.5, 3.9, (rand() - 0.5) * 0.5)
    ];
    var trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
    var trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 14, 0.24, 7, false), barkMat);
    trunk.castShadow = true;
    g.add(trunk);

    // Multi-level dead branches
    for (var b = 0; b < 5; b++) {
      var bt = 0.45 + b * 0.13;
      var baseP = trunkCurve.getPoint(bt);
      var bAng = b * 1.35 + rand() * 0.5;
      var len = 1.4 + rand() * 1.2;
      var midP = new THREE.Vector3(
        baseP.x + Math.cos(bAng) * len * 0.55,
        baseP.y + 0.55 + rand() * 0.5,
        baseP.z + Math.sin(bAng) * len * 0.45
 );
      var endP = new THREE.Vector3(
        baseP.x + Math.cos(bAng) * len,
        baseP.y + 0.95 + rand() * 0.85,
        baseP.z + Math.sin(bAng) * len * 0.8
 );
      var branch = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3([baseP, midP, endP]), 8, 0.085, 5, false),
        barkMat
 );
      g.add(branch);

      // Twig fork
      var twigEnd = new THREE.Vector3(
        midP.x + Math.cos(bAng + 0.7) * 0.85,
        midP.y + 0.65,
        midP.z + Math.sin(bAng + 0.7) * 0.7
 );
      var twig = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3([midP, twigEnd]), 6, 0.04, 5, false),
        barkMat
 );
      g.add(twig);
    }

    var s = scale || 1.0;
    g.scale.set(s, s, s);
    return g;
  }

  function buildStoneStupa(scale) {
    var g = new THREE.Group();
    var stoneMat = new THREE.MeshStandardMaterial({ color: 0x7a8072, roughness: 0.9, metalness: 0.05 });
    var mossMat = new THREE.MeshStandardMaterial({ color: 0x4b7444, roughness: 0.92 });
    var goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, roughness: 0.3, metalness: 0.75, emissive: 0x8a5d10, emissiveIntensity: 0.2 });

    // Stepped square plinth
    var plinthSizes = [
      { w: 2.6, h: 0.42 },
      { w: 2.05, h: 0.36 },
      { w: 1.55, h: 0.3 }
    ];
    var y = 0;
    for (var i = 0; i < plinthSizes.length; i++) {
      var ps = plinthSizes[i];
      var box = new THREE.Mesh(new THREE.BoxGeometry(ps.w, ps.h, ps.w), i === 0 ? mossMat : stoneMat);
      box.position.y = y + ps.h / 2;
      box.castShadow = true;
      box.receiveShadow = true;
      g.add(box);
      y += ps.h;
    }
    // Circular drum + Anda dome
    var drum = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.32, 16), stoneMat);
    drum.position.y = y + 0.16;
    g.add(drum);
    y += 0.32;

    var dome = new THREE.Mesh(new THREE.SphereGeometry(0.74, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), stoneMat);
    dome.position.y = y;
    dome.castShadow = true;
    g.add(dome);
    y += 0.68;

    // Harmika box
    var harmika = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.46), stoneMat);
    harmika.position.y = y + 0.14;
    g.add(harmika);
    y += 0.28;

    // 13-ring conical spire
    for (var r = 0; r < 13; r++) {
      var frac = 1 - r / 13;
      var ring = new THREE.Mesh(new THREE.CylinderGeometry(0.05 + frac * 0.2, 0.06 + frac * 0.22, 0.085, 10), r % 4 === 0 ? goldMat : stoneMat);
      ring.position.y = y + 0.045;
      g.add(ring);
      y += 0.082;
    }
    var finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldMat);
    finial.position.y = y + 0.12;
    g.add(finial);
    var s = scale || 1.0;
    g.scale.set(s, s, s);
    return g;
  }

  function buildRockGrotto(scale) {
    var g = new THREE.Group();
    var rockMat = new THREE.MeshStandardMaterial({ color: 0x5c6258, roughness: 0.92, metalness: 0.05 });
    var darkMat = new THREE.MeshBasicMaterial({ color: 0x1a1e18 });
    var goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd56a,
      emissive: 0xd9921e,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.8
    });

    // Outer rock mound
    var moundGeo = new THREE.DodecahedronGeometry(1.75, 1);
    moundGeo.scale(1.15, 1.25, 0.82);
    displaceGeometry(moundGeo, 0.18, 91);
    var mound = new THREE.Mesh(moundGeo, rockMat);
    mound.position.set(0, 1.55, -0.35);
    mound.castShadow = true;
    mound.receiveShadow = true;
    g.add(mound);

    // Archway frame
    var arch = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.22, 8, 16, Math.PI), rockMat);
    arch.position.set(0, 1.15, 0.35);
    g.add(arch);
    for (var side = -1; side <= 1; side += 2) {
      var pillar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.15, 0.48), rockMat);
      pillar.position.set(side * 0.76, 0.58, 0.35);
      g.add(pillar);
    }

    // Dark recessed niche
    var niche = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.85), darkMat);
    niche.position.set(0, 1.05, 0.2);
    g.add(niche);

    // Stone steps
    for (var st = 0; st < 3; st++) {
      var step = new THREE.Mesh(new THREE.BoxGeometry(1.45 + st * 0.25, 0.14, 0.38), rockMat);
      step.position.set(0, 0.07 + (2 - st) * 0.11, 0.62 + st * 0.3);
      step.receiveShadow = true;
      g.add(step);
    }

    // Small golden meditating Buddha inside
    var lotusBase = safeLotus(0.55, 0xffe49c, 0xffc844);
    lotusBase.position.set(0, 0.48, 0.28);
    g.add(lotusBase);

    var bBody = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.62, 10), goldMat);
    bBody.position.set(0, 0.85, 0.28);
    g.add(bBody);
    var bHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), goldMat);
    bHead.position.set(0, 1.24, 0.28);
    g.add(bHead);
    var halo = safeGlow(0xffd35c, 1.45, 0.62);
    halo.position.set(0, 1.12, 0.24);
    g.add(halo);

    var s = scale || 1.0;
    g.scale.set(s, s, s);
    return g;
  }

  function buildPrayerFlags(pStart, pEnd, count, sag) {
    var g = new THREE.Group();
    var mid = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
    mid.y -= (sag || 0.75);
    var curve = new THREE.QuadraticBezierCurve3(pStart, mid, pEnd);
    var cord = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 18, 0.025, 5, false),
      new THREE.MeshBasicMaterial({ color: 0x3b2f24 })
 );
    g.add(cord);

    var colors = [0x2563eb, 0xf8fafc, 0xdc2626, 0x16a34a, 0xeab308];
    var flags = [];
    var flagGeo = new THREE.ConeGeometry(0.18, 0.36, 3);
    flagGeo.scale(1, 1, 0.12);
    flagGeo.rotateX(Math.PI);
    for (var i = 1; i < count; i++) {
      var t = i / count;
      var pt = curve.getPoint(t);
      var fMat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.12,
        side: THREE.DoubleSide,
        roughness: 0.8
      });
      var flag = new THREE.Mesh(flagGeo, fMat);
      flag.position.set(pt.x, pt.y - 0.19, pt.z);
      flag.rotation.y = Math.atan2(pEnd.x - pStart.x, pEnd.z - pStart.z) + Math.PI / 2;
      flag.userData = { baseRotX: flag.rotation.x, phase: i * 0.48 };
      g.add(flag);
      flags.push(flag);
    }
    return { group: g, flags: flags };
  }

  function buildBanner(height, flagColor, trimColor) {
    var g = new THREE.Group();
    var poleMat = new THREE.MeshStandardMaterial({ color: 0x3a241e, metalness: 0.55, roughness: 0.4 });
    var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, height, 7), poleMat);
    pole.position.y = height / 2;
    g.add(pole);
    var finial = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.35, 6),
      new THREE.MeshStandardMaterial({ color: trimColor || 0xf0be4f, metalness: 0.8, roughness: 0.25 })
 );
    finial.position.y = height + 0.18;
    g.add(finial);
    var clothGeo = new THREE.PlaneGeometry(0.95, 1.85, 4, 6);
    clothGeo.translate(0.5, -0.92, 0);
    var clothMat = new THREE.MeshStandardMaterial({
      color: flagColor || 0xaa1d1d,
      emissive: flagColor || 0x660b0b,
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide,
      roughness: 0.72
    });
    var cloth = new THREE.Mesh(clothGeo, clothMat);
    cloth.position.y = height - 0.18;
    g.add(cloth);
    return { group: g, cloth: cloth };
  }

  function buildParticleField(count, placeFn, color, size, opacity, additive) {
    var positions = new Float32Array(count * 3);
    var speeds = new Float32Array(count);
    for (var i = 0; i < count; i++) {
      var p = placeFn(i);
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
      speeds[i] = p.speed != null ? p.speed : 1.0;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var mat = new THREE.PointsMaterial({
      color: color,
      size: size || 0.18,
      transparent: true,
      opacity: opacity != null ? opacity : 0.85,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    var pts = new THREE.Points(geo, mat);
    return { points: pts, positions: positions, speeds: speeds, count: count };
  }

  // ===========================================================================
  // 1. ĐỊA NGỤC ('dia-nguc') — Split Glacial Ice Hell vs Molten Volcanic Hell
  // ===========================================================================
  ns.RealmBuilders['dia-nguc'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;
    var addTag = ctx.addTag;
    var waterBump = ctx.waterBump;

    // Dramatic Split Lighting: cold blue left, molten orange right, golden overhead
    var coldLight = new THREE.DirectionalLight(0x66b8ff, 1.35);
    coldLight.position.set(-16, 12, 8);
    scene.add(coldLight);

    var hotLight = new THREE.DirectionalLight(0xff5e1a, 1.55);
    hotLight.position.set(16, 10, 6);
    scene.add(hotLight);

    var goldSpot = new THREE.PointLight(0xffd766, 2.2, 34, 1.4);
    goldSpot.position.set(0, 13.5, -1);
    scene.add(goldSpot);

    var lavaGlowPt = new THREE.PointLight(0xff4400, 1.6, 22, 1.5);
    lavaGlowPt.position.set(11, 2.2, -5);
    scene.add(lavaGlowPt);

    var iceGlowPt = new THREE.PointLight(0x38bdf8, 1.25, 22, 1.5);
    iceGlowPt.position.set(-11, 2.5, -5);
    scene.add(iceGlowPt);

    // Chasm Floor Base (dark obsidian-slate splitting into blue-left / ash-right)
    var floorTex = makeCanvasTexture(256, 256, function (c, w, h) {
      var grad = c.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0.0, '#10263d');
      grad.addColorStop(0.42, '#173552');
      grad.addColorStop(0.5, '#1f232c');
      grad.addColorStop(0.58, '#2b1917');
      grad.addColorStop(1.0, '#1c1010');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }, 1, 1);
    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 48, 32, 24),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.82, metalness: 0.14 })
 );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.35;
    floor.receiveShadow = true;
    env.add(floor);

    // -------------------------------------------------------------------------
    // LEFT: BÁT HÀN BĂNG NGỤC (Icy Sapphire Glacial Cliffs, x < -4)
    // -------------------------------------------------------------------------
    var iceGroup = new THREE.Group();
    env.add(iceGroup);

    var iceShelfMat = new THREE.MeshStandardMaterial({
      color: 0x6ec2f5,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.2
    });
    var iceLedges = [
      { x: -11.0, y: 0, z: -6.0, w: 9.5, h: 2.8, d: 8.0 },
      { x: -15.5, y: 0, z: -12.0, w: 10.5, h: 6.0, d: 9.0 },
      { x: -7.5, y: 0, z: -9.5, w: 5.5, h: 1.6, d: 5.5 },
      { x: -9.5, y: 0, z: 1.2, w: 6.2, h: 1.1, d: 4.5 },
      { x: -14.8, y: 0, z: 0.5, w: 6.0, h: 3.1, d: 5.5 }
    ];
    for (var il = 0; il < iceLedges.length; il++) {
      var ld = iceLedges[il];
      var m = buildSteppedMesa(ld.w, ld.h, ld.d, 0x2c6fa8, 0xc8eeff, 100 + il * 13);
      m.position.set(ld.x, ld.y, ld.z);
      iceGroup.add(m);
    }

    // Icy 3-tier Frozen Pagoda on upper ice shelf (x: -11, y: 2.8, z: -6)
    var icePagoda = safePagoda({
      tiers: 3,
      wallColor: 0xe6f6ff,
      baseColor: 0xd0eeff,
      roofColor: 0x3b8ed0,
      trimColor: 0xa5f3fc,
      scale: 1.05
    });
    icePagoda.position.set(-11.0, 2.75, -6.0);
    iceGroup.add(icePagoda);
    safeTag(addTag, icePagoda, 'Bát Hàn Băng Ngục', 6.2, '#60cfff');

    // Stone steps leading up the ice shelf toward the pagoda
    for (var st = 0; st < 7; st++) {
      var step = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.34, 0.72), iceShelfMat);
      step.position.set(-7.6 - st * 0.42, 0.17 + st * 0.36, -2.5 - st * 0.35);
      step.rotation.y = 0.55;
      step.receiveShadow = true;
      iceGroup.add(step);
    }

    // Jagged translucent ice spires
    var spireSpecs = [
      [-14.5, 0, -2.2, 1.3, 6.2, 1.2],
      [-17.2, 0, -7.8, 1.8, 9.5, 1.6],
      [-6.5, 0, -13.5, 2.1, 10.2, 1.9],
      [-12.5, 2.6, -9.8, 1.2, 5.4, 1.1],
      [-8.8, 0, 4.2, 0.9, 3.2, 0.85],
      [-13.0, 3.0, 2.2, 1.05, 4.8, 0.95]
    ];
    for (var sp = 0; sp < spireSpecs.length; sp++) {
      var ss = spireSpecs[sp];
      var spire = buildRockSpire(ss[3], ss[4], ss[5], 0x99e6ff, 0x0ea5e9, 0.32, 300 + sp * 7, 0.78);
      spire.position.set(ss[0], ss[1] + ss[4] / 2, ss[2]);
      iceGroup.add(spire);
    }

    // Frozen Waterfall pouring into the abyss
    var iceFall = buildWaterfall({
      width: 2.8,
      height: 7.4,
      color: 0xa5f3fc,
      foamColor: 0xe0f7ff,
      opacity: 0.76,
      mistOpacity: 0.38,
      additive: true
    });
    iceFall.group.position.set(-14.2, -0.2, -8.2);
    iceFall.group.rotation.y = 0.42;
    iceGroup.add(iceFall.group);

    // Icy Arch Bridge
    var iceBridge = safeBridge({
      length: 5.8,
      width: 1.5,
      archHeight: 1.15,
      color: 0x7dd3fc,
      trimColor: 0xe0f2fe
    });
    iceBridge.position.set(-6.4, 0.35, -3.2);
    iceBridge.rotation.y = 0.38;
    iceGroup.add(iceBridge);

    // Falling snow particles on left ice side
    var snow = buildParticleField(180, function () {
      return {
        x: -22 + Math.random() * 19,
        y: Math.random() * 16,
        z: -16 + Math.random() * 24,
        speed: 0.8 + Math.random() * 1.4
      };
    }, 0xe0f7ff, 0.16, 0.85, false);
    env.add(snow.points);

    // -------------------------------------------------------------------------
    // RIGHT: BÁT NHIỆT ĐỊA NGỤC (Volcanic Basalt & Molten Lava, x > 4)
    // -------------------------------------------------------------------------
    var lavaGroup = new THREE.Group();
    env.add(lavaGroup);

    var basaltMat = new THREE.MeshStandardMaterial({ color: 0x262121, roughness: 0.9, metalness: 0.16 });
    var ironMat = new THREE.MeshStandardMaterial({ color: 0x1e1d22, roughness: 0.52, metalness: 0.72 });

    // Two erupting volcanic peaks back-right
    var vol1 = buildRockSpire(5.8, 12.2, 5.4, 0x221c1c, 0x551200, 0.25, 501, 1.0);
    vol1.position.set(13.0, 5.6, -16.0);
    lavaGroup.add(vol1);
    var crater1 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 0.9, 0.5, 12),
      new THREE.MeshBasicMaterial({ color: 0xff5500 })
 );
    crater1.position.set(13.0, 11.4, -16.0);
    lavaGroup.add(crater1);
    var cGlow1 = safeGlow(0xff6600, 6.2, 0.78);
    cGlow1.position.set(13.0, 11.9, -16.0);
    lavaGroup.add(cGlow1);

    var vol2 = buildRockSpire(5.2, 10.6, 4.9, 0x241919, 0x661500, 0.28, 521, 1.0);
    vol2.position.set(20.0, 4.8, -11.0);
    lavaGroup.add(vol2);
    var crater2 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 0.75, 0.45, 12),
      new THREE.MeshBasicMaterial({ color: 0xff6600 })
 );
    crater2.position.set(20.0, 9.8, -11.0);
    lavaGroup.add(crater2);
    var cGlow2 = safeGlow(0xff4400, 5.4, 0.72);
    cGlow2.position.set(20.0, 10.3, -11.0);
    lavaGroup.add(cGlow2);

    // Volcanic stepped basalt cliffs
    var lavaLedges = [
      { x: 11.5, y: 0, z: -4.0, w: 9.2, h: 1.9, d: 7.4 },
      { x: 15.8, y: 0, z: -8.5, w: 8.5, h: 3.6, d: 7.2 },
      { x: 9.2, y: 0, z: 2.2, w: 5.5, h: 1.0, d: 4.5 },
      { x: 14.5, y: 0, z: 1.8, w: 5.8, h: 2.3, d: 4.8 }
    ];
    for (var ll = 0; ll < lavaLedges.length; ll++) {
      var lld = lavaLedges[ll];
      var lm = buildSteppedMesa(lld.w, lld.h, lld.d, 0x261d1c, 0x3b2620, 600 + ll * 17);
      lm.position.set(lld.x, lld.y, lld.z);
      lavaGroup.add(lm);
    }

    // Winding glowing lava river (TubeGeometry) cascading into blazing waterfall
    var lavaRiver = buildRiverTube([
      new THREE.Vector3(13.0, 10.8, -14.8),
      new THREE.Vector3(12.2, 4.2, -10.5),
      new THREE.Vector3(9.4, 0.35, -7.2),
      new THREE.Vector3(6.8, -0.15, -3.5),
      new THREE.Vector3(8.5, -0.18, 1.5),
      new THREE.Vector3(7.2, -0.22, 7.8)
    ], 0.95, 0.25, 0xff5a00, 0xff3b00, 1.25, 0.98, waterBump);
    lavaGroup.add(lavaRiver.mesh);

    var lavaFall = buildWaterfall({
      width: 2.4,
      height: 6.2,
      color: 0xff5500,
      foamColor: 0xffaa00,
      opacity: 0.9,
      mistOpacity: 0.42,
      additive: true
    });
    lavaFall.group.position.set(13.8, 0.0, -7.6);
    lavaFall.group.rotation.y = -0.5;
    lavaGroup.add(lavaFall.group);

    // Black-iron Hell Fortress wall with crenellated battlements, arched iron gate & twin watchtowers
    var fortress = new THREE.Group();
    fortress.position.set(11.5, 1.85, -4.0);
    fortress.rotation.y = -0.45;
    var fWallL = buildCrenellatedWall(3.2, 2.8, 0.75, ironMat, 4);
    fWallL.position.set(-2.5, 0, 0);
    fortress.add(fWallL);
    var fWallR = buildCrenellatedWall(3.2, 2.8, 0.75, ironMat, 4);
    fWallR.position.set(2.5, 0, 0);
    fortress.add(fWallR);
    // Arched iron gate
    var gateFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, 0.9), basaltMat);
    gateFrame.position.set(0, 1.6, 0);
    fortress.add(gateFrame);
    var gateGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 2.15),
      new THREE.MeshBasicMaterial({ color: 0xff3300, side: THREE.DoubleSide })
 );
    gateGlow.position.set(0, 1.1, 0.48);
    fortress.add(gateGlow);
    var gateArch = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 6, 12, Math.PI), ironMat);
    gateArch.position.set(0, 1.9, 0.46);
    fortress.add(gateArch);
    // Twin watchtowers
    var wtL = buildWatchtower(0.92, 4.6, ironMat, basaltMat, 0xff4500);
    wtL.position.set(-4.1, 0, 0);
    fortress.add(wtL);
    var wtR = buildWatchtower(0.92, 4.6, ironMat, basaltMat, 0xff4500);
    wtR.position.set(4.1, 0, 0);
    fortress.add(wtR);
    lavaGroup.add(fortress);
    safeTag(addTag, fortress, 'Bát Nhiệt Địa Ngục', 6.1, '#ff7849');

    // Dark iron arch bridge spanning lava river
    var ironBridge = safeBridge({
      length: 5.6,
      width: 1.5,
      archHeight: 1.15,
      color: 0x26242b,
      trimColor: 0x6b281c
    });
    ironBridge.position.set(6.8, 0.35, -2.8);
    ironBridge.rotation.y = -0.35;
    lavaGroup.add(ironBridge);

    // Rising embers & smoke plumes on volcanic side
    var embers = buildParticleField(160, function () {
      return {
        x: 4 + Math.random() * 19,
        y: Math.random() * 14,
        z: -18 + Math.random() * 24,
        speed: 1.1 + Math.random() * 2.0
      };
    }, 0xff9a2e, 0.2, 0.92, true);
    env.add(embers.points);

    // -------------------------------------------------------------------------
    // CENTER SANCTUARY (x = -3..3): Golden Sky-Lotus, Light Shaft & Lotus River
    // -------------------------------------------------------------------------
    var skyLotusGroup = new THREE.Group();
    skyLotusGroup.position.set(0, 13.8, -0.5);
    var skyLotus = safeLotus(3.8, 0xffe07a, 0xfff5c0);
    skyLotus.rotation.x = Math.PI;
    skyLotusGroup.add(skyLotus);
    var skyHalo = safeGlow(0xffd75e, 11.5, 0.85);
    skyHalo.position.y = 0.2;
    skyLotusGroup.add(skyHalo);
    // Golden cloud swirls framing the sky lotus
    var cloudMat = new THREE.MeshBasicMaterial({
      color: 0xffde8a,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });
    for (var cl = 0; cl < 8; cl++) {
      var cAng = (cl / 8) * Math.PI * 2;
      var cloud = new THREE.Mesh(new THREE.SphereGeometry(1.15 + (cl % 2) * 0.4, 10, 8), cloudMat);
      cloud.scale.set(1.6, 0.48, 0.9);
      cloud.position.set(Math.cos(cAng) * 4.4, -0.1 + Math.sin(cl) * 0.3, Math.sin(cAng) * 3.2);
      skyLotusGroup.add(cloud);
    }
    env.add(skyLotusGroup);

    // Volumetric golden light shaft pouring straight down onto Bồ Tát Địa Tạng
    var lightShaft = buildLightShaft(14.0, 2.5, 4.9, 0xffd566, 0.26);
    lightShaft.position.set(0, 13.6, -0.5);
    env.add(lightShaft);

    // S-curved Golden Light River winding across the chasm floor
    var goldRiver = buildRiverTube([
      new THREE.Vector3(-1.4, -0.16, -18.0),
      new THREE.Vector3(1.6, -0.16, -11.0),
      new THREE.Vector3(-1.5, -0.16, -4.5),
      new THREE.Vector3(0.0, -0.14, 0.2),
      new THREE.Vector3(1.8, -0.16, 4.8),
      new THREE.Vector3(-0.9, -0.18, 10.5)
    ], 1.55, 0.14, 0xffdf7a, 0xffb703, 0.95, 0.92, waterBump);
    env.add(goldRiver.mesh);

    // 8 floating glowing golden lotuses rising gently along the golden river
    var floatingLotuses = [];
    var lotusPts = [
      [-1.0, 0.15, -13.5], [1.1, 0.18, -9.2], [-1.3, 0.16, -5.8], [1.2, 0.2, -3.4],
      [-1.6, 0.18, 2.8], [1.6, 0.16, 3.6], [1.1, 0.14, 6.2], [-0.5, 0.15, 8.8]
    ];
    for (var fi = 0; fi < lotusPts.length; fi++) {
      var lp = lotusPts[fi];
      var lot = safeLotus(0.62 + (fi % 3) * 0.12, 0xffe49c, 0xfff5c0);
      lot.position.set(lp[0], lp[1], lp[2]);
      lot.userData = { baseY: lp[1], phase: fi * 0.85, boost: 0 };
      env.add(lot);
      floatingLotuses.push(lot);
    }

    // -------------------------------------------------------------------------
    // Rich 3D Character Cast (10 figures)
    // -------------------------------------------------------------------------
    var guard1 = safeFigure('buildHellGuard', undefined, 0x3b2a2a, 1.08, true);
    guard1.position.set(-6.4, 1.5, -3.2);
    guard1.rotation.y = 0.85;
    env.add(guard1);
    safeTag(addTag, guard1, 'Ngục Tốt', 2.4, '#ff8b66');

    var guard2 = safeFigure('buildHellGuard', undefined, 0x3b2a2a, 1.08, true);
    guard2.position.set(6.8, 1.5, -2.8);
    guard2.rotation.y = -0.85;
    env.add(guard2);

    // 4 frost-blue suffering beings on icy ledges & bridge
    var iceBeings = [
      [-8.5, 1.05, 1.2, 1.1],
      [-5.2, 0.95, -2.7, 1.05],
      [-9.8, 2.75, -4.0, 0.9],
      [-7.6, 1.6, -8.8, 0.6]
    ];
    for (var ib = 0; ib < iceBeings.length; ib++) {
      var ibp = iceBeings[ib];
      var bf = safeFigure('buildSufferingBeing', true, 0x8ed6ff, 0.88, false);
      bf.position.set(ibp[0], ibp[1], ibp[2]);
      bf.rotation.y = ibp[3];
      env.add(bf);
    }

    // 4 ember-ash suffering beings on volcanic cliffs reaching toward golden river
    var ashBeings = [
      [8.6, 1.0, 2.0, -1.1],
      [5.4, 0.85, -2.2, -1.05],
      [10.2, 1.85, -2.1, -0.95],
      [13.4, 2.25, 1.8, -1.2]
    ];
    for (var ab = 0; ab < ashBeings.length; ab++) {
      var abp = ashBeings[ab];
      var ba = safeFigure('buildSufferingBeing', false, 0x995843, 0.88, false);
      ba.position.set(abp[0], abp[1], abp[2]);
      ba.rotation.y = abp[3];
      env.add(ba);
    }

    // Action burst state (intensifies golden light shaft & transforms embers)
    var actionBoost = 0;

    animItems.push(function (dt, el) {
      if (actionBoost > 0) {
        actionBoost = Math.max(0, actionBoost - dt * 0.35);
      }

      // Scroll rivers & waterfalls
      goldRiver.tex.offset.x -= dt * 0.14;
      lavaRiver.tex.offset.x -= dt * 0.22;
      iceFall.tex.offset.y += dt * 0.35;
      lavaFall.tex.offset.y += dt * 0.72;

      // Sky lotus & light shaft pulse
      skyLotus.rotation.y = el * 0.18;
      var shaftScale = 1 + actionBoost * 0.42 + Math.sin(el * 1.4) * 0.04;
      lightShaft.scale.set(shaftScale, 1, shaftScale);
      goldSpot.intensity = 2.2 + actionBoost * 2.8 + Math.sin(el * 1.8) * 0.25;
      skyHalo.material.opacity = 0.82 + actionBoost * 0.18;

      // Transform ember tint briefly toward gold during action
      if (actionBoost > 0.05) {
        embers.points.material.color.setHex(0xffe066);
      } else {
        embers.points.material.color.setHex(0xff9a2e);
      }

      // Floating golden lotuses rise gently
      for (var i = 0; i < floatingLotuses.length; i++) {
        var lot = floatingLotuses[i];
        lot.position.y = lot.userData.baseY + Math.sin(el * 1.5 + lot.userData.phase) * 0.16 + actionBoost * 0.9;
        lot.rotation.y = el * 0.25 + lot.userData.phase;
      }

      // Falling snow
      var sp = snow.positions;
      for (var s = 0; s < snow.count; s++) {
        var si = s * 3;
        sp[si + 1] -= snow.speeds[s] * dt;
        sp[si] += Math.sin(el * 0.8 + s) * dt * 0.35;
        if (sp[si + 1] < -0.5) { sp[si + 1] = 15.5; }
      }
      snow.points.geometry.attributes.position.needsUpdate = true;

      // Rising embers
      var ep = embers.positions;
      for (var e = 0; e < embers.count; e++) {
        var ei = e * 3;
        ep[ei + 1] += (embers.speeds[e] + actionBoost * 2.2) * dt;
        ep[ei] += Math.cos(el * 1.2 + e) * dt * 0.28;
        if (ep[ei + 1] > 14.5) { ep[ei + 1] = 0.1; }
      }
      embers.points.geometry.attributes.position.needsUpdate = true;

      // Mist puffs
      for (var m = 0; m < iceFall.mistPuffs.length; m++) {
        var mp = iceFall.mistPuffs[m];
        mp.position.y = mp.userData.baseY + Math.sin(el * 1.3 + mp.userData.phase) * 0.18;
      }
      for (var mf = 0; mf < lavaFall.mistPuffs.length; mf++) {
        var mfp = lavaFall.mistPuffs[mf];
        mfp.position.y = mfp.userData.baseY + Math.sin(el * 1.9 + mfp.userData.phase) * 0.22;
      }
    });

    return {
      onAction: function () {
        actionBoost = 1.0;
      }
    };
  };

  // ===========================================================================
  // 2. NGẠ QUỶ ('nga-quy') — Red-Ochre Canyons, Gnarled Dead Trees & Cam Lồ Oasis
  // ===========================================================================
  ns.RealmBuilders['nga-quy'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;
    var addTag = ctx.addTag;
    var waterBump = ctx.waterBump;

    // Warm dusty canyon light + glowing turquoise oasis uplight
    var sunLight = new THREE.DirectionalLight(0xffcf99, 1.35);
    sunLight.position.set(10, 15, 8);
    scene.add(sunLight);

    var rimLight = new THREE.DirectionalLight(0xc2673d, 0.75);
    rimLight.position.set(-14, 7, -10);
    scene.add(rimLight);

    var oasisLight = new THREE.PointLight(0x2dd4bf, 2.0, 22, 1.4);
    oasisLight.position.set(0, 1.8, 0.2);
    scene.add(oasisLight);

    // Cracked red-ochre desert floor
    var desertTex = makeCanvasTexture(256, 256, function (c, w, h) {
      c.fillStyle = '#9c5233';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(58,24,14,0.55)';
      c.lineWidth = 3;
      for (var i = 0; i < 24; i++) {
        c.beginPath();
        var sx = (i * 47) % w;
        var sy = (i * 83) % h;
        c.moveTo(sx, sy);
        c.lineTo(sx + ((i % 3) - 1) * 42, sy + 36);
        c.lineTo(sx + ((i % 2) ? 28 : -32), sy + 64);
        c.stroke();
      }
    }, 4, 4);

    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 52, 24, 24),
      new THREE.MeshStandardMaterial({ map: desertTex, roughness: 0.94, metalness: 0.02 })
 );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.22;
    floor.receiveShadow = true;
    env.add(floor);

    // Multi-tiered stepped red-ochre canyon mesas on Left (x: -10..-20) & Right (x: 10..20)
    var leftMesas = [
      { x: -11.5, z: -2.0, w: 7.4, h: 2.5, d: 6.8 },
      { x: -14.8, z: -8.5, w: 9.2, h: 5.2, d: 8.5 },
      { x: -18.2, z: -1.5, w: 7.8, h: 5.2, d: 7.5 },
      { x: -10.8, z: -11.5, w: 7.6, h: 2.5, d: 7.0 },
      { x: -13.0, z: 4.5, w: 6.8, h: 2.5, d: 5.5 }
    ];
    var rightMesas = [
      { x: 11.5, z: -2.5, w: 7.6, h: 2.5, d: 6.6 },
      { x: 15.0, z: -9.0, w: 9.5, h: 5.2, d: 8.8 },
      { x: 18.4, z: -1.0, w: 7.5, h: 5.2, d: 7.2 },
      { x: 11.0, z: -12.0, w: 7.5, h: 2.5, d: 6.8 },
      { x: 13.2, z: 4.2, w: 6.6, h: 2.5, d: 5.4 }
    ];
    var allMesas = leftMesas.concat(rightMesas);
    for (var mi = 0; mi < allMesas.length; mi++) {
      var md = allMesas[mi];
      var mesa = buildSteppedMesa(md.w, md.h, md.d, 0x8f3f25, 0xb8623d, 200 + mi * 19);
      mesa.position.set(md.x, -0.2, md.z);
      env.add(mesa);
    }

    // Cracked ochre stone slabs around the valley floor
    var slabMat = new THREE.MeshStandardMaterial({ color: 0xa65a38, roughness: 0.9, metalness: 0.03 });
    for (var sl = 0; sl < 10; sl++) {
      var ang = (sl / 10) * Math.PI * 2 + 0.2;
      var rad = 5.4 + (sl % 3) * 0.95;
      if (Math.sin(ang) > 0.72) { continue; } // keep +Z camera lane clear
      var slab = new THREE.Mesh(new THREE.BoxGeometry(1.4 + (sl % 2) * 0.6, 0.22, 1.1 + (sl % 3) * 0.3), slabMat);
      slab.position.set(Math.cos(ang) * rad, -0.08, Math.sin(ang) * rad);
      slab.rotation.y = ang + 0.4;
      slab.receiveShadow = true;
      env.add(slab);
    }

    // Gnarled Twisted Dead Trees perched on foreground left & right ledges
    var treeL = buildGnarledDeadTree(1.25, 33);
    treeL.position.set(-10.8, 2.25, 2.8);
    treeL.rotation.y = 0.75;
    env.add(treeL);

    var treeR = buildGnarledDeadTree(1.18, 57);
    treeR.position.set(10.9, 2.25, 2.4);
    treeR.rotation.y = -1.1;
    env.add(treeR);

    var treeBackL = buildGnarledDeadTree(1.05, 81);
    treeBackL.position.set(-13.8, 4.95, -7.8);
    env.add(treeBackL);

    // Winding S-curved turquoise-emerald Cam Lồ stream into central oasis pool
    var stream = buildRiverTube([
      new THREE.Vector3(-2.5, -0.14, -19.5),
      new THREE.Vector3(2.8, -0.14, -13.5),
      new THREE.Vector3(-2.2, -0.14, -7.8),
      new THREE.Vector3(0.0, -0.12, -1.2),
      new THREE.Vector3(0.8, -0.14, 4.2)
    ], 1.25, 0.14, 0x2dd4bf, 0x0d9488, 0.78, 0.92, waterBump);
    env.add(stream.mesh);

    // Glowing central turquoise oasis pool (r = 4.6)
    var oasisMat = new THREE.MeshStandardMaterial({
      color: 0x34e8d2,
      emissive: 0x0f766e,
      emissiveIntensity: 0.72,
      roughness: 0.12,
      metalness: 0.25,
      bumpMap: waterBump || null,
      bumpScale: waterBump ? 0.06 : 0,
      transparent: true,
      opacity: 0.92
    });
    var oasisPool = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.75, 0.16, 36), oasisMat);
    oasisPool.position.set(0, -0.1, 0);
    env.add(oasisPool);

    var oasisRing = new THREE.Mesh(
      new THREE.RingGeometry(4.45, 5.15, 36),
      new THREE.MeshBasicMaterial({ color: 0x7ef9e8, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
 );
    oasisRing.rotation.x = -Math.PI / 2;
    oasisRing.position.y = 0.02;
    env.add(oasisRing);
    safeTag(addTag, oasisPool, 'Hồ Cam Lồ', 1.4, '#5eead4');

    // 10 glowing white-jade & turquoise lotuses + lily pads
    var oasisLotuses = [];
    var padMat = new THREE.MeshStandardMaterial({ color: 0x1a7f6c, roughness: 0.65 });
    for (var li = 0; li < 10; li++) {
      var lAng = (li / 10) * Math.PI * 2 + 0.15;
      var lRad = 2.4 + (li % 3) * 0.72;
      var lx = Math.cos(lAng) * lRad;
      var lz = Math.sin(lAng) * lRad;
      var pad = new THREE.Mesh(new THREE.CircleGeometry(0.45 + (li % 2) * 0.12, 12), padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(lx, 0.01, lz);
      env.add(pad);

      var lColor = li % 2 === 0 ? 0xe0fff9 : 0x5eead4;
      var lot = safeLotus(0.48 + (li % 3) * 0.08, lColor, 0xffffff);
      lot.position.set(lx, 0.04, lz);
      lot.userData = { baseY: 0.04, phase: li * 0.65 };
      env.add(lot);
      oasisLotuses.push(lot);
    }

    // Extra stream lotuses revealed/bloomed onAction
    var extraLotuses = [];
    var streamPts = [
      [-1.8, -14.2], [2.1, -11.4], [-1.5, -8.5], [1.4, -6.2], [-0.9, -4.8], [0.9, 5.2]
    ];
    for (var ex = 0; ex < streamPts.length; ex++) {
      var elot = safeLotus(0.55, 0x99f6e4, 0xffffff);
      elot.position.set(streamPts[ex][0], 0.02, streamPts[ex][1]);
      elot.scale.set(0.01, 0.01, 0.01);
      env.add(elot);
      extraLotuses.push(elot);
    }

    // Animated rising luminous Cam Lồ mist ribbons spiraling upward
    var mistRibbons = [];
    for (var mr = 0; mr < 4; mr++) {
      var rPts = [];
      for (var k = 0; k < 14; k++) {
        var kt = k / 13;
        var ka = kt * Math.PI * 2.2 + mr * (Math.PI / 2);
        var kr = 1.6 + kt * 1.4;
        rPts.push(new THREE.Vector3(Math.cos(ka) * kr, kt * 6.5, Math.sin(ka) * kr));
      }
      var ribbon = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 24, 0.08, 6, false),
        new THREE.MeshBasicMaterial({
          color: 0x99f6e4,
          transparent: true,
          opacity: 0.34,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
 );
      env.add(ribbon);
      mistRibbons.push(ribbon);
    }

    // Low drifting dry-mist particles
    var dryMist = buildParticleField(120, function () {
      return {
        x: -22 + Math.random() * 44,
        y: 0.1 + Math.random() * 1.6,
        z: -16 + Math.random() * 24,
        speed: 0.4 + Math.random() * 0.6
      };
    }, 0xe6b89c, 0.35, 0.28, false);
    env.add(dryMist.points);

    // -------------------------------------------------------------------------
    // Rich 3D Character Cast (12 Preta)
    // -------------------------------------------------------------------------
    // 6 Preta encircling the central Cam Lồ oasis on the valley floor
    var floorPretas = [
      [-4.9, -0.1, 1.8], [4.9, -0.1, 1.8],
      [-5.6, -0.1, -1.6], [5.6, -0.1, -1.6],
      [-3.9, -0.1, -4.4], [3.9, -0.1, -4.4]
    ];
    for (var fp = 0; fp < floorPretas.length; fp++) {
      var pf = safeFigure('buildPretaFigure', undefined, 0x6e5546, 0.92, false);
      pf.position.set(floorPretas[fp][0], floorPretas[fp][1], floorPretas[fp][2]);
      pf.lookAt(0, 1.1, 0);
      env.add(pf);
      if (fp === 0) {
        safeTag(addTag, pf, 'Ngạ Quỷ', 2.35, '#e89d6d');
      }
    }

    // 6 Preta standing on upper Left & Right canyon cliff ledges gazing down
    var ledgePretas = [
      [-10.4, 2.35, -1.2], [-10.0, 2.35, -10.8], [-13.6, 5.05, -7.2],
      [10.4, 2.35, -1.6], [10.2, 2.35, -11.2], [13.8, 5.05, -7.8]
    ];
    for (var lp = 0; lp < ledgePretas.length; lp++) {
      var lpf = safeFigure('buildPretaFigure', undefined, 0x6b4f3e, 0.88, false);
      lpf.position.set(ledgePretas[lp][0], ledgePretas[lp][1], ledgePretas[lp][2]);
      lpf.lookAt(0, 0.5, 0);
      env.add(lpf);
    }

    var bloomProgress = 0;
    var bloomActive = false;

    animItems.push(function (dt, el) {
      stream.tex.offset.x -= dt * 0.16;

      if (bloomActive) {
        bloomProgress = Math.min(1, bloomProgress + dt * 0.9);
      } else if (bloomProgress > 0) {
        bloomProgress = Math.max(0, bloomProgress - dt * 0.25);
      }

      // Expand oasis pool & bloom extra lotuses on action
      var poolScale = 1 + bloomProgress * 0.26;
      oasisPool.scale.set(poolScale, 1, poolScale);
      oasisRing.scale.set(poolScale + Math.sin(el * 1.6) * 0.03, poolScale + Math.sin(el * 1.6) * 0.03, 1);
      oasisLight.intensity = 2.0 + bloomProgress * 1.9 + Math.sin(el * 1.5) * 0.2;

      for (var i = 0; i < oasisLotuses.length; i++) {
        var ol = oasisLotuses[i];
        ol.position.y = ol.userData.baseY + Math.sin(el * 1.4 + ol.userData.phase) * 0.06;
        ol.rotation.y = el * 0.12 + ol.userData.phase;
      }
      for (var j = 0; j < extraLotuses.length; j++) {
        var sc = Math.max(0.01, bloomProgress * 0.72);
        extraLotuses[j].scale.set(sc, sc, sc);
        extraLotuses[j].rotation.y = el * 0.25 + j;
      }

      // Spiral Cam Lồ mist ribbons upward
      for (var r = 0; r < mistRibbons.length; r++) {
        mistRibbons[r].rotation.y = el * (0.28 + r * 0.04) + r * 1.5;
        mistRibbons[r].position.y = Math.sin(el * 0.8 + r) * 0.35;
      }

      // Drift dry mist
      var dp = dryMist.positions;
      for (var d = 0; d < dryMist.count; d++) {
        var di = d * 3;
        dp[di] += dryMist.speeds[d] * dt * 0.65;
        if (dp[di] > 22) { dp[di] = -22; }
      }
      dryMist.points.geometry.attributes.position.needsUpdate = true;
    });

    return {
      onAction: function () {
        bloomActive = !bloomActive;
        if (bloomActive) { bloomProgress = 0.35; }
      }
    };
  };

  // ===========================================================================
  // 3. SÚC SINH ('suc-sinh') — Banyan Tree, Stupa Grotto, Cliff Monastery & Wildlife
  // ===========================================================================
  ns.RealmBuilders['suc-sinh'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;
    var addTag = ctx.addTag;
    var waterBump = ctx.waterBump;

    // Warm sunlit jungle illumination
    var sunLight = new THREE.DirectionalLight(0xfff1c9, 1.45);
    sunLight.position.set(12, 18, 10);
    scene.add(sunLight);

    var fillLight = new THREE.DirectionalLight(0x6dd6b0, 0.75);
    fillLight.position.set(-14, 10, -4);
    scene.add(fillLight);

    // Lush mossy jungle floor
    var grassTex = makeCanvasTexture(256, 256, function (c, w, h) {
      c.fillStyle = '#2d5c34';
      c.fillRect(0, 0, w, h);
      for (var i = 0; i < 60; i++) {
        c.fillStyle = i % 2 === 0 ? 'rgba(72,138,76,0.38)' : 'rgba(32,72,38,0.42)';
        c.beginPath();
        c.arc((i * 53) % w, (i * 97) % h, 10 + (i % 16), 0, Math.PI * 2);
        c.fill();
      }
    }, 5, 5);
    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 52, 24, 24),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92, metalness: 0.02 })
 );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.22;
    floor.receiveShadow = true;
    env.add(floor);

    // -------------------------------------------------------------------------
    // LEFT FOREGROUND (x: -9.5, z: 1.5): Colossal Ancient Banyan / Bodhi Tree
    // -------------------------------------------------------------------------
    var banyan = new THREE.Group();
    banyan.position.set(-9.5, -0.15, 1.5);
    var barkMat = new THREE.MeshStandardMaterial({ color: 0x543c2a, roughness: 0.92 });
    var leafMatA = new THREE.MeshStandardMaterial({ color: 0x2f7d3a, roughness: 0.78 });
    var leafMatB = new THREE.MeshStandardMaterial({ color: 0x45a049, roughness: 0.75 });
    var vineMat = new THREE.MeshStandardMaterial({ color: 0x3b6e32, roughness: 0.85 });

    // Thick central trunk
    var bTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.48, 5.8, 10), barkMat);
    bTrunk.position.y = 2.9;
    bTrunk.castShadow = true;
    banyan.add(bTrunk);

    // Buttress roots gripping the earth
    for (var br = 0; br < 7; br++) {
      var brAng = (br / 7) * Math.PI * 2;
      var rootCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(brAng) * 0.75, 2.2, Math.sin(brAng) * 0.75),
        new THREE.Vector3(Math.cos(brAng) * 1.9, 0.85, Math.sin(brAng) * 1.9),
        new THREE.Vector3(Math.cos(brAng) * 3.1, -0.05, Math.sin(brAng) * 3.1)
      ]);
      var rootMesh = new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 10, 0.24, 6, false), barkMat);
      rootMesh.castShadow = true;
      banyan.add(rootMesh);
    }

    // Sweeping overarching boughs & lush layered emerald foliage clusters
    var boughAngles = [0.1, 0.85, 1.75, 2.75, 3.8, 4.9, 5.7];
    for (var bg = 0; bg < boughAngles.length; bg++) {
      var ba = boughAngles[bg];
      var reach = bg === 0 || bg === 6 ? 5.6 : 4.1;
      var bCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 4.5, 0),
        new THREE.Vector3(Math.cos(ba) * reach * 0.55, 6.2 + (bg % 2) * 0.6, Math.sin(ba) * reach * 0.55),
        new THREE.Vector3(Math.cos(ba) * reach, 5.6 + (bg % 3) * 0.5, Math.sin(ba) * reach)
      ]);
      var bMesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 12, 0.26, 7, false), barkMat);
      bMesh.castShadow = true;
      banyan.add(bMesh);

      var tip = bCurve.getPoint(1);
      var folGeo = new THREE.DodecahedronGeometry(1.75 + (bg % 2) * 0.45, 1);
      folGeo.scale(1.35, 0.68, 1.25);
      var fol = new THREE.Mesh(folGeo, bg % 2 === 0 ? leafMatA : leafMatB);
      fol.position.set(tip.x, tip.y + 0.55, tip.z);
      fol.castShadow = true;
      banyan.add(fol);

      // Hanging aerial vine tubes
      var vineStart = bCurve.getPoint(0.75);
      var vineCurve = new THREE.CatmullRomCurve3([
        vineStart,
        new THREE.Vector3(vineStart.x + 0.15, vineStart.y * 0.5, vineStart.z - 0.1),
        new THREE.Vector3(vineStart.x, 0.2, vineStart.z)
      ]);
      var vine = new THREE.Mesh(new THREE.TubeGeometry(vineCurve, 8, 0.055, 5, false), vineMat);
      banyan.add(vine);
    }
    var crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 1), leafMatB);
    crown.scale.set(1.4, 0.72, 1.3);
    crown.position.set(0, 7.6, 0);
    banyan.add(crown);
    env.add(banyan);
    safeTag(addTag, banyan, 'Cổ Thụ Bồ Đề', 9.2, '#86efac');

    // Colorful Tibetan Prayer Flags strung from Banyan tree to a rock outcrop
    var flagRock = buildSteppedMesa(2.6, 2.2, 2.2, 0x5c6458, 0x4b7444, 311);
    flagRock.position.set(-4.2, -0.2, -0.8);
    env.add(flagRock);

    var prayerFlags = buildPrayerFlags(
      new THREE.Vector3(-8.3, 4.3, 1.0),
      new THREE.Vector3(-4.2, 2.1, -0.7),
      11,
      0.85
 );
    env.add(prayerFlags.group);

    // -------------------------------------------------------------------------
    // LEFT MIDGROUND (x: -6.8, z: -2.2): Mossy Stone Stupa & Rock-Cut Grotto
    // -------------------------------------------------------------------------
    var stupa = buildStoneStupa(0.95);
    stupa.position.set(-7.6, -0.15, -3.2);
    env.add(stupa);

    var grotto = buildRockGrotto(0.92);
    grotto.position.set(-4.6, -0.15, -3.8);
    grotto.rotation.y = 0.45;
    env.add(grotto);

    // -------------------------------------------------------------------------
    // CENTER-RIGHT: Winding Emerald-Turquoise Stepped River & Foamy Rapids
    // -------------------------------------------------------------------------
    var river = buildRiverTube([
      new THREE.Vector3(6.8, -0.08, -16.0),
      new THREE.Vector3(4.2, -0.1, -9.2),
      new THREE.Vector3(5.6, -0.12, -3.0),
      new THREE.Vector3(2.9, -0.14, 2.4),
      new THREE.Vector3(5.2, -0.16, 8.8)
    ], 1.75, 0.14, 0x2ec4b6, 0x0f766e, 0.48, 0.92, waterBump);
    env.add(river.mesh);

    // White foamy stepped rapids cascades
    var foamMat = new THREE.MeshBasicMaterial({ color: 0xe6fffc, transparent: true, opacity: 0.72, depthWrite: false });
    var foamStrips = [];
    var rapidPts = [[4.7, -7.2], [4.9, -4.5], [3.5, 0.8]];
    for (var rf = 0; rf < rapidPts.length; rf++) {
      var fs = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.55), foamMat);
      fs.position.set(rapidPts[rf][0], 0.02, rapidPts[rf][1]);
      fs.rotation.y = rf === 1 ? 0.35 : -0.35;
      fs.userData = { phase: rf * 1.4 };
      env.add(fs);
      foamStrips.push(fs);
    }

    // -------------------------------------------------------------------------
    // RIGHT CLIFFS (x: 8..16, z: -12..2): Cliffside Monastery & 3 Tall Waterfalls
    // -------------------------------------------------------------------------
    var cliffTiers = [
      { x: 10.6, z: -3.5, w: 6.8, h: 2.8, d: 6.4 },
      { x: 13.4, z: -8.2, w: 8.6, h: 5.8, d: 7.8 },
      { x: 15.8, z: -12.0, w: 9.2, h: 8.8, d: 8.2 },
      { x: 12.2, z: 1.8, w: 6.2, h: 4.0, d: 5.5 }
    ];
    for (var ct = 0; ct < cliffTiers.length; ct++) {
      var ctd = cliffTiers[ct];
      var cm = buildSteppedMesa(ctd.w, ctd.h, ctd.d, 0x3b4d3e, 0x357a42, 400 + ct * 19);
      cm.position.set(ctd.x, -0.2, ctd.z);
      env.add(cm);
    }

    // 3 Red-and-Gold Upturned-Roof Monastery Pavilions
    var pav1 = safePagoda({ tiers: 2, wallColor: 0xf4e8d1, roofColor: 0xb91c1c, trimColor: 0xf59e0b, scale: 0.72 });
    pav1.position.set(10.6, 2.6, -3.5);
    env.add(pav1);

    var pav2 = safePagoda({ tiers: 3, wallColor: 0xf4e8d1, roofColor: 0x991b1b, trimColor: 0xfbbf24, scale: 0.88 });
    pav2.position.set(13.4, 5.6, -8.2);
    env.add(pav2);
    safeTag(addTag, pav2, 'Thiền Viện Non Xanh', 5.2, '#fde68a');

    var pav3 = safePagoda({ tiers: 2, wallColor: 0xf4e8d1, roofColor: 0xb91c1c, trimColor: 0xf59e0b, scale: 0.78 });
    pav3.position.set(15.8, 8.6, -12.0);
    env.add(pav3);

    // Connecting stone staircases
    var stairMat = new THREE.MeshStandardMaterial({ color: 0x8b8f82, roughness: 0.88 });
    for (var s1 = 0; s1 < 8; s1++) {
      var st1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 0.65), stairMat);
      st1.position.set(11.6 + s1 * 0.25, 2.8 + s1 * 0.36, -5.2 - s1 * 0.38);
      st1.rotation.y = -0.5;
      env.add(st1);
    }

    // 3 Tall Animated White-Turquoise Waterfalls plunging from cliffs
    var waterfalls = [];
    var wfSpecs = [
      { x: 9.8, y: -0.1, z: -7.5, w: 2.2, h: 6.1, rotY: -0.55 },
      { x: 11.4, y: -0.1, z: -11.4, w: 2.5, h: 9.0, rotY: -0.45 },
      { x: 9.2, y: -0.1, z: 1.5, w: 1.8, h: 4.2, rotY: -0.78 }
    ];
    for (var wi = 0; wi < wfSpecs.length; wi++) {
      var wfs = wfSpecs[wi];
      var wf = buildWaterfall({ width: wfs.w, height: wfs.h, color: 0x99f6e4, foamColor: 0xffffff, opacity: 0.8, mistOpacity: 0.38 });
      wf.group.position.set(wfs.x, wfs.y, wfs.z);
      wf.group.rotation.y = wfs.rotY;
      env.add(wf.group);
      waterfalls.push(wf);
    }

    // Stone arch bridge spanning directly across a waterfall/river
    var stoneBridge = safeBridge({
      length: 5.4,
      width: 1.45,
      archHeight: 1.25,
      color: 0x8f9487,
      trimColor: 0xc8ccb8
    });
    stoneBridge.position.set(6.4, 0.55, -5.6);
    stoneBridge.rotation.y = 0.25;
    env.add(stoneBridge);

    // -------------------------------------------------------------------------
    // Rich 3D Wildlife Cast (10 creatures: 1 Lion, 3 Buffaloes, 6 White Cranes)
    // -------------------------------------------------------------------------
    var lion = safeCreature('lion', 0.95);
    lion.position.set(-4.2, -0.15, 2.8);
    lion.rotation.y = 1.1;
    env.add(lion);
    safeTag(addTag, lion, 'Sư Tử Rừng', 1.85, '#f6c453');

    var bufSpots = [
      [3.8, -0.15, -1.5, -1.2],
      [6.2, -0.15, 1.2, -0.7],
      [5.5, -0.15, 4.1, -1.4]
    ];
    for (var bf = 0; bf < bufSpots.length; bf++) {
      var buf = safeCreature('buffalo', 0.88 + (bf % 2) * 0.12);
      buf.position.set(bufSpots[bf][0], bufSpots[bf][1], bufSpots[bf][2]);
      buf.rotation.y = bufSpots[bf][3];
      env.add(buf);
      if (bf === 0) {
        safeTag(addTag, buf, 'Trâu Rừng', 1.85, '#cbd5e1');
      }
    }

    // 6 White Cranes gliding in two altitude circles over waterfalls & valley
    var cranes = [];
    for (var cr = 0; cr < 6; cr++) {
      var crane = safeCreature('crane', 0.85);
      var high = cr >= 3;
      crane.userData = {
        angle: (cr % 3) * ((Math.PI * 2) / 3) + (high ? 0.5 : 0),
        radius: high ? 9.5 : 6.8,
        height: high ? 9.2 : 6.2,
        speed: high ? 0.24 : 0.34,
        centerX: high ? 4.0 : 2.5,
        centerZ: high ? -6.5 : -3.5
      };
      env.add(crane);
      cranes.push(crane);
    }

    var breezeBoost = 0;

    animItems.push(function (dt, el) {
      if (breezeBoost > 0) {
        breezeBoost = Math.max(0, breezeBoost - dt * 0.3);
      }

      river.tex.offset.x -= dt * (0.18 + breezeBoost * 0.12);

      for (var w = 0; w < waterfalls.length; w++) {
        waterfalls[w].tex.offset.y += dt * (0.55 + breezeBoost * 0.25);
        for (var mp = 0; mp < waterfalls[w].mistPuffs.length; mp++) {
          var puff = waterfalls[w].mistPuffs[mp];
          puff.position.y = puff.userData.baseY + Math.sin(el * 1.6 + puff.userData.phase) * 0.2;
        }
      }

      // Animated foamy rapids
      for (var rf = 0; rf < foamStrips.length; rf++) {
        var f = foamStrips[rf];
        f.scale.x = 0.92 + Math.sin(el * 2.5 + f.userData.phase) * 0.12;
      }

      // Flutter prayer flags
      for (var pf = 0; pf < prayerFlags.flags.length; pf++) {
        var fl = prayerFlags.flags[pf];
        fl.rotation.x = fl.userData.baseRotX + Math.sin(el * 3.8 + fl.userData.phase) * (0.18 + breezeBoost * 0.25);
      }

      // Glide white cranes in two altitude circles
      for (var c = 0; c < cranes.length; c++) {
        var crn = cranes[c];
        var ud = crn.userData;
        ud.angle += dt * (ud.speed + breezeBoost * 0.15);
        var cx = ud.centerX + Math.cos(ud.angle) * ud.radius;
        var cz = ud.centerZ + Math.sin(ud.angle) * ud.radius;
        crn.position.set(cx, ud.height + Math.sin(el * 1.5 + c) * 0.35, cz);
        crn.rotation.y = -ud.angle;
        var wL = crn.getObjectByName('wingL');
        var wR = crn.getObjectByName('wingR');
        if (wL && wR) {
          var flap = Math.sin(el * 4.2 + c * 1.1) * 0.36;
          wL.rotation.z = flap;
          wR.rotation.z = -flap;
        }
      }
    });

    return {
      onAction: function () {
        breezeBoost = 1.0;
      }
    };
  };

  // ===========================================================================
  // 4. A TU LA ('a-tu-la') — Stormy Ocean, Crimson Fortresses & Golden Mount Meru
  // ===========================================================================
  ns.RealmBuilders['a-tu-la'] = function (ctx) {
    var scene = ctx.scene;
    var env = ctx.env;
    var animItems = ctx.animItems;
    var addTag = ctx.addTag;
    var waterBump = ctx.waterBump;

    // Stormy crimson-side vs celestial golden Mount Meru backlighting
    var meruLight = new THREE.DirectionalLight(0xffd76a, 1.5);
    meruLight.position.set(0, 14, -22);
    scene.add(meruLight);

    var stormKey = new THREE.DirectionalLight(0xff7755, 1.15);
    stormKey.position.set(-14, 10, 10);
    scene.add(stormKey);

    var oceanFill = new THREE.DirectionalLight(0x1f8a85, 0.85);
    oceanFill.position.set(12, 8, 8);
    scene.add(oceanFill);

    // Stormy Emerald-Teal Ocean Plane with rolling wave geometry
    var oceanGeo = new THREE.PlaneGeometry(78, 72, 36, 36);
    var oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0e4f52,
      emissive: 0x06292c,
      emissiveIntensity: 0.45,
      roughness: 0.24,
      metalness: 0.42,
      bumpMap: waterBump || null,
      bumpScale: waterBump ? 0.14 : 0
    });
    var ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.35;
    ocean.receiveShadow = true;
    env.add(ocean);

    var oceanPos = oceanGeo.attributes.position;
    var oceanBaseZ = new Float32Array(oceanPos.count);
    for (var oz = 0; oz < oceanPos.count; oz++) {
      oceanBaseZ[oz] = oceanPos.getZ(oz);
    }

    // 10 Jagged Crimson-Red Volcanic Sea Stacks with white sea-foam rings
    var seaStacks = [
      [-6.5, -6.2, 1.6, 5.2], [6.8, -6.8, 1.7, 5.6],
      [-15.5, -9.5, 2.2, 7.2], [16.2, -10.5, 2.3, 7.6],
      [-8.4, 2.8, 1.35, 3.2], [8.8, 2.4, 1.4, 3.4],
      [-3.8, -13.5, 1.5, 4.6], [4.2, -14.2, 1.6, 4.8],
      [-13.5, 1.2, 1.8, 4.4], [14.0, 0.8, 1.9, 4.8]
    ];
    var foamRings = [];
    var foamRingMat = new THREE.MeshBasicMaterial({
      color: 0xe6fffc,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    for (var si = 0; si < seaStacks.length; si++) {
      var st = seaStacks[si];
      var stack = buildRockSpire(st[2], st[3], st[2] * 0.9, 0x6e2320, 0x3a0b0b, 0.2, 700 + si * 11, 1.0);
      stack.position.set(st[0], st[3] / 2 - 0.5, st[1]);
      env.add(stack);

      var ring = new THREE.Mesh(new THREE.RingGeometry(st[2] * 0.88, st[2] * 1.42, 18), foamRingMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(st[0], -0.28, st[1]);
      ring.userData = { phase: si * 0.7 };
      env.add(ring);
      foamRings.push(ring);
    }

    // -------------------------------------------------------------------------
    // LEFT: Grand Crimson Cliffside Asura Citadel (x: -10.5, z: -3.5)
    // -------------------------------------------------------------------------
    var crimsonWallMat = new THREE.MeshStandardMaterial({ color: 0x6b1d1c, roughness: 0.72, metalness: 0.18 });
    var darkJadeMat = new THREE.MeshStandardMaterial({ color: 0x1c3a37, roughness: 0.5, metalness: 0.35 });

    var leftCliff = buildSteppedMesa(8.8, 4.2, 7.6, 0x5c1a18, 0x7a2622, 801);
    leftCliff.position.set(-10.5, -0.3, -3.5);
    env.add(leftCliff);

    var leftCitadel = new THREE.Group();
    leftCitadel.position.set(-10.5, 3.85, -3.5);
    var lKeep = safePagoda({
      tiers: 3,
      wallColor: 0x8a2422,
      roofColor: 0x1d403c,
      trimColor: 0xeab308,
      scale: 1.05
    });
    leftCitadel.add(lKeep);
    var lWallFront = buildCrenellatedWall(6.2, 1.8, 0.55, crimsonWallMat, 7);
    lWallFront.position.set(0, 0, 2.75);
    leftCitadel.add(lWallFront);
    var lTower = buildWatchtower(0.85, 3.4, crimsonWallMat, darkJadeMat, 0xffaa33);
    lTower.position.set(3.2, 0, 2.2);
    leftCitadel.add(lTower);
    env.add(leftCitadel);
    safeTag(addTag, leftCitadel, 'Thành A Tu La', 6.4, '#ff8577');

    // Fluttering crimson war banners on Left Citadel
    var banners = [];
    var bannerCoords = [
      [-12.8, 4.0, -1.2], [-8.0, 4.0, -1.2], [9.2, 3.2, -2.5], [12.8, 3.2, -2.5]
    ];
    for (var bi = 0; bi < bannerCoords.length; bi++) {
      var bc = bannerCoords[bi];
      var bn = buildBanner(3.4, 0xb91c1c, 0xfbbf24);
      bn.group.position.set(bc[0], bc[1], bc[2]);
      env.add(bn.group);
      banners.push(bn);
    }

    // Two elevated arched sky-bridges from Left Citadel to mid-ocean rock watchtowers
    var skyBridgeL1 = safeBridge({ length: 5.8, width: 1.3, archHeight: 1.1, color: 0x6b1d1c, trimColor: 0xd9a441 });
    skyBridgeL1.position.set(-7.6, 3.1, -5.2);
    skyBridgeL1.rotation.y = 0.52;
    env.add(skyBridgeL1);

    var skyBridgeL2 = safeBridge({ length: 6.2, width: 1.3, archHeight: 1.2, color: 0x6b1d1c, trimColor: 0xd9a441 });
    skyBridgeL2.position.set(-12.2, 3.2, -7.8);
    skyBridgeL2.rotation.y = -0.35;
    env.add(skyBridgeL2);

    // -------------------------------------------------------------------------
    // RIGHT: Secondary Crimson Fortress & Sea-Stack Bridge (x: 11.0, z: -4.5)
    // -------------------------------------------------------------------------
    var rightCliff = buildSteppedMesa(8.2, 3.3, 7.2, 0x5c1a18, 0x7a2622, 821);
    rightCliff.position.set(11.0, -0.3, -4.5);
    env.add(rightCliff);

    var rightFort = new THREE.Group();
    rightFort.position.set(11.0, 2.95, -4.5);
    var rKeep = safePagoda({
      tiers: 2,
      wallColor: 0x8a2422,
      roofColor: 0x1d403c,
      trimColor: 0xeab308,
      scale: 0.92
    });
    rightFort.add(rKeep);
    var rTower = buildWatchtower(0.9, 3.6, crimsonWallMat, darkJadeMat, 0xffaa33);
    rTower.position.set(-3.1, 0, 1.8);
    rightFort.add(rTower);
    env.add(rightFort);

    var skyBridgeR = safeBridge({ length: 5.8, width: 1.3, archHeight: 1.05, color: 0x6b1d1c, trimColor: 0xd9a441 });
    skyBridgeR.position.set(8.2, 2.8, -5.8);
    skyBridgeR.rotation.y = -0.48;
    env.add(skyBridgeR);

    // -------------------------------------------------------------------------
    // FAR BACK CENTER (x: 0, z: -28): Distant Radiant Golden Mount Meru
    // -------------------------------------------------------------------------
    var meruGroup = new THREE.Group();
    meruGroup.position.set(0, -0.4, -28.0);
    var meruMat = new THREE.MeshStandardMaterial({
      color: 0xd4a448,
      emissive: 0xb87714,
      emissiveIntensity: 0.55,
      roughness: 0.42,
      metalness: 0.55
    });
    var meruPeak = new THREE.Mesh(new THREE.ConeGeometry(8.5, 19.5, 8), meruMat);
    meruPeak.position.y = 9.75;
    meruGroup.add(meruPeak);

    // Tiered golden celestial palaces atop Mount Meru
    var meruPalace = safePagoda({
      tiers: 3,
      wallColor: 0xfff3c4,
      roofColor: 0xf59e0b,
      trimColor: 0xffffff,
      scale: 1.35
    });
    meruPalace.position.y = 14.2;
    meruGroup.add(meruPalace);

    // Concentric volumetric golden sunbeams
    var meruBeams = buildLightShaft(26.0, 2.8, 12.5, 0xffe07a, 0.2);
    meruBeams.position.set(0, 22.0, 1.5);
    meruGroup.add(meruBeams);

    // Glowing golden cloud halo ring overhead
    var haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.8, 0.45, 10, 40),
      new THREE.MeshBasicMaterial({ color: 0xffe699, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false })
 );
    haloRing.rotation.x = Math.PI / 2 - 0.12;
    haloRing.position.set(0, 16.5, 0);
    meruGroup.add(haloRing);

    var meruHalo = safeGlow(0xffd766, 22.0, 0.72);
    meruHalo.position.set(0, 15.8, -0.5);
    meruGroup.add(meruHalo);

    env.add(meruGroup);
    safeTag(addTag, meruGroup, 'Núi Tu Di', 22.2, '#ffe082');

    // -------------------------------------------------------------------------
    // Rich 3D Character Cast (6 Asura Warrior Generals flanking the central hero)
    // -------------------------------------------------------------------------
    var warriorSpots = [
      [-7.6, 3.85, -1.6, 0.65],
      [-5.6, 3.9, -4.4, 0.85],
      [-3.8, -0.1, -1.2, 0.45],
      [3.8, -0.1, -1.2, -0.45],
      [8.2, 3.05, -2.8, -0.75],
      [6.4, 3.15, -5.2, -0.9]
    ];
    for (var wi = 0; wi < warriorSpots.length; wi++) {
      var ws = warriorSpots[wi];
      var gen = safeFigure('buildHeavenlyGuardian', undefined, 0x8a2c24, 1.0, true);
      gen.position.set(ws[0], ws[1], ws[2]);
      gen.rotation.y = ws[3];
      env.add(gen);
      if (wi === 2) {
        safeTag(addTag, gen, 'Tướng Quân A Tu La', 2.4, '#ff8f70');
      }
    }

    var stormSurge = 0;

    animItems.push(function (dt, el) {
      if (stormSurge > 0) {
        stormSurge = Math.max(0, stormSurge - dt * 0.35);
      }

      // Rolling ocean wave ridges
      var amp = 0.24 + stormSurge * 0.22;
      for (var i = 0; i < oceanPos.count; i++) {
        var ox = oceanPos.getX(i);
        var oy = oceanPos.getY(i);
        var wave = Math.sin(ox * 0.22 + el * 1.6) * Math.cos(oy * 0.2 + el * 1.2) * amp;
        oceanPos.setZ(i, oceanBaseZ[i] + wave);
      }
      oceanPos.needsUpdate = true;

      // Pulsing sea-foam rings
      for (var fr = 0; fr < foamRings.length; fr++) {
        var r = foamRings[fr];
        var rs = 1.0 + Math.sin(el * 2.1 + r.userData.phase) * 0.12 + stormSurge * 0.14;
        r.scale.set(rs, rs, 1);
      }

      // Animated waving war banners
      for (var b = 0; b < banners.length; b++) {
        var cl = banners[b].cloth;
        var cp = cl.geometry.attributes.position;
        for (var k = 0; k < cp.count; k++) {
          var cx = cp.getX(k);
          var sway = Math.sin(el * 3.6 + cx * 2.5 + b) * (0.14 + stormSurge * 0.16) * (cx + 0.1);
          cp.setZ(k, sway);
        }
        cp.needsUpdate = true;
      }

      // Radiance pulse on distant Mount Meru
      haloRing.rotation.z = el * 0.15;
      meruHalo.material.opacity = 0.68 + stormSurge * 0.22 + Math.sin(el * 1.2) * 0.08;
      meruLight.intensity = 1.5 + stormSurge * 1.4;
    });

    return {
      onAction: function () {
        stormSurge = 1.0;
      }
    };
  };
})(window);
