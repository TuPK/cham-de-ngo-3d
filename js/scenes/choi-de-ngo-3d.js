(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function mount(hudEl, opts) {
    var activeLab = (opts && opts.lab && ['salt', 'arrow', 'raft'].indexOf(opts.lab) !== -1) ? opts.lab : 'salt'; // 'salt' | 'arrow' | 'raft'

    function renderShell(sideContentHtml) {
      hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-back-hub">← Sảnh Thiền</button>' +
 '<div class="subtabs hud-interactive">' +
 '<button class="subtab-btn' + (activeLab === 'salt' ? ' active' : '') + '" data-lab="salt">🧂 1A. Hạt Muối</button>' +
 '<button class="subtab-btn' + (activeLab === 'arrow' ? ' active' : '') + '" data-lab="arrow">🏹 1B. Mũi Tên 2</button>' +
 '<button class="subtab-btn' + (activeLab === 'raft' ? ' active' : '') + '" data-lab="raft">🛶 1C. Chiếc Bè</button>' +
 '</div>' +
 '</div>' +
 '</div>' +
 '<div class="side-panel glass-card hud-interactive" id="lab-side">' + sideContentHtml + '</div>' +
 '<div class="bottom-bar"><div id="lab-reveal-slot"></div></div>';

      document.getElementById('btn-back-hub').addEventListener('click', function () {
        ns.Audio.wood();
        ns.App.navigate('hub');
      });

      hudEl.querySelectorAll('.subtab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.getAttribute('data-lab');
          if (next === activeLab) return;
          activeLab = next;
          ns.Audio.wood();
          if (activeLab === 'salt') mountSalt3D();
          else if (activeLab === 'arrow') mountArrow3D();
          else mountRaft3D();
          if (ns.SutraReader && ns.SutraReader.updateContextButton) {
            ns.SutraReader.updateContextButton('choi-de-ngo', { lab: activeLab });
          }
        });
      });
    }

    function showDharmaCard(cardId, isNew) {
      var card = ns.Data.dharmaCards[cardId];
      var slot = document.getElementById('lab-reveal-slot');
      if (!slot || !card) return;
      slot.innerHTML =
 '<div class="dharma-toast-card hud-interactive">' +
 '<div class="dharma-label">✨ Khoảnh khắc ngộ ra' + (isNew ? ' • Đã mở khóa thẻ kinh!' : '') + '</div>' +
 '<div class="dharma-quote">“' + card.quote + '”</div>' +
 '<div class="dharma-source">— ' + card.source + '</div>' +
 '<div class="dharma-explain">' + card.explain + '</div>' +
 '</div>';
    }

    /* ==================== LAB 1A: SALT & RIVER 3D ==================== */
    function mountSalt3D() {
      var saltTotal = 0;
      var stage = 1; // 1=Cup, 2=Bowl, 3=Pond, 4=River
      var hasSeenSalty = false;
      var revealed = false;
      var scaleNames = ['', 'Ly nhỏ (Tâm chật hẹp)', 'Chậu gốm (Bắt đầu thoáng)', 'Hồ sen (Tâm mở rộng)', 'Dòng sông lớn (Tâm bao dung)'];
      var capacities = [0, 38, 100, 230, 650];

      renderShell(
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">Thí nghiệm 1A: Hạt Muối</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Bước 1: Thả vài phiền não đời thường rơi xuống nước:</p>' +
 '<div class="chip-wrap" id="salt-chips"></div>' +
 '<div class="slider-box">' +
 '<label><span>Bước 2: Mở rộng dung lượng</span><span id="salt-stage-name" style="color:var(--accent)">Ly nhỏ</span></label>' +
 '<input type="range" id="salt-slider" min="1" max="4" step="1" value="1" />' +
 '<div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--ink-soft);margin-top:3px"><span>Ly</span><span>Chậu</span><span>Hồ sen</span><span>Sông lớn</span></div>' +
 '</div>' +
 '<div class="slider-box">' +
 '<label><span>Độ mặn cảm nhận</span><span id="salt-pct">0% — Trong vắt</span></label>' +
 '<div class="meter-bar"><div class="meter-fill" id="salt-bar" style="width:0%;background:var(--sage)"></div></div>' +
 '</div>' +
 '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;color:var(--ink-muted)">' +
 '<span id="salt-weight">Tổng muối: 0g</span>' +
 '<button class="btn btn-ghost" id="salt-reset" style="padding:6px 12px;font-size:0.78rem">Làm mới</button>' +
 '</div>'
 );

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
      var isDark = ns.State.get().theme === 'dark';
      var lights = ns.Three.createZenLighting(scene, isDark);
      var orbit = ns.Three.createOrbit(camera, { theta: 0.4, phi: 1.05, radius: 7.5, target: [0, 0.9, 0] });

      // Ground pedestal
      var floor = new THREE.Mesh(
        new THREE.CylinderGeometry(18, 19, 0.4, 40),
        new THREE.MeshStandardMaterial({ color: isDark ? 0x1E212B : 0xDDD0BC, roughness: 0.9 })
 );
      floor.position.y = -0.22;
      floor.receiveShadow = true;
      scene.add(floor);

      // Glass vessel walls (morphs & hides at river stage)
      var glassMat = new THREE.MeshStandardMaterial({
        color: 0xEAF8FA,
        transparent: true,
        opacity: 0.34,
        roughness: 0.12,
        metalness: 0.15,
        side: THREE.DoubleSide
      });
      var vessel = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.95, 2.2, 32, 1, true), glassMat);
      vessel.position.y = 1.1;
      scene.add(vessel);

      var rimRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.15, 0.04, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.65 })
 );
      rimRing.rotation.x = Math.PI / 2;
      rimRing.position.y = 2.2;
      scene.add(rimRing);

      // Animated Water Volume
      var waterMat = new THREE.MeshStandardMaterial({
        color: 0x52B4C2,
        transparent: true,
        opacity: 0.82,
        roughness: 0.18,
        metalness: 0.22
      });
      var waterBody = new THREE.Mesh(new THREE.CylinderGeometry(1.09, 0.9, 1.55, 32), waterMat);
      waterBody.position.y = 0.8;
      scene.add(waterBody);

      // Decorative lotus flowers that appear when vessel expands to Pond / River!
      var pondGroup = new THREE.Group();
      var lotusCoords = [[-2.4, 0.82, -1.6], [2.7, 0.82, 1.2], [-3.8, 0.82, 2.1], [3.6, 0.82, -2.2]];
      lotusCoords.forEach(function (c, i) {
        var lt = ns.Three.createLotusMesh(0.55 + (i % 2) * 0.15, i % 2 === 0 ? 0xF0A0A8 : 0xF7DCE0);
        lt.position.set(c[0], c[1], c[2]);
        pondGroup.add(lt);
      });
      pondGroup.visible = false;
      scene.add(pondGroup);

      // Falling salt cubes + suspended grains + ripples
      var falling = [];
      var ripples = [];
      var suspended = [];
      var currentScaleXZ = 1;
      var targetScaleXZ = 1;

      function spawnSaltCube(weight) {
        saltTotal += weight;
        ns.Audio.drop();
        var spread = stage === 1 ? 0.45 : stage === 2 ? 1.1 : 2.1;
        var cube = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.28, 0.28),
          new THREE.MeshStandardMaterial({ color: 0xFFFDF8, roughness: 0.25, emissive: 0x7A5C30, emissiveIntensity: 0.2 })
 );
        cube.position.set((Math.random() - 0.5) * spread, 4.6, (Math.random() - 0.5) * spread);
        cube.userData = { vy: -0.02, rot: new THREE.Vector3(Math.random(), Math.random(), Math.random()) };
        scene.add(cube);
        falling.push(cube);
        updateSaltUI();
      }

      function updateSaltUI() {
        var cap = capacities[stage];
        var pct = Math.min(100, Math.round((saltTotal / cap) * 100));
        document.getElementById('salt-stage-name').textContent = scaleNames[stage];
        document.getElementById('salt-weight').textContent = 'Tổng muối: ' + saltTotal + 'g';
        var lbl = pct < 18 ? 'Trong lành' : pct < 50 ? 'Hơi lợ' : pct < 80 ? 'Mặn chát!' : 'Đục ngầu & quá tải!';
        document.getElementById('salt-pct').textContent = pct + '% — ' + lbl;
        var bar = document.getElementById('salt-bar');
        bar.style.width = pct + '%';
        bar.style.background = pct < 25 ? 'var(--sage)' : pct < 60 ? 'var(--gold)' : 'var(--danger)';

        // Target 3D water color (Clear turquoise -> murky salty brown)
        var t = pct / 100;
        var clearCol = new THREE.Color(0x4CB3C2);
        var murkyCol = new THREE.Color(0x8C6B43);
        waterMat.color.copy(clearCol).lerp(murkyCol, t);

        targetScaleXZ = stage === 1 ? 1.0 : stage === 2 ? 2.1 : stage === 3 ? 4.2 : 9.5;
        pondGroup.visible = stage >= 3;
        vessel.visible = stage < 4;
        rimRing.visible = stage < 4;

        orbit.flyTo({
          radius: stage === 1 ? 7.5 : stage === 2 ? 9.5 : stage === 3 ? 12.5 : 16.5,
          phi: stage === 4 ? 0.96 : 1.05
        });

        if (stage === 1 && pct >= 60) hasSeenSalty = true;
        if (!revealed && hasSeenSalty && stage === 4 && saltTotal >= 30) {
          revealed = true;
          ns.Audio.bell(264, 3.8);
          var isNew = ns.State.unlockCard('hat-muoi');
          showDharmaCard('hat-muoi', isNew);
        }
      }

      var chips = document.getElementById('salt-chips');
      ns.Data.saltStressors.forEach(function (s) {
        var b = document.createElement('button');
        b.className = 'chip-btn';
        b.textContent = '+ ' + s.label;
        b.addEventListener('click', function () { spawnSaltCube(s.weight); });
        chips.appendChild(b);
      });

      document.getElementById('salt-slider').addEventListener('input', function (e) {
        stage = parseInt(e.target.value, 10);
        ns.Audio.wood();
        updateSaltUI();
      });

      document.getElementById('salt-reset').addEventListener('click', function () {
        saltTotal = 0; stage = 1; hasSeenSalty = false; revealed = false;
        document.getElementById('salt-slider').value = 1;
        document.getElementById('lab-reveal-slot').innerHTML = '';
        suspended.forEach(function (m) { scene.remove(m); });
        suspended = [];
        updateSaltUI();
      });

      updateSaltUI();

      ns.Three.setActiveController({
        scene: scene, camera: camera, orbit: orbit,
        onThemeChange: function (dark) {
          ns.Three.applyTheme(scene, lights, dark);
          floor.material.color.setHex(dark ? 0x1E212B : 0xDDD0BC);
        },
        update: function (dt, elapsed) {
          currentScaleXZ += (targetScaleXZ - currentScaleXZ) * Math.min(1, dt * 5);
          vessel.scale.set(currentScaleXZ, 1, currentScaleXZ);
          rimRing.scale.set(currentScaleXZ, currentScaleXZ, 1);
          waterBody.scale.set(currentScaleXZ, stage === 4 ? 0.55 : 1, currentScaleXZ);
          waterBody.position.y = stage === 4 ? 0.42 : 0.8;

          // Update falling salt cubes
          for (var i = falling.length - 1; i >= 0; i--) {
            var c = falling[i];
            c.userData.vy -= dt * 9.5;
            c.position.y += c.userData.vy * dt;
            c.rotation.x += dt * 3; c.rotation.y += dt * 2.5;
            var surfaceY = stage === 4 ? 0.85 : 1.56;
            if (c.position.y <= surfaceY) {
              // Spawn 3D ripple ring
              var rp = new THREE.Mesh(
                new THREE.RingGeometry(0.12, 0.22, 24),
                new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
 );
              rp.rotation.x = -Math.PI / 2;
              rp.position.set(c.position.x, surfaceY + 0.03, c.position.z);
              scene.add(rp);
              ripples.push(rp);

              // Add dissolved tiny white salt crystal inside water
              for (var k = 0; k < 4; k++) {
                if (suspended.length > 75) break;
                var sp = new THREE.Mesh(
                  new THREE.OctahedronGeometry(0.06, 0),
                  new THREE.MeshBasicMaterial({ color: 0xFFFDF5, transparent: true, opacity: 0.72 })
 );
                sp.position.set(c.position.x + (Math.random() - 0.5) * 0.5, 0.35 + Math.random() * 0.7, c.position.z + (Math.random() - 0.5) * 0.5);
                sp.userData = { a: Math.random() * Math.PI * 2, r: 0.2 + Math.random() * 0.6 };
                scene.add(sp);
                suspended.push(sp);
              }

              scene.remove(c);
              falling.splice(i, 1);
            }
          }

          for (var j = ripples.length - 1; j >= 0; j--) {
            var rMesh = ripples[j];
            rMesh.scale.addScalar(dt * 3.2);
            rMesh.material.opacity -= dt * 1.1;
            if (rMesh.material.opacity <= 0) { scene.remove(rMesh); ripples.splice(j, 1); }
          }

          suspended.forEach(function (sp, idx) {
            sp.userData.a += dt * 0.65;
            var rad = sp.userData.r * Math.min(currentScaleXZ, 4);
            sp.position.x = Math.cos(sp.userData.a + idx) * rad;
            sp.position.z = Math.sin(sp.userData.a + idx) * rad;
            sp.position.y = Math.min(stage === 4 ? 0.65 : 1.3, 0.3 + Math.abs(Math.sin(elapsed + idx)) * 0.65);
          });

          pondGroup.children.forEach(function (lt, idx) {
            lt.position.y = 0.85 + Math.sin(elapsed * 1.6 + idx) * 0.04;
            lt.rotation.y += dt * 0.15;
          });
        }
      });
    }

    /* ==================== LAB 1B: SECOND ARROW 3D ==================== */
    function mountArrow3D() {
      var thoughtIdx = 0;
      var secondPain = 0;
      var released = 0;
      var fed = 0;
      var lockedArrows = [];
      var burstParticles = [];

      renderShell(
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">Thí nghiệm 1B: Mũi Tên Thứ Hai</h3>' +
 '<p style="font-size:0.83rem;color:var(--ink-muted)">Xe chạy qua vũng nước bắn ướt áo bạn — <strong>Mũi tên vàng thứ 1</strong> đã cắm sẵn (không tránh được). Giờ hãy xử lý từng mũi tên suy diễn đỏ đang bay quanh đầu bạn:</p>' +
 '<div id="arrow-prompt-box" class="slider-box" style="text-align:center"></div>' +
 '<div class="slider-box">' +
 '<label><span>Mũi tên 1 (Sự cố)</span><span>30% (Cố định)</span></label>' +
 '<div class="meter-bar"><div class="meter-fill" style="width:30%;background:var(--gold)"></div></div>' +
 '<label style="margin-top:10px"><span>Mũi tên 2 (Tự dằn vặt)</span><span id="a2-pct">0%</span></label>' +
 '<div class="meter-bar"><div class="meter-fill" id="a2-bar" style="width:0%;background:var(--danger)"></div></div>' +
 '</div>'
 );

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
      var isDark = ns.State.get().theme === 'dark';
      var lights = ns.Three.createZenLighting(scene, isDark);
      var orbit = ns.Three.createOrbit(camera, { theta: 0.3, phi: 1.15, radius: 9.2, target: [0, 1.2, 0] });

      // Central serene meditating crystal orb + lotus base
      var coreLotus = ns.Three.createLotusMesh(1.3, 0xEFA0A8);
      scene.add(coreLotus);

      var mindSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.92, 2),
        new THREE.MeshStandardMaterial({ color: 0xF5E7CE, emissive: 0x5C4828, emissiveIntensity: 0.25, roughness: 0.25, metalness: 0.1 })
 );
      mindSphere.position.y = 1.45;
      scene.add(mindSphere);

      // Helper to build a 3D Arrow
      function makeArrow(colorHex) {
        var ag = new THREE.Group();
        var shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8),
          new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.28 })
 );
        shaft.rotation.z = Math.PI / 2;
        var tip = new THREE.Mesh(
          new THREE.ConeGeometry(0.13, 0.34, 8),
          new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.45 })
 );
        tip.rotation.z = -Math.PI / 2;
        tip.position.x = 0.85;
        ag.add(shaft, tip);
        return ag;
      }

      // First fixed golden arrow
      var arrow1 = makeArrow(0xDFB04F);
      arrow1.position.set(-1.65, 1.45, 0);
      scene.add(arrow1);

      // Active orbiting threat arrow (red)
      var threatArrow = makeArrow(0xD44946);
      scene.add(threatArrow);

      var auraParticles = ns.Three.createAmbientParticles(60, 14, '#FFD68A');
      scene.add(auraParticles);

      function renderThoughtCard() {
        var box = document.getElementById('arrow-prompt-box');
        if (thoughtIdx >= ns.Data.secondArrowThoughts.length) {
          threatArrow.visible = false;
          ns.Audio.bell(288, 3.6);
          var isNew = ns.State.unlockCard('mui-ten-thu-hai');
          showDharmaCard('mui-ten-thu-hai', isNew);
          box.innerHTML =
 '<div style="font-weight:700;margin-bottom:6px">' + (secondPain >= 44 ? '🎯 Tâm bạn vừa bị bắn thêm ' + fed + ' mũi tên!' : '🌿 Tuyệt vời! Bạn đã hóa giải ' + released + ' mũi tên suy diễn!') + '</div>' +
 '<p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px">Chiếc áo ướt vốn không lớn bằng nỗi khổ ta tự vẽ thêm trong đầu.</p>' +
 '<button class="btn btn-secondary" id="btn-arrow-retry">Thử lại với lựa chọn khác</button>';
          document.getElementById('btn-arrow-retry').addEventListener('click', function () {
            mountArrow3D();
          });
          return;
        }
        var txt = ns.Data.secondArrowThoughts[thoughtIdx];
        box.innerHTML =
 '<div style="font-size:0.74rem;color:var(--ink-soft);margin-bottom:5px">Ý nghĩ ' + (thoughtIdx + 1) + ' / ' + ns.Data.secondArrowThoughts.length + '</div>' +
 '<div style="font-family:var(--font-serif);font-size:1.06rem;margin-bottom:12px">“' + txt + '”</div>' +
 '<div style="display:flex;flex-direction:column;gap:7px">' +
 '<button class="btn btn-sage" id="btn-rel-thought">🍃 Nhận diện "chỉ là ý nghĩ" & buông</button>' +
 '<button class="btn btn-secondary" id="btn-feed-thought">🔥 Tin vào nó & bực tức thêm</button>' +
 '</div>';

        document.getElementById('btn-rel-thought').addEventListener('click', function () {
          ns.Audio.chime();
          released++;
          secondPain = Math.max(0, secondPain - 6);
          spawnGoldenBurst(threatArrow.position.clone());
          thoughtIdx++;
          updateMeters();
          renderThoughtCard();
        });

        document.getElementById('btn-feed-thought').addEventListener('click', function () {
          ns.Audio.wood();
          fed++;
          secondPain = Math.min(100, secondPain + 22);
          var stuck = makeArrow(0xC93E3B);
          var ang = (lockedArrows.length * 1.15) + 0.5;
          stuck.position.set(Math.cos(ang) * 1.55, 1.45 + (Math.random() - 0.5) * 0.4, Math.sin(ang) * 1.55);
          stuck.lookAt(0, 1.45, 0);
          stuck.rotateY(-Math.PI / 2);
          scene.add(stuck);
          lockedArrows.push(stuck);
          thoughtIdx++;
          updateMeters();
          renderThoughtCard();
        });
      }

      function spawnGoldenBurst(pos) {
        for (var i = 0; i < 18; i++) {
          var m = new THREE.Mesh(
            new THREE.SphereGeometry(0.06, 6, 6),
            new THREE.MeshBasicMaterial({ color: 0xFFE28A, transparent: true, opacity: 1 })
 );
          m.position.copy(pos);
          m.userData = { v: new THREE.Vector3((Math.random() - 0.5) * 3.5, 1 + Math.random() * 2.5, (Math.random() - 0.5) * 3.5) };
          scene.add(m);
          burstParticles.push(m);
        }
      }

      function updateMeters() {
        document.getElementById('a2-pct').textContent = secondPain + '%';
        document.getElementById('a2-bar').style.width = secondPain + '%';
        var col = new THREE.Color(0xF5E7CE).lerp(new THREE.Color(0xB94442), secondPain / 100);
        mindSphere.material.color.copy(col);
      }

      renderThoughtCard();

      ns.Three.setActiveController({
        scene: scene, camera: camera, orbit: orbit,
        onThemeChange: function (dark) { ns.Three.applyTheme(scene, lights, dark); },
        update: function (dt, elapsed) {
          mindSphere.rotation.y += dt * 0.4;
          mindSphere.position.y = 1.45 + Math.sin(elapsed * 2) * 0.08;
          if (threatArrow.visible) {
            var a = elapsed * 1.9;
            threatArrow.position.set(Math.cos(a) * 3.1, 1.6 + Math.sin(elapsed * 3) * 0.25, Math.sin(a) * 3.1);
            threatArrow.lookAt(0, 1.45, 0);
            threatArrow.rotateY(-Math.PI / 2);
          }
          for (var i = burstParticles.length - 1; i >= 0; i--) {
            var bp = burstParticles[i];
            bp.position.addScaledVector(bp.userData.v, dt);
            bp.material.opacity -= dt * 0.85;
            if (bp.material.opacity <= 0) { scene.remove(bp); burstParticles.splice(i, 1); }
          }
          ns.Three.animateAmbientParticles(auraParticles, dt, elapsed);
        }
      });
    }

    /* ==================== LAB 1C: THE RAFT PARABLE 3D ==================== */
    function mountRaft3D() {
      var phase = 'crossing'; // 'crossing' | 'shore_carrying' | 'walking_free' | 'done'
      var crossProgress = 0; // 0 -> 1 across river
      var climbProgress = 0; // 0 -> 1 up hill
      var paddling = false;
      var carryingRaft = true;
      var triedHeavyWalk = false;

      renderShell(
 '<h3 style="font-family:var(--font-serif);font-size:1.25rem">Thí nghiệm 1C: Chiếc Bè Qua Sông</h3>' +
 '<p id="raft-desc" style="font-size:0.84rem;color:var(--ink-muted)">Bạn đang ở bờ bên này dòng nước xiết. Hãy dùng chiếc bè tre để sang bờ bình an phía trước.</p>' +
 '<div class="slider-box">' +
 '<label><span id="raft-bar-label">Hành trình vượt sông</span><span id="raft-pct">0%</span></label>' +
 '<div class="meter-bar"><div class="meter-fill" id="raft-bar" style="width:0%;background:var(--sage)"></div></div>' +
 '</div>' +
 '<div id="raft-actions" style="display:flex;flex-direction:column;gap:8px">' +
 '<button class="btn btn-primary" id="btn-paddle">🚣 Nhấn giữ để chèo bè qua sông</button>' +
 '</div>'
 );

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
      var isDark = ns.State.get().theme === 'dark';
      var lights = ns.Three.createZenLighting(scene, isDark);
      var orbit = ns.Three.createOrbit(camera, { theta: 0.65, phi: 1.05, radius: 13.5, target: [0, 0.8, 0] });

      // Wide 3D River
      var river = new THREE.Mesh(
        new THREE.BoxGeometry(10, 0.4, 24),
        new THREE.MeshStandardMaterial({ color: isDark ? 0x1E3748 : 0x579FB0, roughness: 0.2, metalness: 0.25 })
 );
      river.position.set(-1.5, -0.25, 0);
      scene.add(river);

      // Left Bank (Start)
      var bankLeft = new THREE.Mesh(
        new THREE.BoxGeometry(6, 1.1, 24),
        new THREE.MeshStandardMaterial({ color: 0x8E806E, roughness: 0.9 })
 );
      bankLeft.position.set(-8.5, 0.1, 0);
      scene.add(bankLeft);

      // Right Bank + Sunlit Zen Hill (Goal)
      var bankRight = new THREE.Mesh(
        new THREE.BoxGeometry(9, 1.1, 24),
        new THREE.MeshStandardMaterial({ color: 0x6C8F6E, roughness: 0.88 })
 );
      bankRight.position.set(7.5, 0.1, 0);
      scene.add(bankRight);

      // Stepped Mountain Path on Right Bank
      for (var st = 0; st < 5; st++) {
        var stepMesh = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.32, 2.8),
          new THREE.MeshStandardMaterial({ color: 0xE5D7C3, roughness: 0.8 })
 );
        stepMesh.position.set(5.4 + st * 1.15, 0.68 + st * 0.28, 0);
        scene.add(stepMesh);
      }

      // Peaceful Golden Torii / Arch at summit
      var archMat = new THREE.MeshStandardMaterial({ color: 0xB85D3B, roughness: 0.65 });
      var p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.6, 10), archMat);
      p1.position.set(10.6, 3.0, -1.1);
      var p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.6, 10), archMat);
      p2.position.set(10.6, 3.0, 1.1);
      var beam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 3.2), archMat);
      beam.position.set(10.6, 4.25, 0);
      scene.add(p1, p2, beam);

      // 3D Bamboo Raft
      var raftGroup = new THREE.Group();
      var logMat = new THREE.MeshStandardMaterial({ color: 0xB88B4A, roughness: 0.78 });
      for (var lg = -2; lg <= 2; lg++) {
        var log = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.1, 10), logMat);
        log.rotation.z = Math.PI / 2;
        log.position.set(0, 0.12, lg * 0.3);
        raftGroup.add(log);
      }
      var oar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.3, 0.22), new THREE.MeshStandardMaterial({ color: 0x7A542E }));
      oar.position.set(0.2, 0.45, 0.85);
      raftGroup.add(oar);
      raftGroup.position.set(-5.0, 0.05, 0);
      scene.add(raftGroup);

      // Stylized 3D Traveler (Monk/Pilgrim figurine)
      var traveler = new THREE.Group();
      var robe = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.15, 14), new THREE.MeshStandardMaterial({ color: 0xD17C47, roughness: 0.7 }));
      robe.position.y = 0.65;
      var head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 14), new THREE.MeshStandardMaterial({ color: 0xF3D4B3, roughness: 0.6 }));
      head.position.y = 1.42;
      traveler.add(robe, head);
      traveler.position.set(-5.0, 0.25, 0);
      scene.add(traveler);

      var fireflies = ns.Three.createAmbientParticles(55, 18, '#FFE39E');
      scene.add(fireflies);

      function bindPaddle() {
        var btn = document.getElementById('btn-paddle');
        if (!btn) return;
        btn.addEventListener('pointerdown', function (e) { e.preventDefault(); paddling = true; ns.Audio.drop(); });
        window.addEventListener('pointerup', function () { paddling = false; });
        btn.addEventListener('pointerleave', function () { paddling = false; });
      }
      bindPaddle();

      function enterShorePhase() {
        phase = 'shore_carrying';
        paddling = false;
        ns.Audio.bell(320, 2.2);
        orbit.flyTo({ target: [6.8, 1.8, 0], radius: 11.5, theta: 0.45 });
        document.getElementById('raft-desc').innerHTML =
 'Bạn đã sang được bờ bên kia! Giờ hãy đi lên đỉnh đồi phía trước. <em>(Chiếc bè tre vẫn đang nằm trên vai bạn...)</em>';
        document.getElementById('raft-bar-label').textContent = 'Đường lên đỉnh đồi bình an';
        document.getElementById('raft-pct').textContent = '0%';
        document.getElementById('raft-bar').style.width = '0%';
        document.getElementById('raft-actions').innerHTML =
 '<button class="btn btn-primary" id="btn-walk-hill">🚶 Bước tiếp lên đồi</button>' +
 '<button class="btn btn-sage" id="btn-drop-raft">🍃 Đặt chiếc bè xuống bờ</button>';

        document.getElementById('btn-walk-hill').addEventListener('click', function () {
          if (carryingRaft) {
            triedHeavyWalk = true;
            ns.Audio.wood();
            climbProgress = Math.min(0.18, climbProgress + 0.04);
            document.getElementById('raft-desc').innerHTML =
 '<strong style="color:var(--accent)">Nặng quá!</strong> Bạn đang vác nguyên chiếc bè tre cồng kềnh trên lưng để leo núi nên bước không nổi. Chiếc bè đã xong nhiệm vụ qua sông rồi!';
          } else {
            ns.Audio.chime();
            phase = 'walking_free';
          }
        });

        document.getElementById('btn-drop-raft').addEventListener('click', function () {
          if (!carryingRaft) return;
          carryingRaft = false;
          ns.Audio.drop();
          // Rest raft neatly at the riverbank
          raftGroup.position.set(3.4, 0.55, 1.7);
          raftGroup.rotation.set(0, 0.35, 0);
          document.getElementById('raft-desc').textContent = 'Nhẹ bẫng cả người! Chiếc bè đã nghỉ yên bên bờ sông — bạn cứ thong dong bước lên đỉnh đồi.';
          phase = 'walking_free';
        });
      }

      ns.Three.setActiveController({
        scene: scene, camera: camera, orbit: orbit,
        onThemeChange: function (dark) {
          ns.Three.applyTheme(scene, lights, dark);
          river.material.color.setHex(dark ? 0x1E3748 : 0x579FB0);
        },
        update: function (dt, elapsed) {
          if (phase === 'crossing') {
            if (paddling) {
              crossProgress = Math.min(1, crossProgress + dt * 0.32);
              oar.rotation.x = Math.sin(elapsed * 9) * 0.7;
              var pct = Math.floor(crossProgress * 100);
              document.getElementById('raft-pct').textContent = pct + '%';
              document.getElementById('raft-bar').style.width = pct + '%';
              if (crossProgress >= 1) enterShorePhase();
            }
            var rx = -5.0 + crossProgress * 8.2;
            raftGroup.position.set(rx, 0.06 + Math.sin(elapsed * 3) * 0.05, 0);
            traveler.position.set(rx, 0.25 + Math.sin(elapsed * 3) * 0.05, 0);
          } else if (phase === 'shore_carrying') {
            var tx = 4.2 + climbProgress * 6.0;
            var ty = 0.65 + climbProgress * 1.45;
            traveler.position.set(tx, ty, 0);
            if (carryingRaft) {
              // Comically heavy raft perched on traveler's back, wobbling!
              raftGroup.position.set(tx - 0.3, ty + 1.55, 0);
              raftGroup.rotation.z = 0.25 + Math.sin(elapsed * (triedHeavyWalk ? 11 : 4)) * 0.14;
            }
          } else if (phase === 'walking_free') {
            climbProgress = Math.min(1, climbProgress + dt * 0.42);
            var fx = 4.2 + climbProgress * 6.2;
            var fy = 0.65 + climbProgress * 1.5 + Math.abs(Math.sin(elapsed * 8)) * 0.12;
            traveler.position.set(fx, fy, 0);
            var p2 = Math.floor(climbProgress * 100);
            document.getElementById('raft-pct').textContent = p2 + '%';
            document.getElementById('raft-bar').style.width = p2 + '%';
            if (climbProgress >= 1) {
              phase = 'done';
              ns.Audio.bell(264, 4.0);
              var isNew = ns.State.unlockCard('chiec-be-qua-song');
              showDharmaCard('chiec-be-qua-song', isNew);
              document.getElementById('raft-actions').innerHTML =
 '<button class="btn btn-secondary" id="btn-raft-replay">Chơi lại thí nghiệm Chiếc Bè</button>';
              document.getElementById('btn-raft-replay').addEventListener('click', mountRaft3D);
            }
          }
          ns.Three.animateAmbientParticles(fireflies, dt, elapsed);
        }
      });
    }

    if (activeLab === 'arrow') mountArrow3D();
    else if (activeLab === 'raft') mountRaft3D();
    else mountSalt3D();
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['choi-de-ngo'] = { mount: mount };
})(window);
