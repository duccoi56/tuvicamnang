CẨM NANG TỔNG HỢP CHUYÊN SÂU TỬ VI (49 TUYỂN TẬP) — BẢN ĐÓNG GÓI PWA
Phiên bản hiện tại: 2026.12.25.1

1. CẤU TRÚC THƯ MỤC
- index.html             : Ứng dụng Web App đầy đủ (Gói A + B + C + D).
- sw.js                  : Service Worker tự động xóa cache cũ khi có bản mới.
- manifest.webmanifest   : Cấu hình cài ra Màn hình chính iPhone / Android.
- icons/                 : Bộ icon chuẩn (512x512, 192x192, apple-touch-icon 180x180, favicon 32x32).

2. CÁCH ĐƯA LÊN WEB (GITHUB PAGES / NETLIFY / VERCEL)
- Giải nén file zip này và tải toàn bộ các tệp (giữ nguyên thư mục icons/) lên hosting HTTPS.
- Mở đường dẫn bằng Safari trên iPhone → bấm nút Chia sẻ → "Thêm vào Màn hình chính" (Add to Home Screen) để dùng như app gốc với icon riêng.

3. CƠ CHẾ TỰ RESET CACHE KHI CÓ BẢN MỚI
- HTML dùng chiến lược Network-First (luôn kiểm tra bản mới nhất từ máy chủ trước, chỉ dùng cache khi mất mạng).
- Mỗi khi bạn cập nhật bản mới, chỉ cần tăng số phiên bản APP_VERSION (ví dụ đổi '2026.12.25.1' thành '2026.12.26.1') ở 2 vị trí:
  (1) Dòng đầu tiên trong file sw.js
  (2) Biến APP_VERSION ở cuối file index.html
- Khi người dùng mở lại app trên iPhone hoặc PC, Service Worker sẽ tự xóa sạch toàn bộ cache cũ và tự nạp lại phiên bản mới mà vẫn giữ nguyên tiến độ học & ghi chú đã lưu.
