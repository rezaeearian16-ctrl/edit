(function(){
  var plate = document.getElementById('evPromoPlate');
  var track = document.getElementById('evpTrack');
  var dotsEl = document.getElementById('evpDots');
  var prevBtn = document.getElementById('evpPrev');
  var nextBtn = document.getElementById('evpNext');
  var progBar = document.getElementById('evpProgBar');
  if(!plate || !track || !dotsEl) return;

  var SLIDES = [
    {
      opId: 'launch_welcome',
      cls: 't-launch-ev',
      bg: '/assets/img/login_bg_1.webp?v=347',
      badge: 'رویداد عرضهٔ بازی · خوش‌آمدگویی',
      live: '<span>فعال</span>',
      title: 'رویداد خوش‌آمدگویی ۱۹۳۹',
      sub: 'جایزهٔ کارت ژنرال ۷۷ و صندوق‌های معمولی (برای مشاهده کلیک کنید)',
      svg: '<svg viewBox="0 0 36 36" fill="none"><polygon points="18,3 22,13 33,14 24.5,21 27,32 18,26 9,32 11.5,21 3,14 14,13" fill="#ffd966" stroke="#5a3608" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="18" r="4" fill="#fff6d0"/></svg>'
    },
    {
      opId: 'autumn_front',
      cls: 't-autumn-ev',
      bg: '/assets/img/login_bg_2.webp?v=347',
      badge: 'رویداد فصلی · پاییز',
      live: '<span>فعال</span>',
      title: 'رویداد پاییزی · خزان جبهه',
      sub: 'ماموریت‌های ویژهٔ پاییز با صندوق نقره‌ای و طلایی و شمش طلا',
      svg: '<svg viewBox="0 0 36 36" fill="none"><path d="M18 4C23 11 29 14 28 21C27 26 22 29 18 30C14 29 9 26 8 21C7 14 13 11 18 4Z" fill="#e67e22" stroke="#5a2608" stroke-width="1.6"/><path d="M18 9V32" stroke="#ffd88a" stroke-width="1.6" stroke-linecap="round"/></svg>'
    },
    {
      opId: 'winter_front',
      cls: 't-winter-ev',
      bg: '/assets/img/login_bg_3.webp?v=347',
      badge: 'رویداد فصلی · زمستان',
      live: '<span>فعال</span>',
      title: 'رویداد زمستانی · جبههٔ یخبندان',
      sub: 'نبرد زیر شفق قطبی · دریافت صندوق‌های یخبندان و کارت ژنرال کمیاب',
      svg: '<svg viewBox="0 0 36 36" fill="none"><path d="M18 4V32M6 11L30 25M30 11L6 25" stroke="#9be8ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="18" r="4" fill="#e8fbff" stroke="#2c6f8a" stroke-width="1.5"/></svg>'
    },
    {
      opId: 'yalda_night',
      cls: 't-yalda-ev',
      bg: '/assets/img/login_bg_4.webp?v=347',
      badge: 'رویداد ویژه · شب چله',
      live: '<span>فعال</span>',
      title: 'رویداد شب یلدا · بلندترین شب نبرد',
      sub: 'پاداش‌های ویژهٔ شب یلدا: شمش طلا، صندوق طلایی و کارت حماسی',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="20" r="10" fill="#c0392b" stroke="#ffd580" stroke-width="1.6"/><path d="M14 10L18 6L22 10Z" fill="#27ae60"/><circle cx="15" cy="19" r="1.5" fill="#fff0c4"/><circle cx="21" cy="21" r="1.5" fill="#fff0c4"/><circle cx="18" cy="24" r="1.5" fill="#fff0c4"/></svg>'
    },
    {
      opId: 'christmas_snow',
      cls: 't-xmas-ev',
      bg: '/assets/img/login_bg_4.webp?v=347',
      badge: 'رویداد ویژه · کریسمس',
      live: '<span>فعال</span>',
      title: 'رویداد کریسمس · شب نور و برف',
      sub: 'جوایز زمستانی کریسمس با صندوق طلایی و کارت فرمانده ویژه',
      svg: '<svg viewBox="0 0 36 36" fill="none"><polygon points="18,4 28,24 8,24" fill="#2e8b57" stroke="#ffd866" stroke-width="1.6" stroke-linejoin="round"/><rect x="15" y="24" width="6" height="6" fill="#7c4a21"/><circle cx="18" cy="6" r="2.6" fill="#ffe47a"/></svg>'
    }
  ];

  var idx = 0, DURATION = 5200, paused = false, elapsed = 0, lastTs = performance.now();

  track.innerHTML = SLIDES.map(function(s, i){
    return '<button type="button" class="evp-slide ' + s.cls + (i === idx ? ' on' : '') + '" data-ei="' + i + '" style="--evp-bg:url(\'' + s.bg + '\')">'
      + '<div class="evp-body">'
      + '<div class="evp-top"><span class="evp-badge">' + s.badge + '</span><span class="evp-live">' + s.live + '</span></div>'
      + '<div class="evp-title">' + s.title + '</div>'
      + '<div class="evp-sub">' + s.sub + '</div>'
      + '</div>'
      + '<div class="evp-art">' + s.svg + '</div>'
      + '</button>';
  }).join('');

  dotsEl.innerHTML = SLIDES.map(function(_, i){
    return '<button type="button" class="' + (i === idx ? 'on' : '') + '" data-ed="' + i + '" aria-label="اسلاید ' + (i+1) + '"></button>';
  }).join('');

  var slideEls = track.querySelectorAll('.evp-slide');
  var dotEls = dotsEl.querySelectorAll('button');

  function setProg(ratio){
    if(!progBar) return;
    var r = Math.max(0, Math.min(1, ratio));
    progBar.style.width = '100%';
    progBar.style.transform = 'scaleX(' + r.toFixed(4) + ')';
  }

  function show(n){
    idx = (n + SLIDES.length) % SLIDES.length;
    elapsed = 0;
    lastTs = performance.now();
    for(var i = 0; i < slideEls.length; i++){
      slideEls[i].classList.toggle('on', i === idx);
      dotEls[i].classList.toggle('on', i === idx);
    }
    setProg(0);
  }

  track.addEventListener('click', function(e){
    var s = e.target.closest('.evp-slide');
    if(!s) return;
    var i = +s.dataset.ei;
    try{ if(typeof sfx === 'function') sfx('tick'); }catch(_){}
    if(typeof window.openEventsHub === 'function'){
      window.openEventsHub(SLIDES[i] ? SLIDES[i].opId : 'launch_welcome');
    }
  });

  dotsEl.addEventListener('click', function(e){
    var b = e.target.closest('[data-ed]');
    if(!b) return;
    e.stopPropagation();
    show(+b.dataset.ed);
  });

  if(prevBtn) prevBtn.addEventListener('click', function(e){ e.stopPropagation(); show(idx - 1); });
  if(nextBtn) nextBtn.addEventListener('click', function(e){ e.stopPropagation(); show(idx + 1); });

  plate.addEventListener('mouseenter', function(){ paused = true; });
  plate.addEventListener('mouseleave', function(){ paused = false; lastTs = performance.now(); });

  var tx0 = 0;
  plate.addEventListener('touchstart', function(e){
    paused = true;
    if(e.touches && e.touches[0]) tx0 = e.touches[0].clientX;
  }, {passive:true});
  plate.addEventListener('touchend', function(e){
    paused = false; lastTs = performance.now();
    if(e.changedTouches && e.changedTouches[0]){
      var dx = e.changedTouches[0].clientX - tx0;
      if(Math.abs(dx) > 36) show(dx > 0 ? idx - 1 : idx + 1);
    }
  }, {passive:true});

  function rafLoop(now){
    requestAnimationFrame(rafLoop);
    var dt = Math.min(120, Math.max(0, now - lastTs));
    lastTs = now;
    if(paused || document.hidden || document.body.classList.contains('v312-modal-open')) return;
    elapsed += dt;
    setProg(elapsed / DURATION);
    if(elapsed >= DURATION){
      show(idx + 1);
    }
  }
  setProg(0);
  requestAnimationFrame(rafLoop);
})();
