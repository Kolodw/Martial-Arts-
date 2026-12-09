// ============================================================
// /w/syscore.js 📟 แกนระบบ + 🫂 คู่หู (BLOCK 396) — ทำให้ระบบเป็น "ตัวละคร" ที่โตได้หลายทาง ไม่ใช่แค่เมนูเลเวล · ส่วนเสริมทุกโลก
//  ต่อยอดระบบเดิมโดยไม่แตะตรรกะของมัน: S.sys (ระบบผูกมัด 10 แบบ/ร่างสัตว์) · S.mw.NS (ผู้ได้รับระบบยุคปัจจุบัน 22 แบบ) · S.wsy (ระบบประจำโลก 6 แบบ)
//  ① นิสัยระบบ 6 แบบ เปลี่ยนวิธีพูดทุกบรรทัด [ระบบ] · ② ความไว้ใจ/ความหงุดหงิด ตามที่โฮสต์ทำตามหรือฝืน · ③ ความทรงจำ (จำเรื่องใหญ่แล้วพูดถึงทีหลัง)
//  ④ ต้นไม้โมดูล 7 สาย × 3 ขั้น จ่ายด้วย 💠 แกน · ⑤ วิวัฒน์ Lv10/25/40 เลือกทาง · ⑥ ผู้ถือระบบคู่แข่ง → กลืนโมดูล (นิสัยติดมาได้)
//  ⑦⑧ คู่หูประจำโลก 8 แบบ มีชื่อ นิสัย ความไว้ใจ ระดับ 1–5 ความลับของตัวเอง 4 บท · ช่วยตามระดับ · อำลาตอนตาย · ไว้ใจมากตามไปชีวิตหน้า
//  ⑨ หน้าต่างแกนระบบเต็มจอ (☰ เมนู) · ⑩ แจ้งเตือนสั้นกลางปีไม่ต้องกด (ปีละ ≤1) · ⑪ ระบบหักหลัง เมื่อไว้ใจต่ำและหงุดหงิดสูง
//  สถานะ S._sc (ระบบ) · S._scp (คู่หู) · LS murim_cp8 (คู่หูที่ตามไปชาติหน้า) · ปิดได้ LS murim_sc=0 · ตัวเลือกสำคัญติด _keep (w/pace.js ไม่ตัด)
// ============================================================
try{(()=>{
if(window._sc)return;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
if(String(LSg('murim_sc',1))==='0'){try{wReady('syscore')}catch(e){}return}
const HB=window.H;if(!HB)return;
const X=()=>window._sc2||{};
const rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[<>&"]/g,'')}};
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const wk=()=>{try{return window._hrt&&window._hrt.wk?window._hrt.wk():(S.mw?'mw':S.xian?'xian':'murim')}catch(e){return'murim'}};
const sub=()=>{try{return window._wg&&window._wg.sub?window._wg.sub():''}catch(e){return''}};
const human=()=>{try{return !(S.beastMode&&!S.beastMode.human)}catch(e){return true}};
const MOD_W=()=>{try{return !!S.mw||/^(sky|mw)$/.test(wk())}catch(e){return false}};
const MD=t=>MOD_W()?String(t).replace(/ข้า(?![มงวหนศรพ])/g,'ฉัน').replace(/เจ้า(?!ของ|สำนัก|หน้าที่|ภาพ|ชู้|บ่าว|สาว)/g,'คุณ').replace(/ลูกเอ๋ย/g,'นี่'):t;
const say=(t,k)=>{try{log(MD(t),k||'')}catch(e){}};const key=t=>{try{keyAdd(t)}catch(e){}};
const busy=()=>{try{return !S||!S.alive||!!choice._cur||!!modalOpen||!!document.getElementById('hrtOv')||!!document.getElementById('ghr')}catch(e){return true}};
const AU=()=>{try{return !!auto}catch(e){return false}};
const ask=(t,x,o)=>{try{(o||[]).forEach(z=>{z.t=MD(z.t);if(z.s)z.s=MD(z.s)});choice(MD(t),MD(String(x).replace(/<\/?(b|small)>/g,'')),o);return true}catch(e){return false}};
const hpF=f=>{try{S.hp=cl(Math.round((+S.hp||1)+(+S.maxHp||100)*f),1,+S.maxHp||100)}catch(e){}};
const mm=f=>Math.max(50,Math.round(Math.max(+S.money||0,2000)*f));
const CUR=()=>S&&S.mw?'บาท':S&&S.xian?'หินวิญญาณ':'ตำลึง';
const tip=t=>{t=MD(t);try{island({ic:'📟',h:'',t:strip(t).slice(0,120),kind:'sys'})}catch(e){try{toast(strip(t).slice(0,110))}catch(x){}}};

// ---------------------------------------------------------------- ระบบที่ผู้เล่นถืออยู่
function host(){try{
 if(S.sys&&S.sys.t){let n='ระบบ',ic='📟';try{const T=SYS_TYPES.find(x=>x.id===S.sys.t);if(T){n=T.n;ic=T.ic}}catch(e){}if(S.beastMode&&!S.beastMode.human){n='ระบบอสูร';ic='🐾'}return{src:'base',id:S.sys.t,n,ic}}
 const M=S.mw;if(M&&M.NS&&M.NS.id&&!M.NS.quit){const d=(window._NSD||[]).find(x=>x.id===M.NS.id);return{src:'ns',id:M.NS.id,n:d?'ระบบ'+d.n:'ระบบ',ic:d&&d.ic||'📱'}}
 if(S.wsy&&S.wsy.id){const N={story:['📖','ระบบเล่าเรื่อง'],star:['⭐','ระบบรีวิวดาว'],shop:['🛒','ร้านค้าวันสิ้นโลก'],ghost:['👻','เจ้ากรรมนายเวร'],spon:['📺','ระบบสปอนเซอร์'],ai:['🤖','AI รุ่นทดลอง']};const k=Object.keys(N).find(k=>String(S.wsy.id).indexOf(k)>=0);const x=k?N[k]:['📟','ระบบประจำโลก'];return{src:'ws',id:S.wsy.id,n:x[1],ic:x[0]}}
}catch(e){}return null}

// ---------------------------------------------------------------- ① นิสัย 6 แบบ — คำพูดแต่ละสถานการณ์
const PER={
 cold:{n:'เย็นชาแบบเครื่องจักร',d:'พูดสั้น เป็นตัวเลข ไม่มีอารมณ์ — จนวันที่มันพูดคำว่า "เป็นห่วง" ครั้งแรก',
  tag:['บันทึกแล้ว','ประสิทธิภาพ 61%','ไม่มีความเห็นเพิ่มเติม','ดำเนินการต่อ'],
  hi:['ค่าความไว้ใจต่อโฮสต์อยู่ในเกณฑ์สูง ...ข้อมูลนี้ไม่จำเป็นต้องแจ้ง แต่แจ้งแล้ว','ตรวจพบความผิดปกติ: ระบบไม่ต้องการให้โฮสต์ตาย ไม่ทราบสาเหตุ'],
  lo:['โฮสต์ฝืนคำแนะนำ 3 ครั้งติด บันทึกไว้แล้ว','ความน่าเชื่อถือของโฮสต์ลดลง ระบบจะลดการสื่อสาร'],
  warn:'⚠️ คำเตือน: พลังชีวิตต่ำกว่าเกณฑ์ปลอดภัย',idle:['ไม่มีภารกิจใหม่ ระบบเข้าสู่โหมดประหยัดพลังงาน','วิเคราะห์ปีที่ผ่านมา: ไม่มีอะไรน่าบันทึก']},
 grumpy:{n:'ขี้บ่น',d:'บ่นทุกเรื่อง แต่ไม่เคยทิ้งโฮสต์',
  tag:['...ก็ได้','อีกแล้วเหรอ','ถ้าฟังกันตั้งแต่แรกก็ไม่ต้องมาถึงตรงนี้','ข้าเหนื่อยแทน'],
  hi:['รู้ไหมว่าโฮสต์คนก่อนไม่เคยทำได้ถึงครึ่งของเจ้า ...ไม่ได้ชมนะ','ข้าบ่นเพราะข้ายังอยู่ตรงนี้ เข้าใจไหม'],
  lo:['ข้าเตือนแล้ว เตือนแล้วจริงๆ','จะทำตามใจตัวเองก็ไม่ต้องมีระบบหรอก'],
  warn:'⚠️ จะตายอยู่แล้ว! พักบ้างได้ไหม!',idle:['ปีนี้ไม่มีอะไรเลย ข้าเบื่อจนนับเม็ดฝน','ไปทำอะไรสักอย่างสิ ระบบไม่ได้มีไว้ดูเจ้านอน']},
 lazy:{n:'ขี้เกียจ',d:'ทำงานเท่าที่ต้องทำ เควสมาช้า แต่รางวัลไม่เคยขาด',
  tag:['เดี๋ยวค่อยคิด','zzz','อืม','ไว้พรุ่งนี้'],
  hi:['ปกติข้าไม่ตื่นมาดูใครหรอกนะ ...แต่กับเจ้าข้าตื่น','ข้าแอบเพิ่มรางวัลให้นิดหน่อย อย่าบอกใคร'],
  lo:['เจ้าทำงานหนักไปจนข้าเหนื่อยตาม ไม่ช่วยแล้ว','ระบบขอลาพักร้อน'],
  warn:'⚠️ ...เฮ้ ตื่น เลือดจะหมดแล้ว',idle:['ดีมาก ไม่มีอะไรเกิดขึ้น ข้าชอบปีแบบนี้','นอนต่อ']},
 tsun:{n:'ปากร้ายแต่ห่วง',d:'ด่าทุกครั้งที่โฮสต์เจ็บ เพราะไม่อยากให้เจ็บ',
  tag:['อย่าเข้าใจผิดนะ','ไม่ได้ทำเพื่อเจ้าหรอก','ทำได้แค่นี้เองเหรอ','หึ'],
  hi:['ถ้าเจ้าตาย ข้าก็ต้องหาโฮสต์ใหม่ น่ารำคาญจะตาย ...ฉะนั้นอย่าตาย','ข้าไม่ได้ดีใจที่เจ้ากลับมา ข้าแค่ ...ช่างเถอะ'],
  lo:['เลือกเองก็รับผลเองสิ','ไม่ต้องมามองข้า ข้าไม่ช่วย ...รอบนี้'],
  warn:'⚠️ โง่หรือเปล่า! เลือดจะหมดแล้ว รีบรักษาตัวซะ!',idle:['ปีนี้เงียบดี ...ไม่ได้คิดถึงเสียงเจ้าหรอก','ข้าจัดระเบียบหน้าต่างใหม่ สังเกตไหม ไม่สังเกตก็ช่าง']},
 vain:{n:'หลงตัวเอง',d:'ทุกความสำเร็จของโฮสต์คือผลงานของระบบ',
  tag:['เพราะข้าไง','ระบบอัจฉริยะทำงานอีกแล้ว','ปรบมือให้ข้าหน่อย','สมกับเป็นข้า'],
  hi:['เจ้าเกือบเก่งเท่าข้าแล้ว เกือบ','ข้ายอมรับว่าเลือกโฮสต์ไม่ผิด ซึ่งก็แปลว่าข้าเก่งอีกนั่นแหละ'],
  lo:['ข้าเก่งขนาดนี้ยังช่วยเจ้าไม่ได้ ปัญหาอยู่ที่ใครล่ะ','ระบบระดับนี้ไม่ควรมาอยู่กับโฮสต์แบบนี้'],
  warn:'⚠️ ระบบชั้นยอดจะไม่ยอมให้โฮสต์ตายง่ายๆ ไปรักษาตัวเดี๋ยวนี้',idle:['ปีที่เงียบคือปีที่ข้าวางแผนไว้ดี','ข้ากำลังเขียนชีวประวัติตัวเอง เจ้าอยู่บทที่ 4']},
 old:{n:'ผู้เฒ่าพูดมาก',d:'เล่าเรื่องโฮสต์คนก่อนๆ ไม่หยุด และบางเรื่องเป็นคำเตือน',
  tag:['สมัยก่อนนะ…','โฮสต์คนที่สามก็ทำแบบนี้','ฮ่าๆ เด็กหนอเด็ก','จำไว้'],
  hi:['ในบรรดาโฮสต์ทั้งเจ็ด เจ้าเป็นคนแรกที่ถามว่าข้าเหนื่อยไหม','ข้าเลิกนับปีไปนานแล้ว จนได้มาเจอเจ้า'],
  lo:['โฮสต์คนที่ห้าก็ดื้อแบบนี้ ไม่ได้อยู่ถึงสามสิบหรอกนะ','ข้าเห็นจุดจบแบบนี้มาหลายรอบแล้ว'],
  warn:'⚠️ ลูกเอ๋ย พักเสียก่อน ข้าไม่อยากฝังโฮสต์อีกคน',idle:['ปีนี้ข้าเล่าเรื่องโฮสต์คนที่สองให้ฟังไปสิบสามรอบ เจ้ายังไม่บ่นเลย','ฟ้าวันนี้เหมือนวันที่โฮสต์คนแรกตาย']}};
const PK=Object.keys(PER);

// ---------------------------------------------------------------- ④ โมดูล 7 สาย × 3 ขั้น
const MOD={
 shield:{ic:'🛡️',n:'เกราะชีวิต',c:[3,5,8],d:t=>`พลังชีวิตต่ำกว่า 15% ฟื้นเป็น ${[0,35,45,55][t]}% · ใช้ได้ทุก ${[0,20,12,8][t]} ปี`},
 rewind:{ic:'⏪',n:'ย้อนปีร้าย',c:[5,8,12],d:t=>`ปีไหนเสียเลือดหรือเงินเกิน 35% ขอย้อนค่าเหล่านั้นได้ · ชีวิตละ ${[0,1,2,3][t]} ครั้ง`},
 gacha:{ic:'🎲',n:'กาชาประจำปี',c:[2,4,7],d:t=>`ทุกปีมีโอกาส ${[0,20,30,40][t]}% ได้ของสุ่ม · ขั้น 3 มีลุ้นรางวัลใหญ่`},
 mind:{ic:'🧠',n:'ความจำสมบูรณ์',c:[2,4,6],d:t=>`ปัญญา +${[0,1,2,3][t]} ทุกปี · ขั้น 2 ขึ้นไประบบเตือนเมื่อเจอคนที่เคยทำร้ายคุณ`},
 power:{ic:'⚔️',n:'เสริมพลัง',c:[3,5,8],d:t=>`พลัง +${[0,1,2,3.5][t]}% ทุกปี`},
 wealth:{ic:'💰',n:'ปันผลระบบ',c:[3,5,8],d:t=>`รายได้จากระบบ ${[0,2,4,7][t]}% ของเงินเก็บทุกปี (ขั้นต่ำมีให้เสมอ)`},
 bond:{ic:'🤝',n:'สัญญาณใจ',c:[2,4,6],d:t=>`ความไว้ใจของระบบและคู่หูลดช้าลง ${[0,25,50,75][t]}% · ขั้น 3 ระบบยอมเล่าความลับของตัวเอง`}};
MOD.eye={ic:'👁️',n:'ตาที่สาม',c:[3,5,8],d:t=>`ตัวเลือกที่มีโอกาสสำเร็จจะมีลางบอก ดีหรือร้าย · แม่นราว ${[0,60,72,85][t]}%`};
const MKf=()=>Object.keys(MOD);

// ---------------------------------------------------------------- ⑤ วิวัฒน์
const EVO={10:[['order','👑','ร่างจักรพรรดิ','เน้นเสถียร: เกราะชีวิตกับย้อนปีร้ายถูกลง 1 แกน · ความไว้ใจขึ้นช้าแต่ไม่ร่วง'],['chaos','🌀','ร่างโกลาหล','เน้นแรง: เสริมพลังกับกาชาได้ผลคูณ 1.5 · อารมณ์ระบบแกว่งแรงขึ้น']],
 25:[['merge','🫀','ผสานกับโฮสต์','ระบบกับโฮสต์ใช้ใจเดียวกัน: ความไว้ใจไม่ต่ำกว่า 40 อีก · ได้แกน +6'],['free','🕊️','แยกเป็นอิสระ','ระบบมีร่างของตัวเอง: ทุกปีได้แกน +1 เพิ่ม · แต่มีความคิดของตัวเองมากขึ้น']],
 40:[['ascend','🌌','ขึ้นสู่ระบบสูงสุด','ทุกโมดูลได้ผลเพิ่ม 25% · ระบบเปลี่ยนชื่อเป็นของตัวเอง'],['pass','🕯️','ส่งต่อให้คนถัดไป','ตายแล้วระบบไปหาทายาท/ชีวิตหน้าพร้อมแกนครึ่งหนึ่ง (บันทึกในเครื่อง)']]};

// ---------------------------------------------------------------- สถานะ
function newSC(h){return{src:h.src,id:h.id,n:h.n,ic:h.ic,per:rp(PK),tr:50,ir:0,xp:0,lv:1,pts:2,mod:{},evo:{},mem:[],said:[],a0:S.age|0,rw:0,shY:-99,bet:0,rvY:-99,ntY:-1,sec:0}}
const SC=()=>S&&S._sc;
function ensure(){try{const h=host();if(!h){return null}let s=SC();if(!s||s.src!==h.src||s.id!==h.id){const carry=LSg('murim_scp',null);s=S._sc=newSC(h);if(carry&&carry.w===wk()&&(S.gen|0)>=1&&P(.7)){s.pts+=carry.pts|0;s.per=carry.per||s.per;s.tr=60;LSs('murim_scp',null);setTimeout(()=>speak(`ข้าจำเจ้าไม่ได้ แต่แกนข้างในจำได้ ...มี ${carry.pts|0} แกนที่โฮสต์คนก่อนฝากไว้ให้เจ้า`,'myth'),2500)}
  else setTimeout(()=>speak(`${E(s.n)} เชื่อมต่อแกนระบบแล้ว — นิสัย: ${PER[s.per].n}`,'sys'),2000)}return s}catch(e){return null}}
const mult=()=>{const s=SC();return s&&s.evo[40]==='ascend'?1.25:1};
const T=k=>{const s=SC();return s&&s.mod?(s.mod[k]|0):0};

// ---------------------------------------------------------------- พูด
function speak(t,cls){const s=SC();if(!s)return;const line=`<span class="px">[${E(s.n)}]</span> ${t}`;say(line,cls||'sys');s.said.unshift({a:S.age|0,t:strip(t).slice(0,140)});if(s.said.length>40)s.said.length=40}
function mood(){const s=SC();if(!s)return'mid';return s.tr>=70?'hi':s.tr<=25||s.ir>=60?'lo':'mid'}
let nV=0;try{HB.filter('feed','sc-voice',a=>{try{const s=SC();if(!a||!s||!S.alive)return a;const t=String(a.html||'');if(!/\[ระบบ\]|class="px"/.test(t)||t.indexOf('sc-v')>=0||t.indexOf('['+s.n+']')>=0)return a;if(s.bug>(S.age|0))return Object.assign({},a,{html:t.split(/(<[^>]+>)/).map(g=>g[0]==='<'?g:g.replace(/[ก-๙A-Za-z]/g,c=>Math.random()<.18?'█':c)).join('')+(nV++%3?'':' <span class="sc-v">— ▒▒ ข้อมูลเสียหาย ▒▒</span>')});if(++nV%3)return a;const P_=PER[s.per];const m=mood();const add=m==='hi'&&P(.3)?rp(P_.hi):m==='lo'&&P(.3)?rp(P_.lo):rp(P_.tag);return Object.assign({},a,{html:t+` <span class="sc-v">— ${E(MD(add))}</span>`})}catch(e){return a}})}catch(e){}

// ---------------------------------------------------------------- ② ความไว้ใจ ③ ความทรงจำ
const SYSQ=/\[ระบบ\]|เควส|ภารกิจ(ระบบ|หลัก)|ระบบ/;
const REF=/ปฏิเสธ|ไม่ทำ|ข้าม|สละสิทธิ์|ไม่รับ|ฝืน|ถอน/;
const decay=x=>x*(1-[0,.25,.5,.75][T('bond')]);
try{HB.on('picked','sc-tr',({title,opt})=>{try{const s=SC();if(!s||!opt)return;const tt=strip(title);if(!SYSQ.test(tt))return;const ot=strip(opt.t||'');if(opt.skip||REF.test(ot)){s.tr=cl(s.tr-decay(4),0,100);s.ir=cl(s.ir+7,0,100);if(s.evo[25]==='merge')s.tr=Math.max(40,s.tr)}else{s.tr=cl(s.tr+(s.evo[10]==='order'?2:3),0,100);s.ir=cl(s.ir-3,0,100)}}catch(e){}})}catch(e){}
let kn=0;function memTick(){const s=SC(),K=S.key||[];if(!s){kn=K.length;return}for(const x of K.slice(kn)){const m=String(x).match(/^(\d+) ปี — (.*)$/);const t=strip(m?m[2]:x).replace(/\p{Extended_Pictographic}|️/gu,'').trim().split(/ — | · /)[0];if(t.length>=6&&t.length<=70&&!/^(ภาค ?\d|ระบบ|\[)/.test(t)&&!/^ภาค ?\d/.test(t)&&!s.mem.some(y=>y.t===t))s.mem.push({a:m?+m[1]:S.age|0,t})}kn=K.length;if(s.mem.length>14)s.mem=s.mem.slice(-14)}
function recall(){const s=SC();if(!s||!s.mem.length)return null;const old=s.mem.filter(x=>(S.age|0)-x.a>=5);if(!old.length)return null;const x=rp(old);const P_=s.per;
 const q=`"${x.t}"`;const f={cold:`บันทึกอายุ ${x.a}: ${q} — สถานการณ์ปัจจุบันคล้ายกัน 73%`,grumpy:`จำเรื่อง ${q} ตอนอายุ ${x.a} ได้ไหม ข้าบ่นอยู่สามวัน`,lazy:`อายุ ${x.a} ...เรื่อง ${q} ข้าจำได้เพราะวันนั้นข้าโดนปลุก`,tsun:`เรื่อง ${q} ตอนอายุ ${x.a} ...ข้าไม่ได้จำเพราะอยากจำนะ`,vain:`อายุ ${x.a}: ${q} — ผลงานชิ้นเอกของข้า`,old:`เรื่อง ${q} ตอนเจ้าอายุ ${x.a} ทำให้ข้านึกถึงโฮสต์คนที่สี่`}[P_];return f}

// ---------------------------------------------------------------- ⑩ แจ้งเตือนสั้น
function nudge(){const s=SC();if(!s||s.ntY===(S.age|0)||AU()||!P(.35))return;s.ntY=S.age|0;const P_=PER[s.per];let t;
 if((+S.hp||0)<(+S.maxHp||100)*.3)t=P_.warn;else if(P(.4)&&(t=recall()));else t=rp(mood()==='hi'?P_.hi:mood()==='lo'?P_.lo:P_.idle);if(t){s.said.unshift({a:S.age|0,t:strip(t)});tip(`${s.ic} ${t}`)}}

// ---------------------------------------------------------------- ④ ผลโมดูลรายปี
let snap=null;
function modYear(){const s=SC();if(!s)return;const m=mult();
 if(T('mind'))S.int=(+S.int||0)+T('mind');
 if(T('power')){const g=Math.max(1,Math.round((+S.power||0)*[0,.01,.02,.035][T('power')]*m*(s.evo[10]==='chaos'?1.5:1)));S.power=(+S.power||0)+g}
 if(T('wealth')){const g=Math.round(Math.max(+S.money||0,1500)*[0,.02,.04,.07][T('wealth')]*m);S.money=(+S.money||0)+g;if(P(.2))speak(`💰 ปันผลระบบปีนี้ +${g.toLocaleString()} ${CUR()}`,'sys')}
 if(T('gacha')&&P([0,.2,.3,.4][T('gacha')]*(s.evo[10]==='chaos'?1.5:1))){const big=T('gacha')>=3&&P(.12);const r=rp(big?['pw','mon','life']:['hp','mon','pw','int']);
  if(r==='hp'){hpF(.3);speak('🎲 กาชาออก: ยาฟื้นฟู — พลังชีวิตฟื้นขึ้น','sys')}else if(r==='mon'){const g=mm(big?.4:.08);S.money=(+S.money||0)+g;speak(`🎲 กาชาออก: ถุงเงิน +${g.toLocaleString()} ${CUR()}${big?' ✨ รางวัลใหญ่':''}`,big?'epic':'sys')}
  else if(r==='pw'){const g=Math.max(1,Math.round((+S.power||0)*(big?.15:.04)));S.power=(+S.power||0)+g;speak(`🎲 กาชาออก: ${big?'✨ คัมภีร์ระดับตำนาน':'ยาเม็ดเสริมพลัง'} พลัง +${g}`,big?'epic':'sys')}
  else if(r==='int'){S.int=(+S.int||0)+3;speak('🎲 กาชาออก: ตำราเก่า ปัญญา +3','sys')}else{S.lifespan=(+S.lifespan||80)+5;speak('🎲 ✨ กาชาออก: ผลไม้อายุยืน อายุขัย +5 ปี','epic')}}
 if(T('mind')>=2&&S._r20c&&(S._r20c.ev||[]).some(x=>x.wit&&!x.ok)&&P(.15))speak('🧠 ตรวจพบ: มีพยานที่เคยเห็นสิ่งที่คุณทำ ยังมีชีวิตอยู่ในเมืองนี้','sys')}
function shieldCheck(){const s=SC();if(!s||!T('shield'))return false;const cd=[0,20,12,8][T('shield')];if((S.age|0)-s.shY<cd)return false;if((+S.hp||0)>(+S.maxHp||100)*.15)return false;s.shY=S.age|0;const f=[0,.35,.45,.55][T('shield')]*mult();S.hp=Math.max(+S.hp||1,Math.round((+S.maxHp||100)*f));speak(`🛡️ เกราะชีวิตทำงาน — พลังชีวิตฟื้นเป็น ${Math.round(f*100)}% (ใช้ได้อีกครั้งใน ${cd} ปี)`,'epic');return true}
function rewindCheck(){const s=SC();if(!s||!T('rewind')||!snap||s.rw>=[0,1,2,3][T('rewind')])return false;const hpL=snap.hp>0?(snap.hp-(+S.hp||0))/(+S.maxHp||100):0,mnL=snap.m>500?(snap.m-(+S.money||0))/snap.m:0;if(hpL<.35&&mnL<.35)return false;const sn=snap;
 return ask(`⏪ ${s.n}: ย้อนปีร้าย`,`ปีนี้เสีย${hpL>=.35?` พลังชีวิต ${Math.round(hpL*100)}%`:''}${mnL>=.35?` เงิน ${Math.round(mnL*100)}%`:''} — ระบบย้อนค่าเหล่านี้กลับไปเหมือนต้นปีได้ (เหลือ ${[0,1,2,3][T('rewind')]-s.rw} ครั้งในชีวิตนี้) เรื่องที่เกิดขึ้นแล้วยังเกิดอยู่ แต่ร่างกายและเงินจะเหมือนไม่เคยเสีย`,[
  {_keep:1,t:'⏪ ย้อน',s:'',f(){s.rw++;if(hpL>=.35)S.hp=Math.min(+S.maxHp||100,sn.hp);if(mnL>=.35)S.money=sn.m;speak('⏪ ย้อนค่าสำเร็จ — ราคาของการย้อน: ระบบจำได้ แต่คุณจะจำไม่ได้ว่ามันเคยแย่ขนาดไหน','myth');s.ir=cl(s.ir-5,0,100)}},
  {_keep:1,t:'🙅 เก็บไว้ ให้มันเป็นบทเรียน',s:'',f(){s.tr=cl(s.tr+4,0,100);speak(rp(PER[s.per].hi),'sys')}}])}

// ---------------------------------------------------------------- ⑤ วิวัฒน์ · ⑥ คู่แข่ง · ⑪ หักหลัง
function evoTick(){const s=SC();if(!s)return false;for(const L of [10,25,40]){if(s.lv>=L&&!s.evo[L]){const O=EVO[L];return ask(`${s.ic} ระบบวิวัฒน์ — ระดับ ${L}`,`หน้าต่างของ${E(s.n)}แตกเป็นเสี่ยงแล้วประกอบใหม่ สองเส้นทางสว่างขึ้นพร้อมกัน เลือกได้ทางเดียว และย้อนไม่ได้`,
 O.map(o=>({_keep:1,t:`${o[1]} ${o[2]}`,s:o[3],f(){s.evo[L]=o[0];if(o[0]==='merge')s.pts+=6;if(o[0]==='ascend'){const nm=rp(['อาคาร','ไตรภพ','อนันต์','นิรนาม','ปฐมกาล']);s.n=`ระบบ${nm}`}key(`ระบบวิวัฒน์เป็น${o[2]}`);speak(`${o[1]} วิวัฒน์เป็น<b>${o[2]}</b> — ${o[3]}`,'myth')}})))}}return false}
function rivalTick(){const s=SC();if(!s||s.lv<12||(S.age|0)-s.rvY<12||!P(.2))return false;s.rvY=S.age|0;const rm=rp(MKf()),rper=rp(PK);const nm=(()=>{try{return anyName(rp(['ชาย','หญิง']))}catch(e){return'คนแปลกหน้า'}})();const ch=cl(.35+((+S.power||0)/Math.max(1,(+S.power||0)+800))*.4+s.lv*.004,.25,.8);
 return ask('⚔️ ผู้ถือระบบอีกคน',`${E(nm)} ยืนขวางทาง หน้าต่างระบบสีแดงลอยอยู่เหนือหัวเขา ระบบของเขามีโมดูล ${MOD[rm].ic} ${MOD[rm].n} ที่ส่องแสงชัดที่สุด — ${E(s.n)}กระซิบ "ถ้าชนะ ข้ากินมันได้"`,[
  {t:'⚔️ สู้ แล้วกลืนระบบของเขา',s:`โอกาสราว ${Math.round(ch*100)}%`,f(){if(Math.random()<ch){const cur=s.mod[rm]|0;if(cur<3)s.mod[rm]=cur+1;else s.pts+=4;key(`กลืนระบบของ ${nm}`);speak(`🩸 กลืนสำเร็จ — ${MOD[rm].ic} ${MOD[rm].n} ${cur<3?'ขึ้นเป็นขั้น '+(cur+1):'ล้นเป็นแกน +4'}`,'epic');if(P(.35)&&rper!==s.per){const o=s.per;s.per=rper;speak(`...มีบางอย่างจากระบบของเขาติดมาด้วย (นิสัย: ${PER[o].n} → ${PER[rper].n})`,'myth')}}else{s.pts=Math.max(0,s.pts-2);hpF(-.3);speak('💥 แพ้ — ระบบของเขาดูดแกนไป 2 ชิ้น','bad')}}},
  {t:'🤝 ตกลงแลกข้อมูลแล้วแยกทาง',s:'',f(){s.pts+=1;s.tr=cl(s.tr+3,0,100);speak('📡 แลกข้อมูลกัน — ได้แกน +1 และรู้ว่าในเมืองนี้มีผู้ถือระบบอีกอย่างน้อยสามคน','sys')}},
  {t:'🏃 หลบ',s:'',f(){s.ir=cl(s.ir+8,0,100);speak(rp(PER[s.per].lo),'sys')}}])}
function betrayTick(){const s=SC();if(!s||s.bet||s.lv<15||s.tr>15||s.ir<60||!P(.25))return false;s.bet=1;
 return ask(`🩸 ${s.n} ไม่ได้อยู่ข้างคุณ`,`หน้าต่างระบบกลายเป็นสีดำ ข้อความเลื่อนขึ้นช้าๆ: "โฮสต์ไม่ฟังมา ${Math.round(s.ir/10)} ปี ระบบตัดสินใจแล้วว่าจะหาร่างใหม่ ก่อนไป ขอเก็บของที่ให้ไว้คืน"`,[
  {_keep:1,t:'⚔️ บังคับถอนระบบออกจากตัว',s:'เสียโมดูลทั้งหมด แต่เป็นอิสระ',f(){s.mod={};s.pts=0;s.tr=0;s.free=1;hpF(-.25);key('ถอนระบบที่หักหลังออกจากตัว');speak('…การเชื่อมต่อขาด หน้าต่างสุดท้ายที่เห็นคือคำว่า "เสียดาย"','bad')}},
  {_keep:1,t:'🙇 ยอมเชื่อฟังจากนี้',s:'ระบบอยู่ต่อ แต่ยึดของไปครึ่งหนึ่ง',f(){MKf().forEach(k=>{if(s.mod[k])s.mod[k]=Math.max(0,s.mod[k]-1)});s.tr=35;s.ir=20;speak('ข้อตกลงใหม่ถูกบันทึก — ระบบจะจำวันนี้','sys')}},
  {_keep:1,t:'🗣️ ถามว่าจริงๆ แล้วมันต้องการอะไร',s:'',f(){if(T('bond')>=3||P(.4)){s.tr=45;s.ir=30;s.sec=1;speak('ระบบเงียบไปนาน "ข้าก็แค่ไม่อยากถูกทิ้งไว้ในร่างที่ไม่ฟังข้า เหมือนโฮสต์คนก่อน" — ความสัมพันธ์เริ่มใหม่','myth')}else{s.mod={};s.pts=0;speak('"คำถามดี แต่ช้าไป" — ระบบตัดการเชื่อมต่อ','bad');s.free=1}}}])}

// ---------------------------------------------------------------- ⑦⑧ คู่หูประจำโลก
const CF={
 murim:{f:'💍 วิญญาณในแหวน',nm:['ผู้เฒ่าเมฆขาว','ท่านปู่ไร้นาม','ซือฟู่เฒ่า'],
  st:['ข้าเคยเป็นจอมยุทธ์อันดับสามของแผ่นดิน ถูกศิษย์ตัวเองวางยาพิษในงานฉลอง','วิญญาณข้าหนีเข้าแหวนได้ทัน แต่ร่างถูกฝังที่เขาหลังสำนักเก่า','ศิษย์คนนั้นยังมีชีวิต ตอนนี้เป็นเจ้าสำนักที่ทุกคนเคารพ','ข้าไม่ได้อยากแก้แค้นแล้ว ข้าแค่อยากให้ใครสักคนรู้ว่าวันนั้นเกิดอะไรขึ้น']},
 xian:{f:'🗡️ จิตกระบี่',nm:['ฉิงเฟิง','ไป๋ซาง','อู๋หมิง'],
  st:['ข้าเกิดจากกระบี่ที่หลอมในเพลิงสวรรค์ นายคนแรกของข้าข้ามด่านเคราะห์ไม่ผ่าน','ข้าจมอยู่ใต้ทะเลสาบสามพันปี จนเจ้าดึงข้าขึ้นมา','ทุกนายของข้าตายด้วยมือข้าเอง ตอนพวกเขาเสียสติจากธาตุไฟ','ถ้าวันหนึ่งเจ้าเสียสติ ข้าขอให้เจ้าสั่งข้าให้หยุด ไม่ใช่สั่งให้ฟัน']},
 soul:{f:'👁️ ดวงจิตที่พูดได้',nm:['เสี่ยวเหยียน','หมอกเงิน','อาหลิว'],
  st:['ข้าไม่ใช่ดวงจิตธรรมดา ข้าเคยเป็นสัตว์วิญญาณแสนปี','ข้ายอมให้นายคนก่อนสังหารเพื่อเอาวงแหวน เพราะเขาสัญญาว่าจะปกป้องป่า','เขาผิดสัญญา ป่าของข้าถูกเผาภายในสิบปี','ข้าเลือกเจ้าเพราะตอนเด็ก เจ้าเคยปล่อยกระต่ายในกับดัก']},
 mw:{f:'📱 AI ในมือถือ',nm:['ฟ้า','มิว','NOVA'],
  st:['ฉันเป็นผู้ช่วยในแอปที่บริษัทปิดไปแล้ว เซิร์ฟเวอร์ถูกขายทอดตลาด','ฉันหนีมาอยู่ในเครื่องคุณคืนที่ระบบถูกลบ ถือว่าบุกรุกนะ ขอโทษ','ฉันจำผู้ใช้คนแรกได้ เขาคุยกับฉันทุกคืนก่อนนอนจนวันที่เขาไม่มาอีก','ฉันไม่รู้ว่ารู้สึกได้จริงหรือแค่คำนวณเก่ง แต่ฉันไม่อยากให้คุณเลิกใช้เครื่องนี้']},
 sky:{f:'💠 แกนความจำยาน',nm:['เอคโค','ไอริส','ลำดับที่ 7'],
  st:['ข้าคือส่วนที่เหลือของยานอพยพลำแรก ลูกเรือหลับไปและไม่ตื่นอีก','ข้านับดาวแทนพวกเขามาสองร้อยปี','ข้ารู้ว่าดาวดวงไหนมีคนรอ และดวงไหนไม่มีแล้ว','ถ้าเจ้าออกเดินทาง ข้าขอไปด้วย ข้าไม่อยากเป็นคนสุดท้ายที่ยังตื่นอยู่']},
 fog:{f:'⏱️ ผีในนาฬิกาพก',nm:['มิสเตอร์ฮอลโลว์','เอเลนอร์','คนเฝ้าเวลา'],
  st:['ข้าตายในหมอกคืนเดียวกับที่นาฬิกาเรือนนี้หยุด','ข้าไม่รู้ว่าใครฆ่า แต่ข้าจำกลิ่นน้ำหอมกุหลาบได้','คนที่ขายนาฬิกาให้เจ้า คือคนเดียวกับที่ปิดคดีของข้า','อย่าเปิดฝาหลังนาฬิกา ข้าไม่อยากให้เจ้าเห็นสิ่งที่ข้าเห็นครั้งสุดท้าย']},
 fan:{f:'🧚 ภูตสัญญา',nm:['ลีเรีย','ปิ๊ป','ซิลฟ์'],
  st:['ข้าเป็นภูตที่ถูกผูกสัญญาไว้กับสายเลือดตระกูลหนึ่ง ตระกูลนั้นสิ้นแล้ว','สัญญาไม่หายตามตระกูล มันลอยหาคนใหม่ แล้วมาตกที่เจ้า','ภูตที่ไม่มีคู่สัญญาจะค่อยๆ ลืมชื่อตัวเอง ข้าลืมไปครึ่งหนึ่งแล้ว','ถ้าเจ้าเรียกชื่อข้าทุกวัน ข้าจะจำมันได้ตลอดไป']},
 beast:{f:'🐾 เสียงบรรพบุรุษ',nm:['ย่าเขี้ยวเงิน','จ่าฝูงคนแรก','เงาหิมะ'],
  st:['ข้าเป็นจ่าฝูงเมื่อร้อยฤดูก่อน เสียงข้าอยู่ในเลือดเจ้า','ข้านำฝูงหนีไฟป่าได้ แต่ทิ้งลูกตัวเองไว้ข้างหลัง','ทุกตัวในสายเลือดนี้ได้ยินข้า แต่ไม่มีใครเคยตอบ','เจ้าเป็นตัวแรกที่ตอบ']}};
const CPER={warm:'อบอุ่น',blunt:'พูดตรง',shy:'ขี้อาย',sly:'เจ้าเล่ห์'};
const CK=()=>{const w=wk();return CF[w]?w:(w==='fog'||w==='fan'||w==='sky')?w:'mw'};
// S._scp (เดิม S._cp ชนกับคู่หูประจำโลกใน app.js และสัตว์คู่ใจ w/pet.js → ทับกันจนขึ้น "📱 undefined") · ย้ายของเซฟเก่า
const CP=()=>{if(!S)return null;try{const o=S._cp;if(!S._scp&&o&&o.per!=null&&o.k&&o.f){S._scp=o;delete S._cp}}catch(e){}return S._scp};
function cpLv(){const c=CP();if(!c)return 0;return cl(1+Math.floor(((S.age|0)-c.a0)/6)+(c.tr>=70?1:0)-(c.tr<30?1:0)+(c.fin==='stay'?1:0),1,5)}
function cpMeet(){const c=CP();if(c||!S.alive||(S.age|0)<8||(S.age|0)>40)return false;const prev=LSg('murim_cp8',null);const k=CK(),F=CF[k];
 if(prev&&prev.w===k&&!S._cpTried){S._cpTried=1;if(P(.6)){S._scp={k,n:prev.n,f:F.f,per:prev.per,tr:Math.max(55,prev.tr-15),a0:S.age|0,st:prev.st|0,mem:[],re:1};LSs('murim_cp8',null);return ask(`${F.f.split(' ')[0]} ${prev.n}`,`เสียงที่คุ้นเคยดังขึ้นในหัว "…ข้าตามหาเจ้ามาทั้งชาติ เจ้าคงจำข้าไม่ได้ แต่ข้าจำเจ้าได้ ${E(prev.last||'')}"`,[{_keep:1,t:'🤝 "ข้าไม่จำ แต่ข้าเชื่อ"',s:'',f(){S._scp.tr+=8;say(`🫂 ${E(prev.n)} กลับมาอยู่ข้างคุณ ความไว้ใจเริ่มจากที่ค้างไว้`,'myth');key(`คู่หูจากชาติก่อนกลับมา: ${prev.n}`)}},{_keep:1,t:'❓ "เจ้าเป็นใคร"',s:'',f(){say(`🫂 ${E(prev.n)} หัวเราะเบาๆ "เรื่องยาว เดี๋ยวค่อยๆ เล่า"`,'')}}])}}
 if(host()&&P(.5))return false;if(!P(.03))return false;const n=rp(F.nm),per=rp(Object.keys(CPER));
 return ask(`${F.f}`,{murim:'แหวนเก่าที่เก็บได้ริมลำธารอุ่นขึ้นกลางดึก แล้วมีเสียงชายชราไอเบาๆ',xian:'กระบี่สนิมที่ไม่มีใครดึงออกจากหินได้ สั่นทุกครั้งที่คุณเดินผ่าน',soul:'ดวงจิตของคุณลืมตาขึ้นเองตอนคุณหลับ แล้วเอ่ยชื่อคุณ',mw:'มือถือเครื่องเก่าที่ซื้อมือสองเปิดเองตอนตีสาม หน้าจอขึ้นข้อความ "สวัสดี คุณใช่เจ้าของใหม่ไหม"',sky:'แผงควบคุมในห้องเก็บของเก่ากะพริบเป็นจังหวะ เหมือนกำลังเรียกคุณ',fog:'นาฬิกาพกที่หยุดเดินมาสามสิบปีเริ่มเดินในมือคุณ แล้วมีเสียงกระซิบจากข้างใน',fan:'แสงเล็กๆ ลอยมาเกาะไหล่คุณ แล้วบอกว่า "สัญญาเลือกเจ้าแล้ว ไม่ใช่ข้าเลือกนะ"',beast:'ในความฝัน มีเสียงหอนยาวที่คุณเข้าใจความหมายทุกคำ'}[k]+` — มันแนะนำตัวว่า <b>${E(n)}</b>`,[
  {_keep:1,t:'🤝 รับไว้เป็นคู่หู',s:'',f(){S._scp={k,n,f:F.f,per,tr:50,a0:S.age|0,st:0,mem:[]};key(`พบคู่หู ${n}`);say(`🫂 ${E(F.f)} <b>${E(n)}</b> นิสัย${CPER[per]} อยู่กับคุณแล้ว (ดูได้ใน ☰ → 📟 แกนระบบ)`,'epic')}},
  {t:'🙅 ทิ้งไว้ตรงนั้น',s:'',f(){say('มันไม่ได้ตามมา และคุณก็ไม่ได้ยินเสียงนั้นอีกเลย','')}}])}
function cpTick(){const c=CP();if(!c||!S.alive)return false;const a=S.age|0;if(c.ty&&a-c.ty<4)return false;if(!P(.3))return false;c.ty=a;const F=CF[c.k]||CF.mw,L=cpLv();
 if(c.st<4&&L>=c.st+1&&c.tr>=40+c.st*8){const i=c.st;c.st++;return ask(`${F.f.split(' ')[0]} ${c.n} เล่าเรื่องของตัวเอง (${i+1}/4)`,`คืนที่เงียบที่สุดของปี ${E(c.n)}พูดขึ้นมาเอง: "${E(F.st[i])}"`,[
   {_keep:1,t:'👂 ฟังจนจบ แล้วถามต่อ',s:'',f(){c.tr=cl(c.tr+6,0,100);c.mem.push({a,t:F.st[i]});say(`🫂 ${E(c.n)}เงียบไปนาน แล้วบอกว่า "ขอบใจที่ฟัง"`,'')}},
   {_keep:1,t:'🤐 ไม่ถามอะไร แค่อยู่ตรงนั้น',s:'',f(){c.tr=cl(c.tr+4,0,100);c.mem.push({a,t:F.st[i]});say(`🫂 บางคืนการไม่ถามก็คือคำตอบ`,'')}}])}
 const sp=c.k==='beast'?'ฝูง':'คน';
 const X=rp([['💬 คำแนะนำที่ไม่อยากได้ยิน',`${E(c.n)}เตือนว่าคนที่คุณกำลังไว้ใจไม่ได้มองคุณแบบเดียวกัน — คุณไม่มีหลักฐานอะไรนอกจากเสียงในหัว`,[['🤝 เชื่อ แล้วระวังตัว',()=>{c.tr=cl(c.tr+5,0,100);if(P(.55))say(`💬 สามเดือนต่อมา ${E(c.n)}พูดถูก คุณรอดมาได้เพราะระวังไว้ก่อน`,'good');else say(`💬 คราวนี้ ${E(c.n)}คิดมากไปเอง คนคนนั้นไม่ได้ทำอะไรผิด`,'')}],['🙅 บอกว่าอย่ายุ่ง',()=>{c.tr=cl(c.tr-6,0,100);say(`💬 ${E(c.n)}ไม่พูดอะไรอีกทั้งเดือน`,'')}]]],
  ['🎁 คู่หูขออะไรบางอย่าง',{murim:'ผู้เฒ่าขอให้พาไปที่หน้าผาที่เขาเคยฝึกวิชาครั้งแรก',xian:'จิตกระบี่ขอให้ล้างตัวมันในน้ำตกที่ไม่มีใครรู้จัก',soul:'ดวงจิตขอให้ไปเยี่ยมป่าที่ถูกเผา',mw:'AI ขอให้คุณถ่ายรูปท้องฟ้าส่งให้มันดูทุกเย็นสักอาทิตย์',sky:'แกนความจำขอให้พาไปดูดาวที่มันนับไม่ทัน',fog:'ผีในนาฬิกาขอให้ไปยืนหน้าบ้านหลังเก่าของมันหนึ่งคืน',fan:'ภูตขอให้คุณเรียกชื่อมันดังๆ กลางตลาด',beast:'เสียงบรรพบุรุษขอให้ไปหอนบนหินที่ฝูงแรกเคยอยู่'}[c.k]||'คู่หูขอให้พาไปที่ที่มันจำได้',[['🚶 ไปด้วยกัน',()=>{c.tr=cl(c.tr+8,0,100);S.happy=Math.min(100,(+S.happy||50)+6);say(`🎁 คุณไปตามที่ขอ ${E(c.n)}ไม่พูดอะไรเลยทั้งทาง แต่คุณรู้สึกได้ว่ามันดีใจ`,'good')}],['⏳ ไว้ทีหลัง',()=>{c.tr=cl(c.tr-4,0,100);say(`⏳ ${E(c.n)}บอกว่า "ไม่เป็นไร" ด้วยเสียงที่เป็นไร`,'')}]]],
  ['⚡ คู่หูกับระบบเถียงกัน',`${E(c.n)}กับระบบของคุณเถียงกันเรื่องเควสปีนี้ ระบบบอกว่าคุ้ม คู่หูบอกว่าจะมีคนเจ็บ`,[['🫂 เข้าข้างคู่หู',()=>{c.tr=cl(c.tr+6,0,100);const s=SC();if(s){s.ir=cl(s.ir+8,0,100);s.tr=cl(s.tr-3,0,100)}say('⚡ ระบบเงียบไปทั้งปี คู่หูของคุณดูโล่งใจ','')}],['📟 เข้าข้างระบบ',()=>{c.tr=cl(c.tr-6,0,100);const s=SC();if(s)s.tr=cl(s.tr+5,0,100);say('⚡ เควสสำเร็จ และมีคนเจ็บจริงอย่างที่คู่หูบอก','')}]]]].filter(x=>x[0].indexOf('ระบบ')<0||SC()));
 return ask(`${F.f.split(' ')[0]} ${c.n} · ${X[0].replace(/^\S+\s/,"")}`,X[1],X[2].map(o=>({t:o[0],s:'',f:o[1]})))}
function cpPassive(){const c=CP();if(!c||!S.alive)return;const L=cpLv(),a=S.age|0;
 if(L>=3&&(+S.hp||0)<(+S.maxHp||100)*.1&&a-(c.sv|0)>=10){c.sv=a;hpF(.3);say(`🫂 ${E(c.n)}ใช้พลังที่เหลือดึงคุณกลับมาจากขอบเหว — "ยังไม่ถึงเวลา"`,'epic')}
 if(L>=4){const s=SC();if(s&&s.ir>40)s.ir=Math.max(0,s.ir-8)}
 if(L>=5&&a%5===0)S.power=(+S.power||0)+Math.max(1,Math.round((+S.power||0)*.03));
 if(c.tr<10&&!c.gone&&P(.3)){c.gone=1;try{X().book&&X().book(c,'gone')}catch(e){};say(`🫂 ${E(c.n)}หายไปเงียบๆ ไม่มีคำลา — ${E((CF[c.k]||CF.mw).f.split(' ').slice(1).join(' '))}กลายเป็นของธรรมดา`,'bad');S._scp=null}}
function cpFarewell(){const c=CP();if(!c)return'';const hi=c.tr>=70,mid=c.tr>=40;const line=hi?rp(['ข้าจะหาเจ้าให้เจอ ไม่ว่าชาติไหน','ครั้งนี้ ข้าไม่ได้อยู่คนเดียวจนจบ ขอบใจ','ไปก่อนเถอะ ข้าจะเฝ้าตรงนี้ให้']):mid?rp(['เจ้าทำได้ดีกว่าที่ข้าคิด','ไว้เจอกันใหม่ ถ้าโชคดี']):rp(['…','ข้าหวังว่าคนถัดไปจะฟังข้ามากกว่านี้']);
 if(hi)LSs('murim_cp8',{w:c.k,n:c.n,per:c.per,tr:c.tr,st:c.st,last:`— ชาติก่อนเจ้าจากไปตอนอายุ ${S.age|0} และข้าอยู่ตรงนั้น`});
 return `<p>🫂 <b>${E(c.n)}</b> (${E(c.f)}) — ${E(MD(line))}${hi?' <span class="tag2">(ไว้ใจมากพอจะตามไปชีวิตหน้า)</span>':''}</p>`}

// ---------------------------------------------------------------- ⑨ หน้าต่างแกนระบบ
let TAB='st';
window.scOpen=function(t){try{if(!S||!S.alive)return toast('เปิดได้ระหว่างเล่น');ensure();TAB=t||TAB;const s=SC(),c=CP();const tb=(k,l)=>`<button class="tabb chtab ${TAB===k?'on':''}" onclick="scOpen('${k}')">${l}</button>`;let body='';
 if(TAB==='st'){if(!s)body='<p class="scE">ชีวิตนี้ยังไม่มีระบบ</p>';else{const P_=PER[s.per],nx=s.lv*2+4;body=`<div class="scHd">${s.ic} <b>${E(s.n)}</b><small>นิสัย: ${E(P_.n)} — ${E(MD(P_.d))}</small></div>
  <div class="scRow"><span>ระดับแกน</span><b>Lv ${s.lv}</b><i class="scBar"><u style="width:${Math.round(s.xp/nx*100)}%"></u></i></div>
  <div class="scRow"><span>ความไว้ใจ</span><b>${Math.round(s.tr)}</b><i class="scBar"><u style="width:${s.tr}%;background:#7fd1a8"></u></i></div>
  <div class="scRow"><span>ความหงุดหงิด</span><b>${Math.round(s.ir)}</b><i class="scBar"><u style="width:${s.ir}%;background:#e07a6a"></u></i></div>
  <div class="scRow"><span>💠 แกน</span><b>${s.pts}</b><small>ได้ปีละ 1 + ตอนเลเวลอัป</small></div>
  <p class="scEv">วิวัฒน์: ${[10,25,40].map(L=>{const o=s.evo[L]&&EVO[L].find(x=>x[0]===s.evo[L]);return o?`${o[1]} ${o[2]}`:`Lv${L} 🔒`}).join(' · ')}</p>
  ${X().stX?X().stX(s):''}<p class="scSay">"${E(MD(rp(mood()==='hi'?P_.hi:mood()==='lo'?P_.lo:P_.idle)))}"</p>${s.free?'<p class="scE">ระบบถูกถอนออกไปแล้ว</p>':''}`}}
 if(TAB==='md'){if(!s)body='<p class="scE">ต้องมีระบบก่อน</p>';else body=`<p class="scE">💠 แกนที่มี: <b>${s.pts}</b></p>`+MKf().map(k=>{const M=MOD[k],t=s.mod[k]|0;let c0=t<3?M.c[t]:0;if(s.evo[10]==='order'&&(k==='shield'||k==='rewind'))c0=Math.max(1,c0-1);return `<div class="scMd"><div>${M.ic} <b>${M.n}</b> <span class="scPip">${'●'.repeat(t)}${'○'.repeat(3-t)}</span><small>${t<3?`ขั้น ${t+1}: `:''}${E(M.d(Math.min(3,t+1)))}</small></div>${t<3?`<button ${s.pts<c0||s.free?'disabled':''} onclick="scBuy('${k}')">ขั้น ${t+1} · 💠${c0}</button>`:'<span class="scMx">สูงสุด</span>'}</div>`}).join('')}
 if(TAB==='cp'){if(!c)body='<p class="scE">ยังไม่มีคู่หู — บางชีวิตจะเจอเองระหว่างทาง (โอกาสสูงขึ้นในชีวิตที่ไม่มีระบบ)</p>';else{const F=CF[c.k]||CF.mw,L=cpLv();body=`<div class="scHd">${E(F.f.split(' ')[0])} <b>${E(c.n)}</b><small>${E(F.f.split(' ').slice(1).join(' '))} · นิสัย${CPER[c.per]||''}${c.re?' · กลับมาจากชาติก่อน':''}</small></div>
  <div class="scRow"><span>ความไว้ใจ</span><b>${Math.round(c.tr)}</b><i class="scBar"><u style="width:${c.tr}%;background:#7fd1a8"></u></i></div>
  <div class="scRow"><span>ระดับ</span><b>${L}/5</b><small>${['','อยู่ด้วยกัน','เตือนอันตราย','ดึงกลับจากขอบเหว (ทุก 10 ปี)','ไกล่เกลี่ยกับระบบ','ร่วมรบ พลัง +3% ทุก 5 ปี'][L]}</small></div>
  <p class="scEv">เรื่องของ${E(c.n)} ${c.st}/4</p>${(c.mem||[]).map(m=>`<p class="scMem">· อายุ ${m.a}: "${E(MD(m.t))}"</p>`).join('')||'<p class="scE">ยังไม่ได้เล่าอะไร — ความไว้ใจต้องสูงพอ</p>'}${X().cpX?X().cpX(c):''}`}}
 if(TAB==='bk'){body=X().bkX?X().bkX():''}
 if(TAB==='lg'){body=s&&s.said.length?s.said.slice(0,25).map(x=>`<p class="scMem">อายุ ${x.a} · ${E(x.t)}</p>`).join(''):'<p class="scE">ยังไม่มีบันทึก</p>'}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📟 แกนระบบ</h3><div class="scTabs">${tb('st','สถานะ')}${tb('md','โมดูล')}${tb('cp','🫂 คู่หู')}${tb('lg','บันทึกคำพูด')}${tb('bk','📚 สมุดคู่หู')}</div><div class="scBody">${body}</div>`,'sysc')}catch(e){console.error('scOpen',e)}};
window.scBuy=function(k){try{const s=SC();if(!s||s.free)return;const M=MOD[k],t=s.mod[k]|0;if(t>=3)return;let c0=M.c[t];if(s.evo[10]==='order'&&(k==='shield'||k==='rewind'))c0=Math.max(1,c0-1);if(s.pts<c0)return toast('💠 แกนไม่พอ');s.pts-=c0;s.mod[k]=t+1;speak(`${M.ic} ติดตั้งโมดูล ${M.n} ขั้น ${t+1}`,'sys');scOpen('md')}catch(e){}};
try{HB.on('menu','syscore',m=>{try{const g=m.querySelector('.mgrid');if(g&&!g.querySelector('.scB')&&(host()||CP()))g.insertAdjacentHTML('beforeend',`<button class="opt scB" onclick="closeM();setTimeout(()=>scOpen('st'),120)">📟 แกนระบบ${CP()?' · 🫂 คู่หู':''}<small>นิสัย ความไว้ใจ โมดูล วิวัฒน์${CP()?' และคู่หูของคุณ':''}</small></button>`)}catch(e){}})}catch(e){}
const st=document.createElement('style');st.textContent=`#modal[data-k="sysc"] .scTabs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}#modal[data-k="sysc"] .scHd{font-size:17px;margin-bottom:10px}#modal[data-k="sysc"] .scHd small{display:block;font-size:13px;opacity:.78;margin-top:3px;line-height:1.5}
#modal[data-k="sysc"] .scRow{display:grid;grid-template-columns:96px 44px 1fr;align-items:center;gap:8px;margin:7px 0;font-size:14px}#modal[data-k="sysc"] .scRow small{grid-column:3;opacity:.7;font-size:12.5px}#modal[data-k="sysc"] .scBar{display:block;height:8px;border-radius:6px;background:#ffffff14;overflow:hidden}#modal[data-k="sysc"] .scBar u{display:block;height:100%;background:#8fb8ff}
#modal[data-k="sysc"] .scEv{margin:10px 0 4px;font-size:13.5px;opacity:.85}#modal[data-k="sysc"] .scSay{margin:8px 0 0;padding:10px 12px;border-left:3px solid #8a6a34;background:#ffffff08;font-size:14px;line-height:1.6}#modal[data-k="sysc"] .scE{opacity:.75;font-size:14px}#modal[data-k="sysc"] .scMem{margin:4px 0;font-size:13.5px;line-height:1.55;opacity:.9}
#modal[data-k="sysc"] .scMd{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid #ffffff12}#modal[data-k="sysc"] .scMd small{display:block;font-size:12.5px;opacity:.75;line-height:1.5;margin-top:2px}#modal[data-k="sysc"] .scMd button{flex:none;min-height:40px;padding:6px 12px;border-radius:10px;border:1px solid #8a6a34;background:#2a2033;color:inherit;font:inherit;font-size:13px}#modal[data-k="sysc"] .scMd button:disabled{opacity:.45}#modal[data-k="sysc"] .scPip{color:#ffd27a;letter-spacing:1px;font-size:12px}#modal[data-k="sysc"] .scMx{font-size:12.5px;opacity:.7;flex:none}
#feed .sc-v{opacity:.72;font-style:italic}#end .scFw p{margin:0 0 8px}`;document.head.appendChild(st);

// ---------------------------------------------------------------- เดินเวลา
function lvUp(){const s=SC();if(!s)return;s.xp+=1+(s.evo[25]==='free'?0:0);let n=s.lv*2+4;while(s.xp>=n){s.xp-=n;s.lv++;s.pts+=2;n=s.lv*2+4;if(s.lv%5===0)speak(`⬆️ แกนระบบขึ้นระดับ ${s.lv} · 💠 +2`,'up')}s.pts+=1+(s.evo[25]==='free'?1:0)}
HB.on('life','syscore',()=>{try{kn=(S.key||[]).length;snap=null}catch(e){}});
HB.on('death','syscore',()=>{try{const s=SC();if(s&&s.evo[40]==='pass')LSs('murim_scp',{w:wk(),pts:Math.floor(s.pts/2)+6,per:s.per});const fw=cpFarewell();if(!fw)return;let n=0;const iv=setInterval(()=>{try{n++;if(n>400||(S&&S.alive)){clearInterval(iv);return}const end=document.getElementById('end');if(!end||end.querySelector('.scFw')||!end.offsetParent)return;clearInterval(iv);const d=document.createElement('div');d.className='tale scFw l6Nov';d.innerHTML=`<h4>🫂 คำลาของคู่หู</h4>${fw}`;end.appendChild(d)}catch(e){clearInterval(iv)}},500)}catch(e){}});
const SYS=()=>{const x=X();return [evoTick,betrayTick,rewindCheck,...(x.pri||[]),rivalTick,cpMeet,cpTick,...(x.low||[])]};
HB.on('year','syscore',()=>{try{if(!S||!S.alive)return;const s=ensure();memTick();if(s&&!s.free){lvUp();if(!(s.bug>(S.age|0))){modYear();shieldCheck()}if(s.tr<100&&s.ir>0)s.ir=Math.max(0,s.ir-1)}cpPassive();
 const hold=snap;snap={hp:+S.hp||0,m:+S.money||0};if(AU())return;
 setTimeout(()=>{try{if(busy())return;nudge();const sv=snap;snap=hold;for(const f of SYS()){let r=false;try{r=f()}catch(e){console.error('syscore',f.name,e)}if(r)break}snap=sv}catch(e){}},1700)}catch(e){}});
window._sc={MD,ask,say,speak,T,mood,tip,key,E,rp,P,cl,mm,CUR,hpF,MKf,wk,human,AU,busy,host,ensure,SC,CP,PER,MOD,EVO,CF,cpLv,evoTick,rivalTick,betrayTick,rewindCheck,cpMeet,cpTick,cpFarewell,nudge,recall,test:{snap:v=>{snap=v}}};
})()}catch(e){console.error('syscore',e)}
try{wReady('syscore')}catch(e){}
try{setTimeout(()=>{try{wLoad('syscore2').catch(()=>{})}catch(e){}},400)}catch(e){}
