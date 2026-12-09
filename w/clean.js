// ============================================================
// /w/clean.js ✨ หน้าจอระหว่างเล่นแบบคลีน (บอสสั่งลงเกม 9 ธ.ค. · ร่างในแคนวาส "หน้าจอระหว่างเล่น · คลีน") · BLOCK 402
//  1) แถบหัว (#game > .box.top) ไม่ทับฉากแล้วบนมือถือ — อยู่เหนือฉาก ฉากเห็นเต็มกรอบ (ไม่แตะจอคอม body.desk)
//  2) บันทึกชีวิตแบบเดียว: เลิกจุดสีหน้าบรรทัด · เรื่องสำคัญ (.epic/.myth) = เส้นทองซ้ายเส้นเดียว ไม่มีกล่อง
//     · สรุปปี (.sum) = บรรทัดเทาไม่มีพื้น · หัวปีคงเดิม (เป็นหัวติดบนเวลาเลื่อน)
//  3) เรื่องรอตัดสินบนเกาะ (ISL.cur.key==='ch'): เหลือบรรทัดเดียว + "เปิด ›" แตะทั้งเกาะ = เปิดหน้าต่าง (body.cln2ch)
//  4) จุดปุ่มที่ยังไม่เคยกด (โหมดสอน body.tuOn) ซ่อนเมื่อเล่นมาแล้ว ≥1 ชีวิต (body.cln2nd)
//  5) หน้าต่างเหตุการณ์: รูปประจำเหตุการณ์ (.pxsChI) เตี้ยลงเป็นแถบ 72px · ป้ายชะตา (.nvCtx) ย้ายลงท้ายหน้าต่าง
//  6) สอนแตะฉากสลับขนาดครั้งเดียว (LS murim_clnScnTip) · ขนาดฉากมือถือ = w/fit.js
//  ปิด: LS murim_clnOff=1 · ไม่ห่อฟังก์ชันกลาง · ไม่วนทุกเฟรม (ฟังการเปลี่ยนของ #mask/#modal + เช็คเกาะทุก 600ms)
// ============================================================
(function(){try{
if(window._cln2)return;
const D=document,B=D.body;let off=false;try{off=!!JSON.parse(localStorage.getItem('murim_clnOff')||'0')}catch(e){}
if(off){window._cln2={off:1};try{wReady('clean')}catch(e){}return}
B.classList.add('cln2');
try{const st=JSON.parse(localStorage.getItem('murim_stats')||'{}')||{};if((+st.lives||0)>=1)B.classList.add('cln2nd')}catch(e){}
// ตัวจับหนัก: ธีมเดิมใช้ html:root body.ink.ink.ink… จึงต้องชนะด้วยจำนวนคลาส
const P='html:root body.cln2.cln2.cln2.cln2.cln2.cln2.cln2.cln2.cln2.cln2';
const css=D.createElement('style');css.id='cln2Css';css.textContent=`
@media (max-width:640px){
 ${P}:not(.desk) #game>.box.top{order:-5!important;position:relative!important;top:auto!important;left:auto!important;right:auto!important;margin:6px 8px 8px!important}
}
${P} #feed .bub::before{display:none!important}
${P} #feed .bub{padding:3px 4px!important;line-height:1.6}
${P} #feed .bub.epic,${P} #feed .bub.myth{background:transparent!important;border:0!important;border-left:2px solid #e0ad52!important;border-radius:0!important;box-shadow:none!important;padding:4px 4px 4px 10px!important;margin:4px 0!important}
${P} #feed .bub.sum{background:none!important;background-color:transparent!important;color:var(--mut,#a8a0bc)!important;font-size:12px!important;border:0!important}
${P} #feed .quiet{border-left-color:transparent!important;opacity:.8}
${P}.cln2ch #isl .islBtns,${P}.cln2ch #isl .islFace{display:none!important}
${P}.cln2ch #isl{cursor:pointer;height:auto!important;min-height:0!important}
${P}.cln2ch #isl .islBig{padding-top:8px!important;padding-bottom:8px!important;min-height:0!important}
${P}.cln2ch #isl .islBig::after{content:'เปิด ›';margin-left:auto;padding-left:10px;color:#f3c878;font-size:13px;white-space:nowrap;align-self:center}
${P}.cln2nd.tuOn .crow :is(#pauseBtn,#bagBtn,#questBtn,#autoBtn,#skipBtn,#logBtn,#menuBtn,#spdBtn)::after{display:none!important}
${P} #modal[data-k="choice"] .pxsChI{height:72px;border-radius:12px}
${P} #modal[data-k="choice"] .pxsChI img{height:100%!important;object-fit:cover}
${P} #modal[data-k="choice"] .nvCtx.cln2Low{margin:10px 0 0!important;opacity:.75;font-size:12px}`;
D.head.appendChild(css);
// ---- 5) ป้ายชะตาลงท้ายหน้าต่างเหตุการณ์ ----
const mask=D.getElementById('mask'),mo=D.getElementById('modal');
function evTidy(){try{if(!mask||!mo||!mask.classList.contains('on')||mo.dataset.k!=='choice')return;const t=mo.querySelector(':scope > .nvCtx:not(.cln2Low)');if(!t)return;const end=mo.querySelector(':scope > .clMore');t.classList.add('cln2Low');if(end)mo.insertBefore(t,end);else mo.appendChild(t)}catch(e){}}
if(mask)new MutationObserver(evTidy).observe(mask,{attributes:true,attributeFilter:['class']});
if(mo)new MutationObserver(()=>{if(mask&&mask.classList.contains('on'))evTidy()}).observe(mo,{childList:true,attributes:true,attributeFilter:['data-k']});
// ---- 3) เกาะเรื่องรอตัดสิน ----
setInterval(()=>{try{const on=typeof ISL!=='undefined'&&!!(ISL.cur&&ISL.cur.key==='ch');if(B.classList.contains('cln2ch')!==on)B.classList.toggle('cln2ch',on)}catch(e){}},600);
D.addEventListener('click',e=>{try{if(!B.classList.contains('cln2ch'))return;const isl=e.target.closest&&e.target.closest('#isl');if(!isl||e.target.closest('.islX'))return;if(typeof choice!=='undefined'&&choice._cur&&choice._min){e.stopPropagation();e.preventDefault();openPend()}}catch(x){}},true);
// ---- 6) ป้ายสอน "แตะฉากสลับขนาด" ครั้งเดียว (ขนาดฉากจริงอยู่ที่ w/fit.js) ----
const TIP='murim_clnScnTip';
H.on('year','cleanTip',S=>{try{if(localStorage.getItem(TIP)||B.classList.contains('desk')||innerWidth>820||!S||S.age<2)return;const b=D.getElementById('sceneBox');if(!b||b.offsetHeight<40)return;localStorage.setItem(TIP,'1');if(typeof toast==='function')toast('🖼️ แตะภาพฉากเพื่อสลับเล็ก/ใหญ่ · เลื่อนอ่านบันทึกขึ้นไป ฉากจะหดให้เอง')}catch(e){}});
H.on('death','clean',()=>{try{B.classList.add('cln2nd')}catch(e){}});
window._cln2={evTidy};
}catch(e){console.error('clean.js',e)}})();
try{wReady('clean')}catch(e){}
