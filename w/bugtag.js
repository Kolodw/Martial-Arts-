// ============================================================
// /w/bugtag.js 📍 แท็กโลก/โหมด ในหน้าแจ้งบั๊ก/เสนอฟีเจอร์ (บอส: "จะได้รู้ว่าบั๊กจากโลกไหน ฟีเจอร์ใส่โลกไหน")
//  - ฟอร์ม: แถวแท็ก (เลือกได้ 3) เหนือช่องพิมพ์ · เลือกให้อัตโนมัติจากโลก/โหมดที่กำลังเล่น (ไม่ได้เล่นอยู่ = 🏠 หน้าแรก)
//  - ส่ง: api bug {g:[...]} (เซิร์ฟเวอร์กรองด้วย BUG_TG ใน api/online.js) · ส่ง GitHub ใส่ [แท็ก] หน้าหัวเรื่อง · bugInfo แนบชื่อโลก
//  - กระดาน: ชิปแท็กหลังชื่อ (window._bgTag ใน openReport) + ตัวกรอง "📍 โลก" ต่อจากแท็บ บั๊ก/ฟีเจอร์ (bugFilt)
//  - หน้าผู้ดูแลแสดงแท็กด้วย (api/online.js)
// ============================================================
try{(()=>{if(window._bgTagJs)return;window._bgTagJs=1;
const D=document,$i=id=>D.getElementById(id);
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ต้องตรงกับ BUG_TG ใน api/online.js
const TG=[['all','🌐','ทุกโลก'],['murim','⚔️','ยุทธภพ'],['xian','☁️','เซียน'],['god','🌟','แดนเทพ'],['beast','🐉','สัตว์อสูร'],['soul','⭕','ดวงจิต'],['loop','🔁','ย้อนกาล'],
 ['hell','🔥','อเวจี'],['short','⏳','อายุสั้น'],['junk','🗑️','รากขยะ'],['sky','🌠','ทะลุฟ้า'],['fog','🌉','ม่านหมอก'],['fan','✨','แฟนตาซี'],['ani','🐾','สัตว์ยุคปัจจุบัน'],
 ['mw_normal','🏙️','ยุคปัจจุบัน'],['mw_hunter','🌀','ฮันเตอร์'],['mw_under','🌃','โลกใต้ดิน'],['mw_ghost','👻','ผีไทย'],['mw_loop','🔂','วนลูป'],['mw_zombie','🧟','ซอมบี้'],
 ['mw_tower','🏰','หอคอย'],['mw_game','🎮','ระบบเกม'],['mw_gatewon','💀','เกตชนะ'],['mw_doom','☄️','วันสิ้นโลก'],['custom','✍️','สร้างตัวละคร/โลก'],['sys','🏠','หน้าแรก/ออนไลน์/ร้าน']];
const TM={};TG.forEach(t=>TM[t[0]]=t);
const GROUPS=[['ทั่วไป',['all','sys','custom']],['โลกโบราณ',['murim','xian','god','beast','soul','loop']],['โหมดท้าทาย',['hell','short','junk']],['โลกพิเศษ',['sky','fog','fan','ani']],['ยุคปัจจุบัน',['mw_normal','mw_hunter','mw_under','mw_ghost','mw_loop','mw_zombie','mw_tower','mw_game','mw_gatewon','mw_doom']]];
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
// โลก/โหมดที่กำลังเล่นอยู่
function now(){const g=[];try{if(!live())return['sys'];let w=null;try{const wb=window._wbOf&&_wbOf();if(wb&&TM[wb.w])w=wb.w}catch(e){}
 if(!w){if(S.beastMode)w='beast';else if(S.mw)w=S.mw.fog?'fog':S.mw.sky?'sky':S.mw.fan?'fan':S.mw.ani?'ani':'mw_normal';else if(S.ch==='soul')w='soul';else if(S.ch==='regress')w='loop';else if(S.ch==='hell')w='hell';else if(S.xt)w='god';else if(S.xian)w='xian';else w='murim'}
 g.push(w);if(S.ch==='short'&&w!=='short')g.push('short');if(S.ch==='junk'&&w!=='junk')g.push('junk');if(S.custom&&!S.mw)g.push('custom')}catch(e){g.push('all')}return g.filter(x=>TM[x]).slice(0,3)}
let SEL=null;
const lab=k=>TM[k]?TM[k][1]+' '+TM[k][2]:k;
window._bgTag=g=>{const L=(Array.isArray(g)?g:[]).filter(k=>TM[k]);return L.length?`<span class="bgTs">${L.map(k=>`<span class="bgT">${E(lab(k))}</span>`).join('')}</span>`:''};
function chips(){const box=D.querySelector('#modal .bgPick');if(!box)return;const S0=SEL||[];
 box.querySelector('.bgSel').innerHTML=S0.length?S0.map(k=>`<button type="button" class="bgT on" data-k="${k}" aria-label="เอาแท็ก ${E(TM[k][2])} ออก">${E(lab(k))} ✕</button>`).join(''):'<span class="tag2">ยังไม่ได้เลือก — แตะเลือกด้านล่าง</span>';
 box.querySelectorAll('.bgAll button').forEach(b=>{const on=S0.includes(b.dataset.k);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')})}
function pick(k){SEL=SEL||[];const i=SEL.indexOf(k);if(i>=0)SEL.splice(i,1);else{if(k==='all')SEL=['all'];else{SEL=SEL.filter(x=>x!=='all');if(SEL.length>=3)SEL.shift();SEL.push(k)}}chips()}
function form(){try{const m=$i('modal');if(!m||m.dataset.k!=='bug')return;const f=m.querySelector('.fbform'),tx=m.querySelector('#bugTx');if(!f||!tx||f.querySelector('.bgPick'))return;
 if(!SEL)SEL=now();const idea=(window.BUGK||(typeof BUGK!=='undefined'?BUGK:'bug'))==='idea';
 tx.insertAdjacentHTML('beforebegin',`<div class="bgPick"><div class="bgH">📍 ${idea?'อยากให้เพิ่มในโลก/โหมดไหน':'เจอในโลก/โหมดไหน'} <small class="tag2">เลือกได้ 3 · เลือกให้จากที่เล่นอยู่แล้ว</small></div><div class="bgSel"></div>
  <details class="bgMore"><summary>เปลี่ยน/เพิ่มโลก ▾</summary><div class="bgAll">${GROUPS.map(([n,L])=>`<div class="bgGr"><b>${n}</b><div>${L.map(k=>`<button type="button" class="bgT" data-k="${k}">${E(lab(k))}</button>`).join('')}</div></div>`).join('')}</div></details></div>`);
 f.querySelector('.bgPick').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;e.preventDefault();pick(b.dataset.k)});chips()}catch(e){console.error('bgtag',e)}}
// ส่งขึ้นกระดาน: แนบแท็ก
window.bugPost=async function(){const x=($i('bugTx').value||'').trim();if(x.length<3)return toast('พิมพ์รายละเอียดก่อน');const g=(SEL&&SEL.length?SEL:now()).slice(0,3);
 try{await api('bug',{n:pname(),k:BUGK,x,g,v:VERSION,info:bugInfo()});toast('ส่งแล้ว ขอบคุณ');try{drSet('bug','')}catch(e){}SEL=null;openReport()}catch(e){toast(e.message==='rate'?'รอ 30 วินาทีก่อนส่งใหม่':'ส่งไม่สำเร็จ')}};
// ส่ง GitHub: [แท็ก] หน้าหัวเรื่อง
window.bugSend=function(){const g=(SEL&&SEL.length?SEL:now()).map(k=>TM[k]?TM[k][2]:k);const pre=g.length?'['+g.join('/')+'] ':'';
 const t=(pre+($i('bugTx').value||'แจ้งปัญหา')).slice(0,80),b=(($i('bugTx').value||'')+'\n\n📍 '+g.join(', ')+'\n```\n'+bugInfo()+'\n```').slice(0,1800);
 window.open(`https://github.com/Kolodw/Martial-Arts-/issues/new?title=${encodeURIComponent(t)}&body=${encodeURIComponent(b)}`,'_blank','noopener')};
// ข้อมูลแนบ: ชื่อโลกจริง (เดิมบอกแค่ เซียน/ยุทธภพ)
if(typeof bugInfo==='function'){const _bi=bugInfo;window.bugInfo=function(){let s='';try{s=_bi.apply(this,arguments)}catch(e){}try{s=s.replace(/\n/,'\n📍 '+now().map(lab).join(' · ')+(live()?` · ${S.ch||'normal'}`:'')+'\n')}catch(e){}return s}}
// กระดาน: ตัวกรองโลก ต่อจากแท็บ บั๊ก/ฟีเจอร์
let GF='';
function tagFilt(){try{const el=$i('bugList');if(!el)return;const its=[...el.querySelectorAll('.fbi')];if(!its.length)return;
 const cnt={};its.forEach(d=>{(d.dataset.g||'').split(' ').filter(Boolean).forEach(k=>cnt[k]=(cnt[k]||0)+1)});
 if(GF)its.forEach(d=>{if(d.style.display==='none')return;const g=(d.dataset.g||'').split(' ');if(!g.includes(GF)&&!(GF!=='all'&&g.includes('all')))d.style.display='none'});
 let bar=$i('bugTg');if(!bar){bar=D.createElement('div');bar.id='bugTg';bar.className='bgFilt';const fb=$i('bugFb');(fb||el).insertAdjacentElement(fb?'afterend':'beforebegin',bar)}
 const ks=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);const html=`<label>📍 <select aria-label="กรองตามโลก/โหมด"><option value="">ทุกโลก/โหมด</option>${ks.map(k=>`<option value="${k}" ${GF===k?'selected':''}>${E(lab(k))} (${cnt[k]})</option>`).join('')}</select></label>${ks.length?'':'<small class="tag2">รายการเก่ายังไม่มีแท็ก</small>'}`;
 if(bar.innerHTML!==html){bar.innerHTML=html;bar.querySelector('select').onchange=e=>{GF=e.target.value;try{bugFilt()}catch(x){}}}}catch(e){}}
if(typeof bugFilt==='function'){const _bf=bugFilt;window.bugFilt=function(){const r=_bf.apply(this,arguments);tagFilt();return r}}
try{const mm=$i('modal');if(mm)new MutationObserver(()=>{if(mm.dataset.k==='bug'){form();if($i('bugList')&&!$i('bugTg'))setTimeout(tagFilt,50)}else SEL=null}).observe(mm,{childList:true})}catch(e){}
window._bgTags={TG,now};
const css=D.createElement('style');css.textContent=`
#modal[data-k="bug"] .bgPick{margin:6px 0 8px;padding:8px 10px;border:1px solid var(--line,#5554);border-radius:12px;background:#ffffff08}
#modal[data-k="bug"] .bgH{font-weight:700;font-size:13.5px;margin-bottom:6px}
#modal[data-k="bug"] .bgSel{display:flex;flex-wrap:wrap;gap:6px;min-height:28px;align-items:center}
#modal[data-k="bug"] .bgT{display:inline-flex;align-items:center;gap:3px;min-height:28px;padding:2px 10px;border-radius:999px;border:1px solid var(--line,#5554);background:#ffffff0a;color:inherit;font:inherit;font-size:12.5px;cursor:pointer;white-space:nowrap}
#modal[data-k="bug"] .bgT.on{border-color:#e0a030;background:#e0a03026;color:#f2c14e}
#modal[data-k="bug"] .bgT:focus-visible{outline:2px solid #e0a030;outline-offset:2px}
#modal[data-k="bug"] .bgMore summary{cursor:pointer;font-size:12.5px;opacity:.85;margin-top:6px;padding:4px 0}
#modal[data-k="bug"] .bgGr{margin-top:6px}#modal[data-k="bug"] .bgGr b{display:block;font-size:11.5px;opacity:.7;margin-bottom:3px}
#modal[data-k="bug"] .bgGr div{display:flex;flex-wrap:wrap;gap:5px}
#modal .fbi .h .bgTs{flex:1;display:flex;flex-wrap:wrap;gap:4px;margin:0 6px;min-width:0}
#modal .fbi .bgT{display:inline-block;padding:0 7px;min-height:0;border-radius:999px;font-size:11px;font-weight:600;background:#e0a0301c;border:1px solid #e0a03044;color:#f2c14e;cursor:default}
#modal[data-k="bug"] .bgFilt{margin:6px 0}#modal[data-k="bug"] .bgFilt select{min-height:32px;padding:3px 8px;border-radius:8px;border:1px solid var(--line,#5554);background:#0003;color:inherit;font:inherit;font-size:13px;max-width:100%}`;
D.head.appendChild(css);
})()}catch(e){console.error('bugtag',e)}
try{wReady('bugtag')}catch(e){}
