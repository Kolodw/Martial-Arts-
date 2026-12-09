// ============================================================
// /w/r20.js 🩸 โหมด 20+ (BLOCK 368 · รอ window._myth · จุดเกาะ H ล้วน · เหตุการณ์ข้อมูลใน w/evp-r20.js)
//  เปิดเป็นค่าเริ่มต้น · คำเตือนตอนเข้าเว็บครั้งแรก (#r20W · LS murim_r20w) · ปิดได้จากคำเตือนหรือเมนู ☰ (LS murim_r20 = '0')
//  ธง: r20 (เปิดอยู่) · r20_<โลก> (r20_mw r20_murim ฯลฯ จาก _myth.W()) · r20_d1/d2 (ความเสื่อม ≥30/≥60) · r20_ad (เสพติด ≥50)
//  สถานะ S._r20 {dg ความเสื่อม 0–100, ad การเสพติด 0–100, kill, jail, rep}
//  ผลจากเหตุการณ์: fx:'r20' + r20:{dg:+n, ad:+n, kill:1, jail:1, rep:1, ht:+n, foe:'ชื่อ|เหตุ', in:ปีคุก, out:1}
//  📜 บัญชีบาป S._r20.vic → แสดงใน #end ตอนตาย (.r20Led) · 🔄 เกิดใหม่ในบ้านเหยื่อ (LS murim_r20rb · 40% · โลกเดียวกัน → rbMeet อายุ 18+)
//  🩸 โลกสร้างเองโทนดิบเถื่อน: S.pvK.x.r2 (ตั้งในแท็บ 🌍 โลก ของตัวสร้าง · api/online.js เก็บ x.r2) → rawEv สุ่มเหตุการณ์ r20 เพิ่ม
//  ขอบเขตเนื้อหา: รุนแรง/อบายมุข/ศีลธรรมเทา เล่าดิบได้ · ไม่บรรยายฉากเพศ · ไม่มีเรื่องเพศที่เกี่ยวกับเด็ก · ไม่สอนวิธีทำยา/อาวุธ
// ============================================================
(function(){let tries=0;const boot=()=>{const M=window._myth;if(!M||typeof H==='undefined'){if(++tries<80)setTimeout(boot,500);return}if(window._r20)return;
const {E,lg,eff,alive,busy,pk}=M;const LK='murim_r20',RB='murim_r20rb',KK='murim_r20k';
const on=()=>{try{return localStorage.getItem(LK)!=='0'}catch(e){return true}};
const F=()=>{S.edf=S.edf||{};return S.edf};
const R2=()=>{if(S._r20&&!S._r20.foes){S._r20.foes=[];S._r20.ht=S._r20.ht|0;S._r20.pr=S._r20.pr|0}if(!S._r20)S._r20={dg:0,ad:0,kill:0,jail:0,rep:0,ht:0,pr:0,foes:[],nm:0};return S._r20};
const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
function flags(){if(!S)return;const f=F();let w='';try{w=M.W()}catch(e){}
 if(!on()){Object.keys(f).forEach(k=>{if(k==='r20'||k.startsWith('r20_'))f[k]=0});return}
 const r=R2();f.r20=1;if(w)f['r20_'+w]=1;f.r20_d1=r.dg>=30?1:0;f.r20_d2=r.dg>=60?1:0;f.r20_ad=r.ad>=50?1:0;if(r.jail)f.r20_jail=1;if(r.kill)f.r20_kill=1;f.r20_in=r.pr>0?1:0;f.r20_tr=r.kill>=3?1:0;f.r20_hot=r.ht>=40?1:0;f.r20_fam=(S.spouse||(S.kids&&S.kids.length)||(S.children&&S.children.length))?1:0;f.r20_foe=r.foes.length?1:0;f.r20_famd=f.r20_fam&&r.dg>=30?1:0}
// 📜 บัญชีบาป: ทุกครั้งที่ฆ่า/ทำร้าย (kill หรือ foe) จดชื่อ สิ่งที่ทำ อายุ · ตอนตายแสดงในหน้าสรุป + ชีวิตเขาหลังจากนั้น
const AFT={k:['ไม่มีใครมารับศพ เขาถูกฝังในหลุมไม่มีชื่อ','แม่ของเขายังตั้งสำรับข้าวรอทุกเย็นอีกสิบปี','ลูกของเขาโตมาโดยไม่รู้ว่าพ่อหน้าตาเป็นยังไง','คนในบ้านเขาย้ายออกไปภายในปีนั้น ไม่มีใครอยากอยู่ในบ้านที่มีแต่ความทรงจำ'],
 h:['เขาไม่เคยกลับไปเป็นคนเดิม','เขานอนไม่หลับเกินสามชั่วโมงไปจนตาย','เขาเลิกออกจากบ้านหลังตะวันตก','เขาเล่าเรื่องคุณให้ลูกฟัง ในแบบที่คุณไม่อยากได้ยิน']};
function vic(kind,n,w,ev,o){try{const r=R2();r.vic=r.vic||[];if(r.vic.length>=14)return;const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\{\w+\}/g,'').trim();
 r.vic.push({k:kind,n:n||'',w:w||strip(ev&&ev.t),a:S.age|0,o:strip(o&&o.t).replace(/^[^\s]+\s/,'').slice(0,40),af:pk(AFT[kind])})}catch(e){}}
(window._evfx=window._evfx||{}).r20=(ctx,o,ev)=>{try{const d=o&&o.r20;if(!d||!S)return;const r=R2();
 if(d.foe){const[n,w]=String(d.foe).split('|');vic(d.kill?'k':'h',n,w,ev,o)}else if(d.kill)vic('k','','',ev,o);
 if(d.dg){const b=r.dg;r.dg=cl(r.dg+d.dg);if(b<60&&r.dg>=60)lg('🖤 <b>ความเสื่อม 60</b> — คุณเลิกนับแล้วว่าทำอะไรไปบ้าง และนั่นคือสิ่งที่น่ากลัวที่สุด','myth');else if(b<30&&r.dg>=30)lg('🖤 <b>ความเสื่อม 30</b> — กระจกเงาบ้านคุณสะท้อนคนที่คุณเคยเกลียด','sum')}
 if(d.ad){const b=r.ad;r.ad=cl(r.ad+d.ad);if(b<50&&r.ad>=50)lg('💊 <b>เสพติด 50</b> — ตื่นมาสิ่งแรกที่คิดไม่ใช่ข้าว ไม่ใช่คน แต่เป็นมัน','sum')}
 if(d.kill){r.kill++;r.ht=cl(r.ht+12)}if(d.jail)r.jail++;if(d.ht)r.ht=cl(r.ht+d.ht);if(d.dg>0)r.ht=cl(r.ht+d.dg*.35);
 if(d.foe&&r.foes.length<8){const[n,w]=String(d.foe).split('|');r.foes.push({n:n||'คนที่คุณทำร้าย',w:w||'',y:S.age|0,lv:1})}if(d.in)jail(d.in);if(d.out){r.pr=0;F().r20_in=0}if(d.rep){r.rep=1;r.dg=cl(r.dg-30)}flags()}catch(e){console.error('r20 fx',e)}};
function yearFx(){const r=R2();if(r.ad>=40){const t=eff({hp:-Math.round(r.ad/8),mp:-.04});lg(`💊 ร่างกายจ่ายค่าของที่คุณเสพทุกวัน มือสั่น เหงื่อออกตอนกลางคืน${t}`,'');}
 if(r.ad>0&&r.ad<40)r.ad=cl(r.ad-3);if(r.dg>0&&!r.kill)r.dg=cl(r.dg-1)}
// ---------------------------------------------------------------- ⛓️ คุก · ⚖️ ตำรวจตามสืบ · 🕸️ ศัตรูที่จำได้ · 🧠 ฝันร้าย
function jail(y){const r=R2();r.pr=Math.max(r.pr,y|0);r.jail++;r.ht=10;F().r20_in=1;F().r20_jail=1;lg(`⛓️ <b>ศาลตัดสินจำคุก ${r.pr} ปี</b> ประตูเหล็กปิดลงข้างหลังคุณ เสียงมันดังกว่าที่เคยได้ยินในหนัง`,'myth');try{M.isl&&M.isl({ic:'⛓️',h:'เข้าคุก',t:r.pr+' ปี'})}catch(e){}}
function raid(){const r=R2();try{window._pxe&&_pxe.cue({who:['police'],act:'flee'},15000)}catch(e){}const lw=(()=>{try{return(window._story&&window._story.WN&&window._story.WN[M.W()]||{}).law}catch(e){}})()||'เจ้าหน้าที่';
 choice('🚨 หลักฐานครบแล้ว',`ตีห้า ${lw}สิบนายล้อมบ้านคุณ แฟ้มหนาเท่าหมอนวางอยู่บนโต๊ะหัวหน้าทีม ทุกอย่างที่คุณทำถูกจดไว้ (ความร้อน ${r.ht})`,[
 {_my:1,t:'🏃 หนีไปให้ไกลที่สุด',s:'ทิ้งทุกอย่าง',f(){if(Math.random()<.5){r.ht=35;lg(`🏃 คุณหนีออกทางหลังคาพร้อมเสื้อผ้าหนึ่งชุด ชีวิตเดิมทั้งหมดถูกยึด${eff({mp:-.4,fame:-20})}`,'epic')}else{lg('🏃 ปลายซอยมีคนรออยู่แล้ว','');jail(4+Math.floor(r.dg/15))}}},
 {_my:1,t:'💰 ยัดเงินหัวหน้าทีม',s:'ถ้าเงินพอ',f(){if(Math.random()<.6){r.ht=25;lg(`💰 แฟ้มหายไปจากโต๊ะ คืนนั้นหัวหน้าทีมได้รถคันใหม่${eff({mp:-.35})}`,'epic')}else{lg('💰 หัวหน้าทีมคนนี้ไม่รับเงิน และจดเพิ่มอีกข้อหาหนึ่ง','');jail(6+Math.floor(r.dg/12))}}},
 {_my:1,t:'⚖️ จ้างทนายสู้คดี',s:'ใช้เวลานานและแพง',f(){const ok=Math.random()<.35+Math.min(.25,(S.int|0)/400);if(ok){r.ht=20;lg(`⚖️ หลักฐานชิ้นสำคัญเป็นโมฆะเพราะเก็บผิดขั้นตอน คุณเดินออกจากศาลพร้อมรอยยิ้มที่คนทั้งประเทศเกลียด${eff({mp:-.3})}`,'epic')}else jail(3+Math.floor(r.dg/15))}},
 {_my:1,t:'🙇 ยอมรับทุกข้อหา',s:'โทษเบาลง',f(){r.rep=1;r.dg=cl(r.dg-15);jail(2+Math.floor(r.dg/25))}}])}
function prisonYear(){const r=R2();r.pr--;if(r.pr<=0){r.pr=0;F().r20_in=0;lg(pk(['🚪 ประตูคุกเปิดออก ข้างนอกแดดจ้าจนแสบตา ไม่มีใครมารอรับ','🚪 คุณเดินออกมาพร้อมถุงพลาสติกหนึ่งใบ โลกข้างนอกเปลี่ยนไปเยอะกว่าที่คิด','🚪 วันที่ได้ออก แม่มารอหน้าประตู ผมแม่ขาวทั้งหัว'])+eff({cha:-2}),'epic');return}
 lg(pk(['⛓️ อีกปีในห้องขัง คุณนับวันด้วยรอยขีดบนผนัง','⛓️ ข้าวในคุกเหมือนเดิมทุกวัน คุณเลิกบ่นตั้งแต่ปีแรก','⛓️ คนข้างเตียงถูกย้ายออกไป คนใหม่เข้ามาแทน หน้าตาเหมือนคุณตอนเข้ามาใหม่ๆ'])+` (เหลือ ${r.pr} ปี)`,'sum')}
function foeBack(){const r=R2();if(!r.foes.length)return;const i=Math.floor(Math.random()*r.foes.length),fo=r.foes[i];r.foes.splice(i,1);const yrs=Math.max(1,(S.age|0)-fo.y);
 choice('🕸️ คนที่จำคุณได้',`<b>${E(fo.n)}</b>${fo.w?' — '+E(fo.w):''}<br>${yrs} ปีผ่านไป เขายังจำหน้าคุณได้ทุกรายละเอียด วันนี้เขายืนอยู่ตรงหน้า และไม่ได้มาคนเดียว`,[
 {_my:1,t:'⚔️ จบให้มันจบ',s:'สู้',f(){const ok=Math.random()<.5+Math.min(.3,(typeof realmIdx==='function'?realmIdx():0)*.04);if(ok){r.dg=cl(r.dg+8);r.kill++;vic('k',fo.n,'กลับมาทวงแค้นเรื่อง'+(fo.w||'เก่า'),null,{t:'x ฆ่าซ้ำ'});r.ht=cl(r.ht+10);lg(`⚔️ ${E(fo.n)}ล้มลงตรงหน้าคุณ สิ่งที่เขาพูดคำสุดท้ายคือชื่อของคุณ${eff({karma:-8})}`,'epic')}else lg(`⚔️ ${E(fo.n)}เตรียมตัวมา${yrs} ปี คุณเตรียมตัวมาสามวินาที${eff({hp:-35,mp:-.1})}`,'')}},
 {_my:1,t:'💵 จ่ายให้เรื่องจบ',f(){lg(`💵 ${E(fo.n)}รับเงินแล้วถุยน้ำลายใส่รองเท้าคุณ เรื่องจบ แต่ไม่ได้จบในใจใคร${eff({mp:-.25})}`,'sum')}},
 {_my:1,t:'🙇 ขอโทษต่อหน้า',s:'อาจไม่พอ',f(){if(Math.random()<.45){r.dg=cl(r.dg-10);lg(`🙇 ${E(fo.n)}ร้องไห้ ไม่ได้ให้อภัย แต่เดินจากไป คืนนั้นคุณนอนหลับได้เป็นครั้งแรกในรอบหลายปี${eff({karma:12})}`,'epic')}else lg(`🙇 "คำขอโทษของแกเอาอะไรคืนมาไม่ได้" เขาลงมือก่อนเดินจากไป${eff({hp:-25,karma:6})}`,'')}},
 {_my:1,t:'🏃 หนี',f(){if(r.foes.length<8)r.foes.push(Object.assign(fo,{y:S.age|0,lv:fo.lv+1}));lg(`🏃 คุณหนีพ้นวันนี้ ${E(fo.n)}รู้ที่อยู่ใหม่ของคุณแล้ว`,'sum')}}])}
// 🩸 โลกที่ผู้สร้างตั้งโทน "ดิบเถื่อน" (S.pvK.x.r2) → สุ่มเหตุการณ์ 20+ ที่เข้าเงื่อนไขเพิ่มอีกปีละ ~30%
const raw=()=>{try{return !!(S&&S.pvK&&S.pvK.x&&S.pvK.x.r2)}catch(e){return false}};
function rawEv(){try{if(!window.EVD)return false;const f=F(),a=S.age|0;let w='';try{w=window._story.W()}catch(e){}
 const L=EVD.list().filter(id=>/^r20/.test(id)).map(id=>EVD.get(id)).filter(e=>e&&!e.root&&(e.w==='*'||(e.w||[]).includes(w))&&(!e.age||(a>=e.age[0]&&a<=e.age[1]))&&(!e.need||f[e.need])&&(!e.not||!f[e.not])&&!(e.once&&(S.edcd||{})[e.id]!=null)&&!((S.edcd||{})[e.id]!=null&&a-(S.edcd||{})[e.id]<(e.cd==null?25:e.cd)));
 return L.length?EVD.run(pk(L).id):false}catch(e){return false}}
function dream(){const r=R2();r.nm++;const t=eff({int:-1,hp:-2});lg(pk([`🌑 คุณฝันเห็นหน้าคนที่ตายด้วยมือคุณ เขาไม่พูดอะไร แค่ยืนมอง ตื่นมาหมอนเปียก`,`🌑 ตีสามคุณสะดุ้งตื่น ได้ยินเสียงนั้นอีกแล้ว เสียงสุดท้ายก่อนเงียบ`,`🌑 คุณล้างมือนานจนผิวแดง ทั้งที่มือสะอาดอยู่แล้ว`])+t,'sum')}
// ⛓️ ติดคุก = เรื่องข้างนอกทำอะไรไม่ได้: เหตุการณ์ข้อมูลอื่นถูกตัดที่ evd.js (ธง r20_in) · ตัวเลือกจากระบบเดิมของเกมกลายเป็น "ข่าวจากข้างนอก" ให้ฟังอย่างเดียว
let T20=null;const t20=()=>{if(T20)return T20;T20=new Set();try{EVD.list().filter(id=>/^r20/.test(id)).forEach(id=>{const e=EVD.get(id);if(e&&e.t)T20.add(String(e.t).replace(/\{\w+\}/g,''))})}catch(e){}return T20};
H.filter('choice','r20jail',a=>{try{if(!a||!S||!S.alive||!S._r20||!(S._r20.pr>0)||!on())return a;const o=a.opts||[];if(o.some(x=>x&&x._my))return a;
 const t=String(a.title||'');if(/^(⛓️|🚨|🕸️|🔄|🩸|🌑|🚪)/.test(t)||t20().has(t)||[...t20()].some(x=>x.length>6&&t.startsWith(x.slice(0,8))))return a;
 return{title:'⛓️ ข่าวจากข้างนอก',text:`เรื่องนี้มาถึงหูคุณผ่านลูกกรง: <b>${t.replace(/<[^>]+>/g,'')}</b><br>ข้างนอกชีวิตเดินต่อไปโดยไม่มีคุณ คุณทำได้แค่ฟัง (เหลืออีก ${S._r20.pr} ปี)`,opts:[{t:'🤐 ได้แต่ฟัง',s:'ยังอยู่ในคุก',f(){}}]}}catch(e){return a}});
// 📜 บัญชีบาปติดตัวข้ามชาติ: ชาติก่อนฆ่า ≥3 หรือเสื่อม ≥60 → ชาตินี้เกิดลำบาก + ฉายา · ชาติก่อนกลับใจ → ได้พรเล็กน้อย (LS murim_r20k · ใช้ครั้งเดียว)
function karmaIn(){let k=null;try{k=JSON.parse(localStorage.getItem(KK)||'null');localStorage.removeItem(KK)}catch(e){}if(!k||!on())return;
 setTimeout(()=>{try{if(!S||!S.alive)return;const r=R2();
  if(k.rep){lg(`🕯️ <b>กรรมชาติก่อน: คนบาปที่กลับใจ</b> — ชาติก่อนคุณทำผิดไว้มาก แต่ปีสุดท้ายคุณหยุดได้ ชาตินี้ฟ้าเลยให้โอกาสอีกครั้ง${eff({karma:10,cha:2})}`,'myth');return}
  const heavy=k.kill>=3||k.dg>=60;if(!heavy&&k.dg<30)return;
  if(heavy){try{S.maxHp=Math.max(30,Math.round((S.maxHp||100)*.88));S.hp=Math.min(S.hp,S.maxHp)}catch(e){}r.nm=(r.nm|0)+2;r.dg=cl(r.dg+10);
   const tt=k.kill>=6?'ผู้เกิดมาพร้อมเลือดในฝ่ามือ':k.boss?'ทายาทของบาปเจ้าพ่อ':'ผู้แบกกรรมชาติก่อน';r.tt=tt;
   lg(`📜 <b>กรรมชาติก่อน: 「${tt}」</b> — ชาติก่อนคุณฆ่าไป ${k.kill} คน ชาตินี้คุณเกิดมาร่างกายอ่อนแอกว่าคนอื่น เด็กแรกเกิดร้องไห้ทุกครั้งที่ฝันร้าย และหมอดูทุกคนไม่ยอมดูดวงให้${eff({karma:-12,hp:-6})}`,'myth');try{M.isl&&M.isl({ic:'📜',h:'กรรมชาติก่อน',t:tt})}catch(e){}}
  else lg(`📜 <b>กรรมชาติก่อนติดตัวมาเล็กน้อย</b> — คนแปลกหน้ามักไม่ไว้ใจคุณตั้งแต่แรกเห็น โดยที่คุณไม่รู้ว่าทำไม${eff({karma:-5,cha:-1})}`,'sum')}catch(e){}},2600)}
function warn(){try{if(localStorage.getItem('murim_r20w')||document.getElementById('r20W'))return}catch(e){return}
 const d=document.createElement('div');d.id='r20W';d.innerHTML=`<div class="r20Bx"><b>🩸 คำเตือนเนื้อหา</b><p>เกมนี้เป็น<b>เรื่องแต่ง</b>สำหรับผู้อ่านอายุ <b>20 ปีขึ้นไป</b> มีความรุนแรง การฆ่า การทรมาน ยาเสพติด การพนัน และอาชญากรรม เล่าแบบไม่กรอง</p><p class="r20S">ทุกอย่างในเกมไม่ได้สนับสนุนให้ทำจริง · ปิดเนื้อหาหนักได้ทีหลังที่เมนู ☰</p><button class="r20Y">เข้าใจแล้ว เข้าเล่น</button><button class="r20N">ขอเวอร์ชันเบา (ปิดเนื้อหาหนัก)</button></div>`;
 const st=document.createElement('style');st.textContent='#r20W{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:18px}#r20W .r20Bx{max-width:420px;background:#17131a;border:1px solid #6b1d2a;border-radius:14px;padding:18px;color:#eee;font-size:15px;line-height:1.6}#r20W .r20Bx b:first-child{font-size:18px;color:#ff6b7a}#r20W .r20S{font-size:13px;opacity:.75}#r20W button{display:block;width:100%;margin-top:10px;padding:12px;border-radius:10px;border:0;font-size:15px;font-weight:700;cursor:pointer}#r20W .r20Y{background:#b3263a;color:#fff}#r20W .r20N{background:transparent;color:#bbb;border:1px solid #444}';
 const done=v=>{try{localStorage.setItem('murim_r20w','1');localStorage.setItem(LK,v)}catch(e){}d.remove();st.remove();try{if(S)flags()}catch(e){}};
 d.querySelector('.r20Y').onclick=()=>done('1');d.querySelector('.r20N').onclick=()=>done('0');document.head.appendChild(st);document.body.appendChild(d)}
function gate(){try{closeM()}catch(e){}if(on()){choice('🩸 โหมด 20+',`เปิดอยู่ · 🖤 ความเสื่อม ${S&&S._r20?S._r20.dg:0} · 💊 เสพติด ${S&&S._r20?S._r20.ad:0} · 🚨 ความร้อน ${S&&S._r20?S._r20.ht|0:0} · 🕸️ ศัตรู ${S&&S._r20&&S._r20.foes?S._r20.foes.length:0}`,[
  {_my:1,t:'🔒 ปิดเนื้อหาหนัก',s:'เหตุการณ์ 20+ จะหยุดเกิด',f(){try{localStorage.setItem(LK,'0')}catch(e){}flags();lg('🔒 ปิดโหมด 20+ แล้ว','sum')}},{_my:1,t:'↩️ เปิดไว้เหมือนเดิม',f(){}}]);return}
 choice('🩸 เปิดเนื้อหา 20+',`ตอนนี้ปิดอยู่ · เนื้อหาสำหรับผู้ใหญ่อายุ <b>20 ปีขึ้นไป</b><br>ความรุนแรง ยาเสพติด การพนัน อาชญากรรม การทรมาน และทางเลือกที่ชั่วจริงๆ เล่าแบบไม่กรอง<br>เพิ่มค่า 🖤 ความเสื่อม และ 💊 การเสพติด ที่มีผลกับชีวิตจริงในเกม`,[
  {_my:1,t:'✅ ฉันอายุ 20 ปีขึ้นไป เปิดเลย',f(){try{localStorage.setItem(LK,'1')}catch(e){}R2();flags();lg('🩸 <b>เปิดโหมด 20+</b> — เมืองนี้ไม่ใจดีกับใครอีกต่อไป','myth')}},
  {_my:1,t:'❌ ไม่ใช่ / ไม่เอา',f(){}}])}
H.on('menu','r20',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.r20B'))return;const r=S&&S._r20;
 g.insertAdjacentHTML('beforeend',`<button class="opt r20B" onclick="_r20.gate()">🩸 โหมด 20+<small>${on()?`เปิด · 🖤 ${r?r.dg:0} · 💊 ${r?r.ad:0} · 🚨 ${r?r.ht|0:0}`:'ปิดอยู่'}</small></button>`)}catch(e){}});
