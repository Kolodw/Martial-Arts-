// ============================================================
// /w/chtidy.js 🧵 หัวตัวเลือกไม่ซ้อนอีโมจิ (BLOCK 390 · H.filter('choice') ลำดับท้ายสุด p:99)
//  ปัญหา: หลายระบบแปะอีโมจินำหน้าหัวเรื่องซ้อนกัน เช่น เส้นเรื่อง story.js ใส่ "🧵 " หน้าหัวตอนที่มีอีโมจิอยู่แล้ว → "🧵 🐕 ลูกหมาขาเจ็บริมทาง"
//  แก้: หัวเรื่องเหลืออีโมจินำหน้าตัวเดียว (ตัวที่ติดชื่อเรื่องที่สุด = เฉพาะเจาะจงที่สุด)
//       ตัวที่ตัดออก (ยกเว้น 🧵 เพราะเนื้อเรื่องมีป้าย "เส้นเรื่อง" อยู่แล้ว) ย้ายไปเป็นป้ายเล็กบรรทัดแรกของเนื้อเรื่อง ข้อมูลไม่หาย
//  ข้อความ/ตัวเลือก/ผลไม่แตะ · ระบบที่เทียบหัวเรื่อง (crowd/dmsg ใช้ choice._cur.title) เห็นหัวที่จัดแล้วเหมือนกันทุกตัว
// ============================================================
try{(()=>{
if(window._chTidy)return;window._chTidy=1;
const EMO=/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|‍(?:\p{Extended_Pictographic})|\p{Emoji_Modifier})*️?/u;
const lead=t=>{const out=[];let s=t;for(let k=0;k<6;k++){const m=s.match(EMO);if(!m)break;out.push(m[0]);s=s.slice(m[0].length).replace(/^\s+/,'')}return[out,s]};
window._chTidyFix=t=>{const[L,rest]=lead(String(t||''));if(L.length<2||!rest)return{t,drop:[]};return{t:L[L.length-1]+' '+rest,drop:L.slice(0,-1)}};
const st=document.createElement('style');st.textContent=`#modal .chTg{display:inline-block;margin:0 0 6px;padding:1px 8px;border-radius:999px;background:rgba(255,255,255,.06);font-size:12px;color:#a9a2bd}`;document.head.appendChild(st);
H.filter('choice','chtidy',a=>{try{if(!a||typeof a.title!=='string'||/</.test(a.title))return a;const r=_chTidyFix(a.title);if(r.t===a.title)return a;const keep=r.drop.filter(x=>x!=='🧵');
 return Object.assign({},a,{title:r.t,text:(keep.length?`<span class="chTg">${keep.join(' ')}</span><br>`:'')+(a.text||'')})}catch(e){return a}},{p:99});
})()}catch(e){console.error('chtidy',e)}
try{wReady('chtidy')}catch(e){}
