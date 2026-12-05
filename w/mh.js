// 💬 mh.js — คอมเมนต์ลอย (ดันมากุ) ส่วนเสริมของชุดอนิเมชันจีน (dh.js / will.js) · BLOCK 345
//  เดิมเป็น "โหมดมังฮัว" แยกชุด (ฉากปล่อยท่า · บท · ผู้อ่าน · สารบัญ) — 5 ธ.ค. 2026 บอสสั่งให้เหลือชุดเดียว:
//  ฉากตะโกนชื่อท่า = will.js · ภาค/ตัวร้าย/เพลงเปิด-ปิด/เครดิต = dh.js · หน้าชีวิตนี้+ตั้งค่า = now.js → ไฟล์นี้เหลือแค่คอมเมนต์ลอย
//  ฉากใหญ่ (บรรทัด epic/myth: ทะลวง ตบหน้า ล้มบอส หักมุม ของหายาก ความรัก สูญเสีย) → คอมเมนต์คนดูวิ่งผ่านฉาก 3–5 อัน
//  ตั้งค่าตามชุด: LS murim_cine = off → ไม่ขึ้น · ไม่ขึ้นทับฉากเต็มจอของ will/dh (#mythCine #dhOP) และหน้าต่างเหตุการณ์ (รอจนปิด)
//  ข้ามตอนออโต้/x4+/ลดการเคลื่อนไหว · ไม่แตะกติกา/เซฟ · ไม่ห่อฟังก์ชันกลาง (H.filter feed / H.on death)
//  (S.mhC S.mhR ในเซฟเก่า = ของเหลือจากเวอร์ชันแรก ไม่มีใครอ่านแล้ว ปล่อยไว้ ไม่แตะเซฟ)
try{(()=>{if(window._manhua)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;try{return JSON.parse(v)}catch(e){return v}}catch(e){return d}};
const on=()=>LSg('murim_cine','full')!=='off';
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||(!!window.liteOn&&liteOn())}catch(e){return false}};
const quiet=()=>{try{return RM()||(typeof auto!=='undefined'&&auto)||(typeof speed!=='undefined'&&speed>=4)||D.hidden}catch(e){return false}};
const rp=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const W=()=>{try{if(window._story&&_story.W)return _story.W()}catch(e){}return'murim'};
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const CAT=[['brk',/ทะลวง|บรรลุ|ขึ้นขั้น|ทะลุขั้น|ก้าวสู่ขั้น|ตื่นพลัง|เลื่อนแรงก์|ร่างตื่น/],['slap',/ตบหน้า|หน้าแตก|อึ้งกันทั้ง|เงียบกริบ|ตาค้าง|ไม่มีใครกล้า|ก้มหัว|ขอโทษต่อหน้า/],
 ['boss',/ชนะ.{0,12}(บอส|ประมุข|ราชา|จ้าว|อสูร|ตัวร้าย)|สังหาร|ปิดประตูสีดำ|โค่น|ศึกปิด/],['twist',/ความลับ|ที่แท้|หักมุม|ทรยศ|ตัวจริง|เปิดเผย|หลังม่าน/],
 ['rare',/คัมภีร์|ในตำนาน|หายาก|มรดก|อาวุธวิเศษ|ศักดิ์สิทธิ์/],['love',/แต่งงาน|สารภาพรัก|คู่ครอง|จูบ|รักแรก/],['loss',/เสียชีวิต|จากไป|สูญเสีย|ถูกฆ่า|สละชีพ/]];
const catOf=(t,cls)=>{if(!/myth|epic/.test(cls||''))return null;for(const[k,re]of CAT)if(re.test(t))return k;return /myth/.test(cls||'')?'big':null};
const DM={
 brk:['ทะลวงแล้ววววว!!!','ฉากนี้รอมาสามสิบตอน','เสียงฟ้าผ่าตอนทะลวงคือดีมาก','ใครบอกว่าขยะ ออกมาเดี๋ยวนี้','ออร่าเต็มจอ 🔥','ผู้เฒ่าสำนักข้างๆ ตกใจจนชาหก','พลังระดับนี้ อีกห้าตอนไปเมืองหลวงแน่','ขนลุกทั้งแขน','ทะลวงกลางศึกแบบนี้มันโกงชัดๆ','เขียนฉากทะลวงเก่งที่สุดในเรื่อง'],
 slap:['ตบหน้าแล้ววววว','เสียงตบดังถึงบ้านฉัน','ใครเรียกเขาว่าขยะ ยืนขึ้น','หน้าแตกยับ 555555','รอฉากนี้มาทั้งชีวิต','ตอนนี้ต้องดูซ้ำ','ไอ้คุณชายนั่นเงียบเป็นเป่าสาก','สะใจจนนอนไม่หลับ','คนดูทั้งโรงเตี๊ยมอ้าปากค้าง','ผู้เขียนรู้ใจคนดูจริงๆ'],
 boss:['ล้มบอสแล้ว!!','ท่าสุดท้ายนั่นคือท่าที่อาจารย์สอนตอนแรก ปูทางมาไกลมาก','ศึกนี้ยาวสามตอนคุ้มทุกตอน','ตายแบบนี้สมควรแล้ว','เลือดสาดเต็มจอ','ฉากนี้ควรได้งบอนิเมชันเพิ่ม','แอบร้องตอนเขายืนขึ้นอีกครั้ง'],
 twist:['เดี๋ยวนะ!?','หักมุมจนคอเคล็ด','ปูไว้ตั้งแต่ตอนแรกเลยนี่','ไม่ไว้ใจหมอนี่ตั้งแต่แรกแล้ว','ผู้เขียนกล้ามาก','ย้อนไปดูใหม่ด่วน','ใครเดาถูกยกมือ 🙋'],
 rare:['ของดีมาแล้ว','โชคดีแบบตัวเอกนิยาย','ตกหน้าผาแล้วเจอคัมภีร์ ตามสูตร 555','ปู่ในแหวนอยู่ไหน 👀','ของแบบนี้คนอื่นหาทั้งชีวิตไม่เจอ','ประมูลได้เป็นหมื่นตำลึงแน่'],
 love:['คู่นี้ต้องได้กัน!!','ชิปเปอร์ทั้งหลายเฮ','ฉากหวานตัดสลับฉากศึกคือดี','ใจละลาย','ถ้าผู้เขียนให้ตายใครคนนึงจะเลิกดู','อย่าให้มีดราม่าเลยนะขอร้อง'],
 loss:['ไม่นะ…','ผู้เขียนใจร้าย 😭','ร้องไห้กลางรถไฟฟ้า','ทำไมต้องเป็นคนนี้','ตอนนี้ทำลายหัวใจ','ขอวันหยุดไว้อาลัย'],
 big:['ตอนนี้ดีมาก','ตำนานเริ่มตรงนี้','ใครมาจากคลิปสรุปบ้าง','ขนลุก','บันทึกไว้ อีกสิบตอนต้องย้อนกลับมาที่ฉากนี้'],
 death:['จบแล้วจริงๆ เหรอ…','ตำนานบทนี้จบ แต่ชื่อยังอยู่','ขอบคุณที่พาเดินทางมาทั้งชีวิต','จะกลับมาดูใหม่ตั้งแต่ต้น','รอภาคต่อชาติหน้า 🙏']};