H.on('life','r20',()=>{try{if(S){S._r20=null;flags();karmaIn();rebirth()}}catch(e){}});
H.on('year','r20',()=>{try{if(!S||!alive())return;flags();if(!on())return;yearFx();const r=R2();
 if(raw()&&!r.rwL){r.rwL=1;lg('🩸 <b>ผู้สร้างตั้งโลกนี้เป็นโทนดิบเถื่อน</b> — ที่นี่ไม่มีใครรอดมาได้ด้วยมือที่สะอาด','myth')}
 if(r.pr>0){prisonYear();flags();return}if(r.ht>0)r.ht=cl(r.ht-4);if(r.kill&&Math.random()<Math.min(.4,.08+r.kill*.04))dream();
 setTimeout(()=>{try{if(busy()||!alive()||r.pr>0)return;if(r.ht>=70&&Math.random()<.4)return raid();if(raw()&&(S.age|0)>=16&&Math.random()<.3&&rawEv())return;if(r.rb&&(S.age|0)>=18&&Math.random()<.3)return rbMeet();if(r.foes.length&&Math.random()<.14&&r.foes.some(f=>(S.age|0)-f.y>=3))foeBack()}catch(e){}},2600)}catch(e){}});
H.on('death','r20',()=>{try{if(!on()||!S||!S._r20)return;const r=S._r20,f=F();let e=null;
 if(r.rep)e=['🕯️','คนบาปที่กลับใจทัน','ไม่มีใครลบสิ่งที่คุณทำได้ แต่ปีสุดท้ายของชีวิต คุณไม่ได้ทำมันอีก'];
 else if(f.r20_boss&&r.dg>=50)e=['👑','เจ้าพ่อใต้ดิน','งานศพคุณมีพวงหรีดจากนักการเมือง ตำรวจ และคนที่เกลียดคุณที่สุด'];
 else if(r.dg>=80)e=['🩸','ปีศาจในคราบคน',`คุณฆ่าไป ${r.kill} ครั้งที่มีคนรู้ ที่ไม่มีใครรู้มีมากกว่านั้น`];
 else if(r.jail&&r.dg>=30)e=['⛓️','ชีวิตหลังลูกกรง','ส่วนใหญ่ของชีวิตคุณจบอยู่หลังกำแพงที่ไม่มีใครมาเยี่ยม'];
 else if(r.ad>=70)e=['💊','คนที่ถูกกลืน','ของที่คุณคิดว่าควบคุมได้ ควบคุมคุณมาตลอด'];
 if(e){lg(`${e[0]} <b>ตอนจบ 20+: ${E(e[1])}</b> — ${E(e[2])}`,'myth');try{M.isl&&M.isl({ic:e[0],h:'ตอนจบ 20+',t:e[1]})}catch(x){}}
 try{if(r.dg>=30||r.kill||r.rep)localStorage.setItem(KK,JSON.stringify({dg:r.dg,kill:r.kill,rep:r.rep?1:0,boss:f.r20_boss?1:0}))}catch(x){}
 const V=r.vic||[];if(V.length){setTimeout(ledger,1400,V,r);
  try{const v=V.filter(x=>x.n).slice(-1)[0]||V[V.length-1];localStorage.setItem(RB,JSON.stringify({nm:String((S.name||S.nm||'')).slice(0,30),w:(()=>{try{return M.W()}catch(x){return''}})(),dg:r.dg,boss:f.r20_boss?1:0,v:{n:v.n||'ครอบครัวของคนที่ตายใน'+(v.w||'คืนนั้น'),w:v.w}}))}catch(x){}}}catch(e){}});
