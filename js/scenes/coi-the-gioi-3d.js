(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  /* ==================== 14 CANONICAL REALMS: RICH 3D CASTS + SYMBOLIC CANONICAL COLORS ==================== */
  var REALMS = {
 'dia-nguc': {
      id: 'dia-nguc',
      name: 'Cõi Địa Ngục (Bát Nhiệt & Bát Hàn)',
      subtitle: 'Hạ Giới • Lục Đạo Luân Hồi (Sân Hận & Nghiệp Nặng)',
      badge: 'Lục Đạo • 1/6 Địa Ngục',
      accent: '#FF5A2E',
      skyTop: '#12060A', skyMid: '#2E0E12', skyBot: '#0F0508', fog: 0x1D090C,
      hemiSky: 0x6284B8, hemiGround: 0x6A1A10, sunColor: 0xFF9458, sunInt: 1.0,
      bgArt: './assets/art/bg_dia_nguc.jpg',
      heroArtThumb: './assets/art/char_diatang.png',
      heroRole: 'diatang',
      heroTag: 'Bồ Tát Địa Tạng Vương',
      terrain: { plateauRadius: 8.2, mountainHeight: 14.5, lowColor: 0x1E0E10, midColor: 0x361616, highColor: 0x4E1E1A, peakColor: 0x8A281A, roughness: 0.9, flatShading: true },
      characterTitle: 'Bồ Tát Địa Tạng Vương, Ngục Tốt & Chúng Sinh Bát Nhiệt – Bát Hàn',
      characterDesc: 'Bên phải rực lửa đỏ đen là Bát Nhiệt Địa Ngục, bên trái lạnh buốt xanh băng là Bát Hàn Địa Ngục, có Ngục Tốt cầm đinh ba và chúng sinh chịu khổ. Ở giữa, Bồ Tát Địa Tạng tỏa kim quang cứu độ: khi tâm sân hận lắng xuống, nghiệp ngục liền hóa sen vàng.',
      actionLabel: '✨ Thắp Minh Châu Địa Tạng',
      actionDoneMsg: 'Ánh sáng Minh Châu bừng tỏa — xiềng xích nghiệp lực hóa thành đài sen vàng ấm áp.',
      sutraRoute: 'dia-tang-dai-nguyen',
      sutraTitle: '16. Ngọn Đèn Trong Hầm Tối',
      neighbors: ['nga-quy', 'nam-thiem-bo-chau', 'anh-sang-bo-de']
    },
 'nga-quy': {
      id: 'nga-quy',
      name: 'Cõi Ngạ Quỷ (Preta)',
      subtitle: 'Hạ Giới • Lục Đạo Luân Hồi (Tham Lam & Đói Khát)',
      badge: 'Lục Đạo • 2/6 Ngạ Quỷ',
      accent: '#42C8B8',
      skyTop: '#3B2B22', skyMid: '#6E523D', skyBot: '#2E2018', fog: 0x563F30,
      hemiSky: 0xB89A7E, hemiGround: 0x3A2A1E, sunColor: 0xDFB484, sunInt: 1.05,
      bgArt: './assets/art/bg_nga_quy.jpg',
      heroArtThumb: './assets/art/char_guanyin.png',
      heroRole: 'guanyin',
      heroTag: 'Bồ Tát Quán Thế Âm (Bình Cam Lồ)',
      terrain: { plateauRadius: 8.4, mountainHeight: 12.5, lowColor: 0x5E4A3A, midColor: 0x7D624C, highColor: 0x6B523E, peakColor: 0x9E8268, roughness: 0.95, flatShading: true },
      characterTitle: 'Bồ Tát Quán Thế Âm & Đàn Ngạ Quỷ Khát Nước Cam Lồ',
      characterDesc: 'Sắc đất xám úa khô cằn biểu trưng cho lòng tham vô đáy: các Ngạ Quỷ thân gầy, cổ nhỏ như kim, bụng lớn đang vươn tay khao khát. Đối lập hoàn toàn là sắc trắng ngọc lam thanh lương từ Bình Cam Lồ của Bồ Tát Quán Thế Âm.',
      actionLabel: '💧 Rưới Cam Lồ Thí Thực',
      actionDoneMsg: 'Nước Cam Lồ hóa giải cơn khát — mặt đất nứt nẻ bừng lên dòng suối sen xanh mát.',
      sutraRoute: 'choi-de-ngo',
      sutraTitle: '01A. Hạt Muối & Lòng Rộng',
      neighbors: ['dia-nguc', 'suc-sinh', 'nam-thiem-bo-chau']
    },
 'suc-sinh': {
      id: 'suc-sinh',
      name: 'Cõi Súc Sinh (Tiryagyoni)',
      subtitle: 'Rừng Rậm & Thác Ngọc • Lục Đạo Luân Hồi (Bản Năng & Si Mê)',
      badge: 'Lục Đạo • 3/6 Súc Sinh',
      accent: '#2E9E5E',
      skyTop: '#96DCBE', skyMid: '#D8F2E0', skyBot: '#6AA87E', fog: 0xC2E6CE,
      hemiSky: 0xE6FFF0, hemiGround: 0x2F6B42, sunColor: 0xFFF2C2, sunInt: 1.45,
      bgArt: './assets/art/bg_suc_sinh.jpg',
      heroArtThumb: './assets/art/char_elephant_deer.png',
      heroRole: 'elephant_deer',
      heroTag: 'Lục Nha Bạch Tượng & Hươu Vàng',
      terrain: { plateauRadius: 9.2, mountainHeight: 13.5, lowColor: 0x2A6E40, midColor: 0x3E8E54, highColor: 0x356A48, peakColor: 0x76A888, roughness: 0.82 },
      characterTitle: 'Lục Nha Bạch Tượng, Hươu Vàng, Sư Tử & Muôn Loài Rừng Xanh',
      characterDesc: 'Sắc xanh lục nguyên sinh của đại ngàn và thác nước ngọc bích bao bọc muôn loài (Voi Trắng sáu ngà, Hươu Vàng Kinh Bổn Sanh, Sư Tử, Trâu rừng và đàn Hạc trắng) — nhắc nhớ hạt giống Từ Bi và Phật tánh hiện hữu trong mọi sinh linh.',
      actionLabel: '🌿 Lan Tỏa Tâm Từ Bi (Metta)',
      actionDoneMsg: 'Vòng sóng Từ Bi lan tỏa khắp rừng xanh — muôn loài cùng quy tụ trong sự bình an.',
      sutraRoute: 'vong-song-tu-bi',
      sutraTitle: '08. Vòng Sóng Từ Bi',
      neighbors: ['nga-quy', 'a-tu-la', 'nam-thiem-bo-chau']
    },
 'a-tu-la': {
      id: 'a-tu-la',
      name: 'Cõi A-tu-la (Asura)',
      subtitle: 'Chân Núi Tu Di • Lục Đạo Luân Hồi (Đố Kỵ & Hiếu Thắng)',
      badge: 'Lục Đạo • 4/6 A-tu-la',
      accent: '#E03E2E',
      skyTop: '#8C221A', skyMid: '#B83C28', skyBot: '#240E10', fog: 0x6A221C,
      hemiSky: 0xFF8C66, hemiGround: 0x2E0E0E, sunColor: 0xFF7244, sunInt: 1.35,
      bgArt: './assets/art/bg_a_tu_la.jpg',
      heroArtThumb: './assets/art/char_asura.png',
      heroRole: 'asura',
      heroTag: 'A-tu-la Vương Bốn Tay',
      sideRoles: [{ role: 'shakyamuni', x: 5.8, z: 1.2, scale: 0.78, tag: 'Đức Phật (Ánh Tỉnh Thức)' }],
      terrain: { plateauRadius: 8.4, mountainHeight: 15.5, lowColor: 0x3A1412, midColor: 0x6E221A, highColor: 0x982E22, peakColor: 0xCC4A32, roughness: 0.86, flatShading: true },
      characterTitle: 'A-tu-la Vương, Đội Quân Chiến Thần & Ánh Tỉnh Thức',
      characterDesc: 'Sắc đỏ chiến hỏa và vách đá đồng đen biểu trưng cho tâm sân hận, hiếu thắng của A-tu-la Vương cùng đội quân chiến thần cầm giáo. Đối lập bên cạnh là vầng kim quang tĩnh lặng của Đức Phật nhắc nhở buông gươm tranh đấu.',
      actionLabel: '🕊️ Hạ Kiếm Quán Tâm Sân',
      actionDoneMsg: 'Khí nóng sân hận lắng dịu — ánh sáng thanh tịnh chiếu xuống thành quách bên biển.',
      sutraRoute: 'choi-de-ngo',
      sutraTitle: '01B. Mũi Tên Thứ Hai',
      neighbors: ['suc-sinh', 'nam-thiem-bo-chau', 'luc-duc-thien']
    },
 'nam-thiem-bo-chau': {
      id: 'nam-thiem-bo-chau',
      name: 'Nam Thiệm Bộ Châu (Phương Nam)',
      subtitle: 'Mặt Lưu Ly Xanh • Tuyết Sơn, Hồ A-nậu-đạt, Tứ Đại Hà & Cây Bồ Đề',
      badge: 'Lục Đạo • 5/6 Nhân Gian (Phương Nam)',
      accent: '#2684D6',
      skyTop: '#4A9EE8', skyMid: '#B8E0FA', skyBot: '#DCEEE2', fog: 0xCBE2F2,
      hemiSky: 0xD8F0FF, hemiGround: 0x3C7A52, sunColor: 0xFFF4D4, sunInt: 1.5,
      bgArt: './assets/art/bg_nam_thiem_bo_chau.jpg',
      heroArtThumb: './assets/art/char_shakyamuni.png',
      heroRole: 'shakyamuni',
      heroTag: 'Đức Phật Thích Ca Mâu Ni',
      terrain: { plateauRadius: 9.5, mountainHeight: 17.0, lowColor: 0x3B8A56, midColor: 0x529E66, highColor: 0x5A747A, peakColor: 0xFFFFFF, roughness: 0.78 },
      characterTitle: 'Đức Phật Thích Ca, Tăng Đoàn (5 Tỳ-kheo) & Cư Sĩ Nhân Gian',
      characterDesc: 'Bầu trời xanh lưu ly phản chiếu mặt Nam Núi Tu Di, núi tuyết trắng Himalaya và 4 dòng sông lớn. Dưới gốc Bồ Đề, Đức Phật Thích Ca thuyết pháp cho Tăng đoàn y vàng nghệ và cư sĩ nhân gian — nơi thuận duyên nhất để giác ngộ.',
      actionLabel: '🪷 Quán Niệm Dưới Gốc Bồ Đề',
      actionDoneMsg: 'Lá Bồ Đề vàng nhẹ rơi — ánh sáng tỉnh thức lan tỏa khắp dòng sông và núi non nhân gian.',
      sutraRoute: 'chuyen-phap-luan',
      sutraTitle: '06. Bánh Xe Chuyển Pháp Luân',
      neighbors: ['dong-thang-than-chau', 'tay-nguu-hoa-chau', 'bac-cau-lo-chau', 'luc-duc-thien']
    },
 'dong-thang-than-chau': {
      id: 'dong-thang-than-chau',
      name: 'Đông Thắng Thần Châu (Phương Đông)',
      subtitle: 'Mặt Bạch Ngân (Bạc Trắng) • Đảo Bán Nguyệt & Ngọc Bích',
      badge: 'Tứ Đại Bộ Châu • Phương Đông',
      accent: '#46B2A8',
      skyTop: '#DCEFF2', skyMid: '#F4FCFC', skyBot: '#C0E2E2', fog: 0xE2F4F4,
      hemiSky: 0xFFFFFF, hemiGround: 0x529E96, sunColor: 0xF2FCFF, sunInt: 1.45,
      bgArt: './assets/art/bg_suc_sinh.jpg',
      heroArtThumb: './assets/art/char_deva.png',
      heroRole: 'deva',
      heroTag: 'Bậc Hiền Trí Phương Đông',
      terrain: { plateauRadius: 9.2, mountainHeight: 12.5, lowColor: 0x4EA8A0, midColor: 0x72C4BC, highColor: 0xB8DCE0, peakColor: 0xFFFFFF, roughness: 0.65, metalness: 0.18 },
      characterTitle: 'Hiền Giả & Cư Dân Áo Trắng Bạc Phương Đông',
      characterDesc: 'Nhuộm sắc Bạch Ngân tinh khôi từ mặt Đông Núi Tu Di hòa cùng ngọc bích dịu mát. Cư dân áo trắng bạc sống điềm đạm, quân bình và đàm đạo dưới cổng bán nguyệt thanh hòa.',
      actionLabel: '🌙 Chiếu Ánh Bạc Phương Đông',
      actionDoneMsg: 'Ánh bạc tinh khôi từ mặt Đông Núi Tu Di lan tỏa mặt hồ bán nguyệt tĩnh lặng.',
      sutraRoute: 'can-kalama',
      sutraTitle: '07. Chiếc Cân Kalama',
      neighbors: ['nam-thiem-bo-chau', 'bac-cau-lo-chau', 'tinh-luu-ly']
    },
 'tay-nguu-hoa-chau': {
      id: 'tay-nguu-hoa-chau',
      name: 'Tây Ngưu Hóa Châu (Phương Tây)',
      subtitle: 'Mặt Pha Lê Đỏ (Hồng Ngọc) • Thảo Nguyên & Mục Đồng Chăn Trâu',
      badge: 'Tứ Đại Bộ Châu • Phương Tây',
      accent: '#D85E48',
      skyTop: '#E88E76', skyMid: '#FFD4BA', skyBot: '#D89E78', fog: 0xF2CBB4,
      hemiSky: 0xFFE2D4, hemiGround: 0x8F4C36, sunColor: 0xFFB88C, sunInt: 1.45,
      bgArt: './assets/art/bg_nam_thiem_bo_chau.jpg',
      heroArtThumb: './assets/art/char_elephant_deer.png',
      heroRole: 'elephant_deer',
      heroTag: 'Bạch Tượng & Hươu Vàng',
      terrain: { plateauRadius: 9.5, mountainHeight: 11.5, lowColor: 0xB8744A, midColor: 0xD68C5C, highColor: 0xC85C48, peakColor: 0xFFA896, roughness: 0.78 },
      characterTitle: 'Mục Đồng Chăn Trâu, Đàn Trâu & Thảo Nguyên Hồng Ngọc',
      characterDesc: 'Nhuộm sắc Pha Lê Đỏ (Hồng Ngọc) rực ấm từ mặt Tây Núi Tu Di — thảo nguyên mênh mông với Mục Đồng đội nón và đàn Trâu phương Tây gợi nhớ bài học Thập Mục Ngưu Đồ (chăn trâu điều phục tâm).',
      actionLabel: '🌅 Tĩnh Tâm Dưới Ráng Chiều',
      actionDoneMsg: 'Ráng pha lê hồng dịu phủ xuống thảo nguyên — tâm ý thuần hậu lắng yên.',
      sutraRoute: 'thien-tong-guong-sang',
      sutraTitle: '15. Chiếc Gương Không Bụi',
      neighbors: ['nam-thiem-bo-chau', 'bac-cau-lo-chau', 'tinh-do-cuc-lac']
    },
 'bac-cau-lo-chau': {
      id: 'bac-cau-lo-chau',
      name: 'Bắc Câu Lô Châu (Phương Bắc)',
      subtitle: 'Mặt Hoàng Kim (Vàng Ròng) • Đất Vuông Phú Quý & Cây Kiếp Ba',
      badge: 'Tứ Đại Bộ Châu • Phương Bắc',
      accent: '#E0A41C',
      skyTop: '#F5D678', skyMid: '#FFF3C4', skyBot: '#DFBA58', fog: 0xF6E4A8,
      hemiSky: 0xFFF8D8, hemiGround: 0xA87C22, sunColor: 0xFFE888, sunInt: 1.55,
      bgArt: './assets/art/bg_thien_cuc_lac.jpg',
      heroArtThumb: './assets/art/char_deva.png',
      heroRole: 'deva',
      heroTag: 'Chủ Nhân Miền Vàng Ròng',
      terrain: { plateauRadius: 9.2, mountainHeight: 12.0, lowColor: 0xC89828, midColor: 0xE6BA44, highColor: 0xD6A224, peakColor: 0xFFF2AA, roughness: 0.52, metalness: 0.35 },
      characterTitle: 'Cư Dân Áo Gấm Vàng Dưới Cây Kiếp Ba & Hành Giả Quán Vô Thường',
      characterDesc: 'Toàn bộ không gian rực rỡ ánh Hoàng Kim từ mặt Bắc Núi Tu Di. Cư dân áo gấm vàng thụ hưởng hoa trái tự sinh từ Cây Kiếp Ba, bên cạnh một vị hành giả áo nâu đang quán chiếu rằng quá an nhàn khó khởi tâm cầu giải thoát.',
      actionLabel: '⚖️ Quán Nhân Duyên Phước & Đạo',
      actionDoneMsg: 'Hiểu rõ giá trị quý báu của thân người tại Nam Thiệm Bộ Châu — nơi có đủ duyên để giác ngộ.',
      sutraRoute: 'cat-vo-thuong',
      sutraTitle: '03. Cát Vô Thường',
      neighbors: ['nam-thiem-bo-chau', 'dong-thang-than-chau', 'tay-nguu-hoa-chau']
    },
 'luc-duc-thien': {
      id: 'luc-duc-thien',
      name: 'Núi Tu Di & Lục Dục Thiên (6 Tầng Trời)',
      subtitle: 'Tứ Đại Thiên Vương • Đao Lợi • Dạ Ma • Đâu Suất • Hóa Lạc • Tha Hóa',
      badge: 'Lục Đạo • 6/6 Chư Thiên (Dục Giới)',
      accent: '#E09E20',
      skyTop: '#8BC2EC', skyMid: '#D4E6F2', skyBot: '#C4DCCA', fog: 0xC8D8E4,
      hemiSky: 0xE2EEF8, hemiGround: 0x987436, sunColor: 0xFFE6A8, sunInt: 0.92,
      bgArt: './assets/art/bg_thien_cuc_lac.jpg',
      heroArtThumb: './assets/art/char_deva.png',
      heroRole: 'deva',
      heroTag: 'Thiên Đế Đế Thích (Đao Lợi Thiên)',
      isCloudRealm: true,
      characterTitle: 'Thiên Đế Đế Thích, Tứ Đại Thiên Vương & Phi Thiên Dâng Hoa',
      characterDesc: 'Sắc vàng hoàng cung, đỏ son và mây ngũ sắc biểu trưng cho phước báo thù thắng của 6 tầng trời Dục Giới: Thiên Đế Đế Thích ngự giữa, bốn phương có Tứ Đại Thiên Vương hộ pháp (Trắng – Lam – Đỏ – Vàng) và Chư Thiên Nữ Phi Thiên bay lượn.',
      actionLabel: '☁️ Thăng Lên Đâu Suất Nội Viện',
      actionDoneMsg: 'Ánh vàng Đâu Suất Nội Viện chiếu rọi — chư thiên rải hoa cúng dường Chánh Pháp.',
      sutraRoute: 'phap-hoa-nha-lua',
      sutraTitle: '10. Ngôi Nhà Lửa & Ba Cỗ Xe',
      neighbors: ['nam-thiem-bo-chau', 'sac-gioi', 'a-tu-la']
    },
 'sac-gioi': {
      id: 'sac-gioi',
      name: 'Sắc Giới — Tứ Thiền Thiên (16/18 Cõi)',
      subtitle: 'Sơ Thiền • Nhị Thiền • Tam Thiền • Tứ Thiền & Ngũ Tịnh Cư Thiên',
      badge: 'Tam Giới • Sắc Giới (Rūpadhātu)',
      accent: '#2E8CE0',
      skyTop: '#7FBCE6', skyMid: '#B2D8F6', skyBot: '#D4E4E2', fog: 0xB4D0E4,
      hemiSky: 0xD8EBF8, hemiGround: 0x4882B2, sunColor: 0xD8ECFA, sunInt: 0.88,
      bgArt: './assets/art/bg_thien_cuc_lac.jpg',
      heroArtThumb: './assets/art/char_deva.png',
      heroRole: 'deva',
      heroTag: 'Đại Phạm Thiên (Sắc Giới)',
      isCloudRealm: true,
      characterTitle: 'Đại Phạm Thiên & Chư Vị Tứ Thiền – Ngũ Tịnh Cư Thiên',
      characterDesc: 'Sắc xanh thiên thanh và bạch kim trong suốt biểu trưng cho tâm đã ly dục, chỉ còn định quang thanh tịnh. Đại Phạm Thiên ngự giữa, bao quanh là 4 vị Phạm Thiên Sơ – Nhị – Tam – Tứ Thiền đang an trú thiền định.',
      actionLabel: '✨ Chuyển Tầng Tứ Thiền Quang',
      actionDoneMsg: 'Ánh sáng lắng đọng từ Hỷ Lạc sang Xả Niệm Thanh Tịnh của Tứ Thiền & Ngũ Tịnh Cư.',
      sutraRoute: 'man-hinh-hon-loan',
      sutraTitle: '04. Tách Trà Chánh Niệm',
      neighbors: ['luc-duc-thien', 'vo-sac-gioi', 'anh-sang-bo-de']
    },
 'vo-sac-gioi': {
      id: 'vo-sac-gioi',
      name: 'Vô Sắc Giới & Cõi Hư Không Vô Biên',
      subtitle: 'Không Vô Biên • Thức Vô Biên • Vô Sở Hữu • Phi Tưởng Phi Phi Tưởng',
      badge: 'Tam Giới • Vô Sắc Giới (Arūpadhātu)',
      accent: '#7B64DC',
      skyTop: '#C0B4E4', skyMid: '#D8CFF0', skyBot: '#B2AAD8', fog: 0xC4BCE0,
      hemiSky: 0xE6E0F8, hemiGround: 0x6A5AB4, sunColor: 0xE4DDFC, sunInt: 0.84,
      bgArt: './assets/art/bg_vo_sac_bodhi.jpg',
      heroArtThumb: null,
      heroRole: null,
      noFloor: true,
      characterTitle: '4 Tầng Tâm Thức Thuần Khiết (Tứ Không Định — Phi Vật Chất)',
      characterDesc: 'Vượt ngoài hoàn toàn thân xác và đất đai — 4 tầng vòng ánh sáng mang 4 sắc thái tâm thức: Không Vô Biên (tím trong), Thức Vô Biên (lam ngọc), Vô Sở Hữu (bạch kim) và Phi Tưởng Phi Phi Tưởng (trắng vàng huyền diệu).',
      actionLabel: '🌌 Quán Hư Không Vô Biên',
      actionDoneMsg: 'Mọi đường biên tan vào không gian sáng trong vô tận — sẵn sàng vượt thoát Tam Giới.',
      sutraRoute: 'duy-thuc-hat-giong',
      sutraTitle: '14. Hạt Giống A-Lại-Da',
      neighbors: ['sac-gioi', 'anh-sang-bo-de']
    },
 'anh-sang-bo-de': {
      id: 'anh-sang-bo-de',
      name: 'Thoát Tam Giới — Ánh Sáng Bồ Đề & Tứ Thánh',
      subtitle: 'Thanh Văn • Duyên Giác • Bồ Tát • Phật (Xuất Thế Gian)',
      badge: 'Thập Pháp Giới • Tứ Thánh & Bồ Đề Quang',
      accent: '#E6A418',
      skyTop: '#ECD898', skyMid: '#F2E4BC', skyBot: '#E4CE9E', fog: 0xE4D4B4,
      hemiSky: 0xFAF0D8, hemiGround: 0xC09644, sunColor: 0xFCECC2, sunInt: 0.94,
      bgArt: './assets/art/bg_vo_sac_bodhi.jpg',
      heroArtThumb: './assets/art/char_shakyamuni.png',
      heroRole: 'shakyamuni',
      heroTag: 'Phật Giới — Đức Phật Giác Ngộ',
      sideRoles: [
        { role: 'guanyin', x: -5.2, z: 0.6, scale: 0.82, tag: 'Bồ Tát Giới (Quán Thế Âm)' },
        { role: 'diatang', x: 5.2, z: 0.6, scale: 0.82, tag: 'Bồ Tát Giới (Địa Tạng)' },
        { role: 'duyen_giac', x: -3.4, z: 4.8, scale: 0.68, tag: 'Duyên Giác (Độc Giác)' },
        { role: 'thanh_van', x: 3.4, z: 4.8, scale: 0.68, tag: 'Thanh Văn (A-la-hán)' }
      ],
      isCloudRealm: true,
      characterTitle: 'Tứ Thánh Pháp Giới: Phật • Bồ Tát • Duyên Giác • Thanh Văn',
      characterDesc: 'Ánh sáng trắng-kim quang thuần khiết không còn bóng tối Tam Giới. Hội tụ đầy đủ 4 bậc Thánh xuất thế gian: Đức Phật ở trung tâm tối thượng, hai Đại Bồ Tát (Quán Thế Âm & Địa Tạng), bậc Duyên Giác áo ngọc và bậc Thanh Văn A-la-hán.',
      actionLabel: '☀️ Tỏa Ánh Sáng Bồ Đề Viên Mãn',
      actionDoneMsg: 'Kim quang Bồ Đề lan tỏa vô biên — thấy rõ Sắc Tức Thị Không, Không Tức Thị Sắc.',
      sutraRoute: 'bat-nha-tam-kinh',
      sutraTitle: '09. Sắc Tức Thị Không',
      neighbors: ['vo-sac-gioi', 'tinh-do-cuc-lac', 'tinh-luu-ly']
    },
 'tinh-do-cuc-lac': {
      id: 'tinh-do-cuc-lac',
      name: 'Cõi Tịnh Độ Cực Lạc (Phương Tây)',
      subtitle: 'Sukhāvatī • Ao Sen Thất Bảo & Tây Phương Tam Thánh',
      badge: 'Cõi Tịnh Độ • Phương Tây',
      accent: '#E05A8E',
      skyTop: '#E4B2C8', skyMid: '#ECCCC8', skyBot: '#E4C2AA', fog: 0xDFC4CC,
      hemiSky: 0xF8E8EE, hemiGround: 0x2A8496, sunColor: 0xFADDB4, sunInt: 0.90,
      bgArt: './assets/art/bg_thien_cuc_lac.jpg',
      heroArtThumb: './assets/art/char_amitabha.png',
      heroRole: 'amitabha',
      heroTag: 'Đức Phật A Di Đà',
      sideRoles: [
        { role: 'guanyin', x: -5.4, z: 0.8, scale: 0.82, tag: 'Bồ Tát Quán Thế Âm' },
        { role: 'dai_the_chi', x: 5.4, z: 0.8, scale: 0.82, tag: 'Bồ Tát Đại Thế Chí' }
      ],
      isWaterRealm: true,
      waterColor: 0x36B8CE,
      characterTitle: 'Tây Phương Tam Thánh & Chúng Sinh Liên Hoa Hóa Sinh',
      characterDesc: 'Sắc hồng liên hoa, vàng thất bảo và mặt nước ngọc lam tám công đức. Tây Phương Tam Thánh (A Di Đà, Quán Thế Âm, Đại Thế Chí) tiếp dẫn các chúng sinh hóa sinh trong đài sen nở cùng đàn Bạch Hạc bay lượn.',
      actionLabel: '🌸 Nở Hoa Sen Thất Bảo',
      actionDoneMsg: 'Đài sen thất bảo bừng nở trên mặt hồ tám công đức — tâm tịnh tức quốc độ tịnh.',
      sutraRoute: 'ao-sen-tinh-do',
      sutraTitle: '13. Ao Sen Thất Bảo',
      neighbors: ['anh-sang-bo-de', 'tay-nguu-hoa-chau', 'tinh-luu-ly']
    },
 'tinh-luu-ly': {
      id: 'tinh-luu-ly',
      name: 'Cõi Tịnh Lưu Ly (Phương Đông)',
      subtitle: 'Bhaiṣajyaguru • Thế Giới Ngọc Lam & 12 Đại Nguyện Chữa Lành',
      badge: 'Cõi Tịnh Độ • Phương Đông',
      accent: '#1E8EE8',
      skyTop: '#78BEE8', skyMid: '#A0D0EE', skyBot: '#6EB0DC', fog: 0x98C4DE,
      hemiSky: 0xD8ECF8, hemiGround: 0x165692, sunColor: 0xD4EAFC, sunInt: 0.90,
      bgArt: './assets/art/bg_tinh_luu_ly.jpg',
      heroArtThumb: './assets/art/char_medicine_buddha.png',
      heroRole: 'medicine_buddha',
      heroTag: 'Phật Dược Sư Lưu Ly Quang',
      sideRoles: [
        { role: 'nhat_quang', x: -5.4, z: 0.8, scale: 0.82, tag: 'Nhật Quang Bồ Tát (Mặt Trời)' },
        { role: 'nguyet_quang', x: 5.4, z: 0.8, scale: 0.82, tag: 'Nguyệt Quang Bồ Tát (Mặt Trăng)' }
      ],
      isWaterRealm: true,
      waterColor: 0x1C8CE0,
      characterTitle: 'Dược Sư Tam Tôn & Thập Nhị Dược Xoa Đại Tướng',
      characterDesc: 'Toàn cõi trong suốt sắc xanh ngọc Lưu Ly chữa lành: Đức Phật Dược Sư thân lưu ly xanh ở giữa, hai bên là Nhật Quang (vầng mặt trời đỏ vàng) và Nguyệt Quang Bồ Tát (vầng trăng bạc), vòng ngoài có Dược Xoa Đại Tướng hộ pháp 12 đại nguyện.',
      actionLabel: '💠 Chiếu Lưu Ly Quang Chữa Lành',
      actionDoneMsg: 'Ánh ngọc lưu ly trong suốt lan tỏa — xoa dịu mọi mỏi mệt của thân và tâm.',
      sutraRoute: 'duoc-su-luu-ly',
      sutraTitle: '17. Lưu Ly Quang Chữa Lành',
      neighbors: ['anh-sang-bo-de', 'dong-thang-than-chau', 'tinh-do-cuc-lac']
    }
  };

  function createSkyDome(topHex, midHex, botHex) {
    var cv = document.createElement('canvas');
    cv.width = 512; cv.height = 512;
    var ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, topHex);
    g.addColorStop(0.55, midHex);
    g.addColorStop(1.0, botHex);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    var sun = ctx.createRadialGradient(256, 120, 8, 256, 120, 210);
    sun.addColorStop(0, 'rgba(255, 252, 232, 0.55)');
    sun.addColorStop(1, 'rgba(255, 245, 210, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 512, 360);
    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return new THREE.Mesh(
      new THREE.SphereGeometry(110, 32, 24),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
 );
  }

  function addTag(parent, text, y, accentHex) {
    var tag = ns.Sculpt.buildFloatingTag(text, accentHex);
    tag.position.y = y;
    parent.add(tag);
  }

  function spawnHeroSculpture(role, scale) {
    if (role === 'asura') return ns.Sculpt.buildAsuraStatue(scale || 1.25);
    if (role === 'elephant_deer') return ns.Sculpt.buildWhiteElephantAndDeer(scale || 1.12);
    return ns.Sculpt.buildBuddhaStatue({ role: role, scale: scale || 1.32 });
  }

  /* ==================== REALM-SPECIFIC 3D ARCHITECTURE + FULL CANONICAL ENSEMBLE CAST ==================== */
  function buildRealmEnvironment(realmId, realm, scene, animItems) {
    var env = new THREE.Group();
    scene.add(env);

    var waterBump = ns.Three.getWaterBumpTexture();
    if (ns.RealmBuilders && typeof ns.RealmBuilders[realmId] === 'function') {
      try {
        var built = ns.RealmBuilders[realmId]({
          scene: scene,
          env: env,
          realm: realm,
          animItems: animItems,
          addTag: addTag,
          waterBump: waterBump
        });
        if (built && typeof built.onAction === 'function') {
          env.userData.onAction = built.onAction;
        }
        return env;
      } catch (err) {
        if (global.console && console.error) {
          console.error('[Chạm Để Ngộ] Lỗi dựng cõi ' + realmId + ':', err);
        }
        while (env.children.length > 0) env.remove(env.children[0]);
      }
    }

    // 1) Base Terrain, Shimmering Water Plane, or Floating Cloud Sea
    if (realm.terrain) {
      env.add(ns.Sculpt.buildSculptedTerrain(realm.terrain));
    } else if (realm.isWaterRealm) {
      var waterPlane = new THREE.Mesh(
        new THREE.CircleGeometry(65, 72),
        new THREE.MeshStandardMaterial({
          color: realm.waterColor || 0x38B6CC,
          bumpMap: waterBump,
          bumpScale: 0.045,
          roughness: 0.14,
          metalness: 0.36,
          transparent: true,
          opacity: 0.92
        })
 );
      waterPlane.rotation.x = -Math.PI / 2;
      waterPlane.position.y = -0.05;
      env.add(waterPlane);
      animItems.push(function (dt, el) {
        waterBump.offset.x = el * 0.015;
        waterBump.offset.y = el * 0.011;
      });
    } else if (realm.isCloudRealm) {
      var mainIsl = ns.Sculpt.buildCloudIsland(9.8, realmId === 'sac-gioi' ? 0xEEF8FF : 0xFFFDF2, realmId === 'sac-gioi' ? 0x5EB4F2 : 0xE8B848);
      mainIsl.position.y = -0.35;
      env.add(mainIsl);
      for (var cl = 0; cl < 14; cl++) {
        var ca = (cl / 14) * Math.PI * 2;
        var dist = 14.5 + (cl % 3) * 5.5;
        var puffIsl = ns.Sculpt.buildCloudIsland(3.4 + (cl % 3) * 1.1, realmId === 'sac-gioi' ? 0xE6F4FF : 0xFFF8E6, realmId === 'sac-gioi' ? 0x7EC4F8 : 0xF0C866);
        puffIsl.position.set(Math.cos(ca) * dist, -2.5 + (cl % 4) * 1.6, Math.sin(ca) * dist);
        env.add(puffIsl);
      }
    }

    // 2) Realm-Specific Architecture + Canonical Ensemble Cast (6 to 14 characters per realm!)
    if (realmId === 'dia-nguc') {
      // Split Canonical Lighting: Icy Blue Bát Hàn (Left) vs Blazing Lava Red Bát Nhiệt (Right)
      var coldLight = new THREE.PointLight(0x38B6FF, 1.9, 26);
      coldLight.position.set(-7.5, 4.5, 2);
      scene.add(coldLight);
      var hotLight = new THREE.PointLight(0xFF4210, 2.1, 26);
      hotLight.position.set(7.5, 4.5, 2);
      scene.add(hotLight);

      var iceMat = new THREE.MeshStandardMaterial({ color: 0x9AD8FF, emissive: 0x2278C8, emissiveIntensity: 0.65, roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.88 });
      var lavaMat = new THREE.MeshStandardMaterial({ color: 0xFF5218, emissive: 0xFF2A00, emissiveIntensity: 1.45, roughness: 0.2 });

      for (var i = 0; i < 10; i++) {
        var angL = Math.PI * 0.65 + i * 0.18;
        var radL = 8.5 + (i % 3) * 2.2;
        var spire = new THREE.Mesh(new THREE.ConeGeometry(0.75 + (i % 2) * 0.35, 4.2 + (i % 3) * 2.4, 5), iceMat);
        spire.position.set(Math.cos(angL) * radL, 2.0, Math.sin(angL) * radL);
        env.add(spire);
      }
      var lavaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(14, 2.2, -10), new THREE.Vector3(9.5, 0.3, -4),
        new THREE.Vector3(7.2, 0.08, 2), new THREE.Vector3(11, 0.05, 10)
      ]);
      env.add(new THREE.Mesh(new THREE.TubeGeometry(lavaCurve, 32, 0.72, 10, false), lavaMat));

      // 2 Hell Guards (Ngục Tốt) + 6 Suffering Beings (3 Bát Hàn + 3 Bát Nhiệt)
      [[-5.2, 3.8, 0.6, 'Ngục Tốt (Bát Hàn)'], [5.2, 3.8, -0.6, 'Ngục Tốt (Bát Nhiệt)']].forEach(function (g) {
        var guard = ns.Sculpt.buildHellGuard(1.05);
        guard.position.set(g[0], 0, g[1]);
        guard.rotation.y = g[2];
        addTag(guard, g[3], 3.7, '#E0523A');
        env.add(guard);
      });
      [[-6.4, 0.8, true], [-4.6, 5.8, true], [-7.2, -2.2, true], [6.4, 0.8, false], [4.6, 5.8, false], [7.2, -2.2, false]].forEach(function (sb, idx) {
        var being = ns.Sculpt.buildSufferingBeing(sb[2], 0.95);
        being.position.set(sb[0], 0, sb[1]);
        being.lookAt(0, 0.5, 0);
        if (idx === 0) addTag(being, 'Bát Hàn (Băng Ngục)', 2.1, '#62C8FF');
        if (idx === 3) addTag(being, 'Bát Nhiệt (Biển Lửa)', 2.1, '#FF6832');
        env.add(being);
      });
    } else if (realmId === 'nga-quy') {
      var camLoLight = new THREE.PointLight(0x42E6D6, 1.4, 20);
      camLoLight.position.set(0, 3.5, 2.5);
      scene.add(camLoLight);

      var dryMat = new THREE.MeshStandardMaterial({ color: 0x4E3A2C, roughness: 0.95 });
      for (var d = 0; d < 7; d++) {
        var da = (d / 7) * Math.PI * 2 + 0.5;
        if (Math.sin(da) > 0.75) continue;
        var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, 3.2 + (d % 3), 6), dryMat);
        trunk.position.set(Math.cos(da) * 9.8, 1.5, Math.sin(da) * 9.8);
        trunk.rotation.z = (d % 2 === 0 ? 0.22 : -0.2);
        env.add(trunk);
      }
      var oasis = new THREE.Mesh(
        new THREE.CylinderGeometry(4.4, 4.4, 0.08, 48),
        new THREE.MeshStandardMaterial({ color: 0x3AC8E0, emissive: 0x1D86A8, emissiveIntensity: 0.5, roughness: 0.14 })
 );
      oasis.position.y = 0.05;
      env.add(oasis);
      env.userData.oasis = oasis;

      // 6 Preta (Ngạ Quỷ) encircling Quán Thế Âm, reaching toward the Cam Lồ Oasis
      for (var p = 0; p < 6; p++) {
        var pa = (p / 6) * Math.PI * 2 + 0.35;
        var preta = ns.Sculpt.buildPretaFigure(0.95 + (p % 2) * 0.12);
        preta.position.set(Math.cos(pa) * 5.6, 0, Math.sin(pa) * 5.6);
        preta.lookAt(0, 1.2, 0);
        if (p === 0 || p === 3) addTag(preta, 'Ngạ Quỷ (Đói Khát)', 3.05, '#D4904C');
        env.add(preta);
      }
    } else if (realmId === 'suc-sinh') {
      for (var s = 0; s < 12; s++) {
        var sa = (s / 12) * Math.PI * 2 + 0.2;
        if (Math.sin(sa) > 0.72 && Math.abs(Math.cos(sa)) < 0.48) continue;
        var tr = ns.Sculpt.buildOrganicTree({ scale: 1.25 + (s % 3) * 0.35, leafColor: s % 2 === 0 ? 0x2F8E52 : 0x48A866 });
        tr.position.set(Math.cos(sa) * (9.8 + (s % 2) * 2.5), 0, Math.sin(sa) * (9.8 + (s % 2) * 2.5));
        env.add(tr);
      }
      var waterfall = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 9.8),
        new THREE.MeshBasicMaterial({ color: 0x9AEBFF, transparent: true, opacity: 0.68, side: THREE.DoubleSide })
 );
      waterfall.position.set(-5.8, 4.5, -11.5);
      waterfall.rotation.y = 0.42;
      env.add(waterfall);

      // Rich Wildlife Cast: Lion, 2 Forest Buffaloes, 4 Flying White Cranes
      var lion = ns.Sculpt.buildCreature('lion', 1.05);
      lion.position.set(-5.2, 0, 3.6);
      lion.rotation.y = 0.65;
      addTag(lion, 'Sư Tử Rừng', 2.2, '#D99638');
      env.add(lion);

      [[5.6, 3.2, -0.8], [-5.8, -3.4, 0.5]].forEach(function (bp, idx) {
        var buf = ns.Sculpt.buildCreature('buffalo', 0.92);
        buf.position.set(bp[0], 0, bp[1]);
        buf.rotation.y = bp[2];
        if (idx === 0) addTag(buf, 'Muôn Loài Rừng Xanh', 2.2, '#3B9662');
        env.add(buf);
      });

      var cranes = [];
      for (var cr = 0; cr < 4; cr++) {
        var crane = ns.Sculpt.buildCreature('crane', 0.9);
        var cra = (cr / 4) * Math.PI * 2;
        crane.position.set(Math.cos(cra) * 6.8, 5.6 + (cr % 2) * 1.1, Math.sin(cra) * 6.8);
        env.add(crane);
        cranes.push({ mesh: crane, ang: cra, rad: 6.8 + (cr % 2) * 1.2, y: 5.6 + (cr % 2) * 1.1 });
      }
      animItems.push(function (dt, el) {
        cranes.forEach(function (c, i) {
          c.ang += dt * 0.32;
          c.mesh.position.set(Math.cos(c.ang) * c.rad, c.y + Math.sin(el * 2.5 + i) * 0.25, Math.sin(c.ang) * c.rad);
          c.mesh.rotation.y = -c.ang;
        });
      });
    } else if (realmId === 'a-tu-la') {
      var fortL = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.45, tierHeight: 1.35, bodyColor: 0x421E1C, roofColor: 0xC94232, pillarColor: 0x261010, glowColor: 0xFF6238 });
      fortL.position.set(-8.6, 0.2, -5.8);
      env.add(fortL);
      var fortR = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.45, tierHeight: 1.35, bodyColor: 0x421E1C, roofColor: 0xC94232, pillarColor: 0x261010, glowColor: 0xFF6238 });
      fortR.position.set(8.6, 0.2, -5.8);
      env.add(fortR);

      // 4 Asura Warrior Soldiers flanking Asura King
      [[-4.4, 2.2], [-3.2, 4.8], [-5.8, -1.2], [2.4, 4.6]].forEach(function (pos, idx) {
        var war = ns.Sculpt.buildHeavenlyGuardian({ armorColor: 0x8F221C, trimColor: 0xE6A832, skinColor: 0xB84A38, weapon: idx % 2 === 0 ? 'spear' : 'sword', scale: 0.95 });
        war.position.set(pos[0], 0, pos[1]);
        war.lookAt(5.8, 1.0, 1.2);
        if (idx === 0) addTag(war, 'Chiến Thần A-tu-la', 3.4, '#E03E2E');
        env.add(war);
      });
    } else if (realmId === 'nam-thiem-bo-chau') {
      var bodhi = ns.Sculpt.buildOrganicTree({ scale: 1.95, leafColor: 0x42B568, isBodhi: true });
      bodhi.position.set(-6.8, 0, -3.8);
      addTag(bodhi, 'Cây Bồ Đề', 5.8, '#2F9466');
      env.add(bodhi);

      var pagoda = ns.Sculpt.buildGrandPagoda({ tiers: 3, baseRadius: 1.35, tierHeight: 1.15, bodyColor: 0xFFF4DC, roofColor: 0xE2A634, pillarColor: 0xA83228, glowColor: 0xFFE082 });
      pagoda.position.set(7.6, 0, -4.6);
      env.add(pagoda);

      for (var r = 0; r < 4; r++) {
        var ra = r * (Math.PI / 2) + Math.PI / 4;
        var rv = new THREE.Mesh(
          new THREE.PlaneGeometry(1.1, 12.0),
          new THREE.MeshStandardMaterial({ color: 0x38B8E8, emissive: 0x1A7CB0, emissiveIntensity: 0.38, roughness: 0.14, side: THREE.DoubleSide })
 );
        rv.rotation.x = -Math.PI / 2;
        rv.rotation.z = -ra;
        rv.position.set(Math.cos(ra) * 8.5, 0.06, Math.sin(ra) * 8.5);
        env.add(rv);
      }

      // 5 Saffron-Robed Monks (Tăng Đoàn) seated listening to the Dharma + 4 Laypeople (Cư sĩ nhân gian)
      for (var m = 0; m < 5; m++) {
        var ma = Math.PI * 0.2 + (m / 4) * Math.PI * 0.6;
        var monk = ns.Sculpt.buildHumanOrMonk({ monk: true, seated: true, robeColor: 0xDF8422, accentColor: 0xF5C444, scale: 0.92 });
        monk.position.set(Math.cos(ma) * 4.4, 0, Math.sin(ma) * 4.4);
        monk.lookAt(0, 1.0, 0);
        if (m === 2) addTag(monk, 'Tăng Đoàn (5 Tỳ-kheo)', 2.1, '#DF8422');
        env.add(monk);
      }
      [[-5.6, 3.6, 0x3A7CA8], [-4.2, 5.8, 0x5A8E62], [5.6, 3.6, 0xA85848], [4.2, 5.8, 0x7A6898]].forEach(function (lp, idx) {
        var lay = ns.Sculpt.buildHumanOrMonk({ monk: false, seated: false, robeColor: lp[2], scale: 0.88 });
        lay.position.set(lp[0], 0, lp[1]);
        lay.lookAt(0, 1.0, 0);
        if (idx === 0) addTag(lay, 'Cư Sĩ Nhân Gian', 2.45, '#2684D6');
        env.add(lay);
      });
    } else if (realmId === 'dong-thang-than-chau') {
      var moonGate = new THREE.Mesh(
        new THREE.TorusGeometry(5.2, 0.26, 14, 56, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xF2FAFA, metalness: 0.72, roughness: 0.18 })
 );
      moonGate.position.set(0, 0.1, -6.5);
      env.add(moonGate);

      var eastPav = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.25, tierHeight: 1.1, bodyColor: 0xF5FCFC, roofColor: 0x48B2A6, pillarColor: 0xDCEEEE, glowColor: 0xC4F8F4 });
      eastPav.position.set(-7.6, 0, -4.8);
      env.add(eastPav);

      // 5 Silver-White Robed Eastern Inhabitants & Scholars
      for (var e = 0; e < 5; e++) {
        var ea = Math.PI * 0.15 + (e / 4) * Math.PI * 0.7;
        var res = ns.Sculpt.buildHumanOrMonk({ seated: e % 2 === 0, robeColor: 0xEEF6F8, accentColor: 0x52BEB4, metalness: 0.28, scale: 0.92 });
        res.position.set(Math.cos(ea) * 5.0, 0, Math.sin(ea) * 5.0);
        res.lookAt(0, 1.0, 0);
        if (e === 1) addTag(res, 'Cư Dân Áo Bạc Phương Đông', 2.5, '#46B2A8');
        env.add(res);
      }
    } else if (realmId === 'tay-nguu-hoa-chau') {
      var westShrine = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.3, tierHeight: 1.1, bodyColor: 0xFFF0DC, roofColor: 0xD25842, pillarColor: 0x8F3426, glowColor: 0xFFB888 });
      westShrine.position.set(7.4, 0, -4.6);
      env.add(westShrine);

      // 2 Shepherds (Mục Đồng đội nón) + Herd of 4 Buffaloes (Đàn Trâu phương Tây)
      [[-4.8, 3.8], [4.8, 4.2]].forEach(function (sp, idx) {
        var shep = ns.Sculpt.buildHumanOrMonk({ hat: true, robeColor: 0xA85838, accentColor: 0xE6B868, scale: 0.95 });
        shep.position.set(sp[0], 0, sp[1]);
        shep.lookAt(0, 1.0, 0);
        if (idx === 0) addTag(shep, 'Mục Đồng Chăn Trâu', 2.6, '#D85E48');
        env.add(shep);
      });
      [[-6.2, 1.2, 0.5], [-3.8, 6.2, 0.2], [5.8, 1.4, -0.6], [3.6, 6.0, -0.3]].forEach(function (bp, idx) {
        var buf = ns.Sculpt.buildCreature('buffalo', 0.96);
        buf.position.set(bp[0], 0, bp[1]);
        buf.rotation.y = bp[2];
        if (idx === 2) addTag(buf, 'Đàn Trâu Phương Tây', 2.2, '#C86442');
        env.add(buf);
      });
    } else if (realmId === 'bac-cau-lo-chau') {
      [[-7.4, -5.2], [7.4, -5.2]].forEach(function (pos) {
        var gp = ns.Sculpt.buildGrandPagoda({ tiers: 2, baseRadius: 1.25, tierHeight: 1.05, bodyColor: 0xFFF8E0, roofColor: 0xE8B228, pillarColor: 0xB8781A, glowColor: 0xFFE688 });
        gp.position.set(pos[0], 0, pos[1]);
        env.add(gp);
      });
      [[-6.8, 2.2], [6.8, 2.2]].forEach(function (pos, idx) {
        var jt = ns.Sculpt.buildOrganicTree({ scale: 1.5, leafColor: 0xF0BC2E, isJewel: true });
        jt.position.set(pos[0], 0, pos[1]);
        if (idx === 0) addTag(jt, 'Cây Báu Kiếp Ba', 4.8, '#E0A41C');
        env.add(jt);
      });

      // 5 Gold-Brocard Residents enjoying abundance + 1 Brown-Robed Contemplative Monk
      for (var b = 0; b < 5; b++) {
        var ba = Math.PI * 0.15 + (b / 4) * Math.PI * 0.7;
        var resB = ns.Sculpt.buildHumanOrMonk({ seated: b % 2 === 0, robeColor: 0xF0B830, accentColor: 0xFFF2AA, metalness: 0.45, scale: 0.92 });
        resB.position.set(Math.cos(ba) * 4.8, 0, Math.sin(ba) * 4.8);
        resB.lookAt(0, 1.0, 0);
        if (b === 1) addTag(resB, 'Cư Dân Áo Gấm Vàng', 2.5, '#E0A41C');
        env.add(resB);
      }
      var sage = ns.Sculpt.buildHumanOrMonk({ monk: true, robeColor: 0x7A5432, accentColor: 0xD4A24E, scale: 0.95 });
      sage.position.set(-5.6, 0, 5.2);
      sage.lookAt(0, 1.0, 0);
      addTag(sage, 'Hành Giả Quán Vô Thường', 2.6, '#7A5432');
      env.add(sage);
    } else if (realmId === 'luc-duc-thien') {
      var palaces = [];
      [{ x: -8.8, y: 2.2, z: -5.4, r: 2.8, t: 2 }, { x: 8.8, y: 2.6, z: -5.4, r: 2.8, t: 2 }, { x: 0, y: 4.6, z: -10.4, r: 3.4, t: 3 }].forEach(function (cp) {
        var isl = ns.Sculpt.buildCloudIsland(cp.r, 0xFFFDF2, 0xE8B848);
        isl.position.set(cp.x, cp.y, cp.z);
        var pal = ns.Sculpt.buildGrandPagoda({ tiers: cp.t, baseRadius: 1.05, tierHeight: 0.92, bodyColor: 0xFFFFFF, roofColor: 0xE6A832, pillarColor: 0xB83C28, glowColor: 0xFFE07A });
        pal.position.y = 0.22;
        isl.add(pal);
        env.add(isl);
        palaces.push({ mesh: isl, baseY: cp.y });
      });

      // Tứ Đại Thiên Vương (4 Canonical Directional Heavenly Kings: East White/Lute, South Blue/Sword, West Red/Stupa, North Gold/Parasol)
      [
        { x: 5.4, z: 0.8, col: 0xEEF4F8, w: 'lute', name: 'Trì Quốc Thiên Vương (Đông)' },
        { x: 0.0, z: 5.6, col: 0x2E74C8, w: 'sword', name: 'Tăng Trưởng Thiên Vương (Nam)' },
        { x: -5.4, z: 0.8, col: 0xC83832, w: 'stupa', name: 'Quảng Mục Thiên Vương (Tây)' },
        { x: 0.0, z: -5.6, col: 0xE6AE28, w: 'parasol', name: 'Đa Văn Thiên Vương (Bắc)' }
      ].forEach(function (k) {
        var king = ns.Sculpt.buildHeavenlyGuardian({ armorColor: k.col, trimColor: 0xFFE484, weapon: k.w, scale: 1.02 });
        king.position.set(k.x, 0, k.z);
        king.lookAt(0, 1.5, 0);
        addTag(king, k.name, 3.6, '#E09E20');
        env.add(king);
      });

      // 4 Flying Apsaras (Phi Thiên) circling above
      var apsaras = [];
      [0xFF9AC2, 0x7AE0D4, 0xFFE07A, 0x9AC8FF].forEach(function (col, idx) {
        var ap = ns.Sculpt.buildApsaraCelestial({ silkColor: col, scale: 1.0 });
        var a = (idx / 4) * Math.PI * 2;
        ap.position.set(Math.cos(a) * 6.4, 5.2 + (idx % 2) * 0.9, Math.sin(a) * 6.4);
        env.add(ap);
        apsaras.push({ mesh: ap, ang: a, y: 5.2 + (idx % 2) * 0.9 });
      });
      animItems.push(function (dt, el) {
        palaces.forEach(function (p, idx) { p.mesh.position.y = p.baseY + Math.sin(el * 1.1 + idx * 1.4) * 0.25; });
        apsaras.forEach(function (ap, idx) {
          ap.ang += dt * 0.24;
          ap.mesh.position.set(Math.cos(ap.ang) * 6.4, ap.y + Math.sin(el * 2 + idx) * 0.3, Math.sin(ap.ang) * 6.4);
          ap.mesh.rotation.y = -ap.ang;
        });
      });
    } else if (realmId === 'sac-gioi') {
      // 4 Ascending Dhyana Brahma Devas (Sơ – Nhị – Tam – Tứ Thiền) seated on crystalline cloud platforms
      var dhyanas = [
        { x: -5.4, y: 0.6, z: 3.4, name: 'Sơ Thiền Thiên' },
        { x: 5.4, y: 1.1, z: 3.4, name: 'Nhị Thiền Thiên' },
        { x: -5.6, y: 1.8, z: -3.6, name: 'Tam Thiền Thiên' },
        { x: 5.6, y: 2.5, z: -3.6, name: 'Tứ Thiền & Ngũ Tịnh Cư' }
      ];
      dhyanas.forEach(function (dh) {
        var isl = ns.Sculpt.buildCloudIsland(2.4, 0xEBF6FF, 0x4EA4E6);
        isl.position.set(dh.x, dh.y, dh.z);
        var brahma = ns.Sculpt.buildBuddhaStatue({ role: 'deva', scale: 0.62 });
        brahma.group.position.y = 0.2;
        addTag(brahma.group, dh.name, 2.8, '#2E8CE0');
        isl.add(brahma.group);
        env.add(isl);
      });
    } else if (realmId === 'anh-sang-bo-de') {
      var rayCone = new THREE.Mesh(
        new THREE.CylinderGeometry(3.2, 11.5, 22, 32, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xFFE8A0, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
 );
      rayCone.position.y = 11.0;
      env.add(rayCone);
    } else if (realmId === 'tinh-do-cuc-lac') {
      var pavL = ns.Sculpt.buildGrandPagoda({ tiers: 3, baseRadius: 1.3, tierHeight: 1.1, bodyColor: 0xFFF2F6, roofColor: 0xE6A83A, pillarColor: 0xC24868, glowColor: 0xFF9AC2 });
      pavL.position.set(-8.6, 0, -6.2);
      env.add(pavL);
      var pavR = ns.Sculpt.buildGrandPagoda({ tiers: 3, baseRadius: 1.3, tierHeight: 1.1, bodyColor: 0xFFF2F6, roofColor: 0xE6A83A, pillarColor: 0xC24868, glowColor: 0xFF9AC2 });
      pavR.position.set(8.6, 0, -6.2);
      env.add(pavR);
      var bridge = ns.Sculpt.buildArchBridge(7.6, 2.2, 0xF2C96B);
      bridge.position.set(0, 0.02, 6.2);
      env.add(bridge);

      // 6 Lotus-Reborn Beings (Liên Hoa Hóa Sinh) praying inside blooming pink-gold lotuses
      [[-4.2, 4.4], [4.2, 4.4], [-6.8, 2.6], [6.8, 2.6], [-3.2, 7.2], [3.2, 7.2]].forEach(function (pos, idx) {
        var reborn = ns.Sculpt.buildHumanOrMonk({ seated: true, inLotus: true, lotusColor: idx % 2 === 0 ? 0xFF9AC2 : 0xFFE096, robeColor: 0xFFF0F4, accentColor: 0xF2C45A, scale: 0.84 });
        reborn.position.set(pos[0], 0.08, pos[1]);
        reborn.lookAt(0, 1.5, 0);
        if (idx === 0) addTag(reborn, 'Liên Hoa Hóa Sinh', 2.2, '#E05A8E');
        env.add(reborn);
      });
    } else if (realmId === 'tinh-luu-ly') {
      var lapisPagoda = ns.Sculpt.buildGrandPagoda({ tiers: 5, baseRadius: 1.45, tierHeight: 1.05, bodyColor: 0x76D0FF, roofColor: 0x2682DA, pillarColor: 0x1A5CA8, glowColor: 0x9AE4FF });
      lapisPagoda.position.set(0, 0, -9.2);
      env.add(lapisPagoda);
      var bridgeE = ns.Sculpt.buildArchBridge(7.6, 2.2, 0x8CE0FF);
      bridgeE.position.set(0, 0.02, 6.2);
      env.add(bridgeE);

      // 6 Lapis-Armored Yaksha Generals (Thập Nhị Dược Xoa Đại Tướng hộ pháp 12 đại nguyện)
      for (var yk = 0; yk < 6; yk++) {
        var ya = Math.PI * 0.14 + (yk / 5) * Math.PI * 0.72;
        var gen = ns.Sculpt.buildHeavenlyGuardian({ armorColor: 0x228CE0, trimColor: 0x9AE8FF, emissiveColor: 0x1458A8, weapon: yk % 2 === 0 ? 'sword' : 'stupa', scale: 0.88 });
        gen.position.set(Math.cos(ya) * 6.8, 0, Math.sin(ya) * 6.8);
        gen.lookAt(0, 1.2, 0);
        if (yk === 0 || yk === 5) addTag(gen, 'Dược Xoa Đại Tướng', 3.1, '#1E8EE8');
        env.add(gen);
      }
    }

    return env;
  }

  /* ==================== SCENE MOUNT ==================== */
  function mount(hudEl, opts) {
    var realmId = (opts && opts.realmId && REALMS[opts.realmId]) ? opts.realmId : 'nam-thiem-bo-chau';
    var realm = REALMS[realmId];
    var actionActivated = false;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(realm.fog);
    scene.fog = new THREE.FogExp2(realm.fog, 0.0068);
    scene.add(createSkyDome(realm.skyTop, realm.skyMid, realm.skyBot));

    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 240);

    // Realm-Specific Canonical Lighting (balanced for ACESFilmicToneMapping — vivid & comfortable!)
    var hemi = new THREE.HemisphereLight(realm.hemiSky || 0xF0EADF, realm.hemiGround || 0x645446, 0.70);
    scene.add(hemi);
    var sun = new THREE.DirectionalLight(realm.sunColor || 0xFFEBC8, Math.min(0.92, (realm.sunInt || 1.2) * 0.65));
    sun.position.set(16, 28, 20);
    sun.castShadow = true;
    scene.add(sun);
    var rimLight = new THREE.DirectionalLight(new THREE.Color(realm.accent), 0.42);
    rimLight.position.set(-18, 12, -16);
    scene.add(rimLight);
    var heroLight = new THREE.PointLight(new THREE.Color(realm.accent), 1.12, 30);
    heroLight.position.set(0, 5.4, 4.2);
    scene.add(heroLight);

    var orbit = ns.Three.createOrbit(camera, {
      theta: 0.22,
      phi: 1.08,
      radius: 32.0,
      minRadius: 5.5,
      maxRadius: 36.0,
      minPhi: 0.40,
      maxPhi: 1.50,
      target: [0, 3.0, -1.8],
      autoRotate: false
    });

    var animItems = [];
    var sculptures = [];

    var envGroup = buildRealmEnvironment(realmId, realm, scene, animItems);

    if (realmId !== 'dia-nguc' && realmId !== 'vo-sac-gioi') {
      var skyClouds = [];
      for (var c = 0; c < 6; c++) {
        var cl = ns.Three.createCloudMesh();
        var ca = (c / 6) * Math.PI * 2;
        cl.position.set(Math.cos(ca) * 24, 12.5 + (c % 3) * 2.2, Math.sin(ca) * 24);
        cl.scale.setScalar(1.6 + (c % 2) * 0.5);
        scene.add(cl);
        skyClouds.push({ mesh: cl, ang: ca, rad: 24 + (c % 2) * 4 });
      }
      animItems.push(function (dt) {
        skyClouds.forEach(function (sc) {
          sc.ang += dt * 0.015;
          sc.mesh.position.x = Math.cos(sc.ang) * sc.rad;
          sc.mesh.position.z = Math.sin(sc.ang) * sc.rad;
        });
      });
    }

    var actionPulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.4, 0.075, 12, 64),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(realm.accent), transparent: true, opacity: 0 })
 );
    actionPulseRing.rotation.x = Math.PI / 2;
    actionPulseRing.position.y = 0.25;
    scene.add(actionPulseRing);

    if (realm.heroRole) {
      var hero = spawnHeroSculpture(realm.heroRole, realm.heroRole === 'elephant_deer' ? 1.12 : 1.28);
      if (realm.heroTag) {
        addTag(hero.group, realm.heroTag, realm.heroRole === 'elephant_deer' ? 3.9 : 5.4, realm.accent);
      }
      scene.add(hero.group);
      sculptures.push(hero);

      if (realm.sideRoles) {
        realm.sideRoles.forEach(function (sr) {
          var side = spawnHeroSculpture(sr.role, sr.scale || 0.8);
          side.group.position.set(sr.x, 0, sr.z);
          side.group.rotation.y = sr.x < 0 ? 0.26 : -0.26;
          if (sr.tag) addTag(side.group, sr.tag, (sr.scale || 0.8) * 4.3, realm.accent);
          scene.add(side.group);
          sculptures.push(side);
        });
      }
    } else {
      // Vô Sắc Giới: 4 Clearly Color-Coded & Labeled Tiers of Tứ Không Định
      var vRings = [];
      var levels = [
        { r: 5.4, y: 1.0, col: 0x7A5CE0, name: '1. Không Vô Biên Xứ' },
        { r: 4.2, y: 2.3, col: 0x389AE6, name: '2. Thức Vô Biên Xứ' },
        { r: 3.0, y: 3.6, col: 0xC8D4E6, name: '3. Vô Sở Hữu Xứ' },
        { r: 1.9, y: 4.9, col: 0xFFE496, name: '4. Phi Tưởng Phi Phi Tưởng Xứ' }
      ];
      levels.forEach(function (lv, idx) {
        var tor = new THREE.Mesh(
          new THREE.TorusGeometry(lv.r, 0.08, 14, 72),
          new THREE.MeshBasicMaterial({ color: lv.col, transparent: true, opacity: 0.82 })
 );
        tor.rotation.x = Math.PI / 2 + (idx % 2 === 0 ? 0.14 : -0.14);
        tor.position.y = lv.y;
        scene.add(tor);
        vRings.push(tor);
        var tg = ns.Sculpt.buildFloatingTag(lv.name, '#' + ('000000' + lv.col.toString(16)).slice(-6));
        tg.position.set(idx % 2 === 0 ? lv.r : -lv.r, lv.y + 0.35, 0);
        scene.add(tg);
      });
      var coreOrb = new THREE.Mesh(
        new THREE.SphereGeometry(1.05, 32, 28),
        new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: 0xD4C4FF, emissiveIntensity: 0.95, transparent: true, opacity: 0.9, roughness: 0.08 })
 );
      coreOrb.position.y = 3.0;
      scene.add(coreOrb);
      animItems.push(function (dt, el) {
        vRings.forEach(function (rg, i) { rg.rotation.z = el * (0.14 + i * 0.04) * (i % 2 === 0 ? 1 : -1); });
        coreOrb.scale.setScalar(1 + Math.sin(el * 1.6) * 0.08);
      });
    }

    var motes = ns.Three.createAmbientParticles(160, 28, realm.accent);
    scene.add(motes);

    function triggerActionEffect() {
      heroLight.intensity = 2.6;
      actionPulseRing.material.opacity = 0.88;
      if (envGroup.userData && typeof envGroup.userData.onAction === 'function') {
        envGroup.userData.onAction();
      }
      if (realmId === 'nga-quy' && envGroup.userData.oasis) {
        envGroup.userData.oasis.scale.set(2.4, 1, 2.4);
      }
      sculptures.forEach(function (sc) {
        if (sc.aura) sc.aura.scale.multiplyScalar(1.38);
      });
    }

    animItems.push(function (dt, el) {
      sculptures.forEach(function (sc, idx) {
        if (sc.mandorla) sc.mandorla.rotation.z = Math.sin(el * 0.55 + idx) * 0.04;
        if (sc.floatingProp) sc.floatingProp.rotation.y = el * 0.6;
      });
      if (actionActivated) {
        var r = 1 + ((el * 1.45) % 6.2);
        actionPulseRing.scale.setScalar(r);
        actionPulseRing.material.opacity = Math.max(0, 0.84 - r * 0.13);
      }
    });

    /* ==================== HUD ==================== */
    function renderHUD() {
      var neighborBtns = (realm.neighbors || []).map(function (nid) {
        var nb = REALMS[nid];
        if (!nb) return '';
        return '<button class="hud-btn" data-jump="' + nid + '">→ ' + nb.name.split(' (')[0] + '</button>';
      }).join('');

      var portraitHtml = realm.heroArtThumb
        ? '<img class="realm-char-thumb" src="' + realm.heroArtThumb + '" alt="' + realm.characterTitle + '" />'
 : '';

      hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-realm-universe">← Vũ Trụ Kinh Điển</button>' +
 '<button class="hud-btn hud-interactive" id="btn-realm-karma">☸️ Xem Nhân Quả cõi này</button>' +
 '<span class="glass-pill">' + realm.badge + '</span>' +
            (ns.Audio.narrationButtonHtml ? ns.Audio.narrationButtonHtml(realmId) : '') +
 '</div>' +
 '</div>' +

 '<div class="side-panel hud-interactive">' +
 '<div class="glass-card" style="padding:14px">' +
 '<div class="realm-art-banner">' +
 '<img src="' + realm.bgArt + '" alt="' + realm.name + '" />' +
              portraitHtml +
 '</div>' +
 '<h2 style="font-family:var(--font-serif);font-size:1.28rem;line-height:1.25;margin-top:10px">' + realm.name + '</h2>' +
 '<div style="font-size:0.76rem;color:var(--accent);font-weight:600;margin-top:2px">' + realm.subtitle + '</div>' +
 '<div class="chibi-inline-box" style="margin-top:9px;padding:10px 12px">' +
 '<div style="font-size:0.7rem;font-weight:700;color:var(--ink-soft);text-transform:uppercase;letter-spacing:0.04em">Nhân vật & ý nghĩa cõi này</div>' +
 '<div style="font-weight:700;font-size:0.86rem;margin-top:2px">' + realm.characterTitle + '</div>' +
 '<p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;line-height:1.48">' + realm.characterDesc + '</p>' +
 '</div>' +
 '<button class="btn btn-primary" id="btn-realm-action" style="width:100%;margin-top:10px">' +
              (actionActivated ? '✓ Đã khai mở quán chiếu' : realm.actionLabel) +
 '</button>' +
            (actionActivated ? '<p style="font-size:0.78rem;color:var(--sage);margin-top:7px;line-height:1.42">✨ ' + realm.actionDoneMsg + '</p>' : '') +
            (realm.sutraRoute ? '<button class="btn btn-secondary" id="btn-realm-game" style="width:100%;margin-top:7px">🎮 Trải nghiệm ' + realm.sutraTitle + ' →</button>' : '') +
 '</div>' +
 '</div>' +

 '<div class="universe-bottom-bar hud-interactive">' +
 '<span class="glass-pill" style="font-size:0.76rem">Chuyển nhanh sang cõi lân cận:</span>' +
          neighborBtns +
 '</div>';

      document.getElementById('btn-realm-universe').addEventListener('click', function () {
        ns.Audio.wood();
        ns.App.navigate('ban-do-kinh', { focusRealm: realmId });
      });

      var realmKarmaBtn = document.getElementById('btn-realm-karma');
      if (realmKarmaBtn) {
        realmKarmaBtn.addEventListener('click', function () {
          ns.Audio.chime();
          ns.App.navigate('banh-xe-luan-hoi', { focusRealm: realmId });
        });
      }

      var narrBtn = document.getElementById('btn-narration-play');
      if (narrBtn && ns.Audio.toggleNarration) {
        narrBtn.addEventListener('click', function () {
          ns.Audio.toggleNarration(realmId);
        });
      }

      document.getElementById('btn-realm-action').addEventListener('click', function () {
        if (!actionActivated) {
          actionActivated = true;
          ns.Audio.bell(320, 3.2);
          triggerActionEffect();
          renderHUD();
          ns.App.toast(realm.actionDoneMsg);
        } else {
          ns.Audio.chime();
        }
      });

      var gameBtn = document.getElementById('btn-realm-game');
      if (gameBtn && realm.sutraRoute) {
        gameBtn.addEventListener('click', function () {
          ns.Audio.chime();
          ns.App.navigate(realm.sutraRoute);
        });
      }

      hudEl.querySelectorAll('[data-jump]').forEach(function (b) {
        b.addEventListener('click', function () {
          ns.Audio.chime();
          ns.App.navigate('coi-the-gioi', { realmId: b.getAttribute('data-jump') });
        });
      });
    }

    renderHUD();

    var unsubNarration = ns.Audio.onNarrationStateChange
      ? ns.Audio.onNarrationStateChange(function () {
          ns.Audio.syncNarrationButton(document.getElementById('btn-narration-play'), realmId);
        })
 : function () {};

    ns.Three.setActiveController({
      scene: scene,
      camera: camera,
      orbit: orbit,
      onThemeChange: function () {},
      update: function (dt, elapsed) {
        animItems.forEach(function (fn) { fn(dt, elapsed); });
        ns.Three.animateAmbientParticles(motes, dt, elapsed);
      },
      cleanup: function () {
        unsubNarration();
        if (ns.Audio.stopNarration) ns.Audio.stopNarration(realmId);
      }
    });

    if (ns.Audio.playNarration) {
      ns.Audio.playNarration(realmId, { restart: true });
    }
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['coi-the-gioi'] = { mount: mount, REALMS: REALMS };
})(window);
