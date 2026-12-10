// 🧰 qol.js — ความสะดวก 6 อย่าง ทุกโลก (BLOCK 348)
//  1) 🏷️ จำว่าชาติก่อนเลือกอะไร: ป้ายใต้ตัวเลือกของเหตุการณ์ที่เคยเจอ "ชาติก่อน: เลือกข้อนี้ → ชื่อเสียง +3" (LS murim_qpk · ปิดได้ murim_qpkOn=0)
//     ผลที่จำ = ส่วนต่างค่าที่ nv.js วัดรอบ choiceRun (window._qolPick) · เก็บในเครื่องนี้เท่านั้น
//  2) 📌 ค่าบนแถบบน: เลือก 2 ค่า (พลัง เงิน กรรม ชื่อเสียง พลังชีวิต) วางใต้ชื่อ · ตัวเลขเป็น .px ให้ fx.js หมุนได้ (LS murim_qpin)
//  3) ⭐ เก็บบรรทัดที่ชอบ: กดค้างบรรทัดในบันทึก 0.55 วิ → S.qBm · ดูได้ในเมนู และใส่ใน "ฉากจำ" ของเครดิตเพลงปิด (dh.js S._dh.hl)
//  5) 📤 หน้าจบชีวิต: ปุ่มแชร์/การ์ดรูปหลายระบบรวมเป็นปุ่มเดียว (#qShG → แผ่นเลือก #qShP · กดปุ่มเดิมให้)
//  6) 👴 กล่องสอนของปู่ (onb.js #coach) อยู่บนจอ → ปีรอ (ผ่าน window._rdU · สูงสุด 90 วิ)
//  4) 🔁 ทำต่อเมื่อกลับมาเล่น: เปิดเกมกลับมาเจอชีวิตที่ค้าง → ป้ายสรุปอายุ ชื่อเรื่องชีวิต (dh) สิ่งที่ค้าง + ปุ่มไปหน้า 🗺️ เส้นทางชีวิตที่มีอยู่แล้ว
//  ไม่ห่อฟังก์ชันกลาง (H.filter choice / H.on menu/life/death) · ไม่แตะกติกา
try{(()=>{if(window._qol)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const norm=t=>strip(t).replace(/[\d,.]+/g,'#').replace(/[^\p{L}\p{M}\p{N}#]+/gu,'').slice(0,48);// ชื่อ/ตัวเลขต่างกันนิดหน่อยยังนับเป็นเหตุการณ์เดียวกัน
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtN=n=>{n=Math.round(n);const a=Math.abs(n);return (a>=1e6?(a/1e6).toFixed(1).replace(/\.0$/,'')+'M':a>=1e4?(a/1e3).toFixed(1).replace(/\.0$/,'')+'k':a.toLocaleString('en-US'))};
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const LAB={power:'⚡ พลัง',money:'💰 เงิน',fame:'⭐ ชื่อเสียง',karma:'☯ กรรม',hp:'❤️ พลังชีวิต',int:'🧠 ปัญญา'};

// ---------- 1) จำตัวเลือกชาติก่อน ----------
const pkOn=()=>LSg('murim_qpkOn',1)!==0;
let PK=LSg('murim_qpk',{});// key → {t:ข้อความตัวเลือก, d:{power:+3}, n:ครั้ง, at:เวลา}  (เก็บ "ข้อล่าสุดที่เลือก" ต่อเหตุการณ์)
window._qolPick=({title,pick,d})=>{try{const k=norm(title);if(!k||!pick)return;const o=PK[k]||{};const ok=norm(pick);
 PK[k]={t:ok,v:String(pick).slice(0,40),d:d||{},n:(o.t===ok?(o.n|0):0)+1,at:Date.now(),c:(o.c|0)+1,age:(S&&S.age)|0};
 const ks=Object.keys(PK);if(ks.length>500){ks.sort((a,b)=>PK[a].at-PK[b].at).slice(0,ks.length-450).forEach(x=>delete PK[x])}LSs('murim_qpk',PK)}catch(e){}};
const dTxt=d=>{const L=Object.keys(d||{}).filter(k=>LAB[k]).sort((a,b)=>Math.abs(d[b])-Math.abs(d[a])).slice(0,2).map(k=>`${LAB[k]} ${d[k]>0?'+':'−'}${fmtN(d[k])}`);return L.length?L.join(' · '):'ไม่มีค่าเปลี่ยนทันที'};
H.filter('choice','qol-pk',a=>{try{if(!pkOn()||!a||!a.opts)return a;const r=PK[norm(a.title)];if(!r)return a;
  const j=a.opts.findIndex(o=>o&&norm(o.t)===r.t);if(j<0)return a;const o=a.opts[j],tag=`🏷️ ชาติก่อนเลือกข้อนี้ → ${dTxt(r.d)}`;
  // สำเนาตัวเลือก ไม่แก้ของเดิม (ตัวเลือกบางชุดเป็นข้อมูลถาวร ใช้ซ้ำทุกปี)
  a.opts=a.opts.slice();a.opts[j]=Object.assign(Object.create(Object.getPrototypeOf(o)),o,{s:o.s?`${o.s} · ${tag}`:tag})}catch(e){}return a});

// ---------- 2) ค่าบนแถบบน ----------
const PIN_OPT={power:['⚡','พลัง',()=>+S.power||0],money:['💰','เงิน',()=>+S.money||0],karma:['☯','กรรม',()=>+S.karma||0],fame:['⭐','ชื่อเสียง',()=>+S.fame||0],hp:['❤️','พลังชีวิต',()=>+S.hp||0]};
const pins=()=>{const v=LSg('murim_qpin',['power','money']);return Array.isArray(v)?v.filter(k=>PIN_OPT[k]).slice(0,2):[]};
function pinDraw(){try{const top=D.querySelector('#game .box.top');if(!top||!live())return;let row=$i('qPinRow');const P=pins();const gh=(()=>{try{return window._q3gh?_q3gh():''}catch(e){return''}})();
 if(!P.length&&!gh){if(row)row.remove();return}
 if(!row||!top.contains(row)){row=D.createElement('div');row.id='qPinRow';const anchor=$i('gRealm')||top.querySelector('.gNm')||top.firstElementChild;(anchor&&anchor.parentNode===top?anchor:top.lastElementChild||top).insertAdjacentElement('afterend',row);row.onclick=e=>{e.stopPropagation();pinPick()}}
 const want=P.map((k,i)=>`<span class="qPin"><span class="qPinI">${PIN_OPT[k][0]}</span><span class="px" id="qpv${i}">${fmtN(PIN_OPT[k][2]())}</span></span>`).join('')+gh;// 👻 เงาชาติก่อน (w/qol3.js)
 // เขียนเฉพาะตอนค่าเปลี่ยน (ไม่ไปลบเลขหมุนของ fx.js ระหว่างหมุน)
 const sig=P.map(k=>k+':'+fmtN(PIN_OPT[k][2]())).join('|')+gh;if(row.dataset.sig!==sig){row.dataset.sig=sig;row.innerHTML=want}}catch(e){}}
setInterval(pinDraw,500);
function pinPick(){const P=pins();try{modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📌 ค่าบนแถบบน</h3><p class="tag2">เลือกได้ 2 ค่า แตะซ้ำเพื่อเอาออก</p><div class="mgrid">${Object.keys(PIN_OPT).map(k=>`<button class="opt" onclick="_qol.pinT('${k}')" ${P.includes(k)?'style="outline:2px solid var(--fxc,#f0c860)"':''}>${PIN_OPT[k][0]} ${PIN_OPT[k][1]}<small>${P.includes(k)?'✅ แสดงอยู่':'แตะเพื่อแสดง'}</small></button>`).join('')}</div>`,'qpin')}catch(e){}}
function pinT(k){let P=pins();if(P.includes(k))P=P.filter(x=>x!==k);else{P.push(k);if(P.length>2)P.shift()}LSs('murim_qpin',P);const r=$i('qPinRow');if(r)r.dataset.sig='';pinDraw();pinPick()}

// ---------- 3) เก็บบรรทัดที่ชอบ ----------
const bm=()=>{if(!S)return[];if(!Array.isArray(S.qBm))S.qBm=[];return S.qBm};
let lpT=null,lpEl=null,lpX=0,lpY=0;
D.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#feed .bub');if(!b||e.button>0)return;lpEl=b;lpX=e.clientX;lpY=e.clientY;clearTimeout(lpT);
 lpT=setTimeout(()=>{const el=lpEl;lpEl=null;if(!el||!live())return;const t=strip(el.textContent).slice(0,140);if(!t)return;const L=bm();const i=L.findIndex(x=>x.t===t);
  if(i>=0){L.splice(i,1);el.classList.remove('qBmOn');try{toast('เอาออกจากฉากที่เก็บแล้ว')}catch(x){}}
  else{if(L.length>=30)L.shift();L.push({a:(S.age|0),t});toHl(t);el.classList.add('qBmOn');try{toast('⭐ เก็บฉากนี้แล้ว · ดูได้ในเมนู')}catch(x){}try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}}
  el._qBmJust=Date.now()},550)},true);
['pointerup','pointercancel'].forEach(ev=>D.addEventListener(ev,()=>{clearTimeout(lpT);lpEl=null},true));
D.addEventListener('pointermove',e=>{if(lpEl&&(Math.abs(e.clientX-lpX)>8||Math.abs(e.clientY-lpY)>8)){clearTimeout(lpT);lpEl=null}},true);
// หลังกดค้างจนเก็บ อย่าให้นับเป็นแตะ (บางบรรทัดแตะแล้วเปิดรายละเอียด)
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#feed .bub');if(b&&b._qBmJust&&Date.now()-b._qBmJust<700){e.stopImmediatePropagation();e.preventDefault()}},true);
D.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#feed .bub'))e.preventDefault()},true);
function bmOpen(){const L=bm();try{modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⭐ ฉากที่เก็บไว้</h3><p class="tag2">กดค้างบรรทัดในบันทึกเพื่อเก็บ/เอาออก · ชีวิตนี้ ${L.length}/30</p>${L.length?`<div class="qBmL">${L.slice().reverse().map(x=>`<div><small>อายุ ${x.a}</small>${E(x.t)}</div>`).join('')}</div>`:'<p class="tag2">ยังไม่ได้เก็บฉากไหน</p>'}`,'qbm')}catch(e){}}
// ติดไปกับเครดิตเพลงปิดของชุดอนิเมชัน (dh.js · S._dh.hl = ฉากจำ) — ใส่ตอนเก็บ เพื่อให้เครดิตตอนจบมีฉากที่ผู้เล่นเลือกเอง
const toHl=t=>{try{if(S&&S._dh&&Array.isArray(S._dh.hl)){const x='⭐ '+t.slice(0,68);if(!S._dh.hl.includes(x)){S._dh.hl.push(x);if(S._dh.hl.length>14)S._dh.hl.shift()}}}catch(e){}};
// ---------- 4) ทำต่อเมื่อกลับมาเล่น ----------
let shown=false;
function resume(){if(shown)return;try{if(!live()||!$i('game')||!$i('game').classList.contains('on'))return;shown=true;
 const last=LSg('murim_qLast',0),gap=Date.now()-last;if(last&&gap<2*3600e3)return;// เพิ่งเล่นไป ไม่ต้องสรุป
 const items=[];
 try{const s=S.sys;if(s&&typeof MAINQ!=='undefined'){const L=MAINQ[s.t]||[];if(s.main<L.length)items.push(`📜 เควสหลักบทที่ ${s.main+1}: ${L[s.main][0]}`)}}catch(e){}
 try{const q=(S.sys&&S.sys.quests)||[];const soon=q.filter(x=>x.dl!=null&&x.dl-S.age<=2);if(soon.length)items.push(`⏳ เควสใกล้หมดเวลา ${soon.length} อัน`)}catch(e){}
 try{const f=S.edf||{};if(f.zxIn&&!f.zxRev)items.push('🏮 เรื่องลูกเขยแต่งเข้าบ้านยังไม่จบ')}catch(e){}
 try{const L=S.mw&&S.mw.ml;if(L&&L.got===1&&!L.dead)items.push(`🥽 แว่นยุทธภพ · เข้าไปแล้ว ${L.n|0} ครั้ง`)}catch(e){}
 try{if(choice._cur||(choice._q&&choice._q.length))items.push('📜 มีเหตุการณ์รอให้ตัดสินใจ')}catch(e){}
 const arc=(()=>{try{return S._dh&&S._dh.ttl?String(S._dh.ttl):''}catch(e){return''}})();
 const t=`อายุ ${S.age|0}${arc?` · ${E(arc)}`:''}${items.length?'<br>'+items.slice(0,3).join('<br>'):''}`;
 window.island&&island({big:1,ic:'🔁',h:`ยินดีต้อนรับกลับ ${E(String(S.name||'').split(' ')[0])}`,t,ms:7000,act:{t:'🗺️ เส้นทางชีวิต',f:()=>{try{openRoadmap()}catch(e){}}}})}catch(e){}}
setTimeout(function rs(){if(!shown){resume();if(!shown)setTimeout(rs,2000)}},3500);
setInterval(()=>{try{if(live())LSs('murim_qLast',Date.now())}catch(e){}},60000);
H.on('life','qol',()=>{shown=true;try{S.qBm=[]}catch(e){}});

// ---------- เมนู ----------
H.on('menu','qol',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.qolM'))return;const n=(S&&S.qBm&&S.qBm.length)|0;
 g.insertAdjacentHTML('beforeend',`<button class="opt qolM" onclick="closeM();_qol.bmOpen()">⭐ ฉากที่เก็บไว้<small>${n} ฉาก · กดค้างบรรทัดในบันทึกเพื่อเก็บ</small></button><button class="opt qolM" onclick="closeM();_qol.pinPick()">📌 ค่าบนแถบบน<small>${pins().map(k=>PIN_OPT[k][1]).join(' · ')||'ไม่แสดง'}</small></button><button class="opt qolM" onclick="_qol.liteTg()">⚡ โหมดลื่น: ${(()=>{try{const v=LS.get('murim_lite','auto');return v==='on'?'เปิด':v==='off'?'ปิด':'อัตโนมัติ'+(window.liteOn&&liteOn()?' (เปิดอยู่)':'')}catch(e){return'?'}})()}<small>ปุ่มเดียวปิดเอฟเฟกต์เสริม ฉากเต็มจอสั้นลง · สำหรับเครื่องที่หน่วง</small></button><button class="opt qolM" onclick="_qol.pkTog()">🏷️ จำตัวเลือกชาติก่อน: ${pkOn()?'เปิด':'ปิด'}<small>${Object.keys(PK).length} เหตุการณ์ที่จำไว้</small></button>`)}catch(e){}});

// ---------- 5) 📤 ปุ่มแชร์หน้าจบชีวิตรวมเป็นปุ่มเดียว
// หน้าจบมีปุ่มแชร์/การ์ดรูปจากหลายระบบ (~7 ปุ่มกระจาย) → ซ่อนไว้ แล้วมีปุ่ม "📤 แชร์ชีวิตนี้" ปุ่มเดียว แตะแล้วเลือกแบบ
// ไม่สร้างการ์ดใหม่ · แตะในรายการ = กด .click() ของปุ่มเดิม → ทุกระบบทำงานเหมือนเดิม
const SHR=/^🖼️|แชร์|การ์ดปก|โพสต์เฟส/,SHX=/ชวนเพื่อน|สมุดการ์ด|กลุ่มผู้เล่น/;
const shTxt=b=>(b.textContent||'').replace(/\s+/g,' ').trim();
function endShare(){const e=$i('end');if(!e||!e.offsetParent)return;
 const bs=[...e.querySelectorAll('button')].filter(b=>!b.closest('#qShG,#qShP')&&SHR.test(shTxt(b))&&!SHX.test(shTxt(b)));
 if(!bs.length)return;const all=[...e.querySelectorAll('button.qShH')].concat(bs.filter(b=>!b.classList.contains('qShH')));
 if(all.length<3)return;
 let g=$i('qShG');if(!g||!e.contains(g)){if(g)g.remove();const f=bs.find(b=>!b.classList.contains('qShH'))||bs[0];g=D.createElement('button');g.id='qShG';g.type='button';g.className=f.className.replace(/\bqShH\b/,'').trim();g.onclick=ev=>{ev.stopPropagation();shOpen()};f.parentNode.insertBefore(g,f)}
 bs.forEach(b=>{if(!b.classList.contains('qShH'))b.classList.add('qShH')});
 const t=`📤 แชร์ชีวิตนี้ · ${all.length} แบบ`;if(g.textContent!==t)g.textContent=t}
function shOpen(){const e=$i('end');if(!e)return;const L=[...e.querySelectorAll('button.qShH')];let P=$i('qShP');if(P)P.remove();
 P=D.createElement('div');P.id='qShP';P.innerHTML=`<div class="qShS" role="dialog" aria-label="เลือกแบบที่จะแชร์"><b>📤 แชร์ชีวิตนี้</b><small>เลือกแบบ — การ์ดรูปบันทึก/แชร์ได้เลย</small>${L.map((b,i)=>`<button type="button" data-i="${i}">${E(shTxt(b))}</button>`).join('')}<button type="button" class="qShC">ปิด</button></div>`;
 P.onclick=ev=>{const x=ev.target.closest('button');if(ev.target===P||(x&&x.classList.contains('qShC'))){P.remove();return}if(x&&x.dataset.i!=null){P.remove();try{L[+x.dataset.i].click()}catch(er){console.error('qol share',er)}}};
 D.body.appendChild(P)}
let shIv=0;
H.on('death','qolShare',()=>{clearInterval(shIv);let n=0;shIv=setInterval(()=>{try{endShare()}catch(er){}if(++n>120)clearInterval(shIv)},700)});
H.on('life','qolShare',()=>{clearInterval(shIv);const P=$i('qShP');if(P)P.remove()});

// ---------- 6) 👴 ปู่สอน (onb.js #coach) โผล่อยู่ = เวลาเกมรอ
// เดิมปีเดินต่อหลังกล่องสอน → ผู้เล่นใหม่พลาดเหตุการณ์ช่วงเด็ก และหน้าต่างตัวเลือกเด้งซ้อนใต้กล่องสอน
// ใช้ตัวรอเดิมของโหมดกำลังอ่าน (window._rdU) · รอสูงสุด 90 วิ ต่อการโผล่ 1 ครั้ง กันกล่องค้างแล้วเกมไม่เดิน
let coT=0;setInterval(()=>{try{const c=$i('coach');if(!c||!c.getClientRects().length||!(S&&S.alive)){coT=0;return}const n=Date.now();if(!coT)coT=n;if(n-coT<90000)window._rdU=Math.max(window._rdU||0,n+400)}catch(e){}},250);

const st=D.createElement('style');st.id='qolCss';st.textContent=`
#end .qShH{display:none!important}
#qShP{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}
#qShP .qShS{width:min(460px,100%);max-height:80vh;overflow:auto;background:#1b1a2b;border-radius:16px 16px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;color:#fff}
#qShP .qShS small{opacity:.7;margin-top:-4px}
#qShP .qShS button{text-align:left;padding:12px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:inherit;font:inherit}
#qShP .qShS .qShC{text-align:center;background:none}
#qPinRow{display:flex;gap:10px;align-items:center;font-size:12px;line-height:1.25;margin-top:2px;cursor:pointer;-webkit-user-select:none;user-select:none}
#qPinRow .qPin{display:inline-flex;align-items:center;gap:3px;white-space:nowrap;font-variant-numeric:tabular-nums}
#qPinRow .qPinI{font-size:11px}
#feed .bub.qBmOn{box-shadow:inset 3px 0 0 var(--fxc,#f0c860)}
#feed .bub.qBmOn::after{content:'⭐';float:right;font-size:12px;margin-left:6px}
#modal .qBmL{display:flex;flex-direction:column;gap:6px}
#modal .qBmL>div{padding:8px 10px;border-radius:10px;background:#ffffff0b;font-size:14px;line-height:1.5}
#modal .qBmL small{display:block;opacity:.6;font-size:11px}
`;D.head.appendChild(st);
window._qol={liteTg(){try{const v=LS.get('murim_lite','auto');const n=v==='on'?'off':v==='off'?'auto':'on';if(window.setLite)setLite(n);closeM();setTimeout(()=>{try{openMenu()}catch(e){}},120)}catch(e){}},pinPick,pinT,bmOpen,resume,pkTog:()=>{LSs('murim_qpkOn',pkOn()?0:1);try{toast(pkOn()?'🏷️ จำตัวเลือกชาติก่อน: เปิด':'🏷️ จำตัวเลือกชาติก่อน: ปิด')}catch(e){}try{closeM();openMenu()}catch(e){}},PK:()=>PK};
})()}catch(e){console.error('qol.js',e)}
try{setTimeout(()=>{try{wLoad('bugtag')}catch(e){}},900)}catch(e){}
try{setTimeout(()=>{try{wLoad('kq')}catch(e){}},700)}catch(e){}
try{setTimeout(()=>{try{wLoad('pvp')}catch(e){}},1100)}catch(e){}
try{setTimeout(()=>{try{wLoad('peakend')}catch(e){}},1300)}catch(e){}
try{setTimeout(()=>{try{wLoad('pace2').then(()=>wLoad('beat'))}catch(e){}},150)}catch(e){}
try{setTimeout(()=>{try{wLoad('qol2').then(()=>wLoad('qol3')).then(()=>wLoad('qol4'))}catch(e){}},300)}catch(e){}
try{wReady('qol')}catch(e){}
