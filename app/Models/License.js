/* Models/License.js – khoá VIP ký số ECDSA P-256. Trình duyệt chỉ giữ KHOÁ CÔNG KHAI (ENV.LICENSE_PUBKEY = "x.y"),
   khoá riêng nằm ở máy chủ game dùng tools/issue.mjs để cấp mã. Mã dạng: BC1-<payload>.<chữ ký> (base64url). */
const b64uDec=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const LIC={info:null};
async function licVerify(key){
  try{const m=/^BC1-([\w-]+)\.([\w-]+)$/.exec((key||'').trim());if(!m||!ENV.LICENSE_PUBKEY)return null;
    const[x,y]=ENV.LICENSE_PUBKEY.split('.'),pk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x,y,ext:true},{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},pk,b64uDec(m[2]),b64uDec(m[1])))return null;
    const p=JSON.parse(new TextDecoder().decode(b64uDec(m[1])));return p.t==='vip'&&!(p.e&&p.e<Date.now())?p:null}catch(e){return null}}
const isVip=()=>!!LIC.info;
async function licLoad(){try{const k=localStorage.getItem('bc.license');if(k)LIC.info=await licVerify(k)}catch(e){}}
async function licActivate(k){const p=await licVerify(k);if(p){LIC.info=p;try{localStorage.setItem('bc.license',k.trim())}catch(e){}}return p}
