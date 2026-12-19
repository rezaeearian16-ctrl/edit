
(function(){
'use strict';
var DAY=864e5;
var SEG=[
 {k:'bars',v:10,w:31,c:'#3a5a8a'},
 {k:'pack',v:'bronze',w:25,c:'#7a3a2a'},
 {k:'bars',v:20,w:16,c:'#2a6a5a'},
 {k:'bars',v:35,w:11,c:'#5a3a7a'},
 {k:'pack',v:'silver',w:8.5,c:'#3a5a8a'},
 {k:'bars',v:60,w:3.5,c:'#7a3a2a'},
 {k:'pack',v:'gold',w:2.5,c:'#2a6a5a'},
 {k:'bars',v:100,w:1.5,c:'#5a3a7a'},
 {k:'pack',v:'legendary',w:0.7,c:'#8a2a3a'},
 {k:'card',v:'jackpot',w:0.3,c:'#b8861a'}
];
var COST1=60,COST10=540,PITY=80;
var PKN={bronze:'صندوق برنزی',silver:'صندوق نقره‌ای',gold:'صندوق طلایی',legendary:'صندوق افسانه‌ای'};
function st(){if(!S.wheel)S.wheel={day:'',free:0,pity:0,spins:0};var t=today();if(S.wheel.day!==t){S.wheel.day=t;S.wheel.free=1;save()}return S.wheel}
function jackGen(){var L=GENERALS.filter(function(g){return g.rarity==='epic'&&!g.bpOnly&&!g.theme});if(!L.length)L=GENERALS;var dy=Math.floor(Date.now()/DAY);return L.length?L[dy%L.length]:null}
function gimg(g){return g.img||''}
function gface(g,cls){return g.img?'<span class="'+cls+'" style="background-image:url('+g.img+')"></span>':'<span class="'+cls+' pf">'+portrait(g)+'</span>'}
function label(s){return s.k==='bars'?fa(s.v)+' شمش':s.k==='pack'?PKN[s.v]:'ژنرال افسانه‌ای'}
function slabel(s){return s.k==='bars'?fa(s.v)+' شمش':s.k==='pack'?({bronze:'برنزی',silver:'نقره‌ای',gold:'طلایی',legendary:'افسانه‌ای'}[s.v]||'صندوق'):'ژنرال ★'}
function icon(s){if(s.k==='bars')return '<i class="ic ic-bar"></i>';if(s.k==='pack')return '<span class="pack '+s.v+'"></span>';return gface(jackGen(),'gcard-mini')}
function pick(){var w=st();if(w.pity+1>=PITY)return SEG.length-1;var tot=0;SEG.forEach(function(s){tot+=s.w});var r=Math.random()*tot;for(var i=0;i<SEG.length;i++){r-=SEG[i].w;if(r<0)return i}return 0}
function wheelPutPack(type){
 if(!Array.isArray(S.slots))S.slots=[null,null,null,null];
 var idx=typeof slotFree==='function'?slotFree():S.slots.findIndex(function(x){return !x});
 if(idx>=0){
  if(idx===9999){
   S.vault=S.vault||[];S.vault.push(type);
   return {dest:'vault',txt:'به انبار صندوق رفت'};
  }
  S.slots[idx]={type:type,start:null};
  return {dest:'slot',txt:'به صندوق‌های نبرد اضافه شد'};
 }
 S.player.bars=(Number(S.player.bars)||0)+40;
 return {dest:'bars',txt:'انبار پر بود · +۴۰ شمش'};
}
function grant(i,silent){
 var s=SEG[i],w=st();w.spins++;if(s.k==='card')w.pity=0;else w.pity++;
 var info={dest:'',txt:''};
 if(s.k==='bars'){S.player.bars=(Number(S.player.bars)||0)+s.v;info={dest:'bars',txt:'به شمش اضافه شد'}}
 else if(s.k==='pack'){info=wheelPutPack(s.v)}
 else if(s.k==='card'){var g=jackGen(),c=g&&S.coll[g.id];if(g){if(c){hgDup(g.id);info={dest:'card',txt:'تکراری · شمش و کارت SBC'}}else{S.coll[g.id]={lv:0,sh:0};info={dest:'card',txt:'به کلکسیون ژنرال‌ها رفت'}}}}
 save();
 try{renderTop()}catch(e){}
 try{renderSlots()}catch(e){}
 try{if(typeof vaultLabel==='function')vaultLabel()}catch(e){}
 try{if(window.__collRedraw)window.__collRedraw()}catch(e){}
 try{if(window.__dock)window.__dock()}catch(e){}
 return info;
}
var openW=null,refreshUi=null,cdFree=null;
function two(n){return n<10?'0'+n:''+n}
function cdTick(){var n=new Date(),e=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),sec=Math.max(0,Math.floor((e-n)/1000)),t=fa(two(Math.floor(sec/3600))+':'+two(Math.floor(sec%3600/60))+':'+two(sec%60)),w=st();
 document.querySelectorAll('[data-whcd]').forEach(function(el){el.textContent=(el.getAttribute('data-whcd')==='f'&&w.free)?'چرخش رایگان آماده!':t});
 var c=document.querySelector('.wh-cd .cdr');if(c)c.style.setProperty('--p',((86400-sec)/864).toFixed(2));
 if(cdFree!==null&&cdFree!==w.free){fab();if(refreshUi)refreshUi()}cdFree=w.free}
function cdRender(el,w){var f=!!w.free,c=el.querySelector('#whCd');
 if(c){c.className='wh-cd'+(f?' ok':'');c.innerHTML='<div class="cdr"></div><div class="cdt"><small>'+(f?'چرخش رایگانِ امروز آماده است · ریست روزانه تا':'چرخش رایگان بعدی تا')+'</small><b data-whcd="t">۰۰:۰۰:۰۰</b></div>'}
 var hb=el.querySelector('.wh-hub');if(hb)hb.classList.toggle('ready',f);cdTick()}
function openWheel(){
 if(openW&&openW.el&&openW.el.isConnected)return;openW=null;var w=st(),n=SEG.length,sa=360/n;
 var grad=SEG.map(function(s,i){return s.c+' '+(i*sa)+'deg '+((i+1)*sa)+'deg'}).join(',');
 var segs=SEG.map(function(s,i){return '<div class="wh-seg" style="transform:rotate('+(i*sa+sa/2)+'deg)"><div class="it">'+icon(s)+'<b>'+slabel(s)+'</b></div></div>'}).join('');
 var bulbs='';for(var b=0;b<20;b++){var a=b/20*Math.PI*2;bulbs+='<i style="transform:translate('+(Math.cos(a)*48.6).toFixed(2)+'cqw,'+(Math.sin(a)*48.6).toFixed(2)+'cqw)"></i>'}
 var g=jackGen();
 var m=overlay('<div class="whw" role="dialog" aria-label="گردونه شانس"><button class="wx" data-close aria-label="بستن"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button>'+
  '<div class="wh-l"><div class="wh-ring" id="whRing" style="container-type:inline-size"><div class="bulbs">'+bulbs+'</div><img class="wh-ptr" alt="" src="'+window.__SI.ptr+'">'+
  '<div class="wh-disc" id="whDisc" style="background:conic-gradient('+grad+')"><div style="position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.18) 0 .6deg,transparent .6deg '+sa+'deg),radial-gradient(circle,transparent 30%,rgba(0,0,0,.35) 100%)"></div>'+segs+'</div><div class="wh-win" id="whWin"></div><div class="wh-hub">چرخ</div></div></div>'+
  '<div class="wh-r"><h3>گردونهٔ شانس</h3><p class="sub">گردونه را بچرخان و جایزه بگیر: شمش، صندوق‌ها و ژنرال طلایی روزانه (هر ۲۴ ساعت عوض می‌شود). هر ۲۴ ساعت یک چرخش رایگان داری.</p>'+
  '<div class="wh-jack wh-jack-v233" data-wh-gen="'+(g?g.id:'')+'" role="button" tabindex="0" title="کلیک برای مشاهده جزئیات کامل کارت"><div class="wh-jcard">'+(g&&typeof cardHTML==='function'?cardHTML(g,{level:0}):gface(g,'gc'))+'</div><div class="wh-jinfo"><b>جایزهٔ بزرگ امروز: '+(g?g.name:'')+'</b><small>'+(g&&g.nick?g.nick+' · ':'')+'اوورال '+fa(g?g.ovr:0)+' · تعویض هر ۲۴ ساعت</small><span class="wh-jhint">کلیک برای مشاهده کارت و قدرت‌ها</span></div></div>'+
  '<div class="wh-pity" id="whPity"></div><div class="wh-cd" id="whCd"></div><div class="wh-btns" id="whBtns"></div>'+
  '<details class="wh-odds"><summary>شانس جایزه‌ها</summary>'+(function(){var t=0;SEG.forEach(function(s){t+=s.w});return SEG.map(function(s){return label(s)+': '+fa((s.w/t*100).toFixed(1).replace('.','٫'))+'٪'}).join(' · ')})()+' · هر '+fa(PITY)+' چرخش، ژنرال افسانه‌ای تضمینی است.</details></div></div>',{onclose:function(){openW=null;refreshUi=null;fab();try{renderTop();renderSlots();if(typeof vaultLabel==='function')vaultLabel()}catch(x){}}});
 openW=m;
 var jbox=m.el.querySelector('.wh-jack-v233');
 if(jbox){jbox.addEventListener('click',function(){var gid=jbox.dataset.whGen;if(gid&&typeof openDetail==='function'){try{sfx('tick')}catch(_){}openDetail(gid);}});}
 var disc=m.el.querySelector('#whDisc'),ring=m.el.querySelector('#whRing'),rot=0,busy=false;
 function ui(){var w=st();cdRender(m.el,w);m.el.querySelector('#whPity').innerHTML='<small>تا ژنرال افسانه‌ای تضمینی: '+fa(PITY-w.pity)+' چرخش</small><div class="bar"><i style="width:'+(w.pity/PITY*100).toFixed(1)+'%"></i></div>';
  m.el.querySelector('#whBtns').innerHTML=(w.free?'<button class="wh-btn free" data-s="free">چرخش رایگان امروز</button>':'')+'<button class="wh-btn" data-s="1">۱ چرخش<small><i class="ic ic-bar"></i>'+fa(COST1)+'</small></button><button class="wh-btn ten" data-s="10">۱۰ چرخش<small><i class="ic ic-bar"></i>'+fa(COST10)+' (۱۰٪ تخفیف)</small></button>'}
 function spinTo(i){return new Promise(function(res){var sa=360/n,target=360-(i*sa+sa/2)+(Math.random()-.5)*sa*.6;var cur=((rot%360)+360)%360;rot+=360*6+((target-cur+360)%360);ring.classList.add('spin');disc.style.transition='transform 4.6s cubic-bezier(.12,.6,.12,1)';disc.style.transform='rotate('+rot+'deg)';try{sfx('tick')}catch(e){}
  var ptr=ring.querySelector('.wh-ptr'),stop=false,tot=0,lastK=null,lastT=0;
  function ang(){try{var mm=new DOMMatrix(getComputedStyle(disc).transform);return Math.atan2(mm.b,mm.a)*180/Math.PI}catch(e){return 0}}
  var a0=ang(),prev=a0;
  function loop(){if(stop)return;var a=ang(),d=a-prev;if(d<-180)d+=360;if(d>180)d-=360;tot+=d;prev=a;var k=Math.floor((a0+tot)/sa);
   if(lastK!==null&&k!==lastK){var now=performance.now();try{if(ptr&&ptr.animate)ptr.animate([{transform:'rotate(0deg)'},{transform:'rotate(-24deg)',offset:.3},{transform:'rotate(0deg)'}],{duration:140,easing:'ease-out'})}catch(e){}if(now-lastT>70){lastT=now;try{sfx('tick')}catch(e){}}}
   lastK=k;requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  setTimeout(function(){stop=true;ring.classList.remove('spin');res()},4700)})}
 function show(list,metas){var box=document.createElement('div');box.className='wh-res';box.innerHTML='<div class="box"><h4>'+(list.length>1?'جایزه‌های تو':'جایزهٔ تو')+'</h4><div class="grid">'+list.map(function(i,k){var s=SEG[i],mt=(metas&&metas[k])||{};return '<div class="cell'+(s.k==='card'?' jp':'')+(s.k==='pack'?' is-pk':'')+'" style="animation-delay:'+(k*.08)+'s">'+icon(s)+'<b>'+label(s)+'</b>'+(mt.txt?'<em class="wh-dest '+(mt.dest||'')+'">✓ '+mt.txt+'</em>':'')+'</div>'}).join('')+'</div><button class="wh-btn" style="width:100%">دریافت و بستن</button></div>';m.el.querySelector('.whw').appendChild(box);return new Promise(function(r){box.querySelector('button').onclick=function(){box.remove();r()}})}
 m.el.querySelector('#whBtns').addEventListener('click',async function(e){var b=e.target.closest('[data-s]');if(!b||busy)return;var k=b.dataset.s,w=st(),P=S.player;
  if(k==='free'){if(!w.free)return;w.free=0;save()}
  else{var cost=k==='10'?COST10:COST1;if((P.bars||0)<cost){try{sfx('warn')}catch(x){}toast('شمش کافی نداری؛ '+fa(cost-(P.bars||0))+' شمش دیگر لازم است.',true);return}P.bars-=cost;save();try{renderTop()}catch(x){}}
  busy=true;m.el.querySelectorAll('.wh-btn').forEach(function(x){x.disabled=true});
  var cnt=k==='10'?10:1,res=[],metas=[],slotAdded=0,vaultAdded=0;
  for(var q=0;q<cnt;q++){var idx=pick();res.push(idx);var mt=grant(idx);metas.push(mt);if(mt&&mt.dest==='slot')slotAdded++;else if(mt&&mt.dest==='vault')vaultAdded++}
  var best=res.slice().sort(function(a,b){return b-a})[0];
  await spinTo(cnt>1?best:res[0]);var wn=m.el.querySelector('#whWin');if(wn){wn.classList.add('on');setTimeout(function(){wn.classList.remove('on')},1700)}
  if(SEG[best].k==='card'||SEG[best].v==='legendary'){try{sfx('league')}catch(x){}}else try{sfx('coin')}catch(x){}
  await show(res,metas);
  if(slotAdded||vaultAdded){toast((slotAdded?fa(slotAdded)+' صندوق به صندوق‌های نبرد اضافه شد':'')+(slotAdded&&vaultAdded?' · ':'')+(vaultAdded?fa(vaultAdded)+' صندوق به انبار صندوق رفت':''))}
  try{renderTop();renderSlots();if(typeof vaultLabel==='function')vaultLabel()}catch(x){}
  busy=false;ui()});
 refreshUi=function(){if(!busy)ui()};ui();m.el.querySelector('.wh-hub').addEventListener('click',function(){var b=m.el.querySelector('[data-s="free"]');if(b)b.click()});
}
window.openWheel=openWheel;
function fab(){var b=document.getElementById('whFab');if(!b){b=document.createElement('button');b.id='whFab';b.type='button';b.setAttribute('aria-label','گردونه شانس');b.innerHTML='<span class="wi"></span><span class="lbl"><b>گردونهٔ شانس</b><small data-whcd="f">۰۰:۰۰:۰۰</small></span>';b.onclick=openWheel;document.body.appendChild(b)}
 var d=b.querySelector('.dot');if(st().free){if(!d){d=document.createElement('i');d.className='dot';b.appendChild(d)}}else if(d)d.remove()}
if(window.name!=='pfonly'){fab();cdTick();setInterval(fab,60000);setInterval(cdTick,1000)}
})();
