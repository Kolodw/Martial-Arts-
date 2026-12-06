// ============================================================
// /w/wld4.js 🌐 อุดโลกที่ยังบาง (BLOCK 365 · ต่อจาก hrt.js · ใช้ H.on/H.filter เท่านั้น)
//  🐾 สัตว์อสูร: 🌊 มินิเกมข้ามแม่น้ำอพยพ (fx:'w4river' จาก evp-bst3) · 🍼 แม่/พี่น้องพยุงตอนเป็นลูกสัตว์ (อายุ 0–5 เลือดไม่ต่ำกว่าครึ่ง)
//  🔥 นรก 18 ชั้น: 💀 ยมทูตประจำตัว (ความไว้ใจ · คุยทุกครั้งที่ลงชั้น) · 👻 วิญญาณจากชาติก่อนของคุณเอง (LS murim_leg) · 🕸️ ใยแมงมุมเส้นเดียว (มินิเกม)
//  สถานะ: S._w4 (ชีวิตนี้)
// ============================================================
try{(()=>{
const HR=window._hrt;if(!HR){console.warn('wld4: ต้องโหลด hrt ก่อน');return}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p;
const E=s=>{try{return esc(String(s))}catch(e){return String(s)}};
const W=()=>{if(!S._w4)S._w4={};return S._w4};
const AU=()=>{try{return !!auto}catch(e){return false}};
const say=(t,k)=>{try{log(t,k||'')}catch(e){}};const key=t=>{try{keyAdd(t)}catch(e){}};
const sx=k=>{try{sfx(k)}catch(e){}};
const busy=()=>{try{return !S||!S.alive||!!choice._cur||!!modalOpen||!!document.getElementById('ghr')||!!document.getElementById('hrtOv')}catch(e){return true}};
const ovE=()=>document.getElementById('hrtOv');
const ov=h=>{let o=ovE();if(!o){o=document.createElement('div');o.id='hrtOv';document.body.appendChild(o)}o.innerHTML=`<div class="hB">${h}</div>`;o.scrollTop=0;return o};
const ovX=()=>{const o=ovE();if(o)o.remove();try{render()}catch(e){}};
const done=(ok,t,cb)=>{ov(`<div class="hRes ${ok?'ok':'bad'}">${t}</div><button class="hO" id="w4Ok">ไปต่อ</button>`);document.getElementById('w4Ok').onclick=()=>{ovX();cb&&setTimeout(()=>cb(ok),150)}};
const $$=s=>[...document.querySelectorAll('#hrtOv '+s)];
const later=f=>setTimeout(()=>{try{f()}catch(e){console.error('wld4',e)}},260);
const CSS=`#hrtOv .w4lane{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}#hrtOv .w4lane button{height:64px;border-radius:12px;border:1px solid #ffffff24;background:#1d4a6a55;color:inherit;font-size:24px;touch-action:manipulation}
#hrtOv .w4lane button.cr{background:#5a2a2a88;border-color:#ff7b6b}#hrtOv .w4lane button.me{background:#e8b54a55;border-color:#e8b54a}#hrtOv .w4lane button.st{background:#3a6a3a77}
#hrtOv .w4thr{position:relative;height:300px;margin:12px auto;width:120px;border-radius:12px;background:linear-gradient(#ffffff08,#ff4a2a22)}#hrtOv .w4thr i{position:absolute;left:58px;top:0;bottom:0;width:2px;background:#d8d8e8aa}
#hrtOv .w4thr b{position:absolute;left:44px;width:30px;text-align:center;font-size:24px;transition:bottom .15s}#hrtOv .w4thr em{position:absolute;font-style:normal;font-size:18px;left:46px;transition:bottom .3s}`;
try{if(!document.getElementById('w4css')){const st=document.createElement('style');st.id='w4css';st.textContent=CSS;document.head.appendChild(st)}}catch(e){}
const isBeast=()=>!!(S&&S.beastMode&&!S.beastMode.human);

// ============================================================
// 🐾 สัตว์อสูร
// ============================================================
// 🌊 ข้ามแม่น้ำ: 4 ช่องน้ำ × 5 แถว · จระเข้โผล่ช่องที่ฟองอากาศขึ้นก่อนหนึ่งจังหวะ · ก้อนหินให้พักได้
function river(cb){if(AU())return cb(rnd(2,5));const ROW=5;let r=0,pos=1,hit=0,tm=0;
 const step=()=>{if(r>=ROW)return done(hit<=1,hit===0?'คุณขึ้นฝั่งเป็นตัวแรก ขนไม่เปียกเลือดสักหยด':hit===1?'จระเข้งับได้แค่ปลายหาง คุณขึ้นฝั่งได้':'คุณขึ้นฝั่งได้ แต่ทิ้งรอยเลือดไว้ตลอดทาง',()=>cb(ROW-hit));
  const cr=rnd(0,3),cr2=P(.25+r*.08)?(cr+rnd(1,3))%4:-1,stn=P(.4)?[0,1,2,3].filter(x=>x!==cr&&x!==cr2)[0]:-1;
  ov(`<h2>🌊 ข้ามแม่น้ำ · ช่วงที่ ${r+1}/${ROW}</h2><div class="hx">ฟองอากาศผุดขึ้นตรงไหน จระเข้จะโผล่ตรงนั้น — <b>แตะช่องที่ปลอดภัย</b> ก่อนน้ำซัด</div><div class="w3t" style="height:6px;border-radius:3px;background:#ffffff14;overflow:hidden"><i id="w4T" style="display:block;height:100%;background:#4fc3ff;width:100%"></i></div>
   <div class="w4lane">${[0,1,2,3].map(i=>`<button data-l="${i}" class="${i===pos?'me':''}${i===stn?' st':''}">${i===cr||i===cr2?'🫧':i===stn?'🪨':'〰️'}</button>`).join('')}</div><div class="hs">${hit?`โดนไป ${hit}`:'ยังไม่โดน'} · 🪨 = หินให้พัก</div>`);
  const B=$$('[data-l]');B.forEach(b=>b.onclick=()=>{pos=+b.dataset.l;B.forEach(x=>x.classList.toggle('me',x===b))});
  const ms=Math.max(1100,1900-r*170),t=document.getElementById('w4T');requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition=`width ${ms}ms linear`;t.style.width='0%'}));
  tm=setTimeout(()=>{if(!t.isConnected)return;B.forEach((b,i)=>{if(i===cr||i===cr2){b.classList.add('cr');b.textContent='🐊'}});if(pos===cr||pos===cr2){hit++;sx('bad');try{S.hp=Math.max(1,(+S.hp||1)-rnd(8,16))}catch(e){}}else{sx('good');if(pos===stn)try{S.hp=Math.min(S.maxHp,(+S.hp||1)+5)}catch(e){}}r++;setTimeout(step,650)},ms)};step()}
