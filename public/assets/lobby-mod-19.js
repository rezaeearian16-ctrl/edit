
(function(){
  try{
    function svgUri(svg){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}
    var ICON_KEY="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20shape-rendering%3D%22crispEdges%22%3E%3Crect%20x%3D%223%22%20y%3D%226%22%20width%3D%228%22%20height%3D%2212%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%228%22%20width%3D%2210%22%20height%3D%228%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%229%22%20width%3D%2211%22%20height%3D%225%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%225%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%2219%22%20y%3D%2213%22%20width%3D%223%22%20height%3D%226%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2218%22%20width%3D%224%22%20height%3D%224%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2218%22%20width%3D%222%22%20height%3D%223%22%20fill%3D%22%23466844%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2219%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%2382b874%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%227%22%20width%3D%226%22%20height%3D%2210%22%20fill%3D%22%23c98e20%22%2F%3E%3Crect%20x%3D%223%22%20y%3D%229%22%20width%3D%228%22%20height%3D%226%22%20fill%3D%22%23e8b236%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%227%22%20width%3D%225%22%20height%3D%222%22%20fill%3D%22%23ffe88a%22%2F%3E%3Crect%20x%3D%223%22%20y%3D%229%22%20width%3D%222%22%20height%3D%224%22%20fill%3D%22%23fff4be%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%2215%22%20width%3D%226%22%20height%3D%222%22%20fill%3D%22%238c5b10%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%224%22%20height%3D%224%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2211%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%2345e0a8%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%228%22%20width%3D%222%22%20height%3D%227%22%20fill%3D%22%23120e07%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%229%22%20width%3D%222%22%20height%3D%225%22%20fill%3D%22%23f5c644%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%229%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23fff6c4%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2210%22%20width%3D%228%22%20height%3D%223%22%20fill%3D%22%23d99e26%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2210%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23fff0a6%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2212%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%238a590e%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2213%22%20width%3D%221%22%20height%3D%224%22%20fill%3D%22%23e8b236%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2213%22%20width%3D%221%22%20height%3D%222%22%20fill%3D%22%23ffe88a%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2213%22%20width%3D%221%22%20height%3D%225%22%20fill%3D%22%23f0bd3c%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2213%22%20width%3D%221%22%20height%3D%222%22%20fill%3D%22%23fff4be%22%2F%3E%3Crect%20x%3D%2218%22%20y%3D%2213%22%20width%3D%221%22%20height%3D%222%22%20fill%3D%22%238a590e%22%2F%3E%3C%2Fsvg%3E";
    var ICON_CHEST="/assets/img/chests/chest_dday_anim.webp?v=353";
    var ICON_2X="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2028%22%20shape-rendering%3D%22crispEdges%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2222%22%20height%3D%2222%22%20fill%3D%22%230a121c%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2220%22%20height%3D%2220%22%20fill%3D%22%232c7ab8%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2220%22%20height%3D%222%22%20fill%3D%22%2382dcff%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%2222%22%20width%3D%2220%22%20height%3D%222%22%20fill%3D%22%23163f63%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%226%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22%23112438%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%226%22%20width%3D%2216%22%20height%3D%222%22%20fill%3D%22%231b3a59%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%227%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23fff6b8%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%228%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffd84d%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%229%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffae24%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2211%22%20width%3D%225%22%20height%3D%222%22%20fill%3D%22%23fff6be%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%2212%22%20width%3D%222%22%20height%3D%223%22%20fill%3D%22%23ffd84d%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%2214%22%20width%3D%224%22%20height%3D%222%22%20fill%3D%22%23ffd84d%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2215%22%20width%3D%222%22%20height%3D%223%22%20fill%3D%22%23f0b028%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2217%22%20width%3D%226%22%20height%3D%222%22%20fill%3D%22%23f0b028%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2211%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%23fff6be%22%2F%3E%3Crect%20x%3D%2219%22%20y%3D%2211%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%23fff6be%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2213%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffd84d%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%2214%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%23ffe678%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2216%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23f0b028%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2217%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%23ffd84d%22%2F%3E%3Crect%20x%3D%2219%22%20y%3D%2217%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%23ffd84d%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23fff6be%22%2F%3E%3Crect%20x%3D%2222%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23fff6be%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2222%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2382dcff%22%2F%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2382dcff%22%2F%3E%3C%2Fsvg%3E";
    var ICON_SK_INF=svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect x="4" y="4" width="64" height="64" rx="14" fill="#183024" stroke="#4bf2a4" stroke-width="2.5"/><path d="M22 36c0-10 6-16 14-16s14 6 14 16H22z" fill="#4f6d4c" stroke="#111e14" stroke-width="2"/><path d="M19 36h34l-3 5H22z" fill="#3b5338"/><rect x="28" y="42" width="16" height="14" rx="4" fill="#6d8a62" stroke="#1a291a" stroke-width="2"/><path d="M36 24l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffd866"/></svg>');
    var ICON_SK_TANK=svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect x="4" y="4" width="64" height="64" rx="14" fill="#182e26" stroke="#ffd866" stroke-width="2.5"/><rect x="13" y="42" width="46" height="11" rx="5" fill="#2c332d" stroke="#111" stroke-width="2"/><rect x="18" y="32" width="34" height="11" rx="3" fill="#517552" stroke="#182418" stroke-width="2"/><rect x="25" y="23" width="18" height="10" rx="2.5" fill="#679468" stroke="#182418" stroke-width="2"/><path d="M43 27h17" stroke="#e6eef2" stroke-width="4" stroke-linecap="round"/><path d="M28 37h4M35 37h4" stroke="#fff" stroke-width="2.5"/></svg>');
    var ICON_SK_PLANE=svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect x="4" y="4" width="64" height="64" rx="14" fill="#142738" stroke="#62dcff" stroke-width="2.5"/><path d="M36 12l5 18 19 8v6l-19-3-2 13 7 4v4l-10-2-10 2v-4l7-4-2-13-19 3v-6l19-8z" fill="#5b7c6e" stroke="#0d181e" stroke-width="2"/><path d="M22 34v7M26 33v7M46 33v7M50 34v7" stroke="#ffffff" stroke-width="2.2"/></svg>');
    var ICON_SK_SHIP=svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect x="4" y="4" width="64" height="64" rx="14" fill="#10253a" stroke="#4bf2a4" stroke-width="2.5"/><path d="M10 46l8 9h36l8-9z" fill="#4f6d85" stroke="#0c1722" stroke-width="2"/><rect x="22" y="34" width="28" height="12" rx="2" fill="#6c8aa3" stroke="#0c1722" stroke-width="1.8"/><rect x="30" y="23" width="12" height="11" fill="#89a8c2" stroke="#0c1722" stroke-width="1.8"/><path d="M17 42l8-4M55 42l-8-4" stroke="#ffd866" stroke-width="2.5" stroke-linecap="round"/><path d="M12 57q12-4 24 0t24 0" stroke="#66d4ff" stroke-width="2" fill="none"/></svg>');

    var S4X={
      av_dday:{
        n:'آواتار فرمانده نرماندی (D-Day)',
        s:'آواتار پیکسلی انحصاری بتل پس نرماندی',
        img:window.__V308_M.m6,
        c:function(){
          if(!S.cos)S.cos={owned:{},eq:{}};if(!S.cos.owned)S.cos.owned={};
          S.cos.owned.a_dday=1;S.cos.eq.avatar='a_dday';S.player.avatar='a_dday';
        }
      },
      bg_dday:{
        n:'پس‌زمینه متحرک پروفایل نرماندی',
        s:'بنر متحرک ساحل نرماندی برای پروفایل',
        img:window.__V308_M.m0,
        c:function(){
          if(!S.cos)S.cos={owned:{},eq:{}};if(!S.cos.owned)S.cos.owned={};
          S.cos.owned.bg_dday=1;S.cos.eq.banner='bg_dday';
        }
      },
      fr_dday:{
        n:'قاب متحرک پروفایل نرماندی (D-Day)',
        s:'قاب فولادی-برنجی متحرک انحصاری فصل نرماندی',
        img:window.__V308_M.m6,
        isFrame:'f_dday',
        c:function(){
          if(!S.cos)S.cos={owned:{},eq:{}};if(!S.cos.owned)S.cos.owned={};
          S.cos.owned.f_dday=1;S.cos.eq.frame='f_dday';
        }
      },
      vkey:{
        n:'کلید نبرد نرماندی',
        s:'بازگشایی فوری صندوقچه',
        img:ICON_KEY,
        c:function(){
          S.player.vkeys=(Number(S.player.vkeys)||0)+1;
          S.vkeys=(Number(S.vkeys)||0)+1;
        }
      },
      chest_dday:{
        n:'صندوق ویژه نرماندی (D-Day)',
        s:'۳ کارت فرمانده با اولویت کارت‌های جدید نرماندی',
        img:ICON_CHEST,
        c:function(){
          if(!S.coll)S.coll={};
          if(!S.player)S.player={};
          var allG=(typeof GENERALS!=='undefined'&&Array.isArray(GENERALS)&&GENERALS.length)?GENERALS:(typeof G!=='undefined'?Object.values(G):[]);
          if(allG.length){
            var poolN=allG.filter(function(x){return x&&x.theme==='normandy';});
            var poolR=allG.filter(function(x){return x&&(x.rarity==='epic'||x.rarity==='legendary');});
            var used={};
            function pickSmart(arr){
              var unowned=arr.filter(function(x){return x&&x.id&&!used[x.id]&&!S.coll[x.id];});
              var avail=unowned.length?unowned:arr.filter(function(x){return x&&x.id&&!used[x.id];});
              if(!avail.length){
                var allUn=allG.filter(function(x){return x&&x.id&&!used[x.id]&&!S.coll[x.id];});
                avail=allUn.length?allUn:allG.filter(function(x){return x&&x.id&&!used[x.id];});
              }
              if(!avail.length)avail=allG;
              var g=avail[Math.floor(Math.random()*avail.length)];
              if(g&&g.id)used[g.id]=1;
              return g;
            }
            var picks=[pickSmart(poolN.length?poolN:allG),pickSmart(poolR.length?poolR:allG),pickSmart(allG)].filter(Boolean);
            var resCards=picks.map(function(g){
              var dup=!!S.coll[g.id];
              var d=null;
              if(typeof hgDup==='function'){try{d=hgDup(g.id);}catch(_){}}
              if(!d){
                if(!dup){S.coll[g.id]={lv:0,sh:0};d={fresh:1,bars:0,xp:0,sh:0};}
                else{S.coll[g.id].sh=(Number(S.coll[g.id].sh)||0)+1;d={sh:S.coll[g.id].sh,xp:150,bars:0};}
              }
              return {id:g.id,lv:(S.coll[g.id]&&S.coll[g.id].lv)||0,dup:dup,sh:d.sh||0,xp:d.xp||0,dupBars:0};
            });
            try{save();}catch(_){}
            try{if(typeof renderTop==='function')renderTop();}catch(_){}
            var _of=(typeof openingFlow==='function')?openingFlow:window.openingFlow;
            if(typeof _of==='function'){
              setTimeout(function(){
                try{_of({type:'gold',chestArt:'gold',chestSvg:ICON_CHEST,chestName:'صندوق ویژه نرماندی (D-Day)',chestColor:'#e0b454',cards:resCards,bars:0},true);}catch(err){console.error('chest_dday opener err',err);}
              },100);
            }
          }else{
            S.player.xp=(Number(S.player.xp)||0)+400;
            S.player.vkeys=(Number(S.player.vkeys)||0)+1;
            try{save();}catch(_){}
          }
        }
      },
      boost2x:{
        n:'بوستر ۲× امتیاز و منابع',
        s:'دو برابر شدن امتیاز و منابع · ۲۴ ساعت',
        img:ICON_2X,
        c:function(){
          S.boosts=S.boosts||{};
          S.boosts.xp2Until=Math.max(Date.now(),S.boosts.xp2Until||0)+86400000;
          S.player.xp=(Number(S.player.xp)||0)+400;
        }
      },
      sk_inf_dday:{
        n:'اسکین پیاده‌نظام ساحل اوماها',
        s:'اسکین انحصاری نرماندی (D-Day)',
        img:ICON_SK_INF,
        c:function(){
          S.cos=S.cos||{owned:{},eq:{}};S.cos.owned=S.cos.owned||{};
          S.cos.owned.sk_inf_dday=1;
          try{gameAct&&gameAct('skinsSync',S.cos.owned);}catch(_){}
        }
      },
      sk_tank_dday:{
        n:'اسکین تانک نرماندی (D-Day)',
        s:'اسکین استتار ساحلی نرماندی',
        img:ICON_SK_TANK,
        c:function(){
          S.cos=S.cos||{owned:{},eq:{}};S.cos.owned=S.cos.owned||{};
          S.cos.owned.sk_tank_dday=1;
          try{gameAct&&gameAct('skinsSync',S.cos.owned);}catch(_){}
        }
      },
      sk_plane_dday:{
        n:'اسکین جنگنده نوارهای تهاجم D-Day',
        s:'اسکین هوایی عملیات اورلرد',
        img:ICON_SK_PLANE,
        c:function(){
          S.cos=S.cos||{owned:{},eq:{}};S.cos.owned=S.cos.owned||{};
          S.cos.owned.sk_plane_dday=1;
          try{gameAct&&gameAct('skinsSync',S.cos.owned);}catch(_){}
        }
      },
      sk_ship_dday:{
        n:'اسکین ناو عملیات نپتون نرماندی',
        s:'اسکین دریایی ناوگان نرماندی',
        img:ICON_SK_SHIP,
        c:function(){
          S.cos=S.cos||{owned:{},eq:{}};S.cos.owned=S.cos.owned||{};
          S.cos.owned.sk_ship_dday=1;
          try{gameAct&&gameAct('skinsSync',S.cos.owned);}catch(_){}
        }
      }
    };
    window.__S4_ITEMS=S4X;

    // Monthly Battle Pass (1..30) with automatic calendar-month reset
    (function setupMonthlyBP(){
      var d=new Date(), y=d.getFullYear(), m=d.getMonth();
      var mk=y+'-'+String(m+1).padStart(2,'0');
      var monthEnd=new Date(y, m+1, 1, 0, 0, 0, 0).getTime();
      window.__bpMonthKey=mk;
      window.__bpMonthEnd=monthEnd;
      if(typeof S==='object'&&S.bp){
        if(S.bp.monthKey && S.bp.monthKey!==mk){
          S.bp={level:1,xp:0,premium:false,tier:0,claimed:{},over:0,monthKey:mk,end:monthEnd};
          try{save();}catch(_){}
        }else{
          S.bp.monthKey=mk;
          S.bp.end=monthEnd;
          if(S.bp.level>30)S.bp.level=30;
          if(S.bp.level<1)S.bp.level=1;
        }
      }
    })();

    if(typeof BP_FREE==='object'&&typeof BP_PREM==='object'){
      Object.keys(BP_FREE).forEach(function(k){delete BP_FREE[k];});
      Object.keys(BP_PREM).forEach(function(k){delete BP_PREM[k];});

      Object.assign(BP_FREE,{
        1:['bars',15], 2:['pack','bronze'], 3:['s4','vkey'], 4:['xp',400], 5:['s4','av_dday'],
        6:['pack','silver'], 7:['s4','vkey'], 8:['card','graziani'], 9:['bars',25], 10:['s4','chest_dday'],
        11:['xp',600], 12:['pack','silver'], 13:['bars',30], 14:['s4','vkey'], 15:['s4','sk_inf_dday'],
        16:['xp',750], 17:['pack','gold'], 18:['card','ramsey_normandy'], 19:['bars',35], 20:['s4','chest_dday'],
        21:['pack','gold'], 22:['xp',900], 23:['bars',40], 24:['s4','vkey'], 25:['s4','sk_tank_dday'],
        26:['bars',45], 27:['pack','gold'], 28:['bars',50], 29:['s4','chest_dday'], 30:['card','montgomery_normandy']
      });

      Object.assign(BP_PREM,{
        1:['pack','gold'], 2:['bars',30], 3:['s4','vkey'], 4:['s4','vkey'], 5:['s4','chest_dday'],
        6:['bars',40], 7:['s4','sk_inf_dday'], 8:['pack','gold'], 9:['bars',45], 10:['card','bradley_normandy'],
        11:['s4','vkey'], 12:['s4','bg_dday'], 13:['pack','gold'], 14:['pack','gold'], 15:['s4','sk_tank_dday'],
        16:['bars',55], 17:['s4','chest_dday'], 18:['pack','legendary'], 19:['s4','vkey'], 20:['s4','sk_plane_dday'],
        21:['bars',60], 22:['s4','fr_dday'], 23:['pack','legendary'], 24:['s4','chest_dday'], 25:['card','rommel_normandy'],
        26:['bars',75], 27:['s4','sk_ship_dday'], 28:['pack','legendary'], 29:['s4','chest_dday'], 30:['card','eisenhower_normandy']
      });
    }

    if(typeof bpIcon==='function'){
      var _ic4=bpIcon;
      bpIcon=function(it){
        if(it&&it.kind==='s4'&&S4X[it.a]){
          if(it.a==='fr_dday') return '<div class="pf-av-wrap pff-dday bp-mini-fr"><img alt="" src="'+S4X[it.a].img+'"></div>';
          if(it.a==='bg_dday') return '<div class="bp-mini-bg pfb-dday" style="background-image:url(\''+S4X[it.a].img+'\')"><span>D-DAY</span></div>';
          if(it.a==='av_dday') return '<div class="bp-mini-av"><img alt="" src="'+S4X[it.a].img+'"></div>';
          return '<img class="bx bp-px-ic'+(it.a==='vkey'?' bp-key-ic':(it.a==='chest_dday'?' bp-crate-ic':''))+'" style="width:'+(it.a==='chest_dday'?'46px;height:39px':'46px;height:46px')+';object-fit:contain;image-rendering:pixelated" alt="" src="'+S4X[it.a].img+'">';
        }
        return _ic4(it);
      };
    }
    if(typeof bpText==='function'){
      var _tx4=bpText;
      bpText=function(it){
        if(it&&it.kind==='s4'&&S4X[it.a])return [S4X[it.a].n,S4X[it.a].s];
        if(it&&it.kind==='card'&&typeof G==='object'&&G[it.a]&&G[it.a].theme==='normandy'){
          return [G[it.a].name+' · نرماندی','فرمانده انحصاری فصل ۴ (اورال '+fa(G[it.a].ovr)+')'];
        }
        return _tx4(it);
      };
    }
    if(typeof bpClaim==='function'){
      var _cl4=bpClaim;
      bpClaim=function(it){
        if(it&&it.kind==='s4'&&S4X[it.a]){
          S4X[it.a].c();
          S.bp.claimed[it.key]=1;
          try{save();sfx('coin');}catch(_){}
          try{toast(S4X[it.a].n+' دریافت شد!');}catch(_){}
          try{renderTop();renderSlots&&renderSlots();renderBpPanel&&renderBpPanel();}catch(_){}
          return true;
        }
        return _cl4(it);
      };
    }
    if(typeof renderBpPanel==='function')try{renderBpPanel();}catch(_){}
  }catch(err){console.error('v181-season4-bp err',err);}
})();
