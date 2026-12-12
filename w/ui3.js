// ============================================================
// /w/ui3.js 🎨 UI ตามร่างของบอส (12 ธ.ค.) — ชั้นแสดงผลล้วน ไม่แตะเซฟ/เกมเพลย์/ร้าน/VIP
//  1) หน้าแรก: แบนเนอร์ภาพ 3 ภาพ (ยุทธภพ · ผู้ย้อนกาล · โลกของผู้เล่น) ไม่หมุนเอง ปัด/กดลูกศร/จุดได้ · ปุ่มเกิดเดิมไม่ย้าย
//     ภาพวาดใช้เฉพาะหน้าแรก (บอสเลือก) · ไฟล์ /art/ui3/*.webp
//  2) บันทึกอัปเดตไม่เด้งเองแล้ว → จุดแดงที่ปุ่มเมนู (body.u3Upd · app.js ตั้ง/ล้าง)
//  3) การเคลื่อนไหวตามร่าง (นุ่ม ไม่เด้ง) ในเพดาน CLAUDE.md: เข้า 200ms · ออก 160ms · หน้าต่างกลางจอจางออก+ย่อ 0.98
//     เมนู ☰ (data-k="menu") = แผงเลื่อนออกจากขวา ทั้งมือถือและคอม (class u3Dr บน #mask)
//  เส้นโค้ง: เข้า cubic-bezier(.22,.77,.24,1) · ออก cubic-bezier(.35,.05,.8,.6) · prefers-reduced-motion = ไม่ขยับ
//  CSS ทุกตัวขึ้นต้น #mask/#u3Ban/body.u3Upd · ไม่ห่อฟังก์ชันกลาง (ดู data-k ผ่าน MutationObserver 2 จุด)
// ============================================================
try{(()=>{if(window._ui3)return;
const D=document,$$=id=>D.getElementById(id);
const IN='cubic-bezier(.22,.77,.24,1)',OUT='cubic-bezier(.35,.05,.8,.6)';
const st=D.createElement('style');st.id='ui3Css';st.textContent=`
/* ---- โทนเดียวทั้งเกม (บอสสั่ง 12 ธ.ค. · ค่าจาก CLAUDE.md) · ปิดได้ด้วย body.u3No (localStorage murim_ui3Off=1) ---- */
html body:not(.u3No){--bg:#141526!important;--card:#1E2036!important;--w:#1E2036!important;--ink:#F1EBDD!important;--mut:#A9A6B8!important;--line:#34375A!important;--grid:transparent!important;
 --pink:#E8B54A!important;--pinkd:#B8862E!important;--gold:#E8B54A!important;--goldL:#F1EBDD!important;--onacc:#141526!important;
 --kSf:#1E2036!important;--kSf2:#141526!important;--kBd:#34375A!important;--kBd2:#34375A!important;--fG:#E8B54A!important;--fK:#1E2036!important;
 --ui-bd:#34375A!important;--ui-fill:#1E2036!important;--ui-ink:#F1EBDD!important;--ui-gold:#E8B54A!important;--ui-bg:#141526!important;
 --peerb:#1E2036!important;--fD:'Itim','Sarabun',sans-serif!important;
 --good:color-mix(in srgb,#3FB6A8 16%,#1E2036)!important;--bad:color-mix(in srgb,#D2553F 18%,#1E2036)!important;--epic:color-mix(in srgb,#E8B54A 14%,#1E2036)!important;--myth:color-mix(in srgb,#9B7BFF 18%,#1E2036)!important;--think:color-mix(in srgb,#9B7BFF 12%,#1E2036)!important;
 font-family:'Sarabun','Itim',sans-serif;background:#141526;background-image:none;color:#F1EBDD}
html body:not(.u3No) h1,html body:not(.u3No) h2,html body:not(.u3No) h3,html body:not(.u3No) #modal h3{font-family:'Itim','Sarabun',sans-serif}
html body:not(.u3No) .box{border-width:1px;box-shadow:none;border-radius:14px}
html body:not(.u3No) #modal#modal{background-color:#1E2036;border-color:#34375A;color:#F1EBDD}
html body:not(.u3No) #modal .opt{border-width:1px;border-radius:10px;box-shadow:none;background-color:#141526}
html body:not(.u3No) #modal .opt:hover{border-color:#E8B54A}
/* ---- ออกจากหน้าต่าง: ค้างไว้ 200ms ให้เห็นการเคลื่อนไหว (display แบบ allow-discrete · เบราว์เซอร์เก่าปิดทันทีเหมือนเดิม) ---- */
html body #mask.mask{transition:opacity 160ms ${OUT},display 160ms allow-discrete}
html body #mask.mask:not(.on){opacity:0;pointer-events:none}
html body #mask.mask:not(.on) #modal#modal{transform:translateY(8px) scale(.98);transition:transform 160ms ${OUT}}
html body.mUI #mask.mask.mSh:not(.on) #modal#modal{transform:translateY(105%)!important;transition:transform 160ms ${OUT}!important}
/* ---- แผงล่าง (มือถือ) เข้าแบบร่าง: 200ms นุ่ม ไม่เด้ง ---- */
html body.mUI #mask#mask.mSh.on:not(.u3Dr) #modal#modal{animation:u3ShUp 200ms ${IN} both!important}
@keyframes u3ShUp{from{transform:translateY(100%)}to{transform:none}}
/* ---- หน้าต่างกลางจอ (คอม) เข้า: จาง + ลอยขึ้น 12px + ขยายจาก .96 ---- */
html body:not(.mUI) #mask#mask.on:not(.u3Dr) #modal#modal:not([data-k="choice"]):not([data-k="duel"]):not([data-k^="mg"]){animation:u3MIn 200ms ${IN} both!important}
@keyframes u3MIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}
/* ---- เมนู ☰ = แผงจากขวา ---- */
html body #mask#mask.u3Dr{align-items:stretch!important;justify-content:flex-end!important;padding:0!important}
html body #mask#mask.u3Dr #modal#modal{width:min(380px,92vw)!important;max-width:none!important;height:100%!important;max-height:none!important;min-height:0!important;margin:0!important;border-radius:16px 0 0 16px!important;border-right:0!important;padding-top:max(18px,env(safe-area-inset-top))!important;padding-bottom:max(18px,env(safe-area-inset-bottom))!important;overflow-y:auto!important;overscroll-behavior:contain}
html body #mask#mask.u3Dr.on #modal#modal{animation:u3DrIn 200ms ${IN} both!important}
html body #mask#mask.u3Dr:not(.on) #modal#modal{transform:translateX(104%)!important;transition:transform 160ms ${OUT}!important}
html body #mask#mask.u3Dr #modal#modal>.mGrab{display:none!important}
html body:not(.mUI) #modal#modal>.mGrab{display:none!important}
@keyframes u3DrIn{from{transform:translateX(100%)}to{transform:none}}
/* ---- จุดแดง: มีบันทึกอัปเดตใหม่ที่ยังไม่ได้อ่าน ---- */
body.u3Upd #frTopR>button:last-child,body.u3Upd #game #menuBtn{position:relative}
body.u3Upd #frTopR>button:last-child::after,body.u3Upd #game #menuBtn::after{content:'';position:absolute;top:6px;right:8px;width:9px;height:9px;border-radius:50%;background:#f1a79a;box-shadow:0 0 0 2px #141526;pointer-events:none}
/* ---- แบนเนอร์หน้าแรก ---- */
#u3Ban{position:relative;font-family:Sarabun,Itim,system-ui,sans-serif;width:100%;max-width:640px;box-sizing:border-box;margin:0 auto 12px;font-family:inherit;color:#F1EBDD;z-index:2}
#u3Ban .u3Bc{position:relative;border:1px solid #34375A;border-radius:14px;overflow:hidden;background:#1E2036;touch-action:pan-y}
#u3Ban .u3Bi{position:relative;height:clamp(130px,36vw,220px)}
#u3Ban .u3Bc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 44%;opacity:0;transition:opacity 200ms ${IN}}
#u3Ban .u3Bc img.on{opacity:1}
#u3Ban .u3Bt{padding:12px 16px 14px;background:#1E2036}
#u3Ban .u3Be{display:block;color:#E8B54A;font-weight:700;font-size:13px;letter-spacing:.06em}
#u3Ban .u3Bh{display:block;margin:2px 0 4px;font-family:Itim,Sarabun,system-ui,sans-serif;font-size:clamp(20px,5vw,26px);line-height:1.3;font-weight:400;color:#F1EBDD}
#u3Ban .u3Bd{display:block;font-size:14px;line-height:1.5;color:#D9D3C6}
#u3Ban .u3Bg{margin-top:10px;display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:10px;border:1px solid #E8B54A;background:#E8B54A;color:#141526;font:inherit;font-weight:700;font-size:15px;cursor:pointer;transition:transform 120ms}
#u3Ban .u3Bg:active{transform:scale(.97)}
#u3Ban .u3Bn{display:flex;align-items:center;justify-content:space-between;margin-top:2px}
#u3Ban .u3Bn>div{display:flex;align-items:center}
#u3Ban .u3Ar,#u3Ban .u3Dt{width:44px;height:44px;border:0;background:transparent;color:#F1EBDD;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
#u3Ban .u3Dt{width:30px}
#u3Ban .u3Dt i{display:block;width:8px;height:8px;border-radius:4px;background:#34375A;transition:width 200ms ${IN},background 200ms}
#u3Ban .u3Dt.on i{width:22px;background:#E8B54A}
#u3Ban .u3Bn small{font-size:12px;color:#A9A6B8}
#u3Ban button:focus-visible{outline:3px solid #E8B54A;outline-offset:2px}
@media (prefers-reduced-motion:reduce){
 html body #mask.mask,html body #mask.mask #modal#modal,#u3Ban *{transition-duration:1ms!important;animation-duration:1ms!important}
 html body.mUI #mask#mask.mSh.on #modal#modal,html body #mask#mask.u3Dr.on #modal#modal,html body:not(.mUI) #mask#mask.on #modal#modal{animation:none!important}}
`;D.head.appendChild(st);

// ---------- เมนู ☰ เป็นแผงจากขวา: ดู data-k ของ #modal ----------
try{if(localStorage.getItem('murim_ui3Off')==='1')D.body.classList.add('u3No')}catch(e){}
const mk=$$('mask'),md=$$('modal'),DK=/^t?menu$/;let drT=0; // menu = ในเกม · tmenu = หน้าแรก
function syncDr(){const on=mk.classList.contains('on'),k=md.dataset.k||'';
 const wide=md.classList.contains('mnu2D'); // เมนูคอมแบบ 2 ช่อง (1120px) คงเป็นหน้าต่างกลางจอ
 if(on&&DK.test(k)&&!wide){clearTimeout(drT);if(!mk.classList.contains('u3Dr'))mk.classList.add('u3Dr');return}
 if(on&&k&&(!DK.test(k)||wide)){if(mk.classList.contains('u3Dr'))mk.classList.remove('u3Dr');return}
 if(!on&&mk.classList.contains('u3Dr')){clearTimeout(drT);drT=setTimeout(()=>{if(!mk.classList.contains('on')&&mk.classList.contains('u3Dr'))mk.classList.remove('u3Dr')},190)}}
if(mk&&md){const ob=new MutationObserver(syncDr);ob.observe(md,{attributes:true,attributeFilter:['data-k','class']});ob.observe(mk,{attributes:true,attributeFilter:['class']})}

// ---------- แบนเนอร์หน้าแรก ----------
const S3=[
 {img:'/art/ui3/wuxia.webp',e:'โลกแนะนำ · ยุทธภพ',h:'ชีวิตนี้ จะถือกำเนิดในโลกไหน?',d:'เริ่มจากคนธรรมดา แล้วเลือกว่าจะให้ยุทธภพจดจำคุณแบบไหน',b:'เลือกยุทธภพ',k:'murim'},
 {img:'/art/ui3/rewind.webp',e:'โหมดพิเศษ · ผู้ย้อนกาล',h:'ถ้าได้ย้อนกลับไปอายุ 15 อีกครั้ง',d:'ตายแล้วตื่นพร้อมความจำ รอบนี้ต้องเปลี่ยนสิ่งที่เคยพลาด',b:'เลือกผู้ย้อนกาล',k:'loop'},
 {img:'/art/ui3/story.webp',e:'โลกของผู้เล่น',h:'โลกที่คนอื่นเขียนไว้ให้คุณเกิด',d:'กฎ ตัวละคร และเหตุการณ์ ออกแบบโดยผู้เล่นด้วยกัน',b:'ดูโลกของผู้เล่น',k:'pv'}];
let cur=0;
const svg=d=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"></path></svg>`;
function paint(b){const s=S3[cur];b.querySelectorAll('.u3Bc img').forEach((im,i)=>{const on=i===cur;if(im.classList.contains('on')!==on)im.classList.toggle('on',on)});
 const set=(sel,t)=>{const e=b.querySelector(sel);if(e&&e.textContent!==t)e.textContent=t};set('.u3Be',s.e);set('.u3Bh',s.h);set('.u3Bd',s.d);set('.u3Bg',s.b);
 b.querySelectorAll('.u3Dt').forEach((x,i)=>{const on=i===cur;if(x.classList.contains('on')!==on){x.classList.toggle('on',on);x.setAttribute('aria-current',on?'true':'false')}})}
function go(i){const b=$$('u3Ban');if(!b)return;cur=(i+S3.length)%S3.length;paint(b)}
function act(){const s=S3[cur];try{if(s.k==='pv'){if(window._pv&&_pv.home)_pv.home();else toast('โลกของผู้เล่นยังโหลดไม่เสร็จ ลองอีกครั้ง');return}
 if(window.wpSel)wpSel(s.k);const g=$$('tGo')||$$('uxGo');if(g)setTimeout(()=>{try{g.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})}catch(e){}},60)}catch(e){console.error('ui3 ban',e)}}
function build(){const T=$$('title');if(!T||$$('u3Ban'))return;const big=T.querySelector(':scope>.big'),box=T.querySelector(':scope>.box.opts');if(!big&&!box)return;
 const b=D.createElement('section');b.id='u3Ban';b.setAttribute('aria-roledescription','แบนเนอร์');b.setAttribute('aria-label','โลกแนะนำ');
 b.innerHTML=`<div class="u3Bc"><div class="u3Bi">${S3.map((s,i)=>`<img src="${s.img}" alt="" decoding="async"${i?' loading="lazy"':''}${i===0?' class="on"':''}>`).join('')}</div>
 <div class="u3Bt"><span class="u3Be"></span><b class="u3Bh"></b><span class="u3Bd"></span><button type="button" class="u3Bg"></button></div></div>
 <div class="u3Bn"><div><button type="button" class="u3Ar" aria-label="ภาพก่อนหน้า">${svg('M15 6l-6 6 6 6')}</button>${S3.map((s,i)=>`<button type="button" class="u3Dt" aria-label="ภาพที่ ${i+1}"><i></i></button>`).join('')}<button type="button" class="u3Ar" aria-label="ภาพถัดไป">${svg('M9 6l6 6-6 6')}</button></div><small>ไม่หมุนเอง · ปัดหรือกดเลือก</small></div>`;
 if(box)box.insertAdjacentElement('beforebegin',b);else big.insertAdjacentElement('afterend',b); // วางเหนือกล่องเลือกโลก
 const ar=b.querySelectorAll('.u3Ar');ar[0].onclick=()=>go(cur-1);ar[1].onclick=()=>go(cur+1);b.querySelectorAll('.u3Dt').forEach((x,i)=>x.onclick=()=>go(i));b.querySelector('.u3Bg').onclick=act;
 // ปัดซ้าย/ขวา
 const c=b.querySelector('.u3Bi');let x0=null,y0=0;c.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY},{passive:true});
 c.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)go(cur+(dx<0?1:-1))},{passive:true});
 paint(b)}
// #title เป็น flex ที่ระบบอื่นตั้ง order ให้ลูก → ให้แบนเนอร์ใช้ order เดียวกับกล่องเลือกโลก (วางก่อนใน DOM = อยู่เหนือ)
function ord(){const b=$$('u3Ban'),x=b&&b.nextElementSibling&&b.parentElement.querySelector(':scope>.box.opts');if(!x)return;const o=getComputedStyle(x).order;if(b.style.order!==o)b.style.order=o}
let n=0;const t0=setInterval(()=>{try{build();ord();if(++n>240)clearInterval(t0)}catch(e){clearInterval(t0)}},500);

window._ui3={go,build,syncDr,S3};
})()}catch(e){console.error('ui3',e)}
try{wReady('ui3')}catch(e){}
