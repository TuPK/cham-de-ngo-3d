# Chạm Để Ngộ 3D — Hệ Sinh Thái Game & Bản Đồ Kinh Điển Phật Giáo Bằng Three.js (v3.0 Full Canon)

**Chạm Để Ngộ 3D** là web app/game 3D tương tác xây dựng hoàn toàn bằng **Three.js + WebGL + Web Audio API**, phủ trọn **Bản Đồ Kinh Điển Phật Giáo từ Tiểu Thừa / Nguyên Thủy (5 Bộ Nikāya / 4 Bộ A-hàm) đến Đại Thừa (9 Hệ Kinh Mahāyāna)**. Người chơi bước vào **17 không gian 3D (19 trải nghiệm tương tác)** — tự chạm, xoay, cân bằng dây đàn, thả muối, rắc cát, lan tỏa lưới ngọc — và chỉ đến khoảnh khắc “À, hóa ra là vậy!”, một câu kinh chuẩn nguồn mới hiện lên.

## Tài Liệu Dự Án (`docs/`)
* **[Vũ Trụ Quan Phật Giáo & Thiết Kế 3D](VU-TRU-QUAN-PHAT-GIAO.md)**: Tài liệu chuẩn kinh điển về Núi Tu Di, Thất Kim Sơn, Tứ Đại Bộ Châu, Tam Giới (Dục – Sắc – Vô Sắc), Cõi Cực Lạc, Cõi Tịnh Lưu Ly và Hoa Tạng Thế Giới.
* **[Bản Đồ Toàn Diện Kinh Điển (Tiểu Thừa → Đại Thừa)](BAN-DO-KINH-DIEN.md)**: Sơ đồ hệ thống 14 nhóm kinh điển cốt lõi, bảng đối chiếu Pāli/Sanskrit, ứng dụng đời sống và lộ trình khám phá 4 chặng.
* **[Kịch Bản Chi Tiết Toàn Bộ 19 Game 3D](KICH-BAN-GAME-KINH-DIEN.md)**: Kịch bản đầy đủ cho từng loại kinh (tâm lý đời thường, vật thể 3D, vòng lặp tương tác và câu kinh mở khóa).
* **[Đặc Tả Sản Phẩm 3D](PRODUCT-SPEC-3D.md)** & **[Kiến Trúc Kỹ Thuật Three.js](THREEJS-ARCHITECTURE.md)**.

## Cách chạy ngay (Không cần cài npm hay build)

1. **Mở trực tiếp:** Nhấp đúp mở `cham-de-ngo-3d/index.html` trên Chrome, Safari, Edge hoặc Firefox.
2. **Hoặc chạy qua máy chủ cục bộ (bật đầy đủ PWA cache):**
   ```bash
   cd cham-de-ngo-3d
   python3 -m http.server 8080
   ```
   Sau đó mở trình duyệt tại `http://localhost:8080`.
3. **Chạy 100% không cần mạng (Offline):** Ứng dụng tự tải `three.min.js` từ 3 CDN dự phòng. Để chạy offline hoàn toàn ngay lần đầu, đặt tệp `three.min.js` (bản r128–r146) vào `cham-de-ngo-3d/vendor/three.min.js`.

## Toàn Bộ 19 Trải Nghiệm 3D & Bản Đồ Kinh Điển (19/19 Thẻ Kinh)

### Phần I — Phật Giáo Nguyên Thủy / Tiểu Thừa (5 Bộ Nikāya / 4 Bộ A-hàm — 9 Trải Nghiệm)
| Không gian 3D | Bộ Kinh | Thẻ kinh chuẩn nguồn mở khóa |
| :--- | :--- | :--- |
| **01A. Hạt Muối 3D** (`choi-de-ngo-3d.js`) | Tăng Chi Bộ (AN) | *Kinh Hạt Muối* (AN 3.99) |
| **01B. Mũi Tên Thứ Hai 3D** (`choi-de-ngo-3d.js`) | Tương Ưng Bộ (SN) | *Kinh Mũi Tên* (SN 36.6) |
| **01C. Chiếc Bè Qua Sông 3D** (`choi-de-ngo-3d.js`) | Trung Bộ (MN) | *Kinh Ví Dụ Con Rắn / Chiếc Bè* (MN 22) |
| **02. Hiệu Ứng Cánh Bướm 3D** (`canh-buom-3d.js`) | Tiểu Bộ (KN) | *Kinh Pháp Cú* (Dhammapada, kệ 2) |
| **04. Tách Trà 3D** (`man-hinh-hon-loan-3d.js`) | Trung Bộ (MN) | *Kinh Tứ Niệm Xứ* (MN 10) |
| **05. Ngôi Chùa Tí Hon 3D** (`chua-ti-hon-3d.js`) | Trường Bộ (DN) | *Kinh Đại Bát Niết Bàn* (DN 16) |
| **06. Bánh Xe Chuyển Pháp Luân 3D** (`tieu-thua-3d.js`) | Tương Ưng Bộ (SN) | *Kinh Chuyển Pháp Luân* (SN 56.11) |
| **07. Chiếc Cân Kalama 3D** (`tieu-thua-3d.js`) | Tăng Chi Bộ (AN) | *Kinh Kalama* (AN 3.65) |
| **08. Vòng Sóng Từ Bi 3D** (`tieu-thua-3d.js`) | Tiểu Bộ (KN) | *Kinh Từ Bi* (Metta Sutta, Sn 1.8) |

