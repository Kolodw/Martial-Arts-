// ============================================================
// /w/legacy6.js 🧬 มรดกและชีวิตที่ไม่ซ้ำ (BLOCK 378) — 12 ส่วน · จุดเกาะ H ล้วน · สถานะ S._l6 · ส่วนเสริมทุกโลก (ไม่ใช่โหมดแยก)
//  ① ตระกูลหลายรุ่น (LS murim_cl6): ทายาท (S.gen>1) รับชื่อเสียง/ศัตรูของรุ่นก่อน → ศัตรูของบรรพบุรุษตามมาถึงหลาน
//  ② ของตกทอดมีประวัติ (LS murim_hl6): เจ้าของทุกคน + สิ่งที่ของเคยถูกใช้ทำ → ตัวเลือกพิเศษ (ชูของที่เคยฆ่าคน / ยื่นของที่เคยช่วยคน)
//  ③ ข่าวจากผู้เล่นจริง: หลุมศพผู้เล่นคนอื่น (api graves) → ข่าวลือในบันทึกชีวิต
//  ④ ของฝากถึงคนแปลกหน้า (api l6put/l6get k=gift) · ⑤ ตัวร้ายจากชีวิตผู้เล่นจริง (k=vil) · ⑩ เกิดเป็นคนรับใช้ของตัวละครผู้เล่นอื่น (k=lord)
//  ⑥ ยุคที่เกิดมา: สงบ/สงคราม/โรคระบาด/ข้าวยาก ตลอดชีวิต (ธง e6_*) → เหตุการณ์ใน w/evp-era6.js
//  ⑦ นิสัยเปลี่ยนวิธีเล่า: ขี้โกหก/หวาดระแวง/โรแมนติก/เย็นชา (บางชีวิต) → บันทึกชีวิตบางบรรทัดเล่าผ่านนิสัยนั้น
//  ⑧ ความลับตั้งแต่เกิด: ลูกนอกสมรสของผู้มีอำนาจ / สายเลือดมาร / ร่างโคลน / ติดเชื้อแฝง (ซอมบี้) / เคยตายแล้วฟื้น
//  ⑨ ☠️ ชีวิตเดียว (LS murim_one6): ปุ่มเสริมตอนเลือกโลก · ตายแล้วไม่ส่งมรดก (ตระกูล ของตกทอด) ไปชีวิตถัดไป · ทำเนียบในเครื่อง LS murim_one6h
//  ⑪ นิยายชีวิตฉบับเต็มในหน้าจบ (#end .tale.l6Nov → แท็บเรื่องราว) · ⑫ เมนู 👥 คนในชีวิต
//  ปิดได้ LS murim_l6=0
// ============================================================
try{(()=>{
if(window._l6)return;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
if(String(LSg('murim_l6',1))==='0'){try{wReady('legacy6')}catch(e){}return}
const HB=window.H;if(!HB)return;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p;
const E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[<>&"]/g,'')}};
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const wk=()=>{try{return window._hrt&&window._hrt.wk?window._hrt.wk():(S.mw?'mw':S.xian?'xian':'murim')}catch(e){return'murim'}};
const human=()=>{try{return !(S.beastMode&&!S.beastMode.human)}catch(e){return true}};
const ANC=()=>/^(murim|xian|soul)$/.test(wk());
const say=(t,k)=>{try{log(t,k||'')}catch(e){}};const key=t=>{try{keyAdd(t)}catch(e){}};
const fx=o=>{try{if(o.hp)S.hp=Math.min(+S.maxHp||100,Math.max(1,(+S.hp||1)+o.hp));if(o.mon)S.money=Math.max(0,(+S.money||0)+o.mon);if(o.karma)S.karma=(+S.karma||0)+o.karma;if(o.fame)S.fame=(+S.fame||0)+o.fame;if(o.pow)S.power=Math.max(0,(+S.power||0)+o.pow);if(o.joy)S.happy=Math.max(0,Math.min(100,(+S.happy||50)+o.joy))}catch(e){}};
const pp=f=>Math.max(1,Math.round((+S.power||10)*f)),mm=f=>Math.max(50,Math.round(Math.max(+S.money||0,2000)*f));
const NM=g=>{try{return anyName(g||rp(['ชาย','หญิง']))}catch(e){return rp(['หลินเฟิง','ซูเหยา','เฉินมู่','ไป่หลิง'])}};
const L=()=>{if(!S._l6)S._l6={cd:-9};return S._l6};
const busy=()=>{try{return !S||!S.alive||!!choice._cur||!!modalOpen||!!document.getElementById('hrtOv')||!!document.getElementById('ghr')}catch(e){return true}};
const AU=()=>{try{return !!auto}catch(e){return false}};
const ask=(t,x,o)=>{try{choice(t,String(x).replace(/<\/?(b|small)>/g,''),o);return true}catch(e){return false}};
const isOn=()=>{try{return !!onlineOK}catch(e){return false}};
const kills=()=>{try{return(S._r20&&S._r20.kill)|0}catch(e){return 0}};
const spN=()=>{try{return S.spouse?(typeof S.spouse==='string'?S.spouse:S.spouse.n||''):''}catch(e){return''}};

// ---------- ② ของตกทอด ----------
const HLN={murim:['กระบี่สนิมเกาะด้าม','ป้ายหยกแตกมุม','มีดสั้นด้ามงาช้าง','กำไลเงินดำ'],xian:['ขลุ่ยหยกขาว','ตราประทับโบราณ','กระบี่บินที่ไม่ยอมบิน','ลูกประคำกระดูก'],soul:['แหวนวิญญาณร้าวกลาง','สร้อยเขี้ยวสัตว์วิญญาณ'],
 mw:['นาฬิกาข้อมือเรือนเก่า','ไฟแช็กทองเหลือง','สร้อยพระเลี่ยมทอง','ปากกาหมึกซึม'],sky:['ป้ายชื่อนักบินรุ่นแรก','ชิปความจำเรือนเก่า'],fog:['ไฟฉายทองเหลือง','นาฬิกาพกฝาสลัก'],fan:['จี้เวทแตกร้าว','ดาบสั้นของอัศวินนิรนาม'],beast:['เขี้ยวของจ่าฝูงรุ่นก่อน']};
const hlAll=()=>LSg('murim_hl6',[])||[];
function hlDeed(){const k=kills(),kr=+S.karma||0;return k>0?{d:'k',t:`ถูกใช้ปลิดชีวิตคน ${k} ครั้ง`}:kr>=60?{d:'h',t:'ถูกใช้ช่วยชีวิตคน'}:{d:'n',t:'ติดตัวมาทั้งชีวิต ไม่เคยได้ใช้'}}
function hlDeath(){try{const l=L(),w=wk();let A=hlAll();let it=l.hl?A.find(x=>x.id===l.hl.id):null;const dd=hlDeed();
 if(!it){if(!P(.6))return;it={id:Date.now().toString(36),n:rp(HLN[w]||HLN.murim),w,own:[]};A.unshift(it)}
 it.own.push({n:String(S.name||'').slice(0,24),a:S.age|0,d:dd.d,t:dd.t});if(it.own.length>6)it.own.shift();LSs('murim_hl6',A.slice(0,8))}catch(e){}}
function hlBirth(){try{const l=L(),w=wk(),A=hlAll().filter(x=>x.w===w&&x.own&&x.own.length);if(!A.length||!P(.3))return;const it=rp(A);l.hl={id:it.id,n:it.n};
 const last=it.own[it.own.length-1];say(`🗝️ ในห่อผ้าเก่าที่บ้านมี <b>${E(it.n)}</b> — เจ้าของก่อนหน้าคือ ${E(last.n)} ${E(last.t)}${it.own.length>1?` · ผ่านมือมาแล้ว ${it.own.length} คน`:''}`,'epic')}catch(e){}}
const CONF=/ศัตรู|คู่แค้น|คู่อริ|ขู่|รีดไถ|ทวงหนี้|นักเลง|โจร|ปล้น|ข่มเหง|รังแก|แก๊ง|มาเฟีย|ดักรอ/,DOOR=/ขอร้อง|ขอเข้า|ประตู|ด่าน|ยาม|ผู้ดูแล|ปฏิเสธ|ไม่ยอมให้|ขอความช่วยเหลือ/;
try{HB.filter('choice','l6-hl',a=>{try{const l=S&&S._l6;if(!a||!l||!l.hl||!Array.isArray(a.opts)||AU()||a.opts.some(o=>o&&o._l6))return a;if((S.age|0)-(l.hlU|0)<3)return a;
 const it=hlAll().find(x=>x.id===l.hl.id);if(!it)return a;const t=strip((a.title||'')+' '+(a.text||''));const K=it.own.some(o=>o.d==='k'),Hh=it.own.some(o=>o.d==='h');
 let op=null;if(K&&CONF.test(t))op={_l6:1,t:`🗝️ ชู${it.n}ให้เห็น`,s:'ของที่เคยปลิดชีวิตคน',f(){l.hlU=S.age|0;if(P(.6)){fx({fame:6});say(`🗝️ อีกฝ่ายเห็น${E(it.n)}แล้วถอยไปสองก้าว เรื่องที่${E(it.own.find(o=>o.d==='k').n)}เคยทำไว้ยังเล่าต่อกันมา`,'')}else{fx({hp:-12});say(`🗝️ อีกฝ่ายไม่รู้จักประวัติของ${E(it.n)} และไม่สนใจด้วย`,'')}}};
 else if(Hh&&DOOR.test(t))op={_l6:1,t:`🗝️ ยื่น${it.n}ให้ดู`,s:'ของที่เคยช่วยชีวิตคน',f(){l.hlU=S.age|0;if(P(.6)){fx({fame:4,karma:3});say(`🗝️ คนตรงหน้าเงียบไป แล้วหลีกทางให้ "ตระกูลข้าติดหนี้คนที่ถือของชิ้นนี้"`,'good')}else say(`🗝️ คนตรงหน้ามองแล้วส่ายหัว เขาไม่เคยได้ยินเรื่องนี้`,'')}};
 return op?Object.assign({},a,{opts:a.opts.concat([op])}):a}catch(e){return a}})}catch(e){}

// ---------- ① ตระกูลหลายรุ่น ----------
function clDeath(){try{let foe='';try{if(S.nem&&S.nem.alive&&!S.nem.peace)foe=S.nem.n}catch(e){}try{const F=S._r20&&S._r20.foes;if(!foe&&F&&F.length)foe=F[F.length-1].n||''}catch(e){}
 LSs('murim_cl6',{w:wk(),n:String(S.name||'').slice(0,24),g:S.gen|0,f:Math.round(+S.fame||0),m:Math.round(+S.money||0),foe:String(foe||'').slice(0,24),k:kills(),kr:Math.round(+S.karma||0),t:Date.now()})}catch(e){}}
function clBirth(){try{const c=LSg('murim_cl6',null);if(!c||!c.n||(S.gen|0)<2||c.w!==wk())return;const l=L();l.cl=c;
 const lines=[];if(c.f>=100){fx({fame:Math.round(c.f*.15)});lines.push(`ชื่อของ ${E(c.n)} ยังทำให้คนในเมืองเปิดประตูให้ตระกูลคุณ`)}else if(c.f<=-30){fx({fame:-10});lines.push(`คนแก่ในเมืองยังพูดถึง ${E(c.n)} แบบไม่ดี และมองคุณแบบเดียวกัน`)}
 if(c.k>=3)lines.push(`ตระกูลของคุณมีเรื่องเลือดที่ไม่มีใครเล่าให้เด็กฟัง`);if(c.foe)lines.push(`ศัตรูของ ${E(c.n)} ยังมีชีวิตอยู่`);
 if(lines.length)say(`🏯 <b>มรดกของตระกูล</b><br>${lines.join('<br>')}`,'sum')}catch(e){}}
function clTick(){const l=L(),c=l.cl,a=S.age|0;if(!c||!c.foe||l.clD||a<16||a>45||!P(.08))return false;l.clD=1;
 return ask('🗡️ ศัตรูของบรรพบุรุษ',`ชายแก่ถือไม้เท้ามายืนหน้าบ้าน ${E(c.foe)} ยังไม่ตาย และไม่เคยลืม "${E(c.n)} ติดหนี้ข้าไว้ ตอนนี้เขาตายแล้ว คนที่ต้องจ่ายคือเจ้า"`,[
  {t:'⚔️ รับคำท้า',s:'',f(){if(P(.5+Math.min(.25,(+S.power||0)/2000))){fx({fame:15});key(`ชำระแค้นแทน ${c.n}`);say(`⚔️ ${E(c.foe)} ล้มลงแล้วหัวเราะ "ในที่สุดก็มีคนในตระกูลนั้นกล้าสู้"`,'epic')}else{fx({hp:-Math.round((+S.maxHp||100)*.3)});say(`⚔️ อายุของเขาไม่ได้ทำให้มือช้าลงเลย`,'bad')}}},
  {t:'🍵 ถามว่าบรรพบุรุษทำอะไรไว้',s:'',f(){fx({karma:6,int:0});if(P(.5)){say(`🍵 เรื่องที่เขาเล่าไม่เหมือนที่ตระกูลเล่า และคุณเชื่อเขามากกว่า สุดท้ายเขาเดินจากไปโดยไม่ทวงอะไร`,'good')}else say(`🍵 เขาเล่าจบแล้วบอกว่า "ฟังแล้วก็ต้องจ่ายอยู่ดี" เงินเก็บของคุณหายไปส่วนหนึ่ง`,'');fx({mon:-mm(.05)})}},
  {t:'🚪 บอกว่าไม่เกี่ยวกับเรา',s:'',f(){fx({fame:-6});say(`🚪 เขาพยักหน้าช้าๆ "คนตระกูลนี้พูดประโยคนี้เหมือนกันทุกรุ่น"`,'')}}])}

// ---------- ③ ข่าวจากผู้เล่นจริง ----------
let GR=null,grT=0;async function graves(){if(GR&&Date.now()-grT<600e3)return GR;grT=Date.now();try{const j=await api('graves');GR=(j&&j.g)||null}catch(e){}return GR}
const GW={m:'murim',x:'xian'};
function newsTick(){const l=L(),a=S.age|0;if(!human()||a<10||(l.nw&&a-l.nw<5)||!isOn()||!P(.3))return false;l.nw=a;
 graves().then(G=>{try{if(!G||!G.length||!S.alive)return;const w=wk();let pool=G.filter(g=>g&&g.n&&g.n!==S.name&&GW[g.w]===w);const far=!pool.length;if(far)pool=G.filter(g=>g&&g.n&&g.n!==S.name);if(!pool.length)return;const g=rp(pool);
  const how=g.r?` ${E(g.r)}`:'',ep=g.e?` ฉายา「${E(g.e)}」`:'';say(`📰 ${far?'ข่าวลือจากแดนไกล':'ข่าวลือในเมือง'}: <b>${E(g.n)}</b>${ep} จากไปตอนอายุ ${E(g.a)} ปี${how}${g.c?` — ${E(g.c)}`:''}`,'')}catch(e){}});return false}

// ---------- ④ ของฝาก ⑤ ตัวร้าย ⑩ นาย (ข้ามผู้เล่น) ----------
async function lg(k){try{const j=await api('l6get',{k,w:wk()});return j&&j.ok?j.x:null}catch(e){return null}}
function put(k,o){try{if(!isOn())return;api('l6put',Object.assign({k,w:wk()},o)).catch(()=>{})}catch(e){}}
function crossDeath(){try{const l=L(),ep=(()=>{try{return strip(S.epithet||S.ep||S.title||'')}catch(e){return''}})(),kl=kills();
 const it=l.hl?l.hl.n:rp(HLN[wk()]||HLN.murim);const last=(S.key||[]).slice(-1)[0]||'';
 put('gift',{n:S.name,it,m:String(last).replace(/^\d+ ปี — /,'').slice(0,80),a:S.age|0});
 if(kl>=3||(+S.karma||0)<=-40||(S._r20c&&S._r20c.dk>=30))setTimeout(()=>put('vil',{n:S.name,ep,pw:Math.round(+S.power||0),kl,it,a:S.age|0}),400);
 setTimeout(()=>put('lord',{n:S.name,ep,a:S.age|0,kl,d:(+S.karma||0)>=40?'ใจดี':(+S.karma||0)<=-30||kl>0?'โหด':'เฉยชา'}),800)}catch(e){}}
function giftTick(){const l=L(),a=S.age|0;if(!human()||l.gf||a<15||a>45||!isOn()||!P(.06))return false;l.gf=1;
 lg('gift').then(x=>{try{if(!x||!S.alive||busy())return;ask('📦 ห่อของจากคนแปลกหน้า',`ห่อผ้าเก่าถูกฝากไว้ให้ "ใครก็ได้ที่ต้องการมัน" ข้างในคือ ${E(x.it||'ของชิ้นเล็กๆ')} กับกระดาษแผ่นหนึ่ง<br>"${E(x.m||'ข้าไม่ได้ใช้มันแล้ว')}" — ${E(x.n)} (จากไปตอนอายุ ${E(x.a)})<br>(ชีวิตจริงของผู้เล่นอีกคน)`,[
  {t:'🤲 เก็บไว้ใช้',s:'',f(){fx({joy:6,fame:2});L().hl=L().hl||{id:'g'+Date.now().toString(36),n:x.it||'ของฝาก'};try{const A=hlAll();A.unshift({id:L().hl.id,n:L().hl.n,w:wk(),own:[{n:x.n,a:x.a|0,d:'n',t:'ฝากไว้ให้คนแปลกหน้า'}]});LSs('murim_hl6',A.slice(0,8))}catch(e){}key(`ได้ของฝากจาก ${x.n}`);say(`🤲 คุณเก็บ${E(x.it||'ของ')}ไว้ใกล้ตัว ทุกครั้งที่จับมันนึกถึงคนที่ไม่เคยเจอ`,'good')}},
  {t:'🔁 ส่งต่อให้คนที่ลำบากกว่า',s:'',f(){fx({karma:8});say(`🔁 คุณส่งต่อของชิ้นนั้นพร้อมกระดาษแผ่นเดิม และเขียนเพิ่มอีกบรรทัด`,'good')}}])}catch(e){}});return false}
function vilTick(){const l=L(),a=S.age|0;if(!human()||l.vl||a<20||a>65||!isOn()||!P(.05))return false;l.vl=1;
 lg('vil').then(x=>{try{if(!x||!S.alive||busy())return;const me=+S.power||1,ch=Math.max(.15,Math.min(.85,me/(me+Math.max(1,x.pw|0))));
  ask('👤 ตัวร้ายที่มีอยู่จริง',`ชื่อ ${E(x.n)}${x.ep?` 「${E(x.ep)}」`:''} ถูกเล่าต่อกันด้วยเสียงกระซิบ ${x.kl?`มีเลือดติดมือ ${E(x.kl)} ศพ`:'ไม่มีใครรอดมาเล่าละเอียด'} วันนี้เขายืนขวางทางคุณ ในมือถือ ${E(x.it||'อาวุธเก่า')}<br>(ตัวละครที่ผู้เล่นอีกคนเล่นมาจริง)`,[
   {t:'⚔️ สู้',s:`โอกาสราว ${Math.round(ch*100)}%`,f(){if(Math.random()<ch){fx({fame:20});key(`ล้ม ${x.n}`);const A=hlAll();A.unshift({id:'v'+Date.now().toString(36),n:x.it||('อาวุธของ'+x.n),w:wk(),own:[{n:x.n,a:x.a|0,d:'k',t:`ถูกใช้ปลิดชีวิตคน ${x.kl|0} ครั้ง`}]});LSs('murim_hl6',A.slice(0,8));L().hl={id:A[0].id,n:A[0].n};say(`⚔️ ${E(x.n)} ล้มลง คุณได้${E(x.it||'อาวุธของเขา')}มา มันหนักกว่าที่ควรเป็น`,'epic')}else{fx({hp:-Math.round((+S.maxHp||100)*.35)});say(`⚔️ ${E(x.n)} เก่งกว่าที่เรื่องเล่าบอก คุณรอดเพราะเขาไม่สนใจจะฆ่าให้จบ`,'bad')}}},
   {t:'🏃 หลบไปทางอื่น',s:'',f(){fx({fame:-3});say(`🏃 คุณได้ยินทีหลังว่าคนที่เดินทางนั้นแทนคุณไม่ได้กลับมา`,'')}}])}catch(e){}});return false}
function srvBirth(){try{const l=L();if(!human()||l.one||!P(.12))return;const done=x=>{if(!x||!x.n||x.n===S.name)return;l.srv={n:x.n,ep:x.ep||x.e||'',d:x.d||((x.kl|0)>0?'โหด':'เฉยชา'),own:!!x.own,st:0};
  say(`🧹 <b>ชาติกำเนิด: คนรับใช้ในบ้านของ ${E(x.n)}</b>${l.srv.ep?` 「${E(l.srv.ep)}」`:''} — ${l.srv.own?'ชื่อนี้คุณคุ้นอย่างประหลาด เหมือนเคยเป็นเขามาก่อน':'คนในเรือนเล่ากันว่านายเป็น'+(l.srv.d==='โหด'?'คนที่ไม่มีใครอยากทำให้ไม่พอใจ':l.srv.d==='ใจดี'?'คนที่ใจดีกับบ่าวเกินฐานะ':'คนที่ไม่เคยมองหน้าบ่าว')} (ตัวละครที่ผู้เล่น${l.srv.own?'อย่างคุณ':'อีกคน'}เล่นมาจริง)`,'epic')};
 const own=()=>{try{const A=(LSg('murim_leg',[])||[]).filter(x=>x&&x.n&&x.n!==S.name);if(A.length){const x=rp(A);done({n:x.n,ep:x.e,own:1,kl:0})}}catch(e){}};
 if(isOn())lg('lord').then(x=>x?done(x):own());else own()}catch(e){}}
function srvTick(){const l=L(),s=l.srv,a=S.age|0;if(!s)return false;const cruel=s.d==='โหด';
 if(s.st===0&&a>=8&&P(.25)){s.st=1;return ask(`🧹 บ้านของ ${s.n}`,cruel?`ถ้วยชาแตกในมือคุณ ${E(s.n)} หันมามองช้าๆ บ่าวทั้งเรือนหยุดหายใจ`:`คุณทำถ้วยชาแตก ${E(s.n)} ก้มลงเก็บเศษเองแล้วถามว่ามือบาดไหม`,
  cruel?[{t:'🙇 ก้มหัวรับโทษ',s:'',f(){fx({hp:-10,joy:-6});say(`🙇 คืนนั้นคุณนอนคว่ำ แผลที่หลังเตือนให้จำทุกครั้งที่ยกถ้วย`,'')}},{t:'👀 จ้องกลับ',s:'',f(){fx({hp:-20,fame:2});L().srv.grudge=1;say(`👀 ${E(s.n)} ยิ้ม "เด็กคนนี้น่าสนใจ" คุณรู้ว่าตั้งแต่วันนี้เขาจะจำคุณ`,'')}}]
  :[{t:'🙏 ขอบคุณ',s:'',f(){fx({joy:6,karma:2});L().srv.kind=1;say(`🙏 ${E(s.n)} ให้คุณเรียนหนังสือกับลูกของเขาตั้งแต่ปีนั้น`,'good')}},{t:'🤐 ก้มหน้าเงียบ',s:'',f(){say(`🤐 เขาไม่ได้ว่าอะไร แต่คุณไม่เคยลืมมือที่เก็บเศษถ้วย`,'')}}])}
 if(s.st===1&&a>=14&&P(.2)){s.st=2;return ask(`🕯️ ความลับของ ${s.n}`,`คืนหนึ่งคุณเห็น ${E(s.n)} ฝังกล่องใต้ต้นไม้หลังเรือน ในกล่องมี${cruel?'ของมีค่าที่ปล้นมาจากบ้านอื่น':'จดหมายถึงลูกที่ไม่เคยส่ง'}`,[
  {t:'🤫 ทำเป็นไม่เห็น',s:'',f(){say(`🤫 คุณเก็บเรื่องนี้ไว้คนเดียว`,'')}},{t:cruel?'📜 แจ้งทางการ':'✉️ แอบส่งจดหมายให้ลูกของเขา',s:'',f(){if(cruel){if(P(.5)){fx({fame:10,karma:6});L().srv.free=1;say(`📜 ${E(s.n)} ถูกจับ บ่าวทุกคนได้อิสระ`,'good')}else{fx({hp:-25});say(`📜 ทางการเป็นเพื่อนกินเหล้าของเขา คุณถูกเฆี่ยนต่อหน้าบ่าวทั้งเรือน`,'bad')}}else{fx({karma:10});say(`✉️ ลูกของเขากลับมาเยี่ยมบ้านเป็นครั้งแรกในรอบสิบปี ${E(s.n)} ไม่รู้ว่าใครเป็นคนส่ง`,'good')}}}])}
 if(s.st===2&&a>=20&&P(.2)){s.st=3;return ask(`⚱️ ${s.n} จากไป`,`${E(s.n)} สิ้นใจตอนรุ่งสาง พินัยกรรมมีชื่อคุณอยู่บรรทัดหนึ่ง${s.kind?' พร้อมที่ดินผืนเล็ก':s.grudge?' "ให้มันได้แต่สิ่งที่สมควร"':''}`,[
  {t:'🚶 ออกจากเรือนไปเป็นอิสระ',s:'',f(){fx({joy:12,mon:s.kind?mm(.4):0});key(`เป็นอิสระจากบ้านของ ${s.n}`);say(`🚶 คุณก้าวออกจากประตูเรือนครั้งแรกในฐานะคนที่ไม่ใช่บ่าว`,'good')}},
  {t:'🏯 อยู่ดูแลเรือนต่อ',s:'',f(){fx({fame:8,karma:4});say(`🏯 ลูกหลานของ ${E(s.n)} เรียกคุณว่าลุงหรือป้าตั้งแต่วันนั้น`,'')}}])}
 return false}

// ---------- ⑥ ยุคที่เกิดมา ----------
const ERA={murim:{war:'ศึกสามแคว้น',plague:'ปีห่าลง',famine:'ข้าวยากหมากแพง',calm:'ยุคสงบ'},xian:{war:'สงครามสำนักเซียน',plague:'ไอมารแผ่ซ่าน',famine:'ปราณฟ้าเหือดแห้ง',calm:'ยุคปราณรุ่งเรือง'},soul:{war:'ศึกจักรวรรดิ',plague:'โรควิญญาณเสื่อม',famine:'ป่าวิญญาณแห้ง',calm:'ยุคสงบ'},
 mw:{war:'เศรษฐกิจพัง',plague:'โรคระบาดใหญ่',famine:'ของแพงทั้งประเทศ',calm:'ยุคปกติ'},sky:{war:'สงครามอาณานิคม',plague:'ไวรัสสถานีอวกาศ',famine:'ออกซิเจนขาดแคลน',calm:'ยุคบุกเบิก'},fog:{war:'จลาจลโรงงาน',plague:'ไข้หมอกดำ',famine:'ถ่านหินขาดตลาด',calm:'ยุคสงบ'},fan:{war:'สงครามจอมมาร',plague:'โรคระบาดเวท',famine:'ทุพภิกขภัย',calm:'ยุคสงบ'},beast:{war:'ศึกชิงถิ่น',plague:'โรคระบาดในป่า',famine:'ปีแล้งยาว',calm:'ป่าอุดม'}};
function eraBirth(){try{const l=L(),r=Math.random(),k=r<.45?'calm':r<.65?'war':r<.8?'plague':'famine';l.era=k;const f=S.edf=S.edf||{};['war','plague','famine','calm'].forEach(x=>f['e6_'+x]=x===k?1:0);
 const n=(ERA[wk()]||ERA.murim)[k];if(k!=='calm')say(`🕰️ <b>ยุคที่คุณเกิดมา: ${E(n)}</b> — ${k==='war'?'คนรุ่นคุณโตมากับข่าวคนตาย และรู้ว่าทุกอย่างเปลี่ยนได้ในคืนเดียว':k==='plague'?'ทุกบ้านมีเก้าอี้ว่างอย่างน้อยหนึ่งตัว':'ทุกมื้อมีคนต้องแบ่งข้าวในชามตัวเองให้คนอื่น'}`,'sum')}catch(e){}}
HB.on('year','l6-era',()=>{try{const l=S&&S._l6;if(!l||!l.era||!S.alive)return;const a=S.age|0;if(l.era==='famine'&&a%3===0)fx({mon:-mm(.02)});if(l.era==='war'&&a>=16&&a%4===0)fx({fame:1});if(l.era==='plague'&&a%5===0&&P(.3))fx({hp:-5})}catch(e){}});

// ---------- ⑦ นิสัยเปลี่ยนวิธีเล่า ----------
const VOICE={liar:['เล่าเรื่องเข้าข้างตัวเองเสมอ',[' — อย่างน้อยก็ตามที่คุณเล่าให้ใครฟัง',' (เวอร์ชันที่คุณเล่าในวงเหล้าดีกว่านี้มาก)',' — คุณเล่าว่าตั้งใจให้เป็นแบบนั้นตั้งแต่แรก']],
 para:['หวาดระแวงคนรอบตัว',[' — คุณแน่ใจว่ามีคนรู้เรื่องนี้ก่อนคุณ',' คุณจำหน้าคนที่ยืนอยู่แถวนั้นไว้ทุกคน',' — บังเอิญเกินไป คุณคิดแบบนั้น']],
 rom:['มองทุกอย่างสวยเกินจริง',[' คุณจำได้แม้แต่สีท้องฟ้าวันนั้น',' — วันนั้นทุกอย่างเหมือนในนิยาย',' คุณเก็บรายละเอียดเล็กๆ ไว้มากกว่าที่ควร']],
 cold:['เย็นชาต่อทุกเรื่อง',[' คุณจดเรื่องนี้ไว้เหมือนรายการซื้อของ',' — ไม่มีอะไรน่าตื่นเต้น',' คุณลืมมันไปภายในสัปดาห์']]};
function voiceBirth(){try{const l=L();if(!human()||!P(.3))return;l.vo=rp(Object.keys(VOICE));say(`🗣️ นิสัยติดตัวตั้งแต่เด็ก: ${VOICE[l.vo][0]} — บางเรื่องในบันทึกนี้จะถูกเล่าผ่านนิสัยนั้น`,'sum')}catch(e){}}
let vN=0;try{HB.filter('feed','l6-voice',a=>{try{const l=S&&S._l6;if(!a||!l||!l.vo||!S.alive)return a;const t=strip(a.html);if(t.length<14||/^อายุ|ปี$|^🕰️|^🗣️|^📰/.test(t)||!/good|epic|''|^$/.test(a.cls||'')&&a.cls)return a;if(++vN%6)return a;
 return Object.assign({},a,{html:String(a.html)+`<span style="opacity:.72">${E(rp(VOICE[l.vo][1]))}</span>`})}catch(e){return a}})}catch(e){}

// ---------- ⑧ ความลับตั้งแต่เกิด ----------
function secBirth(){try{const l=L();if(!human()||!P(.25))return;const w=wk(),sub=window._wg&&window._wg.sub?window._wg.sub():'';const pool=[['bast','เป็นลูกนอกสมรสของคนใหญ่คนโตในเมือง']];
 if(ANC())pool.push(['demon','มีสายเลือดมารจากฝั่งแม่ที่ไม่มีใครรู้']);if(w==='sky')pool.push(['clone','เป็นร่างโคลน ไม่ใช่ลูกแท้ของพ่อแม่']);if(sub==='zombie')pool.push(['inf','ติดเชื้อแฝงตั้งแต่เกิด แต่ยังไม่แสดงอาการ']);if(w==='fog')pool.push(['twice','เคยตายตอนแรกเกิดแล้วฟื้นขึ้นมาในโลงศพ']);
 const s=rp(pool);l.sec={k:s[0],t:s[1],st:0,told:0};say(`🤐 <b>ความลับตั้งแต่เกิด</b>: คุณ${E(s[1])} — มีแค่คุณที่รู้ (และคนที่คุณเลือกจะบอก)`,'sum')}catch(e){}}
function secTick(){const l=L(),s=l.sec,a=S.age|0;if(!s)return false;
 if(s.st===0&&a>=13&&a<=30&&P(.12)){s.st=1;const who=NM();return ask('👁️ มีคนสงสัย',`${E(who)} มองคุณนานผิดปกติ แล้วถามเบาๆ เรื่องที่ใกล้ความจริงจนน่ากลัว — เรื่องที่คุณ${E(s.t)}`,[
  {t:'🙅 ปฏิเสธหน้าตาย',s:'',f(){if(P(.6))say('🙅 เขาเชื่อ หรือทำเป็นเชื่อ','');else{s.leak=1;say(`🙅 คืนนั้นคุณได้ยิน ${E(who)} เล่าเรื่องนี้ให้คนอื่นฟังผ่านกำแพง`,'bad')}}},
  {t:'🤝 บอกความจริงกับเขาคนเดียว',s:'',f(){s.told++;s.conf=who;fx({joy:8});say(`🤝 ${E(who)} ฟังจบแล้วจับมือคุณ ความลับนี้มีคนแบกด้วยแล้วหนึ่งคน`,'good')}},
  {t:'💸 จ่ายให้เขาลืม',s:'',f(){fx({mon:-mm(.08)});s.bl=who;say(`💸 เขารับเงิน และกลับมาขอเพิ่มทุกปี`,'')}}])}
 if(s.st===1&&a>=30&&a<=55&&P(.1)){s.st=2;const by=s.bl?`${s.bl} ที่คุณจ่ายเงินปิดปากมาตลอด`:s.leak?'ข่าวลือที่ลามมาหลายปี':'เอกสารเก่าที่มีคนขุดเจอ';
  const X={bast:['พ่อที่แท้จริงของคุณกำลังจะตาย และไม่มีทายาท','👑 เดินเข้าไปอ้างสิทธิ์','🚪 ปล่อยให้เป็นความลับตลอดไป'],demon:['สายเลือดมารตื่นขึ้นกลางงานประลอง ทุกคนเห็นตาของคุณเปลี่ยนสี','😈 ยอมรับว่าตัวเองเป็นใคร','🧘 สะกดมันกลับลงไปต่อหน้าทุกคน'],
   clone:['เจ้าของต้นแบบร่างคุณตามหาคุณเจอ เขาป่วยหนักและต้องการอวัยวะ','🤝 ไปพบเขา','🏃 หนีไปดาวอื่น'],inf:['อาการเริ่มแสดง มือของคุณเย็นขึ้นทุกคืน','📢 บอกคนในฐานความจริง','🤫 ซ่อนต่อไป'],twice:['คนที่ฝังคุณตอนแรกเกิดยังมีชีวิต และจำหน้าคุณได้','🗝️ ถามว่าทำไมถึงฝัง','🚪 หลบหน้า']}[s.k];
  return ask('🗝️ ความลับถูกเปิด',`${E(X[0])} — ความลับรั่วออกมาทาง${E(by)}`,[
   {t:X[1],s:'',f(){const ok=P(.5+Math.min(.2,s.told*.1));fx(ok?{fame:20,karma:4}:{fame:-15,hp:-15});say(ok?'คนที่รู้ความลับนี้ด้วยกันยืนอยู่ข้างคุณ':'ทุกคนหันหลังให้คุณในวันเดียว',ok?'epic':'bad')}},
   {t:X[2],s:'',f(){fx({joy:-6,karma:2});say('คุณเลือกเก็บมันไว้ต่อ ความลับที่ถูกเปิดครึ่งเดียวหนักกว่าความลับที่ไม่มีใครรู้','')}}])}
 return false}

// ---------- ⑨ ☠️ ชีวิตเดียว ----------
const ONE=()=>String(LSg('murim_one6',0))==='1';
function oneChip(){try{const g=document.querySelector('#title #wPick .wpC');if(!g||document.querySelector('#title #wPick .l6One'))return;const b=document.createElement('button');b.type='button';b.className='l6One';b.setAttribute('aria-pressed',ONE()?'true':'false');
 const draw=()=>{const o=ONE();b.textContent=(o?'☠️ ชีวิตเดียว: เปิด':'☠️ ชีวิตเดียว');b.classList.toggle('on',o);b.setAttribute('aria-pressed',o?'true':'false')};draw();
 b.onclick=()=>{LSs('murim_one6',ONE()?0:1);draw();try{toast(ONE()?'☠️ ชีวิตเดียว: ตายแล้วไม่มีมรดกตระกูลและของตกทอดส่งต่อ · บันทึกลงทำเนียบชีวิตเดียว':'ปิดชีวิตเดียวแล้ว')}catch(e){}};const wr=document.createElement('div');wr.className='l6OneW';wr.appendChild(b);g.insertAdjacentElement('afterend',wr)}catch(e){}}
const st=document.createElement('style');st.textContent=`#title #wPick .l6OneW{display:flex;justify-content:center;margin:2px 0 8px}#title #wPick .l6One{border:1px dashed #ffffff33;background:transparent;color:#d9cfb8;border-radius:999px;min-height:36px;padding:6px 14px;font:inherit;font-size:13.5px;white-space:nowrap;cursor:pointer}#title #wPick .l6One.on{border-style:solid;border-color:#c84a4a;color:#ffb294;background:#3a141444}
#end .l6Nov{margin:12px 0;padding:14px 16px;border:1px solid #3a3354;border-radius:12px;background:rgba(17,13,24,.6);text-align:left;line-height:1.75}#end .l6Nov h4{margin:0 0 8px;font-size:16px}#end .l6Nov p{margin:0 0 10px;font-size:14.5px}#end .l6Nov button{min-height:40px;padding:6px 14px;border-radius:10px;border:1px solid #ffffff2a;background:#ffffff0a;color:inherit;font:inherit}
#modal[data-k="l6ppl"] .l6P{padding:9px 0;border-top:1px solid #ffffff14;line-height:1.55}#modal[data-k="l6ppl"] .l6P b{display:block}#modal[data-k="l6ppl"] .l6P small{opacity:.75}`;document.head.appendChild(st);
setInterval(()=>{try{const t=document.getElementById('title');if(t&&t.classList.contains('on'))oneChip()}catch(e){}},1500);

// ---------- ⑪ นิยายชีวิตฉบับเต็ม ----------
function novel(){try{const l=S._l6||{},p=[];const w=wk(),nm=E(S.name||'');
 const fam=(()=>{try{return strip(S.family&&S.family.n||'')}catch(e){return''}})();
 p.push(`${nm} เกิดใน${E((ERA[w]||ERA.murim)[l.era||'calm'])}${fam?` ใน${/^ครอบครัว/.test(fam)?'':'ครอบครัว'}${E(fam)}`:''}${l.srv?` เป็นคนรับใช้ในบ้านของ ${E(l.srv.n)}`:''}${l.sec?` และเกิดมาพร้อมความลับว่า${E(l.sec.t)}`:''}`);
 const cl=x=>{const m=String(x).match(/^(\d+) ปี — (.*)$/);let t=strip(m?m[2]:x).replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim();t=t.split(/ — | · /)[0].trim();if(t.length>70)t=t.slice(0,68)+'…';return t?{a:m?+m[1]:-1,t}:null};
 const K=(S.key||[]).map(cl).filter(x=>x&&x.a>0&&!/^ยุค|^ตอนจบ|ชาติกำเนิด|ความลับตั้งแต่เกิด/.test(x.t)).filter((x,i,a)=>a.findIndex(y=>y.a===x.a)===i);if(K.length){const pick=[K[0],K[Math.floor(K.length/3)],K[Math.floor(K.length*2/3)],K[K.length-1]].filter((x,i,a)=>x&&a.indexOf(x)===i);p.push(pick.map(x=>`ตอนอายุ ${x.a} ปี ${E(x.t)}`).join(' ต่อมา'))}
 const sp=spN(),kids=(S.children||[]).filter(c=>c&&c.n).map(c=>c.n);if(sp||kids.length)p.push(`${sp?`คนที่อยู่ข้างกายคือ ${E(sp)}`:'ไม่มีใครอยู่ข้างกายจนวันสุดท้าย'}${kids.length?` มีลูก ${kids.length} คน (${E(kids.slice(0,3).join(' '))}${kids.length>3?' …':''})`:''}`);
 const V=(S._r20&&S._r20.vic)||[];if(V.length)p.push(`มือคู่นี้ทำร้ายคนไป ${V.length} คน ${V.slice(0,3).map(v=>E(v.n||'คนไร้ชื่อ')).join(' ')}${V.length>3?' และคนอื่นๆ':''} — บางชื่อไม่มีใครจำได้แล้วนอกจากผู้เล่าเรื่องนี้`);
 const l5=S._l5||{};const inj=(l5.inj||[]).map(i=>`${i.p}ตอนอายุ ${i.a}`);if(inj.length||l5.hid)p.push(`ร่างกายเก็บทุกอย่างไว้: ${E(inj.join(' · ')||'')}${l5.hid?` และผลตรวจ${E(l5.hid)}ที่ไม่เคยบอกใคร`:''}`);
 if(l5.lie&&l5.lie.length)p.push(`ตอนแก่ ${nm} เล่าเรื่องตัวเองผิดไป ${l5.lie.length} เรื่อง และไม่มีใครแย้ง`);
 if(l.sec)p.push(l.sec.st>=2?'ความลับนั้นถูกเปิดออกก่อนตาย':`ความลับนั้นตามลงหลุมไปด้วย${l.sec.told?` มีแค่ ${l.sec.told} คนที่รู้`:''}`);
 if(l.hl)p.push(`${E(l.hl.n)}ถูกเก็บไว้ในห่อผ้า รอเจ้าของคนถัดไป`);
 p.push(`${nm} จากไปตอนอายุ ${E(S.age)} ปี${S.deathCause||S.cause?` — ${E(strip(S.deathCause||S.cause))}`:''}${l.one?' ในชีวิตเดียวที่ไม่มีครั้งที่สอง':''}`);
 return p.filter(Boolean).slice(0,7)}catch(e){return[]}}
function novelShow(){let n=0;const iv=setInterval(()=>{try{n++;const end=document.getElementById('end');if(n>400||(S&&S.alive)){clearInterval(iv);return}if(!end||end.querySelector('.l6Nov')||!end.offsetParent)return;clearInterval(iv);const P_=novel();if(!P_.length)return;
 const d=document.createElement('div');d.className='tale l6Nov';d.innerHTML=`<h4>📕 นิยายชีวิตฉบับเต็ม</h4>${P_.map(x=>`<p>${x}</p>`).join('')}<button type="button">📋 คัดลอกไปแชร์</button>`;
 d.querySelector('button').onclick=()=>{try{navigator.clipboard.writeText('📕 '+strip(S.name)+'\n\n'+P_.map(strip).join('\n\n')+'\n\n— 1 ใน นวนิยาย');toast('คัดลอกแล้ว')}catch(e){}};end.appendChild(d)}catch(e){clearInterval(iv)}},500)}

// ---------- ⑫ 👥 คนในชีวิต ----------
window.l6People=function(){try{const R=[];const add=(ic,n,rel,d)=>{if(n)R.push(`<div class="l6P">${ic} <b>${E(n)}</b><small>${E(rel)}${d?' · '+E(d):''}</small></div>`)};
 (S.parents||[]).forEach(p=>p&&add(p.alive?'👪':'🕯️',p.n,p.role||'พ่อแม่',p.alive?'ยังมีชีวิต':'จากไปแล้ว'));const sp=spN();if(sp)add('💞',sp,'คู่ชีวิต',S._r20c&&S._r20c.sp&&S._r20c.sp.done?'มีความลับที่คุณรู้แล้ว':'');
 (S.children||[]).forEach(c=>c&&add('🧒',c.n,'ลูก',c.alive===false?'จากไปแล้ว':'อายุ '+(c.age|0)));try{if(S.smaster)add('🧓',S.smaster.n||S.smaster,'อาจารย์','')}catch(e){}try{if(S.nem)add('😈',S.nem.n,'คู่แค้น',S.nem.peace?'คืนดีแล้ว':S.nem.alive?'ยังไม่จบ':'ตายแล้ว')}catch(e){}
 const l=S._l6||{};if(l.srv)add('🏯',l.srv.n,'นายของคุณ',l.srv.st>=3?'จากไปแล้ว':l.srv.d);if(l.sec&&l.sec.conf)add('🤝',l.sec.conf,'คนที่รู้ความลับของคุณ','');if(l.sec&&l.sec.bl)add('💸',l.sec.bl,'คนที่คุณจ่ายเงินปิดปาก','');
 const c=S._r20c||{};if(c.hn)add('🐕',c.hn.n,'สมุน',c.hn.out?'ไม่อยู่แล้ว':'');(c.ev||[]).filter(x=>x.wit&&!x.ok).forEach(x=>add('👁️',x.wit,'พยาน',`เห็นเรื่อง "${x.w}" ตอนคุณอายุ ${x.a}`));
 const l5=S._l5||{};(l5.mem||[]).filter(m=>m.used).forEach(m=>add(m.s>0?'🫱':'👁️','คนในเรื่อง「'+m.t+'」',m.s>0?'คนที่คุณเคยช่วย':'คนที่จำสิ่งที่คุณทำได้',`อายุ ${m.a}`));if(l5.ally)add('🔁',l5.ally,'พวกเดียวกัน','');
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>👥 คนในชีวิต</h3><p class="tag2">ทุกคนที่เคยมีเรื่องกับคุณในชีวิตนี้ ทั้งที่คุณจำได้และที่เขาจำคุณได้</p>${R.length?R.join(''):'<p>ยังไม่มีใครเข้ามาในชีวิตมากพอ</p>'}`,'l6ppl')}catch(e){console.error('l6People',e)}};
try{HB.on('menu','l6-ppl',m=>{try{const g=m.querySelector('.mgrid');if(g&&!g.querySelector('.l6PB'))g.insertAdjacentHTML('beforeend',`<button class="opt l6PB" onclick="closeM();setTimeout(l6People,120)">👥 คนในชีวิต<small>ใครเคยทำอะไรกับคุณ และคุณเคยทำอะไรกับใคร</small></button>`)}catch(e){}})}catch(e){}

// ---------- ชีวิตเริ่ม / จบ / เดินปี ----------
HB.on('life','legacy6',()=>{try{if(!S)return;const was=String(LSg('murim_one6x',0))==='1';LSs('murim_one6x',0);S._l6={cd:-9,one:ONE()?1:0};
 if(S._l6.one)say('☠️ <b>ชีวิตเดียว</b> — ชีวิตนี้จบแล้วจบเลย ไม่มีอะไรส่งต่อ','epic');
 setTimeout(()=>{try{eraBirth();if(!was){clBirth();hlBirth()}voiceBirth();secBirth();srvBirth()}catch(e){}},1500)}catch(e){}});
HB.on('death','legacy6',()=>{try{if(!S)return;const l=S._l6||{};
 if(l.one){const H_=LSg('murim_one6h',[])||[];H_.push({n:String(S.name||''),w:wk(),a:S.age|0,t:Date.now()});H_.sort((x,y)=>y.a-x.a);LSs('murim_one6h',H_.slice(0,20));const rk=H_.findIndex(x=>x.n===String(S.name||'')&&x.a===(S.age|0))+1;
  say(`☠️ <b>ทำเนียบชีวิตเดียว</b>: อันดับ ${rk} จาก ${H_.length} ชีวิตเดียวของคุณ (อยู่ได้ ${S.age} ปี)`,'epic');LSs('murim_one6x',1)}
 else{hlDeath();clDeath()}crossDeath();novelShow()}catch(e){}});
const SYS=[clTick,newsTick,giftTick,vilTick,srvTick,secTick];
HB.on('year','legacy6',()=>{try{if(!S||!S.alive||AU())return;const l=L();if((S.age|0)-l.cd<2)return;
 setTimeout(()=>{try{if(busy())return;for(const f of SYS.slice().sort(()=>Math.random()-.5)){let r=false;try{r=f()}catch(e){console.error('legacy6',f.name,e)}if(r){L().cd=S.age|0;break}}}catch(e){}},1100)}catch(e){}});
window._l6={L,SYS,novel,eraBirth,secBirth,srvBirth,voiceBirth,hlBirth,clBirth,test:n=>{const f=SYS.find(x=>x.name===n);return f&&f()}};
})()}catch(e){console.error('legacy6',e)}
try{wReady('legacy6')}catch(e){}
