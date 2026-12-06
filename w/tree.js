// ============================================================
// /w/tree.js 🌳 ต้นตระกูลข้ามชาติ (ทุกโลก · BLOCK 343 · อ่านอย่างเดียว ไม่แตะสถานะเกม)
//  วาดทุกชีวิตที่จบแล้วใน LS murim_graves (≤80 · เฉพาะรายการที่มีเวลา t) เป็นต้นไม้ SVG: ชีวิตแรกอยู่ที่ราก ชีวิตล่าสุดอยู่ยอด
//  ขนาดผล = อายุ · ไอคอน = โลก (wid) · ชีวิตที่สืบทอดเป็นลูกหลาน (line เดียวกัน) ต่อกันด้วยกิ่งสีเดียวกัน
//  แตะผล = การ์ดรายละเอียด (ฉายา สาเหตุ อายุ ขั้น วันที่) + 📖 อ่านชีวิต (openLifeView ถ้ามี lid)
//  ทางเข้า: `treeOpen()` · ปุ่มบนสุดของ 🪦 สุสานบรรพชน · เมนูหน้าแรก · เมนู ☰ (H menu)
// ============================================================
var MOH=f=>{const H=window._moh||(window._moh=(()=>{const F=[];let t=0;const run=()=>{t=0;for(const g of F){try{g()}catch(e){}}};let mo=null;const hook=()=>{const m=document.getElementById('modal');if(m&&m!==mo){mo=m;ob.observe(m,{childList:true,subtree:true})}};const ob=new MutationObserver(()=>{hook();if(!t)t=setTimeout(run,0)});const st=()=>{try{ob.observe(document.body,{childList:true});hook()}catch(e){}};if(document.body)st();else document.addEventListener('DOMContentLoaded',st);return{on:g=>F.push(g),n:()=>F.length}})());H.on(f)}; // 👁️ ตัวเฝ้าหน้าต่างรวมตัวเดียว (แทนตัวเฝ้าแยกของแต่ละระบบ · now/tree/gdmap/scard)
try{(()=>{if(window.treeOpen)return;
const $=id=>document.getElementById(id);
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s)}};
const N=n=>{try{return fmt(n)}catch(e){return String(n)}};
const WI={w0:['⚔️','ยุทธภพ'],w1:['☁️','เซียน'],w2:['🐺','สัตว์อสูร'],w3:['🌌','แดนเทพ'],l:['💠','วิญญาณยุทธ์'],h:['🔥','นรก'],s:['⏳','ชีวิตสั้น'],j:['🍂','รากขยะ'],rg:['🔁','ผู้ย้อนกาล'],k:['🌠','ทะลุฟ้า'],mn:['🏙️','ยุคปัจจุบัน']};
const wOf=g=>{const w=g.wid;if(w&&WI[w])return w;if(w&&/^[a-z]{1,2}$/.test(w))return'mn';if(g.ch==='hell')return'h';if(g.ch==='soul')return'l';return g.w?'w1':'w0'};
const COLS=['#e9b949','#7ad3c0','#e57aa8','#8fa8ff','#f08a5d','#b98cf0','#9bd36a','#5ec7f0'];
const hc=n=>{let h=0;for(const c of String(n))h=(h*31+c.charCodeAt(0))|0;return COLS[Math.abs(h)%COLS.length]};
function lives(){let G=[];try{G=(LS.get('murim_graves',[])||[]).filter(g=>g&&g.n&&+g.t>0)}catch(e){}return G.slice().sort((a,b)=>a.t-b.t)}
let SEL=-1,L=[];
function stats(L){const yrs=L.reduce((a,g)=>a+Math.min(+g.a||0,100000),0),old=L.reduce((a,g)=>(+g.a||0)>(+a.a||0)?g:a,L[0]||{}),W=new Set(L.map(wOf));
 const ln={};L.forEach(g=>{if(g.line)ln[g.line]=(ln[g.line]||0)+1});const big=Math.max(1,...Object.values(ln),1);return{yrs,old,w:W.size,big}}
