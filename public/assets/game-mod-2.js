
(function(){
'use strict';
var API=(window.SETAD_API||'').replace(/\/+$/,''),GID=window.SETAD_GOOGLE_ID||'',DEMO=!API;
var TK='setad-auth-token',UK='setad-auth-user',DK='setad-auth-demo-users',DS='setad-auth-demo-session';
var SYNC_KEYS=['setad-jang-profile','commandHub.v3','commandHub.v1','setad-jang-bpass','setad-jang-settings','setad-guest-name'];
var logoSrc='';try{var lg=document.querySelector('.ld-logo');if(lg)logoSrc=lg.src}catch(e){}
var el=document.getElementById('auth'),card=document.getElementById('auCard'),sw=document.getElementById('auSwitch');

/* === v311 Profanity Filter (Persian + Pinglish + English) === */
window.__checkCommanderName = function(raw){
  var clean = String(raw || '').trim().replace(/\s+/g, ' ');
  if(clean.length < 2) return { ok:false, error:'نام فرمانده باید حداقل ۲ حرف باشد.' };
  if(clean.length > 8) return { ok:false, error:'نام فرمانده حداکثر ۸ کاراکتر می‌تواند باشد.' };
  if(!/[\u0600-\u06FFa-zA-Z]/.test(clean)) return { ok:false, error:'نام باید حداقل شامل حروف فارسی یا انگلیسی باشد.' };
  if(/[^\u0600-\u06FFa-zA-Z0-9\u200C\s._-]/.test(clean)) return { ok:false, error:'لطفاً فقط از حروف فارسی، انگلیسی، عدد و خط تیره استفاده کنید.' };

  // Normalize Persian/Arabic variants, ZWNJ, diacritics, punctuation, leetspeak, & repeated chars
  var normFa = clean.normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u200C\u200D\u0640]/g, '')
    .replace(/[يئ]/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FFa-zA-Z0-9]/g, '').toLowerCase();
  var collapsedFa = normFa.replace(/(.)\1{2,}/g, '$1$1');
  var singleFa = normFa.replace(/(.)\1+/g, '$1');

  var normEn = clean.normalize('NFKC').toLowerCase()
    .replace(/[@4]/g, 'a').replace(/[3]/g, 'e').replace(/[1!|]/g, 'i').replace(/[0]/g, 'o').replace(/[$5]/g, 's').replace(/[7]/g, 't')
    .replace(/[^a-z]/g, '');
  var collapsedEn = normEn.replace(/(.)\1+/g, '$1');

  // Explicit Persian profanity/slur stems (carefully selected to avoid false positives on normal names)
  var BAD_FA = [
    'کیر','کص','کسکش','کصکش','کسخل','کصخل','کسننه','کصننه','کسلیس','کصلیس',
    'کون','کونی','کونکش','کونده','جنده','قحبه','فاحشه','حرومزاده','حرامزاده',
    'مادرجنده','مادرکسه','مادرقهبه','پدرسگ','پدرسوخته','بیناموس','بیپدر','بیشرف',
    'دیوث','دیوس','جاکش','لاشی','عوضی','گوه','عنتر','بیشعور','احمق','خفهشو',
    'ننتو','ننهجنده','خایه','خایهمال','تخمی','بگام','بگایی','گایدم','گاییدم','گائیدم',
    'سکس','سکسی','پورن','ممه','شاش','جق','جقی','لجن','آشغال','اشغال','حرومی',
    'مادرتو','خواهرتو','زنتو','کیرم','کیرت','کصم','کسم','گوز','گوزو'
  ];
  var BAD_EN = [
    'fuck','fuk','fck','shit','bitch','btch','asshole','bastard','whore','slut',
    'dick','cock','pussy','cunt','nigger','nigga','faggot','fag','retard','porn',
    'sex','nude','hitler','nazi','rape','suckmy','motherfucker','mfker','boobs',
    'koon','kooni','koni','koskesh','koskhol','kosnanat','kiram','kiri','jende',
    'jendeh','ghahbe','haroomzade','haramzade','madarjende','pedarsag','binamoos',
    'dayoos','dayous','jakesh','lashi','goh','khayemal','gayidam','begam','sagpedar'
  ];

  for(var i=0;i<BAD_FA.length;i++){
    var w = BAD_FA[i];
    if(normFa.indexOf(w) !== -1 || collapsedFa.indexOf(w) !== -1 || singleFa.indexOf(w) !== -1){
      return { ok:false, error:'این نام مجاز نیست؛ لطفاً نام محترمانه انتخاب کنید.' };
    }
  }
  for(var j=0;j<BAD_EN.length;j++){
    var e = BAD_EN[j];
    if(normEn.indexOf(e) !== -1 || collapsedEn.indexOf(e) !== -1){
      return { ok:false, error:'این نام مجاز نیست؛ لطفاً نام محترمانه انتخاب کنید.' };
    }
  }
  return { ok:true, name:clean };
};
function applyGuestNameEverywhere(name){
  try{ localStorage.setItem('setad-guest-name', name); }catch(_){}
  try{
    var cur = JSON.parse(localStorage.getItem('commandHub.v3') || '{}');
    cur.player = Object.assign({ name: name }, cur.player || {}, { name: name });
    localStorage.setItem('commandHub.v3', JSON.stringify(cur));
  }catch(_){}
  try{
    var prof = JSON.parse(localStorage.getItem('setad-jang-profile') || '{}');
    prof.name = name;
    localStorage.setItem('setad-jang-profile', JSON.stringify(prof));
  }catch(_){}
  try{
    document.querySelectorAll('iframe').forEach(function(fr){
      try{ fr.contentWindow && fr.contentWindow.postMessage({ setadGuestName: name }, '*'); }catch(_){}
    });
  }catch(_){}
}

