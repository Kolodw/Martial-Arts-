// ============================================================
// /w/jade.js 💠 หยก & ของพิเศษ (ไม่ pay to win · เซิร์ฟเวอร์ตัดสินทุกอย่าง · BLOCK ทางเข้าใน app.js)
//  💠 หยก = เงินเติมล่วงหน้า 1 หยก = 1 บาท · ยอดอยู่ที่เซิร์ฟเวอร์ jd:<id> เท่านั้น (ในเครื่องเก็บแค่ค่าที่โชว์ล่าสุด)
//     เติม: /api/pay pk=jd50|jd100|jd300 (ตรวจสลิปอัตโนมัติเดิม) · ใช้: ?a=jdbuy {k} · ?a=jdgift {k} · ?a=ccset · ?a=evq
//  ✍️ ฝากตัวละครไว้ในนิยายคนอื่น (cc30 = 39 หยก/30 วัน): ออกแบบชื่อ ฉายา ประโยคติดปาก บท → ปนในรายชื่อ cast ทุกโลก
//     ฝั่งผู้เห็น: H.filter('choice') เติมประโยค + ป้าย "ออกแบบโดยผู้เล่น" · ?a=ccsee seen/fight/bond/meet (คนละครั้ง/วัน) → รายงานเดือนนี้ ?a=ccme
//  🖋️ เหตุการณ์ตามสั่ง (evq = 99 หยก · เดือนละ 5 เรื่องทั้งเว็บ): ส่งเรื่อง + ชื่อเครดิต → คิวในหน้าผู้ดูแล › 💰 สนับสนุน · ไม่ผ่าน = คืนหยกอัตโนมัติ
//  🎁 ของขวัญ: ซื้อตั๋วสุ่มเกิดเป็นโค้ด 8 ตัว → ลิงก์ /?g=โค้ด · ใช้ได้ครั้งเดียว · คนซื้อใช้เองไม่ได้ · 90 วัน
//  เปิด: jdOpen() · ร้านค้า แท็บ 💠 หยก · เมนู ☰ · ลิงก์ /?go=jade
// ============================================================
try{(()=>{if(window._jdx)return;window._jdx=1;
const $$=id=>document.getElementById(id);
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}};
const tst=t=>{try{toast(t)}catch(e){}};
const OK=()=>typeof onlineOK!=='undefined'&&onlineOK;
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const myName=()=>{try{return String((S&&S.name)||LSg('murim_lastName','')||'').slice(0,24)}catch(e){return''}};
const ERR={bal:'หยกไม่พอ',rate:'ช้าลงหน่อย ลองใหม่ในไม่กี่วินาที',item:'ไม่มีของนี้',day:'ซื้อของขวัญวันนี้ครบแล้ว',code:'สร้างโค้ดไม่สำเร็จ (คืนหยกแล้ว)',none:'ไม่พบโค้ดนี้ หรือถูกใช้ไปแล้ว',own:'โค้ดนี้คุณเป็นคนซื้อ ส่งให้เพื่อนใช้นะ',name:'ชื่อตัวละครสั้นเกินไป',notact:'ต้องซื้อสิทธิ์ก่อน',ban:'ตัวละครนี้ถูกปิดเพราะเนื้อหาไม่เหมาะสม',short:'เล่าเรื่องให้ยาวกว่านี้อีกนิด (อย่างน้อย 20 ตัวอักษร)',full:'เดือนนี้คิวเต็มแล้ว (5 เรื่อง) รอเดือนหน้านะ',blocked:'บัญชีนี้ใช้ไม่ได้',id:'ต้องออนไลน์ก่อน'};
const say=j=>tst(j&&ERR[j.err]?ERR[j.err]:'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้ง');
let D=null; // ข้อมูลล่าสุดจากเซิร์ฟเวอร์ (โชว์อย่างเดียว ไม่ใช้ตัดสินอะไร)
async function load(){try{const j=await api('jdget',{});if(j&&j.ok){D=j;LSs('murim_jdb',j.b)}return D}catch(e){return D}}

// ---------------------------------------------------------------- หน้าหลัก
const card=(ic,t,s,btn,on,cls)=>`<div class="jdCard ${cls||''}"><span class="jdI">${ic}</span><span class="jdT"><b>${t}</b><small>${s}</small></span>${btn?`<button class="pbtn" onclick="${on}">${btn}</button>`:''}</div>`;
window.jdOpen=async function(sec){if(!OK()){tst('ต้องออนไลน์ก่อน');return}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>💠 หยกและของพิเศษ</h3><p class="tag2" style="text-align:center">กำลังโหลด…</p>`,'jade');
 const d=await load();const M=$$('modal');if(!M||M.dataset.k!=='jade')return;if(!d){M.innerHTML=`<button class="xbtn" onclick="closeM()">✕</button><h3>💠 หยกและของพิเศษ</h3><p class="tag2">โหลดไม่สำเร็จ ลองใหม่อีกครั้ง</p>`;return}
 const it=d.it||{},cc=d.cc,act=cc&&cc.until>Date.now()&&!cc.ban;
 M.innerHTML=`<button class="xbtn" onclick="closeM()">✕</button><h3>💠 หยกและของพิเศษ</h3>
 <div class="jdBal"><span>💠</span><b>${(d.b|0).toLocaleString()}</b><small>หยก · 1 หยก = 1 บาท · ไม่เพิ่มพลังหรืออันดับ</small></div>
 <div class="jdSec">💳 เติมหยก <small>โอนครั้งเดียว ใช้ซื้อของชิ้นเล็กได้ทันทีไม่ต้องแนบสลิปทุกครั้ง</small></div>
 <div class="jdPk">${Object.entries(d.pk||{}).map(([k,v])=>`<button onclick="jdTop('${k}')"><b>${v[1]}</b><small>หยก</small><i>${v[0]} บาท</i>${v[1]>v[0]?`<em>+${v[1]-v[0]} ฟรี</em>`:''}</button>`).join('')}</div>
 <div class="jdSec">✍️ ฝากตัวละครไว้ในนิยายของคนอื่น</div>
 ${card('✍️',act?`${E(cc.n)}${cc.e?'「'+E(cc.e)+'」':''}`:'ออกแบบตัวละครของคุณ',act?`กำลังโผล่ในเกมคนอื่น · ถึง ${new Date(cc.until).toLocaleDateString('th-TH',{day:'numeric',month:'short'})}`:`ตั้งชื่อ ฉายา ประโยคติดปาก และบทที่อยากเล่น แล้วไปโผล่ในชีวิตของผู้เล่นคนอื่น · ${(it.cc30||{}).p||39} หยก/30 วัน`,act?'ดูรายงาน ›':'ออกแบบ ›',"jdCC()",'hot')}
 <div class="jdSec">🖋️ เหตุการณ์ตามสั่ง</div>
 ${card('🖋️','ส่งเรื่องของคุณเข้าเกม',`เล่าเรื่องจริง มุกในกลุ่ม หรือคนที่อยากให้อยู่ในเกม แล้วผู้พัฒนาเขียนเป็นเหตุการณ์ให้ทุกคนเล่น พร้อมชื่อคุณ · ${(it.evq||{}).p||99} หยก · เดือนนี้เหลือ ${d.evLeft|0}/5 ที่`,'ส่งเรื่อง ›',"jdEV()")}
 <div class="jdSec">🎲 ตั๋วสุ่มเกิด</div>
 ${['rr12','rr40'].map(k=>it[k]?card('🎲',E(it[k].t),`${it[k].p} หยก · เข้ากระเป๋าตั๋วทันที`,'ซื้อ',`jdBuy('${k}')`):'').join('')}
 ${it.lk1||it.lk10?`<div class="jdSec">🔒 ตั๋วล็อกชะตา</div><p class="tag2" style="margin:-2px 0 6px">ใช้ล็อกช่องกำเนิดตอนสุ่มเกิด และใช้เกิดตามรอยแบบนับอันดับ</p>${['lk1','lk10'].map(k=>it[k]?card('🔒',E(it[k].t),`${it[k].p} หยก · เข้ากระเป๋าทันที`,'ซื้อ',`jdBuy('${k}')`):'').join('')}`:''}
 <div class="jdSec">🎁 ของขวัญให้เพื่อน</div>
 ${['rr12','rr40'].map(k=>it[k]?card('🎁',`ของขวัญ: ${E(it[k].t)}`,`${it[k].p} หยก · ได้ลิงก์ไปส่งให้เพื่อน ใช้ได้ครั้งเดียว`,'ซื้อเป็นของขวัญ',`jdGift('${k}')`):'').join('')}
 <div class="jdRd"><input id="jdG" maxlength="8" placeholder="มีโค้ดของขวัญ? ใส่ตรงนี้"><button class="gbtn" onclick="jdUse($$v('jdG'))">รับ</button></div>
 <details class="jdLog"><summary>📜 ประวัติหยก</summary>${(d.l||[]).map(x=>`<div><small>${new Date(x.t).toLocaleDateString('th-TH',{day:'numeric',month:'short'})}</small><span>${E(x.w)}</span><b class="${x.d>=0?'p':'m'}">${x.d>=0?'+':''}${x.d}</b></div>`).join('')||'<p class="tag2">ยังไม่มีรายการ</p>'}</details>
 <p class="tag2" style="font-size:11px">ทุกอย่างในหน้านี้เป็นของตกแต่งและความสะดวก ไม่มีผลต่อพลัง อันดับ หรือผลการเล่น · ยอดหยกเก็บที่เซิร์ฟเวอร์ ผูกกับบัญชีนี้</p>`;
 if(sec==='cc')jdCC();else if(sec==='ev')jdEV()};
window.$$v=id=>{const e=$$(id);return e?e.value:''};

// ---------------------------------------------------------------- 💳 เติมหยก (ใช้ /api/pay เดิม)
const shrink=f=>new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);let q=.88,d=cv.toDataURL('image/jpeg',q);while(d.length>2.8e6&&q>.4){q-=.1;d=cv.toDataURL('image/jpeg',q)}res(d)};im.onerror=()=>res(null);im.src=fr.result};fr.onerror=()=>res(null);fr.readAsDataURL(f)});
const PMSG={noslip:'อ่านสลิปไม่ได้ ลองแคปให้เห็นทั้งใบ (ต้องเห็น QR) แล้วลองใหม่',dup:'สลิปนี้เคยถูกใช้แล้ว',old:'สลิปเก่าเกินไป (ต้องโอนภายใน 3 ชั่วโมง)',rate:'ส่งถี่เกินไป รอสักครู่',img:'ไฟล์รูปไม่ถูกต้อง',unavailable:'ระบบตรวจสลิปปิดอยู่ชั่วคราว'};
window.jdTop=function(pk){const P=(D&&D.pk||{})[pk];if(!P)return;
 modal(`<button class="xbtn" onclick="jdOpen()">✕</button><h3>💠 เติม ${P[1]} หยก</h3>
 <div style="text-align:center"><div style="font-size:26px;font-weight:900;color:#7ad0ff">${P[0]} บาท</div>
 <img loading="lazy" src="donate-qr.jpg" alt="QR พร้อมเพย์" style="max-width:100%;max-height:34vh;border-radius:10px;background:#fff;margin-top:6px" draggable="false">
 <p style="margin:8px 0 2px">1) สแกนโอน <b>${P[0]} บาท</b> ตรงยอดเป๊ะ</p><p class="tag2">2) แนบสลิปแล้วกดส่ง · ระบบตรวจอัตโนมัติ หยกเข้าทันที</p>
 <a class="gbtn" href="donate-qr.jpg" download="qr-1inanovel.jpg">⬇️ บันทึกรูป QR</a></div>
 <label class="supl">🧾 แนบสลิป<input id="jdImg" type="file" accept="image/*"></label>
 <button class="pbtn" style="width:100%;margin-top:8px" onclick="jdPaid(this,'${pk}')">📨 ส่งสลิป</button>
 <p class="tag2">ถ้าโอนไม่ครบ ยอดจะเก็บไว้ 48 ชม. ให้โอนส่วนที่ขาดได้ · ถ้าตรวจอัตโนมัติไม่ได้ แจ้งบั๊กพร้อมสลิป</p>`,'jdtop')};
window.jdPaid=async function(btn,pk){const f=$$('jdImg')&&$$('jdImg').files&&$$('jdImg').files[0];if(!f)return tst('แนบสลิปก่อนนะ');btn.disabled=true;btn.textContent='⏳ กำลังตรวจสลิป…';let j=null;
 try{const img=await shrink(f);if(!img)throw 0;const r=await fetch('/api/pay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:pid,pk,n:myName(),img})});j=await r.json().catch(()=>null)}catch(e){j=null}
 if(j&&j.ok){btn.textContent='✅ หยกเข้าแล้ว!';tst('✅ เติมหยกสำเร็จ ขอบคุณที่สนับสนุนครับ 💛');try{sfx('good')}catch(e){}setTimeout(()=>jdOpen(),900);return}
 btn.disabled=false;btn.textContent='📨 ส่งสลิป';tst(j&&j.st==='short'?`โอนยังไม่ครบ ขาดอีก ${j.left} บาท (ยอดเก็บไว้ 48 ชม.)`:j&&j.st==='amount'&&j.need?'ยอดในสลิปไม่ตรง ต้องโอน '+j.need+' บาทพอดี':j&&PMSG[j.st]?PMSG[j.st]:'ตรวจสลิปไม่สำเร็จ ลองใหม่อีกครั้ง หรือแจ้งบั๊กพร้อมสลิป')};

// ---------------------------------------------------------------- 🎲 ซื้อเอง / 🎁 ของขวัญ
let busy=0;const once=async f=>{if(busy)return;busy=1;try{await f()}finally{setTimeout(()=>busy=0,600)}};
window.jdBuy=k=>once(async()=>{const it=(D&&D.it||{})[k];if(!it)return;if(!confirmJ(`ใช้ ${it.p} หยก ซื้อ${it.t}?`))return;const j=await api('jdbuy',{k});if(j&&j.ok){if(j.ty==='lk'){tst(`🔒 ได้ตั๋วล็อกชะตา ${j.got} ใบ (มีทั้งหมด ${j.lk} ใบ)`);try{if(window._LK)_LK.c=j.lk}catch(e){}jdOpen();return}tst(`🎲 ได้ตั๋วสุ่มเกิด ${j.got} ใบ (มีทั้งหมด ${j.rr} ใบ)`);try{window._RR&&(window._RR.c=null)}catch(e){}jdOpen()}else say(j)});
window.jdGift=k=>once(async()=>{const it=(D&&D.it||{})[k];if(!it)return;if(!confirmJ(`ใช้ ${it.p} หยก ซื้อ${it.t} เป็นของขวัญ?`))return;const j=await api('jdgift',{k,n:myName()});if(!j||!j.ok)return say(j);
 const M=LSg('murim_gfmine',[]);M.unshift({c:j.code,n:j.n,t:Date.now()});LSs('murim_gfmine',M.slice(0,30));giftBox(j.code,j.n)});
function confirmJ(t){try{return confirm(t)}catch(e){return true}}
const glink=c=>location.origin.replace(/\/$/,'')+'/?g='+c;
function giftBox(c,n){modal(`<button class="xbtn" onclick="jdOpen()">✕</button><h3>🎁 ของขวัญพร้อมส่ง</h3><p class="tag2" style="text-align:center">ตั๋วสุ่มเกิด ${n} ใบ · ใช้ได้ครั้งเดียว · หมดอายุใน 90 วัน · คุณใช้เองไม่ได้</p>
 <div class="jdCode">${E(c.toUpperCase())}</div><input class="jdLink" readonly value="${E(glink(c))}" onclick="this.select()">
 <div class="jdBt"><button class="pbtn" onclick="jdShareG('${c}',${n})">📤 ส่งให้เพื่อน</button><button class="gbtn" onclick="jdCopyG('${c}',${n})">📋 คัดลอก</button></div>
 <p class="tag2">ถ้าเปิดแจ้งเตือนไว้ จะเด้งบอกเมื่อเพื่อนกดรับ</p>`,'jdgift')}
const gmsg=n=>`🎁 ${myName()||'เพื่อน'} ส่งตั๋วสุ่มเกิด ${n} ใบให้คุณใน 1 ใน นวนิยาย กดลิงก์เพื่อรับ 👇`;
window.jdShareG=async(c,n)=>{try{if(navigator.share){await navigator.share({title:'ของขวัญ · 1 ใน นวนิยาย',text:gmsg(n),url:glink(c)});return}}catch(e){if(e&&e.name==='AbortError')return}jdCopyG(c,n)};
window.jdCopyG=async(c,n)=>{try{await navigator.clipboard.writeText(gmsg(n)+'\n'+glink(c));tst('📋 คัดลอกแล้ว')}catch(e){tst('กดค้างที่ลิงก์เพื่อคัดลอก')}};
window.jdUse=g=>once(async()=>{g=String(g||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(g.length!==8)return tst('โค้ดต้องมี 8 ตัว');if(!OK())return tst('ต้องออนไลน์ก่อน');const j=await api('gfuse',{g});
 if(j&&j.ok){try{closeM()}catch(e){}modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🎁 ได้รับของขวัญ!</h3><div class="jdBal"><span>🎲</span><b>+${j.n}</b><small>ตั๋วสุ่มเกิดจาก ${E(j.fn)} · ตอนนี้มี ${j.rr} ใบ</small></div><button class="pbtn" style="width:100%" onclick="closeM()">เยี่ยม!</button>`,'jdgot');try{sfx('good')}catch(e){}try{window._RR&&(window._RR.c=null)}catch(e){}}else say(j)});
