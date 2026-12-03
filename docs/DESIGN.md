# Hệ thiết kế (Design System)

Toàn bộ giao diện nằm ở `assets/css/styles.css` (7 phần có chú thích) và `app/Views/layout.html`. Không dùng framework.

## Màu & chế độ sáng/tối
Biến CSS trên `:root`, đổi bằng `data-theme="dark|light"` (do `Views/UiTheme.js` đặt, hỗ trợ *Tự động* theo hệ điều hành).
`--bg` nền · `--s1…s4` các tầng bề mặt · `--fg/--mut` chữ · `--ac/--acfg/--acg` màu nhấn (5 màu, đổi trong Cài đặt) · `--bd/--bd2` viền · `--sh` bóng · `--glass` kính mờ.
Mặt bàn 3D và nền sân khấu cũng đổi theo chế độ màu.

## Bố cục
- **Ván cờ:** thanh trái (điều hướng) · sân khấu 3D (thanh công cụ nổi: chế độ, trạng thái, xoay/âm thanh/sáng-tối/toàn màn hình) · bảng phải (đối thủ, nước đi, thao tác, bạn). Tuỳ chọn bảng trái/phải, thu gọn thanh bên. Dưới 900px: bàn cờ trên, bảng dưới, thanh điều hướng thành tab dưới cùng.
- **Trang chủ:** toàn màn hình, 2 cột — trái: Hero (chơi ngay), Chế độ, Giao diện quân; phải: Hồ sơ, Online, Thử thách hôm nay, Liên kết.
- **Hộp thoại:** `.modal` dùng chung (Thử thách, Xếp hạng, Lịch sử, Hồ sơ, Cài đặt, VIP, Ủng hộ, Vinh danh, Phòng công khai, Hướng dẫn).

## Thành phần
`button` (+ `.pri` chính, `.ghost` viền, `.vip`, `.ib` nút biểu tượng, `.xl` lớn) · `.seg` nút phân đoạn (tự sinh từ `<select data-seg>` bởi `segRender`) · `.pn` thẻ nội dung · `.chip` · `.pbar` thẻ người chơi · `.mc` thẻ chế độ · `.tc` thẻ giao diện quân (có xem trước màu) · `.stat` · `.lbr` hàng danh sách.
Biểu tượng: sprite SVG trong `layout.html` (`<symbol id="i-…">`), dùng `<svg class="ic"><use href="#i-…"/></svg>`, đổi bằng `ico(id,'tên')`. Chữ: Inter + JetBrains Mono (số/đồng hồ), có font dự phòng hệ thống.

## Quy ước
Mọi chữ do người dùng/đối thủ nhập chỉ được gán bằng `textContent`. Tôn trọng `prefers-reduced-motion`. Màu chỉ dùng biến, không viết cứng trong thành phần (trừ màu phe quân cờ).