const DW={mw:['คลิปนี้ต้องไวรัลแน่','ผมอยู่ในซอยเดียวกันเลย 555','ข่าวช่องไหนจะเอาไปออก'],sky:['ฉากอวกาศสวยมาก','ดาวดวงนั้นมีอะไรซ่อนอยู่แน่'],fog:['ฝันร้ายมาก','ดูตอนกลางคืนไม่ได้แล้ว'],soul:['ดวงจิตแบบนี้หายากมาก','วงแหวนสีนี้!?'],beast:['น้องตัวนี้น่ารักแต่โหด','สายเลือดอสูรตื่นแล้ว'],xian:['ระดับเซียนแล้วยังตื่นเต้นอยู่','สวรรค์สั่นสะเทือน'],murim:['ยุทธภพไม่เคยสงบ','ม้วนตำราใหม่ใช่ไหม']};
const used=new Set();
const pick=k=>{const L=(DM[k]||DM.big).concat(Math.random()<.35?(DW[W()]||[]):[]);const f=L.filter(x=>!used.has(x));const x=rp(f.length?f:L);used.add(x);if(used.size>60)used.clear();return x};
const cineUp=()=>!!($i('mythCine')&&$i('mythCine').offsetParent)||!!($i('dhOP')&&$i('dhOP').isConnected);
let lastDm=0;
function danmaku(k,n,tr){if(!on()||quiet())return;const now=Date.now();if(now-lastDm<7000)return;
 // หน้าต่างเหตุการณ์ / ฉากเต็มจอของชุดอนิเมชันกำลังเล่น = รอจนจบ (สูงสุด ~20 วิ)
 try{if((typeof modalOpen!=='undefined'&&modalOpen)||cineUp()){if((tr|0)<14)setTimeout(()=>danmaku(k,n,(tr|0)+1),1500);return}}catch(e){}lastDm=now;
 const host=(()=>{const sb=$i('sceneBox');if(sb&&sb.offsetParent&&sb.getBoundingClientRect().height>90)return sb;const f=$i('feed');return f&&f.offsetParent?f.parentElement:null})();if(!host)return;
 let L=$i('mhDm');if(!L||L.parentNode!==host){if(L)L.remove();L=D.createElement('div');L.id='mhDm';L.setAttribute('aria-hidden','true');if(getComputedStyle(host).position==='static')host.style.position='relative';host.appendChild(L)}
 const H0=host.getBoundingClientRect().height,Wd=host.getBoundingClientRect().width;n=n||rnd(3,5);
 for(let i=0;i<n;i++){const s=D.createElement('span');s.className='mhC'+(i===0?' mhC1':'');s.textContent=pick(k);s.style.top=Math.round(8+((i*37)%Math.max(40,H0-40)))+'px';L.appendChild(s);
  const w=s.getBoundingClientRect().width||160,dur=4200+rnd(0,1400);
  try{s.animate([{transform:`translateX(${Wd+10}px)`},{transform:`translateX(${-w-20}px)`}],{duration:dur,delay:i*rnd(250,520),easing:'linear',fill:'both'}).onfinish=()=>s.remove()}catch(e){setTimeout(()=>s.remove(),6000)}}}
let pend=null;
H.filter('feed','mh',a=>{try{if(!a||!live()||a.type==='year')return a;const k=catOf(strip(a.html),a.cls||'');if(k&&!pend)pend=k}catch(e){}return a});
setInterval(()=>{if(!pend)return;const k=pend;pend=null;if(live())try{danmaku(k)}catch(e){}},600);
H.on('death','mh',()=>{setTimeout(()=>{try{danmaku('death',4)}catch(e){}},1800)});
const st=D.createElement('style');st.id='mhCss';st.textContent=`
#mhDm{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5}
#mhDm .mhC{position:absolute;left:0;white-space:nowrap;font:700 14px/1.3 Sarabun,system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000,1px 0 2px #000;will-change:transform;opacity:.95}
#mhDm .mhC1{color:#ffe28a}
`;D.head.appendChild(st);
window._manhua={danmaku};
})()}catch(e){console.error('mh.js',e)}
try{wReady('mh')}catch(e){}
