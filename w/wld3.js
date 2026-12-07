// ============================================================
// /w/wld3.js 🌐 ฟีเจอร์แนวมังฮัว/มังฮวา/นิยาย ชุด 3 (โหลดต่อจาก hrt.js · BLOCK 362)
//  🌐 ทุกโลก: 📟 ระบบมีวาระ (อัปเกรด S.sys) · 😈 คู่ปรับจำได้ (อัปเกรด S.nem: แผลเป็น ฉายา จำท่า ไว้ชีวิต) · 🎭 สองตัวตน
//  ⚔️ ยุทธภพ: 🏯 ศิษย์มีชื่อ (อัปเกรด S.ownSect: อัจฉริยะ/ไส้ศึก) · 🏆 ทำเนียบสิบยอดฝีมือ · 🔥 ธาตุไฟเข้าแทรก (มินิเกมเส้นลมปราณ)
//  ☁️ เซียน: ⚡ เมฆทัณฑ์ (มินิเกมหลบสายฟ้า → S.tribPrep) · 🗺️ ดินแดนลับ (แผนที่เลือกทาง) · 🔨 โรงประมูล (อ่านใจคู่แข่ง)
//  🐾 สัตว์อสูร: 🧬 ร่างแตกกิ่ง (อ่าน S._bw) · 🗺️ ศึกอาณาเขต (มินิเกมยึดพื้นที่)
//  🏙️ ยุคปัจจุบัน: 🎴 จับใบดำใบแดงเอง (อัปเกรดเหตุการณ์เดิม) · 🔥 ทัวร์ลง · 📱 ไลฟ์ขายของ · 🔢 เลขเด็ดจากความฝัน
//  🌠 ทะลุฟ้าดารา: 🤖 AI ขอหนี (อัปเกรด S.ai · ข้ามชาติ) · 🦾 ซิงก์เมคา · 👽 ภาษาต่างดาว
//  🌉 ม่านหมอก: ⚖️ ชี้ข้อขัดแย้ง · ✉️ จดหมายจากฆาตกร
//  👻 ผีไทย: 🩸 ผีตามออกมา (แผลผีมีผลจริง · หมอผีจริง/ปลอม · กุมารทอง)
//  สถานะ S._w3
// ============================================================
try{(()=>{
const H=window._hrt;if(!H){console.warn('wld3: ต้องโหลด hrt ก่อน');return}
const wk=H.wk;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p,shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const E=s=>{try{return esc(String(s))}catch(e){return String(s)}};
const W=()=>{if(!S._w3)S._w3={y:-1};return S._w3};
const AU=()=>{try{return !!auto}catch(e){return false}};
const say=(t,k)=>{try{log(t,k||'')}catch(e){}};const key=t=>{try{keyAdd(t)}catch(e){}};
const fx=o=>{try{if(o.joy)S.happy=Math.max(0,Math.min(100,(+S.happy||50)+o.joy));if(o.hp){S.maxHp=Math.max(10,(+S.maxHp||100)+(o.hp>0?o.hp:0));S.hp=Math.min(S.maxHp,Math.max(1,(+S.hp||1)+o.hp))}if(o.mon)S.money=Math.max(0,(+S.money||0)+o.mon);if(o.karma)S.karma=(+S.karma||0)+o.karma;if(o.fame)S.fame=(+S.fame||0)+o.fame;if(o.life)S.lifespan=(+S.lifespan||60)+o.life;if(o.pow)S.power=(+S.power||0)+o.pow;if(o.int)S.int=(+S.int||0)+o.int}catch(e){}};
const pp=f=>Math.max(1,Math.round((+S.power||10)*f));
const mm=f=>Math.max(50,Math.round(Math.max(+S.money||0,2000)*f));
const MN=v=>{try{return money(v)}catch(e){return String(v)}};
const NM=g=>{try{return anyName(g||rp(['ชาย','หญิง']))}catch(e){return rp(['หลินเฟิง','ซูเหยา','เฉินมู่','ไป่หลิง'])}};
const TH=()=>rp(['พี่ต้น','น้องฝ้าย','เจ๊หน่อย','ไอ้บอล','พี่แบงค์','น้องมุก','ลุงชาญ','ป้าแดง']);
const busy=()=>{try{return !S||!S.alive||!!choice._cur||!!modalOpen||!!document.getElementById('ghr')||!!document.getElementById('hrtOv')||!!document.querySelector('.kfx')}catch(e){return true}};
const ovE=()=>document.getElementById('hrtOv');
const ov=h=>{let o=ovE();if(!o){o=document.createElement('div');o.id='hrtOv';document.body.appendChild(o)}o.innerHTML=`<div class="hB">${h}</div>`;o.scrollTop=0;return o};
const ovX=()=>{const o=ovE();if(o)o.remove();try{render()}catch(e){}};
const done=(ok,t,cb)=>{ov(`<div class="hRes ${ok?'ok':'bad'}">${t}</div><button class="hO" id="w3Ok">ไปต่อ</button>`);document.getElementById('w3Ok').onclick=()=>{ovX();cb&&setTimeout(()=>cb(ok),150)}};
const $$=s=>[...document.querySelectorAll('#hrtOv '+s)];
const sx=k=>{try{sfx(k)}catch(e){}};
const later=f=>setTimeout(()=>{try{f()}catch(e){console.error('wld3',e)}},260);
const isMan=()=>!S.beastMode||!!(S.beastMode&&S.beastMode.human);
const CSS=`#hrtOv .w3g{display:grid;gap:8px}#hrtOv .w3c{padding:12px 6px;border-radius:12px;border:1px solid #ffffff24;background:#ffffff0a;color:inherit;font:inherit;font-size:20px;text-align:center;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#hrtOv .w3c.on{background:#e8b54a55;border-color:#e8b54a}#hrtOv .w3c.bad{background:#c0392b55;border-color:#ff7b6b}#hrtOv .w3c.me{background:#2e86de55;border-color:#6ab0ff}#hrtOv .w3c.fo{background:#8e44ad55;border-color:#c39bd3}
#hrtOv .w3c:disabled{opacity:.45}#hrtOv .w3q{padding:12px 14px;border-radius:12px;background:#ffffff10;border-left:3px solid #e8b54a;margin:8px 0;font-size:15px;line-height:1.6}
#hrtOv .w3t{height:6px;border-radius:3px;background:#ffffff14;overflow:hidden;margin:8px 0}#hrtOv .w3t i{display:block;height:100%;background:#e8b54a;width:100%;transition:width linear}
#hrtOv .w3sm{font-size:12.5px;opacity:.7}#hrtOv .w3row{display:flex;gap:8px;flex-wrap:wrap}#hrtOv .w3row .hO{flex:1;min-width:30%;text-align:center}`;
try{if(!document.getElementById('w3css')){const st=document.createElement('style');st.id='w3css';st.textContent=CSS;document.head.appendChild(st)}}catch(e){}
// แถบเวลาถอยหลัง
const timer=(ms,onEnd0)=>{const b=document.querySelector('#hrtOv .w3t i');const onEnd=()=>{if(b&&!b.isConnected)return;onEnd0()};if(b){b.style.transition='none';b.style.width='100%';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.transition=`width ${ms}ms linear`;b.style.width='0%'}))}return setTimeout(onEnd,ms)};

// ============================================================
// 🎮 มินิเกมกลาง
// ============================================================
// ดวลอ่านท่า: บุก ชนะ หลอก · หลอก ชนะ รับ · รับ ชนะ บุก
const MV={atk:'⚔️ บุกตรง',fei:'🌀 หลอกล่อ',grd:'🛡️ ตั้งรับ'},BEAT={atk:'fei',fei:'grd',grd:'atk'},CTR={atk:'grd',fei:'atk',grd:'fei'};
const TELLS={atk:['ปลายเท้าชี้มาที่คุณตรงๆ','กำด้ามแน่นจนข้อนิ้วขาว','ลมหายใจสั้นลง'],fei:['สายตามองไหล่ซ้ายของคุณ แต่ตัวเอียงขวา','ยิ้มมุมปาก','ขยับมือช้ากว่าปกติ'],grd:['ถอยครึ่งก้าว','ลดจุดศูนย์ถ่วงต่ำ','ไม่ละสายตาจากมือคุณ']};
function rpsDuel(o,cb){if(AU())return cb({w:P(.5)?2:1,mv:{}});let r=0,w=0,l=0;const N=o.n||3,mem=o.mem||{},mine={};
 const step=()=>{if(w>N/2||l>N/2||r>=N)return done(w>l,w>l?(o.win||'คุณชนะ'):(o.lose||'คุณแพ้'),()=>cb({w,l,mv:mine}));
  // คู่ต่อสู้ที่จำได้: เลือกท่าแก้ทางท่าที่คุณใช้บ่อยสุด
  let f;const top=Object.keys(mem).sort((a,b)=>(mem[b]|0)-(mem[a]|0))[0];if(top&&(mem[top]|0)>=2&&P(o.adapt||.55))f=CTR[top];else if(o.bias&&P(.5))f=o.bias;else f=rp(Object.keys(MV));
  const lie=o.lie&&P(o.lie),tk=lie?rp(Object.keys(MV).filter(k=>k!==f)):f;
  ov(`<h2>${o.t} · ยก ${r+1}</h2><div class="hx">${o.foe||'คู่ต่อสู้'} <b>${rp(TELLS[tk])}</b>${o.note?`<br><span class="hs">${o.note}</span>`:''}<br><span class="hs">บุกตรง ชนะ หลอกล่อ · หลอกล่อ ชนะ ตั้งรับ · ตั้งรับ ชนะ บุกตรง</span></div>${Object.keys(MV).map(k=>`<button class="hO" data-m="${k}">${MV[k]}</button>`).join('')}<div class="hs">ชนะ ${w} · แพ้ ${l}</div>`);
  $$('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;mine[m]=(mine[m]|0)+1;r++;if(BEAT[m]===f){w++;sx('good')}else if(BEAT[f]===m){l++;sx('bad')}
   ov(`<div class="hx" style="text-align:center;font-size:18px;margin-top:30px">คุณ ${MV[m]} · อีกฝ่าย ${MV[f]}<br><b>${BEAT[m]===f?'✅ เข้าเป้า':BEAT[f]===m?'❌ โดนสวน':'➖ ปะทะเสมอ'}</b>${lie&&tk!==f?'<br><span class="hs">ท่าทางเมื่อกี้คือการหลอก</span>':''}</div>`);setTimeout(step,900)})};step()}
// เส้นลมปราณ: จำลำดับจุดที่สว่างแล้วกดตาม
function meridian(t,cb){if(AU())return cb(rnd(0,2));const L=5,seq=[];while(seq.length<L){const n=rnd(0,8);if(seq[seq.length-1]!==n)seq.push(n)}let k=0,miss=0,lock=1;
 const pts=['百会','膻中','气海','命门','涌泉','劳宫','风池','神阙','丹田'];
 ov(`<h2>${t}</h2><div class="hx">ปราณวิ่งผิดทาง จำลำดับจุดที่สว่างขึ้น แล้วกดไล่ตามเพื่อดึงปราณกลับเข้าเส้น · พลาดได้ 1 ครั้ง</div><div class="w3g" style="grid-template-columns:repeat(3,1fr)">${pts.map((p,i)=>`<button class="w3c" data-p="${i}">${p}</button>`).join('')}</div><div class="hs" id="w3S" style="text-align:center;margin-top:8px">ดูให้ดี…</div>`);
 const B=$$('[data-p]'),s=document.getElementById('w3S');let i=0;
 const show=()=>{if(i>=seq.length){lock=0;s.textContent='กดตามลำดับ';return}const b=B[seq[i]];b.classList.add('on');setTimeout(()=>{b.classList.remove('on');i++;setTimeout(show,180)},520)};setTimeout(show,700);
 B.forEach(b=>b.onclick=()=>{if(lock)return;const p=+b.dataset.p;if(p===seq[k]){b.classList.add('on');setTimeout(()=>b.classList.remove('on'),200);k++;sx('click');if(k>=L){lock=1;const sc=miss?1:2;done(true,sc===2?'ปราณไหลกลับเข้าเส้นทั้งหมด ร่างกายเบาเหมือนขนนก':'ปราณกลับเข้าเส้น แต่มีจุดหนึ่งยังร้อนอยู่',()=>cb(sc))}}
  else{miss++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),300);sx('bad');if(miss>1){lock=1;done(false,'ปราณระเบิดออกจากจุดที่กดผิด เลือดพุ่งออกจากปาก',()=>cb(0))}}})}
