// ============================================================
// /w/pv8.js 🌌 จินตนาการสุดทาง (แท็บ "🌌 กฎโลก" · ข้อมูล F.x.p8 · เซิร์ฟเวอร์ sanP8 ตามระดับ VIP · api pvw8 state/die/god)
//  ผู้สร้างพิมพ์เองทั้งหมด + ใส่ {ป้ายอ้างอิง} ดึงชื่อจากโลกตัวเองได้ ({โลก} {ตัวร้าย} {ตระกูล} {ฝ่าย} {เผ่า} {เทพ} {เงิน} {ผู้เล่น} {โลกคู่} {ศัตรูเผ่า} {ตัวเอก})
//  🌌 กฎธรรมชาติ (เงื่อนไข→ผล) · ⏳ เวลา · 🌗 สองโลก · 🧝 เผ่า · 🐺 ร่างเปลี่ยน · 🧠 ความทรงจำแลกได้ · 🕰️ ยุคตามเวลาจริง · 🌍 ภารกิจร่วมทั้งโลก
//  🦌 ระบบนิเวศ (นับรวมผู้เล่น) · 🗣️ ภาษาโลก · 🎭 มุมมองคนอื่น · 📜 คำทำนาย/ผู้ถูกเลือก · ✉️ จดหมายถึงชาติหน้า · 💭 ความฝัน · ⚡ ผู้สร้างเป็นเทพ · 🔗 โลกพี่น้อง · 📊 สถิติผู้สร้าง
//  สถานะ S._p8
// ============================================================
(function(){if(window._pv8)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const rp=a=>a[Math.floor(Math.random()*a.length)],Rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const F=()=>T_(()=>_pv._f())||null,rd=()=>T_(()=>_pv.rd()),TIER=()=>T_(()=>_pv.tier())|0;
const api8=(o,b)=>T_(()=>api('pvw8',Object.assign({o},b||{})))||Promise.resolve(null);
const kinds=t=>T_(()=>_pv6.kinds(t))||[];
const lg=(h,c)=>T_(()=>log(h,c||''));
const TRG={kind:['🤲','ใจดี','Kind'],cruel:['🗡️','โหด','Ruthless'],risk:['🔥','เสี่ยง/สู้','Risk/fight'],safe:['🛡️','ระวัง','Cautious'],talk:['🗣️','เจรจา','Talk'],med:['🩺','รักษา','Heal'],sneak:['🥷','แอบ','Stealth'],money:['💰','เงิน','Money'],study:['📚','เรียน/ฝึก','Study'],love:['💞','ความรัก','Love']};
const EKS=[['pw','⚡','%'],['mp','💰','%'],['int','🧠',''],['cha','💬',''],['karma','☯',''],['fame','⭐',''],['hp','❤️',''],['life','⏳',L('ปี','yr')]];
// ผลแบบตัวเลข (ผู้สร้างพิมพ์เอง) → ผลจริงในเกม
function ap(e,m){if(!e)return'';m=m==null?1:m;const o={};let t='';for(const[k]of EKS){const v=(+e[k]||0)*m;if(!v)continue;if(k==='pw'||k==='mp')o[k]=+(v/100).toFixed(3);else if(k==='life'){if(typeof S.lifespan==='number'){S.lifespan=Math.max(10,Math.round(S.lifespan+v));t+=` <small>(⏳ ${v>0?'+':''}${Math.round(v)} ${L('ปีอายุขัย','yrs of life')})</small>`}}else o[k]=Math.round(v)}return eff(o)+t}
// ---------- 🔖 ป้ายอ้างอิงในโลกของตัวเอง
function ctx(){const k=T_(()=>S.pvK)||{},x=k.x||{},p7=x.p7||{},p8=x.p8||{},s7=T_(()=>S._p7)||{},s8=T_(()=>S._p8)||{};const rc=p8.race&&p8.race[s8.rc];
 return{'โลก':k.n||L('โลกนี้','this world'),'ตัวร้าย':T_(()=>k.v.n)||L('ตัวร้าย','the villain'),'ตระกูล':T_(()=>p7.fam[s7.fm>=0?s7.fm:0].n)||L('ตระกูลของคุณ','your family'),'ฝ่าย':T_(()=>p7.fac[s7.fc>=0?s7.fc:0].n)||L('ฝ่ายที่ครองเมือง','the ruling faction'),
  'เผ่า':rc?rc.n:L('ผู้คน','folk'),'ศัตรูเผ่า':rc&&rc.en||L('คนแปลกหน้า','strangers'),'เทพ':T_(()=>p7.rlg.god)||L('ฟ้า','heaven'),'เงิน':T_(()=>p7.eco.cur)||L('เงิน','coin'),'ผู้เล่น':T_(()=>S.name)||L('คุณ','you'),'โลกคู่':T_(()=>p8.rm.b)||L('อีกฝั่ง','the other side'),'ตัวเอก':T_(()=>x.hr.n)||T_(()=>S.name)||''}}
const R=t=>{const c=ctx();return E(t||'').replace(/\{([^{}]{1,12})\}/g,(m,k)=>c[k]!=null?`<b>${E(c[k])}</b>`:m)};
const TOK=L('ใส่ป้ายดึงชื่อจากโลกของคุณได้: {โลก} {ตัวร้าย} {ตระกูล} {ฝ่าย} {เผ่า} {ศัตรูเผ่า} {เทพ} {เงิน} {ผู้เล่น} {โลกคู่} {ตัวเอก}','Pull names from your own world: {โลก} {ตัวร้าย} {ตระกูล} {ฝ่าย} {เผ่า} {ศัตรูเผ่า} {เทพ} {เงิน} {ผู้เล่น} {โลกคู่} {ตัวเอก}');

// =================================================================== 🛠️ หน้าสร้าง
const O={on:{birth:['🐣','ตอนเกิด','At birth'],year:['📅','ทุก N ปี','Every N years'],age:['🎂','ตอนอายุถึง','At age'],kw:['🔑','เลือกตัวเลือกที่มีคำ…','Choosing an option with words…'],kind:['🧭','เลือกทางแบบ…','Choosing a kind of path…'],spend:['💸','ทุกครั้งที่เงินลด','Whenever money drops'],death:['💀','ใกล้ตาย (เลือดเหลือน้อย)','Near death (low health)']},
 cost:{mem:['🧠','เสียความทรงจำ','Lose a memory'],hp:['❤️','เสียเลือด','Lose health'],life:['⏳','อายุขัยสั้นลง','Shorter life'],karma:['☯','กรรม','Karma'],none:['·','ไม่มี','None']},
 trg:TRG,gk:Object.assign({kw:['🔑','คำที่กำหนดเอง','Custom words']},TRG),
 ck:{age:['🎂','อายุถึง','Age ≥'],nokill:['🕊️','ไม่เคยฆ่าใคร','Never killed'],karma:['☯','กรรมดีอย่างน้อย','Karma ≥'],dark:['🌑','กรรมไม่เกิน','Karma ≤'],fame:['⭐','ชื่อเสียงอย่างน้อย','Fame ≥'],race:['🧝','เกิดเป็นเผ่าลำดับที่ (1,2,…)','Born race # (1,2,…)'],realm:['🌗','เคยข้ามไปโลกคู่','Crossed to the twin realm'],law:['🌌','กฎธรรมชาติทำงานกับตัว (ครั้ง)','Laws triggered on you (times)'],body:['🐺','เคยเปลี่ยนร่าง','Transformed'],dream:['💭','ตีความฝันถูก (ครั้ง)','Dreams read right'],gq:['🌍','ช่วยภารกิจร่วมโลก (ครั้ง)','Global quest help'],mem:['🧠','ขายความทรงจำ (ครั้ง)','Memories sold']}};
const SCH={
 law:{ic:'🌌',t:['กฎธรรมชาติของโลก','Laws of nature'],s:['ความจริงที่โลกอื่นไม่มี · ตั้งเงื่อนไข (เมื่อไร) → ผล (ตัวเลขจริง) → ข้อความ เช่น "โกหกแล้วผิวเปลี่ยนสี" = คำ: โกหก,หลอก → เสน่ห์ -3 · "เงินคืออายุขัย" = ทุกครั้งที่เงินลด → อายุขัย -1','Truths no other world has · condition → real numbers → message'],mx:[2,3,5,8],
  f:[['ic','e'],['n','t',30,['ชื่อกฎ เช่น ผู้ตายฟื้นได้หนึ่งครั้ง','Law name']],['x','t',140,['คำอธิบายให้ผู้เล่นอ่าน','What players read']],['on','s','on',['ทำงานเมื่อ','Triggers']],['kw','t',60,['คำ (คั่นด้วย ,)','Words (comma)'],0,q=>q.on==='kw'],['k','s','trg',['ทางแบบ','Path kind'],0,q=>q.on==='kind'],['ev','n',[1,50],['ทุกกี่ปี','Every N years'],0,q=>q.on==='year'],['ag','n',[0,10000],['อายุ','Age'],0,q=>q.on==='age'],['p','n',[1,100],['โอกาส %','Chance %']],['rv','n',[1,9],['ใกล้ตาย: กี่ครั้ง (VIP>1)','Near death: times (VIP>1)'],0,q=>q.on==='death'],['e','ef'],['msg','t',120,['ข้อความตอนเกิด (ใส่ {ป้าย} ได้)','Message (tokens ok)']]],d:{ic:'🌌',n:'',x:'',on:'kw',kw:'',k:'kind',ev:5,ag:20,p:100,rv:1,e:{},msg:''}},
 race:{ic:'🧝',t:['เผ่าพันธุ์','Races'],s:['ผู้เล่นสุ่มเกิดตามน้ำหนัก · อายุขัย/ค่าตั้งต้นเปลี่ยนจริง · เจอตัวเลือกที่มีชื่อเผ่าศัตรูจะขึ้นป้าย · ข้อห้ามของเผ่ามีโทษ','Weighted at birth · lifespan & stats change for real · enemy race flagged · taboo has a price'],mx:[2,3,5,8],
  f:[['ic','e'],['n','t',24,['ชื่อเผ่า','Race name']],['x','t',140,['คำอธิบาย','Description']],['life','n',[-60,5000],['อายุขัย +/- ปี (VIP เกิน 200)','Lifespan ± (VIP >200)']],['w','n',[1,100],['น้ำหนักสุ่ม','Weight']],['en','t',24,['เผ่าศัตรู (ชื่อ)','Enemy race']],['tb','t',60,['ข้อห้ามของเผ่า (คำ)','Taboo words']],['e','ef']],d:{ic:'🧝',n:'',x:'',life:0,w:50,en:'',tb:'',e:{}}},
 body:{ic:'🐺',t:['ร่างที่เปลี่ยนได้','Shapeshifting'],s:['ถึงอายุ หรือเลือกตัวเลือกที่มีคำที่ตั้ง → ร่างเปลี่ยน ได้ผลตามที่ตั้ง แต่ต้องจ่ายราคา (ความทรงจำหายจากบันทึกจริง)','At an age or by words → transform; pay a price (memories vanish from the log for real)'],mx:[1,2,3,4],
  f:[['ic','e'],['n','t',30,['ชื่อร่าง','Form']],['x','t',140,['ตอนเปลี่ยนร่าง','The transformation']],['ag','n',[0,10000],['อายุเริ่มได้','From age']],['kw','t',60,['คำกระตุ้น (ว่าง=มาเองตามอายุ)','Trigger words (blank = by age)']],['cost','s','cost',['ราคา','Price']],['cx','t',100,['ราคาที่จ่าย (คำบรรยาย)','Price (flavour)']],['e','ef']],d:{ic:'🐺',n:'',x:'',ag:15,kw:'',cost:'mem',cx:'',e:{}}},
 eco:{ic:'🦌',t:['ระบบนิเวศ (ห่วงโซ่อาหาร)','Ecology (food chain)'],s:['เรียงจากผู้ล่า → เหยื่อ · ตัวเลือกที่มีคำล่า/ชื่อสัตว์นับว่าล่า (รวมทุกผู้เล่นบนเซิร์ฟเวอร์) · ถูกล่ามากเกิน → ใกล้สูญพันธุ์ และตัวถัดไปในห่วงโซ่ระบาด','Predator → prey order · hunting options count across all players · overhunting makes the next link boom'],mx:[2,3,4,6],
  f:[['ic','e'],['n','t',24,['ชื่อสัตว์','Creature']],['kw','t',60,['คำที่นับว่าล่า เช่น ล่า,ยิง','Hunt words']],['x','t',100,['คำอธิบาย','Description']]],d:{ic:'🦌',n:'',kw:'',x:''}},
 lang:{ic:'🗣️',t:['ภาษาของโลก','World language'],s:['คำของโลก ↔ ความหมาย · เกมแทนคำในบันทึกและเหตุการณ์ให้อัตโนมัติ · เด็กจะเห็นคำแปลกำกับ โตขึ้น/เรียนมากขึ้นจะอ่านออกเอง · ใช้คำที่ไม่ไปซ้อนอยู่ในคำอื่น (เช่น "ปี" จะไปโดน "ปีศาจ")','World word ↔ meaning · auto-replaced in logs & events · glossed until you grow fluent'],mx:[6,12,20,40],
  f:[['w','t',20,['คำของโลก เช่น กาลุน','World word']],['m','t',20,['แปลว่า เช่น ปี','Meaning']]],d:{w:'',m:''}},
 pov:{ic:'🎭',t:['มุมมองคนอื่น','Another’s eyes'],s:['ถึงอายุที่ตั้ง ผู้เล่นได้เป็นคนอื่นชั่วคราว (เช่น ศัตรูคืนก่อนศึก) · สิ่งที่เลือกตอนนั้นย้อนมามีผลกับตัวหลักทีหลัง','At an age you briefly play someone else · that choice comes back to the main life'],mx:[1,2,3,4],
  f:[['ic','e'],['n','t',24,['เป็นใคร (ใส่ {ตัวร้าย} ได้)','Who']],['ag','n',[1,10000],['ตอนอายุ','At age']],['x','t',160,['ฉาก','Scene']],['a','t',40,['ทางเลือก ก','Option A']],['ar','t',120,['ผล ก ที่ย้อนมาหาคุณ','A comes back as']],['ae','ef'],['b','t',40,['ทางเลือก ข','Option B']],['br','t',120,['ผล ข ที่ย้อนมาหาคุณ','B comes back as']],['be','ef']],d:{ic:'🎭',n:'{ตัวร้าย}',ag:25,x:'',a:'',ar:'',ae:{},b:'',br:'',be:{}}},
 dr:{ic:'💭',t:['ความฝันบอกเหตุ','Prophetic dreams'],s:['ฝันเห็นภาพคลุมเครือ ผู้เล่นตีความ 1 ใน 2 ทาง · ไม่กี่ปีต่อมาเกิดจริง ตีความถูก = ได้ผล ผิด = เสียกลับ','A vague dream with two readings · it comes true years later; read it right or pay'],mx:[2,3,5,8],
  f:[['x','t',140,['ภาพในฝัน','The dream']],['ag','n',[1,10000],['ฝันตอนอายุ','Dream at age']],['i0','t',40,['การตีความ ก','Reading A']],['i1','t',40,['การตีความ ข','Reading B']],['ok','s','okk',['ข้อที่ถูก','Correct one']],['r','t',140,['สิ่งที่เกิดจริง','What really happens']],['e','ef']],d:{x:'',ag:15,i0:'',i1:'',ok:0,r:'',e:{}}},
 era:{ic:'🕰️',t:['ยุคตามเวลาจริง','Real-time eras'],s:['ทุกสัปดาห์จริงโลกเลื่อนยุค (วนตามลำดับ) · คนที่กลับมาเล่นแต่ละสัปดาห์เจอโลกไม่เหมือนเดิม','Each real week the world advances an era · returning players find it changed'],mx:[0,6,6,6],vip:1,
  f:[['ic','e'],['n','t',30,['ชื่อยุค','Era name']],['x','t',140,['สภาพโลกยุคนี้','What the world is like']],['e','ef']],d:{ic:'🕰️',n:'',x:'',e:{}}},
 sis:{ic:'🔗',t:['โลกพี่น้อง','Sister worlds'],s:['ใส่รหัสโลกอื่น (ของใครก็ได้) · คน/ตัวร้าย/ตระกูลของโลกนั้นจะข้ามมาโผล่ในโลกคุณจริง','Enter another world’s code · its people, villain and families cross over'],mx:[0,1,2,3],vip:1,
  f:[['c','t',12,['รหัสโลก','World code']],['x','t',120,['ความเกี่ยวข้อง','Relationship']]],d:{c:'',x:''}}};
O.okk={0:['ก','ทาง ก ถูก','A is right'],1:['ข','ทาง ข ถูก','B is right']};
const ONE={
 tm:{ic:'⏳',t:['เวลาของโลก','Time'],s:['1 ปีของคนเท่ากับกี่ปีของโลก (ปฏิทินในแท็บ 🌍 เดินเร็วตาม) · ทุก N ปีโลกย้อนเวลา · คนแก่ถอยหลัง (อายุขัยงอกทุกปี)','World years per life year (calendar speeds up) · rewinds · age backwards'],f:[['rate','n',[1,100],['ปีโลกต่อ 1 ปีคน','World years per year']],['rw','n',[0,200],['ย้อนทุก (ปี · 0=ไม่ย้อน)','Rewind every']],['rb','n',[0,500],['ย้อนกี่ปี','Rewind by']],['yg','c',0,['คนในโลกนี้แก่ถอยหลัง','People age backwards']],['x','t',140,['คำอธิบาย','Description']]]},
 rm:{ic:'🌗',t:['สองโลกซ้อนกัน','Twin realms'],s:['ผู้เล่นข้ามไปมาได้ตามประตูที่ตั้ง · อยู่ฝั่งไหนก็ได้ผลของฝั่งนั้นจริง','Cross through your gate · each side has its own real effects'],f:[['a','t',30,['โลกนี้ชื่อ','This side']],['b','t',30,['อีกโลกชื่อ','Other side']],['ax','t',140,['ฝั่งนี้เป็นอย่างไร','This side is…']],['bx','t',140,['อีกฝั่งเป็นอย่างไร','The other side is…']],['gate','t',100,['ข้ามได้อย่างไร','How to cross']],['bl','t',100,['กฎของอีกฝั่ง','Rules there']],['ev','n',[2,40],['ประตูเปิดทุกกี่ปี','Gate opens every']],['be','ef']]},
 mem:{ic:'🧠',t:['ความทรงจำเป็นของมีค่า','Memories as currency'],s:['เหตุการณ์สำคัญในชีวิตถูกเก็บเป็นความทรงจำ · ขายได้ที่เมนู ☰ เพื่อแลกผลที่ตั้ง · ขายแล้วข้อความนั้นหายจากบันทึกจริง','Key moments become memories · sell them from ☰ for your effect · they vanish from the log'],on:1,f:[['n','t',30,['ผู้รับซื้อ เช่น พ่อค้าความทรงจำ','Buyer']],['x','t',140,['คำบรรยาย','Flavour']],['e','ef']]},
 gq:{ic:'🌍',t:['ภารกิจร่วมทั้งโลก','World quest'],s:['ทุกผู้เล่นช่วยกันนับ (เลือกทางที่ตั้ง) · ครบเป้า → โลกเปลี่ยนถาวร ทุกคนที่เกิดหลังจากนั้นได้ผล','Everyone contributes · reach the goal and the world changes for good'],f:[['ic','e'],['n','t',40,['ชื่อภารกิจ เช่น ผนึก {ตัวร้าย}','Quest']],['x','t',140,['เรื่องราว','Story']],['k','s','gk',['นับเมื่อเลือกทาง','Counts when choosing']],['kw','t',60,['คำ (คั่นด้วย ,)','Words'],0,q=>q.k==='kw'],['goal','n',[10,100000],['เป้า (VIP เกิน 500)','Goal (VIP >500)']],['done','t',140,['โลกหลังสำเร็จ','After success']],['e','ef']]},
 pro:{ic:'📜',t:['คำทำนาย / ผู้ถูกเลือก','Prophecy'],s:['เขียนคำทำนายคลุมเครือ แล้วตั้งเงื่อนไขจริงไว้ข้างหลัง · ผู้เล่นที่ตรงทุกข้อถูกประกาศเป็นผู้ถูกเลือกให้ทั้งโลกเห็น','Write a vague prophecy with real conditions behind it · matches are announced world-wide'],f:[['t','t',30,['ฉายาผู้ถูกเลือก','Title']],['x','t',200,['คำทำนาย','Prophecy']],['c','cond']]},
 flg:{ic:'✨',t:['ลูกเล่นอื่น','More'],s:['','',],f:[['lt','c',0,['✉️ ให้ผู้เล่นเขียนจดหมายถึงตัวเองในชาติหน้า','✉️ Letters to your next life']],['god','c',0,['⚡ ฉันเป็นเทพของโลกนี้ (ส่งปาฏิหาริย์/ภัยพิบัติถึงผู้เล่นสดๆ)','⚡ I am this world’s god (send live miracles)'],1]],root:1}};
function P8(){const f=F();if(!f)return{};f.x=f.x||{};const p=f.x.p8=f.x.p8||{};for(const k in SCH)p[k]=p[k]||[];for(const k in ONE)if(!ONE[k].root)p[k]=p[k]||{};p.pro.c=Array.isArray(p.pro.c)?p.pro.c:[];return p}
const lk=n=>TIER()>=n?'':` <span class="p6Lk">🔒 VIP${n}</span>`,dz=n=>TIER()>=(n|0)?'':' disabled';
function fld(path,q,[f,ty,a,lab,n]){const v=q[f],P=path?path+'.'+f:f,on=(soft)=>`_pv8.set('${P}',${ty==='n'?'+this.value':ty==='c'?'this.checked?1:0':'this.value'}${soft?',1':''})`,lb=lab?`${E(L(lab[0],lab[1]))}${lk(n|0)}`:'';
 if(ty==='e')return`<input class="w5Ic" maxlength="4" value="${E(v||'')}" oninput="${on(1)}" aria-label="icon">`;
 if(ty==='n')return`<label class="p6L">${lb}<input type="number" min="${a[0]}" max="${a[1]}" value="${v|0}"${dz(n)} onchange="${on()}"></label>`;
 if(ty==='s'){const o=O[a];return`<label class="p6L">${lb}<select${dz(n)} onchange="${on()}">${Object.entries(o).map(([k,x])=>`<option value="${k}"${String(v)===k?' selected':''}>${x[0]} ${E(L(x[1],x[2]))}</option>`).join('')}</select></label>`}
 if(ty==='c')return`<label class="w5Ck p7W"><input type="checkbox"${v?' checked':''}${dz(n)} onchange="${on()}"> ${lb}</label>`;
 if(ty==='ef'){const e=v||{};return`<div class="p7W p8Ef"><span>${L('ผลจริง','Real effect')}</span>${EKS.map(([k,ic,u])=>`<label title="${k}">${ic}<input type="number" min="-99" max="99" value="${e[k]|0}" onchange="_pv8.set('${P}.${k}',+this.value)">${u}</label>`).join('')}</div>`}
 if(ty==='cond'){const C=v||[],mx=TIER()>=1?3:2;return`<div class="p7W p7C">${C.map((c,j)=>`<div class="p7Cr"><select onchange="_pv8.set('${P}.${j}.k',this.value)">${Object.entries(O.ck).map(([k,x])=>`<option value="${k}"${c.k===k?' selected':''}>${x[0]} ${E(L(x[1],x[2]))}</option>`).join('')}</select><input type="number" value="${c.v|0}" aria-label="value" onchange="_pv8.set('${P}.${j}.v',+this.value)"><button type="button" class="w5X" aria-label="ลบ" onclick="_pv8.del('${P}',${j})">✕</button></div>`).join('')}${C.length<mx?`<button type="button" class="pvSm" onclick="_pv8.addc('${P}')">➕ ${L('เงื่อนไข','Condition')}</button>`:''}${TIER()<1?lk(1)+' '+L('3 เงื่อนไข','3 conditions'):''}</div>`}
 return`<label class="p6L${a>=60?' p7W':''}">${lb}<input maxlength="${a}" value="${E(v||'')}"${dz(n)} oninput="${on(1)}"></label>`}
function box(k){const S0=SCH[k],A=P8()[k],t=TIER(),mx=S0.mx[t];return`<div class="w5Box"><h4>${S0.ic} ${L(S0.t[0],S0.t[1])} <small>${A.length}/${mx}</small>${mx?'':lk(1)}</h4><p class="pvSub">${L(S0.s[0],S0.s[1])}</p>
 ${A.map((q,i)=>`<div class="w5It p6It"><button type="button" class="w5X p6X" aria-label="ลบ" onclick="_pv8.del('${k}',${i})">✕</button><div class="p6R">${S0.f.filter(x=>!x[5]||x[5](q)).map(x=>fld(k+'.'+i,q,x)).join('')}</div></div>`).join('')}
 ${A.length<mx?`<button type="button" class="pvSm" onclick="_pv8.add('${k}')">➕ ${L('เพิ่ม','Add')}</button>`:''}</div>`}
function one(k){const S0=ONE[k],p=P8(),q=S0.root?p:p[k],show=!S0.on||q.on;return`<div class="w5Box"><h4>${S0.ic} ${L(S0.t[0],S0.t[1])}</h4>${S0.s[0]?`<p class="pvSub">${L(S0.s[0],S0.s[1])}</p>`:''}${S0.on?`<label class="w5Ck"><input type="checkbox"${q.on?' checked':''} onchange="_pv8.set('${k}.on',this.checked?1:0)"> ${L('เปิดใช้','Enable')}</label>`:''}${show?`<div class="p6R">${S0.f.filter(x=>!x[5]||x[5](q)).map(x=>fld(S0.root?'':k,q,x)).join('')}</div>`:''}</div>`}
function sec(){const t=TIER(),c=T_(()=>F().c);return`<h4>🌌 ${L('กฎโลก · จินตนาการสุดทาง','World laws · imagination unbound')}</h4><p class="pvSub">${L('พิมพ์เองได้ทุกช่อง และทุกอย่างมีผลจริงในเกม (ตัวเลขที่ตั้งคือผลจริง ไม่ใช่แค่คำบรรยาย)','Type anything — every box has real in-game effects (the numbers you set are applied)')}</p><p class="pvSub p8Tok">🔖 ${TOK}</p><p class="pvSub">${L('ระดับของคุณ','Your tier')}: <b>${t?'VIP'+t:L('ฟรี','Free')}</b></p>
 ${box('law')}${one('tm')}${one('rm')}${box('race')}${box('body')}${one('mem')}${box('era')}${one('gq')}${box('eco')}${box('lang')}${box('pov')}${one('pro')}${box('dr')}${box('sis')}${one('flg')}
 <div class="w5Box"><h4>📊 ${L('สถิติ + เทพผู้สร้าง','Stats + creator god')}</h4>${c?`<div id="p8St"><button type="button" class="pvSm" onclick="_pv8.stats('${E(c)}')">📊 ${L('ดูว่าผู้เล่นตายตอนไหน เพราะอะไร ได้ตอนจบไหน','See where players die, why, and which endings')}</button></div>
  ${P8().god?`<div class="p6R"><label class="p6L">${L('ส่งถึงผู้เล่นที่กำลังเล่นอยู่','Send to players now in your world')}<select id="p8GK"><option value="bless">✨ ${L('ปาฏิหาริย์','Miracle')}</option><option value="curse">🌋 ${L('ภัยพิบัติ','Calamity')}</option><option value="omen">🔮 ${L('ลางบอกเหตุ','Omen')}</option></select></label><label class="p6L p7W">${L('ข้อความ (วันละ 5 ครั้ง)','Message (5/day)')}<input id="p8GT" maxlength="80"></label><button type="button" class="pvSm" onclick="_pv8.god('${E(c)}')">⚡ ${L('ส่ง','Send')}</button><span id="p8GR"></span></div>`:`<p class="pvSub">${L('เปิด ⚡ ในกล่อง "ลูกเล่นอื่น" แล้วบันทึกโลก เพื่อส่งปาฏิหาริย์','Enable ⚡ in "More" and save to send miracles')}</p>`}`:`<p class="pvSub">${L('เปิดโลกก่อน แล้วกลับมาแก้ไขเพื่อดูสถิติและส่งปาฏิหาริย์','Publish first, then edit to see stats & send miracles')}</p>`}</div>`}
function walk(path){const p=P8(),ks=path.split('.');let o=p;for(let i=0;i<ks.length-1;i++){const k=ks[i];if(o[k]==null)o[k]=/^\d+$/.test(ks[i+1])?[]:{};o=o[k]}return[o,ks[ks.length-1]]}
function set(path,v,soft){const[o,k]=walk(path);o[k]=v;if(!soft)rd()}
function add(k){const p=P8(),S0=SCH[k];if(p[k].length<S0.mx[TIER()])p[k].push(JSON.parse(JSON.stringify(S0.d)));rd()}
function addc(path){const[o,k]=walk(path+'.x');if(o.length<(TIER()>=1?3:2))o.push({k:'karma',v:50});rd()}
function del(path,i){const[o]=walk(path+'.x');o.splice(i,1);rd()}
function fill(){const p=P8(),t=TIER(),put=(k,a)=>{if(!p[k].length)p[k]=a.slice(0,SCH[k].mx[t])};
 put('law',[{ic:'👁️',n:'คำโกหกทิ้งรอย',x:'ทุกครั้งที่โกหก ผิวจะมีลายดำขึ้นหนึ่งเส้น',on:'kw',kw:'โกหก,หลอก,ปิดบัง,แกล้งทำ',k:'kind',ev:5,ag:20,p:100,rv:1,e:{cha:-2},msg:'ลายดำเส้นใหม่ขึ้นที่ข้อมือ คนใน{ตระกูล}เริ่มมองคุณแปลกๆ'},{ic:'🕯️',n:'ผู้ตายฟื้นได้หนึ่งครั้ง',x:'{เทพ}ให้ทุกชีวิตได้โอกาสที่สอง',on:'death',kw:'',k:'kind',ev:5,ag:20,p:100,rv:1,e:{hp:60,life:-5},msg:'คุณลืมตาขึ้นในโลงศพ ทุกคนในงานศพวิ่งหนี'}]);
 if(!p.tm.rate)Object.assign(p.tm,{rate:3,rw:0,rb:0,yg:0,x:'หนึ่งปีของคนเท่ากับสามปีของ{โลก}'});
 if(!p.rm.b)Object.assign(p.rm,{a:'โลกกลางวัน',b:'โลกเงา',ax:'',bx:'ทุกอย่างกลับด้าน คนตายเดินอยู่ในตลาด',gate:'ยืนบนสะพานตอนเที่ยงคืนแล้วเรียกชื่อตัวเองกลับหลัง',bl:'ห้ามพูดชื่อจริง',ev:8,be:{pw:5,karma:-2}});
 put('race',[{ic:'🧑',n:'มนุษย์',x:'อายุสั้น แต่ไม่ยอมแพ้',life:0,w:70,en:'เผ่าจันทร์',tb:'',e:{}},{ic:'🌙',n:'เผ่าจันทร์',x:'อายุยืน ผิวซีด เห็นในความมืด',life:120,w:30,en:'มนุษย์',tb:'ไฟ,เผา',e:{int:3,hp:-5}}]);
 put('body',[{ic:'🐺',n:'ร่างหมาป่าเงา',x:'กระดูกบิด เสียงหอนออกมาจากคอคุณเอง',ag:16,kw:'โกรธ,แค้น,คลั่ง',cost:'mem',cx:'จำหน้าแม่ไม่ได้อีกหนึ่งส่วน',e:{pw:8,cha:-2}}]);
 if(!p.mem.on)Object.assign(p.mem,{on:1,n:'หญิงชราร้านตะเกียง',x:'เธอจ่ายเป็นพลัง และเก็บความทรงจำไว้ในขวดแก้ว',e:{pw:4,int:1}});
 if(t>=1)put('era',[{ic:'🌸',n:'ยุคดอกท้อ',x:'สงบ ร่ำรวย ทุกคนประมาท',e:{mp:20}},{ic:'🔥',n:'ยุคเถ้าถ่าน',x:'{ตัวร้าย}ตื่น เมืองไหม้ทุกคืน',e:{hp:-10,pw:4}}]);
 if(!p.gq.n)Object.assign(p.gq,{ic:'🌍',n:'ผนึก{ตัวร้าย}',x:'ทุกการเสียสละจะเติมพลังให้ผนึก',k:'kind',kw:'',goal:200,done:'{ตัวร้าย}ถูกผนึกแล้ว ฟ้าเป็นสีฟ้าอีกครั้ง',e:{karma:5,hp:10}});
 put('eco',[{ic:'🐉',n:'มังกรหิน',kw:'มังกร',x:''},{ic:'🦌',n:'กวางทอง',kw:'ล่า,กวาง',x:''},{ic:'🐀',n:'หนูเงา',kw:'หนู',x:''}]);
 put('lang',[{w:'วะเซ',m:'ตำลึง'},{w:'โอริม',m:'สหาย'},{w:'ดุร์',m:'ศัตรู'},{w:'กาลุน',m:'จันทรา'}]);
 put('pov',[{ic:'🎭',n:'{ตัวร้าย}',ag:25,x:'คืนก่อนศึก คุณนั่งอยู่ในร่างของ{ตัวร้าย} มองแผนที่เมืองของ{ผู้เล่น}',a:'สั่งเผาหมู่บ้านทางใต้',ar:'หมู่บ้านที่คุณเคยอยู่ถูกเผาวอด',ae:{hp:-10,pw:3},b:'สั่งให้ถอยทัพ',br:'ศึกไม่เกิด แต่{ตัวร้าย}เริ่มสงสัยตัวเอง',be:{karma:4}}]);
 if(!p.pro.x)Object.assign(p.pro,{t:'บุตรแห่งเงา',x:'ผู้เกิดในเผ่าจันทร์ ไม่เคยเปื้อนเลือด จะได้เห็นโลกเงา',c:[{k:'race',v:2},{k:'nokill',v:0},{k:'realm',v:1}].slice(0,t>=1?3:2)});
 put('dr',[{x:'คุณฝันเห็นงูสีขาวกลืนดวงจันทร์',ag:14,i0:'อย่าเดินทางตอนกลางคืน',i1:'ศัตรูจะมาในคราบมิตร',ok:1,r:'เพื่อนสนิทของ{ตระกูล}หักหลังกลางงานเลี้ยง',e:{int:3,fame:3}}]);
 p.lt=1;rd()}
// ---------- 📊 สถิติผู้สร้าง + ⚡ เทพ
function stats(c){const el=document.getElementById('p8St');if(!el)return;el.innerHTML='⏳';api8('state',{c}).then(j=>{if(!j||!j.ok||!j.mine){el.textContent=L('ดูได้เฉพาะเจ้าของโลก','Owner only');return}const st=j.st||{},da=[...Array(10)].map((_,i)=>st['da'+i]|0),mx=Math.max(1,...da),top=(p)=>Object.entries(st).filter(([k])=>k.startsWith(p)).sort((a,b)=>b[1]-a[1]).slice(0,5);
 el.innerHTML=`<div class="p8Bar">${da.map((v,i)=>`<div title="${i*10}-${i*10+9}: ${v}"><i style="transform:scaleY(${v/mx})"></i><small>${i*10}</small></div>`).join('')}</div><p class="pvSub">${L('อายุตอนตาย (ช่วงละ 10 ปี)','Age at death (10-yr bands)')}</p>
 <p class="pvSub">💀 ${top('dc:').map(([k,v])=>`${E(k.slice(3))} ×${v}`).join(' · ')||'—'}</p><p class="pvSub">🏁 ${top('en:').map(([k,v])=>`${E(k.slice(3))} ×${v}`).join(' · ')||L('ยังไม่มีใครได้ตอนจบลับ','No secret endings yet')}</p><p class="pvSub">🌍 ${L('ภารกิจร่วม','World quest')}: ${j.gq|0} · 📜 ${L('ผู้ถูกเลือก','Chosen')}: ${(j.p||[]).length}</p>`}).catch(()=>{el.textContent='✖'})}
function god(c){const t=(document.getElementById('p8GT')||{}).value||'',k=(document.getElementById('p8GK')||{}).value||'omen',o=document.getElementById('p8GR');if(t.trim().length<2)return;api8('god',{c,t,k}).then(j=>{if(o)o.textContent=j&&j.ok?'✅':j&&j.day?L('ครบ 5 ครั้งวันนี้แล้ว','5 sent today'):'✖'}).catch(()=>{})}

// =================================================================== ▶️ ตอนเล่น
const N8=p=>{if(!p)return null;if(p._n)return p;['law','race','body','eco','pov','dr','era','sis'].forEach(k=>p[k]=(p[k]||[]).filter(c=>c&&(c.n||c.x||c.c)));p.lang=(p.lang||[]).filter(c=>c&&c.w&&c.m);if(p.tm&&!(+p.tm.rate>1||+p.tm.rw>0||p.tm.yg))p.tm=null;if(p.rm&&!p.rm.b)p.rm=null;if(p.mem&&!p.mem.on)p.mem=null;if(p.gq&&!p.gq.n)p.gq=null;if(p.pro&&!p.pro.x)p.pro=null;p._n=1;return p};
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null,PX=()=>{const k=K();return k&&k.x&&N8(k.x.p8)||null},act=()=>T_(()=>S&&S.alive&&S._p8&&PX())||null;
const Q=(a,k,i,x)=>{S._p8.q.push({a:Math.max(a|0,(S.age|0)+1),k,i:i|0,x})};
function ask(t,x,o){o._rz=1;o._p6=1;o._p7=1;o._p8=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1;z._p8x=1});setTimeout(()=>T_(()=>{if(S&&S.alive)choice(t,x,o)}),650)}
const money=()=>T_(()=>typeof S.money==='number'?S.money:S.mw&&S.mw.money)||0;
let started=0,poll=0;
setInterval(()=>{try{const k=K(),p=PX();if(!k||!p||k.p8D){started=0;return}if(!started){started=Date.now();return}if(Date.now()-started<2600)return;started=0;start(k,p)}catch(e){console.error('pv8',e)}},900);
function start(k,p){k.p8D=1;const s=S._p8={q:[],rc:-1,rm:0,rmv:0,lt:0,lc:{},bd:-1,bdv:0,mm:[],ms:0,gc:0,eh:{},fl:0,dc:{},dok:0,pv:{},gt:0,gs:{},m0:money(),ph:0,rare:[],sis:[]};const a=S.age|0;
 // 🧝 เผ่า (สุ่มตามน้ำหนัก)
 if(p.race.length){const tot=p.race.reduce((x,r)=>x+(r.w|0||1),0);let r=Math.random()*tot,i=0;for(;i<p.race.length-1;i++){r-=(p.race[i].w|0||1);if(r<0)break}s.rc=i;const c=p.race[i];
  lg(`${E(c.ic||'🧝')} ${L('คุณเกิดเป็น','You are born')} <b>${E(c.n)}</b>${c.x?' — '+R(c.x):''}${ap(Object.assign({},c.e,{life:c.life|0}))}`,'epic')}
 // 🌌 กฎตอนเกิด + แนะนำกฎ
 p.law.forEach((c,i)=>{if(c.on==='birth'&&Math.random()*100<(c.p||100))fire(i);if(c.on==='age')Q(c.ag,'law',i)});
 if(p.law.length)lg(`🌌 ${L('กฎของ','The laws of')} ${R('{โลก}')}: ${p.law.map(c=>`${E(c.ic||'🌌')} <b>${E(c.n)}</b>`).join(' · ')}`,'sum');
 if(p.tm){const t=p.tm;if(t.x||t.rate>1)lg(`⏳ ${t.x?R(t.x):''}${t.rate>1?` <small>(${L('1 ปีของคุณ','1 of your years')} = ${t.rate} ${L('ปีของโลก','world years')})</small>`:''}`,'sum')}
 if(p.rm){Q(a+Rn(Math.max(3,p.rm.ev|0)-2,(p.rm.ev|0)+3),'gate',0);lg(`🌗 ${R(p.rm.a||'{โลก}')} ${L('มีอีกโลกซ้อนอยู่','has a twin realm')}: <b>${E(p.rm.b)}</b>${p.rm.ax?' — '+R(p.rm.ax):''}`,'sum')}
 p.body.forEach((c,i)=>{if(!c.kw)Q(Math.max(c.ag|0,a+1)+Rn(0,6),'body',i)});
 p.pov.forEach((c,i)=>Q(c.ag,'pov',i));p.dr.forEach((c,i)=>Q(c.ag,'dream',i));
 // ✉️ จดหมายจากชาติก่อน
 const lt=T_(()=>LS.get('murim_p8l_'+k.c,[]))||[];lt.forEach(x=>Q(x.a,'letter',0,x.t));if(lt.length)T_(()=>LS.set('murim_p8l_'+k.c,[]));
 // 🔗 โลกพี่น้อง
 (p.sis||[]).forEach((c,i)=>{T_(()=>api('pvget',{c:c.c})).then(j=>{const P=j&&j.P;if(!P||!S||S._p8!==s)return;const X=P.x||{};s.sis[i]={n:P.n,vn:T_(()=>P.v.n)||'',hn:T_(()=>X.hr.n)||'',fam:T_(()=>X.p7.fam.map(f=>f.n))||[],rc:T_(()=>X.p8.race.map(r=>r.n))||[],x:c.x};Q(Rn(14,45),'sis',i)}).catch(()=>{})});
 // 🌐 สถานะจากเซิร์ฟเวอร์: ยุค ภารกิจร่วม นิเวศ ผู้ถูกเลือก ปาฏิหาริย์
 api8('state',{c:k.c}).then(j=>{if(!j||!j.ok||!S||S._p8!==s)return;s.gt=j.now;(j.g||[]).forEach(g=>s.gs[g.i]=1);
  if(p.era&&p.era.length){const e=p.era[(j.wk|0)%p.era.length];s.era=e;lg(`${E(e.ic||'🕰️')} ${L('สัปดาห์นี้','This week')} ${R('{โลก}')} ${L('อยู่ใน','is in')} <b>${E(e.n)}</b>${e.x?' — '+R(e.x):''}${ap(e.e)}`,'epic')}
  if(p.gq){const g=p.gq,n=j.gq|0;s.gqd=n>=g.goal;if(s.gqd)lg(`${E(g.ic||'🌍')} <b>${R(g.n)}</b> ${L('สำเร็จแล้วด้วยมือของผู้เล่นทั้งโลก','was achieved by players of this world')} — ${R(g.done||'')}${ap(g.e)}`,'epic');else lg(`${E(g.ic||'🌍')} <b>${R(g.n)}</b>: ${n}/${g.goal}${g.x?' — '+R(g.x):''}`,'sum')}
  if(p.eco.length){const C=p.eco.map((c,i)=>+(j.eco||{})['e'+i]||0),av=C.reduce((x,y)=>x+y,0)/C.length;C.forEach((v,i)=>{if(v>=10&&v>=av*1.8){s.rare.push(i);const nx=p.eco[i+1];lg(`${E(p.eco[i].ic||'🦌')} <b>${E(p.eco[i].n)}</b> ${L('ถูกล่าจนแทบไม่เหลือ','has been hunted nearly to nothing')} (${v})${nx?` — ${E(nx.ic||'')} <b>${E(nx.n)}</b> ${L('ระบาดเพราะไม่มีผู้ล่า','is booming with no predator')}`:''}`,'epic');if(nx)Q(Rn(8,30),'boom',i+1)}})}
  if(p.pro&&(j.p||[]).length)lg(`📜 ${L('ผู้ถูกเลือกคนล่าสุด','The latest chosen one')}: <b>${E(j.p[0].n)}</b> (${L('อายุ','age')} ${j.p[0].a}) — “${R(p.pro.x)}”`,'sum')}).catch(()=>{});
 if(PX().god){clearInterval(poll);poll=setInterval(()=>{const k2=K();if(!k2||k2!==k||!S._p8)return clearInterval(poll);api8('state',{c:k.c}).then(j=>{if(!j||!j.ok||!S||S._p8!==s)return;(j.g||[]).slice().reverse().forEach(g=>{if(s.gs[g.i])return;s.gs[g.i]=1;if(g.at<s.gt)return;const ef={bless:{hp:15,karma:3,mp:.1},curse:{hp:-15,mp:-.15},omen:{int:2}}[g.k]||{};lg(`⚡ <b>${L('ผู้สร้างโลกยื่นมือลงมา','The world’s creator reaches down')}</b>: ${{bless:'✨',curse:'🌋',omen:'🔮'}[g.k]||''} ${E(g.t)}${eff(ef)}`,'myth')})}).catch(()=>{})},45000)}}