window._evfx=window._evfx||{};
window._evfx.w4river=()=>{later(()=>river(n=>{const f=(S.edf=S.edf||{});f.b3_crossed=1;try{S.fame=(+S.fame||0)+n*4;S.int=(+S.int||0)+1}catch(e){}
 say(n>=5?'🌊 คุณข้ามแม่น้ำจระเข้ได้โดยไม่มีรอยแผล ฝูงอื่นเริ่มรอให้คุณข้ามก่อนทุกปี':n>=4?'🌊 ข้ามแม่น้ำได้ ทุ่งหญ้าฝั่งเหนือเขียวกว่าที่ฝันไว้':`🌊 ข้ามได้ แต่จระเข้ตัวหนึ่งจำกลิ่นเลือดคุณไว้แล้ว`,n>=4?'good':'')}))};
window._evfx.w4cub=()=>{try{if((S.age|0)<=5&&S.hp<S.maxHp*.5){S.hp=Math.round(S.maxHp*.6);say('🍼 แม่คาบคุณกลับโพรง เลียแผลให้ทั้งคืน','')}}catch(e){}};
// 🍼 วัยลูกสัตว์: แม่ยังอยู่ = ไม่ปล่อยให้ตายเพราะเรื่องเล็ก (ช่วงเกิดใหม่ที่ยังเล่นไม่ทันได้เล่น)
try{H.on('year','w4-cub',()=>{try{if(!isBeast()||(S.age|0)>5)return;const d=W();if(S.hp<S.maxHp*.5){const lost=S.edf&&S.edf.b3_savedmom===undefined&&S.edf.b3_hunterscent;if(lost)return;S.hp=Math.round(S.maxHp*.55);if(!d.cubMsg||S.age-d.cubMsg>=2){d.cubMsg=S.age|0;say(rp(['🍼 แม่คาบเนื้อมาวางตรงหน้า แล้วนอนคร่อมคุณไว้จนเช้า','🍼 พี่น้องนอนเบียดกันรอบตัวคุณ ไออุ่นทำให้แผลหายเร็วกว่าที่ควร','🍼 แม่เลียแผลให้ทั้งคืน ยังไม่ถึงเวลาที่คุณจะต้องสู้คนเดียว']),'')}}}catch(e){}})}catch(e){}

