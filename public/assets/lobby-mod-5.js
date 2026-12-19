
(function(){
'use strict';
var DAY=864e5;
if(!S.shop)S.shop={first:{},bought:{}};
var BARS=[{b:80,t:49000,tag:''},{b:500,t:249000,tag:'+۱۰٪ هدیه'},{b:1200,t:499000,tag:'محبوب'},{b:2500,t:899000,tag:'+۲۰٪ هدیه'},{b:6500,t:1999000,tag:'بهترین ارزش'}];
var BUN=[{id:'b1',n:'بستهٔ شروع',old:159000,t:79000,off:50,once:1,give:{bars:350,packs:['gold']}},{id:'b2',n:'بستهٔ فرمانده',old:399000,t:249000,off:37,once:0,give:{bars:1400,packs:['legendary']}},{id:'b3',n:'بستهٔ هفته',old:249000,t:149000,off:40,once:0,give:{bars:700,packs:['silver','silver']}}];
var RP={legendary:400,epic:150,rare:60,common:25};
var PKN={bronze:'صندوق برنزی',silver:'صندوق نقره‌ای',gold:'صندوق طلایی',legendary:'صندوق افسانه‌ای'};
var PKC={bronze:'#b0753e',silver:'#aeb6bd',gold:'#e0b54a',legendary:'#c86bf0'};
var RC={common:'#8f969c',rare:'#4d8fd6',epic:'#a26bd8',legendary:'#e6b23c'},RN={common:'معمولی',rare:'نادر',epic:'حماسی',legendary:'افسانه‌ای'};
var IC_SVG={special:'M12 2l2.6 6.3 6.9.5-5.3 4.4 1.7 6.7L12 16.3 6.1 19.9l1.7-6.7L2.5 8.8l6.9-.5z',pack:'M5 8l7-4 7 4v8l-7 4-7-4zM5 8l7 4 7-4M12 12v8',gens:'M12 3l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V6h4z',bars:'M4 17l3-9h10l3 9H4zm4-9l1.5-3h5L16 8H8z',style:'M12 3a9 9 0 1 0 0 18c1.2 0 1.6-.9 1.2-1.8-.5-1-.1-2.2 1.2-2.2H17a4 4 0 0 0 4-4c0-5-4-10-9-10zM7.5 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM10 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM15 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'};
function svg(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
function midnight(){var d=new Date();d.setHours(24,0,0,0);return d.getTime()}
function slotPack(type){var i=slotFree();if(i>=0){slotSet(i,{type:type,start:null});return true}S.player.bars=(Number(S.player.bars)||0)+40;return false}
function giveBundle(g){var extra=0;S.player.bars=(Number(S.player.bars)||0)+(g.bars||0);(g.packs||[]).forEach(function(t){if(!slotPack(t))extra+=40});return extra}
function payDialog(title,lines,price,ok){var m=overlay('<div class="modal" style="width:min(420px,100%)">'+X+'<h3>'+title+'</h3><div style="margin:6px 0;font-size:14px">'+lines.map(function(l){return '<div>'+l+'</div>'}).join('')+'</div><p style="font-size:20px;font-weight:800;color:var(--gold-hi);margin:8px 0">'+num(price)+' تومان</p><p style="font-size:12px;color:var(--muted)">'+(parent.SETAD_API?'پرداخت امن از درگاه بانکی؛ بعد از پرداخت، خرید خودکار به حسابت اضافه می‌شود.':'نسخهٔ آزمایشی: بدون سرور، آیتم بدون هزینه اضافه می‌شود.')+'</p><div style="display:flex;gap:8px;margin-top:10px"><button class="s3-buy" id="payOk">تأیید پرداخت</button><button class="gbtn" id="payNo">انصراف</button></div></div>');m.el.querySelector('#payNo').onclick=function(){m.close()};m.el.querySelector('#payOk').onclick=function(){if(window.__payGo&&window.__payGo(window.__payKey,m))return;m.close();ok()}}
function burst(txt){var p='',n=22;for(var i=0;i<n*2;i++){var a=Math.PI*i/n,r=i%2?43:50;p+=(i?'L':'M')+(50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1)}return '<div class="burst"><svg viewBox="0 0 100 100"><path d="'+p+'Z" fill="#c8202a"/><circle cx="50" cy="50" r="35" fill="#2c3e45"/><circle cx="50" cy="50" r="30" fill="#f4f0e6"/></svg><b>'+txt+'</b></div>'}
function ideoK(g){return ({DE:'fas',IT:'fas',JP:'fas',FI:'fas',SU:'com',CN:'com',YU:'com'})[g.country]||'dem'}
function gArt(g){return g.img?'<img src="'+g.img+'" alt="">':portrait(g)}
function oddsOf(type){var P=PACKS[type],t={};P.cards.forEach(function(w){for(var r in w)t[r]=Math.max(t[r]||0,w[r])});return Object.keys(t).sort(function(a,b){return RORD[a]-RORD[b]}).map(function(r){return '<i style="--rc:'+RC[r]+'">'+RN[r]+' '+fa(String(t[r]).replace('.','٫'))+'٪</i>'}).join('')}
var TABS=[['special','ویژه و تخفیف‌ها'],['pack','صندوق‌ها'],['bars','شمش']];
var ITEMCAT={};
openShop=function(tab){
 var cur=(tab==='gems'||tab==='coins'||tab==='bars')?'bars':(tab==='items'?'pack':(TABS.some(function(t){return t[0]===tab})?tab:'special')),gf='all';
 var m=overlay('<div class="s3 shop-v57" role="dialog" aria-label="فروشگاه"><div class="s3-h"><div class="s57-brand"><span class="s57-crest v360-shop-crest"><img alt="" src="/assets/img/ui_v360/ev_shop_crest_v360.webp?v=360"></span><div><h3>فروشگاه ستاد</h3><small>تدارکات فرماندهی، صندوق‌های نبرد و منابع</small></div></div><div class="s3-bal" id="s3bal"></div><button class="s3-x" data-close aria-label="بستن"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button></div><div class="s3-tabs" id="s3tabs"></div><div class="s3-b" id="s3b"></div></div>',{onclose:function(){renderTop();renderSlots();try{renderBpPanel();renderChat()}catch(e){}}});
 var bal=m.el.querySelector('#s3bal'),tabs=m.el.querySelector('#s3tabs'),body=m.el.querySelector('#s3b');
 function drawBal(){bal.innerHTML='<span><i class="ic ic-bar"></i>'+num(S.player.bars||0)+' شمش</span>'}
 function drawTabs(){tabs.innerHTML=TABS.map(function(t){return '<button class="s3-tab'+(t[0]===cur?' on':'')+'" data-t="'+t[0]+'">'+svg(IC_SVG[t[0]])+t[1]+'</button>'}).join('')}
 function secSpecial(){
  var t=today(),end=midnight()-now();
  var hero=BUN.slice().sort(function(a,b){return b.off-a.off}).filter(function(b){return !(b.once?S.shop.bought[b.id]:S.shop.bought[b.id]===t)})[0]||BUN[1];
  var others=BUN.filter(function(b){return b!==hero});
  var done=function(b){return b.once?!!S.shop.bought[b.id]:S.shop.bought[b.id]===t};
  var li=function(b){return '<li><i class="ic ic-bar"></i>'+num(b.give.bars)+' شمش</li><li>'+b.give.packs.map(function(k){return '<span class="pack '+k+'"></span>'}).join('')+b.give.packs.map(function(k){return PKN[k]}).join(' + ')+'</li>'};
  var packs3=hero.give.packs.concat(['gold','silver']).slice(0,3);
  var wf=S.wheel&&S.wheel.day===today()?S.wheel.free:1;
  var h='<div class="s57-topgrid">'+
    '<div class="s3-hero"><span class="s57-offtag">−'+fa(hero.off)+'٪ تخفیف ویژه</span><div class="art"><div class="s57-glow"></div>'+packs3.map(function(k){return '<span class="pack '+k+'"></span>'}).join('')+'</div><div class="txt"><span class="tag">پیشنهاد ویژهٔ امروز</span><h5>'+hero.n+'</h5><ul>'+li(hero)+'</ul><div class="row"><button class="s3-buy" data-bun="'+hero.id+'"'+(done(hero)?' disabled':'')+'>'+(done(hero)?'خریده شد':num(hero.t)+' تومان')+'</button><span class="s3-old">'+num(hero.old)+' تومان</span><span class="cd">⏱ '+dhm(end)+'</span></div></div></div>'+
    '<div class="s3-wheel" data-wheel="1"><div class="s57-wh-top"><span class="wi"></span><div><span class="s57-wtag">شانس روزانه</span><h5>گردونهٔ شانس ستاد</h5></div></div><p>'+(wf?'یک چرخش رایگان امروز آماده است! صندوق‌ها مستقیم به اسلات نبرد می‌روند.':'چرخش رایگان بعدی تا <b data-whcd=t>۰۰:۰۰:۰۰</b> · هر چرخش ۶۰ شمش')+'</p><button class="s3-buy'+(wf?' free':'')+'" data-wheel="1">'+(wf?'✦ چرخش رایگان':'بچرخان')+'</button></div>'+
  '</div>';
  var d=t,leg=S.offLeg!==d,coin=S.offCoin!==d,free=S.packDay!==d,gem=S.gemDay!==d;
  var b=function(ok,k,txt,cls){return ok?'<button class="s3-buy'+(cls||'')+'" data-off="'+k+'">'+txt+'</button>':'<button class="s3-buy" disabled>فردا دوباره</button>'};
  h+='<div class="s3-sec"><h4>پیشنهادهای روزانه</h4><small>هر روز تازه می‌شود</small><span class="cd">'+dhm(end)+'</span></div><div class="s3-days">'+
   '<div class="s3-day"><span class="s3-rib">−۳۰٪</span><div class="pv"><span class="pack legendary"></span></div><b>صندوق افسانه‌ای</b><small><span class="s3-old">۲۰۰ شمش</span></small>'+b(leg,'leg','<i class="ic ic-bar"></i> ۱۴۰')+'</div>'+
   '<div class="s3-day"><span class="s3-rib g">رایگان</span><div class="pv"><span class="pack free"></span></div><b>صندوق روزانه</b><small>هر روز یک بار</small>'+b(free,'free','رایگان',' free')+'</div>'+
   '<div class="s3-day"><span class="s3-rib">−۲۵٪</span><div class="pv"><span class="pack gold"></span></div><b>صندوق طلایی</b><small><span class="s3-old">۶۰ شمش</span></small>'+b(coin,'gold','<i class="ic ic-bar"></i> ۴۵')+'</div>'+
   '<div class="s3-day"><span class="s3-rib g">رایگان</span><div class="pv"><i class="ic ic-bar"></i></div><b>۲۰ شمش</b><small>شمش رایگان روزانه</small>'+b(gem,'bar','بگیر',' free')+'</div></div>';
  h+='<div class="s3-sec"><h4>بسته‌های تخفیف‌دار</h4><small>شمش و صندوق با هم</small></div><div class="s3-buns">'+others.map(function(x){return '<div class="s3-bun"><span class="s3-rib">'+fa(x.off)+'٪ تخفیف</span><div class="pv">'+x.give.packs.map(function(k){return '<span class="pack '+k+'"></span>'}).join('')+'</div><div><h5>'+x.n+'</h5><ul>'+li(x)+'</ul><div class="row"><button class="s3-buy" data-bun="'+x.id+'"'+(done(x)?' disabled':'')+'>'+(done(x)?(x.once?'خریده شد':'امروز خریدی'):num(x.t)+' تومان')+'</button><span class="s3-old">'+num(x.old)+'</span></div></div></div>'}).join('')+'</div>';
  return h;
 }
 function secPacks(){
  var h='<div class="s3-sec"><h4>صندوق‌های نبرد</h4><small>همان لحظه باز می‌شوند · تضمین افسانه‌ای هم حساب می‌شود</small></div><div class="s3-packs">';
  SHOP_PACKS.forEach(function(it){
   var used=it.free?S.packDay===today():it.daily?S.legDay===today():false;
   var price=it.free?'رایگان':'<i class="ic ic-bar"></i> '+fa(it.b||0);
   h+='<div class="s3-pk" style="--pc:'+PKC[it.type]+'">'+(it.free?'<span class="s3-rib g">رایگان</span>':it.daily?'<span class="s3-rib y">روزی یک بار</span>':'')+'<span class="pack '+it.type+'"></span><b>'+(it.n||PKN[it.type])+'</b><small>'+(it.sub||PACKS[it.type].desc)+'</small><div class="odds">'+oddsOf(it.type)+'</div><button class="s3-buy'+(it.free?' free':'')+'" data-pk="'+it.id+'"'+(used?' disabled':'')+'>'+(used?'فردا دوباره':price)+'</button></div>'});
  return h+'</div><p class="s3-note">شمش پول واقعی نیست و با بازی کردن جمع می‌شود: نبرد، مأموریت‌ها، جایزهٔ ورود، بتل پس و شمش رایگان روزانه.</p>';
 }
 function secGens(){
  var dayIdx=GENERALS.length?Math.floor(Date.now()/DAY)%GENERALS.length:0,dg=GENERALS[dayIdx]||null;
  var list=GENERALS.filter(function(g){return !g.bpOnly}).sort(function(a,b){return b.ovr-a.ovr}).filter(function(g){if(gf==='new')return !S.coll[g.id];if(gf==='fas'||gf==='dem'||gf==='com')return ideoK(g)===gf;if(RC[gf])return g.rarity===gf;return true});
  var chips=[['all','همه'],['new','ندارم'],['legendary','افسانه‌ای'],['epic','حماسی'],['rare','نادر'],['fas','فاشیست'],['dem','دموکرات'],['com','کمونیست']].map(function(c){return '<button class="s3-chip'+(gf===c[0]?' on':'')+'" data-gf="'+c[0]+'">'+c[1]+'</button>'}).join('');
  var priceOf=function(g){var base=RP[g.rarity]||6000;return g.id===dg.id?Math.round(base*.6/100)*100:base};
  var tile=function(g){var c=S.coll[g.id],base=RP[g.rarity]||6000,p=priceOf(g),deal=g.id===dg.id;return '<div class="s3-g'+(deal?' deal':'')+'" style="--rc:'+RC[g.rarity]+'"><div class="ph" data-gid="'+g.id+'"><span class="fl">'+(FLAG[g.country]||'')+'</span><span class="ovr">'+fa(g.ovr)+'</span>'+gArt(g)+'<span class="rar">'+RN[g.rarity]+'</span></div><div class="bd"><b>'+g.name+'</b><small>'+(g.nick||'')+'</small><span class="own">'+(c?'داری · سطح '+fa(c.lv+1):'')+'</span>'+(c?'<button class="s3-buy" disabled style="filter:none;background:#2a3020;color:#c9f0a8;border-color:#4f9a32">✓ داری</button>':'<button class="s3-buy" data-gen="'+g.id+'" data-p="'+p+'"><i class="ic ic-bar"></i>'+(deal?'<span class="s3-old">'+num(base)+'</span> ':'')+num(p)+'</button>')+'</div></div>'};
  var feat='<div class="s3-feat"><div class="s3-g deal" style="--rc:'+RC[dg.rarity]+'"><div class="ph"><span class="fl">'+(FLAG[dg.country]||'')+'</span><span class="ovr">'+fa(dg.ovr)+'</span>'+gArt(dg)+'<span class="rar">'+RN[dg.rarity]+'</span></div></div><div><span class="s3-rib" style="position:static;display:inline-block">ژنرال امروز · ۴۰٪ تخفیف</span><h5>'+dg.name+'</h5><p>'+(dg.nick||'')+' · قدرت '+fa(dg.ovr)+(S.coll[dg.id]?' · این ژنرال را داری':'')+'</p><button class="s3-buy" data-gen="'+dg.id+'" data-p="'+priceOf(dg)+'"><i class="ic ic-bar"></i><span class="s3-old">'+num(RP[dg.rarity]||6000)+'</span> '+num(priceOf(dg))+'</button></div></div>';
  return feat+'<div class="s3-flt">'+chips+'</div><div class="s3-gens">'+list.map(tile).join('')+'</div>';
 }
 var BAR_TIER_IMG=["/assets/img/goldbar_pack_80.webp","/assets/img/goldbar_pack_500.webp","/assets/img/goldbar_pack_1200.webp","/assets/img/goldbar_pack_2500.webp","/assets/img/goldbar_pack_6500.webp"];
 function secBars(){return '<div class="s3-sec"><h4>بسته‌های شمش طلا</h4><small>شمش برای صندوق‌ها، کارت‌های رویداد، گردونه و بتل‌پس</small></div><div class="s3-cur">'+BARS.map(function(x,i){var first=!S.shop.first['b'+i];var isHot=(x.tag==='محبوب'||x.tag==='بهترین ارزش');return '<div class="s3-c'+(isHot?' hot':'')+'">'+(first?'<span class="s3-rib g">۲× اولین خرید</span>':x.tag?'<span class="s3-rib y">'+x.tag+'</span>':'')+'<div class="pv"><img alt="شمش طلا" src="'+(BAR_TIER_IMG[i]||BAR_TIER_IMG[0])+'"></div><b>'+num(x.b)+' شمش</b><small>'+(first?'اولین خرید: '+num(x.b*2)+' شمش':'هر شمش ≈ '+fa(Math.round(x.t/x.b))+' تومان')+'</small><button class="s3-buy" data-bar="'+i+'">'+num(x.t)+' تومان</button></div>'}).join('')+'</div><p class="s3-note">خریدها در نسخهٔ آزمایشی شبیه‌سازی می‌شوند و وجهی کسر نمی‌شود.</p>'}
 function draw(){drawBal();drawTabs();
  if(cur==='special')body.innerHTML=secSpecial();else if(cur==='pack')body.innerHTML=secPacks();else if(cur==='bars')body.innerHTML=secBars();else body.innerHTML=secSpecial();}
 function refresh(){renderTop();draw()}
 tabs.onclick=function(e){var b=e.target.closest('.s3-tab');if(!b)return;cur=b.dataset.t;try{sfx('tick')}catch(x){}draw();body.scrollTop=0};
 body.addEventListener('click',async function(e){
  var P=S.player,t=today(),el;
  if(e.target.closest('[data-wheel]')){m.close();if(window.openWheel)window.openWheel();return}
  if((el=e.target.closest('[data-pk]'))){var it=SHOP_PACKS.filter(function(x){return x.id===el.dataset.pk})[0];if(!it)return;
   if(it.free){if(S.packDay===t)return;S.packDay=t}
   else if(it.b){if((P.bars||0)<it.b)return toast('شمش کافی نداری. '+fa(it.b)+' شمش لازم است.',true);if(it.daily){if(S.legDay===t)return;S.legDay=t}P.bars-=it.b}
   var r=api.rollPack(it.type);save();renderTop();await openingFlow(r,true);refresh();return}
  if((el=e.target.closest('[data-gen]'))){var g=GENERALS.filter(function(x){return x.id===el.dataset.gen})[0],price=+el.dataset.p;if(S.coll[g.id]){toast('این ژنرال را داری.');return}if((P.bars||0)<price){toast('شمش کافی نداری. '+num(price)+' شمش لازم است.',true);return}P.bars-=price;S.coll[g.id]={lv:0,sh:0};save();sfx('coin');toast('«'+g.name+'» به ژنرال‌هایت اضافه شد.');refresh();return}
  if((el=e.target.closest('[data-bar]'))){var i=+el.dataset.bar,x=BARS[i],first=!S.shop.first['b'+i],amt=x.b*(first?2:1);(window.__payKey='bar'+i,payDialog)('خرید '+num(x.b)+' شمش',['<i class="ic ic-bar" style="width:20px;height:20px;vertical-align:middle"></i> '+num(amt)+' شمش'+(first?' (اولین خرید دو برابر)':'')],x.t,function(){P.bars=(Number(P.bars)||0)+amt;S.shop.first['b'+i]=1;save();sfx('coin');toast(num(amt)+' شمش به حسابت اضافه شد.');refresh()});return}
  if((el=e.target.closest('[data-bun]'))){var bn=BUN.filter(function(z){return z.id===el.dataset.bun})[0];(window.__payKey=bn.id,payDialog)(bn.n,[num(bn.give.bars)+' شمش',bn.give.packs.map(function(k){return PKN[k]}).join(' + ')],bn.t,function(){var ex=giveBundle(bn.give);S.shop.bought[bn.id]=bn.once?1:t;save();renderSlots();sfx('coin');toast('«'+bn.n+'» فعال شد'+(ex?' (اسلات‌ها پر بود، '+fa(ex)+' شمش به‌جای پک)':'')+'.');refresh()});return}
  if((el=e.target.closest('[data-off]'))){var k=el.dataset.off;
   if(k==='leg'){if((P.bars||0)<140){toast('شمش کافی نداری. ۱۴۰ شمش لازم است.',true);return}P.bars-=140;S.offLeg=t;var r1=api.rollPack('legendary');save();renderTop();await openingFlow(r1,true);refresh();return}
   if(k==='free'){S.packDay=t;var r2=api.rollPack('bronze');save();renderTop();await openingFlow(r2,true);refresh();return}
   if(k==='gold'){if((P.bars||0)<45){toast('شمش کافی نداری. ۴۵ شمش لازم است.',true);return}P.bars-=45;S.offCoin=t;var r3=api.rollPack('gold');save();renderTop();await openingFlow(r3,true);refresh();return}
   if(k==='bar'){S.gemDay=t;P.bars=(Number(P.bars)||0)+20;save();sfx('coin');toast('۲۰ شمش رایگان گرفتی.');refresh();return}}
 });
 draw();
};
})();
