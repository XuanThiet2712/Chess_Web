// Kiểm thử dựng quân: mọi giao diện × 12 quân tạo được, có khớp body/mat (cần cho hoạt ảnh), có vòng màu (3D) / sprite xoay theo camera (2D)
import fs from 'fs';import vm from 'vm';import {createRequire} from 'module';
let THREE;try{THREE=createRequire(import.meta.url)('three')}catch{console.log('pieces SKIP (npm install để có three)');process.exit(0)}
const r=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),noop=new Proxy(function(){},{get:(t,k)=>k==='createLinearGradient'?()=>({addColorStop(){}}):noop,apply:()=>noop,set:()=>true});
const ctx=vm.createContext({THREE,SET:{ring:true},document:{createElement:()=>({getContext:()=>noop})},Math});
const files=['app/Core/Utils.js','app/Views/Pieces.js','app/Views/themes/Classic.js','app/Views/themes/Soldier.js','app/Views/themes/Staunton.js','app/Views/themes/Flat.js',...['Kit','Pawn','Rook','Knight','Bishop','Queen','King','War'].map(n=>`app/Views/themes/war/${n}.js`),'app/Views/Duck.js'];
vm.runInContext(files.map(r).join('\n')+';function setTheme(t){theme=t}',ctx);
let ok=true,n=0;for(const t of['classic','soldier','staunton','flat','war'])for(const ch of'PNBRQKpnbrqk'){ctx.t=t;ctx.ch=ch;
  const g=vm.runInContext('(setTheme(t),mk(ch))',ctx),U=g.userData,ring=g.children.some(c=>c.material&&c.material.type==='MeshBasicMaterial'&&c.geometry.type==='RingGeometry');
  n++;if(!(U.body&&U.mat&&U.mat.emissive&&g.children.length))ok=false;if(t==='flat'?(!U.spin||ring):!ring)ok=false}
const duck=vm.runInContext("mk('D')",ctx);ok=ok&&!!duck.userData.body;
console.log('pieces',ok,n+' quân');process.exit(ok?0:1);
