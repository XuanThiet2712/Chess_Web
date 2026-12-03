/* Models/Settings.js – cài đặt người chơi (lưu localStorage) */
const SET={vol:.8,autoQ:false,dots:true,flip:false,ui:'auto',accent:'gold',ring:true,coords:true,layout:'right',compact:false};
function setLoad(){try{Object.assign(SET,JSON.parse(localStorage.getItem('bc.set')||'{}'))}catch(e){}}
function setSave(){try{localStorage.setItem('bc.set',JSON.stringify(SET))}catch(e){}}
