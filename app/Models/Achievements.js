/* Models/Achievements.js – huy hiệu thành tích: [id, biểu tượng, tên, mô tả, điều kiện] */
const ACH=[['first','🎖️','Chiến thắng đầu tiên','Thắng 1 ván',p=>p.w>=1],['w10','🏅','Chiến binh','Thắng 10 ván',p=>p.w>=10],['s3','🔥','Chuỗi 3','Thắng liên tiếp 3 ván',p=>p.best>=3],['s5','⚡','Chuỗi 5','Thắng liên tiếp 5 ván',p=>p.best>=5],
 ['e12','📈','Kỳ thủ','Đạt 1200 Elo',p=>p.rating>=1200],['e15','👑','Cao thủ','Đạt 1500 Elo',p=>p.rating>=1500],['p5','🧩','Thợ giải đố','Giải 5 thử thách',p=>p.pz.length>=5],['p20','🧠','Bậc thầy chiến thuật','Giải 20 thử thách',p=>p.pz.length>=20],
 ['v5','🎭','Thích khám phá','Chơi 5 chế độ khác nhau',p=>p.vs.length>=5],['hard','🦾','Hạ máy Khó','Thắng máy mức Khó, không trợ giúp',p=>p.hw>=1]];
function achCheck(){const p=PF.d;for(const[id,i,n,,f]of ACH)if(!p.ach.includes(id)&&f(p)){p.ach.push(id);toast(`${i} Thành tích mới: ${n}`)}pfSave()}
