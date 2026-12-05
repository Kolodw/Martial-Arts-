// ============================================================
// /w/dh.js 🎞️ ชุด "อนิเมชันจีน" (BLOCK 347 · โหลดหลัง will.js · ใช้ window._myth)
//  🎵 เสียงสังเคราะห์: กู่เจิง (Karplus-Strong) · ขลุ่ย · กลอง · ฆ้อง · ทำนองเพนทาโทนิก · ทำตามปุ่ม 🔊 ของเกม (sfxOn · VOL.s)
//  🎬 เพลงเปิด: ต้นชีวิตขึ้นฉากภาพหมึก ชื่อเรื่องของชีวิตนี้ + ชื่อตัวละคร (แตะข้าม · ปิดได้ในเมนู LS murim_dhop=0)
//  🎞️ เพลงปิด: ปุ่มในหน้าจบชีวิต → เครดิตเลื่อน (ผู้ร่วมแสดง ภาคที่ผ่านมา ฉากจำ เพลงปิด ตัวอย่างชาติหน้า)
//  📺 ภาค: ชีวิตแบ่งเป็น 5 ภาคตามขั้นพลัง/อายุ · ทุกภาคมีตัวร้ายประจำภาค (เจอกลางภาค 1 ครั้ง) และศึกปิดภาค (_myth.duel) · หนีได้ = กลับมาแรงกว่าเดิม
//  👁️ ร่างตื่น: ภาค 3+ (ยุทธภพ/เซียน/เทพ) ฉากเปลี่ยนลุค + ออร่าสีตามปณิธานรอบรูปตัวละคร (#ava.dhAur)
//  🧘 ร่างธรรมฟ้าดิน: เซียน/เทพ ภาค 3+ ตอนสู้ใหญ่ (_myth.duelFx) ร่างเงายักษ์ตามปณิธาน ×1.2 · พัก 2 ปี
//  🌩️ ทัณฑ์สวรรค์แบบเล่นได้: เซียน/เทพ ทะลวงขั้น 2+ → สายฟ้า 9 สาย แตะ "รับ" ตอนวงแสงหดพอดี · คะแนนให้ผล + S.tribPrep (ช่วยทัณฑ์เหินฟ้าเดิม)
//  สถานะ: S._dh {ttl, arc, boss{n,e,mid,esc}, log[], hl[], aw, dy, tr{}}
// ============================================================
try{(()=>{const M=window._myth;if(!M||window._dh)return;
const {E,N,R,pk,lg,isl,eff,cine,alive,busy,CN,LSg,LSs,RI,strip}=M;
const $=id=>document.getElementById(id);
const quiet=()=>{try{return (!!navigator.webdriver&&!window.__noQuiet)||(typeof auto!=='undefined'&&auto)||(typeof speed!=='undefined'&&(speed>=4||speed===0))}catch(e){return false}};
// ---------- 🎵 เสียง ----------
const A=()=>{try{if(typeof sfxOn!=='undefined'&&!sfxOn)return null;return ac()}catch(e){return null}};
const V=()=>{try{return(typeof VOL!=='undefined'&&VOL.s!=null)?VOL.s:1}catch(e){return 1}};
const KS={};
function pluck(f,when,vol){const a=A();if(!a)return;const sr=a.sampleRate,d=1.6,key=Math.round(f);let buf=KS[key];
 if(!buf){buf=a.createBuffer(1,Math.floor(sr*d),sr);const y=buf.getChannelData(0),P=Math.max(2,Math.round(sr/f));for(let i=0;i<P;i++)y[i]=Math.random()*2-1;for(let i=P;i<y.length;i++)y[i]=.497*(y[i-P]+y[i-P-1]);KS[key]=buf}
 const s=a.createBufferSource(),g=a.createGain(),t=a.currentTime+(when||0);s.buffer=buf;g.gain.setValueAtTime((vol||.22)*V(),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(a.destination);s.start(t)}
function flute(f,when,d,vol){const a=A();if(!a)return;const t=a.currentTime+(when||0),o=a.createOscillator(),l=a.createOscillator(),lg2=a.createGain(),g=a.createGain();o.type='sine';o.frequency.value=f;l.frequency.value=5.5;lg2.gain.value=f*.012;l.connect(lg2);lg2.connect(o.frequency);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime((vol||.07)*V(),t+.12);g.gain.setValueAtTime((vol||.07)*V(),t+d*.7);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);l.start(t);o.stop(t+d+.05);l.stop(t+d+.05)}
function drum(when,vol){const a=A();if(!a)return;const t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.35);g.gain.setValueAtTime((vol||.35)*V(),t);g.gain.exponentialRampToValueAtTime(.0001,t+.45);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.5)}
function gong(when){const a=A();if(!a)return;const t=a.currentTime+(when||0);[[98,.18],[147,.08],[233,.05]].forEach(([f,v])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(v*V(),t);g.gain.exponentialRampToValueAtTime(.0001,t+3.2);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+3.3)})}
const PN=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880];
const MOT={op:[[0,0],[2,.28],[3,.56],[5,.84],[4,1.4],[3,1.68],[5,1.96],[7,2.5]],arc:[[5,0],[4,.22],[3,.44],[5,.9]],win:[[3,0],[5,.15],[7,.3],[8,.5]],sad:[[5,0],[3,.5],[2,1],[0,1.6]],ed:[[7,0],[5,.6],[4,1.2],[3,1.8],[2,2.6],[0,3.4]]};
function motif(k){const L=MOT[k]||MOT.arc;L.forEach(([n,t])=>pluck(PN[n],t,.2));if(k==='op'||k==='ed')L.forEach(([n,t],i)=>{if(i%2===0)flute(PN[n]*2,t+.05,.6,.05)});if(k==='op'||k==='win')[0,.84,1.68].forEach(t=>drum(t,.25));if(k==='arc')gong(0)}
function snd(k){try{if(k==='gong')gong(0);else if(k==='drum'){drum(0);drum(.18,.25)}else if(MOT[k])motif(k);else pluck(PN[R(3,6)],0,.18)}catch(e){}}
// ---------- ชื่อเรื่องของชีวิต ----------
const sur=()=>String((S&&S.name)||'').split(' ')[0]||'ไร้นาม';
function title(){const w=M.W(),s=sur();const T={murim:[`ตำนาน${s}ผู้ไร้นาม`,`กระบี่เดียวดายแห่ง${s}`,`${s} · ฝ่ายุทธภพ`],xian:[`บันทึกเซียนไร้ราก`,`${s} · ฝืนลิขิตฟ้า`,`ทะลุเก้าสวรรค์`],god:[`บัลลังก์เทพไร้นาม`,`จักรพรรดิเทพ${s}`,`เหนือฟ้ายังมีฟ้า`],
 soul:[`ตำนานวิญญาณยุทธ์${s}`,`วงแหวนที่เก้า`],mw:[`ชีวิตไม่ธรรมดาของ${s}`,`${s} · คนธรรมดาที่ไม่ยอมธรรมดา`],sky:[`ทะลุฟ้าดารา · ${s}`],fan:[`${s} · ผู้กล้าที่ไม่มีใครเรียก`],fog:[`คดีสุดท้ายของ${s}`],beast:[`ราชันย์ป่า · กำเนิด`]};return pk(T[w]||T.murim)}
