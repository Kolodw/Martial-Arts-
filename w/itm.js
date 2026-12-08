// ============================================================
// 📦 itm.js — ของสะสมตามโลก (~1,000 ชิ้น) · BLOCK 391
//  ข้อมูลอยู่ใน w/itm-*.js (ITM.add('ชุด',[...แถว])) · แถว = 'id|อีโมจิ|ชื่อ|ระดับ1-5|ผล|ที่มา|โลก'
//   ผล (คุมสมดุลด้วยตารางเดียว ระดับยิ่งสูงยิ่งแรง): hp ฟื้นเลือด · mhp เลือดสูงสุดถาวร · pw พลัง% · int ปัญญา · cha เสน่ห์ · fame ชื่อเสียง
//     karma กรรมดี · dark พลังแลกกรรม · life อายุขัย (ชิ้นละครั้งต่อชีวิต) · cure หายป่วย · qi ลมปราณ · joy ความสุข (ยุคปัจจุบัน)
//     anc หลักยึด (ม่านหมอก) · mind จิต (ทะลุฟ้า) · gold ของมีค่าไว้ขาย · ผลคู่เขียน 'hp+int'
//   ที่มา: s ขายในร้าน (ระดับ 1–4) · d ดรอประหว่างปี · q รางวัลหลักไมล์ (ระดับ 4–5) · ผสมได้ 'sd'
//   โลก: murim xian god soul beast · normal hunter under ghost loop zombie tower game gatewon doom · sky fog fan (คั่นด้วย ,)
//  สมดุล: ของถาวร (mhp pw int cha qi mind anc) ใช้ได้รวมปีละ 3 ชิ้น · life ชิ้นละครั้งต่อชีวิต · ราคา/ผลมาจากตาราง R ด้านล่างที่เดียว
//  รูป: อีโมจิไปก่อน · คำสั่งเจนรูป docs/itm-prompts/ (node tools/itm-prompts.mjs) → นำรูปเข้า tools/itm-ingest.mjs → /itm/map.json
// ============================================================
(function(){
if(window.ITM)return;
const L=[],BY={},ORD=[];
const R={ // ค่าตามระดับ [1,2,3,4,5]
 hp:[.12,.25,.4,.6,.9],mhp:[.01,.02,.04,.07,.12],pw:[.01,.02,.035,.06,.1],int:[1,2,4,7,12],cha:[1,2,4,7,12],fame:[2,4,8,15,30],
 karma:[2,4,7,12,20],dark:[.015,.03,.05,.08,.13],life:[1,1,3,6,12],qi:[1,2,4,7,12],joy:[2,4,7,12,20],anc:[3,6,10,15,25],mind:[3,6,10,15,25],
 priceA:[60,300,1500,7000,30000],priceM:[.004,.02,.1,.5,2],dropW:[50,30,14,5,1]};
const PERM=new Set(['mhp','pw','int','cha','qi','mind','anc','dark']);
const ANC=['murim','xian','god','soul','beast'];
window.ITM={add(pack,rows){for(const r of rows){const a=String(r).split('|');if(a.length<7)continue;const it={id:a[0],ic:a[1],n:a[2],r:Math.max(1,Math.min(5,+a[3]||1)),fx:a[4].split('+'),src:a[5],w:a[6].split(','),p:pack,i:ORD.length};if(BY[it.id])continue;BY[it.id]=it;ORD.push(it);L.push(it)}},get:id=>BY[id],all:()=>L};
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
// ---- โลกตอนนี้ ----
function wk(){try{if(!S)return'';if(S.beastMode&&!S.beastMode.human)return'beast';const M=S.mw;if(M){if(M.fan)return'fan';if(M.fog)return'fog';if(M.sky)return'sky';if(M.hw>0)return'hunter';if(M.wx&&M.wx.on&&M.wx.id)return M.wx.id;return'normal'}if(S.ch==='soul'||(S.sv&&S.soul))return'soul';if(S.xt)return'god';if(S.xian)return'xian';return'murim'}catch(e){return''}}
const isAnc=()=>ANC.includes(wk());
const pool=()=>{const k=wk();return L.filter(it=>it.w.includes(k))};
// ---- ราคา/เงิน ----
function price(it){if(isAnc())return Math.round(R.priceA[it.r-1]*(S.xt?20:1));try{const M=S.mw,mn=MW_MIN[M.cc||'th']||MW_MIN.th;return mwToB(Math.max(1,Math.round(mn*R.priceM[it.r-1])),M)}catch(e){return R.priceA[it.r-1]*10}}
const money=v=>{try{if(isAnc())return S.xian?stoneTxt(v):fmtM(v)+' ตำลึง';return mwLocal(v*mwCC().rate,S.mw)}catch(e){return String(Math.round(v))}};
// ---- คำอธิบายผล ----
const pct=v=>Math.round(v*1000)/10+'%';
function fxTxt(f,r){const v=R[f]?R[f][r-1]:0;return({hp:`ฟื้นเลือด ${pct(v)}`,mhp:`เลือดสูงสุด +${pct(v)} ถาวร`,pw:`พลัง +${pct(v)}`,int:`ปัญญา +${v}`,cha:`เสน่ห์ +${v}`,fame:`ชื่อเสียง +${v}`,karma:`กรรมดี +${v}`,
 dark:`พลัง +${pct(v)} · กรรม −${Math.round(v*120)}`,life:`อายุขัย +${v} ปี (ชิ้นละครั้งต่อชีวิต)`,cure:'หายป่วย · ฟื้นเลือด 20%',qi:`ลมปราณ +${v}`,joy:`ความสุข +${v}`,anc:`หลักยึด +${v}`,mind:`จิต +${v}`,gold:'ของมีค่า เก็บไว้ขาย'})[f]||f}
const desc=it=>it.fx.map(f=>fxTxt(f,it.r)).join(' · ');
const RN=['','ธรรมดา','ดี','หายาก','ล้ำค่า','ตำนาน'],RC=['','#b8b8c0','#7ad07a','#6ab0ff','#c07aff','#ffb040'];
// ---- ใช้ของ ----
function st(){if(!S.itm)S.itm={b:{},y:-1,n:0,life:{},seen:0};return S.itm}
function apply(f,r){const v=R[f]?R[f][r-1]:0;switch(f){
 case'hp':S.hp=Math.min(S.maxHp,S.hp+Math.round(S.maxHp*v));break;
 case'mhp':S.maxHp=Math.round(S.maxHp*(1+v));break;
 case'pw':S.power=(S.power||0)+Math.max(1,Math.round((S.power||1)*v));break;
 case'dark':S.power=(S.power||0)+Math.max(1,Math.round((S.power||1)*v));S.karma=(S.karma||0)-Math.round(v*120);break;
 case'int':S.int=(S.int||0)+v;break;case'cha':S.cha=(S.cha||0)+v;break;case'fame':S.fame=(S.fame||0)+v;break;case'karma':S.karma=(S.karma||0)+v;break;
 case'life':try{lsAdd(v)}catch(e){S.lifespan=(S.lifespan||0)+v}break;
 case'cure':S.chronic=null;S.hp=Math.min(S.maxHp,S.hp+Math.round(S.maxHp*.2));break;
 case'qi':S.qi=(S.qi||0)+v;break;
 case'joy':try{mwFx({joy:v})}catch(e){}break;
 case'anc':try{const K=S.mw.fog;K.anc=Math.max(0,Math.min(100,(K.anc||0)+v))}catch(e){}break;
 case'mind':try{const K=S.mw.sky;K.mind=(K.mind||0)+v}catch(e){}break;}}
window.itmUse=function(id){const it=BY[id],s=st();if(!it||!(s.b[id]>0))return;
 if(it.fx.includes('gold'))return toast('ของชิ้นนี้ไว้ขาย');
 const yr=S.age|0;if(s.y!==yr){s.y=yr;s.n=0}
 if(it.fx.some(f=>PERM.has(f))&&s.n>=3)return toast('ปีนี้ใช้ของเสริมพลังถาวรครบ 3 ชิ้นแล้ว ร่างกายรับไม่ไหว');
 if(it.fx.includes('life')&&s.life[id])return toast('ชิ้นนี้ใช้ได้ครั้งเดียวต่อชีวิต');
 if(it.fx.some(f=>PERM.has(f)))s.n++;if(it.fx.includes('life'))s.life[id]=1;
 it.fx.forEach(f=>apply(f,it.r));s.b[id]--;if(s.b[id]<=0)delete s.b[id];
 try{log(`📦 ใช้ ${it.ic} <b>${it.n}</b> — ${desc(it)}`,it.r>=4?'epic':'good')}catch(e){}try{render()}catch(e){}itmOpen('bag')};
window.itmSell=function(id){const it=BY[id],s=st();if(!it||!(s.b[id]>0))return;const v=Math.round(price(it)*(it.fx.includes('gold')?.9:.4));S.money=(S.money||0)+v;s.b[id]--;if(s.b[id]<=0)delete s.b[id];toast(`ขาย ${it.n} ได้ ${money(v)}`);try{render()}catch(e){}itmOpen('bag')};
window.itmBuy=function(id){const it=BY[id];if(!it||!shopList().includes(it))return;const p=shopPrice(it);if((S.money||0)<p)return toast('เงินไม่พอ');S.money-=p;give(id,1,1);toast(`📦 ได้ ${it.ic} ${it.n}`);try{render()}catch(e){}itmOpen('shop')};
function give(id,q=1,quiet){const it=BY[id];if(!it)return;const s=st();s.b[id]=(s.b[id]||0)+q;const bk=LSg('murim_itmBook',{})||{};if(!bk[id]){bk[id]=1;LSs('murim_itmBook',bk)}
 if(!quiet)try{log(`📦 ได้ ${it.ic} <b style="color:${RC[it.r]}">${it.n}</b> <span class="tag2">${RN[it.r]}</span> <button class="sysb" onclick="itmOpen('bag')">ดู</button>`,it.r>=4?'epic':'')}catch(e){}}
window.itmGive=give;
// ---- ร้าน: ระดับ 1–3 ของโลกนี้ทั้งหมด + ระดับ 4 หมุนปีละ 2 ชิ้น (ราคา ×1.5) ----
function shopList(){const P=pool().filter(it=>it.src.includes('s'));const lo=P.filter(it=>it.r<=3);const hi=P.filter(it=>it.r===4);const y=(S.age|0)+(S.seed|0);const pick=[];for(let k=0;k<Math.min(2,hi.length);k++){const x=hi[(y*7+k*13)%hi.length];if(!pick.includes(x))pick.push(x)}return lo.concat(pick)}
const shopPrice=it=>Math.round(price(it)*(it.r===4?1.5:1));
// ---- ดรอประหว่างปี + รางวัลหลักไมล์ ----
function dropOne(){const P=pool().filter(it=>it.src.includes('d'));if(!P.length)return;let t=0;const W=P.map(it=>{const w=R.dropW[it.r-1];t+=w;return w});let x=Math.random()*t;for(let i=0;i<P.length;i++){x-=W[i];if(x<=0){give(P[i].id,1);return}}}
const MILE=[['f1',()=>(S.fame||0)>=500],['f2',()=>(S.fame||0)>=3000],['a1',()=>(S.age|0)>=60],['a2',()=>(S.age|0)>=100],['k1',()=>(S.karma||0)>=80],['k2',()=>(S.karma||0)<=-80],
 ['r1',()=>{try{return isAnc()&&realmIdx()>=3}catch(e){return false}}],['r2',()=>{try{return isAnc()&&realmIdx()>=6}catch(e){return false}}],['m1',()=>!isAnc()&&(S.money||0)>=5e6]];
function mile(){const s=st();s.m=s.m||{};for(const[k,ok]of MILE){if(s.m[k])continue;let g=false;try{g=ok()}catch(e){}if(!g)continue;s.m[k]=1;const P=pool().filter(it=>it.src.includes('q')&&it.r>=4);if(!P.length)continue;const it=P[Math.floor(Math.random()*P.length)];
 try{log(`🏆 หลักไมล์ของชีวิตนี้ — โลกตอบแทนคุณด้วยของ${RN[it.r]}`,'epic')}catch(e){}give(it.id,1)}}
const yearTick=S=>{try{if(!S||!S.alive||!L.length)return;st();if((S.age|0)>=6&&Math.random()<.16)dropOne();mile()}catch(e){console.error('itm',e)}};
// ---- รูป ----
// /itm/map.json = {id:[ชีต,ช่อง]} สร้างโดย tools/itm-ingest.mjs (ชีต /itm/itm<ชีต>.webp 8×12 ช่องละ 64px) · ยังไม่มีรูป → อีโมจิ
let MAP={};try{fetch('/itm/map.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(j=>{MAP=j||{}}).catch(()=>{})}catch(e){}
const icon=it=>{const m=MAP[it.id];if(m)return`<i class="itmIc" style="background-image:url(/itm/itm${m[0]}.webp);background-position:${(m[1]%8)/7*100}% ${((m[1]/8|0))/11*100}%"></i>`;return`<span class="itmE">${it.ic}</span>`};
// ---- หน้าจอ ----
let css=0;const CSS=()=>{if(css)return;css=1;const s=document.createElement('style');s.textContent=`#modal[data-k="itm"] .itmR{display:flex;gap:8px;align-items:center;padding:7px 4px;border-bottom:1px solid #ffffff12}
#modal[data-k="itm"] .itmIc{flex:0 0 34px;height:34px;background-size:800% 1200%;image-rendering:pixelated}#modal[data-k="itm"] .itmE{flex:0 0 34px;font-size:24px;text-align:center}
#modal[data-k="itm"] .itmT{flex:1;min-width:0}#modal[data-k="itm"] .itmT b{display:block}#modal[data-k="itm"] .itmT small{display:block;opacity:.75;font-size:12px}
#modal[data-k="itm"] .itmA{display:flex;gap:4px;flex:0 0 auto}#modal[data-k="itm"] .itmA button{padding:5px 9px}#modal[data-k="itm"] .itmTb{display:flex;gap:6px;margin:6px 0}#modal[data-k="itm"] .itmTb button{flex:1}`;document.head.appendChild(s)};
window.itmOpen=function(tab){if(!S||!S.alive)return;CSS();const s=st(),P=pool(),t=tab||'bag';const bk=LSg('murim_itmBook',{})||{};
 const row=(it,btn)=>`<div class="itmR">${icon(it)}<div class="itmT"><b style="color:${RC[it.r]}">${it.n}${s.b[it.id]&&t!=='bag'?` <span class="tag2">มี ×${s.b[it.id]}</span>`:''}</b><small>${RN[it.r]} · ${desc(it)}</small></div><div class="itmA">${btn}</div></div>`;
 let body='';
 if(t==='bag'){const ks=Object.keys(s.b).filter(k=>BY[k]&&s.b[k]>0).sort((a,b)=>BY[b].r-BY[a].r);
  body=ks.length?ks.map(k=>{const it=BY[k],here=it.w.includes(wk());return row(it,`${!it.fx.includes('gold')?`<button class="gbtn" onclick="itmUse('${k}')">ใช้ ×${s.b[k]}</button>`:''}<button class="sysb" onclick="itmSell('${k}')">ขาย ${money(Math.round(price(it)*(it.fx.includes('gold')?.9:.4)))}</button>`)+(here?'':'')}).join(''):'<p class="tag2" style="text-align:center;padding:14px 0">ยังไม่มีของสะสม · ซื้อที่แท็บร้าน หรือเก็บได้ระหว่างปี/หลักไมล์ของชีวิต</p>'}
 else if(t==='shop'){const SL=shopList();body=SL.length?`<p class="tag2">มี ${money(S.money||0)} · ของล้ำค่าเปลี่ยนทุกปี</p>`+SL.map(it=>row(it,`<button class="gbtn" ${(S.money||0)<shopPrice(it)?'disabled style="opacity:.5"':''} onclick="itmBuy('${it.id}')">${money(shopPrice(it))}</button>`)).join(''):'<p class="tag2">โลกนี้ไม่มีร้านของสะสม</p>'}
 else{const got=P.filter(it=>bk[it.id]).length;body=`<p class="tag2">สมุดสะสมโลกนี้ · พบแล้ว <b>${got}/${P.length}</b> (จำข้ามชีวิต)</p>`+P.map(it=>bk[it.id]?row(it,''):`<div class="itmR"><span class="itmE">❔</span><div class="itmT"><b>???</b><small>${RN[it.r]} · ${it.src.includes('q')?'ได้จากหลักไมล์ของชีวิต':it.src.includes('s')?'มีขายในร้าน':'เก็บได้ระหว่างปี'}</small></div></div>`).join('')}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📦 ของสะสม</h3><div class="itmTb"><button class="${t==='bag'?'pbtn':'gbtn'}" onclick="itmOpen('bag')">🎒 มี (${Object.values(s.b).reduce((a,b)=>a+b,0)})</button><button class="${t==='shop'?'pbtn':'gbtn'}" onclick="itmOpen('shop')">🏪 ร้าน</button><button class="${t==='book'?'pbtn':'gbtn'}" onclick="itmOpen('book')">📖 สมุด</button></div><div>${body}</div>`,'itm')};
window.itmBtn=()=>{try{if(!S||!L.length)return'';const n=Object.values(st().b).reduce((a,b)=>a+b,0);return`<button class="gbtn" style="width:100%;margin:4px 0" onclick="itmOpen('bag')">📦 ของสะสม${n?' ('+n+')':''}</button>`}catch(e){return''}};
const hk=()=>{if(!window.H)return setTimeout(hk,400);H.on('year','itm',yearTick)};hk();
// โหลดข้อมูลทุกชุด
const PK=['itm-a','itm-m','itm-x'];setTimeout(()=>PK.forEach(n=>{try{wLoad(n).catch(()=>{})}catch(e){}}),800);
})();
try{wReady('itm')}catch(e){}
