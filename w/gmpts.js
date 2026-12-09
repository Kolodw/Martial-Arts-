// ============================================================
// /w/gmpts.js 🎮 โลกระบบเกม: แต้มสเตตัส + สกิลติดตัวทุก 10 เลเวล (BLOCK 400)
//  เดิม: แผงโลกเขียน "แต้มว่าง" แต่ค่าที่แสดงคือ G.free (= ถอดระบบออกแล้วหรือยัง 0/1) → ผู้เล่นเห็นแต้ม 0 ตลอดและไม่มีที่ให้ลง
//  ตอนนี้: ขึ้นเลเวล 1 = 2 แต้ม (G.pts) · ลงแต้มได้ 4 สาย (💪 พลัง 🧠 ปัญญา 💗 เสน่ห์ ❤️ พลังชีวิตสูงสุด)
//  ทุก 10 เลเวล (10 20 … 90) เลือกสกิลติดตัว 1 ใบจาก 3 (G.psk) · ผลรายปีผ่าน H.on('year')
//  เปิดได้: เกาะแจ้งเตือนตอนได้แต้ม · เมนู ☰ · แผงค่าโลก (#hudW) แสดง "แต้มสเตตัส N"
//  ถอดระบบออกแล้ว (G.free) = แต้ม/สกิลหยุดเพิ่ม (สกิลที่มีอยู่ยังติดตัว)
// ============================================================
(function(){
if(window._gmp)return;
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtN=n=>typeof fmt==='function'?fmt(n):String(n);
const GM=()=>{try{const M=S&&S.mw;if(!M||M.kid||!S.alive)return null;const w=window._wld&&_wld.wOf?_wld.wOf(M):'';if(w!=='game'||!M.GM||M.GM.lv==null)return null;return M.GM}catch(e){return null}};
const ST=[['pw','💪','พลัง','ร่างกายแข็งขึ้น +1.5% (อย่างน้อย +1)',()=>{S.power=(+S.power||0)+Math.max(1,Math.round((+S.power||0)*.015))}],
 ['int','🧠','ปัญญา','ปัญญา +2',()=>{S.int=(+S.int||0)+2}],
 ['cha','💗','เสน่ห์','เสน่ห์ +2',()=>{S.cha=(+S.cha||0)+2}],
 ['hp','❤️','พลังชีวิต','พลังชีวิตสูงสุด +4',()=>{S.maxHp=(+S.maxHp||100)+4;S.hp=Math.min(S.maxHp,(+S.hp||0)+4)}]];
// สกิลติดตัว (ผลรายปี/ถาวร) — [id, ไอคอน, ชื่อ, คำอธิบาย, ผลตอนได้ (ไม่บังคับ)]
const SK=[['loot','💰','เก็บของเก่ง','ทุกปีได้เงินเพิ่มตามเลเวล'],['regen','🩹','ฟื้นตัวเร็ว','ทุกปีฟื้นพลังชีวิต 6%'],['eye','👁️','ตาวิเคราะห์','ทุกปีปัญญา +1'],
 ['aura','✨','ออร่าผู้เล่นตัวท็อป','ทุกปีเสน่ห์ +1 · ชื่อเสียงขึ้นช้าๆ'],['grind','⚔️','สายฟาร์ม','ทุกปีพลัง +0.8%'],['lucky','🍀','ดวงดรอปของ','ทุกปีมีโอกาส 15% ได้เงินก้อน'],
 ['tank','🛡️','ร่างแทงก์','พลังชีวิตสูงสุด +20 ทันที',()=>{S.maxHp=(+S.maxHp||100)+20;S.hp=Math.min(S.maxHp,(+S.hp||0)+20)}],['sage','📚','อ่านคู่มือขาด','ปัญญา +8 ทันที',()=>{S.int=(+S.int||0)+8}],
 ['xp','📈','เกิดมาเพื่อเลเวล','ทุก 3 ปีเลเวล +1 เอง']];
const SKM=Object.fromEntries(SK.map(x=>[x[0],x]));
function init(G){if(G.pts==null)G.pts=0;if(G.lvS==null)G.lvS=1;G.psk=G.psk||[];if(G.skN==null)G.skN=0;/* ชีวิตที่เลเวลสูงอยู่แล้ว: ได้แต้ม/สกิลย้อนหลังครบ */return G}
function isl(t,act){try{island({ic:'🎮',t,kind:'info',ms:4200,act})}catch(e){}}
// ---------- รายปี: แต้มจากเลเวลที่ขึ้น + ผลสกิล ----------
function yearly(){const G=GM();if(!G)return;init(G);
 const d=(G.lv|0)-G.lvS;if(d>0&&!G.free){G.pts+=d*2;G.lvS=G.lv|0;isl(`เลเวลขึ้น ${d} · ได้ <b>${d*2}</b> แต้มสเตตัส (มี ${G.pts})`,{t:'➕ ลงแต้ม',f:()=>gmpOpen()})}else if(d<0)G.lvS=G.lv|0;
 const want=Math.min(9,Math.floor((G.lv|0)/10));if(!G.free&&want>G.skN){G.skQ=(G.skQ|0)+(want-G.skN);G.skN=want;isl(`ถึงเลเวล ${want*10} · เลือก<b>สกิลติดตัว</b>ได้ 1 ใบ`,{t:'🃏 เลือกสกิล',f:()=>gmpOpen('sk')})}
 const has=k=>G.psk.includes(k),lv=G.lv|0;
 try{if(has('loot')&&typeof mwFx==='function')mwFx({mon:Math.round(lv*1500)});else if(has("loot"))S.money=(+S.money||0)+lv*1500}catch(e){}
 if(has('regen'))S.hp=Math.min(+S.maxHp||100,(+S.hp||0)+Math.round((+S.maxHp||100)*.06));
 if(has('eye'))S.int=(+S.int||0)+1;
 if(has('aura')){S.cha=(+S.cha||0)+1;S.fame=(+S.fame||0)+Math.round(lv*3)}
 if(has('grind'))S.power=(+S.power||0)+Math.max(1,Math.round((+S.power||0)*.008));
 if(has('lucky')&&Math.random()<.15){const m=lv*8000;S.money=(+S.money||0)+m;try{addFeed('ev',`🍀 ดรอปของหายาก ขายได้ ${fmtN(m)} บาท`,'good')}catch(e){}}
 if(has('xp')&&(S.age|0)%3===0&&!G.free){const b=G.lv;G.lv=Math.min(G.fin?99:60,(G.lv|0)+1);void b}}
H.on('year','gmpts',yearly);
H.on('life','gmpts',()=>{setTimeout(()=>{const G=GM();if(G)init(G)},500)});
// ---------- หน้าต่าง ----------
window.gmpOpen=function(tab){const G=GM();if(!G)return toast('ใช้ได้เฉพาะในโลกระบบเกม');init(G);
 if(tab==='sk'&&(G.skQ|0)>0&&!G.offer){const pool=SK.filter(x=>!G.psk.includes(x[0]));G.offer=pool.sort(()=>Math.random()-.5).slice(0,3).map(x=>x[0])}
 const stB=ST.map(x=>`<button class="opt gmpS" ${G.pts>0&&!G.free?'':'disabled style="opacity:.45"'} onclick="gmpAdd('${x[0]}')">${x[1]} ${x[2]}<small>${x[3]}</small></button>`).join('');
 const skH=(G.skQ|0)>0&&G.offer?`<h4>🃏 เลือกสกิลติดตัว 1 ใบ</h4>`+G.offer.map(id=>{const s=SKM[id];return`<button class="opt" onclick="gmpSk('${id}')">${s[1]} ${s[2]}<small>${s[3]}</small></button>`}).join(''):(G.skQ|0)>0?`<button class="pbtn" style="width:100%" onclick="gmpOpen('sk')">🃏 เลือกสกิลติดตัว (${G.skQ} ใบ)</button>`:'';
 const have=G.psk.length?G.psk.map(id=>{const s=SKM[id];return s?`<span class="tag2">${s[1]} ${s[2]}</span>`:''}).join(' '):'<span class="tag2">ยังไม่มี · ได้ทุก 10 เลเวล</span>';
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🎮 หน้าต่างสเตตัส</h3><p class="tag2">เลเวล <b>${G.lv}</b> · แต้มสเตตัส <b>${G.pts}</b>${G.free?' · ถอดระบบแล้ว แต้มหยุดเพิ่ม':''} · ขึ้นเลเวล 1 = 2 แต้ม</p><div class="gmpG">${stB}</div>${skH}<h4>สกิลติดตัว</h4><p>${have}</p>`,'gmp')};
window.gmpAdd=function(k){const G=GM();if(!G||G.free||!(G.pts>0))return;const x=ST.find(s=>s[0]===k);if(!x)return;G.pts--;x[4]();try{render()}catch(e){}gmpOpen()};
window.gmpSk=function(id){const G=GM();if(!G||!(G.skQ>0)||!G.offer||!G.offer.includes(id))return;const s=SKM[id];G.psk.push(id);G.skQ--;G.offer=null;try{s[4]&&s[4]()}catch(e){}
 try{addFeed('ev',`🃏 ได้สกิลติดตัว <b>${s[1]} ${s[2]}</b> — ${s[3]}`,'epic')}catch(e){}try{render()}catch(e){}gmpOpen((G.skQ|0)>0?'sk':'')};
H.on('menu','gmpts',m=>{try{const G=GM();if(!G)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.gmpB'))return;g.insertAdjacentHTML('afterbegin',`<button class="opt gmpB" onclick="closeM();gmpOpen('sk')">🎮 หน้าต่างสเตตัส<small>แต้ม ${G.pts|0}${(G.skQ|0)>0?' · 🃏 สกิลรอเลือก':''}</small></button>`)}catch(e){}});
// แผงค่าโลก (w/hud.js) — แทน "แต้มว่าง" (ค่าผิด) ด้วยแต้มสเตตัสจริง
try{const SUB=window._hud&&_hud.SUB;if(SUB&&SUB.game){SUB.game=['โลกระบบเกม',M=>{const G=M.GM||{};const n0=v=>Math.round(+v||0);return{big:['Lv.'+(G.lv||1),'เลเวล'],bars:[['สู่เลเวลสูงสุด',G.lv||1,G.fin?99:60]],nums:G.free?[['ระบบ','ถอดแล้ว']]:[['แต้มสเตตัส',n0(G.pts)+((G.skQ|0)>0?' · 🃏':'')]]}}]}}catch(e){}
const st=document.createElement('style');st.textContent=`#modal[data-k="gmp"] .gmpG{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}#modal[data-k="gmp"] .opt small{display:block;opacity:.75;font-size:12px}`;document.head.appendChild(st);
window._gmp={GM,init,yearly};
})();
try{wReady('gmpts')}catch(e){}
