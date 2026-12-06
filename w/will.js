// ============================================================
// /w/will.js 🔥 ปณิธานยุทธ์ · ✨ เศษความเข้าใจ → ✍️ ท่าไม้ตายของตัวเอง · 🌀 อาณาเขต · 🎬 ฉากตะโกนชื่อท่า (BLOCK 345)
//  แกนกลางของชุด "ลึก+เบียว" — ไฟล์อื่นในชุด (body.js demon.js rank.js evp-slap.js evp-wx.js) ใช้ window._myth จากไฟล์นี้
//  🔥 ปณิธาน (ยุทธภพ/เซียน/เทพ/ผู้ย้อนกาล): อายุ 15+ เลือก 1 ใน 6 วิถี · เลือกตัวเลือกที่ตรงวิถี = ใจมั่นขึ้น · สวนทาง = รอยร้าว
//     ครบ 3 รอย = ใจสั่นคลอน (ยืนยัน/เปลี่ยนวิถี) · 9 ขั้น · ขั้น 6 เปิดอาณาเขต · ขั้น 9 ปณิธานสมบูรณ์
//  ✨ เศษความเข้าใจ (ทุกโลกที่เป็นคน): เหตุการณ์ใหญ่ในชีวิต (บันทึก epic/myth) ที่มีภาพจำ ฝน จันทร์ เลือด ความตาย ฯลฯ → เก็บไว้ ≤12
//  ✍️ ท่าไม้ตาย: ผสมเศษ 2–3 ชิ้น → ตั้งชื่อเบียวอัตโนมัติ/ตั้งเอง → เป็นวิชา (own:1 sig:1 src = ที่มา) ชีวิตละ ≤3 ท่า · ขัดเกลาด้วยเศษใหม่ได้
//     ตายแล้วท่าที่ดีสุดเป็น "ตำราลายมือบรรพชน" LS murim_sigL ให้ชาติหน้าเรียน
//  🎬 _myth.duel(ชื่อ,ความยาก,o) = สู้แบบมีฉาก: ใช้ท่าไม้ตาย/อาณาเขต/กายพิเศษ (body.js) → คืน true/false · ใช้ใน rank.js demon.js body.js evp-slap (fx:'strike')
//  สถานะ: S._wl {p วิถี, v ค่าใจ, cr รอยร้าว, ins[], sig จำนวนท่า, dm ปีที่ใช้อาณาเขตล่าสุด, ask}
// ============================================================
try{(()=>{if(window._myth)return;
const $=id=>document.getElementById(id);
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s)}};
const N=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const strip=t=>String(t||'').replace(/<[^>]+>/g,'');
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const alive=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const busy=()=>{try{return !!(choice._cur||modalOpen)}catch(e){return true}};
// ⚖️ เพดานพลังจากชุดนี้: ผลรวม pw (เปอร์เซ็นต์) ที่ให้ผ่าน _myth.eff ต่อชีวิต ≤ +100% (S._mpw) · ส่วนเกินไม่ให้
const MPW_CAP=1;
const eff=e=>{try{if(e&&e.pw>0&&S){const acc=+S._mpw||0,p=Math.max(0,Math.min(e.pw,MPW_CAP-acc));S._mpw=+(acc+p).toFixed(3);e=Object.assign({},e,{pw:p});if(!p)delete e.pw}return window._story&&window._story.eff?window._story.eff(e):''}catch(x){return''}};
const lg=(h,c)=>{try{log(h,c||'')}catch(e){}};
const isl=(ic,h,t,ms)=>{try{island({big:1,ic,h,t,kind:'rainbow',ms:ms||5000})}catch(e){try{toast(ic+' '+h)}catch(x){}}};
function W(){try{if(!S)return'murim';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.mw){if(S.mw.fan)return'fan';if(S.mw.fog)return'fog';if(S.mw.sky)return'sky';return'mw'}if(S.ch==='soul')return'soul';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'}
const CN=()=>['murim','xian','god'].includes(W());           // โลกแนวจีน (ปณิธาน/อาณาเขต/ทำเนียบ)
const HUM=()=>W()!=='beast';                                  // โลกที่เป็นคน (เศษความเข้าใจ/ท่าไม้ตาย)
const RI=()=>{try{return realmIdx()}catch(e){return 0}};
const RMAX=()=>{try{return Math.max(4,REALMS.length-1)}catch(e){return 9}};
const TOT=()=>{try{return Math.max(1,total())}catch(e){return Math.max(1,(S&&S.power)||1)}};
// ---------- 🎬 ฉากเต็มจอ ----------
let CQ=[],CON=0;
function cine(o){CQ.push(o);if(!CON)cnext()}
// ชีวิตแรก (ยังไม่มีหลุมศพ) ลดความถี่ระบบชุดใหม่ลงครึ่ง ให้คนใหม่จับเรื่องหลักทันก่อน · ตั้งค่าเองเป็น 'ถี่' ไว้ = ไม่ลด
const FQ=()=>{const v=+LSg('murim_evf',1),f=v>0&&v<3?v:1;try{if(f<=1&&!(LSg('murim_graves',[])||[]).length)return f*.5}catch(e){}return f};
const TIP=(k,ic,h,t)=>{try{window._myth.tip&&window._myth.tip(k,ic,h,t)}catch(e){}};
function cnext(){const o=CQ.shift();if(!o){CON=0;return}let cm=LSg('murim_cine','full');if(cm==='full'&&window.liteOn&&liteOn())cm='short';if(cm==='off'){cnext();return}if(cm==='short')o.ms=Math.min(o.ms||3000,1300);CON=1;let el=$('mythCine');if(el)el.remove();el=document.createElement('div');el.id='mythCine';el.className='mcK'+(o.k||'gold');
 el.innerHTML=`<div class="mcBg"></div><div class="mcSl"></div><div class="mcIn"><div class="mcIc">${o.ic||'⚡'}</div>${o.pre?`<div class="mcPre">${E(o.pre)}</div>`:''}<div class="mcBig">${E(o.big||'')}</div>${o.sub?`<div class="mcSub">${o.sub}</div>`:''}</div><div class="mcTap">แตะเพื่อไปต่อ</div>`;
 if(navigator.webdriver&&!window.__noQuiet){el.style.pointerEvents='none';o.ms=Math.min(o.ms||3000,900)}document.body.appendChild(el);try{navigator.vibrate&&navigator.vibrate(o.vib||[30,40,90])}catch(e){}try{window._dh&&window._dh.snd&&window._dh.snd(o.k==='blood'?'gong':o.k==='dom'?'drum':'pluck')}catch(e){}
 let done=0;const fin=()=>{if(done)return;done=1;el.classList.add('mcOut');setTimeout(()=>{el.remove();cnext()},380)};el.onclick=fin;setTimeout(fin,o.ms||3000)}
// ---------- 🔥 ปณิธาน ----------
const PATHS={
 ken:{ic:'🗡️',n:'กระบี่ไร้พ่าย',d:'ไม่ถอยให้ใคร ทุกการประลองคือหินลับคม',k:/ดาบ|กระบี่|ฝึก|ประลอง|ท้า|ดวล|สู้|ลับคม|ไม่ถอย/,a:/หนี|ยอมแพ้|ก้มหัว|ขอชีวิต|ถอย/,dm:'อาณาเขตหมื่นกระบี่',dmx:'กระบี่นับหมื่นเล่มลอยนิ่งกลางอากาศ ปลายทุกเล่มหันไปทางเดียวกัน',col:'#9fd3ff',fx:{pw:.02},fxt:'⚡ พลัง +2%'},
 fire:{ic:'🔥',n:'เพลิงพิโรธ',d:'แค้นต้องชำระ คนที่ทำร้ายเราต้องจ่ายสิบเท่า',k:/แค้น|ล้างแค้น|ตอบโต้|เอาคืน|บุก|โกรธ|เผา|ชำระ/,a:/ให้อภัย|ปล่อยไป|ยอมความ|ลืม/,dm:'แดนเพลิงพิโรธ',dmx:'พื้นดินแตกระแหง ไฟสีเลือดลุกจากรอยแยกทุกทิศ อากาศร้อนจนหายใจไม่ออก',col:'#ff8a5c',fx:{pw:.02,hp:3},fxt:'⚡ +2% · ❤️ +3'},
 mercy:{ic:'🪷',n:'ใจพุทธะ',d:'แข็งแกร่งเพื่อจะได้ไม่ต้องฆ่าใคร',k:/ช่วย|ให้อภัย|รักษา|แบ่ง|ปล่อย|เมตตา|ไว้ชีวิต|ปกป้อง/,a:/ฆ่า|ปล้น|ทรมาน|สังหาร|ลอบ/,dm:'อาณาเขตบัวพันกลีบ',dmx:'ดอกบัวสีทองบานออกใต้เท้า เสียงสวดดังมาจากที่ใดที่หนึ่ง ศัตรูวางอาวุธลงโดยไม่รู้ตัว',col:'#ffd98a',fx:{karma:4,hp:4},fxt:'☯ กรรม +4 · ❤️ +4'},
 slay:{ic:'🩸',n:'วิถีสังหาร',d:'ศัตรูที่ยังหายใจคือภัยในวันหน้า',k:/ฆ่า|สังหาร|ปล้น|ลอบ|ตัดหัว|ล้าง|กวาดล้าง|ไม่ไว้ชีวิต/,a:/ช่วย|ปล่อย|ให้อภัย|ไว้ชีวิต|เมตตา/,dm:'ทุ่งศพไร้เสียง',dmx:'เสียงทุกอย่างหายไป หมอกสีแดงคลุมพื้น ศัตรูได้ยินแค่เสียงหัวใจตัวเองที่เต้นช้าลงเรื่อยๆ',col:'#ff5a6e',fx:{pw:.025,karma:-2},fxt:'⚡ +2.5% · ☯ −2'},
 free:{ic:'🍃',n:'คนพเนจรไร้พันธะ',d:'ไม่มีสำนักใดผูกใจ ไม่มีบัลลังก์ใดน่านั่ง',k:/เดินทาง|ออกเดิน|ปฏิเสธ|อิสระ|ท่อง|พเนจร|จากไป|ไม่รับ/,a:/สาบานรับใช้|เข้าร่วม|รับตำแหน่ง|ยอมรับใช้|ผูกมัด/,dm:'อาณาเขตลมไร้ทิศ',dmx:'ลมพัดมาจากทุกทิศพร้อมกัน ศัตรูมองไม่เห็นว่าคุณอยู่ตรงไหน ทั้งที่คุณยืนอยู่ตรงหน้า',col:'#9be8b4',fx:{pw:.02,cha:2},fxt:'⚡ +2% · 💬 +2'},
 guard:{ic:'🛡️',n:'ผู้พิทักษ์',d:'ตราบใดที่ยังยืนอยู่ จะไม่มีใครแตะคนข้างหลังได้',k:/ปกป้อง|คุ้มกัน|รับแทน|บัง|ครอบครัว|ศิษย์|ลูก|ช่วยชาวบ้าน|เฝ้า/,a:/ทิ้ง|หักหลัง|ปล่อยให้ตาย|หนีเอาตัวรอด/,dm:'กำแพงไร้ทลาย',dmx:'ม่านแสงทรงโดมครอบทุกคนข้างหลังคุณ อาวุธที่ฟันลงมาแตกเป็นผงก่อนถึงตัว',col:'#b9c6ff',fx:{hp:6,fame:4},fxt:'❤️ +6 · ⭐ +4'}};
const STG=[0,8,18,30,44,60,76,92,110,130];const stOf=v=>{let s=0;for(let i=1;i<STG.length;i++)if(v>=STG[i])s=i;return s};
const STN=['ยังไม่ตั้งมั่น','ใจเริ่มมั่น','ใจเป็นหนึ่ง','ใจดั่งหินผา','ใจไม่ไหวติง','ใจทะลวงฟ้า','ใจเปิดอาณาเขต','ใจครองอาณาเขต','ใจเหนือโลกีย์','ปณิธานสมบูรณ์'];
const WL=()=>{if(!S)return{};S._wl=S._wl||{p:'',v:0,cr:0,ins:[],sig:0,dm:-99,ya:-1,yg:0};return S._wl};
function wlGain(n,why){const w=WL();if(!w.p)return;const y=S.age|0;if(w.ya!==y){w.ya=y;w.yg=0}if(w.yg>=10)return;n=Math.min(n,10-w.yg);w.yg+=n;const s0=stOf(w.v);w.v+=n;const s1=stOf(w.v);if(s1>s0)stageUp(s1,why)}
function stageUp(s,why){const w=WL(),P=PATHS[w.p];const t=eff(P.fx);
 cine({ic:P.ic,pre:'ปณิธาน'+P.n,big:STN[s],sub:why?E(why):'',k:'gold',ms:2600});
 lg(`${P.ic} <b>ปณิธาน${P.n}ขั้นที่ ${s}: ${STN[s]}</b>${why?' — '+E(why):''}${t}`,'myth');
 if(s===6)setTimeout(()=>{cine({ic:'🌀',pre:'เปิดอาณาเขต',big:P.dm,sub:E(P.dmx),k:'dom',ms:3600});lg(`🌀 <b>${P.dm}</b> — ${P.dmx} (ใช้ได้เองตอนสู้ในเรื่องสำคัญ ทุก 3 ปี)`,'myth')},400);
 if(s===9){S.fame=(S.fame||0)+300;lg(`🏵️ ใต้หล้าเล่าขานว่ามีคนที่ <b>ปณิธาน${P.n}สมบูรณ์</b> แล้ว (⭐ +300)`,'myth')}}
function crack(why){const w=WL();if(!w.p)return;w.cr=(w.cr||0)+1;w.v=Math.max(0,w.v-3);lg(`💢 ใจสั่นไหว: ${E(why)} สวนทาง<b>ปณิธาน${PATHS[w.p].n}</b> (รอยร้าว ${w.cr}/3)`,'bad');
 if(w.cr>=3)setTimeout(()=>shake(),900)}
function shake(){const w=WL(),P=PATHS[w.p];if(!w.p||w.cr<3||!alive())return;if(busy()){setTimeout(shake,2500);return}
 const others=Object.keys(PATHS).filter(k=>k!==w.p),best=others.sort(()=>Math.random()-.5).slice(0,2);
 choice(`💢 ใจสั่นคลอน`,`คืนนั้นคุณนอนไม่หลับ สิ่งที่ทำมาหลายครั้งหลังสุดไม่ใช่คนที่<b>${P.n}</b>ควรทำ คุณเริ่มไม่แน่ใจว่าเคยเชื่ออะไร`,[
  {_my:1,t:`${P.ic} ยืนยันวิถีเดิม`,s:'ต้องใช้เวลาปิดตัวทบทวน',f(){w.cr=0;const t=eff({hp:-8,pw:-.02});lg(`${P.ic} คุณขังตัวเองในห้องเจ็ดวัน ออกมาพร้อมแววตาที่นิ่งกว่าเดิม รอยร้าวหายไป${t}`,'epic')}},
  ...best.map(k=>({_my:1,t:`${PATHS[k].ic} ยอมรับว่าใจเปลี่ยนไป → ${PATHS[k].n}`,s:'ค่าใจเหลือ 40%',f(){w.p=k;w.v=Math.round(w.v*.4);w.cr=0;lg(`${PATHS[k].ic} คุณไม่ฝืนอีกต่อไป <b>ปณิธาน${PATHS[k].n}</b> คือตัวตนใหม่ (ขั้น ${stOf(w.v)})`,'epic')}}))])}
function askPath(){const w=WL();if(w.p||w.ask||!alive()||busy())return;w.ask=1;TIP('will','🔥','ปณิธาน','เลือกทางที่ตรงวิถีบ่อยๆ ใจจะมั่นขึ้น 9 ขั้น · ขั้น 6 เปิดอาณาเขต · ดูได้ที่ ☰ → 🌟 ชีวิตนี้');
 const ks=Object.keys(PATHS);choice('🔥 สิ่งที่ใจยึดถือ',`อายุ ${S.age} คุณเห็นโลกมามากพอจะรู้ว่าฝีมืออย่างเดียวพาไปได้ไม่สุดทาง ยอดคนทุกคนมี<b>ปณิธาน</b> สิ่งที่ยอมตายเพื่อมัน — ของคุณคืออะไร`,
  ks.map(k=>({_my:1,t:`${PATHS[k].ic} ${PATHS[k].n}`,s:PATHS[k].d,f(){w.p=k;w.v=4;try{window._myth.stat('path',k)}catch(e){}lg(`${PATHS[k].ic} คุณตั้ง<b>ปณิธาน${PATHS[k].n}</b> — "${PATHS[k].d}" (เลือกทางที่ตรงใจ = ใจมั่นขึ้น · สวนทาง = รอยร้าว)`,'epic')}})).concat([{_my:1,t:'🤷 ยังไม่รู้',s:'ถามใหม่อีกไม่กี่ปี',f(){w.ask=0;w.askA=(S.age|0)+3}}]))}
// ---------- ✨ เศษความเข้าใจ ----------
const IMG=[['ฝน',/ฝน|พายุ|ฟ้าร้อง/,'สายฝน','💧'],['จันทร์',/จันทร์|ราตรี|คืนเดือน/,'จันทร์ร้าง','🌙'],['เพลิง',/ไฟ|เพลิง|เผา|ลุกไหม้/,'เพลิงกัลป์','🔥'],['หิมะ',/หิมะ|น้ำแข็ง|หนาว/,'หิมะพันลี้','❄️'],['ลม',/ลม|พายุ|ปลิว/,'ลมไร้เงา','🍃'],
 ['สายฟ้า',/สายฟ้า|ทัณฑ์|อัสนี/,'อัสนีบาต','⚡'],['เลือด',/เลือด|โลหิต|บาดแผล/,'โลหิตนที','🩸'],['ความตาย',/ตาย|ศพ|สิ้นใจ|หลุมศพ/,'ปรโลก','💀'],['รัก',/รัก|แต่งงาน|คนรัก|จูบ|คู่ชีวิต/,'รักร้าง','💞'],['แค้น',/แค้น|ทรยศ|หักหลัง/,'พยาบาท','😤'],
 ['ภูเขา',/ภูเขา|หน้าผา|ยอดเขา/,'ขุนเขา','⛰️'],['ทะเล',/ทะเล|คลื่น|แม่น้ำ|ลำธาร/,'คลื่นคลั่ง','🌊'],['ดาว',/ดาว|ดวงดาว|ฟ้าคืน/,'ดาราพราย','✨'],['ดอกไม้',/ดอก|บุปผา|ใบไม้ร่วง|ซากุระ/,'บุปผาร่วง','🌸'],['เงา',/เงา|มืด|ลับ/,'เงาไร้ร่าง','🌑'],['เด็ก',/ลูก|เด็กน้อย|หลาน/,'วสันต์แรก','🍼']];
function insFrom(h,c){if(!HUM()||!alive())return;const w=WL();if((w.insA|0)>=(S.age|0))return;const t=strip(h);if(t.length<14)return;const m=IMG.filter(x=>x[1].test(t));if(!m.length)return;
 if(Math.random()>(c==='myth'?.55:.25))return;const x=pk(m);w.ins=w.ins||[];if(w.ins.length>=12||w.ins.some(i=>i.k===x[0]&&(S.age|0)-i.a<6))return;
 w.insA=(S.age|0)+1;if(w.ins.length===1)TIP('sig','✍️','ท่าไม้ตาย','มีเศษความเข้าใจ 2 ชิ้นแล้ว ผสมเป็นท่าไม้ตายของตัวเองได้ที่ ☰ → 🌟 ชีวิตนี้');w.ins.push({k:x[0],s:t.replace(/\s*\(.*?\)\s*$/,'').slice(0,46),a:S.age|0,c:c==='myth'?2:1});
 setTimeout(()=>isl(x[3],'ได้เศษความเข้าใจ',`「${x[0]}」 จากเรื่องเมื่ออายุ ${S.age} · ผสมเป็นท่าไม้ตายได้ที่เมนู ✍️`,4500),600)}
// ---------- ✍️ ท่าไม้ตาย ----------
const FORM={murim:['กระบี่','ฝ่ามือ','ดัชนี','หมัด','ก้าวเท้า','ดาบ'],xian:['กระบี่บิน','คาถา','ผนึก','ฝ่ามือ','ดัชนีเทพ'],god:['ฝ่ามือเทพ','กระบี่สวรรค์','วาจาสิทธิ์'],soul:['ทักษะวิญญาณ','วงแหวน','กรงเล็บวิญญาณ'],mw:['หมัด','ท่า','ลูกถีบ','ศอก'],sky:['กระสุนดาว','ดาบแสง','ลำแสง'],fan:['เวท','สกิล','ดาบเวท'],fog:['ปืนพก','ไม้เท้า','คาถาหมอก']};
const MOOD={ken:['ไร้พ่าย','ผ่าฟ้า','หมื่นคม'],fire:['พิโรธ','ชำระแค้น','เผาวิญญาณ'],mercy:['เมตตา','โปรดสัตว์','ไร้ศัตรู'],slay:['สังหาร','ปลิดชีพ','ไร้เสียง'],free:['พเนจร','ไร้พันธะ','ลมพลิ้ว'],guard:['พิทักษ์','บังภัย','ไม่ถอย'],'':['ไร้นาม','ลิขิต','ฝืนฟ้า']};
const VERB=['ร่ำไห้ใต้','ผ่า','กลืน','ฉีก','ลอยเหนือ','หลับใต้','สะท้าน','เย้ยหยัน','ตัด','เรียก'];
function genName(L){const w=WL(),f=pk(FORM[W()]||FORM.murim),m=pk(MOOD[w.p||'']),im=L.map(i=>(IMG.find(x=>x[0]===i.k)||[0,0,i.k])[2]);
 const T=[()=>`${f}${pk(VERB)}${im[0]}`,()=>`${f}${m}${im[0]}`,()=>`${im[0]}${m}${f}`,()=>`${f}${im[0]}${im[1]?'ผสาน'+im[1]:''}`,()=>`${f}${pk(VERB)}${im[0]}${im[1]?' · '+im[1]+m:''}`];let n='';for(let k=0;k<6;k++){n=pk(T)().replace(/\s+/g,' ').trim();if(n.length<=26)break}if(n.length>26)n=T[1]();return n}
function sigPow(L){const w=WL(),st=stOf(w.v),r=Math.min(4,1+Math.floor(st/3)+(L.length>=3?1:0),1+Math.ceil(RI()/2)),base=(typeof ART_TIER!=='undefined'?ART_TIER[r].b:[25,80,220,600,1600][r]);
 const q=L.reduce((a,i)=>a+(i.c||1),0);return{r,b:Math.round(base*(.75+q*.15)*(1+st*.06))}}
let SEL=[],NM='',PH='';
function sigMake(){const w=WL();if(SEL.length<2||(w.sig|0)>=3)return;const L=SEL.map(i=>w.ins[i]).filter(Boolean);if(L.length<2)return;
 const nm=(String(NM||'').replace(/[<>&"'`\\《》\[\]]/g,'').trim().slice(0,30))||PH||genName(L);const p=sigPow(L);
 const tier=(typeof ART_TIER!=='undefined'?ART_TIER[p.r].n:'')+' · ท่าไม้ตาย';
 const a={n:nm,tier,b:p.b,r:p.r,p:.0001,lv:0,own:1,sig:1,src:L.map(i=>i.s),wp:w.p||'',y:S.age|0};
 try{Array.prototype.push.call(S.arts,a)}catch(e){S.arts=(S.arts||[]).concat([a])}
 w.ins=w.ins.filter((x,i)=>!SEL.includes(i));w.sig=(w.sig|0)+1;try{window._myth.stat('sig',w.p||'none')}catch(e){}SEL=[];NM='';PH='';closeM();
 cine({ic:'✍️',pre:'ท่าไม้ตายถือกำเนิด',big:'「'+nm+'」',sub:`จาก ${L.map(i=>'「'+E(i.k)+'」').join(' + ')}`,k:'gold',ms:3200});
 lg(`✍️ คุณนั่งนิ่งทั้งคืน นึกถึง ${L.map(i=>'<i>'+E(i.s)+'</i>').join(' / ')} …แล้วลุกขึ้นปล่อยท่าแรกออกไป ต้นไม้ข้างหน้าขาดเป็นสองท่อน — <b>「${E(nm)}」</b> [${E(tier)}] ท่าที่มีคุณคนเดียวในใต้หล้า`,'myth');
 try{render()}catch(e){}}
function sigRefine(ai,ii){const w=WL(),a=S.arts[ai],i=w.ins[ii];if(!a||!a.sig||!i||(a.rf|0)>=3)return;a.b=Math.round(a.b*1.22);a.rf=(a.rf|0)+1;a.src=(a.src||[]).concat([i.s]).slice(-5);w.ins.splice(ii,1);
 lg(`🔨 ขัดเกลา「${E(a.n)}」ด้วยภาพ「${E(i.k)}」 — ท่าเดิมคมขึ้นอีกขั้น (ขัดเกลา ${a.rf}/3)`,'epic');willOpen('sig')}
const sigs=()=>{try{return(S.arts||[]).filter(a=>a&&a.sig)}catch(e){return[]}};
const best=()=>sigs().sort((x,y)=>y.b-x.b)[0]||null;
// ---------- ⚔️ สู้แบบมีฉาก (ใช้ร่วมทุกไฟล์ในชุด) ----------
// f = ความยาก (1 = พลังเท่าเรา) · o.name ชื่อศัตรู · o.noDom ไม่ใช้อาณาเขต · คืน true/false
function duel(name,f,o){o=o||{};let m=1;const w=WL(),P=PATHS[w.p],y=S.age|0,lines=[];
 const a=best();if(a){m*=1.18+Math.min(.25,(a.rf|0)*.06);lines.push(a)}
 let dom=false;if(!o.noDom&&P&&stOf(w.v)>=6&&y-(w.dm|0)>=3){dom=true;w.dm=y;m*=1.35}
 try{const b=window._myth.bodyM&&window._myth.bodyM();if(b)m*=b}catch(e){}
 for(const fx of (window._myth.duelFx||[])){try{const x=fx(name,o||{},f);if(x&&x>0)m*=x}catch(e){}}
 try{const cw=window._myth.cwM&&window._myth.cwM();if(cw)m*=cw}catch(e){}
 if(dom)cine({ic:'🌀',pre:'อาณาเขต',big:P.dm,sub:E(P.dmx),k:'dom',ms:2600});
 if(a)cine({ic:P?P.ic:'⚡',pre:o.pre||`ต่อหน้า${name||'ศัตรู'}`,big:'「'+a.n+'」',sub:o.sub||'',k:'gold',ms:2400});
 const my=TOT()*m*(.75+Math.random()*.5),en=TOT()*f*(.75+Math.random()*.5);let win=my>=en;
 if(!win&&o.big){for(const sv of (window._myth.saveFx||[])){try{if(sv(name,o)){win=true;break}}catch(e){}}}
 try{window._myth.cwFight&&window._myth.cwFight(win)}catch(e){}
 if(win&&P)wlGain(2,'ชนะ'+(name||''));
 return win}
// ---------- 📜 ตำราลายมือบรรพชน ----------
function legacySave(){try{const L=LSg('murim_sigL',[])||[];const a=best();if(!a||a.lg)return;L.unshift({n:a.n,b:a.b,r:a.r,tier:a.tier,who:S.name||'',w:W(),src:(a.src||[]).slice(0,3),t:Date.now()});LSs('murim_sigL',L.slice(0,6))}catch(e){}}
function legacyOffer(){const L=(LSg('murim_sigL',[])||[]).filter(x=>x&&x.n&&x.who!==S.name);if(!L.length||!HUM())return;const w=WL();if(w.lgO)return;w.lgO=1;const x=pk(L);
 choice('📜 ตำราลายมือที่ไม่รู้ว่าเป็นของใคร',`ในหีบเก่าใต้ศาลเจ้า มีสมุดบางๆ ลายมือหวัดเขียนว่า <b>「${E(x.n)}」</b> ท้ายเล่มลงชื่อ <b>${E(x.who)}</b> คุณไม่รู้จักชื่อนี้ แต่อ่านแล้วเหมือนเคยเขียนมันเอง${x.src&&x.src[0]?`<br><i>"${E(x.src[0])}"</i>`:''}`,[
  {_my:1,t:'📖 ฝึกตามตำรา',s:'ได้ท่านี้ (พลัง 60%)',f(){const a={n:x.n,tier:(x.tier||'')+' · ลายมือบรรพชน',b:Math.round(x.b*.6),r:x.r|0,p:.0001,lv:0,own:1,sig:1,lg:1,src:x.src||[]};try{Array.prototype.push.call(S.arts,a)}catch(e){}lg(`📜 ท่วงท่าไหลออกมาเองโดยไม่ต้องคิด เหมือนร่างกายจำได้ก่อนสมอง — ได้ <b>「${E(x.n)}」</b>`,'myth')}},
  {_my:1,t:'🔥 เผาทิ้ง',s:'ชีวิตนี้ต้องเป็นของตัวเอง',f(){const t=eff({int:3});wlGain(4,'ไม่พึ่งของคนรุ่นก่อน');lg(`🔥 คุณโยนสมุดลงกองไฟ "ท่าของคนอื่น ต่อให้เป็นตัวเองชาติก่อนก็ไม่เอา"${t}`,'epic')}}])}
// ---------- หน้าต่าง ----------
let TAB='will';
function willOpen(tab){if(!S||!alive())return;TAB=tab||TAB;const w=WL(),P=PATHS[w.p],st=stOf(w.v);
 const tabs=CN()?[['will','🔥 ปณิธาน'],['ins','✨ เศษความเข้าใจ'],['sig','✍️ ท่าไม้ตาย']]:[['ins','✨ เศษความเข้าใจ'],['sig','✍️ ท่าไม้ตาย']];if(!tabs.some(t=>t[0]===TAB))TAB=tabs[0][0];let b='';
 if(TAB==='will'){if(!P)b=`<p class="tag2">ยังไม่ได้ตั้งปณิธาน${(S.age|0)<15?' (อายุ 15 ขึ้นไป)':''}</p>${(S.age|0)>=15?'<button class="pbtn" style="width:100%" onclick="closeM();_myth.ask()">🔥 ตั้งปณิธานตอนนี้</button>':''}`;
  else{const nx=STG[Math.min(9,st+1)],pc=st>=9?100:Math.round((w.v-STG[st])/(nx-STG[st])*100);
   b=`<div class="wlH" style="--c:${P.col}"><i>${P.ic}</i><div><b>${P.n}</b><small>"${P.d}"</small></div></div>
   <div class="wlSt"><b>ขั้น ${st}/9 · ${STN[st]}</b><em><u style="width:${pc}%"></u></em><small>เลือกทางที่ตรงวิถี ใจจะมั่นขึ้น (ปีละไม่เกิน 10) · ทุกขั้น ${P.fxt}</small></div>
   <div class="wlCr">${[0,1,2].map(i=>`<span class="${i<w.cr?'on':''}">💢</span>`).join('')}<small>รอยร้าวในใจ ${w.cr|0}/3 · ครบ 3 = ใจสั่นคลอน</small></div>
   <div class="wlDm ${st>=6?'on':''}"><b>🌀 ${P.dm}</b><small>${st>=6?E(P.dmx)+((S.age|0)-(w.dm|0)>=3?' · <b>พร้อมใช้</b>':' · พักอีก '+(3-((S.age|0)-(w.dm|0)))+' ปี'):'ปลดล็อกที่ขั้น 6'}</small></div>`}}
 else if(TAB==='ins'){const L=w.ins||[];b=`<p class="tag2">ภาพจากเรื่องใหญ่ในชีวิตที่ฝังใจ · เลือก 2–3 ชิ้นเพื่อคิดค้นท่าไม้ตาย (ชีวิตละไม่เกิน 3 ท่า · ใช้แล้วหายไป)</p>`+
  (L.length?`<div class="wlIn">${L.map((x,i)=>`<button class="${SEL.includes(i)?'on':''}" onclick="_myth.tog(${i})"><b>${(IMG.find(z=>z[0]===x.k)||[0,0,0,'✨'])[3]} ${E(x.k)}${x.c>1?' ★':''}</b><small>อายุ ${x.a} · ${E(x.s)}</small></button>`).join('')}</div>`:'<p class="tag2" style="text-align:center;padding:10px 0">ยังไม่มี · เรื่องใหญ่ที่มีภาพจำ (ฝน จันทร์ เลือด ความตาย ความรัก ฯลฯ) จะกลายเป็นเศษความเข้าใจ</p>')+
  (SEL.length>=2?`<div class="wlMk"><small>ชื่อที่ระบบคิดให้ (ตั้งเองได้):</small><input id="wlNm" maxlength="30" placeholder="${E(PH||(PH=genName(SEL.map(i=>w.ins[i]))))}" value="${E(NM)}" oninput="_myth.nm(this.value)"><small>พลังประมาณ ${N(sigPow(SEL.map(i=>w.ins[i])).b)} · ${(w.sig|0)>=3?'ชีวิตนี้ครบ 3 ท่าแล้ว':''}</small><button class="pbtn" ${(w.sig|0)>=3?'disabled':''} onclick="_myth.make()">✍️ คิดค้นท่าไม้ตาย</button></div>`:'')}
 else{const L=sigs();b=L.length?L.map(a=>{const ai=S.arts.indexOf(a);return`<div class="wlSg"><b>「${E(a.n)}」</b><small>${E(a.tier)} · พลัง ${N(a.b)}${a.rf?' · ขัดเกลา '+a.rf+'/3':''}</small>${a.src&&a.src.length?`<small class="q">${a.src.slice(0,3).map(s=>'"'+E(s)+'"').join('<br>')}</small>`:''}${(a.rf|0)<3&&(w.ins||[]).length?`<div class="wlRf">${w.ins.slice(0,6).map((x,ii)=>`<button onclick="_myth.ref(${ai},${ii})">🔨 ขัดด้วย「${E(x.k)}」</button>`).join('')}</div>`:''}</div>`}).join(''):'<p class="tag2" style="text-align:center;padding:10px 0">ยังไม่มีท่าไม้ตาย · ไปที่แท็บ ✨ แล้วเลือกเศษความเข้าใจ 2–3 ชิ้น</p>';
  b+=`<p class="tag2">ท่าไม้ตายใช้เองตอนสู้ในเรื่องสำคัญ (ประลองทำเนียบ ศึกเอาคืน ผู้ล่ากาย ฯลฯ) · ตายแล้วท่าที่ดีที่สุดจะกลายเป็นตำราให้ชาติหน้า</p>`}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="wlW"><h3>🔥 ใจและท่าของคุณ</h3><div class="wlTb">${tabs.map(([k,n])=>`<button class="${TAB===k?'on':''}" onclick="_myth.open('${k}')">${n}</button>`).join('')}</div>${b}</div>`,'will')}
// ---------- realm watcher (ไฟล์อื่นฟังได้) ----------
const RW=[];function onRealm(f){RW.push(f)}
// ---------- เกาะเหตุการณ์ ----------
H.on('life','will',()=>{try{SEL=[];NM='';CQ=[];const c=$('mythCine');if(c)c.remove();CON=0;if(S)S._wlR=RI()}catch(e){}});
H.on('year','will',()=>{try{if(!alive())return;const w=WL(),a=S.age|0;
 try{S.edf=S.edf||{};S.edf['wk_'+W()]=1}catch(e){}
 const r=RI();if(S._wlR==null)S._wlR=r;if(r>S._wlR){const r0=S._wlR;S._wlR=r;for(const f of RW){try{f(r0,r)}catch(e){console.error('realm hook',e)}}if(w.p)wlGain(4,'ทะลวงขั้น')}
 if(CN()&&!w.p&&!w.ask&&a>=15&&(!w.askA||a>=w.askA)&&Math.random()<.35)setTimeout(()=>{if(!busy())askPath();else w.ask=0},1400);
 if(w.p&&a%4===0)wlGain(1,'');
 if(a>=12&&!w.lgO&&Math.random()<.05*FQ())setTimeout(()=>{if(!busy())legacyOffer()},1800)}catch(e){console.error('will year',e)}});
H.on('picked','will',({title,opt})=>{try{if(!alive()||!opt||opt._my)return;const w=WL();if(!w.p)return;const P=PATHS[w.p],t=strip((opt&&(opt.t||opt.s||''))+' '+(opt&&opt.s||''));
 if(P.a.test(t)&&!P.k.test(t))crack('「'+strip(opt.t||'').slice(0,30)+'」');else if(P.k.test(t))wlGain(R(2,4),'')}catch(e){}});
H.filter('feed','will',a=>{try{if(a&&/epic|myth/.test(a.cls||''))insFrom(a.html||'',a.cls)}catch(e){}return a});
H.on('death','will',()=>{try{legacySave()}catch(e){}});
// ปุ่มเมนูย้ายไปอยู่ในหน้า 🌟 ชีวิตนี้ (w/now.js)
// ให้ evd.js คิดโอกาสชนะของเส้นเรื่องเอาคืน (grow) รวมท่าไม้ตาย/อาณาเขต
try{if(window._story)window._story.grow=()=>{let g=0;if(best())g+=.06;const w=WL();if(w.p&&stOf(w.v)>=6)g+=.08;try{if(window._myth.bodyM&&window._myth.bodyM()>1)g+=.06}catch(e){}return g}}catch(e){}
(window._evfx=window._evfx||{}).strike=(ctx,o)=>{const a=best(),w=WL(),P=PATHS[w.p];if(ctx&&ctx.ok===0)return;
 if(P&&stOf(w.v)>=6&&(S.age|0)-(w.dm|0)>=3){w.dm=S.age|0;cine({ic:'🌀',pre:'อาณาเขต',big:P.dm,sub:E(P.dmx),k:'dom',ms:2600})}
 cine({ic:P?P.ic:'⚡',pre:'ต่อหน้าทุกคนที่เคยหัวเราะเยาะ',big:a?'「'+a.n+'」':'ชั่วพริบตาเดียว',sub:a?'':'ไม่มีใครเห็นทันว่าคุณขยับ',k:'gold',ms:2600});if(w.p)wlGain(3,'ตอบแทนคำดูถูก')};
(window._evfx).hum=()=>{try{S._hum=(S._hum|0)+1}catch(e){}};
window._myth={W,CN,HUM,cine,duel,wl:WL,stOf,PATHS,best,sigs,onRealm,ask:askPath,open:willOpen,gain:wlGain,crack,eff,lg,isl,busy,alive,TOT,RI,RMAX,E,N,R,pk,strip,LSg,LSs,
 tog(i){PH='';const k=SEL.indexOf(i);if(k>=0)SEL.splice(k,1);else if(SEL.length<3)SEL.push(i);willOpen('ins')},nm(v){NM=v},make:sigMake,ref:sigRefine,_legacy:legacyOffer};
window.willOpen=willOpen;
window._myth.fq=FQ;
window._myth.stat=(e,k)=>{try{if(typeof onlineOK!=='undefined'&&onlineOK)api('mys',{e,k:k||''}).catch(()=>{})}catch(x){}};
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#mythCine{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;animation:mcFadeIn .25s ease-out}
#mythCine .mcBg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(40,24,6,.9),rgba(0,0,0,.96) 70%)}
#mythCine.mcKdom .mcBg{background:radial-gradient(circle at 50% 50%,rgba(40,10,60,.85),rgba(0,0,0,.95) 70%)}
#mythCine.mcKblood .mcBg{background:radial-gradient(ellipse at 50% 50%,rgba(70,0,10,.86),rgba(0,0,0,.95) 70%)}
#mythCine .mcSl{position:absolute;left:-20%;right:-20%;top:50%;height:2px;background:linear-gradient(90deg,transparent,#ffe7a8,transparent);transform:rotate(-8deg);animation:mcSlash .55s ease-out .15s both;box-shadow:0 0 18px #ffd36e}
#mythCine.mcKdom .mcSl{background:linear-gradient(90deg,transparent,#d9a8ff,transparent);box-shadow:0 0 22px #b06dff;height:3px}
#mythCine.mcKblood .mcSl{background:linear-gradient(90deg,transparent,#ff6b7a,transparent);box-shadow:0 0 22px #ff2a44}
#mythCine .mcIn{position:relative;text-align:center;padding:20px;max-width:560px;display:flex;flex-direction:column;gap:6px;align-items:center}
#mythCine .mcIc{font-size:54px;animation:mcPop .5s cubic-bezier(.2,1.6,.4,1) both;filter:drop-shadow(0 0 16px rgba(255,210,120,.6))}
#mythCine .mcPre{color:#e9d9b0;opacity:.8;letter-spacing:2px;font-size:14px;animation:mcUp .4s ease-out .1s both}
#mythCine .mcBig{font-size:clamp(26px,8vw,44px);font-weight:900;line-height:1.25;color:#fff3cf;text-shadow:0 0 18px #ffb347,0 0 40px #ff8a00,0 3px 0 #5a3000;animation:mcZoom .6s cubic-bezier(.15,1.4,.4,1) .2s both}
#mythCine.mcKdom .mcBig{color:#f3e6ff;text-shadow:0 0 18px #b06dff,0 0 44px #7a2cff,0 3px 0 #2a0050}
#mythCine.mcKblood .mcBig{color:#ffe1e4;text-shadow:0 0 18px #ff3b52,0 0 44px #c4001b,0 3px 0 #3a0008}
#mythCine .mcSub{color:#ddd;font-size:15px;line-height:1.55;max-width:420px;animation:mcUp .5s ease-out .55s both}
#mythCine .mcTap{position:absolute;bottom:26px;left:0;right:0;text-align:center;color:#fff;opacity:.45;font-size:12px}
#mythCine.mcOut{animation:mcFadeOut .38s ease-in both}
@keyframes mcFadeIn{from{opacity:0}to{opacity:1}}@keyframes mcFadeOut{to{opacity:0;transform:scale(1.04)}}
@keyframes mcSlash{from{transform:rotate(-8deg) scaleX(0)}to{transform:rotate(-8deg) scaleX(1)}}
@keyframes mcPop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}@keyframes mcUp{from{transform:translateY(10px);opacity:0}to{transform:none;opacity:1}}
@keyframes mcZoom{from{transform:scale(2.2);opacity:0;letter-spacing:12px}to{transform:scale(1);opacity:1;letter-spacing:0}}
@media (prefers-reduced-motion:reduce){#mythCine *{animation:none!important}}
#modal[data-k="will"] .wlW{display:flex;flex-direction:column;gap:8px}#modal[data-k="will"] h3{margin:0;padding-right:30px}
#modal[data-k="will"] .wlTb{display:flex;gap:4px;overflow-x:auto}#modal[data-k="will"] .wlTb button{flex:0 0 auto;padding:6px 10px;border-radius:16px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font-size:.85em}
#modal[data-k="will"] .wlTb button.on{background:#e9b949;color:#221;border-color:#e9b949;font-weight:700}
#modal[data-k="will"] .wlH{display:flex;gap:10px;align-items:center;padding:10px;border-radius:12px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 22%,transparent),rgba(255,255,255,.03));border:1px solid color-mix(in srgb,var(--c) 50%,transparent)}
#modal[data-k="will"] .wlH>i{font-style:normal;font-size:34px}#modal[data-k="will"] .wlH b{display:block;font-size:1.15em}#modal[data-k="will"] .wlH small{opacity:.75;font-style:italic}
#modal[data-k="will"] .wlSt em{display:block;height:8px;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden;margin:5px 0}#modal[data-k="will"] .wlSt u{display:block;height:100%;background:linear-gradient(90deg,#e9b949,#ff9a3c)}
#modal[data-k="will"] .wlSt small,#modal[data-k="will"] .wlCr small,#modal[data-k="will"] .wlDm small{display:block;opacity:.72;font-size:.8em}
#modal[data-k="will"] .wlCr span{opacity:.2;font-size:18px;margin-right:3px}#modal[data-k="will"] .wlCr span.on{opacity:1}
#modal[data-k="will"] .wlDm{padding:8px;border-radius:10px;background:rgba(255,255,255,.04);opacity:.5}#modal[data-k="will"] .wlDm.on{opacity:1;background:linear-gradient(90deg,#7a2cff22,rgba(255,255,255,.03));border:1px solid #b06dff55}
#modal[data-k="will"] .wlIn{display:grid;grid-template-columns:1fr 1fr;gap:5px}#modal[data-k="will"] .wlIn button{text-align:left;padding:7px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;min-height:0}
#modal[data-k="will"] .wlIn button.on{border-color:#e9b949;background:#e9b94926}#modal[data-k="will"] .wlIn b{display:block;font-size:.9em}#modal[data-k="will"] .wlIn small{display:block;opacity:.7;font-size:.72em;line-height:1.35}
#modal[data-k="will"] .wlMk{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:10px;background:#e9b94914;border:1px dashed #e9b94966}#modal[data-k="will"] .wlMk input{padding:7px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.25);color:inherit;font:inherit}
#modal[data-k="will"] .wlMk small{opacity:.7;font-size:.78em}
#modal[data-k="will"] .wlSg{padding:8px;border-radius:10px;background:rgba(255,255,255,.05)}#modal[data-k="will"] .wlSg>b{display:block;color:#ffd98a}#modal[data-k="will"] .wlSg small{display:block;opacity:.72;font-size:.8em}
#modal[data-k="will"] .wlSg .q{font-style:italic;margin-top:3px}#modal[data-k="will"] .wlRf{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}#modal[data-k="will"] .wlRf button{padding:4px 8px;font-size:.78em;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;min-height:0}`;
document.head.appendChild(css);
})()}catch(e){console.error('will.js',e)}
try{wReady('will')}catch(e){}
