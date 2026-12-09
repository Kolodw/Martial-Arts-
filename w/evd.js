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
//  wear:'ชุดนักฆ่า|ชุดโจร' = ขึ้นเฉพาะตอนใส่ชุดในตู้เสื้อผ้าที่ชื่อมีคำใดคำหนึ่ง
//  ch:'hell'|'short'|'regress'|'junk' = เฉพาะโหมด (S.ch) · sect:1/0 = ต้องมี/ไม่มีสำนัก · mws:'zombie'|'hunter|hunterhi' = เฉพาะโลกย่อยยุคปัจจุบัน (_wld.wOf)
//  all:['ธง1','ธง2'] = ต้องมีทุกธง · wsub:'fog'|'fan'|'' = เฉพาะโลกหมอก/แฟนตาซี/ยุคปัจจุบันแท้ (สองโลกนั้นนับเป็น w:'mw')
//  ow:'modern' = เฉพาะผู้ข้ามมิติที่ตื่นความทรงจำแล้วและมาจากโลกนั้น (S.world.k)
//  เพิ่มเติม: grow:1 (ใช้กับ chance) = โอกาสสำเร็จบวกตามขั้นพลังที่เพิ่มขึ้นตั้งแต่ตอนแรกของเส้นเรื่อง (ctx.r0) · nextF:[...] = ภาคต่อเมื่อ chance พลาด · fx:'ชื่อ' = เรียก window._evfx[ชื่อ](ctx,o,e) หลังเลือก (เช่น ฉากตะโกนชื่อท่า)
//  ⚙️ ความสามารถเครื่องยนต์ v2 (ขั้น 2 · ดู tools/evscan.mjs):
//   if:{money:50,int:50,cha:40,realm:2,karma:-10,age:[a,b],flag:'ธง',no:'ธง',sect:1} = ตัวเลือกขึ้นเฉพาะเมื่อผ่านเงื่อนไข (ตัวเลข = อย่างน้อยเท่านี้ · karma ติดลบ = ไม่เกิน)
//   pay:50 = จ่ายเงินตอนเลือก (ใส่ {pay} ในข้อความได้) · fight:{n:'ชื่อศัตรู',p:[ฐาน,ต่ออายุ]} + win:{e,set,log,next} / lose:{…} = ต่อสู้จริงด้วย fight() ของเกม
//  ธงเก็บใน S.fx (ชีวิตนี้) · คิวภาคต่อใน S.edq
//  ภาพฉาก (ไม่ใส่ก็ได้ ระบบเดาจากข้อความให้): sc:{who:['nem'|'master'|'parents'|'spouse'|'kid'|'beggar'|'merchant'|'monk'|'taoist'|'soldier'|'police'|'bandit'|'official'|'doctor'|'elder'|'beauty'|'youth'|'child'],
//    crowd:'wedding'|'funeral'|'arena'|'festival', prop:['fire','chest',...], mood:'joy'|'fight'|'sad'|'hurt'|'shock'|'train', wx:'snow'|'rain'|'leaves'|'petals',
//    storm:1 (ฉากก่อนศึก), bolts:จำนวนสายฟ้าทัณฑ์, brew:'gold'|'good'|'bad', show:1 (ชูอาวุธ), mem:1|back:1|past:1 (ความทรงจำ/กลับที่เดิม/ชาติก่อน), place:'burn'|'raid'}
//    ใส่ในตัวเลือกได้ด้วย (o.sc) + act:'help'|'flee'|'fight'|'bow'|'refuse'|'take' = ท่าของตัวเราหลังเลือก (pxe.js)
// ============================================================
(function(){
const X=window._story||{};const eff=X.eff||(()=>''),rnd=X.rnd||((a,b)=>a+Math.floor(Math.random()*(b-a+1))),rp=X.rp||(a=>a[Math.floor(Math.random()*a.length)]);
const E=X.E||(t=>String(t)),strip=X.strip||(t=>String(t||'').replace(/<[^>]+>/g,''));
const W=()=>{try{return X.W?X.W():'murim'}catch(e){return'murim'}};
const P={},ALL=[],BYID={};
const EVD=window.EVD={pack(name,list){P[name]=list;for(const e of list){if(!e||!e.id||BYID[e.id])continue;BYID[e.id]=e;ALL.push(e)}},list:()=>ALL.map(e=>e.id),get:id=>BYID[id],run:id=>fire(BYID[id],true)};
// ชุดที่โหลดตามโลก (ชื่อไฟล์ w/evp-<ชื่อ>.js) · '*' = ทุกโลก
const FILES={'*':['evp-mode2','evp-owfit','evp-wear','evp-any','evp-nx','evp-fate','evp-late','evp-mth','evp-x4','evp-r20','evp-r20b','evp-rz','evp-mgf','evp-r20c','evp-era6'],beast:['evp-bst4','evp-beast','evp-wx','evp-w3','evp-bst2','evp-w5','evp-bst3'],xian:['evp-xi3','evp-mu3','evp-god','evp-god2','evp-xian','evp-zx','evp-slap','evp-pv','evp-pv2'],murim:['evp-mu3','evp-zx','evp-slap','evp-pv','evp-pv2'],mw:['evp-mw4','evp-mlg','evp-zx','evp-wx','evp-w2','evp-isle','evp-fog2','evp-fan2','evp-w3','evp-w5'],sky:['evp-sky3','evp-wx','evp-w2','evp-w3','evp-w5'],soul:['evp-soul3','evp-soul2','evp-wx','evp-w2','evp-w3','evp-w5']};
const loaded=new Set();function need(){const w=W();for(const f of(FILES['*']||[]).concat(FILES[w]||[])){if(loaded.has(f))continue;loaded.add(f);try{wLoad(f).catch(()=>loaded.delete(f))}catch(e){loaded.delete(f)}}}
// ---------- ข้อความ ----------
// แฟนตาซี/หมอก ถูกนับเป็น 'mw' → ใช้คำเฉพาะโลกจากธง wk_fan/wk_fog (ตั้งโดย will.js)
const WX={fan:{cur:'เหรียญทอง',law:'อัศวินรักษาเมือง',home:'หมู่บ้าน',pw:'มานา',sect:'กิลด์',big:'ผู้กล้าระดับ S'},fog:{cur:'ปอนด์',law:'ผู้ตรวจการ',home:'ตรอกบ้าน',pw:'พลังเหนือธรรมชาติ',sect:'สมาคม',big:'คนดังของเมือง'}},NX={fan:['ลีออน','เอเรีย','ไคล์','ซีเลีย','โรวัน'],fog:['อาเธอร์ เกรย์','เอเลนอร์ ไวต์','ฮิวโก้ เบลค','ไอรีน มอส']};
const sub=()=>{try{const f=(S&&S.edf)||{};return f.wk_fan?'fan':f.wk_fog?'fog':''}catch(e){return''}};
function tx(s,ctx){const w=W(),u=w==='mw'?sub():'';const N=(u&&WX[u])||(X.WN&&X.WN[w])||{};return String(s||'').replace(/\{(\w+)\}/g,(m,k)=>ctx[k]!=null?E(ctx[k]):N[k]!=null?N[k]:m)}
function fx(){S.edf=S.edf||{};return S.edf}
// 🏛️ ป้ายราชวังแดนเทพบนตัวเลือก (fx:'gd' / gdmg ok) → ผู้เล่นรู้ก่อนเลือกว่าใครชอบ
const GDP={sun:'☀️',moon:'🌙',star:'✨'};
function gdTag(o,s){try{const g=o.fx==='gd'?o.gd:o.fx==='gdmg'?(o.ok&&o.ok.gd):null;if(!g)return s;const t=Object.keys(GDP).filter(k=>g[k]).map(k=>`${GDP[k]}${g[k]>0?'+':'−'}${Math.abs(g[k])}`).join(' ');if(!t)return s;const lb=o.fx==='gdmg'?`ถ้าผ่าน ${t}`:t;return s?`${s} · ${lb}`:lb}catch(e){return s}}
function cond(c){if(!c)return true;try{const f=fx(),a=S.age|0;for(const k in c){const v=c[k];
  if(k==='age'){if(a<v[0]||a>v[1])return false}else if(k==='flag'){if(!f[v])return false}else if(k==='no'){if(f[v])return false}
  else if(k==='realm'){if((typeof realmIdx==='function'?realmIdx():0)<v)return false}else if(k==='sect'){if(!!S.faction!==!!v)return false}
  else if(k==='karma'){if(v<0?(S.karma|0)>v:(S.karma|0)<v)return false}else if((+S[k]||0)<v)return false}return true}catch(e){return false}}
function branch(r,ctx,e){if(!r)return'';let t='';try{t=eff(r.e||{})}catch(x){}if(r.set){const f=fx();String(r.set).split(',').forEach(k=>f[k.trim()]=1)}
 if(r.next){const[nid,a,b]=r.next;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id:nid,at:(S.age|0)+rnd(a||1,b||a||3),ctx:{npc:ctx.npc,pa:S.age|0,r0:ctx.r0,ok:ctx.ok}})}
 if(r.log)log(`${tx(r.log,ctx)}${t}`,r.cls||(t.includes('-')?'':'epic'));else if(t)log(`${E(strip(e.t))}${t}`,'sum');return t}