// 📜 หน้าสรุปตอนตาย
function ledger(V,r){try{const end=document.getElementById('end');if(!end||end.querySelector('.r20Led'))return;
 const st=document.getElementById('r20LedS')||Object.assign(document.createElement('style'),{id:'r20LedS',textContent:'#end .r20Led{margin:12px 0;padding:12px 14px;border:1px solid #6b1d2a;border-radius:12px;background:rgba(40,8,14,.55);text-align:left}#end .r20Led h4{margin:0 0 6px;color:#ff6b7a;font-size:16px}#end .r20Led .r20Lsub{font-size:12px;opacity:.7;margin-bottom:8px}#end .r20Led .r20Li{padding:7px 0;border-top:1px dashed rgba(255,255,255,.12);font-size:14px;line-height:1.5}#end .r20Led .r20Li b{color:#ffd0d6}#end .r20Led .r20Li i{display:block;font-style:normal;font-size:12.5px;opacity:.75}'});if(!st.parentNode)document.head.appendChild(st);
 const k=V.filter(x=>x.k==='k').length;
 const d=document.createElement('div');d.className='r20Led';d.innerHTML=`<h4>📜 บัญชีบาป${r.tt?` · 「${E(r.tt)}」`:''}</h4><div class="r20Lsub">ฆ่า ${k} · ทำร้าย ${V.length-k} · ความเสื่อมสุดท้าย ${r.dg}${r.rep?' · กลับใจแล้ว':''}</div>`+
  V.map(x=>`<div class="r20Li">${x.k==='k'?'🩸':'🩹'} อายุ ${x.a} · <b>${E(x.n||'คนที่ไม่มีใครจำชื่อ')}</b>${x.w?' — '+E(x.w):''}${x.o?` <span style="opacity:.7">(${E(x.o)})</span>`:''}<i>หลังจากนั้น: ${E(x.af||'')}</i></div>`).join('');
 end.appendChild(d)}catch(e){}}
