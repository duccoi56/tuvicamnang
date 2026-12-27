CẨM NANG TỔNG HỢP CHUYÊN SÂU TỬ VI (49 TUYỂN TẬP) — BẢN ĐÓNG GÓI PWA
Phiên bản hiện tại: 2026.12.27.13 (Hoàn tất đủ 10 sơ đồ Mẻ 4 — Tổng 44 Minh họa 2K)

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
- Mỗi khi bạn cập nhật bản mới, chỉ cần tăng số phiên bản APP_VERSION (ví dụ đổi '2026.12.27.7' thành '2026.12.28.1') ở 2 vị trí:
  (1) Dòng đầu tiên trong file sw.js
  (2) Biến APP_VERSION ở cuối file index.html
- Khi người dùng mở lại app trên iPhone hoặc PC, Service Worker sẽ tự xóa sạch toàn bộ cache cũ và tự nạp lại phiên bản mới mà vẫn giữ nguyên tiến độ học & ghi chú đã lưu.

- Cập nhật Giai đoạn 2 (v2026.12.27.6): Ma trận độ sáng 27 sao (14 Chính tinh + Lục Cát, Lộc Tồn, Lục Sát × 12 cung) kèm đối chiếu dị bản Toàn Thư vs. Tân Biên/Trung Châu; tích hợp badge độ sáng & mượn chính tinh cung Đối lên Bàn đồ 12 Cung; bổ sung Chuyên đề học thuật Mệnh Vô Chính Diệu.

- Cập nhật Giai đoạn 3 (v2026.12.27.6): Mở rộng thư viện lên 32 Cách cục kinh điển chuẩn cổ thư (bổ sung 6 Cát cách & 4 Hung cách có trích dẫn Toàn Thư, Thái Vi Phú, Cốt Tủy Phú, Vương Đình Chi); nâng cấp Đối chiếu 4 Học phái (thêm Trung Châu Phái Lục Bân Triệu – Vương Đình Chi cho đủ 5 bài toán thực chiến); tích hợp Bộ quét Cách cục tự động realtime trên Bàn đồ 12 Cung.

- Cập nhật Giai đoạn 4 (v2026.12.27.6): Tích hợp Máy tính Vận hạn Động (10 Đại Hạn theo Ngũ Hổ Độn, Đại Hạn Tứ Hóa, Lưu Niên Thái Tuế, Lưu Niên Tứ Hóa, Tứ Lưu tinh, đối chiếu Tiểu Hạn Nam Phái và bộ phát hiện Trùng Điệp Ứng Kỳ Song Kỵ/Song Lộc); mở rộng Mổ xẻ Ca mẫu lên 7 ca và Ngân hàng Trắc nghiệm học thuật lên 26 câu có trích dẫn.

- Cập nhật Giai đoạn 5 — Hoàn tất Lộ trình 5 Giai đoạn (v2026.12.27.6): Chuẩn hóa Thư mục Nguồn Học thuật Kinh điển 4 tầng (Cổ thư gốc, Trung Châu Phái, Bắc Phái Khâm Thiên, Nam Phái VN); mở rộng Từ điển Thuật ngữ lên 100 mục đồng bộ tìm kiếm toàn app; hoàn tất Kiểm toán hồi quy cuối kỳ (QA Gate 5).

- Cập nhật Minh họa 2K Mẻ 1 (v2026.12.27.8): Bổ sung 11 tranh minh họa chuẩn ấn phẩm 2K WebP (quality 92) đồng bộ bảng màu giấy dó – son chu sa – vàng kim trong thư mục assets/img/ (Ảnh bìa hero-cover, 8 Mảng kiến thức mang-1..mang-8, Chính tinh Tử Vi star-tu-vi, Chuyên đề Mệnh Vô Chính Diệu vcd-guide); tự động cache theo chiến lược Stale-While-Revalidate khi mở mục.

- Cập nhật Minh họa 2K Mẻ 2 (v2026.12.27.9): Bổ sung trọn bộ 13 thẻ Chính tinh còn lại (Thiên Phủ, Vũ Khúc, Thiên Tướng, Thiên Cơ, Thái Dương, Thiên Đồng, Thái Âm, Cự Môn, Liêm Trinh, Tham Lang, Thất Sát, Phá Quân, Thiên Lương) chuẩn 3:4 2K WebP trong assets/img/stars/ — nâng tổng số tranh minh họa tích hợp lên 24 tác phẩm.

- Cập nhật Minh họa 2K Mẻ 3 — Hoàn tất Trọn bộ 32 Tác phẩm (v2026.12.27.10): Bổ sung 8 tranh chuyên đề & Cách cục kinh điển cuối cùng chuẩn 16:9 2K WebP trong assets/img/topics/ (Tứ Hóa, Lục Cát–Lục Sát & Tuần–Triệt, Bàn đồ 12 Cung Tam Phương Tứ Chính, Động cơ Vận hạn Chồng tầng, Cực Hướng Ly Minh, Minh Châu Xuất Hải, Dương Lương Xương Lộc, Hỏa Tham Cách). Tổng cộng 32 tranh 2K WebP tích hợp đồng bộ toàn ứng dụng.

- Bản vá toàn diện v2026.12.27.11: Khắc phục trọn bộ 5 lỗi runtime tồn đọng từ bản gốc v2026.12.27.7 (lỗi rơi nhánh ghi đè Phụ tinh & 10 Can Tứ Hóa thành Bảng trích dẫn; lỗi biến container chưa khai báo ở Bàn đồ 12 Cung/Nhập môn/Vòng sao; bổ sung 3 hàm còn thiếu refreshIcons, formatWithCitations, elementBadge giúp Từ điển, 4 Học phái, Phòng Lab, Nhập môn, Vòng sao và Popover sao hoạt động 100%).

- Cập nhật Minh họa 2K Mẻ 4 (v2026.12.27.12): Bổ sung 8 tranh 16:9 2K WebP phủ kín toàn bộ các mục còn lại trong ứng dụng (4 Học phái, Nhập môn Can Chi–Ngũ Hành, Vòng sao & Ma trận Độ sáng 27 sao, 12 Cung & 6 Trục đối xung, Quy trình 5 bước, 25 Chuyên đề Ứng dụng, Phòng Lab Thực chiến, Kho 49 Tuyển tập & Thư mục Kinh điển) — nâng tổng số tác phẩm lên 40 tranh 2K đồng bộ tuyệt đối.

- Hoàn tất đủ 10/10 sơ đồ Mẻ 4 (v2026.12.27.13): Bổ sung 4 sơ đồ giải thích học thuật chuyên sâu theo từng tab con (starter-nguhanh-cuc, starter-time-calendar, rings-three-cycles, rings-12-configs), tự động đổi tranh theo từng tab con trong Nhập môn và Vòng sao — nâng tổng bộ sưu tập lên 44 tác phẩm 2K WebP.
