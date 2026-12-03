/* Bảng màu theo giao diện + chuyển giao diện lúc đang chơi */
THEMES.neon=THEMES.classic;
const PAL={classic:{w:0xf3ecda,b:0x2b2b36,l:0xead8b4,d:0x6b4a2f,f:0x3b2616,e:[0,0]},
 soldier:{w:0x3b6fd4,b:0xb02a2a,l:0xc9b88a,d:0x4d5b3a,f:0x2a2f1c,e:[0,0]},
 war:{w:0x2f5fc4,b:0xa5222a,l:0x84806c,d:0x4b4a3e,f:0x1e1a16,e:[0,0]},
 flat:{w:0xf4efe0,b:0x2c2c3a,l:0xeeeed2,d:0x769656,f:0x34422a,e:[0,0]},
 staunton:{w:0xfaf3e0,b:0x2a1d17,l:0xe8d9b5,d:0x8d6a4a,f:0x2d1c10,e:[0,0]},
 neon:{w:0x00e5ff,b:0xff2bd6,l:0x1b2440,d:0x0b1020,f:0x05060d,e:[0x004a55,0x55004a]}};
function rebuildView(){if(S&&!busy){build();rebar();fogUpdate()}if(COORDS.length)coordsUpdate()}
function applyTheme(n){const p=PAL[n];theme=n;mats.w.color.setHex(p.w);mats.b.color.setHex(p.b);mats.w.emissive.setHex(p.e[0]);mats.b.emissive.setHex(p.e[1]);
 tiles.forEach((t,q)=>t.material.color.setHex(((q>>3)+(q&7))%2?p.l:p.d));frame.material.color.setHex(p.f);rebuildView();if(n==='flat')tE=1.5;else if(tE>1.4)tE=.9}
