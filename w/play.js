// ============================================================
// /w/play.js 🎮 ระบบเล่นจริง — กิจกรรมที่ผู้เล่นตัดสินใจเองและผลตามติดหลายปี (โหลดเบื้องหลัง 3.2 วิ)
//  ทุกโลก: ⚔️ คู่ปรับประจำชีวิต (ดวลแบบอ่านท่าทาง 3 ท่า) · 🧬 มรดกข้ามชาติ (สืบได้หลายชาติ)
//  🏙️ ยุคปัจจุบัน: 🏪 เปิดร้าน (ราคา/การตลาด/สาขา/งบรายปี) · 📈 พอร์ตลงทุน (หุ้น คริปโต ทอง แชร์ลูกโซ่ + ข่าวให้เดา)
//  ⚔️ ยุทธภพ: 🏯 ตั้งสำนัก รับศิษย์ (ซื่อสัตย์/ทะเยอทะยาน/ขี้เกียจ/อัจฉริยะ) · 🏆 ศึกชิงเจ้ายุทธภพ (สายแข่ง 4 รอบ)
//  ☁️ เทพเซียน/ทะลุฟ้าดารา: ⚡ ฝ่าทัณฑ์สวรรค์ 9 ระลอก · 🌀 แดนลับ (ประตู 3 บาน · หักหลังได้) · 🏆 ประลองชิงอันดับ
//  🔮 แฟนตาซี: 🛡️ ปาร์ตี้ผจญภัย (ความสนิท · ตายถาวร · เควสส่วนตัว) · 🧪 ห้องวิจัยผสมธาตุ · 📝 สอบปลายภาค · 🕳️ ดันเจี้ยนลงลึก
//  🌉 นครม่านหมอก: 🔎 คดีให้ไขเอง (เลือกสืบ 3 จาก 5 เบาะแส แล้วชี้ตัว)  🐾 สัตว์: 👑 ชิงจ่าฝูง · 🧭 อพยพ · ฝูงอื่นบุก
//  ⭕ จิตวิญญาณยุทธ์: 🏟️ ศึกทีมระดับทวีป (จัดตำแหน่งตามแพ้ทาง)  🔁 ผู้ย้อนกาล: ⏳ แก้อนาคตที่จำได้ + ผลกระทบลูกโซ่
//  เมนู 🎮 กิจกรรม เรียกเล่นเองได้ · ระหว่างเปิดหน้าต่างเวลาหยุด · ออโต้ข้ามกิจกรรมโต้ตอบ
// ============================================================
try{(()=>{
const P=window._pl={};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const E=s=>{try{return esc(String(s))}catch(e){return String(s)}},F=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const AUTO=()=>{try{return typeof auto!=='undefined'&&!!auto}catch(e){return false}};
const busy=()=>{try{return !!(choice._cur||(typeof modalOpen!=='undefined'&&modalOpen))}catch(e){return false}};
const whenFree=(f,n,fail)=>{n=n||0;if(busy()&&n<90)return setTimeout(()=>whenFree(f,n+1,fail),800);if(n>=90||!S||!S.alive){if(fail)fail();return}try{f()}catch(e){console.error('play',e);if(fail)fail()}};
const WK=()=>{try{if(!S)return'';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.mw){if(S.mw.kid)return'';if(S.mw.ani)return'';if(S.mw.fan)return'fan';if(S.mw.fog)return'fog';if(S.mw.sky)return'sky';return'mw'}if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'};
const FW=()=>{try{return S.mw.fan.w}catch(e){return''}};
const ST=()=>{if(!S.pl)S.pl={v:1,cd:{},yr:-1};return S.pl};
const CD=(k,y)=>{const t=ST().cd[k];return t==null||S.age-t>=y},SET=k=>{ST().cd[k]=S.age};
const BU={murim:1500,xian:1500,loop:1500,god:1500,sky:600,soul:3000,fan:90,fog:40,mw:20000,beast:0};
const CUR=w=>({mw:'บาท',fan:'เหรียญทอง',fog:'เหรียญเงิน',sky:'เหรียญ',soul:'เหรียญทอง'}[w]||'ตำลึง');
const PW=()=>{const w=WK();if(w==='fan'){const K=S.mw.fan;return Math.max(1,+K.pw||1)}return Math.max(1,+S.power||1)};
// ---------- รางวัล (ปรับตามโลก) ----------
function rw(o){const w=WK(),t=[];o=o||{};P._rw=1;
 if(o.m){const base=Math.max(BU[w]||0,(S.money||0)*.04),v=Math.round(base*o.m);if(v&&BU[w]){S.money=Math.max(0,(S.money||0)+v);t.push((v>0?'💰 +':'💸 −')+F(Math.abs(v))+' '+CUR(w))}}
 if(o.p){if(w==='fan'){const K=S.mw.fan,d=Math.max(1,Math.round(Math.max((+K.pw||1)*Math.abs(o.p)/100,Math.abs(o.p)*.5)))*Math.sign(o.p);K.pw=Math.max(1,(+K.pw||1)+d);t.push('⚔️ พลัง '+(d>0?'+':'')+d)}else if(w!=='mw'){const d=Math.max(1,Math.round((+S.power||1)*Math.abs(o.p)/100))*Math.sign(o.p);S.power=Math.max(1,(+S.power||1)+d);t.push('⚔️ พลัง '+(d>0?'+':'')+F(d))}}
 if(o.f){S.fame=Math.max(0,(S.fame||0)+o.f);t.push('🌟 ชื่อเสียง '+(o.f>0?'+':'')+o.f)}
 if(o.j){try{joy(o.j)}catch(e){}t.push((o.j>0?'😊 +':'😞 ')+o.j)}
 if(o.h){const mx=Math.max(10,+S.maxHp||100),d=Math.round(mx*o.h/100);S.hp=cl((+S.hp||mx)+d,1,mx);t.push('❤️ '+(d>0?'+':'')+d)}
 return t.length?` <span class="plTg">(${t.join(' · ')})</span>`:''}
const say=(t,c)=>{try{log(t,c||'')}catch(e){}};
// ---------- ชื่อ ----------
const NM={murim:['หลี่เฟิง','ซูอวิ๋น','หลินเซียว','ถังอี้','เยี่ยไป๋','มู่หรง','ฮั่วเจิ้น','จ้าวหยาง','ลั่วเฉิน','ไป๋เซวี่ย','เซี่ยโหว','หวังเจี๋ย','อวี๋ซิน','กู้ชิงหลาน','เหยียนอู๋','ตงหยาง','หลัวหมิง','เผยอิง','ซือหม่าเหลียง','จินหลง'],xian:['ฉินอู่ซวง','ลู่เสวียน','เยว่หลิง','จางเทียน','เฟิงอวี่','เหอเหลียน','ไป๋เจ๋อ','ซูเหยียน','หยุนเซียว','หลิวหรูเยียน','เซียวเฉิน','มู่ชิงหว่าน','หลงเฉวียน','จี้อู๋หยา','เวินจื่อ','ชูหลิง'],
 fan:['เรน','ไลล่า','กาเรธ','เซรีน','ฟินน์','มิร่า','อัลดริก','นีน่า','คาเอล','โรซาลี','ทอร์น','ไอริส','ลูเซียส','เอลวีน่า','บรอค','ซีเลน','โอเวน','เทสซ่า','ไรแลน','เฟรยา'],mw:['ภูมิ','แพรว','เจมส์','ฝน','ต้นข้าว','มายด์','บอส','ใบเตย','กันต์','พลอย'],
 fog:['วิกเตอร์ เกรย์','เอลีนอร์ แบล็ก','ร้อยตำรวจโทอาร์เธอร์','มาดามโรส','หมอเฮนรี่','คุณนายวินเทอร์'],beast:['เขี้ยวเงิน','หูขาด','ตาเดียว','หางดำ','เสือแผลเป็น','เขาโค้ง'],
 soul:['หลินเยว่','ซ่งหาน','เฉินซู่','หลัวอิง','ฟางจื่อ','เหมยเสวี่ย','กู่หลิง','เจียงเฉิง','ไป๋ซือ','เถียนหมิ่น'],sky:['ราชันย์เพลิง','ฟ้าคราม','อาทิตย์ดับ','เงาดาว','ศรสายฟ้า'],loop:['ผู้จดจำ','คนแปลกหน้าในความฝัน']};
const nm=w=>{const pool=NM[w]||NM[w==='god'?'xian':'murim']||NM.murim;let u=[];try{u=ST().nu=ST().nu||[]}catch(e){}const L=pool.filter(x=>!u.includes(x));const n=pk(L.length?L:pool);try{u.push(n);if(u.length>40)u.shift()}catch(e){}return n};
// ---------- หน้าต่าง ----------
let H=[];
P.b=i=>{const f=H[i];if(f){try{f()}catch(e){console.error('play btn',e);try{closeM()}catch(x){}}}};
function show(o){H=[];const bt=(o.btns||[]).map((b,i)=>{H.push(b.f);return `<button class="opt plB ${b.cls||''}" ${b.dis?'disabled':''} onclick="_pl.b(${i})">${b.t}${b.s?`<small>${b.s}</small>`:''}</button>`}).join('');
 const x=o.noX?'':`<button class="xbtn" onclick="${o.onX?'_pl.b('+(H.push(o.onX)-1)+')':'closeM()'}">✕</button>`;
 modal(`${x}<div class="plW ${o.cls||''}"><div class="plH"><i>${o.ic||'🎮'}</i><div><b>${o.t}</b>${o.sub?`<small>${o.sub}</small>`:''}</div></div>${o.body?`<div class="plBd">${o.body}</div>`:''}<div class="plBs">${bt}</div></div>`,'play')}
P.show=show;const done=()=>{if(P._rw){P._rw=0;try{window.dispatchEvent(new Event('pl:done'))}catch(e){}}try{closeM()}catch(e){}try{render()}catch(e){}try{saveGame()}catch(e){}};
const bar=(v,m,c)=>`<div class="plBar"><span style="width:${cl(v/m*100,0,100)}%;background:${c||'#e65'}"></span><em>${Math.max(0,Math.round(v))}/${m}</em></div>`;
const hearts=(n,m,a,b)=>`<span class="plHt">${a.repeat(Math.max(0,n))}${b.repeat(Math.max(0,m-n))}</span>`;
// ---------- ⚔️ ดวลอ่านท่าทาง (ใช้ร่วม) ----------
const MV={a:0,d:1,f:2},BEAT={a:'f',f:'d',d:'a'};
const MVN={murim:['⚔️ บุกตรง','🛡️ ตั้งรับ','🌀 หลอกล่อ'],xian:['⚔️ ปล่อยกระบี่บิน','🛡️ ม่านปราณ','🌀 ร่างแยกลวงตา'],sky:['⚔️ บุกตรง','🛡️ ตั้งรับ','🌀 หลอกล่อ'],god:['⚔️ ปล่อยกระบี่บิน','🛡️ ม่านปราณ','🌀 ร่างแยกลวงตา'],loop:['⚔️ บุกตรง','🛡️ ตั้งรับ','🌀 หลอกล่อ'],
 fan:['⚔️ ฟันเข้าใส่','🛡️ โล่เวท','🌀 เวทลวงตา'],mw:['🔥 ทุ่มสุดตัว','🧱 เล่นเซฟ','🎭 เล่นเกมจิตวิทยา'],fog:['🔥 จี้ถามตรงๆ','🧱 ฟังเงียบๆ','🎭 วางกับดักคำพูด'],beast:['💢 พุ่งกัด','🐾 ถอยหลบ','👀 ขู่ล่อ'],soul:['⚔️ ทักษะวิญญาณบุก','🛡️ วงแหวนป้องกัน','🌀 ทักษะควบคุม']};
const TELL={a:['ย่อตัวลงเหมือนเตรียมพุ่งเข้ามา','สายตาจับจ้องอยู่ที่คุณไม่วางตา','หายใจแรงขึ้นจนเห็นไหล่ขยับ'],d:['ยืนนิ่งไม่ขยับแม้แต่นิ้วเดียว','ยกแขนขึ้นบังตัวไว้ก่อน','รอให้คุณเป็นฝ่ายเข้าหา'],f:['ยิ้มมุมปากเหมือนรู้อะไรบางอย่าง','ขยับเท้าไปมาไม่อยู่สุข','ทำทีเหมือนเปิดช่องว่างให้']};
function duel(o){// o:{opp,ic,t,ratio,bias:{a,d,f},hp,onEnd(win,st)}
 const w=WK(),mv=MVN[w]||MVN.murim,D={me:o.hp||3,op:o.hp||3,mx:o.hp||3,r:0,lg:[]};const bias=o.bias||{a:1,d:1,f:1};
 const nx=()=>{const tot=bias.a+bias.d+bias.f;let x=Math.random()*tot;return x<bias.a?'a':x<bias.a+bias.d?'d':'f'};
 let nm_=nx();
 const draw=()=>{const real=Math.random()<.72;const tk=real?nm_:pk(['a','d','f']);const tell=pk(TELL[tk]);
  show({ic:o.ic||'⚔️',t:o.t||('ดวลกับ '+E(o.opp)),sub:o.sub||'',noX:1,body:`<div class="plDu"><div><b>คุณ</b>${hearts(D.me,D.mx,'❤️','🖤')}</div><div class="vs">VS</div><div><b>${E(o.opp)}</b>${hearts(D.op,D.mx,'❤️','🖤')}</div></div>
   <p class="plTell">👁️ ${E(o.opp)}${tell}</p>${D.lg.length?`<div class="plLg">${D.lg.slice(-3).join('<br>')}</div>`:'<p class="tag2">⚔️ บุก ชนะ 🌀 หลอกล่อ · 🌀 หลอกล่อ ชนะ 🛡️ ตั้งรับ · 🛡️ ตั้งรับ ชนะ ⚔️ บุก<br>ท่าทางของคู่ต่อสู้ตรงกับท่าที่จะออกจริงราว 7 ใน 10 ครั้ง</p>'}`,
   btns:['a','d','f'].map(k=>({t:mv[MV[k]],f:()=>hit(k)}))})};
 const hit=k=>{const e=nm_;D.r++;let res;
  if(BEAT[k]===e){D.op--;res=`รอบ ${D.r}: คุณ ${mv[MV[k]]} สวน ${mv[MV[e]]} — <b style="color:#7d7">โดน!</b>`}
  else if(BEAT[e]===k){D.me--;res=`รอบ ${D.r}: ${E(o.opp)} ${mv[MV[e]]} แก้ทาง ${mv[MV[k]]} ของคุณ — <b style="color:#f77">เสียท่า</b>`}
  else{const r=o.ratio||1,p=r/(1+r);if(Math.random()<.5){if(Math.random()<p){D.op--;res=`รอบ ${D.r}: ออกท่าเดียวกัน แต่พลังคุณเหนือกว่า — <b style="color:#7d7">โดน!</b>`}else{D.me--;res=`รอบ ${D.r}: ออกท่าเดียวกัน แต่${E(o.opp)}แรงกว่า — <b style="color:#f77">เสียท่า</b>`}}else res=`รอบ ${D.r}: ออกท่าเดียวกัน ต่างฝ่ายต่างถอย`}
  D.lg.push(res);nm_=nx();
  if(D.op<=0||D.me<=0||D.r>=12){const win=D.op<=0||(D.r>=12&&D.me>D.op);try{o.onEnd(win,D)}catch(x){console.error(x);done()}return}draw()};
 if(AUTO()){let r=o.ratio||1;const win=Math.random()<r/(1+r);try{o.onEnd(win,D)}catch(x){done()}return}
 draw()}
P.duel=duel;
// ================= ⚔️ คู่ปรับประจำชีวิต (ทุกโลก) =================
const RVD={murim:'ศิษย์สำนักคู่แข่งที่เกิดปีเดียวกับคุณ',xian:'ศิษย์อัจฉริยะจากสำนักข้างเขา',god:'ศิษย์อัจฉริยะจากสำนักข้างเขา',sky:'อัจฉริยะจากตระกูลคู่แข่ง',loop:'คนเดียวในโลกที่ดูเหมือนจะจำชาติก่อนได้เหมือนคุณ',
 fan:'นักผจญภัยที่ขึ้นอันดับพร้อมคุณทุกครั้ง',mw:'เพื่อนสมัยเรียนที่แข่งกับคุณทุกเรื่องตั้งแต่ ป.1',fog:'นักสืบจากสำนักงานฝั่งตรงข้ามถนน',beast:'ตัวผู้จากฝูงข้างเคียงที่อายุเท่ากัน',soul:'ผู้ควบคุมวิญญาณยุทธ์จากโรงเรียนคู่แข่ง'};
const RVN={murim:['เพิ่งชนะศึกประลองระดับมณฑล','ได้รับตำแหน่งศิษย์สายตรง','ฝ่าด่านลมปราณขั้นใหม่','ปราบโจรภูเขาทั้งรังคนเดียว'],xian:['ทะลวงขั้นก่อนคุณหนึ่งก้าว','ได้สมบัติวิเศษจากแดนลับ','ถูกผู้อาวุโสรับเป็นศิษย์ปิดประตู'],
 fan:['ปราบมังกรน้อยได้','ขึ้นแรงก์ A ที่กิลด์','ได้ดาบเวทจากดันเจี้ยนชั้นลึก'],mw:['ได้เลื่อนตำแหน่งเป็นผู้จัดการ','ซื้อคอนโดใจกลางเมือง','ลงรูปเที่ยวญี่ปุ่นทุกสามเดือน','เปิดบริษัทของตัวเอง'],fog:['ไขคดีฆาตกรรมห้องปิดตายได้','ได้ลงหน้าหนึ่งหนังสือพิมพ์'],
 beast:['ชนะการต่อสู้กับหมาป่าแก่','ได้คู่ใหม่สองตัว','ยึดลำธารทางเหนือได้'],soul:['ได้วงแหวนวิญญาณพันปี','ชนะการแข่งระดับเมือง'],sky:['ทะลวงขั้นดาวใหม่','ได้รับคัมภีร์จากหอดาว'],loop:['เปลี่ยนเหตุการณ์ที่คุณจำได้ไปหนึ่งเรื่อง','ปรากฏตัวในที่ที่คุณกำลังจะไป']};
function rvStart(){const w=WK(),st=ST(),n=nm(w);if(st.rv||!w)return;st.rv={n,w,rel:0,W:0,L:0,met:0,nx:S.age+R(3,5)};
 show({ic:'⚔️',t:'คู่ปรับประจำชีวิต',sub:RVD[w]||'',body:`<p><b>${E(n)}</b> โผล่มาตรงหน้าคุณ ${pk(['ทั้งที่ไม่มีใครเชิญ','พร้อมรอยยิ้มที่ดูไม่ค่อยจริงใจ','แล้วมองคุณตั้งแต่หัวจรดเท้า'])} "ได้ยินชื่อมานาน วันนี้ขอดูหน่อยว่าเก่งจริงไหม"</p><p class="tag2">คนนี้จะโผล่มาแข่งกับคุณไปตลอดชีวิต ท่าทีของคุณจะเปลี่ยนว่าสุดท้ายเขาจะเป็นศัตรูตัวฉกาจ หรือเพื่อนตาย</p>`,
  btns:[{t:'🤝 ยื่นมือทักทาย',s:'เริ่มแบบมิตร',f:()=>{st.rv.rel+=2;say(`🤝 คุณยื่นมือให้${E(n)} เขาลังเลอยู่ครู่หนึ่งก่อนจับ`+rw({j:2}),'good');done()}},
   {t:'🔥 รับคำท้าเดี๋ยวนี้',s:'ดวลกันเลย',f:()=>rvDuel('first')},
   {t:'😶 เดินผ่านไปเฉยๆ',s:'ทำให้เขาหงุดหงิด',f:()=>{st.rv.rel-=2;say(`😶 คุณเดินผ่าน${E(n)}ไปเหมือนไม่เห็น เขากัดฟันจนได้ยินเสียง`);done()}}]})}
function rvDuel(tag){const st=ST(),v=st.rv,w=WK();const ratio=cl(.75+Math.random()*.6,.5,1.6);
 duel({opp:v.n,ic:'⚔️',t:tag==='final'?'⚔️ ดวลครั้งสุดท้ายกับ '+E(v.n):'ดวลกับคู่ปรับ '+E(v.n),sub:`สถิติ ชนะ ${v.W} · แพ้ ${v.L}`,ratio,bias:{a:1.4,d:1,f:1},hp:tag==='final'?4:3,onEnd:win=>{
  if(win){v.W++;v.rel+=tag==='final'?0:1}else{v.L++;v.rel-=1}
  if(tag==='final'){if(win)say(`🏆 คุณชนะ${E(v.n)}ในการดวลครั้งสุดท้าย เขาทรุดลงแล้วหัวเราะ "ทั้งชีวิตฉันวิ่งตามหลังแกมาตลอด"`+rw({f:120,p:8,j:8}),'epic');else say(`💔 ${E(v.n)}ชนะคุณในการดวลครั้งสุดท้าย แต่ก่อนจากไปเขาวางยาหรือของรักที่สุดไว้ข้างตัวคุณ`+rw({h:-35,f:40,j:-4}),'bad');v.end=1}
  else say(win?`⚔️ คุณชนะ${E(v.n)} (${v.W}-${v.L}) เขาเดินจากไปพร้อมสัญญาว่า "ครั้งหน้าไม่รอดแน่"`+rw({f:30,p:3,j:3}):`🩹 ${E(v.n)}ชนะคุณ (${v.W}-${v.L}) แล้วชี้หน้า "ไปฝึกมาใหม่"`+rw({h:-12,j:-2}),win?'good':'');
  done()}})}
function rvMeet(){const st=ST(),v=st.rv,w=v.w;v.met++;v.nx=S.age+R(3,6);
 if(S.age>=55||v.met>=6)return rvFinal();
 const news=pk(RVN[w]||RVN.murim);
 show({ic:'⚔️',t:'ข่าวของ '+E(v.n),sub:`พบกันครั้งที่ ${v.met} · ชนะ ${v.W} แพ้ ${v.L} · ความสัมพันธ์ ${v.rel>=3?'💚 เพื่อนคู่แข่ง':v.rel<=-3?'💢 ศัตรู':'😐 ก้ำกึ่ง'}`,
  body:`<p>${E(v.n)}${news} แล้วก็มาปรากฏตัวต่อหน้าคุณอีกครั้ง</p>`,
  btns:[{t:'⚔️ ท้าดวล',s:'ชนะได้ชื่อเสียง แพ้เจ็บตัว',f:()=>rvDuel()},
   {t:'🤝 ชวนร่วมมือทำงานใหญ่',s:v.rel>=1?'เขาน่าจะยอม':'เขาอาจไม่ไว้ใจ',f:()=>{const ok=Math.random()<cl(.35+v.rel*.12,.1,.9);if(ok){v.rel+=2;say(`🤝 คุณกับ${E(v.n)}ร่วมมือกันจนงานใหญ่สำเร็จ ทุกคนพูดถึงคู่หูที่เคยเป็นศัตรู`+rw({m:2.5,f:50,j:4}),'good')}else{v.rel-=1;say(`🗡️ กลางทาง${E(v.n)}ฉกผลงานไปคนเดียว คุณเหลือแค่ความโกรธ`+rw({j:-4}),'bad')}done()}},
   {t:'🍶 นั่งคุยกันเฉยๆ',s:'ค่อยๆ ปรับความสัมพันธ์',f:()=>{v.rel+=1;say(`🍶 คุณกับ${E(v.n)}นั่งคุยกันจนดึก เป็นครั้งแรกที่ไม่ได้แข่งอะไรกันเลย`+rw({j:3}));done()}},
   {t:'🙈 หลบหน้า',f:()=>{v.rel-=1;done()}}]})}
function rvFinal(){const st=ST(),v=st.rv;v.end=1;
 if(v.rel>=3){show({ic:'💚',t:'บทสุดท้าย: เพื่อนตาย',body:`<p>${E(v.n)}มาหาคุณในวันที่ผมของทั้งสองคนเริ่มขาว มือถือของขวัญชิ้นเล็กที่ห่อมาอย่างเงอะงะ "ถ้าไม่มีแก ฉันคงไม่มาไกลขนาดนี้"</p>`,btns:[{t:'🍶 ดื่มให้กับทุกครั้งที่เราแข่งกัน',f:()=>{say(`💚 คุณกับ${E(v.n)}นั่งไล่สถิติกันทั้งคืน ชนะ ${v.W} แพ้ ${v.L} ต่างฝ่ายต่างเถียงว่าครั้งนั้นไม่นับ`+rw({j:12,f:60,h:15}),'epic');done()}}]})}
 else if(v.rel<=-3){show({ic:'💢',t:'บทสุดท้าย: ศัตรูตัวฉกาจ',body:`<p>${E(v.n)}ส่งจดหมายท้าดวลครั้งสุดท้าย "ทั้งชีวิตเรายังไม่เคยจบกันจริงๆ" คราวนี้แพ้แล้วเจ็บหนักแน่</p>`,btns:[{t:'⚔️ รับคำท้า',f:()=>rvDuel('final')},{t:'🕊️ ส่งจดหมายขอยุติ',s:'ไม่สู้ แต่เสียหน้า',f:()=>{say(`🕊️ ${E(v.n)}อ่านจดหมายของคุณแล้วเผาทิ้ง แต่ไม่เคยมาหาอีกเลย`+rw({f:-40,j:2}));done()}}]})}
 else show({ic:'🤝',t:'บทสุดท้าย: คู่แข่งที่เคารพกัน',body:`<p>${E(v.n)}ประกาศวางมือ ก่อนไปเขาแวะมาหาคุณ ยืนมองหน้ากันนาน แล้วพยักหน้าให้กันครั้งเดียว</p>`,btns:[{t:'🙏 พยักหน้าตอบ',f:()=>{say(`🤝 ${E(v.n)}จากไปแล้ว สถิติตลอดชีวิต ชนะ ${v.W} แพ้ ${v.L}`+rw({j:5,f:30}),'good');done()}}]})}
// ================= 🧬 มรดกข้ามชาติ =================
const LGK='pl_leg',LGN='pl_gen';
const HEIR={murim:'กระบี่ประจำตัว',xian:'แหวนเก็บของ',god:'แหวนเก็บของ',sky:'เศษดาวตก',fan:'จี้เวทมนตร์',mw:'นาฬิกาข้อมือเก่า',fog:'สมุดบันทึกคดี',beast:'ขนสีทองหนึ่งกระจุก',soul:'เศษวงแหวนวิญญาณ',loop:'นาฬิกาทรายร้าว'};
function legSave(){try{const w=WK()||'murim';const ks=[['p',+S.power||0,1],['m',+S.money||0,BU[w]?1/BU[w]*40:0],['f',+S.fame||0,1/8]].map(x=>[x[0],x[1]*x[2]]).sort((a,b)=>b[1]-a[1]);
 const g=+(localStorage.getItem(LGN)||0);localStorage.setItem(LGK,JSON.stringify({w,n:S.name||'คนในอดีต',a:S.age|0,k:ks[0][0],it:HEIR[w]||'ของที่ระลึก',g}))}catch(e){}}
function legOffer(){let L=null;try{L=JSON.parse(localStorage.getItem(LGK)||'null')}catch(e){}const st=ST();st.leg=1;if(!L)return;
 const g=cl((L.g|0)+1,1,6),pow={p:4+g*2,m:1.5+g,f:20+g*15}[L.k]||5,ktx={p:'พลัง',m:'ทรัพย์สิน',f:'ชื่อเสียง'}[L.k];
 show({ic:'🧬',t:'มรดกจากชาติก่อน',sub:`สายมรดกต่อเนื่อง ${g} ชาติ`,body:`<p>คืนหนึ่งคุณฝันเห็น<b>${E(L.n)}</b> ผู้จากไปตอนอายุ ${L.a} ปี เขายื่น<b>${E(L.it)}</b>ให้ ตื่นมามันวางอยู่ข้างหมอนจริงๆ</p><p class="tag2">ชาติที่แล้วโดดเด่นด้าน${ktx} · ยิ่งรับต่อกันหลายชาติ มรดกยิ่งแรง</p>`,
  btns:[{t:'🫴 รับมรดก',s:`เสริม${ktx}ตั้งแต่ยังเด็ก`,f:()=>{localStorage.setItem(LGN,g);localStorage.removeItem(LGK);st.legG=g;say(`🧬 คุณรับ${E(L.it)}จากชาติก่อน (สายมรดก ${g} ชาติ)`+rw(L.k==='p'?{p:pow}:L.k==='m'?{m:pow}:{f:pow}),'epic');done()}},
   {t:'🌫️ ปล่อยให้อดีตจบไป',s:'สายมรดกขาด · ใจเบา',f:()=>{localStorage.setItem(LGN,0);localStorage.removeItem(LGK);say('🌫️ คุณวางของชิ้นนั้นลงในแม่น้ำ แล้วรู้สึกเบาเหมือนเพิ่งเกิดใหม่จริงๆ'+rw({j:8}));done()}}]})}
{const _cd=window.checkDeath;if(typeof _cd==='function')window.checkDeath=function(){const a=!!(S&&S.alive);const r=_cd.apply(this,arguments);try{if(a&&S&&!S.alive&&!(S.pl&&S.pl.legSv)){ST().legSv=1;legSave()}}catch(e){}return r}}
// ================= 🏪 เปิดร้าน (ยุคปัจจุบัน) =================
const SHT={cafe:['☕','ร้านกาแฟ',1],rice:['🍗','ร้านข้าวมันไก่',.8],cloth:['👕','ร้านเสื้อผ้า',1.2]},SHL={soi:['ในซอย',.6,.5],uni:['หน้ามหาวิทยาลัย',1,1],mall:['ในห้าง',1.6,2.2]};
const cpi=()=>{try{return (S.mw.L&&S.mw.L.cpi)||1}catch(e){return 1}};
function shopOpen(){const c=Math.round(300000*cpi());
 show({ic:'🏪',t:'เปิดร้านของตัวเอง',sub:`ทุนเปิดร้านราว ${F(c)} บาท`,body:'<p>คุณเก็บเงินมานานพอแล้ว ถึงเวลาเป็นเถ้าแก่เสียที จะขายอะไรดี</p>',btns:[...Object.keys(SHT).map(k=>({t:SHT[k][0]+' '+SHT[k][1],f:()=>shopLoc(k,c)})),{t:'ยังไม่พร้อม',f:()=>{SET('shopAsk');done()}}]})}
function shopLoc(k,c){show({ic:SHT[k][0],t:'เลือกทำเล',body:'<p>ทำเลดีค่าเช่าแพง ทำเลถูกคนเดินน้อย</p>',btns:Object.keys(SHL).map(l=>({t:'📍 '+SHL[l][0],s:`คนเดิน ${['น้อย','ปานกลาง','เยอะมาก'][Object.keys(SHL).indexOf(l)]} · ค่าเช่า ${F(SHL[l][2]*30000*cpi())}/ปี`,f:()=>{if((S.money||0)<c){S.money=0}else S.money-=c;ST().shop={k,l,rep:40,y:0,br:1,cash:0,last:null,mgr:0};say(`🏪 เปิด${SHT[k][1]}${SHL[l][0]}วันแรก ญาติมาอุดหนุนกันครบ`+' <span class="plTg">(💸 −'+F(c)+' บาท)</span>','good');done()}}))})}
const SHEV=[['😐','ปีนี้ไม่มีอะไรพิเศษ',1,0],['🥊','ร้านแบบเดียวกันมาเปิดตรงข้าม',.75,0],['📱','มีคนรีวิวร้านคุณจนไวรัล',1.45,8],['🏠','เจ้าของตึกขึ้นค่าเช่า',1,0,'rent'],['🧑‍🍳','พนักงานฝีมือดีลาออก',.85,-4],['🌧️','ฝนตกทั้งปี คนไม่ค่อยออกจากบ้าน',.8,0],['⭐','อินฟลูเอนเซอร์มาถ่ายคลิปที่ร้าน',1.3,5]];
function shopYear(){const st=ST(),s=st.shop;if(!s)return;s.y++;const ev=pk(SHEV);s.ev=ev;
 if(s.mgr||AUTO()){shopCalc('mid','none',1);return}
 const L=s.last?`<div class="plSum">ปีที่แล้ว: ขาย ${F(s.last.rev)} · ต้นทุน ${F(s.last.cost)} · <b style="color:${s.last.pf>=0?'#7d7':'#f77'}">${s.last.pf>=0?'กำไร':'ขาดทุน'} ${F(Math.abs(s.last.pf))}</b> บาท</div>`:'';
 show({ic:SHT[s.k][0],t:`${SHT[s.k][1]}${SHL[s.l][0]} · ปีที่ ${s.y}`,sub:`⭐ ชื่อเสียงร้าน ${s.rep}/100 · ${s.br} สาขา`,body:`${L}<p>${ev[0]} ${ev[1]}</p><p><b>ปีนี้จะตั้งราคาแบบไหน</b></p>`,
  btns:[{t:'💸 ราคาถูก',s:'คนเยอะ กำไรต่อชิ้นบาง',f:()=>shopAct('low')},{t:'⚖️ ราคากลาง',f:()=>shopAct('mid')},{t:'💎 ราคาแพง',s:'คนน้อย กำไรต่อชิ้นหนา ร้านดังจะได้เปรียบ',f:()=>shopAct('high')}]})}
function shopAct(pr){const s=ST().shop,c=Math.round(cpi()*1);
 show({ic:SHT[s.k][0],t:'ปีนี้จะลงแรงกับอะไร',btns:[{t:'📣 ทำการตลาด',s:`จ่าย ${F(40000*c)} · ดันชื่อเสียงร้าน`,f:()=>shopCalc(pr,'ad')},{t:'🧑‍🍳 จ้างคนเพิ่ม',s:`จ่าย ${F(90000*c)} · รับลูกค้าได้มากขึ้น`,f:()=>shopCalc(pr,'staff')},{t:'🧪 ปรับเมนู/สินค้าใหม่',s:'ลุ้น อาจปังหรือแป้ก',f:()=>shopCalc(pr,'menu')},
  {t:'🏬 ขยายสาขา',s:s.rep>=60?`ลงทุน ${F(400000*c)}`:'ต้องมีชื่อเสียงร้าน 60+',dis:s.rep<60,f:()=>shopCalc(pr,'branch')},{t:'🤵 จ้างผู้จัดการดูแลแทน',s:'ไม่ต้องตัดสินใจทุกปี กำไรลดลงนิดหน่อย',f:()=>{s.mgr=1;shopCalc(pr,'none')}},{t:'🔒 ปิดกิจการ',f:()=>shopClose()}]})}
function shopCalc(pr,act,quiet){const s=ST().shop,c=cpi(),ev=s.ev||SHEV[0],T=SHT[s.k],L=SHL[s.l];
 let rep=s.rep,extra=0,note='';
 if(act==='ad'){extra+=40000*c;rep+=R(4,10);note='📣 ป้ายโฆษณากับโพสต์สปอนเซอร์เรียกลูกค้าใหม่'}
 if(act==='staff'){extra+=90000*c;s.cap=(s.cap||1)+.25;note='🧑‍🍳 ร้านรับลูกค้าได้มากขึ้น คิวสั้นลง'}
 if(act==='menu'){if(Math.random()<.5){rep+=R(6,14);note='🧪 สินค้าใหม่ขายดีจนหมดทุกวัน'}else{rep-=R(3,8);note='🧪 สินค้าใหม่ไม่มีใครสั่ง ต้องโละทิ้ง';extra+=15000*c}}
 if(act==='branch'){extra+=400000*c;s.br++;note='🏬 เปิดสาขาใหม่แล้ว ป้ายร้านมีคำว่า "สาขา 2" เป็นครั้งแรก'}
 rep=cl(rep+(ev[3]||0)+(pr==='high'&&rep<50?-3:0)+(pr==='low'?3:0),0,100);
 const dm={low:1.55,mid:1,high:.3+(rep/100)*.8}[pr],mg={low:.18,mid:.3,high:.45}[pr];
 const vol=950000*T[2]*L[1]*(.55+rep/100)*dm*ev[2]*(s.cap||1)*Math.min(s.br,1+(s.br-1)*.85)*(.85+Math.random()*.3)*c;
 const rent=L[2]*30000*c*s.br*(ev[4]==='rent'?1.3:1),staff=150000*c*s.br*(s.cap||1);
 const rev=Math.round(vol),cost=Math.round(rev*(1-mg)+rent+staff+extra),pf=Math.round((rev-cost)*(s.mgr?.85:1));
 S.money=(S.money||0)+pf;s.rep=rep;s.last={rev,cost,pf};
 if(S.money<-200000*c){say(`🔒 ${T[1]}ขาดทุนจนไปต่อไม่ไหว คุณต้องปิดร้านและขายอุปกรณ์ใช้หนี้`,'bad');S.money=0;ST().shop=null;return quiet?null:done()}
 const line=`${T[0]} ${T[1]}ปีที่ ${s.y}: ${ev[1]}${note?' · '+note:''} · ${pf>=0?'กำไร':'ขาดทุน'} ${F(Math.abs(pf))} บาท`;
 if(s.mgr||AUTO()){say(line,pf>=0?'':'bad');return}
 show({ic:T[0],t:pf>=0?'ปิดงบปีนี้: กำไร':'ปิดงบปีนี้: ขาดทุน',body:`<div class="plSum">ยอดขาย ${F(rev)} บาท<br>ต้นทุน+ค่าเช่า+ค่าแรง ${F(cost)} บาท<br><b style="font-size:1.15em;color:${pf>=0?'#7d7':'#f77'}">${pf>=0?'+':'−'}${F(Math.abs(pf))} บาท</b></div><p>${note||ev[0]+' '+ev[1]}</p><p class="tag2">⭐ ชื่อเสียงร้าน ${rep}/100</p>`,btns:[{t:'ตกลง',f:()=>{say(line,pf>=0?'good':'bad');done()}}]})}
function shopClose(){const s=ST().shop;const v=Math.round(80000*cpi()*s.br*(1+s.rep/100));S.money=(S.money||0)+v;say(`🔒 คุณเซ้งร้าน${SHT[s.k][1]}ต่อให้คนอื่น หลังทำมา ${s.y} ปี`+` <span class="plTg">(💰 +${F(v)} บาท)</span>`);ST().shop=null;done()}
// ================= 📈 พอร์ตลงทุน =================
const AS={s:['📊','หุ้น'],c:['🪙','คริปโต'],g:['🥇','ทองคำ'],p:['🎁','แชร์ลูกโซ่']};
const RG=[{n:'เศรษฐกิจคึกคัก',h:['ข่าว: บริษัทใหญ่รายงานกำไรสูงสุดเป็นประวัติการณ์','ข่าว: นักท่องเที่ยวกลับมาเต็มเมือง'],r:{s:[.08,.28],c:[-.1,.6],g:[-.06,.04]}},
 {n:'ฟองสบู่ใกล้แตก',h:['ข่าว: ใครๆ ก็พูดถึงการลงทุน แม้แต่วินมอเตอร์ไซค์หน้าซอย','ข่าว: ราคาสินทรัพย์ขึ้นติดต่อกันห้าปี นักวิเคราะห์บางคนเริ่มเตือน'],r:{s:[-.35,.1],c:[-.7,.2],g:[.0,.15]}},
 {n:'วิกฤต',h:['ข่าว: ธนาคารต่างประเทศแห่งหนึ่งล้ม','ข่าว: โรงงานทยอยปิด คนตกงานเพิ่มขึ้น'],r:{s:[-.4,-.1],c:[-.75,-.2],g:[.1,.3]}},
 {n:'ฟื้นตัวหลังวิกฤต',h:['ข่าว: ตลาดเงียบสนิท คนยังกลัวอยู่','ข่าว: รัฐอัดฉีดงบกระตุ้นเศรษฐกิจก้อนใหญ่'],r:{s:[.15,.45],c:[.2,1.5],g:[-.08,.05]}},
 {n:'ทรงตัว',h:['ข่าว: ไม่มีข่าวใหญ่อะไรเลยทั้งปี','ข่าว: นักวิเคราะห์ส่วนใหญ่บอกว่าปีนี้ "ไซด์เวย์"'],r:{s:[-.05,.1],c:[-.3,.4],g:[-.03,.06]}}];
function invYear(force){const st=ST();const I=st.inv=st.inv||{s:0,c:0,g:0,p:0,pY:0,on:1};const rg=pk(RG);I.rg=rg;
 if(AUTO()||(!force&&!(I.s+I.c+I.g+I.p))){invApply(1);return}
 invCard()}
function invCard(){const I=ST().inv;I.rg=I.rg||pk(RG);const rg=I.rg;const hint=Math.random()<.75?pk(rg.h):pk(pk(RG).h);const tot=I.s+I.c+I.g+I.p;
 const row=k=>`<div class="plIv"><span>${AS[k][0]} ${AS[k][1]}</span><b>${F(I[k])}</b><button class="mbtn" onclick="_pl.iv('${k}',1)">ซื้อ</button><button class="mbtn" onclick="_pl.iv('${k}',0)">ขาย</button></div>`;
 show({ic:'📈',t:'พอร์ตลงทุนปีนี้',sub:`เงินสด ${F(S.money||0)} บาท · ในพอร์ต ${F(tot)} บาท`,body:`<p class="plTell">📰 ${hint}</p>${Object.keys(AS).map(row).join('')}<p class="tag2">ซื้อ = ใช้เงินสด 20% · ขาย = ขายทั้งหมด · แชร์ลูกโซ่ปันผลปีละ 25% จนกว่าจะล้ม</p>`,
  btns:[{t:'✅ ปิดปี ดูผลตอบแทน',f:()=>invApply()}]})}
P.iv=(k,buy)=>{const I=ST().inv;if(buy){const v=Math.floor((S.money||0)*.2);if(v<1000)return toast('เงินสดไม่พอ');S.money-=v;I[k]+=v;if(k==='p'&&!I.pY)I.pY=0}else{S.money=(S.money||0)+I[k];I[k]=0;if(k==='p')I.pY=0}invCard()};
function invApply(quiet){const I=ST().inv,rg=I.rg||RG[4];const lines=[];let d=0;
 ['s','c','g'].forEach(k=>{if(!I[k])return;const r=rg.r[k][0]+Math.random()*(rg.r[k][1]-rg.r[k][0]);const ch=Math.round(I[k]*r);I[k]=Math.max(0,I[k]+ch);d+=ch;lines.push(`${AS[k][0]} ${AS[k][1]} ${r>=0?'+':''}${Math.round(r*100)}%`)});
 if(I.p){I.pY=(I.pY||0)+1;if(Math.random()<.12+I.pY*.12){lines.push(`🎁 แชร์ลูกโซ่ล้ม! แม่ทีมหนีไปต่างประเทศ เงิน ${F(I.p)} บาทหายหมด`);d-=I.p;I.p=0;I.pY=0}else{const g=Math.round(I.p*.25);S.money=(S.money||0)+g;d+=g;lines.push(`🎁 แชร์ลูกโซ่ปันผล +25% (${F(g)} บาท)`)}}
 if(!lines.length)return quiet?null:done();
 const txt=`📈 ปีนี้ตลาด "${rg.n}" · ${lines.join(' · ')}`;
 if(quiet||AUTO()){say(txt,d>=0?'':'bad');return}
 show({ic:'📈',t:`ปีนี้: ${rg.n}`,body:`<div class="plSum">${lines.join('<br>')}<br><b style="color:${d>=0?'#7d7':'#f77'}">รวม ${d>=0?'+':'−'}${F(Math.abs(d))} บาท</b></div>`,btns:[{t:'ตกลง',f:()=>{say(txt,d>=0?'good':'bad');done()}}]})}
// ================= 🏯 ตั้งสำนัก (ยุทธภพ / เทพเซียน) =================
const DT=[['ซื่อสัตย์','🤍'],['ทะเยอทะยาน','🔥'],['ขี้เกียจ','💤'],['อัจฉริยะ','✨']];
const mkDis=()=>{const t=pk(DT);return{n:nm(WK()),t:t[0],ic:t[1],tal:t[0]==='อัจฉริยะ'?R(65,95):t[0]==='ขี้เกียจ'?R(20,55):R(35,75),loy:t[0]==='ซื่อสัตย์'?R(65,90):t[0]==='ทะเยอทะยาน'?R(30,55):R(45,70)}};
function sectFound(){const w=WK(),a=pk(['เมฆา','กระบี่','พยัคฆ์','จันทรา','วายุ','บุปผา']),b=pk(['ม่วง','ทอง','หยก','เหล็ก','ขาว']),nms=[`สำนัก${a}${b}`,`พรรค${pk(['ดาบ','พิรุณ','อัคคี','ภูผา'])}${pk(['เงา','ฟ้า','ทมิฬ','สวรรค์'])}`,`หุบเขา${pk(['ร้อยบุปผา','หมื่นกระบี่','พันพยัคฆ์'])}`];
 show({ic:'🏯',t:'ตั้งสำนักของตัวเอง',body:`<p>ชื่อเสียงของคุณดังพอแล้ว มีคนมาคุกเข่าหน้าบ้านขอเป็นศิษย์ทุกเดือน ถึงเวลาตั้งสำนักเสียที จะใช้ชื่ออะไร</p>`,
  btns:[...nms.map(n=>({t:'🏯 '+n,f:()=>{ST().sect={n,dis:[mkDis()],rep:15,y:0};say(`🏯 ป้าย「${E(n)}」ถูกแขวนขึ้นหน้าประตู ศิษย์คนแรกคุกเข่าคารวะคุณ`+rw({f:60,j:6}),'epic');done()}})),{t:'ยังไม่ถึงเวลา',f:()=>{SET('sectAsk');done()}}]})}
function sectYear(){const st=ST(),T=st.sect;T.y++;T.dis=T.dis.filter(d=>!d.gone);
 const inc=Math.round(T.rep*.6+T.dis.reduce((a,d)=>a+d.tal,0)*.05);S.fame=(S.fame||0)+Math.round(T.rep/8);
 const sus=T.dis.find(d=>d.t==='ทะเยอทะยาน'&&d.loy<40&&!d.warn);
 const opts=[];
 if(sus)opts.push('sus');if(T.dis.length<6)opts.push('rec');opts.push('teach');if(T.rep>=25)opts.push('chal');
 const k=sus&&Math.random()<.7?'sus':pk(opts);
 if(AUTO()){say(`🏯 ${E(T.n)} ปีที่ ${T.y} · ศิษย์ ${T.dis.length} คน`+rw({m:inc/40}));return}
 const dl=T.dis.map(d=>`${d.ic} ${E(d.n)} <small>(${d.t} · พรสวรรค์ ${d.tal} · ภักดี ${d.loy})</small>`).join('<br>');
 const head={ic:'🏯',sub:`ปีที่ ${T.y} · ชื่อเสียงสำนัก ${T.rep} · ศิษย์ ${T.dis.length} คน`};
 if(k==='rec'){const a=mkDis(),b=mkDis();show(Object.assign(head,{t:E(T.n)+': มีคนมาขอเป็นศิษย์',body:`<p>เด็กสองคนคุกเข่าอยู่หน้าประตูสำนักมาสามวันแล้ว</p>`,btns:[a,b].map(d=>({t:`${d.ic} ${E(d.n)}`,s:`${d.t} · พรสวรรค์ ${d.tal}`,f:()=>{T.dis.push(d);T.rep+=2;say(`🏯 รับ${E(d.n)} (${d.t}) เป็นศิษย์`+rw({m:inc/40}));done()}})).concat([{t:'🚪 ไม่รับใคร',f:()=>{say('🏯 คุณปิดประตูสำนัก ศิษย์เดิมดูโล่งใจ'+rw({m:inc/40}));done()}}])}))}
 else if(k==='teach'){show(Object.assign(head,{t:E(T.n)+': ปีนี้จะสอนใครเป็นพิเศษ',body:`<p>${dl}</p>`,btns:T.dis.map(d=>({t:`${d.ic} ${E(d.n)}`,s:d.t,f:()=>{d.tal=cl(d.tal+R(4,10)*(d.t==='ขี้เกียจ'?.5:1),0,100);d.loy=cl(d.loy+R(6,14),0,100);T.dis.forEach(x=>{if(x!==d&&x.t==='ทะเยอทะยาน')x.loy-=R(3,8)});say(`📜 คุณถ่ายทอดวิชาให้${E(d.n)}ทั้งปี ศิษย์คนอื่นมองตาปริบๆ`+rw({m:inc/40,p:1}));done()}}))}))}
 else if(k==='chal'){const opp=pk(['สำนักกระบี่เหนือ','พรรคมารโลหิต','ตระกูลหนาน','หุบเขาไร้นาม']);show(Object.assign(head,{t:`${opp}มาท้าประลองชิงป้ายสำนัก`,body:'<p>ถ้าแพ้ ป้ายชื่อสำนักจะถูกปลดลง ใครจะลงสนาม</p>',btns:[{t:'⚔️ ลงเอง',s:'ดวลแบบอ่านท่า',f:()=>duel({opp:'ตัวแทน'+opp,ic:'🏯',ratio:1,bias:{a:1,d:1.3,f:1},onEnd:win=>{T.rep=cl(T.rep+(win?10:-12),0,100);say(win?`🏯 คุณเอาชนะตัวแทน${opp}ต่อหน้าศิษย์ทั้งสำนัก`+rw({f:80,m:inc/30}):`🏯 คุณแพ้ ป้ายสำนักถูกปลดลงหนึ่งเดือนก่อนซื้อคืน`+rw({m:-1.5,j:-5}),win?'good':'bad');done()}})},
  ...T.dis.slice(0,3).map(d=>({t:`${d.ic} ส่ง${E(d.n)}`,s:`พรสวรรค์ ${d.tal}`,f:()=>{const win=Math.random()<d.tal/100;T.rep=cl(T.rep+(win?8:-6),0,100);d.loy=cl(d.loy+(win?10:-5),0,100);if(win)d.tal=cl(d.tal+5,0,100);say(win?`🏯 ${E(d.n)}ชนะ! ศิษย์ทั้งสำนักโห่ร้อง`+rw({f:50,m:inc/40}):`🏯 ${E(d.n)}แพ้กลับมาพร้อมแผล`+rw({m:inc/50}),win?'good':'');done()}}))]}))}
 else if(k==='sus'){show(Object.assign(head,{t:`ศิษย์ ${E(sus.n)} มีพิรุธ`,body:`<p>มีคนเห็น${E(sus.n)}แอบเข้าหอคัมภีร์ตอนดึก แล้วคุยกับคนแปลกหน้าที่ประตูหลัง</p>`,btns:[
  {t:'🗣️ เรียกมาตักเตือน',f:()=>{sus.warn=1;if(Math.random()<.5){sus.loy+=25;say(`🙇 ${E(sus.n)}ก้มลงสารภาพ ว่าเขาแค่อยากเก่งเร็วกว่าคนอื่น`);}else{sus.gone=1;T.rep-=8;say(`🌑 คืนนั้น${E(sus.n)}หนีไปพร้อมคัมภีร์ประจำสำนัก ข่าวลือแพร่ไปทั่วยุทธภพ`+rw({f:-40,j:-6}),'bad')}done()}},
  {t:'🚪 ขับออกจากสำนัก',f:()=>{sus.gone=1;T.rep-=2;say(`🚪 คุณขับ${E(sus.n)}ออกจากสำนัก เขาหันกลับมามองด้วยสายตาที่คุณจำไปอีกนาน`);ST().sectFoe=sus.n;done()}},
  {t:'👀 แกล้งไม่รู้ แอบตามดู',f:()=>{sus.warn=1;if(Math.random()<.55){T.rep+=6;say(`🕵️ คุณตามไปเจอว่าคนแปลกหน้าคือสายลับสำนักคู่แข่ง จับได้คาหนังคาเขา ${E(sus.n)}ร้องไห้ขอโทษ`+rw({f:40}),'good');sus.loy=70}else{sus.gone=1;T.rep-=10;say(`🌑 คุณตามไม่ทัน ${E(sus.n)}หายไปพร้อมคัมภีร์`+rw({j:-6}),'bad')}done()}}]}))}}
// ================= 🏆 ศึกชิงเจ้ายุทธภพ / ประลองชิงอันดับ =================
const TRN={murim:['🏆 ศึกชิงเจ้ายุทธภพ','เจ้ายุทธภพ'],xian:['🏆 ประลองชิงอันดับสวรรค์','อันดับหนึ่งใต้ฟ้า'],god:['🏆 ประลองชิงอันดับสวรรค์','อันดับหนึ่งใต้ฟ้า'],sky:['🏆 ศึกชิงอันดับดารา','ดาวรุ่งอันดับหนึ่ง'],loop:['🏆 ศึกชิงเจ้ายุทธภพ','เจ้ายุทธภพ']};
const STY=[['เพลงดาบบ้าคลั่ง',{a:2.2,d:.6,f:.8},'มักเปิดด้วยการบุกหนัก'],['ฝ่ามือเหล็กไหล',{a:.7,d:2,f:.8},'ชอบตั้งรับรอจังหวะ'],['เงาพันร่าง',{a:.8,d:.7,f:2.1},'เจ้าเล่ห์ หลอกล่อเก่ง'],['กระบี่สมดุล',{a:1,d:1,f:1},'ไม่มีรูปแบบตายตัว']];
function trn(){const w=WK(),T=TRN[w]||TRN.murim,rd=['รอบ 16 คน','รอบ 8 คน','รองชนะเลิศ','ชิงชนะเลิศ'];let i=0;
 const next=()=>{const s=pk(STY),opp=nm(w);show({ic:'🏆',t:`${T[0]} · ${rd[i]}`,body:`<p>คู่ต่อสู้: <b>${E(opp)}</b><br>วิชา: ${s[0]} — <i>${s[2]}</i></p>`,btns:[{t:'⚔️ ขึ้นเวที',f:()=>duel({opp,t:`${rd[i]} vs ${E(opp)}`,ratio:cl(1.2-i*.15,.6,1.3),bias:s[1],onEnd:win=>{
   if(!win){const pr=[[.5,10],[1,25],[2,45],[3.5,80]][i];say(`🏆 ${T[0].slice(3)}: คุณ${['ตกรอบแรก','ตกรอบ 8 คนสุดท้าย','แพ้ในรอบรองชนะเลิศ','ได้รองแชมป์'][i]}`+rw({m:pr[0],f:pr[1],h:-10}),'');SET('trn');return done()}
   i++;if(i>=4){ST().champ=(ST().champ||0)+1;say(`👑 คุณคว้าตำแหน่ง${T[1]}! ทั้งลานประลองลุกขึ้นยืนคารวะ`+rw({m:6,f:300,p:10,j:12}),'myth');SET('trn');return done()}
   next()}})},{t:'🏳️ ถอนตัว',f:()=>{SET('trn');done()}}]})};
 next()}
// ================= ⚡ ฝ่าทัณฑ์สวรรค์ 9 ระลอก =================
function trib(){const st=ST();const B={hp:100,w:0,it:{u:1,p:1,y:1},tough:0};st.trib=1;
 const dmgOf=w=>Math.round((6+w*2.6)*(.75+Math.random()*.5));
 const step=()=>{if(B.w>=9){say('⚡ สายฟ้าระลอกที่เก้าสลายไปในร่างคุณ ท้องฟ้าเปิดออกเป็นสีทอง คุณผ่านทัณฑ์สวรรค์แล้ว!'+rw({p:25+B.tough*2,f:200,j:10}),'myth');return done()}
  const nd=dmgOf(B.w+1),dis=(S.pl.sect&&S.pl.sect.dis.length);
  show({ic:'⚡',t:`ทัณฑ์สวรรค์ ระลอกที่ ${B.w+1}/9`,sub:'เมฆสีม่วงหมุนวนเหนือหัว สายฟ้าระลอกต่อไปแรงขึ้นเรื่อยๆ',noX:1,body:`${bar(B.hp,100,'linear-gradient(90deg,#c33,#f95)')}<p class="plTell">⚡ ระลอกนี้คาดว่าแรงราว ${nd}</p>`,
   btns:[{t:'💪 รับด้วยกาย',s:'เจ็บเต็ม แต่กายแกร่งขึ้น',f:()=>{B.hp-=nd;B.tough++;go('กัดฟันรับสายฟ้าเต็มร่าง')}},
    {t:'☂️ ร่มสะท้อนสายฟ้า',s:B.it.u?'กันได้ทั้งระลอก (ใช้ได้ครั้งเดียว)':'ใช้ไปแล้ว',dis:!B.it.u,f:()=>{B.it.u=0;go('กางร่มสะท้อนสายฟ้ากลับขึ้นฟ้า')}},
    {t:'📜 ยันต์แยกสายฟ้า',s:B.it.y?'รับแค่ครึ่งเดียว':'ใช้ไปแล้ว',dis:!B.it.y,f:()=>{B.it.y=0;B.hp-=Math.round(nd/2);go('ยันต์แยกสายฟ้าเป็นสองสาย')}},
    {t:'💊 กินโอสถคืนปราณ',s:B.it.p?'ฟื้น 40 แล้วรับเต็ม':'ใช้ไปแล้ว',dis:!B.it.p,f:()=>{B.it.p=0;B.hp=Math.min(100,B.hp+40)-nd;go('กลืนโอสถแล้วรับสายฟ้า')}},
    ...(dis?[{t:'🧑‍🤝‍🧑 ให้ศิษย์ช่วยแบก',s:'รับแทนครึ่งหนึ่ง ศิษย์อาจบาดเจ็บ',f:()=>{B.hp-=Math.round(nd/2);const d=pk(S.pl.sect.dis);d.loy=cl(d.loy+10,0,100);if(Math.random()<.3)d.tal=cl(d.tal-10,0,100);go(`${E(d.n)}ยืนกางแขนรับสายฟ้าข้างคุณ`)}}]:[]),
    {t:'🏃 ถอยออกจากทัณฑ์',s:'รอด แต่ได้แค่บางส่วน',f:()=>{say(`⚡ คุณถอยออกหลังระลอกที่ ${B.w} บาดเจ็บแต่ยังรอด`+rw({p:B.w*1.5,h:-20}),'');done()}}]})};
 const go=t=>{B.w++;if(B.hp<=0){say(`⚡ ${t} แต่สายฟ้าระลอกที่ ${B.w} ผ่าร่างคุณจนล้มลง ศิษย์ต้องหามกลับถ้ำ พลังถดถอยไปหลายปี`+rw({p:-12,h:-60,j:-8}),'bad');return done()}step()};
 step()}
// ================= 🌀 แดนลับ =================
const DOOR=[['❄️ ไอเย็นแผ่ออกมา',{t:.5,x:.3,c:.2}],['🩸 กลิ่นคาวเลือด',{t:.25,x:.55,c:.2}],['✨ แสงทองระยิบ',{t:.45,x:.15,c:.4}],['🔇 เงียบสนิทผิดปกติ',{t:.35,x:.35,c:.3}],['🌿 กลิ่นสมุนไพรหอม',{t:.6,x:.2,c:.2}]];
const LOOT=['หญ้าวิญญาณพันปี','ผลึกปราณ','คัมภีร์ครึ่งเล่ม','ไข่อสูร','กระบี่ขึ้นสนิม','โอสถโบราณ','แผ่นหยกจารึก'];
function realm(){const B={room:1,hp:100,bag:[],ally:null};SET('realm');
 const room=()=>{if(B.room>6)return boss();const ds=[pk(DOOR),pk(DOOR),pk(DOOR)];
  show({ic:'🌀',t:`แดนลับ · ห้องที่ ${B.room}/6`,sub:B.ally?`🤝 ร่วมทางกับ ${E(B.ally)}`:'',noX:1,body:`${bar(B.hp,100,'#5c9')}<p>🎒 ${B.bag.length?B.bag.map(E).join(', '):'ยังไม่มีของ'}</p><p>ตรงหน้ามีประตูหินสามบาน</p>`,
   btns:[...ds.map((d,i)=>({t:`🚪 ประตู${['ซ้าย','กลาง','ขวา'][i]}`,s:d[0],f:()=>open(d[1])})),{t:'🏃 ออกจากแดนลับพร้อมของที่มี',f:()=>leave()}]})};
 const open=pr=>{const x=Math.random();
  if(x<pr.t){const it=pk(LOOT);B.bag.push(it);msg(`✨ เจอ<b>${E(it)}</b>วางอยู่บนแท่นหิน`)}
  else if(x<pr.t+pr.x){const d=R(12,28);B.hp-=d;if(B.hp<=0)return die_();msg(`💥 กับดักกลไกโบราณ ลูกดอกพิษพุ่งออกจากผนัง (−${d})`)}
  else rival()};
 const msg=t=>{show({ic:'🌀',t:`แดนลับ · ห้องที่ ${B.room}`,noX:1,body:`<p>${t}</p>${bar(B.hp,100,'#5c9')}`,btns:[{t:'➡️ เดินต่อ',f:()=>{B.room++;room()}}]})};
 const rival=()=>{const n=nm(WK());show({ic:'🌀',t:'ผู้บำเพ็ญอีกคน',noX:1,body:`<p><b>${E(n)}</b>จากสำนักอื่นเข้ามาในห้องเดียวกันพอดี ต่างฝ่ายต่างจ้องหีบสมบัติกลางห้อง</p>`,btns:[
  {t:'🤝 ชวนร่วมทาง แบ่งกันคนละครึ่ง',f:()=>{B.ally=n;B.bag.push(pk(LOOT));msg(`🤝 ${E(n)}ยอมร่วมทาง เปิดหีบได้ของมาแบ่งกัน`)}},
  {t:'⚔️ แย่งหีบ',f:()=>duel({opp:n,ratio:1,onEnd:win=>{if(win){B.bag.push(pk(LOOT),pk(LOOT));msg(`⚔️ คุณไล่${E(n)}ออกไป เปิดหีบได้ของสองชิ้น`)}else{B.hp-=25;if(B.hp<=0)return die_();msg(`🩸 ${E(n)}ชนะแล้วหอบหีบหนีไป (−25)`)}}})},
  {t:'🫥 ถอยให้ เดินห้องอื่น',f:()=>msg('🫥 คุณปล่อยหีบให้เขา แล้วเลี่ยงไปอีกทาง')}]})};
 const boss=()=>{if(B.ally&&Math.random()<.4){const n=B.ally;B.ally=null;const lost=B.bag.splice(0,Math.ceil(B.bag.length/2));show({ic:'🗡️',t:'หักหลัง!',noX:1,body:`<p>หน้าประตูห้องสุดท้าย ${E(n)}แทงคุณข้างหลังแล้วฉกถุงของไปครึ่งหนึ่ง (${lost.map(E).join(', ')||'ไม่มีอะไร'})</p>`,btns:[{t:'😤 ไปต่อ',f:()=>{B.hp-=15;if(B.hp<=0)return die_();boss()}}]});return}
  show({ic:'🐲',t:'ผู้พิทักษ์แดนลับ',noX:1,body:`<p>อสูรหินสูงสามจั้งลืมตาขึ้นข้างหลังแท่นบูชา ถ้าชนะได้สมบัติประจำแดนลับ</p>${bar(B.hp,100,'#5c9')}`,btns:[{t:'⚔️ สู้',f:()=>duel({opp:'อสูรหินผู้พิทักษ์',ic:'🐲',ratio:B.hp/100+.3,bias:{a:1.6,d:1.2,f:.6},onEnd:win=>{if(win){B.bag.push('สมบัติประจำแดนลับ');B.bag.push('สมบัติประจำแดนลับ')}else B.hp=Math.max(1,B.hp-40);leave(win)}})},{t:'🏃 ออกพร้อมของที่มี',f:()=>leave()}]})};
 const leave=w=>{const n=B.bag.length;say(`🌀 ออกจากแดนลับ${w?' หลังปราบผู้พิทักษ์':''} ได้ของ ${n} ชิ้น${n?' ('+B.bag.map(E).join(', ')+')':''}`+rw({p:n*2.2,m:n*.8,h:-(100-B.hp)/3,f:w?80:10}),n>=5?'epic':'good');done()};
 const die_=()=>{say('💀 คุณล้มลงในแดนลับ ผู้บำเพ็ญที่ผ่านมาลากออกมาได้ทันก่อนประตูปิด ของทั้งหมดหายไป'+rw({h:-50,j:-6}),'bad');done()};
 room()}
// ================= 🛡️ ปาร์ตี้ผจญภัย (แฟนตาซี) =================
const CLS=[['⚔️','นักดาบ','fight'],['🔮','นักเวท','magic'],['✨','นักบวช','heal'],['🗡️','โจร','trap']];const PER=['ใจร้อน','ขี้กลัวแต่ซื่อ','พูดน้อย','ขี้เล่น','เย็นชา'];
function partyRec(){const C=[0,1,2,3].map(()=>{const c=pk(CLS);return{n:nm('fan'),c:c[2],ic:c[0],cn:c[1],per:pk(PER),aff:R(25,45),alive:1,pq:0}});const st=ST();st.party=st.party||[];const pick=[];
 const draw=()=>show({ic:'🛡️',t:'หาเพื่อนร่วมปาร์ตี้',sub:`เลือกได้ ${2-pick.length} คน`,body:'<p>กระดานกิลด์มีนักผจญภัยหาปาร์ตี้อยู่สี่คน</p>',btns:C.filter(x=>!pick.includes(x)).map(x=>({t:`${x.ic} ${E(x.n)}`,s:`${x.cn} · ${x.per}`,f:()=>{pick.push(x);if(pick.length>=2){st.party=st.party.concat(pick);say(`🛡️ ปาร์ตี้ใหม่: ${pick.map(p=>p.ic+' '+E(p.n)).join(' และ ')} ยกแก้วชนกันที่โรงเตี๊ยม`,'good');done()}else draw()}})).concat([{t:'ไปคนเดียว',f:()=>{SET('party');done()}}])});draw()}
const QS=[['🐺','กำจัดหมาป่าที่หมู่บ้านชายป่า',1,'low'],['🏚️','สำรวจป้อมร้างที่มีเสียงร้องตอนกลางคืน',2,'mid'],['🐉','ไล่มังกรหนุ่มออกจากเหมืองคริสตัล',3,'high'],['📦','คุ้มกันคาราวานข้ามทะเลทราย',2,'mid'],['💀','ปิดผนึกสุสานลิชที่เพิ่งตื่น',3,'high']];
const TRAPS=[['🪤','ทางเดินแคบเต็มไปด้วยกับดักแผ่นพื้น','trap','กับดักแผ่นพื้น'],['🧟','ฝูงอันเดดทะลักออกจากกำแพง','heal','ฝูงอันเดด'],['🪨','ประตูหินผนึกด้วยอักษรเวท','magic','ประตูผนึกเวท'],['👹','หัวหน้าออร์คขวางทางพร้อมขวานยักษ์','fight','หัวหน้าออร์ค']];
function partyQuest(){const st=ST(),pt=st.party.filter(x=>x.alive);if(!pt.length)return;const q3=[pk(QS),pk(QS),pk(QS)].filter((v,i,a)=>a.indexOf(v)===i);
 show({ic:'🛡️',t:'กระดานเควสต์ของกิลด์',sub:'ปาร์ตี้: '+pt.map(p=>`${p.ic}${E(p.n)} 💗${p.aff}`).join(' · '),btns:q3.map(q=>({t:`${q[0]} ${q[1]}`,s:`ความเสี่ยง ${['','ต่ำ','กลาง','สูง'][q[2]]} · รางวัล ${['','น้อย','ปานกลาง','มาก'][q[2]]}`,f:()=>partyRun(q)})).concat([{t:'🍺 ปีนี้พักที่โรงเตี๊ยม',f:()=>{pt.forEach(p=>p.aff=cl(p.aff+3,0,100));say('🍺 ปาร์ตี้พักทั้งปี เล่าเรื่องเก่ากันจนรู้จักกันมากขึ้น');done()}}])})}
function partyRun(q){const st=ST(),pt=st.party.filter(x=>x.alive),tr=pk(TRAPS);
 show({ic:q[0],t:q[1],body:`<p>กลางทาง: ${tr[0]} ${tr[1]}</p><p>จะให้ใครรับมือ</p>`,btns:pt.map(p=>({t:`${p.ic} ให้${E(p.n)}จัดการ`,s:p.cn,f:()=>res(p)})).concat([{t:'🧍 จัดการเอง',f:()=>res(null)}])});
 const res=p=>{const good=p?p.c===tr[2]:Math.random()<.45;const risk=q[2];let dead=null;
  if(p){p.aff=cl(p.aff+(good?8:3),0,100);if(!good&&Math.random()<.08*risk){p.alive=0;dead=p}}
  const rwd=good?{m:risk*1.4,p:risk*1.5,f:risk*15}:{m:risk*.6,h:-risk*8};
  let t=good?`✅ ${p?E(p.n):'คุณ'}รับมือ${tr[3]}ได้อย่างงดงาม เควสต์「${q[1]}」สำเร็จ`:`⚠️ ${p?E(p.n)+'รับมือ'+tr[3]+'ไม่ถนัด':'คุณรับมือ'+tr[3]+'ไม่ถนัด'} เควสต์「${q[1]}」สำเร็จแบบสะบักสะบอม`;
  if(dead)t+=` · 🪦 <b>${E(dead.n)}</b>ไม่ได้กลับมากับปาร์ตี้ คุณฝังดาบของเขาไว้ที่เนินเขาริมทาง`;
  say(t+rw(rwd),dead?'bad':good?'good':'');
  const pq=pt.find(x=>x.alive&&x.aff>=70&&!x.pq);if(pq){pq.pq=1;return setTimeout(()=>whenFree(()=>partyPQ(pq)),600)&&done()}done()}}
function partyPQ(p){show({ic:'💗',t:`เควสต์ส่วนตัวของ ${E(p.n)}`,body:`<p>${E(p.n)}เล่าเรื่องที่ไม่เคยบอกใคร: ${pk(['น้องสาวของเขาถูกพ่อค้าทาสพาไปเมืองท่าทางใต้','อาจารย์ของเขาถูกใส่ร้ายจนถูกเนรเทศ','หมู่บ้านเกิดของเขาถูกปีศาจตนหนึ่งเผาเมื่อสิบปีก่อน'])} "ช่วยฉันหน่อยได้ไหม"</p>`,
 btns:[{t:'⚔️ ไปด้วยกัน',f:()=>duel({opp:'ศัตรูในอดีตของ'+p.n,ic:'💗',ratio:1.1,onEnd:win=>{if(win){p.aff=100;p.c=p.c;say(`💗 เควสต์ของ${E(p.n)}จบลง เขาร้องไห้แล้วสาบานจะอยู่กับปาร์ตี้จนวันสุดท้าย`+rw({p:6,j:8,f:60}),'epic')}else{p.aff-=10;say(`💔 ยังไม่สำเร็จ ${E(p.n)}บอกว่าไม่เป็นไร แต่คืนนั้นเขาไม่ได้นอน`)}done()}})},{t:'ไว้วันหลัง',f:()=>{p.pq=0;p.aff-=5;done()}}]})}
// ================= 🧪 ห้องวิจัยผสมธาตุ + 📝 สอบปลายภาค (แฟนตาซี) =================
const EL=['🔥','💧','🌪️','🪨','⚡','🌑'],ELN={'🔥':'ไฟ','💧':'น้ำ','🌪️':'ลม','🪨':'ดิน','⚡':'สายฟ้า','🌑':'ความมืด'};
const RCP={'🔥💧':'♨️ ไอน้ำเดือด','🔥🌪️':'🌋 พายุเพลิง','🔥🪨':'🌋 ลาวาหลอมโลก','💧🌪️':'🌀 วังวนน้ำแข็ง','💧⚡':'🌩️ ฝนสายฟ้า','🪨⚡':'🧲 แม่เหล็กศิลา','🌪️⚡':'⛈️ พายุฟ้าคำราม','🌑🔥':'🖤 เพลิงทมิฬ','🌑💧':'🌊 น้ำพุเงา','🌑🪨':'🗿 หุ่นศิลาเงา'};
const rk=(a,b)=>RCP[a+b]?a+b:RCP[b+a]?b+a:null;
function lab(){const st=ST();st.sp=st.sp||[];const sel=[];SET('lab');let tries=2;
 const draw=()=>show({ic:'🧪',t:'ห้องวิจัยเวท',sub:`ค้นพบแล้ว ${st.sp.length}/${Object.keys(RCP).length} เวท · ทดลองได้อีก ${tries} ครั้งปีนี้`,body:`<p>เลือกธาตุ 2 ชนิดมาผสม${sel.length?`: <b>${sel.join(' + ')}</b>`:''}</p>${st.sp.length?`<p class="tag2">ค้นพบแล้ว: ${st.sp.map(k=>RCP[k]).join(' · ')}</p>`:''}`,
  btns:EL.filter(e=>!sel.includes(e)).map(e=>({t:`${e} ${ELN[e]}`,f:()=>{sel.push(e);if(sel.length===2)mix();else draw()}})).concat([{t:'🚪 ออกจากห้องวิจัย',f:()=>done()}])});
 const mix=()=>{const k=rk(sel[0],sel[1]);tries--;let t;
  if(k&&!st.sp.includes(k)){st.sp.push(k);t=`✨ วงเวทสว่างวาบ! คุณค้นพบ <b>${RCP[k]}</b>`;say(`🧪 ค้นพบเวทใหม่ ${RCP[k]}`+rw({p:5,f:40}),'epic')}
  else if(k)t=`${RCP[k]} — เวทนี้คุณรู้จักแล้ว`;
  else if(Math.random()<.35){t='💥 ธาตุตีกันจนระเบิด คิ้วไหม้ไปครึ่งหนึ่ง';rw({h:-6})}else t=`🫧 ${ELN[sel[0]]}กับ${ELN[sel[1]]}ไม่ทำปฏิกิริยากันเลย`;
  sel.length=0;show({ic:'🧪',t:'ผลการทดลอง',body:`<p>${t}</p>`,btns:[tries>0?{t:'🔁 ทดลองต่อ',f:draw}:{t:'หมดเวลาทดลองปีนี้',f:()=>done()},{t:'🚪 ออก',f:()=>done()}]})};
 draw()}
function exam(){SET('exam');const st=ST();const sen=st.senior=st.senior||nm('fan');
 show({ic:'📝',t:'สอบปลายภาค: ดวลเวทในสนามสอบ',body:`<p>คู่สอบของคุณคือรุ่นพี่<b>${E(sen)}</b> ที่ขึ้นชื่อว่ากลั่นแกล้งรุ่นน้อง ถ้าชนะได้เกรดเกียรตินิยม</p>${st.sp&&st.sp.length?`<p class="tag2">เวทที่คุณค้นพบเอง ${st.sp.length} เวท ช่วยให้ได้เปรียบ</p>`:''}`,
  btns:[{t:'🪄 ลงสนาม',f:()=>duel({opp:'รุ่นพี่'+sen,ic:'📝',ratio:1+(st.sp?st.sp.length:0)*.12,bias:{a:1.5,d:.8,f:1.1},onEnd:win=>{st.gr=(st.gr||[]);st.gr.push(win?'A':'C');say(win?`📝 คุณชนะรุ่นพี่${E(sen)}กลางสนามสอบ อาจารย์ให้เกรด A พร้อมคำชม`+rw({p:4,f:50,j:5}):`📝 แพ้รุ่นพี่${E(sen)} ได้เกรด C และเสียงหัวเราะจากอัฒจันทร์`+rw({j:-4,h:-6}),win?'good':'');done()}})},
   {t:'📚 ขอสอบข้อเขียนแทน',s:'ปลอดภัย ได้เกรดกลางๆ',f:()=>{st.gr=(st.gr||[]);st.gr.push('B');say('📝 สอบข้อเขียนได้เกรด B อาจารย์พยักหน้าเฉยๆ'+rw({p:1}));done()}}]})}
// ================= 🕳️ ดันเจี้ยนลงลึก =================
function dive(){SET('dive');const B={fl:0,hp:100,loot:0,rest:1};
 const card=t=>{const dn=B.fl+1,risk=Math.round(6+dn*3.2);show({ic:'🕳️',t:`ดันเจี้ยน · ชั้นที่ ${B.fl}`,sub:`💰 ของที่เก็บได้ ×${B.loot.toFixed(1)}`,noX:1,body:`${t?`<p>${t}</p>`:''}${bar(B.hp,100,'#e66')}<p class="plTell">⬇️ ชั้น ${dn}: ${dn%5===0?'🐲 ห้องบอส':`ความอันตรายราว ${risk}`}</p>`,
  btns:[{t:'⬇️ ลงต่อ',f:down},{t:'🔥 ตั้งแคมป์พัก',s:B.rest?'ฟื้น 30 (ใช้ได้ครั้งเดียว)':'ใช้แล้ว',dis:!B.rest,f:()=>{B.rest=0;B.hp=Math.min(100,B.hp+30);card('🔥 คุณพักข้างกองไฟ ได้ยินเสียงอะไรบางอย่างเดินวนอยู่ในความมืด')}},{t:'⬆️ กลับขึ้นไปพร้อมของ',f:out}]})};
 const down=()=>{B.fl++;if(B.fl%5===0)return boss();const d=Math.round((6+B.fl*3.2)*(.5+Math.random()));B.hp-=d;const g=+(0.4+B.fl*.15+Math.random()*.4).toFixed(1);B.loot+=g;
  if(B.hp<=0)return dead();card(`${pk(['🦇 ฝูงค้างคาวพุ่งใส่','🕷️ แมงมุมยักษ์ซุ่มจากเพดาน','🧟 ซากศพลุกขึ้นเดิน','🪤 กับดักหนามใต้พื้น','👻 วิญญาณเร่ร่อนดูดพลัง'])} (−${d}) · พบหีบ +${g}`)};
 const boss=()=>{const nmB=pk(['ราชาโครงกระดูก','มิมิคพันห้อง','มังกรหินหลับใหล','แม่มดแห่งบ่อน้ำ']);show({ic:'🐲',t:`ชั้นที่ ${B.fl}: ${nmB}`,noX:1,body:bar(B.hp,100,'#e66'),btns:[{t:'⚔️ สู้',f:()=>duel({opp:nmB,ic:'🐲',ratio:cl(B.hp/100+.4-B.fl*.03,.3,1.4),bias:{a:1.5,d:1,f:.9},onEnd:win=>{if(win){B.loot+=3+B.fl*.3;card(`🏆 ปราบ${nmB}ได้! หีบสมบัติบอสถูกเปิด`)}else{B.hp-=45;if(B.hp<=0)return dead();card(`🩸 ${nmB}ซัดคุณกระเด็นกลับขึ้นบันได`)}}})},{t:'⬆️ ถอยกลับ',f:out}]})};
 const out=()=>{say(`🕳️ กลับจากดันเจี้ยนชั้นที่ ${B.fl}`+rw({m:B.loot,p:B.loot*.8,f:Math.round(B.fl*6),h:-(100-B.hp)/4}),B.fl>=10?'epic':'good');done()};
 const dead=()=>{say(`💀 คุณหมดสติในดันเจี้ยนชั้นที่ ${B.fl} นักผจญภัยอีกกลุ่มลากออกมาได้ แต่ของทั้งหมดหายไป`+rw({h:-45,j:-6}),'bad');done()};
 card('ทางลงดันเจี้ยนมืดและชื้น ยิ่งลึกยิ่งรวย ยิ่งลึกยิ่งอาจไม่ได้กลับ')}
// ================= 🔎 คดีให้ไขเอง (นครม่านหมอก) =================
const AT={h:['ถนัดซ้าย','ถนัดขวา'],s:['รองเท้าบูต','รองเท้าหนังขัดมัน','ส้นสูง','รองเท้าผ้าใบ'],o:['กลิ่นยาสูบ','กลิ่นน้ำหอมกุหลาบ','กลิ่นน้ำมันเครื่อง'],t:['มาถึงก่อนสามทุ่ม','มาถึงหลังเที่ยงคืน']};
const JOB=['คนสวน','หลานชายเจ้าของบ้าน','แม่บ้าน','ทนายประจำตระกูล','นักดนตรีที่มาเล่นในงาน','คนขับรถม้า','หมอประจำตัว'];
const CLU=[['🩸 ตรวจบาดแผลบนศพ','h',v=>`มุมของบาดแผลบอกว่าคนร้าย<b>${v}</b>`],['👣 ตามรอยเท้าในสวน','s',v=>`รอยเท้าเปื้อนโคลนเป็นของคน<b>ใส่${v}</b>`],['👃 ดมผ้าเช็ดหน้าที่ตกอยู่','o',v=>`ผ้าเช็ดหน้ามี<b>${v}</b>ติดอยู่`],['🕰️ คุยกับคนเฝ้าประตู','t',v=>`คนเฝ้าประตูยืนยันว่าคนร้าย<b>${v}</b>`],['✉️ ค้นจดหมายในห้องเหยื่อ','m',v=>`จดหมายขู่บอกว่าคนที่<b>${v}</b>มีแรงจูงใจ`]];
function fogCase(){SET('case');const n=4,cul=R(0,n-1);const sus=[];const pool=[...JOB].sort(()=>Math.random()-.5);
 for(let i=0;i<n;i++){let a;do{a={h:pk(AT.h),s:pk(AT.s),o:pk(AT.o),t:pk(AT.t)}}while(sus.some(x=>x.h===a.h&&x.s===a.s&&x.o===a.o&&x.t===a.t));sus.push(Object.assign(a,{n:nm('fog'),j:pool[i],m:0}))}
 sus[cul].m=1;sus[(cul+R(1,n-1))%n].m=1;
 const vic=pk(['ท่านลอร์ดแอชฟอร์ด','มาดามเวอร์มองต์','นายธนาคารฮัลโลเวย์','นักแต่งเพลงเฟรเดอริก']),got=[];
 const tbl=()=>`<div class="plCs">${sus.map((s,i)=>`<div><b>${String.fromCharCode(65+i)}. ${E(s.n)}</b><small>${s.j}</small><span>${s.h} · ${s.s} · ${s.o} · ${s.t}</span></div>`).join('')}</div>`;
 const draw=()=>show({ic:'🔎',t:`คดีฆาตกรรม${vic}`,sub:`สืบได้อีก ${3-got.length} จุดก่อนรุ่งเช้า`,body:`<p>${vic}ถูกพบเสียชีวิตในห้องสมุดคฤหาสน์ ผู้ต้องสงสัยสี่คน</p>${tbl()}${got.length?`<div class="plLg">${got.map(i=>CLU[i][2](i===4?sus.filter(s=>s.m).map(s=>s.n).join(' หรือ '):sus[cul][CLU[i][1]])).join('<br>')}</div>`:''}`,
  btns:got.length<3?CLU.map((c,i)=>({t:c[0],dis:got.includes(i),f:()=>{got.push(i);draw()}})).concat([{t:'☝️ พอแล้ว ชี้ตัวคนร้ายเลย',f:acc}]):[{t:'☝️ ชี้ตัวคนร้าย',f:acc}]});
 const acc=()=>show({ic:'☝️',t:'ใครคือฆาตกร',body:tbl(),btns:sus.map((s,i)=>({t:`${String.fromCharCode(65+i)}. ${E(s.n)}`,s:s.j,f:()=>{
  if(i===cul)say(`🔎 คุณชี้ตัว${E(s.n)} (${s.j}) ต่อหน้าทุกคนในคฤหาสน์ เขาทรุดลงสารภาพ คดี${vic}ปิดลง`+rw({m:4,f:90,j:6}),'epic');
  else say(`⚖️ คุณชี้ตัว${E(s.n)} เขาถูกจับทั้งที่ร้องว่าไม่ได้ทำ … สามเดือนต่อมามีศพที่สองด้วยวิธีเดียวกัน ฆาตกรตัวจริงคือ${E(sus[cul].n)}`+rw({f:-60,j:-8}),'bad');done()}}))});
 draw()}
// ================= 🐾 ฝูงสัตว์ =================
function beastYear(){const B=S.beastMode;const st=ST();const k=!st.alpha&&Math.random()<.4?'alpha':pk(['mig','raid']);SET('beast');
 if(k==='alpha'){const a=nm('beast');show({ic:'👑',t:'ท้าชิงจ่าฝูง',body:`<p><b>${E(a)}</b>จ่าฝูงตัวเก่าเริ่มแก่ ขาหลังเดินไม่ค่อยตรง สมาชิกในฝูงเริ่มหันมามองคุณ</p>`,btns:[{t:'💢 ท้าชิงเดี๋ยวนี้',f:()=>duel({opp:a,ic:'👑',ratio:1,bias:{a:1.3,d:1.1,f:.8},onEnd:win=>{if(win){st.alpha=1;B.pk=(B.pk||0)+R(3,6);say(`👑 คุณกัดคอ${E(a)}จนยอมหมอบ คุณคือจ่าฝูงคนใหม่`+rw({f:80,p:6,j:8}),'epic')}else say(`🩸 ${E(a)}ยังแข็งแรงกว่าที่คิด คุณถูกไล่ไปอยู่ท้ายฝูง`+rw({h:-20,j:-4}),'bad');done()}})},{t:'🐾 รอให้แก่กว่านี้',f:()=>{say('🐾 คุณเลือกรอ บางตัวในฝูงมองคุณอย่างผิดหวัง');done()}}]})}
 else if(k==='mig'){const RT=[['🏔️ ข้ามเขา','ทางไกลแต่ไม่มีคน',{f:.5,p:.3,h:.2}],['🌊 เลียบแม่น้ำ','น้ำอุดมแต่มีจระเข้',{f:.4,p:.45,h:.15}],['🏘️ ผ่านทุ่งใกล้หมู่บ้าน','ทางสั้น แต่มีพราน',{f:.45,p:.1,h:.45}]];
  show({ic:'🧭',t:'ฤดูอพยพ',body:'<p>ฝนหยุดตก ทุ่งหญ้าเหลืองลง ฝูงต้องย้ายที่ ทางไหนดี</p>',btns:RT.map(r=>({t:r[0],s:r[1],f:()=>{const x=Math.random(),o=r[2];if(x<o.f){B.pk=(B.pk||0)+R(1,3);say(`🌿 ${r[0]}: ฝูงไปถึงทุ่งหญ้าเขียวขจี ลูกๆ เกิดใหม่หลายตัว`+rw({j:6,h:10}),'good')}else if(x<o.f+o.p){B.pk=Math.max(0,(B.pk||0)-R(1,2));say(`🐊 ${r[0]}: นักล่าซุ่มโจมตีระหว่างทาง ฝูงเสียสมาชิกไป`+rw({h:-15,j:-4}),'bad')}else{B.pk=Math.max(0,(B.pk||0)-R(1,3));say(`🔫 ${r[0]}: เสียงปืนดังขึ้นกลางทุ่ง ฝูงแตกกระเจิง`+rw({h:-20,j:-6}),'bad')}done()}}))})}
 else{const e=nm('beast');show({ic:'⚔️',t:'ฝูงอื่นบุกอาณาเขต',body:`<p>ฝูงของ<b>${E(e)}</b>ข้ามลำธารเข้ามาในเขตล่าของฝูงคุณ</p>`,btns:[{t:'💢 ออกไปสู้',f:()=>duel({opp:e,ratio:1+(B.pk||0)*.02,onEnd:win=>{say(win?`🐾 คุณไล่ฝูงของ${E(e)}กลับไปข้ามลำธาร`+rw({f:40,p:3}):`🩸 ฝูงของ${E(e)}ยึดเขตล่าครึ่งหนึ่งไป`+rw({h:-15,j:-5}),win?'good':'bad');if(!win)B.pk=Math.max(0,(B.pk||0)-2);done()}})},{t:'🤝 ยอมแบ่งเขต',f:()=>{say('🤝 สองฝูงแบ่งลำธารกันคนละฝั่ง อยู่กันได้แบบไม่ไว้ใจกัน'+rw({j:-1}));done()}},{t:'🏃 ย้ายหนี',f:()=>{say('🏃 ฝูงคุณย้ายไปอยู่ป่าลึกที่อาหารน้อยกว่า'+rw({h:-5}));done()}}]})}}
// ================= 🏟️ ศึกทีม (จิตวิญญาณยุทธ์) =================
const RL=[['🛡️','แทงก์'],['⚔️','บุก'],['🔮','สนับสนุน'],['⚡','ความเร็ว']];const RB={0:3,3:2,2:1,1:0};// แทงก์ชนะความเร็ว · ความเร็วชนะสนับสนุน · สนับสนุนชนะบุก · บุกชนะแทงก์
function teamCup(){SET('cup');const st=ST();st.team=st.team||[0,1,2,3].map(r=>({n:nm('soul'),r}));let rd=0;const RDN=['รอบแปดทีม','รองชนะเลิศ','ชิงชนะเลิศ'];
 const round=()=>{const op=[R(0,3),R(0,3),R(0,3)];const slot=[null,null,null];
  const draw=()=>{const used=slot.filter(x=>x!=null);const i=slot.indexOf(null);
   show({ic:'🏟️',t:`ศึกวิญญาณยุทธ์ระดับทวีป · ${RDN[rd]}`,sub:'จับคู่ตำแหน่งต่อตำแหน่ง ชนะ 2 ใน 3 ผ่าน',noX:1,body:`<p class="tag2">🛡️ ชนะ ⚡ · ⚡ ชนะ 🔮 · 🔮 ชนะ ⚔️ · ⚔️ ชนะ 🛡️ (คู่อื่นวัดดวง)</p><div class="plTm">${['หน้า','กลาง','หลัง'].map((p,k)=>`<div><small>${p}</small><b>${RL[op[k]][0]} ${RL[op[k]][1]}</b><span>${slot[k]!=null?RL[st.team[slot[k]].r][0]+' '+E(st.team[slot[k]].n):'—'}</span></div>`).join('')}</div>`,
    btns:i<0?[{t:'⚔️ เริ่มแข่ง',f:fight}]:st.team.map((m,j)=>({t:`${RL[m.r][0]} ${E(m.n)}`,s:`ลงตำแหน่ง${['หน้า','กลาง','หลัง'][i]}`,dis:used.includes(j),f:()=>{slot[i]=j;draw()}}))})};
  const fight=()=>{let w=0;const ln=[];for(let k=0;k<3;k++){const a=st.team[slot[k]].r,b=op[k];let r;if(RB[a]===b)r=1;else if(RB[b]===a)r=0;else r=Math.random()<.5?1:0;w+=r;ln.push(`${['หน้า','กลาง','หลัง'][k]}: ${RL[a][0]} vs ${RL[b][0]} — ${r?'✅ ชนะ':'❌ แพ้'}`)}
   const win=w>=2;show({ic:'🏟️',t:win?'ทีมคุณชนะ!':'ทีมคุณแพ้',noX:1,body:`<div class="plLg">${ln.join('<br>')}</div>`,btns:[{t:'ต่อไป',f:()=>{if(!win){say(`🏟️ ศึกระดับทวีป: ทีมคุณตกรอบ${RDN[rd]}`+rw({m:rd+.5,f:20+rd*30}));return done()}rd++;if(rd>=3){say('🏆 ทีมของคุณคว้าแชมป์ศึกวิญญาณยุทธ์ระดับทวีป! ชื่อทั้งสี่คนถูกสลักบนเสาหน้าสนาม'+rw({m:5,f:250,p:8,j:10}),'myth');return done()}round()}}]})};
  draw()};round()}
// ================= ⏳ ผู้ย้อนกาล =================
const LP=[['เพื่อนสนิทจะทรยศคุณเพื่อตำแหน่ง','ดักเผชิญหน้าก่อน','ห่างจากเขาตั้งแต่ตอนนี้'],['ไฟจะไหม้บ้านตอนกลางดึก','ซ่อมเตาไฟทั้งบ้านล่วงหน้า','ย้ายของสำคัญออกไปก่อน'],['แม่จะป่วยหนักโดยไม่มีใครรู้','พาแม่ไปหาหมอทันที','เก็บเงินไว้รักษา'],['คนสำคัญจะถูกลอบสังหารกลางงานเลี้ยง','เข้าไปขวางกลางงาน','ส่งจดหมายเตือนนิรนาม'],['ศัตรูจะใส่ร้ายคุณจนหมดอนาคต','รวบรวมหลักฐานไว้ก่อน','หนีไปเมืองอื่นก่อนเรื่องจะเกิด']];
function loopMem(){const st=ST();const ev=[...LP].sort(()=>Math.random()-.5).slice(0,3).map((e,i)=>({e,a:S.age+R(3,6)+i*R(5,8),st:0}));st.lp=ev;
 show({ic:'⏳',t:'ความทรงจำจากชาติก่อน',body:`<p>คืนหนึ่งความทรงจำไหลกลับมาพร้อมกัน คุณจำได้ชัดว่าจะเกิดอะไรขึ้น:</p><div class="plLg">${ev.map(x=>`อายุ ${x.a}: ${x.e[0]}`).join('<br>')}</div><p class="tag2">พออายุถึง คุณเลือกได้ว่าจะเปลี่ยนมันหรือไม่ แต่ทุกการเปลี่ยนแปลงมีผลลูกโซ่</p>`,btns:[{t:'✍️ จดไว้ทุกอย่าง',f:()=>{say('⏳ คุณจดอนาคตที่จำได้ลงสมุดเล่มเล็ก แล้วซ่อนไว้ใต้พื้นห้อง');done()}}]})}
function loopHit(x){const st=ST();x.st=1;
 show({ic:'⏳',t:`อายุ ${x.a}: มันกำลังจะเกิดขึ้น`,body:`<p>${x.e[0]} ตรงตามที่คุณจำได้ทุกอย่าง</p>`,btns:[
  {t:'🔀 '+x.e[1],s:'เปลี่ยนอนาคตเต็มๆ',f:()=>{if(Math.random()<.65){say(`🔀 คุณ${x.e[1]}ทันเวลา อนาคตที่จำได้ไม่เกิดขึ้นอีกแล้ว`+rw({j:8,f:30}),'epic');st.bf=(st.bf||[]).concat([S.age+R(2,4)])}else say(`🔁 คุณพยายาม${x.e[1]} แต่โชคชะตาหาทางอ้อมจนเรื่องเกิดขึ้นอยู่ดี`+rw({j:-6,h:-10}),'bad');done()}},
  {t:'🩹 '+x.e[2],s:'ลดความเสียหาย ไม่ฝืนโชคชะตา',f:()=>{say(`🩹 คุณ${x.e[2]} เรื่องยังเกิด แต่เจ็บน้อยกว่าชาติก่อนมาก`+rw({j:-1,p:2}));done()}},
  {t:'👁️ ปล่อยให้เกิดตามเดิม',s:'รู้แต่ไม่แตะ ได้ประสบการณ์',f:()=>{say(`👁️ คุณยืนดูทุกอย่างเกิดซ้ำเหมือนเดิมทุกวินาที เจ็บเท่าเดิม แต่คราวนี้คุณเข้าใจมันมากขึ้น`+rw({j:-8,p:6}));done()}}]})}
function loopBF(){const st=ST();st.bf.shift();const good=Math.random()<.5;
 show({ic:'🦋',t:'ผลกระทบลูกโซ่',body:`<p>${good?pk(['คนที่คุณช่วยไว้เมื่อหลายปีก่อนกลับมาพร้อมของขวัญที่ไม่คาดคิด','อนาคตใหม่เปิดทางให้คุณได้พบคนที่ชาติก่อนไม่เคยเจอ']):pk(['เพราะคุณเปลี่ยนอดีต เรื่องร้ายที่ชาติก่อนไม่เคยเกิดก็เกิดขึ้นแทน','คนที่ควรตายในชาติก่อนรอดมาได้ และเขาจำหน้าคุณได้'])}</p><p class="tag2">ความทรงจำชาติก่อนช่วยอะไรไม่ได้อีกแล้ว เรื่องนี้ไม่เคยเกิดมาก่อน</p>`,
  btns:good?[{t:'🙏 รับไว้',f:()=>{say('🦋 ผลกระทบลูกโซ่: เรื่องดีที่ชาติก่อนไม่เคยมี'+rw({m:2,j:6}),'good');done()}}]:[{t:'⚔️ รับมือ',f:()=>duel({opp:'ผลกรรมจากอนาคตที่ถูกเปลี่ยน',ic:'🦋',ratio:1,onEnd:win=>{say(win?'🦋 คุณรับมือเรื่องที่ไม่เคยเกิดมาก่อนได้'+rw({p:4,j:3}):'🦋 เรื่องที่ไม่เคยเกิดมาก่อนทำร้ายคุณหนักกว่าที่คิด'+rw({h:-18,j:-5}),win?'good':'bad');done()}})},{t:'🏃 หลบเลี่ยง',f:()=>{say('🦋 คุณหลบไปได้ แต่ต้องทิ้งบางอย่างไว้ข้างหลัง'+rw({m:-1,j:-3}));done()}}]})}
// ================= ตัวเลือกกิจกรรม (ทั้งที่เกิดเองและเรียกจากเมนู) =================
const ACT=[
 {id:'shop',ic:'🏪',n:'ร้านของคุณ',w:['mw'],menu:()=>ST().shop?{s:`${SHT[ST().shop.k][1]} · ⭐${ST().shop.rep}`,go:()=>{ST().shop.mgr=0;toast('ปีหน้าคุณจะกลับมาดูแลร้านเอง')}}:(S.age>=20&&(S.money||0)>=300000*cpi()?{s:'เปิดร้านของตัวเอง',go:shopOpen}:{s:'ต้องอายุ 20+ และมีเงิน '+F(300000*cpi())+' บาท',dis:1})},
 {id:'inv',ic:'📈',n:'พอร์ตลงทุน',w:['mw'],menu:()=>S.age>=18?{s:'หุ้น · คริปโต · ทอง · แชร์ลูกโซ่',go:()=>{const I=ST().inv=ST().inv||{s:0,c:0,g:0,p:0,pY:0,on:1};I.rg=I.rg||pk(RG);ST().invM=1;invCard()}}:{s:'อายุ 18 ขึ้นไป',dis:1}},
 {id:'sect',ic:'🏯',n:'สำนักของคุณ',w:['murim','xian','god','loop'],menu:()=>ST().sect?{s:`${ST().sect.n} · ศิษย์ ${ST().sect.dis.length}`,go:()=>{const T=ST().sect;show({ic:'🏯',t:E(T.n),sub:`ชื่อเสียงสำนัก ${T.rep}`,body:`<p>${T.dis.map(d=>`${d.ic} ${E(d.n)} <small>(${d.t} · พรสวรรค์ ${d.tal} · ภักดี ${d.loy})</small>`).join('<br>')||'ยังไม่มีศิษย์'}</p>`,btns:[{t:'ปิด',f:done}]})}}:(S.age>=28?{s:'ตั้งสำนักของตัวเอง',go:sectFound}:{s:'อายุ 28 ขึ้นไป',dis:1})},
 {id:'trn',ic:'🏆',n:'ศึกประลองใหญ่',w:['murim','xian','god','sky','loop'],menu:()=>S.age<16?{s:'อายุ 16 ขึ้นไป',dis:1}:CD('trn',5)?{s:'สายแข่ง 4 รอบ ชนะรวดได้ตำแหน่ง',go:trn}:{s:'จัดทุก 5 ปี',dis:1}},
 {id:'realm',ic:'🌀',n:'แดนลับ',w:['xian','god','sky','murim'],menu:()=>S.age<18?{s:'อายุ 18 ขึ้นไป',dis:1}:CD('realm',6)?{s:'6 ห้อง · ประตู 3 บาน · ผู้พิทักษ์',go:realm}:{s:'เปิดทุก 6 ปี',dis:1}},
 {id:'party',ic:'🛡️',n:'ปาร์ตี้ผจญภัย',w:['fan'],menu:()=>{const pt=(ST().party||[]).filter(x=>x.alive);return pt.length?(CD('pq',1)?{s:pt.map(p=>p.ic+p.n).join(' · '),go:()=>{SET('pq');partyQuest()}}:{s:'ทำเควสต์ได้ปีละครั้ง',dis:1}):{s:'หาเพื่อนร่วมทีม',go:partyRec}}},
 {id:'lab',ic:'🧪',n:'ห้องวิจัยเวท',w:['fan'],menu:()=>CD('lab',1)?{s:`ค้นพบ ${(ST().sp||[]).length}/${Object.keys(RCP).length} เวท`,go:lab}:{s:'ทดลองได้ปีละครั้ง',dis:1}},
 {id:'dive',ic:'🕳️',n:'ดันเจี้ยนลงลึก',w:['fan'],menu:()=>CD('dive',2)?{s:'ยิ่งลึกยิ่งรวย · ทุก 5 ชั้นมีบอส',go:dive}:{s:'ลงได้ทุก 2 ปี',dis:1}},
 {id:'case',ic:'🔎',n:'คดีใหม่',w:['fog'],menu:()=>CD('case',1)?{s:'สืบ 3 จุดแล้วชี้ตัวคนร้าย',go:fogCase}:{s:'รับคดีได้ปีละครั้ง',dis:1}},
 {id:'cup',ic:'🏟️',n:'ศึกทีมระดับทวีป',w:['soul'],menu:()=>S.age<12?{s:'อายุ 12 ขึ้นไป',dis:1}:CD('cup',3)?{s:'จัดตำแหน่งตามแพ้ทาง',go:teamCup}:{s:'จัดทุก 3 ปี',dis:1}},
 {id:'beast',ic:'🐾',n:'เรื่องของฝูง',w:['beast'],menu:()=>CD('beast',2)?{s:'จ่าฝูง · อพยพ · ป้องกันเขต',go:beastYear}:{s:'ทุก 2 ปี',dis:1}}];
function openPlay(){const w=WK();const L=ACT.filter(a=>a.w.includes(w));const st=ST();
 const rv=st.rv?`<p class="tag2">⚔️ คู่ปรับ: <b>${E(st.rv.n)}</b> · ชนะ ${st.rv.W} แพ้ ${st.rv.L}${st.rv.end?' · จบเรื่องแล้ว':''}</p>`:'';
 let lg='';try{const g=+(localStorage.getItem(LGN)||0);if(g)lg=`<p class="tag2">🧬 สายมรดกต่อเนื่อง ${g} ชาติ</p>`}catch(e){}
 show({ic:'🎮',t:'กิจกรรม',sub:'เลือกเล่นเองได้ · ระหว่างเล่นเวลาหยุด',body:rv+lg+(L.length?'':'<p>โลกนี้ยังไม่มีกิจกรรมให้เรียกเล่นเอง แต่คู่ปรับและมรดกข้ามชาติจะมาหาคุณเอง</p>'),
  btns:(typeof window.ssnOpen==='function'?[{t:'🗓️ ฤดูกาล · ภารกิจประจำสัปดาห์',s:'ทุกคนได้ภารกิจชุดเดียวกัน · ทำครบได้สุ่มเกิดเพิ่ม',f:()=>{try{window.ssnOpen()}catch(e){}}}]:[]).concat(L.map(a=>{const m=a.menu()||{};return{t:`${a.ic} ${a.n}`,s:m.s||'',dis:!!m.dis,f:()=>{if(m.go)m.go()}}})).concat([{t:'ปิด',f:done}])})}
window.openPlay=openPlay;
// ---------- เกิดเองรายปี ----------
function yearly(){const st=ST();if(st.yr===S.age)return;st.yr=S.age;const w=WK();if(!w||AUTO())return;
 // งานเงียบ (ไม่เปิดหน้าต่าง)
 if(w==='mw'&&st.inv&&(st.inv.s+st.inv.c+st.inv.g+st.inv.p)>0&&!st.invM){st.inv.rg=pk(RG);invApply(1)}st.invM=0;
 if(w==='mw'&&st.shop&&st.shop.mgr){st.shop.ev=pk(SHEV);st.shop.y++;shopCalc('mid','none',1)}
 const q=[];
 if(!st.leg&&S.age>=3&&S.age<=16)q.push(legOffer);
 if(!st.rv&&S.age>=12&&S.age<=35&&Math.random()<.25&&w!=='beast')q.push(rvStart);
 else if(st.rv&&!st.rv.end&&S.age>=st.rv.nx)q.push(rvMeet);
 if(w==='mw'&&st.shop&&!st.shop.mgr)q.push(shopYear);
 if(w==='mw'&&!st.shop&&S.age>=25&&S.age<=55&&CD('shopAsk',8)&&(S.money||0)>=300000*cpi()&&Math.random()<.12)q.push(()=>{SET('shopAsk');shopOpen()});
 if(w==='mw'&&!st.inv&&S.age>=23&&Math.random()<.1)q.push(()=>{const I=st.inv={s:0,c:0,g:0,p:0,pY:0,on:1};I.rg=pk(RG);show({ic:'📈',t:'เพื่อนชวนลงทุน',body:'<p>เพื่อนที่ทำงานโชว์พอร์ตกำไรสามสิบเปอร์เซ็นต์ แล้วส่งลิงก์เปิดบัญชีมาให้ "ลองดูสิ เงินฝากธนาคารไม่ทันเงินเฟ้อหรอก"</p><p class="tag2">พอร์ตลงทุนเปิดใช้ได้จากเมนู 🎮 กิจกรรม ทุกปี</p>',btns:[{t:'📈 เปิดพอร์ตเลย',f:invCard},{t:'ไว้ก่อน',f:done}]})});
 if((w==='murim'||w==='xian'||w==='god')&&!st.sect&&S.age>=32&&S.age<=70&&CD('sectAsk',10)&&(S.fame||0)>=300&&Math.random()<.15)q.push(()=>{SET('sectAsk');sectFound()});
 if(st.sect&&(w==='murim'||w==='xian'||w==='god'||w==='loop')&&S.age%2===0)q.push(sectYear);
 if((w==='murim'||w==='loop')&&S.age>=18&&S.age<=60&&CD('trn',6)&&Math.random()<.18)q.push(()=>{SET('trn');show({ic:'🏆',t:'ประกาศศึกชิงเจ้ายุทธภพ',body:'<p>ป้ายประกาศติดทั่วทุกเมือง ยอดฝีมือจากทุกสำนักจะมาประลองกันที่ลานหินเขาซงซาน</p>',btns:[{t:'⚔️ ลงสมัคร',f:trn},{t:'ดูอยู่ข้างเวที',f:done}]})});
 if((w==='xian'||w==='god'||w==='sky')&&!st.trib&&S.age>=38&&Math.random()<.12)q.push(trib);
 if((w==='xian'||w==='god'||w==='sky')&&S.age>=18&&CD('realm',8)&&Math.random()<.15)q.push(()=>{SET('realm');show({ic:'🌀',t:'แดนลับเปิดแล้ว',body:'<p>ประตูมิติเหนือหุบเขาเปิดออกเป็นครั้งแรกในรอบร้อยปี ผู้บำเพ็ญจากทุกสำนักแห่กันไป</p>',btns:[{t:'🌀 เข้าไป',f:realm},{t:'ไม่เสี่ยง',f:done}]})});
 if(w==='fan'){const pt=(st.party||[]).filter(x=>x.alive);if(!st.party&&S.age>=15&&Math.random()<.3)q.push(partyRec);else if(pt.length&&CD('pq',1)&&Math.random()<.25)q.push(()=>{SET('pq');partyQuest()});
  if(FW()==='noble'&&S.age>=13&&S.age<=21&&CD('exam',2)&&Math.random()<.35)q.push(exam);
  if(S.age>=16&&CD('dive',4)&&Math.random()<.1)q.push(()=>{show({ic:'🕳️',t:'ดันเจี้ยนใหม่ถูกค้นพบ',body:'<p>นักสำรวจเจอทางลงดันเจี้ยนใต้เหมืองร้าง กิลด์ประกาศรับคนลงสำรวจ</p>',btns:[{t:'⬇️ ลงไป',f:dive},{t:'ไว้ก่อน',f:()=>{SET('dive');done()}}]})})}
 if(w==='fog'&&CD('case',2)&&Math.random()<.3)q.push(fogCase);
 if(w==='beast'&&CD('beast',2)&&Math.random()<.35)q.push(beastYear);
 if(w==='soul'&&S.age>=12&&S.age<=35&&CD('cup',3)&&Math.random()<.3)q.push(()=>{show({ic:'🏟️',t:'ศึกวิญญาณยุทธ์ระดับทวีปเปิดรับสมัคร',body:'<p>โรงเรียนของคุณได้โควตาส่งหนึ่งทีม ทีมคุณสี่คนถูกเลือก</p>',btns:[{t:'🏟️ ลงแข่ง',f:teamCup},{t:'สละสิทธิ์',f:()=>{SET('cup');done()}}]})});
 if(w==='loop'){if(!st.lp&&S.age>=10)q.push(loopMem);else if(st.lp){const x=st.lp.find(e=>!e.st&&S.age>=e.a);if(x)q.push(()=>loopHit(x))}if(st.bf&&st.bf.length&&S.age>=st.bf[0])q.push(loopBF)}
 if(!q.length||P.pend)return;const f=q[0];P.pend=1;setTimeout(()=>whenFree(()=>{P.pend=0;f()},0,()=>{P.pend=0}),1400)}
setInterval(()=>{try{if(!S)return;if(!S.alive){if(S.pl&&!S.pl.legSv&&S.age>0){S.pl.legSv=1;legSave()}return}if(document.hidden)return;const st=ST();if(st.yr!==S.age)yearly()}catch(e){console.error('play yearly',e)}},700);
// ---------- เมนู ----------
{const _om=window.openMenu;if(typeof _om==='function')window.openMenu=function(){const r=_om.apply(this,arguments);try{if(S&&S.alive&&WK()){const gd=$('modal').querySelector('.mgrid');if(gd&&!gd.querySelector('[data-pl]')){const x=document.createElement('button');x.className='opt';x.setAttribute('data-pl',1);x.setAttribute('onclick','closeM();setTimeout(()=>{try{openPlay()}catch(e){}},60)');x.innerHTML='🎮 กิจกรรม<small>ร้าน · สำนัก · ดันเจี้ยน · คดี · ศึกประลอง</small>';gd.insertBefore(x,gd.firstChild)}}}catch(e){}return r}}
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#modal .plW{display:flex;flex-direction:column;gap:8px}#modal .plH{display:flex;gap:10px;align-items:center;padding-right:30px}#modal .plH>i{font-style:normal;font-size:30px;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}
#modal .plH b{display:block;font-size:1.12em}#modal .plH small{display:block;opacity:.75;font-size:.82em;margin-top:2px}#modal .plBd p{margin:6px 0;line-height:1.55}
#modal .plBs{display:flex;flex-direction:column;gap:6px}#modal .plB small{display:block;opacity:.72;font-size:.8em}#modal .plB[disabled]{opacity:.4}
#modal .plTell{background:rgba(255,210,90,.1);border-left:3px solid #e9b949;padding:7px 10px;border-radius:6px}
#modal .plLg{background:rgba(255,255,255,.05);border-radius:8px;padding:8px 10px;font-size:.9em;line-height:1.6}
#modal .plSum{background:rgba(255,255,255,.06);border-radius:10px;padding:10px 12px;line-height:1.7}
#modal .plDu{display:flex;align-items:center;justify-content:space-around;text-align:center;padding:8px 0}#modal .plDu b{display:block;margin-bottom:4px}#modal .plDu .vs{font-weight:900;color:#e9b949;font-size:1.2em}
#modal .plHt{letter-spacing:2px;font-size:1.05em}
#modal .plBar{position:relative;height:16px;background:rgba(255,255,255,.08);border-radius:9px;overflow:hidden;margin:6px 0}#modal .plBar span{position:absolute;inset:0 auto 0 0;border-radius:9px;transition:width .35s}#modal .plBar em{position:absolute;inset:0;text-align:center;font-size:11px;line-height:16px;font-style:normal;font-weight:700;text-shadow:0 1px 2px #000}
#modal .plIv{display:grid;grid-template-columns:1fr auto auto auto;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06)}#modal .plIv b{text-align:right;min-width:70px}#modal .plIv .mbtn{padding:4px 10px;min-height:0}
#modal .plCs{display:grid;gap:6px}#modal .plCs>div{background:rgba(255,255,255,.05);border-radius:8px;padding:7px 9px}#modal .plCs small{opacity:.7;margin-left:6px}#modal .plCs span{display:block;font-size:.85em;opacity:.85;margin-top:2px}
#modal .plTm{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center}#modal .plTm>div{background:rgba(255,255,255,.05);border-radius:8px;padding:6px 4px}#modal .plTm small{display:block;opacity:.6}#modal .plTm b{display:block;font-size:.85em;color:#f99}#modal .plTm span{display:block;font-size:.8em;margin-top:3px;color:#9df}
.plTg{opacity:.8;font-size:.92em}`;document.head.appendChild(css);
P._t={duel,rvStart,rvMeet,rvFinal,legOffer,legSave,shopOpen,shopYear,invCard,sectFound,sectYear,trn,trib,realm,partyRec,partyQuest,lab,exam,dive,fogCase,beastYear,teamCup,loopMem,loopHit,loopBF,yearly,WK,ST,openPlay};
try{wReady('play')}catch(e){}
})()}catch(e){console.error('play.js',e)}