// ---------- 📺 ภาค ----------
const ARC={murim:['ภาคเด็กบ้านนอก','ภาคศิษย์สำนัก','ภาคท่องยุทธภพ','ภาคศึกแดนกลาง','ภาคตำนานใต้หล้า'],xian:['ภาคมนุษย์ธรรมดา','ภาคศิษย์นิกาย','ภาคแดนลับ','ภาคเซียนเหยียบเมฆ','ภาคฝ่าทัณฑ์สวรรค์'],god:['ภาคเทพน้อย','ภาคสวรรค์ชั้นใน','ภาคสงครามเทพ','ภาคบัลลังก์','ภาคเหนือเทพ'],
 soul:['ภาควัยเด็ก','ภาคสถาบัน','ภาคล่าวงแหวน','ภาคทวีป','ภาคตำนาน'],mw:['ภาควัยเรียน','ภาคเริ่มทำงาน','ภาคเปิดตัว','ภาคเดิมพันชีวิต','ภาคบั้นปลาย'],sky:['ภาคชั้นนอก','ภาคนักรบดารา','ภาคกำแพง','ภาคดาวเหนือ','ภาคตำนานดารา'],beast:['ภาคลูกสัตว์','ภาคล่าครั้งแรก','ภาคจ่าฝูง','ภาคราชันย์','ภาคตำนานป่า']};
const BOSS={murim:[null,['ศิษย์พี่จอมรังแก','🥋'],['หัวหน้าโจรภูเขา','🗡️'],['เจ้าสำนักมาร','😈'],['ราชันย์มารพันปี','👹']],xian:[null,['ศิษย์อัจฉริยะผู้ลำพอง','🌀'],['ผู้ฝึกตนมารเฒ่า','💀'],['เจ้านิกายมาร','🩸'],['มารสวรรค์นอกฟ้า','👁️']],
 god:[null,['เทพผู้คุมกฎหัวรั้น','⚖️'],['ขุนพลเทพมาร','👺'],['จักรพรรดิเทพผู้ระแวง','👑'],['สิ่งที่อยู่นอกสวรรค์','🌌']]};
const BN=['เยี่ยน','ม่อ','เซี่ยว','หลัว','กู้','ซือหม่า','หนานกง','ตู้กู'],BG=['เทียนเซี่ย','อู๋ซิน','เสวี่ยอี','ฉางเย่','จิ่วอิน','เฟยหลง','ซวงหลิง','ม่อเหยียน'];
const DH=()=>{if(!S)return{};S._dh=S._dh||{arc:0,log:[],hl:[],tr:{}};return S._dh};
function stage(){const w=M.W(),a=S.age|0,r=RI();if(w==='murim')return a<12?0:r<3?1:r<5?2:r<7?3:4;if(w==='xian')return a<10?0:r<2?1:r<4?2:r<6?3:4;
 if(w==='god'){const y=S.gAge!=null?a-(S.gAge|0):a;return y<40?0:y<120?1:y<300?2:y<700?3:4}return a<13?0:a<26?1:a<45?2:a<66?3:4}
