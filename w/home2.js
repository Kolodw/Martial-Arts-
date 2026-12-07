// ============================================================
// /w/home2.js 🏯 หน้าแรก รอบจัดระเบียบ (BLOCK 370) — CSS + ย้ายลำดับการแสดงผล ไม่แตะระบบเกม/เซฟ
//  เป้าหมาย: "เลือกโลก → เกิด" เด่นที่สุด · ไม่มีกรอบซ้อนกรอบ · ทางเข้าซ้ำลดลง · สีทองใช้กับปุ่มเกิดเท่านั้น · ตัวหนังสือบนภาพอ่านชัด
//  (7 ธ.ค. 2026 บอสเลือกมุมมนทั้งเกม → #wPick/#tGo ใช้ขอบมนแบบหน้าต่าง #modal แล้ว · ตัวแปร FR เก็บไว้เผื่อ)
//  กรอบพิกเซล(เดิม): เทคนิค border-image มุมพิกเซลจาก NES.css (MIT © 2018 B.C.Rikko · github.com/nostalgic-css/NES.css) วาด SVG ใหม่เป็นสีของเกม
//  ไม่ใช้ภาพจาก RPGUI (หน้าที่มาของภาพไม่ระบุสัญญาอนุญาตชัดเจน) · ไม่ใช้ฟอนต์ Press Start 2P (ไม่มีอักษรไทย)
//  มือถือ: หมวดโลก/โหมด เป็นแถวเดียวเลื่อนข้าง · ซ่อนปุ่ม "โหมด" ในแถบล่าง (ซ้ำกับแถวโหมดในกรอบเลือกโลก) → ปุ่มเกิดเต็มแถว
//  คอม: กรอบเลือกโลกขึ้นมาอยู่ใต้โลโก้ (เดิมอยู่ใต้การ์ดงานวันนี้ ต้องเลื่อนลงไปหา)
//  ปิดได้: LS murim_home2 = 0
// ============================================================
try{(()=>{
let off=false;try{off=localStorage.getItem('murim_home2')==='0'}catch(e){}if(off)return;
const svg=(c,w)=>`url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8'><path d='M3 1h2v1H3zM2 2h1v1H2zM5 2h1v1H5zM1 3h1v2H1zM6 3h1v2H6zM2 5h1v1H2zM5 5h1v1H5zM3 6h2v1H3z' fill='${c}'/></svg>`)}")`;
const FR=svg('#8a6a34'),FRgo=svg('#3a2408'),FRon=svg('#f1e6d1');
const T='html body #title';
const css=`
/* ---------- กรอบเดียว: ไม่มีกล่องซ้อนกล่อง ---------- */
${T} .box.opts.wpOn{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;backdrop-filter:none!important}
${T} #wPick{background:rgba(26,23,38,.92)!important;border:1px solid #3a3354!important;border-image:none!important;border-radius:20px!important;box-shadow:0 10px 28px rgba(0,0,0,.35)!important}
${T} #wPick .wpH b,${T} #wPick .wpH{color:#f1e6d1}
/* ---------- สีทอง = การกระทำหลักเท่านั้น · ตัวที่ถูกเลือก = งาช้าง ---------- */
${T} #wPick .wcT button.on{background:#f1e6d1!important;color:#1b1424!important;border-color:#f1e6d1!important;box-shadow:none!important}
${T} #wPick .wcT button.on small{color:#4a3d5a!important}
${T} #wPick .wcT button.on i{background:none!important}
${T} #wPick .wcT button:not(.on){background:rgba(255,255,255,.04)!important;border-color:rgba(241,230,209,.18)!important;color:#e9dfcc!important;box-shadow:none!important}
${T} #wPick .wc.on{border-color:#f1e6d1!important;box-shadow:0 0 0 2px #f1e6d1!important;transform:none!important}
${T} #wPick .wc.on .tick,${T} #wPick .wc .tick{background:#f1e6d1!important;color:#1b1424!important;border-color:#1b1424!important}
${T} #wPick .wpC button.on,${T} #wPick .wpC button[aria-pressed=true]{background:#f1e6d1!important;color:#1b1424!important;border-color:#f1e6d1!important;box-shadow:none!important}
html body #tmTabs button.on{background:#f1e6d1!important;color:#1b1424!important;box-shadow:none!important}
html body #tmTabs button.on .bd{background:#1b1424!important;color:#f1e6d1!important}
html body #tmTabs button.on .dt{background:#1b1424!important}
html body #tmTabs .tmI{background:#f1e6d1!important;box-shadow:none!important}
/* ปุ่มเกิด: ทองพิกเซล กดแล้วยุบ (เงาแบบ NES) */
html body #tDock #tGo,html body #title #tGo{background:linear-gradient(#f4cd6a,#e2a93e)!important;color:#2a1806!important;border:1px solid #ffd86a!important;border-image:none!important;border-radius:16px!important;box-shadow:inset 0 -3px 0 #b37a22,0 6px 16px rgba(0,0,0,.35)!important;text-shadow:none!important}
html body #tDock #tGo small,html body #title #tGo small{color:#4a2e0a!important;opacity:1!important}
html body #tDock #tGo:active,html body #title #tGo:active{box-shadow:inset 4px 4px 0 #b37a22,0 2px 0 rgba(0,0,0,.35)!important;transform:translateY(3px)}
html body #tDock #tGo::after{display:none!important}
/* ปุ่มรองที่เคยเป็นทอง (คอม: การ์ด "ยังไม่มีชีวิตที่ค้างไว้ → เกิดใหม่เลย" ซ้ำกับปุ่มเกิด) → ปุ่มรองสีงาช้าง */
html body #tsMe .tsB{background:rgba(241,230,209,.07)!important;color:#f1e6d1!important;border:1px solid rgba(241,230,209,.35)!important;box-shadow:none!important;text-shadow:none!important}
/* ---------- ตัวหนังสือบนภาพ: เงาไล่ล่าง + ขอบตัวอักษร ---------- */
${T} #wPick .wc{box-shadow:inset 0 -110px 70px -20px rgba(8,6,12,.95)!important}
${T} #wPick .wc.on{box-shadow:inset 0 -110px 70px -20px rgba(8,6,12,.95),0 0 0 2px #f1e6d1!important}
${T} #wPick .wc b,${T} #wPick .wc small,${T} #wPick .wc .tg span{text-shadow:0 1px 0 #000,0 0 6px rgba(0,0,0,.9),1px 0 0 #000,-1px 0 0 #000!important}
${T} #wPick .wc small{color:#f4ecdd!important;opacity:1!important}
${T} #wPick .wc .tg span{background:rgba(8,6,12,.72)!important;border-color:rgba(241,230,209,.28)!important;color:#f1e6d1!important}
html body #title .big .gold{text-shadow:0 2px 0 #3a2408,0 0 14px rgba(0,0,0,.6)}
${T} #titleSub{text-shadow:0 1px 0 #000,0 0 8px rgba(0,0,0,.85)!important}
${T} #wPick .wpH button{white-space:nowrap!important}
${T} #wPick .wcT button small{font-size:11px!important}
/* ---------- มือถือ ---------- */
@media (max-width:899px){
 ${T} #wPick .wcT{display:flex!important;flex-wrap:nowrap!important;gap:6px!important;overflow-x:auto!important;scrollbar-width:none;grid-template-columns:none!important;padding:2px 1px 6px!important;margin:0 -2px!important}
 ${T} #wPick .wcT::-webkit-scrollbar{display:none}
 ${T} #wPick .wcT button{flex:0 0 auto!important;min-height:40px!important;height:auto!important;padding:6px 12px!important;border-radius:999px!important;white-space:nowrap!important;width:auto!important}
 ${T} #wPick .wcT button small{display:none!important}
 ${T} #wPick .wcT button .nw{position:static!important;margin-left:4px}
 ${T} #wPick .wpC{display:flex!important;flex-wrap:nowrap!important;gap:6px!important;overflow-x:auto!important;scrollbar-width:none;padding:2px 1px 6px!important;background:none!important;border:0!important;box-shadow:none!important}
 ${T} #wPick .wpC::-webkit-scrollbar{display:none}
 ${T} #wPick .wpC button{flex:0 0 auto!important;white-space:nowrap!important}
 html body #tDock #frMode{display:none!important}
 html body #tDock .row #tGo{flex:1 1 auto!important;width:100%!important;min-height:58px}
}
/* ---------- คอม: กรอบเลือกโลกขึ้นมาใต้โลโก้ ---------- */
@media (min-width:900px){
 html body.desk #title.on.h2Ord{display:flex!important;flex-direction:column}
 html body.desk #title.on.h2Ord>*{order:5}
 html body.desk #title.on.h2Ord>:is(#tHero,#frWChip,.big){order:1}
 html body.desk #title.on.h2Ord>.box.opts{order:2;margin-top:6px}
 html body.desk #title.on.h2Ord>:is(#tNews,#tdTitle,#lpTitle,#syncSt){order:3}
 html body.desk #title.on.h2Ord>:is(#tHero,#frWChip){align-self:center}
 html body.desk #title.on.h2Ord>:is(.big,#tNews,#tdTitle,#lpTitle,#syncSt,.box.opts,#nbRow,#obRow,#tMwCard,#tAqBtn,#tSea,#wcBtn,#lgTBtn,#contBox){align-self:center;width:min(764px,100%)}
}
@media (max-width:359px){html body #tDock .nav button{white-space:nowrap!important;font-size:10px!important;letter-spacing:-.2px}}
@media (prefers-reduced-motion:reduce){html body #tDock #tGo:active{transform:none}}
`;
const st=document.createElement('style');st.id='home2Css';st.textContent=css;document.head.appendChild(st);
// คอม: เปิดการจัดลำดับเฉพาะตอนเลย์เอาต์คอมพร้อม (กันกระพริบตอนโหลด)
const ord=()=>{try{const t=document.getElementById('title');if(!t)return;const on=document.body.classList.contains('desk')&&t.classList.contains('on');if(t.classList.contains('h2Ord')!==on)t.classList.toggle('h2Ord',on)}catch(e){}};
ord();setInterval(ord,700);addEventListener('resize',ord);
window._home2={css:()=>css};
})()}catch(e){console.error('home2',e)}
try{wReady('home2')}catch(e){}
