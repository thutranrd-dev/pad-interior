/* chat.js : chatbot hỗ trợ cho TOÀN BỘ website PAD Interior.
   Sửa câu trả lời ở phần KB, sửa từ khóa ở phần RX. */
(function(){
var ENDPOINT='https://script.google.com/macros/s/AKfycbyIZ8tykxJC8EH89hq6o2x3PPCbXeCj8Uats-TeB3H5WDGeSiIcI0qX6Ulcz3vSExW8Lg/exec';
var HOT='0988.011.110';

/* ===== CÂU TRẢ LỜI ===== */
var KB={
giaiphap:'PAD sản xuất và thi công nội thất gỗ cho căn hộ, nhà phố, biệt thự, khách sạn và villa nghỉ dưỡng, từ hạng mục riêng lẻ đến cả không gian. Công trình của bạn thuộc loại nào?',
quy:'PAD làm việc theo 8 bước: tiếp nhận nhu cầu, trao đổi quy trình và chi phí, lên mặt bằng bố trí, phối cảnh 3D, bóc tách kỹ thuật, báo giá chi tiết, sản xuất – thi công – lắp đặt, nghiệm thu – bàn giao – bảo hành.',
time:'Tiến độ tùy quy mô và hạng mục, được thống nhất với bạn trước khi làm. Bạn cho PAD biết loại công trình và diện tích để đội ngũ tư vấn sát hơn nhé.',
gia:'PAD báo giá chi tiết theo từng hạng mục, sau khi có mặt bằng, phối cảnh và bản vẽ kỹ thuật. Thay đổi nào ảnh hưởng chi phí đều được thống nhất trước khi làm.',
xuong:'PAD có 10 năm phát triển, nhà máy 2.600m² tại Bà Nà, Đà Nẵng và hơn 60 nhân sự, chủ động từ sản xuất đến lắp đặt.',
duan:'Bạn xem các công trình ở mục "Dự án" trên thanh menu nhé. PAD cũng có thể gửi dự án gần với nhu cầu của bạn.',
vatlieu:'PAD dùng gỗ công nghiệp kèm vật liệu phủ bề mặt, gỗ tự nhiên, phụ kiện và giải pháp kết cấu. Chủng loại cụ thể được chọn theo không gian, công năng và ngân sách.',
baohanh:'Công trình được kiểm tra trước khi nghiệm thu, bàn giao và được bảo hành theo thỏa thuận. Điều khoản chi tiết sẽ trao đổi khi tư vấn.',
lienhe:'Bạn gọi hoặc nhắn Zalo '+HOT+'. Nhà máy PAD ở Bà Nà, Đà Nẵng. Bạn cũng có thể nhắn số điện thoại vào đây để PAD gọi lại.'
};
var LABEL={giaiphap:'Giải pháp',quy:'Quy trình',time:'Thời gian thi công',gia:'Báo giá',xuong:'Năng lực xưởng',duan:'Dự án đã làm',vatlieu:'Vật liệu',baohanh:'Bảo hành',lienhe:'Liên hệ'};
/* Gợi ý câu hỏi tiếp theo */
var NEXT={giaiphap:['duan','gia'],quy:['time','gia'],time:['quy','gia'],gia:['vatlieu','quy'],xuong:['duan','vatlieu'],duan:['gia','giaiphap'],vatlieu:['gia','baohanh'],baohanh:['quy','lienhe'],lienhe:['giaiphap','duan']};
/* ===== TỪ KHÓA (viết không dấu) ===== */
var RX={
giaiphap:/giai phap|dich vu|lam gi|nhan lam|thiet ke|noi that|tu bep|tu (quan )?ao|giuong|ke tivi/,
quy:/quy trinh|cac buoc|lam the nao|bat dau/,
time:/bao lau|thoi gian|tien do|may ngay|may thang|khi nao xong/,
gia:/\bgia\b(?! dinh)|chi phi|bao nhieu tien|ngan sach|bao gia|het bao nhieu|dat khong|re khong/,
xuong:/xuong|nha may|nang luc|nhan su|kinh nghiem|uy tin/,
duan:/du an|cong trinh da|mau|portfolio|hinh anh/,
vatlieu:/vat lieu|\bgo\b|mdf|mfc|laminate|veneer|acrylic|phu kien|chong am|moi mot/,
baohanh:/bao hanh|nghiem thu|ban giao|sua chua|bi hong/,
lienhe:/lien he|hotline|dia chi|o dau|so dien thoai|\bsdt\b|zalo|email/
};
var TYPES=[[/can ho|chung cu/,'Căn hộ'],[/nha pho|nha ong/,'Nhà phố'],[/biet thu/,'Biệt thự'],[/khach san|villa|resort|homestay/,'Khách sạn / Villa'],[/van phong|quan|shop|cua hang/,'Công trình khác']];

var css='#pc{position:fixed;right:16px;bottom:24px;z-index:45;font-family:var(--body,sans-serif)}@media(max-width:700px){#pc{bottom:84px}}'+
'#pcb{background:#6D0909;color:#fff;border:2px solid #DACBB6;border-radius:30px;padding:13px 20px;font:700 13px var(--head,sans-serif);letter-spacing:.06em;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3)}'+
'#pct,#pcw{position:absolute;right:0;bottom:56px;background:#fff;color:#171717;box-shadow:0 10px 36px rgba(0,0,0,.3)}#pct{width:220px;padding:12px 15px;font-size:14px;border-radius:16px 16px 4px 16px;cursor:pointer}'+
'#pcw{width:350px;max-width:calc(100vw - 32px);height:480px;max-height:calc(100vh - 230px);border-radius:20px;overflow:hidden;display:flex;flex-direction:column}#pcw[hidden],#pct[hidden]{display:none}'+
'#pc .h{background:#6D0909;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;font:700 14px var(--head,sans-serif)}#pc .h button{background:none;border:0;color:#fff;font-size:24px;cursor:pointer}'+
'#pcm{flex:1;overflow-y:auto;padding:14px;background:#F6F1E9}#pc .m{width:fit-content;max-width:86%;padding:10px 14px;margin-bottom:10px;font-size:14px;line-height:1.55;white-space:pre-line;border-radius:18px}#pc .b{background:#fff;border:1px solid #e4dccf}#pc .u{background:#6D0909;color:#fff;margin-left:auto}'+
'#pcq{padding:4px 12px 8px;display:flex;flex-wrap:wrap;gap:6px;background:#F6F1E9;max-height:130px;overflow-y:auto}#pcq button{background:#fff;color:#6D0909;border:1.5px solid #6D0909;padding:7px 13px;font-size:13px;border-radius:18px;cursor:pointer;font-family:inherit}'+
'#pcf{display:flex;border-top:1px solid #e4dccf}#pci{flex:1;min-width:0;border:0;padding:14px 16px;font-size:16px;font-family:inherit;background:#fff;color:#171717}#pcf button{background:#DACBB6;color:#171717;border:0;padding:0 16px;font-weight:700;cursor:pointer}';

function start(){
var old=document.getElementById('pc');if(old)old.remove();   /* bỏ chatbot cũ nếu trang còn */
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.body.insertAdjacentHTML('beforeend','<div id="pc"><div id="pct" hidden>Xin chào 👋 Bạn cần PAD hỗ trợ gì không ạ?</div><div id="pcw" hidden><div class="h"><span>Hỗ trợ khách hàng</span><button id="pcx" type="button" aria-label="Đóng">×</button></div><div id="pcm" aria-live="polite"></div><div id="pcq"></div><form id="pcf"><input id="pci" placeholder="Nhập câu hỏi hoặc số điện thoại..." autocomplete="off"><button>Gửi</button></form></div><button id="pcb" type="button">💬 HỖ TRỢ</button></div>');
var $=function(i){return document.getElementById(i)},M=$('pcm'),Q=$('pcq'),I=$('pci'),W=$('pcw'),T=$('pct');
var step=null,lead={},started=false,queue=Promise.resolve();
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function later(f){queue=queue.then(f)}
function down(){M.scrollTop=M.scrollHeight}
function add(t,me){var d=document.createElement('div');d.className='m '+(me?'u':'b');d.textContent=t;M.appendChild(d);down();return d}
function bot(t){later(function(){Q.innerHTML='';var d=add('...');return new Promise(function(r){setTimeout(function(){d.textContent=t;down();r()},Math.min(1200,400+t.length*3))})})}
function chips(a){later(function(){Q.innerHTML='';a.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=function(){add(x[0],1);x[1]()};Q.appendChild(b)});down()})}
function topic(k){return [LABEL[k],function(){answer([k])}]}
var LEAD=['Gọi lại tư vấn cho tôi',function(){askName()}];
function menu(k){chips((k?NEXT[k]:['giaiphap','quy','gia','vatlieu','duan','baohanh']).map(topic).concat([LEAD]))}
function answer(ks){ks.forEach(function(k){bot(KB[k])});menu(ks[ks.length-1])}
function askName(){step='name';bot('Cho PAD xin họ và tên của bạn nhé?');chips([['Để sau',cancel]])}
function cancel(){step=null;bot('Dạ được. Bạn cần hỏi thêm gì cứ nhắn nhé.');menu()}
function next(){ /* chỉ hỏi những gì còn thiếu */
  if(!lead.name)return askName();
  if(!lead.phone){step='phone';bot('Chào '+lead.name+'! Số điện thoại để PAD liên hệ là gì ạ?');return chips([['Để sau',cancel]])}
  if(!lead.type){step='type';bot('Bạn cần nội thất cho loại công trình nào?');return chips(TYPES.map(function(t){return [t[1],function(){lead.type=t[1];next()}]}))}
  if(!lead.area){step='area';bot('Diện tích khoảng bao nhiêu ạ?');return chips([['Chưa xác định',function(){lead.area='Chưa xác định';next()}]])}
  send();
}
function fail(){bot('Chưa gửi được thông tin. Bạn vui lòng gọi hotline '+HOT+' nhé.');menu()}
function send(){step=null;bot('Đang gửi thông tin...');
  fetch(ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({name:lead.name,phone:lead.phone,type:lead.type,area:lead.area,hp:'',page:location.href,ref:'chatbot'})})
  .then(function(){bot('Cảm ơn '+lead.name+'! PAD đã nhận thông tin ('+[lead.type,lead.area,lead.phone].join(', ')+') và sẽ liên hệ sớm.');menu()}).catch(fail)}
