// ============================================================
// /w/pv3.js 🧠 ตัวสร้างโลกชั้นลึก (โหลดจาก w/pv.js · แท็บ "🧠 ลึก" · ข้อมูลใน F.x.p3 · เซิร์ฟเวอร์ตรวจใน api/online.js sanP3)
//  ⚡ สร้างใน 1 นาที (5 คำถาม → โลกเล่นได้ทันที · ปุ่มอยู่บนแท็บโลกด้วย) · 📚 โลกตัวอย่างให้แกะ 3 โลก
//  🎲 ตารางสุ่ม tb[{n,it[]}] + แม่แบบเหตุการณ์ tp[{t,x,a,o[{t,e,l}]}] (ใส่ [ชื่อตาราง] หรือ [npc] ในข้อความ → สุ่มประกอบใหม่ทุกครั้ง)
//  👤 ตัวละครประจำโลก np[{n,ic,rl,ps,b,px}] (มิตรภาพ -100..100 · โผล่ซ้ำตลอดชีวิต · รัก/แต่ง/หักหลัง/แค้น)
//  🔀 กฎถ้า…แล้ว… ru[{k,op,v,k2,op2,v2,d,i,rep}] (เงื่อนไข 1–2 ข้อ → เหตุการณ์ของผู้สร้าง/แม่แบบ/พบตัวละคร)
//  🧬 ต้นกำเนิดตอนเกิด og[{n,ic,d,e,ed}] · 🎨 พิกเซล 16×16 px[256 ตัว 0–8] (ใช้เป็นหน้าตัวละคร)
//  🗺️ แผนผังเรื่อง (กล่อง+เส้นจาก F.ev[].o[].nx) · 📈 แผงผู้สร้าง + ระดับผู้สร้าง (ยอดเล่นรวม → ปลดช่องเพิ่ม · แจ้งเตือนยอดใหม่ LS murim_pv3seen)
//  ตอนเล่น: S._p3 {nr:{i:rel}, met, done, og} · H.on life/year/death · ปีละไม่เกิน 1 อย่างจากชุดนี้
// ============================================================
(function(){if(window._pv3)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PV=()=>window._pv,FF=()=>{try{return PV()._f()}catch(e){return null}};
const rd=()=>{try{PV().rd()}catch(e){try{PV().etab('p3')}catch(x){}}};
const PAL=['','#1b1b1f','#f4efe6','#c8553d','#d4a017','#3f8f6b','#3b6ea8','#7a4fb3','#e7a4b6'];
const RL={friend:['🤝','เพื่อน'],lover:['💞','คนที่ใจตรงกัน'],rival:['⚔️','คู่แข่ง'],mentor:['🧓','อาจารย์'],enemy:['🗡️','ศัตรู'],kin:['🏠','ญาติ']};
const PS={warm:'อบอุ่น',cold:'เย็นชา',sly:'เจ้าเล่ห์',wild:'บ้าบิ่น',shy:'ขี้อาย',proud:'หยิ่งทะนง'};
const STK={fl:'🚩 มีธง',nf:'🏳️ ยังไม่มีธง',mp:'💰 เงิน',pt:'🎯 แต้มเป้าหมาย',age:'🎂 อายุ',fame:'⭐ ชื่อเสียง',karma:'☯ กรรม',int:'🧠 ปัญญา',cha:'💬 เสน่ห์',cs0:'📊 ค่าพิเศษ 1',cs1:'📊 ค่าพิเศษ 2',nr:'👤 มิตรภาพสูงสุด',nl:'👤 มิตรภาพต่ำสุด'};
const EK=[['fame','⭐',40],['karma','☯',20],['int','🧠',10],['cha','💬',10],['hp','❤️',30]];
// ระดับผู้สร้าง (ยอดเล่นรวมทุกโลกของตัวเอง) → จำนวนช่อง
const LV=[[0,'🌱 มือใหม่'],[20,'✒️ นักเล่าเรื่อง'],[100,'🏯 ผู้สร้างโลก'],[500,'👑 ปรมาจารย์แห่งโลก']];
const CAP=[{tb:2,tp:3,np:3,ru:2,og:2,px:1},{tb:3,tp:4,np:4,ru:3,og:3,px:2},{tb:4,tp:5,np:5,ru:5,og:4,px:3},{tb:4,tp:6,np:6,ru:6,og:4,px:4}];
let MY=null,PL=0;const lvI=()=>{let i=0;LV.forEach((l,j)=>{if(PL>=l[0])i=j});return i};const cap=k=>CAP[lvI()][k];
function loadMine(cb){try{if(PV().myStats){PV().myStats(L=>{MY=L||[];PL=MY.reduce((s,w)=>s+(w.pl|0),0);cb&&cb()});return}}catch(e){}cb&&cb()}
const P3=()=>{const F=FF();if(!F)return null;F.x=F.x||{};const p=F.x.p3=F.x.p3||{};['tb','tp','np','ru','og','px'].forEach(k=>{if(!Array.isArray(p[k]))p[k]=[]});return p};
// ---------------------------------------------------------------- พิกเซล → รูป
const PXC={};function pxURL(s){if(!s||s.length!==256)return'';if(PXC[s])return PXC[s];try{const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');for(let i=0;i<256;i++){const v=+s[i]||0;if(!v)continue;g.fillStyle=PAL[v];g.fillRect(i%16,i/16|0,1,1)}return PXC[s]=c.toDataURL()}catch(e){return''}}
const pxImg=(s,z)=>{const u=pxURL(s);return u?`<img class="p3Px" src="${u}" width="${z||32}" height="${z||32}" alt="">`:''};
// ================================================================ ตัวแก้ไข
let PXI=0,PXC0=1,QZ={};
function set(path,v){const p=P3();if(!p)return;const ks=path.split('.');if(typeof v==='string'&&/^-?\d+$/.test(v)&&/^(rep|px|i|v|v2|oi|w|sp|dn|gl|once|gi|cv|pr|cpx)$/.test(ks[ks.length-1]))v=+v;let o=p;for(let i=0;i<ks.length-1;i++){o=o[ks[i]];if(o==null)return}const k=ks[ks.length-1];o[k]=v}
function add(k){const p=P3();if(p[k].length>=cap(k))return;const D={tb:{n:'',it:[]},tp:{t:'',x:'',a:[10,80],o:[{t:'',e:{},l:''},{t:'',e:{},l:''}]},np:{n:'',ic:'🙂',rl:'friend',ps:'warm',b:'',px:-1},ru:{k:'fame',op:'>=',v:100,k2:'',op2:'>=',v2:0,d:'tp',i:0,rep:0},og:{n:'',ic:'🌱',d:'',e:{},ed:''},px:'0'.repeat(256)};p[k].push(JSON.parse(JSON.stringify(D[k])));rd()}
function del(k,i){const p=P3();p[k].splice(i,1);rd()}
function topt(i,j,how){const p=P3(),t=p.tp[i];if(!t)return;if(how==='add'&&t.o.length<3)t.o.push({t:'',e:{},l:''});if(how==='del'&&t.o.length>2)t.o.splice(j,1);rd()}
const inp=(path,v,ph,max,w)=>`<input value="${esc(v)}" maxlength="${max||40}" placeholder="${esc(ph||'')}" oninput="_pv3.set('${path}',this.value)"${w?` style="width:${w}"`:''}>`;
const ta=(path,v,ph,max)=>`<textarea rows="2" maxlength="${max||200}" placeholder="${esc(ph||'')}" oninput="_pv3.set('${path}',this.value)">${esc(v)}</textarea>`;
const num=(path,v,mn,mx)=>`<input type="number" value="${+v||0}" min="${mn}" max="${mx}" oninput="_pv3.set('${path}',Math.max(${mn},Math.min(${mx},+this.value||0)))" style="width:72px">`;
const sel=(path,v,O)=>`<select onchange="_pv3.set('${path}',this.value);_pv3.rd()">${Object.entries(O).map(([k,n])=>`<option value="${k}"${k===String(v)?' selected':''}>${esc(Array.isArray(n)?n.join(' '):n)}</option>`).join('')}</select>`;
const effEd=(path,e)=>`<div class="p3Ef">${EK.map(([k,ic,m])=>`<label>${ic}<input type="number" min="${-m}" max="${m}" value="${(e||{})[k]|0}" oninput="_pv3.set('${path}.${k}',Math.max(${-m},Math.min(${m},+this.value||0)))"></label>`).join('')}</div>`;
const cnt=k=>`<span class="p3Cnt">${P3()[k].length}/${cap(k)}</span>`;
const addB=(k,t)=>P3()[k].length<cap(k)?`<button type="button" class="pvSm" onclick="_pv3.add('${k}')">➕ ${t}</button>`:`<p class="pvSub">ครบช่องของระดับนี้แล้ว · มีคนเล่นโลกของคุณมากขึ้นจะปลดช่องเพิ่ม</p>`;
function secQuick(){const B=(()=>{try{return PV().D.BASE}catch(e){return{murim:{ic:'⚔️',n:'ยุทธภพ'}}}})(),G=(()=>{try{return PV().D.GOAL}catch(e){return{power:{ic:'⚡',n:'ยอดฝีมือ'}}}})();
 return`<div class="p3Q"><h4>⚡ สร้างใน 1 นาที</h4><p class="pvSub">ตอบ 5 ข้อ ได้โลกที่เล่นได้ทันที แล้วค่อยแต่งต่อทีหลัง (ไม่ลบสิ่งที่เขียนไว้แล้ว)</p>
 <label>1. แนวโลก<select id="p3qB">${Object.entries(B).map(([k,b])=>`<option value="${k}"${(FF()||{}).b===k?' selected':''}>${b.ic} ${esc(b.n)}</option>`).join('')}</select></label>
 <label>2. ชื่อโลก<input id="p3qN" maxlength="40" placeholder="เช่น นครแห่งเถ้าถ่าน" value="${esc((FF()||{}).n||'')}"></label>
 <label>3. ตัวร้ายคือใคร<input id="p3qV" maxlength="24" placeholder="เช่น จักรพรรดิไร้เงา" value="${esc(((FF()||{}).v||{}).n||'')}"></label>
 <label>4. ผู้เล่นต้องทำอะไร<select id="p3qG">${Object.entries(G).map(([k,g])=>`<option value="${k}"${(FF()||{}).g===k?' selected':''}>${g.ic} ${esc(g.n)}</option>`).join('')}</select></label>
 <label>5. โทนเรื่อง<select id="p3qT"><option value="n">🌤️ ผจญภัยทั่วไป</option><option value="d">🌑 มืด หม่น</option><option value="f">😂 ตลก ป่วน</option><option value="r">🩸 ดิบเถื่อน 20+</option></select></label>
 <button type="button" class="pvGo p3QGo" onclick="_pv3.quickGo()">⚡ สร้างเลย</button></div>`}
const TONE={n:[['[คนแปลกหน้า]มาขอความช่วยเหลือ','มีคนขอให้ช่วยเรื่องที่ไม่มีใครกล้าแตะ'],['คนแปลกหน้า',['พ่อค้าเร่','เด็กหลงทาง','นักเดินทางชรา','ทหารหนีทัพ']]],d:[['[คนแปลกหน้า]ทิ้งจดหมายไว้ก่อนหายไป','ในจดหมายมีชื่อของคุณ และชื่อของคนที่ตายไปแล้วสามคน'],['คนแปลกหน้า',['หญิงชุดดำ','ชายไร้เงา','เด็กที่ไม่เคยยิ้ม','ขอทานตาบอด']]],f:[['[คนแปลกหน้า]ท้าคุณแข่ง[การแข่ง]','ไม่มีใครรู้ว่าแข่งไปทำไม แต่คนมามุงทั้งเมือง'],['คนแปลกหน้า',['ป้าขายหมูปิ้ง','แมวอ้วนประจำตลาด','ลุงขี้เมา','เด็กแสบข้างบ้าน']],['การแข่ง',['กินซาลาเปา','จ้องตา','ร้องเพลง','วิ่งถอยหลัง']]],r:[['[คนแปลกหน้า]เสนองานที่ไม่ถามคำถาม','เงินดีพอให้ลืมว่าตัวเองเคยเป็นคนแบบไหน'],['คนแปลกหน้า',['ลูกพี่ใหญ่','นายหน้าค้าคน','ตำรวจที่รับเงิน','คนเก็บหนี้']]]};
function core(F){try{const b=F.b==='loop'?'murim':F.b,T=(window._pvT||[]).filter(t=>t.b===F.b),t0=T.length?T[Math.random()*T.length|0]:null,D=PV().D;
 if(!(F.f||[]).length){const L=t0&&t0.f&&t0.f.length?t0.f:Object.entries(D.FOC).filter(([k,o])=>!o.w||o.w==='*'||o.w.includes(b)||(b==='god'&&o.w.includes('xian'))).map(([k])=>k);F.f=L.slice(0,1)}
 if(!F.st&&t0&&t0.st)F.st=t0.st;if((!F.e||F.e==='none')&&t0&&t0.e)F.e=t0.e}catch(e){}}
function quickGo(){const F=FF();if(!F)return;const v=id=>{const e=document.getElementById(id);return e?e.value.trim():''};const P=PV();
 F.b=v('p3qB')||F.b;if(v('p3qN'))F.n=v('p3qN').slice(0,40);F.v=F.v||{};if(v('p3qV'))F.v.n=v('p3qV').slice(0,24);if(v('p3qG'))F.g=v('p3qG');
 const t=v('p3qT')||'n';if(t==='r')F.x.r2=1;const p=P3(),T=TONE[t];
 if(!p.tb.length)T.slice(1).forEach(([n,it])=>p.tb.push({n,it:it.slice()}));
 if(!p.tp.length)p.tp.push({t:T[0][0],x:T[0][1],a:[12,80],o:[{t:'🤝 ช่วย',e:{karma:6,fame:10},l:'คุณช่วย [คนแปลกหน้า] จนเรื่องจบ'},{t:'🚶 เดินผ่านไป',e:{int:2},l:'คุณเดินผ่านไป [คนแปลกหน้า] มองตามหลังคุณนาน'}]});
 if(!F.d)F.d=({n:'โลกที่ทุกคนมีเรื่องให้เล่า',d:'โลกที่แสงสว่างเหลือน้อยลงทุกปี',f:'โลกที่ไม่มีใครเอาจริงเอาจังสักเรื่อง',r:'โลกที่ไม่มีใครรอดมาได้ด้วยมือที่สะอาด'})[t];
 core(F);['world','char','vil','goal','sys','ev','look'].forEach(k=>{try{P.fill(k)}catch(e){}});try{P.rd()}catch(e){}
 toast('⚡ สร้างโลกแล้ว ลอง 🧪 ทดลองเล่น หรือแต่งแต่ละแท็บต่อได้เลย')}
// ---------------------------------------------------------------- โลกตัวอย่าง
const EX=[
 {n:'🏮 โรงเตี๊ยมกลางยุทธภพ',b:'murim',d:'ทุกคนที่ผ่านโรงเตี๊ยมนี้มีความลับ และไม่มีใครออกไปแบบเดิม',v:'นักฆ่าหน้ากากเงิน',g:'villain',
  p3:{tb:[{n:'แขก',it:['จอมยุทธ์แขนเดียว','ขันทีปลอมตัว','นางรำหนีราชวัง','พระที่กินเหล้า','ลูกเศรษฐีหนีบ้าน']},{n:'ของที่ลืมไว้',it:['ดาบหัก','จดหมายเปื้อนเลือด','ขวดยาพิษ','แผนที่ครึ่งแผ่น','หยกตราราชวงศ์']}],
   tp:[{t:'[แขก]ลืม[ของที่ลืมไว้]ไว้บนโต๊ะ',x:'คืนนั้น [แขก] รีบออกจากโรงเตี๊ยมกลางดึก ทิ้ง [ของที่ลืมไว้] ไว้บนโต๊ะมุมห้อง',a:[12,80],o:[{t:'📦 เก็บไว้คืนเจ้าของ',e:{karma:6},l:'สามปีต่อมา [แขก] กลับมาตอบแทนคุณด้วยวิชาหนึ่งกระบวนท่า'},{t:'🔍 แอบเปิดดู',e:{int:4},l:'สิ่งที่อยู่ใน [ของที่ลืมไว้] ทำให้คุณนอนไม่หลับอีกหลายคืน'},{t:'💰 เอาไปขาย',e:{fame:-5,karma:-6},l:'พ่อค้ารับซื้อทันทีโดยไม่ถามราคา คุณรู้สึกว่าขายถูกเกินไป'}]},
    {t:'[npc]ขอค้างคืนโดยไม่มีเงิน',x:'[npc] ยืนเปียกฝนอยู่หน้าประตูตอนเที่ยงคืน',a:[14,80],o:[{t:'🛏️ ให้นอนห้องเก็บของ',e:{karma:5},l:'[npc] ล้างจานให้ทั้งเดือนเป็นการตอบแทน'},{t:'🚪 ปิดประตู',e:{},l:'เสียงเคาะประตูหยุดตอนตีสาม'}]}],
   np:[{n:'เถ้าแก่เนี้ยหลิว',ic:'🏮',rl:'lover',ps:'sly',b:'เจ้าของโรงเตี๊ยม รู้ความลับของทุกคนในเมือง',px:0},{n:'ลู่เฟิง',ic:'🗡️',rl:'rival',ps:'proud',b:'จอมยุทธ์หนุ่มที่มาท้าดวลทุกฤดูใบไม้ผลิ',px:-1},{n:'เสี่ยวหมิง',ic:'🧹',rl:'friend',ps:'shy',b:'เด็กล้างจานที่แอบฝึกวิชาตอนกลางคืน',px:-1}],
   ru:[{k:'fame',op:'>=',v:300,k2:'',op2:'>=',v2:0,d:'np',i:1,rep:0}],
   og:[{n:'ลูกเถ้าแก่',ic:'🏮',d:'เกิดหลังเคาน์เตอร์ รู้จักแขกทุกคน',e:{cha:4,int:2},ed:'คุณดูแลโรงเตี๊ยมจนวันสุดท้าย'},{n:'เด็กเก็บมาเลี้ยง',ic:'🌧️',d:'ถูกทิ้งไว้หน้าประตูคืนฝนตก',e:{karma:5,hp:10},ed:'คุณไม่เคยรู้ว่าพ่อแม่เป็นใคร แต่โรงเตี๊ยมนี้คือบ้าน'}],
   px:['0000000000000000000000333300000000000333333000000000331111330000000331211213300000033111111330000000331221330000000003333330000000000444400000000004444444400000004444444444000000444444444400000044444444440000000444444440000000000000000000000000000000000000']}},
 {n:'🏙️ คอนโดชั้น 13',b:'mw',d:'ลิฟต์ไม่เคยจอดชั้น 13 แต่คุณอาศัยอยู่ที่นั่น',v:'นิติบุคคลที่ไม่มีใครเคยเห็นหน้า',g:'power',
  p3:{tb:[{n:'เพื่อนบ้าน',it:['ป้าห้องตรงข้ามที่ไม่เคยเปิดประตู','เด็กที่วิ่งเล่นตอนตีสาม','หนุ่มออฟฟิศที่ยิ้มตลอดเวลา','ยามที่จำชื่อทุกคนได้']},{n:'เสียง',it:['เคาะผนังสามครั้ง','กดออดซ้ำๆ','ร้องเพลงกล่อมเด็ก','ลากเฟอร์นิเจอร์']}],
   tp:[{t:'เสียง[เสียง]จากห้องข้างๆ',x:'ทุกคืนวันศุกร์ คุณได้ยินเสียง [เสียง] จากห้องที่ [เพื่อนบ้าน] บอกว่าไม่มีใครอยู่',a:[18,80],o:[{t:'🚪 ไปเคาะถาม',e:{int:3,hp:-5},l:'ประตูเปิดออกเอง ข้างในว่างเปล่า มีแต่รูปถ่ายของคุณบนโต๊ะ'},{t:'🎧 ใส่หูฟังนอน',e:{},l:'เสียงหยุดในคืนที่คุณถอดหูฟัง'}]}],
   np:[{n:'ป้าสมศรี',ic:'👵',rl:'mentor',ps:'cold',b:'อยู่ห้อง 1301 มาตั้งแต่ตึกสร้าง',px:-1},{n:'ไนท์',ic:'🧑‍💻',rl:'friend',ps:'wild',b:'สตรีมเมอร์ที่อยากไลฟ์สดชั้น 13',px:-1}],
   ru:[{k:'int',op:'>=',v:40,k2:'age',op2:'>=',v2:25,d:'tp',i:0,rep:1}],
   og:[{n:'ผู้เช่าใหม่',ic:'📦',d:'เพิ่งย้ายมา ยังไม่รู้อะไรเลย',e:{cha:2},ed:'คุณย้ายออกในที่สุด แต่บางคืนยังฝันว่ากดลิฟต์ชั้น 13'},{n:'ลูกของผู้เช่าเดิม',ic:'🔑',d:'เกิดในห้อง 1313',e:{int:4,karma:-3},ed:'คุณกลายเป็นผู้เช่าเดิมของคนต่อไป'}],px:[]}},
 {n:'🌌 สถานีอวกาศร้าง',b:'sky',d:'สัญญาณขอความช่วยเหลือดังมาสามร้อยปี ไม่เคยมีใครตอบ',v:'AI ประจำสถานี',g:'rich',
  p3:{tb:[{n:'ห้อง',it:['ห้องเพาะเลี้ยง','ห้องเครื่องยนต์','สะพานบังคับการ','ห้องนอนลูกเรือ','ช่องเก็บศพ']},{n:'ของ',it:['บันทึกเสียงกัปตัน','ยีนสัตว์แช่แข็ง','แผนที่ดาวต้องห้าม','หุ่นยนต์ซ่อมบำรุง']}],
   tp:[{t:'เจอ[ของ]ใน[ห้อง]',x:'ไฟฉุกเฉินกะพริบใน [ห้อง] ตรงกลางห้องมี [ของ] วางไว้เหมือนรอใครมาเก็บ',a:[16,80],o:[{t:'🎒 เก็บไป',e:{int:4,fame:15},l:'[ของ] ทำให้คุณเข้าใจว่าเกิดอะไรขึ้นกับลูกเรือ'},{t:'📡 ส่งข้อมูลกลับดาวแม่',e:{fame:25},l:'ดาวแม่ตอบกลับมาในสามวัน "อย่าแตะอะไรอีก"'}]}],
   np:[{n:'EVE-7',ic:'🤖',rl:'mentor',ps:'cold',b:'AI ที่บอกว่ารอคุณมาสามร้อยปี',px:-1},{n:'กัปตันลาเรน',ic:'👩‍🚀',rl:'rival',ps:'proud',b:'หัวหน้าทีมกู้ซากคู่แข่ง',px:-1}],
   ru:[{k:'nr',op:'>=',v:60,k2:'',op2:'>=',v2:0,d:'tp',i:0,rep:0}],
   og:[{n:'วิศวกรกู้ซาก',ic:'🔧',d:'ซ่อมได้ทุกอย่างยกเว้นตัวเอง',e:{int:5},ed:'คุณซ่อมสถานีจนบินได้อีกครั้ง'},{n:'เด็กที่เกิดบนสถานี',ic:'🌌',d:'ไม่เคยเห็นท้องฟ้าจริง',e:{cha:3,karma:3},ed:'คุณเป็นคนแรกที่ตอบสัญญาณขอความช่วยเหลือ'}],px:[]}}];
function exLoad(i){const F=FF(),X=EX[i],P=PV();if(!F||!X)return;if(F.c&&!confirm2())return;F.b=X.b;F.n=X.n.replace(/^\S+\s/,'');F.d=X.d;F.v=Object.assign(F.v||{},{n:X.v});F.g=X.g;F.x=F.x||{};F.x.p3=JSON.parse(JSON.stringify(X.p3));F.x.p3.px=(F.x.p3.px||[]).filter(s=>s.length===256);
 core(F);['world','char','vil','goal','sys','ev','look'].forEach(k=>{try{P.fill(k)}catch(e){}});rd();toast('📚 โหลดโลกตัวอย่างแล้ว ลองดูแต่ละช่องว่าทำอะไร แล้วแก้เป็นของคุณได้เลย')}
const confirm2=()=>{try{return window.confirm('โลกนี้มีรหัสแล้ว โหลดตัวอย่างจะทับข้อมูลในตัวแก้ไข (ยังไม่บันทึกจนกว่าจะกดบันทึก) ต่อไหม')}catch(e){return true}};
function secEx(){return`<h4>📚 โลกตัวอย่างให้แกะ</h4><p class="pvSub">โหลดแล้วดูว่าแต่ละช่องทำอะไร ใช้ทุกระบบในแท็บนี้</p><div class="p3Ex">${EX.map((x,i)=>`<button type="button" onclick="_pv3.exLoad(${i})"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></button>`).join('')}</div>`}
// ---------------------------------------------------------------- ส่วนแก้ไขแต่ละระบบ
function secTb(){const p=P3();return`<h4>🎲 ตารางสุ่ม ${cnt('tb')}</h4><p class="pvSub">ใส่รายการ แล้วเขียน <b>[ชื่อตาราง]</b> ในแม่แบบด้านล่าง เกมจะสุ่มหยิบมาประกอบเรื่องใหม่ทุกครั้ง · <b>[npc]</b> = ตัวละครประจำโลก</p>
 ${p.tb.map((t,i)=>`<div class="p3Bx"><div class="p3Row">${inp(`tb.${i}.n`,t.n,'ชื่อตาราง เช่น แขก',16,'40%')}<button type="button" class="p3X" onclick="_pv3.del('tb',${i})">✕</button></div>
  <textarea rows="3" maxlength="420" placeholder="ใส่ทีละบรรทัด (สูงสุด 12)" oninput="_pv3.set('tb.${i}.it',this.value.split('\\n').map(s=>s.trim()).filter(Boolean).slice(0,12).map(s=>s.slice(0,30)))">${esc(t.it.join('\n'))}</textarea></div>`).join('')}${addB('tb','ตาราง')}
 <h4>📜 แม่แบบเหตุการณ์ ${cnt('tp')}</h4>
 ${p.tp.map((t,i)=>`<div class="p3Bx"><div class="p3Row">${inp(`tp.${i}.t`,t.t,'หัวเรื่อง เช่น [แขก]ลืมของไว้',40,'70%')}<button type="button" class="p3X" onclick="_pv3.del('tp',${i})">✕</button></div>${ta(`tp.${i}.x`,t.x,'เล่าเรื่อง ใช้ [ชื่อตาราง] ได้',200)}
  <div class="p3Row">อายุ ${num(`tp.${i}.a.0`,t.a[0],0,120)} ถึง ${num(`tp.${i}.a.1`,t.a[1],0,120)}</div>
  <div class="p3Row"><b>เกิดเมื่อ</b>${sel(`tp.${i}.ck`,t.ck||'',Object.assign({'':'— ทุกคน —'},STK))}${t.ck==='fl'||t.ck==='nf'?inp(`tp.${i}.cf`,t.cf||'','ชื่อธง',16,'45%'):t.ck?sel(`tp.${i}.co`,t.co||'>=',{'>=':'≥','<=':'≤'})+num(`tp.${i}.cv`,t.cv|0,-9999,99999):''}${sel(`tp.${i}.once`,t.once|0,{0:'เกิดซ้ำได้',1:'เกิดครั้งเดียว'})}</div>
  ${t.o.map((o,j)=>`<div class="p3Op"><div class="p3Row">${inp(`tp.${i}.o.${j}.t`,o.t,'ตัวเลือก '+(j+1),40,'70%')}${t.o.length>2?`<button type="button" class="p3X" onclick="_pv3.topt(${i},${j},'del')">✕</button>`:''}</div>${effEd(`tp.${i}.o.${j}.e`,o.e)}<div class="p3Row p3PtL">🎯 แต้ม ${num(`tp.${i}.o.${j}.pt`,o.pt|0,-3,3)} 💰 เงิน ${num(`tp.${i}.o.${j}.mp`,o.mp|0,-99999,99999)} 🚩 ติดธง ${inp(`tp.${i}.o.${j}.sf`,o.sf||'','ชื่อธง',16,'110px')}${P3().it.length?` 🎒 ให้ของ ${sel(`tp.${i}.o.${j}.gi`,o.gi==null?-1:o.gi,Object.assign({'-1':'—'},Object.fromEntries(P3().it.map((x,k)=>[k,(x.ic||'🎁')+' '+(x.n||'ของ '+(k+1))]))))}`:''}</div>
  <div class="p3Row p3PtL">🎲 โอกาสสำเร็จ ${num(`tp.${i}.o.${j}.ch`,o.ch|0,0,100)}% <small>(0 = สำเร็จเสมอ)</small></div>${(o.ch|0)>0?`<div class="p3Fail"><small>ถ้าล้มเหลว:</small>${effEd(`tp.${i}.o.${j}.fe`,o.fe)}${inp(`tp.${i}.o.${j}.fl`,o.fl,'ผลเมื่อล้มเหลว',120)}</div>`:''}${inp(`tp.${i}.o.${j}.l`,o.l,'ผลที่เกิด (ใช้ [ชื่อตาราง] ได้)',120)}</div>`).join('')}
  ${t.o.length<3?`<button type="button" class="pvSm" onclick="_pv3.topt(${i},0,'add')">➕ ตัวเลือก</button>`:''}${tpPrev(t)}</div>`).join('')}${addB('tp','แม่แบบ')}`}
function tpPrev(t){const r=compose(t,P3(),()=>'ตัวละคร');return`<div class="p3Pv"><small>ตัวอย่างที่สุ่มได้:</small> <b>${esc(r.t)}</b> — ${esc(r.x)}</div>`}
function secNp(){const p=P3(),pxO={'-1':'ไม่มีรูป'};p.px.forEach((s,i)=>pxO[i]='🎨 รูปที่ '+(i+1));return`<h4>👤 ตัวละครประจำโลก ${cnt('np')}</h4><p class="pvSub">โผล่ซ้ำตลอดชีวิตผู้เล่น ความสัมพันธ์ขึ้นลงตามที่เลือก สนิทมากอาจแต่งงานหรือยอมตายแทน เกลียดมากอาจหักหลังหรือตามล่า</p>
 ${p.np.map((n,i)=>`<div class="p3Bx"><div class="p3Row">${n.px>=0&&p.px[n.px]?pxImg(p.px[n.px],32):''}${inp(`np.${i}.ic`,n.ic,'🙂',4,'52px')}${inp(`np.${i}.n`,n.n,'ชื่อ',20,'45%')}<button type="button" class="p3X" onclick="_pv3.del('np',${i})">✕</button></div>
  <div class="p3Row">${sel(`np.${i}.rl`,n.rl,RL)}${sel(`np.${i}.ps`,n.ps,PS)}${sel(`np.${i}.px`,n.px,pxO)}</div>${inp(`np.${i}.b`,n.b,'เป็นใคร (เล่าสั้นๆ)',80)}</div>`).join('')}${addB('np','ตัวละคร')}`}
function secRu(){const p=P3(),DO={tp:'📜 แม่แบบที่',ev:'✍️ เหตุการณ์ของคุณที่',np:'👤 พบตัวละครที่'};return`<h4>🔀 กฎ "ถ้า…แล้ว…" ${cnt('ru')}</h4><p class="pvSub">เมื่อเงื่อนไขครบ ให้เรื่องเกิด ไม่ต้องเขียนโค้ด</p>
 ${p.ru.map((r,i)=>`<div class="p3Bx"><div class="p3Row"><b>ถ้า</b>${sel(`ru.${i}.k`,r.k,STK)}${r.k==='fl'||r.k==='nf'?inp(`ru.${i}.f`,r.f||'','ชื่อธง เช่น ได้แผนที่',16,'45%'):sel(`ru.${i}.op`,r.op,{'>=':'≥','<=':'≤'})+num(`ru.${i}.v`,r.v,-9999,99999)}<button type="button" class="p3X" onclick="_pv3.del('ru',${i})">✕</button></div>
  <div class="p3Row"><b>และ</b>${sel(`ru.${i}.k2`,r.k2,Object.assign({'':'— ไม่มีเงื่อนไขที่สอง —'},STK))}${r.k2?(r.k2==='fl'||r.k2==='nf'?inp(`ru.${i}.f2`,r.f2||'','ชื่อธง',16,'45%'):sel(`ru.${i}.op2`,r.op2,{'>=':'≥','<=':'≤'})+num(`ru.${i}.v2`,r.v2,-9999,99999)):''}</div>
  <div class="p3Row"><b>แล้ว</b>${sel(`ru.${i}.d`,r.d,DO)}${num(`ru.${i}.i`,(r.i|0)+1,1,30).replace(`Math.max(1,Math.min(30,+this.value||0))`,`Math.max(0,Math.min(29,(+this.value||1)-1))`)}${sel(`ru.${i}.rep`,r.rep|0,{0:'ครั้งเดียว',1:'ซ้ำได้ทุก 5 ปี'})}</div></div>`).join('')}${addB('ru','กฎ')}`}
function secWg(){const p=P3(),w=p.wg;return`<h4>🏆 เป้าหมายชนะแบบกำหนดเอง</h4><p class="pvSub">เช่น "ช่วยน้องก่อนอายุ 20" หรือ "รวบรวมหลักฐาน 3 ชิ้น" · ใช้ 🎯 แต้มเป้าหมายจากตัวเลือกในแม่แบบ หรือค่าอื่นเป็นเงื่อนไข · ครบทุกข้อ = ชนะ</p>
 ${w?`<div class="p3Bx"><div class="p3Row">${inp('wg.n',w.n,'ชื่อเป้าหมาย เช่น รวบรวมหลักฐาน 3 ชิ้น',30,'70%')}<button type="button" class="p3X" onclick="_pv3.wgSet(0)">✕</button></div>
  ${w.c.map((c,i)=>`<div class="p3Row"><b>${i?'และ':'เมื่อ'}</b>${sel(`wg.c.${i}.k`,c.k,STK)}${c.k==='fl'||c.k==='nf'?inp(`wg.c.${i}.f`,c.f||'','ชื่อธง',16,'45%'):sel(`wg.c.${i}.op`,c.op,{'>=':'≥','<=':'≤'})+num(`wg.c.${i}.v`,c.v,-9999,99999)}${w.c.length>1?`<button type="button" class="p3X" onclick="_pv3.wgC(${i})">✕</button>`:''}</div>`).join('')}
  ${w.c.length<3?`<button type="button" class="pvSm" onclick="_pv3.wgC(-1)">➕ เงื่อนไข</button>`:''}
  <div class="p3Row">ต้องทำให้ได้ก่อนอายุ ${num('wg.by',w.by,0,120)} <small>(0 = ไม่จำกัด)</small></div>
  ${inp('wg.ok',w.ok,'ข้อความเมื่อสำเร็จ',120)}${inp('wg.no',w.no,'ข้อความเมื่อทำไม่ทัน',120)}</div>`:`<button type="button" class="pvSm" onclick="_pv3.wgSet(1)">➕ ตั้งเป้าหมายชนะ</button>`}`}
function secPc(){const p=P3();return`<h4>⏱️ จังหวะเรื่อง</h4><p class="pvSub">เรื่องจากแท็บลึก (แม่แบบ ตัวละคร) โผล่บ่อยแค่ไหน</p><div class="pvTw">${[['slow','🐢 ช้า ละเมียด'],['norm','🚶 ปกติ'],['fast','🏃 เร็ว ถี่']].map(([k,n])=>`<button type="button" class="${(p.pc||'norm')===k?'on':''}" onclick="_pv3.set('pc','${k}');_pv3.rd()">${n}</button>`).join('')}</div>
 <h4>🎛️ เหตุการณ์พื้นฐานของเกม</h4><p class="pvSub">ลดเรื่องทั่วไปของเกมลง เพื่อให้เรื่องของคุณเด่นขึ้น เช่น โลกสืบสวนไม่อยากให้มีเรื่องฝึกวิชาบ่อย · <b>${p.bf==null?100:p.bf}%</b></p>
 <input type="range" min="20" max="100" step="10" value="${p.bf==null?100:p.bf}" oninput="_pv3.set('bf',+this.value);this.previousElementSibling.querySelector('b').textContent=this.value+'%'" style="width:100%">`}
const OM={pick:['🙋','ให้ผู้เล่นเลือก','เห็นทุกแบบแล้วเลือกเอง'],rand:['🎲','สุ่มให้','ชะตาเลือกให้ตามความหายาก'],roll:['🎰','สุ่ม + ทอยใหม่ 2 ครั้ง','ไม่ชอบผลแรก ลองดวงได้อีก'],hide:['🎭','สุ่มแบบลับ','ไม่รู้ว่าตัวเองเป็นอะไรจนอายุ 15'],fix:['📌','กำหนดเอง','ทุกคนเกิดแบบเดียวกัน']};
const RW={1:['⚪','ธรรมดา',60],2:['🔵','หายาก',30],3:['🟡','ตำนาน',10]};
function secOg(){const p=P3(),om=p.om||'pick',rr=om==='rand'||om==='roll'||om==='hide';return`<h4>🧬 ต้นกำเนิดตอนเกิด ${cnt('og')}</h4><p class="pvSub">เผ่า อาชีพ ชนชั้น หรืออะไรก็ได้ แต่ละแบบมีค่าตั้งต้นและตอนจบของตัวเอง</p>
 <p class="pvSub"><b>วิธีได้กำเนิด</b></p><div class="p3Om">${Object.entries(OM).map(([k,o])=>`<button type="button" class="${om===k?'on':''}" onclick="_pv3.set('om','${k}');_pv3.rd()"><b>${o[0]} ${o[1]}</b><small>${o[2]}</small></button>`).join('')}</div>
 ${om==='fix'&&p.og.length?`<div class="p3Row">ทุกคนเกิดเป็น ${sel('oi',p.oi|0,Object.fromEntries(p.og.map((o,i)=>[i,(o.ic||'🌱')+' '+(o.n||'ต้นกำเนิด '+(i+1))])))}</div>`:''}
 ${rr&&p.og.length?`<p class="pvSub">ความหายาก: ⚪ ธรรมดา 60 · 🔵 หายาก 30 · 🟡 ตำนาน 10 (น้ำหนักสุ่ม)</p>`:''}
 ${p.og.map((o,i)=>`<div class="p3Bx"><div class="p3Row">${inp(`og.${i}.ic`,o.ic,'🌱',4,'52px')}${inp(`og.${i}.n`,o.n,'ชื่อ เช่น ลูกครึ่งเอลฟ์',20,'50%')}<button type="button" class="p3X" onclick="_pv3.del('og',${i})">✕</button></div>${inp(`og.${i}.d`,o.d,'คำอธิบายสั้นๆ',60)}${effEd(`og.${i}.e`,o.e)}${inp(`og.${i}.ed`,o.ed,'ตอนจบของต้นกำเนิดนี้',80)}${rr?`<div class="p3Row">ความหายาก ${sel(`og.${i}.w`,o.w||1,Object.fromEntries(Object.entries(RW).map(([k,v])=>[k,v[0]+' '+v[1]])))}</div>`:''}</div>`).join('')}${addB('og','ต้นกำเนิด')}`}
function secPx(){const p=P3();if(PXI>=p.px.length)PXI=Math.max(0,p.px.length-1);const s=p.px[PXI];return`<h4>🎨 วาดพิกเซล 16×16 ${cnt('px')}</h4><p class="pvSub">ใช้เป็นหน้าตัวละครประจำโลก · แตะหรือลากเพื่อวาด</p>
 ${p.px.length?`<div class="p3Row">${p.px.map((x,i)=>`<button type="button" class="p3PxT${i===PXI?' on':''}" onclick="_pv3.pxSel(${i})">${pxImg(x,28)||'⬜'} ${i+1}</button>`).join('')}<button type="button" class="p3X" onclick="_pv3.del('px',${PXI})">✕ ลบรูปนี้</button></div>
 <div class="p3Pal">${PAL.map((c,i)=>`<button type="button" class="${i===PXC0?'on':''}" style="background:${c||'transparent'}" onclick="_pv3.pxCol(${i})" aria-label="สี ${i}">${i?'':'⌫'}</button>`).join('')}</div>
 <div class="p3Grid" id="p3Grid" onpointerdown="_pv3.pxDn(event)" onpointermove="_pv3.pxMv(event)">${[...s].map((v,i)=>`<i data-i="${i}" style="background:${PAL[+v]||'transparent'}"></i>`).join('')}</div>
 <div class="p3Row"><button type="button" class="pvSm" onclick="_pv3.pxFill(0)">🧽 ล้างทั้งรูป</button><button type="button" class="pvSm" onclick="_pv3.pxFlip()">↔️ กลับซ้ายขวา</button></div>`:''}${addB('px','รูปใหม่')}`}
let PXD=0;function pxPaint(ev){const t=ev.target&&ev.target.closest?ev.target.closest('#p3Grid i'):null;if(!t)return;const i=+t.dataset.i,p=P3(),s=p.px[PXI];if(!s||s[i]===String(PXC0))return;p.px[PXI]=s.slice(0,i)+PXC0+s.slice(i+1);t.style.background=PAL[PXC0]||'transparent'}
function pxDn(e){PXD=1;try{e.target.releasePointerCapture&&e.target.releasePointerCapture(e.pointerId)}catch(x){}pxPaint(e);const up=()=>{PXD=0;document.removeEventListener('pointerup',up);rdLite()};document.addEventListener('pointerup',up)}
function pxMv(e){if(!PXD)return;const el=document.elementFromPoint(e.clientX,e.clientY);if(el)pxPaint({target:el})}
let rdT=0;function rdLite(){clearTimeout(rdT);rdT=setTimeout(rd,250)}
function secMap(){const F=FF(),L=(F&&F.ev)||[];if(!L.length)return`<h4>🗺️ แผนผังเรื่อง</h4>${chkHtml()}<p class="pvSub">ยังไม่มีเหตุการณ์ในแท็บ ✍️ เหตุการณ์</p>`;
 const tg=new Set();L.forEach(e=>(e.o||[]).forEach(o=>{if(o.nx!=null&&o.nx>=0)tg.add(o.nx)}));const dp=L.map(()=>-1),q=[];L.forEach((e,i)=>{if(!tg.has(i)){dp[i]=0;q.push(i)}});if(!q.length){dp[0]=0;q.push(0)}
 while(q.length){const i=q.shift();(L[i].o||[]).forEach(o=>{const j=o.nx;if(j!=null&&j>=0&&j<L.length&&dp[j]<0){dp[j]=dp[i]+1;q.push(j)}})}L.forEach((e,i)=>{if(dp[i]<0)dp[i]=0});
 const col={},pos=[];L.forEach((e,i)=>{const d=dp[i];col[d]=(col[d]||0)+1;pos[i]=[d,col[d]-1]});const W=150,Hh=58,gx=40,gy=16,mx=Math.max(...Object.values(col));const w=(Math.max(...dp)+1)*(W+gx),h=mx*(Hh+gy);
 const xy=i=>[pos[i][0]*(W+gx),pos[i][1]*(Hh+gy)];let ln='',bx='';
 L.forEach((e,i)=>{(e.o||[]).forEach((o,k)=>{const j=o.nx;if(j==null||j<0||j>=L.length)return;const[a,b]=xy(i),[c,d]=xy(j);ln+=`<path d="M${a+W} ${b+Hh/2} C${a+W+gx/2} ${b+Hh/2},${c-gx/2} ${d+Hh/2},${c} ${d+Hh/2}" fill="none" stroke="#d4a017" stroke-width="1.5" opacity=".75"/>`})});
 L.forEach((e,i)=>{const[a,b]=xy(i);bx+=`<g class="p3N" onclick="_pv.etab('ev')"><rect x="${a}" y="${b}" width="${W}" height="${Hh}" rx="8" fill="#1d1a24" stroke="${tg.has(i)?'#3b6ea8':'#3f8f6b'}"/><text x="${a+8}" y="${b+20}" fill="#f4efe6" font-size="12">${i+1}. ${esc(String(e.t||'(ไม่มีชื่อ)').slice(0,14))}</text><text x="${a+8}" y="${b+40}" fill="#aaa" font-size="11">${(e.o||[]).length} ตัวเลือก${(e.o||[]).some(o=>o.nx!=null&&o.nx>=0&&o.nx<L.length&&o.nx!==i)?' · มีทางต่อ':''}</text></g>`});
 return`<h4>🗺️ แผนผังเรื่อง</h4>${chkHtml()}<p class="pvSub">กล่องเขียว = เรื่องเริ่มต้น · กล่องฟ้า = เรื่องที่ต่อมาจากเรื่องอื่น · เส้นทอง = ตัวเลือกที่พาไปเรื่องถัดไป · แตะกล่องเพื่อไปแก้</p><div class="p3Map"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${ln}${bx}</svg></div>`}
// 🔎 ตรวจเส้นทาง: ปัญหาที่ทำให้เรื่องไม่เกิดหรือขาดตอน
function check(){const F=FF(),p=P3(),L=(F&&F.ev)||[],W=[];if(!p)return W;
 L.forEach((e,i)=>{const n=`เหตุการณ์ ${i+1}`;if(!String(e.t||'').trim())W.push(`✍️ ${n} ยังไม่มีชื่อเรื่อง`);const oo=(e.o||[]).filter(o=>String(o.t||'').trim());if(oo.length<2)W.push(`✍️ ${n} มีตัวเลือกไม่ถึง 2 ข้อ`);
  (e.o||[]).forEach((o,k)=>{const j=o.nx;if(j==null||j<0)return;if(j===i)W.push(`🔁 ${n} ตัวเลือก ${k+1} วนกลับมาที่ตัวเอง`);else if(j>=L.length)W.push(`🕳️ ${n} ตัวเลือก ${k+1} ชี้ไปเรื่องที่ถูกลบไปแล้ว`);else{const t=L[j];if((t.a|0)&&(e.a2|0)&&(t.a|0)>(e.a2|0)+30)W.push(`⏳ ${n} ต่อไปเรื่อง ${j+1} ที่ตั้งอายุเริ่มห่างเกินไป อาจไม่ทันได้เล่น`)}})});
 const seen={},cyc=i=>{if(seen[i]===1)return true;if(seen[i]===2)return false;seen[i]=1;for(const o of(L[i].o||[])){const j=o.nx;if(j!=null&&j>=0&&j<L.length&&j!==i&&cyc(j))return true}seen[i]=2;return false};
 for(let i=0;i<L.length;i++)if(!seen[i]&&cyc(i)){W.push('🔁 มีเรื่องที่ต่อกันเป็นวง ผู้เล่นอาจวนไม่จบ (ตั้งใจก็ได้ ถ้าเป็นเรื่องวนซ้ำ)');break}
 const tn=new Set((p.tb||[]).map(t=>t.n));(p.tp||[]).forEach((t,i)=>{const T=[t.t,t.x].concat((t.o||[]).flatMap(o=>[o.t,o.l])).join(' ');(T.match(/\[([^\]]{1,16})\]/g)||[]).forEach(m=>{const n=m.slice(1,-1);if(n!=='npc'&&!tn.has(n))W.push(`🎲 แม่แบบ ${i+1} ใช้ ${m} แต่ยังไม่มีตารางชื่อนี้`)});if(T.includes('[npc]')&&!(p.np||[]).some(n=>n.n))W.push(`👤 แม่แบบ ${i+1} ใช้ [npc] แต่ยังไม่มีตัวละครประจำโลก`);if((t.a||[])[0]>(t.a||[])[1])W.push(`📜 แม่แบบ ${i+1} อายุเริ่มมากกว่าอายุจบ เลยไม่มีวันเกิด`)});
 (p.ru||[]).forEach((r,i)=>{const n=`กฎ ${i+1}`;if(r.d==='tp'&&!(p.tp||[])[r.i|0])W.push(`🔀 ${n} ชี้ไปแม่แบบที่ ${(r.i|0)+1} ซึ่งยังไม่มี`);if(r.d==='np'&&!(p.np||[])[r.i|0])W.push(`🔀 ${n} ชี้ไปตัวละครที่ ${(r.i|0)+1} ซึ่งยังไม่มี`);if(r.d==='ev'&&!L[r.i|0])W.push(`🔀 ${n} ชี้ไปเหตุการณ์ที่ ${(r.i|0)+1} ซึ่งยังไม่มี`);if(r.k==='age'&&r.op==='>='&&r.v>100)W.push(`🔀 ${n} ต้องอายุเกิน ${r.v} แทบไม่มีใครถึง`)});
 const SF=new Set((p.tp||[]).flatMap(t=>(t.o||[]).map(o=>o.sf).filter(Boolean))),needF=[];(p.tp||[]).forEach((t,i)=>{if(t.ck==='fl'&&t.cf)needF.push([`แม่แบบ ${i+1}`,t.cf])});(p.ru||[]).forEach((r,i)=>{if(r.k==='fl'&&r.f)needF.push([`กฎ ${i+1}`,r.f]);if(r.k2==='fl'&&r.f2)needF.push([`กฎ ${i+1}`,r.f2])});((p.wg||{}).c||[]).forEach(c=>{if(c.k==='fl'&&c.f)needF.push(['เป้าหมาย',c.f])});
 needF.forEach(([w0,f])=>{if(!SF.has(f)&&!f.includes(':'))W.push(`🚩 ${w0} รอธง「${f}」 แต่ยังไม่มีตัวเลือกไหนติดธงนี้`)});
 const w=p.wg;if(w){if(w.c.some(c=>c.k==='pt')&&!(p.tp||[]).some(t=>(t.o||[]).some(o=>(o.pt|0)>0)))W.push('🏆 เป้าหมายใช้ 🎯 แต้มเป้าหมาย แต่ยังไม่มีตัวเลือกไหนให้แต้ม');if(w.c.some(c=>c.k==='cs0'||c.k==='cs1')&&!(F.x.cs||[]).length)W.push('🏆 เป้าหมายใช้ค่าพิเศษ แต่ยังไม่ได้สร้างค่าพิเศษในแท็บ 🧩 ระบบ')}
 return W}
function chkHtml(){const W=check();return W.length?`<div class="p3Ck"><b>🔎 ตรวจเส้นทาง: เจอ ${W.length} จุด</b>${W.slice(0,12).map(x=>`<div>${esc(x)}</div>`).join('')}</div>`:'<div class="p3Ck ok">🔎 ตรวจเส้นทาง: ไม่เจอปัญหา</div>'}
// 🏷️ ป้ายบอกว่าช่องไหนมีผลในเกม ช่องไหนเป็นแค่คำบรรยาย
const TGM=/^(🌀 โลกลับ|แนวเน้น|ยุคของโลก|กฎพิเศษ|ความยาก|🩸 โทน|📍 สถานที่|ชะตาเริ่มต้น|🧓 อาจารย์|🤝 คนสำคัญ|👥|🧍 ตัวตน|🧬|👹 ตัวร้ายประจำ|🎯 เป้าหมายของโลก|🏁 ตอนจบหลายแบบ|🧩 ความลับ|📊|🎴|🚩|🔮|🛠️|🎮|✍️|🎲|📜 แม่แบบเหตุการณ์|👤|🔀|🏆 เป้าหมายชนะ|⏱️|🎛️)/,
 TGN=/^(🔤|เผ่านี้|ชื่อตัวร้าย|ฉายา|✏️|🗣️|ครั้งแรกที่เจอ|กลางเรื่อง|ตอนเผชิญหน้า|คำสุดท้าย|คำอธิบาย|🏆 ฉายาให้|ชื่อความลับ|ชื่อตอนจบลับ|ชื่อโลก|คำโปรย|ภูมิหลัง|📖 คัมภีร์|🎨 วาดพิกเซล|🎨 ชื่อและปก)/;
function tag(){try{const m=document.querySelector('.pvEdM');if(!m)return;if(!m.querySelector('.p3Lg'))m.insertAdjacentHTML('afterbegin','<p class="p3Lg"><span class="p3Tg m">⚙️ มีผลในเกม</span> เปลี่ยนตัวเลข เรื่อง หรือตอนจบจริง · <span class="p3Tg n">📖 คำบรรยาย</span> โชว์ในเรื่อง แต่ไม่ได้ทำให้เกิดผลเอง</p>');
 m.querySelectorAll('h4,.pvLb').forEach(h=>{if(h.querySelector('.p3Tg'))return;const t=h.textContent.trim();const k=TGM.test(t)?'m':TGN.test(t)?'n':'';if(!k)return;h.insertAdjacentHTML('beforeend',` <span class="p3Tg ${k}">${k==='m'?'⚙️':'📖'}</span>`)})}catch(e){}}
function secDash(){const i=lvI(),nx=LV[i+1];const bar=nx?Math.round((PL-LV[i][0])/(nx[0]-LV[i][0])*100):100;
 return`<h4>📈 แผงผู้สร้าง</h4><div class="p3Lv"><b>${LV[i][1]}</b> · ยอดเล่นรวม ${PL}${nx?` · อีก ${nx[0]-PL} ครั้งถึง ${nx[1]}`:' · ระดับสูงสุดแล้ว'}<div class="p3Bar"><i style="width:${bar}%"></i></div><small>ระดับสูงขึ้น = ช่องตาราง แม่แบบ ตัวละคร กฎ ต้นกำเนิด และรูปพิกเซลเพิ่มขึ้น</small></div>
 ${MY==null?'<p class="pvSub">กำลังโหลดโลกของคุณ…</p>':MY.length?`<div class="p3My">${MY.map(w=>`<button type="button" onclick="_pv.view('${esc(w.c)}')"><b>${esc(w.n)}</b><small>🎮 เล่น ${w.pl|0} · 🏁 จบ ${w.fin|0} · ❤️ ${w.lk|0}${w.pl?` · จบครบ ${Math.round((w.fin|0)/(w.pl|0)*100)}%`:''}</small></button>`).join('')}</div><p class="pvSub">แตะโลกเพื่อดูสถิติเต็ม: คนตายตรงไหน เลือกตอนจบไหน และอารมณ์ของคนเล่น</p>`:'<p class="pvSub">ยังไม่มีโลกที่เปิดแล้ว</p>'}`}
// ================================================================ 🖼️ กรอบโลก VIP (x.fx · เซิร์ฟเวอร์ตรวจตามระดับ sanFx)
const FXA={shine:[1,'✨','ประกายวิ่ง'],pulse:[1,'💗','เรืองแสงเต้น'],fire:[2,'🔥','เปลวไฟ'],snow:[2,'❄️','หิมะโปรย'],meteor:[2,'☄️','ดาวตก'],mist:[2,'🌫️','หมอกลอย'],leaf:[2,'🍃','ใบไม้ร่วง'],bolt:[2,'⚡','สายฟ้า'],custom:[3,'🎨','ออกแบบเอง']};
const PEM={fire:'🔥',snow:'❄️',meteor:'☄️',leaf:'🍃'};const TBG=['','🏮','🏯','👑'];
const tr=()=>{try{return PV().tier()|0}catch(e){return 0}};const hx=v=>/^#[0-9a-f]{6}$/i.test(v||'');
function fxHtml(P){try{const f=P&&P.x&&P.x.fx;const t=P&&P.tr|0;let h=t>=1?`<span class="p3Tb">${TBG[Math.min(3,t)]}</span>`:'';try{const q=P.x&&P.x.p3;if(q&&q.cpx>=0&&q.px&&q.px[q.cpx])h+=`<span class="p3CvPx">${pxImg(q.px[q.cpx],44)}</span>`}catch(e){}if(!f||!f.a||!FXA[f.a])return h?`<div class="p3Ax">${h}</div>`:'';
 const c1=hx(f.c1)?f.c1:(hx(P.col)?P.col:'#d4a017'),c2=hx(f.c2)?f.c2:c1,c3=hx(f.c3)?f.c3:c2,sp=[0,7,4.5,2.6][f.sp|0||2],dn=[0,5,9,14][f.dn|0||2];
 const em=f.a==='custom'?(f.em||'✨'):PEM[f.a];let pt='';if(em){for(let i=0;i<dn;i++){const l=(i*97+13)%100,d=-((i*1.37)%sp).toFixed(2),z=(12+(i*7)%10);pt+=`<i style="left:${l}%;animation-delay:${d}s;font-size:${z}px">${esc(em)}</i>`}}
 return`<div class="p3Ax p3A_${f.a}${f.gl?' p3Gl':''}${c2!==c1?' p3Gr':''}" style="--a1:${c1};--a2:${c2};--a3:${c3};--sp:${sp}s"><div class="p3Ar"></div>${pt}${h}</div>`}catch(e){return''}}
function fxSec(){const F=FF();if(!F)return'';F.x=F.x||{};const f=F.x.fx||{},t=tr(),lk=n=>t<n?` <span class="p3Lk" onclick="event.stopPropagation();_pv.lock(${n})">🔒 ${['','🏮 ผู้สนับสนุน','🏯 ผู้สนับสนุนพิเศษ','👑 ผู้ก่อตั้ง'][n]}</span>`:'';
 return`<h4>🖼️ กรอบโลก (สำหรับผู้สนับสนุน)</h4><p class="pvSub">ทุกคนเห็นกรอบนี้ตอนเลื่อนหาโลก ในหน้าปก และหน้าเปิดโลก · ตกแต่งอย่างเดียว ไม่มีผลกับการเล่น</p>
 <div class="p3Om p3Fx">${Object.entries(FXA).map(([k,o])=>`<button type="button" class="${f.a===k?'on':''}${t<o[0]?' lk':''}" onclick="${t<o[0]?`_pv.lock(${o[0]})`:`_pv3.fxSet('a','${f.a===k?'':k}')`}"><b>${o[1]} ${o[2]}</b><small>${['','🏮 ผู้สนับสนุนขึ้นไป','🏯 ผู้สนับสนุนพิเศษขึ้นไป','👑 ผู้ก่อตั้ง'][o[0]]}</small></button>`).join('')}</div>
 ${f.a?`<div class="p3Bx"><div class="p3Row">🎨 สีหลัก <input type="color" value="${hx(f.c1)?f.c1:'#d4a017'}" onchange="_pv3.fxSet('c1',this.value)">${t>=2?`ไล่สี <input type="color" value="${hx(f.c2)?f.c2:'#c8553d'}" onchange="_pv3.fxSet('c2',this.value)">`:lk(2)}${t>=3?`สีที่ 3 <input type="color" value="${hx(f.c3)?f.c3:'#7a4fb3'}" onchange="_pv3.fxSet('c3',this.value)">`:lk(3)}</div>
  <div class="p3Row">⏩ ความเร็ว ${[1,2,3].map(v=>`<button type="button" class="p3Ch${(f.sp|0||2)===v?' on':''}" onclick="_pv3.fxSet('sp',${v})">${['','🐢','🚶','🏃'][v]}</button>`).join('')} · ✨ ความหนาแน่น ${[1,2,3].map(v=>`<button type="button" class="p3Ch${(f.dn|0||2)===v?' on':''}" onclick="_pv3.fxSet('dn',${v})">${['','น้อย','กลาง','มาก'][v]}</button>`).join('')}</div>
  ${t>=3?`<div class="p3Row">🌟 เรืองแสงรอบกรอบ <button type="button" class="p3Ch${f.gl?' on':''}" onclick="_pv3.fxSet('gl',${f.gl?0:1})">${f.gl?'เปิด':'ปิด'}</button>${f.a==='custom'?` · อนุภาค <input value="${esc(f.em||'✨')}" maxlength="4" style="width:60px" onchange="_pv3.fxSet('em',this.value)">`:''}</div>`:`<div class="p3Row">🌟 เรืองแสง + ออกแบบอนุภาคเอง${lk(3)}</div>`}</div>`:''}`}
function fxSet(k,v){const F=FF();if(!F)return;F.x.fx=F.x.fx||{};if(k==='a'&&!v){F.x.fx=null;return rd()}F.x.fx[k]=v;rd()}
// เล่นแอนิเมชันเฉพาะกรอบที่อยู่บนจอ
let IO=null;function fxWatch(){try{if(!('IntersectionObserver'in window))return;IO=IO||new IntersectionObserver(es=>es.forEach(e=>{const on=e.isIntersecting;if(e.target.classList.contains('p3On')!==on)e.target.classList.toggle('p3On',on)}));document.querySelectorAll('.p3Ax:not([data-io])').forEach(el=>{el.dataset.io=1;IO.observe(el)})}catch(e){}}
setInterval(fxWatch,1200);
function sec(){if(!P3())return'';if(MY==null)loadMine(()=>{try{const m=document.querySelector('.pvEdM[data-s="p3"]');if(m)rd()}catch(e){}});
 return`<div class="p3W">${secDash()}${secEx()}${secTb()}${secNp()}${secSw()}${secWg()}${secRu()}${secOg()}${secHc()}${secIt()}${secPc()}${secPx()}${secMap()}</div>`}
function quick(op){return`<details class="p3Qd"${op?' open':''}><summary>⚡ สร้างใน 1 นาที (ตอบ 5 ข้อ)</summary>${secQuick()}</details>`}
// ================================================================ 🌐 แผงโลกย่อย p3.sw {รายการ:[...]} → ตัวสร้างเหตุการณ์ของแต่ละโลก (swRun) · หมอก/ทะลุฟ้า ป้อนเข้าระบบคดี/ดาวใน w5.js (_pv3.swList)
const WS={murim:'east',xian:'east',god:'east',loop:'east',soul:'soul',beast:'beast',sky:'sky',fog:'fog',fan:'fan'};
const SWD={east:{sc:['🏯 สำนักในโลก','ชื่อ|สาย เช่น สำนักบุปผาพิษ|พิษ',6],tq:['📜 วิชาที่เรียนได้','ชื่อวิชา',8]},
 soul:{sp:['⭕ วิญญาณยุทธ์','ชื่อ|สาย เช่น จิ้งจอกเก้าหาง|ควบคุม',10],ac:['🏫 สถาบัน','ชื่อสถาบัน',6]},
 beast:{pr:['🦌 เหยื่อในป่า','ชื่อสัตว์',8],en:['🐺 ผู้ล่าที่ต้องหนี','ชื่อสัตว์',6]},
 sky:{pl:['🪐 ดาวที่ไปได้','ชื่อ|กฎของดาว',6]},
 fog:{vic:['👤 เหยื่อ','อาชีพหรือชื่อ',8],plc:['📍 ที่เกิดเหตุ','สถานที่',8],mth:['🔪 สภาพศพ','สิ่งที่พบ',8],sus:['🕵️ ผู้ต้องสงสัย','ชื่อ|เบาะแสที่โยงถึง',8]},
 fan:{cl:['⚔️ อาชีพ','ชื่ออาชีพ เช่น นักดาบเวท',6],el:['🔥 ธาตุเวท','ธาตุ',6],ac:['🏰 สถาบัน/กิลด์','ชื่อ',4]},
 mw:{jb:['💼 อาชีพในเมือง','อาชีพ',8]},ghost:{gh:['👻 ผีของโลก','ชื่อผี|สิ่งที่มันทำ',8],tb:['🚫 ข้อห้าม','ห้ามทำอะไร',6]},
 hunter:{mo:['👾 มอนสเตอร์','ชื่อ',8],rk:['🏅 ระดับ (ต่ำ→สูง)','ชื่อระดับ',7]},tower:{mo:['👾 สิ่งที่เฝ้าชั้น','ชื่อ',8],rk:['🏅 ชื่อชั้น (ต่ำ→สูง)','ชื่อ',7]},game:{mo:['👾 มอนสเตอร์','ชื่อ',8],rk:['🏅 ชื่อเลเวล/คลาส (ต่ำ→สูง)','ชื่อ',7]},
 zombie:{sh:['🏚️ ที่หลบภัย','ชื่อ',6],th:['☠️ ภัยที่เจอ','ภัย',6]},doom:{sh:['🏚️ ที่หลบภัย','ชื่อ',6],th:['☠️ ลางวันสิ้นโลก','ลาง',6]},gatewon:{sh:['🏚️ ที่หลบภัย','ชื่อ',6],th:['☠️ สิ่งที่ออกมาจากเกต','ชื่อ',6]},
 under:{gg:['🕶️ แก๊ง','ชื่อแก๊ง|ถิ่น',6]},loop:{dy:['🔁 เหตุการณ์ในวันที่วน','เหตุการณ์',6]}};
const swKey=(b,ms)=>b==='mw'&&ms&&ms!=='none'&&SWD[ms]?ms:b==='mw'?'mw':WS[b]||'';
function swDef(){const F=FF();return F?SWD[swKey(F.b,F.x&&F.x.ms)]:null}
function secSw(){const F=FF(),D=swDef();if(!F||!D)return'';const p=P3();p.sw=p.sw||{};const k=swKey(F.b,F.x.ms);const B=(()=>{try{return PV().D.BASE[F.b]}catch(e){return null}})();
 return`<h4>🌐 ตั้งค่าโลก${B?' '+B.ic+' '+esc(B.n):''}</h4><p class="pvSub">ใส่ของของโลกคุณเอง เกมจะหยิบไปสร้างเรื่องตามระบบของโลกนี้ ใส่ทีละบรรทัด${Object.values(D).some(d=>d[1].includes('|'))?' · ใช้ | คั่นรายละเอียด':''}</p>
 ${Object.entries(D).map(([lk,d])=>`<div class="p3Bx"><b>${d[0]}</b><textarea rows="3" maxlength="600" placeholder="${esc(d[1])} (สูงสุด ${d[2]})" oninput="_pv3.swSet('${lk}',this.value,${d[2]})">${esc((p.sw[lk]||[]).join('\n'))}</textarea></div>`).join('')}`}
function swSet(lk,v,m){const p=P3();p.sw=p.sw||{};p.sw[lk]=String(v).split('\n').map(x=>x.trim()).filter(Boolean).slice(0,m).map(x=>x.slice(0,60))}
function swList(lk){try{const K=K3();const L=K&&K.x.p3.sw&&K.x.p3.sw[lk];return Array.isArray(L)&&L.length?L.map(x=>String(x).split('|').map(y=>y.trim())):null}catch(e){return null}}
const pk1=L=>L[Math.random()*L.length|0];
function swRun(p,a,pm){const K=K3();if(!K||!p.sw)return false;const s=st();s.sw=s.sw||{};const W=s.sw,k=swKey(K.b,K.x.ms),L=n=>swList(n),R2=x=>Math.random()<x*pm;
 const pick=(t,x,L0,fn,key)=>{if(W[key])return false;W[key]=1;choice(t,x,L0.slice(0,4).map(q=>({_my:1,t:q[0],s:q[1]||'',f(){fn(q)}})));return true};
 if(k==='east'){if(L('sc')&&a>=8&&!W.sc)return pick('🏯 สำนักที่รับศิษย์ปีนี้','หลายสำนักส่งคนมาดูเด็กในเมือง คุณเลือกได้แค่ที่เดียว',shuf(L('sc')),q=>{s.fl=s.fl||{};s.fl['สำนัก:'+q[0]]=1;W.scn=q[0];lg(`🏯 คุณเป็นศิษย์<b>${esc(q[0])}</b>${q[1]?' สาย'+esc(q[1]):''}${effT({fame:10,int:2})}`,'epic')},'sc');
  if(L('tq')&&a>=12&&R2(.2)){const q=pk1(L('tq'));W.tq=W.tq||[];if(W.tq.includes(q[0]))return false;choice(`📜 ${q[0]}`,`${W.scn?esc(W.scn)+'เปิด':'มีคนเสนอ'}ให้คุณเรียน<b>${esc(q[0])}</b> แต่ต้องฝึกหนักทั้งปี`,[{_my:1,t:'🔥 ฝึกจนสำเร็จ',f(){W.tq.push(q[0]);lg(`📜 คุณฝึก<b>${esc(q[0])}</b>สำเร็จ${effT({hp:-6,fame:15,pw:.02})}`,'epic');}},{_my:1,t:'🍵 ยังไม่พร้อม',f(){lg('🍵 คุณปฏิเสธ วิชานั้นยังรออยู่','sum')}}]);return true}}
 if(k==='soul'){if(L('sp')&&a>=6&&!W.sp)return pick('⭕ พิธีปลุกวิญญาณยุทธ์','แสงสีต่างๆ ลอยขึ้นจากฝ่ามือ เลือกสิ่งที่ตอบรับคุณ',shuf(L('sp')).slice(0,3),q=>{W.spn=q[0];s.fl=s.fl||{};s.fl['วิญญาณ:'+q[0]]=1;lg(`⭕ วิญญาณยุทธ์ของคุณคือ<b>${esc(q[0])}</b>${q[1]?' สาย'+esc(q[1]):''}${effT({fame:15,int:2})}`,'myth')},'sp');
  if(L('ac')&&a>=12&&!W.ac)return pick('🏫 จดหมายตอบรับ','สถาบันหลายแห่งส่งจดหมายมาพร้อมกัน',shuf(L('ac')),q=>{lg(`🏫 คุณเข้าเรียนที่<b>${esc(q[0])}</b>${effT({int:3})}`,'epic')},'ac')}
 if(k==='fan'){if(L('cl')&&a>=10&&!W.cl)return pick('⚔️ วันเลือกเส้นทาง','กิลด์เปิดรับเด็กฝึกหัด แต่ละอาชีพมีครูรออยู่',shuf(L('cl')),q=>{W.cln=q[0];s.fl=s.fl||{};s.fl['อาชีพ:'+q[0]]=1;lg(`⚔️ คุณเลือกเป็น<b>${esc(q[0])}</b>${effT({fame:8,int:2})}`,'epic')},'cl');
  if(L('el')&&a>=12&&!W.el){W.el=1;const q=pk1(L('el'));s.fl=s.fl||{};s.fl['ธาตุ:'+q[0]]=1;lg(`🔥 ลูกแก้ววัดธาตุเปล่งแสง ธาตุของคุณคือ<b>${esc(q[0])}</b>${effT({int:3})}`,'myth');return true}
  if(L('ac')&&a>=14&&!W.ac)return pick('🏰 สถาบันที่รับคุณ','ใบตอบรับมาถึงพร้อมกันหลายใบ',shuf(L('ac')),q=>{lg(`🏰 คุณเข้า<b>${esc(q[0])}</b>${effT({fame:10})}`,'epic')},'ac')}
 if(k==='beast'){if(L('pr')&&R2(.2)){const q=pk1(L('pr'));choice(`🦌 ${q[0]}`,`กลิ่นของ<b>${esc(q[0])}</b>ลอยมาตามลม`,[{_my:1,t:'🐾 ซุ่มแล้วตะครุบ',f(){const ok=Math.random()<.6;lg(ok?`🐾 คุณล่า${esc(q[0])}ได้ ท้องอิ่มไปหลายวัน${effT({hp:12})}`:`🐾 ${esc(q[0])}หนีไปได้${effT({hp:-4})}`,ok?'epic':'sum')}},{_my:1,t:'👀 ปล่อยไป',f(){lg(`👀 คุณมองมันเดินจากไป${effT({karma:2})}`,'sum')}}]);return true}
  if(L('en')&&R2(.12)){const q=pk1(L('en'));choice(`🐺 ${q[0]}`,`<b>${esc(q[0])}</b>ปรากฏตัวที่ขอบป่า มันเห็นคุณแล้ว`,[{_my:1,t:'🏃 วิ่งหนี',f(){const ok=Math.random()<.65;lg(ok?`🏃 คุณหนีพ้น${esc(q[0])}`:`🩸 ${esc(q[0])}ตามทัน${effT({hp:-20})}`,ok?'sum':'')}},{_my:1,t:'⚔️ สู้',f(){const ok=Math.random()<.35;lg(ok?`⚔️ คุณไล่${esc(q[0])}ไปได้ ทั้งป่าเห็น${effT({fame:25,hp:-10})}`:`🩸 คุณแพ้${esc(q[0])}${effT({hp:-30})}`,ok?'epic':'')}}]);return true}}
 if(k==='ghost'){if(L('gh')&&a>=8&&R2(.15)){const q=pk1(L('gh'));choice(`👻 ${q[0]}`,`${q[1]?esc(q[1]):'มีบางอย่างอยู่ในบ้านคืนนี้'}`,[{_my:1,t:'🙏 ทำบุญอุทิศให้',f(){lg(`🙏 ${esc(q[0])}ไม่มาอีก${effT({karma:5})}`,'sum')}},{_my:1,t:'🔦 ตามหาที่มา',f(){const ok=Math.random()<.5;lg(ok?`🔦 คุณรู้ว่า${esc(q[0])}ตายเพราะอะไร และช่วยให้มันไปสงบได้${effT({int:4,karma:6})}`:`😱 ${esc(q[0])}หันมาเห็นคุณ${effT({hp:-12})}`,ok?'epic':'')}}]);return true}
  if(L('tb')&&R2(.1)){const q=pk1(L('tb'));choice('🚫 ข้อห้ามของที่นี่',`ผู้ใหญ่ทุกคนเตือนว่า <b>${esc(q[0])}</b> คืนนี้คุณมีเหตุให้ต้องฝ่าฝืน`,[{_my:1,t:'⚠️ ฝ่าฝืน',f(){s.fl=s.fl||{};s.fl['ผิดข้อห้าม']=1;lg(`⚠️ คุณฝ่าฝืน ไม่มีอะไรเกิดขึ้นทันที แต่ตั้งแต่คืนนั้นมีเสียงเคาะประตูทุกคืน${effT({hp:-6})}`,'')}},{_my:1,t:'🏠 ทำตาม',f(){lg('🏠 คุณอยู่ในบ้าน เช้าต่อมาได้ข่าวว่ามีคนฝ่าฝืนแล้วหายไป','sum')}}]);return true}}
 if(k==='hunter'||k==='tower'||k==='game'){const M0=L('mo'),RK=L('rk');if(M0&&a>=14&&R2(.2)){try{window._pxe&&_pxe.loc('cave',25000)}catch(e){}const q=pk1(M0);W.rk=W.rk|0;const rn=RK?RK[Math.min(W.rk,RK.length-1)][0]:'';choice(`👾 ${q[0]}`,`${k==='tower'?'ชั้นนี้มี':k==='game'?'หน้าต่างระบบแจ้ง: พบ':'ประตูมิติเปิดใกล้บ้าน ข้างในมี'}<b>${esc(q[0])}</b>${rn?`<br><small>ตอนนี้คุณอยู่ระดับ ${esc(rn)}</small>`:''}`,[{_my:1,t:'⚔️ บุก',f(){const ok=Math.random()<.55;if(ok){const up=RK&&Math.random()<.5&&W.rk<RK.length-1;if(up)W.rk++;lg(`⚔️ คุณจัดการ${esc(q[0])}ได้${up?` · <b>เลื่อนเป็น ${esc(RK[W.rk][0])}</b>`:''}${effT({fame:20})}`,up?'myth':'epic')}else lg(`🩸 ${esc(q[0])}แข็งแกร่งกว่าที่คิด${effT({hp:-22})}`,'')}},{_my:1,t:'🚪 ถอย',f(){lg('🚪 คุณถอยออกมาก่อน คนอื่นเข้าไปแทน','sum')}}]);return true}}
 if(k==='zombie'||k==='doom'||k==='gatewon'){if(L('th')&&a>=12&&R2(.2)){try{window._pxe&&_pxe.loc('shelter',25000)}catch(e){}const q=pk1(L('th')),H0=L('sh');const h=H0?pk1(H0)[0]:'';choice(`☠️ ${q[0]}`,`ข่าวมาถึงตอนเช้า: <b>${esc(q[0])}</b>${h?` · ทางรอดใกล้สุดคือ<b>${esc(h)}</b>`:''}`,[{_my:1,t:h?`🏚️ ไป${h}`:'🏚️ หาที่หลบ',f(){const ok=Math.random()<.65;lg(ok?`🏚️ คุณไปถึง${esc(h||'ที่หลบภัย')}ทัน${effT({hp:-4})}`:`🩸 ระหว่างทางคุณเสียมากกว่าที่คิด${effT({hp:-25})}`,ok?'sum':'')}},{_my:1,t:'🛡️ อยู่ปกป้องบ้าน',f(){const ok=Math.random()<.45;lg(ok?`🛡️ บ้านคุณรอด คนทั้งซอยมาหลบด้วย${effT({fame:20,karma:6})}`:`🩸 บ้านแตก คุณหนีออกมาได้คนเดียว${effT({hp:-20})}`,ok?'epic':'')}}]);return true}}
 if(k==='under'&&L('gg')&&a>=15&&R2(.15)){const q=pk1(L('gg'));choice(`🕶️ ${q[0]}`,`คนของ<b>${esc(q[0])}</b>${q[1]?'จาก'+esc(q[1]):''} มาชวนคุณเข้าแก๊ง`,[{_my:1,t:'🤝 เข้า',f(){s.fl=s.fl||{};s.fl['แก๊ง:'+q[0]]=1;lg(`🤝 คุณอยู่ใต้ธง${esc(q[0])}${effT({fame:10,karma:-4})}`,'epic')}},{_my:1,t:'🙅 ปฏิเสธ',f(){lg(`🙅 ${esc(q[0])}จำหน้าคุณไว้`,'sum')}}]);return true}
 if(k==='loop'&&L('dy')&&R2(.15)){const q=pk1(L('dy'));lg(`🔁 วันนั้นวนกลับมาอีก: <b>${esc(q[0])}</b> · คุณจำได้ทุกอย่าง คนอื่นจำไม่ได้${effT({int:2})}`,'myth');return true}
 if(k==='mw'&&L('jb')&&a>=18&&!W.jb)return pick('💼 งานที่เปิดรับ','ประกาศรับสมัครหลายที่ส่งมาในวันเดียว',shuf(L('jb')),q=>{s.fl=s.fl||{};s.fl['งาน:'+q[0]]=1;lg(`💼 คุณเริ่มงานเป็น<b>${esc(q[0])}</b>${effT({cha:2})}`,'epic')},'jb');
 return false}
const shuf=L=>L.slice().sort(()=>Math.random()-.5);
// ================================================================ 🎒 ไอเทม + ร้านค้าของโลก p3.it [{n,ic,d,pr,e}]
function secIt(){const p=P3();p.it=p.it||[];return`<h4>🎒 ไอเทมและร้านค้าของโลก ${p.it.length}/6</h4><p class="pvSub">ของที่ผู้เล่นซื้อได้จากเมนู ☰ → 🛒 ร้านของโลก หรือได้จากตัวเลือกในแม่แบบ · ได้มาแล้วผลเกิดทันที</p>
 ${p.it.map((x,i)=>`<div class="p3Bx"><div class="p3Row">${inp(`it.${i}.ic`,x.ic,'🎁',4,'52px')}${inp(`it.${i}.n`,x.n,'ชื่อของ',20,'45%')} 💰 ${num(`it.${i}.pr`,x.pr|0,0,99999)}<button type="button" class="p3X" onclick="_pv3.del('it',${i})">✕</button></div>${inp(`it.${i}.d`,x.d,'คำอธิบาย',60)}${effEd(`it.${i}.e`,x.e)}</div>`).join('')}
 ${p.it.length<6?`<button type="button" class="pvSm" onclick="_pv3.itAdd()">➕ ไอเทม</button>`:''}`}
function giveIt(i,free){try{const K=K3(),x=K&&(K.x.p3.it||[])[i];if(!x||!x.n)return'';const s=st();s.inv=s.inv||[];s.inv.push(x.n);return` <small>🎒 ได้ ${esc(x.ic||'🎁')} ${esc(x.n)}</small>${effT(x.e)}`}catch(e){return''}}
function shop(){const K=K3();if(!K)return;const L=(K.x.p3.it||[]).filter(x=>x.n);if(!L.length)return;try{closeM()}catch(e){}
 choice('🛒 ร้านของโลก',`เงินของคุณ: ${Math.round(+S.money||0)}`,L.map(x=>({_my:1,t:`${esc(x.ic||'🎁')} ${esc(x.n)} · 💰 ${x.pr|0}`,s:esc(x.d||''),f(){if((+S.money||0)<(x.pr|0)){lg(`🛒 เงินไม่พอซื้อ${esc(x.n)}`,'sum');return}S.money=(+S.money||0)-(x.pr|0);const i=K.x.p3.it.indexOf(x);lg(`🛒 ซื้อ${esc(x.n)}${giveIt(i)}`,'epic')}})).concat([{_my:1,t:'🚪 ออกจากร้าน',f(){}}]))}
try{H.on('menu','pv3shop',m=>{try{const K=K3();if(!K||!(K.x.p3.it||[]).some(x=>x.n))return;const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.p3Shop'))return;g.insertAdjacentHTML('beforeend','<button class="opt p3Shop" onclick="_pv3.shop()">🛒 ร้านของโลก<small>ของที่ผู้สร้างโลกนี้วางขาย</small></button>')}catch(e){}})}catch(e){}
// ================================================================ 🧍 ตัวเอกตั้งต้น p3.hc {n,fam,mp,e}
const FAM={'':'— ตามเกม —',orphan:'🕯️ กำพร้า',poor:'🧺 บ้านจน',noble:'🏰 ตระกูลใหญ่',lone:'🚪 ลูกคนเดียว'};
function secHc(){const p=P3(),h=p.hc=p.hc||{};return`<h4>🧍 ตัวเอกตั้งต้น</h4><p class="pvSub">เว้นว่างได้ทุกช่อง ช่องว่าง = ให้เกมสุ่มตามปกติ</p><div class="p3Bx">
 <div class="p3Row">ชื่อ ${inp('hc.n',h.n||'','เว้นว่าง = สุ่ม',24,'50%')} ครอบครัว ${sel('hc.fam',h.fam||'',FAM)}</div>
 <div class="p3Row">💰 เงินเริ่มต้นเพิ่ม ${num('hc.mp',h.mp|0,0,99999)}</div><small>ค่าเริ่มต้นเพิ่ม/ลด:</small>${effEd('hc.e',h.e)}
 <div class="p3Row">🎨 รูปปกโลก ${sel('cpx',p.cpx==null?-1:p.cpx,Object.assign({'-1':'ไม่ใช้'},Object.fromEntries((p.px||[]).map((x,i)=>[i,'🎨 รูปที่ '+(i+1)]))))} <small>(วาดในหัวข้อ 🎨 วาดพิกเซล)</small></div></div>`}
function hero(){const K=K3();if(!K)return;const h=K.x.p3.hc;if(!h)return;try{if(h.n)S.name=h.n;if(h.mp)S.money=(+S.money||0)+(h.mp|0);
 if(h.fam==='orphan'){(S.parents||[]).forEach(q=>q.alive=false);S.flags=S.flags||{};S.flags.lostParents=1}else if(h.fam==='poor')S.money=Math.round((+S.money||0)*.3);else if(h.fam==='noble'){S.money=(+S.money||0)*3+500;S.fame=(+S.fame||0)+20}else if(h.fam==='lone')S.sibs=[];
 const e=Object.fromEntries(Object.entries(h.e||{}).filter(([k,v])=>v));if(Object.keys(e).length||h.fam||h.n)lg(`🧍 ${h.n?`<b>${esc(h.n)}</b> `:''}${h.fam?FAM[h.fam]:''}${effT(e)}`,'sum')}catch(e){}}
// ================================================================ ตอนเล่น
const K3=()=>{try{const K=S&&S.pvK;return K&&K.x&&K.x.p3?K:null}catch(e){return null}};
const st=()=>{if(!S._p3)S._p3={nr:{},met:{},done:{},og:-1,ly:{}};return S._p3};
function compose(t,p,npcName){const pick={};const tb=n=>{const T=(p.tb||[]).find(x=>x.n===n);if(!T||!T.it.length)return n;if(!(n in pick))pick[n]=T.it[Math.random()*T.it.length|0];return pick[n]};
 let nn=null;const sub=s=>String(s||'').replace(/\[([^\]]{1,16})\]/g,(m,n)=>n==='npc'?(nn=nn||npcName()):tb(n));return{t:sub(t.t),x:sub(t.x),o:(t.o||[]).map(o=>({t:sub(o.t),l:sub(o.l),e:o.e||{}})),npc:nn}}
const M=()=>window._myth;
const effT=e=>{try{return M().eff(Object.fromEntries(Object.entries(e||{}).filter(([k,v])=>v)))}catch(x){return''}};
const lg=(h,c)=>{try{M().lg(h,c||'')}catch(e){try{log(h)}catch(x){}}};
function npcName(){const K=K3();const L=K?(K.x.p3.np||[]).filter(n=>n.n):[];return L.length?L[Math.random()*L.length|0].n:'คนแปลกหน้า'}
const sub1=(x,r)=>{try{return compose({t:String(x||''),x:'',o:[]},K3().x.p3,npcName).t}catch(e){return String(x||'')}};
function fireTp(i){const K=K3();if(!K)return false;const p=K.x.p3,t=(p.tp||[])[i];if(!t||!t.t||!(t.o||[]).filter(o=>o.t).length)return false;const r=compose(t,p,npcName);
 const ni=(p.np||[]).findIndex(n=>n.n===r.npc);
 const pts=t.o.filter(o=>o.t);if(t.once){const s=st();s.done['tp'+i]=1}choice(r.t,r.x,r.o.filter(o=>o.t).map((o,oi)=>({_my:1,t:o.t,s:(pts[oi]&&pts[oi].ch|0)>0?`โอกาสสำเร็จ ${pts[oi].ch|0}%`:'',f(){const O=pts[oi]||{},s=st();if((O.ch|0)>0&&Math.random()*100>=(O.ch|0)){lg(`${esc(sub1(O.fl,r)||'ไม่เป็นอย่างที่หวัง')}${effT(O.fe)}`,'');return}const pt=O.pt|0;if(pt)s.pt=(s.pt|0)+pt;if(O.mp){try{S.money=Math.max(0,(+S.money||0)+(O.mp|0))}catch(e){}}if(O.sf){s.fl=s.fl||{};s.fl[O.sf]=1}const gv=O.gi!=null&&O.gi>=0?giveIt(O.gi,1):'';lg(`${esc(o.l||o.t)}${effT(o.e)}${O.mp?` <small>💰 ${O.mp>0?'+':''}${O.mp}</small>`:''}${pt?` <small>🎯 ${pt>0?'+':''}${pt} (${s.pt|0})</small>`:''}${O.sf?` <small>🚩 ${esc(O.sf)}</small>`:''}${gv}`,'epic');if(ni>=0){const s=st();const d=((o.e||{}).karma|0)>0?6:((o.e||{}).karma|0)<0?-6:2;s.nr[ni]=Math.max(-100,Math.min(100,(s.nr[ni]|0)+d))}}})));return true}
function meet(i){const K=K3();if(!K)return false;const n=(K.x.p3.np||[])[i];if(!n||!n.n)return false;const s=st(),r=s.nr[i]|0,a=S.age|0,first=!s.met[i];s.met[i]=1;
 const P=K.x.p3.px||[],face=n.px>=0&&P[n.px]?pxImg(P[n.px],48)+' ':'',nm=esc(n.n),ps=PS[n.ps]||'';const rl=RL[n.rl]||RL.friend;
 const add=(d,msg,e)=>{s.nr[i]=Math.max(-100,Math.min(100,(s.nr[i]|0)+d));lg(`${esc(n.ic||rl[0])} ${msg} <small>(มิตรภาพ ${s.nr[i]})</small>${effT(e)}`,'epic')};
 if(first)return choice(`${esc(n.ic||rl[0])} ${nm}`,`${face}คุณได้พบ<b>${nm}</b>${n.b?' — '+esc(n.b):''}${ps?`<br><small>นิสัย${ps} · ${rl[1]}</small>`:''}`,[
  {_my:1,t:'🤝 ทักทายอย่างจริงใจ',f(){add(15,`${nm}ยิ้มให้คุณ${n.ps==='cold'?' นิดเดียว แต่ก็ยิ้ม':''}`,{cha:1})}},
  {_my:1,t:'😏 ลองเชิง',f(){add(n.ps==='proud'||n.rl==='rival'?10:-5,`${nm}${n.rl==='rival'?'ยิ้มมุมปาก เหมือนเจอคู่มือที่ตามหา':'ขมวดคิ้ว'}`,{int:1})}},
  {_my:1,t:'🚶 ไม่สนใจ',f(){add(-10,`${nm}มองตามหลังคุณ`,{})}}]),true;
 if(r>=60&&n.rl==='lover'&&a>=18&&!s.done['wed'+i])return choice(`💞 ${nm}`,`${face}${nm}จับมือคุณแน่นกว่าทุกครั้ง "ถ้าข้าจะขออยู่ข้างเจ้าไปจนแก่ เจ้าจะว่าอะไรไหม"`,[
  {_my:1,t:'💍 ตอบตกลง',f(){s.done['wed'+i]=1;add(20,`คุณกับ${nm}ใช้ชีวิตด้วยกันตั้งแต่วันนั้น`,{cha:4,karma:5});try{if(!S.spouse)S.spouse={n:n.n,g:'',age:a,alive:true,rel:90}}catch(e){}}},
  {_my:1,t:'🌙 ขอเวลาอีกหน่อย',f(){add(-5,`${nm}พยักหน้า แต่ตาเศร้าลง`,{})}}]),true;
 if(r>=80&&!s.done['sav'+i]&&Math.random()<.4){s.done['sav'+i]=1;add(5,`ตอนคุณจวนตัว <b>${nm}</b> โผล่มาขวางหน้าไว้โดยไม่ต้องขอ`,{hp:25});return true}
 if(r<=-50&&!s.done['bt'+i])return choice(`🗡️ ${nm}`,`${face}${n.rl==='enemy'||n.rl==='rival'?`${nm}มาพร้อมคนของตัวเอง ความแค้นที่สะสมมาถึงวันชำระ`:`${nm}ที่คุณเคยไว้ใจ ขายความลับของคุณให้คนอื่น`}`,[
  {_my:1,t:'⚔️ เผชิญหน้า',f(){s.done['bt'+i]=1;const w=Math.random()<.5;add(w?-10:-20,w?`คุณชนะ ${nm}หายไปจากชีวิตคุณ`:`คุณแพ้ และเสียมากกว่าที่คิด`,w?{fame:20}:{hp:-25})}},
  {_my:1,t:'🙇 ขอคืนดี',f(){const ok=Math.random()<.4;if(ok){s.done['bt'+i]=1;add(50,`${nm}ยอมฟัง เรื่องเก่าจบลงที่ถ้วยชาถ้วยเดียว`,{karma:8})}else add(-5,`${nm}ไม่ฟังสักคำ`,{hp:-8})}}]),true;
 const T=n.rl==='mentor'?[`${nm}ชวนคุณนั่งคุยถึงสิ่งที่เรียนรู้มาทั้งชีวิต`,'🙏 ขอให้สอน','🍵 แค่นั่งฟัง',{int:4},{int:2}]:n.rl==='rival'||n.rl==='enemy'?[`${nm}ขวางทางคุณกลางตลาด`,'⚔️ รับคำท้า','🙄 เดินอ้อม',{fame:15,hp:-6},{}]:[`${nm}มาหาคุณพร้อมเรื่องที่อยากเล่า`,'🫂 ฟังจนจบ','💬 ชวนออกไปเที่ยว',{karma:3},{cha:3}];
 return choice(`${esc(n.ic||rl[0])} ${nm}`,`${face}${T[0]}`,[{_my:1,t:T[1],f(){add(n.rl==='rival'?6:10,`${nm}จำวันนี้ได้นาน`,T[3])}},{_my:1,t:T[2],f(){add(n.rl==='enemy'?-4:6,`ความสัมพันธ์กับ${nm}ขยับไปอีกก้าว`,T[4])}},{_my:1,t:'🚪 ไม่มีเวลา',f(){add(-8,`${nm}ไม่พูดอะไร แต่ดูออกว่าผิดหวัง`,{})}}]),true}
function sv(k){const s=st(),K=K3();if(k==='mp')return +S.money||0;if(k==='age')return S.age|0;if(k==='pt')return s.pt|0;if(k==='cs0'||k==='cs1')return(K&&K.cv&&K.cv[+k[2]])|0;if(k==='nr'||k==='nl'){const v=Object.values(s.nr);return v.length?(k==='nr'?Math.max(...v):Math.min(...v)):0}return +S[k]||0}
const cmp=(a,op,b)=>op==='<='?a<=b:a>=b;
const cnd=(k,op,v,f)=>{if(!k)return true;const s=st();if(k==='fl')return !!(s.fl||{})[f];if(k==='nf')return !(s.fl||{})[f];return cmp(sv(k),op,+v||0)};
function rules(){const K=K3();if(!K)return false;const s=st(),a=S.age|0;for(let i=0;i<(K.x.p3.ru||[]).length;i++){const r=K.x.p3.ru[i];if(!r)continue;const lk='ru'+i;
  if(s.done[lk]&&!r.rep)continue;if(r.rep&&s.ly[lk]!=null&&a-s.ly[lk]<5)continue;if(!cnd(r.k,r.op,r.v,r.f))continue;if(r.k2&&!cnd(r.k2,r.op2,r.v2,r.f2))continue;
  let ok=false;if(r.d==='tp')ok=fireTp(r.i|0);else if(r.d==='np')ok=meet(r.i|0);else if(r.d==='ev'){try{ok=PV().runEv(K,r.i|0)}catch(e){}}
  if(ok){s.done[lk]=1;s.ly[lk]=a;return true}}return false}
function origin(){const K=K3();if(!K)return;const p=K.x.p3,L=(p.og||[]).filter(o=>o.n);if(!L.length)return;const s=st();if(s.og>=0||s.ogh!=null)return;const om=p.om||'pick';
 const wp=()=>{const T=L.reduce((a,o)=>a+RW[o.w||1][2],0);let r=Math.random()*T;for(const o of L){r-=RW[o.w||1][2];if(r<=0)return o}return L[0]},rar=o=>{const w=RW[o.w||1];return`${w[0]} ${w[1]}`};
 const ap=(o,pre)=>{s.og=p.og.indexOf(o);lg(`${pre||'🧬 คุณเกิดมาเป็น'}<b>${esc(o.n)}</b>${o.d?' — '+esc(o.d):''}${(o.w|0)>=3?' <b>🟡 ตำนาน!</b>':(o.w|0)===2?' 🔵 หายาก':''}${effT(o.e)}`,'myth');if((o.w|0)>=3)try{M().isl&&M().isl({ic:o.ic||'🟡',h:'กำเนิดระดับตำนาน',t:o.n})}catch(e){}};
 if(om==='fix'){const o=p.og[p.oi|0]&&p.og[p.oi|0].n?p.og[p.oi|0]:L[0];return ap(o,'📌 ทุกคนในโลกนี้เกิดมาเป็น')}
 if(om==='rand')return ap(wp(),'🎲 ชะตาสุ่มให้คุณเกิดเป็น');
 if(om==='hide'){const o=wp();s.ogh=p.og.indexOf(o);lg('🎭 ชะตากำเนิดของคุณถูกปิดไว้ จะรู้ก็ต่อเมื่ออายุ 15','myth');return}
 if(om==='roll'){let left=2;const show=o=>choice('🎰 ผลสุ่มกำเนิด',`${esc(o.ic||'🌱')} <b>${esc(o.n)}</b> · ${rar(o)}${o.d?'<br>'+esc(o.d):''}`,[{_my:1,t:'✅ รับชะตานี้',f(){ap(o)}}].concat(left>0?[{_my:1,t:`🎲 ทอยใหม่ (เหลือ ${left})`,s:'ผลใหม่อาจแย่กว่าเดิม',f(){left--;setTimeout(()=>{try{show(wp())}catch(e){}},350)}}]:[]));return show(wp())}
 choice('🧬 คุณเกิดมาเป็น…','โลกนี้มีหลายต้นทาง เลือกต้นกำเนิดของชีวิตนี้',L.map(o=>({_my:1,t:`${esc(o.ic||'🌱')} ${esc(o.n)}`,s:esc(o.d||''),f(){s.og=K.x.p3.og.indexOf(o);lg(`🧬 คุณเกิดมาเป็น<b>${esc(o.n)}</b>${o.d?' — '+esc(o.d):''}${effT(o.e)}`,'myth')}})))}
function goalChk(){const K=K3();if(!K)return;const w=K.x.p3.wg,s=st();if(!w||!w.c||!w.c.length||s.won||s.lost)return;const a=S.age|0;
 if(w.c.every(c=>cnd(c.k,c.op,c.v,c.f))){s.won=1;lg(`🏆 <b>เป้าหมายสำเร็จ: ${esc(w.n)}</b>${w.ok?' — '+esc(w.ok):''}${effT({fame:40,karma:5})}`,'myth');try{M().isl&&M().isl({ic:'🏆',h:'เป้าหมายสำเร็จ',t:w.n})}catch(e){}}
 else if(w.by&&a>w.by){s.lost=1;lg(`⌛ <b>ทำไม่ทัน: ${esc(w.n)}</b>${w.no?' — '+esc(w.no):''}`,'myth')}}
function yearRun(){const K=K3();if(!K)return;const p=K.x.p3,s=st(),a=S.age|0;goalChk();if(s.ogh!=null&&a>=15){const o=p.og[s.ogh];s.ogh=null;if(o){s.og=p.og.indexOf(o);lg(`🎭 <b>ชะตาที่ถูกปิดไว้เปิดออก</b> — คุณคือ<b>${esc(o.n)}</b>${(o.w|0)>=3?' <b>🟡 ตำนาน!</b>':(o.w|0)===2?' 🔵 หายาก':''}${o.d?' · '+esc(o.d):''}${effT(o.e)}`,'myth')}return}const pm=({slow:.6,fast:1.6})[p.pc]||1;try{if(M()&&M().busy())return}catch(e){}
 if(rules())return;const np=(p.np||[]).map((n,i)=>n.n?i:-1).filter(i=>i>=0);
 if(np.length&&a>=6&&Math.random()<.18*pm)return void meet(np[Math.random()*np.length|0]);
 const tp=(p.tp||[]).map((t,i)=>t.t&&a>=((t.a||[])[0]|0)&&a<=((t.a||[])[1]==null?120:t.a[1])&&!(t.once&&s.done['tp'+i])&&cnd(t.ck,t.co||'>=',t.cv,t.cf)?i:-1).filter(i=>i>=0);
 if(swRun(p,a,pm))return;
 if(tp.length&&Math.random()<.22*pm)fireTp(tp[Math.random()*tp.length|0])}
try{H.on('life','pv3',()=>{try{if(!S)return;S._p3=null;if(K3())setTimeout(()=>{try{if(S&&S.alive){hero();origin()}}catch(e){}},2200)}catch(e){}});
 H.on('year','pv3',()=>{try{if(!S||!S.alive||!K3())return;setTimeout(()=>{try{if(S&&S.alive)yearRun()}catch(e){console.error('pv3',e)}},2500)}catch(e){}});
 H.on('death','pv3',()=>{try{const K=K3();if(!K||!S._p3)return;const s=S._p3,p=K.x.p3,o=(p.og||[])[s.og];if(p.wg&&p.wg.n&&!s.won)lg(`🏆 เป้าหมาย「${esc(p.wg.n)}」 ไม่สำเร็จในชีวิตนี้${p.wg.no?' — '+esc(p.wg.no):''}`,'sum');if(o&&o.ed)lg(`${esc(o.ic||'🧬')} <b>${esc(o.n)}</b> — ${esc(o.ed)}`,'myth');
  const R=Object.entries(s.nr).map(([i,v])=>[(p.np||[])[i],v]).filter(x=>x[0]&&x[0].n).sort((a,b)=>b[1]-a[1]);if(R.length){const b=R[0],w=R[R.length-1];
   lg(`👤 คนที่รักคุณที่สุด: <b>${esc(b[0].n)}</b> (${b[1]})${R.length>1&&w[1]<0?` · คนที่ไม่ให้อภัยคุณ: <b>${esc(w[0].n)}</b> (${w[1]})`:''}`,'sum')}}catch(e){}})}catch(e){}
// ================================================================ 🔔 แจ้งเตือนผู้สร้าง (ยอดเล่นใหม่ตั้งแต่ครั้งก่อน · ไม่เกินทุก 6 ชม.)
function toast(t){try{if(typeof window.toast==='function')return window.toast(t)}catch(e){}try{const d=document.createElement('div');d.className='p3Toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),4200)}catch(e){}}
function notify(){try{const L0=+localStorage.getItem('murim_pv3nt')||0;if(Date.now()-L0<6*3600e3)return;localStorage.setItem('murim_pv3nt',Date.now());}catch(e){return}
 loadMine(()=>{try{if(!MY||!MY.length)return;const seen=JSON.parse(localStorage.getItem('murim_pv3seen')||'{}');const nw=[];MY.forEach(w=>{const o=seen[w.c]||{pl:w.pl|0,fin:w.fin|0,lk:w.lk|0};const dp=(w.pl|0)-o.pl,dl=(w.lk|0)-o.lk;if(dp>0||dl>0)nw.push(`${w.n}: เล่นใหม่ ${dp>0?dp:0}${dl>0?` · ❤️ ใหม่ ${dl}`:''}`);seen[w.c]={pl:w.pl|0,fin:w.fin|0,lk:w.lk|0}});
  localStorage.setItem('murim_pv3seen',JSON.stringify(seen));if(nw.length)toast('🔔 โลกของคุณ — '+nw.slice(0,2).join(' · '))}catch(e){}})}
// ---------------------------------------------------------------- CSS (ขอบเขต .p3W / .p3Qd / .p3Toast)
try{const c=document.createElement('style');c.id='pv3css';c.textContent=`
.p3W h4,.p3Qd h4{margin:16px 0 4px}.p3W .p3Bx{border:1px solid #ffffff22;border-radius:10px;padding:10px;margin:8px 0;display:flex;flex-direction:column;gap:6px}
.p3W .p3Row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.p3W .p3Row input,.p3W .p3Row select{flex:1 1 auto;min-width:0}.p3W textarea,.p3W .p3Bx>input{width:100%;box-sizing:border-box}
.p3W .p3X{border:0;background:#ffffff14;color:inherit;border-radius:8px;padding:6px 10px;cursor:pointer;font:inherit;font-size:12px}
.p3W .p3Op{border-left:3px solid #d4a01766;padding-left:8px;display:flex;flex-direction:column;gap:4px}
.p3W .p3Ef{display:flex;gap:4px;flex-wrap:wrap}.p3W .p3Ef label{display:flex;align-items:center;gap:2px;font-size:12px}.p3W .p3Ef input{width:52px}
.p3W .p3Cnt{font-size:12px;opacity:.6;font-weight:400}.p3W .p3Pv{font-size:12.5px;background:#ffffff0d;border-radius:8px;padding:6px 8px}
.p3W .p3Ex,.p3W .p3My{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}
.p3W .p3Ex button,.p3W .p3My button{text-align:left;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;border-radius:10px;padding:10px;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:3px}
.p3W .p3Ex small,.p3W .p3My small{opacity:.75;font-size:12px}
.p3W .p3Lv{border:1px solid #d4a01755;border-radius:10px;padding:10px;font-size:14px}.p3W .p3Lv small{opacity:.7;font-size:12px}
.p3W .p3Bar{height:8px;border-radius:4px;background:#ffffff14;margin:6px 0;overflow:hidden}.p3W .p3Bar i{display:block;height:100%;background:#d4a017}
.p3W .p3Pal{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}.p3W .p3Pal button{width:30px;height:30px;border-radius:6px;border:2px solid #ffffff33;cursor:pointer;color:#ccc}.p3W .p3Pal button.on{border-color:#fff;outline:2px solid #d4a017}
.p3W .p3Grid{display:grid;grid-template-columns:repeat(16,1fr);width:min(100%,320px);aspect-ratio:1;border:1px solid #ffffff33;touch-action:none;user-select:none;background:repeating-conic-gradient(#2a2730 0 25%,#221f28 0 50%) 0 0/12.5% 12.5%}
.p3W .p3Grid i{display:block;border:.5px solid #ffffff0d}.p3W .p3PxT{border:1px solid #ffffff22;background:none;color:inherit;border-radius:8px;padding:4px 8px;cursor:pointer;display:flex;gap:4px;align-items:center;font:inherit}.p3W .p3PxT.on{border-color:#d4a017}
.p3W .p3Px,.p3Px{image-rendering:pixelated;vertical-align:middle}
.p3W .p3Map{overflow:auto;border:1px solid #ffffff22;border-radius:10px;padding:8px;max-height:360px}.p3W .p3N{cursor:pointer}
.p3Qd{border:1px solid #d4a01766;border-radius:10px;padding:8px 10px;margin:8px 0}.p3Qd summary{cursor:pointer;font-weight:700}.p3Qd label{display:flex;flex-direction:column;gap:3px;margin:6px 0;font-size:13px}.p3Qd .p3QGo{margin-top:8px;width:100%}
.p3W .p3PtL{font-size:12px;display:flex;align-items:center;gap:4px}.p3W .p3Ck{border:1px solid #c8553d88;background:#c8553d14;border-radius:10px;padding:8px 10px;font-size:13px;line-height:1.6;margin:6px 0}.p3W .p3Ck.ok{border-color:#3f8f6b88;background:#3f8f6b14}
.p3Lg{font-size:12px;opacity:.85;margin:0 0 6px}.p3Tg{display:inline-block;font-size:11px;font-weight:600;border-radius:6px;padding:1px 6px;vertical-align:middle}.p3Tg.m{background:#3f8f6b33;color:#9fe0bf}.p3Tg.n{background:#ffffff14;color:#cfc8bb}
#modal .p3Om{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin:6px 0}#modal .p3Om button{text-align:left;border:1px solid #ffffff22;background:#ffffff08;color:inherit;border-radius:10px;padding:8px 10px;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:2px}#modal .p3Om button.on{border-color:#d4a017;background:#d4a0171c}#modal .p3Om button.lk{opacity:.55}#modal .p3Om small{font-size:11.5px;opacity:.7}
#modal .p3Ch{border:1px solid #ffffff22;background:none;color:inherit;border-radius:8px;padding:4px 9px;cursor:pointer;font:inherit;font-size:12.5px}#modal .p3Ch.on{border-color:#d4a017;background:#d4a0171c}.p3Lk{font-size:11.5px;opacity:.8;cursor:pointer;border:1px dashed #ffffff44;border-radius:6px;padding:1px 6px}
.p3Ax{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:1}.p3Ax .p3CvPx{position:absolute;right:8px;top:30px;opacity:.95;filter:drop-shadow(0 2px 3px #000a)}.p3W .p3Fail{border-left:3px solid #c8553d88;padding-left:8px}.p3Ax .p3Tb{position:absolute;right:6px;bottom:4px;font-size:15px;filter:drop-shadow(0 1px 2px #000a)}
.p3Ax .p3Ar{position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 2px var(--a1)}.p3Ax.p3Gr .p3Ar{box-shadow:none;padding:2px;background:linear-gradient(135deg,var(--a1),var(--a2),var(--a3),var(--a1));background-size:300% 300%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);animation:p3kGr calc(var(--sp)*2) linear infinite}
.p3Ax.p3Gl{box-shadow:inset 0 0 18px color-mix(in srgb,var(--a1) 55%,transparent)}
.p3Ax>i{position:absolute;top:-20px;font-style:normal;opacity:0;animation:p3kFall var(--sp) linear infinite}
.p3A_fire>i{top:auto;bottom:-18px;animation-name:p3kRise}.p3A_meteor>i{animation-name:p3kMet}.p3A_leaf>i{animation-name:p3kLeaf}
.p3A_shine::after{content:'';position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,color-mix(in srgb,var(--a1) 45%,#fff0),transparent);animation:p3kShine var(--sp) ease-in-out infinite}
.p3A_pulse .p3Ar{animation:p3kPulse var(--sp) ease-in-out infinite}
.p3A_mist::after{content:'';position:absolute;inset:-20%;background:radial-gradient(40% 30% at 30% 60%,color-mix(in srgb,var(--a1) 35%,transparent),transparent),radial-gradient(35% 25% at 70% 40%,color-mix(in srgb,var(--a2) 30%,transparent),transparent);animation:p3kMist calc(var(--sp)*2) ease-in-out infinite alternate}
.p3A_bolt::after{content:'';position:absolute;inset:0;background:color-mix(in srgb,var(--a1) 40%,#fff0);opacity:0;animation:p3kBolt calc(var(--sp)*1.4) steps(1) infinite}
.p3Ax:not(.p3On),.p3Ax:not(.p3On) *,.p3Ax:not(.p3On)::after{animation-play-state:paused!important}
@keyframes p3kFall{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:.9}100%{transform:translateY(260px) rotate(200deg);opacity:0}}
@keyframes p3kRise{0%{transform:translateY(0) scale(.8);opacity:0}15%{opacity:.95}100%{transform:translateY(-200px) scale(1.2);opacity:0}}
@keyframes p3kMet{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(-220px,240px);opacity:0}}
@keyframes p3kLeaf{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:.9}50%{transform:translate(28px,130px) rotate(140deg)}100%{transform:translate(-10px,260px) rotate(300deg);opacity:0}}
@keyframes p3kShine{0%{left:-60%}60%,100%{left:130%}}@keyframes p3kPulse{0%,100%{box-shadow:inset 0 0 0 2px var(--a1)}50%{box-shadow:inset 0 0 0 2px var(--a1),inset 0 0 22px var(--a1)}}
@keyframes p3kMist{to{transform:translate(12%,-6%)}}@keyframes p3kBolt{0%,86%,90%,100%{opacity:0}88%,92%{opacity:1}}@keyframes p3kGr{to{background-position:300% 300%}}
@media (prefers-reduced-motion:reduce){.p3Ax *,.p3Ax::after{animation:none!important}.p3Ax>i{display:none}}
.p3Toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99998;background:#1d1a24;color:#f4efe6;border:1px solid #d4a017;border-radius:12px;padding:10px 14px;font-size:14px;max-width:88vw;box-shadow:0 6px 20px #0008}`;document.head.appendChild(c)}catch(e){}
window._pv3={pxImg:(s,z)=>pxImg(s,z),swSet,swList,shop,itAdd:()=>{const p=P3();p.it=p.it||[];if(p.it.length<6)p.it.push({n:'',ic:'🎁',d:'',pr:100,e:{}});rd()},fxHtml,fxSec,fxSet,tag,check,wgSet:v=>{const p=P3();p.wg=v?{n:'',c:[{k:'pt',op:'>=',v:3}],by:0,ok:'',no:''}:null;rd()},wgC:i=>{const w=P3().wg;if(!w)return;if(i<0){if(w.c.length<3)w.c.push({k:'pt',op:'>=',v:1})}else w.c.splice(i,1);rd()},sec,quick,quickGo,set,add,del,topt,rd,exLoad,pxSel:i=>{PXI=i;rd()},pxCol:i=>{PXC0=i;rd()},pxDn,pxMv,pxFill:v=>{const p=P3();if(p.px[PXI]!=null){p.px[PXI]=String(v).repeat(256);rd()}},
 pxFlip:()=>{const p=P3(),s=p.px[PXI];if(!s)return;let o='';for(let y=0;y<16;y++)o+=s.slice(y*16,y*16+16).split('').reverse().join('');p.px[PXI]=o;rd()},
 compose,fireTp,meet,rules,origin,yearRun,notify,lv:()=>({i:lvI(),pl:PL,cap:CAP[lvI()]}),pxURL,EX};
try{setTimeout(notify,4000)}catch(e){}
try{wReady('pv3')}catch(e){}})();
