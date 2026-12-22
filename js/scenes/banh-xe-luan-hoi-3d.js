(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  /* ==================== CANONICAL DATA: LỤC ĐẠO • CẢM THỌ NHƯ HUYỄN • 12 NHÂN DUYÊN • NGHIỆP ==================== */
  var SIX_REALMS = [
    {
      id: 'luc-duc-thien',
      shortName: 'Chư Thiên',
      fullName: 'Cõi Trời (Chư Thiên • Lục Dục Thiên)',
      group: 'thien-dao',
      groupLabel: 'Tam Thiện Đạo (Cõi Lành)',
      angle: -Math.PI / 2,
      elev: 0.72,
      color: '#E09E20',
      hex: 0xE09E20,
      icon: '👑',
      cause: 'Gieo nhiều thiện nghiệp lớn: giữ Thập Thiện, bố thí rộng rãi, hiếu kính, tu tập thiền định.',
      condition: 'Gặp thuận duyên phước báu chín muồi, thọ mạng dài lâu và hưởng lạc thù thắng nơi 6 tầng trời Dục Giới & các tầng Thiền.',
      result: 'Thọ hưởng an vui rực rỡ. Tuy nhiên, lạc thú cõi Trời cũng chỉ là huyễn cảnh vô thường — khi phước cạn (Ngũ Suy hiện ra) vẫn bị cuốn trở lại vòng xoay Lục Đạo.',
      lesson: 'Đừng đắm say sướng vui cõi lành mà quên tánh vô thường; hãy dùng phước duyên để tu trí tuệ giải thoát.',
      mapPosHint: 'Núi Tu Di & 6 Tầng Trời trên Bản Đồ Vũ Trụ'
    },
    {
      id: 'a-tu-la',
      shortName: 'A-tu-la',
      fullName: 'Cõi A-tu-la (Chiến Thần)',
      group: 'thien-dao',
      groupLabel: 'Tam Thiện Đạo (Nửa Lành Nửa Dữ)',
      angle: -Math.PI / 6,
      elev: 0.36,
      color: '#E03E2E',
      hex: 0xE03E2E,
      icon: '⚔️',
      cause: 'Có làm việc thiện, bố thí và giữ giới nhưng kèm theo tâm chấp ngã lớn, đố kỵ, hiếu thắng và thích hơn thua.',
      condition: 'Khi gặp cảnh trái ý hay thấy người khác hơn mình, tập khí sân hận và tự ái lập tức bùng phát.',
      result: 'Tuy có phước báu và thần lực gần bằng chư Thiên nhưng sống triền miên trong ganh đua, chiến tranh và bất an.',
      lesson: 'Thấy rõ "cái tôi" chỉ là duyên hợp vô ngã, tâm ganh đua tự khắc lắng dịu.',
      mapPosHint: 'Chân Núi Tu Di trên Bản Đồ Vũ Trụ'
    },
    {
      id: 'suc-sinh',
      shortName: 'Súc Sinh',
      fullName: 'Cõi Súc Sinh (Bàng Sinh Đạo)',
      group: 'ac-dao',
      groupLabel: 'Tam Ác Đạo (Cõi Dữ)',
      angle: Math.PI / 6,
      elev: -0.05,
      color: '#2E9E5E',
      hex: 0x2E9E5E,
      icon: '🦌',
      cause: 'Sống trong si mê, tà kiến, không phân biệt thiện ác, tham ăn đắm ngủ, quỵt nợ hoặc tàn hại sinh linh.',
      condition: 'Tâm trí u tối, thiếu tỉnh thức gặp duyên nghiệp dẫn vào thân loài vật đầy bản năng sợ hãi.',
      result: 'Mạnh được yếu thua, luôn nơm nớp lo sợ bị săn bắt, lao dịch, khó lòng nghe hiểu Chánh Pháp để tự cứu mình.',
      lesson: 'Nuôi dưỡng trí tuệ tỉnh thức và lòng từ bi với muôn loài để thoát khỏi màn vô minh.',
      mapPosHint: 'Rừng Nguyên Sinh (cộng cư cùng Nhân Gian) trên Bản Đồ Vũ Trụ'
    },
    {
      id: 'dia-nguc',
      shortName: 'Địa Ngục',
      fullName: 'Cõi Địa Ngục (Bát Nhiệt & Bát Hàn)',
      group: 'ac-dao',
      groupLabel: 'Tam Ác Đạo (Khổ Đau Tột Cùng)',
      angle: Math.PI / 2,
      elev: -0.42,
      color: '#FF5A2E',
      hex: 0xFF5A2E,
      icon: '🔥',
      cause: 'Tạo ác nghiệp nặng nề: sát sinh tàn bạo, hãm hại người vô tội, bất hiếu, sân hận thù oán tột độ.',
      condition: 'Khi tâm sân hận và oán thù chín muồi không kịp sám hối chuyển hóa, nghiệp lực tự chiêu cảm cảnh giới bức bách.',
      result: 'Chịu khổ đau thiêu đốt (Bát Nhiệt) hay băng giá (Bát Hàn) dài lâu khôn xiết — nhưng ngay cả địa ngục cũng do tâm nghiệp biến hiện, không có thực tướng bất biến.',
      lesson: 'Tuyệt đối không bao giờ làm việc ác; sớm trừ bỏ tâm sân hận trước khi nó thiêu rụi chính mình.',
      mapPosHint: 'Tầng Hạ Giới sâu dưới Nam Thiệm Bộ Châu trên Bản Đồ Vũ Trụ'
    },
    {
      id: 'nga-quy',
      shortName: 'Ngạ Quỷ',
      fullName: 'Cõi Ngạ Quỷ (Preta • Quỷ Đói)',
      group: 'ac-dao',
      groupLabel: 'Tam Ác Đạo (Cõi Dữ)',
      angle: 5 * Math.PI / 6,
      elev: -0.22,
      color: '#42C8B8',
      hex: 0x42C8B8,
      icon: '🏜️',
      cause: 'Tâm tham lam vô đáy, bỏn sẻn, ích kỷ, trộm cắp, chiếm đoạt của chung và ngăn cản người khác làm việc thiện.',
      condition: 'Nỗi khao khát chiếm hữu không bao giờ thỏa mãn biến thành nghiệp báo đói khát triền miên.',
      result: 'Thân gầy, cổ nhỏ như kim, bụng lớn như trống — thấy nước hóa lửa, thấy cơm hóa tro, quanh năm khát cháy.',
      lesson: 'Hiểu mọi tài vật đều vô thường hư ảo sẽ dễ dàng buông bỏ tham lam và sống sẻ chia.',
      mapPosHint: 'Thềm đất khô cằn Hạ Giới trên Bản Đồ Vũ Trụ'
    },
    {
      id: 'nam-thiem-bo-chau',
      shortName: 'Nhân Gian',
      fullName: 'Cõi Người (Nam Thiệm Bộ Châu)',
      group: 'thien-dao',
      groupLabel: 'Tam Thiện Đạo • Cửa Ngõ Giác Ngộ',
      angle: -5 * Math.PI / 6,
      elev: 0.45,
      color: '#2684D6',
      hex: 0x2684D6,
      icon: '🪷',
      cause: 'Giữ gìn Ngũ Giới (không sát sinh, trộm cắp, tà dâm, nói dối, say sưa) và sống có đạo đức, nhân nghĩa.',
      condition: 'Cõi người có buồn vui, sướng khổ đan xen: đủ khổ để tỉnh thức, đủ trí tuệ để quán chiếu Duyên Khởi và Vô Ngã.',
      result: 'Đây là giao điểm quý nhất: từ thân người, ta có thể soi thấu mọi cảm thọ đều như bọt nước, dứt Tam Độc và bước thẳng lên Niết Bàn!',
      lesson: 'Thân người khó được, Phật pháp khó nghe — hãy tập quán chiếu Như Huyễn ngay giữa buồn vui thường nhật.',
      mapPosHint: 'Nam Thiệm Bộ Châu (Tứ Đại Bộ Châu) trên Bản Đồ Vũ Trụ'
    }
  ];

  var EMOTION_BUBBLES = [
    {
      label: '😊 Vui sướng',
      realmIdx: 0,
      valence: 'pleasant',
      color: '#FFE07A',
      hex: 0xFFE07A,
      clingingMsg: 'Khi chấp "vui sướng" là thật và muốn giữ mãi → Khởi tâm THAM ái. Khi duyên đổi, vui tan liền hóa thành khổ!',
      wisdomMsg: 'Vui sướng chỉ là ánh nắng lướt trên mặt nước — đến theo duyên, đi theo duyên, không có thực tướng để bám giữ.'
    },
    {
      label: '👑 Vinh hoa',
      realmIdx: 0,
      valence: 'pleasant',
      color: '#F5C458',
      hex: 0xF5C458,
      clingingMsg: 'Chấp vinh hoa, danh vọng là của "tôi" → Khởi kiêu mạn và sợ mất, trói chặt tâm vào vòng xoay sinh tử.',
      wisdomMsg: 'Vinh hoa cõi Trời hay Nhân Gian đều như giấc mộng đẹp lúc canh khuya — tỉnh giấc liền không dấu vết.'
    },
    {
      label: '⚡ Oán giận',
      realmIdx: 1,
      valence: 'painful',
      color: '#FF5E47',
      hex: 0xFF5E47,
      clingingMsg: 'Chấp có "cái tôi" bị xúc phạm → Lửa SÂN hận bùng cháy, đẩy tâm vào chiến tranh A-tu-la và Địa Ngục!',
      wisdomMsg: 'Thấy rõ cả người khen lẫn kẻ chê đều do trùng trùng duyên khởi, không có "ta" thật — lửa sân tự tắt.'
    },
    {
      label: '😨 Lo sợ',
      realmIdx: 2,
      valence: 'painful',
      color: '#5ED48C',
      hex: 0x5ED48C,
      clingingMsg: 'Vì chấp thân này là thường còn và là "tôi" nên tâm luôn bất an, sợ hãi đổi thay.',
      wisdomMsg: 'Thấu hiểu Vô Thường là quy luật tự nhiên của vạn pháp, nỗi sợ hãi liền tan thành sự an nhiên.'
    },
    {
      label: '🔥 Đau khổ',
      realmIdx: 3,
      valence: 'painful',
      color: '#FF4B2B',
      hex: 0xFF4B2B,
      clingingMsg: 'Đắm chìm trong đau khổ mà tưởng nó vĩnh viễn → Sinh tuyệt vọng, oán trách và tiếp tục tạo nghiệp mới.',
      wisdomMsg: 'Ngay cả đau khổ tột cùng cũng là duyên sinh vô thường — khi nhân duyên ác nghiệp chuyển hóa, khổ liền tan như bọt biển.'
    },
    {
      label: '🥵 Khát ái',
      realmIdx: 4,
      valence: 'painful',
      color: '#4EE0CE',
      hex: 0x4EE0CE,
      clingingMsg: 'Chạy theo khát ái không đáy để lấp đầy cảm giác thiếu thốn → Hóa thành nghiệp Ngạ Quỷ đói khát triền miên.',
      wisdomMsg: 'Nhìn thấu đối tượng tham cầu chỉ là ảnh tượng hư ảo — tâm dừng đuổi bắt liền thấy đủ đầy tự tại.'
    },
    {
      label: '😢 Buồn tủi',
      realmIdx: 5,
      valence: 'painful',
      color: '#6BB4F5',
      hex: 0x6BB4F5,
      clingingMsg: 'Đồng hóa mình với nỗi buồn ("tôi đang khổ") → Nỗi buồn càng đặc quánh và kéo dài thành trầm luân.',
      wisdomMsg: 'Buồn chỉ là đám mây trôi ngang bầu trời tâm tĩnh lặng — quan sát nó sinh rồi diệt, chẳng hề dính mắc.'
    },
    {
      label: '💔 Mất mát',
      realmIdx: 5,
      valence: 'painful',
      color: '#A88BFF',
      hex: 0xA88BFF,
      clingingMsg: 'Chấp thường vào những gì vốn do duyên hợp → Khi duyên tan liền đau đớn khôn nguôi.',
      wisdomMsg: 'Hội hợp rồi chia ly vốn là bản chất của Trùng Trùng Duyên Khởi — không có gì thật sự "thuộc về ta" để mất.'
    },
    {
      label: '✨ Lạc thú',
      realmIdx: 5,
      valence: 'pleasant',
      color: '#FFD480',
      hex: 0xFFD480,
      clingingMsg: 'Say đắm lạc thú giác quan mà quên tỉnh thức → Gieo nhân mê lầm cho vòng xoay 12 Nhân Duyên kế tiếp.',
      wisdomMsg: 'Lạc thọ vừa sinh đã diệt trong từng sát-na như tia chớp — biết rõ như huyễn thì tâm không bị dẫn dắt.'
    },
    {
      label: '🥀 Suy tàn',
      realmIdx: 1,
      valence: 'painful',
      color: '#E07A8C',
      hex: 0xE07A8C,
      clingingMsg: 'Chống cự lại già, bệnh, suy tàn vì chấp thân thường còn → Khổ chồng thêm khổ.',
      wisdomMsg: 'Sinh – Trụ – Dị – Diệt là điệu múa vô thường của vạn pháp; thuận theo tánh Không liền đạt đại tự tại.'
    }
  ];

  var QUAN_CHIEU_LENSES = [
    {
      id: 'cam-tho',
      ico: '🫧',
      title: '1. Quán Cảm Thọ — Buồn, Vui, Đau, Khổ, Sướng Đều Như Bọt Nước',
      desc: 'Nhìn những bong bóng cảm thọ đang nổi lên rồi tự vỡ tan trên 6 cõi. Hãy bấm vào bất kỳ bong bóng nào để thấy sự khác biệt giữa Bám Chấp và Quán Chiếu!',
      targetInsight: 0.28,
      cam: { theta: 0.42, phi: 1.04, radius: 22.0, target: [0, 2.2, 0] }
    },
    {
      id: 'duyen-khoi',
      ico: '🕸️',
      title: '2. Quán Trùng Trùng Duyên Khởi — Không Có Gì Tự Tồn Tại',
      desc: 'Mạng lưới kim quang đan chéo giữa 6 cõi & 12 Nhân Duyên hiện rõ: cái này có nên cái kia có. Mọi cảnh giới và cảm xúc chỉ là giao điểm của Nhân Duyên, không có thực tướng!',
      targetInsight: 0.58,
      cam: { theta: 0.55, phi: 0.88, radius: 21.0, target: [0, 1.4, 0] }
    },
    {
      id: 'vo-nga',
      ico: '⏳',
      title: '3. Quán Vô Thường & Vô Ngã — Không Chấp Ngã, Không Chấp Thường',
      desc: 'Khi thấy thân – tâm – cảnh giới đều trong suốt, đổi thay từng sát-na và không có "cái tôi" thật sự làm chủ, ngọn lửa Tham – Sân – Si tự tắt lịm vì không còn chỗ bám!',
      targetInsight: 0.85,
      cam: { theta: 0.32, phi: 0.96, radius: 19.5, target: [0, 2.2, 0] }
    },
    {
      id: 'tanh-khong',
      ico: '✨',
      title: '4. Thấu Triệt Tánh Không — Đoạn Nghiệp, Chứng Niết Bàn An Lạc',
      desc: 'Toàn bộ Lục Đạo tan thành khung mộng huyễn không thực tướng ("Sắc tức thị Không"). Duy chỉ Đài Sen Niết Bàn tĩnh lặng tuyệt đối tỏa sáng vĩnh hằng phía trên!',
      targetInsight: 1.0,
      cam: { theta: 0.30, phi: 1.22, radius: 19.2, target: [0, 4.8, 0] }
    }
  ];

  var TWELVE_NIDANAS = [
    { num: 1, name: 'Vô Minh', pali: 'Avijjā', desc: 'Không thấy rõ Vô Thường, Vô Ngã và Trùng Trùng Duyên Khởi — chấp huyễn làm thật nên bánh xe quay mãi.' },
    { num: 2, name: 'Hành', pali: 'Saṅkhāra', desc: 'Từ mê lầm mà khởi tạo các hành động Thân – Khẩu – Ý (thiện nghiệp, ác nghiệp, bất động nghiệp).' },
    { num: 3, name: 'Thức', pali: 'Viññāṇa', desc: 'Tâm thức mang theo chủng tử nghiệp lực đi tái sinh vào một trong 6 cõi Lục Đạo.' },
    { num: 4, name: 'Danh Sắc', pali: 'Nāmarūpa', desc: 'Tâm (Danh) và Thân (Sắc) hình thành trong cảnh giới mới tương ứng với nghiệp đã gieo.' },
    { num: 5, name: 'Lục Nhập', pali: 'Saḷāyatana', desc: 'Sáu giác quan (Mắt, Tai, Mũi, Lưỡi, Thân, Ý) phát triển hoàn chỉnh để tiếp nhận cảnh trần.' },
    { num: 6, name: 'Xúc', pali: 'Phassa', desc: 'Sáu giác quan tiếp xúc với cảnh trần bên ngoài — điểm gặp gỡ của Nhân và Duyên.' },
    { num: 7, name: 'Thọ', pali: 'Vedanā', desc: 'Phát sinh cảm giác vui sướng (Lạc thọ), đau khổ (Khổ thọ) hay trung tính — vốn chỉ như bọt nước!' },
    { num: 8, name: 'Ái', pali: 'Taṇhā', desc: 'Vì tưởng Thọ là thật nên khởi Tham muốn giữ vui sướng, Sân muốn xua đuổi đau khổ.' },
    { num: 9, name: 'Thủ', pali: 'Upādāna', desc: 'Chấp chặt, nắm giữ, đồng hóa "cái này là tôi, của tôi" (Chấp Ngã & Chấp Thường).' },
    { num: 10, name: 'Hữu', pali: 'Bhava', desc: 'Hình thành năng lượng nghiệp hữu mới, chuẩn bị cho một đời sống kế tiếp trong Tam Giới.' },
    { num: 11, name: 'Sinh', pali: 'Jāti', desc: 'Tiếp tục sinh ra trong vòng Lục Đạo (Trời, Người, A-tu-la, Súc Sinh, Ngạ Quỷ, Địa Ngục).' },
    { num: 12, name: 'Lão Tử', pali: 'Jarāmaraṇa', desc: 'Có Sinh ắt có Già, Bệnh, Chết, Sầu Bi Khổ Ưu — rồi lại tiếp nối vòng Vô Minh không bao giờ dứt!' }
  ];

  var KARMA_ACTIONS = [
    {
      id: 'bo-thi',
      type: 'good',
      icon: '🤲',
      title: 'Bố thí, sẻ chia & giúp người hoạn nạn',
      karmaDelta: 22,
      targetRealm: 'luc-duc-thien',
      goodDuyenEffect: 'Gặp duyên tâm trong sáng, không chấp công đức → Thiện nghiệp tròn đầy, phước báo tăng trưởng mạnh mẽ, dẫn về Cõi Trời hoặc Nhân Gian sung túc.',
      mixedDuyenEffect: 'Nếu bố thí mà còn chấp ngã, khoe khoang hơn thua → Duyên bất thiện xen vào làm giảm phước, dễ dẫn sang Cõi A-tu-la nhiều tranh đấu.'
    },
    {
      id: 'giu-gioi',
      type: 'good',
      icon: '🪷',
      title: 'Giữ Ngũ Giới, nói lời ái ngữ & sống ngay thẳng',
      karmaDelta: 18,
      targetRealm: 'nam-thiem-bo-chau',
      goodDuyenEffect: 'Gặp duyên bạn lành nâng đỡ → Giữ vững nhân cách cao đẹp, tái sinh làm người trí tuệ tại Nam Thiệm Bộ Châu, gặp Chánh Pháp.',
      mixedDuyenEffect: 'Dù hoàn cảnh nhiều cám dỗ, giữ tâm không hại ai vẫn gieo hạt giống thiện lành vững chắc bảo vệ thân tâm.'
    },
    {
      id: 'tu-bi',
      type: 'good',
      icon: '🕊️',
      title: 'Cứu sinh mạng, tha thứ & nuôi tâm Từ Bi',
      karmaDelta: 25,
      targetRealm: 'luc-duc-thien',
      goodDuyenEffect: 'Nhân Từ Bi gặp duyên tỉnh thức → Hóa giải oán kết nhiều đời, tâm nhẹ nhàng an vui, cảm ứng phước báu thanh cao cõi Chư Thiên.',
      mixedDuyenEffect: 'Dù người khác chưa hiểu ngay, năng lượng lành vẫn tự bảo hộ và làm dịu nghiệp xấu đang chờ trổ.'
    },
    {
      id: 'sat-hai',
      type: 'bad',
      icon: '🔥',
      title: 'Sát sinh, bạo lực & sân hận hại người',
      karmaDelta: -28,
      targetRealm: 'dia-nguc',
      goodDuyenEffect: 'Ác nhân nặng gặp duyên sân hận bùng phát → Nghiệp báo ác trổ cực nhanh, tâm như bị lửa thiêu, dẫn thẳng xuống Cõi Địa Ngục chịu khổ khôn cùng.',
      mixedDuyenEffect: 'Dù trước mắt chưa thấy hậu quả ngay, hạt giống ác đã nằm sâu trong tâm thức — hễ đủ duyên liền trổ quả báo nặng nề. Tuyệt đối không được làm!'
    },
    {
      id: 'tham-lam',
      type: 'bad',
      icon: '⛓️',
      title: 'Tham lam, trộm cắp & chiếm đoạt của người',
      karmaDelta: -22,
      targetRealm: 'nga-quy',
      goodDuyenEffect: 'Nhân tham bỏn sẻn gặp duyên lòng ích kỷ → Chiêu cảm nghiệp báo thiếu thốn, bất an và đọa vào Cõi Ngạ Quỷ đói khát triền miên.',
      mixedDuyenEffect: 'Của cải bất chính vốn vô thường hư ảo; nhân xấu gặp duyên suy bại sẽ mất trắng cả phước lẫn đức.'
    },
    {
      id: 'si-me',
      type: 'bad',
      icon: '🌫️',
      title: 'Nói dối, lừa gạt, si mê & buông thả bản năng',
      karmaDelta: -20,
      targetRealm: 'suc-sinh',
      goodDuyenEffect: 'Nhân lừa dối và si mê gặp duyên môi trường xấu → Trí tuệ mờ tối, đánh mất uy tín, dễ đọa vào Cõi Súc Sinh hoặc A-tu-la đầy nghi kỵ.',
      mixedDuyenEffect: 'Mỗi lời dối trá tạo thêm một lớp màn vô minh trói chặt mình sâu hơn trong vòng Lục Đạo.'
    }
  ];

  var LIBERATION_STEPS = [
    {
      id: 'gioi',
      num: '1',
      title: 'GIỚI — Dứt hẳn việc ác, siêng làm việc thiện',
      desc: 'Chặn đứng dòng ác nghiệp kéo xuống Tam Ác Đạo, xây nền tảng thân tâm thanh tịnh và vững chãi nơi Cõi Người.',
      color: '#2F9466'
    },
    {
      id: 'dinh',
      num: '2',
      title: 'ĐỊNH — An trú Chánh Niệm, lắng dịu Tam Độc',
      desc: 'Quan sát rõ mọi cảm thọ vui – buồn – sướng – khổ sinh diệt ở mắt xích Xúc → Thọ, không để Ái và Thủ cuốn bánh xe quay tiếp.',
      color: '#2684D6'
    },
    {
      id: 'tue',
      num: '3',
      title: 'TUỆ — Thấy rõ Như Huyễn, Vô Thường & Vô Ngã',
      desc: 'Phá tan Chấp Ngã, Chấp Thường và Vô Minh tận gốc rễ. Hết Tam Độc, đoạn sạch nghiệp — Chứng Niết Bàn an lạc mãi mãi!',
      color: '#D99B1C'
    }
  ];

  /* ==================== HELPERS FOR SCULPTED 3D BUDDHIST ARCHITECTURE ==================== */
  function unwrapGroup(obj) {
    return obj && obj.group ? obj.group : obj;
  }

  function createSacredSkyTex() {
    var cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 512;
    var ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, '#FFF1C6');
    g.addColorStop(0.18, '#6B4226');
    g.addColorStop(0.42, '#2E1F36');
    g.addColorStop(0.72, '#1E1528');
    g.addColorStop(1.0, '#120A14');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);

    var rad = ctx.createRadialGradient(512, 0, 18, 512, 0, 380);
    rad.addColorStop(0, 'rgba(255, 248, 214, 0.85)');
    rad.addColorStop(0.35, 'rgba(240, 192, 92, 0.34)');
    rad.addColorStop(1, 'rgba(240, 192, 92, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1024, 420);

    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createMandalaFloorTex() {
    var s = 1024;
    var cv = document.createElement('canvas');
    cv.width = s; cv.height = s;
    var ctx = cv.getContext('2d');
    var cx = s / 2, cy = s / 2;

    var bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
    bg.addColorStop(0, '#3C1D1A');
    bg.addColorStop(0.35, '#2C1819');
    bg.addColorStop(0.75, '#22151C');
    bg.addColorStop(1, '#3B2616');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, s, s);

    SIX_REALMS.forEach(function (rm) {
      var a0 = rm.angle - Math.PI / 6;
      var a1 = rm.angle + Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 490, a0, a1);
      ctx.closePath();
      var sg = ctx.createRadialGradient(cx, cy, 130, cx, cy, 490);
      sg.addColorStop(0, 'rgba(235, 190, 90, 0.06)');
      sg.addColorStop(0.65, rm.color + '28');
      sg.addColorStop(1, rm.color + '44');
      ctx.fillStyle = sg;
      ctx.fill();
    });

    [140, 215, 290, 445, 488].forEach(function (r, idx) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 4 ? 'rgba(246, 206, 114, 0.75)' : 'rgba(232, 184, 86, 0.42)';
      ctx.lineWidth = idx === 4 ? 6 : 3;
      ctx.stroke();
    });

    for (var p = 0; p < 24; p++) {
      var pa = (p / 24) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx + Math.cos(pa) * 252, cy + Math.sin(pa) * 252);
      ctx.rotate(pa + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.quadraticCurveTo(18, -8, 0, 26);
      ctx.quadraticCurveTo(-18, -8, 0, -32);
      ctx.strokeStyle = 'rgba(246, 206, 118, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    var tex = new THREE.CanvasTexture(cv);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createSculptedLotusPetal(length, width, colorHex, emissiveHex) {
    var shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(width * 0.65, length * 0.25, width * 0.55, length * 0.78, 0, length);
    shape.bezierCurveTo(-width * 0.55, length * 0.78, -width * 0.65, length * 0.25, 0, 0);

    var geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 2,
      curveSegments: 10
    });
    var pos = geom.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var y = pos.getY(i);
      var t = y / length;
      var z = pos.getZ(i);
      pos.setZ(i, z + Math.sin(t * Math.PI * 0.85) * (length * 0.24));
    }
    geom.computeVertexNormals();

    var mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: emissiveHex || 0x4A2E08,
      emissiveIntensity: 0.22,
      metalness: 0.52,
      roughness: 0.28
    });
    return new THREE.Mesh(geom, mat);
  }

  function createDharmachakraSpoke(length, mat) {
    var pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.22, 0.05),
      new THREE.Vector2(0.14, 0.16),
      new THREE.Vector2(0.085, 0.30),
      new THREE.Vector2(0.16, 0.45),
      new THREE.Vector2(0.20, 0.50),
      new THREE.Vector2(0.16, 0.55),
      new THREE.Vector2(0.085, 0.70),
      new THREE.Vector2(0.14, 0.84),
      new THREE.Vector2(0.24, 0.94),
      new THREE.Vector2(0.01, 1.0)
    ].map(function (v) { return new THREE.Vector2(v.x, v.y * length); });
    return new THREE.Mesh(new THREE.LatheGeometry(pts, 12), mat);
  }

  function createNidanaStupaShrine(goldMat, jadeMat) {
    var g = new THREE.Group();
    var base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.22, 8), goldMat);
    base.position.y = 0.11;
    g.add(base);

    var coreMat = new THREE.MeshStandardMaterial({
      color: 0xFFF2BC,
      emissive: 0xF5B83D,
      emissiveIntensity: 0.88,
      roughness: 0.18
    });
    var core = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.34, 8), coreMat);
    core.position.y = 0.38;
    g.add(core);

    var roof = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 8), goldMat);
    roof.position.y = 0.64;
    g.add(roof);

    var spire = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.34, 8), goldMat);
    spire.position.y = 0.90;
    g.add(spire);

    var jewel = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), jadeMat);
    jewel.position.y = 1.08;
    g.add(jewel);

    return { group: g, core: core, coreMat: coreMat };
  }

  function buildRealmDiorama(rm) {
    var root = new THREE.Group();
    var S = ns.Sculpt;

    var baseColor = rm.group === 'thien-dao' ? 0xD8A84E : 0x3D2528;
    var pedMat = new THREE.MeshStandardMaterial({
      color: baseColor,
      metalness: rm.group === 'thien-dao' ? 0.45 : 0.2,
      roughness: 0.42
    });
    var ped = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.66, 0.34, 16), pedMat);
    ped.position.y = 0.17;
    root.add(ped);

    var selRingMat = new THREE.MeshStandardMaterial({
      color: rm.hex,
      emissive: rm.hex,
      emissiveIntensity: 0.62,
      metalness: 0.5,
      roughness: 0.25
    });
    var selRing = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.065, 12, 40), selRingMat);
    selRing.rotation.x = Math.PI / 2;
    selRing.position.y = 0.35;
    root.add(selRing);

    if (rm.id === 'luc-duc-thien') {
      if (S && S.buildCloudIsland) {
        var cloud = unwrapGroup(S.buildCloudIsland(1.42, 0xFFF7E2, 0xF2C96B));
        cloud.position.y = 0.16;
        root.add(cloud);
      }
      if (S && S.buildGrandPagoda) {
        var pagoda = unwrapGroup(S.buildGrandPagoda({
          tiers: 3, baseRadius: 0.62, tierHeight: 0.48,
          bodyColor: 0xFFF2D4, roofColor: 0xE6A82E, pillarColor: 0xC83E2B, glowColor: 0xFFE588, scale: 0.72
        }));
        pagoda.position.set(0, 0.34, -0.35);
        root.add(pagoda);
      }
      if (S && S.buildBuddhaStatue) {
        var deva = unwrapGroup(S.buildBuddhaStatue({ role: 'deva', scale: 0.34 }));
        deva.position.set(0, 0.38, 0.56);
        root.add(deva);
      }
    } else if (rm.id === 'a-tu-la') {
      var cragMat = new THREE.MeshStandardMaterial({ color: 0x4E1C1A, roughness: 0.85, flatShading: true });
      for (var c = 0; c < 5; c++) {
        var ca = (c / 5) * Math.PI * 2;
        var rock = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85 + (c % 2) * 0.35, 6), cragMat);
        rock.position.set(Math.cos(ca) * 0.92, 0.55, Math.sin(ca) * 0.92);
        root.add(rock);
      }
      if (S && S.buildGrandPagoda) {
        var warPav = unwrapGroup(S.buildGrandPagoda({
          tiers: 2, baseRadius: 0.55, tierHeight: 0.45,
          bodyColor: 0x3D1A1C, roofColor: 0xB82A24, pillarColor: 0x2A1012, glowColor: 0xFF6B3D, scale: 0.66
        }));
        warPav.position.set(0, 0.34, -0.38);
        root.add(warPav);
      }
      if (S && S.buildAsuraStatue) {
        var asura = unwrapGroup(S.buildAsuraStatue(0.32));
        asura.position.set(0, 0.38, 0.48);
        root.add(asura);
      }
    } else if (rm.id === 'nam-thiem-bo-chau') {
      var grass = new THREE.Mesh(
        new THREE.CylinderGeometry(1.36, 1.44, 0.16, 20),
        new THREE.MeshStandardMaterial({ color: 0x3E7D4E, roughness: 0.82 })
 );
      grass.position.y = 0.38;
      root.add(grass);
      if (S && S.buildOrganicTree) {
        var bodhi = unwrapGroup(S.buildOrganicTree({ scale: 0.42, leafColor: 0x56B864, isBodhi: true }));
        bodhi.position.set(0, 0.44, -0.38);
        root.add(bodhi);
      }
      if (S && S.buildBuddhaStatue) {
        var shakyamuni = unwrapGroup(S.buildBuddhaStatue({ role: 'shakyamuni', scale: 0.36 }));
        shakyamuni.position.set(0, 0.46, 0.25);
        root.add(shakyamuni);
      }
      if (S && S.buildHumanOrMonk) {
        var monkL = unwrapGroup(S.buildHumanOrMonk({ monk: true, seated: true, robeColor: 0xD98B2B, scale: 0.30 }));
        monkL.position.set(-0.62, 0.46, 0.62);
        monkL.rotation.y = 0.6;
        root.add(monkL);
        var monkR = unwrapGroup(S.buildHumanOrMonk({ monk: true, seated: true, robeColor: 0xC46E24, scale: 0.30 }));
        monkR.position.set(0.62, 0.46, 0.62);
        monkR.rotation.y = -0.6;
        root.add(monkR);
      }
    } else if (rm.id === 'suc-sinh') {
      var forestFloor = new THREE.Mesh(
        new THREE.CylinderGeometry(1.36, 1.44, 0.16, 20),
        new THREE.MeshStandardMaterial({ color: 0x2F5E3C, roughness: 0.88 })
 );
      forestFloor.position.y = 0.38;
      root.add(forestFloor);
      if (S && S.buildOrganicTree) {
        var t1 = unwrapGroup(S.buildOrganicTree({ scale: 0.36, leafColor: 0x2E7D4A }));
        t1.position.set(-0.65, 0.44, -0.45);
        root.add(t1);
        var t2 = unwrapGroup(S.buildOrganicTree({ scale: 0.30, leafColor: 0x3D8C52 }));
        t2.position.set(0.65, 0.44, -0.48);
        root.add(t2);
      }
      if (S && S.buildWhiteElephantAndDeer) {
        var beasts = unwrapGroup(S.buildWhiteElephantAndDeer(0.32));
        beasts.position.set(0, 0.46, 0.24);
        root.add(beasts);
      }
      if (S && S.buildCreature) {
        var lion = unwrapGroup(S.buildCreature('lion', 0.32));
        lion.position.set(0.55, 0.46, 0.65);
        lion.rotation.y = -0.7;
        root.add(lion);
      }
    } else if (rm.id === 'nga-quy') {
      var sand = new THREE.Mesh(
        new THREE.CylinderGeometry(1.36, 1.44, 0.16, 20),
        new THREE.MeshStandardMaterial({ color: 0x5B4A3E, roughness: 0.95 })
 );
      sand.position.y = 0.38;
      root.add(sand);
      var snag = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 1.25, 6),
        new THREE.MeshStandardMaterial({ color: 0x3A2C26, roughness: 0.92 })
 );
      snag.position.set(-0.68, 0.98, -0.4);
      snag.rotation.z = 0.22;
      root.add(snag);
      if (S && S.buildPretaFigure) {
        var preta = unwrapGroup(S.buildPretaFigure(0.42));
        preta.position.set(-0.36, 0.46, 0.45);
        preta.rotation.y = 0.55;
        root.add(preta);
      }
      if (S && S.buildBuddhaStatue) {
        var guanyin = unwrapGroup(S.buildBuddhaStatue({ role: 'guanyin', scale: 0.32 }));
        guanyin.position.set(0.48, 0.50, -0.25);
        guanyin.rotation.y = -0.5;
        root.add(guanyin);
      }
    } else if (rm.id === 'dia-nguc') {
      var lava = new THREE.Mesh(
        new THREE.CylinderGeometry(1.32, 1.40, 0.16, 20),
        new THREE.MeshStandardMaterial({
          color: 0xFF4214, emissive: 0xE62E0A, emissiveIntensity: 0.9, roughness: 0.4
        })
 );
      lava.position.y = 0.36;
      root.add(lava);
      var iceMat = new THREE.MeshStandardMaterial({
        color: 0x7ED8FF, emissive: 0x2688C4, emissiveIntensity: 0.45, roughness: 0.18, transparent: true, opacity: 0.85
      });
      var obsMat = new THREE.MeshStandardMaterial({ color: 0x1D1114, roughness: 0.85, flatShading: true });
      for (var ic = 0; ic < 3; ic++) {
        var iceSpire = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85 + ic * 0.2, 5), iceMat);
        iceSpire.position.set(-0.82 + ic * 0.24, 0.72, -0.62 + ic * 0.16);
        root.add(iceSpire);
        var volSpire = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.75 + ic * 0.18, 5), obsMat);
        volSpire.position.set(0.84 - ic * 0.2, 0.68, -0.58 + ic * 0.18);
        root.add(volSpire);
      }
      if (S && S.buildHellGuard) {
        var guard = unwrapGroup(S.buildHellGuard(0.36));
        guard.position.set(-0.46, 0.44, 0.45);
        guard.rotation.y = 0.45;
        root.add(guard);
      }
      if (S && S.buildBuddhaStatue) {
        var diatang = unwrapGroup(S.buildBuddhaStatue({ role: 'diatang', scale: 0.34 }));
        diatang.position.set(0.45, 0.48, 0.12);
        diatang.rotation.y = -0.45;
        root.add(diatang);
      }
    }

    if (S && S.buildFloatingTag) {
      var tag = S.buildFloatingTag(rm.icon + ' ' + rm.shortName, rm.color);
      tag.position.set(0, 2.55, 0);
      tag.scale.set(2.35, 0.78, 1);
      root.add(tag);
    }

    var hit = new THREE.Mesh(
      new THREE.CylinderGeometry(1.65, 1.65, 2.8, 12),
      new THREE.MeshBasicMaterial({ visible: false })
 );
    hit.position.y = 1.3;
    hit.userData = { kind: 'realm', realm: rm, title: rm.icon + ' ' + rm.fullName };
    root.add(hit);

    return { group: root, ring: selRing, ringMat: selRingMat, hit: hit };
  }

  /* ==================== SCENE MOUNT ==================== */
  function mount(hudEl, opts) {
    var activeTab = 'illusion'; // 'illusion' | 'sim' | 'wheel' | 'liberation'
    var selectedRealmId = (opts && opts.focusRealm) ? opts.focusRealm : null;
    var selectedNidana = null;
    var duyenMode = 'thuan';
    var karmaScore = 0;
    var goodCount = 0;
    var badCount = 0;
    var lastEvent = null;
    var lastBubbleReflection = null;
    var activeLensId = 'cam-tho';
    var insightLevel = 0.0; // 0 = Phàm tình chấp thật -> 0.55 = Như Huyễn & Duyên Khởi -> 1.0 = Vô Ngã & Tánh Không
    var targetInsightLevel = 0.0;
    var liberationDone = { gioi: false, dinh: false, tue: false };
    var wheelSpeedMultiplier = 1.0;

    if (selectedRealmId) {
      if (selectedRealmId === 'anh-sang-bo-de' || selectedRealmId === 'tinh-do-cuc-lac' || selectedRealmId === 'tinh-luu-ly') {
        activeTab = 'liberation';
      } else {
        var matched = SIX_REALMS.find(function (r) { return r.id === selectedRealmId; });
        if (matched) activeTab = 'wheel';
        else selectedRealmId = null;
      }
    }

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1E1528);
    scene.fog = new THREE.FogExp2(0x1E1528, 0.0115);

    var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 260);

    var skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(130, 32, 24),
      new THREE.MeshBasicMaterial({ map: createSacredSkyTex(), side: THREE.BackSide, fog: false })
 );
    scene.add(skyDome);

    var starfield = ns.Three.createStarfield(1300, 105);
    scene.add(starfield);

    // Warm Sacred Buddhist Lighting
    var hemi = new THREE.HemisphereLight(0xFFF3D4, 0x3A2130, 1.2);
    scene.add(hemi);
    var sunLight = new THREE.DirectionalLight(0xFFE5AE, 1.55);
    sunLight.position.set(12, 22, 14);
    scene.add(sunLight);
    var jadeRimLight = new THREE.DirectionalLight(0x6ED4C8, 0.65);
    jadeRimLight.position.set(-16, 6, -14);
    scene.add(jadeRimLight);
    var hubLight = new THREE.PointLight(0xFF6A38, 2.6, 16);
    hubLight.position.set(0, 1.5, 0);
    scene.add(hubLight);
    var nirvanaLight = new THREE.PointLight(0xFFE799, 3.8, 28);
    nirvanaLight.position.set(0, 9.6, 1.5);
    scene.add(nirvanaLight);

    var orbit = ns.Three.createOrbit(camera, {
      theta: 0.42,
      phi: 1.04,
      radius: 22.8,
      minRadius: 8.5,
      maxRadius: 40.0,
      minPhi: 0.35,
      maxPhi: 1.72,
      target: [0, 2.0, 0],
      autoRotate: false
    });

    var pickTargets = [];

    var goldMat = new THREE.MeshStandardMaterial({
      color: 0xE6B64A,
      metalness: 0.72,
      roughness: 0.24,
      emissive: 0x6E480A,
      emissiveIntensity: 0.22
    });
    var darkBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x4E331D,
      metalness: 0.58,
      roughness: 0.38,
      emissive: 0x241408,
      emissiveIntensity: 0.16
    });
    var jadeMat = new THREE.MeshStandardMaterial({
      color: 0x66DFC8,
      emissive: 0x228C7A,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.3
    });

    /* ==================== 1. SEA OF SACRED CLOUDS & SUMERU PEDESTAL BASE ==================== */
    var cloudSea = new THREE.Group();
    cloudSea.position.y = -2.4;
    scene.add(cloudSea);
    for (var cl = 0; cl < 10; cl++) {
      var cla = (cl / 10) * Math.PI * 2;
      var clR = 7.5 + (cl % 3) * 3.2;
      var cMesh = ns.Three.createCloudMesh();
      cMesh.position.set(Math.cos(cla) * clR, -0.6 - (cl % 2) * 0.7, Math.sin(cla) * clR);
      cMesh.scale.setScalar(1.4 + (cl % 3) * 0.45);
      cMesh.rotation.y = cla;
      cloudSea.add(cMesh);
    }

    var underBase = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.6, 1.5, 16), darkBronzeMat);
    underBase.position.y = -1.35;
    scene.add(underBase);
    var underLotusCollar = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.22, 14, 48), goldMat);
    underLotusCollar.rotation.x = Math.PI / 2;
    underLotusCollar.position.y = -0.65;
    scene.add(underLotusCollar);

    /* ==================== 2. MONUMENTAL 3D REVOLVING GOLDEN DHARMACHAKRA ==================== */
    var wheelSpinner = new THREE.Group();
    scene.add(wheelSpinner);

    var floorTex = createMandalaFloorTex();
    var bodyDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(7.9, 8.2, 0.58, 64),
      [
        darkBronzeMat,
        new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.36, metalness: 0.28 }),
        darkBronzeMat
      ]
 );
    bodyDisc.position.y = -0.29;
    wheelSpinner.add(bodyDisc);

    [
      { r: 8.15, tube: 0.26, y: 0.04 },
      { r: 7.55, tube: 0.14, y: 0.08 },
      { r: 3.72, tube: 0.12, y: 0.10 },
      { r: 2.15, tube: 0.16, y: 0.24 }
    ].forEach(function (cfg) {
      var torus = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 16, 72), goldMat);
      torus.rotation.x = Math.PI / 2;
      torus.position.y = cfg.y;
      wheelSpinner.add(torus);
    });

    for (var lp = 0; lp < 36; lp++) {
      var lpa = (lp / 36) * Math.PI * 2;
      var petal = createSculptedLotusPetal(1.38, 0.72, lp % 2 === 0 ? 0xF0C258 : 0xDE9E36, 0x6E4208);
      petal.position.set(Math.cos(lpa) * 8.12, -0.14, Math.sin(lpa) * 8.12);
      petal.rotation.y = -lpa + Math.PI / 2;
      petal.rotation.x = Math.PI / 2 - 0.36;
      wheelSpinner.add(petal);
    }

    for (var sp = 0; sp < 12; sp++) {
      var sa = (sp / 12) * Math.PI * 2 + Math.PI / 12;
      var spoke = createDharmachakraSpoke(5.55, goldMat);
      spoke.position.set(Math.cos(sa) * 2.15, 0.08, Math.sin(sa) * 2.15);
      spoke.rotation.z = -Math.PI / 2;
      spoke.rotation.y = -sa;
      wheelSpinner.add(spoke);
    }

    var beadGeom = new THREE.SphereGeometry(0.11, 10, 10);
    for (var bd = 0; bd < 72; bd++) {
      var bda = (bd / 72) * Math.PI * 2;
      var bead = new THREE.Mesh(beadGeom, bd % 6 === 0 ? jadeMat : goldMat);
      bead.position.set(Math.cos(bda) * 7.85, 0.16, Math.sin(bda) * 7.85);
      wheelSpinner.add(bead);
    }

    /* ==================== 3. CENTER HUB: 3D TAM ĐỘC VORTEX (THAM • SÂN • SI) ==================== */
    var tamDocBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.28, 0.56, 8), darkBronzeMat);
    tamDocBasin.position.y = 0.28;
    wheelSpinner.add(tamDocBasin);

    var tamDocInnerGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.75, 0.08, 24),
      new THREE.MeshStandardMaterial({
        color: 0x4A1218, emissive: 0x991E1C, emissiveIntensity: 0.72, roughness: 0.3
      })
 );
    tamDocInnerGlow.position.y = 0.56;
    wheelSpinner.add(tamDocInnerGlow);

    var tamDocSpinner = new THREE.Group();
    tamDocSpinner.position.y = 0.62;
    wheelSpinner.add(tamDocSpinner);

    var poisonDefs = [
      { label: '🔥 Tham', col: 0xFF4B3E, hexStr: '#FF5E4D', offset: 0 },
      { label: '⚡ Sân', col: 0x3AD47A, hexStr: '#3AD47A', offset: (Math.PI * 2) / 3 },
      { label: '🌫️ Si', col: 0xA87CFF, hexStr: '#B38CFF', offset: (Math.PI * 4) / 3 }
    ];
    poisonDefs.forEach(function (p) {
      var curvePts = [];
      for (var k = 0; k <= 16; k++) {
        var frac = k / 16;
        var ang = p.offset + frac * 1.95;
        var rad = 0.42 + frac * 1.12;
        var py = 0.12 + Math.sin(frac * Math.PI) * 0.48;
        curvePts.push(new THREE.Vector3(Math.cos(ang) * rad, py, Math.sin(ang) * rad));
      }
      var ribbon = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 24, 0.11, 10, false),
        new THREE.MeshStandardMaterial({
          color: p.col, emissive: p.col, emissiveIntensity: 0.78, roughness: 0.2, metalness: 0.25
        })
 );
      tamDocSpinner.add(ribbon);

      var headOrb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 1),
        new THREE.MeshStandardMaterial({ color: p.col, emissive: p.col, emissiveIntensity: 1.0, roughness: 0.15 })
 );
      var lastPt = curvePts[curvePts.length - 1];
      headOrb.position.copy(lastPt);
      tamDocSpinner.add(headOrb);

      if (ns.Sculpt && ns.Sculpt.buildFloatingTag) {
        var pTag = ns.Sculpt.buildFloatingTag(p.label, p.hexStr);
        pTag.position.set(lastPt.x, lastPt.y + 0.65, lastPt.z);
        pTag.scale.set(1.45, 0.5, 1);
        tamDocSpinner.add(pTag);
      }
    });

    var coreCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: 0xFF7B42, emissive: 0xFF3A1A, emissiveIntensity: 0.95, roughness: 0.15, metalness: 0.4
      })
 );
    coreCrystal.position.y = 0.58;
    tamDocSpinner.add(coreCrystal);

    /* ==================== 4. VOLUMETRIC 3D KARMA PATHWAYS (BẠCH ĐẠO & HẮC ĐẠO) ==================== */
    var goodPathPts = [];
    for (var gp = 0; gp <= 24; gp++) {
      var gt = gp / 24;
      var ga = -Math.PI + gt * Math.PI;
      goodPathPts.push(new THREE.Vector3(Math.cos(ga) * 3.05, 0.22 + Math.sin(gt * Math.PI) * 0.48, Math.sin(ga) * 3.05));
    }
    var goodPathCurve = new THREE.CatmullRomCurve3(goodPathPts);
    var goodPathMesh = new THREE.Mesh(
      new THREE.TubeGeometry(goodPathCurve, 36, 0.14, 10, false),
      new THREE.MeshStandardMaterial({
        color: 0xFFF5D4, emissive: 0xF5C962, emissiveIntensity: 0.72, roughness: 0.2
      })
 );
    wheelSpinner.add(goodPathMesh);

    var badPathPts = [];
    for (var bp = 0; bp <= 24; bp++) {
      var bt = bp / 24;
      var ba = bt * Math.PI;
      badPathPts.push(new THREE.Vector3(Math.cos(ba) * 3.05, 0.18 - Math.sin(bt * Math.PI) * 0.34, Math.sin(ba) * 3.05));
    }
    var badPathCurve = new THREE.CatmullRomCurve3(badPathPts);
    var badPathMesh = new THREE.Mesh(
      new THREE.TubeGeometry(badPathCurve, 36, 0.14, 10, false),
      new THREE.MeshStandardMaterial({
        color: 0x3D1418, emissive: 0xC92A1E, emissiveIntensity: 0.65, roughness: 0.45
      })
 );
    wheelSpinner.add(badPathMesh);

    var pathwayPearls = [];
    for (var pp = 0; pp < 10; pp++) {
      var isGoodP = pp < 5;
      var pearl = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 10),
        new THREE.MeshBasicMaterial({ color: isGoodP ? 0xFFF2B2 : 0xFF5533 })
 );
      wheelSpinner.add(pearl);
      pathwayPearls.push({ mesh: pearl, isGood: isGoodP, offset: (pp % 5) / 5 });
    }

    /* ==================== 5. SIX SCULPTED 3D BUDDHIST REALM DIORAMAS ==================== */
    var realmNodes = {};
    var realmPositionsLocal = [];
    SIX_REALMS.forEach(function (rm) {
      var rDist = 5.55;
      var rx = Math.cos(rm.angle) * rDist;
      var rz = Math.sin(rm.angle) * rDist;
      realmPositionsLocal.push(new THREE.Vector3(rx, rm.elev + 0.85, rz));

      var diorama = buildRealmDiorama(rm);
      diorama.group.position.set(rx, rm.elev, rz);
      diorama.group.rotation.y = -rm.angle + Math.PI / 2;
      wheelSpinner.add(diorama.group);
      pickTargets.push(diorama.hit);

      realmNodes[rm.id] = {
        group: diorama.group,
        ring: diorama.ring,
        ringMat: diorama.ringMat,
        baseY: rm.elev,
        realm: rm
      };
    });

    /* ==================== 6. TWELVE NIDANAS — 12 SCULPTED STUPA-LANTERN SHRINES ==================== */
    var nidanaNodes = [];
    TWELVE_NIDANAS.forEach(function (nd, idx) {
      var ang = -Math.PI / 2 + (idx / 12) * Math.PI * 2;
      var rOut = 7.82;
      var nx = Math.cos(ang) * rOut;
      var nz = Math.sin(ang) * rOut;

      var shrine = createNidanaStupaShrine(goldMat, jadeMat);
      shrine.group.position.set(nx, 0.08, nz);
      wheelSpinner.add(shrine.group);

      var ndHit = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 1.3, 8),
        new THREE.MeshBasicMaterial({ visible: false })
 );
      ndHit.position.set(nx, 0.65, nz);
      ndHit.userData = { kind: 'nidana', nidana: nd, title: '⛓️ ' + nd.num + '. ' + nd.name + ' (' + nd.pali + ')' };
      wheelSpinner.add(ndHit);
      pickTargets.push(ndHit);

      nidanaNodes.push({ group: shrine.group, coreMat: shrine.coreMat, data: nd });
    });

    /* ==================== REGISTER SAMSARA MATERIALS FOR LIVE "TUỆ NHÃN" DISSOLVE ==================== */
    // Catalog every solid material inside wheelSpinner BEFORE adding the Indra's Net web & Emotion Bubbles,
    // so sliding Tuệ Nhãn smoothly turns Samsara translucent -> wireframe mirage without fading the Web or Nirvana!
    var samsaraMatSet = new Set();
    var samsaraMatRecords = [];
    var tamDocMatSet = new Set();

    tamDocSpinner.traverse(function (obj) {
      if (obj.isMesh && obj.material && obj.material.visible !== false) {
        var mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(function (m) { tamDocMatSet.add(m); });
      }
    });

    wheelSpinner.traverse(function (obj) {
      if (!obj.isMesh || !obj.material) return;
      if (obj.material.visible === false) return;
      var mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach(function (m) {
        if (!m || m.visible === false || samsaraMatSet.has(m)) return;
        samsaraMatSet.add(m);
        samsaraMatRecords.push({
          mat: m,
          origOpacity: typeof m.opacity === 'number' ? m.opacity : 1.0,
          origTransparent: !!m.transparent,
          origDepthWrite: m.depthWrite !== false,
          isTamDoc: tamDocMatSet.has(m)
        });
      });
    });

    /* ==================== 7. MẠNG LƯỚI TRÙNG TRÙNG DUYÊN KHỞI (INDRA'S NET) ==================== */
    var duyenWebGroup = new THREE.Group();
    wheelSpinner.add(duyenWebGroup);

    var webLineMat = new THREE.LineBasicMaterial({
      color: 0x7CF5E2,
      transparent: true,
      opacity: 0.14
    });
    var webGoldLineMat = new THREE.LineBasicMaterial({
      color: 0xFFE28A,
      transparent: true,
      opacity: 0.12
    });
    var webCurves = [];

    // Interconnect every realm to every other realm (15 mutual-conditioning arcs!)
    for (var iR = 0; iR < realmPositionsLocal.length; iR++) {
      for (var jR = iR + 1; jR < realmPositionsLocal.length; jR++) {
        var pA = realmPositionsLocal[iR];
        var pB = realmPositionsLocal[jR];
        var midP = new THREE.Vector3((pA.x + pB.x) * 0.5, Math.max(pA.y, pB.y) + 1.45, (pA.z + pB.z) * 0.5);
        var curve = new THREE.QuadraticBezierCurve3(pA, midP, pB);
        var pts = curve.getPoints(22);
        var lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
        var isOpposite = (jR - iR) === 3;
        duyenWebGroup.add(new THREE.Line(lineGeo, isOpposite ? webGoldLineMat : webLineMat));
        webCurves.push(curve);
      }
      // Also link each realm straight to the Tam Độc hub
      var hubPt = new THREE.Vector3(0, 1.05, 0);
      var midHub = new THREE.Vector3(realmPositionsLocal[iR].x * 0.5, 1.9, realmPositionsLocal[iR].z * 0.5);
      var hubCurve = new THREE.QuadraticBezierCurve3(hubPt, midHub, realmPositionsLocal[iR]);
      duyenWebGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(hubCurve.getPoints(16)), webGoldLineMat));
      webCurves.push(hubCurve);
    }

    // 18 glowing "Hạt Duyên" (Condition Jewels) streaming along the Indra's Net web!
    var webPulseGeom = new THREE.SphereGeometry(0.085, 8, 8);
    var webPulseMat = new THREE.MeshBasicMaterial({ color: 0xA4FFF0, transparent: true, opacity: 0.3 });
    var webPulses = [];
    for (var wp = 0; wp < 18; wp++) {
      var wpMesh = new THREE.Mesh(webPulseGeom, webPulseMat);
      duyenWebGroup.add(wpMesh);
      webPulses.push({
        mesh: wpMesh,
        curve: webCurves[wp % webCurves.length],
        offset: (wp * 0.17) % 1,
        speed: 0.18 + (wp % 3) * 0.06
      });
    }

    /* ==================== 8. BONG BÓNG CẢM THỌ HƯ ẢO (VUI • BUỒN • SƯỚNG • ĐAU • KHỔ) ==================== */
    var bubbleRecords = [];
    var burstParticles = [];
    var bubbleGeom = new THREE.SphereGeometry(0.38, 18, 16);
    var bubbleHaloGeom = new THREE.RingGeometry(0.40, 0.45, 24);

    function spawnBubbleBurst(worldPos, hexColor) {
      for (var k = 0; k < 10; k++) {
        var ang = (k / 10) * Math.PI * 2;
        var spd = 0.9 + Math.random() * 1.1;
        var pMat = new THREE.MeshBasicMaterial({ color: hexColor, transparent: true, opacity: 0.9 });
        var pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), pMat);
        pMesh.position.copy(worldPos);
        scene.add(pMesh);
        burstParticles.push({
          mesh: pMesh,
          mat: pMat,
          vel: new THREE.Vector3(Math.cos(ang) * spd, 0.5 + Math.random() * 0.9, Math.sin(ang) * spd),
          life: 1.0
        });
      }
    }

    EMOTION_BUBBLES.forEach(function (eb, idx) {
      var bGroup = new THREE.Group();
      var bMat = new THREE.MeshStandardMaterial({
        color: eb.hex,
        emissive: eb.hex,
        emissiveIntensity: 0.45,
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42
      });
      var sphere = new THREE.Mesh(bubbleGeom, bMat);
      bGroup.add(sphere);

      var rimMat = new THREE.MeshBasicMaterial({
        color: 0xFFFFFF,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      });
      var rim = new THREE.Mesh(bubbleHaloGeom, rimMat);
      bGroup.add(rim);

      if (ns.Sculpt && ns.Sculpt.buildFloatingTag) {
        var bTag = ns.Sculpt.buildFloatingTag(eb.label, eb.color);
        bTag.position.y = 0.62;
        bTag.scale.set(1.65, 0.52, 1);
        bGroup.add(bTag);
      }

      var bHit = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false })
 );
      bHit.userData = {
        kind: 'bubble',
        bubbleIdx: idx,
        data: eb,
        title: '🫧 ' + eb.label + ' — Bấm để quán chiếu Như Huyễn'
      };
      bGroup.add(bHit);
      pickTargets.push(bHit);

      wheelSpinner.add(bGroup);
      var rmBase = realmPositionsLocal[eb.realmIdx];
      bubbleRecords.push({
        group: bGroup,
        mat: bMat,
        rim: rim,
        data: eb,
        baseX: rmBase.x + Math.cos(idx * 2.1) * 0.72,
        baseZ: rmBase.z + Math.sin(idx * 2.1) * 0.72,
        baseY: rmBase.y + 0.95,
        phase: (idx / EMOTION_BUBBLES.length),
        speed: 0.095 + (idx % 3) * 0.018
      });
    });

    /* ==================== 9. COUNTER-ROTATING VÒNG NHÂN DUYÊN SONG HÀNH ==================== */
    var duyenRingGroup = new THREE.Group();
    duyenRingGroup.position.y = 0.65;
    scene.add(duyenRingGroup);

    var duyenOrbit1Mat = new THREE.MeshBasicMaterial({ color: 0x62E0CE, transparent: true, opacity: 0.48 });
    var duyenOrbit1 = new THREE.Mesh(new THREE.TorusGeometry(9.65, 0.055, 12, 96), duyenOrbit1Mat);
    duyenOrbit1.rotation.x = Math.PI / 2 + 0.16;
    duyenRingGroup.add(duyenOrbit1);

    var duyenOrbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(10.15, 0.04, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0xF5CB68, transparent: true, opacity: 0.36 })
 );
    duyenOrbit2.rotation.x = Math.PI / 2 - 0.18;
    duyenRingGroup.add(duyenOrbit2);

    for (var dm = 0; dm < 18; dm++) {
      var da = (dm / 18) * Math.PI * 2;
      var dmOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 10),
        new THREE.MeshBasicMaterial({ color: dm % 2 === 0 ? 0x7CF5E2 : 0xFFE394 })
 );
      dmOrb.position.set(Math.cos(da) * 9.65, Math.sin(da * 2) * 0.9, Math.sin(da) * 9.65);
      duyenRingGroup.add(dmOrb);
    }

    var wheelTitleLabel = ns.Three.createFloatingLabel(
 '☸️ LỤC ĐẠO NHƯ HUYỄN • TRÙNG TRÙNG DUYÊN KHỞI',
 'Vui buồn sướng khổ đều như bọt nước • Không thực tướng • Vô thường & Vô ngã',
 '#E6B84C'
 );
    wheelTitleLabel.position.set(0, -2.55, 9.2);
    scene.add(wheelTitleLabel);

    /* ==================== 10. TOWERING STILL SANCTUARY ABOVE: ✨ NIẾT BÀN ==================== */
    var nirvanaGroup = new THREE.Group();
    nirvanaGroup.position.set(0, 7.8, 0);
    scene.add(nirvanaGroup);

    var lightBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 4.2, 8.4, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xFFE89E, transparent: true, opacity: 0.10, side: THREE.DoubleSide, depthWrite: false
      })
 );
    lightBeam.position.y = -3.9;
    nirvanaGroup.add(lightBeam);

    var nirvanaHalo = ns.Three.createGlowSprite('#FFEAA0', 9.2, 0.8);
    nirvanaHalo.position.y = 1.1;
    nirvanaGroup.add(nirvanaHalo);

    if (ns.Sculpt && ns.Sculpt.buildCloudIsland) {
      var nCloud = unwrapGroup(ns.Sculpt.buildCloudIsland(2.65, 0xFFFBF0, 0xF5D276));
      nCloud.position.y = -0.32;
      nirvanaGroup.add(nCloud);
    }
    if (ns.Sculpt && ns.Sculpt.buildLotusThrone) {
      var nThrone = unwrapGroup(ns.Sculpt.buildLotusThrone(0.95, 0xFFE699, 0xE6B84C));
      nThrone.position.y = 0.0;
      nirvanaGroup.add(nThrone);
    }
    if (ns.Sculpt && ns.Sculpt.buildBuddhaStatue) {
      var nBuddha = unwrapGroup(ns.Sculpt.buildBuddhaStatue({ role: 'shakyamuni', scale: 0.88 }));
      nBuddha.position.y = 0.62;
      nirvanaGroup.add(nBuddha);
    }
    if (ns.Sculpt && ns.Sculpt.buildSacredMandorla) {
      var nMandorla = unwrapGroup(ns.Sculpt.buildSacredMandorla(1.05, 0xFFE48A));
      nMandorla.position.set(0, 1.35, -0.45);
      nirvanaGroup.add(nMandorla);
    }

    var nirvanaLabel = ns.Three.createFloatingLabel(
 '✨ NIẾT BÀN — TỊCH TỊNH VĨNH HẰNG',
 'Ngoài vòng mộng huyễn Lục Đạo • Dứt Tham Sân Si • An lạc mãi mãi',
 '#FFE28A'
 );
    nirvanaLabel.position.set(0, 4.35, 0);
    nirvanaGroup.add(nirvanaLabel);

    var nirvanaHit = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 2.7, 4.2, 12),
      new THREE.MeshBasicMaterial({ visible: false })
 );
    nirvanaHit.position.y = 1.6;
    nirvanaHit.userData = { kind: 'nirvana', title: '✨ Niết Bàn & Ánh Sáng Bồ Đề — Vượt Thoát Luân Hồi' };
    nirvanaGroup.add(nirvanaHit);
    pickTargets.push(nirvanaHit);

    // Spiraling Golden Liberation Bridge
    var bridgePts = [];
    for (var br = 0; br <= 32; br++) {
      var brt = br / 32;
      var bra = -Math.PI * 0.72 + brt * Math.PI * 1.45;
      var brR = 5.4 * (1 - brt * 0.62);
      bridgePts.push(new THREE.Vector3(Math.cos(bra) * brR, 0.85 + brt * 6.8, Math.sin(bra) * brR));
    }
    var bridgeCurve = new THREE.CatmullRomCurve3(bridgePts);
    var liberationBridge = new THREE.Mesh(
      new THREE.TubeGeometry(bridgeCurve, 48, 0.11, 10, false),
      new THREE.MeshBasicMaterial({ color: 0xFFE48A, transparent: true, opacity: 0.14 })
 );
    scene.add(liberationBridge);

    var bridgeLotuses = [];
    for (var bl = 1; bl <= 7; bl++) {
      var blPt = bridgeCurve.getPoint(bl / 8);
      var blMesh = ns.Three.createLotusMesh(0.45, 0xFFE488);
      blMesh.position.copy(blPt);
      blMesh.visible = false;
      scene.add(blMesh);
      bridgeLotuses.push(blMesh);
    }

    /* ==================== 11. LIVE KARMA ORB LAUNCHER ==================== */
    var activePulses = [];

    function launchKarmaOrb(isGood, targetRealmId) {
      var targetNode = realmNodes[targetRealmId];
      if (!targetNode) return;

      var colHex = isGood ? 0xFFE27A : 0xFF3E22;
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 16, 16),
        new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 1.25, roughness: 0.12 })
 );
      var glow = ns.Three.createGlowSprite(isGood ? '#FFE896' : '#FF4824', 2.6, 0.9);
      orb.add(glow);
      scene.add(orb);

      activePulses.push({
        mesh: orb,
        start: new THREE.Vector3(0, 1.4, 0),
        targetNode: targetNode,
        t: 0,
        isGood: isGood
      });

      hubLight.color.setHex(isGood ? 0xFFE07A : 0xFF361C);
      hubLight.intensity = 5.2;
    }

    var ambientMotes = ns.Three.createAmbientParticles(160, 34, '#FFE08A');
    scene.add(ambientMotes);

    /* ==================== LIVE TUỆ NHÃN (WISDOM LENS) VISUAL ENGINE ==================== */
    function getLiberationCount() {
      return (liberationDone.gioi ? 1 : 0) + (liberationDone.dinh ? 1 : 0) + (liberationDone.tue ? 1 : 0);
    }

    function getInsightStageLabel(lv) {
      if (lv < 0.25) return '🌑 Phàm Tình — Chấp Thật (Thấy vui khổ đặc chắc)';
      if (lv < 0.72) return '🫧 Quán Như Huyễn — Thấy Lưới Trùng Trùng Duyên Khởi';
      if (lv < 0.94) return '⏳ Vô Thường & Vô Ngã — Không Chấp Ngã, Lắng Tam Độc';
      return '✨ Tánh Không — Sắc Tức Thị Không • Chứng Niết Bàn';
    }

    function applyInsightVisuals(lv) {
      // 1. Dissolve solid Samsara materials -> Translucent Mirage -> Crystal Wireframe Emptiness!
      var useWireframe = lv >= 0.84;
      for (var i = 0; i < samsaraMatRecords.length; i++) {
        var rec = samsaraMatRecords[i];
        var m = rec.mat;
        if (lv < 0.04) {
          m.transparent = rec.origTransparent;
          m.opacity = rec.origOpacity;
          m.wireframe = false;
          m.depthWrite = rec.origDepthWrite;
        } else {
          m.transparent = true;
          var minOp = rec.isTamDoc ? 0.08 : 0.16;
          var targetOp = rec.origOpacity * (1 - lv * 0.82);
          m.opacity = Math.max(minOp, targetOp);
          m.wireframe = useWireframe;
          m.depthWrite = lv < 0.32;
        }
      }

      // 2. Illuminate Mạng Lưới Trùng Trùng Duyên Khởi (Indra's Net) as Wisdom rises!
      webLineMat.opacity = 0.10 + lv * 0.68;
      webGoldLineMat.opacity = 0.08 + lv * 0.72;
      webPulseMat.opacity = 0.22 + lv * 0.78;

      // 3. Cool & dim the Tam Độc furnace as Tham-Sân-Si extinguish
      hubLight.intensity = Math.max(0.25, 2.6 * (1 - lv * 0.88));

      // 4. Radiate Nirvana Sanctuary & Cầu Liên Hoa Kim Quang
      var libCount = getLiberationCount();
      var effectiveLib = Math.max(libCount / 3, lv >= 0.92 ? 1.0 : lv * 0.65);
      liberationBridge.material.opacity = 0.14 + effectiveLib * 0.82;
      lightBeam.material.opacity = 0.09 + effectiveLib * 0.18;
      nirvanaLight.intensity = 3.8 + effectiveLib * 2.0;

      bridgeLotuses.forEach(function (bl, idx) {
        bl.visible = idx < Math.round(effectiveLib * bridgeLotuses.length);
      });

      // 5. Wheel rotation slows peacefully as attachment dissolves
      if (libCount === 3 || lv >= 0.95) {
        wheelSpeedMultiplier = 0.10;
      } else {
        var karmaFactor = Math.max(0.65, 1.0 - karmaScore * 0.0035 + (badCount > goodCount ? 0.25 : 0));
        wheelSpeedMultiplier = karmaFactor * (1 - lv * 0.82);
      }
    }

    function updateTueNhanReadoutDOM() {
      var pct = Math.round(targetInsightLevel * 100);
      var stageEl = document.getElementById('tn-stage-label');
      var pctEl = document.getElementById('tn-pct-label');
      var sliderEl = document.getElementById('tn-slider');
      if (stageEl) stageEl.textContent = getInsightStageLabel(targetInsightLevel);
      if (pctEl) pctEl.textContent = pct + '%';
      if (sliderEl && document.activeElement !== sliderEl) sliderEl.value = String(pct);
    }

    /* ==================== HUD RENDERING ==================== */
    var hoverLabel = document.getElementById('hover-label');
    var dom = ns.Three.getDomElement();

    function renderHUD() {
      var libCount = getLiberationCount();
      var karmaPct = Math.max(0, Math.min(100, Math.round((karmaScore + 100) / 2)));
      var karmaBarColor = karmaScore >= 15 ? 'var(--sage)' : (karmaScore <= -15 ? 'var(--danger)' : 'var(--gold)');
      var karmaStatusText = (libCount === 3 || targetInsightLevel >= 0.95)
        ? '✨ Đã thấu triệt Như Huyễn & Giới–Định–Tuệ: Cầu Liên Hoa Kim Quang nối thẳng lên Niết Bàn!'
 : (karmaScore >= 35
          ? '🌿 Thiện nghiệp dồi dào (hướng Tam Thiện Đạo) — nhưng Đại Luân vẫn xoay vì còn chấp tướng & nghiệp hữu!'
 : (karmaScore <= -25
            ? '🔥 Cảnh báo: Ác nghiệp đang kéo nặng xuống Tam Ác Đạo! Hãy dừng ngay việc ác và chuyển sang hành thiện.'
 : '☸️ Tâm đang ở ngã rẽ Nhân Gian: từng ý niệm & hành động lúc này quyết định chiều xoay nghiệp báo.'));

      var tabBodyHtml = '';

      if (activeTab === 'illusion') {
        var lensHtml = QUAN_CHIEU_LENSES.map(function (ln) {
          var isAct = activeLensId === ln.id;
          return '<button class="quanchieu-btn' + (isAct ? ' active' : '') + '" data-lens="' + ln.id + '">' +
 '<span class="qc-ico">' + ln.ico + '</span>' +
 '<span><strong>' + ln.title + '</strong><small>' + ln.desc + '</small></span>' +
 '</button>';
        }).join('');

        var bubbleCardHtml = '';
        if (lastBubbleReflection) {
          bubbleCardHtml =
 '<div class="karma-result-card ' + (lastBubbleReflection.isWisdom ? 'is-good' : 'is-bad') + '">' +
 '<div class="kr-badge">' + (lastBubbleReflection.isWisdom ? '👁️ TUỆ NHÃN QUÁN CHIẾU — BỌT NƯỚC VỠ TAN' : '🌑 MẮT PHÀM TÌNH CHẤP THẬT — KHỞI TAM ĐỘC') + '</div>' +
 '<div class="kr-title">🫧 ' + lastBubbleReflection.label + '</div>' +
 '<p class="kr-desc">' + lastBubbleReflection.msg + '</p>' +
 '</div>';
        }

        tabBodyHtml =
 '<div class="sutra-gatha-card">' +
 '<blockquote>"Nhất thiết hữu vi pháp,<br>Như mộng, huyễn, bào, ảnh,<br>Như lộ diệc như điện,<br>Ưng tác như thị quán."</blockquote>' +
 '<cite>— Kinh Kim Cang Bát Nhã Ba La Mật</cite>' +
 '</div>' +

          bubbleCardHtml +

 '<div class="quanchieu-list">' + lensHtml + '</div>' +

 '<div class="dharma-chain-box">' +
 '<strong>🔗 Con đường giác ngộ trực quan:</strong><br>' +
 'Thấy vui–buồn–đau–khổ <strong>như huyễn</strong> &amp; do <strong>Trùng Trùng Duyên Khởi</strong> → Hiểu <strong>Vô Thường • Vô Ngã</strong> → Không chấp ngã, không chấp thường → <strong>Không nổi Tham–Sân–Si</strong> → <strong>Đoạn trừ hết nghiệp</strong> → <strong>Chứng Niết Bàn giải thoát!</strong>' +
 '</div>';
      } else if (activeTab === 'sim') {
        var goodButtons = KARMA_ACTIONS.filter(function (a) { return a.type === 'good'; }).map(function (a) {
          return '<button class="karma-act-btn good" data-act="' + a.id + '">' +
 '<span class="ka-icon">' + a.icon + '</span>' +
 '<span class="ka-text"><strong>' + a.title + '</strong><small>Gieo Thiện Nhân (+Thiện Nghiệp)</small></span>' +
 '</button>';
        }).join('');

        var badButtons = KARMA_ACTIONS.filter(function (a) { return a.type === 'bad'; }).map(function (a) {
          return '<button class="karma-act-btn bad" data-act="' + a.id + '">' +
 '<span class="ka-icon">' + a.icon + '</span>' +
 '<span class="ka-text"><strong>' + a.title + '</strong><small>Gieo Ác Nhân (Gặp Nghiệp Báo Ác)</small></span>' +
 '</button>';
        }).join('');

        var eventCardHtml = '';
        if (lastEvent) {
          var evRealm = SIX_REALMS.find(function (r) { return r.id === lastEvent.realmId; });
          eventCardHtml =
 '<div class="karma-result-card ' + (lastEvent.isGood ? 'is-good' : 'is-bad') + '">' +
 '<div class="kr-badge">' + (lastEvent.isGood ? '🌿 THIỆN NHÂN + DUYÊN → THIỆN QUẢ' : '🔥 ÁC NHÂN + DUYÊN → NGHIỆP BÁO ÁC') + '</div>' +
 '<div class="kr-title">' + lastEvent.title + '</div>' +
 '<p class="kr-desc">' + lastEvent.detail + '</p>' +
              (evRealm
                ? '<div class="kr-actions">' +
 '<button class="hud-btn" data-enter-realm="' + evRealm.id + '" style="padding:5px 10px;font-size:0.74rem">🚪 Vào ' + evRealm.shortName + '</button>' +
 '<button class="hud-btn" data-map-realm="' + evRealm.id + '" style="padding:5px 10px;font-size:0.74rem">🗺️ Xem trên Vũ Trụ</button>' +
 '</div>'
 : '') +
 '</div>';
        }

        tabBodyHtml =
 '<div class="karma-meter-card">' +
 '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;font-weight:700">' +
 '<span style="color:var(--danger)">🔥 Ác Nghiệp (' + badCount + ')</span>' +
 '<span>Cán Cân Nghiệp Lực</span>' +
 '<span style="color:var(--sage)">🌿 Thiện Nghiệp (' + goodCount + ')</span>' +
 '</div>' +
 '<div class="meter-bar" style="height:10px;margin:7px 0"><div class="meter-fill" style="width:' + karmaPct + '%;background:' + karmaBarColor + '"></div></div>' +
 '<p style="font-size:0.76rem;color:var(--ink-muted);line-height:1.42">' + karmaStatusText + '</p>' +
 '</div>' +

 '<div class="duyen-selector">' +
 '<div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:5px">🔗 Nhân Duyên Song Hành (Tác động tới Nhân Quả)</div>' +
 '<div class="subtabs" style="width:100%;display:grid;grid-template-columns:1fr 1fr">' +
 '<button class="subtab-btn' + (duyenMode === 'thuan' ? ' active' : '') + '" data-duyen="thuan">✨ Duyên Thuận / Chánh Tâm</button>' +
 '<button class="subtab-btn' + (duyenMode === 'nghich' ? ' active' : '') + '" data-duyen="nghich">🌪️ Duyên Nghịch / Chấp Trước</button>' +
 '</div>' +
 '</div>' +

          eventCardHtml +

 '<div style="margin-top:8px">' +
 '<div class="karma-sec-head good">🌿 Gieo Việc Thiện — Hưởng Thiện Nghiệp (Nên siêng làm)</div>' +
 '<div class="karma-btn-list">' + goodButtons + '</div>' +
 '</div>' +

 '<div style="margin-top:10px">' +
 '<div class="karma-sec-head bad">🔥 Gieo Việc Ác — Gặp Ác Báo (Tuyệt đối trừ bỏ)</div>' +
 '<div class="karma-btn-list">' + badButtons + '</div>' +
 '</div>';
      } else if (activeTab === 'wheel') {
        var realmChips = SIX_REALMS.map(function (r) {
          return '<button class="chip-btn' + (selectedRealmId === r.id ? ' active' : '') + '" data-pick-realm="' + r.id + '">' + r.icon + ' ' + r.shortName + '</button>';
        }).join('');

        var selectedRealmObj = SIX_REALMS.find(function (r) { return r.id === selectedRealmId; }) || SIX_REALMS[5];

        var nidanaGrid = TWELVE_NIDANAS.map(function (nd) {
          var isAct = selectedNidana && selectedNidana.num === nd.num;
          return '<button class="nidana-chip' + (isAct ? ' active' : '') + '" data-nidana="' + nd.num + '">' + nd.num + '. ' + nd.name + '</button>';
        }).join('');

        tabBodyHtml =
 '<div class="karma-law-box">' +
 '<div style="font-weight:700;font-size:0.82rem;color:var(--accent)">☸️ Đại Pháp Luân — Vô Thủy Vô Chung</div>' +
 '<p style="font-size:0.77rem;color:var(--ink-muted);line-height:1.45;margin-top:3px">Trung tâm là <strong>Tam Độc (Tham • Sân • Si)</strong>, dẫn dắt <strong>Bạch Đạo</strong> và <strong>Hắc Đạo</strong> đi qua <strong>6 Cõi Lục Đạo</strong> đan kết trong <strong>Lưới Trùng Trùng Duyên Khởi</strong> và <strong>12 Bảo Tháp Nhân Duyên</strong>.</p>' +
 '</div>' +

 '<div style="margin-top:9px">' +
 '<div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);text-transform:uppercase;letter-spacing:0.04em">Chọn 1 trong 6 Cõi Lục Đạo (hoặc bấm trực tiếp trên Mô Hình)</div>' +
 '<div class="chip-wrap">' + realmChips + '</div>' +
 '</div>' +

 '<div class="karma-realm-detail" style="border-left:4px solid ' + selectedRealmObj.color + '">' +
 '<div style="font-size:0.7rem;font-weight:700;color:' + selectedRealmObj.color + ';text-transform:uppercase">' + selectedRealmObj.groupLabel + '</div>' +
 '<div style="font-family:var(--font-serif);font-size:1.12rem;font-weight:700;margin:2px 0 6px">' + selectedRealmObj.icon + ' ' + selectedRealmObj.fullName + '</div>' +
 '<div class="krd-row"><strong>🌱 Nhân (Nghiệp gieo):</strong> ' + selectedRealmObj.cause + '</div>' +
 '<div class="krd-row"><strong>🔗 Duyên (Tác động):</strong> ' + selectedRealmObj.condition + '</div>' +
 '<div class="krd-row"><strong>⚖️ Quả báo:</strong> ' + selectedRealmObj.result + '</div>' +
 '<div class="krd-lesson">💡 ' + selectedRealmObj.lesson + '</div>' +
 '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:9px">' +
 '<button class="btn btn-primary" data-enter-realm="' + selectedRealmObj.id + '" style="padding:7px 10px;font-size:0.76rem">🚪 Vào Cõi này</button>' +
 '<button class="btn btn-secondary" data-map-realm="' + selectedRealmObj.id + '" style="padding:7px 10px;font-size:0.76rem">🗺️ Xem trên Vũ Trụ</button>' +
 '</div>' +
 '</div>' +

 '<div style="margin-top:10px">' +
 '<div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);text-transform:uppercase;letter-spacing:0.04em">⛓️ 12 Bảo Tháp Nhân Duyên (1 → 12 → quay lại 1 vô tận)</div>' +
 '<div class="nidana-grid">' + nidanaGrid + '</div>' +
            (selectedNidana
              ? '<div class="nidana-detail"><strong>' + selectedNidana.num + '. ' + selectedNidana.name + ' (' + selectedNidana.pali + '):</strong> ' + selectedNidana.desc + '</div>'
 : '<div class="nidana-detail">Bấm từng Bảo Tháp trên vành ngoài Bánh Xe để khám phá 12 mắt xích Nhân Duyên nối liền nhau không điểm dừng.</div>') +
 '</div>';
      } else {
        var stepsHtml = LIBERATION_STEPS.map(function (st) {
          var done = !!liberationDone[st.id];
          return '<button class="lib-step-btn' + (done ? ' done' : '') + '" data-lib="' + st.id + '">' +
 '<span class="lib-num" style="background:' + (done ? 'var(--sage)' : st.color) + '">' + (done ? '✓' : st.num) + '</span>' +
 '<span class="lib-content"><strong>' + st.title + '</strong><small>' + st.desc + '</small></span>' +
 '</button>';
        }).join('');

        tabBodyHtml =
 '<div class="karma-law-box" style="border-color:var(--gold)">' +
 '<div style="font-weight:700;font-size:0.84rem;color:var(--accent)">✨ Vì Sao Còn Chấp Ngã & Nghiệp Quả Là Chưa Giải Thoát?</div>' +
 '<p style="font-size:0.78rem;color:var(--ink-muted);line-height:1.48;margin-top:4px">Làm ác đọa <strong>Tam Ác Đạo</strong>, làm thiện lên <strong>Tam Thiện Đạo</strong> — nhưng chừng nào còn <em>chấp huyễn làm thật, chấp ngã và chấp thường</em>, Tam Độc vẫn còn và ta vẫn xoay mãi trong 6 cõi. Chỉ khi tu <strong>Giới – Định – Tuệ</strong> thấu triệt <strong>Vô Thường – Vô Ngã – Tánh Không</strong> mới dứt hẳn nghiệp lực, <strong>chứng Niết Bàn an lạc mãi mãi</strong>.</p>' +
 '</div>' +

 '<div style="margin-top:10px">' +
 '<div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px">Thắp sáng 3 trụ cột vượt thoát Luân Hồi (' + libCount + '/3)</div>' +
 '<div class="lib-step-list">' + stepsHtml + '</div>' +
 '</div>' +

          ((libCount === 3 || targetInsightLevel >= 0.95)
            ? '<div class="karma-result-card is-good" style="margin-top:10px;border-color:var(--gold)">' +
 '<div class="kr-badge">☀️ CẦU LIÊN HOA KIM QUANG ĐÃ MỞ</div>' +
 '<div class="kr-title">Vượt Thoát Lục Đạo — Chứng Niết Bàn An Lạc Mãi Mãi</div>' +
 '<p class="kr-desc">Toàn bộ cảnh mộng Lục Đạo đã lắng dịu không còn sức trói buộc. Dải cầu Liên Hoa Kim Quang vươn thẳng lên <strong>Đài Sen Niết Bàn & Đức Phật Thích Ca</strong> tĩnh lặng vĩnh hằng.</p>' +
 '</div>'
 : '') +

 '<div style="display:flex;flex-direction:column;gap:7px;margin-top:10px">' +
 '<button class="btn btn-primary" data-enter-realm="anh-sang-bo-de" style="width:100%">✨ Bước vào Cõi Thoát Tam Giới (Ánh Sáng Bồ Đề) →</button>' +
 '<button class="btn btn-secondary" data-map-realm="anh-sang-bo-de" style="width:100%">🗺️ Đối chiếu trên Bản Đồ Vũ Trụ Phật Giáo</button>' +
 '</div>';
      }

      var curPct = Math.round(targetInsightLevel * 100);

      hudEl.innerHTML =
 '<div class="scene-top-row">' +
 '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
 '<button class="hud-btn hud-interactive" id="btn-kw-universe">🗺️ Bản Đồ Vũ Trụ</button>' +
 '<button class="hud-btn hud-interactive" id="btn-kw-home">← Sảnh Thiền</button>' +
 '<span class="glass-pill">☸️ Đại Pháp Luân Nhân Quả • Quán Chiếu Như Huyễn</span>' +
 '</div>' +
 '</div>' +

 '<div class="side-panel karma-panel hud-interactive">' +
 '<div class="glass-card" style="padding:14px">' +
 '<h2 style="font-family:var(--font-serif);font-size:1.22rem;line-height:1.22">Bánh Xe Nhân Quả & Luân Hồi</h2>' +
 '<div style="font-size:0.74rem;color:var(--accent);font-weight:600;margin-top:2px">Thấu Như Huyễn • Vô Thường • Vô Ngã • Dứt Nghiệp Chứng Niết Bàn</div>' +
 '<div class="subtabs" style="width:100%;display:grid;grid-template-columns:repeat(4,1fr);margin-top:10px">' +
 '<button class="subtab-btn' + (activeTab === 'illusion' ? ' active' : '') + '" data-ktab="illusion" style="padding:6px 4px;font-size:0.71rem">🫧 Như Huyễn</button>' +
 '<button class="subtab-btn' + (activeTab === 'sim' ? ' active' : '') + '" data-ktab="sim" style="padding:6px 4px;font-size:0.71rem">⚖️ Nhân–Quả</button>' +
 '<button class="subtab-btn' + (activeTab === 'wheel' ? ' active' : '') + '" data-ktab="wheel" style="padding:6px 4px;font-size:0.71rem">☸️ 6 Cõi</button>' +
 '<button class="subtab-btn' + (activeTab === 'liberation' ? ' active' : '') + '" data-ktab="liberation" style="padding:6px 4px;font-size:0.71rem">✨ Niết Bàn</button>' +
 '</div>' +
 '<div style="margin-top:10px">' + tabBodyHtml + '</div>' +
 '</div>' +
 '</div>' +

 '<div class="karma-bottom-stack">' +
 '<div class="tue-nhan-bar">' +
 '<div class="tue-nhan-head">' +
 '<span>👁️ TUỆ NHÃN QUÁN CHIẾU: <span id="tn-stage-label" class="tue-nhan-stage">' + getInsightStageLabel(targetInsightLevel) + '</span></span>' +
 '<span id="tn-pct-label" style="color:var(--gold)">' + curPct + '%</span>' +
 '</div>' +
 '<div class="tue-nhan-slider-row">' +
 '<span style="font-size:0.7rem;color:var(--ink-muted)">Chấp Thật</span>' +
 '<input type="range" id="tn-slider" min="0" max="100" value="' + curPct + '">' +
 '<span style="font-size:0.7rem;color:var(--gold);font-weight:700">Tánh Không</span>' +
 '</div>' +
 '<div class="tue-nhan-presets">' +
 '<button class="tue-nhan-preset' + (curPct < 25 ? ' active' : '') + '" data-tn-preset="0">🌑 Phàm Tình (0%)</button>' +
 '<button class="tue-nhan-preset' + (curPct >= 25 && curPct < 80 ? ' active' : '') + '" data-tn-preset="58">🫧 Như Huyễn &amp; Duyên Khởi (58%)</button>' +
 '<button class="tue-nhan-preset' + (curPct >= 80 ? ' active' : '') + '" data-tn-preset="100">✨ Vô Ngã &amp; Tánh Không (100%)</button>' +
 '</div>' +
 '</div>' +
 '<div class="universe-bottom-bar hud-interactive" style="margin:0">' +
 '<button class="hud-btn" data-kw-cam="overview">☸️ Toàn cảnh Đại Luân</button>' +
 '<button class="hud-btn" data-kw-cam="hub">🌀 Tâm Tam Độc</button>' +
 '<button class="hud-btn" data-kw-cam="nirvana">✨ Đài Sen Niết Bàn</button>' +
 '<button class="hud-btn" data-map-realm="all">🌌 Bản Đồ 14 Cõi →</button>' +
 '</div>' +
 '</div>';

      bindHUDEvents();
    }

    function bindHUDEvents() {
      document.getElementById('btn-kw-universe').addEventListener('click', function () {
        ns.Audio.wood();
        ns.App.navigate('ban-do-kinh');
      });

      document.getElementById('btn-kw-home').addEventListener('click', function () {
        ns.Audio.wood();
        ns.App.navigate('hub');
      });

      hudEl.querySelectorAll('[data-ktab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeTab = btn.getAttribute('data-ktab');
          ns.Audio.wood();
          if (activeTab === 'liberation') {
            orbit.flyTo({ theta: 0.35, phi: 1.24, radius: 17.5, target: [0, 5.2, 0] });
          } else {
            orbit.flyTo({ theta: 0.42, phi: 1.04, radius: 22.8, target: [0, 2.0, 0] });
          }
          renderHUD();
        });
      });

      // Tuệ Nhãn Slider (60fps smooth drag without full DOM re-render during input)
      var tnSlider = document.getElementById('tn-slider');
      if (tnSlider) {
        tnSlider.addEventListener('input', function () {
          targetInsightLevel = parseInt(tnSlider.value, 10) / 100;
          updateTueNhanReadoutDOM();
        });
        tnSlider.addEventListener('change', function () {
          if (targetInsightLevel >= 0.95) {
            ns.Audio.bell(320, 3.2);
          } else {
            ns.Audio.chime();
          }
          renderHUD();
        });
      }

      hudEl.querySelectorAll('[data-tn-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = parseInt(btn.getAttribute('data-tn-preset'), 10);
          targetInsightLevel = v / 100;
          if (v === 100) {
            ns.Audio.bell(320, 3.5);
            orbit.flyTo({ theta: 0.32, phi: 1.20, radius: 19.6, target: [0, 4.6, 0] });
            ns.App.toast('✨ Sắc tức thị Không: Lục Đạo tan thành mộng huyễn, chỉ còn Niết Bàn tĩnh lặng!');
          } else if (v >= 50) {
            ns.Audio.chime();
            orbit.flyTo({ theta: 0.50, phi: 0.90, radius: 21.5, target: [0, 1.6, 0] });
          } else {
            ns.Audio.wood();
            orbit.flyTo({ theta: 0.42, phi: 1.04, radius: 22.8, target: [0, 2.0, 0] });
          }
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-lens]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var lid = btn.getAttribute('data-lens');
          var lens = QUAN_CHIEU_LENSES.find(function (l) { return l.id === lid; });
          if (!lens) return;
          activeLensId = lid;
          targetInsightLevel = lens.targetInsight;
          if (lens.cam) orbit.flyTo(lens.cam);
          if (lid === 'tanh-khong') {
            ns.Audio.bell(320, 3.6);
            ns.App.toast('✨ Thấu rõ Vô Thường – Vô Ngã – Tánh Không: Dứt Tam Độc, chứng Niết Bàn!');
          } else {
            ns.Audio.chime();
          }
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-duyen]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          duyenMode = btn.getAttribute('data-duyen');
          ns.Audio.wood();
          duyenOrbit1Mat.color.setHex(duyenMode === 'thuan' ? 0x62E0CE : 0xF06E42);
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-act]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var actId = btn.getAttribute('data-act');
          var act = KARMA_ACTIONS.find(function (a) { return a.id === actId; });
          if (!act) return;

          var isGood = act.type === 'good';
          var targetRealmId = act.targetRealm;
          if (isGood && act.id === 'bo-thi' && duyenMode === 'nghich') {
            targetRealmId = 'a-tu-la';
          }

          if (isGood) {
            goodCount++;
            karmaScore = Math.min(100, karmaScore + (duyenMode === 'thuan' ? act.karmaDelta : Math.round(act.karmaDelta * 0.6)));
            ns.Audio.chime();
          } else {
            badCount++;
            karmaScore = Math.max(-100, karmaScore + act.karmaDelta);
            ns.Audio.bell(148, 2.2);
          }

          lastEvent = {
            isGood: isGood,
            title: act.icon + ' ' + act.title,
            detail: duyenMode === 'thuan' ? act.goodDuyenEffect : act.mixedDuyenEffect,
            realmId: targetRealmId
          };
          selectedRealmId = targetRealmId;

          applyInsightVisuals(insightLevel);
          launchKarmaOrb(isGood, targetRealmId);
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-pick-realm]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedRealmId = btn.getAttribute('data-pick-realm');
          ns.Audio.chime();
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-nidana]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var num = parseInt(btn.getAttribute('data-nidana'), 10);
          selectedNidana = TWELVE_NIDANAS.find(function (n) { return n.num === num; }) || null;
          ns.Audio.wood();
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-lib]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-lib');
          liberationDone[id] = !liberationDone[id];
          var cnt = getLiberationCount();
          if (cnt === 3) {
            targetInsightLevel = 1.0;
            ns.Audio.bell(320, 3.8);
            orbit.flyTo({ theta: 0.35, phi: 1.24, radius: 18.2, target: [0, 4.8, 0] });
            ns.App.toast('✨ Đã khai mở Giới – Định – Tuệ: Lục Đạo tan huyễn, Cầu Liên Hoa dẫn lên Niết Bàn!');
          } else {
            targetInsightLevel = Math.max(targetInsightLevel, cnt * 0.3);
            ns.Audio.chime();
          }
          renderHUD();
        });
      });

      hudEl.querySelectorAll('[data-enter-realm]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var rid = btn.getAttribute('data-enter-realm');
          ns.Audio.bell(240, 2.6);
          ns.App.navigate('coi-the-gioi', { realmId: rid });
        });
      });

      hudEl.querySelectorAll('[data-map-realm]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var rid = btn.getAttribute('data-map-realm');
          ns.Audio.chime();
          ns.App.navigate('ban-do-kinh', rid && rid !== 'all' ? { focusRealm: rid } : undefined);
        });
      });

      hudEl.querySelectorAll('[data-kw-cam]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var preset = btn.getAttribute('data-kw-cam');
          ns.Audio.wood();
          if (preset === 'overview') {
            orbit.flyTo({ theta: 0.42, phi: 1.04, radius: 22.8, target: [0, 2.0, 0] });
          } else if (preset === 'hub') {
            orbit.flyTo({ theta: 0.32, phi: 0.86, radius: 10.2, target: [0, 0.85, 0] });
          } else if (preset === 'nirvana') {
            activeTab = 'liberation';
            orbit.flyTo({ theta: 0.25, phi: 1.32, radius: 10.6, target: [0, 8.8, 0] });
            renderHUD();
          }
        });
      });
    }

    function onPointerMove(e) {
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0) {
        var ud = hits[0].object.userData;
        dom.style.cursor = 'pointer';
        hoverLabel.style.display = 'block';
        hoverLabel.style.left = e.clientX + 'px';
        hoverLabel.style.top = e.clientY + 'px';
        hoverLabel.textContent = ud.title;
      } else {
        dom.style.cursor = 'grab';
        hoverLabel.style.display = 'none';
      }
    }

    function onClick(e) {
      if (orbit.wasDrag()) return;
      var hits = ns.Three.raycastFromEvent(e, camera, pickTargets);
      if (hits.length > 0) {
        var ud = hits[0].object.userData;
        if (ud.kind === 'bubble') {
          var rec = bubbleRecords[ud.bubbleIdx];
          var wPos = new THREE.Vector3();
          rec.group.getWorldPosition(wPos);
          var isWisdom = insightLevel >= 0.42;
          spawnBubbleBurst(wPos, isWisdom ? 0xFFE699 : rec.data.hex);
          // Reset bubble lifecycle (it just burst into impermanence!)
          rec.phase = 0.0;

          if (isWisdom) {
            ns.Audio.chime();
            targetInsightLevel = Math.min(1.0, targetInsightLevel + 0.08);
            lastBubbleReflection = { isWisdom: true, label: rec.data.label, msg: rec.data.wisdomMsg };
          } else {
            ns.Audio.bell(162, 1.8);
            hubLight.color.setHex(0xFF4222);
            hubLight.intensity = 4.6;
            lastBubbleReflection = { isWisdom: false, label: rec.data.label, msg: rec.data.clingingMsg };
          }
          activeTab = 'illusion';
          renderHUD();
        } else if (ud.kind === 'realm') {
          selectedRealmId = ud.realm.id;
          activeTab = 'wheel';
          ns.Audio.chime();
          renderHUD();
        } else if (ud.kind === 'nidana') {
          selectedNidana = ud.nidana;
          activeTab = 'wheel';
          ns.Audio.wood();
          renderHUD();
        } else if (ud.kind === 'nirvana') {
          activeTab = 'liberation';
          ns.Audio.bell(320, 3.0);
          orbit.flyTo({ theta: 0.25, phi: 1.32, radius: 10.6, target: [0, 8.8, 0] });
          renderHUD();
        }
      }
    }

    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('click', onClick);

    applyInsightVisuals(insightLevel);
    renderHUD();

    ns.Three.setActiveController({
      scene: scene,
      camera: camera,
      orbit: orbit,
      onThemeChange: function () {},
      update: function (dt, elapsed) {
        // Smoothly glide insightLevel toward targetInsightLevel for silky 3D dissolve!
        if (Math.abs(targetInsightLevel - insightLevel) > 0.001) {
          insightLevel += (targetInsightLevel - insightLevel) * Math.min(1, dt * 4.5);
          applyInsightVisuals(insightLevel);
        }

        // Endless rotation of the Monumental 3D Dharmachakra (slows gently as attachment dissolves)
        wheelSpinner.rotation.y += dt * 0.14 * wheelSpeedMultiplier;
        tamDocSpinner.rotation.y += dt * 0.65 * Math.max(0.06, 1 - insightLevel * 0.92) * wheelSpeedMultiplier;
        coreCrystal.rotation.y -= dt * 1.1 * (1 - insightLevel * 0.8);
        coreCrystal.position.y = 0.58 + Math.sin(elapsed * 2.6) * 0.1;

        // Parallel Nhân Duyên rings counter-rotate continuously
        duyenRingGroup.rotation.y -= dt * 0.18;
        duyenOrbit1.rotation.z = Math.sin(elapsed * 0.35) * 0.12;
        duyenOrbit2.rotation.z = Math.cos(elapsed * 0.3) * 0.12;

        // Flowing light pearls along Bạch Đạo & Hắc Đạo
        pathwayPearls.forEach(function (pp) {
          var t = (elapsed * 0.24 + pp.offset) % 1;
          var pt = pp.isGood ? goodPathCurve.getPoint(t) : badPathCurve.getPoint(t);
          pp.mesh.position.copy(pt);
        });

        // Streaming "Hạt Duyên" jewels along Mạng Lưới Trùng Trùng Duyên Khởi (Indra's Net)
        webPulses.forEach(function (wp) {
          var t = (elapsed * wp.speed + wp.offset) % 1;
          wp.mesh.position.copy(wp.curve.getPoint(t));
        });

        // Sinh -> Trụ -> Dị -> Diệt lifecycle of Floating Emotion Bubbles (Vui • Buồn • Đau • Khổ • Sướng)
        bubbleRecords.forEach(function (b, idx) {
          b.phase += dt * b.speed;
          if (b.phase >= 1.0) {
            var wpBurst = new THREE.Vector3();
            b.group.getWorldPosition(wpBurst);
            spawnBubbleBurst(wpBurst, b.data.hex);
            b.phase = 0.0;
          }
          var p = b.phase;
          var rise = p * 3.6;
          var swayX = Math.sin(elapsed * 1.4 + idx) * 0.32;
          var swayZ = Math.cos(elapsed * 1.2 + idx) * 0.32;
          b.group.position.set(b.baseX + swayX, b.baseY + rise, b.baseZ + swayZ);

          // Sinh (grow 0->0.18), Trụ (steady), Dị (wobble), Diệt (fade & pop at 1.0)
          var sc = p < 0.16 ? (p / 0.16) : (p > 0.85 ? 1.0 + (p - 0.85) * 1.6 : 1.0 + Math.sin(elapsed * 3.2 + idx) * 0.06);
          b.group.scale.setScalar(Math.max(0.05, sc));
          var opBase = (1 - insightLevel * 0.35) * 0.44;
          b.mat.opacity = p > 0.85 ? opBase * (1 - (p - 0.85) / 0.15) : opBase;
          b.rim.lookAt(camera.position);
        });

        // Update burst stardust particles
        for (var bi = burstParticles.length - 1; bi >= 0; bi--) {
          var bp = burstParticles[bi];
          bp.life -= dt * 1.45;
          if (bp.life <= 0) {
            scene.remove(bp.mesh);
            if (bp.mesh.geometry) bp.mesh.geometry.dispose();
            bp.mat.dispose();
            burstParticles.splice(bi, 1);
            continue;
          }
          bp.mesh.position.addScaledVector(bp.vel, dt);
          bp.mat.opacity = bp.life;
          bp.mesh.scale.setScalar(bp.life);
        }

        // Highlight selected realm diorama & selected Nidana Stupa-Lantern
        SIX_REALMS.forEach(function (rm) {
          var rn = realmNodes[rm.id];
          if (!rn) return;
          var isSel = selectedRealmId === rm.id;
          rn.group.position.y = rn.baseY + (isSel ? 0.28 + Math.sin(elapsed * 3.6) * 0.08 : 0);
          rn.ring.scale.setScalar(isSel ? 1.12 + Math.sin(elapsed * 4.2) * 0.05 : 1.0);
          rn.ringMat.emissiveIntensity = isSel ? 1.35 : 0.62;
        });

        nidanaNodes.forEach(function (nd) {
          var isSel = selectedNidana && selectedNidana.num === nd.data.num;
          nd.group.scale.setScalar(isSel ? 1.5 + Math.sin(elapsed * 5) * 0.12 : 1.0);
          nd.coreMat.emissiveIntensity = isSel ? 1.85 : 0.88;
        });

        // Nirvana remains serene, solid, and luminous above Samsara
        nirvanaHalo.scale.setScalar(9.0 + Math.sin(elapsed * 1.2) * 0.45 + insightLevel * 1.8);
        bridgeLotuses.forEach(function (bl, idx) {
          if (bl.visible) bl.rotation.y = elapsed * 0.45 + idx;
        });

        var baseHubI = Math.max(0.25, 2.6 * (1 - insightLevel * 0.88));
        if (hubLight.intensity > baseHubI) {
          hubLight.intensity = Math.max(baseHubI, hubLight.intensity - dt * 2.4);
        }

        // Animate launched 3D Karma Orbs
        for (var i = activePulses.length - 1; i >= 0; i--) {
          var p = activePulses[i];
          p.t += dt * 1.1;
          var endPos = new THREE.Vector3();
          p.targetNode.group.getWorldPosition(endPos);
          endPos.y += 1.2;

          if (p.t >= 1) {
            scene.remove(p.mesh);
            if (p.mesh.geometry) p.mesh.geometry.dispose();
            activePulses.splice(i, 1);
            continue;
          }
          var u = 1 - p.t;
          var mid = new THREE.Vector3(
            (p.start.x + endPos.x) * 0.5,
            p.isGood ? 5.2 : 2.8,
            (p.start.z + endPos.z) * 0.5
 );
          p.mesh.position.set(
            u * u * p.start.x + 2 * u * p.t * mid.x + p.t * p.t * endPos.x,
            u * u * p.start.y + 2 * u * p.t * mid.y + p.t * p.t * endPos.y,
            u * u * p.start.z + 2 * u * p.t * mid.z + p.t * p.t * endPos.z
 );
          p.mesh.scale.setScalar(1.0 + Math.sin(p.t * Math.PI) * 0.5);
        }

        ns.Three.animateAmbientParticles(ambientMotes, dt, elapsed);
      },
      cleanup: function () {
        dom.removeEventListener('pointermove', onPointerMove);
        dom.removeEventListener('click', onClick);
        hoverLabel.style.display = 'none';
      }
    });
  }

  ns.Scenes = ns.Scenes || {};
  ns.Scenes['banh-xe-luan-hoi'] = { mount: mount, SIX_REALMS: SIX_REALMS, TWELVE_NIDANAS: TWELVE_NIDANAS };
})(window);
