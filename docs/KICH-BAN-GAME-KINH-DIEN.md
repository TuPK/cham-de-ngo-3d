# Kịch Bản Chi Tiết Toàn Bộ 54 Trải Nghiệm Game 3D Theo Bản Đồ Kinh Điển

Tài liệu này mô tả đầy đủ kịch bản thiết kế cho **toàn bộ 54 trải nghiệm 3D** (thuộc **52 module** không gian 3D: 24 trải nghiệm Tiểu Thừa / Nguyên Thủy & 30 trải nghiệm Đại Thừa) phủ trọn **100% kho kinh điển & giảng giải trong thư mục `resources/`**. Mọi kịch bản đều tuân thủ nguyên tắc vàng của **Chạm Để Ngộ 3D**:
> **Trải nghiệm vật lý & cảm xúc 3D trước → Khoảnh khắc "À, hóa ra là vậy!" → Câu kinh chuẩn nguồn mới mở khóa.**

---

## PHẦN I — KỊCH BẢN PHẬT GIÁO NGUYÊN THỦY / TIỂU THỪA (9 TRẢI NGHIỆM NỀN TẢNG)

### 01A. Hạt Muối 3D — *Kinh Hạt Muối (Tăng Chi Bộ AN 3.99)*
* **Route / Scene:** `choi-de-ngo` (Tab `salt`) — `js/scenes/choi-de-ngo-3d.js`
* **Tâm lý đời thường:** Cùng một lời chê bai hay sự cố kẹt xe, có ngày ta nổi nóng cả buổi, có ngày ta chỉ mỉm cười cho qua.
* **Không gian 3D:** Chiếc ly thủy tinh trong suốt đặt trên bệ đá thiền, bên trong có nước chuyển màu theo độ mặn; khi mở rộng sẽ biến hình thành Chậu gốm → Hồ sen có hoa sen nổi → Dòng sông rộng mênh mông.
* **Vòng lặp tương tác:**
  1. Người chơi bấm thả các viên muối phiền não (*Bị sếp khiển trách, Kẹt xe trời mưa, Deadline nửa đêm...*) rơi theo trọng lực xuống ly nước, tạo gợn sóng 3D và làm nước đục ngầu, mặn chát (≥ 60%).
  2. Người chơi kéo thanh trượt mở rộng dung lượng từ **Ly → Chậu → Hồ sen → Dòng sông lớn**.
  3. **Khoảnh khắc ngộ:** Tổng lượng muối vẫn giữ nguyên không hề giảm, nhưng nước sông trở lại trong vắt mát lành!
* **Thẻ kinh mở khóa (`hat-muoi`):** *"Một nắm muối bỏ vào chén nước nhỏ khiến nước mặn không uống được; nhưng chính nắm muối ấy thả xuống sông Hằng, nước vẫn ngọt lành."* (AN 3.99)

### 01B. Mũi Tên Thứ Hai 3D — *Kinh Mũi Tên (Tương Ưng Bộ SN 36.6)*
* **Route / Scene:** `choi-de-ngo` (Tab `arrow`) — `js/scenes/choi-de-ngo-3d.js`
* **Tâm lý đời thường:** Sự cố ban đầu chỉ đau 3 phần, nhưng chuỗi suy diễn tự trách móc, lo âu kéo dài khiến ta khổ thêm 7 phần.
* **Không gian 3D:** Quả cầu tinh thể tâm thức xoay nhẹ trên đài sen, đã có sẵn 1 mũi tên vàng cố định (Mũi tên thứ 1). Hàng loạt mũi tên đỏ suy diễn bay xoay quanh.
* **Vòng lặp tương tác:**
  1. Lần lượt 6 ý nghĩ tiêu cực hiện lên (*"Sao mình lúc nào cũng xui?"*, *"Chắc mọi người đang cười mình!"*...).
  2. Người chơi chọn **Tin vào nó & bực tức thêm** (mũi tên đỏ cắm phập vào quả cầu tâm, nhuộm đỏ không gian) hoặc **Nhận diện & buông** (mũi tên nổ thành chùm bụi ánh sáng vàng tan vào không trung).
  3. **Khoảnh khắc ngộ:** Khi đi hết 6 ý nghĩ, người chơi thấy rõ nỗi khổ tự cộng thêm hoàn toàn nằm trong quyền lựa chọn của mình.
* **Thẻ kinh mở khóa (`mui-ten-thu-hai`):** *"Bị một mũi tên bắn trúng đã đau; người thiếu quán chiếu lại tự bắn thêm mũi tên thứ hai bằng sự than vãn, lo âu và oán trách."* (SN 36.6)

### 01C. Chiếc Bè Qua Sông 3D — *Kinh Ví Dụ Con Rắn (Trung Bộ MN 22)*
* **Route / Scene:** `choi-de-ngo` (Tab `raft`) — `js/scenes/choi-de-ngo-3d.js`
* **Tâm lý đời thường:** Chấp chặt vào quy tắc, thành tích hay phương pháp cũ dù chúng đã hoàn thành nhiệm vụ.
* **Không gian 3D:** Dòng sông xanh chảy giữa hai bờ đất, chiếc bè tre có mái chèo chuyển động và bậc thang dẫn lên đỉnh đồi có cổng bình an.
* **Vòng lặp tương tác:**
  1. Nhấn giữ nút chèo bè tre vượt sông sang bờ bên kia.
  2. Lên bờ, chiếc bè vẫn dính trên lưng nhân vật. Nếu bấm "Bước tiếp lên đồi", nhân vật chao đảo nặng nề không đi nổi.
  3. Chỉ khi bấm **Đặt chiếc bè xuống bờ**, nhân vật mới nhẹ bẫng thong dong bước lên đỉnh đồi.
* **Thẻ kinh mở khóa (`chiec-be-qua-song`):** *"Này các Tỳ-kheo, Pháp ta thuyết giảng cũng như chiếc bè dùng để vượt qua bờ bên kia, không phải để mang vác mãi trên vai."* (MN 22)

