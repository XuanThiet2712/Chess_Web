# Giao thức máy chủ online (WebSocket `/ws`, JSON)

**Phòng** — `{t:'join',room}` → `{t:'joined',n}` | `{t:'full'}`; `{t:'emit',topic,data}` → người khác trong phòng nhận `{t:'msg',topic,data}`; `{t:'peers',n}` khi số người đổi.
Tên phòng `^[a-z0-9_-]{1,32}$`, tối đa 8 người, tin ≤ 64 KB, 40 tin/giây/kết nối.

**Sảnh** — `{t:'hello',name,rating}` → `{t:'stats',online,queued}` (cập nhật mỗi 5 giây) ·
`{t:'queue',key}` (`key` = `<chế độ>|<phút>`) → `{t:'queued'}` rồi `{t:'matched',room,key,host,opp|players,auto?}` · `{t:'cancel'}` ·
`{t:'publish',code,vr,tc}` đăng phòng công khai · `{t:'list'}` → `{t:'rooms',list:[{code,vr,tc,name,rating,occ,cap}]}`.

**Ghép trận:** 2 người cùng `key`, chênh Elo ≤ 150 + 40×(giây chờ). Cờ 4 người (`fourp|…`): đủ 4 người, hoặc chờ ≥ 15 giây thì ghép ≥ 2 người (ghế trống do máy chơi, `auto:true`).
**Chủ đề (topic) trong phòng:** `hi`, `seats`, `start` (làm quen/ghế ngồi), `mv` (cờ 8×8), `m4` (cờ 4 người).
