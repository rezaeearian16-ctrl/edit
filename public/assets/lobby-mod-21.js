
(function(){
  var AV_URIS = {"a_soldier": "/assets/img/3e91b93a28dd6f.webp", "a_tank2": "/assets/img/56396cb34654ce.webp", "a_pilot2": "/assets/img/cd592d372e4695.webp", "a_navy2": "/assets/img/63b97385e9a1de.webp", "a_commando": "/assets/img/198358c371c5b0.webp", "a_marshal": "/assets/img/7156e706d4922c.webp", "a_dday": window.__V308_M.m6, "a_doomsday": "/assets/img/339a987a8a4b01.webp"};
  var BG_URIS = {"bg_dday": window.__V308_M.m0, "bg_autumn": window.__V308_M.m4, "bg_winter": window.__V308_M.m1, "bg_yalda": window.__V308_M.m2, "bg_doomsday": window.__V308_M.m3};

  // 1. Replace window.__AV_SVGS with brand-new 2D 32-bit pixel-art Commander Avatars!
  window.__AV_URIS_V242 = AV_URIS;
  window.__BG_URIS_V242 = BG_URIS;
  if(!window.__AV_SVGS) window.__AV_SVGS = {};
  Object.keys(AV_URIS).forEach(function(k){
    window.__AV_SVGS[k] = '<div class="pf-av-clip"><img class="pf-av-img" src="'+AV_URIS[k]+'" alt=""></div>';
  });
  // Map any legacy avatar IDs cleanly onto the new pixel-art avatars
  var LEGACY_MAP = {
    a_inf:'a_soldier', a_tank:'a_tank2', a_pilot:'a_pilot2', a_navy:'a_navy2',
    a_gen:'a_marshal', a_hero:'a_dday', a_storm:'a_doomsday', a_para:'a_commando'
  };
  Object.keys(LEGACY_MAP).forEach(function(oldK){
    window.__AV_SVGS[oldK] = window.__AV_SVGS[LEGACY_MAP[oldK]];
  });

  var PF_AVATARS = [
    {id:'a_soldier',  n:'سرباز خط مقدم',         r:'معمولی',    free:true},
    {id:'a_tank2',    n:'فرمانده تانک زرهی',     r:'نادر',      free:true},
    {id:'a_pilot2',   n:'خلبان شکاری آس',        r:'نادر',      free:true},
    {id:'a_navy2',    n:'دریادار ناوگان',         r:'حماسی',     free:true},
    {id:'a_commando', n:'کماندوی چترباز',         r:'حماسی',     free:true},
    {id:'a_marshal',  n:'فیلدمارشال ۵ ستاره',     r:'افسانه‌ای', free:true},
    {id:'a_dday',     n:'فرمانده ساحل نرماندی',  r:'بتل پس',    bp:'سطح ۵ رایگان بتل پس نرماندی'},
    {id:'a_doomsday', n:'فرمانده سایهٔ دومزدی',   r:'رویداد',    free:true}
  ];
  var PF_FRAMES = [
    {id:'f_none',    cls:'pff-none',    n:'فولاد استاندارد',       d:'قاب کلاسیک ستاد',                    free:true},
    {id:'f_gold',    cls:'pff-gold',    n:'طلای سلطنتی (متحرک)',   d:'درخشش نور طلایی متحرک',              free:true},
    {id:'f_fire',    cls:'pff-fire',    n:'آتش جبهه (متحرک)',      d:'تپش شعله و اخگر نبرد',               free:true},
    {id:'f_ice',     cls:'pff-ice',     n:'یخبندان قطبی (متحرک)',  d:'هالهٔ بلورین یخی متحرک',             free:true},
    {id:'f_dday',    cls:'pff-dday',    n:'نرماندی D-Day (متحرک)', d:'قاب چرخان فولاد و برنج + ستاره طلایی', bp:'سطح ۲۲ طلایی بتل پس نرماندی'},
    {id:'f_marshal', cls:'pff-marshal', n:'فیلدمارشال (متحرک)',    d:'هالهٔ چرخان سرخ و طلایی افسانه‌ای',  free:true}
  ];
  var PF_BANNERS = [
    {id:'bg_hq',       cls:'pfb-hq',       n:'رادار ستاد فرماندهی',        d:'اسکن رادار سبز متحرک',               free:true},
    {id:'bg_dday',     cls:'pfb-dday',     n:'ساحل نرماندی D-Day (متحرک)', d:'نورافکن و اخگرهای ساحل اوماها',      bp:'سطح ۱۲ طلایی بتل پس نرماندی'},
    {id:'bg_autumn',   cls:'pfb-autumn',   n:'خزان جبهه (متحرک)',          d:'غروب پاییزی با اخگرهای معلق',        free:true},
    {id:'bg_winter',   cls:'pfb-winter',   n:'جبههٔ یخبندان (متحرک)',      d:'شفق قطبی و بارش برف متحرک',          free:true},
    {id:'bg_yalda',    cls:'pfb-yalda',    n:'قلعهٔ شب یلدا (متحرک)',      d:'شب پرستاره و فانوس‌های سرخ',         free:true},
    {id:'bg_doomsday', cls:'pfb-doomsday', n:'قلعهٔ دومزدی (متحرک)',       d:'آذرخش زمردین و ذرات انرژی',          free:true}
  ];

  function ensureCos(){
    if(typeof S==='undefined'||!S) return {owned:{},eq:{avatar:'a_soldier',frame:'f_none',banner:'bg_hq'}};
    if(!S.cos) S.cos={owned:{},eq:{}};
    if(!S.cos.owned) S.cos.owned={};
    if(!S.cos.eq) S.cos.eq={};
    if(!S.cos.eq.avatar || !AV_URIS[S.cos.eq.avatar]) S.cos.eq.avatar = LEGACY_MAP[S.cos.eq.avatar] || 'a_soldier';
    if(!S.cos.eq.frame) S.cos.eq.frame = 'f_none';
    if(!S.cos.eq.banner) S.cos.eq.banner = 'bg_hq';
    // Auto-unlock Normandy items if claimed in BP
    try{
      var cl = (S.bp && S.bp.claimed) || {};
      if(cl['f5'] || cl['5f']) S.cos.owned.a_dday = 1;
      if(cl['p12'] || cl['12p']) S.cos.owned.bg_dday = 1;
      if(cl['p22'] || cl['22p']) S.cos.owned.f_dday = 1;
    }catch(_){}
    return S.cos;
  }

  function isOwned(item){
    if(item.free) return true;
    var cos = ensureCos();
    return !!(cos.owned && cos.owned[item.id]);
  }

  // 2. Patch renderTop so Lobby topbar #avatar always reflects the new pixel-art avatar & animated frame
  if(typeof renderTop === 'function'){
    var _origRT = renderTop;
    renderTop = function(){
      var r = _origRT.apply(this, arguments);
      try{
        var cos = ensureCos();
        var avEl = document.getElementById('avatar');
        if(avEl){
          avEl.innerHTML = window.__AV_SVGS[cos.eq.avatar] || window.__AV_SVGS.a_soldier;
          avEl.className = 'avatar fr-' + (cos.eq.frame || 'f_none').replace(/^f_/, '');
        }
      }catch(_){}
      return r;
    };
    try{ renderTop(); }catch(_){}
  }

  // 3. Build the live Animated Calling-Card Hero Banner HTML
  function buildHeroHTML(){
    var cos = ensureCos();
    var avUri = AV_URIS[cos.eq.avatar] || AV_URIS.a_soldier;
    var frObj = PF_FRAMES.filter(function(x){return x.id===cos.eq.frame})[0] || PF_FRAMES[0];
    var bgObj = PF_BANNERS.filter(function(x){return x.id===cos.eq.banner})[0] || PF_BANNERS[0];
    var bgStyle = BG_URIS[bgObj.id] ? 'background-image:url(\''+BG_URIS[bgObj.id]+'\')' : '';
    var p = (typeof S!=='undefined'&&S&&S.player)?S.player:{name:'فرمانده',level:1,cups:0};
    var li = (typeof leagueOf==='function')?leagueOf(p.cups||0):0;
    var lgName = (typeof LEAGUES!=='undefined'&&LEAGUES[li])?LEAGUES[li].n:'سرباز';
    var faFn = (typeof fa==='function')?fa:function(x){return String(x)};
    var escFn = (typeof esc==='function')?esc:function(x){return String(x)};
    return '<div class="pf-hero-banner '+bgObj.cls+'" id="pfHeroBanner" style="'+bgStyle+'">'
      +'<div class="pf-hero-fx" aria-hidden="true"></div>'
      +'<div class="pf-hero-left">'
        +'<div class="pf-av-wrap '+frObj.cls+'"><img src="'+avUri+'" alt=""></div>'
        +'<div class="pf-hero-info">'
          +'<div class="pf-hero-name">'+escFn(p.name||'فرمانده')+'</div>'
          +'<div class="pf-hero-tags">'
            +'<span class="pf-hero-pill">سطح '+faFn(p.level||1)+'</span>'
            +'<span class="pf-hero-pill">🏆 '+faFn(p.cups||0)+' · لیگ '+lgName+'</span>'
          +'</div>'
        +'</div>'
      +'</div>'
      +'<div class="pf-hero-right">'
        +'<span class="pf-hero-banner-lbl">قاب: '+frObj.n+'</span>'
        +'<span class="pf-hero-banner-lbl">پس‌زمینه: '+bgObj.n+'</span>'
      +'</div>'
    +'</div>';
  }

  // 4. Enhance openProfile() to inject the Animated Calling-Card Hero Banner + full Avatar/Frame/Banner Customization Studio!
  if(typeof window.openProfile === 'function'){
    var _origOP242 = window.openProfile;
    window.openProfile = function(){
      var res = _origOP242.apply(this, arguments);
      setTimeout(function(){
        try{
          var modal = document.querySelector('.ovl .ww2-book-modal');
          if(!modal) return;
          var avTabBtn = modal.querySelector('.ww2-btab[data-t="av"]');
          var bookTabBtn = modal.querySelector('.ww2-btab[data-t="book"]');
          var bd = modal.querySelector('#ww2PfBody');
          if(!bd) return;
          if(avTabBtn) avTabBtn.textContent = 'آواتار، قاب و پس‌زمینه ✨';

          // Keep Hero Banner at the top of #ww2PfBody
          window.__getEqAvatarURI = function(){ var c=ensureCos(); return AV_URIS[c.eq.avatar] || AV_URIS.a_soldier; };
          function syncSoldbuchPhoto(){
            try{
              var pb = modal.querySelector('.ww2-photo-box');
              if(!pb) return;
              var uri = window.__getEqAvatarURI();
              var im = pb.querySelector('img');
              if(im){ if(im.src !== uri) im.src = uri; }
              else {
                var sv = pb.querySelector('svg'); if(sv) sv.remove();
                var ni = document.createElement('img'); ni.src = uri; ni.alt = '';
                pb.insertBefore(ni, pb.querySelector('.ww2-round-stamp'));
              }
            }catch(e){}
          }
          function ensureHero(){
            var old = modal.querySelector('#pfHeroBanner');
            if(old) old.outerHTML = buildHeroHTML();
            else bd.insertAdjacentHTML('beforebegin', buildHeroHTML());
            syncSoldbuchPhoto();
          }
          ensureHero();

          var subTab = 'av';
          function renderStudio(){
            var cos = ensureCos();
            var avUri = AV_URIS[cos.eq.avatar] || AV_URIS.a_soldier;
            var bodyHtml = '';
            if(subTab === 'av'){
              bodyHtml = '<div class="pf-cos-grid">' + PF_AVATARS.map(function(a){
                var own = isOwned(a), eq = cos.eq.avatar === a.id;
                return '<button type="button" class="pf-cos-card'+(eq?' eq':'')+(own?'':' locked')+'" data-c-av="'+a.id+'">'
                  +'<div class="pf-av-wrap pff-none" style="width:62px;height:62px"><img src="'+AV_URIS[a.id]+'" alt=""></div>'
                  +'<b>'+a.n+'</b>'
                  +'<span class="pf-cos-tag '+(eq?'eq-t':a.bp?'bp-t':'')+'">'+(eq?'✓ فعال':own?a.r:'🔒 '+a.bp)+'</span>'
                +'</button>';
              }).join('') + '</div>';
            } else if(subTab === 'fr'){
              bodyHtml = '<div class="pf-cos-grid">' + PF_FRAMES.map(function(f){
                var own = isOwned(f), eq = cos.eq.frame === f.id;
                return '<button type="button" class="pf-cos-card'+(eq?' eq':'')+(own?'':' locked')+'" data-c-fr="'+f.id+'">'
                  +'<div class="pf-av-wrap '+f.cls+'" style="width:60px;height:60px"><img src="'+avUri+'" alt=""></div>'
                  +'<b>'+f.n+'</b><small>'+f.d+'</small>'
                  +'<span class="pf-cos-tag '+(eq?'eq-t':f.bp?'bp-t':'')+'">'+(eq?'✓ فعال':own?'رایگان / باز':'🔒 '+f.bp)+'</span>'
                +'</button>';
              }).join('') + '</div>';
            } else {
              bodyHtml = '<div class="pf-cos-grid banners">' + PF_BANNERS.map(function(b){
                var own = isOwned(b), eq = cos.eq.banner === b.id;
                var st = BG_URIS[b.id] ? 'background-image:url(\''+BG_URIS[b.id]+'\')' : 'background:radial-gradient(circle at 25% 50%,#1f3326,#0a100c)';
                return '<button type="button" class="pf-cos-card'+(eq?' eq':'')+(own?'':' locked')+'" data-c-bg="'+b.id+'">'
                  +'<div class="pf-bg-thumb" style="'+st+'"></div>'
                  +'<b>'+b.n+'</b><small>'+b.d+'</small>'
                  +'<span class="pf-cos-tag '+(eq?'eq-t':b.bp?'bp-t':'')+'">'+(eq?'✓ فعال':own?'باز · متحرک':'🔒 '+b.bp)+'</span>'
                +'</button>';
              }).join('') + '</div>';
            }
            bd.innerHTML =
              '<div class="pf-subtabs">'
                +'<button type="button" class="pf-subtab'+(subTab==='av'?' on':'')+'" data-st="av">🎖 آواتارها (۸)</button>'
                +'<button type="button" class="pf-subtab'+(subTab==='fr'?' on':'')+'" data-st="fr">✨ قاب‌های متحرک (۶)</button>'
                +'<button type="button" class="pf-subtab'+(subTab==='bg'?' on':'')+'" data-st="bg">🖼 پس‌زمینه‌های متحرک (۶)</button>'
              +'</div>' + bodyHtml;
          }

          if(avTabBtn){
            avTabBtn.addEventListener('click', function(ev){
              ev.stopImmediatePropagation();
              if(bookTabBtn) bookTabBtn.classList.remove('on');
              avTabBtn.classList.add('on');
              renderStudio();
            }, true);
          }

          bd.addEventListener('click', function(ev){
            var stBtn = ev.target.closest('.pf-subtab[data-st]');
            if(stBtn){ subTab = stBtn.dataset.st; try{sfx('tick')}catch(_){} renderStudio(); return; }

            var bAv = ev.target.closest('[data-c-av]');
            if(bAv){
              var item = PF_AVATARS.filter(function(x){return x.id===bAv.dataset.cAv})[0];
              if(!item) return;
              if(!isOwned(item)){ try{toast('این آواتار از '+item.bp+' باز می‌شود!', true)}catch(_){} return; }
              var cos = ensureCos(); cos.eq.avatar = item.id; S.player.avatar = item.id;
              try{save();renderTop();sfx('tick');}catch(_){}
              try{toast('آواتار «'+item.n+'» فعال شد!');}catch(_){}
              ensureHero(); renderStudio(); return;
            }

            var bFr = ev.target.closest('[data-c-fr]');
            if(bFr){
              var item = PF_FRAMES.filter(function(x){return x.id===bFr.dataset.cFr})[0];
              if(!item) return;
              if(!isOwned(item)){ try{toast('این قاب متحرک از '+item.bp+' باز می‌شود!', true)}catch(_){} return; }
              var cos = ensureCos(); cos.eq.frame = item.id;
              try{save();renderTop();sfx('tick');}catch(_){}
              try{toast('قاب «'+item.n+'» فعال شد!');}catch(_){}
              ensureHero(); renderStudio(); return;
            }

            var bBg = ev.target.closest('[data-c-bg]');
            if(bBg){
              var item = PF_BANNERS.filter(function(x){return x.id===bBg.dataset.cBg})[0];
              if(!item) return;
              if(!isOwned(item)){ try{toast('این پس‌زمینه متحرک از '+item.bp+' باز می‌شود!', true)}catch(_){} return; }
              var cos = ensureCos(); cos.eq.banner = item.id;
              try{save();sfx('tick');}catch(_){}
              try{toast('پس‌زمینه «'+item.n+'» فعال شد!');}catch(_){}
              ensureHero(); renderStudio(); return;
            }
          });
        }catch(e){ console.error('v242 profile studio err', e); }
      }, 30);
      return res;
    };
    try{ openProfile = window.openProfile; }catch(_){}
  }
})();
