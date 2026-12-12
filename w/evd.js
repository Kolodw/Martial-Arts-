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
//  fac:'ภูผาขาว|เมฆม่วง' = เฉพาะคนที่อยู่สำนักที่ชื่อตรง (regex) · sp:1 = ต้องมีคู่ชีวิต · {sp} ชื่อคู่ชีวิต · {fac} ชื่อสำนัก · {mst} ชื่ออาจารย์ประจำชีวิต (S.mstN)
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
const EVD=window.EVD={pack(name,list){P[name]=list;for(const e of list){if(!e||!e.id||BYID[e.id])continue;BYID[e.id]=e;ALL.push(e)}},list:()=>ALL.map(e=>e.id),get:id=>BYID[id],run:(id,ctx)=>fire(BYID[id],true,ctx)};
// ชุดที่โหลดตามโลก (ชื่อไฟล์ w/evp-<ชื่อ>.js) · '*' = ทุกโลก
const FILES={'*':['evp-mode2','evp-echo-all','evp-echo-multi','evp-bond','evp-owfit','evp-wear','evp-any','evp-nx','evp-fate','evp-late','evp-mth','evp-x4','evp-r20','evp-r20b','evp-rz','evp-mgf','evp-r20c','evp-era6'],beast:['evp-bst4','evp-beast','evp-wx','evp-w3','evp-bst2','evp-w5','evp-bst3','evp-echo-bss'],xian:['evp-xi3','evp-mu3','evp-god','evp-god2','evp-xian','evp-zx','evp-slap','evp-pv','evp-pv2','evp-echo-mx','evp-xm'],murim:['evp-mu3','evp-zx','evp-slap','evp-pv','evp-pv2','evp-echo-mx'],mw:['evp-mw4','evp-mlg','evp-zx','evp-wx','evp-w2','evp-isle','evp-fog2','evp-fan2','evp-w3','evp-w5','evp-echo-mw'],sky:['evp-sky3','evp-wx','evp-w2','evp-w3','evp-w5','evp-echo-bss'],soul:['evp-soul3','evp-soul2','evp-wx','evp-w2','evp-w3','evp-w5','evp-echo-bss']};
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
 if(r.next){const[nid,a,b]=r.next;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id:nid,scope:typeof nid==='string'&&nid.startsWith('ink_')?UI()?.scope():undefined,at:(S.age|0)+rnd(a||1,b||a||3),ctx:{npc:ctx.npc,prev:ctx.chosen,pa:S.age|0,r0:ctx.r0,ok:ctx.ok}})}
 if(r.log)log(`${tx(r.log,ctx)}${t}`,r.cls||(t.includes('-')?'':'epic'));else if(t)log(`${E(strip(e.t))}${t}`,'sum');return t}
function ok(e){if(!e||e.root)return false;try{if(window._wg&&!window._wg.ev(e))return false}catch(x){}const w=W();if(e.w!=='*'&&!(e.w||[]).includes(w))return false;const a=S.age|0;if(e.age&&(a<e.age[0]||a>e.age[1]))return false;
 const f=fx();if(f.r20_in&&!/^r20/.test(e.id))return false;try{const bf=S.pvK&&S.pvK.x&&S.pvK.x.p3&&S.pvK.x.p3.bf;if(bf&&bf<100&&!/^(pvu_|r20)/.test(e.id)&&Math.random()*100>bf)return false}catch(x){}if(e.ow&&!(S.ow&&S.awake&&S.world&&S.world.k===e.ow))return false;if(e.wear){let n='';try{n=window._wdCurName?window._wdCurName():''}catch(x){}if(!n||!String(e.wear).split('|').some(t=>n.includes(t)))return false}if(e.need&&!f[e.need])return false;if(e.all&&e.all.some(k=>!f[k]))return false;if(e.wsub!=null&&W()==='mw'&&sub()!==e.wsub)return false;if(e.ch&&!String(e.ch).split('|').includes(S.ch||''))return false;if(e.sect!=null&&!!S.faction!==!!e.sect)return false;if(e.fac&&!(S.faction&&new RegExp(e.fac).test(String(S.faction.n||''))))return false;if(e.sp&&!S.spouse)return false;if(e.mws){let k='';try{k=W()==='mw'&&window._wld&&_wld.wOf?_wld.wOf(S.mw):''}catch(x){}if(!k||!String(e.mws).split('|').includes(k))return false}if(e.not&&f[e.not])return false;const l=(S.edcd||{})[e.id];if(l!=null&&(e.once||a-l<(e.cd==null?25:e.cd)))return false;return true}
