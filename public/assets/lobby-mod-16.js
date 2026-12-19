(function(){
  /* v353: RollerCoin-style animated pixel-art chests (16-frame looping lossless WebP) */
  var CHESTS={
    "free":"/assets/img/chests/chest_free_anim.webp?v=353",
    "bronze":"/assets/img/chests/chest_bronze_anim.webp?v=353",
    "silver":"/assets/img/chests/chest_silver_anim.webp?v=353",
    "gold":"/assets/img/chests/chest_gold_anim.webp?v=353",
    "legendary":"/assets/img/chests/chest_legendary_anim.webp?v=353"
  };
  window.__PX_CRATES=CHESTS;
  (function(){
    if(document.getElementById("pxCratesDynCss"))return;
    var st=document.createElement("style");
    st.id="pxCratesDynCss";
    st.textContent=["free","bronze","silver","gold","legendary"].map(function(k){
      return ".pack."+k+",.bigpack.pack."+k+"{background-image:url(\""+CHESTS[k]+"\")!important;background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important;image-rendering:pixelated!important}";
    }).join("")+".evc-chest-img,.evs-btn-crate,.evs-fc-crate img,.bp-crate-ic,.dk-img{image-rendering:pixelated!important}";
    document.head.appendChild(st);
  })();
  if(typeof openingFlow==="function")window.openingFlow=openingFlow;
})();