### 02. Hiệu Ứng Cánh Bướm 3D — *Kinh Pháp Cú (Tiểu Bộ — Dhammapada kệ 2)*
* **Route / Scene:** `canh-buom` — `js/scenes/canh-buom-3d.js`
* **Tâm lý đời thường:** Một phản ứng bốc đồng nhỏ buổi sáng có thể phá hỏng bầu không khí cả một ngày.
* **Không gian 3D:** Chú bướm 3D vỗ cánh giữa không gian đổi ánh sáng theo từng quyết định; cuối ngày kết nối thành **Chòm Sao Sợi Chỉ Nhân Duyên 3D** xoay 360°.
* **Vòng lặp tương tác:**
  1. Đi qua 5 tình huống đời thường (Phòng họp, Bữa trưa, Email khách hàng, Kẹt xe, Cuộc gọi từ quê).
  2. Mỗi tình huống chọn giữa phản ứng bốc đồng hoặc tạm dừng quán chiếu.
  3. Cuối ngày quan sát mạng lưới nhân quả 3D phản chiếu chính những lựa chọn vừa rồi.
* **Thẻ kinh mở khóa (`phap-cu-nhan-duyen`):** *"Ý dẫn đầu các pháp, ý làm chủ, ý tạo tác. Nếu với ý thanh tịnh, nói năng hay hành động, an lạc bước theo sau như bóng không rời hình."* (Dhammapada 2)

### 04. Tách Trà 3D — *Kinh Tứ Niệm Xứ (Trung Bộ MN 10)*
* **Route / Scene:** `man-hinh-hon-loan` — `js/scenes/man-hinh-hon-loan-3d.js`
* **Tâm lý đời thường:** Không thể yên tĩnh quá 30 giây vì thông báo điện thoại, FOMO, bình luận khiêu khích kéo tâm đi.
* **Không gian 3D:** Ấm trà gốm 3D nghiêng rót dòng trà vàng vào tách đang bốc khói giữa bàn trà tĩnh lặng.
* **Vòng lặp tương tác:**
  1. Nhấn giữ nút để rót đầy tách trà chánh niệm.
  2. Liên tiếp các popup cạm bẫy Tham – Sân – Tán Loạn – Đố Kỵ – Lo Âu nhảy ra dụ người chơi bấm vào; nếu bấm trúng sẽ thấy ngay lời chỉ điểm về tâm đang khởi lên.
  3. Khi giữ vững sự chú tâm rót đầy 100% tách trà, mọi nhiễu loạn tan biến.
* **Thẻ kinh mở khóa (`tu-niem-xu-tinh-thuc`):** *"Khi tâm có tham, biết rõ tâm có tham; khi tâm có sân, biết rõ tâm có sân; khi tâm tán loạn, biết rõ tâm đang tán loạn."* (MN 10)

### 05. Ngôi Chùa Tí Hon 3D — *Kinh Đại Bát Niết Bàn (Trường Bộ DN 16)*
* **Route / Scene:** `chua-ti-hon` — `js/scenes/chua-ti-hon-3d.js`
* **Tâm lý đời thường:** Nhiều người mới e ngại đạo Phật vì hiểu lầm các biểu tượng trong chùa là mê tín, cầu xin thần linh.
* **Không gian 3D:** Ngôi chùa Việt 3D mái ngói đỏ hai tầng với 7 vật thể tương tác: Tượng Phật, Chữ Vạn, Bắt Ấn, Lư hương, Đại Hồng Chung, Hồ sen, Ngọn đèn trí tuệ.
* **Vòng lặp tương tác:**
  1. Xoay 360° và chạm vào từng vật thể để camera bay cận cảnh.
  2. Lật mở đối chiếu "Hiểu lầm phổ biến" vs "Ý nghĩa thật sự" cho ít nhất 4 biểu tượng.
* **Thẻ kinh mở khóa (`giai-ao-chua-ti-hon`):** *"Hãy tự mình là ngọn đèn cho chính mình, hãy tự mình nương tựa chính mình; lấy Chánh pháp làm ngọn đèn."* (DN 16)

### 06. Bánh Xe Chuyển Pháp Luân & Trung Đạo 3D — *Kinh Chuyển Pháp Luân (Tương Ưng Bộ SN 56.11)*
* **Route / Scene:** `chuyen-phap-luan` — `js/scenes/tieu-thua-3d.js`
* **Tâm lý đời thường:** Người hiện đại dễ rơi vào hai thái cực: hoặc làm việc kiệt sức tự hành hạ mình (căng quá đứt dây), hoặc buông thả lười biếng mất phương hướng (chùng quá không kêu).
* **Không gian 3D:** Một **Cây Đàn Tỳ Bà 3D** có 3 dây rung động trực quan đặt trước một **Bánh Xe Pháp 8 Nan (Pháp Luân)** bằng đồng vàng lơ lửng trên đài đá.
* **Vòng lặp tương tác:**
  1. **Pha 1 (Lên dây Trung Đạo):** Người chơi kéo 3 thanh độ căng dây (*Công việc / Nghỉ ngơi*, *Kỷ luật / Tự do*, *Tập trung / Thư giãn*). Nếu kéo quá thấp dây võng không phát tiếng; kéo quá cao dây rung đỏ chói sắp đứt; khi đưa vào vùng cân bằng (45%–60%), dây phát sáng vàng ấm và ngân tiếng hài hòa.
  2. **Pha 2 (Chuyển Pháp Luân):** Khi cả 3 dây đều hòa điệu, Bánh Xe Pháp 8 nan (Bát Chánh Đạo) bật sáng xoay tròn rực rỡ; người chơi chạm nhẹ để xoay bánh xe và đọc nhanh 8 nan Chánh Kiến → Chánh Định.
* **Thẻ kinh mở khóa (`chuyen-phap-luan`):** *"Này các Tỳ-kheo, có hai cực đoan cần tránh: đắm say dục lạc và ép xác khổ hạnh. Con đường Trung Đạo đưa đến an tịnh, thắng trí và giác ngộ."* (SN 56.11)