// Root-only sequels never enter the random pool. Option ordinals refer to the original pack.
const memoryRoutes={
 'u3m3:0':['ink_apprentice',3,6,'ศิษย์ใหม่จำได้ว่าคุณเปิดประตูรับเขา'],
 'u3m3:1':['ink_refused',3,6,'ผู้ท้าชิงจำคำปฏิเสธของคุณได้'],
 'b3c2:0':['ink_pack',1,2,'พี่น้องจำเสียงเตือนของคุณได้'],
 'k3n2:0':['ink_family',2,4,'ญาติจำได้ว่าคุณเคยให้ที่พัก'],
 'k3n2:1':['ink_move',2,4,'ญาติยังจำวันขนของหนีเขตรังสีได้'],
 'm4n1:1':['ink_rent',2,4,'คุณยังมีทางเลือกเมื่อสัญญาเช่าหมด'],
 'm4n1:2':['ink_home',2,4,'ครอบครัวจำได้ว่าคุณกลับมาอยู่ด้วย'],
 'r2m1:1':['ink_luck',2,5,'จำวันพลิกชะตาทางการเงินได้'],
 'r2m1:2':['ink_love',2,5,'ยังจำเสียงคนสำคัญในชาติก่อนได้'],
 'h2f1:1':['ink_fire',1,2,'ความอุ่นจากพลังชีวิตยังหลงเหลือ'],
 'isl_2:1':['ink_readers',2,4,'คำบอกเล่าของคุณไปถึงผู้อ่าน'],
 'fc1:1':['ink_closed',2,4,'คุณเดินผ่านคดีแรกไปโดยไม่ได้ตรวจรอยเท้า'],
 'g2a1:2':['ink_silence',1,2,'ตำหนักยังรอคำตอบจากคุณ'],
 'any_map:1':['ink_sold',2,5,'ผู้ซื้อเก็บแผนที่ครึ่งนั้นไว้']
};
const roots=[];
function chapter(id,t,x,a,b,sc={}){
 roots.push({id,root:1,w:'*',t,x,sc,o:[a,b].map(([t,e,log,bond])=>({t,e,log,bond}))})
}
chapter('ink_apprentice','สมุดของศิษย์ที่รู้ทาง','ศิษย์ที่เคยอ่านท่าคุณออกนำสมุดมาให้ ทุกหน้ามีคำแก้จังหวะผิด เขาขออนุญาตให้ศิษย์รุ่นถัดไปอ่านด้วย',
 ['เผยแพร่ในนามของเขา',{fame:8,karma:3},'ศิษย์ลงชื่อคุณไว้ข้างชื่อเขา','ศิษย์ไว้ใจคุณมากขึ้น'],
 ['เก็บไว้ฝึกกันสองคน',{pw:.04,int:2},'คุณสองคนฝึกจนไม่มีใครอ่านทางเดิมได้','คุณกับศิษย์มีวิชาร่วมกัน'],{who:['youth']})
chapter('ink_refused','คนที่ไม่ได้เป็นศิษย์','ชายหนุ่มที่คุณปฏิเสธกลับมาพร้อมศิษย์ของตัวเอง เขาขอแลกเคล็ดวิชาในฐานะผู้เสมอกัน',
 ['แลกเปลี่ยนอย่างเปิดใจ',{int:3,cha:2},'คู่แข่งเก่ากลายเป็นสหาย','คู่แข่งยอมรับคุณเป็นสหาย'],
 ['ขอประลองกระชับมิตร',{hp:-6,fame:8},'การประลองจบลงพร้อมเสียงปรบมือ','คู่แข่งยังอยากท้าคุณอีก'],{who:['youth']})