// ---------- 🌌 กฎทำงาน
function fire(i,m){const p=PX(),c=p&&p.law[i],s=S._p8;if(!c)return;s.lt++;s.lc[i]=(s.lc[i]|0)+1;lg(`${E(c.ic||'🌌')} <b>${E(c.n)}</b>${c.msg?' — '+R(c.msg):c.x?' — '+R(c.x):''}${ap(c.e,m)}`,c.on==='death'||c.on==='birth'?'epic':'sum')}
function near(){const p=act();if(!p)return;const s=S._p8;if((S.hp|0)>15)return;p.law.forEach((c,i)=>{if(c.on==='death'&&(s.lc[i]|0)<(c.rv||1)&&(S.hp|0)<=15&&Math.random()*100<(c.p||100))fire(i)})}
// ---------- 📅 จบปี
H.on('year','pv8',()=>{const p=act();if(!p)return;const s=S._p8,a=S.age|0;
 p.law.forEach((c,i)=>{if(c.on==='year'&&a>0&&a%(c.ev||1)===0&&Math.random()*100<(c.p||100))fire(i)});
 const m=money();if(m<s.m0&&s.m0>0){const d=(s.m0-m)/s.m0;p.law.forEach((c,i)=>{if(c.on==='spend'&&d>=.03&&Math.random()*100<(c.p||100))fire(i,Math.max(1,Math.round(d*10)))})}s.m0=money();
 near();
 if(p.tm){const t=p.tm;if(S._w5){if(t.rate>1)S._w5.by=(S._w5.by|0)+(t.rate-1);if(t.rw>0&&a>0&&a%t.rw===0&&t.rb>0){S._w5.by=(S._w5.by|0)-t.rb;S._w5.ly={};lg(`⏳ ${L('โลกย้อนเวลากลับไป','The world rewinds')} ${t.rb} ${L('ปี — เหตุการณ์เก่าจะเกิดซ้ำ แต่คุณจำได้','years — old events will happen again, but you remember')}${eff({int:2})}`,'epic')}}
  else if(t.rw>0&&a>0&&a%t.rw===0)lg(`⏳ ${L('โลกย้อนเวลา ทุกคนลืม ยกเว้นคุณ','The world rewinds; everyone forgets but you')}${eff({int:2})}`,'epic');
  if(t.yg){if(typeof S.lifespan==='number')S.lifespan+=1;if(a%10===0&&a>0)lg(L(`⏳ คุณดูอ่อนกว่าปีที่แล้ว (อายุขัยงอกขึ้นทุกปี)`,`⏳ You look younger than last year (your lifespan grows each year)`),'')}}
 if(p.rm&&s.rm&&Math.random()<.25)lg(`🌗 ${E(p.rm.b)}: ${R(p.rm.bx||p.rm.bl||'')}`,'');
 s.fl+=1;
 const due=s.q.filter(x=>x.a<=a);if(due.length){const e=due[0];s.q=s.q.filter(x=>x!==e);due.slice(1).forEach(x=>x.a=a+1);T_(()=>run(e))}});
