// ============================================================
// /w/qol2.js 🧰 ความสะดวกรอบ 2 (ทุกโลก · โหลดต่อจาก qol.js)
//  1) 💰 ป้าย "ขาดเงิน" บนตัวเลือก: ตัวเลือกที่เขียนราคาไว้ เช่น "(300 ตำลึง)" / "ใช้ 500 บาท" แต่เงินไม่พอ
//     → ต่อท้ายคำอธิบาย "⚠️ ขาด 💰 X" (H.filter choice · สำเนาตัวเลือก ไม่แก้ข้อมูลถาวร · หน่วยต้องตรงกับ curW())
//  2) ⌨️ ปุ่มลัด: N = แจ้งเตือนที่เด้งไปแล้ว (islHistory) · หน้า ? (openKeys เดิมของ app.js บอกผิด "1–9 เลือกโฟกัส" และไม่ครบ)
//     → แทนที่ window.openKeys ด้วยรายการที่ตรงกับตัวจัดปุ่มจริง (app.js deskBuild: 1–9/Space/A/S/F/M/B/Q/L/Esc · F/V จอคอม)
//  3) 👥 บันทึกชีวิต: ชิปชื่อคนสำคัญ (คู่ครอง ลูก เพื่อนร่วมรุ่น ที่มีชื่ออยู่ในบันทึก) เหนือช่องค้นหาของ q27.js → แตะ = กรองทั้งชีวิต
//  ไม่ห่อฟังก์ชันกลาง · ไม่แตะกติกา
// ============================================================
try{(()=>{if(window._qol2)return;window._qol2=1;
const D=document,$i=id=>D.getElementById(id);
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const M=n=>{try{return fmtM(n)}catch(e){return String(n)}};

// ---------- 1) 💰 ขาดเงิน ----------
const PR=[/\(\s*([\d,]+)\s*([^\s\d,()][^()]{0,14}?)\s*\)/,/(?:ใช้|จ่าย|เสีย|ราคา)\s*([\d,]+)\s*([^\s\d,()·]{1,14})/];
function cost(o){const cur=(()=>{try{return curW()}catch(e){return''}})();for(const src of[o.t,o.s]){const t=strip(src);if(!t)continue;
 for(const re of PR){const m=re.exec(t);if(!m)continue;const u=m[2].trim();if(u===cur||u==='💰'||(cur&&u.startsWith(cur)))return +m[1].replace(/,/g,'')}}return 0}
H.filter('choice','qol2-need',a=>{try{if(!a||!Array.isArray(a.opts)||!live())return a;const mon=+S.money||0;let out=null;
 a.opts.forEach((o,j)=>{if(!o||o.skip)return;const c=cost(o);if(!c||c<=mon)return;const tag=`⚠️ ขาด 💰 ${M(c-mon)}`;if(String(o.s||'').includes('ขาด 💰'))return;
  out=out||a.opts.slice();out[j]=Object.assign(Object.create(Object.getPrototypeOf(o)),o,{s:o.s?`${o.s} · ${tag}`:tag})});
 if(out)a.opts=out}catch(e){}return a});

// ---------- 2) ⌨️ ปุ่มลัดเพิ่ม ----------
const KEYS=[['1–9','เลือกตัวเลือก (หน้าต่างเหตุการณ์)'],['Esc','ปิดหน้าต่าง / ย่อตัวเลือก'],['Space','หยุด / เล่นต่อ'],['A','เปิด/ปิดออโต้ (กดค้างปุ่ม 🤖 = ตั้งค่า)'],['S','เปลี่ยนความเร็ว'],['F','ข้ามข้อความที่กำลังขึ้น (จอคอม: ย่อ/เปิดแผงโฟกัสด้วย)'],['M','เมนู'],['B','กระเป๋า'],['Q','เควส'],['L','บันทึกชีวิต'],['N','แจ้งเตือนที่เด้งไปแล้ว'],['V','ขนาดภาพฉาก ปกติ · เล็ก · ซ่อน (จอคอม)'],['?','หน้านี้']];
window.qolKeys=window.openKeys=function(){try{modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⌨️ ปุ่มลัด</h3><div class="q2Keys">${KEYS.map(([k,t])=>`<kbd>${k}</kbd><span>${t}</span>`).join('')}</div><p class="tag2">ใช้ได้ตอนอยู่ในเกม · พิมพ์ในช่องข้อความอยู่จะไม่ทำงาน</p>`,'keys')}catch(e){}};
D.addEventListener('keydown',e=>{try{const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(e.ctrlKey||e.metaKey||e.altKey)return;
 const g=$i('game'),inGame=g&&g.classList.contains('on');if(!inGame)return;
 if((e.key==='n'||e.key==='N')&&!(typeof modalOpen!=='undefined'&&modalOpen)&&typeof islHistory==='function'){islHistory();e.preventDefault()}}catch(x){}});

// ---------- 3) 👥 ชิปชื่อคนในบันทึกชีวิต ----------
function names(){const L=[];try{if(S.spouse&&S.spouse.n)L.push(['💍',S.spouse.n]);(S.children||[]).forEach(k=>k&&k.n&&L.push([k.alive===false?'🕯️':'👶',k.n]));try{(peers||[]).forEach(p=>p&&p.name&&L.push(['👤',p.name]))}catch(e){}}catch(e){}
 const txt=(()=>{try{return (S.key||[]).join('\n')+'\n'+($i('feed')?$i('feed').textContent:'')}catch(e){return''}})();const seen=new Set();
 return L.filter(([,n])=>{if(!n||n.length<2||seen.has(n))return false;seen.add(n);return txt.includes(n)}).slice(0,10)}
function chips(){try{const m=$i('modal');if(!m||!S)return;const res=$i('llRes'),lab=m.querySelector('.llS');if(!res||!lab||m.querySelector('.q2Pp'))return;const N=names();if(!N.length)return;
 lab.insertAdjacentHTML('afterend',`<div class="q2Pp" role="group" aria-label="กรองตามคน">${N.map(([ic,n])=>`<button type="button" data-n="${E(n)}">${ic} ${E(n)}</button>`).join('')}</div>`);
 m.querySelectorAll('.q2Pp button').forEach(b=>b.onclick=()=>{const inp=lab.querySelector('input'),on=b.classList.contains('on');m.querySelectorAll('.q2Pp button').forEach(x=>x.classList.remove('on'));const v=on?'':b.dataset.n;if(!on)b.classList.add('on');if(inp)inp.value=v;try{window._llQ&&_llQ(v)}catch(e){}})}catch(e){}}
try{const mm=$i('modal');if(mm)new MutationObserver(()=>{if($i('llRes'))chips()}).observe(mm,{childList:true})}catch(e){}

const css=D.createElement('style');css.textContent=`
#modal[data-k="keys"] .q2Keys{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:center;margin:10px 0}
#modal[data-k="keys"] kbd{display:inline-block;min-width:2.4em;text-align:center;padding:3px 8px;border-radius:7px;border:1px solid var(--line,#5554);border-bottom-width:3px;font:inherit;font-size:13px;background:#ffffff0d}
#modal .q2Pp{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}
#modal .q2Pp button{min-height:32px;padding:4px 10px;border-radius:999px;border:1px solid var(--line,#5554);background:#ffffff0a;color:inherit;font:inherit;font-size:13px;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#modal .q2Pp button.on{border-color:#e0a030;background:#e0a03026}
#modal .q2Pp button:focus-visible{outline:2px solid #e0a030;outline-offset:2px}`;
D.head.appendChild(css);
})()}catch(e){console.error('qol2',e)}
try{wReady('qol2')}catch(e){}