function ok(e){if(!e||e.root)return false;try{if(window._wg&&!window._wg.ev(e))return false}catch(x){}const w=W();if(e.w!=='*'&&!(e.w||[]).includes(w))return false;const a=S.age|0;if(e.age&&(a<e.age[0]||a>e.age[1]))return false;
 const f=fx();if(f.r20_in&&!/^r20/.test(e.id))return false;try{const bf=S.pvK&&S.pvK.x&&S.pvK.x.p3&&S.pvK.x.p3.bf;if(bf&&bf<100&&!/^(pvu_|r20)/.test(e.id)&&Math.random()*100>bf)return false}catch(x){}if(e.ow&&!(S.ow&&S.awake&&S.world&&S.world.k===e.ow))return false;if(e.wear){let n='';try{n=window._wdCurName?window._wdCurName():''}catch(x){}if(!n||!String(e.wear).split('|').some(t=>n.includes(t)))return false}if(e.need&&!f[e.need])return false;if(e.all&&e.all.some(k=>!f[k]))return false;if(e.wsub!=null&&W()==='mw'&&sub()!==e.wsub)return false;if(e.ch&&!String(e.ch).split('|').includes(S.ch||''))return false;if(e.sect!=null&&!!S.faction!==!!e.sect)return false;if(e.mws){let k='';try{k=W()==='mw'&&window._wld&&_wld.wOf?_wld.wOf(S.mw):''}catch(x){}if(!k||!String(e.mws).split('|').includes(k))return false}if(e.not&&f[e.not])return false;const l=(S.edcd||{})[e.id];if(l!=null&&(e.once||a-l<(e.cd==null?25:e.cd)))return false;return true}
