// Tiện ích ký/xác minh khoá VIP (dùng WebCrypto của Node, cùng định dạng với trình duyệt)
import {webcrypto as crypto} from 'crypto';
export const b64u=b=>Buffer.from(b).toString('base64url');
const alg={name:'ECDSA',namedCurve:'P-256'};
export async function genKeys(){const k=await crypto.subtle.generateKey(alg,true,['sign','verify']),pub=await crypto.subtle.exportKey('jwk',k.publicKey),priv=await crypto.subtle.exportKey('jwk',k.privateKey);return{pub:`${pub.x}.${pub.y}`,priv}}
export async function sign(privJwk,payload){const k=await crypto.subtle.importKey('jwk',privJwk,alg,false,['sign']),data=Buffer.from(JSON.stringify(payload)),sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k,data);return`BC1-${b64u(data)}.${b64u(sig)}`}