var mode=DEMO?'signup':'login',busy=false,user=null,resetTok='',invV='';try{var im=location.search.match(/[?&]inv=([A-Za-z0-9]{4,8})/);if(im){invV=im[1].toUpperCase();ls('setad-inv',invV)}else invV=ls('setad-inv')||''}catch(e){}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var G_SVG='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

 
function call(method,path,body,auth){
 if(DEMO)return demo(method,path,body);
 var h={'Content-Type':'application/json'};var t=ls(TK);if(auth!==false&&t)h.Authorization='Bearer '+t;
 return fetch(API+path,{method:method,headers:h,body:body?JSON.stringify(body):undefined}).then(function(r){return r.json().catch(function(){return{}}).then(function(d){if(!r.ok){var e=new Error(d.error||('خطا '+r.status));e.data=d;e.status=r.status;e.field=d.field;throw e}return d})},function(){var e=new Error('اتصال به سرور برقرار نشد. اینترنت را بررسی کن.');e.status=0;throw e});
}
function sha(s){
 try{if(window.crypto&&crypto.subtle)return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}catch(e){}
 var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return Promise.resolve('x'+h.toString(16));
}
function err(status,msg,field){var e=new Error(msg);e.status=status;e.field=field;return e}
function key(n){return String(n).normalize('NFKC').replace(/[‌‍\s]+/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک').toLowerCase()}
function demo(method,path,b){
 var users;try{users=JSON.parse(ls(DK)||'[]')}catch(e){users=[]}
 var save=function(){ls(DK,JSON.stringify(users))},pub=function(u){return{id:u.id,name:u.name,email:u.email,google:false,hasPassword:true}};
 var me=function(){var id=+ls(DS);for(var i=0;i<users.length;i++)if(users[i].id===id)return users[i];return null};
 return new Promise(function(res){setTimeout(res,250)}).then(function(){
  if(path==='/api/auth/register'){
   var name=String(b.name||'').trim().replace(/\s+/g,' '),email=String(b.email||'').trim().toLowerCase();
   var _nc=window.__checkCommanderName?window.__checkCommanderName(name):{ok:true};if(!_nc.ok)throw err(400,_nc.error,'name');
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))throw err(400,'ایمیل درست نیست.','email');
   if(String(b.password||'').length<8)throw err(400,'رمز عبور حداقل ۸ کاراکتر باشد.','password');
   if(users.some(function(u){return key(u.name)===key(name)}))throw err(409,'این نام قبلاً گرفته شده.','name');
   if(users.some(function(u){return u.email===email}))throw err(409,'با این ایمیل قبلاً حساب ساخته شده؛ وارد شو.','email');
   return sha(email+'|'+b.password).then(function(h){var u={id:Date.now(),name:name,email:email,h:h};users.push(u);save();ls(DS,String(u.id));return{token:'demo',user:pub(u)}});
  }
  if(path==='/api/auth/login'){
   var l=String(b.login||'').trim(),u=null;for(var i=0;i<users.length;i++)if(users[i].email===l.toLowerCase()||key(users[i].name)===key(l))u=users[i];
   if(!u)throw err(401,'ایمیل/نام یا رمز عبور اشتباه است.');
   return sha(u.email+'|'+b.password).then(function(h){if(h!==u.h)throw err(401,'ایمیل/نام یا رمز عبور اشتباه است.');ls(DS,String(u.id));return{token:'demo',user:pub(u)}});
  }
  if(path==='/api/me'){var m=me();if(!m)throw err(401,'وارد نشده‌ای.');return{user:pub(m)}}
  if(path==='/api/auth/logout'){ls(DS,null);return{ok:true}}
  if(path==='/api/auth/forgot')return{ok:true,msg:'در حالت آزمایشی ایمیلی فرستاده نمی‌شود؛ بعد از راه‌اندازی سرور، لینک تغییر رمز به ایمیل می‌رود.'};
  if(path.indexOf('/api/save/')===0)return method==='GET'?{data:null}:{ok:true};
  if(path==='/api/auth/google')throw err(503,'ورود با گوگل بعد از راه‌اندازی سرور و ثبت Client ID گوگل فعال می‌شود.');
  throw err(404,'not found');
 });
}

 
function localBundle(){var o={};SYNC_KEYS.forEach(function(k){var v=ls(k);if(v!=null)o[k]=v});return o}
var lastPushed='';
function pull(){
 if(DEMO)return Promise.resolve();
 return call('GET','/api/save/local').then(function(d){
  if(d&&d.data&&typeof d.data==='object'){Object.keys(d.data).forEach(function(k){if(SYNC_KEYS.indexOf(k)>=0&&typeof d.data[k]==='string')ls(k,d.data[k])});lastPushed=JSON.stringify(localBundle())}
  else return push(true);
 }).catch(function(){});
}
function push(force){
 if(DEMO||!user)return Promise.resolve();
 var b=localBundle(),s=JSON.stringify(b);if(!force&&s===lastPushed)return Promise.resolve();
 return call('PUT','/api/save/local',{data:b}).then(function(){lastPushed=s}).catch(function(e){if(e&&e.status===409&&e.data&&e.data.restore){Object.keys(e.data.restore).forEach(function(k){if(SYNC_KEYS.indexOf(k)>=0)ls(k,e.data.restore[k])});lastPushed=JSON.stringify(localBundle());setTimeout(function(){location.reload()},400)}});
}
function applyName(){
 if(!user||!user.name)return;
 try{var p=JSON.parse(ls('setad-jang-profile')||'null')||{xp:0};p.name=user.name;ls('setad-jang-profile',JSON.stringify(p));
  if(typeof Lobby!=='undefined'&&Lobby.prof){Lobby.prof().name=user.name;if(Lobby.render)try{Lobby.render()}catch(e){}}}catch(e){}
}

 
function field(id,label,type,extra){return '<label for="'+id+'">'+label+'</label><div class="au-f"><input id="'+id+'" type="'+type+'" '+(extra||'')+'><div class="au-err" id="'+id+'Err"></div></div>'}
function socialHTML(){return '<div class="au-dots">'+'<i></i>'.repeat(8)+'</div><div class="au-sep">'+(mode==='login'?'یا ورود با':'یا ثبت‌نام با')+'</div><div class="au-social" id="auSocial"><button type="button" class="au-g" id="auGoogle">'+G_SVG+'<span>گوگل</span></button></div>'}
function render(){
 var tabs=(mode==='login'||mode==='signup'||mode==='forgot')?'<div class="au-tabs" role="tablist"><button type="button" role="tab" aria-selected="'+(mode==='login'||mode==='forgot')+'" class="'+(mode==='login'||mode==='forgot'?'on':'')+'" data-x="login">ورود</button><button type="button" role="tab" aria-selected="'+(mode==='signup')+'" class="'+(mode==='signup'?'on':'')+'" data-x="signup">ثبت‌نام</button></div>':'';
 var h=(logoSrc?'<img class="au-logo" alt="ستاد جنگ ۱۹۳۹" src="'+logoSrc+'">':'<div class="au-title">ستاد جنگ ۱۹۳۹</div>')+tabs;
 if(mode==='signup'){
  h+='<form id="auForm" novalidate>'+field('auName','نام فرمانده (حداکثر ۸ کاراکتر):','text','class="fa" maxlength="8" autocomplete="nickname" autocapitalize="off" placeholder="مثلاً: آریا"')+field('auPass','رمز عبور را انتخاب کن:','password','maxlength="128" autocomplete="new-password"')+field('auMail','ایمیل (جیمیل) خودت را وارد کن:','email','maxlength="120" autocomplete="email" inputmode="email"')+
   '<p class="au-terms">با ساختن حساب، <button type="button" class="au-link" data-x="terms">قوانین و حریم خصوصی</button> ستاد جنگ را می‌پذیری.</p><p class="au-msg" id="auMsg"></p><button class="au-play" id="auGo" type="submit"><span>شروع بازی</span></button></form>'+socialHTML();
 }else if(mode==='login'){
  h+='<form id="auForm" novalidate>'+field('auLogin','ایمیل یا نام فرمانده:','text','autocomplete="username" autocapitalize="off"')+field('auPass','رمز عبور:','password','maxlength="128" autocomplete="current-password"')+
   '<p class="au-terms"><button type="button" class="au-link" data-x="forgot">رمزت را فراموش کرده‌ای؟</button></p><p class="au-msg" id="auMsg"></p><button class="au-play" id="auGo" type="submit"><span>ورود به بازی</span></button></form>'+socialHTML();
 }else if(mode==='forgot'){
  h+='<form id="auForm" novalidate><p class="au-terms">ایمیل حسابت را بنویس تا لینک ساختن رمز تازه برایت فرستاده شود.</p>'+field('auMail','ایمیل:','email','autocomplete="email" inputmode="email"')+'<p class="au-msg" id="auMsg"></p><button class="au-play" id="auGo" type="submit"><span>فرستادن لینک</span></button></form><button type="button" class="au-link au-guest" data-x="login">برگشت به ورود</button>';
 }else if(mode==='reset'){
  h+='<form id="auForm" novalidate><p class="au-terms">رمز تازه‌ات را انتخاب کن.</p>'+field('auPass','رمز عبور تازه:','password','maxlength="128" autocomplete="new-password"')+'<p class="au-msg" id="auMsg"></p><button class="au-play" id="auGo" type="submit"><span>ذخیره و ورود</span></button></form>';
 }
 if(mode==='signup'||mode==='login')h+='<button type="button" class="au-link au-guest" data-x="guest">ورود مهمان (فقط با نام فرمانده)</button>';
 else if(mode==='guest'){
  var prevG = ''; try{ prevG = String(localStorage.getItem('setad-guest-name') || '').slice(0,8); }catch(_){}
  h+='<form id="auGuestForm" novalidate>'
   +'<p class="au-terms au-big">ورود مهمان · فقط نام فرمانده خود را وارد کنید (حداکثر ۸ کاراکتر)</p>'
   +field('auGuestName','نام فرمانده (حداکثر ۸ کاراکتر):','text','class="fa" maxlength="8" autocomplete="nickname" autocapitalize="off" placeholder="مثلاً: آریا" value="'+esc(prevG)+'"')
   +'<p class="au-msg" id="auMsg"></p>'
   +'<button class="au-play" id="auGo" type="submit"><span>شروع بازی</span></button>'
   +'</form>'
   +'<button type="button" class="au-link au-guest" data-x="login">بازگشت به ورود با حساب</button>';
 }
 if(DEMO)h+='<p class="au-demo">ذخیره‌سازی امن و فوری در مرورگر شما</p>';
 card.innerHTML='<div class="au-card-gleam"></div><div class="au-cmd-ribbon">★ ستاد فرماندهی عالی · ۱۹۳۹ ★</div>'+h;
 sw.textContent=mode==='login'?'ثبت‌نام':'ورود';sw.style.visibility=(mode==='signup'||mode==='login')?'visible':'hidden';
 var f=document.getElementById('auForm');if(f)f.addEventListener('submit',function(e){e.preventDefault();submit()});
 var gf=document.getElementById('auGuestForm');
 if(gf)gf.addEventListener('submit',function(e){
  e.preventDefault();
  if(busy)return;
  var inp=document.getElementById('auGuestName');
  var chk=window.__checkCommanderName(inp?inp.value:'');
  if(!chk.ok){ fErr('auGuestName', chk.error); return; }
  var finalName=chk.name;
  applyGuestNameEverywhere(finalName);
  if(!DEMO){
   setBusy(true);
   call('POST','/api/auth/guest',{name:finalName},false).then(function(d){
    setBusy(false);
    if(d&&d.token){ ls(TK,d.token); }
    var gu=(d&&d.user)||{id:Date.now(),name:finalName,guest:true};
    user=gu;
    ls(UK,JSON.stringify(gu));
    applyGuestNameEverywhere(gu.name||finalName);
    applyName();
    done(gu);
   }).catch(function(er){
    setBusy(false);
    if(er&&er.status>=400&&er.status<500){ fErr('auGuestName', er.message||'این نام مجاز نیست.'); return; }
    var gu={id:Date.now(),name:finalName,guest:true};
    user=gu;
    ls(UK,JSON.stringify(gu));
    applyName();
    done(gu);
   });
  }else{
   var gu={id:Date.now(),name:finalName,guest:true};
   user=gu;
   ls(UK,JSON.stringify(gu));
   applyName();
   done(gu);
  }
 });
 card.querySelectorAll('[data-x]').forEach(function(b){b.addEventListener('click',function(){var x=b.dataset.x;if(x==='guest'){mode='guest';render();}else if(x==='terms')msg('اطلاعات حساب فقط برای ورود و ذخیرهٔ پیشرفت بازی نگه داشته می‌شود و به کسی داده نمی‌شود. رمز عبور به‌صورت رمزنگاری‌شده ذخیره می‌شود.',true);else{mode=x;render()}})});
 card.querySelectorAll('input').forEach(function(i){i.addEventListener('input',function(){var e=document.getElementById(i.id+'Err');if(e)e.classList.remove('on')})});
 setupGoogle();
 var first=card.querySelector('input');if(first&&window.innerWidth>760)setTimeout(function(){try{first.focus()}catch(e){}},50);
}
function msg(t,ok){var m=document.getElementById('auMsg');if(m){m.textContent=t||'';m.className='au-msg'+(ok?' ok':'')}}
function fErr(id,t){var e=document.getElementById(id+'Err');if(e){e.textContent=t;e.classList.add('on')}else msg(t)}
function val(id){var i=document.getElementById(id);return i?i.value:''}
function setBusy(b){busy=b;var g=document.getElementById('auGo');if(g)g.disabled=b}
function submit(){
 if(busy)return;msg('');
 var p;
 if(mode==='signup'){
  var n=val('auName').trim(),pw=val('auPass'),em=val('auMail').trim();
  if(!n)return fErr('auName','یک نام انتخاب کن');var _sc=window.__checkCommanderName(n);if(!_sc.ok)return fErr('auName',_sc.error);if(n.length<3)return fErr('auName','نام حداقل ۳ حرف باشد');
  if(pw.length<8)return fErr('auPass','رمز حداقل ۸ کاراکتر باشد');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em))return fErr('auMail','ایمیل درست نیست');
  p=call('POST','/api/auth/register',{name:n,email:em,password:pw,inv:invV||undefined},false);
 }else if(mode==='login'){
  var l=val('auLogin').trim(),pw2=val('auPass');
  if(!l)return fErr('auLogin','ایمیل یا نام را بنویس');if(!pw2)return fErr('auPass','رمز را بنویس');
  p=call('POST','/api/auth/login',{login:l,password:pw2},false);
 }else if(mode==='forgot'){
  var em2=val('auMail').trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em2))return fErr('auMail','ایمیل درست نیست');
  setBusy(true);return call('POST','/api/auth/forgot',{email:em2},false).then(function(d){setBusy(false);msg(d.msg||'لینک فرستاده شد.',true)},function(e){setBusy(false);msg(e.message)});
 }else if(mode==='reset'){
  var pw3=val('auPass');if(pw3.length<8)return fErr('auPass','رمز حداقل ۸ کاراکتر باشد');
  p=call('POST','/api/auth/reset',{token:resetTok,password:pw3},false);
 }
 setBusy(true);
 p.then(function(d){setBusy(false);success(d)},function(e){setBusy(false);var id={name:'auName',email:'auMail',password:'auPass'}[e.field];if(id&&document.getElementById(id))fErr(id,e.message);else msg(e.message)});
}
function success(d){
 if(d&&d.token&&!DEMO)ls(TK,d.token);
 user=d.user;ls(UK,JSON.stringify(user));
 if(mode==='reset'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
 pull().then(function(){applyName();done(user)});
}
var gsiLoading=null;
function setupGoogle(){
 var b=document.getElementById('auGoogle');if(!b)return;
 if(DEMO||!GID){b.addEventListener('click',function(){msg(DEMO?'ورود با گوگل بعد از وصل شدن سرور فعال می‌شود.':'شناسهٔ کلاینت گوگل (SETAD_GOOGLE_ID) هنوز تنظیم نشده.')});return}
 if(!gsiLoading)gsiLoading=new Promise(function(res,rej){var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
 gsiLoading.then(function(){
  if(!window.google||!google.accounts||!google.accounts.id)return;
  google.accounts.id.initialize({client_id:GID,ux_mode:'popup',callback:function(r){
   setBusy(true);msg('');call('POST','/api/auth/google',{credential:r.credential},false).then(function(d){setBusy(false);success(d)},function(e){setBusy(false);msg(e.message)});
  }});
  var slot=document.getElementById('auSocial');if(!slot)return;slot.innerHTML='';
  google.accounts.id.renderButton(slot,{theme:'outline',size:'large',shape:'rectangular',text:mode==='login'?'signin_with':'signup_with',locale:'fa',width:Math.min(256,slot.clientWidth||256)});
 },function(){b.addEventListener('click',function(){msg('سرویس گوگل در دسترس نیست (در ایران ممکن است بدون فیلترشکن باز نشود).')})});
}
function show(){
 el.classList.add('on');render();
}
function done(u){
 var cv=document.getElementById('authCover');if(cv)cv.remove();
 if(window.__authResolve){var _ar=window.__authResolve;window.__authResolve=null;_ar(u);}
 if(el.classList.contains('on')){
   el.style.transition='opacity .26s ease';
   var t0=Date.now();
   (function chk(){
     var fr=document.querySelector('iframe.hub');
     var ok=fr&&(fr.dataset.ready==='1'||(fr.contentDocument&&fr.contentDocument.readyState==='complete'&&fr.contentDocument.querySelector('.app')));
     if(ok||Date.now()-t0>4500){
       el.style.opacity='0';
       setTimeout(function(){el.classList.remove('on');el.style.opacity='';card.innerHTML=''},270);
     }else setTimeout(chk,70);
   })();
 }else{el.classList.remove('on');card.innerHTML=''}
 if(u&&!DEMO){setInterval(function(){push(false)},60000);document.addEventListener('visibilitychange',function(){if(document.hidden)push(false)});window.addEventListener('pagehide',function(){push(false)})}
}
sw.addEventListener('click',function(){mode=mode==='login'?'signup':'login';render()});

 
function acctBox(){
 var m=document.getElementById('modal');if(!m||m.hidden)return;
 var h=m.querySelector('h2');if(!h||h.textContent.indexOf('تنظیمات')<0||m.querySelector('#setAcct'))return;
 var body=m.querySelector('.body')||m.querySelector('.sheet');if(!body)return;
 var d=document.createElement('div');d.id='setAcct';
 d.innerHTML=user?'<div><b>حساب: '+esc(user.name)+'</b><small>'+esc(user.email||(user.google?'گوگل':''))+'</small></div><button class="btn small danger" type="button" id="setLogout">خروج از حساب</button>':'<div><b>بدون حساب بازی می‌کنی</b><small>برای ذخیرهٔ پیشرفت روی سایت، حساب بساز.</small></div><button class="btn small go" type="button" id="setLogin">ورود / ثبت‌نام</button>';
 body.appendChild(d);
 var lo=d.querySelector('#setLogout');if(lo)lo.onclick=function(){push(true).then(function(){return call('POST','/api/auth/logout',{}).catch(function(){})}).then(function(){ls(TK,null);ls(UK,null);location.reload()})};
 var li=d.querySelector('#setLogin');if(li)li.onclick=function(){location.reload()};
}
const _accModal=document.getElementById('modal');if(_accModal)new MutationObserver(acctBox).observe(_accModal,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});

 
function begin(){
 try{window.track&&track('session',{auth:!!(DEMO?ls(DS):ls(TK)),pwa:matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches?1:0})}catch(e){}
 var hm=location.hash.match(/reset=([A-Za-z0-9_-]+)/);
 if(hm&&!DEMO){resetTok=hm[1];mode='reset';return show()}
 var has=DEMO?ls(DS):ls(TK);
 if(!has)return show();
 call('GET','/api/me').then(function(d){user=d.user;ls(UK,JSON.stringify(user));return pull()}).then(function(){applyName();done(user)},function(e){if(e.status===0){try{user=JSON.parse(ls(UK)||'null')}catch(x){}if(user){applyName();return done(user)}}ls(TK,null);show()});
}
begin();
window.SetadAuth={user:function(){return user},token:function(){return DEMO?'':ls(TK)},api:API,push:push,logout:function(){ls(TK,null);ls(UK,null);ls(DS,null);location.reload()}};
})();
