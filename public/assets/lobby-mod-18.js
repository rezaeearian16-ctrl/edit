
(function(){
  function faN(v){var F="۰۱۲۳۴۵۶۷۸۹";return String(v).replace(/\d/g,function(d){return F[d];});}
  var RANKS0=[
    {lv:0,n:"سرباز ۱",perk:"شروع خدمت · +۱۰ شمش",ico:0},
    {lv:3,n:"سرباز ۲",perk:"+۱۵ شمش",ico:1},
    {lv:6,n:"سرباز ۳",perk:"+۲۰ شمش",ico:2},
    {lv:10,n:"سرجوخه ۱",perk:"+۲۵ شمش",ico:3},
    {lv:14,n:"سرجوخه ۲",perk:"+۳۰ شمش",ico:4},
    {lv:18,n:"سرجوخه ۳",perk:"+۳۵ شمش",ico:5},
    {lv:23,n:"گروهبان ۱",perk:"+۴۰ شمش",ico:6},
    {lv:28,n:"گروهبان ۲",perk:"+۴۵ شمش",ico:7},
    {lv:34,n:"گروهبان ۳",perk:"+۵۰ شمش",ico:8},
    {lv:40,n:"استوار ۱",perk:"+۱ کلید فوری",ico:9},
    {lv:47,n:"استوار ۲",perk:"+۶۰ شمش",ico:10},
    {lv:54,n:"استوار ۳",perk:"+۷۰ شمش",ico:11},
    {lv:62,n:"ستوان ۱",perk:"+۸۰ شمش",ico:12},
    {lv:70,n:"ستوان ۲",perk:"+۱ کلید فوری",ico:13},
    {lv:79,n:"ستوان ۳",perk:"+۹۰ شمش",ico:14},
    {lv:88,n:"سروان ۱",perk:"+۱۰۰ شمش",ico:15},
    {lv:98,n:"سروان ۲",perk:"+۱ شناسنامه نام",ico:16},
    {lv:108,n:"سروان ۳",perk:"+۱۲۰ شمش",ico:17},
    {lv:120,n:"سرگرد ۱",perk:"+۱۴۰ شمش",ico:18},
    {lv:132,n:"سرگرد ۲",perk:"+۲ کلید فوری",ico:19},
    {lv:145,n:"سرگرد ۳",perk:"+۱۶۰ شمش",ico:20},
    {lv:160,n:"سرهنگ ۱",perk:"+۱۸۰ شمش",ico:21},
    {lv:175,n:"سرهنگ ۲",perk:"+۲۰۰ شمش",ico:22},
    {lv:192,n:"سرهنگ ۳",perk:"+۲ کلید فوری",ico:23},
    {lv:210,n:"سرتیپ",perk:"+۲۵۰ شمش",ico:24},
    {lv:235,n:"سرلشکر",perk:"+۳۰۰ شمش",ico:25},
    {lv:265,n:"سپهبد",perk:"+۴۰۰ شمش",ico:26},
    {lv:300,n:"فیلدمارشال کل",perk:"+۵۰۰ شمش · نشان افتخار",ico:27}
  ];
  function curLv(){
    if(typeof S==="undefined"||!S.player)return 0;
    if(typeof S.player.level!=="number"||isNaN(S.player.level))S.player.level=0;
    return Math.max(0,S.player.level);
  }
  function rkIdx0(lv){var idx=0;for(var i=0;i<RANKS0.length;i++)if(lv>=RANKS0[i].lv)idx=i;return idx;}

  var CREST_SVG='<svg class="ww2-crest" viewBox="0 0 64 42" fill="none" aria-hidden="true">'
    +'<path d="M4 10h18l5 6h10l5-6h18l-5 6h-10l-4 5h-18l-4-5H9z" fill="#4a371d" stroke="#1f160b" stroke-width="1.5"/>'
    +'<circle cx="32" cy="24" r="11" fill="#e6d2a2" stroke="#4a371d" stroke-width="2.2"/>'
    +'<polygon points="32,16 34.4,21.5 40.3,22 35.8,25.8 37.2,31.5 32,28.4 26.8,31.5 28.2,25.8 23.7,22 29.6,21.5" fill="#7d1f1b"/>'
    +'</svg>';
  var SIG_SVG='<svg viewBox="0 0 120 30" aria-hidden="true"><path d="M8 22 C18 8,24 24,34 15 C42 7,46 25,58 14 C68 6,72 22,86 16 C96 12,104 19,114 13"/></svg>';
  var IC={
    cup:'<svg class="ww2-ic" viewBox="0 0 16 16"><path d="M3 2h10v3c0 2.5-1.8 4.4-4 4.8V12h3v2H4v-2h3V9.8C4.8 9.4 3 7.5 3 5V2zm-2 1h2v3H1V3zm12 0h2v3h-2V3z"/></svg>',
    sword:'<svg class="ww2-ic" viewBox="0 0 16 16"><path d="M12 1h3v3l-7 7 2 2-1.5 1.5-2-2-2 2-1.5-1.5 2-2-2-2L4.5 7.5l2 2L12 1z"/></svg>',
    star:'<svg class="ww2-ic" viewBox="0 0 16 16"><polygon points="8,1 10,6 15,6 11,9.5 12.5,14.5 8,11.5 3.5,14.5 5,9.5 1,6 6,6"/></svg>',
    medal:'<svg class="ww2-ic" viewBox="0 0 16 16"><path d="M4 1h3l1 4 1-4h3l-2 6H6L4 1zm4 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg>',
    key:'<svg class="ww2-ic" viewBox="0 0 16 16"><path d="M5 3a4 4 0 1 0 3.5 5.9L11 11.4V14h3v-2h-1v-1.6l-3.6-3.6A4 4 0 0 0 5 3zm0 2.5A1.5 1.5 0 1 1 5 8.5a1.5 1.5 0 0 1 0-3z"/></svg>'
  };

  window.openProfile=function(arg){
    if(arg==="med"&&typeof window.openMedals==="function")return window.openMedals();
    var p=(typeof S!=="undefined"&&S.player)?S.player:{name:"فرمانده",level:0,cups:0,bars:0,vkeys:1,idCards:1};
    var lv=curLv(), ri=rkIdx0(lv), li=(typeof leagueOf==="function")?leagueOf(p.cups||0):0;
    var RK=window.__PX_RANKS||[], LG=window.__PX_LEAGUES||[];
    var ownCnt=(S&&S.coll)?Object.keys(S.coll).length:0;
    var medCnt=0;
    if(S&&S.genMedals){Object.keys(S.genMedals).forEach(function(k){medCnt+=(S.genMedals[k]||[]).length;});}
    var st=(typeof GAME!=="undefined"&&GAME.stats)?GAME.stats:(S.pst||{});
    var games=st.games||st.matches||0, wins=st.wins||st.firsts||0;
    var serial="HQ-1939-"+String(1042+((lv+1)*137)%8900);
    var tab="book";

    try{document.querySelectorAll('.ovl.pfo').forEach(function(o){o.remove();});}catch(e){} var m=overlay('<div class="modal ww2-book-modal">'+(typeof X!=="undefined"?X:'<button class="xbtn" data-close>✕</button>')
      +'<div class="ww2-book-top"><div><h3>دفترچه شناسنامه نظامی · ستاد جنگ ۱۹۳۹</h3><small>سند هویت و مجوز تردد افسران در جبهه‌های جنگ جهانی دوم (SOLDBUCH)</small></div>'
      +'<div class="ww2-book-tabs"><button type="button" class="ww2-btab on" data-t="book">شناسنامه مهردار</button><button type="button" class="ww2-btab" data-t="av">عکس پرسنلی</button></div></div>'
      +'<div id="ww2PfBody"></div></div>');
    try{var ov=m.el.closest(".ovl");if(ov)ov.classList.add("pfo");}catch(e){}

    function drawBook(){
      var bd=m.el.querySelector("#ww2PfBody");
      if(tab==="book"){
        var avHtml="";
        try{
          if(typeof avatarArt==="function"&&p.avatar)avHtml=avatarArt(p.avatar);
          else{var avEl=document.getElementById("avatar");if(avEl)avHtml=avEl.innerHTML;}
        }catch(e){}
        bd.innerHTML=
          '<div class="ww2-cover-wrap">'
          +'<i class="ww2-corner tr"></i><i class="ww2-corner tl"></i><i class="ww2-corner br"></i><i class="ww2-corner bl"></i>'
          +'<div class="ww2-spread">'
          +'<div class="ww2-page">'
          +'<div class="ww2-serial-strip"><span>برگ ۱ · هویت افسر</span><span dir="ltr">SERIE 1939 · '+serial+'</span></div>'
          +'<div class="ww2-page-hdr">'+CREST_SVG+'<b>وزارت جنگ · ستاد کل فرماندهی ۱۹۳۹</b><small>دفترچه شناسنامه رسمی و بازرسی دژبانی (SOLDBUCH)</small></div>'
          +'<div class="ww2-photo-row">'
          +'<div class="ww2-photo-box"><i class="ww2-rivet"></i>'+(avHtml||"★")
          +'<div class="ww2-round-stamp"><span>ستاد کل ۱۹۳۹</span><em>بازرسی هویت</em><span>★ تأیید شد ★</span></div>'
          +'</div></div>'
          +'<div class="ww2-field"><span>نام و نشان افسر:</span><b id="ww2CurName">'+(p.name||"فرمانده")+'</b></div>'
          +'<div class="ww2-field"><span>شماره شناسنامه:</span><b dir="ltr">'+serial+'</b></div>'
          +'<div class="ww2-field"><span>درجه نظامی:</span><b>'+RANKS0[ri].n+' (سطح '+faN(lv)+')</b></div>'
          +'<div class="ww2-field"><span>رسته و لیگ:</span><b>لیگ '+(LEAGUES[li]?LEAGUES[li].n:"—")+'</b></div>'
          +'<div class="ww2-field"><span>وضعیت اعزام:</span><b>فعال در خط مقدم ۱۹۳۹</b></div>'
          +'<div class="ww2-seals">'
          +'<button type="button" class="ww2-seal-btn" id="ww2RkBtn"><img src="'+(RK[RANKS0[ri]&&RANKS0[ri].ico!=null?RANKS0[ri].ico:Math.min(RK.length-1,ri)]||"")+'" alt=""><span>جدول درجات</span></button>'
          +'<button type="button" class="ww2-seal-btn" id="ww2LgBtn"><img src="'+(LG[li]||"")+'" alt=""><span>لیگ '+((LEAGUES[li]&&LEAGUES[li].n)||"")+'</span></button>'
          +'</div>'
          +'<div class="ww2-sig-row"><div class="ww2-sig">'+SIG_SVG+'<span>امضای فرمانده ستاد</span></div>'
          +'<div class="ww2-rect-stamp"><span>مجوز تردد جبهه</span><span>مهردار رسمی · محرمانه</span></div></div>'
          +'</div>'
          +'<div class="ww2-page">'
          +'<div class="ww2-serial-strip"><span>برگ ۲ · سوابق و ظهرنویسی</span><span dir="ltr">ARCHIV 1939–1945</span></div>'
          +'<div class="ww2-page-hdr"><b>کارنامه عملیاتی و دارایی‌های ستاد</b><small>ثبت رسمی بایگانی فرماندهی کل</small></div>'
          +'<div class="ww2-field"><span>'+IC.cup+' امتیاز لیگ (کاپ):</span><b>'+faN(p.cups||0)+' کاپ</b></div>'
          +'<div class="ww2-field"><span>'+IC.sword+' کارنامه نبرد:</span><b>'+faN(wins)+' پیروزی از '+faN(games)+' نبرد</b></div>'
          +'<div class="ww2-field"><span>'+IC.star+' فرماندهان ستاد:</span><b>'+faN(ownCnt)+' از ۲۳۹ فرمانده</b></div>'
          +'<div class="ww2-field"><span>'+IC.medal+' مدال‌های نصب‌شده:</span><b>'+faN(medCnt)+' مدال فعال <button type="button" class="ww2-seal-btn" id="ww2MdlBtn" style="padding:2px 7px;font-size:10.5px">مدال‌ها</button></b></div>'
          +'<div class="ww2-field"><span><i class="ic ic-bar"></i> ذخیره شمش طلا:</span><b>'+faN(Math.round(p.bars||0))+' شمش</b></div>'
          +'<div class="ww2-field"><span>'+IC.key+' کلید فوری صندوق:</span><b>'+faN(p.vkeys||0)+' کلید</b></div>'
          +'<div class="ww2-rename-box">'
          +'<label><span>ظهرنویسی و اصلاح نام در شناسنامه</span><span>مجوز باقی‌مانده: '+faN(p.idCards||0)+'</span></label>'
          +'<div class="ww2-rename-row"><input id="ww2NameInp" maxlength="8" placeholder="نام جدید فرمانده…" value="'+(p.name||"")+'"><button type="button" id="ww2SaveName">مهر و ثبت</button></div>'
          +'</div>'
          +'</div></div></div>';

        bd.querySelector("#ww2RkBtn").onclick=function(){m.close();window.openLevels();};
        bd.querySelector("#ww2LgBtn").onclick=function(){m.close();window.openLeague();};
        var mb=bd.querySelector("#ww2MdlBtn");
        if(mb)mb.onclick=function(){m.close();if(typeof window.openMedals==="function")window.openMedals();};
        bd.querySelector("#ww2SaveName").onclick=function(){
          var val=(bd.querySelector("#ww2NameInp").value||"").trim();
          if(val.length<2){try{toast("نام باید حداقل ۲ حرف باشد.",true);}catch(e){}return;}
          try{var _chkFn=(window.parent&&window.parent.__checkCommanderName)||window.__checkCommanderName;if(_chkFn){var _nr=_chkFn(val);if(!_nr.ok){toast(_nr.error,true);return;}val=_nr.name;}}catch(_){}
          if((S.player.idCards||0)<=0){try{toast("مجوز تغییر نام در شناسنامه ندارید!",true);}catch(e){}return;}
          S.player.name=val;try{localStorage.setItem('setad-guest-name',val);}catch(_){}S.player.idCards=Math.max(0,(S.player.idCards||1)-1);
          try{save();renderTop();}catch(e){}
          var pn=document.getElementById("pname");if(pn)pn.textContent=val;
          if(window.__pushProfileSync)window.__pushProfileSync();
          try{sfx("coin");toast("نام شما در شناسنامه نظامی به «"+val+"» مهر و ثبت شد!");}catch(e){}
          drawBook();
        };
      }else{
        var avKeys=(typeof AV!=="undefined")?Object.keys(AV):[];
        var curAv=p.avatar||avKeys[0]||"";
        bd.innerHTML='<div class="ww2-cover-wrap"><div class="ww2-av-sheet"><div class="idc-av-grid">'+avKeys.map(function(k){
          var art=(typeof avatarArt==="function")?avatarArt(k):"★";
          var nm=(AV[k]&&AV[k].n)||k;
          return '<button type="button" class="idc-av-it'+(k===curAv?' on':'')+'" data-av="'+k+'"><div class="avb">'+art+'</div><span>'+nm+'</span></button>';
        }).join('')+'</div></div></div>';
        bd.querySelectorAll(".idc-av-it").forEach(function(b){
          b.onclick=function(){
            S.player.avatar=b.dataset.av;try{save();renderTop();}catch(e){}
            if(window.__pushProfileSync)window.__pushProfileSync();
            try{toast("عکس پرسنلی شناسنامه تغییر کرد!");}catch(e){}
            drawBook();
          };
        });
      }
    }

    m.el.querySelectorAll(".ww2-btab").forEach(function(t){
      t.onclick=function(){
        m.el.querySelectorAll(".ww2-btab").forEach(function(x){x.classList.remove("on");});
        t.classList.add("on");tab=t.dataset.t;drawBook();
      };
    });
    drawBook();
    if(window.__pushProfileSync)window.__pushProfileSync();
    return m;
  };
  window.openIdCard=window.openProfile;
  try{openProfile=window.openProfile;}catch(e){}

  window.openMedals=function(){
    var M=window.__PX_MEDALS||[];
    if(typeof S!=="undefined"){S.medals=S.medals||{};S.genMedals=S.genMedals||{};}
    var cat="all", selId=M[0]?M[0].id:"", selGen="";
    var ownedGens=(typeof GENERALS!=="undefined"?GENERALS:[]).filter(function(g){return !g.theme&&S&&S.coll&&S.coll[g.id];}).sort(function(a,b){return (b.ovr||0)-(a.ovr||0);});
    if(!ownedGens.length&&typeof GENERALS!=="undefined")ownedGens=GENERALS.filter(function(g){return !g.theme;}).slice(0,12);
    if(ownedGens.length)selGen=ownedGens[0].id;

    var cntOf=function(c){return c==="all"?M.length:M.filter(function(x){return x.cat===c;}).length;};
    var m=overlay('<div class="modal mdl-modal v329-vault">'+(typeof X!=="undefined"?X:'<button class="xbtn" data-close>✕</button>')
      +'<div class="v329-vault-nav"><button type="button" class="v329-vn on" data-vnav="mdl"><img class="v358-vn-ic" src="/assets/img/ui/icon_medals_v358.webp?v=358" alt=""> مدال‌ها</button><button type="button" class="v329-vn" data-vnav="skl"><img class="v358-vn-ic" src="/assets/img/ui/icon_skills_v358.webp?v=358" alt=""> اسکیل‌ها</button><button type="button" class="v329-vn" data-vnav="skn"><img class="v358-vn-ic" src="/assets/img/ui/icon_skins_v358.webp?v=358" alt=""> اسکین‌ها</button></div><div class="mdl-hdr"><div><h3>خزانه مدال‌ها و نشان‌های افتخار ۱۹۳۹</h3><small>مدال را انتخاب کنید و روی هر فرمانده نصب کنید تا بوست واقعی آن در نبردهای مچ فعال شود (حداکثر ۳ مدال برای هر فرمانده)</small></div></div>'
      +'<div class="mdl-tabs" id="mdlTabs">'
      +'<button type="button" class="mdl-tab on" data-c="all">همه ('+faN(cntOf("all"))+')</button>'
      +'<button type="button" class="mdl-tab" data-c="atk">تهاجمی ('+faN(cntOf("atk"))+')</button>'
      +'<button type="button" class="mdl-tab" data-c="def">دفاعی ('+faN(cntOf("def"))+')</button>'
      +'<button type="button" class="mdl-tab" data-c="airsea">هوایی و دریایی ('+faN(cntOf("airsea"))+')</button>'
      +'<button type="button" class="mdl-tab" data-c="special">ویژه ('+faN(cntOf("special"))+')</button>'
      +'</div><div class="mdl-body"><div class="mdl-grid" id="mdlGrid"></div><div class="mdl-detail" id="mdlDet"></div></div></div>');

    function draw(){
      var list=M.filter(function(x){return cat==="all"||x.cat===cat;});
      var grid=m.el.querySelector("#mdlGrid"), det=m.el.querySelector("#mdlDet");
      if(!list.some(function(x){return x.id===selId;})&&list.length)selId=list[0].id;
      grid.innerHTML=list.map(function(x){
        var usedBy=Object.keys(S.genMedals||{}).filter(function(gk){return (S.genMedals[gk]||[]).indexOf(x.id)>=0;}).length;
        return '<button type="button" class="mdl-it'+(x.id===selId?' on':'')+(usedBy?' eq':'')+'" data-mid="'+x.id+'">'
          +'<img src="'+x.img+'" alt=""><b>'+x.name+'</b><span>'+x.bonus+'</span>'
          +'<i class="mdl-rar-tag">'+x.rarity+'</i>'
          +(usedBy?'<em>✓ روی '+faN(usedBy)+' ژنرال</em>':'')
          +'</button>';
      }).join("");

      var cur=M.filter(function(x){return x.id===selId;})[0]||M[0];
      if(cur){
        var holders=(typeof GENERALS!=="undefined"?GENERALS:[]).filter(function(g){
          if(g.theme)return false;
          var ms=(typeof window.__autoGenMedals==="function")?window.__autoGenMedals(g):[];
          return ms.some(function(z){return z.id===cur.id;});
        }).slice(0,8);
        var hChips=holders.map(function(g){
          return '<span class="mdl-eq-chip">'+g.name+'</span>';
        }).join("");
        det.innerHTML=
          '<div class="mdl-pedestal"><img class="mdl-big" src="'+cur.img+'" alt=""><div>'
          +'<h4>'+cur.name+'</h4>'
          +'<div class="mdl-b"><span class="mb-bon">'+cur.bonus+'</span><span class="mb-rar">'+cur.rarity+'</span></div>'
          +'</div></div>'
          +'<p>'+cur.desc+'</p>'
          +'<div class="mdl-gen-assign"><h5>🎖 کسب خودکار توسط ژنرال‌ها</h5>'
          +'<small style="display:block;color:#d6c7a3;line-height:1.6">این مدال به‌صورت دستی نصب نمی‌شود؛ ژنرال‌ها بر اساس رسته، مهارت‌ها و افتخارات میدانی خود این مدال را کسب می‌کنند و اطلاعات کامل آن در پشت کارت هر ژنرال ثبت شده است.</small>'
          +(hChips?'<div class="mdl-eq-chips" style="margin-top:8px">'+hChips+'</div>':'')
          +'</div>';
      }
      grid.querySelectorAll(".mdl-it").forEach(function(b){
        b.onclick=function(){selId=b.dataset.mid;try{sfx("tick");}catch(e){}draw();};
      });
    }
    m.el.querySelectorAll('[data-vnav]').forEach(function(vb){vb.onclick=function(){var k=vb.dataset.vnav;if(k==='mdl')return;m.close();if(k==='skl'&&window.openSkills)window.openSkills();if(k==='skn'&&window.openSkins)window.openSkins();};});
    m.el.querySelector("#mdlTabs").onclick=function(e){
      var t=e.target.closest(".mdl-tab");if(!t)return;
      m.el.querySelectorAll(".mdl-tab").forEach(function(x){x.classList.remove("on");});
      t.classList.add("on");cat=t.dataset.c;draw();
    };
    draw();
    return m;
  };
})();