function run(e){({law:i=>fire(i),gate,body:i=>shift(i),pov,povB,dream,dreamB,letter:(i,x)=>lg(`✉️ <b>${L('จดหมายจากตัวคุณในชาติก่อน','A letter from your past life')}</b>: “${E(x)}”`,'myth'),sis,boom})[e.k](e.i,e.x)}
function gate(){const p=PX(),r=p.rm,s=S._p8;if(!r)return;const go=!s.rm;ask(`🌗 ${E(go?r.b:(r.a||L('โลกเดิม','home')))}`,`${R(r.gate||L('ประตูระหว่างสองโลกเปิดออก','The gate between worlds opens'))}<br><small>${go?R(r.bx||''):R(r.ax||'')}${go&&r.bl?`<br>⚖️ ${R(r.bl)}`:''}</small>`,[
 {t:go?L(`🚪 ข้ามไป${r.b}`,`🚪 Cross to ${r.b}`):L('🚪 กลับบ้าน','🚪 Return home'),f(){s.rm=go?1:0;if(go)s.rmv=1;lg(`🌗 ${go?L('คุณก้าวเข้า','You step into'):L('คุณกลับสู่','You return to')} <b>${E(go?r.b:(r.a||L('โลกเดิม','home')))}</b>${ap(r.be,go?1:-1)}`,'epic')}},{t:L('🙅 ไม่ใช่ตอนนี้','🙅 Not now'),f(){}}]);Q((S.age|0)+Math.max(2,r.ev|0),'gate',0)}