chapter('ink_pack','เสียงเตือนที่คุ้นเคย','พี่น้องส่งเสียงที่คุณเคยใช้เตือนภัย คราวนี้เงาใหญ่กำลังผ่านเหนือหัวคุณ',
 ['หมอบตามสัญญาณ',{int:2},'เงาผ่านไปโดยไม่มีใครเห็นคุณ'],
 ['พาตัวเล็กเข้าที่กำบัง',{hp:-3,karma:4},'ทั้งฝูงพ้นจากที่โล่ง','ฝูงเชื่อสัญญาณของคุณ'])
chapter('ink_family','ห้องว่างหลังอพยพ','ญาติที่คุณเคยให้ที่พักตั้งหลักได้แล้ว เขาเสนอตัวช่วยดูแลบ้านหรือคืนค่าใช้จ่ายบางส่วน',
 ['ให้ช่วยดูแลบ้าน',{cha:3},'คุณได้เวลากลับคืนมา','ญาติยังแวะมาดูแลกัน'],
 ['รับค่าใช้จ่ายคืน',{mp:.05},'บัญชีค่าใช้จ่ายครั้งนั้นปิดลง'])
chapter('ink_move','เส้นทางอพยพ','ญาติส่งแผนที่ที่จดไว้ตอนคุณช่วยขนของมาให้ มีชุมชนใหม่ตั้งอยู่สุดเส้นทาง',
 ['ส่งแผนที่ให้ศูนย์อพยพ',{fame:5,karma:2},'ครอบครัวที่ตามมาได้ใช้เส้นทางนี้'],
 ['เดินทางไปสำรวจ',{hp:-4,int:4},'คุณบันทึกทางผ่านเขตรังสีไว้ครบแล้ว'])
chapter('ink_rent','หมดสัญญาเช่า','เจ้าของห้องใกล้ที่ทำงานเสนอส่วนลดถ้าคุณช่วยดูแลผู้เช่ารายใหม่',
 ['รับงานแลกส่วนลด',{mp:.04,hp:-3},'คุณจ่ายค่าเช่าน้อยลงแต่ต้องกลับดึก'],
 ['ย้ายไปอยู่กับเพื่อน',{cha:2},'คุณได้เพื่อนร่วมบ้านคนใหม่'])
chapter('ink_home','เงินเก็บก้อนแรก','พ่อแม่ชวนเอาเงินที่คุณเก็บได้ตอนอยู่บ้านมาช่วยปรับปรุงบ้าน',
 ['ช่วยออกค่าใช้จ่าย',{mp:-.04,karma:3,cha:2},'มื้อเย็นวันนั้นทุกคนได้นั่งโต๊ะเดียวกัน'],
 ['ลงแรงแทน',{hp:-4,int:2},'คุณได้เรียนรู้งานซ่อมบ้านด้วยตัวเอง'])
chapter('ink_luck','วันที่จำได้','วันที่เคยพลิกชะตาในชาติก่อนมาถึง แต่คนรอบข้างตัดสินใจต่างออกไปแล้ว',
 ['ใช้ความทรงจำหาจังหวะ',{mp:.06},'คุณคว้าโอกาสได้ก่อนคนอื่น'],
 ['จดสิ่งที่เปลี่ยนไป',{int:3},'คุณเห็นความต่างระหว่างสองชีวิต'])
chapter('ink_love','เสียงหนึ่งในความทรงจำ','คุณจำเสียงที่ตั้งใจเก็บไว้ได้อีกครั้ง แต่ยังไม่แน่ใจว่าเป็นคนเดิมหรือไม่',
 ['ลองทักทาย',{cha:3},'บทสนทนาใหม่เริ่มขึ้นโดยไม่ต้องอ้างอดีต'],
 ['ปล่อยให้เป็นความทรงจำ',{int:2},'คุณเลือกเก็บอดีตไว้กับตัวเอง'])
