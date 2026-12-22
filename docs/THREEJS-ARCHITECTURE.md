# Kiến Trúc Kỹ Thuật Three.js — Chạm Để Ngộ 3D

## 1. Quản lý vòng đời WebGL (`js/three-utils.js`)
* **Single Persistent `WebGLRenderer`:** Toàn ứng dụng chỉ khởi tạo đúng 1 ngữ cảnh WebGL (chống tràn giới hạn WebGL context của trình duyệt khi chuyển cảnh nhiều lần).
* **Auto-Dispose khi chuyển cảnh:** Hàm `disposeScene(scene)` tự động duyệt `scene.traverse()` để giải phóng toàn bộ `BufferGeometry`, `Material` và `CanvasTexture` trước khi dựng cảnh mới, giữ bộ nhớ ổn định 60fps.
* **Custom Smooth Spherical Orbit Controller:** Tự xây dựng bộ điều khiển xoay/thu phóng với hệ số giảm chấn (`lerp`) và hàm `orbit.flyTo({ theta, phi, radius, target })` giúp camera bay chuyển góc mượt mà (ví dụ: zoom cận cảnh vào từng vật thể trong Ngôi Chùa 3D, hay kéo camera rộng ra khi ly nước hóa thành dòng sông).

## 2. Tối ưu hiển thị & Ánh sáng động
* Sử dụng `THREE.ACESFilmicToneMapping` + `PCFSoftShadowMap` + `FogExp2` tạo chiều sâu không gian ấm áp, dễ nhìn cho mắt khi chơi lâu.
* Tương thích song song cả **Three.js r146** và **r128** (không dùng ES module import cứng để mở trực tiếp qua giao thức `file://` không bao giờ gặp lỗi CORS).
* Toàn bộ hiệu ứng hạt cát (14.000 hạt), đom đóm, khói hương, hơi trà và kết cấu chữ Vạn đều được sinh thủ tục (procedural) qua `CanvasTexture` & `BufferGeometry` giúp gói cài đặt nhẹ dưới 65KB nhưng vẫn sắc nét ở màn hình Retina.