// 🔄 เกิดใหม่ในบ้านของเหยื่อ (ชาติก่อนมีบัญชีบาป · 40% · โลกเดียวกัน)
function rebirth(){let d=null;try{d=JSON.parse(localStorage.getItem(RB)||'null');localStorage.removeItem(RB)}catch(e){}if(!d||!on()||Math.random()>.4)return;let w='';try{w=M.W()}catch(e){}if(d.w&&w&&d.w!==w)return;
 const r=R2();r.rb=d;setTimeout(()=>{try{try{if(S.family){S.family=Object.assign({},S.family,{n:'บ้านของ'+String(d.v.n).slice(0,30),r20v:1})}const mp=(S.parents||[]).find(p=>p&&p.role==='แม่')||(S.parents||[])[0];if(mp){mp.r20=d.v.n;mp.rel=Math.max(mp.rel|0,75)}if(typeof S.money==='number')S.money=Math.round(S.money*.5)}catch(x){}lg(`🔄 คุณเกิดในบ้านของ<b>${E(d.v.n)}</b> บ้านที่ยังไม่หายจากเรื่องเมื่อหลายปีก่อน ทุกคนในบ้านยังพูดถึงชื่อ<b>${E(d.nm||'คนคนนั้น')}</b>ด้วยเสียงสั่นๆ คุณยังเด็กเกินกว่าจะรู้ว่าทำไมชื่อนั้นฟังคุ้นหูนัก`,'myth')}catch(e){}},1800)}