function shift(i){const p=PX(),c=p.body[i],s=S._p8;if(!c||s.bd===i)return;ask(`${E(c.ic||'🐺')} ${E(c.n)}`,`${R(c.x||'')}${c.cx?`<br><small>${L('ราคา','Price')}: ${R(c.cx)}</small>`:''}`,[
 {t:L('🔥 ปล่อยให้ร่างเปลี่ยน','🔥 Let it happen'),f(){s.bd=i;s.bdv=1;let x='';if(c.cost==='mem')x=forget()?L(' · ความทรงจำหนึ่งเรื่องหายไป',' · a memory is gone'):'';const ce={hp:{hp:-12},life:{life:-8},karma:{karma:-6},mem:{},none:{}}[c.cost];lg(`${E(c.ic||'🐺')} ${L('คุณกลายเป็น','You become')} <b>${E(c.n)}</b>${ap(c.e)}${ap(ce)}${x}`,'epic')}},
 {t:L('🧊 ฝืนไว้','🧊 Hold it back'),f(){lg(L('ร่างกายสั่นทั้งคืน แต่คุณยังเป็นคนเดิม','You shake all night, but stay yourself')+eff({hp:-5}))}}])}
function pov(i){const p=PX(),c=p.pov[i];if(!c)return;ask(`${E(c.ic||'🎭')} ${L('คืนนี้คุณคือ','Tonight you are')} ${R(c.n)}`,R(c.x||''),[{t:R(c.a||'—'),f(){S._p8.pv[i]=0;Q((S.age|0)+Rn(2,6),'povB',i)}},{t:R(c.b||'—'),f(){S._p8.pv[i]=1;Q((S.age|0)+Rn(2,6),'povB',i)}}])}
function povB(i){const p=PX(),c=p.pov[i],w=S._p8.pv[i];if(!c)return;lg(`${E(c.ic||'🎭')} ${L('ผลจากคืนที่คุณเป็น','What you did as')} ${R(c.n)}: ${R(w?c.br:c.ar)}${ap(w?c.be:c.ae)}`,'epic')}
function dream(i){const p=PX(),c=p.dr[i];if(!c)return;ask(`💭 ${L('ความฝัน','A dream')}`,R(c.x),[{t:`🅰️ ${R(c.i0||'—')}`,f(){S._p8.dc[i]=0;Q((S.age|0)+Rn(2,6),'dreamB',i)}},{t:`🅱️ ${R(c.i1||'—')}`,f(){S._p8.dc[i]=1;Q((S.age|0)+Rn(2,6),'dreamB',i)}}])}
function dreamB(i){const p=PX(),c=p.dr[i],s=S._p8,ok=s.dc[i]===(c.ok|0);if(ok)s.dok++;lg(`💭 ${L('ความฝันเป็นจริง','The dream comes true')}: ${R(c.r||'')} — ${ok?L('คุณตีความถูก และเตรียมพร้อมไว้แล้ว','you read it right and were ready'):L('คุณตีความผิด','you read it wrong')}${ap(c.e,ok?1:-1)}`,ok?'epic':'')}
function sis(i){const p=PX(),z=S._p8.sis[i];if(!z)return;const who=z.hn||z.vn||rp(z.fam)||L('นักเดินทาง','a traveller');
 ask(`🔗 ${L('ผู้มาเยือนจากโลก','A visitor from')} 「${E(z.n)}」`,`<b>${E(who)}</b> ${z.vn&&who!==z.vn?L(`หนีจาก${E(z.vn)}ข้ามมายัง`,`fled ${E(z.vn)} into`):L('ข้ามมายัง','crossed into')} ${R('{โลก}')}${z.x?`<br><small>${E(z.x)}</small>`:''}${z.fam.length?`<br><small>${L('เขาพูดถึง','They speak of')} ${z.fam.slice(0,2).map(E).join(', ')}</small>`:''}`,[
 {t:L('🤝 ต้อนรับ','🤝 Welcome them'),f(){lg(`🔗 ${E(who)} ${L('เล่าเรื่องโลก','tells you of')} ${E(z.n)} ${L('ให้ฟังทั้งคืน','all night')}${eff({int:3,cha:2})}`,'epic')}},
 {t:L('⚔️ ขับไล่','⚔️ Drive them out'),f(){lg(`🔗 ${E(who)} ${L('หายกลับไปทางรอยแยก','vanishes back through the rift')}${eff({fame:3,karma:-2})}`)}},
 {t:L(`🌀 ขอตามไปดูโลก ${z.n}`,`🌀 Ask to see ${z.n}`),f(){Math.random()<.5?lg(L(`คุณได้เห็น「${E(z.n)}」ชั่วพริบตา แล้วถูกดีดกลับมา`,`You glimpse “${E(z.n)}” before being thrown back`)+eff({int:5,hp:-8}),'epic'):lg(L('ประตูปิดใส่หน้า','The rift slams shut')+eff({hp:-12}))}}])}