const arcN=i=>(ARC[M.W()]||ARC.mw)[Math.min(4,i)];
function arcCard(i,fin){try{if(!fin&&i>0)M.tip&&M.tip('arc','📺','ชีวิตแบ่งเป็นภาค','ทุกภาคมีตัวร้ายประจำภาค เจอกลางภาค 1 ครั้งและมีศึกปิดภาค · หนีไปได้จะกลับมาแรงขึ้น')}catch(e){}cine({ic:'📺',pre:fin?'จบ'+arcN(i):`ภาค ${i+1}`,big:fin?'จบภาค':arcN(i),sub:fin?`ภาคต่อไป: ${E(arcN(i+1))}`:E(DH().ttl||''),k:'gold',ms:2600});snd('arc')}
function mkBoss(i){const L=BOSS[M.W()];if(!L||!L[i])return null;return{n:pk(BN)+' '+pk(BG),e:L[i][0],ic:L[i][1],mid:0,esc:0}}
function arcTick(){const d=DH(),s=stage();if(s<=d.arc)return false;
 if(d.boss&&!d.boss.done&&CN()&&!quiet()){finale();return true}
 d.log.push({i:d.arc,n:arcN(d.arc),r:d.boss?(d.boss.done==='w'?'ชนะ '+d.boss.n:d.boss.done==='e'?d.boss.n+' หนีไป':'—'):'—'});
 const prevEsc=d.boss&&d.boss.done==='e'?d.boss:null;d.arc=s;d.boss=mkBoss(s);if(d.boss&&prevEsc&&Math.random()<.5){d.boss=Object.assign({},prevEsc,{e:d.boss.e+' (คนเดิม)',ic:d.boss.ic,mid:0,esc:prevEsc.esc+1,done:0})}
 arcCard(s);lg(`📺 <b>ภาค ${s+1}: ${E(arcN(s))}</b>${d.boss?` — ข่าวลือถึง <b>${d.boss.ic} ${E(d.boss.n)}</b> «${E(d.boss.e)}» เริ่มแพร่มาถึงหูคุณ`:''}`,'myth');if(s>=3)setTimeout(awake,3200);return true}
function mid(){const d=DH(),b=d.boss;if(!b||b.mid||b.done)return;b.mid=1;
 choice(`${b.ic} ${b.n}`,`«${E(b.e)}» ${E(b.n)} ยืนขวางทางคุณครั้งแรก ${pk(['ยิ้มบางๆ เหมือนเห็นของเล่นชิ้นใหม่','มองคุณแค่แวบเดียวแล้วหันไปพูดกับลูกน้อง "ฆ่าทิ้งซะ"','ปรบมือช้าๆ "ข่าวลือว่าเจ้าเก่ง ข้าอยากเห็นเอง"'])}`,[
  {_my:1,t:'⚔️ สู้ตรงนี้เลย',s:'ยังเร็วไป · ยากกว่าศึกปิดภาค',f(){const w=M.duel(b.n,1.35+(b.esc|0)*.15,{pre:`«${b.e}»`});if(w){b.done='w';const t=eff({fame:R(80,160),pw:.03});lg(`💥 ไม่มีใครคิดว่าศึกปิดภาคจะจบตั้งแต่กลางภาค ${E(b.n)}ล้มลงด้วยท่าเดียว${t}`,'myth');snd('win')}else{const t=eff({hp:-R(15,30)});lg(`🩸 ${E(b.n)}ปัดท่าคุณเหมือนปัดฝุ่น "กลับไปฝึกมาใหม่ ข้าจะรอ"${t}`,'bad');S._hum=(S._hum|0)+1}}},
  {_my:1,t:'😶 ทนไว้ก่อน',s:'จำหน้าไว้ · ศึกปิดภาคแรงขึ้น',f(){S._hum=(S._hum|0)+1;try{M.gain(2,'อดทน')}catch(e){}lg(`😶 คุณก้มหน้าหลบไป ${E(b.n)}หัวเราะไล่หลัง เสียงนั้นจะดังอยู่ในหัวคุณอีกหลายปี`,'epic')}},
  {_my:1,t:'🧠 วางแผนหลอกล่อ',s:'ใช้ปัญญา',f(){const ok=Math.random()<.35+Math.min(.4,(S.int|0)/600);if(ok){b.weak=1;const t=eff({int:3});lg(`🧠 คุณปล่อยข่าวลวงจน${E(b.n)}เสียกำลังคนไปครึ่งหนึ่ง ศึกปิดภาคจะง่ายขึ้น${t}`,'epic')}else lg(`🧠 แผนของคุณถูกจับได้ ${E(b.n)}ส่งกระดาษมาแผ่นเดียว "ไร้เดียงสา"`,'')}}])}
