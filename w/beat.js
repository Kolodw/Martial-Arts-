// ============================================================
// /w/beat.js 🌬️ จังหวะเรื่องเล่า — ผู้เล่น: "×1 เหตุการณ์/ตัวเลือกขึ้นรัว สถานะไม่ตรงเรื่อง จนเลิกเล่น" (ทุกโลกทุกโหมด)
//  วัดก่อนแก้ (×1): ปิดหน้าต่างแล้วหน้าต่างใหม่เด้งใน 0.1 วิ · 3 หน้าต่างใน 7 วิ · หน้าต่างขึ้นก่อนเรื่องของปีจะเล่า
//  · หัวจอเปลี่ยนอายุก่อนบันทึกขึ้นหัวปี 0.5–1.8 วิ
//  ระดับใช้ร่วมกับ w/pace2.js (LS murim_read easy/normal/full) · ชีวิตแรก (lives 0) = เข้มสุด
//  A) เว้นจังหวะ: ปิดหน้าต่างแล้วหน้าต่างตัวเลือกถัดไปรอ ≥2.5 วิ (easy/ชีวิตแรก 4 วิ) — ห่อ choiceShow (ไม่อยู่ในรายการห้าม)
//  B) เล่าก่อนเลือก: ระหว่างรอ บันทึกที่ค้างขึ้นบรรทัดละ ~0.8 วิ (window._bRv ในนาฬิกาหลัก) แล้วหน้าต่างจึงขึ้น (รอสูงสุด 7 วิ)
//  C) โควตาเวลาจริง: เรื่องจร (ไม่ใช่เส้นเรื่อง/เรื่องสำคัญ/ตอนต่อ) ขึ้นได้เมื่อไม่มีหน้าต่างตัวเลือกขึ้นมา 12 วิ (easy/ชีวิตแรก 20 วิ)
//     ที่เกิน → ชะตาเลือกให้ (fateChoice ทางเดียวกับออโต้ · เลี่ยงข้อเสี่ยงตาม help.js) + บรรทัด "🎲 ชะตาเลือกให้"
//  D) เรื่องหลายด่าน: ตอนต่อที่เกิดจากการเลือก ขึ้นทันทีในหน้าต่างเดิม (ไม่เล่นแอนิเมชันเปิดใหม่) + ป้าย "🔗 ต่อเนื่อง · ตอน n"
//  E) สถานะตามเรื่อง: ขึ้นปีใหม่ → หัวปีในบันทึกขึ้นพร้อมอายุบนหัวจอทันที
//  G) ตอนต่อ: ขึ้นในหน้าต่างเดิมทันที (flushReveal แทนการรอบันทึกเล่าจบ = ไม่กระพริบ) + ผลของตอนก่อน 2 บรรทัดหัวหน้าต่าง (.btPrev)
//  F) ×1 ช้าจริง: ปีเงียบเร่งได้ไม่เกิน ×1.6 (window._btQ) · ความยาวปีขั้นต่ำ 7 วิ อยู่ใน pace2.js
//  ×2 ระยะทั้งหมดหารครึ่ง · ×4 ขึ้นไป/⚡ = เว้น 1.2 วิอย่างเดียว · ออโต้ = ไม่ยุ่ง · full = เว้นจังหวะ 1.2 วิอย่างเดียว (ไม่มีโควตา) · ดูสิ่งที่ชะตาเลือกให้ `_beat.log`
// ============================================================
try{(()=>{if(window._beat)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const lives=()=>+((LSg('murim_stats',{})||{}).lives||0);
const lvl=()=>{try{return window._pace2?_pace2.lvl():'normal'}catch(e){return'normal'}};
const isAuto=()=>{try{return !!auto}catch(e){return false}};
const spd=()=>{try{return speed}catch(e){return 1}};
// ระยะตามระดับ (ms ที่ ×1)
function cfg(){const L=lvl(),first=lives()<1;const sp=spd();if(isAuto())return null;
 // ⏩ ข้ามไปเรื่องสำคัญ (w/newu.js): เรื่องจรให้ชะตาเลือกทั้งหมด · เจอเรื่องสำคัญ/ตอนต่อ → หยุดเร่งเอง
 if(window._btFF)return{gap:600,quota:1e13,wait:800,rv:6};
 // ×4 ขึ้นไป/⚡: ไม่มีโควตา (ผู้เล่นอยากไว) แต่เว้น 1.2 วิหลังปิดหน้าต่าง (เดิมไม่ยุ่งเลย → ×4 ยุคปัจจุบันเด้งต่อกันภายใน 0.6–0.9 วิ 5 ครั้งใน 90 วิ) + ตอนต่อขึ้นในหน้าต่างเดิม
 if(sp===0||sp>=4)return{gap:1200,quota:0,wait:1500,rv:6};const k=sp>=2?.5:1;
 if(L==='full')return{gap:1200*k,quota:0,wait:3000*k,rv:4};
 const easy=L==='easy'||first;return{gap:(easy?4000:2500)*k,quota:(easy?20000:12000)*k,wait:7000*k,rv:sp>=2?4:8}}
const IMP=/พิธี|ปลุก|ดวงจิต|วงแหวน|พรสวรรค์|ตื่นรู้|เลือกสาย|วิวัฒนาการ|ทางเดิน|เลือกทาง|ภารกิจ|สอบเข้า|เรียนต่อ|มหาวิทยาลัย|อาชีพ|คลาส|เลเวลอัป|ยีน|ธรณี|สังกัด|ทะลุมิติ|แต่งงาน|ขอแต่ง|ทะลวง|ทัณฑ์|ฉากจบ|สืบทอด|ภารกิจชาตินี้|ประตู|รอยแยก|เลือกโลก|ทางแยก|ทายาท|หลงยุค|ข้ามโลก|เกิดใหม่|มีลูก|ลูกเกิด|ตั้งชื่อ|ยังไม่จบ|ต่อจาก|ทวง|ด่านที่|บทที่|ตอนที่|ตอน\s?\d|ภาค|ความตาย|ใกล้ตาย|สงคราม|🧵|ครึ่งชีวิต|บทสุดท้าย|เลือกเส้นทาง/;
const stackHas=re=>{try{const o=Error.stackTraceLimit;Error.stackTraceLimit=80;const s=new Error().stack||'';Error.stackTraceLimit=o;return re.test(s)}catch(e){return false}};
let lastClose=0,lastRand=0,contN=0,fating=0;const LOG=[],CL=[];
// เวลาปิดหน้าต่างล่าสุด (ทุกหน้าต่าง)
try{const mk=$i('mask');if(mk){let was=mk.classList.contains('on');new MutationObserver(()=>{const on=mk.classList.contains('on');if(was&&!on)lastClose=Date.now();was=on}).observe(mk,{attributes:true,attributeFilter:['class']})}}catch(e){}
const visQ=()=>{try{return(revealQ||[]).filter(e=>e&&e.isConnected&&!e.classList.contains('pcMin')).length}catch(e){return 0}};
const userAct=()=>{try{const ev=window.event;return !!(ev&&ev.isTrusted&&/click|pointer|touch|key/.test(ev.type))}catch(e){return false}};
function classify(c){if(c.__bk)return c.__bk;let k='rand';
 const t=strip(c.title);
 const cont=!fating&&stackHas(/choiceRun|fateChoice/);
 if(cont||/ด่านที่\s*[2-9]|ตอนที่\s*[2-9]/.test(t))k='cont';
 else{try{if(window._pace&&_pace.isKeep&&_pace.isKeep({title:c.title,opts:c.opts}))k='keep'}catch(e){}
  if(k==='rand'&&(IMP.test(t)||window._evdChain||c.fac||(c.opts||[]).some(o=>o&&(o.noFate||o._l7||o._l6))))k='keep';
  try{const X=window._pxe&&_pxe.C;if(k==='rand'&&X&&X.evRare&&Date.now()-X.evT<1500)k='keep'}catch(e){}
  if(k==='rand'&&stackHas(/\/w\/(story|dir|hrt|wdstory|ghr|mgx|mg2|fanb|skyb|fogb|mhw|fate)\.js/))k='keep'}
 if(fating&&k==='rand')k='fate';
 try{CL.push([S.age|0,k,t.slice(0,30)]);if(CL.length>80)CL.shift()}catch(e){}
 try{Object.defineProperty(c,'__bk',{value:k,enumerable:false,writable:true})}catch(e){c.__bk=k}return k}
// ชะตาเลือกให้ (เหมือนออโต้เลือก 1 ครั้ง)
function fateIt(c){setTimeout(()=>{try{if(choice._cur!==c)return;const was=auto;fating=1;window._btFate=c;try{auto=true;fateChoice(true)}finally{auto=was;fating=0;window._btFate=null}
 // ชะตาเลือกไม่ได้ (เรื่องที่ห้ามให้ชะตาเลือก ฯลฯ) → ให้ผู้เล่นเลือกเองตามปกติ
 if(choice._cur===c){c.__bk='keep';choice._min=false;choiceShow()}
 try{render()}catch(e){}}catch(e){console.error('beat fate',e)}},60)}
// ตอบตัวเลือกแล้ว = นับเป็นการปิดหน้าต่าง (บางทีหน้าต่างใหม่เปิดก่อนแอนิเมชันปิดจะจบ ตัวเฝ้า #mask เลยไม่เห็น)
H.on('picked','beat-close',()=>{lastClose=Date.now()});
// มินิเกมจบ = นับเป็นการปิดหน้าต่าง (ผู้เล่นแจ้ง: เหตุการณ์เด้งทันทีที่มินิเกมจบ ชนกัน ยิ่งพลังสูงเรื่องยิ่งเยอะยิ่งรวน) → เรื่องที่รอไว้ต้องเว้นจังหวะก่อน
try{const md=$i('modal');if(md){let k0=md.dataset.k;new MutationObserver(()=>{const k=md.dataset.k;if(k0==='mg2'&&k!=='mg2')lastClose=Date.now();k0=k}).observe(md,{attributes:true,attributeFilter:['data-k']})}}catch(e){}
H.on('picked','beat-fatelog',({title,opt})=>{try{if(!window._btFate)return;const t=strip(title).slice(0,40),o=strip(opt&&opt.t).slice(0,50);LOG.push([S.age|0,t,o]);if(LOG.length>60)LOG.shift();
 addFeed('ev',`🎲 <b>ชะตาเลือกให้</b> · ${t} → ${o}`,'sum pcFate')}catch(e){}});
// ห่อ choiceShow (ชั้นนอกสุด · ไม่อยู่ในรายการห้าม)
let tm=0,t0=0,mark=null,lastK='';
// G) หลายด่านเป็นหน้าเดียว: ตอนต่อขึ้นในหน้าต่างเดิมทันที (ไม่รอบันทึกเล่าจบ = ไม่กระพริบปิด-เปิด) + ผลของตอนก่อนอยู่หัวหน้าต่าง
const setMark=()=>{try{const f=$i('feed');mark=f?f.lastElementChild:null}catch(e){mark=null}};
function prevLines(){const f=$i('feed');if(!f||!mark||!mark.isConnected)return'';const L=[];let e=mark.nextElementSibling;while(e){if(e.classList&&e.classList.contains('bub'))L.push(strip(e.textContent).slice(0,140));e=e.nextElementSibling}
 return L.slice(-2).map(t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))).join('<br>')}
if(typeof choiceShow==='function'){const _cs=choiceShow;
 const go=()=>{clearTimeout(tm);tm=0;t0=0;window._bRv=0;try{_cs()}finally{setMark();try{const m=$i('modal');if(m)delete m.dataset.bt}catch(e){}}};
 choiceShow=function(){try{const c=choice._cur;const C=cfg();if(!c||!C||!live()){lastK='';return _cs.apply(this,arguments)}
  const k=classify(c);lastK=k;
  if(window._btFF){if(k==='keep'){try{window._btFFstop&&_btFFstop('เจอเรื่องสำคัญ')}catch(e){}}else if(k==='cont'&&!userAct()){fateIt(c);return}}
  // D) ตอนต่อ: ขึ้นทันที แบบไม่กระพริบ
  if(k==='cont'){contN++;const r=_cs.apply(this,arguments);try{const m=$i('modal');if(m&&m.dataset.k==='choice'){try{if(pendModal&&typeof flushReveal==='function')flushReveal()}catch(e){}m.classList.add('btCont');const h=m.querySelector('h3');if(h&&!m.querySelector('.btChip'))h.insertAdjacentHTML('beforebegin',`<div class="btChip">🔗 ต่อเนื่อง · ตอน ${contN+1}</div>`);try{const pv=prevLines();if(pv&&h&&!m.querySelector('.btPrev'))h.insertAdjacentHTML('beforebegin',`<div class="btPrev">${pv}</div>`)}catch(e){}setTimeout(()=>{try{m.classList.remove('btCont')}catch(e){}},400)}}catch(e){}setMark();return r}
  contN=0;
  // C) โควตาเรื่องจร
  if((k==='rand'||k==='fate')&&!userAct()&&C.quota){if(k==='fate'||Date.now()-lastRand<C.quota){fateIt(c);return}}
  if(userAct()){const r=go();try{const m=$i('modal');if(m&&m.dataset.k==='choice')m.dataset.bt='u'}catch(e){}return r}
  // A+B) รอช่วงหายใจ + ให้บันทึกที่ค้างเล่าจบก่อน
  const now=Date.now();if(!t0)t0=now;const need=Math.max(0,lastClose+C.gap-now),busy=visQ()>0;
  if((need>0||busy)&&now-t0<C.wait){window._bRv=C.rv;clearTimeout(tm);tm=setTimeout(()=>{try{if(choice._cur===c)choiceShow();else{t0=0;window._bRv=0}}catch(e){}},Math.max(200,Math.min(need||400,800)));return}
  lastRand=Date.now();return go()}catch(e){console.error('beat',e);return _cs.apply(this,arguments)}}}
// E) อายุบนหัวจอกับหัวปีในบันทึกขึ้นพร้อมกัน
H.on('year','beat-sync',()=>{try{const q=revealQ;if(q&&q.length&&q[0]&&q[0].classList&&q[0].classList.contains('yr'))ckShow()}catch(e){}});
// F) ปีเงียบเร่งได้ไม่เกิน ×1.6 ที่ ×1 (ไม่ใช่ full)
setInterval(()=>{try{const v=lvl()!=='full'&&spd()===1&&!isAuto()?1.6:0;if(window._btQ!==v)window._btQ=v}catch(e){}},1000);
H.on('life','beat-reset',()=>{lastRand=0;lastClose=0;contN=0;window._bRv=0});

window._beat={get lastK(){return lastK},IMP,cfg,log:LOG,cl:CL,classify,st:()=>({t0,tm:!!tm,lastClose,lastRand,vis:visQ(),rq:(typeof revealQ!=='undefined'?revealQ.length:-1)})};
const css=D.createElement('style');css.textContent=`
#mask.on #modal.btCont{animation:none!important}
#modal .btChip{display:inline-block;margin:0 0 4px;padding:2px 9px;border-radius:999px;font-size:11.5px;background:#e0a0301f;border:1px solid #e0a03055;color:#f2c14e}
#feed .bub.pcFate{opacity:.85}
#modal .btPrev{margin:0 0 6px;padding:6px 10px;border-radius:10px;background:#ffffff0d;border-left:3px solid #e0a03088;font-size:13px;line-height:1.45;opacity:.9}`;
D.head.appendChild(css);
})()}catch(e){console.error('beat',e)}
try{wReady('beat')}catch(e){}