// ============================================================
// 🔥 นรก 18 ชั้น
// ============================================================
const inHell=()=>!!(S&&S.ch==='hell'&&S.hell&&S.alive);
const YM=['ยมทูตหน้าเศร้า','ยมทูตไร้เงา','ยมทูตขี้เมา','ยมทูตตาเดียว'];
const YMT=[
 lv=>`"ชั้นที่ ${lv} แล้วเหรอ คนส่วนใหญ่ร้องไห้ตั้งแต่ชั้นสาม" มันเดินนำหน้าคุณไป ไม่ได้หันมามอง`,
 lv=>`"ข้าเคยเป็นคนเหมือนเจ้า ตายตอนอายุยี่สิบสาม" มันพูดขึ้นมาเองโดยไม่มีใครถาม แล้วเงียบไปทั้งชั้น`,
 lv=>`"ผู้คุมชั้นหน้าเกลียดคนที่ก้มหัว" มันกระซิบตอนผ่านประตู "แต่เกลียดคนที่เงยหน้ามากกว่า"`,
 lv=>`"เจ้ารู้ไหมว่าทำไมนรกมีสิบแปดชั้น" มันหัวเราะ "เพราะคนเขียนกฎขี้เกียจนับต่อ"`,
 lv=>`"ถ้าเจ้าขึ้นไปได้ ช่วยบอกแม่ข้าทีว่าข้าไม่ได้หนีออกจากบ้าน" มันยื่นปิ่นปักผมอันหนึ่งให้คุณ`];