chapter('ink_fire','ไออุ่นสุดท้าย','ไฟที่แลกด้วยพลังชีวิตกำลังมอด คุณจะใช้ไออุ่นที่เหลืออย่างไร',
 ['แบ่งให้ผู้ร่วมทาง',{karma:4},'ผู้ร่วมทางผ่านความหนาวมาได้','ผู้ร่วมทางจำสิ่งที่คุณแบ่งให้'],
 ['ประคองสติตัวเอง',{int:3},'คุณรักษาสติไว้จนผ่านคืนหนาว'])
chapter('ink_readers','จดหมายถึงผู้รอดชีวิต','ผู้อ่านหนังสือเรื่องเกาะส่งจดหมายมาขอคำแนะนำ',
 ['เปิดวงเล่าเรื่อง',{fame:6,hp:-3},'ประสบการณ์ของคุณช่วยเตือนคนรุ่นหลัง'],
 ['เขียนตอบทีละฉบับ',{cha:2,karma:2},'คำตอบของคุณถูกเก็บไว้อย่างดี'])
chapter('ink_closed','ข่าวคดีเย็บปาก','หนังสือพิมพ์ลงข่าวคดีที่คุณเคยเดินผ่าน คุณพอจำเวลาในวันนั้นได้ แม้ไม่ได้เก็บหลักฐาน',
 ['ส่งเวลาที่จำได้ให้ผู้ตรวจการ',{karma:2,fame:2},'ผู้ตรวจการรับคำให้การไว้'],
 ['เก็บข่าวไว้เปรียบเทียบเอง',{int:2},'คุณเริ่มเห็นช่องว่างในรายงาน'])
chapter('ink_silence','คำร้องจากเบื้องล่าง','หลังคุณเดินจากตำหนักอสุนี คำร้องขอความเป็นธรรมก็ถูกส่งตามมา',
 ['รับฟังคำร้องเอง',{hp:-4,karma:4},'ชาวบ้านได้เล่าปัญหาจนจบ'],
 ['ส่งต่อให้สภาเทพ',{fame:2,int:1},'สภาเทพรับเรื่องเข้าพิจารณา'])
chapter('ink_sold','ข่าวจากเจ้าของแผนที่','คนที่ซื้อแผนที่ไปพบอีกครึ่งแล้ว เขาเสนอให้คุณช่วยอ่านรอยต่อ',
 ['ช่วยอ่านโดยไม่คิดเงิน',{int:2,karma:2},'ทั้งคู่เห็นเส้นทางที่ซ่อนอยู่','ผู้ซื้อจำความช่วยเหลือของคุณได้'],
 ['ขอส่วนแบ่งเป็นค่าตอบแทน',{mp:.04},'คุณได้รับส่วนแบ่งตามสัญญา'])