### 07. Chiếc Cân Kalama 3D — *Kinh Kalama (Tăng Chi Bộ AN 3.65)*
* **Route / Scene:** `can-kalama` — `js/scenes/tieu-thua-3d.js`
* **Tâm lý đời thường:** Thời đại tin giả, "nghe nói", "số đông tin vậy", "chuyên gia trên mạng bảo thế" khiến ta dễ hoang mang và tin mù quáng.
* **Không gian 3D:** Một **Chiếc Cân Đòn Cổ Điển 3D** bằng đồng thau với 2 đĩa cân nghiêng theo vật lý thật: bên trái là đĩa *Tin Mù Quáng (Khói mờ)*, bên phải là đĩa *Tự Kiểm Chứng (Ánh sáng)*.
* **Vòng lặp tương tác:**
  1. Lần lượt 5 tuyên bố đời thường bay tới (*"10.000 người đã chia sẻ bí kíp làm giàu cấp tốc này"*, *"Lời đồn đồng nghiệp sắp bị sa thải"*, *"Thầy bói phán năm nay không được đi xa"*, *"Một lời khuyên sống tử tế giúp mình thấy nhẹ lòng khi thử làm theo"*, *"Sách cổ viết nhưng đọc thấy gây chia rẽ hận thù"*).
  2. Người chơi chọn đặt lên đĩa **Tin theo số đông/tin đồn** hoặc **Dùng trí tuệ tự kiểm chứng: có lợi ích & giảm khổ không?**.
  3. Đĩa cân 3D nghiêng, phát ánh sáng phản hồi tức thì; hoàn thành 5 tình huống sẽ cân bằng hoàn hảo Chiếc Cân Trí Tuệ.
* **Thẻ kinh mở khóa (`kinh-kalama`):** *"Chớ vội tin vì nghe truyền thuyết, chớ tin vì số đông nói, chớ tin vì ghi trong sách. Hãy tự mình quán xét: điều gì đưa đến an lạc và lợi ích cho mình và người, hãy thực hành."* (AN 3.65)

### 08. Vòng Sóng Từ Bi 3D — *Kinh Từ Bi (Tiểu Bộ — Metta Sutta Sn 1.8)*
* **Route / Scene:** `vong-song-tu-bi` — `js/scenes/tieu-thua-3d.js`
* **Tâm lý đời thường:** Ta thường quá khắt khe với chính mình và dễ nổi gai góc với những người khó chịu quanh mình.
* **Không gian 3D:** Mặt hồ tĩnh lặng với 4 vòng tròn đồng tâm 3D đại diện cho 4 tầng lan tỏa Từ Bi: **1. Chính mình** → **2. Người thương** → **3. Người qua đường** → **4. Người từng làm mình tổn thương**. Trên mỗi vòng có các khối đá gai xám lơ lửng.
* **Vòng lặp tương tác:**
  1. Người chơi lần lượt gửi lời chúc bình an từ vòng trong ra vòng ngoài bằng cách bấm nút "Lan tỏa sóng Từ Bi" hoặc chạm trực tiếp vào các khối gai 3D.
  2. Sóng ánh sáng hồng ấm lan ra từng vòng, hóa giải các khối gai góc thành những đóa hoa sen 3D nở rộ phát sáng.
  3. Khi cả 4 vòng đều nở sen, toàn mặt hồ bừng sáng ấm áp.
* **Thẻ kinh mở khóa (`kinh-tu-bi`):** *"Như người mẹ hiền đem thân mạng che chở đứa con duy nhất, hãy nuôi dưỡng tâm từ bi vô lượng đối với tất cả muôn loài."* (Metta Sutta, Sn 1.8)

---

## PHẦN II — KỊCH BẢN PHẬT GIÁO ĐẠI THỪA (10 TRẢI NGHIỆM)

### 03. Cát Vô Thường 3D — *Kinh Kim Cang (Hệ Bát Nhã)*
* **Route / Scene:** `cat-vo-thuong` — `js/scenes/cat-vo-thuong-3d.js`
* **Tâm lý đời thường:** Bám víu vào thành quả đã qua, sợ mất mát những gì mình dày công xây dựng.
* **Không gian 3D:** Bàn thờ Mạn-đà-la gỗ 3D thắp 4 ngọn nến, hệ thống 14.000 hạt cát GPU đối xứng 6–12 cánh.
* **Vòng lặp tương tác:** Tự tay rắc cát vẽ Mạn-đà-la thật đẹp, không có nút Lưu — chỉ có nút **Thổi Cơn Gió Vô Thường** cuốn toàn bộ tác phẩm bay xoáy lên bầu trời.
* **Thẻ kinh mở khóa (`kim-cang-vo-thuong`):** *"Tất cả pháp hữu vi / Như mộng, huyễn, bào, ảnh / Như sương cũng như điện / Hãy quán chiếu như vậy."* (Kinh Kim Cang)

### 09. Sắc Tức Thị Không 3D — *Bát Nhã Ba La Mật Đa Tâm Kinh (Hệ Bát Nhã)*
* **Route / Scene:** `bat-nha-tam-kinh` — `js/scenes/dai-thua-tri-tue-3d.js`
* **Tâm lý đời thường:** Thấy mọi thứ (tài sản, danh tiếng, nỗi buồn) như những khối cứng nhắc bất biến nên sinh sợ hãi và bám chấp.
* **Không gian 3D:** Một khối đa diện tinh thể rực rỡ (tượng trưng cho *Sắc* / Ngũ Uẩn) gồm 1.800 hạt ánh sáng kết tụ giữa vũ trụ tĩnh lặng, bao quanh bởi 5 vòng quỹ đạo (Sắc – Thọ – Tưởng – Hành – Thức).
* **Vòng lặp tương tác:**
  1. Kéo thanh trượt **Độ sâu Quán Chiếu (0% → 100%)**: từ 0% khối hình đặc cứng; kéo dần lên 50% khối hình rã thành mây hạt tương duyên lơ lửng (thấy rõ bên trong là khoảng không rỗng rang); kéo lên 100% các hạt ánh sáng không biến mất mà tự sắp xếp thành một đóa Hoa Sen ánh sáng lung linh (*Không tức thị Sắc*).
  2. Chạm lần lượt mở khóa hiểu biết về 5 uẩn (Sắc, Thọ, Tưởng, Hành, Thức) để thấy mọi thứ đều do duyên hợp.
* **Thẻ kinh mở khóa (`bat-nha-tam-kinh`):** *"Sắc chẳng khác Không, Không chẳng khác Sắc; Sắc tức là Không, Không tức là Sắc. Thọ, Tưởng, Hành, Thức cũng đều như thế."* (Bát Nhã Tâm Kinh)

