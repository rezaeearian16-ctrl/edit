(function(){
 
var PFONLY=(window.name==='pfonly');
S.ach=S.ach||{};S.hist=Array.isArray(S.hist)?S.hist:[];S.pst=S.pst||{matches:0,firsts:0,top3:0,quits:0,streak:0,best:0,bestRank:null};
function pfSt(){return GAME.stats||{}}
function pfLvl(){return GAME.level||S.player.level||1}
function pfWr(){var s=pfSt(),g=s.games||0;return g?Math.round((s.wins||0)/g*100):0}
function pfGen(){return Object.keys(S.coll||{}).length}
function pfLeg(){return Object.keys(S.coll||{}).filter(function(k){return G[k]&&G[k].rarity==='legendary'}).length}
function pfEpic(){return Object.keys(S.coll||{}).filter(function(k){return G[k]&&(G[k].rarity==='epic'||G[k].rarity==='legendary')}).length}
function pfLogin(){return (S.login&&S.login.n)||0}
function pfRecord(r,res){var P=S.pst;var rank=res&&res.rank!=null?res.rank:null;P.matches++;if(r.quit||rank==null)P.quits++;if(rank===1){P.firsts++;P.streak++;P.best=Math.max(P.best,P.streak)}else P.streak=0;if(rank!=null&&rank<=3)P.top3++;if(rank!=null&&(P.bestRank==null||rank<P.bestRank))P.bestRank=rank;
  S.hist.unshift({at:r.at||Date.now(),nation:r.nation||'',rank:rank,quit:!!r.quit,delta:res?res.delta:0,cups:res?res.cups:S.player.cups,kills:r.kills||0,prov:r.prov||0,cities:r.cities||0,dur:r.dur||0,vp:r.vp||0});S.hist=S.hist.slice(0,30);save()}

 
var PFCAT={battle:'نبرد',combat:'رزم',conquest:'فتح',eco:'اقتصاد و ساخت',time:'زمان',coll:'کلکسیون',league:'لیگ و بتل پس',style:'شخصی‌سازی'};
function A(id,n,d,c,i,v,g,r){return {id:id,n:n,d:d,c:c,i:i,v:function(){return +v()||0},g:g,r:r}}
var st=function(k){return function(){return pfSt()[k]||0}};
var PFA=[
 A('first','اولین قدم','یک نبرد را شروع کن','battle','flag',st('games'),1,{c:300}),
 A('vet10','کهنه‌سرباز','۱۰ نبرد انجام بده','battle','flag',st('games'),10,{c:800}),
 A('vet50','پنجاه نبرد','۵۰ نبرد انجام بده','battle','flag',st('games'),50,{g:30}),
 A('vet200','سرباز ابدی','۲۰۰ نبرد انجام بده','battle','medal',st('games'),200,{g:80}),
 A('win1','طعم پیروزی','اولین پیروزی را بگیر','battle','cup',st('wins'),1,{c:500}),
 A('win10','فرمانده پیروز','۱۰ بار پیروز شو','battle','cup',st('wins'),10,{g:20}),
 A('win50','افسانه‌ی میدان','۵۰ پیروزی به دست بیاور','battle','crown',st('wins'),50,{g:60}),
 A('top3x5','همیشه در صدر','۵ بار جزو سه نفر اول شو','battle','star',function(){return S.pst.top3},5,{c:900}),
 A('streak3','سه‌گانه','۳ مچ پشت سر هم اول شو','battle','bolt',function(){return S.pst.best},3,{g:40}),
 A('kill100','شکارچی','۱۰۰ یگان دشمن را نابود کن','combat','aim',st('kills'),100,{c:600}),
 A('kill1000','قصاب جبهه','۱۰۰۰ یگان دشمن را نابود کن','combat','aim',st('kills'),1000,{g:40}),
 A('kill5000','ماشین جنگ','۵۰۰۰ یگان دشمن را نابود کن','combat','aim',st('kills'),5000,{g:90}),
 A('armor','ضدزره','۵۰ زرهی دشمن را نابود کن','combat','land',st('armor'),50,{c:700}),
 A('armor500','شکارچی پلنگ','۵۰۰ زرهی دشمن را نابود کن','combat','land',st('armor'),500,{g:40}),
 A('ships','گرگ دریا','۲۰ ناو را غرق کن','combat','naval',st('ships'),20,{c:700}),
 A('ships150','ارباب اقیانوس','۱۵۰ ناو را غرق کن','combat','naval',st('ships'),150,{g:45}),
 A('air25','پدافند آسمان','۲۵ هواپیمای دشمن را سرنگون کن','combat','air',st('air'),25,{c:700}),
 A('air250','آس هوایی','۲۵۰ هواپیمای دشمن را سرنگون کن','combat','air',st('air'),250,{g:45}),
 A('nuke','عصر اتم','یک بمب اتم بینداز','combat','atom',st('nukes'),1,{g:30}),
 A('prov25','فاتح','۲۵ استان بگیر','conquest','flag',st('provinces'),25,{c:900}),
 A('prov200','امپراتور','۲۰۰ استان بگیر','conquest','crown',st('provinces'),200,{g:50}),
 A('prov1000','نقشه‌ی جهان','۱۰۰۰ استان بگیر','conquest','crown',st('provinces'),1000,{g:100}),
 A('city10','شهرگیر','۱۰ شهر دشمن را تصرف کن','conquest','city',st('cities'),10,{c:800}),
 A('city100','فاتح شهرها','۱۰۰ شهر دشمن را تصرف کن','conquest','city',st('cities'),100,{g:50}),
 A('cap1','سقوط پایتخت','پایتخت یک کشور را بگیر','conquest','crown',st('caps'),1,{c:1000}),
 A('cap10','پایتخت‌شکن','۱۰ پایتخت دشمن را بگیر','conquest','crown',st('caps'),10,{g:60}),
 A('build25','مهندس','۲۵ ساختمان بساز یا ارتقا بده','eco','gear',st('builds'),25,{c:700}),
 A('build250','معمار جنگ','۲۵۰ ساختمان بساز یا ارتقا بده','eco','gear',st('builds'),250,{g:40}),
 A('tech10','دانشمند','۱۰ پژوهش شروع کن','eco','atom',st('techs'),10,{c:700}),
 A('tech100','نابغه','۱۰۰ پژوهش شروع کن','eco','atom',st('techs'),100,{g:40}),
 A('trade20','بازرگان','۲۰ معامله در بازار انجام بده','eco','coin',st('trades'),20,{c:600}),
 A('trade200','سرمایه‌دار جنگ','۲۰۰ معامله در بازار انجام بده','eco','coin',st('trades'),200,{g:35}),
 A('unit100','سازمان‌دهنده','۱۰۰ یگان آموزش بده','eco','people',st('units'),100,{c:700}),
 A('unit1000','ارتش میلیونی','۱۰۰۰ یگان آموزش بده','eco','people',st('units'),1000,{g:50}),
 A('days30','پایداری','۳۰ روز بازی فرماندهی کن','time','cal',st('days'),30,{c:500}),
 A('days365','سال جنگ','۳۶۵ روز بازی فرماندهی کن','time','cal',st('days'),365,{g:50}),
 A('days1500','جنگ صدساله','۱۵۰۰ روز بازی فرماندهی کن','time','cal',st('days'),1500,{g:90}),
 A('login7','وفادار','۷ روز جایزه‌ی ورود بگیر','time','cal',pfLogin,7,{g:20}),
 A('login30','همیشه در ستاد','۳۰ روز جایزه‌ی ورود بگیر','time','cal',pfLogin,30,{g:60}),
 A('packs5','گشایندهٔ صندوق','۵ صندوق باز کن','coll','pack',function(){return S.packsOpened},5,{c:400}),
 A('packs25','کلکسیونر صندوق','۲۵ صندوق باز کن','coll','pack',function(){return S.packsOpened},25,{g:25}),
 A('packs100','صد صندوق','۱۰۰ صندوق باز کن','coll','pack',function(){return S.packsOpened},100,{g:70}),
 A('gen5','ژنرال‌شناس','۵ ژنرال جمع کن','coll','card',pfGen,5,{c:600}),
 A('gen12','ستاد کامل','۱۲ ژنرال جمع کن','coll','card',pfGen,12,{g:40}),
 A('gen30','تالار ژنرال‌ها','۳۰ ژنرال جمع کن','coll','card',pfGen,30,{g:80}),
 A('epic','حماسی','یک ژنرال حماسی یا افسانه‌ای بگیر','coll','star',function(){return pfEpic()?1:0},1,{g:20}),
 A('legend','افسانه','یک ژنرال افسانه‌ای بگیر','coll','star',function(){return pfLeg()?1:0},1,{g:40}),
 A('cups','سرهنگ','به ۲۰۰۰ کاپ برس','league','cup',function(){return S.player.cups},2000,{g:30}),
 A('cups3500','ژنرال لیگ','به ۳۵۰۰ کاپ برس','league','cup',function(){return S.player.cups},3500,{g:50}),
 A('cups5000','مارشال لیگ','به ۵۰۰۰ کاپ برس','league','crown',function(){return S.player.cups},5000,{g:100}),
 A('bp15','به یاد مارک میچر','به سطح ۱۵ بتل پس برس','league','shield',function(){return S.bp.level},15,{c:800}),
 A('bp30','تمام‌کننده','بتل پس را به سطح ۳۰ برسان','league','medal',function(){return S.bp.level},30,{g:80}),
 A('lvl10','ده','به سطح ۱۰ فرمانده برس','league','bolt',pfLvl,10,{c:500}),
 A('lvl50','پنجاه','به سطح ۵۰ فرمانده برس','league','bolt',pfLvl,50,{g:40}),
 A('lvl100','صد','به سطح ۱۰۰ فرمانده برس','league','bolt',pfLvl,100,{g:90}),
 A('style','خوش‌سلیقه','۱۰ آیتم شخصی‌سازی داشته باش','style','gem',function(){return Object.keys(S.cos.owned||{}).length},10,{c:500}),
 A('style30','مد روز ستاد','۳۰ آیتم شخصی‌سازی داشته باش','style','gem',function(){return Object.keys(S.cos.owned||{}).length},30,{g:40})
];
var PFI={star:'M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z',bolt:'M13 2 4 14h7l-1 8 9-12h-7z',shield:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z',crown:'M3 8l4 4 5-7 5 7 4-4-2 11H5z',gem:'M6 3h12l4 6-10 12L2 9z',flag:'M5 21V4h12l-2 4 2 4H5',cup:'M7 4h10v5a5 5 0 0 1-10 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 14v4M8 21h8',aim:'M12 3v5M12 16v5M3 12h5M16 12h5M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',atom:'M12 4c3 0 5 3.6 5 8s-2 8-5 8-5-3.6-5-8 2-8 5-8zM3 12c0 2.8 4 5 9 5s9-2.2 9-5-4-5-9-5-9 2.2-9 5z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',pack:'M5 8l7-4 7 4v8l-7 4-7-4zM5 8l7 4 7-4M12 12v8',card:'M6 3h12v18H6zM9 7h6M9 11h6M9 15h3',medal:'M8 3l4 6 4-6M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',land:'M3 15h18l-2 4H5zM6 11h12l2 4H4zM9 7h6l2 4H7zM15 9h6',naval:'M3 15l2 4h14l2-4zM6 15V11h12v4M11 11V6h3v5M4 15h16',air:'M2 13l9-3V4.5a1 1 0 0 1 2 0V10l9 3v2l-9-2v4l3 2v1.5l-4-1-4 1V19l3-2v-4l-9 2z',city:'M3 21V10l5-3v14M8 21V4h8v17M16 21V9h5v12M2 21h20M11 8h2M11 12h2M11 16h2',gear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M9 9.5c0-1.4 1.3-2 3-2s3 .7 3 2-1.3 1.8-3 2.3-3 1-3 2.4 1.3 2.3 3 2.3 3-.8 3-2',people:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 14.5c.6-.3 1.3-.5 2-.5 3.3 0 6 2.7 6 6',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 3',sword:'M4 20l6-6M8 18l-2-2M14 4h6v6L10 20l-6-6z',hist:'M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v4l3 2',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',brush:'M14 4l6 6-8 8H6v-6zM4 20l2-2'};
function pfIco(n,cls){var d=PFI[n]||PFI.star;return "<svg class='p8ico "+(cls||'')+"' viewBox='0 0 24 24' aria-hidden='true'><path d='"+d+"'/></svg>"}
var PFRW=function(r){var bv=r.g||Math.max(5,Math.round((r.c||500)/50));return "<span class='p8rw g'>"+fa(bv)+" شمش</span>"};
function pfClaimable(){return PFA.filter(function(a){return !S.ach[a.id]&&a.v()>=a.g}).length}
function pfAchCard(a){var v=Math.min(a.g,a.v()),f=v/a.g,got=!!S.ach[a.id],ok=!got&&f>=1;return "<div class='p8a"+(got?' got':ok?' ok':'')+"'><div class='p8a-ic'>"+pfIco(a.i)+"</div><div class='p8a-tx'><b>"+a.n+"</b><small>"+a.d+"</small><div class='p8bar'><i style='width:"+(f*100).toFixed(1)+"%'></i></div><small class='p8a-n'>"+num(v)+" / "+num(a.g)+"</small></div><div class='p8a-act'>"+PFRW(a.r)+(got?"<span class='p8done'>✓ ثبت شد</span>":ok?"<button class='p8btn' data-claim='"+a.id+"'>بگیر</button>":"")+"</div></div>"}
function pfMedal(m){var t=m.tier||0;return "<div class='p8md t"+t+"'><div class='p8md-a'>"+m.svg+"</div><b>"+esc(m.n)+"</b><small>"+(t?'درجه‌ی '+esc((GAME.tn||[])[t]||fa(t)):'هنوز نگرفته‌ای')+"</small><div class='p8bar'><i style='width:"+((m.f||0)*100).toFixed(1)+"%'></i></div><small class='p8a-n'>"+num(m.v||0)+" / "+num(m.goal||0)+"</small></div>"}
function pfNat(id){var L=GAME.nations||[];for(var i=0;i<L.length;i++)if(L[i].id===id)return L[i];return null}
function pfAgo(t){var d=Date.now()-t,m=Math.floor(d/6e4);if(m<1)return 'همین حالا';if(m<60)return fa(m)+' دقیقه پیش';var h=Math.floor(m/60);if(h<24)return fa(h)+' ساعت پیش';return fa(Math.floor(h/24))+' روز پیش'}
function pfDur(ms){var m=Math.round(ms/6e4);return m>0?fa(m)+' دقیقه':'—'}
function pfTitleName(){var a=S.pft&&PFA.filter(function(x){return x.id===S.pft&&S.ach[x.id]})[0];return a?a.n:''}

function __pfIns(cnt,star){
  var b='';for(var i=0;i<cnt;i++){var y=26-i*5;b+='<path d="M8 '+y+'L18 '+(y-6)+'L28 '+y+'" fill="none" stroke="#ffe188" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';}
  if(star)b+='<polygon points="18,6 20,11 25.5,11.5 21.3,15 22.6,20.5 18,17.4 13.4,20.5 14.7,15 10.5,11.5 16,11" fill="#ffe188" stroke="#4a2e04" stroke-width="0.8"/>';
  return '<svg viewBox="0 0 36 36"><rect x="2" y="2" width="32" height="32" rx="7" fill="rgba(0,0,0,.45)" stroke="#d9aa4b" stroke-width="1.4"/>'+b+'</svg>';
}
var DEFAULT_RANKS=[
  {l:1,n:'سرباز',svg:__pfIns(1,0)},{l:3,n:'سرجوخه',svg:__pfIns(2,0)},{l:6,n:'گروهبان',svg:__pfIns(3,0)},
  {l:10,n:'استوار',svg:__pfIns(2,1)},{l:15,n:'ستوان',svg:__pfIns(1,1)},{l:21,n:'سروان',svg:__pfIns(2,1)},
  {l:28,n:'سرگرد',svg:__pfIns(3,1)},{l:36,n:'سرهنگ',svg:__pfIns(3,1)},{l:46,n:'سرلشکر',svg:__pfIns(4,1)},
  {l:60,n:'فیلد مارشال',svg:__pfIns(5,1)}
];
var STARTER_TITLES=['فرماندهٔ ستاد','سردار جبهه','استراتژیست نبرد','نگهبان سنگر'];
function pfUid(){
  if(!S.player.uid){
    var raw=String(S.player.name||'TAK')+'_'+GENERALS.length;
    var h=48291;
    for(var i=0;i<raw.length;i++)h=(h*31+raw.charCodeAt(i))%900000+100000;
    S.player.uid='TAK-'+String(h).slice(0,5);
    try{save()}catch(_){}
  }
  return S.player.uid;
}
function pfFavFlagHTML(k){
  if(k==='IR')return '<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#239f40"/><rect y="6.6" width="30" height="6.8" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#da0000"/><circle cx="15" cy="10" r="2.2" fill="#da0000"/></svg>';
  return (typeof FLAG!=='undefined'&&FLAG[k])||'';
}
function pfComputedMedals(){
  if(GAME.medals&&GAME.medals.length)return GAME.medals;
  var genCnt=pfGen(),pkCnt=S.packsOpened||0,cups=S.player.cups||0,st=pfSt(),evCnt=0,upgCnt=0;
  Object.keys(S.coll||{}).forEach(function(id){
    var g=typeof G!=='undefined'?G[id]:null,c=S.coll[id];
    if(g&&g.theme)evCnt++;
    
  });
  var mk=function(n,d,val,steps,col){
    var t=0;for(var i=0;i<steps.length;i++)if(val>=steps[i])t=i+1;
    var nxt=steps[Math.min(t,steps.length-1)]||1,f=t>=steps.length?1:Math.min(1,val/nxt);
    var tc=['#7b8494','#d28b4d','#d6e4f2','#ffd65a','#7ae8ff'][t];
    var svg='<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="14" fill="'+col+'" stroke="'+tc+'" stroke-width="3"/><polygon points="24,16 26.5,22 33,22.8 28,27 29.5,33.5 24,30 18.5,33.5 20,27 15,22.8 21.5,22" fill="'+tc+'"/><path d="M16 4h16l-3 10h-10z" fill="'+tc+'" opacity=".88"/></svg>';
    return {n:n,d:d,tier:t,f:f,v:val,goal:nxt,svg:svg};
  };
  return [
    mk('کلکسیونر ژنرال‌ها','جذب فرماندهان به ستاد',genCnt,[3,12,30,60],'#27384d'),
    mk('گشایندهٔ صندوق','باز کردن صندوق‌های نبرد',pkCnt,[3,12,35,80],'#4a3216'),
    mk('صعود در لیگ','امتیاز کاپ فرماندهی',cups,[600,1400,2200,3200],'#3a254d'),
    mk('کارت‌های رویداد','جمع‌آوری فرماندهان فصلی',evCnt,[1,4,10,20],'#1c4542'),
    mk('پاس نبرد','پیشرفت در فصول بتل پس',S.bp&&S.bp.level||1,[5,12,22,30],'#3d1828'),
    mk('وفاداری به ستاد','تعداد روزهای حضور',pfLogin(),[1,5,14,30],'#1a3345'),
    mk('پادشاه میدان نبرد','برد و شرکت در مچ‌ها',(st.wins||0)*2+(st.games||0),[1,6,18,45],'#2f294a')
  ];
}

addEventListener('message',function(e){var d=e.data;if(d&&d.hubData===1&&window.__pfRedraw)setTimeout(window.__pfRedraw,0)});
if(PFONLY){document.documentElement.classList.add('pfonly');var _pfd=false,_pfgo=function(){if(_pfd)return;_pfd=true;try{parent.postMessage({hub:1,act:'pfReady'},'*')}catch(e){}},_pfo=function(){if(_pfd)return;if(!GAME.on){setTimeout(_pfo,120);return}_pfgo()};setTimeout(_pfo,60);setTimeout(_pfgo,2500)}

window.pfRecord=pfRecord;window.PFA=PFA;})();
