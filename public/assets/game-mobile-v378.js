/* v378 — رفتار موبایل ستاد جنگ ۱۹۳۹ */
(function(){
  'use strict';
  var root=document.documentElement;
  function isMobile(){
    var coarse=matchMedia('(pointer:coarse)').matches;
    return coarse||innerWidth<=900||innerHeight<=520;
  }
  function apply(){
    root.classList.toggle('m378',isMobile());
    var h=(window.visualViewport&&visualViewport.height)||innerHeight;
    root.style.setProperty('--vh',Math.round(h)+'px');
  }
  apply();
  addEventListener('resize',apply);
  addEventListener('orientationchange',function(){setTimeout(apply,200)});
  if(window.visualViewport)visualViewport.addEventListener('resize',apply);

  /* جلوگیری از زوم صفحه با چنگ‌زدن و دابل‌تپ؛ نقشه خودش پینچ را مدیریت می‌کند */
  ['gesturestart','gesturechange','gestureend'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},{passive:false})});
  var lastEnd=0;
  document.addEventListener('touchend',function(e){
    var n=Date.now();
    if(n-lastEnd<300&&!/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))e.preventDefault();
    lastEnd=n;
  },{passive:false});
  document.addEventListener('contextmenu',function(e){if(root.classList.contains('m378'))e.preventDefault()});

  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    var app=document.getElementById('app');if(!app)return;

    /* نشانگر «یگان انتخاب شده» برای جابه‌جایی کنترل‌ها */
    var ab=document.getElementById('armybar');
    function syncArmy(){
      var open=!!ab&&!ab.hidden&&getComputedStyle(ab).display!=='none';
      root.classList.toggle('has-army',open);var g=document.getElementById('gnav');root.classList.toggle('nav-off',!g||getComputedStyle(g).display==='none'||g.getBoundingClientRect().height===0||getComputedStyle(g).visibility==='hidden');
    }
    if(ab){new MutationObserver(syncArmy).observe(ab,{attributes:true,attributeFilter:['hidden','style','class']});syncArmy()}

    /* دکمه‌های زوم + / − (برای کسانی که پینچ نمی‌کنند) */
    var cv=document.getElementById('map');
    var z=document.createElement('div');z.id='m378-zoom';
    z.innerHTML='<button type="button" aria-label="بزرگ‌نمایی">+</button><button type="button" aria-label="کوچک‌نمایی">−</button>';
    function wheel(dy){
      if(!cv)return;var r=cv.getBoundingClientRect();
      cv.dispatchEvent(new WheelEvent('wheel',{deltaY:dy,clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:true,cancelable:true}));
    }
    z.children[0].addEventListener('click',function(){wheel(-160)});
    z.children[1].addEventListener('click',function(){wheel(160)});
    document.body.appendChild(z);

    /* تمام‌صفحه + قفل افقی (روی اندروید و تبلت؛ آیفون پشتیبانی نمی‌کند) */
    var de=document.documentElement;
    var canFS=!!(de.requestFullscreen||de.webkitRequestFullscreen);
    if(canFS){
      var fs=document.createElement('button');fs.id='m378-fs';fs.type='button';fs.setAttribute('aria-label','تمام‌صفحه');fs.textContent='⛶';
      fs.addEventListener('click',function(){
        var inFS=document.fullscreenElement||document.webkitFullscreenElement;
        if(inFS){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
        var p=(de.requestFullscreen||de.webkitRequestFullscreen).call(de);
        Promise.resolve(p).then(function(){try{screen.orientation.lock('landscape')}catch(e){}}).catch(function(){});
      });
      document.body.appendChild(fs);
    }

    /* پیشنهاد چرخاندن گوشی (فقط یک‌بار در هر نشست) */
    var hint=document.createElement('div');hint.id='m378-rot';
    hint.innerHTML='برای دیدن نقشهٔ بیشتر، گوشی را افقی بگیر <button type="button">باشه</button>';
    document.body.appendChild(hint);
    hint.querySelector('button').addEventListener('click',function(){hint.classList.remove('on');try{sessionStorage.setItem('m378-rot','1')}catch(e){}});
    function rotCheck(){
      var seen=false;try{seen=sessionStorage.getItem('m378-rot')==='1'}catch(e){}
      var portrait=innerHeight>innerWidth&&innerWidth<=600;
      var playing=app&&!app.classList.contains('intro');
      if(portrait&&playing&&!seen){hint.classList.add('on');setTimeout(function(){hint.classList.remove('on')},7000);try{sessionStorage.setItem('m378-rot','1')}catch(e){}}
      else if(!portrait)hint.classList.remove('on');
    }
    setInterval(rotCheck,3000);

    /* صفحه خاموش نشود */
    var lock=null;
    function wake(){try{if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(function(l){lock=l}).catch(function(){})}catch(e){}}
    document.addEventListener('visibilitychange',wake);
    document.addEventListener('click',function once(){wake();document.removeEventListener('click',once)});
  });
})();
