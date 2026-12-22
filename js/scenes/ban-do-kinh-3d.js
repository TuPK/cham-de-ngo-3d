(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};
  var INK = 0x3D2922;

  function toon(color, opts) {
    if (ns.Three && ns.Three.createToonMat) return ns.Three.createToonMat(color, opts);
    return new THREE.MeshStandardMaterial({ color: color, roughness: 0.65 });
  }
  function out(mesh, f, col) {
    if (ns.Three && ns.Three.addOutline) return ns.Three.addOutline(mesh, f || 1.05, col !== undefined ? col : INK);
    return null;
  }

  var COSMOLOGY_REALMS = [
    {
      id: 'dia-nguc',
      enterRealmId: 'dia-nguc',
      name: 'Cõi Địa Ngục (Bát Nhiệt & Bát Hàn)',
      subtitle: 'Hầm lửa A-tỳ • Băng ngục • Bồ Tát Địa Tạng',
      badge: 'Lục Đạo • Địa Ngục Đạo (Hạ Giới)',
      color: '#D94A38',
      pos: [0, -4.4, 5.2],
      hitRadius: 2.3,
      cam: { theta: 0.42, phi: 1.50, radius: 13.5, target: [0, -3.9, 4.4] },
      desc: 'Nằm sâu dưới lòng Nam Thiệm Bộ Châu là Bát Nhiệt Địa Ngục (8 tầng lửa nóng, sâu nhất là A-tỳ Địa Ngục) và Bát Hàn Địa Ngục (8 tầng băng giá). Bước vào thế giới này để tận mắt thấy hầm dung nham, băng ngục và Bồ Tát Địa Tạng cầm Tích Trượng & Minh Châu độ sinh.',
      route: 'dia-tang-dai-nguyen',
      gameTitle: '26. Ngọn Đèn Trong Hầm Tối',
      cardId: 'dia-tang-dai-nguyen'
    },
    {
      id: 'nga-quy',
      enterRealmId: 'nga-quy',
      name: 'Cõi Ngạ Quỷ (Quỷ Đói)',
      subtitle: 'Đất khô nứt • Thí Thực Cam Lồ',
      badge: 'Lục Đạo • Ngạ Quỷ Đạo (Hạ Giới)',
      color: '#6A9A84',
      pos: [4.8, -2.3, 3.2],
      hitRadius: 1.7,
      compactLabel: true,
      cam: { theta: 0.92, phi: 1.38, radius: 10.5, target: [4.6, -2.2, 3.0] },
      desc: 'Nằm trên thềm khô cằn dưới mặt đất — nơi chúng sinh mang tâm tham bỏn sẻn thường xuyên đói khát. Bước vào thế giới này để chứng kiến cảnh đất nứt, hình tượng Ngạ Quỷ và Bồ Tát rưới nước Cam Lồ hóa sinh suối sen.'
    },
    {
      id: 'suc-sinh',
      enterRealmId: 'suc-sinh',
      name: 'Cõi Súc Sinh (Rừng Nguyên Sinh)',
      subtitle: 'Rừng rậm • Lục Nha Bạch Tượng & Hươu Vàng',
      badge: 'Lục Đạo • Bàng Sinh Đạo',
      color: '#3A8E54',
      pos: [1.35, 0.72, 7.65],
      hitRadius: 1.1,
      compactLabel: true,
      cam: { theta: 0.42, phi: 0.92, radius: 8.5, target: [1.2, 0.65, 7.4] },
      desc: 'Cõi cộng cư cùng loài người nơi rừng núi, sông biển — đại diện cho tập khí si mê, bản năng sợ hãi nhưng vẫn ẩn tàng Phật tính. Bước vào rừng nguyên sinh gặp Lục Nha Bạch Tượng, Hươu Vàng và lan tỏa tâm Từ Bi (Metta).'
    },
    {
      id: 'a-tu-la',
      enterRealmId: 'a-tu-la',
      name: 'Cõi A-tu-la (Chiến Thần)',
      subtitle: 'Vách đá đỏ chân Tu Di • A-tu-la Vương',
      badge: 'Lục Đạo • A-tu-la Đạo',
      color: '#B83C38',
      pos: [-1.75, 0.85, 1.75],
      hitRadius: 1.25,
      compactLabel: true,
      cam: { theta: -0.78, phi: 1.04, radius: 9.8, target: [-1.5, 0.8, 1.5] },
      desc: 'Ẩn trong hang động vách đá đỏ dưới chân núi Tu Di — tuy phước báu gần như chư Thiên nhưng tâm sân hận, hiếu thắng luôn muốn tranh đấu. Bước vào đối diện A-tu-la Vương cầm kiếm lửa và vị thiền sư an nhiên bất động.'
    },
    {
      id: 'nam-thiem-bo-chau',
      enterRealmId: 'nam-thiem-bo-chau',
      name: 'Nam Thiệm Bộ Châu (Phương Nam • Cõi Người)',
      subtitle: 'Tuyết Sơn • Hồ A-nậu-đạt • Tứ Đại Hà • Đức Phật Thích Ca',
      badge: 'Tứ Đại Bộ Châu • Phương Nam (Nhân Đạo)',
      color: '#2F8F63',
      pos: [0, 0.9, 7.15],
      hitRadius: 1.75,
      cam: { theta: 0.18, phi: 0.94, radius: 10.5, target: [0, 0.75, 6.8] },
      desc: 'Châu lục phương Nam nơi loài người cư trú — có khổ vui đan xen nên là nơi thuận duyên nhất trong Tam Giới để chư Phật xuất thế. Bước vào ngắm dãy Tuyết Sơn, Hồ A-nậu-đạt, cây Bồ Đề và Đức Phật Thích Ca thuyết pháp.',
      route: 'canh-buom',
      gameTitle: '01. Hiệu Ứng Cánh Bướm',
      cardId: 'phap-cu-nhan-duyen'
    },
    {
      id: 'dong-thang-than-chau',
      enterRealmId: 'dong-thang-than-chau',
      name: 'Đông Thắng Thần Châu (Phương Đông)',
      subtitle: 'Bán nguyệt ngọc lục bảo • Cư dân an hòa',
      badge: 'Tứ Đại Bộ Châu • Phương Đông',
      color: '#3F9A84',
      pos: [7.05, 0.85, 0],
      hitRadius: 1.65,
      compactLabel: true,
      cam: { theta: 1.52, phi: 0.96, radius: 10.2, target: [6.8, 0.7, 0] },
      desc: 'Châu lục hình bán nguyệt ở phương Đông, phản chiếu mặt bạc núi Tu Di. Bước vào thế giới phương Đông với sắc ngọc bích dịu mát, bầu trời bình minh và cư dân tuệ giác an hòa.'
    },
    {
      id: 'tay-nguu-hoa-chau',
      enterRealmId: 'tay-nguu-hoa-chau',
      name: 'Tây Ngưu Hóa Châu (Phương Tây)',
      subtitle: 'Hình tròn hổ phách • Thảo nguyên & Mục đồng',
      badge: 'Tứ Đại Bộ Châu • Phương Tây',
      color: '#C27852',
      pos: [-7.05, 0.85, 0],
      hitRadius: 1.65,
      compactLabel: true,
      cam: { theta: -1.52, phi: 0.96, radius: 10.2, target: [-6.8, 0.7, 0] },
      desc: 'Châu lục hình tròn ở phương Tây, nhuộm sắc hồng ngọc của mặt tây núi Tu Di — trù phú trâu bò, châu báu và thảo nguyên hoàng hôn. Bước vào gặp thảo nguyên mênh mông cùng hình tượng mục đồng chăn trâu.'
    },
    {
      id: 'bac-cau-lo-chau',
      enterRealmId: 'bac-cau-lo-chau',
      name: 'Bắc Câu Lô Châu (Phương Bắc)',
      subtitle: 'Hình vuông ánh kim • Cây báu trù phú',
      badge: 'Tứ Đại Bộ Châu • Phương Bắc',
      color: '#C8A03A',
      pos: [0, 0.85, -7.05],
      hitRadius: 1.65,
      compactLabel: true,
      cam: { theta: 3.12, phi: 0.96, radius: 10.2, target: [0, 0.7, -6.8] },
      desc: 'Châu lục hình vuông ở phương Bắc — giàu sang nhất trong 4 châu, thọ mạng nghìn năm, cây cối tự sinh y phục. Nhưng vì quá an nhàn thiếu khổ đau nên khó phát tâm tu học giải thoát.'
    },
    {
      id: 'luc-duc-thien',
      enterRealmId: 'luc-duc-thien',
      name: 'Núi Tu Di & Lục Dục Thiên (6 Tầng Trời)',
      subtitle: 'Tứ Thiên Vương, Đao Lợi, Dạ Ma, Đâu Suất, Hóa Lạc, Tha Hóa',
      badge: 'Dục Giới • 6 Tầng Trời Dục (Lục Dục Thiên)',
      color: '#C88D2A',
      pos: [0, 5.2, 0],
      hitRadius: 2.5,
      cam: { theta: 0.56, phi: 1.04, radius: 15.0, target: [0, 4.8, 0] },
      desc: 'Núi Tu Di 4 mặt báu vươn lên giữa 7 dãy Núi Vàng và 7 Hương Hải. Đỉnh núi là cung trời Đao Lợi (Thiện Kiến Thành) của Vua Trời Đế Thích, bên trên là 4 tầng Không Cư Thiên gồm Đâu Suất Nội Viện của Bồ Tát Di Lặc.'
    },
    {
      id: 'sac-gioi',
      enterRealmId: 'sac-gioi',
      name: 'Sắc Giới (Tứ Thiền Thiên — 16/18 Cõi)',
      subtitle: 'Sơ Thiền • Nhị Thiền • Tam Thiền • Tứ Thiền & Ngũ Tịnh Cư',
      badge: 'Tam Giới • Sắc Giới (Rūpadhātu)',
      color: '#3A82C4',
      pos: [0, 11.8, 0],
      hitRadius: 2.2,
      cam: { theta: 0.52, phi: 1.02, radius: 16.5, target: [0, 11.6, 0] },
      desc: 'Chúng sinh đã ly dục nhờ chứng đắc Tứ Thiền hữu sắc: từ cõi Phạm Thiên (Sơ Thiền), Quang Âm Thiên (Nhị Thiền), Biến Tịnh (Tam Thiền) đến Quảng Quả và Ngũ Tịnh Cư Thiên. Bước vào điện mây pha lê chiêm ngưỡng Đại Phạm Thiên.'
    },
    {
      id: 'vo-sac-gioi',
      enterRealmId: 'vo-sac-gioi',
      name: 'Vô Sắc Giới & Cõi Hư Không (Tứ Không Thiên)',
      subtitle: 'Không Vô Biên • Thức Vô Biên • Vô Sở Hữu • Phi Tưởng Phi Phi Tưởng',
      badge: 'Tam Giới • Vô Sắc Giới (Arūpadhātu)',
      color: '#7B68C8',
      pos: [0, 16.0, 0],
      hitRadius: 2.1,
      cam: { theta: 0.45, phi: 0.98, radius: 14.5, target: [0, 15.8, 0] },
      desc: 'Bốn tầng đỉnh cao nhất trong Tam Giới, hoàn toàn không còn đất đai hay hình tướng vật chất — chỉ còn tâm thức vi tế trải rộng như hư không vô biên. Bước vào trải nghiệm không gian phi vật chất thuần ánh sáng.'
    },
    {
      id: 'anh-sang-bo-de',
      enterRealmId: 'anh-sang-bo-de',
      name: 'Thoát Tam Giới — Ánh Sáng Bồ Đề & Tứ Thánh',
      subtitle: 'Thanh Văn • Duyên Giác • Bồ Tát • Phật (Vượt Ngoài Luân Hồi)',
      badge: 'Xuất Thế Gian • Thập Pháp Giới & Bồ Đề Quang',
      color: '#D99B1C',
      pos: [0, 19.6, 0],
      hitRadius: 2.3,
      cam: { theta: 0.35, phi: 0.95, radius: 16.0, target: [0, 18.8, 0] },
      desc: 'Vượt qua 31 cõi Tam Giới (Dục – Sắc – Vô Sắc) là bầu trời rộng mở của Ánh Sáng Bồ Đề và Tứ Thánh Pháp Giới — nơi vô minh tan biến, trí tuệ và từ bi chiếu sáng vô biên không còn bị trói buộc bởi luân hồi.',
      route: 'bat-nha-tam-kinh',
      gameTitle: '38. Sắc Tức Thị Không',
      cardId: 'bat-nha-tam-kinh'
    },
    {
      id: 'tinh-do-cuc-lac',
      enterRealmId: 'tinh-do-cuc-lac',
      name: 'Cõi Tịnh Độ Cực Lạc (Phương Tây)',
      subtitle: 'Liên trì thất bảo • Tây Phương Tam Thánh',
      badge: 'Tịnh Độ Xuất Thế Gian • Kinh A Di Đà',
      color: '#D6638D',
      pos: [-19.5, 9.5, 0],
      hitRadius: 2.3,
      cam: { theta: -1.48, phi: 1.06, radius: 12.5, target: [-18.5, 9.2, 0] },
      desc: 'Nằm ngoài cõi Ta-bà về phương Tây trong bầu ánh sáng thanh tịnh, Cõi Cực Lạc (Sukhāvatī) trang nghiêm với ao sen thất bảo, nước tám công đức, lầu các vàng son và Tây Phương Tam Thánh (A Di Đà, Quán Thế Âm, Đại Thế Chí).',
      route: 'ao-sen-tinh-do',
      gameTitle: '34. Ao Sen Thất Bảo',
      cardId: 'tinh-do-ao-sen'
    },
    {
      id: 'tinh-luu-ly',
      enterRealmId: 'tinh-luu-ly',
      name: 'Cõi Tịnh Lưu Ly (Phương Đông)',
      subtitle: 'Bảo tháp ngọc lam • Phật Dược Sư & Nhật Nguyệt Quang',
      badge: 'Tịnh Độ Chữa Lành • Kinh Dược Sư',
      color: '#2B8AD6',
      pos: [19.5, 9.5, 0],
      hitRadius: 2.3,
      cam: { theta: 1.48, phi: 1.06, radius: 12.5, target: [18.5, 9.2, 0] },
      desc: 'Ở phương Đông là thế giới Tịnh Lưu Ly trong suốt như ngọc lam dưới ánh sáng Bồ Đề, nổi bật bảo tháp 5 tầng, Đức Phật Dược Sư cầm bình thuốc lưu ly cùng Nhật Quang & Nguyệt Quang Bồ Tát.',
      route: 'duoc-su-luu-ly',
      gameTitle: '30. Lưu Ly Quang Chữa Lành',
      cardId: 'duoc-su-luu-ly'
    }
  ];

  var OVERVIEW_CAM = { theta: 0.48, phi: 1.04, radius: 56.0, target: [0, 7.2, 0] };

  /* ==================== SOFT CHIBI STORYBOOK PROCEDURAL TEXTURES ==================== */
  function createBodhiSkyDomeTex() {
    var cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 512;
    var ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 512);
    // Warm butter-gold Bodhi zenith -> soft pastel sky -> sage horizon -> warm twilight underworld
    g.addColorStop(0.00, '#F5E4B2');
    g.addColorStop(0.18, '#EFE6C4');
    g.addColorStop(0.36, '#B8DFF0');
    g.addColorStop(0.52, '#C6E4E0');
    g.addColorStop(0.66, '#D6DDD4');
    g.addColorStop(0.82, '#6E585E');
    g.addColorStop(1.00, '#3A2830');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);

    // Gentle sunlit halo at zenith (non-glaring)
    var sunG = ctx.createRadialGradient(512, 34, 10, 512, 34, 340);
    sunG.addColorStop(0, 'rgba(255, 245, 200, 0.65)');
    sunG.addColorStop(0.5, 'rgba(255, 226, 150, 0.22)');
    sunG.addColorStop(1, 'rgba(255, 232, 175, 0)');
    ctx.fillStyle = sunG;
    ctx.fillRect(0, 0, 1024, 320);

    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createChibiMandalaOceanTex() {
    var cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 1024;
    var ctx = cv.getContext('2d');
    var cx = 512, cy = 512;

    var bg = ctx.createRadialGradient(cx, cy, 45, cx, cy, 512);
    bg.addColorStop(0.00, '#6AD6D8');
    bg.addColorStop(0.34, '#46B4CC');
    bg.addColorStop(0.64, '#2E92B8');
    bg.addColorStop(0.88, '#22729C');
    bg.addColorStop(1.00, '#1A5A82');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 1024);

    // Crisp storybook ripple rings & golden mandala compass
    for (var i = 0; i < 36; i++) {
      var r = 68 + i * 12;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = i < 18
        ? 'rgba(255, 250, 230, ' + (0.20 + (i % 3) * 0.06) + ')'
        : 'rgba(218, 246, 255, ' + (0.14 + (i % 2) * 0.06) + ')';
      ctx.lineWidth = i % 4 === 0 ? 3.0 : 1.4;
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(cx, cy);
    for (var a = 0; a < 16; a++) {
      ctx.rotate(Math.PI / 8);
      ctx.beginPath();
      ctx.moveTo(85, 0);
      ctx.lineTo(488, 0);
      ctx.strokeStyle = a % 4 === 0 ? 'rgba(255, 232, 152, 0.42)' : 'rgba(255, 244, 200, 0.14)';
      ctx.lineWidth = a % 4 === 0 ? 2.6 : 1.2;
      ctx.stroke();
    }
    ctx.restore();

    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createMeruCliffTex(baseHex, veinHex) {
    var cv = document.createElement('canvas');
    cv.width = 512; cv.height = 512;
    var ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, veinHex);
    g.addColorStop(0.32, baseHex);
    g.addColorStop(0.80, baseHex);
    g.addColorStop(1, '#4A3424');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    for (var y = 0; y < 512; y += 32) {
      ctx.fillStyle = y % 64 === 0 ? 'rgba(255,250,232,0.18)' : 'rgba(61,41,34,0.14)';
      ctx.fillRect(0, y, 512, 6);
      ctx.strokeStyle = 'rgba(255, 234, 166, 0.34)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y + 6);
      ctx.lineTo(512, y + 6);
      ctx.stroke();
    }
    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createBodhiMandalaTex(colCenter, colMid) {
    var cv = document.createElement('canvas');
    cv.width = 512; cv.height = 512;
    var ctx = cv.getContext('2d');
    var cx = 256, cy = 256;

    var rg = ctx.createRadialGradient(cx, cy, 10, cx, cy, 248);
    rg.addColorStop(0.0, colCenter);
    rg.addColorStop(0.45, colMid);
    rg.addColorStop(0.85, 'rgba(245, 208, 118, 0.16)');
    rg.addColorStop(1.0, 'rgba(255, 240, 195, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 512, 512);

    ctx.save();
    ctx.translate(cx, cy);
    for (var i = 0; i < 24; i++) {
      ctx.rotate(Math.PI / 12);
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.quadraticCurveTo(22, -148, 0, -208);
      ctx.quadraticCurveTo(-22, -148, 0, -82);
      ctx.strokeStyle = 'rgba(196, 134, 24, 0.72)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
    [82, 138, 208].forEach(function (r) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(186, 124, 18, 0.74)';
      ctx.lineWidth = r === 208 ? 3.2 : 1.8;
      ctx.stroke();
    });
    ctx.restore();

    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createBrightLabel(title, subtitle, accentHex) {
    var titleFont = '700 28px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
    var subFont = '500 19px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';

    var measCv = document.createElement('canvas');
    var mCtx = measCv.getContext('2d');
    mCtx.font = titleFont;
    var titleW = mCtx.measureText(title || '').width;
    var subW = 0;
    if (subtitle) {
      mCtx.font = subFont;
      subW = mCtx.measureText(subtitle).width;
    }

    var padX = 40;
    var margin = 12;
    var cardW = Math.max(280, Math.ceil(Math.max(titleW, subW)) + padX * 2);
    var cardH = subtitle ? 96 : 66;
    var logicalW = cardW + margin * 2;
    var logicalH = cardH + margin * 2;
    var dpr = 2;

    var cv = document.createElement('canvas');
    cv.width = logicalW * dpr;
    cv.height = logicalH * dpr;
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);

    ctx.save();
    ctx.shadowColor = 'rgba(61, 41, 34, 0.18)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = 'rgba(255, 251, 242, 0.96)';
    ctx.beginPath();
    var r = 24;
    var x = margin, y = margin, w = cardW, h = cardH;
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = accentHex || '#3D2922';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    var cx = logicalW / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#3B2822';
    ctx.font = titleFont;
    ctx.fillText(title, cx, subtitle ? (margin + 32) : (logicalH / 2), cardW - padX);

    if (subtitle) {
      ctx.fillStyle = '#6B5246';
      ctx.font = subFont;
      ctx.fillText(subtitle, cx, margin + 68, cardW - padX);
    }

    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    var worldH = subtitle ? 1.12 : 0.82;
    sp.scale.set(worldH * (logicalW / logicalH), worldH, 1);
    sp.renderOrder = 10;
    return sp;
  }

  /* ==================== CHIBI ARCHITECTURAL & LANDSCAPE HELPERS ==================== */
  function buildMountainRing(radius, baseHeight, width, segs, seed, mat) {
    var geo = new THREE.BufferGeometry();
    var verts = [];
    var indices = [];
    for (var i = 0; i <= segs; i++) {
      var ang = (i / segs) * Math.PI * 2;
      var ridge = 0.62 +
        0.26 * Math.sin(ang * (7 + seed * 2) + seed * 1.3) +
        0.16 * Math.sin(ang * (15 + seed * 2) + seed * 2.1);
      var h = Math.max(0.16, baseHeight * ridge);
      var rIn = radius - width * 0.56;
      var rOut = radius + width * 0.56;
      var rMid = radius + Math.sin(ang * 9 + seed) * width * 0.08;
      verts.push(Math.cos(ang) * rIn, 0, Math.sin(ang) * rIn);
      verts.push(Math.cos(ang) * rMid, h, Math.sin(ang) * rMid);
      verts.push(Math.cos(ang) * rOut, 0, Math.sin(ang) * rOut);
    }
    for (var j = 0; j < segs; j++) {
      var a = j * 3, b = a + 3;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
      indices.push(a + 1, a + 2, b + 1, b + 1, a + 2, b + 2);
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, mat);
  }

  function buildChibiPagoda(tiers, baseRadius, tierHeight, bodyColor, roofColor, glowColor) {
    var g = new THREE.Group();
    var bodyMat = toon(bodyColor, { steps: 3 });
    var roofMat = toon(roofColor, { steps: 3 });
    var pillarMat = toon(0xC23E2E, { steps: 2 });
    var glowMat = toon(glowColor || 0xFFE27C, { steps: 2, emissive: glowColor || 0xFFE27C, emissiveIntensity: 0.45 });
    var goldMat = toon(0xF0B832, { steps: 3 });

    var plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(baseRadius * 1.2, baseRadius * 1.38, tierHeight * 0.4, 12),
      toon(0xE8D6BC, { steps: 2 })
    );
    plinth.position.y = tierHeight * 0.2;
    out(plinth, 1.05, INK);
    g.add(plinth);

    var y = tierHeight * 0.4;
    for (var i = 0; i < tiers; i++) {
      var sc = Math.pow(0.82, i);
      var r = baseRadius * sc;
      var h = tierHeight * (0.98 - i * 0.05);

      var walls = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.74, r * 0.78, h * 0.72, 10), bodyMat);
      walls.position.y = y + h * 0.36;
      out(walls, 1.06, INK);
      g.add(walls);

      var win = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.76, r * 0.76, h * 0.26, 10), glowMat);
      win.position.y = y + h * 0.38;
      g.add(win);

      for (var c = 0; c < 4; c++) {
        var ca = (c / 4) * Math.PI * 2 + Math.PI / 4;
        var pil = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.09, h * 0.7, 6), pillarMat);
        pil.position.set(Math.cos(ca) * r * 0.86, y + h * 0.36, Math.sin(ca) * r * 0.86);
        g.add(pil);
      }

      var pts = [
        new THREE.Vector2(r * 0.16, h * 0.56),
        new THREE.Vector2(r * 0.74, h * 0.26),
        new THREE.Vector2(r * 1.28, h * 0.04),
        new THREE.Vector2(r * 1.44, h * 0.20),
        new THREE.Vector2(r * 0.80, 0)
      ];
      var roof = new THREE.Mesh(new THREE.LatheGeometry(pts, 8), roofMat);
      roof.position.y = y + h * 0.66;
      out(roof, 1.055, INK);
      g.add(roof);
      y += h * 0.92;
    }

    var spire = new THREE.Mesh(new THREE.ConeGeometry(baseRadius * 0.18, tierHeight * 1.05, 8), goldMat);
    spire.position.y = y + tierHeight * 0.45;
    out(spire, 1.09, INK);
    g.add(spire);
    return g;
  }

  function buildChibiTree(x, y, z, scale, leafColor) {
    var t = new THREE.Group();
    t.position.set(x, y, z);
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036 * scale, 0.062 * scale, 0.34 * scale, 8),
      toon(0xB47A52, { steps: 2 })
    );
    trunk.position.y = 0.17 * scale;
    out(trunk, 1.12, INK);
    t.add(trunk);

    var lCol = leafColor || 0x58B860;
    var lMat = toon(lCol, { steps: 3 });
    var outlineCol = new THREE.Color(lCol).multiplyScalar(0.42).getHex();
    [[0, 0.42, 0, 0.21], [-0.13, 0.35, 0.07, 0.15], [0.14, 0.36, -0.05, 0.15]].forEach(function (p) {
      var puff = new THREE.Mesh(new THREE.SphereGeometry(p[3] * scale, 10, 8), lMat);
      puff.scale.set(1.12, 0.88, 1.06);
      puff.position.set(p[0] * scale, p[1] * scale, p[2] * scale);
      out(puff, 1.08, outlineCol);
      t.add(puff);
    });
    return t;
  }

  function buildRiverTube(points, radius, colorHex) {
    var curve = new THREE.CatmullRomCurve3(points);
    var geo = new THREE.TubeGeometry(curve, 24, radius, 8, false);
    return new THREE.Mesh(geo, toon(colorHex, { steps: 2, emissive: colorHex, emissiveIntensity: 0.22 }));
  }

  function buildChibiCloudIsland(radius, cloudColor, trimColor, deckColor) {
    var g = new THREE.Group();
    var cloudMat = toon(cloudColor || 0xF5F2EC, { steps: 2 });
    var deckMat = toon(deckColor || 0x90D66E, { steps: 3 });
    var trimMat = toon(trimColor || 0xE8AE32, { steps: 2 });

    var center = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.90, radius * 0.62, 0.30, 22), deckMat);
    out(center, 1.04, INK);
    g.add(center);

    for (var i = 0; i < 9; i++) {
      var a = (i / 9) * Math.PI * 2;
      var puff = new THREE.Mesh(new THREE.SphereGeometry(radius * (0.32 + (i % 2) * 0.07), 12, 10), cloudMat);
      puff.scale.set(1.24, 0.56, 1.12);
      puff.position.set(Math.cos(a) * radius * 0.74, -0.08 + (i % 2) * 0.05, Math.sin(a) * radius * 0.74);
      out(puff, 1.055, 0x6E8494);
      g.add(puff);
    }

    var goldRim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.92, 0.042, 8, 42), trimMat);
    goldRim.rotation.x = Math.PI / 2;
    goldRim.position.y = 0.15;
    out(goldRim, 1.06, INK);
    g.add(goldRim);
    return g;
  }

  function buildLandscapeContinent(shapeType, size, landColor, mountainColor, isHumanWorld) {
    var g = new THREE.Group();
    var shape = new THREE.Shape();

    if (shapeType === 'semicircle') {
      shape.absarc(0, -size * 0.15, size * 0.98, 0, Math.PI, false);
      shape.quadraticCurveTo(0, size * 0.12, size * 0.98, -size * 0.15);
    } else if (shapeType === 'triangle') {
      shape.moveTo(0, size * 1.18);
      shape.bezierCurveTo(size * 1.05, size * 0.72, size * 1.15, -size * 0.35, size * 0.52, -size * 0.76);
      shape.quadraticCurveTo(0, -size * 1.05, -size * 0.52, -size * 0.76);
      shape.bezierCurveTo(-size * 1.15, -size * 0.35, -size * 1.05, size * 0.72, 0, size * 1.18);
    } else if (shapeType === 'circle') {
      shape.absarc(0, 0, size * 0.92, 0, Math.PI * 2, false);
    } else {
      var s = size * 0.82, rr = size * 0.22;
      shape.moveTo(-s + rr, -s);
      shape.lineTo(s - rr, -s);
      shape.quadraticCurveTo(s, -s, s, -s + rr);
      shape.lineTo(s, s - rr);
      shape.quadraticCurveTo(s, s, s - rr, s);
      shape.lineTo(-s + rr, s);
      shape.quadraticCurveTo(-s, s, -s, s - rr);
      shape.lineTo(-s, -s + rr);
      shape.quadraticCurveTo(-s, -s, -s + rr, -s);
    }

    var extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.26, bevelEnabled: true, bevelThickness: 0.10, bevelSize: 0.12, bevelSegments: 4
    });
    extrude.rotateX(-Math.PI / 2);

    var landMat = toon(landColor, { steps: 3 });
    var base = new THREE.Mesh(extrude, landMat);
    base.position.y = 0.04;
    out(base, 1.03, INK);
    g.add(base);

    // Warm Chibi sandy beach rim
    var shore = new THREE.Mesh(extrude, toon(0xF0D89C, { steps: 2 }));
    shore.scale.set(1.08, 0.48, 1.08);
    shore.position.y = 0.01;
    out(shore, 1.025, 0x7A6244);
    g.add(shore);

    var mtnMat = toon(mountainColor, { steps: 3 });
    var snowMat = toon(0xF5F8FC, { steps: 2 });

    if (isHumanWorld) {
      // Nam Thiệm Bộ Châu: Chibi Himalaya peaks, Anavatapta Lake, 4 Great Rivers, Chibi trees & golden temple
      var himalaya = [
        [-0.45, 0.30, -0.45, 0.36, 0.78],
        [0.0, 0.30, -0.58, 0.44, 0.98],
        [0.46, 0.30, -0.42, 0.35, 0.74],
        [-0.22, 0.30, -0.25, 0.28, 0.56],
        [0.24, 0.30, -0.22, 0.26, 0.52]
      ];
      himalaya.forEach(function (pk) {
        var cone = new THREE.Mesh(new THREE.ConeGeometry(pk[3], pk[4], 10), mtnMat);
        cone.position.set(pk[0], pk[1] + pk[4] * 0.46, pk[2]);
        out(cone, 1.06, INK);
        g.add(cone);
        var cap = new THREE.Mesh(new THREE.ConeGeometry(pk[3] * 0.44, pk[4] * 0.36, 10), snowMat);
        cap.position.set(pk[0], pk[1] + pk[4] * 0.78, pk[2]);
        g.add(cap);
      });

      var lake = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.25, 0.06, 20),
        toon(0x42C8E8, { steps: 2, emissive: 0x1A88B5, emissiveIntensity: 0.25 })
      );
      lake.position.set(0, 0.33, -0.14);
      g.add(lake);

      var rivers = [
        [new THREE.Vector3(0, 0.33, -0.12), new THREE.Vector3(0.28, 0.33, 0.28), new THREE.Vector3(0.42, 0.31, 0.72), new THREE.Vector3(0.32, 0.16, 1.05)],
        [new THREE.Vector3(0, 0.33, -0.12), new THREE.Vector3(-0.32, 0.33, 0.22), new THREE.Vector3(-0.55, 0.31, 0.56), new THREE.Vector3(-0.72, 0.16, 0.76)],
        [new THREE.Vector3(0, 0.33, -0.12), new THREE.Vector3(0.55, 0.33, -0.04), new THREE.Vector3(0.95, 0.28, 0.12), new THREE.Vector3(1.12, 0.16, 0.24)],
        [new THREE.Vector3(0, 0.33, -0.12), new THREE.Vector3(-0.58, 0.33, -0.18), new THREE.Vector3(-0.92, 0.28, -0.12), new THREE.Vector3(-1.08, 0.16, -0.02)]
      ];
      rivers.forEach(function (pts) {
        g.add(buildRiverTube(pts, 0.045, 0x42C0E8));
      });

      [
        [-0.65, 0.31, 0.18, 0.98, 0x46A85C], [-0.45, 0.31, 0.48, 0.88, 0xFFADC8], [-0.18, 0.31, 0.65, 0.82, 0x58BE68],
        [0.58, 0.31, 0.32, 0.94, 0x48AE5E], [0.72, 0.31, 0.05, 0.80, 0xFFE074], [0.16, 0.31, 0.68, 0.84, 0x58BE68]
      ].forEach(function (tr) {
        g.add(buildChibiTree(tr[0], tr[1], tr[2], tr[3], tr[4]));
      });

      // Sacred Bodhi tree
      g.add(buildChibiTree(-0.22, 0.31, 0.26, 1.48, 0x62CC72));

      var temple = buildChibiPagoda(2, 0.24, 0.24, 0xFFF4DC, 0xE59B28, 0xFFE27C);
      temple.position.set(0.08, 0.32, 0.28);
      g.add(temple);

      // Cute tiny Chibi chick welcoming on Nam Thiệm Bộ Châu
      if (ns.Sculpt && ns.Sculpt.buildChibiChick) {
        var tinyChick = ns.Sculpt.buildChibiChick(0.45);
        tinyChick.position.set(0.45, 0.32, 0.68);
        g.add(tinyChick);
      }
    } else {
      [[-0.32, 0.30, -0.22, 0.30, 0.58], [0.28, 0.30, -0.12, 0.24, 0.44], [0.02, 0.30, -0.34, 0.22, 0.42]].forEach(function (pk) {
        var cone = new THREE.Mesh(new THREE.ConeGeometry(pk[3], pk[4], 10), mtnMat);
        cone.position.set(pk[0], pk[1] + pk[4] * 0.45, pk[2]);
        out(cone, 1.06, INK);
        g.add(cone);
      });
      g.add(buildRiverTube([
        new THREE.Vector3(-0.18, 0.32, -0.18),
        new THREE.Vector3(0.08, 0.32, 0.16),
        new THREE.Vector3(0.32, 0.24, 0.68)
      ], 0.038, 0x48C2E8));
      g.add(buildChibiTree(-0.36, 0.31, 0.25, 0.92, 0x5EC474));
      g.add(buildChibiTree(0.38, 0.31, 0.22, 0.88, 0xFFB0C8));
      var shrine = buildChibiPagoda(1, 0.18, 0.20, 0xFFF2DC, mountainColor, 0xFFE29E);
      shrine.position.set(0.0, 0.32, 0.18);
      g.add(shrine);
    }

    // 2 Accompanying Chibi Sub-Continents (Bát Tiểu Châu)
    [-1, 1].forEach(function (side) {
      var sub = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.25, size * 0.32, 0.22, 14), landMat);
      sub.position.set(side * (size * 1.32), 0.11, side * 0.22);
      out(sub, 1.05, INK);
      g.add(sub);
      var subPk = new THREE.Mesh(new THREE.ConeGeometry(size * 0.16, 0.32, 8), mtnMat);
      subPk.position.set(side * (size * 1.32), 0.34, side * 0.22);
      out(subPk, 1.07, INK);
      g.add(subPk);
      g.add(buildChibiTree(side * (size * 1.32) + 0.12, 0.22, side * 0.22 + 0.08, 0.58, 0x58BE6A));
    });

    return g;
  }

  function mount(hudEl, opts) {
    var viewMode = 'universe';
    var activeFilter = 'all';
    var selectedItem = null;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0xC8E0EA);
    scene.fog = new THREE.FogExp2(0xD2E4EC, 0.0030);

    var camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 320);

    // Soft Pastel Chibi Bodhi Sky Dome
    var skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(160, 32, 24),
      new THREE.MeshBasicMaterial({ map: createBodhiSkyDomeTex(), side: THREE.BackSide, fog: false })
    );
    scene.add(skyDome);

    // Balanced Chibi Lighting Rig (comfortable & never glaring!)
    var hemi = new THREE.HemisphereLight(0xF0F4E8, 0x8A7866, 0.72);
    scene.add(hemi);
    var sunKey = new THREE.DirectionalLight(0xFFEBC8, 0.84);
    sunKey.position.set(22, 34, 24);
    scene.add(sunKey);
    var fillLight = new THREE.DirectionalLight(0x9ED0FA, 0.38);
    fillLight.position.set(-22, 16, -18);
    scene.add(fillLight);
    var hellGlowLight = new THREE.PointLight(0xFF5A24, 1.35, 16);
    hellGlowLight.position.set(0, -4.6, 5.2);
    scene.add(hellGlowLight);

    // Zoomed-out full panorama by default so the user sees all 14 realms before zooming in!
    var orbit = ns.Three.createOrbit(camera, {
      theta: OVERVIEW_CAM.theta,
      phi: OVERVIEW_CAM.phi,
      radius: OVERVIEW_CAM.radius,
      minRadius: 7.0,
      maxRadius: 62.0,
      minPhi: 0.24,
      maxPhi: 1.72,
      target: OVERVIEW_CAM.target.slice(),
      autoRotate: true,
      autoRotateSpeed: 0.036
    });

    var pickTargets = [];
    var animatedNodes = [];

    /* ==================== 1. HẠ GIỚI CHIBI: BÁT NHIỆT, BÁT HÀN & NGẠ QUỶ ==================== */
    var underworldGroup = new THREE.Group();
    scene.add(underworldGroup);

    var hotHellGroup = new THREE.Group();
    hotHellGroup.position.set(0, -4.6, 5.2);
    var obsidianMat = toon(0x463642, { steps: 3 });
    var lavaMat = toon(0xFF5A24, { steps: 2, emissive: 0xE8380A, emissiveIntensity: 0.55 });

    [
      { y: 1.4, r: 3.1, h: 0.58 },
      { y: 0.2, r: 2.4, h: 0.58 },
      { y: -1.0, r: 1.7, h: 0.68 }
    ].forEach(function (tier, ti) {
      var slab = new THREE.Mesh(new THREE.CylinderGeometry(tier.r, tier.r * 0.78, tier.h, 16), obsidianMat);
      slab.position.y = tier.y;
      out(slab, 1.04, INK);
      hotHellGroup.add(slab);
      var lavaPool = new THREE.Mesh(new THREE.CylinderGeometry(tier.r * 0.75, tier.r * 0.75, 0.08, 20), lavaMat);
      lavaPool.position.y = tier.y + tier.h * 0.5 + 0.01;
      hotHellGroup.add(lavaPool);

      for (var s = 0; s < 8; s++) {
        var sa = (s / 8) * Math.PI * 2 + ti * 0.4;
        var crag = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.92 + (s % 2) * 0.42, 7), obsidianMat);
        crag.position.set(Math.cos(sa) * (tier.r * 0.86), tier.y + 0.52, Math.sin(sa) * (tier.r * 0.86));
        out(crag, 1.07, INK);
        hotHellGroup.add(crag);
      }
    });

    hotHellGroup.add(buildRiverTube([
      new THREE.Vector3(-1.4, 1.75, 0.5),
      new THREE.Vector3(-0.3, 1.2, 1.2),
      new THREE.Vector3(0.6, 0.55, 0.8),
      new THREE.Vector3(0.1, -0.55, 0.2)
    ], 0.15, 0xFF6E28));
    var aviciGlow = ns.Three.createGlowSprite('#FF6A32', 4.6, 0.48);
    aviciGlow.position.set(0, -0.4, 0);
    hotHellGroup.add(aviciGlow);
    underworldGroup.add(hotHellGroup);

    // Bát Hàn Địa Ngục (Chibi pastel ice crystals)
    var coldHellGroup = new THREE.Group();
    coldHellGroup.position.set(-4.8, -3.9, 2.6);
    var iceMat = toon(0x7CCCF8, { steps: 3, emissive: 0x2674B8, emissiveIntensity: 0.22 });
    var iceBase = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 1.15, 0.72, 12), iceMat);
    out(iceBase, 1.045, 0x204A6E);
    coldHellGroup.add(iceBase);
    for (var ic = 0; ic < 9; ic++) {
      var ia = (ic / 9) * Math.PI * 2;
      var spire = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.12 + (ic % 3) * 0.38, 6), iceMat);
      spire.position.set(Math.cos(ia) * 1.25, 0.62, Math.sin(ia) * 1.25);
      out(spire, 1.07, 0x204A6E);
      coldHellGroup.add(spire);
    }
    underworldGroup.add(coldHellGroup);

    // Cõi Ngạ Quỷ (Chibi warm terracotta desert shelf + mint Cam Lồ oasis)
    var pretaGroup = new THREE.Group();
    pretaGroup.position.set(4.8, -2.5, 3.2);
    var desertSlab = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.38, 0.54, 14), toon(0xB48E68, { steps: 3 }));
    out(desertSlab, 1.045, INK);
    pretaGroup.add(desertSlab);
    for (var dr = 0; dr < 4; dr++) {
      var deadTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.68, 7), toon(0x6E503E, { steps: 2 }));
      deadTrunk.position.set(Math.cos(dr * 1.6) * 1.0, 0.52, Math.sin(dr * 1.6) * 0.9);
      deadTrunk.rotation.z = (dr % 2 === 0 ? 0.18 : -0.18);
      out(deadTrunk, 1.1, INK);
      pretaGroup.add(deadTrunk);
    }
    var pretaWisp = ns.Three.createGlowSprite('#66DEC8', 2.4, 0.42);
    pretaWisp.position.set(0, 0.85, 0);
    pretaGroup.add(pretaWisp);
    underworldGroup.add(pretaGroup);

    /* ==================== 2. BA TẦNG NỀN, ĐẠI DƯƠNG CHIBI, THẤT KIM SƠN & THIẾT VI SƠN ==================== */
    var meruGroup = new THREE.Group();
    scene.add(meruGroup);

    var windDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(9.4, 8.2, 0.48, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x8ED0E8, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
    );
    windDisc.position.y = -1.05;
    meruGroup.add(windDisc);

    var waterLayer = new THREE.Mesh(
      new THREE.CylinderGeometry(9.45, 9.1, 0.42, 48),
      toon(0x3694C2, { steps: 2, transparent: true, opacity: 0.88 })
    );
    waterLayer.position.y = -0.56;
    meruGroup.add(waterLayer);

    var goldLayer = new THREE.Mesh(
      new THREE.CylinderGeometry(9.65, 9.48, 0.26, 48),
      toon(0xE6AE38, { steps: 3 })
    );
    goldLayer.position.y = -0.24;
    out(goldLayer, 1.015, INK);
    meruGroup.add(goldLayer);

    var oceanDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(9.32, 9.32, 0.14, 64),
      toon(0xFFFFFF, { steps: 3, map: createChibiMandalaOceanTex() })
    );
    oceanDisc.position.y = -0.05;
    meruGroup.add(oceanDisc);

    // Thiết Vi Sơn (Chibi indigo-slate outer mountain wall)
    var ironWall = buildMountainRing(9.3, 0.90, 0.72, 84, 3, toon(0x52647C, { steps: 3 }));
    meruGroup.add(ironWall);

    // Thất Kim Sơn (7 Vibrant Golden Chibi Mountain Ranges)
    var goldMtnMat = toon(0xE8AE30, { steps: 3 });
    for (var km = 0; km < 7; km++) {
      var rKm = 2.05 + km * 0.48;
      var hKm = 0.96 - km * 0.09;
      var mRing = buildMountainRing(rKm, hKm, 0.28, 56, km + 1, goldMtnMat);
      mRing.position.y = 0.02;
      meruGroup.add(mRing);
    }

    /* ==================== 3. NÚI TU DI CHIBI, A-TU-LA & TỨ THIÊN VƯƠNG / ĐAO LỢI THIÊN ==================== */
    var meruProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(1.66, 0.0),
      new THREE.Vector2(1.52, 0.48),
      new THREE.Vector2(1.12, 1.32),
      new THREE.Vector2(0.98, 1.92),
      new THREE.Vector2(1.16, 2.65),
      new THREE.Vector2(1.42, 3.30),
      new THREE.Vector2(1.66, 3.92),
      new THREE.Vector2(1.80, 4.35),
      new THREE.Vector2(1.64, 4.42),
      new THREE.Vector2(0.0, 4.42)
    ];
    var meruGeo = new THREE.LatheGeometry(meruProfile, 4);
    meruGeo.rotateY(Math.PI / 4);
    var meruCore = new THREE.Mesh(meruGeo, toon(0xFFFFFF, { steps: 3, map: createMeruCliffTex('#D89C34', '#FFE89E') }));
    out(meruCore, 1.03, INK);
    meruGroup.add(meruCore);

    // Cõi A-tu-la (Chibi crimson-brown crags at base of Mount Meru)
    for (var as = 0; as < 4; as++) {
      var asAng = as * (Math.PI / 2) + Math.PI / 4;
      var crag = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 0), toon(0x9C3E36, { steps: 2 }));
      crag.position.set(Math.cos(asAng) * 1.60, 0.36, Math.sin(asAng) * 1.60);
      out(crag, 1.07, INK);
      meruGroup.add(crag);
    }

    // 4 Jewel Faces of Mount Meru (East Silver, South Lapis, West Ruby, North Gold)
    [
      { ang: 0, base: '#D8E6F4', vein: '#F5FAFF' },
      { ang: Math.PI / 2, base: '#2476DA', vein: '#8CD0FF' },
      { ang: Math.PI, base: '#D44256', vein: '#FFA8B6' },
      { ang: -Math.PI / 2, base: '#E8B228', vein: '#FFF0A0' }
    ].forEach(function (f) {
      var plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.20, 2.65, 1.56),
        toon(0xFFFFFF, { steps: 3, map: createMeruCliffTex(f.base, f.vein) })
      );
      plate.position.set(Math.cos(f.ang) * 0.94, 2.75, Math.sin(f.ang) * 0.94);
      plate.rotation.y = -f.ang;
      plate.rotation.z = Math.cos(f.ang) * 0.14;
      plate.rotation.x = Math.sin(f.ang) * -0.14;
      out(plate, 1.04, INK);
      meruGroup.add(plate);
    });

    // 4 Stepped Chibi Terraces + 4 Heavenly King Pavilions
    [
      { y: 1.05, r: 1.48 },
      { y: 2.08, r: 1.28 },
      { y: 3.05, r: 1.52 },
      { y: 4.05, r: 1.80 }
    ].forEach(function (tr, idx) {
      var ledge = new THREE.Mesh(new THREE.CylinderGeometry(tr.r, tr.r * 0.94, 0.18, 4), toon(0xF0BA44, { steps: 2 }));
      ledge.rotation.y = Math.PI / 4;
      ledge.position.y = tr.y;
      out(ledge, 1.035, INK);
      meruGroup.add(ledge);

      if (idx === 2) {
        var kingRoofs = [0xDCE8F4, 0x2E80E0, 0xD44038, 0xE8AA24];
        for (var k = 0; k < 4; k++) {
          var ka = k * (Math.PI / 2);
          var gate = buildChibiPagoda(1, 0.22, 0.22, 0xFFF4DC, kingRoofs[k], 0xFFE296);
          gate.position.set(Math.cos(ka) * 1.20, tr.y + 0.08, Math.sin(ka) * 1.20);
          meruGroup.add(gate);
        }
      }
    });

    // Summit: Đao Lợi Thiên (Thiện Kiến Thành)
    var summitDeck = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 1.80, 0.22, 28), toon(0xF0C050, { steps: 3 }));
    summitDeck.position.y = 4.42;
    out(summitDeck, 1.03, INK);
    meruGroup.add(summitDeck);

    var summitLotus = ns.Three.createLotusMesh(1.42, 0xF596B6);
    summitLotus.position.y = 4.54;
    meruGroup.add(summitLotus);

    var peakPalace = buildChibiPagoda(3, 0.64, 0.52, 0xFFF4DC, 0xE59E22, 0xFFDC7A);
    peakPalace.position.y = 4.6;
    meruGroup.add(peakPalace);

    for (var dl = 0; dl < 4; dl++) {
      var da = dl * (Math.PI / 2) + Math.PI / 4;
      meruGroup.add(buildChibiTree(Math.cos(da) * 1.36, 4.52, Math.sin(da) * 1.36, 0.78, dl % 2 === 0 ? 0x62C872 : 0xFFAEC8));
    }

    // Cute Chibi Orbiting Sun & Moon with rosy faces!
    var sunMoonPivot = new THREE.Group();
    sunMoonPivot.position.y = 2.65;
    meruGroup.add(sunMoonPivot);

    var sunFace = ns.Three.createChibiFaceTexture ? ns.Three.createChibiFaceTexture({ mood: 'happy', skinColor: 0xFFD452, blushColor: '#FF8A65' }) : null;
    var sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 20, 18),
      sunFace ? toon(0xFFFFFF, { steps: 2, map: sunFace, emissive: 0xFFB820, emissiveIntensity: 0.25 }) : toon(0xFFD452, { steps: 2 })
    );
    sunMesh.position.set(3.55, 0.22, 0);
    out(sunMesh, 1.07, 0xA85812);
    sunMoonPivot.add(sunMesh);
    var sunGlow = ns.Three.createGlowSprite('#FFC848', 2.4, 0.55);
    sunGlow.position.copy(sunMesh.position);
    sunMoonPivot.add(sunGlow);

    var moonFace = ns.Three.createChibiFaceTexture ? ns.Three.createChibiFaceTexture({ mood: 'serene', skinColor: 0xDCEEFF, blushColor: '#FFB8CE' }) : null;
    var moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 18),
      moonFace ? toon(0xFFFFFF, { steps: 2, map: moonFace, emissive: 0x8CC4F8, emissiveIntensity: 0.2 }) : toon(0xDCEEFF, { steps: 2 })
    );
    moonMesh.position.set(-3.55, -0.1, 0);
    out(moonMesh, 1.07, 0x3A587C);
    sunMoonPivot.add(moonMesh);
    var moonGlow = ns.Three.createGlowSprite('#8CC6FF', 1.9, 0.48);
    moonGlow.position.copy(moonMesh.position);
    sunMoonPivot.add(moonGlow);

    /* ==================== 4. TỨ ĐẠI BỘ CHÂU CHIBI ==================== */
    var eastCont = buildLandscapeContinent('semicircle', 1.02, 0x5EC0A4, 0x72C8B4, false);
    eastCont.position.set(7.05, 0, 0);
    eastCont.rotation.y = -Math.PI / 2;
    meruGroup.add(eastCont);

    var southCont = buildLandscapeContinent('triangle', 1.18, 0x5CC26E, 0x6A8682, true);
    southCont.position.set(0, 0, 7.15);
    meruGroup.add(southCont);

    var humanRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.70, 0.045, 10, 48),
      new THREE.MeshBasicMaterial({ color: 0x38B878, transparent: true, opacity: 0.78 })
    );
    humanRing.rotation.x = Math.PI / 2;
    humanRing.position.set(0, 0.08, 7.15);
    meruGroup.add(humanRing);

    var westCont = buildLandscapeContinent('circle', 0.98, 0xD28E68, 0xBA6852, false);
    westCont.position.set(-7.05, 0, 0);
    meruGroup.add(westCont);

    var northCont = buildLandscapeContinent('square', 1.0, 0xDEB854, 0xC49430, false);
    northCont.position.set(0, 0, -7.05);
    meruGroup.add(northCont);

    /* ==================== 5. 4 TẦNG KHÔNG CƯ THIÊN CHIBI ==================== */
    var celestialHeavens = [
      { y: 6.4, r: 2.30, cloudCol: 0xF5F2EC, roofCol: 0xE5A230, deckCol: 0x9AD878, tiers: 2 },
      { y: 7.45, r: 2.50, cloudCol: 0xFAF0DC, roofCol: 0xE59620, deckCol: 0xF0D27C, tiers: 3 },
      { y: 8.5, r: 2.15, cloudCol: 0xFAEAF0, roofCol: 0xE06A94, deckCol: 0xF5B8CE, tiers: 2 },
      { y: 9.45, r: 2.00, cloudCol: 0xE8F2FA, roofCol: 0x5294DF, deckCol: 0xA8D4F5, tiers: 2 }
    ];
    var cloudHeavensGroup = new THREE.Group();
    scene.add(cloudHeavensGroup);
    celestialHeavens.forEach(function (hv, idx) {
      var isl = buildChibiCloudIsland(hv.r, hv.cloudCol, hv.roofCol, hv.deckCol);
      isl.position.y = hv.y;
      var pav = buildChibiPagoda(hv.tiers, 0.38 + (idx === 1 ? 0.1 : 0), 0.32, 0xFFF5E2, hv.roofCol, hv.roofCol);
      pav.position.y = 0.14;
      isl.add(pav);
      cloudHeavensGroup.add(isl);
    });

    /* ==================== 6. SẮC GIỚI & VÔ SẮC GIỚI CHIBI ==================== */
    var axisBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.32, 18.5, 24),
      new THREE.MeshBasicMaterial({ color: 0xF5C852, transparent: true, opacity: 0.18 })
    );
    axisBeam.position.y = 11.2;
    scene.add(axisBeam);

    var sacRings = [];
    [
      { y: 10.6, r: 4.8, col: 0x4298DF, palaces: 3 },
      { y: 11.6, r: 4.2, col: 0x58ACE8, palaces: 3 },
      { y: 12.6, r: 3.6, col: 0x6EBDF2, palaces: 3 },
      { y: 13.7, r: 3.0, col: 0x8CCCF8, palaces: 5 }
    ].forEach(function (st) {
      var grp = new THREE.Group();
      grp.position.y = st.y;
      var ring = new THREE.Mesh(new THREE.TorusGeometry(st.r, 0.065, 12, 72), toon(st.col, { steps: 2 }));
      ring.rotation.x = Math.PI / 2;
      out(ring, 1.03, 0x265682);
      grp.add(ring);

      for (var p = 0; p < st.palaces; p++) {
        var pa = (p / st.palaces) * Math.PI * 2;
        var miniCloud = buildChibiCloudIsland(0.58, 0xECF6FC, st.col, 0xC8E8FC);
        miniCloud.position.set(Math.cos(pa) * st.r, 0, Math.sin(pa) * st.r);
        var miniStupa = buildChibiPagoda(1, 0.18, 0.22, 0xFFFBF2, st.col, st.col);
        miniStupa.position.y = 0.14;
        miniCloud.add(miniStupa);
        grp.add(miniCloud);
      }
      scene.add(grp);
      sacRings.push(grp);
    });

    var voSacRings = [];
    var voSacColors = [0x7A5CE0, 0x588EE6, 0x9C84E8, 0xE5C464];
    for (var vr = 0; vr < 4; vr++) {
      var rV = 2.65 - vr * 0.36;
      var vRing = new THREE.Mesh(
        new THREE.TorusGeometry(rV, 0.055, 12, 64),
        toon(voSacColors[vr], { steps: 2, transparent: true, opacity: 0.82 })
      );
      vRing.rotation.x = Math.PI / 2;
      vRing.position.y = 14.9 + vr * 0.72;
      scene.add(vRing);
      voSacRings.push(vRing);
    }

    /* ==================== 7. ÁNH SÁNG BỒ ĐỀ & TỨ THÁNH CHIBI ==================== */
    var bodhiGroup = new THREE.Group();
    bodhiGroup.position.y = 19.2;
    scene.add(bodhiGroup);

    var bodhiMandala = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 11.5),
      new THREE.MeshBasicMaterial({
        map: createBodhiMandalaTex('rgba(255,246,214,0.88)', 'rgba(245,204,104,0.40)'),
        transparent: true, depthWrite: false, side: THREE.DoubleSide
      })
    );
    bodhiMandala.rotation.x = Math.PI / 2;
    bodhiGroup.add(bodhiMandala);

    var rayCone = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 8.8, 7.5, 32, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xF5D278, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false })
    );
    rayCone.position.y = -3.4;
    bodhiGroup.add(rayCone);

    var bodhiCrownLotus = ns.Three.createLotusMesh(1.88, 0xF5C858);
    bodhiCrownLotus.position.y = 0.25;
    bodhiGroup.add(bodhiCrownLotus);
    var bodhiCoreGlow = ns.Three.createGlowSprite('#F5CE62', 7.2, 0.58);
    bodhiCoreGlow.position.y = 0.8;
    bodhiGroup.add(bodhiCoreGlow);

    function addUniverseSculpt(role, parent, x, y, z, scale) {
      var st = ns.Sculpt.buildBuddhaStatue({ role: role, scale: scale });
      st.group.position.set(x, y, z);
      parent.add(st.group);
      return st;
    }
    addUniverseSculpt('shakyamuni', bodhiGroup, 0, 0.35, 0, 0.88);
    addUniverseSculpt('diatang', hotHellGroup, 0, 1.72, 0, 0.58);
    addUniverseSculpt('guanyin', pretaGroup, 0, 0.28, 0, 0.50);
    addUniverseSculpt('deva', meruGroup, 0, 5.15, 0, 0.48);

    var nobleCols = [0xE8BA88, 0x78CCA2, 0xF5A4C0, 0xF5C854];
    for (var nf = 0; nf < 4; nf++) {
      var na = nf * (Math.PI / 2) + Math.PI / 4;
      var nobleLotus = ns.Three.createLotusMesh(0.78, nobleCols[nf]);
      nobleLotus.position.set(Math.cos(na) * 3.8, -0.1, Math.sin(na) * 3.8);
      bodhiGroup.add(nobleLotus);
    }

    /* ==================== 8. HAI CÕI TỊNH ĐỘ CHIBI: CỰC LẠC (TÂY) & TỊNH LƯU LY (ĐÔNG) ==================== */
    var westGroup = new THREE.Group();
    westGroup.position.set(-19.5, 9.5, 0);
    westGroup.add(buildChibiCloudIsland(2.9, 0xFCE8F0, 0xE5A438, 0xF5B8CE));
    var westPond = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.12, 32), toon(0x42B8CE, { steps: 2 }));
    westPond.position.y = 0.16;
    westGroup.add(westPond);
    var westPavilion = buildChibiPagoda(3, 0.90, 0.68, 0xFFF2F6, 0xE5A028, 0xFF9AC2);
    westPavilion.position.set(0, 0.22, -0.35);
    westGroup.add(westPavilion);
    westGroup.add(buildChibiTree(-1.85, 0.16, 0.55, 0.95, 0xFFA2C4));
    westGroup.add(buildChibiTree(1.85, 0.16, 0.55, 0.95, 0xFFE074));
    var westLotus = ns.Three.createLotusMesh(1.05, 0xF284AE);
    westLotus.position.set(0, 0.24, 1.15);
    westGroup.add(westLotus);
    var westBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 7.6),
      new THREE.MeshBasicMaterial({
        map: createBodhiMandalaTex('rgba(255,204,224,0.68)', 'rgba(245,198,125,0.24)'),
        transparent: true, depthWrite: false, side: THREE.DoubleSide
      })
    );
    westBackdrop.position.set(0, 1.6, -1.6);
    westGroup.add(westBackdrop);
    addUniverseSculpt('amitabha', westGroup, 0, 0.26, 0.95, 0.60);
    scene.add(westGroup);

    var eastGroup = new THREE.Group();
    eastGroup.position.set(19.5, 9.5, 0);
    eastGroup.add(buildChibiCloudIsland(2.9, 0xE4F4FC, 0x3894E0, 0x8ED4F8));
    var eastCrystalDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.12, 24), toon(0x46B8F2, { steps: 2 }));
    eastCrystalDeck.position.y = 0.16;
    eastGroup.add(eastCrystalDeck);
    var eastPagoda = buildChibiPagoda(5, 0.80, 0.56, 0xE8F6FF, 0x2272D0, 0x76D4FF);
    eastPagoda.position.y = 0.22;
    eastGroup.add(eastPagoda);
    eastGroup.add(buildChibiTree(-1.85, 0.16, 0.55, 0.95, 0x58C4A8));
    eastGroup.add(buildChibiTree(1.85, 0.16, 0.55, 0.95, 0x7ED4F8));
    var eastBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 7.6),
      new THREE.MeshBasicMaterial({
        map: createBodhiMandalaTex('rgba(150,214,252,0.68)', 'rgba(118,186,245,0.24)'),
        transparent: true, depthWrite: false, side: THREE.DoubleSide
      })
    );
    eastBackdrop.position.set(0, 1.6, -1.6);
    eastGroup.add(eastBackdrop);
    addUniverseSculpt('medicine_buddha', eastGroup, 0, 0.26, 0.95, 0.60);
    scene.add(eastGroup);

    // Drifting marshmallow Chibi sky clouds around the cosmic panorama
    var skyClouds = [];
    for (var scIdx = 0; scIdx < 10; scIdx++) {
      var cl = ns.Three.createCloudMesh();
      var cla = (scIdx / 10) * Math.PI * 2;
      var clRad = 24.5 + (scIdx % 3) * 4.5;
      cl.position.set(Math.cos(cla) * clRad, 3.5 + (scIdx % 4) * 4.2, Math.sin(cla) * clRad);
      cl.scale.setScalar(1.35 + (scIdx % 3) * 0.4);
      scene.add(cl);
      skyClouds.push({ mesh: cl, ang: cla, rad: clRad });
    }

    // Clickable Cosmology Landmark Beacons + High-Contrast Chibi Labels
    COSMOLOGY_REALMS.forEach(function (rm) {
      var hit = new THREE.Mesh(
        new THREE.SphereGeometry(rm.hitRadius || 2.1, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(rm.pos[0], rm.pos[1], rm.pos[2]);
      hit.userData = { kind: 'realm', realm: rm, title: '✨ ' + rm.name };
      scene.add(hit);
      pickTargets.push(hit);

      if (rm.compactLabel) {
        var pRing = new THREE.Mesh(
          new THREE.TorusGeometry((rm.hitRadius || 1.4) * 0.55, 0.036, 8, 32),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(rm.color), transparent: true, opacity: 0.78 })
        );
        pRing.rotation.x = Math.PI / 2;
        pRing.position.set(rm.pos[0], rm.pos[1] + 0.05, rm.pos[2]);
        scene.add(pRing);

        var compactLbl = createBrightLabel(rm.name.split(' (')[0], '', rm.color);
        compactLbl.scale.multiplyScalar(0.82);
        compactLbl.position.set(rm.pos[0], rm.pos[1] + 1.5, rm.pos[2]);
        scene.add(compactLbl);
      } else {
        var lbl = createBrightLabel(rm.name.split(' (')[0], rm.subtitle, rm.color);
        lbl.position.set(rm.pos[0], rm.pos[1] + (rm.id === 'dia-nguc' ? 2.5 : 2.9), rm.pos[2]);
        scene.add(lbl);
      }
    });

    /* ==================== 9. 19 NGÔI SAO KINH ĐIỂN CHIBI (TIỂU THỪA -> ĐẠI THỪA) ==================== */
    var groups = ns.Data.sutraMapGroups || [];
    var unlocked = ns.State.get().unlockedCards || [];
    var tieuThuaList = [];
    var daiThuaList = [];

    groups.forEach(function (g) {
      g.entries.forEach(function (e) {
        var entry = Object.assign({}, e, {
          vehicle: g.vehicle,
          vehicleLabel: g.vehicleLabel,
          groupName: g.name,
          paliSanskrit: g.paliSanskrit,
          color: g.color
        });
        if (g.vehicle === 'tieu-thua') tieuThuaList.push(entry);
        else daiThuaList.push(entry);
      });
    });

    var trackTT = new THREE.Mesh(
      new THREE.TorusGeometry(12.2, 0.05, 10, 96),
      new THREE.MeshBasicMaterial({ color: 0x38A870, transparent: true, opacity: 0.52 })
    );
    trackTT.rotation.x = Math.PI / 2;
    trackTT.position.y = 3.2;
    scene.add(trackTT);

    var trackDT = new THREE.Mesh(
      new THREE.TorusGeometry(16.0, 0.055, 10, 112),
      new THREE.MeshBasicMaterial({ color: 0xE09C28, transparent: true, opacity: 0.52 })
    );
    trackDT.rotation.x = Math.PI / 2;
    trackDT.position.y = 11.4;
    scene.add(trackDT);

    function spawnSutraStars(list, radius, yBase, isMahayana) {
      var prevVec = null, firstVec = null;
      list.forEach(function (item, idx) {
        var ang = (idx / list.length) * Math.PI * 2 + (isMahayana ? 0.25 : 0.12);
        var x = Math.cos(ang) * radius;
        var z = Math.sin(ang) * radius;
        var y = yBase + Math.sin(idx * 1.7) * 0.6;
        var isDone = unlocked.indexOf(item.cardId) !== -1;
        var col = new THREE.Color(item.color);

        var starGroup = new THREE.Group();
        starGroup.position.set(x, y, z);

        var coreGeo = isMahayana
          ? new THREE.OctahedronGeometry(isDone ? 0.64 : 0.52, 1)
          : new THREE.IcosahedronGeometry(isDone ? 0.58 : 0.48, 1);
        var core = new THREE.Mesh(
          coreGeo,
          toon(col, { steps: 2, emissive: col, emissiveIntensity: isDone ? 0.32 : 0.14 })
        );
        out(core, 1.09, INK);
        starGroup.add(core);

        var ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.80, 0.04, 8, 32),
          new THREE.MeshBasicMaterial({ color: isDone ? 0x38B878 : col, transparent: true, opacity: 0.85 })
        );
        ring.rotation.x = Math.PI / 2.4;
        starGroup.add(ring);

        var halo = ns.Three.createGlowSprite(item.color, isDone ? 2.5 : 1.8, isDone ? 0.45 : 0.26);
        starGroup.add(halo);

        var hit = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 10), new THREE.MeshBasicMaterial({ visible: false }));
        hit.userData = {
          kind: 'sutra', sutra: item, pos: [x, y, z], angle: ang,
          title: (isDone ? '✓ ' : '✦ ') + item.sutraName
        };
        starGroup.add(hit);
        pickTargets.push(hit);

        scene.add(starGroup);
        animatedNodes.push({ group: starGroup, core: core, ring: ring, baseY: y, phase: idx * 0.85 });

        var curVec = new THREE.Vector3(x, y, z);
        if (!firstVec) firstVec = curVec;
        if (prevVec) {
          scene.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([prevVec, curVec]),
            new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.36 })
          ));
        }
        prevVec = curVec;
      });
      if (prevVec && firstVec) {
        scene.add(new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([prevVec, firstVec]),
          new THREE.LineBasicMaterial({ color: isMahayana ? 0xE09C28 : 0x38A870, transparent: true, opacity: 0.36 })
        ));
      }
    }

    spawnSutraStars(tieuThuaList, 12.2, 3.2, false);
    spawnSutraStars(daiThuaList, 16.0, 11.4, true);

    var motes = ns.Three.createAmbientParticles(140, 46, '#F2C248');
    scene.add(motes);

    /* ==================== HUD RENDERING (UNIVERSE DEFAULT + LIST TOGGLE) ==================== */
    var hoverLabel = document.getElementById('hover-label');
    var dom = ns.Three.getDomElement();

    function renderHUD() {
      var st = ns.State.get();
      var openIds = st.unlockedCards || [];
      var totalEntries = tieuThuaList.length + daiThuaList.length;
      var openEntries = openIds.length;

      var narrationPillHtml = (viewMode === 'universe' && ns.Audio.narrationButtonHtml)
        ? ns.Audio.narrationButtonHtml('vu-tru-tong-quan')
        : '';

      var topRowHtml =
        '<div class="scene-top-row">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<button class="hud-btn hud-interactive" id="btn-map-back">← Sảnh Thiền</button>' +
            '<button class="hud-btn hud-interactive" id="btn-map-karma">☸️ Bánh Xe Nhân Quả & Luân Hồi</button>' +
            '<div class="subtabs hud-interactive" id="map-mode-switch">' +
              '<button class="subtab-btn' + (viewMode === 'universe' ? ' active' : '') + '" data-mode="universe">☀️ Vũ Trụ Kinh Điển</button>' +
              '<button class="subtab-btn' + (viewMode === 'list' ? ' active' : '') + '" data-mode="list">📋 Dạng Danh Sách (' + openEntries + '/' + totalEntries + ')</button>' +
            '</div>' +
            narrationPillHtml +
          '</div>' +
        '</div>';

      if (viewMode === 'universe') {
        var inspectorHtml = '';
        if (selectedItem) {
          if (selectedItem.kind === 'sutra') {
            var s = selectedItem.sutra;
            var isDone = openIds.indexOf(s.cardId) !== -1;
            var badgeCls = s.vehicle === 'tieu-thua' ? 'veh-badge tieu-thua' : 'veh-badge dai-thua';
            inspectorHtml =
              '<div class="universe-inspector glass-card hud-interactive">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                  '<span class="' + badgeCls + '">' + s.vehicleLabel + '</span>' +
                  '<button class="hud-btn" id="btn-close-insp" style="padding:3px 9px;font-size:0.75rem">✕</button>' +
                '</div>' +
                '<h3 style="font-family:var(--font-serif);font-size:1.22rem;margin-top:6px">' + s.sutraName + '</h3>' +
                '<div style="font-size:0.76rem;color:var(--ink-soft);font-style:italic">' + s.groupName + ' • ' + s.paliSanskrit + '</div>' +
                '<p style="font-size:0.84rem;color:var(--ink-muted);margin:8px 0 10px;line-height:1.45">' + s.core + '</p>' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;font-size:0.8rem">' +
                  '<span>🎮 <strong>' + s.gameTitle + '</strong></span>' +
                  (isDone ? '<span class="done-tag">✓ Đã ngộ</span>' : '<span class="pending-tag">Chưa mở</span>') +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:7px">' +
                  '<button class="btn btn-primary" id="btn-insp-play" style="width:100%">Bước vào trải nghiệm →</button>' +
                  '<button class="hud-btn" id="btn-insp-read" style="width:100%;justify-content:center">📖 Đọc giảng giải chuyên sâu</button>' +
                '</div>' +
              '</div>';
          } else {
            var rm = selectedItem.realm;
            var realmDef = ns.Scenes && ns.Scenes['coi-the-gioi'] && ns.Scenes['coi-the-gioi'].REALMS
              ? ns.Scenes['coi-the-gioi'].REALMS[rm.enterRealmId || rm.id]
              : null;
            var artPreviewHtml = realmDef
              ? '<div class="inspector-art-preview">' +
                  '<img src="' + realmDef.bgArt + '" alt="' + rm.name + '" />' +
                  (realmDef.heroArtThumb ? '<img class="realm-char-thumb" src="' + realmDef.heroArtThumb + '" alt="' + realmDef.characterTitle + '" />' : '') +
                '</div>'
              : '';
            inspectorHtml =
              '<div class="universe-inspector glass-card hud-interactive">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                  '<span class="veh-badge dai-thua">' + rm.badge + '</span>' +
                  '<button class="hud-btn" id="btn-close-insp" style="padding:3px 9px;font-size:0.75rem">✕</button>' +
                '</div>' +
                artPreviewHtml +
                '<h3 style="font-family:var(--font-serif);font-size:1.18rem;margin-top:8px">' + rm.name + '</h3>' +
                '<div style="font-size:0.76rem;color:var(--accent);font-weight:600;margin-top:2px">' + rm.subtitle + '</div>' +
                '<p style="font-size:0.82rem;color:var(--ink-muted);margin:7px 0 10px;line-height:1.48">' + rm.desc + '</p>' +
                '<div style="display:flex;flex-direction:column;gap:7px">' +
                  '<button class="btn btn-primary" id="btn-enter-realm" style="width:100%">🚪 Bước vào thế giới này →</button>' +
                  '<button class="hud-btn" id="btn-insp-karma" style="width:100%;justify-content:center">☸️ Xem Nhân Quả & Luân Hồi cõi này</button>' +
                  (rm.cardId ? '<button class="hud-btn" id="btn-insp-read-realm" style="width:100%;justify-content:center">📖 Đọc giảng giải &amp; Sách PDF kinh này</button>' : '') +
                  (rm.route ? '<button class="hud-btn" id="btn-insp-play" style="width:100%;justify-content:center">🎮 Trải nghiệm ' + rm.gameTitle + '</button>' : '') +
                '</div>' +
                '<div style="font-size:0.71rem;color:var(--ink-soft);margin-top:6px;text-align:center">Mẹo: Bấm nút trên hoặc bấm lần nữa vào cõi đang chọn để bước vào trang thế giới riêng</div>' +
              '</div>';
          }
        } else {
          inspectorHtml =
            '<div class="universe-legend glass-card hud-interactive">' +
              '<div style="font-weight:700;font-size:0.84rem;margin-bottom:5px">☀️ Vũ Trụ 14 Cõi Giới & Ánh Sáng Bồ Đề</div>' +
              '<p style="font-size:0.78rem;color:var(--ink-muted);line-height:1.48">Bấm 1 lần vào bất kỳ cõi nào (Địa Ngục, Ngạ Quỷ, Súc Sinh, A-tu-la, Tứ Đại Bộ Châu, 6 Tầng Trời, Sắc/Vô Sắc, Tịnh Độ...) để <strong>phóng gần</strong>. Bấm <strong>Bước vào thế giới này</strong> (hoặc bấm lần nữa) để mở trang riêng của từng phương!</p>' +
              '<div class="legend-dots">' +
                '<span><i style="background:#D94A38"></i> Hạ Giới: Địa Ngục (Bát Nhiệt/Bát Hàn), Ngạ Quỷ & A-tu-la</span>' +
                '<span><i style="background:#2F8F63"></i> Tứ Đại Bộ Châu (Đông–Tây–Nam–Bắc) & Súc Sinh</span>' +
                '<span><i style="background:#D99B1C"></i> Lục Dục Thiên, Sắc/Vô Sắc, Tịnh Độ & Ánh Sáng Bồ Đề</span>' +
              '</div>' +
            '</div>';
        }

        hudEl.innerHTML =
          topRowHtml +
          inspectorHtml +
          '<div class="universe-bottom-bar hud-interactive">' +
            '<button class="hud-btn" data-cam="all">☀️ Toàn cảnh</button>' +
            '<button class="hud-btn" data-cam="dia-nguc">🔥 Địa Ngục</button>' +
            '<button class="hud-btn" data-cam="nga-quy">🏜️ Ngạ Quỷ</button>' +
            '<button class="hud-btn" data-cam="a-tu-la">⚔️ A-tu-la</button>' +
            '<button class="hud-btn" data-cam="nam-thiem-bo-chau">🌿 Tứ Châu</button>' +
            '<button class="hud-btn" data-cam="luc-duc-thien">🏔️ Tu Di</button>' +
            '<button class="hud-btn" data-cam="sac-gioi">☁️ Sắc Giới</button>' +
            '<button class="hud-btn" data-cam="vo-sac-gioi">🌌 Vô Sắc</button>' +
            '<button class="hud-btn" data-cam="anh-sang-bo-de">✨ Bồ Đề</button>' +
            '<button class="hud-btn" data-cam="tinh-do-cuc-lac">🌸 Cực Lạc</button>' +
            '<button class="hud-btn" data-cam="tinh-luu-ly">💠 Lưu Ly</button>' +
          '</div>';

        bindCommonEvents();

        var closeBtn = document.getElementById('btn-close-insp');
        if (closeBtn) closeBtn.addEventListener('click', function () { selectedItem = null; renderHUD(); });

        var enterRealmBtn = document.getElementById('btn-enter-realm');
        if (enterRealmBtn && selectedItem && selectedItem.kind === 'realm') {
          enterRealmBtn.addEventListener('click', function () {
            ns.Audio.bell(220, 2.8);
            ns.App.navigate('coi-the-gioi', { realmId: selectedItem.realm.enterRealmId || selectedItem.realm.id });
          });
        }

        var inspKarmaBtn = document.getElementById('btn-insp-karma');
        if (inspKarmaBtn && selectedItem && selectedItem.kind === 'realm') {
          inspKarmaBtn.addEventListener('click', function () {
            ns.Audio.chime();
            ns.App.navigate('banh-xe-luan-hoi', { focusRealm: selectedItem.realm.id });
          });
        }

        var playBtn = document.getElementById('btn-insp-play');
        if (playBtn && selectedItem) {
          playBtn.addEventListener('click', function () {
            ns.Audio.chime();
            if (selectedItem.kind === 'sutra') {
              var s = selectedItem.sutra;
              ns.App.navigate(s.route, s.opts);
            } else if (selectedItem.realm && selectedItem.realm.route) {
              ns.App.navigate(selectedItem.realm.route);
            }
          });
        }

        var readBtn = document.getElementById('btn-insp-read');
        if (readBtn && selectedItem && selectedItem.kind === 'sutra') {
          readBtn.addEventListener('click', function () {
            ns.Audio.wood();
            if (ns.SutraReader) ns.SutraReader.open(selectedItem.sutra.cardId, 'overview');
          });
        }

        var readRealmBtn = document.getElementById('btn-insp-read-realm');
        if (readRealmBtn && selectedItem && selectedItem.kind === 'realm' && selectedItem.realm.cardId) {
          readRealmBtn.addEventListener('click', function () {
            ns.Audio.wood();
            if (ns.SutraReader) ns.SutraReader.open(selectedItem.realm.cardId, 'overview');
          });
        }

        hudEl.querySelectorAll('.universe-bottom-bar .hud-btn').forEach(function (b) {
          b.addEventListener('click', function () {
            var preset = b.getAttribute('data-cam');
            ns.Audio.wood();
            orbit.state.autoRotate = (preset === 'all');
            if (preset === 'all') {
              selectedItem = null;
              orbit.flyTo({ theta: OVERVIEW_CAM.theta, phi: OVERVIEW_CAM.phi, radius: OVERVIEW_CAM.radius, target: OVERVIEW_CAM.target.slice() });
              renderHUD();
              return;
            }
            var found = COSMOLOGY_REALMS.find(function (r) { return r.id === preset; });
            if (found) {
              selectedItem = { kind: 'realm', realm: found };
              orbit.flyTo(found.cam);
              renderHUD();
            }
          });
        });
      } else {
        var sectionsHtml = groups.map(function (g) {
          if (activeFilter === 'tieu-thua' && g.vehicle !== 'tieu-thua') return '';
          if (activeFilter === 'dai-thua' && g.vehicle !== 'dai-thua') return '';
          var filteredEntries = g.entries.filter(function (e) {
            var isDone = openIds.indexOf(e.cardId) !== -1;
            if (activeFilter === 'unlocked') return isDone;
            if (activeFilter === 'locked') return !isDone;
            return true;
          });
          if (filteredEntries.length === 0) return '';
          var entriesHtml = filteredEntries.map(function (e) {
            var isDone = openIds.indexOf(e.cardId) !== -1;
            return '<div class="sutra-entry' + (isDone ? ' done' : '') + '">' +
              '<div class="sutra-entry-head">' +
                '<strong>' + e.sutraName + '</strong>' +
                (isDone ? '<span class="done-tag">✓ Đã ngộ</span>' : '<span class="pending-tag">Chưa mở</span>') +
              '</div>' +
              '<p class="sutra-entry-core">' + e.core + '</p>' +
              '<div class="sutra-entry-foot">' +
                '<span class="sutra-game-name">🎮 ' + e.gameTitle + '</span>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  '<button class="hud-btn sutra-read-btn" data-card-id="' + e.cardId + '" style="padding:6px 11px;font-size:0.8rem">📖 Giảng giải</button>' +
                  '<button class="btn btn-primary sutra-play-btn" data-route="' + e.route + '" data-lab="' + (e.opts && e.opts.lab ? e.opts.lab : '') + '">Trải nghiệm →</button>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('');
          var badgeCls = g.vehicle === 'tieu-thua' ? 'veh-badge tieu-thua' : 'veh-badge dai-thua';
          return '<div class="sutra-group-card" style="border-left:4px solid ' + g.color + '">' +
            '<div class="sutra-group-top"><div><span class="' + badgeCls + '">' + g.vehicleLabel + '</span><h3>' + g.name + '</h3><div class="sutra-pali">' + g.paliSanskrit + '</div></div></div>' +
            '<p class="sutra-group-summary">' + g.summary + '</p>' +
            '<div class="sutra-entries-list">' + entriesHtml + '</div>' +
          '</div>';
        }).join('');

        hudEl.innerHTML =
          topRowHtml +
          '<div class="sutra-map-panel glass-card hud-interactive">' +
            '<div class="sutra-map-header">' +
              '<div>' +
                '<h2 style="font-family:var(--font-serif);font-size:1.45rem">Bản Đồ Kinh Điển: Tiểu Thừa → Đại Thừa</h2>' +
                '<p style="font-size:0.85rem;color:var(--ink-muted);margin-top:2px">14 hệ kinh điển cốt lõi (5 Bộ Nikāya/A-hàm & 9 Hệ Đại Thừa) — mỗi kinh gắn liền một thế giới tương tác.</p>' +
              '</div>' +
              '<div class="subtabs" id="map-filters">' +
                '<button class="subtab-btn' + (activeFilter === 'all' ? ' active' : '') + '" data-f="all">Tất cả (' + totalEntries + ')</button>' +
                '<button class="subtab-btn' + (activeFilter === 'tieu-thua' ? ' active' : '') + '" data-f="tieu-thua">🌿 Tiểu Thừa (' + tieuThuaList.length + ')</button>' +
                '<button class="subtab-btn' + (activeFilter === 'dai-thua' ? ' active' : '') + '" data-f="dai-thua">🪷 Đại Thừa (' + daiThuaList.length + ')</button>' +
                '<button class="subtab-btn' + (activeFilter === 'locked' ? ' active' : '') + '" data-f="locked">Chưa ngộ</button>' +
                '<button class="subtab-btn' + (activeFilter === 'unlocked' ? ' active' : '') + '" data-f="unlocked">Đã ngộ (' + openEntries + ')</button>' +
              '</div>' +
            '</div>' +
            '<div class="sutra-map-grid">' + (sectionsHtml.trim() || '<p style="color:var(--ink-muted)">Không có kinh nào khớp bộ lọc.</p>') + '</div>' +
          '</div>';

        bindCommonEvents();

        hudEl.querySelectorAll('#map-filters .subtab-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeFilter = btn.getAttribute('data-f');
            ns.Audio.wood();
            renderHUD();
          });
        });
        hudEl.querySelectorAll('.sutra-read-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            ns.Audio.wood();
            var cardId = btn.getAttribute('data-card-id');
            if (ns.SutraReader) ns.SutraReader.open(cardId, 'overview');
          });
        });
        hudEl.querySelectorAll('.sutra-play-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            ns.Audio.chime();
            var route = btn.getAttribute('data-route');
            var lab = btn.getAttribute('data-lab');
            ns.App.navigate(route, lab ? { lab: lab } : undefined);
          });
        });
      }
    }

    function bindCommonEvents() {
      document.getElementById('btn-map-back').addEventListener('click', function () {
        ns.Audio.wood();
        ns.App.navigate('hub');
      });
      var mapKarmaBtn = document.getElementById('btn-map-karma');
      if (mapKarmaBtn) {
        mapKarmaBtn.addEventListener('click', function () {
          ns.Audio.chime();
          ns.App.navigate('banh-xe-luan-hoi', selectedItem && selectedItem.kind === 'realm' ? { focusRealm: selectedItem.realm.id } : undefined);
        });
      }
      var narrBtn = document.getElementById('btn-narration-play');
      if (narrBtn && ns.Audio.toggleNarration) {
        narrBtn.addEventListener('click', function () {
          ns.Audio.toggleNarration('vu-tru-tong-quan');
        });
      }
      hudEl.querySelectorAll('#map-mode-switch .subtab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.getAttribute('data-mode');
          if (next === viewMode) return;
          viewMode = next;
          if (next !== 'universe' && ns.Audio.stopNarration) {
            ns.Audio.stopNarration();
          }
          ns.Audio.chime();
          renderHUD();
        });
      });
    }

    function onPointerMove(e) {
      if (viewMode !== 'universe') { hoverLabel.style.display = 'none'; return; }
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0) {
        var ud = hits[0].object.userData;
        dom.style.cursor = 'pointer';
        hoverLabel.style.display = 'block';
        hoverLabel.style.left = e.clientX + 'px';
        hoverLabel.style.top = e.clientY + 'px';
        var isSameRealm = ud.kind === 'realm' && selectedItem && selectedItem.kind === 'realm' && selectedItem.realm.id === ud.realm.id;
        hoverLabel.textContent = isSameRealm
          ? (ud.title + ' — Bấm lần nữa để bước vào thế giới →')
          : (ud.title + ' — Bấm để phóng gần & xem chi tiết');
      } else {
        dom.style.cursor = 'grab';
        hoverLabel.style.display = 'none';
      }
    }

    function onClick(e) {
      if (viewMode !== 'universe' || orbit.wasDrag()) return;
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0) {
        var ud = hits[0].object.userData;
        orbit.state.autoRotate = false;
        if (ud.kind === 'sutra') {
          ns.Audio.chime();
          selectedItem = { kind: 'sutra', sutra: ud.sutra };
          orbit.flyTo({ target: ud.pos, radius: 8.5, theta: ud.angle + 0.55, phi: 1.05 });
          renderHUD();
        } else if (ud.kind === 'realm') {
          if (selectedItem && selectedItem.kind === 'realm' && selectedItem.realm.id === ud.realm.id) {
            ns.Audio.bell(220, 2.8);
            ns.App.navigate('coi-the-gioi', { realmId: ud.realm.enterRealmId || ud.realm.id });
            return;
          }
          ns.Audio.chime();
          selectedItem = { kind: 'realm', realm: ud.realm };
          orbit.flyTo(ud.realm.cam);
          renderHUD();
        }
      }
    }

    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('click', onClick);

    // Keep full zoomed-out panorama on entry; if returning from a realm, show its info card without zooming in
    if (opts && opts.focusRealm) {
      var focusObj = COSMOLOGY_REALMS.find(function (r) { return r.id === opts.focusRealm; });
      if (focusObj) {
        selectedItem = { kind: 'realm', realm: focusObj };
      }
    }

    renderHUD();

    var unsubNarration = ns.Audio.onNarrationStateChange
      ? ns.Audio.onNarrationStateChange(function () {
          ns.Audio.syncNarrationButton(document.getElementById('btn-narration-play'), 'vu-tru-tong-quan');
        })
      : function () {};

    ns.Three.setActiveController({
      scene: scene,
      camera: camera,
      orbit: orbit,
      onThemeChange: function () {},
      update: function (dt, elapsed) {
        sunMoonPivot.rotation.y = elapsed * 0.26;
        summitLotus.rotation.y = elapsed * 0.16;
        bodhiCrownLotus.rotation.y = elapsed * 0.12;
        bodhiMandala.rotation.z = elapsed * 0.05;
        westLotus.rotation.y = elapsed * 0.22;
        westBackdrop.lookAt(camera.position);
        eastBackdrop.lookAt(camera.position);
        humanRing.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.05);
        aviciGlow.scale.setScalar(4.4 + Math.sin(elapsed * 3.1) * 0.40);

        sacRings.forEach(function (rg, i) { rg.rotation.y = elapsed * (0.06 + i * 0.02); });
        voSacRings.forEach(function (rg, i) { rg.rotation.z = -elapsed * (0.07 + i * 0.02); });

        skyClouds.forEach(function (sc) {
          sc.ang += dt * 0.012;
          sc.mesh.position.x = Math.cos(sc.ang) * sc.rad;
          sc.mesh.position.z = Math.sin(sc.ang) * sc.rad;
        });

        animatedNodes.forEach(function (n) {
          n.group.position.y = n.baseY + Math.sin(elapsed * 1.5 + n.phase) * 0.15;
          n.core.rotation.y += dt * 0.68;
          n.ring.rotation.z += dt * 0.4;
        });

        ns.Three.animateAmbientParticles(motes, dt, elapsed);
      },
      cleanup: function () {
        unsubNarration();
        if (ns.Audio.stopNarration) ns.Audio.stopNarration('vu-tru-tong-quan');
        dom.removeEventListener('pointermove', onPointerMove);
        dom.removeEventListener('click', onClick);
        hoverLabel.style.display = 'none';
      }
    });

    if (viewMode === 'universe' && ns.Audio.playNarration) {
      ns.Audio.playNarration('vu-tru-tong-quan', { restart: true });
    }
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['ban-do-kinh'] = { mount: mount };
})(window);
