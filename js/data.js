(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  ns.Data = {
    /* ==================== 6 CHẶNG LỘ TRÌNH TU HỌC TỪ ZERO ĐẾN CHUYÊN SÂU ==================== */
    stages: [
      { id: 1, icon: '🌱', shortLabel: 'Chặng 1', title: 'Chặng 1: Khai Tâm, Đạo Đức & Hạnh Phúc Đời Thường', color: '#4E9A6F' },
      { id: 2, icon: '🧭', shortLabel: 'Chặng 2', title: 'Chặng 2: Nhân Quả, Tứ Diệu Đế & Thực Hành Chánh Niệm', color: '#3E84A8' },
      { id: 3, icon: '🔍', shortLabel: 'Chặng 3', title: 'Chặng 3: Tuệ Quán Vô Ngã, Duyên Khởi & Phá Kiến Chấp', color: '#C47B35' },
      { id: 4, icon: '🙏', shortLabel: 'Chặng 4', title: 'Chặng 4: Hiếu Đạo, Sám Hối, Đại Bi & Bồ-Tát Hạnh', color: '#D16D82' },
      { id: 5, icon: '🌅', shortLabel: 'Chặng 5', title: 'Chặng 5: Tín Nguyện Tịnh Độ & Nương Tựa Tâm Linh', color: '#C9893B' },
      { id: 6, icon: '💎', shortLabel: 'Chặng 6', title: 'Chặng 6: Bát Nhã, Duy Thức, Nhất Thừa & Thiền Trực Chỉ', color: '#7D68C8' }
    ],

    /* ==================== 52 PLAYABLE 3D MODULES (54 EXPERIENCES — SẮP XẾP THEO 6 CHẶNG) ==================== */
    modules: [
      /* --- 🌱 CHẶNG 1: KHAI TÂM, ĐẠO ĐỨC & HẠNH PHÚC ĐỜI THƯỜNG (10 MODULES) --- */
      {
        id: 'canh-buom',
        num: '01',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Tiểu Bộ Kinh (Khuddaka)',
        icon: '🦋',
        title: 'Cánh Bướm',
        shortDesc: 'Kinh Pháp Cú: Chọn lựa đời thường & chòm sao nhân duyên',
        color: 0xD98A4E,
        cardIds: ['phap-cu-nhan-duyen']
      },
      {
        id: 'can-kalama',
        num: '02',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Tăng Chi Bộ Kinh (Aṅguttara)',
        icon: '⚖️',
        title: 'Chiếc Cân Kalama',
        shortDesc: 'Kinh Kalama: Sàng lọc tin đồn & tự kiểm chứng bằng trí tuệ',
        color: 0x6A8EAE,
        cardIds: ['kinh-kalama']
      },
      {
        id: 'mui-ten-doc-malunkya',
        num: '03',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Trung Bộ Kinh (Majjhima)',
        icon: '🏹',
        title: 'Nhổ Mũi Tên Độc Trước',
        shortDesc: 'Tiểu Kinh Māluṅkya (MN 63): Dừng tranh luận siêu hình, chữa vết khổ ngay',
        color: 0xD96B43,
        cardIds: ['tieu-kinh-malunkya']
      },
      {
        id: 'kinh-hanh-phuc-38',
        num: '04',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Tiểu Bộ Kinh (Khuddaka)',
        icon: '🏛️',
        title: 'Tháp 38 Điềm Lành',
        shortDesc: 'Kinh Hạnh Phúc (Khp 5): Xây tháp điềm lành vững chãi giữa Bát Phong',
        color: 0xDF7A8E,
        cardIds: ['kinh-hanh-phuc-mangala']
      },
      {
        id: 'kinh-bai-vong-12',
        num: '05',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Tiểu Bộ Kinh (Khuddaka)',
        icon: '🚪',
        title: 'Đóng 12 Cửa Suy Đồi',
        shortDesc: 'Kinh Bại Vong (Parābhava): Nhận diện & khép kín các thói quen gây suy thoái',
        color: 0xB86B52,
        cardIds: ['kinh-bai-vong-parabhava']
      },
      {
        id: 'le-sau-phuong',
        num: '06',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Trường Bộ Kinh (Dīgha)',
        icon: '🧭',
        title: 'La Bàn Sáu Phương',
        shortDesc: 'Kinh Thi-ca-la-việt (DN 31): Thắp sáng 6 mối quan hệ & quy tắc tài chính 1-2-1',
        color: 0xC46545,
        cardIds: ['giao-tho-thi-ca-la-viet']
      },
      {
        id: 'vong-song-tu-bi',
        num: '07',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Tiểu Bộ Kinh (Khuddaka)',
        icon: '🌸',
        title: 'Vòng Sóng Từ Bi',
        shortDesc: 'Kinh Từ Bi (Metta): Lan tỏa 4 vòng ánh sáng chuyển hóa gai góc thành sen',
        color: 0xDF7A8E,
        cardIds: ['kinh-tu-bi']
      },
      {
        id: 'kinh-chau-bau-ratana',
        num: '08',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'tieu-thua',
        canonGroup: 'Tiểu Bộ Kinh (Khuddaka)',
        icon: '💎',
        title: 'Trụ Cột Đá Tam Bảo',
        shortDesc: 'Kinh Châu Báu (Ratana Sutta): Thắp 3 châu báu Phật–Pháp–Tăng vững trước gió',
        color: 0x5B9EA6,
        cardIds: ['kinh-chau-bau-ratana']
      },
      {
        id: 'bach-du-ngu-ngon',
        num: '09',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Niết Bàn & Địa Tạng',
        icon: '🎭',
        title: 'Rạp Ngụ Ngôn Bách Dụ',
        shortDesc: 'Kinh Bách Dụ: Giải mã các truyện ngụ ngôn hài hước soi rõ thói si mê',
        color: 0xD99A4E,
        cardIds: ['kinh-bach-du']
      },
      {
        id: 'di-giao-tam-kinh',
        num: '10',
        stage: 1,
        stageLabel: '🌱 Chặng 1',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Niết Bàn & Địa Tạng',
        icon: '🔦',
        title: 'Ngọn Đuốc Di Giáo',
        shortDesc: 'Kinh Di Giáo: Lấy Giới làm Thầy, chế tâm nhất xứ & 8 Pháp Đại Nhân',
        color: 0xE5A044,
        cardIds: ['kinh-di-giao-tam-kinh']
      },
      /* --- 🧭 CHẶNG 2: NHÂN QUẢ, TỨ DIỆU ĐẾ & THỰC HÀNH CHÁNH NIỆM (8 MODULES) --- */
      {
        id: 'tieu-nghiep-phan-biet',
        num: '11',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Trung Bộ Kinh (Majjhima)',
        icon: '🌳',
        title: 'Cây Nhân Quả Nghiệp Báo',
        shortDesc: 'Kinh Tiểu Nghiệp Phân Biệt (MN 135): Ghép 7 cặp nhân – quả chuyển nghiệp',
        color: 0x5E8C6F,
        cardIds: ['kinh-tieu-nghiep-phan-biet']
      },
      {
        id: 'choi-de-ngo',
        num: '12',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Tăng Chi • Tương Ưng • Trung Bộ',
        icon: '🧂',
        title: 'Chơi Để Ngộ',
        shortDesc: '3 thí nghiệm: Hạt Muối (AN), Mũi Tên 2 (SN) & Chiếc Bè (MN)',
        color: 0x5B9EA6,
        cardIds: ['hat-muoi', 'mui-ten-thu-hai', 'chiec-be-qua-song']
      },
      {
        id: 'chuyen-phap-luan',
        num: '13',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Tương Ưng Bộ Kinh (Saṃyutta)',
        icon: '☸️',
        title: 'Chuyển Pháp Luân',
        shortDesc: 'Kinh Chuyển Pháp Luân: Lên dây đàn Trung Đạo & xoay Bánh Xe 8 nan',
        color: 0xD4A24C,
        cardIds: ['chuyen-phap-luan']
      },
      {
        id: 'nhat-da-hien-gia',
        num: '14',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Trung Bộ Kinh (Majjhima)',
        icon: '🕯️',
        title: 'Ngọn Đèn Hiện Tại',
        shortDesc: 'Kinh Nhất Dạ Hiền Giả (MN 131): Buông quá khứ & tương lai về giây phút này',
        color: 0xE2A452,
        cardIds: ['kinh-nhat-da-hien-gia']
      },
      {
        id: 'quan-niem-hoi-tho',
        num: '15',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Trung Bộ Kinh (Majjhima)',
        icon: '🌬️',
        title: 'Nhịp Thở 16 Phép',
        shortDesc: 'Kinh Quán Niệm Hơi Thở (MN 118): Điều hòa 4 nhóm Thân–Thọ–Tâm–Pháp',
        color: 0x5E8C6F,
        cardIds: ['kinh-quan-niem-hoi-tho-mn118']
      },
      {
        id: 'man-hinh-hon-loan',
        num: '16',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Trung Bộ Kinh (Majjhima)',
        icon: '🍵',
        title: 'Tách Trà',
        shortDesc: 'Kinh Tứ Niệm Xứ: Rót trà chánh niệm giữa bão thông báo Tham–Sân–Si',
        color: 0x5E8C6F,
        cardIds: ['tu-niem-xu-tinh-thuc']
      },
      {
        id: 'bay-phep-lau-hoac',
        num: '17',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Trung Bộ Kinh (Majjhima)',
        icon: '🛡️',
        title: 'Bảy Chiếc Khiên Lậu Hoặc',
        shortDesc: 'Kinh Tất Cả Các Lậu Hoặc (MN 2): Chọn đúng 1 trong 7 chiến lược trị phiền não',
        color: 0x6A8EAE,
        cardIds: ['kinh-tat-ca-cac-lau-hoac']
      },
      {
        id: 'sa-mon-qua-trang-ram',
        num: '18',
        stage: 2,
        stageLabel: '🧭 Chặng 2',
        vehicle: 'tieu-thua',
        canonGroup: 'Trường Bộ Kinh (Dīgha)',
        icon: '🌕',
        title: 'Bậc Thang Sa-môn Quả',
        shortDesc: 'Kinh Sa-môn Quả (DN 2): Gỡ 5 Triền Cái & leo bậc thang quả báo hiện tại',
        color: 0xD4A24C,
        cardIds: ['kinh-sa-mon-qua-dn2']
      },
      /* --- 🔍 CHẶNG 3: TUỆ QUÁN VÔ NGÃ, DUYÊN KHỞI & PHÁ KIẾN CHẤP (6 MODULES) --- */
      {
        id: 'vo-nga-tuong',
        num: '19',
        stage: 3,
        stageLabel: '🔍 Chặng 3',
        vehicle: 'tieu-thua',
        canonGroup: 'Tương Ưng Bộ Kinh (Saṃyutta)',
        icon: '🫧',
        title: 'Quán Ngũ Uẩn Vô Ngã',
        shortDesc: 'Kinh Vô Ngã Tướng (SN 22.59): Bóc tách 5 lớp chấp thủ “của tôi / là tôi”',
        color: 0x5B9EA6,
        cardIds: ['kinh-vo-nga-tuong']
      },
      {
        id: 'kinh-lua-chay',
        num: '20',
        stage: 3,
        stageLabel: '🔍 Chặng 3',
        vehicle: 'tieu-thua',
        canonGroup: 'Tương Ưng Bộ Kinh (Saṃyutta)',
        icon: '🔥',
        title: 'Dập Lửa Sáu Căn',
        shortDesc: 'Kinh Lửa Cháy (SN 35.28): Ngừng tiếp củi Tham–Sân–Si cho 6 giác quan',
        color: 0xE06040,
        cardIds: ['kinh-lua-chay-sn35']
      },
      {
        id: 'duyen-khoi-12-mat-xich',
        num: '21',
        stage: 3,
        stageLabel: '🔍 Chặng 3',
        vehicle: 'tieu-thua',
        canonGroup: 'Tương Ưng Bộ Kinh (Saṃyutta)',
        icon: '🔗',
        title: '12 Mắt Xích Duyên Khởi',
        shortDesc: 'Kinh Duyên Khởi (SN 12.2): Quan sát vòng 12 duyên & cắt điểm Thọ → Ái',
        color: 0xD4A24C,
        cardIds: ['kinh-duyen-khoi-sn12']
      },
      {
        id: 'dai-duyen-danh-sac',
        num: '22',
        stage: 3,
        stageLabel: '🔍 Chặng 3',
        vehicle: 'tieu-thua',
        canonGroup: 'Trường Bộ Kinh (Dīgha)',
        icon: '🌾',
        title: 'Hai Bó Lau Tương Y',
        shortDesc: 'Kinh Đại Duyên (DN 15): Cân bằng Danh Sắc ↔ Thức nương tựa nhau',
        color: 0xC48A45,
        cardIds: ['kinh-dai-duyen-dn15']
      },
      {
        id: 'pham-vong-luoi-tri-tue',
        num: '23',
        stage: 3,
        stageLabel: '🔍 Chặng 3',
        vehicle: 'tieu-thua',
        canonGroup: 'Trường Bộ Kinh (Dīgha)',
        icon: '🕸️',
        title: 'Lưới Trí Tuệ Phạm Võng',
        shortDesc: 'Kinh Phạm Võng (DN 1): Giữ tâm bất động trước khen chê & tháo 62 tà kiến',
        color: 0xC46545,
        cardIds: ['kinh-pham-vong-dn1']
      },
      {
        id: 'chua-ti-hon',
        num: '24',
        stage: 3,
        stageLabel: '🔍 Chặng 3',
        vehicle: 'tieu-thua',
        canonGroup: 'Trường Bộ Kinh (Dīgha)',
        icon: '🏯',
        title: 'Ngôi Chùa',
        shortDesc: 'Kinh Đại Bát Niết Bàn: Khám phá 7 biểu tượng chùa & giải ảo mê tín',
        color: 0xC46545,
        cardIds: ['giai-ao-chua-ti-hon']
      },
      /* --- 🙏 CHẶNG 4: HIẾU ĐẠO, SÁM HỐI, ĐẠI BI & BỒ-TÁT HẠNH (9 MODULES) --- */
      {
        id: 'vu-lan-bao-hieu',
        num: '25',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Niết Bàn & Địa Tạng',
        icon: '🌹',
        title: 'Đóa Hồng Đại Hiếu',
        shortDesc: 'Kinh Vu Lan: Gửi ân sâu cha mẹ & nở đóa hồng hiếu hạnh đúng Chánh pháp',
        color: 0xE07288,
        cardIds: ['kinh-vu-lan-bao-hieu']
      },
      {
        id: 'dia-tang-dai-nguyen',
        num: '26',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Niết Bàn & Địa Tạng',
        icon: '🏮',
        title: 'Đèn Trong Hầm Tối',
        shortDesc: 'Kinh Địa Tạng: Cầm Minh Châu thắp đèn cho người lạc, sáng luôn đường mình',
        color: 0xE5A044,
        cardIds: ['dia-tang-dai-nguyen']
      },
      {
        id: 'thuy-sam-cam-lo',
        num: '27',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Niết Bàn & Địa Tạng',
        icon: '💧',
        title: 'Nước Tam Muội Thủy Sám',
        shortDesc: 'Kinh Từ Bi Thủy Sám: Rưới nước Cam Lồ hóa giải kiêu mạn & oan khiên',
        color: 0x4DA6C8,
        cardIds: ['kinh-tu-bi-thuy-sam']
      },
      {
        id: 'pho-mon-quan-am',
        num: '28',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Pháp Hoa',
        icon: '🌊',
        title: 'Lắng Nghe Phổ Môn',
        shortDesc: 'Kinh Phổ Môn: Lắng nghe sâu & hóa giải nghịch cảnh bằng lòng Từ Vô Úy',
        color: 0x5AA9C8,
        cardIds: ['kinh-pho-mon-quan-am']
      },
      {
        id: 'dai-bi-thien-thu',
        num: '29',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Pháp Hoa',
        icon: '👐',
        title: 'Thiên Thủ Đại Bi Tâm',
        shortDesc: 'Kinh Đại Bi Tâm Đà La Ni: Mở 10 Tâm Tướng Đại Bi & vòng hào quang nghìn tay',
        color: 0xD97CA0,
        cardIds: ['kinh-dai-bi-tam-da-la-ni']
      },
      {
        id: 'duoc-su-luu-ly',
        num: '30',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Mật Tông & Dược Sư',
        icon: '💠',
        title: 'Lưu Ly Chữa Lành',
        shortDesc: 'Kinh Dược Sư: Đồng bộ Tam Mật Thân–Khẩu–Ý hàn gắn tinh thể lưu ly',
        color: 0x3D8FD6,
        cardIds: ['duoc-su-luu-ly']
      },
      {
        id: 'pham-vong-bo-tat-gioi',
        num: '31',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Pháp Hoa',
        icon: '📿',
        title: 'Tam Tụ Tịnh Giới',
        shortDesc: 'Kinh Phạm Võng Bồ Tát Giới: Dứt ác – làm lành – độ sinh qua 3 vòng giới',
        color: 0xD96B43,
        cardIds: ['kinh-pham-vong-bo-tat']
      },
      {
        id: 'kim-quang-minh-trong-vang',
        num: '32',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Mật Tông & Dược Sư',
        icon: '🥁',
        title: 'Tiếng Trống Vàng Sám Hối',
        shortDesc: 'Kinh Kim Quang Minh: Gõ Trống Vàng sám hối chân thành & chuyển hóa lỗi lầm',
        color: 0xE2B254,
        cardIds: ['kinh-kim-quang-minh']
      },
      {
        id: 'pho-hien-thap-nguyen',
        num: '33',
        stage: 4,
        stageLabel: '🙏 Chặng 4',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Hoa Nghiêm',
        icon: '🐘',
        title: 'Thập Đại Nguyện Vương',
        shortDesc: 'Kinh Phổ Hiền Hạnh Nguyện: Thắp trọn 10 Đại Nguyện Vương bất tận',
        color: 0x4EA8DE,
        cardIds: ['kinh-pho-hien-hanh-nguyen']
      },
      /* --- 🌅 CHẶNG 5: TÍN NGUYỆN TỊNH ĐỘ & NƯƠNG TỰA TÂM LINH (4 MODULES) --- */
      {
        id: 'ao-sen-tinh-do',
        num: '34',
        stage: 5,
        stageLabel: '🌅 Chặng 5',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Tịnh Độ',
        icon: '🪷',
        title: 'Ao Sen Thất Bảo',
        shortDesc: 'Kinh A Di Đà: 7 nhịp nhất tâm xua tan sương mù, nở 7 đóa sen ánh sáng',
        color: 0xE89BB5,
        cardIds: ['tinh-do-ao-sen']
      },
      {
        id: 'vo-luong-tho-48',
        num: '35',
        stage: 5,
        stageLabel: '🌅 Chặng 5',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Tịnh Độ',
        icon: '🌟',
        title: '48 Đại Nguyện Pháp Tạng',
        shortDesc: 'Kinh Vô Lượng Thọ: Thắp sáng chòm sao đại nguyện & trừ Ngũ Ác',
        color: 0xE89BB5,
        cardIds: ['kinh-vo-luong-tho']
      },
      {
        id: 'quan-vo-luong-tho-16',
        num: '36',
        stage: 5,
        stageLabel: '🌅 Chặng 5',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Tịnh Độ',
        icon: '🌅',
        title: 'Quán Mặt Trời Lặn',
        shortDesc: 'Kinh Quán Vô Lượng Thọ: Thực hành Tam Phước & 16 phép quán Cực Lạc',
        color: 0xE88E68,
        cardIds: ['kinh-quan-vo-luong-tho']
      },
      {
        id: 'di-lac-long-hoa',
        num: '37',
        stage: 5,
        stageLabel: '🌅 Chặng 5',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Tịnh Độ',
        icon: '🌺',
        title: 'Hội Long Hoa & Đâu Suất',
        shortDesc: 'Kinh Di Lặc: Vun bồi 6 pháp lành & nở cây Long Hoa Nhân Gian Tịnh Độ',
        color: 0xE8A86C,
        cardIds: ['kinh-di-lac-tam-kinh']
      },
      /* --- 💎 CHẶNG 6: BÁT NHÃ, DUY THỨC, NHẤT THỪA & THIỀN TRỰC CHỈ (15 MODULES) --- */
      {
        id: 'bat-nha-tam-kinh',
        num: '38',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Bát Nhã',
        icon: '💎',
        title: 'Sắc Tức Thị Không',
        shortDesc: 'Bát Nhã Tâm Kinh: Thấu kính Ngũ Uẩn biến khối đặc thành hạt ánh sáng',
        color: 0x8F7CE2,
        cardIds: ['bat-nha-tam-kinh']
      },
      {
        id: 'cat-vo-thuong',
        num: '39',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Bát Nhã',
        icon: '⏳',
        title: 'Cát Vô Thường',
        shortDesc: 'Kinh Kim Cang: Rắc 14.000 hạt cát Mạn-đà-la rồi thổi gió buông xả',
        color: 0xE2B254,
        cardIds: ['kim-cang-vo-thuong']
      },
      {
        id: 'nhan-vuong-ho-quoc',
        num: '40',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Mật Tông & Dược Sư',
        icon: '🏰',
        title: 'Thành Lũy Đức Nhân',
        shortDesc: 'Kinh Nhân Vương Hộ Quốc: Dựng thành lũy Đức Nhân, 5 Bậc Nhẫn & Bát Nhã',
        color: 0x3D8FD6,
        cardIds: ['kinh-nhan-vuong-ho-quoc']
      },
      {
        id: 'duy-ma-cat-bat-nhi',
        num: '41',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Duy Ma Cật',
        icon: '☯️',
        title: 'Căn Phòng Bất Nhị',
        shortDesc: 'Kinh Duy Ma Cật: Hợp nhất các cặp nhị nguyên khen/chê, đời/đạo',
        color: 0x7A9E7E,
        cardIds: ['duy-ma-cat-bat-nhi']
      },
      {
        id: 'duy-thuc-hat-giong',
        num: '42',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Duy Thức',
        icon: '🌱',
        title: 'Hạt Giống A-Lại-Da',
        shortDesc: 'Kinh Giải Thâm Mật: Tưới nước tầng tâm thức để chuyển gai góc thành hoa',
        color: 0x62A87C,
        cardIds: ['duy-thuc-hat-giong']
      },
      {
        id: 'thang-man-su-tu-hong',
        num: '43',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Duy Thức',
        icon: '🦁',
        title: 'Tiếng Hống Như Lai Tạng',
        shortDesc: 'Kinh Thắng Man: Xua tan khách trần phiền não, hiển lộ Tự Tánh Thanh Tịnh',
        color: 0xD98A4E,
        cardIds: ['kinh-thang-man']
      },
      {
        id: 'dai-bao-tich-49',
        num: '44',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Hoa Nghiêm',
        icon: '👑',
        title: 'Kho Báu Đại Bảo Tích',
        shortDesc: 'Kinh Đại Bảo Tích: Quy tụ bảo châu Trung Đạo, Vô Sân & hạnh Cư Sĩ',
        color: 0x5A9CD8,
        cardIds: ['kinh-dai-bao-tich']
      },
      {
        id: 'vo-luong-nghia-mot-phap',
        num: '45',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Pháp Hoa',
        icon: '🪷',
        title: 'Một Pháp Vô Lượng Nghĩa',
        shortDesc: 'Kinh Vô Lượng Nghĩa: Từ Một Pháp Vô Tướng khai mở 10 công đức bất tư nghì',
        color: 0x9B7CE2,
        cardIds: ['kinh-vo-luong-nghia']
      },
      {
        id: 'phap-hoa-nha-lua',
        num: '46',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Pháp Hoa',
        icon: '🔥',
        title: 'Ngôi Nhà Lửa',
        shortDesc: 'Kinh Pháp Hoa: Dùng 3 cỗ xe phương tiện dẫn thoát nhà lửa về Nhất Thừa',
        color: 0xD96B43,
        cardIds: ['phap-hoa-nha-lua']
      },
      {
        id: 'luoi-ngoc-hoa-nghiem',
        num: '47',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Hoa Nghiêm',
        icon: '🕸️',
        title: 'Lưới Ngọc Đế Thích',
        shortDesc: 'Kinh Hoa Nghiêm: Chạm 1 viên ngọc làm bừng sáng toàn mạng lưới tương duyên',
        color: 0x4EA8DE,
        cardIds: ['hoa-nghiem-luoi-ngoc']
      },
      {
        id: 'lang-gia-ngon-tay-trang',
        num: '48',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Duy Thức',
        icon: '🌙',
        title: 'Biển Tàng Thức Lăng Già',
        shortDesc: 'Kinh Lăng Già: Lắng sóng chuyển thức & nhìn mặt trăng thay vì ngón tay',
        color: 0x62A87C,
        cardIds: ['kinh-lang-gia-tam-an']
      },
      {
        id: 'thu-lang-nghiem-7-noi',
        num: '49',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Bát Nhã',
        icon: '👁️',
        title: 'Thất Xứ Trưng Tâm',
        shortDesc: 'Kinh Thủ Lăng Nghiêm: Truy tìm tâm ở 7 nơi & quay về Nhĩ Căn Viên Thông',
        color: 0x8F7CE2,
        cardIds: ['kinh-thu-lang-nghiem']
      },
      {
        id: 'vien-giac-tu-benh',
        num: '50',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Thiền Tông',
        icon: '⭕',
        title: 'Gỡ Tứ Bệnh Thiền',
        shortDesc: 'Kinh Viên Giác: Phá Tác – Nhậm – Chỉ – Diệt để “Tri huyễn tức ly”',
        color: 0x9BB0C8,
        cardIds: ['kinh-vien-giac']
      },
      {
        id: 'thien-tong-guong-sang',
        num: '51',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Kinh Thiền Tông',
        icon: '🪞',
        title: 'Gương Không Bụi',
        shortDesc: 'Pháp Bảo Đàn Kinh: Từ lau bụi tiệm tu đến đốn ngộ bản tâm trong vắt',
        color: 0xB8C4D4,
        cardIds: ['thien-tong-guong-sang']
      },
      {
        id: 'niet-ban-phat-tanh',
        num: '52',
        stage: 6,
        stageLabel: '💎 Chặng 6',
        vehicle: 'dai-thua',
        canonGroup: 'Hệ Niết Bàn & Địa Tạng',
        icon: '🔮',
        title: 'Viên Ngọc Phật Tánh',
        shortDesc: 'Kinh Đại Bát Niết Bàn Đại Thừa: Khai mở viên ngọc Phật tánh & Tứ Đức',
        color: 0xD4A24C,
        cardIds: ['kinh-niet-ban-dai-thua']
      }
    ],

    /* ==================== BẢN ĐỒ KINH ĐIỂN TOÀN DIỆN (TIỂU THỪA -> ĐẠI THỪA — 54 KINH) ==================== */
    sutraMapGroups: [
      /* --- PHẦN I: PHẬT GIÁO NGUYÊN THỦY / TIỂU THỪA --- */
      {
        id: 'truong-bo',
        vehicle: 'tieu-thua',
        vehicleLabel: 'Tiểu Thừa / Nguyên Thủy',
        name: '1. Trường Bộ Kinh',
        paliSanskrit: 'Dīgha Nikāya • Trường A-hàm',
        summary: 'Những bài kinh dài đặt nền tảng đạo đức, tự lực giác ngộ và lời di huấn cuối cùng của Đức Phật.',
        color: '#C46545',
        entries: [
          {
            id: 'dn-16',
            sutraName: 'Kinh Đại Bát Niết Bàn (DN 16)',
            core: 'Tự thắp đuốc lên mà đi — Đạo Phật là con đường tỉnh thức, không phải mê tín cầu xin.',
            gameTitle: '24. Ngôi Chùa Tí Hon',
            route: 'chua-ti-hon',
            cardId: 'giai-ao-chua-ti-hon'
          },
          {
            id: 'dn-1',
            sutraName: 'Kinh Phạm Võng (DN 1 — 62 Tà Kiến)',
            core: 'Thái độ bất động trước khen chê, ba tầng Giới đức và tấm lưới trí tuệ bao trùm 62 tà kiến.',
            gameTitle: '23. Lưới Trí Tuệ Phạm Võng',
            route: 'pham-vong-luoi-tri-tue',
            cardId: 'kinh-pham-vong-dn1'
          },
          {
            id: 'dn-2',
            sutraName: 'Kinh Sa-môn Quả (DN 2)',
            core: 'Vua A-xà-thế yết kiến đêm trăng rằm: Lục Sư Ngoại Đạo và 14 bậc quả báo thiết thực hiện tại.',
            gameTitle: '18. Bậc Thang Sa-môn Quả',
            route: 'sa-mon-qua-trang-ram',
            cardId: 'kinh-sa-mon-qua-dn2'
          },
          {
            id: 'dn-31',
            sutraName: 'Kinh Giáo Thọ Thi-ca-la-việt (DN 31 — Lễ Sáu Phương)',
            core: 'Luật Nghi Cư Sĩ: 6 cửa hao tài, 4 hạng bạn lành–xấu, quy tắc tài chính 1-2-1 và đạo đức 6 phương.',
            gameTitle: '06. La Bàn Sáu Phương',
            route: 'le-sau-phuong',
            cardId: 'giao-tho-thi-ca-la-viet'
          },
          {
            id: 'dn-15',
            sutraName: 'Kinh Đại Duyên (DN 15 — Danh Sắc ↔ Thức)',
            core: 'Đối thoại với Tôn giả A-nan về Duyên Khởi thâm sâu, vòng tương y Danh Sắc ↔ Thức và 9 mắt xích xã hội.',
            gameTitle: '22. Hai Bó Lau Tương Y',
            route: 'dai-duyen-danh-sac',
            cardId: 'kinh-dai-duyen-dn15'
          }
        ]
      },
      {
        id: 'trung-bo',
        vehicle: 'tieu-thua',
        vehicleLabel: 'Tiểu Thừa / Nguyên Thủy',
        name: '2. Trung Bộ Kinh',
        paliSanskrit: 'Majjhima Nikāya • Trung A-hàm',
        summary: 'Tinh hoa thực hành chánh niệm, quán chiếu thân tâm và thái độ không chấp chặt phương tiện.',
        color: '#5E8C6F',
        entries: [
          {
            id: 'mn-22',
            sutraName: 'Kinh Ví Dụ Con Rắn / Chiếc Bè (MN 22)',
            core: 'Giáo pháp như chiếc bè qua sông — dùng để vượt khổ chứ không vác nặng trên vai.',
            gameTitle: '12C. Chiếc Bè Qua Sông',
            route: 'choi-de-ngo',
            opts: { lab: 'raft' },
            cardId: 'chiec-be-qua-song'
          },
          {
            id: 'mn-10',
            sutraName: 'Kinh Tứ Niệm Xứ (MN 10)',
            core: 'Gọi tên rõ ràng Tham, Sân, Tán loạn ngay khi khởi lên để làm chủ tâm trí.',
            gameTitle: '16. Tách Trà Chánh Niệm',
            route: 'man-hinh-hon-loan',
            cardId: 'tu-niem-xu-tinh-thuc'
          },
          {
            id: 'mn-118',
            sutraName: 'Kinh Quán Niệm Hơi Thở (MN 118)',
            core: '16 phép thở chánh niệm trọn vẹn (Thân – Thọ – Tâm – Pháp) làm viên mãn Tứ Niệm Xứ & Thất Giác Chi.',
            gameTitle: '15. Nhịp Thở 16 Phép',
            route: 'quan-niem-hoi-tho',
            cardId: 'kinh-quan-niem-hoi-tho-mn118'
          },
          {
            id: 'mn-131',
            sutraName: 'Kinh Nhất Dạ Hiền Giả / Người Biết Sống Một Mình (MN 131)',
            core: 'Quá khứ không truy tìm, tương lai không ước vọng — tuệ quán pháp hiện tại không rung chuyển.',
            gameTitle: '14. Ngọn Đèn Hiện Tại',
            route: 'nhat-da-hien-gia',
            cardId: 'kinh-nhat-da-hien-gia'
          },
          {
            id: 'mn-135',
            sutraName: 'Kinh Tiểu Nghiệp Phân Biệt (MN 135 — Nhân Quả Nghiệp Báo)',
            core: 'Chúng sinh là chủ nhân và thừa tự của nghiệp: 7 cặp nhân quả sai biệt nhân sinh & chuyển nghiệp.',
            gameTitle: '11. Cây Nhân Quả Nghiệp Báo',
            route: 'tieu-nghiep-phan-biet',
            cardId: 'kinh-tieu-nghiep-phan-biet'
          },
          {
            id: 'mn-2',
            sutraName: 'Kinh Tất Cả Các Lậu Hoặc (MN 2 — 7 Phương Pháp)',
            core: 'Như Lý Tác Ý và 7 chiến lược đoạn trừ phiền não: Tri kiến, Phòng hộ, Thọ dụng, Kham nhẫn, Tránh né, Trừ diệt, Tu tập.',
            gameTitle: '17. Bảy Chiếc Khiên Lậu Hoặc',
            route: 'bay-phep-lau-hoac',
            cardId: 'kinh-tat-ca-cac-lau-hoac'
          },
          {
            id: 'mn-63',
            sutraName: 'Tiểu Kinh Māluṅkya (MN 63 — Dụ Ngôn Mũi Tên Độc)',
            core: '10 câu hỏi siêu hình bất định và dụ ngôn mũi tên độc: Đạo Phật là y học chữa khổ ngay hiện tại.',
            gameTitle: '03. Nhổ Mũi Tên Độc Trước',
            route: 'mui-ten-doc-malunkya',
            cardId: 'tieu-kinh-malunkya'
          }
        ]
      },
      {
        id: 'tuong-ung-bo',
        vehicle: 'tieu-thua',
        vehicleLabel: 'Tiểu Thừa / Nguyên Thủy',
        name: '3. Tương Ưng Bộ Kinh',
        paliSanskrit: 'Saṃyutta Nikāya • Tạp A-hàm',
        summary: 'Hệ thống kinh ngắn theo chủ đề cốt lõi: Trung Đạo, Tứ Diệu Đế, Bát Chánh Đạo, Duyên Khởi và Thọ.',
        color: '#D4A24C',
        entries: [
          {
            id: 'sn-36-6',
            sutraName: 'Kinh Mũi Tên (SN 36.6)',
            core: 'Sự cố là mũi tên thứ 1; chuỗi suy diễn dằn vặt là mũi tên thứ 2 do chính ta tự bắn.',
            gameTitle: '12B. Mũi Tên Thứ Hai',
            route: 'choi-de-ngo',
            opts: { lab: 'arrow' },
            cardId: 'mui-ten-thu-hai'
          },
          {
            id: 'sn-56-11',
            sutraName: 'Kinh Chuyển Pháp Luân (SN 56.11)',
            core: 'Con đường Trung Đạo tránh hai cực đoan căng cứng và buông thả; Bát Chánh Đạo.',
            gameTitle: '13. Bánh Xe Chuyển Pháp Luân',
            route: 'chuyen-phap-luan',
            cardId: 'chuyen-phap-luan'
          },
          {
            id: 'sn-12-2',
            sutraName: 'Kinh Duyên Khởi (SN 12.2 — 12 Nhân Duyên)',
            core: 'Ai thấy Duyên Khởi là thấy Pháp: 12 mắt xích Lưu chuyển – Hoàn diệt và điểm cắt luân hồi tại Thọ → Ái.',
            gameTitle: '21. 12 Mắt Xích Duyên Khởi',
            route: 'duyen-khoi-12-mat-xich',
            cardId: 'kinh-duyen-khoi-sn12'
          },
          {
            id: 'sn-22-59',
            sutraName: 'Kinh Vô Ngã Tướng (SN 22.59 — Bài Pháp Thứ Hai)',
            core: 'Phân tích Ngũ Uẩn vô ngã, công thức phá 3 chấp thủ (Netaṃ mama) và 5 Tỳ-khưu chứng A-la-hán.',
            gameTitle: '19. Quán Ngũ Uẩn Vô Ngã',
            route: 'vo-nga-tuong',
            cardId: 'kinh-vo-nga-tuong'
          },
          {
            id: 'sn-35-28',
            sutraName: 'Kinh Lửa Cháy (SN 35.28 — Bài Pháp Thứ Ba)',
            core: 'Hoàn tất bộ ba bài pháp đầu tiên: 6 căn – 6 trần đang bốc cháy vì lửa Tham–Sân–Si & 1.000 vị chứng A-la-hán.',
            gameTitle: '20. Dập Lửa Sáu Căn',
            route: 'kinh-lua-chay',
            cardId: 'kinh-lua-chay-sn35'
          }
        ]
      },
      {
        id: 'tang-chi-bo',
        vehicle: 'tieu-thua',
        vehicleLabel: 'Tiểu Thừa / Nguyên Thủy',
        name: '4. Tăng Chi Bộ Kinh',
        paliSanskrit: 'Aṅguttara Nikāya • Tăng Nhất A-hàm',
        summary: 'Các bài kinh phân loại theo pháp số, giàu tính thực tiễn cho người sống giữa đời thường.',
        color: '#5B9EA6',
        entries: [
          {
            id: 'an-3-99',
            sutraName: 'Kinh Hạt Muối (AN 3.99)',
            core: 'Cùng một nắm muối phiền não, ly nước nhỏ thì mặn chát nhưng dòng sông lớn vẫn ngọt lành.',
            gameTitle: '12A. Hạt Muối & Dòng Sông',
            route: 'choi-de-ngo',
            opts: { lab: 'salt' },
            cardId: 'hat-muoi'
          },
          {
            id: 'an-3-65',
            sutraName: 'Kinh Kalama (AN 3.65)',
            core: 'Tự do tư duy: không tin mù quáng vào tin đồn, số đông hay uy quyền mà tự kiểm chứng.',
            gameTitle: '02. Chiếc Cân Kalama',
            route: 'can-kalama',
            cardId: 'kinh-kalama'
          }
        ]
      },
      {
        id: 'tieu-bo',
        vehicle: 'tieu-thua',
        vehicleLabel: 'Tiểu Thừa / Nguyên Thủy',
        name: '5. Tiểu Bộ Kinh',
        paliSanskrit: 'Khuddaka Nikāya',
        summary: 'Tuyển tập thi kệ súc tích, lời dạy về nhân quả trong từng ý niệm và tâm Từ Bi rộng lớn.',
        color: '#DF7A8E',
        entries: [
          {
            id: 'dhp-2',
            sutraName: 'Kinh Pháp Cú (Dhammapada, kệ 2)',
            core: 'Ý dẫn đầu các pháp; từng lựa chọn nhỏ hôm nay dệt nên bầu không khí của cả ngày.',
            gameTitle: '01. Hiệu Ứng Cánh Bướm',
            route: 'canh-buom',
            cardId: 'phap-cu-nhan-duyen'
          },
          {
            id: 'sn-1-8',
            sutraName: 'Kinh Từ Bi (Metta Sutta — Sn 1.8)',
            core: 'Nuôi dưỡng tình thương không điều kiện lan tỏa từ chính mình tới muôn loài.',
            gameTitle: '07. Vòng Sóng Từ Bi',
            route: 'vong-song-tu-bi',
            cardId: 'kinh-tu-bi'
          },
          {
            id: 'kp-5',
            sutraName: 'Kinh Hạnh Phúc / Kinh Điềm Lành (Khp 5 — 38 Pháp)',
            core: '38 pháp hạnh phúc tối thượng từ đạo đức gia đình, hiếu thảo đến tâm bất động trước Bát Phong.',
            gameTitle: '04. Tháp 38 Điềm Lành',
            route: 'kinh-hanh-phuc-38',
            cardId: 'kinh-hanh-phuc-mangala'
          },
          {
            id: 'snp-2-1',
            sutraName: 'Kinh Châu Báu (Ratana Sutta — Tam Kinh Hộ Trì)',
            core: 'Hoàn tất Tam Kinh Hộ Trì: Hóa giải đại dịch thành Tỳ-xá-ly, 12 châu báu Tam Bảo và Trụ Cột Đá bất động.',
            gameTitle: '08. Trụ Cột Đá Tam Bảo',
            route: 'kinh-chau-bau-ratana',
            cardId: 'kinh-chau-bau-ratana'
          },
          {
            id: 'snp-1-6',
            sutraName: 'Kinh Bại Vong (Parābhava Sutta — 12 Cửa Suy Đồi)',
            core: 'Cặp bài trùng với Kinh Hạnh Phúc: Chẩn đoán 12 nguyên nhân suy đồi cá nhân, gia đình và quản trị.',
            gameTitle: '05. Đóng 12 Cửa Suy Đồi',
            route: 'kinh-bai-vong-12',
            cardId: 'kinh-bai-vong-parabhava'
          }
        ]
      },

      /* --- PHẦN II: PHẬT GIÁO ĐẠI THỪA --- */
      {
        id: 'bat-nha',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '6. Hệ Kinh Bát Nhã',
        paliSanskrit: 'Prajñāpāramitā (Trí Tuệ Tánh Không)',
        summary: 'Nền tảng trí tuệ Đại thừa: thấy rõ vô thường, duyên sinh và bản chất Tánh Không để tự do tuyệt đối.',
        color: '#8F7CE2',
        entries: [
          {
            id: 'kim-cang',
            sutraName: 'Kinh Kim Cang Bát Nhã',
            core: 'Tất cả pháp hữu vi như mộng huyễn bọt bóng — dốc lòng kiến tạo nhưng thản nhiên buông xả.',
            gameTitle: '39. Cát Vô Thường Mạn-đà-la',
            route: 'cat-vo-thuong',
            cardId: 'kim-cang-vo-thuong'
          },
          {
            id: 'tam-kinh',
            sutraName: 'Bát Nhã Ba La Mật Đa Tâm Kinh',
            core: 'Sắc tức thị Không, Không tức thị Sắc — nhìn thấu 5 uẩn do duyên hợp để không còn sợ hãi.',
            gameTitle: '38. Sắc Tức Thị Không',
            route: 'bat-nha-tam-kinh',
            cardId: 'bat-nha-tam-kinh'
          },
          {
            id: 'lang-nghiem',
            sutraName: 'Kinh Đại Phật Đảnh Thủ Lăng Nghiêm',
            core: 'Thất Xứ Trưng Tâm, 10 lần hiển Tánh Thấy, 25 Pháp Viên Thông (Nhĩ Căn) và 50 Cảnh Giới Ấm Ma.',
            gameTitle: '49. Thất Xứ Trưng Tâm',
            route: 'thu-lang-nghiem-7-noi',
            cardId: 'kinh-thu-lang-nghiem'
          }
        ]
      },
      {
        id: 'phap-hoa',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '7. Hệ Kinh Pháp Hoa',
        paliSanskrit: 'Saddharmapuṇḍarīka (Nhất Thừa Bình Đẳng)',
        summary: 'Khẳng định mọi chúng sinh đều có Phật tánh và nghệ thuật dùng phương tiện thiện xảo để cứu giúp.',
        color: '#D96B43',
        entries: [
          {
            id: 'phap-hoa-1',
            sutraName: 'Kinh Diệu Pháp Liên Hoa (Phẩm Thí Dụ)',
            core: 'Phương tiện thiện xảo dẫn người thoát khỏi ngôi nhà lửa khổ đau, quy về một cỗ xe bình an.',
            gameTitle: '46. Ngôi Nhà Lửa & Ba Cỗ Xe',
            route: 'phap-hoa-nha-lua',
            cardId: 'phap-hoa-nha-lua'
          },
          {
            id: 'pho-mon',
            sutraName: 'Kinh Phổ Môn (Phẩm 25 — Quán Thế Âm Bồ Tát)',
            core: 'Lòng Đại Bi vô úy vượt 7 đại nạn, chuyển hóa 3 độc, 32 ứng hóa thân và hạnh Lắng Nghe sâu sắc.',
            gameTitle: '28. Lắng Nghe Phổ Môn',
            route: 'pho-mon-quan-am',
            cardId: 'kinh-pho-mon-quan-am'
          },
          {
            id: 'pham-vong-bo-tat',
            sutraName: 'Kinh Phạm Võng Bồ Tát Giới (10 Giới Trọng & 48 Giới Khinh)',
            core: 'Bộ luật tối thượng của Đại Thừa: Hiếu danh vi giới, 58 giới Bồ-tát và Tam Tụ Tịnh Giới.',
            gameTitle: '31. Tam Tụ Tịnh Giới',
            route: 'pham-vong-bo-tat-gioi',
            cardId: 'kinh-pham-vong-bo-tat'
          },
          {
            id: 'dai-bi-tam',
            sutraName: 'Kinh Đại Bi Tâm Đà La Ni (Kinh Gốc Chú Đại Bi)',
            core: '84 câu Chú Đại Bi, Thiên Thủ Thiên Nhãn, 10 Tâm Tướng Đại Bi và 15 điều lành – trừ 15 ác tử.',
            gameTitle: '29. Thiên Thủ Đại Bi Tâm',
            route: 'dai-bi-thien-thu',
            cardId: 'kinh-dai-bi-tam-da-la-ni'
          },
          {
            id: 'vo-luong-nghia',
            sutraName: 'Kinh Đại Thừa Vô Lượng Nghĩa (Khai Kinh Pháp Hoa)',
            core: 'Kinh Khai Kinh Pháp Hoa Tam Bộ: Vô lượng nghĩa từ Một Pháp (Vô Tướng) sinh và 10 Công Đức bất tư nghì.',
            gameTitle: '45. Một Pháp Vô Lượng Nghĩa',
            route: 'vo-luong-nghia-mot-phap',
            cardId: 'kinh-vo-luong-nghia'
          }
        ]
      },
      {
        id: 'hoa-nghiem',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '8. Hệ Kinh Hoa Nghiêm',
        paliSanskrit: 'Avataṃsaka (Trùng Trùng Duyên Khởi)',
        summary: 'Tầm nhìn vũ trụ sâu rộng về sự liên kết mật thiết giữa từng cá nhân với toàn thể vạn vật.',
        color: '#4EA8DE',
        entries: [
          {
            id: 'hoa-nghiem-1',
            sutraName: 'Kinh Đại Phương Quảng Phật Hoa Nghiêm',
            core: 'Một trong tất cả, tất cả trong một — như Lưới Ngọc Đế Thích phản chiếu lẫn nhau.',
            gameTitle: '47. Lưới Ngọc Đế Thích',
            route: 'luoi-ngoc-hoa-nghiem',
            cardId: 'hoa-nghiem-luoi-ngoc'
          },
          {
            id: 'pho-hien',
            sutraName: 'Kinh Phổ Hiền Hạnh Nguyện (Phẩm 40 Hoa Nghiêm)',
            core: '10 Đại Nguyện Vương vô tận của Bồ-tát Phổ Hiền và Kinh thứ 5 Tịnh Độ Ngũ Kinh dẫn về Cực Lạc.',
            gameTitle: '33. Thập Đại Nguyện Vương',
            route: 'pho-hien-thap-nguyen',
            cardId: 'kinh-pho-hien-hanh-nguyen'
          },
          {
            id: 'dai-bao-tich',
            sutraName: 'Kinh Đại Bảo Tích (49 Pháp Hội Đại Thừa)',
            core: 'Ngũ Đại Bộ Kinh: Phổ Minh Bồ-tát (Trung Đạo Thực Tướng), Bất Động Như Lai (Vô Sân) và Úc-già Trưởng Giả.',
            gameTitle: '44. Kho Báu Đại Bảo Tích',
            route: 'dai-bao-tich-49',
            cardId: 'kinh-dai-bao-tich'
          }
        ]
      },
      {
        id: 'duy-ma-cat',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '9. Hệ Kinh Duy Ma Cật',
        paliSanskrit: 'Vimalakīrti Nirdeśa (Bất Nhị Nhập Thế)',
        summary: 'Tinh thần cư sĩ sống giữa đời thường nhưng tự tại, vượt qua mọi phân biệt nhị nguyên cứng nhắc.',
        color: '#7A9E7E',
        entries: [
          {
            id: 'duy-ma-1',
            sutraName: 'Kinh Duy Ma Cật Sở Thuyết',
            core: 'Vượt qua nhị nguyên khen/chê, phàm/thánh, động/tĩnh để bước vào cửa Bất Nhị.',
            gameTitle: '41. Căn Phòng Bất Nhị',
            route: 'duy-ma-cat-bat-nhi',
            cardId: 'duy-ma-cat-bat-nhi'
          }
        ]
      },
      {
        id: 'tinh-do',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '10. Hệ Kinh Tịnh Độ',
        paliSanskrit: 'Sukhāvatī (Tâm Tịnh Quốc Độ Tịnh)',
        summary: 'Phương pháp nhiếp tâm nhất niệm nhẹ nhàng, chuyển hóa nội tâm an tịnh thành cõi sen thanh lương.',
        color: '#E89BB5',
        entries: [
          {
            id: 'a-di-da',
            sutraName: 'Kinh A Di Đà & Tịnh Độ Tam Kinh',
            core: 'Nhất tâm bất loạn — khi tâm lắng dịu trong hiện tại, cõi Tịnh Độ hiện ra ngay nơi đây.',
            gameTitle: '34. Ao Sen Thất Bảo',
            route: 'ao-sen-tinh-do',
            cardId: 'tinh-do-ao-sen'
          },
          {
            id: 'vo-luong-tho',
            sutraName: 'Kinh Đại Thừa Vô Lượng Thọ (48 Đại Nguyện)',
            core: 'Tịnh Độ Đệ Nhất Kinh: Tỳ-khưu Pháp Tạng phát 48 Đại Nguyện, Tam Bối Vãng Sanh và trừ Ngũ Ác.',
            gameTitle: '35. 48 Đại Nguyện Pháp Tạng',
            route: 'vo-luong-tho-48',
            cardId: 'kinh-vo-luong-tho'
          },
          {
            id: 'quan-vo-luong-tho',
            sutraName: 'Kinh Quán Vô Lượng Thọ Phật (16 Phép Quán)',
            core: 'Hoàn tất Tịnh Độ Tam Kinh: Tịnh Nghiệp Tam Phước, 16 phép quán Cực Lạc và Cửu Phẩm Liên Hoa.',
            gameTitle: '36. Quán Mặt Trời Lặn',
            route: 'quan-vo-luong-tho-16',
            cardId: 'kinh-quan-vo-luong-tho'
          },
          {
            id: 'di-lac',
            sutraName: 'Kinh Di Lặc Thượng Sanh & Hạ Sanh (Long Hoa)',
            core: 'Đâu Suất Nội Viện, 6 pháp hành vãng sanh, Nhân Gian Tịnh Độ và Long Hoa Tam Hội thành Phật.',
            gameTitle: '37. Hội Long Hoa & Đâu Suất',
            route: 'di-lac-long-hoa',
            cardId: 'kinh-di-lac-tam-kinh'
          }
        ]
      },
      {
        id: 'duy-thuc',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '11. Hệ Kinh Duy Thức',
        paliSanskrit: 'Yogācāra • Giải Thâm Mật & Lăng Già',
        summary: 'Tâm lý học chiều sâu về 8 thức và kho tàng hạt giống (A-lại-da) vận hành cảm xúc con người.',
        color: '#62A87C',
        entries: [
          {
            id: 'giai-tham-mat',
            sutraName: 'Kinh Giải Thâm Mật (Duy Thức Học)',
            core: 'Tâm thức như mảnh đất chứa đủ hạt giống thiện/ác — ta tưới hạt nào thì hoa trái ấy nảy nở.',
            gameTitle: '42. Vườn Hạt Giống A-Lại-Da',
            route: 'duy-thuc-hat-giong',
            cardId: 'duy-thuc-hat-giong'
          },
          {
            id: 'lang-gia',
            sutraName: 'Kinh Lăng Già (Tâm Ấn Tổ Bồ-đề Đạt-ma)',
            core: 'Ngũ Pháp, Tam Tự Tánh, Biển Tàng Thức – Sóng Chuyển Thức, Ngón Tay Chỉ Trăng và Tự Giác Thánh Trí.',
            gameTitle: '48. Biển Tàng Thức Lăng Già',
            route: 'lang-gia-ngon-tay-trang',
            cardId: 'kinh-lang-gia-tam-an'
          },
          {
            id: 'thang-man',
            sutraName: 'Kinh Thắng Man Sư Tử Hống (Như Lai Tạng)',
            core: 'Hoàng hậu Thắng Man thuyết Nhất Thừa, Thập Đại Thọ và Tự Tánh Thanh Tịnh Tâm (Như Lai Tạng).',
            gameTitle: '43. Tiếng Hống Như Lai Tạng',
            route: 'thang-man-su-tu-hong',
            cardId: 'kinh-thang-man'
          }
        ]
      },
      {
        id: 'thien-tong',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '12. Hệ Kinh Thiền Tông',
        paliSanskrit: 'Chan / Zen • Pháp Bảo Đàn Kinh',
        summary: 'Trực chỉ nhân tâm, buông bỏ sự gồng ép hình thức để nhận ra bản tâm trong sáng sẵn có.',
        color: '#8EA2BC',
        entries: [
          {
            id: 'dan-kinh',
            sutraName: 'Pháp Bảo Đàn Kinh (Lục Tổ Huệ Năng)',
            core: 'Bản tâm vốn thanh tịnh như bầu trời — xưa nay không một vật, chỗ nào dính bụi trần?',
            gameTitle: '51. Chiếc Gương Không Bụi',
            route: 'thien-tong-guong-sang',
            cardId: 'thien-tong-guong-sang'
          },
          {
            id: 'vien-giac',
            sutraName: 'Kinh Đại Phương Quảng Viên Giác (12 Bồ Tát)',
            core: 'Tri huyễn tức ly, 25 Luân Thiền, phá Tứ Bệnh Thiền (Tác – Nhậm – Chỉ – Diệt) và Đốn Ngộ Tiệm Tu.',
            gameTitle: '50. Gỡ Tứ Bệnh Thiền',
            route: 'vien-giac-tu-benh',
            cardId: 'kinh-vien-giac'
          }
        ]
      },
      {
        id: 'dia-tang-niet-ban',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '13. Hệ Niết Bàn & Địa Tạng',
        paliSanskrit: 'Mahāparinirvāṇa & Kṣitigarbha',
        summary: 'Đại nguyện cứu khổ, hiếu đạo và tinh thần không bỏ rơi bất kỳ ai trong bóng tối tuyệt vọng.',
        color: '#E5A044',
        entries: [
          {
            id: 'dia-tang',
            sutraName: 'Kinh Địa Tạng Bồ Tát Bổn Nguyện',
            core: 'Khi cầm đèn soi đường cho người khác thoát bóng tối, con đường dưới chân mình cũng rực sáng.',
            gameTitle: '26. Ngọn Đèn Trong Hầm Tối',
            route: 'dia-tang-dai-nguyen',
            cardId: 'dia-tang-dai-nguyen'
          },
          {
            id: 'vu-lan',
            sutraName: 'Kinh Vu Lan Bồn & Báo Đáp Công Ơn Cha Mẹ',
            core: 'Tôn giả Mục-kiền-liên cứu mẹ ngày Tự Tứ, 10 ơn nặng cha mẹ và đạo Đại Hiếu đúng Chánh pháp.',
            gameTitle: '25. Đóa Hồng Đại Hiếu',
            route: 'vu-lan-bao-hieu',
            cardId: 'kinh-vu-lan-bao-hieu'
          },
          {
            id: 'di-giao',
            sutraName: 'Kinh Di Giáo & Phật Tổ Tam Kinh',
            core: 'Lời di huấn cuối cùng dưới rừng Sa-la: Lấy Giới làm Thầy, Chế tâm nhất xứ, 8 Pháp Đại Nhân và 42 Chương.',
            gameTitle: '10. Ngọn Đuốc Di Giáo',
            route: 'di-giao-tam-kinh',
            cardId: 'kinh-di-giao-tam-kinh'
          },
          {
            id: 'niet-ban-dai-thua',
            sutraName: 'Kinh Đại Bát Niết Bàn Đại Thừa (Phật Tánh)',
            core: 'Nhất thiết chúng sinh giai hữu Phật tánh, Tứ Đức Thường–Lạc–Ngã–Tịnh, Tứ Y Pháp và Nhất Xiển Đề.',
            gameTitle: '52. Viên Ngọc Phật Tánh',
            route: 'niet-ban-phat-tanh',
            cardId: 'kinh-niet-ban-dai-thua'
          },
          {
            id: 'thuy-sam',
            sutraName: 'Kinh Từ Bi Thủy Sám Pháp (Ngộ Đạt Quốc Sư)',
            core: 'Tích truyện Mụn Mặt Người, nước Tam Muội rửa oan khiên mười đời, 7 Tâm Sám Hối và sám Tam Chướng.',
            gameTitle: '27. Nước Tam Muội Thủy Sám',
            route: 'thuy-sam-cam-lo',
            cardId: 'kinh-tu-bi-thuy-sam'
          },
          {
            id: 'bach-du',
            sutraName: 'Kinh Bách Dụ (98 Truyện Ngụ Ngôn Trí Tuệ)',
            core: 'Kiệt tác văn học ngụ ngôn vạch trần sự si mê qua tiếng cười: Người ngu ăn muối, Xây lầu tầng ba...',
            gameTitle: '09. Rạp Ngụ Ngôn Bách Dụ',
            route: 'bach-du-ngu-ngon',
            cardId: 'kinh-bach-du'
          }
        ]
      },
      {
        id: 'mat-tong-duoc-su',
        vehicle: 'dai-thua',
        vehicleLabel: 'Đại Thừa (Mahāyāna)',
        name: '14. Hệ Mật Tông & Dược Sư',
        paliSanskrit: 'Vajrayāna • Bhaiṣajyaguru (Lưu Ly Quang)',
        summary: 'Hợp nhất Tam Mật (Thân – Khẩu – Ý) qua hơi thở, âm thanh và ánh sáng để tự chữa lành thân tâm.',
        color: '#3D8FD6',
        entries: [
          {
            id: 'duoc-su',
            sutraName: 'Kinh Dược Sư Lưu Ly Quang Như Lai',
            core: 'Thân thả lỏng, Khẩu dịu dàng, Ý sáng trong hòa làm một sẽ khai mở năng lượng chữa lành.',
            gameTitle: '30. Lưu Ly Quang Chữa Lành',
            route: 'duoc-su-luu-ly',
            cardId: 'duoc-su-luu-ly'
          },
          {
            id: 'kim-quang-minh',
            sutraName: 'Kinh Kim Quang Minh Tối Thắng Vương (Hộ Quốc)',
            core: 'Hộ Quốc Tam Kinh: Tam Thân Như Lai, Mộng thấy Trống Vàng sám hối, Tứ Thiên Vương và xả thân cứu cọp.',
            gameTitle: '32. Tiếng Trống Vàng Sám Hối',
            route: 'kim-quang-minh-trong-vang',
            cardId: 'kinh-kim-quang-minh'
          },
          {
            id: 'nhan-vuong',
            sutraName: 'Kinh Nhân Vương Hộ Quốc Bát Nhã Ba La Mật',
            core: 'Hoàn tất Hộ Quốc Tam Kinh: Đức Nhân & Trí Tuệ Bát Nhã hộ trì quốc độ, 5 Bậc Nhẫn và 90 sát-na.',
            gameTitle: '40. Thành Lũy Đức Nhân',
            route: 'nhan-vuong-ho-quoc',
            cardId: 'kinh-nhan-vuong-ho-quoc'
          }
        ]
      }
    ],

    /* ==================== 54 DHARMA CARDS (FULL CANON) ==================== */
    dharmaCards: {
 'hat-muoi': {
        id: 'hat-muoi',
        vehicle: 'tieu-thua',
        group: 'Tăng Chi Bộ Kinh',
        title: 'Kinh Hạt Muối — Mở rộng dung lượng tâm',
        quote: 'Một nắm muối bỏ vào chén nước nhỏ khiến nước mặn không uống được; nhưng chính nắm muối ấy thả xuống sông Hằng, nước vẫn ngọt lành.',
        source: 'Kinh Hạt Muối (Loṇaphala Sutta) — Tăng Chi Bộ Kinh (AN 3.99), ý dịch HT. Thích Minh Châu',
        explain: 'Cuộc đời khó tránh khỏi những "hạt muối" bất như ý. Đạo Phật không hứa cuộc đời hết sóng gió, mà chỉ cách mở rộng dung lượng trái tim từ chiếc ly chật hẹp thành dòng sông bao dung.'
      },
 'mui-ten-thu-hai': {
        id: 'mui-ten-thu-hai',
        vehicle: 'tieu-thua',
        group: 'Tương Ưng Bộ Kinh',
        title: 'Kinh Mũi Tên — Đừng tự bắn mũi tên thứ hai',
        quote: 'Bị một mũi tên bắn trúng đã đau; người thiếu quán chiếu lại tự bắn thêm mũi tên thứ hai bằng sự than vãn, lo âu và oán trách.',
        source: 'Kinh Mũi Tên (Salla Sutta) — Tương Ưng Bộ Kinh (SN 36.6)',
        explain: 'Sự cố bên ngoài là mũi tên thứ nhất. Chuỗi suy diễn, dằn vặt quay cuồng trong đầu mới là mũi tên thứ hai — và ta hoàn toàn có quyền mỉm cười đặt nó xuống.'
      },
 'chiec-be-qua-song': {
        id: 'chiec-be-qua-song',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Dụ Ngôn Chiếc Bè — Đừng chấp chặt phương tiện',
        quote: 'Này các Tỳ-kheo, Pháp ta thuyết giảng cũng như chiếc bè dùng để vượt qua bờ bên kia, không phải để mang vác mãi trên vai.',
        source: 'Kinh Ví Dụ Con Rắn (Alagaddūpama Sutta) — Trung Bộ Kinh (MN 22)',
        explain: 'Ngay cả những phương pháp tốt đẹp, quy tắc hay lời dạy cũng chỉ là chiếc bè đưa ta sang bờ bình an. Đừng biến điều tốt thành gánh nặng cứng nhắc để rồi tranh cãi hay tự trói mình.'
      },
 'phap-cu-nhan-duyen': {
        id: 'phap-cu-nhan-duyen',
        vehicle: 'tieu-thua',
        group: 'Tiểu Bộ Kinh',
        title: 'Kinh Pháp Cú — Hạt giống của từng lựa chọn',
        quote: 'Ý dẫn đầu các pháp, ý làm chủ, ý tạo tác. Nếu với ý thanh tịnh, nói năng hay hành động, an lạc bước theo sau như bóng không rời hình.',
        source: 'Kinh Pháp Cú (Dhammapada), kệ 2 — HT. Thích Minh Châu dịch',
        explain: 'Nhân quả vận hành ngay ở hiện tại: một phản ứng bốc đồng hay một nhịp dừng bình tĩnh ở phút này âm thầm dệt nên bầu không khí của cả ngày hôm sau.'
      },
 'tu-niem-xu-tinh-thuc': {
        id: 'tu-niem-xu-tinh-thuc',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Kinh Tứ Niệm Xứ — Gọi tên để làm chủ tâm',
        quote: 'Khi tâm có tham, biết rõ tâm có tham; khi tâm có sân, biết rõ tâm có sân; khi tâm tán loạn, biết rõ tâm đang tán loạn.',
        source: 'Kinh Niệm Xứ (Satipaṭṭhāna Sutta) — Trung Bộ Kinh (MN 10)',
        explain: 'Chánh niệm không phải ép đầu óc trống rỗng. Chỉ cần kịp nhận diện "À, tâm Tham/Sân đang kéo mình đi", quyền làm chủ lập tức quay về tay bạn.'
      },
 'giai-ao-chua-ti-hon': {
        id: 'giai-ao-chua-ti-hon',
        vehicle: 'tieu-thua',
        group: 'Trường Bộ Kinh',
        title: 'Kinh Đại Bát Niết Bàn — Tự thắp đuốc lên mà đi',
        quote: 'Hãy tự mình là ngọn đèn cho chính mình, hãy tự mình nương tựa chính mình, chớ nương tựa một ai khác; lấy Chánh pháp làm ngọn đèn.',
        source: 'Kinh Đại Bát Niết Bàn (Mahāparinibbāna Sutta) — Trường Bộ Kinh (DN 16)',
        explain: 'Mọi tiếng chuông, nén nhang, hoa sen hay pho tượng đều là lời nhắc quay về chăm sóc tâm mình — không phải cuộc giao dịch cầu xin thần linh.'
      },
 'chuyen-phap-luan': {
        id: 'chuyen-phap-luan',
        vehicle: 'tieu-thua',
        group: 'Tương Ưng Bộ Kinh',
        title: 'Kinh Chuyển Pháp Luân — Con đường Trung Đạo',
        quote: 'Này các Tỳ-kheo, có hai cực đoan cần tránh: đắm say dục lạc và ép xác khổ hạnh. Con đường Trung Đạo đưa đến an tịnh, thắng trí và giác ngộ.',
        source: 'Kinh Chuyển Pháp Luân (Dhammacakkappavattana Sutta) — Tương Ưng Bộ Kinh (SN 56.11)',
        explain: 'Như dây đàn không quá căng để đứt, không quá chùng để mất tiếng — sống cân bằng giữa nỗ lực và nghỉ ngơi chính là tinh thần Bát Chánh Đạo.'
      },
 'kinh-kalama': {
        id: 'kinh-kalama',
        vehicle: 'tieu-thua',
        group: 'Tăng Chi Bộ Kinh',
        title: 'Kinh Kalama — Tự do tư duy & tự kiểm chứng',
        quote: 'Chớ vội tin vì nghe truyền thuyết, chớ tin vì số đông nói, chớ tin vì ghi trong kinh sách. Khi tự mình biết rõ điều gì đưa đến an lạc và lợi ích, hãy thực hành.',
        source: 'Kinh Kalama (Kesamutti Sutta) — Tăng Chi Bộ Kinh (AN 3.65)',
        explain: 'Đức Phật không đòi hỏi niềm tin mù quáng. Giữa thời đại tin giả và định kiến, sự tỉnh táo kiểm chứng bằng trải nghiệm và lòng nhân ái là chiếc cân quý giá nhất.'
      },
 'kinh-tu-bi': {
        id: 'kinh-tu-bi',
        vehicle: 'tieu-thua',
        group: 'Tiểu Bộ Kinh',
        title: 'Kinh Từ Bi — Lan tỏa tình thương không điều kiện',
        quote: 'Như người mẹ hiền đem thân mạng che chở đứa con duy nhất của mình, hãy nuôi dưỡng tâm từ bi vô lượng đối với tất cả muôn loài.',
        source: 'Kinh Từ Bi (Karaṇīyametta Sutta) — Tiểu Bộ Kinh (Sutta Nipāta 1.8)',
        explain: 'Từ bi bắt đầu từ việc dịu dàng với chính mình trước, rồi mới đủ đầy để mở rộng vòng sóng bình an sang người thân, người lạ và cả những người khó mến.'
      },
 'kim-cang-vo-thuong': {
        id: 'kim-cang-vo-thuong',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Bát Nhã',
        title: 'Kinh Kim Cang — Tự do trong sự buông xả',
        quote: 'Tất cả pháp hữu vi / Như mộng, huyễn, bào, ảnh / Như sương cũng như điện / Hãy quán chiếu như vậy.',
        source: 'Kinh Kim Cang Bát Nhã Ba La Mật (Vajracchedikā Prajñāpāramitā)',
        explain: 'Khi bạn dốc hết lòng tạo nên vẻ đẹp rực rỡ rồi vẫn bình thản nhìn nó tan vào gió, sự hẫng hụt nhường chỗ cho cảm giác tự do nhẹ bẫng.'
      },
 'bat-nha-tam-kinh': {
        id: 'bat-nha-tam-kinh',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Bát Nhã',
        title: 'Bát Nhã Tâm Kinh — Sắc tức thị Không',
        quote: 'Sắc chẳng khác Không, Không chẳng khác Sắc; Sắc tức là Không, Không tức là Sắc. Thọ, Tưởng, Hành, Thức cũng đều như thế.',
        source: 'Bát Nhã Ba La Mật Đa Tâm Kinh (Prajñāpāramitāhṛdaya Sūtra)',
        explain: 'Tánh Không không phải là hư vô trống rỗng, mà là thấy mọi thứ đều do muôn duyên kết hợp tạm thời. Thấy vậy rồi ta không còn cố chấp hay sợ hãi biến đổi.'
      },
 'phap-hoa-nha-lua': {
        id: 'phap-hoa-nha-lua',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Pháp Hoa',
        title: 'Kinh Pháp Hoa — Phương tiện thiện xảo & Nhất Thừa',
        quote: 'Ba cõi không an, giống như nhà lửa. Như Lai dùng các phương tiện khéo léo dẫn dắt mọi người ra khỏi khổ đau, đều quy về một cỗ xe giác ngộ bình đẳng.',
        source: 'Kinh Diệu Pháp Liên Hoa (Saddharmapuṇḍarīka Sūtra) — Phẩm Thí Dụ',
        explain: 'Mỗi người ở một hoàn cảnh khác nhau cần một cách đồng hành khác nhau. Sự khéo léo xuất phát từ lòng thương (phương tiện) giúp ta gỡ rối nhẹ nhàng thay vì ép buộc.'
      },
 'hoa-nghiem-luoi-ngoc': {
        id: 'hoa-nghiem-luoi-ngoc',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Hoa Nghiêm',
        title: 'Kinh Hoa Nghiêm — Lưới Ngọc Đế Thích',
        quote: 'Một tức là tất cả, tất cả tức là một. Như lưới ngọc trên cung trời Đế Thích, mỗi viên ngọc đều phản chiếu ánh sáng của muôn ngàn viên ngọc khác.',
        source: 'Kinh Đại Phương Quảng Phật Hoa Nghiêm (Avataṃsaka Sūtra)',
        explain: 'Không ai tồn tại tách biệt. Một nụ cười, một việc tử tế hay một niệm bình an bạn khởi lên hôm nay âm thầm phản chiếu và nâng đỡ rất nhiều người xung quanh.'
      },
 'duy-ma-cat-bat-nhi': {
        id: 'duy-ma-cat-bat-nhi',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Duy Ma Cật',
        title: 'Kinh Duy Ma Cật — Cửa Bất Nhị giữa đời thường',
        quote: 'Không kẹt vào hai bên khen và chê, phàm và thánh, động và tĩnh — sự im lặng trong sáng ngay giữa cuộc đời chính là cửa Bất Nhị.',
        source: 'Kinh Duy Ma Cật Sở Thuyết (Vimalakīrti Nirdeśa Sūtra) — Phẩm Nhập Bất Nhị',
        explain: 'Bạn không cần rời bỏ gia đình hay công việc để tìm bình an. Khi không còn bị kẹt vào nhãn dán trắng/đen cực đoan, ngay giữa phố thị ồn ào vẫn có khoảng trời tĩnh lặng.'
      },
 'tinh-do-ao-sen': {
        id: 'tinh-do-ao-sen',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Tịnh Độ',
        title: 'Kinh A Di Đà — Tâm tịnh thì quốc độ tịnh',
        quote: 'Giữ tâm chuyên nhất, thanh tịnh không tán loạn trong từng nhịp thở và niệm lành — vì tâm thanh tịnh thì cõi Tịnh Độ hiện ra ngay trước mắt.',
        source: 'Kinh A Di Đà (Sukhāvatīvyūha Sūtra) & Tinh yếu Tịnh Độ',
        explain: 'Nhất tâm không phải điều gì xa vời: mỗi lần bạn gom tâm trí đang tản mác quay về một nhịp thở hay một câu niệm bình an, một đóa sen đã nở ngay trong lòng.'
      },
 'duy-thuc-hat-giong': {
        id: 'duy-thuc-hat-giong',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Duy Thức',
        title: 'Kinh Giải Thâm Mật — Hạt giống trong A-lại-da',
        quote: 'Mọi hạt giống thiện hay bất thiện đều nằm sẵn trong kho tàng tâm thức. Ta chọn tưới nước cho hạt giống nào mỗi ngày, khu vườn cuộc đời sẽ nở hoa trái ấy.',
        source: 'Kinh Giải Thâm Mật (Saṃdhinirmocana Sūtra) — Duy Thức Học',
        explain: 'Những gì ta xem, đọc, nghe và nghĩ lặp đi lặp lại mỗi ngày chính là nguồn nước tưới cho tâm thức. Chuyển hóa đời sống bắt đầu từ việc chọn hạt giống lành để tưới.'
      },
 'thien-tong-guong-sang': {
        id: 'thien-tong-guong-sang',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Thiền Tông',
        title: 'Pháp Bảo Đàn Kinh — Xưa nay không một vật',
        quote: 'Bồ-đề vốn không cây / Gương sáng cũng chẳng đài / Xưa nay không một vật / Chỗ nào dính bụi trần?',
        source: 'Pháp Bảo Đàn Kinh — Lục Tổ Huệ Năng',
        explain: 'Đôi khi ta mệt mỏi vì cứ gồng mình "diệt phiền não" từng chút một. Nhận ra bầu trời bản tâm vốn rộng mở sẵn có, mọi đám mây bụi tự nhiên không còn chỗ bám.'
      },
 'dia-tang-dai-nguyen': {
        id: 'dia-tang-dai-nguyen',
        vehicle: 'dai-thua',
        group: 'Hệ Niết Bàn & Địa Tạng',
        title: 'Kinh Địa Tạng — Thắp đèn cho người, sáng đường cho mình',
        quote: 'Khi ta cầm ngọn đèn soi đường cho người khác bước qua bóng tối khổ đau, con đường dưới chân chính ta cũng trở nên rực sáng.',
        source: 'Tinh thần Đại Nguyện — Kinh Địa Tạng Bồ Tát Bổn Nguyện',
        explain: 'Lòng biết ơn và sự sẻ chia không làm ta vơi cạn đi; ngược lại, nâng đỡ một người đang mệt mỏi chính là cách nhanh nhất để sưởi ấm trái tim mình.'
      },
 'duoc-su-luu-ly': {
        id: 'duoc-su-luu-ly',
        vehicle: 'dai-thua',
        group: 'Hệ Mật Tông & Dược Sư',
        title: 'Kinh Dược Sư — Ánh sáng Lưu Ly chữa lành',
        quote: 'Khi Thân thả lỏng, Khẩu dịu dàng và Ý sáng trong cùng hòa làm một, ánh sáng Lưu Ly trong suốt sẽ chiếu soi và chữa lành từ bên trong.',
        source: 'Kinh Dược Sư Lưu Ly Quang Như Lai Bổn Nguyện Công Đức',
        explain: 'Căng thẳng sinh ra khi thân ở một nơi, lời nói vội vàng còn đầu óc lo âu nơi khác. Hợp nhất 3 yếu tố Thân – Khẩu – Ý là liều thuốc chữa lành tự nhiên nhất.'
      },
 'kinh-pham-vong-dn1': {
        id: 'kinh-pham-vong-dn1',
        vehicle: 'tieu-thua',
        group: 'Trường Bộ Kinh',
        title: 'Kinh Phạm Võng (DN 1) — Lưới Trí Tuệ vượt 62 tà kiến',
        quote: 'Nếu người khác chê bai hay khen ngợi Như Lai, chớ có bực tức hay hoan hỷ mà tự làm chướng ngại; hãy tỉnh táo phân rõ điều gì đúng sự thật, điều gì không.',
        source: 'Kinh Phạm Võng (Brahmajāla Sutta) — Trường Bộ Kinh (DN 1)',
        explain: 'Tấm lưới trí tuệ không phải để tranh thắng thua, mà để thấy rõ mọi cố chấp cực đoan (thường kiến, đoạn kiến) đều chỉ sinh ra từ xúc chạm và ái luyến.'
      },
 'kinh-sa-mon-qua-dn2': {
        id: 'kinh-sa-mon-qua-dn2',
        vehicle: 'tieu-thua',
        group: 'Trường Bộ Kinh',
        title: 'Kinh Sa-môn Quả (DN 2) — Quả báo thiết thực ngay hiện tại',
        quote: 'Tâm ly Năm Triền Cái nhẹ nhàng như người trả hết nợ, thoát khỏi bệnh nặng, ra khỏi ngục tù và vượt qua sa mạc hiểm trở đến bến an lành.',
        source: 'Kinh Sa-môn Quả (Sāmaññaphala Sutta) — Trường Bộ Kinh (DN 2)',
        explain: 'Lợi ích của đời sống tỉnh thức không đợi đến kiếp sau: từng bước giữ giới, phòng hộ các căn và gỡ bỏ năm chướng ngại mang lại bình an rõ rệt ngay hôm nay.'
      },
 'kinh-quan-niem-hoi-tho-mn118': {
        id: 'kinh-quan-niem-hoi-tho-mn118',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Kinh Quán Niệm Hơi Thở (MN 118) — 16 phép thở trọn vẹn',
        quote: 'Thở vô dài, vị ấy biết rõ tôi thở vô dài; cảm giác toàn thân, làm an tịnh thân hành, tôi thở vô và thở ra.',
        source: 'Kinh Nhập Tức Xuất Tức Niệm (Ānāpānasati Sutta) — Trung Bộ Kinh (MN 118)',
        explain: 'Hơi thở là sợi dây nối liền thân và tâm. Qua 4 nhóm Thân – Thọ – Tâm – Pháp, mỗi nhịp thở tỉnh thức tự nhiên làm lắng dịu căng thẳng và nuôi lớn trí tuệ.'
      },
 'kinh-duyen-khoi-sn12': {
        id: 'kinh-duyen-khoi-sn12',
        vehicle: 'tieu-thua',
        group: 'Tương Ưng Bộ Kinh',
        title: 'Kinh Duyên Khởi (SN 12.2) — Cắt đứt vòng luân hồi tại Thọ → Ái',
        quote: 'Cái này có nên cái kia có; cái này sinh nên cái kia sinh. Cái này không nên cái kia không; cái này diệt nên cái kia diệt.',
        source: 'Kinh Phân Tích Duyên Khởi (Paṭiccasamuppāda-vibhaṅga Sutta) — Tương Ưng Bộ (SN 12.2)',
        explain: 'Khi cảm giác dễ chịu hay khó chịu (Thọ) vừa khởi lên, chỉ cần chánh niệm dừng lại trước khi nó biến thành tham muốn hay chống đối (Ái), cả chuỗi khổ đau lập tức dừng.'
      },
 'giao-tho-thi-ca-la-viet': {
        id: 'giao-tho-thi-ca-la-viet',
        vehicle: 'tieu-thua',
        group: 'Trường Bộ Kinh',
        title: 'Kinh Thi-ca-la-việt (DN 31) — Đạo đức Sáu Phương giữa đời',
        quote: 'Cha mẹ là phương Đông, thầy dạy là phương Nam, vợ chồng là phương Tây, bạn bè là phương Bắc, nhân viên là phương Dưới, bậc thiện trí là phương Trên.',
        source: 'Kinh Giáo Thọ Thi-ca-la-việt (Sigālovāda Sutta) — Trường Bộ Kinh (DN 31)',
        explain: 'Lễ sáu phương đích thực không phải vái lạy trời đất, mà là sống trọn bổn phận biết ơn, công bằng và tử tế trong từng mối quan hệ quanh mình.'
      },
 'kinh-vo-nga-tuong': {
        id: 'kinh-vo-nga-tuong',
        vehicle: 'tieu-thua',
        group: 'Tương Ưng Bộ Kinh',
        title: 'Kinh Vô Ngã Tướng (SN 22.59) — Cái này không phải của tôi',
        quote: 'Sắc, Thọ, Tưởng, Hành, Thức là vô thường; cái gì vô thường là khổ; cái gì khổ thì không nên xem là: Cái này của tôi, cái này là tôi, cái này là tự ngã của tôi.',
        source: 'Kinh Vô Ngã Tướng (Anattalakkhaṇa Sutta) — Tương Ưng Bộ Kinh (SN 22.59)',
        explain: 'Khi ngừng đồng hóa bản thân với một cơn giận, một lời khen hay vẻ ngoài nhất thời, ta bước ra khỏi chiếc lồng chật hẹp của cái Tôi và thấy lòng nhẹ tênh.'
      },
 'kinh-hanh-phuc-mangala': {
        id: 'kinh-hanh-phuc-mangala',
        vehicle: 'tieu-thua',
        group: 'Tiểu Bộ Kinh',
        title: 'Kinh Hạnh Phúc (Khp 5) — 38 điềm lành tối thượng',
        quote: 'Không gần gũi kẻ ác, thân cận bậc hiền trí, kính lễ người đáng kính — đó là điềm lành tối thượng. Khi chạm việc đời, tâm không dao động — đó là điềm lành tối thượng.',
        source: 'Kinh Hạnh Phúc (Maṅgala Sutta) — Tiểu Bộ Kinh (Khuddakapāṭha 5)',
        explain: 'Điềm lành không nằm ở bùa chú hay ngày giờ tốt xấu, mà được xây từng tầng từ môi trường lành mạnh, nghề nghiệp chân chính, hiếu dưỡng đến tâm vững chãi trước Bát Phong.'
      },
 'kinh-nhat-da-hien-gia': {
        id: 'kinh-nhat-da-hien-gia',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Kinh Nhất Dạ Hiền Giả (MN 131) — Sống trọn trong hiện tại',
        quote: 'Quá khứ không truy tìm, tương lai không ước vọng; chỉ có pháp hiện tại, tuệ quán chính ở đây, không động không rung chuyển.',
        source: 'Kinh Nhất Dạ Hiền Giả (Bhaddekaratta Sutta) — Trung Bộ Kinh (MN 131)',
        explain: 'Một ngày sống tỉnh thức trọn vẹn còn quý hơn trăm năm mải miết tiếc nuối chuyện đã qua hay lo lắng điều chưa tới.'
      },
 'kinh-tieu-nghiep-phan-biet': {
        id: 'kinh-tieu-nghiep-phan-biet',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Kinh Tiểu Nghiệp Phân Biệt (MN 135) — Chủ nhân của nghiệp',
        quote: 'Chúng sinh là chủ nhân của nghiệp, là kẻ thừa tự của nghiệp; nghiệp là thai tạng, nghiệp là quyến thuộc, nghiệp là điểm tựa.',
        source: 'Kinh Tiểu Nghiệp Phân Biệt (Cūḷakammavibhaṅga Sutta) — Trung Bộ Kinh (MN 135)',
        explain: 'Số phận không phải bản án cố định. Từng hành động không sát hại, không sân hận, rộng lượng sẻ chia và ham học hỏi hôm nay đang trực tiếp viết lại tương lai của ta.'
      },
 'kinh-dai-duyen-dn15': {
        id: 'kinh-dai-duyen-dn15',
        vehicle: 'tieu-thua',
        group: 'Trường Bộ Kinh',
        title: 'Kinh Đại Duyên (DN 15) — Danh Sắc & Thức nương tựa nhau',
        quote: 'Này A-nan, Duyên Khởi này thật thâm sâu! Như hai bó lau tựa vào nhau mới đứng vững, Danh Sắc duyên Thức mà có và Thức cũng duyên Danh Sắc mà có.',
        source: 'Kinh Đại Duyên (Mahānidāna Sutta) — Trường Bộ Kinh (DN 15)',
        explain: 'Thân và tâm không tách rời mà nâng đỡ nhau từng giây. Hiểu sự tương y sâu sắc này giúp ta thấy gốc rễ của xung đột xã hội cũng bắt nguồn từ chấp thủ trong tâm.'
      },
 'kinh-tat-ca-cac-lau-hoac': {
        id: 'kinh-tat-ca-cac-lau-hoac',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Kinh Tất Cả Các Lậu Hoặc (MN 2) — Bảy phương pháp chuyển hóa',
        quote: 'Có lậu hoặc phải đoạn trừ bằng Tri kiến, có thứ bằng Phòng hộ, Thọ dụng, Kham nhẫn, Tránh né, Trừ diệt và Tu tập.',
        source: 'Kinh Tất Cả Các Lậu Hoặc (Sabbāsava Sutta) — Trung Bộ Kinh (MN 2)',
        explain: 'Không dùng một chiếc búa cho mọi vấn đề: có cám dỗ cần chủ động tránh né, có nghịch cảnh cần kham nhẫn, có định kiến cần tri kiến đúng đắn để tháo gỡ.'
      },
 'tieu-kinh-malunkya': {
        id: 'tieu-kinh-malunkya',
        vehicle: 'tieu-thua',
        group: 'Trung Bộ Kinh',
        title: 'Tiểu Kinh Māluṅkya (MN 63) — Nhổ mũi tên độc trước',
        quote: 'Như người trúng mũi tên tẩm độc, đừng đợi biết tên người bắn hay loại gỗ làm cung mới chịu rút tên; điều cấp bách nhất là chữa lành vết thương ngay lúc này.',
        source: 'Tiểu Kinh Māluṅkya (Cūḷamāluṅkyovāda Sutta) — Trung Bộ Kinh (MN 63)',
        explain: 'Đạo Phật là y học thực tiễn chữa khổ ngay hiện tại, không sa vào những tranh luận siêu hình vô tận mà bỏ quên vết thương đang rỉ máu trong lòng.'
      },
 'kinh-lua-chay-sn35': {
        id: 'kinh-lua-chay-sn35',
        vehicle: 'tieu-thua',
        group: 'Tương Ưng Bộ Kinh',
        title: 'Kinh Lửa Cháy (SN 35.28) — Dập ngọn lửa Tham–Sân–Si',
        quote: 'Này các Tỳ-kheo, tất cả đang bốc cháy! Mắt, tai, mũi, lưỡi, thân, ý đều đang bốc cháy bởi lửa tham, lửa sân, lửa si.',
        source: 'Kinh Lửa Cháy (Ādittapariyāya Sutta) — Tương Ưng Bộ Kinh (SN 35.28)',
        explain: 'Mọi cơn nghiện màn hình, nóng giận hay bất an đều là ngọn lửa đang thiêu đốt qua sáu giác quan. Biết dừng tiếp củi cho Tham–Sân–Si, tâm lập tức mát dịu.'
      },
 'kinh-chau-bau-ratana': {
        id: 'kinh-chau-bau-ratana',
        vehicle: 'tieu-thua',
        group: 'Tiểu Bộ Kinh',
        title: 'Kinh Châu Báu (Ratana Sutta) — Trụ cột đá vững chãi',
        quote: 'Như trụ cột đá cắm sâu vào lòng đất không rung chuyển trước gió từ bốn phương — người thấy rõ Bốn Sự Thật Cao Quý có tâm vững chãi như vậy.',
        source: 'Kinh Châu Báu (Ratana Sutta) — Tiểu Bộ Kinh (Sutta Nipāta 2.1)',
        explain: 'Giữa biến động và bất an, nơi nương tựa kiên cố nhất là ánh sáng tỉnh thức (Phật), con đường chân thật (Pháp) và cộng đồng sống tử tế (Tăng).'
      },
 'kinh-bai-vong-parabhava': {
        id: 'kinh-bai-vong-parabhava',
        vehicle: 'tieu-thua',
        group: 'Tiểu Bộ Kinh',
        title: 'Kinh Bại Vong (Parābhava Sutta) — Đóng 12 cửa suy đồi',
        quote: 'Người yêu mến Chánh pháp sẽ hưng thịnh; người ghét bỏ Chánh pháp, ham ngủ nghỉ, nóng giận, kiêu mạn và bất hiếu sẽ đi đến suy đồi.',
        source: 'Kinh Bại Vong (Parābhava Sutta) — Tiểu Bộ Kinh (Sutta Nipāta 1.6)',
        explain: 'Suy đồi hiếm khi đến từ vận rủi bất ngờ; nó lọt qua từng khe hở thói quen nhỏ như lười biếng, kiêu ngạo, thiếu chung thủy hay quản lý sai lầm.'
      },
 'kinh-pho-mon-quan-am': {
        id: 'kinh-pho-mon-quan-am',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Pháp Hoa',
        title: 'Kinh Phổ Môn — Lắng nghe sâu & Lòng Từ Vô Úy',
        quote: 'Quán Thế Âm Bồ Tát dùng đôi mắt từ bi quán chiếu muôn loài, tùy duyên hiện thân lắng nghe tiếng khổ mà ban tặng sự không sợ hãi (Vô Úy).',
        source: 'Kinh Diệu Pháp Liên Hoa — Phẩm 25: Quán Thế Âm Bồ Tát Phổ Môn',
        explain: 'Mỗi khi ta thực sự lắng nghe ai đó bằng trọn trái tim không phán xét, ta đang sống tinh thần Bồ-tát Quán Thế Âm ngay giữa đời thường.'
      },
 'kinh-vo-luong-tho': {
        id: 'kinh-vo-luong-tho',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Tịnh Độ',
        title: 'Kinh Vô Lượng Thọ — 48 Đại Nguyện của Pháp Tạng',
        quote: 'Nếu ta thành Phật mà chúng sinh mười phương chí tâm tin ưa, thậm chí chỉ mười niệm thanh tịnh mà không được tiếp dẫn, thề không lấy ngôi Chánh Giác.',
        source: 'Kinh Đại Thừa Vô Lượng Thọ Trang Nghiêm Thanh Tịnh Bình Đẳng Giác',
        explain: 'Một lời nguyện rộng lớn vì lợi ích số đông có sức mạnh chuyển hóa bền bỉ qua nhiều năm tháng, biến mảnh đất khô cằn thành cõi an vui.'
      },
 'kinh-lang-gia-tam-an': {
        id: 'kinh-lang-gia-tam-an',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Duy Thức',
        title: 'Kinh Lăng Già — Biển Tàng Thức & Ngón tay chỉ trăng',
        quote: 'Như biển lớn vì gió cảnh giới thổi mà dấy lên muôn đợt sóng thức; và như người ngu chỉ nhìn ngón tay mà quên mất vầng trăng sáng.',
        source: 'Kinh Lăng Già A-bạt-đa-la Bảo (Laṅkāvatāra Sūtra)',
        explain: 'Cảm xúc giận hờn chỉ là sóng nổi nhất thời trên mặt biển tâm sâu lắng. Đừng kẹt vào ngôn từ (ngón tay), hãy trực tiếp cảm nhận sự bình an thật sự (mặt trăng).'
      },
 'kinh-thu-lang-nghiem': {
        id: 'kinh-thu-lang-nghiem',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Bát Nhã',
        title: 'Kinh Thủ Lăng Nghiêm — Thất Xứ Trưng Tâm & Nhĩ Căn Viên Thông',
        quote: 'Tâm không ở trong thân, không ở ngoài thân, không ở khoảng giữa — buông vọng tâm duyên theo cảnh trần thì Tánh Giác sáng suốt tự hiển lộ.',
        source: 'Kinh Đại Phật Đảnh Thủ Lăng Nghiêm (Śūraṅgama Sūtra)',
        explain: 'Thay vì chạy theo từng âm thanh khen chê bên ngoài, quay vào lắng nghe chính cái biết tỉnh lặng bên trong giúp tâm không còn bị cuốn theo vọng tưởng.'
      },
 'kinh-vien-giac': {
        id: 'kinh-vien-giac',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Thiền Tông',
        title: 'Kinh Viên Giác — Tri huyễn tức ly, gỡ Tứ Bệnh Thiền',
        quote: 'Biết là huyễn liền lìa, chẳng cần phương tiện khác; lìa huyễn tức là giác, cũng không có thứ lớp. Chớ rơi vào bốn bệnh Tác – Nhậm – Chỉ – Diệt.',
        source: 'Kinh Đại Phương Quảng Viên Giác Tu-đa-la Liễu Nghĩa',
        explain: 'Tu tập không phải ép buộc gồng cứng (Tác), thả trôi buông lung (Nhậm), kìm nén suy nghĩ (Chỉ) hay cố diệt trừ (Diệt), mà là nhẹ nhàng nhận ra ảo ảnh và bước ra.'
      },
 'kinh-vu-lan-bao-hieu': {
        id: 'kinh-vu-lan-bao-hieu',
        vehicle: 'dai-thua',
        group: 'Hệ Niết Bàn & Địa Tạng',
        title: 'Kinh Vu Lan Báo Hiếu — Đạo Đại Hiếu đúng Chánh pháp',
        quote: 'Công cha nghĩa mẹ sâu dày như biển cả; hiếu hạnh lớn nhất không chỉ phụng dưỡng cơm áo, mà còn giúp cha mẹ mở lòng hướng về điều thiện lành, an vui.',
        source: 'Kinh Phật Thuyết Vu Lan Bồn & Kinh Báo Đáp Công Ơn Cha Mẹ',
        explain: 'Lòng biết ơn cội nguồn là gốc rễ của nhân cách. Dành thời gian lắng nghe, chăm sóc và sống tử tế ngay khi cha mẹ còn bên cạnh là đóa hồng đẹp nhất.'
      },
 'kinh-di-giao-tam-kinh': {
        id: 'kinh-di-giao-tam-kinh',
        vehicle: 'dai-thua',
        group: 'Hệ Niết Bàn & Địa Tạng',
        title: 'Kinh Di Giáo — Lấy Giới làm Thầy, chế tâm nhất xứ',
        quote: 'Sau khi Ta nhập Niết-bàn, hãy tôn trọng Giới luật như người mù được mắt, như người nghèo được báu. Chế tâm một chỗ, việc gì chẳng thành!',
        source: 'Kinh Phật Di Giáo & Phật Tổ Tam Kinh',
        explain: 'Kỷ luật tự giác không phải xiềng xích mà là hàng rào bảo vệ tự do nội tâm. Gom tâm lực về một điểm sáng rõ giúp ta vượt qua mọi chướng ngại.'
      },
 'kinh-quan-vo-luong-tho': {
        id: 'kinh-quan-vo-luong-tho',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Tịnh Độ',
        title: 'Kinh Quán Vô Lượng Thọ — Tịnh Nghiệp Tam Phước & 16 Phép Quán',
        quote: 'Chư Phật Như Lai là thân Pháp giới, nhập vào tâm tưởng của hết thảy chúng sinh; tâm này làm Phật, tâm này chính là Phật.',
        source: 'Kinh Quán Vô Lượng Thọ Phật (Amitāyurdhyāna Sūtra)',
        explain: 'Bắt đầu từ quán vầng mặt trời lặn yên bình và vun bồi Ba Phước Lành (hiếu kính, giữ giới, phát tâm giúp đời), tâm hồn dần lắng trong như mặt nước lưu ly.'
      },
 'kinh-niet-ban-dai-thua': {
        id: 'kinh-niet-ban-dai-thua',
        vehicle: 'dai-thua',
        group: 'Hệ Niết Bàn & Địa Tạng',
        title: 'Kinh Đại Bát Niết Bàn Đại Thừa — Viên ngọc Phật Tánh',
        quote: 'Tất cả chúng sinh đều có Phật tánh, ví như viên ngọc minh châu ẩn sẵn trong nhà người nghèo — chỉ cần lau sạch lớp bụi vô minh là ánh sáng bừng hiện.',
        source: 'Kinh Đại Bát Niết Bàn (Mahāyāna Mahāparinirvāṇa Sūtra)',
        explain: 'Không ai hoàn toàn tuyệt vọng hay bỏ đi. Trong mỗi người đều có sẵn hạt mầm thiện lương và khả năng tỉnh thức, chỉ chờ được đánh thức.'
      },
 'kinh-thang-man': {
        id: 'kinh-thang-man',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Duy Thức',
        title: 'Kinh Thắng Man — Tự Tánh Thanh Tịnh Tâm (Như Lai Tạng)',
        quote: 'Tâm tự tánh vốn thanh tịnh, chỉ vì phiền não khách trần tạm thời che lấp mà sinh nhiễm ô; nhận ra bản tánh sáng trong ấy là bước vào Nhất Thừa.',
        source: 'Kinh Thắng Man Sư Tử Hống Nhất Thừa Đại Phương Tiện Phương Quảng',
        explain: 'Cơn giận hay nỗi buồn chỉ là "khách ghé thăm" (khách trần), không phải bản chất thật của bạn. Nhận rõ điều đó, ta không còn đánh mất phẩm giá trước cảm xúc.'
      },
 'kinh-pham-vong-bo-tat': {
        id: 'kinh-pham-vong-bo-tat',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Pháp Hoa',
        title: 'Kinh Phạm Võng Bồ Tát Giới — Tam Tụ Tịnh Giới',
        quote: 'Hiếu thuận gọi là Giới, cũng gọi là Chế chỉ. Người hành Bồ-tát đạo giữ trọn ba tụ: dứt mọi điều ác, làm mọi việc lành và độ giúp chúng sinh.',
        source: 'Kinh Phạm Võng Bồ Tát Giới (Brahmajāla Bodhisattva Śīla Sūtra)',
        explain: 'Đạo đức Đại Thừa không dừng lại ở việc "không làm hại ai", mà tiến thêm hai bước: chủ động gieo điều tốt và có mặt nâng đỡ cộng đồng.'
      },
 'kinh-kim-quang-minh': {
        id: 'kinh-kim-quang-minh',
        vehicle: 'dai-thua',
        group: 'Hệ Mật Tông & Dược Sư',
        title: 'Kinh Kim Quang Minh — Tiếng Trống Vàng Sám Hối',
        quote: 'Tiếng Trống Kim Quang Minh vang khắp mười phương: chân thành nhìn nhận lỗi lầm, nguyện không tái phạm và xả thân từ bi sẽ chuyển hóa mọi nghiệp chướng.',
        source: 'Kinh Kim Quang Minh Tối Thắng Vương (Suvarṇaprabhāsa Sūtra)',
        explain: 'Sám hối chân thật không phải tự dằn vặt chìm trong mặc cảm, mà là dũng cảm đối diện sai lầm để sửa đổi và sống trách nhiệm hơn từ giây phút này.'
      },
 'kinh-di-lac-tam-kinh': {
        id: 'kinh-di-lac-tam-kinh',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Tịnh Độ',
        title: 'Kinh Di Lặc — Nhân Gian Tịnh Độ & Hội Long Hoa',
        quote: 'Tu sáu pháp lành, giữ tâm hoan hỷ, không gây khổ cho ai — khi lòng người hòa thuận và biết sẻ chia, Nhân Gian Tịnh Độ hiện ra ngay giữa cõi đời này.',
        source: 'Kinh Di Lặc Thượng Sanh Đâu Suất Thiên & Kinh Di Lặc Hạ Sanh Thành Phật',
        explain: 'Nụ cười bao dung của Đức Di Lặc nhắc rằng thiên đường không ở đâu xa: mỗi hành động tử tế hôm nay đang góp một viên gạch xây dựng thế giới an vui.'
      },
 'kinh-pho-hien-hanh-nguyen': {
        id: 'kinh-pho-hien-hanh-nguyen',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Hoa Nghiêm',
        title: 'Kinh Phổ Hiền Hạnh Nguyện — Thập Đại Nguyện Vương',
        quote: 'Lễ kính chư Phật, xưng tán Như Lai, quảng tu cúng dường, sám hối nghiệp chướng, tùy hỷ công đức... niệm niệm nối tiếp không hề gián đoạn.',
        source: 'Kinh Hoa Nghiêm — Phẩm 40: Nhập Bất Tư Nghì Giải Thoát Cảnh Giới Phổ Hiền Hạnh Nguyện',
        explain: 'Mười đại nguyện của Bồ-tát Phổ Hiền là bản đồ hành động thực tế: biết tôn trọng mọi người, vui với thành công của người khác (Tùy hỷ) và bền bỉ phụng sự.'
      },
 'kinh-dai-bi-tam-da-la-ni': {
        id: 'kinh-dai-bi-tam-da-la-ni',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Pháp Hoa',
        title: 'Kinh Đại Bi Tâm Đà La Ni — Mười Tâm Tướng Đại Bi',
        quote: 'Đại Bi tâm tức là bình đẳng tâm, vô vi tâm, vô nhiễm trước tâm, không quán tâm, cung kính tâm, khiêm hạ tâm, vô tạp loạn tâm, vô kiến thủ tâm, vô thượng Bồ-đề tâm.',
        source: 'Thiên Thủ Thiên Nhãn Quán Thế Âm Bồ Tát Quảng Đại Viên Mãn Vô Ngại Đại Bi Tâm Đà La Ni Kinh',
        explain: 'Nghìn mắt để thấy rõ nỗi khổ, nghìn tay để kịp thời giúp đỡ — sức mạnh của Đại Bi nằm ở 10 phẩm chất tâm bình đẳng, khiêm hạ và không vụ lợi.'
      },
 'kinh-tu-bi-thuy-sam': {
        id: 'kinh-tu-bi-thuy-sam',
        vehicle: 'dai-thua',
        group: 'Hệ Niết Bàn & Địa Tạng',
        title: 'Kinh Từ Bi Thủy Sám — Nước Tam Muội rửa oan khiên',
        quote: 'Tội tánh vốn không do tâm tạo; khi biết hổ thẹn, kính sợ nhân quả, phát tâm bình đẳng và không còn kiêu mạn, dòng nước Từ Bi rửa sạch oan khiên nhiều đời.',
        source: 'Từ Bi Đạo Tràng Sám Pháp (Từ Bi Thủy Sám — Ngộ Đạt Quốc Sư)',
        explain: 'Chỉ một niệm kiêu ngạo nhỏ cũng có thể mở cửa cho oán kết; ngược lại, khiêm tốn nhận lỗi và chân thành hòa giải sẽ hóa giải những gút mắc sâu nhất.'
      },
 'kinh-bach-du': {
        id: 'kinh-bach-du',
        vehicle: 'dai-thua',
        group: 'Hệ Niết Bàn & Địa Tạng',
        title: 'Kinh Bách Dụ — Tiếng cười trí tuệ soi rõ si mê',
        quote: 'Như người ngu thấy chút muối làm món ăn ngon bèn ăn nguyên một chén muối; hay người muốn có lầu tầng ba mà không chịu xây tầng một và tầng hai.',
        source: 'Kinh Bách Dụ (Bách Dụ Kinh — Tôn giả Tăng-già-tư-na)',
        explain: 'Nhìn vào những câu chuyện ngụ ngôn hài hước rồi mỉm cười nhận ra bóng dáng sự vội vã, cực đoan của chính mình — đó là cách tỉnh thức nhẹ nhàng nhất.'
      },
 'kinh-nhan-vuong-ho-quoc': {
        id: 'kinh-nhan-vuong-ho-quoc',
        vehicle: 'dai-thua',
        group: 'Hệ Mật Tông & Dược Sư',
        title: 'Kinh Nhân Vương Hộ Quốc — Đức Nhân & Trí Tuệ hộ trì',
        quote: 'Bậc minh quân lấy Đức Nhân và Trí Tuệ Bát Nhã hộ trì đất nước: một niệm có chín mươi sát-na, thấy rõ vô thường để trị quốc bằng lòng nhân ái.',
        source: 'Kinh Nhân Vương Hộ Quốc Bát Nhã Ba La Mật Đa',
        explain: 'Thành lũy vững chắc nhất của một gia đình, tổ chức hay quốc gia không phải tường cao hào sâu, mà là sự minh bạch, lòng nhân hậu và trí tuệ tỉnh táo.'
      },
 'kinh-dai-bao-tich': {
        id: 'kinh-dai-bao-tich',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Hoa Nghiêm',
        title: 'Kinh Đại Bảo Tích — Kho báu Trung Đạo & Vô Sân',
        quote: 'Không kẹt Có, không kẹt Không — con đường Trung Đạo thực tướng, tâm bất động trước sân hận và hạnh cư sĩ thanh tịnh giữa đời là kho báu vô giá.',
        source: 'Kinh Đại Bảo Tích (Mahāratnakūṭa Sūtra — 49 Pháp Hội)',
        explain: '49 pháp hội quy tụ về một kho báu chung: giữ tâm không sân hận, cân bằng giữa các thái cực và thực hành từ bi ngay trong vai trò đời thường.'
      },
 'kinh-vo-luong-nghia': {
        id: 'kinh-vo-luong-nghia',
        vehicle: 'dai-thua',
        group: 'Hệ Kinh Pháp Hoa',
        title: 'Kinh Vô Lượng Nghĩa — Vô lượng nghĩa từ Một Pháp sinh',
        quote: 'Vô lượng nghĩa ấy đều từ Một Pháp mà sinh; Một Pháp đó chính là Vô Tướng — không bị đóng khung trong bất kỳ định kiến cố chấp nào.',
        source: 'Kinh Đại Thừa Vô Lượng Nghĩa (Khai Kinh Pháp Hoa Tam Bộ)',
        explain: 'Khi tâm không còn bị trói vào một khuôn mẫu duy nhất, một nguồn sáng trí tuệ tĩnh lặng có thể ứng biến linh hoạt ra vô vàn cách giúp đời.'
      }
    },

    /* ==================== EXISTING SCENE DATA (PRESERVED) ==================== */
    saltStressors: [
      { id: 's1', label: 'Bị sếp khiển trách', weight: 18 },
      { id: 's2', label: 'Kẹt xe trời mưa', weight: 14 },
      { id: 's3', label: 'Tin nhắn bị "đã xem"', weight: 15 },
      { id: 's4', label: 'So sánh với bạn cũ', weight: 16 },
      { id: 's5', label: 'Deadline lúc nửa đêm', weight: 19 },
      { id: 's6', label: 'Lời nói vô tình', weight: 17 }
    ],

    secondArrowThoughts: [
 'Sao cuộc đời mình lúc nào cũng xui xẻo thế này?',
 'Chắc chắn mọi người đang cười nhạo mình!',
 'Hôm nay coi như hỏng bét cả ngày rồi!',
 'Mình đúng là vô dụng, việc nhỏ cũng không xong.',
 'Tại sao chuyện xui luôn rơi đúng đầu mình?',
 'Giá như lúc nãy mình đi đường khác thì đâu đến nỗi...'
    ],

    butterflyStory: [
      {
        id: 'c1',
        time: '09:15 • Phòng họp thứ Hai',
        emoji: '💼',
        title: 'Ý tưởng bạn thức trắng đêm làm bị đồng nghiệp trình bày như của họ',
        desc: 'Cả phòng vỗ tay khen ngợi Minh. Vài người nhắn riêng hỏi bạn: "Slide này giống bản nháp cậu gửi hôm qua thế?"',
        left: {
          label: 'Bóc phốt ngay trong group',
          short: 'Chụp màn hình gửi vào group chung để đòi công bằng tức thì',
          tag: 'Phản ứng bốc đồng (Sân)',
          karma: -2,
          effect: 'Không khí nhóm đóng băng. Minh quê độ và ngầm tìm cách đáp trả.'
        },
        right: {
          label: 'Hít thở & hẹn nói riêng',
          short: 'Giữ điềm tĩnh hết buổi họp rồi hẹn Minh trao đổi thẳng thắn',
          tag: 'Tạm dừng quán chiếu',
          karma: 2,
          effect: 'Sếp tinh ý nhận ra chi tiết chuyên sâu chỉ bạn mới nắm rõ và ghi nhận công sức của bạn.'
        }
      },
      {
        id: 'c2',
        time: '12:20 • Bữa trưa văn phòng',
        emoji: '🍜',
        title: 'Bàn bên cạnh rỉ tai tin đồn khá "sốc" về người sếp khó tính',
        desc: 'Một đồng nghiệp quay sang háo hức: "Nghe chưa? Kể cho nghe nè, nhớ giữ bí mật nhé!"',
        left: {
          label: 'Hùa theo & góp chuyện',
          short: 'Thêm vài câu châm biếm cho vui câu chuyện bữa trưa',
          tag: 'Khẩu nghiệp lan truyền',
          karma: -2,
          effect: 'Lời nói bị tam sao thất bản và lọt đến tai phòng nhân sự ngay chiều đó.'
        },
        right: {
          label: 'Mỉm cười đổi chủ đề',
          short: '"Chưa rõ thực hư, ăn trưa ngon trước đã!" — nhẹ nhàng dừng tin đồn',
          tag: 'Giữ chánh ngữ',
          karma: 2,
          effect: 'Bữa trưa vẫn vui vẻ, đồng nghiệp thầm tin tưởng vì biết bạn là người đàng hoàng.'
        }
      },
      {
        id: 'c3',
        time: '15:40 • Cơn bão email',
        emoji: '📩',
        title: 'Khách hàng gửi email gay gắt đổ lỗi cho sai sót không phải của bạn',
        desc: 'Tim bạn đập nhanh, bạn đã gõ sẵn một email phản pháo sắc lẹm kèm CC ban giám đốc.',
        left: {
          label: 'Bấm Gửi ngay cho bõ tức',
          short: 'Phải nói rõ ai sai ai đúng ngay bây giờ!',
          tag: 'Đổ thêm dầu vào lửa',
          karma: -2,
          effect: 'Cuộc cãi vã qua email kéo dài tới tận 7 giờ tối, hai bên đều kiệt sức.'
        },
        right: {
          label: 'Uống ngụm nước & viết lại',
          short: 'Lưu nháp 2 phút rồi trả lời ngắn gọn, thẳng thắn nhưng tôn trọng',
          tag: 'Ái ngữ & giải pháp',
          karma: 2,
          effect: 'Khách hàng dịu giọng bất ngờ và gửi lời xin lỗi vì đã đọc nhầm số liệu.'
        }
      },
      {
        id: 'c4',
        time: '18:30 • Giữa dòng xe kẹt cứng',
        emoji: '🛵',
        title: 'Trời mưa lất phất, một người chạy ẩu tạt đầu suýt làm bạn ngã',
        desc: 'Họ quay lại liếc một cái rồi phóng đi. Trong ngực bạn bùng lên luồng khí nóng rực.',
        left: {
          label: 'Rồ ga đuổi theo mắng',
          short: 'Vượt lên nói cho ra lẽ một câu mới hả dạ',
          tag: 'Tự đốt mình trước',
          karma: -2,
          effect: 'Bạn về nhà trong trạng thái căng thẳng và đem luôn cơn bực vào bữa tối.'
        },
        right: {
          label: 'Thở nhẹ: "May chưa ngã"',
          short: 'Nhả tay ga, thầm chúc họ đi đường an toàn để tự thả cơn giận xuống',
          tag: 'Buông mũi tên thứ hai',
          karma: 2,
          effect: 'Chỉ 30 giây sau, cơn bực tan biến như khói. Đường về nhà bỗng nhẹ tênh.'
        }
      },
      {
        id: 'c5',
        time: '21:10 • Cuộc gọi tối muộn',
        emoji: '🌙',
        title: 'Người thân ở quê gọi hỏi han đúng lúc bạn đang rất mệt',
        desc: '"Con ăn cơm chưa? Nhớ ngủ sớm nhé!" — câu hỏi quen thuộc đến mức đôi khi bạn thấy hơi phiền.',
        left: {
          label: 'Trả lời cộc lốc cho nhanh',
          short: '"Con lớn rồi, con đang bận!" rồi cúp máy vội',
          tag: 'Vô tâm với hiện tại',
          karma: -2,
          effect: 'Đầu dây bên kia im lặng hai giây rồi tắt máy. Tối đó bạn trằn trọc mãi.'
        },
        right: {
          label: 'Dành trọn 3 phút lắng nghe',
          short: 'Đặt việc xuống, kể một chuyện vui nhỏ và hỏi thăm sức khỏe ở nhà',
          tag: 'Có mặt cho nhau',
          karma: 2,
          effect: 'Tiếng cười ấm áp ở đầu dây kia khiến mọi mệt mỏi cả ngày bỗng tan ra.'
        }
      }
    ],

    chaosTraps: [
      {
        type: 'THAM',
        badge: 'FLASH SALE 90%',
        title: 'Voucher giảm 500K chỉ còn 00:07 giây — Bấm nhận kẻo lỡ!',
        cta: 'Săn ngay lập tức →',
        insight: 'Tâm Tham & nỗi sợ bỏ lỡ (FOMO) vừa kéo bạn rời khỏi tách trà ấm.',
        tip: 'Mẹo Tứ Niệm Xứ: Trước bất kỳ thứ gì gắn chữ "GẤP", thử chậm lại 3 hơi thở. 90% cơn thèm sẽ tự xẹp xuống.'
      },
      {
        type: 'SÂN',
        badge: 'BÌNH LUẬN MỚI',
        title: 'User_99 mỉa mai bạn: "Nói hay lắm mà làm có ra gì đâu!"',
        cta: 'Vào phản pháo ngay →',
        insight: 'Tâm Sân vừa bùng lên vì muốn bảo vệ cái tôi trước một lời khiêu khích ảo.',
        tip: 'Mẹo Tứ Niệm Xứ: Cơn nóng mặt chỉ là một đợt sóng năng lượng. Quan sát nó 10 giây không phản ứng, nó sẽ tự tan.'
      },
      {
        type: 'TÁN LOẠN',
        badge: '3 TIN NHẮN MẬT',
        title: 'Ai đó vừa nhắc tên bạn trong nhóm "Hội 8 Văn Phòng" 🔥',
        cta: 'Mở xem họ nói gì →',
        insight: 'Tâm Tán Loạn thích chạy theo những chấm đỏ tò mò để trốn khỏi giây phút tĩnh lặng.',
        tip: 'Mẹo Tứ Niệm Xứ: Gọi tên "mình đang tò mò" là đủ. Không phải thông báo nào kêu lên cũng cần ta trả lời ngay.'
      },
      {
        type: 'ĐỐ KỴ',
        badge: 'TIN NỔI BẬT',
        title: 'Bạn học cũ vừa khoe nhận nhà 15 tỷ & du lịch Thụy Sĩ',
        cta: 'Xem album ảnh →',
        insight: 'Tâm So Sánh vừa ghé thăm, khiến ta quên mất sự đủ đầy ngay trong tách trà trước mặt.',
        tip: 'Mẹo Tứ Niệm Xứ: Thử mỉm cười chúc mừng họ một câu thật lòng (Tùy Hỷ) — sự chạnh lòng sẽ dịu đi tức thì.'
      },
      {
        type: 'LO ÂU',
        badge: 'EMAIL KHẨN 22:45',
        title: 'Sếp nhắn: "Sáng mai vào gặp anh có việc cần trao đổi gấp"',
        cta: 'Đọc ngay xem có chuyện gì →',
        insight: 'Tâm Lo Âu luôn muốn đoán trước tương lai để tìm cảm giác an toàn giả tạo.',
        tip: 'Mẹo Tứ Niệm Xứ: Quá khứ đã qua, ngày mai chưa tới. Ngay giây phút này bạn đang an toàn với hơi thở của mình.'
      }
    ],

    templeItems: [
      {
        id: 'tuong-phat',
        name: 'Tượng Đức Phật',
        focus: { target: [0, 2.2, -1.6], theta: 0, phi: 1.28, radius: 5.5 },
        myth: 'Hiểu lầm: Đức Phật là vị thần siêu nhiên ban tài lộc, trúng số hay trừng phạt người không cúng.',
        truth: 'Đức Phật Thích Ca từng là một con người lịch sử bằng xương bằng thịt hơn 2.600 năm trước. Ngài không ban phước hay giáng họa — Ngài là người thầy tìm ra "bản đồ thoát khổ" và chỉ đường cho ta tự đi.',
        quote: 'Các con hãy tự thắp đuốc lên mà đi — Ta chỉ là người chỉ đường. (Kinh Pháp Cú 276)'
      },
      {
        id: 'chu-van',
        name: 'Chữ Vạn (卍)',
        focus: { target: [0, 2.15, -1.2], theta: 0.15, phi: 1.32, radius: 4.0 },
        myth: 'Hiểu lầm: Nhiều người mới tưởng nhầm chữ Vạn trên ngực tượng Phật liên quan đến biểu tượng chiến tranh châu Âu.',
        truth: 'Chữ Vạn (Swastika — tiếng Phạn nghĩa là "tốt lành, cát tường") xuất hiện ở Ấn Độ và Phật giáo hàng ngàn năm trước. Trong Phật giáo, chữ Vạn nằm ngay ngắn (không xoay nghiêng 45°), tượng trưng cho từ bi và trí tuệ tròn đầy.',
        quote: 'Biểu tượng cổ xưa của sự bình an, hài hòa và dòng chảy bất tận của lòng từ bi.'
      },
      {
        id: 'bat-an',
        name: 'Bàn Tay Bắt Ấn',
        focus: { target: [-0.4, 1.85, -1.3], theta: -0.35, phi: 1.32, radius: 4.2 },
        myth: 'Hiểu lầm: Các thế tay của tượng Phật là phép thuật hay bùa chú bí ẩn.',
        truth: 'Đó là "ngôn ngữ cơ thể" lưu giữ thông điệp cốt lõi! Ấn Vô Úy (bàn tay giơ lên) nghĩa là "Đừng sợ hãi"; Ấn Thiền Định (hai tay đặt nhẹ trong lòng) nhắc giữ sự tĩnh tâm; Ấn Xúc Địa nhắc sống vững chãi với thực tại.',
        quote: 'Mỗi thế tay là một lời nhắc không lời: Bình an — Vững chãi — Không sợ hãi.'
      },
      {
        id: 'nhang',
        name: 'Lư Hương & Nén Nhang',
        focus: { target: [0, 1.2, 1.3], theta: 0.2, phi: 1.15, radius: 4.5 },
        myth: 'Hiểu lầm: Đốt càng nhiều nhang to càng dễ "hối lộ" thần linh chứng giám lời cầu xin.',
        truth: 'Mùi hương trầm chỉ giúp làm dịu không gian và nhắc ta quay về sự bình tĩnh. Nén nhang tượng trưng cho "Tâm hương" — sống tử tế, giữ lòng trong sáng mới là nén nhang thơm nhất.',
        quote: 'Hương các loài hoa không bay ngược gió; chỉ hương người đức hạnh mới tỏa khắp muôn phương. (Pháp Cú 54)'
      },
      {
        id: 'chuong',
        name: 'Đại Hồng Chung',
        focus: { target: [-3.9, 1.8, 0.8], theta: -0.75, phi: 1.18, radius: 5.8 },
        myth: 'Hiểu lầm: Đánh chuông thật lớn để đánh thức thần linh dậy nghe mình khấn.',
        truth: 'Tiếng chuông chùa sinh ra để gọi CHÍNH TA tỉnh dậy! Giữa hàng ngàn suy nghĩ rối bời, một tiếng chuông trầm ngân dài nhắc ta dừng lại 3 giây, thả lỏng đôi vai và trở về hơi thở hiện tại.',
        quote: 'Lắng lòng nghe, lắng lòng nghe — tiếng chuông huyền diệu đưa về nhất tâm.'
      },
      {
        id: 'hoa-sen',
        name: 'Hồ Hoa Sen',
        focus: { target: [3.6, 0.4, 2.0], theta: 0.72, phi: 1.05, radius: 5.6 },
        myth: 'Hiểu lầm: Muốn tu học phải bỏ hết công việc, lên núi sống tách biệt khỏi cuộc đời.',
        truth: 'Hoa sen không bao giờ mọc trên mặt đá cẩm thạch sạch bóng — sen chỉ nở được từ bùn lầy. Chính áp lực công việc, hiểu lầm và khổ đau đời thường là chất "bùn" để ta rèn luyện bao dung và trí tuệ.',
        quote: 'Không có bùn thì không có sen; không đi qua phiền não khó thấy được bình an thật sự.'
      },
      {
        id: 'den-dau',
        name: 'Ngọn Đèn Trí Tuệ',
        focus: { target: [3.4, 1.6, -1.6], theta: 0.9, phi: 1.22, radius: 5.0 },
        myth: 'Hiểu lầm: Dâng đèn để mua ánh sáng cho riêng mình ở thế giới bên kia.',
        truth: 'Căn phòng tối đen ngàn năm, chỉ cần một ngọn đèn nhỏ là bóng tối tan ngay. Ngọn đèn nhắc ta rằng hiểu biết đúng đắn (trí tuệ) mới xóa tan sợ hãi và mê tín — và ánh sáng càng sẻ chia lại càng lan rộng.',
        quote: 'Một ngọn đèn có thể mồi sáng hàng ngàn ngọn đèn khác mà ánh sáng của chính nó không hề vơi đi.'
      }
    ],

    /* ==================== NEW 3D SCENES DATA ==================== */
    kalamaCases: [
      {
        tag: 'SỐ ĐÔNG NÓI',
        claim: '"Bài đăng này có 50.000 lượt chia sẻ bảo rằng uống nước chanh muối chữa bách bệnh!"',
        wiseFeedback: 'Đúng! Số đông chia sẻ không tự biến tin đồn thành sự thật. Kiểm chứng khoa học bảo vệ sức khỏe của bạn.',
        blindFeedback: 'Cẩn thận! Kinh Kalama nhắc: chớ vội tin chỉ vì thấy nhiều người cùng nói.'
      },
      {
        tag: 'TIN ĐỒN',
        claim: '"Nghe bảo anh A phòng bên sắp bị đuổi việc vì làm sai lớn lắm, kể mọi người biết đi!"',
        wiseFeedback: 'Tỉnh táo! Tin đồn chưa kiểm chứng chỉ gieo lo âu và tổn thương người khác.',
        blindFeedback: 'Đĩa cân nghiêng về khói mờ — tin đồn truyền miệng thường sai lệch và gây hại.'
      },
      {
        tag: 'UY QUYỀN',
        claim: '"Thầy bói nổi tiếng phán năm nay bạn xui tận mạng, phải đóng tiền giải hạn ngay!"',
        wiseFeedback: 'Sáng suốt! Dùng nỗi sợ để đòi tiền không bao giờ là lời dạy giải thoát.',
        blindFeedback: 'Đừng trao quyền bình an của mình cho nỗi sợ hay danh xưng uy quyền.'
      },
      {
        tag: 'TRẢI NGHIỆM THẬT',
        claim: '"Thử lắng nghe người thân 5 phút mỗi tối không cầm điện thoại — gia đình bỗng ấm áp hẳn lên."',
        wiseFeedback: 'Chuẩn xác! Tự mình trải nghiệm thấy mang lại an lạc, không gây hại — đó mới là điều đáng tin.',
        blindFeedback: 'Điều này đã được kiểm chứng mang lại an vui thật sự — đừng bỏ qua chỉ vì nó giản dị!'
      },
      {
        tag: 'ĐỊNH KIẾN CŨ',
        claim: '"Sách cũ nói người vùng đó hay tuổi đó không bao giờ hợp làm ăn chung được."',
        wiseFeedback: 'Tuyệt vời! Con người thay đổi bằng nhân cách và hành động, không phải định kiến đóng khung.',
        blindFeedback: 'Kinh Kalama nhắc: dù ghi trong sách cũ, nếu gây chia rẽ và khổ đau thì hãy buông bỏ.'
      }
    ],

    compassionRings: [
      { idx: 0, name: 'Vòng 1: Chính mình', wish: 'Nguyện cho tôi được bình an, bớt tự trách mình và khỏe mạnh.', radius: 1.9, color: 0xF4A5AE },
      { idx: 1, name: 'Vòng 2: Người thương', wish: 'Nguyện cho gia đình và những người tôi thương luôn nhẹ lòng, an vui.', radius: 3.4, color: 0xF2B880 },
      { idx: 2, name: 'Vòng 3: Người qua đường', wish: 'Nguyện cho bác bảo vệ, cô bán hàng và những người lướt qua hôm nay đều bình an.', radius: 4.9, color: 0x8AC6A3 },
      { idx: 3, name: 'Vòng 4: Người từng làm mình buồn', wish: 'Nguyện cho họ cũng sớm hết khổ đau và tìm thấy sự bình yên trong lòng.', radius: 6.4, color: 0x7EB8D4 }
    ],

    nonDualPairs: [
      { id: 'p1', left: 'Khen ngợi', right: 'Chê bai', insight: 'Khen hay chê đều là âm thanh thoáng qua; giá trị thật của bạn không tăng giảm theo lời người khác.' },
      { id: 'p2', left: 'Thành công', right: 'Thất bại', insight: 'Trong thất bại có hạt giống trưởng thành; trong thành công có bài học khiêm tốn.' },
      { id: 'p3', left: 'Tĩnh lặng', right: 'Ồn ào', insight: 'Tĩnh lặng thật sự không phải trốn vào hang vắng, mà là giữ lòng vững chãi giữa phố đông.' },
      { id: 'p4', left: 'Đời thường', right: 'Đạo pháp', insight: 'Rửa chén, làm việc, lắng nghe bằng tâm tử tế — đó chính là Đạo ngay giữa Đời.' }
    ],

    alayaSeeds: [
      { id: 'sd1', name: 'Biết ơn', good: true, desc: 'Trân trọng những điều nhỏ bé đang có' },
      { id: 'sd2', name: 'Bao dung', good: true, desc: 'Hiểu hoàn cảnh của người trước khi phán xét' },
      { id: 'sd3', name: 'Tò mò học hỏi', good: true, desc: 'Mở lòng khám phá điều mới mẻ lành mạnh' },
      { id: 'sd4', name: 'So sánh đố kỵ', good: false, desc: 'Lướt mạng so mình với hào nhoáng của người khác' },
      { id: 'sd5', name: 'Oán giận cũ', good: false, desc: 'Nhai đi nhai lại lỗi lầm đã qua nhiều năm' },
      { id: 'sd6', name: 'Lo âu viển vông', good: false, desc: 'Tưởng tượng kịch bản xấu nhất cho ngày mai' }
    ]
  };
})(window);