### Phần II — Phật Giáo Đại Thừa (9 Hệ Kinh Mahāyāna — 10 Trải Nghiệm)
| Không gian 3D | Hệ Kinh Đại Thừa | Thẻ kinh chuẩn nguồn mở khóa |
| :--- | :--- | :--- |
| **03. Cát Vô Thường 3D** (`cat-vo-thuong-3d.js`) | Hệ Bát Nhã | *Kinh Kim Cang Bát Nhã* |
| **09. Sắc Tức Thị Không 3D** (`dai-thua-tri-tue-3d.js`) | Hệ Bát Nhã | *Bát Nhã Ba La Mật Đa Tâm Kinh* |
| **10. Ngôi Nhà Lửa & Ba Cỗ Xe 3D** (`dai-thua-tri-tue-3d.js`) | Hệ Pháp Hoa | *Kinh Diệu Pháp Liên Hoa* |
| **11. Lưới Ngọc Đế Thích 3D** (`dai-thua-tri-tue-3d.js`) | Hệ Hoa Nghiêm | *Kinh Hoa Nghiêm* |
| **12. Căn Phòng Bất Nhị 3D** (`dai-thua-tri-tue-3d.js`) | Hệ Duy Ma Cật | *Kinh Duy Ma Cật Sở Thuyết* |
| **13. Ao Sen Thất Bảo 3D** (`dai-thua-hanh-nguyen-3d.js`) | Hệ Tịnh Độ | *Kinh A Di Đà* |
| **14. Hạt Giống A-Lại-Da 3D** (`dai-thua-hanh-nguyen-3d.js`) | Hệ Duy Thức | *Kinh Giải Thâm Mật* |
| **15. Chiếc Gương Không Bụi 3D** (`dai-thua-hanh-nguyen-3d.js`) | Hệ Thiền Tông | *Pháp Bảo Đàn Kinh* |
| **16. Ngọn Đèn Trong Hầm Tối 3D** (`dai-thua-hanh-nguyen-3d.js`) | Hệ Niết Bàn & Địa Tạng | *Kinh Địa Tạng Bồ Tát Bổn Nguyện* |
| **17. Lưu Ly Quang Chữa Lành 3D** (`dai-thua-hanh-nguyen-3d.js`) | Hệ Mật Tông & Dược Sư | *Kinh Dược Sư Lưu Ly Quang* |

### Không Gian Điều Hướng Trung Tâm
* **Sảnh Thiền 3D (`hub-3d.js`)**: 17 hòn đảo 3D xếp thành 2 vòng đồng tâm (vòng trong Tiểu Thừa, vòng ngoài Đại Thừa) với đá có vân tự nhiên, đài sen 3 tầng, hào quang và dock lọc nhanh.
* **Vũ Trụ Kinh Điển Phật Giáo 3D (`ban-do-kinh-3d.js`)**: Mặc định mở chế độ **Vũ Trụ Kinh Điển 3D** mô phỏng Núi Tu Di 4 mặt báu, Thất Kim Sơn, Thiết Vi Sơn, Tứ Đại Bộ Châu, Tam Giới 3 tầng, Cõi Cực Lạc (Tây), Cõi Tịnh Lưu Ly (Đông) cùng 19 ngôi sao kinh điển nối kết theo Lưới Ngọc Đế Thích. Có nút chuyển chủ động sang **Dạng Danh Sách** khi cần lọc nhanh 14 nhóm kinh điển.
