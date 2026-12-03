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

## v1.2 – Bản Pro đầy đủ
- **Bảng xếp hạng toàn cầu** (`Models/Leaderboard.js`, capability `db`): tab Elo / Thắng / Giải đố / Chuỗi thắng. Mỗi người chỉ ghi được dòng của mình (`lb/<id>`). Điểm do trình duyệt tự báo → chỉ để giải trí. Khai báo khi publish: `db.rules = [{path:"lb",read:"view",write:"owner"},{path:"lb/{self}",write:"interact"}]` + `user:{}`.
- **Thử thách chiếu hết:** 40 bài sinh tự động bằng `npm run puzzles`, mỗi bài đúng 1 đáp án (có test).
- **Đi lại · Gợi ý · Chọn quân phong cấp · Thanh lợi thế · Xem lại ván · Lịch sử 20 ván · Thành tích · Hồ sơ · Cài đặt**. Ván dùng gợi ý/đi lại không tính Elo.
- Controller mới: History, Puzzle, Leaderboard, Profile. Model mới: Settings, Achievements, Puzzles, Leaderboard.

## v1.3 – Online không cần Claude · Cờ 4 người · Sáng/Tối · Vinh danh
**Online độc lập (`server/`):** máy chủ WebSocket nhỏ, vừa chuyển tiếp tin nhắn theo phòng vừa phục vụ luôn thư mục `public/`.
```
npm run build          # dựng public/index.html
cd server && npm install && npm start     # http://localhost:3000  (PORT=... để đổi cổng)
```
Mở trang từ máy chủ này thì client tự nối tới `ws(s)://<cùng tên miền>/ws` – chỉ cần chia sẻ mã phòng. Triển khai công khai: đẩy cả thư mục lên Render/Railway/Fly.io/VPS (Node 18+, lệnh chạy `node server/index.js`, nhớ chạy `npm install` trong `server/` và `npm run build` ở gốc). Nếu trang và máy chủ khác tên miền, điền `WS_URL=wss://…/ws` trong `.env` rồi build lại. Không cấu hình gì thì client quay về phòng Claude `room` (khi mở trong Claude).
**Cờ 4 người (FFA):** bàn chữ thập 14×14 (`Models/Four.js`, `Views/Four.js`, `Controllers/FourController.js`). Bắt Vua = loại phe; còn một phe là thắng; hết 300 nước tính điểm. Chơi với 3 máy, 4 người 1 máy, hoặc online (chủ phòng bấm “Bắt đầu”, ghế trống do máy chơi).
**Sáng/Tối:** `Views/UiTheme.js` + biến màu trong `assets/css/styles.css`; 5 màu nhấn. **Vinh danh:** `config/donors.json` (tĩnh) + db `donors` (chủ ghi trong trang). 

## v1.4 – Tự tìm đối thủ (không cần Claude)
- **Tự ghép trận:** nút “🔎 Tìm đối thủ tự động” xếp bạn vào hàng chờ theo *chế độ + giờ*; máy chủ ghép hai người có Elo gần nhau (khoảng cho phép nới dần ~40 Elo/giây chờ). Cờ 4 người: đủ 4 người là bắt đầu, hoặc chờ ~15 giây thì ghép ≥2 người, ghế trống do máy chơi, tự bắt đầu sau 5 giây.
- **Phòng công khai:** tick “Công khai phòng tôi tạo” khi tạo phòng; nút “📋 Phòng công khai” liệt kê các phòng đang chờ để bấm Vào. **Đếm người online** hiện trong menu.
- Tất cả nằm ở `server/index.js` (không cơ sở dữ liệu, không đăng nhập) + `app/Controllers/MatchController.js`.
- **Triển khai lên mạng (miễn phí/rẻ):** `Dockerfile` và `render.yaml` có sẵn. Render: tạo Web Service từ repo, Build `npm run build && cd server && npm install`, Start `node server/index.js`. Đặt `ALLOWED_ORIGINS` nếu muốn chỉ cho tên miền của bạn dùng.
- Trong Claude (bản artifact) không có sảnh ghép trận – chỉ dùng được “Tạo phòng/Vào phòng” bằng mã.

## v1.5 – Đồ hoạ rõ nét, 2D thật, giao diện linh hoạt
- **Staunton 3D** (mặc định): quân cờ chuẩn, dễ nhìn nhất. **2D thật**: sprite vector phẳng trên bàn xanh–kem, luôn đứng thẳng theo hướng nhìn. **Vòng màu dưới quân** và **toạ độ a–h/1–8** (bật/tắt trong Cài đặt).
- **Linh hoạt:** bảng trái/phải, thu gọn thanh bên, sáng/tối + 5 màu nhấn, toàn màn hình, phím tắt (`?` để xem), hộp thoại Hướng dẫn.
- **Chuyên nghiệp:** `docs/` (kiến trúc, giao thức), `CHANGELOG.md`, `.editorconfig`, ESLint (`npm run lint`), CI GitHub Actions, thêm test dựng quân. Cài thư viện kiểm thử: `npm install` (một lần).

## v2.0 – Giao diện mới hoàn toàn
Hệ thiết kế sáng/tối (xem `docs/DESIGN.md`), trang chủ dạng bảng điều khiển, thanh công cụ nổi, thẻ chế độ & giao diện quân có xem trước, nút phân đoạn, biểu tượng SVG. `npm test` gồm cả `tests/dom.test.mjs` (chạy toàn bộ giao diện trong jsdom).