try{const q=new URLSearchParams(location.search),g=(q.get('g')||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(g.length===8){q.delete('g');try{history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}
 let t=0;const go=()=>{if(OK())modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🎁 มีคนส่งของขวัญให้คุณ</h3><p class="tag2" style="text-align:center">โค้ด <b>${E(g.toUpperCase())}</b> · ตั๋วสุ่มเกิดสำหรับชีวิตถัดไป</p><button class="pbtn" style="width:100%" onclick="jdUse('${g}')">🎁 รับของขวัญ</button>`,'jdgot');else if(++t<20)setTimeout(go,1500)};setTimeout(go,3500)}}catch(e){}

// ---------------------------------------------------------------- ✍️ ตัวละครของฉัน
window.jdCC=async function(){const j=await api('ccme',{}).catch(()=>null);const c=(j&&j.cc)||{},act=c.until>Date.now()&&!c.ban,R=(D&&D.roles)||{master:'อาจารย์',rival:'คู่ปรับ',villain:'ตัวร้าย',lover:'คนรัก',helper:'ผู้ช่วยเหลือ',wander:'คนพเนจร'},p=((D&&D.it||{}).cc30||{}).p||39;
 const st=o=>`<div class="jdSt"><div><b>${o.seen|0}</b><small>โผล่ในชีวิตคนอื่น</small></div><div><b>${o.fight|0}</b><small>ถูกท้าสู้/ฆ่า</small></div><div><b>${o.bond|0}</b><small>ผูกมิตร/รับเป็นศิษย์</small></div><div><b>${o.meet|0}</b><small>คุยแล้วจากกัน</small></div></div>`;
 modal(`<button class="xbtn" onclick="jdOpen()">✕</button><h3>✍️ ตัวละครของฉันในนิยายคนอื่น</h3>
 ${c.ban?'<p class="tag2" style="color:#ff8a8a">ตัวละครนี้ถูกปิดเพราะเนื้อหาไม่เหมาะสม</p>':''}
 ${act?`<div class="jdSec">📊 เดือนนี้</div>${st(j.now||{})}<div class="jdSec">เดือนที่แล้ว</div>${st(j.last||{})}<p class="tag2">นับผู้เล่นละครั้งต่อวัน · ใช้สิทธิ์ได้ถึง ${new Date(c.until).toLocaleDateString('th-TH',{day:'numeric',month:'long'})}</p>`:`<p class="tag2">ตัวละครของคุณจะไปโผล่เป็นอาจารย์ คู่ปรับ ตัวร้าย หรือคนรัก ในชีวิตของผู้เล่นคนอื่นทุกโลก พร้อมประโยคติดปากที่คุณเขียน และป้าย "ออกแบบโดยผู้เล่น" · ไม่มีผลต่อพลังของใคร</p>`}
 <div class="jdF"><label>ชื่อตัวละคร<input id="ccN" maxlength="16" value="${E(c.n||myName())}"></label>
 <label>ฉายา <small>(ไม่ใส่ก็ได้)</small><input id="ccE" maxlength="20" value="${E(c.e||'')}" placeholder="เช่น ดาบไร้เงา"></label>
 <label>ประโยคติดปาก<input id="ccQ" maxlength="60" value="${E(c.q||'')}" placeholder="เช่น ข้าไม่เคยแพ้ ข้าแค่ยังไม่ชนะ"></label>
 <label>บทที่อยากเล่น<select id="ccR">${Object.entries(R).map(([k,v])=>`<option value="${k}"${c.r===v||c.r===k?' selected':''}>${E(v)}</option>`).join('')}</select></label></div>
 <p class="tag2" style="font-size:11px">ห้ามคำหยาบ ลิงก์ หรือชื่อคนจริงที่ไม่ใช่ตัวเอง · ผู้ดูแลลบได้ถ้าไม่เหมาะสม (ไม่คืนหยก)</p>
 <div class="jdBt">${act?`<button class="gbtn" onclick="jdCCsave(0)">💾 บันทึกการแก้ไข</button>`:''}<button class="pbtn" onclick="jdCCsave(1)">${act?`➕ ต่อเวลา 30 วัน · ${p} หยก`:`✍️ ส่งตัวละครเข้านิยาย · ${p} หยก`}</button></div>`,'jdcc')};
window.jdCCsave=buy=>once(async()=>{const nm=$$v('ccN').trim(),e=$$v('ccE').trim(),q=$$v('ccQ').trim(),r=$$v('ccR');if(nm.length<2)return tst('ตั้งชื่อตัวละครก่อน');
 if(buy&&!confirmJ(`ใช้ ${((D&&D.it||{}).cc30||{}).p||39} หยก ส่งตัวละครเข้านิยายคนอื่น 30 วัน?`))return;
 const j=await api('ccset',{nm,e,q,r,buy:buy?1:0});if(j&&j.ok){tst(buy?'✍️ ส่งตัวละครเข้านิยายแล้ว จะเริ่มโผล่ภายใน 15 นาที':'💾 บันทึกแล้ว');await load();jdCC()}else say(j)});

// ---------------------------------------------------------------- 🖋️ เหตุการณ์ตามสั่ง
window.jdEV=async function(){const j=await api('evmine',{}).catch(()=>null),L=(j&&j.l)||[],p=((D&&D.it||{}).evq||{}).p||99,left=D?D.evLeft|0:0,stN={wait:'⏳ รอคิว',doing:'✍️ กำลังเขียน',done:'✅ ลงเกมแล้ว',no:'❌ ไม่ผ่าน · คืนหยกแล้ว'};
 modal(`<button class="xbtn" onclick="jdOpen()">✕</button><h3>🖋️ เหตุการณ์ตามสั่ง</h3>
 <p class="tag2">เล่าเรื่องที่อยากให้อยู่ในเกม (เรื่องจริง มุกในกลุ่มเพื่อน ตัวละครที่อยากเจอ ฉากที่อยากเล่น) ผู้พัฒนาจะเขียนเป็นเหตุการณ์ที่มีตัวเลือก ใส่ในเกมให้ทุกคนเจอ พร้อมบรรทัด <b>"เรื่องโดย …"</b><br>เดือนละ 5 เรื่องทั้งเว็บ · เหลือ <b>${left}</b> ที่ · ถ้าเรื่องไม่เหมาะสม คืนหยกเต็มจำนวน</p>
 <div class="jdF"><label>เรื่องของคุณ<textarea id="evT" maxlength="500" rows="5" placeholder="เช่น อยากให้มีเหตุการณ์ที่เพื่อนสมัยเด็กกลับมาทวงเงิน 20 บาทที่ยืมไปตอน ป.4 แล้วมีตัวเลือกให้คืนเป็นทองทั้งก้อน"></textarea></label>
 <label>ชื่อที่ให้ขึ้นเครดิต<input id="evC" maxlength="24" value="${E(myName())}"></label></div>
 <button class="pbtn" style="width:100%" ${left?'':'disabled'} onclick="jdEVsend()">${left?`🖋️ ส่งเรื่อง · ${p} หยก`:'เดือนนี้คิวเต็มแล้ว'}</button>
 ${L.length?`<div class="jdSec">เรื่องของฉัน</div>${L.map(x=>`<div class="jdEv"><b>${stN[x.st]||x.st}</b><small>${new Date(x.t).toLocaleDateString('th-TH',{day:'numeric',month:'short'})}</small><p>${E(x.txt)}</p></div>`).join('')}`:''}`,'jdev')};
window.jdEVsend=()=>once(async()=>{const txt=$$v('evT').trim(),cr=$$v('evC').trim();if(txt.length<20)return tst(ERR.short);if(!confirmJ(`ใช้ ${((D&&D.it||{}).evq||{}).p||99} หยก ส่งเรื่องนี้?`))return;
 const j=await api('evq',{txt,cr});if(j&&j.ok){tst('🖋️ ส่งเรื่องแล้ว ผู้พัฒนาจะแจ้งเมื่อเรื่องเข้าเกม');await load();jdEV()}else say(j)});

// ---------------------------------------------------------------- ✍️ ฝั่งผู้เล่นที่เจอตัวละครออกแบบ
const PCL=()=>{try{const C=window._cast&&_cast.C&&_cast.C();if(!C)return[];const o=[];for(const k in C)(C[k]||[]).forEach(x=>{if(x&&x.pc&&x.ci&&!o.some(y=>y.ci===x.ci))o.push(x)});return o}catch(e){return[]}};
let NOW=null;
const see=(ci,k)=>{try{if(OK())api('ccsee',{ci,k}).catch(()=>{})}catch(e){}};
H.filter('choice','jd-cc',a=>{try{if(!a||!a.text)return a;const L=PCL();if(!L.length)return a;const t=String(a.text);
 const x=L.find(x=>t.includes('<b>'+E(x.n)+'</b>'));if(!x||t.includes('jdQ'))return a;
 const add=(x.q?`<br><span class="jdQ">💬 “${E(x.q)}”</span>`:'')+`<br><span class="csTag jdTag">✍️ ตัวละครออกแบบโดยผู้เล่น · บท${E(x.r||'')}</span>`;a.text=t+add;
 // หน้าตัวเลือกแบบนิยาย (ห่อชั้นนอก) วาดจากข้อความต้นฉบับ → เติมลงจอตรงๆ หลังวาด
 const put=()=>{try{const M=$$('modal');if(!M||M.dataset.k!=='choice'||M.querySelector('.jdQ,.jdTag'))return;const p=M.querySelector('.nvStory')||[...M.querySelectorAll('p')].find(e=>e.innerHTML.includes('<b>'+E(x.n)+'</b>'));if(p&&p.innerHTML.includes(E(x.n)))p.insertAdjacentHTML('beforeend',add)}catch(e){}};[60,300,900].forEach(ms=>setTimeout(put,ms));
 NOW={ci:x.ci,title:String(a.title||'')};see(x.ci,'seen')}catch(e){}return a});
H.on('picked','jd-cc',({title,opt})=>{try{if(!NOW||String(title||'')!==NOW.title)return;const s=String((opt&&(opt.t||opt.s))||'')+' '+String((opt&&opt.s)||'');
 const k=/ฆ่า|สู้|ฟัน|ดวล|โจมตี|ท้า|แก้แค้น|ล้าง|ขุด/.test(s)?'fight':/ช่วย|ศิษย์|เพื่อน|รัก|สาบาน|คารวะ|ตอบแทน|ธูป|ผูก|รับ/.test(s)?'bond':'meet';see(NOW.ci,k);NOW=null}catch(e){}});

// ---------------------------------------------------------------- ทางเข้า
H.on('menu','jd',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.jdMB'))return;const b=+LSg('murim_jdb',0)||0;
 g.insertAdjacentHTML('beforeend',`<button class="opt jdMB" onclick="closeM();jdOpen()">💠 หยกและของพิเศษ<small>${b?b+' หยก · ':''}ตัวละครในนิยายคนอื่น · ของขวัญ</small></button>`)}catch(e){}});
try{const _g=window.goOpen;if(typeof _g==='function'&&!_g._jd){const w=function(g){if(g==='jade')return jdOpen();return _g.apply(this,arguments)};w._jd=1;window.goOpen=w;try{goOpen=w}catch(e){}}}catch(e){}

// ---------------------------------------------------------------- CSS
const st=document.createElement('style');st.textContent=`
#modal[data-k="jade"] .jdBal,#modal[data-k="jdgot"] .jdBal{display:flex;flex-direction:column;align-items:center;padding:14px;border-radius:16px;background:radial-gradient(120% 90% at 50% 0%,#14384a,#0d1420);border:1px solid #7ad0ff55;margin:6px 0 10px}
#modal[data-k="jade"] .jdBal span,#modal[data-k="jdgot"] .jdBal span{font-size:26px}#modal[data-k="jade"] .jdBal b,#modal[data-k="jdgot"] .jdBal b{font-size:34px;color:#9ae6ff;line-height:1.1}#modal[data-k="jade"] .jdBal small,#modal[data-k="jdgot"] .jdBal small{opacity:.75;font-size:11.5px;text-align:center}
#modal[data-k="jade"] .jdSec,#modal[data-k="jdcc"] .jdSec,#modal[data-k="jdev"] .jdSec{margin:14px 0 6px;font-weight:700;font-size:14px}#modal[data-k="jade"] .jdSec small{display:block;font-weight:400;opacity:.65;font-size:11px}
#modal[data-k="jade"] .jdPk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#modal[data-k="jade"] .jdPk button{position:relative;display:flex;flex-direction:column;align-items:center;padding:12px 4px 10px;border-radius:14px;background:#141a26;border:1px solid #2e4a66;color:inherit}
#modal[data-k="jade"] .jdPk b{font-size:24px;color:#9ae6ff}#modal[data-k="jade"] .jdPk small{opacity:.7;font-size:11px}#modal[data-k="jade"] .jdPk i{font-style:normal;margin-top:6px;padding:4px 10px;border-radius:9px;background:#22324a;font-weight:700;font-size:13px}
#modal[data-k="jade"] .jdPk em{position:absolute;top:-8px;right:-4px;font-style:normal;font-size:10px;padding:2px 6px;border-radius:9px;background:#ffd56a;color:#1a1200;font-weight:700}
#modal[data-k="jade"] .jdCard{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:#151320;border:1px solid #2e2a40;margin-bottom:6px}
#modal[data-k="jade"] .jdCard.hot{border-color:#ffd56a77;background:linear-gradient(135deg,#2a2210,#151320)}
#modal[data-k="jade"] .jdI{font-size:26px;flex:0 0 auto}#modal[data-k="jade"] .jdT{flex:1;display:flex;flex-direction:column;min-width:0}#modal[data-k="jade"] .jdT small{opacity:.72;font-size:11.5px;line-height:1.4}
#modal[data-k="jade"] .jdCard .pbtn{width:auto;flex:0 0 auto;margin:0;padding:8px 12px;font-size:13px}
#modal[data-k="jade"] .jdRd{display:flex;gap:6px;margin:10px 0}#modal[data-k="jade"] .jdRd input{flex:1;min-width:0;padding:9px 10px;border-radius:10px;border:1px solid #ffffff2a;background:#0006;color:inherit;text-transform:uppercase;letter-spacing:1px}#modal[data-k="jade"] .jdRd .gbtn{width:auto;margin:0}
#modal[data-k="jade"] .jdLog{margin:10px 0}#modal[data-k="jade"] .jdLog>div{display:flex;gap:8px;align-items:center;font-size:12px;padding:4px 0;border-bottom:1px solid #ffffff10}
#modal[data-k="jade"] .jdLog span{flex:1}#modal[data-k="jade"] .jdLog b.p{color:#7ad08a}#modal[data-k="jade"] .jdLog b.m{color:#ff9a9a}
#modal[data-k="jdgift"] .jdCode{text-align:center;font-size:30px;font-weight:900;letter-spacing:4px;color:#ffd56a;margin:10px 0}
#modal[data-k="jdgift"] .jdLink{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #ffffff2a;background:#0006;color:inherit;font-size:12px}
#modal[data-k="jdgift"] .jdBt,#modal[data-k="jdcc"] .jdBt{display:flex;gap:8px;margin-top:10px}#modal[data-k="jdgift"] .jdBt button,#modal[data-k="jdcc"] .jdBt button{flex:1;margin:0}
#modal[data-k="jdcc"] .jdSt{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#modal[data-k="jdcc"] .jdSt>div{display:flex;flex-direction:column;align-items:center;padding:8px 2px;border-radius:12px;background:#ffffff0a;text-align:center}
#modal[data-k="jdcc"] .jdSt b{font-size:22px;color:#ffd56a}#modal[data-k="jdcc"] .jdSt small{font-size:10px;opacity:.75;line-height:1.3}
#modal[data-k="jdcc"] .jdF,#modal[data-k="jdev"] .jdF{display:flex;flex-direction:column;gap:8px;margin:10px 0}
#modal[data-k="jdcc"] .jdF label,#modal[data-k="jdev"] .jdF label{display:flex;flex-direction:column;gap:4px;font-size:13px}
#modal[data-k="jdcc"] .jdF input,#modal[data-k="jdcc"] .jdF select,#modal[data-k="jdev"] .jdF input,#modal[data-k="jdev"] .jdF textarea{padding:9px 10px;border-radius:10px;border:1px solid #ffffff2a;background:#0006;color:inherit;font:inherit;font-size:14px}
#modal[data-k="jdev"] .jdEv{padding:8px 10px;border-radius:10px;background:#ffffff08;margin-bottom:6px;font-size:12.5px}#modal[data-k="jdev"] .jdEv small{margin-left:8px;opacity:.6}#modal[data-k="jdev"] .jdEv p{margin:4px 0 0;opacity:.85;white-space:pre-wrap}
#modal .jdQ{display:inline-block;margin-top:6px;padding:6px 10px;border-radius:10px;background:#ffd56a14;border-left:3px solid #ffd56a;font-style:italic}
#modal .jdTag{background:#ffd56a22!important;color:#ffd56a!important}
`;document.head.appendChild(st);
window._jd={load,PCL};
})()}catch(e){console.error('jade',e)}
try{wReady('jade')}catch(e){}