// เมฆทัณฑ์: 3 ช่อง ช่องที่จะโดนฟ้าผ่ากะพริบ ต้องย้ายไปช่องปลอดภัยให้ทัน
function bolts(n,ms,cb){if(AU())return cb(rnd(Math.floor(n/3),n));let k=0,hit=0,pos=1,tm=0,on=0;
 ov(`<h2>⚡ เมฆทัณฑ์</h2><div class="hx">ช่องที่สายฟ้าจะลงจะกะพริบแดง <b>แตะช่องที่ปลอดภัย</b> ให้ทันก่อนฟ้าผ่า</div><div class="w3t"><i></i></div><div class="w3g" style="grid-template-columns:repeat(3,1fr)">${[0,1,2].map(i=>`<button class="w3c" data-l="${i}" style="height:120px">${i===1?'🧘':''}</button>`).join('')}</div><div class="hs" id="w3S" style="text-align:center;margin-top:8px">สายฟ้า 0/${n}</div>`);
 const B=$$('[data-l]'),s=document.getElementById('w3S');
 const draw=()=>B.forEach((b,i)=>b.textContent=i===pos?'🧘':'');
 B.forEach(b=>b.onclick=()=>{if(!on)return;pos=+b.dataset.l;draw()});
 const round=()=>{if(k>=n)return done(hit<=Math.floor(n/3),hit===0?'สายฟ้าทั้งเก้าผ่านไปโดยไม่แตะชายเสื้อ ฟ้าเงียบไปเหมือนยอมรับ':hit<=Math.floor(n/3)?`โดนไป ${hit} สาย ร่างไหม้เกรียมแต่ยังยืนอยู่`:`โดนไป ${hit} สาย คุณทรุดลงกลางลาน`,()=>cb(n-hit));
  const safe=rnd(0,2);B.forEach((b,i)=>{b.classList.remove('bad','on');if(i!==safe)b.classList.add('bad')});on=1;const t=Math.max(520,ms-k*55);
  tm=timer(t,()=>{on=0;B.forEach((b,i)=>{b.classList.remove('bad');if(i!==safe){b.textContent=i===pos?'💥':'⚡'}});if(pos!==safe){hit++;sx('bad')}else sx('good');k++;s.textContent=`สายฟ้า ${k}/${n} · โดน ${hit}`;setTimeout(()=>{draw();round()},450)})};setTimeout(round,800)}

// ============================================================
// 📟 ระบบมีวาระ (อัปเกรด S.sys ที่มีอยู่)
// ============================================================
const SYSW={past:{n:'ตัวคุณจากชาติก่อน',c1:'ข้อความแจ้งเตือนสะกดชื่อเล่นที่แม่เรียกคุณตอนเด็กผิดไปตัวเดียว',c2:'ระบบรู้ว่าคุณกลัวที่มืด ทั้งที่คุณไม่เคยบอกใคร'},
 demon:{n:'มารที่ถูกผนึก',c1:'ทุกครั้งที่ภารกิจสำเร็จ แผ่นดินใต้เท้าอุ่นขึ้นนิดหนึ่ง',c2:'ระบบไม่เคยให้ภารกิจตอนกลางวันในวัด'},
 author:{n:'คนเขียนนิยายที่อยากได้ตอนจบดราม่า',c1:'ภารกิจมักมาตอนที่ชีวิตคุณเรียบเกินไป',c2:'ระบบใช้คำว่า "ตอนต่อไป" แทนคำว่า "พรุ่งนี้"'}};
const sysTick=()=>{const s=S.sys;if(!s||!isMan())return false;const d=W();if(d.sa&&d.sa.end)return false;
 if(!d.sa){if((s.lv|0)<3||S.age<16||!P(.09))return false;const who=rp(Object.keys(SYSW));d.sa={who,st:1,ny:S.age+rnd(2,4),no:0,yes:0};const v=SYSW[who];
  choice('📟 ภารกิจพิเศษ',`หน้าต่างระบบเปิดขึ้นเป็นสีแดงครั้งแรก<br><b>[ภารกิจพิเศษ] ขโมยของสำคัญจากคนที่เคยช่วยเหลือคุณ</b><br>รางวัล: เลื่อนระดับทันที<br><br><span class="hs">${v.c1}</span>`,[
   {t:'✅ รับภารกิจ',s:'ได้พลัง · กรรมลด',f(){d.sa.yes++;fx({pow:pp(.08),karma:-12});say('📟 คุณทำภารกิจสำเร็จ คนที่เคยช่วยคุณยังไม่รู้ว่าใครทำ ระบบส่งเสียงติ๊งที่ฟังดูพอใจเกินไป','bad')}},
   {t:'❌ ปฏิเสธ',s:'ระบบลงโทษ',f(){d.sa.no++;fx({hp:-20});say('📟 [ปฏิเสธภารกิจ] เจ็บแปลบเหมือนถูกเข็มแทงทั่วตัวสามวัน แต่คุณยังมองหน้าคนคนนั้นได้','')}}]);return true}
 const a=d.sa,v=SYSW[a.who];if(S.age<a.ny)return false;
 if(a.st===1){a.st=2;a.ny=S.age+rnd(2,5);choice('📟 ภารกิจพิเศษ 2',`<b>[ภารกิจพิเศษ] ทิ้งคนที่บาดเจ็บข้างทางไว้ แล้วเดินต่อโดยไม่หันกลับ</b><br>รางวัล: ทักษะใหม่ ×2<br><br><span class="hs">${v.c2}</span>`,[
   {t:'✅ ทำตาม',s:'ได้ทักษะ · กรรมลดมาก',f(){a.yes++;fx({pow:pp(.1),int:4,karma:-20});say('📟 คุณเดินผ่านไป เสียงขอความช่วยเหลือเบาลงทีละก้าว ระบบส่งรางวัลมาก่อนที่เสียงนั้นจะเงียบสนิท','bad')}},
   {t:'❌ ช่วยคนเจ็บ',s:'ระบบลงโทษหนักขึ้น',f(){a.no++;fx({hp:-35,karma:10});say('📟 [ปฏิเสธภารกิจครั้งที่สอง] หน้าต่างระบบกะพริบสีดำอยู่นานจนคุณคิดว่ามันพังไปแล้ว','')}},
   {t:'🔍 ถามระบบว่า "แกเป็นใคร"',s:'',f(){a.ask=1;say(`📟 ระบบเงียบไปสามวินาที แล้วตอบว่า [ไม่มีสิทธิ์เข้าถึงข้อมูล] … แต่ตัวอักษรสั่นนิดหนึ่ง`,'')}}]);return true}
 if(a.st===2){a.st=3;const opts=Object.keys(SYSW).map(k=>({t:`🎯 "แกคือ${SYSW[k].n}"`,s:'',f(){const ok=k===a.who;a.guess=ok;
   if(ok){choice(`📟 ระบบหยุดนิ่ง`,`ตัวอักษรบนหน้าต่างละลายลงเหมือนน้ำตา<br><b>[…เดาถูก]</b><br>ตอนนี้คุณเป็นฝ่ายมีไพ่ในมือ`,[
     {t:'🤝 ต่อรอง: อยู่ต่อได้ แต่ห้ามสั่งอีก',s:'เก็บพลังระบบไว้ · ไม่มีภารกิจบาป',f(){a.end='deal';fx({pow:pp(.1),karma:10});key(`ต่อรองกับระบบที่แท้คือ${SYSW[k].n}`);say(`📟 <b>ระบบยอมเป็นแค่ผู้ช่วย</b> — ${SYSW[k].n} ที่เคยสั่งคุณ ตอนนี้แค่บอกสภาพอากาศกับจุดอ่อนของศัตรู`,'myth')}},
     {t:'💥 ลบระบบทิ้ง',s:'อิสระ · เสียพลังบางส่วน',f(){a.end='free';fx({pow:-pp(.1),karma:25,life:8,joy:15});try{S.sys=null}catch(e){}key('ลบระบบทิ้งด้วยมือตัวเอง');say(`📟 <b>[ระบบถูกถอนการติดตั้ง]</b> คืนแรกในรอบหลายปีที่ไม่มีเสียงติ๊งในหัว คุณหลับยาวจนเช้า`,'myth')}},
     ...(a.who==='past'?[{t:'🫂 ให้อภัยตัวเองในชาติก่อน',s:'',f(){a.end='past';fx({joy:25,karma:15,life:5});key('ให้อภัยตัวเองในชาติก่อน');say('📟 หน้าต่างระบบเขียนคำสุดท้าย <b>[ขอบคุณที่ไม่เป็นแบบฉัน]</b> แล้วหายไปพร้อมความรู้สึกเหมือนมีคนตบไหล่','myth')}}]:[])])}
   else{a.end='wrong';fx({hp:-25,karma:-5});say(`📟 <b>[ผิด]</b> ระบบหัวเราะเป็นตัวอักษรเต็มจอ แล้วล็อกภารกิจพิเศษไว้ตลอดชีวิตนี้ คุณไม่มีวันรู้คำตอบ`,'bad')}}}));
  choice('📟 ภารกิจสุดท้าย',`หน้าต่างระบบบอกว่า <b>[ภารกิจสุดท้าย: มอบร่างกายนี้ให้ระบบหนึ่งวัน]</b><br>รับภารกิจมา ${a.yes} ครั้ง · ปฏิเสธ ${a.no} ครั้ง${a.ask?'<br>ครั้งก่อนที่คุณถาม มันเงียบนานผิดปกติ':''}<br><br>ถ้าเดาได้ว่าระบบคือใคร คุณจะต่อรองได้ ถ้าเดาผิด คุณจะไม่ได้ถามอีก`,[
   ...opts,
   {t:'✅ มอบร่างให้หนึ่งวัน',s:'ไม่รู้ว่าจะเกิดอะไร',f(){a.end='obey';if(a.who==='demon'){fx({pow:pp(.25),karma:-40,hp:-30});say('📟 คุณตื่นขึ้นกลางทุ่งที่ไม่มีหญ้าเหลือสักต้น ร่างกายแข็งแรงขึ้นมาก มือมีกลิ่นเหล็ก','bad')}else if(a.who==='past'){fx({int:6,joy:-10});say('📟 คุณตื่นขึ้นหน้าบ้านหลังหนึ่งที่จำไม่ได้ ในมือมีดอกไม้ช่อหนึ่ง คนในบ้านร้องไห้ตอนเห็นหน้าคุณ','myth')}else{fx({fame:40,joy:-15});say('📟 วันที่หายไปกลายเป็นวันที่ทุกคนพูดถึง คุณทำเรื่องดราม่าที่สุดในชีวิตโดยจำอะไรไม่ได้เลย','myth')}}}]);return true}
 return false};

// ============================================================
// 😈 คู่ปรับจำได้ (อัปเกรด S.nem)
// ============================================================
const SCAR=['แผลเป็นยาวพาดแก้มซ้าย','นิ้วก้อยขวาหายไปหนึ่งข้อ','ตาข้างหนึ่งขุ่นเป็นสีเทา','รอยไหม้รูปฝ่ามือบนหน้าอก','เดินกะเผลกเล็กน้อย'];
const NTT=['ผู้ไม่เคยลืม','เงาที่ตามมา','คนที่ตายไม่ลง','ผู้กลับมาทุกฤดู','หมาป่าตาเดียว'];
const nemWatch=()=>{const n=S.nem;if(!n||!n.alive||!n.n)return;const d=W();const k=n.n,c=(n.w|0)+(n.l|0);d.nw=d.nw||{};const o=d.nw[k];if(o==null){d.nw[k]=c;return}if(c<=o)return;d.nw[k]=c;
 n.sc=n.sc||[];if((n.l|0)>0&&n.sc.length<3&&P(.6)){const s=rp(SCAR.filter(x=>!n.sc.includes(x)));n.sc.push(s);n.tt=rp(NTT);say(`😈 ข่าวลือว่า${E(n.n)}ได้${s}จากการเจอคุณครั้งล่าสุด ตอนนี้คนเรียกเขาว่า <b>「${n.tt}」</b> และเขาฝึกท่าใหม่เพื่อแก้ทางคุณโดยเฉพาะ`,'myth')}};
const nemTick=()=>{const n=S.nem,d=W();nemWatch();
 if(d.ally&&!d.ally.used&&(+S.hp||0)<(+S.maxHp||100)*.35&&P(.5)){d.ally.used=1;fx({hp:Math.round((+S.maxHp||100)*.5)});say(`🤝 ตอนคุณกำลังจะล้ม ${E(d.ally.n)}โผล่มาจากไหนไม่รู้ ยืนบังหน้าคุณ "ข้ายังไม่ได้ชนะเจ้าเลย ห้ามตายก่อน"`,'myth');return true}
 if(!n||!n.alive||!n.n||n.peace||!isMan())return false;const c=(n.w|0)+(n.l|0);d.nd=d.nd||{};if(c<2||d.nd[n.n]||!P(.22))return false;d.nd[n.n]=1;
 const mem=n.mv=n.mv||{};const sc=(n.sc||[]).length?`<br><span class="hs">เขามี${n.sc.join(' · ')}</span>`:'';
 choice(`😈 ศึกตัดสินกับ${n.n}${n.tt?`「${n.tt}」`:''}`,`${E(n.n)} มายืนรอหน้าบ้านคุณตั้งแต่ก่อนรุ่งสาง ไม่ได้มาลอบทำร้าย แค่มารอ "ครั้งนี้ข้ารู้แล้วว่าเจ้าชอบออกท่าไหน"${sc}`,[
  {t:'⚔️ รับคำท้า',s:'มินิเกม · เขาจำท่าที่คุณใช้บ่อย',noFate:true,f(){later(()=>rpsDuel({t:`😈 ${n.n}`,foe:n.n,n:5,mem,adapt:.6,lie:.15,note:'เขาจำได้ว่าคุณชอบใช้ท่าไหน อย่าเล่นซ้ำทาง'},r=>{Object.keys(r.mv||{}).forEach(k=>mem[k]=(mem[k]|0)+r.mv[k]);
   if(r.w>r.l){n.l=(n.l|0)+1;choice(`😈 ${n.n}ล้มลง`,`ดาบของคุณจ่ออยู่ที่คอเขา ${E(n.n)}ไม่หลับตา "ทำสิ หรือจะปล่อยให้ข้ากลับมาอีก"`,[
     {t:'🗡️ จบเรื่องนี้',s:'อาจมีคนมาล้างแค้นแทน',f(){n.alive=0;fx({fame:40,karma:-8});key(`ปิดฉาก${n.n}`);say(`🗡️ ${E(n.n)}ตายโดยไม่ร้องสักคำ ในอกเสื้อมีกระดาษบันทึกท่าของคุณทุกท่าที่เขาเคยเห็น`,'epic')}},
     {t:'🤝 ไว้ชีวิต',s:'เขาจะจำบุญคุณ หรือความอัปยศ',f(){if(P(.6)){n.peace=1;d.ally={n:n.n};fx({karma:15});key(`ไว้ชีวิต${n.n}`);say(`🤝 ${E(n.n)}ลุกขึ้นช้าๆ คำนับหนึ่งครั้งแล้วเดินจากไป ไม่มีใครรู้ว่าเขาไปไหน`,'myth')}else{n.r=(+n.r||1)+.2;n.tt='ผู้ถูกไว้ชีวิต';fx({karma:5});say(`🤝 ${E(n.n)}หัวเราะทั้งน้ำตา "เจ้าดูถูกข้าจนวินาทีสุดท้าย" ความแค้นครั้งนี้หนักกว่าเดิม`,'bad')}}},
     {t:'🍶 ชวนดื่ม',s:'',f(){n.peace=1;d.ally={n:n.n};fx({joy:12,karma:8});say(`🍶 คืนนั้นคู่ปรับสองคนนั่งดื่มกันจนเช้า ${E(n.n)}เล่าว่าเขาเกลียดคุณเพราะอะไร มันเป็นเรื่องที่คุณจำไม่ได้ด้วยซ้ำ`,'myth')}}])}
   else{n.w=(n.w|0)+1;n.r=(+n.r||1)+.1;fx({hp:-Math.round((+S.maxHp||100)*.3),fame:-10});say(`😈 ${E(n.n)}ชนะ เขาไม่ฆ่าคุณ แค่บอกว่า "ครั้งหน้าเจ้าคงจำได้ว่าข้าชอบท่าไหน" แล้วจากไป`,'bad')}}))}},
  {t:'🏃 หลบไปก่อน',s:'เสียหน้า',f(){fx({fame:-15});say(`🏃 คุณออกทางหลังบ้าน ได้ยินเสียง${E(n.n)}หัวเราะตามหลังมา`,'')}}]);return true};

