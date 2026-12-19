
(function(){
  if(window.__v201SeasonInit)return;
  window.__v201SeasonInit=1;
  window.openLeaderboard=function(tab0){
    if(typeof overlay!=='function')return;
    var curTab=tab0||'week';
    var baseWeek=[
      {name:'General_Tiger',cups:3420,wins:48},{name:'Ivan_88',cups:3185,wins:41},
      {name:'Soroush',cups:2890,wins:36},{name:'Shadow',cups:2640,wins:32},
      {name:'Nima',cups:2310,wins:27},{name:'AliReza',cups:1980,wins:22},
      {name:'Kian',cups:1715,wins:18},{name:'Hiro',cups:1490,wins:15},
      {name:'Leon',cups:1210,wins:11}
    ];
    var m=overlay('<div class="modal lb-v2" role="dialog" aria-label="جدول رتبه‌بندی">'+X+
      '<div class="lb-hdr"><div><h3>جدول رتبه‌بندی فرماندهان</h3><small>رقابت کاپ هفتگی و فصلی ستاد جنگ ۱۹۳۹</small></div></div>'+
      '<div class="lb-tabs" id="lbTabs"><button class="lb-tab on" data-lbt="week">رتبه‌بندی هفتگی</button><button class="lb-tab" data-lbt="season">رده‌بندی فصل</button><button class="lb-tab" data-lbt="leagues">لیگ‌ها</button></div>'+
      '<div class="lb-list" id="lbList"></div>'+
      '<div class="lb-me-foot" id="lbMeFoot"></div></div>');
    var listEl=m.el.querySelector('#lbList'),footEl=m.el.querySelector('#lbMeFoot');
    var toF=function(v){return typeof fa==='function'?fa(v):String(v)};
    function render(){
      m.el.querySelectorAll('.lb-tab').forEach(function(b){b.classList.toggle('on',b.dataset.lbt===curTab)});
      var meName=(typeof S!=='undefined'&&S&&S.player&&S.player.name)||'فرمانده';
      var meCups=Number((typeof S!=='undefined'&&S&&S.player&&S.player.cups)||0);
      var meWins=Number((typeof GAME!=='undefined'&&GAME&&GAME.stats&&GAME.stats.wins)||(S&&S.pst&&S.pst.firsts)||0);
      var meGens=typeof S!=='undefined'&&S&&S.coll?Object.keys(S.coll).length:0;
      if(curTab==='leagues'){
        var meLi=typeof leagueOf==='function'?leagueOf(meCups):0;
        var Ls=typeof LEAGUES!=='undefined'?LEAGUES:[];
        listEl.innerHTML=Ls.map(function(L,k){
          var isMe=k===meLi;
          return '<div class="lb-row'+(isMe?' me':'')+'">'+
            '<span class="lb-rk">'+toF(k+1)+'</span>'+
            '<span class="lb-lgico">'+(typeof leagueBadge==='function'?leagueBadge(k):'🏆')+'</span>'+
            '<div class="lb-info"><b>'+L.n+(isMe?' <span class="wkt-tag">لیگ شما</span>':'')+'</b><small>'+L.theme+'</small></div>'+
            '<div class="lb-score"><span>'+toF(L.min.toLocaleString('en-US'))+'+ 🏆</span><small>حداقل کاپ</small></div></div>';
        }).join('');
        footEl.innerHTML='<span>لیگ فعلی شما: <b>'+(Ls[meLi]?Ls[meLi].n:'—')+'</b></span><span><b>'+toF(meCups.toLocaleString('en-US'))+' 🏆</b></span>';
        return;
      }
      var mult=curTab==='season'?1.18:1;
      var rows=baseWeek.map(function(x,idx){
        return {name:x.name,cups:Math.round(x.cups*mult),wins:x.wins+(curTab==='season'?idx*3:0),me:false};
      });
      rows.push({name:meName,cups:meCups,wins:meWins,me:true});
      rows.sort(function(a,b){return b.cups-a.cups});
      var myRk=1;
      rows.forEach(function(r,idx){if(r.me)myRk=idx+1;});
      listEl.innerHTML=rows.map(function(r,idx){
        var rk=idx+1,li=typeof leagueOf==='function'?leagueOf(r.cups):0;
        var lName=(typeof LEAGUES!=='undefined'&&LEAGUES[li])?LEAGUES[li].n:'ستوان';
        var medal=rk===1?'🥇 ':rk===2?'🥈 ':rk===3?'🥉 ':'';
        return '<div class="lb-row'+(rk<=3?' r'+rk:'')+(r.me?' me':'')+'">'+
          '<span class="lb-rk">'+toF(rk)+'</span>'+
          '<span class="lb-lgico">'+(typeof leagueBadge==='function'?leagueBadge(li):'🏆')+'</span>'+
          '<div class="lb-info"><b>'+medal+r.name+(r.me?' <span class="wkt-tag">شما</span>':'')+'</b><small>لیگ '+lName+(r.me?' · '+toF(meGens)+' ژنرال':' · '+toF(r.wins)+' پیروزی')+'</small></div>'+
          '<div class="lb-score"><span>'+toF(r.cups.toLocaleString('en-US'))+' 🏆</span><small>'+(curTab==='season'?'فصل جاری':'هفتگی')+'</small></div></div>';
      }).join('');
      footEl.innerHTML='<span>رتبهٔ فعلی شما: <b>#'+toF(myRk)+'</b> از '+toF(rows.length)+'</span><span><b>'+toF(meCups.toLocaleString('en-US'))+' 🏆</b></span>';
    }
    m.el.addEventListener('click',function(e){
      var b=e.target.closest('.lb-tab');if(!b)return;
      curTab=b.dataset.lbt;try{sfx('tick')}catch(_){}render();
    });
    render();
  };

  function openSocial(kind){
    var url=kind==='tg'?'https://t.me/taksquad':'https://youtube.com/@taksquad';
    var label=kind==='tg'?'تلگرام':'یوتیوب';
    try{if(typeof sfx==='function')sfx('click')}catch(_){}
    var w=null;
    try{w=window.open(url,'_blank');if(w)w.opener=null}catch(e){}
    if(!w){try{parent.postMessage({hub:1,act:'openUrl',arg:url},'*')}catch(e){}}
    try{navigator.clipboard&&navigator.clipboard.writeText(url)}catch(e){}
    try{if(typeof toast==='function')toast('صفحهٔ '+label+' ستاد جنگ ('+url.replace('https://','')+') آماده است و لینک کپی شد.')}catch(_){}
  }

  var EV_CHEST_URIS={"doomsday":"/assets/img/chests/chest_ev_doomsday_anim.webp?v=353","sahara":"/assets/img/chests/chest_ev_sahara_anim.webp?v=353","autumn":"/assets/img/chests/chest_ev_autumn_anim.webp?v=353","winter":"/assets/img/chests/chest_ev_winter_anim.webp?v=353","halloween":"/assets/img/chests/chest_ev_halloween_anim.webp?v=353","yalda":"/assets/img/chests/chest_ev_yalda_anim.webp?v=353","valentine":"/assets/img/chests/chest_ev_valentine_anim.webp?v=353","nowruz":"/assets/img/chests/chest_ev_nowruz_anim.webp?v=353","christmas":"/assets/img/chests/chest_ev_christmas_anim.webp?v=353","chaharshanbe":"/assets/img/chests/chest_ev_chaharshanbe_anim.webp?v=353"};
  window.__EV_CHEST_URIS=EV_CHEST_URIS;window.__TRN_GEN_URI="/assets/img/c6660229470219.webp";
  var EV_LIST=['doomsday','autumn','winter','yalda','christmas'];

  function rollEventChest(evKey,count,evRate,coinMin,coinMax,pityAdd){
    var TM=(window.__THEME_META&&window.__THEME_META[evKey])||{label:evKey,color:'#f5ca4c'};
    var evPool=GENERALS.filter(function(g){return g.theme===evKey});
    var unowned=evPool.filter(function(g){return !S.coll[g.id]});
    var baseByRar=function(r){return GENERALS.filter(function(g){return !g.theme&&!g.bpOnly&&g.rarity===r})};
    S.evPity=S.evPity||{};
    var pity=Number(S.evPity[evKey]||0);
    var hits=0,results=[];
    var pickW=function(w){
      var tot=0,k;for(k in w)tot+=w[k];
      var rv=Math.random()*tot;
      for(k in w){rv-=w[k];if(rv<=0)return k;}
      return 'common';
    };
    var forceHit=(pity+pityAdd)>=25;
    for(var i=0;i<count;i++){
      var isEv=(count>=3&&i===0)||(Math.random()<Math.max(evRate,0.45))||(forceHit&&i===0);
      var g=null;
      if(isEv&&evPool.length){
        hits++;
        var pickPool=unowned.length?unowned:evPool;
        g=pickPool[Math.floor(Math.random()*pickPool.length)];
        unowned=unowned.filter(function(x){return x.id!==g.id});
      }else{
        var rar=pickW({common:76,rare:19,epic:4.5,legendary:0.5});
        var bp=baseByRar(rar);if(!bp.length)bp=GENERALS.filter(function(x){return !x.theme});
        g=bp[Math.floor(Math.random()*bp.length)];
      }
      if(g)results.push(g.id);
    }
    S.evPity[evKey]=forceHit?0:Math.min(25,pity+pityAdd);
    var res=results.map(function(id){
      var had=!!S.coll[id];
      var d=hgDup(id);
      return {id:id,dup:had,lvUp:false,lv:0,sh:d.sh,need:d.need,xp:d.xp,dupBars:d.bars||0};
    }).sort(function(a,b){return RORD[G[a.id].rarity]-RORD[G[b.id].rarity]});
    var bars=0;
    S.packsOpened=(S.packsOpened||0)+1;
    save();
    return {
      type:evRate>0.12?'legendary':'gold',
      chestSvg:EV_CHEST_URIS[evKey]||'',
      chestName:'صندوق '+TM.label,
      chestColor:TM.color,
      bars:bars,
      cards:res
    };
  }

  window.openTournament=function(){
    if(typeof overlay!=='function')return;
    var m=overlay('<div class="modal evc-modal trn-modal" role="dialog" aria-label="تورنمنت">'+X+
      '<div class="evc-hdr"><div><h3>🏆 تورنمنت · دبیرخانهٔ ثبت‌نام ستاد جنگ</h3><small>تحویل شناسنامهٔ نظامی برای دریافت مجوز حضور در تورنمنت رسمی</small></div><div class="evc-bal" id="trnBal"></div></div>'+
      '<div class="evc-scroll"><div class="evc-grid is-trn" id="trnGrid"></div></div></div>');
    var gridEl=m.el.querySelector('#trnGrid'),balEl=m.el.querySelector('#trnBal');
    var toF=function(v){return typeof fa==='function'?fa(v):String(v)};

    function renderTrn(){
      if(balEl){
        balEl.innerHTML='<span><i class="ic ic-bar"></i> '+toF(Number((S.player&&S.player.bars)||0).toLocaleString('en-US'))+' شمش</span>';
      }
      if(typeof window.__checkTrnReview==='function')window.__checkTrnReview(true);
      var trnPend=S&&S.trnPending&&S.trnPending.until>Date.now()?S.trnPending:null;
      var trnVer=S&&S.trnVerified;
      var pl=(typeof S!=='undefined'&&S&&S.player)?S.player:{name:'فرمانده',level:1,cups:0};
      var li=(typeof leagueOf==='function')?leagueOf(pl.cups||0):0;
      var lgName=(typeof LEAGUES!=='undefined'&&LEAGUES[li])?LEAGUES[li].n:'سرباز';
      var remS=trnPend?Math.max(1,Math.ceil((trnPend.until-Date.now())/1000)):0;
      var handBtn=trnVer
        ?'<button type="button" class="trn-hand-slot has-id ok" data-trn-act="idcard" title="شناسنامه تایید شده"><span class="trn-mini-id"><b>🪪</b><small>'+(trnVer.name||pl.name||'فرمانده')+'</small></span><i class="trn-mini-badge ok">✓</i></button>'
        :trnPend
          ?'<button type="button" class="trn-hand-slot has-id" data-trn-act="idcard" title="در حال بررسی ستاد جنگ"><span class="trn-mini-id"><b>🪪</b><small>'+(trnPend.name||pl.name||'فرمانده')+'</small></span><i class="trn-mini-badge wait">⏳</i></button>'
          :'<button type="button" class="trn-hand-slot" data-trn-act="give" aria-label="تحویل شناسنامه روی دست ژنرال" title="کلیک کن تا شناسنامه‌ات را به دست ژنرال بدهی"><span class="trn-plus">+</span><span class="trn-plus-lbl">تحویل شناسنامه</span></button>';
      var bubbleHtml=trnVer
        ?'<h4>«تأییدیهٔ ستاد کل جنگ صادر شد، فرمانده «'+(trnVer.name||pl.name||'فرمانده')+'»!»</h4><p>شناسنامهٔ نظامی شما در دبیرخانهٔ ستاد جنگ تأیید و مهر شد و پیغام رسمی آن در صندوق پیام‌های ستاد برایت ارسال گردید.</p><div class="trn-status-bar ok">✓ تأیید شده توسط ستاد جنگ · مجوز ورود فعال</div>'
        :trnPend
          ?'<h4>«شناسنامه‌ات تحویل گرفته شد! در حال بررسی در ستاد کل جنگ…»</h4><p>شناسنامهٔ نظامی شما باید توسط ستاد کل جنگ بررسی و تأیید شود؛ به‌محض صدور تأییدیه، پیغام رسمی برایت ارسال خواهد شد.</p><div class="trn-status-bar wait" id="trnWaitBar">⏳ در انتظار تأیید ستاد جنگ · <b id="trnWaitSec">۰:'+toF(String(remS).padStart(2,'0'))+'</b></div>'
          :'<h4>«ایست فرمانده! اول شناسنامه‌ات رو بهم بده!»</h4><p>روی علامت <b>+</b> کف دست ژنرال یا دکمهٔ «تأیید و تحویل شناسنامه» بزن تا شناسنامهٔ نظامی‌ات تحویل داده شود و برای تأیید به ستاد جنگ ارسال گردد.</p>';
      gridEl.innerHTML=''
        +'<div class="trn-center-shell">'
          +'<div class="trn-bubble">'+bubbleHtml+'</div>'
          +'<div class="trn-hero-box">'
            +'<div class="trn-char-wrap" id="trnCharWrap">'
              +'<img class="trn-char-img" src="'+window.__TRN_GEN_URI+'" alt="ژنرال تورنمنت">'
              +handBtn
            +'</div>'
            +'<span class="trn-rank-tag">ژنرال کلارا فون اشتال · بازرس ارشد تورنمنت</span>'
          +'</div>'
          +'<div class="trn-id-card" id="trnSrcIdCard">'
            +'<div><b>🪪 شناسنامه نظامی: '+(pl.name||'فرمانده')+'</b><small>سطح '+toF(pl.level||1)+' · لیگ '+lgName+' · '+toF(pl.cups||0)+' کاپ</small></div>'
            +'<small>'+(trnVer?'وضعیت: تأیید ستاد جنگ ✓':trnPend?'وضعیت: ارسال‌شده به ستاد جنگ ⏳':'وضعیت: آماده تحویل (+)')+'</small>'
          +'</div>'
          +'<div class="trn-actions">'
            +(trnPend
              ?'<button type="button" class="trn-btn-give" disabled>⏳ در حال بررسی شناسنامه توسط ستاد جنگ…</button>'
              :'<button type="button" class="trn-btn-give" data-trn-act="give">'+(trnVer?'🪪 ارسال مجدد شناسنامه به ستاد جنگ':'🪪 تأیید و تحویل شناسنامه (+)')+'</button>')
            +'<button type="button" class="trn-btn-sec" data-trn-act="idcard">📋 مشاهده / ویرایش شناسنامه</button>'
            +(trnVer?'<button type="button" class="trn-btn-sec" data-trn-act="inbox">📬 مشاهده پیغام ستاد جنگ</button>':'')
          +'</div>'
          +'<div class="trn-prizes">'
            +'<div class="trn-prz"><b>۲۰۰ شمش طلا</b><small>جایزهٔ نفر اول</small></div>'
            +'<div class="trn-prz"><b>صندوق افسانه‌ای</b><small>۳ برتر تورنمنت</small></div>'
            +'<div class="trn-prz"><b>نشان فرمانده</b><small>افتخار فصل ۱۹۳۹</small></div>'
          +'</div>'
        +'</div>';
      window.__trnLiveRender=function(){if(gridEl&&gridEl.isConnected)renderTrn()};
    }

    m.el.addEventListener('click',function(e){
      var ta=e.target.closest('[data-trn-act]');
      if(!ta)return;
      var act=ta.dataset.trnAct;
      try{sfx('tick')}catch(_){}
      if(act==='idcard'){if(typeof window.openIdCard==='function')window.openIdCard();return;}
      if(act==='inbox'){var nb=document.getElementById('newsBtn');if(nb)nb.click();return;}
      if(act==='give'){
        if(S&&S.trnPending&&S.trnPending.until>Date.now())return;
        var p0=(typeof S!=='undefined'&&S&&S.player)?S.player:{name:'فرمانده',level:1,cups:0};
        var li0=(typeof leagueOf==='function')?leagueOf(p0.cups||0):0;
        var lg0=(typeof LEAGUES!=='undefined'&&LEAGUES[li0])?LEAGUES[li0].n:'سرباز';
        var finishHandover=function(){
          delete S.trnVerified;
          S.trnPending={name:p0.name||'فرمانده',level:p0.level||1,cups:p0.cups||0,league:lg0,at:Date.now(),until:Date.now()+12000};
          save();try{sfx('thump')}catch(_){}
          try{if(window.__dock)window.__dock()}catch(_){}
          toast('شناسنامه در دست ژنرال قرار گرفت و برای تأیید به ستاد کل جنگ ارسال شد!');
          renderTrn();
        };
        var srcCard=gridEl.querySelector('#trnSrcIdCard');
        var dstSlot=gridEl.querySelector('.trn-hand-slot');
        if(srcCard&&dstSlot&&!window.__trnFlying){
          window.__trnFlying=true;
          var r1=srcCard.getBoundingClientRect(),r2=dstSlot.getBoundingClientRect();
          var fly=document.createElement('div');
          fly.className='trn-fly-id';
          fly.innerHTML='<span>🪪</span><span>شناسنامه: '+(p0.name||'فرمانده')+'</span>';
          fly.style.left=Math.round(r1.left+r1.width/2-82)+'px';
          fly.style.top=Math.round(r1.top+r1.height/2-20)+'px';
          document.body.appendChild(fly);
          fly.getBoundingClientRect();
          var dx=(r2.left+r2.width/2)-(r1.left+r1.width/2);
          var dy=(r2.top+r2.height/2)-(r1.top+r1.height/2);
          fly.style.transform='translate('+Math.round(dx)+'px,'+Math.round(dy)+'px) scale(0.36) rotate(-7deg)';
          fly.style.opacity='0.95';
          setTimeout(function(){
            try{fly.remove()}catch(_){}
            window.__trnFlying=false;
            finishHandover();
          },620);
        }else{
          finishHandover();
        }
      }
    });
    renderTrn();
  };

  window.openEventChests=function(initKey){
    if(typeof overlay!=='function')return;
    var activeKey=(typeof window.__getActiveEventKey==='function'&&window.__getActiveEventKey())||'doomsday';
    if(EV_LIST.indexOf(activeKey)<0)activeKey=EV_LIST[0]||'doomsday';
    var selKey=(initKey&&EV_LIST.indexOf(initKey)>=0&&window.__THEME_META&&window.__THEME_META[initKey])?initKey:activeKey;
    var m=overlay('<div class="modal evc-modal" role="dialog" aria-label="صندوق رویداد">'+X+
      '<div class="evc-hdr"><div><h3>صندوق‌های رویدادهای ویژه</h3><small>انتخاب رویداد و گشودن صندوق با شانس دریافت کارت‌های اختصاصی</small></div><div class="evc-bal" id="evcBal"></div></div>'+
      '<div class="evc-pills" id="evcPills"></div>'+
      '<div class="evc-scroll"><div class="evc-grid" id="evcGrid"></div></div></div>');
    var pillsEl=m.el.querySelector('#evcPills'),gridEl=m.el.querySelector('#evcGrid'),balEl=m.el.querySelector('#evcBal');
    var toF=function(v){return typeof fa==='function'?fa(v):String(v)};

    function render(centerPill){
      var TM=(window.__THEME_META&&window.__THEME_META[selKey])||{label:selKey,color:'#f5ca4c',short:selKey};
      if(balEl){
        balEl.innerHTML='<span><i class="ic ic-bar"></i> '+toF(Number((S.player&&S.player.bars)||0).toLocaleString('en-US'))+' شمش</span>';
      }
      pillsEl.innerHTML=EV_LIST.map(function(k){
        var tm=(window.__THEME_META&&window.__THEME_META[k])||{short:k,color:'#ffd269'};
        var stLbl=typeof window.__eventShortText==='function'?window.__eventShortText(k):'';
        return '<button type="button" class="evc-pill'+(k===selKey?' on':'')+'" data-evk="'+k+'" style="--evc:'+tm.color+'"><span>'+tm.short+'</span>'+(stLbl?'<em>'+stLbl+'</em>':'')+'</button>';
      }).join('');
      if(centerPill){
        var actP=pillsEl.querySelector('.evc-pill.on');
        if(actP&&actP.scrollIntoView)try{actP.scrollIntoView({inline:'center',block:'nearest'})}catch(_){}
      }
      gridEl.classList.remove('is-trn');
      S.evPity=S.evPity||{};
      var pity=Math.min(25,Number(S.evPity[selKey]||0));
      var freeReady=(S.evFreeDay!==today());
      var cdHtml=typeof window.__eventTimerHTML==='function'?window.__eventTimerHTML(selKey):TM.label;
      var evCards=GENERALS.filter(function(g){return g.theme===selKey});
      var chestUri=EV_CHEST_URIS[selKey]||EV_CHEST_URIS.doomsday;

      gridEl.innerHTML=''
        +'<div class="evc-chest-card" style="--evc:'+TM.color+'">'
          +'<div class="evc-chest-top">'
            +'<img class="evc-chest-img" src="'+chestUri+'" alt="'+TM.label+'">'
            +'<div class="evc-chest-meta"><h4>صندوق '+TM.label+'</h4><div class="evc-cd">'+cdHtml+'</div></div>'
          +'</div>'
          +'<div class="evc-rates">'
            +'<span>کارت رویداد: <b>۳٫۵٪</b></span><span>افسانه‌ای پایه: <b>۰٫۵٪</b></span>'
            +'<span>نادر / حماسی: <b>۲۳٫۵٪</b></span><span>کارت معمولی: <b>۷۶٪</b></span>'
          +'</div>'
          +'<div class="evc-pity">'
            +'<span>تضمین کارت رویداد تا <b>'+toF(Math.max(1,25-pity))+'</b> صندوق دیگر ('+toF(pity)+' از ۲۵)</span>'
            +'<div class="evc-pity-bar"><i style="width:'+(pity/25*100).toFixed(1)+'%"></i></div>'
          +'</div>'
          +'<div class="evc-btns">'
            +'<button type="button" class="evc-buy is-free" data-evopen="free"'+(freeReady?'':' disabled')+'><div class="evc-bt"><b>🎁 صندوق رایگان روزانه</b><small>۱ کارت · ۳٫۵٪ شانس کارت رویداد</small></div><span class="evc-bp">'+(freeReady?'رایگان':'گرفته شد ✓')+'</span></button>'
            +'<button type="button" class="evc-buy" data-evopen="std"><div class="evc-bt"><b><i class="ic ic-bar"></i> صندوق رویداد</b><small>۳ کارت · ۳٫۵٪ شانس + ۱ امتیاز تضمین</small></div><span class="evc-bp">'+toF(15)+' شمش</span></button>'
            +'<button type="button" class="evc-buy is-gem" data-evopen="gold"><div class="evc-bt"><b><i class="ic ic-bar"></i> صندوق طلایی رویداد</b><small>۳ کارت · ۷٫۵٪ شانس + ۲ امتیاز تضمین</small></div><span class="evc-bp">'+toF(40)+' شمش</span></button>'
          +'</div>'
        +'</div>'
        +'<div class="evc-cards-box">'
          +'<div class="evc-cards-hdr"><b>کارت‌های اختصاصی '+TM.label+' ('+toF(evCards.length)+' کارت)</b><small>کلیک برای مشاهدهٔ اسکیل‌ها</small></div>'
          +'<div class="evc-cards">'+evCards.map(function(g){
            var has=!!S.coll[g.id];
            return '<div class="evc-citem" data-evgid="'+g.id+'">'
              +(typeof cardHTML==='function'?cardHTML(g,{level:0}):'')
              +'<span class="evc-own'+(has?'':' no')+'">'+(has?'✓ در کلکسیون':'دریافت نشده')+'</span>'
            +'</div>';
          }).join('')+'</div>'
        +'</div>';
    }

    m.el.addEventListener('click',function(e){
      var pk=e.target.closest('[data-evk]');
      if(pk){selKey=pk.dataset.evk;try{sfx('tick')}catch(_){}render(true);return;}
      var cg=e.target.closest('[data-evgid]');
      if(cg){try{sfx('tick')}catch(_){}if(typeof openDetail==='function')openDetail(cg.dataset.evgid);return;}
      var ob=e.target.closest('[data-evopen]');
      if(!ob)return;
      var kind=ob.dataset.evopen;
      var res=null;
      if(kind==='free'){
        if(S.evFreeDay===today())return toast('صندوق رایگان امروز را گرفتی؛ فردا دوباره برگرد.',true);
        S.evFreeDay=today();
        res=rollEventChest(selKey,1,0.035,80,130,1);
      }else if(kind==='std'){
        if((S.player.bars||0)<15)return toast('شمش کافی نداری (۱۵ شمش لازم است).',true);
        S.player.bars-=15;
        res=rollEventChest(selKey,3,0.035,120,200,1);
      }else if(kind==='gold'){
        if((S.player.bars||0)<40)return toast('شمش کافی نداری (۴۰ شمش لازم است).',true);
        S.player.bars-=40;
        res=rollEventChest(selKey,3,0.075,240,360,2);
      }
      if(!res)return;
      save();try{renderTop()}catch(_){}try{if(window.__dock)window.__dock()}catch(_){}
      render(false);
      if(typeof openingFlow==='function')openingFlow(res,true).then(function(){try{renderTop();render(false)}catch(_){}});
    });
    render(true);
  };

  var EV_INTRO={
    doomsday:'۴ فرماندهٔ افسانه‌ای رویداد Avengers: Doomsday با قاب زرهی لاتوریا، چشمک زمردین و افکت شکاف چندجهانی برای تسخیر تمام جبهه‌ها.',
    autumn:'۴ فرماندهٔ ویژهٔ خزان جبهه با قاب پاییزی، برگ‌ریزان و برتری تهاجمی و دفاعی در خط مقدم.',
    winter:'۴ فرماندهٔ جبههٔ یخبندان با قاب بلورین و شفق قطبی برای نبردهای سرسخت زمستانی.',
    yalda:'۴ فرماندهٔ شب چله با قاب انار و زمرد و باران ستاره؛ ترکیبی از استحکامات دفاعی و آتش سنگین.',
    christmas:'۴ فرماندهٔ شب نور و برف با قاب کاج و ستارهٔ طلایی و برتری در نبردهای زمینی و هوایی.'
  };
  window.openEventSpotlight=function(initKey){
    if(typeof overlay!=='function')return;
    var activeKey=(typeof window.__getActiveEventKey==='function'&&window.__getActiveEventKey())||'doomsday';
    var evKey=(initKey&&window.__THEME_META&&window.__THEME_META[initKey])?initKey:activeKey;
    var TM=(window.__THEME_META&&window.__THEME_META[evKey])||{label:evKey,short:evKey,color:'#f5ca4c'};
    var SC=(window.__EVENT_SCHED&&window.__EVENT_SCHED[evKey])||{};
    var toF=function(v){return typeof fa==='function'?fa(v):String(v)};
    var evCards=GENERALS.filter(function(g){return g.theme===evKey});
    var ownedCnt=evCards.filter(function(g){return !!S.coll[g.id]}).length;
    var cdHtml=typeof window.__eventTimerHTML==='function'?window.__eventTimerHTML(evKey):TM.label;
    var chestUri=EV_CHEST_URIS[evKey]||EV_CHEST_URIS.doomsday;

    var EV_BG={
      doomsday:['#062617','#020c07'],
      valentine:['#4d0924','#17030c'],
      winter:['#082b57','#030f22'],
      autumn:['#541d07','#1c0802'],
      sahara:['#522a06','#1b0d02'],
      halloween:['#2d0d4d','#0e041a'],
      yalda:['#4b091b','#140308'],
      nowruz:['#093b33','#031311'],
      christmas:['#0a3820','#031209'],
      chaharshanbe:['#4d1806','#180601']
    };
    var pal=EV_BG[evKey]||['#0d2666','#040b24'];

    function slotHTML(g){
      var has=!!S.coll[g.id];
      return '<div class="evs-fc-slot'+(has?' is-owned':'')+'" data-evsgid="'+g.id+'" title="'+g.name+' · '+toF(g.ovr)+'">'
        +(typeof cardHTML==='function'?cardHTML(g,{level:0}):'')
        +'<span class="evs-fc-own'+(has?' on':'')+'">'+(has?'✓ در ستاد':'قفل')+'</span>'
      +'</div>';
    }
    var rowsHtml='';
    var n=evCards.length;
    if(n>=7){
      var split=Math.ceil(n/2);
      rowsHtml='<div class="evs-fc-row">'+evCards.slice(0,split).map(slotHTML).join('')+'</div>'
        +'<div class="evs-fc-row row-bot">'+evCards.slice(split).map(slotHTML).join('')+'</div>';
    }else if(n===5){
      rowsHtml='<div class="evs-fc-row">'+evCards.slice(0,3).map(slotHTML).join('')+'</div>'
        +'<div class="evs-fc-row row-bot">'+evCards.slice(3).map(slotHTML).join('')+'</div>';
    }else{
      rowsHtml='<div class="evs-fc-row row-4">'+evCards.map(slotHTML).join('')+'</div>';
    }

    var arcsSvg="<svg class=\"evs-fc-arcs\" viewBox=\"0 0 1600 900\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n    <defs>\n      <radialGradient id=\"evsfc_spot\" cx=\"50%\" cy=\"46%\" r=\"54%\">\n        <stop offset=\"0%\" stop-color=\"var(--evc,#3eff92)\" stop-opacity=\".28\"/>\n        <stop offset=\"55%\" stop-color=\"var(--evc,#3eff92)\" stop-opacity=\".08\"/>\n        <stop offset=\"100%\" stop-color=\"#000000\" stop-opacity=\"0\"/>\n      </radialGradient>\n      <linearGradient id=\"evsfc_rib1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n        <stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\".85\"/>\n        <stop offset=\"35%\" stop-color=\"var(--evc,#3eff92)\" stop-opacity=\".68\"/>\n        <stop offset=\"100%\" stop-color=\"var(--evc,#3eff92)\" stop-opacity=\"0\"/>\n      </linearGradient>\n      <linearGradient id=\"evsfc_rib2\" x1=\"1\" y1=\"0\" x2=\"0\" y2=\"1\">\n        <stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\".8\"/>\n        <stop offset=\"40%\" stop-color=\"var(--evc,#3eff92)\" stop-opacity=\".62\"/>\n        <stop offset=\"100%\" stop-color=\"var(--evc,#3eff92)\" stop-opacity=\"0\"/>\n      </linearGradient>\n    </defs>\n    <rect width=\"1600\" height=\"900\" fill=\"url(#evsfc_spot)\"/>\n    <path d=\"M-40 240 Q 240 160 440 -20 L 340 -20 Q 170 120 -40 175 Z\" fill=\"url(#evsfc_rib1)\" opacity=\".55\"/>\n    <path d=\"M-30 250 Q 250 170 465 -15\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3.2\" opacity=\".78\"/>\n    <path d=\"M1640 215 Q 1340 140 1120 -20 L 1220 -20 Q 1400 105 1640 155 Z\" fill=\"url(#evsfc_rib2)\" opacity=\".52\"/>\n    <path d=\"M1635 224 Q 1335 148 1105 -15\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3\" opacity=\".72\"/>\n    <path d=\"M-40 675 Q 260 735 450 920 L 350 920 Q 185 775 -40 735 Z\" fill=\"url(#evsfc_rib1)\" opacity=\".48\"/>\n    <path d=\"M-30 665 Q 270 725 470 915\" fill=\"none\" stroke=\"var(--evc,#3eff92)\" stroke-width=\"3.4\" opacity=\".82\"/>\n    <path d=\"M1640 630 Q 1330 715 1110 920 L 1225 920 Q 1410 760 1640 705 Z\" fill=\"url(#evsfc_rib2)\" opacity=\".56\"/>\n    <path d=\"M1635 618 Q 1320 708 1095 915\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3.4\" opacity=\".84\"/>\n  </svg>";
    var stageCls=evKey==='autumn'?'autumn-leaves is-aut':evKey==='winter'?'winter-snow is-win':evKey==='halloween'?'halloween-stage-fx is-hal':evKey==='yalda'?'yalda-stage-fx is-yld':evKey==='valentine'?'valentine-stage-fx is-val':evKey==='nowruz'?'nowruz-stage-fx is-now':evKey==='christmas'?'christmas-stage-fx is-xms':evKey==='chaharshanbe'?'chaharshanbe-stage-fx is-cha':evKey==='doomsday'?'doomsday-stage-fx is-doom':'sahara-stage-fx is-sah';
    var slideIdx=(SC&&typeof SC.slide==='number')?SC.slide:10;

    var m=overlay('<div class="modal evs-modal evs-fc27" role="dialog" aria-label="معرفی کارت‌های رویداد" style="--evc:'+TM.color+';--evbg1:'+pal[0]+';--evbg2:'+pal[1]+'">'+X+
      '<div class="evs-fc-bg">'
        +arcsSvg
        +'<div class="evs-fc-stagefx '+stageCls+'" aria-hidden="true"></div>'
      +'</div>'+
      '<div class="evs-fc-head">'+
        '<div class="evs-fc-brand">'
          +'<span class="evs-fc-tag">'+(SC.ico||'⚡')+' ستاد جنگ ۱۹۳۹ · رویداد ویژه</span>'
          +'<span class="evs-fc-owned">کارت‌های شما: '+toF(ownedCnt)+' / '+toF(n)+'</span>'
          +'<span class="evs-fc-cd">'+cdHtml+'</span>'
        +'</div>'+
        '<h3>'+((SC&&SC.name)||TM.label)+'</h3>'+
      '</div>'+
      '<div class="evs-fc-stage evs-fc-rows'+(n>=7?' is-many':'')+'">'+rowsHtml+'</div>'+
      '<div class="evs-fc-actions">'+
        '<button type="button" class="evs-fc-btn primary" data-go-evchest="'+evKey+'"><img class="evs-btn-crate" src="'+chestUri+'" alt=""><span>رفتن به صندوق رویداد ('+TM.short+')</span></button>'+
        '<button type="button" class="evs-fc-btn white" data-go-evslide="'+slideIdx+'">⚡ مشاهده در ویترین لابی</button>'+
      +'</div>'+
    '</div>');

    var stFx=m.el.querySelector('.evs-fc-stagefx');
    if(stFx){
      if(evKey==='autumn'&&typeof __spawnAutumnStageLeaves==='function')__spawnAutumnStageLeaves(stFx,16);
      else if(evKey==='winter'&&typeof __spawnWinterStageSnow==='function')__spawnWinterStageSnow(stFx,18);
      else if(evKey==='halloween'&&typeof __spawnHalloweenStageFx==='function')__spawnHalloweenStageFx(stFx,16);
      else if(evKey==='yalda'&&typeof __spawnYaldaStageFx==='function')__spawnYaldaStageFx(stFx,18);
      else if(evKey==='valentine'&&typeof __spawnValentineStageFx==='function')__spawnValentineStageFx(stFx,18);
      else if(evKey==='nowruz'&&typeof __spawnNowruzStageFx==='function')__spawnNowruzStageFx(stFx,18);
      else if(evKey==='christmas'&&typeof __spawnChristmasStageFx==='function')__spawnChristmasStageFx(stFx,18);
      else if(evKey==='chaharshanbe'&&typeof __spawnChaharshanbeStageFx==='function')__spawnChaharshanbeStageFx(stFx,18);
      else if(evKey==='doomsday'&&typeof __spawnDoomsdayStageFx==='function')__spawnDoomsdayStageFx(stFx,20);
      else if(typeof __spawnSaharaStageFx==='function')__spawnSaharaStageFx(stFx,18);
    }

    m.el.addEventListener('click',function(e){
      var cg=e.target.closest('[data-evsgid]');
      if(cg){try{sfx('tick')}catch(_){}if(typeof openDetail==='function')openDetail(cg.dataset.evsgid);return;}
      var go=e.target.closest('[data-go-evchest]');
      if(go){
        var k=go.dataset.goEvchest;
        try{sfx('click')}catch(_){}
        m.close();
        window.openEventChests(k);
        return;
      }
      var sl=e.target.closest('[data-go-evslide]');
      if(sl){
        var si=+sl.dataset.goEvslide;
        try{sfx('click')}catch(_){}
        m.close();
        if(typeof window.showSlide==='function')window.showSlide(si);
      }
    });
  };

  document.addEventListener('click',function(e){
    var evBtn=e.target.closest&&e.target.closest('[data-open-evchest]');
    if(evBtn){
      try{if(typeof sfx==='function')sfx('click')}catch(_){}
      window.openEventChests(evBtn.dataset.openEvchest);
      return;
    }
    if(e.target.closest&&e.target.closest('#brRankBtn,#brRankMobBtn')){
      try{if(typeof sfx==='function')sfx('tick')}catch(_){}
      window.openLeaderboard();
      return;
    }
    var soc=e.target.closest&&e.target.closest('[data-soc]');
    if(soc){
      openSocial(soc.dataset.soc);
      return;
    }
      });

  function syncPause(){
    var hidden=document.hidden;
    if(!hidden){
      try{
        var fe=window.frameElement;
        if(fe){var cs=getComputedStyle(fe);if(fe.offsetWidth===0||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)hidden=true;}
      }catch(e){}
    }
    document.documentElement.classList.toggle('fx-paused',!!hidden);
  }
  document.addEventListener('visibilitychange',syncPause);
  setInterval(syncPause,1200);
  syncPause();

  window.__showRewardPop=function(opts){
    try{
      var prev=document.getElementById('rwPopOvl');if(prev)prev.remove();
      var o=opts||{},items=Array.isArray(o.items)?o.items:[];
      var ov=document.createElement('div');ov.id='rwPopOvl';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
      ov.innerHTML='<div class="rwpop"><div class="rwpop-rays"></div><div class="rwpop-in">'
        +(o.badge?'<span class="rwpop-badge">'+o.badge+'</span>':'')
        +'<h3>'+(o.title||'جایزه دریافت شد!')+'</h3>'
        +(o.sub?'<p class="rwpop-sub">'+o.sub+'</p>':'')
        +(items.length?'<div class="rwpop-items">'+items.map(function(it){return '<div class="rwpop-item">'+(it.ico?'<div class="rwpop-ic">'+it.ico+'</div>':'')+'<b>'+(it.label||'')+'</b>'+(it.val?'<em>'+it.val+'</em>':'')+'</div>'}).join('')+'</div>':'')
        +'<button type="button" class="rwpop-btn" data-rw-ok>ادامه</button></div></div>';
      function close(){
        document.removeEventListener('keydown',onKey,true);
        if(ov&&ov.parentNode)ov.remove();
      }
      function onKey(e){if(e.key==='Escape')close()}
      ov.addEventListener('click',function(e){if(e.target===ov||e.target.closest('[data-rw-ok]'))close()});
      document.addEventListener('keydown',onKey,true);
      document.body.appendChild(ov);
      try{if(typeof sfx==='function')sfx(o.fanfare?'fanfare':'coin')}catch(x){}
    }catch(e){}
  };

  if(typeof window.__refreshEventTimers==='function')window.__refreshEventTimers();
  if(typeof window.__refreshWeeklyTop==='function')window.__refreshWeeklyTop();
})();
