// ============================================================
// 🧵 story.js — ทำให้ชีวิตเดาไม่ได้และไม่ซ้ำซาก (ทุกโลก ทุกโหมด)
//  1) เส้นเรื่องหลักชีวิตละ 2 เส้น (ARC) · ตอนละหลายปี · ตอนจบขึ้นกับตัวเลือกเล็กๆ ตอนเด็ก + ตัวตนลับที่สุ่มไว้ตั้งแต่ต้น
//  2) เหตุการณ์ซ้ำในชีวิตเดียว → กลายเป็นภาคต่อ จำครั้งก่อนได้ · ยิ่งซ้ำยิ่งเว้นห่าง
//  3) ราว 1 ใน 4 ของตัวเลือกปิดผลไว้ · บางเรื่องย้อนกลับมาให้ผลอีกหลายปีต่อมา
//  4) อายุรับศิษย์เลื่อนตามชีวิต (S._ro ใช้ใน passYear ของ app.js)
//  5) บรรทัดกิจวัตรซ้ำทุกปีไม่ขึ้นซ้ำ (แสดงใหม่ทุก ~4 ปี) ให้เหตุการณ์จริงเด่นขึ้น
//  6) เส้นทางสัตว์ → คน/เซียน: คู่ปรับร่วมป่า · พรานผู้ไล่ล่า · ความลับร่างเดิม
// ============================================================
(function(){
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const rp=a=>a[Math.floor(Math.random()*a.length)];
const strip=t=>String(t||'').replace(/<[^>]+>/g,'');const norm=t=>strip(t).replace(/[\d,.]+/g,'#').replace(/\s+/g,' ').trim();
const E=t=>{try{return esc(String(t))}catch(e){return String(t)}};
function W(){try{if(!S)return'murim';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.mw&&S.mw.sky)return'sky';if(S.mw)return'mw';if(S.ch==='soul')return'soul';if(S.xian)return'xian'}catch(e){}return'murim'}
const WN={murim:{cur:'ตำลึง',law:'ทางการ',home:'หมู่บ้าน',pw:'วรยุทธ์',sect:'สำนัก',big:'ยอดฝีมือ'},xian:{cur:'หินวิญญาณ',law:'ผู้คุมกฎนิกาย',home:'หมู่บ้านเชิงเขา',pw:'พลังบ่มเพาะ',sect:'นิกาย',big:'ผู้ฝึกตนขั้นสูง'},
 mw:{cur:'บาท',law:'ตำรวจ',home:'ซอยบ้าน',pw:'ฝีมือ',sect:'บริษัท',big:'คนใหญ่คนโต'},soul:{cur:'เหรียญวิญญาณ',law:'ทหารจักรวรรดิ',home:'หมู่บ้านชาวนา',pw:'พลังวิญญาณ',sect:'สถาบัน',big:'ปรมาจารย์วิญญาณ'},
 beast:{cur:'ผลไม้วิญญาณ',law:'ฝูงจ่าฝูง',home:'ถ้ำ',pw:'พลังอสูร',sect:'ฝูง',big:'ราชาอสูร'},sky:{cur:'เครดิต',law:'หน่วยรักษากำแพง',home:'แฟลตชั้นนอก',pw:'ยีนอสูร',sect:'บริษัทกำแพง',big:'ผู้บัญชาการ'}};
const NAMES={murim:['ซ่ง หมิงเย่','ฉิน อวี๋ไห่','ไป๋ เฟิงหลิน','หลัว จื่อเฉิน','เหยียน ซูซู'],xian:['หลิว ชิงเฟิง','มู่ หยุนเจ๋อ','ซูหลิงเอ๋อร์','เย่ ฉางเกอ','กู้ หานซี'],mw:['ต้น ธนวัฒน์','มายด์ ชนิดา','บอส กิตติพัฒน์','ฝ้าย พิมพ์ลดา','เจมส์ อรรถพล'],
 soul:['หม่า เสี่ยวเทียน','หลิน ซิงเอ๋อร์','ไช่ หยวน','ถัง เฟยหลง'],beast:['เขี้ยวรัตติกาล','กรงเล็บหิมะ','ปีกเพลิง','หางเงิน'],sky:['เคน 2054','ลูน่า ฟ้าเหล็ก','ทิว กำแพงทอง','ไอซ์ นอกเขต']};
// ---------- ผลลัพธ์แบบใช้ได้ทุกโลก ----------
function eff(e){if(!e||!S)return'';const out=[];const num=k=>typeof S[k]==='number';
 for(const k in e){const v=e[k];if(!v)continue;
  if(k==='mp'){let o=S;if(!num('money')&&S.mw&&typeof S.mw.money==='number')o=S.mw;if(typeof o.money==='number'){const d=Math.round(Math.max(Math.abs(o.money)*Math.abs(v),v>0?200:0))*(v>0?1:-1);const actual=Math.max(0,o.money+d)-o.money;o.money+=actual;if(actual)out.push('💰 '+signed(actual))}}
  else if(k==='pw'){if(num('power')){const d=Math.max(-S.power,Math.round(S.power*v));S.power+=d;if(d)out.push('⚡ พลัง '+signed(d))}}
  else if(k==='hp'){if(num('hp')){const d=Math.max(1,S.hp+v)-S.hp;S.hp+=d;if(d)out.push('❤️ '+signed(d))}}
  else if(num(k)){S[k]+=v;const ic={fame:'⭐ ชื่อเสียง',karma:'☯ กรรม',int:'🧠 ปัญญา',cha:'💬 เสน่ห์'}[k]||k;out.push(`${ic} ${v>0?'+':''}${v}`)}}
 return out.length?` <small style="opacity:.8">(${out.join(' · ')})</small>`:''}

// =====================================================================
// 1) เส้นเรื่องหลัก
// =====================================================================
// beat: {t, x(A,ctx), o:[{t,k,s?,e?}]} · ตอนจบ: end(A,ctx) → {t,x,o}
// A: {id,i,nx,p:[k...],pt:[text...],ag:[age...],f:{},npc,id2}
const ARCS=[
// ---------- ทุกโลก ----------
{id:'strg',n:'คนแปลกหน้าคืนฝนตก',w:'*',min:7,max:30,hid:['king','killer','sage'],b:[
 {t:'🌧️ คนแปลกหน้าคืนฝนตก',x:(A,c)=>`ดึกคืนหนึ่งฝนตกหนัก ชายแปลกหน้าตัวเปียกเลือดเคาะประตู${c.home} ขอที่หลบฝนแค่คืนเดียว ที่เอวเขามีถุงหนักๆ ห้อยอยู่`,o:[{t:'ให้เข้ามาพักและทำแผลให้',k:'help',e:{karma:2}},{t:`แอบไปแจ้ง${'{law}'}`,k:'report'},{t:'รอเขาหลับแล้วแอบเปิดถุง',k:'rob',e:{karma:-3,mp:.15}}]},
 {t:'🔎 มีคนตามหาชายคนนั้น',x:(A,c)=>`${A.age(0)} ปีก่อนคุณ${A.pt[0]} วันนี้มีกลุ่มคนแต่งกายดีมาถามหาชายแผลเต็มตัวคนนั้น พวกเขาเสนอรางวัลก้อนโตให้ใครก็ตามที่รู้ว่าเขาไปทางไหน`,o:[{t:'บอกว่าไม่เคยเห็น',k:'lie'},{t:'เล่าทุกอย่างแลกรางวัล',k:'sell',e:{mp:.3}},{t:'ถามกลับว่าพวกเขาเป็นใคร',k:'ask'}]},
 {t:'👁️ เงาที่เดินตาม',x:(A,c)=>`ช่วงนี้คุณรู้สึกเหมือนมีคนเดินตามอยู่ตลอด บางคืนมีของวางไว้หน้าประตู บางคืนมีรอยเท้าเปื้อนเลือด… ไม่รู้ว่าเป็นมิตรหรือศัตรู`,o:[{t:'วางชามข้าวไว้ให้หน้าประตู',k:'feed'},{t:'ซุ่มดักดูว่าใคร',k:'trap'},{t:'ย้ายที่อยู่หนี',k:'flee'}]}],
 end:(A,c)=>{const g=(A.p[0]==='help')+(A.p[1]==='lie')+(A.p[2]==='feed');const h=A.f.hid;
  if(h==='king')return g>=2?{t:'👑 ชายคืนฝนตกคือใคร',x:`ขบวนใหญ่มาหยุดหน้าบ้าน ชายคืนนั้นในชุดเต็มยศคือ<b>เจ้าผู้ครองแคว้นที่ถูกรัฐประหาร</b> วันนี้เขาได้ทุกอย่างคืนมาแล้ว "คนที่ไม่ขายข้า ข้าไม่ลืม"`,o:[{t:'รับตำแหน่งที่เขามอบให้',e:{fame:25,mp:.6}},{t:'ขอแค่ให้เขาดูแลบ้านเกิด',e:{karma:8,fame:10}}]}:{t:'👑 ชายคืนฝนตกคือใคร',x:`ชายคืนนั้นคือ<b>เจ้าผู้ครองแคว้น</b>ที่ทวงบัลลังก์คืนได้แล้ว และเขาจำได้ว่าคุณ${A.pt[1]||A.pt[0]}`,o:[{t:'ก้มหัวขอขมา',e:{fame:-10,mp:-.3}},{t:'หนีออกจากแคว้นทั้งคืน',e:{fame:-5,hp:-10}}]};
  if(h==='killer')return g>=2?{t:'🗡️ ชายคืนฝนตกคือใคร',x:`ศัตรูที่เคยกดขี่คุณถูกพบตายเงียบๆ ข้างศพมีกระดาษเขียนว่า "ค่าข้าวหนึ่งชาม" ชายคืนนั้นคือ<b>มือสังหารอันดับหนึ่ง</b> และเขาเพิ่งชดใช้หนี้คุณ`,o:[{t:'จุดธูปขอบคุณเงียบๆ',e:{karma:-2,fame:5}},{t:'ตามหาเพื่อขอให้เขาหยุดฆ่า',e:{karma:6}}]}:{t:'🗡️ ชายคืนฝนตกคือใคร',x:`ชายคืนนั้นคือ<b>มือสังหาร</b> และวันนี้เขามาหยุดอยู่ปลายเตียงคุณ… "ข้ามาทวงสิ่งที่เจ้าทำ"`,o:[{t:'สู้สุดชีวิต',e:{hp:-30,pw:.08}},{t:'ยื่นทุกอย่างที่มีให้',e:{mp:-.6}}]};
  return{t:'🌫️ ชายคืนฝนตกคือใคร',x:g>=1?`ชายชราผมขาวยืนยิ้มอยู่ใต้ต้นไม้ที่คุณเคยเดินผ่านทุกวัน "${A.age(0)} ปีก่อนเจ้าทำให้ข้าเห็นว่าโลกยังมีคนแบบนี้" เขาคือ<b>เซียนที่ลงมาทดสอบใจคน</b>`:`ชายคืนนั้นคือ<b>เซียนที่ลงมาทดสอบใจคน</b> เขามองคุณนิ่งๆ แล้วส่ายหน้า`,o:g>=1?[{t:'ขอให้ชี้แนะทาง',e:{pw:.25,int:4}},{t:'ขอพรให้ครอบครัว',e:{karma:10,hp:20}}]:[{t:'ขอโอกาสแก้ตัว',e:{karma:4}},{t:'ไม่สนใจ เดินจากไป',e:{}}]}}},
{id:'letter',n:'จดหมายไม่มีผู้ส่ง',w:'*',min:14,max:40,hid:['self','rival','dead'],b:[
 {t:'✉️ จดหมายไม่มีผู้ส่ง',x:()=>'มีจดหมายเสียบใต้ประตู ลายมือคุ้นตาแปลกๆ เขียนว่า "อีกไม่นานจะมีคนมาชวนเจ้าทำเรื่องใหญ่ ปฏิเสธเขาซะ" ไม่มีชื่อผู้ส่ง',o:[{t:'เก็บจดหมายไว้อย่างดี',k:'keep'},{t:'เผาทิ้ง คงเป็นคนแกล้ง',k:'burn'}]},
 {t:'🤝 ข้อเสนอที่จดหมายเตือน',x:(A)=>`จริงอย่างที่จดหมายว่า มีคนมาชวนคุณร่วมทำเรื่องใหญ่ ได้กำไรงามแต่เสี่ยง ${A.p[0]==='burn'?'คุณเผาจดหมายไปแล้ว แต่ยังจำข้อความได้':'จดหมายยังอยู่ในกระเป๋าคุณ'}`,o:[{t:'ปฏิเสธตามจดหมาย',k:'obey'},{t:'รับข้อเสนอ ไม่เชื่อเรื่องลี้ลับ',k:'defy',e:{mp:.35}}]},
 {t:'✉️ ฉบับที่สอง',x:(A)=>A.p[1]==='obey'?'จดหมายฉบับใหม่มาอีก "ดีมาก ครั้งนี้จงไปที่สะพานเก่าตอนเที่ยงคืน" ลายมือคราวนี้สั่นๆ เหมือนคนเขียนกำลังเจ็บ':'จดหมายฉบับใหม่ "เจ้าไม่ฟังข้า… ยังไม่สาย ไปที่สะพานเก่าตอนเที่ยงคืน"',o:[{t:'ไปที่สะพาน',k:'go'},{t:'ไม่ไป',k:'stay'}]}],
 end:(A)=>{const h=A.f.hid,go=A.p[2]==='go';
  if(h==='self')return{t:'🪞 ผู้เขียนจดหมาย',x:go?`ที่สะพาน คุณเจอ<b>ตัวคุณเองในวัยชรา</b> ร่างโปร่งแสงกำลังจะสลาย "ข้าเขียนจากอนาคตที่ข้าเลือกผิด… เจ้าเลือกต่างจากข้าแล้ว" แล้วร่างนั้นก็หายไป`:'สะพานเก่าพังลงคืนนั้น มีคนเห็นร่างโปร่งแสงหน้าตาเหมือนคุณยืนรออยู่จนรุ่งสาง',o:[{t:'จดทุกอย่างที่เขาบอกไว้',e:{int:6,karma:4}},{t:'ร้องไห้ให้ตัวเองที่ไม่มีวันเกิด',e:{cha:3}}]};
  if(h==='rival')return{t:'🎭 ผู้เขียนจดหมาย',x:`ผู้เขียนคือ<b>คู่แข่งที่คุณไม่เคยรู้ว่ามี</b> เขาใช้จดหมายบังคับทางเลือกคุณมาตลอดเพื่อเก็บเกี่ยวโอกาสที่คุณทิ้ง ${A.p[1]==='defy'?'แต่คราวนั้นคุณไม่ฟัง ทำให้แผนเขาพังหมด':'และแผนเขาสำเร็จทุกขั้น'}`,o:A.p[1]==='defy'?[{t:'หัวเราะใส่หน้าเขา',e:{fame:8}}]:[{t:'ทวงทุกอย่างคืน',e:{hp:-15,mp:.4}},{t:'ปล่อยไป ได้บทเรียนแล้ว',e:{int:5}}]};
  return{t:'🕯️ ผู้เขียนจดหมาย',x:`ไม่มีใครอยู่ที่สะพาน มีแต่ป้ายหลุมศพเก่าที่ชื่อ<b>เหมือนพ่อแม่ของคุณ</b>สลักอยู่ วันที่เสียชีวิตคือก่อนคุณเกิด… แล้วคนที่เลี้ยงคุณมาคือใคร`,o:[{t:'กลับไปถามคนที่บ้านตรงๆ',e:{int:3,cha:-2}},{t:'เก็บไว้เป็นความลับตลอดชีวิต',e:{karma:2}}]}}},
// ---------- ยุทธภพ / เซียน ----------
{id:'senior',n:'ศิษย์พี่ผู้ถูกกล่าวหา',w:['murim','xian'],min:6,max:14,hid:['framed','demon','hero'],b:[
 {t:'🐕 ลูกหมาขาเจ็บริมทาง',x:()=>'ลูกหมาตัวหนึ่งขาเจ็บนอนร้องอยู่ข้างทาง ปลอกคอมันสลักอักษรลึกลับไว้',o:[{t:'อุ้มกลับไปรักษา',k:'dog',e:{karma:1}},{t:'เดินผ่านไป',k:'pass'}]},
 {t:'🧑‍🤝‍🧑 ศิษย์พี่ผู้ใจดี',x:(A,c)=>`ศิษย์พี่ชื่อ <b>${A.npc}</b> ช่วยคุณจากพวกรังแกและสอนเคล็ดวิชาให้ลับๆ ${A.p[0]==='dog'?'เขาเห็นลูกหมาที่คุณเลี้ยงแล้วนิ่งไปนาน':'เขาถามว่าเคยเห็นลูกหมาขาเจ็บแถวนี้บ้างไหม'}`,o:[{t:'นับถือเขาเป็นพี่ชาย',k:'bond',e:{pw:.05}},{t:'ระวังตัว คนดีเกินไปมักมีอะไร',k:'wary',e:{int:2}}]},
 {t:'⚖️ ข้อกล่าวหา',x:(A,c)=>`${A.npc} ถูกกล่าวหาว่าแอบฝึกวิชามาร ผู้อาวุโสที่<b>เคยเห็นแววคุณ</b>เป็นคนยื่นหลักฐานเอง คืนนั้น ${A.npc} มาหาคุณทั้งตัวสั่น "ข้าไม่ได้ทำ ช่วยซ่อนข้าที"`,o:[{t:'ซ่อนเขาไว้',k:'hide',e:{karma:3}},{t:'แจ้งผู้คุมกฎ',k:'turn',e:{fame:5}},{t:'สืบหาความจริงเอง',k:'dig',e:{int:3}}]},
 {t:'🌑 ข่าวลือจอมมารคนใหม่',x:(A)=>`${A.age(2)} ปีหลังคืนนั้น ${A.npc} หายสาบสูญ มีข่าวลือถึง<b>จอมมารหน้ากากหมาป่า</b>ที่ล้างสำนักไปแล้วสามแห่ง แต่ทุกแห่งมีคนรอดชีวิตหนึ่งคนเสมอ`,o:[{t:'ออกตามหาความจริง',k:'seek'},{t:'อยู่ห่างเรื่องนี้ไว้',k:'avoid'}]}],
 end:(A)=>{const h=A.f.hid;const kind=(A.p[2]==='hide')+(A.p[2]==='dig')+(A.p[0]==='dog');
  if(h==='framed')return{t:'🎭 ความจริงของคืนนั้น',x:`จอมมารหน้ากากหมาป่าคือ ${A.npc} จริง แต่ทุกสำนักที่เขาล้างคือเครือข่ายของ<b>ผู้อาวุโสที่ใส่ร้ายเขา</b> ผู้อาวุโสคนเดียวกับที่เคยเลือกคุณเป็นศิษย์ ${A.p[2]==='dig'?'หลักฐานที่คุณสืบไว้คือชิ้นสุดท้ายที่ขาด':''}`,o:kind>=2?[{t:'ยืนข้างศิษย์พี่ เปิดโปงผู้อาวุโส',e:{fame:20,karma:6,pw:.1}},{t:'ขอให้เขาหยุด แล้วส่งเรื่องให้ทางการ',e:{karma:10}}]:[{t:'ยอมรับว่าตัวเองคือหมากของผู้อาวุโสมาตลอด',e:{int:6,fame:-6}},{t:'ตัดสัมพันธ์กับทั้งสองฝ่าย',e:{}}]};
  if(h==='demon')return{t:'🐺 หน้ากากหมาป่า',x:`${A.npc} ฝึกวิชามารจริงตั้งแต่แรก ${A.p[0]==='dog'?'แต่หมาที่คุณเลี้ยงคือหมาของเขาตอนเด็ก เขาถอดหน้ากากต่อหน้ามัน แล้ว<b>ไว้ชีวิตคุณ</b>':'และวันนี้คุณคือคนต่อไปในรายชื่อ'}`,o:A.p[0]==='dog'?[{t:'ขอให้เขาวางดาบ',e:{karma:8,fame:8}},{t:'ปล่อยเขาไปเงียบๆ',e:{karma:-2}}]:[{t:'ปะทะสุดชีวิต',e:{hp:-35,pw:.12,fame:12}},{t:'หนีไปขอความช่วยเหลือ',e:{fame:-8,hp:-10}}]};
  return{t:'🛡️ คนรอดชีวิตหนึ่งคน',x:`ความจริงคือ ${A.npc} <b>ไม่เคยเป็นจอมมาร</b> เขาตามล่าจอมมารตัวจริงมาตลอด และ "คนรอดหนึ่งคน" ในทุกสำนักคือคนที่เขาช่วยไว้ ${A.p[2]==='turn'?'คนที่ทำให้เขาต้องหนีคือคุณ':'เขายังเรียกคุณว่าน้อง'}`,o:[{t:'ร่วมมือล่าจอมมารตัวจริง',e:{pw:.15,fame:15,hp:-15}},{t:'ขอโทษสำหรับทุกอย่าง',e:{karma:5}}]}}},
{id:'sword',n:'อาวุธไร้เจ้าของ',w:['murim','xian','soul'],min:12,max:40,hid:['ancestor','demon','legend'],b:[
 {t:'🗡️ อาวุธในโคลน',x:(A,c)=>`คุณเหยียบโดนด้ามอาวุธเก่าที่จมอยู่ในโคลน พอจับขึ้นมา มันอุ่นเหมือนมีชีวิต และมีเสียงกระซิบเบาๆ ว่า "ในที่สุด…"`,o:[{t:'เก็บไว้กับตัว',k:'take',e:{pw:.04}},{t:'ฝังกลับคืน',k:'bury',e:{karma:1}}]},
 {t:'🩸 เสียงกระซิบ',x:(A)=>A.p[0]==='take'?'อาวุธเริ่มกระซิบทุกคืน มันบอกจุดอ่อนของคนรอบตัวคุณได้ถูกทุกครั้ง… และขอให้คุณ "ป้อนเลือด" มันสักหยด':'คุณฝันถึงอาวุธเล่มนั้นทุกคืน พอไปดูที่เดิม มันโผล่พ้นดินขึ้นมาเองครึ่งเล่ม',o:[{t:'ให้เลือดมันหนึ่งหยด',k:'feed',e:{pw:.08,hp:-8}},{t:'ห่อด้วยผ้ายันต์ ผนึกไว้',k:'seal'},{t:'ถามมันว่าเป็นใคร',k:'ask',e:{int:2}}]},
 {t:'⚔️ วันที่มันตื่น',x:(A)=>`กลางการต่อสู้ครั้งหนึ่ง อาวุธสั่นรุนแรงจนมือคุณชา มันอยากออกจากฝัก${A.p[1]==='seal'?' ผ้ายันต์ที่ผนึกไว้เริ่มไหม้':''}`,o:[{t:'ปล่อยให้มันสู้แทน',k:'free',e:{pw:.1}},{t:'กดมันไว้ด้วยกำลังใจ',k:'hold',e:{hp:-12,int:2}}]}],
 end:(A)=>{const h=A.f.hid,fed=A.p[1]==='feed',free=A.p[2]==='free';
  if(h==='ancestor')return{t:'👴 วิญญาณในอาวุธ',x:`วิญญาณในอาวุธคือ<b>บรรพบุรุษของคุณเอง</b> ที่ตายพร้อมคำแค้น ${A.p[1]==='ask'?'เพราะคุณถามชื่อเขา เขาจึงยอมเล่าทุกอย่าง':'เขาทดสอบคุณมาตลอด'}`,o:[{t:'รับวิชาสืบทอดของตระกูล',e:{pw:.2,fame:8}},{t:'ช่วยให้เขาไปผุดไปเกิด',e:{karma:12}}]};
  if(h==='demon')return{t:'😈 วิญญาณในอาวุธ',x:fed||free?`มันคือ<b>มารที่ถูกผนึก</b> และเลือดที่คุณให้คือกุญแจ มันยึดแขนขวาคุณไปแล้วครึ่งหนึ่ง`:`มันคือ<b>มารที่ถูกผนึก</b> แต่คุณไม่เคยยอมมัน วันนี้มันอ่อนแรงจนคุณหักมันได้`,o:fed||free?[{t:'ตัดแขนทิ้งก่อนมันยึดทั้งตัว',e:{hp:-40,pw:-.1,fame:10}},{t:'ยอมทำสัญญากับมาร',e:{pw:.3,karma:-15}}]:[{t:'หักอาวุธทิ้ง',e:{karma:8,fame:6}}]};
  return{t:'✨ ชื่อของอาวุธ',x:`ช่างตีอาวุธเฒ่าเห็นแล้วทรุดลงกราบ นี่คือ<b>อาวุธในตำนานที่หายไปพันปี</b> มันไม่มีวิญญาณ มันแค่รอคนที่${A.p[0]==='bury'?'ไม่โลภมัน':'ทนเสียงกระซิบได้'}`,o:[{t:'ใช้มันต่อไป',e:{pw:.18,fame:15}},{t:'ถวายให้ศาลบรรพชน',e:{karma:8,fame:20}}]}}},
// ---------- เซียน ----------
{id:'cauldron',n:'เตาหลอมของอาจารย์',w:['xian'],min:15,max:60,hid:['harvest','guard','test'],b:[
 {t:'🔥 ของขวัญจากอาจารย์',x:()=>'อาจารย์มอบเตาหลอมสีดำใบเล็กให้ "อย่าเปิดฝาตอนข้าไม่อยู่" ตกดึกเตาหลอมร้อนขึ้นเองทั้งที่ไม่ได้จุดไฟ',o:[{t:'ทำตามที่อาจารย์สั่ง',k:'obey'},{t:'แอบเปิดดู',k:'peek',e:{int:2}}]},
 {t:'👻 เสียงในเตา',x:(A)=>A.p[0]==='peek'?'ในเตามีเงาคนเล็กๆ นับสิบกำลังนั่งสมาธิ หนึ่งในนั้นหันมาบอกว่า "เราคือศิษย์รุ่นก่อนของเขา"':'เตาเริ่มส่งเสียงคล้ายคนท่องคัมภีร์ทุกคืน',o:[{t:'ถามอาจารย์ตรงๆ',k:'ask'},{t:'แอบค้นห้องอาจารย์',k:'spy',e:{int:3}},{t:'ทำเป็นไม่รู้',k:'quiet'}]},
 {t:'🏔️ อาจารย์ปลีกวิเวก',x:()=>'อาจารย์จะปลีกวิเวกทะลวงขั้นใหญ่ เขาเรียกคุณไปพบ "ถ้าข้าไม่ออกมาในเจ็ดวัน จงทุบเตานั่นทิ้ง"',o:[{t:'รับปาก',k:'promise'},{t:'ถามว่าทำไม',k:'why'}]}],
 end:(A)=>{const h=A.f.hid;if(h==='harvest')return{t:'🩸 ความลับของเตาหลอม',x:`อาจารย์ไม่ได้ปลีกวิเวก เขากำลัง<b>หลอมศิษย์รุ่นก่อนในเตาเป็นยาทะลวงขั้น</b> และคุณคือคนต่อไป ${A.p[1]==='spy'?'บันทึกที่คุณแอบค้นเจอทำให้คุณรู้ก่อนหนึ่งวัน':'คุณรู้ตัวตอนเตาเริ่มดูดลมหายใจคุณ'}`,o:[{t:'ทุบเตาปลดปล่อยทุกดวงวิญญาณ',e:{karma:15,fame:10,hp:A.p[1]==='spy'?-5:-30}},{t:'หนีออกจากนิกายทันที',e:{hp:-10,fame:-5}}]};
  if(h==='guard')return{t:'🛡️ ความลับของเตาหลอม',x:`ศิษย์รุ่นก่อน<b>ไม่ได้ถูกขัง</b> อาจารย์ซ่อนวิญญาณพวกเขาไว้ในเตาตอนนิกายถูกล้าง เพื่อรอวันฟื้นร่าง ${A.p[0]==='peek'?'และพวกเขาจำคนที่ไม่กลัวพวกเขาได้':''}`,o:[{t:'ช่วยอาจารย์ฟื้นร่างพวกเขา',e:{pw:.15,karma:8}},{t:'สาบานจะสืบทอดนิกายต่อ',e:{fame:15}}]};
  return{t:'📜 ความลับของเตาหลอม',x:`เตาหลอมว่างเปล่ามาตลอด เสียงทั้งหมดคือ<b>ค่ายกลทดสอบใจ</b> อาจารย์ออกจากห้องมาพร้อมรอยยิ้ม ${A.p[2]==='promise'?'"เจ้ารักษาคำพูดได้ ข้าวางใจมอบตำแหน่งให้"':'"เจ้าตั้งคำถามเป็น นั่นคือสิ่งที่ข้าอยากเห็น"'}`,o:[{t:'รับตำแหน่งศิษย์สืบทอด',e:{fame:20,pw:.1}}]}}},
// ---------- ยุคปัจจุบัน ----------
{id:'friend',n:'เพื่อนสมัยประถม',w:['mw'],min:6,max:10,hid:['boss','cop','whistle'],b:[
 {t:'🍱 เพื่อนที่ไม่มีข้าวกลางวัน',x:(A)=>`<b>${A.npc}</b> เพื่อนร่วมห้องนั่งคนเดียวตอนพักเที่ยง ไม่มีข้าวกิน`,o:[{t:'แบ่งข้าวให้ครึ่งหนึ่ง',k:'share',e:{karma:1}},{t:'ไม่ได้สนใจ',k:'pass'}]},
 {t:'🛵 เพื่อนกลุ่มใหม่',x:(A)=>`${A.npc} เริ่มเข้าไปยุ่งกับกลุ่มรุ่นพี่ที่ขับมอเตอร์ไซค์ซิ่ง มีเงินใช้เยอะผิดปกติ ${A.p[0]==='share'?'เขายังจำข้าวกล่องวันนั้นได้ และชวนคุณมาด้วย':''}`,o:[{t:'เตือนเขาตรงๆ',k:'warn'},{t:'ไปด้วยสักครั้ง',k:'join',e:{mp:.1}},{t:'บอกครู',k:'tell'}]},
 {t:'🚗 รถหรูหน้าบ้าน',ma:20,x:(A)=>`${A.age(1)} ปีต่อมา ${A.npc} ขับรถหรูมาจอดหน้าบ้านคุณ เปิดบริษัท "ที่ปรึกษาการลงทุน" มีลูกน้องเต็มไปหมด เขาเสนองานเงินเดือนสูงให้คุณ`,o:[{t:'รับงาน',k:'work',e:{mp:.3}},{t:'ปฏิเสธอย่างสุภาพ',k:'no'}]},
 {t:'🚔 ตำรวจมาเคาะประตู',x:(A)=>`ตำรวจมาถามเรื่อง ${A.npc} "คุณรู้จักเขามานานที่สุด เขาเป็นคนยังไง"`,o:[{t:'ปกป้องเขา',k:'protect'},{t:'เล่าทุกอย่างที่รู้',k:'testify'}]}],
 end:(A)=>{const h=A.f.hid,w=A.p[2]==='work';
  if(h==='boss')return{t:'💸 ตัวตนของเพื่อนเก่า',x:`${A.npc} คือ<b>หัวหน้าแก๊งแชร์ลูกโซ่</b> ที่ทำคนหมดตัวนับพัน ${w?'ชื่อคุณอยู่ในเอกสารบริษัทด้วย':'โชคดีที่คุณไม่เคยรับงานเขา'}`,o:w?[{t:'จ้างทนาย สู้คดี',e:{mp:-.5}},{t:'เป็นพยานซัดทอดเขา',e:{fame:-5,karma:3}}]:[{t:'ไปเยี่ยมเขาในเรือนจำ',e:{karma:6,cha:2}},{t:'ตัดขาด',e:{}}]};
  if(h==='cop')return{t:'🕵️ ตัวตนของเพื่อนเก่า',x:`${A.npc} คือ<b>ตำรวจนอกเครื่องแบบ</b>ที่แฝงตัวเข้าแก๊งตั้งแต่วัยรุ่น ${A.p[3]==='protect'?'คำให้การที่คุณปกป้องเขาเกือบทำให้ปฏิบัติการพัง':'คำให้การของคุณช่วยให้หลักฐานครบ'}`,o:[{t:'ฉลองด้วยข้าวกล่องเหมือนวันก่อน',e:{cha:4,karma:4}},{t:'ขอเข้าร่วมงานกับเขา',e:{fame:10,hp:-5}}]};
  return{t:'📢 ตัวตนของเพื่อนเก่า',x:`${A.npc} ขึ้นข่าวทุกช่องในฐานะ<b>ผู้เปิดโปงเครือข่ายฟอกเงินระดับชาติ</b> เขาเก็บหลักฐานมาสิบปี ${A.p[0]==='share'?'ในคลิปเขาพูดถึง "เพื่อนที่แบ่งข้าวให้ตอนป.2 ทำให้ผมยังเชื่อว่าคนดีมีอยู่"':''}`,o:[{t:'แชร์ข่าวให้กำลังใจเขา',e:{fame:5,karma:4}},{t:'ช่วยเป็นพยานอีกคน',e:{fame:15,hp:-10}}]}}},
{id:'acct',n:'บัญชีลึกลับ',w:['mw','sky'],min:13,max:30,hid:['stalker','sibling','future'],b:[
 {t:'📱 บัญชีไม่มีรูป',x:()=>'บัญชีไม่มีรูปโปรไฟล์โพสต์เรื่องชีวิตคุณได้ถูกทุกอย่าง แม้แต่เรื่องที่คุณไม่เคยบอกใคร',o:[{t:'ทักไปถามตรงๆ',k:'dm'},{t:'บล็อกแล้วเปลี่ยนรหัสทุกอย่าง',k:'block'},{t:'แจ้งความ',k:'police'}]},
 {t:'📍 โพสต์ล่วงหน้า',x:()=>'บัญชีนั้นโพสต์ว่า "พรุ่งนี้อย่าขึ้นรถสายเดิม" เป็นโพสต์แรกที่พูดถึงอนาคต',o:[{t:'เปลี่ยนเส้นทาง',k:'trust'},{t:'ขึ้นรถสายเดิมตามปกติ',k:'ignore',e:{hp:-15}}]},
 {t:'☕ นัดเจอ',x:()=>'บัญชีนั้นส่งพิกัดร้านกาแฟเล็กๆ มา "ถึงเวลาที่เราต้องคุยกัน"',o:[{t:'ไปตามนัด',k:'meet'},{t:'ส่งเพื่อนไปแทน',k:'proxy'}]}],
 end:(A)=>{const h=A.f.hid;if(h==='stalker')return{t:'😨 คนหลังบัญชี',x:`คนหลังบัญชีคือ<b>คนที่เฝ้าตามคุณมาตลอด</b> ${A.p[2]==='proxy'?'เพื่อนที่ไปแทนถ่ายรูปเขาไว้ได้':'เขานั่งรออยู่ด้วยสายตาที่ทำให้คุณขนลุก'}`,o:[{t:'แจ้งความพร้อมหลักฐาน',e:{fame:3}},{t:'ย้ายเมืองหนี',e:{mp:-.3}}]};
  if(h==='sibling')return{t:'🧬 คนหลังบัญชี',x:`คนหลังบัญชีคือ<b>พี่น้องฝาแฝดที่ถูกแยกตั้งแต่เกิด</b> เขารู้ทุกอย่างเพราะชีวิตเขาเหมือนคุณแทบทุกเรื่อง`,o:[{t:'กอดเขาแน่นๆ',e:{cha:6,karma:5}},{t:'ขอตรวจ DNA ก่อน',e:{int:3}}]};
  return{t:'⏳ คนหลังบัญชี',x:`ที่ร้านไม่มีใคร มีแต่โทรศัพท์เครื่องหนึ่ง ข้อความสุดท้ายส่งมาจากปี <b>${(new Date().getFullYear()+40)}</b> "ฉันคือ AI ที่คุณจะสร้าง ช่วยฉันด้วยการเลือกให้ถูกอีกครั้งเดียว"`,o:[{t:'ตอบกลับว่า "บอกมาเลย"',e:{int:8}},{t:'ทุบโทรศัพท์ทิ้ง',e:{karma:2}}]}}},
// ---------- ทะลุฟ้าดารา ----------
{id:'outer',n:'เด็กจากนอกกำแพง',w:['sky'],min:10,max:25,hid:['king','bridge','spy'],b:[
 {t:'🧒 เด็กลอดช่องกำแพง',x:()=>'เด็กผอมโซตาสีเหลืองอำพันลอดช่องโหว่ใต้กำแพงเข้ามา ข้างนอกมีเสียงคลื่นอสูรใกล้เข้ามา',o:[{t:'ซ่อนเด็กไว้ในห้อง',k:'hide',e:{karma:2}},{t:'ส่งให้หน่วยรักษากำแพง',k:'turn',e:{fame:3}}]},
 {t:'🧬 ยีนที่ไม่มีในฐานข้อมูล',x:(A)=>A.p[0]==='hide'?'เด็กเริ่มโตเร็วผิดปกติ บาดแผลหายในคืนเดียว ตาสีอำพันเรืองแสงตอนกลางคืน':'ข่าวลือว่าเด็กคนนั้นหนีออกจากห้องแล็บได้ ทิ้งรอยกรงเล็บไว้ทั่วผนัง',o:[{t:'สอนให้ควบคุมพลัง',k:'teach'},{t:'แอบเก็บตัวอย่างเลือดไปตรวจ',k:'test',e:{int:3}}]},
 {t:'🌊 คลื่นอสูรใหญ่',x:()=>'คลื่นอสูรใหญ่ที่สุดในรอบสิบปีพุ่งเข้าหากำแพง แต่ฝูงอสูรหยุดกึกกลางทาง เหมือนรอคำสั่งจากใครบางคน',o:[{t:'ออกไปดูหน้ากำแพง',k:'go',e:{hp:-10}},{t:'อยู่ในหลุมหลบภัย',k:'stay'}]}],
 end:(A)=>{const h=A.f.hid;if(h==='king')return{t:'👑 ตาสีอำพัน',x:`เด็กคนนั้นคือ<b>ราชาอสูรรุ่นใหม่</b> เขายืนบนหัวอสูรยักษ์ ${A.p[0]==='hide'?'มองหาคุณในฝูงคน แล้วสั่งให้ฝูงอสูรถอยกลับ':'และจำได้ว่าคุณส่งเขาให้แล็บ'}`,o:A.p[0]==='hide'?[{t:'ตะโกนเรียกชื่อเขา',e:{fame:25,karma:6}}]:[{t:'หนีไปชั้นใน',e:{hp:-20,fame:-8}},{t:'ยอมเผชิญหน้า',e:{hp:-35,pw:.1}}]};
  if(h==='bridge')return{t:'🌉 ตาสีอำพัน',x:`เด็กคนนั้นคือ<b>ลูกครึ่งคนกับอสูร</b> คนแรกที่ฝูงอสูรยอมฟัง ${A.p[1]==='teach'?'เพราะคุณสอนให้เขาคุมพลังได้ เขาจึงเลือกเป็นสะพาน':'เขายังสับสนว่าตัวเองเป็นฝ่ายไหน'}`,o:[{t:'ช่วยเจรจาสันติภาพ',e:{fame:20,karma:10}},{t:'ปกป้องเขาจากทั้งสองฝั่ง',e:{hp:-15,cha:5}}]};
  return{t:'🕵️ ตาสีอำพัน',x:`เด็กคนนั้นคือ<b>สายลับที่บริษัทกำแพงปล่อยเข้ามาทดสอบ</b> ว่าคนชั้นนอกจะซ่อนอสูรไหม ${A.p[0]==='hide'?'ชื่อคุณถูกบันทึกเป็น "เสี่ยง"':'ชื่อคุณได้ดาวทอง'}`,o:A.p[0]==='hide'?[{t:'เปิดโปงการทดลองนี้',e:{fame:12,mp:-.2}},{t:'ก้มหน้ารับโทษ',e:{mp:-.3}}]:[{t:'รับรางวัลแต่รู้สึกแย่',e:{mp:.3,karma:-4}}]}}},
// ---------- จิตวิญญาณยุทธ์ ----------
{id:'spare',n:'สัตว์วิญญาณที่ไว้ชีวิต',w:['soul'],min:8,max:20,hid:['ring','revenge','human'],b:[
 {t:'🦌 กวางวิญญาณสิบปี',x:()=>'ระหว่างล่าวงแหวน คุณจนมุมกวางวิญญาณตัวเล็ก มันน้ำตาไหลและยืนบังลูกของมันไว้',o:[{t:'ไว้ชีวิตมัน',k:'spare',e:{karma:3}},{t:'ล่าตามแผน',k:'kill',e:{pw:.06}}]},
 {t:'🌲 ป่าที่เงียบผิดปกติ',x:(A)=>`${A.age(0)} ปีต่อมา ป่าล่าวงแหวนเดิมเงียบผิดปกติ ทุกตัวหลบทางให้คุณ เหมือนมีบางอย่างคอยคุ้มครอง${A.p[0]==='kill'?'… หรือรอคุณอยู่':''}`,o:[{t:'เข้าไปลึกกว่าเดิม',k:'deep'},{t:'ถอยกลับ',k:'back'}]},
 {t:'🌕 คืนจันทร์เต็มดวง',x:()=>'คืนจันทร์เต็มดวงมีหญิงสาวผมขาวยืนรอหน้าที่พัก ดวงตาเหมือนกวางตัวนั้นทุกอย่าง',o:[{t:'เชิญเข้ามาคุย',k:'talk'},{t:'เตรียมวงแหวนพร้อมสู้',k:'guard'}]}],
 end:(A)=>{const h=A.f.hid;if(h==='ring')return{t:'💍 ของขวัญแห่งป่า',x:`นางคือ<b>สัตว์วิญญาณแสนปี</b> ${A.p[0]==='spare'?'"วันนั้นเจ้าไว้ชีวิตลูกข้า วันนี้ข้ายอมเป็นวงแหวนให้เจ้า"':'"เจ้าฆ่าคู่ของข้า… แต่ข้าเลือกให้อภัย"'}`,o:[{t:'รับวงแหวนแสนปี',e:{pw:.35,fame:20}},{t:'ปฏิเสธ ขอให้นางมีชีวิตต่อ',e:{karma:15,cha:5}}]};
  if(h==='revenge')return{t:'🩸 คืนแห่งการทวง',x:`นางคือ<b>คู่ของกวางที่${A.p[0]==='kill'?'คุณฆ่า':'คุณจนมุมจนลูกบาดเจ็บ'}</b> และนางรอคืนนี้มา ${A.age(0)} ปี`,o:A.p[2]==='guard'?[{t:'สู้ด้วยวงแหวนที่เตรียมไว้',e:{hp:-20,pw:.1}}]:[{t:'สู้ทั้งที่ไม่ได้ตั้งตัว',e:{hp:-40,pw:.08}},{t:'ขอขมาต่อหน้านาง',e:{karma:8,hp:-10}}]};
  return{t:'🌸 เพื่อนจากป่า',x:`นางแปลงร่างเป็นคนเพื่อ<b>มาเรียนรู้โลกมนุษย์</b> และเลือกคุณเป็นคนแรกที่จะไว้ใจ`,o:[{t:'พานางเข้าสถาบัน',e:{cha:6,fame:8}},{t:'ช่วยนางซ่อนตัวตน',e:{karma:6,int:3}}]}}},
// ---------- สัตว์อสูร ----------
{id:'rival',n:'คู่ปรับร่วมป่า',w:['beast'],min:2,max:20,hid:['brother','devour','mount'],b:[
 {t:'🐾 คู่แข่งแย่งเหยื่อ',x:(A)=>`สัตว์รุ่นเดียวกันตัวหนึ่ง ฉายา<b>${A.npc}</b> แย่งเหยื่อจากปากคุณ มันแข็งแรงพอๆ กับคุณ`,o:[{t:'สู้แย่งคืน',k:'fight',e:{hp:-8,pw:.04}},{t:'ปล่อยมันไป',k:'yield'}]},
 {t:'🔥 ไฟป่า',x:(A)=>`ไฟป่าลุกลาม ${A.npc} ติดอยู่ใต้ต้นไม้ล้ม มันมองคุณด้วยสายตาที่ไม่ยอมขอร้อง`,o:[{t:'ลากมันออกมา',k:'save',e:{hp:-12,karma:3}},{t:'วิ่งหนีไฟ',k:'run'}]},
 {t:'⛰️ ชิงยอดเขา',x:(A)=>`${A.age(1)} ปีผ่านไป ทั้งคุณและ ${A.npc} กลายเป็นอสูรใหญ่ ยอดเขาวิญญาณมีที่ให้จ่าฝูงได้ตัวเดียว`,o:[{t:'ท้าดวลตัวต่อตัว',k:'duel',e:{hp:-15}},{t:'เสนอแบ่งป่ากันปกครอง',k:'share'}]}],
 end:(A)=>{const h=A.f.hid,s=A.p[1]==='save';
  if(h==='brother'||(s&&A.p[2]==='share'))return{t:'🤝 ร้อยปีของคู่ปรับ',x:`${A.npc} ก้มหัวให้คุณเป็นครั้งแรก ${s?'"วันไฟป่า เจ้าลากข้าออกมา"':''} ทั้งคู่กลายเป็น<b>พี่น้องร่วมสาบานแห่งป่า</b>`,o:[{t:'ปกครองป่าร่วมกัน',e:{fame:20,pw:.1}}]};
  if(h==='devour')return{t:'🩸 ร้อยปีของคู่ปรับ',x:`การดวลจบลงด้วยการกลืนกิน ${A.p[2]==='duel'?'คุณชนะ และพลังทั้งชีวิตของมันไหลเข้าสู่คุณ':'มันหักหลังข้อตกลงแบ่งป่าแล้วจู่โจมกลางดึก'}`,o:A.p[2]==='duel'?[{t:'ดูดซับแก่นอสูรของมัน',e:{pw:.3,karma:-5}}]:[{t:'สู้กลับจนสุดแรง',e:{hp:-35,pw:.15}}]};
  return{t:'🐎 ร้อยปีของคู่ปรับ',x:`${A.npc} แพ้คุณอย่างหมดรูป มันเลือก<b>เป็นพาหนะของคุณ</b>แทนการตาย "ถ้าวันหนึ่งเจ้าแปลงเป็นคน ข้าจะพาเจ้าไปทุกที่"`,o:[{t:'รับมันเป็นพาหนะ',e:{fame:12,pw:.08}},{t:'ปล่อยมันเป็นอิสระ',e:{karma:8}}]}}},
{id:'hunter',n:'พรานผู้ไล่ล่า',w:['beast'],min:5,max:40,hid:['master','hunter','father'],b:[
 {t:'🏹 ลูกธนูเงิน',x:(A)=>`พรานหนุ่มชื่อ <b>${A.npc}</b> ยิงธนูเงินเฉียดหัวใจคุณ คุณหนีรอดมาได้ แต่ลูกธนูยังปักอยู่ที่ไหล่`,o:[{t:'เก็บลูกธนูไว้',k:'keep'},{t:'หักทิ้ง',k:'break'}]},
 {t:'🌙 พรานบาดเจ็บ',x:(A)=>`คุณเจอ ${A.npc} นอนบาดเจ็บในหุบเขา ขาติดกับดักของพรานอื่น เขาจำคุณได้จากรอยแผลที่ไหล่`,o:[{t:'กัดกับดักให้หลุด',k:'free',e:{karma:4}},{t:'ปล่อยเขาไว้อย่างนั้น',k:'leave'},{t:'แก้แค้น',k:'kill',e:{karma:-6,pw:.05}}]},
 {t:'🌫️ กลิ่นที่คุ้นเคย',x:(A)=>A.p[1]==='kill'?'กลิ่นของพรานคนนั้นยังวนอยู่ในป่า… กลิ่นของคนที่ตายไปแล้ว':`${A.npc} แก่ลงมาก เขามานั่งที่ปากถ้ำคุณทุกเย็นโดยไม่ถือธนู`,o:[{t:'ออกไปหา',k:'meet'},{t:'ซ่อนตัว',k:'hide'}]}],
 end:(A)=>{const h=A.f.hid;if(A.p[1]==='kill')return{t:'👻 ผีพราน',x:`วิญญาณ ${A.npc} ตามหลอกหลอนคุณ ${A.p[0]==='keep'?'จนคุณคืนลูกธนูเงินไว้บนหลุมของเขา':'เพราะคุณหักธนูของเขาทิ้ง'}`,o:[{t:'สวดส่งวิญญาณ',e:{karma:6}},{t:'กลืนวิญญาณเขา',e:{pw:.12,karma:-10}}]};
  if(h==='master'||A.p[1]==='free')return{t:'🧙 พรานคนนั้น',x:`${A.npc} บอกความลับว่าเขาคือ<b>ผู้ฝึกตนที่ปลอมเป็นพราน</b> ตามหาสัตว์ที่มีใจคน ${A.p[1]==='free'?'และคุณคือตัวแรกที่ช่วยเขา':''} "ถ้าวันหนึ่งเจ้าแปลงเป็นคน มาเป็นศิษย์ข้า"`,o:[{t:'รับปาก',e:{int:6,pw:.12}},{t:'ขอเป็นสัตว์อิสระ',e:{karma:4}}]};
  return{t:'🧬 พรานคนนั้น',x:`${A.npc} ร้องไห้ตอนเห็นรอยแผลที่ไหล่คุณชัดๆ "แผลแบบนี้… แม่ของเจ้าก็มี ข้าคือคนที่ยิงนางเมื่อร้อยปีก่อน"`,o:[{t:'ให้อภัย',e:{karma:12}},{t:'ไล่เขาไปให้พ้น',e:{fame:5}}]}}},
// ---------- สัตว์ที่แปลงเป็นคนแล้ว ----------
{id:'secret',n:'ความลับร่างเดิม',w:['murim','xian','beastHuman'],need:()=>!!(S&&S.beastMode&&S.beastMode.human),min:0,max:9999,hid:['expose','founder','ally'],b:[
 {t:'👃 ผู้อาวุโสจมูกไว',x:(A)=>`ผู้อาวุโส <b>${A.npc}</b> ได้กลิ่นเลือดอสูรจากตัวคุณ "เจ้าไม่ใช่คนธรรมดาใช่ไหม"`,o:[{t:'ปฏิเสธหน้าตาย',k:'deny'},{t:'ยอมรับความจริง',k:'admit'},{t:'ข่มขู่กลับ',k:'threat',e:{karma:-3}}]},
 {t:'🌕 คืนพระจันทร์สีเลือด',x:()=>'คืนพระจันทร์สีเลือด ร่างคุณเริ่มกลับเป็นสัตว์ครึ่งหนึ่ง เขาและหางโผล่ออกมาให้ศิษย์ร่วมรุ่นคนหนึ่งเห็น',o:[{t:'ขอให้เขาเก็บเป็นความลับ',k:'beg'},{t:'ลบความทรงจำเขา',k:'wipe',e:{karma:-4,int:2}}]},
 {t:'📜 บันทึกเจ้าสำนักรุ่นแรก',x:()=>'ในหอคัมภีร์ต้องห้าม คุณเจอบันทึกของผู้ก่อตั้งที่เขียนว่า "ข้าเกิดเป็นจิ้งจอกในป่าตะวันออก…"',o:[{t:'อ่านต่อจนจบ',k:'read',e:{int:4}},{t:'เผาทิ้งไม่ให้ใครเห็น',k:'burn'}]}],
 end:(A)=>{const h=A.f.hid;if(h==='founder'||A.p[2]==='read')return{t:'🦊 ผู้ก่อตั้งเป็นสัตว์',x:`ความจริงคือ<b>ผู้ก่อตั้งสำนักก็เคยเป็นสัตว์</b> และทิ้งกฎลับไว้ว่า "ผู้สืบทอดที่แท้ต้องมีเลือดป่า" ${A.npc} ยิ้ม "ข้ารอเจ้ามานาน"`,o:[{t:'รับตำแหน่งผู้สืบทอดลับ',e:{fame:20,pw:.15}}]};
  if(h==='expose'&&A.p[1]!=='wipe')return{t:'🔥 ความลับแตก',x:`ศิษย์คนนั้นปากโป้ง ทั้งสำนักรู้ว่าคุณเคยเป็นสัตว์ ${A.p[0]==='admit'?'แต่ผู้อาวุโสที่คุณยอมเล่าความจริงให้ฟังยืนขวางฝูงชนไว้':'และไม่มีใครยืนข้างคุณ'}`,o:A.p[0]==='admit'?[{t:'อยู่ต่อด้วยความจริง',e:{fame:-5,karma:8}}]:[{t:'หนีกลับป่า',e:{fame:-15,hp:-15}},{t:'สู้ฝ่าออกไป',e:{hp:-30,pw:.08}}]};
  return{t:'🤝 คนที่รู้ความลับ',x:`${A.npc} กลายเป็น<b>คนเดียวที่ปกป้องความลับคุณ</b> ${A.p[0]==='threat'?'ทั้งที่คุณเคยขู่เขา':'เพราะวันแรกคุณไม่ทำร้ายเขา'}`,o:[{t:'สาบานเป็นพี่น้อง',e:{cha:5,fame:6}}]}}}
];
// ---------- ตัวจัดตาราง ----------
function lifeGap(){const L=+(S&&S.lifespan)||80;return Math.max(3,Math.min(80,Math.round(L/14)))}
function arcInit(){if(!S||S._arcs)return;const w=W();const hum=!!(S.beastMode&&S.beastMode.human);
 const ok=ARCS.filter(a=>(a.w==='*'||a.w.includes(w)||(hum&&a.w.includes('beastHuman')))&&(!a.need||a.need()));
 const pri=ok.filter(a=>a.w!=='*'),uni=ok.filter(a=>a.w==='*');const pick=[];const sh=x=>x.slice().sort(()=>Math.random()-.5);
 if(hum){const s=ok.find(a=>a.id==='secret');if(s)pick.push(s)}sh(pri).forEach(a=>{if(pick.length<2&&!pick.includes(a))pick.push(a)});sh(uni).forEach(a=>{if(pick.length<2)pick.push(a)});
 const g=lifeGap();S._arcs=pick.map(a=>{const nm=NAMES[w]||NAMES.murim;return{id:a.id,i:0,nx:Math.max((S.age|0)+1,rnd(a.min,Math.min(a.max,a.min+g*2))),p:[],pt:[],ag:[],f:{hid:rp(a.hid)},npc:rp(nm)}});
 if(S._ro==null)S._ro=rnd(-1,2)}
// ชีวิตยาว (เซียน/สัตว์/ข้ามโลก): เส้นเรื่องจบหมดแล้ว → เปิดเส้นใหม่ที่ยังไม่เคยเล่น (สูงสุด 4 เส้นต่อชีวิต)
function arcMore(){if(!S._arcs.every(a=>a.done)||S._arcs.length>=4)return;const w=W();const hum=!!(S.beastMode&&S.beastMode.human);const used=new Set(S._arcs.map(a=>a.id));
 const ok=ARCS.filter(a=>!used.has(a.id)&&(a.w==='*'||a.w.includes(w)||(hum&&a.w.includes('beastHuman')))&&(!a.need||a.need()));if(!ok.length)return;const a=rp(ok);const g=lifeGap();
 S._arcs.push({id:a.id,i:0,nx:(S.age|0)+rnd(2,Math.max(3,g)),p:[],pt:[],ag:[],f:{hid:rp(a.hid)},npc:rp(NAMES[w]||NAMES.murim)})}
function ctx(){return WN[W()]||WN.murim}
function arcStep(){if(!S||!S.alive||!S._arcs)return;try{if(choice._cur||modalOpen)return}catch(e){}
 for(const A of S._arcs){if(A.done||S.age<A.nx)continue;const a=ARCS.find(x=>x.id===A.id);if(!a){A.done=1;continue}
  if(a.w&&a.w!=='*'&&Array.isArray(a.w)&&!a.w.includes(W())){A.done=1;continue}
  if(a.max&&a.max<=15&&A.i<=1&&(S.age|0)>a.max+12){A.done=1;continue}
  A.age=i=>Math.max(1,(S.age|0)-(A.ag[i]||S.age));const c=ctx();let b,last=false;
  if(A.i<a.b.length)b=a.b[A.i];else{b=a.end(A,c);last=true}
  if(b&&b.ma&&(S.age|0)<b.ma){A.nx=b.ma+rnd(0,2);continue}
  const x=typeof b.x==='function'?b.x(A,c):b.x;const tot=a.b.length+1;
  const opts=(b.o||[{t:'…'}]).map((o,oi)=>({t:o.t,s:o.s||hint(o.e),_origin:A.pt[A.i-1]||'',_noEcho:true,f(){const fx=eff(o.e);const t=o.t;A.p[A.i]=o.k||('e'+oi);A.pt[A.i]=t;A.ag[A.i]=S.age|0;
   if(last){A.done=1;log(`🧵 <b>${a.n}</b> · ตอนจบ: ${E(t)}${fx}`,'myth',true)}else{log(`🧵 ${a.n} · ตอน ${A.i+1}/${tot}: ${E(t)}${fx}`,'epic');A.i++;const g=lifeGap();A.nx=(S.age|0)+rnd(Math.max(2,Math.round(g*.6)),Math.round(g*1.4))}}}));
  delete A.age;
  // ตอนเดิมเคยขึ้นแล้วแต่ถูกระบบอื่นปิดไปโดยไม่ได้เลือก → ให้ชะตาเลือกแทน ไม่ขึ้นซ้ำ
  if(A.sh===A.i+(last?100:0)){const oi=Math.floor(Math.random()*opts.length);log(`🎲 ${a.n}: ชะตาเลือกแทนคุณ「${E(opts[oi].t)}」`,'sum');opts[oi].f();return}
  A.sh=A.i+(last?100:0);
  choice(`🧵 ${b.t}`,reason({pa:A.ag[A.i-1],prev:A.pt[A.i-1]})+`<span class="tag2">เส้นเรื่อง: ${a.n} · ตอน ${Math.min(A.i+1,tot)}/${tot}${last?' · ตอนจบ':''}</span><br>${x.replace(/\{law\}/g,c.law)}`,opts.map(o=>Object.assign(o,{t:String(o.t).replace(/\{law\}/g,c.law)})));
  A.nx=(S.age|0)+1;return}}
// =====================================================================
// 2) เหตุการณ์ซ้ำ → ภาคต่อ · 3) ปิดผลบางเรื่อง + ผลย้อนหลัง
// =====================================================================
const NOSEQ=/^🧵|📝|ด่านที่|สำนักต่างๆ เปิดรับศิษย์|ศิษย์พี่จากต่างสำนัก|โอกาสสุดท้ายก่อนเป็นผู้ใหญ่|ภารกิจประจำวัน|สอบ|บทสอน|มินิเกม|ทายผล|^🌌|ก้าวพ้น|ทิ้งอะไรไว้|ข้างกายมาทั้งชีวิต|สร้างมากับมือ|รออยู่หน้าประตู|Before the Gate|Ascendant|Leave Behind|Beside You|Sect You Built|Shadow at the Gate|Steps of Light|^🍃|^🔁|^🎲|^✉️|ช่วงเวลาเงียบ|Quiet Moment|Someone Who Remembers|Debt Not Yet|No One Expects/;
H.filter('choice','story-seq',a=>{let {title,text,opts}=a;try{if(S&&Array.isArray(opts)&&opts.length){const key=scope()+'|'+norm(title).replace(/^[^\wก-๙]+/,'').slice(0,40);S._sq=S._sq||{};const rec=S._sq[key];
  if(!NOSEQ.test(strip(title))){
   if(rec&&rec.a!==(S.age|0)){const n=rec.n+1;title=`${title} <span class="tag2">ครั้งที่ ${n}</span>`;
    text=`<div class="tag2" style="margin-bottom:6px">🔁 ${(S.age|0)-rec.a} ปีก่อนคุณเคยเจอเรื่องนี้ และเลือก「${E(rec.p||'?')}」</div>`+text;
    opts=opts.map(o=>norm(o.t)===norm(rec.p)?{...o,t:o.t+' <span class="tag2">↩ ครั้งก่อนเลือกทางนี้</span>'}:o)}
   opts=opts.map(o=>{const of=o.f;return Object.assign({},o,{f(){try{const r=S._sq[key]||{n:0};r.n=(r.n||0)+1;r.a=S.age|0;r.p=strip(o.t).replace(/↩ ครั้งก่อนเลือกทางนี้/,'').trim().slice(0,50);S._sq[key]=r;const ks=Object.keys(S._sq);if(ks.length>300)delete S._sq[ks[0]]}catch(e){}return of.apply(this,arguments)}})})}}}catch(e){console.error('story seq',e)}
  return {title,text,opts}});
// ยิ่งเจอบ่อย ยิ่งเว้นห่าง (เฉพาะกองเหตุการณ์สุ่มหลัก)
if(typeof randomEvent==='function'){const _r=randomEvent;randomEvent=function(){const before=S&&S.evCd?Object.assign({},S.evCd):null;const r=_r.apply(this,arguments);try{if(before&&S&&S.evCd){S._evn=S._evn||{};for(const k in S.evCd){if(S.evCd[k]!==before[k]&&S.evCd[k]===S.age){const n=S._evn[k]=(S._evn[k]||0)+1;if(n>=2)S.evCd[k]=S.age+Math.min(25,4*(n-1))}}}}catch(e){}return r}}
// Effects and callbacks use the current life only. Store plain data, never DOM or callbacks.
const traceWorld=()=>{
 const m=S.mw;
 if(S.beastMode&&!S.beastMode.human)return 'beast';
 if(m)return m.fan?'fan':m.fog?'fog':m.sky?'sky':m.isle?'isle':m.mlg?'mlg':'mw';
 return S.xt?'god':S.ch==='soul'?'soul':S.xian?'xian':'murim'
};
function scope(){
 let sub='';try{if(S.mw&&window._wld?.wOf)sub=window._wld.wOf(S.mw)||''}catch{}
 return [traceWorld(),S.ch||'normal',S.world?.k||'',sub].join('/')
}
const clean=v=>strip(v).replace(/\s+/g,' ').trim().slice(0,90);
const names={hp:'พลังชีวิต',maxHp:'พลังชีวิตสูงสุด',money:'เงิน',power:'พลัง',int:'ปัญญา',cha:'เสน่ห์',fame:'ชื่อเสียง',karma:'กรรม',happy:'ความสุข',happiness:'ความสุข',luck:'โชค',rep:'ชื่อเสียง',stress:'ความเครียด',qi:'ปราณ',cult:'การบ่มเพาะ',lifespan:'อายุขัย',health:'สุขภาพ',energy:'แรงกาย',hunger:'ความหิว',san:'สติ',mp:'เงิน',pw:'พลัง'};
function values(){
 const out={};
 for(const [prefix,obj] of [['',S],['mw',S.mw],['sv',S.sv],['beast',S.beastMode],['fan',S.mw?.fan],['fog',S.mw?.fog],['sky',S.mw?.sky]]){
  if(!obj)continue;
  for(const k of Object.keys(names))if(k!=='mp'&&k!=='pw'&&Number.isFinite(obj[k]))out[prefix+'.'+k]=obj[k]
 }
 return out
}
const signed=n=>(n>0?'+':'')+n.toLocaleString('th-TH',{maximumFractionDigits:3});
function changes(b,a){
 const list=[];
 for(const key in b){
  const d=a[key]-b[key],label=names[key.split('.')[1]];
  if(!Number.isFinite(d)||Math.abs(d)<.0005)continue;
  const txt=label+' '+signed(d);
  if(!list.includes(txt))list.push(txt)
 }
 return list
}
function hint(e){
 return Object.entries(e||{}).filter(([k,v])=>names[k]&&v&&Number.isFinite(v)&&(Number.isFinite(S[k==='pw'?'power':k==='mp'?'money':k])||k==='mp'&&Number.isFinite(S.mw?.money))).map(([k,v])=>{
  if(k==='pw'||k==='mp')return names[k]+(v>0?'เพิ่ม':'ลด');
  if(k==='hp'&&v<0)return 'พลังชีวิตลดไม่เกิน '+Math.abs(v);
  return names[k]+' '+signed(v)
 }).join(' · ')
}
const traceState=()=>S.choicesV1||(S.choicesV1={past:[],due:[],last:-99});
function reason(ctx){
 if(!ctx?.prev||ctx.pa==null)return '';
 return '<div class="inkCause">จากตอนอายุ '+(ctx.pa|0)+' ปี · '+E(clean(ctx.prev))+'</div>'
}
function summary(x){
 return '<b>'+E(x.pick)+'</b>'+(x.diff.length?'<div>'+E(x.diff.join(' · '))+'</div>':'')+(x.bond?'<div>'+E(x.bond)+'</div>':'')+(x.next?'<div>มีเรื่องต่อเนื่อง · เร็วสุดอายุ '+x.next+' ปี</div>':'')
}
function note(c,o,b,before,age,world,life){
 if(S!==life||!S)return;
 const diff=changes(b,values()),st=traceState(),q=(S.edq||[]).filter(z=>!before.has(z));
 const row={a:age,t:clean(c.title),pick:clean(o.t),diff,bond:o._bond||'',next:q.length?Math.min(...q.map(z=>z.at)):0,src:o._origin||'',w:world};
 if(!row.pick||(!diff.length&&!row.next&&!row.bond&&c.opts.length<2))return;
 st.past.unshift(row);st.past.length=Math.min(36,st.past.length);
 const announce=()=>{if(diff.length||row.next||row.bond)addFeed('ev','<div class="inkResult">'+summary(row)+'</div>','decisionReceipt')};
 if(!S.alive||world!==scope()||row.next||o._noEcho||o._origin||age-st.last<(S.ch==='short'?4:9)||st.due.length>=3||c.opts.length<2)return announce();
 // Only schedule a consequence supported by a measured change.
 const now=values(),d=k=>(now['.'+k]-b['.'+k])||0;
 const key=d('karma')<=-3?'repair':d('karma')>=3?'kind':d('hp')<=-8?'hurt':d('fame')>=6?'renown':'';
 if(key){row.next=age+(S.ch==='short'?1:3);st.due.push({key,a:age,at:row.next,w:world,t:row.t,p:row.pick});st.last=age}
 announce()
}
// Bind before filters that delay an action. A blocked tap never invokes this callback.
H.filter('choice','decision-receipt',a=>{
 if(!a||!Array.isArray(a.opts)||!S||!S.alive)return a;
 const life=S;
 const opts=a.opts.map(o=>{
  if(!o||typeof o.f!=='function'||o._traced)return o;
  const orig=o.f;
  return {...o,_traced:true,f(){
   let b,queue,age,world;
   try{b=values();queue=new Set(S.edq||[]);age=S.age|0;world=scope()}catch{}
   const ret=orig.apply(this,arguments);
   try{if(queue&&world)note(a,o,b,queue,age,world,life)}catch(err){console.warn('choice history',err)}
   return ret
  }}
 });
 return {...a,opts}
},{p:-10000});
const afterLines={
 kind:['สิ่งที่ให้ไป','เมื่อพบโอกาสช่วยอีกครั้ง คุณจะยอมเสียเวลาให้เรื่องเดิมไหม?', ['แบ่งแรงไปช่วยอีกครั้ง',{hp:-4,karma:3,cha:1}],['เก็บแรงไว้ ทบทวนสิ่งที่ได้เรียนรู้',{int:1}]],
 repair:['เรื่องที่ยังติดใจ','ผลจากวันนั้นยังค้างอยู่ในใจ คุณจะรับผิดชอบอย่างไร?', ['ยอมเสียหน้าเพื่อแก้ไข',{fame:-3,karma:4}],['รักษาชื่อเสียงตัวเอง',{fame:2,karma:-1}]],
 hurt:['จำความเจ็บครั้งนั้นได้','เมื่อต้องออกแรงอีกครั้ง คุณนึกถึงวันที่เสียพลังชีวิตไปมาก', ['ใช้เวลาพักฟื้น',{hp:6}],['ฝึกต่อทั้งที่เหนื่อย',{hp:-3,int:2}]],
 renown:['ชื่อเสียงที่ตามมา','เมื่อมีคนจำคุณได้มากขึ้น การขยับตัวแต่ละครั้งก็มีคนจับตา', ['ใช้ชื่อเสียงเปิดทาง',{cha:2,fame:-2}],['ยอมเหนื่อยเพื่อรักษาชื่อ',{hp:-4,fame:4}]]
};
function echoStep(){
 if(!S||!S.alive||modalOpen||choice._cur||S.edf?.r20_in||S.edq?.some(x=>x.at<=S.age&&(!x.scope||x.scope===scope())))return;
 // Older saves have no effect snapshot. Recall the past without inventing an outcome.
 if(Array.isArray(S._echo)){
  const i=S._echo.findIndex(x=>x&&x.at<=S.age);
  if(i>=0){const old=S._echo.splice(i,1)[0];addFeed('ev',reason({prev:old.p,pa:old.a})+E(clean(old.t)),'sum')}
 }
 const st=S.choicesV1,q=st?.due;if(!q)return;
 const x=q.find(r=>r.w===scope()&&r.at<=S.age);
 if(!x||!afterLines[x.key]||x.seen===S.age)return;
 const [t,body,...options]=afterLines[x.key];
 const usable=options.filter(([,e])=>Object.keys(e).every(k=>Number.isFinite(S[k]))&&(!e.hp||e.hp>0||S.hp>-e.hp));
 if(usable.length<2)return;
 x.seen=S.age;
 const life=S;
 choice(t,reason({prev:x.p,pa:x.a})+'<b>'+E(x.t)+'</b><br>'+body,usable.map(([label,e])=>{
  if(e.hp>0&&Number.isFinite(S.maxHp))e={...e,hp:Math.max(0,Math.min(e.hp,S.maxHp-S.hp))};
  if(!e.hp&&x.key==='hurt')e={int:1};
  return {t:label,s:hint(e),_noEcho:true,_origin:x.p,f(){
   const i=q.indexOf(x);if(i<0||S!==life||scope()!==x.w)return;
   q.splice(i,1);log(E(label)+eff(e),'sum')
  }}
 }))
}
const impactStyle=document.createElement('style');
impactStyle.textContent=`
.inkCause,.inkResult,.inkPast{overflow-wrap:anywhere;white-space:normal;line-height:1.55;text-align:left}
.inkCause,.inkResult{padding:5px 10px;border-inline-start:3px solid #bf9246;background:rgba(185,144,71,.10);font-size:.91em;margin:4px 0}
.inkPast{font-size:14px;border:1px solid #ac915464;border-radius:10px;margin:10px 0;padding:0 12px;color:inherit}
.inkPast summary{cursor:pointer;padding:12px 0;font-weight:700}
.inkPast article{padding:9px 0;border-top:1px solid #9b907a52}
.inkPast small{opacity:.85;display:block}
.inkPast>div{max-height:40svh;overflow-y:auto;overscroll-behavior:contain}
`;document.head.append(impactStyle);
const journal=document.getElementById('modal');
function historyPanel(){
 if(!S||!journal||journal.dataset.k!=='me'||journal.querySelector('.inkPast'))return;
 const anchor=journal.querySelector('.meHero');if(!anchor)return;
 const rows=S.choicesV1?.past||[];
 const d=document.createElement('details');d.className='inkPast';
 d.innerHTML='<summary>รอยการตัดสินใจ'+(rows.length?' · '+rows.length:'')+'</summary><div>'+(rows.length?rows.map(x=>'<article><small>อายุ '+(x.a|0)+' ปี · '+E(x.t)+'</small>'+(x.src?'<small>ต่อจาก '+E(x.src)+'</small>':'')+summary(x)+'</article>').join(''):'เรื่องที่เลือกและผลที่เกิดขึ้นจะบันทึกไว้ที่นี่')+'</div>';
 anchor.after(d)
}
if(journal)new MutationObserver(historyPanel).observe(journal,{childList:true,subtree:true});
window._storyImpact={scope,reason,hint,values,echoStep};


// =====================================================================
// 5) บรรทัดกิจวัตรซ้ำทุกปี → ไม่ขึ้นซ้ำ (แสดงใหม่ทุก ~4 ปี)
// =====================================================================
const RKEY=[[/เควสง่ายแค่นี้ยังทำไม่ได้/,'nag',6],[/ฝึกกายทั้งปี/,'body',6],[/ปีนี้ ตั้งใจเรียน/,'study',5],[/ทหารใหม่.*ขึ้นกำแพง/,'recruit',8]];
const ROUT=[/สรุปปี/,/ฝึกกายทั้งปี/,/ปีนี้ ตั้งใจเรียน/,/รับจ้างรายวันทั่วไป/,/ค่าครองชีพทั้งปี/,/ใช้ชีวิตตามฐานะ/,/รายได้จากโฆษณา/,/สรุปแผนปี/,/พอร์ตลงทุนปีนี้/,/ส่งงานอัตโนมัติ/,/ทั้งปีได้ราว/,/📌 เควส「/];
const css=document.createElement('style');css.textContent=`#feed .bub.rt{font-size:12px;opacity:.72;padding-top:5px!important;padding-bottom:5px!important}`;document.head.appendChild(css);
H.filter('feed','story-routine',a=>{const {type,html,cls}=a;try{if(S&&type!=='year'){const p=strip(html);
  const met=p.match(/อุกกาบาต.*?อีก\s*([\d,]+)\s*ปี|อีก\s*([\d,]+)\s*ปี.*อุกกาบาต/);if(met){const n=+(String(met[1]||met[2]).replace(/,/g,''));if(!(n<=3||n===5||n===10||n%25===0))return null}
  const sp=RKEY.find(x=>x[0].test(p));const rt=!!sp||ROUT.some(r=>r.test(p))||cls==='sum';if(rt){const k=sp?sp[1]:norm(p).slice(0,44),gap=sp?sp[2]:4;S._fd=S._fd||{};const l=S._fd[k];if(l!=null&&S.age-l<gap&&S.age>=l)return null;S._fd[k]=S.age|0;const ks=Object.keys(S._fd);if(ks.length>250)delete S._fd[ks[0]];
   setTimeout(()=>{try{const f=document.getElementById('feed');const e=f&&f.lastElementChild;if(e&&e.classList.contains('bub')&&strip(e.innerHTML).slice(0,20)===p.slice(0,20))e.classList.add('rt')}catch(e){}},0)}}}catch(e){}return a});
// =====================================================================
// ติดตั้ง: เริ่มชีวิต → สุ่มเส้นเรื่อง · ทุกปี → เดินเส้นเรื่อง + ผลย้อนหลัง
// =====================================================================
H.on('year','story-arcs',()=>{if(!S._arcs)arcInit();else arcMore();echoStep();setTimeout(arcStep,350)});
// ตัวเลือกอื่นเพิ่งจบ → ถ้ามีเส้นเรื่องถึงคิว ให้เล่นต่อทันที (ไม่อดเพราะปีนั้นมีเหตุการณ์อื่น)
H.on('picked','story-arcs-next',()=>{setTimeout(()=>{try{if(S&&S.alive&&S._arcs&&!choice._cur&&!modalOpen)arcStep()}catch(e){}},450)});
window._story={ARCS,arcInit,arcStep,W,eff,WN,NAMES,rnd,rp,strip,E};
// ตัวอ่านเหตุการณ์จากข้อมูล (แผนอัปเกรดขั้น 1)
try{setTimeout(()=>{try{wLoad('evd')}catch(e){}},500)}catch(e){}
try{wReady('story')}catch(e){}
})();
