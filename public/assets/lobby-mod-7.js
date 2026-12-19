
(function(){
'use strict';
if(window.name==='pfonly')return;
var DAY=864e5;
var XS='<svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg>';
function win(title,body,cls){var m=overlay('<div class="xw '+(cls||'')+'" role="dialog" aria-label="'+title+'"><div class="xw-h"><h3>'+title+'</h3><button class="xx" data-close aria-label="بستن">'+XS+'</button></div><div class="xw-b"></div></div>',{onclose:function(){try{renderTop();renderSlots()}catch(e){}dock()}});m.b=m.el.querySelector('.xw-b');return m}
function pS(){return (typeof GAME!=='undefined'&&GAME.stats)||{}}
function face(g){return g.img?'<img alt="" src="'+g.img+'">':portrait(g)}
var RC={common:'#8f969c',rare:'#4d8fd6',epic:'#a26bd8',legendary:'#e6b23c'};
function slotPack(type){var i=slotFree();if(i>=0){slotSet(i,{type:type,start:null});return ''}S.player.bars=(Number(S.player.bars)||0)+40;return ' (اسلات‌ها پر بود؛ ۴۰ شمش به‌جایش)'}
function giveCard(g){var c=S.coll[g.id];if(c){hgDup(g.id)}else S.coll[g.id]={lv:0,sh:0}}
var IC={cst:'M4 20h16M7 20v-7M12 20V5M17 20v-10',camp:'M4 20V5l8-2 8 2v15M8 9h8M8 13h8M8 17h5',clan:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',season:'M12 3l2.6 6.3 6.9.5-5.3 4.4 1.7 6.7L12 16.3l-5.9 3.6 1.7-6.7-5.3-4.4 6.9-.5z',fire:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 1-1-2 0-3 0-4z'};
function sv(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'}
 
function isWE(){return false;}
if(isWE()){var t0=today();if(S.weFree!==t0){S.weFree=t0;try{if(!S.wheel)S.wheel={day:t0,free:1,pity:0,spins:0};if(S.wheel.day!==t0){S.wheel.day=t0;S.wheel.free=1}S.wheel.free+=1}catch(e){}save()}
 var _mr=api.matchResult;api.matchResult=function(){var r=_mr.apply(api,arguments);if(r&&r.bars){S.player.bars=(Number(S.player.bars)||0)+r.bars+10;r.bars*=2;save()}return r}}
function openWE(){ var m=win('عملیات آخر هفته ×۲','','se-win we-win we-v56'); var end=new Date();end.setHours(24,0,0,0);if(new Date().getDay()===4)end=new Date(end.getTime()+DAY); function p2(v){return fa((v<10?'0':'')+v)} m.b.innerHTML='<div class="we we56">'+  '<div class="we56-hero">'+    '<div class="we56-embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>'+    '<div class="we56-med"><div class="we56-ring"></div><div class="we56-core"><b>×۲</b><span>DOUBLE</span></div></div>'+    '<div class="we56-tt">'+      '<div class="we56-badges"><span class="we-live"><i></i>زنده · پنجشنبه و جمعه</span><span class="we56-tag">⚡ پاداش ویژهٔ نبرد</span></div>'+      '<h4>عملیات آخر هفتهٔ طلایی!</h4>'+      '<p>۴۸ ساعت آتشباران پاداش دو برابر؛ هر نبردی که ببری، شمش دو برابر و پاداش اضافه می‌گیری و هر روز یک چرخش رایگان اضافه در گردونه داری.</p>'+    '</div>'+  '</div>'+  '<div class="we56-cd">'+    '<div class="we56-cdh"><span>زمان باقی‌مانده تا پایان آخر هفته</span><em class="we56-on">● فعال در همهٔ نبردها</em></div>'+    '<div class="we56-clock">'+      '<div class="we56-box"><b id="weD">۰۰</b><span>روز</span></div><i class="we56-sep">:</i>'+      '<div class="we56-box"><b id="weH">۰۰</b><span>ساعت</span></div><i class="we56-sep">:</i>'+      '<div class="we56-box"><b id="weM">۰۰</b><span>دقیقه</span></div><i class="we56-sep">:</i>'+      '<div class="we56-box sec"><b id="weS">۰۰</b><span>ثانیه</span></div>'+    '</div>'+    '<div class="we56-bar"><i id="weBar"></i></div>'+  '</div>'+  '<div class="we56-cards">'+    '<div class="we56-c c-gem"><span class="we56-pill">فعال ✓</span><div class="we56-ic"><i class="ic ic-bar"></i></div><div class="we56-cb"><b>شمش پایان نبرد ×۲</b><small>مقدار شمش دریافتی در پایان هر مچ به‌صورت خودکار دو برابر می‌شود.</small></div></div>'+    '<div class="we56-c c-coin"><span class="we56-pill">هر نبرد</span><div class="we56-ic"><i class="ic ic-bar"></i></div><div class="we56-cb"><b>پاداش +۱۰ شمش</b><small>علاوه بر غنیمت عادی، ۱۰ شمش اضافه برای هر نبرد ثبت می‌شود.</small></div></div>'+    '<div class="we56-c c-wheel"><span class="we56-pill">هدیه روزانه</span><div class="we56-ic"><span class="we-w"></span></div><div class="we56-cb"><b>چرخش رایگان اضافه</b><small>در هر روز آخر هفته یک شانس اضافه در گردونهٔ ستاد به حسابت می‌آید.</small></div></div>'+  '</div>'+  '<div class="we56-acts">'+    '<button type="button" class="we56-btn pri" data-play>⚔ ورود به نبرد با پاداش ×۲</button>'+    '<button type="button" class="we56-btn sec" data-w>🎡 رفتن به گردونهٔ شانس</button>'+  '</div>'+ '</div>'; function updClock(){  if(!m.b.isConnected)return false;  var rem=Math.max(0,end-now());  var dd=Math.floor(rem/DAY),hh=Math.floor(rem%DAY/36e5),mm=Math.floor(rem%36e5/6e4),ss=Math.floor(rem%6e4/1000);  var el=Math.max(0,Math.min(100,(1-rem/(2*DAY))*100));  var eD=m.b.querySelector('#weD'),eH=m.b.querySelector('#weH'),eM=m.b.querySelector('#weM'),eS=m.b.querySelector('#weS'),eB=m.b.querySelector('#weBar');  if(eD)eD.textContent=p2(dd);if(eH)eH.textContent=p2(hh);if(eM)eM.textContent=p2(mm);if(eS)eS.textContent=p2(ss);  if(eB)eB.style.width=el.toFixed(1)+'%';  return true; } updClock(); var iv=setInterval(function(){if(!updClock())clearInterval(iv)},1000); m.b.querySelector('[data-play]').onclick=function(){clearInterval(iv);m.close();if(window.openIdeoPick){window.openIdeoPick()}else if(typeof gameAct==='function'){gameAct('online')}}; m.b.querySelector('[data-w]').onclick=function(){clearInterval(iv);m.close();window.openWheel&&openWheel()};}
 
var CLANS=[{id:'k1',n:'گرگ‌های خاکستری',e:'گ',c:'#5a6a7a',m:28,s:18450},{id:'k2',n:'شیرهای صحرا',e:'ش',c:'#b8861a',m:24,s:16120},{id:'k3',n:'عقاب سرخ',e:'ع',c:'#a8322a',m:30,s:21400},{id:'k4',n:'لشکر آهن',e:'ل',c:'#4a5a3a',m:19,s:11980},{id:'k5',n:'ناوگان شمال',e:'ن',c:'#2a5a8a',m:22,s:14300},{id:'k6',n:'پلنگ‌های سیاه',e:'پ',c:'#2a2a2a',m:26,s:17760}];
var BN=['Reza_77','Shadow','Kian','AliReza','Soroush','Nima','Arya','Behrad','Pouya','Sina','Mahan','Daniel','Kasra','Omid','Parsa'];
var COLS=['#3a6aa8','#a8322a','#b8861a','#4a7a3a','#7a3aa8','#2a2a2a'];
function clanScore(cl){var wk=Math.floor(Date.now()/(7*DAY));return cl.s+((wk*97+cl.id.charCodeAt(1)*31)%2400)}
function openClan(){var m=win('کلن','');var cl=S.clan;
 function draw0(){cl=S.clan;if(!cl){m.b.innerHTML='<p class="xw-note" style="margin:0 2px 10px">به یک کلن بپیوند یا کلن خودت را بساز. اعضای کلن با هم صندوق هفتگی را پر می‌کنند و در جدول کلن‌ها رقابت می‌کنند.</p><div class="cl-join">'+CLANS.map(function(k){return '<div class="cl-j"><span class="cl-emb" style="--ec:'+k.c+'">'+k.e+'</span><div><b>'+k.n+'</b><small>'+fa(k.m)+' عضو · امتیاز '+num(clanScore(k))+'</small></div><button class="xbtn2 g" data-j="'+k.id+'">پیوستن</button></div>'}).join('')+'</div><div class="cl-new"><input id="clN" maxlength="20" placeholder="نام کلن تازه"><div class="cl-cols">'+COLS.map(function(c,i){return '<button style="background:'+c+'" data-col="'+c+'" class="'+(i?'':'on')+'" aria-label="رنگ"></button>'}).join('')+'</div><button class="xbtn2" data-new>ساختن · <i class="ic ic-bar"></i> ۱۵</button></div>';return}
  var w=(S.ev&&S.ev.w)||0,wk=Math.floor(Date.now()/(7*DAY)),mates=[];for(var i=0;i<9;i++)mates.push({n:BN[(wk+i+cl.n.length)%BN.length],v:((wk*13+i*37)%9)});mates.push({n:S.player.name,v:w,me:1});mates.sort(function(a,b){return b.v-a.v});
  var total=mates.reduce(function(a,b){return a+b.v},0),G3=[15,30,50];
  var board=CLANS.filter(function(k){return k.id!==cl.id}).map(function(k){return{n:k.n,s:clanScore(k)}});board.push({n:cl.n,s:9000+total*400,me:1});board.sort(function(a,b){return b.s-a.s});
  m.b.innerHTML='<div class="cl-head"><span class="cl-emb" style="--ec:'+cl.c+'">'+cl.e+'</span><div style="flex:1"><h4>'+esc(cl.n)+'</h4><small>'+fa(mates.length)+' عضو · رتبهٔ '+fa(board.findIndex(function(b){return b.me})+1)+' در جدول کلن‌ها</small></div><button class="xbtn2 r" data-leave>ترک کلن</button></div>'+
   '<div class="cl-grid"><div class="cl-box"><h5>صندوق هفتگی کلن · '+fa(total)+' پیروزی</h5><div class="cl-bar"><i style="width:'+Math.min(100,total/G3[2]*100)+'%"></i></div><div class="cl-chest">'+G3.map(function(g,i){var ok=total>=g,got=(S.clanGot||{})[wk+'_'+i];return '<div class="c'+(ok?' ok':'')+'"><span class="pack '+['silver','gold','legendary'][i]+'"></span><small>'+fa(g)+' پیروزی</small><br><button class="xbtn2" style="padding:5px 8px;font-size:12px" data-ch="'+i+'"'+(!ok||got?' disabled':'')+'>'+(got?'گرفتی':'بگیر')+'</button></div>'}).join('')+'</div></div>'+
   '<div class="cl-box"><h5>اعضا (پیروزی این هفته)</h5>'+mates.map(function(p,i){return '<div class="cl-row'+(p.me?' me':'')+'"><span class="r">'+fa(i+1)+'</span><span class="nm">'+esc(p.n)+'</span><b>'+fa(p.v)+'</b></div>'}).join('')+'</div>'+
   '<div class="cl-box" style="grid-column:1/-1"><h5>جدول کلن‌ها</h5>'+board.map(function(b,i){return '<div class="cl-row'+(b.me?' me':'')+'"><span class="r">'+fa(i+1)+'</span><span class="nm">'+esc(b.n)+'</span><b>'+num(b.s)+'</b></div>'}).join('')+'</div></div><p class="xw-note">پیروزی‌های تو در نبردها به صندوق کلن اضافه می‌شود.</p>'}
 var tab='war';
 function draw(){draw0();if(!S.clan)return;var hd=m.b.querySelector('.cl-head');if(!hd)return;var tb=document.createElement('div');tb.className='cw-tabs';tb.innerHTML='<button data-cwt="war" class="'+(tab==='war'?'on':'')+'"><img class="cw-ti" alt="" src="'+window.__SI.clan+'">جنگ کلن'+(cwClaimable()?'<i class="dot"></i>':'')+'</button><button data-cwt="home" class="'+(tab==='home'?'on':'')+'">صندوق و اعضا</button>';hd.parentNode.insertBefore(tb,hd.nextSibling);
  if(tab==='war'){m.b.querySelectorAll('.cl-grid,.xw-note').forEach(function(x){x.remove()});var w=document.createElement('div');w.className='cw';w.innerHTML=cwHTML(S.clan);tb.parentNode.insertBefore(w,tb.nextSibling)}}
 m.b.addEventListener('click',function(e){var b;
  if((b=e.target.closest('[data-cwt]'))){tab=b.dataset.cwt;try{sfx('tick')}catch(x){}draw();return}
  if((b=e.target.closest('[data-sec]'))){cwSt().sec=+b.dataset.sec;save();try{sfx('tick')}catch(x){}toast('امتیاز نبردهای بعدی‌ات به جبههٔ «'+CW_SEC[+b.dataset.sec]+'» می‌رود.');draw();return}
  if(e.target.closest('[data-cwclaim]')){cwClaim();draw();try{dock()}catch(x){}return}
  if((b=e.target.closest('[data-col]'))){m.b.querySelectorAll('[data-col]').forEach(function(x){x.classList.toggle('on',x===b)});return}
  if((b=e.target.closest('[data-j]'))){var k=CLANS.filter(function(q){return q.id===b.dataset.j})[0];S.clan={n:k.n,e:k.e,c:k.c,id:k.id};save();toast('به کلن «'+k.n+'» پیوستی.');draw();return}
  if(e.target.closest('[data-new]')){var n=(m.b.querySelector('#clN').value||'').trim();if(n.length<3)return toast('نام کلن حداقل ۳ حرف باشد.',true);if((S.player.bars||0)<15)return toast('۱۵ شمش لازم است.',true);S.player.bars-=15;var c=(m.b.querySelector('[data-col].on')||{}).dataset;S.clan={n:n,e:n[0],c:c?c.col:COLS[0],id:'me'};save();try{renderTop()}catch(x){}toast('کلن «'+n+'» ساخته شد.');draw();return}
  if(e.target.closest('[data-leave]')){S.clan=null;save();draw();return}
  if((b=e.target.closest('[data-ch]'))){var i=+b.dataset.ch,wk=Math.floor(Date.now()/(7*DAY));S.clanGot=S.clanGot||{};S.clanGot[wk+'_'+i]=1;var note=slotPack(['silver','gold','legendary'][i]);save();toast('صندوق کلن: '+['پک نقره‌ای','پک طلایی','پک افسانه‌ای'][i]+' به اسلات‌ها رفت'+note);draw();return}});
 draw()}
 
var CAL=[];for(var d=1;d<=30;d++){CAL.push(d===30?{k:'gen'}:d%7===0?{k:'pack',v:d===7?'legendary':d===14?'gold':d===21?'legendary':'gold'}:d%5===0?{k:'pack',v:'silver'}:d%3===0?{k:'bars',v:15+d}:{k:'bars',v:5+Math.round(d/2)})}
function calSt(){return S.cal||(S.cal={n:0,last:''})}
function calIcon(r){return r.k==='bars'?'<div class="ca-ico"><i class="ic ic-bar"></i></div><b>'+fa(r.v)+' شمش</b>':r.k==='pack'?'<div class="ca-ico"><span class="pack '+r.v+'"></span></div><b>'+({silver:'پک نقره‌ای',gold:'پک طلایی',legendary:'پک افسانه‌ای'})[r.v]+'</b>':'<div class="ca-ico ca-ico-gen"><span class="cal-v6">'+(typeof cardHTML==='function'&&GENERALS.length?cardHTML(GENERALS.filter(function(g){return g.id==='rundstedt'&&!g.theme&&!g.bpOnly})[0]||GENERALS.filter(function(g){return g.rarity==='epic'&&!g.theme&&!g.bpOnly})[0]||GENERALS[0]):'')+'</span></div><b>ژنرال طلایی</b>'}
function openCal(){var m=win('تقویم فرماندهی ۳۰ روزه','','se-win cal-win cal-v56');
 function draw(){var c=calSt(),can=c.last!==today()&&c.n<30;
  m.b.innerHTML='<div class="ca-pr"><div class="ca-pr-row"><b>روز '+fa(c.n)+' از ۳۰</b><small>روز ۷ و ۲۱ پک افسانه‌ای · روز ۳۰ ژنرال طلایی انتخابی</small></div><div class="ca-bar"><i style="width:'+(c.n/30*100).toFixed(1)+'%"></i></div></div><div class="ca-scroll"><div class="ca-grid">'+CAL.map(function(r,i){var isMs=(i+1)%7===0||i===29;return '<div class="ca'+(i<c.n?' done':'')+(i===c.n&&can?' today':'')+(isMs?' ms':'')+(r.k==='gen'?' ca-final':'')+'"><span class="dn">'+fa(i+1)+'</span>'+(isMs?'<span class="ca-star" title="جایزه ویژه">★</span>':'')+calIcon(r)+(i<c.n?'<em class="ck"></em>':'')+(i===c.n&&can?'<em class="td">امروز</em>':'')+'</div>'}).join('')+'</div><div id="gpk"></div></div><div class="ca-foot"><button class="xbtn2 g" data-cl'+(can?'':' disabled')+'>'+(c.n>=30?'تقویم کامل شد!':can?'دریافت جایزهٔ روز '+fa(c.n+1):'جایزه امروز دریافت شد · فردا بیا')+'</button></div>'}
 m.b.addEventListener('click',function(e){var b;
  if(e.target.closest('.ca-final')){try{sfx('tick')}catch(_){}var _cg=GENERALS.filter(function(g){return g.id==='rundstedt'&&!g.theme&&!g.bpOnly})[0]||GENERALS.filter(function(g){return g.rarity==='epic'&&!g.theme&&!g.bpOnly})[0]||GENERALS[0];if(_cg&&typeof openDetail==='function'){openDetail(_cg.id);}return;}
  if(e.target.closest('[data-cl]')){var c=calSt();if(c.last===today()||c.n>=30)return;var r=CAL[c.n];
   if(r.k==='gen'){var L=GENERALS.filter(function(g){return g.rarity==='legendary'&&!g.bpOnly});var L2=L.filter(function(g){return !S.coll[g.id]});if(L2.length)L=L2;m.b.querySelector('#gpk').innerHTML='<h4 style="margin:14px 2px 0;color:#f3e7c0">ژنرالت را انتخاب کن</h4><div class="gpick">'+L.map(function(g){return '<button data-g="'+g.id+'"><span class="ph">'+face(g)+'</span>'+g.name+'</button>'}).join('')+'</div>';return}
   c.n++;c.last=today();var note='';if(r.k==='bars')S.player.bars=(Number(S.player.bars)||0)+r.v;else note=slotPack(r.v);save();try{sfx('coin');renderTop();renderSlots()}catch(x){}toast('جایزهٔ روز '+fa(c.n)+' گرفته شد'+note);draw();dock();if(window.__showRewardPop){var _clb=r.k==='bars'?fa(r.v)+' شمش':'صندوق '+({silver:'نقره‌ای',gold:'طلایی',legendary:'افسانه‌ای',epic:'حماسی',rare:'کمیاب'}[r.v]||r.v);var _cico=r.k==='bars'?'<i class="ic ic-bar"></i>':r.k==='pack'?'<span class="pack '+r.v+'"></span>':'🎖';window.__showRewardPop({badge:'تقویم ۳۰ روزه · روز '+fa(c.n),title:'جایزهٔ تقویم ثبت شد!',sub:note?note.replace(/^\s*\((.*)\)\s*$/,'$1'):'به دارایی‌های ستاد اضافه شد',items:[{ico:_cico,label:_clb}]});}return}
  if((b=e.target.closest('[data-g]'))){var c2=calSt(),g=GENERALS.filter(function(q){return q.id===b.dataset.g})[0];giveCard(g);c2.n++;c2.last=today();save();try{sfx('league')}catch(x){}toast('«'+g.name+'» به ژنرال‌هایت اضافه شد!');draw();dock()}});
 draw()}
 
var SEAS=[{n:'استالینگراد',d:'زمستان ۱۹۴۲. شهر ویران، خیابان به خیابان. پاداش فصل: قاب «استالینگراد» و پک‌های افسانه‌ای.',c:'#3a4a5a'},{n:'نرماندی',d:'روز دی. فرود در ساحل و شکستن دیوار آتلانتیک.',c:'#3a5a6a'},{n:'العلمین',d:'صحرای مصر؛ رومل در برابر مونتگومری.',c:'#8a6a3a'},{n:'میدوی',d:'نبرد ناوهای هواپیمابر در اقیانوس.',c:'#2a4a7a'}];
var S0=new Date(2026,10,1).getTime(),SL=30*DAY;
function seasonNow(){var k=Math.max(0,Math.floor((Date.now()-S0)/SL));return{k:k,s:SEAS[k%SEAS.length],end:S0+(k+1)*SL}}
function openSeason(){var m=win('فصل‌ها','','se-win');var sn=seasonNow(),cups=S.player.cups||0;var T=[{n:'برنز',min:0,p:'silver'},{n:'نقره',min:800,p:'gold'},{n:'طلا',min:1600,p:'legendary'},{n:'فیلدمارشال',min:2600,p:'legendary'}];var me=0;T.forEach(function(t,i){if(cups>=t.min)me=i});
 var bg='url(/assets/img/e7e25f6ffd9f8e.webp)';
 m.b.innerHTML=(function(){
  var rem=Math.max(0,sn.end-now()),dd=Math.floor(rem/DAY),hh=Math.floor(rem%DAY/36e5),mm=Math.floor(rem%36e5/6e4),dayN=Math.min(30,Math.max(1,Math.floor((SL-rem)/DAY)+1)),el=Math.max(0,Math.min(100,(1-rem/SL)*100));
  var TC=['#c98a55','#c9d2da','#f2c14e','#e5533f'],TG=['rgba(201,138,85,.22)','rgba(201,210,218,.2)','rgba(242,193,78,.24)','rgba(229,83,63,.24)'];
  var nx=T[me+1],pct=nx?Math.max(0,Math.min(100,(cups-T[me].min)/(nx.min-T[me].min)*100)):100;
  var star='<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',chk='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var h='<div class="se2"><div class="se2-hero" style="--sbg:'+bg+';--sc:'+sn.s.c+'"><div class="se2-ch"><small>فصل</small><b>'+fa(sn.k+1)+'</b></div><div class="se2-tt"><h4>'+sn.s.n+'</h4><p>'+sn.s.d+'</p></div></div>';
  h+='<div class="se2-cd"><div class="se2-cdh"><span>پایان فصل</span><em>روز '+fa(dayN)+' از '+fa(30)+'</em></div><div class="se2-clock"><span><b>'+fa(dd)+'</b>روز</span><i>:</i><span><b>'+fa(hh)+'</b>ساعت</span><i>:</i><span><b>'+fa(mm)+'</b>دقیقه</span></div><div class="se2-pg"><i style="width:'+el.toFixed(1)+'%"></i></div></div>';
  h+='<div class="se2-cols"><div class="se2-main"><div class="se2-me" style="--tc:'+TC[me]+';--tg:'+TG[me]+'"><div class="se2-medal">'+star+'</div><div class="se2-mt"><small>جایگاه تو در این فصل</small><b>'+T[me].n+'</b></div><div class="se2-cup"><b>'+num(cups)+'</b><small>کاپ</small></div><div class="se2-np"><div class="se2-pg"><i style="width:'+pct.toFixed(1)+'%"></i></div><small>'+(nx?num(nx.min-cups)+' کاپ تا «'+nx.n+'»':'به بالاترین پاداش فصل رسیده‌ای')+'</small></div></div>';
  h+='<h5 class="se2-h">پاداش پایان فصل <small>بر اساس کاپ</small></h5><ol class="se2-lad">'+T.map(function(t,i){var st=i<me?'done':i===me?'me':'lock';var chip=i<me?'<em class="se2-st ok">'+chk+'رسیدی</em>':i===me?'<em class="se2-st now">تو اینجایی</em>':'<em class="se2-st">'+num(t.min-cups)+' کاپ مانده</em>';
    return '<li class="'+st+'" style="--tc:'+TC[i]+';--tg:'+TG[i]+'"><span class="se2-node">'+(i<me?chk:'<b>'+fa(i+1)+'</b>')+'</span><div class="se2-row"><span class="pack '+t.p+'"></span><div class="se2-rt"><b>'+t.n+'</b><small>از '+num(t.min)+' کاپ'+'</small></div>'+chip+'</div></li>'}).join('')+'</ol></div>';
  h+='<div class="se2-side"><h5 class="se2-h">فصل‌های بعدی</h5><div class="se2-next">'+[1,2,3].map(function(j){var s=SEAS[(sn.k+j)%SEAS.length];return '<div class="se2-n" style="--nc:'+s.c+'"><small>فصل '+fa(sn.k+1+j)+'</small><b>'+s.n+'</b><p>'+s.d+'</p></div>'}).join('')+'</div></div></div></div>';
  return h})()}
 
var CN={DE:'آلمان',SU:'شوروی',US:'آمریکا',UK:'بریتانیا',IT:'ایتالیا',FR:'فرانسه',JP:'ژاپن',FI:'فنلاند',PL:'لهستان',GR:'یونان',AU:'استرالیا',CA:'کانادا',NZ:'نیوزیلند',IN:'هند',CN:'چین',NO:'نروژ',NL:'هلند',YU:'یوگسلاوی',BE:'بلژیک'};
var RK={common:0,rare:1,epic:2,legendary:3},RFA={common:'معمولی',rare:'نادر',epic:'حماسی',legendary:'افسانه‌ای'},RCL={common:'#b9b39c',rare:'#4d8fd6',epic:'#a26bd8',legendary:'#f2c14e'};
var SPFA={land:'زمینی',air:'هوایی',naval:'دریایی'},PACKN={bronze:'صندوق برنزی',silver:'صندوق نقره‌ای',gold:'صندوق طلایی',legendary:'صندوق افسانه‌ای'};
function gById(id){for(var i=0;i<GENERALS.length;i++)if(GENERALS[i].id===id)return GENERALS[i];return null}
function wkNo(){return Math.floor(Date.now()/(7*DAY))}
function dayNo(){return Math.floor(Date.now()/DAY)}
function left(ms){ms=Math.max(0,ms);var d=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5),mi=Math.floor(ms%36e5/6e4);return d?fa(d)+' روز و '+fa(h)+' ساعت':h?fa(h)+' ساعت و '+fa(mi)+' دقیقه':fa(mi)+' دقیقه'}
function rwTxt(r){var a=[];if(r.pack)a.push(PACKN[r.pack]);if(r.gen)a.push('ژنرال '+RFA[r.gen]+' تازه');if(r.bars)a.push(fa(r.bars)+' شمش');return a.join(' + ')}
function rwIco(r){return (r.pack?'<span class="pack '+r.pack+'"></span>':'')+(r.gen?'<span class="mx-gen" style="--rc:'+RCL[r.gen]+'">★</span>':'')+(r.bars&&!r.pack?'<i class="ic ic-bar"></i>':'')}
function giveRw(r){var note='';if(r.bars)S.player.bars=(Number(S.player.bars)||0)+r.bars;if(r.pack){if(!slotPack(r.pack))note+=' (اسلات‌ها پر بود؛ ۴۰ شمش گرفتی)'}
 if(r.gen){var pool=GENERALS.filter(function(g){return g.rarity===r.gen&&!g.bpOnly&&!S.coll[g.id]});if(pool.length){var g=pool[Math.floor(Math.random()*pool.length)];S.coll[g.id]={lv:0,sh:0};note+=' · ژنرال تازه: '+g.name;setTimeout(function(){try{window.openGenDetail&&window.openGenDetail(g.id)}catch(x){}},450)}else{var gg=r.gen==='legendary'?300:150;S.player.bars=(Number(S.player.bars)||0)+gg;note+=' (همه را داشتی؛ '+fa(gg)+' شمش گرفتی)'}}
 save();try{renderTop()}catch(x){}try{renderSlots()}catch(x){}try{window.__collRedraw&&window.__collRedraw()}catch(x){}try{dock()}catch(x){}return note}
function miniCard(g,extra){
  var lv=(typeof S!=='undefined'&&S.coll&&S.coll[g.id])?(S.coll[g.id].lv||0):0;
  var full=(typeof cardHTML==='function')?cardHTML(g,{level:lv}):'';
  return '<div class="mx-card mx-card-v6" style="--rc:'+RCL[g.rarity]+'">'+(full||('<div class="mx-por">'+portrait(g)+'<b>'+fa(g.ovr)+'</b></div>'))+(extra||'')+'</div>';
}

 
var SBC=[
 {id:'any3',t:'تعویض سریع',n:3,q:{},rw:{pack:'silver',bars:8},rep:'d'},
 {id:'same3',t:'هم‌میهنان جبهه',n:3,q:{same:1},rw:{pack:'gold',bars:15},rep:'d'},
 {id:'de3',t:'سه‌گانهٔ آلمانی',n:3,q:{c:['DE']},rw:{pack:'gold'},rep:'d'},
 {id:'su3',t:'جبههٔ شرقی',n:3,q:{c:['SU']},rw:{pack:'gold'},rep:'d'},
 {id:'al4',t:'اتحاد متفقین',n:4,q:{c:['US','UK','FR','CA','AU','PL','NO','NL','GR']},rw:{pack:'gold',bars:25},rep:'d'},
 {id:'ax4',t:'محور',n:4,q:{c:['DE','IT','JP','FI']},rw:{pack:'gold',bars:25},rep:'d'},
 {id:'air3',t:'برتری هوایی',n:3,q:{sp:'air'},rw:{pack:'gold',bars:15},rep:'w'},
 {id:'sea3',t:'فرمانروای دریا',n:3,q:{sp:'naval'},rw:{pack:'gold',bars:15},rep:'w'},
 {id:'r4',t:'جوخهٔ نادر',n:4,q:{r:1},rw:{pack:'legendary'},rep:'w'},
 {id:'o77',t:'ستاد ۷۷',n:5,q:{avg:77},rw:{pack:'legendary',bars:40},rep:'w'},
 {id:'ep1',t:'جایزهٔ حماسی',n:6,q:{r:1,avg:76},rw:{gen:'epic'},rep:'o'},
 {id:'lg1',t:'فرماندهٔ افسانه‌ای',n:8,q:{r:1,avg:78},rw:{gen:'legendary'},rep:'o'}
];
var REPFA={d:'روزانه',w:'هفتگی',o:'یک‌بار'};
function sbcSt(){return S.sbc||(S.sbc={done:{}})}
function sbcKey(x){return x.rep==='d'?dayNo():x.rep==='w'?wkNo():1}
function sbcDone(x){return sbcSt().done[x.id]===sbcKey(x)}
function sbcReset(x){return x.rep==='d'?(dayNo()+1)*DAY-Date.now():x.rep==='w'?(wkNo()+1)*7*DAY-Date.now():0}
function sbcOk(x,g){var q=x.q;if(q.c&&q.c.indexOf(g.country)<0)return false;if(q.sp&&g.spec!==q.sp)return false;if(q.r&&RK[g.rarity]<q.r)return false;return true}
function dupes(){if(typeof S==="undefined")return[];if(!S.coll)S.coll={};return GENERALS.filter(function(g){if(g.theme)return false;var c=S.coll[g.id];return c&&(c.sh||0)>0})}
function sbcReq(x){var q=x.q,a=['<b>'+fa(x.n)+'</b> کارت تکراری'];if(q.c)a.push(q.c.length===1?'همه از <b>'+CN[q.c[0]]+'</b>':q.c.length>5?'از کشورهای <b>متفقین</b>':'از کشورهای <b>محور</b>');if(q.same)a.push('همه از <b>یک کشور</b>');if(q.sp)a.push('همه <b>'+SPFA[q.sp]+'</b>');if(q.r)a.push('حداقل <b>نادر</b>');if(q.avg)a.push('میانگین اوورال <b>'+fa(q.avg)+'+</b>');return a.join(' · ')}
function sbcAvail(x){var n=0;dupes().forEach(function(g){if(sbcOk(x,g))n+=S.coll[g.id].sh});return n}
function sbcAny(){return SBC.some(function(x){return !sbcDone(x)&&sbcAvail(x)>=x.n})}
function sbcLines(x){var q=x.q,a=['<b>'+fa(x.n)+'</b> کارت تکراری'];if(q.c)a.push(q.c.length===1?'همه از <b>'+CN[q.c[0]]+'</b>':q.c.length>5?'از کشورهای <b>متفقین</b>':'از کشورهای <b>محور</b>');if(q.same)a.push('همه از <b>یک کشور</b>');if(q.sp)a.push('همه <b>'+SPFA[q.sp]+'</b>');if(q.r)a.push('حداقل <b>نادر</b>');if(q.avg)a.push('میانگین اوورال <b>'+fa(q.avg)+'+</b>');return a}
function openSBC(){
  if(typeof S!=='undefined'&&!S.coll)S.coll={};
  var m=win('دفترچه آلبوم چالش کارت‌های ستاد ۱۹۳۹','','mx-w sb-win sbc-album-win');
  var cur=null,sel=[],justDone=null,tab='all';
  function card(x){
    var d=sbcDone(x),av=sbcAvail(x),ok=!d&&av>=x.n,pips='',slotsMini='';
    for(var i=0;i<x.n;i++){
      pips+='<i'+(i<av?' class="on"':'')+'></i>';
      slotsMini+='<b class="al-mcard'+(d?' pasted':i<av?' ready':'')+'">'+(d?'✓':fa(i+1))+'</b>';
    }
    return '<article class="sb-f al-entry r-'+x.rep+(d?' done':ok?' ready':'')+'">'
      +'<div class="al-e-hdr"><span class="sb-tab">'+REPFA[x.rep]+'</span><span class="al-pg">صفحه '+fa(SBC.indexOf(x)+1)+'</span></div>'
      +'<h5 class="sb-t">'+x.t+'</h5>'
      +'<ul class="sb-need">'+sbcLines(x).map(function(l){return '<li>'+l+'</li>'}).join('')+'</ul>'
      +'<div class="al-minis">'+slotsMini+'</div>'
      +'<div class="sb-pr"><div class="sb-pips">'+pips+'</div><small>'+fa(Math.min(av,x.n))+' از '+fa(x.n)+' کارت چسبانده</small></div>'
      +'<div class="sb-rw">'+rwIco(x.rw)+'<span>'+rwTxt(x.rw)+'</span></div>'
      +(d?'<div class="sb-stamp al-stamp'+(justDone===x.id?' new':'')+'">'+(x.rep==='o'?'مهر تکمیل آلبوم':'تحویل و ثبت شد')+(x.rep==='o'?'':'<small>تمدید تا '+left(sbcReset(x))+'</small>')+'</div>':'<button class="sb-btn al-open-btn'+(ok?' ready':'')+'" data-o="'+x.id+'">باز کردن صفحه و چسباندن کارت</button>')
      +'</article>';
  }
  function list(){
    var rd=0,dn=0;
    SBC.forEach(function(x){if(sbcDone(x))dn++;else if(sbcAvail(x)>=x.n)rd++});
    var stock=dupes().reduce(function(a,g){return a+S.coll[g.id].sh},0);
    var GR=[['d','بخش ۱ · فرمان‌های روزانه جبهه',function(){return 'بازنشانی تا '+left((dayNo()+1)*DAY-Date.now())}],['w','بخش ۲ · عملیات هفتگی ستاد',function(){return 'بازنشانی تا '+left((wkNo()+1)*7*DAY-Date.now())}],['o','بخش ۳ · برگ‌های ویژه کلکسیونی',function(){return 'هر صفحه فقط یک‌بار تکمیل می‌شود'}]];
    var shownGR=tab==='all'?GR:GR.filter(function(g){return g[0]===tab});
    m.b.innerHTML='<div class="al-booklet">'
      +'<i class="al-corner tr"></i><i class="al-corner tl"></i><i class="al-corner br"></i><i class="al-corner bl"></i>'
      +'<div class="al-hdr-bar">'
      +'<div><h4>📖 دفترچه آلبوم چالش کارت‌های ۱۹۳۹</h4><small>کارت‌های تکراری خود را در خانه‌های شماره‌دار دفترچه بچسبانید و جایزه بگیرید (کارت اصلی هرگز مصرف نمی‌شود)</small></div>'
      +'<div class="al-stats"><span class="al-stat-pill">🗂 '+fa(stock)+' تکراری</span><span class="al-stat-pill ok">✓ '+fa(rd)+' آماده</span><span class="al-stat-pill">🏅 '+fa(dn)+'/'+fa(SBC.length)+'</span></div>'
      +'</div>'
      +'<div class="al-tabs">'
      +'<button type="button" class="al-tab'+(tab==='all'?' on':'')+'" data-atab="all">همه برگ‌ها ('+fa(SBC.length)+')</button>'
      +'<button type="button" class="al-tab'+(tab==='d'?' on':'')+'" data-atab="d">روزانه</button>'
      +'<button type="button" class="al-tab'+(tab==='w'?' on':'')+'" data-atab="w">هفتگی</button>'
      +'<button type="button" class="al-tab'+(tab==='o'?' on':'')+'" data-atab="o">ویژه</button>'
      +'</div>'
      +'<div class="al-spread">'
      +shownGR.map(function(g){return '<section class="sb-grp al-section"><header class="sb-gh al-sec-hdr"><h4>'+g[1]+'</h4><small>'+g[2]()+'</small></header><div class="sb-grid al-grid">'+SBC.filter(function(x){return x.rep===g[0]}).map(card).join('')+'</div></section>'}).join('')
      +'</div></div>';
    justDone=null;
  }
  function cnt(id){var n=0;sel.forEach(function(s){if(s===id)n++});return n}
  function checks(x){
    var G=sel.map(gById),q=x.q,r=[];r.push([sel.length>=x.n,fa(sel.length)+' از '+fa(x.n)+' خانهٔ آلبوم پر شده']);
    if(q.same){var cs={};G.forEach(function(g){cs[g.country]=1});r.push([sel.length>=x.n&&Object.keys(cs).length===1,'همهٔ کارت‌ها از یک کشور'])}
    if(q.avg){var av=G.length?G.reduce(function(a,g){return a+g.ovr},0)/G.length:0;r.push([sel.length>=x.n&&av>=q.avg,'میانگین اوورال '+fa(av.toFixed(1))+' از '+fa(q.avg)])}
    return r;
  }
  function detail(){
    var x=SBC.filter(function(q){return q.id===cur})[0];
    var ch=checks(x),all=ch.every(function(c){return c[0]});
    var pool=dupes().filter(function(g){return sbcOk(x,g)}).sort(function(a,b){return a.ovr-b.ovr});
    var slots='';
    for(var i=0;i<x.n;i++){
      var g=sel[i]&&gById(sel[i]);
      slots+=g
        ?'<button class="sb-slot al-slot on" data-rm="'+i+'"><i class="al-tape tl"></i><i class="al-tape tr"></i>'+miniCard(g,'<i class="mx-x">×</i>')+'</button>'
        :'<span class="sb-slot al-slot"><b>خانهٔ '+fa(i+1)+'</b><small>کلیک از پایین</small></span>';
    }
    m.b.innerHTML='<div class="al-booklet al-detail-page">'
      +'<div class="al-top-fixed">'
      +'<div class="sb-oh"><button class="sb-back al-back" data-back>‹ بازگشت به فهرست آلبوم</button><span class="sb-tab in r-'+x.rep+'">'+REPFA[x.rep]+' · صفحهٔ '+fa(SBC.indexOf(x)+1)+'</span></div>'
      +'<div class="sb-paper al-page-sheet"><div class="sb-pt"><div><h5 class="sb-t">'+x.t+'</h5><ul class="sb-need">'+sbcLines(x).map(function(l){return '<li>'+l+'</li>'}).join('')+'</ul></div><div class="sb-rw big al-rw-seal">'+rwIco(x.rw)+'<span>'+rwTxt(x.rw)+'</span></div></div>'
      +'<div class="sb-slots al-slots-row" style="--n:'+x.n+'">'+slots+'</div>'
      +'<div class="al-bar-bot"><ul class="sb-chk al-chk">'+ch.map(function(c){return '<li class="'+(c[0]?'ok':'no')+'">'+(c[0]?'✓':'✗')+' '+c[1]+'</li>'}).join('')+'</ul>'
      +'<div class="sb-act"><button class="sb-btn al-auto-btn" data-auto>✨ چسباندن خودکار</button><button class="sb-btn gh" data-clr'+(sel.length?'':' disabled')+'>پاک کردن</button><button class="sb-go al-seal-go" data-sub'+(all?'':' disabled')+'>مهر تحویل و دریافت جایزه</button></div></div></div>'
      +(function(){var totDup=0;pool.forEach(function(g){totDup+=(S.coll[g.id].sh||0)});return '<div class="al-tray-head"><h6 class="sb-h al-tray-h">بایگانی کارت‌های تکراری مجاز ('+fa(pool.length)+')</h6><span class="al-tray-sub">مجموع '+fa(totDup)+' کارت تکراری</span></div>'})()
      +'</div>'
      +'<div class="al-pool-scroll">'
      +(pool.length?'<div class="sb-pool al-pool">'+pool.map(function(g){var sh=(S.coll[g.id].sh||0),usedN=cnt(g.id),left2=sh-usedN,gotN=sh+1;return '<button type="button" class="sb-pk v229-pk'+(left2>0?'':' used')+(usedN>0?' picked':'')+'" data-pk="'+g.id+'"'+(left2>0&&sel.length<x.n?'':' disabled')+'>'+miniCard(g,'')+'<span>'+esc(g.name)+'</span><small>'+(CN[g.country]||g.country)+' · '+fa(g.ovr)+'</small><em class="pk-got">'+(usedN>0?('باقی‌مانده: '+fa(left2)+' از '+fa(sh)):(fa(gotN)+' بار گرفتی'))+'</em></button>'}).join('')+'</div>':'<p class="xw-note">کارت تکراری مناسب این صفحه نداری. صندوق باز کن تا کارت تکراری بگیری.</p>')
      +'</div>'
      +'</div>';
  }
  function draw(){
    var _sc=m.b.querySelector('.al-pool-scroll');
    var _st=_sc?_sc.scrollTop:0;
    if(cur){m.b.classList.add('al-detail-mode');detail();}
    else{m.b.classList.remove('al-detail-mode');list();}
    if(cur&&_st){var _sc2=m.b.querySelector('.al-pool-scroll');if(_sc2)_sc2.scrollTop=_st;}
  }
  m.b.addEventListener('click',function(e){var b;
    if((b=e.target.closest('[data-atab]'))){tab=b.dataset.atab;try{sfx('tick')}catch(x){}draw();return}
    if((b=e.target.closest('[data-o]'))){cur=b.dataset.o;sel=[];draw();try{sfx('click')}catch(x){}return}
    if(e.target.closest('[data-back]')){cur=null;draw();return}
    var x=cur&&SBC.filter(function(q){return q.id===cur})[0];if(!x)return;
    if((b=e.target.closest('[data-pk]'))){if(sel.length<x.n){sel.push(b.dataset.pk);try{sfx('tick')}catch(z){}draw()}return}
    if((b=e.target.closest('[data-rm]'))){sel.splice(+b.dataset.rm,1);draw();return}
    if(e.target.closest('[data-clr]')){sel=[];draw();return}
    if(e.target.closest('[data-auto]')){sel=[];var pool=dupes().filter(function(g){return sbcOk(x,g)});
      if(x.q.same){var by={};pool.forEach(function(g){by[g.country]=(by[g.country]||0)+S.coll[g.id].sh});var best=Object.keys(by).sort(function(a,b2){return by[b2]-by[a]})[0];pool=pool.filter(function(g){return g.country===best})}
      pool.sort(function(a,b2){return x.q.avg?b2.ovr-a.ovr:a.ovr-b2.ovr});pool.forEach(function(g){for(var k=0;k<S.coll[g.id].sh&&sel.length<x.n;k++)sel.push(g.id)});
      if(x.q.avg&&sel.length===x.n){
        var asc=pool.slice().sort(function(a,b2){return a.ovr-b2.ovr});for(var it=0;it<20;it++){var sum=sel.reduce(function(a,id){return a+gById(id).ovr},0),done=false;for(var j=0;j<sel.length&&!done;j++)for(var a2=0;a2<asc.length;a2++){var gi=gById(sel[j]),c2=asc[a2];if(c2.ovr>=gi.ovr)break;if(cnt(c2.id)>=S.coll[c2.id].sh)continue;if((sum-gi.ovr+c2.ovr)/x.n>=x.q.avg){sel[j]=c2.id;done=true;break}}if(!done)break}}
      if(sel.length<x.n)toast('کارت تکراری کافی برای این صفحه نداری.',true);draw();return}
    if(e.target.closest('[data-sub]')){if(!checks(x).every(function(c){return c[0]})||sbcDone(x))return;sel.forEach(function(id){S.coll[id].sh=Math.max(0,(S.coll[id].sh||0)-1)});sbcSt().done[x.id]=sbcKey(x);var note=giveRw(x.rw);try{sfx('league')}catch(z){}toast('صفحه آلبوم «'+x.t+'» مهر شد: '+rwTxt(x.rw)+note);justDone=x.id;cur=null;sel=[];draw()}
  });
  draw();
}

var CW_SEC=['گذرگاه آردن','پل رماگن','تپهٔ ۱۰۲','ساحل نرماندی','جادهٔ مسکو'];
var FN=['Viktor','Hans','Dmitri','Kenji','Marco','Luca','Ivan','Otto','Yuri','Felix','Anton','Erik','Bruno','Pavel','Taro','Klaus'];
function hs(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function rn(seed){var x=Math.sin(seed*12.9898+78.233)*43758.5453;return x-Math.floor(x)}
function cwSt(){S.cw=S.cw||{p:{},got:{},sec:0};if(!S.cw.p)S.cw.p={};if(!S.cw.got)S.cw.got={};return S.cw}
window.cwAdd=function(win){try{if(!S.clan)return;var c=cwSt(),k=wkNo(),P=c.p[k]||(c.p[k]={pts:0,w:0,m:0,s:[0,0,0,0,0],cl:S.clan.id,cn:S.clan.n,ce:S.clan.e,cc:S.clan.c});var v=win?100:25;P.pts+=v;P.m++;if(win)P.w++;P.s[c.sec||0]+=v;Object.keys(c.p).forEach(function(q){if(+q<k-3)delete c.p[q]});save()}catch(e){}};
function cwRival(k,cl){var L=CLANS.filter(function(q){return q.id!==cl.id});return L[(k*7+hs(cl.n))%L.length]}
function cwModel(k,cl,t){var me=cwSt().p[k]||{pts:0,w:0,m:0,s:[0,0,0,0,0]},riv=cwRival(k,cl),seed=k*131+hs(cl.n),mates=[],foes=[],us=[0,0,0,0,0],th=[0,0,0,0,0];
 for(var i=0;i<9;i++){var tot=Math.round(250+rn(seed+i)*1050),cur=Math.round(tot*Math.min(1,t*(.75+rn(seed+i*3)*.55))/5)*5;mates.push({n:BN[(k+i+cl.n.length)%BN.length],v:cur});var a=Math.floor(rn(seed+i*11)*5),b=(a+1+Math.floor(rn(seed+i*13)*4))%5;us[a]+=cur*.6;us[b]+=cur*.4}
 var str=.95+rn(seed+99)*.14;
 for(var j=0;j<10;j++){var tot2=Math.round((250+rn(seed+50+j)*1050)*str),cur2=Math.round(tot2*Math.min(1,t*(.75+rn(seed+j*7+5)*.55))/5)*5;foes.push({n:FN[(k*3+j)%FN.length],v:cur2});var a2=Math.floor(rn(seed+j*17+3)*5),b2=(a2+2)%5;th[a2]+=cur2*.55;th[b2]+=cur2*.45}
 for(var q=0;q<5;q++)us[q]+=me.s[q]||0;
 mates.push({n:S.player.name,v:me.pts,me:1});mates.sort(function(x,y){return y.v-x.v});foes.sort(function(x,y){return y.v-x.v});
 var su=0,sf=0,wu=0,wt=0;for(q=0;q<5;q++){us[q]=Math.round(us[q]);th[q]=Math.round(th[q]);su+=us[q];sf+=th[q];if(us[q]>th[q])wu++;else if(th[q]>us[q])wt++}
 var res=wu>wt?1:wt>wu?-1:su>sf?1:sf>su?-1:0;
 return {me:me,riv:riv,mates:mates,foes:foes,us:us,th:th,su:su,sf:sf,wu:wu,wt:wt,res:res}}
var CW_RW={'1':{pack:'legendary',bars:60},'0':{pack:'gold',bars:30},'-1':{pack:'silver',bars:15}};
function cwClanOf(P){if(!P)return null;if(S.clan&&S.clan.id===P.cl)return S.clan;var c=CLANS.filter(function(q){return q.id===P.cl})[0];return c||{id:P.cl,n:P.cn||'کلن',e:P.ce||'ک',c:P.cc||'#4a7a3a'}}
function cwClaimable(){var c=cwSt(),k=wkNo()-1,P=c.p[k];return !!(P&&P.m>0&&!c.got[k])}
function cwHTML(cl){var c=cwSt(),k=wkNo(),end=(k+1)*7*DAY,t=Math.min(1,(Date.now()-k*7*DAY)/(7*DAY)),M=cwModel(k,cl,t),R=M.riv,tot=Math.max(1,M.su+M.sf);
 var h='';
 var pk=k-1,PP=c.p[pk];if(PP&&PP.m>0){var pc=cwClanOf(PP),PM=cwModel(pk,pc,1),rw=CW_RW[String(PM.res)];h+='<div class="cw-prev r'+PM.res+'"><div><b>جنگ هفتهٔ قبل: '+(PM.res>0?'پیروزی':PM.res<0?'شکست':'مساوی')+'</b><small>'+esc(pc.n)+' '+fa(PM.wu)+' – '+fa(PM.wt)+' '+esc(PM.riv.n)+' · امتیاز تو '+fa(PP.pts)+'</small></div><div class="mx-rw">'+rwIco(rw)+'<span>'+rwTxt(rw)+'</span></div><button class="xbtn2 g" data-cwclaim'+(c.got[pk]?' disabled':'')+'>'+(c.got[pk]?'✓ گرفتی':'گرفتن جایزه')+'</button></div>'}
 h+='<div class="cw-vs"><div class="cw-side us"><span class="cl-emb" style="--ec:'+cl.c+'">'+esc(cl.e)+'</span><b>'+esc(cl.n)+'</b><em>'+num(M.su)+'</em></div><div class="cw-mid"><strong>'+fa(M.wu)+' <i>–</i> '+fa(M.wt)+'</strong><small>بخش‌های تصرف‌شده</small><span class="cw-t">⏱ '+left(end-Date.now())+' تا پایان جنگ</span></div><div class="cw-side th"><span class="cl-emb" style="--ec:'+R.c+'">'+R.e+'</span><b>'+R.n+'</b><em>'+num(M.sf)+'</em></div></div>'+
  '<div class="cw-bar"><i style="width:'+(M.su/tot*100).toFixed(1)+'%"></i></div>';
 h+='<h5 class="mx-h5">جبهه‌ها · جبههٔ حملهٔ خودت را انتخاب کن</h5><div class="cw-secs">'+CW_SEC.map(function(n,i){var u=M.us[i],f=M.th[i],s=Math.max(1,u+f),own=u>f?'us':f>u?'th':'nn';return '<button class="cw-sec '+own+((c.sec||0)===i?' foc':'')+'" data-sec="'+i+'"><b>'+n+'</b><div class="cw-sb"><i style="width:'+(u/s*100).toFixed(1)+'%"></i></div><small><span>'+num(u)+'</span><span>'+num(f)+'</span></small>'+((c.sec||0)===i?'<em>حملهٔ تو اینجا</em>':'')+'</button>'}).join('')+'</div>';
 h+='<div class="cw-me">⚔ امتیاز تو این هفته: <b>'+fa(M.me.pts)+'</b> ('+fa(M.me.w)+' پیروزی از '+fa(M.me.m)+' نبرد) · هر پیروزی <b>۱۰۰</b> و هر نبرد <b>۲۵</b> امتیاز به جبههٔ انتخابی‌ات اضافه می‌کند. کلنی که بخش‌های بیشتری بگیرد برنده است.</div>';
 h+='<div class="cl-grid"><div class="cl-box"><h5>هم‌رزم‌ها</h5>'+M.mates.map(function(p,i){return '<div class="cl-row'+(p.me?' me':'')+'"><span class="r">'+fa(i+1)+'</span><span class="nm">'+esc(p.n)+'</span><b>'+num(p.v)+'</b></div>'}).join('')+'</div><div class="cl-box"><h5>'+R.n+'</h5>'+M.foes.map(function(p,i){return '<div class="cl-row"><span class="r">'+fa(i+1)+'</span><span class="nm">'+esc(p.n)+'</span><b>'+num(p.v)+'</b></div>'}).join('')+'</div></div>';
 h+='<div class="cw-rws">'+[['1','پیروزی'],['0','مساوی'],['-1','شکست']].map(function(x){var r=CW_RW[x[0]];return '<div><b>'+x[1]+'</b>'+rwIco(r)+'<small>'+rwTxt(r)+'</small></div>'}).join('')+'</div><p class="xw-note">جنگ هر هفته با یک کلن تازه شروع می‌شود و جایزه‌اش هفتهٔ بعد همین‌جا آماده است.</p>';
 return h}
function cwClaim(){var c=cwSt(),pk=wkNo()-1,PP=c.p[pk];if(!PP||c.got[pk])return;var M=cwModel(pk,cwClanOf(PP),1),rw=CW_RW[String(M.res)];c.got[pk]=1;var note=giveRw(rw);try{sfx('league')}catch(z){}toast('جایزهٔ جنگ کلن: '+rwTxt(rw)+note)}
window.openSBC=openSBC;window.__sbcAny=sbcAny;

 
function cstSt(){var k=seasonNow().k;if(!S.cst||S.cst.k!==k)S.cst={k:k,d:{},u:{}};return S.cst}
function cstRt(g,lv){return g.ovr+Math.min(3,Math.round((lv||0)*.75))}
window.cstDrop=function(id){try{var c=cstSt();c.d[id]=(c.d[id]||0)+1;save()}catch(e){}};
window.cstUp=function(id,lv){try{var g=gById(id);if(!g)return;var c=cstSt(),u=c.u[id];if(!u)u=c.u[id]={n:0,l0:lv-1,r0:cstRt(g,lv-1)};u.n++;u.l1=lv;u.r1=cstRt(g,lv);save()}catch(e){}};
function cstRow(g,sub,right,bar){return '<div class="cst-r" style="--rc:'+RCL[g.rarity]+'"><span class="cst-f">'+face(g)+'</span><div class="cst-m"><b>'+g.name+'</b><small>'+sub+'</small>'+(bar==null?'':'<span class="cst-b"><u style="width:'+bar+'%"></u></span>')+'</div>'+right+'</div>'}
 
var CST_TH=[{t:'snow',n:'برف و زمستان'},{t:'forest',n:'جنگل و باران'},{t:'plains',n:'ساحل و دشت'},{t:'desert',n:'بیابان'},{t:'sea',n:'دریا'}];
function cstTer(g){try{return window.genX?(window.genX(g).ter||null):null}catch(e){return null}}
var CST_TN={desert:'بیابان',snow:'برف و یخبندان',forest:'جنگل',mountain:'کوه و تپه',plains:'دشت',city:'شهر',sea:'دریا'};
function cstPatch(k){
 var th=CST_TH[((k%5)+5)%5],o={th:th,ovrDn:[],atkDn:[],des:[],snow:[],ovrUp:[]};
 GENERALS.forEach(function(g,i){
  if(g.bpOnly||!g.st)return;
  var ter=cstTer(g),ov=g.ovr||70,at=g.st.atk||70,
   r1=rn(k*977+i*31+1),r2=rn(k*613+i*17+2),r3=rn(k*389+i*13+3),r4=rn(k*271+i*19+4),r5=rn(k*149+i*23+5);
  if(ov>=76&&ter!==th.t&&r1<.3){var d1=1+Math.floor(r1*100)%3;o.ovrDn.push({g:g,d:d1,a:ov,b:ov-d1})}
  if(at>=88&&r2<.34){var d2=2+Math.floor(r2*100)%4;o.atkDn.push({g:g,d:d2,a:at,b:at-d2})}
  if(g.spec==='land'&&(ter==='forest'||ter==='snow')&&r3<.3){var d3=3+Math.floor(r3*100)%6+(th.t==='desert'?3:0);o.des.push({g:g,d:d3,tot:8+d3})}
  if(g.spec==='land'&&ter==='desert'&&r4<.6){var d4=3+Math.floor(r4*100)%6+((th.t==='snow'||th.t==='forest')?3:0);o.snow.push({g:g,d:d4,tot:8+d4})}
  if((ter===th.t&&r5<.25)||(ov<=82&&r5>=.94)){var u=1+Math.floor(r5*100)%3;o.ovrUp.push({g:g,d:u,a:ov,b:ov+u})}
 });
 ['ovrDn','atkDn','des','snow','ovrUp'].forEach(function(n){o[n].sort(function(x,y){return y.d-x.d||(y.g.ovr||0)-(x.g.ovr||0)})});
 return o}
function ptRow(g,mid,right){return '<div class="pt-r" style="--rc:'+RCL[g.rarity]+'"><span class="pt-f">'+face(g)+'</span><div class="pt-m"><b>'+g.name+(S.coll[g.id]?'<i class="pt-own">داری</i>':'')+'</b><small>'+(CN[g.country]||g.country)+' · '+RFA[g.rarity]+(mid?' · '+mid:'')+'</small></div>'+right+'</div>'}
function ptChange(a,b,unit){var d=b-a;return '<div class="pt-ch"><span class="pt-old">'+fa(a)+'</span><em>←</em><span class="pt-new">'+fa(b)+'</span><small>'+(d>0?'+':'−')+fa(Math.abs(d))+' '+unit+'</small></div>'}
function ptSec(key,cls,icon,title,desc,list,rowfn,empty,st){
 var all=!!st.open[key],shown=all?list:list.slice(0,5);
 return '<section class="pt-sec '+cls+'"><header><span class="pt-ic">'+icon+'</span><div><h4>'+title+'</h4><small>'+desc+'</small></div><b class="pt-cnt">'+fa(list.length)+'</b></header>'+
  (list.length?shown.map(rowfn).join('')+(list.length>5?'<button class="pt-more" data-pm="'+key+'">'+(all?'نمایش کمتر':'نمایش همهٔ '+fa(list.length)+' کارت')+'</button>':''):'<div class="cst-e">'+empty+'</div>')+'</section>'}
function cstPatchHTML(sel,st){
 var cur=seasonNow().k,P=cstPatch(sel),sn=SEAS[sel%SEAS.length];
 var f=function(l){return st.mine?l.filter(function(x){return S.coll[x.g.id]}):l};
 var A=f(P.ovrDn),B=f(P.atkDn),C=f(P.des),D=f(P.snow),E=f(P.ovrUp);
 var chips='<div class="cst-chips">'+[0,1,2,3].map(function(i){var kk=cur+i;return '<button data-cs="'+kk+'" class="'+(kk===sel?'on':'')+'">'+(i===0?'فصل '+fa(kk+1)+' (جاری)':'فصل '+fa(kk+1))+'</button>'}).join('')+'</div>';
 var tn=function(t){return CST_TN[t]||t};
 var h=chips+'<div class="pt-ban" style="--bc:'+sn.c+'"><small>تغییرات فصل '+fa(sel+1)+'</small><h3>'+sn.n+'</h3><p>زمین ویژهٔ این فصل: <b>'+P.th.n+'</b></p></div>'+
  '<div class="pt-seg"><button data-pf="0" class="'+(st.mine?'':'on')+'">همهٔ کارت‌ها</button><button data-pf="1" class="'+(st.mine?'on':'')+'">فقط کارت‌های من</button></div>'+
  '<div class="pt-sum"><div class="dn"><b>'+fa(A.length+B.length)+'</b><small>کارت ضعیف‌تر شد</small></div><div class="wn"><b>'+fa(C.length+D.length)+'</b><small>افت در زمین</small></div><div class="up"><b>'+fa(E.length)+'</b><small>کارت قوی‌تر شد</small></div></div>'+
  ptSec('a','dn','▼','افت قدرت','اوورال کل کارت کم شد',A,function(x){return ptRow(x.g,'',ptChange(x.a,x.b,'اوورال'))},st.mine?'از کارت‌های تو کسی افت قدرت ندارد.':'این فصل کارتی افت قدرت ندارد.',st)+
  ptSec('b','dn','▼','افت حمله','عدد حمله‌ی کارت کم شد',B,function(x){return ptRow(x.g,'',ptChange(x.a,x.b,'حمله'))},st.mine?'از کارت‌های تو کسی افت حمله ندارد.':'این فصل کارتی افت حمله ندارد.',st)+
  ptSec('c','wn','☀','افت در بیابان','این کارت‌ها در بیابان ضعیف‌ترند',C,function(x){return ptRow(x.g,'قوی در '+tn('forest'),'<div class="pt-tr"><b>−'+fa(x.tot)+'٪</b><small>قدرت در بیابان</small></div>')},st.mine?'از کارت‌های تو کسی در بیابان افت ندارد.':'این فصل کارتی در بیابان افت ندارد.',st)+
  ptSec('d','wn','❄','افت در برف','این کارت‌ها در برف ضعیف‌ترند',D,function(x){return ptRow(x.g,'قوی در '+tn('desert'),'<div class="pt-tr"><b>−'+fa(x.tot)+'٪</b><small>قدرت در برف</small></div>')},st.mine?'از کارت‌های تو کسی در برف افت ندارد.':'این فصل کارتی در برف افت ندارد.',st)+
  ptSec('e','up','▲','اوورال بالا رفت','این کارت‌ها قوی‌تر شدند',E,function(x){return ptRow(x.g,'',ptChange(x.a,x.b,'اوورال'))},st.mine?'از کارت‌های تو کسی اوورالش بالا نرفته.':'این فصل کارتی اوورالش بالا نرفته.',st)+
  '<p class="xw-note" style="margin:12px 2px 0">تغییر هر فصل ثابت است. عدد سمت راست «قبل» و عدد سمت چپ «بعد از تغییر» است.</p>';
 return h}
function cstShow(m,mainH){
 var tab=1,st={sel:seasonNow().k,mine:false,open:{}};
 function draw(){var sc=m.b.scrollTop;m.b.innerHTML=cstPatchHTML(st.sel,st);m.b.scrollTop=sc}
 m.b.onclick=function(e){var b=e.target.closest('[data-ct]');if(b){tab=+b.dataset.ct;draw();return}
  b=e.target.closest('[data-cs]');if(b){st.sel=+b.dataset.cs;st.open={};draw();return}
  b=e.target.closest('[data-pf]');if(b){st.mine=b.dataset.pf==='1';draw();return}
  b=e.target.closest('[data-pm]');if(b){st.open[b.dataset.pm]=!st.open[b.dataset.pm];draw()}};
 draw()}

function openCardStats(){var m=win('آمار کارت‌های فصل','');var sn=seasonNow(),c=cstSt(),left=Math.max(0,Math.ceil((sn.end-Date.now())/DAY));
 var dr=Object.keys(c.d).map(function(id){return{g:gById(id),n:c.d[id]}}).filter(function(x){return x.g}).sort(function(a,b){return b.n-a.n||b.g.ovr-a.g.ovr});
 var up=Object.keys(c.u).map(function(id){return{g:gById(id),u:c.u[id]}}).filter(function(x){return x.g}).sort(function(a,b){return(b.u.r1-b.u.r0)-(a.u.r1-a.u.r0)||b.u.n-a.u.n});
 var tot=dr.reduce(function(s,x){return s+x.n},0),mx=dr.length?dr[0].n:1,ups=up.reduce(function(s,x){return s+x.u.n},0);
 var mainH='<p class="cst-hd"><b>فصل '+fa(sn.k+1)+' · '+sn.s.n+'</b><span>'+fa(left)+' روز تا پایان فصل</span></p>'+
 '<div class="cst-sum"><div><b>'+fa(tot)+'</b><small>کارت دراپ‌شده</small></div><div><b>'+fa(dr.length)+'</b><small>کارت متفاوت</small></div></div>'+
 '<div class="cst-cols" style="grid-template-columns:1fr"><section><h4>بیشترین دراپ</h4>'+(dr.length?dr.slice(0,10).map(function(x){return cstRow(x.g,(CN[x.g.country]||x.g.country)+' · '+RFA[x.g.rarity]+' · اوورال '+fa(x.g.ovr),'<span class="cst-n">'+fa(x.n)+'<small>بار</small></span>',Math.round(x.n/mx*100))}).join(''):'<div class="cst-e">هنوز کارتی در این فصل دراپ نشده؛ پک باز کن تا اینجا پر شود.</div>')+'</section></div>'+
 '<p class="xw-note" style="margin:12px 2px 0">آمار از همین‌جا ثبت می‌شود و با شروع هر فصل صفر می‌شود.</p>';cstShow(m,mainH)}

 
function dock(){var hero=document.querySelector('.show.plate');if(!hero)return;var d=document.getElementById('dock');if(!d){d=document.createElement('nav');d.id='dock';d.setAttribute('aria-label','فعالیت‌ها');hero.parentNode.insertBefore(d,hero.nextSibling);
  d.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;try{sfx('tick')}catch(x){}({wheel:function(){window.openWheel&&openWheel()},cal:openCal,evchest:function(){window.openEventChests&&window.openEventChests()},tournament:function(){window.openTournament&&window.openTournament()},season:openSeason,sbc:function(){openSBC()}})[b.dataset.d]()})}
 var c=calSt(),wf=S.wheel&&S.wheel.day===today()?S.wheel.free:1,calDot=c.last!==today()&&c.n<30,evFreeDot=(S.evFreeDay!==today());
 var LV=window.__lv||1,NEED={cal:1,evchest:1,tournament:1,wheel:2,sbc:3,season:5};var B=[['wheel','گردونهٔ شانس','',wf>0],['cal','تقویم ۳۰ روزه',IC.cal,calDot,'#3a6a8a'],['evchest','صندوق رویداد','',evFreeDot,'#d97a26'],['sbc','چالش کارت','M4 4h6v3a2 2 0 104 0V4h6v6h-3a2 2 0 100 4h3v6h-6v-3a2 2 0 10-4 0v3H4z',sbcAny(),'#b8861a'],['season','فصل '+fa(seasonNow().k+1),IC.season,false,'#a8322a']];
 var lock=B.filter(function(x){return (NEED[x[0]]||1)>LV}).sort(function(a,b){return NEED[a[0]]-NEED[b[0]]})[0];B=B.filter(function(x){return (NEED[x[0]]||1)<=LV});
 var h=B.map(function(x){return '<button class="dk" data-d="'+x[0]+'"><span class="ico'+(x[0]==='wheel'?' wheel':'')+'" style="--dc:'+(x[4]||'')+'">'+(x[0]==='evchest'?'<img class="dk-img" alt="" src="/assets/img/chests/chest_ev_doomsday_anim.webp?v=353">':window.__SI[{we:'we',wheel:'wheel',cal:'cal',sbc:'sbc',season:'season',clan:'clan'}[x[0]]]?'<img class="dk-img" alt="" src="'+window.__SI[x[0]]+'">':x[2]?sv(x[2]):'')+'</span>'+x[1]+(x[3]?'<i class="dot"></i>':'')+'</button>'}).join('');
 if(lock)h+='<span class="dk lockd" title="با بالا رفتن سطح باز می‌شود"><span class="ico"><img class="dk-img" alt="" src="'+window.__SI.lock+'"></span>'+lock[1]+' · سطح '+fa(NEED[lock[0]])+'</span>';
 if(d.innerHTML!==h)d.innerHTML=h}
dock();setInterval(dock,30000);window.__dock=dock;
window.openClan=openClan;window.openCal=openCal;window.openSeason=openSeason;
})();
