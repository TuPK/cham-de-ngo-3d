# Chạm Để Ngộ 3D

**Chạm Để Ngộ 3D** là ứng dụng web & game 3D tương tác giúp người mới lẫn người học lâu năm tiếp cận giáo lý Phật giáo theo triết lý **“Trải Nghiệm 3D Trước — Giáo Lý Sau”**. Được xây dựng bằng **Vanilla JavaScript, Three.js (WebGL), Web Audio API** và **PWA**, dự án không cần bước build hay cài đặt `npm`, có thể chạy trực tiếp trên trình duyệt hoặc triển khai nhanh bằng Docker + Nginx.

Ứng dụng bao quát **52 không gian 3D (54 trải nghiệm tương tác)** cùng **54 Thẻ Kinh chuẩn nguồn** trải dài từ Phật giáo Nguyên Thủy / Tiểu Thừa (5 Bộ Nikāya / 4 Bộ A-hàm) đến Phật giáo Đại Thừa (9 Hệ Kinh Mahāyāna), đi kèm **Thư viện Giảng Giải Kinh & Tủ Sách Toàn Văn**, **Vũ Trụ Quan Phật Giáo 3D**, **Bánh Xe Nhân Quả • Luân Hồi** và chuyên trang **Tỉnh Thức Mỗi Ngày**.

## Tính năng nổi bật

- **52 Không Gian 3D / 54 Trải Nghiệm Tương Tác (6 Chặng Lộ Trình)**
  - **Chặng 1 — Khai Tâm, Đạo Đức & Hạnh Phúc Đời Thường (10 module):** Hiệu Ứng Cánh Bướm, Chiếc Cân Kalama, Nhổ Mũi Tên Độc Trước, Tháp 38 Điềm Lành, Đóng 12 Cửa Suy Đồi, La Bàn Sáu Phương, Vòng Sóng Từ Bi, Trụ Cột Đá Tam Bảo, Rạp Ngụ Ngôn Bách Dụ, Ngọn Đuốc Di Giáo.
  - **Chặng 2 — Nhân Quả, Tứ Diệu Đế & Thực Hành Chánh Niệm (8 module):** Cây Nhân Quả Nghiệp Báo, Chơi Để Ngộ (Hạt Muối • Mũi Tên Thứ Hai • Chiếc Bè Qua Sông), Bánh Xe Chuyển Pháp Luân, Ngọn Đèn Hiện Tại, Nhịp Thở 16 Phép, Tách Trà Chánh Niệm, Bảy Chiếc Khiên Lậu Hoặc, Bậc Thang Sa-môn Quả.
  - **Chặng 3 — Tuệ Quán Vô Ngã, Duyên Khởi & Phá Kiến Chấp (6 module):** Quán Ngũ Uẩn Vô Ngã, Dập Lửa Sáu Căn, 12 Mắt Xích Duyên Khởi, Hai Bó Lau Tương Y, Lưới Trí Tuệ Phạm Võng, Ngôi Chùa Tí Hon.
  - **Chặng 4 — Hiếu Đạo, Sám Hối, Đại Bi & Bồ-Tát Hạnh (9 module):** Đóa Hồng Đại Hiếu, Đèn Trong Hầm Tối, Nước Tam Muội Thủy Sám, Lắng Nghe Phổ Môn, Thiên Thủ Đại Bi Tâm, Lưu Ly Chữa Lành, Tam Tụ Tịnh Giới, Tiếng Trống Vàng Sám Hối, Thập Đại Nguyện Vương.
  - **Chặng 5 — Tín Nguyện Tịnh Độ & Nương Tựa Tâm Linh (4 module):** Ao Sen Thất Bảo, 48 Đại Nguyện Pháp Tạng, Quán Mặt Trời Lặn, Hội Long Hoa & Đâu Suất.
  - **Chặng 6 — Bát Nhã, Duy Thức, Nhất Thừa & Thiền Trực Chỉ (15 module):** Sắc Tức Thị Không, Cát Vô Thường (14.000 hạt cát Mạn-đà-la), Thành Lũy Đức Nhân, Căn Phòng Bất Nhị, Hạt Giống A-Lại-Da, Tiếng Hống Như Lai Tạng, Kho Báu Đại Bảo Tích, Một Pháp Vô Lượng Nghĩa, Ngôi Nhà Lửa, Lưới Ngọc Đế Thích, Biển Tàng Thức Lăng Già, Thất Xứ Trưng Tâm, Gỡ Tứ Bệnh Thiền, Gương Không Bụi, Viên Ngọc Phật Tánh.