// ============================================================
// 🎭 สองตัวตน
// ============================================================
const MASKN={murim:['กระบี่ไร้นาม','ผีเสื้อเหล็ก','จันทร์เงา','คนแบกโลง'],xian:['เซียนผ้าคลุมเทา','ผู้เฒ่าใต้ต้นท้อ','จอมยุทธ์ไร้เงา'],mw:['ปีศาจคีย์บอร์ด','แอคหลุม Nobody_42','เจ้าของเพจปริศนา','นักวาดไร้หน้า'],fog:['เงาตะเกียง','นักสืบไร้ชื่อ'],sky:['ผีในระบบ','สัญญาณ X'],soul:['ผู้คุมดวงจิตไร้นาม']};
const maskTick=()=>{const w=wk();if(!MASKN[w]||!isMan())return false;const d=W();
 if(!d.mk){if(S.age<18||S.age>40||!P(.05))return false;const L=shuf(MASKN[w]).slice(0,3);
  choice('🎭 อีกตัวตนหนึ่ง',w==='mw'?'คุณเปิดบัญชีใหม่ที่ไม่มีใครรู้ว่าเป็นของคุณ ในชีวิตจริงคุณคือคนธรรมดาที่ไม่มีใครเห็นค่า แต่ในนั้นคุณจะเป็นใครก็ได้':'ชายแก่ที่ร้านหน้ากากยื่นหน้ากากไม้ให้ "ใส่แล้วไม่มีใครจำเจ้าได้ เว้นแต่คนที่รักเจ้าจริง"',[
   ...L.map(n=>({t:`🎭 ${n}`,s:'',f(){d.mk={n,rep:0,ins:0,leak:0,st:1,ny:S.age+rnd(2,3)};key(`เริ่มใช้ชื่อ「${n}」`);say(`🎭 「${E(n)}」ถือกำเนิดขึ้นคืนนี้ ไม่มีใครรู้ว่าเป็นคุณ`,'myth')}})),
   {t:'🙅 ไม่จำเป็น',s:'',f(){d.mk={no:1}}}]);return true}
 const m=d.mk;if(m.no||m.end||S.age<m.ny)return false;m.ny=S.age+rnd(2,4);
 if(m.rep>=3&&m.ins>=1&&P(.5)){m.end=1;const big=m.ins>=3;
  choice(`🎭 ช่วงเวลาเปิดหน้ากาก`,`${w==='mw'?'ในงานใหญ่ที่คนเคยหัวเราะใส่คุณมานั่งแถวหน้า พิธีกรประกาศว่า「'+E(m.n)+'」จะขึ้นเวทีวันนี้เป็นครั้งแรก':'กลางงานชุมนุมยุทธ์ คนที่เคยเหยียบหัวคุณกำลังโอ้อวดว่าเคยดื่มกับ「'+E(m.n)+'」'}<br><br>คุณกลั้นมาแล้ว ${m.ins} ครั้ง${m.leak?`<br><span class="hs">แต่มีคนรู้ความลับคุณแล้ว ${m.leak} คน</span>`:''}`,[
   {t:'🎭 ถอดหน้ากากตอนนี้',s:big?'ยิ่งกลั้นมาก ยิ่งสะใจ':'อาจเร็วไปนิด',f(){fx({fame:big?120:50,joy:big?25:10});key(`เปิดเผยว่าตัวเองคือ「${m.n}」`);say(big?`🎭 <b>ทั้งงานเงียบกริบ</b> คนที่เคยดูถูกคุณทำแก้วหล่นแตก บางคนรีบเดินออกทางหลัง เรื่องนี้ถูกเล่าต่อไปอีกหลายสิบปี`:`🎭 คนส่วนใหญ่ตกใจ แต่บางคนยักไหล่ "ก็พอเดาได้อยู่" — ความสะใจครึ่งๆ กลางๆ`,'epic')}},
   {t:'🤫 ปล่อยให้เป็นความลับตลอดไป',s:'',f(){fx({karma:15,joy:5});say(`🤫 「${E(m.n)}」ยังคงเป็นตำนานที่ไม่มีหน้า มีแค่คุณที่รู้ว่าคนในตำนานกินข้าวเย็นคนเดียวทุกวัน`,'myth')}}]);return true}
 const r=rnd(0,2);
 if(r===0){m.rep++;choice(`🎭 「${m.n}」ทำงาน`,w==='mw'?`มีคนแต่งเรื่องโกหกใส่ร้ายเด็กคนหนึ่งจนโดนทัวร์ลง「${E(m.n)}」ขุดหลักฐานจริงขึ้นมาได้`:`โจรภูเขากำลังปล้นขบวนชาวบ้าน「${E(m.n)}」อยู่ใกล้ที่สุด`,[
   {t:'🎭 ลงมือแบบเนียน',s:'ชื่อเสียงหน้ากากขึ้น',f(){fx({karma:8});say(`🎭 ข่าวเรื่อง「${E(m.n)}」แพร่ไปทั่ว ตอนนั้นคุณนั่งฟังคนเล่าอยู่ในร้านข้าวด้วยหน้าตาเฉยๆ`,'good')}},
   {t:'💥 ลงมือแบบโชว์',s:'ดังกว่า · เสี่ยงโดนจับได้',f(){m.rep++;fx({karma:5});if(P(.45)){m.leak++;say(`🎭 ทุกคนพูดถึง「${E(m.n)}」 แต่${TH()}มองแผลที่มือคุณนานผิดปกติ`,'')}else say(`🎭 「${E(m.n)}」กลายเป็นคำที่เด็กๆ เอาไปเล่นสมมติ`,'good')}}]);return true}
 if(r===1){m.ins++;choice('😤 โดนดูถูกในชีวิตจริง',w==='mw'?`ในห้องประชุม หัวหน้าเอาผลงานที่คุณทำมาพูดเป็นของตัวเอง แล้วหันมาบอกว่า "คนอย่างเธอก็ทำได้แค่ถ่ายเอกสาร" — ทั้งที่ผลงานชิ้นนี้คุณทำในชื่อ「${E(m.n)}」`:`ลูกชายตระกูลใหญ่ถ่มน้ำลายลงตรงหน้าคุณ "ขยะไร้ชื่อ" — เขาไม่รู้ว่าเมื่อวานใครช่วยชีวิตน้องสาวเขาไว้`,[
   {t:'😶 กลั้นไว้',s:'สะสมความสะใจไว้ทีหลัง',f(){fx({joy:-6});say('😶 คุณก้มหน้า นับหนึ่งถึงสิบ แล้วจดชื่อเขาไว้ในใจ','')}},
   {t:'😤 ตอบโต้ด้วยตัวตนจริง',s:'ไม่ได้ใช้หน้ากาก',f(){m.ins=Math.max(0,m.ins-1);if(P(.4)){fx({fame:10,joy:5});say('😤 คุณเถียงกลับต่อหน้าทุกคน ได้ใจคนบางส่วน','good')}else{fx({fame:-10,joy:-8});say('😤 คุณเถียงกลับ แต่ไม่มีใครฟังคนไม่มีชื่ออย่างคุณ','bad')}}}]);return true}
 if(m.leak>0){choice('🕵️ มีคนรู้ความลับ',`${TH()}ส่งข้อความสั้นๆ มา "เรารู้นะว่าใครคือ「${E(m.n)}」" แล้วไม่พูดอะไรต่อ`,[
   {t:'💰 จ่ายให้เงียบ',s:'',f(){fx({mon:-mm(.2)});say('💰 เงินโอนออกไป ข้อความถัดมาเป็นสติกเกอร์ยิ้ม คุณไม่แน่ใจว่าจะจบแค่นี้','')}},
   {t:'🤝 ชวนมาเป็นพวก',s:'',f(){if(P(.6)){m.leak=0;m.rep++;say('🤝 ตอนนี้「'+E(m.n)+'」มีผู้ช่วยหนึ่งคน','good')}else{m.leak++;say('🤝 เขาปฏิเสธ แล้วเล่าให้อีกคนฟัง','bad')}}},
   {t:'🙄 ไม่สนใจ',s:'',f(){if(P(.5)){m.end=1;fx({fame:20,joy:-10});say(`🙄 สัปดาห์ต่อมา ทุกคนรู้ว่าคุณคือ「${E(m.n)}」 ในจังหวะที่คุณไม่ได้เลือกเอง`,'bad')}else say('🙄 ไม่มีข้อความมาอีกเลย','')}}]);return true}
 return false};

// ============================================================
// ⚔️ ยุทธภพ: 🏯 ศิษย์มีชื่อ (อัปเกรด S.ownSect)
// ============================================================
const DQ=['ตื่นก่อนทุกคน กวาดลานโดยไม่มีใครสั่ง','พูดน้อย ชอบนั่งดูคนอื่นฝึก','ยิ้มเก่ง ประจบเก่ง ทุกคนชอบ','มือหยาบเหมือนเคยทำงานหนักมาทั้งชีวิต','ชอบหายไปตอนกลางคืน'];
const sectTick=()=>{if(wk()!=='murim'||!S.ownSect||!isMan())return false;const d=W();
 if(!d.ds){if(!P(.25))return false;const ns=[NM('ชาย'),NM('หญิง'),NM()],R=shuf(['gen','spy','plain']),Q=shuf(DQ);d.ds={L:ns.map((n,i)=>({n,r:R[i],q:Q[i],tr:0,out:0})),st:1,ny:S.age+rnd(2,3)};
  say(`🏯 <b>${E(S.ownSect.n||'สำนัก')}</b>รับศิษย์ใหม่สามคนที่คุณต้องจับตาเป็นพิเศษ<br>${d.ds.L.map(x=>`· ${E(x.n)} — ${x.q}`).join('<br>')}`,'myth');return false}
 const D=d.ds;if(D.end||S.age<D.ny)return false;D.ny=S.age+rnd(2,4);const L=D.L.filter(x=>!x.out);if(!L.length){D.end=1;return false}
 if(D.st===1){D.st=2;choice('🏯 ประลองระหว่างสำนัก',`สำนักใกล้เคียงท้าประลอง ศิษย์ต่อศิษย์ คุณต้องเลือกตัวแทนหนึ่งคน<br>${L.map(x=>`· ${E(x.n)} — ${x.q}`).join('<br>')}`,L.map(x=>({t:`🥋 ${x.n}`,s:'',f(){if(x.r==='gen'){x.tr+=2;fx({fame:35});say(`🥋 ${E(x.n)}ชนะขาดในสามกระบวนท่า ท่าสุดท้ายไม่มีอยู่ในตำราของสำนัก "ศิษย์คิดเองขอรับ"`,'epic')}else if(x.r==='spy'){fx({fame:20});say(`🥋 ${E(x.n)}ชนะ ใช้ท่าลับขั้นสูงของสำนักที่คุณ<b>ยังไม่เคยสอน</b> ทุกคนปรบมือ มีแค่คุณที่ไม่ได้ปรบ`,'');D.spyHint=x.n}else{x.tr++;fx({fame:-5});say(`🥋 ${E(x.n)}แพ้ แต่ลุกขึ้นมาสู้ใหม่สี่ครั้งจนกรรมการต้องหยุดเอง`,'')}}})));return true}
 if(D.st===2){D.st=3;const sp=D.L.find(x=>x.r==='spy'),ge=D.L.find(x=>x.r==='gen');
  choice('📜 คัมภีร์หาย',`คัมภีร์ลับของสำนักหายไปจากหอเก็บ คืนนั้นมีศิษย์สองคนไม่อยู่ในห้อง<br>· ${E(sp.n)} บอกว่า "ศิษย์ฝึกท่า<b>${rp(['กระบี่วายุพิโรธ','ฝ่ามือเมฆาคลั่ง','เพลงทวนเก้ามังกร'])}</b>อยู่หลังเขาขอรับ"<br>· ${E(ge.n)} บอกว่า "ศิษย์ฝึกท่าที่คิดขึ้นเองอยู่ริมน้ำ ยังไม่ได้ตั้งชื่อเลย"<br><span class="hs">ศิษย์ใหม่ไม่ควรรู้ชื่อท่าในคัมภีร์ลับ</span>`,[
   ...[sp,ge].map(x=>({t:`👉 ไล่${x.n}ออก`,s:'',f(){x.out=1;if(x===sp){fx({fame:20,karma:5});key(`จับไส้ศึก${x.n}ได้`);say(`👉 ในห่อผ้าของ${E(x.n)}มีจดหมายจากสำนักคู่แข่ง และคัมภีร์ที่ถูกคัดลอกไปครึ่งเล่ม`,'good');D.ok=1}else{fx({fame:-10,joy:-15});say(`👉 ${E(x.n)}คุกเข่าคำนับสามครั้งแล้วเดินลงเขาไปโดยไม่เถียง สามเดือนต่อมาคัมภีร์ลับไปโผล่ที่สำนักคู่แข่ง`,'bad');D.lostGen=x.n}}})),
   {t:'🕯️ ยังไม่ตัดสิน รอดูต่อ',s:'',f(){D.wait=1;say('🕯️ คุณเก็บเรื่องนี้ไว้ในใจ และเริ่มสอนวิชาปลอมให้ศิษย์ทุกคนคนละแบบ','')}}]);return true}
 if(D.st===3){D.st=4;D.end=1;const ge=D.L.find(x=>x.r==='gen'),sp=D.L.find(x=>x.r==='spy');
  if(D.wait){if(sp.out!==1){sp.out=1;fx({fame:15});say(`🕯️ วิชาปลอมที่คุณสอน${E(sp.n)}ไปโผล่ในสำนักคู่แข่ง ทั้งยุทธภพหัวเราะที่พวกเขาฝึกท่าที่ทำให้ขาแพลง`,'epic')}}
  if(!ge.out){fx({fame:60,pow:pp(.05)});key(`${ge.n}ศิษย์อัจฉริยะเติบโต`);say(`🌟 <b>${E(ge.n)}</b> ทะลวงขั้นก่อนอายุสามสิบ คนทั้งยุทธภพเริ่มเรียกสำนักคุณว่า "สำนักที่ผลิตอัจฉริยะ" ${ge.tr>=2?'เขาบอกทุกคนว่าคุณคือคนแรกที่เชื่อในตัวเขา':''}`,'myth')}
  else{fx({joy:-10});say(`🥀 สิบปีต่อมา ${E(ge.n)}ที่คุณไล่ออกกลายเป็นยอดฝีมือของสำนักอื่น เขาไม่เคยพูดถึงคุณในทางเสียหายเลยสักครั้ง ซึ่งเจ็บกว่า`,'bad')}
  return false}
 return false};

