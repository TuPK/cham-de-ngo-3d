(function (global) {
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  // Dữ liệu mẫu khởi tạo cho "Tỉnh Thức Mỗi Ngày"
  // Khi bạn đăng bài mới ở trang Private Admin (admin-tinh-thuc.html),
  // bài viết sẽ được lưu vào bộ nhớ trình duyệt (IndexedDB) và hiển thị ngay trên tinh-thuc.html.
  // Bạn cũng có thể bấm "Xuất file tinh-thuc-data.js" trong trang Admin để ghi đè file này khi đưa web lên mạng.
  ns.TinhThucSeed = [
    {
      id: 'tt-daily-01',
      title: 'Chỉ cần một hơi thở, bạn đã trở về nhà',
      cadence: 'daily', // daily | weekly | monthly
      topic: 'Tỉnh giác',
      date: '2026-12-22',
      pinned: true,
      status: 'published',
      author: 'Sưu tầm Tỉnh Thức',
      coverTheme: 'sunrise',
      quote: 'Giữa hàng trăm suy nghĩ đang chạy đua trong đầu, chỉ một hơi thở có ý thức là đủ để kéo bạn trở về với sự bình an đang có mặt ngay lúc này.',
      content: [
        'Mỗi sáng thức dậy, trước khi bàn tay kịp chạm vào màn hình điện thoại, hãy tặng cho chính mình ba nhịp thở thật chậm.',
        'Đừng vội lo lắng về danh sách công việc dài dằng dặc hôm nay. Mọi áp lực đều bắt nguồn từ việc tâm trí đang chạy trước cơ thể vài tiếng đồng hồ, hoặc đang mắc kẹt lại ở một chuyện đã qua từ hôm qua.',
        'Khi bạn hít vào và cảm nhận luồng không khí mát lành đi qua sống mũi, bạn đang đóng cánh cửa của lo âu và mở ra cánh cửa của hiện tại. Ở giây phút này, ngay tại đây, mọi thứ vẫn đang ổn.',
        'Hôm nay, bất cứ khi nào thấy vai mình căng cứng hay nhịp tim đập nhanh, hãy mỉm cười nhẹ và nhắc mình: "Thở vào, tôi biết tôi đang thở vào. Thở ra, tôi buông nhẹ đôi vai."'
      ].join('\n\n'),
      reflection: 'Ngay lúc này, có một điều nhỏ bé nào xung quanh khiến bạn thấy biết ơn không?',
      audioUrl: '',
      audioDuration: '',
      createdAt: 1797900000000
    },
    {
      id: 'tt-daily-02',
      title: 'Buông nắm tay để nhận lại cả bầu trời',
      cadence: 'daily',
      topic: 'Buông xả',
      date: '2026-12-21',
      pinned: false,
      status: 'published',
      author: 'Sưu tầm Thiền Ngữ',
      coverTheme: 'sage',
      quote: 'Nắm chặt một cục than hồng với mong muốn ném vào người khác, người đầu tiên bị bỏng luôn là chính mình.',
      content: [
        'Có những lời nói vô tình của người khác chỉ mất ba giây để thốt ra, nhưng chúng ta lại mang theo nó suốt ba ngày, thậm chí ba năm.',
        'Buông xả không có nghĩa là yếu đuối hay chấp nhận mọi điều sai trái. Buông xả là nhận ra rằng sự giận dữ không thay đổi được quá khứ, nó chỉ đang lấy đi sự bình yên của hiện tại.',
        'Hãy thử mở rộng lòng bàn tay của bạn ngay bây giờ. Cảm nhận sự nhẹ nhõm khi các ngón tay không còn gồng cứng. Tâm trí chúng ta cũng vậy: càng ít nắm giữ những điều không thuộc về mình, lòng càng thênh thang.'
      ].join('\n\n'),
      reflection: 'Có một bận tâm nhỏ nào của ngày hôm qua mà bạn sẵn sàng đặt xuống ngay hôm nay?',
      audioUrl: '',
      audioDuration: '',
      createdAt: 1797813600000
    },
    {
      id: 'tt-daily-03',
      title: 'Uống một tách trà như thể cả thế giới đang dừng lại',
      cadence: 'daily',
      topic: 'Đời thường',
      date: '2026-12-20',
      pinned: false,
      status: 'published',
      author: 'Sưu tầm Tỉnh Thức',
      coverTheme: 'amber',
      quote: 'Phép màu không phải là đi trên mặt nước, mà là đi thật vững chãi và thảnh thơi trên mặt đất này.',
      content: [
        'Chúng ta thường nghĩ tỉnh thức là một điều gì đó cao siêu, phải ngồi thật lâu trong một căn phòng yên tĩnh hay lên tận núi cao.',
        'Thật ra, tỉnh thức nằm ngay trong cách bạn cầm một ly nước ấm buổi sáng, lắng nghe tiếng nước sôi nhẹ, cảm nhận hơi ấm lan tỏa qua lòng bàn tay.',
        'Khi bạn làm một việc mà trọn vẹn có mặt trong việc đó — ăn cơm chỉ biết ăn cơm, rửa chén chỉ biết rửa chén, nghe ai đó nói thì thật sự lắng nghe — cuộc sống tự nhiên trở nên sâu sắc và dịu dàng đến lạ.'
      ].join('\n\n'),
      reflection: 'Hôm nay bạn chọn một việc đời thường nào (uống trà, đi bộ, rửa chén...) để làm thật chậm và trọn vẹn?',
      audioUrl: '',
      audioDuration: '',
      createdAt: 1797727200000
    },
    {
      id: 'tt-weekly-01',
      title: 'Thực tập tuần này: Lắng nghe sâu không phán xét',
      cadence: 'weekly',
      topic: 'Từ bi',
      date: '2026-12-21',
      pinned: false,
      status: 'published',
      author: 'Chủ Đề Quán Chiếu Tuần',
      coverTheme: 'dusk',
      quote: 'Khi bạn lắng nghe ai đó bằng trọn vẹn trái tim mà không vội sửa sai hay phản bác, bạn đang trao cho họ món quà chữa lành quý giá nhất.',
      content: [
        'Trong phần lớn các cuộc trò chuyện hằng ngày, chúng ta thường nghe để chuẩn bị câu trả lời, nghe để đánh giá đúng sai, hoặc nghe để chứng minh quan điểm của mình.',
        'Tuần này, hãy thử một bài thực tập nhỏ nhưng đầy sức mạnh: mỗi ngày, chọn ít nhất một cuộc trò chuyện với người thân, đồng nghiệp hoặc bạn bè, và lắng nghe họ trọn vẹn trong 3 phút mà không ngắt lời.',
        '1. Đặt điện thoại úp xuống và nhìn vào mắt người đang nói.\n2. Khi trong đầu nảy ra ý muốn phán xét hay khuyên bảo ngay lập tức, hãy nhẹ nhàng mỉm cười nhận biết rồi quay lại lắng nghe.\n3. Tự hỏi thầm: "Đằng sau lời nói này, người ấy đang mong muốn được thấu hiểu điều gì?"',
        'Bạn sẽ ngạc nhiên khi thấy không khí giữa hai người dịu lại ngay tức khắc, và chính lòng mình cũng trở nên rộng mở hơn rất nhiều.'
      ].join('\n\n'),
      reflection: 'Tuần này, có ai quanh bạn đang cần một sự lắng nghe chân thành mà chưa dám nói ra?',
      audioUrl: '',
      audioDuration: '',
      createdAt: 1797640800000
    },
    {
      id: 'tt-weekly-02',
      title: 'Thực tập tuần trước: Biết ơn những điều thầm lặng',
      cadence: 'weekly',
      topic: 'Biết ơn',
      date: '2026-12-14',
      pinned: false,
      status: 'published',
      author: 'Chủ Đề Quán Chiếu Tuần',
      coverTheme: 'lotus',
      quote: 'Không phải hạnh phúc khiến ta biết ơn, mà chính lòng biết ơn làm nảy nở hạnh phúc.',
      content: [
        'Đôi khi chúng ta mải mê chạy theo những mục tiêu lớn lao phía trước mà quên mất mình đang đứng giữa rất nhiều điều kỳ diệu: một cơ thể còn khỏe mạnh để hít thở, một mái nhà che nắng mưa, một bữa cơm nóng cuối ngày.',
        'Mỗi tối trước khi ngủ trong tuần này, hãy dành đúng 60 giây để gọi tên 3 điều bình dị đã nâng đỡ bạn hôm nay. Có thể chỉ là một nụ cười của người lạ, một cơn gió mát lúc tan tầm, hay sự kiên nhẫn của chính bạn khi vượt qua một giờ làm việc căng thẳng.',
        'Lòng biết ơn là liều thuốc tự nhiên làm dịu mọi bất an.'
      ].join('\n\n'),
      reflection: 'Ba điều bình dị nhất đã nâng đỡ bạn trong ngày hôm nay là gì?',
      audioUrl: '',
      audioDuration: '',
      createdAt: 1797036000000
    },
    {
      id: 'tt-monthly-01',
      title: 'Ngọn đèn tháng này: Sống chậm để thấy rõ đường đi',
      cadence: 'monthly',
      topic: 'Bình an',
      date: '2026-12-01',
      pinned: false,
      status: 'published',
      author: 'Hành Trình Tỉnh Thức Tháng 12',
      coverTheme: 'gold',
      quote: 'Khi mặt hồ còn xao động, ta không thể thấy đáy nước. Khi tâm còn vội vã, ta không thể thấy rõ điều gì thật sự quan trọng với đời mình.',
      content: [
        'Tháng cuối năm thường kéo theo nhịp sống gấp gáp: tổng kết, chỉ tiêu, so sánh và những dự định ngổn ngang. Chính lúc thế giới ngoài kia chạy nhanh nhất, nghệ thuật quý giá nhất lại là biết dừng lại đúng lúc.',
        'Trong suốt tháng này, chúng ta cùng nhau giữ một ngọn đèn nhỏ: "Ít đi một chút vội vã, thêm vào một chút có mặt."',
        'Bốn điểm neo để bạn quay về mỗi khi thấy mình bị cuốn đi:\n• Buổi sáng: 3 nhịp thở trước khi mở điện thoại.\n• Giữa ngày: 1 phút thả lỏng hàm, vai và mắt sau mỗi 2 giờ làm việc.\n• Trong giao tiếp: Dừng 2 giây trước khi phản ứng khi gặp chuyện không như ý.\n• Cuối ngày: Ghi lại một dòng nhẹ nhàng để khép lại ngày cũ trong bình an.',
        'Chậm lại không làm bạn tụt hậu. Chậm lại giúp bạn đi đúng hướng, với một trái tim nguyên vẹn và sáng tỏ.'
      ].join('\n\n'),
      reflection: 'Trong tháng này, điều gì là quan trọng nhất mà bạn muốn dành trọn tâm sức và sự hiện diện của mình?',
      audioUrl: '',
      audioDuration: '',
      createdAt: 1796085600000
    }
  ];
})(window);