- **Vũ Trụ Kinh Điển & Thế Giới Quan Phật Giáo 3D:** Mô phỏng Núi Tu Di, Thất Kim Sơn, Tứ Đại Bộ Châu, Tam Giới (Dục – Sắc – Vô Sắc), Cõi Cực Lạc và Cõi Tịnh Lưu Ly kèm 15 bản audio thuyết minh (`audio/narration/`).
- **Bánh Xe Nhân Quả • Luân Hồi 3D:** Không gian trực quan hóa vòng luân hồi và quy luật nhân quả.
- **Thư Viện Giảng Giải Kinh & Tủ Sách Toàn Văn:**
  - Giảng giải chuyên sâu 10 chương / 7 phần cho từng bộ kinh cốt lõi và khu vực riêng dành cho **Luận Thư Tham Khảo**.
  - Tích hợp **62 gói sách kinh/luận toàn văn** (`js/books/`) nạp theo nhu cầu (lazy-load), hỗ trợ tìm kiếm không dấu, chỉnh cỡ chữ, ghi nhớ vị trí đọc và bảng kiểm thực hành cá nhân.
- **Tàng Kinh Nhỏ, Thở 3 Nhịp & Nhật Ký Quán Chiếu:** Mở khóa 54 Thẻ Kinh chuẩn nguồn, công cụ dừng lại thở 3 nhịp kèm tiếng chuông trầm (Web Audio API), nhạc thiền nền và giao diện **Ban ngày / Thiền tối**.
- **Tỉnh Thức Mỗi Ngày (`tinh-thuc.html`) & Phòng Biên Tập Riêng (`admin-tinh-thuc.html`):**
  - Chuyên trang đọc chậm và nghe audio theo nhịp Hàng ngày / Hàng tuần / Hàng tháng, theo dõi chuỗi ngày tỉnh thức, đánh dấu bài yêu thích và ghi dòng quán chiếu riêng trên máy.
  - Trang quản trị có khóa mã PIN để soạn bài, tải lên/dán đường dẫn/ghi âm audio trực tiếp vào `IndexedDB`, sao lưu/nhập JSON và xuất tệp `js/tinh-thuc-data.js` khi xuất bản.

## Công nghệ sử dụng

- **Giao diện & Logic:** HTML5, CSS3 (Glassmorphic Calm UI, Light/Dark theme), Vanilla JavaScript (không cần bundler/build).
- **Đồ họa 3D:** Three.js (`r146` / `r128`, tự động tải từ `./vendor/three.min.js` hoặc 3 CDN dự phòng), dùng một `WebGLRenderer` duy nhất với cơ chế tự động giải phóng tài nguyên (`disposeScene`) khi chuyển cảnh.
- **Âm thanh:** Web Audio API (chuông, mõ, hiệu ứng tương tác) + nhạc thiền nền MP3 + audio thuyết minh các cõi giới.
- **PWA & Lưu trữ cục bộ:** `manifest.json`, Service Worker (`sw.js`), `localStorage` và `IndexedDB`.
- **Triển khai:** Docker (`nginx:1.27-alpine`), Docker Compose, cấu hình Nginx tối ưu nén Gzip và cache tài nguyên tĩnh.

## Cấu trúc thư mục

```text
cham-de-ngo-3d/
├── index.html                  # Trang chính: Sảnh Thiền 3D & toàn bộ 52 không gian tương tác
├── tinh-thuc.html              # Chuyên trang Tỉnh Thức Mỗi Ngày (đọc chậm & nghe audio)
├── admin-tinh-thuc.html        # Phòng Biên Tập Riêng cho Tỉnh Thức Mỗi Ngày
├── manifest.json               # Cấu hình Progressive Web App (PWA)
├── sw.js                       # Service Worker hỗ trợ cache offline
├── Dockerfile                  # Đóng gói container Nginx phục vụ static PWA
├── docker-compose.yml          # Cấu hình chạy nhanh bằng Docker Compose
├── nginx.conf                  # Cấu hình Nginx (Gzip, Cache-Control, Security Headers)
├── assets/                     # Logo SVG và hình minh họa cõi giới / nhân vật (assets/art/)
├── audio/                      # Nhạc thiền nền và 15 tệp thuyết minh cõi giới (audio/narration/)
├── css/                        # Stylesheet cho giao diện chính, trình đọc kinh, chibi UI và Tỉnh Thức
├── js/
│   ├── app.js                  # Điều phối ứng dụng, định tuyến cảnh, Tàng Kinh & Thở 3 nhịp
│   ├── audio.js                # Quản lý Web Audio API, nhạc thiền và audio thuyết minh
│   ├── data.js                 # Dữ liệu 6 chặng, 52 module 3D, Bản Đồ Kinh & 54 Thẻ Kinh
│   ├── state.js                # Quản lý trạng thái tiến độ, nhật ký, âm thanh & giao diện
│   ├── three-utils.js          # Quản lý WebGLRenderer, Orbit Controller & vòng đời cảnh 3D
│   ├── sculpt-3d.js            # Bộ tạo hình 3D thủ tục cho nhân vật & vật thể
│   ├── sutra-commentaries.js   # Cơ sở dữ liệu giảng giải kinh điển chuyên sâu
│   ├── sutra-reader.js         # Trình đọc giảng giải & tủ sách toàn văn
│   ├── tinh-thuc*.js           # Dữ liệu, IndexedDB và logic cho Tỉnh Thức & Admin
│   ├── scenes/                 # 19 tệp định nghĩa các cảnh 3D (Hub, Bản Đồ, Luân Hồi, Cõi Giới & 52 module)
│   └── books/                  # 62 gói sách kinh điển & luận thư toàn văn (lazy-load)
├── docs/                       # Tài liệu đặc tả, vũ trụ quan, bản đồ kinh & kịch bản game
└── resources/                  # Nguồn tài liệu kinh điển Tiểu Thừa, Đại Thừa, Luận Thư & tủ sách PDF
```