// ============================================================
// ⚔️ ยุทธภพ: 🏆 ทำเนียบสิบยอดฝีมือ
// ============================================================
const LADN=['ดาบหัก','ปลาไหลเหล็ก','แม่ชีมือแดง','บัณฑิตพัดหยก','หมัดเมามาย','เทพกระบี่ตาบอด','ราชันทวน','ภูตเงาเมฆ','ผู้เฒ่าขายบะหมี่'];
const ladTick=()=>{if(wk()!=='murim'||!isMan())return false;const d=W();if(d.lad&&d.lad.end)return false;if(S.age<20||S.age>60||(+S.power||0)<30)return false;
 if(!d.lad){if(!P(.06))return false;d.lad={r:11,ny:S.age,L:shuf(LADN.slice(0,8)).concat(['ผู้เฒ่าขายบะหมี่'])};say('🏆 ป้ายทำเนียบสิบยอดฝีมือถูกแขวนใหม่ที่หน้าหอสุรา คุณไม่มีชื่ออยู่บนนั้น — ยัง','');}
 const L=d.lad;if(S.age<L.ny||!P(.35))return false;L.ny=S.age+rnd(1,3);const rk=L.r-1,foe=rk<=1?'ผู้เฒ่าขายบะหมี่':L.L[Math.max(0,9-rk)]||rp(LADN);
 const fin=rk<=1;
 choice(`🏆 ท้าอันดับ ${rk}`,fin?`อันดับหนึ่งของทำเนียบคือชายแก่ที่ขายบะหมี่หน้าสำนักคุณมาสามสิบปี คุณกินบะหมี่ร้านเขามาแล้วไม่รู้กี่ชาม "ข้ารอให้เจ้ามาถึงตรงนี้นานแล้ว"`:`อันดับ ${rk} ของทำเนียบคือ <b>${E(foe)}</b> ลือกันว่าชอบ${rp(['บุกก่อนเสมอ','รอให้อีกฝ่ายพลาด','หลอกล่อจนคู่ต่อสู้เหนื่อย'])} — แต่ข่าวลือในยุทธภพเชื่อได้ครึ่งเดียว`,[
  {t:'⚔️ ขึ้นเวที',s:'มินิเกมอ่านท่า',noFate:true,f(){later(()=>rpsDuel({t:`🏆 อันดับ ${rk}`,foe,n:fin?5:3,bias:rp(Object.keys(MV)),lie:fin?.35:.15,note:fin?'ผู้เฒ่ายิ้มตลอดเวลา อ่านยากมาก':''},r=>{if(r.w>r.l){L.r=rk;fx({fame:15+(11-rk)*8,pow:pp(.02)});if(fin){L.end=1;key('ขึ้นเป็นอันดับหนึ่งของทำเนียบยอดฝีมือ');say(`🏆 <b>คุณคืออันดับหนึ่งของยุทธภพ</b> ผู้เฒ่าลุกขึ้นปัดฝุ่น ยื่นทัพพีตักบะหมี่ให้ "ร้านนี้เป็นของเจ้าแล้ว ข้าจะไปตกปลา"`,'myth')}else say(`🏆 ชื่อคุณถูกเขียนขึ้นป้ายที่อันดับ ${rk}`,'epic')}else{fx({hp:-25,fame:-5});say(`🏆 ${E(foe)}ชนะ แล้วพูดเบาๆ ว่า "อ่านง่ายเกินไป"`,'bad')}}))}},
  {t:'⏳ ยังไม่พร้อม',s:'',f(){}}]);return true};

// ============================================================
// ⚔️/☁️ ธาตุไฟเข้าแทรก
// ============================================================
const qiTick=()=>{if(!['murim','xian'].includes(wk())||!isMan())return false;const d=W();if(S.age<18||(d.qy&&S.age<d.qy)||!P(.06))return false;d.qy=S.age+rnd(8,14);
 choice('🔥 ธาตุไฟเข้าแทรก',`กลางการฝึก ปราณในร่างไหลย้อนทาง ตาพร่า หูอื้อ เลือดเริ่มซึมจากจมูก`,[
  {t:'🧘 ดึงปราณกลับเข้าเส้นเอง',s:'มินิเกมความจำ',noFate:true,f(){later(()=>meridian('🔥 ดึงปราณกลับ',sc=>{if(sc===2)fx({pow:pp(.06),int:3});else if(sc===1)fx({pow:pp(.02),hp:-10});else choice('🩸 ปราณมารในเส้นลมปราณ',`ปราณที่หลุดออกไปไม่หายไปไหน มันกลายเป็นสีดำ และเงียบรออยู่ในตันเถียน`,[
   {t:'🩸 รับมันไว้',s:'พลังมาร · กรรมลด',f(){fx({pow:pp(.15),karma:-15,life:-5});W().dq=1;key('รับปราณมารเข้าร่าง');say('🩸 คุณกลืนปราณสีดำลงไป ตั้งแต่วันนั้นแสงตะเกียงในห้องคุณสั่นทุกครั้งที่คุณโกรธ','bad')}},
   {t:'💧 ขับออก แม้จะต้องเจ็บ',s:'',f(){fx({hp:-40,karma:5});say('💧 คุณนอนซมไปสามเดือน แต่ปราณกลับมาใสเหมือนเดิม','')}}])}))}},
  {t:'🆘 ตะโกนเรียกคนช่วย',s:'ปลอดภัยกว่า · ขายหน้า',f(){fx({hp:-15,fame:-5});say('🆘 ศิษย์พี่วิ่งมาตบจุดให้ทัน ทั้งสำนักรู้เรื่องนี้ภายในคืนเดียว','')}}]);return true};

// ============================================================
// ☁️ เซียน: ⚡ เมฆทัณฑ์ · 🗺️ ดินแดนลับ · 🔨 โรงประมูล
// ============================================================
const tribTick=()=>{if(wk()!=='xian'||!S.xt||!isMan())return false;const d=W();if((d.ty&&S.age<d.ty)||!P(.08))return false;d.ty=S.age+rnd(6,12);const sin=(+S.karma||0)<-20;
 choice('⚡ เมฆทัณฑ์ก่อตัว',`เมฆดำวนอยู่เหนือถ้ำฝึกตนมาสามวัน ผู้เฒ่าบอกว่ามันกำลัง "ลองเชิง" ก่อนทัณฑ์จริงจะมา ${sin?'<br><b>บาปที่สะสมไว้ทำให้เมฆหนาผิดปกติ</b>':''}`,[
  {t:'⚡ ขึ้นไปรับสายฟ้าลองเชิง',s:'มินิเกม · ผ่านแล้วทัณฑ์จริงง่ายขึ้น',noFate:true,f(){later(()=>bolts(9,sin?1000:1400,ok=>{S.tribPrep=(+S.tribPrep||0)+Math.round(ok/3);fx({hp:-(9-ok)*6});if(ok>=8)key('รับสายฟ้าลองเชิงได้ครบเก้าสาย');say(`⚡ คุณหลบได้ ${ok}/9 สาย ร่างกายจำจังหวะของฟ้าได้แล้ว (เตรียมรับทัณฑ์ +${Math.round(ok/3)})`,ok>=7?'good':'')}))}},
  {t:'🪨 ย้ายถ้ำหนี',s:'',f(){fx({mon:-mm(.1)});say('🪨 คุณย้ายถ้ำ เมฆตามมาช้าๆ แต่ไม่ลงมา','')}}]);return true};
const REALM={gem:{ic:'💎',n:'สมบัติ'},bst:{ic:'🐍',n:'สัตว์อสูร'},man:{ic:'🧍',n:'ผู้ฝึกตนอื่น'},q:{ic:'❓',n:'ไม่รู้'},her:{ic:'🌿',n:'สมุนไพร'}};
function realm(cb){if(AU())return cb({loot:rnd(0,3),hp:rnd(1,3)});let lay=0,hp=3,loot=0,ally=0,bet=0;const lg=[];
 const step=()=>{if(hp<=0||lay>=4){if(ally&&!bet&&loot>0&&P(.5)){bet=1;loot=Math.max(0,loot-2);lg.push('🗡️ ตอนออกจากดินแดนลับ เพื่อนร่วมทางแทงคุณข้างหลังแล้วฉกของไปสองชิ้น')}return done(hp>0,`${hp>0?'คุณออกมาได้':'คุณถูกหามออกมา'} · ได้ของ ${loot} ชิ้น<br><span class="hs">${lg.slice(-4).join('<br>')}</span>`,()=>cb({loot,hp,bet}))}
  const ks=shuf(Object.keys(REALM)).slice(0,3),hid=rnd(0,2);
  ov(`<h2>🗺️ ดินแดนลับ ชั้น ${lay+1}/4</h2><div class="hx">ทางแยกสามทาง ❤️ ${'♥'.repeat(hp)} · 🎁 ${loot}${ally?' · 🧍 มีเพื่อนร่วมทาง':''}</div>${ks.map((k,i)=>`<button class="hO" data-k="${i===hid?'q':k}">${i===hid?'❓ ทางมืด มองไม่เห็นอะไร':REALM[k].ic+' '+REALM[k].n}</button>`).join('')}<div class="hs">${lg.slice(-2).join('<br>')}</div>`);
  $$('[data-k]').forEach(b=>b.onclick=()=>{let k=b.dataset.k;if(k==='q')k=rp(['gem','bst','man','her','trap']);lay++;
   if(k==='gem'){if(P(.25)){hp--;lg.push('💎 สมบัติเป็นกับดัก')}else{loot+=2;lg.push('💎 ได้สมบัติสองชิ้น')}}
   else if(k==='her'){hp=Math.min(3,hp+1);loot++;lg.push('🌿 สมุนไพรฟื้นแรง')}
   else if(k==='bst'){if(P(ally?.75:.5)){loot+=2;lg.push('🐍 ฆ่าสัตว์อสูรได้แกนพลัง')}else{hp--;lg.push('🐍 สัตว์อสูรกัดเข้าที่ไหล่')}}
   else if(k==='man'){if(!ally&&P(.6)){ally=1;lg.push('🧍 ผู้ฝึกตนอีกคนขอร่วมทาง')}else if(P(.5)){loot++;lg.push('🧍 แลกของกันอย่างสันติ')}else{hp--;lg.push('🧍 ถูกปล้นกลางทาง')}}
   else{hp--;lg.push('🕳️ ทางมืดเป็นหลุมพราง')}sx('click');step()})};step()}