// ---------- แสดงเหตุการณ์ ----------
function fire(e,force,ctx){if(!e||!S||!S.alive)return false;try{if(!force&&(choice._cur||modalOpen))return false}catch(x){}
 ctx=Object.assign({},ctx||{});if(ctx.r0==null){try{ctx.r0=realmIdx()}catch(x){ctx.r0=0}}if(!ctx.npc){const u=W()==='mw'?sub():'';const nm=(u&&NX[u])||(X.NAMES&&X.NAMES[W()])||['คนแปลกหน้า'];ctx.npc=rp(nm)}
 S.edcd=S.edcd||{};S.edcd[e.id]=S.age|0;
 if(e.o.some(o=>o.pay))ctx.pay=(typeof fmtM==='function'?fmtM:String)(e.o.find(o=>o.pay).pay);
 const opts=e.o.filter(o=>cond(o.if)&&(!o.pay||(+S.money||0)>=o.pay)).map(o=>({t:tx(o.t,ctx),s:gdTag(o,o.s?tx(o.s,ctx):undefined),sc:o.sc,_pc:o.chance?o.chance[0]:null,f(){let fxT='',lg=o.log;if(o.sc){try{window._pxe&&window._pxe.cue(o.sc,9000)}catch(x){}}
   if(o.pay)S.money=(+S.money||0)-o.pay;
   if(o.fight){let won=false;try{const P=o.fight.p||[50,10];won=!!fight(tx(o.fight.n,ctx),P[0]+(S.age|0)*(P[1]||0))}catch(x){won=Math.random()<.5}ctx.ok=won?1:0;if(o.e)fxT=eff(o.e);if(o.log)log(`${tx(o.log,ctx)}${fxT}`,'sum');branch(won?o.win:o.lose,ctx,e);if(o.set){const f=fx();String(o.set).split(',').forEach(k=>f[k.trim()]=1)}return}
   if(o.chance){let pc=o.chance[0];if(o.grow){try{const r0=ctx.r0!=null?ctx.r0:realmIdx();pc=Math.max(.12,Math.min(.95,pc+(realmIdx()-r0)*.22+(X.grow?X.grow():0)))}catch(x){}}const okk=Math.random()<pc;fxT=eff(okk?o.chance[1]:o.chance[2]);fxT+=` <small style="opacity:.6">🎲 ${typeof LANG!=='undefined'&&LANG==='en'?'odds':'โอกาส'} ${Math.round(pc*100)}%</small>`;lg=(okk?o.chance[3]:o.chance[4])||lg;ctx.ok=okk?1:0}else fxT=eff(o.e);
   if(o.set){const f=fx();String(o.set).split(',').forEach(k=>f[k.trim()]=1)}
   if(o.fx&&window._evfx&&typeof window._evfx[o.fx]==='function'){try{window._evfx[o.fx](ctx,o,e)}catch(x){console.error('evfx',x)}}
   if(lg)log(`${tx(lg,ctx)}${fxT}`,o.cls||(fxT.includes('-')?'':'epic'));else if(fxT)log(`${E(strip(e.t))}: ${tx(o.t,ctx)}${fxT}`,'sum');
   const nxt=(o.nextF&&ctx.ok===0)?o.nextF:o.next;
   if(nxt){const[nid,a,b]=nxt;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id:nid,at:(S.age|0)+rnd(a||1,b||a||3),ctx:{npc:ctx.npc,prev:strip(tx(o.t,ctx)).slice(0,40),pa:S.age|0,r0:ctx.r0,ok:ctx.ok}})}}}));
 if(!opts.length)return false;
 if(ctx.pa!=null)ctx.ago=Math.max(1,(S.age|0)-ctx.pa);
 try{window._pxe&&window._pxe.ev(e,ctx)}catch(x){}
 window._evdChain=ctx.pa!=null?1:0;try{choice(tx(e.t,ctx),tx(e.x,ctx),opts)}finally{window._evdChain=0}return true}
