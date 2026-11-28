# my-website → Battle Chess 3D

```
battle-chess/
├─ app/                      Mã nguồn ứng dụng
│  ├─ Controllers/           Tiếp nhận & xử lý yêu cầu (Game, Rpg, Online, Input, Menu, Donate)
│  ├─ Models/                Luật cờ & chế độ chơi (Rules.js, Variants.js)
│  ├─ Views/                 Giao diện 3D: Scene, Effects, Skills, Quality, ThemeManager, layout.html
│  │  └─ themes/             Classic · Soldier · Flat · war/{Kit,Pawn,Rook,Knight,Bishop,Queen,King,War}
│  └─ Core/                  Utils.js (tiện ích) · Bootstrap.js (khởi động + vòng lặp render)
├─ config/                   app.js (cấu hình, đọc từ .env) · build.json (thứ tự module, khoá .env công khai)
├─ public/                   index.html (bản build, mang đi triển khai) · assets/
├─ assets/                   css/ (nguồn CSS)
├─ routes/                   web.js – bảng định tuyến hành động giao diện → controller
├─ storage/                  logs/build.log · bundle.js (phục vụ kiểm tra cú pháp)
├─ vendor/                   libs.json – thư viện ngoài (three.js, qrcodejs) kèm phiên bản cố định
├─ tests/                    perft.mjs – kiểm thử bộ luật cờ
├─ .env                      Thông tin môi trường: donate, giao diện/đồ hoạ mặc định
└─ build.mjs                 npm run build  ·  npm test
```
- **Donate:** điền `DONATE_BIN`, `DONATE_ACC`, `DONATE_NAME` trong `.env` rồi `npm run build`. Chỉ các khoá liệt kê trong `config/build.json › publicEnv` được đưa vào trang (trang công khai, đừng đặt bí mật vào đó).
- **Thêm giao diện:** tạo file trong `app/Views/themes/`, đăng ký `THEMES.<tên>`, thêm vào `config/build.json › order`.
- **Thêm kỹ năng:** thêm hàm vào `SKILLS` (`app/Views/Skills.js`). **Thêm hành động/nút:** thêm vào `routes/web.js`.

## v1.0 – Pro (kiếm tiền)
- **VIP bằng mã ký số:** khoá VIP là chữ ký ECDSA P-256. Trình duyệt chỉ có khoá công khai (`LICENSE_PUBKEY` trong `.env`), không giả mạo được nếu không có khoá riêng.
  1. `npm run keygen` → tạo cặp khoá (công khai vào `.env`, riêng ở `storage/keys/private.jwk` – **tuyệt đối không chia sẻ/không đưa lên git**).
  2. `npm run build` → triển khai `public/index.html`.
  3. Khách quét QR trong hộp thoại VIP (đã có sẵn số tiền `VIP_PRICE` + nội dung) → bạn xác nhận tiền vào → `npm run issue -- "Tên khách" [số ngày]` → gửi mã `BC1-…` cho khách.
- **Mở khoá:** giao diện Chiến trường/Chiến binh/Neon, Solo RPG, máy mức Khó. Mục khoá vẫn xem trước được, chỉ chặn khi bắt đầu ván.
- **Hồ sơ & Elo** (localStorage), **AI 3 mức** (negamax + alpha-beta), **đồng hồ cờ**, thanh người chơi với quân bị ăn, bật/tắt âm.
- **Kiểm thử:** `npm test` (luật cờ perft, chữ ký VIP, AI).
- Lưu ý: kiểm tra mã nằm ở trình duyệt nên người rành kỹ thuật vẫn có thể vượt qua; muốn chặt hơn cần máy chủ xác thực + cổng thanh toán tự động.

## v1.1 – Miễn phí + 11 biến thể mới (giao diện kiểu chess.com)
- `.env › FREE=1` (mặc định): **miễn phí hoàn toàn**, mở khoá mọi chế độ/giao diện. Đặt `FREE=0` để bật lại bán VIP (hệ thống mã ký số vẫn nguyên).
- Chế độ: Cờ chuẩn · **Atomic** (nổ lan) · **Crazyhouse** (thả quân) · **Duck Chess** · **Fog of War** · **Three-check** · **King of the Hill** · **Antichess** · **Horde** · **Racing Kings** · **Chess960** (không nhập thành) · Solo RPG · 4v4 · Chiến tranh Tốt.
- Luật biến thể: `app/Models/Variants.js` (makeState / moves / makeV / result). Hiệu ứng: `Effects.js` (thả quân, Vịt, nổ), `Fog.js`, `Duck.js`.
- Chưa có: Bughouse, 4-Player Chess, Spell Chess, Seirawan (cần bàn/luật riêng).
- `npm test` gồm: perft, chữ ký VIP, AI, **variants.test.mjs**.