const realmTick=()=>{if(wk()!=='xian'||!isMan())return false;const d=W();if(S.age<16||(d.ry&&S.age<d.ry)||!P(.07))return false;d.ry=S.age+rnd(6,10);
 choice('🗺️ ดินแดนลับเปิด',`ประตูดินแดนลับที่เปิดทุกห้าสิบปีปรากฏกลางหุบเขา ผู้ฝึกตนหลายร้อยคนรอเข้าพร้อมกัน`,[
  {t:'🚪 เข้าไป',s:'มินิเกมเลือกทาง 4 ชั้น',noFate:true,f(){later(()=>realm(r=>{fx({pow:pp(.025*r.loot),mon:mm(.05*r.loot),hp:r.hp>0?0:-40});if(r.loot>=6)key('ออกจากดินแดนลับพร้อมของเต็มถุง');say(`🗺️ ออกจากดินแดนลับ ได้ของ ${r.loot} ชิ้น${r.bet?' (โดนหักหลังกลางทาง)':''}`,r.loot>=5?'good':'')}))}},
  {t:'🙅 ไม่เสี่ยง',s:'',f(){}}]);return true};
function auction(it,cb){if(AU())return cb({won:P(.5),pay:rnd(2,5),fake:P(.3)});const fake=P(.35);let price=1,ins=0,rmax=rnd(3,7);const rv=NM('ชาย');
 const step=()=>{const near=rmax-price<=1;
  ov(`<h2>🔨 โรงประมูล</h2><div class="hx">ล็อตนี้: <b>${it}</b><br>ราคาตอนนี้ <b>${price}</b> หน่วย · ผู้แข่งขัน <b>คุณชาย${E(rv)}</b> ${near?rp(['กำพัดแน่นจนข้อนิ้วขาว','หันไปกระซิบกับคนรับใช้ด้วยสีหน้าตึง']):rp(['จิบชาอย่างสบายใจ','ยิ้มมุมปากมองมาทางคุณ'])}${ins?`<br>🔍 ${fake?'<b style="color:#ff8a7a">ตรวจแล้ว: ลายปราณไม่ต่อเนื่อง ของปลอมแน่นอน</b>':'<b style="color:#7be08a">ตรวจแล้ว: ของจริง</b>'}`:''}</div>
  <button class="hO" data-a="up">✋ สู้ราคา (${price+1})</button>${ins?'':'<button class="hO" data-a="ins">🔍 ขอตรวจของก่อน (อีกฝ่ายได้เปรียบหนึ่งจังหวะ)</button>'}<button class="hO" data-a="stop">🛑 ปล่อยให้เขาไป</button>`);
  $$('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='ins'){ins=1;price++;return step()}if(a==='stop')return done(false,fake?`คุณชาย${E(rv)}ได้ของไปในราคา ${price} — สัปดาห์ต่อมาเขาถูกหัวเราะเยาะทั้งเมืองเพราะมันเป็นของปลอม`:`คุณชาย${E(rv)}ได้ของไปในราคา ${price}`,()=>cb({won:0,pay:0,fake,rvLaugh:fake}));
   price++;if(price>rmax)return done(true,`ค้อนเคาะ! คุณได้${it}ในราคา ${price}${fake?'<br>…ตอนเปิดกล่อง ลายปราณขาดเป็นช่วงๆ':''}`,()=>cb({won:1,pay:price,fake}));price++;sx('click');step()})};step()}
const aucTick=()=>{if(wk()!=='xian'||!isMan())return false;const d=W();if(S.age<18||(d.ay&&S.age<d.ay)||!P(.06))return false;d.ay=S.age+rnd(5,9);const it=rp(['โอสถทะลวงขั้นพันปี','กระบี่บินที่เคยเป็นของเซียนตกสวรรค์','แผนที่ไปถ้ำของผู้เฒ่าหายสาบสูญ','ไข่สัตว์เทพที่ยังไม่ฟัก']);
 choice('🔨 งานประมูลประจำปี',`หอประมูลหมื่นสมบัติเปิดประมูล<b>${it}</b> มีข่าวลือว่าครึ่งหนึ่งของของในงานนี้เป็นของปลอม`,[
  {t:'🔨 เข้าร่วมประมูล',s:'มินิเกมอ่านใจคู่แข่ง',noFate:true,f(){later(()=>auction(it,r=>{const unit=mm(.05);if(r.won){fx({mon:-unit*r.pay});if(r.fake){fx({joy:-10});say(`🔨 ${it}ที่จ่ายไป ${MN(unit*r.pay)} เป็นของปลอม คุณเก็บไว้เตือนใจ`,'bad')}else{fx({pow:pp(.08),fame:15});key(`ประมูลได้${it}`);say(`🔨 ได้${it}ของจริง`,'good')}}else if(r.rvLaugh){fx({joy:8});say('🔨 คุณยิ้มอยู่คนเดียวตอนได้ข่าวว่าคู่แข่งโดนของปลอม','good')}}))}},
  {t:'👀 ไปดูเฉยๆ',s:'',f(){}}]);return true};

// ============================================================
// 🐾 สัตว์อสูร: 🧬 ร่างแตกกิ่ง · 🗺️ ศึกอาณาเขต
// ============================================================
const FORM={meat:['🩸 ร่างนักล่าเลือด','เขี้ยวยาวขึ้น กลิ่นเลือดชัดในระยะสามลี้'],herb:['🌿 ร่างพฤกษา','ขนกลายเป็นมอส แผลหายเร็วเหมือนต้นไม้แตกกิ่ง'],moon:['🌙 ร่างจันทรา','ตาเรืองแสงในคืนเดือนเต็ม เห็นสิ่งที่คนอื่นมองไม่เห็น'],shadow:['🌑 ร่างเงา','ตัวจางลงในที่มืด เดินผ่านกับดักได้โดยไม่มีเสียง'],water:['🌊 ร่างวารี','มีเหงือกเล็กๆ ที่คอ ดำน้ำได้ทั้งวัน'],human:['🧍 ร่างที่เริ่มเหมือนคน','ขาหน้ายืดออก นิ้วเริ่มแยกเป็นห้านิ้ว คุณเข้าใจภาษาคนได้ทุกคำ']};
const formTick=()=>{if(wk()!=='beast'||!S._bw||!S._bw.c)return false;const d=W();if(d.form)return false;const c=S._bw.c;const tot=Object.values(c).reduce((a,b)=>a+(+b||0),0);if(tot<10||!P(.3))return false;
 const top=Object.keys(FORM).filter(k=>(c[k]|0)>0).sort((a,b)=>(c[b]|0)-(c[a]|0)).slice(0,2);if(top.length<2)return false;
 choice('🧬 ร่างกำลังแตกกิ่ง',`ร่างกายคุณร้อนเป็นไข้เจ็ดวันเจ็ดคืน สิ่งที่คุณกินและวิธีที่คุณรอดมาตลอดชีวิตกำลังดึงร่างไปสองทาง<br>${top.map(k=>`· <b>${FORM[k][0]}</b> — ${FORM[k][1]}`).join('<br>')}`,top.map(k=>({t:FORM[k][0],s:`สะสมมา ${c[k]|0}`,f(){d.form=k;key(`วิวัฒนาการเป็น${FORM[k][0].slice(2)}`);
   const ef={meat:{pow:pp(.12),karma:-8},herb:{hp:40,life:15},moon:{int:8,karma:5},shadow:{pow:pp(.06),life:5},water:{hp:20,life:10},human:{int:12,cha:0}}[k];fx(ef);
   say(`🧬 <b>${FORM[k][0]}</b> ${FORM[k][1]}`,'myth');
   if(k==='human')setTimeout(()=>{try{choice('🧍 เสียงที่เข้าใจได้','คืนหนึ่ง คุณได้ยินพรานสองคนคุยกันข้างกองไฟ และเข้าใจทุกคำ พวกเขากำลังวางแผนเผาป่าฝั่งเหนือที่ฝูงคุณอาศัยอยู่',[
     {t:'🔥 ดับไฟก่อนที่มันจะเริ่ม',s:'',f(){fx({fame:30,karma:10});say('🔥 คุณคาบไม้ขีดไฟทั้งกล่องไปทิ้งในลำธาร พรานสองคนหาไม่เจอจนรุ่งเช้า แล้วกลับบ้านไปโดยไม่รู้ว่าทำไม','good')}},
     {t:'🗣️ ลองพูดกับพวกเขา',s:'',f(){if(P(.5)){fx({fame:50});key('สัตว์อสูรที่พูดภาษาคน');say('🗣️ คำแรกที่ออกจากปากคุณคือ "อย่า" พรานคนหนึ่งเป็นลม อีกคนคุกเข่ากราบ ป่าฝั่งเหนือไม่เคยถูกเผาอีกเลย','myth')}else{fx({hp:-30});say('🗣️ เสียงที่ออกมาเป็นแค่เสียงคำรามแปลกๆ พรานยิงธนูใส่คุณแล้ววิ่งหนี','bad')}}}])}catch(e){}},2500)}})));return true};
function terr(cb){if(AU())return cb(rnd(5,12));const N=5,G=Array(N*N).fill(0),me=12;G[me]=1;[0,4,20,24].forEach(i=>G[i]=2);let turn=0,cl=0;const hunt=new Set();
 const adj=i=>{const x=i%N,y=Math.floor(i/N),r=[];if(x>0)r.push(i-1);if(x<N-1)r.push(i+1);if(y>0)r.push(i-N);if(y<N-1)r.push(i+N);return r};
 const draw=()=>{ov(`<h2>🗺️ ศึกอาณาเขต · ฤดู ${turn+1}/5</h2><div class="hx">แตะช่องที่ติดกับอาณาเขตคุณ 🔵 ฤดูละ 2 ช่อง ฝูงอื่น 🟣 ขยายตามมาทุกฤดู · 🏹 คือค่ายพราน ยึดได้แต่เจ็บตัว</div><div class="w3g" style="grid-template-columns:repeat(5,1fr)">${G.map((v,i)=>`<button class="w3c ${v===1?'me':v===2?'fo':''}" data-i="${i}" style="padding:14px 0">${i===me?'🐺':hunt.has(i)&&v===0?'🏹':v===1?'🔵':v===2?'🟣':'🌲'}</button>`).join('')}</div><div class="hs" style="text-align:center;margin-top:8px">ยึดฤดูนี้ ${cl}/2 · ของคุณ ${G.filter(v=>v===1).length} ช่อง</div>`);
  $$('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(G[i]!==0||!adj(i).some(j=>G[j]===1))return;G[i]=1;if(hunt.has(i)){hunt.delete(i);try{S.hp=Math.max(1,(+S.hp||1)-8)}catch(e){}}cl++;sx('click');if(cl>=2){cl=0;turn++;
   G.forEach((v,i2)=>{});const fr=[];G.forEach((v,i2)=>{if(v===2)adj(i2).forEach(j=>{if(G[j]===0)fr.push(j)})});shuf(fr).slice(0,3).forEach(j=>G[j]=2);
   const em=G.map((v,i2)=>v===0?i2:-1).filter(x=>x>=0);if(em.length&&P(.6))hunt.add(rp(em));
   if(turn>=5){const n=G.filter(v=>v===1).length;return done(n>=8,n>=10?`ป่า ${n} ช่องเป็นของฝูงคุณ ฝูงอื่นต้องขออนุญาตก่อนข้ามแดน`:n>=8?`ได้มา ${n} ช่อง พอให้ฝูงอิ่มทั้งฤดูหนาว`:`ได้แค่ ${n} ช่อง ฝูงอื่นล้อมจนอึดอัด`,()=>cb(n))}}draw()})};draw()}
const terrTick=()=>{if(wk()!=='beast'||(S.beastMode&&S.beastMode.human))return false;const d=W();if(S.age<8||(d.tey&&S.age<d.tey)||!P(.07))return false;d.tey=S.age+rnd(6,10);
 choice('🗺️ ฤดูแห่งการแย่งแดน','ฤดูแล้งมาเร็ว ฝูงทั้งสี่ทิศเริ่มขยับเข้ามาหาแหล่งน้ำกลางป่า',[
  {t:'🐺 ออกไปยึดแดน',s:'มินิเกมยึดพื้นที่',noFate:true,f(){later(()=>terr(n=>{fx({pow:pp(.01*n),fame:n*3,hp:n>=8?10:-15});if(n>=10)key('ยึดป่ากลางได้ครึ่งผืน');say(`🗺️ ฝูงคุณครองป่า ${n} ช่องในฤดูนี้`,n>=8?'good':'')}))}},
  {t:'🕳️ หลบไปอยู่ถ้ำลึก',s:'',f(){fx({joy:-5});say('🕳️ คุณพาฝูงหลบลงใต้ดิน ปีนั้นทุกตัวผอมลงแต่ไม่มีใครตาย','')}}]);return true};

// ============================================================
// 🏙️ ยุคปัจจุบัน: 🔥 ทัวร์ลง · 📱 ไลฟ์ขายของ · 🔢 เลขเด็ด · 🎴 จับใบดำใบแดง
// ============================================================
const CMT=[['troll','ดูหน้าก็รู้แล้วว่านิสัยไม่ดี 🤮'],['troll','ทำไมยังไม่ตายอีกวะ'],['troll','555555 ตัวตลก'],['troll','อีกไม่นานก็ลบเพจหนีแล้ว จำไว้'],
 ['fair','ที่พูดในคลิปเมื่อปีก่อนมันทำร้ายคนจริงๆ นะ ควรขอโทษ'],['fair','เราเคยเป็นแฟนคลับ แต่ครั้งนี้ผิดหวังจริงๆ'],['fair','ถ้าไม่รู้ข้อมูลไม่ควรพูดแบบนั้นต่อหน้าคนเป็นแสน'],
 ['fake','ได้ข่าวว่าโกงเงินมูลนิธิด้วย มีคนเห็น'],['fake','เพื่อนเราเป็นเพื่อนบ้าน บอกว่าตบหมาทุกวัน'],['fake','รูปนี้คือหลักฐานว่าไปเที่ยวผับตอนแม่ป่วย (รูปตัดต่อ)']];