function finale(){const d=DH(),b=d.boss;if(!b)return;
 choice(`🔥 ศึกปิด${E(arcN(d.arc))}`,`${b.ic} <b>${E(b.n)}</b> «${E(b.e)}» มายืนรอที่ ${pk(['ยอดเขาหลังสำนัก','ลานกลางเมืองที่ฝนกำลังตก','ซากวัดร้างใต้แสงจันทร์','ริมหน้าผาที่ลมแรงจนยืนแทบไม่อยู่'])} ${b.esc?'ครั้งนี้เขาไม่ได้ยิ้มเหมือนครั้งก่อน':'"ถึงเวลาจบเรื่องของเราแล้ว"'}`,[
  {_my:1,t:'⚔️ ศึกตัดสิน',s:'ทุกอย่างที่มี',f(){const f=1.05+(b.esc|0)*.18-(b.weak?.2:0);const w=M.duel(b.n,f,{pre:`ศึกปิดภาค · ${b.n}`,big:1});
   try{M.stat('arc',w?'win':'lose')}catch(e){}
   if(w){b.done='w';const t=eff({fame:R(120,260),pw:.04});lg(`🏁 <b>${E(b.n)}</b>ล้มลงพร้อมเรื่องราวทั้ง${E(arcN(d.arc))} ${pk(['ฟ้าที่มืดมาหลายวันเปิดออกพอดี','ลมหยุดพัดไปชั่วขณะ','ใบไม้ร่วงลงมาพร้อมกันทั้งต้น'])}${t}`,'myth');d.hl.push(`ศึกปิด${arcN(d.arc)}: ชนะ ${b.n}`);snd('win');setTimeout(()=>{arcCard(d.arc,1);setTimeout(()=>arcTick(),2700)},800)}
   else{b.done='e';const t=eff({hp:-R(20,40)});lg(`🌫️ คุณแพ้…แต่${E(b.n)}ก็บาดเจ็บหนักจนต้องหนีหายไป เรื่องของคุณกับเขายังไม่จบ${t}`,'bad');setTimeout(()=>arcTick(),2200)}}},
  {_my:1,t:'🚪 ปล่อยเขาไป',s:'เรื่องยังไม่จบ',f(){b.done='e';lg(`🚪 คุณหันหลังเดินจากไป ${E(b.n)}ตะโกนไล่หลัง "เจ้าจะเสียใจ!"`,'');setTimeout(()=>arcTick(),1500)}}])}
// ---------- 👁️ ร่างตื่น ----------
const AUR={ken:'#9fd3ff',fire:'#ff7a45',mercy:'#ffd98a',slay:'#ff4258',free:'#8ef0b0',guard:'#a9b8ff'};
function auraCol(){const w=M.wl();return AUR[w.p]||'#ffd36e'}
function aura(){try{const a=$('ava');if(!a)return;const on=!!(S&&S.alive&&S._dh&&S._dh.aw);if(a.classList.contains('dhAur')!==on)a.classList.toggle('dhAur',on);if(on){const c=auraCol();if(a.style.getPropertyValue('--dhc')!==c)a.style.setProperty('--dhc',c)}}catch(e){}}
function awake(){const d=DH();if(d.aw||!CN()||!alive())return;if(busy()){setTimeout(awake,3000);return}d.aw=1;const c=auraCol(),w=M.wl(),P=M.PATHS[w.p];
 const look=pk(['ผมดำขลับของคุณขาวโพลนทั้งศีรษะในชั่วข้ามคืน','รอยสักลวดลายโบราณไล่ขึ้นตามแขนแล้วจางหายเข้าผิว','ดวงตาข้างหนึ่งเปลี่ยนสี และไม่กลับมาเป็นแบบเดิมอีก']);
 cine({ic:'👁️',pre:'ร่างตื่น',big:P?P.n+'ตื่นเต็มร่าง':'ร่างใหม่',sub:E(look),k:'gold',ms:3200});lg(`👁️ <b>ร่างตื่น</b> — ${E(look)} ออร่า<span style="color:${c}">สีนี้</span>ลอยรอบตัวคุณตลอดเวลา คนที่เห็นครั้งแรกถอยหลังโดยไม่รู้ตัว`,'myth');d.hl.push('ร่างตื่น: '+look);aura()}
// ---------- 🧘 ร่างธรรมฟ้าดิน ----------
const DHR={ken:['🗡️','เทพกระบี่สูงเสียดฟ้า'],fire:['🔥','อสูรเพลิงสามเศียร'],mercy:['🪷','พระพุทธรูปทองพันกร'],slay:['💀','ยมทูตโลหิต'],free:['🌪️','พญาวายุไร้รูป'],guard:['🛡️','ขุนพลศิลาค้ำฟ้า'],'':['🐉','มังกรเมฆาโบราณ']};
(M.duelFx=M.duelFx||[]).push((name,o)=>{const d=DH(),w=M.W();if(!['xian','god'].includes(w)||d.arc<3||(S.age|0)-(d.dy|0)<2||o.noDom)return 1;d.dy=S.age|0;const x=DHR[M.wl().p||'']||DHR[''];
 cine({ic:x[0],pre:'ร่างธรรมฟ้าดิน',big:x[1],sub:'ร่างเงาสูงเท่าภูเขาลุกขึ้นข้างหลังคุณ ทุกท่าที่คุณขยับ มันขยับตาม',k:'dharma',glyph:x[0],ms:2800});return 1.2});