### 10. Ngôi Nhà Lửa & Ba Cỗ Xe 3D — *Kinh Diệu Pháp Liên Hoa (Hệ Pháp Hoa)*
* **Route / Scene:** `phap-hoa-nha-lua` — `js/scenes/dai-thua-tri-tue-3d.js`
* **Tâm lý đời thường:** Muốn giúp người thân hoặc đồng nghiệp thoát khỏi rắc rối nhưng cứ quát mắng ép buộc nên họ càng kháng cự.
* **Không gian 3D:** Ngôi nhà gỗ cổ 3D có những đốm lửa & cột khói bốc lên; bên trong có 3 hình nhân nhỏ mải mê chơi; ngoài sân là khoảng đất trống an lành và 3 cỗ xe 3D thu nhỏ (Xe Dê, Xe Hươu, Xe Trâu) có thể hóa thành cỗ **Đại Bạch Ngưu Xa** phát sáng.
* **Vòng lặp tương tác:**
  1. Thử bấm "Quát mắng bắt ra ngay" → các em nhỏ không nghe vì mải chơi.
  2. Chọn đúng phương tiện thiện xảo phù hợp với từng người: gọi bằng **Xe Dê** (cơ bản), **Xe Hươu** (tự giác), **Xe Trâu** (rộng lớn) để từng hình nhân vui vẻ bước ra khỏi nhà lửa đến bãi đất an toàn.
  3. Khi cả 3 đã ra ngoài an toàn, 3 cỗ xe hợp nhất thành một **Cỗ Xe Trâu Trắng (Nhất Thừa)** rực sáng — ngộ ra mọi pháp môn khác nhau đều chung một đích bình an.
* **Thẻ kinh mở khóa (`phap-hoa-nha-lua`):** *"Trong cõi ba giới không có bình yên, ví như ngôi nhà đang cháy. Như Lai dùng các phương tiện thiện xảo để dẫn dắt tất cả ra khỏi khổ đau, quy về một cỗ xe giác ngộ bình đẳng."* (Kinh Pháp Hoa, Phẩm Thí Dụ)