var hist=[];
function askAI(t,ks){
  hist.push({role:'user',content:t});hist=hist.slice(-5);
  Q.innerHTML='';var d=add('...');
  fetch('https://pad-bot.pad-interior.workers.dev',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist})})
  .then(function(r){return r.json()}).then(function(x){if(!x.reply)throw 0;d.textContent=x.reply;down();hist.push({role:'assistant',content:x.reply});menu(ks[0])})
  .catch(function(){d.remove();if(ks.length)return answer(ks);bot('Quý khách vui lòng để lại số điện thoại hoặc gọi hotline '+HOT+' để PAD hỗ trợ ạ.');menu()});
}
   function handle(t){
  var n=norm(t),found=false;
  if(/^(huy|thoi|de sau|khong can)\b/.test(n)&&step)return cancel();
  /* tự nhặt số điện thoại, diện tích, loại công trình trong câu */
  var p=(t.match(/(\+84|0)(?:[\s.\-]?\d){8,10}/)||[])[0];
  if(p){lead.phone=p.replace(/[^\d+]/g,'');found=true}
  var a=n.match(/(\d{2,4})\s*(m2|m²|met)/);if(a){lead.area=a[1]+'m²';found=true}
  TYPES.forEach(function(x){if(x[0].test(n)&&step!=='name'){lead.type=x[1];found=true}});
  var ks=Object.keys(RX).filter(function(k){return RX[k].test(n)}).slice(0,2);
  var asking=/\?|bao nhieu|bao lau|the nao|o dau|la gi|duoc khong|co .+ khong/.test(n);
  if(p&&!asking){var ten=t.replace(p,' ').replace(/tên( mình| tôi| em)?( là)?|(mình|tôi|em) là|số điện thoại|sđt|sdt|số/gi,' ').replace(/[,.:;\-]/g,' ').replace(/\s+/g,' ').trim();
  if(/^\p{L}+( \p{L}+){0,3}$/u.test(ten)&&!/(^| )(của|tôi|mình|đây|là|cần|muốn|gọi|tư|nhà|cho)( |$)/i.test(ten)){lead.name=ten;return next()}}
  if(step&&asking){ks.length?ks.forEach(function(k){bot(KB[k])}):bot('Câu này đội ngũ PAD sẽ trả lời bạn trực tiếp.');return next()}
  if(step==='name'){if(p){bot('PAD đã ghi số của bạn. Cho mình xin tên nhé?');return}lead.name=t;return next()}
  if(step==='phone'){if(!p){bot('Số điện thoại chưa đúng, bạn nhập lại giúp mình nhé.');return}return next()}
  if(step==='type'){lead.type=lead.type||t;return next()}
  if(step==='area'){lead.area=lead.area||t;return next()}
  if(p){bot('PAD đã ghi số '+lead.phone+'.');return next()}
  if(/tu van|goi lai|goi cho|dang ky|de lai/.test(n))return next();
    return askAI(t,ks);
      if(ks.length)return answer(ks);
  if(found){bot('PAD đã ghi nhận'+(lead.type?': '+lead.type:'')+(lead.area?', '+lead.area:'')+'. Bạn muốn được gọi lại để tư vấn và báo giá không?');return chips([LEAD,topic('gia'),topic('quy')])}
  if(/^(xin chao|chao|hello|hi|alo)\b/.test(n)){bot('Xin chào! Bạn đang chuẩn bị làm nội thất cho công trình nào ạ?');return menu()}
  if(/cam on|thank/.test(n)){bot('PAD cảm ơn bạn! Cần gì bạn cứ nhắn nhé.');return menu()}
  bot('Câu này mình chưa có thông tin chính xác. Bạn nhắn số điện thoại để đội ngũ PAD gọi lại, hoặc gọi hotline '+HOT+' nhé.');menu();
}
function open(){T.hidden=true;W.hidden=false;if(!started){started=true;bot('PAD Interior xin kính chào Quý khách. Quý khách đang quan tâm đến giải pháp nội thất cho công trình nào ạ?');menu()}}
$('pcb').onclick=function(){W.hidden?open():(W.hidden=true)};
$('pcx').onclick=function(){W.hidden=true};T.onclick=open;
$('pcf').onsubmit=function(e){e.preventDefault();var t=I.value.trim();if(!t)return;I.value='';add(t,1);handle(t)};
setTimeout(function(){if(W.hidden&&!started)T.hidden=false},4000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