function svg(L){const n=L.length,W=340,cx=W/2,STEP=60,top=50,H=top+n*STEP+70,yOf=i=>top+(n-1-i)*STEP+20,side=i=>i%2?1:-1;
 const tx=y=>cx+Math.sin(y/90)*14;
 let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block"><defs><linearGradient id="trTk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6b4a2a"/><stop offset="1" stop-color="#3a2614"/></linearGradient></defs>`;
 // ราก + พื้น
 s+=`<ellipse cx="${cx}" cy="${H-34}" rx="150" ry="16" fill="#1d2a17" opacity=".9"/>`;
 [-1,1].forEach(k=>{s+=`<path d="M${cx} ${H-46} q ${k*30} 10 ${k*70} 22" stroke="#4a3220" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${cx} ${H-44} q ${k*12} 14 ${k*26} 28" stroke="#4a3220" stroke-width="3" fill="none" stroke-linecap="round"/>`});
 // ลำต้น
 let d=`M${tx(H-44)} ${H-44}`;for(let y=H-44;y>=top;y-=10)d+=` L${tx(y).toFixed(1)} ${y}`;
 s+=`<path d="${d}" stroke="url(#trTk)" stroke-width="${Math.min(22,8+n*.25)}" fill="none" stroke-linecap="round"/>`;
 // กิ่ง + ผล
 const pos=L.map((g,i)=>{const y=yOf(i),k=side(i),x=tx(y)+k*(42+((i*37)%26));return{x,y,k}});
 L.forEach((g,i)=>{const p=pos[i],bx=tx(p.y+14);s+=`<path d="M${bx.toFixed(1)} ${p.y+14} Q ${((bx+p.x)/2).toFixed(1)} ${p.y+16} ${p.x.toFixed(1)} ${p.y}" stroke="#5a3d22" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M${((bx+p.x)/2).toFixed(1)} ${p.y+10} q ${p.k*6} -12 ${p.k*16} -10" fill="#3f6b34" opacity=".8"/>`});
 // สายตระกูล (line เดียวกันต่อกัน)
 const byL={};L.forEach((g,i)=>{if(g.line)(byL[g.line]=byL[g.line]||[]).push(i)});
 Object.entries(byL).forEach(([ln,ix])=>{if(ix.length<2)return;const c=hc(ln);for(let j=1;j<ix.length;j++){const a=pos[ix[j-1]],b=pos[ix[j]];s+=`<path d="M${a.x.toFixed(1)} ${a.y} C ${(a.x+a.k*40).toFixed(1)} ${a.y} ${(b.x+b.k*40).toFixed(1)} ${b.y} ${b.x.toFixed(1)} ${b.y}" stroke="${c}" stroke-width="2.5" stroke-dasharray="5 4" fill="none" opacity=".85"/>`}});
 L.forEach((g,i)=>{const p=pos[i],a=+g.a||0,r=Math.max(13,Math.min(22,10+Math.log10(a+1)*4)),c=g.line&&byL[g.line]&&byL[g.line].length>1?hc(g.line):'#c9b38a',w=WI[wOf(g)];
  s+=`<g class="trN${i===SEL?' on':''}" data-i="${i}" style="cursor:pointer"><circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="${r+4}" fill="${c}" opacity="${i===SEL?.55:.18}"/><circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="${r}" fill="#141a2c" stroke="${c}" stroke-width="2"/><text x="${p.x.toFixed(1)}" y="${p.y+6}" text-anchor="middle" font-size="${Math.round(r*.95)}">${w[0]}</text>`+
  `<text x="${(p.x+p.k*(r+6)).toFixed(1)}" y="${p.y-3}" text-anchor="${p.k>0?'start':'end'}" font-size="11" fill="#eee" font-weight="700">${E(String(g.n).slice(0,11))}</text><text x="${(p.x+p.k*(r+6)).toFixed(1)}" y="${p.y+11}" text-anchor="${p.k>0?'start':'end'}" font-size="10" fill="#aaa">${N(a)} ปี${g.g>1?' · รุ่น '+g.g:''}</text></g>`});
 return s+'</svg>'}
function card(g){if(!g)return`<p class="tag2" style="text-align:center;margin:0">แตะผลบนต้นไม้เพื่อดูชีวิตนั้น</p>`;const w=WI[wOf(g)];
 return`<div class="trC"><i>${w[0]}</i><div><b>${g.e?'「'+E(g.e)+'」 ':''}${E(g.n)}</b><small>${w[1]} · อายุ ${N(+g.a||0)} ปี${g.r?' · '+E(g.r):''}${g.g>1?' · รุ่นที่ '+g.g:''}</small><small>${E(g.c||'')}${g.d?' · '+E(g.d):''}</small>${g.bye?`<small class="trBye">“${E(String(g.bye).slice(0,90))}”</small>`:''}</div></div>`+(g.lid&&typeof openLifeView==='function'?`<button class="gbtn" style="width:100%;margin-top:6px" onclick="openLifeView('${E(g.lid)}')">📖 อ่านชีวิตนี้</button>`:'')}
