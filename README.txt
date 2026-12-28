PHIÊN BẢN 2026.12.27.21 — VÁ TRỌN BỘ 7 LỖI QA (P1/P2/P3) & ĐỒNG BỘ BẢN XEM TRƯỚC
================================================================================
- [P1] Khắc phục lỗi liệt nút mở chi tiết ở toàn bộ 100 mục Từ điển Thuật ngữ và nút "Đọc chi tiết cung →" tại Bàn đồ 12 Cung (đồng bộ data-open-type / data-open-idx).
- [P1] Bổ sung nhánh glossary trong getCurrentSheetItem() và nút "Tiếp theo" (sheet-next-btn), giúp điều hướng đủ 100 thuật ngữ, Bookmark và Đánh dấu đã đọc chính xác.
- [P2] Hỗ trợ giữ nguyên cỡ chữ Rất lớn (xl) khi sao lưu/khôi phục tệp JSON.
- [P2] Vá Service Worker (sw.js) trả về phản hồi 503 sạch khi ngoại tuyến với tài nguyên chưa cache, tránh lỗi TypeError runtime.
- [P2] Bổ sung phím Escape đóng Thư viện 96 Tranh (gallery-sheet) và chuẩn hóa thứ tự lớp z-index (đóng modal z-50 trước trang đọc bài z-40).
- [P3] Chuẩn hóa và giới hạn biên an toàn (clamp/validate) toàn bộ trường lá số cá nhân (savedCharts) khi nhập JSON thủ công.
- [P3] Loại bỏ bộ lắng nghe mã chết [data-lab-open-chart] và đồng bộ bản xem trước Canvas không còn chuỗi đường dẫn ảnh cục bộ.

--------------------------------------------------------------------------------
PHIÊN BẢN 2026.12.27.20 — TỐI ƯU HÓA HIỆU NĂNG & TRỌN BỘ 3 GÓI NÂNG CẤP (FULL 96 TRANH)
================================================================================
1. GÓI 1 — TỐI ƯU DUNG LƯỢNG & TỐC ĐỘ TẢI PWA:
   - Hệ thống ảnh 2 tầng thông minh (2-tier WebP):
     + Tầng 1 (Retina High-Res): 96 tranh gốc chuẩn Retina (Hero 1920x1080, 16:9 1600x900, 3:4 1080x1440) cho trang chi tiết & Lightbox phóng to.
     + Tầng 2 (Thumbnail siêu nhẹ): 96 ảnh thu nhỏ tại ./assets/img/thumbs/ (640x360 & 320x427, tổng chỉ 3.35 MB) cho lưới thẻ & Thư viện 96 tranh, tự động nâng lên ảnh Retina khi bấm Lightbox.
   - Tách dữ liệu học thuật HANDBOOK (434.0 KB) ra tệp ./data.js độc lập và lưu cache offline trong sw.js, giúp index.html gọn từ 949.7 KB xuống 516.6 KB.

2. GÓI 2 — NÂNG CẤP UI/UX (ĐÃ TÍCH HỢP):
   - Lightbox Zoom Viewer (pinch/wheel/click phóng to, chuyển tranh liền mạch, tự nạp ảnh Retina gốc qua data-full-src).
   - Hiệu ứng tải mượt Skeleton Shimmer & Blur-up Fade-in.
   - Chế độ Đọc tập trung (Focus Reader) cho trang chi tiết.

3. GÓI 3 — THỰC CHIẾN & CÁ NHÂN HÓA (ĐÃ TÍCH HỢP):
   - Sao lưu & Khôi phục dữ liệu cá nhân (Export/Import JSON) trong Cài đặt.
   - Thư viện Triển lãm 96 tác phẩm minh họa theo 6 danh mục + tìm kiếm nhanh.
   - Phòng Lab lưu trữ & quản lý tối đa 30 lá số cá nhân cục bộ.

--------------------------------------------------------------------------------
CẨM NANG TỔNG HỢP CHUYÊN SÂU TỬ VI (49 TUYỂN TẬP) — BẢN ĐÓNG GÓI PWA
Phiên bản hiện tại: 2026.12.27.21 (Gói 3 Thực chiến + Trọn bộ 96 Minh họa 2K — Sao lưu JSON, Thư viện 96 tranh & Lưu nhiều lá số cá nhân)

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

- Cập nhật Minh họa 2K Mẻ 5 (v2026.12.27.14): Bổ sung trọn bộ 12 tranh 16:9 2K WebP cho 12 Cung vị (Mệnh/Thân, Tài Bạch, Quan Lộc, Thiên Di, Phu Thê, Tử Tức, Phụ Mẫu, Huynh Đệ, Điền Trạch, Phúc Đức, Tật Ách, Nô Bộc) hiển thị đồng bộ trên cả lưới thẻ 12 Cung & chi tiết từng cung — nâng tổng số tác phẩm lên 56 tranh 2K chuẩn ấn phẩm.