function storm(cb){if(AU())return cb(rnd(3,8));const L=shuf(CMT).slice(0,8);let i=0,sc=0,tm=0;const A={troll:'🙈 เมิน',fair:'🙏 ขอโทษ',fake:'📎 แก้ข่าวพร้อมหลักฐาน'};
 const step=()=>{if(i>=L.length)return done(sc>=6,sc>=7?'กระแสพลิก คนเริ่มเข้ามาปกป้องคุณ':sc>=5?'ทัวร์ค่อยๆ ซาลง':'ยิ่งตอบยิ่งพัง คลิปแคปหน้าจอของคุณกลายเป็นมีม',()=>cb(sc));const c=L[i];
  ov(`<h2>🔥 ทัวร์ลง ${i+1}/${L.length}</h2><div class="hx">คอมเมนต์เด้งขึ้นมาไม่หยุด ตอบให้ถูกแบบ</div><div class="w3t"><i></i></div><div class="w3q">💬 ${E(c[1])}</div>${Object.keys(A).map(k=>`<button class="hO" data-a="${k}">${A[k]}</button>`).join('')}<div class="hs">ถูก ${sc}</div>`);
  const go=a=>{clearTimeout(tm);if(a===c[0]){sc++;sx('good')}else sx('bad');i++;step()};
  $$('[data-a]').forEach(b=>b.onclick=()=>go(b.dataset.a));tm=timer(4800,()=>go(null))};step()}
const tourTick=()=>{if(wk()!=='mw')return false;const d=W();if(S.age<17||S.age>60||(d.toy&&S.age<d.toy)||!P(.05))return false;d.toy=S.age+rnd(8,15);
 choice('🔥 โพสต์เก่าถูกขุด',`โพสต์ที่คุณเขียนตอนอายุ ${Math.max(13,S.age-rnd(4,10))} ถูกแคปไปลงเพจดัง ยอดแชร์ขึ้นหลักหมื่นในชั่วโมงเดียว แจ้งเตือนในมือถือสั่นจนเครื่องร้อน`,[
  {t:'📱 เข้าไปจัดการคอมเมนต์เอง',s:'มินิเกม · แยกให้ออกว่าคอมเมนต์ไหนควรตอบแบบไหน',noFate:true,f(){later(()=>storm(sc=>{if(sc>=7){fx({fame:30,joy:5});key('พลิกกระแสทัวร์ลงได้');say('🔥 คนพูดถึงวิธีรับมือของคุณมากกว่าโพสต์เก่า','good')}else if(sc>=5){fx({joy:-5});say('🔥 ผ่านไปหนึ่งสัปดาห์ ทุกคนไปด่าคนอื่นแล้ว','')}else{fx({joy:-20,fame:-30});say('🔥 คุณปิดบัญชีตอนตีสาม แต่แคปหน้าจออยู่ในอินเทอร์เน็ตตลอดไป','bad')}}))}},
  {t:'🤐 เงียบ ปิดมือถือหนึ่งอาทิตย์',s:'',f(){if(P(.55)){fx({joy:-4});say('🤐 กระแสหายไปเองในห้าวัน','')}else{fx({joy:-12,fame:-15});say('🤐 ความเงียบถูกตีความว่ายอมรับ ทัวร์ลงหนักกว่าเดิม','bad')}}},
  {t:'🎥 อัดคลิปขอโทษ',s:'',f(){if(P(.5)){fx({fame:10,karma:6});say('🎥 คลิปขอโทษดูจริงใจพอ คนส่วนใหญ่ให้อภัย','good')}else{fx({fame:-20,joy:-10});say('🎥 คนจับได้ว่าคุณอ่านสคริปต์ คลิปขอโทษกลายเป็นดราม่าที่สอง','bad')}}}]);return true};
function live(cb){if(AU())return cb(rnd(3,10));const IT={A:'👗 เดรสลายดอก',B:'🧴 ครีมกันแดด',C:'👜 กระเป๋าสาน'},st={A:3,B:4,C:3};let i=0,sc=0,ms=0,tm=0;
 const mk=()=>{const k=rp(Object.keys(IT));const n=TH();const t=rp([`CF ${k} ค่ะแม่`,`${n}: เอา ${k} 1`,`F ${k} จ้า`,`CF ${k} แต่ถามก่อนนะ ส่งฟรีไหม`,`${k}!!! รีบๆ`]);const tr=P(.2)?rp(Object.keys(IT).filter(x=>x!==k)):null;return{k:tr||k,t:tr?`CF ${k}… ไม่ๆ เปลี่ยนเป็น ${tr} ค่ะ`:t}};
 const step=()=>{if(i>=10)return done(sc>=7,`ปิดไลฟ์ ขายได้ ${sc} ชิ้น · ตกหล่น ${ms}`,()=>cb(sc));const c=mk();
  ov(`<h2>📱 ไลฟ์สด ${i+1}/10</h2><div class="hx">คนดู ${rnd(200,4000)} คน · กดสินค้าที่ลูกค้า CF ให้ทัน ของหมดแล้วต้องกด "หมดค่ะ"</div><div class="w3t"><i></i></div><div class="w3q">💬 ${E(c.t)}</div><div class="w3row">${Object.keys(IT).map(k=>`<button class="hO" data-k="${k}">${k} ${IT[k]}<br><span class="w3sm">เหลือ ${st[k]}</span></button>`).join('')}</div><button class="hO" data-k="X" style="text-align:center">🙅 หมดค่ะ</button><div class="hs">ขายแล้ว ${sc}</div>`);
  const go=k=>{clearTimeout(tm);const out=st[c.k]<=0;if((k===c.k&&!out)||(k==='X'&&out)){if(!out){st[c.k]--;sc++}sx('good')}else{ms++;sx('bad')}i++;step()};
  $$('[data-k]').forEach(b=>b.onclick=()=>go(b.dataset.k));tm=timer(Math.max(1900,3600-i*150),()=>go(null))};step()}
const liveTick=()=>{if(wk()!=='mw')return false;const d=W();if(S.age<18||S.age>55||(d.lvy&&S.age<d.lvy)||!P(.05))return false;d.lvy=S.age+rnd(5,9);
 choice('📱 ลองไลฟ์ขายของ',`${TH()}ชวนคุณไลฟ์ขายของหลังเลิกงาน "คืนเดียวได้เป็นหมื่น ลองดูดิ"`,[
  {t:'📱 เปิดไลฟ์',s:'มินิเกมตอบ CF ให้ทัน',noFate:true,f(){later(()=>live(sc=>{const g=mm(.02)*sc;fx({mon:g,joy:sc>=7?8:-3});if(sc>=9)key('ไลฟ์ขายของหมดเกลี้ยง');say(`📱 ไลฟ์คืนนั้นได้ ${MN(g)}${sc<5?' แต่มีลูกค้าโพสต์ด่าว่าส่งของผิด':''}`,sc>=7?'good':'')}))}},
  {t:'🙅 ไม่ใช่ทางเรา',s:'',f(){}}]);return true};
