// ============================================================
// /w/gdmap.js 🗺️ แผนที่ศึกชิงแดน — ภาพรวมสงครามสำนัก/กลุ่มทั้งแผ่นดิน (อ่านอย่างเดียว · ใช้ api gd&o=list เดิม)
//  9 แคว้น · แคว้นที่ i เป็นของกลุ่มที่ยึดดินแดนสะสม (ter) มากเป็นอันดับ i · ศึกสัปดาห์นี้เรียงจากแต้มสัปดาห์ (sc)
//  ทางเข้า: 🌟 ระบบเสริม · ปุ่มในแท็บ 🚩 สงคราม ของหน้ากลุ่ม (meta.js) — แทรกด้วย MutationObserver
// ============================================================
var MOH=f=>{const H=window._moh||(window._moh=(()=>{const F=[];let t=0;const run=()=>{t=0;for(const g of F){try{g()}catch(e){}}};let mo=null;const hook=()=>{const m=document.getElementById('modal');if(m&&m!==mo){mo=m;ob.observe(m,{childList:true,subtree:true})}};const ob=new MutationObserver(()=>{hook();if(!t)t=setTimeout(run,0)});const st=()=>{try{ob.observe(document.body,{childList:true});hook()}catch(e){}};if(document.body)st();else document.addEventListener('DOMContentLoaded',st);return{on:g=>F.push(g),n:()=>F.length}})());H.on(f)}; // 👁️ ตัวเฝ้าหน้าต่างรวมตัวเดียว (แทนตัวเฝ้าแยกของแต่ละระบบ · now/tree/gdmap/scard)
(function(){if(window._gdmap)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>{try{return(+n||0).toLocaleString()}catch(e){return String(n)}};
// แคว้น: [ชื่อ, path, จุดป้าย x, y]
const RG=[['ทุ่งหญ้าเหนือ','M40,30 L190,22 L210,95 L120,120 L52,100 Z',125,68],['เทือกเขาหิมะ','M190,22 L330,30 L320,105 L210,95 Z',262,62],['ทะเลทรายตะวันตก','M52,100 L120,120 L110,215 L30,200 Z',78,160],
 ['นครหลวงกลางแผ่นดิน','M120,120 L210,95 L250,150 L200,210 L110,215 Z',178,158],['ป่าลึกตะวันออก','M210,95 L320,105 L340,185 L250,150 Z',283,140],['หุบเขาหมอก','M30,200 L110,215 L120,290 L48,285 Z',80,250],
 ['ลุ่มน้ำใหญ่','M110,215 L200,210 L215,290 L120,290 Z',163,252],['ชายฝั่งตะวันออก','M250,150 L340,185 L330,280 L215,290 L200,210 Z',272,228],['หมู่เกาะใต้','M140,305 L250,300 L240,340 L150,342 Z',195,323]];
const hue=id=>{let h=2166136261;for(const c of String(id||'')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return Math.round((h%97)*137.508)%360};
let L=null,SEL=-1;
const PAL=['#c9962b','#b8423a','#3f7cc4','#3f9a6a','#8a5cc4','#c46a2b','#2f9aa0','#c4507e','#6a7a8f'];let CM={};
const col=(id,l)=>CM[id]||`hsl(${hue(id)},55%,${l||46}%)`;
async function open(){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🗺️ แผนที่ศึกชิงแดน</h3><p class="tag2" style="text-align:center">⏳ กำลังส่งม้าเร็วไปสำรวจ…</p>`,'gdmap');
 try{const j=await api('gd&o=list');L=(j&&j.l)||[]}catch(e){L=null}draw()}
function draw(){const m=$('modal');if(!m||m.dataset.k!=='gdmap')return;
 if(!L){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🗺️ แผนที่ศึกชิงแดน</h3><p class="tag2">เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง</p>`,'gdmap');return}
 const own=L.filter(x=>(x.ter|0)>0).sort((a,b)=>(b.ter|0)-(a.ter|0)||(b.lv|0)-(a.lv|0)).slice(0,RG.length);CM={};own.forEach((o,i)=>CM[o.id]=PAL[i%PAL.length]);
 const wk=L.filter(x=>(x.sc|0)>0).sort((a,b)=>(b.sc|0)-(a.sc|0)).slice(0,6),top=wk.length?wk[0].sc:1;
 const reg=RG.map((r,i)=>{const o=own[i];const c=o?col(o.id):'rgba(140,128,100,.32)';
  return `<g class="gmR${SEL===i?' on':''}" onclick="_gdmap.sel(${i})"><path d="${r[1]}" fill="${c}" stroke="rgba(255,240,200,.55)" stroke-width="1.5"/>${o?`<text x="${r[2]}" y="${r[3]-4}" text-anchor="middle" font-size="18">${E(o.ic||'🏯')}</text>`:`<text x="${r[2]}" y="${r[3]}" text-anchor="middle" font-size="13" opacity=".6">🏳️</text>`}<text x="${r[2]}" y="${r[3]+14}" text-anchor="middle" font-size="8.5" fill="#f3e6c6" opacity=".9">${E(r[0])}</text></g>`}).join('');
 const s=SEL>=0?RG[SEL]:null,so=SEL>=0?own[SEL]:null;
 const info=s?`<div class="gmI"><b>${E(s[0])}</b><br>${so?`ปกครองโดย ${E(so.ic||'')} <b>${E(so.n)}</b> · ยึดดินแดนสะสม ${N(so.ter)} แห่ง · Lv.${so.lv||1} · ${so.mc||0} คน`:'ยังไม่มีผู้ปกครอง — กลุ่มที่ชนะสงครามประจำสัปดาห์ครั้งแรกจะได้ครองแคว้นนี้'}</div>`:'<div class="gmI tag2">แตะแคว้นบนแผนที่เพื่อดูผู้ปกครอง</div>';
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🗺️ แผนที่ศึกชิงแดน</h3>
 <div class="gmMap"><svg viewBox="0 0 370 350" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="gmSea" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0,6 q3,-3 6,0 t6,0" stroke="rgba(160,200,255,.18)" fill="none"/></pattern></defs>
 <radialGradient id="gmV" cx="50%" cy="50%" r="70%"><stop offset="60%" stop-color="rgba(0,0,0,0)"/><stop offset="100%" stop-color="rgba(0,0,0,.55)"/></radialGradient><rect width="370" height="350" fill="#1b2433"/><rect width="370" height="350" fill="url(#gmSea)"/>${reg}
 <rect width="370" height="350" fill="url(#gmV)" pointer-events="none"/><text x="352" y="30" font-size="16" text-anchor="middle">🧭</text></svg></div>${info}
 <h4 style="margin:10px 0 4px">⚔️ ศึกสัปดาห์นี้ (แต้มสัปดาห์)</h4>
 ${wk.length?wk.map((x,i)=>`<div class="gmW"><span>${['🥇','🥈','🥉'][i]||'·'}</span><span>${E(x.ic||'')}</span><b>${E(x.n)}</b><i style="width:${Math.max(6,Math.round((x.sc/top)*100))}%;background:${col(x.id)}"></i><small>${N(x.sc)}</small></div>`).join(''):'<p class="tag2">สัปดาห์นี้ยังไม่มีใครเริ่มเก็บแต้ม</p>'}
 <p class="tag2">กลุ่มเลเวล 9 ขึ้นไปถูกจับคู่ทุกสัปดาห์ ฝั่งที่แต้มสัปดาห์มากกว่ายึดดินแดนเพิ่ม 1 แห่ง · ยิ่งยึดได้มาก แคว้นบนแผนที่ยิ่งเป็นของคุณ · แต้มมาจากการเล่นของทุกคนในกลุ่ม</p>
 ${typeof openGuild==='function'||window.gdOpen?`<button class="pbtn" style="width:100%" onclick="closeM();setTimeout(()=>{try{(window.gdOpen||openGuild)()}catch(e){}},120)">🏯 ไปหน้ากลุ่มของฉัน</button>`:''}`,'gdmap')}
window._gdmap={open,sel(i){SEL=SEL===i?-1:i;draw()}};
// ปุ่มในแท็บสงครามของหน้ากลุ่ม
MOH(()=>{try{const m=$('modal');if(!m)return;const w=m.querySelector('.gdSm');if(!w||m.querySelector('.gmBtn')||!/ดินแดนที่ยึดได้/.test(w.textContent||''))return;w.insertAdjacentHTML('afterend','<button class="pbtn gmBtn" style="width:100%;margin:6px 0" onclick="_gdmap.open()">🗺️ ดูแผนที่ศึกชิงแดนทั้งแผ่นดิน</button>')}catch(e){}});
const css=document.createElement('style');css.textContent=`
#modal[data-k="gdmap"] .gmMap{border-radius:12px;overflow:hidden;border:1px solid rgba(255,230,180,.25);box-shadow:inset 0 0 30px rgba(0,0,0,.5)}
#modal[data-k="gdmap"] .gmMap svg{display:block;width:100%;height:auto}
#modal[data-k="gdmap"] .gmR{cursor:pointer;transition:opacity .2s}
#modal[data-k="gdmap"] .gmR:hover path,#modal[data-k="gdmap"] .gmR.on path{stroke:#ffd76a;stroke-width:3}
#modal[data-k="gdmap"] .gmI{margin:8px 0;padding:8px 10px;border-radius:10px;background:rgba(255,215,106,.08);font-size:13px}
#modal[data-k="gdmap"] .gmW{display:grid;grid-template-columns:22px 22px auto 1fr auto;gap:6px;align-items:center;font-size:13px;margin:4px 0}
#modal[data-k="gdmap"] .gmW i{display:block;height:8px;border-radius:4px}
`;document.head.appendChild(css);
try{wReady('gdmap')}catch(e){}
})();