function expand(e,ctx){
 const f=S.edf||{},extra=[];
 const add=(t,eff,log,next,set,bond)=>extra.push({t,e:eff,log,next,set,bond});
 if(e.id==='u3m2'){
  const next=['u3m3',2,4];
  if(f.u3_feint)add('หลอกจังหวะอย่างที่ซ้อมไว้',{fame:10,int:2},'เขาขยับตามภาพวาดก่อนคุณออกท่า แล้วหยุดยอมรับความพ่ายแพ้',next,'u3_read','ผู้ท้าชิงเริ่มนับถือคุณ');
  if(f.u3_new&&ctx.ok===1)add('ใช้ท่าใหม่ที่ไม่มีในบันทึก',{fame:14,pw:.02},'ท่าที่ไม่มีในภาพทำให้เขาตามไม่ทัน',next,'u3_read','ผู้ท้าชิงยอมรับวิชาใหม่');
  if(f.u3_new&&ctx.ok===0)add('ยอมรับว่าท่าใหม่ยังไม่พร้อม ขอแลกบันทึก',{int:4,fame:-2},'เขายอมเปิดบันทึกให้ดู คุณพบจังหวะที่ทำให้ข้อมือเจ็บ',next,'u3_notes');
  if(f.u3_hunt)add('บอกชื่อผู้ว่าจ้าง แล้วขอเจรจา',{cha:3,karma:2},'ชายหนุ่มยอมเล่าว่าเหตุใดเขาจึงตามศึกษาคุณ',next,'u3_talk','คู่แข่งยอมเปิดใจ');
 }
 if(e.id==='u3s3'&&f.u3_secret)add('นำห่อยาให้ผู้อาวุโสตรวจ',{fame:9,karma:4},'การชิงตำแหน่งหยุดลงเพื่อตรวจห่อยา',['u3s4',2,4],'u3_proof','ผู้อาวุโสเชื่อคำให้การของคุณ');
 if(e.id==='u3s4'&&f.u3_head)add('ใช้อำนาจเจ้าสำนักเปิดสภาศิษย์',{mp:-.04,fame:12},'ศิษย์สองฝ่ายได้เจรจาต่อหน้าเจ้าสำนัก',null,'u3_council');
 if(e.id==='s3t2'&&f.s3_team&&!f.s3_solo)add('ส่งสัญญาณที่ซ้อมกับ{npc}ทุกเย็น',{fame:6,cha:2},'{npc}ตั้งรับทันที ทั้งทีมผ่านคืนนี้ไปด้วยกัน',['s3t3',2,3],'s3_trust','{npc}เชื่อใจสัญญาณของคุณ');
 if(e.id==='x3a2'&&f.x3_pill)add('เล่าถึงปีที่ยาต่ออายุคืนให้เพื่อน',{cha:3,karma:3},'ลูกหลานของ{npc}ชวนคุณนั่งฟังเรื่องช่วงสุดท้ายของเขา',['x3a3',20,40],'x3_kin','ครอบครัวของ{npc}จำคุณได้');
 if(e.id==='fa_fh2'&&f.fh_bmint)add('ให้มิ้นท์ช่วยหาทางอ้อมกลับไปหาเติ้ล',{hp:-6,cha:3,karma:3},'คุณกับมิ้นท์พบทางแคบที่พาเติ้ลออกมาได้',['fa_fh3',3,6],'fh_tle','เติ้ลจำได้ว่าคุณกลับมา');
 if(e.id==='fc2'&&f.fc_on)add('เทียบรอยเท้ากับที่เคยตรวจในคดีแรก',{int:3,fame:3},'คุณส่งจุดที่ต้องตรวจซ้ำให้ผู้ตรวจการ',['fc3',1,3],'ink_prints');
 if(e.id==='j2a2'&&f.j2_trade)add('เจรจาแบ่งรายได้กับช่าง',{mp:.12,cha:3},'คุณหาลูกค้า ช่างรับหน้าที่ผลิต',['j2a3',2,4],'ink_partner');
 if(e.id==='m4n2'&&f.m4_home)add('นำสัญญาเดิมไปขอยืดเวลาผ่อน',{mp:-.02,int:1},'ค่างวดเบาลงในตอนนี้ แต่คุณยังต้องจ่ายดอกเบี้ยอีกนาน',['ink_debt',3,4],'ink_debt');
 if(e.id==='u3m3'&&f.u3_talk)add('ให้เขาไปหาผู้ว่าจ้างด้วยกันในฐานะสหาย',{cha:4,int:2},'ครั้งนี้เขาเดินข้างคุณโดยไม่ต้องคุกเข่า',null,'ink_ally','อดีตคู่แข่งกลายเป็นสหาย');
 if(e.id==='u3m3'&&f.u3_notes)add('ชวนกันเขียนตำราจากบันทึกที่แลกไว้',{fame:6,int:3},'หน้าสุดท้ายลงชื่อคุณสองคน',null,'ink_manual','คุณกับเขาเป็นผู้ร่วมเขียนตำรา');
 if(e.id==='u3s4'&&f.u3_proof)add('ให้ผู้อาวุโสที่รับห่อยาเป็นคนกลาง',{karma:4,fame:6},'สองฝ่ายยอมฟังคนที่เคยตรวจหลักฐานด้วยตัวเอง',null,'ink_mediator');
 if(e.id==='s3t3'&&f.s3_trust)add('ฝากแนวรับไว้กับ{npc}เหมือนคืนเฝ้าค่าย',{hp:-5,fame:10},'{npc}รับสัญญาณได้ในพริบตา ทีมคุณเข้าประจำตำแหน่งทันเวลา',['s3t4',2,4],'ink_team','เพื่อนร่วมทีมยังจำสัญญาณเดิมได้');
 if(e.id==='x3a3'&&f.x3_kin)add('เล่าเรื่องบรรพบุรุษของเขาแล้วรับเป็นศิษย์',{karma:3,int:2},'เด็กหนุ่มจำเรื่องที่ครอบครัวเล่ามาได้ คุณเปิดประตูรับเขา',null,'ink_heir','สายสัมพันธ์กับครอบครัวนี้ยืนยาวถึงรุ่นเหลน');
 if(e.id==='j2a3'&&f.ink_partner)add('ให้ช่างที่เคยร่วมงานเป็นหุ้นส่วน',{mp:.10,cha:2},'คุณส่งสัญญาให้ช่างร่วมลงชื่อด้วย',['j2a4',2,4],'ink_shop','ช่างได้ส่วนแบ่งและร่วมดูแลร้าน');
 if(e.id==='fc3'&&f.ink_prints)add('ตามรอยรองเท้าคู่เดิมไปที่หลังร้าน',{int:3,hp:-3},'รอยเท้าพาไปถึงทางส่งของ คุณจดเส้นทางไว้ในสมุด',['fc4',1,2],'ink_trail');
 return e.o.concat(extra)
}
chapter('ink_debt','ดอกเบี้ยที่เลื่อนไว้','ธนาคารส่งยอดดอกเบี้ยส่วนที่เพิ่มจากการยืดเวลาผ่อนมาให้',
 ['จ่ายยอดส่วนนี้ทันที',{mp:-.07},'คุณจ่ายดอกเบี้ยก้อนนี้ครบแล้ว'],
 ['ทำงานเพิ่มเพื่อจ่าย',{hp:-8},'คุณใช้รายได้จากงานพิเศษจ่ายดอกเบี้ย'])
