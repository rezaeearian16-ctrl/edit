(function(){

var VER='2.70';
var AS=window.__AS||{};AS.ic_bars_s='/assets/img/ui_v360/icon_goldbar_v360_anim.webp?v=360';AS.ic_bars_l='/assets/img/ui_v360/icon_goldbar_v360_anim.webp?v=360';
var R=[{t:'b',v:5,i:'ic_bars_s'},{t:'b',v:10,i:'ic_bars_s'},{t:'p',v:'bronze'},{t:'b',v:15,i:'ic_bars_s'},{t:'b',v:25,i:'ic_bars_s'},{t:'b',v:35,i:'ic_bars_s'},{t:'b',v:50,i:'ic_bars_s'}];
var PN={bronze:'صندوق برنزی',silver:'صندوق نقره‌ای',gold:'صندوق طلایی'},PC={bronze:10,silver:20,gold:35};
function st(){var L=S.login||(S.login={last:'',n:0});var can=L.last!==new Date().toDateString();return{L:L,can:can,idx:can?L.n%7:(L.n+6)%7}}
function lab(r){return r.t==='b'?fa(r.v)+' شمش':PN[r.v]+(r.b?' + '+fa(r.b)+' شمش':'')}
function art(r){if(r.i&&AS[r.i])return '<img class="dl-img" alt="" src="'+AS[r.i]+'">';if(r.t==='b')return '<i class="ic ic-bar"></i>';return '<div class="pack '+r.v+'"></div>'}
function p2(x){return (x<10?'0':'')+x}
function left(){var n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),s=Math.max(0,Math.floor((m-n)/1000));return fa(p2(Math.floor(s/3600))+':'+p2(Math.floor(s%3600/60))+':'+p2(s%60))}
function dot(){var s=st(),d=document.getElementById('dayDot');if(d)d.style.display=s.can?'':'none';S.dailyClaimed=!s.can}
function grant(r){var msg=lab(r);if(r.t==='b')S.player.bars=(Number(S.player.bars)||0)+r.v;else{var i=slotFree();if(i>=0)slotSet(i,{type:r.v,start:null});else{S.player.bars=(Number(S.player.bars)||0)+PC[r.v];msg=fa(PC[r.v])+' شمش'+(r.b?' + '+fa(r.b)+' شمش':'')+' (اسلات و انبار صندوق پر بود)'}if(r.b)S.player.bars=(Number(S.player.bars)||0)+r.b}return msg}
function openDaily(auto){if(document.querySelector('.ovl .dl7'))return;
 var m=overlay('<div class="modal dl7 dl7-v347" dir="rtl">'+X+
  '<div class="dl-hd dl-hd-v347">'+
    '<div class="dl-pill">★ تدارکات روزانه ستاد فرماندهی ★</div>'+
    '<div class="dl-ttl">جوایز ورود روزانه</div>'+
    '<p>هر روز به ستاد سر بزن و شمش طلا و صندوق تدارکات بگیر · جایزهٔ ویژهٔ روز هفتم: <b>۵۰ شمش طلا</b></p>'+
    '<div class="dl-prog-wrap"><span id="dlStepTxt"></span><div class="dl-prog-bar"><i id="dlProgFill"></i></div></div>'+
  '</div>'+
  '<div class="dl-grid dl-grid-v347"></div>'+
  '<div class="dl-ft dl-ft-v347"></div>'+
  '<div class="dl-note">جایزهٔ هر روز رأس ساعت ۰۰:۰۰ باز می‌شود و نیازی به ورود پی‌درپی نیست.</div>'+
 '</div>',{onclose:function(){dot();if(auto)setTimeout(verNote,400)}});
 var g=m.el.querySelector('.dl-grid'),ft=m.el.querySelector('.dl-ft'),stTxt=m.el.querySelector('#dlStepTxt'),pFill=m.el.querySelector('#dlProgFill');
 function draw(){var s=st();
  var claimedCnt=s.can?s.idx:(s.idx+1);
  if(stTxt)stTxt.textContent='پیشرفت هفته: '+fa(claimedCnt)+' از ۷ روز';
  if(pFill)pFill.style.width=Math.round((claimedCnt/7)*100)+'%';
  g.innerHTML=R.map(function(r,k){
    var done=k<s.idx||(!s.can&&k===s.idx),today=s.can&&k===s.idx,big=k===6;
    return '<div class="dl-d'+(done?' done':'')+(today?' today':'')+(big?' big':'')+'">'+
      '<div class="dl-top"><span class="dl-n">روز '+fa(k+1)+'</span>'+(today?'<em class="dl-tag">امروز</em>':(big?'<em class="dl-tag grand">جایزه بزرگ</em>':''))+'</div>'+
      '<div class="dl-a">'+art(r)+'</div>'+
      '<div class="dl-info"><b>'+lab(r)+'</b>'+(big?'<small>پاداش ویژه پایان هفته</small>':'')+'</div>'+
      (done?'<i class="dl-ok" title="دریافت شد">✓</i>':'')+
    '</div>';
  }).join('');
  ft.innerHTML=s.can
    ?'<button class="dl-claim dl-claim-v347" data-get>🎁 دریافت جایزهٔ روز '+fa(s.idx+1)+'</button>'
    :'<div class="dl-tm dl-tm-v347"><span>جایزهٔ بعدی تا</span><b class="dl-cd">'+left()+'</b></div><button class="dl-claim off" data-close>بستن</button>';
  var b=ft.querySelector('[data-get]');
  if(b)b.onclick=function(){
    var s2=st();if(!s2.can)return;
    var msg=grant(R[s2.idx]);s2.L.last=new Date().toDateString();s2.L.n++;S.dailyClaimed=true;save();try{if(typeof fetch==='function')fetch('/api/daily/claim',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}'}).catch(function(){});}catch(_e){}
    try{sfx('coin')}catch(e){}
    toast('جایزهٔ روز '+fa(s2.idx+1)+': '+msg);
    if(window.__showRewardPop)window.__showRewardPop({badge:'ورود روزانه · روز '+fa(s2.idx+1),title:'جایزهٔ روزانه دریافت شد!',items:[{ico:art(R[s2.idx]),label:msg}]});
    try{renderTop()}catch(e){}try{renderSlots()}catch(e){}try{renderDays()}catch(e){}
    dot();draw();
    var c=g.children[s2.idx];if(c)c.classList.add('pop');
  };
 }
 draw();
 var iv=setInterval(function(){if(!document.body.contains(m.el))return clearInterval(iv);var c=m.el.querySelector('.dl-cd');if(c)c.textContent=left();if(st().can&&!m.el.querySelector('[data-get]'))draw()},1000);
}
window.openDaily=openDaily;
function verNote(){try{if(S.seenVer===VER)return;if(document.querySelector('.ovl'))return void setTimeout(verNote,1500);var n=(GAME.news||[])[0];S.seenVer=VER;save();if(!n)return;
 overlay('<div class="modal vn">'+X+'<span class="vn-tag">نسخهٔ تازه</span><h3>ستاد جنگ · نسخهٔ '+esc(n[0])+'</h3><ul>'+String(n[1]).split('؛').map(function(t){t=t.trim();return t?'<li>'+esc(t)+'</li>':''}).join('')+'</ul><button class="dl-claim off" data-close>بزن بریم!</button></div>')}catch(e){}}
function waitOpen(){if(document.querySelector('.ovl'))return void setTimeout(waitOpen,1200);if(st().can)openDaily(true);else verNote()}
var _rt=window.renderTop;if(_rt)window.renderTop=function(){var r=_rt.apply(this,arguments);try{if(GAME.avatar&&S.cos.eq.avatar==='a_soldier'){var a=document.getElementById('avatar');if(a&&!a.querySelector('img'))a.innerHTML='<img alt="" src="'+GAME.avatar+'">'}}catch(e){}return r};
var btn=document.getElementById('dayBtn');if(btn)btn.onclick=function(){try{sfx('click')}catch(e){}openDaily()};
dot();setTimeout(waitOpen,1400);
})();