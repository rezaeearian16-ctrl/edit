
(function(){
'use strict';
var DAYMS=864e5;
var ICO={
 bar:'<img style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated" alt="شمش" src="/assets/img/ui_v360/icon_goldbar_v360_anim.webp?v=360">',
 chest:'<svg viewBox="0 0 48 48"><rect x="6" y="18" width="36" height="22" rx="3" fill="#e0a71c" stroke="#5a3d06" stroke-width="2"/><path d="M6 20c0-8 6-12 18-12s18 4 18 12z" fill="#f6c94a" stroke="#5a3d06" stroke-width="2"/><rect x="20" y="22" width="8" height="9" rx="2" fill="#5a3d06"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
 chev:'<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>',
 x:'<svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg>'
};
function medal(c1,c2,sym){return '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="'+c2+'" stroke="#4a3608" stroke-width="2"/><circle cx="24" cy="24" r="16" fill="'+c1+'" stroke="rgba(0,0,0,.35)" stroke-width="2"/><text x="24" y="31" font-size="20" text-anchor="middle" fill="#2a1e04" font-weight="900">'+sym+'</text></svg>'}
var RC={common:'#9aa4ad',rare:'#4d8fd6',epic:'#a26bd8',legendary:'#e6b23c'};

function pickCard77(){
 var list=(typeof GENERALS!=='undefined'?GENERALS:[]).filter(function(g){return !g.theme&&!g.bpOnly;});
 var exact=list.filter(function(g){return Number(g.ovr)===77;});
 if(exact.length)return exact[0];
 list.sort(function(a,b){return Math.abs((Number(a.ovr)||75)-77)-Math.abs((Number(b.ovr)||75)-77);});
 return list[0]||(typeof GENERALS!=='undefined'&&GENERALS[0])||{id:'g77',name:'فرمانده ۷۷',ovr:77,rarity:'rare'};
}

var OPS=[
 {id:'launch_welcome',
  name:'رویداد عرضهٔ بازی · خوش‌آمدگویی ۱۹۳۹',
  og:'linear-gradient(100deg,#3d2612,#69401a 52%,#8f5920)',
  og2:'#2a190c',
  bg:'/assets/img/login_bg_1.webp?v=347',
  glow:'rgba(246,198,84,.48)',
  art:{card77:1},
  medal:'<img class="op-emblem" src="/assets/img/ui_v360/ev_center_v360.webp?v=360" alt="نشان رویداد">',
  unit:'امتیاز',
  calc:function(v){return v.m*100+v.w*300+v.p*50},
  desc:'به مناسبت عرضهٔ رسمی <b>ستاد جنگ ۱۹۳۹</b>! وارد نبرد شو و امتیاز بگیر: هر نبرد <b>۱۰۰</b> امتیاز، هر پیروزی <b>۳۰۰</b> امتیاز و هر صندوق بازشده <b>۵۰</b> امتیاز دارد. در طول مسیر <b>صندوق‌های معمولی</b>، شمش طلا و در جایزهٔ نهایی <b>کارت ژنرال ۷۷</b> دریافت کن!',
  nodes:[[100,{bars:10}],[250,{pack:'bronze'}],[500,{bars:20}],[800,{pack:'silver'}],[1200,{pack:'gold'}],[1800,{card77:true}]]},
 {id:'autumn_front',
  name:'رویداد پاییزی · خزان جبهه',
  og:'linear-gradient(100deg,#4d220d,#8a3e14 52%,#b5581b)',
  og2:'#2d1409',
  bg:'/assets/img/login_bg_2.webp?v=347',
  glow:'rgba(242,148,64,.48)',
  art:{pack:'silver'},
  medal:'<img class="op-emblem" src="/assets/img/ui_v360/ev_center_v360.webp?v=360" alt="پاییز">',
  unit:'امتیاز',
  calc:function(v){return v.m*120+v.w*260+v.p*40},
  desc:'عملیات ویژهٔ <b>خزان جبهه</b>! با انجام نبردها و باز کردن صندوق‌ها امتیاز پاییزی جمع کن و صندوق‌های برنزی، نقره‌ای و طلایی به همراه شمش طلا بگیر.',
  nodes:[[120,{bars:10}],[300,{pack:'bronze'}],[600,{bars:25}],[950,{pack:'silver'}],[1400,{pack:'gold'}]]},
 {id:'winter_front',
  name:'رویداد زمستانی · جبههٔ یخبندان',
  og:'linear-gradient(100deg,#123146,#1f516e 52%,#2c7499)',
  og2:'#0c1e2b',
  bg:'/assets/img/login_bg_3.webp?v=347',
  glow:'rgba(120,215,255,.46)',
  art:{pack:'gold'},
  medal:'<img class="op-emblem" src="/assets/img/ui_v360/ev_center_v360.webp?v=360" alt="زمستان">',
  unit:'امتیاز',
  calc:function(v){return v.m*100+v.w*320+v.p*60},
  desc:'نبرد زیر <b>شفق قطبی</b> در جبههٔ زمستانی! هر پیروزی <b>۳۲۰</b> امتیاز زمستانی می‌دهد و تا صندوق طلایی و کارت کمیاب باز می‌شود.',
  nodes:[[100,{bars:15}],[320,{pack:'bronze'}],[650,{pack:'silver'}],[1100,{bars:35}],[1600,{pack:'gold'}]]},
 {id:'yalda_night',
  name:'رویداد شب یلدا · بلندترین شب نبرد',
  og:'linear-gradient(100deg,#4a1019,#7d1b29 52%,#1d5a3b)',
  og2:'#290b10',
  bg:'/assets/img/login_bg_4.webp?v=347',
  glow:'rgba(240,98,118,.48)',
  art:{card:'epic'},
  medal:'<img class="op-emblem" src="/assets/img/ui_v360/ev_center_v360.webp?v=360" alt="یلدا">',
  unit:'امتیاز',
  calc:function(v){return v.m*110+v.w*300+v.p*70},
  desc:'جشنوارهٔ <b>شب یلدا</b> در ستاد جنگ ۱۹۳۹! امتیاز شب چله جمع کن و شمش طلا، صندوق نقره‌ای و طلایی و یک <b>کارت ژنرال حماسی</b> برنده شو.',
  nodes:[[110,{bars:15}],[350,{pack:'bronze'}],[700,{pack:'silver'}],[1150,{pack:'gold'}],[1750,{card:'epic'}]]},
 {id:'christmas_snow',
  name:'رویداد کریسمس · شب نور و برف',
  og:'linear-gradient(100deg,#143a2b,#1e5c40 52%,#8c2424)',
  og2:'#0f261c',
  bg:'/assets/img/login_bg_4.webp?v=347',
  glow:'rgba(255,214,102,.48)',
  art:{pack:'gold'},
  medal:'<img class="op-emblem" src="/assets/img/ui_v360/ev_center_v360.webp?v=360" alt="کریسمس">',
  unit:'امتیاز',
  calc:function(v){return v.m*100+v.w*280+v.p*80},
  desc:'در <b>شب نور و برف کریسمس</b> هدایای ستاد را جمع کن! هر صندوق بازشده <b>۸۰</b> امتیاز ویژه دارد و مسیر جوایز تا صندوق طلایی باز است.',
  nodes:[[100,{bars:15}],[300,{pack:'bronze'}],[620,{bars:30}],[1000,{pack:'silver'}],[1500,{pack:'gold'}]]}
];

function vals(){var info=null;try{info=window.__evInfo&&window.__evInfo()}catch(e){}var ev=S.ev||{m:0,w:0,p0:0,ws:0};return{m:ev.m||0,w:ev.w||0,p:Math.max(0,(S.packsOpened||0)-(ev.p0||0)),left:info?info.left:14*DAYMS,ws:ev.ws||0}}
function st(){var v=vals();if(!S.ops||S.ops.ws!==v.ws){S.ops={ws:v.ws,got:{},cards:{}};save()}return S.ops}
function weekCard(op,i,rar){
 if(rar==='77')return pickCard77();
 var o=st(),k=op.id+i;
 if(o.cards[k]&&typeof G!=='undefined'&&G[o.cards[k]]&&!G[o.cards[k]].theme&&!G[o.cards[k]].bpOnly)return G[o.cards[k]];
 var L=byRar(rar).filter(function(g){return !g.theme&&!g.bpOnly});
 if(!L.length)L=GENERALS;
 var n=Math.abs(Math.floor(o.ws/DAYMS)+i*7+op.id.charCodeAt(0))%L.length;
 o.cards[k]=L[n].id;save();return L[n];
}
function rwIcon(op,i,r,big){
 if(r.pack)return '<div class="pack '+r.pack+'"></div>';
 if(r.card77){var g77=pickCard77();return mini(g77,g77.rarity||'rare');}
 if(r.card)return mini(weekCard(op,i,r.card),r.card);
 if(r.bars)return ICO.bar+(big?'<span class="q">'+fa(r.bars)+'</span>':'');
 return '';
}
function mini(g,rar,big){if(typeof cardHTML==='function'&&g&&g.id)return '<span class="mcard mcard-v6'+(big?' big':'')+'" data-gid="'+g.id+'" style="--rc:'+(RC[rar]||RC.rare)+'">'+cardHTML(g)+'</span>';var sh=String(g.name||'').split(' ').slice(-1)[0];return '<span class="mcard'+(big?' big':'')+'" style="--rc:'+(RC[rar]||RC.rare)+'">'+(g.img?'<img alt="" src="'+g.img+'">':'')+'<b>'+fa(g.ovr||77)+'</b><em>'+sh+'</em></span>'}
var PKN={bronze:'صندوق برنزی',silver:'صندوق نقره‌ای',gold:'صندوق طلایی',legendary:'صندوق افسانه‌ای'},RN={common:'معمولی',rare:'کمیاب',epic:'حماسی',legendary:'افسانه‌ای'};
function rwText(op,i,r){
 if(r.pack)return PKN[r.pack];
 if(r.card77){var g77=pickCard77();return 'کارت '+g77.name+' (اوورال '+fa(g77.ovr||77)+')';}
 if(r.card)return 'کارت '+weekCard(op,i,r.card).name+' ('+RN[r.card]+')';
 return fa(r.bars||0)+' شمش';
}
function give(r,op,i){
 var note='';
 if(r.bars)S.player.bars=(Number(S.player.bars)||0)+r.bars;
 if(r.pack){var n=r.n||1;for(var k=0;k<n;k++){var j=slotFree();if(j>=0)slotSet(j,{type:r.pack,start:null});else{S.player.bars=(Number(S.player.bars)||0)+30;note=' (اسلات‌ها پر بود؛ به‌جایش ۳۰ شمش گرفتی)'}}}
 if(r.card77){var g77=pickCard77();if(S.coll[g77.id]){hgDup(g77.id)}else S.coll[g77.id]={lv:0,sh:0}}
 if(r.card){var g=op?weekCard(op,i,r.card):(byRar(r.card).filter(function(x){return !x.theme&&!x.bpOnly})[0]||GENERALS[0]);var c=S.coll[g.id];if(c){hgDup(g.id)}else S.coll[g.id]={lv:0,sh:0}}
 save();try{renderTop();renderSlots()}catch(e){}return note;
}
function claimable(){var v=vals(),o=st(),n=0;OPS.forEach(function(op){var x=op.calc(v);op.nodes.forEach(function(nd,i){if(x>=nd[0]&&!(o.got[op.id]||{})[i])n++})});return n}
function dot(){try{for(var i=0;i<MENU.length;i++)if(MENU[i][0]==='رویدادها'){MENU[i][2]=claimable();renderMenu();return}}catch(e){}}
function opHTML(op,open){
 var v=vals(),o=st(),x=op.calc(v),got=o.got[op.id]||{},max=op.nodes[op.nodes.length-1][0];
 var nGot=Object.keys(got).length,N=op.nodes.length;var rdy=op.nodes.filter(function(nd,i){return x>=nd[0]&&!got[i]}).length;
 var hl=op.nodes.slice(-3).map(function(nd,k){return '<span class="dia">'+rwIcon(op,N-3+k,nd[1])+'</span>'}).join('');
 var art=op.art.card77?mini(pickCard77(),pickCard77().rarity||'rare',1):op.art.pack?'<div class="pack '+op.art.pack+'"></div>':mini(weekCard(op,N-2,'epic'),'epic',1);
 var h='<div class="opc'+(open?' open':'')+'" data-op="'+op.id+'" style="--og:'+op.og+';--og2:'+op.og2+';--oglow:'+op.glow+';--opbg:url(\''+(op.bg||'/assets/img/events_bg_32bit.webp')+'\')">'+
  '<div class="opb" data-tg="'+op.id+'"><div class="art">'+art+'</div><div class="opb-mid"><div class="ttl">'+op.name+'</div><span class="tm">'+('<img class="v360-ev-ico" alt="" src="/assets/img/ui_v360/ev_clock_v360.webp?v=360">')+dhm(v.left)+'</span>'+
  '<div class="cnt">'+('<img class="v360-ev-ico" alt="" src="/assets/img/ui_v360/ev_chest_v360.webp?v=360">')+'<span class="cn">'+fa(nGot)+'/'+fa(N)+'</span><i class="cb"><b style="width:'+(nGot/N*100).toFixed(0)+'%"></b></i>'+(rdy?'<em class="rdy">'+fa(rdy)+' جایزه آماده</em>':'')+'</div></div><div class="hl"><div class="row">'+hl+'</div><small>جوایز رویداد</small></div>'+
  '<button class="opchev" type="button" aria-label="'+(open?'بستن':'باز کردن')+'">'+ICO.chev+'</button></div>';
 var pos=op.nodes.map(function(nd){return nd[0]}),seg=pos.length,fill=0;
 for(var k=0;k<seg;k++){var a=k?pos[k-1]:0,b=pos[k];if(x>=b)fill=k+1;else{fill=k+Math.max(0,(x-a)/(b-a));break}}
 var pct=seg?Math.min(100,fill/seg*100):0;
 h+='<div class="opx2"><div class="optrack"><div class="in" style="grid-template-columns:repeat('+(seg+1)+',minmax(66px,1fr))"><div class="line"><i style="width:'+pct.toFixed(1)+'%"></i></div>'+
  '<div class="opn start"><div class="box">'+op.medal+'</div><span class="lbl">'+fa(Math.min(x,max))+'/'+fa(max)+'</span></div>'+
  op.nodes.map(function(nd,i){var done=!!got[i],ready=!done&&x>=nd[0];return '<div class="opn'+(done?' done':ready?' ready':'')+'" data-i="'+i+'" title="'+rwText(op,i,nd[1])+'"><div class="box">'+rwIcon(op,i,nd[1],true)+'</div><span class="lbl">'+(ready?'دریافت':fa(nd[0]>=1000?(nd[0]/1000).toFixed(nd[0]%1000?1:0)+'k':nd[0]))+'</span></div>'}).join('')+
  '</div></div><div class="opdesc">'+op.medal+'<p>'+op.desc+'</p></div></div></div>';
 return h;
}
var openId='launch_welcome';
function openOps(targetId){
 st();
 openId=(targetId&&OPS.some(function(q){return q.id===targetId}))?targetId:'launch_welcome';
 var m=overlay('<div class="opw" role="dialog" aria-label="رویداد عرضهٔ بازی"><div class="opw-h"><div class="opw-brand"><img class="opw-logo" src="/assets/img/ui_v360/ev_center_v360.webp?v=360" alt="رویدادها"><b>مرکز رویدادهای ویژه و فصلی</b></div><button class="opx" data-close aria-label="بستن">'+ICO.x+'</button></div><div class="opw-s">خوش‌آمدگویی ۱۹۳۹ · پاییزی · زمستانی · شب یلدا · کریسمس</div><div class="opw-b" id="opb"></div></div>');
 var body=m.el.querySelector('#opb');
 var draw=function(){var sc=body.scrollTop;body.innerHTML=OPS.map(function(op){return opHTML(op,openId===op.id)}).join('');body.scrollTop=sc;
  var tr=body.querySelector('.opc.open .optrack');if(tr){var r=tr.querySelector('.opn.ready')||tr.querySelector('.opn:not(.done):not(.start)');if(r)try{tr.scrollLeft=Math.max(0,r.offsetLeft-tr.clientWidth/2)}catch(e){}}};
 body.addEventListener('click',function(e){
  var mc=e.target.closest('.mcard-v6[data-gid]');
  if(mc&&!e.target.closest('.opn.ready')){try{sfx('tick')}catch(x){}if(typeof openDetail==='function')openDetail(mc.dataset.gid);return}
  var n=e.target.closest('.opn.ready');
  if(n){var c=n.closest('.opc'),op=OPS.filter(function(q){return q.id===c.dataset.op})[0],i=+n.dataset.i,o=st();o.got[op.id]=o.got[op.id]||{};if(o.got[op.id][i])return;
   o.got[op.id][i]=1;var r=op.nodes[i][1],note=give(r,op,i);try{sfx('coin')}catch(x){}toast('جایزه: '+rwText(op,i,r)+note);dot();draw();return}
  var b=e.target.closest('[data-tg]');if(b){openId=openId===b.dataset.tg?null:b.dataset.tg;try{sfx('tick')}catch(x){}draw()}
 });
 draw();
}
window.openEventsHub=openOps;
dot();setInterval(dot,30000);
})();