### 11. Lưới Ngọc Đế Thích 3D — *Kinh Hoa Nghiêm (Hệ Hoa Nghiêm)*
* **Route / Scene:** `luoi-ngoc-hoa-nghiem` — `js/scenes/dai-thua-tri-tue-3d.js`
* **Tâm lý đời thường:** Cảm giác cô lập, nghĩ rằng "việc mình làm chẳng liên quan tới ai" hoặc "mình quá nhỏ bé không thay đổi được gì".
* **Không gian 3D:** Mạng lưới 3D gồm 20 viên ngọc pha lê lơ lửng trong không gian nối nhau bằng các sợi tơ ánh sáng (Indra's Net).
* **Vòng lặp tương tác:**
  1. Chọn một màu năng lượng (Từ bi – Hồng sen, Trí tuệ – Vàng kim, Bình an – Xanh ngọc, Hy vọng – Lam lưu ly) rồi chạm vào BẤT KỲ viên ngọc nào trên lưới 3D.
  2. Một xung sáng chạy dọc các sợi tơ liên kết, lần lượt đổi sắc và phản chiếu ánh sáng ấy vào tất cả 19 viên ngọc còn lại!
  3. Sau 3 lần lan tỏa tương duyên, toàn bộ mạng lưới rung ngân đồng điệu.
* **Thẻ kinh mở khóa (`hoa-nghiem-luoi-ngoc`):** *"Một tức là tất cả, tất cả tức là một. Như lưới ngọc trên cung trời Đế Thích, mỗi viên ngọc đều phản chiếu ánh sáng của muôn ngàn viên ngọc khác."* (Kinh Hoa Nghiêm)

### 12. Căn Phòng Bất Nhị 3D — *Kinh Duy Ma Cật (Hệ Duy Ma Cật)*
* **Route / Scene:** `duy-ma-cat-bat-nhi` — `js/scenes/dai-thua-tri-tue-3d.js`
* **Tâm lý đời thường:** Tâm trí luôn bị xé đôi bởi nhãn dán trắng/đen: khen thì vui vút, chê thì sụp đổ; thấy đời thường là xấu, chỗ vắng mới là tốt.
* **Không gian 3D:** 4 cặp khối biểu tượng đối lập lơ lửng hai bên đối đầu nhau (Khen ↔ Chê, Thành ↔ Bại, Tĩnh ↔ Động, Đời ↔ Đạo) xung quanh một vòng tròn Nhất Thể ở giữa.
* **Vòng lặp tương tác:**
  1. Chạm vào từng cặp đối lập để kéo hai cực lại gần nhau — chúng hợp nhất thành một khối hình tròn cân bằng tỏa sáng dịu nhẹ, hiện ra góc nhìn Bất Nhị (không kẹt hai bên).
  2. Khi cả 4 cặp đều hòa hợp, khung cảnh mở ra khoảng không im lặng sâu thẳm (**Sự im lặng như sấm rền của ngài Duy Ma Cật**).
* **Thẻ kinh mở khóa (`duy-ma-cat-bat-nhi`):** *"Vượt qua mọi phân biệt hai bên — có và không, phàm và thánh, động và tĩnh — bước vào cửa Bất Nhị ngay giữa cuộc đời này."* (Kinh Duy Ma Cật)

### 13. Ao Sen Thất Bảo 3D — *Kinh A Di Đà (Hệ Tịnh Độ)*
* **Route / Scene:** `ao-sen-tinh-do` — `js/scenes/dai-thua-hanh-nguyen-3d.js`
* **Tâm lý đời thường:** Đầu óc rối bời hàng trăm suy nghĩ đan xen vào cuối ngày, khó tìm được điểm tựa để lắng tâm.
* **Không gian 3D:** Mặt hồ đêm 3D phủ lớp sương mù xám mờ; giữa hồ có một quả cầu ánh sáng nhịp thở.
* **Vòng lặp tương tác:**
  1. Người chơi bấm giữ hoặc chạm nhịp đều đặn (7 nhịp nhất tâm) theo vòng sáng thu phóng dịu dàng.
  2. Mỗi nhịp đều đặn vang tiếng chuông trong trẻo, đánh tan một lớp sương mù và làm một đóa hoa sen ánh sáng 3D (7 sắc bảy báu) nở rộ vươn lên từ mặt hồ.
  3. Khi đủ 7 đóa sen nở trọn, bầu trời đêm chuyển sang ánh vàng bình minh an lạc.
* **Thẻ kinh mở khóa (`tinh-do-ao-sen`):** *"Nhất tâm bất loạn, giữ tâm thanh tịnh ngay trong từng niệm hiện tại — vì tâm tịnh thì quốc độ tịnh."* (Kinh A Di Đà & Tinh yếu Tịnh Độ)

### 14. Vườn Hạt Giống A-Lại-Da 3D — *Kinh Giải Thâm Mật (Hệ Duy Thức)*
* **Route / Scene:** `duy-thuc-hat-giong` — `js/scenes/dai-thua-hanh-nguyen-3d.js`
* **Tâm lý đời thường:** Tự hỏi "tại sao mình hay lo âu/cáu gắt thế?" mà không nhận ra mình đang ngày ngày "tưới nước" cho những nội dung tiêu cực.
* **Không gian 3D:** Khối mặt cắt 2 tầng 3D trong suốt: **Tầng dưới (A-lại-da thức)** chứa 6 hạt giống (Chủng tử) đang ngủ yên: *Biết ơn, Bao dung, Tò mò học hỏi* và *So sánh, Oán giận, Lo âu*; **Tầng trên (Ý thức)** là khu vườn mặt đất.
* **Vòng lặp tương tác:**
  1. Người chơi chọn tưới nước (huân tập) cho các hạt giống bên dưới.
  2. Tưới hạt tiêu cực → bụi gai tối màu mọc lên ở tầng trên; tưới hạt tích cực → hoa sen, cây xanh và bướm ánh sáng nở rộ phủ đầy khu vườn.
  3. Sau 5 lần tưới (trong đó có ít nhất 3 hạt thiện), khu vườn chuyển hóa rực rỡ.
* **Thẻ kinh mở khóa (`duy-thuc-hat-giong`):** *"Mọi hạt giống thiện hay bất thiện đều nằm sẵn trong kho tàng tâm thức (A-lại-da). Ta tưới tẩm hạt giống nào mỗi ngày, khu vườn cuộc đời sẽ nở hoa trái ấy."* (Kinh Giải Thâm Mật / Duy Thức Học)

### 15. Chiếc Gương Không Bụi 3D — *Pháp Bảo Đàn Kinh (Hệ Thiền Tông)*
* **Route / Scene:** `thien-tong-guong-sang` — `js/scenes/dai-thua-hanh-nguyen-3d.js`
* **Tâm lý đời thường:** Cố gồng mình "diệt hết suy nghĩ" hay "phải hoàn hảo" khiến càng tu tập lại càng căng thẳng.
* **Không gian 3D:** Chiếc gương đồng cổ 3D đặt trên giá gỗ giữa vườn thiền đêm, trên mặt gương có nhiều vệt bụi xám lơ lửng.
* **Vòng lặp tương tác:**
  1. **Bước 1 (Tiệm tu — Kệ Thần Tú):** Người chơi bấm "Lau bụi trên gương" vài lần — mặt gương sáng lên một chút nhưng bụi mới lại tiếp tục bay tới bám vào.
  2. **Bước 2 (Đốn ngộ — Kệ Lục Tổ Huệ Năng):** Nút **"Nhìn thấu bản tâm — Xưa nay không một vật"** mở ra; khi bấm vào, chiếc gương đồng tan thành ngàn đốm sáng, để lộ bầu trời trăng tròn trong vắt không hề bị bụi chạm tới!
* **Thẻ kinh mở khóa (`thien-tong-guong-sang`):** *"Bồ-đề vốn không cây, gương sáng cũng chẳng đài; xưa nay không một vật, chỗ nào dính bụi trần?"* (Pháp Bảo Đàn Kinh — Lục Tổ Huệ Năng)

### 16. Ngọn Đèn Trong Hầm Tối 3D — *Kinh Địa Tạng (Hệ Niết Bàn & Địa Tạng)*
* **Route / Scene:** `dia-tang-dai-nguyen` — `js/scenes/dai-thua-hanh-nguyen-3d.js`
* **Tâm lý đời thường:** Khi mệt mỏi hay thất vọng, ta thường thu mình lại, quên rằng chỉ một hành động nâng đỡ nhỏ cho người khác cũng sưởi ấm chính mình.
* **Không gian 3D:** Hành lang hang đá tối sâu 3D với 5 ngọn đèn lồng đã tắt tượng trưng cho những người đang lạc lối; người chơi giữ viên **Minh Châu** phát sáng vàng ấm.
* **Vòng lặp tương tác:**
  1. Bấm chạm vào từng ngọn đèn lồng tắt trong hang tối (hoặc bấm nút "Thắp sáng cho người đi lạc").
  2. Mỗi khi 1 ngọn đèn được mồi sáng, ánh sáng trong hang không bị chia nhỏ mà tăng gấp đôi, soi rõ dần cả con đường lát đá hoa sen dưới chân người chơi!
  3. Khi cả 5 ngọn đèn đều rực sáng, hang tối biến thành đại điện ấm áp.
* **Thẻ kinh mở khóa (`dia-tang-dai-nguyen`):** *"Khi ta cầm đèn soi đường cho người khác bước qua bóng tối, con đường dưới chân chính ta cũng trở nên sáng tỏ."* (Tinh thần Đại Nguyện — Kinh Địa Tạng Bồ Tát Bổn Nguyện)

### 17. Lưu Ly Quang Chữa Lành 3D — *Kinh Dược Sư Lưu Ly Quang (Hệ Mật Tông & Chữa Lành)*
* **Route / Scene:** `duoc-su-luu-ly` — `js/scenes/dai-thua-hanh-nguyen-3d.js`
* **Tâm lý đời thường:** Thân thì mệt, miệng thì thở dài than phiền, đầu óc thì lo nghĩ — ba phần Thân–Khẩu–Ý rời rạc khiến năng lượng cạn kiệt.
* **Không gian 3D:** Khối tinh thể **Lưu Ly xanh biếc 3D** tách thành 3 mảnh quay lệch nhịp quanh một lõi ánh sáng ấm.
* **Vòng lặp tương tác:**
  1. Đồng bộ lần lượt 3 trụ **Tam Mật**:
     * **Thân Mật:** Bấm giữ 1 nhịp thở thả lỏng vai → Mảnh 1 xoay êm về tâm.
     * **Khẩu Mật:** Thỉnh tiếng chuông cộng hưởng trong trẻo → Mảnh 2 hòa nhịp ánh sáng.
     * **Ý Mật:** Chọn một lời nguyện chữa lành (*"Nguyện thân tâm an ổn"*, *"Nguyện bớt lo âu"*) → Mảnh 3 ghép khít vào lõi.
  2. Khi cả 3 mảnh ghép trọn thành khối Lưu Ly nguyên vẹn, ánh sáng xanh biếc tỏa vòng hào quang chữa lành khắp không gian 3D.
* **Thẻ kinh mở khóa (`duoc-su-luu-ly`):** *"Khi Thân thả lỏng, Khẩu dịu dàng và Ý sáng trong cùng hòa làm một, ánh sáng Lưu Ly chữa lành lập tức chiếu soi từ bên trong."* (Kinh Dược Sư Lưu Ly Quang Như Lai)

---

## PHẦN III — 15 TRẢI NGHIỆM TIỂU THỪA MỞ RỘNG (#18 – #32)

### 18. Lưới Trí Tuệ Phạm Võng — *Kinh Phạm Võng (DN 1 — Trường Bộ)*
* **Route / File:** `pham-vong-luoi-tri-tue` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Đứng vững giữa sóng khen – chê, bóc tách các tà kiến cực đoan (Thường kiến, Đoạn kiến, Ngẫu nhiên luận...) bằng Tấm Lưới Trí Tuệ Duyên Khởi.
* **Thẻ kinh mở khóa:** `kinh-pham-vong-dn1`

### 19. Bậc Thang Sa-môn Quả — *Kinh Sa-môn Quả (DN 2 — Trường Bộ)*
* **Route / File:** `sa-mon-qua-trang-ram` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Đêm trăng rằm bên bậc thang đá dẫn lên tháp sáng; lần lượt tháo gỡ **Năm Triền Cái** (Tham dục, Sân hận, Hôn trầm, Trạo cử, Hoài nghi) để cảm nhận quả báo bình an ngay hiện tại.
* **Thẻ kinh mở khóa:** `kinh-sa-mon-qua-dn2`

### 20. Nhịp Thở 16 Phép — *Kinh Quán Niệm Hơi Thở (MN 118 — Trung Bộ)*
* **Route / File:** `quan-niem-hoi-tho` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Quả cầu nhịp thở 3D co giãn êm ái qua 4 vòng tròn **Thân – Thọ – Tâm – Pháp** (tương ứng 4 nhóm trong 16 phép thở), chuyển hóa nhịp thở gấp gáp thành dòng khí trong lành.
* **Thẻ kinh mở khóa:** `kinh-quan-niem-hoi-tho-mn118`

### 21. 12 Mắt Xích Duyên Khởi — *Kinh Duyên Khởi (SN 12.2 — Tương Ưng Bộ)*
* **Route / File:** `duyen-khoi-12-mat-xich` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Vòng xích 12 mắt xích 3D xoay theo chiều Lưu chuyển (khổ sinh); người chơi quan sát từng duyên và đặt điểm dừng chánh niệm đúng tại khớp **Thọ → Ái** để chuyển sang chiều Hoàn diệt.
* **Thẻ kinh mở khóa:** `kinh-duyen-khoi-sn12`

### 22. La Bàn Sáu Phương — *Kinh Giáo Thọ Thi-ca-la-việt (DN 31 — Trường Bộ)*
* **Route / File:** `le-sau-phuong` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** La bàn 6 hướng 3D (Đông: Cha mẹ, Nam: Thầy, Tây: Vợ chồng, Bắc: Bạn bè, Dưới: Nhân viên, Trên: Thiện trí) kết hợp chọn cách ứng xử công bằng & cân đối tài chính 1-2-1.
* **Thẻ kinh mở khóa:** `giao-tho-thi-ca-la-viet`

### 23. Quán Ngũ Uẩn Vô Ngã — *Kinh Vô Ngã Tướng (SN 22.59 — Tương Ưng Bộ)*
* **Route / File:** `vo-nga-tuong` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** 5 lớp vỏ tinh thể lồng nhau (Sắc – Thọ – Tưởng – Hành – Thức); người chơi áp dụng công thức 3 bước phá chấp (*Không phải của tôi • Không phải là tôi • Không phải tự ngã của tôi*) làm tan từng lớp vỏ cứng.
* **Thẻ kinh mở khóa:** `kinh-vo-nga-tuong`

### 24. Tháp 38 Điềm Lành — *Kinh Hạnh Phúc / Maṅgala Sutta (Khp 5 — Tiểu Bộ)*
* **Route / File:** `kinh-hanh-phuc-38` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Xếp từng tầng tháp đá 3D từ nền móng môi trường lành, nghề nghiệp chân chính, hiếu dưỡng đến đỉnh tâm bất động trước gió Bát Phong.
* **Thẻ kinh mở khóa:** `kinh-hanh-phuc-mangala`

### 25. Ngọn Đèn Hiện Tại — *Kinh Nhất Dạ Hiền Giả (MN 131 — Trung Bộ)*
* **Route / File:** `nhat-da-hien-gia` — `js/scenes/tieu-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Hành lang thời gian 3D có những làn sương kéo về Quá khứ (tiếc nuối) và Tương lai (lo âu); giữ ngọn đèn tỉnh thức chiếu sáng trọn vẹn tại điểm Hiện Tại.
* **Thẻ kinh mở khóa:** `kinh-nhat-da-hien-gia`

### 26. Cây Nhân Quả Nghiệp Báo — *Kinh Tiểu Nghiệp Phân Biệt (MN 135 — Trung Bộ)*
* **Route / File:** `tieu-nghiep-phan-biet` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Cây nhân quả 3D tương tác: gieo từng nhân thiện (không sát hại, không sân hận, bố thí, ham học hỏi...) để chuyển hóa tán cây từ khô héo sang đơm hoa kết trái.
* **Thẻ kinh mở khóa:** `kinh-tieu-nghiep-phan-biet`

### 27. Hai Bó Lau Tương Y — *Kinh Đại Duyên (DN 15 — Trường Bộ)*
* **Route / File:** `dai-duyen-danh-sac` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Hai bó lau 3D (Danh Sắc & Thức) nghiêng tựa vào nhau; thử rút một bó thấy cả hai đổ sụp, đặt cân bằng để hiểu sự tương y thâm sâu và gỡ chuỗi xung đột xã hội.
* **Thẻ kinh mở khóa:** `kinh-dai-duyen-dn15`

### 28. Bảy Chiếc Khiên Lậu Hoặc — *Kinh Tất Cả Các Lậu Hoặc (MN 2 — Trung Bộ)*
* **Route / File:** `bay-phep-lau-hoac` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** 7 chiếc khiên ánh sáng (Tri kiến, Phòng hộ, Thọ dụng, Kham nhẫn, Tránh né, Trừ diệt, Tu tập) xoay quanh tâm; chọn đúng phương pháp cho từng tình huống phiền não đời thường.
* **Thẻ kinh mở khóa:** `kinh-tat-ca-cac-lau-hoac`

### 29. Nhổ Mũi Tên Độc Trước — *Tiểu Kinh Māluṅkya (MN 63 — Trung Bộ)*
* **Route / File:** `mui-ten-doc-malunkya` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Dừng các vòng tranh luận siêu hình bất định đang xoay mù mịt để ưu tiên nhổ mũi tên độc khổ đau và chữa lành vết thương ngay hiện tại.
* **Thẻ kinh mở khóa:** `tieu-kinh-malunkya`

### 30. Dập Lửa Sáu Căn — *Kinh Lửa Cháy (SN 35.28 — Tương Ưng Bộ)*
* **Route / File:** `kinh-lua-chay` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** 6 đài lửa (Mắt – Tai – Mũi – Lưỡi – Thân – Ý) đang cháy rực bởi củi Tham–Sân–Si; ngừng tiếp củi phản ứng để chuyển từng ngọn lửa thành ánh sáng mát lành.
* **Thẻ kinh mở khóa:** `kinh-lua-chay-sn35`

### 31. Trụ Cột Đá Tam Bảo — *Kinh Châu Báu / Ratana Sutta (Sn 2.1 — Tiểu Bộ)*
* **Route / File:** `kinh-chau-bau-ratana` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Trụ cột đá cắm sâu vào lòng đất đứng vững giữa gió bốn phương; kích hoạt 3 viên châu báu Phật – Pháp – Tăng lan tỏa bình an khắp thành Tỳ-xá-ly.
* **Thẻ kinh mở khóa:** `kinh-chau-bau-ratana`

### 32. Đóng 12 Cửa Suy Đồi — *Kinh Bại Vong / Parābhava Sutta (Sn 1.6 — Tiểu Bộ)*
* **Route / File:** `kinh-bai-vong-12` — `js/scenes/tieu-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Khung tròn 12 cánh cửa 3D đang rò rỉ năng lượng (lười biếng, nóng giận, kiêu mạn, nghiện ngập...); nhận diện và khép kín từng cánh cửa suy đồi để bảo toàn phước đức.
* **Thẻ kinh mở khóa:** `kinh-bai-vong-parabhava`

---

## PHẦN IV — 20 TRẢI NGHIỆM ĐẠI THỪA MỞ RỘNG (#33 – #52)

### 33. Lắng Nghe Phổ Môn — *Kinh Phổ Môn (Phẩm 25 Pháp Hoa)*
* **Route / File:** `pho-mon-quan-am` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Đứng giữa sóng âm kêu cứu từ nhiều phía; thực hành lắng nghe sâu không phán xét để hóa giải 3 độc và ban tặng vòng sáng Vô Úy.
* **Thẻ kinh mở khóa:** `kinh-pho-mon-quan-am`

### 34. 48 Đại Nguyện Pháp Tạng — *Kinh Đại Thừa Vô Lượng Thọ (Hệ Tịnh Độ)*
* **Route / File:** `vo-luong-tho-48` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Thắp sáng các chòm sao đại nguyện trên vòm trời 3D, đồng thời chuyển hóa Ngũ Ác thành Ngũ Thiện để trang nghiêm cõi tâm thanh tịnh.
* **Thẻ kinh mở khóa:** `kinh-vo-luong-tho`

### 35. Biển Tàng Thức Lăng Già — *Kinh Lăng Già (Hệ Duy Thức)*
* **Route / File:** `lang-gia-ngon-tay-trang` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Mặt biển Tàng Thức nổi sóng chuyển thức trước gió cảnh trần; điều hòa tâm để mặt biển lặng gương, buông "ngón tay ngôn từ" để thấy trọn "vầng trăng" tự giác.
* **Thẻ kinh mở khóa:** `kinh-lang-gia-tam-an`

### 36. Thất Xứ Trưng Tâm — *Kinh Thủ Lăng Nghiêm (Hệ Bát Nhã)*
* **Route / File:** `thu-lang-nghiem-7-noi` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Lần lượt kiểm nghiệm 7 giả thuyết vị trí của tâm (trong thân, ngoài thân, sau mắt...) rồi quay về lắng nghe tiếng chuông Nhĩ Căn Viên Thông.
* **Thẻ kinh mở khóa:** `kinh-thu-lang-nghiem`

### 37. Gỡ Tứ Bệnh Thiền — *Kinh Đại Phương Quảng Viên Giác (Hệ Thiền Tông)*
* **Route / File:** `vien-giac-tu-benh` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** 4 vòng khóa tâm **Tác – Nhậm – Chỉ – Diệt** vây quanh mặt trăng Viên Giác; tháo từng bệnh chấp công phu để trực nhận *"Tri huyễn tức ly"*.
* **Thẻ kinh mở khóa:** `kinh-vien-giac`

### 38. Đóa Hồng Đại Hiếu — *Kinh Vu Lan Báo Hiếu (Hệ Niết Bàn & Địa Tạng)*
* **Route / File:** `vu-lan-bao-hieu` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Từng hành động tri ân và phụng dưỡng cha mẹ đúng Chánh pháp nuôi nở đóa hồng 3D rực sáng giữa vườn Vu Lan.
* **Thẻ kinh mở khóa:** `kinh-vu-lan-bao-hieu`

### 39. Ngọn Đuốc Di Giáo — *Kinh Di Giáo & Phật Tổ Tam Kinh (Hệ Niết Bàn & Địa Tạng)*
* **Route / File:** `di-giao-tam-kinh` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Dưới rừng Sa-la đêm tĩnh lặng, thắp ngọn đuốc *Lấy Giới làm Thầy*, gom tia sáng tản mác (*Chế tâm nhất xứ*) và mở 8 Pháp Đại Nhân.
* **Thẻ kinh mở khóa:** `kinh-di-giao-tam-kinh`

### 40. Quán Mặt Trời Lặn — *Kinh Quán Vô Lượng Thọ (Hệ Tịnh Độ)*
* **Route / File:** `quan-vo-luong-tho-16` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Bồi đắp Tịnh Nghiệp Tam Phước rồi quán vầng mặt trời lặn đỏ ấm trên mặt nước lưu ly trong veo, từng bước mở 16 phép quán.
* **Thẻ kinh mở khóa:** `kinh-quan-vo-luong-tho`

### 41. Viên Ngọc Phật Tánh — *Kinh Đại Bát Niết Bàn Đại Thừa (Hệ Niết Bàn & Địa Tạng)*
* **Route / File:** `niet-ban-phat-tanh` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Lau sạch lớp vỏ bụi vô minh bao bọc viên minh châu ẩn sâu bên trong, làm bừng sáng **Tứ Đức (Thường – Lạc – Ngã – Tịnh)**.
* **Thẻ kinh mở khóa:** `kinh-niet-ban-dai-thua`

### 42. Tiếng Hống Như Lai Tạng — *Kinh Thắng Man (Hệ Duy Thức)*
* **Route / File:** `thang-man-su-tu-hong` — `js/scenes/dai-thua-mo-rong-1-3d.js`
* **Cơ chế 3D:** Xua tan các đám mây "phiền não khách trần" đang che phủ quả cầu Tự Tánh Thanh Tịnh Tâm bằng Thập Đại Thọ của Hoàng hậu Thắng Man.
* **Thẻ kinh mở khóa:** `kinh-thang-man`

### 43. Tam Tụ Tịnh Giới — *Kinh Phạm Võng Bồ Tát Giới (Hệ Pháp Hoa)*
* **Route / File:** `pham-vong-bo-tat-gioi` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Ba vòng ánh sáng đồng tâm 3D (**Nhiếp luật nghi giới** — dứt ác, **Nhiếp thiện pháp giới** — làm lành, **Nhiêu ích hữu tình giới** — độ sinh) hợp nhất thành chuỗi tràng Bồ-tát.
* **Thẻ kinh mở khóa:** `kinh-pham-vong-bo-tat`

### 44. Tiếng Trống Vàng Sám Hối — *Kinh Kim Quang Minh (Hệ Mật Tông & Dược Sư)*
* **Route / File:** `kim-quang-minh-trong-vang` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Chiếc Trống Vàng 3D lơ lửng giữa mây sáng; mỗi nhịp gõ sám hối chân thành phát sóng vàng làm tan bóng tối mặc cảm và nuôi lớn tâm xả thân từ bi.
* **Thẻ kinh mở khóa:** `kinh-kim-quang-minh`

### 45. Hội Long Hoa & Đâu Suất — *Kinh Di Lặc (Hệ Tịnh Độ)*
* **Route / File:** `di-lac-long-hoa` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Vun bồi 6 pháp hành lành để cây Long Hoa 3D vươn cành nở rộ, biến không gian thành Nhân Gian Tịnh Độ hoan hỷ.
* **Thẻ kinh mở khóa:** `kinh-di-lac-tam-kinh`

### 46. Thập Đại Nguyện Vương — *Kinh Phổ Hiền Hạnh Nguyện (Phẩm 40 Hoa Nghiêm)*
* **Route / File:** `pho-hien-thap-nguyen` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Vòng 10 trụ hoa sen ánh sáng tượng trưng cho 10 Đại Nguyện Vương (Lễ kính, Xưng tán, Cúng dường, Sám hối, Tùy hỷ...); thắp nối liên hoàn thành vòng tròn vô tận.
* **Thẻ kinh mở khóa:** `kinh-pho-hien-hanh-nguyen`

### 47. Thiên Thủ Đại Bi Tâm — *Kinh Đại Bi Tâm Đà La Ni (Hệ Pháp Hoa)*
* **Route / File:** `dai-bi-thien-thu` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Khai mở 10 Tâm Tướng Đại Bi (Bình đẳng, Vô vi, Khiêm hạ, Không quán...) khiến vòng hào quang nghìn cánh tay ánh sáng bung nở rực rỡ.
* **Thẻ kinh mở khóa:** `kinh-dai-bi-tam-da-la-ni`

### 48. Nước Tam Muội Thủy Sám — *Kinh Từ Bi Thủy Sám Pháp (Hệ Niết Bàn & Địa Tạng)*
* **Route / File:** `thuy-sam-cam-lo` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Dòng suối nước Tam Muội trong mát 3D gột rửa tâm kiêu mạn và Tam Chướng (Phiền não, Nghiệp, Báo) qua 7 Tâm Sám Hối.
* **Thẻ kinh mở khóa:** `kinh-tu-bi-thuy-sam`

### 49. Rạp Ngụ Ngôn Bách Dụ — *Kinh Bách Dụ (Hệ Niết Bàn & Địa Tạng)*
* **Route / File:** `bach-du-ngu-ngon` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Sân khấu 3D tái hiện các truyện ngụ ngôn kinh điển (*Người ngu ăn muối, Xây lầu tầng ba, Uống sữa bò cất giữ...*); người chơi giải mã thói si mê đằng sau tiếng cười.
* **Thẻ kinh mở khóa:** `kinh-bach-du`

### 50. Thành Lũy Đức Nhân — *Kinh Nhân Vương Hộ Quốc (Hệ Mật Tông & Dược Sư)*
* **Route / File:** `nhan-vuong-ho-quoc` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Xây dựng thành lũy an bình 3D bằng 5 bậc Nhẫn và Trí Tuệ Bát Nhã thay vì vũ lực, thấy rõ dòng chảy vô thường của 90 sát-na trong một niệm.
* **Thẻ kinh mở khóa:** `kinh-nhan-vuong-ho-quoc`

### 51. Kho Báu Đại Bảo Tích — *Kinh Đại Bảo Tích (Hệ Hoa Nghiêm)*
* **Route / File:** `dai-bao-tich-49` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Bảo điện 3D quy tụ các viên bảo châu tinh yếu từ 49 pháp hội: Trung Đạo Thực Tướng (Phổ Minh), Tâm Vô Sân (Bất Động) và Hạnh Cư Sĩ (Úc-già).
* **Thẻ kinh mở khóa:** `kinh-dai-bao-tich`

### 52. Một Pháp Vô Lượng Nghĩa — *Kinh Đại Thừa Vô Lượng Nghĩa (Hệ Pháp Hoa)*
* **Route / File:** `vo-luong-nghia-mot-phap` — `js/scenes/dai-thua-mo-rong-2-3d.js`
* **Cơ chế 3D:** Từ một điểm sáng trung tâm duy nhất (*Một Pháp Vô Tướng*), tỏa ra chùm tia biến hóa thành 10 công đức bất tư nghì giúp đời tùy duyên.
* **Thẻ kinh mở khóa:** `kinh-vo-luong-nghia`
