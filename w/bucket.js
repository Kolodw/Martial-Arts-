// ============================================================
// /w/bucket.js ⏳ ชีวิตสั้น: สิ่งที่อยากทำก่อนตาย (BLOCK 397 · H ล้วน)
//  เริ่มชีวิตโหมดชีวิตสั้น (S.ch==='short' · ตายไม่เกิน 30) → สุ่มเป้า 3 ข้อจากชีวิตจริง เก็บใน S.q6bk
//  เช็คทุกปี (H year) → ทำได้ลงบันทึกทันที · ครบ 3 ข้อ = บันทึกตอนจบพิเศษ + ชื่อเสียง/กรรม
//  ดูได้ที่ชิป 📝 ในแถบชิปประจำโลก (qol5.js) และปุ่มในเมนู ☰
// ============================================================
(function(){try{
if(window._bk)return;
const ri=()=>{try{return typeof realmIdx==='function'?realmIdx():0}catch(e){return 0}};
const kids=()=>{try{return (Array.isArray(S.children)?S.children.length:0)||(+S.kids||0)}catch(e){return 0}};
// [id, ไอคอน, ข้อความ, เช็ค]
const G=[
 ['wed','💍','ได้แต่งงานกับคนที่รัก',()=>!!S.spouse],
 ['kid','👶','ได้อุ้มลูกของตัวเอง',()=>kids()>0],
 ['fame','⭐','มีคนทั้งเมืองรู้จักชื่อ (ชื่อเสียง 300)',()=>(+S.fame||0)>=300],
 ['realm','⚔️','ไปให้ถึงขั้นพลังที่ 2',()=>ri()>=2],
 ['ally','🤝','มีเพื่อนตายสามคน',()=>(S.allies||[]).length>=3],
 ['good','☯️','เป็นคนดีที่คนจำได้ (กรรม 40)',()=>(+S.karma||0)>=40],
 ['wise','🧠','อ่านหนังสือจนฉลาด (ปัญญา 60)',()=>(+S.int||0)>=60],
 ['charm','💗','เป็นที่รักของทุกคน (เสน่ห์ 60)',()=>(+S.cha||0)>=60]];
const on=()=>{try{return !!(S&&S.alive&&S.ch==='short')}catch(e){return false}};
function roll(){const a=G.slice().sort(()=>Math.random()-.5).slice(0,3);S.q6bk={l:a.map(g=>g[0]),d:{},all:0};
 log(`📝 <b>สิ่งที่อยากทำก่อนอายุ 30</b> — ${a.map(g=>`${g[1]} ${g[2]}`).join(' · ')}`,'epic')}
function chk(){if(!on()||!S.q6bk)return;const B=S.q6bk;let nw=0;
 for(const id of B.l){if(B.d[id])continue;const g=G.find(x=>x[0]===id);try{if(g&&g[3]()){B.d[id]=S.age|0;nw++;log(`📝 ✅ ทำได้แล้ว: ${g[1]} ${g[2]} <small style="opacity:.7">(${Object.keys(B.d).length}/3)</small>`,'epic')}}catch(e){}}
 if(!B.all&&B.l.every(id=>B.d[id])){B.all=1;S.fame=(+S.fame||0)+50;S.karma=(+S.karma||0)+10;log('📝 🌅 <b>ทำครบทุกข้อก่อนเวลาหมด</b> — ชีวิตสั้น แต่ไม่มีอะไรค้างในใจ <small style="opacity:.7">(⭐ +50 · ☯ +10)</small>','myth')}}
H.on('life','bucket',()=>{try{if(on())setTimeout(()=>{if(on()&&!S.q6bk)roll()},1500)}catch(e){}});
H.on('year','bucket',chk);
H.on('menu','bucket',m=>{try{if(!on()||!S.q6bk)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.bkB'))return;const b=document.createElement('button');b.type='button';b.className='opt bkB';const n=Object.keys(S.q6bk.d).length;
 b.innerHTML=`📝 สิ่งที่อยากทำก่อนตาย ${n}/3<small>${S.q6bk.l.map(id=>{const x=G.find(y=>y[0]===id);return x?`${S.q6bk.d[id]!=null?'✅':'⬜'} ${x[2]}`:''}).join(' · ')}</small>`;b.onclick=()=>{};g.appendChild(b)}catch(e){}});
window._bk={G,chk,roll,txt:()=>{try{return on()&&S.q6bk?`📝 ${Object.keys(S.q6bk.d).length}/3`:''}catch(e){return''}}};
if(on()&&!S.q6bk)setTimeout(()=>{if(on()&&!S.q6bk)roll()},2000);
}catch(e){console.error('bucket.js',e)}})();
try{wReady('bucket')}catch(e){}
