// ============================================================
// /w/r20c.js 🩸 ราคาของความมืด (BLOCK 377 · โหมด 20+ เท่านั้น · คู่กับ w/r20.js + เหตุการณ์ข้อมูล w/evp-r20c.js)
//  ① หลักฐานที่ทิ้งไว้ S._r20c.ev[{a,w,lv,wit,ok}] · เรื่องเลวทุกเรื่องทิ้งร่องรอยตามวิธีที่ทำ → ปีหลังๆ คนสืบดึงเส้นที่ยังไม่ลบ
//  ② ชื่อเสียงสองหน้า S._r20c.dk (โลกมืด) คู่กับ S.fame (สังคม) · มืดสูง = งานจากโลกมืด · สองหน้าชนกัน = ถูกแฉ
//  ③ ของต้องห้าม S._r20c.it {poison,doc,talis,gun} ชื่อเปลี่ยนตามโลก · มีในตัว → เหตุการณ์ที่มีศัตรู/การขู่/การสอบสวน ได้ตัวเลือกสีเทาเพิ่ม
//  ④ สมุนที่ภักดีเกินไป S._r20c.hn · ทำเรื่องเลวแทนโดยไม่ถาม → รับผิดเอง / ปล่อยเขาติดคุก / ปิดปาก
//  ⑤ ความลับของคู่ครอง S._r20c.sp · ส่งสัญญาณในบันทึกชีวิต 2–3 ปีก่อนเปิดเผย
//  ⑭ นรก: เหยื่อจากบัญชีบาปจริง (S._r20.vic) มาเป็นผู้คุมชั้นของเรา
//  ธงสำหรับเหตุการณ์ข้อมูล: r20_hell r20_short r20_junk (โหมด) · r20_zombie r20_ghost (โลกย่อย) · r20_dk (มืด ≥30) · r20_it (มีของต้องห้าม)
//  ผลจากเหตุการณ์ข้อมูล: fx:'r20c' + r20c:{ev:'ร่องรอย',lv:1-3,wit:'ชื่อพยาน',dk:+n,it:'poison'} (+ r20:{...} ส่งต่อให้ w/r20.js)
//  ขอบเขต: ไม่บรรยายฉากเพศ ไม่บรรยายการทรมาน ไม่มีเรื่องร้ายกับเด็กแบบลงรายละเอียด ไม่สอนวิธีทำของผิดกฎหมาย
// ============================================================
(function(){let tries=0;const boot=()=>{if(window._r20c)return;if(!window._r20||!window.H||typeof S==='undefined'){if(++tries<80)setTimeout(boot,500);return}
const R=window._r20,HB=window.H;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p;
const E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[<>&"]/g,'')}};
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const on=()=>{try{return R.on()}catch(e){return false}};
const alive=()=>{try{return S&&S.alive}catch(e){return false}};
const busy=()=>{try{return !S||!S.alive||!!choice._cur||!!modalOpen||!!document.getElementById('hrtOv')||!!document.getElementById('ghr')}catch(e){return true}};
const AU=()=>{try{return !!auto}catch(e){return false}};
const wk=()=>{try{return window._hrt&&window._hrt.wk?window._hrt.wk():(S.mw?'mw':S.xian?'xian':'murim')}catch(e){return'murim'}};
const human=()=>{try{return !(S.beastMode&&!S.beastMode.human)}catch(e){return true}};
const say=(t,k)=>{try{log(t,k||'')}catch(e){}};
const fx=o=>{try{if(o.hp)S.hp=Math.min(+S.maxHp||100,Math.max(1,(+S.hp||1)+o.hp));if(o.mon)S.money=Math.max(0,(+S.money||0)+o.mon);if(o.karma)S.karma=(+S.karma||0)+o.karma;if(o.fame)S.fame=(+S.fame||0)+o.fame;if(o.joy)S.happy=Math.max(0,Math.min(100,(+S.happy||50)+o.joy))}catch(e){}};
const mm=f=>Math.max(50,Math.round(Math.max(+S.money||0,2000)*f));
const NM=g=>{try{return anyName(g||rp(['ชาย','หญิง']))}catch(e){return rp(['หลินเฟิง','ซูเหยา','เฉินมู่','ไป่หลิง'])}};
const C=()=>{if(!S._r20c)S._r20c={ev:[],dk:0,it:{},cd:-9};return S._r20c};
const R2=()=>S._r20||(S._r20={dg:0,ad:0,kill:0,jail:0,rep:0,ht:0,pr:0,foes:[],nm:0});
const ask=(t,x,o)=>{try{choice(t,String(x).replace(/<\/?(b|small)>/g,''),o);return true}catch(e){return false}};
const jail=y=>{try{R.jail(y)}catch(e){fx({hp:-20,joy:-20})}};
// ชื่อของต้องห้ามตามโลก
const IT={poison:{_:'ยาพิษไร้กลิ่น',mw:'ยาที่ไม่มีใครตรวจเจอ',sky:'นาโนพิษ',fog:'ขวดยาไร้ฉลาก'},doc:{_:'ป้ายผ่านทางปลอม',mw:'เอกสารปลอม',sky:'บัตรตัวตนปลอม',fog:'ใบรับรองปลอม'},
 talis:{_:'ยันต์ผูกวิญญาณ',mw:'ของดำ',sky:'ชิปควบคุมจิต',fog:'ตุ๊กตาสาปแช่ง'},gun:{_:'ธนูกลซ่อนแขน',mw:'ปืนเถื่อน',sky:'ปืนพลังงานเถื่อน',fog:'ปืนพกลูกโม่'}};
const itN=k=>{const w=wk(),T=IT[k]||{};return T[w]||((w==='murim'||w==='xian'||w==='soul'||w==='fan')?T._:T._)};
const hasIt=()=>Object.keys(C().it).filter(k=>C().it[k]>0);

// ---------- ธงสำหรับเหตุการณ์ข้อมูล ----------
function flags(){try{if(!S)return;const f=S.edf=S.edf||{};const o=on();const c=C();
 f.r20_hell=o&&S.ch==='hell'?1:0;f.r20_short=o&&S.ch==='short'?1:0;f.r20_junk=o&&S.ch==='junk'?1:0;
 const sub=window._wg&&window._wg.sub?window._wg.sub():'';f.r20_zombie=o&&sub==='zombie'?1:0;f.r20_ghost=o&&sub==='ghost'?1:0;
 f.r20_dk=o&&c.dk>=30?1:0;f.r20_it=o&&hasIt().length?1:0}catch(e){}}

// ---------- ① ร่องรอย ----------
function trace(w,lv,wit){const c=C();c.ev.push({a:S.age|0,w:String(w).slice(0,60),lv:Math.max(1,Math.min(3,lv|0||1)),wit:wit||'',ok:0});if(c.ev.length>16)c.ev.shift()}
(window._evfx=window._evfx||{}).r20c=(ctx,o,ev)=>{try{const d=o&&o.r20c;if(!d||!S)return;const c=C();
 if(d.ev)trace(d.ev,d.lv||1,d.wit===1?NM():d.wit||'');if(d.dk)c.dk=Math.max(0,c.dk+d.dk);if(d.it)c.it[d.it]=(c.it[d.it]|0)+1;if(d.hench)c.hn=c.hn||{n:NM('ชาย'),a:S.age|0,loy:60};
 if(o.r20&&window._evfx.r20)window._evfx.r20(ctx,o,ev);flags()}catch(e){}};
// ฆ่าคน (นับจาก r20.js) = ร่องรอยระดับ 2 อัตโนมัติ
let k0=null;function killWatch(){try{const k=R2().kill|0;if(k0==null){k0=k;return}if(k>k0){for(let i=k0;i<k;i++)trace('ศพที่ยังไม่มีใครพบ',2,P(.5)?NM():'');k0=k}}catch(e){}}
function invTick(){const c=C(),a=S.age|0;const open=c.ev.filter(x=>!x.ok&&a-x.a>=2);if(!open.length)return false;const heat=open.reduce((s,x)=>s+x.lv,0);if(!P(Math.min(.3,.03+heat*.025)))return false;
 const x=open.sort((p,q)=>q.lv-p.lv)[0];const who=wk()==='mw'||wk()==='fog'?'นักสืบ':wk()==='sky'?'หน่วยสืบสวนสถานี':'มือปราบ';const n=NM();
 return ask('🕵️ เส้นที่ยังไม่ได้ลบ',`${who}ชื่อ ${E(n)} มาถามเรื่องที่เกิดตอนคุณอายุ ${x.a} — "${E(x.w)}"${x.wit?`<br>เขาบอกว่าได้คุยกับ ${E(x.wit)} แล้ว`:''}<br>เขารู้มากกว่าที่ควรรู้ แต่ยังไม่พอจะจับ`,[
  {t:'🧹 ไปลบร่องรอยที่เหลือคืนนี้',s:'เสี่ยงทิ้งร่องรอยใหม่',f(){if(P(.55)){x.ok=1;fx({mon:-mm(.05)});say(`🧹 คุณกลับไปที่เดิม ทุกอย่างหายไปจนหมด ${E(n)} กลับมาอีกครั้งแล้วไม่ได้อะไร`,'')}else{trace('มีคนเห็นคุณกลับไปที่เดิมตอนกลางคืน',2,NM());say('🧹 ยามกะดึกจำหน้าคุณได้ ตอนนี้มีสองเส้นแล้ว','bad')}}},
  {t:'🤐 ไปหาพยานก่อนเขา',s:x.wit?'':'ไม่มีพยาน',f(){if(!x.wit){say('🤐 ไม่มีพยานให้ไปหา มีแต่คุณที่รู้','');return}if(P(.5)){x.ok=1;C().dk+=6;fx({karma:-8,mon:-mm(.1)});say(`🤐 ${E(x.wit)} รับซองแล้วย้ายไปต่างจังหวัด ก่อนไปพูดว่า "เราไม่เคยรู้จักกัน"`,'')}else{fx({karma:-6});trace(`${x.wit} แจ้งความว่าถูกข่มขู่`,3,x.wit);say(`🤐 ${E(x.wit)} อัดเสียงที่คุณพูดไว้ทั้งหมด`,'bad')}}},
  {t:'😶 ไม่ทำอะไร ปล่อยให้เขาสืบไป',s:'',f(){const tot=open.reduce((s,y)=>s+y.lv,0);if(tot>=6&&P(.5)){open.forEach(y=>y.ok=1);jail(rnd(3,8));say(`😶 ${E(n)} ร้อยเส้นทั้งหมดเข้าหากันได้ในอีกหกเดือน`,'bad')}else{x.lv=Math.max(1,x.lv-1);say('😶 ปีนั้นไม่มีอะไรเกิดขึ้น แต่คุณตื่นกลางดึกทุกครั้งที่ได้ยินเสียงรถจอดหน้าบ้าน','')}}},
  {t:'🙏 มอบตัว',s:'',f(){c.ev.forEach(y=>y.ok=1);fx({karma:20});jail(Math.max(1,Math.round(heat/2)));say('🙏 คุณเล่าทุกอย่างให้คนที่ไม่เคยคิดจะฟัง แล้วรู้สึกเบาเป็นครั้งแรกในรอบหลายปี','good')}}])}

// ---------- ② ชื่อเสียงสองหน้า ----------
function darkTick(){const c=C(),a=S.age|0;
 if(c.dk>=30&&!c.job2&&a>=18&&P(.1)){c.job2=1;const boss=NM('ชาย');return ask('🌑 งานจากโลกมืด',`${E(boss)} ส่งคนมาตามคุณถึงบ้าน ชื่อของคุณในโลกมืดดังพอที่เขาจะจ่ายก้อนใหญ่ "งานเดียว ไม่มีใครเจ็บ ถ้าทำตามที่บอก"`,[
  {t:'💼 รับงาน',s:'',f(){fx({mon:mm(.6)});c.dk+=10;trace(`งานให้ ${boss}`,2,P(.6)?NM():'');say(`💼 งานจบตามที่เขาบอก เกือบทุกอย่าง`,'')}},
  {t:'🙅 ปฏิเสธ',s:'',f(){c.dk=Math.max(0,c.dk-5);if(P(.35)){fx({hp:-15});say(`🙅 สามวันต่อมารถของคุณถูกเผาหน้าบ้าน ${E(boss)} ไม่ชอบคำว่าไม่`,'bad')}else say('🙅 เขายักไหล่ "ประตูเปิดไว้เสมอ"','')}}])}
 if(c.dk>=40&&(+S.fame||0)>=60&&!c.clash&&P(.08)){c.clash=1;const nm=NM();return ask('📸 สองหน้าชนกัน',`${E(nm)} ถือรูปที่คุณยืนจับมือกับคนในโลกมืด รูปนั้นจะลงหน้าแรกพรุ่งนี้ ถ้าไม่มีใครหยุดมัน`,[
  {t:'💸 ซื้อรูปทั้งหมด',s:'แพง และเขาอาจเก็บไว้อีกชุด',f(){fx({mon:-mm(.4)});if(P(.4)){trace(`${nm} ยังเก็บฟิล์มต้นฉบับไว้`,2,nm);say('💸 รูปไม่ได้ลง ปีต่อมามีคนส่งสำเนามาที่บ้านคุณ ไม่มีชื่อผู้ส่ง','')}else say('💸 รูปหายไปพร้อมเงินก้อนใหญ่','')}},
  {t:'📰 ชิงแถลงก่อน ยอมรับครึ่งเดียว',s:'',f(){fx({fame:-25,karma:3});C().dk=Math.max(0,C().dk-10);say('📰 คนครึ่งหนึ่งเชื่อ อีกครึ่งเลิกคุยกับคุณ ลูกของคุณถูกล้อที่โรงเรียนอยู่หนึ่งเทอม','')}},
  {t:'🌑 ให้คนของโลกมืดจัดการ',s:'',f(){C().dk+=15;fx({karma:-15});trace(`${nm} หายตัวไปก่อนรูปจะลง`,3,'');say(`🌑 รูปไม่เคยลง ${E(nm)} ก็ไม่เคยกลับบ้าน`,'bad')}}])}
 return false}

// ---------- ③ ของต้องห้าม: เปิดตัวเลือกสีเทา ----------
const CONF=/ศัตรู|คู่แข่ง|แค้น|ขู่|รีดไถ|ทวงหนี้|เจ้าหนี้|สอบสวน|ด่านตรวจ|ประลอง|คู่อริ|ใส่ร้าย|ข่มเหง|รังแก|จับกุม|ไล่ล่า|ลอบสังหาร|นักเลง|แก๊ง|มาเฟีย|ผู้คุม|เจ้าพ่อ/;
try{HB.filter('choice','r20c-grey',a=>{try{if(!a||!Array.isArray(a.opts)||!on()||!alive()||AU()||!human())return a;if(a.opts.some(o=>o&&o._r20c))return a;const t=strip((a.title||'')+' '+(a.text||''));if(!CONF.test(t))return a;
 const have=hasIt();if(!have.length)return a;const k=have.includes('doc')&&/ด่าน|สอบสวน|จับกุม|ตรวจ/.test(t)?'doc':have[0];const nm=itN(k);
 const op={_r20c:1,t:`🖤 ใช้${nm}`,s:'จบเร็ว แต่ทิ้งร่องรอย',f(){const c=C();c.it[k]=Math.max(0,(c.it[k]|0)-1);c.dk+=5;fx({karma:k==='doc'?-3:-12});
  trace(k==='doc'?`${nm}ที่คุณใช้`:`เรื่อง「${strip(a.title).slice(0,24)}」ที่จบเงียบเกินไป`,k==='doc'?1:2,P(.4)?NM():'');
  say(k==='poison'?`🖤 ปัญหาใน「${E(strip(a.title))}」หายไปเงียบๆ ไม่มีใครรู้ว่าเพราะอะไร ยกเว้นคุณ`:k==='doc'?`🖤 ${E(nm)}พาคุณผ่านไปได้ ลายเซ็นปลอมยังอยู่ในแฟ้มของใครบางคน`:k==='talis'?`🖤 คนที่ขวางทางคุณป่วยหนักลงเรื่อยๆ จนไม่มีแรงขวางใครอีก`:`🖤 เสียงเดียวในคืนนั้นจบทุกอย่าง`,'');
  try{if(k!=='doc'){const r=R2();r.kill=(r.kill|0)+(k==='gun'||k==='poison'?1:0)}}catch(e){}flags()}};
 return Object.assign({},a,{opts:a.opts.concat([op])})}catch(e){return a}})}catch(e){}
function marketTick(){const c=C(),a=S.age|0;if(!human()||a<18||c.mk&&a-c.mk<8||!P(.05))return false;c.mk=a;const ks=['poison','doc','talis','gun'].sort(()=>Math.random()-.5).slice(0,3);
 return ask('🕳️ ร้านที่ไม่มีป้าย',`คนที่เคยร่วมงานพาคุณลงบันไดใต้ร้านขายของชำ ข้างล่างมีโต๊ะยาวกับของที่ไม่ควรมีใครครอบครอง`,
  ks.map(k=>({t:`🖤 ซื้อ${itN(k)}`,s:'ไม่ถามว่าเอาไปทำอะไร',f(){c.it[k]=(c.it[k]|0)+1;c.dk+=3;fx({mon:-mm(.12)});trace(`คนขายใต้ร้านขายของชำจำหน้าคุณได้`,1,NM());say(`🕳️ ${E(itN(k))}ห่อด้วยหนังสือพิมพ์เก่า หนักกว่าที่คิด`,'');flags()}})).concat([{t:'🚶 เดินขึ้นบันไดกลับ',s:'',f(){fx({karma:2});say('🚶 คุณไม่ซื้ออะไร แต่จำทางลงบันไดนั้นได้ตลอดชีวิต','')}}]))}

// ---------- ④ สมุนที่ภักดีเกินไป ----------
function henchTick(){const c=C(),a=S.age|0;if(!human())return false;
 if(!c.hn&&c.dk>=20&&a>=18&&P(.08)){const n=NM('ชาย');return ask('🐕 คนที่อยากรับใช้',`${E(n)} เด็กหนุ่มที่คุณเคยช่วยไว้ครั้งหนึ่ง มาขอเป็นลูกน้อง "ใครทำให้พี่ไม่พอใจ บอกผมคำเดียว"`,[
  {t:'🤝 รับไว้',s:'',f(){c.hn={n,a,loy:70};c.dk+=4;say(`🤝 ${E(n)} ตามคุณไปทุกที่ เขาไม่เคยถามว่าทำไม`,'')}},{t:'🙅 ส่งเขากลับบ้าน',s:'',f(){fx({karma:4});say(`🙅 ${E(n)} มองคุณเหมือนถูกทิ้ง แล้วเดินจากไป`,'')}}])}
 const h=c.hn;if(h&&!h.out&&a-h.a>=2&&P(.1)){h.a=a;const vic=NM();return ask('🐕 เขาทำไปแล้ว',`${E(h.n)} เคาะประตูตอนตีสาม เสื้อเปื้อน "${E(vic)} พูดถึงพี่ไม่ดีในวงเหล้า ผมจัดการให้แล้ว" คุณไม่เคยสั่ง`,[
  {t:'🧍 รับผิดแทน มันเป็นคนของเรา',s:'',f(){fx({karma:3});h.loy=100;trace(`เรื่องของ ${vic}`,2,h.n);if(P(.35))jail(rnd(1,4));say(`🧍 คุณบอกทุกคนว่าเป็นคำสั่งของคุณ ${E(h.n)} ร้องไห้เป็นครั้งแรกตั้งแต่รู้จักกัน`,'')}},
  {t:'🚔 พาเขาไปมอบตัว',s:'',f(){h.out=1;fx({karma:8});h.grudge=1;say(`🚔 ${E(h.n)} ไม่พูดอะไรตลอดทาง ก่อนเข้าห้องขังเขาหันมามองคุณครั้งเดียว`,'')}},
  {t:'🌑 ปิดปากเขา',s:'',f(){h.out=1;C().dk+=12;fx({karma:-20});const r=R2();r.kill=(r.kill|0)+1;trace(`${h.n} หายตัวไป`,3,'');say('🌑 คืนนั้นไม่มีใครเห็นคุณสองคนเดินออกไปด้วยกัน มีแค่คุณที่กลับมา','bad')}}])}
 if(h&&h.grudge&&!h.back&&a-h.a>=6&&P(.15)){h.back=1;return ask('🚪 เขาออกมาแล้ว',`${E(h.n)} พ้นโทษ เขายืนรออยู่ใต้ไฟถนนหน้าบ้าน ผอมลงครึ่งตัว "ผมทำเพื่อพี่ แล้วพี่ก็ส่งผมเข้าไป"`,[
  {t:'🍚 ชวนเข้าบ้าน กินข้าวด้วยกัน',s:'',f(){if(P(.55)){fx({karma:6,joy:5});say('🍚 เขากินจนหมดสามจาน แล้วร้องไห้ เขาบอกว่าในคุกคิดถึงข้าวบ้านมากกว่าอิสรภาพ','good')}else{fx({hp:-30});say('🍚 เขาวางช้อนลงกลางมื้อ แล้วหยิบมีดที่ซ่อนไว้ในแขนเสื้อ','bad')}}},
  {t:'💸 ให้เงินก้อนแล้วขอให้ไปจากเมือง',s:'',f(){fx({mon:-mm(.2)});say(`💸 ${E(h.n)} รับเงิน นับต่อหน้า แล้วหัวเราะ "พี่ไม่เปลี่ยนเลย"`,'')}}])}
 return false}

// ---------- ⑤ ความลับของคู่ครอง ----------
const SEC=[{k:'debt',c:['คู่ของคุณรับโทรศัพท์แล้วเดินออกไปคุยนอกบ้าน','ทองที่คู่ของคุณใส่ประจำหายไปจากข้อมือ','มีคนแปลกหน้าจอดรถดูบ้านคุณนานผิดปกติ'],t:'หนี้พนันก้อนโต',x:'คู่ของคุณติดหนี้บ่อน และเอาโฉนดบ้านไปค้ำไว้แล้ว'},
 {k:'fam',c:['คู่ของคุณออกไปทำธุระต่างเมืองบ่อยขึ้น','ในกระเป๋าคู่ของคุณมีรูปเด็กที่คุณไม่รู้จัก','คู่ของคุณเผลอเรียกชื่อคนอื่นตอนหลับ'],t:'อีกครอบครัวหนึ่ง',x:'คู่ของคุณมีครอบครัวอีกบ้านในอีกเมือง มีลูกสองคน'},
 {k:'job',c:['คู่ของคุณมีเงินสดมากกว่าที่ควรมี','คู่ของคุณกลับบ้านพร้อมกลิ่นน้ำมันกับดินปืน','คนแปลกหน้าเรียกคู่ของคุณด้วยชื่ออื่น'],t:'งานที่บอกใครไม่ได้',x:'คู่ของคุณทำงานให้แก๊งที่คุมเมืองมาหลายปี'},
 {k:'spy',c:['คู่ของคุณถามเรื่องงานของคุณละเอียดผิดปกติ','จดหมายของคุณถูกเปิดแล้วปิดใหม่','ศัตรูของคุณรู้เรื่องที่มีแค่คนในบ้านรู้'],t:'สายของศัตรู',x:'คู่ของคุณถูกส่งมาใกล้คุณตั้งแต่แรก เพื่อรายงานศัตรูของคุณ'}];
function spouseTick(){const c=C(),a=S.age|0;let sp='';try{sp=S.spouse?(typeof S.spouse==='string'?S.spouse:S.spouse.n||''):''}catch(e){}if(!sp||!human())return false;
 if(!c.sp&&P(.06)){c.sp={k:rp(SEC).k,n:sp,i:0,a};return false}
 const s=c.sp;if(!s||s.n!==sp||s.done)return false;const D=SEC.find(x=>x.k===s.k);
 if(s.i<3){if(a>s.a&&P(.5)){s.a=a;say(`🔍 ${E(D.c[s.i])}`,'');s.i++}return false}
 if(a-s.a<1||!P(.4))return false;s.done=1;
 return ask('🗝️ สิ่งที่สังเกตมาตลอด',`ทุกอย่างที่ผิดสังเกตมาสามปีต่อกันติด — ${E(D.x)}<br>${E(sp)} ยืนอยู่ตรงหน้า รู้แล้วว่าคุณรู้`,[
  {t:'🤝 ฟังเหตุผลทั้งหมดก่อน',s:'',f(){if(P(.5)){fx({joy:-6,karma:4});say(`🤝 ${E(sp)} เล่าจนเช้า บางเรื่องคุณให้อภัยได้ บางเรื่องจะอยู่ในบ้านนี้ไปจนวันตาย`,'')}else{fx({joy:-14});say(`🤝 ยิ่งฟังยิ่งรู้ว่าคุณไม่เคยรู้จักคนคนนี้เลย`,'bad')}}},
  {t:'🚪 ไล่ออกจากบ้าน',s:'',f(){try{S.spouse=null}catch(e){}fx({joy:-15});say(`🚪 ${E(sp)} เก็บของเงียบๆ ข้าวของครึ่งบ้านหายไปพร้อมกัน`,'')}},
  {t:'🌑 ใช้ความลับนี้ต่อรอง',s:'',f(){C().dk+=6;fx({mon:mm(.2),karma:-6});say(`🌑 คุณไม่พูดอะไรเรื่องนี้กับใคร แต่ตั้งแต่วันนั้น ${E(sp)} ทำตามที่คุณสั่งทุกอย่าง`,'')}}])}

// ---------- ⑭ นรก: เหยื่อเป็นผู้คุม ----------
function hellTick(){const c=C();if(S.ch!=='hell'||c.hk)return false;let V=[];try{V=(R2().vic||[]).filter(v=>v&&v.n)}catch(e){}if(!V.length||!P(.15))return false;c.hk=1;const v=rp(V);
 return ask('👹 ผู้คุมชั้นของคุณ',`ผู้คุมนรกชั้นนี้ถอดหน้ากากออก คุณจำหน้านั้นได้ — ${E(v.n)} คนที่คุณ${v.k==='k'?'ฆ่า':'ทำร้าย'}${v.w?` ในเรื่อง「${E(v.w)}」`:''}<br>"ข้าขอมาคุมชั้นนี้เอง"`,[
  {t:'🙇 คุกเข่าขอโทษ',s:'',f(){if(P(.4)){fx({karma:15});say(`🙇 ${E(v.n)} มองคุณนาน แล้ววางแส้ลง "ข้ารอประโยคนี้นานกว่าที่เจ้าคิด"`,'good')}else{fx({hp:-25});say(`🙇 "ช้าไปหนึ่งชาติ" ${E(v.n)} ไม่ลดโทษแม้แต่วันเดียว`,'bad')}}},
  {t:'😤 จ้องตากลับ',s:'',f(){fx({hp:-35});say(`😤 ${E(v.n)} ยิ้ม ชั้นนี้ของคุณยาวขึ้นอีกหลายเท่า`,'bad')}},
  {t:'🤝 ขอแลก: ช่วยครอบครัวที่เขาทิ้งไว้ในชาติหน้า',s:'',f(){C().hvow=v.n;fx({karma:10});say(`🤝 ${E(v.n)} เงียบไปนาน แล้วบอกชื่อหมู่บ้านหนึ่ง "จำไว้ ถ้าลืม ข้าจะรู้"`,'')}}])}

// ---------- ตัวเดินปี ----------
const SYS=[invTick,darkTick,marketTick,henchTick,spouseTick,hellTick];
HB.on('year','r20c',()=>{try{if(!alive())return;flags();killWatch();if(!on()||AU())return;const c=C();if((S.age|0)-c.cd<2)return;
 setTimeout(()=>{try{if(busy()||!on())return;for(const f of SYS.slice().sort(()=>Math.random()-.5)){let r=false;try{r=f()}catch(e){console.error('r20c',f.name,e)}if(r){C().cd=S.age|0;break}}}catch(e){}},900)}catch(e){}});
HB.on('life','r20c',()=>{try{if(S)S._r20c={ev:[],dk:0,it:{},cd:-9};k0=null;flags()}catch(e){}});
window._r20c={C,trace,flags,SYS,test:n=>{const f=SYS.find(x=>x.name===n);return f&&f()}};
try{wReady('r20c')}catch(e){}
};boot()})();
