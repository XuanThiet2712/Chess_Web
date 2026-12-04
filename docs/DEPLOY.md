# Đưa game lên mạng để chơi online với mọi người (không cần Claude)

Cần một nơi chạy **Node.js 18+**. Máy chủ (`server/`) vừa phục vụ trang web vừa lo phòng, tự ghép trận và danh sách phòng công khai.

## A. Chơi thử ngay với bạn bè (5 phút, không cần hosting)
```
npm run build
cd server && npm install && npm start        # chạy ở http://localhost:3000
```
Mở thêm một cửa sổ và dùng đường hầm miễn phí để có link công khai:
`cloudflared tunnel --url http://localhost:3000` (không cần tài khoản) hoặc `ngrok http 3000`. Gửi link HTTPS cho bạn bè – máy bạn phải bật trong lúc chơi.

## B. Chạy thường xuyên trên Render (miễn phí)
1. Giải nén zip, tạo kho GitHub và đẩy toàn bộ thư mục lên (`.gitignore` đã loại khoá riêng và `node_modules`).
2. Vào render.com → **New → Web Service** → chọn kho vừa tạo.
3. Runtime **Node**. **Build Command:** `npm run build && cd server && npm install` · **Start Command:** `node server/index.js` · **Health Check Path:** `/healthz`.
4. (Tuỳ chọn) mục **Environment**: thêm `DONATE_BIN`, `DONATE_ACC`, `DONATE_NAME`, `DEFAULT_THEME`… (cùng tên với file `.env`). Có sẵn `render.yaml` nếu muốn dùng Blueprint.
5. Bấm Deploy, mở địa chỉ `https://tên-của-bạn.onrender.com` – chia sẻ link này. Mọi người bấm **Tìm đối thủ**, **Tạo phòng** hoặc **Phòng công khai**.
Gói miễn phí sẽ "ngủ" khi vắng người; lần mở đầu có thể chờ ~30–60 giây.

## C. VPS / Docker
`docker build -t battle-chess . && docker run -p 3000:3000 battle-chess` (Dockerfile có sẵn). Đặt sau Nginx/Caddy với HTTPS và cho phép WebSocket tại `/ws`.

## Kiểm tra & lưu ý
- Mở `/healthz` thấy `ok` là máy chủ chạy. Trong menu phải hiện "🟢 n người đang online".
- Trang và máy chủ khác tên miền: đặt `WS_URL=wss://tên-miền/ws`. Giới hạn nguồn: `ALLOWED_ORIGINS=https://tên-miền`.
- Máy chủ không lưu tài khoản/Elo; điểm lưu trên trình duyệt từng người.
