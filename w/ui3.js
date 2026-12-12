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
/* ---- โทนเดียวทั้งเกม = สีและฟอนต์จากร่างของบอส (ui.css ในไฟล์ร่าง) · ปิดได้ด้วย body.u3No (localStorage murim_ui3Off=1) ---- */
@font-face{font-family:U3Thai;src:url(/art/ui3/thai.ttf);font-display:swap}
@font-face{font-family:U3Thai;src:url(/art/ui3/thai-bold.ttf);font-weight:700;font-display:swap}
@font-face{font-family:U3Book;src:url(/art/ui3/thai-serif.ttf);font-weight:700;font-display:swap}
html body:not(.u3No){--bg:#10131b!important;--card:#161b28!important;--w:#202738!important;--ink:#f5f0e6!important;--mut:#b8c0ce!important;--line:#374157!important;--grid:transparent!important;
 --pink:#efc681!important;--pinkd:#c99a52!important;--gold:#efc681!important;--goldL:#ffda99!important;--onacc:#24190e!important;
 --kSf:#161b28!important;--kSf2:#10131b!important;--kBd:#374157!important;--kBd2:#374157!important;--fG:#efc681!important;--fK:#161b28!important;
 --ui-bd:#374157!important;--ui-fill:#202738!important;--ui-ink:#f5f0e6!important;--ui-gold:#efc681!important;--ui-bg:#10131b!important;
 --peerb:#202738!important;--fD:U3Book,U3Thai,'Sarabun',serif!important;
 --good:color-mix(in srgb,#83c6b3 16%,#161b28)!important;--bad:color-mix(in srgb,#f1a79a 18%,#161b28)!important;--epic:color-mix(in srgb,#efc681 14%,#161b28)!important;--myth:color-mix(in srgb,#b79cff 16%,#161b28)!important;--think:color-mix(in srgb,#83c6b3 12%,#161b28)!important;
 font-family:U3Thai,'Sarabun',system-ui,sans-serif;background:#10131b;background-image:none;color:#f5f0e6}
html body:not(.u3No) h1,html body:not(.u3No) h2,html body:not(.u3No) h3,html body:not(.u3No) #modal h3{font-family:U3Book,U3Thai,'Sarabun',serif;font-weight:700}
html body:not(.u3No) .box{border-width:1px;box-shadow:none;border-radius:10px}
html body:not(.u3No) #modal#modal{background-color:#161b28;border-color:#374157;color:#f5f0e6}
html body:not(.u3No) #modal .opt{border-width:1px;border-radius:7px;box-shadow:none;background-color:#202738}
html body:not(.u3No) #modal .opt:hover{background-color:#303b50;border-color:#374157}
html body:not(.u3No) :focus-visible{outline:3px solid #83c6b3;outline-offset:2px}
/* ---- ออกจากหน้าต่าง: ใช้ JS (ดู out() ข้างล่าง) ค้าง #mask ไว้ด้วย .u3Out 200ms แล้วเลื่อน/จางออก · CSS transition เดิมกระโดดเพราะแอนิเมชันเข้าถูกถอดพร้อมกัน ---- */
html body #mask#mask.u3Out{display:flex!important;pointer-events:none!important}
html body #mask#mask.u3Out #modal#modal{animation:none!important}
html body #mask#mask.u3Out.u3Dr{align-items:stretch!important;justify-content:flex-end!important}
html body.mUI #mask#mask.u3Out.u3Sh{align-items:flex-end!important}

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

html body #mask#mask.u3Dr #modal#modal>.mGrab{display:none!important}
html body:not(.mUI) #modal#modal>.mGrab{display:none!important}
@keyframes u3DrIn{from{transform:translateX(100%)}to{transform:none}}
/* ---- จุดแดง: มีบันทึกอัปเดตใหม่ที่ยังไม่ได้อ่าน ---- */
body.u3Upd #frTopR>button:last-child,body.u3Upd #game #menuBtn{position:relative}
body.u3Upd #frTopR>button:last-child::after,body.u3Upd #game #menuBtn::after{content:'';position:absolute;top:6px;right:8px;width:9px;height:9px;border-radius:50%;background:#f1a79a;box-shadow:0 0 0 2px #24190e;pointer-events:none}
/* ---- หน้าแรกตามร่าง (body.u3H = อยู่หน้าแรก) · ค่าจาก featured.css + ui.css ของร่าง ---- */
body.u3H #tbg2,body.u3H #frTint,body.u3H #titleBg,body.u3H #tHero,body.u3H #tHeroCap,body.u3H #frWChip,body.u3H #title>.big,body.u3H #tNews,body.u3H #tdTitle,body.u3H #frToday,body.u3H #lpTitle,body.u3H #tsDeco,body.u3H .tsP,body.u3H #frRail,body.u3H #tmTabs{display:none!important}
body.u3H #title{background:#10131b!important}
#u3Home{order:-50;width:100%;max-width:980px;margin:0 auto;padding:12px 12px 4px;box-sizing:border-box;font-family:U3Thai,'Sarabun',system-ui,sans-serif;color:#f5f0e6;text-align:left;position:relative;z-index:2}
body.u3H #title>.box.opts{order:-40!important}
#u3Home .u3Hero{position:relative;isolation:isolate;min-height:349px;display:flex;overflow:hidden;background:#232a34;border:1px solid #374157;border-radius:10px;touch-action:pan-y}
#u3Home .u3Bk{position:absolute;inset:0;z-index:-1;background-size:cover;background-position:center 42%;pointer-events:none}
#u3Home .u3Sh{position:absolute;inset:0;z-index:0;background:linear-gradient(0deg,#111624fa 2%,#111624ed 23%,#111624bc 47%,#11162435 76%),linear-gradient(90deg,#1116249c,#11162400 74%);pointer-events:none}
#u3Home .u3In{position:relative;z-index:1;width:100%;padding:13px;display:grid;grid-template-rows:1fr auto auto;gap:9px;align-items:start}
#u3Home .u3Ov{justify-self:start;background:#121927d9;color:#f5dfb1;border:1px solid #ffffff2b;border-radius:100px;padding:5px 12px;font-size:13px;font-weight:700}
#u3Home .u3Tg{color:#ffdb9b;font-size:13px;font-weight:700;letter-spacing:.05em;margin-bottom:4px}
#u3Home .u3Tt{margin:0;color:#fff7e9;font:700 29px/1.22 U3Book,U3Thai,serif;min-height:2.44em;display:flex;align-items:flex-end}
#u3Home .u3Ds{margin:3px 0 0;color:#fff3e5;font-size:14px;line-height:1.55;min-height:3.1em;max-width:58ch}
#u3Home .u3Ac{display:flex;gap:8px;flex-wrap:wrap}
#u3Home button{font:inherit;color:inherit;min-height:44px;border:1px solid #374157;border-radius:7px;background:#232c3c;padding:8px 13px;cursor:pointer;transition:transform 120ms}
#u3Home button:active{transform:scale(.972)}
#u3Home button.u3P{color:#24190e;background:#efc681;border-color:#efc681;font-weight:700}
#u3Home .u3Ac .u3S{background:#232c3cd9;color:#f8f2e6;border-color:#f3e4cb48}
#u3Home .u3Ct{display:flex;justify-content:space-between;align-items:center;gap:2px;margin:2px 0 12px}
#u3Home .u3Ct>div{display:flex;align-items:center;gap:1px}
#u3Home .u3Ct button{background:transparent;border:0;min-width:36px;padding:0;display:grid;place-items:center}
#u3Home .u3Ar{font-size:24px;color:#eddfc4}
#u3Home .u3Dt i{display:block;width:7px;height:7px;border-radius:999px;background:#9ba8ba;transition:width 200ms}
#u3Home .u3Dt[aria-pressed=true] i{width:20px;background:#f3cc91}
#u3Home .u3Cy{font-size:13px!important;color:#c8d0e2;padding:0 6px!important}
#u3Home .u3Cy[aria-pressed=true]{color:#f3cc91}
#u3Home .u3Se{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:18px 0 10px}
#u3Home .u3Se h2{margin:0;font:700 25px/1.35 U3Book,U3Thai,serif;color:#f5f0e6}
#u3Home .u3Gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#u3Home .u3Ti{background:#202738;border:1px solid #374157;border-radius:8px;padding:10px;min-width:0}
#u3Home .u3Im{height:86px;background-size:cover;background-position:center 40%;border-radius:5px;margin-bottom:10px}
#u3Home .u3Ti h3{margin:0;font-size:17px;font-weight:700;color:#f5f0e6}
#u3Home .u3Ti p{margin:3px 0 0;font-size:14px;line-height:1.45;color:#b8c0ce}
#u3Home .u3Ti button{margin-top:9px}
#u3Home .u3Ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
#u3Home .u3Ch button{font-size:14px;min-height:40px}
#u3Home .u3Wh{margin:20px 0 6px}
#u3Home button:focus-visible{outline:3px solid #83c6b3;outline-offset:3px}
/* แถบล่างมือถือ 5 ช่อง (ตามร่าง) · ปุ่มเกิดเดิมอยู่เหนือแถบ */
#u3Dock{display:none}
body.u3H #tDock #u3Dock.u3On{display:grid;grid-template-columns:repeat(5,1fr);background:#191f2d;border-top:1px solid #374157;margin:8px -12px calc(-1*max(0px,env(safe-area-inset-bottom)));padding:3px 2px max(3px,env(safe-area-inset-bottom));text-align:center}
#u3Dock button{font:12px/1.35 U3Thai,'Sarabun',sans-serif;color:#f5f0e6;min-height:49px;display:grid;place-content:center;padding:4px 1px;background:none;border:0;border-radius:5px;cursor:pointer}
#u3Dock button i{font-style:normal;font-size:15px}
#u3Dock button[aria-current=page]{background:#2c2b31}
body.u3H #tDock #tGo{border-radius:7px!important;background:#efc681!important;color:#24190e!important;border:1px solid #efc681!important;box-shadow:none!important;min-height:48px;animation:none!important}
body.u3H #frTopR button,body.u3H #tTop{background:#161b28!important;border:1px solid #374157!important;box-shadow:none!important;border-radius:7px!important}
/* คอม: แถบซ้ายตามร่าง */
#u3Rail{display:none}
#u3Cta{display:none}
@media (min-width:900px){
 body.u3H #u3Rail{display:flex;position:fixed;left:0;top:0;bottom:0;width:220px;z-index:40;flex-direction:column;gap:6px;padding:18px 12px;background:#10131b;border-right:1px solid #374157;font-family:U3Thai,'Sarabun',sans-serif;box-sizing:border-box}
 body.u3H #title{width:auto!important;max-width:none!important;margin:0!important;left:0!important;right:0!important;padding-left:220px!important;padding-right:0!important;box-sizing:border-box}
 body.u3H #title>#u3Home,body.u3H #title>.box.opts{width:calc(100% - 36px)!important;max-width:980px!important;align-self:center!important;margin-left:auto!important;margin-right:auto!important}
 body.u3H #title>.box.opts{margin-bottom:24px!important}
 html body.u3H #title>#tTop#tTop{left:236px!important}
 body.u3H #u3Cta{display:flex;position:fixed;z-index:39;bottom:16px;left:calc(220px + max(18px,(100vw - 220px - 980px)/2));right:max(18px,(100vw - 220px - 980px)/2);align-items:center;justify-content:space-between;gap:12px;padding:10px 12px 10px 16px;background:#202738;border:1px solid #374157;border-radius:8px;font-family:U3Thai,'Sarabun',sans-serif;color:#f5f0e6}
 #u3Cta span{font-size:15px;color:#b8c0ce;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #u3Cta span b{color:#f5f0e6}
 #u3Cta button{flex:none;min-height:44px;padding:8px 22px;border-radius:7px;border:1px solid #efc681;background:#efc681;color:#24190e;font:inherit;font-weight:700;cursor:pointer;transition:transform 120ms}
 #u3Cta button:active{transform:scale(.972)}
 body.u3H #title>.box.opts{margin-bottom:96px!important}
 #u3Rail b{color:#efc681;font:700 21px U3Book,U3Thai,serif;padding:13px 10px 20px}
 #u3Rail button{display:flex;align-items:center;gap:8px;text-align:left;font:inherit;font-size:15px;color:#f5f0e6;background:none;padding:10px 11px;min-height:44px;border:1px solid transparent;border-radius:6px;cursor:pointer}
 #u3Rail button:hover{background:#202738}
 #u3Rail button[aria-current=page]{border-color:#6e6046;background:#292a31}
 #u3Rail i{font-style:normal;color:#efc681;width:1.35em;display:inline-block}
 #u3Home{padding:18px 18px 4px}
 #u3Home .u3Hero{min-height:390px}
 #u3Home .u3In{padding:22px 24px;gap:13px}
 #u3Home .u3Tt{font-size:clamp(34px,4.3vw,53px);min-height:1.22em}
 #u3Home .u3Ds{font-size:16px;margin-top:7px;min-height:0}
 #u3Home .u3Gr{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
 #u3Home .u3Ti{padding:14px}
 #u3Home .u3Im{height:122px}
 #u3Home .u3Ct{margin-bottom:16px}
 #u3Home .u3Ct button{min-width:44px}
}

/* Novel V2 — keep the existing game actions, world colours and modal lifecycle. */
body.u3H #u3Home .u3Hero{border-radius:22px;border:1px solid #f2cb805c;box-shadow:0 12px 32px #03081238}
#u3Home .u3Sh{background:linear-gradient(0deg,#08101ffa,transparent 86%),linear-gradient(90deg,#081223a6,transparent 80%)}
#u3Home .u3In{padding:clamp(16px,3vw,34px);gap:13px;min-width:0}
#u3Home .u3Cp{max-width:660px;min-width:0}
#u3Home .u3Tt{line-height:1.32;text-wrap:balance;text-shadow:0 2px 14px #0009}
#u3Home .u3Ds{line-height:1.6;color:#ede9df}
#u3Home button.u3P,body.u3H #u3Cta button,html body.u3H #tDock #tGo{background:linear-gradient(115deg,#ffe6ad,#e7b76c)!important;color:#35210f!important;border:1px solid #ffda92!important;box-shadow:0 4px 16px #03091438!important;border-radius:14px!important}
#u3Home .u3Se h2:before{content:'✦';font-size:.65em;color:#efc681;margin-right:10px}
#u3Home .u3Ti{display:flex;flex-direction:column;border-radius:17px;overflow:hidden;background:linear-gradient(145deg,#222d43,#151e30);border-color:#ffffff21;padding:0 15px 15px}
#u3Home .u3Im{margin:0 -15px 13px;height:clamp(120px,12vw,164px);border-radius:0}
#u3Home .u3Ti p{margin-bottom:14px;line-height:1.6}
#u3Home .u3Ti button{margin-top:auto;align-self:flex-start;min-height:44px;border-radius:12px}
body.u3H #title #wPick{background:linear-gradient(140deg,#192438,#101625)!important;border-color:#efcf923d!important}
body.u3H #title #wPick .wc.on{box-shadow:0 0 0 2px #f4cd88,0 5px 15px #06091355!important;border-color:#f4cd88!important}
body.novelUI #game #sceneBox{border-radius:16px;overflow:hidden}
body.novelUI #game #feed .bub{line-height:1.72;border-radius:15px}
body.novelUI #game #feed{scroll-padding-block:14px}
body.novelUI #mask.on{background-color:#050919ad}
body.novelUI #mask.on:not(.u3Dr):not(.mSh) #modal{border-radius:20px;box-shadow:0 18px 62px #03071275}
body.u3H :is(#u3Home,#u3Rail,#tDock) button:focus-visible{outline:3px solid #ffda92;outline-offset:-3px}
@media(min-width:900px){
 body.u3H #u3Rail{background:linear-gradient(#101725 55%,#101725aa,#09101e),url('/art/ui3/story.webp') center bottom/auto 42% no-repeat;overflow-y:auto;padding:22px 15px}
 #u3Rail b{text-align:center;font-size:24px;padding-bottom:28px}
 #u3Rail button{min-height:46px;border-radius:12px}
 #u3Rail button[aria-current=page]{background:linear-gradient(100deg,#dca14d30,#e8bc6808);box-shadow:inset 3px 0 #edc683;border-color:transparent}
 #u3Home .u3Hero{min-height:clamp(340px,46vh,490px)}
 #u3Home .u3Tt{font-size:clamp(34px,3.5vw,48px)}
 #u3Home .u3Gr{gap:16px}
}
@media(max-width:899px){
 #u3Home .u3Hero{min-height:clamp(320px,43svh,405px)}
 #u3Home .u3Tt{font-size:clamp(25px,7vw,34px);min-height:0}
 #u3Home .u3Se:has(+ .u3Gr)::after{content:'ปัดดูเพิ่ม ↔';font:13px U3Thai,sans-serif;color:#eacb96;white-space:nowrap}
 #u3Home .u3Se:has(+ .u3Gr) h2{font-size:clamp(19px,5.6vw,24px)}
 #u3Home .u3Gr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:#edca8859 transparent;padding:4px 0 10px;gap:12px}
 #u3Home .u3Ti{flex:0 0 min(79%,310px);scroll-snap-align:start}
 body.u3H #tDock .nav button{min-height:48px;border-radius:12px}
 body.u3H #tDock .nav button.frOn{background:#f4cb831a!important;color:#ffda92!important}
}
@media(prefers-reduced-motion:no-preference){
 #u3Home .u3Ti,#u3Home button,#u3Rail button{transition:transform .2s ease,border-color .2s,background-color .2s}
 #u3Home button:active,#u3Rail button:active{transform:scale(.965)}
 #u3Home .u3In{animation:novelReveal .32s cubic-bezier(.22,.77,.24,1)}
 @keyframes novelReveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
}
@media(hover:hover) and (prefers-reduced-motion:no-preference){
 #u3Home .u3Ti:hover{transform:translateY(-3px);border-color:#e8bc708c}
}

/* Midnight book — shared surfaces, keep semantic colours and world artwork. */
body.novelUI:not(.u3No){
 --nv-page:#101725;--nv-panel:linear-gradient(155deg,#1c293e,#121b2c 72%);--nv-tile:linear-gradient(135deg,#24334a,#192438);
 --nv-line:#394b64;--nv-text:#f7f1e6;--nv-sub:#bfccdd;--nv-gold:#f5cf91;--nv-action:linear-gradient(115deg,#ffe6ad,#e7b76c);
}
body.novelUI:not(.u3No) #mask #modal#modal.modal{background:radial-gradient(ellipse at 15% 0,#23334d,transparent 340px),var(--nv-page)!important;border-color:var(--nv-line)!important;color:var(--nv-text)!important;scroll-padding-block:60px 32px}
body.novelUI:not(.u3No) #mask #modal .stWrap,
body.novelUI:not(.u3No) #mask #modal .stBody .sh2,
body.novelUI:not(.u3No) #mask #modal .pfhero,
body.novelUI:not(.u3No) #mask #modal .chatbox,
body.novelUI:not(.u3No) #mask #modal .mnSide,
body.novelUI:not(.u3No) #mask #modal .onSeg,
body.novelUI:not(.u3No) #mask #modal .sdBox,
body.novelUI:not(.u3No) #mask #modal .mnSearch,
body.novelUI:not(.u3No) #mask #modal .pfpane input:not([type]),
body.novelUI:not(.u3No) #mask #modal .chatin textarea{background:var(--nv-panel)!important;border-color:var(--nv-line)!important;color:var(--nv-text)!important;box-shadow:none!important}
body.novelUI:not(.u3No) #mask #modal .stCard:not(.hot),
body.novelUI:not(.u3No) #mask #modal .stBal>.stChip,
body.novelUI:not(.u3No) #mask #modal .pfq button,
body.novelUI:not(.u3No) #mask #modal .stTabs button:not(.on),
body.novelUI:not(.u3No) #mask #modal .pftabs button:not(.on),
body.novelUI:not(.u3No) #mask #modal .onNav .tabb:not(.on),
body.novelUI:not(.u3No) #mask #modal .mnHero button,
body.novelUI:not(.u3No) #mask #modal .tmgrid .cb:not(.on),
body.novelUI:not(.u3No) #mask #modal .mgrid .opt:not(.sel),
body.novelUI:not(.u3No) #mask #modal .sh2 .pk button:not(.on):not(.best1){
 background:var(--nv-tile)!important;color:var(--nv-text)!important;border:1px solid var(--nv-line)!important;border-radius:13px!important;box-shadow:inset 0 1px #ffffff08!important;text-shadow:none!important}
body.novelUI:not(.u3No) #mask #modal .mnH,
body.novelUI:not(.u3No) #mask #modal .mnFavH,
body.novelUI:not(.u3No) #mask #modal .stSec,
body.novelUI:not(.u3No) #mask #modal .sdBox h4,
body.novelUI:not(.u3No) #mask #modal .stCard b,
body.novelUI:not(.u3No) #mask #modal .pfsec h4,
body.novelUI:not(.u3No) #mask #modal .tmsec h4,
body.novelUI:not(.u3No) #mask #modal .stChip b,
body.novelUI:not(.u3No) #mask #modal .stHd h3{color:var(--nv-gold)!important}
body.novelUI:not(.u3No) #mask #modal .pfhero .tag2,
body.novelUI:not(.u3No) #mask #modal .stCard small,
body.novelUI:not(.u3No) #mask #modal .stChip small,
body.novelUI:not(.u3No) #mask #modal .stWrap .tag2,
body.novelUI:not(.u3No) #mask #modal .stTx small,
body.novelUI:not(.u3No) #mask #modal .stNote,
body.novelUI:not(.u3No) #mask #modal .opt small,
body.novelUI:not(.u3No) #mask #modal .item p{color:var(--nv-sub)!important}
body.novelUI:not(.u3No) #mask #modal .stCard.hot,
body.novelUI:not(.u3No) #mask #modal .gdTip,
body.novelUI:not(.u3No) #mask #modal .opt.sel,
body.novelUI:not(.u3No) #mask #modal .sh2 .pk button.best1,
body.novelUI:not(.u3No) #mask #modal .sh2 .pk button.on{background:linear-gradient(125deg,#343339,#1e2739)!important;border-color:#bb955e!important;color:var(--nv-text)!important;box-shadow:none!important}
body.novelUI:not(.u3No) #mask #modal .pfhero{background:radial-gradient(ellipse at top,#324964,#182438 75%)!important;border:1px solid #ad8d5c!important}
body.novelUI:not(.u3No) #mask #modal .mnSearch:not(.has) .mnX{visibility:hidden}
body.novelUI:not(.u3No) #mask #modal .mnSearch:focus-within{border-color:var(--nv-gold)!important}
body.novelUI:not(.u3No) #mask #modal .mnSearch input{min-width:0;color:var(--nv-text)!important}
body.novelUI:not(.u3No) #mask #modal .tmgrid>*,
body.novelUI:not(.u3No) #mask #modal .mgrid>*,
body.novelUI:not(.u3No) #mask #modal .stBal>*,
body.novelUI:not(.u3No) #mask #modal .pfq>*{min-width:0;overflow-wrap:anywhere}
body.novelUI:not(.u3No) #mask #modal .tmgrid .cb{height:auto!important;min-height:58px;line-height:1.4;white-space:normal!important}
body.novelUI:not(.u3No) #mask #modal .pftabs,
body.novelUI:not(.u3No) #mask #modal .tabs.onNav{background:var(--nv-page)!important;border-color:var(--nv-line)!important}
body.novelUI:not(.u3No) #mask #modal .stTabs button.on,
body.novelUI:not(.u3No) #mask #modal .pftabs button.on,
body.novelUI:not(.u3No) #mask #modal .tabs .tabb.on,
body.novelUI:not(.u3No) #mask #modal .onSeg .tabb.on,
body.novelUI:not(.u3No) #mask #modal .pfpane .pbtn,
body.novelUI:not(.u3No) #mask #modal .chatin .pbtn,
body.novelUI:not(.u3No) #mask #modal .sh2 .stBuyBar button:not(:disabled),
body.novelUI:not(.u3No) #mask #modal .sh2 .sh2-buy button:not(:disabled),
body.novelUI:not(.u3No) #birth .pbtn:not(:disabled),
body.novelUI:not(.u3No) #birth .euTabs button.on,
body.novelUI:not(.u3No) #birth .euBig,
body.novelUI:not(.u3No) #create .pbtn:not(:disabled),
body.novelUI:not(.u3No) #create .euTabs button.on,
body.novelUI:not(.u3No) #create .euBig,
body.novelUI:not(.u3No) #end .pbtn:not(:disabled),
body.novelUI:not(.u3No) #end .euTabs button.on,
body.novelUI:not(.u3No) #end .euBig{
 background:var(--nv-action)!important;color:#30200d!important;border-color:#edc886!important;text-shadow:none!important;box-shadow:none!important;border-radius:13px!important}
body.novelUI:not(.u3No) #mask #modal .stWrap .sh2{--b1:#192438;--b2:#22324a;--t2:#bfccdd}
body.novelUI:not(.u3No) #mask #modal .stWrap:not(.stD) .sh2 .stBuyBar,
body.novelUI:not(.u3No) #mask #modal .stWrap:not(.stD) .sh2 .sh2-buy{position:static!important;background:none!important}
body.novelUI:not(.u3No) #mask #modal .stTabs button.on small{color:#594024!important}
body.novelUI:not(.u3No) #mask #modal .stWrap .stTabs button.on .stTx{color:#30200d!important}
body.novelUI:not(.u3No) #birth .hcard,
body.novelUI:not(.u3No) #birth .crhead,
body.novelUI:not(.u3No) #birth .crbox,
body.novelUI:not(.u3No) #birth .euHero,
body.novelUI:not(.u3No) #birth .euBx,
body.novelUI:not(.u3No) #birth .box.top,
body.novelUI:not(.u3No) #birth #goalBox,
body.novelUI:not(.u3No) #create .hcard,
body.novelUI:not(.u3No) #create .crhead,
body.novelUI:not(.u3No) #create .crbox,
body.novelUI:not(.u3No) #create .euHero,
body.novelUI:not(.u3No) #create .euBx,
body.novelUI:not(.u3No) #create .box.top,
body.novelUI:not(.u3No) #create #goalBox,
body.novelUI:not(.u3No) #end .hcard,
body.novelUI:not(.u3No) #end .crhead,
body.novelUI:not(.u3No) #end .crbox,
body.novelUI:not(.u3No) #end .euHero,
body.novelUI:not(.u3No) #end .euBx,
body.novelUI:not(.u3No) #end .box.top,
body.novelUI:not(.u3No) #end #goalBox,
body.novelUI:not(.u3No) #game .hcard,
body.novelUI:not(.u3No) #game .crhead,
body.novelUI:not(.u3No) #game .crbox,
body.novelUI:not(.u3No) #game .euHero,
body.novelUI:not(.u3No) #game .euBx,
body.novelUI:not(.u3No) #game .box.top,
body.novelUI:not(.u3No) #game #goalBox,
body.novelUI:not(.u3No) #title #contBox .slotrow .cont{background:var(--nv-panel)!important;border:1px solid var(--nv-line)!important;border-radius:16px!important;color:var(--nv-text)!important;box-shadow:none!important}
body.novelUI:not(.u3No) #birth h2,
body.novelUI:not(.u3No) #birth h3,
body.novelUI:not(.u3No) #birth .ep,
body.novelUI:not(.u3No) #birth .crpts,
body.novelUI:not(.u3No) #create h2,
body.novelUI:not(.u3No) #create h3,
body.novelUI:not(.u3No) #create .ep,
body.novelUI:not(.u3No) #create .crpts,
body.novelUI:not(.u3No) #end h2,
body.novelUI:not(.u3No) #end h3,
body.novelUI:not(.u3No) #end .ep,
body.novelUI:not(.u3No) #end .crpts,
body.novelUI:not(.u3No) #game #gName,
body.novelUI:not(.u3No) #game .t2K,
body.novelUI:not(.u3No) #game #feed .yr{color:var(--nv-gold)!important}
body.novelUI:not(.u3No) #birth .gbtn,
body.novelUI:not(.u3No) #birth .euTabs button:not(.on),
body.novelUI:not(.u3No) #create .gbtn,
body.novelUI:not(.u3No) #create .euTabs button:not(.on),
body.novelUI:not(.u3No) #end .gbtn,
body.novelUI:not(.u3No) #end .euTabs button:not(.on),
body.novelUI:not(.u3No) #game .ctrl .crow>.cb:not(.on):not(#pauseBtn):not(:disabled){background:var(--nv-tile)!important;border-color:var(--nv-line)!important;color:var(--nv-text)!important;box-shadow:none!important}
body.novelUI:not(.u3No) #game .ctrl{background:var(--nv-page)!important;border-color:var(--nv-line)!important}
body.novelUI:not(.u3No) #game #feed .bub:not(.world):not(.sys):not(.sum){overflow-wrap:anywhere}
body.novelUI:not(.u3No) #mask #modal .item,
body.novelUI:not(.u3No) #mask #modal .opt,
body.novelUI:not(.u3No) #mask #modal .chatbox,
body.novelUI:not(.u3No) #mask #modal .pfsec,
body.novelUI:not(.u3No) #mask #modal .stCard{overflow-wrap:anywhere;min-width:0}
body.novelUI:not(.u3No) #mask #modal .xbtn,
body.novelUI:not(.u3No) #mask #modal .qbtn{background:#202e43!important;color:var(--nv-text)!important;border:1px solid #53647b!important;border-radius:50%!important}
body.novelUI:not(.u3No) #mask #modal :is(button,input,textarea,select):focus-visible{outline:2px solid var(--nv-gold)!important;outline-offset:-2px}
@media(max-width:480px){
 body.novelUI:not(.u3No) #mask #modal .tmsec .tmgrid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px!important}
 body.novelUI:not(.u3No) #mask #modal .stTabs,
 body.novelUI:not(.u3No) #mask #modal .pftabs,
 body.novelUI:not(.u3No) #mask #modal .tabs.onNav{scroll-padding-inline:8px;overscroll-behavior-x:contain}
 body.novelUI:not(.u3No) #mask #modal .stWrap:not(.stD) .stTabs button{min-height:42px;white-space:nowrap}
 body.novelUI:not(.u3No) #mask #modal .pftabs button{min-height:40px;min-width:0;white-space:normal;overflow-wrap:anywhere}
}
@media(max-width:359px){
 body.novelUI:not(.u3No) #mask #modal .stWrap:not(.stD) .stBal{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(prefers-reduced-motion:no-preference){
 body.novelUI:not(.u3No) #modal .tmgrid .cb,
 body.novelUI:not(.u3No) #modal .stCard,
 body.novelUI:not(.u3No) #modal .pftabs button,
 body.novelUI:not(.u3No) #modal .pfq button,
 body.novelUI:not(.u3No) #modal .mgrid .opt{transition:transform .16s ease,border-color .16s ease}
 body.novelUI:not(.u3No) #modal .tmgrid .cb:active,
 body.novelUI:not(.u3No) #modal .stCard:active,
 body.novelUI:not(.u3No) #modal .pftabs button:active,
 body.novelUI:not(.u3No) #modal .pfq button:active,
 body.novelUI:not(.u3No) #modal .mgrid .opt:active{transform:scale(.975)}
 body.novelUI:not(.u3No) #create.on .crhead,
 body.novelUI:not(.u3No) #create.on .hcard,
 body.novelUI:not(.u3No) #birth.on .crhead,
 body.novelUI:not(.u3No) #birth.on .hcard{animation:novelReveal .24s ease-out}
}

/* Character and world status: style the shared render targets, never replace their values. */
body.novelUI:not(.u3No) #game #dkChar,
body.novelUI:not(.u3No) #game #dkFn,
body.novelUI:not(.u3No) #game .dk-more,
body.novelUI:not(.u3No) #game #hudW,
body.novelUI:not(.u3No) #game #mwHud:not(:empty),
body.novelUI:not(.u3No) #mask #modal .meHero{background:var(--nv-panel)!important;border:1px solid var(--nv-line)!important;border-radius:16px!important;color:var(--nv-text)!important;box-shadow:none!important}
body.novelUI:not(.u3No) #game .dk-name,
body.novelUI:not(.u3No) #game .dk-sec,
body.novelUI:not(.u3No) #game .dk-panel h5,
body.novelUI:not(.u3No) #game .dk-realm,
body.novelUI:not(.u3No) #game .hwN,
body.novelUI:not(.u3No) #mask #modal .meSec,
body.novelUI:not(.u3No) #mask #modal .meId .nm,
body.novelUI:not(.u3No) #mask #modal .meHead h3{color:var(--nv-gold)!important;overflow-wrap:anywhere}
body.novelUI:not(.u3No) #game #stats .st,
body.novelUI:not(.u3No) #game .dkt,
body.novelUI:not(.u3No) #game #peers .peer,
body.novelUI:not(.u3No) #mask #modal .meRow{background:var(--nv-tile)!important;border:1px solid var(--nv-line)!important;border-radius:11px!important;min-width:0;color:var(--nv-text)!important;box-shadow:none!important}
body.novelUI:not(.u3No) #game #stats .st b,
body.novelUI:not(.u3No) #game .dkt-v,
body.novelUI:not(.u3No) #game .dk-name,
body.novelUI:not(.u3No) #game #arcs,
body.novelUI:not(.u3No) #mask #modal .meRow .v,
body.novelUI:not(.u3No) #mask #modal .meId .ln,
body.novelUI:not(.u3No) #mask #modal .meNav button{overflow-wrap:anywhere!important;white-space:normal!important;line-height:1.5;font-variant-numeric:tabular-nums}
body.novelUI:not(.u3No) #game #stats .st{padding:6px 3px;font-size:12px;line-height:1.45}
body.novelUI:not(.u3No) #game #stats .st b{color:var(--nv-gold);text-overflow:clip}
body.novelUI:not(.u3No) #game #peers>.peer{min-width:94px;padding:6px;scroll-snap-align:start}
body.novelUI:not(.u3No) #game #peers{scroll-snap-type:x proximity}
body.novelUI:not(.u3No) #game #detail>.dtX{background:#21334a;color:var(--nv-gold);border-color:#8d7857;min-height:42px}
body.novelUI:not(.u3No) #mask #modal .meHead{background:var(--nv-page)!important;margin-inline:-12px!important;padding-inline:12px 54px!important}
body.novelUI:not(.u3No) #mask #modal .meHero{padding:12px;align-items:center}
body.novelUI:not(.u3No) #mask #modal .meGrid{grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:8px}
body.novelUI:not(.u3No) #mask #modal .meRow{padding:10px;line-height:1.55;gap:8px}
body.novelUI:not(.u3No) #mask #modal .meRow .k,
body.novelUI:not(.u3No) #mask #modal .meRow .v small,
body.novelUI:not(.u3No) #mask #modal .meFig small{color:var(--nv-sub);opacity:1;font-size:12px}
body.novelUI:not(.u3No) #mask #modal .meRow .k{flex-basis:28%;max-width:86px;overflow-wrap:anywhere}
body.novelUI:not(.u3No) #mask #modal .meNav button{min-width:0;min-height:44px}
@media(max-width:899px){
 body.novelUI:not(.desk):not(.u3No) #game #detail{min-height:0;max-height:42vh;max-height:min(42dvh,max(145px,100dvh - 412px));overflow-y:auto;overscroll-behavior:contain;scroll-padding-block:8px;padding:4px 3px 8px}
 body.novelUI:not(.desk):not(.u3No) #game #stats{grid-template-columns:repeat(auto-fit,minmax(min(100%,82px),1fr));gap:6px}
}
@media(max-width:359px){
 body.novelUI:not(.u3No) #mask #modal .meHero{gap:8px;padding:8px}
 body.novelUI:not(.u3No) #mask #modal .meFig canvas{width:72px;height:auto}
}
body.novelUI:not(.u3No) #game.on{background-color:var(--nv-page)}
body.novelUI.mLand:not(.u3No) #game.on>.box.top{align-items:flex-start!important;overflow-y:auto!important;min-height:0!important}
body.novelUI.mLand:not(.u3No) #game.on>.box.top>.info{align-self:start!important;min-height:0!important}
body.novelUI.mLand:not(.u3No) #game.on>#detail{max-height:32dvh}
body.novelUI:not(.u3No) #mask #modal .meRare{background:linear-gradient(120deg,#33333a,#242b39)!important;border-color:#986f3d!important;box-shadow:none!important}
#u3Home .u3Quick{display:none}
@media(max-width:899px){
 html body.novelUI.u3H #title.on{padding:64px 0 calc(165px + env(safe-area-inset-bottom))!important;background:#101725!important;box-sizing:border-box}
 html body.novelUI.u3H #title#title#title.on>#u3Home{display:block!important;width:100%!important;max-width:680px!important;margin:0 auto!important;padding:10px 14px 0!important}
 html body.novelUI.u3H #title.on>#nuBox,html body.novelUI.u3H #title#title#title.on>#tHero,html body.novelUI.u3H #title.on #uxGo .uxBorn{display:none!important}
 html body.novelUI.u3H #title#title#title#title.on>.box.opts{display:block!important;width:calc(100% - 28px)!important;max-width:652px!important;margin:0 auto 14px!important}
 html body.novelUI.u3H #title#title.on>#frCont,html body.novelUI.u3H #title#title#title.on>.frAct,html body.novelUI.u3H #title#title.on>#tbcYr,html body.novelUI.u3H #title#title.on>#tbcW{display:none!important}
 html body.novelUI.u3H #title#title#title#title.on>.box.opts.wpOn{background:none!important;box-shadow:none!important;border:0!important;padding:0!important}
 html body.novelUI.u3H.ttl #tDock{display:block!important}
 html body.u3H #u3Home .u3Hero{min-height:clamp(250px,36svh,340px);border-radius:19px}
 html body.u3H #u3Home .u3In{padding:16px}
 html body.u3H #u3Home .u3Ac{display:grid;grid-template-columns:1.35fr 1fr}
 html body.u3H #u3Home .u3Ac button{min-width:0;padding:8px 4px;font-size:14px;min-height:46px}
 html body.u3H #u3Home .u3Ct{margin:2px 0;flex-wrap:wrap}
 html body.u3H #u3Home .u3Ct button{min-width:30px}
 html body.u3H #u3Home .u3Quick{display:block;width:100%;border:1px solid #ac8955;border-radius:13px;background:#232939;color:#ffe1a8;font:600 16px U3Thai,sans-serif;min-height:46px}
 html body.u3H #u3Home .u3Ch{display:grid;grid-template-columns:1fr 1fr;gap:8px}
}
@media(max-width:899px) and (min-width:540px) and (max-height:500px){
 html body.novelUI.u3H.ttl #tDock#tDock{display:flex!important;align-items:center;gap:6px;padding:4px!important}
 html body.novelUI.u3H #tDock#tDock .row{width:29%!important;margin:0!important}
 html body.novelUI.u3H #tDock#tDock .nav{position:static!important;transform:none!important;flex:1;margin:0!important}
 html body.novelUI.u3H #tDock#tDock #tGo{min-height:46px!important;padding:2px!important;font-size:16px!important}
 html body.novelUI.u3H #u3Home .u3In{padding:7px 12px;gap:3px}
 html body.novelUI.u3H #u3Home .u3Tt{font-size:21px}
 html body.novelUI.u3H #u3Home .u3Ds{display:none}
 html body.novelUI.u3H #u3Home .u3Hero{min-height:clamp(144px,47svh,205px)!important}
}
@media(max-width:899px){
 body.novelUI:not(.u3No) .screen.on{scroll-padding-block:14px calc(22px + env(safe-area-inset-bottom))}
 body.novelUI:not(.u3No) .screen.on>.box{min-width:0;box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}
 body.novelUI:not(.u3No) .screen.on .brow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding-bottom:env(safe-area-inset-bottom)}
 body.novelUI:not(.u3No) .screen.on .brow button{width:100%;min-width:0;min-height:48px;white-space:normal;line-height:1.4;border-radius:14px;padding-inline:6px}
 body.novelUI:not(.u3No) #create #crBody{min-width:0;overflow-wrap:anywhere;scroll-padding-block:16px}
 body.novelUI:not(.u3No) #birth #goalOpts{gap:8px;flex-wrap:wrap}
 body.novelUI:not(.u3No) #end.on .box{line-height:1.65;border-radius:17px}
 body.novelUI:not(.u3No) #game.on #feed{padding-inline:10px;overscroll-behavior-y:contain}
 body.novelUI:not(.u3No) #game.on #feed .bub{max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
 body.novelUI:not(.u3No) #mask:not(.u3Dr) #modal.modal{box-sizing:border-box;max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 22px - env(safe-area-inset-top) - env(safe-area-inset-bottom))!important;overscroll-behavior:contain;scroll-padding-block:56px 24px;overflow-wrap:anywhere}
 body.novelUI:not(.u3No) #mask #modal .meGrid{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))!important}
 body.novelUI:not(.u3No) #mask #modal .stTabs{display:flex;overflow-x:auto;scroll-padding-inline:10px}
 body.novelUI:not(.u3No) #mask #modal .stTabs button{flex:none;min-height:44px}
 body.novelUI:not(.u3No) #mask #modal input[type=text]{max-width:100%;box-sizing:border-box;font-size:16px}
}
@media(max-width:899px){html body.novelUI #mask#mask.on.u3Swap #modal#modal,html body.novelUI #mask#mask.on #modal#modal.mDrag{animation:none!important}html body.novelUI #mask#mask.u3Out #modal#modal *{pointer-events:none!important}}
@media(max-width:899px){
 html body.novelUI:not(.u3No) #mask #modal>.maGrab{width:72px!important;max-width:32%!important;margin-inline:auto!important}
 html body.novelUI:not(.u3No) #mask.mSh #modal>.maGrab{pointer-events:none!important;touch-action:auto!important}
 html body.novelUI:not(.u3No) #mask.mSh #modal:has(>.maGrab)>.mGrab{display:none!important}
 html body.novelUI:not(.u3No) #mask #modal>.xbtn{z-index:5!important}
}
@media(max-width:899px){
 html body.novelUI:not(.u3No){--nv-page:#101725;--nv-panel:#162135;--nv-tile:#1c293d;--nv-line:#304057;--nv-action:#edc586}
 body.novelUI.u3H #u3Home .u3Hero{border:0;box-shadow:none;border-radius:14px}
 #u3Home .u3Sh{background:linear-gradient(0deg,#091120 0%,#091120ce 32%,#09112012 83%),linear-gradient(135deg,#09112099,transparent 45%)}
 #u3Home .u3Ov{border:0;background:none;padding:0;font:700 19px U3Book,serif;text-shadow:0 1px 6px #000}
 #u3Home .u3Tg{letter-spacing:0;color:#f2cc92}
 #u3Home .u3Se h2:before{content:none}
 #u3Home .u3Se h2{font-size:22px}
 #u3Home .u3Se:has(+ .u3Gr)::after{content:'ปัดดูเพิ่มเติม';color:#aebed2;font-size:12px}
 #u3Home .u3Ti{border:0;background:#172236;box-shadow:none;border-radius:12px}
 #u3Home .u3Ti button{border:0;background:none;padding:0;color:#f2cc92}
 #u3Home .u3Ti button:after{content:'  ›'}
 html body.u3H #u3Home .u3Quick{background:#18253a;border:1px solid #35455b;color:#eee9df;border-radius:10px}
 html body.u3H #u3Home .u3Ac .u3Go,html body.u3H #tDock#tDock #tGo{background:#edc586!important;box-shadow:none!important;border:0!important;border-radius:10px!important}
 html body.novelUI.u3H.ttl #tDock#tDock{background:#101725!important;border:1px solid #304057!important;box-shadow:0 4px 20px #060b1580!important}
 html body.novelUI.u3H #tDock#tDock .nav{background:none!important;border:0!important;box-shadow:none!important}
 html body.novelUI.u3H.u3Read #tDock#tDock .row{display:none!important}
 html body.novelUI #mask #modal#modal.modal{background:#101725!important}
 html body.novelUI #mask #modal .m2r{--card:#162135;--w:#1c293d;--line:#304057}
}
@media(max-width:899px) and (prefers-reduced-motion:no-preference){
 html body.novelUI #mask#mask.on #modal#modal{animation-duration:180ms!important}
 html body.novelUI #mask#mask.on #modal#modal.maIn>*{animation-delay:0ms!important;animation-duration:150ms!important}
 html body.u3H:not(.u3Read) #tDock .row{animation:u3DockRise .18s ease-out}
 @keyframes u3DockRise{from{opacity:0;transform:translateY(6px)}}
 #u3Home button:active{transform:scale(.985)}
}
body.novelUI #mask #modal .jInfo{padding:10px 12px;background:#162236;border:1px solid #354963;border-radius:12px;margin:8px 0;font-size:14px;overflow-wrap:anywhere}
body.novelUI #mask #modal .jInfo summary{cursor:pointer;color:#ffda94;font-weight:700;padding:8px 0}
body.novelUI #mask #modal .jInfo i{display:block;height:4px;background:#82a8bf;margin:4px 0 8px}
body.novelUI #mask #modal .jInfo div:first-of-type i{background:#ffda94}
body.novelUI #mask #modal .jInfo label{display:flex;gap:8px;align-items:center;min-height:40px}
body.novelUI #mask #modal .jInfo input{width:20px;height:20px;accent-color:#ffda94}
body.novelUI #mask #modal .jInfo small{display:block;color:#bccbdc;line-height:1.5}
body.novelUI #mask #modal .jLook{display:block;background:none;padding:0;border:0}
body.novelUI #mask #modal .jLook canvas[hidden]{display:none!important}
body.novelUI #mask #modal .jLook canvas{width:96px;height:auto}
body.novelUI #mask #modal .jScene{padding:18px 12px;min-height:64px;box-sizing:border-box;background-size:cover;background-position:center 40%;border-radius:12px;color:#fff4db!important;text-shadow:0 1px 4px #000;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){
 html body #mask.mask,html body #mask.mask #modal#modal,#u3Home *{transition-duration:1ms!important;animation-duration:1ms!important}
 html body.mUI #mask#mask.mSh.on #modal#modal,html body #mask#mask.u3Dr.on #modal#modal,html body:not(.mUI) #mask#mask.on #modal#modal{animation:none!important}}
`;D.head.appendChild(st);D.body.classList.add('novelUI');

// ---------- เมนู ☰ เป็นแผงจากขวา: ดู data-k ของ #modal ----------
try{if(localStorage.getItem('murim_ui3Off')==='1')D.body.classList.add('u3No')}catch(e){}
const mk=$$('mask'),md=$$('modal'),DK=/^t?menu$/;let drT=0; // menu = ในเกม · tmenu = หน้าแรก
function syncDr(){const on=mk.classList.contains('on'),k=md.dataset.k||'';
 const wide=md.classList.contains('mnu2D'); // เมนูคอมแบบ 2 ช่อง (1120px) คงเป็นหน้าต่างกลางจอ
 if(on&&DK.test(k)&&!wide){clearTimeout(drT);if(!mk.classList.contains('u3Dr'))mk.classList.add('u3Dr');return}
 if(on&&(!DK.test(k)||wide)){if(mk.classList.contains('u3Dr'))mk.classList.remove('u3Dr');return}
 if(!on&&mk.classList.contains('u3Dr')&&!mk.classList.contains('u3Out')){clearTimeout(drT);drT=setTimeout(()=>{if(!mk.classList.contains('on')&&mk.classList.contains('u3Dr'))mk.classList.remove('u3Dr')},190)}}
// ---------- ปิดหน้าต่างแบบนุ่ม: เมนูเลื่อนกลับไปทางขวา · แผงล่างเลื่อนลง · หน้าต่างกลางจอจางออก (200ms) ----------
let wasOn=false,oT=0,oA=[],dragT=0; // dragT: late.js ลากแผงลงจนปิดเอง (ใส่ .mOut) → ไม่เล่นซ้ำ
function outStop(){clearTimeout(oT);oA.forEach(a=>{try{a.cancel()}catch(e){}});oA=[];mk.classList.remove('u3Out','u3Sh')}
function out(){const on=mk.classList.contains('on');if(md.classList.contains('mOut'))dragT=Date.now();
 if(on){if(mk.classList.contains('u3Out'))outStop();wasOn=true;return}
 if(!wasOn)return;wasOn=false;if(Date.now()-dragT<400||RM()||D.body.classList.contains('u3No'))return;
 const dr=mk.classList.contains('u3Dr'),sh=!dr&&mk.classList.contains('mSh')&&D.body.classList.contains('mUI');
 outStop();mk.classList.add('u3Out');if(sh)mk.classList.add('u3Sh');if(dr){clearTimeout(drT)}
 const to=dr?'translateX(104%)':sh?'translateY(105%)':'translateY(8px) scale(.98)';
 try{oA.push(md.animate([{transform:'none',opacity:1},{transform:to,opacity:dr||sh?1:0}],{duration:200,easing:OUT,fill:'forwards'}));
  oA.push(mk.animate([{opacity:1},{opacity:0}],{duration:200,easing:OUT,fill:'forwards'}))}catch(e){}
 oT=setTimeout(()=>{outStop();if(!mk.classList.contains('on'))mk.classList.remove('u3Dr')},210)}
// Ignore late book/guide loads after another screen or dialog has won.
let panelRequest=0;
for(const name of ['openBook','openGuide','openCodex']){
 const open=window[name];
 if(typeof open!=='function'||typeof window.wLoad!=='function')continue;
 window[name]=function(...args){
  if(!matchMedia('(max-width:899px)').matches||D.body.classList.contains('u3No'))return open.apply(this,args);
  const id=++panelRequest,seq=window._mSeq,page=D.querySelector('.screen.on');
  const current=()=>id===panelRequest&&seq===window._mSeq&&page===D.querySelector('.screen.on');
  const wait=setTimeout(()=>{if(current())window.toast?.('กำลังโหลดข้อมูล…')},450);
  return Promise.all(['sky','soul','mw'].map(n=>window.wLoad(n))).then(()=>{
   clearTimeout(wait);if(current())return open.apply(this,args)
  },()=>{clearTimeout(wait);if(current())window.toast?.('โหลดไม่สำเร็จ ลองเปิดอีกครั้ง')})
 }
}
if(mk&&md){let lastKey=null;const ob=new MutationObserver(()=>{const active=mk.classList.contains("on"),key=md.dataset.k||"";if(!active){if(mk.classList.contains("u3Swap"))mk.classList.remove("u3Swap")}else if((lastKey!==null&&key!==lastKey)||mk.classList.contains("u3Out"))mk.classList.add("u3Swap");lastKey=active?key:null;out();syncDr()});ob.observe(md,{attributes:true,attributeFilter:['data-k','class']});ob.observe(mk,{attributes:true,attributeFilter:['class']})}

// ---------- หน้าแรกตามร่าง (featured.js + ui.js home ของร่าง) ----------
const S3=[
 {img:'wuxia',tag:'โลกแนะนำ',l:'ยุทธภพ',h:'ชีวิตนี้ จะถือกำเนิดในโลกไหน?',d:'เริ่มจากคนธรรมดา แล้วเลือกว่าจะให้ยุทธภพจดจำคุณแบบไหน',k:'murim'},
 {img:'rewind',tag:'เรื่องที่น่าลอง',l:'ผู้ย้อนกาล',h:'ถ้าย้อนกลับไปอายุ 15?',d:'คุณจำทุกอย่างได้ คราวนี้จะช่วยเพื่อนให้รอดได้ไหม',k:'loop'},
 {img:'story',tag:'จากชุมชน',l:'โลกของผู้เล่น',h:'ถ้าคุณเป็นคนเขียนกฎของโลก?',d:'ลองเล่นโลกของคนอื่น หรือสร้างเรื่องที่คุณอยากเข้าไปอยู่เอง',k:'pv'}];
const ART=n=>`url('/art/ui3/${n}.webp')`;
let cur=0,auto=false,aT=0;
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const call=(f,...a)=>{try{if(typeof window[f]==='function'){window[f](...a);return true}}catch(e){console.error('ui3',f,e)}return false};
function resumeMobile(){const b=D.getElementById("tCont");return matchMedia("(max-width:899px)").matches&&b&&b.style.display!=="none"&&b.onclick?b:null}
const hasSave=()=>!!resumeMobile()||!!D.querySelector('#contBox [onclick^="loadGame"]');
function pickWorld(k){if(k==='pv'){if(window._pv&&_pv.home)_pv.home();else toast('โลกของผู้เล่นยังโหลดไม่เสร็จ ลองอีกครั้ง');return}call('wpSel',k)}
function toWorlds(){const x=D.querySelector('#title>.box.opts');if(x)x.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'})}
function birth(){const c=resumeMobile()||D.querySelector('#contBox [onclick^="loadGame"]');if(c){c.click();return}const s=S3[cur];if(s.k==='pv'){pickWorld(s.k);return}call('wpSel',s.k);const g=$$('tGo');if(g)setTimeout(()=>g.click(),40)}
function paint(animate){const r=$$('u3Home');if(!r)return;const s=S3[cur];const bk=r.querySelector('.u3Bk'),nx=ART(s.img);
 if(bk.dataset.art!==s.img){
 bk.dataset.art=s.img;const old=bk.style.backgroundImage;
 bk.style.backgroundImage=nx;
 if(animate&&!RM()&&old){
  r.querySelector('.u3Fade')?.remove();
  const layer=D.createElement('div');layer.className='u3Bk u3Fade';layer.style.backgroundImage=old;bk.after(layer);
  const fade=layer.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out'});
  fade.onfinish=()=>layer.remove()
 }
}
 const set=(q,t)=>{const e=r.querySelector(q);if(e&&e.textContent!==t)e.textContent=t};
 set('.u3Tg',s.tag+' · '+s.l);set('.u3Tt',s.h);set('.u3Ds',s.d);
 set('.u3P.u3Go',hasSave()?'เล่นต่อ':(s.k==='pv'?'เปิดโลกชุมชน':'เริ่มชีวิตใน'+s.l));set('.u3S',s.k==='pv'?(hasSave()?'ดูโลกชุมชน':'เลือกโลกอื่น'):'ดูโลกนี้');
 r.querySelectorAll('.u3Dt').forEach((n,i)=>{const v=i===cur?'true':'false';if(n.getAttribute('aria-pressed')!==v)n.setAttribute('aria-pressed',v)});
 const cy=r.querySelector('.u3Cy');set('.u3Cy',auto?'หยุดภาพอัตโนมัติ':'เล่นภาพอัตโนมัติ');cy.setAttribute('aria-pressed',auto?'true':'false');
 if(animate&&!RM()){const c=r.querySelector('.u3Cp');c.getAnimations().forEach(a=>a.cancel());c.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'})}}
function sched(){clearTimeout(aT);if(!auto||D.hidden)return;aT=setTimeout(()=>{if(D.body.classList.contains('u3H')&&!mk?.classList.contains('on')&&D.querySelector('.u3Hero')?.getBoundingClientRect().bottom>0){cur=(cur+1)%S3.length;paint(true)}sched()},7000)}
function go(i){cur=(i+S3.length)%S3.length;paint(true);sched()}
const tile=(img,h,p,b,f)=>`<div class="u3Ti"><div class="u3Im" style="background-image:${ART(img)}"></div><h3>${h}</h3><p>${p}</p><button type="button" data-f="${f}">${b}</button></div>`;
const ACT={loop:()=>{call('wpSel','loop');toWorlds()},daily:()=>call('goDaily'),pv:()=>pickWorld('pv'),book:()=>call('openBook'),online:()=>call('openOnline'),wb:()=>call('wbOpen'),guild:()=>{if(!call('openGuild'))toast('กำลังโหลด ลองอีกครั้ง')},
 menu:()=>call('openTitleMenu'),home:()=>{const t=$$('title');try{(D.scrollingElement||D.documentElement).scrollTo({top:0,behavior:RM()?'auto':'smooth'});t.scrollTo&&t.scrollTo({top:0})}catch(e){}},worlds:toWorlds,
 shop:()=>{const b=[...D.querySelectorAll('#frTopR button')].find(x=>/ร้านค้า/.test(x.textContent));if(b)b.click()},board:()=>{const b=$$('bdBtn');if(b)b.click()},make:()=>{if(window._pv&&_pv.make)_pv.make();else pickWorld('pv')}};
function build(){const T=$$('title');if(!T||$$('u3Home'))return;
 const r=D.createElement('section');r.id='u3Home';r.setAttribute('aria-label','หน้าหลัก');
 r.innerHTML=`<div class="u3Hero"><div class="u3Bk" style="background-image:${ART('wuxia')}"></div><div class="u3Sh"></div><div class="u3In"><span class="u3Ov">1 ใน นวนิยาย</span>
 <div class="u3Cp" aria-live="polite"><div class="u3Tg"></div><h1 class="u3Tt"></h1><p class="u3Ds"></p></div>
 <div class="u3Ac"><button type="button" class="u3P u3Go"></button><button type="button" class="u3S"></button></div></div></div>
 <div class="u3Ct"><div><button type="button" class="u3Ar" aria-label="ภาพก่อนหน้า">‹</button>${S3.map((s,i)=>`<button type="button" class="u3Dt" aria-label="${s.l}"><i></i></button>`).join('')}<button type="button" class="u3Ar" aria-label="ภาพถัดไป">›</button></div><button type="button" class="u3Cy" aria-pressed="false"></button></div>
 <button class="u3Quick" type="button" data-f="worlds">เลือกโลกทั้งหมด ↓</button>
 <div class="u3Se"><h2>เรื่องที่น่าลอง</h2></div>
 <div class="u3Gr">${tile('rewind','ผู้ย้อนกาล','กลับไปอายุ 15 พร้อมความทรงจำเดิม','อ่านเรื่องนี้','loop')}${tile('story','ชะตาประจำวัน','ลองเริ่มจากโจทย์เดียวกับคนอื่น','ดูโจทย์วันนี้','daily')}${tile('magic','โลกของผู้เล่น','เล่นโลกคนอื่น หรือเขียนกฎของคุณเอง','เปิดโลกชุมชน','pv')}</div>
 <div class="u3Ch"><button type="button" data-f="book">สมุดตำนาน</button><button type="button" data-f="wb">ทำเนียบ</button><button type="button" data-f="guild">กลุ่มผู้เล่น</button><button type="button" data-f="board">กระดาน</button></div>
 <div class="u3Se u3Wh"><h2>เลือกโลก</h2></div>`;
 T.insertAdjacentElement('afterbegin',r);
 const ar=r.querySelectorAll('.u3Ar');ar[0].onclick=()=>go(cur-1);ar[1].onclick=()=>go(cur+1);r.querySelectorAll('.u3Dt').forEach((x,i)=>x.onclick=()=>go(i));
 r.querySelector('.u3Cy').onclick=()=>{auto=!auto;paint(false);sched()};
 r.querySelector('.u3Go').onclick=birth;r.querySelector('.u3S').onclick=()=>{const s=S3[cur];if(s.k==='pv'&&hasSave()){pickWorld('pv');return}if(s.k!=='pv')pickWorld(s.k);toWorlds()};
 r.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b&&ACT[b.dataset.f])ACT[b.dataset.f]()});
 const h=r.querySelector('.u3Hero');let x0=null,y0=0;h.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY},{passive:true});
 h.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)go(cur+(dx<0?1:-1))},{passive:true});
 paint(false)}
const NAV=[['⌂','หน้าหลัก','home'],['✦','โลก','worlds'],['▤','ชีวิต','book'],['◉','ออนไลน์','online'],['☰','เมนู','menu']];
const RAIL=[['⌂','หน้าหลัก','home'],['✦','โลก','worlds'],['☀','ชะตาวันนี้','daily'],['▤','สมุดตำนาน','book'],['✎','สร้างโลก','make'],['◉','ออนไลน์','online'],['◆','ร้านค้า','shop'],['☰','เมนู','menu']];
const navBtn=(a,cur)=>`<button type="button" data-f="${a[2]}"${a[2]===cur?' aria-current="page"':''}><i aria-hidden="true">${a[0]}</i>${a[0]&&D.body?'':''}<span>${a[1]}</span></button>`;
function buildNav(){ /* แถบล่างมือถือ: บอสขอใช้ปุ่มเดิม (#tDock .nav) → ไม่สร้าง #u3Dock */
 if(!$$('u3Cta')){const c=D.createElement('div');c.id='u3Cta';c.innerHTML='<span></span><button type="button">เกิด</button>';c.querySelector('button').onclick=()=>{const g=$$('tGo');if(g)g.click()};D.body.appendChild(c)}
 const td=null;if(td&&!$$('u3Dock')){const n=D.createElement('nav');n.id='u3Dock';n.setAttribute('aria-label','เมนูหลัก');n.innerHTML=NAV.map(a=>navBtn(a,'home')).join('');n.onclick=e=>{const b=e.target.closest('[data-f]');if(b)ACT[b.dataset.f]()};td.appendChild(n)}
 if(!$$('u3Rail')){const n=D.createElement('nav');n.id='u3Rail';n.setAttribute('aria-label','เมนูหลัก');n.innerHTML='<b>1 ใน นวนิยาย</b>'+RAIL.map(a=>navBtn(a,'home')).join('');n.onclick=e=>{const b=e.target.closest('[data-f]');if(b)ACT[b.dataset.f]()};D.body.appendChild(n)}}
// #title เป็น flex ที่ระบบอื่นตั้ง order ให้ลูก (บางตัว !important) → ตั้งแบบ inline important ให้หน้าแรกตามร่างอยู่บนสุด ตามด้วยกล่องเลือกโลก
let picker=null;
const watchPicker=window.IntersectionObserver&&new IntersectionObserver(entries=>{
 for(const e of entries)if(e.target===picker)D.body.classList.toggle('u3Read',!e.isIntersecting&&e.boundingClientRect.top>0)
});
function trackPicker(){if(picker?.isConnected)return;
 const next=D.querySelector('#title>.box.opts');
 if(!watchPicker||next===picker)return;
 watchPicker.disconnect();picker=next;
 if(next)watchPicker.observe(next);else D.body.classList.remove('u3Read')
}
D.addEventListener('visibilitychange',sched);
function ordFix(){trackPicker();const r=$$('u3Home'),x=D.querySelector('#title>.box.opts');if(r&&r.style.getPropertyValue('order')!=='-50')r.style.setProperty('order','-50','important');if(x&&x.style.getPropertyValue('order')!=='-40')x.style.setProperty('order','-40','important')}
function tick(){const T=$$('title'),on=!!(T&&T.classList.contains('on'))&&!D.body.classList.contains('u3No');
 if(D.body.classList.contains('u3H')!==on)D.body.classList.toggle('u3H',on);
 if(on){build();buildNav();ordFix();const g0=$$('tGo'),cs=$$('u3Cta')&&$$('u3Cta').firstChild;if(g0&&cs){const t='โลกที่เลือก: '+g0.textContent.replace(/^\W*เกิด(ใน)?\s*/,'').trim();if(cs.textContent!==t)cs.textContent=t}const r=$$('u3Home');if(r){const g=r.querySelector('.u3Go'),t=hasSave()?'เล่นต่อ':null;if(t&&g.textContent!==t)paint(false);else if(!t&&g.textContent==="เล่นต่อ")paint(false)}}}
setInterval(()=>{if(D.hidden)return;try{tick()}catch(e){console.error('ui3 tick',e)}},500);try{tick()}catch(e){}


// UI3 character journal
function journal(){
 if(!mk.classList.contains('on')||!S)return;
 const k=md.dataset.k;
 if(k==='choice'){
  const h=md.querySelector('h3');
  if(!h||h.classList.contains('jScene'))return;
  const t=h.textContent;
  const art=/ป่า|เขา|สำนัก|ดาบ|ยุทธ์/.test(t)?'wuxia':/คืน|ฝน|ตาย|เงา/.test(t)?'rewind':S.mw?'story':S.xian?'magic':'wuxia';
  h.classList.add('jScene');
  h.style.backgroundImage='linear-gradient(90deg,#081426ef,#08142699 65%,#08142622),'+ART(art);
  return
 }
 if(k!=='me'||md.querySelector('.jInfo'))return;
 const hero=md.querySelector('.meHero');if(!hero)return;
 const box=D.createElement('section');box.className='jInfo';hero.after(box);
 const list=peers.filter(p=>p.alive&&Number.isFinite(peerPow(p))).map(p=>[p.name,Math.round(peerPow(p))]).sort((a,b)=>b[1]-a[1]);
 const power=Math.round(myPow()),f=n=>n.toLocaleString('th-TH'),best=Math.max(power,list[0]?.[1]||0,1);
 if(!S.mw&&!S.beastMode&&list.length&&Number.isFinite(power)){
  const a=D.createElement('details');box.append(a);
  const title=D.createElement('summary');a.append(title);
  title.textContent='พลังต่อสู้ '+f(power)+' · อันดับ '+(1+list.filter(x=>x[1]>power).length)+' จาก '+(list.length+1);
  for(const [name,v] of [['คุณ',power],...list]){
   const row=D.createElement('div');row.textContent=name+'  ·  '+f(v);a.append(row);
   const bar=D.createElement('i');bar.style.width=(100*v/best)+'%';row.append(bar)
  }
  const note=D.createElement('small');note.textContent='เทียบกับคนรุ่นเดียวกันที่ยังมีชีวิต พลังพื้นฐานก่อนสุ่มผลและโบนัสเฉพาะการต่อสู้';a.append(note)
 }
 const label=D.createElement('label'),check=D.createElement('input');check.type='checkbox';check.checked=!LS.get('murim_mgyOff',0);
 check.onchange=()=>LS.set('murim_mgyOff',check.checked?0:1);
 label.append(check,' มินิเกมสุ่มประจำปี');box.append(label);
 const tip=D.createElement('small');tip.textContent='ปิดได้ ยังเล่นมินิเกมที่เลือกเองได้ตามปกติ';box.append(tip);
 const orig=$('meCv'),o=meLook();
 if(!orig||o.beast||o.age<12||o.old||o.hat||o.arm||S.mw||S.beastMode)return;
 const cv=D.createElement('canvas');cv.width=48;cv.height=60;
 const g=cv.getContext('2d'),r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const ink='#101322',gold='#ffda87',hair=o.hair,skin=o.skin,cloth=o.robe,trim=o.trim||gold;
 r(0,0,48,60,'#263653');r(0,20,48,20,'#586988');r(0,29,48,14,'#c28b79');
 for(let y=-7;y<=7;y++){const w=Math.floor(Math.sqrt(49-y*y));r(37-w,14+y,w*2,1,'#ffe1a1')}
 for(let x=0;x<48;x++){r(x,Math.floor(31+6*Math.sin(x*.21)),1,30,'#313956');r(x,Math.floor(39+4*Math.sin(x*.35)),1,24,'#172135')}
 r(11,56,26,2,'#0b1122');
 for(const x of [17,25]){r(x,43,6,13,ink);r(x+1,45,4,8,'#384056');r(x,52,6,1,trim);r(x-1,55,8,2,ink)}
 r(14,12,20,24,ink);r(15,11,18,21,hair);
 if(o.g==='หญิง'||o.hs%2){r(12,18,4,21,hair);r(32,18,4,21,hair)}
 r(19,22,10,6,skin);
 for(let y=0;y<22;y++){
  const x=16-Math.floor(y/6);r(x-1,25+y,50-2*x,1,ink);r(x,25+y,48-2*x,1,cloth);r(x,25+y,3,1,'#10132966');r(46-x,25+y,2,1,trim)
 }
 for(let i=0;i<9;i++){r(17+i,25+i,3,1,'#eee1c2');r(28-i,25+i,3,1,trim)}
 for(const x of [10,31]){r(x,29,7,13,ink);r(x+1,28,5,12,cloth);r(x+1,38,5,2,trim);r(x+2,41,3,3,skin)}
 r(15,34,18,4,ink);r(15,35,18,1,gold);r(22,34,4,4,gold);r(23,35,2,2,'#388a87');r(26,38,2,9,trim);r(27,45,2,3,gold);
 r(14,9,20,11,ink);r(16,8,16,15,hair);r(18,6,12,3,hair);r(20,3,7,4,hair);r(19,6,10,1,gold);
 r(16,15,16,7,skin);r(18,21,12,3,skin);r(20,24,8,1,skin);
 r(16,15,2,6,'#9d514844');r(15,13,3,6,hair);r(30,13,3,6,hair);
 for(let j=0;j<4;j++){r(18+3*j,13,2,1+(o.hs+j*3)%5,hair);r(17+3*j,10,2,1,'#ffffff44')}
 for(const x of [19,26]){r(x,17,3,1,ink);r(x,18,2,3,ink);r(x,18,1,1,'#fff');r(x,20,2,1,'#596887')}
 r(23,22,2,1,'#9c5751');if(o.beard)r(21,24,6,2,hair);
 const b=D.createElement('button');b.type='button';b.className='jLook';b.setAttribute('aria-label','สลับภาพเดิมและภาพพิกเซล');orig.before(b);b.append(cv,orig);orig.hidden=true;
 b.onclick=()=>{orig.hidden=!orig.hidden;cv.hidden=!orig.hidden}
}
if(md)new MutationObserver(()=>{try{journal()}catch(e){console.error('journal',e)}}).observe(md,{childList:true,attributes:true,attributeFilter:['data-k']});
window._ui3={go,build,tick,S3};
})()}catch(e){console.error('ui3',e)}
try{wReady('ui3')}catch(e){}

;if(new URLSearchParams(location.search).get('reader')!=='0'){
// Optional reading layout. Existing screens and game actions keep ownership of their state.
(()=>{
 const D=document,root=D.documentElement,$=id=>D.getElementById(id);
 if($('readerSkin'))return;
 const skin=D.createElement('style');skin.id='readerSkin';
 skin.textContent=`
 @layer novelReader {
 html.reader{--paper:#141526;--pad:#1e2036;--rule:#34375a;--type:#f1ebdd;--dim:#d9d3c6;--quiet:#a9a6b8;--sun:#e8b54a;color-scheme:dark}
 html.reader body,html.reader :is(#title,#birth,#game,#end).on{background:var(--paper)!important;color:var(--type)!important}
 html.reader :is(#u3Home,#birth,#game,#modal,#end,#wPick,#tDock,#mwB,#fnB){font-family:U3Thai,sans-serif!important}
 html.reader button:focus-visible{outline:2px solid var(--sun)!important;outline-offset:2px}
 #readerSwitch{font:600 13px U3Thai,sans-serif!important;display:flex;align-items:center;justify-content:center;gap:6px;color:#e8b54a!important;background:#141526!important;border:1px solid #34375a!important;min-height:44px;border-radius:10px!important;white-space:nowrap;padding:4px 10px!important;box-shadow:none!important;cursor:pointer}
 #readerSwitch svg{height:16px;width:16px;fill:currentColor}
 html.reader :is(#tTop,#tTop button,#frTopR button,#tDock,#tDock .nav,#game .ctrl,#game .box.top,#game .dk-panel,#game .dkFn,#game .dkChar,#birth .hcard,#birth .brow,#modal,#modal .meHero,#modal .jInfo,#modal .inkPast,#end .box,#end .rec,#wPick,#modal .box,#modal .opt,#modal .meHead,#mwB .mbT,#fnB .fgBar,#isS .box){background:var(--pad)!important;color:var(--type)!important;border:1px solid var(--rule)!important;border-radius:14px!important;box-shadow:none!important;border-image:none!important}
 html.reader :is(#title,#modal,#game,#birth,#end,#mwB,#fnB,#isS) :is(.gbtn,.cb,.tab,.tag2,.pbtn,.opt,.box){box-shadow:none!important;text-shadow:none!important}
 html.reader :is(#title,#modal,#game,#birth,#end,#mwB,#fnB,#isS) :is(.gbtn,.cb,.tab,.opt,.pbtn){border-radius:10px!important}
 html.reader :is(#title,#birth,#end,#modal,#game,#mwB,#fnB,#isS) :is(h2,h3,h4,#modal .meSec,#gName,.dk-name){color:var(--type)!important;text-shadow:none!important;letter-spacing:0!important}
 html.reader :is(#title,#birth,#end,#modal,#game,#mwB,#fnB,#isS) :is(.gbtn:not(.on,.bad,.red,.danger),.tab:not(.on)){background:var(--pad)!important;border:1px solid var(--rule)!important;color:var(--dim)!important}
 html.reader :is(#u3Home .u3Go,#tGo,#tCont,#startBtn,#pauseBtn,#end .pbtn,#game .dkTabs .on,#modal .tab.on,#modal .gbtn.on,#mwB .mbStB button.on,#fnB .fgBar .pbtn){background:var(--sun)!important;color:var(--paper)!important;box-shadow:none!important;border:0!important;text-shadow:none!important;border-radius:10px!important}
 html.reader :is(#tGo,#tCont,#pauseBtn,#startBtn) :is(small,.cbL,#pauseBtn .uxPb){color:var(--paper)!important;opacity:1!important}
 html.reader #tTop{border:none!important;background:none!important}
 html.reader #title>#u3Home{padding:12px 16px 0!important}
 html.reader #u3Home .u3Hero{border:1px solid var(--rule)!important;border-radius:14px!important;box-shadow:none!important;min-height:320px!important}
 html.reader #u3Home .u3Tt{font:700 clamp(24px,3.3vw,40px)/1.32 U3Book,U3Thai,serif!important;text-wrap:balance;color:var(--type)!important}
 html.reader #u3Home .u3Ds{max-width:39ch;line-height:1.6!important;color:var(--type)!important}
 html.reader #u3Home .u3Ov{font:700 20px U3Book,U3Thai,serif!important;color:var(--type)!important}
 html.reader #u3Home .u3Tg,html.reader #u3Home .u3Ti button{color:var(--sun)!important}
 html.reader #u3Home .u3S,html.reader #u3Home .u3Quick,html.reader #u3Home .u3Ch button{background:var(--pad)!important;color:var(--type)!important;border:1px solid var(--rule)!important;min-height:44px;border-radius:10px!important}
 html.reader #u3Home .u3Se{margin:24px 0 10px!important}
 html.reader #u3Home .u3Se h2{font-size:21px!important}
 html.reader #u3Home .u3Se h2:before,html.reader #modal .meSec:before{content:'◆';color:var(--sun);font-size:11px;vertical-align:middle;margin-right:9px}
 html.reader #u3Home .u3Ti{background:var(--pad)!important;border:1px solid var(--rule)!important;border-radius:14px!important;box-shadow:none!important;overflow:hidden!important}
 html.reader #u3Home .u3Ti h3{font-size:18px!important}
 html.reader #u3Home .u3Ti p{color:var(--dim)!important;font-size:14px!important}
 html.reader #u3Home .u3Ti button:after{content:'  →'}
 html.reader #tDock .nav{border:none!important;border-radius:12px!important}
 html.reader #title>.opts{scroll-margin-top:72px!important}
 html.reader #wPick{padding:14px!important;box-sizing:border-box!important}
 html.reader #wPick :is(.wcT,#wPick .wpC){gap:8px!important;display:flex!important;flex-wrap:wrap!important;overflow:visible!important;width:100%!important;margin:8px 0!important;padding:0!important;box-sizing:border-box!important;height:auto!important;max-height:none!important}
 html.reader #wPick :is(.wcT,#wPick .wpC) button{border:1px solid var(--rule)!important;background:var(--paper)!important;color:var(--dim)!important;min-width:0!important;white-space:normal!important;min-height:44px!important;height:auto!important;box-shadow:none!important;border-radius:10px!important;font:600 14px/1.4 U3Thai,sans-serif!important;padding:8px 6px!important;text-shadow:none!important;flex:1 1 100px!important}
 html.reader #wPick :is(.wcT,#wPick .wpC) button.on{border-color:var(--sun)!important;color:var(--sun)!important}
 html.reader #wPick .wpS{gap:12px!important;padding:4px 0 8px!important;margin:0!important;width:100%!important;box-sizing:border-box!important}
 html.reader #wPick .wc{border-radius:12px!important;box-shadow:none!important;transform:none!important;border:2px solid var(--rule)!important;opacity:1!important}
 html.reader #wPick .wc.on{border-color:var(--sun)!important;outline:none!important}
 html.reader #wPick .uxTick{background:var(--sun)!important;color:var(--paper)!important;border:none!important;box-shadow:none!important}
 html.reader #wPick .hcRow{background:var(--paper)!important;border:1px solid var(--rule)!important;margin-top:10px!important;border-radius:10px!important}
 html.reader #wPick .uxGo{height:auto!important;flex-wrap:wrap!important;gap:8px!important}
 html.reader #wPick .uxGo button{min-height:44px!important}
 html.reader #birth .hcard{padding:16px!important}
 html.reader #birth>.brow{padding:10px!important;gap:8px!important}
 html.reader #birth>.brow button{min-width:0!important;min-height:48px!important;height:auto!important;white-space:normal!important}
 html.reader #birth .hcard>.row1{gap:16px!important;align-items:center!important}
 html.reader #game #feed{background:var(--paper)!important;border:none!important;box-shadow:none!important;scroll-padding-block:16px;overscroll-behavior:contain}
 html.reader #game #feed>.bub{font:400 16px/1.7 U3Thai,sans-serif!important;letter-spacing:0!important;padding:6px 10px!important;margin:2px 0!important;box-sizing:border-box!important;border:0!important;box-shadow:none!important;max-width:100%!important;overflow-wrap:anywhere!important;text-shadow:none!important}
 html.reader #feed>.bub:not(.bad,.epic,.myth,.good,.rare){color:var(--dim)!important;background:transparent!important}
 html.reader #game #feed>.yr{font:700 18px/1.55 U3Book,U3Thai,serif!important;color:var(--sun)!important;text-shadow:none!important}
 html.reader #game #sceneBox{border-radius:12px!important;overflow:hidden!important;box-shadow:none!important}
 html.reader #game .ctrl{box-sizing:border-box!important}
 html.reader #game .ctrl .cb:not(#pauseBtn,.on){background:transparent!important;color:var(--dim)!important;border:0!important}
 html.reader #modal{box-sizing:border-box!important;overscroll-behavior:contain;max-height:calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom))!important}
 html.reader #modal :is(.meHero,.inkPast,.jInfo,.box,.opt){background:var(--paper)!important;border-radius:10px!important;overflow-wrap:anywhere}
 html.reader #modal .opt{padding:13px 16px!important;min-height:48px!important;text-align:start!important}
 html.reader #modal .opt small{font:400 14px/1.55 U3Thai,sans-serif!important;color:var(--dim)!important}
 html.reader #modal .meHead{border:0!important;border-bottom:1px solid var(--rule)!important;border-radius:0!important}
 html.reader #modal .meGrid{gap:0!important;background:var(--paper)!important;border-radius:10px!important;padding:4px 12px!important}
 html.reader #modal .meRow{padding:10px 0!important;gap:12px!important;background:none!important;border-radius:0!important;border:0!important;border-bottom:1px solid var(--rule)!important}
 html.reader #modal .meRow:last-child{border:none!important}
 html.reader #modal .meSec{font-size:16px!important;margin:18px 0 8px!important}
 html.reader #modal .meRow .v{color:var(--type)!important}
 html.reader #modal .meRow .k{color:var(--quiet)!important}
 html.reader #modal .xbtn{background:var(--paper)!important;color:var(--type)!important;border:1px solid var(--rule)!important;box-shadow:none!important}
 html.reader #modal .m2r{background:var(--pad)!important}
 html.reader #modal .gdTip{background:var(--paper)!important;border:1px solid var(--rule)!important;color:var(--dim)!important}
 html.reader #end{padding-bottom:calc(96px + env(safe-area-inset-bottom))!important}
 html.reader #end .rec{padding:16px!important}
 @media(hover:hover){html.reader :is(#modal .opt,#u3Home .u3Ti,#wPick .wc,#game .cb):hover{border-color:var(--sun)!important}}
 @media(min-width:961px){
 html.reader.readerHero #u3Cta{display:none!important}
 html.reader #u3Home .u3Hero{height:clamp(350px,43vh,460px)!important}
 html.reader #u3Home .u3In{padding:32px!important}
 html.reader #u3Home .u3Gr{gap:16px!important}
 html.reader #u3Home .u3Im{height:clamp(110px,15vh,170px)!important}
 html.reader #game .dk-panel{padding:14px!important}
 html.reader #deskC #feed{padding-inline:clamp(8px,2vw,42px)!important}
 html.reader #deskC #sceneBox{height:clamp(150px,25vh,280px)!important;max-height:28vh!important}
 html.reader #deskC #feed .bub{font-size:17px!important;line-height:1.8!important}
 html.reader #modal[data-k=me]{width:min(760px,90vw)!important;max-width:760px!important}
 html.reader #modal .meGrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;column-gap:20px!important}
 }
 @media(max-width:960px){
 html.reader #u3Home .u3Gr{display:grid!important;grid-template-columns:1fr!important;overflow:visible!important;padding:0!important;margin:0!important;gap:10px!important;width:100%!important}
 html.reader #u3Home .u3Se:after{content:none!important}
 html.reader #u3Home .u3Ti{display:grid!important;grid-template-columns:30% 1fr!important;grid-template-rows:auto auto auto!important;gap:2px 12px!important;min-height:112px!important;width:100%!important;min-width:0!important;padding:0!important;box-sizing:border-box!important}
 html.reader #u3Home .u3Ti .u3Im{grid-area:1/1/4/2!important;height:100%!important;width:100%!important;min-height:100%!important;margin:0!important;border-radius:0!important;background-position:center!important}
 html.reader #u3Home .u3Ti :is(h3,p,button){text-align:left!important;margin:0!important;padding:0 10px 0 0!important;min-height:0!important;line-height:1.45!important}
 html.reader #u3Home .u3Ti h3{padding-top:12px!important}
 html.reader #u3Home .u3Ti button{min-height:40px!important;justify-self:stretch!important}
 html.reader #u3Home .u3Quick{display:block!important}
 html.reader #title>.box.opts{width:calc(100% - 24px)!important;margin:0 auto!important}
 html.reader #wPick{padding:10px!important}
 html.reader #wPick .wcT button{flex:1 1 43%!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:5px!important}
 html.reader #wPick .wcT button small{display:none!important}
 html.reader #wPick .wpC button{flex:1 1 28%!important}
 html.reader #wPick .wpS{display:flex!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;scroll-padding-inline:0!important;gap:10px!important}
 html.reader #wPick .wpS .wc{min-width:100%!important;width:100%!important;flex:0 0 100%!important;box-sizing:border-box!important;scroll-snap-align:start!important;height:auto!important;min-height:166px!important}
 html.reader #wPick .wDots{display:flex!important;justify-content:center;gap:6px}
 html.reader #tDock{bottom:calc(8px + env(safe-area-inset-bottom))!important;left:10px!important;right:10px!important;width:auto!important;max-width:none!important;padding:6px!important;transform:none!important}
 html.reader #tDock .nav{padding:0!important}
 html.reader #tDock .row{margin:0 0 6px!important}
 html.reader #tDock .nav button{min-width:0!important;padding:0!important}
 html.reader #birth{padding-bottom:calc(198px + env(safe-area-inset-bottom))!important}
 html.reader #birth>.brow{bottom:env(safe-area-inset-bottom)!important}
 html.reader #game:has(#q5W .gq) #uxGoal{display:none!important}
 html.reader #game>.top:has(#uxRw.on){padding-bottom:36px!important;height:auto!important;max-height:none!important}
 html.reader #game #uxRw.on{display:inline-flex!important;align-items:center!important;color:var(--sun)!important;position:absolute!important;inset:auto 10px 5px auto!important;width:auto!important;max-width:46%!important;background:var(--paper)!important;line-height:22px!important;font-size:12px!important}
 html.reader #game #feed{padding:6px 0 12px!important}
 html.reader #game .ctrl .crow{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;align-items:center!important;gap:4px!important;height:auto!important;min-height:60px!important;padding:4px!important}
 html.reader #game .ctrl .crow>.cb{grid-area:auto!important;width:100%!important;min-width:0!important;margin:0!important;height:54px!important;max-width:none!important;position:relative!important;inset:auto!important;transform:none!important;flex:none!important;order:1!important}
 html.reader #game .ctrl .crow .cbL{font-size:12px!important;line-height:1.35!important;max-width:none!important}
 html.reader #game .ctrl .crow>#pauseBtn{order:3!important}
 html.reader #game .ctrl .crow>#menuBtn{order:5!important}
 html.reader #game .ctrl .crow>#readerMore{order:4!important;display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:3px!important;font:500 13px U3Thai,sans-serif!important}
 html.reader #game .ctrl .crow>#readerMore b{font-size:18px;line-height:1;color:var(--sun)}
 html.reader #game .ctrl .crow>.cb:not(#bagBtn,#mFoc,#pauseBtn,#menuBtn,#readerMore){order:0!important}
 html.reader #game .ctrl:not(.readerOpen) .crow>.cb:not(#bagBtn,#mFoc,#pauseBtn,#menuBtn,#readerMore){display:none!important}
 html.reader #game .ctrl .crow>:is(#bagBtn,#mFoc,#pauseBtn,#menuBtn){display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important}
 html.reader #game .ctrl.readerOpen{flex-shrink:0!important;height:auto!important;max-height:48dvh!important;overflow-y:auto!important}
 html.reader #game .ctrl.readerOpen .crow>#bagBtn{grid-column-start:1!important}
 html.reader #game .ctrl.readerOpen .crow>#mFoc{order:2!important}
 html.reader #modal:not([data-k=menu]){max-width:100%!important}
 }
 @media(max-width:370px){
 html.reader #u3Home .u3Tt{font-size:22px!important}
 html.reader #u3Home .u3In{padding:12px!important}
 html.reader #u3Home .u3Ac{gap:6px!important}
 html.reader #u3Home .u3Ac button{font-size:14px!important;padding-inline:6px!important}
 html.reader #wPick :is(.wpC,#wPick .wcT) button{font-size:13px!important}
 html.reader #tDock .nav button{font-size:11px!important}
 }
 @media(prefers-reduced-motion:no-preference){
 html.reader :is(#u3Home .u3Ti,#wPick .wc,#modal .opt){transition:border-color .16s ease!important}
 html.reader .readerOpen .crow{animation:openReader .18s ease-out}
 @keyframes openReader{from{opacity:.4;transform:translateY(5px)}to{opacity:1;transform:none}}
 }
 html.reader #wPick .wpC>span:first-child{display:none!important}
 html.reader #wPick .wpC:before{content:'เลือกโหมด';flex-basis:100%;font:600 15px U3Thai,sans-serif;color:var(--type);text-align:left}
 html.reader #u3Rail button i{font-family:system-ui,sans-serif!important}
 #readerMore{display:none!important}
 @media(max-width:960px){
 #frTopR #readerSwitch{width:60px!important;padding:0!important}
 #readerSwitch svg{display:none!important}
 html.reader #wPick .wpH>b{font-size:0!important}
 html.reader #wPick .wpH>b:before{content:'ปัดเพื่อดูโลกอื่น';font:500 14px U3Thai,sans-serif;color:var(--dim)}
 html.reader #wPick .wpH>b small{display:none!important}
 html.reader #title:has(.opts.wpOn){padding-bottom:calc(185px + env(safe-area-inset-bottom))!important}
 html.reader body.hzWPick:not(.u3Read) #tDock .nav{display:none!important}
 html.reader #wPick .wc[onclick*="murim"]{background:linear-gradient(0deg,#090d1df5,#090d1d44),url('/art/ui3/wuxia.webp') center/cover!important}
 }
 @media(max-width:350px){#frTopR{gap:4px!important;right:7px!important}#frTopR button{width:42px!important}#tTop{max-width:calc(100% - 174px)!important}}
 }
 `;
 D.head.append(skin);
 const toggle=D.createElement('button');toggle.id='readerSwitch';toggle.type='button';
 const key='novelReaderLayout';
 function mode(on){
  root.classList.toggle('reader',on);
  toggle.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h5v1h4V2h5v11h-5v1H6v-1H1zm2 2v7h3v1h1V5H6V4zm10 0h-3v1H9v7h1v-1h3z"/></svg>'+(on?'UI เดิม':'UI ใหม่');
  toggle.setAttribute('aria-label',on?'สลับกลับ UI เดิม':'ทดลอง UI ใหม่');
  try{localStorage.setItem(key,on?'1':'0')}catch{}
  expand(false);install();
  window.dispatchEvent(new Event('resize'));
 }
 toggle.onclick=()=>mode(!root.classList.contains('reader'));
 const more=D.createElement('button');more.type='button';more.id='readerMore';more.className='cb';
 function expand(on){
  more.closest('.ctrl')?.classList.toggle('readerOpen',on);
  more.setAttribute('aria-expanded',String(on));
  more.innerHTML='<b aria-hidden="true">'+(on?'−':'•••')+'</b>'+(on?'ย่อ':'เพิ่มเติม');
 }
 more.onclick=()=>expand(more.getAttribute('aria-expanded')!=='true');
 expand(false);
 function install(){
  if(root.classList.contains('reader')&&$('nuAll')?.onclick)$('nuAll').click();
  const bar=$('frTopR'),row=D.querySelector('#game .ctrl .crow');
  if(bar&&!bar.contains(toggle))bar.prepend(toggle);
  if(row&&!row.contains(more))row.append(more);
 }
 install();
 const bagSeen=new WeakSet();
 const bagWatch=new MutationObserver(()=>{
  const b=$('bagBuyB');
  if(root.classList.contains('reader')&&b&&!bagSeen.has(b)){
   bagSeen.add(b);b.open=false;
  }
 });
 if($('modal'))bagWatch.observe($('modal'),{childList:true,subtree:true});
 if('IntersectionObserver' in window){
  const heroWatch=new IntersectionObserver(es=>root.classList.toggle('readerHero',es[0].isIntersecting));
  const home=D.querySelector('#u3Home .u3Hero');
  if(home)heroWatch.observe(home);
 }
 const monitor=new MutationObserver(install);
 for(const x of [$('title'),$('frTopR'),D.querySelector('#game .ctrl'),$('deskC'),$('game')])if(x)monitor.observe(x,{childList:true,subtree:true});
 D.addEventListener('click',e=>{if(more.getAttribute('aria-expanded')==='true'&&!more.contains(e.target))expand(false)},true);
 D.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.getAttribute('aria-expanded')==='true'){expand(false);more.focus()}});
 let on=true;try{on=localStorage.getItem(key)!=='0'}catch{}mode(on)
})();

}