## Hướng dẫn chạy dự án

### Cách 1: Mở trực tiếp trên trình duyệt

Mở trực tiếp tệp `index.html` bằng Chrome, Edge, Safari hoặc Firefox. Ứng dụng không dùng ES module import cứng nên hạn chế lỗi CORS khi mở trực tiếp từ ổ đĩa.

### Cách 2: Chạy bằng máy chủ cục bộ (khuyến nghị để bật đầy đủ PWA)

```bash
python3 -m http.server 8080
```

Sau đó mở trình duyệt và truy cập địa chỉ `localhost:8080`.

### Cách 3: Chạy bằng Docker Compose

```bash
docker compose up -d --build
```

Mặc định ứng dụng lắng nghe tại `127.0.0.1:8088`. Bạn có thể đổi cổng qua biến môi trường `APP_PORT`:

```bash
APP_PORT=8090 docker compose up -d --build
```

### Chạy Offline hoàn toàn ngay từ lần đầu

Ứng dụng tự động tải `three.min.js` theo thứ tự: `./vendor/three.min.js` → `jsdelivr` → `cdnjs` → `unpkg`. Để chạy hoàn toàn không cần kết nối mạng ngay lần mở đầu tiên, hãy tải tệp `three.min.js` (phiên bản `r128`–`r146`) và đặt tại:

```text
vendor/three.min.js
```

## Quản trị nội dung Tỉnh Thức Mỗi Ngày

1. Mở `admin-tinh-thuc.html` và đăng nhập bằng mã PIN quản trị.
2. Tạo mới hoặc chỉnh sửa bài đọc theo nhịp (Hàng ngày / Hàng tuần / Hàng tháng), đính kèm audio (tải tệp, dán đường dẫn hoặc ghi âm trực tiếp).
3. Bài đăng sẽ hiển thị ngay trên `tinh-thuc.html` trong cùng trình duyệt. Khi cần xuất bản cho mọi người dùng trên web, bấm **Xuất file `tinh-thuc-data.js`** và thay thế tệp `js/tinh-thuc-data.js`.

## Tài liệu chi tiết trong dự án

- [`docs/BAN-DO-KINH-DIEN.md`](docs/BAN-DO-KINH-DIEN.md) — Bản đồ toàn diện hệ thống kinh điển từ Tiểu Thừa đến Đại Thừa.
- [`docs/VU-TRU-QUAN-PHAT-GIAO.md`](docs/VU-TRU-QUAN-PHAT-GIAO.md) — Tài liệu vũ trụ quan Phật giáo và thiết kế không gian 3D.
- [`docs/KICH-BAN-GAME-KINH-DIEN.md`](docs/KICH-BAN-GAME-KINH-DIEN.md) — Kịch bản chi tiết các trải nghiệm tương tác 3D.
- [`docs/PRODUCT-SPEC-3D.md`](docs/PRODUCT-SPEC-3D.md) — Đặc tả sản phẩm và triết lý thiết kế Calm Progression.
- [`docs/THREEJS-ARCHITECTURE.md`](docs/THREEJS-ARCHITECTURE.md) — Kiến trúc kỹ thuật WebGL & Three.js.
- [`resources/README.md`](resources/README.md) — Danh mục nguồn kinh điển, luận thư và tủ sách PDF tham khảo.