function treeOpen(){L=lives();SEL=-1;
 if(!L.length){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🌳 ต้นตระกูลข้ามชาติ</h3><p class="tag2" style="text-align:center;padding:20px 0">ยังไม่มีชีวิตที่จบลง · เกิดแล้วใช้ชีวิตให้สุด ต้นไม้จะงอกจากชีวิตแรก</p>`,'tree');return}
 const st=stats(L);
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="trW"><h3>🌳 ต้นตระกูลข้ามชาติ</h3>
 <div class="trS"><span><b>${N(L.length)}</b><small>ชีวิต</small></span><span><b>${N(st.yrs)}</b><small>ปีที่ใช้ชีวิต</small></span><span><b>${st.w}</b><small>โลก</small></span><span><b>${st.big}</b><small>รุ่นยาวสุด</small></span></div>
 <div class="trBox" id="trBox">${svg(L)}</div><div id="trCard">${card(null)}</div>
 <p class="tag2" style="margin:0">ล่าสุดอยู่ยอด · ชีวิตแรกอยู่ที่ราก · เส้นประสีเดียวกัน = สืบทอดเป็นลูกหลาน (👶 เล่นต่อเป็นลูก ตอนจบชีวิต)</p></div>`,'tree');
 bind();const b=$('trBox');if(b)b.scrollTop=0}
function bind(){const b=$('trBox');if(!b)return;b.onclick=e=>{const n=e.target.closest&&e.target.closest('.trN');if(!n)return;SEL=+n.dataset.i;const sc=b.scrollTop;b.innerHTML=svg(L);b.scrollTop=sc;const c=$('trCard');if(c)c.innerHTML=card(L[SEL])}}
window.treeOpen=treeOpen;
// ---------- ทางเข้า ----------
const BTN=`<button class="opt trMB" onclick="closeM();setTimeout(treeOpen,120)">🌳 ต้นตระกูลข้ามชาติ<small>ทุกชีวิตที่ผ่านมาบนต้นไม้ต้นเดียว</small></button>`;
MOH(()=>{try{const m=$('modal');if(!m||m.querySelector('.trGB'))return;const h=m.querySelector('h3');if(h&&/^🪦 สุสาน/.test(h.textContent||''))h.insertAdjacentHTML('afterend',`<button class="pbtn trGB" style="width:100%;margin:4px 0 8px" onclick="treeOpen()">🌳 ดูเป็นต้นตระกูล</button>`)}catch(e){}});
try{H.on('menu','tree',m=>{try{const g=m.querySelector('.mgrid');if(g&&!g.querySelector('.trMB'))g.insertAdjacentHTML('beforeend',BTN)}catch(e){}})}catch(e){}
// ปุ่มเมนูหน้าแรกย้ายไปรวมที่ 🌟 ระบบเสริม (w/now.js · ไม่ห่อ openTitleMenu แล้ว)
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#modal[data-k="tree"] .trW{display:flex;flex-direction:column;gap:7px}#modal[data-k="tree"] h3{margin:0;padding-right:30px}
#modal[data-k="tree"] .trS{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}#modal[data-k="tree"] .trS span{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border-radius:9px;background:rgba(255,255,255,.05)}
#modal[data-k="tree"] .trS b{color:#e9b949;font-size:1.05em}#modal[data-k="tree"] .trS small{font-size:.7em;opacity:.7}
#modal[data-k="tree"] .trBox{max-height:52vh;overflow:auto;border-radius:12px;background:radial-gradient(ellipse at 50% 100%,#1a2a1a,#0b1020 70%);-webkit-overflow-scrolling:touch}
#modal[data-k="tree"] .trN.on circle:nth-child(2){stroke-width:3.5}
#modal[data-k="tree"] .trC{display:grid;grid-template-columns:36px 1fr;gap:8px;align-items:start;padding:8px;border-radius:10px;background:rgba(255,255,255,.05)}#modal[data-k="tree"] .trC>i{font-style:normal;font-size:28px;text-align:center}
#modal[data-k="tree"] .trC b{display:block}#modal[data-k="tree"] .trC small{display:block;opacity:.75;font-size:.8em}#modal[data-k="tree"] .trC .trBye{font-style:italic;opacity:.9;margin-top:3px}`;
document.head.appendChild(css);
})()}catch(e){console.error('tree.js',e)}
try{wReady('tree')}catch(e){}