EVD.pack('ink-life',roots);

const UI=()=>window._storyImpact;
// ⚔️ พลังศัตรู: p:[ฐาน,ต่ออายุ] (เดิม) · r:0.9 = เทียบพลังผู้เล่นเอง (ยากเท่ากันทุกสาย) · k:1 = เทียบคนทั่วไปวัยเดียวกัน (ฝึกหนัก/ของดี ชนะง่ายขึ้น)
function fEp(F){try{if(F.r){const T=myPow();return Math.max(10,Math.round(T*F.r))}if(F.k){const a=Math.max(14,S.age|0);return Math.round(330*Math.exp(.077*(a-19))*F.k)}}catch(x){}const P=F.p||[50,10];return P[0]+(S.age|0)*(P[1]||0)}
function myPow(){try{return typeof fightPow==='function'?+fightPow()||0:+total()||0}catch(x){return 0}}
// โอกาสชนะโดยประมาณจากสูตร fight() ของ app.js: my=fightPow·U(.7,1.3) เทียบ en=ep·U(.7,1.3) (ไม่นับผู้ช่วย/ปืน → ค่าจริงมักดีกว่า)
function fOdds(ep){const T=myPow();if(!(T>0)||!(ep>0))return null;const h=(typeof chOn==='function'&&chOn('hell'))?1.25:1;let w=0;const n=24;for(let i=0;i<n;i++){const a=T*(.7+.6*(i+.5)/n);for(let j=0;j<n;j++)if(a>=ep*h*(.7+.6*(j+.5)/n))w++}return{my:T,en:ep,p:Math.round(w*100/(n*n))}}
const kfmt=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?Math.round(n/1e3)+'k':String(Math.round(n));
function fightHint(o,ctx){const d=fOdds(fEp(o.fight));if(!d)return 'ผลขึ้นอยู่กับการต่อสู้';return `⚔️ คุณ ${kfmt(d.my)} · ${strip(tx(o.fight.n,ctx))} ${kfmt(d.en)} · ชนะราว ${d.p}%`}
EVD.odds=o=>{try{return fOdds(fEp(o))}catch(x){return null}};
function optionHint(o,ctx){
 const original=gdTag(o,o.s?tx(o.s,ctx):undefined);
 if(o.fight){const f=fightHint(o,ctx);return original?original+" · "+f:f}
 if(original)return original;
 if(o.pay)return 'จ่าย '+Number(o.pay).toLocaleString('th-TH');
 if(o.chance)return 'มีโอกาสสำเร็จและพลาด';
 if(o.fx)return '';
 return UI()?.hint(o.e)||''
}
// ---------- แสดงเหตุการณ์ ----------
function fire(e,force,ctx){if(!e||!S||!S.alive)return false;try{if(!force&&(choice._cur||modalOpen))return false}catch(x){}
 ctx=Object.assign({},ctx||{});try{if(ctx.sp==null)ctx.sp=S.spouse?String(S.spouse.n||S.spouse):'';if(ctx.fac==null)ctx.fac=S.faction&&S.faction.n?String(S.faction.n):'';if(ctx.mst==null){if(!S.mstN){const L=(X.NAMES&&X.NAMES[W()])||['ผู้อาวุโสเฒ่า'];S.mstN=rp(L)}ctx.mst=S.mstN}}catch(x){}if(ctx.r0==null){try{ctx.r0=realmIdx()}catch(x){ctx.r0=0}}if(!ctx.npc){const u=W()==='mw'?sub():'';const nm=(u&&NX[u])||(X.NAMES&&X.NAMES[W()])||['คนแปลกหน้า'];ctx.npc=rp(nm)}
 S.edcd=S.edcd||{};S.edcd[e.id]=S.age|0;
 if(e.o.some(o=>o.pay))ctx.pay=(typeof fmtM==='function'?fmtM:String)(e.o.find(o=>o.pay).pay);
 const source=expand(e,ctx).map((o,i)=>{
  const route=memoryRoutes[e.id+':'+i];if(!route||o.next||o.nextF||o.fight)return o;
  const [nid,a,b,bond]=route;
  return {...o,next:[nid,a,b],bond}
 });
 const opts=source.filter(o=>cond(o.if)&&(!o.pay||(+S.money||0)>=o.pay)).map(o=>({t:tx(o.t,ctx),s:optionHint(o,ctx),_origin:ctx.prev||'',_noEcho:!!(o.fx||o.fight||o.chance||String(e.id).startsWith('ink_')),_bond:o.bond?tx(o.bond,ctx):'',sc:o.sc,_pc:o.chance?o.chance[0]:null,f(){let fxT='',lg=o.log;if(o.sc){try{window._pxe&&window._pxe.cue(o.sc,9000)}catch(x){}}
   if(o.pay)S.money=(+S.money||0)-o.pay;
   if(o.fight){ctx.chosen=strip(tx(o.t,ctx)).slice(0,60);let won=false;const ep=fEp(o.fight),mp=myPow();try{won=!!fight(tx(o.fight.n,ctx),ep)}catch(x){won=Math.random()<.5}ctx.ok=won?1:0;try{log(`⚔️ พลังคุณ <b>${kfmt(mp)}</b> ปะทะ ${E(strip(tx(o.fight.n,ctx)))} <b>${kfmt(ep)}</b> · ${won?'ชนะ':'แพ้'}`,'sum')}catch(x){}if(o.e)fxT=eff(o.e);if(o.log)log(`${tx(o.log,ctx)}${fxT}`,'sum');branch(won?o.win:o.lose,ctx,e);if(o.set){const f=fx();String(o.set).split(',').forEach(k=>f[k.trim()]=1)}return}
   if(o.chance){let pc=o.chance[0];if(o.grow){try{const r0=ctx.r0!=null?ctx.r0:realmIdx();pc=Math.max(.12,Math.min(.95,pc+(realmIdx()-r0)*.22+(X.grow?X.grow():0)))}catch(x){}}const okk=Math.random()<pc;fxT=eff(okk?o.chance[1]:o.chance[2]);fxT+=` <small style="opacity:.6">🎲 ${typeof LANG!=='undefined'&&LANG==='en'?'odds':'โอกาส'} ${Math.round(pc*100)}%</small>`;lg=(okk?o.chance[3]:o.chance[4])||lg;ctx.ok=okk?1:0}else fxT=eff(o.e);
   if(o.set){const f=fx();String(o.set).split(',').forEach(k=>f[k.trim()]=1)}
   if(o.fx&&window._evfx&&typeof window._evfx[o.fx]==='function'){try{window._evfx[o.fx](ctx,o,e)}catch(x){console.error('evfx',x)}}
   if(lg)log(`${tx(lg,ctx)}${fxT}`,o.cls||(fxT.includes('-')?'':'epic'));else if(fxT)log(`${E(strip(e.t))}: ${tx(o.t,ctx)}${fxT}`,'sum');
   const nxt=(o.nextF&&ctx.ok===0)?o.nextF:o.next;
   if(nxt){const[nid,a,b]=nxt;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id:nid,scope:typeof nid==='string'&&nid.startsWith('ink_')?UI()?.scope():undefined,at:(S.age|0)+rnd(a||1,b||a||3),ctx:{npc:ctx.npc,prev:strip(tx(o.t,ctx)).slice(0,40),pa:S.age|0,r0:ctx.r0,ok:ctx.ok}})}}}));
 if(!opts.length)return false;
 if(ctx.pa!=null)ctx.ago=Math.max(1,(S.age|0)-ctx.pa);
 try{window._pxe&&window._pxe.ev(e,ctx)}catch(x){}
 window._evdChain=ctx.pa!=null?1:0;try{choice(tx(e.t,ctx),(UI()?.reason(ctx)||'')+tx(e.x,ctx),opts)}finally{window._evdChain=0}return true}