- Cập nhật Minh họa 2K Mẻ 6 (v2026.12.27.15): Bổ sung trọn bộ 12 thẻ bài 3:4 2K WebP cho 12 nhóm Phụ tinh (Lục Cát: Tả Hữu, Xương Khúc, Khôi Việt; Lục Sát: Không Kiếp, Kình Đà, Hỏa Linh; 6 nhóm ứng dụng: Thiên Mã, Đào Hồng Hỷ, Cô Quả, Thiên Hình, Thiên Quan–Thiên Phúc, Thai Phụ–Phong Cáo) hiển thị đồng bộ trên lưới thẻ & trang chi tiết từng nhóm — nâng tổng số tác phẩm lên 68 tranh 2K chuẩn ấn phẩm.

- Cập nhật Minh họa 2K Mẻ 7 (v2026.12.27.16): Bổ sung trọn bộ 14 tranh 16:9 2K WebP cho 14 Cát cách còn lại (Phủ Tướng Triều Viên, Cơ Nguyệt Đồng Lương, Nhật Chiếu Lôi Môn, Nguyệt Lãng Thiên Môn, Cự Nhật Đồng Cung, Thạch Trung Ẩn Ngọc, Song Lộc Triều Viên, Sát Phá Tham, Tam Kỳ Gia Hội, Lộc Mã Bội Ấn, Tử Phủ Triều Viên, Quân Thần Khánh Hội, Thất Sát Triều Đẩu, Cự Cơ Đồng Lâm) — phủ kín 18/18 Cát cách kinh điển (100%) trên cả lưới thẻ & trang chi tiết, nâng tổng số tác phẩm lên 82 tranh 2K chuẩn ấn phẩm.

- Cập nhật Minh họa 2K Mẻ 8 (v2026.12.27.17): Bổ sung trọn bộ 14 tranh 16:9 2K WebP cho toàn bộ 14 Hung cách kinh điển (Dương Đà Hỏa Linh Hóa Kỵ Thiên Hình, Linh Xương Đà Vũ, Thất Sát Tứ Sát, Dương Đà Giáp Kỵ, Hỏa Linh Giáp Mệnh, Hình Kỵ Giáp Ấn, Kỵ Sát Giao Xung, Không Kiếp Tài–Phúc, Nhật Nguyệt Phản Bối, Mã Đầu Đới Kiếm, Mệnh Lý Phùng Không, Phiếm Thủy Đào Hoa, Cự Phùng Tứ Sát, Phong Lưu Thái Trượng) — hoàn tất 32/32 Cách cục (18 Cát + 14 Hung, 100%) trên cả lưới thẻ & trang chi tiết, nâng tổng số tác phẩm lên 96 tranh 2K chuẩn ấn phẩm.

- Cập nhật UI/UX Gói 2 (v2026.12.27.18):
  + Lightbox 2K Zoom Viewer: Chạm/nhấn vào mọi ảnh bìa, banner chuyên đề và tranh minh họa trong bài chi tiết để xem toàn màn hình chuẩn bảo tàng, hỗ trợ phóng to/thu nhỏ 100%–400% (nút +/−/100%, chạm đúp, cuộn chuột, chụm 2 ngón trên mobile), kéo di chuyển khi phóng to, chuyển tranh Trước/Sau và phím tắt (Esc, ←/→, +/−/0).
  + Skeleton Shimmer & Blur-up Reveal: Hiệu ứng giấy dó chuyển sáng mượt mà khi tải ảnh 2K, chống giật bố cục (CLS) và hiển thị êm mắt trên 4G/di động.
  + Chế độ Đọc tập trung (Focus Reader): Nút "Tập trung" (phím tắt F) ngay trên thanh đọc nhanh của bài chi tiết giúp mở rộng khung đọc toàn màn hình gọn gàng, ẩn thanh điều hướng thừa, giữ nguyên đầy đủ cỡ chữ, Sans/Serif, Thẻ sao và Đọc đêm.

- Cập nhật Gói 3 Thực chiến (v2026.12.27.19):
  1. Sao lưu & Đồng bộ dữ liệu (Export/Import JSON) trong Cài đặt: xuất/nhập toàn bộ tiến độ đọc, mục đã lưu, flashcard đã thuộc và danh sách lá số cá nhân.
  2. Thư viện Tranh Minh họa (Gallery 96 tác phẩm): mở trực tiếp từ trang Tổng quan hoặc Cài đặt, hỗ trợ lọc theo 7 nhóm & tìm kiếm nhanh, chạm vào tranh để nhảy thẳng tới bài học/thẻ chi tiết tương ứng.
  3. Nâng cấp Phòng Lab Lập lá số: cho phép đặt tên, lưu tối đa 30 lá số mẫu cá nhân vào thiết bị, nạp lại 1 chạm hoặc xóa nhanh, đồng bộ đầy đủ qua tệp JSON.
