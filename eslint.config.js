// Kiểm tra bản ghép (storage/bundle.js): không biến toàn cục thiếu hoặc khai báo trùng giữa các module
import globals from 'globals';
export default [{files:['storage/bundle.js'],languageOptions:{ecmaVersion:2022,sourceType:'script',globals:{...globals.browser,THREE:'readonly',QRCode:'readonly'}},rules:{'no-undef':'error','no-redeclare':'error'}}];
