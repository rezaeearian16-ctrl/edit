
(function(){
  var __IS_PF=(window.name==="pfonly");
  var LG_IMGS=["/assets/img/17269d8816deac.webp?v=355","/assets/img/38b521a0f37523.webp?v=355","/assets/img/4832ddbe3d4ea7.webp?v=355","/assets/img/1812102c733b42.webp?v=355","/assets/img/7cd44f85d26846.webp?v=355","/assets/img/6e2b02ebb9241e.webp?v=355","/assets/img/e3f71b36f012f5.webp?v=355","/assets/img/80aaca4acf1fdb.webp?v=355","/assets/img/8dd97cb29bab9a.webp?v=355"];
  var RK_IMGS=["/assets/img/3615d8bddfdf39.webp?v=355", "/assets/img/68f71612e8d1f2.webp?v=355", "/assets/img/6d4fbc1dd091ae.webp?v=355", "/assets/img/22e8e1f9550bab.webp?v=355", "/assets/img/ed3fea094a21c7.webp?v=355", "/assets/img/25c1b61905b504.webp?v=355", "/assets/img/38c7a0d532c22f.webp?v=355", "/assets/img/f7a76914c8eba0.webp?v=355", "/assets/img/aeca64687843a6.webp?v=355", "/assets/img/71575512c74e5b.webp?v=355", "/assets/img/ce8d3e7213810e.webp?v=355", "/assets/img/78463a0b4aa945.webp?v=355", "/assets/img/25834fbc657f44.webp?v=355", "/assets/img/824d6fb153cffa.webp?v=355", "/assets/img/e703d58dc162e3.webp?v=355", "/assets/img/fe4b335aafe5e7.webp?v=355", "/assets/img/3ab6ffb0031599.webp?v=355", "/assets/img/33c43e8d0dd8b3.webp?v=355", "/assets/img/2166433e245af9.webp?v=355", "/assets/img/d6a7238ab1e5f0.webp?v=355", "/assets/img/712343fa1764d3.webp?v=355", "/assets/img/ec59a4359261d1.webp?v=355", "/assets/img/54ef0b68330e40.webp?v=355", "/assets/img/489af8e5c3636a.webp?v=355", "/assets/img/184afbd17c2744.webp?v=355", "/assets/img/fbfa1fe6464583.webp?v=355", "/assets/img/1045933edaf6f0.webp?v=355", "/assets/img/682cfd57fb41e6.webp?v=355"];
  var RANKS=[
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
  window.__PX_LEAGUES=LG_IMGS;
  window.__PX_RANKS=RK_IMGS;
  function faN(v){var F="۰۱۲۳۴۵۶۷۸۹";return String(v).replace(/\d/g,function(d){return F[d];});}
  function rankIdxOf(lv){
    var idx=0;
    for(var i=0;i<RANKS.length;i++){if((lv||1)>=RANKS[i].lv)idx=i;}
    return idx;
  }

   
  try{
    if(typeof LEAGUES!=="undefined"&&Array.isArray(LEAGUES)){
      var extra=[
        {n:"سرباز",min:0,theme:"اردوگاه آموزشی",rw:"۱۵ شمش"},
        {n:"گروهبان",min:400,theme:"لهستان ۱۹۳۹",rw:"۲۵ شمش"},
        {n:"ستوان",min:1000,theme:"جبهه فرانسه",rw:"۴۰ شمش"},
        {n:"سرهنگ",min:2000,theme:"صحرای آفریقا",rw:"۶۰ شمش"},
        {n:"سرتیپ",min:3200,theme:"نبرد استالینگراد",rw:"۸۵ شمش"},
        {n:"ژنرال",min:4500,theme:"جبهه شرق",rw:"۱۱۰ شمش"},
        {n:"سپهبد",min:6000,theme:"نبرد نرماندی",rw:"۱۵۰ شمش"},
        {n:"مارشال",min:8000,theme:"اقیانوس آرام",rw:"۲۰۰ شمش"},
        {n:"فیلدمارشال افسانه‌ای",min:10000,theme:"ستاد فرماندهی کل",rw:"۳۰۰ شمش + پک افسانه‌ای"}
      ];
      LEAGUES.length=0;
      extra.forEach(function(e){LEAGUES.push(e);});
    }
    if(typeof leagueBadge==="function"){
      leagueBadge=function(i){
        var idx=Math.max(0,Math.min(LG_IMGS.length-1,Number(i)||0));
        return "<img class=\"px-lg-img\" style=\"width:100%;height:100%\" src=\""+LG_IMGS[idx]+"\" alt=\"لیگ\">";
      };
    }
    window.openLeague=function(){
      var p=(typeof S!=="undefined"&&S.player)?S.player:{cups:0};
      var li=(typeof leagueOf==="function")?leagueOf(p.cups||0):0;
      var L=LEAGUES[li]||LEAGUES[0], next=LEAGUES[li+1];
      var prog=next?Math.max(0,Math.min(100,((p.cups||0)-L.min)/(next.min-L.min)*100)):100;
      var rows=LEAGUES.map(function(x,idx){
        var cls=idx===li?" cur":(idx<li?" done":"");
        return "<div class=\"pxm-tier"+cls+"\"><img class=\"px-lg-img\" src=\""+LG_IMGS[idx]+"\" alt=\"\"><b>لیگ "+x.n+"</b><span>"+faN(x.min)+"+ کاپ · "+x.theme+"</span><em>"+(x.rw||"پاداش هفتگی")+"</em></div>";
      }).join("");
      overlay(`<div class="modal pxm-modal">${X}<div class="pxm-hdr"><img class="px-lg-img" src="`+LG_IMGS[li]+`" alt=""><div style="flex:1"><h3>🏆 لیگ `+L.n+`</h3><small>کاپ فعلی: `+faN(p.cups||0)+(next?` · تا لیگ `+next.n+`: `+faN(Math.max(0,next.min-(p.cups||0)))+` کاپ`:` · بالاترین لیگ بازی!`)+`</small><div class="pxm-prog"><i style="width:`+prog.toFixed(1)+`%"></i></div></div></div><div class="pxm-grid">`+rows+`</div></div>`);
    };
    if(typeof openLeague==="function")openLeague=window.openLeague;
  }catch(e){}

   
  function syncTopBadges(){
    try{
      if(typeof renderTop==="function")renderTop();
      var p=(typeof S!=="undefined"&&S.player)?S.player:{level:1};
      var ri=rankIdxOf(p.level||1);
      var pl=document.getElementById("plvl");
      if(pl&&!pl.dataset.rk137){pl.dataset.rk137="1";pl.innerHTML="<img src=\""+RK_IMGS[ri]+"\" title=\""+RANKS[ri].n+" (سطح "+faN(p.level||1)+")\" alt=\"\">";}
      var lp=document.getElementById("lvlPlate");
      if(lp&&!lp.dataset.w137){lp.dataset.w137="1";lp.onclick=function(e){e.stopPropagation();window.openLevels();};}
      var cc=document.getElementById("cupchip");
      if(cc&&!cc.dataset.w137){cc.dataset.w137="1";cc.onclick=function(e){e.stopPropagation();window.openLeague();};}
      var av=document.getElementById("avatar");
      if(av&&!av.dataset.w137){av.dataset.w137="1";av.style.cursor="pointer";av.onclick=function(e){e.stopPropagation();window.openProfile();};}
      var ib=document.getElementById("idCardBtn");
      if(ib){ib.onclick=function(){window.openProfile();};}
    }catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(syncTopBadges,120);});
  else setTimeout(syncTopBadges,120);
})();