function hellTick(){const d=W(),h=S.hell;if(!d.hl){d.hl={ym:rp(YM),tr:0,lv:h.lv|0,talk:0,legSeen:[],thr:0}}const L=d.hl;
 // ลงชั้นใหม่ → ยมทูตพูด (ไม่ใช่ทุกครั้ง)
 if((h.lv|0)>L.lv){L.lv=h.lv|0;if(L.talk<YMT.length&&P(.6)){const t=YMT[L.talk](L.lv);L.talk++;
  choice(`💀 ${L.ym}`,t,[
   {t:'🤝 ตอบกลับดีๆ',s:'ความไว้ใจ +1',f(){L.tr++;say(`💀 ${E(L.ym)}ชะลอฝีเท้าให้คุณเดินทัน`,'')}},
   {t:'😶 เงียบ',s:'',f(){}},
   ...(L.talk===5?[{t:'📿 รับปิ่นไว้ สัญญาว่าจะบอก',s:'ถ้าขึ้นไปเกิดได้',f(){L.tr+=2;L.pin=1;key(`รับปิ่นจาก${L.ym}`);say('📿 ปิ่นเย็นเฉียบในมือ คุณไม่รู้ด้วยซ้ำว่าแม่ของมันชื่ออะไร','myth')}}]:[])]);return true}}
 // ความไว้ใจสูง → ยมทูตแอบช่วย (ครั้งละไม่เกิน 1 ต่อ 6 ปี)
 if(L.tr>=3&&(!L.help||S.age-L.help>=6)&&P(.25)){L.help=S.age|0;const ess=rnd(2,4);h.ess=(h.ess|0)+ess;say(`💀 ${E(L.ym)}ทำแก่นนรกหล่นไว้ข้างเท้าคุณ ${ess} ก้อน แล้วมองไปทางอื่น (🔥 +${ess})`,'good');return false}
 // วิญญาณจากชาติก่อนของคุณเอง
 const leg=(()=>{try{return (LS.get('murim_leg',[])||[]).filter(x=>x&&x.n&&x.n!==S.name)}catch(e){return[]}})();const cand=leg.filter(x=>!L.legSeen.includes(x.n));
 if(cand.length&&(h.lv|0)>=2&&P(.12)){const x=rp(cand);L.legSeen.push(x.n);
  choice('👻 วิญญาณที่หน้าคุ้น',`ในแถววิญญาณที่ต่อคิวลงกระทะทองแดง มีคนหนึ่งหันมามองคุณ <b>${E(x.n)}</b>「${E(x.e||'')}」 อายุ ${x.a|0} ปีตอนตาย<br>คุณไม่เคยเจอเขา แต่จำทุกอย่างของเขาได้ — <b>เพราะเขาคือคุณในชาติก่อน</b>`,[
   {t:'🔥 ลงกระทะแทนเขาหนึ่งรอบ',s:'เจ็บ · กรรม +',f(){try{S.hp=Math.max(1,S.hp-Math.round(S.maxHp*.3));S.karma=(+S.karma||0)+20}catch(e){}h.ess=(h.ess|0)+3;key(`รับโทษแทนตัวเองชาติก่อน (${x.n})`);say(`🔥 ${E(x.n)}ยืนมองคุณจากริมกระทะ ก่อนจะจางหายไป ตรงที่เขายืนเหลือแก่นนรกสามก้อน (🔥 +3)`,'myth')}},
   {t:'🗣️ ถามว่าเขาเสียใจเรื่องอะไรที่สุด',s:'',f(){const R=['"ไม่ได้บอกลาแม่"','"เลือกดาบแทนคนที่รอ"','"ตายก่อนลูกโต"','"ไม่เคยกล้าทำอะไรเลยสักอย่าง"','"เชื่อคนผิด"'];try{S.int=(+S.int||0)+4}catch(e){}say(`🗣️ ${E(x.n)}ตอบสั้นๆ ${rp(R)} — คุณจะจำคำนี้ไว้ในชาติต่อไป`,'myth');key(`ชาติก่อนบอกว่าเสียใจที่สุด`)}},
   {t:'🚶 เดินผ่าน',s:'',f(){say(`🚶 ${E(x.n)}ก้มหน้าลงตอนคุณเดินผ่าน เหมือนคนที่ไม่อยากให้ใครเห็นว่าตัวเองตกนรก`,'')}}]);return true}
 // 🕸️ ใยแมงมุมเส้นเดียว (ชั้น 9 ขึ้นไป · ชีวิตละครั้ง)
 if(!L.thr&&(h.lv|0)>=9&&P(.1)){L.thr=1;
  choice('🕸️ ใยแมงมุมจากฟ้า',`ใยแมงมุมเส้นหนึ่งห้อยลงมาจากความมืดเบื้องบน เงินวาวอยู่กลางไฟนรก ใครๆ ก็รู้เรื่องเล่านี้ — ถ้าปีนถึงข้างบน จะได้ไปเกิดใหม่ แต่ใยเส้นเดียวรับคนได้ไม่กี่คน`,[
   {t:'🧗 ปีน',s:'มินิเกม · กดค้างปีน · ตัดสินใจเรื่องคนข้างล่าง',noFate:true,f(){later(()=>thread(r=>threadEnd(r,L)))}},
   {t:'🙅 ไม่เชื่อ',s:'',f(){say('🙅 ใยแมงมุมขาดลงตอนมีคนปีนขึ้นไปครึ่งทาง คุณได้ยินเสียงร้องยาวนานกว่าเสียงร้องไหนๆ ในนรก','')}}]);return true}
 return false}