// ---------- 🌩️ ทัณฑ์สวรรค์แบบเล่นได้ ----------
let TR=null;
function tribStart(r){const d=DH();d.tr=d.tr||{};if(d.tr[r])return;d.tr[r]=1;if(quiet()){tribEnd(Math.round(6+Math.random()*8),1);return}if(busy()){d.tr[r]=0;setTimeout(()=>tribStart(r),2600);return}
 TR={i:0,sc:0,t0:0,hit:[],r};try{M.tip&&M.tip('trib','🌩️','ทัณฑ์สวรรค์','แตะ รับ! ตอนวงสีม่วงหดเข้ามาทับวงทองพอดี · ปิดหน้าต่างกลางทาง = สายที่เหลือนับว่าพลาด')}catch(e){}modal(`<div class="trbW"><div class="trbSky"><i></i><i></i><i></i></div><h3>🌩️ ทัณฑ์สวรรค์ · ขั้นที่ ${r}</h3><p class="tag2">เมฆดำหมุนวนเหนือหัว สายฟ้า 9 สายกำลังจะลงมา · แตะ <b>รับ!</b> ตอนวงแสงหดเข้ามาพอดีวงใน</p>
 <div class="trbA" id="trbA"><div class="trbT"></div><div class="trbR" id="trbR"></div><svg class="trbB" id="trbB" viewBox="0 0 40 100"><path d="M22 0 L12 42 L22 42 L10 100 L30 36 L19 36 L28 0Z"/></svg></div>
 <div class="trbS" id="trbS">${'<span></span>'.repeat(9)}</div><button class="pbtn trbGo" id="trbGo" onclick="_dh.tap()">⚡ รับ!</button><button class="gbtn" style="width:100%;margin-top:4px" onclick="_dh.trSkip()">ยอมรับชะตา (ข้าม · ได้ผลกลางๆ)</button></div>`,'trib');setTimeout(bolt,900)}
function bolt(){if(!TR)return;if(TR.i>=9)return tribEnd(TR.sc);const r=$('trbR');if(!r){const sc=TR.sc;TR=null;lg('🌩️ คุณหลบสายฟ้าที่เหลือ…แต่ทัณฑ์สวรรค์ไม่เคยพลาดเป้า','bad');tribEnd(sc,1);return}r.classList.remove('go');void r.offsetWidth;const dur=Math.max(.75,1.25-TR.i*.05);r.style.animationDuration=dur+'s';r.classList.add('go');TR.t0=performance.now();TR.dur=dur*1000;TR.done=0;
 TR.to=setTimeout(()=>{if(TR&&!TR.done)res(0)},TR.dur+260)}
function tap(){if(!TR||TR.done||!TR.t0)return;const dt=Math.abs(performance.now()-TR.t0-TR.dur);res(dt<110?2:dt<240?1:0)}
function res(v){if(!TR)return;TR.done=1;clearTimeout(TR.to);TR.sc+=v;const s=$('trbS');if(s&&s.children[TR.i])s.children[TR.i].className=v===2?'p':v===1?'g':'m';
 const b=$('trbB'),A2=$('trbA');if(b){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}if(A2){A2.classList.remove('fl');void A2.offsetWidth;A2.classList.add('fl')}
 try{drum(0,.4);if(v===2)pluck(PN[7],.05,.2);navigator.vibrate&&navigator.vibrate(v?40:[80,40,80])}catch(e){}TR.i++;setTimeout(bolt,650)}
function trSkip(){if(!TR)return;clearTimeout(TR.to);const sc=TR.sc+Math.round((9-TR.i)*1);TR=null;tribEnd(sc)}
function tribEnd(sc,q){const was=TR;TR=null;try{M.stat('trib',sc>=15?'hi':sc>=9?'mid':'lo')}catch(e){}if(!q)try{closeM()}catch(e){}
 if(sc>=15){if(!q)cine({ic:'🌩️',pre:'ผ่านทัณฑ์สวรรค์',big:'ร่างอัสนี',sub:'สายฟ้าสายสุดท้ายถูกร่างกายคุณกลืนลงไป เส้นปราณทุกเส้นส่องแสงสีม่วง',k:'dom',ms:3000});const t=eff({pw:.06,hp:20});S.tribPrep=3;lg(`🌩️ <b>ผ่านทัณฑ์สวรรค์อย่างสมบูรณ์</b> (${sc}/18) ฟ้ายอมรับคุณแล้ว${t}`,'myth');DH().hl.push('ผ่านทัณฑ์สวรรค์ '+sc+'/18')}
 else if(sc>=9){const t=eff({pw:.02});S.tribPrep=Math.min(3,(S.tribPrep|0)+1);lg(`⚡ คุณรอดจากทัณฑ์สวรรค์มาได้ (${sc}/18) ผิวไหม้เกรียมแต่รากฐานมั่นขึ้น${t}`,'epic')}
 else{const t=eff({hp:-Math.round((S.maxHp||100)*.25),pw:-.03});lg(`💥 สายฟ้าหลายสายทะลวงร่างคุณ (${sc}/18) รอดมาได้อย่างหวุดหวิด${t}`,'bad')}
 try{render()}catch(e){}}
