# Kiến trúc

Ứng dụng là một trang tĩnh (`public/index.html`) được `build.mjs` ghép từ các module theo thứ tự trong `config/build.json › order`
(các file chia sẻ chung một phạm vi; thứ tự đảm bảo mọi `const` được khai báo trước khi dùng lúc nạp trang).

| Lớp | Thư mục | Vai trò |
|---|---|---|
| Core | `app/Core` | `Utils` (hằng số, tiện ích), `Transport` (WebSocket/Claude room), `Bootstrap` (khởi động + vòng lặp render) |
| Models | `app/Models` | Luật cờ (`Rules`, `Variants`, `Four`), AI (`Ai`), dữ liệu người chơi (`Profile`, `Settings`, `Achievements`, `Puzzles`, `Leaderboard`, `Donors`, `License`) |
| Views | `app/Views` | Cảnh 3D (`Scene`, `Pieces`, `Effects`, `Skills`, `Fog`, `Four`, `Coords`, `Quality`, `UiTheme`, `ThemeManager`), giao diện quân trong `themes/` |
| Controllers | `app/Controllers` | Luồng ván (`Game`, `Four`, `Rpg`), online (`Online`, `Match`), giao diện (`Menu`, `Hud`, `Input`, `Clock`, `History`, `Puzzle`, `Leaderboard`, `Profile`, `Donor`, `Donate`, `Vip`) |
| Routes | `routes/web.js` | Gắn nút/phím tắt với controller (`ROUTES`, `BINDINGS`, `KEYS`) |
| Config | `config/` + `.env` | Cấu hình build, danh sách nhà hảo tâm; chỉ khoá trong `publicEnv` được đưa vào trang |
| Server | `server/` | Máy chủ WebSocket độc lập: phòng, ghép trận, phòng công khai (xem `PROTOCOL.md`) |

## Luồng một nước đi (cờ 8×8)
`onSq` (Input → Game) → `go(m)` → `play(m)` (Effects: hoạt ảnh/hiệu ứng) → `makeV` (Variants: trạng thái mới) → `updateStatus` (`result`, HUD, đồng hồ, kết thúc ván) → (nếu online) `netSend('mv')`.

## Thêm tính năng
- **Giao diện quân:** tạo `app/Views/themes/<Tên>.js` gán `THEMES.<tên>=function(ch){…}` trả về `Group` có `userData={body,mat,ch,base}`; thêm bảng màu vào `PAL` (`ThemeManager`) và `<option>` trong `layout.html`; đăng ký file trong `config/build.json`.
- **Chế độ chơi:** thêm nhánh vào `makeState/moves/makeV/result` (`Variants.js`) và một dòng trong `MODES` (`MenuController.js`); thêm test trong `tests/variants.test.mjs`.
- **Kỹ năng quân:** thêm hàm vào `SKILLS` (`Skills.js`). **Nút/phím tắt:** thêm vào `routes/web.js`.

## Kiểm thử & chất lượng
`npm test` (luật cờ perft, biến thể, 4 người, AI, thử thách, chữ ký VIP, máy chủ, ghép trận, truyền tin, dựng quân) · `npm run lint` (không biến toàn cục thiếu/trùng).

## Giao diện
Xem `docs/DESIGN.md` (hệ màu, bố cục, thành phần, biểu tượng). Kiểm thử tích hợp `tests/dom.test.mjs` nạp trang thật bằng jsdom (WebGL được giả lập) và bấm qua các luồng chính.