// ---------- เดินทุกปี ----------
H.on('year','evd',()=>{need();if(!S||!S.alive)return;setTimeout(()=>{try{if(choice._cur||modalOpen)return;
  // 1) ภาคต่อที่ถึงคิว (ตรงเวลา ไม่สุ่ม)
  const q=S.edq||[];const i=q.findIndex(x=>(S.age|0)>=x.at&&BYID[x.id]&&(!x.scope||x.scope===UI()?.scope()));if(i>=0){const it=q[i];if(fire(BYID[it.id],false,it.ctx)){q.splice(i,1);return}it.at=(S.age|0)+1;return}
  // 2) สุ่มเรื่องใหม่ไม่เกิน 1 เรื่องต่อปี
  const c=ALL.filter(ok);if(!c.length)return;const tot=c.reduce((a,e)=>a+(e.p||.05),0);if(Math.random()>Math.min(.45,tot))return;
  // กันเรื่องซ้ำข้ามชีวิต: น้ำหนักตามจำนวนครั้งที่เคยเจอ (ใช้ตัวนับเดียวกับเหตุการณ์หลัก murim_evseen) · เรื่องที่ไม่เคยเจอได้เปรียบ
  const wt=e=>{const b=e.p||.05;try{return typeof evW==='function'?evW('ed:'+e.id,b):b}catch(x){return b}};const T2=c.reduce((a,e)=>a+wt(e),0);let r=Math.random()*T2;for(const e of c){r-=wt(e);if(r<=0){try{if(typeof newTag==='function')newTag('ed:'+e.id);if(typeof evMark==='function')evMark('ed:'+e.id)}catch(x){}fire(e);return}}}catch(x){console.error('evd',x)}},700)});
H.on('life','evd-load',()=>setTimeout(need,300));
need();
try{wReady('evd')}catch(e){}
})();