// ---------- 🎬 เพลงเปิด ----------
function opOn(){return LSg('murim_dhop',1)!==0}
function op(){const d=DH();if(d.op)return;d.op=1;d.ttl=d.ttl||title();if(!opOn()||quiet()||LSg('murim_cine','full')==='off')return;try{if(!((LS.get('murim_stats',{})||{}).lives>0)||document.getElementById('coach')||document.getElementById('cpOv'))return}catch(e){}
 const w=M.W(),el=document.createElement('div');el.id='dhOP';const nm=E(S.name||'');
 el.innerHTML=`<div class="opSky"></div><div class="opSun"></div><div class="opM m1"></div><div class="opM m2"></div><div class="opM m3"></div><div class="opP">${'<i></i>'.repeat(10)}</div>
 <div class="opT"><small>${E(arcN(0))}</small><b>${E(d.ttl)}</b><em>นำแสดงโดย ${nm}</em></div><div class="opK">แตะเพื่อข้าม</div>`;document.body.appendChild(el);motif('op');
 let done=0;const fin=()=>{if(done)return;done=1;el.classList.add('out');setTimeout(()=>el.remove(),600)};el.onclick=fin;setTimeout(fin,4600)}
// ---------- 🎞️ เพลงปิด ----------
const SONG=['สายลมไม่เคยหันกลับ','ใต้จันทร์ดวงเดิม','หนึ่งชีวิตหนึ่งกระบี่','ฝันที่ยังไม่ตื่น','ทางที่เดินคนเดียว','ดอกท้อร่วงข้างทาง','ถ้าชาติหน้ายังจำกันได้'];
const TEASE=['ชาติหน้า…ชื่อของคุณจะถูกเรียกอีกครั้ง โดยคนที่คุณจำไม่ได้','ชาติหน้า…อาวุธเล่มหนึ่งยังรอเจ้าของเดิม','ชาติหน้า…คนที่คุณทิ้งไว้ข้างหลังจะยืนอยู่ฝั่งตรงข้าม','ชาติหน้า…ทุกอย่างเริ่มจากหมู่บ้านเล็กๆ อีกครั้ง','ชาติหน้า…สวรรค์ยังจำหน้าคุณได้'];
let EDD=null;
function edOpen(){const D=EDD;if(!D)return;const el=document.createElement('div');el.id='dhED';
 const sec=(h,L)=>L&&L.length?`<h4>${h}</h4>${L.map(x=>`<p>${E(x)}</p>`).join('')}`:'';
 el.innerHTML=`<div class="edBg"></div><div class="edRoll"><div class="edIn"><h2>${E(D.ttl)}</h2><p class="edSub">จบบริบูรณ์</p>
 ${sec('นำแสดงโดย',[`${D.n} (${D.a} ปี)`])}${sec('ร่วมแสดง',D.cast)}${sec('ภาคทั้งหมด',D.arcs)}${sec('ฉากที่จะไม่มีใครลืม',D.hl)}${sec('ท่าไม้ตาย',D.sig)}
 <h4>เพลงประกอบตอนจบ</h4><p>「${E(D.song)}」</p><p class="edT">${E(D.tease)}</p></div></div><button class="edX" onclick="this.parentNode.remove()">✕ ปิด</button>`;
 document.body.appendChild(el);motif('ed');setTimeout(()=>motif('sad'),4200)}
function edPrep(){try{const d=S._dh||{};const cast=[];try{(S._tmz&&S._tmz.L||[]).forEach(m=>cast.push(`${m.ic} ${m.n} — ${m.r}${m.dead?' (จากไปก่อน)':''}`))}catch(e){}
 try{if(S.spouse&&S.spouse.n)cast.push('💞 '+S.spouse.n+' — คู่ชีวิต');else if(S.sp&&S.sp.n)cast.push('💞 '+S.sp.n+' — คู่ชีวิต')}catch(e){}
 try{(d.log||[]).forEach(x=>{})}catch(e){}
 const arcs=(d.log||[]).map(x=>`ภาค ${x.i+1} ${x.n} · ${x.r}`).concat([`ภาค ${(d.arc|0)+1} ${arcN(d.arc|0)} · ภาคสุดท้าย`]);
 if(d.boss&&d.boss.n)cast.push(`${d.boss.ic||'😈'} ${d.boss.n} — «${d.boss.e}»`);try{if(S._vl&&S._vl.rv)cast.push('🎭 '+S._vl.who+' — ผู้อยู่หลังม่าน')}catch(e){}
 EDD={ttl:d.ttl||title(),n:S.name||'',a:S.age|0,cast:cast.slice(0,8),arcs:arcs.slice(-6),hl:(d.hl||[]).slice(-6),sig:M.sigs().map(a=>'「'+a.n+'」'),song:pk(SONG),tease:pk(TEASE)}}catch(e){console.error('ed',e)}}
function edBtn(){let n=0;const iv=setInterval(()=>{n++;const e=$('end');if(n>60){clearInterval(iv);return}if(!e||!e.classList.contains('on')||!EDD)return;clearInterval(iv);if(e.querySelector('.dhEdB'))return;
 const b=document.createElement('button');b.className='gbtn dhEdB';b.style.cssText='width:100%;margin:8px 0';b.textContent='🎞️ ดูเครดิตตอนจบ · '+EDD.ttl;b.onclick=edOpen;const h=e.querySelector('h2,h3,.endT')||e.firstElementChild;if(h&&h.nextSibling)h.parentNode.insertBefore(b,h.nextSibling);else e.appendChild(b)},500)}
