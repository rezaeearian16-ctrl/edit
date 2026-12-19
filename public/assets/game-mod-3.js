(function(){
 var CSS='html.hub-modal,html.hub-modal body{background:transparent!important;overflow:hidden!important}' +
 'html.hub-modal body>*:not(.ovl):not(#toasts):not(script):not(style){display:none!important}' +
 'html.hub-modal body .ovl,html.hub-modal body .ovl.pfo,html.hub-modal body .ovl.mpage{position:fixed!important;inset:0!important;top:0!important;right:0!important;bottom:0!important;left:0!important;background:transparent!important;display:grid!important;place-items:center!important;padding:14px!important;overflow:auto!important;z-index:90!important}' +
 'html.hub-modal body .ovl.mpage>*{width:auto!important;height:auto!important;max-width:min(1040px,100%)!important;max-height:86vh!important;margin:0!important;border-radius:14px!important;border:1px solid rgba(201,165,74,.55)!important;box-shadow:0 24px 60px rgba(0,0,0,.72)!important;overflow:auto!important}' +
 'html.hub-modal body .ovl.mpage .xbtn,html.hub-modal body .ovl.mpage .bp-x,html.hub-modal body .ovl.mpage .opx{display:grid!important}' +
 'html.hub-modal .bpw{width:min(1120px,96vw)!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;overflow-x:hidden!important}' +
 'html.hub-modal .pfw,html.hub-modal .ww2-book-modal{width:min(960px,95vw)!important;max-height:calc(100dvh - 16px)!important}' +
 'html.hub-modal .opw{width:min(860px,96vw)!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important}' +
 'html.hub-modal .hub-mis-m,html.hub-modal .daymod{position:relative;width:min(600px,100%)!important;background:linear-gradient(180deg,#1c2128,#111519)!important;border:1px solid rgba(230,195,106,.55)!important;border-radius:14px!important;box-shadow:0 24px 60px rgba(0,0,0,.72)!important;padding:16px 18px!important;max-height:84vh!important;overflow:auto!important}' +
 'html.hub-modal .hub-mis-m section.plate,html.hub-modal .daymod #dayPlate{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;backdrop-filter:none!important}';
 function syncTopH(){
  var top=document.getElementById('top');
  if(!top||typeof top.getBoundingClientRect!=='function')return;
  var r=top.getBoundingClientRect();
  if(r&&r.height>32)document.documentElement.style.setProperty('--top-h',Math.ceil(r.height)+'px');
 }
 window.__syncTopH=syncTopH;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',syncTopH);else syncTopH();
 window.addEventListener('resize',syncTopH);
 try{var topEl=document.getElementById('top');if(topEl&&typeof ResizeObserver!=='undefined'){new ResizeObserver(syncTopH).observe(topEl)}}catch(e){}

 var hubMo=null;
 function ensureStyle(d){
  if(!d||!d.head)return;
  if(!d.getElementById('match-hub-css')){var s=d.createElement('style');s.id='match-hub-css';s.textContent=CSS;d.head.appendChild(s)}
  d.documentElement.classList.remove('pfonly');
  d.documentElement.classList.add('hub-modal');
 }
 function dispatchKind(host,fr,d,w,kind){
  if(hubMo){hubMo.disconnect();hubMo=null}
  host.dataset.wantKind=kind;
  ensureStyle(d);
  try{if(window.__pfRestoreActive)window.__pfRestoreActive()}catch(e){}
  window.__pfRestoreActive=null;
  d.querySelectorAll('.ovl [data-close]').forEach(function(x){try{x.click()}catch(_){}});
  d.querySelectorAll('.ovl').forEach(function(o){o.remove()});
  try{var ld=(typeof hubData==='function')?hubData():((typeof Lobby!=='undefined'&&Lobby.data)?Lobby.data():null);if(ld){if(typeof w.applyGame==='function')w.applyGame(ld);w.postMessage(ld,'*')}if(typeof hubSend==='function')hubSend();}catch(e){}
  if(kind==='profile'||kind==='ranks'){
   if(typeof w.openProfile==='function')w.openProfile('ov');
  }else if(kind==='bpass'){
   if(typeof w.openBattlePass==='function')w.openBattlePass(0);else{var b=d.getElementById('bpPanel');if(b)b.click();}
  }else if(kind==='events'){
   if(typeof w.openEventsHub==='function')w.openEventsHub();
  }else if(kind==='daily'){
   var db=d.getElementById('dayBtn');if(db)db.click();
  }else if(kind==='missions'){
   var gm=d.getElementById('gameMis')||d.getElementById('rcMisPlate'),sec=gm&&(gm.closest('section')||gm);
   if(sec){
    var home=sec.parentNode,next=sec.nextSibling;
    var ov=d.createElement('div');ov.className='ovl misovl';
    ov.innerHTML='<div class="modal hub-mis-m"><button class="xbtn" data-close aria-label="بستن" style="position:sticky;top:0;float:left;z-index:2"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button></div>';
    var card=ov.firstElementChild;
    var mTabs=d.createElement('div');
    mTabs.style.cssText='display:flex;gap:6px;margin-bottom:10px;padding-left:36px';
    mTabs.innerHTML='<button type="button" data-mt="d" style="flex:1;height:32px;border-radius:8px;border:1px solid #d6ae5e;background:linear-gradient(180deg,#d8ae4f,#9b7828);color:#17140c;font-weight:900;font-size:12px;cursor:pointer">مأموریت‌های روزانه</button><button type="button" data-mt="w" style="flex:1;height:32px;border-radius:8px;border:1px solid rgba(214,174,94,.4);background:rgba(32,26,18,.8);color:#eee3c6;font-weight:800;font-size:12px;cursor:pointer">مأموریت‌های هفتگی</button>';
    var wkBox=d.createElement('div');wkBox.style.display='none';
    card.appendChild(mTabs);
    card.appendChild(sec);
    card.appendChild(wkBox);
    d.body.appendChild(ov);
    try{if(typeof w.renderGameMissions==='function')w.renderGameMissions()}catch(e){}
    mTabs.addEventListener('click',function(ev){
     var tb=ev.target.closest('button[data-mt]');if(!tb)return;
     var isW=tb.dataset.mt==='w';
     sec.style.display=isW?'none':'';wkBox.style.display=isW?'block':'none';
     mTabs.querySelectorAll('button').forEach(function(bt){
      var on=bt===tb;
      bt.style.background=on?'linear-gradient(180deg,#d8ae4f,#9b7828)':'rgba(32,26,18,.8)';
      bt.style.color=on?'#17140c':'#eee3c6';
     });
     if(isW&&typeof w.drawWeekly==='function'){wkBox.innerHTML='';try{w.drawWeekly(wkBox,function(){});}catch(e){}}     else if(!isW&&typeof w.renderGameMissions==='function'){try{w.renderGameMissions();}catch(e){}}
    });
    window.__pfRestoreActive=function(){try{if(sec.parentNode===card&&home)home.insertBefore(sec,next)}catch(e){}window.__pfRestoreActive=null};
    var closeMis=function(){if(window.__pfRestoreActive)window.__pfRestoreActive();ov.remove()};
    ov.addEventListener('click',function(ev){if(ev.target===ov||ev.target.closest('[data-close]'))closeMis()});
    d.addEventListener('keydown',function ek(ev){if(ev.key==='Escape'){closeMis();d.removeEventListener('keydown',ek)}});
   }else{
    var b2=d.getElementById('bpPanel');if(b2)b2.click();
   }
  }
  host.hidden=false;host.classList.remove('out');host.classList.remove('bpmode');
  var l=host.querySelector('.pfload');if(l)l.remove();
  if(hubMo){hubMo.disconnect();hubMo=null}
  hubMo=new MutationObserver(function(){
   if(host.hidden||!host.dataset.wantKind)return;
   if(!d.querySelector('.ovl')){
    hubMo.disconnect();hubMo=null;
    if(typeof window.closePf==='function')window.closePf();
   }else{
    try{if(window.__UI&&__UI.refreshTop)__UI.refreshTop()}catch(e){}
   }
  });
  hubMo.observe(d.body,{childList:true,subtree:true});
 }

 function openHubModal(kind){
  if(typeof navigator!=='undefined'&&/jsdom|node/i.test(navigator.userAgent||''))return false;
  if(typeof window.openPf!=='function'||typeof document.createElement!=='function')return false;
  try{if(window.Lobby&&Lobby.credit)Lobby.credit()}catch(e){}
  var normKind=(kind==='profile'||kind==='ranks')?'profile':kind;
  var existing=document.getElementById('pfHost');
  if(existing&&!existing.hidden){
   var curK=(existing.dataset.wantKind==='profile'||existing.dataset.wantKind==='ranks')?'profile':existing.dataset.wantKind;
   if(curK===normKind){if(typeof window.closePf==='function')window.closePf();return true;}
  }
  if(!existing){
   window.openPf({quiet:true});
   existing=document.getElementById('pfHost');
   if(!existing)return false;
  }
  var fr=existing.querySelector('iframe');
  if(!fr||typeof fr.contentWindow==='undefined')return false;
  existing.dataset.wantKind=kind;
  existing.classList.remove('out');
  var isReady=function(){
   try{
    var d=fr.contentDocument,w=fr.contentWindow;
    if(!d||!d.body||d.readyState!=='complete'||!d.getElementById('bpPanel'))return null;
    if(kind==='events'&&typeof w.openEventsHub!=='function')return null;
    if(kind==='missions'&&!d.getElementById('gameMis')&&!d.getElementById('rcMisPlate'))return null;
    if(kind==='daily'&&!d.getElementById('dayBtn'))return null;
    if((kind==='profile'||kind==='ranks')&&typeof w.openProfile!=='function')return null;
    return{d:d,w:w};
   }catch(e){return null}
  };
  var ok=isReady();
  if(ok){dispatchKind(existing,fr,ok.d,ok.w,kind);return true}
  existing.classList.add('bpmode');
  var t0=Date.now();
  var iv=setInterval(function(){
   var h=document.getElementById('pfHost');
   if(!h||h.dataset.wantKind!==kind){clearInterval(iv);return}
   if(Date.now()-t0>12000){clearInterval(iv);window.closePf();return}
   var r=isReady();if(!r)return;
   clearInterval(iv);
   dispatchKind(h,fr,r.d,r.w,kind);
  },16);
  return true;
 }
 window.__openHubModal=openHubModal;
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){var h=document.getElementById('pfHost');if(h&&!h.hidden&&typeof window.closePf==='function')window.closePf()}});
 document.addEventListener('click',function(e){var b=e.target.closest('#menu [data-bp]');if(b){e.preventDefault();if(!openHubModal('bpass')){var t=document.getElementById('bpTopBtn');if(t)t.click()}}});
})();

