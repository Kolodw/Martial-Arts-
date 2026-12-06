// ============================================================
// /w/godx2.js ⛩️ แดนเทพ ชั้นสอง (ต่อจาก godx.js · เฉพาะตอนอยู่แดนเทพ S.xt · ใช้ window._myth · BLOCK 365)
//  🏛️ หน้าที่เทพ 6 แบบ (S._gd.dm) → ธง gd_dm_<k> ให้ evp-god.js · ⚖️ การเมืองสามราชวัง (S._gd.pf {sun,moon,star})
//  ถูกใส่ร้าย → ศาลสวรรค์ (มินิเกมพิพากษา) · 🌏 ลงไปเกิดในโลกล่างชั่วคราว (S._gd.inc ปี · ธง gd_inc)
//  🌑 ถูกถอดยศ (ธง gd_fall · ทำความดี 3 ครั้งเพื่อกลับ หรือเลือกเป็นมนุษย์) · 👑 บัลลังก์ว่าง (ธง gd_th · เส้นเรื่อง gdt* ใน evp-god.js)
//  🎮 มินิเกม 3 แบบลงทะเบียนใน _mg2G: gd_cloud ปั้นเมฆ (hold) · gd_star คุมดวงดาว (track) · gd_pray ฟังคำอธิษฐาน (ตัวเอง)
//  🏁 ตอนจบแดนเทพ 6 แบบตามสถานะ · ผลจากตัวเลือกเหตุการณ์ใช้ fx:'gd' + gd:{sun,moon,star,fol,inc,fall,deed,th,acc}
// ============================================================
(function(){let tries=0;const boot=()=>{const M=window._myth;if(!M||typeof H==='undefined'){if(++tries<80)setTimeout(boot,500);return}if(window._gd2)return;
const {E,R,pk,lg,eff,cine,alive,busy}=M;
const GOD=()=>{try{return M.W()==='god'}catch(e){return false}};
const PAL={sun:['☀️','ราชวังสุริยัน','ถือกฎ ถือระเบียบ ไม่ยอมให้ใครข้ามหน้า'],moon:['🌙','ราชวังจันทรา','รู้ความลับของทุกคน และไม่เคยลืม'],star:['✨','หอดาราพิพากษา','ตัดสินเทพที่ทำผิด ไม่มีใครรู้ว่าใครเป็นคนตัดสินหอนี้']};
const DM={river:['🌊','เทพแม่น้ำ','น้ำท่วม น้ำแล้ง ชาวประมง เรือที่ล่ม'],war:['⚔️','เทพสงคราม','ทัพที่ขอชัยชนะ ทหารที่ไม่อยากตาย'],love:['💞','เทพความรัก','คนที่รักกันไม่ได้ และคนที่ไม่ควรรักกัน'],under:['💀','เทพยมโลก','วิญญาณที่ยังไม่ยอมไป และคนที่อยากให้ใครกลับมา'],star:['🌠','เทพดวงดาว','โหราจารย์ ลางบอกเหตุ ชะตาที่เขียนไว้แล้ว'],luck:['🪙','เทพโชคลาภ','พ่อค้า นักพนัน คนจนที่อยากรวยในคืนเดียว']};
const GD=()=>{if(!S)return null;if(!S._gd)S._gd={dm:'',pf:{sun:0,moon:0,star:0},y0:S.age|0,inc:0,incY:-99,fall:0,deed:0,th:0,acc:0,mgY:-9};return S._gd};
const F=()=>{S.edf=S.edf||{};return S.edf};
const yrs=()=>{const G=GD();return(S.age|0)-(G?G.y0|0:0)};
const gx=()=>{try{return S._gx||null}catch(e){return null}};
function sync(){const G=GD(),f=F();f.gd_on=GOD()&&!G.fall?1:0;for(const k in DM)f['gd_dm_'+k]=G.dm===k&&!G.fall&&!G.inc?1:0;f.gd_inc=G.inc>0?1:0;f.gd_fall=G.fall?1:0;f.gd_th=G.th>0&&G.th<9?1:0;
 const top=Object.entries(G.pf).sort((a,b)=>b[1]-a[1])[0];for(const k in PAL)f['gd_hi_'+k]=top&&top[0]===k&&top[1]>=4?1:0}
// ---------- ผลจากเหตุการณ์ (fx:'gd') ----------
(window._evfx=window._evfx||{}).gd=(ctx,o)=>{try{const G=GD(),d=o&&o.gd;if(!G||!d)return;let t='';
 for(const k in PAL)if(d[k]){G.pf[k]=Math.max(-9,Math.min(9,(G.pf[k]|0)+d[k]));t+=` · ${PAL[k][0]} ${d[k]>0?'+':''}${d[k]}`}
 if(d.fol){const X=gx();if(X){X.fol=Math.max(0,(X.fol|0)+d.fol);t+=` · ⛩️ ผู้ศรัทธา ${d.fol>0?'+':''}${d.fol}`}}
 if(d.inc&&!G.inc){G.inc=d.inc;G.incY=S.age|0;t+=` · 🌏 ลงไปโลกล่าง ${d.inc} ปี`}
 if(d.fall&&!G.fall){fallStart(o.t||'');return}
 if(d.deed&&G.fall){G.deed++;t+=` · 🌑 ความดีระหว่างถูกเนรเทศ ${G.deed}/3`}
 if(d.th){G.th=Math.max(G.th|0,d.th)}if(d.acc)G.acc=1;
 sync();if(t)lg(`<small style="opacity:.8">${t.slice(3)}</small>`,'sum')}catch(e){console.error('gd fx',e)}};
// ---------- 🏛️ เลือกหน้าที่ ----------
function dmPick(){const G=GD();choice('🏛️ ตำแหน่งว่างในแดนเทพ','เจ้าหน้าที่จากราชวังเอาม้วนคัมภีร์มากางตรงหน้าคุณ "เทพชั้นล่างทุกองค์ต้องมีหน้าที่ ตำแหน่งที่ว่างอยู่ตอนนี้มีหกตำแหน่ง เลือกเอา" ผู้ศรัทธาจะมาขอเรื่องตามหน้าที่ที่คุณเลือก',
 Object.entries(DM).map(([k,d])=>({_my:1,t:`${d[0]} ${d[1]}`,s:d[2],f(){G.dm=k;sync();lg(`${d[0]} คุณรับตำแหน่ง <b>${d[1]}</b> — ${d[2]}${eff({fame:20})}`,'epic');try{M.isl&&M.isl({ic:d[0],h:'หน้าที่ในแดนเทพ',t:d[1]})}catch(e){}}})))}
// ---------- ⚖️ ศาลสวรรค์ ----------
function accuse(){const G=GD();G.acc=2;const low=Object.entries(G.pf).sort((a,b)=>a[1]-b[1])[0][0],P=PAL[low],hi=Object.entries(G.pf).sort((a,b)=>b[1]-a[1])[0];
 choice(`⚖️ ${P[1]}ยื่นฟ้องคุณ`,`ป้ายประกาศถูกแขวนหน้าประตูสวรรค์ชั้นหก ชื่อคุณอยู่บรรทัดแรก ข้อหา "ใช้อำนาจเทพเพื่อตัวเอง" — ${P[1]}ไม่ชอบคุณมานานแล้ว นี่คือโอกาสของพวกเขา`,[
  {_my:1,t:'⚖️ ขึ้นศาลสวรรค์ แก้ข้อกล่าวหาเอง',s:'มินิเกมพิพากษา',f(){trial(low)}},
  {_my:1,t:`${PAL[hi[0]][0]} ขอให้${PAL[hi[0]][1]}ช่วยพูดแทน`,s:hi[1]>=3?'พวกเขาติดหนี้คุณอยู่':'พวกเขาอาจไม่ช่วย',f(){if(hi[1]>=3&&Math.random()<.75){G.pf[hi[0]]-=3;G.acc=0;G.pf[low]=Math.min(0,G.pf[low]+3);lg(`${PAL[hi[0]][0]} ${PAL[hi[0]][1]}ส่งคนมายืนข้างคุณในศาล คดีถูกยกฟ้อง แต่คุณติดหนี้พวกเขาก้อนใหญ่${eff({fame:10})}`,'epic')}else{lg(`${PAL[hi[0]][0]} ${PAL[hi[0]][1]}ส่งจดหมายสั้นๆ มาว่า "เรื่องนี้เราไม่เกี่ยว"`,'sum');trial(low)}sync()}},
  {_my:1,t:'🏃 หนีลงไปโลกมนุษย์',s:'ไม่ต้องขึ้นศาล แต่จะถูกถอดยศ',f(){fallStart('หนีคดี')}}])}
function trial(low){const G=GD();play('gd_pray',{title:'ศาลสวรรค์',sub:'คดีของคุณถูกพิจารณาพร้อมคำร้องอื่น ตัดสินให้ถูกเพื่อพิสูจน์ว่าคุณยังเที่ยงธรรม'},sc=>{
 if(sc>=.6){G.acc=0;G.pf[low]=Math.min(9,G.pf[low]+2);G.pf.star=Math.min(9,G.pf.star+2);lg(`⚖️ ศาลสวรรค์ยกฟ้อง ผู้พิพากษาหอดาราพยักหน้าให้คุณครั้งเดียว${eff({fame:60,karma:8})}`,'epic')}
 else fallStart('แพ้คดีในศาลสวรรค์');sync()})}
// ---------- 🌑 ตกสวรรค์ ----------
function fallStart(why){const G=GD();if(G.fall)return;G.fall=1;G.deed=0;G.fallY=S.age|0;sync();
 cine({ic:'🌑',pre:'ถูกถอดยศ',big:'เทพตกสวรรค์',sub:E(why?why+' — ':'')+'ประตูสวรรค์ปิดใส่หน้า เมฆใต้เท้าหายไป',k:'blood',ms:3200});
 lg(`🌑 <b>คุณถูกถอดยศเทพ</b>${why?' ('+E(why)+')':''} ตกลงมาในโลกมนุษย์พร้อมพลังที่เหลือไม่ถึงครึ่ง ทำความดี 3 ครั้งเพื่อกลับขึ้นไป หรือจะอยู่ข้างล่างนี้ตลอดไปก็ได้${eff({fame:-80,karma:5})}`,'myth')}
function fallEnd(){const G=GD();choice('🌑 ประตูสวรรค์เปิดอีกครั้ง',`ความดีสามครั้งของคุณไปถึงข้างบน บันไดแสงลงมาถึงหน้าบ้านที่คุณอาศัยมา ${Math.max(1,(S.age|0)-(G.fallY|0))} ปี เพื่อนบ้านยืนมองอยู่ไม่ไกล`,[
 {_my:1,t:'☁️ ขึ้นบันไดกลับไป',s:'คืนยศเทพ',f(){G.fall=0;G.pf={sun:0,moon:0,star:0};sync();lg(`☁️ คุณกลับขึ้นแดนเทพ ยศคืนมา แต่ไม่มีราชวังไหนจำคุณได้แล้ว เริ่มใหม่ทั้งหมด${eff({fame:80,pw:.04})}`,'epic')}},
 {_my:1,t:'🏡 อยู่เป็นมนุษย์ต่อ',s:'ไม่กลับไปอีก',f(){G.fall=2;G.end='mortal';sync();lg(`🏡 คุณเดินกลับเข้าบ้าน ปิดประตู บันไดแสงจางไปเอง คืนนั้นเพื่อนบ้านเอาข้าวมาให้ เหมือนทุกคืน${eff({karma:25,cha:6,hp:20})}`,'myth')}}])}
// ---------- 🌏 ลงไปโลกล่าง ----------
function incOffer(){const G=GD();G.incY=S.age|0;choice('🌏 ภารกิจในโลกล่าง',pk(['ราชวังต้องการเทพสักองค์ลงไปเกิดเป็นมนุษย์ เพื่อดูว่าแคว้นทางใต้กำลังจะเกิดอะไร','ผู้ศรัทธาของคุณคนหนึ่งกำลังจะตาย และไม่มีใครในโลกล่างช่วยเขาได้นอกจากคนที่ลงไปเอง','เทพชั้นบนสั่งให้ไปตามหาเศษดาวที่ตกลงในโลกมนุษย์ ต้องไปในร่างคน ไม่อย่างนั้นจะหาไม่เจอ']),[
 {_my:1,t:'🌏 ลงไป 5 ปี',s:'ผู้ศรัทธาจะจำคุณไม่ได้',f(){G.inc=5;sync();lg(`🌏 คุณลืมตาในร่างมนุษย์ ไม่มีใครรู้ว่าคุณเป็นใคร รวมถึงคนที่จุดธูปให้คุณทุกเช้า${eff({int:4})}`,'epic')}},
 {_my:1,t:'🌏 ลงไปแค่ 2 ปี',s:'ไปให้เสร็จแล้วรีบกลับ',f(){G.inc=2;sync();lg(`🌏 คุณลงไปเพียงสองปี เท่าที่ภารกิจต้องการ${eff({int:2})}`,'sum')}},
 {_my:1,t:'🙅 ปฏิเสธ',s:'ราชวังจะจำไว้',f(){G.pf.sun=Math.max(-9,G.pf.sun-2);sync();lg('🙅 คุณปฏิเสธภารกิจ เจ้าหน้าที่ราชวังสุริยันจดชื่อคุณลงสมุดเล่มเล็ก','sum')}}])}
// ---------- 🎮 มินิเกม ----------
function quick(B,api,L){let i=0,ok=0,lock=0;const go=()=>{if(i>=L.length){api.end(ok/L.length);return}const q=L[i];
  B.innerHTML=`<div class="gdPr"><small>คำอธิษฐาน ${i+1}/${L.length}</small><p>${E(q[0])}</p><div class="gdPrB"><button type="button" class="pbtn" data-a="1">✨ ประทาน</button><button type="button" class="pbtn" data-a="0">🚫 ปฏิเสธ</button></div></div>`;lock=0;
  B.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(lock)return;lock=1;const a=+b.dataset.a;if(a===q[1]){ok++;b.classList.add('ok')}else b.classList.add('no');setTimeout(()=>{i++;if(api.live())go()},520)})};
 go();return{sc:()=>ok/Math.max(1,L.length),stop(){}}}
const PRQ=[['เด็กหญิงขอให้แม่ที่ป่วยหายก่อนเทศกาล',1],['ขุนนางขอให้ศัตรูทางการเมืองตกม้าตาย',0],['ชาวประมงขอให้พายุพรุ่งนี้เลื่อนไปสักวัน',1],['นักพนันขอเลขเด็ดงวดหน้า เป็นครั้งที่สามสิบในเดือนนี้',0],['ทหารเด็กขอกลับบ้านทันเกี่ยวข้าว',1],['พ่อค้าขอให้ฝนไม่ตกที่ไร่ข้างบ้าน จะได้ขายข้าวแพง',0],['คนแก่ขอเห็นหน้าลูกที่ไปทำงานต่างเมืองอีกครั้ง',1],['หนุ่มขอให้สาวที่เขาชอบเลิกกับแฟน',0],['หมอขอให้ยาที่ปรุงคืนนี้ได้ผล',1],['โจรขอให้เวรยามคืนนี้หลับ',0],['หญิงม่ายขอให้ที่ดินของสามีไม่ถูกยึด',1],['เจ้าเมืองขอให้ภาษีปีนี้เก็บได้มากขึ้นสองเท่า',0]];
function mgReg(){const G2=window._mg2G,EN=window._mg2E;if(!G2||!EN||G2.gd_pray)return!!(G2&&G2.gd_pray);
 G2.gd_cloud={n:'ปั้นเมฆ',ic:'☁️',how:'กดค้างให้เมฆก่อตัวพอดี ปล่อยตอนเข็มอยู่ในช่อง เมฆน้อยไปฝนไม่ตก มากไปน้ำท่วม',t:12,rw:()=>'',init:(B,api)=>EN.hold(B,api,{n:3,lo:.55,hi:.74,ms:1300,ic:'☁️',label:'กดค้างเพื่อรวมเมฆ',col:'linear-gradient(#e8f1ff,#6fa8dc)'})};
 G2.gd_star={n:'คุมดวงดาว',ic:'🌠',how:'เลื่อนให้ดาวของคุณอยู่ใกล้ดาวนำทาง ดาวหลุดวงโคจรเมื่อไหร่ ชะตาใครบางคนจะเปลี่ยน',t:12,rw:()=>'',init:(B,api)=>EN.track(B,api,{ic:'⭐',tg:'🌟',label:'เลื่อนแถบให้ดาวอยู่ใกล้ดาวนำทาง',ms:650})};
 G2.gd_pray={n:'ฟังคำอธิษฐาน',ic:'🙏',how:'คำอธิษฐานหลั่งไหลเข้ามา ประทานให้คนที่ขอด้วยใจจริง ปฏิเสธคนที่ขอเพื่อทำร้ายคนอื่น',t:30,rw:()=>'',init:(B,api)=>{const L=PRQ.slice().sort(()=>Math.random()-.5).slice(0,6);return quick(B,api,L)}};return true}
function play(id,o,cb){if(!mgReg()||!window._mg2H){cb(Math.random()<.5?.7:.4);return}try{window._mg2H.play(id,o,(sc,skip)=>cb(skip?.45:sc))}catch(e){cb(.5)}}
function mgYear(){const G=GD();G.mgY=S.age|0;const dmG={river:'gd_cloud',war:'gd_star',love:'gd_pray',under:'gd_pray',star:'gd_star',luck:'gd_cloud'}[G.dm]||pk(['gd_cloud','gd_star','gd_pray']);
 const T={gd_cloud:['☁️ ฝนที่ถูกขอ','แคว้นทางเหนือแล้งมาหกเดือน คุณต้องปั้นเมฆให้พอดี'],gd_star:['🌠 ดาวหลุดวงโคจร','ดาวดวงหนึ่งกำลังหลุดออกจากวงโคจร ถ้ามันตก ชะตาคนทั้งเมืองจะเปลี่ยน'],gd_pray:['🙏 คืนเทศกาล','คืนนี้ทั้งแคว้นจุดธูปพร้อมกัน คำอธิษฐานหลั่งไหลเข้ามาไม่หยุด']}[dmG];
 choice(T[0],T[1],[{_my:1,t:'✨ ลงมือ',s:'มินิเกม',f(){play(dmG,{title:T[0].slice(2),sub:''},sc=>{const ok=sc>=.6,X=gx();if(X&&ok)X.fol=(X.fol|0)+R(20,60);lg(ok?`${T[0].slice(0,2)} สำเร็จ ผู้คนข้างล่างไม่รู้ว่าใครช่วย แต่ศาลเจ้าของคุณมีคนมาไหว้เพิ่ม${eff({fame:20,karma:4})}`:`${T[0].slice(0,2)} พลาดไปนิดเดียว ข้างล่างมีคนเดือดร้อนเพราะคุณ${eff({karma:-3})}`,ok?'epic':'')})}},
  {_my:1,t:'😶 ปล่อยให้เป็นไปตามฟ้า',s:'ไม่ยุ่ง',f(){lg('😶 คุณปล่อยให้เรื่องข้างล่างเป็นไปเอง','sum')}}])}
// ---------- 🏁 ตอนจบแดนเทพ ----------
function ending(){const G=S&&S._gd;if(!G||!(S.xt||G.fall))return null;const X=gx()||{},fol=X.fol|0;
 if((S.edf||{}).gd_emp)return['👑','จักรพรรดิสวรรค์องค์ใหม่','บัลลังก์ที่ว่างมานานมีคนนั่งแล้ว คนข้างล่างไม่รู้ชื่อคุณ แต่ฝนตกตรงฤดูทุกปีหลังจากนั้น'];
 if(G.end==='mortal')return['🏡','เทพที่เลือกเป็นมนุษย์','คุณตายอย่างมนุษย์ มีเพื่อนบ้านร้องไห้ มีคนจำชื่อจริงของคุณได้ ซึ่งเทพส่วนใหญ่ไม่เคยได้'];
 if(G.fall)return['🌑','เทพตกสวรรค์ที่ไม่ได้กลับ','ไม่มีใครข้างบนมารับ ไม่มีใครข้างล่างรู้ว่าคุณเคยเป็นอะไร'];
 if(fol>=1500)return['⛩️','เทพที่มนุษย์รัก','ศาลเจ้าของคุณยังมีธูปทุกเช้า แม้คุณจะไม่อยู่ฟังแล้ว'];
 if(G.th===8||Math.max(...Object.values(G.pf))>=7)return[PAL[Object.entries(G.pf).sort((a,b)=>b[1]-a[1])[0][0]][0],'ขุนนางแห่งสวรรค์','ชื่อคุณถูกสลักไว้ในราชวัง ข้างใต้ชื่อของเทพอีกพันองค์'];
 return['🍂','เทพผู้ถูกลืม','ศาลเจ้าของคุณรกร้าง ไม่มีใครจำชื่อ เหลือแต่ต้นไม้ที่คุณเคยปลูกไว้ข้างศาล'] }
// ---------- เกาะเหตุการณ์ ----------
H.on('life','gd2',()=>{try{if(S)S._gd=null}catch(e){}});
H.on('year','gd2',()=>{try{if(!alive()||!S)return;const G=S._gd;if(!GOD()&&!(G&&G.fall)){if(G)sync();return}GD();const g=S._gd;mgReg();
 if(g.inc>0&&(S.age|0)-(g.incY|0)>=g.inc){g.inc=0;lg('☁️ ภารกิจในโลกล่างจบลง คุณตื่นขึ้นบนเมฆเหมือนเพิ่งหลับไปคืนเดียว ร่างมนุษย์ที่ทิ้งไว้ข้างล่างถูกฝังพร้อมดอกไม้','epic')}
 sync();const a=S.age|0,y=yrs();
 setTimeout(()=>{try{if(busy()||!alive())return;
  if(g.fall===1&&g.deed>=3){fallEnd();return}
  if(g.fall)return;
  if(!g.dm&&y>=1){dmPick();return}
  if(g.acc!==2&&Math.min(...Object.values(g.pf))<=-6){accuse();return}
  if(!g.inc&&y>=8&&a-(g.incY|0)>=15&&Math.random()<.07){incOffer();return}
  if(!g.th&&y>=20&&Math.max(...Object.values(g.pf))>=5&&Math.random()<.06){g.th=1;sync();try{if(window.EVD&&EVD.get('gdt1')&&EVD.run('gdt1'))return}catch(e){}}
  if(!g.inc&&a-(g.mgY|0)>=4&&Math.random()<.11){mgYear();return}
  for(const k in g.pf){if(g.pf[k]>0&&Math.random()<.1)g.pf[k]--;else if(g.pf[k]<0&&Math.random()<.06)g.pf[k]++}
 }catch(e){console.error('gd2',e)}},1500)}catch(e){console.error('gd2',e)}});
H.on('death','gd2',()=>{try{const r=ending();if(!r)return;lg(`${r[0]} <b>ตอนจบในแดนเทพ: ${E(r[1])}</b> — ${E(r[2])}`,'myth');try{M.isl&&M.isl({ic:r[0],h:'ตอนจบในแดนเทพ',t:r[1]})}catch(e){}}catch(e){}});
// หน้า 🌟 ชีวิตนี้ / เมนู: สถานะแดนเทพ
H.on('menu','gd2',m=>{try{if(!S||!(GOD()||(S._gd&&S._gd.fall)))return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.gd2B'))return;g.insertAdjacentHTML('beforeend','<button class="opt gd2B" onclick="_gd2.open()">🏛️ สถานะในแดนเทพ</button>')}catch(e){}});
function open(){const G=GD();const bar=v=>`<span class="gdBar"><i style="width:${(v+9)/18*100}%"></i></span>`;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🏛️ สถานะในแดนเทพ</h3>
 <p>${G.dm?`${DM[G.dm][0]} หน้าที่: <b>${DM[G.dm][1]}</b>`:'ยังไม่มีหน้าที่'} · อยู่แดนเทพมา ${Math.max(0,yrs())} ปี${G.inc?` · 🌏 กำลังอยู่ในโลกล่าง`:''}${G.fall?` · 🌑 ถูกถอดยศ (ความดี ${G.deed}/3)`:''}${G.th&&G.th<9?' · 👑 อยู่ในศึกชิงบัลลังก์':''}</p>
 <div class="gdPal">${Object.entries(PAL).map(([k,p])=>`<div><b>${p[0]} ${p[1]}</b>${bar(G.pf[k]|0)}<small>${p[2]}</small></div>`).join('')}</div>
 <p class="tag2">ความสัมพันธ์ต่ำถึง -6 = ถูกฟ้องขึ้นศาลสวรรค์ · สูงถึง 5 และอยู่มา 20 ปี = อาจถูกชวนเข้าศึกชิงบัลลังก์</p>`,'gd2')}
const st=document.createElement('style');st.textContent=`#modal[data-k="gd2"] .gdPal{display:flex;flex-direction:column;gap:8px;margin:10px 0}#modal[data-k="gd2"] .gdPal div{padding:8px 10px;border-radius:10px;background:#ffffff0a}#modal[data-k="gd2"] .gdPal small{display:block;opacity:.7;font-size:12px}#modal[data-k="gd2"] .gdBar{display:block;height:6px;margin:4px 0;border-radius:9px;background:#ffffff18;overflow:hidden}#modal[data-k="gd2"] .gdBar i{display:block;height:100%;background:#f2c46d}
#modal[data-k="mg2"] .gdPr{text-align:center}#modal[data-k="mg2"] .gdPr p{font-size:16px;line-height:1.6;min-height:52px}#modal[data-k="mg2"] .gdPrB{display:flex;gap:8px}#modal[data-k="mg2"] .gdPrB button{flex:1}#modal[data-k="mg2"] .gdPrB button.ok{background:#2c9d5b;color:#fff}#modal[data-k="mg2"] .gdPrB button.no{background:#a33;color:#fff}`;document.head.appendChild(st);
window._gd2={open,dmPick,accuse,incOffer,fallStart,mgYear,ending,mgReg};
try{wReady('godx2')}catch(e){}};boot()})();
