// ============================================================
// /w/life7.js 🕯️ ชีวิตที่ย้อนกลับมาหา (BLOCK 386) — ส่วนเสริมทุกโลก · จุดเกาะ H ล้วน · สถานะ S._l7 · ปิดได้ LS murim_l7=0
//  ① ข่าวลือเพี้ยน: เรื่องที่เราทำ (S.key) ถูกเล่าต่อจนเพี้ยน 6-15 ปีต่อมาคนแปลกหน้าเล่าให้เราฟังเอง → แก้ข่าว / ปล่อยเป็นตำนาน / เติมเอง (โกหกแล้วโดนจับได้ทีหลัง)
//  ② คนปลอมใช้ชื่อเรา: ดังพอ → มีคนแอบอ้าง 3 ขั้น (ข่าวเสีย → สืบ → เผชิญหน้า ตัวจริงเป็นใครมีเหตุผล)
//  ③ บัญชีบุญคุณ: จับจากตัวเลือกที่ "ช่วย" และบันทึกที่ "มีคนช่วยเรา" → คนที่ติดหนี้เรามาช่วยตอนลำบาก · คนที่เราติดหนี้มาทวงตอนเรามีอะไรจะเสีย
//  ④ ลูกโตตามที่เห็น: สิ่งที่ลูกแต่ละคนเห็นตอนอายุ 5-15 (เราฆ่าคน ช่วยคน โกง ทำงานไม่กลับบ้าน) → นิสัยตอน 16 → เรื่องของลูก → ตอนเราแก่ลูกดูแลหรือทิ้ง · ทายาทที่เป็นลูกคนนั้นได้นิสัยติดมา
//  ⑤ คนรู้จักในชาติก่อน (LS murim_pl7: ชีวิตก่อนในโลกเดียวกัน) → คนแก่จำแววตาได้ เล่าเรื่องที่เราไม่รู้ · ของที่ชาติก่อนฝังไว้
//  ⑥ ช่วงสุดท้าย: ใกล้ตายจริง (ชีวิตเหลือน้อย) → คนมาเยี่ยมตามความสัมพันธ์จริง ทีละคน พูดคำสุดท้าย · รอดมาได้ก็มีเรื่องต่อ
//  ⑦ งานศพ: หน้าจบ (#end .tale.l7Fun) ภาพพิกเซลคนที่มาจริง + ใครพูดอะไร + ใครไม่มา
//  ⑧ ถ้าย้อนได้หนึ่งเรื่อง: อายุ 40 / 60 ทบทวนเรื่องพลาดจริงในชีวิตนี้ → ไปขอโทษ / ชดใช้ / อยู่กับมัน
//  ⑨ ร่างกายพิกเซลตามจริง: แผลเป็นบนหน้า (บาดเจ็บ/ฆ่าคน) · ไม้เท้า (เข่า/ข้อเท้าเจ็บ หรือแก่มาก) · เสื้อปะ (จน) → ทุกฉากที่วาดตัวเรา
//  ⑩ อากาศประจำปี: หิมะหนัก น้ำท่วม แล้ง พายุ หมอกพิษ คลื่นความร้อน ตามโลก → ฉาก (S.pxeWx) + ฉากมินิเกม + ผลจริงกับเงิน/สุขภาพ/คนในบ้าน + ทางเลือก
// ============================================================
try{(()=>{
if(window._l7)return;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
if(String(LSg('murim_l7',1))==='0'){try{wReady('life7')}catch(e){}return}
const HB=window.H;if(!HB)return;
const rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p,rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[<>&"]/g,'')}};
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const clean=t=>strip(t).replace(/\p{Extended_Pictographic}|️/gu,'').replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim();
const wk=()=>{try{return window._hrt&&window._hrt.wk?window._hrt.wk():(S.mw?'mw':S.xian?'xian':'murim')}catch(e){return'murim'}};
const sub=()=>{try{return window._wg&&window._wg.sub?window._wg.sub():''}catch(e){return''}};
const human=()=>{try{return !(S.beastMode&&!S.beastMode.human)}catch(e){return true}};
const ANC=()=>/^(murim|xian|soul|fan)$/.test(wk());
const LAW=()=>({murim:'ทางการ',xian:'ผู้คุมกฎสำนัก',soul:'ทหารจักรวรรดิ',fan:'อัศวินรักษาเมือง',fog:'ผู้ตรวจการ',sky:'หน่วยรักษาความสงบ',mw:'ตำรวจ'})[wk()]||'ทางการ';
const say=(t,k)=>{try{log(t,k||'')}catch(e){}};const key=t=>{try{keyAdd(t)}catch(e){}};
const fm=f=>Math.round(Math.max(40,Math.abs(+S.fame||0)*.06)*f);
const mm=f=>Math.max(50,Math.round(Math.max(+S.money||0,2000)*f));
const fx=o=>{try{if(o.hp)S.hp=Math.min(+S.maxHp||100,Math.max(1,(+S.hp||1)+(Math.abs(o.hp)<1?Math.round((+S.maxHp||100)*o.hp):o.hp)));if(o.mon)S.money=Math.max(0,(+S.money||0)+o.mon);if(o.karma)S.karma=(+S.karma||0)+o.karma;if(o.fame)S.fame=(+S.fame||0)+o.fame;if(o.joy)S.happy=Math.max(0,Math.min(100,(+S.happy||50)+o.joy))}catch(e){}};
const NM=g=>{try{return anyName(g||rp(['ชาย','หญิง']))}catch(e){return rp(['หลินเฟิง','ซูเหยา','เฉินมู่','ไป่หลิง'])}};
const L=()=>{if(!S._l7)S._l7={cd:-9,dd:[],fav:[],debt:[],kw:{},kc:{},rg:[],vis:[],lw:[]};return S._l7};
const busy=()=>{try{return !S||!S.alive||!!choice._cur||!!modalOpen||!!document.getElementById('hrtOv')||!!document.getElementById('ghr')}catch(e){return true}};
const AU=()=>{try{return !!auto}catch(e){return false}};
const ask=(t,x,o)=>{try{choice(t,String(x).replace(/<\/?(b|small)>/g,''),o);return true}catch(e){return false}};
const kills=()=>{try{return(S._r20&&S._r20.kill)|0}catch(e){return 0}};
const spN=()=>{try{return S.spouse?(typeof S.spouse==='string'?S.spouse:S.spouse.n||''):''}catch(e){return''}};
const kidsAlive=()=>(S.children||[]).filter(c=>c&&c.n&&c.alive!==false);
const pw=()=>+S.power||1;

// ---------- ① ข่าวลือเพี้ยน ----------
const BADW=/ฆ่า|ปล้น|โกง|หักหลัง|ทรมาน|ขโมย|เผา|ข่มขู่|ทำร้าย/,GOODW=/ช่วย|ชนะ|รักษา|ปกป้อง|ล้ม|สร้าง|ได้รับ|ขึ้นเป็น|สำเร็จ/;
let kn=0;function ddTick(){try{const l=L(),K=S.key||[];if(K.length>kn){for(const x of K.slice(kn)){const m=String(x).match(/^(\d+) ปี — (.*)$/);const t=clean(m?m[2]:x).split(/ — | · /)[0];if(t.length>=8&&t.length<=80&&!/^ยุค|ชาติกำเนิด|ตอนจบ|ความลับ/.test(t))l.dd.push({a:m?+m[1]:S.age|0,t,u:0})}kn=K.length;if(l.dd.length>20)l.dd=l.dd.slice(-20)}}catch(e){}}
function rumorTick(){const l=L(),a=S.age|0;if(!human()||a<18||(l.rmA&&a-l.rmA<8)||!P(.1))return false;
 const c=l.dd.filter(d=>!d.u&&a-d.a>=6&&a-d.a<=20);if(!c.length)return false;const d=rp(c);d.u=1;l.rmA=a;const who=NM(),ago=a-d.a,bad=BADW.test(d.t)||(+S.karma||0)<-20;
 const ver=bad?rp([`เขาว่ามีคนเคย${d.t} แล้วฆ่าพยานทุกคนที่เห็น ไม่มีใครรู้หน้าตาจริงของคนคนนั้น`,`เขาเล่าว่า${d.t} — ในเรื่องของเขา คนทำมีเขาสองข้างกับตาสีแดง`]):
  rp([`เขาว่ามีคนเคย${d.t} คนเดียวเพียงลำพัง ทั้งที่อีกฝ่ายมีเป็นสิบ`,`เขาเล่าเรื่องที่มีคน${d.t} แต่ในเวอร์ชันของเขา คนทำชื่อ ${NM()} ไม่ใช่คุณ`,`เขาเล่าว่า${d.t} และคนทำไม่รับเงินตอบแทนสักแดง ทั้งที่จริงคุณจำได้ว่าเรื่องไม่ได้สวยขนาดนั้น`]);
 return ask('🗣️ เรื่องของคุณในปากคนอื่น',`${E(who)} ในร้านน้ำชาเล่าเรื่องที่เกิดเมื่อ ${ago} ปีก่อนให้วงฟัง ${E(ver)} — คุณคือคนในเรื่องนั้น และไม่มีใครในวงรู้`,[
  {t:'✋ บอกว่าเรื่องจริงไม่ใช่แบบนั้น',s:'',f(){if(P(.5)){fx({fame:fm(bad?-1:.5),karma:3});say(`✋ วงเงียบไป ${E(who)} มองคุณนาน แล้วถามว่ารู้ได้ยังไง คุณเล่าเรื่องจริง มันน่าเบื่อกว่าที่เขาเล่ามาก`,'');}else say(`✋ ไม่มีใครเชื่อคุณ "เจ้าจะไปรู้อะไร ตอนนั้นเจ้ายังไม่เกิดมั้ง" วงหัวเราะกันลั่น`,'')}},
  {t:'🍵 นั่งฟังเงียบๆ',s:'',f(){fx({joy:bad?-4:4});say(bad?'🍵 คุณฟังจนจบ เรื่องนั้นกลายเป็นนิทานขู่เด็กไปแล้ว':'🍵 คุณฟังจนจบ ตำนานนั้นใหญ่กว่าคนที่ทำมันเสียอีก','')}},
  {t:'🎭 เติมรายละเอียดให้เรื่องใหญ่ขึ้นอีก',s:'',f(){fx({fame:fm(1.2)});l.lieR={a:S.age|0,t:d.t};say(`🎭 วงฟังตาโต เรื่องนี้จะถูกเล่าต่อไปอีกหลายเมือง พร้อมรายละเอียดที่คุณแต่งขึ้น`,'')}}])}
function lieTick(){const l=L(),a=S.age|0,r=l.lieR;if(!r||r.done||a-r.a<5||!P(.15))return false;r.done=1;const w=NM();
 return ask('🎭 ตำนานที่แต่งเกิน',`${E(w)} ที่อยู่ในเหตุการณ์จริงเมื่อหลายปีก่อนได้ยินตำนานเรื่อง "${E(r.t)}" ฉบับที่คุณเติมเอง เขาเดินมาหาคุณกลางตลาด "ข้าอยู่ตรงนั้น เรื่องไม่ได้เป็นแบบนี้"`,[
  {t:'🙇 ยอมรับว่าแต่งเติม',s:'',f(){fx({fame:-fm(1),karma:4});say('🙇 คนในตลาดได้ยินกันหมด แต่คนที่เคยเคารพคุณบางคนกลับยิ้มให้หลังจากวันนั้น','')}},
  {t:'😤 ยืนยันว่าเขาจำผิด',s:'',f(){if(P(.5)){say(`😤 คนเชื่อคุณมากกว่า ${E(w)} เดินจากไปพร้อมสายตาที่คุณลืมไม่ลง`,'')}else{fx({fame:-fm(2)});say(`😤 เขามีพยานอีกสองคน เรื่องนี้กลายเป็นเรื่องตลกประจำเมือง`,'bad')}}}])}

// ---------- ② คนปลอมใช้ชื่อเรา ----------
function impTick(){const l=L(),a=S.age|0,f=+S.fame||0;if(!human()||a<22)return false;const im=l.imp;
 if(!im){if(f<1000||!P(.05))return false;const who=rp(['dis','poor','hire']);l.imp={st:1,who,a,n:NM()};
  fx({fame:-fm(1.2)});say(`🎭 ข่าวแปลกๆ เข้าหู: มีคนใช้ชื่อ <b>${E(S.name)}</b> ${rp(['ไปเก็บเงินค่าคุ้มครองจากร้านค้าเมืองข้าง','ไปกู้เงินแล้วหายตัว','ไปรับปากรักษาคนป่วยแล้วคนป่วยตาย','ไปท้าประลองแล้วทำร้ายเด็ก'])} คนที่ไม่รู้จักหน้าคุณเริ่มมองคุณแปลกไป`,'bad');return false}
 if(im.st===1&&a-im.a>=1&&P(.35)){im.st=2;return ask('🔍 ตามหาตัวปลอม',`ข่าวเรื่อง "${E(S.name)}" ตัวปลอมยังลามไม่หยุด ล่าสุดมีคนเห็นเขาที่เมืองถัดไป ${E(LAW())} เริ่มมาถามคุณแล้ว`,[
   {t:'🕵️ ตามไปเอง',s:'',f(){if(P(Math.min(.85,.45+pw()/4000))){im.found=1;say('🕵️ คุณตามรอยเขาจนเจอที่พัก เขายังไม่รู้ว่าคุณมา','')}else{fx({hp:-.12});say('🕵️ คุณตามไปผิดทาง แล้วโดนคนที่โกรธตัวปลอมรุมทำร้ายเพราะคิดว่าเป็นคุณ','bad')}}},
   {t:`📜 แจ้ง${LAW()}`,s:'',f(){if(P(.45)){im.found=1;say(`📜 ${E(LAW())} ไม่ค่อยเชื่อคุณ แต่ก็ส่งคนไปดูให้`,'')}else{fx({mon:-mm(.05)});say(`📜 ${E(LAW())} ขอ "ค่าดำเนินการ" ก่อน แล้วก็ไม่มีใครไปไหน`,'')}}},
   {t:'🤷 ปล่อยไป เดี๋ยวก็เงียบเอง',s:'',f(){fx({fame:-fm(1)});im.st=9;say('🤷 มันไม่เงียบ ชื่อของคุณในเมืองอื่นตอนนี้ไม่เหมือนชื่อของคุณที่นี่อีกแล้ว','')}}])}
 if(im.st===2&&im.found&&P(.4)){im.st=3;const T={dis:['ลูกศิษย์ที่เคยมาขอเรียนกับคุณแล้วถูกปฏิเสธ','"ท่านไม่รับข้า ข้าเลยเป็นท่านเสียเอง"'],poor:['ชายผอมโซที่มีลูกสามคนรออยู่ที่บ้าน','"ชื่อท่านทำให้คนยอมเปิดประตู ชื่อข้าไม่มีใครเปิด"'],hire:[`คนที่ศัตรูของคุณจ้างมาทำลายชื่อ`,'"ข้าทำตามที่ได้ค่าจ้าง ท่านจ่ายมากกว่าก็ได้"']}[im.who];
  return ask('🎭 ตัวจริงเจอตัวปลอม',`${E(im.n)} คือ${E(T[0])} เขาไม่หนี ${E(T[1])}`,[
   {t:'📢 ลากตัวไปประจานกลางเมือง',s:'',f(){fx({fame:fm(2),karma:im.who==='poor'?-6:2});key(`จับตัวปลอมที่ใช้ชื่อตัวเองได้`);say(`📢 ชื่อของคุณกลับคืนมา ${im.who==='poor'?'และคุณได้ยินว่าลูกสามคนของเขาย้ายไปอยู่วัดตั้งแต่วันนั้น':'คนที่เคยด่าคุณมาขอโทษสองสามคน'}`,'')}},
   {t:im.who==='hire'?'💰 จ่ายให้มากกว่า แล้วให้เขาบอกว่าใครจ้าง':'🤝 รับไว้ทำงานด้วย ให้ใช้ชื่อตัวเอง',s:'',f(){fx({mon:-mm(.1),karma:4});im.kept=1;say(im.who==='hire'?'💰 เขาบอกชื่อคนจ้าง ชื่อนั้นคุณรู้จักดี':'🤝 สิบปีต่อมาเขาเป็นคนที่ภักดีที่สุดในบ้านคุณ','good')}},
   {t:'🗡️ จัดการให้เงียบ',s:'',f(){fx({karma:-10});try{S._r20&&(S._r20.kill=(S._r20.kill|0)+1)}catch(e){}im.dead=1;say('🗡️ ข่าวเรื่องตัวปลอมหายไป พร้อมกับตัวเขา','bad')}}])}
 return false}

// ---------- ③ บัญชีบุญคุณ ----------
const HELP=/ช่วย|ให้ยืม|รักษา|ปกป้อง|พาไปส่ง|แบ่ง|ให้ที่พัก|ไถ่ตัว|ให้ข้าว|ให้เงิน|จ่ายแทน/,NOHELP=/ไม่ช่วย|ปฏิเสธ|ขอความช่วยเหลือจาก|ช่วยตัวเอง/;
try{HB.on('picked','l7-fav',({title,opt})=>{try{if(!S||!S._l7||!opt)return;const t=strip(opt.t||opt.label||'');if(!HELP.test(t)||NOHELP.test(t))return;const ti=clean(title||'').slice(0,40);if(!ti)return;const l=L();if(l.fav.some(x=>x.t===ti))return;l.fav.push({t:ti,a:S.age|0,n:NM(),u:0});if(l.fav.length>12)l.fav.shift()}catch(e){}})}catch(e){}
const GOTH=/ช่วยชีวิตคุณ|ช่วยคุณไว้|พาคุณหนี|ให้คุณยืม|อุ้มคุณ|ดึงคุณขึ้นมา|รับคุณไว้|ซ่อนคุณ|ไถ่ตัวคุณ|รักษาคุณ/;
try{HB.filter('feed','l7-debt',a=>{try{if(!a||!S||!S._l7||!S.alive)return a;const t=clean(a.html);if(GOTH.test(t)&&t.length<160){const l=L();if(!l.debt.some(x=>x.t===t)){l.debt.push({t:t.slice(0,70),a:S.age|0,n:NM(),u:0});if(l.debt.length>10)l.debt.shift()}}}catch(e){}return a})}catch(e){}
function favTick(){const l=L(),a=S.age|0,low=(+S.hp||0)<(+S.maxHp||100)*.45||(+S.money||0)<300;const c=l.fav.filter(x=>!x.u&&a-x.a>=5);if(!human()||!c.length||!low||!P(.3))return false;const x=rp(c);x.u=1;
 return ask('🫱 คนที่ไม่เคยลืม',`ช่วงที่คุณลำบากที่สุด ${E(x.n)} มาเคาะประตู เขาคือคนจากเรื่อง「${E(x.t)}」เมื่อ ${a-x.a} ปีก่อน คุณจำหน้าเขาไม่ได้ แต่เขาจำคุณได้ทุกอย่าง`,[
  {t:'🙏 รับน้ำใจ',s:'',f(){fx({hp:Math.round((+S.maxHp||100)*.25),mon:mm(.15),joy:10});key(`ได้รับการตอบแทนจาก ${x.n}`);say(`🙏 ${E(x.n)} ทิ้งเงินกับยาไว้ แล้วบอกว่า "ตอนนั้นท่านก็ไม่ได้ถามว่าข้าจะคืนเมื่อไหร่"`,'good')}},
  {t:'🙅 บอกว่าไม่ต้องตอบแทน',s:'',f(){fx({karma:5,joy:4});say(`🙅 เขาไม่ยอม คืนนั้นคุณเจอถุงเงินวางอยู่หน้าประตู`,'');fx({mon:mm(.08)})}}])}
function debtTick(){const l=L(),a=S.age|0;const c=l.debt.filter(x=>!x.u&&a-x.a>=4);if(!human()||!c.length||!P(.12))return false;const x=rp(c);x.u=1;const big=(+S.fame||0)>=1000||!!spN()||(+S.money||0)>mm(.01)*20;
 const ask_=ANC()?rp(['ซ่อนคนที่ทางการตามล่าไว้ในบ้านสามคืน','ไปยืนยันต่อหน้าศาลว่าเขาอยู่กับคุณคืนนั้น','ให้ยืมเงินก้อนใหญ่ที่คุณเก็บไว้ทั้งชีวิต','ส่งลูกชายของเขาเข้าสำนักด้วยชื่อของคุณ']):rp(['ค้ำประกันเงินกู้ก้อนใหญ่ให้','ไปให้การว่าเขาอยู่กับคุณคืนนั้น','ให้ลูกของเขาเข้าทำงานด้วยชื่อของคุณ','ซ่อนคนที่หนีหนี้ไว้ในบ้าน']);
 return ask('🧾 คนมาทวงบุญคุณ',`${E(x.n)} คือคนที่${E(x.t)} เมื่อ ${a-x.a} ปีก่อน วันนี้เขามาขอให้คุณ${E(ask_)}${big?' ในช่วงที่คุณมีอะไรจะเสียมากที่สุด':''}`,[
  {t:'🤝 ใช้หนี้บุญคุณ',s:'อาจมีราคาตามมา',f(){fx({karma:6});if(P(.55)){fx({mon:-mm(.12)});say(`🤝 คุณทำตามที่เขาขอ ${E(x.n)} โค้งให้ "ตอนนี้เราไม่มีใครติดใครแล้ว"`,'good')}else{fx({fame:-fm(1.5),mon:-mm(.2)});say(`🤝 คุณทำตามสัญญา แล้วเรื่องก็แดงขึ้นมา ชื่อคุณติดไปด้วย แต่คุณไม่เสียใจ`,'')}}},
  {t:'🚪 ปฏิเสธ',s:'',f(){fx({karma:-6});x.foe=1;say(`🚪 ${E(x.n)} ยืนนิ่งครู่หนึ่ง "ตอนนั้นข้าไม่ได้คิดนานขนาดนี้" แล้วเดินจากไป`,'')}}])}

// ---------- ④ ลูกโตตามที่เห็น ----------
const KCH={soft:['อ่อนโยน','ใจอ่อนเกินไปจนโดนคนหลอกบ่อย'],hard:['โหด','ใช้กำลังแก้ทุกปัญหา'],cold:['เย็นชา','ไม่ค่อยกลับบ้าน'],amb:['ทะเยอทะยาน','อยากได้ทุกอย่างที่พ่อแม่มี'],fear:['ขี้กลัว','สะดุ้งทุกครั้งที่มีคนขึ้นเสียง']};
let pk=null;function kidWatch(){try{const l=L(),a=S.age|0,K=kidsAlive().filter(c=>(c.age|0)>=5&&(c.age|0)<=15);const now={k:kills(),kr:+S.karma||0,m:+S.money||0};if(!pk){pk=now;return}
 const ev=[];if(now.k>pk.k)ev.push(['kill','เห็นคุณฆ่าคน']);if(now.kr-pk.kr<=-8)ev.push(['cruel','เห็นคุณทำร้ายหรือโกงคนอื่น']);if(now.kr-pk.kr>=8)ev.push(['help','เห็นคุณช่วยคนแปลกหน้า']);if(now.m>pk.m*1.6&&now.m-pk.m>500)ev.push(['work','เห็นคุณทำงานจนไม่กลับบ้าน']);pk=now;
 for(const c of K){const w=l.kw[c.n]=l.kw[c.n]||[];for(const e of ev)if(w.length<8)w.push({k:e[0],t:e[1],a:c.age|0})}}catch(e){}}
function kidGrow(){const l=L();for(const c of kidsAlive()){if((c.age|0)<16||l.kc[c.n])continue;const w=l.kw[c.n]||[],n=k=>w.filter(x=>x.k===k).length;
 let ch=n('kill')>=1?(P(.5)?'hard':'fear'):n('cruel')>=2?'hard':n('help')>=2?'soft':n('work')>=2?(P(.5)?'cold':'amb'):rp(['soft','cold','amb','soft']);
 l.kc[c.n]={ch,a:S.age|0};const why=w.length?`เพราะตอนเด็กเขา${w[0].t}ตอนอายุ ${w[0].a}`:'ไม่มีใครรู้ว่าได้มาจากไหน';
 say(`🧒 <b>${E(c.n)}</b> อายุ 16 โตมาเป็นคน${KCH[ch][0]} — ${E(KCH[ch][1])} ${E(why)}`,'sum');return true}return false}
function kidTick(){const l=L(),a=S.age|0;const K=kidsAlive().filter(c=>l.kc[c.n]&&!l.kc[c.n].ev&&(c.age|0)>=18&&(c.age|0)<=35);if(!K.length||!P(.15))return false;const c=rp(K),r=l.kc[c.n];r.ev=1;
 const X={hard:[`${c.n} กลับบ้านกลางดึก มือเปื้อนเลือดที่ไม่ใช่ของตัวเอง "ข้าทำแบบที่ท่านเคยทำ"`,[['🫣 ช่วยปิดเรื่องให้',()=>{fx({mon:-mm(.15),karma:-6});r.lv=1;say('🫣 เรื่องเงียบ ลูกกอดคุณแน่นกว่าทุกครั้ง แต่คุณนอนไม่หลับไปหลายเดือน','')}],['⚖️ พาไปมอบตัว',()=>{fx({karma:8,joy:-12});r.lv=-1;say('⚖️ ลูกไม่พูดกับคุณอีกเลยตั้งแต่วันนั้น','')}]]],
  soft:[`${c.n} เอาเงินเก็บของบ้านไปให้ครอบครัวที่บ้านไฟไหม้จนหมด ไม่ได้ถามใครสักคำ`,[['😤 ดุเรื่องเงิน',()=>{fx({mon:-mm(.08)});r.lv=-1;say('😤 ลูกขอโทษ แต่สายตาบอกว่าไม่เข้าใจว่าทำผิดตรงไหน','')}],['🫂 บอกว่าภูมิใจ',()=>{fx({mon:-mm(.08),karma:6,joy:6});r.lv=1;say('🫂 ปีต่อมาครอบครัวนั้นมาช่วยสร้างหลังคาบ้านคุณใหม่','good')}]]],
  cold:[`${c.n} ย้ายออกไปอยู่ไกล ปีหนึ่งส่งข่าวมาครั้งเดียว ข้อความสั้นแค่ "สบายดี"`,[['✉️ เขียนจดหมายยาวกลับไป',()=>{r.lv=P(.5)?1:0;say(r.lv?'✉️ คำตอบกลับมายาวกว่าเดิมนิดหนึ่ง':'✉️ คำตอบยังเป็น "สบายดี" เหมือนเดิม','')}],['🚶 เดินทางไปหาเอง',()=>{fx({mon:-mm(.05)});r.lv=1;say('🚶 ลูกเปิดประตูมาแล้วนิ่งไป เขาไม่รู้ว่าต้องทำหน้าแบบไหน แต่ไม่ได้ปิดประตู','good')}]]],
  amb:[`${c.n} ขอส่วนแบ่งมรดกล่วงหน้า "ข้าไม่อยากรอให้ท่านตาย กว่าจะถึงตอนนั้นโอกาสก็หมดแล้ว"`,[['💰 ให้ไป',()=>{fx({mon:-mm(.3)});r.lv=P(.5)?1:-1;say(r.lv>0?'💰 ลูกเอาไปทำจนรวยกว่าคุณ และกลับมาเลี้ยงข้าวทุกปี':'💰 เงินหมดในสามปี ลูกกลับมาขออีก','')}],['🙅 ไม่ให้',()=>{r.lv=-1;r.plot=1;say('🙅 ลูกยิ้มแล้วกลับไป คืนนั้นคุณได้ยินเขาคุยกับใครบางคนเรื่องพินัยกรรม','')}]]],
  fear:[`${c.n} ไม่กล้าออกจากบ้านมาหลายเดือน หมอบอกว่าเป็นเพราะเรื่องที่เห็นตอนเด็ก`,[['🫂 อยู่เป็นเพื่อนทุกวัน',()=>{fx({joy:-4});r.lv=1;say('🫂 วันหนึ่งลูกเดินออกไปถึงปากซอยได้เอง แล้วหันกลับมาโบกมือ','good')}],['💪 บังคับให้ออกไปเผชิญ',()=>{r.lv=P(.4)?1:-1;say(r.lv>0?'💪 มันได้ผล แต่ลูกจำวันนั้นได้ไปตลอดชีวิต':'💪 ลูกหนีออกจากบ้านไปสามวัน','')}]]]}[r.ch];
 return ask(`🧒 ${c.n}`,X[0],X[1].map(o=>({t:o[0],s:'',f:o[1]})))}
function kidOld(){const l=L(),a=S.age|0;if(a<60||l.ko||!P(.25))return false;const K=kidsAlive().filter(c=>l.kc[c.n]);if(!K.length)return false;l.ko=1;
 const good=K.filter(c=>(l.kc[c.n].lv|0)>0||l.kc[c.n].ch==='soft'),bad=K.filter(c=>(l.kc[c.n].lv|0)<0||l.kc[c.n].plot);
 if(good.length){const c=rp(good);fx({hp:Math.round((+S.maxHp||100)*.2),joy:12});key(`${c.n} รับไปดูแลตอนแก่`);say(`🧓 ${E(c.n)} ย้ายกลับมาอยู่ด้วย ทุกเช้ามีข้าวต้มร้อนๆ วางอยู่ข้างเตียง`,'good')}
 if(bad.length){const c=rp(bad);if(l.kc[c.n].plot){fx({mon:-mm(.25)});say(`🧓 ${E(c.n)} เอาโฉนดกับเงินเก็บไปจัดการ "ให้" ระหว่างที่คุณป่วย กว่าคุณจะรู้ก็สายไปแล้ว`,'bad')}else say(`🧓 ${E(c.n)} ไม่มาเยี่ยมเลยสักครั้งตั้งแต่คุณป่วย`,'')}
 return false}

// ---------- ⑤ คนรู้จักในชาติก่อน ----------
function plRec(){try{const A=(LSg('murim_pl7',[])||[]).filter(x=>x&&x.n);let foe='';try{if(S.nem&&S.nem.alive&&!S.nem.peace)foe=S.nem.n}catch(e){}
 A.unshift({n:String(S.name||'').slice(0,24),w:wk(),a:S.age|0,c:clean(S.deathCause||S.cause||'').slice(0,40),foe,sp:spN().slice(0,24),m:Math.round(+S.money||0),k:kills(),t:Date.now()});LSs('murim_pl7',A.slice(0,10))}catch(e){}}
function plTick(){const l=L(),a=S.age|0;if(!human()||l.pl||a<18||a>65||!P(.05))return false;const A=(LSg('murim_pl7',[])||[]).filter(x=>x&&x.w===wk()&&x.n!==S.name);if(!A.length)return false;const x=A[0];l.pl=1;const who=NM(),rel=rp(['เพื่อนกินเหล้า','ลูกศิษย์คนสุดท้าย','เพื่อนบ้านรุ่นเด็ก','คนที่เขาเคยช่วยชีวิต']);
 const tell=[x.c?`เขาตาย${x.c} ตอนอายุ ${x.a} ไม่มีใครบอกท่านใช่ไหม`:`เขาจากไปตอนอายุ ${x.a}`,x.sp?`ตอนตายเขาเรียกชื่อ ${x.sp} สามครั้ง`:'ตอนตายเขาไม่มีใครอยู่ข้างๆ',x.k>=3?'คนทั้งเมืองกลัวเขา แต่ข้ารู้ว่าเขาร้องไห้คนเดียวบ่อยแค่ไหน':''].filter(Boolean).join(' · ');
 return ask('👴 คนที่จำแววตาได้',`ชายชราชื่อ ${E(who)} จ้องหน้าคุณนานจนน่าอึดอัด "ท่านมีแววตาเหมือน ${E(x.n)} ไม่ผิดเลย ข้าเคยเป็น${E(rel)}ของเขา" — ${E(tell)}`,[
  {t:'🗝️ ถามว่าเขาทิ้งอะไรไว้ไหม',s:'',f(){if(x.m>200&&P(.6)){const g=Math.max(80,Math.round(Math.min(x.m*.3,mm(.5))));fx({mon:g});key(`ขุดเจอของที่ ${x.n} ฝังไว้`);say(`🗝️ เขาพาคุณไปที่ต้นไม้แก่หลังวัดร้าง ใต้รากมีห่อผ้าที่ ${E(x.n)} ฝังไว้ เงินข้างในยังนับได้ครบ`,'epic')}else say(`🗝️ "เขาไม่มีอะไรเหลือเลย นอกจากเรื่องเล่า" ชายชรายิ้ม แล้วเล่าต่ออีกทั้งคืน`,'')}},
  {t:x.foe?`⚠️ ถามเรื่อง ${x.foe}`:'🍵 นั่งฟังเรื่องของเขาจนจบ',s:'',f(){if(x.foe){L().plFoe=x.foe;say(`⚠️ "${E(x.foe)} ยังอยู่ และถ้าเห็นแววตาท่าน เขาจะจำได้เหมือนข้า"`,'')}else{fx({joy:8,karma:2});say('🍵 คุณฟังเรื่องชีวิตหนึ่งที่ไม่มีใครเขียนไว้ และรู้สึกเหมือนได้ยินเรื่องของตัวเอง','')}}},
  {t:'🙅 บอกว่าเขาจำคนผิด',s:'',f(){say('🙅 ชายชราพยักหน้าช้าๆ "แววตาท่านตอนปฏิเสธก็เหมือนเขาอีกนั่นแหละ"','')}}])}

// ---------- ⑥ ช่วงสุดท้าย ----------
function nearEnd(){try{const a=S.age|0,hpR=(+S.hp||0)/(+S.maxHp||100),ls=+S.lifespan||0;return a>=50&&(hpR<=.22||(ls>0&&ls<a+400&&a>=ls-1))}catch(e){return false}}
function visitors(){const l=L(),V=[];const sp=spN();if(sp)V.push({n:sp,r:'คู่ชีวิต',k:'sp'});
 for(const c of kidsAlive()){const r=l.kc[c.n];if(r&&((r.lv|0)<0&&r.ch==='cold'))l.vis.push({n:c.n,no:1});else V.push({n:c.n,r:'ลูก',k:'kid',ch:r&&r.ch,plot:r&&r.plot})}
 const f=l.fav.find(x=>x.u);if(f)V.push({n:f.n,r:`คนจากเรื่อง「${f.t}」`,k:'fav'});try{if(S.nem&&S.nem.alive&&!S.nem.peace)V.push({n:S.nem.n,r:'คู่แค้น',k:'nem'})}catch(e){}
 try{const s6=S._l6&&S._l6.sec;if(s6&&s6.conf)V.push({n:s6.conf,r:'คนที่รู้ความลับของคุณ',k:'conf'})}catch(e){}
 if(l.imp&&l.imp.kept)V.push({n:l.imp.n,r:'คนที่เคยปลอมเป็นคุณ',k:'imp'});return V.slice(0,4)}
function lastTick(){const l=L();if(!human()||l.ld||!nearEnd())return false;l.ld={a:S.age|0,i:0};const V=visitors();l.ld.V=V;
 say(`🕯️ <b>หมอบอกว่าเหลือเวลาอีกไม่มาก</b> — ข่าวแพร่ไปถึงคนที่ควรรู้${l.vis.filter(x=>x.no).length?` · ${E(l.vis.filter(x=>x.no).map(x=>x.n).join(' '))} ได้ข่าวแล้วแต่ไม่มา`:''}`,'epic');
 if(!V.length){say('🕯️ ไม่มีใครมาเยี่ยม คุณนั่งดูแสงที่หน้าต่างเปลี่ยนสีจนถึงค่ำ ทุกวัน','');return false}
 return lastNext()}
function lastNext(){const l=L(),d=l.ld;if(!d||!d.V||d.i>=d.V.length)return false;const v=d.V[d.i++];d.day=(d.day||0)+(d.i===1?1:rnd(1,3));const day=d.day;
 const sec=S._l6&&S._l6.sec&&S._l6.sec.st<2?S._l6.sec:null;
 const intro={sp:`${v.n} นั่งข้างเตียงทั้งคืน กุมมือคุณไว้โดยไม่พูดอะไร`,kid:v.plot?`${v.n} มาพร้อมเอกสารพินัยกรรมฉบับใหม่ "แค่ลงชื่อตรงนี้"`:v.ch==='hard'?`${v.n} ยืนพิงประตู ไม่เข้ามาใกล้ แต่ก็ไม่ไปไหน`:`${v.n} เดินทางมาไกล นั่งลงข้างเตียงแล้วร้องไห้ก่อนจะพูดอะไรได้`,
  fav:`${v.n} — ${v.r} — มาเยี่ยมพร้อมยาที่หามาจากที่ไกล "ข้าติดหนี้ท่านอยู่"`,nem:`${v.n} มายืนที่ปลายเตียง "ข้ามาดูให้แน่ใจ" แต่ในมือถือเหล้ามาสองจอก`,conf:`${v.n} มาเยี่ยม เขาเป็นคนเดียวที่รู้เรื่องที่คุณไม่เคยบอกใคร`,imp:`${v.n} ที่เคยปลอมเป็นคุณมาเยี่ยม "ข้าจะเลิกใช้ชื่อท่านแล้ว ไม่มีใครเป็นท่านได้"`}[v.k];
 const done=(t,o)=>{l.lw.push({n:v.n,r:v.r,t});if(o)fx(o);lastPump()};
 const O=[{_l7:1,t:'🙏 ขอโทษในเรื่องที่ค้างอยู่',s:'',f(){done('ได้ยินคำขอโทษ',{karma:3,joy:6});say(`🙏 ${E(v.n)} พยักหน้า ${v.k==='nem'?'แล้วรินเหล้าให้คุณอีกจอก':'แล้วบีบมือคุณแน่นขึ้น'}`,'')}},
  {t:'📜 ฝากเรื่องสำคัญไว้',s:'',f(){done('รับปากเรื่องที่ฝากไว้');say(`📜 ${E(v.n)} รับปาก คุณไม่มีทางรู้ว่าเขาจะทำได้ไหม แต่ก็หลับได้สบายขึ้น`,'')}},
  {t:'😶 ไม่พูดอะไร แค่มองหน้า',s:'',f(){done('นั่งเงียบด้วยกัน');say(`😶 บางคำพูดก็ไม่จำเป็น ${E(v.n)} อยู่จนคุณหลับ`,'')}}];
 if(sec&&v.k!=='nem')O.splice(1,0,{t:'🤐 บอกความลับที่เก็บมาทั้งชีวิต',s:'',f(){sec.told=(sec.told|0)+1;sec.last=v.n;done('ได้รู้ความลับของคุณ',{joy:10});say(`🤐 ${E(v.n)} ฟังเรื่องที่คุณ${E(sec.t)} แล้วนิ่งไปนาน ก่อนพูดว่า "ข้าดีใจที่ท่านบอกข้า"`,'good')}});
 if(v.plot)O.splice(0,3,{t:'✍️ ลงชื่อให้',s:'',f(){done('ได้ลายเซ็นในพินัยกรรม',{mon:-mm(.4)});say(`✍️ ${E(v.n)} เก็บเอกสารแล้วกลับไปทันที ไม่ได้อยู่ต่อแม้แต่คืนเดียว`,'bad')}},{t:'🙅 ไม่ลง และบอกให้ออกไป',s:'',f(){done('ถูกไล่ออกจากห้อง',{joy:-6});say(`🙅 ${E(v.n)} ปิดประตูดังปัง`,'')}});
 return ask(`🕯️ วันที่ ${day} ของช่วงสุดท้าย`,intro,O)}
try{HB.filter('choice','l7-last',a=>{try{const d=S&&S.alive&&S._l7&&S._l7.ld;if(d&&d.V&&d.i<d.V.length&&a&&Array.isArray(a.opts)&&!a.opts.some(o=>o&&o._l7))return false}catch(e){}return a})}catch(e){}
let PUMP=0;function lastPump(){if(PUMP)return;PUMP=setInterval(()=>{try{const d=S&&S.alive&&S._l7&&S._l7.ld;if(!d||d.i>=(d.V||[]).length){clearInterval(PUMP);PUMP=0;return}if(!busy())lastNext()}catch(e){clearInterval(PUMP);PUMP=0}},800)}
function lastSurvive(){const l=L(),d=l.ld;if(!d||d.sv||(S.age|0)-d.a<2)return false;d.sv=1;if(!d.V||!d.V.length)return false;say(`🕯️ คุณรอดมาได้อีก ${(S.age|0)-d.a} ปี คนที่มาลาไปแล้วไม่รู้จะทำหน้ายังไงตอนเจอกันอีก${l.lw.some(x=>/ความลับ/.test(x.t))?' — และตอนนี้มีคนรู้ความลับของคุณแล้ว':''}`,'');return false}

// ---------- ⑦ งานศพ ----------
function funeral(){try{const l=S._l7||{},A=[],N=[];const sp=spN();
 if(sp)A.push({ic:'💞',n:sp,c:'#d97aa0',w:rp(['ยืนอยู่หน้าสุด ไม่ร้องไห้จนแขกกลับหมด','จุดธูปให้คนสุดท้าย แล้วนั่งอยู่ตรงนั้นทั้งคืน'])});
 for(const c of kidsAlive()){const r=(l.kc||{})[c.n];if(r&&r.ch==='cold'&&(r.lv|0)<=0){N.push(`${c.n} (ลูก) ส่งพวงหรีดมาแทน`);continue}A.push({ic:'🧒',n:c.n,c:'#7ab0d9',w:r&&r.plot?'มาถึงก่อนทุกคน และถามเรื่องพินัยกรรมก่อนจุดธูป':r&&r.ch==='hard'?'ยืนห่างๆ กำหมัดตลอดงาน':'ร้องไห้จนต้องมีคนประคอง'})}
 try{(S.parents||[]).filter(p=>p&&p.alive).forEach(p=>A.push({ic:'👴',n:p.n,c:'#b0a080',w:'คนที่ไม่ควรต้องมางานศพลูกตัวเอง'}))}catch(e){}
 (l.fav||[]).filter(x=>x.u).slice(0,2).forEach(x=>A.push({ic:'🫱',n:x.n,c:'#8ac080',w:`เล่าเรื่อง「${x.t}」ให้คนในงานฟัง`}));
 (l.debt||[]).filter(x=>x.foe).forEach(x=>N.push(`${x.n} ไม่มา — เขายังไม่ลืมวันที่คุณปฏิเสธ`));
 try{if(S.nem&&S.nem.alive&&!S.nem.peace)A.push({ic:'😈',n:S.nem.n,c:'#c05050',w:'มายืนดูให้แน่ใจ แล้วจากไปโดยไม่จุดธูป'})}catch(e){}
 if(l.imp&&l.imp.kept)A.push({ic:'🎭',n:l.imp.n,c:'#a080c0',w:'คนที่เคยปลอมเป็นคุณ ร้องไห้หนักกว่าญาติบางคน'});
 try{const s6=S._l6;if(s6&&s6.srv&&s6.srv.st<3)A.push({ic:'🏯',n:s6.srv.n,c:'#c0a050',w:'นายของคุณส่งคนมาแทน ตัวเองไม่มา'})}catch(e){}
 try{const c=S._r20c;(c&&c.ev||[]).filter(x=>x.wit&&!x.ok).slice(0,1).forEach(x=>A.push({ic:'👁️',n:x.wit,c:'#808080',w:`ยืนท้ายแถว คนเดียวที่รู้เรื่อง "${x.w}"`}))}catch(e){}
 const f=+S.fame||0,crowd=Math.max(0,Math.min(40,Math.round(Math.log10(Math.max(1,f))*6)+(kills()>=5?-4:0)));
 return{A:A.slice(0,8),N:N.slice(0,4),crowd}}catch(e){return{A:[],N:[],crowd:0}}}
function funShow(){let n=0;const iv=setInterval(()=>{try{n++;if(n>400||(S&&S.alive)){clearInterval(iv);return}const end=document.getElementById('end');if(!end||end.querySelector('.l7Fun')||!end.offsetParent)return;clearInterval(iv);if(!human())return;const F=funeral();
 const d=document.createElement('div');d.className='tale l7Fun';d.innerHTML=`<h4>⚱️ งานศพ</h4><canvas width="200" height="44" aria-hidden="true"></canvas><p class="l7FunS">${F.crowd+F.A.length?`มีคนมาราว ${F.crowd*3+F.A.length} คน`:'ไม่มีใครมา นอกจากคนขุดหลุม'}</p>${F.A.map(x=>`<p>${x.ic} <b>${E(x.n)}</b> — ${E(x.w)}</p>`).join('')}${F.N.length?`<p class="l7FunN">${F.N.map(E).join('<br>')}</p>`:''}`;
 const nov=end.querySelector('.l6Nov');nov?nov.insertAdjacentElement('afterend',d):end.appendChild(d);
 try{const g=d.querySelector('canvas').getContext('2d'),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};R(0,0,200,44,'#141019');R(0,34,200,10,'#231d2c');R(92,14,16,20,'#3a2a20');R(94,12,12,3,'#4a3828');R(96,18,8,6,'#e8e0c8');R(99,8,2,4,'#ffd27a');R(100,4,1,3,'#ffffff33');R(101,1,1,3,'#ffffff22');
  const man=(x,c,s)=>{R(x,s?24:22,4,4,'#d8b898');R(x-1,s?28:26,6,8,c)};let x=86;F.A.forEach((p,i)=>{const side=i%2?1:-1,px=100+side*(18+Math.floor(i/2)*9);man(px,p.c)});const slots=[];for(let x=6;x<194;x+=7)if(x<62||x>138)slots.push(x);for(let i=0;i<Math.min(F.crowd,slots.length*2);i++){const px=slots[(i*7)%slots.length]+(i>=slots.length?3:0),bk=i>=slots.length;R(px,bk?21:24,4,4,bk?'#8a7868':'#c8a888');R(px-1,bk?25:28,6,bk?6:6,i%3?'#2c2838':'#3a3346')}}catch(e){}}catch(e){clearInterval(iv)}},500)}

// ---------- ⑧ ถ้าย้อนได้หนึ่งเรื่อง ----------
function regrets(){const l=L(),R=[];try{(S._r20&&S._r20.vic||[]).slice(-3).forEach(v=>R.push({k:'vic',n:v.n||'คนไร้ชื่อ',t:`เรื่องที่คุณทำกับ ${v.n||'คนไร้ชื่อ'}`}))}catch(e){}
 (l.debt||[]).filter(x=>x.foe).forEach(x=>R.push({k:'debt',n:x.n,t:`วันที่ปฏิเสธ ${x.n}`}));
 for(const c of kidsAlive()){const r=(l.kc||{})[c.n];if(r&&(r.lv|0)<0)R.push({k:'kid',n:c.n,t:`ระยะห่างกับ ${c.n}`})}
 try{(S.parents||[]).filter(p=>p&&!p.alive&&(p.rel|0)<40).forEach(p=>R.push({k:'par',n:p.n,t:`${p.role||'พ่อแม่'}ที่จากไปก่อนจะได้คืนดี`}))}catch(e){}
 if(l.imp&&l.imp.dead)R.push({k:'imp',n:l.imp.n,t:`คนที่ปลอมเป็นคุณ แล้วไม่ได้กลับบ้าน`});
 return R.filter((x,i,a)=>a.findIndex(y=>y.t===x.t)===i).slice(0,3)}
function regretTick(){const l=L(),a=S.age|0;const at=a>=60&&!l.rg60?60:a>=40&&a<60&&!l.rg40?40:0;if(!human()||!at||!P(.5))return false;l['rg'+at]=1;const R=regrets();if(!R.length)return false;
 return ask(`🪞 อายุ ${at}: ถ้าย้อนได้หนึ่งเรื่อง`,`คืนหนึ่งคุณนอนไม่หลับ เรื่องเก่าที่คิดว่าลืมไปแล้วกลับมาทีละเรื่อง มีเรื่องหนึ่งที่ยังค้างอยู่ในใจมากที่สุด`,
  R.map(x=>({t:`🪞 ${x.t}`,s:x.k==='par'?'ทำได้แค่ไปที่หลุมศพ':'',f(){const ok=x.k==='par'?1:P(x.k==='kid'?.6:x.k==='vic'?.35:.5);L().rg.push({t:x.t,ok,a:S.age|0});
   if(x.k==='par'){fx({joy:6,karma:2});say(`🪞 คุณนั่งคุยกับหลุมศพของ ${E(x.n)} จนมืด เรื่องที่ไม่ได้พูดตอนเขายังอยู่ ตอนนี้พูดได้หมดแล้ว`,'')}
   else if(x.k==='vic'){if(ok){fx({karma:10,mon:-mm(.15)});say(`🪞 ครอบครัวของ ${E(x.n)} ยอมให้คุณเข้าบ้าน รับของชดใช้ไว้ แต่ไม่มีใครพูดคำว่าให้อภัย`,'')}else{fx({joy:-8});say(`🪞 แม่ของ ${E(x.n)} ถุยน้ำลายใส่หน้าคุณที่หน้าประตู คุณยืนรับไว้ ไม่เช็ด`,'')}}
   else if(x.k==='kid'){if(ok){fx({joy:14});const r=(L().kc||{})[x.n];if(r)r.lv=1;say(`🪞 ${E(x.n)} รับโทรศัพท์หรือเปิดประตู แล้วเงียบไปนาน ก่อนจะบอกว่า "มากินข้าวด้วยกันไหม"`,'good')}else say(`🪞 ${E(x.n)} ฟังจนจบแล้วบอกว่า "ช้าไปหน่อยนะ" แต่ไม่ได้วางสาย`,'')}
   else{if(ok){fx({karma:6});say(`🪞 คุณตามหา ${E(x.n)} จนเจอ เรื่องที่ค้างกันมาจบลงด้วยเหล้าหนึ่งไห`,'good')}else say(`🪞 คนที่คุณตามหาย้ายไปแล้ว ไม่มีใครรู้ว่าไปไหน`,'')}}})).concat([{t:'🌙 อยู่กับมันต่อไป',s:'',f(){L().rg.push({t:'เลือกอยู่กับเรื่องเก่า',ok:0,a:S.age|0});say('🌙 บางเรื่องแก้ไม่ได้ คุณเลือกจะจำมันไว้แทน','')}}]))}

// ---------- ⑨ ร่างกายพิกเซลตามจริง ----------
const body=()=>{try{const l5=S._l5||{},inj=l5.inj||[];return{face:inj.length>=2||kills()>=3||(Array.isArray(S.scar)&&S.scar.length>0),leg:inj.find(i=>/เข่า|ข้อเท้า/.test(i.p)),poor:(+S.money||0)<150&&(S.age|0)>=16}}catch(e){return{}}};
function lookTag(){try{if(typeof meLook!=='function'||meLook._l7)return;const _ml=meLook;meLook=function(){const o=_ml.apply(this,arguments);try{if(o&&S&&S._l7&&human()){o._l7me=1;const b=body(),a=S.age|0;if(!o.staff&&((b.leg&&a>=45)||a>=78))o.staff='#6a4a2a';if(b.poor&&!o.patch)o.patch=1;o._l7f=b.face?1:0}}catch(e){}return o};meLook._l7=1}catch(e){}}
function personTag(){try{if(typeof person!=='function'||person._l7)return;const _p=person;person=function(x,y,o,pose){const r=_p.apply(this,arguments);try{if(o&&o._l7f&&!(o.age<12)&&pose!=='lie'&&typeof Q==='function'){const X=Math.round(x*3),Y=Math.round(y*3),top=Y-48+(pose==='sit'?9:0)+(o.old?2:0),cx=X+12,hx=cx-6;Q(hx+8,top+4,1,1,'#9a5a50');Q(hx+9,top+5,1,1,'#9a5a50');Q(hx+10,top+6,1,1,'#9a5a50')}}catch(e){}return r};person._l7=1}catch(e){}}
function bodyLog(){const l=L(),b=body(),a=S.age|0;if(b.leg&&a>=45&&!l.bl){l.bl=1;say(`🦯 เริ่มต้องใช้ไม้เท้า เพราะ${E(b.leg.p)}ที่บาดเจ็บตอนอายุ ${b.leg.a} ไม่เคยหายดี`,'')}else if(a>=78&&!l.bl){l.bl=1;say('🦯 เริ่มต้องใช้ไม้เท้า ขาไม่ฟังคำสั่งเหมือนเดิมแล้ว','')}if(b.face&&!l.bf&&a>=16){l.bf=1;say('🩹 แผลเป็นบนแก้มไม่จางไปแล้ว คนแปลกหน้ามองมันก่อนมองตาคุณ','')}}

// ---------- ⑩ อากาศประจำปี ----------
const WXT={anc:[['snow','❄️ หิมะหนักที่สุดในรอบสิบปี','ฟืนแพงขึ้นสามเท่า คนแก่ในเมืองตายไปหลายคน'],['rain','🌊 น้ำป่าทะลักเข้าเมือง','นาข้าวจมน้ำ ข้าวสารราคาขึ้นทั้งปี'],['leaves','🏜️ แล้งยาวทั้งปี','บ่อน้ำในหมู่บ้านแห้งไปครึ่งหนึ่ง'],['rain','⛈️ พายุพัดหลังคาปลิว','บ้านครึ่งตำบลต้องซ่อมหลังคาใหม่']],
 mw:[['rain','🌊 น้ำท่วมกรุง','รถจมทั้งซอย ไฟดับสามวัน'],['fog','🌫️ ฝุ่นพิษคลุมเมือง','โรงพยาบาลแน่น คนแก่กับเด็กออกจากบ้านไม่ได้'],['leaves','🥵 คลื่นความร้อนทุบสถิติ','ค่าไฟพุ่ง มีข่าวคนเป็นลมแดดทุกวัน']],
 fog:[['fog','🌫️ หมอกพิษลงสามวันสามคืน','คนที่ออกไปข้างนอกกลับมาพร้อมอาการไอเป็นเลือด'],['snow','❄️ ฤดูหนาวไร้ถ่านหิน','โรงงานหยุด คนงานไม่มีเงินซื้อถ่าน']],
 fan:[['snow','❄️ ฤดูหนาวยาวผิดธรรมชาติ','นักเวทบอกว่ามีอะไรบางอย่างดูดความร้อนไปจากแผ่นดิน'],['rain','🌊 แม่น้ำเอ่อล้น','สะพานหินที่อยู่มาสามร้อยปีพังลงในคืนเดียว']],
 beast:[['leaves','🏜️ แล้งยาว','แหล่งน้ำเหลือแห่งเดียว ทุกฝูงต้องไปที่นั่น'],['snow','❄️ หิมะปิดป่า','เหยื่อหายไปหมด ฝูงต้องเลือกว่าจะอพยพหรือรอ'],['rain','🌊 น้ำป่า','รังเก่าจมน้ำ ต้องหาที่ใหม่']]};
function wxNow(){try{const l=S&&S._l7;return l&&l.wx&&l.wx.a===(S.age|0)?l.wx.k:null}catch(e){return null}}
window._l7wx=wxNow;
function wxTick(){const l=L(),a=S.age|0,w=wk();if(w==='sky'||a<1||(l.wxA&&a-l.wxA<3)||!P(.13))return false;const T=WXT[w==='beast'?'beast':w==='mw'?'mw':w==='fog'?'fog':w==='fan'?'fan':'anc'];const z=rp(T);l.wxA=a;l.wx={k:z[0],a,n:z[1]};try{S.pxeWx={k:z[0],a}}catch(e){}
 const old=a>=65,young=a<6;let o={};if(z[0]==='snow')o={mon:-mm(.04),hp:old||young?-.15:-.05};else if(z[0]==='rain')o={mon:-mm(.08)};else if(z[0]==='fog')o={hp:old||young?-.18:-.06};else o={mon:-mm(.05),hp:old?-.12:0};fx(o);
 say(`${z[1]} — ${E(z[2])}${o.hp&&(old||young)?' คุณเป็นหนึ่งในคนที่ล้มป่วยหนัก':''}`,'');
 if(!human()||a<12||!P(.45))return false;
 const C={snow:['❄️ คืนที่หนาวที่สุด',`บ้านข้างๆ ฟืนหมดแล้ว ได้ยินเสียงเด็กร้องไห้ทั้งคืน ฟืนที่บ้านคุณพอสำหรับบ้านเดียวพอดี`,[['🪵 แบ่งฟืนให้ครึ่งหนึ่ง',()=>{fx({karma:6,hp:-.08});L().fav.push({t:'แบ่งฟืนในคืนหิมะ',a:S.age|0,n:NM(),u:0});say('🪵 สองบ้านหนาวด้วยกัน แต่ไม่มีใครตาย','good')}],['🚪 ปิดประตูให้สนิท',()=>{say('🪵 เช้ามาบ้านข้างๆ เงียบผิดปกติ','')}]]],
  rain:['🌊 น้ำขึ้นถึงเข่า',`น้ำขึ้นเร็วกว่าที่คิด ของมีค่าในบ้านยังอยู่ชั้นล่าง และคุณได้ยินเสียงคนแก่ตะโกนขอความช่วยเหลือจากบ้านฝั่งตรงข้าม`,[['🏃 ข้ามไปช่วยคนแก่ก่อน',()=>{fx({karma:8,mon:-mm(.1)});L().fav.push({t:'น้ำท่วมใหญ่',a:S.age|0,n:NM(),u:0});say('🏃 คุณพาเขาขึ้นที่สูงได้ ของในบ้านคุณจมน้ำหมด','good')}],['📦 ขนของตัวเองขึ้นที่สูง',()=>{say('📦 ของคุณรอด วันรุ่งขึ้นมีคนพายเรือมารับศพจากบ้านฝั่งตรงข้าม','')}]]],
  leaves:[w==='mw'?'🥵 ไฟดับกลางคลื่นความร้อน':'🏜️ บ่อสุดท้ายของหมู่บ้าน',w==='mw'?`ไฟดับทั้งซอย ห้องร้อนจนหายใจไม่ออก ยายห้องข้างๆ อยู่คนเดียว`:`คนทั้งหมู่บ้านต่อแถวตักน้ำจากบ่อสุดท้าย มีคนเสนอให้แบ่งตามจำนวนคนในบ้าน ไม่ใช่ใครมาก่อน`,[[w==='mw'?'🧊 พายายไปห้างที่มีแอร์':'⚖️ เห็นด้วยกับการแบ่งตามจำนวนคน',()=>{fx({karma:5});say('🧊 คุณรอดหน้าร้อนนั้นมาพร้อมกับเพื่อนใหม่หนึ่งคน','good')}],[w==='mw'?'🏠 อยู่ห้องตัวเอง':'🪣 ตักให้บ้านตัวเองก่อน',()=>{fx({hp:-.05});say(w==='mw'?'🏠 สามวันต่อมามีรถพยาบาลมาที่ห้องข้างๆ':'🪣 คนในแถวจำหน้าคุณไว้','')}]]],
  fog:['🌫️ คนติดในหมอก',`มีเสียงคนไออยู่ข้างนอกท่ามกลางหมอกหนา เปิดประตูให้เข้ามาก็เท่ากับให้หมอกเข้าบ้าน`,[['🚪 เปิดรับเข้ามา',()=>{fx({karma:6,hp:-.08});L().fav.push({t:'คืนหมอกพิษ',a:S.age|0,n:NM(),u:0});say('🚪 คนแปลกหน้ารอด คุณไอไปทั้งเดือน','good')}],['🔒 อุดรอยประตู',()=>{say('🔒 เสียงไอเงียบลงตอนตีสาม','')}]]]}[z[0]];
 if(w==='beast')return false;return ask(C[0],C[1],C[2].map(x=>({t:x[0],s:'',f:x[1]})))}

// ---------- ทำงาน ----------
HB.on('life','life7',()=>{try{if(!S)return;S._l7=null;L();kn=(S.key||[]).length;pk=null;lookTag();personTag();
 setTimeout(()=>{try{const K=LSg('murim_kid7',{})||{},r=K[S.name];if(r&&(S.gen|0)>=2){const t=KCH[r.ch];say(`🧬 คุณโตมาเป็นคน${E(t[0])} — ${r.w?E(`เพราะตอนเด็ก${r.w}`):'ไม่มีใครสอน แต่ก็เป็นแบบนั้นเอง'}${r.lv>0?' แต่ในความทรงจำ พ่อหรือแม่ก็ไม่เคยทิ้งคุณ':r.lv<0?' และคุณไม่ได้คุยกับพ่อหรือแม่ดีๆ มานานแล้ว':''}`,'sum');if(r.ch==='hard')fx({karma:-5});if(r.ch==='soft')fx({karma:5})}}catch(e){}},1800)}catch(e){}});
HB.on('death','life7',()=>{try{if(!S||!S._l7)return;const l=S._l7;plRec();
 try{const K={};for(const c of kidsAlive()){const r=l.kc[c.n];if(r)K[c.n]={ch:r.ch,lv:r.lv|0,w:((l.kw[c.n]||[])[0]||{}).t||''}}if(Object.keys(K).length)LSs('murim_kid7',K)}catch(e){}funShow()}catch(e){}});
const SYS=[rumorTick,lieTick,impTick,favTick,debtTick,kidTick,kidOld,plTick,regretTick,wxTick];
HB.on('year','life7',()=>{try{if(!S||!S.alive||!S._l7)return;ddTick();kidWatch();kidGrow();bodyLog();lastSurvive();try{const d=S._l7.ld;if(d&&d.V&&d.i<d.V.length)lastPump()}catch(e){}if(AU())return;const l=L();
 setTimeout(()=>{try{if(busy())return;if(lastTick()){L().cd=S.age|0;return}if((S.age|0)-l.cd<2)return;for(const f of SYS.slice().sort(()=>Math.random()-.5)){let r=false;try{r=f()}catch(e){console.error('life7',f.name,e)}if(r){L().cd=S.age|0;break}}}catch(e){}},1500)}catch(e){}});
const st=document.createElement('style');st.textContent=`#end .l7Fun{margin:12px 0;padding:14px 16px;border:1px solid #3a3354;border-radius:12px;background:rgba(17,13,24,.6);text-align:left;line-height:1.7}#end .l7Fun h4{margin:0 0 8px;font-size:16px}#end .l7Fun canvas{display:block;width:100%;max-width:400px;margin:0 auto 8px;image-rendering:pixelated;border-radius:6px}#end .l7Fun p{margin:0 0 6px;font-size:14.5px}#end .l7Fun .l7FunS{opacity:.75;font-size:13px}#end .l7Fun .l7FunN{opacity:.7;font-size:13.5px;margin-top:8px}`;document.head.appendChild(st);
lookTag();personTag();
window._l7={L,SYS,funeral,regrets,visitors,lastTick,lastNext,body,test:n=>{const f=SYS.concat([lastTick,kidGrow]).find(x=>x.name===n);return f&&f()}};
})()}catch(e){console.error('life7',e)}
try{wReady('life7')}catch(e){}
