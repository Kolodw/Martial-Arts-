// ============================================================
// 📦 evd.js — ตัวอ่านเหตุการณ์จาก "ข้อมูล" (แผนอัปเกรดขั้น 1 · docs/rework-plan.md)
//  เหตุการณ์ใหม่ทุกเรื่องเขียนเป็นข้อมูลในไฟล์ชุด w/evp-<ชื่อ>.js ไม่ต้องเขียนฟังก์ชัน
//  โหลดชุดตามโลกที่กำลังเล่น · เดินด้วย H.on('year') · ผลใช้ตัวคิดผลกลางจาก story.js (_story.eff)
//
//  รูปแบบ (ดูตัวอย่างเต็มใน w/evp-beast.js):
//  EVD.pack('ชื่อชุด',[{
//    id:'ไม่ซ้ำ', w:['beast'] | '*', t:'🌕 หัวเรื่อง', x:'เนื้อเรื่อง ใช้ {npc} {cur} {law} {home} {pw} {big} {prev} {ago} ได้',
//    age:[ต่ำสุด,สูงสุด], p:โอกาสต่อปี (0.05), cd:เว้นกี่ปีก่อนเกิดซ้ำ, once:1, need:'ธง', not:'ธง', root:1 (= ไม่สุ่มเอง เกิดจาก next เท่านั้น),
//    o:[{t:'ตัวเลือก', s:'คำใบ้ (ไม่ใส่ก็ได้)', e:{pw:.05,hp:-5,mp:.1,fame:3,karma:2,int:1,cha:1}, set:'ธง', log:'ข้อความผล', next:['id ถัดไป',ต่ำสุดกี่ปี,สูงสุดกี่ปี], chance:[0.6,{ผลถ้าสำเร็จ},{ผลถ้าพลาด},'log สำเร็จ','log พลาด']}]
//  }])
//  ธงเก็บใน S.fx (ชีวิตนี้) · คิวภาคต่อใน S.edq
// ============================================================
(function(){
const X=window._story||{};const eff=X.eff||(()=>''),rnd=X.rnd||((a,b)=>a+Math.floor(Math.random()*(b-a+1))),rp=X.rp||(a=>a[Math.floor(Math.random()*a.length)]);
const E=X.E||(t=>String(t)),strip=X.strip||(t=>String(t||'').replace(/<[^>]+>/g,''));
const W=()=>{try{return X.W?X.W():'murim'}catch(e){return'murim'}};
const P={},ALL=[],BYID={};
const EVD=window.EVD={pack(name,list){P[name]=list;for(const e of list){if(!e||!e.id||BYID[e.id])continue;BYID[e.id]=e;ALL.push(e)}},list:()=>ALL.map(e=>e.id),get:id=>BYID[id],run:id=>fire(BYID[id],true)};
// ชุดที่โหลดตามโลก (ชื่อไฟล์ w/evp-<ชื่อ>.js) · '*' = ทุกโลก
const FILES={'*':['evp-any','evp-nx','evp-fate'],beast:['evp-beast'],xian:['evp-xian','evp-zx'],murim:['evp-zx'],mw:['evp-mlg','evp-zx'],sky:[],soul:[]};
const loaded=new Set();function need(){const w=W();for(const f of(FILES['*']||[]).concat(FILES[w]||[])){if(loaded.has(f))continue;loaded.add(f);try{wLoad(f).catch(()=>loaded.delete(f))}catch(e){loaded.delete(f)}}}
// ---------- ข้อความ ----------
function tx(s,ctx){const w=W();const N=(X.WN&&X.WN[w])||{};return String(s||'').replace(/\{(\w+)\}/g,(m,k)=>ctx[k]!=null?E(ctx[k]):N[k]!=null?N[k]:m)}
function fx(){S.edf=S.edf||{};return S.edf}
function ok(e){if(!e||e.root)return false;const w=W();if(e.w!=='*'&&!(e.w||[]).includes(w))return false;const a=S.age|0;if(e.age&&(a<e.age[0]||a>e.age[1]))return false;
 const f=fx();if(e.need&&!f[e.need])return false;if(e.not&&f[e.not])return false;const l=(S.edcd||{})[e.id];if(l!=null&&(e.once||a-l<(e.cd==null?25:e.cd)))return false;return true}
// ---------- แสดงเหตุการณ์ ----------
function fire(e,force,ctx){if(!e||!S||!S.alive)return false;try{if(!force&&(choice._cur||modalOpen))return false}catch(x){}
 ctx=Object.assign({},ctx||{});if(!ctx.npc){const nm=(X.NAMES&&X.NAMES[W()])||['คนแปลกหน้า'];ctx.npc=rp(nm)}
 S.edcd=S.edcd||{};S.edcd[e.id]=S.age|0;
 const opts=e.o.map(o=>({t:tx(o.t,ctx),s:o.s?tx(o.s,ctx):undefined,f(){let fxT='',lg=o.log;
   if(o.chance){const okk=Math.random()<o.chance[0];fxT=eff(okk?o.chance[1]:o.chance[2]);lg=(okk?o.chance[3]:o.chance[4])||lg;ctx.ok=okk?1:0}else fxT=eff(o.e);
   if(o.set){const f=fx();String(o.set).split(',').forEach(k=>f[k.trim()]=1)}
   if(lg)log(`${tx(lg,ctx)}${fxT}`,o.cls||(fxT.includes('-')?'':'epic'));else if(fxT)log(`${E(strip(e.t))}: ${tx(o.t,ctx)}${fxT}`,'sum');
   if(o.next){const[nid,a,b]=o.next;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id:nid,at:(S.age|0)+rnd(a||1,b||a||3),ctx:{npc:ctx.npc,prev:strip(tx(o.t,ctx)).slice(0,40),pa:S.age|0}})}}}));
 if(ctx.pa!=null)ctx.ago=Math.max(1,(S.age|0)-ctx.pa);
 choice(tx(e.t,ctx),tx(e.x,ctx),opts);return true}
// ---------- เดินทุกปี ----------
H.on('year','evd',()=>{need();if(!S||!S.alive)return;setTimeout(()=>{try{if(choice._cur||modalOpen)return;
  // 1) ภาคต่อที่ถึงคิว (ตรงเวลา ไม่สุ่ม)
  const q=S.edq||[];const i=q.findIndex(x=>(S.age|0)>=x.at);if(i>=0){const it=q.splice(i,1)[0];const e=BYID[it.id];if(e&&fire(e,false,it.ctx))return;if(e)q.push(Object.assign(it,{at:(S.age|0)+1}));return}
  // 2) สุ่มเรื่องใหม่ไม่เกิน 1 เรื่องต่อปี
  const c=ALL.filter(ok);if(!c.length)return;const tot=c.reduce((a,e)=>a+(e.p||.05),0);if(Math.random()>Math.min(.45,tot))return;let r=Math.random()*tot;for(const e of c){r-=(e.p||.05);if(r<=0){fire(e);return}}}catch(x){console.error('evd',x)}},700)});
H.on('life','evd-load',()=>setTimeout(need,300));
need();
try{wReady('evd')}catch(e){}
})();