// มินิเกมใยแมงมุม: กดค้างเพื่อปีน · ใยสั่นเมื่อน้ำหนักมาก · ระหว่างทางมีวิญญาณปีนตามขึ้นมา → ต้องตัดสินใจ
function thread(cb){if(AU())return cb({top:P(.5),cut:P(.4),fol:rnd(0,4)});let y=0,on=0,iv=0,fol=0,cut=0,ask=0,dead=0,shk=0;
 ov(`<h2>🕸️ ใยแมงมุมเส้นเดียว</h2><div class="hx">กดค้างเพื่อปีน · <b>ใยสั่น = ปล่อยมือก่อน</b> ไม่งั้นขาด</div><div class="w4thr"><i></i><b id="w4Me">🧗</b><em id="w4Fl" style="bottom:0"></em></div><div class="hs" id="w4S" style="text-align:center">0%</div><div id="w4Q"></div><button class="hBig" id="w4H">กดค้างปีน</button>`);
 const me=document.getElementById('w4Me'),fl=document.getElementById('w4Fl'),s=document.getElementById('w4S'),q=document.getElementById('w4Q'),hb=document.getElementById('w4H'),th=document.querySelector('#hrtOv .w4thr i');
 const draw=()=>{me.style.bottom=(y*2.6)+'px';fl.textContent='👤'.repeat(Math.min(5,fol));fl.style.bottom=Math.max(0,y*2.6-40)+'px';s.textContent=Math.round(y)+'%'+(fol?` · มีคนปีนตาม ${fol}`:'')};
 const fin=top=>{dead=1;clearInterval(iv);done(top,top?(cut?'คุณถึงข้างบน แสงสว่างจ้าจนลืมตาไม่ขึ้น ข้างล่างเงียบสนิท':'คุณถึงข้างบน ใยไม่ขาด และมีมือหนึ่งโผล่ตามขึ้นมาจากความมืด'):'ใยขาดกลางทาง คุณร่วงกลับลงไปในไฟ',()=>cb({top,cut,fol}))};
 iv=setInterval(()=>{if(!hb.isConnected)return clearInterval(iv);if(dead||ask)return;
  if(P(.012+fol*.006)&&!shk){shk=1;th.style.background='#ff6b6b';setTimeout(()=>{shk=0;th.style.background=''},900)}
  if(on){if(shk&&P(.12)){return fin(false)}y+=.55;if(y>=100)return fin(true)}
  if(y>25&&fol<5&&P(.01))fol++;
  if(y>55&&fol>=2&&!cut&&!ask&&!q._asked){q._asked=1;ask=1;on=0;q.innerHTML=`<div class="hx">ข้างล่างมีวิญญาณปีนตามขึ้นมา ${fol} คน ใยเริ่มยืด</div><button class="hO" data-q="cut">✂️ ตะโกนให้พวกมันลงไป แล้วเขย่าใย</button><button class="hO" data-q="keep">🤲 ปล่อยให้ปีนตามมา</button>`;
   q.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(b.dataset.q==='cut'){cut=1;fol=0;if(P(.5)){q.innerHTML='';return fin(false)}}q.innerHTML='';ask=0})}
  draw()},60);
 const dn=e=>{e.preventDefault();on=1;hb.classList.add('on')},up=()=>{on=0;hb.classList.remove('on')};hb.addEventListener('pointerdown',dn);hb.addEventListener('pointerup',up);hb.addEventListener('pointerleave',up);hb.addEventListener('pointercancel',up)}
function threadEnd(r,L){const h=S.hell;
 if(r.top&&!r.cut){h.ess=(h.ess|0)+10+r.fol*3;try{S.karma=(+S.karma||0)+40;S.lifespan=(+S.lifespan||60)+10}catch(e){}key('ปีนใยแมงมุมขึ้นจากนรกโดยไม่ทิ้งใคร');say(`🕸️ <b>ใยแมงมุมไม่ขาด</b> — วิญญาณ ${r.fol} ดวงที่ปีนตามมาขึ้นถึงข้างบนพร้อมคุณ ตำนานเก่าเล่าผิดมาตลอด (🔥 +${10+r.fol*3} · อายุขัย +10)`,'myth')}
 else if(r.top){h.ess=(h.ess|0)+8;try{S.karma=(+S.karma||0)-30}catch(e){}key('ปีนใยแมงมุมขึ้นจากนรกคนเดียว');say('🕸️ คุณถึงข้างบนคนเดียว ได้แก่นนรกมาแปดก้อน (🔥 +8) แต่ทุกคืนหลังจากนั้นคุณฝันว่ายังเกาะใยอยู่','bad')}
 else{try{S.hp=Math.max(1,S.hp-Math.round(S.maxHp*.35))}catch(e){}say('🕸️ คุณร่วงกลับลงมากลางไฟ '+(L.ym?E(L.ym)+'ยื่นมือมาดึงคุณขึ้นจากกระทะ "ข้าก็เคยเชื่อเรื่องนั้น"':''),'bad')}}

// ============================================================
// ตัวจัดการ
// ============================================================
try{H.on('year','wld4',()=>{try{if(!S||!S.alive)return;const d=W();if(d.y===S.age)return;d.y=S.age;
 setTimeout(()=>{try{if(busy())return;if(inHell()){if(hellTick())return}}catch(e){console.error('wld4',e)}},2600)}catch(e){}})}catch(e){console.error('wld4 year',e)}
window._wd4={river,thread,hellTick};
})()}catch(e){console.error('wld4',e)}
try{wReady('wld4')}catch(e){}
