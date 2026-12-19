(function(){
if(window.name==='pfonly')return;
 
var A=null,M=null,AG=null,NB=null;
function ac(){try{if(!A){A=new (window.AudioContext||window.webkitAudioContext)();var comp=A.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;M=A.createGain();M.gain.value=.9*(__hubSfx&&soundOn?__hubVol:0);window.__syncHubGain=function(){if(M&&A)M.gain.setTargetAtTime(.9*(__hubSfx&&soundOn?__hubVol:0),A.currentTime,.02)};M.connect(comp);comp.connect(A.destination);AG=A.createGain();AG.gain.value=0;AG.connect(M);var len=A.sampleRate*2;NB=A.createBuffer(1,len,A.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<len;i++)d[i]=Math.random()*2-1}if(A.state==='suspended')A.resume();return A}catch(e){return null}}
function env(g,t,a,peak,dur,rel){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+Math.max(a,dur-rel));g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function noise(o){var a=ac();if(!a)return;var t=a.currentTime+(o.at||0),s=a.createBufferSource();s.buffer=NB;s.loop=true;var f=a.createBiquadFilter();f.type=o.type||'lowpass';f.frequency.setValueAtTime(o.f||1000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+(o.fd||o.dur));f.Q.value=o.q||.7;var g=a.createGain();env(g,t,o.a||.005,o.v||.3,o.dur,o.r||o.dur*.8);s.connect(f).connect(g);var out=g;if(o.pan!=null&&a.createStereoPanner){var p=a.createStereoPanner();p.pan.setValueAtTime(o.pan,t);if(o.pan2!=null)p.pan.linearRampToValueAtTime(o.pan2,t+o.dur);g.connect(p);out=p}out.connect(o.dest||M);s.start(t,Math.random()*1.5);s.stop(t+o.dur+.05);return {g:g,f:f}}
function tone(o){var a=ac();if(!a)return;var t=a.currentTime+(o.at||0),os=a.createOscillator();os.type=o.type||'sine';os.frequency.setValueAtTime(o.f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t+(o.fd||o.dur));if(o.det)os.detune.value=o.det;var g=a.createGain();env(g,t,o.a||.005,o.v||.2,o.dur,o.r||o.dur*.85);var n=os;if(o.lp){var f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lp2)f.frequency.linearRampToValueAtTime(o.lp2,t+o.dur*.4);os.connect(f);n=f}n.connect(g);var out=g;if(o.pan!=null&&a.createStereoPanner){var p=a.createStereoPanner();p.pan.setValueAtTime(o.pan,t);if(o.pan2!=null)p.pan.linearRampToValueAtTime(o.pan2,t+o.dur);g.connect(p);out=p}out.connect(o.dest||M);os.start(t);os.stop(t+o.dur+.05);return {g:g,o:os}}
function brass(freqs,at,dur,v){freqs.forEach(function(f,i){tone({f:f,type:'sawtooth',at:at,dur:dur,v:v,a:.06,lp:500,lp2:2600,r:dur*.5,det:(i%2?6:-6)});tone({f:f,type:'sawtooth',at:at,dur:dur,v:v*.6,a:.07,lp:400,lp2:2000,r:dur*.5,det:(i%2?-9:9)})})}
var SND={
 tick:function(){noise({type:'highpass',f:3500,dur:.03,v:.18})},
 click:function(){noise({type:'bandpass',f:2400,q:2,dur:.04,v:.25});tone({f:900,dur:.05,v:.05,type:'square'})},
 shake:function(){noise({f:120,dur:1,v:.55,a:.2});tone({f:48,f2:70,dur:1,v:.35,a:.3});for(var i=0;i<7;i++)noise({type:'bandpass',f:1800+Math.random()*1500,q:4,dur:.06,v:.12,at:i*.12+Math.random()*.05})},
 burst:function(){noise({f:5000,f2:180,fd:1.1,dur:1.6,v:.9,a:.002,r:1.4});tone({f:110,f2:28,dur:.7,v:.8,a:.002});noise({type:'highpass',f:2500,dur:.5,v:.25,a:.002});for(var i=0;i<14;i++)noise({type:'bandpass',f:2500+Math.random()*4000,q:6,dur:.03,v:.18,at:.1+Math.random()*1})},
 reveal:function(){noise({type:'bandpass',f:400,f2:3500,q:1.2,dur:.45,v:.35,a:.15,r:.2})},
 rating:function(){[1880,2810,4120].forEach(function(f,i){tone({f:f,dur:.6,v:.09/(i+1),a:.001})});noise({type:'highpass',f:5000,dur:.04,v:.15})},
 legend:function(){[1320,1760,2640].forEach(function(f,i){tone({f:f,at:i*.06,dur:.9,v:.06,a:.002})});noise({type:'bandpass',f:6000,q:.8,dur:.8,v:.06,a:.2})},
 coin:function(){tone({f:1550,dur:.12,v:.12,type:'triangle'});tone({f:2070,at:.07,dur:.28,v:.12,type:'triangle'})},
 cup:function(){tone({f:940,dur:.08,v:.1,type:'triangle'})},
 league:function(){brass([196,247,294],0,.9,.06);brass([262,330,392],.35,1.4,.07)},
 warn:function(){tone({f:180,dur:.3,v:.12,type:'square',lp:900})},
 stingRare:function(){[784,1175,1568].forEach(function(f,i){tone({f:f,at:i*.08,dur:1.2,v:.09,type:'triangle'})})},
 stingEpic:function(){brass([233,277,349],0,1.3,.06);[1397,1865].forEach(function(f,i){tone({f:f,at:.15+i*.1,dur:1,v:.05})});noise({f:200,dur:.8,v:.3,a:.002})},
 fanfare:function(){tone({f:65,f2:40,dur:1.2,v:.7,a:.002});noise({f:300,f2:80,dur:1.4,v:.5,a:.002});
  brass([196],0,.22,.08);brass([262],.2,.22,.08);brass([330],.4,.22,.08);brass([392,494,587],.6,.5,.07);brass([523,659,784],1,2.2,.075);
  [2093,2637,3136,4186].forEach(function(f,i){tone({f:f,at:1+i*.07,dur:1.6,v:.035})});noise({type:'bandpass',f:7000,q:.6,dur:2,v:.08,a:.5,at:1})},
 whoosh:function(){noise({type:'bandpass',f:300,f2:2500,q:1.5,dur:.5,v:.4,a:.2,r:.25,pan:-.6,pan2:.6})},
 thump:function(){tone({f:95,f2:38,dur:.22,v:.75,a:.002,type:'sine'});noise({f:180,f2:60,dur:.18,v:.35,a:.002});tone({f:70,f2:34,dur:.2,v:.5,a:.002,at:.13})},
 flip:function(){noise({type:'bandpass',f:500,f2:5000,q:1.2,dur:.28,v:.45,a:.02,r:.12,pan:-.4,pan2:.4});tone({f:1400,f2:300,dur:.2,v:.08,type:'triangle'})}
};
window.sfx=function(name){if(!soundOn||!__hubSfx||__hubVol<=0.001)return;try{if(window.__syncHubGain)window.__syncHubGain();(SND[name]||SND.tick)()}catch(e){}};
var sfx2=function(n){window.sfx(n)};
 
function hubHidden(){try{if(document.hidden)return true;var fe=window.frameElement;if(fe){if(fe.offsetParent===null&&getComputedStyle(fe).position!=='fixed')return true;var cs=getComputedStyle(fe);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return true}}catch(e){}return false}
function kick(){
  __readParentAudioCfg();
  if(!soundOn||__hubVol<=0.001)return;
  ac();
  try{
    if(window.parent&&window.parent!==window&&window.parent.SFX){
      window.parent.SFX.unlock();
      if(!hubHidden())window.parent.SFX.mood('lobby');
    }
  }catch(e){}
}
document.addEventListener('pointerdown',kick,{passive:true});
document.addEventListener('keydown',kick);
setTimeout(kick,500);
 
document.addEventListener('click',function(e){var c=e.target.closest('.gcard,.mmv,.vw');if(!c||e.target.closest('#opener'))return;sfx2('whoosh');var r=c.className.match(/r-(legendary|epic|rare)/);var k=c.classList.contains('mmv')?'legendary':(r&&r[1]);setTimeout(function(){if(k==='legendary')sfx2('fanfare');else if(k==='epic')sfx2('stingEpic');else if(k==='rare')sfx2('stingRare');else sfx2('rating')},260)},true);
 
var PC={bronze:'#e09a55',silver:'#d7e8ff',gold:'#ffd34a',legendary:'#c27bff'};
var RC={common:'#9eb8d4',rare:'#4aa3ff',epic:'#bc6cff',legendary:'#ffd24a'};
var RN={rare:'نادر',epic:'حماسی',legendary:'افسانه‌ای'};
var P=[],cv=null,cx=null,raf=0;
function fxCanvas(op){cv=document.createElement('canvas');cv.className='op-fx';op.appendChild(cv);size();cx=cv.getContext('2d')}
function size(){if(!cv)return;cv.width=innerWidth;cv.height=innerHeight}
addEventListener('resize',size);
function burst(x,y,col,n,sp,kind){for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,v=(Math.random()*.8+.2)*sp;P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(kind==='up'?sp*.4:0),l:1,d:.008+Math.random()*.012,s:1.5+Math.random()*3.5,c:Math.random()<.25?'#ffffff':col,g:kind==='float'?-.02:.12,tr:kind!=='float'})}loop()}
function embers(col,n){for(var i=0;i<n;i++)P.push({x:Math.random()*innerWidth,y:innerHeight+10,vx:(Math.random()-.5)*.6,vy:-(1+Math.random()*2.2),l:1,d:.004+Math.random()*.004,s:1+Math.random()*2.5,c:col,g:-.004,tr:false});loop()}
function loop(){if(raf||!cx)return;raf=requestAnimationFrame(function step(){cx.clearRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='lighter';for(var i=P.length-1;i>=0;i--){var p=P[i];p.vx*=.985;p.vy=p.vy*.985+p.g;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=Math.max(0,p.l);cx.fillStyle=p.c;if(p.tr){cx.strokeStyle=p.c;cx.lineWidth=p.s*.7;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*3,p.y-p.vy*3);cx.stroke()}else{cx.beginPath();cx.arc(p.x,p.y,p.s,0,6.283);cx.fill()}}cx.globalAlpha=1;if(P.length&&cv.isConnected)raf=requestAnimationFrame(step);else{raf=0;P.length=0;cx.clearRect(0,0,cv.width,cv.height)}})}
function add(op,html){op.insertAdjacentHTML('beforeend',html);var el=op.lastElementChild;setTimeout(function(){el.remove()},2600);return el}
function shake(op,big){op.classList.remove('op-shk','op-shk2');void op.offsetWidth;op.classList.add(big?'op-shk2':'op-shk')}
function setup(op){if(op.dataset.fx)return;op.dataset.fx=1;P.length=0;op.insertAdjacentHTML('afterbegin','<div class="op-vig"></div>');fxCanvas(op);
 var tm=(op.className.match(/op-t-(free|bronze|silver|gold|legendary)/)||[])[1]||'bronze',pc=op.dataset.pc||PC[tm]||'#e09a55';op.style.setProperty('--pc',pc);
 embers(pc,24);var emb=setInterval(function(){if(!op.isConnected)return clearInterval(emb);if(op.querySelector('.bigpack'))embers(pc,4)},650);
 var charged=false,lastCard=null;
 new MutationObserver(function(){if(!op.isConnected)return;var b=op.querySelector('.bigpack');
  if(b&&(b.classList.contains('breaching')||b.classList.contains('shake'))&&!charged){
   charged=true;var r=b.getBoundingClientRect(),cxp=r.left+r.width/2,cyp=r.top+r.height/2,bg=getComputedStyle(b).backgroundImage;
   shake(op);
   var pull=setInterval(function(){if(!op.isConnected)return clearInterval(pull);for(var i=0;i<7;i++){var a=Math.random()*6.283,d=160+Math.random()*180;P.push({x:cxp+Math.cos(a)*d,y:cyp+Math.sin(a)*d,vx:-Math.cos(a)*d/22,vy:-Math.sin(a)*d/22,l:1,d:.042,s:1.6+Math.random()*2.2,c:pc,g:0,tr:true})}loop()},48);
   setTimeout(function(){clearInterval(pull);if(!op.isConnected)return;add(op,'<div class="op-flash" style="--fc:'+pc+'"></div>');shake(op,true);
    if(r.width>10&&bg&&bg!=='none')['t','b'].forEach(function(k){var hf=add(op,'<div class="op-half '+k+'" style="left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background-image:'+bg.replace(/"/g,"'")+'"></div>');setTimeout(function(){hf.remove()},620)});
    burst(cxp,cyp,pc,190,18);burst(cxp,cyp,'#fff6d0',70,10,'float');add(op,'<div class="op-ring" style="--bc:'+pc+'"></div>')},540);
  }
  var c=op.querySelector('.stage .op-cardwrap .gcard');
  if(c&&c!==lastCard){lastCard=c;var tKey=(c.className.match(/t-(autumn|storm|winter|halloween|yalda|valentine|nowruz|christmas|chaharshanbe|sahara|doomsday)/)||[])[1]||'';var TM=(window.__THEME_META&&tKey&&window.__THEME_META[tKey])||null;var rar=(c.className.match(/r-(legendary|epic|rare|common)/)||[])[1]||'common',col=TM?TM.color:RC[rar];
   var W=c.parentElement||c;W.classList.add('op-w','op-in');op.style.setProperty('--bc',col);op.style.setProperty('--fc',col);
   var rr=c.getBoundingClientRect(),x=rr.width?rr.left+rr.width/2:innerWidth/2,y=rr.height?rr.top+rr.height/2:innerHeight/2;
   var legTitle=TM?TM.walkTitle:'افسانه‌ای!';
   var legSub=TM?TM.walkSub:'ژنرال افسانه‌ای به ستادت پیوست';
   var burst2={autumn:'#ffd269',storm:'#d6f5ff',winter:'#e8fbff',halloween:'#d475ff',yalda:'#ffe8a3',valentine:'#ffc2d6',nowruz:'#aefcf0',christmas:'#fff2b8',chaharshanbe:'#ffd875',sahara:'#fff0b8',doomsday:'#7affb4'}[tKey]||'#fff';
   if(rar==='legendary'||!!TM){
    add(op,'<div class="op-bolt"></div>');
    setTimeout(function(){if(!op.isConnected)return;add(op,'<div class="op-flash" style="--fc:'+col+'"></div>');add(op,'<div class="op-beam" style="--bc:'+col+'"></div>');add(op,'<div class="op-ring" style="--bc:'+col+'"></div>');shake(op,true);burst(x,y,col,240,21);burst(x,y,burst2,90,12);embers(col,65);W.classList.add('op-leg');add(op,'<div class="op-banner">'+legTitle+'<small>'+legSub+'</small></div>');sfx2('fanfare')},160);
   }else if(rar==='epic'){
    add(op,'<div class="op-beam" style="--bc:'+col+'"></div>');add(op,'<div class="op-flash" style="--fc:'+col+'"></div>');add(op,'<div class="op-ring" style="--bc:'+col+'"></div>');shake(op);burst(x,y,col,150,15);embers(col,34);W.classList.add('op-epic');add(op,'<div class="op-banner" style="font-size:clamp(28px,5.5vw,56px)">حماسی!</div>');sfx2('stingEpic');
   }else if(rar==='rare'){
    add(op,'<div class="op-beam" style="--bc:'+col+'"></div>');add(op,'<div class="op-ring" style="--bc:'+col+'"></div>');burst(x,y,col,95,11);W.classList.add('op-rare');sfx2('stingRare');
   }else{burst(x,y,col,45,8);sfx2('whoosh')}
  }
  if(!op.querySelector('.stage .op-cardwrap')&&op.querySelector('#opDone')&&!op.dataset.sum){op.dataset.sum=1;burst(innerWidth/2,innerHeight*.28,pc,95,11,'up');embers(pc,30)}
 }).observe(op,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}
new MutationObserver(function(){var op=document.getElementById('opener');if(op&&!op.dataset.fx)setup(op)}).observe(document.body,{childList:true});
})();