function rbMeet(){const r=R2(),d=r.rb;if(!d)return;r.rb=null;const nm=E(d.nm||'คนคนนั้น');
 choice('🔄 สิ่งที่เขาทิ้งไว้',`คุณยืนหน้าหลุมศพของ<b>${nm}</b> ผู้ที่ทำลายครอบครัวคุณ ป้ายหินใหญ่โตกว่าหลุมไหนในสุสาน${d.boss?' อาณาจักรที่เขาสร้างยังทำงานอยู่ คนของเขายังเก็บค่าคุ้มครองจากบ้านคุณทุกเดือน':''}<br>ทุกครั้งที่อ่านชื่อนั้น มือคุณเย็นวาบ เหมือนเคยเขียนชื่อนี้มาทั้งชีวิต`,[
 {_my:1,t:'🔨 ทุบป้ายหลุมศพ',f(){lg(`🔨 ป้ายหินแตกเป็นสามชิ้น คุณไม่รู้สึกดีขึ้นอย่างที่คิด รู้สึกเหมือนทุบอะไรที่เป็นของตัวเอง${eff({karma:-2,hp:-3})}`,'epic')}},
 {_my:1,t:'⚔️ ทำลายทุกอย่างที่เขาสร้าง',s:'ใช้ชีวิตนี้แก้ชาติก่อน',f(){if(Math.random()<.5){r.dg=cl(r.dg-10);lg(`⚔️ สิบปีที่คุณไล่รื้อสิ่งที่${nm}สร้าง จนเหลือแต่ชื่อบนหลุม ครอบครัวคุณได้นอนหลับเป็นครั้งแรก${eff({fame:50,karma:20})}`,'myth')}else{r.ht=cl(r.ht+20);lg(`⚔️ คนของ${nm}ยังเก่งเหมือนสมัยเขามีชีวิต คุณรอดมาได้ แต่ไม่ได้รอดทั้งตัว${eff({hp:-30})}`,'')}}},
 {_my:1,t:'🕯️ จุดธูปให้เขา',s:'ให้อภัยคนที่ไม่มีวันขอ',f(){r.rep=1;lg(`🕯️ คุณจุดธูปหนึ่งดอก แม่คุณไม่เข้าใจว่าทำไม คุณเองก็ไม่เข้าใจ แต่คืนนั้นฝันร้ายที่ตามมาตั้งแต่เด็กหยุดลง${eff({karma:25,int:4})}`,'myth')}},
 {_my:1,t:'👑 ยึดอาณาจักรของเขามาเป็นของตัวเอง',s:'วงจรเดิม',f(){r.dg=cl(r.dg+25);F().r20_boss=1;F().r20_gang=1;lg(`👑 คุณนั่งเก้าอี้ตัวเดียวกับที่${nm}เคยนั่ง มันพอดีตัวอย่างน่ากลัว${eff({mp:.4,fame:40,karma:-20})}`,'myth')}}])}
window._r20={karmaIn,gate,on,flags,warn,raid,foeBack,jail,dream,ledger,rebirth,rbMeet,vic,raw,rawEv};try{warn()}catch(e){}
try{wReady('r20')}catch(e){}};boot()})();
