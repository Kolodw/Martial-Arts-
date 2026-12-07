// ============================================================
// /w/pv11.js 📖 คำอธิบายโลก + 🌱 โหมดสร้างง่าย (ใช้ร่วมกับ w/pv.js)
//  คำอธิบาย: คำถามนำ 3 ข้อ → เรียงเป็นคัมภีร์โลก (F.x.lo · ช่องเดิมของแท็บปก) · "ร่างให้จากที่ตั้งไว้" (แม่แบบประโยค ไม่ใช่ AI)
//            เตือนก่อนเปิดโลกถ้ายังไม่มีคำอธิบาย (ไม่บังคับ) · ฟิลด์ F.x.dq เก็บคำตอบในเครื่อง (เซิร์ฟเวอร์เก็บแค่ lo)
//  โหมดง่าย: ตัวช่วยสร้าง/แม่แบบจัดเต็ม · ชิป "ของเด่นของโลก" เปิด/ปิดระบบจากแท็บละเอียดทีละอย่าง (เติมเฉพาะส่วนนั้น ไม่ทับส่วนอื่น) · อารมณ์เพลง
// ============================================================
(function(){if(window._pv11)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=a=>a[Math.floor(Math.random()*a.length)];
const F=()=>T_(()=>_pv._f())||null,rd=()=>T_(()=>_pv.rd());
const LOM=()=>[600,900,1200,1600][T_(()=>_pv.tier())|0]||600;
// =================================================================== 📖 คำอธิบายโลก
const Q=[['a',L('🌏 โลกนี้เป็นที่แบบไหน','🌏 What is this place like?'),L('เช่น เมืองท่าที่หมอกไม่เคยจาง ใครออกเรือแล้วไม่เคยกลับ','e.g. a port town where the fog never lifts')],
 ['b',L('🧍 ผู้เล่นเกิดมาเป็นใคร เจออะไร','🧍 Who do you start as, and what do you face?'),L('เช่น ลูกคนแจวเรือ ที่พ่อหายไปในหมอกตอนอายุ 7 ขวบ','e.g. a ferryman’s child whose father vanished in the fog')],
 ['c',L('✨ อะไรทำให้โลกนี้ไม่เหมือนที่อื่น','✨ What makes it different?'),L('เช่น ทุกคนได้ยินเสียงคนตายตอนน้ำขึ้น แต่ห้ามตอบ','e.g. at high tide everyone hears the dead — answering is forbidden')]];
const DQ=()=>{const f=F();f.x=f.x||{};return f.x.dq=f.x.dq||{a:'',b:'',c:''}};
const compose=d=>[d.a,d.b,d.c].map(s=>String(s||'').trim()).filter(Boolean).join('\n\n');
function has(){const f=F()||{};return!!(String((f.x||{}).lo||'').trim()||String(f.d||'').trim().length>=20)}
let LONG=0;
function box(){const f=F();if(!f)return'';f.x=f.x||{};const d=DQ(),lo=String(f.x.lo||''),man=lo&&lo!==compose(d),mx=LOM();
 return`<div class="p11B" id="p11B"><h4>📖 ${L('คำอธิบายโลก','About this world')} ${has()?'':`<small class="p11Need">${L('ยังว่าง','empty')}</small>`}</h4><p class="pvSub">${L('ผู้เล่นอ่านก่อนเลือกเล่น และขึ้นเป็นฉากเปิดตอนเริ่มชีวิต · ตอบสั้นๆ ข้อละประโยคก็พอ','Players read this before choosing, and it opens each life · one sentence each is enough')}</p>
 ${man&&!LONG?`<p class="pvSub">✏️ ${L('คำอธิบายนี้เขียนเองแบบยาวไว้แล้ว','You wrote a long description')} <button type="button" class="pvSm" onclick="_pv11.long(1)">${L('แก้','Edit')}</button></p>`:Q.map(([k,t,ph])=>`<label class="pvLb p11Q">${t}<textarea rows="3" maxlength="${Math.floor(mx/3)}" placeholder="${E(ph)}" oninput="_pv11.q('${k}',this.value)">${E(d[k]||'')}</textarea></label>`).join('')}
 <div class="p11R"><button type="button" class="pvSm" onclick="_pv11.draft()">✍️ ${L('ร่างให้จากที่ตั้งไว้','Draft from my settings')}</button><button type="button" class="pvSm" onclick="_pv11.long(${LONG?0:1})">${LONG?L('↩️ กลับไปตอบ 3 ข้อ','↩️ Back to 3 questions'):L('📝 เขียนเองแบบยาว','📝 Write it long-form')}</button><small class="p11N" id="p11N">${lo.length}/${mx}</small></div>
 ${LONG?`<textarea class="pvLo p11Lo" rows="7" maxlength="${mx}" placeholder="${L('ประวัติ ตำนาน กฎของโลก…','History, legends, rules…')}" oninput="_pv11.lo(this.value)">${E(lo)}</textarea>`:''}</div>`}
function q(k,v){const f=F(),d=DQ();d[k]=v;f.x.lo=compose(d).slice(0,LOM());const n=document.getElementById('p11N');if(n)n.textContent=`${f.x.lo.length}/${LOM()}`;const nd=document.querySelector('#p11B .p11Need');if(nd&&has())nd.remove()}
function lo(v){const f=F();f.x.lo=String(v).slice(0,LOM());const n=document.getElementById('p11N');if(n)n.textContent=`${f.x.lo.length}/${LOM()}`}
function long(on){LONG=on?1:0;rd()}
// ✍️ ร่างจากสิ่งที่ตั้งไว้ทุกแท็บ (แม่แบบประโยค)
function draft(){const f=F();if(!f)return;T_(()=>_pv.ev('bdraft'));const x=f.x||{},B=T_(()=>_pv.D.BASE[f.b])||{n:''},G=T_(()=>_pv.D.GOAL[f.g])||null,p6=x.p6||{},p7=x.p7||{},p8=x.p8||{},w5=x.w5||{},vn=T_(()=>f.v.n)||'',nm=f.n||L('โลกนี้','this world');
 const fam=(p7.fam||[]).map(q=>q.n).filter(Boolean),fac=[].concat((p7.fac||[]).map(q=>q.n),(x.fa||[]).map(q=>q.n)).filter(Boolean),race=(p8.race||[]).map(q=>q.n).filter(Boolean),law=(p8.law||[]).map(q=>q.n).filter(Boolean),dun=(p7.dun||[]).map(q=>q.n).filter(Boolean),dv=(w5.dv||[]).filter(q=>q.ty!=='me'&&q.n).map(q=>q.n),me=(w5.dv||[]).find(q=>q.ty==='me');
 const a=[L(`${nm}คือ${B.n||'โลก'}ที่${rp(['ไม่มีใครปลอดภัยจริง','ทุกการตัดสินใจมีราคา','คนธรรมดาถูกเหยียบเป็นเรื่องปกติ','ความลับสำคัญกว่าดาบ'])}`,`${nm} is a world where ${rp(['no one is truly safe','every choice has a price','secrets matter more than swords'])}`),
  fac.length>=2?L(`อำนาจถูกแบ่งระหว่าง${fac.slice(0,2).join(' กับ ')}`,`power is split between ${fac.slice(0,2).join(' and ')}`):fam.length?L(`${fam[0]}คือชื่อที่ทุกคนต้องก้มหัวให้`,`${fam[0]} is a name everyone bows to`):'',
  race.length>=2?L(`${race.slice(0,3).join(' และ')}อยู่ร่วมแผ่นดินเดียวกันแบบไม่ไว้ใจกัน`,`${race.slice(0,3).join(', ')} share the land without trust`):''].filter(Boolean).join(EN()?'. ':' ');
 const hr=T_(()=>x.hr.n)||'';const b=[me?L(`คุณไม่ได้เกิดที่นี่ — คุณมาจาก${me.fr||'อีกโลกหนึ่ง'}`,`You weren’t born here — you came from ${me.fr||'another world'}`):hr?L(`คุณคือ${hr}`,`You are ${hr}`):L(`คุณเกิดมาเป็น${rp(['คนธรรมดาที่ไม่มีใครจำชื่อได้','เด็กที่ถูกทิ้งไว้หน้าประตูวัด','ลูกของตระกูลที่ล่มสลาย'])}`,`You are born ${rp(['a nobody','an abandoned child','heir to a fallen house'])}`),
  p6.sy&&p6.sy.on?L(`พร้อมระบบลึกลับชื่อ「${p6.sy.n||'ระบบ'}」ที่สั่งงานคุณ`,`with a mysterious System, “${p6.sy.n||'System'}”`):p6.ai&&p6.ai.on?L(`และมีเสียงของ${p6.ai.n||'ใครบางคน'}ดังอยู่ในหัว`,`and ${p6.ai.n||'someone'}’s voice lives in your head`):'',
  vn?L(`ระหว่างทาง คุณจะต้องเจอ${vn}`,`Sooner or later you will face ${vn}`):'',G?L(`และสิ่งที่คุณต้องทำคือ${G.n}`,`and your goal: ${G.n}`):''].filter(Boolean).join(EN()?'. ':' ');
 const c=[law.length?L(`ที่นี่มีกฎที่โลกอื่นไม่มี เช่น「${law.slice(0,2).join('」และ「')}」`,`Laws here: ${law.slice(0,3).join(' · ')}`):'',p8.rm&&p8.rm.b?L(`มีอีกโลกซ้อนอยู่ชื่อ${p8.rm.b}`,`A twin realm, ${p8.rm.b}, lies beneath`):'',dun.length?L(`${dun[0]}รอคนกล้าลงไป`,`${dun[0]} waits for the brave`):'',dv.length?L(`บางครั้ง${dv[0]}ก็โผล่มาจากมิติอื่น`,`and sometimes ${dv[0]} arrives from elsewhere`):'',(p8.gq&&p8.gq.n)?L(`ผู้เล่นทุกคนกำลังช่วยกัน${p8.gq.n}`,`every player is working toward ${p8.gq.n}`):''].filter(Boolean).join(EN()?'. ':' ')||L('ทุกชีวิตในโลกนี้ทิ้งรอยไว้ให้คนรุ่นหลังเจอ','every life here leaves traces for those who come after');
 const d=DQ(),all=d.a&&d.b&&d.c;if(all||!d.a)d.a=a;if(all||!d.b)d.b=b;if(all||!d.c)d.c=c;f.x.lo=compose(d).slice(0,LOM());LONG=0;
 T_(()=>toast(L('✍️ ร่างให้แล้ว — แก้ให้เป็นเสียงของคุณได้เลย','✍️ Drafted — make it your own')));rd()}
// เตือนก่อนเปิดโลก (ครั้งเดียวต่อการแก้)
let warned=0;
function pre(){if(has()||warned){warned=0;return T_(()=>_pv.save())}warned=1;T_(()=>_pv.ev('bwarn'));const act=document.querySelector('#modal .pvAct');if(!act)return T_(()=>_pv.save());const old=document.querySelector('#modal .p11W');if(old)old.remove();
 act.insertAdjacentHTML('beforebegin',`<div class="p11W" role="alert"><b>📖 ${L('โลกนี้ยังไม่มีคำอธิบาย','This world has no description yet')}</b><span>${L('ผู้เล่นจะไม่รู้ว่าโลกนี้เกี่ยวกับอะไร และมักกดข้าม','Players won’t know what it’s about and tend to skip it')}</span><div class="p11R"><button type="button" class="pvSm" onclick="_pv11.goBox()">✏️ ${L('เขียนก่อน','Write it first')}</button><button type="button" class="pvSm" onclick="_pv11.draft();setTimeout(()=>_pv11.goBox(),300)">✍️ ${L('ร่างให้','Draft it')}</button><button type="button" class="pvSm" onclick="_pv11.pre()">🏯 ${L('เปิดเลย','Publish anyway')}</button></div></div>`)}
function goBox(){const w=document.querySelector('#modal .p11W');if(w)w.remove();warned=0;const B=document.getElementById('p11B');if(B){B.scrollIntoView({block:'center'});const t=B.querySelector('textarea');if(t)T_(()=>t.focus({preventScroll:true}))}else T_(()=>_pv.etab('world'))}
// =================================================================== 🌱 โหมดง่าย
function easyTop(){const T=T_(()=>_pv10e&&1);return`<div class="p11E"><h4>✨ ${L('เริ่มเร็ว','Quick start')}</h4><p class="pvSub">${L('ไม่รู้จะเริ่มตรงไหน ให้ตัวช่วยถาม 5 ข้อ หรือหยิบแม่แบบที่ต่อทุกระบบไว้แล้ว','Let the wizard ask 5 questions, or grab a fully linked template')}</p><div class="p11R"><button type="button" class="pvSm" onclick="_pv11.wz()">🧙 ${L('ตัวช่วยสร้าง','Wizard')}</button>${['🗡️ ทะลุมิติไปเป็นตัวร้าย','📱 ระบบนิยายเกาหลี','👑 ชิงบัลลังก์','🧟 ซอมบี้ยุคปัจจุบัน'].map((n,i)=>`<button type="button" class="pvSm" onclick="_pv11.tpl(${i})">${n}</button>`).join('')}</div></div>`}
async function need(){await Promise.all(['pv4','pv5','pv6','pv7','pv8','pv9','pv10','pv10e'].map(n=>T_(()=>wLoad(n))||Promise.resolve())).catch(()=>{})}
async function wz(){await need();T_(()=>_pv.setMode('adv'));setTimeout(()=>{T_(()=>_pv.etab('tool'));T_(()=>_pv10e.wz())},200)}
async function tpl(i){await need();T_(()=>_pv10e.tpl(i))}
// ชิปของเด่น: [แท็บที่ใช้เติม, ส่วนข้อมูล, คีย์ที่เปิด]
const CH={hero:['🦸',L('ตัวเอกตั้งเอง','Custom hero'),'hero','',['hr']],tal:['🎁',L('พรสวรรค์','Talents'),'pow','p6',['tl']],sys:['📱',L('ระบบแบบนิยาย','A System'),'pow','p6',['sy']],ai:['💭',L('AI/วิญญาณคู่หู','Companion'),'pow','p6',['ai']],
 fam:['🏯',L('ตระกูล ฝ่าย และคนสำคัญ','Families & factions'),'deep','p7',['fam','fac','rel','npc']],dun:['🕳️',L('ดันเจี้ยน วิชา บอสหลายร่าง','Dungeons & bosses'),'deep','p7',['dun','sk','bf']],end:['🏁',L('ตอนจบลับ + ผู้บรรยาย','Secret endings'),'deep','p7',['end','nar','sc']],
 race:['🧝',L('เผ่าพันธุ์','Races'),'imag','p8',['race']],law:['🌌',L('กฎแปลกของโลก','Strange laws'),'imag','p8',['law']],realm:['🌗',L('สองโลกซ้อนกัน','Twin realms'),'imag','p8',['rm']],dream:['💭',L('ความฝันและคำทำนาย','Dreams & prophecy'),'imag','p8',['dr','pro']],
 dv:['🌀',L('คนจากมิติอื่น','Otherworld visitors'),'life','w5',['dv']],story:['🕸️',L('เรื่องแตกกิ่ง + มินิเกม','Branching story'),'adv2','p9',['nodes','mg','vars','items','rec']]};
const on=(c)=>{const[, , ,m,ks]=CH[c],x=(F()||{}).x||{},o=m?x[m]:x;if(!o)return false;return ks.some(k=>{const v=o[k];return Array.isArray(v)?v.length>0:v&&typeof v==='object'?(('on' in v)?!!v.on:Object.keys(v).length>0&&!!(v.n||v.b||v.x||v.t||v.ps)):!!v})};
async function chip(c){T_(()=>_pv.ev('bchip:'+c));await need();const f=F();if(!f)return;f.x=f.x||{};const[, ,tab,m,ks]=CH[c];const tgt=()=>m?(f.x[m]=f.x[m]||{}):f.x;
 if(on(c)){const o=tgt();ks.forEach(k=>{if(Array.isArray(o[k]))o[k]=[];else if(k==='sy'||k==='ai')o[k]={};else if(m)o[k]=null;else delete o[k]});rd();return}
 if(!m){T_(()=>_pv.fill(tab));rd();return}
 const keep=JSON.parse(JSON.stringify(f.x[m]||{})),o=f.x[m]=f.x[m]||{};ks.forEach(k=>{if(Array.isArray(o[k]))o[k]=[];else if(k==='sy'||k==='ai')o[k]={};else o[k]=null});
 if(m==='p9')await T_(()=>wLoad('pv9e'));T_(()=>_pv.fill(tab));const filled=f.x[m]||{};f.x[m]=Object.assign(keep,...ks.map(k=>({[k]:filled[k]})));rd()}
function setMu(v){const f=F();f.x=f.x||{};f.x.p10=Object.assign({mu:'',duo:1,card:1,chm:0},f.x.p10||{},{mu:f.x.p10&&f.x.p10.mu===v?'':v});rd()}
function easyFeat(){const f=F()||{},p10=(f.x||{}).p10||{},MN=T_(()=>_pv10.MN)||{};return`<div class="p11E"><h4>🧩 ${L('ของเด่นของโลก (แตะเพื่อเปิด/ปิด)','Highlights (tap to toggle)')}</h4><p class="pvSub">${L('เปิดอันไหน เกมจะใส่เนื้อหาตัวอย่างที่ใช้ได้จริงให้ อยากแต่งเองค่อยไปโหมด 🛠️ ละเอียด','Each one adds working sample content · tweak later in 🛠️ Detailed mode')}</p>
 <div class="p11Ch">${Object.entries(CH).map(([k,v])=>`<button type="button" class="pvTab${on(k)?' on':''}" aria-pressed="${on(k)}" onclick="_pv11.chip('${k}')">${v[0]} ${E(v[1])}</button>`).join('')}</div>
 <h5 class="p6H5">🎵 ${L('อารมณ์ของโลก','World mood')}</h5><div class="p11Ch">${Object.entries(MN).map(([k,v])=>`<button type="button" class="pvTab${p10.mu===k?' on':''}" aria-pressed="${p10.mu===k}" onclick="_pv11.setMu('${k}')">${v[0]} ${L(v[1],v[2])}</button>`).join('')}</div></div>`}
const css=document.createElement('style');css.textContent=`#modal .p11B{margin:12px 0;padding:12px;border-radius:12px;background:#ffffff08;border:1px solid #ffffff1a}#modal .p11B h4{margin:0 0 4px}#modal .p11Need{font-size:11px;padding:1px 8px;border-radius:8px;background:#e5484d33;color:#ff9b9e;margin-left:6px}
#modal .p11Q textarea,#modal .p11Lo{width:100%;box-sizing:border-box;margin-top:4px;resize:vertical;font:inherit;font-size:15px;line-height:1.6;padding:8px 10px;letter-spacing:normal}#modal .p11R{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}#modal .p11N{margin-left:auto;opacity:.6}
#modal .p11W{margin:10px 0;padding:12px;border-radius:12px;background:#f5c54214;border:1px solid #f5c54266;display:flex;flex-direction:column;gap:4px}#modal .p11E{margin:14px 0}#modal .pvW .pvGo{min-height:44px}#modal .p3Q select,#modal .p3Q input{min-height:40px}#modal .pvTw button{min-height:36px;min-width:36px}#modal[data-k="pvE"] .pvFt button{white-space:nowrap}@media(max-width:380px){#modal[data-k="pvE"] .pvFt button{padding-left:12px;padding-right:12px;font-size:15px}}#modal .p11Ch{display:flex;flex-wrap:wrap;gap:6px}`;document.head.appendChild(css);
window._pv11={box,q,lo,long,draft,pre,goBox,has,easyTop,easyFeat,chip,setMu,wz,tpl};
try{wReady('pv11')}catch(e){}
})();
