
function __cardNormandyBgHTML(){
  return '<div class="v6-normandy-bg" aria-hidden="true">'
    +'<div class="v6-nrm-mist"></div>'
    +'<svg class="v6-nrm-beams" viewBox="0 0 220 220" preserveAspectRatio="none">'
      +'<defs>'
        +'<linearGradient id="nrmBmSteel" x1="0" y1="1" x2="0" y2="0">'
          +'<stop offset="0%" stop-color="#8cc4eb" stop-opacity="0.16"/>'
          +'<stop offset="65%" stop-color="#c6e4f8" stop-opacity="0.06"/>'
          +'<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>'
        +'</linearGradient>'
      +'</defs>'
      +'<polygon points="34,220 82,0 102,0 60,220" fill="url(#nrmBmSteel)"/>'
      +'<polygon points="154,220 124,0 140,0 176,220" fill="url(#nrmBmSteel)" opacity="0.65"/>'
    +'</svg>'
    +'<div class="v6-nrm-radar"><svg viewBox="0 0 220 220" preserveAspectRatio="xMidYMid meet">'
      +'<g class="nrm-ring" fill="none" stroke="#8eb8dc">'
        +'<circle cx="110" cy="104" r="78" stroke-width="1.1" stroke-dasharray="8 6" opacity=".36"/>'
        +'<circle cx="110" cy="104" r="56" stroke-width="1" stroke="#c8b07a" stroke-dasharray="4 8" opacity=".34"/>'
        +'<line x1="110" y1="18" x2="110" y2="30" stroke-width="1.4" stroke="#b8d4ee" opacity=".55"/>'
        +'<line x1="110" y1="178" x2="110" y2="190" stroke-width="1.4" stroke="#b8d4ee" opacity=".55"/>'
        +'<line x1="24" y1="104" x2="36" y2="104" stroke-width="1.4" stroke="#b8d4ee" opacity=".55"/>'
        +'<line x1="184" y1="104" x2="196" y2="104" stroke-width="1.4" stroke="#b8d4ee" opacity=".55"/>'
      +'</g>'
    +'</svg></div>'
  +'</div>';
}
function __cardNormandyFgHTML(){
  return '<div class="v6-normandy-fg" aria-hidden="true">'
    +'<div class="v6-nrm-sheen"></div>'
    +'<div class="v6-nrm-glints">'
      +'<span style="top:3%;left:48%;--dl:0s"></span>'
      +'<span style="top:7%;left:6%;--dl:-.9s"></span>'
      +'<span style="top:7%;right:6%;--dl:-1.8s"></span>'
      +'<span style="bottom:6%;left:48%;--dl:-1.3s"></span>'
    +'</div>'
    +'<div class="v6-nrm-embers">'
      +'<i style="--x:16%;--d:3.1s;--dl:-.4s"></i>'
      +'<i style="--x:34%;--d:3.8s;--dl:-1.6s"></i>'
      +'<i style="--x:54%;--d:2.9s;--dl:-.9s"></i>'
      +'<i style="--x:72%;--d:3.5s;--dl:-2.1s"></i>'
      +'<i style="--x:86%;--d:3.2s;--dl:-1.2s"></i>'
    +'</div>'
  +'</div>';
}
(function(){
  window.__V6_ASSETS = window.__V6_ASSETS || {};
  window.__V6_ASSETS.frames = window.__V6_ASSETS.frames || {};
  window.__V6_ASSETS.bgs = window.__V6_ASSETS.bgs || {};
  window.__V6_ASSETS.frames.normandy = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MjAgNzgwIiB3aWR0aD0iNTIwIiBoZWlnaHQ9Ijc4MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9Im5mU3RlZWwiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzU0NjY3YSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjMwJSIgc3RvcC1jb2xvcj0iIzMwM2Q0ZCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjY4JSIgc3RvcC1jb2xvcj0iIzFiMjMyZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMzYzRjNWUiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9Im5mRGFya1BsYXRlIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyMjJiMzciLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI1MiUiIHN0b3AtY29sb3I9IiMxNTFjMjUiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGQxMjE5Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJuZkJyYXNzIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmYyYzQiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIzNSUiIHN0b3AtY29sb3I9IiNkZmIxNTAiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI3MCUiIHN0b3AtY29sb3I9IiM5YzZlMjIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjJjZDcyIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJuZk5hbWVXZWxsIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwZDEzMWIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMWEyNDMyIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPHBhdHRlcm4gaWQ9Im5mSW52U3RyaXBlcyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoLTQ1KSI+CiAgICAgIDxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjE2IiBmaWxsPSIjZjJlZWUyIiBmaWxsLW9wYWNpdHk9IjAuOTIiLz4KICAgICAgPHJlY3QgeD0iOCIgd2lkdGg9IjgiIGhlaWdodD0iMTYiIGZpbGw9IiMxNjFiMjIiIGZpbGwtb3BhY2l0eT0iMC45NiIvPgogICAgPC9wYXR0ZXJuPgogICAgPHBhdHRlcm4gaWQ9Im5mR3JpZCIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHBhdGggZD0iTSAxOCAwIEwgMCAwIDAgMTgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2M4YjA4MCIgc3Ryb2tlLW9wYWNpdHk9IjAuMDkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgPC9wYXR0ZXJuPgogICAgPG1hc2sgaWQ9Im5mV2luQ3V0Ij4KICAgICAgPHJlY3Qgd2lkdGg9IjUyMCIgaGVpZ2h0PSI3ODAiIGZpbGw9IndoaXRlIi8+CiAgICAgIDxyZWN0IHg9IjQ1IiB5PSI2NCIgd2lkdGg9IjQzMCIgaGVpZ2h0PSIzNzgiIHJ4PSI0IiBmaWxsPSJibGFjayIvPgogICAgPC9tYXNrPgogICAgPGZpbHRlciBpZD0ibmZTaGFkb3ciIHg9Ii0xMCUiIHk9Ii0xMCUiIHdpZHRoPSIxMjAlIiBoZWlnaHQ9IjEyMCUiPgogICAgICA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMyIgc3RkRGV2aWF0aW9uPSIzIiBmbG9vZC1jb2xvcj0iIzAwMDAwMCIgZmxvb2Qtb3BhY2l0eT0iMC43MiIvPgogICAgPC9maWx0ZXI+CiAgPC9kZWZzPgoKICA8ZyBtYXNrPSJ1cmwoI25mV2luQ3V0KSI+CiAgICA8cGF0aCBkPSJNIDQ4IDIyIEwgMjA0IDIyIEwgMjYwIDExIEwgMzE2IDIyIEwgNDcyIDIyIEwgNTA2IDU2IEwgNTA2IDY2NCBMIDQ2NiA3MTYgTCAyNjAgNzY3IEwgNTQgNzE2IEwgMTQgNjY0IEwgMTQgNTYgWiIKICAgICAgICAgIGZpbGw9InVybCgjbmZTdGVlbCkiIHN0cm9rZT0idXJsKCNuZkJyYXNzKSIgc3Ryb2tlLXdpZHRoPSI0LjUiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiLz4KICAgIDxwYXRoIGQ9Ik0gNTQgMzIgTCA0NjYgMzIgTCA0OTQgNjAgTCA0OTQgNjU2IEwgNDU4IDcwNCBMIDI2MCA3NTMgTCA2MiA3MDQgTCAyNiA2NTYgTCAyNiA2MCBaIgogICAgICAgICAgZmlsbD0idXJsKCNuZkRhcmtQbGF0ZSkiIHN0cm9rZT0iIzZkODE5OSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2Utb3BhY2l0eT0iMC43MiIvPgogICAgPHBvbHlnb24gcG9pbnRzPSIxOCw2MiA0Miw2MiA0MiwxNjIgMTgsMTQ4IiBmaWxsPSJ1cmwoI25mSW52U3RyaXBlcykiIHN0cm9rZT0iI2Q5YWE0OCIgc3Ryb2tlLXdpZHRoPSIxLjYiLz4KICAgIDxwb2x5Z29uIHBvaW50cz0iNTAyLDYyIDQ3OCw2MiA0NzgsMTYyIDUwMiwxNDgiIGZpbGw9InVybCgjbmZJbnZTdHJpcGVzKSIgc3Ryb2tlPSIjZDlhYTQ4IiBzdHJva2Utd2lkdGg9IjEuNiIvPgogICAgPHBhdGggZD0iTSAzOCA0NDYgTCA0ODIgNDQ2IEwgNDgyIDY1MiBMIDQ1MCA2OTQgTCAyNjAgNzQyIEwgNzAgNjk0IEwgMzggNjUyIFoiCiAgICAgICAgICBmaWxsPSJ1cmwoI25mRGFya1BsYXRlKSIgc3Ryb2tlPSIjNGQ2MDc1IiBzdHJva2Utd2lkdGg9IjIiLz4KICAgIDxwYXRoIGQ9Ik0gMzggNDQ2IEwgNDgyIDQ0NiBMIDQ4MiA2NTIgTCA0NTAgNjk0IEwgMjYwIDc0MiBMIDcwIDY5NCBMIDM4IDY1MiBaIgogICAgICAgICAgZmlsbD0idXJsKCNuZkdyaWQpIi8+CiAgICA8cGF0aCBkPSJNIDM0IDQ1MiBMIDQ4NiA0NTIgTCA0OTYgNDgzIEwgNDg2IDUxNCBMIDM0IDUxNCBMIDI0IDQ4MyBaIgogICAgICAgICAgZmlsbD0idXJsKCNuZk5hbWVXZWxsKSIgc3Ryb2tlPSJ1cmwoI25mQnJhc3MpIiBzdHJva2Utd2lkdGg9IjIuNiIvPgogICAgPGxpbmUgeDE9IjU2IiB5MT0iNDU3IiB4Mj0iNDY0IiB5Mj0iNDU3IiBzdHJva2U9IiNmMmNkNzIiIHN0cm9rZS1vcGFjaXR5PSIwLjQyIiBzdHJva2Utd2lkdGg9IjEuMiIvPgogICAgPGxpbmUgeDE9IjU2IiB5MT0iNTA5IiB4Mj0iNDY0IiB5Mj0iNTA5IiBzdHJva2U9IiNmMmNkNzIiIHN0cm9rZS1vcGFjaXR5PSIwLjQyIiBzdHJva2Utd2lkdGg9IjEuMiIvPgogICAgPHJlY3QgeD0iMjAiIHk9IjIxMCIgd2lkdGg9IjEyIiBoZWlnaHQ9IjE3MCIgcng9IjIiIGZpbGw9IiMzYTRhNWMiIHN0cm9rZT0iIzExMTcyMCIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICAgIDxyZWN0IHg9IjQ4OCIgeT0iMjEwIiB3aWR0aD0iMTIiIGhlaWdodD0iMTcwIiByeD0iMiIgZmlsbD0iIzNhNGE1YyIgc3Ryb2tlPSIjMTExNzIwIiBzdHJva2Utd2lkdGg9IjEuNSIvPgogICAgPGxpbmUgeDE9IjI2IiB5MT0iMjE4IiB4Mj0iMjYiIHkyPSIzNzIiIHN0cm9rZT0iIzllYjVjYyIgc3Ryb2tlLW9wYWNpdHk9IjAuNTUiIHN0cm9rZS13aWR0aD0iMS41Ii8+CiAgICA8bGluZSB4MT0iNDk0IiB5MT0iMjE4IiB4Mj0iNDk0IiB5Mj0iMzcyIiBzdHJva2U9IiM5ZWI1Y2MiIHN0cm9rZS1vcGFjaXR5PSIwLjU1IiBzdHJva2Utd2lkdGg9IjEuNSIvPgogIDwvZz4KCiAgPHJlY3QgeD0iNDMiIHk9IjYyIiB3aWR0aD0iNDM0IiBoZWlnaHQ9IjM4MiIgcng9IjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNuZkJyYXNzKSIgc3Ryb2tlLXdpZHRoPSIzLjIiLz4KICA8cmVjdCB4PSI0NyIgeT0iNjYiIHdpZHRoPSI0MjYiIGhlaWdodD0iMzc0IiByeD0iMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWFiNGNmIiBzdHJva2Utb3BhY2l0eT0iMC40NSIgc3Ryb2tlLXdpZHRoPSIxLjIiLz4KCiAgPGcgZmlsdGVyPSJ1cmwoI25mU2hhZG93KSI+CiAgICA8cGF0aCBkPSJNIDE4OCAyMiBMIDIyMiAxMiBMIDI5OCAxMiBMIDMzMiAyMiBMIDMxNSA1NCBMIDI2MCA2MyBMIDIwNSA1NCBaIgogICAgICAgICAgZmlsbD0iIzFiMjQzMCIgc3Ryb2tlPSJ1cmwoI25mQnJhc3MpIiBzdHJva2Utd2lkdGg9IjIuNiIvPgogICAgPHBhdGggZD0iTSAyMDUgMzQgTCAyMzYgMjggTCAyMzIgNDIgTCAyMTAgNDIgWiIgZmlsbD0idXJsKCNuZkJyYXNzKSIgb3BhY2l0eT0iMC44NiIvPgogICAgPHBhdGggZD0iTSAzMTUgMzQgTCAyODQgMjggTCAyODggNDIgTCAzMTAgNDIgWiIgZmlsbD0idXJsKCNuZkJyYXNzKSIgb3BhY2l0eT0iMC44NiIvPgogICAgPHBvbHlnb24gcG9pbnRzPSIyNjAsMTkgMjY0LjgsMzEuMiAyNzgsMzEuOCAyNjcuNCwzOS42IDI3MSw1MiAyNjAsNDQuNiAyNDksNTIgMjUyLjYsMzkuNiAyNDIsMzEuOCAyNTUuMiwzMS4yIgogICAgICAgICAgICAgZmlsbD0idXJsKCNuZkJyYXNzKSIgc3Ryb2tlPSIjM2QyYjBiIiBzdHJva2Utd2lkdGg9IjEuMiIvPgogIDwvZz4KCiAgPGcgZmlsbD0iI2I1YzZkOCIgc3Ryb2tlPSIjMTQxYjI0IiBzdHJva2Utd2lkdGg9IjEuNSI+CiAgICA8Y2lyY2xlIGN4PSIzNCIgY3k9IjQ2IiByPSI0LjIiLz4KICAgIDxjaXJjbGUgY3g9IjQ4NiIgY3k9IjQ2IiByPSI0LjIiLz4KICAgIDxjaXJjbGUgY3g9IjI4IiBjeT0iMTg0IiByPSIzLjYiLz4KICAgIDxjaXJjbGUgY3g9IjQ5MiIgY3k9IjE4NCIgcj0iMy42Ii8+CiAgICA8Y2lyY2xlIGN4PSIyOCIgY3k9IjQxMCIgcj0iMy42Ii8+CiAgICA8Y2lyY2xlIGN4PSI0OTIiIGN5PSI0MTAiIHI9IjMuNiIvPgogICAgPGNpcmNsZSBjeD0iMzAiIGN5PSI1NDgiIHI9IjMuNiIvPgogICAgPGNpcmNsZSBjeD0iNDkwIiBjeT0iNTQ4IiByPSIzLjYiLz4KICAgIDxjaXJjbGUgY3g9IjM0IiBjeT0iNjU2IiByPSI0LjIiLz4KICAgIDxjaXJjbGUgY3g9IjQ4NiIgY3k9IjY1NiIgcj0iNC4yIi8+CiAgPC9nPgoKICA8ZyBmaWx0ZXI9InVybCgjbmZTaGFkb3cpIj4KICAgIDxwb2x5Z29uIHBvaW50cz0iMjE4LDczMCAyNjAsNzE0IDMwMiw3MzAgMjYwLDc2NSIgZmlsbD0iIzE4MjIyZSIgc3Ryb2tlPSJ1cmwoI25mQnJhc3MpIiBzdHJva2Utd2lkdGg9IjIuNiIvPgogICAgPHBvbHlnb24gcG9pbnRzPSIyNDQsNzM0IDI2MCw3MjUgMjc2LDczNCAyNjAsNzUwIiBmaWxsPSJ1cmwoI25mQnJhc3MpIi8+CiAgPC9nPgo8L3N2Zz4=";

  var SK_UNIT_MAP={sk_inf_dday:'inf',sk_tank_dday:'mt',sk_plane_dday:'fig',sk_ship_dday:'bb'};
  function paintBpSkinCanvases(){
    try{
      var top90=(window.parent&&window.parent.TOP90)||window.TOP90;
      document.querySelectorAll('canvas[data-bpsk]').forEach(function(cv){
        if(cv.dataset.bpskDone==='top90')return;
        var id=cv.getAttribute('data-bpsk'), unit=SK_UNIT_MAP[id];
        if(!unit)return;
        var ctx=cv.getContext('2d');if(!ctx)return;
        ctx.imageSmoothingEnabled=false;
        if(top90&&typeof top90.bakePixelUnit==='function'){
          var baked=top90.bakePixelUnit(unit,'dem',id);
          var src=baked&&(baked.img||baked);
          if(src&&src.width&&src.height){
            ctx.clearRect(0,0,cv.width,cv.height);
            var sc=Math.floor(Math.min((cv.width-8)/src.width,(cv.height-8)/src.height));
            if(sc<1)sc=1;
            var dw=src.width*sc,dh=src.height*sc;
            ctx.drawImage(src,Math.floor((cv.width-dw)/2),Math.floor((cv.height-dh)/2),dw,dh);
            cv.dataset.bpskDone='top90';
            return;
          }
        }
        if(cv.dataset.bpskDone==='svg')return;
        if(window.__S4_ITEMS&&window.__S4_ITEMS[id]&&window.__S4_ITEMS[id].img){
          var im=new Image();
          im.onload=function(){
            if(cv.dataset.bpskDone==='top90')return;
            ctx.clearRect(0,0,cv.width,cv.height);
            ctx.drawImage(im,Math.floor((cv.width-104)/2),Math.floor((cv.height-104)/2),104,104);
            cv.dataset.bpskDone='svg';
          };
          im.src=window.__S4_ITEMS[id].img;
        }
      });
    }catch(_){}
  }
  window.__paintBpSkinCanvases=paintBpSkinCanvases;

  // Upgrade bpIcon so D-Day skins in Battle Pass show the EXACT live pixel-art unit skin (not old generic icons)
  if(typeof bpIcon==='function'){
    var _bpIcon216=bpIcon;
    bpIcon=function(it){
      if(it&&it.kind==='s4'&&SK_UNIT_MAP[it.a]){
        return '<canvas class="bp-skcv" width="180" height="120" data-bpsk="'+it.a+'"></canvas>';
      }
      return _bpIcon216(it);
    };
  }
  // Hook renderBpPanel + openBattlePass to paint live pixel-art D-Day skins on Battle Pass canvases
  if(typeof renderBpPanel==='function'){
    var _rbp216=renderBpPanel;
    renderBpPanel=function(){var r=_rbp216.apply(this,arguments);setTimeout(paintBpSkinCanvases,30);return r;};
  }
  // Also observe DOM for Battle Pass modal opening
  try{
    new MutationObserver(function(){
      if(document.querySelector('canvas[data-bpsk]'))paintBpSkinCanvases();
    }).observe(document.body,{childList:true,subtree:true});
  }catch(_){}

  // Refresh lobby showcase card & Battle Pass preview immediately with custom Atlantic-Steel Normandy frame
  try{
    var mm=document.getElementById('mmCard');
    if(mm&&typeof G!=='undefined'&&G.eisenhower_normandy&&typeof cardHTML==='function'){
      mm.innerHTML="<div class='mm-v6' style='cursor:pointer' title='مشاهده جزئیات کارت بتل پس ماهانه'>"+cardHTML(G.eisenhower_normandy,'card')+"</div>";
    }
    if(typeof renderBpPanel==='function')renderBpPanel();
  }catch(_){}
})();
