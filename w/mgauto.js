// ============================================================
// /w/mgauto.js 🎮 ให้ระบบเล่นมินิเกมแทน (ทุกโลก ทุกโหมด · โหลดต่อจาก wgate.js)
//  ฟีดแบ็กผู้เล่นตั้งแต่แพทแรก (12 ธ.ค.): "มินิเกมผมกดข้ามตลอด" → ค่าเริ่มต้น = มินิเกมทั่วไปจบเองด้วยผลกลางๆ (ปุ่ม ⏭ ข้าม ของเกมนั้น)
//  ยังให้เล่นเอง: ทัณฑ์สวรรค์ · ทะลวงขั้น · ศึกตัดสิน/บอส · หอฝึกมินิเกม (mghall) · เปิดต่อจากหน้าเมนูเอง
//  ⚠️ ห้ามใช้ setTimeout ที่นี่: ตอนหน้า ▶ พร้อม (#mgRdy) เกมหยุดตัวจับเวลาทั้งหมด
//  สวิตช์ ☰ เมนู → 🎮 มินิเกม (LS murim_mgAuto '0' = เล่นเองทุกเกม) · มินิเกมสุ่มประจำปีปิดเป็นค่าเริ่มต้น (murim_mgyOff ใน app.js)
//  ดูสิ่งที่กดข้ามให้: _mgauto.log
// ============================================================
try{(()=>{if(window._mgauto)return;
const on=()=>{try{return String(LS.get('murim_mgAuto','1'))!=='0'}catch(e){return true}};
// หน้าต่างมินิเกม (ตรงกับ MGK ใน app.js + ชื่อที่ใช้ในโลกอื่น)
const KEYS=/^(qigame|fanmg|mhmg|skymg|mg|mg2|fogmg|chmg|c2mg|bwmg|mgx|mgd|mgp)$/;
const KEEP=/ทัณฑ์|ทะลวง|ฝ่าด่าน|ศึกตัดสิน|ศึกชี้ชะตา|บอส|ราชันย์|สุดท้าย|หอฝึก/;
const SKIPB=/⏭|ข้าม \(|ข้ามเกมนี้|ผลกลางๆ|ให้ชะตาเล่นแทน|เล่นแทน|🤖 อัตโนมัติ|⚙️ อัตโนมัติ/;
const L=[];let busy=0,fromMenu=false,prevK='';
const vis=b=>{try{return b&&b.getClientRects().length&&!b.disabled}catch(e){return false}};
function tryAuto(){try{if(!on()||!S||!S.alive||busy)return'off';if(fromMenu)return'menu';
  const m=document.getElementById('modal');if(!m||!modalOpen)return'nomodal';const k=m.dataset.k||'';if(!KEYS.test(k))return'key';
  const t=((m.querySelector('h3,h4')||{}).textContent||'')+' '+((document.querySelector('#mgRdy h4')||{}).textContent||'');if(KEEP.test(t))return'keep';
  const b=[...m.querySelectorAll('button')].find(x=>vis(x)&&SKIPB.test(x.textContent||''));if(!b)return'nobtn';
  // ⚠️ ห้ามรอด้วย setTimeout: ตอนหน้า ▶ พร้อม (#mgRdy) เกมหยุดตัวจับเวลาทั้งหมด → กดทันที
  busy=1;try{const g=document.getElementById('mgRdy');if(g){const s=g.querySelector('button');if(s)s.click()}
   b.click();L.push([S&&S.age,k,t.trim().slice(0,30)]);if(L.length>40)L.shift();try{toast('🎮 ระบบเล่นมินิเกมให้ · ได้ผลกลางๆ (☰ → 🎮 ตั้งให้เล่นเองได้)')}catch(e){}}catch(e){}busy=0;return'ok'}catch(e){busy=0}}
// เฝ้าแค่ตอนหน้าต่างเปลี่ยนชนิด (data-k) · ไม่วนทุกเฟรม
try{const m=document.getElementById('modal');if(m)new MutationObserver(()=>{const k=m.dataset.k||'';if(k!==prevK){if(KEYS.test(k))fromMenu=/^(menu|mghall|mgp|hall)$/.test(prevK);prevK=k}tryAuto();requestAnimationFrame(()=>{tryAuto();requestAnimationFrame(tryAuto)})}).observe(m,{attributes:true,attributeFilter:['data-k']})}catch(e){}
try{H.on('menu','mgauto',m=>{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('[data-mga]'))return;
  g.insertAdjacentHTML('beforeend',`<button class="opt" data-mga="1" onclick="_mgauto.toggle()">${on()?'🎮 มินิเกม: ระบบเล่นให้':'🎮 มินิเกม: เล่นเอง'}<small>${on()?'มินิเกมทั่วไปจบเองได้ผลกลางๆ · ทัณฑ์/ทะลวง/บอส ยังเล่นเอง':'เล่นเองทุกเกม'}</small></button>`)})}catch(e){}
window._mgauto={on,log:L,run:tryAuto,toggle(){try{LS.set('murim_mgAuto',on()?'0':'1')}catch(e){}try{toast(on()?'🎮 ระบบเล่นมินิเกมทั่วไปให้':'🎮 เล่นมินิเกมเองทุกเกม')}catch(e){}try{closeM();openMenu()}catch(e){}}};
})()}catch(e){console.error('mgauto',e)}
try{wReady('mgauto')}catch(e){}