// ---------- เกาะเหตุการณ์ ----------
H.on('life','dh',()=>{try{TR=null;EDD=null;const o=$('dhOP');if(o)o.remove();setTimeout(()=>{try{if(alive())op()}catch(e){}},1300)}catch(e){}});
H.on('year','dh',()=>{try{if(!alive())return;DH();aura();setTimeout(()=>{try{if(busy()||!alive())return;if(arcTick())return;const d=DH();if(d.boss&&!d.boss.mid&&!d.boss.done&&CN()&&(S.age|0)>=12&&Math.random()<.1*M.fq()&&!quiet())mid()}catch(e){console.error('dh year',e)}},1600)}catch(e){}});
H.filter('feed','dh',a=>{try{if(a&&a.cls==='myth'&&S&&S._dh){const t=strip(a.html||'').replace(/\s*\(.*?\)\s*$/,'');if(t.length>10){S._dh.hl.push(t.slice(0,70));if(S._dh.hl.length>14)S._dh.hl.shift()}}}catch(e){}return a});
H.on('death','dh',()=>{try{edPrep();edBtn()}catch(e){}});
M.onRealm((r0,r1)=>{try{if(['xian','god'].includes(M.W())&&r1>=2)setTimeout(()=>tribStart(r1),1200)}catch(e){}});
// ปุ่มเมนูย้ายไปอยู่ในหน้า 🌟 ชีวิตนี้ (w/now.js)
setInterval(()=>{if(!document.hidden)aura()},4000);
window._dh={snd,motif,op,edOpen,edPrep,edShare(){if(EDD&&window._scard)window._scard.ed(EDD)},tap,trSkip,trib:tribStart,arc:arcTick,mid,finale,awake,title,opT(){LSs('murim_dhop',opOn()?0:1);try{toast('🎞️ ฉากเปิดแบบอนิเมะ: '+(opOn()?'เปิด':'ปิด'))}catch(e){}try{closeM()}catch(e){}}};
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#ava.dhAur{box-shadow:0 0 0 2px var(--dhc,#ffd36e),0 0 14px 3px var(--dhc,#ffd36e);border-radius:6px}
#mythCine.mcKdharma .mcBg{background:radial-gradient(ellipse at 50% 70%,rgba(60,40,10,.86),rgba(0,0,0,.96) 75%)}
#mythCine.mcKdharma .mcIc{font-size:min(70vw,60vh);position:absolute;left:50%;top:50%;transform:translate(-50%,-55%);opacity:.18;filter:blur(1px) drop-shadow(0 0 40px #ffcf6a);animation:dhRise 2.6s ease-out both;z-index:0;pointer-events:none}
#mythCine.mcKdharma .mcPre,#mythCine.mcKdharma .mcBig,#mythCine.mcKdharma .mcSub{position:relative;z-index:1}
@keyframes dhRise{from{transform:translate(-50%,-30%) scale(.7);opacity:0}to{transform:translate(-50%,-55%) scale(1);opacity:.32}}
#dhOP{position:fixed;inset:0;z-index:9600;overflow:hidden;cursor:pointer;background:#e9e2cf;animation:mcFadeIn .5s ease-out}
#dhOP.out{animation:mcFadeOut .6s ease-in both}
#dhOP .opSky{position:absolute;inset:0;background:linear-gradient(180deg,#f1ead6 0%,#e4dac0 55%,#cfc3a3 100%)}
#dhOP .opSun{position:absolute;width:34vmin;height:34vmin;border-radius:50%;background:radial-gradient(circle,#d8452f,#b8301f 70%);right:12%;top:12%;opacity:.85;animation:opSun 4.6s ease-out both}
@keyframes opSun{from{transform:translateY(18vh)}to{transform:none}}
#dhOP .opM{position:absolute;left:-10%;right:-10%;bottom:0;height:46%;background:#2b2b2b;clip-path:polygon(0 100%,0 60%,12% 35%,22% 52%,34% 18%,46% 48%,58% 28%,70% 55%,82% 22%,94% 46%,100% 38%,100% 100%);animation:opPan 4.6s linear both}
#dhOP .m1{opacity:.18;bottom:18%;filter:blur(2px)}#dhOP .m2{opacity:.38;bottom:8%;animation-duration:5.5s;transform:scaleX(-1)}#dhOP .m3{opacity:.85;height:30%;animation-duration:6.5s}
@keyframes opPan{from{transform:translateX(4%)}to{transform:translateX(-4%)}}
#dhOP .opP i{position:absolute;top:-5%;width:9px;height:6px;border-radius:50% 0;background:#e07a8c;opacity:.8;animation:opFall 4.6s linear infinite}
#dhOP .opP i:nth-child(1){left:8%;animation-delay:.1s}#dhOP .opP i:nth-child(2){left:18%;animation-delay:1.2s}#dhOP .opP i:nth-child(3){left:30%;animation-delay:.6s}#dhOP .opP i:nth-child(4){left:41%;animation-delay:2s}#dhOP .opP i:nth-child(5){left:52%;animation-delay:.3s}
#dhOP .opP i:nth-child(6){left:63%;animation-delay:1.6s}#dhOP .opP i:nth-child(7){left:72%;animation-delay:.9s}#dhOP .opP i:nth-child(8){left:81%;animation-delay:2.4s}#dhOP .opP i:nth-child(9){left:90%;animation-delay:.4s}#dhOP .opP i:nth-child(10){left:96%;animation-delay:1.9s}
@keyframes opFall{to{transform:translate(-14vw,110vh) rotate(540deg)}}
#dhOP .opT{position:absolute;left:0;right:0;top:30%;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;color:#1b1b1b}
#dhOP .opT small{letter-spacing:1px;font-size:13px;opacity:.7;animation:mcUp .6s ease-out .4s both}
#dhOP .opT b{font-size:clamp(30px,9vw,54px);font-weight:900;line-height:1.2;padding:0 16px;text-shadow:2px 2px 0 rgba(180,40,30,.25);animation:opInk 1.2s cubic-bezier(.2,1,.3,1) .7s both}
#dhOP .opT em{font-style:normal;font-size:15px;padding:4px 14px;border:1.5px solid #b8301f;color:#b8301f;animation:mcUp .6s ease-out 1.6s both}
@keyframes opInk{from{opacity:0;filter:blur(10px);transform:scale(1.25)}to{opacity:1;filter:none;letter-spacing:0}}
#dhOP .opK{position:absolute;bottom:22px;left:0;right:0;text-align:center;font-size:12px;color:#fff;opacity:.6}
#dhED{position:fixed;inset:0;z-index:9600;overflow:hidden;color:#efe6d0;animation:mcFadeIn .6s}
#dhED .edBg{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 20%,#2a1d10,#07070c 70%)}
#dhED .edRoll{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent)}
#dhED .edIn{position:absolute;left:0;right:0;top:100%;text-align:center;padding:0 24px;animation:edRoll 26s linear forwards}
@keyframes edRoll{to{transform:translateY(calc(-100% - 100vh))}}
#dhED h2{font-size:30px;margin:0 0 4px;color:#ffd98a}#dhED .edSub{opacity:.6;letter-spacing:1px;margin:0 0 30px}#dhED h4{margin:26px 0 6px;color:#e0b45a;letter-spacing:.5px;font-size:13px;opacity:.85}
#dhED .edIn p{margin:4px 0;line-height:1.6}#dhED .edT{margin-top:50px!important;font-style:italic;color:#fff;opacity:.9;font-size:17px}
#dhED .edX{position:absolute;top:14px;right:14px;z-index:2;background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:18px;padding:6px 12px}
#modal[data-k="trib"]{background:linear-gradient(180deg,#0d0a1c,#140a24)!important}
#modal[data-k="trib"] .trbW{display:flex;flex-direction:column;gap:6px;position:relative;color:#ece4ff}#modal[data-k="trib"] h3{margin:0;text-align:center}
#modal[data-k="trib"] .trbSky{position:absolute;left:-20px;right:-20px;top:-20px;height:120px;overflow:hidden;pointer-events:none;opacity:.5}
#modal[data-k="trib"] .trbSky i{position:absolute;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,#3b2a66,transparent 70%);animation:trbSw 6s linear infinite}
#modal[data-k="trib"] .trbSky i:nth-child(2){left:40%;animation-duration:8s}#modal[data-k="trib"] .trbSky i:nth-child(3){left:70%;animation-duration:5s}
@keyframes trbSw{to{transform:rotate(360deg) translateX(10px)}}
#modal[data-k="trib"] .trbA{position:relative;height:220px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:radial-gradient(circle at 50% 40%,#2a1d4a,#0b0716 70%);overflow:hidden}
#modal[data-k="trib"] .trbA.fl{animation:trbFl .35s ease-out}@keyframes trbFl{0%{background:#fff}100%{background:radial-gradient(circle at 50% 40%,#2a1d4a,#0b0716 70%)}}
#modal[data-k="trib"] .trbT{position:absolute;width:70px;height:70px;border-radius:50%;border:3px solid #ffe08a;box-shadow:0 0 18px #ffe08a88}
#modal[data-k="trib"] .trbR{position:absolute;width:70px;height:70px;border-radius:50%;border:3px solid #b98cff;opacity:0}
#modal[data-k="trib"] .trbR.go{animation-name:trbShrink;animation-timing-function:linear;animation-fill-mode:forwards}
@keyframes trbShrink{from{transform:scale(3.2);opacity:.2}to{transform:scale(1);opacity:1}}
#modal[data-k="trib"] .trbB{position:absolute;width:60px;height:170px;fill:#f6f0ff;filter:drop-shadow(0 0 10px #b98cff);opacity:0}
#modal[data-k="trib"] .trbB.hit{animation:trbBolt .45s ease-out}@keyframes trbBolt{0%{opacity:1;transform:translateY(-40px)}60%{opacity:1}100%{opacity:0;transform:none}}
#modal[data-k="trib"] .trbS{display:flex;gap:4px;justify-content:center}#modal[data-k="trib"] .trbS span{width:20px;height:8px;border-radius:4px;background:rgba(255,255,255,.15)}
#modal[data-k="trib"] .trbS span.p{background:#ffe08a}#modal[data-k="trib"] .trbS span.g{background:#b98cff}#modal[data-k="trib"] .trbS span.m{background:#ff4d6a}
#modal[data-k="trib"] .trbGo{width:100%;font-size:22px;padding:16px}
@media (prefers-reduced-motion:reduce){#dhOP *,#dhED .edIn{animation-duration:.01s!important}}`;
document.head.appendChild(css);
})()}catch(e){console.error('dh.js',e)}
try{wReady('dh')}catch(e){}
