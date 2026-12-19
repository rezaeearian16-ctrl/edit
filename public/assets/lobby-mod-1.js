
 
const $=s=>document.querySelector(s);
const FA='۰۱۲۳۴۵۶۷۸۹';
const fa=v=>String(v).replace(/\d/g,d=>FA[d]);
const num=n=>fa(Math.round(n).toLocaleString('en-US')).replace(/,/g,'٬');
const H=3600e3, M=60e3;
const pad2=n=>String(n).padStart(2,'0');
const hms=ms=>{ms=Math.max(0,ms);const s=Math.floor(ms/1000);return fa(`${pad2(Math.floor(s/3600))}:${pad2(Math.floor(s%3600/60))}:${pad2(s%60)}`)};
const dhm=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/H),m=Math.floor(ms%H/M);return fa(`${d} روز ${h} ساعت ${m} دقیقه`)};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pickW=obj=>{const t=Object.values(obj).reduce((a,b)=>a+b,0);let r=Math.random()*t;for(const k in obj){if((r-=obj[k])<0)return k}return Object.keys(obj)[0]};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,reduced?Math.min(ms,60):ms));

 
const ICON={
 land:'<svg class="spec" viewBox="0 0 60 30"><path d="M3 22h54l-5 7H8z"/><path d="M8 14h40l5 8H4z"/><path d="M19 6h17l4 8H16z"/><rect x="38" y="8.5" width="21" height="2.6" rx="1"/></svg>',
 air:'<svg class="spec" viewBox="0 0 60 30"><path d="M4 15c8-2 30-3 48-1l6 1-6 1c-18 2-40 1-48-1z"/><path d="M24 15 18 3h5l14 12-14 12h-5z"/><path d="M8 15 5 9h3l5 6-5 6H5z"/></svg>',
 naval:'<svg class="spec" viewBox="0 0 60 30"><path d="M2 18h56l-7 9H9z"/><rect x="34" y="8" width="9" height="10"/><rect x="37" y="3" width="2.4" height="6"/><rect x="10" y="15" width="22" height="3"/></svg>'
};
const EMB={
 land:'<svg viewBox="0 0 60 30"><path d="M3 22h54l-5 7H8z"/><path d="M8 14h40l5 8H4z"/><path d="M19 6h17l4 8H16z"/><rect x="38" y="8.5" width="21" height="2.6" rx="1"/></svg>',
 air:'<svg viewBox="0 0 60 30"><path d="M4 15c8-2 30-3 48-1l6 1-6 1c-18 2-40 1-48-1z"/><path d="M24 15 18 3h5l14 12-14 12h-5z"/><path d="M8 15 5 9h3l5 6-5 6H5z"/></svg>',
 naval:'<svg viewBox="0 0 60 30"><path d="M2 18h56l-7 9H9z"/><rect x="34" y="8" width="9" height="10"/><rect x="37" y="3" width="2.4" height="6"/></svg>'
};
const FLAG={
 DE:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="7" fill="#1a1a1a"/><rect y="6.6" width="30" height="7" fill="#d22"/><rect y="13.3" width="30" height="6.7" fill="#f5c400"/></svg>',
 SU:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#c8102e"/><path d="M6 3.2l.9 2.2 2.3.1-1.8 1.4.7 2.2L6 7.8 4 9.1l.6-2.2-1.8-1.4 2.3-.1z" fill="#ffd400"/></svg>',
 US:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect width="30" height="1.6"/><rect y="3.1" width="30" height="1.6"/><rect y="6.2" width="30" height="1.6"/><rect y="9.3" width="30" height="1.6"/><rect y="12.4" width="30" height="1.6"/><rect y="15.5" width="30" height="1.6"/><rect y="18.5" width="30" height="1.5"/></g><rect width="13" height="10.8" fill="#3c3b6e"/></svg>',
 UK:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0 0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/></svg>',
 JP:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#f7f5ef"/><circle cx="15" cy="10" r="5.6" fill="#bc002d"/></svg>',
 IT:'<svg class="flag" viewBox="0 0 30 20"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#f4f5f0"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>',
 PL:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="10" fill="#f4f4f4"/><rect y="10" width="30" height="10" fill="#dc143c"/></svg>',
 FR:'<svg class="flag" viewBox="0 0 30 20"><rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#f4f4f4"/><rect x="20" width="10" height="20" fill="#ef4135"/></svg>'
,
 CA:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#d80621"/><rect x="7.5" width="15" height="20" fill="#fff"/><path d="M15 4l1.5 4.2 3.5-1.2-1.8 3.6 2.8 1.2-4.8 1.2.4 3h-3.2l.4-3-4.8-1.2 2.8-1.2-1.8-3.6 3.5 1.2z" fill="#d80621"/></svg>',
 AU:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><rect width="15" height="10" fill="#012169"/><path d="M0 0l15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M7.5 0v10M0 5h15" stroke="#fff" stroke-width="3"/><path d="M7.5 0v10M0 5h15" stroke="#c8102e" stroke-width="1.6"/><circle cx="22" cy="5" r="1.2" fill="#fff"/><circle cx="25" cy="9" r="1.2" fill="#fff"/><circle cx="20" cy="10" r="1.2" fill="#fff"/><circle cx="22" cy="15" r="1.4" fill="#fff"/><circle cx="7.5" cy="15" r="1.8" fill="#fff"/></svg>',
 NZ:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0l15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M7.5 0v10M0 5h15" stroke="#fff" stroke-width="3"/><path d="M7.5 0v10M0 5h15" stroke="#c8102e" stroke-width="1.6"/><circle cx="22" cy="5" r="1.3" fill="#c8102e" stroke="#fff" stroke-width=".5"/><circle cx="25" cy="9" r="1.3" fill="#c8102e" stroke="#fff" stroke-width=".5"/><circle cx="20" cy="10" r="1.3" fill="#c8102e" stroke="#fff" stroke-width=".5"/><circle cx="22" cy="15" r="1.5" fill="#c8102e" stroke="#fff" stroke-width=".5"/></svg>',
 IN:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#ff9933"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#138808"/><circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" stroke-width=".9"/></svg>',
 FI:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect x="8" width="5" height="20" fill="#003580"/><rect y="7.5" width="30" height="5" fill="#003580"/></svg>',
 CN:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#fe0000"/><rect width="15" height="10" fill="#000095"/><circle cx="7.5" cy="5" r="2.6" fill="#fff"/></svg>',
 GR:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#0d5eaf"/><g fill="#fff"><rect y="2.2" width="30" height="2.2"/><rect y="6.6" width="30" height="2.2"/><rect y="11" width="30" height="2.2"/><rect y="15.4" width="30" height="2.2"/></g><rect width="12" height="11" fill="#0d5eaf"/><rect x="5" width="2.2" height="11" fill="#fff"/><rect y="4.4" width="12" height="2.2" fill="#fff"/></svg>',
 NL:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#ae1c28"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#21468b"/></svg>',
 NO:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#ba0c2f"/><rect x="7.5" width="6" height="20" fill="#fff"/><rect y="7" width="30" height="6" fill="#fff"/><rect x="9" width="3" height="20" fill="#00205b"/><rect y="8.5" width="30" height="3" fill="#00205b"/></svg>',
 YU:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#003893"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#dd0000"/><path d="M15 6.2l1.1 2.7 2.9.2-2.2 1.8.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.8 2.9-.2z" fill="#dd0000" stroke="#ffd700" stroke-width=".6"/></svg>',
 BE:'<svg class="flag" viewBox="0 0 30 20"><rect width="10" height="20" fill="#1a1a1a"/><rect x="10" width="10" height="20" fill="#fae042"/><rect x="20" width="10" height="20" fill="#ed2939"/></svg>'};
const tankS=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><path d="M3 22h54l-5 7H8z"/><path d="M8 14h40l5 8H4z"/><path d="M19 6h17l4 8H16z"/><rect x="38" y="8.5" width="21" height="2.6"/></g>`;
const truckS=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><rect x="0" y="4" width="34" height="18"/><path d="M34 10h12l6 8v4H34z"/><circle cx="9" cy="24" r="4"/><circle cx="44" cy="24" r="4"/></g>`;
const planeS=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><path d="M4 15c8-2 30-3 48-1l6 1-6 1c-18 2-40 1-48-1z"/><path d="M24 15 18 3h5l14 12-14 12h-5z"/><path d="M8 15 5 9h3l5 6-5 6H5z"/></g>`;
const SIL={
 desert:`<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax meet">${tankS(20,25,.9,'rgba(90,62,30,.55)')}${truckS(200,28,.7,'rgba(90,62,30,.45)')}${truckS(250,30,.6,'rgba(90,62,30,.35)')}${tankS(120,32,.6,'rgba(90,62,30,.4)')}</svg>`,
 snow:`<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax meet"><path d="M0 60V30h14V18h10v14h12V8h8v24h20V22h12v38z M180 60V26h12V12h8v22h14V20h10v40z" fill="rgba(70,80,90,.45)"/>${tankS(110,30,.7,'rgba(60,66,72,.55)')}</svg>`,
 france:`<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax meet">${tankS(30,28,.75,'rgba(55,60,35,.55)')}${tankS(110,32,.6,'rgba(55,60,35,.45)')}${tankS(180,34,.5,'rgba(55,60,35,.4)')}<path d="M240 60l-4-36 3-4 4 4-4 36z" fill="rgba(55,60,35,.35)"/></svg>`,
 sea:`<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax meet"><path d="M30 44h150l-12 10H44z" fill="rgba(40,52,62,.75)"/><rect x="130" y="30" width="16" height="14" fill="rgba(40,52,62,.75)"/><rect x="136" y="22" width="3" height="9" fill="rgba(40,52,62,.75)"/>${planeS(200,8,.5,'rgba(40,52,62,.5)')}${planeS(240,16,.4,'rgba(40,52,62,.4)')}</svg>`,
 sky:`<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax meet">${planeS(20,6,.8,'rgba(50,60,72,.55)')}${planeS(120,18,.55,'rgba(50,60,72,.45)')}${planeS(200,4,.45,'rgba(50,60,72,.35)')}${planeS(250,22,.4,'rgba(50,60,72,.3)')}</svg>`,
 east:`<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax meet">${tankS(20,28,.8,'rgba(60,52,40,.55)')}${tankS(110,30,.65,'rgba(60,52,40,.45)')}<path d="M200 60V30h10V20h8v16h14V26h10v34z" fill="rgba(60,52,40,.4)"/></svg>`
};
Object.assign(FLAG,{
 FI:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#f4f4f4"/><rect x="8" width="5" height="20" fill="#003580"/><rect y="7.5" width="30" height="5" fill="#003580"/></svg>',
 NL:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="7" fill="#ae1c28"/><rect y="6.6" width="30" height="7" fill="#f4f4f4"/><rect y="13.3" width="30" height="6.7" fill="#21468b"/></svg>',
 NO:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#ba0c2f"/><rect x="7" width="6" height="20" fill="#fff"/><rect y="7" width="30" height="6" fill="#fff"/><rect x="8.5" width="3" height="20" fill="#00205b"/><rect y="8.5" width="30" height="3" fill="#00205b"/></svg>',
 GR:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#0d5eaf"/><g fill="#fff"><rect y="2.2" width="30" height="2.2"/><rect y="6.7" width="30" height="2.2"/><rect y="11.1" width="30" height="2.2"/><rect y="15.6" width="30" height="2.2"/></g><rect width="11" height="11.1" fill="#0d5eaf"/><rect x="4.4" width="2.2" height="11.1" fill="#fff"/><rect y="4.4" width="11" height="2.2" fill="#fff"/></svg>',
 CA:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#c8102e"/><rect width="13" height="10.8" fill="#012169"/><path d="M0 0l13 10.8M13 0 0 10.8" stroke="#fff" stroke-width="1.6"/><path d="M6.5 0v10.8M0 5.4h13" stroke="#fff" stroke-width="2.6"/><path d="M6.5 0v10.8M0 5.4h13" stroke="#c8102e" stroke-width="1.4"/></svg>',
 AU:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0l13 10.8M13 0 0 10.8" stroke="#fff" stroke-width="1.6"/><path d="M6.5 0v10.8M0 5.4h13" stroke="#fff" stroke-width="2.6"/><path d="M6.5 0v10.8M0 5.4h13" stroke="#c8102e" stroke-width="1.4"/><g fill="#fff"><circle cx="7" cy="15.5" r="2"/><circle cx="23" cy="5" r="1"/><circle cx="20" cy="10" r="1"/><circle cx="25.5" cy="9" r="1"/><circle cx="23" cy="16" r="1.1"/></g></svg>'
});
const UNI={DE:['#6d7262','#4c5146'],SU:['#7a7148','#575132'],US:['#7a6a48','#58492e'],UK:['#7d6e4a','#5a4e33'],JP:['#e7e3d8','#b8b2a2'],IT:['#6f6c58','#4f4c3d']};
let pid=0;
function portrait(g){if(!g)return '';
  if(g.img) return `<div class="gc-portrait"><img src="${g.img}" alt=""></div>`;
  const [u,ud]=UNI[g.country]; const id='p'+(pid++);
  const cap=g.spec==='naval'?['#f2efe6','#1d2533']:[ud,'#1c1b17'];
  return `<svg class="gc-portrait" viewBox="0 0 120 130" aria-hidden="true">
  <defs><radialGradient id="${id}s" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#e2b892"/><stop offset=".7" stop-color="#b98a66"/><stop offset="1" stop-color="#8a6247"/></radialGradient>
  <linearGradient id="${id}u" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${u}"/><stop offset="1" stop-color="${ud}"/></linearGradient></defs>
  <path d="M2 130C6 104 26 93 60 93s54 11 58 37z" fill="url(#${id}u)"/>
  <path d="M46 93l14 20 14-20-5-4H51z" fill="#d9d2bf"/><path d="M55 98l5 16 5-16z" fill="#3a3830"/>
  <path d="M40 92l20 27-12 11zM80 92 60 119l12 11z" fill="${ud}"/>
  <rect x="14" y="98" width="20" height="5" rx="1" fill="${ud}" stroke="#c9a54a" stroke-width=".8"/><rect x="86" y="98" width="20" height="5" rx="1" fill="${ud}" stroke="#c9a54a" stroke-width=".8"/>
  <g transform="translate(76 108)"><rect width="5" height="3" fill="#b33"/><rect x="5" width="5" height="3" fill="#3a6fb0"/><rect x="10" width="5" height="3" fill="#d8b23a"/><rect y="3" width="5" height="3" fill="#2f7a4a"/><rect x="5" y="3" width="5" height="3" fill="#d8d0c0"/><rect x="10" y="3" width="5" height="3" fill="#b33"/></g>
  <rect x="51" y="74" width="18" height="21" fill="#a87b5a"/>
  <ellipse cx="60" cy="60" rx="19" ry="23" fill="url(#${id}s)"/>
  <ellipse cx="41.5" cy="62" rx="3" ry="6" fill="#b98a66"/><ellipse cx="78.5" cy="62" rx="3" ry="6" fill="#b98a66"/>
  <path d="M48 58h9M63 58h9" stroke="#3b2a1e" stroke-width="2" stroke-linecap="round"/>
  <path d="M51 61.5h5M64 61.5h5" stroke="#2a1e15" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
  <path d="M60 62v9l-3 2" stroke="#8a6247" stroke-width="1.3" fill="none"/>
  <path d="M54 77q6 3 12 0" stroke="#7a4f3a" stroke-width="1.4" fill="none"/>
  <path d="M34 44C34 24 86 24 86 44l-2 5H36z" fill="${cap[0]}"/>
  <rect x="38" y="43" width="44" height="6" fill="${cap[1]}" opacity=".85"/>
  <path d="M38 48q22 9 44 0l-1 4q-21 8-42 0z" fill="#16140f"/>
  <circle cx="60" cy="40" r="3" fill="#c9a54a"/>
</svg>`;
}

 
const RAR={common:'معمولی',rare:'نادر',epic:'حماسی',legendary:'افسانه‌ای'};
const RCOL={common:'#9eb8d4',rare:'#4d98eb',epic:'#bc6cff',legendary:'#ffcf4d'};
const RORD={common:0,rare:1,epic:2,legendary:3};
window.__V6_ASSETS={"frames":{"common":"/assets/img/47efd8685551e6.webp","rare":"/assets/img/2f7ac1155414be.webp","epic":"/assets/img/3e1d8ef6c16796.webp","legendary":"/assets/img/367b2ad6642954.webp"},"bgs":{"US":"/assets/img/1ac46c5e5d95b7.webp","UK":"/assets/img/7d4065d853816c.webp","CA":"/assets/img/85bf600c1ad12e.webp","AU":"/assets/img/41d2316fd600f7.webp","NZ":"/assets/img/577a8bd571ca64.webp","IN":"/assets/img/b34c343b3cfbba.webp","SU":"/assets/img/5afd27df686e2e.webp","DE":"/assets/img/bc66d2e03af618.webp","JP":"/assets/img/398af6e6ae622b.webp","IT":"/assets/img/04cd6a5df3aac8.webp","FR":"/assets/img/435caae0c8cc1b.webp","PL":"/assets/img/aa8ebd6db62e43.webp","FI":"/assets/img/decc989dddd293.webp","CN":"/assets/img/f2c37a9ae522c5.webp","GR":"/assets/img/14c52545bd58e8.webp","NL":"/assets/img/5a59ef99afe000.webp","NO":"/assets/img/dd452de04592ca.webp","YU":"/assets/img/897446e684a787.webp","BE":"/assets/img/2ce1d378c1147e.webp"},"logos":{"US":"/assets/img/07463050e8e42b.webp","UK":"/assets/img/51e6142f51e759.webp","CA":"/assets/img/7af0075cb25286.webp","AU":"/assets/img/ae3ad4e5b40e5d.webp","NZ":"/assets/img/6fd635b614c48c.webp","IN":"/assets/img/5ad7766ba1d977.webp","SU":"/assets/img/dce53d7d92f333.webp","DE":"data:image/webp;base64,UklGRlwCAABXRUJQVlA4TE8CAAAvZcAdEF/Cpo0kSTXP3sPkKGx2/IFcfvHMbtNwG9u2Uu0nSExKSiX0XwOxy3e99zBqI8lR92zeBXAojsLxh3K/9NzU8x9XgwMShgDIgFEASQgO8nYU/wdgwDgCm7GZAw4LsEAKAEYSmCQyB4cIjgciEXHatiHAsqum4oGLOay4rHKz7IXTN9yWd8980bntY3nHRu/luokxWV7MmvWTjaQ84R2/Ib7Q5kWdzP4gC9K8v/2hZXYnw9xPDzzcSAKbJCQySLS2PW2bMTPzknYcLxozc1ff/xXJsqzmnH+8943o/wT0v+juGLsra0WyDpNVb0KYzusJmOl3/axfhjfHbgxvjt3Ibuo3mMMaXILonIC7DS+bvKLROQXNLFu9oNE5rW0sGz4JgesmDtwhrdE1/IOgaz58XcX1iqOAYB3Ugq7uui6KKwEFFzV8wHox1SM101w3ZRtA4NazbZiNWle8rgtQp1IXUAYs9RQErsFKx/WXhKWujgTHNDoHtV43XMZw+NQyleJKgNmClD0K8apZb3S81K2VhmP0SSdZ10WxOskjCBCwU3NqpdE10vAe7avH4pp+hZw6qsE0/AJ2Q4yAc1CgtpSKj0A/cSwuw0coyE+Vxj7UsxApYBu8hbLKqe5r2Kt9k7EAdup7nSTVva/7oW84FsB2eAOVUt2Xuk/75mMB7IIPMCrVvQc3oN+isQB2wTstSHVf6XXot3QsgANwSx9Dqvgcdupu6FdgLPKH9amWPdCr2q/YWAB34Jnmnuht7VdyLIBTcCZ7WvsVHovfaAEA","JP":"data:image/webp;base64,UklGRoQCAABXRUJQVlA4THgCAAAvZcAdEF/CKpJkJ7N3j+TfBybwgAd+c2ZtuI4kW1XmyPOHQyrkX3ySBiG4nnUdybYSnXNxyD8HAoMvd9m9Mv/RbrGCjMAACRA2sAKWQKnfQ/wyIEAEAZxwKqDgA2RkAxBWAGWRCgLCEmFEEK7+v0PAv1RyYQec/lJf65SpLJounev9s15P89yyAjgrEBRGoI5RGTeeOm8oxd96+ENmOPf8Mu01CKU0+jf8ESZl+/yE7pPID7z/VPaF/jiIVUJLYZBo23YiKbi7O4PDVOHuLpWp//+iVJJqaq2Hc05E/ydg/EV3S+22rA3JOk1WvQ5hOq1HYE3vwUN9MH2/9u60tWTVO3oJLsM5iM4R2Miuz+l00m5Osxc0Oscgp86Vsu2cPqPROa4Fars03cjioxAstUUqbmFtgPbpOpSpZR3MYi0QJqBMzXXZdtaSjRRQpnbTjaxlOkB7tQAoSNl21lJ8VoMFbGgqbmEttQFa06oOyuamYby66dWgbbC62rlofgwCtJFNi3lYY5SWNEZpSQc9pNHZq8sxZGPUNZ+L2n76IEQtrWRBXxy1tMJAXxujR1CWaoEyoGzQsrcQIGCrFqRaslVAbpgu2KFj81hcg9vaQaplugUw1PbwWbdDjIBTkGq74hZ9tkw9AOPMsTgPj6Ggq63qiwvewEmIFLAJnmrSrmFZ33DQb7BTx5WMBbBVn8Msg7Z4pbthXOFYAJvhmTYaslVfdJeOKx8LYBu8gKphuuylXtHxO40FsA2eaMFQXPAVrur4XccC2AM34J32UPUBtup2GBcwFvn9+knLXsNFHRc2FsAtfa+5j3BTx0WOBXAMTmSP67jgsfiNFg==","IT":"/assets/img/cdd3ca3dac9e3d.webp","FR":"/assets/img/e5e7140f2b6d3c.webp","PL":"/assets/img/cdcb7f1cd4c9af.webp","FI":"/assets/img/b370eb8887d0bd.webp","CN":"/assets/img/3040d7d8b1e94d.webp","GR":"/assets/img/c4fd97a6784a28.webp","NL":"/assets/img/2f0f28a56b3c71.webp","NO":"/assets/img/1d49162bb3d2aa.webp","YU":"/assets/img/67dc2c8c8a9adc.webp","BE":"/assets/img/225aad2dba4917.webp"},"skills":{"supply_atk":"/assets/img/b314df7c753f1a.webp?v=355","ambush_atk":"/assets/img/bdf0b28e7dcb25.webp?v=355","jungle_atk":"/assets/img/0249b6f4bf377b.webp?v=355","ger_inf_atk":"/assets/img/2b9a52823f91c9.webp?v=355","jpn_atk":"/assets/img/7cec9e325653ad.webp?v=355","tank_atk":"/assets/img/b2f16290750901.webp?v=355","wave_atk":"/assets/img/43712c916075ce.webp?v=355","sov_inf_atk":"/assets/img/8584b6ecd88da9.webp?v=355","rifle_atk":"/assets/img/421bc237ea8e06.webp?v=355","arty_atk":"/assets/img/ae048b8483f29d.webp?v=355","allies_inf_atk":"/assets/img/e9cf06e7686334.webp?v=355","charge_atk":"/assets/img/cfa370a68314c3.webp?v=355","morale_def":"/assets/img/89051ae7a4b825.webp?v=355","recon_def":"/assets/img/3f91473e121a52.webp?v=355","ger_inf_def":"/assets/img/0f05f5ecd4161c.webp?v=355","winter_def":"/assets/img/870203dbca7270.webp?v=355","tank_def":"/assets/img/b7353eb6068fe8.webp?v=355","fort_def":"/assets/img/59343503ea87d4.webp?v=355","sov_inf_def":"/assets/img/01b70d85d1aba0.webp?v=355","victory_def":"/assets/img/f34423d27eeb7b.webp?v=355","arty_def":"/assets/img/06fc4e8b7700f1.webp?v=355","allies_inf_def":"/assets/img/270b14207f391b.webp?v=355","air_dogfight_atk":"/assets/img/dd6dabaa554fcb.webp?v=355","air_bomber_atk":"/assets/img/9f523ff78b680a.webp?v=355","naval_fleet_atk":"/assets/img/e8fbc6c6cd3443.webp?v=355","naval_carrier_atk":"/assets/img/7527cd98b43e6a.webp?v=355","air_radar_def":"/assets/img/795c3b52530c32.webp?v=355","air_escort_def":"/assets/img/134779ec183afe.webp?v=355","naval_sub_def":"/assets/img/5d9c9f83d6558c.webp?v=355","naval_armor_def":"/assets/img/ed64e348bbec21.webp?v=355","para_atk":"/assets/img/aea09875dd9384.webp?v=355","para_drop_def":"/assets/img/525a9bc68d4a32.webp?v=355","flak_def":"/assets/img/86f853b38c5ce1.webp?v=355","bazooka_def":"/assets/img/41a748f6cefba6.webp?v=355"},"portraits":{"8m2ux68m":"/assets/img/560cc1c61d5c5e.webp","mzwsrtmz":"/assets/img/387238611051a3.webp","10p4qk10":"/assets/img/291ac7a8b25d79.webp","kckltwkc":"/assets/img/515c3fd8f94438.webp","kicoetki":"/assets/img/0a87a3fa25c309.webp","stsdebst":"/assets/img/8ae48777d8edde.webp","57gkjt57":"/assets/img/71384cf5776818.webp","u8c9wou8":"/assets/img/49cab34f2a0c96.webp","ncbwwync":"/assets/img/f95af27974542c.webp","ba8ke1ba":"/assets/img/b12555ca2a641a.webp","9bh2ff9b":"/assets/img/4d76d71a327e96.webp","oa9hu6oa":"/assets/img/9e522e5fc2e098.webp","y07a8fy0":"/assets/img/adf1a5a693c6ef.webp","hiiikthi":"/assets/img/e227cdcfd14cd1.webp","2umll2um":"/assets/img/47151a60d3adb0.webp","bc8s4nbc":"/assets/img/92ebb55bd25b40.webp","le7g27le":"/assets/img/594533b30d1129.webp","mumgc1mu":"/assets/img/b72b8797989a79.webp","pfxn4zpf":"/assets/img/51e696d6d7edb6.webp","pmancepm":"/assets/img/6c839a266230cc.webp","a4ha6ea4":"/assets/img/a0b28c71280359.webp","e8e04ke8":"/assets/img/63d18107f0e391.webp","lolhb3lo":"/assets/img/f5fa7dd7d312ee.webp","aq3iydaq":"/assets/img/8e37d5e8ba7596.webp","is1ci6is":"/assets/img/b0bec97e8bce26.webp","gvzzwcgv":"/assets/img/99f4c32a8d01a3.webp","xqzy3qxq":"/assets/img/895f913dbfea95.webp","6qvkkt6q":"/assets/img/9fbd35048b87c6.webp","87csco87":"/assets/img/d96c1787f4baf4.webp","qiqzvqqi":"/assets/img/d0a9c8002850f6.webp","iwkmstiw":"/assets/img/728955af3fa916.webp","box8n1bo":"/assets/img/4e4017c92c8eaf.webp","m7oo2cm7":"/assets/img/79a33f503675c8.webp","18c85p18":"/assets/img/91ea693dd443c5.webp","usikatus":"/assets/img/16744830b51ecd.webp","9d9qaz9d":"/assets/img/90de37bf193d98.webp","ickpkiic":"/assets/img/4882e454afc10e.webp","pzx223pz":"/assets/img/2c6e4632c853e0.webp","5o5vep5o":"/assets/img/1408f2b3b65cf3.webp","3e5krj3e":"/assets/img/97950c4fb57220.webp","fto3vtft":"/assets/img/bd38524475a08e.webp","j4isbzj4":"/assets/img/a2f582a625b25b.webp","4bhj624b":"/assets/img/3d557bbebef318.webp","t3ftujt3":"/assets/img/d0fd27dc897cb4.webp","79xu8k79":"/assets/img/c6cfa1eb567a3a.webp","vjik3tvj":"/assets/img/67fdec2e74b6c5.webp","9yirs9yi":"/assets/img/8db862376a1ef2.webp","96ea4796":"/assets/img/4bbe05650cf633.webp","u8jawyu8":"/assets/img/3e621c40ebe618.webp","v121_hodges":"/assets/img/24d57a0e63e7ed.webp","v121_krueger":"/assets/img/adfbb0e88d34d7.webp","v121_eichelberger":"/assets/img/5fdb95c29aa9d7.webp","v121_truscott":"/assets/img/eb218dcbfc497c.webp","v121_patch":"/assets/img/6e5c90fdc03681.webp","v121_wainwright":"/assets/img/c70bd459da02b6.webp","v121_fredendall":"/assets/img/56f62dba7cb392.webp","v121_devers":"/assets/img/d0b9bf453c64fe.webp","v121_collins":"/assets/img/0b77946a8d75fd.webp","v121_taylor":"/assets/img/d931510c4a4339.webp","v121_gavin":"/assets/img/10a1a3c46744ea.webp","v121_mcauliffe":"/assets/img/74a80c6534731e.webp","v121_spaatz":"/assets/img/97d08796632014.webp","v121_doolittle":"/assets/img/918ad296a7f516.webp","v121_lemay":"/assets/img/07922f56415099.webp","v121_chennault":"/assets/img/c5701e6e200b85.webp","v121_eaker":"/assets/img/7f18484ad0acb3.webp","v121_kenney":"/assets/img/9b76e8ad9b6816.webp","v121_bong":"/assets/img/947d47f3994688.webp","v121_nimitz":"/assets/img/d8063b2ab3f779.webp","v121_halsey":"/assets/img/2a2f9c817fbea9.webp","v121_spruance":"/assets/img/93ac082f277077.webp","v121_king":"/assets/img/7a26cefab494bf.webp","v121_kinkaid":"/assets/img/863937a84eb4fc.webp","v121_fletcher":"/assets/img/c2e537e65e75b7.webp","v121_mitscher":"/assets/img/913659c925e852.webp","v121_burke":"/assets/img/77ca6f0df45d4f.webp","v121_hobby":"/assets/img/ae3dacfdbe106e.webp","v121_cochran":"/assets/img/768d8d56dec8b8.webp","v121_hancock":"/assets/img/d09be9864e4d94.webp","v121_love":"/assets/img/fd6997c677f838.webp","v121_oconnor":"/assets/img/1cd8d86ff171c7.webp","v121_dempsey":"/assets/img/ef5636e007b4a6.webp","v121_leese":"/assets/img/e14feeb067fcd4.webp","v121_dill":"/assets/img/eaa643d18539d2.webp","v121_scobie":"/assets/img/c8cab55ee44fe2.webp","v121_percival":"/assets/img/af155fcbecbc97.webp","v121_horrocks":"/assets/img/deb2441c965c55.webp","v121_dowding":"/assets/img/1bc2700589d0eb.webp","v121_harris":"/assets/img/aea7edd39fa1f9.webp","v121_tedder":"/assets/img/3b6977a8876b56.webp","v121_leigh_mallory":"/assets/img/0501e63533eb2a.webp","v121_portal":"/assets/img/6a2cd9c2fd40ee.webp","v121_bader":"/assets/img/366627af76f7c3.webp","v121_cunningham":"/assets/img/92024adad96d8b.webp","v121_ramsay":"/assets/img/eed82e8b4080ba.webp","v121_fraser":"/assets/img/20944926c3263f.webp","v121_somerville":"/assets/img/c25cf058031994.webp","v121_vian":"/assets/img/a6f75fd6242e18.webp","v121_pound":"/assets/img/0ffc1f208d799a.webp","v121_wake":"/assets/img/1aa6624ee253e8.webp","v121_gower":"/assets/img/7152405f205d5b.webp","v121_atkins":"/assets/img/e1b386629299f8.webp","v121_knox":"/assets/img/863dc73cb110e8.webp","v121_simonds":"/assets/img/19a10555e5cc93.webp","v121_freyberg":"/assets/img/8571983b4433b3.webp","v121_park":"/assets/img/4a0f9516bb5101.webp","v121_beurling":"/assets/img/0f00101d4b326f.webp","v121_murray":"/assets/img/b19b2d34d2a4ed.webp","v121_jacollins":"/assets/img/bc7e459ec7851d.webp","v121_kennedy":"/assets/img/94faa6a291604b.webp","v121_irving":"/assets/img/88982da2f57d4e.webp","v121_malinovsky":"/assets/img/be923529a1701f.webp","v121_govorov":"/assets/img/607cd26a45d65a.webp","v121_bagramyan":"/assets/img/801b0aa35cc28f.webp","v121_yeryomenko":"/assets/img/e9d9f9261cfe42.webp","v121_meretskov":"/assets/img/b19607a961f14c.webp","v121_rotmistrov":"/assets/img/acc7ae0bf04889.webp","v121_petrov":"/assets/img/4c488f88ac6d52.webp","v121_voroshilov":"/assets/img/cd622fca3dca76.webp","v121_budyonny":"/assets/img/3f59b071080de7.webp","v121_novikov":"/assets/img/99034e6ff35b55.webp","v121_golovanov":"/assets/img/a6c54cb805248c.webp","v121_kozhedub":"/assets/img/71c7d1ee4be493.webp","v121_pokryshkin":"/assets/img/90befdd49de9c9.webp","v121_rudenko":"/assets/img/df7afb2abd3297.webp","v121_kuznetsov":"/assets/img/34e750de0fa32b.webp","v121_oktyabrsky":"/assets/img/22ead45dd599fc.webp","v121_tributs":"/assets/img/9ca41b63aa3f63.webp","v121_golovko":"/assets/img/69ee194f019244.webp","v121_isakov":"/assets/img/73015a3c00c83b.webp","v121_raskova":"/assets/img/1a65711d5cb16a.webp","v121_litvyak":"/assets/img/80a0c3b6ca0e45.webp","v121_pavlichenko":"/assets/img/3da725dc06a3b1.webp","v121_bershanskaya":"/assets/img/6513d9a95f7a2a.webp","v121_oktyabrskaya":"/assets/img/7e3fde54344fd8.webp","v121_budanova":"/assets/img/fc53d7c81506ed.webp","v121_hoth":"/assets/img/7a33aa2441e656.webp","v121_kleist":"/assets/img/6ca5819faa1045.webp","v121_manteuffel":"/assets/img/607644bb02cfb3.webp","v121_balck":"/assets/img/0007a78471ce0f.webp","v121_leeb":"/assets/img/e5e961315eb797.webp","v121_kuchler":"/assets/img/75de5b7c97d390.webp","v121_brauchitsch":"/assets/img/f7e12a2bdbd875.webp","v121_witzleben":"/assets/img/7b838c860ab3fb.webp","v121_jodl":"/assets/img/bee9b3304d6ca2.webp","v121_keitel":"/assets/img/867c5929485b73.webp","v121_richthofen":"/assets/img/19c5d2e39c1d13.webp","v121_sperrle":"/assets/img/12052535ffcffd.webp","v121_galland":"/assets/img/af44bc453b71e9.webp","v121_hartmann":"/assets/img/4e2b9fc5da7ab8.webp","v121_greim":"/assets/img/739f998cdbb429.webp","v121_donitz":"/assets/img/9e429b2b697906.webp","v121_raeder":"/assets/img/151729ecc8a9ce.webp","v121_lutjens":"/assets/img/3e127ae92c8e30.webp","v121_ciliax":"/assets/img/ca626213789163.webp","v121_marschall":"/assets/img/76ebc05b1c8195.webp","v121_reitsch":"/assets/img/cc45a02449eef9.webp","v121_stauffenberg_f":"/assets/img/8da21daedcc454.webp","v121_uhse":"/assets/img/31e99f1b34196a.webp","v121_ushijima":"/assets/img/0a301978b76711.webp","v121_homma":"/assets/img/25a4fae757cc32.webp","v121_iida":"/assets/img/3d6485b07edb6f.webp","v121_mutaguchi":"/assets/img/e4d6eb7f80f4b1.webp","v121_tojo":"/assets/img/1646b50c2ae285.webp","v121_matsui":"/assets/img/1a772f148ec9ec.webp","v121_fuchida":"/assets/img/18b5c3b7390ede.webp","v121_genda":"/assets/img/c5dd940bbad2c5.webp","v121_sakai":"/assets/img/72bfdb90631bce.webp","v121_onishi":"/assets/img/095abd0dec2966.webp","v121_nishizawa":"/assets/img/ed7209b2763fa7.webp","v121_yamamoto":"/assets/img/d62dff2b861ff8.webp","v121_nagumo":"/assets/img/a0236022344317.webp","v121_ozawa":"/assets/img/9264fb71e60438.webp","v121_kurita":"/assets/img/6c7325e9f84117.webp","v121_tanaka":"/assets/img/bf79fe638775a8.webp","v121_takagi":"/assets/img/8ecb8091219e2e.webp","v121_shimada":"/assets/img/3c86404f90094f.webp","v121_ito":"/assets/img/b1e865a7373b53.webp","v121_kawashima":"/assets/img/a8ad3fbd069d61.webp","v121_cavallero":"/assets/img/8f9c2752b2d30c.webp","v121_gariboldi":"/assets/img/70bbda8a067851.webp","v121_bastico":"/assets/img/54d36b0ab2e831.webp","v121_bergonzoli":"/assets/img/7b4f276ebcdb3c.webp","v121_roatta":"/assets/img/971e168fc14602.webp","v121_biroli":"/assets/img/1e219dd80516b5.webp","v121_balbo":"/assets/img/b19f7c95e2fc5f.webp","v121_pricolo":"/assets/img/cdb9e093141512.webp","v121_fougier":"/assets/img/4e385c426e51a7.webp","v121_lucchini":"/assets/img/f9c05573eb606e.webp","v121_iachino":"/assets/img/a2ff2f0c2bcf8a.webp","v121_campioni":"/assets/img/25c72bdeacbad2.webp","v121_bergamini":"/assets/img/9b0747c1572c18.webp","v121_sansonetti":"/assets/img/bee3b5a7b6efa9.webp","v121_capponi":"/assets/img/fcee0ef1c9bc21.webp","v121_bandiera":"/assets/img/fa7a1dab2f199e.webp","v121_anselmi":"/assets/img/4381aeb6203e12.webp","v121_koenig":"/assets/img/9e5d26dfea41e0.webp","v121_giraud":"/assets/img/dbc2f46a43930e.webp","v121_weygand":"/assets/img/c4969ae7307aa3.webp","v121_gamelin":"/assets/img/a5d4ba6b1b798b.webp","v121_georges":"/assets/img/bac0a42aedd04c.webp","v121_billotte":"/assets/img/0a367a9a3cde3a.webp","v121_valin":"/assets/img/a5444c57c92b08.webp","v121_clostermann":"/assets/img/58ebf382230ca0.webp","v121_vuillemin":"/assets/img/8ca5e4fee214ba.webp","v121_albert":"/assets/img/0b43388ad110f3.webp","v121_darlan":"/assets/img/fd74af591e9ec9.webp","v121_dargenlieu":"/assets/img/a4e75d3ae10107.webp","v121_muselier":"/assets/img/8d241dc57ddb96.webp","v121_laborde":"/assets/img/eff47378c94bcc.webp","v121_fourcade":"/assets/img/bfedf9f46ba801.webp","v121_travers":"/assets/img/9ea310f0108ee2.webp","v121_anthonioz":"/assets/img/b4cca62d10af47.webp","v121_anders":"/assets/img/1ad0a9d1a37efd.webp","v121_maczek":"/assets/img/2a2dc75ef02cb5.webp","v121_sikorski":"/assets/img/7e97c101d8850d.webp","v121_urbanowicz":"/assets/img/ed6d2c5f12934b.webp","v121_unrug":"/assets/img/1d0bc7185432a7.webp","v121_skarbek":"/assets/img/0e2886de96cd49.webp","v121_mannerheim":"/assets/img/24f0482a50c541.webp","v121_heinrichs":"/assets/img/995b6611b8f659.webp","v121_siilasvuo":"/assets/img/0f51952074d632.webp","v121_talvela":"/assets/img/8e3649306ef93f.webp","v121_juutilainen":"/assets/img/8eeafa63dac4f1.webp","v121_chiang":"/assets/img/97678020077274.webp","v121_sun_lijen":"/assets/img/5c1383d57365e5.webp","v121_xue_yue":"/assets/img/50428efadc5b5d.webp","v121_peng_dehuai":"/assets/img/3f333a6c1a6703.webp","v121_gao_zhihang":"/assets/img/cc5de1c4f050fc.webp","v121_soong":"/assets/img/ddaca704ed82e0.webp","v121_papagos":"/assets/img/9ceb59a54c6593.webp","v121_winkelman":"/assets/img/513eef298fe1e0.webp","v121_doorman":"/assets/img/183b39abfe75bb.webp","v121_ruge":"/assets/img/d33f520c41ff9c.webp","v121_tito":"/assets/img/97f4de18f2a0ec.webp","v121_schaft":"/assets/img/2ce9eb942863e7.webp","v121_bursac":"/assets/img/ad56dd5b662fd7.webp","v121_dejongh":"/assets/img/1b02cd25f99c7a.webp","v122_sosabowski":"/assets/img/922f39da1d459b.webp"},"specs":{"land":"/assets/img/46805729d2c1da.webp","air":"/assets/img/a97dd3577bf77b.webp","naval":"/assets/img/37a66657f446c0.webp"}};
if(window.__V6_ASSETS){window.__V6_ASSETS.frames=Object.assign({},window.__V6_ASSETS.frames,{autumn:"/assets/img/events/frame_autumn_anim.webp?v=355",storm:"/assets/img/events/frame_storm_anim.webp?v=355",winter:"/assets/img/events/frame_winter_anim.webp?v=355",halloween:"/assets/img/events/frame_halloween_anim.webp?v=355",yalda:"/assets/img/events/frame_yalda_anim.webp?v=355",valentine:"/assets/img/events/frame_valentine_anim.webp?v=355",nowruz:"/assets/img/events/frame_nowruz_anim.webp?v=355",christmas:"/assets/img/events/frame_christmas_anim.webp?v=355",chaharshanbe:"/assets/img/events/frame_chaharshanbe_anim.webp?v=355",sahara:"/assets/img/events/frame_sahara_anim.webp?v=355",doomsday:"/assets/img/events/frame_doomsday_anim.webp?v=355"});window.__V6_ASSETS.bgs=Object.assign({},window.__V6_ASSETS.bgs,{AUTUMN:"/assets/img/events/bg_autumn_anim.webp?v=355",STORM:"/assets/img/events/bg_storm_anim.webp?v=355",WINTER:"/assets/img/events/bg_winter_anim.webp?v=355",HALLOWEEN:"/assets/img/events/bg_halloween_anim.webp?v=355",YALDA:"/assets/img/events/bg_yalda_anim.webp?v=355",VALENTINE:"/assets/img/events/bg_valentine_anim.webp?v=355",NOWRUZ:"/assets/img/events/bg_nowruz_anim.webp?v=355",CHRISTMAS:"/assets/img/events/bg_christmas_anim.webp?v=355",CHAHARSHANBE:"/assets/img/events/bg_chaharshanbe_anim.webp?v=355",SAHARA:"/assets/img/events/bg_sahara_anim.webp?v=355",DOOMSDAY:"/assets/img/events/bg_doomsday_anim.webp?v=355",NORMANDY:"/assets/img/events/bg_normandy_anim.webp?v=355"});window.__V6_ASSETS.logos=Object.assign({},window.__V6_ASSETS.logos,{JP:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDIgMTIwIiB3aWR0aD0iMTAyIiBoZWlnaHQ9IjEyMCI+PGRlZnM+PGNsaXBQYXRoIGlkPSJqcFNoaWVsZENsaXAiPjxwYXRoIGQ9Ik0gNTEgNiBMIDk0IDI0IEwgODQgODQgTCA1MSAxMTMgTCAxOCA4NCBMIDggMjQgWiIvPjwvY2xpcFBhdGg+PHJhZGlhbEdyYWRpZW50IGlkPSJqcFBhcGVyIiBjeD0iNDYlIiBjeT0iNDIlIiByPSI2OCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmZkZjUiLz48c3RvcCBvZmZzZXQ9IjYyJSIgc3RvcC1jb2xvcj0iI2ViZTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2M5YmVhNiIvPjwvcmFkaWFsR3JhZGllbnQ+PHJhZGlhbEdyYWRpZW50IGlkPSJqcFN1biIgY3g9IjM4JSIgY3k9IjM0JSIgcj0iNjglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZGUyNDM0Ii8+PHN0b3Agb2Zmc2V0PSI1OCUiIHN0b3AtY29sb3I9IiNhYjExMWUiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2OTA2MGUiLz48L3JhZGlhbEdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ianBSaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjM2UyZDFlIi8+PHN0b3Agb2Zmc2V0PSI1MCUiIHN0b3AtY29sb3I9IiMxOTEzMGQiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyYjFmMTQiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ianBHbG9zcyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iLjIyIi8+PHN0b3Agb2Zmc2V0PSI1MiUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzAwMDAwMCIgc3RvcC1vcGFjaXR5PSIuMjQiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNIDUxIDMgTCA5OCAyMiBMIDg3IDg2IEwgNTEgMTE3IEwgMTUgODYgTCA0IDIyIFoiIGZpbGw9InVybCgjanBSaW0pIiBzdHJva2U9IiMwOTA3MDUiIHN0cm9rZS13aWR0aD0iMS44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2pwU2hpZWxkQ2xpcCkiPjxyZWN0IHdpZHRoPSIxMDIiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2pwUGFwZXIpIi8+PHBhdGggZD0iTSA1MSA1NCBMIDE0MC42IDQ1LjIgTCAxNDAuNiA2Mi44IFogTSA1MSA1NCBMIDEzNy4xIDgwLjIgTCAxMzAuNCA5Ni40IFogTSA1MSA1NCBMIDEyMC41IDExMS4xIEwgMTA4LjEgMTIzLjUgWiBNIDUxIDU0IEwgOTMuNCAxMzMuNCBMIDc3LjIgMTQwLjEgWiBNIDUxIDU0IEwgNTkuOCAxNDMuNiBMIDQyLjIgMTQzLjYgWiBNIDUxIDU0IEwgMjQuOCAxNDAuMSBMIDguNiAxMzMuNCBaIE0gNTEgNTQgTCAtNi4xIDEyMy41IEwgLTE4LjUgMTExLjEgWiBNIDUxIDU0IEwgLTI4LjQgOTYuNCBMIC0zNS4xIDgwLjIgWiBNIDUxIDU0IEwgLTM4LjYgNjIuOCBMIC0zOC42IDQ1LjIgWiBNIDUxIDU0IEwgLTM1LjEgMjcuOCBMIC0yOC40IDExLjYgWiBNIDUxIDU0IEwgLTE4LjUgLTMuMSBMIC02LjEgLTE1LjUgWiBNIDUxIDU0IEwgOC42IC0yNS40IEwgMjQuOCAtMzIuMSBaIE0gNTEgNTQgTCA0Mi4yIC0zNS42IEwgNTkuOCAtMzUuNiBaIE0gNTEgNTQgTCA3Ny4yIC0zMi4xIEwgOTMuNCAtMjUuNCBaIE0gNTEgNTQgTCAxMDguMSAtMTUuNSBMIDEyMC41IC0zLjEgWiBNIDUxIDU0IEwgMTMwLjQgMTEuNiBMIDEzNy4xIDI3LjggWiIgZmlsbD0idXJsKCNqcFN1bikiLz48Y2lyY2xlIGN4PSI1MSIgY3k9IjU0IiByPSIyMC41IiBmaWxsPSJ1cmwoI2pwU3VuKSIgc3Ryb2tlPSIjNTgwODBmIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxjaXJjbGUgY3g9IjUxIiBjeT0iNTQiIHI9IjE4IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZjdhODQiIHN0cm9rZS13aWR0aD0iLjYiIG9wYWNpdHk9Ii4zMiIvPjxyZWN0IHdpZHRoPSIxMDIiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2pwR2xvc3MpIi8+PC9nPjxwYXRoIGQ9Ik0gNTEgOC41IEwgOTEuNSAyNS41IEwgODIgODIuNSBMIDUxIDExMCBMIDIwIDgyLjUgTCAxMC41IDI1LjUgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMjIxNzBlIiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWRhc2hhcnJheT0iMy41IDIuNCIgb3BhY2l0eT0iLjgyIi8+PHBhdGggZD0iTSA1MSA2IEwgOTQgMjQgTCA4NCA4NCBMIDUxIDExMyBMIDE4IDg0IEwgOCAyNCBaIiBmaWxsPSJub25lIiBzdHJva2U9IiNkOWM2OWUiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIuNyIvPjwvc3ZnPg=="});}
window.__V6_SKN={"supply_atk":"تدارکات رزمی","morale_def":"روحیه و بسیج","ambush_atk":"کمین و ردیابی","recon_def":"دیده‌بانی","jungle_atk":"جنگ جنگلی","flak_def":"پدافند سنگر","ger_inf_atk":"تهاجم پیاده","ger_inf_def":"دیده‌بان جبهه","jpn_atk":"روح بوشیدو","winter_def":"دفاع زمستانی","tank_atk":"بلیتزکریگ زرهی","tank_def":"بقای زرهی","wave_atk":"یورش گسترده","fort_def":"دژ آهنین","sov_inf_atk":"موج سرخ","sov_inf_def":"شناسایی جبهه","rifle_atk":"تیراندازی دقیق","victory_def":"فرماندهی پیروزی","arty_atk":"کوبش توپخانه","arty_def":"ضدتانک","allies_inf_atk":"هجوم متفقین","allies_inf_def":"دیده‌بان متفقین","charge_atk":"یورش سریع","bazooka_def":"شکارچی تانک","air_dogfight_atk":"نبرد هوایی","air_bomber_atk":"بمباران راهبردی","air_radar_def":"سپر راداری","air_escort_def":"اسکورت هوایی","naval_fleet_atk":"آتش ناوگان","naval_carrier_atk":"حمله ناو هواپیمابر","naval_sub_def":"شکار زیردریایی","naval_armor_def":"زره دریایی","para_atk":"یورش چتربازان","para_drop_def":"عملیات هوابرد"};
const GENERALS=[{"id":"rommel","name":"اروین رومل","nick":"روباه صحرا","country":"DE","logo":"DE","bg":"DE","rarity":"legendary","spec":"land","ovr":84,"st":{"str":94,"def":88,"atk":97,"spd":96},"p":"8m2ux68m","sk":[["tank_atk","+10%"],["ger_inf_atk","+9%"],["fort_def","+8%"]]},{"id":"guderian","name":"هاینتس گودریان","nick":"پدر بلیتزکریگ","country":"DE","logo":"DE","bg":"DE","rarity":"legendary","spec":"land","ovr":84,"st":{"str":92,"def":85,"atk":98,"spd":97},"p":"mzwsrtmz","sk":[["tank_atk","+10%"],["tank_def","+9%"],["victory_def","+7%"]]},{"id":"manstein","name":"اریش فون مانشتاین","nick":"مغز متفکر","country":"DE","logo":"DE","bg":"DE","rarity":"legendary","spec":"land","ovr":84,"st":{"str":98,"def":92,"atk":94,"spd":90},"p":"10p4qk10","sk":[["tank_atk","+10%"],["arty_atk","+9%"],["ger_inf_def","+7%"]]},{"id":"rundstedt","name":"گرد فون روندشتت","nick":"سردار کهنه‌کار","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"land","ovr":79,"st":{"str":91,"def":92,"atk":86,"spd":82},"p":"kckltwkc","sk":[["ger_inf_def","+6%"],["fort_def","+5%"]]},{"id":"model","name":"والتر مدل","nick":"آتش‌نشان جبهه","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"land","ovr":79,"st":{"str":87,"def":95,"atk":84,"spd":85},"p":"kicoetki","sk":[["fort_def","+6%"],["arty_def","+5%"]]},{"id":"kesselring","name":"آلبرت کسلرینگ","nick":"عقاب جنوب","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"air","ovr":79,"st":{"str":89,"def":90,"atk":87,"spd":88},"p":"stsdebst","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+5%"]]},{"id":"bock","name":"فدور فون بوک","nick":"مشت آهنین","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":74,"st":{"str":82,"def":80,"atk":86,"spd":81},"p":"57gkjt57","sk":[["ger_inf_atk","+6%"],["wave_atk","+5%"]]},{"id":"student","name":"کورت اشتودنت","nick":"فرمانده چتربازان","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":74,"st":{"str":84,"def":78,"atk":85,"spd":89},"p":"u8c9wou8","sk":[["para_atk","+8%"],["para_drop_def","+8%"]]},{"id":"paulus","name":"فریدریش پائولوس","nick":"فرمانده ارتش ششم","country":"DE","logo":"DE","bg":"DE","rarity":"common","spec":"land","ovr":70,"st":{"str":79,"def":77,"atk":74,"spd":73},"p":"ncbwwync","sk":[["ger_inf_def","+4%"]]},{"id":"zhukov","name":"گئورگی ژوکوف","nick":"مارشال پیروزی","country":"SU","logo":"SU","bg":"SU","rarity":"legendary","spec":"land","ovr":84,"st":{"str":95,"def":94,"atk":96,"spd":91},"p":"ba8ke1ba","sk":[["sov_inf_atk","+10%"],["arty_atk","+9%"],["victory_def","+7%"]]},{"id":"rokossovsky","name":"کنستانتین روکوسوفسکی","nick":"شمشیر شرق","country":"SU","logo":"SU","bg":"SU","rarity":"legendary","spec":"land","ovr":84,"st":{"str":94,"def":91,"atk":93,"spd":94},"p":"9bh2ff9b","sk":[["tank_atk","+10%"],["sov_inf_def","+9%"],["winter_def","+7%"]]},{"id":"konev","name":"ایوان کونیف","nick":"کوبنده برلین","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":79,"st":{"str":89,"def":86,"atk":93,"spd":90},"p":"oa9hu6oa","sk":[["arty_atk","+6%"],["tank_atk","+5%"]]},{"id":"chuikov","name":"واسیلی چویکوف","nick":"دژ استالینگراد","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":79,"st":{"str":87,"def":96,"atk":86,"spd":82},"p":"y07a8fy0","sk":[["fort_def","+6%"],["sov_inf_atk","+5%"]]},{"id":"vasilevsky","name":"الکساندر واسیلوسکی","nick":"طراح کل ستاد","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":79,"st":{"str":94,"def":88,"atk":85,"spd":86},"p":"hiiikthi","sk":[["supply_atk","+6%"],["sov_inf_def","+5%"]]},{"id":"timoshenko","name":"سمیون تیموشنکو","nick":"مارشال سرخ","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":74,"st":{"str":82,"def":84,"atk":83,"spd":80},"p":"2umll2um","sk":[["wave_atk","+5%"],["winter_def","+5%"]]},{"id":"vatutin","name":"نیکولای واتوتین","nick":"فرمانده کورسک","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":74,"st":{"str":85,"def":82,"atk":86,"spd":85},"p":"bc8s4nbc","sk":[["tank_def","+5%"],["arty_def","+5%"]]},{"id":"chernyakhovsky","name":"ایوان چرنیاخوفسکی","nick":"جوان‌ترین ژنرال","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":74,"st":{"str":81,"def":79,"atk":85,"spd":88},"p":"le7g27le","sk":[["charge_atk","+5%"],["tank_atk","+5%"]]},{"id":"tolbukhin","name":"فئودور تولبوخین","nick":"آزادکننده بالکان","country":"SU","logo":"SU","bg":"SU","rarity":"common","spec":"land","ovr":70,"st":{"str":78,"def":79,"atk":76,"spd":75},"p":"mumgc1mu","sk":[["sov_inf_def","+4%"]]},{"id":"patton","name":"جورج پاتون","nick":"خون و شجاعت","country":"US","logo":"US","bg":"US","rarity":"legendary","spec":"land","ovr":84,"st":{"str":89,"def":84,"atk":98,"spd":98},"p":"pfxn4zpf","sk":[["tank_atk","+10%"],["allies_inf_atk","+9%"],["charge_atk","+8%"]]},{"id":"eisenhower","name":"دوایت آیزنهاور","nick":"فرمانده کل متفقین","country":"US","logo":"US","bg":"US","rarity":"legendary","spec":"land","ovr":84,"st":{"str":98,"def":92,"atk":90,"spd":90},"p":"pmancepm","sk":[["victory_def","+10%"],["supply_atk","+9%"],["allies_inf_def","+7%"]]},{"id":"macarthur","name":"داگلاس مک‌آرتور","nick":"سردار اقیانوس آرام","country":"US","logo":"US","bg":"US","rarity":"legendary","spec":"naval","ovr":83,"st":{"str":93,"def":88,"atk":94,"spd":92},"p":"a4ha6ea4","sk":[["naval_fleet_atk","+9%"],["naval_carrier_atk","+9%"],["naval_armor_def","+7%"]]},{"id":"bradley","name":"عمر بردلی","nick":"ژنرال سربازان","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":79,"st":{"str":91,"def":90,"atk":88,"spd":86},"p":"e8e04ke8","sk":[["allies_inf_atk","+6%"],["allies_inf_def","+5%"]]},{"id":"marshall","name":"جورج مارشال","nick":"معمار پیروزی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":79,"st":{"str":95,"def":87,"atk":83,"spd":85},"p":"lolhb3lo","sk":[["supply_atk","+6%"],["victory_def","+6%"]]},{"id":"arnold","name":"هپ آرنولد","nick":"پدر نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"air","ovr":79,"st":{"str":90,"def":84,"atk":92,"spd":94},"p":"aq3iydaq","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"clark","name":"مارک کلارک","nick":"فاتح رم","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":74,"st":{"str":82,"def":81,"atk":84,"spd":82},"p":"is1ci6is","sk":[["rifle_atk","+5%"],["allies_inf_def","+5%"]]},{"id":"stilwell","name":"جوزف استیلول","nick":"جو سرکه","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":74,"st":{"str":80,"def":83,"atk":81,"spd":80},"p":"gvzzwcgv","sk":[["jungle_atk","+6%"],["ambush_atk","+5%"]]},{"id":"ridgway","name":"متیو ریجوی","nick":"فرمانده هوابرد","country":"US","logo":"US","bg":"US","rarity":"common","spec":"land","ovr":70,"st":{"str":79,"def":78,"atk":80,"spd":84},"p":"xqzy3qxq","sk":[["para_atk","+7%"],["para_drop_def","+6%"]]},{"id":"montgomery","name":"برنارد مونتگومری","nick":"فاتح العلمین","country":"UK","logo":"UK","bg":"UK","rarity":"legendary","spec":"land","ovr":84,"st":{"str":95,"def":96,"atk":91,"spd":88},"p":"6qvkkt6q","sk":[["tank_def","+10%"],["arty_atk","+9%"],["victory_def","+7%"]]},{"id":"slim","name":"ویلیام اسلیم","nick":"سردار برمه","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"land","ovr":79,"st":{"str":92,"def":90,"atk":89,"spd":88},"p":"87csco87","sk":[["jungle_atk","+6%"],["supply_atk","+5%"]]},{"id":"alexander","name":"هارولد الکساندر","nick":"فرمانده مدیترانه","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"land","ovr":79,"st":{"str":90,"def":89,"atk":86,"spd":86},"p":"qiqzvqqi","sk":[["allies_inf_def","+6%"],["fort_def","+6%"]]},{"id":"auchinleck","name":"کلود اوچینلک","nick":"شیر صحرا","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":74,"st":{"str":84,"def":87,"atk":82,"spd":80},"p":"iwkmstiw","sk":[["fort_def","+5%"],["arty_def","+5%"]]},{"id":"wavell","name":"آرچیبالد ویول","nick":"استراتژیست خاورمیانه","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":74,"st":{"str":86,"def":84,"atk":81,"spd":79},"p":"box8n1bo","sk":[["recon_def","+6%"],["allies_inf_def","+5%"]]},{"id":"wingate","name":"اورد وینگیت","nick":"شبح چریکی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":74,"st":{"str":84,"def":77,"atk":88,"spd":90},"p":"m7oo2cm7","sk":[["jungle_atk","+6%"],["ambush_atk","+5%"]]},{"id":"blamey","name":"توماس بلیمی","nick":"مارشال استرالیا","country":"AU","logo":"AU","bg":"AU","rarity":"rare","spec":"land","ovr":74,"st":{"str":82,"def":82,"atk":80,"spd":79},"p":"18c85p18","sk":[["wave_atk","+5%"],["fort_def","+5%"]]},{"id":"crerar","name":"هری کررار","nick":"سردار کانادا","country":"CA","logo":"CA","bg":"CA","rarity":"rare","spec":"land","ovr":74,"st":{"str":83,"def":82,"atk":83,"spd":80},"p":"usikatus","sk":[["arty_atk","+5%"],["winter_def","+5%"]]},{"id":"alanbrooke","name":"آلن بروک","nick":"رئیس ستاد امپراتوری","country":"UK","logo":"UK","bg":"UK","rarity":"common","spec":"land","ovr":70,"st":{"str":84,"def":78,"atk":74,"spd":75},"p":"9d9qaz9d","sk":[["supply_atk","+4%"]]},{"id":"morshead","name":"لزلی مورسهد","nick":"مدافع طبرق","country":"AU","logo":"AU","bg":"AU","rarity":"common","spec":"land","ovr":70,"st":{"str":76,"def":83,"atk":75,"spd":74},"p":"ickpkiic","sk":[["fort_def","+3%"]]},{"id":"cariappa","name":"کی. ام. کاریاپا","nick":"ژنرال ارتش هند","country":"IN","logo":"IN","bg":"IN","rarity":"common","spec":"land","ovr":70,"st":{"str":78,"def":77,"atk":75,"spd":77},"p":"pzx223pz","sk":[["jungle_atk","+3%"]]},{"id":"yamashita","name":"تومویوکی یاماشیتا","nick":"ببر مالایا","country":"JP","logo":"JP","bg":"JP","rarity":"legendary","spec":"land","ovr":83,"st":{"str":92,"def":89,"atk":96,"spd":95},"p":"5o5vep5o","sk":[["jpn_atk","+9%"],["jungle_atk","+9%"],["bazooka_def","+7%"]]},{"id":"kuribayashi","name":"تادامیچی کوریبایاشی","nick":"مدافع ایووجیما","country":"JP","logo":"JP","bg":"JP","rarity":"epic","spec":"land","ovr":79,"st":{"str":90,"def":97,"atk":84,"spd":80},"p":"3e5krj3e","sk":[["fort_def","+6%"],["ambush_atk","+6%"]]},{"id":"terauchi","name":"هیساایچی ترائوچی","nick":"مارشال جنوب","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":74,"st":{"str":83,"def":81,"atk":83,"spd":81},"p":"fto3vtft","sk":[["jpn_atk","+5%"],["supply_atk","+5%"]]},{"id":"imamura","name":"هیتوشی ایمامورا","nick":"فرمانده جزایر","country":"JP","logo":"JP","bg":"JP","rarity":"common","spec":"naval","ovr":70,"st":{"str":78,"def":79,"atk":76,"spd":76},"p":"j4isbzj4","sk":[["naval_carrier_atk","+4%"]]},{"id":"degaulle","name":"شارل دوگل","nick":"نماد فرانسه آزاد","country":"FR","logo":"FR","bg":"FR","rarity":"legendary","spec":"land","ovr":83,"st":{"str":93,"def":89,"atk":92,"spd":91},"p":"4bhj624b","sk":[["tank_atk","+9%"],["morale_def","+9%"],["victory_def","+7%"]]},{"id":"leclerc","name":"فیلیپ لوکلرک","nick":"آزادکننده پاریس","country":"FR","logo":"FR","bg":"FR","rarity":"epic","spec":"land","ovr":79,"st":{"str":86,"def":84,"atk":91,"spd":93},"p":"t3ftujt3","sk":[["tank_atk","+6%"],["charge_atk","+6%"]]},{"id":"juin","name":"آلفونس ژوئن","nick":"شکارچی کوهستان","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":74,"st":{"str":85,"def":83,"atk":83,"spd":82},"p":"79xu8k79","sk":[["rifle_atk","+5%"],["fort_def","+5%"]]},{"id":"delattre","name":"ژان دو لاتر","nick":"فرمانده ارتش اول","country":"FR","logo":"FR","bg":"FR","rarity":"common","spec":"land","ovr":70,"st":{"str":79,"def":78,"atk":79,"spd":77},"p":"vjik3tvj","sk":[["wave_atk","+3%"]]},{"id":"messe","name":"جووانی مسه","nick":"بهترین سردار ایتالیا","country":"IT","logo":"IT","bg":"IT","rarity":"epic","spec":"land","ovr":79,"st":{"str":88,"def":89,"atk":86,"spd":85},"p":"9yirs9yi","sk":[["tank_def","+6%"],["fort_def","+5%"]]},{"id":"graziani","name":"رودولفو گراتزیانی","nick":"فرمانده لیبی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":74,"st":{"str":80,"def":79,"atk":84,"spd":82},"p":"96ea4796","sk":[["wave_atk","+6%"],["arty_def","+5%"]]},{"id":"badoglio","name":"پیترو بادولیو","nick":"مارشال ایتالیا","country":"IT","logo":"IT","bg":"IT","rarity":"common","spec":"land","ovr":70,"st":{"str":77,"def":76,"atk":74,"spd":72},"p":"u8jawyu8","sk":[["arty_def","+3%"]]},{"id":"rommel_autumn","baseId":"rommel","name":"اروین رومل","nick":"سردار خزان آردن","country":"DE","logo":"DE","bg":"AUTUMN","rarity":"legendary","theme":"autumn","season":"autumn","spec":"land","ovr":83,"st":{"str":95,"def":90,"atk":98,"spd":97},"p":"8m2ux68m","sk":[["tank_atk","+13%"],["ger_inf_atk","+12%"],["ambush_atk","+11%"]]},{"id":"zhukov_autumn","baseId":"zhukov","name":"گئورگی ژوکوف","nick":"توفان سرخ پاییز","country":"SU","logo":"SU","bg":"AUTUMN","rarity":"legendary","theme":"autumn","season":"autumn","spec":"land","ovr":83,"st":{"str":96,"def":95,"atk":97,"spd":92},"p":"ba8ke1ba","sk":[["sov_inf_atk","+14%"],["arty_atk","+12%"],["victory_def","+11%"]]},{"id":"patton_autumn","baseId":"patton","name":"جورج پاتون","nick":"یورش برگ‌ریزان","country":"US","logo":"US","bg":"AUTUMN","rarity":"legendary","theme":"autumn","season":"autumn","spec":"land","ovr":84,"st":{"str":93,"def":89,"atk":98,"spd":96},"p":"pfxn4zpf","sk":[["tank_atk","+14%"],["charge_atk","+12%"],["allies_inf_atk","+11%"]]},{"id":"montgomery_autumn","baseId":"montgomery","name":"برنارد مونتگومری","nick":"نگهبان خزان","country":"UK","logo":"UK","bg":"AUTUMN","rarity":"legendary","theme":"autumn","season":"autumn","spec":"land","ovr":83,"st":{"str":95,"def":96,"atk":93,"spd":91},"p":"6qvkkt6q","sk":[["tank_def","+14%"],["arty_atk","+12%"],["fort_def","+11%"]]},{"id":"guderian_winter","baseId":"guderian","name":"هاینتس گودریان","nick":"طوفان یخِ مسکو","country":"DE","logo":"DE","bg":"WINTER","rarity":"legendary","theme":"winter","season":"winter","spec":"land","ovr":85,"st":{"str":94,"def":90,"atk":99,"spd":97},"p":"mzwsrtmz","sk":[["tank_atk","+14%"],["winter_def","+12%"],["victory_def","+11%"]]},{"id":"rokossovsky_winter","baseId":"rokossovsky","name":"کنستانتین روکوسوفسکی","nick":"شمشیر یخبندان شرق","country":"SU","logo":"SU","bg":"WINTER","rarity":"legendary","theme":"winter","season":"winter","spec":"land","ovr":84,"st":{"str":96,"def":94,"atk":95,"spd":95},"p":"9bh2ff9b","sk":[["winter_def","+14%"],["tank_atk","+12%"],["sov_inf_def","+11%"]]},{"id":"eisenhower_winter","baseId":"eisenhower","name":"دوایت آیزنهاور","nick":"سردار برف آردن","country":"US","logo":"US","bg":"WINTER","rarity":"legendary","theme":"winter","season":"winter","spec":"land","ovr":85,"st":{"str":99,"def":94,"atk":92,"spd":92},"p":"pmancepm","sk":[["victory_def","+14%"],["winter_def","+12%"],["supply_atk","+11%"]]},{"id":"manstein_winter","baseId":"manstein","name":"اریش فون مانشتاین","nick":"مارشال طوفان برف","country":"DE","logo":"DE","bg":"WINTER","rarity":"legendary","theme":"winter","season":"winter","spec":"land","ovr":83,"st":{"str":99,"def":94,"atk":96,"spd":92},"p":"10p4qk10","sk":[["tank_atk","+13%"],["arty_atk","+12%"],["winter_def","+11%"]]},{"id":"degaulle_yalda","baseId":"degaulle","name":"شارل دوگل","nick":"مشعل بلندترین شب","country":"FR","logo":"FR","bg":"YALDA","rarity":"legendary","theme":"yalda","season":"yalda","spec":"land","ovr":84,"st":{"str":96,"def":93,"atk":95,"spd":94},"p":"4bhj624b","sk":[["victory_def","+14%"],["tank_atk","+12%"],["morale_def","+11%"]]},{"id":"chuikov_yalda","baseId":"chuikov","name":"واسیلی چویکوف","nick":"سنگربان شب یلدا","country":"SU","logo":"SU","bg":"YALDA","rarity":"legendary","theme":"yalda","season":"yalda","spec":"land","ovr":85,"st":{"str":93,"def":99,"atk":92,"spd":89},"p":"y07a8fy0","sk":[["fort_def","+14%"],["morale_def","+12%"],["sov_inf_atk","+11%"]]},{"id":"bradley_yalda","baseId":"bradley","name":"عمر بردلی","nick":"ستارهٔ شب چله","country":"US","logo":"US","bg":"YALDA","rarity":"legendary","theme":"yalda","season":"yalda","spec":"land","ovr":84,"st":{"str":95,"def":94,"atk":93,"spd":91},"p":"e8e04ke8","sk":[["allies_inf_atk","+14%"],["allies_inf_def","+12%"],["morale_def","+11%"]]},{"id":"slim_yalda","baseId":"slim","name":"ویلیام اسلیم","nick":"نگهبان انار سرخ","country":"UK","logo":"UK","bg":"YALDA","rarity":"legendary","theme":"yalda","season":"yalda","spec":"land","ovr":85,"st":{"str":96,"def":94,"atk":93,"spd":91},"p":"87csco87","sk":[["supply_atk","+14%"],["morale_def","+12%"],["jungle_atk","+11%"]]},{"id":"arnold_christmas","baseId":"arnold","name":"هپ آرنولد","nick":"ستارهٔ آسمان کریسمس","country":"US","logo":"US","bg":"CHRISTMAS","rarity":"legendary","theme":"christmas","season":"christmas","spec":"air","ovr":85,"st":{"str":96,"def":91,"atk":97,"spd":98},"p":"aq3iydaq","sk":[["air_bomber_atk","+14%"],["air_dogfight_atk","+12%"],["air_escort_def","+11%"]]},{"id":"kesselring_christmas","baseId":"kesselring","name":"آلبرت کسلرینگ","nick":"عقاب شب برفی","country":"DE","logo":"DE","bg":"CHRISTMAS","rarity":"legendary","theme":"christmas","season":"christmas","spec":"air","ovr":83,"st":{"str":95,"def":96,"atk":94,"spd":94},"p":"stsdebst","sk":[["air_dogfight_atk","+14%"],["air_bomber_atk","+12%"],["air_radar_def","+11%"]]},{"id":"crerar_christmas","baseId":"crerar","name":"هری کررار","nick":"نگهبان کاج‌های شمال","country":"CA","logo":"CA","bg":"CA","rarity":"legendary","theme":"christmas","season":"christmas","spec":"land","ovr":84,"st":{"str":94,"def":93,"atk":95,"spd":91},"p":"usikatus","sk":[["arty_atk","+14%"],["winter_def","+12%"],["fort_def","+11%"]]},{"id":"timoshenko_christmas","baseId":"timoshenko","name":"سمیون تیموشنکو","nick":"مارشال شب نور","country":"SU","logo":"SU","bg":"CHRISTMAS","rarity":"legendary","theme":"christmas","season":"christmas","spec":"land","ovr":84,"st":{"str":93,"def":95,"atk":95,"spd":91},"p":"2umll2um","sk":[["wave_atk","+14%"],["winter_def","+12%"],["victory_def","+11%"]]},{"id":"rommel_doomsday","baseId":"rommel","name":"اروین رومل","nick":"ارباب زرهی روز قیامت","country":"DE","logo":"DE","bg":"DOOMSDAY","rarity":"legendary","theme":"doomsday","season":"doomsday","spec":"land","ovr":85,"st":{"str":97,"def":93,"atk":99,"spd":97},"p":"8m2ux68m","sk":[["tank_atk","+15%"],["charge_atk","+13%"],["fort_def","+12%"]]},{"id":"guderian_doomsday","baseId":"guderian","name":"هاینتس گودریان","nick":"طوفان زمردین بلیتزکریگ","country":"DE","logo":"DE","bg":"DOOMSDAY","rarity":"legendary","theme":"doomsday","season":"doomsday","spec":"land","ovr":85,"st":{"str":97,"def":94,"atk":99,"spd":96},"p":"mzwsrtmz","sk":[["tank_atk","+15%"],["tank_def","+13%"],["ger_inf_atk","+12%"]]},{"id":"zhukov_doomsday","baseId":"zhukov","name":"گئورگی ژوکوف","nick":"مارشالِ نبرد نهایی","country":"SU","logo":"SU","bg":"DOOMSDAY","rarity":"legendary","theme":"doomsday","season":"doomsday","spec":"land","ovr":85,"st":{"str":98,"def":95,"atk":98,"spd":93},"p":"ba8ke1ba","sk":[["wave_atk","+15%"],["arty_atk","+13%"],["sov_inf_atk","+12%"]]},{"id":"eisenhower_doomsday","baseId":"eisenhower","name":"دوایت آیزنهاور","nick":"فرماندهٔ کلِ ائتلاف قیامت","country":"US","logo":"US","bg":"DOOMSDAY","rarity":"legendary","theme":"doomsday","season":"doomsday","spec":"land","ovr":85,"st":{"str":96,"def":97,"atk":95,"spd":95},"p":"pmancepm","sk":[["victory_def","+15%"],["allies_inf_atk","+13%"],["supply_atk","+12%"]]},{"id":"sturm","name":"کنراد اشتورم","nick":"فصل ۲ · طوفان آهنین","country":"DE","logo":"DE","bg":"STORM","rarity":"legendary","theme":"storm","season":"storm","bpOnly":true,"spec":"land","ovr":85,"st":{"str":96,"def":94,"atk":99,"spd":96},"p":"kckltwkc","sk":[["tank_atk","+15%"],["charge_atk","+13%"],["winter_def","+12%"]]},{"id":"hodges","name":"کورتنی هاجز","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_hodges","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"krueger","name":"والتر کروگر","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_krueger","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"eichelberger","name":"رابرت آیکلبرگر","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_eichelberger","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"truscott","name":"لوسیان تراسکات","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_truscott","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"patch","name":"الکساندر پچ","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_patch","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"wainwright","name":"جاناتان وینرایت","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_wainwright","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"fredendall","name":"لوید فردندال","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_fredendall","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"devers","name":"جیکوب دیورز","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_devers","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"collins","name":"جوزف لاوتون کالینز","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_collins","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"taylor","name":"مکسول تیلور","nick":"فرمانده لشکر ۱۰۱ هوابرد","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_taylor","sk":[["para_atk","+8%"],["para_drop_def","+7%"]]},{"id":"gavin","name":"جیمز گاوین","nick":"فرمانده لشکر ۸۲ هوابرد","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_gavin","sk":[["para_atk","+8%"],["para_drop_def","+7%"]]},{"id":"mcauliffe","name":"آنتونی مک‌آلیف","nick":"فرمانده نیروی زمینی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_mcauliffe","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"spaatz","name":"کارل اسپاتز","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_spaatz","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"doolittle","name":"جیمی دولیتل","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_doolittle","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"lemay","name":"کورتیس لمه‌یی","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_lemay","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"chennault","name":"کلر شنولت","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_chennault","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"eaker","name":"آیرا ایکر","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_eaker","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"kenney","name":"جرج کنی","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_kenney","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"bong","name":"ریچارد بونگ","nick":"فرمانده نیروی هوایی","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_bong","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"nimitz","name":"چستر نیمیتز","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"legendary","spec":"naval","ovr":83,"st":{"str":91,"def":91,"atk":93,"spd":91},"p":"v121_nimitz","sk":[["naval_fleet_atk","+9%"],["naval_carrier_atk","+9%"],["naval_armor_def","+7%"]]},{"id":"halsey","name":"ویلیام هالسی","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_halsey","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"spruance","name":"ریموند اسپروانس","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_spruance","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"king","name":"ارنست کینگ","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"legendary","spec":"naval","ovr":83,"st":{"str":91,"def":91,"atk":93,"spd":91},"p":"v121_king","sk":[["naval_carrier_atk","+9%"],["naval_fleet_atk","+9%"],["naval_sub_def","+7%"]]},{"id":"kinkaid","name":"توماس کینکید","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_kinkaid","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+5%"]]},{"id":"fletcher","name":"فرانک جک فلچر","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_fletcher","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"mitscher","name":"مارک میچر","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_mitscher","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+5%"]]},{"id":"burke","name":"آرلی برک","nick":"دریادار ناوگان","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_burke","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"hobby","name":"اووِتا کالپ هابی","nick":"فرمانده برجسته جنگ جهانی دوم","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_hobby","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"cochran","name":"ژاکلین کاکرن","nick":"فرمانده برجسته جنگ جهانی دوم","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_cochran","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"hancock","name":"جوی برایت هنکاک","nick":"فرمانده برجسته جنگ جهانی دوم","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_hancock","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"love","name":"نانسی هارکنس لاو","nick":"فرمانده برجسته جنگ جهانی دوم","country":"US","logo":"US","bg":"US","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_love","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"oconnor","name":"ریچارد اوکانر","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_oconnor","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"dempsey","name":"مایلز دمپسی","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_dempsey","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"leese","name":"الیور لیس","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_leese","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"dill","name":"جان دیل","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_dill","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"scobie","name":"رونالد اسکوبی","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_scobie","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"percival","name":"آرتور پرسیوال","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_percival","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"horrocks","name":"برایان هورکس","nick":"فرمانده نیروی زمینی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_horrocks","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"dowding","name":"هیو داودینگ","nick":"فرمانده نیروی هوایی","country":"UK","logo":"UK","bg":"UK","rarity":"legendary","spec":"air","ovr":83,"st":{"str":91,"def":91,"atk":93,"spd":93},"p":"v121_dowding","sk":[["air_bomber_atk","+9%"],["air_dogfight_atk","+9%"],["air_escort_def","+7%"]]},{"id":"harris","name":"آرتور هریس","nick":"فرمانده نیروی هوایی","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_harris","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"tedder","name":"آرتور تدر","nick":"فرمانده نیروی هوایی","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_tedder","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"leigh_mallory","name":"ترافورد لی-مالوری","nick":"فرمانده نیروی هوایی","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_leigh_mallory","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"portal","name":"چارلز پورتال","nick":"فرمانده نیروی هوایی","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_portal","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"bader","name":"داگلاس بادر","nick":"فرمانده نیروی هوایی","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_bader","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"cunningham","name":"اندرو کانینگهام","nick":"دریادار ناوگان","country":"UK","logo":"UK","bg":"UK","rarity":"legendary","spec":"naval","ovr":83,"st":{"str":91,"def":91,"atk":93,"spd":91},"p":"v121_cunningham","sk":[["naval_carrier_atk","+9%"],["naval_fleet_atk","+9%"],["naval_sub_def","+7%"]]},{"id":"ramsay","name":"برترام رمزی","nick":"دریادار ناوگان","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_ramsay","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"fraser","name":"بروس فریزر","nick":"دریادار ناوگان","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_fraser","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"somerville","name":"جیمز سامرویل","nick":"دریادار ناوگان","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_somerville","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"vian","name":"فیلیپ ویان","nick":"دریادار ناوگان","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_vian","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"pound","name":"دادلی پاوند","nick":"دریادار ناوگان","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_pound","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"wake","name":"نانسی ویک","nick":"فرمانده برجسته جنگ جهانی دوم","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_wake","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"gower","name":"پائولین گاور","nick":"فرمانده برجسته جنگ جهانی دوم","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_gower","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"atkins","name":"ورا اتکینز","nick":"فرمانده برجسته جنگ جهانی دوم","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_atkins","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"knox","name":"جین ناکس","nick":"فرمانده برجسته جنگ جهانی دوم","country":"UK","logo":"UK","bg":"UK","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_knox","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"simonds","name":"گای سیموندز","nick":"فرمانده نیروی زمینی","country":"CA","logo":"CA","bg":"CA","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_simonds","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"freyberg","name":"برنارد فرایبرگ","nick":"فرمانده نیروی زمینی","country":"NZ","logo":"NZ","bg":"NZ","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_freyberg","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"park","name":"کیت پارک","nick":"فرمانده نیروی هوایی","country":"NZ","logo":"NZ","bg":"NZ","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_park","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"beurling","name":"جورج بیورلینگ","nick":"فرمانده نیروی هوایی","country":"CA","logo":"CA","bg":"CA","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_beurling","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"murray","name":"لئونارد موری","nick":"دریادار ناوگان","country":"CA","logo":"CA","bg":"CA","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_murray","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"jacollins","name":"جان کالینز","nick":"دریادار ناوگان","country":"AU","logo":"AU","bg":"AU","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_jacollins","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+5%"]]},{"id":"kennedy","name":"جوان کندی","nick":"فرمانده برجسته جنگ جهانی دوم","country":"CA","logo":"CA","bg":"CA","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_kennedy","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"irving","name":"سیبل ایروینگ","nick":"فرمانده برجسته جنگ جهانی دوم","country":"AU","logo":"AU","bg":"AU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_irving","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"malinovsky","name":"رودیون مالینوفسکی","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_malinovsky","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"govorov","name":"لئونید گوروف","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_govorov","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"bagramyan","name":"ایوان باگرامیان","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_bagramyan","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"yeryomenko","name":"آندری یرمنکو","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_yeryomenko","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"meretskov","name":"کیریل مرتسکوف","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_meretskov","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"rotmistrov","name":"پاول روتمیستروف","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_rotmistrov","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"petrov","name":"ایوان پتروف","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_petrov","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"voroshilov","name":"کلیمنت وروشیلوف","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_voroshilov","sk":[["sov_inf_atk","+6%"],["winter_def","+5%"]]},{"id":"budyonny","name":"سمیون بودیونی","nick":"فرمانده نیروی زمینی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_budyonny","sk":[["sov_inf_atk","+6%"],["winter_def","+6%"]]},{"id":"novikov","name":"الکساندر نوویکوف","nick":"فرمانده نیروی هوایی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_novikov","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"golovanov","name":"الکساندر گولوانوف","nick":"فرمانده نیروی هوایی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_golovanov","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+5%"]]},{"id":"kozhedub","name":"ایوان کوژدوب","nick":"فرمانده نیروی هوایی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_kozhedub","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"pokryshkin","name":"الکساندر پوکریشکین","nick":"فرمانده نیروی هوایی","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_pokryshkin","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"rudenko","name":"سرگئی رودنکو","nick":"فرمانده نیروی هوایی","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_rudenko","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"kuznetsov","name":"نیکولای کوزنتسوف","nick":"دریادار ناوگان","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_kuznetsov","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"oktyabrsky","name":"فیلیپ اوکتیابرسکی","nick":"دریادار ناوگان","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_oktyabrsky","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+5%"]]},{"id":"tributs","name":"ولادیمیر تریبوتس","nick":"دریادار ناوگان","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_tributs","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"golovko","name":"آرسنی گولوفکو","nick":"دریادار ناوگان","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_golovko","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+5%"]]},{"id":"isakov","name":"ایوان ایساکوف","nick":"دریادار ناوگان","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_isakov","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"raskova","name":"مارینا راسکووا","nick":"فرمانده برجسته جنگ جهانی دوم","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_raskova","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"litvyak","name":"لیدیا لیتویاک","nick":"فرمانده برجسته جنگ جهانی دوم","country":"SU","logo":"SU","bg":"SU","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_litvyak","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"pavlichenko","name":"لودمیلا پاولیچنکو","nick":"فرمانده برجسته جنگ جهانی دوم","country":"SU","logo":"SU","bg":"SU","rarity":"legendary","spec":"land","ovr":83,"st":{"str":91,"def":92,"atk":93,"spd":91},"p":"v121_pavlichenko","sk":[["sov_inf_atk","+9%"],["winter_def","+9%"],["wave_atk","+7%"]]},{"id":"bershanskaya","name":"یودوکیا برشانسکایا","nick":"فرمانده برجسته جنگ جهانی دوم","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_bershanskaya","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"oktyabrskaya","name":"ماریا اوکتیابرسکایا","nick":"فرمانده برجسته جنگ جهانی دوم","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_oktyabrskaya","sk":[["sov_inf_atk","+6%"],["winter_def","+5%"]]},{"id":"budanova","name":"کاتیا بودانوا","nick":"فرمانده برجسته جنگ جهانی دوم","country":"SU","logo":"SU","bg":"SU","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_budanova","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"hoth","name":"هرمان هوت","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_hoth","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"kleist","name":"اوالت فون کلایست","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_kleist","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"manteuffel","name":"هاسو فون مانتویفل","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_manteuffel","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"balck","name":"هرمان بالک","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_balck","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"leeb","name":"ویلهلم ریتر فون لیب","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_leeb","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"kuchler","name":"گئورگ فون کوشلر","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_kuchler","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"brauchitsch","name":"والتر فون براوخیچ","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_brauchitsch","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"witzleben","name":"اروین فون ویتسلبن","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_witzleben","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"jodl","name":"آلفرد یودل","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_jodl","sk":[["tank_atk","+6%"],["ger_inf_atk","+5%"]]},{"id":"keitel","name":"ویلهلم کایتل","nick":"فرمانده نیروی زمینی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_keitel","sk":[["tank_atk","+6%"],["ger_inf_atk","+6%"]]},{"id":"richthofen","name":"ولفرام فون ریشتهوفن","nick":"فرمانده نیروی هوایی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_richthofen","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"sperrle","name":"هوگو اشپرله","nick":"فرمانده نیروی هوایی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_sperrle","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+5%"]]},{"id":"galland","name":"آدولف گالاند","nick":"فرمانده نیروی هوایی","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_galland","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"hartmann","name":"اریش هارتمان","nick":"فرمانده نیروی هوایی","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_hartmann","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"greim","name":"روبرت ریتر فون گرایم","nick":"فرمانده نیروی هوایی","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_greim","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"donitz","name":"کارل دونیتس","nick":"دریادار ناوگان","country":"DE","logo":"DE","bg":"DE","rarity":"legendary","spec":"naval","ovr":83,"st":{"str":91,"def":91,"atk":93,"spd":91},"p":"v121_donitz","sk":[["naval_carrier_atk","+9%"],["naval_fleet_atk","+9%"],["naval_sub_def","+7%"]]},{"id":"raeder","name":"اریش ردر","nick":"دریادار ناوگان","country":"DE","logo":"DE","bg":"DE","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_raeder","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"lutjens","name":"گونتر لوتینس","nick":"دریادار ناوگان","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_lutjens","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"ciliax","name":"اوتو سیلیاکس","nick":"دریادار ناوگان","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_ciliax","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"marschall","name":"ویلهلم مارشال","nick":"دریادار ناوگان","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_marschall","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"reitsch","name":"هانا رایچ","nick":"فرمانده برجسته جنگ جهانی دوم","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_reitsch","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"stauffenberg_f","name":"ملیتا فون اشتاوفنبرگ","nick":"فرمانده برجسته جنگ جهانی دوم","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_stauffenberg_f","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+5%"]]},{"id":"uhse","name":"بئات اوزه","nick":"فرمانده برجسته جنگ جهانی دوم","country":"DE","logo":"DE","bg":"DE","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_uhse","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+5%"]]},{"id":"ushijima","name":"میتسورو اوشیجیما","nick":"فرمانده نیروی زمینی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_ushijima","sk":[["jpn_atk","+6%"],["jungle_atk","+6%"]]},{"id":"homma","name":"ماساهارو هوما","nick":"فرمانده نیروی زمینی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_homma","sk":[["jpn_atk","+6%"],["jungle_atk","+6%"]]},{"id":"iida","name":"شوجیرو آییدا","nick":"فرمانده نیروی زمینی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_iida","sk":[["jpn_atk","+6%"],["jungle_atk","+5%"]]},{"id":"mutaguchi","name":"رنیا موتاگوچی","nick":"فرمانده نیروی زمینی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_mutaguchi","sk":[["jpn_atk","+6%"],["jungle_atk","+5%"]]},{"id":"tojo","name":"هیدکی توجو","nick":"فرمانده نیروی زمینی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_tojo","sk":[["jpn_atk","+6%"],["jungle_atk","+6%"]]},{"id":"matsui","name":"ایوانه ماتسویی","nick":"فرمانده نیروی زمینی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_matsui","sk":[["jpn_atk","+6%"],["jungle_atk","+5%"]]},{"id":"fuchida","name":"میتسوئو فوچیدا","nick":"فرمانده نیروی هوایی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_fuchida","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"genda","name":"مینورو گندا","nick":"فرمانده نیروی هوایی","country":"JP","logo":"JP","bg":"JP","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_genda","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"sakai","name":"سابورو ساکای","nick":"فرمانده نیروی هوایی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_sakai","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+5%"]]},{"id":"onishi","name":"تاکیجیرو اونیشی","nick":"فرمانده نیروی هوایی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_onishi","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"nishizawa","name":"هیرویوشی نیشیزاوا","nick":"فرمانده نیروی هوایی","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_nishizawa","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"yamamoto","name":"ایسوروکو یاماموتو","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"legendary","spec":"naval","ovr":83,"st":{"str":91,"def":91,"atk":93,"spd":91},"p":"v121_yamamoto","sk":[["naval_fleet_atk","+9%"],["naval_carrier_atk","+9%"],["naval_armor_def","+7%"]]},{"id":"nagumo","name":"چوئیچی ناگومو","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_nagumo","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"ozawa","name":"جیسابورو اوزاوا","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_ozawa","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"kurita","name":"تاکئو کوریتا","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"epic","spec":"naval","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":87},"p":"v121_kurita","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"tanaka","name":"رایجو تاناکا","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_tanaka","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"takagi","name":"تاکئو تاکاگی","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_takagi","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"shimada","name":"شیگتارو شیمادا","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_shimada","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+5%"]]},{"id":"ito","name":"سئیچی ایتو","nick":"دریادار ناوگان","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_ito","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"kawashima","name":"یوشیکو کاواشیما","nick":"فرمانده برجسته جنگ جهانی دوم","country":"JP","logo":"JP","bg":"JP","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_kawashima","sk":[["jpn_atk","+6%"],["jungle_atk","+6%"]]},{"id":"cavallero","name":"اوگو کاوالرو","nick":"فرمانده نیروی زمینی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_cavallero","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"gariboldi","name":"ایتالو گاریبولدی","nick":"فرمانده نیروی زمینی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_gariboldi","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"bastico","name":"اتوره باستیکو","nick":"فرمانده نیروی زمینی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_bastico","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"bergonzoli","name":"آنیباله برگونتسولی","nick":"فرمانده نیروی زمینی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_bergonzoli","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"roatta","name":"ماریو روآتا","nick":"فرمانده نیروی زمینی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_roatta","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"biroli","name":"آلساندرو پیرتزیو بیرولی","nick":"فرمانده نیروی زمینی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_biroli","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"balbo","name":"ایتالو بالبو","nick":"فرمانده نیروی هوایی","country":"IT","logo":"IT","bg":"IT","rarity":"epic","spec":"air","ovr":80,"st":{"str":87,"def":87,"atk":89,"spd":89},"p":"v121_balbo","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"pricolo","name":"فرانچسکو پریکولو","nick":"فرمانده نیروی هوایی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_pricolo","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"fougier","name":"رینو کورسو فوجیه","nick":"فرمانده نیروی هوایی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_fougier","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+5%"]]},{"id":"lucchini","name":"فرانکو لوکینی","nick":"فرمانده نیروی هوایی","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_lucchini","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+5%"]]},{"id":"iachino","name":"آنجلو یاکینو","nick":"دریادار ناوگان","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_iachino","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"campioni","name":"اینیگو کامپیونی","nick":"دریادار ناوگان","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_campioni","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"bergamini","name":"کارلو برگامینی","nick":"دریادار ناوگان","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_bergamini","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"sansonetti","name":"لوئیجی سانسونتی","nick":"دریادار ناوگان","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_sansonetti","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"capponi","name":"کارلا کاپونی","nick":"فرمانده برجسته جنگ جهانی دوم","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_capponi","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"bandiera","name":"ایرما باندیرا","nick":"فرمانده برجسته جنگ جهانی دوم","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_bandiera","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"anselmi","name":"تینا آنسلمی","nick":"فرمانده برجسته جنگ جهانی دوم","country":"IT","logo":"IT","bg":"IT","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_anselmi","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"koenig","name":"ماری-پیر کونیگ","nick":"فرمانده نیروی زمینی","country":"FR","logo":"FR","bg":"FR","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_koenig","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"giraud","name":"آنری ژیرو","nick":"فرمانده نیروی زمینی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_giraud","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"weygand","name":"ماکسیم ویگان","nick":"فرمانده نیروی زمینی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_weygand","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"gamelin","name":"موریس گاملن","nick":"فرمانده نیروی زمینی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_gamelin","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"georges","name":"آلفونس ژرژ","nick":"فرمانده نیروی زمینی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_georges","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"billotte","name":"گاستون بیوت","nick":"فرمانده نیروی زمینی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_billotte","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"valin","name":"مارسیال والین","nick":"فرمانده نیروی هوایی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_valin","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"clostermann","name":"پیر کلوسترمان","nick":"فرمانده نیروی هوایی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_clostermann","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"vuillemin","name":"ژوزف ویو","nick":"فرمانده نیروی هوایی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_vuillemin","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+5%"]]},{"id":"albert","name":"مارسل آلبر","nick":"فرمانده نیروی هوایی","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_albert","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"darlan","name":"فرانسوا دارلان","nick":"دریادار ناوگان","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_darlan","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"dargenlieu","name":"ژرژ تیری دارژانلیو","nick":"دریادار ناوگان","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_dargenlieu","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+6%"]]},{"id":"muselier","name":"امیل موزلیک","nick":"دریادار ناوگان","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_muselier","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"laborde","name":"ژان دو لابورد","nick":"دریادار ناوگان","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_laborde","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"fourcade","name":"ماری-مادلن فورکاد","nick":"فرمانده برجسته جنگ جهانی دوم","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_fourcade","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"travers","name":"سوزان تراورس","nick":"فرمانده برجسته جنگ جهانی دوم","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_travers","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"anthonioz","name":"ژنویو دوگل-آنتونیوز","nick":"فرمانده برجسته جنگ جهانی دوم","country":"FR","logo":"FR","bg":"FR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_anthonioz","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"anders","name":"ولادیسلاو آندرس","nick":"فرمانده نیروی زمینی","country":"PL","logo":"PL","bg":"PL","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_anders","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"maczek","name":"استانیسلاو ماچک","nick":"فرمانده نیروی زمینی","country":"PL","logo":"PL","bg":"PL","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_maczek","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"sikorski","name":"ولادیسلاو سیکورسکی","nick":"فرمانده نیروی زمینی","country":"PL","logo":"PL","bg":"PL","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":89,"spd":87},"p":"v121_sikorski","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"urbanowicz","name":"ویتولد اوربانوویچ","nick":"فرمانده نیروی هوایی","country":"PL","logo":"PL","bg":"PL","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_urbanowicz","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+6%"]]},{"id":"unrug","name":"یوزف اونروگ","nick":"دریادار ناوگان","country":"PL","logo":"PL","bg":"PL","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_unrug","sk":[["naval_carrier_atk","+6%"],["naval_fleet_atk","+5%"]]},{"id":"skarbek","name":"کرایستینا اسکاربک","nick":"فرمانده برجسته جنگ جهانی دوم","country":"PL","logo":"PL","bg":"PL","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_skarbek","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"mannerheim","name":"کارل گوستاف امیل مانرهایم","nick":"فرمانده نیروی زمینی","country":"FI","logo":"FI","bg":"FI","rarity":"legendary","spec":"land","ovr":83,"st":{"str":91,"def":92,"atk":93,"spd":91},"p":"v121_mannerheim","sk":[["allies_inf_atk","+9%"],["rifle_atk","+9%"],["fort_def","+7%"]]},{"id":"heinrichs","name":"اکسل اریک هاینریکس","nick":"فرمانده نیروی زمینی","country":"FI","logo":"FI","bg":"FI","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_heinrichs","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"siilasvuo","name":"هیالمار سیلاسوو","nick":"فرمانده نیروی زمینی","country":"FI","logo":"FI","bg":"FI","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_siilasvuo","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"talvela","name":"پاوو تالولا","nick":"فرمانده نیروی زمینی","country":"FI","logo":"FI","bg":"FI","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_talvela","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"juutilainen","name":"ایلماری یوتیلینن","nick":"فرمانده نیروی هوایی","country":"FI","logo":"FI","bg":"FI","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_juutilainen","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"chiang","name":"چیانگ کای‌شک","nick":"فرمانده نیروی زمینی","country":"CN","logo":"CN","bg":"CN","rarity":"legendary","spec":"land","ovr":83,"st":{"str":91,"def":92,"atk":93,"spd":91},"p":"v121_chiang","sk":[["allies_inf_atk","+9%"],["rifle_atk","+9%"],["morale_def","+7%"]]},{"id":"sun_lijen","name":"سون لی-جن","nick":"فرمانده نیروی زمینی","country":"CN","logo":"CN","bg":"CN","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_sun_lijen","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"xue_yue","name":"شوئه یوئه","nick":"فرمانده نیروی زمینی","country":"CN","logo":"CN","bg":"CN","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_xue_yue","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"peng_dehuai","name":"پنگ دهوای","nick":"فرمانده نیروی زمینی","country":"CN","logo":"CN","bg":"CN","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_peng_dehuai","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"gao_zhihang","name":"گائو ژی‌هانگ","nick":"فرمانده نیروی هوایی","country":"CN","logo":"CN","bg":"CN","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_gao_zhihang","sk":[["air_dogfight_atk","+6%"],["air_bomber_atk","+5%"]]},{"id":"soong","name":"سونگ می-لینگ","nick":"فرمانده برجسته جنگ جهانی دوم","country":"CN","logo":"CN","bg":"CN","rarity":"rare","spec":"air","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":85},"p":"v121_soong","sk":[["air_bomber_atk","+6%"],["air_dogfight_atk","+6%"]]},{"id":"papagos","name":"الکساندروس پاپاگوس","nick":"فرمانده نیروی زمینی","country":"GR","logo":"GR","bg":"GR","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_papagos","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"winkelman","name":"هنری وینکلمان","nick":"فرمانده نیروی زمینی","country":"NL","logo":"NL","bg":"NL","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_winkelman","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"doorman","name":"کارل دورمان","nick":"دریادار ناوگان","country":"NL","logo":"NL","bg":"NL","rarity":"rare","spec":"naval","ovr":77,"st":{"str":83,"def":83,"atk":85,"spd":83},"p":"v121_doorman","sk":[["naval_fleet_atk","+6%"],["naval_carrier_atk","+6%"]]},{"id":"ruge","name":"اوتو روگه","nick":"فرمانده نیروی زمینی","country":"NO","logo":"NO","bg":"NO","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_ruge","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"tito","name":"یوسیپ بروز تیتو","nick":"فرمانده نیروی زمینی","country":"YU","logo":"YU","bg":"YU","rarity":"legendary","spec":"land","ovr":83,"st":{"str":91,"def":92,"atk":93,"spd":91},"p":"v121_tito","sk":[["allies_inf_atk","+9%"],["rifle_atk","+9%"],["morale_def","+7%"]]},{"id":"schaft","name":"هانی شافت","nick":"فرمانده برجسته جنگ جهانی دوم","country":"NL","logo":"NL","bg":"NL","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_schaft","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"bursac","name":"مارییا بورساک","nick":"فرمانده برجسته جنگ جهانی دوم","country":"YU","logo":"YU","bg":"YU","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_bursac","sk":[["allies_inf_atk","+6%"],["rifle_atk","+6%"]]},{"id":"dejongh","name":"آندره دو یونگ","nick":"فرمانده برجسته جنگ جهانی دوم","country":"BE","logo":"BE","bg":"BE","rarity":"rare","spec":"land","ovr":77,"st":{"str":83,"def":84,"atk":85,"spd":83},"p":"v121_dejongh","sk":[["allies_inf_atk","+6%"],["rifle_atk","+5%"]]},{"id":"sosabowski","name":"استانیسلاو سوسابوفسکی","nick":"فرمانده چتربازان لهستان","country":"PL","logo":"PL","bg":"PL","rarity":"epic","spec":"land","ovr":80,"st":{"str":87,"def":88,"atk":90,"spd":91},"p":"v122_sosabowski","sk":[["para_atk","+8%"],["para_drop_def","+8%"]]},{"id":"eisenhower_normandy","baseId":"eisenhower","name":"دوایت آیزنهاور","nick":"عملیات اورلرد · نرماندی","country":"US","logo":"US","bg":"US","rarity":"legendary","spec":"land","ovr":80,"theme":"normandy","st":{"str":82,"def":80,"atk":79,"spd":78},"p":"pmancepm","sk":[["victory_def","+10%"],["supply_atk","+9%"],["allies_inf_atk","+8%"]]},{"id":"rommel_normandy","baseId":"rommel","name":"اروین رومل","nick":"دیوار آتلانتیک · نرماندی","country":"DE","logo":"DE","bg":"DE","rarity":"legendary","spec":"land","ovr":80,"theme":"normandy","st":{"str":80,"def":79,"atk":82,"spd":80},"p":"8m2ux68m","sk":[["tank_atk","+10%"],["fort_def","+9%"],["ger_inf_atk","+8%"]]},{"id":"montgomery_normandy","baseId":"montgomery","name":"برنارد مونتگومری","nick":"ساحل سورد · نرماندی","country":"UK","logo":"UK","bg":"UK","rarity":"legendary","spec":"land","ovr":79,"theme":"normandy","st":{"str":79,"def":81,"atk":78,"spd":77},"p":"6qvkkt6q","sk":[["tank_def","+9%"],["arty_atk","+9%"],["victory_def","+8%"]]},{"id":"bradley_normandy","baseId":"bradley","name":"عمر بردلی","nick":"ساحل اوماها · نرماندی","country":"US","logo":"US","bg":"US","rarity":"epic","spec":"land","ovr":78,"theme":"normandy","st":{"str":79,"def":78,"atk":78,"spd":76},"p":"e8e04ke8","sk":[["allies_inf_atk","+9%"],["allies_inf_def","+8%"]]},{"id":"ramsey_normandy","name":"برترام رمزی","nick":"عملیات نپتون · نرماندی","country":"UK","logo":"UK","bg":"UK","rarity":"epic","spec":"naval","ovr":78,"theme":"normandy","st":{"str":78,"def":79,"atk":78,"spd":77},"p":"v121_cunningham","sk":[["naval_fleet_atk","+9%"],["naval_armor_def","+8%"]]}];
if(window.__V6_ASSETS&&window.__V6_ASSETS.portraits){GENERALS.forEach(g=>{if(!g.img&&window.__V6_ASSETS.portraits[g.p])g.img=window.__V6_ASSETS.portraits[g.p]})}
window.__VARIANTS={"rommel":["rommel","rommel_autumn","rommel_doomsday","rommel_normandy"],"zhukov":["zhukov","zhukov_autumn","zhukov_doomsday"],"patton":["patton","patton_autumn"],"montgomery":["montgomery","montgomery_autumn","montgomery_normandy"],"guderian":["guderian","guderian_winter","guderian_doomsday"],"rokossovsky":["rokossovsky","rokossovsky_winter"],"eisenhower":["eisenhower","eisenhower_winter","eisenhower_doomsday","eisenhower_normandy"],"manstein":["manstein","manstein_winter"],"degaulle":["degaulle","degaulle_yalda"],"chuikov":["chuikov","chuikov_yalda"],"bradley":["bradley","bradley_yalda","bradley_normandy"],"slim":["slim","slim_yalda"],"arnold":["arnold","arnold_christmas"],"kesselring":["kesselring","kesselring_christmas"],"crerar":["crerar","crerar_christmas"],"timoshenko":["timoshenko","timoshenko_christmas"]};
window.__THEME_META={
  normandy:{label:'فصل ۴ · عملیات نرماندی (D-Day)',short:'★ نرماندی D-Day',tag:'عملیات نرماندی',color:'#e0b454',gdCls:'gd-normandy',opCls:'op-normandy',skCls:'is-nrm',vjCls:'v-normandy',pvTxt:'نمایش افکت عملیات نرماندی',walkTitle:'عملیات نرماندی · D-Day!',walkSub:'فرماندهٔ انحصاری فصل ۴ نبرد نرماندی',note:'جایزهٔ انحصاری بتل‌پس ماهانه · عملیات نرماندی (D-Day) در سطوح ۱ تا ۳۰ است.'},
  autumn:{label:'نسخهٔ پاییزی',short:'✦ پاییزی',tag:'پاییزی',color:'#ff7a29',gdCls:'gd-autumn',opCls:'op-autumn',skCls:'is-aut',vjCls:'v-autumn',pvTxt:'نمایش افکت پاییزی کارت',walkTitle:'کارت پاییزی!',walkSub:'فرماندهٔ خزانی با باد و برگ‌ریزان',note:'در رویداد پاییزی از صندوق‌های رویداد و سطح ۲۵ طلایی بتل‌پس به دست می‌آید.'},
  storm:{label:'فصل ۲ · طوفان آهنین',short:'⚡ فصل ۲ · طوفان آهنین',tag:'فصل ۲ · طوفان آهنین',color:'#4dc3ff',gdCls:'gd-storm',opCls:'op-storm',skCls:'is-stm',vjCls:'v-storm',pvTxt:'نمایش افکت طوفانی فصل ۲',walkTitle:'طوفان آهنین · فصل ۲!',walkSub:'فرماندهٔ افسانه‌ای فصل ۲ طوفان آهنین',note:'جایزهٔ انحصاری سطح ۳۰ ردیف طلایی بتل‌پس فصل ۲ (طوفان آهنین) است.'},
  winter:{label:'نسخهٔ زمستانی',short:'❄ زمستانی',tag:'زمستانی',color:'#62d8ff',gdCls:'gd-winter',opCls:'op-winter',skCls:'is-win',vjCls:'v-winter',pvTxt:'نمایش افکت زمستانی کارت',walkTitle:'کارت زمستانی!',walkSub:'فرماندهٔ یخبندان با شفق قطبی و بوران برف',note:'در رویداد زمستانی جبههٔ یخبندان از صندوق‌های رویداد و ویترین لابی به دست می‌آید.'},
  yalda:{label:'نسخهٔ شب یلدا',short:'✦ شب یلدا',tag:'شب یلدا',color:'#ff4769',gdCls:'gd-yalda',opCls:'op-yalda',skCls:'is-yld',vjCls:'v-yalda',pvTxt:'نمایش افکت شب یلدای کارت',walkTitle:'شب یلدا مبارک!',walkSub:'فرماندهٔ بلندترین شب با قاب انار، زمرد و باران ستاره',note:'در رویداد ویژهٔ شب یلدا از صندوق‌های رویداد به دست می‌آید.'},
  christmas:{label:'نسخهٔ کریسمس',short:'★ کریسمس',tag:'کریسمس',color:'#ffd15c',gdCls:'gd-christmas',opCls:'op-christmas',skCls:'is-xms',vjCls:'v-christmas',pvTxt:'نمایش افکت کریسمس کارت',walkTitle:'کریسمس مبارک!',walkSub:'فرماندهٔ شب نور با قاب کاج، ستارهٔ طلایی و برف درخشان',note:'در رویداد کریسمس از صندوق‌های رویداد به دست می‌آید.'},
  doomsday:{label:'Avengers: Doomsday',short:'⚡ Doomsday',tag:'DOOMSDAY',color:'#24ff82',gdCls:'gd-doomsday',opCls:'op-doomsday',skCls:'is-doom',vjCls:'v-doomsday',pvTxt:'نمایش افکت Avengers: Doomsday',walkTitle:'AVENGERS: DOOMSDAY!',walkSub:'فرماندهٔ افسانه‌ای رویداد ویژهٔ روز قیامت',note:'یکی از ۴ فرماندهٔ افسانه‌ای رویداد ویژهٔ Avengers: Doomsday با قاب فولادی-زمردین دووم است.'}
};
window.__EVENT_SCHED={
  autumn:{name:'پاییز · خزان جبهه',short:'پاییز',ico:'🍁',sm:9,sd:23,em:12,ed:20,slide:1,range:'۱ مهر تا ۳۰ آذر',season:'autumn'},
  winter:{name:'زمستان · جبههٔ یخبندان',short:'زمستان',ico:'❄',sm:12,sd:21,em:3,ed:20,slide:2,range:'۱ دی تا ۲۹ اسفند',season:'winter'},
  yalda:{name:'شب یلدا · بلندترین شب',short:'شب یلدا',ico:'✦',sm:12,sd:16,em:12,ed:26,slide:3,range:'۲۵ آذر تا ۵ دی'},
  christmas:{name:'کریسمس · شب نور و برف',short:'کریسمس',ico:'★',sm:12,sd:21,em:1,ed:5,slide:4,range:'۳۰ آذر تا ۱۵ دی'},
  doomsday:{name:'رویداد ویژه · Avengers: Doomsday',short:'Avengers: Doomsday',ico:'⚡',sm:1,sd:1,em:12,ed:31,slide:5,range:'رویداد ویژه · ۴ کارت افسانه‌ای',special:true}
};
window.__getRealSeason=function(d){
  d=d||new Date();
  var m=d.getMonth()+1,day=d.getDate();
  if((m===12&&day>=21)||m===1||m===2||(m===3&&day<=20))return 'winter';
  if((m===3&&day>=21)||m===4||m===5||(m===6&&day<=21))return 'spring';
  if((m===6&&day>=22)||m===7||m===8||(m===9&&day<=22))return 'summer';
  return 'autumn';
};
window.__getEventStatus=function(key,nowMs){
  var sc=window.__EVENT_SCHED&&window.__EVENT_SCHED[key];
  if(!sc)return null;
  var t=(typeof nowMs==='number')?nowMs:Date.now();
  var d=new Date(t),y=d.getFullYear();
  var wraps=(sc.em<sc.sm)||(sc.em===sc.sm&&sc.ed<sc.sd);
  for(var k=-1;k<=1;k++){
    var st=new Date(y+k,sc.sm-1,sc.sd,0,0,0,0).getTime();
    var en=new Date(y+k+(wraps?1:0),sc.em-1,sc.ed,23,59,59,999).getTime();
    if(t>=st&&t<=en)return {key:key,active:true,ms:en-t,sc:sc};
  }
  var best=Infinity;
  for(var k2=-1;k2<=2;k2++){
    var st2=new Date(y+k2,sc.sm-1,sc.sd,0,0,0,0).getTime();
    if(st2>t&&st2<best)best=st2;
  }
  return {key:key,active:false,ms:Math.max(0,best-t),sc:sc};
};
window.__fmtEvDur=function(ms){
  var _fa=function(v){return typeof fa==='function'?fa(v):String(v).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})};
  var s=Math.max(0,Math.floor(ms/1000));
  var d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60),sec=s%60;
  if(d>=1)return _fa(d)+' روز و '+_fa(h)+' ساعت';
  if(h>=1)return _fa(h)+' ساعت و '+_fa(m)+' دقیقه';
  return _fa(m)+' دقیقه و '+_fa(sec)+' ثانیه';
};
window.__eventTimerHTML=function(key){
  var st=window.__getEventStatus(key);
  if(!st)return '';
  var dur=window.__fmtEvDur(st.ms);
  if(st.active){
    return '<span class="ev-dot live"></span><b>رویداد فعال است</b> · پایان تا <b class="ev-tnum">'+dur+'</b> دیگر';
  }
  return '<span class="ev-dot soon"></span>شروع تا <b class="ev-tnum">'+dur+'</b> دیگر · <small>('+st.sc.range+')</small>';
};
window.__eventShortText=function(key){
  var st=window.__getEventStatus(key);
  if(!st)return '';
  var _fa=function(v){return typeof fa==='function'?fa(v):String(v).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})};
  var d=Math.floor(st.ms/86400000),h=Math.floor((st.ms%86400000)/3600000);
  var tStr=d>=1?(_fa(d)+' روز'):(_fa(Math.max(1,h))+' ساعت');
  return st.active?('فعال · '+tStr+' مانده'):('تا '+tStr+' دیگر');
};
window.__refreshEventTimers=function(){
  var nowMs=Date.now();
  document.querySelectorAll('[data-ev-cd]').forEach(function(el){
    var k=el.getAttribute('data-ev-cd');
    var html=window.__eventTimerHTML(k);
    if(el.dataset.lastH!==html){el.dataset.lastH=html;el.innerHTML=html;}
  });
  document.querySelectorAll('[data-ev-short]').forEach(function(el){
    var k=el.getAttribute('data-ev-short');
    var txt=window.__eventShortText(k);
    if(el.dataset.lastT!==txt){el.dataset.lastT=txt;el.textContent=txt;}
  });
  var bar=document.getElementById('showSeasonBar');
  if(bar&&window.__EVENT_SCHED){
    var _fa=function(v){return typeof fa==='function'?fa(v):String(v).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})};
    var keys=Object.keys(window.__EVENT_SCHED);
    var act=[],upc=[];
    for(var i=0;i<keys.length;i++){
      var st=window.__getEventStatus(keys[i],nowMs);
      if(!st)continue;
      if(st.active)act.push(st); else upc.push(st);
    }
    act.sort(function(a,b){return (b.sc.special?1:0)-(a.sc.special?1:0)||(b.sc.season?1:0)-(a.sc.season?1:0)||a.ms-b.ms});
    upc.sort(function(a,b){return a.ms-b.ms});
    var pills='';
    if(act.length){
      var a0=act[0];
      var ad=Math.floor(a0.ms/86400000),ah=Math.floor((a0.ms%86400000)/3600000);
      pills+='<button type="button" class="ssb-pill is-live" data-jump-slide="'+a0.sc.slide+'"><i class="ssb-dot"></i>الان فعال: <b>'+a0.sc.short+'</b> ('+(ad>=1?_fa(ad)+' روز مانده':_fa(Math.max(1,ah))+' ساعت مانده')+')</button>';
    }
    var maxUpc=act.length?2:3;
    for(var j=0;j<Math.min(maxUpc,upc.length);j++){
      var u=upc[j],ud=Math.max(1,Math.ceil(u.ms/86400000));
      pills+='<button type="button" class="ssb-pill is-next" data-jump-slide="'+u.sc.slide+'">'+u.sc.ico+' '+u.sc.short+': <b>'+_fa(ud)+' روز</b></button>';
    }
    if(bar.dataset.lastP!==pills){bar.dataset.lastP=pills;bar.innerHTML=pills;}
  }
};
window.__SK_BUMP=[0,2,4,7,10];
window.__genSkillVal=function(raw,lv){const m=String(raw||'').match(/([+-]?)(\d+)(%?)/);if(!m)return String(raw||'');const add=(window.__SK_BUMP&&window.__SK_BUMP[Math.max(0,Math.min(4,lv||0))])||0;return m[1]+(Number(m[2])+add)+(m[3]||'%')};
window.__SK_DESC={
  supply_atk:'پشتیبانی سریع مهمات و سوخت در خط مقدم؛ قدرت تهاجمی و تداوم حملهٔ لشکر را در نبردهای طولانی افزایش می‌دهد.',
  morale_def:'بالا بردن روحیه و انضباط نیروهای مدافع؛ در برابر فشار سنگین دشمن از فروپاشی خط دفاعی جلوگیری می‌کند.',
  ambush_atk:'اجرای کمین‌های غافلگیرانه و ردیابی ستون‌های دشمن پیش از درگیری اصلی؛ خسارت ضربهٔ اول را بالا می‌برد.',
  recon_def:'افزایش برد شناسایی و کشف زودهنگام تحرکات دشمن؛ آسیب حملات غافلگیرانه به نیروهای خودی را کاهش می‌دهد.',
  jungle_atk:'تخصص در نبردهای جنگلی و زمین‌های ناهموار؛ برتری تهاجمی در مناطق صعب‌العبور و جزیره‌ای ایجاد می‌کند.',
  flak_def:'تقویت پدافند هوایی و استحکامات سنگر؛ خسارت بمباران هوایی و آتش مستقیم دشمن را به شکل محسوس کم می‌کند.',
  ger_inf_atk:'تاکتیک‌های تهاجمی پیاده‌نظام مکانیزه؛ سرعت پیشروی و قدرت درهم‌شکستن خطوط دفاعی را بالا می‌برد.',
  ger_inf_def:'سازمان‌دهی دقیق دیده‌بان‌ها و دفاع انعطاف‌پذیر در جبهه؛ مقاومت پیاده‌نظام را هنگام پاتک دشمن تقویت می‌کند.',
  jpn_atk:'روحیهٔ تهاجمی و نبرد بی‌وقفه تا آخرین لحظه؛ قدرت یورش نزدیک و فشار روانی روی دشمن را افزایش می‌دهد.',
  winter_def:'سازگاری کامل با سرمای شدید و شرایط زمستانی؛ توان دفاعی نیروها را در جبهه‌های یخبندان حفظ می‌کند.',
  tank_atk:'یورش برق‌آسای ستون‌های زرهی؛ قدرت نفوذ تانک‌ها و سرعت شکستن خطوط دشمن را به اوج می‌رساند.',
  tank_def:'زره تقویت‌شده و آرایش دفاعی تانک‌ها؛ تلفات یگان‌های زرهی را در نبردهای سنگین کاهش می‌دهد.',
  wave_atk:'حملهٔ هماهنگ و موجی با حجم آتش بالا؛ فشار مداوم روی مواضع دشمن ایجاد کرده و دفاع را فرسوده می‌کند.',
  fort_def:'ایجاد دژهای مستحکم و خطوط دفاعی چندلایه؛ تصرف مواضع و شهرهای کلیدی را برای دشمن بسیار دشوار می‌کند.',
  sov_inf_atk:'یورش پرشمار و پیوستهٔ پیاده‌نظام در جبههٔ گسترده؛ برتری عددی و تهاجمی در نبردهای سنگین می‌آورد.',
  sov_inf_def:'شناسایی پیش‌دستانهٔ مسیر حملهٔ دشمن و چیدمان دفاعی هوشمند؛ از غافلگیری در خطوط تماس جلوگیری می‌کند.',
  rifle_atk:'دقت بالای آتش تک‌تیراندازها و تفنگداران؛ تلفات دقیق و هدفمند به پیاده‌نظام دشمن وارد می‌کند.',
  victory_def:'فرماندهی منسجم در لحظات بحرانی نبرد؛ پایداری و مقاومت کل ارتش را برای حفظ پیروزی بالا می‌برد.',
  arty_atk:'آتش سنگین و کوبندهٔ توپخانه پیش از یورش؛ استحکامات و آرایش دشمن را از فاصلهٔ دور درهم می‌کوبد.',
  arty_def:'استقرار توپ‌های ضدتانک و آتش متقابل؛ ستون‌های زرهی مهاجم دشمن را پیش از نزدیک شدن متوقف می‌کند.',
  allies_inf_atk:'عملیات مشترک و هماهنگ پیاده‌نظام متفقین؛ قدرت آتش و کارایی تهاجمی در نبردهای ترکیبی را بالا می‌برد.',
  allies_inf_def:'شبکهٔ دیده‌بانی و هشدار سریع متفقین؛ هماهنگی دفاعی و پایداری مواضع را در برابر یورش دشمن تقویت می‌کند.',
  charge_atk:'یورش سریع و برق‌آسا به نقاط ضعف دشمن؛ زمان واکنش حریف را گرفته و ضربهٔ سنگینی وارد می‌کند.',
  bazooka_def:'تخصص در شکار تانک‌ها از فاصلهٔ نزدیک؛ آسیب‌پذیری مواضع پیاده‌نظام را در برابر یگان‌های زرهی کم می‌کند.',
  para_atk:'تخصص در یورش برق‌آسای چتربازان؛ قدرت آتش و شوک تهاجمی نیروهای چترباز را در نبردهای زمینی و پس از فرود به‌شدت افزایش می‌دهد.',
  para_drop_def:'مهارت تاکتیکی عملیات هوابرد؛ زمان سوار شدن چتربازان در فرودگاه را کاهش می‌دهد و پایداری دفاعی آن‌ها را هنگام فرود و تصرف خاک دشمن تقویت می‌کند.'
};

UNI.FR=['#6c6f78','#4b4e56'];
const G=Object.fromEntries(GENERALS.map(g=>[g.id,g]));
const byRar=r=>GENERALS.filter(g=>g.rarity===r&&!g.bpOnly&&!g.theme);

const PACKS={
 bronze:{name:'صندوق برنزی',hours:3,base:74,cards:[{common:100}],bars:[0,0],desc:'۱ کارت ژنرال معمولی'},
 silver:{name:'صندوق نقره‌ای',hours:8,base:21,cards:[{common:92,rare:8},{common:92,rare:8}],bars:[0,0],desc:'۲ کارت ژنرال، شانس محدود برای نادر (۸٪)'},
 gold:{name:'صندوق طلایی',hours:12,base:4.5,cards:[{rare:92,epic:7.5,legendary:0.5},{common:78,rare:20,epic:2},{common:80,rare:18.5,epic:1.5}],bars:[0,0],desc:'۳ کارت، حداقل یک نادر (شانس بسیار کم حماسی/افسانه‌ای)'},
 legendary:{name:'صندوق افسانه‌ای',hours:24,base:0.5,cards:[{rare:45,epic:45,legendary:10},{common:35,rare:57,epic:8},{common:40,rare:53,epic:7}],bars:[0,0],desc:'۳ کارت، شانس نادر/حماسی و ۱۰٪ افسانه‌ای'}
};
const LEAGUES=[
 {n:'سرباز',min:0,theme:'اردوگاه آموزشی',c:['#8a7a62','#4e4434'],tint:'rgba(160,140,110,.07)'},
 {n:'گروهبان',min:400,theme:'لهستان ۱۹۳۹',c:['#b0753e','#5e3a1a'],tint:'rgba(200,120,70,.08)'},
 {n:'ستوان',min:1000,theme:'جبهه‌ی فرانسه',c:['#c9ced3','#6b7379'],tint:'rgba(120,150,110,.09)'},
 {n:'سرهنگ',min:2000,theme:'صحرای آفریقا',c:['#e4c26a','#8f6a1e'],tint:'rgba(230,180,100,.11)'},
 {n:'ژنرال',min:3500,theme:'جبهه‌ی شرق',c:['#9ad0ff','#2f5f8f'],tint:'rgba(150,180,210,.09)'},
 {n:'مارشال',min:5000,theme:'برلین ۱۹۴۵',c:['#ff9a7a','#8f1f12'],tint:'rgba(200,70,50,.10)'}
];
const leagueOf=c=>{let i=0;LEAGUES.forEach((l,k)=>{if(c>=l.min)i=k});return i};
const LGIMG=[];window.__LG_SVGS=[];const GEMIMG=[];const COINIMG=[];
function leagueBadge(i){var __s=window.__LG_SVGS&&window.__LG_SVGS[i];if(__s)return __s;
  const L=LEAGUES[i];const id='lb'+(pid++);
  let chev='';for(let k=0;k<Math.min(i,4);k++)chev+=`<path d="M22 ${46+k*8}l18 -8 18 8v4l-18-8-18 8z" fill="#1a140a" opacity=".75"/>`;
  const star=i>=4?`<path d="M40 16l3.5 8 8.5.6-6.5 5.6 2 8.4L40 34l-7.5 4.6 2-8.4-6.5-5.6 8.5-.6z" fill="${i===5?'#ffe08a':'#fff'}" stroke="#1a140a" stroke-width="1"/>`:`<circle cx="40" cy="27" r="7" fill="#1a140a" opacity=".55"/>`;
  return `<svg viewBox="0 0 80 88" aria-label="لیگ ${L.n}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L.c[0]}"/><stop offset="1" stop-color="${L.c[1]}"/></linearGradient></defs>
  <path d="M40 2 74 12v30c0 22-16 36-34 44C22 78 6 64 6 42V12z" fill="url(#${id})" stroke="#1a140a" stroke-width="2.5"/>
  <path d="M40 8 68 16v26c0 18-13 30-28 37C25 72 12 60 12 42V16z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>${star}${chev}</svg>`;
}

 
function __autumnLeafSvg(kind,col){
  if(kind===1)return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C13 7 9 9 9 14c0 2 1 3 0 5-2 0-3 1-3 3 2 3 5 4 9 4v4h2v-4c4 0 7-1 9-4 0-2-1-3-3-3-1-2 0-3 0-5 0-5-4-7-7-11z" fill="'+col+'" stroke="#3a1206" stroke-width="1"/><path d="M16 6v19" stroke="rgba(255,236,180,.55)" stroke-width="1"/></svg>';
  return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2l3 8 7-3-3 7 7 2-6 5 3 5-7-1 1 5-4-3-4 3 1-5-7 1 3-5-6-5 7-2-3-7 7 3z" fill="'+col+'" stroke="#3a1206" stroke-width="1"/><path d="M16 6v17M16 14l-6-2M16 14l6-2" stroke="rgba(255,236,180,.55)" stroke-width="1" fill="none"/></svg>';
}
function __stormBoltSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2L5 13h6l-2 9 10-12h-6z" fill="'+(col||'#8fe2ff')+'" stroke="#082440" stroke-width="1.2" stroke-linejoin="round"/></svg>';
}
function __winterFlakeSvg(col){
  const c=col||'#e6f9ff';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.2 4.6L12 7.2l2.8-2.6M9.2 19.4L12 16.8l2.8 2.6M5.2 10l2.2 2-2.2 2M18.8 10l-2.2 2 2.2 2" fill="none" stroke="'+c+'" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="#fff"/></svg>';
}
function __halloweenPumpkinSvg(){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4c0-2 2-3 3-2l-1 3" fill="none" stroke="#6aa336" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="12" cy="13.5" rx="8.5" ry="6.8" fill="#ff7a1f" stroke="#2a0918" stroke-width="1.2"/><polygon points="8.5,11.5 10.5,11.5 9.5,13" fill="#fff4a8"/><polygon points="15.5,11.5 13.5,11.5 14.5,13" fill="#fff4a8"/><path d="M8 15.5q2 2.4 4 1.2 2 1.2 4-1.2" fill="none" stroke="#fff4a8" stroke-width="1.4" stroke-linecap="round"/></svg>';
}
function __halloweenBatSvg(col){
  return '<svg viewBox="0 0 32 18" aria-hidden="true"><path d="M16 7C13 2 6 1 1 5c3 3 5 6 3 9 4-2 7-2 10 1l2 2 2-2c3-3 6-3 10-1-2-3 0-6 3-9-5-4-12-3-15 2z" fill="'+(col||'#15061c')+'" stroke="rgba(255,164,74,.65)" stroke-width="1" stroke-linejoin="round"/></svg>';
}
function __yaldaPomegranateSvg(){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 7L7 3.5l3.2 2.2L12 3l1.8 2.7L17 3.5 15.5 7z" fill="#ffd978" stroke="#420612" stroke-width=".9" stroke-linejoin="round"/><circle cx="12" cy="14" r="7.2" fill="#d9163c" stroke="#ffd878" stroke-width="1.1"/><circle cx="9.6" cy="12.2" r="1.5" fill="#ff8ea4" opacity=".75"/></svg>';
}
function __yaldaStarSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1 14.4,9.6 23,12 14.4,14.4 12,23 9.6,14.4 1,12 9.6,9.6" fill="'+(col||'#ffe494')+'"/></svg>';
}
function __valentineHeartSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2C5.2 15.8 2 11.4 2 7.5 2 4.4 4.4 2 7.4 2c1.8 0 3.5.9 4.6 2.4C13.1 2.9 14.8 2 16.6 2 19.6 2 22 4.4 22 7.5c0 3.9-3.2 8.3-10 13.7z" fill="'+(col||'#ff5c8a')+'" stroke="#590822" stroke-width="1" stroke-linejoin="round"/></svg>';
}
function __valentinePetalSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c5 3.5 7.5 8 6.5 13-1 4-4.5 6.5-6.5 7-2-.5-5.5-3-6.5-7-1-5 1.5-9.5 6.5-13z" fill="'+(col||'#ff477e')+'" stroke="#630824" stroke-width=".9"/></svg>';
}
function __nowruzBlossomSvg(col){
  const c=col||'#ffdce8';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="4.2" fill="'+c+'" stroke="#8a2a4c" stroke-width=".7"/><circle cx="18.2" cy="10" r="4.2" fill="#ffeaf2" stroke="#8a2a4c" stroke-width=".7"/><circle cx="15.8" cy="17.2" r="4.2" fill="'+c+'" stroke="#8a2a4c" stroke-width=".7"/><circle cx="8.2" cy="17.2" r="4.2" fill="#ffeaf2" stroke="#8a2a4c" stroke-width=".7"/><circle cx="5.8" cy="10" r="4.2" fill="'+c+'" stroke="#8a2a4c" stroke-width=".7"/><circle cx="12" cy="12" r="3" fill="#ffd24d" stroke="#7a4a0c" stroke-width=".8"/></svg>';
}
function __christmasStarSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1 14.2,9.2 22.5,12 14.2,14.8 12,23 9.8,14.8 1.5,12 9.8,9.2" fill="'+(col||'#ffe27a')+'" stroke="#704206" stroke-width=".8" stroke-linejoin="round"/></svg>';
}
function __christmasHollySvg(){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 12Q4 7 2 12q4 3 8 2zM14 12q6-5 8 0-4 3-8 2z" fill="#1b8747" stroke="#082e17" stroke-width=".9"/><circle cx="10.2" cy="14.5" r="2.1" fill="#f02442"/><circle cx="13.8" cy="14.5" r="2.1" fill="#f02442"/><circle cx="12" cy="11.8" r="2.1" fill="#ff4762"/></svg>';
}
function __chaharshanbeFlameSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c3.8 4.4 7.5 8 5.8 14.2C16.8 19.6 14 21.5 12 21.5s-4.8-1.9-5.8-5.3C4.5 10 8.2 6.4 12 2z" fill="'+(col||'#ff7a1f')+'" stroke="#4d0d04" stroke-width="1"/><path d="M12 9c2 2.4 3.4 4.8 2.4 8-.6 1.8-1.6 2.8-2.4 2.8s-1.8-1-2.4-2.8c-1-3.2.4-5.6 2.4-8z" fill="#fff2a6"/></svg>';
}
function __chaharshanbeBurstSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1 13.7,8.8 20.5,4.5 15.2,10.5 23,12 15.2,13.5 20.5,19.5 13.7,15.2 12,23 10.3,15.2 3.5,19.5 8.8,13.5 1,12 8.8,10.5 3.5,4.5 10.3,8.8" fill="'+(col||'#ffd866')+'"/></svg>';
}
function __saharaSunSvg(col){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1 14,7.8 20.5,4.5 16.5,10 23,12 16.5,14 20.5,19.5 14,16.2 12,23 10,16.2 3.5,19.5 7.5,14 1,12 7.5,10 3.5,4.5 10,7.8" fill="'+(col||'#ffcf5c')+'" stroke="#4d2004" stroke-width=".9"/><circle cx="12" cy="12" r="3.8" fill="#fff6c4"/></svg>';
}
function __cardAutumnWindHTML(){
  const embers=[
    {x:'10%',y:'68%',d:'3.9s',dl:'-0.5s',s:'0.34em'},
    {x:'28%',y:'42%',d:'4.6s',dl:'-2.1s',s:'0.28em'},
    {x:'46%',y:'74%',d:'3.4s',dl:'-1.3s',s:'0.38em'},
    {x:'62%',y:'30%',d:'4.3s',dl:'-3.0s',s:'0.30em'},
    {x:'78%',y:'56%',d:'3.7s',dl:'-1.8s',s:'0.32em'},
    {x:'22%',y:'22%',d:'4.9s',dl:'-2.7s',s:'0.26em'}
  ];
  return `<div class="v6-autumn-flow" aria-hidden="true"></div>
    <div class="v6-autumn-wind" aria-hidden="true">
      <svg viewBox="0 0 260 220" preserveAspectRatio="none">
        <path class="aw p1" d="M-24 58 C 44 40, 108 76, 178 52 C 218 38, 250 44, 286 58"/>
        <path class="aw p2" d="M-18 106 C 58 84, 126 122, 198 94 C 232 82, 260 92, 290 104"/>
        <path class="aw p3" d="M-22 152 C 46 136, 118 172, 192 146 C 228 134, 256 142, 286 154"/>
        <path class="aw p4" d="M12 78 C 72 62, 134 94, 206 72 C 236 62, 258 68, 276 76"/>
        <path class="aw p5" d="M-14 182 C 62 164, 136 196, 212 174 C 242 166, 266 172, 288 180"/>
      </svg>
    </div>
    <div class="v6-autumn-embers" aria-hidden="true">${embers.map(e=>`<i class="v6-ae" style="--x:${e.x};--y:${e.y};--dur:${e.d};--del:${e.dl};--sz:${e.s}"></i>`).join('')}</div>`;
}
function __cardAutumnLeavesHTML(){
  const bgDrops=[
    {x:'14%',d:'4.4s',dl:'-1.2s',s:'1.05em',sw:'1.3em',c:'#f28c28',k:0},
    {x:'58%',d:'5.1s',dl:'-3.4s',s:'0.95em',sw:'0.95em',c:'#d64222',k:1},
    {x:'80%',d:'4.7s',dl:'-2.1s',s:'0.88em',sw:'1.1em',c:'#f4b63f',k:0}
  ];
  const mk=l=>`<i class="v6-lf" style="--x:${l.x};--dur:${l.d};--del:${l.dl};--sz:${l.s};--sw:${l.sw}">${__autumnLeafSvg(l.k,l.c)}</i>`;
  return `<div class="v6-leaves-bg" aria-hidden="true">${bgDrops.map(mk).join('')}</div>`;
}
function __cardAutumnFgHTML(){
  const fgDrops=[
    {x:'18%',d:'4.1s',dl:'-0.7s',s:'0.92em',sw:'1.4em',c:'#ff702e',k:0},
    {x:'42%',d:'4.9s',dl:'-2.8s',s:'0.78em',sw:'0.85em',c:'#f7bf48',k:1},
    {x:'68%',d:'3.9s',dl:'-1.6s',s:'0.86em',sw:'1.2em',c:'#d93b1f',k:0},
    {x:'86%',d:'5.2s',dl:'-3.9s',s:'0.74em',sw:'0.9em',c:'#ffa538',k:1}
  ];
  const mk=l=>`<i class="v6-lf" style="--x:${l.x};--dur:${l.d};--del:${l.dl};--sz:${l.s};--sw:${l.sw}">${__autumnLeafSvg(l.k,l.c)}</i>`;
  return `<div class="v6-leaves-fg" aria-hidden="true">${fgDrops.map(mk).join('')}</div>`;
}
function __cardStormBgHTML(){
  return `<div class="v6-storm-clouds" aria-hidden="true"></div>
    <div class="v6-storm-lightning" aria-hidden="true">
      <div class="v6-storm-glow"></div>
      <svg viewBox="0 0 220 200" preserveAspectRatio="none">
        <path class="v6-bolt b1" d="M 152 0 L 132 48 L 146 53 L 118 118 L 131 68 L 115 62 Z"/>
        <path class="v6-bolt b2" d="M 136 52 L 160 88 L 148 91 L 168 128"/>
        <path class="v6-bolt b3" d="M 54 0 L 42 36 L 52 40 L 34 86"/>
      </svg>
    </div>
    <div class="v6-storm-wind" aria-hidden="true">
      <svg viewBox="0 0 260 220" preserveAspectRatio="none">
        <path class="sw s1" d="M-20 44 C 55 34, 130 58, 210 38 C 242 30, 265 36, 286 42"/>
        <path class="sw s2" d="M-24 96 C 60 82, 138 112, 224 88 C 250 80, 272 88, 290 94"/>
        <path class="sw s3" d="M-16 146 C 58 134, 146 162, 228 138 C 254 132, 274 138, 292 144"/>
      </svg>
    </div>
    <div class="v6-storm-rain-bg" aria-hidden="true"><div class="v6-rain-sheet"></div></div>`;
}
function __cardStormSparksHTML(){
  const pts=[
    {x:'16%',d:'2.6s',dl:'-0.4s',s:'0.56em',sw:'0.7em'},
    {x:'48%',d:'3.1s',dl:'-1.7s',s:'0.48em',sw:'-0.8em'},
    {x:'78%',d:'2.4s',dl:'-2.2s',s:'0.62em',sw:'0.6em'},
    {x:'88%',d:'3.2s',dl:'-1.1s',s:'0.44em',sw:'-0.6em'}
  ];
  return `<div class="v6-storm-rain-fg" aria-hidden="true"><div class="v6-rain-sheet fg"></div></div>
    <div class="v6-storm-fx" aria-hidden="true">${pts.map(p=>`<i class="v6-sp" style="--x:${p.x};--dur:${p.d};--del:${p.dl};--sz:${p.s};--sw:${p.sw}"></i>`).join('')}</div>`;
}
function __cardWinterBgHTML(){
  const bgFlakes=[
    {x:'16%',d:'5.6s',dl:'-0.9s',s:'0.42em',sw:'0.9em'},
    {x:'38%',d:'6.4s',dl:'-3.2s',s:'0.34em',sw:'-0.8em'},
    {x:'62%',d:'5.2s',dl:'-1.8s',s:'0.46em',sw:'1.0em'},
    {x:'82%',d:'6.1s',dl:'-4.1s',s:'0.36em',sw:'-0.9em'},
    {x:'50%',d:'5.9s',dl:'-2.5s',s:'0.40em',sw:'0.7em'}
  ];
  return `<div class="v6-winter-aurora" aria-hidden="true"></div>
    <div class="v6-winter-mist" aria-hidden="true"></div>
    <div class="v6-winter-wind" aria-hidden="true">
      <svg viewBox="0 0 260 220" preserveAspectRatio="none">
        <path class="ww w1" d="M-20 48 C 48 34, 124 66, 206 42 C 238 32, 265 40, 286 48"/>
        <path class="ww w2" d="M-16 112 C 62 94, 140 126, 220 98 C 252 88, 272 98, 290 106"/>
        <path class="ww w3" d="M-24 166 C 54 148, 128 180, 214 156 C 246 146, 268 156, 288 164"/>
      </svg>
    </div>
    <div class="v6-snow-bg" aria-hidden="true">${bgFlakes.map(f=>`<i class="v6-sn-dot" style="--x:${f.x};--dur:${f.d};--del:${f.dl};--sz:${f.s};--sw:${f.sw}"></i>`).join('')}</div>`;
}
function __cardWinterFgHTML(){
  const fgCrystals=[
    {x:'14%',d:'4.8s',dl:'-0.6s',s:'0.92em',sw:'1.1em',c:'#ffffff'},
    {x:'40%',d:'5.6s',dl:'-2.9s',s:'0.76em',sw:'-0.95em',c:'#bceeff'},
    {x:'72%',d:'4.5s',dl:'-1.5s',s:'0.88em',sw:'1.05em',c:'#dff7ff'},
    {x:'88%',d:'5.9s',dl:'-3.8s',s:'0.72em',sw:'-0.85em',c:'#a3e4ff'}
  ];
  return `<div class="v6-winter-frost" aria-hidden="true"></div>
    <div class="v6-snow-fg" aria-hidden="true">${fgCrystals.map(f=>`<i class="v6-sn-crys" style="--x:${f.x};--dur:${f.d};--del:${f.dl};--sz:${f.s};--sw:${f.sw}">${__winterFlakeSvg(f.c)}</i>`).join('')}</div>`;
}
function __cardHalloweenBgHTML(){
  const bats=[
    {x:'12%',y:'22%',d:'5.8s',dl:'-0.8s',s:'1.05em',dx:'4.5em',dy:'-1.2em'},
    {x:'66%',y:'14%',d:'6.6s',dl:'-3.4s',s:'0.88em',dx:'-4.2em',dy:'0.9em'},
    {x:'42%',y:'30%',d:'7.1s',dl:'-2.1s',s:'0.78em',dx:'3.6em',dy:'-0.9em'}
  ];
  return `<div class="v6-hal-moonpulse" aria-hidden="true"></div>
    <div class="v6-hal-fog" aria-hidden="true"></div>
    <div class="v6-hal-bats-bg" aria-hidden="true">${bats.map(b=>`<i class="v6-bat" style="--x:${b.x};--y:${b.y};--dur:${b.d};--del:${b.dl};--sz:${b.s};--dx:${b.dx};--dy:${b.dy}">${__halloweenBatSvg('#1c0829')}</i>`).join('')}</div>`;
}
function __cardHalloweenFgHTML(){
  const sparks=[
    {x:'18%',d:'3.1s',dl:'-0.4s',s:'0.44em',sw:'0.7em',c:'#ff982e'},
    {x:'34%',d:'3.7s',dl:'-1.9s',s:'0.36em',sw:'-0.6em',c:'#c966ff'},
    {x:'58%',d:'2.9s',dl:'-1.1s',s:'0.48em',sw:'0.8em',c:'#ffb747'},
    {x:'76%',d:'3.5s',dl:'-2.6s',s:'0.38em',sw:'-0.7em',c:'#b85cff'},
    {x:'88%',d:'4.0s',dl:'-0.9s',s:'0.34em',sw:'0.5em',c:'#ff7e29'}
  ];
  const batsFg=[
    {x:'68%',y:'20%',d:'5.2s',dl:'-1.3s',s:'1.2em',dx:'-3.4em',dy:'1.1em'},
    {x:'14%',y:'38%',d:'6.0s',dl:'-3.9s',s:'1.05em',dx:'2.8em',dy:'-1.4em'}
  ];
  return `<div class="v6-hal-bats-fg" aria-hidden="true">${batsFg.map(b=>`<i class="v6-bat" style="--x:${b.x};--y:${b.y};--dur:${b.d};--del:${b.dl};--sz:${b.s};--dx:${b.dx};--dy:${b.dy}">${__halloweenBatSvg('#12041a')}</i>`).join('')}</div>
    <div class="v6-hal-sparks" aria-hidden="true">${sparks.map(s=>`<i class="v6-hsp" style="--x:${s.x};--dur:${s.d};--del:${s.dl};--sz:${s.s};--sw:${s.sw};--sc:${s.c}"></i>`).join('')}</div>`;
}
function __cardYaldaBgHTML(){
  const stars=[
    {x:'14%',y:'14%',d:'2.6s',dl:'-0.4s',s:'0.78em',c:'#ffe9a8'},
    {x:'30%',y:'26%',d:'3.2s',dl:'-1.6s',s:'0.62em',c:'#ffd275'},
    {x:'52%',y:'10%',d:'2.9s',dl:'-0.9s',s:'0.84em',c:'#fff2c6'},
    {x:'72%',y:'22%',d:'3.5s',dl:'-2.3s',s:'0.68em',c:'#ffd980'},
    {x:'86%',y:'14%',d:'2.7s',dl:'-1.1s',s:'0.74em',c:'#ff9fb2'},
    {x:'42%',y:'38%',d:'3.4s',dl:'-2.7s',s:'0.56em',c:'#ffe49c'}
  ];
  return `<div class="v6-yalda-glow" aria-hidden="true"></div>
    <div class="v6-yalda-stars" aria-hidden="true">${stars.map(st=>`<i class="v6-ystar" style="--x:${st.x};--y:${st.y};--dur:${st.d};--del:${st.dl};--sz:${st.s}">${__yaldaStarSvg(st.c)}</i>`).join('')}</div>`;
}
function __cardYaldaFgHTML(){
  const motes=[
    {x:'16%',d:'3.8s',dl:'-0.5s',s:'0.40em',sw:'0.7em',c:'#ffd875'},
    {x:'44%',d:'4.3s',dl:'-2.1s',s:'0.34em',sw:'-0.6em',c:'#ff5c7c'},
    {x:'68%',d:'3.5s',dl:'-1.4s',s:'0.42em',sw:'0.8em',c:'#ffe8a6'},
    {x:'84%',d:'4.5s',dl:'-3.0s',s:'0.36em',sw:'-0.5em',c:'#5ce09e'}
  ];
  const jewels=[
    {x:'22%',d:'5.2s',dl:'-0.8s',s:'0.62em',sw:'1.0em',cls:'ruby'},
    {x:'58%',d:'5.9s',dl:'-2.9s',s:'0.56em',sw:'-0.9em',cls:'gold'},
    {x:'80%',d:'4.8s',dl:'-1.7s',s:'0.60em',sw:'0.8em',cls:'ruby'}
  ];
  return `<div class="v6-yalda-petals" aria-hidden="true">${jewels.map(j=>`<i class="v6-ypet ${j.cls}" style="--x:${j.x};--dur:${j.d};--del:${j.dl};--sz:${j.s};--sw:${j.sw}"></i>`).join('')}</div>
    <div class="v6-yalda-motes" aria-hidden="true">${motes.map(m=>`<i class="v6-ymote" style="--x:${m.x};--dur:${m.d};--del:${m.dl};--sz:${m.s};--sw:${m.sw};--mc:${m.c}"></i>`).join('')}</div>`;
}
function __cardValentineBgHTML(){
  const hearts=[
    {x:'16%',y:'26%',d:'3.4s',dl:'-0.4s',s:'0.88em',c:'#ff9ebb'},
    {x:'78%',y:'18%',d:'4.1s',dl:'-1.9s',s:'0.74em',c:'#ffd1df'},
    {x:'44%',y:'14%',d:'3.7s',dl:'-1.1s',s:'0.68em',c:'#ff6b98'},
    {x:'84%',y:'46%',d:'4.4s',dl:'-2.6s',s:'0.62em',c:'#ffe0eb'}
  ];
  return `<div class="v6-val-glow" aria-hidden="true"></div>
    <div class="v6-val-bokeh" aria-hidden="true">${hearts.map(h=>`<i class="v6-vhb" style="--x:${h.x};--y:${h.y};--dur:${h.d};--del:${h.dl};--sz:${h.s}">${__valentineHeartSvg(h.c)}</i>`).join('')}</div>`;
}
function __cardValentineFgHTML(){
  const petals=[
    {x:'16%',d:'4.8s',dl:'-0.8s',s:'0.72em',sw:'1.1em',c:'#ff4d7e'},
    {x:'46%',d:'5.6s',dl:'-2.7s',s:'0.64em',sw:'-0.95em',c:'#ff80a6'},
    {x:'76%',d:'4.5s',dl:'-1.5s',s:'0.70em',sw:'0.9em',c:'#e61e56'}
  ];
  const floatH=[
    {x:'20%',d:'3.8s',dl:'-0.5s',s:'0.66em',sw:'0.65em',c:'#ff8fb3'},
    {x:'64%',d:'4.2s',dl:'-2.0s',s:'0.58em',sw:'-0.6em',c:'#ffe0eb'},
    {x:'86%',d:'3.6s',dl:'-1.3s',s:'0.62em',sw:'0.5em',c:'#ff5c8a'}
  ];
  return `<div class="v6-val-petals" aria-hidden="true">${petals.map(p=>`<i class="v6-vpet" style="--x:${p.x};--dur:${p.d};--del:${p.dl};--sz:${p.s};--sw:${p.sw}">${__valentinePetalSvg(p.c)}</i>`).join('')}</div>
    <div class="v6-val-hearts" aria-hidden="true">${floatH.map(h=>`<i class="v6-vhrt" style="--x:${h.x};--dur:${h.d};--del:${h.dl};--sz:${h.s};--sw:${h.sw}">${__valentineHeartSvg(h.c)}</i>`).join('')}</div>`;
}
function __cardNowruzBgHTML(){
  return `<div class="v6-now-sun" aria-hidden="true"></div>
    <div class="v6-now-breeze" aria-hidden="true">
      <svg viewBox="0 0 260 220" preserveAspectRatio="none">
        <path class="nw p1" d="M-24 54 C 46 38, 118 72, 194 46 C 228 36, 256 42, 286 52"/>
        <path class="nw p2" d="M-18 110 C 60 90, 134 128, 212 98 C 244 86, 268 94, 290 104"/>
        <path class="nw p3" d="M-22 162 C 52 144, 126 178, 206 150 C 238 140, 264 148, 288 158"/>
      </svg>
    </div>`;
}
function __cardNowruzFgHTML(){
  const blooms=[
    {x:'14%',d:'4.7s',dl:'-0.7s',s:'0.86em',sw:'1.1em',c:'#ffd4e4'},
    {x:'40%',d:'5.5s',dl:'-2.6s',s:'0.74em',sw:'-0.95em',c:'#ffeef5'},
    {x:'68%',d:'4.4s',dl:'-1.5s',s:'0.82em',sw:'1.0em',c:'#ffc4da'},
    {x:'88%',d:'5.2s',dl:'-3.4s',s:'0.70em',sw:'-0.8em',c:'#ffe3ee'}
  ];
  const motes=[
    {x:'24%',d:'3.9s',dl:'-0.5s',s:'0.36em',sw:'0.7em',c:'#45f2d8'},
    {x:'56%',d:'4.3s',dl:'-2.1s',s:'0.38em',sw:'-0.6em',c:'#ffe178'},
    {x:'82%',d:'3.6s',dl:'-1.3s',s:'0.34em',sw:'0.6em',c:'#75ffd8'}
  ];
  return `<div class="v6-now-blooms" aria-hidden="true">${blooms.map(b=>`<i class="v6-nblm" style="--x:${b.x};--dur:${b.d};--del:${b.dl};--sz:${b.s};--sw:${b.sw}">${__nowruzBlossomSvg(b.c)}</i>`).join('')}</div>
    <div class="v6-now-motes" aria-hidden="true">${motes.map(m=>`<i class="v6-nmote" style="--x:${m.x};--dur:${m.d};--del:${m.dl};--sz:${m.s};--sw:${m.sw};--mc:${m.c}"></i>`).join('')}</div>`;
}
function __cardChristmasBgHTML(){
  const lights=[
    {x:'12%',y:'10%',d:'2.2s',dl:'-0.2s',c:'#ffd45e'},
    {x:'30%',y:'7%',d:'2.7s',dl:'-1.1s',c:'#ff4d68'},
    {x:'50%',y:'9%',d:'2.4s',dl:'-0.7s',c:'#ffe894'},
    {x:'70%',y:'7%',d:'2.9s',dl:'-1.6s',c:'#42e88a'},
    {x:'88%',y:'11%',d:'2.3s',dl:'-0.5s',c:'#ffd45e'}
  ];
  return `<div class="v6-xms-glow" aria-hidden="true"></div>
    <div class="v6-xms-lights" aria-hidden="true">${lights.map(l=>`<i class="v6-xlit" style="--x:${l.x};--y:${l.y};--dur:${l.d};--del:${l.dl};--lc:${l.c}"></i>`).join('')}</div>`;
}
function __cardChristmasFgHTML(){
  const flakes=[
    {x:'14%',d:'4.9s',dl:'-0.6s',s:'0.80em',sw:'0.95em',c:'#fff7d1'},
    {x:'42%',d:'5.7s',dl:'-2.8s',s:'0.70em',sw:'-0.85em',c:'#e8faff'},
    {x:'72%',d:'4.6s',dl:'-1.4s',s:'0.78em',sw:'0.9em',c:'#ffe78c'},
    {x:'88%',d:'5.8s',dl:'-3.6s',s:'0.66em',sw:'-0.8em',c:'#ffffff'}
  ];
  const stars=[
    {x:'22%',y:'22%',d:'2.8s',dl:'-0.4s',s:'0.68em',c:'#ffeb99'},
    {x:'76%',y:'18%',d:'3.3s',dl:'-1.8s',s:'0.62em',c:'#ffd45e'}
  ];
  return `<div class="v6-xms-snow" aria-hidden="true">${flakes.map(f=>`<i class="v6-xflk" style="--x:${f.x};--dur:${f.d};--del:${f.dl};--sz:${f.s};--sw:${f.sw}">${__winterFlakeSvg(f.c)}</i>`).join('')}</div>
    <div class="v6-xms-stars" aria-hidden="true">${stars.map(s=>`<i class="v6-xstr" style="--x:${s.x};--y:${s.y};--dur:${s.d};--del:${s.dl};--sz:${s.s}">${__christmasStarSvg(s.c)}</i>`).join('')}</div>`;
}
function __cardChaharshanbeBgHTML(){
  const bursts=[
    {x:'20%',y:'20%',d:'3.2s',dl:'-0.4s',s:'1.45em',c:'#ffd86b'},
    {x:'78%',y:'18%',d:'3.8s',dl:'-1.9s',s:'1.25em',c:'#ff683b'},
    {x:'52%',y:'12%',d:'3.5s',dl:'-2.6s',s:'1.05em',c:'#ffeb9c'}
  ];
  return `<div class="v6-cha-hearth" aria-hidden="true"></div>
    <div class="v6-cha-bursts" aria-hidden="true">${bursts.map(b=>`<i class="v6-cbst" style="--x:${b.x};--y:${b.y};--dur:${b.d};--del:${b.dl};--sz:${b.s}">${__chaharshanbeBurstSvg(b.c)}</i>`).join('')}</div>`;
}
function __cardChaharshanbeFgHTML(){
  const sparks=[
    {x:'14%',d:'2.9s',dl:'-0.3s',s:'0.44em',sw:'0.7em',c:'#ffe16b'},
    {x:'32%',d:'3.4s',dl:'-1.6s',s:'0.38em',sw:'-0.6em',c:'#ff7029'},
    {x:'54%',d:'2.7s',dl:'-1.0s',s:'0.48em',sw:'0.8em',c:'#fff0a8'},
    {x:'74%',d:'3.2s',dl:'-2.2s',s:'0.40em',sw:'-0.7em',c:'#ff4b24'},
    {x:'88%',d:'3.6s',dl:'-0.8s',s:'0.36em',sw:'0.55em',c:'#ffc94a'}
  ];
  const flames=[
    {x:'14%',d:'1.8s',dl:'-0.2s',s:'1.05em',c:'#ff7a1f'},
    {x:'46%',d:'2.1s',dl:'-0.9s',s:'1.12em',c:'#ff5614'},
    {x:'82%',d:'1.9s',dl:'-1.4s',s:'1.00em',c:'#ff8826'}
  ];
  return `<div class="v6-cha-flames" aria-hidden="true">${flames.map(f=>`<i class="v6-cflm" style="--x:${f.x};--dur:${f.d};--del:${f.dl};--sz:${f.s}">${__chaharshanbeFlameSvg(f.c)}</i>`).join('')}</div>
    <div class="v6-cha-sparks" aria-hidden="true">${sparks.map(s=>`<i class="v6-cspk" style="--x:${s.x};--dur:${s.d};--del:${s.dl};--sz:${s.s};--sw:${s.sw};--sc:${s.c}"></i>`).join('')}</div>`;
}
function __cardSaharaBgHTML(){
  return `<div class="v6-sah-mirage" aria-hidden="true"></div>
    <div class="v6-sah-dust" aria-hidden="true"></div>
    <div class="v6-sah-wind" aria-hidden="true">
      <svg viewBox="0 0 260 220" preserveAspectRatio="none">
        <path class="shw p1" d="M-24 58 C 52 40, 128 76, 206 48 C 236 38, 260 44, 286 54"/>
        <path class="shw p2" d="M-18 114 C 60 94, 138 130, 218 100 C 246 88, 270 96, 290 106"/>
        <path class="shw p3" d="M-20 166 C 54 148, 130 182, 212 154 C 242 144, 266 152, 288 162"/>
      </svg>
    </div>`;
}
function __cardSaharaFgHTML(){
  const grains=[
    {x:'14%',y:'62%',d:'2.8s',dl:'-0.4s',s:'0.36em',c:'#ffe18a'},
    {x:'36%',y:'38%',d:'3.3s',dl:'-1.7s',s:'0.30em',c:'#ffb84d'},
    {x:'58%',y:'70%',d:'2.6s',dl:'-1.1s',s:'0.38em',c:'#fff0b8'},
    {x:'78%',y:'46%',d:'3.1s',dl:'-2.2s',s:'0.32em',c:'#ffd26b'},
    {x:'24%',y:'24%',d:'3.5s',dl:'-0.9s',s:'0.28em',c:'#ffe79c'}
  ];
  return `<div class="v6-sah-grains" aria-hidden="true">${grains.map(g=>`<i class="v6-sgrn" style="--x:${g.x};--y:${g.y};--dur:${g.d};--del:${g.dl};--sz:${g.s};--gc:${g.c}"></i>`).join('')}</div>`;
}


function __doomsdayEmblemSvg(col){
  var c=col||'#3eff92';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2 20,7 22,16 12,22 2,16 4,7" fill="#0e261a" stroke="'+c+'" stroke-width="1.6"/><polygon points="12,6 17,18 14,18 12,13 10,18 7,18" fill="'+c+'"/><polygon points="7,10 10,11 10,12.5 7,12" fill="#e6fff2"/><polygon points="17,10 14,11 14,12.5 17,12" fill="#e6fff2"/></svg>';
}
function __cardDoomsdayBgHTML(){
  return '<div class="v6-doom-rift" aria-hidden="true"></div>'
    +'<div class="v6-doom-runes" aria-hidden="true"><svg viewBox="0 0 220 220" preserveAspectRatio="xMidYMid meet">'
      +'<g class="dr-spin" transform="translate(110,110)" fill="none" stroke="#3eff92">'
        +'<polygon points="0,-78 68,-39 68,39 0,78 -68,39 -68,-39" stroke-width="1.8" opacity=".45"/>'
        +'<polygon points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27" stroke-width="1.4" stroke-dasharray="10 6" opacity=".6"/>'
        +'<circle r="92" stroke-width="1.2" stroke-dasharray="6 10" opacity=".36"/>'
      +'</g>'
    +'</svg></div>'
    +'<div class="v6-doom-energy" aria-hidden="true"><svg viewBox="0 0 260 220" preserveAspectRatio="none">'
      +'<path class="dw d1" d="M-18 52 C48 34,118 72,188 44 C224 30,254 42,284 54"/>'
      +'<path class="dw d2" d="M-20 116 C56 96,136 134,210 104 C240 92,266 104,290 114"/>'
      +'<path class="dw d3" d="M-14 174 C52 156,128 188,204 162 C236 152,264 162,286 172"/>'
    +'</svg></div>';
}
function __cardDoomsdayFgHTML(){
  var sparks=[
    {x:'14%',d:'6.4s',dl:'-0.8s',s:'0.36em',sw:'0.7em',c:'#3eff92'},
    {x:'30%',d:'7.6s',dl:'-3.4s',s:'0.30em',sw:'-0.6em',c:'#d8ffea'},
    {x:'52%',d:'6.0s',dl:'-1.9s',s:'0.40em',sw:'0.8em',c:'#24e875'},
    {x:'72%',d:'7.2s',dl:'-4.5s',s:'0.32em',sw:'-0.7em',c:'#a8ffcf'},
    {x:'86%',d:'6.8s',dl:'-2.6s',s:'0.34em',sw:'0.6em',c:'#3eff92'}
  ];
  return '<div class="v6-doom-bolts" aria-hidden="true"></div>'
    +'<div class="v6-doom-sparks" aria-hidden="true">'+sparks.map(function(s){return '<i class="v6-dspk" style="--x:'+s.x+';--dur:'+s.d+';--del:'+s.dl+';--sz:'+s.s+';--sw:'+s.sw+';--dc:'+s.c+'"></i>'}).join('')+'</div>';
}

function __v6CornerUnit(kind){
  switch(kind){
    case 'doomsday':
      return '<circle r="9.8" fill="#091a12" stroke="#5cff9e" stroke-width="1.5"/>'
        +'<g transform="translate(-2.6,0)"><g class="vf-wl vf-med"><path d="M0 -2 L-11 -10 L-24 -4 L-16 3 L-21 9 L-7 6 Z" fill="#8298a6" stroke="#08140e" stroke-width="1.25" stroke-linejoin="round"/><path d="M-3 0 L-16 -2" stroke="#42ff96" stroke-width="1"/></g></g>'
        +'<g transform="translate(2.6,0)"><g class="vf-wr vf-med"><path d="M0 -2 L11 -10 L24 -4 L16 3 L21 9 L7 6 Z" fill="#8298a6" stroke="#08140e" stroke-width="1.25" stroke-linejoin="round"/><path d="M3 0 L16 -2" stroke="#42ff96" stroke-width="1"/></g></g>'
        +'<g class="vf-spin"><polygon points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5" fill="none" stroke="#3eff92" stroke-width="1.7"/></g>'
        +'<polygon points="-5,-6 5,-6 6,3 0,8 -6,3" fill="#c7d8e2" stroke="#07120c" stroke-width="1"/>'
        +'<circle cx="-2.1" cy="-1.2" r="1.4" fill="#3eff92" class="vf-eye"/><circle cx="2.1" cy="-1.2" r="1.4" fill="#3eff92" class="vf-eye"/>';
    case 'halloween':
      return '<circle r="9.5" fill="#1b0829" stroke="#f59b38" stroke-width="1.5"/>'
        +'<circle r="6.8" fill="#32114a" stroke="#b95cff" stroke-width=".9"/>'
        +'<g transform="translate(-2.4,-1)"><g class="vf-wl vf-fast"><path d="M0 0 C-5 -10 -16 -12 -24 -4 C-18 .5 -15 4.5 -17 9.5 C-11 4.5 -6 4.5 0 6.5 Z" fill="#13051d" stroke="#ff9d3b" stroke-width="1.35" stroke-linejoin="round"/><path d="M-2 -1 C-8 -6 -14 -6 -19 -2" fill="none" stroke="#d57aff" stroke-width=".85" opacity=".75"/></g></g>'
        +'<g transform="translate(2.4,-1)"><g class="vf-wr vf-fast"><path d="M0 0 C5 -10 16 -12 24 -4 C18 .5 15 4.5 17 9.5 C11 4.5 6 4.5 0 6.5 Z" fill="#13051d" stroke="#ff9d3b" stroke-width="1.35" stroke-linejoin="round"/><path d="M2 -1 C8 -6 14 -6 19 -2" fill="none" stroke="#d57aff" stroke-width=".85" opacity=".75"/></g></g>'
        +'<path d="M-3.4 -5.5 L-5.2 -11 L-1.2 -7.2 L1.2 -7.2 L5.2 -11 L3.4 -5.5 C4.8 -2 4.4 4.5 0 8.5 C-4.4 4.5 -4.8 -2 -3.4 -5.5 Z" fill="#190726" stroke="#ffae4a" stroke-width="1.2" stroke-linejoin="round"/>'
        +'<circle cx="-1.9" cy="-3.2" r="1.35" fill="#ffea75" class="vf-eye"/>'
        +'<circle cx="1.9" cy="-3.2" r="1.35" fill="#ffea75" class="vf-eye"/>';
    case 'autumn':
      return '<circle r="9.2" fill="#2e1006" stroke="#ffd27d" stroke-width="1.5"/>'
        +'<circle r="6.6" fill="#6b1f0c" stroke="#e3822c" stroke-width=".9"/>'
        +'<g transform="translate(-2,3)"><g class="vf-wl vf-med"><path d="M0 0 L-6 -4 L-18 -2 L-13 -9 L-21 -15 L-11 -15 L-12 -22 L-4 -16 L0 -23 L0 0 Z" fill="#f08226" stroke="#2d0c04" stroke-width="1.2" stroke-linejoin="round"/><path d="M-1 -2 L-13 -13" stroke="#ffeab3" stroke-width=".95" stroke-linecap="round"/></g></g>'
        +'<g transform="translate(2,3)"><g class="vf-wr vf-med"><path d="M0 0 L6 -4 L18 -2 L13 -9 L21 -15 L11 -15 L12 -22 L4 -16 L0 -23 L0 0 Z" fill="#ffad3b" stroke="#2d0c04" stroke-width="1.2" stroke-linejoin="round"/><path d="M1 -2 L13 -13" stroke="#fff2c6" stroke-width=".95" stroke-linecap="round"/></g></g>'
        +'<g class="vf-leaf-c"><path d="M0 -17 L3.2 -8 L11 -11 L8 -3 L15 -1 L9 4 L11 10 L3 8 L0 13 L-3 8 L-11 10 L-9 4 L-15 -1 L-8 -3 L-11 -11 L-3.2 -8 Z" fill="#ffd269" stroke="#361005" stroke-width="1.15" stroke-linejoin="round"/><path d="M0 -12 L0 9" stroke="#6b1d08" stroke-width="1"/></g>';
    case 'winter':
      return '<circle r="9.4" fill="#092138" stroke="#dff7ff" stroke-width="1.5"/>'
        +'<g transform="translate(-2.5,0)"><g class="vf-wl vf-med"><path d="M0 0 L-10 -9 L-22 -5 L-15 2 L-20 8 L-8 6 Z" fill="#9be6ff" stroke="#0b2f4e" stroke-width="1.2" stroke-linejoin="round"/></g></g>'
        +'<g transform="translate(2.5,0)"><g class="vf-wr vf-med"><path d="M0 0 L10 -9 L22 -5 L15 2 L20 8 L8 6 Z" fill="#9be6ff" stroke="#0b2f4e" stroke-width="1.2" stroke-linejoin="round"/></g></g>'
        +'<g class="vf-spin"><path d="M0 -14 L0 14 M-12.1 -7 L12.1 7 M-12.1 7 L12.1 -7 M-3.5 -10 L0 -7 L3.5 -10 M-3.5 10 L0 7 L3.5 10" stroke="#082844" stroke-width="2.8" stroke-linecap="round"/><path d="M0 -14 L0 14 M-12.1 -7 L12.1 7 M-12.1 7 L12.1 -7 M-3.5 -10 L0 -7 L3.5 -10 M-3.5 10 L0 7 L3.5 10" stroke="#ffffff" stroke-width="1.45" stroke-linecap="round"/></g>'
        +'<circle r="3.2" fill="#e8fcff" stroke="#1b7ec4" stroke-width="1" class="vf-eye"/>';
    case 'storm':
      return '<circle r="9.5" fill="#0b1826" stroke="#9ee0ff" stroke-width="1.5"/>'
        +'<g transform="translate(-2.4,0)"><g class="vf-wl vf-fast"><path d="M0 -2 L-11 -9 L-22 -3 L-14 3 L-19 9 L-7 6 Z" fill="#49bdff" stroke="#071829" stroke-width="1.2" stroke-linejoin="round"/></g></g>'
        +'<g transform="translate(2.4,0)"><g class="vf-wr vf-fast"><path d="M0 -2 L11 -9 L22 -3 L14 3 L19 9 L7 6 Z" fill="#49bdff" stroke="#071829" stroke-width="1.2" stroke-linejoin="round"/></g></g>'
        +'<path class="vf-arc" d="M-16 -11 L-9 -5 L-13 0 M16 -11 L9 -5 L13 0" fill="none" stroke="#e6fbff" stroke-width="1.4" stroke-linecap="round"/>'
        +'<g class="vf-bolt-p"><path d="M3 -14 L-8 1 L-1 1 L-4 14 L9 -2 L1 -2 Z" fill="#ffffff" stroke="#0c4478" stroke-width="1.25" stroke-linejoin="round"/></g>';
    case 'sahara':
      return '<circle r="9.6" fill="#2e1405" stroke="#ffe599" stroke-width="1.5"/>'
        +'<g transform="translate(-2.6,0)"><g class="vf-wl vf-med"><path d="M0 -2 C-7 -10 -16 -10 -23 -4 C-18 1 -13 2 -19 7 C-12 7 -6 5 0 4 Z" fill="#f5b642" stroke="#3b1704" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3 0 L-16 -2" stroke="#fff5c8" stroke-width=".9"/></g></g>'
        +'<g transform="translate(2.6,0)"><g class="vf-wr vf-med"><path d="M0 -2 C7 -10 16 -10 23 -4 C18 1 13 2 19 7 C12 7 6 5 0 4 Z" fill="#f5b642" stroke="#3b1704" stroke-width="1.2" stroke-linejoin="round"/><path d="M3 0 L16 -2" stroke="#fff5c8" stroke-width=".9"/></g></g>'
        +'<g class="vf-spin-slow"><polygon points="0,-12 3,-3 12,0 3,3 0,12 -3,3 -12,0 -3,-3" fill="#ffd257" stroke="#421b04" stroke-width="1"/></g>'
        +'<circle r="4.2" fill="#1ca8a8" stroke="#fff5c8" stroke-width="1.1" class="vf-eye"/>';
    case 'yalda':
      return '<circle r="9.6" fill="#2e0712" stroke="#ffe399" stroke-width="1.5"/>'
        +'<g transform="translate(-2.5,0)"><g class="vf-wl vf-med"><path d="M0 -2 C-7 -9 -15 -9 -21 -3 C-16 2 -12 4 -16 8 C-10 6 -5 5 0 4 Z" fill="#e8aa38" stroke="#3d0713" stroke-width="1.15"/><circle cx="-11" cy="-2" r="2" fill="#1fa368"/></g></g>'
        +'<g transform="translate(2.5,0)"><g class="vf-wr vf-med"><path d="M0 -2 C7 -9 15 -9 21 -3 C16 2 12 4 16 8 C10 6 5 5 0 4 Z" fill="#e8aa38" stroke="#3d0713" stroke-width="1.15"/><circle cx="11" cy="-2" r="2" fill="#1fa368"/></g></g>'
        +'<g class="vf-beat"><path d="M-4 -8 L-5.5 -13.5 L-1.5 -10 L0 -14 L1.5 -10 L5.5 -13.5 L4 -8 Z" fill="#ffd978" stroke="#3d0713" stroke-width=".9"/><circle cx="0" cy="1.5" r="7.8" fill="#d4153a" stroke="#ffe399" stroke-width="1.2"/><circle cx="-2.4" cy="-0.5" r="1.5" fill="#ffb3c4" class="vf-eye"/><circle cx="2.2" cy="2.6" r="1.3" fill="#ffd9e2" class="vf-eye"/></g>';
    case 'valentine':
      return '<circle r="9.4" fill="#380719" stroke="#ffdbe6" stroke-width="1.5"/>'
        +'<g transform="translate(-2.4,-1)"><g class="vf-wl vf-fast"><path d="M0 0 C-6 -9 -16 -10 -23 -3 C-18 1 -14 3 -18 8 C-11 7 -5 5 0 4 Z" fill="#fff0f5" stroke="#8c163b" stroke-width="1.15" stroke-linejoin="round"/></g></g>'
        +'<g transform="translate(2.4,-1)"><g class="vf-wr vf-fast"><path d="M0 0 C6 -9 16 -10 23 -3 C18 1 14 3 18 8 C11 7 5 5 0 4 Z" fill="#fff0f5" stroke="#8c163b" stroke-width="1.15" stroke-linejoin="round"/></g></g>'
        +'<g class="vf-beat"><path d="M0 9.5 C-9 3 -12.5 -3.5 -9 -8.5 C-5.5 -13 0 -8.5 0 -4 C0 -8.5 5.5 -13 9 -8.5 C12.5 -3.5 9 3 0 9.5 Z" fill="#ff2e6c" stroke="#45051b" stroke-width="1.2" stroke-linejoin="round"/><path d="M-4.5 -6.5 C-6.2 -5 -6.2 -2.5 -3.8 0" fill="none" stroke="#ffe6ef" stroke-width="1.1" stroke-linecap="round"/></g>';
    case 'nowruz':
      return '<circle r="9.6" fill="#07332f" stroke="#ffeaa6" stroke-width="1.5"/>'
        +'<g><circle cx="0" cy="-6" r="4.2" fill="#ffd9e6" stroke="#7a2444" stroke-width=".8"/><circle cx="5.7" cy="-1.8" r="4.2" fill="#ffe8f0" stroke="#7a2444" stroke-width=".8"/><circle cx="3.5" cy="4.9" r="4.2" fill="#ffd9e6" stroke="#7a2444" stroke-width=".8"/><circle cx="-3.5" cy="4.9" r="4.2" fill="#ffe8f0" stroke="#7a2444" stroke-width=".8"/><circle cx="-5.7" cy="-1.8" r="4.2" fill="#ffd9e6" stroke="#7a2444" stroke-width=".8"/></g>'
        +'<g transform="translate(-1.4,0)"><g class="vf-bfly-l"><path d="M0 0 C-6 -11 -18 -11 -19 -2 C-19 4 -10 5 -2 2 C-9 6 -14 11 -9 13 C-4 14 0 8 0 2 Z" fill="#39ebd6" stroke="#06332e" stroke-width="1.1"/><circle cx="-11" cy="-3" r="2.1" fill="#ffe485"/></g></g>'
        +'<g transform="translate(1.4,0)"><g class="vf-bfly-r"><path d="M0 0 C6 -11 18 -11 19 -2 C19 4 10 5 2 2 C9 6 14 11 9 13 C4 14 0 8 0 2 Z" fill="#39ebd6" stroke="#06332e" stroke-width="1.1"/><circle cx="11" cy="-3" r="2.1" fill="#ffe485"/></g></g>'
        +'<ellipse cx="0" cy="1" rx="1.6" ry="6.5" fill="#ffd257" stroke="#3d2404" stroke-width=".8"/>';
    case 'christmas':
      return '<circle r="9.6" fill="#0b331d" stroke="#ffe8a3" stroke-width="1.5"/>'
        +'<g transform="translate(-2,1)"><g class="vf-wl vf-med"><path d="M0 0 Q-12 -11 -19 -2 Q-12 7 0 4 Z" fill="#1c8c49" stroke="#062613" stroke-width="1.1"/></g></g>'
        +'<g transform="translate(2,1)"><g class="vf-wr vf-med"><path d="M0 0 Q12 -11 19 -2 Q12 7 0 4 Z" fill="#1c8c49" stroke="#062613" stroke-width="1.1"/></g></g>'
        +'<g transform="translate(0,-6)"><g class="vf-bell"><path d="M-7 13 L7 13 L5.2 4 C5 -1 3 -4 0 -4 C-3 -4 -5 -1 -5.2 4 Z" fill="#ffd257" stroke="#523004" stroke-width="1.15" stroke-linejoin="round"/><circle cx="0" cy="14.5" r="2.4" fill="#ffae2b" stroke="#523004" stroke-width=".9"/></g></g>'
        +'<circle cx="-3.2" cy="-5" r="2.8" fill="#eb1e3b" stroke="#4f040f" stroke-width=".8"/><circle cx="3.2" cy="-5" r="2.8" fill="#eb1e3b" stroke="#4f040f" stroke-width=".8"/><circle cx="0" cy="-7.2" r="3" fill="#ff3b56" stroke="#4f040f" stroke-width=".8" class="vf-eye"/>';
    case 'chaharshanbe':
      return '<circle r="9.6" fill="#290904" stroke="#ffd885" stroke-width="1.5"/>'
        +'<path d="M-11 4 L11 4 L7.5 10.5 L-7.5 10.5 Z" fill="#b85a1a" stroke="#2b0903" stroke-width="1.1" stroke-linejoin="round"/>'
        +'<g transform="translate(-4,4)"><g class="vf-flm-l"><path d="M0 0 C-6 -5 -7 -13 -2 -19 C0 -13 3 -9 2 0 Z" fill="#ff5519" stroke="#420902" stroke-width=".9"/></g></g>'
        +'<g transform="translate(4,4)"><g class="vf-flm-r"><path d="M0 0 C6 -5 7 -13 2 -19 C0 -13 -3 -9 -2 0 Z" fill="#ff5519" stroke="#420902" stroke-width=".9"/></g></g>'
        +'<g transform="translate(0,5)"><g class="vf-flm-c"><path d="M0 0 C-6 -6 -7 -15 0 -23 C7 -15 6 -6 0 0 Z" fill="#ff9424" stroke="#420902" stroke-width="1"/><path d="M0 -1 C-3 -5 -3.5 -11 0 -16 C3.5 -11 3 -5 0 -1 Z" fill="#fff5b5"/></g></g>';
    case 'legendary':
      return '<circle r="9.6" fill="#2b1d06" stroke="#ffea9c" stroke-width="1.6"/>'
        +'<g transform="translate(-2.5,0)"><g class="vf-wl vf-med"><path d="M0 -2 C-7 -10 -16 -10 -23 -4 C-18 1 -13 3 -19 8 C-11 7 -6 5 0 4 Z" fill="#f5c249" stroke="#3d2604" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3 0 L-16 -2" stroke="#fff7d1" stroke-width=".9"/></g></g>'
        +'<g transform="translate(2.5,0)"><g class="vf-wr vf-med"><path d="M0 -2 C7 -10 16 -10 23 -4 C18 1 13 3 19 8 C11 7 6 5 0 4 Z" fill="#f5c249" stroke="#3d2604" stroke-width="1.2" stroke-linejoin="round"/><path d="M3 0 L16 -2" stroke="#fff7d1" stroke-width=".9"/></g></g>'
        +'<g class="vf-beat"><polygon points="0,-11 2.9,-3.2 11,-3.2 4.5,1.8 6.8,9.8 0,5 -6.8,9.8 -4.5,1.8 -11,-3.2 -2.9,-3.2" fill="#ffe482" stroke="#4a2c04" stroke-width="1.1" stroke-linejoin="round"/><circle r="2.6" fill="#ffffff" class="vf-eye"/></g>';
    case 'epic':
      return '<circle r="9.2" fill="#1f0d33" stroke="#e0b3ff" stroke-width="1.5"/>'
        +'<g transform="translate(-2.4,0)"><g class="vf-wl vf-med"><path d="M0 -2 L-11 -9 L-21 -3 L-14 3 L-18 8 L-7 6 Z" fill="#b76eff" stroke="#1c0830" stroke-width="1.15" stroke-linejoin="round"/></g></g>'
        +'<g transform="translate(2.4,0)"><g class="vf-wr vf-med"><path d="M0 -2 L11 -9 L21 -3 L14 3 L18 8 L7 6 Z" fill="#b76eff" stroke="#1c0830" stroke-width="1.15" stroke-linejoin="round"/></g></g>'
        +'<g class="vf-beat"><polygon points="0,-10 7,0 0,10 -7,0" fill="#e5a8ff" stroke="#24083d" stroke-width="1.15"/><circle r="2.5" fill="#ffffff" class="vf-eye"/></g>';
    case 'rare':
      return '<circle r="8.6" fill="#0d2138" stroke="#a6d8ff" stroke-width="1.4"/>'
        +'<g transform="translate(-2.2,0)"><g class="vf-wl vf-slow"><path d="M0 -2 L-9 -7 L-18 -2 L-12 4 L-5 4 Z" fill="#5cb3ff" stroke="#091b30" stroke-width="1.1" stroke-linejoin="round"/></g></g>'
        +'<g transform="translate(2.2,0)"><g class="vf-wr vf-slow"><path d="M0 -2 L9 -7 L18 -2 L12 4 L5 4 Z" fill="#5cb3ff" stroke="#091b30" stroke-width="1.1" stroke-linejoin="round"/></g></g>'
        +'<polygon points="0,-8.5 5.5,0 0,8.5 -5.5,0" fill="#bfe6ff" stroke="#0a223d" stroke-width="1.05" class="vf-eye"/>';
    default:
      return '<circle r="8.2" fill="#261c14" stroke="#d4a672" stroke-width="1.35"/>'
        +'<g transform="translate(-2,0)"><g class="vf-wl vf-slow"><path d="M0 -2 L-8 -6 L-15 -1 L-10 4 L-4 3 Z" fill="#b88454" stroke="#1f140d" stroke-width="1"/></g></g>'
        +'<g transform="translate(2,0)"><g class="vf-wr vf-slow"><path d="M0 -2 L8 -6 L15 -1 L10 4 L4 3 Z" fill="#b88454" stroke="#1f140d" stroke-width="1"/></g></g>'
        +'<circle r="3.4" fill="#e6be8a" stroke="#2b1b10" stroke-width="1"/>';
  }
}

function __v6TopCrestHTML(kind){
  if(kind==='doomsday'){
    return '<g transform="translate(260,34)">'
      +'<g transform="translate(-18,0)"><g class="vf-wl vf-med"><path d="M0 -2 C-9 -10 -22 -9 -30 -2 C-22 2 -16 4 -22 8 C-13 7 -6 5 0 4 Z" fill="#7d94a1" stroke="#08140e" stroke-width="1.2"/></g></g>'
      +'<g transform="translate(18,0)"><g class="vf-wr vf-med"><path d="M0 -2 C9 -10 22 -9 30 -2 C22 2 16 4 22 8 C13 7 6 5 0 4 Z" fill="#7d94a1" stroke="#08140e" stroke-width="1.2"/></g></g>'
      +'<g class="vf-spin-slow"><polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="none" stroke="#3eff92" stroke-width="1.6" stroke-dasharray="7 4"/></g>'
      +'<circle cx="-5.5" cy="-1" r="2.1" fill="#4dff9c" class="vf-eye"/><circle cx="5.5" cy="-1" r="2.1" fill="#4dff9c" class="vf-eye"/></g>';
  }
  if(kind==='halloween'){
    return '<g transform="translate(260,34)">'
      +'<g transform="translate(-19,0)"><g class="vf-wl vf-fast"><path d="M0 -2 C-8 -11 -18 -11 -26 -4 C-20 1 -16 4 -18 8 C-11 5 -5 4 0 5 Z" fill="#160624" stroke="#ff9d3b" stroke-width="1.2"/></g></g>'
      +'<g transform="translate(19,0)"><g class="vf-wr vf-fast"><path d="M0 -2 C8 -11 18 -11 26 -4 C20 1 16 4 18 8 C11 5 5 4 0 5 Z" fill="#160624" stroke="#ff9d3b" stroke-width="1.2"/></g></g>'
      +'<circle r="15" fill="none" stroke="#ffb84d" stroke-width="1.5" class="vf-eye"/></g>';
  }
  if(kind==='legendary'){
    return '<g transform="translate(260,34)">'
      +'<g transform="translate(-16,0)"><g class="vf-wl vf-med"><path d="M0 -2 C-9 -10 -22 -9 -30 -2 C-22 2 -16 4 -22 8 C-13 7 -6 5 0 4 Z" fill="#f5c249" stroke="#3d2604" stroke-width="1.2"/></g></g>'
      +'<g transform="translate(16,0)"><g class="vf-wr vf-med"><path d="M0 -2 C9 -10 22 -9 30 -2 C22 2 16 4 22 8 C13 7 6 5 0 4 Z" fill="#f5c249" stroke="#3d2604" stroke-width="1.2"/></g></g>'
      +'<circle r="16" fill="#2b1b05" stroke="#ffea9c" stroke-width="1.8"/>'
      +'<g class="vf-beat"><polygon points="0,-11 3,-3.2 11,-3.2 4.6,1.8 6.8,9.8 0,5 -6.8,9.8 -4.6,1.8 -11,-3.2 -3,-3.2" fill="#ffe680" stroke="#472a03" stroke-width="1.1"/></g></g>';
  }
  if(kind==='epic'){
    return '<g transform="translate(260,34)">'
      +'<g transform="translate(-14,0)"><g class="vf-wl vf-med"><path d="M0 -2 L-14 -8 L-25 -2 L-16 4 L-7 4 Z" fill="#b76eff" stroke="#1c0830" stroke-width="1.15"/></g></g>'
      +'<g transform="translate(14,0)"><g class="vf-wr vf-med"><path d="M0 -2 L14 -8 L25 -2 L16 4 L7 4 Z" fill="#b76eff" stroke="#1c0830" stroke-width="1.15"/></g></g>'
      +'<circle r="14.5" fill="#1c0930" stroke="#e4b8ff" stroke-width="1.6"/>'
      +'<g class="vf-beat"><polygon points="0,-9.5 6.8,0 0,9.5 -6.8,0" fill="#eabfff" stroke="#24083d" stroke-width="1.1"/></g></g>';
  }
  if(kind==='chaharshanbe'){
    return '<g transform="translate(260,38)"><g class="vf-flm-c"><path d="M0 4 C-7 -4 -8 -15 0 -24 C8 -15 7 -4 0 4 Z" fill="#ff8f24" opacity=".88"/><path d="M0 2 C-3.5 -3 -4 -10 0 -16 C4 -10 3.5 -3 0 2 Z" fill="#fff6b8"/></g></g>';
  }
  if(kind==='common'||kind==='rare')return '';
  return '<g transform="translate(260,34)"><circle r="19.5" fill="none" stroke="#ffffff" stroke-width="1.4" opacity=".45" class="vf-eye"/></g>';
}

window.__v6FrameFxHTML=function(rar,tmKey){
  if(tmKey==='normandy'){
    return '<svg class="v6-frame-fx vf-k-normandy" viewBox="0 0 520 780" aria-hidden="true">'
      +'<defs>'
        +'<linearGradient id="nrmTrG" x1="0" y1="0" x2="1" y2="1">'
          +'<stop offset="0%" stop-color="#fff8d6"/>'
          +'<stop offset="45%" stop-color="#f2c454"/>'
          +'<stop offset="100%" stop-color="#9ec4e8"/>'
        +'</linearGradient>'
        +'<radialGradient id="nrmFlr" cx="50%" cy="50%" r="50%">'
          +'<stop offset="0%" stop-color="#fffbe6" stop-opacity="1"/>'
          +'<stop offset="45%" stop-color="#f5c654" stop-opacity=".75"/>'
          +'<stop offset="100%" stop-color="#f5c654" stop-opacity="0"/>'
        +'</radialGradient>'
      +'</defs>'
      // Animated molten-brass & steel energy tracer racing continuously around the exact 520x780 Normandy shield frame!
      +'<path class="nrm-trace-a" d="M 48 22 L 204 22 L 260 11 L 316 22 L 472 22 L 506 56 L 506 664 L 466 716 L 260 767 L 54 716 L 14 664 L 14 56 Z" fill="none" stroke="url(#nrmTrG)" stroke-width="5.5" stroke-linecap="round"/>'
      +'<path class="nrm-trace-b" d="M 48 22 L 204 22 L 260 11 L 316 22 L 472 22 L 506 56 L 506 664 L 466 716 L 260 767 L 54 716 L 14 664 L 14 56 Z" fill="none" stroke="#fff6d0" stroke-width="2.6" stroke-linecap="round"/>'
      // Animated top Allied Star Crest & bottom Naval Chevron flare sparkles
      +'<g class="nrm-crest-flare" transform="translate(260,36)">'
        +'<circle r="24" fill="url(#nrmFlr)"/>'
        +'<path d="M0,-28 L3,-3 L28,0 L3,3 L0,28 L-3,3 L-28,0 L-3,-3 Z" fill="#fff8dc" opacity=".92"/>'
      +'</g>'
      +'<g class="nrm-bot-flare" transform="translate(260,738)">'
        +'<circle r="18" fill="url(#nrmFlr)"/>'
        +'<path d="M0,-20 L2.2,-2.2 L20,0 L2.2,2.2 L0,20 L-2.2,2.2 L-20,0 L-2.2,-2.2 Z" fill="#fff4c4" opacity=".88"/>'
      +'</g>'
      // Animated pulsing steel corner rivets
      +'<circle class="nrm-rv" cx="34" cy="46" r="10" fill="url(#nrmFlr)" style="--dl:0s"/>'
      +'<circle class="nrm-rv" cx="486" cy="46" r="10" fill="url(#nrmFlr)" style="--dl:-.7s"/>'
      +'<circle class="nrm-rv" cx="34" cy="656" r="10" fill="url(#nrmFlr)" style="--dl:-1.4s"/>'
      +'<circle class="nrm-rv" cx="486" cy="656" r="10" fill="url(#nrmFlr)" style="--dl:-2.1s"/>'
    +'</svg><div class="v6-foil-sheen nrm-foil" aria-hidden="true"></div>';
  }
  var kind=tmKey||rar||'common';
  var u=__v6CornerUnit(kind);
  var top=__v6TopCrestHTML(kind);
  var isAnim=!!tmKey||rar==='legendary'||rar==='epic';
  var sheen=isAnim?'<div class="v6-foil-sheen" aria-hidden="true"></div>':'';
  return '<svg class="v6-frame-fx vf-k-'+kind+'" viewBox="0 0 520 780" aria-hidden="true">'
    +top
    +'<g transform="translate(38,60) rotate(-22) scale(1.18)" style="--d:0s">'+u+'</g>'
    +'<g transform="translate(482,60) rotate(22) scale(1.18)" style="--d:-0.21s">'+u+'</g>'
    +'<g transform="translate(56,696) rotate(-24) scale(1.24)" style="--d:-0.42s">'+u+'</g>'
    +'<g transform="translate(464,696) rotate(24) scale(1.24)" style="--d:-0.63s">'+u+'</g>'
    +'</svg>'+sheen;
};

window.__cardRarityFgHTML=function(rar){
  if(rar==='legendary'){
    return '<div class="v6-rar-fx v6-leg-fx" aria-hidden="true">'
      +'<i style="--x:14%;--dur:2.9s;--del:-0.3s"></i>'
      +'<i style="--x:34%;--dur:3.4s;--del:-1.5s"></i>'
      +'<i style="--x:58%;--dur:2.7s;--del:-0.9s"></i>'
      +'<i style="--x:78%;--dur:3.2s;--del:-2.1s"></i>'
      +'<i style="--x:88%;--dur:3.6s;--del:-1.1s"></i>'
      +'</div>';
  }
  if(rar==='epic'){
    return '<div class="v6-rar-fx v6-epc-fx" aria-hidden="true">'
      +'<i style="--x:18%;--dur:3.2s;--del:-0.5s"></i>'
      +'<i style="--x:46%;--dur:3.7s;--del:-1.8s"></i>'
      +'<i style="--x:74%;--dur:3.0s;--del:-1.1s"></i>'
      +'<i style="--x:86%;--dur:3.5s;--del:-2.4s"></i>'
      +'</div>';
  }
  return '';
};

function cardHTML(g,{level=0,cls='',lite=false}={}){if(!g)return '';
  if(g.cardImg){const rv=cls.includes('reveal');
    return `<div class="gcard has-img r-${g.rarity} ${rv?'':cls}" data-id="${g.id}" data-img="1">${imgCardSVG(g,rv)}</div>`}
  const A=window.__V6_ASSETS||{};
  const tmKey=g.theme||'';
  const isEv=!!tmKey;
  const effLv=0;
  const TM=(window.__THEME_META&&window.__THEME_META[tmKey])||null;
  const fr=(A.frames&&((tmKey&&A.frames[tmKey])||A.frames[g.rarity]||A.frames.common))||'';
  const bgKey=tmKey?tmKey.toUpperCase():'';
  const bg=(A.bgs&&((bgKey&&A.bgs[bgKey])||A.bgs[g.bg]||A.bgs[g.country]||A.bgs.US))||'';
  const por=(A.portraits&&A.portraits[g.p])||'';
  const lg=(A.logos&&(A.logos[g.logo]||A.logos[g.country]||A.logos.US))||'';
  const shownOvr=Math.max(70,Math.min(85,g.ovr||75));
  const sks=(g.sk||[]).map(s=>{
    const ic=(A.skills&&A.skills[s[0]])||'';
    const nm=(window.__V6_SKN&&window.__V6_SKN[s[0]])||s[0];
    const sv=typeof window.__genSkillVal==='function'?window.__genSkillVal(s[1],effLv):s[1];
    return `<div class="v6-sk" title="${nm}"><img decoding="async" src="${ic}" alt="${nm}"><span>${sv}</span></div>`;
  }).join('');
  const lights='';
  const themeCls=tmKey?('t-'+tmKey):'t-flag';
  const themeLbl=TM?TM.label:RAR[g.rarity];
  const isLite=!!(lite||(window.__v312LowDev&&cls&&cls.indexOf('cg-lite')>=0));
  const bgFx=isLite?'':(tmKey==='autumn'?__cardAutumnWindHTML():tmKey==='storm'?__cardStormBgHTML():tmKey==='winter'?__cardWinterBgHTML():tmKey==='halloween'?__cardHalloweenBgHTML():tmKey==='yalda'?__cardYaldaBgHTML():tmKey==='valentine'?__cardValentineBgHTML():tmKey==='nowruz'?__cardNowruzBgHTML():tmKey==='christmas'?__cardChristmasBgHTML():tmKey==='chaharshanbe'?__cardChaharshanbeBgHTML():tmKey==='sahara'?__cardSaharaBgHTML():tmKey==='doomsday'?__cardDoomsdayBgHTML():tmKey==='normandy'?(typeof __cardNormandyBgHTML==='function'?__cardNormandyBgHTML():'<div class="v6-normandy-bg" aria-hidden="true"></div>'):'');
  const fgFx=isLite?'':(tmKey==='autumn'?__cardAutumnFgHTML():tmKey==='storm'?__cardStormSparksHTML():tmKey==='winter'?__cardWinterFgHTML():tmKey==='halloween'?__cardHalloweenFgHTML():tmKey==='yalda'?__cardYaldaFgHTML():tmKey==='valentine'?__cardValentineFgHTML():tmKey==='nowruz'?__cardNowruzFgHTML():tmKey==='christmas'?__cardChristmasFgHTML():tmKey==='chaharshanbe'?__cardChaharshanbeFgHTML():tmKey==='sahara'?__cardSaharaFgHTML():tmKey==='doomsday'?__cardDoomsdayFgHTML():tmKey==='normandy'?(typeof __cardNormandyFgHTML==='function'?__cardNormandyFgHTML():'<div class="v6-normandy-fg" aria-hidden="true"></div>'):window.__cardRarityFgHTML(g.rarity));
  const tagIco=tmKey==='autumn'?__autumnLeafSvg(0,'#ffd87a'):tmKey==='storm'?__stormBoltSvg('#a6ecff'):tmKey==='winter'?__winterFlakeSvg('#e4f9ff'):tmKey==='halloween'?__halloweenPumpkinSvg():tmKey==='yalda'?__yaldaPomegranateSvg():tmKey==='valentine'?__valentineHeartSvg('#ff96b6'):tmKey==='nowruz'?__nowruzBlossomSvg('#ffdde9'):tmKey==='christmas'?__christmasHollySvg():tmKey==='chaharshanbe'?__chaharshanbeFlameSvg('#ff982e'):tmKey==='sahara'?__saharaSunSvg('#ffd96b'):tmKey==='doomsday'?__doomsdayEmblemSvg('#3eff92'):tmKey==='normandy'?'<svg viewBox="0 0 18 18" width="12" height="12" fill="none"><path d="M9 1.5l2.2 4.6 5.1.7-3.7 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.7-3.5 5.1-.7z" fill="#f2cc66" stroke="#2a1d06" stroke-width="1"/></svg>':'';
  const tagHTML=TM?`<div class="v6-theme-tag v6-${tmKey}-tag" aria-hidden="true">${tagIco}<span>${TM.tag}</span></div>`:'';
  return `<div class="gcard v6card r-${g.rarity} ${themeCls} ${cls}" data-id="${g.id}" role="img" aria-label="کارت ${g.name}، امتیاز ${fa(shownOvr)}، ${themeLbl}">
   <div class="v6-wrap">
    <div class="v6-win">
      <img class="v6-bg${(!tmKey||!(A.bgs&&A.bgs[tmKey.toUpperCase()]))?' v6-flag-img':''}" decoding="async" src="${bg}" alt="">
      ${(!isLite&&(!tmKey||!(A.bgs&&A.bgs[tmKey.toUpperCase()])))?'<div class="v6-flag-wave" aria-hidden="true"></div>':''}
      ${bgFx}
      <div class="v6-vignette"></div>
      ${(!isLite&&tmKey==='autumn')?__cardAutumnLeavesHTML():''}
      <img class="v6-por" decoding="async" src="${por}" alt="${g.name}">
      ${tagHTML}
      ${fgFx}
      <div class="v6-side">
        <div class="v6-ovr">${fa(shownOvr)}</div>
        <img class="v6-logo" decoding="async" src="${lg}" alt="${g.country}"><img class="v6-spec" decoding="async" src="${(window.__V6_ASSETS&&window.__V6_ASSETS.specs&&(window.__V6_ASSETS.specs[g.spec]||window.__V6_ASSETS.specs.land))||''}" alt="${g.spec==='air'?'هوایی':g.spec==='naval'?'دریایی':'زمینی'}" title="${g.spec==='air'?'فرمانده هوایی':g.spec==='naval'?'فرمانده دریایی':'فرمانده زمینی'}">
      </div>
    </div>
    <img class="v6-frame" decoding="async" src="${fr}" alt="">${isLite?'':window.__v6FrameFxHTML(g.rarity,tmKey)}
    ${isLite?'':'<div class="v6-sheen" aria-hidden="true"></div>'}
    <div class="v6-namebar"><span class="v6-name">${g.name}</span></div>
    <div class="v6-bottom">
      <div class="v6-skills">${sks}</div>
      ${lights?`<div class="v6-lights">${lights}</div>`:''}
    </div>
   </div></div>`;
}



const STORE_KEY='commandHub.v1';
function defaultState(){
  const now=Date.now();
  return {
    player:{name:'فرمانده',level:32,xp:12480,xpMax:25000,bars:560,cups:1840,bestLeague:2},
    slots:[{type:'silver',start:now-(8*H-(2*H+45*M))},{type:'gold',start:null},null,{type:'bronze',start:now-4*H}],
    freeAt:now+72*M, pity:12, packsOpened:0,
    coll:{rommel:{lv:0,sh:0},zhukov:{lv:0,sh:0},patton:{lv:0,sh:0},montgomery:{lv:0,sh:0},yamashita:{lv:0,sh:1},degaulle:{lv:0,sh:1},graziani:{lv:0,sh:1}},
    weekEnd:now+6*864e5+14*H+32*M, eventAt:now+1*864e5+9*H, dailyClaimed:false, offerSeen:false
  };
}
let S;
try{S=JSON.parse(localStorage.getItem(STORE_KEY))}catch(e){}
if(!S||!S.player) S=defaultState();else{const _ds=defaultState();if(!S.coll||typeof S.coll!=='object')S.coll=_ds.coll;if(!Array.isArray(S.slots)||S.slots.length<4){const _os=Array.isArray(S.slots)?S.slots:[];S.slots=_os.length?[_os[0]||null,_os[1]||null,_os[2]||null,_os[3]||null]:_ds.slots;try{localStorage.setItem(STORE_KEY,JSON.stringify(S))}catch(_){}}if(typeof S.freeAt!=='number'||isNaN(S.freeAt))S.freeAt=_ds.freeAt;if(typeof S.weekEnd!=='number'||isNaN(S.weekEnd))S.weekEnd=_ds.weekEnd;if(typeof S.eventAt!=='number'||isNaN(S.eventAt))S.eventAt=_ds.eventAt;if(typeof S.pity!=='number')S.pity=0;if(typeof S.packsOpened!=='number')S.packsOpened=0;}if(S.freeAt-Date.now()>3*3600e3)S.freeAt=Date.now()+3*3600e3;
if(typeof S.player.bars!=='number'||isNaN(S.player.bars)){
  const _oldG=Number(S.player.bars)||0,_oldC=Number(S.player.bars)||0;
  S.player.bars=(_oldG||_oldC)?Math.max(0,Math.round(_oldG+_oldC/100)):560;
}
delete S.player.bars;delete S.player.bars;
if(S.coll){Object.keys(S.coll).forEach(k=>{if(S.coll[k])S.coll[k].lv=0;});}
S.dailyClaimed=!!(S.login&&S.login.last===new Date().toDateString());
const save=()=>{try{localStorage.setItem(STORE_KEY,JSON.stringify(S))}catch(e){}};
const now=()=>Date.now();

const api={
  slotStatus(sl){
    if(!sl) return 'empty';
    if(sl.start==null) return 'locked';
    return now()>=sl.start+PACKS[sl.type].hours*H ? 'ready':'unlocking';
  },
  remaining(sl){return sl.start==null?PACKS[sl.type].hours*H:Math.max(0,sl.start+PACKS[sl.type].hours*H-now())},
  gemCost(sl){return Math.max(1,Math.ceil(api.remaining(sl)/M/6))},
  anyUnlocking(){return S.slots.some(s=>api.slotStatus(s)==='unlocking')},
  async startUnlock(i){
    if(api.anyUnlocking()) throw new Error('یک پک دیگر در حال باز شدن است. فقط یک پک هم‌زمان باز می‌شود.');
    S.slots[i].start=now(); save();
  },
  async speedUp(i){
    const cost=api.gemCost(S.slots[i]);
    if((S.player.bars||0)<cost) throw new Error('شمش کافی نداری.');
    S.player.bars-=cost; S.slots[i].start=now()-PACKS[S.slots[i].type].hours*H; save();
  },
  rollPack(type){
    const P=PACKS[type]; const results=[];
    let pityHit=S.pity>=99;
    P.cards.forEach((w,k)=>{
      let r=pickW(w);
      if(pityHit&&k===0){r='legendary'}
      const pool=byRar(r);
      const unownedPool=pool.filter(x=>!S.coll[x.id]&&results.indexOf(x.id)<0);
      const pickSrc=(unownedPool.length&&Math.random()<0.72)?unownedPool:pool;
      const g=pickSrc[rnd(0,pickSrc.length-1)];
      results.push(g.id);
    });
    if(results.some(id=>G[id].rarity==='legendary')) S.pity=0; else S.pity++;
    const res=results.map(id=>{
      const had=!!S.coll[id];const d=hgDup(id);
      return {id,dup:had,lvUp:false,lv:0,sh:d.sh,need:d.need,xp:d.xp,dupBars:d.bars||0};
    }).sort((a,b)=>RORD[G[a.id].rarity]-RORD[G[b.id].rarity]);
    const bars=0; S.packsOpened++;
    return {type,bars,cards:res};
  },
  async openSlot(i){
    if(api.slotStatus(S.slots[i])!=='ready') throw new Error('این پک هنوز آماده نیست.');
    const out=api.rollPack(S.slots[i].type); S.slots[i]=null; save(); return out;
  },
  async openFree(){
    if(now()<S.freeAt) throw new Error('صندوق رایگان هنوز شارژ نشده.');
    S.freeAt=now()+3*H; const out=api.rollPack('bronze'); out.chestArt='free'; out.chestName='صندوق رایگان'; out.chestColor='#5ee0b2'; save(); return out;
  },
  packWeights(){
    const li=leagueOf(S.player.cups);
    return {bronze:Math.max(58,74-li*2.2),silver:21+li*1,gold:4.5+li*0.9,legendary:0.5+li*0.3};
  },
  async simulateMatch(quit=false){
    const old=S.player.cups, oldL=leagueOf(old);
    let rank, delta;
    if(quit){rank=null;delta=-30}
    else{
      rank=+pickW({1:30,2:14,3:12,4:9,5:8,6:7,7:6,8:5,9:5,10:4});
      delta=rank===1?30:rank<=3?15:rank<=7?0:-15;
    }
    S.player.cups=Math.max(0,old+delta);
    const newL=leagueOf(S.player.cups);
    let pack=null,full=false;
    const bars=0;
    if(rank===1){
      const idx=slotFree();
      if(idx<0) full=true; else {pack=pickW(api.packWeights()); slotSet(idx,{type:pack,start:null})}
    }
    if(newL>S.player.bestLeague) S.player.bestLeague=newL;
    save();
    return {rank,delta,old,bars,cups:S.player.cups,pack,full,leagueUp:newL>oldL?newL:null,leagueDown:newL<oldL};
  }
};

 
let AC=null, soundOn=true, __hubVol=0.7, __hubSfx=true, __hubMusic=true;
function __readParentAudioCfg(){
  try{soundOn=localStorage.getItem('commandHub.sound')!=='0'}catch(e){}
  try{
    const st=JSON.parse(localStorage.getItem('setad-jang-settings')||'{}');
    if(st.vol!==undefined)__hubVol=Math.max(0,Math.min(1,+st.vol));
    if(st.sfx!==undefined)__hubSfx=!!st.sfx;
    if(st.music!==undefined)__hubMusic=!!st.music;
  }catch(e){}
  try{if(window.parent&&window.parent!==window&&window.parent.SFX){const g=window.parent.SFX.get();__hubVol=g.vol;__hubSfx=g.sfx;__hubMusic=g.music;}}catch(e){}
  if(typeof window.__syncHubGain==='function')window.__syncHubGain();
}
__readParentAudioCfg();
window.addEventListener('message',function(ev){
  const d=ev&&ev.data;
  if(d&&d.setadAudio===1){
    if(d.vol!==undefined)__hubVol=Math.max(0,Math.min(1,+d.vol));
    if(d.sfx!==undefined)__hubSfx=!!d.sfx;
    if(d.music!==undefined)__hubMusic=!!d.music;
    soundOn=(__hubVol>0.001)&&(__hubSfx||__hubMusic);
    try{drawSound()}catch(_){}
    if(typeof window.__syncHubGain==='function')window.__syncHubGain();
  }
});
window.addEventListener('storage',function(ev){if(!ev||ev.key==='setad-jang-settings'||ev.key==='commandHub.sound'){__readParentAudioCfg();try{drawSound()}catch(_){}}});
function sfx(name){
  if(!soundOn||!__hubSfx||__hubVol<=0.001) return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended')AC.resume();
    const map={tick:[520,.045,'triangle',.06],shake:[92,.26,'triangle',.07],burst:[196,.55,'triangle',.14],reveal:[440,.2,'triangle',.09],
      rating:[659.25,.18,'triangle',.1],legend:[587.33,.85,'triangle',.13],coin:[1396.9,.09,'triangle',.07],cup:[880,.08,'triangle',.06],league:[293.66,1.0,'triangle',.14],warn:[164.81,.24,'triangle',.07]};
    const [f,d,t,v]=map[name]||map.tick;
    const peak=Math.max(.0002,v*__hubVol);
    const o=AC.createOscillator(),g=AC.createGain();
    o.type=t;o.frequency.setValueAtTime(f,AC.currentTime);
    if(name==='burst'||name==='league'||name==='legend')o.frequency.exponentialRampToValueAtTime(f*1.5,AC.currentTime+d);
    g.gain.setValueAtTime(peak,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);
    o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d);
  }catch(e){}
}
function drawSound(){var _pi=document.getElementById('pxSoundImg');if(_pi)_pi.src=soundOn?'/assets/img/ui_icons/ic_sound_on_anim.webp?v=368':'/assets/img/ui_icons/ic_sound_off_anim.webp?v=368';$('#soundico').innerHTML=soundOn?'<path d="M3 9h4l5-5v16l-5-5H3z"/><path d="M15 8a5 5 0 0 1 0 8M17.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" style="stroke:var(--ink)"/>':'<path d="M3 9h4l5-5v16l-5-5H3z"/><path d="M15 9l6 6m0-6-6 6" style="stroke:var(--ink)" stroke-width="2"/>'}

 
const VAULT_CAP=100;
function slotFree(){var i=S.slots.findIndex(function(x){return !x});if(i>=0)return i;S.vault=S.vault||[];return S.vault.length<VAULT_CAP?9999:-1}
function slotSet(i,o){if(i===9999){S.vault=S.vault||[];S.vault.push(o.type);try{toast('اسلات‌ها پر بود؛ '+PACKS[o.type].name+' به انبار صندوق رفت.')}catch(e){}try{vaultLabel()}catch(e){}}else S.slots[i]=o}
function vaultLabel(){var b=document.getElementById('storeBtn');if(!b)return;var n=(S.vault||[]).length;b.innerHTML='انبار صندوق <b dir="ltr">'+fa(n)+' / '+fa(VAULT_CAP)+'</b>';b.classList.toggle('has',n>0)}
function vaultAuto(){S.vault=S.vault||[];var ch=false;for(var i=0;i<S.slots.length&&S.vault.length;i++){if(!S.slots[i]){S.slots[i]={type:S.vault.shift(),start:null};ch=true}}if(ch)save();vaultLabel()}
function openVault(){S.vault=S.vault||[];
 var draw=function(){var c={};S.vault.forEach(function(t){c[t]=(c[t]||0)+1});var n=S.vault.length;
  var rows=Object.keys(PACKS).filter(function(t){return c[t]}).map(function(t){return '<div class="vt-row"><div class="pack '+t+'"></div><b>'+PACKS[t].name+'</b><small>'+fa(PACKS[t].hours)+' ساعت تا باز شدن</small><em>× '+fa(c[t])+'</em></div>'}).join('');
  o.el.querySelector('.vault').innerHTML='<button class="bp-x" data-close aria-label="بستن"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button><div class="vt-h"><small>ذخیره‌ی صندوق‌ها</small><h3>انبار صندوق</h3></div><div class="vt-cap"><div class="vt-bar"><i style="width:'+(n/VAULT_CAP*100)+'%"></i></div><span>'+fa(n)+' صندوق ذخیره‌شده · ظرفیت '+fa(VAULT_CAP)+'</span></div>'+(rows?'<div class="vt-list">'+rows+'</div>':'<p class="vt-empty">انبار خالی است. وقتی اسلات‌های صندوق پر باشد، صندوق‌هایی که می‌گیری اینجا جمع می‌شوند.</p>')+'<p class="vt-note">هر وقت یکی از اسلات‌ها خالی شود، صندوق بعدی انبار خودکار به آن می‌رود.</p>'+(n&&S.slots.some(function(x){return !x})?'<button type="button" class="by-pay" data-mv="1">انتقال به اسلات‌های خالی</button>':'')};
 var o=overlay('<div class="vault"></div>');draw();
 o.el.addEventListener('click',function(e){if(e.target.closest('[data-mv]')){vaultAuto();renderSlots();draw()}})}
document.addEventListener('click',function(e){if(e.target.closest('#storeBtn'))openVault()});
window.slotFree=slotFree;window.slotSet=slotSet;window.vaultAuto=vaultAuto;
function toast(t,warn=false){
  const el=document.createElement('div');el.className='toast'+(warn?' warn':'');el.textContent=t;
  $('#toasts').append(el); if(warn)sfx('warn'); setTimeout(()=>el.remove(),3200);
}
function overlay(html,{onclose}={}){
  const o=document.createElement('div');o.className='ovl';o.innerHTML=html;
  const close=()=>{o.remove();onclose&&onclose()};
  o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-close]'))close()});
  document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}});
  document.body.append(o); return {el:o,close};
}
const X='<button class="xbtn" data-close aria-label="بستن"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button>';

const avatarSVG=`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#3a4148"/><path d="M4 60c3-14 12-20 26-20s23 6 26 20z" fill="#5e6450"/><ellipse cx="30" cy="32" rx="11" ry="13" fill="#c99b78"/><path d="M14 30c0-14 32-14 32 0l2 4H12z" fill="#55603f"/><path d="M12 32h36l2 3H10z" fill="#3e4630"/></svg>`;

function syncProfileToMatch(){
  try{
    const p=S.player||{};
    const eq=(S.cos&&S.cos.eq)||{};
    const avId=eq.avatar||'a_soldier';
    const frCls='fr-'+((eq.frame||'f_none').slice(2));
    const nfCls='nf-'+((eq.nameframe||'n_none').slice(2));
    let ttl=p.title||'';
    if(eq.title&&typeof SHOP!=='undefined'){
      const it=SHOP.find(x=>x.id===eq.title);
      if(it&&typeof itemName==='function')ttl=itemName(it);
    }
    const bpT=(S.bp&&(S.bp.tier||(S.bp.premium?1:0)))||0;
    const snap={
      name:p.name||'فرمانده',
      level:p.level||1,
      xp:p.xp||0,
      avatarId:avId,
      avatarHtml:typeof avatarArt==='function'?avatarArt(avId):'',
      frameCls:frCls,
      nfCls:nfCls,
      title:ttl,
      bpTier:bpT,
      badgeHtml:(bpT&&typeof passBadge==='function')?passBadge(bpT):''
    };
    localStorage.setItem('setad-jang-hub-profile',JSON.stringify(snap));
    try{
      const op=JSON.parse(localStorage.getItem('setad-jang-profile')||'null')||{xp:0};
      op.name=snap.name;
      localStorage.setItem('setad-jang-profile',JSON.stringify(op));
    }catch(_){}
    if(window.parent&&window.parent!==window){
      window.parent.postMessage({hub:1,act:'profileSync',arg:snap},'*');
    }
  }catch(_){}
}
function renderTop(){
  const p=S.player;
  $('#avatar').innerHTML=avatarArt(S.cos.eq.avatar);$('#avatar').className='avatar fr-'+S.cos.eq.frame.slice(2);
  $('#pname').innerHTML=esc(p.name);$('#pname').className='who-name nf-'+((S.cos.eq.nameframe||'n_none').slice(2))+((S.bp.tier||S.bp.premium)?' gold':'');{const ab=$('#avBadge');if(ab){ab.innerHTML=passBadge(S.bp.tier||(S.bp.premium?1:0));ab.style.display=(S.bp.tier||S.bp.premium)?'':'none';ab.title=(S.bp.tier||S.bp.premium)?'بتل پس فعال':''}}{const lp=$('#lvlPlate');if(lp)lp.title='سطح '+fa(p.level)+' · '+num(p.xp)+' از '+num(p.xpMax)+' امتیاز';}
  
  $('#pxpbar').style.width=(p.xp/p.xpMax*100)+'%';
  $('#pxp').textContent=`${num(p.xp)} / ${num(p.xpMax)}`;lvlIns(p);
  const li=leagueOf(p.cups);
  $('#cupchip').innerHTML=`<img class="cup-rc-ico" alt="" src="/assets/img/icons/rc_icon_league_anim.webp?v=357"><span style="width:26px;height:29px;display:block">${leagueBadge(li)}</span><div><b>${num(p.cups||0)}</b><span><i class='lgw'>لیگ </i>${LEAGUES[li].n}</span></div>`;
  const VKEY_ICO="<svg style=\"width:20px;height:20px;flex:none;image-rendering:pixelated\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" shape-rendering=\"crispEdges\"><rect x=\"3\" y=\"6\" width=\"8\" height=\"12\" fill=\"#120e07\"/><rect x=\"2\" y=\"8\" width=\"10\" height=\"8\" fill=\"#120e07\"/><rect x=\"11\" y=\"9\" width=\"11\" height=\"5\" fill=\"#120e07\"/><rect x=\"15\" y=\"13\" width=\"3\" height=\"5\" fill=\"#120e07\"/><rect x=\"19\" y=\"13\" width=\"3\" height=\"6\" fill=\"#120e07\"/><rect x=\"5\" y=\"18\" width=\"4\" height=\"4\" fill=\"#120e07\"/><rect x=\"6\" y=\"18\" width=\"2\" height=\"3\" fill=\"#466844\"/><rect x=\"6\" y=\"19\" width=\"2\" height=\"1\" fill=\"#82b874\"/><rect x=\"4\" y=\"7\" width=\"6\" height=\"10\" fill=\"#c98e20\"/><rect x=\"3\" y=\"9\" width=\"8\" height=\"6\" fill=\"#e8b236\"/><rect x=\"4\" y=\"7\" width=\"5\" height=\"2\" fill=\"#ffe88a\"/><rect x=\"3\" y=\"9\" width=\"2\" height=\"4\" fill=\"#fff4be\"/><rect x=\"4\" y=\"15\" width=\"6\" height=\"2\" fill=\"#8c5b10\"/><rect x=\"5\" y=\"10\" width=\"4\" height=\"4\" fill=\"#120e07\"/><rect x=\"6\" y=\"11\" width=\"2\" height=\"2\" fill=\"#45e0a8\"/><rect x=\"11\" y=\"8\" width=\"2\" height=\"7\" fill=\"#120e07\"/><rect x=\"11\" y=\"9\" width=\"2\" height=\"5\" fill=\"#f5c644\"/><rect x=\"11\" y=\"9\" width=\"2\" height=\"1\" fill=\"#fff6c4\"/><rect x=\"13\" y=\"10\" width=\"8\" height=\"3\" fill=\"#d99e26\"/><rect x=\"13\" y=\"10\" width=\"8\" height=\"1\" fill=\"#fff0a6\"/><rect x=\"13\" y=\"12\" width=\"8\" height=\"1\" fill=\"#8a590e\"/><rect x=\"16\" y=\"13\" width=\"1\" height=\"4\" fill=\"#e8b236\"/><rect x=\"16\" y=\"13\" width=\"1\" height=\"2\" fill=\"#ffe88a\"/><rect x=\"20\" y=\"13\" width=\"1\" height=\"5\" fill=\"#f0bd3c\"/><rect x=\"20\" y=\"13\" width=\"1\" height=\"2\" fill=\"#fff4be\"/><rect x=\"18\" y=\"13\" width=\"1\" height=\"2\" fill=\"#8a590e\"/></svg>";
  const R=[['شمش',p.bars||0,'<i class="ic ic-bar"></i>']];
  $('#res').innerHTML=R.map(([n,v,i])=>`<button type="button" class="plate res-click" data-res-shop="bars" title="خرید ${n} در فروشگاه">${i}<b>${num(v)}</b><span class="res-plus">+</span></button>`).join('')+`<button type="button" class="plate res-click key-res" id="keyResBtn" title="کلید باز کردن فوری صندوق‌ها (از بتل‌پس دریافت کنید)">${VKEY_ICO}<b id="keyResCnt">${num(p.vkeys||0)}</b></button>`;
  const kr=$('#keyResBtn');if(kr)kr.onclick=()=>{try{sfx('tick');}catch(_){}if(typeof openPass==='function')openPass();else{const bp=document.getElementById('bpPanel');if(bp)bp.click();else toast('کلید برای باز کردن فوری صندوق‌ها در بتل‌پس جایزه داده می‌شود!');}};
  document.documentElement.style.setProperty('--tint',LEAGUES[li].tint);
  syncProfileToMatch();
}

const MENU=[
 ['نبرد آنلاین','M2.5 15.5h19l-2.4 4.5H4.9zM5.5 15.5V12h13v3.5M8.5 12V8.2h6.5V12M15 10H22M7 17.8h.01M12 17.8h.01M17 17.8h.01',1],['کمپین','M4 4h7l1 2h8v12h-8l-1-2H4zM4 4v18',0],['نبرد سریع','M13 2 4 14h7l-1 8 9-12h-7z',0],
 ['ژنرال‌ها','M2.5 12.2C2.5 7.6 7 5 12 5s9.5 2.6 9.5 7.2zM2.5 12.2h19v2.6h-19zM6 14.8c1.4 3 10.6 3 12 0M12 6.9l.95 1.9 2.1.3-1.5 1.45.35 2.1L12 11.65l-1.9 1 .35-2.1-1.5-1.45 2.1-.3z',0],['ائتلاف','M12 2l9 4v6c0 5-4 9-9 10-5-1-9-5-9-10V6z',0],['رویدادها','M3.5 5.5h17v15h-17zM3.5 9.8h17M8 3v4.5M16 3v4.5M12 11.8l1.15 2.3 2.55.37-1.85 1.8.44 2.53L12 17.6l-2.29 1.2.44-2.53-1.85-1.8 2.55-.37z',0],
 ['افتخارات','M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8zM8 16l-2 6 6-3 6 3-2-6',0],['فروشگاه','M4.5 8h15l-1.3 12.5H5.8zM8.8 8V6.6a3.2 3.2 0 0 1 6.4 0V8M9 11.5v1M15 11.5v1',0],['رتبه‌بندی','M4 20h4V10H4zm6 0h4V4h-4zm6 0h4v-7h-4z',0]
];
function renderMenu(){
  const RC_MENU_ICO={0:'battle',3:'generals',5:'events',6:'level',7:'shop',8:'league'};$('#menu').innerHTML=MENU.map(([t,d,dot],i)=>{const rk=RC_MENU_ICO[i],rsrc=rk&&window.__SI&&window.__SI[rk];const icHtml=rsrc?`<img class="mbtn-rc-ico" alt="" src="${rsrc}">`:`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;return `<button class="mbtn ${i===0?'on':''}" data-m="${i}">${icHtml}${t}${dot?`<span class="dot">${fa(dot)}</span>`:''}</button>`;}).join('');
  $('#menu').onclick=e=>{const b=e.target.closest('.mbtn');if(!b)return;const i=+b.dataset.m;
    if(i===9) return openProfile();if(i===3) return openCollection();
    if(i===7) return openShop('pack');
    
    if(i===0) return gameAct('online');
    if(i===1) return gameAct('new');
    if(i===2) return gameAct('quick');
    if(i===6) return openProfile('med');
    if(i===8) return (typeof window.openLeaderboard==='function'?window.openLeaderboard():gameAct('ranks'));
    if(i===4) return (typeof openClan==='function'?openClan():openProfile('ov'));
    if(i===5) return (typeof window.openEventsHub==='function'?window.openEventsHub():null);
    return gameAct('new');};
}

 
let sIdx=0,sTimer;
function __spawnAutumnStageLeaves(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const cols = ['#e84d22','#c42b1c','#f39a2b','#d96824','#f2c144','#9e2618','#e37528'];
  let html = '';
  for(let i = 0; i < count; i++){
    const left = (-4 + ((i * 37 + 11) % 108)).toFixed(1);
    const dur = (6.4 + (i % 7) * 1.15).toFixed(2);
    const del = (-((i * 1.37) % 12.5)).toFixed(2);
    const sz = (14 + (i % 5) * 4.5).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14)).toFixed(0);
    const rot0 = ((i * 53) % 360);
    const layer = i % 5 === 0 ? 'fg' : (i % 3 === 0 ? 'bg' : 'mid');
    const col = cols[i % cols.length];
    const kind = i % 3 === 1 ? 1 : 0;
    const svg = __autumnLeafSvg(kind, col);
    html += `<i class="aleaf ${layer}" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--r0:${rot0}deg">${svg}</i>`;
  }
  el.innerHTML = html;
}
function __spawnWinterStageSnow(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const cols = ['#ffffff','#dcf6ff','#b3ebff','#e8fbff','#8fe0ff'];
  let html = '<div class="st-winter-aurora"></div><div class="st-winter-mist"></div>';
  for(let i = 0; i < count; i++){
    const left = (-4 + ((i * 41 + 7) % 108)).toFixed(1);
    const dur = (5.8 + (i % 6) * 1.25).toFixed(2);
    const del = (-((i * 1.43) % 11.5)).toFixed(2);
    const sz = (10 + (i % 5) * 3.8).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)).toFixed(0);
    const rot0 = ((i * 47) % 360);
    const isOrb = i % 3 === 0;
    const layer = i % 5 === 0 ? 'fg' : (isOrb ? 'bg' : 'mid');
    const inner = isOrb ? '' : __winterFlakeSvg(cols[i % cols.length]);
    html += `<i class="wflake ${layer}${isOrb?' orb':''}" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--r0:${rot0}deg">${inner}</i>`;
  }
  el.innerHTML = html;
}
function __spawnHalloweenStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const cols = ['#ff942e','#ffb847','#c966ff','#ff6a26','#a248ff'];
  let html = '<div class="st-hal-moon"></div><div class="st-hal-fog"></div>';
  const batCount = Math.max(4, Math.round(count * 0.34));
  for(let b = 0; b < batCount; b++){
    const x = (6 + ((b * 29 + 11) % 86)).toFixed(1);
    const y = (8 + ((b * 17 + 5) % 42)).toFixed(1);
    const dur = (6.2 + (b % 4) * 1.35).toFixed(2);
    const del = (-((b * 1.7) % 9.5)).toFixed(2);
    const sz = (20 + (b % 3) * 7).toFixed(0);
    const dx = ((b % 2 === 0 ? 1 : -1) * (44 + (b % 3) * 26)).toFixed(0);
    const dy = ((b % 3 === 0 ? -1 : 1) * (14 + (b % 3) * 8)).toFixed(0);
    html += `<i class="hbat" style="--x:${x}%;--y:${y}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--dx:${dx}px;--dy:${dy}px">${__halloweenBatSvg('#180726')}</i>`;
  }
  for(let i = 0; i < count; i++){
    const left = (2 + ((i * 37 + 9) % 96)).toFixed(1);
    const dur = (3.4 + (i % 5) * 0.75).toFixed(2);
    const del = (-((i * 1.19) % 7.5)).toFixed(2);
    const sz = (6 + (i % 4) * 2.6).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10)).toFixed(0);
    const col = cols[i % cols.length];
    html += `<i class="hemb" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--hc:${col}"></i>`;
  }
  el.innerHTML = html;
}
function __spawnYaldaStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const sCols = ['#ffe8a3','#ffd270','#fff3cf','#ff9db0'];
  const pCols = ['#e61942','#ff4769','#ffd878','#3cd68e'];
  let html = '<div class="st-yalda-lantern"></div>';
  const starN = Math.max(8, Math.round(count * 0.45));
  for(let s = 0; s < starN; s++){
    const x = (4 + ((s * 31 + 13) % 92)).toFixed(1);
    const y = (6 + ((s * 23 + 7) % 62)).toFixed(1);
    const dur = (2.4 + (s % 5) * 0.55).toFixed(2);
    const del = (-((s * 0.85) % 4.5)).toFixed(2);
    const sz = (10 + (s % 4) * 3.5).toFixed(1);
    html += `<i class="ystar" style="--x:${x}%;--y:${y}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px">${__yaldaStarSvg(sCols[s % sCols.length])}</i>`;
  }
  for(let i = 0; i < count; i++){
    const left = (2 + ((i * 39 + 5) % 96)).toFixed(1);
    const dur = (5.2 + (i % 6) * 0.95).toFixed(2);
    const del = (-((i * 1.29) % 9.5)).toFixed(2);
    const sz = (8 + (i % 4) * 3).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 11)).toFixed(0);
    const col = pCols[i % pCols.length];
    const isRuby = i % 2 === 0;
    html += `<i class="ypet${isRuby?' ruby':' gold'}" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--yc:${col}"></i>`;
  }
  el.innerHTML = html;
}
function __spawnValentineStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const hCols = ['#ff6b98','#ff9ebb','#ffd6e4','#e61e56'];
  const pCols = ['#ff3b73','#ff6b98','#e61952','#ffa3bf'];
  let html = '<div class="st-val-aura"></div>';
  const hCount = Math.max(6, Math.round(count * 0.4));
  for(let h = 0; h < hCount; h++){
    const x = (4 + ((h * 29 + 9) % 92)).toFixed(1);
    const dur = (5.2 + (h % 5) * 0.9).toFixed(2);
    const del = (-((h * 1.35) % 8.5)).toFixed(2);
    const sz = (12 + (h % 4) * 3.5).toFixed(1);
    const sw = ((h % 2 === 0 ? 1 : -1) * (14 + (h % 3) * 10)).toFixed(0);
    html += `<i class="vhrt" style="--x:${x}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px">${__valentineHeartSvg(hCols[h % hCols.length])}</i>`;
  }
  for(let i = 0; i < count; i++){
    const left = (-2 + ((i * 37 + 11) % 104)).toFixed(1);
    const dur = (5.6 + (i % 6) * 1.05).toFixed(2);
    const del = (-((i * 1.41) % 10.5)).toFixed(2);
    const sz = (11 + (i % 4) * 3.2).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 11)).toFixed(0);
    const rot0 = ((i * 49) % 360);
    html += `<i class="vpet" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--r0:${rot0}deg">${__valentinePetalSvg(pCols[i % pCols.length])}</i>`;
  }
  el.innerHTML = html;
}
function __spawnNowruzStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const bCols = ['#ffd6e5','#ffeaf2','#ffc2d8','#fff2f7'];
  const mCols = ['#40f0d6','#ffe37a','#7afce4','#ffbe63'];
  let html = '<div class="st-now-breeze"></div>';
  for(let i = 0; i < count; i++){
    const left = (-3 + ((i * 41 + 7) % 106)).toFixed(1);
    const dur = (5.6 + (i % 6) * 1.1).toFixed(2);
    const del = (-((i * 1.37) % 10.5)).toFixed(2);
    const sz = (13 + (i % 4) * 3.6).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (22 + (i % 4) * 12)).toFixed(0);
    const rot0 = ((i * 53) % 360);
    html += `<i class="nblm" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--r0:${rot0}deg">${__nowruzBlossomSvg(bCols[i % bCols.length])}</i>`;
  }
  const moteN = Math.max(8, Math.round(count * 0.45));
  for(let m = 0; m < moteN; m++){
    const x = (6 + ((m * 31 + 13) % 88)).toFixed(1);
    const dur = (4.0 + (m % 5) * 0.75).toFixed(2);
    const del = (-((m * 1.2) % 7.5)).toFixed(2);
    const sz = (5 + (m % 4) * 2.2).toFixed(1);
    const sw = ((m % 2 === 0 ? 1 : -1) * (14 + (m % 3) * 8)).toFixed(0);
    html += `<i class="nmote" style="--x:${x}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--mc:${mCols[m % mCols.length]}"></i>`;
  }
  el.innerHTML = html;
}
function __spawnChristmasStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const fCols = ['#ffffff','#fff5cc','#e4faff','#ffe382'];
  const lCols = ['#ffd45e','#ff4764','#4be892','#ffe89e'];
  let html = '<div class="st-xms-glow"></div>';
  const starN = Math.max(8, Math.round(count * 0.42));
  for(let s = 0; s < starN; s++){
    const x = (4 + ((s * 29 + 11) % 92)).toFixed(1);
    const y = (6 + ((s * 19 + 5) % 52)).toFixed(1);
    const dur = (2.1 + (s % 5) * 0.5).toFixed(2);
    const del = (-((s * 0.75) % 4.0)).toFixed(2);
    const sz = (10 + (s % 4) * 3.5).toFixed(1);
    html += `<i class="xstr" style="--x:${x}%;--y:${y}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px">${__christmasStarSvg(lCols[s % lCols.length])}</i>`;
  }
  for(let i = 0; i < count; i++){
    const left = (-3 + ((i * 39 + 9) % 106)).toFixed(1);
    const dur = (5.8 + (i % 6) * 1.15).toFixed(2);
    const del = (-((i * 1.39) % 11.0)).toFixed(2);
    const sz = (10 + (i % 5) * 3.4).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)).toFixed(0);
    const rot0 = ((i * 41) % 360);
    const isOrb = i % 3 === 0;
    html += `<i class="xflk${isOrb?' orb':''}" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--r0:${rot0}deg;--fc:${fCols[i % fCols.length]}">${isOrb?'':__winterFlakeSvg(fCols[i % fCols.length])}</i>`;
  }
  el.innerHTML = html;
}
function __spawnChaharshanbeStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const eCols = ['#ffe36e','#ff751f','#ff4724','#ffd05e','#fff2ab'];
  const bCols = ['#ffd866','#ff6636','#ffeaa0','#ff8f2e'];
  let html = '<div class="st-cha-hearth"></div>';
  const burstN = Math.max(5, Math.round(count * 0.28));
  for(let b = 0; b < burstN; b++){
    const x = (8 + ((b * 33 + 11) % 84)).toFixed(1);
    const y = (10 + ((b * 21 + 7) % 42)).toFixed(1);
    const dur = (2.8 + (b % 4) * 0.65).toFixed(2);
    const del = (-((b * 1.15) % 5.5)).toFixed(2);
    const sz = (22 + (b % 3) * 8).toFixed(0);
    html += `<i class="cbst" style="--x:${x}%;--y:${y}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px">${__chaharshanbeBurstSvg(bCols[b % bCols.length])}</i>`;
  }
  for(let i = 0; i < count; i++){
    const left = (2 + ((i * 37 + 7) % 96)).toFixed(1);
    const dur = (3.0 + (i % 5) * 0.68).toFixed(2);
    const del = (-((i * 1.13) % 7.0)).toFixed(2);
    const sz = (6 + (i % 4) * 2.4).toFixed(1);
    const sw = ((i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10)).toFixed(0);
    html += `<i class="cspk" style="--x:${left}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--sw:${sw}px;--hc:${eCols[i % eCols.length]}"></i>`;
  }
  el.innerHTML = html;
}
function __spawnSaharaStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  const gCols = ['#ffe382','#ffb847','#ffd269','#fff0b5','#e88c28'];
  let html = '<div class="st-sah-sun"></div><div class="st-sah-dust"></div>';
  for(let s = 0; s < 5; s++){
    const top = (14 + s * 16).toFixed(0);
    const dur = (2.8 + (s % 3) * 0.7).toFixed(2);
    const del = (-((s * 0.9) % 3.5)).toFixed(2);
    html += `<i class="sstrk" style="--y:${top}%;--dur:${dur}s;--del:${del}s"></i>`;
  }
  for(let i = 0; i < count; i++){
    const top = (6 + ((i * 37 + 11) % 88)).toFixed(1);
    const dur = (3.2 + (i % 6) * 0.65).toFixed(2);
    const del = (-((i * 1.17) % 7.5)).toFixed(2);
    const sz = (4 + (i % 4) * 2.1).toFixed(1);
    const dy = ((i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 7)).toFixed(0);
    html += `<i class="sgrn" style="--y:${top}%;--dur:${dur}s;--del:${del}s;--sz:${sz}px;--dy:${dy}px;--sc:${gCols[i % gCols.length]}"></i>`;
  }
  el.innerHTML = html;
}

function __spawnDoomsdayStageFx(el, count){
  return; /* v377: no decorative particle DOM */
  el.dataset.ready = '1';
  var cols = ['#3eff92','#a6ffcf','#22d970','#e0fff0'];
  var html = '<div class="st-doom-rift"></div>';
  for(var r=0;r<4;r++){
    var rx = (12 + r * 24);
    var dur = (12 + r * 2.5).toFixed(1);
    html += '<i class="dm-hex" style="left:'+rx+'%;top:'+(18+(r%2)*38)+'%;--dur:'+dur+'s"><svg viewBox="0 0 24 24"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="#3eff92" stroke-width="1.6"/></svg></i>';
  }
  for(var i=0;i<count;i++){
    var x = (3 + ((i * 29 + 11) % 94)).toFixed(1);
    var dur2 = (7.2 + (i % 6) * 1.4).toFixed(2);
    var del = (-((i * 1.7) % 10)).toFixed(2);
    var sz = (4 + (i % 4) * 2.2).toFixed(1);
    var sw = ((i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 8)).toFixed(0);
    html += '<i class="dm-spk" style="--x:'+x+'%;--dur:'+dur2+'s;--del:'+del+'s;--sz:'+sz+'px;--sw:'+sw+'px;--dc:'+cols[i % cols.length]+'"></i>';
  }
  el.innerHTML = html;
}
function showSlide(i){
  const _sn=document.querySelectorAll('.slide').length||6;sIdx=(i+_sn)%_sn;document.querySelectorAll('.slide').forEach(s=>s.classList.toggle('on',+s.dataset.s===sIdx));
  const _showEl=document.querySelector('.show');
  if(_showEl){
    _showEl.classList.toggle('is-storm',sIdx===0);
    _showEl.classList.toggle('is-autumn',sIdx===1);
    _showEl.classList.toggle('is-winter',sIdx===2);
    _showEl.classList.toggle('is-yalda',sIdx===3);
    _showEl.classList.toggle('is-christmas',sIdx===4);
    _showEl.classList.toggle('is-doomsday',sIdx===5);
  }
  document.querySelectorAll('#pips i').forEach((p,k)=>p.classList.toggle('on',k===sIdx));
  {const mi=document.querySelector('#mmCard img.vc');if(mi){if(!mi.dataset.src&&mi.getAttribute('src'))mi.dataset.src=mi.getAttribute('src');if(mi.dataset.src){if(sIdx===0){if(!mi.getAttribute('src'))mi.src=mi.dataset.src}else if(mi.getAttribute('src'))mi.removeAttribute('src')}}}
  clearInterval(sTimer);sTimer=setInterval(()=>showSlide(sIdx+1),9000);
}
window.showSlide=showSlide;
function renderShowcase(){
  __spawnAutumnStageLeaves(document.getElementById('autumnLeaves'), 26);
  __spawnWinterStageSnow(document.getElementById('winterSnow'), 28);
  __spawnYaldaStageFx(document.getElementById('yaldaStageFx'), 26);
  __spawnChristmasStageFx(document.getElementById('christmasStageFx'), 28);
  __spawnDoomsdayStageFx(document.getElementById('doomsdayStageFx'), 26);
  const _pipsEl=document.getElementById('pips');
  if(_pipsEl){_pipsEl.onclick=e=>{const p=e.target.closest('i');if(!p)return;const idx=[..._pipsEl.children].indexOf(p);if(idx>=0)showSlide(idx);};}
  const _ssbEl=document.getElementById('showSeasonBar');
  if(_ssbEl){_ssbEl.onclick=e=>{const b=e.target.closest('[data-jump-slide]');if(!b)return;e.stopPropagation();try{sfx('tick')}catch(_){}showSlide(+b.dataset.jumpSlide);};}
  if(typeof window.__refreshEventTimers==='function')window.__refreshEventTimers();
  const _evSets=[
    ['evDoomsday',["rommel_doomsday","guderian_doomsday","zhukov_doomsday","eisenhower_doomsday"]],
    ['evFall',['rommel_autumn','zhukov_autumn','patton_autumn','montgomery_autumn']],
    ['evWinter',['guderian_winter','rokossovsky_winter','eisenhower_winter','manstein_winter']],
    ['evYalda',['degaulle_yalda','chuikov_yalda','bradley_yalda','slim_yalda']],
    ['evChristmas',['arnold_christmas','kesselring_christmas','crerar_christmas','timoshenko_christmas']]
  ];
  _evSets.forEach(([elId,ids])=>{
    const box=document.getElementById(elId);
    if(!box)return;
    box.innerHTML=ids.map(id=>{
      const g=G[id];
      return g?cardHTML(g,{level:(S.coll&&S.coll[id])?S.coll[id].lv:0}):'';
    }).join('');
    box.querySelectorAll('.gcard').forEach(c=>{
      c.style.cursor='pointer';
      c.onclick=()=>{if(typeof openDetail==='function')openDetail(c.dataset.id)};
    });
  });

  if($('#weekCard')){const w=document.createElement('div');w.innerHTML=cardHTML(G.rommel,{level:S.coll.rommel?S.coll.rommel.lv:0});const c=w.firstElementChild;c.style.setProperty('--cs','clamp(11px,1.15vw,15px)');$('#weekCard').replaceWith(c);c.id='weekCard';}
  {const mm=$('#mmCard');if(mm&&typeof BP_PREM!=='undefined'&&BP_PREM[30])mm.innerHTML=`<span class='vw mmv' title='نمایش کارت'><img class='vc' data-src='${BP_PREM[30][3]}' alt='کارت کنراد اشتورم'></span>`;}
  $('#mapArt')&&$('#mapArt').insertAdjacentHTML('afterbegin',`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#8fa9bb,#b9c9d2 45%,#3e6178 55%,#24425a)"></div><div style="position:absolute;inset:0;display:flex;align-items:flex-end">${SIL.sea}</div>`);
  $('#nextS').onclick=()=>showSlide(sIdx+1);$('#prevS').onclick=()=>showSlide(sIdx-1);
  showSlide(0);
}

 
function slotHTML(sl,i){
  const st=api.slotStatus(sl);
  if(st==='empty') return `<button class="slot empty" data-i="${i}"><div><b>اسلات خالی</b>برای صندوق ببر</div></button>`;
  const P=PACKS[sl.type];
  if(st==='locked') return `<button class="slot" data-i="${i}"><span class="t">${P.name}</span><div class="pack ${sl.type}"></div><span class="s">${fa(P.hours)} ساعت<br>برای باز کردن بزن</span></button>`;
  if(st==='unlocking') return `<button class="slot unlocking" data-i="${i}"><span class="t">${P.name}</span><div class="pack ${sl.type}"></div><span class="timer" data-timer="${i}">${hms(api.remaining(sl))}</span><span class="gemcost"><i class="ic ic-bar"></i> <span data-gem="${i}">${fa(api.gemCost(sl))}</span></span></button>`;
  return `<button class="slot ready" data-i="${i}"><span class="t">${P.name}</span><div class="pack ${sl.type}"></div><span class="go">باز کن</span></button>`;
}
function renderSlots(){vaultAuto();
  const freeLeft=S.freeAt-now(), pct=Math.max(0,Math.min(100,100-freeLeft/(3*H)*100));
  $('#slots').innerHTML=S.slots.map(slotHTML).join('')+
   `<button class="slot free ${freeLeft<=0?'ready':''}" data-free="1"><span class="t">صندوق رایگان</span><div class="ring" style="--p:${pct}%"><div class="pack free" style="width:28px;height:32px;transform:none"></div></div><span class="s" id="freeT">${freeLeft<=0?'<span class="go">رایگان!</span>':hms(freeLeft)}</span></button>`;
}
$('#slots').addEventListener('click',async e=>{
  const b=e.target.closest('.slot');if(!b)return;
  if(b.dataset.free){ try{const r=await api.openFree();await openingFlow(r)}catch(err){toast(err.message,true)} return }
  const i=+b.dataset.i, sl=S.slots[i], st=api.slotStatus(sl);
  if(st==='empty') return toast('نبرد را با رتبه‌ی اول تمام کن تا صندوق بگیری.');
  if(st==='ready'){ const r=await api.openSlot(i); await openingFlow(r); return }
  packModal(i);
});
function packModal(i){
  const sl=S.slots[i],P=PACKS[sl.type],st=api.slotStatus(sl),busy=api.anyUnlocking()&&st!=='unlocking';
  const cost=api.gemCost(sl),AC={bronze:'#d38a52',silver:'#b9c7d6',gold:'#f2c94c',legendary:'#c58bff'}[sl.type]||'#f2c94c';
  const RR=[['common','معمولی'],['rare','نادر'],['epic','حماسی'],['legendary','افسانه‌ای']];
  const legend=RR.map(([r,n])=>`<span class='pk2-lg ${r}'><i></i>${n}</span>`).join('');
  const pctFa=v=>fa(String(v).replace('.','٫'));
  const rows=P.cards.map((w,k)=>`<div class='pk2-card'><b>کارت ${fa(k+1)}</b><div class='pk2-bar'>${RR.filter(([r])=>w[r]).map(([r])=>`<span class='${r}' style='flex:${w[r]};min-width:${w[r]<8?14:0}px' title='${pctFa(w[r])}٪'>${w[r]>=8?pctFa(w[r])+'٪':''}</span>`).join('')}</div><div class='pk2-nums'>${RR.filter(([r])=>w[r]).map(([r,n])=>`<em class='${r}'>${n} ${pctFa(w[r])}٪</em>`).join('')}</div></div>`).join('');
  const pc=Math.max(0,Math.min(100,S.pity/100*100));
  const m=overlay(`<div class='modal pk2' style='--ac:${AC}'>${X}
   <div class='pk2-hero'><div class='pk2-rays'></div><div class='pack ${sl.type}' style='width:104px;height:124px'></div></div>
   <h3 class='pk2-title'>${P.name}</h3>
   <div class='pk2-chips'><span>${P.desc}</span><span><i class="ic ic-bar"></i> ${fa(P.bars[0])} تا ${fa(P.bars[1])} شمش</span><span>⏱ ${fa(P.hours)} ساعت</span></div>
   <div class='pk2-sec'><div class='pk2-legend'>${legend}</div>${rows}</div>
   <div class='pk2-pity'><div class='pk2-pt'><span>✦ تضمین افسانه‌ای در هر ۱۰۰ پک</span><b>${fa(S.pity)} / ${fa(100)}</b></div><div class='pk2-pb'><i style='width:${pc}%'></i></div></div>
   ${busy?`<p class='pk2-warn'>یک پک دیگر در حال باز شدن است. فقط یک پک هم‌زمان باز می‌شود.</p>`:''}
   <div class='pk2-foot'>
     ${st==='locked'?`<button class='pk2-go' id='mStart' ${busy?'disabled':''}>شروع باز کردن<small>${fa(P.hours)} ساعت</small></button>`:`<div class='pk2-time'><small>باقی‌مانده</small><b>${hms(api.remaining(sl))}</b></div>`}
     <button class='pk2-gem' id='mGem' ${(S.player.bars||0)<cost?'disabled':''}>باز کردن فوری<span><i class="ic ic-bar"></i> ${fa(cost)}</span></button>
     <button class='pk2-key' id='mKey' ${(S.player.vkeys||0)<1?'disabled':''} title='باز کردن بدون انتظار با ۱ کلید بتل‌پس'>باز کردن با کلید<span style="display:inline-flex;align-items:center;gap:4px"><svg style="width:16px;height:16px;vertical-align:middle;image-rendering:pixelated" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges"><rect x="3" y="6" width="8" height="12" fill="#120e07"/><rect x="2" y="8" width="10" height="8" fill="#120e07"/><rect x="11" y="9" width="11" height="5" fill="#120e07"/><rect x="15" y="13" width="3" height="5" fill="#120e07"/><rect x="19" y="13" width="3" height="6" fill="#120e07"/><rect x="5" y="18" width="4" height="4" fill="#120e07"/><rect x="6" y="18" width="2" height="3" fill="#466844"/><rect x="6" y="19" width="2" height="1" fill="#82b874"/><rect x="4" y="7" width="6" height="10" fill="#c98e20"/><rect x="3" y="9" width="8" height="6" fill="#e8b236"/><rect x="4" y="7" width="5" height="2" fill="#ffe88a"/><rect x="3" y="9" width="2" height="4" fill="#fff4be"/><rect x="4" y="15" width="6" height="2" fill="#8c5b10"/><rect x="5" y="10" width="4" height="4" fill="#120e07"/><rect x="6" y="11" width="2" height="2" fill="#45e0a8"/><rect x="11" y="8" width="2" height="7" fill="#120e07"/><rect x="11" y="9" width="2" height="5" fill="#f5c644"/><rect x="11" y="9" width="2" height="1" fill="#fff6c4"/><rect x="13" y="10" width="8" height="3" fill="#d99e26"/><rect x="13" y="10" width="8" height="1" fill="#fff0a6"/><rect x="13" y="12" width="8" height="1" fill="#8a590e"/><rect x="16" y="13" width="1" height="4" fill="#e8b236"/><rect x="16" y="13" width="1" height="2" fill="#ffe88a"/><rect x="20" y="13" width="1" height="5" fill="#f0bd3c"/><rect x="20" y="13" width="1" height="2" fill="#fff4be"/><rect x="18" y="13" width="1" height="2" fill="#8a590e"/></svg> ۱ کلید (موجودی: ${fa(S.player.vkeys||0)})</span></button>
   </div></div>`);
  const s=m.el.querySelector('#mStart'); if(s) s.onclick=async()=>{try{await api.startUnlock(i);m.close();renderSlots();toast(`${P.name} شروع به باز شدن کرد.`)}catch(err){toast(err.message,true)}};
  m.el.querySelector('#mGem').onclick=async()=>{try{await api.speedUp(i);m.close();renderTop();const r=await api.openSlot(i);await openingFlow(r)}catch(err){toast(err.message,true)}};
  const mk=m.el.querySelector('#mKey'); if(mk) mk.onclick=async()=>{try{if((S.player.vkeys||0)<1)return toast('کلید کافی ندارید! از بتل‌پس کلید بگیرید.',true);const _cur=S.slots[i];if(!_cur)return toast('صندوقی در این اسلات نیست.',true);const _dur=((PACKS[_cur.type]&&PACKS[_cur.type].hours)||24)*H;_cur.start=now()-_dur-5000;_cur.unlockAt=now()-1000;S.slots[i]=_cur;const r=await api.openSlot(i);S.player.vkeys=Math.max(0,(S.player.vkeys||0)-1);save();m.close();renderTop();renderSlots();await openingFlow(r)}catch(err){toast(err.message,true)}};
}
$('#ratesBtn').onclick=()=>{
  const w=api.packWeights(),t=Object.values(w).reduce((a,b)=>a+b,0),li=leagueOf(S.player.cups);
  overlay(`<div class="modal rates-v233">${X}<h3>احتمال صندوق‌ها</h3>
  <p>هر برد (رتبه‌ی اول) یک صندوق نبرد تصادفی می‌دهد. هرچه لیگ بالاتر باشد، شانس صندوق طلایی و افسانه‌ای بیشتر است. لیگ فعلی تو: <b style="color:var(--gold-hi)">${LEAGUES[li].n}</b></p>
  <div class="rates-sec-t">صندوق‌های نبرد (فقط کارت‌های استاندارد · بدون شمش و بدون کارت رویداد)</div>
  <table><thead><tr><th>صندوق</th><th>احتمال دریافت</th><th>زمان باز شدن</th><th>تعداد و شانس کارت‌ها</th></tr></thead><tbody>${Object.keys(PACKS).map(k=>`<tr><td><b>${PACKS[k].name}</b></td><td>${fa((w[k]/t*100).toFixed(1))}٪</td><td>${fa(PACKS[k].hours)} ساعت</td><td>${PACKS[k].desc}</td></tr>`).join('')}</tbody></table>
  <div class="rates-sec-t">صندوق‌های اختصاصی رویداد (فقط در بخش صندوق رویداد · بدون شمش)</div>
  <table><thead><tr><th>صندوق رویداد</th><th>تعداد کارت</th><th>شانس کارت ویژهٔ رویداد</th><th>قانون تضمین</th></tr></thead><tbody>
    <tr><td><b>صندوق رایگان رویداد (هر ۲۴ ساعت)</b></td><td>۱ کارت</td><td>۳٫۵٪</td><td>+۱ به نوار تضمین</td></tr>
    <tr><td><b>صندوق نقره‌ای رویداد</b></td><td>۲ کارت</td><td>۱۲٪</td><td>+۱ به نوار تضمین</td></tr>
    <tr><td><b>صندوق طلایی رویداد</b></td><td>۳ کارت</td><td>۲۶٪</td><td>+۱ به نوار تضمین</td></tr>
  </tbody></table>
  <p style="font-size:12px;color:var(--muted);margin-top:8px">• هر ۲۵ صندوق رویداد، ۱ کارت ویژهٔ همان رویداد به‌صورت تضمینی دریافت می‌کنی.<br>• وقتی اسلات‌ها پر باشد، صندوق نبرد تازه به انبار صندوق (ظرفیت ۱۰۰) می‌رود. صندوق رایگان هر ۳ ساعت شارژ می‌شود.</p>
  <div class="rates-cards-hdr">نمونه کارت‌های استاندارد داخل صندوق‌های نبرد</div>
  <div class="rates-cards">${['rommel','zhukov','konev','vatutin','paulus'].map(id=>G[id]?cardHTML(G[id]):'').join('')}</div></div>`);
  document.querySelectorAll('.rates-cards .gcard').forEach(c=>{c.style.cursor='pointer';c.onclick=()=>{if(typeof openDetail==='function')openDetail(c.dataset.id)};});
};


 
const ICARD_RZ={emblem:[205,0,565,100],shield:[45,75,200,282],spec:[60,282,185,365],flag:[72,370,172,468],name:[200,92,692,212],
  art:[78,205,698,950],plate:[58,962,712,1092],s1:[553,1102,702,1278],s2:[392,1102,540,1278],s3:[230,1102,378,1278],s4:[68,1102,216,1278],lights:[195,1282,575,1370]};
function imgCardSVG(g,reveal){
  const id='ic'+(pid++),src=g.cardImg,Z=g.rz||ICARD_RZ;
  const img=`<image href="${src}" width="768" height="1376" preserveAspectRatio="none"/>`;
  const rect=(k)=>{const [x1,y1,x2,y2]=Z[k];return `x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}"`};
  const ctr=(k)=>{const [x1,y1,x2,y2]=Z[k];return `${(x1+x2)/2}px ${(y1+y2)/2}px`};
  const order=['art','emblem','shield','spec','flag','name','plate','s1','s2','s3','s4','lights'];
  const clips=order.map(k=>`<clipPath id="${id}${k}"><rect ${rect(k)} rx="6"/></clipPath>`).join('');
  const holes=order.map(k=>`<rect ${rect(k)} fill="#000"/>`).join('');
  const layers=order.map(k=>{
    const cls=k[0]==='s'&&k.length===2?`L L-st L-${k}`:`L L-${k}`;
    const origin=k==='name'?`${Z.name[2]}px ${(Z.name[1]+Z.name[3])/2}px`:ctr(k);
    return `<g class="${cls}" clip-path="url(#${id}${k})" style="transform-origin:${origin}">${img}</g>`}).join('');
  const union=order.map(k=>`<rect ${rect(k)} rx="6"/>`).join('');
  return `<svg class="icard ${reveal?'reveal':''}" viewBox="0 0 768 1376" role="img" aria-label="کارت ${g.name}، امتیاز ${fa(g.ovr)}">
   <defs>${clips}<clipPath id="${id}un">${union}</clipPath>
    <filter id="${id}bl" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="26" edgeMode="duplicate"/></filter><mask id="${id}fm"><rect width="768" height="1376" fill="#fff"/>${holes}</mask>
    <clipPath id="${id}cut"><rect width="768" height="1376" rx="40"/></clipPath>
    <linearGradient id="${id}sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
   ${reveal?`<g class="L L-ph" clip-path="url(#${id}un)"><g filter="url(#${id}bl)">${img}</g></g>`:''}
   <g class="L L-frame" mask="url(#${id}fm)">${img}</g>
   ${layers}
   <rect class="flash" ${rect('art')} fill="#fff6d8"/>
   <g class="shine" clip-path="url(#${id}cut)"><rect x="0" y="-200" width="260" height="1776" fill="url(#${id}sh)" transform="rotate(14 384 688)"/></g>
  </svg>`;
}

 
async function openingFlow(r,tap){
  const P=PACKS[r.type];
  const pName=r.chestName||(P?P.name:'نمایش کارت');
  const PT=r.chestColor||({free:'#5ee0b2',bronze:'#d89456',silver:'#b8d2ef',gold:'#f5ca4c',legendary:'#c27bff'}[r.chestArt||r.type]||'#f5ca4c');
  const el=document.createElement('div');el.id='opener';
  el.className='op-v2 op-v180 op-t-'+(r.chestArt||r.type||'gold');
  el.dataset.pc=PT;
  el.style.setProperty('--ray',PT);
  el.style.setProperty('--pc',PT);el.style.zIndex='99999';
  const sparkDots=Array.from({length:18},(_,i)=>'<i style="--sx:'+((i*37+11)%94+3)+'%;--sd:'+(2.4+(i%5)*0.55).toFixed(2)+'s;--dl:'+(-((i*0.33)%3.2)).toFixed(2)+'s;--sz:'+(2+(i%3)*1.6)+'px"></i>').join('');
  el.innerHTML=`<div class="op-atmo"></div><div class="op-v180-rays"><i></i><i></i></div><div class="op-v180-grid" aria-hidden="true"></div><div class="op-v180-sparks" aria-hidden="true">${sparkDots}</div><div class="op-topbar"><div class="op-tb-left"><span class="op-tb-dot"></span><span class="counter">${pName}</span></div><button type="button" class="op-skip" id="opSkipAll">${r.preview?'بستن ✕':'رد کردن همه ✕'}</button></div><div class="stage"></div>`;
  document.body.append(el);
  const stage=el.querySelector('.stage'),counter=el.querySelector('.counter'),skipBtn=el.querySelector('#opSkipAll');
  let skip=false,skipAll=false,advance=null;
  const RI={common:0,rare:1,epic:2,legendary:3};
  const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
  const waitRace=async ms=>{const t=performance.now();while(!skip&&!skipAll&&performance.now()-t<ms)await new Promise(q=>setTimeout(q,28))};
  const spawnShock=(col,big)=>{
    const sh=document.createElement('div');
    sh.className='op-v180-shock'+(big?' is-big':'');
    sh.style.setProperty('--sc',col||PT);
    el.appendChild(sh);
    setTimeout(()=>{try{sh.remove()}catch(_){}},820);
  };
  if(skipBtn){
    skipBtn.addEventListener('click',e=>{
      e.stopPropagation();
      skipAll=true;skip=true;
      try{sfx('tick')}catch(err){}
      if(advance){const a=advance;advance=null;a();}
    });
  }
  el.addEventListener('click',e=>{
    if(e.target.closest('#opSkipAll')||e.target.closest('#opDone')||e.target.closest('.sumc'))return;
    if(advance){const a=advance;advance=null;a()}else skip=true;
  });

  if(!r.preview){
    counter.textContent=pName+' · آماده‌سازی صندوق…';
    const bpCls=r.chestSvg?'evcustom':(r.chestArt==='free'?'free':r.type);
    const crateUri=r.chestSvg||(window.__PX_CRATES&&(window.__PX_CRATES[bpCls]||window.__PX_CRATES.gold))||'';
    const bpAttr=crateUri?` style="background-image:url('${crateUri}')!important;background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important;"`:'';
    stage.innerHTML=`<div class="op-pack-stage op-v180-crate-in"><div class="op-v180-pedestal"></div><div class="op-vault-ring"></div><div class="op-chest3d ww2-exact-crate"><div class="op-ch-aura"></div><div class="op-ch-light"></div><div class="op-ch-base-art ${r.chestSvg?'op-evcrate':'pack '+bpCls}"${bpAttr}></div><div class="op-ch-lid-hinge"><div class="op-ch-lid-art ${r.chestSvg?'op-evcrate':'pack '+bpCls}"${bpAttr}></div></div></div></div><div class="op-pack-label"><b>${pName}</b><small>${fa(r.cards.length)} کارت فرمانده</small></div>`;
    const ch=stage.querySelector('.op-chest3d');
    try{sfx('thump')}catch(err){}
    await waitRace(160);
    if(!skip&&!skipAll){
      try{sfx('shake')}catch(err){}
      if(ch)ch.classList.add('tremble');
      await waitRace(440);
      if(ch){ch.classList.remove('tremble');ch.classList.add('opened')}
      spawnShock(PT,true);
      try{sfx('burst')}catch(err){}
      vib([35,30,60]);
      await waitRace(440);
    }
    if(!skipAll){
      const fl=document.createElement('div');fl.className='op-v180-flash';fl.style.setProperty('--fc',PT);
      el.appendChild(fl);setTimeout(()=>{try{fl.remove()}catch(_){}},550);
      await waitRace(skip?60:180);
    }
  }

  const spawnOpStage=(tm,pfx)=>{
    if(!tm)return '';
    if(tm==='autumn')return `<div class="autumn-leaves op-leaves" id="opStg_${pfx}" aria-hidden="true"></div>`;
    if(tm==='storm')return '<div class="op-storm-stage" aria-hidden="true"><div class="st-clouds"></div><div class="st-rain"></div><div class="st-flash"></div></div>';
    if(tm==='winter')return `<div class="winter-snow op-winter-stage" id="opStg_${pfx}" aria-hidden="true"></div>`;
    if(tm==='yalda')return `<div class="yalda-stage-fx op-yalda-stage" id="opStg_${pfx}" aria-hidden="true"></div>`;
    if(tm==='christmas')return `<div class="christmas-stage-fx op-christmas-stage" id="opStg_${pfx}" aria-hidden="true"></div>`;
    if(tm==='doomsday')return `<div class="doomsday-stage-fx op-doomsday-stage" id="opStg_${pfx}" aria-hidden="true"></div>`;
    return '';
  };
  const initOpStage=(tm,pfx)=>{
    const elSt=stage.querySelector('#opStg_'+pfx);if(!elSt)return;
    if(tm==='autumn'&&typeof __spawnAutumnStageLeaves==='function')__spawnAutumnStageLeaves(elSt,20);
    else if(tm==='winter'&&typeof __spawnWinterStageSnow==='function')__spawnWinterStageSnow(elSt,22);
    else if(tm==='yalda'&&typeof __spawnYaldaStageFx==='function')__spawnYaldaStageFx(elSt,22);
    else if(tm==='christmas'&&typeof __spawnChristmasStageFx==='function')__spawnChristmasStageFx(elSt,22);
    else if(tm==='doomsday'&&typeof __spawnDoomsdayStageFx==='function')__spawnDoomsdayStageFx(elSt,22);
  };
  const OP_TCLS=['op-normandy','op-autumn','op-storm','op-winter','op-yalda','op-christmas','op-doomsday'];const _XPR=(typeof XPR!=='undefined'&&XPR)?XPR:{common:150,rare:300,epic:600,legendary:1200};

  for(let k=0;k<r.cards.length&&!skipAll;k++){
    try{
    skip=false;
    const c=r.cards[k],g=G[c.id];if(!g)continue;
    const tm=g.theme||'';
    const TM=(window.__THEME_META&&tm&&window.__THEME_META[tm])||null;
    const lvl=RI[g.rarity]||0;
    const RCOL_MAP={common:'#c99562',rare:'#49b4ff',epic:'#f0b84a',legendary:'#ffd447'};
    const rayCol=TM?TM.color:(RCOL_MAP[g.rarity]||'#c99562');
    el.style.setProperty('--ray',rayCol);
    el.style.setProperty('--pc',rayCol);
    el.style.setProperty('--bc',rayCol);
    el.style.setProperty('--fc',rayCol);
    el.classList.add('lit');
    OP_TCLS.forEach(cls=>el.classList.remove(cls));
    if(TM&&TM.opCls)el.classList.add(TM.opCls);
    el.classList.toggle('op-legend',lvl>=3||!!TM);
    el.classList.toggle('op-epic',lvl===2&&!TM);
    el.classList.toggle('op-rare',lvl===1&&!TM);
    el.classList.toggle('op-common',lvl===0&&!TM);
    counter.textContent=r.preview?((TM?TM.label:'نمایش کارت')+' · '+g.name):(`${pName} · کارت ${fa(k+1)} از ${fa(r.cards.length)}`);

    if(!skip&&!skipAll&&(lvl>=2||!!TM)){
      const A=window.__V6_ASSETS||{};
      const lg=(A.logos&&(A.logos[g.logo]||A.logos[g.country]||A.logos.US))||'';
      const specFA={land:'فرماندهٔ زمینی',air:'فرماندهٔ هوایی',naval:'فرماندهٔ ناوگان'}[g.spec]||'فرمانده';
      el.classList.add('op-dark');
      spawnShock(rayCol,lvl>=3||!!TM);
      stage.innerHTML=`${spawnOpStage(tm,'w1_'+k)}<div class="op-v180-tease" style="--wc:${rayCol}">${lg?`<img class="op-v180-tlogo" src="${lg}" alt="">`:''}<span class="op-v180-tbadge">${TM?TM.label:RAR[g.rarity]}</span><b class="op-v180-tovr">${fa(g.ovr)}</b><em class="op-v180-tspec">${specFA}</em></div>`;
      initOpStage(tm,'w1_'+k);
      try{sfx(lvl>=3||!!TM?'rating':'whoosh')}catch(err){}
      vib(lvl>=3?[35,30,75]:25);
      await waitRace(lvl>=3||!!TM?480:300);
      el.classList.remove('op-dark');
    }

    if(skipAll)break;
    const dupBg={normandy:'rgba(16,30,46,.95)',autumn:'rgba(48,18,8,.94)',storm:'rgba(11,28,48,.94)',winter:'rgba(10,30,52,.94)',yalda:'rgba(52,10,24,.94)',christmas:'rgba(14,42,26,.94)',doomsday:'rgba(6,36,20,.95)'}[tm]||({common:'rgba(34,24,16,.94)',rare:'rgba(12,32,56,.94)',epic:'rgba(42,30,10,.94)',legendary:'rgba(52,36,6,.96)'}[g.rarity]||'rgba(24,22,18,.94)');
    const _dxp=c.xp||(_XPR&&_XPR[g.rarity])||150;
    const tagTxt=c.dup
      ?(g.theme?('کارت رویداد تکراری · +۱ قطعه ارتقا و +'+fa(_dxp)+' XP'):('کارت تکراری · +۱ قطعه ارتقا و +'+fa(Math.round(_dxp*0.5))+' XP'))
      :(TM?('کارت ویژه · '+TM.label):(g.rarity!=='common'?'ژنرال جدید · '+RAR[g.rarity]:'کارت جدید به ستاد پیوست'));
    const nextLbl=r.preview?'بستن نمایش':(k<r.cards.length-1?'کارت بعدی ←':'مشاهدهٔ خلاصه ←');
    const rarChip=TM?TM.short:(RAR[g.rarity]||'معمولی');
    stage.innerHTML=`${spawnOpStage(tm,'c_'+k)}<div class="op-v180-hero op-v181-staged-hero" style="--cc:${rayCol}"><div class="op-v180-rbanner"><span>${rarChip}</span><b>${g.name}</b>${g.nick?`<small>${g.nick}</small>`:''}</div><div class="op-cardwrap op-v180-flip-wrap op-staged op-r-${g.rarity}${tm?' op-tm-'+tm:''}" style="--cc:${rayCol}"><div class="op-v180-ring" aria-hidden="true"></div><div class="op-card-halo" aria-hidden="true"></div><div class="op-v180-flip flipped"><div class="op-v180-back"><div class="op-v180-crest">★</div><small>ستاد جنگ ۱۹۳۹</small></div><div class="op-v180-front">${cardHTML(g,{level:c.lv,cls:'reveal'})}<div class="op-v180-sheen" aria-hidden="true"></div></div></div></div><div class="op-cardfoot"><div class="dupe" style="border-color:${rayCol};background:${dupBg}">${tagTxt}</div><button type="button" class="op-next op-v180-next" id="opNext">${nextLbl}</button></div></div>`;
    initOpStage(tm,'c_'+k);
    const heroEl=stage.querySelector('.op-v181-staged-hero');
    const card=stage.querySelector('.gcard');
    if(card){
      card.style.setProperty('--cs','clamp(11px,min(3.5vw,2.15vh),16.5px)');
      ['s0','s1','s2','s3','s4','s5','s6','s7','s8'].forEach(cls=>card.classList.add(cls));
    }
    if(heroEl)void heroEl.offsetWidth;
    const _applyAllStages=()=>{if(heroEl){heroEl.classList.add('st-1','st-2','st-3','st-4');}};
    // Stage 1: Frame & Background
    await waitRace(40);
    if(skip||skipAll){_applyAllStages();}else{
      if(heroEl)heroEl.classList.add('st-1');
      spawnShock(rayCol,false);
      try{sfx('whoosh')}catch(err){}
      await waitRace(300);
    }
    // Stage 2: Flag, OVR Rating & Style Badge
    if(skip||skipAll){_applyAllStages();}else{
      if(heroEl)heroEl.classList.add('st-2');
      try{sfx('tick')}catch(err){}
      await waitRace(320);
    }
    // Stage 3: General Portrait dramatic reveal
    if(skip||skipAll){_applyAllStages();}else{
      if(heroEl)heroEl.classList.add('st-3');
      spawnShock(rayCol,lvl>=3||!!TM);
      try{sfx((lvl>=3||!!TM)?'legend':'reveal')}catch(err){}
      if(lvl>=3||!!TM)vib([30,30,85]);
      await waitRace(340);
    }
    // Stage 4: Nameplate, Skills & Metallic Sheen
    _applyAllStages();
    try{if(!skip&&!skipAll)sfx('coin')}catch(err){}
    await waitRace(140);
    if(skipAll)break;
    const nxtBtn=stage.querySelector('#opNext');
    await new Promise(res=>{
      advance=res;
      if(nxtBtn)nxtBtn.onclick=e=>{e.stopPropagation();if(advance){const a=advance;advance=null;a()}};
    });
    }catch(_cardErr){console.error('openingFlow card err',_cardErr);el.classList.remove('op-dark');}
  }
  el.classList.remove('op-normandy','op-autumn','op-storm','op-winter','op-yalda','op-christmas','op-doomsday','op-legend','op-epic','op-rare','op-common','op-dark');
  if(r.preview){el.remove();return}
  el.classList.remove('lit');
  if(skipBtn)skipBtn.style.display='none';
  counter.textContent=(pName||'صندوق نبرد')+' · خلاصهٔ دریافت‌شده';
  try{sfx('coin')}catch(err){}
  const RIX={common:0,rare:1,epic:2,legendary:3};let bi=0;
  r.cards.forEach((c,i)=>{if((RIX[G[c.id].rarity]||0)>(RIX[G[r.cards[bi].id].rarity]||0))bi=i});
  const bgObj=G[r.cards[bi].id];
  const bTM=(window.__THEME_META&&bgObj.theme&&window.__THEME_META[bgObj.theme])||null;
  const bcol=bTM?bTM.color:(RCOL[bgObj.rarity]||'#c99562');
  el.style.setProperty('--ray',bcol);
  stage.innerHTML=`<div class="op-sumhead op-v180-sumhead">${Number(r.bars||0)>0?`<div class="coinup"><i class="ic ic-bar"></i> +<span id="coinup">۰</span> شمش</div>`:""}<small>کارت‌های دریافت‌شده به ستاد فرماندهی اضافه شدند</small></div>
   <div class="sum op-v180-sum" style="--bc:${bcol}">${r.cards.map((c,i)=>{const cg=G[c.id];const cTM=(window.__THEME_META&&cg.theme&&window.__THEME_META[cg.theme])||null;const cc=cTM?cTM.color:(RCOL[cg.rarity]||'#c99562');const d=document.createElement('div');d.innerHTML=cardHTML(cg,{level:c.lv});return `<div class="sumc${i===bi&&(RIX[cg.rarity]||0)>0?' best':''}" data-sid="${cg.id}" style="--i:${i};--bc:${cc}">${d.innerHTML}</div>`}).join('')}</div>
   <button class="gbtn op-done op-v180-done" id="opDone">دریافت و بازگشت به ستاد</button>`;
  {const cu=stage.querySelector('#coinup'),t0=performance.now(),_bv=Number(r.bars||0);(function f(){const p=Math.min(1,(performance.now()-t0)/780);if(cu&&cu.isConnected)cu.textContent=num(Math.round(_bv*(1-Math.pow(1-p,3))));if(p<1&&cu&&cu.isConnected)requestAnimationFrame(f)})()}
  stage.querySelectorAll('.sumc[data-sid]').forEach(sc=>{
    sc.addEventListener('click',e=>{
      e.stopPropagation();
      const cg=G[sc.dataset.sid];if(!cg)return;
      const cTM=(window.__THEME_META&&cg.theme&&window.__THEME_META[cg.theme])||null;
      try{sfx('click')}catch(err){}
      toast(cg.name+' · اوورال '+fa(cg.ovr)+' ('+(cTM?cTM.label:RAR[cg.rarity])+')');
    });
  });
  await new Promise(res=>{advance=null;stage.querySelector('#opDone').onclick=e=>{e.stopPropagation();res()}});
  el.remove(); renderTop(); renderSlots();
  if($('#m3'))$('#m3').textContent='۱/۱';
  if($('#m3b'))$('#m3b').style.width='100%';
  if(S.m3Day!==today()){S.m3Day=today();S.player.bars=(Number(S.player.bars)||0)+5;save();renderTop();toast('مأموریت انجام شد: ۵ شمش رایگان.')}
}

 
function openLeague(){
  const p=S.player,li=leagueOf(p.cups),L=LEAGUES[li],next=LEAGUES[li+1];
  const prog=next?(p.cups-L.min)/(next.min-L.min)*100:100;
  const days=Math.ceil((S.weekEnd+7*864e5-now())/864e5);
  overlay(`<div class="modal" style="width:min(680px,100%)">${X}<h3>کاپ و لیگ</h3>
   <div class="lg-head">${leagueBadge(li)}<div style="flex:1"><b>لیگ ${L.n}</b><span style="color:var(--muted);font-size:13px">میز فرماندهی: ${L.theme}</span>
   <div class="bar" style="margin-top:8px;height:9px"><i style="width:${prog}%"></i></div>
   <small style="color:var(--muted);font-size:12px">${num(p.cups)} کاپ ${next?`· ${num(next.min-p.cups)} کاپ تا لیگ ${next.n}`:'· بالاترین لیگ'}</small></div></div>
   <div class="lg-road">${LEAGUES.map((l,k)=>`<div class="lg-step ${k===li?'cur':''} ${l.min>p.cups?'locked':''}">${leagueBadge(k)}<div>${l.n}</div><small>${num(l.min)}${LEAGUES[k+1]?' تا '+num(LEAGUES[k+1].min):'+'}</small><small>${l.theme}</small></div>`).join('')}</div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:6px">
    <div><div class="ptitle" style="margin-bottom:4px">کاپ هر مچ</div><table><tbody>
     <tr><td>رتبه‌ی اول (پیروز)</td><td class="up">+۳۰</td></tr><tr><td>رتبه‌ی دوم و سوم</td><td class="up">+۱۵</td></tr><tr><td>وسط جدول (۴ تا ۷)</td><td>۰</td></tr><tr><td>رتبه‌های آخر (۸ تا ۱۰)</td><td class="down">−۱۵</td></tr><tr><td>ترک بازی یا غیرفعال شدن</td><td class="down">−۳۰</td></tr></tbody></table></div>
    <div><div class="ptitle" style="margin-bottom:4px">فصل اول</div><p style="font-size:13px">پایان فصل تا ${fa(days)} روز دیگر، هم‌زمان با بتل پس. کاپ‌های بالای ۴٬۰۰۰ تا نصف فاصله به ۴٬۰۰۰ برمی‌گردند و پک فصل بر اساس بالاترین لیگت داده می‌شود.</p>
    <p style="font-size:13px">بالاترین لیگ این فصل: <b style="color:var(--gold-hi)">${LEAGUES[p.bestLeague].n}</b></p>
    <p style="font-size:12px;color:var(--muted)">هم‌گروهی‌ها در هر نبرد از بازیکن‌های با کاپ نزدیک به تو انتخاب می‌شوند.</p></div>
   </div></div>`);
}
$('#cupchip').onclick=openLeague;

 
if($('#simBtn'))$('#simBtn').onclick=()=>{
  const m=overlay(`<div class="modal">${X}<h3>نبرد آزمایشی</h3><p>این دکمه فقط برای امتحان سیستم کاپ و پک است. نتیجه‌ی یک نبرد ۱۰ نفره به‌صورت تصادفی ساخته می‌شود.</p>
   <div class="row"><button class="gbtn" id="sPlay">بازی کن</button><button class="bbtn" id="sQuit">ترک بازی (−۳۰)</button></div></div>`);
  m.el.querySelector('#sPlay').onclick=async()=>{m.close();afterMatch(await api.simulateMatch(false))};
  m.el.querySelector('#sQuit').onclick=async()=>{m.close();afterMatch(await api.simulateMatch(true))};
};
const __NAT3_TO_2={GER:'DE',DEU:'DE',SOV:'SU',RUS:'SU',USA:'US',GBR:'UK',ENG:'UK',UK:'UK',JPN:'JP',ITA:'IT',POL:'PL',FRA:'FR',CAN:'CA',AUS:'AU',NZL:'NZ',IND:'IN',FIN:'FI',CHN:'CN',GRE:'GR',NLD:'NL',HOL:'NL',NOR:'NO',YUG:'YU',BEL:'BE'};
function __resolveMatchCountry(r){
  const code2=__NAT3_TO_2[String(r&&r.nation||'').toUpperCase()]||String(r&&r.nation||'').toUpperCase();
  const name=(r&&r.nationName)||NATION[code2]||'آلمان';
  const flagHtml=(r&&r.nationFlag)?`<img class="cow-flag-img" src="${r.nationFlag}" alt="${esc(name)}">`:(FLAG[code2]||FLAG.DE);
  return {code2:FLAG[code2]?code2:'DE',name,flagHtml};
}
async function afterMatch(r){
  const isWin=r.rank===1;
  const bpx=r.rank==null?0:200;
  r.bpx=bpx;
  await victoryBanner(r);
  const mc=__resolveMatchCountry(r);
  const title=r.rank==null?'ترک نبرد':isWin?'پیروزی قاطع!':'شکست در نبرد';
  const sub=r.rank?`رتبه‌ی ${fa(r.rank)} از ۱۰ فرمانده · ${mc.name}`:`${mc.name} · اروپا ۱۹۳۹`;
  const cupStr=`${r.delta>0?'+':r.delta<0?'−':''}${fa(Math.abs(r.delta||0))}`;
  const hasStats=!!(r.standings&&r.standings.length)||r.vp>0||r.provs>0||r.kills>0;
  const kpiHtml=hasStats?`<div class="cow-kpis">
    <div class="cow-kpi"><span>امتیاز VP</span><b>${fa(r.vp||0)}</b></div>
    <div class="cow-kpi"><span>استان‌ها</span><b>${fa(r.provs||0)}</b></div>
    <div class="cow-kpi"><span>ارتش باقی‌مانده</span><b>${fa(r.units||0)}</b></div>
    <div class="cow-kpi"><span>تلفات دشمن</span><b>${fa(r.kills||0)}</b></div>
    <div class="cow-kpi"><span>تلفات خودی</span><b>${fa(r.lost||0)}</b></div>
  </div>`:'';
  const packCard=r.pack?`<div class="cow-rw"><div class="pack ${r.pack}"></div><div><small>صندوق جایزه</small><b>${PACKS[r.pack].name}</b></div></div>`
    :(r.full?`<div class="cow-rw warn"><div class="cow-rw-ic">📦</div><div><small>صندوق جایزه</small><b>اسلات‌ها پر است</b></div></div>`
    :`<div class="cow-rw dim"><div class="cow-rw-ic">📦</div><div><small>صندوق جایزه</small><b>${isWin?'دریافت نشد':'مخصوص پیروزی'}</b></div></div>`);
  const cupCard=`<div class="cow-rw ${r.delta>0?'good':r.delta<0?'bad':''}"><div class="cow-rw-ic">${leagueBadge(leagueOf(r.cups))}</div><div><small>کاپ لیگ</small><b>${cupStr} کاپ</b></div></div>`;
  const bpCard=`<div class="cow-rw ${bpx?'good':'dim'}"><div class="cow-rw-ic">🎖️</div><div><small>بتل پس</small><b>${bpx?`+${fa(bpx)} امتیاز`:'۰ امتیاز'}</b></div></div>`;
  const m=overlay(`<div class="modal cow-debrief ${isWin?'is-win':'is-loss'}" style="text-align:right">${X}
   <div class="cow-head">
     <div class="cow-head-r">
       <div class="cow-nat-badge">${mc.flagHtml}<span>${esc(mc.name)}</span></div>
       <div class="res-rank cow-title">${title}</div>
       <div class="cow-sub">${sub}${r.day?` · روز ${fa(r.day)}`:''}</div>
     </div>
     <div class="cupbig cow-cupbox"><span class="cow-lbadge">${leagueBadge(leagueOf(r.old))}</span><span id="cupn">${num(r.old)}</span><span class="d ${r.delta>0?'up':r.delta<0?'down':''}">${cupStr}</span></div>
   </div>
   <div class="cow-rewards">${packCard}${cupCard}${bpCard}</div>
   <div id="amExtra"></div>
   ${kpiHtml}
   ${scoreboard(r)}
   <div class="row" style="justify-content:center;margin-top:14px"><button class="gbtn" data-close>ادامه و بازگشت به لابی</button></div></div>`,{onclose:()=>{renderTop();renderSlots()}});
  const n=m.el.querySelector('#cupn'),steps=Math.min(30,Math.abs(r.delta||0));
  for(let k=1;k<=steps;k++){await wait(35);n.textContent=num(r.old+Math.round(r.delta*k/steps));sfx('cup')}
  const ex=m.el.querySelector('#amExtra');
  if(bpx){const up=bpAddXp(bpx);if(up)ex.insertAdjacentHTML('beforeend',`<div class="cow-note good">⭐ سطح بتل پس شما به <b>سطح ${fa(S.bp.level)}</b> ارتقا یافت!</div>`)}
  if(r.leagueUp!=null){sfx('league');ex.insertAdjacentHTML('beforeend',`<div class="lgup">${leagueBadge(r.leagueUp)}<div style="font-family:var(--f-display);font-size:22px;color:var(--gold-hi)">ارتقا به لیگ ${LEAGUES[r.leagueUp].n}</div><div style="font-size:12.5px;color:var(--muted)">میز فرماندهی جدید: ${LEAGUES[r.leagueUp].theme}</div></div>`)}
  else if(r.leagueDown) ex.insertAdjacentHTML('beforeend',`<div class="cow-note bad">به لیگ ${LEAGUES[leagueOf(r.cups)].n} منتقل شدید.</div>`);
  if(r.full) toast('اسلات صندوق‌ها پر است',true);
  renderTop();renderSlots();
}

 
function openCollection(){
  let f='all';
  const m=overlay(`<div class="modal gen-modal v181-gen-modal" style="width:min(1000px,100%)">${X}<h3>ژنرال‌ها</h3>
   <p style="font-size:13px">${fa(Object.keys(S.coll).length)} از ${fa(GENERALS.length)} ژنرال · روی هر کارت بزن تا جزئیات و مهارت‌هایش را ببینی.</p>
   <div class="chips" id="cf">${[['all','همه'],['legendary','افسانه‌ای'],['epic','حماسی'],['rare','نادر'],['common','معمولی'],['land','زمینی'],['air','هوایی'],['naval','دریایی'],['normandy','نرماندی']].map(([k,t])=>`<button class="chip ${k==='all'?'on':''}" data-f="${k}">${t}</button>`).join('')}</div>
   <div class="coll v181-cg-fast" id="cg"></div></div>`);
  let _cgObs=null,_cgSentObs=null,_cgScrTimer=0,_list=[],_shown=0;
  const BATCH=(window.__v312LowDev||window.innerWidth<=900)?8:20;
  const modalBox=m.el.querySelector('.modal');
  const cgEl=m.el.querySelector('#cg');

  const _tileHTML=(g)=>{
    const c=S.coll[g.id];
    const raw=cardHTML(g,{level:0,cls:'cg-lite',lite:true}).replace(/<img /g,'<img loading="lazy" decoding="async" ');
    return `<div class="cg-tile ${c?'':'missing'}" data-gid="${g.id}" title="${c?'جزئیات کارت':'هنوز نداری'}">${raw}</div>`;
  };

  const _appendBatch=()=>{
    if(!cgEl||_shown>=_list.length)return;
    const sent=cgEl.querySelector('#cgMoreSentinel');
    const slice=_list.slice(_shown,_shown+BATCH);
    _shown+=slice.length;
    const htmlBatch=slice.map(_tileHTML).join('');
    if(sent){sent.insertAdjacentHTML('beforebegin',htmlBatch);}
    else{cgEl.insertAdjacentHTML('beforeend',htmlBatch);}
    if(_shown>=_list.length&&sent){
      if(_cgSentObs)_cgSentObs.disconnect();
      sent.remove();
    }
  };

  const _bindScrollFallback=()=>{
    if(!m.el.__cgScrBound){
      m.el.__cgScrBound=1;
      const onScr=()=>{
        if(cgEl){
          cgEl.classList.add('is-scrolling');
          window.__cgScrollUntil=performance.now()+180;
          clearTimeout(_cgScrTimer);
          _cgScrTimer=setTimeout(()=>cgEl.classList.remove('is-scrolling'),150);
          const scroller=modalBox||m.el;
          if(scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-320){
            _appendBatch();
          }
        }
      };
      m.el.addEventListener('scroll',onScr,{passive:true,capture:true});
      if(modalBox)modalBox.addEventListener('scroll',onScr,{passive:true});
    }
  };

  const draw=()=>{
    if(!cgEl)return;
    if(_cgObs){_cgObs.disconnect();_cgObs=null;}
    if(_cgSentObs){_cgSentObs.disconnect();_cgSentObs=null;}
    _list=GENERALS.filter(g=>f==='all'||g.rarity===f||g.spec===f||g.theme===f).sort((a,b)=>b.ovr-a.ovr);
    _shown=0;
    const firstBatch=_list.slice(0,BATCH);
    _shown=firstBatch.length;
    cgEl.innerHTML=firstBatch.map(_tileHTML).join('')+(_shown<_list.length?'<div id="cgMoreSentinel" class="cg-sentinel" aria-hidden="true"></div>':'');
    const sent=cgEl.querySelector('#cgMoreSentinel');
    if(sent&&'IntersectionObserver' in window){
      _cgSentObs=new IntersectionObserver(es=>{
        if(es.some(en=>en.isIntersecting))_appendBatch();
      },{root:modalBox||null,rootMargin:'280px 0px',threshold:0.01});
      _cgSentObs.observe(sent);
    }
    _bindScrollFallback();
  };
  window.__collRedraw=()=>{if(m.el.isConnected)draw()};
  window.__collLoadMore=_appendBatch;
  m.el.querySelector('#cf').onclick=e=>{
    const b=e.target.closest('.chip');if(!b)return;
    f=b.dataset.f;
    m.el.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));
    if(modalBox)modalBox.scrollTop=0;
    draw();
  };
  draw();
}

function renderDays(){
  const R=[['b',5,'۵'],['b',10,'۱۰'],['p','bronze','صندوق'],['b',15,'۱۵'],['b',25,'۲۵'],['b',35,'۳۵'],['b',50,'۵۰']];
  const L=S.login||(S.login={last:'',n:0});const td=new Date().toDateString();const can=L.last!==td;
  const idx=can?L.n%7:(L.n+6)%7;S.dailyClaimed=!can;
  $('#days').innerHTML=R.map((r,k)=>`<div class="day ${(k<idx||(!can&&k===idx))?'done':''} ${k===idx?'today':''} ${k===6?'big':''}"><b>${r[0]==='b'?'<i class="ic ic-bar"></i> '+r[2]:r[2]}</b>روز ${fa(k+1)}</div>`).join('');
  const rt=R[idx],txt=rt[0]==='b'?fa(rt[1])+' شمش طلا':'صندوق برنزی';
  const lab=$('#dayRw');if(lab)lab.textContent=can?txt:'فردا: '+(()=>{const q=R[(idx+1)%7];return q[0]==='b'?fa(q[1])+' شمش طلا':'صندوق برنزی'})();
  const b=$('#claimDaily');b.disabled=!can;b.textContent=can?'دریافت':'دریافت شد · فردا دوباره';
  b.onclick=()=>{const L2=S.login;if(L2.last===new Date().toDateString())return;const r=R[L2.n%7];let msg=txt+' دریافت شد.';
    if(r[0]==='b')S.player.bars=(Number(S.player.bars)||0)+r[1];else{const i=slotFree();if(i>=0)slotSet(i,{type:r[1],start:null});else{S.player.bars=(Number(S.player.bars)||0)+10;msg='اسلات پر بود؛ به‌جای صندوق ۱۰ شمش گرفتی.'}}
    L2.last=new Date().toDateString();L2.n++;S.dailyClaimed=true;save();
    try{if(typeof fetch==='function')fetch('/api/daily/claim',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}'}).catch(()=>{});}catch(_e){}
    sfx('coin');toast(msg);renderTop();try{renderSlots()}catch(e){}renderDays();const d=document.getElementById('dayDot');if(d)d.style.display='none'};
  const d=document.getElementById('dayDot');if(d)d.style.display=can?'':'none';
}

const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CHATS=[
 [{n:'General_Tiger',f:'DE',t:'سلام به همه. آماده‌ی نبرد هستیم!',tm:'14:32',p:2,b:'b_marshal',av:'a_marshal',fr:'f_marshal'},
  {n:'Shadow',f:'IT',t:'امروز عملیات داریم؟',tm:'14:28',p:1,b:'b_radio',av:'a_tanker',fr:'f_silver'},
  {n:'AliReza',f:'UK',stk:'e_salute',tm:'14:22',av:'a_pilot',fr:'f_bronze'},
  {n:'AliReza',f:'UK',t:'کسی برای اقیانوس آرام هم‌تیمی می‌خواد؟',tm:'14:20',av:'a_pilot',fr:'f_bronze'},
  {n:'Soroush',f:'FR',t:'به زودی شروع می‌کنیم',tm:'14:15',p:1,b:'b_letter',av:'a_officer',fr:'f_gold'}],
 [{n:'فرمانده ائتلاف',f:'SU',t:'جنگ ائتلاف شنبه ساعت ۲۰ شروع می‌شه.',tm:'13:50',p:2,b:'b_marshal',av:'a_marshal',fr:'f_marshal'},
  {n:'Kian',f:'US',t:'یه کارت رومل اضافه دارم، کسی لازم داره؟',tm:'13:41',b:'b_telegraph',av:'a_sniper',fr:'f_camo'}],
 [{n:'Nima',f:'PL',stk:'e_boom',tm:'12:06',p:1,av:'a_soldier',fr:'f_wire'},
  {n:'Nima',f:'PL',t:'ورشو رو نگه می‌داریم.',tm:'12:04',p:1,b:'b_radio',av:'a_soldier',fr:'f_wire'},
  {n:'ستاد',f:'PL',t:'آلمان به لهستان اعلام جنگ کرد.',tm:'12:00',sys:1}]
];
let chatTab=0;
function renderChat(){
  if(!$('#chat'))return;
  $('#chat').innerHTML=CHATS[chatTab].map(m=>{
    if(m.sys) return `<div class="msg" style="grid-template-columns:1fr"><p class="bub bb-telegraph" style="text-align:center">${esc(m.t)}</p></div>`;
    const body=m.stk?`<span title="${STK[m.stk].name}">${stkSVG(m.stk,'stk')}</span>`:`<p class="bub ${m.b&&m.b!=='b_none'?'bb-'+m.b.slice(2):''}">${esc(m.t)}</p>`;
    return `<div class="msg"><div class="av fr-${(m.fr||'f_none').slice(2)}">${avatarArt(m.av||'a_soldier')}</div><div style="min-width:0"><b>${esc(m.n)}</b>${passBadge(m.p||0)} <span style="display:inline-block;width:16px;vertical-align:middle">${FLAG[m.f]}</span><time>${fa(m.tm)}</time><br>${body}</div></div>`;
  }).join('');
}
const myMsg=x=>{const d=new Date();return Object.assign({n:S.player.name,f:'PL',tm:`${pad2(d.getHours())}:${pad2(d.getMinutes())}`,p:S.bp.tier,b:S.cos.eq.bubble,av:S.cos.eq.avatar,fr:S.cos.eq.frame},x)};
if(document.querySelector('.tabs'))document.querySelector('.tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;chatTab=+b.dataset.t;document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t===b));renderChat()};
if($('#chatform'))$('#chatform').onsubmit=e=>{e.preventDefault();const v=$('#chatinput').value.trim();if(!v)return;CHATS[chatTab].unshift(myMsg({t:v}));$('#chatinput').value='';renderChat()};
function drawEmoPop(){
  const pop=$('#emoPop');if(!pop)return;
  pop.innerHTML=Object.keys(STK).map(id=>{const own=S.cos.owned[id];return `<button type="button" class="${own?'':'lk'}" data-e="${id}" title="${STK[id].name}${own?'':' · قفل'}">${stkSVG(id)}</button>`}).join('')+`<button type="button" class="shoplink" data-shop="1">ایموجی‌های بیشتر در فروشگاه</button>`;
}
if($('#emoBtn'))$('#emoBtn').onclick=()=>{const pop=$('#emoPop');if(!pop)return;pop.hidden=!pop.hidden;if(!pop.hidden)drawEmoPop()};
if($('#emoPop'))$('#emoPop').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.shop){$('#emoPop').hidden=true;return openShop('emoji')}
  const id=b.dataset.e;
  if(!S.cos.owned[id]){$('#emoPop').hidden=true;toast(`«${STK[id].name}» را از فروشگاه بگیر.`);return openShop('emoji')}
  CHATS[chatTab].unshift(myMsg({stk:id}));$('#emoPop').hidden=true;renderChat();sfx('tick');
};


document.addEventListener('click',e=>{const s=e.target.closest('[data-soon]');if(s){e.stopPropagation();toast(`«${s.dataset.soon}» در فاز بعد وصل می‌شود.`)}},true);

document.addEventListener('click',function(e){
  var rb=e.target.closest&&e.target.closest('[data-res-shop]');
  if(rb&&typeof openShop==='function'){try{sfx('click')}catch(_){}openShop('bars');return}
  });

$('#soundbtn').onclick=()=>{soundOn=!soundOn;gameAct('sound',soundOn);try{localStorage.setItem('commandHub.sound',soundOn?'1':'0')}catch(e){}drawSound();toast(soundOn?'صدا روشن شد':'صدا خاموش شد')};


 
if(!S.bp){S.bp={level:12,xp:320,premium:false,claimed:{}};for(let i=1;i<=10;i++)S.bp.claimed['f'+i]=1;save()}
const BP_MAX=30, BP_XP=1000;
const TIER=l=>l<=10?'bronze':l<=20?'silver':'gold';
const TIERN={bronze:'برنزی',silver:'نقره‌ای',gold:'طلایی'};
const BP_FREE={
 1:['xp',350],2:['pack','bronze'],3:['rename',1],4:['bars',10],5:['ci','f_gen_steel'],
 6:['bars',15],7:['xp',500],8:['card','graziani'],9:['ci','s_px_desert'],10:['pack','silver'],
 11:['bars',15],12:['bars',20],13:['xp',650],14:['ci','f_gen_winter'],15:['card','bradley'],
 16:['rename',1],17:['pack','silver'],18:['ci','s_px_winter'],19:['xp',850],20:['title','فرمانده تاکتیکی'],
 21:['bars',20],22:['pack','silver'],23:['bars',30],24:['ci','f_gen_crimson'],25:['pack','gold'],
 26:['xp',1200],27:['bars',35],28:['ci','s_px_iron'],29:['pack','gold'],30:['ci','f_gen_storm']
};
const BP_PREM={
 1:['pack','gold'],2:['rename',1],3:['xp',600],4:['ci','f_gen_steel'],5:['card','montgomery'],
 6:['ci','s_px_desert'],7:['bars',40],8:['pack','gold'],9:['card','rommel'],10:['ci','f_gen_winter'],
 11:['xp',900],12:['rename',1],13:['ci','s_px_winter'],14:['bars',30],15:['title','روباه صحرا'],
 16:['ci','f_gen_crimson'],17:['ci','n_navy'],18:['xp',1300],19:['card','kesselring'],20:['ci','s_px_iron'],
 21:['pack','gold'],22:['bars',65],23:['ci','f_gen_storm'],24:['xp',1800],25:['pack','legendary'],
 26:['ci','s_px_gold'],27:['card','guderian'],28:['rename',2],29:['ci','f_gen_gold'],30:['card','sturm']
};
const CAT={collect:'special',bars:'res',pack:'res',boost:'boost',xp:'boost',rename:'special',card:'special',skin:'special',title:'special',medal:'special',vcard:'special',ci:'special',frame:'special',s3:'special',s4:'special'};

const IC={
 bars:'<img class="rimg bp-bar-px" style="width:54px;height:54px;object-fit:contain;image-rendering:pixelated" alt="شمش طلا" src="/assets/img/ui_v360/icon_goldbar_v360_anim.webp?v=360">',
 boost:t=>'<img class="rimg" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MCA4MCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ4cF9nIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZjJhNiIvPjxzdG9wIG9mZnNldD0iNTUlIiBzdG9wLWNvbG9yPSIjNDhjNGZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMTQ0ZThjIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBvbHlnb24gcG9pbnRzPSI0NSw2IDc2LDIyIDc2LDU4IDQ1LDc0IDE0LDU4IDE0LDIyIiBmaWxsPSIjMTAyODQwIiBzdHJva2U9IiM3NmQ4ZmYiIHN0cm9rZS13aWR0aD0iMyIvPjx0ZXh0IHg9IjQ1IiB5PSI0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI5MDAiIGZvbnQtc2l6ZT0iMzAiIGZpbGw9InVybCgjeHBfZykiPsOXMjwvdGV4dD48L3N2Zz4=">',
 title:t=>`<div style="padding:8px 14px;border-radius:4px;background:linear-gradient(180deg,#5c6e86,#34404f);border:2px solid #c8d2dc;color:#fff;font-family:var(--f-display);font-size:16px;box-shadow:0 3px 8px rgba(0,0,0,.4);clip-path:polygon(8% 0,92% 0,100% 50%,92% 100%,8% 100%,0 50%)">عنوان</div>`,
 skin:c=>`<svg viewBox="0 0 90 86"><path d="M27 6h36l16 10 6 60H70l-2-40v48H22V36l-2 40H5l6-60z" fill="${c}" stroke="#2a2014" stroke-width="2"/><path d="M36 6l9 16 9-16" fill="#e9e2cf" stroke="#2a2014" stroke-width="1.5"/><path d="M45 22v62" stroke="#2a2014" stroke-width="1.5"/><g fill="#c9a54a"><circle cx="45" cy="34" r="2.2"/><circle cx="45" cy="48" r="2.2"/><circle cx="45" cy="62" r="2.2"/></g><path d="M24 42h14v10H24zM52 42h14v10H52z" fill="none" stroke="#2a2014" stroke-width="1.3"/><rect x="18" y="12" width="14" height="4" fill="#c9a54a"/><rect x="58" y="12" width="14" height="4" fill="#c9a54a"/></svg>`,
 medal:'<svg viewBox="0 0 90 90"><path d="M30 2h30l-6 22H36z" fill="#8f1f2a"/><path d="M38 2h14l-3 22h-8z" fill="#e8d9b4"/><g transform="translate(45 56)"><path d="M0-30 9-9 30 0 9 9 0 30-9 9-30 0-9-9z" fill="#f1e8d6" stroke="#8a6a26" stroke-width="2"/><path d="M0-30 6-6 30 0 6 6 0 30-6 6-30 0-6-6z" fill="#d8dee4" opacity=".7"/><circle r="11" fill="#d2a23c" stroke="#6b4a12" stroke-width="2"/><path d="M0-6 1.8-1.8 6 0 1.8 1.8 0 6-1.8 1.8-6 0-1.8-1.8z" fill="#fff6c8"/></g></svg>',
 frame:'<svg viewBox="0 0 90 86"><rect x="8" y="6" width="74" height="74" rx="6" fill="none" stroke="#d2a23c" stroke-width="7"/><rect x="16" y="14" width="58" height="58" rx="3" fill="#2a3138"/><circle cx="45" cy="36" r="11" fill="#6a7178"/><path d="M24 70c3-12 11-17 21-17s18 5 21 17z" fill="#6a7178"/><g fill="#fff3c4"><circle cx="8" cy="6" r="4"/><circle cx="82" cy="6" r="4"/><circle cx="8" cy="80" r="4"/><circle cx="82" cy="80" r="4"/></g></svg>'
};
const SKINF={'استتار صحرایی':'sepia(.8) saturate(1.4) hue-rotate(-10deg) brightness(1.1)','استتار زمستانی':'grayscale(1) brightness(1.7) contrast(.9)','اونیفرم نخبه':'none','استتار شهری':'grayscale(1) brightness(1.05)'};
function bpItem(l,track){const r=(track==='f'?BP_FREE:BP_PREM)[l]||['bars',15];return {l,track,key:track+l,kind:r[0],a:r[1],b:r[2],c:r[3],cat:CAT[r[0]]||'special'}}
function bpIcon(it){if(it.kind==='ci'){const x=SHOP.find(i=>i.id===it.a);return `<div class='ciw'>${itemPreview(x)}</div>`}
  switch(it.kind){
    case 'xp':return "<svg class=\"rimg bp-xp-ic\" style=\"width:52px;height:52px;image-rendering:pixelated\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 28 28\" shape-rendering=\"crispEdges\"><rect x=\"3\" y=\"2\" width=\"22\" height=\"20\" fill=\"#0d1216\"/><rect x=\"5\" y=\"21\" width=\"18\" height=\"3\" fill=\"#0d1216\"/><rect x=\"8\" y=\"24\" width=\"12\" height=\"2\" fill=\"#0d1216\"/><rect x=\"11\" y=\"26\" width=\"6\" height=\"1\" fill=\"#0d1216\"/><rect x=\"4\" y=\"3\" width=\"20\" height=\"18\" fill=\"#c99124\"/><rect x=\"4\" y=\"3\" width=\"20\" height=\"2\" fill=\"#ffe98f\"/><rect x=\"6\" y=\"21\" width=\"16\" height=\"2\" fill=\"#9c6b14\"/><rect x=\"9\" y=\"23\" width=\"10\" height=\"2\" fill=\"#c99124\"/><rect x=\"12\" y=\"25\" width=\"4\" height=\"1\" fill=\"#ffe98f\"/><rect x=\"6\" y=\"5\" width=\"16\" height=\"15\" fill=\"#18322b\"/><rect x=\"8\" y=\"20\" width=\"12\" height=\"2\" fill=\"#122620\"/><rect x=\"10\" y=\"22\" width=\"8\" height=\"1\" fill=\"#122620\"/><rect x=\"6\" y=\"5\" width=\"16\" height=\"2\" fill=\"#264f43\"/><rect x=\"13\" y=\"6\" width=\"2\" height=\"2\" fill=\"#fff7c8\"/><rect x=\"11\" y=\"7\" width=\"2\" height=\"2\" fill=\"#ffe270\"/><rect x=\"15\" y=\"7\" width=\"2\" height=\"2\" fill=\"#ffe270\"/><rect x=\"9\" y=\"8\" width=\"2\" height=\"2\" fill=\"#e0a82e\"/><rect x=\"17\" y=\"8\" width=\"2\" height=\"2\" fill=\"#e0a82e\"/><rect x=\"8\" y=\"13\" width=\"2\" height=\"2\" fill=\"#09110f\"/><rect x=\"12\" y=\"13\" width=\"2\" height=\"2\" fill=\"#09110f\"/><rect x=\"10\" y=\"15\" width=\"2\" height=\"2\" fill=\"#09110f\"/><rect x=\"8\" y=\"17\" width=\"2\" height=\"2\" fill=\"#09110f\"/><rect x=\"12\" y=\"17\" width=\"2\" height=\"2\" fill=\"#09110f\"/><rect x=\"7\" y=\"12\" width=\"2\" height=\"2\" fill=\"#fff7c4\"/><rect x=\"11\" y=\"12\" width=\"2\" height=\"2\" fill=\"#fff7c4\"/><rect x=\"8\" y=\"14\" width=\"4\" height=\"1\" fill=\"#ffd954\"/><rect x=\"9\" y=\"14\" width=\"2\" height=\"3\" fill=\"#ffe678\"/><rect x=\"8\" y=\"16\" width=\"4\" height=\"1\" fill=\"#f0b630\"/><rect x=\"7\" y=\"17\" width=\"2\" height=\"2\" fill=\"#ffd954\"/><rect x=\"11\" y=\"17\" width=\"2\" height=\"2\" fill=\"#ffd954\"/><rect x=\"16\" y=\"13\" width=\"2\" height=\"7\" fill=\"#09110f\"/><rect x=\"18\" y=\"13\" width=\"4\" height=\"4\" fill=\"#09110f\"/><rect x=\"15\" y=\"12\" width=\"2\" height=\"7\" fill=\"#fff7c4\"/><rect x=\"17\" y=\"12\" width=\"3\" height=\"2\" fill=\"#fff7c4\"/><rect x=\"19\" y=\"13\" width=\"2\" height=\"3\" fill=\"#ffd954\"/><rect x=\"17\" y=\"15\" width=\"3\" height=\"2\" fill=\"#f0b630\"/><rect x=\"15\" y=\"16\" width=\"2\" height=\"3\" fill=\"#f0b630\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#68f7c4\"/><rect x=\"22\" y=\"4\" width=\"1\" height=\"1\" fill=\"#68f7c4\"/><rect x=\"5\" y=\"19\" width=\"1\" height=\"1\" fill=\"#68f7c4\"/><rect x=\"22\" y=\"19\" width=\"1\" height=\"1\" fill=\"#68f7c4\"/></svg>";
    case 'rename':return `<svg class='rimg' viewBox='0 0 86 64' aria-hidden='true'><rect x='4' y='6' width='78' height='52' rx='7' fill='#1e2733' stroke='#e6bf62' stroke-width='3'/><rect x='11' y='15' width='20' height='24' rx='3' fill='#334458' stroke='#9eb8d4' stroke-width='1.5'/><circle cx='21' cy='24' r='5' fill='#e8d5a8'/><path d='M13 37c1.5-5 4.5-7 8-7s6.5 2 8 7' fill='#e8d5a8'/><rect x='37' y='17' width='36' height='5' rx='2' fill='#f2d27a'/><rect x='37' y='27' width='26' height='4' rx='2' fill='#9bb4cc'/><rect x='37' y='36' width='32' height='4' rx='2' fill='#6d88a3'/><text x='43' y='53' text-anchor='middle' font-size='9' font-weight='800' fill='#ffe28a'>ID CARD</text></svg>`;
    case 'bars':return '<img class="rimg bp-bar-px" style="width:54px;height:54px;object-fit:contain;image-rendering:pixelated" alt="شمش طلا" src="/assets/img/ui_v360/icon_goldbar_v360_anim.webp?v=360">';
    case 'medal':return '<img class="rimg" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4OCA5MiI+PHBhdGggZD0iTTI0IDZoNDBsLTggMjRIMzJ6IiBmaWxsPSIjYjgyNDJlIiBzdHJva2U9IiMyNDA2MDgiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0zNCA2aDIwdjI0SDM0eiIgZmlsbD0iI2ZmZDk2NiIvPjxjaXJjbGUgY3g9IjQ0IiBjeT0iNTYiIHI9IjI2IiBmaWxsPSIjZmZkMjVlIiBzdHJva2U9IiM1YTM4MDgiIHN0cm9rZS13aWR0aD0iMyIvPjxjaXJjbGUgY3g9IjQ0IiBjeT0iNTYiIHI9IjIwIiBmaWxsPSIjMmMxZDA5IiBzdHJva2U9IiNmZmU4OWUiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHBvbHlnb24gcG9pbnRzPSI0NCwzOSA0OC4yLDQ5LjUgNTkuNSw1MC41IDUxLDU3LjggNTMuNSw2OC44IDQ0LDYzIDM0LjUsNjguOCAzNyw1Ny44IDI4LjUsNTAuNSAzOS44LDQ5LjUiIGZpbGw9IiNmZmUwNzAiLz48L3N2Zz4=">';
    case 'pack':return `<div class="pack ${it.a}" style="width:66px;height:76px"></div>`;
    case 'card':{if(typeof cardHTML==='function'&&G[it.a])return '<div class="bp-v6wrap" data-bpcard="'+it.a+'">'+cardHTML(G[it.a])+'</div>';const d=document.createElement('div');d.innerHTML=cardHTML(G[it.a]);d.firstElementChild&&d.firstElementChild.style.setProperty('--cs','5.6px');return d.innerHTML}
    case 'boost':return '<img class="rimg" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MCA4MCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ4cF9nIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZjJhNiIvPjxzdG9wIG9mZnNldD0iNTUlIiBzdG9wLWNvbG9yPSIjNDhjNGZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMTQ0ZThjIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBvbHlnb24gcG9pbnRzPSI0NSw2IDc2LDIyIDc2LDU4IDQ1LDc0IDE0LDU4IDE0LDIyIiBmaWxsPSIjMTAyODQwIiBzdHJva2U9IiM3NmQ4ZmYiIHN0cm9rZS13aWR0aD0iMyIvPjx0ZXh0IHg9IjQ1IiB5PSI0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI5MDAiIGZvbnQtc2l6ZT0iMzAiIGZpbGw9InVybCgjeHBfZykiPsOXMjwvdGV4dD48L3N2Zz4=">';
    case 'title':return IC.title();
    case 'skin':return '<img class="rimg" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDAgNzYiPjxyZWN0IHg9IjIwIiB5PSI0MiIgd2lkdGg9Ijk2IiBoZWlnaHQ9IjIwIiByeD0iMTAiIGZpbGw9IiMyYzQzNTQiIHN0cm9rZT0iI2JhZWFmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTI2IDQyIEwzNiAyOCBIMTAwIEwxMTAgNDIgWiIgZmlsbD0iIzgyYjBjOSIgc3Ryb2tlPSIjMTgyYjNiIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNNDQgMjggTDUyIDE0IEg4NiBMOTIgMjggWiIgZmlsbD0iI2M3ZThmNyIgc3Ryb2tlPSIjMTgyYjNiIiBzdHJva2Utd2lkdGg9IjIiLz48cmVjdCB4PSI4OCIgeT0iMTgiIHdpZHRoPSI0NiIgaGVpZ2h0PSI1LjUiIHJ4PSIyIiBmaWxsPSIjZDlmNGZmIiBzdHJva2U9IiMxODJiM2IiIHN0cm9rZS13aWR0aD0iMS40Ii8+PGcgZmlsbD0iIzYxODc5ZSI+PGNpcmNsZSBjeD0iMzQiIGN5PSI1MiIgcj0iNSIvPjxjaXJjbGUgY3g9IjUyIiBjeT0iNTIiIHI9IjUiLz48Y2lyY2xlIGN4PSI3MCIgY3k9IjUyIiByPSI1Ii8+PGNpcmNsZSBjeD0iODgiIGN5PSI1MiIgcj0iNSIvPjxjaXJjbGUgY3g9IjEwNCIgY3k9IjUyIiByPSI1Ii8+PC9nPjwvc3ZnPg==">';
    default:return IC[it.kind]||'';
  }
}
function bpText(it){
  switch(it.kind){
    case 'ci':{const x=SHOP.find(i=>i.id===it.a);return [itemName(x),{avatar:'آواتار',frame:'قاب آواتار',bubble:'قاب پیام چت',nameframe:'قاب نام',emoji:'ایموجی',skin:'اسکین پیکسلی ۲بعدی',vban:'بنر پیروزی'}[x.cat]||'آیتم']}
    case 'xp':return [`+${num(it.a)} اکسپی`,'تجربه فرمانده'];
    case 'rename':return [`${fa(it.a)} کارت شناسایی`,'تغییر نام پروفایل'];
    case 'bars':return [`${num(it.a)} شمش`,'منابع'];
    case 'pack':return [PACKS[it.a].name,`${fa(PACKS[it.a].hours)} ساعت باز شدن`];
    case 'card':return [G[it.a].name,`کارت ${RAR[G[it.a].rarity]}`];
    case 'boost':return [it.a,it.b];
    case 'title':return [`«${it.a}»`,'عنوان کنار اسم'];
    case 'skin':return [it.a,`اسکین ${it.b}`];
    case 'medal':case 'vcard':return [it.a,it.b];
    case 'collect':return [it.a,it.b];
    case 'frame':return [it.a,'شخصی‌سازی'];
  }
}
function bpState(it){
  if(S.bp.claimed[it.key])return 'claimed';
  if(it.track==='p'&&!S.bp.premium)return 'locked';
  return S.bp.level>=it.l?'can':'locked';
}
function bpClaim(it){
  switch(it.kind){
    case 'ci':{const x=SHOP.find(i=>i.id===it.a);S.cos.owned[x.id]=1;const sl={frame:'frame',bubble:'bubble',nameframe:'nameframe',skin:'skin',vban:'vban',avatar:'avatar'}[x.cat];if(sl)S.cos.eq[sl]=x.id;renderTop();break}case 'xp':{S.player.xp=(S.player.xp||0)+it.a;while(S.player.xp>=(S.player.xpMax||1500)){S.player.xp-=(S.player.xpMax||1500);S.player.level=(S.player.level||0)+1;S.player.xpMax=Math.round((S.player.xpMax||1500)*1.28)}break}
    case 'rename':{S.player.renameCards=(S.player.renameCards||0)+(it.a||1);break}
    case 'bars':S.player.bars=(Number(S.player.bars)||0)+it.a;break;
    case 'pack':{const i=slotFree();if(i<0){toast('اسلات‌ها پر است. اول یک پک باز کن.',true);return false}slotSet(i,{type:it.a,start:null});break}
    case 'card':{const c=S.coll[it.a];if(c){hgDup(it.a)}else S.coll[it.a]={lv:0,sh:0};break}
  }
  S.bp.claimed[it.key]=1;save();try{if(typeof fetch==='function')fetch('/api/bp/claim',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({track:it.track==='p'?'prem':'free',level:it.l,isPremium:!!S.bp.premium})}).catch(()=>{});}catch(_e){}sfx('coin');toast(`${bpText(it)[0]} دریافت شد.`);return true;
}
function bpAddXp(x){try{if(x>0&&typeof fetch==='function')fetch('/api/bp/progress',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({xp:x,source:'lobby'})}).catch(()=>{});}catch(_e){}
  let up=0;S.bp.xp+=x;
  while(S.bp.xp>=BP_XP&&S.bp.level<BP_MAX){S.bp.xp-=BP_XP;S.bp.level++;up++}
  if(S.bp.level>=BP_MAX)S.bp.xp=Math.min(S.bp.xp,BP_XP);
  save();renderBpPanel();return up;
}
function renderBpPanel(){
  const b=S.bp;
  const can=[...Array(BP_MAX)].reduce((n,_,k)=>n+['f','p'].filter(t=>bpState(bpItem(k+1,t))==='can').length,0);
  const ddayLogo='<img class="bp-dday-logo" src="/assets/img/ui_icons/ic_bpass_normandy_anim.webp?v=374" alt="عملیات نرماندی" style="image-rendering:pixelated;object-fit:contain">';
  $('#bpPanel').innerHTML=`<div class="pass v223-bppass"><div class="bp-logo-wrap" title="بتل پس ماهانه عملیات نرماندی">${ddayLogo}<span class="bp-lv-pill">${fa(b.level)}</span></div><div><div class="ptitle">بتل پس ماهانه ${can?`<span class="dot" style="position:static">${fa(can)}</span>`:`<small>عملیات نرماندی (D-Day)</small>`}</div>
   <div class="bar" style="margin:7px 0 4px"><i style="width:${b.xp/BP_XP*100}%"></i></div><small>${b.level>=BP_MAX?'بالاترین سطح ماه تکمیل شد ✓':`${num(b.xp)} از ${num(BP_XP)} امتیاز تا سطح ${fa(b.level+1)}`}</small></div></div>`;
}
$('#bpPanel').onclick=()=>openBattlePass();

function openBattlePass(start=0,startCat='avatar'){
  let tab=start,filter='all',shopCat=startCat;
  const shield=(t)=>`<img alt='' style='width:30px;height:30px;object-fit:contain' src='${t==='p'?PFIMG.b2:PFIMG.b1}'>`;
  const lockSvg='<svg class="lock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="2" fill="#2a1a08"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#2a1a08" stroke-width="2.5" fill="none"/><circle cx="12" cy="16" r="2" fill="#d2a23c"/></svg>';
  const m=overlay(`<div class="bpw bp-v57">
    <div class="bp57-top">
      <div class="bp57-brand"><span class="bp57-em v181-em-dday" style="padding:3px;display:grid;place-items:center"><svg style="width:32px;height:32px;image-rendering:pixelated;display:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges"><rect x="4" y="2" width="24" height="19" fill="#0b1016"/><rect x="6" y="21" width="20" height="4" fill="#0b1016"/><rect x="9" y="25" width="14" height="3" fill="#0b1016"/><rect x="12" y="28" width="8" height="2" fill="#0b1016"/><rect x="14" y="30" width="4" height="1" fill="#0b1016"/><rect x="11" y="1" width="10" height="2" fill="#0b1016"/><rect x="12" y="2" width="8" height="1" fill="#ffe98f"/><rect x="5" y="3" width="22" height="17" fill="#cf9626"/><rect x="5" y="3" width="22" height="2" fill="#ffef9e"/><rect x="7" y="20" width="18" height="4" fill="#b8811a"/><rect x="10" y="24" width="12" height="3" fill="#cf9626"/><rect x="13" y="27" width="6" height="2" fill="#ffe270"/><rect x="15" y="29" width="2" height="1" fill="#fff7c8"/><rect x="7" y="5" width="18" height="15" fill="#172c42"/><rect x="9" y="20" width="14" height="3" fill="#122234"/><rect x="11" y="23" width="10" height="3" fill="#0e1b29"/><rect x="14" y="26" width="4" height="2" fill="#0e1b29"/><rect x="7" y="5" width="18" height="3" fill="#26486b"/><rect x="7" y="5" width="18" height="1" fill="#4f82b0"/><rect x="9" y="19" width="14" height="4" fill="#efeae0"/><rect x="11" y="19" width="2" height="4" fill="#12171e"/><rect x="15" y="19" width="2" height="4" fill="#12171e"/><rect x="19" y="19" width="2" height="4" fill="#12171e"/><rect x="11" y="23" width="10" height="2" fill="#d8d2c4"/><rect x="13" y="23" width="2" height="2" fill="#12171e"/><rect x="17" y="23" width="2" height="2" fill="#12171e"/><rect x="15" y="7" width="2" height="2" fill="#fff8c8"/><rect x="14" y="9" width="4" height="2" fill="#ffe678"/><rect x="10" y="10" width="12" height="2" fill="#ffd447"/><rect x="11" y="12" width="10" height="2" fill="#f2b82e"/><rect x="12" y="14" width="8" height="1" fill="#ffd447"/><rect x="11" y="15" width="4" height="2" fill="#ffe678"/><rect x="17" y="15" width="4" height="2" fill="#ffe678"/><rect x="10" y="17" width="3" height="1" fill="#d4961e"/><rect x="19" y="17" width="3" height="1" fill="#d4961e"/><rect x="6" y="4" width="1" height="1" fill="#ffffff"/><rect x="25" y="4" width="1" height="1" fill="#ffffff"/><rect x="6" y="19" width="1" height="1" fill="#ffe680"/><rect x="25" y="19" width="1" height="1" fill="#ffe680"/></svg></span><div><h3>بتل‌پس ماهانه · عملیات نرماندی (D-Day)</h3><small>۳۰ سطح پاداش (۱ تا ۳۰) · ریست ماهانه · کلید، جعبه، کارت نرماندی و اسکین · پایان ماه: ${dhm(Math.max(0,(S.bp.end||0)-now()))}</small></div></div>
      <div class="bp-tabs">${[[0,"مسیر جوایز"],[1,"مأموریت‌های هفته"],[5,"ارتقای سطح"],[2,"قوانین"]].map(([k,t])=>`<button class="bp-tab ${k===start?"on":""}" data-t="${k}">${t}</button>`).join("")}</div>
      <button class="bp-x" data-close aria-label="بستن"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button>
    </div>
    <div class="bp-body"><div class="parch bp-main" id="bpMain"></div></div>
    <div class="bp57-foot" id="bpF">
      <div class="bp-filters">${[['all','همه جوایز'],['special','ویژه و انحصاری'],['res','منابع و صندوق'],['boost','تقویت‌کننده']].map(([k,t])=>`<button class="bp-filter ${k==='all'?'on':''}" data-f="${k}">${t}</button>`).join('')}</div>
      <button type="button" class="bp-all bp57-allbtn">دریافت همه جوایز</button>
    </div></div>`,{onclose:()=>{renderTop();renderSlots();renderBpPanel()}});
  const main=m.el.querySelector('#bpMain');

  const bpGot=(list,skipped)=>{if(!list.length)return;const one=list.length===1;
 const cells=list.map((it,i)=>{const t=bpText(it);return '<div class="bg-it" style="--d:'+(i*60)+'ms"><div class="bg-ic">'+bpIcon(it)+'</div><b>'+t[0]+'</b><small>'+t[1]+'</small></div>'}).join('');
 overlay('<div class="bpgot'+(one?' one':'')+'"><div class="bg-rays"></div><div class="bg-h"><small>'+(one?'جایزه دریافت شد':fa(list.length)+' جایزه دریافت شد')+'</small><h3>'+(one?bpText(list[0])[0]:'همه‌ی جایزه‌ها به کلکسیونت اضافه شد')+'</h3></div><div class="bg-grid">'+cells+'</div>'+(skipped?'<p class="bg-skip">'+fa(skipped)+' جایزه به‌خاطر پر بودن اسلات‌های صندوق نگرفته شد. جا که باز شد دوباره بزن.</p>':'')+'<button type="button" class="bg-ok" data-close>عالی!</button></div>');
 try{sfx('fanfare')}catch(e){}try{if(window.__paintBpSkinCanvases)setTimeout(window.__paintBpSkinCanvases,35);}catch(_){}};
const bpCanList=()=>{const a=[];for(let l=1;l<=BP_MAX;l++)['f','p'].forEach(tr=>{const it=bpItem(l,tr);if(bpState(it)==='can')a.push(it)});return a};
const bpAll=()=>{const L=bpCanList();if(!L.length)return toast('فعلاً جایزه‌ی آماده‌ای نداری.',true);
 const got=[];let skip=0;const _t=toast;toast=function(){};
 try{L.forEach(it=>{if(bpClaim(it))got.push(it);else skip++})}finally{toast=_t}
 renderTop();draw();if(got.length)bpGot(got,skip);else toast('اسلات‌ها پر است. اول یک صندوق باز کن.',true)};
const bpSync=()=>{const c=bpCanList().length;const html='دریافت همه جوایز'+(c?' <i>'+fa(c)+'</i>':'');m.el.querySelectorAll('.bp-all').forEach(b=>{b.disabled=!c;b.innerHTML=html});};
const __bpHeroShowcaseHTML=()=>{
  const c1=(typeof cardHTML==='function'&&G&&G.eisenhower_normandy)?'<div class="by-minicard">'+cardHTML(G.eisenhower_normandy)+'</div>':'';
  const c2=(typeof cardHTML==='function'&&G&&G.rommel_normandy)?'<div class="by-minicard">'+cardHTML(G.rommel_normandy)+'</div>':'';
  return '<div class="by-showcase">'
    +'<div class="by-sc-cards">'+c1+c2+'</div>'
    +'<div class="by-sc-skins">'
      +'<div class="by-sc-lbl">★ جوایز انحصاری بتل پس ماهانه نرماندی (D-Day)</div>'
      +'<div class="by-sc-row">'
        +'<div class="by-skchip"><canvas width="140" height="90" data-bpsk="sk_plane_dday"></canvas><span>جنگنده P-51</span></div>'
        +'<div class="by-skchip"><canvas width="140" height="90" data-bpsk="sk_tank_dday"></canvas><span>شرمن راینو</span></div>'
        +'<div class="by-skchip"><canvas width="140" height="90" data-bpsk="sk_ship_dday"></canvas><span>نبردناو نپتون</span></div>'
        +'<div class="by-skchip"><canvas width="140" height="90" data-bpsk="sk_inf_dday"></canvas><span>پیاده اوماها</span></div>'
      +'</div>'
    +'</div>'
  +'</div>';
};

const bpDone=t=>{
  const isM=(t===2);
  const o=overlay('<div class="bpgot one v220-act">'
    +'<div class="bg-rays"></div>'
    +'<div class="v220-sparks" aria-hidden="true"><i style="--x:12%;--d:2.6s;--dl:-.2s"></i><i style="--x:28%;--d:3.1s;--dl:-.9s"></i><i style="--x:45%;--d:2.4s;--dl:-.5s"></i><i style="--x:63%;--d:2.9s;--dl:-1.3s"></i><i style="--x:79%;--d:2.7s;--dl:-.7s"></i><i style="--x:91%;--d:3.3s;--dl:-1.1s"></i></div>'
    +'<div class="v220-act-crest">'+passBadge(t)+'</div>'
    +'<div class="bg-h"><small>★ تبریک فرمانده · بتل پس ماهانه فعال شد ★</small><h3>'+TIERS[t].name+' با موفقیت فعال شد!</h3></div>'
    +'<div class="v220-act-sub">'+(isM?'تمام ۳۰ سطح ردیف طلایی باز شد + ۱۰ سطح پرش فوری و آیتم‌های انحصاری فیلد مارشال اضافه گردید!':'تمام ۳۰ سطح ردیف طلایی، فرماندهان نرماندی و ۴ اسکین پیکسلی D-Day برای دریافت آماده شدند!')+'</div>'
    +__bpHeroShowcaseHTML()
    +'<div class="v220-act-pills"><span>✓ ردیف طلایی ۱ تا ۳۰ باز شد</span><span>✓ نشان طلایی کنار اسم</span>'+(isM?'<span>✓ +۱۰ سطح فوری اضافه شد</span>':'<span>✓ ۴ اسکین D-Day دموکراسی</span>')+'</div>'
    +'<button type="button" class="bg-ok v220-act-btn" data-close>★ ورود و دریافت جوایز طلایی</button>'
    +'</div>');
  setTimeout(()=>{if(window.__paintBpSkinCanvases)window.__paintBpSkinCanvases();},40);
  try{sfx('fanfare')}catch(e){}
  return o;
};

const bpPay=()=>{const cur=S.bp.tier||0;if(cur>=2)return;let sel=cur===1?2:1;
 const pr=t=>t===2&&cur===1?TIERS[2].price-TIERS[1].price:TIERS[t].price;
 const o=overlay('<div class="bpay v220-bpay"></div>');const box=o.el.querySelector('.bpay');
 const rd=()=>{const p=pr(sel),g=Number(S.player.bars)||0,ok=g>=p;
  box.innerHTML='<button class="bp-x" data-close aria-label="بستن"><svg viewBox="0 0 14 14"><path d="M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z"/></svg></button>'
  +'<div class="by-hero"><div class="by-h"><small>★ عملیات نرماندی · D-DAY MONTHLY PASS ★</small><h3>ارتقای بتل پس ماهانه</h3></div>'+__bpHeroShowcaseHTML()+'</div>'
  +'<div class="by-tiers v220-tiers">'+[1,2].filter(t=>t>cur).map(t=>
    '<button type="button" class="by-t v220-tier'+(t===2?' is-marshal':'')+(t===sel?' on':'')+'" data-sel="'+t+'">'
    +(t===2?'<span class="by-ribbon">★ پیشنهاد ویژه · +۱۰ سطح</span>':'')
    +'<div class="by-t-top"><span class="by-b">'+passBadge(t)+'</span><div class="by-t-ttl"><b>'+TIERS[t].name+'</b><span class="by-price"><i class="ic ic-bar"></i> '+fa(pr(t))+' شمش</span></div></div>'
    +'<ul class="by-perks">'+(t===1
      ?'<li>✓ باز شدن کامل ۳۰ سطح ردیف طلایی</li><li>✓ کارت آیزنهاور و رومل نرماندی (سطح ۲۵ و ۳۰)</li><li>✓ ۴ اسکین پیکسلی D-Day دموکراسی + نشان کنار اسم</li>'
      :'<li>✓ تمام مزایا و جوایز کامل پس ژنرال</li><li>✓ پرش فوری <b>+۱۰ سطح جلوتر</b> در بتل پس</li><li>✓ آیتم‌ها و نشان اختصاصی فیلد مارشال</li>')
    +'</ul></button>').join('')+'</div>'
  +'<div class="by-sum v220-sum"><div><span>موجودی شمش</span><b><i class="ic ic-bar"></i> '+num(g)+'</b></div><div><span>مبلغ پرداخت</span><b><i class="ic ic-bar"></i> '+fa(p)+'</b></div><div'+(ok?'':' class="bad"')+'><span>'+(ok?'باقی‌مانده':'کمبود شمش')+'</span><b><i class="ic ic-bar"></i> '+num(Math.abs(g-p))+'</b></div></div>'
  +'<div class="by-actions"><button type="button" class="by-pay v220-paybtn" data-pay="1"'+(ok?'':' disabled')+'>'+(ok?'★ خرید و فعال‌سازی '+TIERS[sel].name+' ('+fa(p)+' شمش)':'شمش کافی نداری ('+fa(Math.abs(g-p))+' شمش کم داری)')+'</button><button type="button" class="by-cancel" data-close>انصراف</button></div>';
  setTimeout(()=>{if(window.__paintBpSkinCanvases)window.__paintBpSkinCanvases();},30);
 };
 rd();
 box.addEventListener('click',e=>{const s=e.target.closest('[data-sel]');if(s){sel=+s.dataset.sel;rd();return}
  if(e.target.closest('[data-pay]')){const before=S.bp.tier||0;buyTier(sel);if((S.bp.tier||0)>before){o.close();draw();renderTop();bpDone(sel)}}})};
const draw=()=>{
    const b=S.bp,pct=((b.level-1)+b.xp/BP_XP)/(BP_MAX-1)*100;
    m.el.querySelector('#bpF').hidden=tab!==0;
    if(tab===5){drawBuy(main,()=>{draw();renderTop();if(typeof renderBpPanel==='function')renderBpPanel()});return}if(tab===3){drawShop(main,shopCat,c=>{shopCat=c},()=>{draw();renderTop()});return}
    if(tab===1){
      drawWeekly(main,()=>{draw();renderTop()});
      return;
    }
    if(tab===2){
      main.innerHTML=`<div class="bp-head"><h4>قوانین بتل پس</h4></div><ul class="bp-rules">
       <li>بتل پس ماهانه ۳۰ سطح (۱ تا ۳۰) دارد و ابتدای هر ماه میلادی تازه‌سازی می‌شود و هر سطح ${num(BP_XP)} امتیاز است.</li>
       <li>امتیاز از نبردها می‌آید: رتبه‌ی اول ۴۰۰، رتبه‌ی دوم و سوم ۲۵۰، بقیه ۱۵۰. ترک بازی امتیاز ندارد.</li>
       <li>مأموریت‌های روزانه و هفتگی هم امتیاز می‌دهند. مأموریت‌های هفتگی هر دوشنبه عوض می‌شوند.</li>
       <li>ردیف برنزی برای همه رایگان است. ردیف طلایی با پس ژنرال یا پس فیلد مارشال باز می‌شود، حتی برای سطح‌هایی که قبلاً رد کرده‌ای. پس فیلد مارشال ۱۰ سطح هم جلو می‌برد.</li><li>دارندگان پس، نشان آن را کنار اسمشان در چت، جدول نبرد و بنر پیروزی دارند.</li>
       <li>پک‌های جایزه به اسلات‌های پک می‌روند. اگر اسلات‌ها پر باشد، جایزه منتظر می‌ماند تا جا باز شود.</li>
       <li>تقویت‌کننده‌ها فقط روی تولید منابع و سرعت ساخت اثر دارند و قدرت مستقیم نبرد را زیاد نمی‌کنند.</li>
       <li>بعد از سطح ۳۰ هر ۵٬۰۰۰ امتیاز یک «صندوق طوفان» (پک طلایی و ۳۵ شمش) می‌گیری.</li><li>کارت «دو برابر امتیاز» تا ۲۴ ساعت امتیاز بتل‌پس را دو برابر می‌کند.</li><li>ژنرال کنراد اشتورم، قاب و قاب نام طوفان، آواتارها و پوسته‌های این فصل فقط از همین بتل‌پس به دست می‌آیند و در پک‌ها و فروشگاه نیستند.</li>
       <li>پاداش‌های دریافت‌نشده تا پایان فصل می‌مانند. پایان فصل: ${dhm((S.bp.end||0)-now())} دیگر.</li></ul>`;
      return;
    }
    let cols='';
    for(let l=1;l<=BP_MAX;l++){
      const t=TIER(l);
      const cell=tr=>{const it=bpItem(l,tr),st=bpState(it),[a,bb]=bpText(it);
        const dim=filter!=='all'&&it.cat!==filter?' dim':'';
        return `<div class="t-${t}"><div class="rw ${st}${dim}" data-k="${it.key}" ${st==='can'?'role="button" tabindex="0"':''}>${l%10===1&&tr==='f'?`<span class="tierhead">${TIERN[t]} · ${fa(l)} تا ${fa(l+9)}</span>`:''}${st==='locked'?lockSvg:''}<div class="ico">${bpIcon(it)}</div><b>${a}</b><small>${bb}</small></div></div>`};
      cols+=cell('f')+`<div class="node ${b.level>=l?'reach':''} ${b.level===l?'cur':''}"><span>${fa(l)}</span></div>`+cell('p');
    }
    main.innerHTML=`<div class="bp57-hero">
      <div class="bp57-progcard">
        <div class="bp57-lvhex"><b>${fa(b.level)}</b><span>سطح</span></div>
        <div class="bp57-progmeta">
          <div class="bp57-pmtop"><strong>ردیف ${TIERN[TIER(b.level)]}</strong><span>${b.level>=BP_MAX?'حداکثر سطح تکمیل شد ✓':`${num(b.xp)} / ${num(BP_XP)} امتیاز تا سطح ${fa(b.level+1)}`}</span></div>
          <div class="bp-bar"><i style="width:${pct.toFixed(1)}%"></i></div>
          <div class="bp-ticks">${[1,10,20,30].map(v=>`<span>سطح ${fa(v)}</span>`).join('')}</div>
        </div>
      </div>
      <div class="bp-passbar"><div class="bp-passbar-l">${passBadge(S.bp.tier||0)||passBadge(1)}<div><b>${S.bp.tier?TIERS[S.bp.tier].name+' فعال است':'ارتقا به پس طلایی'}</b><small>${S.bp.tier===2?'همهٔ پاداش‌ها و آیتم‌های مارشال باز است':S.bp.tier===1?'ارتقا به فیلد مارشال: +۱۰ سطح و آیتم‌های انحصاری':'بازکردن ۳۰ سطح طلایی ماهانه + رومل و آیزنهاور نرماندی (سطح ۲۵ و ۳۰)'}</small></div></div>${S.bp.tier<2?'<button type="button" class="gbtn bp57-buy" data-buy="1">'+(S.bp.tier===1?'ارتقای پس':'خرید پس طلایی')+'</button>':'<span class="bp57-owned">✓ فعال</span>'}</div>
     </div>
     <div class="v181-bp-ranges" id="bpRanges"><button type="button" data-jump="1" class="on">سطح ۱ تا ۲۵</button><button type="button" data-jump="26">سطح ۲۶ تا ۵۰</button><button type="button" data-jump="51">سطح ۵۱ تا ۷۵</button><button type="button" data-jump="76">سطح ۷۶ تا ۱۰۰</button></div><div class="bp57-tracks">
      <div class="bp57-rowlbls"><div class="bp-rowlbl is-free">${shield('f')}<span>رایگان</span></div><div class="bp57-midlbl">سطح</div><div class="bp-rowlbl is-gold">${shield('p')}<span>طلایی</span>${S.bp.tier?'':'<em>قفل</em>'}</div></div>
      <div class="bp-track" id="bpTrack"><div class="bp-grid">${cols}</div></div>
     </div>`;
    const tr=main.querySelector('#bpTrack');const cur=main.querySelector('.node.cur');
    if(cur){tr.style.scrollBehavior='auto';cur.scrollIntoView({inline:'center',block:'nearest'});tr.style.scrollBehavior=''}
    const rbar=main.querySelector('#bpRanges');if(rbar){rbar.onclick=ev=>{const jb=ev.target.closest('[data-jump]');if(!jb)return;rbar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===jb));const lv=+jb.dataset.jump;const targetEl=main.querySelector('.rw[data-k="f'+lv+'"]');if(targetEl&&targetEl.scrollIntoView)targetEl.scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'});};}bpSync();setTimeout(bpSync,60);setTimeout(bpSync,300);
  };
  main.addEventListener('click',e=>{const r=e.target.closest('.rw.can');if(r){const k=r.dataset.k;const it=bpItem(+k.slice(1),k[0]);if(bpClaim(it)){renderTop();draw();bpGot([it])}return;}const c=e.target.closest('[data-bpcard]');if(c&&typeof openDetail==='function')openDetail(c.dataset.bpcard);});
  main.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.rw.can')){e.preventDefault();e.target.click()}});
  m.el.addEventListener('click',e=>{
    if(e.target.closest('[data-buy]')){bpPay();return}if(e.target.closest('.bp-all')){bpAll();return}const t=e.target.closest('[data-t]');if(t){if(+t.dataset.t===3){m.close();openShop();return}tab=+t.dataset.t;m.el.querySelectorAll('.bp-tab').forEach(x=>x.classList.toggle('on',+x.dataset.t===tab));draw();return}
    const f=e.target.closest('.bp-filter[data-f]');if(f){filter=f.dataset.f;m.el.querySelectorAll('.bp-filter').forEach(x=>x.classList.toggle('on',x===f));if(tab!==0){tab=0;m.el.querySelectorAll('.bp-tab').forEach(x=>x.classList.toggle('on',+x.dataset.t===0))}draw()}
  });
  draw();
}


 
if(S.bp.tier==null) S.bp.tier=S.bp.premium?1:0;
if(!S.cos){S.cos={owned:{a_soldier:1,f_none:1,b_none:1,e_salute:1,e_tank:1,s_default:1},eq:{avatar:'a_soldier',frame:'f_none',bubble:'b_none',skin:'s_default'}};save()}
const TIERS={1:{name:'پس ژنرال',price:300},2:{name:'پس فیلد مارشال',price:800}};
function passBadge(t){
  if(!t) return '';
  if(t===1) return `<svg class="pbadge" viewBox="0 0 40 44" role="img" aria-label="پس ژنرال"><title>پس ژنرال</title><path d="M20 2 37 8v13c0 12-8 19-17 22C11 40 3 33 3 21V8z" fill="#3b4f66" stroke="#c9d6e3" stroke-width="2.5"/><path d="M20 10l3 7 7.5.6-5.8 4.8 1.9 7.3L20 25.8l-6.6 3.9 1.9-7.3-5.8-4.8L17 17z" fill="#ffd96e"/></svg>`;
  return `<svg class="pbadge" viewBox="0 0 40 44" role="img" aria-label="پس فیلد مارشال"><title>پس فیلد مارشال</title><path d="M20 2 37 8v13c0 12-8 19-17 22C11 40 3 33 3 21V8z" fill="#8e1c14" stroke="#ffd96e" stroke-width="2.5"/><g stroke-linecap="round"><path d="M11 31 29 13" stroke="#ffe9a6" stroke-width="4"/><path d="M29 31 11 13" stroke="#ffe9a6" stroke-width="4"/><path d="M11 31 29 13M29 31 11 13" stroke="#8e1c14" stroke-width="1.2" stroke-dasharray="2 3"/></g><path d="M20 15l1.7 3.6 3.9.4-2.9 2.6.8 3.8-3.5-2-3.5 2 .8-3.8-2.9-2.6 3.9-.4z" fill="#fff3c4" stroke="#8e1c14" stroke-width=".8"/></svg>`;
}
const AV={a_soldier:{n:'سرباز'},a_tanker:{n:'تانک‌دار'},a_pilot:{n:'خلبان'},a_sailor:{n:'ملوان'},a_sniper:{n:'تک‌تیرانداز'},a_officer:{n:'افسر ستاد'},a_marshal:{n:'فیلد مارشال'}};
(function(){var _u={a_soldier:"/assets/img/3e91b93a28dd6f.webp",a_tank2:"/assets/img/56396cb34654ce.webp",a_pilot2:"/assets/img/cd592d372e4695.webp",a_navy2:"/assets/img/63b97385e9a1de.webp",a_commando:"/assets/img/198358c371c5b0.webp",a_marshal:"/assets/img/7156e706d4922c.webp",a_dday:(window.__V308_M&&window.__V308_M.m6)||"/assets/img/3e91b93a28dd6f.webp",a_doomsday:"/assets/img/339a987a8a4b01.webp"};var _m={};Object.keys(_u).forEach(function(k){_m[k]='<div class="pf-av-clip"><img class="pf-av-img" src="'+_u[k]+'" alt=""></div>';});var _leg={a_inf:"a_soldier",a_tank:"a_tank2",a_tanker:"a_tank2",a_pilot:"a_pilot2",a_navy:"a_navy2",a_sailor:"a_navy2",a_sniper:"a_commando",a_para:"a_commando",a_officer:"a_marshal",a_gen:"a_marshal",a_hero:"a_dday",a_storm:"a_doomsday"};Object.keys(_leg).forEach(function(k){_m[k]=_m[_leg[k]];});window.__AV_SVGS=_m;})();
function avatarArt(id){return (window.__AV_SVGS&&window.__AV_SVGS[id])||window.__AV_SVGS.a_soldier;}
const STK={
 e_salute:{n:'احترام نظامی',name:'احترام نظامی',svg:'<circle cx="24" cy="24" r="21" fill="#3e4630"/><path d="M12 22c0-12 24-12 24 0l2 2H10z" fill="#6b7a45"/><ellipse cx="24" cy="29" rx="8" ry="9" fill="#d4a882"/><path d="M8 36 22 14l5 3-12 20z" fill="#d4a882" stroke="#8a6247" stroke-width="1"/><text x="24" y="46" text-anchor="middle" font-size="9" font-weight="800" fill="#ffd96e">۰۷</text>'},
 e_tank:{name:'پیش به سوی نبرد',svg:'<circle cx="24" cy="24" r="21" fill="#5d4a2e"/><g transform="translate(6 12) scale(.6)" fill="#a7b56c"><path d="M3 22h54l-5 7H8z"/><path d="M8 14h40l5 8H4z"/><path d="M19 6h17l4 8H16z"/><rect x="38" y="8.5" width="21" height="2.6"/></g><g fill="#2a2416"><circle cx="13" cy="32" r="2"/><circle cx="20" cy="32" r="2"/><circle cx="27" cy="32" r="2"/><circle cx="34" cy="32" r="2"/></g>'},
 e_plane:{name:'پشتیبانی هوایی',svg:'<circle cx="24" cy="24" r="21" fill="#3f5a74"/><g transform="translate(6 12) scale(.6)" fill="#e9e2cf"><path d="M4 15c8-2 30-3 48-1l6 1-6 1c-18 2-40 1-48-1z"/><path d="M24 15 18 3h5l14 12-14 12h-5z"/><path d="M8 15 5 9h3l5 6-5 6H5z"/></g><path d="M8 34q8-4 16 0t16 0" stroke="#bcd4e6" stroke-width="2" fill="none"/>'},
 e_boom:{name:'انفجار',svg:'<path d="M24 2l5 12 11-7-4 13 12 2-11 7 8 10-13-2-2 12-6-10-7 10-1-12-12 3 8-10-11-6 13-3-5-12 11 7z" fill="#e2553a"/><path d="M24 11l3 8 7-4-2 8 7 2-7 4 4 6-8-1-1 7-4-6-4 6v-7l-8 1 5-6-7-4 8-2-3-8 7 4z" fill="#ffd24a"/><circle cx="24" cy="25" r="5" fill="#fff6c8"/>'},
 e_bino:{name:'زیر نظرت دارم',svg:'<circle cx="24" cy="24" r="21" fill="#4a3b2c"/><g fill="#1f1d1a"><rect x="9" y="17" width="12" height="18" rx="4"/><rect x="27" y="17" width="12" height="18" rx="4"/><rect x="19" y="20" width="10" height="7" rx="2"/></g><g fill="#7fb0c8"><circle cx="15" cy="32" r="4.5"/><circle cx="33" cy="32" r="4.5"/></g><g fill="#fff" opacity=".7"><circle cx="13.5" cy="30.5" r="1.4"/><circle cx="31.5" cy="30.5" r="1.4"/></g>'},
 e_flag:{name:'تسلیم',svg:'<circle cx="24" cy="24" r="21" fill="#5a6470"/><rect x="13" y="8" width="2.5" height="34" fill="#6b4a2c"/><path d="M15.5 9c8-3 12 4 22 0v15c-10 4-14-3-22 0z" fill="#f4f1ea" stroke="#b8b2a2" stroke-width="1"/>'},
 e_medal:{name:'آفرین',svg:'<path d="M15 2h18l-4 15h-10z" fill="#8f1f2a"/><path d="M21 2h6l-1 15h-4z" fill="#e8d9b4"/><circle cx="24" cy="31" r="14" fill="#d2a23c" stroke="#6b4a12" stroke-width="2"/><path d="M24 22l2.6 5.4 5.9.8-4.3 4.1 1 5.9L24 35.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#fff3c4"/>'},
 e_helmet:{name:'آماده‌ام',svg:'<circle cx="24" cy="24" r="21" fill="#2f3a26"/><path d="M8 30c0-20 32-20 32 0l4 3H4z" fill="#6b7a45"/><path d="M4 31h40l1.5 4h-43z" fill="#3e4630"/><path d="M14 20q10-8 20 0" stroke="#8a9a5a" stroke-width="2" fill="none"/>'},
 e_trophy:{name:'قهرمان',svg:'<circle cx="24" cy="24" r="21" fill="#3a2a10"/><path d="M15 10h18v8c0 7-4 11-9 11s-9-4-9-11z" fill="#ffd24a"/><path d="M15 13H9c0 6 3 9 7 9M33 13h6c0 6-3 9-7 9" stroke="#ffd24a" stroke-width="2.5" fill="none"/><rect x="21" y="29" width="6" height="5" fill="#d2a23c"/><rect x="16" y="34" width="16" height="5" rx="1" fill="#8a6416"/>'},
 e_baton:{name:'فرمان مارشال',svg:'<circle cx="24" cy="24" r="21" fill="#8e1c14" stroke="#ffd96e" stroke-width="2"/><g stroke-linecap="round"><path d="M12 36 36 12" stroke="#ffe9a6" stroke-width="5"/><path d="M36 36 12 12" stroke="#ffe9a6" stroke-width="5"/></g><path d="M24 15l2.3 4.8 5.2.6-3.9 3.5 1.1 5.1L24 26.5l-4.7 2.5 1.1-5.1-3.9-3.5 5.2-.6z" fill="#fff3c4" stroke="#8e1c14" stroke-width="1"/>'}
};
const stkSVG=(id,cls='stkp')=>`<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${STK[id].svg}</svg>`;
const SKINS={
 s_default:{n:'استاندارد',p:['#6b7a45','#55603f','#6b7a45']},
 s_desert:{n:'استتار صحرایی',p:['#d2b47a','#a8854a','#e3cc98']},
 s_winter:{n:'استتار زمستانی',p:['#e9edf0','#9aa4ab','#f7f9fa']},
 s_forest:{n:'استتار جنگلی',p:['#4c5a2f','#2e3520','#7a6a3e']},
 s_urban:{n:'استتار شهری',p:['#8a9096','#4c5258','#c2c7cb']},
 s_marshal:{n:'فولاد مارشال',p:['#c9952e','#7a1a12','#ffe08a']}
};
const PX_SKINS={
 s_px_desert:{n:'پیکسلی صحرایی',bg:'#3a2d1b',hull:'#d8b36a',turret:'#c49a4c',camo:'#8f6a34',track:'#26211a',accent:'#ffe28a',gun:'#f0d48a'},
 s_px_winter:{n:'پیکسلی زمستانی',bg:'#1b2c3b',hull:'#e3eef5',turret:'#c4d7e3',camo:'#7c98ab',track:'#202b36',accent:'#9be8ff',gun:'#ffffff'},
 s_px_iron:{n:'پیکسلی لژیون آهنین',bg:'#1c1e22',hull:'#5a626b',turret:'#414850',camo:'#c9362b',track:'#141618',accent:'#ff6b57',gun:'#9aa4b0'},
 s_px_gold:{n:'پیکسلی طلایی سلطنتی',bg:'#261d0c',hull:'#f0c14b',turret:'#d49a24',camo:'#fff0a6',track:'#241b0e',accent:'#ffffff',gun:'#ffe47a'}
};
function pxSkinSVG(id){
 const P=PX_SKINS[id];if(!P)return '';
 return `<svg class="skin px-skin" viewBox="0 0 32 20" shape-rendering="crispEdges" aria-hidden="true">`+
  `<rect width="32" height="20" rx="2" fill="${P.bg}"/>`+
  `<rect x="4" y="13" width="22" height="4" fill="${P.track}"/>`+
  `<rect x="5" y="14" width="2" height="2" fill="#54585c"/><rect x="9" y="14" width="2" height="2" fill="#54585c"/>`+
  `<rect x="13" y="14" width="2" height="2" fill="#54585c"/><rect x="17" y="14" width="2" height="2" fill="#54585c"/>`+
  `<rect x="21" y="14" width="2" height="2" fill="#54585c"/>`+
  `<rect x="3" y="9" width="24" height="4" fill="${P.hull}"/>`+
  `<rect x="5" y="8" width="20" height="1" fill="${P.accent}"/>`+
  `<rect x="6" y="10" width="4" height="2" fill="${P.camo}"/><rect x="15" y="10" width="5" height="2" fill="${P.camo}"/>`+
  `<rect x="22" y="10" width="3" height="2" fill="${P.camo}"/>`+
  `<rect x="9" y="4" width="11" height="4" fill="${P.turret}"/>`+
  `<rect x="11" y="3" width="6" height="1" fill="${P.accent}"/>`+
  `<rect x="12" y="5" width="3" height="2" fill="${P.camo}"/>`+
  `<rect x="20" y="5" width="10" height="2" fill="${P.gun}"/>`+
  `<rect x="29" y="4" width="2" height="4" fill="${P.accent}"/>`+
  `<rect x="2" y="16" width="28" height="1" fill="rgba(0,0,0,.45)"/>`+
 `</svg>`;
}
function skinSVG(id){if(PX_SKINS[id])return pxSkinSVG(id);if(!SKINS[id])return '';if(SKINS[id].img)return `<img class='skship' alt='' src='${SKINS[id].img}'>`;const [a,b,c]=SKINS[id].p,k='sk'+(pid++);
 return `<svg class="skin" viewBox="0 0 120 64" aria-hidden="true"><defs><pattern id="${k}" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="${a}"/><circle cx="5" cy="4" r="4.5" fill="${b}"/><circle cx="17" cy="11" r="5" fill="${c}"/><circle cx="20" cy="2" r="2.5" fill="${b}"/></pattern></defs>
 <path d="M6 44h108l-9 14H15z" fill="#2a2620"/><g fill="#1a1814"><circle cx="24" cy="51" r="5"/><circle cx="40" cy="51" r="5"/><circle cx="56" cy="51" r="5"/><circle cx="72" cy="51" r="5"/><circle cx="88" cy="51" r="5"/></g>
 <path d="M14 30h86l10 14H4z" fill="url(#${k})" stroke="#1a1814" stroke-width="1.5"/><path d="M36 16h36l8 14H28z" fill="url(#${k})" stroke="#1a1814" stroke-width="1.5"/><rect x="76" y="20" width="42" height="5" rx="1.5" fill="${b}" stroke="#1a1814" stroke-width="1.2"/>${id==='s_marshal'?'<path d="M50 20l1.6 3.4 3.7.4-2.8 2.5.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.8-2.5 3.7-.4z" fill="#fff3c4"/>':''}</svg>`}
const SHOP_PACKS=[
 {id:'p_daily',cat:'pack',type:'bronze',n:'صندوق رایگان روزانه',free:1,sub:'هر روز یک بار'},
 {id:'p_bronze',cat:'pack',type:'bronze',b:10,sub:'۱ کارت ژنرال معمولی'},
 {id:'p_silver',cat:'pack',type:'silver',b:25,sub:'۲ کارت · شانس محدود نادر (۸٪)'},
 {id:'p_gold',cat:'pack',type:'gold',b:60,sub:'۳ کارت · حداقل ۱ نادر · شانس کم حماسی'},
 {id:'p_legend',cat:'pack',type:'legendary',b:200,sub:'۳ کارت · شانس حماسی و ۱۰٪ افسانه‌ای',daily:1}
];
const today=()=>new Date().toDateString();
const SHOP=[
 {id:'a_soldier',cat:'avatar',b:0},{id:'a_tanker',cat:'avatar',b:20},{id:'a_pilot',cat:'avatar',b:20},{id:'a_sailor',cat:'avatar',b:20},{id:'a_sniper',cat:'avatar',b:60},{id:'a_officer',cat:'avatar',b:90,req:1},{id:'a_marshal',cat:'avatar',req:2},
 {id:'f_none',cat:'frame',n:'ساده',b:0},{id:'f_bronze',cat:'frame',n:'برنزی',b:12},{id:'f_silver',cat:'frame',n:'نقره‌ای',b:25},{id:'f_wire',cat:'frame',n:'سیم خاردار',b:80},{id:'f_camo',cat:'frame',n:'استتار',b:80},{id:'f_gold',cat:'frame',n:'طلایی',b:120,req:1},{id:'f_marshal',cat:'frame',n:'شعله‌ی مارشال',req:2},{id:'f_gen_steel',cat:'frame',n:'قاب ژنرال پولادین',c:0,bp:1},{id:'f_gen_winter',cat:'frame',n:'قاب یخبندان شمال',c:0,bp:1},{id:'f_gen_crimson',cat:'frame',n:'قاب دژ سرخ',c:0,bp:1},{id:'f_gen_storm',cat:'frame',n:'قاب طوفان رعد',c:0,bp:1},{id:'f_gen_gold',cat:'frame',n:'قاب ژنرال افسانه‌ای',c:0,bp:1},{id:'s_px_desert',cat:'skin',n:'پیکسلی صحرایی',c:0,bp:1},{id:'s_px_winter',cat:'skin',n:'پیکسلی زمستانی',c:0,bp:1},{id:'s_px_iron',cat:'skin',n:'پیکسلی لژیون آهنین',c:0,bp:1},{id:'s_px_gold',cat:'skin',n:'پیکسلی طلایی سلطنتی',c:0,bp:1},
 {id:'b_none',cat:'bubble',n:'ساده',b:0},{id:'b_telegraph',cat:'bubble',n:'نوار تلگراف',b:15},{id:'b_radio',cat:'bubble',n:'بی‌سیم',b:50},{id:'b_letter',cat:'bubble',n:'نامه‌ی ستاد',b:70,req:1},{id:'b_marshal',cat:'bubble',n:'فرمان مارشال',req:2},
 {id:'e_salute',cat:'emoji',b:0},{id:'e_tank',cat:'emoji',b:0},{id:'e_plane',cat:'emoji',b:10},{id:'e_boom',cat:'emoji',b:10},{id:'e_bino',cat:'emoji',b:10},{id:'e_helmet',cat:'emoji',b:12},{id:'e_flag',cat:'emoji',b:30},{id:'e_medal',cat:'emoji',b:30},{id:'e_trophy',cat:'emoji',b:40,req:1},{id:'e_baton',cat:'emoji',req:2},
 {id:'s_default',cat:'skin',b:0},{id:'s_forest',cat:'skin',b:35},{id:'s_desert',cat:'skin',b:150},{id:'s_winter',cat:'skin',b:150},{id:'s_urban',cat:'skin',b:180,req:1},{id:'s_marshal',cat:'skin',req:2}
];
const SCAT={pack:['پک‌ها',null],avatar:['آواتار','avatar'],frame:['قاب','frame'],bubble:['قاب پیام چت','bubble'],emoji:['ایموجی نظامی',null],skin:['اسکین نظامی','skin']};
const itemName=it=>it.cat==='pack'?it.n||PACKS[it.type].name:it.cat==='avatar'?AV[it.id].n:it.cat==='emoji'?STK[it.id].name:it.cat==='skin'?SKINS[it.id].n:it.n;
function itemPreview(it){
  switch(it.cat){
    case 'pack':return `<div class="pack ${it.type}" style="width:62px;height:72px"></div>`;
    case 'avatar':return `<div class="avp fr-${S.cos.eq.frame.slice(2)}">${avatarArt(it.id)}</div>`;
    case 'frame':return `<div class="avp fr-${it.id.slice(2)}">${avatarArt(S.cos.eq.avatar)}</div>`;
    case 'bubble':return `<p class="bub ${it.id==='b_none'?'':'bb-'+it.id.slice(2)}" style="font-size:12px;max-width:120px">${it.id==='b_none'?'<span style="color:#3a2814">پیام ساده</span>':'به پیش، فرمانده!'}</p>`;
    case 'nameframe':return `<span class='nfp nf-${it.id.slice(2)}'>${esc(S.player.name)}</span>`;case 'vban':return `<img class='vbp' alt='' src='${PFIMG.banner}'>`;case 'emoji':return stkSVG(it.id);
    case 'skin':return skinSVG(it.id);
  }
}
function buyTier(t){
  const cur=S.bp.tier||0;if(cur>=t)return;
  const price=t===2&&cur===1?TIERS[2].price-TIERS[1].price:TIERS[t].price;
  if((S.player.bars||0)<price)return toast(`شمش کافی نداری. ${fa(price)} شمش لازم است.`,true);
  S.player.bars-=price;S.bp.tier=t;S.bp.premium=true;
  if(t===2){S.bp.level=Math.min(BP_MAX,S.bp.level+10);SHOP.filter(i=>i.req===2).forEach(i=>S.cos.owned[i.id]=1)}
  save();sfx('league');toast(`${TIERS[t].name} فعال شد.${t===2?' ۱۰ سطح جلو رفتی و آیتم‌های مارشال به کلکسیونت اضافه شد.':''}`);
  renderTop();renderChat();renderBpPanel();
}
function drawShop(main,cat,setCat,refresh){
  const t=S.bp.tier||0;
  const up=t===1?TIERS[2].price-TIERS[1].price:TIERS[2].price;
  const items=cat==='pack'?SHOP_PACKS:SHOP.filter(i=>i.cat===cat&&(!i.bp||S.cos.owned[i.id]));
  main.innerHTML=`<div class="shopbar"><div class="bp-head" style="display:block"><small>فصل ۲ · طوفان آهنین</small><h4>همه‌ی کالاها</h4></div>
    <div class="wallet"><span><i class="ic ic-bar"></i> ${num(S.player.bars||0)} شمش</span>${S.gemDay===today()?'<button class="sbtn2 own" style="width:auto" disabled>شمش رایگان امروز گرفته شد</button>':'<button class="sbtn2" style="width:auto" id="freeGems"><i class="ic ic-bar"></i> ۲۰ شمش رایگان روزانه</button>'}</div></div>
   <div class="shop-tiers">
    <div class="tiercard gen"><h5>${passBadge(1)}پس ژنرال</h5><ul><li>باز شدن ردیف طلایی هر ۳۰ سطح</li><li>نشان ژنرال کنار اسم در چت، جدول نبرد و بنر پیروزی</li><li>دسترسی به آیتم‌های ویژه‌ی ژنرال در فروشگاه</li></ul>
      ${t>=1?'<span class="have">فعال است</span>':`<button class="gbtn" data-tier="1"><i class="ic ic-bar"></i> ${fa(TIERS[1].price)}</button>`}</div>
    <div class="tiercard mar"><h5>${passBadge(2)}پس فیلد مارشال</h5><ul><li>همه‌ی مزایای پس ژنرال</li><li>۱۰ سطح جلو افتادن همین حالا</li><li>آواتار، قاب، قاب پیام و ایموجی انحصاری مارشال</li><li>بنر پیروزی طلایی و نشان مارشال کنار اسم</li></ul>
      ${t>=2?'<span class="have">فعال است</span>':`<button class="gbtn" data-tier="2"><i class="ic ic-bar"></i> ${fa(up)}${t===1?' · ارتقا':''}</button>`}</div>
   </div>
   <div class="bp-filters" style="margin:0;justify-content:flex-start">${Object.entries(SCAT).map(([k,[n]])=>`<button class="bp-filter ${k===cat?'on':''}" data-cat="${k}" style="padding:7px 14px">${n}</button>`).join('')}</div>
   <div class="shop-grid">${items.map(it=>{
     if(it.cat==='pack'){
       const usedFree=it.free&&S.packDay===today(), usedLeg=it.daily&&S.legDay===today();
       const btn=usedFree||usedLeg?'<button class="sbtn2 own" disabled>فردا دوباره</button>':`<button class="sbtn2" data-pack="${it.id}">${it.free?'رایگان':fa(it.b||0)+' شمش'}</button>`;
       return `<div class="sitem ${it.type==='legendary'?'exc':''}">${it.free?'<span class="reqtag g">رایگان</span>':it.daily?'<span class="reqtag">روزی ۱ بار</span>':''}<div class="pv">${itemPreview(it)}</div><b>${itemName(it)}</b><small>${it.sub}</small>${btn}</div>`;
     }
     const own=S.cos.owned[it.id],slot=SCAT[it.cat][1],on=slot&&S.cos.eq[slot]===it.id,lockReq=it.req&&t<it.req;
     let btn;
     if(on) btn='<button class="sbtn2 eq" disabled>در حال استفاده</button>';
     else if(own) btn=slot?`<button class="sbtn2 own" data-eq="${it.id}">استفاده</button>`:'<button class="sbtn2 own" disabled>در کلکسیون</button>';
     else if(lockReq) btn=`<button class="sbtn2" data-tier="${it.req}">${it.req===2?'با پس فیلد مارشال':'نیاز به پس ژنرال'}</button>`;
     else btn=`<button class="sbtn2" data-buy="${it.id}">${fa(it.b||0)+' شمش'}</button>`;
     return `<div class="sitem ${it.req===2?'exc':''} ${on?'on':''}">${it.req?`<span class="reqtag ${it.req===1?'g':''}">${it.req===2?'مارشال':'ژنرال'}</span>`:''}<div class="pv">${itemPreview(it)}</div><b>${itemName(it)}</b>${btn}</div>`}).join('')}</div>
   ${cat==='pack'?'<small style="color:#6d5332">پک‌های فروشگاه همان لحظه باز می‌شوند و به اسلات‌ها نمی‌روند. احتمال کارت‌ها مثل پک‌های نبرد است و شمارنده‌ی تضمین افسانه‌ای هم برایشان حساب می‌شود.</small><br>':''}<small style="color:#6d5332">شمش پول واقعی نیست و فقط با بازی کردن جمع می‌شود: نبرد، مأموریت‌ها، جایزه‌ی ورود، بتل پس و شمش رایگان روزانه. ایموجی‌ها بعد از خرید در دکمه‌ی ایموجی چت فعال می‌شوند.</small>`;
  main.onclick=e=>{
    const c=e.target.closest('[data-cat]');if(c){setCat(c.dataset.cat);drawShop(main,c.dataset.cat,setCat,refresh);return}
    const tb=e.target.closest('[data-tier]');if(tb){buyTier(+tb.dataset.tier);refresh();return}
    if(e.target.closest('#freeGems')){S.gemDay=today();S.player.bars=(Number(S.player.bars)||0)+20;save();sfx('coin');toast('۲۰ شمش رایگان گرفتی.');renderTop();drawShop(main,cat,setCat,refresh);return}
    const pk=e.target.closest('[data-pack]');
    if(pk){const it=SHOP_PACKS.find(i=>i.id===pk.dataset.pack);
      if(it.free){S.packDay=today()}
      else if(it.b){if((S.player.bars||0)<it.b)return toast(`شمش کافی نداری. ${fa(it.b)} شمش لازم است.`,true);S.player.bars-=it.b}
      if(it.daily)S.legDay=today();
      const r=api.rollPack(it.type);save();renderTop();
      openingFlow(r,true).then(()=>{drawShop(main,cat,setCat,refresh);refresh()});return}
    if(e.target.closest('#demoGems')){S.player.bars=(Number(S.player.bars)||0)+500;save();renderTop();drawShop(main,cat,setCat,refresh);return}
    const b=e.target.closest('[data-buy]');
    if(b){const it=SHOP.find(i=>i.id===b.dataset.buy);
      if(it.b){if((S.player.bars||0)<it.b)return toast('شمش کافی نداری.',true);S.player.bars-=it.b}
      S.cos.owned[it.id]=1;save();sfx('coin');toast(`«${itemName(it)}» خریداری شد.`);renderTop();drawShop(main,cat,setCat,refresh);return}
    const q=e.target.closest('[data-eq]');
    if(q){const it=SHOP.find(i=>i.id===q.dataset.eq);S.cos.eq[SCAT[it.cat][1]]=it.id;save();renderTop();renderChat();toast(`«${itemName(it)}» فعال شد.`);drawShop(main,cat,setCat,refresh)}
  };
}

 
const BOTS=[['General_Tiger','DE',2,'a_marshal','f_marshal'],['Shadow','IT',1,'a_tanker','f_silver'],['AliReza','UK',0,'a_pilot','f_bronze'],['Soroush','FR',1,'a_officer','f_gold'],['Kian','US',0,'a_sniper','f_camo'],['Nima','PL',1,'a_soldier','f_wire'],['Ivan_88','SU',2,'a_marshal','f_gold'],['Hiro','JP',0,'a_sailor','f_none'],['Marco','IT',0,'a_soldier','f_bronze'],['Leon','FR',1,'a_officer','f_silver']];
const NATION={DE:'آلمان',IT:'ایتالیا',UK:'بریتانیا',FR:'فرانسه',US:'آمریکا',PL:'لهستان',SU:'شوروی',JP:'ژاپن',CA:'کانادا',AU:'استرالیا',NZ:'نیوزیلند',IN:'هند',FI:'فنلاند',CN:'چین',GR:'یونان',NL:'هلند',NO:'نروژ',YU:'یوگسلاوی',BE:'بلژیک'};
function scoreboard(r){
  const cup=k=>k===1?'+۳۰':k<=3?'+۱۵':k<=7?'۰':'−۱۵';
  if(Array.isArray(r.standings)&&r.standings.length){
    const maxVp=Math.max(1,r.standings[0].vp||1);
    const body=r.standings.map((x,i)=>{
      const rk=x.rank||(i+1);
      const medal=rk===1?'🥇':rk===2?'🥈':rk===3?'🥉':fa(rk);
      const pct=Math.max(4,Math.min(100,Math.round(((x.vp||0)/maxVp)*100)));
      const fl=x.flag?`<img class="cow-flag-sm" src="${x.flag}" alt="">`:'';
      const who=x.me?`<div class="nm"><div class="av fr-${S.cos.eq.frame.slice(2)}">${avatarArt(S.cos.eq.avatar)}</div><div><b>${esc(S.player.name)}</b>${passBadge(S.bp.tier)}<small class="cow-cn">${fl}${esc(x.name)}</small></div></div>`
        :`<div class="nm">${fl}<span>${esc(x.name)}</span>${x.alive===false?'<em class="cow-ko">سقوط</em>':''}</div>`;
      const cVal=x.me&&r.rank==null?'−۳۰':cup(rk);
      return `<tr class="${x.me?'me':''}${x.alive===false?' dead':''}"><td class="cow-rk">${medal}</td><td>${who}</td><td class="cow-vp"><div class="cow-vpv">${fa(x.vp||0)}</div><div class="cow-bar"><i style="width:${pct}%"></i></div></td><td>${fa(x.provs||0)}</td><td>${fa(x.units||0)}</td><td>${fa(x.kills||0)}</td><td class="cow-cp">${cVal}</td></tr>`;
    }).join('');
    return `<div class="cow-sec-hd"><span>جدول نهایی نبرد (آمار کامل نیروها و قلمرو)</span><small>${fa(r.standings.length)} قدرت</small></div><div class="board cow-board"><table><thead><tr><th>رتبه</th><th>فرمانده / کشور</th><th>امتیاز VP</th><th>استان</th><th>ارتش</th><th>تلفات دشمن</th><th>کاپ</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }
  const mc=__resolveMatchCountry(r);
  const used=new Set([mc.code2]);
  const pool=BOTS.slice().sort(()=>Math.random()-.5);
  const uniq=[];
  for(const b of pool){if(!used.has(b[1])){used.add(b[1]);uniq.push(b);}if(uniq.length>=(r.rank==null?9:9))break;}
  const rows=uniq.map((b,idx)=>({n:b[0],f:b[1],p:b[2],av:b[3],fr:b[4],vp:Math.max(12,180-idx*18),provs:Math.max(4,48-idx*5),units:Math.max(2,36-idx*3),kills:Math.max(1,28-idx*3)}));
  if(r.rank!=null) rows.splice(Math.min(rows.length,r.rank-1),0,{n:S.player.name,f:mc.code2,flagHtml:mc.flagHtml,natName:mc.name,p:S.bp.tier,av:S.cos.eq.avatar,fr:S.cos.eq.frame,me:1,vp:r.vp||Math.max(20,195-(r.rank-1)*16),provs:r.provs||Math.max(6,54-(r.rank-1)*5),units:r.units||Math.max(4,40-(r.rank-1)*3),kills:r.kills||Math.max(2,32-(r.rank-1)*3)});
  const maxVp=Math.max(1,...rows.map(x=>x.vp||1));
  return `<div class="cow-sec-hd"><span>جدول نهایی نبرد (آمار کامل نیروها و قلمرو)</span><small>${fa(rows.length)} فرمانده</small></div><div class="board cow-board"><table><thead><tr><th>رتبه</th><th>فرمانده</th><th>کشور</th><th>امتیاز VP</th><th>استان</th><th>ارتش</th><th>کاپ</th></tr></thead><tbody>${rows.map((x,i)=>{
    const medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':fa(i+1);
    const pct=Math.max(4,Math.min(100,Math.round(((x.vp||0)/maxVp)*100)));
    return `<tr class="${x.me?'me':''}"><td class="cow-rk">${medal}</td><td><div class="nm"><div class="av fr-${x.fr.slice(2)}">${avatarArt(x.av)}</div>${esc(x.n)}${passBadge(x.p)}</div></td><td><div class="nm">${x.flagHtml||FLAG[x.f]}${esc(x.natName||NATION[x.f]||x.f)}</div></td><td class="cow-vp"><div class="cow-vpv">${fa(x.vp)}</div><div class="cow-bar"><i style="width:${pct}%"></i></div></td><td>${fa(x.provs)}</td><td>${fa(x.units)}</td><td class="cow-cp">${x.me&&r.rank==null?'−۳۰':cup(i+1)}</td></tr>`;
  }).join('')}</tbody></table></div>`;
}

function laurel(){
  let g='';
  for(const side of [-1,1]) for(let i=0;i<11;i++){
    const deg=100+i*14, a=deg*Math.PI/180, x=85-side*Math.cos(a)*62, y=74+Math.sin(a)*60;
    const rot=side===-1?deg:-deg;
    g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="11" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i%2?'#d9b45a':'#b88a2a'}" stroke="#5a3c12" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 170 150" aria-hidden="true">${g}<path d="M70 138q15 8 30 0" stroke="#8e1c14" stroke-width="5" fill="none"/></svg>`;
}
function victoryBanner(r){
  return new Promise(res=>{
    const isWin=r.rank===1;
    const isQuit=r.rank==null;
    const mc=__resolveMatchCountry(r);
    const bpx=isQuit?0:200;
    const cupTxt=`${r.delta>0?'+':r.delta<0?'−':''}${fa(Math.abs(r.delta||0))} کاپ`;
    const chestTxt=r.pack?PACKS[r.pack].name:(r.full?'اسلات صندوق پر است':(isWin?'صندوق نبرد':'بدون صندوق'));
    const chestIcon=r.pack?`<div class="pack ${r.pack}"></div>`:`<div class="v347-ic">📦</div>`;
    const title=isWin?'پیروزی!':(isQuit?'ترک نبرد':'شکست!');
    const subtitle=isWin?`فتح قاطع با ${mc.name} · رتبه‌ی ۱ از ۱۰ فرمانده`
      :(isQuit?`${mc.name} · خروج پیش از پایان نبرد`:`${mc.name} · رتبه‌ی ${fa(r.rank)} از ۱۰ فرمانده`);
    const emblemSvg=isWin
      ?`<svg class="v347-crest" viewBox="0 0 120 76" aria-hidden="true"><defs><linearGradient id="cg346" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4c4"/><stop offset="1" stop-color="#c48a24"/></linearGradient></defs><path d="M12 46 L42 36 L42 46 L18 54 Z M108 46 L78 36 L78 46 L102 54 Z" fill="url(#cg346)" opacity=".9"/><path d="M22 34 L46 28 L46 36 L26 42 Z M98 34 L74 28 L74 36 L94 42 Z" fill="url(#cg346)" opacity=".7"/><polygon points="60,6 68,26 90,28 73,42 78,64 60,52 42,64 47,42 30,28 52,26" fill="url(#cg346)" stroke="#4c3108" stroke-width="2.5"/></svg>`
      :`<svg class="v347-crest" viewBox="0 0 120 76" aria-hidden="true"><defs><linearGradient id="cl346" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f29b92"/><stop offset="1" stop-color="#8e241f"/></linearGradient></defs><path d="M60 8 L94 20 V42 C94 56 79 66 60 72 C41 66 26 56 26 42 V20 Z" fill="rgba(160,36,30,.28)" stroke="url(#cl346)" stroke-width="3"/><path d="M46 28 L74 54 M74 28 L46 54" stroke="url(#cl346)" stroke-width="5" stroke-linecap="round"/></svg>`;
    const el=document.createElement('div');
    el.id='victory';
    el.className='v347-splash '+(isWin?'is-win':'is-loss');
    el.innerHTML=`<div class="v347-bg"></div><div class="vrays"></div><canvas></canvas>
      <div class="v347-plaque" dir="rtl">
        <div class="v347-toptag">${isWin?'★ گزارش پیروزی ستاد فرماندهی ★':'✕ گزارش پایان عملیات ✕'}</div>
        ${emblemSvg}
        <h1 class="v347-title">${title}</h1>
        <div class="v347-cmd">
          <div class="v347-avbox">
            <div class="avatar fr-${S.cos.eq.frame.slice(2)}">${avatarArt(S.cos.eq.avatar)}</div>
            <div class="v347-avflag">${mc.flagHtml}</div>
          </div>
          <div class="v347-who">
            <div class="v347-name">${esc(S.player.name)}${passBadge(S.bp.tier)}</div>
            <div class="v347-nat">${mc.flagHtml}<span>${esc(mc.name)}</span></div>
            <div class="v347-sub">${subtitle}</div>
          </div>
        </div>
        <div class="v347-rws">
          <div class="v347-rw ${r.pack?'hi':''}">${chestIcon}<small>صندوق</small><b>${chestTxt}</b></div>
          <div class="v347-rw ${r.delta>0?'good':r.delta<0?'bad':''}"><div class="v347-ic">${leagueBadge(leagueOf(r.cups))}</div><small>کاپ</small><b>${cupTxt}</b></div>
          <div class="v347-rw ${bpx?'hi':''}"><div class="v347-ic">🎖️</div><small>بتل پس</small><b>${bpx?`+${fa(bpx)} امتیاز`:'۰ امتیاز'}</b></div>
        </div>
        <button class="v347-cta" type="button">مشاهده آمار کامل نبرد</button>
        <div class="vic-hint">یا روی صفحه بزن تا ادامه دهی</div>
      </div>`;
    document.body.append(el);
    sfx(isWin?'league':'click');
    if(isWin) setTimeout(()=>sfx('legend'),420);
    const cv=el.querySelector('canvas'),x=cv.getContext('2d');let run=true;
    const W=cv.width=innerWidth,Hh=cv.height=innerHeight;
    const cols=isWin?['#ffe08a','#d49b34','#fff4c4','#c85a32']:['#a83b34','#6e2422','#c4796e','#544644'];
    const cnt=isWin?110:48;
    const P=reduced?[]:Array.from({length:cnt},()=>({x:Math.random()*W,y:Math.random()*Hh,w:isWin?5+Math.random()*7:3+Math.random()*4,h:isWin?3+Math.random()*4:3+Math.random()*4,v:isWin?(1.2+Math.random()*2.2):-(0.4+Math.random()*1.1),r:Math.random()*6,s:(Math.random()-.5)*.2,c:cols[Math.floor(Math.random()*cols.length)],sw:Math.random()*6}));
    const tEnd=Date.now()+7500;
    (function f(){if(!run)return;if(Date.now()>tEnd){x.clearRect(0,0,W,Hh);return}x.clearRect(0,0,W,Hh);for(const p of P){p.y+=p.v;p.x+=Math.sin((p.y+p.sw*40)/55)*.9;p.r+=p.s;if(isWin&&p.y>Hh+10){p.y=-10;p.x=Math.random()*W}if(!isWin&&p.y<-10){p.y=Hh+10;p.x=Math.random()*W}x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=isWin?.88:.55;x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}requestAnimationFrame(f)})();
    const t0=Date.now();
    const done=()=>{run=false;el.remove();res()};
    el.querySelector('.v347-cta').addEventListener('click',e=>{e.stopPropagation();done()});
    el.addEventListener('click',()=>{if(Date.now()-t0<650)return;done()});
  });
}

function tick(){
  if(document.hidden||document.body.classList.contains('busy'))return;
  S.slots.forEach((sl,i)=>{
    const t=document.querySelector(`[data-timer="${i}"]`);
    if(t){ if(api.slotStatus(sl)==='ready'){renderSlots();return} t.textContent=hms(api.remaining(sl)); const g=document.querySelector(`[data-gem="${i}"]`);if(g)g.textContent=fa(api.gemCost(sl)) }
  });
  const fl=S.freeAt-now(),ft=$('#freeT');
  if(ft){ if(fl<=0&&!ft.querySelector('.go'))renderSlots(); else if(fl>0){ft.textContent=hms(fl);const ring=document.querySelector('.free .ring');if(ring)ring.style.setProperty('--p',Math.max(0,Math.min(100,100-fl/(3*H)*100))+'%')} }
  if($('#weekLeft'))$('#weekLeft').textContent=dhm(S.weekEnd-now());if(typeof window.__refreshEventTimers==='function')window.__refreshEventTimers();
  $('#eventLeft').textContent=dhm((S.seasonEnd||S.eventAt)-now());
  const mid=new Date();mid.setHours(24,0,0,0);$('#missLeft').textContent='تازه‌سازی: '+hms(mid-now());
}

 
(function(){
  if(true||reduced||matchMedia('(max-width:820px),(max-height:560px)').matches)return;const c=$('#dust'),x=c.getContext('2d');let W,Hh,P=[];
  const rs=()=>{W=c.width=innerWidth;Hh=c.height=innerHeight;P=Array.from({length:Math.min(20,Math.floor(W/64))},()=>({x:Math.random()*W,y:Math.random()*Hh,r:Math.random()*1.6+.3,v:Math.random()*.11+.025,a:Math.random()*.35+.08}))};
  rs();addEventListener('resize',rs);
  let last=0;
  (function f(t){if(window.__v312LowDev)return;requestAnimationFrame(f);
   if(document.hidden||document.body.classList.contains('busy')||document.body.classList.contains('v312-modal-open')||t-last<65)return;last=t;
   x.clearRect(0,0,W,Hh);for(const p of P){p.y-=p.v;p.x+=Math.sin(p.y/95)*.10;if(p.y<-5){p.y=Hh+5;p.x=Math.random()*W}x.fillStyle=`rgba(255,220,160,${p.a})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}})(0);
})();




const GAME={games:[],missions:[],news:[],on:false};
function gameAct(act,arg){try{parent.postMessage({hub:1,act,arg},'*')}catch(e){}}

 
const WKM=[["w_g5", "games", 5, "۵ نبرد را شروع کن", 600], ["w_g10", "games", 10, "۱۰ نبرد را شروع کن", 1200], ["w_w1", "wins", 1, "یک مچ را ببر", 800], ["w_w3", "wins", 3, "۳ مچ را ببر", 1500], ["w_k50", "kills", 50, "۵۰ یگان دشمن را نابود کن", 700], ["w_k150", "kills", 150, "۱۵۰ یگان دشمن را نابود کن", 1400], ["w_a15", "armor", 15, "۱۵ تانک یا زره‌پوش دشمن را نابود کن", 800], ["w_a40", "armor", 40, "۴۰ یگان زرهی دشمن را منهدم کن", 1400], ["w_s5", "ships", 5, "۵ ناو دشمن را غرق کن", 800], ["w_s15", "ships", 15, "۱۵ ناو دشمن را غرق کن", 1400], ["w_air10", "air", 10, "۱۰ هواپیمای دشمن را سرنگون کن", 800], ["w_air30", "air", 30, "۳۰ هواپیمای دشمن را سرنگون کن", 1400], ["w_p20", "provinces", 20, "۲۰ استان دشمن را تصرف کن", 800], ["w_p50", "provinces", 50, "۵۰ استان دشمن را تصرف کن", 1500], ["w_c5", "cities", 5, "۵ شهر دشمن را تصرف کن", 800], ["w_c12", "cities", 12, "۱۲ شهر دشمن را تصرف کن", 1400], ["w_cap1", "caps", 1, "پایتخت یک کشور دشمن را تصرف کن", 1000], ["w_cap3", "caps", 3, "پایتخت ۳ کشور دشمن را تصرف کن", 1500], ["w_d40", "days", 40, "۴۰ روز بازی فرماندهی کن", 700], ["w_d100", "days", 100, "۱۰۰ روز بازی فرماندهی کن", 1300], ["w_b10", "builds", 10, "۱۰ ساختمان بساز یا ارتقا بده", 700], ["w_b25", "builds", 25, "۲۵ ساختمان بساز یا ارتقا بده", 1300], ["w_t5", "techs", 5, "۵ پژوهش تازه شروع کن", 700], ["w_t12", "techs", 12, "۱۲ پژوهش تازه شروع کن", 1300], ["w_tr5", "trades", 5, "۵ معامله در بازار انجام بده", 600], ["w_tr15", "trades", 15, "۱۵ معامله در بازار انجام بده", 1200], ["w_u30", "units", 30, "۳۰ یگان تازه آموزش بده", 700], ["w_u80", "units", 80, "۸۰ یگان تازه آموزش بده", 1300], ["w_pk3", "packs", 3, "۳ پک باز کن", 600], ["w_pk8", "packs", 8, "۸ پک باز کن", 1200], ["w_gn2", "gens", 2, "۲ ژنرال تازه به مجموعه‌ات اضافه کن", 800], ["w_gn5", "gens", 5, "۵ ژنرال تازه به مجموعه‌ات اضافه کن", 1400], ["w_n1", "nukes", 1, "یک بمب اتمی شلیک کن", 1500], ["w_g3", "games", 3, "۳ نبرد را شروع کن", 500], ["w_k100", "kills", 100, "۱۰۰ یگان دشمن را نابود کن", 1000], ["w_p35", "provinces", 35, "۳۵ استان دشمن را تصرف کن", 1100]];const WKK=[...new Set(WKM.map(m=>m[1]))];const WK_N=6,WK_CY=Math.floor(WKK.length/WK_N);
function wkMonday(d){d=new Date(d||Date.now());d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
function wkIndex(){return Math.round((wkMonday()-new Date(2024,0,1))/(7*864e5))}
function wkShuf(c){let seed=(((c*7919+13)%2147483647)+2147483647)%2147483647||1;const r=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const a=WKK.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function wkPerm(c){const a=wkShuf(c),last=wkShuf(c-1).slice((WK_CY-1)*WK_N,WK_CY*WK_N);for(let i=0;i<WK_N;i++)if(last.indexOf(a[i])>=0){for(let j=WK_N;j<a.length;j++)if(last.indexOf(a[j])<0&&(j>=WK_CY*WK_N||j<(WK_CY-1)*WK_N)){[a[i],a[j]]=[a[j],a[i]];break}}return a}
function wkList(w){if(w==null)w=wkIndex();const c=Math.floor(w/WK_CY),k=((w%WK_CY)+WK_CY)%WK_CY;return wkPerm(c).slice(k*WK_N,k*WK_N+WK_N).map(i=>{const key=WKK[i],vs=WKM.filter(m=>m[1]===key);return vs[((w*31+i*17)%vs.length+vs.length)%vs.length]})}
function wkCur(){const st=GAME.stats||{};return Object.assign({},st,{packs:S.packsOpened||0,gens:Object.keys(S.coll||{}).length})}
function wkState(){const w=wkIndex();if(!S.wk||S.wk.w!==w){S.wk={w,base:GAME.stats?wkCur():null,got:{}};save()}if(!S.wk.base&&GAME.stats){S.wk.base=wkCur();save()}return S.wk}
function wkProg(m){const W=wkState(),cur=wkCur(),b=W.base||cur;return Math.max(0,Math.min(m[2],(cur[m[1]]||0)-(b[m[1]]||0)))}
function wkLeft(){const e=+wkMonday()+7*864e5-Date.now(),d=Math.floor(e/864e5),hh=Math.floor(e%864e5/36e5);return (d?fa(d)+' روز و ':'')+fa(hh)+' ساعت'}
function wkUnclaimed(){const W=wkState();return wkList().filter(m=>!W.got[m[0]]&&wkProg(m)>=m[2]).length}
window.drawWeekly=drawWeekly;function drawWeekly(main,after){const W=wkState(),L=wkList();
  main.innerHTML=`<div class="bp-head"><h4>مأموریت‌های هفته</h4><small>هر دوشنبه ${fa(WK_N)} مأموریت تازه می‌آید · تا مأموریت‌های بعدی: ${wkLeft()}</small></div><div class="bp-list">${L.map(m=>{const v=wkProg(m),got=W.got[m[0]],ok=!got&&v>=m[2];return `<div class="bp-li${got?' got':''}"><span>${m[3]}</span><em>${got?'✓ گرفته شد':ok?`<button class="gbtn mclaim" data-wk="${m[0]}">+${num(m[4])} بگیر</button>`:'+'+num(m[4])+' امتیاز'}</em><div class="bar"><i style="width:${(v/m[2]*100).toFixed(1)}%"></i></div><small style="color:#6d5332">${fa(v)} از ${fa(m[2])}</small></div>`}).join('')}</div>`;
  main.querySelectorAll('[data-wk]').forEach(b=>b.onclick=e=>{e.stopPropagation();const m=L.find(x=>x[0]===b.dataset.wk);if(!m||W.got[m[0]]||wkProg(m)<m[2])return;W.got[m[0]]=1;save();const up=bpAddXp(m[4]);try{sfx('coin')}catch(_){}toast(`+${num(m[4])} امتیاز بتل پس${up?' · سطح '+fa(S.bp.level)+'!':''}`);drawWeekly(main,after);if(after)after()});
}
function renderGameMissions(){
  var L=GAME.missions||[],box=$('#gameMis');
  var sec=box.closest('section');if(sec)sec.classList.add('dmx');
  var P={flag:'<path d="M-7 11V-11M-7-10h14l-4 5 4 5h-14"/>',bolt:'<path d="M2-12l-10 14h7l-2 10 10-14h-7z"/>',tank:'<path d="M-11 4h22a3 3 0 0 1 0 6h-22a3 3 0 0 1 0-6zM-7 4v-4h10v4M3 1h10"/>',anchor:'<circle cy="-8" r="2.5"/><path d="M0-5.5V10M-5-1h10M-9 3a9 9 0 0 0 18 0"/>',clock:'<circle r="10"/><path d="M0-6v6l4 3"/>',crown:'<path d="M-11 7l-1-13 7 6 5-9 5 9 7-6-1 13z"/>',play:'<path d="M-6-9l15 9-15 9z"/>'};
  function ic(t){t=String(t||'');var k=/پایتخت|ببر|رتبه/.test(t)?'crown':/تانک|زره/.test(t)?'tank':/ناو|غرق|بازار|معامله|خرید/.test(t)?'anchor':/تصرف|استان|شهر|ساختمان|مرز|پرچم|ارتقا/.test(t)?'flag':/روز/.test(t)?'clock':/آموزش|اضافه|نبرد تازه|وارد نبرد/.test(t)?'play':'bolt';return '<img class="v360-mis-ico" alt="" src="/assets/img/ui_v360/mis_'+k+'_v360.webp?v=360">'}
  if(!L.length){box.innerHTML='';return}
  var done=L.filter(function(m){return m.got}).length,left=L.filter(function(m){return !m.got}).reduce(function(a,m){return a+m.xp},0);
  var head='<div class="dm-sum"><div class="dm-ring" style="--p:'+Math.round(done/L.length*100)+'"><b>'+fa(done)+'/'+fa(L.length)+'</b></div><div class="dm-st"><b>'+(done===L.length?'همه‌ی مأموریت‌های امروز انجام شد':'پاداش امروز: '+num(left)+' امتیاز بتل پس')+'</b><small>'+(done===L.length?'فردا مأموریت‌های تازه می‌آیند.':'مأموریت کامل شد؟ «بگیر» را بزن.')+'</small></div></div>';
  box.innerHTML=head+L.map(function(m){
    var f=Math.max(0,Math.min(100,m.v/m.goal*100)),cls=m.got?' got':m.ready?' ready':'';
    var side=m.got?'<span class="dm-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>گرفتی</span>':m.ready?'<button class="gbtn mclaim" data-mis="'+esc(m.id)+'">بگیر</button>':'';
    return '<div class="dm'+cls+'"><div class="dm-ic">'+ic(m.text)+'</div><div class="dm-body"><div class="dm-t">'+esc(m.text)+'</div><div class="dm-bar"><i style="width:'+f.toFixed(1)+'%"></i><span>'+fa(Math.floor(m.v))+' / '+fa(m.goal)+'</span></div></div><div class="dm-side"><span class="dm-xp"><b>'+num(m.xp)+'</b>امتیاز</span>'+side+'</div></div>'}).join('');
}
$('#gameMis').addEventListener('click',e=>{const b=e.target.closest('[data-mis]');if(b){const row=b.closest('.dm,.mission');const _mt=(row&&row.querySelector('.dm-t,b,span')&&row.querySelector('.dm-t,b,span').textContent.trim())||'مأموریت ستاد';const _mx=(row&&row.querySelector('.dm-xp,.mxp')&&row.querySelector('.dm-xp,.mxp').textContent.trim())||'امتیاز بتل‌پس';sfx('coin');gameAct('mis',b.dataset.mis);if(window.__showRewardPop)window.__showRewardPop({badge:'مأموریت ستاد',title:'پاداش مأموریت دریافت شد!',items:[{ico:'🏆',label:_mt,val:_mx||'امتیاز بتل‌پس'}]});}});
window.__syncHqDot=function(){
  try{
    var nb=document.getElementById('newsBtn');if(!nb)return;
    var dot=nb.querySelector('.dot');if(!dot)return;
    var unread=(S&&Array.isArray(S.hqMsgs))?S.hqMsgs.filter(function(m){return !m.read}).length:0;
    dot.textContent=fa(3+unread);
    if(unread>0){dot.style.background='#32d67c';dot.style.color='#071b10';dot.style.boxShadow='0 0 10px rgba(50,214,124,.85)';}
    else{dot.style.background='';dot.style.color='';dot.style.boxShadow='';}
  }catch(_){}
};
window.__checkTrnReview=function(silent){
  try{
    if(!S||!S.trnPending)return false;
    var left=S.trnPending.until-Date.now();
    if(left>0){
      var secEl=document.getElementById('trnWaitSec');
      if(secEl)secEl.textContent='۰:'+fa(String(Math.max(1,Math.ceil(left/1000))).padStart(2,'0'));
      return false;
    }
    var pend=S.trnPending;
    S.trnVerified={name:pend.name,level:pend.level,cups:pend.cups,league:pend.league,at:Date.now()};
    delete S.trnPending;
    S.hqMsgs=Array.isArray(S.hqMsgs)?S.hqMsgs:[];
    S.hqMsgs.unshift({
      id:'trn_'+Date.now(),
      title:'🎖️ تأییدیه رسمی ستاد کل جنگ ۱۹۳۹ — مجوز تورنمنت',
      body:'فرمانده «'+(pend.name||'فرمانده')+'» (سطح '+fa(pend.level||1)+' · لیگ '+(pend.league||'سرباز')+'), شناسنامهٔ نظامی شما پس از بررسی در ستاد کل جنگ تأیید و مهر گردید. مجوز ورود شما به تورنمنت بزرگ ۱۹۳۹ صادر شد.',
      at:Date.now(),
      read:false
    });
    if(S.hqMsgs.length>12)S.hqMsgs.length=12;
    save();
    window.__syncHqDot();
    try{if(window.__dock)window.__dock()}catch(_){}
    if(!silent){
      try{sfx('league')}catch(_){}
      toast('📬 پیغام رسمی از ستاد کل جنگ: شناسنامه شما برای تورنمنت تأیید شد!');
    }
    if(typeof window.__trnLiveRender==='function')try{window.__trnLiveRender()}catch(_){}
    return true;
  }catch(_){return false;}
};
setInterval(function(){window.__checkTrnReview(false)},1000);
setTimeout(function(){window.__checkTrnReview(true);window.__syncHqDot();},400);
$('#newsBtn').onclick=()=>{window.__checkTrnReview(true);var _hqList=(S&&Array.isArray(S.hqMsgs))?S.hqMsgs:[];var _hqHtml=_hqList.length?('<div class="hq-inbox-sec"><h4>📬 پیام‌های رسمی ستاد کل جنگ ('+fa(_hqList.length)+')</h4>'+_hqList.map(function(m){return '<div class="hq-msg'+(m.read?'':' unread')+'"><b>'+esc(m.title)+'</b><p>'+esc(m.body)+'</p></div>';}).join('')+'</div>'):'';if(_hqList.some(function(m){return !m.read})){_hqList.forEach(function(m){m.read=true});save();window.__syncHqDot();}var _v149=[{t:'بمباران و آتش‌سوزی شهرها به سبک Hearts of Iron IV',b:'بمباران شهرها با الهام از Hearts of Iron IV ارتقا یافت: رهاسازی ریتمیک ۶ تا ۹ بمب از ارتفاع بالا به شکل قالیچه‌ای همراه با شلیک رسام‌های پدافند به آسمان، انفجارهای آتشین پیاپی، و سپس شعله‌ور شدن گسترده شهر با آتش‌های زنده، اخگرهای صعودی و ستون‌های دود مورب در باد.',tag:'نسخه ۲.۷۰'},{t:'بمباران سینمایی شهرها به سبک Call of War (سقوط بمب‌ها، انفجار پله‌ای و آتش‌سوزی شهر)',b:'افکت بمباران بمب‌افکن‌های استراتژیک و تاکتیکی کاملاً بازطراحی شد: رهاسازی رگباری ۵ تا ۷ بمب پیکسلی با قوس سقوط و سایه روی زمین، انفجارهای پله‌ای قدرتمند با نور انفجار در شب، لرزش دوربین و ستون‌های آتش و دود سیاه ماندگار روی شهر بمباران‌شده.',tag:'نسخه ۲.۷۰'},{t:'چرخه شب و روز و چراغ‌های درخشان شهرها (الهام از Hearts of Iron IV)',b:'در نبرد اصلی جهان‌باز، نشانگر زنده شب و روز (طلوع، روز، غروب، شب) کنار تاریخ و ساعت اضافه شد. با فرا رسیدن شب، سایه سینمایی شبانه روی نقشه می‌نشیند و چراغ‌های طلایی تمام شهرها و پایتخت‌ها روشن می‌شوند و با طلوع صبح دوباره خاموش می‌گردند (با کلیک روی نشانگر یا کلید N قابل خاموش/روشن است).',tag:'نسخه ۲.۷۰'},{t:'گسترش بزرگ نبرد رویال: ۲۴ یگان کامل پژوهش، باز شدن سینمایی صندوق‌ها، فیلتر ایدئولوژی ژنرال‌ها و پنجره تایید ارتقا',b:'تمام ۲۴ یگان و اسپل بخش پژوهش (از چترباز و تانک آبی‌خاکی تا توپ ریلی و موشک V2) به نبرد رویال اضافه شد؛ باز شدن صندوق‌ها به انیمیشن مرحله‌ای با پرتو نور و نمایش تک‌تک کارت‌ها ارتقا یافت؛ انتخاب هر ایدئولوژی ژنرال‌ها را خودکار فیلتر می‌کند؛ ارتقای کارت با پنجره تایید و مقایسه دقیق آمار انجام می‌شود و میدان‌های ۲ و ۳ با پیشرفت کاپ (۱۰۰ و ۲۵۰ کاپ) باز می‌شوند.',tag:'نسخه ۲.۷۰'},{t:'فیزیک برخورد واقعی، سیستم قفل و ارتقای سطح کارت‌ها و بالانس دشمن در نبرد رویال',b:'پدینگ و ابعاد صندوق‌های لابی رویال فشرده و متعادل شد؛ ۶ کارت قفل شدند که با باز کردن صندوق‌ها باز و تا سطح ۹ ارتقا می‌یابند (+۱۰٪ جان و حمله در هر سطح)؛ فیزیک برخورد کامل بین نیروها، ساختمان‌ها و رودخانه اضافه شد تا نیروها داخل هم یا ساختمان‌ها نروند؛ و هوش مصنوعی دشمن با سطح عرشه بازیکن بالانس شد.',tag:'نسخه ۲.۶۶'},{t:'لابی اختصاصی کلش رویال، صفحه لودینگ و ۳ میدان نبرد پیکسلی تماماً با کد',b:'با ورود به نبرد رویال ابتدا صفحه لودینگ اختصاصی و سپس لابی کامل کلش رویال (شامل انتخاب ۳ میدان صحرای العلمین، نرماندی و استالینگراد، صندوق تاج، ۴ صندوق جنگی، عرشه و جاده کاپ) باز می‌شود. تمام میدان‌ها، درختان نخل و کاج، پل‌ها، رودخانه متحرک و پادگان‌های دارای برجک چرخان ۱۰۰٪ با کد پیکسلی طراحی شدند.',tag:'نسخه ۲.۶۵'},{t:'ارتقای بزرگ نبرد رویال: میدان وسیع‌تر، سرعت تاکتیکی‌تر، یگان‌های بزرگ‌تر و کاشت کشیدنی (Drag & Drop)',b:'میدان نبرد رویال با پنل فرماندهی کناری بسیار بزرگ‌تر شد، سرعت حرکت و نبرد یگان‌ها و حملات هوایی آهسته‌تر و سینمایی‌تر گردید، ۳ پادگان پیکسلی کاملاً متقارن از نمای بالا جایگزین شدند و سیستم کشیدن و رها کردن کارت با شبکه سبز مجاز و قرمز ممنوعه اضافه شد.',tag:'نسخه ۲.۶۴'},{t:'ارتقای کلش رویال واقعی در نبرد رویال: ابعاد ۱۸×۳۲، اردوگاه‌های پیکسلی و حملات هوایی اسپل',b:'ابعاد میدان نبرد رویال دقیقاً به نسبت استاندارد ۱۸×۳۲ کلش رویال اصلاح شد، ۳ اردوگاه پیکسلی اختصاصی (فاشیسم، کمونیسم و دموکراسی) با انتخابگر مستقل ایدئولوژی اضافه گردید و جنگنده و بمب‌افکن به اسپل‌های حمله هوایی سریع و منطقه‌ای تبدیل شدند.',tag:'نسخه ۲.۶۳'},{t:'ارتقای بزرگ نبرد رویال: ۱ ژنرال + ۴ یگان پژوهش، پادگان‌های ایدئولوژی و نقشه پیکسلی جدید',b:'در نبرد رویال حالا با ۱ کارت ژنرال فرمانده و انتخاب ۴ یگان واقعی از بخش پژوهش (پیاده‌نظام، تانک سبک/متوسط/سنگین، ضدتانک، توپخانه، پدافند، جنگنده و بمب‌افکن) وارد میدان نبرد ۲ لاینه جدید می‌شوید؛ پادگان‌های فاشیستی، کمونیستی و دموکراسی طراحی اختصاصی دارند و مرز میدان نبرد کاملاً کنترل شده است.',tag:'نسخه ۲.۶۲'},{t:'حالت جدید «نبرد رویال» به سبک کلش رویال با انتخاب ۴ کارت ژنرال',b:'حالت کاملاً جدید «نبرد رویال» به پنجره انتخاب حالت نبرد اضافه شد! پیش از ورود به مچ ۴ کارت ژنرال خود را انتخاب کنید و در میدان نبرد ۲ لاینه پیکسلی با اکسیر، تانک‌های واقعی بازی را به جبهه بفرستید و با نابودی سنگرهای دشمن کاپ، شمش و امتیاز بتل پس بگیرید.',tag:'نسخه ۲.۶۱'},{t:'اصلاح چیدمان ۱۰ چرخش گردونه، حذف تداخل افکت پشت و فشرده‌سازی فصل ۲',b:'پنجره جوایز ۱۰ چرخش گردونه شانس به شبکه منظم ۵×۲ بدون اسکرول تبدیل شد و تداخل افکت کارت ژنرال پشت پنجره برطرف گردید. پنجره فصل ۲ هم فشرده‌تر شد تا حتی در صفحه‌نمایش‌های کوچک‌تر هیچ متنی از پایین بریده نشود.',tag:'نسخه ۲.۶۰'},{t:'تصویر پیکسلی جدید فصل ۲ بدون اسکرول + افزایش مأموریت‌های روزانه به ۴ عدد',b:'تصویر هدر پنجره فصل ۲ (نرماندی) حذف و با تصویر پیکسلی ۳۲ بیتی جدید جایگزین شد و پنجره فصل‌ها بدون اسکرول تنظیم گردید. همچنین تعداد مأموریت‌های روزانه از ۳ به ۴ مأموریت افزایش یافت.',tag:'نسخه ۲.۵۹'},{t:'اصلاح مأموریت‌های روزانه، پنجره جایزه گردونه و پس‌زمینه پیکسلی فصل ۲',b:'چیدمان مأموریت‌های روزانه مرتب و تک‌خطی شد، پنجره جایزه گردونه شانس وسط‌چین و بدون بیرون‌زدگی اصلاح گردید و پس‌زمینه کارت فصل ۲ (طوفان آهنین) با تصویر پیکسلی ۳۲ بیتی جدید جایگزین شد.',tag:'نسخه ۲.۵۸'},{t:'فاصله‌گذاری دکمه‌های پایین برترین‌ها و تثبیت ابعاد پروفایل',b:'دکمه‌های رتبه‌بندی، تلگرام و یوتیوب کمی بالاتر و با فاصله مناسب از لبه پایین کادر قرار گرفتند و عرض و ارتفاع پنجره پروفایل در تمام تب‌ها (شناسنامه، آواتار، قاب و پس‌زمینه) کاملاً ثابت و یکسان شد.',tag:'نسخه ۲.۵۷'},{t:'یکنواخت‌سازی ارتفاع تب‌های ستون راست و ترازبندی شناسنامه پروفایل',b:'ارتفاع کادر مأموریت‌های روزانه و برترین‌ها یکسان شد تا بنر تبلیغاتی TAK Squad در هر دو تب در جای ثابت و بدون بریدگی نمایش داده شود. همچنین عکس شناسنامه پروفایل بزرگ‌تر و تیتر دو صفحه دفترچه کاملاً هم‌تراز شد.',tag:'نسخه ۲.۵۶'},{t:'جایگزینی اینستاگرام با یوتیوب و حذف اسکرول پنجره پروفایل',b:'دکمه اینستاگرام در ستون راست لابی حذف شد و دکمه یوتیوب با لوگوی رسمی جایگزین گردید. همچنین چیدمان پنجره پروفایل و بخش شخصی‌سازی بهینه شد تا بدون اسکرول در یک صفحه کامل نمایش داده شود.',tag:'نسخه ۲.۵۵'},{t:'هماهنگ‌سازی رنگ بنر ویدیویی TAK Squad با تم سیاه و قرمز سایت',b:'رنگ‌بندی بنر تبلیغاتی ویدیویی taksquad.com، گرافیک سه‌بعدی زنده، دکمه فراخوان و نوار زمان‌بندی به تم اختصاصی سیاه و قرمز برند تغییر یافت.',tag:'نسخه ۲.۵۴'},{t:'نمایش دائمی بنر ویدیویی TAK Squad در هر دو تب مأموریت‌ها و برترین‌ها',b:'بنر تبلیغاتی ویدیویی taksquad.com به پایین ستون راست منتقل شد تا در هر دو تب «مأموریت‌ها» و «برترین‌ها» همیشه قابل مشاهده باشد.',tag:'نسخه ۲.۵۳'},{t:'بنر تبلیغاتی ویدیویی استودیو TAK Squad زیر مأموریت‌های روزانه',b:'بنر تبلیغاتی متحرک و ویدیومانند برای وب‌سایت taksquad.com با انیمیشن سه‌بعدی زنده، ۴ صحنه معرفی خدمات و لینک مستقیم در پایین بخش مأموریت‌های روزانه لابی اضافه شد.',tag:'نسخه ۲.۵۲'},{t:'رفع باگ پس‌زمینه پیکسلی کارت‌های رویداد و پاک‌سازی تصاویر قدیمی',b:'پس‌زمینه‌های پیکسلی ۳۲ بیتی کارت‌های پاییز، زمستان، شب یلدا، کریسمس، دومزدی و نرماندی پیش از رندر ویترین لابی بارگذاری شدند تا روی همه کارت‌ها نمایش داده شوند و تمام تصاویر قدیمی و تکراری به‌طور کامل از فایل بازی حذف شدند.',tag:'نسخه ۲.۵۱'},{t:'کاهش کارت‌های رویداد Avengers: Doomsday به ۴ فرمانده',b:'رویداد Avengers: Doomsday از ۹ کارت به ۴ فرماندهٔ افسانه‌ای برتر (رومل، گودریان، ژوکوف و آیزنهاور) خلاصه شد و ۵ کارت دیگر به‌طور کامل از کل بازی حذف شدند.',tag:'نسخه ۲.۵۰'},{t:'بازگرداندن صندوق‌های نبرد به طرح پیکسلی اصلی (هم‌سبک صندوق‌های رویداد)',b:'تصاویر اضافهٔ صندوق‌های قبلی به‌طور کامل از فایل بازی حذف شدند و هر ۵ صندوق نبرد (رایگان، برنزی، نقره‌ای، طلایی و افسانه‌ای) دقیقاً به طرح پیکسلی اصلی و هم‌سبک صندوق‌های رویداد بازگشتند.',tag:'نسخه ۲.۴۹'},{t:'پس‌زمینه پیکسلی ۳۲ بیتی جدید برای کارت‌های نرماندی و صفحات لاگین و لودینگ',b:'پس‌زمینه‌های غیرپیکسلی قبلی پشت چهرهٔ کارت‌های نرماندی و همچنین پس‌زمینه‌های صفحهٔ ورود (لاگین) و بارگذاری (لودینگ) به‌طور کامل حذف و با تصاویر پیکسلی ۳۲ بیتی جدید و اختصاصی جایگزین شدند.',tag:'نسخه ۲.۴۸'},{t:'هماهنگ‌سازی بنرهای رویداد لابی و پروفایل با پس‌زمینه‌های پیکسلی ۳۲ بیتی کارت‌ها',b:'پس‌زمینهٔ هر ۵ بنر رویداد در لابی (پاییز، زمستان، شب یلدا، کریسمس و دومزدی)، کادر زیر بتل پس و بنرهای پروفایل دقیقاً بر اساس پس‌زمینهٔ پیکسلی ۳۲ بیتی کارت‌های همان رویداد بازسازی و یکدست شدند.',tag:'نسخه ۲.۴۷'},{t:'طراحی مجدد پس‌زمینه‌های پیکسلی ۳۲ بیتی اختصاصی برای تمام کارت‌های رویداد',b:'پس‌زمینه‌های قبلی پشت چهرهٔ کارت‌های رویداد حذف و ۵ پس‌زمینهٔ عمودی پیکسلی ۳۲ بیتی جدید و اختصاصی (پاییز، زمستان، شب یلدا، کریسمس و دومزدی) از صفر طراحی و جایگزین شدند.',tag:'نسخه ۲.۴۶'},{t:'یکدست‌سازی نمای روبه‌روی ۵ صندوق پیکسلی WW2 و پیکسلی ۳۲ بیتی واقعی برای تمام پس‌زمینه‌ها',b:'هر ۵ صندوق نبرد (رایگان، برنزی، نقره‌ای، طلایی و افسانه‌ای) با زاویهٔ روبه‌روی متقارن و سبک پیکسلی ۳۲ بیتی یکدست بازطراحی شدند و تمام پس‌زمینه‌های رویدادها (پشت کارت‌ها، بنرها و پروفایل) به پیکسلی ۳۲ بیتی واقعی و شارپ تبدیل شدند.',tag:'نسخه ۲.۴۵'},{t:'بازطراحی ۵ صندوق نبرد بر اساس صندوق‌های واقعی جنگ جهانی دوم',b:'تمام ۵ صندوق بازی (رایگان، برنزی، نقره‌ای، طلایی و افسانه‌ای) با الهام از صندوق‌های مهمات چوبی M1917، جعبه مهمات فولادی، صندوق صحرایی افسران و صندوق زرهی ستاد کل جنگ جهانی دوم به سبک پیکسلی ۳۲ بیتی بازطراحی شدند.',tag:'نسخه ۲.۴۴'},{t:'۵ صندوق نبرد پیکسلی جدید و قاب‌های واقعی حکاکی‌شدهٔ آواتار با انیمیشن کارتی',b:'هر ۵ صندوق نبرد (رایگان، برنزی، نقره‌ای، طلایی و افسانه‌ای) با طراحی پیکسلی ۳۲ بیتی جدید جایگزین شدند. همچنین قاب‌های آواتار به ۶ قاب واقعی حکاکی‌شده (فولاد، طلایی، آتش، یخ، نرماندی D-Day و فیلدمارشال) با انیمیشن نور رونده روی حاشیه قاب (دقیقاً مشابه کارت‌ها) ارتقا یافتند.',tag:'نسخه ۲.۴۳'},{t:'سیستم کامل آواتارهای پیکسلی، قاب‌های متحرک و پس‌زمینه‌های متحرک پروفایل + جوایز نرماندی بتل پس',b:'۸ آواتار پیکسلی ۳۲ بیتی جدید از صفر تولید شد، ۶ قاب متحرک آواتار (از جمله قاب چرخان نرماندی D-Day) و ۶ پس‌زمینه متحرک پروفایل (Calling Card) به پنجرهٔ پروفایل و نوار بالای لابی اضافه شد، و آواتار، قاب و پس‌زمینهٔ انحصاری نرماندی در سطوح ۵، ۱۲ و ۲۲ بتل پس ماهانه قرار گرفت.',tag:'نسخه ۲.۴۲'},{t:'پس‌زمینه اختصاصی پشت چهرهٔ تمام کارت‌های رویداد',b:'پشت چهرهٔ تمام ۲۵ ژنرال رویدادها (پاییز، زمستان، شب یلدا، کریسمس و دومزدی) داخل قاب کارت، پس‌زمینهٔ پیکسلی اختصاصی همان رویداد جایگزین پرچم ساده شد.',tag:'نسخه ۲.۴۱'},{t:'پس‌زمینه‌های پیکسلی اختصاصی برای تمام رویدادها و رفع باگ پنجره پیام‌ها',b:'برای تمام رویدادها (پاییز، زمستان، شب یلدا، کریسمس و دومزدی) پس‌زمینه‌های پیکسلی ۲ بعدی اختصاصی هم در بنر اصلی لابی و هم در کادر رویدادهای زیر بتل پس قرار گرفت. همچنین خطای باز نشدن دکمهٔ پیام‌ها و تازه‌های ستاد در نوار بالا به‌طور کامل برطرف شد.',tag:'نسخه ۲.۴۰'},{t:'پس‌زمینه پیکسلی و کارت‌های بتل پس نرماندی + بازطراحی بنر رویداد پاییزی',b:'باران قدیمی اسلاید بتل پس نرماندی با پس‌زمینه پیکسلی ساحل نرماندی جایگزین شد و تمام ۵ کارت بتل پس نرماندی کنار هم قرار گرفتند. همچنین بنر «رویداد پاییزی · خزان جبهه» با پس‌زمینه پیکسلی اختصاصی پاییزی و چیدمان وسط‌چین و مرتب اصلاح شد.',tag:'نسخه ۲.۳۹'},{t:'حذف مارجین‌های اضافی و تراز دقیق ستون راست لابی',b:'پراکندگی عمودی (space-between) و مارجین‌های اضافی بخش‌های ستون راست لابی حذف شد تا بتل پس، رویدادها، تب‌ها و کادر مأموریت‌ها/برترین‌ها با فاصلهٔ یکنواخت و کاملاً تراز زیر هم قرار بگیرند.',tag:'نسخه ۲.۳۸'},{t:'تراز فشرده و حذف فضای خالی در تب‌های مأموریت‌ها و برترین‌ها',b:'فاصله‌های خالی اضافی بین ردیف‌های «برترین‌های هفته» و فضای خالی پایین «مأموریت‌های روزانه» حذف شد تا هر دو تب کاملاً جمع‌وجور، متعادل و تراز باشند.',tag:'نسخه ۲.۳۷'},{t:'پنل دو تبه (سبک کلش رویال) برای مأموریت‌ها و برترین‌های هفته',b:'ستون راست لابی به پنل دو تبهٔ «مأموریت‌ها» و «برترین‌ها» مجهز شد تا هر دو بخش فضای کامل و مرتب داشته باشند و دکمه‌های رتبه‌بندی، تلگرام و اینستاگرام بدون بریدگی نمایش داده شوند.',tag:'نسخه ۲.۳۶'},{t:'جمع‌وجور کردن و تراز فشردهٔ کادر رویدادهای ستون راست لابی',b:'پدینگ و ارتفاع اضافی کادر رویدادهای ستون راست لابی کاهش یافت تا جمع‌وجور، ریسپانسیو و هم‌تراز با مأموریت‌های روزانه و برترین‌های هفته باشد.',tag:'نسخه ۲.۳۵'},{t:'اصلاح نوار پیشرفت مأموریت‌های روزانه و تراز کادر رویدادهای لابی',b:'نوار پیشرفت مأموریت‌های روزانه بلندتر و خواناتر شد تا اعداد پیشرفت (مانند ۴ / ۲۵) کاملاً واضح دیده شوند. همچنین کادر رویدادهای ستون راست لابی تراز شد تا متن، نقطه‌های اسلاید، فلش‌ها و نوار پایینی هیچ تداخلی با هم نداشته باشند.',tag:'نسخه ۲.۳۴'},{t:'به‌روزرسانی احتمال صندوق‌ها و کارت قاب‌دار ۲۴ ساعته در گردونهٔ شانس',b:'جدول احتمال صندوق‌ها با جزئیات صندوق‌های نبرد و صندوق‌های اختصاصی رویداد (بدون شمش و با تضمین ۲۵تایی) به‌روزرسانی شد. همچنین کارت جایزهٔ گردونهٔ شانس هر ۲۴ ساعت تغییر می‌کند، با قاب و بک‌گراند کامل نمایش داده می‌شود و با کلیک روی آن صفحهٔ کامل جزئیات و قدرت‌های کارت باز می‌شود.',tag:'نسخه ۲.۳۳'},{t:'پیش‌نمایش ژنرال روز ۳۰ تقویم و حذف عملیات آخر هفته',b:'در تقویم فرماندهی ۳۰ روزه، با کلیک روی جایزهٔ روز ۳۰ صفحهٔ کامل جزئیات ژنرال طلایی باز می‌شود. همچنین عملیات آخر هفته به‌طور کامل از بازی حذف شد.',tag:'نسخه ۲.۳۲'},{t:'کارت طلایی تقویم ۳۰ روزه، مهر پروندهٔ تکمیل‌شده و خوانایی تیتر آلبوم',b:'جایزهٔ روز ۳۰ تقویم فرماندهی به ژنرال طلایی استاندارد تغییر کرد، مهر «تحویل و ثبت شد» به‌شکل کج و دقیق وسط پروندهٔ تکمیل‌شده قرار گرفت و تیتر بخش‌های روزانه/هفتگی/ویژهٔ دفترچه آلبوم خوانا و شفاف شد.',tag:'نسخه ۲.۳۱'},{t:'ثابت‌شدن پنل انتخاب کارت و جمع‌وجور کردن بایگانی تکراری',b:'در صفحهٔ چالش کارت‌ها، پنل بالایی (جایگاه کارت‌های انتخابی و دکمه‌ها) کاملاً ثابت شد، با کلیک روی کارت‌ها دیگر صفحه به پایین نمی‌پرد و ارتفاع اضافی کارت‌های تکراری حذف شد تا انتخاب کارت‌ها راحت و سریع باشد.',tag:'نسخه ۲.۳۰'},{t:'تقویم ۳۰ روزه با کارت طلایی استاندارد و قاب اصلی کارت‌های تکراری',b:'کارت رویداد از تقویم فرماندهی ۳۰ روزه حذف شد و جای آن کارت طلایی/افسانه‌ای استاندارد قرار گرفت. همچنین کارت‌های بایگانی تکراری به قاب اصلی خودشان برگشتند، کادر تیرهٔ روی چهره برداشته شد و تعداد دفعات دریافت زیر هر کارت نمایش داده می‌شود.',tag:'نسخه ۲.۲۹'},{t:'بازطراحی سریع و شفاف بایگانی کارت‌های تکراری',b:'بخش «بایگانی کارت‌های تکراری مجاز» در آلبوم با کارت‌های سبک و شفاف بازطراحی شد: چهرهٔ هر ژنرال، نام، کشور، رده و دقیقاً تعداد دفعاتی که هر کارت را گرفته‌اید مشخص است و لگ اسکرول کاملاً برطرف شد.',tag:'نسخه ۲.۲۸'},['۲.۲۷ · اصلاح کامل صندوق رویدادها (تصویر صندوق، تضمین ۲۵تایی، اسکرول جداگانه و دکمه بستن) و بزرگ‌تر شدن شمش و کلید','نشان شمش و کلید در نوار بالا بزرگ‌تر شد و دکمه «+» فقط برای شمش (با ورود مستقیم به بخش شمش فروشگاه) قرار گرفت. در پنجره صندوق رویدادها، دکمه بستن هماهنگ با بقیه بخش‌ها شد، بخش صندوق ثابت (بدون اسکرول) و فقط لیست ژنرال‌ها اسکرول‌شونده شد، هنگام باز کردن هر صندوق رویداد تصویر اختصاصی همان صندوق نمایش داده می‌شود و باگ پر نشدن نوار تضمین ۲۵تایی برطرف گردید.'],['۲.۲۶ · حذف شمش از صندوق رویداد، بازطراحی صندوق رویدادها با تم فصلی، حذف دکمه + و حذف موقت تورنمنت','شمش از صندوق‌های رویداد به‌طور کامل حذف شد، پنجره «صندوق رویدادها» و «فروشگاه» هر دو با تم رنگی فصل فعال (پاییزی، زمستانی و...) هماهنگ و بازطراحی شدند، دکمه‌های «+» کنار کلید و شمش در نوار بالا برداشته شدند و بخش تورنمنت تا اطلاع ثانوی از لابی حذف گردید.'],['۲.۲۵ · ثابت‌سازی ابعاد پنجره بتل پس در تمام تب‌ها و خوانایی کامل متن‌ها','عرض و ارتفاع پنجره بتل پس در تمام تب‌ها (مسیر جوایز، مأموریت‌های هفته، ارتقای سطح، قوانین و توکن) کاملاً ثابت شد تا هنگام جابه‌جایی بین تب‌ها کادر کوچک و بزرگ نشود. همچنین برای تمام ردیف‌ها و کارت‌های متنی پس‌زمینه شیشه‌ای تیره با کنتراست بالا قرار داده شد تا همه متن‌ها کاملاً خوانا و شفاف باشند.'],['۲.۲۴ · حذف کامل متن «۰ شمش» از صندوق‌ها و تکمیل پس‌زمینه و چیدمان بتل پس لابی','متن «+۰ شمش» هنگام باز کردن صندوق‌ها به‌طور کامل حذف شد تا فقط کارت‌های دریافتی نمایش داده شوند. همچنین لوگوی D-Day بتل پس روی صفحه اصلی لابی به سمت چپ منتقل و پس‌زمینه پیکسلی عملیات نرماندی با اولویت کامل جایگزین رنگ نارنجی قبلی شد.'],['۲.۲۳ · حذف شمش از صندوق‌ها، جداسازی کامل کارت‌های رویداد و بازطراحی کارت بتل پس در لابی','شمش از تمام صندوق‌های بازی حذف شد و صندوق‌ها اکنون فقط کارت ژنرال می‌دهند. کارت‌های رویدادها از صندوق‌های معمولی (برنزی، نقره‌ای، طلایی، افسانه‌ای و رایگان) جدا شدند و هر رویداد (کریسمس، یلدا، پاییزی، زمستانی و دومزدی) صندوق اختصاصی خودش را دارد. کارت بتل پس روی صفحه اصلی لابی نیز با پس‌زمینه پیکسلی عملیات نرماندی و لوگوی اختصاصی لنگر و ستاره D-Day بازطراحی شد.'],['۲.۲۲ · بازطراحی کامل فروشگاه ستاد به سبک فروشگاه بازی‌های استراتژیک مدرن','فروشگاه ستاد با الهام از طراحی فروشگاه بازی‌های برتر استراتژیک (Clash Royale و Call of War) به‌طور کامل بازطراحی شد: بنر پیشنهاد ویژه امروز با درخشش متحرک، ردیف ۴تایی پیشنهادهای روزانه با ریبون تخفیف و رایگان، کارت‌های صندوق با هاله نوری بر اساس کمیابی، دکمه‌های خرید سه‌بعدی برجسته، تب‌بندی طلایی و هدر اختصاصی تدارکات فرماندهی.'],['۲.۲۱ · ۲۸ نشان پیکسلی منحصربه‌فرد برای تمام ۲۸ درجه نظامی','برای هر ۲۸ درجه نظامی (از سرباز ۱، ۲، ۳ و سرجوخه ۱، ۲، ۳ تا گروهبان، استوار، ستوان، سروان، سرگرد، سرهنگ، سرتیپ، سرلشکر، سپهبد و فیلدمارشال کل) نشان پیکسلی اختصاصی و متمایز در ادامه سبک نشان‌های اصلی طراحی و جایگزین شد تا هیچ دو درجه‌ای عکس تکراری نداشته باشند.'],['۲.۲۰ · بازطراحی کامل پنجره خرید و جشن فعال‌سازی بتل پس نرماندی','پنجره ارتقا و خرید بتل پس با بنر پیکسلی عملیات نرماندی، پیش‌نمایش زنده کارت‌های آیزنهاور و رومل نرماندی و اسکین‌های پیکسلی D-Day و مقایسه دو کارت ژنرال و فیلد مارشال بازطراحی شد. همچنین صفحه جشن فعال‌سازی پس از خرید بتل پس با پرتوهای طلایی متحرک، جرقه پیروزی و نمایش جوایز بازشده اضافه گردید.'],['۲.۱۹ · رفع باگ کلید بازگشایی صندوق، افکت انیمیشنی قاب نرماندی و تم کامل پیکسلی نرماندی در بتل پس','باگ مصرف شدن کلید بتل پس بدون باز شدن صندوق («این پک هنوز آماده نیست») به‌طور کامل برطرف شد و کلید بلافاصله صندوق را باز می‌کند. افکت انیمیشنی اختصاصی روی خودِ قاب کارت‌های نرماندی (نوار نور طلایی متحرک دور تا دور قاب فولادی، درخشش ستاره بالای قاب و برق پرچ‌های گوشه) اضافه شد و کادرهای آبی بتل پس به تم کامل پیکسلی دوبعدی نرماندی (فولادی-خاکی-برنجی) تبدیل گردید.'],['۲.۱۸ · رفع کامل نمایش چهره کارت‌ها در بتل پس، پس‌زمینه پیکسلی دوبعدی نرماندی و نورپردازی سه‌بعدی اسکین‌های D-Day','مشکل پوشانده شدن چهره ژنرال‌ها روی تمام کارت‌های بتل پس کاملاً برطرف شد، پس‌زمینه آبی قبلی بتل پس با منظره پیکسلی دوبعدی عملیات نرماندی (ساحل اوماها، ناوگان و جنگنده‌های D-Day) جایگزین گردید و هر ۴ اسکین نرماندی با نورپردازی و سایه‌زنی پیکسلی سه‌بعدی دقیق‌تر ارتقا یافتند.'],['۲.۱۷ · بازطراحی پیکسلی ۳۲بیتی اسکین‌های D-Day و پس‌زمینه سینمایی بتل پس نرماندی','هر ۴ اسکین نرماندی دموکراسی (جنگنده P-51 با بدنه آلومینیومی و ۵ نوار تهاجم D-Day، تانک شرمن راینو با تیغه خاربر کولین و کیسه شن، پیاده‌نظام ساحل اوماها با کلاهخود خط سفید و یونیفرم M1941، و نبردناو USS Texas با استتار دریایی Measure 32) با پیکسل‌آرت ۳۲بیتی دقیق و هم‌راستا با بدنه واقعی یگان‌ها بازطراحی شدند و پس‌زمینه سینمایی عملیات نرماندی به پنجره بتل پس اضافه گردید.'],['۲.۱۶ · اسکین‌های پیکسلی واقعی D-Day، قاب متحرک فولادی-طلایی نرماندی و اصلاح پرتره کارت‌ها در بتل پس','طراحی پیکسلی اختصاصی روی هر ۴ اسکین نرماندی دموکراسی (نوارهای تهاجم بال جنگنده، شاخک‌های خاربر و کیسه شن تانک شرمن، کلاهخود خط‌سفید پیاده‌نظام اوماها و استتار دازل نبردناو نپتون) انجام شد و دقیقاً همان اسکین‌ها در بتل پس و خزانه اسکین‌ها نمایش داده می‌شوند. رنگ سبز دومزدی از کارت‌های نرماندی حذف و قاب فولادی-برنجی نرماندی با انیمیشن درخشش متحرک قاب و نورافکن طلایی جایگزین شد و نمایش چهره ژنرال‌ها روی کارت‌های بتل پس کاملاً اصلاح گردید.'],['۲.۱۵ · قاب اختصاصی نرماندی، اسکین‌های D-Day دموکراسی و رفع تکرار ژنرال‌ها','قاب و پس‌زمینه کارت‌های نرماندی (D-Day) از صفر با بدنه فولادی پرچ‌شده، نوارهای تهاجم و صحنه ساحل نرماندی طراحی شد (جدا از قاب افسانه‌ای). ۴ اسکین نرماندی برای یگان‌های دموکراسی (پیاده، تانک، جنگنده و نبردناو) به خزانه اسکین‌ها با قفل بتل پس و به نقشه مچ اضافه شد. تکرار کارت‌های ژنرال‌های نرماندی در لیست کالکشن برطرف و زیرمجموعه ژنرال اصلی قرار گرفتند.'],['۲.۱۴ · بتل پس ماهانه (۱ تا ۳۰) و طراحی ویژه کارت نرماندی','بتل پس به‌صورت ماهانه با ریست خودکار در ابتدای هر ماه و مسیر جوایز ۱ تا ۳۰ بازطراحی شد. طراحی کارت ژنرال‌های نرماندی بتل پس با نورافکن‌های D-Day، نوارهای تهاجم، درخشش زمردی-طلایی و جرقه متحرک ارتقا یافت و اوورال آن‌ها روی سطح متعادل و معمولی (۷۸ تا ۸۰) تنظیم شد.'],['۲.۱۳ · بازطراحی کامل صفحه ورود (لاگین) و صفحه لودینگ به سبک Call of War','طراحی سینمایی و اصیل صفحه لودینگ با پس‌زمینه ناو هواپیمابر و ناوگان دریایی، لوگوی طلایی شناور در آسمان، نوار پیشرفت باریک طلایی و بخش «آیا می‌دانستید؟» دقیقاً به سبک Call of War؛ و بازطراحی صفحه ورود با پس‌زمینه قایق پیاده‌سازی ساحل نرماندی، پنل فولادی پرچ‌شده نظامی و دکمه سبز زیتونی کلاسیک Call of War.'],['۲.۱۲ · بازگرداندن سایز بزرگ و خوانای اسکیل‌ها و تراز افقی مدال‌ها در پایین پشت کارت','بازگرداندن اندازه اصلی و خوانای اسکیل‌ها در پشت کارت ژنرال‌ها و چیدمان افقی و متوازن مدال‌های افتخار در پایین کارت با آیکون پیکسلی، نام و بونوس خوانا و بدون اسکرول.'],['۲.۱۱ · حذف کامل حالت اسکرولی از پشت کارت ژنرال‌ها و لیست درجات','چیدمان فشرده و تمیز اسکیل‌ها و مدال‌ها در پشت کارت ژنرال‌ها و پنجره درجات تا بدون هیچ اسکرولی به‌صورت کامل و خوانا در یک نما دیده شوند.'],['۲.۱۰ · سیستم خودکار مدال‌های ژنرال‌ها و نمایش کامل مدال‌ها در پشت کارت','حذف امکان نصب دستی مدال توسط بازیکن؛ اکنون هر ژنرال مدال‌های تخصصی خود را به‌صورت خودکار بر اساس رسته، مهارت‌ها و افتخارات میدانی دریافت می‌کند. همچنین در پشت کارت تمام ژنرال‌ها (به‌جای آیکون‌های برف و صحرا و...)، زیر اسکیل‌ها تصویر، نام، بونوس و توضیحات کامل مدال‌های همان ژنرال نمایش داده می‌شود.'],['۲.۰۹ · سیستم کامل ۲۸ درجه نظامی (سرباز ۱ تا ۳، سرجوخه ۱ تا ۳، گروهبان، استوار، ستوان، سروان، سرگرد، سرهنگ تا فیلدمارشال) با ارتقای سخت‌تر','افزودن ۲۸ درجه نظامی کامل و مرحله‌به‌مرحله (سرباز ۱، ۲، ۳؛ سرجوخه ۱، ۲، ۳؛ گروهبان ۱، ۲، ۳؛ استوار ۱، ۲، ۳؛ ستوان ۱، ۲، ۳؛ سروان ۱، ۲، ۳؛ سرگرد ۱، ۲، ۳؛ سرهنگ ۱، ۲، ۳؛ سرتیپ، سرلشکر، سپهبد و فیلدمارشال کل) به همراه منحنی تجربه (XP) بسیار چالشی‌تر و حذف جهش خودکار درجه پس از یک برد، تا بالا رفتن سطح واقعاً ارزشمند و سخت باشد.'],['۲.۰۸ · حذف قطعی پس‌زمینه قهوه‌ای فصل از پشت تمام کارت‌های ژنرال','رفع تداخل استایل تم فصل که گرادیان قهوه‌ای (linear-gradient) پشت کارت ژنرال در صفحه باز کردن بسته ایجاد می‌کرد؛ اکنون پشت همه کارت‌ها کاملاً شفاف و بدون هیچ مستطیل قهوه‌ای است و فقط هاله نوری نرم پشت سپر کارت دیده می‌شود.'],['۲.۰۷ · حذف کادر و پس‌زمینه مستطیلی قهوه‌ای پشت کارت ژنرال‌ها','حذف کامل پس‌زمینه و کادر مستطیلی قهوه‌ای پشت تمام کارت‌های ژنرال در صفحه باز کردن بسته و کلکسیون، و جایگزینی آن با هاله نوری نرم و تمیز دقیقاً منطبق بر شکل سپر کارت.'],['۲.۰۶ · ارتقای رزولوشن و جزئیات فوق‌دقیق پیکسلی نقشه جهان','افزایش تقریباً ۲ برابری وضوح پیکسلی نقشه (STEP 1.8) برای ظرافت بیشتر خطوط و عوارض، افزودن ۳ مدل درخت پیکسلی (بلوط، کاج و نخل صحرایی)، رشته‌کوه‌های آلپی ۱۳×۱۰ با سایه آبی و قله برفی، دره‌های سرسبز کنار رودخانه‌ها (حتی در کنار نیل)، بافت شهری پیکسلی زیر شهرها، عمق ۶لایه دریا و شبکه تاکتیکی با تقاطع‌های ظریف.'],['۲.۰۵ · بازطراحی کامل گرافیک پیکسلی نقشه جهان (جنگل‌ها، رودخانه‌ها، کوه‌ها، دریا و شبکه تاکتیکی)','ارتقای جامع نقشه پیکسلی بازی به سبک تاکتیکی جنگ جهانی دوم: افزودن خوشه‌های درخت پیکسلی از بالا با سایه و نورپردازی در جنگل‌ها و دشت‌ها، رودخانه‌های پیکسلی آبی پررنگ با ساحل تیره و درخشش آب، قله‌های کوه پیکسلی برفی و تپه‌های برجسته، دریای آبی عمیق با کم‌عمقی فیروزه‌ای ساحل و کف موج، و شبکه مختصات تاکتیکی ظریف بدون هیچ افت فریم.'],['۲.۰۴ · چیدمان تمیزتر پرچم بالای پرتره ژنرال روی نقشه','جابجایی پرچم کوچک کشور به بالای کادر ژنرال برای تمام ارتش‌های دشمن، متحد و بی‌طرف روی نقشه تا پرتره ژنرال مستقیماً روی نشان یگان بنشیند و پرچم به‌شکل مرتب در بالای آن قرار بگیرد.'],['۲.۰۳ · نمایش پرتره ژنرال بالای سر ارتش‌های دشمن و بی‌طرف روی نقشه','رفع باگ مخفی ماندن عکس ژنرال بالای سر ارتش‌های دشمن روی نقشه؛ اکنون هر ارتش دشمن که در دید شماست یا در حال نبرد است و فرمانده دارد، پرتره ژنرال خود را با نوار قرمز بالای سر یگان روی نقشه نمایش می‌دهد.'],['۲.۰۲ · فعال‌سازی کامل انیمیشن باد خوردن پرچم در همه بخش‌های ژنرال و کارت‌های ویژه','رفع باگ عدم اعمال کلاس موج پرچم روی کارت‌هایی که تم ویژه دارند ولی پس‌زمینه پرچم کشور می‌گیرند (مثل رومل نرماندی)، و فعال‌سازی کامل انیمیشن موج و سایه‌روشن باد روی همه کارت‌های ژنرال در پنجره نبرد، نوار ارتش و پنجره انتخاب ژنرال.'],['۲.۰۱ · رفع کامل باگ توقف انیمیشن باد خوردن پرچم ژنرال‌ها در پنجره نبرد','رفع تداخل CSS که انیمیشن حرکت و موج‌دار شدن پرچم پشت ژنرال‌ها را در پنجره نبرد و نوار ارتش قفل می‌کرد؛ اکنون پرچم تمام کشورها (آلمان، ژاپن، ایتالیا، بریتانیا و...) با حرکت موجی زنده و سایه‌روشن باد در پشت ژنرال به اهتزاز درمی‌آید.'],['۲.۰۰ · اصلاح کادر ژنرال، موج پرچم‌ها و اسکین واقعی یگان‌ها در پنجره نبرد','اصلاح کامل ابعاد کادر ژنرال‌ها در بالای پنجره نبرد تا هیچ پرتره‌ای از کادر بیرون نزند؛ طراحی مجدد موج و چین‌خوردگی پیکسلی پرچم‌های آلمان، ژاپن و ایتالیا پشت کارت ژنرال‌ها هم‌سطح پرچم در حال اهتزاز بریتانیا؛ و رفع باگ نمایش تانک دموکرات در نبرد به‌طوری که هر یگان در صحنه نبرد و کارت‌های پایین با ایدئولوژی کشور خود و اسکین فعال (مانند تانک صحرای آفریقا) نمایش داده شود.'],['۱.۹۹ · بازطراحی پنجره نبرد به سبک Hearts of Iron 4 با پس‌زمینه‌های پیکسلی اقلیم و تراز کامل ژنرال‌ها','بازطراحی کامل پنجره نبرد با تراز دقیق پرتره هر دو ژنرال (رفع کامل بیرون‌زدگی کادر)، افزودن پس‌زمینه‌های تمام‌پیکسلی و کدنویسی‌شده برای همه اقلیم‌ها (صحرا، جنگل، کوهستان، تپه، دشت، شهر، برفی و دریا) به سبک HOI4 و نمایش واضح تیراندازی، لگد شلیک، خط هدف‌گیری، انفجار اصابت و نوار سلامت روی هر یگان تا دقیقاً مشخص باشد کدام نیرو به کدام نیرو شلیک می‌کند.'],['۱.۹۸ · بازطراحی پیکسلی و تمیز لوگوی سپر ژاپن و آلمان کنار OVR کارت‌ها','طراحی دستی و تمام‌پیکسلی سپر خورشید تابان ژاپن امپراتوری (۸ پرتوی تمیز و متقارن) و اصلاح کامل تقارن، پیکسل‌ها و حذف لبه اضافی سپر صلیب آهنین آلمان ۱۹۳۹ در کنار OVR کارت‌ها.'],['۱.۹۷ · پرچم‌های تاریخی پیکسلی و کدنویسی‌شده آلمان ۱۹۳۹، ژاپن امپراتوری و ایتالیای پادشاهی','بازطراحی صددرصد کدنویسی‌شده و پیکسلی پرچم‌ها، سپرها و پس‌زمینه‌های کارت برای آلمان ۱۹۳۹ (نسخه تاریخی سانسورشده با صلیب آهنین)، ژاپن امپراتوری (خورشید تابان ۱۶ پرتویی) و ایتالیای پادشاهی (سه‌رنگ همراه با سپر و تاج ساووی) در هر دو بخش لابی و نبرد.'],['۱.۹۶ · اسکین کدنویسی‌شده تانک متوسط صحرای آفریقا (فاشیست)','افزودن اسکین پیکسلی تمام‌کدنویسی‌شده «تانک متوسط صحرای آفریقا» برای تانک متوسط فاشیستی با استتار شنی RAL 8000 سپاه آفریقا، لکه‌های زیتونی صحرا، نوار شناسایی سپید روی بدنه و زنجیرهای خاک‌گرفته (همگام در لابی و نبرد).'],['۱.۹۵ · پرتره پیکسلی ۳۲ بیتی خالص و تیز اروین رومل','تولید کاملاً از صفر پرتره پیکسلی ۳۲ بیتی واقعی برای اروین رومل با بلوک‌های پیکسلی تیز و بدون هیچ‌گونه محوشدگی (فرمت Lossless)، همراه با کلاه و عینک صحرایی، نشان‌های یقه، سردوشی‌های طلایی و روبان مدال سینه.'],['۱.۹۴ · بازطراحی نهایی پرتره اروین رومل با کلاه خوش‌فرم و مقیاس دقیق کارت‌ها','بازطراحی کامل و دقیق پرتره پیکسلی اروین رومل با فرم طبیعی‌تر و خوش‌فرم‌تر کلاه و عینک صحرایی، مقیاس بزرگ‌تر و نزدیک‌تر چهره و بافت پیکسلی کاملاً هماهنگ با کارت‌های مانشتاین و گودریان.'],['۱.۹۳ · طراحی از صفر پرتره پیکسلی جدید اروین رومل با یونیفرم کامل','طراحی کاملاً جدید از صفر برای کارت اروین رومل با پیکسلی خالص، چهره مصمم، یونیفرم خاکستری نظامی، نشان‌های یقه سرخ‌وطلایی، سردوشی‌های بافته‌شده، روبان مدال‌های سینه و عینک صحرایی دقیقاً هماهنگ با مانشتاین و گودریان.'],['۱.۹۲ · پیکسلی‌سازی دقیق و هم‌مقیاس کارت اروین رومل با مانشتاین و گودریان','تبدیل دقیق پرتره اروین رومل به گرید پیکسلی واقعی ۹۶×۹۶ (بدون محوشدگی و با بزرگ‌نمایی پیکسلی خالص)، تراز کامل ارتفاع سر و شانه‌ها، تنظیم رنگ پوست و افزودن روبان مدال سینه دقیقاً هم‌سبک کارت‌های مانشتاین و گودریان.'],['۱.۹۱ · ارتقای واقع‌گرایی، یونیفرم و مدال‌های پرتره پیکسلی اروین رومل','بازطراحی واقع‌گرایانه‌تر پرتره پیکسلی اروین رومل با جزئیات ریز پیکسلی هم‌سطح مانشتاین و گودریان، همراه با کت نظامی یقه‌باز، سردوشی‌های بافته‌شده طلایی، روبان مدال‌های سینه و کلاه با عینک صحرایی.'],['۱.۹۰ · بازطراحی چهره پیکسلی اروین رومل هماهنگ با سایر کارت‌ها','بازطراحی چهره و پرتره پیکسلی اروین رومل با فرم صورت طبیعی‌تر، چهره مصمم و عینک صحرایی دقیقاً هم‌سبک و هم‌مقیاس سایر فرماندهان بازی (مانشتاین و گودریان).'],['۱.۸۹ · رفع باگ نمایش ایدئولوژی هواپیمای چترباز + لوگوی سپردار هماهنگ برای اسکیل‌های هوابرد','رفع کامل باگ شناسایی ایدئولوژی در هواپیمای ترابری چتربازان تا کشورهای فاشیست (Ju-52 سه‌موتوره)، کمونیست (Li-2 با برجک سقف) و دموکرات (C-47) هرکدام هواپیمای کدنویسی‌شده پیکسلی اختصاصی خودشان را داشته باشند؛ و بازطراحی لوگوی دو اسکیل «یورش چتربازان» (سپر قرمز طلایی) و «عملیات هوابرد» (سپر سبز طلایی) دقیقاً هم‌سبک سایر اسکیل‌های بازی.'],['۱.۸۸ · اسکیل‌های هوابرد چتربازان + هواپیماهای ترابری اختصاصی هر ایدئولوژی','افزودن دو اسکیل پیکسلی جدید «یورش چتربازان» (افزایش آتش چتربازان) و «عملیات هوابرد» (کاهش زمان سوار شدن در فرودگاه و تقویت دفاع چتربازان) و اختصاص آن‌ها به فرماندهان هوابرد (اشتودنت، ریجوی، تیلور، گاوین و سوسابوفسکی)؛ همچنین طراحی کدنویسی‌شده و کاملاً متمایز هواپیماهای ترابری پیکسلی برای هر ایدئولوژی (C-47 دموکراسی، Ju-52 سه‌موتوره فاشیستی و Li-2 با برجک سقف کمونیستی).'],['۱.۸۷ · پرواز عبوری اسپاون چترباز + سوار شدن ۱ دقیقه‌ای در فرودگاه + رنگ‌بندی دقیق هاشور و پر شدن تدریجی استان‌ها','در زمان ساخت/اسپاون اولیه چترباز، هواپیما پس از رها کردن نیرو مستقیماً عبور کرده و دور نمی‌زند؛ اعزام مجدد چترباز فقط در استان‌های دارای فرودگاه و پس از ۱ دقیقه واقعی سوار شدن (با تایمر زنده روی نقشه) انجام شده و هواپیما پس از چترریزی به فرودگاه بازمی‌گردد؛ همچنین رنگ هاشور قرمز-سفید نبرد و سبز-سفید تصرف دقیقاً مطابق طرح مرجع تنظیم و پر شدن تدریجی تصرف برای همه استان‌ها (شهر و روستا) فعال شد.'],['۱.۸۶ · برخاست، پرواز و فرود واقعی هواپیمای ترابری چترباز از فرودگاه','هواپیمای ترابری چتربازها اکنون دقیقاً مانند سایر هواپیماهای بازی از باند فرودگاه مبدأ بلند می‌شود (اوج‌گیری تدریجی با سایه)، مسیر پرواز را تا منطقه فرود طی می‌کند، چتربازان را روی هدف رها می‌سازد و پس از یک چرخش نرم هوایی به فرودگاه مبدأ بازگشته و روی باند فرود می‌آید.'],['۱.۸۵ · هواپیمای ترابری و چتربازان پیکسلی از نمای ۹۰ درجه بالا','بازطراحی کامل هواپیمای ترابری چتربازها با موتور پیکسلی TOP90 (دقیقاً هم‌سبک و هم‌پالت سایر هواپیماهای بازی اما با بدنهٔ ترابری دو‌موتوره و نوارهای تهاجمی مجزا)؛ و طراحی چترهای بازشدهٔ چتربازان از نمای ۹۰ درجه مستقیم از بالا با سایهٔ همگرا روی زمین.'],['۱.۸۴ · رفع لگ حرکت نیروها + اصلاح رنگ هاشور تصرف + رفع باگ و طراحی پیکسلی چتربازها','رفع کامل افت FPS و حرکت پله‌ای تانک‌ها و یگان‌ها با حذف بازنقاشی سنگین نقشه و افزودن درون‌یابی نرم حرکتی؛ اصلاح هاشور استان‌های دارای دشمن به قرمز و سفید کمرنگ کج‌کجی و استان‌های در حال تصرف به سبز و سفید کمرنگ کج‌کجی؛ رفع باگ تصرف‌نشدن خاک پس از فرود چتربازها؛ و طراحی تمام‌پیکسلی هواپیمای ترابری و چتربازان در حال فرود مطابق سبک جنگ جهانی دوم بازی.'],['۱.۷۸ · بازطراحی افکت‌های نبرد، پاشش آب دریایی، جعبه‌های جنگ جهانی دوم و تورنمنت','بهبود کامل افکت شلیک جنگنده‌ها و یگان‌ها، افزودن پاشش و فواره آب در نبردهای دریایی، طراحی جعبه‌های نظامی واقعی جنگ جهانی دوم، بازطراحی بخش تورنمنت با تحویل شناسنامه روی دست ژنرال و تاییدیه ستاد جنگ، بازطراحی صفحات نبرد و انتخاب کشور، چیدمان جدید بخش ژنرال‌ها و افزایش FPS در سرعت بالا و موبایل.'],['۱.۷۲ · یکسان‌سازی اندازه مربع رعدوبرقی شلیک دوربرد','ثابت و یکسان‌شدن اندازه مربع رعدوبرقی (⚡) در کنار ارتش‌های چندردیفه (دارای توپخانه یا ناوگان) تا دیگر با زیاد شدن ردیف‌های نیرو بزرگ نشود و دقیقاً هم‌اندازهٔ سایر نیروها بماند.'],['۱.۷۱ · حالت مرگ روح اسکلتی برای نیروها','تبدیل افکت مرگ نیروها به روح اسکلتی پیکسلی شناور و درخشان (جمجمه و دنده‌های استخوانی با هالهٔ شبح‌آلود فیروزه‌ای و رَختِ مواجِ روح) که هنگام نابودی یگان‌ها از میدان نبرد به بالا صعود کرده و محو می‌شود.'],['۱.۷۰ · قوانین ساخت‌وساز روستا و بندر ساحلی + کادر تأیید حمله کشتی و دکمه آتش','در روستاها فقط ساخت فرودگاه مجاز است و در شهرها و روستاهای نزدیک ساحل می‌توان بندر (پایگاه دریایی) ساخت؛ همچنین دکمه «حمله / آتش» کشتی‌ها دقیقاً مانند درگ روی نیروهای زمینی دشمن (حتی در صورت نیاز به نزدیک‌شدن به ساحل) کار می‌کند و پیش از شروع حمله به کشور جدید، کادر تأیید «آیا می‌خواهید حمله کنید؟» نمایش داده می‌شود.'],['۱.۶۹ · حذف تعمیر خودکار هواپیما + حالت مرگ اسکلت نیروها','غیرفعال‌سازی کامل تعمیر خودکار هواپیماها در فرودگاه و ناو هواپیمابر؛ و افزودن حالت مرگ پیکسلی اسکلت روی میدان نبرد (با افکت افتادن اسکلت روی زمین یا جمجمه و استخوان شناور روی دریا) هنگام نابودی هر نیرو یا یگان.'],['۱.۶۸ · قفل هواپیما هنگام سوخت‌گیری + درگ حمله کشتی به دشمن','قفل کامل جابه‌جایی و پرواز هواپیماها در طول ۳۰ ثانیه سوخت‌گیری در فرودگاه؛ و اصلاح درگ کشتی روی نیروهای دشمن (حتی خارج از بُرد یا روی استان/آیکون دشمن) با اعلان جنگ خودکار، حرکت تا بُرد شلیک و گلوله‌باران مستقیم.'],['۱.۶۷ · رفع اندازه صفر مربع رعدوبرقی کشتی و توپخانه','اصلاح اندازه مربع حمله رعدوبرقی (⚡) کنار کادر کشتی‌ها، توپخانه‌ها و موشک‌اندازها هنگام شلیک دوربرد به نیروهای زمینی تا دقیقاً هم‌اندازه نبردهای دیگر نمایش داده شود.'],['۱.۶۶ · سرعت پایین جابه‌جایی هواپیما + حمله مستقیم کشتی به نیروی زمینی بدون نیاز به اعلان جنگ دستی','کاهش ۲.۶ برابری سرعت انتقال و جابه‌جایی هواپیماها بین فرودگاه‌ها؛ امکان قفل و شلیک مستقیم کشتی و توپخانه روی نیروهای زمینی/دریایی کشورهای غیرمتحد با اعلان جنگ خودکار هنگام زدن دستور حمله.'],['۱.۶۵ · حذف پرواز زنجیره‌ای فرودگاه‌به‌فرودگاه خارج از بُرد هواپیما','غیرفعال شدن پرش خودکار هواپیماها از فرودگاهی به فرودگاه دیگر برای مقاصد خارج از بُرد واقعی؛ هواپیما فقط در محدوده بُرد مستقیم خودش به فرودگاه مقصد منتقل می‌شود.'],['۱.۶۴ · تراز دقیق مربع رعدوبرقی کشتی و توپخانه کنار کادر نیرو','قرارگیری دقیق مربع حمله رعدوبرقی (⚡ با تایمر ۰:۰۵) کشتی‌ها، توپخانه‌ها و موشک‌اندازها دقیقاً کنار کادر سفید و نوار سلامت نیرو مشابه نبردهای زمینی.'],['۱.۶۳ · دیدبانی در صلح با کشتی‌ها، سوخت‌گیری ۳۰ ثانیه‌ای هواپیما، مربع نبرد رعدوبرقی برای کشتی/توپخانه و بازگشت درگ به حالت قبل','فعال شدن دیدبانی و مشاهده نیروهای کشورهای در حال صلح داخل برد دید کشتی‌ها و یگان‌ها؛ کاهش زمان سوخت‌گیری هواپیما به ۳۰ ثانیه واقعی (۰:۳۰)؛ نمایش دقیقاً همان مربع نبرد رعدوبرقی (⚡ با تایمر ۰:۰۵) برای کشتی‌ها، توپخانه و موشک‌اندازها هنگام شلیک؛ بازگرداندن درگ نیرو به کادر برچسب مثل قبل.'],['۱.۶۲ · گشت ۱:۳۰ و سوخت ۱:۰۰ واقعی، تایمر شلیک کشتی/توپخانه، کاهش سرعت پرواز، رفع لگ اتحاد و درگ مستقیم روی نیرو','تنظیم دقیق گشت هوایی روی ۱:۳۰ دقیقه واقعی و سوخت‌گیری روی ۱:۰۰ دقیقه واقعی با بازگشت و پرواز خودکار؛ افزودن تایمر ۵ ثانیه‌ای شلیک دوربرد برای کشتی‌ها، توپخانه و موشک‌اندازها روی نقشه؛ کاهش ~۴۵٪ سرعت پرواز هواپیماها؛ بهینه‌سازی سیستم دید متحدان برای رفع لگ و افت FPS؛ امکان درگ مستقیم با کلیک روی خود تصویر نیرو علاوه‌بر کادر برچسب.'],['۱.۶۱ · چرخه خودکار گشت هوایی، ارتقای واقعی ۲ دقیقه‌ای (سبک Call of War) و بالانس نبرد','ماندن هواپیماها در آسمان تا پایان کامل تایم گشت، بازگشت خودکار برای سوخت‌گیری و پرواز مجدد به منطقه گشت؛ واقعی شدن زمان ارتقای نیروها به دقیقاً ۲ دقیقه واقعی (۲:۰۰) با قوانین Call of War (توقف نیرو حین ارتقا و پرش مستقیم به بالاترین سطح پژوهش‌شده)؛ افزودن مزیت جاخالی سرعت یگان‌های سریع در دشت.'],['۱.۶۰ · اسکین اختصاصی بازیکن، مدال‌های پیکسلی در مچ، اسکیل‌های پدافند/ضدتانک/سنگر و حذف پنجره لول قدیمی','اعمال اسکین جنگنده صحرای آفریقا فقط روی جنگنده‌های خود بازیکن (نه هوش مصنوعی)؛ بازگرداندن آیکون و اختصاص اسکیل‌های پدافند، شکارچی تانک و سنگر به ژنرال‌ها؛ اضافه شدن هر ۱۱ مدال پیکسلی به بخش مدال ژنرال‌ها داخل خود مچ با اعلان زنده اثرشان در فایت؛ حذف کامل پنجره قدیمی لول؛ حذف بنر رویداد ویژه از داخل عملیات‌ها.'],['۱.۵۹ · رفع قطعی توقف ناگهانی وسط مچ','رفع خطای زمان اجرای `shortName` هنگام فعال شدن اسکیل ژنرال‌ها در نبرد و ایمن‌سازی کامل حلقه نبرد و هوش مصنوعی در برابر خطای ناگهانی تا بازی دیگر وسط مچ متوقف نشود.'],['۱.۵۸ · تراز و مرتب‌سازی نوار دکمه‌های بخش ژنرال‌ها','قرارگیری مرتب، هم‌عرض و هم‌ارتفاع هر ۴ دکمه چالش کارت (SBC)، اسکیل‌ها، مدال و اسکین در یک ردیف یکپارچه.'],['۱.۵۷ · اسکین جنگنده صحرای آفریقا روی موتور اصلی پیکسلی مچ (TOP90)','اتصال مستقیم اسکین استتار صحرای آفریقا (شن، لکه‌های زیتونی، دماغه زرد و نوار سفید) به تابع اصلی رسم جنگنده پیکسلی ۴۶×۴۷ روی نقشه مچ و پیش‌نمایش هم‌شکل آن در خزانه اسکین.'],['۱.۵۶ · اسکین جنگنده صحرای آفریقا کاملاً کدی و فعال روی نقشه مچ','تبدیل اسکین جنگنده فاشیستی صحرای آفریقا به پیکسل‌آرت تماماً کدی (بدون عکس) با رسم مستقیم روی نقشه مچ، باند فرودگاه و پنل نیروها هنگام فعال‌سازی.'],['۱.۵۵ · بخش اسکین یگان‌ها + اسکین جنگنده صحرای آفریقا','اضافه شدن دکمه «اسکین» در بخش ژنرال‌ها کنار مدال و طراحی اسکین پیکسلی ۳۲ بیتی جنگنده فاشیستی با استتار صحرای آفریقا (قابل فعال‌سازی و اعمال در مچ).'],['۱.۵۴ · اصلاح کامل سیستم مرزبندی و حمله ژنرال + هم‌سان‌سازی پرتره رومل','رفع باگ پیشروی نکردن نیروهای ژنرال هنگام زدن دکمه حمله (حذف قفل سبک دفاعی، کاهش آستانه تردید و یورش فوری به استان‌های دشمن در خط جبهه)؛ بازطراحی پرتره پیکسلی رومل دقیقاً هم‌اندازه و هم‌سبک با مانشتاین و گودریان.'],['۱.۵۳ · پرتره جدید و تمام‌رخ اروین رومل','بازطراحی پرتره پیکسلی ۳۲ بیتی اروین رومل با ایستادن کاملاً صاف و تمام‌رخ هماهنگ با بقیه کارت‌های فرماندهان.'],['۱.۵۲ · اصلاح تصرف شهر، نبرد ۵ ثانیه‌ای، بالانس کشتی‌ها و فعال‌سازی اسکیل در فایت','امکان ساخت سربازخانه/کارخانه و اعزام نیرو در شهرها و استان‌های تصرف‌شده از دشمن (بدون تخریب ساختمان‌ها پس از تصرف)؛ تغییر تایمر هر راند نبرد به ۵ ثانیه واقعی؛ کاهش آسیب بیش‌ازحد کشتی‌ها و جلوگیری از وان‌شات شدن نیروها؛ فعال‌سازی واقعی و نمایش زنده اسکیل‌های ژنرال‌ها بر اساس راند فایت روی نقشه.'],['۱.۵۱ · تایمر نبرد ۸ ثانیه‌ای','تغییر تایمر هر راند نبرد از ۹۰ ثانیه به ۸ ثانیه واقعی (۰:۰۸) روی نقشه و پنل نبرد برای ریتم سریع‌تر و هیجان‌انگیزتر درگیری‌ها.'],['۱.۵۰ · اقتصاد سخت‌گیرانه جنگی','کاهش حدود ۵۰٪ منابع اولیه و درآمد استان‌ها و پایتخت (پول، غذا، فولاد، بنزین و نیروی انسانی) تا ساخت و اعزام ارتش برای همه کشورها سخت‌تر، واقعی‌تر و استراتژیک‌تر شود.'],['۱.۴۹ · آپدیت بزرگ ستاد ۱۹۳۹','شروع سطح‌ها از لول ۰ و ۹ درجه نظامی؛ بازطراحی پروفایل به شکل دفترچه شناسنامه واقعی جنگ جهانی دوم؛ اتصال کامل مدال‌های بخش ژنرال‌ها به نبردهای مچ؛ طراحی مجدد پرتره پیکسلی رومل؛ ۴ صندوق تدارکات نظامی جنگ جهانی دوم؛ آیکون پیکسلی شمش طلا؛ انتقال رویداد ۸ کارته کسوف آهنین به کنار رویدادهای فصلی.'],['۱.۴۵ · بهینه‌سازی و پاکسازی','حذف تصاویر بلااستفاده و تکراری، کاهش حجم فایل و افزایش سرعت بارگذاری بازی.'],['۱.۴۲ · رویداد عملیات کسوف آهنین','اضافه شدن ۸ کارت فرمانده انحصاری با قاب انیمیشن‌دار تماماً کدی (بدون عکس قاب).'],['۱.۴۱ · تفکیک ایدئولوژی و هوش مصنوعی تهاجمی','تفکیک کامل ژنرال‌های فاشیست، دموکرات و کمونیست در مچ، تقویت جنگ‌های هوش مصنوعی و اتصال کامل پروفایل مچ به لابی.'],['۱.۴۰ · انیمیشن مرحله‌به‌مرحله صندوق','کندتر شدن انیمیشن باز شدن صندوق و پیشروی کلیکی مرحله‌به‌مرحله: صندوق ← پرچم ← اورال ← کارت سه‌بعدی.']];var _nw=_v149.concat((GAME.news&&GAME.news.length)?GAME.news:[]);overlay(`<div class="modal" style="width:min(660px,100%)">${X}<h3>تازه‌ها و پیام‌های ستاد · نسخه ۲.۷۰</h3>${_hqHtml}<div class="newsl">${_nw.map(it=>{var _isA=Array.isArray(it),_v=_isA?('نسخه‌ی '+it[0]):((it&&it.tag?it.tag+' · ':'')+(it&&it.t||'')),_t=_isA?it[1]:(it&&it.b||'');return `<div class="nw"><b>${esc(_v)}</b><p>${esc(_t)}</p></div>`;}).join('')}</div></div>`);};
$('#friendsBtn').onclick=()=>gameAct('online');
$('#setBtn').onclick=()=>gameAct('settings');
$('#cupchip').addEventListener('dblclick',()=>gameAct('ranks'));
function lvlIns(p){const e=$('#plvl');if(!e)return;if(GAME.ins){if(e.dataset.ins!==GAME.rank){e.innerHTML=GAME.ins;e.dataset.ins=GAME.rank||'1'}e.classList.add('ins')}else{e.textContent=fa(p.level);e.classList.remove('ins');delete e.dataset.ins}const x=$('#pxp');if(x&&GAME.rank)x.textContent=GAME.rank+' · سطح '+fa(p.level)}
function applyGame(d){
  GAME.on=true;Object.assign(GAME,d);
  const p=S.player;p.name=d.name||p.name;p.level=d.level;p.xp=d.xp;p.xpMax=d.xpMax;
  if(d.sound!==undefined&&soundOn!==d.sound){soundOn=d.sound;drawSound()}
  renderTop();
  
  $('#plvl').title=d.rank||'';
  renderGameMissions();
}
addEventListener('message',e=>{const d=e.data;if(d&&d.hubData===1){applyGame(d);try{wkState()}catch(_){}
 if(typeof d.level==='number'&&window.__lv!==d.level){window.__lv=d.level;try{window.__dock&&window.__dock()}catch(_){}}
 if(d.tutDone&&!S.tutRw){S.tutRw=1;const k=slotFree();if(k>=0)slotSet(k,{type:'gold',start:null});else S.player.bars=(Number(S.player.bars)||0)+40;S.player.bars=(Number(S.player.bars)||0)+15;save();try{renderTop();renderSlots()}catch(_){}
  setTimeout(()=>{try{sfx('league')}catch(_){}overlay(`<div class="modal tutrw">${X}<div class="tr-ic"><img alt="" src="${window.__SI.medal}"></div><h3>آموزش تمام شد، فرمانده!</h3><p>جایزهٔ اولین نبردت آماده است:</p><div class="tr-rw"><span class="pack gold"></span><b>پک طلایی</b><span>+</span><i class="ic ic-bar"></i><b>۱۵ شمش</b></div><p class="tr-n">پک در اسلات‌هایت است. حالا با هر سطح بخش تازه‌ای از ستاد باز می‌شود.</p><button class="gbtn" data-close>عالی!</button></div>`)},600)}}});

function cardView(s0){const src=(typeof s0==='string'&&s0)||BP_PREM[30][3];overlay(`<div class='cv cv-2d'>${X}<div class='cvs cvs-2d'><div class='cvc cvc-2d'><img src='${src}' alt='' draggable='false'></div></div><p class='cvh'>نمایش دو‌بعدی کارت</p></div>`)}document.addEventListener('click',e=>{if(e.target.closest('.vw')){e.stopPropagation();cardView()}},true);SHOP.push({id:'n_none',cat:'nameframe',n:'ساده',c:0},{id:'n_bronze',cat:'nameframe',n:'برنزی',c:1000},{id:'n_silver',cat:'nameframe',n:'نقره‌ای',c:2500},{id:'n_ember',cat:'nameframe',n:'آتشین',g:90},{id:'n_gold',cat:'nameframe',n:'طلایی',g:100,req:1},{id:'n_marshal',cat:'nameframe',n:'تاج مارشال',req:2});SCAT.frame[0]='قاب پروفایل';SCAT.nameframe=['قاب نام','nameframe'];if(!S.cos.eq.nameframe){S.cos.eq.nameframe='n_none'}S.cos.owned.n_none=1;if((S.bp.tier||0)>=2)S.cos.owned.n_marshal=1;save();function openShop(){}const pfI={star:['s','M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z'],bolt:['s','M13 2 4 14h7l-1 8 9-12h-7z'],shield:['s','M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z'],crown:['s','M3 8l4 4 5-7 5 7 4-4-2 11H5z'],gem:['s','M6 3h12l4 6-10 12L2 9z'],flag:['l','M5 21V4M5 4h12l-2 4 2 4H5'],cup:['l','M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8'],aim:['l','M12 3v5M12 16v5M3 12h5M16 12h5M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],atom:['l','M12 3c3 0 5 4 5 9s-2 9-5 9-5-4-5-9 2-9 5-9zM3 12c0 3 4 5 9 5s9-2 9-5-4-5-9-5-9 2-9 5z'],cal:['l','M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'],pack:['l','M5 8l7-4 7 4v8l-7 4-7-4zM5 8l7 4 7-4M12 12v8'],card:['l','M6 3h12v18H6zM9 7h6M9 11h6M9 15h3'],medal:['l','M8 3l4 6 4-6M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12z']};const pfIc=n=>pfI[n]?`<svg class='aic ${pfI[n][0]}' viewBox='0 0 24 24'><path d='${pfI[n][1]}'/></svg>`:(EMB[n]||'');const pfS=()=>GAME.stats||{};const pfA1=(id,n,d,i,v,g,r)=>({id,n,d,i,v:()=>+v()||0,g,r});const pfA=[pfA1('first','اولین قدم','یک نبرد را شروع کن','flag',()=>pfS().games,1,{c:300}),pfA1('vet10','کهنه‌سرباز','۱۰ بازی انجام بده','flag',()=>pfS().games,10,{c:800}),pfA1('win1','طعم پیروزی','اولین پیروزی را بگیر','cup',()=>pfS().wins,1,{c:500}),pfA1('win10','فرمانده پیروز','۱۰ بار پیروز شو','cup',()=>pfS().wins,10,{g:20}),pfA1('win50','افسانه‌ی میدان','۵۰ پیروزی به دست بیاور','crown',()=>pfS().wins,50,{g:60}),pfA1('kill100','شکارچی','۱۰۰ یگان دشمن را نابود کن','aim',()=>pfS().kills,100,{c:600}),pfA1('kill1000','قصاب جبهه','۱۰۰۰ یگان دشمن را نابود کن','aim',()=>pfS().kills,1000,{g:40}),pfA1('armor','ضدزره','۵۰ زرهی دشمن را نابود کن','land',()=>pfS().armor,50,{c:700}),pfA1('ships','گرگ دریا','۲۰ ناو را غرق کن','naval',()=>pfS().ships,20,{c:700}),pfA1('prov25','فاتح','۲۵ استان بگیر','flag',()=>pfS().provinces,25,{c:900}),pfA1('prov200','امپراتور','۲۰۰ استان بگیر','crown',()=>pfS().provinces,200,{g:50}),pfA1('nuke','عصر اتم','یک بمب اتم بینداز','atom',()=>pfS().nukes,1,{g:30}),pfA1('days30','پایداری','۳۰ روز فرماندهی کن','cal',()=>pfS().days,30,{c:500}),pfA1('days365','سال جنگ','۳۶۵ روز فرماندهی کن','cal',()=>pfS().days,365,{g:50}),pfA1('packs5','پک‌باز','۵ پک باز کن','pack',()=>S.packsOpened,5,{c:400}),pfA1('packs25','کلکسیونر پک','۲۵ پک باز کن','pack',()=>S.packsOpened,25,{g:25}),pfA1('gen5','ژنرال‌شناس','۵ ژنرال جمع کن','card',()=>Object.keys(S.coll).length,5,{c:600}),pfA1('gen12','ستاد کامل','۱۲ ژنرال جمع کن','card',()=>Object.keys(S.coll).length,12,{g:40}),pfA1('epic','حماسی','یک ژنرال حماسی یا افسانه‌ای بگیر','star',()=>Object.keys(S.coll).some(k=>G[k].rarity==='epic'||G[k].rarity==='legendary')?1:0,1,{g:20}),pfA1('cups','سرهنگ','به ۲۰۰۰ کاپ برس','cup',()=>S.player.cups,2000,{g:30}),pfA1('bp15','به یاد مارک میچر','به سطح ۱۵ بتل پس برس','shield',()=>S.bp.level,15,{c:800}),pfA1('bp30','تمام‌کننده','بتل پس را به سطح ۳۰ برسان','medal',()=>S.bp.level,30,{g:80}),pfA1('lvl50','پنجاه','به سطح ۵۰ فرمانده برس','bolt',()=>GAME.level||S.player.level,50,{g:40}),pfA1('style','خوش‌سلیقه','۱۰ آیتم شخصی‌سازی داشته باش','gem',()=>Object.keys(S.cos.owned).length,10,{c:500})];S.ach=S.ach||{};const pfAch=a=>{const v=Math.min(a.g,a.v()),f=v/a.g,got=S.ach[a.id],done=f>=1,rw=a.r.g?'◆ '+fa(a.r.g):num(a.r.c)+' سکه';return `<div class='pfa${done?' done':''}${got?' got':''}'><div class='aico'>${pfIc(a.i)}</div><div class='pfb'><b>${a.n}</b><small>${a.d}</small><div class='bar'><i style='width:${(f*100).toFixed(1)}%'></i></div><small>${num(v)} / ${num(a.g)} · جایزه: ${rw}</small></div><div class='pfact'>${got?`<span class='mxp'>✓</span>`:done?`<button class='gbtn' data-claim='${a.id}'>بگیر</button>`:''}</div></div>`};const pfMed=m=>`<div class='pfm${m.tier?'':' lock'}'>${m.svg}<b>${esc(m.n)}</b><small>${m.tier?'درجه‌ی '+((GAME.tn||[])[m.tier]||fa(m.tier)):'هنوز نگرفته‌ای'}</small><div class='bar' style='width:100%'><i style='width:${(m.f*100).toFixed(1)}%'></i></div><small>${num(m.v)} / ${num(m.goal)}</small></div>`;const pfEmp=t=>`<p class='nogame'>${t}</p>`;MENU.push(['پروفایل','M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.5 3.6-7 8-7s8 2.5 8 7',0]);$('#avatar').onclick=()=>openProfile();$('#pname').onclick=()=>openProfile();const PFIMG={"b1":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MCA2OCI+PHBhdGggZD0iTTMwIDQgTDU0IDEyIFYzMiBDNTQgNDggNDIgNTggMzAgNjQgQzE4IDU4IDYgNDggNiAzMiBWMTIgWiIgZmlsbD0iIzNhNTI2ZSIgc3Ryb2tlPSIjYjljOGQ4IiBzdHJva2Utd2lkdGg9IjIuNiIvPjxwb2x5Z29uIHBvaW50cz0iMzAsMTcgMzMuNSwyNS41IDQyLjUsMjYuMiAzNS44LDMyIDM3LjgsNDAuOCAzMCwzNi4yIDIyLjIsNDAuOCAyNC4yLDMyIDE3LjUsMjYuMiAyNi41LDI1LjUiIGZpbGw9IiNlNmYyZmYiLz48L3N2Zz4=","b2":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MCA2OCI+PHBhdGggZD0iTTMwIDQgTDU0IDEyIFYzMiBDNTQgNDggNDIgNTggMzAgNjQgQzE4IDU4IDYgNDggNiAzMiBWMTIgWiIgZmlsbD0iIzcwNGExMiIgc3Ryb2tlPSIjZmZkODZiIiBzdHJva2Utd2lkdGg9IjIuOCIvPjxwb2x5Z29uIHBvaW50cz0iMzAsMTYgMzQsMjUgNDQsMjUuOCAzNi40LDMyIDM4LjYsNDEuNiAzMCwzNi42IDIxLjQsNDEuNiAyMy42LDMyIDE2LDI1LjggMjYsMjUiIGZpbGw9IiNmZmYwYTgiLz48L3N2Zz4=","banner":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MjAgMTIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InZiX2ciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjJjODVjIi8+PHN0b3Agb2Zmc2V0PSI1MCUiIHN0b3AtY29sb3I9IiM5ZTZkMWMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmMmM4NWMiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNMjAgMjggTDkyIDI4IEw5MiA5OCBMNDAgOTggTDU4IDYzIFogTTUwMCAyOCBMNDI4IDI4IEw0MjggOTggTDQ4MCA5OCBMNDYyIDYzIFoiIGZpbGw9IiM1ZTNkMTIiIHN0cm9rZT0iI2Q5YWE0YiIgc3Ryb2tlLXdpZHRoPSIyLjIiLz48cGF0aCBkPSJNNzIgMTYgTDQ0OCAxNiBMNDY4IDYwIEw0NDggMTA0IEw3MiAxMDQgTDUyIDYwIFoiIGZpbGw9IiMxNzI0MzQiIHN0cm9rZT0idXJsKCN2Yl9nKSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHBhdGggZD0iTTg0IDI2IEw0MzYgMjYgTDQ1MCA2MCBMNDM2IDk0IEw4NCA5NCBMNzAgNjAgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyMjYsMTM4LC40NSkiIHN0cm9rZS13aWR0aD0iMS41Ii8+PC9zdmc+","ship":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDAgNzYiPjxwYXRoIGQ9Ik04IDUyIEwxMzIgNTIgTDExNiA2NiBMMTggNjYgWiIgZmlsbD0iIzQ2NzI5NCIgc3Ryb2tlPSIjMGIyMDMzIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMzIgNTIgTDQwIDM0IEg5MiBMMTAwIDUyIFoiIGZpbGw9IiNiN2RjZjAiIHN0cm9rZT0iIzBiMjAzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+PHJlY3QgeD0iNTIiIHk9IjIwIiB3aWR0aD0iMjQiIGhlaWdodD0iMTQiIHJ4PSIyIiBmaWxsPSIjZTRmNWZjIiBzdHJva2U9IiMwYjIwMzMiIHN0cm9rZS13aWR0aD0iMS44Ii8+PHJlY3QgeD0iOTQiIHk9IjQwIiB3aWR0aD0iMjYiIGhlaWdodD0iNCIgZmlsbD0iI2U0ZjVmYyIvPjxyZWN0IHg9IjE4IiB5PSI0MiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjQiIGZpbGw9IiNlNGY1ZmMiLz48L3N2Zz4=","em":["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMxYzQ4NjYiIHN0cm9rZT0iI2ZmZDg2YiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjZmZkODZiIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPlNBTFVURSE8L3RleHQ+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiM0YTJlMTYiIHN0cm9rZT0iI2ZmOTY0MiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjZmY5NjQyIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPkZJUkUhPC90ZXh0Pjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMxNDM2NTIiIHN0cm9rZT0iIzcyZTBmZiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjNzJlMGZmIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPkJPT00hPC90ZXh0Pjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMyNDRhMmEiIHN0cm9rZT0iIzljZjU4YyIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjOWNmNThjIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPlJFQURZITwvdGV4dD48L3N2Zz4=","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiM0ZjE4MmMiIHN0cm9rZT0iI2ZmODRhNCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjZmY4NGE0Ii8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPkFMRVJUITwvdGV4dD48L3N2Zz4=","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMxYTNjNDgiIHN0cm9rZT0iIzY2ZjBlMCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjNjZmMGUwIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPlJBREFSPC90ZXh0Pjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMzYjM2MWEiIHN0cm9rZT0iI2ZmZTQ3YSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjZmZlNDdhIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPkFDRSE8L3RleHQ+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMyYTI2NDgiIHN0cm9rZT0iI2M5YTZmZiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjYzlhNmZmIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPlZJQ1RPUlk8L3RleHQ+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMxZTM4NTgiIHN0cm9rZT0iIzljZWFmZiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBvbHlnb24gcG9pbnRzPSIzMiwxMiAzNS41LDIxLjUgNDUuNSwyMi4yIDM4LDI4LjUgNDAuNSwzOCAzMiwzMi44IDIzLjUsMzggMjYsMjguNSAxOC41LDIyLjIgMjguNSwyMS41IiBmaWxsPSIjOWNlYWZmIi8+PHRleHQgeD0iMzIiIHk9IjUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSI5LjUiIGZpbGw9IiNmZmZmZmYiPkZMRUVUPC90ZXh0Pjwvc3ZnPg=="]};function passBadge(t){if(!t)return '';return `<img class='pbadge' alt='' src='${t===1?PFIMG.b1:PFIMG.b2}'>`}Object.assign(STK,{e_n1:{n:'ملوان سلام‌دهنده',name:'ملوان سلام‌دهنده',svg:`<image href='${PFIMG.em[0]}' x='0' y='0' width='48' height='48'/>`},e_n2:{n:'افسر موافق',name:'افسر موافق',svg:`<image href='${PFIMG.em[1]}' x='0' y='0' width='48' height='48'/>`},e_n3:{n:'شلیک ناو',name:'شلیک ناو',svg:`<image href='${PFIMG.em[2]}' x='0' y='0' width='48' height='48'/>`},e_n4:{n:'ناوشکن',name:'ناوشکن',svg:`<image href='${PFIMG.em[3]}' x='0' y='0' width='48' height='48'/>`},e_n5:{n:'ناقوس کشتی',name:'ناقوس کشتی',svg:`<image href='${PFIMG.em[4]}' x='0' y='0' width='48' height='48'/>`},e_n6:{n:'پریسکوپ',name:'پریسکوپ',svg:`<image href='${PFIMG.em[5]}' x='0' y='0' width='48' height='48'/>`},e_n7:{n:'لنگر',name:'لنگر',svg:`<image href='${PFIMG.em[6]}' x='0' y='0' width='48' height='48'/>`},e_n8:{n:'جام پیروزی',name:'جام پیروزی',svg:`<image href='${PFIMG.em[7]}' x='0' y='0' width='48' height='48'/>`},e_n9:{n:'آژیر نبرد',name:'آژیر نبرد',svg:`<image href='${PFIMG.em[8]}' x='0' y='0' width='48' height='48'/>`}});SKINS.s_dazzle={n:'استتار دریایی',p:['#2e4a6b','#8a96a0','#d8dde0'],img:PFIMG.ship};SHOP.push({id:'f_s1',cat:'frame',n:'قاب آواتار فصل ۱',bp:1},{id:'b_navy',cat:'bubble',n:'قاب ناوگان',bp:1},{id:'s_dazzle',cat:'skin',bp:1},{id:'vb_navy',cat:'vban',n:'بنر پیروزی ناوگان',bp:1},{id:'vb_none',cat:'vban',n:'ساده',bp:1},{id:'e_n1',cat:'emoji',bp:1},{id:'e_n2',cat:'emoji',bp:1},{id:'e_n3',cat:'emoji',bp:1},{id:'e_n4',cat:'emoji',bp:1},{id:'e_n5',cat:'emoji',bp:1},{id:'e_n6',cat:'emoji',bp:1},{id:'e_n7',cat:'emoji',bp:1},{id:'e_n8',cat:'emoji',bp:1},{id:'e_n9',cat:'emoji',bp:1});S.cos.owned.vb_none=1;if(!S.cos.eq.vban)S.cos.eq.vban='vb_none';SHOP.push({id:'n_navy',cat:'nameframe',n:'ناوگان',bp:1});S.cos.owned.n_none=1;if(!S.cos.eq.nameframe)S.cos.eq.nameframe='n_none';for(const tr of ['f','p'])for(let l=1;l<=BP_MAX;l++){const r=(tr==='f'?BP_FREE:BP_PREM)[l];if(r&&r[0]==='ci'&&S.bp.claimed[tr+l])S.cos.owned[r[1]]=1}save();function drawBuy(main,done){const b=S.bp,P=S.player,left=BP_MAX-b.level;const price=n=>Math.round(n*40*(n>=10?.8:n>=5?.9:1));const O=[1,5,10,left].filter((n,i,a)=>n>0&&n<=left&&a.indexOf(n)===i);main.innerHTML=`<div class='bp-head'><h4>ارتقای سریع سطح</h4><small>هر سطح ◆ ${fa(40)} جم · خرید بیشتر ارزان‌تر است</small></div><div class='tokbar'><b>◆ ${num(P.gems)}</b> جم · سطح فعلی: ${fa(b.level)} از ${fa(BP_MAX)}</div>`+(left<=0?`<p class='nogame'>به سطح آخر رسیده‌ای.</p>`:`<div class='shop-grid'>${O.map(n=>{const c=price(n),off=P.gems<c;return `<div class='sitem'><div class='pv'><div style='font:700 30px var(--f-display);color:#a8481c'>+${fa(n)}</div></div><b>${n===left&&n>10?'تا سطح آخر':fa(n)+' سطح'}</b><small>${n>=5?'تخفیف '+fa(Math.round((1-c/(n*40))*100))+'٪':'بدون تخفیف'}</small><button class='sbtn2${off?' own':''}' data-bl='${n}' ${off?'disabled':''}>◆ ${fa(c)}</button></div>`}).join('')}</div>`);main.onclick=e=>{const t=e.target.closest('[data-bl]');if(!t)return;const n=+t.dataset.bl,c=price(n);if(P.gems<c)return toast('جم کافی نداری.',true);P.gems-=c;b.level=Math.min(BP_MAX,b.level+n);b.xp=0;save();sfx('league');toast(fa(n)+' سطح بالا رفتی.');done&&done()}}new MutationObserver(()=>document.body.classList.toggle('busy',!!document.querySelector('body > .ovl, #opener, #victory'))).observe(document.body,{childList:true});
renderTop();renderMenu();renderShowcase();showSlide(10);renderSlots();renderDays();renderChat();drawSound();tick();renderBpPanel();
setInterval(tick,1000);(function(){var sec=document.getElementById('dayPlate'),btn=document.getElementById('dayBtn');if(!sec||!btn)return;var home=sec.parentNode,next=sec.nextElementSibling;function dot(){var d=document.getElementById('dayDot');if(d)d.style.display=S.dailyClaimed?'none':''}btn.onclick=function(){try{sfx('click')}catch(e){}var o=overlay(`<div class='modal daymod'>${X}<div class='dayslot'></div></div>`,{onclose:function(){sec.style.display='none';home.insertBefore(sec,next);dot()}});o.el.querySelector('.dayslot').appendChild(sec);sec.style.display='';renderDays()};var _r=renderDays;renderDays=function(){_r();dot()};dot()})();
(function(){var A=document.querySelector('.app');if(!A)return;A.dataset.v='home';var n=document.createElement('nav');n.id='mnav';[['home','ژنرال و پک‌ها'],['menu','منو'],['pass','جوایز'],['ev','رویدادها']].forEach(function(x,i){var bt=document.createElement('button');bt.dataset.v=x[0];bt.textContent=x[1];if(!i)bt.className='on';n.appendChild(bt)});A.appendChild(n);n.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;A.dataset.v=b.dataset.v;n.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});fit()});function fit(){var sh=document.querySelector('.show');var card=document.getElementById('weekCard');if(!sh||!card)return;var sl=sh.querySelector('.slide.on');if(!sl||!sl.contains(card)||!sh.clientHeight)return;var cs=getComputedStyle(sh),sc=getComputedStyle(sl);var other=0,k=0;for(var i=0;i<sl.children.length;i++){var c=sl.children[i];if(c!==card){other+=c.offsetHeight}k++}var gap=(parseFloat(sc.rowGap)||0)*(k-1);var pips=document.getElementById('pips');var av=sh.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-(pips?pips.offsetHeight:0)-(parseFloat(cs.rowGap)||0)-other-gap-6;var v=Math.max(5,Math.min(16,av/28.67));sh.style.setProperty('--fitcs',v.toFixed(2)+'px')}var t=null;function later(){clearTimeout(t);t=setTimeout(fit,30)}addEventListener('resize',later);var sh0=document.querySelector('.show');if(window.MutationObserver&&sh0){new MutationObserver(later).observe(sh0,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}if(window.ResizeObserver&&sh0){new ResizeObserver(later).observe(sh0)}setTimeout(fit,300);setTimeout(fit,1200)})();(function(){var DAY=864e5,SEASON_LEN=30*DAY,SOFT=1000;var SEASON_PACK=['bronze','bronze','silver','gold','gold','legendary'];var pick=[0,3,5,7];var ACT=[function(){(function(){
  var bm=overlay("<div class='bm109 bm178 bm328' role='dialog' aria-label='انتخاب حالت نبرد'>"+
    "<div class='bm328-grid-bg' aria-hidden='true'></div>"+
    "<button class='bm109-x' data-close aria-label='بستن'><svg viewBox='0 0 14 14'><path d='M1 0 7 6l6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z'/></svg></button>"+
    "<div class='bm109-hd bm328-hd'>"+
      "<div class='bm328-plaque'><span class='bm328-star'>★</span><span>ستاد عملیات ۱۹۳۹</span><span class='bm328-star'>★</span></div>"+
      "<h3>انتخاب حالت نبرد</h3>"+
      "<small>نوع عملیات را تعیین کن و نیروهای خود را به خط مقدم اروپا اعزام کن</small>"+
    "</div>"+
    "<div class='bm109-grid bm328-cards'>"+
      "<button type='button' class='bm109-card active bm178-off bm328-card is-off' data-bm='offline'>"+
        "<div class='bm328-corner tl'></div><div class='bm328-corner tr'></div><div class='bm328-corner bl'></div><div class='bm328-corner br'></div>"+
        "<div class='bm328-toprow'><span class='bm109-tag bm328-badge off'><i></i>آماده اعزام</span><span class='bm328-code'>OP-39</span></div>"+
        "<div class='bm178-emblem off bm328-medallion'><div class='bm328-ring'></div><svg viewBox='0 0 56 56' fill='none'><circle cx='28' cy='28' r='23' stroke='#f4cc62' stroke-width='1.8' stroke-dasharray='5 3' opacity='.7'/><path d='M12 36h32l-4 6H16z' fill='#c99732' stroke='#161006' stroke-width='1.8'/><rect x='17' y='26' width='22' height='10' rx='2.5' fill='#f6d97e' stroke='#161006' stroke-width='1.8'/><rect x='22' y='19' width='12' height='7' rx='2' fill='#fff0b5' stroke='#161006' stroke-width='1.6'/><path d='M34 22.5h13' stroke='#fff7d6' stroke-width='3.4' stroke-linecap='round'/><circle cx='19' cy='39' r='2' fill='#1b1408'/><circle cx='28' cy='39' r='2' fill='#1b1408'/><circle cx='37' cy='39' r='2' fill='#1b1408'/></svg></div>"+
        "<b>نبرد کلاسیک (آفلاین)</b>"+
        "<p>فرماندهی یکی از ۲۱ قدرت بزرگ ۱۹۳۹ در نبرد تمام‌عیار زمینی، دریایی و هوایی مقابل هوش مصنوعی</p>"+
        "<div class='bm178-specs bm328-specs'><span>۲۱ کشور</span><span>مچ ۶۰ دقیقه‌ای</span><span>تاکتیکی</span></div>"+
        "<span class='bm109-cta go bm328-cta'><span>ورود به اتاق جنگ</span><i class='bm328-arr'>←</i></span>"+
      "</button>"+
      "<button type='button' class='bm109-card locked bm178-on bm328-card is-on' data-bm='online' aria-disabled='true'>"+
        "<div class='bm328-corner tl'></div><div class='bm328-corner tr'></div><div class='bm328-corner bl'></div><div class='bm328-corner br'></div>"+
        "<div class='bm328-toprow'><span class='bm109-lock bm328-badge on'>🔒 به‌زودی</span><span class='bm328-code'>NET-LIVE</span></div>"+
        "<div class='bm178-emblem on bm328-medallion'><div class='bm328-ring'></div><svg viewBox='0 0 56 56' fill='none'><circle cx='28' cy='28' r='20' stroke='#8cb4dc' stroke-width='1.8'/><ellipse cx='28' cy='28' rx='10' ry='20' stroke='#8cb4dc' stroke-width='1.5'/><path d='M9 21h38M9 35h38M28 8v40' stroke='#8cb4dc' stroke-width='1.4' opacity='.72'/><circle cx='39' cy='17' r='3.6' fill='#ef6250'/><path d='M28 28l11-11' stroke='#ff9585' stroke-width='2.2' stroke-linecap='round'/></svg></div>"+
        "<b>نبرد آنلاین جهانی</b>"+
        "<p>نبرد چندنفرهٔ زنده مقابل فرماندهان واقعی، تشکیل اتحاد و رقابت در لیگ جهانی ستاد جنگ</p>"+
        "<div class='bm178-specs is-dim bm328-specs'><span>سرور زنده</span><span>لیگ جهانی</span><span>اتحادها</span></div>"+
        "<span class='bm109-cta off bm328-cta'><span>در حال آماده‌سازی سرور</span></span>"+
      "</button>"+
    "</div>"+
  "</div>");
  bm.el.addEventListener('click',function(ev){
    var btn=ev.target.closest('[data-bm]');
    if(!btn)return;
    if(btn.dataset.bm==='online'){
      toast('نبرد آنلاین در حال حاضر قفل است و به‌زودی فعال می‌شود.',true);
      return;
    }
    if(btn.dataset.bm==='offline'){
      window.__PENDING_EVENT_MODE=null;
      bm.close();
      if(window.openIdeoPick){window.openIdeoPick()}else{gameAct('new')}
    }
  });
})()},function(){openCollection()},function(){window.openEventsHub&&window.openEventsHub()},function(){openShop('special')}];var old=MENU.slice();MENU.length=0;pick.forEach(function(k,i){var m=old[k];MENU.push([m[0]==='نبرد آنلاین'?'نبرد':m[0],m[1],m[2]])});renderMenu=function(){var RC_BY_NAME={'نبرد':'battle','نبرد آنلاین':'battle','ژنرال‌ها':'generals','رویدادها':'events','افتخارات':'level','فروشگاه':'shop','رتبه‌بندی':'league'};$('#menu').innerHTML=MENU.map(function(m,i){var rk=RC_BY_NAME[m[0]],rsrc=rk&&window.__SI&&window.__SI[rk];var ic=rsrc?`<img class='mbtn-rc-ico' alt='' src='${rsrc}'>`:`<svg viewBox='0 0 24 24'><path d='${m[1]}'/></svg>`;return `<button class='mbtn ${i===0?'on':''}' data-m='${i}'>${ic}${m[0]}${m[2]?`<span class='dot'>${fa(m[2])}</span>`:''}</button>`}).join('');$('#menu').onclick=function(e){var b=e.target.closest('.mbtn');if(!b)return;ACT[+b.dataset.m]()};};renderMenu();var sb=document.getElementById('setBtn');if(sb&&!document.getElementById('rankBtn')){var rb=document.createElement('button');rb.className='ibtn plate';rb.id='rankBtn';rb.title='رتبه‌بندی';rb.setAttribute('aria-label','رتبه‌بندی');rb.innerHTML=`<svg viewBox='0 0 24 24'><path d='M4 20h4V10H4zm6 0h4V4h-4zm6 0h4v-7h-4z'/>`;rb.onclick=function(){if(typeof window.openLeaderboard==='function'){window.openLeaderboard()}else{gameAct('ranks')}};sb.parentNode.insertBefore(rb,sb)}if(!S.seasonEnd){S.seasonEnd=S.weekEnd+7*DAY}if(!S.season){S.season=1}if(S.player.seasonBest==null){S.player.seasonBest=leagueOf(S.player.cups)}function resetTo(c){return c>SOFT?SOFT+Math.floor((c-SOFT)/2):c}function projected(){var c=S.player.cups,n=resetTo(c);return {c:c,n:n,l:leagueOf(c),nl:leagueOf(n)}}function seasonCheck(){var did=false,g=0;while(now()>=S.seasonEnd&&g<12){var o=S.player.cups,oL=leagueOf(o),nc=resetTo(o),nL=leagueOf(nc),best=Math.max(S.player.seasonBest||0,oL),pk=SEASON_PACK[best],got='bars';S.player.cups=nc;var idx=slotFree();if(idx>=0){slotSet(idx,{type:pk,start:null});got=pk}else{S.player.bars=(Number(S.player.bars)||0)+50}S.lastSeason={no:S.season,old:o,nc:nc,oL:oL,nL:nL,best:best,got:got,pk:pk,seen:false};S.season+=1;S.seasonEnd+=SEASON_LEN;S.player.seasonBest=nL;did=true;g++;}if(did){save()}return did;}function showSeasonEnd(){var r=S.lastSeason;if(!r||r.seen)return;r.seen=true;save();var drop=r.nL<r.oL;var verdict=drop?`<p class='lgwarn'>لیگ‌ت از <b>${LEAGUES[r.oL].n}</b> به <b>${LEAGUES[r.nL].n}</b> برگشت.</p>`:`<p class='lgokay'>لیگ‌ت <b>${LEAGUES[r.nL].n}</b> ماند.</p>`;var rew=r.got==='bars'?'اسلات‌هایت پر بود، پس ۵۰ شمش گرفتی.':`یک ${PACKS[r.got].name} به اسلات‌ها اضافه شد.`;overlay(`<div class='modal' style='width:min(520px,100%)'>${X}<h3>پایان فصل ${fa(r.no)}</h3><div class='lg-head'>${leagueBadge(r.nL)}<div style='flex:1'><b>لیگ ${LEAGUES[r.nL].n}</b><span style='color:var(--muted);font-size:13px'>کاپ‌ها: ${num(r.old)} ← ${num(r.nc)}</span></div></div>${verdict}<p style='font-size:13px'>پاداش فصل بر اساس بالاترین لیگ این فصل (${LEAGUES[r.best].n}): ${rew}</p><p style='font-size:12px;color:var(--muted)'>در پایان هر فصل، کاپ‌های بالای ${num(SOFT)} نصف می‌شوند. فصل ${fa(S.season)} شروع شد.</p></div>`);renderTop();renderSlots();}openLeague=function(){var p=S.player,li=leagueOf(p.cups),L=LEAGUES[li],next=LEAGUES[li+1];var prog=next?(p.cups-L.min)/(next.min-L.min)*100:100;var pr=projected(),best=Math.max(p.seasonBest||0,li),pk=SEASON_PACK[best];var msg;if(pr.nl<pr.l){msg=`<p class='lgwarn'>اگر فصل همین حالا تمام می‌شد، از لیگ ${LEAGUES[pr.l].n} به لیگ ${LEAGUES[pr.nl].n} برمی‌گشتی (${num(pr.c)} ← ${num(pr.n)} کاپ). با بردن مچ‌ها کاپ بیشتر بگیر تا عقب نیفتی.</p>`}else if(pr.n<pr.c){msg=`<p class='lgnote'>لیگ‌ت می‌ماند، اما کاپ‌هایت از ${num(pr.c)} به ${num(pr.n)} کم می‌شود.</p>`}else{msg=`<p class='lgokay'>کاپ‌های زیر ${num(SOFT)} کم نمی‌شوند.</p>`}var rows=LEAGUES.map(function(l,k){var n=resetTo(l.min),nl=leagueOf(n);return `<tr><td>${l.n}</td><td>${num(l.min)}</td><td>${num(n)}</td><td class='${nl<k?'down':''}'>${LEAGUES[nl].n}${nl<k?' ▼':''}</td></tr>`}).join('');var last=S.lastSeason?`<p style='font-size:12px;color:var(--muted)'>فصل ${fa(S.lastSeason.no)}: ${num(S.lastSeason.old)} ← ${num(S.lastSeason.nc)} کاپ (${LEAGUES[S.lastSeason.oL].n} ← ${LEAGUES[S.lastSeason.nL].n})</p>`:'';overlay(`<div class='modal' style='width:min(700px,100%)'>${X}<h3>کاپ و لیگ</h3><div class='lg-head'>${leagueBadge(li)}<div style='flex:1'><b>لیگ ${L.n}</b><span style='color:var(--muted);font-size:13px'>میز فرماندهی: ${L.theme}</span><div class='bar' style='margin-top:8px;height:9px'><i style='width:${prog}%'></i></div><small style='color:var(--muted);font-size:12px'>${num(p.cups)} کاپ ${next?`· ${num(next.min-p.cups)} کاپ تا لیگ ${next.n}`:'· بالاترین لیگ'}</small></div></div><div class='lg-road'>${LEAGUES.map(function(l,k){return `<div class='lg-step ${k===li?'cur':''} ${l.min>p.cups?'locked':''}'>${leagueBadge(k)}<div>${l.n}</div><small>${num(l.min)}${LEAGUES[k+1]?' تا '+num(LEAGUES[k+1].min):'+'}</small><small>${l.theme}</small></div>`}).join('')}</div><div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:6px'><div><div class='ptitle' style='margin-bottom:4px'>کاپ هر مچ</div><table><tbody><tr><td>رتبه‌ی اول (پیروز)</td><td class='up'>+۳۰</td></tr><tr><td>رتبه‌ی دوم و سوم</td><td class='up'>+۱۵</td></tr><tr><td>وسط جدول (۴ تا ۷)</td><td>۰</td></tr><tr><td>رتبه‌های آخر (۸ تا ۱۰)</td><td class='down'>−۱۵</td></tr><tr><td>ترک بازی یا غیرفعال شدن</td><td class='down'>−۳۰</td></tr></tbody></table></div><div><div class='ptitle' style='margin-bottom:4px'>پایان فصل ${fa(S.season)}</div><p style='font-size:13px;margin:4px 0'>زمان باقی‌مانده: <b style='color:var(--gold-hi)'>${dhm(S.seasonEnd-now())}</b></p>${msg}<p style='font-size:13px'>قانون: در پایان هر فصل، کاپ‌های بالای ${num(SOFT)} نصف می‌شوند (${num(SOFT)} + نصفِ اضافه). پس لیگ‌های بالا هر فصل عقب می‌روند و باید دوباره بالا بیایند.</p><p style='font-size:13px'>پاداش پایان فصل بر اساس بالاترین لیگ این فصل (<b style='color:var(--gold-hi)'>${LEAGUES[best].n}</b>): ${PACKS[pk].name}</p>${last}</div></div><div class='ptitle' style='margin:12px 0 4px'>اگر فصل تمام شود</div><table class='lgreset'><thead><tr><th>لیگ</th><th>کاپ ابتدای لیگ</th><th>بعد از پایان فصل</th><th>لیگ جدید</th></tr></thead><tbody>${rows}</tbody></table></div>`);};document.getElementById('cupchip').onclick=openLeague;function decor(){var d=document.querySelector('#cupchip div');if(!d)return;var pr=projected(),left=Math.max(0,Math.ceil((S.seasonEnd-now())/DAY));var sp=document.createElement('span');sp.className='se'+(pr.nl<pr.l?' warn':'');sp.textContent='پایان فصل: '+fa(left)+' روز'+(pr.nl<pr.l?' ▼':'');d.appendChild(sp);}var _rt=renderTop;renderTop=function(){_rt.apply(this,arguments);decor()};window.hubSeason={check:seasonCheck,show:showSeasonEnd};if(seasonCheck()){renderTop();renderSlots()}else{renderTop()}setTimeout(showSeasonEnd,900);setInterval(function(){if(now()>=S.seasonEnd){seasonCheck();renderTop();renderSlots();showSeasonEnd()}},5000);})();(function(){var G=String.fromCharCode(9670);function swap(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;while((n=w.nextNode())){if(n.nodeValue.indexOf(G)>-1)list.push(n)}list.forEach(function(t){var pr=t.parentNode;if(!pr||/^(SCRIPT|STYLE|TITLE|TEXTAREA|OPTION)$/.test(pr.nodeName))return;var parts=t.nodeValue.split(G),fr=document.createDocumentFragment();parts.forEach(function(x,i){if(i){var ic=document.createElement('i');ic.className='ic ic-bar';fr.appendChild(ic)}if(x){fr.appendChild(document.createTextNode(x))}});pr.replaceChild(fr,t)});}swap(document.body);(function(){var _q=new Set(),_tm=0;function _fl(){_tm=0;var arr=Array.from(_q);_q.clear();for(var i=0;i<arr.length;i++){var n=arr[i];if(n&&n.isConnected)swap(n);}}new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var an=ms[i].addedNodes;for(var j=0;j<an.length;j++){var a=an[j];if(a.nodeType===1)_q.add(a);else if(a.nodeType===3&&a.parentNode)_q.add(a.parentNode);}}if(!_tm)_tm=setTimeout(_fl,140);}).observe(document.body,{childList:true,subtree:true});})();})();(function(){var DAY=864e5;var IDEO={DE:'fa',IT:'fa',JP:'fa',SU:'co'};function ideoOf(g){return IDEO[g.country]||'de'}openCollection=function(initFilter){var _evR={normandy:1,doomsday:1,autumn:1,winter:1,halloween:1,yalda:1,valentine:1,nowruz:1,christmas:1,chaharshanbe:1,sahara:1};var _spM={land:1,air:1,naval:1};var _idM={fa:1,de:1,co:1};var _rrM={legendary:1,epic:1,rare:1,common:1};function __canCoinUp(){return false;}var f={ideo:_idM[initFilter]?initFilter:'all',rar:_rrM[initFilter]?initFilter:'all',ev:_evR[initFilter]?initFilter:'base',spec:_spM[initFilter]?initFilter:'all',own:'all',q:''};var evOpts=[['base','کارت‌های اصلی'],['all','همه (اصلی + رویدادها)'],['normandy','فصل ۴ · عملیات نرماندی (D-Day)'],['doomsday','رویداد Avengers: Doomsday'],['autumn','رویداد پاییزی'],['winter','رویداد زمستانی'],['yalda','رویداد شب یلدا'],['christmas','رویداد کریسمس']];var rows=[  ['own','وضعیت',[['all','همه'],['have','دارم'],['upg','قابل ارتقا'],['miss','ندارم']]],  ['rar','کمیابی',[['all','همه'],['legendary','افسانه‌ای'],['epic','حماسی'],['rare','نادر'],['common','معمولی']]],  ['ideo','ایدئولوژی',[['all','همه'],['fa','فاشیست'],['de','دموکرات'],['co','کمونیست']]],  ['spec','تخصص',[['all','همه'],['land','زمینی'],['air','هوایی'],['naval','دریایی']]]];var rowHTML=rows.map(function(r){return `<div class='cfrow'><span class='cflab'>${r[1]}</span><div class='chips' data-k='${r[0]}'>${r[2].map(function(o){return `<button type='button' class='chip ${o[0]===(f[r[0]]||'all')?'on':''}' data-v='${o[0]}'>${o[1]}</button>`}).join('')}</div></div>`}).join('');var evSelHTML=evOpts.map(function(o){return `<option value='${o[0]}'${o[0]===f.ev?' selected':''}>${o[1]}</option>`}).join('');var m=overlay(`<div class='modal gen-modal gen-v56'>${X}<h3>ژنرال‌ها</h3><div id='cinfo'></div><div class='cx-acts cx-acts-3 cx329'><button type='button' class='cx329-btn is-mdl' data-cx='mdl'><span class='cx329-ic'><img class='cx-img v358-cx-ico' src='/assets/img/ui/icon_medals_v358.webp?v=358' alt=''></span><span class='cx329-tx'><b>خزانهٔ مدال‌ها</b><small>نشان‌های افتخار و بوست نبرد</small></span><i class='cx329-go'>◂</i></button><button type='button' class='cx329-btn is-skl' data-cx='skl'><span class='cx329-ic'><img class='cx-img v358-cx-ico' src='/assets/img/ui/icon_skills_v358.webp?v=358' alt=''></span><span class='cx329-tx'><b>اسکیل‌های فرماندهان</b><small>توانایی‌های تهاجمی و دفاعی</small></span><i class='cx329-go'>◂</i></button><button type='button' class='cx329-btn is-skn' data-cx='skn'><span class='cx329-ic'><img class='cx-img v358-cx-ico' src='/assets/img/ui/icon_skins_v358.webp?v=358' alt=''></span><span class='cx329-tx'><b>خزانهٔ اسکین یگان‌ها</b><small>استتار و ظاهر پیکسلی نیروها</small></span><i class='cx329-go'>◂</i></button></div><div id='cfs' class='cfs-v56'><div class='cf-top'><div class='cf-srch'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><circle cx='11' cy='11' r='7'/><path d='M20 20l-3.5-3.5'/></svg><input id='cq' class='cfq' placeholder='جستجوی نام فرمانده…'></div><label class='cf-evwrap'><span>مجموعه:</span><select id='cev' class='cf-sel'>${evSelHTML}</select></label><button type='button' class='chip cf-clr' id='cclr'>پاک‌کردن فیلترها<i id='cfBadge'></i></button></div><div class='cf-groups'>${rowHTML}</div></div><div class='coll v181-cg-fast' id='cg'></div></div>`);var _v181SentObs=null,_v181List=[],_v181Shown=0,_v181Batch=window.__v312LowDev?12:20,_v181ScrTimer=0;(function(){var ax=m.el.querySelector('.cx-acts');function dots(){try{ax.querySelector('#cxSbcDot').hidden=!window.__sbcAny()}catch(x){}}dots();var t=setInterval(function(){if(!m.el.isConnected)return clearInterval(t);dots()},1500);ax.onclick=function(e){var b=e.target.closest('[data-cx]');if(!b)return;try{sfx('click')}catch(x){}({sbc:function(){window.openSBC()},skl:function(){window.openSkills()},mdl:function(){window.openMedals&&window.openMedals()},skn:function(){window.openSkins&&window.openSkins()}})[b.dataset.cx]()}})();var draw=function(){  window.__collRedraw=function(){if(m.el.isConnected)draw()};  var q=f.q.trim();  var activeCnt=(f.ideo!=='all'?1:0)+(f.rar!=='all'?1:0)+(f.spec!=='all'?1:0)+(f.own!=='all'?1:0)+(f.ev!=='base'?1:0)+(q?1:0);  var badge=m.el.querySelector('#cfBadge');  if(badge){badge.textContent=activeCnt?fa(activeCnt):'';badge.style.display=activeCnt?'inline-flex':'none';}  var clrBtn=m.el.querySelector('#cclr');  if(clrBtn)clrBtn.classList.toggle('has-act',activeCnt>0);  var list=GENERALS.filter(function(g){    if(f.ev==='base'){if(g.baseId)return false;}    else if(f.ev!=='all'){if(g.theme!==f.ev)return false;}    if(f.ideo!=='all'&&ideoOf(g)!==f.ideo)return false;    if(f.rar!=='all'&&g.rarity!==f.rar)return false;    if(f.spec!=='all'&&g.spec!==f.spec)return false;    if(f.own==='have'&&!S.coll[g.id])return false;    if(f.own==='miss'&&S.coll[g.id])return false;    if(f.own==='upg'&&!__canCoinUp(g,S.coll[g.id]))return false;    if(q&&g.name.indexOf(q)<0)return false;    return true;  }).sort(function(a,b){var K={fa:'fas',de:'dem',co:'com'},id=S.player.ideology,pa=id&&K[ideoOf(a)]===id?1:0,pb=id&&K[ideoOf(b)]===id?1:0;return pb-pa||b.ovr-a.ovr});  m.el.querySelector('#cinfo').innerHTML=`<span class='gpill'>داری <b>${fa(Object.keys(S.coll).length)}</b> از ${fa(GENERALS.length)}</span><span class='gpill'>نمایش <b>${fa(list.length)}</b> ژنرال</span><button type='button' class='gpill gpill-btn' data-open-cst>آمار کارت‌ها</button><span class='gnote'>روی هر کارت بزن تا جزئیات و مهارت‌ها را ببینی</span>`;  (function(){
    var cgEl=m.el.querySelector('#cg');if(!cgEl)return;
    var modalBox=m.el.querySelector('.modal');
    if(_v181SentObs){_v181SentObs.disconnect();_v181SentObs=null;}
    _v181List=list;_v181Shown=0;
    var mkTile=function(g){
      var c=S.coll[g.id];
      var isEv=!!g.theme;
      var vars=(window.__VARIANTS&&window.__VARIANTS[g.id])||null;
      var altId=(vars&&f.ev==='base')?vars.find(function(v){return v!==g.id}):null;
      var altG=altId&&G[altId];
      var altTM=altG&&altG.theme&&window.__THEME_META&&window.__THEME_META[altG.theme];
      var ch=cardHTML(g,{level:isEv?0:(c?c.lv:0),cls:'cg-lite',lite:true}).replace(/<img /g,'<img loading="lazy" decoding="async" ');
      return `<div class='cg-tile ${c?'':'missing'} ${S.player.ideology&&({fa:'fas',de:'dem',co:'com'})[ideoOf(g)]===S.player.ideology?'ideo-match':''}' data-gid='${g.id}' title='${c?(isEv?'جزئیات کارت رویداد':'جزئیات کارت'):'هنوز نداری'}'>${c&&isEv?`<span class='lvp ev'>رویداد ✓</span>`:''}${altTM?`<button type='button' class='cg-vjump ${altTM.vjCls}' data-vjump='${altId}' title='مشاهده ${altTM.label}'>${altTM.short}</button>`:''}${ch}</div>`;
    };
    var appendMore=function(){
      if(!cgEl||_v181Shown>=_v181List.length)return;
      var sent=cgEl.querySelector('#cgMoreSentinel');
      var sl=_v181List.slice(_v181Shown,_v181Shown+_v181Batch);
      _v181Shown+=sl.length;
      var bh=sl.map(mkTile).join('');
      if(sent)sent.insertAdjacentHTML('beforebegin',bh);
      else cgEl.insertAdjacentHTML('beforeend',bh);
      if(_v181Shown>=_v181List.length&&sent){
        if(_v181SentObs){_v181SentObs.disconnect();_v181SentObs=null;}
        sent.remove();
      }
    };
    window.__collLoadMore=appendMore;
    if(!_v181List.length){
      cgEl.innerHTML=`<p class='cempty'>ژنرالی با این فیلترها پیدا نشد.</p>`;
      return;
    }
    var first=_v181List.slice(0,_v181Batch);
    _v181Shown=first.length;
    cgEl.innerHTML=first.map(mkTile).join('')+(_v181Shown<_v181List.length?'<div id="cgMoreSentinel" class="cg-sentinel" aria-hidden="true"></div>':'');
    var sent0=cgEl.querySelector('#cgMoreSentinel');
    if(sent0&&'IntersectionObserver' in window){
      _v181SentObs=new IntersectionObserver(function(es){
        if(es.some(function(en){return en.isIntersecting;}))appendMore();
      },{root:modalBox||null,rootMargin:'280px 0px',threshold:0.01});
      _v181SentObs.observe(sent0);
    }
    if(!m.el.__v181CgScr){
      m.el.__v181CgScr=1;
      var onScr=function(){
        cgEl.classList.add('is-scrolling');
        clearTimeout(_v181ScrTimer);
        _v181ScrTimer=setTimeout(function(){cgEl.classList.remove('is-scrolling');},150);
        var scroller=modalBox||m.el;
        if(scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-320)appendMore();
      };
      m.el.addEventListener('scroll',onScr,{passive:true,capture:true});
      if(modalBox)modalBox.addEventListener('scroll',onScr,{passive:true});
    }
  })();};m.el.querySelector('#cfs').addEventListener('click',function(e){  var b=e.target.closest('.chip');if(!b)return;  if(b.id==='cclr'){    f={ideo:'all',rar:'all',ev:'base',spec:'all',own:'all',q:''};    var qi=m.el.querySelector('#cq');if(qi)qi.value='';    var evs=m.el.querySelector('#cev');if(evs)evs.value='base';    var mi=m.el.querySelector('.cfq-m input');if(mi)mi.value='';    m.el.querySelectorAll('.chips').forEach(function(row){row.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('on',c.dataset.v==='all')})});    draw();return;  }  var row=b.closest('.chips');if(!row)return;  f[row.dataset.k]=b.dataset.v;  row.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('on',c===b)});  draw();});var evSel=m.el.querySelector('#cev');if(evSel)evSel.addEventListener('change',function(e){f.ev=e.target.value;draw()});m.el.querySelector('#cq').addEventListener('input',function(e){f.q=e.target.value;draw()});m.el.addEventListener('click',function(e){var vj=e.target.closest('[data-vjump]');if(vj){e.stopPropagation();try{sfx('click')}catch(x){}if(typeof openDetail==='function')openDetail(vj.dataset.vjump);return}var cs=e.target.closest('[data-open-cst]');if(cs){try{sfx('click')}catch(x){}if(typeof window.openCardStats==='function')window.openCardStats();}});draw();};var WK=7*DAY;function weekStart(){var d=new Date();d.setHours(0,0,0,0);var back=(d.getDay()+1)%7;d.setDate(d.getDate()-back);return d.getTime()}var POOL=[{id:'w1',name:'ضدحمله‌ی زمستانی',desc:'۳ بار در نبرد رتبه‌ی اول شو.',goal:3,key:'w',reward:{pack:'legendary',bars:40},rt:'پک افسانه‌ای + ۴۰ شمش',big:1},{id:'w2',name:'روز ژنرال‌ها',desc:'۵ نبرد را تمام کن.',goal:5,key:'m',reward:{pack:'gold',bars:20},rt:'پک طلایی + ۲۰ شمش'},{id:'w3',name:'ارتش کارت‌جمع‌کن',desc:'۴ پک باز کن.',goal:4,key:'p',reward:{pack:'gold',bars:20},rt:'پک طلایی + ۲۰ شمش'},{id:'w4',name:'طوفان آهنین',desc:'۲ بار در نبرد رتبه‌ی اول شو.',goal:2,key:'w',reward:{pack:'gold',bars:30},rt:'پک طلایی + ۳۰ شمش'},{id:'w5',name:'نبرد آتلانتیک',desc:'۸ نبرد را تمام کن.',goal:8,key:'m',reward:{pack:'legendary',bars:25},rt:'پک افسانه‌ای + ۲۵ شمش',big:1},{id:'w6',name:'تدارکات جبهه',desc:'۶ پک باز کن.',goal:6,key:'p',reward:{pack:'legendary'},rt:'پک افسانه‌ای',big:1},{id:'w7',name:'آسمان بریتانیا',desc:'۳ نبرد را تمام کن.',goal:3,key:'m',reward:{pack:'silver',bars:12},rt:'پک نقره‌ای + ۱۲ شمش'},{id:'w8',name:'پیشروی برق‌آسا',desc:'۴ بار در نبرد رتبه‌ی اول شو.',goal:4,key:'w',reward:{pack:'legendary',bars:60},rt:'پک افسانه‌ای + ۶۰ شمش',big:1}];var EV=[];function pickWeek(n){var big=POOL.filter(function(e){return e.big}),sm=POOL.filter(function(e){return !e.big});var keys={};var out=[big[n%big.length]];keys[out[0].key]=1;for(var i=0;i<sm.length&&out.length<3;i++){var e=sm[(n+i)%sm.length];if(!keys[e.key]){keys[e.key]=1;out.push(e)}}return out}function ensureEv(){var ws=weekStart();if(!S.ev||S.ev.ws!==ws){var n=Math.round(ws/WK);S.ev={ws:ws,n:n,m:0,w:0,p0:S.packsOpened||0,claimed:{},start:ws,round:(S.ev&&S.ev.round?S.ev.round+1:1)};save()}EV=pickWeek(S.ev.n).map(function(e){return Object.assign({days:7},e)})}function evVal(e){return e.key==='p'?Math.max(0,(S.packsOpened||0)-S.ev.p0):(S.ev[e.key]||0)}function evClaimable(){ensureEv();return EV.filter(function(e){return !S.ev.claimed[e.id]&&evVal(e)>=e.goal}).length}function syncEvDot(){for(var i=0;i<MENU.length;i++){if(MENU[i][0]==='رویدادها'){MENU[i][2]=evClaimable();renderMenu();return}}}var _sm=api.simulateMatch;api.simulateMatch=async function(q){var r=await _sm.call(api,q);ensureEv();if(!q){S.ev.m+=1;if(r&&r.rank===1){S.ev.w+=1}window.cwAdd&&window.cwAdd(r&&r.rank===1);save();syncEvDot()}return r};function grantEv(r){var note='';if(r.pack){var i=slotFree();if(i>=0){slotSet(i,{type:r.pack,start:null});note=' و پک به اسلات‌ها اضافه شد'}else{S.player.bars=(Number(S.player.bars)||0)+30;note=' (اسلات‌ها پر بود، ۳۰ شمش گرفتی)'}}if(r.bars){S.player.bars=(Number(S.player.bars)||0)+r.bars}save();renderTop();renderSlots();return note;}var EV_OPS_DEF=[
  {id:'naval',ic:'⚓',name:'نبرد اقیانوس‌ها',desc:'نبردهای دریایی و غرق‌کردن ناوگان دشمن در مچ (+۱۵ هر کشتی)',tiers:[{g:60,r:{bars:10,pack:'silver'},rt:'۱۰ شمش + پک نقره‌ای'},{g:150,r:{bars:30,pack:'gold'},rt:'۳۰ شمش + پک طلایی'},{g:300,r:{bars:60,pack:'legendary'},rt:'۶۰ شمش + پک افسانه‌ای'}]},
  {id:'desert',ic:'☀',name:'طوفان صحرا',desc:'فتح استان‌های بیابانی دشمن در مچ (+۲۵ امتیاز)',tiers:[{g:50,r:{bars:10,pack:'silver'},rt:'۱۰ شمش + پک نقره‌ای'},{g:120,r:{bars:25,pack:'gold'},rt:'۲۵ شمش + پک طلایی'},{g:250,r:{bars:55,pack:'legendary'},rt:'۵۵ شمش + پک افسانه‌ای'}]},
  {id:'cold',ic:'❄',name:'جبههٔ یخبندان',desc:'فتح مناطق برفی و کوهستانی دشمن در مچ (+۲۵ امتیاز)',tiers:[{g:50,r:{bars:10,pack:'silver'},rt:'۱۰ شمش + پک نقره‌ای'},{g:120,r:{bars:25,pack:'gold'},rt:'۲۵ شمش + پک طلایی'},{g:250,r:{bars:55,pack:'legendary'},rt:'۵۵ شمش + پک افسانه‌ای'}]},
  {id:'conquest',ic:'⚔',name:'فتح قاره‌ها',desc:'تصرف استان (+۱۰)، شهر (+۳۰) و پایتخت دشمن (+۶۰)',tiers:[{g:80,r:{bars:15,pack:'silver'},rt:'۱۵ شمش + پک نقره‌ای'},{g:200,r:{bars:35,pack:'gold'},rt:'۳۵ شمش + پک طلایی'},{g:400,r:{bars:80,pack:'legendary'},rt:'۸۰ شمش + پک افسانه‌ای'}]}
];
function signEvOps(st){var rawStr=[st.naval|0,st.desert|0,st.cold|0,st.conquest|0,st.tot|0,Object.keys(st.claimed||{}).sort().join(',')].join('|')+'|SJ39_OP_GUARD_V50';var h=2166136261>>>0;for(var i=0;i<rawStr.length;i++){h^=rawStr.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h.toString(36);}
function loadEvOps(){try{var d=JSON.parse(localStorage.getItem('setad-jang-evops-v1')||'null');if(d&&typeof d==='object'&&d._sig===signEvOps(d))return d;}catch(_){}return {naval:0,desert:0,cold:0,conquest:0,tot:0,claimed:{},_sig:''};}
function openEvents(){}window.openEventsHub=openEvents;window.__evInfo=function(){ensureEv();var e=EV[0];return{name:e.name,rt:e.rt,v:Math.min(e.goal,evVal(e)),goal:e.goal,left:S.ev.ws+WK-now(),pack:e.reward.pack,claim:evClaimable()}};var _ag=applyGame;applyGame=function(d){_ag.apply(this,arguments);try{var gs=(d&&d.games)||[];if(!S.evSeen){S.evSeen={};gs.forEach(function(g){if(g.over)S.evSeen[g.id]=1});save();return}ensureEv();var ch=0;gs.forEach(function(g){if(g.over&&!S.evSeen[g.id]){S.evSeen[g.id]=1;S.ev.m+=1;if(g.win)S.ev.w+=1;window.cwAdd&&window.cwAdd(!!g.win);ch=1}});if(ch){save();syncEvDot()}}catch(e){}};syncEvDot();setInterval(syncEvDot,60000);})();(function(){if(!S.tokens){S.tokens=0}if(S.bp.over==null){S.bp.over=0}var GAIN=function(over){return 2+(over%10===0?5:0)};bpAddXp=function(x){var up=0,gain=0;S.bp.xp+=x;while(S.bp.xp>=BP_XP){S.bp.xp-=BP_XP;if(S.bp.level<BP_MAX){S.bp.level++}else{S.bp.over=(S.bp.over||0)+1;var g=GAIN(S.bp.over);S.tokens=(S.tokens||0)+g;gain+=g}up++}save();renderBpPanel();renderTop();if(gain){toast('+'+fa(gain)+' توکن گرفتی (سطح '+fa(BP_MAX+S.bp.over)+')')}return up};var _rbp=renderBpPanel;renderBpPanel=function(){_rbp.apply(this,arguments);if(S.bp.level>=BP_MAX){var lv=document.querySelector('#bpPanel .lv');if(lv){lv.textContent=fa(BP_MAX+(S.bp.over||0));lv.setAttribute('data-n',lv.textContent)}var sm=document.querySelectorAll('#bpPanel small');var l=sm[sm.length-1];if(l){l.textContent='سطح بی‌پایان · '+num(S.bp.xp)+' از '+num(BP_XP)+' امتیاز تا '+fa(GAIN((S.bp.over||0)+1))+' توکن بعدی'}}var t=document.querySelector('#bpPanel .ptitle');if(t&&!t.querySelector('.tkchip')){var c=document.createElement('span');c.className='tkchip';c.innerHTML=`<i class='ic ic-token'></i>${fa(S.tokens||0)}`;t.appendChild(c)}};var _rt=renderTop;renderTop=function(){_rt.apply(this,arguments);var r=null;if(!r)return;var d=document.createElement('div');d.className='plate';d.id='tokPlate';d.title='توکن';d.innerHTML=`<i class='ic ic-token'></i><b>${num(S.tokens||0)}</b>`;d.onclick=function(){openBattlePass();var b=document.querySelector('.ovl .bp-tab[data-t=tok]');if(b){b.click()}};r.appendChild(d)};var ITEMS={p1:{kind:'pack',type:'bronze',cost:6,n:'پک برنزی'},p2:{kind:'pack',type:'silver',cost:12,n:'پک نقره‌ای'},p3:{kind:'pack',type:'gold',cost:25,n:'پک طلایی'},p4:{kind:'pack',type:'legendary',cost:60,n:'پک افسانه‌ای'},b1:{kind:'bars',amt:12,cost:6,n:'۱۲ شمش'},b2:{kind:'bars',amt:25,cost:12,n:'۲۵ شمش'}};var LIST=['p1','p2','p3','p4','b1','b2'];function pv(it){if(it.kind==='pack'){return `<div class='pack ${it.type}' style='width:54px;height:76px'></div>`}return `<i class='ic ic-bar' style='width:64px;height:64px'></i>`}function buy(k){var it=ITEMS[k];if(!it)return;if((S.tokens||0)<it.cost){toast('توکن کافی نداری. '+fa(it.cost)+' توکن لازم است.',true);return}if(it.kind==='pack'){var i=slotFree();if(i<0){toast('اسلات خالی نداری. اول یک پک باز کن.',true);return}slotSet(i,{type:it.type,start:null})}else if(it.kind==='bars'){S.player.bars=(Number(S.player.bars)||0)+(it.amt||15)}S.tokens-=it.cost;save();renderTop();renderSlots();sfx('coin');toast('«'+it.n+'» خریده شد.');}function showTok(ov){var main=ov.querySelector('.bp-main');if(!main)return;var f=ov.querySelector('#bpF');if(f){f.hidden=true}ov.querySelectorAll('.bp-tab').forEach(function(b){b.classList.toggle('on',b.dataset.t==='tok')});var draw=function(){var b=S.bp,at30=b.level>=BP_MAX,pct=at30?b.xp/BP_XP*100:0;main.innerHTML=`<div class='tk-head'><div><small>بعد از سطح ${fa(BP_MAX)}</small><h4>سطح‌های بی‌پایان و توکن</h4></div><div class='tk-bal'><i class='ic ic-token'></i><b>${num(S.tokens||0)}</b> توکن</div></div><div class='bar' style='margin:8px 0 4px'><i style='width:${pct}%'></i></div><p class='tk-note'>${at30?`سطح ${fa(BP_MAX+(b.over||0))} · ${num(b.xp)} از ${num(BP_XP)} امتیاز تا سطح بعد`:`وقتی به سطح ${fa(BP_MAX)} برسی، سطح‌ها بی‌پایان ادامه پیدا می‌کنند.`} · هر سطح ${fa(2)} توکن، هر ${fa(10)} سطح ${fa(5)} توکن اضافه. توکن‌ها را اینجا خرج کن.</p><div class='tk-grid'>${LIST.map(function(k){var it=ITEMS[k];return `<div class='tk-it'><div class='pv'>${pv(it)}</div><b>${it.n}</b><button class='sbtn2' data-buy='${k}'><i class='ic ic-token' style='width:16px;height:16px'></i> ${fa(it.cost)}</button></div>`}).join('')}</div>`;};main.onclick=function(e){var by=e.target.closest('[data-buy]');if(by){buy(by.dataset.buy);draw()}};draw();}function inject(){var ov=document.querySelector('.ovl .bpw');if(!ov||ov.dataset.tk)return;ov.dataset.tk='1';var tabs=ov.querySelector('.bp-tabs');if(!tabs)return;var b=document.createElement('button');b.className='bp-tab';b.dataset.t='tok';b.innerHTML=`<i class='ic ic-token' style='width:16px;height:16px'></i> توکن`;tabs.appendChild(b);tabs.addEventListener('click',function(e){var x=e.target.closest('.bp-tab');if(x&&x.dataset.t==='tok'){e.stopImmediatePropagation();e.preventDefault();showTok(ov)}},true);}var _obp=openBattlePass;openBattlePass=function(){var r=_obp.apply(this,arguments);inject();return r};renderTop();renderBpPanel();})();(function(){var STAR='M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z';var IDS=[{k:'fas',n:'فاشیست',bg:'linear-gradient(135deg,#2a2d31,#7c1d17)',ic:`<svg viewBox='0 0 24 24' fill='#f1e6c8'><circle cx='12' cy='5.2' r='1.8'/><path d='M12 7l2.2 3-1.2 7h-2L9.8 10z'/><path d='M10.6 9.6C7 7.4 4 8.2 1.8 11.4 4.6 10.6 6.6 11.2 9.2 13.4z'/><path d='M13.4 9.6C17 7.4 20 8.2 22.2 11.4 19.4 10.6 17.4 11.2 14.8 13.4z'/><path d='M10 17h4l1.2 3.8H8.8z'/></svg>`,d:'دکترین تهاجمی: حمله‌ی سریع، زرهی کوبنده و فشار از همان دقایق اول.',c:'آلمان · ایتالیا · ژاپن',pro:'سرعت آموزش و حمله ۱۰٪ بیشتر',con:'دفاع ضعیف‌تر و ارتش پرخرج‌تر'},{k:'com',n:'کمونیست',bg:'linear-gradient(135deg,#3a1511,#a32a22)',ic:`<svg viewBox='0 0 24 24' fill='#f3c94a'><path d='${STAR}' transform='translate(2,0) scale(.83)'/><path d='M5 19.4c4.2 2 10.6 2 14 0' fill='none' stroke='#f3c94a' stroke-width='1.6' stroke-linecap='round'/></svg>`,d:'دکترین بسیج و فرسایش: نیروی انسانی فراوان، پیاده‌ی سرسخت و نبرد طولانی.',c:'شوروی',pro:'نیروی انسانی ۳۵٪ بیشتر، هزینه ۱۵٪ کمتر',con:'پژوهش ۱۰٪ کندتر'},{k:'dem',n:'دموکراسی',bg:'linear-gradient(135deg,#14243c,#2f5f9a)',ic:`<svg viewBox='0 0 24 24' fill='#e8f1ff'><circle cx='12' cy='12' r='10' fill='none' stroke='#e8f1ff' stroke-width='1.6'/><path d='${STAR}' transform='translate(3.6,3.4) scale(.7)'/></svg>`,d:'دکترین فنی و دفاعی: تیراندازی دقیق، برتری هوایی و دریایی، پژوهش سریع.',c:'آمریکا · انگلیس · فرانسه',pro:'اقتصاد ۱۵٪ و پژوهش ۲۵٪ بیشتر',con:'بسیج ۱۰٪ کندتر'}];IDS.forEach(function(i){if(window.__IDEO&&window.__IDEO[i.k])i.ic="<img class='ideo-img' alt='' src='"+window.__IDEO[i.k]+"'>"});IDS[0].c='آلمان · ایتالیا · اسپانیا · ایالات جنوبی';IDS[1].c='روسیهٔ کمونیست · اوکراین · بلاروس';IDS[2].c='ایالات شمالی · بریتانیا · فرانسه';var IDN={fas:'فاشیست',com:'کمونیست',dem:'دموکراسی'};function matchFind(k){var T=12,left=T,iv=null,done=false,info=IDS.filter(function(i){return i.k===k})[0]||IDS[0];var MSG=['در حال جست‌وجوی نبرد…','آماده‌سازی نقشه‌ی جهان…','بررسی کشورهای '+IDN[k]+'…','انتخاب کشور بر اساس ایدئولوژی…','ورود به میدان نبرد…'];var o=overlay(`<div class='modal mmk'>${X}<h3>جست‌وجوی نبرد</h3><div class='mmk-r'><div class='mmk-s'></div><div class='em' style='background:${info.bg}'>${info.ic}</div></div><b class='mmk-t'>${fa(left)}</b><p class='mmk-m'>${MSG[0]}</p><p class='mmk-i'>ایدئولوژی: ${info.n} · کشورت خودکار انتخاب می‌شود</p><div class='bar'><i style='width:0%'></i></div><button class='sbtn' data-close>لغو</button></div>`,{onclose:function(){if(iv)clearInterval(iv);iv=null}});var tE=o.el.querySelector('.mmk-t'),mE=o.el.querySelector('.mmk-m'),bE=o.el.querySelector('.bar i');iv=setInterval(function(){left--;tE.textContent=fa(Math.max(0,left));bE.style.width=((T-left)/T*100)+'%';mE.textContent=MSG[Math.min(MSG.length-1,Math.floor((T-left)/T*MSG.length))];if(left<=0&&!done){done=true;clearInterval(iv);iv=null;sfx('league');o.close();gameAct('auto',{ideology:k})}},1000)}window.openIdeoPick=function(){
  var _isEv=(window.__PENDING_EVENT_MODE==='loot');
  var sel=S.player.ideology||null;
  var stage=sel?'nations':'ideo';

  var PLAY_NAT={
    fas:[
      {k:'GER',n:'آلمان',p:'۲۱ استان',motto:'توسعهٔ رعدآسا و قدرت زرهی'},
      {k:'ITA',n:'ایتالیا',p:'۱۸ استان',motto:'تسلط بر مدیترانه و شمال آفریقا'},
      {k:'ESP',n:'اسپانیا',p:'۲۳ استان',motto:'دروازهٔ آتلانتیک و شبه‌جزیره ایبری'},
      {k:'CSA',n:'ایالات جنوبی',p:'۲۳ استان',motto:'قدرت اقتصادی و صنعتی قارهٔ جدید'},
      {k:'RUE',n:'امپراتوری روسیه',p:'۲۲ استان',motto:'سپاه عظیم و سرزمین‌های وسیع شرق'},
      {k:'ROM',n:'رومانی بزرگ',p:'۲۰ استان',motto:'منابع نفتی پلویشت و بالکان'},
      {k:'LBY',n:'لیبی',p:'۲۳ استان',motto:'جبههٔ صحرا و مسیرهای مدیترانه'}
    ],
    com:[
      {k:'SOV',n:'روسیهٔ کمونیست',p:'۲۲ استان',motto:'ارتش سرخ و کارخانه‌های بی‌پایان'},
      {k:'UKR',n:'اوکراین',p:'۲۳ استان',motto:'انبار غله و زرهی خط مقدم شرق'}
    ],
    dem:[
      {k:'USA',n:'ایالات شمالی آمریکا',p:'۲۳ استان',motto:'غول صنعتی و نیروی هوایی برتر'},
      {k:'GBR',n:'بریتانیا',p:'۱۸ استان',motto:'ناوگان شکست‌ناپذیر و امپراتوری دریا'},
      {k:'FRA',n:'فرانسه',p:'۱۹ استان',motto:'خط دفاعی مستحکم و توپخانهٔ سنگین'},
      {k:'CAN',n:'کانادا',p:'۲۳ استان',motto:'پشتیبانی متفقین و خطوط تدارکاتی'},
      {k:'POL',n:'لهستان',p:'۲۰ استان',motto:'دفاع قهرمانانه در قلب اروپا'},
      {k:'SWE',n:'سوئد',p:'۲۳ استان',motto:'فولاد مرغوب و ناوگان بالتیک'},
      {k:'NOR',n:'نروژ',p:'۲۳ استان',motto:'کنترل آبدره‌ها و دریای شمال'},
      {k:'FIN',n:'فنلاند بزرگ',p:'۳۲ استان',motto:'تاکتیک برف و جنگل‌های شمال'},
      {k:'TUR',n:'ترکیه',p:'۲۱ استان',motto:'تنگه‌های استراتژیک بسفر و داردانل'},
      {k:'EGY',n:'مصر',p:'۲۱ استان',motto:'کانال سوئز و کلید خاورمیانه'},
      {k:'ALG',n:'الجزایر',p:'۲۳ استان',motto:'سواحل غربی مدیترانه و صحرا'},
      {k:'YUG',n:'یوگسلاوی',p:'۱۵ استان',motto:'ارتفاعات بالکان و مقاومت کوهستانی'}
    ]
  };


  function natFlagSVG(k){
    switch(k){
      case 'GER':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='27' fill='#14161a'/><rect y='27' width='120' height='26' fill='#c81e24'/><rect y='53' width='120' height='27' fill='#e6b822'/><g transform='translate(60,40)'><circle r='14' fill='#15171b' stroke='#f5d36c' stroke-width='2'/><path d='M-6-8h12l-3 5h5v6h-5l3 5H-6l3-5h-5v-6h5z' fill='#f5f5f5' stroke='#111' stroke-width='1'/></g></svg>";
      case 'ITA':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='40' height='80' fill='#138842'/><rect x='40' width='40' height='80' fill='#f5f6f8'/><rect x='80' width='40' height='80' fill='#cf232a'/><path d='M52 28h16v14c0 8-8 13-8 13s-8-5-8-13z' fill='#1b4c96' stroke='#e6be4a' stroke-width='2'/><path d='M60 31v19M54 39h12' stroke='#fff' stroke-width='3'/></svg>";
      case 'ESP':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#c61d24'/><rect y='20' width='120' height='40' fill='#f5c318'/><g transform='translate(38,40)'><path d='M-9-11h18v15c0 8-9 12-9 12s-9-4-9-12z' fill='#9e171e' stroke='#e8b931' stroke-width='2'/><rect x='-13' y='-7' width='3' height='20' fill='#d6a227'/><rect x='10' y='-7' width='3' height='20' fill='#d6a227'/></g></svg>";
      case 'CSA':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#b81d24'/><path d='M0 0L120 80M120 0L0 80' stroke='#f6f7f9' stroke-width='15'/><path d='M0 0L120 80M120 0L0 80' stroke='#163468' stroke-width='9'/><g fill='#fff'><circle cx='60' cy='40' r='2.8'/><circle cx='35' cy='23' r='2.5'/><circle cx='85' cy='23' r='2.5'/><circle cx='35' cy='57' r='2.5'/><circle cx='85' cy='57' r='2.5'/><circle cx='18' cy='12' r='2.3'/><circle cx='102' cy='12' r='2.3'/><circle cx='18' cy='68' r='2.3'/><circle cx='102' cy='68' r='2.3'/></g></svg>";
      case 'RUE':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='27' fill='#f5f6f8'/><rect y='27' width='120' height='26' fill='#18459e'/><rect y='53' width='120' height='27' fill='#c82026'/><g transform='translate(60,40)'><rect x='-11' y='-11' width='22' height='22' rx='3' fill='#f4c63c' stroke='#151515' stroke-width='1.5'/><path d='M-7-4l7-5 7 5-3 10h-8z' fill='#18191c'/></g></svg>";
      case 'ROM':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='40' height='80' fill='#163a8c'/><rect x='40' width='40' height='80' fill='#f5c41a'/><rect x='80' width='40' height='80' fill='#cc2027'/><path d='M53 31h14v12c0 6-7 10-7 10s-7-4-7-10z' fill='#1e4494' stroke='#2b1d06' stroke-width='1.6'/></svg>";
      case 'LBY':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='22' fill='#c41e26'/><rect y='22' width='120' height='36' fill='#12161c'/><rect y='58' width='120' height='22' fill='#1d7a3e'/><circle cx='57' cy='40' r='11' fill='#fff'/><circle cx='61' cy='40' r='9' fill='#12161c'/><polygon points='71,35 73,39 77,39 74,41.5 75,45.5 71,43 67,45.5 68,41.5 65,39 69,39' fill='#fff'/></svg>";
      case 'SOV':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#b8131a'/><polygon points='28,11 30.5,17.5 37,17.5 32,21.5 34,28 28,24 22,28 24,21.5 19,17.5 25.5,17.5' fill='none' stroke='#ffd447' stroke-width='2'/><path d='M21 38c6 6 15 4 17-3-1-5-5-8-9-9l2-3c7 2 12 8 11 15-1 9-11 13-19 7z' fill='#ffd447'/><path d='M20 44l14-14 3 3-14 14z' fill='#ffd447'/></svg>";
      case 'UKR':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='40' fill='#1864bd'/><rect y='40' width='120' height='40' fill='#f5c41a'/><path d='M60 22v34M51 28v17c0 6 9 9 9 9s9-3 9-9V28M55 37h10' fill='none' stroke='#ffd84f' stroke-width='3' stroke-linecap='round'/><path d='M60 22v34M51 28v17c0 6 9 9 9 9s9-3 9-9V28' fill='none' stroke='#143a73' stroke-width='1'/></svg>";
      case 'USA':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#f6f7f9'/><g fill='#b82028'><rect y='0' width='120' height='6.2'/><rect y='12.4' width='120' height='6.2'/><rect y='24.8' width='120' height='6.2'/><rect y='37.2' width='120' height='6.2'/><rect y='49.6' width='120' height='6.2'/><rect y='62' width='120' height='6.2'/><rect y='74.4' width='120' height='5.6'/></g><rect width='50' height='43.4' fill='#1a3972'/><g fill='#fff'><circle cx='10' cy='9' r='2'/><circle cx='22' cy='9' r='2'/><circle cx='34' cy='9' r='2'/><circle cx='16' cy='18' r='2'/><circle cx='28' cy='18' r='2'/><circle cx='40' cy='18' r='2'/><circle cx='10' cy='27' r='2'/><circle cx='22' cy='27' r='2'/><circle cx='34' cy='27' r='2'/><circle cx='16' cy='35' r='2'/><circle cx='28' cy='35' r='2'/><circle cx='40' cy='35' r='2'/></g></svg>";
      case 'GBR':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#112c6d'/><path d='M0 0L120 80M120 0L0 80' stroke='#fff' stroke-width='15'/><path d='M0 0L120 80M120 0L0 80' stroke='#cf1f27' stroke-width='8'/><path d='M60 0V80M0 40H120' stroke='#fff' stroke-width='20'/><path d='M60 0V80M0 40H120' stroke='#cf1f27' stroke-width='12'/></svg>";
      case 'FRA':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='40' height='80' fill='#153c8e'/><rect x='40' width='40' height='80' fill='#f6f7f9'/><rect x='80' width='40' height='80' fill='#cf2028'/></svg>";
      case 'CAN':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='30' height='80' fill='#cf1f27'/><rect x='30' width='60' height='80' fill='#f6f7f9'/><rect x='90' width='30' height='80' fill='#cf1f27'/><path d='M60 16l4 11 9-3-4 10 8 4-9 5 2 8-8-2v12h-4V49l-8 2 2-8-9-5 8-4-4-10 9 3z' fill='#cf1f27'/></svg>";
      case 'POL':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='40' fill='#f6f7f9'/><rect y='40' width='120' height='40' fill='#d01d2e'/><g transform='translate(60,34)'><path d='M-11-12h22v16c0 9-11 13-11 13s-11-4-11-13z' fill='#c61d29' stroke='#f2c544' stroke-width='2'/><path d='M-6-2l6-7 6 7-3 9h-6z' fill='#fff'/></g></svg>";
      case 'SWE':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#1358a2'/><path d='M42 0V80M0 40H120' stroke='#f5c318' stroke-width='15'/></svg>";
      case 'NOR':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#bf1c27'/><path d='M42 0V80M0 40H120' stroke='#fff' stroke-width='18'/><path d='M42 0V80M0 40H120' stroke='#163470' stroke-width='10'/></svg>";
      case 'FIN':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#f6f7f9'/><path d='M42 0V80M0 40H120' stroke='#144894' stroke-width='17'/></svg>";
      case 'TUR':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#cc1520'/><circle cx='49' cy='40' r='17' fill='#fff'/><circle cx='54' cy='40' r='13.5' fill='#cc1520'/><polygon points='72,33 74.5,38 80,38.2 75.8,41.6 77.2,47 72,44 66.8,47 68.2,41.6 64,38.2 69.5,38' fill='#fff'/></svg>";
      case 'EGY':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='27' fill='#c61d24'/><rect y='27' width='120' height='26' fill='#f6f7f9'/><rect y='53' width='120' height='27' fill='#15171b'/><path d='M54 31h12l-2 16h-8z' fill='#d6a227'/><path d='M50 34l10-3 10 3-4 9H54z' fill='#e6b835'/></svg>";
      case 'ALG':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='60' height='80' fill='#16783d'/><rect x='60' width='60' height='80' fill='#f6f7f9'/><circle cx='60' cy='40' r='16' fill='#cf1f27'/><circle cx='65' cy='40' r='13' fill='#16783d'/><path d='M65 27A13 13 0 0 1 65 53L60 53L60 27Z' fill='#f6f7f9' opacity='.95'/><polygon points='69,34 71,38.5 76,38.5 72,41.5 73.5,46 69,43 64.5,46 66,41.5 62,38.5 67,38.5' fill='#cf1f27'/></svg>";
      case 'YUG':
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='27' fill='#173c91'/><rect y='27' width='120' height='26' fill='#f6f7f9'/><rect y='53' width='120' height='27' fill='#c82026'/><polygon points='60,25 63.8,35.5 75,35.5 66,42 69.5,52.5 60,46 50.5,52.5 54,42 45,35.5 56.2,35.5' fill='#cf1f27' stroke='#f2c544' stroke-width='2'/></svg>";
      default:
        return "<svg viewBox='0 0 120 80' preserveAspectRatio='none'><rect width='120' height='80' fill='#284264'/></svg>";
    }
  }

  var m=overlay(`<div class='modal ideo-modal v37-noscroll' data-stage='${stage}'>${X}
    <div class='ideo-hdr'>
      <h3 id='ideoTitle'>${stage==='ideo'?'ایدئولوژی‌ات را انتخاب کن':'کشورت را از میان قدرت‌های قابل‌بازی انتخاب کن'}</h3>
      <p class='ideo-sub' id='ideoSub'>${stage==='ideo'?'ابتدا ایدئولوژی جنگی را انتخاب کن تا فهرست کشورهای بزرگ با پرچم‌های درخشان و مواج باز شود.':'کشورهای کوچک در نقشه فقط ربات (AI) هستند · پرچم دلخواه را لمس کن و وارد نبرد شو'}</p>
    </div>
    <div class='ideo-grid' id='ideoGrid'>${IDS.map(function(i){return `<button type='button' class='ideo-card ${sel===i.k?'on':''}' data-k='${i.k}'><div class='em' style='background:${i.bg}'>${i.ic}</div><b>${i.n}</b><div class='ds'>${i.d}</div><div class='cn'>${i.c}</div><div class='pro'>مزیت: ${i.pro}</div><div class='con'>ضعف: ${i.con}</div></button>`}).join('')}</div>
    <div class='ideo-nations-stage' id='ideoNationsStage'>
      <div class='ideo-topbar'>
        <button type='button' class='ideo-back' id='ideoBackBtn'>← تغییر ایدئولوژی</button>
        <div class='ideo-pills' id='ideoPills'>${IDS.map(function(i){return `<button type='button' class='ideo-pill ${sel===i.k?'on':''}' data-k='${i.k}'><span>${i.ic}</span><b>${i.n}</b></button>`}).join('')}</div>
      </div>
      <div class='ideo-flags-grid' id='ideoFlagsGrid'></div>
      <div class='ideo-go-row'>
        <div class='ideo-picked-info' id='ideoPickedInfo'></div>
        <button type='button' class='gbtn ideo-cta' id='ideoGo' ${sel?'':'disabled'}>ورود به نبرد</button>
      </div>
    </div>
  </div>`);
  var root=m.el.querySelector('.ideo-modal');
  var pickedNat=null;
  function setStage(next){
    stage=next;
    root.dataset.stage=next;
    var tt=root.querySelector('#ideoTitle'),sb=root.querySelector('#ideoSub');
    if(tt)tt.textContent=next==='ideo'?'ایدئولوژی‌ات را انتخاب کن':'کشورت را با پرچم مواج و درخشان انتخاب کن';
    if(sb)sb.textContent=next==='ideo'?'ابتدا ایدئولوژی را انتخاب کن تا کشورهای قابل‌بازی با پرچم مواج و درخشان نمایش داده شوند.':'کشورهای کوچک نقشه فقط ربات (AI) هستند · بدون اسکرول کشور خودت را بردار';
  }
  function updatePickedBar(list){
    var cur=list.find(function(x){return x.k===pickedNat})||list[0];
    if(!cur)return;
    pickedNat=cur.k;
    var info=root.querySelector('#ideoPickedInfo');
    if(info)info.innerHTML='<b>'+cur.n+'</b><small>'+cur.p+' · '+cur.motto+'</small>';
    var btn=root.querySelector('#ideoGo');
    if(btn){btn.disabled=false;btn.textContent='شروع نبرد با '+cur.n}
  }
  function showFlags(ideoK){
    var list=PLAY_NAT[ideoK]||PLAY_NAT.dem;
    if(!pickedNat||!list.some(function(x){return x.k===pickedNat}))pickedNat=list[0].k;
    root.querySelectorAll('.ideo-pill,.ideo-card').forEach(function(el){el.classList.toggle('on',el.dataset.k===ideoK)});
    var grid=root.querySelector('#ideoFlagsGrid');
    if(!grid)return;
    grid.dataset.count=String(list.length);
    grid.innerHTML=list.map(function(c,idx){
      return `<button type='button' class='sh-flag-card ${pickedNat===c.k?'on':''}' data-nat='${c.k}' style='--fd:${(-idx*0.28).toFixed(2)}s'>
        <div class='ideo-flag-stage'>
          <div class='ideo-flag-art v6-flag-img'>${natFlagSVG(c.k)}</div>
          <div class='ideo-flag-cloth' aria-hidden='true'></div>
          <div class='ideo-flag-gleam' aria-hidden='true'></div>
          <span class='ideo-flag-code'>${c.k}</span>
          <i class='ideo-flag-chk' aria-hidden='true'>✓</i>
        </div>
        <div class='ideo-flag-meta'><b>${c.n}</b><small>${c.p}</small></div>
      </button>`;
    }).join('');
    grid.querySelectorAll('.sh-flag-card').forEach(function(b){
      b.onclick=function(){
        pickedNat=b.dataset.nat;
        grid.querySelectorAll('.sh-flag-card').forEach(function(x){x.classList.toggle('on',x===b)});
        updatePickedBar(list);
        try{sfx('click')}catch(_){}
      };
    });
    updatePickedBar(list);
  }
  if(sel){showFlags(sel);setStage('nations')}else{setStage('ideo')}
  root.querySelectorAll('.ideo-card,.ideo-pill').forEach(function(btn){
    btn.onclick=function(){
      sel=btn.dataset.k;pickedNat=null;
      showFlags(sel);setStage('nations');
      try{sfx('click')}catch(_){}
    };
  });
  var backBtn=root.querySelector('#ideoBackBtn');
  if(backBtn)backBtn.onclick=function(){setStage('ideo');try{sfx('tick')}catch(_){}};
  root.querySelector('#ideoGo').onclick=function(){
    if(!sel||!pickedNat)return;
    S.player.ideology=sel;
    try{S.stats=S.stats||{};S.stats.genUses=S.stats.genUses||{};Object.keys(S.coll||{}).slice(0,3).forEach(function(gid){S.stats.genUses[gid]=(S.stats.genUses[gid]||0)+1})}catch(_){}
    save();m.close();
    window.__PENDING_EVENT_MODE=null;gameAct('auto',{ideology:sel,nation:pickedNat});
  };

};})();(function(){var DAY=864e5;if(!S.shop){S.shop={first:{},bought:{}}}var GEMS=[{g:80,t:49000,tag:''},{g:500,t:249000,tag:'+۱۰٪ هدیه'},{g:1200,t:499000,tag:'محبوب'},{g:2500,t:899000,tag:'+۲۰٪ هدیه'},{g:6500,t:1999000,tag:'بهترین ارزش'}];var COINS=[{c:5000,t:29000,tag:''},{c:15000,t:79000,tag:'+۱۰٪ هدیه'},{c:40000,t:199000,tag:'محبوب'},{c:100000,t:449000,tag:'+۲۵٪ هدیه'},{c:250000,t:999000,tag:'بهترین ارزش'}];var BUN=[{id:'b1',n:'بسته‌ی شروع',old:159000,t:79000,off:50,once:1,give:{gems:300,coins:5000,packs:['gold']}},{id:'b2',n:'بسته‌ی فرمانده',old:399000,t:249000,off:37,once:0,give:{gems:1200,coins:20000,packs:['legendary']}},{id:'b3',n:'بسته‌ی هفته',old:249000,t:149000,off:40,once:0,give:{gems:600,coins:10000,packs:['silver','silver']}}];var RP={legendary:40000,epic:15000,rare:6000,common:2500};var PKN={bronze:'صندوق برنزی',silver:'صندوق نقره‌ای',gold:'صندوق طلایی',legendary:'صندوق افسانه‌ای'};function midnight(){var d=new Date();d.setHours(24,0,0,0);return d.getTime()}function slotPack(type){var i=slotFree();if(i>=0){slotSet(i,{type:type,start:null});return true}S.player.bars+=40;return false}function giveBundle(g,mult){var extra=0;S.player.bars+=(g.gems||0)*mult;S.player.bars+=(g.coins||0)*mult;(g.packs||[]).forEach(function(t){if(!slotPack(t)){extra+=40}});return extra}function payDialog(title,lines,price,ok){var m=overlay(`<div class='modal' style='width:min(420px,100%)'>${X}<h3>${title}</h3><div style='margin:6px 0;font-size:14px'>${lines.map(function(l){return `<div>${l}</div>`}).join('')}</div><p style='font-size:20px;font-weight:800;color:var(--gold-hi);margin:8px 0'>${num(price)} تومان</p><p style='font-size:12px;color:var(--muted)'>${(parent.SETAD_API?'پرداخت امن از درگاه بانکی؛ بعد از پرداخت، خرید خودکار به حسابت اضافه می‌شود.':'نسخهٔ آزمایشی: بدون سرور، آیتم بدون هزینه اضافه می‌شود.')}</p><div style='display:flex;gap:8px;margin-top:10px'><button class='sh2-buy' id='payOk' style='margin-top:0'>تأیید پرداخت</button><button class='gbtn' id='payNo'>انصراف</button></div></div>`);m.el.querySelector('#payNo').onclick=function(){m.close()};m.el.querySelector('#payOk').onclick=function(){if(window.__payGo&&window.__payGo(window.__payKey,m))return;m.close();ok()};}var CAT={pack:1,avatar:1,frame:1,bubble:1,emoji:1,skin:1,nameframe:1,vban:1};})();(function(){function fix(){document.querySelectorAll('.rw .ico .gcard:not(.v6card)').forEach(function(c){var g=GENERALS.filter(function(x){return x.id===c.dataset.id})[0];if(!g)return;var d=document.createElement('div');d.className='bpg r-'+g.rarity;d.innerHTML=`<div class='bpgp'>${g.img?`<img src='${g.img}' alt=''>`:`<div class='gc-art bg-${g.bg}' style='width:100%;height:100%;position:relative'>${portrait(g)}</div>`}<span class='bpgo'>${fa(g.ovr)}</span><span class='bpgf'>${FLAG[g.country]}</span></div>`;c.replaceWith(d)})}(function(){var _ft=0;new MutationObserver(function(){if(!document.querySelector('.ovl'))return;if(_ft)return;_ft=setTimeout(function(){_ft=0;if(document.querySelector('.ovl'))fix();},220);}).observe(document.body,{childList:true,subtree:true});})();})();