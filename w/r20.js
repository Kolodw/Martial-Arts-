// ============================================================
// /w/r20.js 🩸 โหมด 20+ (BLOCK 368 · รอ window._myth · จุดเกาะ H ล้วน · เหตุการณ์ข้อมูลใน w/evp-r20.js)
//  เปิดเป็นค่าเริ่มต้น · คำเตือนตอนเข้าเว็บครั้งแรก (#r20W · LS murim_r20w) · ปิดได้จากคำเตือนหรือเมนู ☰ (LS murim_r20 = '0')
//  ธง: r20 (เปิดอยู่) · r20_<โลก> (r20_mw r20_murim ฯลฯ จาก _myth.W()) · r20_d1/d2 (ความเสื่อม ≥30/≥60) · r20_ad (เสพติด ≥50)
//  สถานะ S._r20 {dg ความเสื่อม 0–100, ad การเสพติด 0–100, kill, jail, rep}
//  ผลจากเหตุการณ์: fx:'r20' + r20:{dg:+n, ad:+n, kill:1, jail:1, rep:1}
//  ขอบเขตเนื้อหา: รุนแรง/อบายมุข/ศีลธรรมเทา เล่าดิบได้ · ไม่บรรยายฉากเพศ · ไม่มีเรื่องเพศที่เกี่ยวกับเด็ก · ไม่สอนวิธีทำยา/อาวุธ
// ============================================================
(function(){let tries=0;const boot=()=>{const M=window._myth;if(!M||typeof H==='undefined'){if(++tries<80)setTimeout(boot,500);return}if(window._r20)return;
const {E,lg,eff,alive,busy}=M;const LK='murim_r20';
const on=()=>{try{return localStorage.getItem(LK)!=='0'}catch(e){return true}};
const F=()=>{S.edf=S.edf||{};return S.edf};
const R2=()=>{if(!S._r20)S._r20={dg:0,ad:0,kill:0,jail:0,rep:0};return S._r20};
const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
function flags(){if(!S)return;const f=F();let w='';try{w=M.W()}catch(e){}
 if(!on()){Object.keys(f).forEach(k=>{if(k==='r20'||k.startsWith('r20_'))f[k]=0});return}
 const r=R2();f.r20=1;if(w)f['r20_'+w]=1;f.r20_d1=r.dg>=30?1:0;f.r20_d2=r.dg>=60?1:0;f.r20_ad=r.ad>=50?1:0;if(r.jail)f.r20_jail=1;if(r.kill)f.r20_kill=1}
(window._evfx=window._evfx||{}).r20=(ctx,o)=>{try{const d=o&&o.r20;if(!d||!S)return;const r=R2();
 if(d.dg){const b=r.dg;r.dg=cl(r.dg+d.dg);if(b<60&&r.dg>=60)lg('🖤 <b>ความเสื่อม 60</b> — คุณเลิกนับแล้วว่าทำอะไรไปบ้าง และนั่นคือสิ่งที่น่ากลัวที่สุด','myth');else if(b<30&&r.dg>=30)lg('🖤 <b>ความเสื่อม 30</b> — กระจกเงาบ้านคุณสะท้อนคนที่คุณเคยเกลียด','sum')}
 if(d.ad){const b=r.ad;r.ad=cl(r.ad+d.ad);if(b<50&&r.ad>=50)lg('💊 <b>เสพติด 50</b> — ตื่นมาสิ่งแรกที่คิดไม่ใช่ข้าว ไม่ใช่คน แต่เป็นมัน','sum')}
 if(d.kill)r.kill++;if(d.jail)r.jail++;if(d.rep){r.rep=1;r.dg=cl(r.dg-30)}flags()}catch(e){console.error('r20 fx',e)}};
function yearFx(){const r=R2();if(r.ad>=40){const t=eff({hp:-Math.round(r.ad/8),mp:-.04});lg(`💊 ร่างกายจ่ายค่าของที่คุณเสพทุกวัน มือสั่น เหงื่อออกตอนกลางคืน${t}`,'');}
 if(r.ad>0&&r.ad<40)r.ad=cl(r.ad-3);if(r.dg>0&&!r.kill)r.dg=cl(r.dg-1)}
function warn(){try{if(localStorage.getItem('murim_r20w')||document.getElementById('r20W'))return}catch(e){return}
 const d=document.createElement('div');d.id='r20W';d.innerHTML=`<div class="r20Bx"><b>🩸 คำเตือนเนื้อหา</b><p>เกมนี้เป็น<b>เรื่องแต่ง</b>สำหรับผู้อ่านอายุ <b>20 ปีขึ้นไป</b> มีความรุนแรง การฆ่า การทรมาน ยาเสพติด การพนัน และอาชญากรรม เล่าแบบไม่กรอง</p><p class="r20S">ทุกอย่างในเกมไม่ได้สนับสนุนให้ทำจริง · ปิดเนื้อหาหนักได้ทีหลังที่เมนู ☰</p><button class="r20Y">เข้าใจแล้ว เข้าเล่น</button><button class="r20N">ขอเวอร์ชันเบา (ปิดเนื้อหาหนัก)</button></div>`;
 const st=document.createElement('style');st.textContent='#r20W{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:18px}#r20W .r20Bx{max-width:420px;background:#17131a;border:1px solid #6b1d2a;border-radius:14px;padding:18px;color:#eee;font-size:15px;line-height:1.6}#r20W .r20Bx b:first-child{font-size:18px;color:#ff6b7a}#r20W .r20S{font-size:13px;opacity:.75}#r20W button{display:block;width:100%;margin-top:10px;padding:12px;border-radius:10px;border:0;font-size:15px;font-weight:700;cursor:pointer}#r20W .r20Y{background:#b3263a;color:#fff}#r20W .r20N{background:transparent;color:#bbb;border:1px solid #444}';
 const done=v=>{try{localStorage.setItem('murim_r20w','1');localStorage.setItem(LK,v)}catch(e){}d.remove();st.remove();try{if(S)flags()}catch(e){}};
 d.querySelector('.r20Y').onclick=()=>done('1');d.querySelector('.r20N').onclick=()=>done('0');document.head.appendChild(st);document.body.appendChild(d)}
function gate(){try{closeM()}catch(e){}if(on()){choice('🩸 โหมด 20+',`เปิดอยู่ · ความเสื่อม ${S&&S._r20?S._r20.dg:0} · เสพติด ${S&&S._r20?S._r20.ad:0}`,[
  {_my:1,t:'🔒 ปิดเนื้อหาหนัก',s:'เหตุการณ์ 20+ จะหยุดเกิด',f(){try{localStorage.setItem(LK,'0')}catch(e){}flags();lg('🔒 ปิดโหมด 20+ แล้ว','sum')}},{_my:1,t:'↩️ เปิดไว้เหมือนเดิม',f(){}}]);return}
 choice('🩸 เปิดเนื้อหา 20+',`ตอนนี้ปิดอยู่ · เนื้อหาสำหรับผู้ใหญ่อายุ <b>20 ปีขึ้นไป</b><br>ความรุนแรง ยาเสพติด การพนัน อาชญากรรม การทรมาน และทางเลือกที่ชั่วจริงๆ เล่าแบบไม่กรอง<br>เพิ่มค่า 🖤 ความเสื่อม และ 💊 การเสพติด ที่มีผลกับชีวิตจริงในเกม`,[
  {_my:1,t:'✅ ฉันอายุ 20 ปีขึ้นไป เปิดเลย',f(){try{localStorage.setItem(LK,'1')}catch(e){}R2();flags();lg('🩸 <b>เปิดโหมด 20+</b> — เมืองนี้ไม่ใจดีกับใครอีกต่อไป','myth')}},
  {_my:1,t:'❌ ไม่ใช่ / ไม่เอา',f(){}}])}
H.on('menu','r20',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.r20B'))return;const r=S&&S._r20;
 g.insertAdjacentHTML('beforeend',`<button class="opt r20B" onclick="_r20.gate()">🩸 โหมด 20+<small>${on()?`เปิด · 🖤 ${r?r.dg:0} · 💊 ${r?r.ad:0}`:'ปิดอยู่'}</small></button>`)}catch(e){}});
H.on('life','r20',()=>{try{if(S){S._r20=null;flags()}}catch(e){}});
H.on('year','r20',()=>{try{if(!S||!alive())return;flags();if(on())yearFx()}catch(e){}});
H.on('death','r20',()=>{try{if(!on()||!S||!S._r20)return;const r=S._r20,f=F();let e=null;
 if(r.rep)e=['🕯️','คนบาปที่กลับใจทัน','ไม่มีใครลบสิ่งที่คุณทำได้ แต่ปีสุดท้ายของชีวิต คุณไม่ได้ทำมันอีก'];
 else if(f.r20_boss&&r.dg>=50)e=['👑','เจ้าพ่อใต้ดิน','งานศพคุณมีพวงหรีดจากนักการเมือง ตำรวจ และคนที่เกลียดคุณที่สุด'];
 else if(r.dg>=80)e=['🩸','ปีศาจในคราบคน',`คุณฆ่าไป ${r.kill} ครั้งที่มีคนรู้ ที่ไม่มีใครรู้มีมากกว่านั้น`];
 else if(r.jail&&r.dg>=30)e=['⛓️','ชีวิตหลังลูกกรง','ส่วนใหญ่ของชีวิตคุณจบอยู่หลังกำแพงที่ไม่มีใครมาเยี่ยม'];
 else if(r.ad>=70)e=['💊','คนที่ถูกกลืน','ของที่คุณคิดว่าควบคุมได้ ควบคุมคุณมาตลอด'];
 if(e){lg(`${e[0]} <b>ตอนจบ 20+: ${E(e[1])}</b> — ${E(e[2])}`,'myth');try{M.isl&&M.isl({ic:e[0],h:'ตอนจบ 20+',t:e[1]})}catch(x){}}}catch(e){}});
window._r20={gate,on,flags,warn};try{warn()}catch(e){}
try{wReady('r20')}catch(e){}};boot()})();
