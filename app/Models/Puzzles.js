/* Models/Puzzles.js – logic thử thách chiếu hết (Trắng đi trước). Dữ liệu sinh bởi tools/genpuzzles.mjs, mỗi bài đúng 1 nước đầu thắng. */
const puzzleState=p=>({b:p.b.split('').map(c=>c==='.'?null:c),t:'w',c:'',ep:-1});
function mateWithin(s,n){for(const m of legal(s)){const x=make(s,m),L=legal(x);if(!L.length&&chk(x))return true;if(n>1&&L.length&&L.every(r=>mateWithin(make(x,r),n-1)))return true}return false}
function puzzleMoveOk(s,m,rem){const x=makeV(s,m),L=legal(x);if(!L.length)return chk(x);return rem>1&&L.every(r=>mateWithin(make(x,r),rem-1))}
const puzzleWinMove=(s,rem)=>legal(s).find(m=>puzzleMoveOk(s,m,rem));
const puzzleDefense=x=>{const L=legal(x);return L[Math.random()*L.length|0]};
