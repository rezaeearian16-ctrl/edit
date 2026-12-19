
(function(){
  // Build 6 REAL SCULPTED ORNATE AVATAR FRAMES with exact card-style racing perimeter trace!
  window.__pfFrameSVG = function(fid){
    var k = (fid || 'f_none').replace(/^pff-/, 'f_').replace(/^fr-/, 'f_');
    if(k.indexOf('f_') !== 0) k = 'f_' + k;
    var uid = 'pf' + Math.random().toString(36).slice(2, 7);

    // Outer chamfered military armor path (perimeter ~ 420 units)
    var outerP = 'M16,8 L104,8 L112,16 L112,104 L104,112 L16,112 L8,104 L8,16 Z';
    var innerP = 'M20,13 L100,13 L107,20 L107,100 L100,107 L20,107 L13,100 L13,20 Z';
    var corners = '<polygon points="6,6 24,6 20,12 12,12 12,20 6,24" fill="url(#'+uid+'c)" stroke="#0d1117" stroke-width="1.4"/>'
      + '<polygon points="114,6 96,6 100,12 108,12 108,20 114,24" fill="url(#'+uid+'c)" stroke="#0d1117" stroke-width="1.4"/>'
      + '<polygon points="6,114 24,114 20,108 12,108 12,100 6,96" fill="url(#'+uid+'c)" stroke="#0d1117" stroke-width="1.4"/>'
      + '<polygon points="114,114 96,114 100,108 108,108 108,100 114,96" fill="url(#'+uid+'c)" stroke="#0d1117" stroke-width="1.4"/>';
    var rivets = '<circle cx="11" cy="11" r="1.8" fill="#fff6d6"/><circle cx="109" cy="11" r="1.8" fill="#fff6d6"/><circle cx="11" cy="109" r="1.8" fill="#fff6d6"/><circle cx="109" cy="109" r="1.8" fill="#fff6d6"/>';

    if(k === 'f_none'){
      return '<svg class="pf-fr-svg" viewBox="0 0 120 120" aria-hidden="true">'
        +'<defs><linearGradient id="'+uid+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9aa6b5"/><stop offset="50%" stop-color="#5d6878"/><stop offset="100%" stop-color="#3a424d"/></linearGradient>'
        +'<linearGradient id="'+uid+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b8c4d4"/><stop offset="100%" stop-color="#4e5968"/></linearGradient></defs>'
        +'<path d="'+outerP+'" fill="none" stroke="#0b0e13" stroke-width="8"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'m)" stroke-width="5"/>'
        +'<path d="'+innerP+'" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.2"/>'
        +corners+rivets+'</svg>';
    }

    if(k === 'f_gold'){
      return '<svg class="pf-fr-svg" viewBox="0 0 120 120" aria-hidden="true">'
        +'<defs><linearGradient id="'+uid+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0a8"/><stop offset="45%" stop-color="#d9a12b"/><stop offset="100%" stop-color="#7c5210"/></linearGradient>'
        +'<linearGradient id="'+uid+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe794"/><stop offset="100%" stop-color="#9e6d18"/></linearGradient>'
        +'<linearGradient id="'+uid+'t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#ffe066"/><stop offset="100%" stop-color="#ffaa22"/></linearGradient></defs>'
        +'<path d="'+outerP+'" fill="none" stroke="#1a1004" stroke-width="9"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'m)" stroke-width="5.5"/>'
        +'<path d="'+innerP+'" fill="none" stroke="#ffe794" stroke-width="1.2" opacity=".65"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'t)" stroke-width="2.6" stroke-linecap="round" class="pf-tr-a"/>'
        +corners+rivets
        +'<polygon points="60,1 67,8 60,15 53,8" fill="#ffe680" stroke="#422806" stroke-width="1.4" class="pf-glint"/>'
        +'</svg>';
    }

    if(k === 'f_fire'){
      return '<svg class="pf-fr-svg" viewBox="0 0 120 120" aria-hidden="true">'
        +'<defs><linearGradient id="'+uid+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff9944"/><stop offset="50%" stop-color="#b83414"/><stop offset="100%" stop-color="#3b120b"/></linearGradient>'
        +'<linearGradient id="'+uid+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffba5a"/><stop offset="100%" stop-color="#8c200c"/></linearGradient>'
        +'<linearGradient id="'+uid+'t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff2b2"/><stop offset="50%" stop-color="#ff7722"/><stop offset="100%" stop-color="#ff2a14"/></linearGradient></defs>'
        +'<path d="'+outerP+'" fill="none" stroke="#1c0704" stroke-width="9"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'m)" stroke-width="5.5"/>'
        +'<path d="'+innerP+'" fill="none" stroke="#ff9642" stroke-width="1.2" opacity=".65"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'t)" stroke-width="2.8" stroke-linecap="round" class="pf-tr-a"/>'
        +'<path d="'+outerP+'" fill="none" stroke="#ffd27a" stroke-width="1.8" stroke-linecap="round" class="pf-tr-b" opacity=".8"/>'
        +corners+rivets
        +'<path d="M60,0 L66,9 L60,15 L54,9 Z" fill="#ffae38" stroke="#3d0e06" stroke-width="1.4" class="pf-glint"/>'
        +'</svg>';
    }

    if(k === 'f_ice'){
      return '<svg class="pf-fr-svg" viewBox="0 0 120 120" aria-hidden="true">'
        +'<defs><linearGradient id="'+uid+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d8f8ff"/><stop offset="50%" stop-color="#48a8db"/><stop offset="100%" stop-color="#193c5e"/></linearGradient>'
        +'<linearGradient id="'+uid+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e8fbff"/><stop offset="100%" stop-color="#2a72a8"/></linearGradient>'
        +'<linearGradient id="'+uid+'t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#7ceaff"/><stop offset="100%" stop-color="#3898ff"/></linearGradient></defs>'
        +'<path d="'+outerP+'" fill="none" stroke="#081624" stroke-width="9"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'m)" stroke-width="5.5"/>'
        +'<path d="'+innerP+'" fill="none" stroke="#b8f2ff" stroke-width="1.2" opacity=".7"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'t)" stroke-width="2.7" stroke-linecap="round" class="pf-tr-a"/>'
        +corners+rivets
        +'<polygon points="60,0 65,8 60,16 55,8" fill="#c8f6ff" stroke="#16466b" stroke-width="1.3" class="pf-glint"/>'
        +'</svg>';
    }

    if(k === 'f_dday'){
      // Authentic Normandy D-Day Atlantic-Steel & Burnished-Brass sculpted frame + top D-Day Golden Star Shield Crest!
      return '<svg class="pf-fr-svg" viewBox="0 0 120 120" aria-hidden="true">'
        +'<defs><linearGradient id="'+uid+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5a7d9e"/><stop offset="50%" stop-color="#2c445c"/><stop offset="100%" stop-color="#182738"/></linearGradient>'
        +'<linearGradient id="'+uid+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe694"/><stop offset="55%" stop-color="#c99228"/><stop offset="100%" stop-color="#704b0e"/></linearGradient>'
        +'<linearGradient id="'+uid+'t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbe0"/><stop offset="45%" stop-color="#f2c454"/><stop offset="100%" stop-color="#9ec4e8"/></linearGradient></defs>'
        +'<path d="'+outerP+'" fill="none" stroke="#0a121c" stroke-width="10"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'m)" stroke-width="6.5"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'c)" stroke-width="2.2"/>'
        +'<path d="'+innerP+'" fill="none" stroke="#e6b84c" stroke-width="1.3" opacity=".8"/>'
        +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'t)" stroke-width="2.8" stroke-linecap="round" class="pf-tr-a"/>'
        +'<path d="'+outerP+'" fill="none" stroke="#9ec4e8" stroke-width="1.8" stroke-linecap="round" class="pf-tr-b" opacity=".8"/>'
        +corners+rivets
        +'<path d="M50,1 L70,1 L72,11 L60,18 L48,11 Z" fill="#1b3048" stroke="url(#'+uid+'c)" stroke-width="2"/>'
        +'<polygon points="60,4 62.2,8.4 67,9 63.5,12.2 64.4,16.8 60,14.5 55.6,16.8 56.5,12.2 53,9 57.8,8.4" fill="#ffe680" class="pf-glint"/>'
        +'</svg>';
    }

    // f_marshal — Imperial Field Marshal Crimson & Burnished Gold Supreme Frame
    return '<svg class="pf-fr-svg" viewBox="0 0 120 120" aria-hidden="true">'
      +'<defs><linearGradient id="'+uid+'m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b82424"/><stop offset="50%" stop-color="#6e1010"/><stop offset="100%" stop-color="#360808"/></linearGradient>'
      +'<linearGradient id="'+uid+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff2ad"/><stop offset="50%" stop-color="#dfa328"/><stop offset="100%" stop-color="#7d500c"/></linearGradient>'
      +'<linearGradient id="'+uid+'t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#ffd966"/><stop offset="100%" stop-color="#ff5e4d"/></linearGradient></defs>'
      +'<path d="'+outerP+'" fill="none" stroke="#170404" stroke-width="10"/>'
      +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'m)" stroke-width="6.5"/>'
      +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'c)" stroke-width="2.2"/>'
      +'<path d="'+innerP+'" fill="none" stroke="#ffe07a" stroke-width="1.3" opacity=".8"/>'
      +'<path d="'+outerP+'" fill="none" stroke="url(#'+uid+'t)" stroke-width="2.8" stroke-linecap="round" class="pf-tr-a"/>'
      +'<path d="'+outerP+'" fill="none" stroke="#ffcf4d" stroke-width="2" stroke-linecap="round" class="pf-tr-b" opacity=".85"/>'
      +corners+rivets
      +'<path d="M47,2 L73,2 L69,14 L60,18 L51,14 Z" fill="#7a1212" stroke="url(#'+uid+'c)" stroke-width="2"/>'
      +'<polygon points="60,4 62.4,8.6 67.4,9.2 63.7,12.5 64.6,17.2 60,14.8 55.4,17.2 56.3,12.5 52.6,9.2 57.6,8.6" fill="#fff099" class="pf-glint"/>'
      +'</svg>';
  };

  // Automatically mount sculpted SVG frames inside any .pf-av-wrap and #avatar!
  function mountAllFrames(root){
    var scope = root || document;
    scope.querySelectorAll('.pf-av-wrap').forEach(function(el){
      var m = (el.className || '').match(/pff-([a-z0-9_]+)/);
      var fk = m ? ('f_' + m[1]) : 'f_none';
      if(el.dataset.frMounted === fk && el.querySelector('.pf-fr-svg')) return;
      var old = el.querySelector('.pf-fr-svg'); if(old) old.remove();
      el.insertAdjacentHTML('beforeend', window.__pfFrameSVG(fk));
      el.dataset.frMounted = fk;
    });
    var av = document.getElementById('avatar');
    if(av){
      var m2 = (av.className || '').match(/fr-([a-z0-9_]+)/);
      var fk2 = m2 ? ('f_' + m2[1]) : 'f_none';
      if(av.dataset.frMounted !== fk2 || !av.querySelector('.pf-fr-svg')){
        var old2 = av.querySelector('.pf-fr-svg'); if(old2) old2.remove();
        av.insertAdjacentHTML('beforeend', window.__pfFrameSVG(fk2));
        av.dataset.frMounted = fk2;
      }
    }
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ mountAllFrames(document); });
  else mountAllFrames(document);

  if(typeof MutationObserver !== 'undefined'){
    (function(){var _mt=0,_busy=false;function _run(){_mt=0;if(_busy)return;_busy=true;try{mountAllFrames(document);}finally{_busy=false;}}new MutationObserver(function(){if(_busy||_mt)return;_mt=setTimeout(_run,180);}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});})();
  }
})();
