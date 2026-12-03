
const $=id=>document.getElementById(id);
const ico=(id,n)=>{const e=$(id),u=e&&e.querySelector('use');if(u)u.setAttribute('href','#i-'+n)};   // đổi biểu tượng SVG của một nút
const V={P:1,N:3,B:3,R:5,Q:9,K:0},col=p=>p==='D'?'x':p===p.toUpperCase()?'w':'b';
const D=[[1,0],[-1,0],[0,1],[0,-1]],G=[[1,1],[1,-1],[-1,1],[-1,-1]],N=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
