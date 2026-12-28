/* =====================================================================
   site.js : thanh menu, chân trang và thanh tư vấn cho TOÀN BỘ website PAD Interior
   Sửa menu hoặc thông tin liên hệ ở phần CONFIG bên dưới, cả website sẽ đổi theo.
   ===================================================================== */
(function(){
  var C={
    logo:'images/PADLOGO.png',               // ảnh logo (để trống '' thì hiện chữ PAD INTERIOR)
    tagline:'Sản xuất và thi công nội thất gỗ',
    hotline:'0988.011.110',                    // số hiển thị
    hotlineRaw:'0988011110',                   // số dùng để gọi (không dấu chấm)
    zalo:'0988011110',                         // số Zalo (để trống '' nếu không dùng)
    email:'',                                  // ví dụ 'lienhe@padinterior.vn' (để trống thì không hiện)
    factory:'Bà Nà, Đà Nẵng',                  // địa chỉ nhà máy (để trống thì không hiện)
    address:'',                                // địa chỉ văn phòng (để trống thì không hiện)
    fanpage:'',                                // link fanpage (để trống thì không hiện)
    /* Menu: t = tên hiển thị, h = đường dẫn, m = các địa chỉ của trang đó (để tô sáng mục đang xem).
       Khi trang riêng đã sẵn sàng, đổi h:'/#quy-trinh' thành h:'/quy-trinh.html'. */
       menu:[
      {t:'Trang chủ',h:'/',m:['/','/index.html']},
      {t:'Giới thiệu',h:'/ve-pad.html',m:['/ve-pad','/ve-pad.html']},
      {t:'Dự án',h:'/du-an.html',m:['/du-an','/du-an.html']},
      {t:'Quy trình',h:'/quy-trinh.html',m:['/quy-trinh','/quy-trinh.html']}
    ],
    cta:{t:'Nhận tư vấn',h:'/#tu-van'}
  };
  var X=window.PAD_CONFIG||{};for(var k in X)C[k]=X[k];

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var path=(window.PAD_PATH||location.pathname).replace(/\/+$/,'')||'/';
  function on(it){return it.m.indexOf(path)>-1}
  function links(cls){return C.menu.map(function(it){return '<a href="'+esc(it.h)+'"'+(on(it)?' class="on" aria-current="page"':'')+'>'+esc(it.t)+'</a>'}).join('')}
  function list(){return C.menu.map(function(it){return '<li><a href="'+esc(it.h)+'"'+(on(it)?' class="on"':'')+'>'+esc(it.t)+'</a></li>'}).join('')}
  var logo=C.logo?'<img src="'+esc(C.logo)+'" alt="PAD Interior" onerror="this.outerHTML=\'<span class=tlogo>PAD INTERIOR</span>\'">':'<span class="tlogo">PAD INTERIOR</span>';

  var HEADER='<header><div class="wrap"><a class="logo" href="/" aria-label="PAD Interior, về trang chủ">'+logo+'</a>'+
    '<nav aria-label="Menu chính">'+links()+'<a class="tel" href="'+esc(C.cta.h)+'">'+esc(C.cta.t)+'</a></nav>'+
    '<button class="burger" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button></div></header>'+
    '<div class="mnav" id="mnav" aria-hidden="true"><ul>'+list()+'</ul><div class="mn-ft"><a class="mn-cta" href="'+esc(C.cta.h)+'">'+esc(C.cta.t)+'</a><a class="mn-tel" href="tel:'+esc(C.hotlineRaw)+'">Hotline '+esc(C.hotline)+'</a></div></div>';

  var contact='<li>Hotline: <a href="tel:'+esc(C.hotlineRaw)+'">'+esc(C.hotline)+'</a></li>';
  if(C.zalo)contact+='<li>Zalo: <a href="https://zalo.me/'+esc(C.zalo)+'" target="_blank" rel="noopener">'+esc(C.hotline)+'</a></li>';
  if(C.email)contact+='<li>Email: <a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a></li>';
  if(C.address)contact+='<li>Văn phòng: '+esc(C.address)+'</li>';
  if(C.factory)contact+='<li>Nhà máy: '+esc(C.factory)+'</li>';
  if(C.fanpage)contact+='<li>Fanpage: <a href="'+esc(C.fanpage)+'" target="_blank" rel="noopener">Facebook PAD Interior</a></li>';

  var FOOTER='<footer id="site-footer"><div class="ft"><div class="brand">'+(C.logo?'<img src="'+esc(C.logo)+'" alt="PAD Interior" onerror="this.remove()">':'')+
    '<p class="tg">'+esc(C.tagline)+'</p><p class="mt">MANUFACTURING | CONSTRUCTION</p></div>'+
    '<div><h4>Khám phá</h4><ul>'+C.menu.map(function(it){return '<li><a href="'+esc(it.h)+'">'+esc(it.t)+'</a></li>'}).join('')+'</ul></div>'+
    '<div><h4>Liên hệ</h4><ul>'+contact+'</ul></div></div>'+
    '<div class="fb"><span>© PAD Interior. All Rights Reserved</span><span>10 YEARS OF DEVELOPMENT</span></div></footer>';

  var BAR='<div class="bar"><a href="'+esc(C.cta.h)+'">'+esc(C.cta.t)+'</a><a href="tel:'+esc(C.hotlineRaw)+'">Gọi ngay</a></div>';

  function run(){
    var h=document.querySelector('header');if(h)h.remove();
    var f=document.querySelector('footer');if(f)f.remove();
    var b=document.querySelector('.bar');if(b)b.remove();
    document.body.insertAdjacentHTML('afterbegin',HEADER);
    document.body.insertAdjacentHTML('beforeend',FOOTER+BAR);
    var bt=document.querySelector('.burger'),mn=document.getElementById('mnav');
    function set(o){bt.setAttribute('aria-expanded',o);bt.setAttribute('aria-label',o?'Đóng menu':'Mở menu');mn.classList.toggle('on',o);mn.setAttribute('aria-hidden',!o);document.documentElement.classList.toggle('mn-open',o)}
    bt.addEventListener('click',function(){set(bt.getAttribute('aria-expanded')!=='true')});
    mn.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)});
  }
  /* Gọi chatbot cho mọi trang */
  var cb=document.createElement('script');cb.src='/chat.js';document.head.appendChild(cb);

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* Nút lên đầu trang */
(function(){
  function tao(){
    var s=document.createElement('style');
    s.textContent='#len-dau{position:fixed;right:16px;bottom:24px;z-index:38;width:42px;height:42px;padding:0;border-radius:50%;border:1px solid rgba(109,9,9,.18);background:rgba(251,248,243,.88);cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.12);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}#len-dau::before{content:"";display:block;width:10px;height:10px;margin:4px auto 0;border-top:1.5px solid #6D0909;border-left:1.5px solid #6D0909;transform:rotate(45deg)}#len-dau.hien{opacity:.85;visibility:visible}#len-dau:hover{opacity:1}html #pc{bottom:78px}@media(max-width:700px){#len-dau{bottom:84px}html #pc{bottom:138px}html #pcw{max-height:calc(100vh - 290px)}}';
    document.head.appendChild(s);
    var b=document.createElement('button');
      b.id='len-dau';b.type='button';b.setAttribute('aria-label','Lên đầu trang');
    b.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
    document.body.appendChild(b);
    window.addEventListener('scroll',function(){b.classList.toggle('hien',window.scrollY>500)},{passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tao);else tao();
})();
/* Logo trên tab trình duyệt */
(function(){
  [].forEach.call(document.querySelectorAll('link[rel~="icon"]'),function(x){x.remove()});
  var l=document.createElement('link');
  l.rel='icon';l.type='image/png';l.href='/images/PADLOGO_LOGOMARK.png';
  document.head.appendChild(l);
})();
header .logo img{height:46px !important;width:auto;transform:scale(3.6);transform-origin:left center}
