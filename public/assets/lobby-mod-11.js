(function(){

var TER={"delattre":"mountain","tolbukhin":"plains","balck":"plains","hoth":"plains","stilwell":"forest","ozawa":"sea","maczek":"plains","bagramyan":"plains","ramsay":"sea","leclerc":"desert","anders":"mountain","yeremenko":"city","govorov":"snow","siilasvuo":"snow","krueger":"forest","eichelberger":"forest","koenig":"desert","kleist":"plains","truscott":"mountain","meretskov":"snow","kinkaid":"sea","papagos":"mountain","lutjens":"sea","rotmistrov":"plains","vian":"sea","hodges":"plains","fletcher":"sea","kurita":"sea","blamey":"forest","ushijima":"mountain","dempsey":"plains","imamura":"forest","patch":"plains","crerar":"plains","bastico":"desert","leeb":"plains","giraud":"desert","leese":"mountain","heinrichs":"forest","macarthur":"forest","konev":"plains","patton":"plains","guderian":"plains","eisenhower":"plains","manstein":"plains","montgomery":"desert","halsey":"sea","donitz":"sea","mannerheim":"snow","yamamoto":"sea","vasilevsky":"snow","slim":"forest","cunningham":"sea","degaulle":"plains","yamashita":"forest","bradley":"plains","juin":"mountain","nagumo":"sea","messe":"desert","spruance":"sea","vatutin":"plains","bock":"plains","brooke":"plains","model":"plains","malinovsky":"forest","oconnor":"desert","manteuffel":"snow","rundstedt":"plains","rommel":"desert","zhukov":"snow","rokossovsky":"snow","sturm":"snow","kuznetsov":"sea","graziani":"plains","timoshenko":"snow","clark":"forest","auchinleck":"desert","darlan":"sea","talvela":"snow","paulus":"city","wavell":"city","raeder":"sea","petrov":"forest","oktyabrsky":"sea","campioni":"sea","wainwright":"forest","weygand":"plains","homma":"forest","kuchler":"snow","takagi":"sea","bergonzoli":"mountain","ciliax":"sea","ito":"sea","iida":"forest","ruge":"forest","matsui":"sea","brauchitsch":"forest","gamelin":"plains","jodl":"plains","badoglio":"mountain","tojo":"forest","dill":"plains","cavallero":"plains","shimada":"sea","witzleben":"forest","roatta":"plains","scobie":"city","winkelman":"plains","mutaguchi":"forest","billotte":"mountain","pirzio":"plains","voroshilov":"snow","keitel":"plains","budyonny":"city","fredendall":"plains","percival":"forest","gariboldi":"mountain","georges":"mountain","chuikov":"city","chernyakhovsky":"plains","marshall":"plains","alexander":"mountain","alanbrooke":"plains","morshead":"desert","cariappa":"forest","kuribayashi":"mountain","terauchi":"forest","wingate":"forest","rommel_autumn":"forest","zhukov_autumn":"forest","patton_autumn":"forest","montgomery_autumn":"plains","guderian_winter":"snow","rokossovsky_winter":"snow","eisenhower_winter":"snow","manstein_winter":"snow","model_halloween":"forest","konev_halloween":"forest","macarthur_halloween":"sea","yamashita_halloween":"forest","degaulle_yalda":"city","chuikov_yalda":"city","bradley_yalda":"plains","slim_yalda":"forest","leclerc_valentine":"city","alexander_valentine":"mountain","messe_valentine":"desert","clark_valentine":"mountain","vasilevsky_nowruz":"plains","marshall_nowruz":"forest","wavell_nowruz":"plains","juin_nowruz":"mountain","arnold_christmas":"snow","kesselring_christmas":"snow","crerar_christmas":"snow","timoshenko_christmas":"snow","kuribayashi_chaharshanbe":"mountain","bock_chaharshanbe":"plains","vatutin_chaharshanbe":"plains","auchinleck_chaharshanbe":"desert","morshead_sahara":"desert","graziani_sahara":"desert","student_sahara":"desert","ridgway_sahara":"desert","rommel_doomsday":"desert","guderian_doomsday":"plains","zhukov_doomsday":"snow","eisenhower_doomsday":"plains"};
var TN={desert:'بیابان',snow:'برف و یخبندان',forest:'جنگل',mountain:'کوه و تپه',plains:'دشت',city:'شهر',sea:'دریا'};
var WEAK={desert:'snow',snow:'desert',forest:'desert',mountain:'plains',plains:'mountain',city:'plains'};
var GD={panzer:'تانک‌ها ۱۵٪ قوی‌ترند',infantry:'پیاده‌نظام و ضدتانک ۱۰٪ قوی‌ترند',artillery:'توپخانه ۲۰٪ قوی‌تر است',fortress:'در شهر و پشت استحکامات ۱۵٪ مقاوم‌تر',offensive:'در حمله ۱۰٪ قوی‌تر',defensive:'در دفاع ۱۰٪ قوی‌تر',battleline:'نبردناو و رزم‌ناو ۱۵٪ قوی‌ترند',uboat:'زیردریایی‌ها ۲۰٪ قوی‌ترند'};
var SIG={rommel:['روباه صحرا','panzer'],sturm:['طوفان آهنین','panzer'],guderian:['جنگ برق‌آسا','panzer'],patton:['خون و جرئت','panzer'],zhukov:['توفان آتش','artillery'],konev:['پیشروی سرخ','artillery'],eisenhower:['فرماندهٔ متفقین','offensive'],manstein:['ضربهٔ داس','offensive'],halsey:['گاو نر','offensive'],yamamoto:['ضربهٔ غافلگیرانه','offensive'],nimitz:['ناوگان اقیانوس','battleline'],donitz:['گرگ‌های دریا','uboat'],montgomery:['العلمین','defensive'],kesselring:['خط گوستاو','fortress'],mannerheim:['خط مانرهایم','fortress'],macarthur:['باز می‌گردم','infantry'],degaulle:['فرانسهٔ آزاد','infantry'],yamashita:['ببر مالایا','infantry'],rommel_autumn:['خزان آردن','panzer'],zhukov_autumn:['توفان خزان','artillery'],patton_autumn:['یورش برگ‌ریزان','panzer'],montgomery_autumn:['دژ پاییزی','defensive'],guderian_winter:['طوفان یخِ مسکو','panzer'],rokossovsky_winter:['شمشیر یخبندان','panzer'],eisenhower_winter:['سردار برف آردن','defensive'],manstein_winter:['مارشال طوفان برف','panzer'],model_halloween:['شبح خط مقدم','defensive'],konev_halloween:['شعلهٔ شب ارواح','artillery'],macarthur_halloween:['سایهٔ ماه خونین','infantry'],yamashita_halloween:['ببر نیمه‌شب','infantry'],degaulle_yalda:['مشعل بلندترین شب','panzer'],chuikov_yalda:['سنگربان شب یلدا','defensive'],bradley_yalda:['ستارهٔ شب چله','infantry'],slim_yalda:['نگهبان انار سرخ','infantry'],leclerc_valentine:['شوالیهٔ پاریس','panzer'],alexander_valentine:['نجیب‌زادهٔ جبهه','defensive'],messe_valentine:['قلب سرخ رم','defensive'],clark_valentine:['فاتح عاشقان رم','infantry'],vasilevsky_nowruz:['نوید بهار پیروزی','defensive'],marshall_nowruz:['معمار فصل نو','defensive'],wavell_nowruz:['سردار شکوفهٔ شرق','defensive'],juin_nowruz:['طلیعهٔ بهار کوهستان','infantry'],arnold_christmas:['ستارهٔ آسمان کریسمس','artillery'],kesselring_christmas:['عقاب شب برفی','defensive'],crerar_christmas:['نگهبان کاج‌های شمال','artillery'],timoshenko_christmas:['مارشال شب نور','infantry'],kuribayashi_chaharshanbe:['سردار آتش و حماسه','defensive'],bock_chaharshanbe:['مشت شعله‌ور','infantry'],vatutin_chaharshanbe:['جرقهٔ کورسک','panzer'],auchinleck_chaharshanbe:['شیر آتشین شب سوری','defensive'],morshead_sahara:['شیر طبرق و صحرا','defensive'],graziani_sahara:['کاروان صحرا','panzer'],student_sahara:['شاهین طوفان شن','infantry'],ridgway_sahara:['عقاب شنزار تونس','infantry'],rommel_doomsday:['ارباب زرهی روز قیامت','panzer'],guderian_doomsday:['طوفان زمردین بلیتزکریگ','panzer'],zhukov_doomsday:['مارشالِ نبرد نهایی','artillery'],eisenhower_doomsday:['فرماندهٔ کلِ ائتلاف قیامت','defensive']};
var NEED=[1,2,4,8],COST={common:[300,700,1500,3000],rare:[600,1500,3000,6000],epic:[1500,3500,7000,14000],legendary:[3000,7000,14000,28000]},XPR={common:150,rare:300,epic:600,legendary:1200};window.XPR=XPR;
var MAXLV=4;
function gx(g){var c=S.coll[g.id]||{lv:0,sh:0},s=g.st||{str:75,def:75,atk:75,spd:75};
 var st={str:s.str,def:s.def,atk:s.atk,spd:s.spd};var ter=TER[g.id]||null,weak=ter?WEAK[ter]||null:null;
 var sg=(g.rarity==='epic'||g.rarity==='legendary')?(SIG[g.id]||[g.spec==='naval'?'فرماندهٔ ناوگان':g.spec==='air'?'استاد آسمان':'فرماندهٔ کارکشته',g.spec==='naval'?'battleline':'offensive']):null;
 return {lv:0,sh:c.sh||0,st:st,base:s,ter:ter,weak:weak,sig:sg,cap:Math.round(14+(st.str-70)*.8),atk:Math.max(0,(st.atk-65)*.9),def:Math.max(0,(st.def-65)*.7),spd:Math.max(0,(st.spd-65)*.7),ovr:g.ovr||70,b:0}}
window.genX=gx;
function f1(v){return fa(Math.round(v))}
function backHTML(g){
 var x=gx(g),isEv=!!g.theme,lv=isEv?0:(x.lv||0);
 var A=(window.__V6_ASSETS&&window.__V6_ASSETS.skills)||{};
 var SKN=window.__V6_SKN||{};
 var SKD=window.__SK_DESC||{};
 var TM=(window.__THEME_META&&g.theme&&window.__THEME_META[g.theme])||null;
 var edLbl=TM?TM.label:({common:'معمولی',rare:'نادر',epic:'حماسی',legendary:'افسانه‌ای'})[g.rarity];
 var skRows=(g.sk||[]).map(function(s){
  var k=s[0],nm=SKN[k]||k,ic=A[k]||'',isDef=k.endsWith('_def');
  var val=window.__genSkillVal?window.__genSkillVal(s[1],lv):s[1];
  return '<div class="gd-skrow '+(isDef?'def':'atk')+'">'+
    '<div class="gd-skrow-ico">'+(ic?'<img alt="" src="'+ic+'">':'')+'</div>'+
    '<div class="gd-skrow-body">'+
      '<div class="gd-skrow-top"><b>'+nm+'</b><em>'+val+'</em></div>'+
      '<p>'+(SKD[k]||'مهارت فرماندهی ویژه در نبرد')+'</p>'+
    '</div>'+
  '</div>';
 }).join('');
  var isEv=!!g.theme,lv=isEv?0:(x.lv||0);
  var TI=window.__TER_ICO||(window.__TER_ICO={
    snow:'<svg viewBox="0 0 18 18" fill="none"><path d="M9 1.5v15M2.5 5.2l13 7.6M2.5 12.8l13-7.6M6.8 3.2L9 5l2.2-1.8M6.8 14.8L9 13l2.2 1.8" stroke="#9be7ff" stroke-width="1.6" stroke-linecap="round"/></svg>',
    forest:'<svg viewBox="0 0 18 18" fill="none"><polygon points="9,2 14,9 11.2,9 15,14 3,14 6.8,9 4,9" fill="#63d471" stroke="#184d22" stroke-width="1.1" stroke-linejoin="round"/><rect x="8" y="14" width="2" height="2.6" fill="#9a6e42"/></svg>',
    desert:'<svg viewBox="0 0 18 18" fill="none"><circle cx="13.2" cy="4.8" r="2.3" fill="#ffd15c"/><path d="M1.5 14Q5.5 8.5 9.5 12t7 1.5V16H1.5Z" fill="#e5aa4e"/></svg>',
    mountain:'<svg viewBox="0 0 18 18" fill="none"><polygon points="1.5,15 7,5.5 12.5,15" fill="#9eb2c4" stroke="#304050" stroke-width="1"/><polygon points="7.5,15 12,7 16.5,15" fill="#c6d6e4"/><polygon points="5.2,8.6 7,5.5 8.8,8.6 7.5,7.9 6.5,8.7" fill="#fff"/></svg>',
    plains:'<svg viewBox="0 0 18 18" fill="none"><path d="M1.5 13.5Q6.5 9.5 11.5 12.5T16.5 11.5V16H1.5Z" fill="#a8cf5a"/><path d="M4.5 11.8c.2-2.2 1.2-3.4 2.2-4.2M9 11.5c.3-2.5 1.1-4 2.3-4.8" stroke="#6aa034" stroke-width="1.3" stroke-linecap="round"/></svg>',
    city:'<svg viewBox="0 0 18 18" fill="none"><rect x="2" y="7" width="4" height="9" fill="#899cb0"/><rect x="7" y="3.5" width="4.5" height="12.5" fill="#b4c4d4"/><rect x="12" y="8.5" width="4" height="7.5" fill="#788ca0"/><path d="M8.5 5.5h1.5M8.5 8h1.5M3.5 9.5h1" stroke="#ffe082" stroke-width="1.1"/></svg>',
    sea:'<svg viewBox="0 0 18 18" fill="none"><path d="M1.5 10.5Q4.2 8 6.8 10.5t5.3 0 4.4 0" stroke="#6ccfff" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M1.5 14Q4.2 11.5 6.8 14t5.3 0 4.4 0" stroke="#3ca0e0" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>',
    air:'<svg viewBox="0 0 18 18" fill="none"><path d="M9 2l1.8 4.8 5.7 2-5.7 1.8L9 16l-1.8-5.4L1.5 8.8l5.7-2Z" fill="#b8dcff" stroke="#2c5b8c" stroke-width="1"/></svg>'
  });
  var terBadge=function(k,cls,lbl){
    var ic=TI[k]||'';
    return '<div class="gd-t '+cls+' ter-'+k+'">'+(ic?'<i class="gd-ti">'+ic+'</i>':'')+'<span>'+lbl+'</span></div>';
  };
  var subTxt=edLbl+' · اوورال '+fa(x.ovr);
  var autoMeds=(typeof window.__autoGenMedals==='function')?window.__autoGenMedals(g):[];
  var medRows=autoMeds.map(function(m){
    return '<div class="gd-medchip" title="'+m.name+' — '+m.desc+'">'+
      '<img alt="" src="'+(m.img||'')+'">'+
      '<b>'+m.name+'</b>'+
      '<em>'+m.bonus+'</em>'+
    '</div>';
  }).join('');
  return '<h4>'+g.name+'<small>'+subTxt+'</small></h4>'+
  '<div class="gd-back-skills">'+skRows+'</div>'+
  (medRows?'<div class="gd-back-meds-hdr">🎖 مدال‌های افتخار ژنرال</div><div class="gd-back-meds">'+medRows+'</div>':'');
}
window.genBackHTML=backHTML;
function sendXp(n){try{gameAct('addXp',n)}catch(e){}}
var DUP_BAR={common:3,rare:6,epic:12,legendary:25};
window.__genUpgCost=function(){return 0;};
window.hgDup=function(id){window.cstDrop&&window.cstDrop(id);var g=GENERALS.filter(function(q){return q.id===id})[0],c=S.coll[id];if(!c){S.coll[id]={lv:0,sh:0};return {fresh:1,bars:0,xp:0}}
 c.lv=0;var rar=(g&&g.rarity)||'common';
 var evXp=(g&&g.theme?(XPR[rar]||150):Math.round((XPR[rar]||150)*0.5));
 c.sh=(Number(c.sh)||0)+1;
 if(S.player)S.player.xp=(Number(S.player.xp)||0)+evXp;
 try{sendXp(evXp);}catch(_){}
 try{if(typeof addBpXp==='function')addBpXp(Math.round(evXp*0.35));}catch(_){}
 return {sh:c.sh,xp:evXp,bars:0,evDup:!!(g&&g.theme)}};
function openGD(id){
  var g=GENERALS.filter(function(q){return q.id===id})[0];
  if(!g)return;
  var RC={common:'#b9b39c',rare:'#4d8fd6',epic:'#a26bd8',legendary:'#f2c14e'};
  var TM0=(window.__THEME_META&&g.theme&&window.__THEME_META[g.theme])||null;
  var rc=TM0?TM0.color:(RC[g.rarity]||'#c9a54a');
  var m=overlay('<div class="modal gd gd-v15'+(TM0?' '+TM0.gdCls:'')+'" style="--rc:'+rc+'">'+X+
    '<div class="gd-fx-bg" aria-hidden="true"></div>'+
    '<div class="gd-left"><div class="gd-flip" title="برای دیدن پشت کارت کلیک کن"><div class="gd-in"><div class="gd-f"></div><div class="gd-b"></div></div></div><div class="gd-hint">برای دیدن پشت کارت کلیک کن</div>'+
    '<div class="gd-pvwrap"></div></div>'+
    '<div class="gd-p"></div></div>');
  var F=m.el.querySelector('.gd-f'),B=m.el.querySelector('.gd-b'),P=m.el.querySelector('.gd-p'),fl=m.el.querySelector('.gd-flip');
  var modalEl=m.el.querySelector('.gd'),fxBgEl=m.el.querySelector('.gd-fx-bg'),pvWrap=m.el.querySelector('.gd-pvwrap');
  fl.onclick=function(){fl.classList.toggle('b');try{sfx('reveal')}catch(e){}};
  var busy=false;
  function draw(){
    var tm=g.theme||'';
    var isEv=!!tm;
    var TM=(window.__THEME_META&&tm&&window.__THEME_META[tm])||null;
    rc=TM?TM.color:(RC[g.rarity]||'#c9a54a');
    if(modalEl){
      modalEl.style.setProperty('--rc',rc);
      ['gd-autumn','gd-storm','gd-winter','gd-halloween','gd-yalda','gd-valentine','gd-nowruz','gd-christmas','gd-chaharshanbe','gd-sahara','gd-doomsday'].forEach(function(cls){modalEl.classList.remove(cls)});
      if(TM)modalEl.classList.add(TM.gdCls);
    }
    if(fxBgEl){
      fxBgEl.innerHTML='';
      delete fxBgEl.dataset.ready;
      fxBgEl.className='gd-fx-bg'+(tm==='autumn'?' autumn-leaves is-aut':tm==='storm'?' is-stm':tm==='winter'?' winter-snow is-win':tm==='halloween'?' halloween-stage-fx is-hal':tm==='yalda'?' yalda-stage-fx is-yld':tm==='valentine'?' valentine-stage-fx is-val':tm==='nowruz'?' nowruz-stage-fx is-now':tm==='christmas'?' christmas-stage-fx is-xms':tm==='chaharshanbe'?' chaharshanbe-stage-fx is-cha':tm==='sahara'?' sahara-stage-fx is-sah':tm==='doomsday'?' doomsday-stage-fx is-doom':'');
      if(tm==='autumn'&&typeof __spawnAutumnStageLeaves==='function'){
        __spawnAutumnStageLeaves(fxBgEl,14);
      }else if(tm==='storm'){
        fxBgEl.innerHTML='<div class="gd-stm-clouds"></div><div class="gd-stm-rain"></div><div class="gd-stm-flash"></div>';
      }else if(tm==='winter'&&typeof __spawnWinterStageSnow==='function'){
        __spawnWinterStageSnow(fxBgEl,18);
      }else if(tm==='halloween'&&typeof __spawnHalloweenStageFx==='function'){
        __spawnHalloweenStageFx(fxBgEl,16);
      }else if(tm==='yalda'&&typeof __spawnYaldaStageFx==='function'){
        __spawnYaldaStageFx(fxBgEl,18);
      }else if(tm==='valentine'&&typeof __spawnValentineStageFx==='function'){
        __spawnValentineStageFx(fxBgEl,16);
      }else if(tm==='nowruz'&&typeof __spawnNowruzStageFx==='function'){
        __spawnNowruzStageFx(fxBgEl,18);
      }else if(tm==='christmas'&&typeof __spawnChristmasStageFx==='function'){
        __spawnChristmasStageFx(fxBgEl,18);
      }else if(tm==='chaharshanbe'&&typeof __spawnChaharshanbeStageFx==='function'){
        __spawnChaharshanbeStageFx(fxBgEl,18);
      }else if(tm==='sahara'&&typeof __spawnSaharaStageFx==='function'){
        __spawnSaharaStageFx(fxBgEl,18);
      }else if(tm==='doomsday'&&typeof __spawnDoomsdayStageFx==='function'){
        __spawnDoomsdayStageFx(fxBgEl,18);
      }else if(!tm){
        var _A0=window.__V6_ASSETS||{};
        var _gbg0=(_A0.bgs&&(_A0.bgs[g.bg]||_A0.bgs[g.country]||_A0.bgs.US))||'';
        var _sp='';
        for(var _si=0;_si<16;_si++){
          _sp+='<i class="gd-flag-spark" style="--x:'+((4+(_si*37)%92).toFixed(1))+'%;--sz:'+(3.5+(_si%4)*1.6).toFixed(1)+'px;--dur:'+(4.6+(_si%5)*0.9).toFixed(2)+'s;--del:'+(-((_si*0.85)%6)).toFixed(2)+'s;--sw:'+((_si%2?1:-1)*(16+(_si%4)*8))+'px"></i>';
        }
        fxBgEl.className='gd-fx-bg is-flag-bg';
        fxBgEl.innerHTML=(_gbg0?'<img class="gd-flag-bg v6-flag-img" alt="" src="'+_gbg0+'">':'')+'<div class="v6-flag-wave" aria-hidden="true"></div><div class="gd-flag-rays" aria-hidden="true"></div><div class="gd-flag-sparks" aria-hidden="true">'+_sp+'</div>';
      }
    }
    var c=S.coll[id];
    if(c){
      c.lv=0;
      c.sh=isEv?0:Math.max(0,Number(c.sh)||0);
    }
    var x=gx(g);
    var curLv=0;
    if(pvWrap){
      pvWrap.innerHTML=TM?'<button type="button" class="gd-pvbtn pv-'+tm+'" data-pv>'+TM.pvTxt+'</button>':'';
    }
    F.innerHTML=cardHTML(g,{level:0});
    B.innerHTML=backHTML(g);
    var baseKey=g.baseId||g.id;
    var vars=(window.__VARIANTS&&window.__VARIANTS[baseKey])||null;
    var vBar='';
    if(vars&&vars.length>1){
      vBar='<div class="gd-vbar" role="tablist" aria-label="نسخه‌های کارت">'+vars.map(function(vid){
        var vg=GENERALS.filter(function(q){return q.id===vid})[0];
        if(!vg)return '';
        var vTM=(window.__THEME_META&&vg.theme&&window.__THEME_META[vg.theme])||null;
        var ownV=!!S.coll[vid];
        return '<button type="button" class="gd-vbtn'+(vid===id?' on':'')+(vg.theme?' is-tm tm-'+vg.theme:'')+'" data-vid="'+vid+'">'+
          (vTM?'<span>'+vTM.short+'</span>':'<span>★ نسخهٔ اصلی</span>')+
          (ownV?'<i class="vown" title="دارا هستی">✓</i>':'')+
        '</button>';
      }).join('')+'</div>';
    }
    var evTimeBar=(isEv&&window.__EVENT_SCHED&&window.__EVENT_SCHED[tm]&&typeof window.__eventTimerHTML==='function')
      ?('<div class="gd-ev-time" data-ev-cd="'+tm+'">'+window.__eventTimerHTML(tm)+'</div>'):'';
    var edSub=TM?(' · '+TM.label):'';
    var h='<div class="gd-hdr"><h3>'+g.name+'<small>'+(g.nick||'')+edSub+' · اوورال '+fa(x.ovr)+'</small></h3>'+
      (isEv?'<div class="gd-ev-fixed">✦ کارت ویژهٔ رویداد</div>':'')+evTimeBar+vBar+'</div>';
    var A=(window.__V6_ASSETS&&window.__V6_ASSETS.skills)||{};
    var SKN=window.__V6_SKN||{};
    var SKD=window.__SK_DESC||{};
    h+='<div class="gd-box"><h5>اسکیل‌های فرماندهی</h5><div class="gd-sklist">'+
      (g.sk||[]).map(function(s){
        var skKey=s[0],isDef=skKey.endsWith('_def');
        var ic=A[skKey]||'';
        var nm=SKN[skKey]||skKey;
        var curV=window.__genSkillVal?window.__genSkillVal(s[1],0):s[1];
        return '<div class="gd-skcard gd-skcard-v56 '+(isDef?'def':'atk')+'">'+
          '<div class="gd-skhead">'+
            '<div class="gd-skico">'+(ic?'<img src="'+ic+'" alt="">':'')+'</div>'+
            '<div class="gd-sktit"><b>'+nm+'</b><span class="gd-sktag '+(isDef?'def':'atk')+'">'+(isDef?'دفاعی':'تهاجمی')+'</span></div>'+
            '<div class="gd-skval"><b>'+curV+'</b></div>'+
          '</div>'+
          '<p class="gd-skdesc">'+(SKD[skKey]||'مهارت فرماندهی در میدان نبرد.')+'</p>'+
        '</div>';
      }).join('')+'</div></div>';
    if(!c){
      var getNote=(TM&&TM.note)||'از پک‌ها، فروشگاه، بتل‌پس یا گردونه شانس به دست می‌آید.';
      h+='<div class="gd-box gd-lock"><h5>هنوز این کارت را نداری</h5><p class="gd-note">'+getNote+'</p></div>';
    }else{
      var dupBar=DUP_BAR[g.rarity]||3;
      h+='<div class="gd-box gd-ev-noup"><h5>در کلکسیون تو ✓</h5><p class="gd-note">این کارت با قدرت ثابت در میدان نبرد فعال است. هر نسخهٔ تکراری <b style="color:#ffe9a8">'+fa(dupBar)+' شمش</b> به حسابت اضافه می‌کند.</p></div>';
    }
    P.innerHTML=h;
  }
  m.el.addEventListener('click',function(e){
    var pv=e.target.closest('[data-pv]');
    if(pv){
      if(typeof openingFlow==='function')openingFlow({type:'legendary',bars:0,preview:1,cards:[{id:g.id,dup:false,lv:0}]});
      return;
    }
    var vb=e.target.closest('[data-vid]');
    if(vb&&vb.dataset.vid!==id){
      var nextG=GENERALS.filter(function(q){return q.id===vb.dataset.vid})[0];
      if(!nextG)return;
      id=nextG.id;g=nextG;
      try{sfx('tick')}catch(err){}
      fl.classList.remove('b');
      fl.classList.remove('vswap');void fl.offsetWidth;fl.classList.add('vswap');
      draw();
      return;
    }
    return;
  });
  draw();
}
window.openGenDetail=openGD;
window.openDetail=openGD;document.addEventListener('click',function(e){var t=e.target.closest('.ev-cards .gcard[data-id],.slide .gcard[data-id],.bp-v6wrap[data-bpcard]');if(!t)return;var gid=t.dataset.bpcard||t.dataset.id;if(gid){e.stopPropagation();openGD(gid);}},true);
document.addEventListener('click',function(e){var t=e.target.closest('.cg-tile[data-gid],.s3-g .ph[data-gid]');if(!t||e.target.closest('button'))return;e.stopPropagation();openGD(t.dataset.gid)},true);
})();