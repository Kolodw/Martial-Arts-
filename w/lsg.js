// ============================================================
// /w/lsg.js 💾 ตัวดูแลพื้นที่เซฟในเครื่อง (localStorage) — กันเซฟหายเงียบๆ เพราะพื้นที่เต็ม
//  • เปิดเกม 25 วิ: วัดขนาดรวม + 8 คีย์ใหญ่สุด · ลองเขียนก้อนทดสอบ 64 KB ถ้าเขียนไม่ได้ = ใกล้เต็ม → เตือน + เก็บกวาดอัตโนมัติ
//  • เก็บกวาดเฉพาะของที่สร้างใหม่ได้: murim_evseen ตัดเหลือ 3,000 เรื่องที่เจอบ่อยสุด · คีย์ *seen อื่นที่เกิน 200 KB ลบ (แค่ป้าย "ใหม่" กลับมา)
//    ห้ามแตะ เซฟ/สำรอง/สุสาน/สมุดตำนาน/บัญชี (รายการ KEEP)
//  • หน้า ⚙️ ตั้งค่า (now.js) เรียก _lsg.card() แสดงแถบพื้นที่ + ปุ่มเก็บกวาด
//  • ส่งสถิติขนาด (ช่วง MB) ไปการ์ดผู้ดูแลผ่าน _myth.stat('ls',...) วันละครั้ง
// ============================================================
(function(){if(window._lsg)return;
const CAP=5e6; // ~5 ล้านตัวอักษรต่อโดเมนในเบราว์เซอร์ส่วนใหญ่
const KEEP=/^murim_(save|bak|arc_|flog_|graves|book|ach|legacy|stats|pid|ctok|pname|cloud|vip|cwp|ttl|cos|theme|lang)/;
function scan(){const L=[];let tot=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k)||'';const n=k.length+v.length;tot+=n;L.push([k,n])}}catch(e){}L.sort((a,b)=>b[1]-a[1]);return{tot,top:L.slice(0,8),all:L}}
function probe(){const k='murim__probe';try{localStorage.setItem(k,'x'.repeat(65536));localStorage.removeItem(k);return true}catch(e){try{localStorage.removeItem(k)}catch(x){}return false}}
function clean(manual){let freed=0;const before=scan().tot;
 // 1) ตัวนับเหตุการณ์ที่เคยเจอ: เก็บ 3,000 อันที่เจอบ่อยสุด (ที่เหลือแค่กลับมาเป็น "ใหม่")
 try{const d=LS.get('murim_evseen',null);if(d&&typeof d==='object'){const ks=Object.keys(d);if(ks.length>3000){const keep=ks.sort((a,b)=>(d[b]|0)-(d[a]|0)).slice(0,3000),o={};keep.forEach(k=>o[k]=d[k]);LS.set('murim_evseen',o)}}}catch(e){}
 // 2) คีย์ *seen ที่ใหญ่ผิดปกติ (>200 KB) — แค่ป้าย "ใหม่"
 try{for(const [k,n] of scan().all){if(KEEP.test(k))continue;if(/seen$/.test(k)&&n>2e5){localStorage.removeItem(k)}}}catch(e){}
 // 3) ปุ่มกดเอง: ลบคีย์ทดสอบ/ชั่วคราวที่ค้าง
 if(manual){try{for(const [k] of scan().all){if(/^murim__|^murim_tmp|^murim_probe/.test(k))localStorage.removeItem(k)}}catch(e){}}
 freed=Math.max(0,before-scan().tot);return freed}
const mb=n=>(n/1e6).toFixed(2);
function card(){const s=scan(),pc=Math.min(100,Math.round(s.tot/CAP*100)),warn=pc>=80;
 return `<h4>💾 พื้นที่เซฟในเครื่อง</h4><div class="lsgBar"><i style="width:${pc}%;background:${warn?'#ff6b4a':pc>=60?'#ffb84a':'#5fd08a'}"></i></div>
 <div class="tag2">ใช้ไป ${mb(s.tot)} / ~${mb(CAP)} ล้านตัวอักษร (${pc}%)${warn?' · <b style="color:#ff8a6a">ใกล้เต็ม ควรเก็บกวาด และล็อกอิน Google เพื่อสำรองเซฟ</b>':''}</div>
 <details class="lsgD"><summary class="tag2">ดูว่าอะไรใช้พื้นที่เยอะ</summary>${s.top.map(([k,n])=>`<div class="tag2">${k.replace(/^murim_/,'')} · ${(n/1e3).toFixed(0)}K</div>`).join('')}</details>
 <button class="gbtn" style="width:100%;margin-top:6px" onclick="_lsg.run()">🧹 เก็บกวาดพื้นที่ (ไม่แตะเซฟ/สุสาน/สมุดตำนาน)</button>`}
function run(){const f=clean(true);try{toast(f>0?`🧹 คืนพื้นที่ได้ ${(f/1e3).toFixed(0)}K ตัวอักษร`:'🧹 ไม่มีอะไรต้องเก็บกวาด')}catch(e){}try{if(window._now)_now.open('set')}catch(e){}}
window._lsg={scan,probe,clean,card,run};
setTimeout(()=>{try{const ok=probe();let s=scan();
 if(!ok||s.tot>CAP*.85){clean(false);s=scan();
  if(!probe()){try{island({big:1,ic:'💾',h:'พื้นที่เซฟในเครื่องใกล้เต็ม',t:'เปิด 🌟 ระบบเสริม → ⚙️ ตั้งค่า เพื่อเก็บกวาด · ล็อกอิน Google เพื่อสำรองเซฟ',kind:'rainbow',ms:7000})}catch(e){try{toast('💾 พื้นที่เซฟในเครื่องใกล้เต็ม')}catch(x){}}}}
 const d=new Date().toISOString().slice(0,10);if(LS.get('murim_lsgd','')!==d){LS.set('murim_lsgd',d);try{window._myth&&_myth.stat('ls',String(Math.min(9,Math.floor(s.tot/5e5))))}catch(e){}}}catch(e){}},25000);
const css=document.createElement('style');css.textContent=`
#modal[data-k="now"] .lsgBar{height:10px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;margin:4px 0}
#modal[data-k="now"] .lsgBar i{display:block;height:100%;border-radius:6px}
#modal[data-k="now"] .lsgD{margin-top:4px}
`;document.head.appendChild(css);
try{wReady('lsg')}catch(e){}
})();