// ---------- เดินทุกปี ----------
H.on('year','evd',()=>{need();if(!S||!S.alive)return;setTimeout(()=>{try{if(choice._cur||modalOpen)return;
  // 1) ภาคต่อที่ถึงคิว (ตรงเวลา ไม่สุ่ม)
  const q=S.edq||[];const i=q.findIndex(x=>(S.age|0)>=x.at);if(i>=0){const it=q.splice(i,1)[0];const e=BYID[it.id];if(e&&fire(e,false,it.ctx))return;if(e)q.push(Object.assign(it,{at:(S.age|0)+1}));return}
  // 2) สุ่มเรื่องใหม่ไม่เกิน 1 เรื่องต่อปี
  const c=ALL.filter(ok);if(!c.length)return;const tot=c.reduce((a,e)=>a+(e.p||.05),0);if(Math.random()>Math.min(.45,tot))return;
  // กันเรื่องซ้ำข้ามชีวิต: น้ำหนักตามจำนวนครั้งที่เคยเจอ (ใช้ตัวนับเดียวกับเหตุการณ์หลัก murim_evseen) · เรื่องที่ไม่เคยเจอได้เปรียบ
  const wt=e=>{const b=e.p||.05;try{return typeof evW==='function'?evW('ed:'+e.id,b):b}catch(x){return b}};const T2=c.reduce((a,e)=>a+wt(e),0);let r=Math.random()*T2;for(const e of c){r-=wt(e);if(r<=0){try{if(typeof newTag==='function')newTag('ed:'+e.id);if(typeof evMark==='function')evMark('ed:'+e.id)}catch(x){}fire(e);return}}}catch(x){console.error('evd',x)}},700)});
H.on('life','evd-load',()=>setTimeout(need,300));
need();
try{wReady('evd')}catch(e){}
})();