function boom(i){const p=PX(),c=p.eco[i];if(!c)return;ask(`${E(c.ic||'🦌')} ${E(c.n)} ${L('ระบาด','overrun')}`,L(`${E(c.n)}ล้นป่าเข้ามาถึงทุ่งนา เพราะไม่มีอะไรล่ามันอีกแล้ว`,`${E(c.n)} spill from the woods into the fields — nothing hunts them now`),[{t:L('🏹 ล่าเพื่อคุมจำนวน','🏹 Cull them'),f(){S._p8.eh[i]=(S._p8.eh[i]|0)+2;lg(L('ทุ่งนารอด แต่ห่วงโซ่ยังเอียง','The fields survive; the chain stays tilted')+eff({mp:.1,karma:-1}))}},{t:L('🌱 หาทางอยู่ร่วมกัน','🌱 Find a way to live with them'),f(){lg(L('คุณพบว่ามันกินศัตรูพืชด้วย','You find they eat the pests too')+eff({int:3,karma:3}),'sum')}}])}
// ---------- 🧠 ความทรงจำ
const MID=()=>'m'+Math.random().toString(36).slice(2,7);
function forget(){const s=S._p8,m=s.mm.find(x=>!x.g);if(!m)return 0;m.g=1;s.ms++;T_(()=>document.querySelectorAll(`[data-p8m="${m.i}"]`).forEach(e=>{e.innerHTML=`<span class="p8Gone">░░░ ${L('ความทรงจำที่ไม่มีอยู่แล้ว','a memory that no longer exists')} ░░░</span>`}));return 1}
H.on('menu','pv8',m=>{try{const p=act();if(!p||!p.mem)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.p8MB'))return;g.insertAdjacentHTML('beforeend',`<button class="opt p8MB" onclick="_pv8.sell()">🧠 ${E(p.mem.n||L('ขายความทรงจำ','Sell a memory'))}<small>${S._p8.mm.filter(x=>!x.g).length} ${L('เรื่อง','kept')}</small></button>`)}catch(e){}});
function sell(){const p=act();if(!p||!p.mem)return;const s=S._p8;T_(()=>closeM());const L0=s.mm.filter(x=>!x.g).slice(-5);
 const o=L0.map(m=>({t:`🫙 ${E(m.t.slice(0,46))}`,s:`${L('อายุ','age')} ${m.a}`,f(){m.g=1;s.ms++;T_(()=>document.querySelectorAll(`[data-p8m="${m.i}"]`).forEach(e=>{e.innerHTML=`<span class="p8Gone">░░░ ${L('ขายไปแล้ว','sold')} ░░░</span>`}));lg(`🧠 ${E(p.mem.n||'')}: ${R(p.mem.x||L('ความทรงจำถูกบรรจุลงขวด','The memory is bottled'))}${ap(p.mem.e)}`,'sum')}}));o.push({t:L('✖ เก็บไว้','✖ Keep them'),f(){}});
 o._rz=1;o._p6=1;o._p7=1;o._p8=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1;z._p8x=1});choice(`🧠 ${E(p.mem.n||L('ขายความทรงจำ','Sell a memory'))}`,L0.length?L('ขายแล้วข้อความนั้นจะหายจากบันทึกชีวิตของคุณจริง','Sold memories vanish from your life log'):L('ยังไม่มีความทรงจำที่มีค่าพอ','No memory worth selling yet'),o)}
// ---------- 🗣️ ภาษา + 🧠 จดความทรงจำ (กรองบันทึก)
function tr(h,p){if(!p||!p.lang||!p.lang.length)return h;const fl=T_(()=>S._p8.fl)|0,gl=fl<25;return String(h).split(/(<[^>]+>)/).map(seg=>seg[0]==='<'?seg:p.lang.reduce((x,w)=>w.m&&w.w&&w.m.length>=2?rep2(x,w.m,gl?`<span class="p8W" title="${E(w.m)}">${E(w.w)}<small>·${E(w.m)}</small></span>`:`<span class="p8W" title="${E(w.m)}">${E(w.w)}</span>`):x,seg)).join('')}
function rep2(x,m,r){let n=0;return x.split(m).reduce((a,b,i)=>i===0?b:a+(n++<2?r:m)+b,'')}
H.filter('feed','pv8',a=>{try{const p=act();if(!a||!p)return a;let h=tr(a.html,p);if(p.mem&&/epic|myth/.test(a.cls||'')&&!/🧠|░░░/.test(h)){const s=S._p8,i=MID();s.mm.push({i,t:strip(a.html).slice(0,60),a:S.age|0});if(s.mm.length>30)s.mm.shift();h=`<span data-p8m="${i}">${h}</span>`}return h===a.html?a:Object.assign({},a,{html:h})}catch(e){return a}});
// ---------- ป้ายในตัวเลือก (เผ่าศัตรู ข้อห้ามเผ่า สัตว์ใกล้สูญ ภารกิจร่วม) + ภาษา
H.filter('choice','pv8',a=>{const p=act();if(!p||!a||!Array.isArray(a.opts)||a.opts._p8||a.opts.some(o=>!o||o._p8x||typeof o.f!=='function'))return a;const s=S._p8,rc=p.race[s.rc];
 const tb=rc&&rc.tb?rc.tb.split(/[,，\s]+/).filter(Boolean):[],gw=p.gq&&!s.gqd?(p.gq.k==='kw'?String(p.gq.kw||'').split(/[,，\s]+/).filter(Boolean):null):null;
 const opts=a.opts.map(o=>{const t=strip(o.t),ks=kinds(t),tg=[];if(rc&&rc.en&&t.includes(rc.en))tg.push(`⚔️${E(rc.en)}`);if(tb.some(w=>t.includes(w)))tg.push(`⛔${L('ข้อห้ามเผ่า','race taboo')}`);
  s.rare.forEach(i=>{const c=p.eco[i];if(c&&(t.includes(c.n)||String(c.kw||'').split(/[,，\s]+/).filter(Boolean).some(w=>t.includes(w))))tg.push(`⚠️${E(c.n)} ${L('ใกล้สูญพันธุ์','nearly extinct')}`)});
  if(p.gq&&!s.gqd&&(gw?gw.some(w=>t.includes(w)):ks.includes(p.gq.k)))tg.push(`${E(p.gq.ic||'🌍')}${L('ช่วยภารกิจโลก','world quest')}`);
  const o2=tg.length?Object.assign({},o,{s:(o.s?o.s+' · ':'')+tg.join(' · ')}):o;return p.lang.length?Object.assign({},o2,{t:tr(o2.t,p)}):o2});
 const out=opts;out._p8=1;['_rz','_p6','_p7'].forEach(k=>{if(a.opts[k])out[k]=1});
 return Object.assign({},a,{opts:out,title:tr(a.title,p),text:tr(a.text||'',p)})});
H.on('picked','pv8',({opt})=>{const p=act();if(!p||!opt||opt._p8x)return;const s=S._p8,t=strip(opt.t),ks=kinds(t),has=(kw)=>String(kw||'').split(/[,，\s]+/).filter(Boolean).some(w=>t.includes(w));
 p.law.forEach((c,i)=>{if((c.on==='kw'&&has(c.kw))||(c.on==='kind'&&ks.includes(c.k))){if(Math.random()*100<(c.p||100))fire(i)}});
 const rc=p.race[s.rc];if(rc&&rc.tb&&has(rc.tb))lg(`⛔ ${L('คุณฝ่าฝืนข้อห้ามของเผ่า','You broke your race’s taboo')} ${E(rc.n)}${eff({karma:-3,fame:-2})}`);
 if(p.gq&&!s.gqd&&(p.gq.k==='kw'?has(p.gq.kw):ks.includes(p.gq.k)))s.gc++;
 p.eco.forEach((c,i)=>{if(has(c.kw)||(c.n&&t.includes(c.n)&&(ks.includes('risk')||ks.includes('cruel'))))s.eh[i]=(s.eh[i]|0)+1});
 p.body.forEach((c,i)=>{if(c.kw&&has(c.kw)&&s.bd!==i&&(S.age|0)>=(c.ag|0))setTimeout(()=>shift(i),900)});
 if(ks.includes('study'))s.fl+=2;setTimeout(near,300)});
// ---------- 🪦 ตอนตาย: คำทำนาย · ส่งสถิติ/ภารกิจ/นิเวศ · จดหมาย
H.on('death','pv8',()=>{const k=T_(()=>S&&S.pvK),p=k&&k.x&&N8(k.x.p8),s=S&&S._p8;if(!p||!s)return;clearInterval(poll);const a=S.age|0,kill=T_(()=>S._p7.kill)|0;
 let ch=0;if(p.pro&&(p.pro.c||[]).length){const C={age:v=>a>=v,nokill:()=>!kill,karma:v=>(S.karma|0)>=v,dark:v=>(S.karma|0)<=v,fame:v=>(S.fame|0)>=v,race:v=>s.rc===(v|0)-1,realm:()=>!!s.rmv,law:v=>s.lt>=v,body:()=>!!s.bdv,dream:v=>s.dok>=v,gq:v=>s.gc>=v,mem:v=>s.ms>=v};
  ch=p.pro.c.every(c=>T_(()=>C[c.k]&&C[c.k](c.v)));if(ch)T_(()=>addFeed('ev',`📜 <b>${L('คำทำนายเป็นจริง — คุณคือ','The prophecy is fulfilled — you are')} ${E(p.pro.t||L('ผู้ถูกเลือก','the Chosen One'))}</b><br>“${R(p.pro.x)}”`,'myth'))}
 setTimeout(()=>{const e={};p.eco.forEach((c,i)=>{if(s.eh[i])e['e'+i]=Math.min(5,s.eh[i])});api8('die',{c:k.c,a,g:Math.min(5,s.gc),e,dc:String(S.deathCause||'').slice(0,24),en:T_(()=>S._p7e)||'',pro:ch?1:0,n:String(S.name||'').slice(0,20)}).catch(()=>{})},400);
 if(p.lt){let n=0;const iv=setInterval(()=>{const el=document.getElementById('end');if(++n>30){clearInterval(iv);return}if(!el||el.querySelector('.p8Lt'))return;clearInterval(iv);
  el.insertAdjacentHTML('beforeend',`<div class="p8Lt"><label for="p8LtT">✉️ ${L('เขียนถึงตัวเองในชาติหน้า (ในโลกนี้)','Write to your next life (in this world)')}</label><div class="p7InR"><input id="p8LtT" maxlength="80" placeholder="${L('เช่น อย่าไว้ใจคนที่ยิ้มให้ตอนฝนตก','e.g. never trust the one who smiles in the rain')}"><input id="p8LtA" type="number" min="1" max="120" value="18" aria-label="age" style="max-width:70px"><button class="gbtn" onclick="_pv8.letter('${E(k.c)}')">${L('ส่ง','Send')}</button></div></div>`)},500)}});
function letter(c){const t=((document.getElementById('p8LtT')||{}).value||'').trim(),a=+((document.getElementById('p8LtA')||{}).value||18);if(t.length<2)return;const L0=T_(()=>LS.get('murim_p8l_'+c,[]))||[];L0.push({t:t.slice(0,80),a:cl(a|0,1,120)});T_(()=>LS.set('murim_p8l_'+c,L0.slice(-5)));const b=document.querySelector('#end .p8Lt button');if(b)b.textContent='✅'}

const css=document.createElement('style');css.textContent=`#modal .p8Ef{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:12px}#modal .p8Ef label{display:flex;align-items:center;gap:2px}#modal .p8Ef input{width:56px;min-height:32px;padding:4px;box-sizing:border-box}
#modal .p8Tok{opacity:.85}#modal .p8Bar{display:flex;gap:4px;align-items:flex-end;height:80px;margin:8px 0}#modal .p8Bar>div{flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end}#modal .p8Bar i{display:block;width:100%;height:64px;background:#f5c542aa;border-radius:4px 4px 0 0;transform-origin:bottom}
.p8W{border-bottom:1px dotted currentColor}.p8W small{opacity:.6;font-size:.8em}.p8Gone{opacity:.45;letter-spacing:1px}#end .p8Lt{margin:12px 0;padding:10px;border-radius:12px;background:#ffffff08}`;document.head.appendChild(css);
window._pv8={sec,set,add,addc,del,fill,stats,god,sell,letter,R};
try{wReady('pv8')}catch(e){}
})();
