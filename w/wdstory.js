// ============================================================
// 📖 wdstory.js — ชุดจากเรื่องราว: ชีวิตเกิดเรื่องจริงแล้วได้ชุดที่ผูกกับเรื่องนั้นเข้าตู้เสื้อผ้า (ข้อมูลชุดอยู่ในตู้เสื้อผ้า app.js · เงื่อนไข ['story',key])
//  surpass=ศิษย์เหนือครู · spouse=มีคู่ครอง · near=รอดจากปางตาย (เลือดเหลือ ≤15% แล้วฟื้นกลับ >40% ในปีถัดๆ ไป)
//  expel=ถูกขับออกจากสำนัก · orphan=พ่อแม่จากไปหมดแล้ว · fallen=สหายในปาร์ตี้แฟนตาซีสละชีวิต
//  แต่ละโลกมีชุดของตัวเองต่อเรื่อง (ไม่มีชุดของโลกนี้ = ไม่ได้อะไร) · ได้ครั้งเดียว ใส่ได้ทุกชีวิตในโลกนั้น
// ============================================================
(function(){
const T={
 surpass:S=>!!(S.smaster&&S.smaster.surpass),
 spouse:S=>!!S.spouse,
 expel:S=>!!(S.flags&&S.flags.expelled),
 orphan:S=>(S.age|0)>=6&&Array.isArray(S.parents)&&S.parents.length>0&&S.parents.every(p=>p&&!p.alive),
 fallen:S=>{try{const P=S.mw&&S.mw.fan&&S.mw.fan.x3&&S.mw.fan.x3.party;return Array.isArray(P)&&P.some(p=>p&&!p.alive)}catch(e){return false}},
 near:S=>{const mx=+S.maxHp||100,hp=+S.hp||0;if(hp<=mx*.15){S._wdNear=S.age|0;return false}return S._wdNear!=null&&hp>mx*.4}
};
const LINE={surpass:'อาจารย์ถอดเสื้อคลุมของตัวเองคลุมไหล่คุณ "ต่อจากนี้เจ้าไม่ต้องเดินตามหลังข้าแล้ว"',spouse:'คนข้างกายยื่นห่อผ้ามาให้ ข้างในเป็นชุดที่เย็บเองทีละเข็ม',
 near:'คุณรอดมาได้ เสื้อตัวที่ใส่วันนั้นขาดเป็นรู แต่คุณเลือกปะมันแทนที่จะทิ้ง',expel:'คุณฉีกตราสำนักออกจากอก แต่ยังใส่ชุดนั้นต่อ เพื่อให้จำว่าเคยเป็นใคร',
 orphan:'คุณเก็บเสื้อผ้าของพ่อแม่ไว้ชุดหนึ่ง ใส่แล้วเหมือนยังมีคนยืนข้างหลัง',fallen:'ผ้าคลุมของสหายที่จากไปยังมีกลิ่นกองไฟคืนสุดท้าย คุณห่มมันออกเดินทางต่อ'};
const run=S=>{if(!S||!S.alive||typeof window._wdStory!=='function')return;const got=S._wdSt||(S._wdSt={});
 for(const k in T){if(got[k])continue;let ok=false;try{ok=T[k](S)}catch(e){}if(!ok)continue;got[k]=1;const n=window._wdStory(k);
  if(n)try{log(`📖 ${LINE[k]} · ได้ <b>👘 ${n}</b> เข้าตู้เสื้อผ้า <button class="sysb" onclick="wdOpen()">เปิดตู้</button>`,'good')}catch(e){}}};
const hk=()=>{if(!window.H)return setTimeout(hk,500);H.on('year','wdstory',run)};hk();
})();
try{wReady('wdstory')}catch(e){}