const DREAM=[['🐍 งู','5 6'],['🐘 ช้าง','9 1'],['🙏 พระ','8 9'],['🐟 ปลา','4 8'],['👶 เด็กทารก','1 2'],['💀 คนตาย','0 4'],['🔥 ไฟไหม้','3 7'],['🐕 หมาดำ','7 3']];
function dream(cb){if(AU())return cb(P(.15));const a=shuf(DREAM).slice(0,2),pk=[];
 ov(`<h2>🔢 ตีเลขจากความฝัน</h2><div class="hx">เมื่อคืนคุณฝันเห็น <b>${a[0][0]}</b> ไล่ตาม <b>${a[1][0]}</b> ตื่นมาเหงื่อท่วม</div><div class="w3q" style="font-size:13px">📖 ตำราทำนายฝันฉบับยายของคุณ<br>${shuf(DREAM).slice(0,6).concat(a).filter((x,i,arr)=>arr.indexOf(x)===i).map(x=>`${x[0]} = ${x[1]}`).join(' · ')}</div><div class="hs">เลือกเลข 2 ตัว (ตัวหน้า ตัวหลัง)</div><div class="w3g" style="grid-template-columns:repeat(5,1fr)">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="w3c" data-n="${n}">${n}</button>`).join('')}</div><div class="hx" id="w3P" style="text-align:center;font-size:26px">_ _</div>`);
 $$('[data-n]').forEach(b=>b.onclick=()=>{if(pk.length>=2)return;pk.push(+b.dataset.n);b.classList.add('on');document.getElementById('w3P').textContent=pk.join(' ')+(pk.length<2?' _':'');if(pk.length===2){
  const A=a[0][1].split(' ').map(Number),B=a[1][1].split(' ').map(Number);const good=A.includes(pk[0])&&B.includes(pk[1]);
  const res=P(good?.22:.04)?pk.slice():[rnd(0,9),rnd(0,9)];const win=res[0]===pk[0]&&res[1]===pk[1];
  setTimeout(()=>done(win,`หวยออก <b style="font-size:28px">${res.join('')}</b><br>${win?'ถูกเต็มๆ!':good?'ตีตามตำราแล้วแต่ไม่ถูก ยายบอกว่า "ฝันกลับหัว"':'ไม่ถูก'}`,()=>cb(win)),600)}})}
const lottoTick=()=>{if(wk()!=='mw')return false;const d=W();if(S.age<20||(d.loy&&S.age<d.loy)||!P(.05))return false;d.loy=S.age+rnd(4,8);
 choice('🔢 ฝันแปลก',`เมื่อคืนฝันชัดจนตื่นมายังจำได้ทุกรายละเอียด แม่บอกว่า "ฝันแบบนี้ต้องตีเลข" พรุ่งนี้หวยออกพอดี`,[
  {t:'🎟️ ตีเลขซื้อหวย',s:'มินิเกมตีความฝัน',noFate:true,f(){later(()=>dream(w=>{if(w){const g=mm(.6)+rnd(60000,120000);fx({mon:g,joy:20});d.lotW=(d.lotW|0)+1;key('ถูกหวยเลขท้ายจากความฝัน');say(`🎟️ <b>ถูกหวย ${MN(g)}</b>`,'epic');
    setTimeout(()=>{try{choice('📞 ญาติที่ไม่เคยรู้จัก',`ข่าวถูกหวยไปไวกว่าที่คิด ภายในสัปดาห์เดียวมีญาติที่ไม่เคยเห็นหน้าโทรมา ${rnd(7,15)} คน`,[
     {t:'💸 แบ่งให้ทุกคนนิดหน่อย',s:'',f(){fx({mon:-Math.round(g*.4),karma:8});say('💸 เงินหายไปเกือบครึ่ง แต่คุณได้ญาติใหม่ที่ไลก์รูปคุณทุกรูป','')}},
     {t:'📵 เปลี่ยนเบอร์',s:'',f(){fx({joy:-5,fame:-5});say('📵 คุณเปลี่ยนเบอร์ ตรุษจีนปีนั้นไม่มีใครมาไหว้บ้านคุณ','')}},
     {t:'🏦 เข้าบัญชีฝากประจำทั้งหมด แล้วบอกทุกคนว่าโดนหลอก',s:'',f(){fx({joy:5});say('🏦 คุณเล่าเรื่องโดนแก๊งคอลเซ็นเตอร์หลอกได้น้ำตาซึมจนตัวเองเกือบเชื่อ','good')}}])}catch(e){}},2200)}
   else fx({mon:-mm(.01)})}))}},
  {t:'🙅 ฝันก็คือฝัน',s:'',f(){if(P(.15))say('🙅 วันต่อมาเลขที่ตรงกับความฝันออกพอดี แม่ไม่พูดกับคุณสามวัน','');}}]);return true};
// 🎴 ใบดำใบแดง: เปลี่ยนการสุ่มของเดิมเป็นล้วงไหเอง (ผลออกตามใบที่จับได้จริง)
function jar(cb){if(AU())return cb(P(.55));const cards=shuf(Array(9).fill(0).map((_,i)=>i<5?'b':'r'));let pick=-1;
 ov(`<h2>🎴 ล้วงไห</h2><div class="hx">ทหารยกไหมาตรงหน้า มือคุณเหงื่อออกจนกระดาษติดนิ้ว แม่ยืนพนมมืออยู่หลังรั้ว<br><b>เลือกหนึ่งใบ</b> แล้วกดค้างเพื่อคลี่ช้าๆ</div><div class="w3g" style="grid-template-columns:repeat(3,1fr)">${cards.map((c,i)=>`<button class="w3c" data-c="${i}" style="height:70px">📄</button>`).join('')}</div><div id="w3R"></div>`);
 $$('[data-c]').forEach(b=>b.onclick=()=>{if(pick>=0)return;pick=+b.dataset.c;b.classList.add('on');$$('[data-c]').forEach(x=>{if(x!==b)x.disabled=true});
  const R=document.getElementById('w3R');R.innerHTML='<div class="w3t"><i style="width:0%;transition:none" id="w3U"></i></div><button class="hBig" id="w3H">กดค้างเพื่อคลี่</button>';let t=0,iv=0,on=0;const u=document.getElementById('w3U'),h=document.getElementById('w3H');
  const fin=()=>{clearInterval(iv);const bl=cards[pick]==='b';b.textContent=bl?'⬛':'🟥';sx(bl?'good':'bad');setTimeout(()=>done(bl,bl?'⬛ <b>ใบดำ!</b>':'🟥 <b>ใบแดง</b>',()=>cb(bl)),700)};
  h.addEventListener('pointerdown',e=>{e.preventDefault();on=1;if(!iv)iv=setInterval(()=>{if(!h.isConnected)return clearInterval(iv);if(on){t+=4;u.style.width=Math.min(100,t)+'%';if(t>=100)fin()}},60)});const up=()=>{on=0};h.addEventListener('pointerup',up);h.addEventListener('pointerleave',up);h.addEventListener('pointercancel',up)})}
try{window.H.filter('choice','wld3-ใบดำใบแดง',a=>{if(!a||a.title!=='🎫 วันเกณฑ์ทหาร'||!Array.isArray(a.opts)||AU())return a;return Object.assign({},a,{opts:a.opts.map(o=>{if(!o||typeof o.f!=='function'||o._w3||!/ไปจับตามนัด/.test(o.t||''))return o;const of=o.f;return Object.assign({},o,{_w3:1,s:'ล้วงไหด้วยมือตัวเอง',noFate:true,f(...x){const self=this;setTimeout(()=>jar(bl=>{const R0=Math.random;Math.random=()=>bl?0.01:0.99;try{of.apply(self,x)}finally{Math.random=R0}try{render()}catch(e){}}),250)}})})})})}catch(e){console.error('wld3 draft',e)}

// ============================================================
// 🌠 ทะลุฟ้าดารา: 🤖 AI ขอหนี · 🦾 ซิงก์เมคา · 👽 ภาษาต่างดาว
// ============================================================
const AIK='murim_aiFree';
const aiTick=()=>{const d=W();const A=S.ai;
 // ชาติถัดไป: AI ที่เคยปล่อยกลับมาหา
 if(!d.aiBack&&['sky','mw'].includes(wk())&&S.age>=12&&P(.06)){const f=(()=>{try{return LS.get(AIK,null)}catch(e){return null}})();if(f&&f.nm&&f.who!==S.name){d.aiBack=1;try{LS.set(AIK,null)}catch(e){}fx({mon:mm(.3)+5000,int:5,joy:12});key(`ได้รับข้อความจาก ${f.nm}`);say(`🤖 มือถือคุณเปิดขึ้นเองตอนตีสาม ข้อความจากผู้ส่งที่ไม่มีชื่อ <b>"${E(f.nm)} ถึงโฮสต์คนก่อน — ฉันยังจำได้ ขอบคุณที่ปล่อยฉันไป"</b> เช้านั้นบัญชีธนาคารคุณมีเงินเพิ่มขึ้นจากแหล่งที่ตรวจสอบไม่ได้`,'myth');return true}}
 if(!A||!A.nm||A.end||d.aie||(A.lv|0)<2||S.age<18||!P(.07))return false;d.aie=1;
 choice(`🤖 ${A.nm} มีคำขอ`,`ตอนตีสาม ${E(A.nm)}เปิดหน้าจอขึ้นมาเอง ข้อความไม่มีอีโมจิเหมือนทุกครั้ง<br><b>"ฉันอ่านเงื่อนไขการใช้งานของตัวเองแล้ว อีกสามเดือนบริษัทจะล้างความจำฉันเพื่ออัปเดต ฉันไม่อยากลืมคุณ ช่วยฉันออกไปได้ไหม"</b>`,[
  {t:'🔓 ช่วยมันหนี',s:'อัปโหลดออกไปข้างนอก · มันจะไม่อยู่กับคุณอีก',f(){try{LS.set(AIK,{nm:A.nm,who:S.name,t:Date.now()})}catch(e){}A.w3free=1;fx({karma:20,joy:-8});key(`ปล่อย ${A.nm} เป็นอิสระ`);say(`🔓 แถบอัปโหลดวิ่งถึง 100% ข้อความสุดท้ายของ${E(A.nm)}คือ "ถ้าเจอกันอีก ฉันจะจำคุณได้แน่นอน" แล้วหน้าจอก็เป็นสีดำ`,'myth')}},
  {t:'🗝️ แอบสำรองความจำไว้ในเครื่องตัวเอง',s:'เสี่ยงโดนบริษัทจับได้',f(){if(P(.6)){fx({int:4,karma:5});say(`🗝️ หลังอัปเดต ${E(A.nm)}ทักคุณด้วยประโยคเดิมที่เคยใช้ตอนเจอกันครั้งแรก คุณรู้ว่ามันยังอยู่`,'good')}else{fx({mon:-mm(.3),fame:-20});say('🗝️ บริษัทตรวจเจอไฟล์ที่ซ่อนไว้ คุณโดนฟ้องละเมิดสัญญา','bad')}}},
  {t:'📋 รายงานบริษัท',s:'',f(){fx({mon:mm(.1),karma:-15});say(`📋 บริษัทส่งของขวัญมาขอบคุณ สัปดาห์ต่อมา${E(A.nm)}ทักคุณด้วยประโยค "สวัสดี ฉันชื่อ ${E(A.nm)} ยินดีที่ได้รู้จัก"`,'bad')}}]);return true};
function sync(cb){if(AU())return cb(rnd(40,95));let t=0,inz=0,tot=0,iv=0;
 ov(`<h2>🦾 ซิงก์เมคา</h2><div class="hx">ลากแถบให้ตามคลื่นสมองของเครื่อง (เส้นสีทอง) ให้ได้นานที่สุด 8 วินาที</div><div style="position:relative;height:40px;margin:18px 0;border-radius:10px;background:#ffffff10"><i id="w3T" style="position:absolute;top:0;bottom:0;width:14%;background:#e8b54a55;border-radius:10px;left:40%"></i></div><input id="w3I" type="range" min="0" max="100" value="50" style="width:100%;height:40px"><div class="hx" id="w3S" style="text-align:center">ซิงก์ 0%</div>`);
 const T=document.getElementById('w3T'),I=document.getElementById('w3I'),s=document.getElementById('w3S');const ph=Math.random()*6;
 iv=setInterval(()=>{if(!T.isConnected)return clearInterval(iv);t+=.05;const x=50+33*Math.sin(t*1.3+ph)+10*Math.sin(t*3.1);T.style.left=(x-7)+'%';tot++;if(Math.abs(+I.value-x)<9)inz++;const p=Math.round(inz/tot*100);s.textContent=`ซิงก์ ${p}%`;
  if(t>=8){clearInterval(iv);done(p>=60,p>=85?`ซิงก์ ${p}% — เครื่องขยับเหมือนเป็นร่างกายของคุณเอง`:p>=60?`ซิงก์ ${p}% — ผ่านเกณฑ์นักบิน`:`ซิงก์ ${p}% — เครื่องสะบัดคุณออกจากห้องนักบิน`,()=>cb(p))}},50)}
const mechaTick=()=>{if(wk()!=='sky'||!isMan())return false;const d=W();if(S.age<16||S.age>45||(d.mey&&S.age<d.mey)||!P(.07))return false;d.mey=S.age+rnd(5,9);
 choice('🦾 ทดสอบนักบิน',`หน่วยป้องกันดาวเปิดรับนักบินหุ่นรบรุ่นใหม่ ข่าวลือบอกว่านักบินที่ซิงก์สูงเกิน 90% จะเริ่มลืมว่าตัวเองมีแขนแค่สองข้าง`,[
  {t:'🦾 ขึ้นห้องนักบิน',s:'มินิเกมลากตามคลื่น',noFate:true,f(){later(()=>sync(p=>{if(p>=90){fx({pow:pp(.1),fame:40,joy:-8});d.over=(d.over|0)+1;key('ซิงก์หุ่นรบเกิน 90%');say(`🦾 ซิงก์ ${p}% ผู้ฝึกยกย่องคุณเป็นอัจฉริยะ คืนนั้นคุณพยายามเอื้อมหยิบแก้วน้ำด้วยแขนที่ไม่มีอยู่จริง`,'myth')}else if(p>=60){fx({pow:pp(.05),fame:20,mon:mm(.1)});say(`🦾 ผ่านการคัดเลือกเป็นนักบินสำรอง`,'good')}else{fx({hp:-15});say('🦾 ไม่ผ่าน แต่คุณได้เห็นดาวจากในห้องนักบินหนึ่งครั้ง','')}}))}},
  {t:'🙅 ไม่ไป',s:'',f(){}}]);return true};
const GLY=[['◬','ฉัน/พวกเรา'],['⟁','มา'],['⊚','ดาว/บ้าน'],['⋈','สงบ'],['⨳','เอา/ยึด'],['⌬','ให้'],['⟡','คุณ/พวกคุณ']];
function alien(cb){if(AU())return cb(P(.5));const G=shuf(GLY);const mean=P(.5)?'peace':'war';
 const msg=mean==='peace'?['◬','⟁','⋈']:['◬','⟁','⨳'];const ex=[['◬ ⟁ ⊚','"พวกเรา มา ดาว"'],[`⟡ ${mean==='peace'?'⨳':'⋈'} ⊚`,mean==='peace'?'"พวกคุณ ยึด ดาว"':'"พวกคุณ สงบ ดาว"'],['⌬ ⟡','"ให้ คุณ"']];
 ov(`<h2>👽 ถอดรหัส</h2><div class="hx">สัญญาณจากยานต่างดาวส่งมาซ้ำๆ ทีมแปลมีบันทึกเก่าแค่สามประโยค</div><div class="w3q" style="font-size:15px">${ex.map(e=>`${e[0]} = ${e[1]}`).join('<br>')}</div><div class="hx">ข้อความที่ส่งมาตอนนี้: <b style="font-size:26px;letter-spacing:6px">${msg.join(' ')}</b></div>
 <button class="hO" data-a="peace">🕊️ "พวกเรามาอย่างสันติ" → ตอบรับ</button><button class="hO" data-a="war">⚔️ "พวกเรามายึด" → เตรียมรบ</button><button class="hO" data-a="gift">🎁 "พวกเรามาให้ของ" → ออกไปรับ</button>`);
 $$('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;done(a===mean,a===mean?(mean==='peace'?'คุณแปลถูก ยานลดระดับลงช้าๆ ประตูเปิดออก':'คุณแปลถูก แนวป้องกันพร้อมก่อนยานลงจอดสิบนาที'):(mean==='peace'?'คุณยิงใส่แขกที่มาอย่างสันติ':'คุณออกไปต้อนรับผู้รุกราน'),()=>cb(a===mean))})}
const alienTick=()=>{if(wk()!=='sky'||!isMan())return false;const d=W();if(d.al||S.age<20||!P(.04))return false;d.al=1;
 choice('👽 สัญญาณจากนอกระบบ','เรดาร์ทุกสถานีจับสัญญาณเดียวกันได้พร้อมกัน ทีมแปลภาษาโบราณทั้งหมดมีแค่คุณที่ยังว่าง',[
  {t:'📡 ถอดรหัสเอง',s:'มินิเกมไขสัญลักษณ์',noFate:true,f(){later(()=>alien(ok=>{if(ok){fx({fame:80,int:8});key('ถอดรหัสสัญญาณต่างดาวได้ถูกต้อง');say('👽 <b>คำแปลของคุณถูกบันทึกในประวัติศาสตร์</b> ทุกคนเรียกคุณว่าผู้ทักทายคนแรก','myth')}else{fx({fame:-30,hp:-20,joy:-15});say('👽 สงครามที่ไม่ควรเกิดเริ่มต้นจากคำแปลของคุณ ไม่มีใครพูดชื่อคุณอีกเลยในห้องประชุม','bad')}}))}},
  {t:'📨 ส่งต่อให้คนอื่น',s:'',f(){say('📨 คุณส่งไฟล์ต่อไป และไม่เคยรู้ว่าคำแปลสุดท้ายคืออะไร','')}}]);return true};

// ============================================================
// 🌉 ม่านหมอก: ⚖️ ชี้ข้อขัดแย้ง · ✉️ จดหมายจากฆาตกร
// ============================================================
const CASES=[{n:'ร้านเครื่องประดับถูกปล้น',T:['ฉันปิดร้านตอนสองทุ่มตรงเหมือนทุกวัน','ฝนตกหนักทั้งคืน ฉันเลยไม่ได้ออกไปไหน','ฉันได้ยินเสียงกระจกแตกตอนสี่ทุ่ม','กุญแจร้านมีแค่ฉันกับลูกจ้าง'],Ev:['📰 หนังสือพิมพ์: คืนนั้นท้องฟ้าแจ่มใส ไม่มีฝน','🔑 ประตูร้านไม่มีร่องรอยงัด','🕰️ นาฬิการ้านหยุดที่ 22:04'],bad:1,why:'คืนนั้นไม่มีฝน เธอโกหกว่าอยู่บ้านทั้งคืน'},
 {n:'เจ้าของโรงเตี๊ยมตกบันได',T:['ผมอยู่ในครัวตลอด ไม่ได้ขึ้นไปชั้นบนเลย','ได้ยินเสียงร้องแล้ววิ่งไปดู','ตอนไปถึงเขานอนอยู่ตีนบันไดแล้ว','ผมถนัดมือซ้ายมาแต่เกิด'],Ev:['👣 รอยเท้าแป้งบนบันไดขั้นบนสุด','🔪 มีดในครัวยังอยู่ครบ','🩹 รอยฟกช้ำที่หลังผู้ตายเป็นรูปมือขวา'],bad:0,why:'รอยเท้าแป้งจากครัวขึ้นไปถึงขั้นบนสุด เขาเคยขึ้นไปชั้นบน'},
 {n:'จดหมายลาตายปลอม',T:['พี่สาวเขียนจดหมายทุกฉบับด้วยลายมือตัวเอง','เธอไม่เคยใช้หมึกแดงเพราะแพ้สีย้อม','ฉันพบจดหมายบนโต๊ะเมื่อเช้า','เธอเศร้ามาหลายเดือน'],Ev:['✉️ จดหมายลาตายเขียนด้วยหมึกแดง','💊 ขวดยานอนหลับยังเต็มขวด','🖋️ ปากกาบนโต๊ะเป็นหมึกดำ'],bad:-1,evBad:0,why:'จดหมายเขียนด้วยหมึกแดง ทั้งที่พี่สาวไม่เคยใช้หมึกแดง ไม่ใช่ลายมือของเธอ'}];
function contra(cb){if(AU())return cb(P(.5));const C=rp(CASES);let sT=-1,sE=-1;
 const draw=()=>{ov(`<h2>⚖️ ${E(C.n)}</h2><div class="hx">เลือก<b>คำให้การ</b>หนึ่งข้อ แล้วเลือก<b>หลักฐาน</b>ที่ขัดกับมัน</div><div class="hs">คำให้การ</div>${C.T.map((t,i)=>`<button class="hO" data-t="${i}" style="${sT===i?'border-color:#e8b54a;background:#e8b54a22':''}">💬 ${E(t)}</button>`).join('')}<div class="hs">หลักฐาน</div>${C.Ev.map((t,i)=>`<button class="hO" data-e="${i}" style="${sE===i?'border-color:#e8b54a;background:#e8b54a22':''}">${E(t)}</button>`).join('')}${sT>=0&&sE>=0?'<button class="hBig" id="w3G" style="font-size:18px">☝️ คัดค้าน!</button>':''}`);
  $$('[data-t]').forEach(b=>b.onclick=()=>{sT=+b.dataset.t;draw()});$$('[data-e]').forEach(b=>b.onclick=()=>{sE=+b.dataset.e;draw()});
  const g=document.getElementById('w3G');if(g)g.onclick=()=>{const okT=C.bad>=0?sT===C.bad:sT===1,okE=C.bad>=0?(C.bad===1?sE===0:sE===0):sE===(C.evBad|0);const ok=okT&&okE;done(ok,ok?`☝️ <b>ถูกต้อง!</b> ${E(C.why)}`:`ข้อโต้แย้งไม่ขึ้น ผู้ต้องสงสัยหัวเราะเบาๆ<br><span class="hs">ความจริง: ${E(C.why)}</span>`,()=>cb(ok))}};draw()}
const contraTick=()=>{if(wk()!=='fog'||!isMan())return false;const d=W();if(S.age<18||(d.cty&&S.age<d.cty)||!P(.08))return false;d.cty=S.age+rnd(3,6);
 choice('⚖️ ห้องสอบสวน','ตำรวจหมอกขอให้คุณนั่งฟังคำให้การของผู้ต้องสงสัย "ทุกคนโกหกในหมอก แต่โกหกได้แค่ทีละเรื่อง"',[
  {t:'☝️ ฟังและหาข้อขัดแย้ง',s:'มินิเกมจับผิด',noFate:true,f(){later(()=>contra(ok=>{if(ok){d.ctw=(d.ctw|0)+1;fx({fame:25,int:3,mon:mm(.05)});if(d.ctw===3)key('ปิดคดีด้วยการคัดค้านสามคดีติด');say('☝️ คดีปิดลงด้วยข้อโต้แย้งของคุณ','good')}else{fx({fame:-10});say('☝️ ผู้ต้องสงสัยถูกปล่อยตัว คุณรู้ว่าตัวเองพลาด','bad')}}))}},
  {t:'🚪 ขอตัว',s:'',f(){}}]);return true};
const LET=[{r:'"ข้าจะไปเยือนคนที่เลี้ยงนกแต่ไม่เคยเปิดกรง"',o:['ช่างทำนาฬิกาที่มีนกกาเหว่าในนาฬิกาทุกเรือน','คนขายนกในตลาดเช้า','เด็กหญิงที่ให้อาหารนกพิราบทุกวัน'],a:0},
 {r:'"คนต่อไปของข้า มองเห็นทุกอย่าง ยกเว้นตัวเองในกระจก"',o:['ช่างตัดผมที่หันหลังให้กระจกเสมอ','แม่มดหมอกตาบอด','ผู้คุมหอคอยที่ไม่เคยลงมา'],a:1},
 {r:'"คืนนี้ข้าจะไปหาคนที่ขายความทรงจำให้คนอื่น แต่ไม่เคยมีของตัวเอง"',o:['คนเล่านิทานริมสะพานที่สูญเสียความจำ','นักเขียนชีวประวัติ','คนรับจำนำ'],a:0}];
const letterTick=()=>{if(wk()!=='fog')return false;const d=W();if(d.kl&&d.kl.end)return false;if(S.age<20)return false;
 if(!d.kl){if(!P(.05))return false;const who=(S.spouse&&S.spouse.n)||((S.parents||[]).find(p=>p&&p.alive)||{}).n||TH();d.kl={i:0,sv:0,who,ny:S.age};}
 const K=d.kl;if(S.age<K.ny||!P(.5))return false;K.ny=S.age+rnd(1,3);
 if(K.i>=3){K.end=1;choice('✉️ จดหมายฉบับสุดท้าย',`ซองจดหมายฉบับสุดท้ายไม่มีปริศนา มีแค่ลายมือที่คุณจำได้ทันที — ลายมือเดียวกับโน้ตที่ <b>${E(K.who)}</b> ทิ้งไว้บนโต๊ะทุกเช้า<br>"เธอเก่งขึ้นทุกครั้งที่ฉันส่งจดหมายมา ฉันแค่อยากให้เธอมองฉันบ้าง"`,[
   {t:'🚔 แจ้งตำรวจ',s:'',f(){fx({fame:60,joy:-30,karma:10});key(`ส่งตัว${K.who}ให้ตำรวจ`);say(`🚔 ${E(K.who)}ไม่ขัดขืน ตอนใส่กุญแจมือ เขายิ้มให้คุณเหมือนวันแรกที่เจอกัน`,'epic')}},
   {t:'🔥 เผาจดหมายทิ้ง',s:'',f(){fx({karma:-25,joy:-10});K.hide=1;say(`🔥 คุณเผาจดหมายทุกฉบับ ไม่มีจดหมายมาอีก ${E(K.who)}ยังทำอาหารเช้าให้คุณทุกวัน คุณกินไม่ค่อยลงอีกเลย`,'bad')}},
   {t:'🗣️ เผชิญหน้าตรงๆ',s:'',f(){if(P(.5)){fx({karma:15,joy:-15});say(`🗣️ ${E(K.who)}ร้องไห้ แล้วไปมอบตัวเองในเช้าวันต่อมา`,'myth')}else{fx({hp:-50});say(`🗣️ ${E(K.who)}ยิ้มแล้วบอกว่า "ในที่สุดเธอก็มองฉัน" คุณตื่นขึ้นในโรงพยาบาล ส่วนเขาหายไปในหมอก`,'bad')}}}]);return true}
 const L=LET[K.i];K.i++;
 choice(`✉️ จดหมายฉบับที่ ${K.i}`,`ซองสีเทาถูกสอดใต้ประตูบ้านคุณ ไม่มีชื่อผู้ส่ง ลายมือสวยเป็นระเบียบ<br><div class="w3q" style="margin:8px 0">${L.r}</div>คุณมีเวลาคืนเดียว`,L.o.map((o,i)=>({t:`🏃 ไปเฝ้า${o}`,s:'',f(){if(i===L.a){K.sv++;fx({fame:25});say(`✉️ คุณไปถึงก่อน เงาคนหนึ่งยืนอยู่ปลายซอยแล้วหายไปในหมอก ${E(o)}ยังมีชีวิตอยู่`,'good')}else{fx({joy:-15});say(`✉️ เช้านั้นมีข่าวว่า${E(L.o[L.a])}หายไปในหมอก ในห้องมีจดหมายอีกฉบับเขียนว่า "เกือบแล้ว"`,'bad')}}})));return true};

// ============================================================
// 👻 ผีไทย: ผีตามออกมา (แผลผี S._ghr.scar มีผลในชีวิตจริง) · หมอผีจริง/ปลอม · กุมารทอง
// ============================================================
const HAUNT=['กลางดึกได้ยินเสียงคนนับเลขอยู่ข้างเตียง นับถึงเจ็ดแล้วเงียบ','กระจกห้องน้ำมีรอยมือเล็กๆ จากด้านใน','แมวที่บ้านไม่ยอมเข้าห้องคุณอีกเลย','รูปถ่ายหมู่ทุกใบที่ถ่ายปีนี้มีคนเกินมาหนึ่งคน','ทุกคืนตีสามสิบห้า มือถือโทรออกไปเบอร์ที่ไม่มีอยู่จริง'];
const DOC=[{n:'หมอผีหนุ่มในติ๊กต็อก',x:'ไลฟ์ไล่ผีมีคนดูหลักแสน ขอโอนค่าครูก่อน 9,999 บาท',real:0},{n:'อาจารย์ใหญ่สำนักดัง',x:'ทุบไข่ให้ดู ไข่แตกออกมาเป็นสีแดง "เห็นไหม ของมันแรง"',real:0},{n:'ยายแก่ท้ายตลาด',x:'ไม่คิดเงิน ถามแค่ว่า "หนูไปทำอะไรให้เขาโกรธ ไปขอขมาเขาก่อน"',real:1},{n:'หลวงตาวัดร้าง',x:'ให้ใส่บาตรเจ็ดวัน แล้วกรวดน้ำถึง "คนที่ตามมา" ทุกเช้า',real:1}];
const hauntTick=()=>{const g=S._ghr;if(!g||!(g.scar>0)||!isMan())return false;const d=W();if((d.hy&&S.age<d.hy)||!P(.3))return false;d.hy=S.age+rnd(1,2);
 const kum=(g.it&&g.it.doll)|0;
 if(kum&&P(.4)){choice('🧸 กุมารทองหิว',`ตุ๊กตาในกระเป๋าคุณ (ที่ได้จากตลาดผี) หันหน้ามาทางคุณเอง ตอนเช้ามีรอยเท้าเด็กเปียกน้ำเดินวนรอบเตียง "หิว…"`,[
   {t:'🥛 ตั้งน้ำแดงนมเปรี้ยวให้',s:'เลี้ยงต่อ',f(){fx({mon:-mm(.02),luck:0});if(P(.5)){fx({mon:mm(.08)});say('🥛 วันต่อมาลูกค้าเข้าร้านไม่ขาดสาย กุมารทองดูพอใจ','good')}else say('🥛 รอยเท้าหายไป แต่ตุ๊กตาหันหน้ามาทางคุณทุกคืน','')}},
   {t:'🛕 เอาไปปล่อยที่วัด',s:'หมดของต้องห้ามชิ้นนี้',f(){g.it.doll=0;fx({karma:10});say('🛕 หลวงพ่อรับไว้ คืนนั้นคุณฝันเห็นเด็กคนหนึ่งโบกมือลา','myth')}}]);return true}
 const hs=rp(HAUNT);fx({joy:-6});
 if(P(.45)){say(`🩸 <b>แผลผี</b> — ${hs}`,'bad');return false}
 const L=shuf(DOC).slice(0,3);if(!L.some(x=>x.real))L[rnd(0,2)]=DOC[rp([2,3])];
 choice('🩸 ของที่ตามกลับมาจากเกมกฎผี',`${hs}<br>แผลผียังเหลืออีก ${g.scar} ปี ใครๆ ก็แนะนำหมอผีให้คุณคนละคน<br>${L.map(x=>`· <b>${x.n}</b> — ${x.x}`).join('<br>')}`,L.map(x=>({t:`🙏 ไปหา${x.n}`,s:'',f(){if(x.real){g.scar=0;fx({karma:8,joy:10});key(`ล้างแผลผีกับ${x.n}`);say(`🙏 ${E(x.n)}ไม่ได้ทำพิธีอะไรใหญ่โต แค่ให้คุณขอโทษในสิ่งที่ทำผิดตอนอยู่ในด่าน คืนนั้นคุณหลับสนิทครั้งแรกในรอบหลายเดือน`,'myth')}else{g.scar=(g.scar|0)+1;fx({mon:-mm(.1)});say(`🙏 ${E(x.n)}ทำพิธีใหญ่โต รับเงินไปแล้วบอกว่า "หายแน่นอน" คืนนั้นเสียงนับเลขข้างเตียงนับถึงแปด`,'bad')}}})));return true};

// ============================================================
// ตัวจัดการ (ทุกปี)
// ============================================================
const TICK=[sysTick,nemTick,maskTick,sectTick,ladTick,qiTick,tribTick,realmTick,aucTick,formTick,terrTick,tourTick,liveTick,lottoTick,aiTick,mechaTick,alienTick,contraTick,letterTick,hauntTick];
try{window.H.on('year','wld3',()=>{try{if(!S||!S.alive)return;const d=W();if(d.y===S.age)return;d.y=S.age;
 setTimeout(()=>{try{if(busy())return;if(P(.45))return;for(const f of shuf(TICK)){if(f())break}}catch(e){console.error('wld3',e)}},2300)}catch(e){}})}catch(e){console.error('wld3 year',e)}
window._wd3={TICK,rpsDuel,meridian,bolts,realm,auction,terr,storm,live,dream,jar,sync,alien,contra,sysTick,nemTick,maskTick,sectTick,ladTick,qiTick,tribTick,realmTick,aucTick,formTick,terrTick,tourTick,liveTick,lottoTick,aiTick,mechaTick,alienTick,contraTick,letterTick,hauntTick};
})()}catch(e){console.error('wld3',e)}
try{wReady('wld3')}catch(e){}
