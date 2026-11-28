/* config/app.js – cấu hình ứng dụng. Giá trị lấy từ .env (build.mjs chèn ENV, chỉ gồm các khoá công khai trong config/build.json). */
const APP={name:'Battle Chess 3D',version:'1.0.0'};
const DONATE={bin:ENV.DONATE_BIN||'',acc:ENV.DONATE_ACC||'',name:ENV.DONATE_NAME||'',note:ENV.DONATE_NOTE||'Ung ho Battle Chess',link:ENV.DONATE_LINK||''};
const FREE=ENV.FREE!=='0';   // FREE=1 (mặc định): miễn phí hoàn toàn, mở khoá mọi thứ
const VIP={price:+ENV.VIP_PRICE||0};
