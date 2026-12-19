 
(function(){
var IDN={fas:'فاشیست',com:'کمونیست',dem:'دموکراسی'},ORD=['fas','com','dem'];
var GOV={fas:'حکومت تمامیت‌خواه',com:'دولت تک‌حزبی شورایی',dem:'جمهوری پارلمانی'};
var TTL={fas:'پیشوا',com:'دبیرکل',dem:'رئیس دولت'};
var BIO={
 GER:'آلمان بعد از سال‌ها تحقیر و بحران دوباره برخاسته است. صنایع سنگین و ارتش زرهی‌اش آماده‌اند و همسایه‌ها با نگرانی به مرزهایش نگاه می‌کنند.',
 ITA:'ایتالیا رؤیای امپراتوری را دنبال می‌کند. ناوگانش بر مدیترانه چشم دوخته و ارتشش آمادهٔ گسترش در بالکان و آفریقاست.',
 ESP:'اسپانیا تازه از جنگ داخلی بیرون آمده است. حکومت تازه با ارتشی آبدیده، تنگهٔ جبل‌الطارق و دروازهٔ مدیترانه را در دست دارد.',
 CSA:'آمریکا دوپاره شده است. ایالات جنوبی با حکومتی نظامی و ارتشی پرشمار، برای گرفتن تمام قاره آماده می‌شوند.',
 RUE:'سلطنت‌طلبان در غرب روسیه امپراتوری را دوباره برپا کرده‌اند. ارتش سفید با کینه‌ای قدیمی رو به شرق، به سرزمین شوراها نگاه می‌کند.',
 SOV:'سرزمین شوراها با کارخانه‌های بی‌پایان و میلیون‌ها سرباز، آمادهٔ جنگی طولانی است. زمستان و وسعت خاک، بزرگ‌ترین متحدانش هستند.',
 USA:'ایالات شمالی ثروتمندترین قدرت جهان است. صنعت عظیمش می‌تواند هزاران تانک و هواپیما بسازد، اگر به‌موقع بیدار شود.',
 GBR:'بریتانیا با بزرگ‌ترین نیروی دریایی جهان بر دریاها حکم می‌راند. جزیره امن است، اما امپراتوری‌اش در سراسر جهان پراکنده است.',
 FRA:'فرانسه پشت خط دفاعی مستحکمش نشسته است. ارتشی بزرگ و توپخانه‌ای قوی دارد، اما باید از هر دو طرف مراقب مرزهایش باشد.',
 POL:'لهستان میان دو غول گرفتار شده است. سوارنظامش شجاع است و مردمش سرسخت، اما برای زنده ماندن به متحد نیاز دارد.',
 TUR:'ترکیه بر تنگه‌های میان اروپا و آسیا نگهبانی می‌دهد. کوهستان‌هایش دژی طبیعی است و هر دو طرف جنگ دوستی‌اش را می‌خواهند.'
};
var BOTS=['General_Tiger','Shadow','Kian','Soroush','Marco','Hiro','Nima','AliReza','Viktor','Hans','Jack','Pierre','Ivan','Luca','Omar','Sven','Leo','Darius','Mehdi','Arash'];
var SIL="<svg class='cs-sil' viewBox='0 0 100 120' aria-hidden='true'><path d='M50 18c-12 0-21 6-24 15l-6 2c-2 1-2 4 0 5l7 2c1 10 9 19 23 19s22-9 23-19l7-2c2-1 2-4 0-5l-6-2c-3-9-12-15-24-15z'/><path d='M14 120c2-26 16-40 36-40s34 14 36 40z'/></svg>";
function por(n){var L=window.__LEADERS&&window.__LEADERS[n.id];return L?"<img class='cs-por' alt='' src='"+L+"'>":SIL}
function ideoImg(k){return window.__IDEO&&window.__IDEO[k]?"<img alt='' src='"+window.__IDEO[k]+"'>":''}
window.matchFind=function(k){
 var N=(GAME.nations||[]).slice();if(!N.length){gameAct('auto',{ideology:k});return}
 var P=N.filter(function(n){return n.play!==0});if(P.length)N=P;
 var T=20,left=T,iv=null,bt=null,done=false,mine=null,taken={},bi=0,cur=null;
 BOTS.sort(function(){return Math.random()-.5});
 var majors=N.filter(function(n){return n.major}).sort(function(a,b){return (a.ideo===k?0:1)-(b.ideo===k?0:1)||ORD.indexOf(a.ideo)-ORD.indexOf(b.ideo)});
 var minors=N.filter(function(n){return !n.major}).sort(function(a,b){return (a.ideo===k?0:1)-(b.ideo===k?0:1)||a.n.localeCompare(b.n,'fa')});
 cur=(majors.filter(function(n){return n.ideo===k})[0]||N[0]).id;
 function state(n){return mine===n.id?'me':taken[n.id]?'tk':(n.ideo===k&&!mine&&!done)?'ok':'off'}
 function big(n){var st=state(n);return "<button class='cs-ld "+st+(cur===n.id?' cur':'')+"' data-id='"+n.id+"'><div class='cs-pic' style='--fl:url("+n.flag+")'>"+por(n)+"<i class='cs-ib'>"+ideoImg(n.ideo)+"</i>"+(st==='tk'?"<em class='cs-tk'>"+taken[n.id]+"</em>":st==='me'?"<em class='cs-tk me'>تو</em>":"")+"</div><div class='cs-fl'><img alt='' src='"+n.flag+"'></div><b>"+n.n+"</b></button>"}
 function small(n){var st=state(n);return "<button class='cs-sm "+st+(cur===n.id?' cur':'')+"' data-id='"+n.id+"' title='"+n.n+" · "+IDN[n.ideo]+"'><img alt='' src='"+n.flag+"'><i class='cs-dot "+n.ideo+"'></i></button>"}
 function info(){var n=N.filter(function(x){return x.id===cur})[0];if(!n)return '';var st=state(n),bio=BIO[n.id]||('کشوری '+(n.major?'بزرگ':'کوچک')+' با '+fa(n.prov||0)+' استان. هر استانی که بگیری، قدرتت را بیشتر می‌کند؛ با اتحاد درست حتی یک کشور کوچک هم می‌تواند بازی را ببرد.');
  var btn=st==='ok'?"<button class='gbtn cs-go' data-go='"+n.id+"'>انتخاب "+n.n+"</button>":st==='me'?"<button class='gbtn cs-go' disabled>کشور تو</button>":st==='tk'?"<button class='gbtn cs-go' disabled>گرفته شد · "+taken[n.id]+"</button>":"<button class='gbtn cs-go' disabled>"+(mine?'کشورت را انتخاب کرده‌ای':'فقط کشورهای '+IDN[k])+"</button>";
  return "<div class='cs-p cs-inf'><h5>اطلاعات</h5><div class='cs-row'><span>رهبر</span><b>"+TTL[n.ideo]+(n.major?'':' کشور')+"</b></div><div class='cs-row'><span>ایدئولوژی</span><b>"+IDN[n.ideo]+"</b></div><div class='cs-row'><span>حکومت</span><b>"+GOV[n.ideo]+"</b></div><div class='cs-row'><span>پایتخت</span><b>"+(n.capN||'—')+"</b></div><div class='cs-row'><span>استان‌ها</span><b>"+fa(n.prov||0)+"</b></div><div class='cs-row'><span>شهرها</span><b>"+fa(n.city||0)+"</b></div><div class='cs-mini'>"+por(n)+"</div></div>"+
   "<div class='cs-p cs-mid'><h5>"+n.n+"</h5><div class='cs-em'><span class='cs-bf'><img alt='' src='"+n.flag+"'></span><span class='cs-bi'>"+ideoImg(n.ideo)+"</span></div><div class='cs-tags'><span>"+(n.major?'قدرت بزرگ':'کشور کوچک')+"</span><span class='i-"+n.ideo+"'>"+IDN[n.ideo]+"</span></div>"+btn+"</div>"+
   "<div class='cs-p cs-bio'><h5>تاریخچهٔ کوتاه</h5><p>"+bio+"</p></div>"}
 function draw(){var ok=N.filter(function(n){return n.ideo===k&&!taken[n.id]&&mine!==n.id}).length;
  top.innerHTML=majors.map(big).join('');flags.innerHTML=minors.map(small).join('');bot.innerHTML=info();
  tE.textContent=fa(Math.max(0,left));bar.style.width=((T-left)/T*100)+'%';
  msg.textContent=done?'کشورها انتخاب شدند؛ ورود به نبرد…':mine?'کشورت گرفته شد! منتظر بقیهٔ فرماندهان…':'یک کشور '+IDN[k]+' انتخاب کن، قبل از اینکه بقیه بگیرند · '+fa(ok)+' کشور آزاد'}
 var o=overlay("<div class='modal csm'>"+X+"<div class='cs-hd'><span class='cs-hi'>"+ideoImg(k)+"</span><div><h3>انتخاب کشور</h3><p class='cs-msg'></p></div><b class='cs-t'></b></div><div class='bar cs-bar'><i></i></div><div class='cs-top'></div><div class='cs-sep'><span>کشورهای دیگر</span><i class='cs-dot fas'></i>فاشیست<i class='cs-dot com'></i>کمونیست<i class='cs-dot dem'></i>دموکراسی</div><div class='cs-flags'></div><div class='cs-bot'></div></div>",{onclose:function(){clearInterval(iv);clearTimeout(bt);done=true}});
 var top=o.el.querySelector('.cs-top'),flags=o.el.querySelector('.cs-flags'),bot=o.el.querySelector('.cs-bot'),tE=o.el.querySelector('.cs-t'),bar=o.el.querySelector('.cs-bar i'),msg=o.el.querySelector('.cs-msg');
 o.el.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g){if(mine||done)return;var n=N.filter(function(x){return x.id===g.dataset.go})[0];if(!n||state(n)!=='ok')return;mine=n.id;try{sfx('league')}catch(x){}draw();finish(1400);return}
  var b=e.target.closest('[data-id]');if(b){cur=b.dataset.id;try{sfx('tick')}catch(x){}draw();if(innerWidth<760){var bb=o.el.querySelector('.cs-bot');if(bb&&bb.scrollIntoView)bb.scrollIntoView({behavior:'smooth',block:'nearest'})}}});
 o.el.addEventListener('dblclick',function(e){var b=e.target.closest('[data-id]');if(!b||mine||done)return;var n=N.filter(function(x){return x.id===b.dataset.id})[0];if(n&&state(n)==='ok'){mine=n.id;try{sfx('league')}catch(x){}draw();finish(1400)}});
 function freeList(){return N.filter(function(n){return !taken[n.id]&&mine!==n.id})}
 function botPick(){if(done)return;var F=freeList();if(!F.length)return;var mineLeft=F.filter(function(n){return n.ideo===k});var pool=F;if(!mine&&mineLeft.length<=1)pool=F.filter(function(n){return n.ideo!==k});if(!pool.length)return;var w=pool.map(function(n){return (n.major?6:1)*(n.ideo===k&&!mine?.5:1)});var s=w.reduce(function(a,b){return a+b},0),r=Math.random()*s,i=0;for(;i<pool.length;i++){r-=w[i];if(r<=0)break}var n=pool[Math.min(i,pool.length-1)];taken[n.id]=BOTS[bi++%BOTS.length];try{sfx('tick')}catch(x){}draw();bt=setTimeout(botPick,mine?140:(900+Math.random()*1100))}
 function finish(ms){clearTimeout(bt);bt=setTimeout(function rush(){var F=freeList();var c=0;while(F.length&&c<4){var n=F.splice(Math.floor(Math.random()*F.length),1)[0];taken[n.id]=BOTS[bi++%BOTS.length];c++}draw();if(F.length){bt=setTimeout(rush,110);return}done=true;clearInterval(iv);draw();setTimeout(function(){o.close();gameAct('auto',{ideology:k,nation:mine})},900)},ms)}
 iv=setInterval(function(){if(done)return;left--;if(left<=0&&!mine){var F=freeList().filter(function(n){return n.ideo===k});if(F.length){F.sort(function(a,b){return b.major-a.major});mine=F[0].id;try{toast('وقت تمام شد؛ کشور خودکار انتخاب شد.')}catch(x){}}finish(600)}draw()},1000);
 draw();bt=setTimeout(botPick,1600)};
})();
