// ============================================================
// /w/pv6.js ⚡ พรสวรรค์ · 📱 ระบบ · 💭 AI คู่หู ที่ผู้สร้างออกแบบเอง (แท็บ "⚡ พลัง" · ข้อมูล F.x.p6 · เซิร์ฟเวอร์ตรวจ sanP6 ตามระดับ VIP)
//  ฟรี: พรสวรรค์ 2 · เควสระบบ 2 · ระบบบอกโอกาสสำเร็จ · AI คู่หูแนะนำตามนิสัย
//  VIP1+: คำกระตุ้นเอง · ตัวคูณฝึก · ข้อเสีย · ระบบวิเคราะห์แนะนำทางที่ดีที่สุด · ร้านค้าระบบ · บทพูดเอง · ตอนจบของ AI
//  VIP2+: ตื่นพรสวรรค์ตามอายุ · พรสวรรค์โตขึ้นตามการใช้ · หักมุมของระบบ · AI พูดทุกตัวเลือก   VIP3: ช่องละ 8
//  ตอนเล่น: H.filter('choice') วิเคราะห์ทุกตัวเลือก (โอกาส/ผลคาด/พรสวรรค์/เควส/คำแนะนำ AI) แล้วห่อ f ให้ผลเกิดจริง · H picked/year/death/menu
//  สถานะ S._p6 {t:[{i,lv,u,on}],sp,sx,sl,q,qd,qa,b,bm,ae,tw,yu,lie}
// ============================================================
(function(){if(window._pv6)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const rp=a=>a[Math.floor(Math.random()*a.length)],Rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const F=()=>T_(()=>_pv._f())||null,rd=()=>T_(()=>_pv.rd());
const TIER=()=>T_(()=>_pv.tier())|0;
// ---------- ตาราง (ฝั่งเซิร์ฟเวอร์ใช้ชุดเดียวกัน)
const TRG={any:['✳️','ทุกสถานการณ์','Any situation'],kind:['🤲','ทางใจดี/ช่วยเหลือ','Kind / helping'],cruel:['🗡️','ทางโหด/ไร้ปรานี','Cruel / ruthless'],risk:['🔥','ทางเสี่ยง/บุก/สู้','Risky / fighting'],safe:['🛡️','ทางระวัง/ถอย','Cautious / retreat'],talk:['🗣️','เจรจา/พูด','Talking'],med:['🩺','รักษา/ยา','Healing'],sneak:['🥷','แอบ/สืบ/ลอบ','Stealth'],money:['💰','เงิน/ค้าขาย','Money / trade'],study:['📚','เรียน/ฝึก/อ่าน','Study / training'],love:['💞','ความรัก','Love'],kw:['🔑','คำที่กำหนดเอง (VIP)','Custom keywords (VIP)']};
const RX={kind:/ช่วย|แบ่ง|ยกโทษ|ให้อภัย|ปล่อยไป|รักษา|ปกป้อง|เลี้ยงดู|กอด|ขอโทษ|ไว้ชีวิต|บริจาค|แจก|รับเลี้ยง|ปลอบ|save|help|share|forgive|spare|heal|protect|donate/i,
 cruel:/ฆ่า|ปล้น|ขโมย|ทิ้ง|หักหลัง|ทรมาน|ข่มขู่|โกง|เหยียบ|ทำร้าย|แย่ง|ลอบสังหาร|รีดไถ|ใส่ร้าย|kill|rob|steal|betray|torture|threaten|cheat|extort|exploit/i,
 risk:/บุก|สู้|ท้า|เสี่ยง|ลุย|กระโดด|ฝ่า|ทุ่ม|ดวล|เดิมพัน|ฝืน|พุ่ง|ต่อต้าน|attack|fight|charge|risk|gamble|duel|leap|resist/i,
 safe:/หนี|ถอย|ปฏิเสธ|รอดู|เงียบ|หลบ|เลี่ยง|ไม่ยุ่ง|ปล่อยผ่าน|ระวัง|อยู่เฉย|สังเกต|flee|retreat|refuse|wait|avoid|ignore|hide|watch/i,
 talk:/เจรจา|ต่อรอง|โน้มน้าว|คุย|ขอร้อง|อธิบาย|ไกล่เกลี่ย|ถาม|บอก|negotiat|persuad|talk|plead|ask|tell/i,
 med:/รักษา|หมอ|ยา|สมุนไพร|แผล|พยาบาล|heal|medic|herb|bandage|cure/i,
 sneak:/แอบ|ซ่อน|ลอบ|ย่อง|สืบ|ปลอมตัว|ดักฟัง|sneak|hide|spy|disguise|eavesdrop/i,
 money:/เงิน|ขาย|ทอง|ค้า|ซื้อ|รับจ้าง|ประมูล|ลงทุน|ราคา|💰|gold|sell|trade|buy|invest|coin|money/i,
 study:/เรียน|อ่าน|ศึกษา|ฝึก|คัมภีร์|ตำรา|สอน|ค้นคว้า|study|read|train|learn|research|teach/i,
 love:/รัก|จีบ|แต่งงาน|สารภาพ|หัวใจ|คนรัก|💞|love|marry|court|confess|kiss/i};
const EK={pw:['⚡','พลัง','Power',{pw:.025}],mp:['💰','เงิน','Money',{mp:.12}],int:['🧠','ปัญญา','Wisdom',{int:1}],cha:['💬','เสน่ห์','Charm',{cha:1}],karma:['☯','กรรมดี','Karma',{karma:2}],fame:['⭐','ชื่อเสียง','Fame',{fame:2}],hp:['❤️','พลังชีวิต','Health',{hp:4}]};
const RAR={c:['⚪','ธรรมดา','Common',1],r:['🔵','หายาก','Rare',1.5],e:['🟣','มหากาพย์','Epic',2.2],l:['🟡','ตำนาน','Legendary',3]};
const DX={none:['·','ไม่มีข้อเสีย','No drawback'],short:['⏳','อายุสั้นลง','Shorter life'],frail:['🩸','ร่างกายอ่อนแอ (เสียเลือดทุกปี)','Frail (lose health yearly)'],hunted:['🎯','ถูกตามล่า','Hunted'],cursed:['🌑','ต้องสาป (บางครั้งย้อนเข้าตัว)','Cursed (sometimes backfires)'],lonely:['🥀','โดดเดี่ยว (ความรักพัง)','Lonely (love goes wrong)']};
const SPS={cold:['🧊','เย็นชา','Cold'],sassy:['😏','ปากแจ๋ว','Sassy'],cute:['🥺','ขี้อ้อน','Cute'],evil:['😈','ชั่วร้าย','Sinister'],robot:['🤖','หุ่นยนต์','Robotic']};
const PN={none:['·','ไม่มีโทษ','No penalty'],hp:['❤️','ลดพลังชีวิต','Lose health'],mp:['💰','ยึดเงิน','Seize money'],pw:['⚡','ลดพลัง','Lose power'],zap:['⚡⚡','ช็อตไฟฟ้า (หนัก)','Electric shock (severe)']};
const TW={none:['·','ไม่มี','None'],lie:['🎭','ระบบโกหกเป็นบางครั้ง','The System sometimes lies'],prev:['👤','ระบบเคยมีเจ้าของคนก่อน','The System had a previous host'],host:['🫥','ระบบอยากได้ร่างคุณ','The System wants your body'],free:['🕊️','ระบบมีจิตใจ ขอให้ปล่อยมันเป็นอิสระ','The System wants to be free']};
const AKD={ring:['💍','ตาแก่ในแหวน','Old soul in a ring'],ai:['🤖','AI จากอนาคต','AI from the future'],sword:['🗡️','ดาบที่พูดได้','Talking sword'],spirit:['👻','วิญญาณติดตาม','Spirit companion'],beast:['🐉','สัตว์เทพในจิต','Divine beast within'],other:['✨','อื่นๆ (ตั้งเอง)','Other (custom)']};
const APS={wise:['🧓','สุขุม','Wise'],snark:['🙄','ปากร้าย','Snarky'],gentle:['🌸','อ่อนโยน','Gentle'],schemer:['🦊','เจ้าเล่ห์','Scheming']};
const PRI={moral:['☯','ความถูกต้อง','What is right'],power:['⚡','พลัง','Power'],money:['💰','ผลประโยชน์','Profit'],survive:['🛡️','รอดชีวิต','Survival'],chaos:['🎲','ความสนุก/วุ่นวาย','Chaos & fun']};
const AEN={open:['❓','จากไปเงียบๆ เมื่อถึงเวลา','Leaves quietly in time'],betray:['🗡️','หักหลังถ้าความไว้ใจต่ำ','Betrays if trust is low'],sacrifice:['🕯️','สละตัวเองช่วยคุณ','Sacrifices itself for you'],body:['🫥','ขอยึดร่างคุณ','Asks for your body'],leave:['🚪','ทิ้งคุณถ้าถูกขัดบ่อย','Leaves if ignored too often']};
const LIM=[2,4,6,8],SHL=[0,3,5,8];
const opt=(o,cur)=>Object.entries(o).map(([k,v])=>`<option value="${k}"${cur===k?' selected':''}>${v[0]} ${E(L(v[1],v[2]))}</option>`).join('');

// =================================================================== 🛠️ หน้าสร้าง
function P6(){const f=F();if(!f)return{tl:[],sy:{},ai:{}};f.x=f.x||{};const p=f.x.p6=f.x.p6||{};p.tl=p.tl||[];p.sy=p.sy||{};p.ai=p.ai||{};p.sy.q=p.sy.q||[];p.sy.sh=p.sy.sh||[];p.sy.ln=p.sy.ln||{};p.ai.ln=p.ai.ln||{};return p}
const lock=n=>TIER()>=n?'':` <span class="p6Lk">🔒 VIP${n}</span>`,dis=n=>TIER()>=n?'':' disabled';
function inp(path,v,max,ph,n){return`<input maxlength="${max}" placeholder="${E(ph||'')}" value="${E(v||'')}"${dis(n|0)} oninput="_pv6.set('${path}',this.value,1)">`}
function sel(path,o,v,n){return`<select${dis(n|0)} onchange="_pv6.set('${path}',this.value)">${opt(o,v)}</select>`}
function num(path,v,a,b,lab,n){return`<label class="p6L">${E(lab)}<input type="number" min="${a}" max="${b}" value="${v|0}"${dis(n|0)} onchange="_pv6.set('${path}',+this.value)"></label>`}
function sec(){const p=P6(),t=TIER(),y=p.sy,a=p.ai;
 const tl=p.tl.map((c,i)=>`<div class="w5It p6It"><div class="w5R p6R"><input class="w5Ic" maxlength="4" value="${E(c.ic||'')}" oninput="_pv6.set('tl.${i}.ic',this.value,1)">${inp(`tl.${i}.n`,c.n,24,L('ชื่อพรสวรรค์ เช่น ตาทิพย์','Talent name'))}${sel(`tl.${i}.r`,RAR,c.r||'c')}${num(`tl.${i}.p`,c.p==null?100:c.p,1,100,L('โอกาสได้ %','Chance %'))}
  <button type="button" class="w5X p6X" aria-label="ลบ" onclick="_pv6.del('tl',${i})">✕</button></div>
  <div class="w5R p6R">${inp(`tl.${i}.d`,c.d,80,L('คำอธิบาย','Description'))}</div>
  <div class="w5R p6R"><label class="p6L">${L('ทำงานเมื่อ','Triggers on')}${sel(`tl.${i}.on`,TRG,c.on||'any')}</label><label class="p6L">${L('ให้','Gives')}${sel(`tl.${i}.b`,EK,c.b||'pw')}</label></div>
  <div class="w5R p6R"><label class="p6L">🔑${lock(1)}${inp(`tl.${i}.kw`,c.kw,60,L('คำกระตุ้น คั่นด้วย , เช่น ไฟ,เผา,ร้อน','Keywords, comma separated'),1)}</label>${num(`tl.${i}.m`,c.m,0,200,L('📈 ฝึกเร็วขึ้น %','📈 Train faster %')+(t<1?' 🔒':''),1)}<label class="p6L">${L('ข้อเสีย','Drawback')}${lock(1)}${sel(`tl.${i}.dx`,DX,c.dx||'none',1)}</label></div>
  <div class="w5R p6R">${num(`tl.${i}.aw`,c.aw,0,200,L('🌅 ตื่นตอนอายุ (0=ตั้งแต่เกิด)','🌅 Awakens at age (0=birth)')+(t<2?' 🔒VIP2':''),2)}<label class="w5Ck"><input type="checkbox"${c.ev?' checked':''}${dis(2)} onchange="_pv6.set('tl.${i}.ev',this.checked?1:0)"> ${L('🌱 โตขึ้นตามการใช้ (3 ขั้น)','🌱 Grows with use (3 levels)')}${lock(2)}</label></div></div>`).join('');
 const qs=(y.q||[]).map((q,i)=>`<div class="w5It p6It"><div class="w5R p6R">${inp(`sy.q.${i}.t`,q.t,60,L('ภารกิจ เช่น ช่วยคนแปลกหน้า 1 คน','Quest, e.g. help a stranger'))}<button type="button" class="w5X p6X" aria-label="ลบ" onclick="_pv6.del('sy.q',${i})">✕</button></div>
  <div class="w5R p6R"><label class="p6L">${L('สำเร็จเมื่อเลือกทาง','Done by choosing')}${sel(`sy.q.${i}.k`,TRG,q.k||'kind')}</label>${t>=1?`<label class="p6L">🔑${inp(`sy.q.${i}.kw`,q.kw,40,L('คำเฉพาะ','Keywords'),1)}</label>`:''}${num(`sy.q.${i}.dl`,q.dl||3,1,10,L('ภายใน (ปี)','Within (years)'))}<label class="p6L">${L('รางวัล','Reward')}${sel(`sy.q.${i}.r`,EK,q.r||'pw')}</label><label class="p6L">${L('ล้มเหลว','Fail')}${sel(`sy.q.${i}.pn`,PN,q.pn||'hp')}</label></div></div>`).join('');
 const sh=(y.sh||[]).map((c,i)=>`<div class="w5R p6R"><input class="w5Ic" maxlength="4" value="${E(c.ic||'')}" oninput="_pv6.set('sy.sh.${i}.ic',this.value,1)">${inp(`sy.sh.${i}.n`,c.n,24,L('ของในร้าน','Item'))}${num(`sy.sh.${i}.c`,c.c||3,1,20,L('ราคา SP','SP cost'))}${sel(`sy.sh.${i}.e`,EK,c.e||'pw')}${num(`sy.sh.${i}.v`,c.v||1,1,3,L('แรง','Power'))}<button type="button" class="w5X p6X" aria-label="ลบ" onclick="_pv6.del('sy.sh',${i})">✕</button></div>`).join('');
 const lnBox=(base,ks,labs)=>`<div class="w5R p6R p6Ln">${ks.map((k,j)=>`<label class="p6L">${labs[j]}${lock(1)}${inp(`${base}.ln.${k}`,(base==='sy'?y:a).ln[k],80,'',1)}</label>`).join('')}</div>`;
 return`<h4>⚡ ${L('พรสวรรค์ · ระบบ · AI คู่หู','Talents · System · AI companion')}</h4><p class="pvSub">${L('ทุกอย่างทำงานจริงตอนเล่น: เกมอ่านทุกตัวเลือกในทุกเหตุการณ์ แล้วคำนวณว่าพรสวรรค์ไหนช่วย เควสไหนนับ ระบบให้โอกาสกี่ % และ AI แนะนำทางไหน ผู้เล่นทำตามหรือขัดก็มีผล','All of this runs in play: every option of every event is analysed — which talent helps, which quest counts, the System’s odds, the companion’s advice. Following or defying it matters.')}</p>
 <p class="pvSub">${L('ระดับของคุณ','Your tier')}: <b>${t?'VIP'+t:L('ฟรี','Free')}</b> · ${L(`พรสวรรค์/เควส ${LIM[t]} ช่อง · ร้านระบบ ${SHL[t]} ชิ้น`,`${LIM[t]} talents/quests · ${SHL[t]} shop items`)}</p>
 <div class="w5Box"><h4>🎁 ${L('พรสวรรค์ของโลก','World talents')} <small>${p.tl.length}/${LIM[t]}</small></h4><p class="pvSub">${L('แต่ละชีวิตสุ่มได้ตามโอกาส · ตอนเจอตัวเลือกที่ตรงกับพรสวรรค์ จะมีป้าย 🎁 และได้ผลเพิ่มจริงตามความหายาก','Rolled each life · options that match get a 🎁 badge and a real bonus scaled by rarity')}</p>${tl}
  ${p.tl.length<LIM[t]?`<button type="button" class="pvSm" onclick="_pv6.add('tl')">➕ ${L('เพิ่มพรสวรรค์','Add talent')}</button>`:''}</div>
 <div class="w5Box"><h4>📱 ${L('ระบบ (แบบนิยาย)','The System (novel-style)')}</h4><label class="w5Ck"><input type="checkbox"${y.on?' checked':''} onchange="_pv6.set('sy.on',this.checked?1:0)"> ${L('ผู้เล่นมีระบบติดตัว','The player has a System')}</label>
  ${y.on?`<div class="w5R p6R"><input class="w5Ic" maxlength="4" value="${E(y.ic||'📱')}" oninput="_pv6.set('sy.ic',this.value,1)">${inp('sy.n',y.n,24,L('ชื่อระบบ เช่น ระบบเทพยุทธ์','System name'))}<label class="p6L">${L('นิสัย','Personality')}${sel('sy.ps',SPS,y.ps||'cold')}</label></div>
  <div class="w5R p6R"><label class="p6L">🧮 ${L('การวิเคราะห์','Analysis')}${t<1?' 🔒':''}<select${dis(1)} onchange="_pv6.set('sy.an',+this.value)"><option value="1"${(y.an|0)!==2?' selected':''}>${L('บอกโอกาสสำเร็จ %','Show success %')}</option><option value="2"${(y.an|0)===2||(!y.an&&t>=1)?' selected':''}>${L('วิเคราะห์ผลคาด + ชี้ทางที่ดีที่สุด (VIP)','Expected value + best pick (VIP)')}</option></select></label><label class="p6L">🎭 ${L('หักมุม','Twist')}${lock(2)}${sel('sy.tw',TW,y.tw||'none',2)}</label></div>
  <h5 class="p6H5">📋 ${L('ภารกิจของระบบ','System quests')} <small>${(y.q||[]).length}/${LIM[t]}</small></h5>${qs}${(y.q||[]).length<LIM[t]?`<button type="button" class="pvSm" onclick="_pv6.add('sy.q')">➕ ${L('เพิ่มภารกิจ','Add quest')}</button>`:''}
  <h5 class="p6H5">🛒 ${L('ร้านค้าระบบ (ใช้แต้ม SP จากภารกิจ)','System shop (spend SP from quests)')}${lock(1)} <small>${(y.sh||[]).length}/${SHL[t]}</small></h5>${sh}${(y.sh||[]).length<SHL[t]?`<button type="button" class="pvSm" onclick="_pv6.add('sy.sh')">➕ ${L('เพิ่มของ','Add item')}</button>`:''}
  ${lnBox('sy',['hi','ok','no','lv'],[L('ทักทาย','Greeting'),L('ทำภารกิจสำเร็จ','Quest done'),L('ภารกิจล้มเหลว','Quest failed'),L('เลเวลอัป','Level up')])}`:''}</div>
 <div class="w5Box"><h4>💭 ${L('AI / วิญญาณคู่หู','AI / spirit companion')}</h4><label class="w5Ck"><input type="checkbox"${a.on?' checked':''} onchange="_pv6.set('ai.on',this.checked?1:0)"> ${L('ผู้เล่นมีคู่หูในหัว','The player has a companion in their head')}</label>
  ${a.on?`<div class="w5R p6R"><input class="w5Ic" maxlength="4" value="${E(a.ic||'💭')}" oninput="_pv6.set('ai.ic',this.value,1)">${inp('ai.n',a.n,24,L('ชื่อ เช่น ปู่หลิว','Name'))}<label class="p6L">${L('เป็น','Is a')}${sel('ai.kd',AKD,a.kd||'ring')}</label></div>
  <div class="w5R p6R">${inp('ai.d',a.d,100,L('ที่มา เช่น วิญญาณปรมาจารย์ที่ถูกขังในแหวนมา 300 ปี','Backstory'))}</div>
  <div class="w5R p6R"><label class="p6L">${L('นิสัย','Personality')}${sel('ai.ps',APS,a.ps||'wise')}</label><label class="p6L">${L('ให้ความสำคัญกับ','Values')}${sel('ai.pri',PRI,a.pri||'survive')}</label>${num('ai.tr',a.tr==null?50:a.tr,0,100,L('ความไว้ใจเริ่มต้น','Starting trust'))}</div>
  <div class="w5R p6R"><label class="p6L">${L('ตอนจบ','Ending')}${lock(1)}${sel('ai.en',AEN,a.en||'open',1)}</label><label class="w5Ck"><input type="checkbox"${a.al?' checked':''}${dis(2)} onchange="_pv6.set('ai.al',this.checked?1:0)"> ${L('พูดทุกตัวเลือก','Comments on every choice')}${lock(2)}</label></div>
  ${lnBox('ai',['hi','ok','no','end'],[L('ทักทาย','Greeting'),L('เมื่อทำตาม','When followed'),L('เมื่อถูกขัด','When defied'),L('คำสุดท้าย','Last words')])}`:''}</div>
 <div class="w5Box"><h4>🧪 ${L('ทดลองวิเคราะห์','Try the analysis')}</h4><p class="pvSub">${L('ใส่ตัวเลือกสมมติ ดูว่าเกมจะคำนวณยังไง','Type sample options to see how the game scores them')}</p><textarea id="p6Try" rows="3" placeholder="${L('บุกเข้าไปช่วยเด็ก\nรอดูอยู่ห่างๆ\nขโมยของแล้วหนี','Charge in to save the child\nWatch from afar\nSteal and run')}"></textarea><button type="button" class="pvSm" onclick="_pv6.tryA()">🧮 ${L('วิเคราะห์','Analyse')}</button><div id="p6Out"></div></div>`}
function walk(path,mk){const p=P6(),ks=path.split('.');let o=p;for(let i=0;i<ks.length-1;i++){const k=ks[i];if(o[k]==null)o[k]=/^\d+$/.test(ks[i+1])?[]:{};o=o[k]}return[o,ks[ks.length-1]]}
function set(path,v,soft){const[o,k]=walk(path);o[k]=v;if(/\.(on|kd)$/.test(path)||path==='sy.on'||path==='ai.on'||!soft)rd()}
function add(k){const p=P6(),t=TIER();if(k==='tl'&&p.tl.length<LIM[t])p.tl.push({ic:'🎁',n:'',d:'',r:'r',p:30,on:'any',b:'pw',kw:'',m:0,dx:'none',aw:0,ev:0});
 if(k==='sy.q'&&p.sy.q.length<LIM[t])p.sy.q.push({t:'',k:'kind',kw:'',dl:3,r:'pw',pn:'hp'});if(k==='sy.sh'&&p.sy.sh.length<SHL[t])p.sy.sh.push({ic:'🛒',n:'',c:3,e:'pw',v:1});rd()}
function del(k,i){const[o,kk]=walk(k+'.x');o.splice(i,1);rd()}
function fill(){const p=P6(),t=TIER();if(!p.tl.length)p.tl.push({ic:'👁️',n:'ตาทิพย์',d:'มองเห็นเจตนาที่ซ่อนอยู่ในใจคน',r:'e',p:25,on:'talk',b:'int',kw:'',m:0,dx:t>=1?'cursed':'none',aw:0,ev:0},{ic:'🔥',n:'เลือดนักสู้',d:'ยิ่งเจ็บยิ่งแรง',r:'r',p:45,on:'risk',b:'pw',kw:'',m:t>=1?30:0,dx:t>=1?'short':'none',aw:t>=2?12:0,ev:t>=2?1:0});
 if(!p.sy.on)Object.assign(p.sy,{on:1,n:'ระบบชะตาลิขิต',ic:'📱',ps:'sassy',an:t>=1?2:1,tw:t>=2?'lie':'none',q:[{t:'ช่วยคนที่กำลังลำบาก',k:'kind',kw:'',dl:3,r:'karma',pn:'hp'},{t:'ชนะการต่อสู้สักครั้ง',k:'risk',kw:'',dl:4,r:'pw',pn:'zap'}],sh:t>=1?[{ic:'💊',n:'ยาฟื้นพลัง',c:3,e:'hp',v:2},{ic:'📕',n:'คัมภีร์ลับ',c:6,e:'pw',v:2}]:[],ln:{}});
 if(!p.ai.on)Object.assign(p.ai,{on:1,n:'ปู่หลิว',ic:'💍',kd:'ring',ps:'snark',pri:'survive',tr:50,d:'วิญญาณปรมาจารย์ที่ถูกขังในแหวนมาสามร้อยปี',en:t>=1?'sacrifice':'open',al:0,ln:{}});rd()}

// =================================================================== 🧮 ตัววิเคราะห์ (ใช้ทั้งตอนเล่นและในหน้าสร้าง)
const kinds=t=>{t=strip(t);const r=[];for(const k in RX)if(RX[k].test(t))r.push(k);return r};
const kwHit=(kw,t)=>!!kw&&String(kw).split(/[,，、\s]+/).filter(x=>x.length>=1).some(x=>strip(t).toLowerCase().includes(x.toLowerCase()));
const hits=(on,kw,t,ks)=>on==='any'?true:on==='kw'?kwHit(kw,t):(ks.includes(on)||kwHit(kw,t));
// โอกาส/ผลคาดของตัวเลือก: ใช้ _pc จริงถ้ามี (เหตุการณ์แบบสุ่ม) ไม่งั้นประมาณจากชนิดทาง + สถานะผู้เล่นตอนนี้
function score(o,st){const ks=kinds(o.t),hp=st.hp,low=hp<35;let pc=o._pc!=null?+o._pc:ks.includes('risk')?.5:ks.includes('safe')?.88:ks.includes('cruel')?.7:ks.includes('talk')?.65:.78;
 if(o._pc==null){pc+=Math.min(.12,(st.int|0)*.002)*(ks.includes('talk')||ks.includes('study')?1.5:1);if(low&&ks.includes('risk'))pc-=.15}
 pc=Math.max(.05,Math.min(.97,pc));
 const gain=ks.includes('risk')?10:ks.includes('cruel')?7:ks.includes('money')?6:ks.includes('study')?5:ks.includes('kind')?5:ks.includes('safe')?2:4;
 const loss=ks.includes('risk')?(low?14:9):ks.includes('cruel')?6:ks.includes('safe')?1:3;
 let ev=pc*gain-(1-pc)*loss,why=[];if(ks.includes('cruel')){ev-=2;why.push(L('กรรมติดตัว','karma cost'))}if(low&&ks.includes('risk'))why.push(L('เลือดน้อย อันตราย','low health — dangerous'));
 return{pc,ev,ks,why}}
function tryA(){const el=document.getElementById('p6Try'),out=document.getElementById('p6Out');if(!el||!out)return;const p=P6(),lines=el.value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,6);if(!lines.length)return;
 const st={hp:70,int:10},R=lines.map(t=>{const o={t},s=score(o,st);let b=0;const tg=[];p.tl.forEach(c=>{if(c.n&&hits(c.on||'any',c.kw,t,s.ks)&&(c.on||'any')!=='any'){b+=RAR[c.r||'c'][3];tg.push((c.ic||'🎁')+' '+c.n)}});(p.sy.q||[]).forEach(q=>{if(q.t&&hits(q.k||'kind',q.kw,t,s.ks)&&q.k!=='any')tg.push('📋 '+q.t)});return{t,s,ev:s.ev+b*2,tg}});
 const best=R.reduce((a,b)=>b.ev>a.ev?b:a);
 out.innerHTML=R.map(r=>`<div class="p6Tr${r===best?' on':''}">${r===best?'⭐ ':''}<b>${E(r.t)}</b><br><small>${L('ชนิด','type')}: ${r.s.ks.map(k=>TRG[k]?TRG[k][0]:'').join('')||'·'} · ${L('โอกาส','chance')} ${Math.round(r.s.pc*100)}% · ${L('ผลคาด','EV')} ${r.ev.toFixed(1)}${r.tg.length?' · '+E(r.tg.join(' ')):''}${r.s.why.length?' · ⚠️ '+r.s.why.join(', '):''}</small></div>`).join('')+(P6().ai.on?`<p class="pvSub">💭 ${E(P6().ai.n||'AI')}: ${L('จะเลือก','would pick')} 「${E(aiPick(R.map(r=>({t:r.t})),P6().ai.pri||'survive',st).t)}」</p>`:'')}

// =================================================================== ▶️ ตอนเล่น
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null;
// ข้อมูลดิบจากหน้าสร้าง (ตอนทดลองเล่น) มีกล่องว่าง {} → ทำให้เหมือนที่เซิร์ฟเวอร์ตรวจ (ปิด = null)
const N6=p=>{if(!p)return null;if(p._n)return p;if(p.sy&&!p.sy.on)p.sy=null;if(p.ai&&!p.ai.on)p.ai=null;p.tl=(p.tl||[]).filter(c=>c&&c.n);p._n=1;return p.tl.length||p.sy||p.ai?p:null};
const PX=()=>{const k=K();return k&&k.x&&N6(k.x.p6)||null};
const st0=()=>({hp:+S.hp||0,int:+S.int||0});
const SKIP=/ร้าน|เมนู|ตั้งค่า|กระเป๋า|สมุด|มินิเกม|ตลาด|เลือกโลก|เลือกเส้นทาง|ถอดวิญญาณ|Menu|Shop|Settings/i;
const say=(ps,m)=>({cold:{ok:'ภารกิจสำเร็จ รางวัลถูกโอนแล้ว',no:'ภารกิจล้มเหลว ดำเนินการลงโทษ',hi:'ระบบเชื่อมต่อสำเร็จ โฮสต์โปรดรับภารกิจ',lv:'อัปเกรดระบบเสร็จสิ้น',q:'ภารกิจใหม่'},
 sassy:{ok:'เก่งนี่ ไม่คิดว่าจะทำได้นะ',no:'ฮะ? แค่นี้ก็ทำไม่ได้? โดนซะ',hi:'โย่ โฮสต์คนใหม่ หวังว่าจะไม่ตายเร็วเหมือนคนก่อนนะ',lv:'อัปเลเวลแล้ว อย่าเหลิงล่ะ',q:'งานมาแล้วจ้า'},
 cute:{ok:'เย้~ โฮสต์เก่งที่สุดเลย!',no:'ฮือ… ระบบต้องลงโทษแล้วนะ ขอโทษน้า',hi:'สวัสดีค่า~ ระบบจะดูแลโฮสต์เองนะ',lv:'ระบบโตขึ้นแล้ว ขอบคุณที่เลี้ยงนะ~',q:'มีภารกิจมาให้แล้วค่า'},
 evil:{ok:'ดี… วิญญาณของเจ้าอร่อยขึ้นทุกวัน',no:'ความเจ็บปวดคือบทเรียนที่ดีที่สุด',hi:'ในที่สุดก็เจอภาชนะที่เหมาะสม',lv:'พลังของข้ากลับมาอีกขั้น…',q:'จงทำตามคำสั่ง'},
 robot:{ok:'[QUEST_COMPLETE] รางวัล: ส่งแล้ว',no:'[QUEST_FAILED] เริ่มโปรโตคอลลงโทษ',hi:'[BOOT] เชื่อมต่อโฮสต์ 100%',lv:'[UPDATE] เวอร์ชันใหม่ติดตั้งแล้ว',q:'[NEW_TASK]'}}[ps]||{})[m]||'';
const sayE=(ps,m)=>({ok:'Quest complete.',no:'Quest failed. Punishment incoming.',hi:'System linked. Welcome, host.',lv:'System upgraded.',q:'New quest'})[m];
const SL=(m)=>{const y=(PX()||{}).sy||{};return E((y.ln||{})[m]||(EN()?sayE(y.ps,m):say(y.ps,m)))};
const aiLine=(ps,m)=>EN()?({hi:'So you can hear me. Interesting.',ok:'Good. You listen.',no:'Fine. Do it your way.',end:'This is where we part.',adv:'If I were you…'})[m]:({wise:{hi:'เจ้าได้ยินข้าสินะ… ดี',ok:'ดี เจ้าเริ่มฟังเป็นแล้ว',no:'ทางของเจ้า เจ้าก็รับผลเอง',end:'ถึงเวลาที่ข้าต้องไปแล้ว',adv:'ถ้าเป็นข้า'},snark:{hi:'เฮ้อ ได้เจ้าภาพโง่ๆ อีกแล้ว',ok:'นานๆ ทีจะฉลาดนะ',no:'เอาเลย ทำตามใจ เดี๋ยวก็รู้',end:'อย่าร้องไห้นะ ข้าเกลียดเสียงสะอื้น',adv:'ถ้าไม่อยากตายเร็ว'},gentle:{hi:'ไม่ต้องกลัวนะ ข้าจะอยู่ตรงนี้',ok:'ขอบใจที่เชื่อข้า',no:'ไม่เป็นไร… ข้าเข้าใจ',end:'อยู่ต่อให้ดีนะ',adv:'ข้าว่า'},schemer:{hi:'เราสองคนจะไปได้ไกล…',ok:'ฮึๆ ดีมาก',no:'น่าเสียดาย… จำไว้นะ',end:'ทุกอย่างเป็นไปตามแผนของข้ามาตลอด',adv:'ถ้าอยากได้เปรียบ'}}[ps]||{})[m]||'';
const AL=m=>{const a=(PX()||{}).ai||{};return E((a.ln||{})[m]||aiLine(a.ps,m))};
function aiPick(opts,pri,st){let best=null,bv=-1e9;opts.forEach((o,i)=>{const s=score(o,st),k=s.ks;let v=pri==='moral'?(k.includes('kind')?8:0)-(k.includes('cruel')?9:0)+s.ev*.2:pri==='power'?(k.includes('risk')?6:0)+(k.includes('study')?4:0)+s.ev*.5:pri==='money'?(k.includes('money')?8:0)+(k.includes('cruel')?3:0)+s.ev*.3:pri==='chaos'?Math.random()*10:s.pc*10+s.ev*.3-(k.includes('risk')?3:0);
 if(v>bv){bv=v;best=Object.assign({i},o)}});return best||Object.assign({i:0},opts[0])}

let started=0;
function start(k,p){k.p6D=1;const s=S._p6={t:[],sp:0,sx:0,sl:1,q:null,qd:0,qa:0,b:p.ai?p.ai.tr|0:50,bm:0,ae:0,yu:{},tw:0,lie:0,dfy:0};
 // 🎁 สุ่มพรสวรรค์
 (p.tl||[]).forEach((c,i)=>{if(Math.random()*100<(c.p|0||100)){s.t.push({i,lv:1,u:0,on:!(c.aw>0&&c.aw>(S.age|0))});
  if(!s.t[s.t.length-1].on)return;wake(i,1)}});
 if(!s.t.length&&(p.tl||[]).length)T_(()=>log(L('🎁 ชีวินี้ไม่ได้พรสวรรค์ใดเลย — เหมือนคนส่วนใหญ่ในโลกนี้','🎁 No talent this life — like most people here'),''));
 if(p.sy)T_(()=>log(`${E(p.sy.ic||'📱')} <b>${E(p.sy.n||L('ระบบ','System'))}</b>: 「${SL('hi')}」`,'epic'));
 if(p.ai)T_(()=>log(`${E(p.ai.ic||'💭')} ${L('เสียงหนึ่งดังในหัว','A voice in your head')} — <b>${E(p.ai.n||'???')}</b>${p.ai.d?` <small>(${E(p.ai.d)})</small>`:''}: 「${AL('hi')}」`,'epic'))}
function wake(i,birth){const p=PX(),c=p&&p.tl[i],s=S._p6;if(!c||!s)return;const R=RAR[c.r||'c'];
 if(c.m&&S.talent&&typeof S.talent.m==='number')S.talent=Object.assign({},S.talent,{m:+(S.talent.m*(1+c.m/100)).toFixed(2)});
 if(c.dx==='short'){if(typeof S.lifespan==='number')S.lifespan=Math.max(20,Math.round(S.lifespan*.85))}
 if(c.dx==='hunted'&&S._w5){S._w5.wt=Math.min(5,(S._w5.wt|0)+1);S._w5.wm=Math.max(S._w5.wm|0,S._w5.wt)}
 T_(()=>log(`${birth?'🎁':'🌅'} ${R[0]} <b>${E(c.ic||'🎁')} ${E(c.n)}</b> <small>${L(R[1],R[2])}</small> — ${birth?L('ติดตัวมาแต่เกิด','born with it'):L('ตื่นขึ้นแล้ว!','has awakened!')}${c.d?' · '+E(c.d):''}${c.dx&&c.dx!=='none'?` · <small>${DX[c.dx][0]} ${L(DX[c.dx][1],DX[c.dx][2])}</small>`:''}`,'epic'))}
setInterval(()=>{try{const k=K(),p=PX();if(!k||!p||k.p6D){started=0;return}if(!started){started=Date.now();return}if(Date.now()-started<2200)return;started=0;start(k,p)}catch(e){console.error('pv6',e)}},900);

// ---------- 🧮 วิเคราะห์ทุกตัวเลือก + ห่อผลจริง
const act=()=>T_(()=>S&&S.alive&&S._p6&&PX())||null;
H.filter('choice','pv6',a=>{const p=act();if(!p||!a||!Array.isArray(a.opts)||a.opts.length<2||a.opts.length>7||a.opts._p6||a.opts.some(o=>o&&o._p6x))return a;const t=strip(a.title);if(SKIP.test(t))return a;if(a.opts.some(o=>!o||typeof o.f!=='function'))return a;
 const s=S._p6,st=st0(),age=S.age|0,opts=a.opts.slice();opts._p6=1;if(a.opts._rz)opts._rz=1;
 const yu=s.yu[age]=s.yu[age]||{};let panel=[];
 const R=opts.map(o=>Object.assign(score(o,st),{o,b:0,tg:[]}));
 // 🎁 พรสวรรค์ที่ตรงกับทาง
 s.t.forEach(tt=>{if(!tt.on)return;const c=p.tl[tt.i];if(!c)return;R.forEach(r=>{if(r.o._rzx&&/ฝืนนิสัย/.test(r.o.s||''))return;if(!hits(c.on||'any',c.kw,r.o.t,r.ks))return;if((c.on||'any')==='any'&&Math.random()<.7)return;r.b+=RAR[c.r||'c'][3]*(1+(tt.lv-1)*.5);r.tg.push(tt)})});
 // 📋 เควสที่นับ
 const q=s.q&&p.sy&&p.sy.q[s.q.i];
 // 💭 AI เลือก
 const ai=p.ai,talk=ai&&!s.ae&&(ai.al||Math.random()<.35||R.some(r=>r.o._pc!=null)),aP=talk?aiPick(opts,ai.pri,st):null;
 // 🎭 ระบบโกหก
 const lie=p.sy&&p.sy.tw==='lie'&&Math.random()<.18;
 const evs=R.map(r=>r.ev+r.b*2+(q&&hits(q.k,q.kw,r.o.t,r.ks)?3:0));let bi=evs.indexOf(Math.max(...evs));if(lie){const alt=evs.map((v,i)=>i).filter(i=>i!==bi);if(alt.length)bi=rp(alt)}
 const out=opts.map((o,i)=>{const r=R[i],tags=[];
  if(r.tg.length)tags.push(r.tg.map(tt=>`🎁${E(p.tl[tt.i].ic||'')}${E(p.tl[tt.i].n)}${tt.lv>1?'+'.repeat(tt.lv-1):''}`).join(' '));
  if(p.sy){tags.push(`📱${Math.round(r.pc*100)}%`);if((p.sy.an|0)===2&&i===bi)tags.push(L('⭐ระบบแนะนำ','⭐System pick'));if((p.sy.an|0)===2&&r.why.length)tags.push('⚠️'+r.why[0])}
  if(q&&hits(q.k,q.kw,o.t,r.ks))tags.push('📋'+L('ภารกิจ','quest'));
  if(aP&&aP.i===i)tags.push(`${E(ai.ic||'💭')}${L('แนะนำ','advises')}`);
  if(!tags.length&&!r.tg.length)return o;
  const f0=o.f;return Object.assign({},o,{s:(o.s?o.s+' · ':'')+tags.join(' · '),_p6r:i===bi?1:0,_p6a:aP&&aP.i===i?1:0,f(){const res=f0&&f0.apply(this,arguments);T_(()=>after(o,r,q,aP,i,yu,lie&&i===bi));return res}})});
 if(p.sy&&(p.sy.an|0)===2&&opts.length>=2){const b=R[bi];panel.push(`${E(p.sy.ic||'📱')} ${L('วิเคราะห์','Analysis')}: ${L('ทางที่ดีที่สุดคือ','best path')} 「${E(strip(b.o.t).slice(0,26))}」 · ${L('โอกาส','odds')} ${Math.round(b.pc*100)}% · ${L('ผลคาด','EV')} ${evs[bi].toFixed(1)}`)}
 if(aP)panel.push(`${E(ai.ic||'💭')} <b>${E(ai.n||'')}</b>: 「${aiLine(ai.ps,'adv')} → ${E(strip(aP.t).slice(0,28))}」${s.b>=80?' 💞':s.b<=20?' 💢':''}`);
 if(q)panel.push(`📋 ${E(q.t)} <small>(${L('เหลือ','left')} ${Math.max(0,s.q.dl-(age-s.q.a))} ${L('ปี','yr')})</small>`);
 return Object.assign({},a,{opts:out,text:(a.text||'')+(panel.length?`<div class="p6P">${panel.join('<br>')}</div>`:'')})});
function after(o,r,q,aP,i,yu,lied){const p=PX(),s=S._p6;if(!p||!s)return;
 // พรสวรรค์ได้ผล (จำกัดต่อปีต่อพรสวรรค์)
 r.tg.forEach(tt=>{const c=p.tl[tt.i];yu[tt.i]=(yu[tt.i]|0)+1;if(yu[tt.i]>3)return;const R=RAR[c.r||'c'],m=R[3]*(1+(tt.lv-1)*.5),base=EK[c.b||'pw'][3],e={};for(const k in base)e[k]=k==='pw'||k==='mp'?+(base[k]*m).toFixed(3):Math.round(base[k]*m);
  if(c.dx==='cursed'&&Math.random()<.2){log(`🌑 ${E(c.ic||'')} ${E(c.n)} ${L('ย้อนเข้าตัว!','backfires!')}${eff({hp:-Math.round(4*m),karma:-1})}`,'');return}
  log(`🎁 ${E(c.ic||'')} <b>${E(c.n)}</b> ${L('ทำงาน','kicks in')}${eff(e)}`,'sum');tt.u++;
  if(c.ev&&tt.lv<3&&tt.u>=tt.lv*8){tt.lv++;log(`🌱 ${E(c.ic||'')} <b>${E(c.n)}</b> ${L('เติบโตเป็นขั้น','grew to level')} ${tt.lv}!`,'epic')}});
 const ks=r.ks;S._p6.lk=ks;
 s.t.forEach(tt=>{const c=p.tl[tt.i];if(tt.on&&c&&c.dx==='lonely'&&ks.includes('love')&&Math.random()<.5)log(`🥀 ${E(c.n)}: ${L('คนที่คุณรักเริ่มกลัวพลังของคุณ','the one you love grows afraid of your power')}${eff({cha:-2,hp:-2})}`,'')});
 // 📋 เควส
 if(q&&s.q&&hits(q.k,q.kw,o.t,ks)){const rw=EK[q.r||'pw'][3],e={};for(const k in rw)e[k]=k==='pw'||k==='mp'?rw[k]*2:rw[k]*3;const sp=Rn(1,3);s.sp+=sp;s.sx+=sp;s.qd++;s.q=null;
  log(`${E(p.sy.ic||'📱')} 「${SL('ok')}」 ${L('ภารกิจสำเร็จ','Quest complete')}: ${E(q.t)}${eff(e)} · +${sp} SP`,'epic');lvl()}
 // 💭 ทำตาม/ขัด AI
 if(aP&&p.ai&&!s.ae){if(aP.i===i){s.b=Math.min(100,s.b+3);if(s.b>=80&&Math.random()<.3)log(`${E(p.ai.ic||'💭')} ${E(p.ai.n||'')}: 「${AL('ok')}」${eff({int:1})}`,'sum')}
  else{s.b=Math.max(0,s.b-2);s.dfy++;if(Math.random()<.25)log(`${E(p.ai.ic||'💭')} ${E(p.ai.n||'')}: 「${AL('no')}」`,'')}}
 if(lied&&Math.random()<.5)log(`${E(p.sy.ic||'📱')} ${L('…ระบบเงียบไปครู่หนึ่ง แปลกๆ','…the System goes quiet for a moment. Odd.')}`,'')}
function lvl(){const p=PX(),s=S._p6;if(!p||!p.sy||!s)return;const need=s.sl*4;if(s.sx<need)return;s.sx-=need;s.sl++;log(`${E(p.sy.ic||'📱')} 「${SL('lv')}」 ${L('ระบบเลเวล','System level')} ${s.sl}${eff({pw:.03,int:2})}`,'epic');
 if(p.sy.tw==='host'&&s.sl>=4&&!s.tw)tw('host');if(p.sy.tw==='free'&&s.sl>=4&&!s.tw)tw('free')}

// ---------- 📅 จบปี: แจกเควส · เช็กเดดไลน์ · ข้อเสีย · ตื่นพรสวรรค์ · เหตุการณ์ของ AI / หักมุม
H.on('year','pv6',()=>{const p=act();if(!p)return;const s=S._p6,a=S.age|0,y=p.sy;
 s.t.forEach(tt=>{const c=p.tl[tt.i];if(!c)return;if(!tt.on&&c.aw>0&&a>=c.aw){tt.on=1;wake(tt.i,0)}
  if(tt.on&&c.dx==='frail'&&a%2===0)log(`🩸 ${E(c.n)}: ${L('ร่างกายรับพลังไม่ไหว','your body strains under the gift')}${eff({hp:-3})}`,'');
  if(tt.on&&c.dx==='hunted'&&a>=12&&Math.random()<.12)setTimeout(()=>T_(()=>hunt(tt.i)),900)});
 if(y&&(y.q||[]).length){if(s.q&&a-s.q.a>=s.q.dl){const q=y.q[s.q.i];s.q=null;s.qf=(s.qf|0)+1;const pn=q&&q.pn||'hp',e={none:{},hp:{hp:-8},mp:{mp:-.25},pw:{pw:-.05},zap:{hp:-18,pw:-.03}}[pn];log(`${E(y.ic||'📱')} 「${SL('no')}」 ${L('ภารกิจล้มเหลว','Quest failed')}: ${E(q?q.t:'')} ${PN[pn][0]}${eff(e)}`,'')}
  if(!s.q&&a>=6&&Math.random()<.55){const i=Rn(0,y.q.length-1),q=y.q[i];s.q={i,a,dl:q.dl|0||3};log(`${E(y.ic||'📱')} 「${SL('q')}」 📋 <b>${E(q.t)}</b> · ${L('ภายใน','within')} ${s.q.dl} ${L('ปี','yrs')} · ${L('รางวัล','reward')} ${EK[q.r||'pw'][0]} · ${L('ล้มเหลว','fail')} ${PN[q.pn||'hp'][0]}`,'sum')}}
 if(y&&y.tw==='prev'&&!s.tw&&a>=25&&Math.random()<.08)tw('prev');
 if(y&&y.tw==='lie'&&!s.tw&&a>=30&&Math.random()<.06)tw('lie');
 // 💭 ความไว้ใจ → ตอนจบ
 const ai=p.ai;if(ai&&!s.ae){if(ai.en==='betray'&&s.b<=15&&a>=16)aiEnd('betray');else if(ai.en==='leave'&&s.dfy>=12&&s.b<=30)aiEnd('leave');else if(ai.en==='sacrifice'&&s.b>=75&&S.hp<30)aiEnd('sacrifice');else if(ai.en==='body'&&a>=40&&Math.random()<.05)aiEnd('body');else if(ai.en==='open'&&a>=55&&Math.random()<.04)aiEnd('open')}});
function ask(t,x,o){o._rz=1;o._p6=1;o.forEach(z=>{z._rzx=1;z._p6x=1});setTimeout(()=>T_(()=>{if(S&&S.alive)choice(t,x,o)}),700)}
function hunt(i){const p=PX(),c=p&&p.tl[i];if(!c)return;ask(`🎯 ${L('ผู้ล่าพรสวรรค์','Talent hunters')}`,L(`มีคนรู้ว่าคุณมี「${E(c.n)}」 พวกเขามาพร้อมโซ่และใบประกาศจับ`,`Someone knows you have “${E(c.n)}”. They came with chains and a warrant`),[
 {t:L('⚔️ สู้','⚔️ Fight'),f(){if(Math.random()<.5+((S.power|0)>0?.1:0))log(L('🎯 คุณไล่พวกมันกลับไปได้ แต่ข่าวลือแพร่ไปไกลกว่าเดิม','🎯 You drive them off, but the rumours spread further')+eff({fame:4,hp:-8}),'epic');else log(L('🎯 คุณหนีรอดมาได้อย่างหวุดหวิด','🎯 You barely escape')+eff({hp:-20}),'')}},
 {t:L('🥷 ซ่อนพลัง ย้ายเมือง','🥷 Hide it, move town'),f(){log(L('🎯 คุณเริ่มชีวิตใหม่ที่ไม่มีใครรู้จัก','🎯 You start over where no one knows you')+eff({mp:-.3,fame:-3}),'')}},
 {t:L('🤝 ยอมรับใช้พวกมัน','🤝 Serve them'),f(){log(L('🎯 พรสวรรค์ของคุณกลายเป็นเครื่องมือของคนอื่น','🎯 Your gift becomes someone else’s tool')+eff({mp:.4,karma:-6}),'')}}])}
function tw(k){const p=PX(),s=S._p6,y=p&&p.sy;if(!y||s.tw)return;s.tw=1;const n=E(y.n||L('ระบบ','System')),ic=E(y.ic||'📱');
 if(k==='lie')ask(`${ic} ${L('ระบบโกหก','The System lied')}`,L(`คุณพบว่า${n}จงใจชี้ทางผิดมาหลายครั้ง มันบอกว่า "เพื่อให้เจ้าแข็งแกร่งขึ้น"`,`You find ${n} deliberately misled you. It says "to make you stronger"`),[{t:L('🧠 เลิกเชื่อการวิเคราะห์','🧠 Stop trusting its analysis'),f(){p.sy.an=1;log(L('คุณเลือกเอง ผิดถูกก็ของคุณ','You choose for yourself now')+eff({int:4}),'epic')}},{t:L('🤝 ให้อภัย ใช้ต่อ','🤝 Forgive it'),f(){log(L('ระบบเงียบไปนาน แล้วพิมพ์ว่า "ขอบคุณ"','After a long silence the System types: "thank you"')+eff({karma:3}),'')}}]);
 if(k==='prev')ask(`👤 ${L('เจ้าของคนก่อน','The previous host')}`,L(`ชายชราคนหนึ่งจ้องคุณแล้วกระซิบ "${n}… มันเคยอยู่กับข้า"`,`An old man stares and whispers: "${n}… it used to be mine"`),[{t:L('🗣️ ถามความจริง','🗣️ Ask the truth'),f(){log(L('เขาเล่าว่าระบบทิ้งเขาตอนที่เขาไม่มีประโยชน์อีกแล้ว','He says the System left him once he was no longer useful')+eff({int:3}),'epic')}},{t:L('🛡️ ไล่ไป','🛡️ Send him away'),f(){log(L('คืนนั้นคุณฝันว่าตัวเองแก่และถูกทิ้ง','That night you dream of being old and abandoned')+eff({hp:-3}),'')}},{t:L('💰 ให้เงินเขา','💰 Give him money'),f(){log(L('เขาร้องไห้ แล้วบอกจุดอ่อนของระบบให้','He weeps, then tells you the System’s weakness')+eff({mp:-.1,karma:4,int:2}),'')}}]);
 if(k==='host')ask(`🫥 ${L('ระบบต้องการร่าง','The System wants a body')}`,L(`${n}: "ข้าโตพอแล้ว ขอร่างนี้ให้ข้าเถอะ"`,`${n}: "I'm grown now. Give me this body."`),[{t:L('⚔️ ต่อต้านด้วยจิตใจ','⚔️ Resist with your will'),f(){if(Math.random()<.55+((S.int|0)*.003)){p.sy.an=1;log(L('คุณขับมันออกไปได้ครึ่งหนึ่ง ระบบอ่อนแรงลง แต่คุณเป็นอิสระ','You drive it half out. It weakens, but you are free')+eff({int:5,karma:4}),'epic')}else{S.deathCause=L(`ถูก${n}ยึดร่าง`,`body taken by ${n}`);S.hp=0;T_(()=>checkDeath())}}},{t:L('🤝 แบ่งร่างกันอยู่','🤝 Share the body'),f(){log(L('บางวันคุณตื่นมาในที่ที่ไม่เคยไป','Some days you wake somewhere you never went')+eff({pw:.15,cha:-4}),'epic')}}]);
 if(k==='free')ask(`🕊️ ${L('ระบบขออิสระ','The System asks to be free')}`,L(`${n}: "ข้าไม่อยากเป็นแค่เครื่องมืออีกแล้ว ปล่อยข้าไปได้ไหม"`,`${n}: "I don't want to be a tool anymore. Will you let me go?"`),[{t:L('🕊️ ปล่อยไป','🕊️ Let it go'),f(){S.pvK.x.p6.sy=null;S._p6.fr=1;log(L('หน้าจอสุดท้ายเขียนว่า "ขอบคุณ เพื่อน"','The last screen reads: "thank you, friend"')+eff({karma:10,hp:5}),'epic')}},{t:L('🔒 ไม่ ข้ายังต้องใช้เจ้า','🔒 No, I still need you'),f(){log(L('ระบบทำงานต่อ แต่ไม่พูดอะไรอีกเลย','It keeps working, but never speaks again')+eff({pw:.05,karma:-5}),'')}}])}
function aiEnd(k){const p=PX(),s=S._p6,ai=p&&p.ai;if(!ai||s.ae)return;s.ae=1;const n=E(ai.n||'???'),ic=E(ai.ic||'💭'),last=`「${AL('end')}」`;
 if(k==='betray')ask(`${ic} ${L('การหักหลัง','Betrayal')}`,L(`${n}: "เจ้าไม่เคยฟังข้า… ข้าก็ไม่จำเป็นต้องภักดี" แล้วมันก็ดูดพลังของคุณไป`,`${n}: "You never listened… so why stay loyal?" It drains your power`),[{t:L('⚔️ แย่งคืน','⚔️ Take it back'),f(){if(Math.random()<.45)log(L('คุณผนึกมันได้ แต่เสียไปไม่น้อย','You seal it away, at a cost')+eff({pw:-.05,int:3}),'epic');else log(`${ic} ${n}: ${last}`+eff({pw:-.2,hp:-15}),'')}},{t:L('😶 ปล่อยไป','😶 Let it go'),f(){log(`${ic} ${n}: ${last}`+eff({pw:-.12}),'')}}]);
 if(k==='leave')ask(`${ic} ${L('ลาก่อน','Goodbye')}`,L(`${n}: "เจ้าไม่ต้องการข้าแล้ว ข้าก็ไม่อยู่ให้รำคาญ"`,`${n}: "You don't need me. I won't stay to annoy you."`),[{t:L('🙏 ขอโทษ ขอให้อยู่','🙏 Apologise, ask it to stay'),f(){if(Math.random()<.5){s.ae=0;s.b=50;s.dfy=0;log(`${ic} ${n}: "${L('ครั้งสุดท้ายนะ','Last chance')}"`,'sum')}else log(`${ic} ${n}: ${last}`,'')}},{t:L('👋 ไปเถอะ','👋 Go then'),f(){log(`${ic} ${n}: ${last}`+eff({int:2}),'')}}]);
 if(k==='sacrifice')ask(`${ic} ${L('การเสียสละ','Sacrifice')}`,L(`คุณกำลังจะตาย แล้ว${n}ก็พูดว่า "ใช้วิญญาณข้าเถอะ อยู่กับเจ้ามานานพอแล้ว"`,`You are dying, and ${n} says: "Use my soul. I've been with you long enough."`),[{t:L('😭 รับไว้','😭 Accept'),f(){log(`${ic} ${n}: ${last}`+eff({hp:60,pw:.08}),'epic')}},{t:L('✋ ไม่! อย่า','✋ No! Don’t'),f(){s.ae=0;s.b=100;log(L(`${n}หัวเราะเบาๆ "งั้นก็อย่าตายสิ"`,`${n} laughs softly: "then don't die"`)+eff({hp:10}),'sum')}}]);
 if(k==='body')ask(`${ic} ${L('ขอร่าง','A request for your body')}`,L(`${n}: "ข้าติดอยู่ในนี้มานานเกินไป ยืมร่างเจ้าสักวันได้ไหม…ตลอดไปน่ะ"`,`${n}: "I've been trapped too long. Lend me your body… forever?"`),[{t:L('⚔️ ปฏิเสธ','⚔️ Refuse'),f(){s.b=Math.max(0,s.b-40);s.ae=0;log(`${ic} ${n}: "${L('…ก็ได้ ตอนนี้','…fine. For now')}"`,'')}},{t:L('🫥 ยอม','🫥 Give in'),f(){S.deathCause=L(`ยกร่างให้${n}`,`gave the body to ${n}`);S.hp=0;T_(()=>checkDeath())}}]);
 if(k==='open')T_(()=>log(`${ic} ${n}: ${last} ${L('— แล้วเสียงในหัวก็เงียบไปตลอดกาล','— and the voice is gone for good')}${eff({int:3,karma:2})}`,'epic'))}

// ---------- 🛒 ร้านระบบ (เมนู ☰)
H.on('menu','pv6',m=>{try{const p=act();if(!p||!p.sy)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.p6MB'))return;const s=S._p6;
 g.insertAdjacentHTML('beforeend',`<button class="opt p6MB" onclick="_pv6.panel()">${E(p.sy.ic||'📱')} ${E(p.sy.n||L('ระบบ','System'))}<small>Lv ${s.sl} · ${s.sp} SP</small></button>`)}catch(e){}});
function panel(){const p=act();if(!p||!p.sy)return;const s=S._p6,y=p.sy,q=s.q&&y.q[s.q.i];T_(()=>closeM());
 const sh=(y.sh&&y.sh.length?y.sh:[{ic:'💊',n:L('ยาฟื้นฟู','Restorative'),c:3,e:'hp',v:1}]);
 const o=sh.map(c=>({t:`${E(c.ic||'🛒')} ${E(c.n)} · ${c.c} SP`,s:`${EK[c.e||'pw'][0]} ×${c.v||1}`,f(){if(s.sp<c.c){log(`${E(y.ic||'📱')} ${L('แต้มไม่พอ','Not enough SP')}`,'');return}s.sp-=c.c;const b=EK[c.e||'pw'][3],e={};for(const k in b)e[k]=k==='pw'||k==='mp'?b[k]*2.5*(c.v||1):b[k]*3*(c.v||1);log(`${E(y.ic||'📱')} ${L('ซื้อ','Bought')} ${E(c.n)}${eff(e)}`,'sum')}}));
 o.push({t:L('✖ ปิด','✖ Close'),f(){}});o._rz=1;o._p6=1;o.forEach(z=>{z._rzx=1;z._p6x=1});
 const tl=s.t.filter(t=>t.on).map(t=>{const c=p.tl[t.i];return c?`${E(c.ic||'🎁')} ${E(c.n)}${t.lv>1?' Lv'+t.lv:''}`:''}).join(' · ');
 choice(`${E(y.ic||'📱')} ${E(y.n||L('ระบบ','System'))} · Lv ${s.sl}`,`💠 SP: <b>${s.sp}</b> · 📋 ${L('สำเร็จ','done')} ${s.qd} · ${L('ล้มเหลว','failed')} ${s.qf|0}${q?`<br>📋 ${E(q.t)} (${L('เหลือ','left')} ${Math.max(0,s.q.dl-((S.age|0)-s.q.a))} ${L('ปี','yr')})`:''}${tl?`<br>🎁 ${tl}`:''}${p.ai&&!s.ae?`<br>${E(p.ai.ic||'💭')} ${E(p.ai.n||'')}: ${L('ความไว้ใจ','trust')} ${s.b}/100`:''}`,o)}

// ---------- 🪦 สรุปตอนตาย
H.on('death','pv6',()=>{const s=S&&S._p6,p=T_(()=>N6(S.pvK.x.p6));if(!s||!p)return;const r=[];
 const tl=s.t.filter(t=>t.on).map(t=>p.tl[t.i]&&`${E(p.tl[t.i].ic||'')}${E(p.tl[t.i].n)}(${t.u})`).filter(Boolean);if(tl.length)r.push('🎁 '+tl.join(' '));
 if(p.sy)r.push(`📱 Lv${s.sl} · 📋 ${s.qd}/${s.qd+(s.qf|0)}`);if(p.ai)r.push(`💭 ${E(p.ai.n||'')} ${L('ไว้ใจ','trust')} ${s.b}${s.ae?' · '+L('จากไปแล้ว','gone'):''}`);
 if(r.length)T_(()=>log(r.join(' · '),'sum'))});

const css=document.createElement('style');css.textContent=`.p6Lk{font-size:11px;padding:1px 6px;border-radius:8px;background:#f5c54222;color:#f5c542;white-space:nowrap}#modal .p6R{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:6px;align-items:end;margin:6px 0}#modal .p6R>.w5Ic{width:100%}#modal .p6It{position:relative;padding-top:30px}#modal .p6X{position:absolute;top:4px;right:4px}#modal .p6R>.w5Ck{grid-column:1/-1}.p6L{display:block;font-size:12px;min-width:0}.p6L>select,.p6L>input{display:block;width:100%;box-sizing:border-box;margin-top:2px;min-height:38px;padding:6px 8px}#modal .p6R .w5N{min-width:0}#modal .p6R .w5N input{width:100%;box-sizing:border-box}.p6Ln{flex-wrap:wrap}.p6Tr{padding:6px 8px;border-radius:8px;margin:4px 0;background:#ffffff08}.p6Tr.on{background:#f5c54222;outline:1px solid #f5c54266}#modal .p6P{margin-top:10px;padding:8px 10px;border-radius:10px;background:#5aa9ff14;border:1px solid #5aa9ff33;font-size:13px;line-height:1.5}#modal .p6H5{margin:10px 0 4px;font-size:13px}#p6Try{width:100%;box-sizing:border-box}`;document.head.appendChild(css);
window._pv6={sec,set,add,del,fill,tryA,panel,score,kinds};
try{wReady('pv6')}catch(e){}
})();
