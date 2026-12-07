// ============================================================
// /w/pv4.js 🦸 ตัวเอกของโลก (โหลดจาก w/pv.js · แท็บ "🦸 ตัวเอก" · ข้อมูล F.x.hr · เซิร์ฟเวอร์ตรวจใน api/online.js sanHR)
//  ผู้สร้างกำหนด: ชื่อ ฉายา คำพูดติดปาก · นิสัย (เชื่อมระบบนิสัยติดตัว rz.js) · หน้าตา+ชุด (ใช้ชุดสี/ทรงผมเดิมของเกม + ชุดสำเร็จรูป + หมวก)
//   · ประวัติก่อนเล่น ≤6 ข้อ (อายุ · เรื่อง · ผลติดตัว · ทางแยกให้ผู้เล่นเลือก ≤3) — ข้อที่อายุ ≥ อายุเริ่ม = "ชะตาที่รออยู่" เกิดจริงตอนถึงอายุนั้น
//   · คนสำคัญ ≤3 (ญาติ/คนรัก/คู่แข่ง/อาจารย์/ศัตรู · ยังอยู่/ตายแล้ว/หายตัว)
//   · ล็อก: all = เล่นเป็นตัวนี้เป๊ะ · story = ล็อกประวัติ ชื่อ/หน้าตาผู้เล่นเอง · free = ผู้เล่นเลือกรับหรือไม่รับตอนเริ่ม
//  ตอนเล่น: ย้อนความ (ผ่านคิวตัวเลือกของเกม ไม่แย่งหน้าต่าง) → ผลจริง (ค่าพลัง/เลือด/เงิน/กำพร้า/นิสัย) → สร้างเหตุการณ์เชื่อมโยงจากประวัติ+คนสำคัญ+ทางแยกที่เลือก (EVD.pack 'hr<code>')
//  สถานะใน S.pvK.hrD (ใช้แล้ว) · S.pvK.hrS {ch:{i:j}, met:{}, skip} · ธงเหตุการณ์ S.edf.hq_*
// ============================================================
(function(){if(window._pv4)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const by=id=>document.getElementById(id),rp=a=>a[Math.floor(Math.random()*a.length)];
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const HS=T_(()=>CR_HS)||[['มวยผม',0]],HC=T_(()=>CR_HC)||[['ดำ','#2a2838']],SK=T_(()=>CR_SK)||[['ขาว','#ffd9b8']],RB=T_(()=>CR_RB)||[['ตามชาติกำเนิด',null]];
// ชุดสำเร็จรูป: สีเสื้อ ขอบ เข็มขัด หมวก
const OL={'':['🎲','ตามเกม','Game default',null],
 sect:['🥋','ศิษย์สำนัก','Sect disciple',{robe:'#e8e8ee',trim:'#3a5aa8',belt:'#3a5aa8',hat:'band',bandC:'#3a5aa8'}],
 slave:['⛓️','ทาส / ผ้าขี้ริ้ว','Slave rags',{robe:'#7a7266',trim:null,belt:'#4a4238',patch:1}],
 noble:['👑','ลูกขุนนาง','Noble heir',{robe:'#3a5aa8',trim:'#e8d8a0',belt:'#e8d8a0',jade:1,hat:'pin'}],
 schol:['📜','บัณฑิต','Scholar',{robe:'#e8e0c8',trim:'#5a4a3a',belt:'#5a4a3a',hat:'scholar'}],
 monk:['🙏','นักบวช','Monk',{robe:'#e0a030',trim:'#a8282a',belt:'#a8282a',hat:'bald'}],
 asn:['🗡️','มือสังหาร','Assassin',{robe:'#1a1a22',trim:'#6a1a2a',belt:'#2a2a32',hat:'mask',maskC:'#1a1a1a'}],
 sold:['🪖','ทหาร','Soldier',{robe:'#5a5a4a',trim:'#a8a890',belt:'#3a3a2a',hat:'helm'}],
 wand:['🎒','นักเดินทาง','Wanderer',{robe:'#8a6a4a',trim:'#4a3a2a',belt:'#4a3a2a',hat:'straw'}],
 hood:['🧥','ผู้ซ่อนตัว','Hooded',{robe:'#3a3a42',trim:'#6a6a72',belt:'#2a2a32',hat:'hood',hoodC:'#4a4a52'}],
 stud:['🎒','นักเรียน','Student',{robe:'#eef0f4',trim:'#2a3a6a',belt:'#2a3a6a',hat:null}],
 cele:['✨','ผู้มีบุญ','Blessed',{robe:'#f4ecd0',trim:'#c8a020',belt:'#c8a020',hat:'lotus'}],
 dark:['🌑','สายมาร','Demonic',{robe:'#14101a',trim:'#c8183a',belt:'#c8a020',hat:'horn'}]};
const HAT={'':L('ไม่เปลี่ยน','Keep'),none:L('ไม่สวม','None'),straw:'👒',hood:'🧥',mask:'🎭',band:'🎀',pin:'📍',flower:'🌸',scholar:'🎓',official:'🏛️',taoist:'☯️',helm:'🪖',cap:'🧢',beanie:'🧶',veil:'👰',crown:'👑'};
const PS={'':['🎲','ไม่กำหนด','None',null,{}],warm:['🤗','ใจดี อบอุ่น','Warm','kind',{cha:2,karma:3}],cold:['🧊','เย็นชา ระวังตัว','Cold','safe',{int:2}],sly:['🦊','เจ้าเล่ห์','Sly','cruel',{int:1,cha:1,karma:-2}],
 wild:['🔥','บ้าบิ่น','Reckless','risk',{pw:.02}],shy:['🌙','เก็บตัว','Reserved','safe',{int:2,cha:-1}],proud:['🦚','ทะนง','Proud','risk',{fame:3}]};
// ผลติดตัวจากประวัติ: [ไอคอน ชื่อ อังกฤษ ผล(คืนข้อความ)]
const BK={'':['·','ไม่มีผล','No effect',()=>''],
 orphan:['💔','กำพร้า','Orphaned',()=>{T_(()=>{if(S.family)S.family.orphan=true});return eff({karma:3,cha:-1})}],
 scar:['🦴','แผลเก่า','Old wound',()=>{S.maxHp=Math.max(30,Math.round(S.maxHp*.9));S.hp=Math.min(S.hp,S.maxHp);return eff({pw:.03})+` · ❤️ ${L('สูงสุด','max')} −10%`}],
 skill:['📜','วิชาติดตัว','A learned art',()=>eff({pw:.06})],
 rich:['💰','มรดก','Inheritance',()=>eff({mp:.5})],
 poor:['🪙','ยากจน','Poverty',()=>eff({mp:-.5,int:2})],
 fame:['⭐','ชื่อเสียงเก่า','Old renown',()=>eff({fame:10})],
 infamy:['🩸','ตราบาป','A stain',()=>eff({fame:-5,karma:-8})],
 learn:['🧠','ร่ำเรียน','Educated',()=>eff({int:4})],
 charm:['💬','เสน่ห์','Charm',()=>eff({cha:4})],
 vow:['🗡️','แค้นฝังใจ','Sworn vengeance',()=>eff({pw:.04,karma:-2})],
 kind:['🤲','บุญคุณที่ทำไว้','A kindness given',()=>eff({karma:8})],
 sick:['🤒','โรคติดตัว','Chronic illness',()=>{S.maxHp=Math.max(30,Math.round(S.maxHp*.85));S.hp=Math.min(S.hp,S.maxHp);return eff({int:2})+` · ❤️ ${L('สูงสุด','max')} −15%`}]};
const KD={'':'—',kind:L('🤲 ใจดี','🤲 kind'),cruel:L('🗡️ ใจร้าย','🗡️ cruel'),risk:L('🔥 เสี่ยง','🔥 risky'),safe:L('🛡️ ปลอดภัย','🛡️ safe')};
const RL={kin:['👪','ญาติ/พี่น้อง','Kin'],lover:['💞','คนรัก','Lover'],rival:['⚔️','คู่แข่ง','Rival'],mentor:['🧓','อาจารย์','Mentor'],enemy:['👹','ศัตรู','Enemy'],friend:['🤝','เพื่อน','Friend']};
const ST={alive:L('ยังอยู่','alive'),dead:L('ตายแล้ว','dead'),lost:L('หายตัว','missing')};
const LK={all:['🔒','ล็อกทุกอย่าง','Lock everything','ผู้เล่นเป็นตัวละครนี้เป๊ะ ชื่อ หน้าตา ประวัติ นิสัย'],story:['🎭','ล็อกแค่ประวัติ','Lock backstory','ชื่อและหน้าตาผู้เล่นตั้งเอง แต่อดีตและคนสำคัญเป็นตามนี้'],free:['🆓','ให้ผู้เล่นเลือก','Player chooses','ตอนเริ่มผู้เล่นเลือกรับตัวเอกนี้ หรือเล่นเป็นตัวเอง']};
const ANL=()=>{const o=[];T_(()=>BL_SP.forEach(x=>o.push(x[0])));T_(()=>BSP.forEach(x=>{if(!o.includes(x[0]))o.push(x[0])}));return o};
const H0=()=>({n:'',ep:'',q:'',lk:'story',ps:'',lo:{hs:-1,hc:-1,sk:-1,rb:0,ol:'',hat:''},bg:[],tie:[]});

// =================================================================== ✍️ หน้าแก้ (แท็บ 🦸 ตัวเอก)
const F=()=>T_(()=>_pv._f())||null;
const HR=()=>{const f=F();if(!f)return H0();f.x.hr=f.x.hr||H0();const h=f.x.hr;h.lo=h.lo||H0().lo;h.bg=h.bg||[];h.tie=h.tie||[];return h};
const rd=()=>T_(()=>_pv.rd());
const SA=()=>T_(()=>F().x.sa|0)||0;
function look(h){h=h||HR();const lo=h.lo||{},o=Object.assign({robe:'#8a6a4a',trim:'#f4ecd0',belt:'#00000055',hat:null,mood:'happy',seed:7,age:Math.max(16,Math.min(70,SA()||20)),g:(T_(()=>F().x.gd)||'ชาย')},(OL[lo.ol]||[])[3]||{});
 if(lo.rb>0&&RB[lo.rb])o.robe=RB[lo.rb][1];if(lo.hc>=0&&HC[lo.hc])o.hair=HC[lo.hc][1];else o.hair='#2a2838';if(lo.sk>=0&&SK[lo.sk])o.skin=SK[lo.sk][1];else o.skin='#f1c27d';o.hs=lo.hs>=0&&HS[lo.hs]?HS[lo.hs][1]:0;
 if(lo.hat==='none')o.hat=null;else if(lo.hat)o.hat=lo.hat;if(o.hat==='bald'&&o.g==='หญิง')o.hat=null;return o}
function prev(){const cv=document.querySelector('.hrCv');if(!cv)return;T_(()=>drawPortrait(cv,look(),1))}
const tw=(arr,cur,fn)=>`<div class="pvTw">${arr.map(([k,n])=>`<button type="button" class="${String(cur)===String(k)?'on':''}" onclick="${fn(k)}">${n}</button>`).join('')}</div>`;
function sec(){const h=HR(),sa=SA(),lo=h.lo;
 const bg=h.bg.map((b,i)=>`<div class="pvEv hrBg"><div class="hrR"><span class="hrA">${L('อายุ','Age')}</span><input class="hrN" type="number" min="0" max="80" value="${b.a|0}" onchange="_pv4.bs(${i},'a',this.value)">
  <input maxlength="40" placeholder="${L('บ้านถูกเผาทั้งหมู่บ้าน','The village burned')}" value="${E(b.t)}" oninput="_pv4.bs(${i},'t',this.value,1)"><button type="button" class="hrX" aria-label="ลบ" onclick="_pv4.bs(${i},'del')">✕</button></div>
  <textarea class="pvW100" maxlength="160" rows="2" placeholder="${L('คืนนั้นแม่ซ่อนคุณไว้ในโอ่งน้ำ คุณได้ยินทุกอย่าง','That night mother hid you in a water jar. You heard everything.')}" oninput="_pv4.bs(${i},'x',this.value,1)">${E(b.x)}</textarea>
  <div class="hrR"><span class="hrA">${L('ผลติดตัว','Effect')}</span><select onchange="_pv4.bs(${i},'k',this.value)">${Object.entries(BK).map(([k,v])=>`<option value="${k}"${b.k===k?' selected':''}>${v[0]} ${L(v[1],v[2])}</option>`).join('')}</select></div><div class="hrR">${(b.a|0)>=sa?`<span class="hrTag">⏳ ${L(`ยังไม่เกิด — จะเกิดจริงตอนอายุ ${b.a|0}`,`Not yet — happens at age ${b.a|0}`)}</span>`:`<span class="hrTag">📜 ${L('อดีต — ขึ้นตอนย้อนความ','Past — shown as a flashback')}</span>`}</div>
  <p class="pvSub">${L('ทางแยก (ไม่ใส่ = ไม่ให้เลือก) · ผู้เล่นเลือกเอง และทางที่เลือกจะย้อนมาหาในชีวิต','Fork (optional) · the player chooses, and the choice comes back later in life')}</p>
  ${(b.ch||[]).map((c,j)=>`<div class="hrFk"><div class="hrR"><input maxlength="40" placeholder="${[L('หนี','Run'),L('สู้','Fight'),L('ยอมจำนน','Surrender')][j]}" value="${E(c.t)}" oninput="_pv4.cs(${i},${j},'t',this.value,1)"><button type="button" class="hrX" aria-label="ลบ" onclick="_pv4.cs(${i},${j},'del')">✕</button></div><div class="hrR">
   <select onchange="_pv4.cs(${i},${j},'kd',this.value)">${Object.entries(KD).map(([k,n])=>`<option value="${k}"${c.kd===k?' selected':''}>${n}</option>`).join('')}</select>
   <select onchange="_pv4.cs(${i},${j},'k',this.value)">${Object.entries(BK).map(([k,v])=>`<option value="${k}"${c.k===k?' selected':''}>${v[0]} ${L(v[1],v[2])}</option>`).join('')}</select></div></div>`).join('')}
  ${(b.ch||[]).length<3?`<button type="button" class="pvSm" onclick="_pv4.cs(${i},${(b.ch||[]).length},'add')">➕ ${L('ทางแยก','Fork')}</button>`:''}</div>`).join('');
 const ties=h.tie.map((t,i)=>`<div class="pvEv hrTie"><div class="hrR"><input class="hrIc" maxlength="4" value="${E(t.ic||'')}" placeholder="🧑" oninput="_pv4.ts(${i},'ic',this.value,1)"><input maxlength="20" placeholder="${L('ชื่อ','Name')}" value="${E(t.n)}" oninput="_pv4.ts(${i},'n',this.value,1)"><button type="button" class="hrX" aria-label="ลบ" onclick="_pv4.ts(${i},'del')">✕</button></div><div class="hrR">
  <select onchange="_pv4.ts(${i},'rl',this.value)">${Object.entries(RL).map(([k,v])=>`<option value="${k}"${t.rl===k?' selected':''}>${v[0]} ${L(v[1],v[2])}</option>`).join('')}</select>
  <select onchange="_pv4.ts(${i},'st',this.value)">${Object.entries(ST).map(([k,v])=>`<option value="${k}"${t.st===k?' selected':''}>${v}</option>`).join('')}</select></div></div>`).join('');
 setTimeout(prev,30);
 return`<h4>🦸 ${L('ตัวเอกของโลกนี้','This world\'s protagonist')}</h4><p class="pvSub">${L('ทุกโลกและโหมดย่อยใช้ได้ · ทุกอย่างมีผลจริงตอนเล่น และสร้างเหตุการณ์ต่อเนื่องให้เอง','Works in every world and sub-mode · everything takes real effect in play and spawns linked events')}</p>
 <p class="pvSub">${L('ผู้เล่นใช้ตัวเอกนี้แค่ไหน','How much is locked')}</p>${tw(Object.entries(LK).map(([k,v])=>[k,`${v[0]} ${L(v[1],v[2])}`]),h.lk,k=>`_pv4.s('lk','${k}')`)}<p class="pvSub">${E(L(LK[h.lk||'story'][3],''))}</p>
 <div class="hrTop"><canvas class="hrCv" width="112" height="112"></canvas><div style="flex:1;min-width:0">
  <label class="pvLb">${L('ชื่อตัวเอก','Name')}<input maxlength="20" placeholder="${L('หลิวเฟิง','Liu Feng')}" value="${E(h.n)}" oninput="_pv4.s('n',this.value,1)"></label>
  <label class="pvLb">${L('ฉายา','Epithet')}<input maxlength="20" placeholder="${L('เด็กจากหมู่บ้านไฟ','Child of the burnt village')}" value="${E(h.ep)}" oninput="_pv4.s('ep',this.value,1)"></label></div></div>
 <label class="pvLb">🗨️ ${L('คำพูดติดปาก (โผล่ตอนเรื่องใหญ่)','Catchphrase (shows at big moments)')}<input maxlength="60" placeholder="${L('ข้าไม่ตายง่ายๆ หรอก','I don\'t die that easily')}" value="${E(h.q)}" oninput="_pv4.s('q',this.value,1)"></label>
 <p class="pvSub">🧠 ${L('นิสัย (ต่อกับระบบนิสัยติดตัว · ล็อกทุกอย่าง = ติดตั้งแต่เกิด)','Personality (feeds the habit system · Lock everything = from birth)')}</p>${tw(Object.entries(PS).map(([k,v])=>[k,`${v[0]} ${L(v[1],v[2])}`]),h.ps,k=>`_pv4.s('ps','${k}')`)}
 <p class="pvSub">🐾 ${L('ตัวเอกเป็นสัตว์ (โลกฐาน 🐾 เกิดเป็นสัตว์ = เป็นพันธุ์นี้จริง · โลกอื่น = สัตว์ที่มีจิตแบบคน ภาพยังเป็นคน)','Animal protagonist (in 🐾 beast-based worlds you are this species · elsewhere an animal with a human mind, drawn as human)')}</p>
 <select class="hrSel" onchange="_pv4.s('an',this.value)">${[['',L('🧑 เป็นคน','🧑 Human')]].concat(ANL().map(n=>[n,'🐾 '+n])).map(([v,n])=>`<option value="${E(v)}"${(h.an||'')===v?' selected':''}>${E(n)}</option>`).join('')}</select>
 <h4>👥 ${L('ตัวเอกคนอื่น (ผู้เล่นเลือกตอนเริ่ม)','Other protagonists (player picks at start)')} <small>${(h.hx||[]).length}/3</small></h4><p class="pvSub">${L('ใช้อดีตและคนสำคัญชุดเดียวกัน แต่เป็นอีกคน · คนที่ไม่ถูกเลือกจะโผล่เป็นตัวละครในชีวิตของคนที่ถูกเลือก','Share the same past and people, but are someone else · those not chosen appear in the chosen one\'s life')}</p>
 ${(h.hx||[]).map((x,i)=>`<div class="pvEv"><div class="hrR"><input maxlength="20" placeholder="${L('ชื่อ','Name')}" value="${E(x.n)}" oninput="_pv4.xs(${i},'n',this.value,1)"><input maxlength="20" placeholder="${L('ฉายา','Epithet')}" value="${E(x.ep)}" oninput="_pv4.xs(${i},'ep',this.value,1)"><button type="button" class="hrX" aria-label="ลบ" onclick="_pv4.xs(${i},'del')">✕</button></div>
  <div class="hrR"><input maxlength="60" placeholder="${L('คำพูดติดปาก','Catchphrase')}" value="${E(x.q)}" oninput="_pv4.xs(${i},'q',this.value,1)"></div>
  <div class="hrR"><select onchange="_pv4.xs(${i},'ps',this.value)">${Object.entries(PS).map(([k,v])=>`<option value="${k}"${x.ps===k?' selected':''}>${v[0]} ${L(v[1],v[2])}</option>`).join('')}</select><select onchange="_pv4.xs(${i},'ol',this.value)">${Object.entries(OL).map(([k,v])=>`<option value="${k}"${x.ol===k?' selected':''}>${v[0]} ${L(v[1],v[2])}</option>`).join('')}</select></div>
  <div class="hrR"><select onchange="_pv4.xs(${i},'an',this.value)">${[['',L('🧑 เป็นคน','🧑 Human')]].concat(ANL().map(n=>[n,'🐾 '+n])).map(([v,n])=>`<option value="${E(v)}"${(x.an||'')===v?' selected':''}>${E(n)}</option>`).join('')}</select><select onchange="_pv4.xs(${i},'k',this.value)">${Object.entries(BK).map(([k,v])=>`<option value="${k}"${x.k===k?' selected':''}>${v[0]} ${L(v[1],v[2])}</option>`).join('')}</select></div>
  <textarea class="pvW100" maxlength="160" rows="2" placeholder="${L('ต่างจากตัวเอกหลักยังไง เช่น เป็นลูกของคนถือคบไฟ','How they differ, e.g. the torchbearer\'s child')}" oninput="_pv4.xs(${i},'bx',this.value,1)">${E(x.bx||'')}</textarea></div>`).join('')}
 ${(h.hx||[]).length<3?`<button type="button" class="pvSm" onclick="_pv4.xs(${(h.hx||[]).length},'add')">➕ ${L('เพิ่มตัวเอก','Add protagonist')}</button>`:''}
 <h4>🎨 ${L('หน้าตาและชุด','Look & outfit')}</h4>
 <p class="pvSub">${L('ชุดสำเร็จรูป (ถ้าเข้าสำนัก/ฝ่ายในเกม จะเปลี่ยนเป็นชุดของที่นั่นตามจริง)','Outfit preset (joining a sect/faction in play switches to its uniform)')}</p>${tw(Object.entries(OL).map(([k,v])=>[k,`${v[0]} ${L(v[1],v[2])}`]),lo.ol,k=>`_pv4.l('ol','${k}')`)}
 <p class="pvSub">${L('สีชุด','Outfit colour')}</p>${tw(RB.map((r,i)=>[i,i?`<i class="hrSw" style="background:${r[1]}"></i>${L(r[0],'')}`:L('ตามชุด','Preset')]),lo.rb|0,k=>`_pv4.l('rb',${k})`)}
 <p class="pvSub">${L('ทรงผม','Hairstyle')}</p>${tw([[-1,'🎲']].concat(HS.map((r,i)=>[i,r[0]])),lo.hs,k=>`_pv4.l('hs',${k})`)}
 <p class="pvSub">${L('สีผม','Hair colour')}</p>${tw([[-1,'🎲']].concat(HC.map((r,i)=>[i,`<i class="hrSw" style="background:${r[1]}"></i>${r[0]}`])),lo.hc,k=>`_pv4.l('hc',${k})`)}
 <p class="pvSub">${L('สีผิว','Skin')}</p>${tw([[-1,'🎲']].concat(SK.map((r,i)=>[i,`<i class="hrSw" style="background:${r[1]}"></i>${r[0]}`])),lo.sk,k=>`_pv4.l('sk',${k})`)}
 <p class="pvSub">${L('หมวก/เครื่องหัว','Headwear')}</p>${tw(Object.entries(HAT),lo.hat||'',k=>`_pv4.l('hat','${k}')`)}
 <h4>📜 ${L('ประวัติก่อนเล่น','Backstory')} <small>${h.bg.length}/6</small></h4><p class="pvSub">${L(`อายุเริ่มของโลกนี้คือ ${sa} (ตั้งในแท็บ 🧍 ตัวละคร · สูงสุด 80) · ข้อที่อายุน้อยกว่าเป็นอดีต ข้อที่อายุเท่าหรือมากกว่าจะ "เกิดจริง" ระหว่างเล่น`,`This world starts at age ${sa} (set in 🧍 Character · max 80) · earlier entries are the past, later ones really happen during play`)}</p>
 ${bg}${h.bg.length<6?`<button type="button" class="pvSm" onclick="_pv4.bs(${h.bg.length},'add')">➕ ${L('เพิ่มเหตุการณ์ในอดีต','Add a past event')}</button>`:''}
 <h4>👥 ${L('คนสำคัญ','People who matter')} <small>${h.tie.length}/3</small></h4><p class="pvSub">${L('แต่ละคนจะมีเรื่องของตัวเองระหว่างชีวิต: ตามหาคนหาย ล้างแค้นคนตาย ดวลคู่แข่ง กลับไปหาคนรัก','Each gets their own story in play: searching for the missing, avenging the dead, rival duels, returning to a lover')}</p>
 ${ties}${h.tie.length<3?`<button type="button" class="pvSm" onclick="_pv4.ts(${h.tie.length},'add')">➕ ${L('เพิ่มคนสำคัญ','Add a person')}</button>`:''}`}
function s(k,v,soft){const h=HR();h[k]=String(v==null?'':v);if(!soft)rd()}
function l(k,v){const h=HR();h.lo[k]=typeof v==='number'?v:String(v);rd()}
function bs(i,k,v,soft){const h=HR();if(k==='add'){if(h.bg.length<6)h.bg.push({a:Math.max(0,SA()-3),t:'',x:'',k:'',ch:[]});return rd()}const b=h.bg[i];if(!b)return;if(k==='del'){h.bg.splice(i,1);return rd()}
 if(k==='a')b.a=Math.max(0,Math.min(80,Math.round(+v||0)));else b[k]=String(v||'');if(!soft)rd()}
function cs(i,j,k,v,soft){const b=HR().bg[i];if(!b)return;b.ch=b.ch||[];if(k==='add'){if(b.ch.length<3)b.ch.push({t:'',kd:'',k:''});return rd()}const c=b.ch[j];if(!c)return;if(k==='del'){b.ch.splice(j,1);return rd()}c[k]=String(v||'');if(!soft)rd()}
function ts(i,k,v,soft){const h=HR();if(k==='add'){if(h.tie.length<3)h.tie.push({n:'',ic:'',rl:'kin',st:'lost'});return rd()}const t=h.tie[i];if(!t)return;if(k==='del'){h.tie.splice(i,1);return rd()}t[k]=String(v||'');if(!soft)rd()}
function xs(i,k,v,soft){const h=HR();h.hx=h.hx||[];if(k==='add'){if(h.hx.length<3)h.hx.push({n:'',ep:'',q:'',ps:'',an:'',ol:'',bx:'',k:''});return rd()}const x=h.hx[i];if(!x)return;if(k==='del'){h.hx.splice(i,1);return rd()}x[k]=String(v||'');if(!soft)rd()}
function fill(){const h=HR(),sa=SA();if(!h.n)h.n=rp(['หลิวเฟิง','ไป๋ซู','เยว่หลาน','อาเฉียง','เมิ่งหยู']);if(!h.ep)h.ep=rp(['เด็กจากหมู่บ้านไฟ','คนที่ไม่ยอมตาย','ทาสที่หนีรอด']);if(!h.q)h.q=rp(['ข้าไม่ตายง่ายๆ หรอก','วันนี้ยังไม่ใช่วันของข้า','ช้าก่อน ข้ายังไม่ได้พูด']);if(!h.ps)h.ps='wild';if(!h.lo.ol)h.lo.ol='wand';
 if(!h.bg.length){const a0=Math.max(1,Math.min(7,sa-2));h.bg.push({a:a0,t:'หมู่บ้านถูกเผา',x:'คืนนั้นแม่ซ่อนคุณไว้ในโอ่งน้ำ คุณได้ยินทุกอย่าง แต่ไม่เห็นหน้าคนที่ถือคบไฟ',k:'orphan',ch:[]});
  if(sa>9)h.bg.push({a:Math.max(a0+1,sa-1),t:'ถูกขายให้พ่อค้าทาส',x:'ป้าที่รับเลี้ยงขายคุณแลกข้าวสามกระสอบ บนเกวียนมีเด็กอีกห้าคน',k:'poor',ch:[{t:'หนีกลางทาง',kd:'risk',k:'scar'},{t:'ทนอยู่เพื่อเด็กที่เล็กกว่า',kd:'kind',k:'kind'},{t:'ขโมยกุญแจจากคนคุม',kd:'cruel',k:'skill'}]});
  h.bg.push({a:sa+12,t:'คนถือคบไฟคืนนั้น',x:'คุณเจอชายที่มีรอยแผลไฟไหม้ที่หลังมือ เขาจำคุณไม่ได้ แต่คุณจำได้',k:'vow',ch:[{t:'ฆ่าเขา',kd:'cruel',k:'vow'},{t:'ถามว่าทำไม',kd:'safe',k:'learn'}]})}
 if(!h.tie.length)h.tie.push({n:'เสี่ยวเหมย',ic:'👧',rl:'kin',st:'lost'},{n:'มือคบไฟ',ic:'🔥',rl:'enemy',st:'alive'});rd()}

// =================================================================== 🪪 การ์ดตัวเอกในหน้ารวมโลก
function card(h,sa){if(!h||!(h.n||h.bg&&h.bg.length||h.tie&&h.tie.length))return'';
 return`<div class="hrCard"><canvas class="hrCv2" width="84" height="84"></canvas><div style="min-width:0"><b>${h.an?'🐾':'🦸'} ${E(h.n||L('ตัวเอกนิรนาม','A nameless lead'))}</b>${h.an?` <small>(${E(h.an)})</small>`:''}${(h.hx||[]).filter(x=>x&&x.n).length?` <small>+${(h.hx||[]).filter(x=>x&&x.n).length} ${L('ตัวเอก','leads')}</small>`:''}${h.ep?` <small>「${E(h.ep)}」</small>`:''}<div class="hrMeta">${LK[h.lk]?LK[h.lk][0]+' '+L(LK[h.lk][1],LK[h.lk][2]):''}${PS[h.ps]&&h.ps?` · ${PS[h.ps][0]} ${L(PS[h.ps][1],PS[h.ps][2])}`:''} · ${L('เริ่มอายุ','starts at')} ${sa|0}</div>
 ${h.q?`<div class="hrQ">🗨️ "${E(h.q)}"</div>`:''}${(h.bg||[]).filter(b=>(b.a|0)<(sa|0)).slice(0,3).map(b=>`<div class="hrLn">📜 ${b.a|0} — ${E(b.t)}</div>`).join('')}
 ${(h.tie||[]).map(t=>`<span class="hrPp">${E(t.ic||RL[t.rl][0])} ${E(t.n)} <small>${L(RL[t.rl][1],RL[t.rl][2])} · ${ST[t.st]||''}</small></span>`).join('')}</div></div>`}
function tag(){T_(()=>{const m=document.querySelector('#modal .pvW');if(!m||m.querySelector('.hrCard'))return;const c=T_(()=>_pv.cur&&_pv.cur());if(!c||!c.P||!c.P.x||!c.P.x.hr)return;if(!m.querySelector('.pvTop')&&!/ยังไม่มีใครเล่นจบ/.test(m.textContent))return;
 const h=c.P.x.hr,html=card(h,c.P.x.sa);if(!html)return;const h3=m.querySelector('h3');(h3||m.firstChild).insertAdjacentHTML('afterend',html);const cv=m.querySelector('.hrCv2');if(cv)T_(()=>drawPortrait(cv,look(h),1))})}

// =================================================================== ▶️ ตอนเล่น
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null;
const HRp=()=>{const k=K(),h=k&&k.x&&k.x.hr;if(!h)return null;const x=k.hrX>0&&(h.hx||[])[k.hrX-1];return x?Object.assign({},h,{n:x.n||h.n,ep:x.ep,q:x.q,ps:x.ps,an:x.an,lo:Object.assign({},h.lo,{ol:x.ol||h.lo.ol}),_x:x}):h};
function ready(){const k=K(),h=HRp();return !!(k&&h&&!k.hrD&&(h.n||(h.bg||[]).length||(h.tie||[]).length||h.ps||(h.lo&&(h.lo.ol||h.lo.rb>0||h.lo.hs>=0||h.lo.hc>=0||h.lo.sk>=0))))}
let seen=0;
setInterval(()=>{try{if(!ready()){seen=0;return}if(!seen){seen=Date.now();return}if(Date.now()-seen<1600)return;seen=0;start()}catch(e){console.error('pv4',e)}},800);
// โหลดเซฟกลับมา → สร้างเหตุการณ์เชื่อมโยงใหม่ (ข้อมูลอยู่ใน S.pvK)
setInterval(()=>{try{const k=K();if(!k||!k.hrD||!k.hrS||k.hrS.skip)return;if(k.hrS.fb==null){if((!REG[k.c]||!k.hrQ)&&window.EVD)reg(k);return}
 // ย้อนความค้าง (โหลดเซฟกลางทาง/หน้าต่างหลุด) → ถามหน้าเดิมอีกครั้ง
 if(!choice._cur&&!modalOpen&&!(choice._q||[]).some(q=>/📜/.test(String(q[0]))))fb()}catch(e){}},3000);
// หน้าย้อนความใช้คิวตัวเลือกของเกม (ต่อท้ายเรื่องที่เปิดอยู่ ไม่แย่งหน้าต่าง) · opts._rz = ไม่ให้ระบบเสริมตัวเลือกยุ่ง
const ask=(t,x,opts)=>{opts.forEach(o=>o._rzx=1);opts._rz=1;T_(()=>choice(t,x,opts))};
function start(){const k=K(),h=HRp();if(!k||!h)return;k.hrD=1;k.hrS={ch:{},met:{},skip:0,fb:null};
 const hx=(h.hx||[]).filter(x=>x&&x.n);if(hx.length){const all=[h].concat(hx);ask(`👥 ${L('เลือกตัวเอก','Choose your protagonist')}`,L('โลกนี้มีตัวเอกมากกว่าหนึ่งคน คนที่ไม่ได้เลือกจะยังอยู่ในโลกนี้ และอาจได้เจอกัน','This world has more than one lead. The others still live here, and you may meet them'),
  all.map((x,i)=>({t:`${x.an?'🐾':'🦸'} ${E(x.n||'?')}${x.ep?` 「${E(x.ep)}」`:''}`,s:`${PS[x.ps]&&x.ps?PS[x.ps][0]+' '+L(PS[x.ps][1],PS[x.ps][2]):''}${x.an?' · 🐾 '+E(x.an):''}${x.bx?' · '+E(String(x.bx).slice(0,50)):''}`,f(){k.hrX=i;take(1)}})).concat(h.lk==='free'?[{t:`🙂 ${L('เป็นตัวฉันเอง','Be myself')}`,f(){take(0)}}]:[]));return}
 if(h.lk==='free'){ask(`🦸 ${L('ตัวเอกของโลกนี้','This world\'s lead')}: ${E(h.n||'')}${h.ep?` 「${E(h.ep)}」`:''}`,`${h.q?`🗨️ "${E(h.q)}"<br>`:''}${(h.bg||[]).filter(b=>(b.a|0)<(k.x.sa|0)).map(b=>`📜 ${b.a|0} — ${E(b.t)}`).join('<br>')}${(h.tie||[]).length?'<br>'+(h.tie||[]).map(t=>`${E(t.ic||RL[t.rl][0])} ${E(t.n)} · ${L(RL[t.rl][1],RL[t.rl][2])}`).join(' · '):''}<br><br>${L('จะเกิดเป็นตัวเอกคนนี้ (ชื่อ หน้าตา อดีต คนสำคัญ) หรือเกิดเป็นตัวคุณเองในโลกนี้?','Be born as this character (name, look, past, people) or as yourself?')}`,
  [{t:`🦸 ${L('เป็นตัวเอกคนนี้','Become this character')}`,f(){take(1)}},{t:`🙂 ${L('เป็นตัวฉันเอง','Be myself')}`,f(){take(0)}}]);return}
 take(1)}
function take(y){const k=K(),h=HRp();if(!k||!h)return;if(!y){k.hrS.skip=1;T_(()=>log(L('🙂 คุณเลือกเกิดเป็นตัวเองในโลกนี้','🙂 You chose to be yourself in this world'),'sum'));return}
 const all=h.lk==='all'||h.lk==='free'||k.hrX>0;
 if(h.an){S.edf=S.edf||{};S.edf.hq_an=1;const isB=T_(()=>S.beastMode&&!S.beastMode.human);if(isB&&ANL().includes(h.an)){T_(()=>{S.beastMode.sp=h.an});T_(()=>render());T_(()=>log(`🐾 ${L('คุณเกิดเป็น','You were born a')} <b>${E(h.an)}</b>`,'myth'))}else T_(()=>log(`🐾 ${L(`คุณคือ<b>${E(h.an)}</b>ที่มีจิตใจแบบคน คนทั่วไปมองเห็นเป็นคนธรรมดา มีแค่สัตว์ด้วยกันที่รู้`,`You are a <b>${E(h.an)}</b> with a human mind — people see a person, only animals know`)}`,'myth'))}
 if(h._x&&h._x.bx)T_(()=>log(`📜 ${E(h._x.bx)}${h._x.k&&BK[h._x.k]?BK[h._x.k][3]():''}`,'epic'));
 if(all&&h.n){T_(()=>{S.name=h.n});T_(()=>{const g=by('gName');if(g)g.textContent=h.n})}
 if(!h.an&&(all||!T_(()=>S.look&&S.look.hs!=null))){const lo=h.lo||{};S.look=S.look||{};if(lo.hs>=0&&HS[lo.hs])S.look.hs=HS[lo.hs][1];if(lo.hc>=0&&HC[lo.hc])S.look.hair=HC[lo.hc][1];if(lo.sk>=0&&SK[lo.sk])S.look.skin=SK[lo.sk][1];
  const P=(OL[lo.ol]||[])[3];if(lo.rb>0&&RB[lo.rb])S.look.robe=RB[lo.rb][1];else if(P)S.look.robe=P.robe;k.hrO={ol:lo.ol||'',hat:lo.hat||'',rb:lo.rb>0&&RB[lo.rb]?RB[lo.rb][1]:null}}
 const ps=PS[h.ps];let fx='';if(h.ps&&ps){fx+=eff(ps[4]);if(ps[3]){S._rzH=S._rzH||{risk:0,safe:0,kind:0,cruel:0};S._rzH[ps[3]]+=6;if(all)S._rzT=ps[3]}}
 T_(()=>log(`🦸 <b>${E(S.name)}</b>${h.ep?` 「${E(h.ep)}」`:''}${h.ps&&ps?` · ${ps[0]} ${L(ps[1],ps[2])}`:''}${h.q?`<br>🗨️ "${E(h.q)}"`:''}${fx}`,'myth'));
 (h.tie||[]).forEach(t=>{if(t.n)T_(()=>log(`${E(t.ic||RL[t.rl][0])} <b>${E(t.n)}</b> — ${L(RL[t.rl][1],RL[t.rl][2])} · ${ST[t.st]||''}`,'sum'))});
 k.hrS.fb=0;fb()}
const PAST=()=>{const k=K(),h=HRp();if(!k||!h)return[];const sa=k.x.sa|0;return(h.bg||[]).map((b,i)=>Object.assign({i},b)).filter(b=>(b.a|0)<sa).sort((a,b)=>a.a-b.a)};
// ย้อนความทีละหน้า: ข้อที่ไม่มีทางแยกลงบันทึกเลย · ข้อที่มีทางแยกเปิดเป็นตัวเลือก
function fb(){const k=K(),h=HRp();if(!k||!h||k.hrS.fb==null)return;const list=PAST();
 while(k.hrS.fb<list.length){const b=list[k.hrS.fb],ch=(b.ch||[]).filter(c=>c&&c.t);if(ch.length)break;pkQuiet(b);k.hrS.fb++}
 if(k.hrS.fb>=list.length){k.hrS.fb=null;reg(k);return}
 const n=k.hrS.fb,b=list[n],bk=BK[b.k]||BK[''],ch=(b.ch||[]).filter(c=>c&&c.t);
 ask(`📜 ${L('ย้อนความ','Flashback')} · ${L('อายุ','age')} ${b.a|0} — ${E(b.t||L('วันหนึ่งในอดีต','A day long past'))}`,`${E(b.x||'')}${b.k?`<br><small>${bk[0]} ${L(bk[1],bk[2])}</small>`:''}`,
  ch.map((c,j)=>({t:E(c.t),s:`${c.kd&&KD[c.kd]?KD[c.kd]:''}${c.k&&BK[c.k]?` · ${BK[c.k][0]} ${L(BK[c.k][1],BK[c.k][2])}`:''}`,f(){pk(n,j)}})))}
function pk(n,j){const k=K(),h=HRp();if(!k||!h||k.hrS.fb!==n)return;const b=PAST()[n];if(!b)return;let t=(BK[b.k]||BK[''])[3]();
 const c=(b.ch||[]).filter(z=>z&&z.t)[j];if(c){k.hrS.ch[b.i]=j;S.edf=S.edf||{};S.edf['hq_c'+b.i+'_'+j]=1;if(c.kd)S.edf['hq_kd_'+c.kd]=1;if(c.k){S.edf['hq_k_'+c.k]=1;t+=(BK[c.k]||BK[''])[3]()}
  if(c.kd){S._rzH=S._rzH||{risk:0,safe:0,kind:0,cruel:0};S._rzH[c.kd]=(S._rzH[c.kd]|0)+2}
  T_(()=>log(`📜 ${L('อายุ','Age')} ${b.a|0} — ${E(b.t)}: ${L('คุณ','you')}「${E(c.t)}」${t}`,'epic'))}
 if(b.k){S.edf=S.edf||{};S.edf['hq_k_'+b.k]=1}
 k.hrS.fb=n+1;setTimeout(fb,350)}
function pkQuiet(b){const t=(BK[b.k]||BK[''])[3]();if(b.k){S.edf=S.edf||{};S.edf['hq_k_'+b.k]=1}T_(()=>log(`📜 ${L('อายุ','Age')} ${b.a|0} — ${E(b.t)}${t}`,'sum'))}

// =================================================================== 🔗 เหตุการณ์เชื่อมโยง (สร้างจากตัวเอกของโลก)
const REG={};
function reg(k){if(!k||!window.EVD)return;const h=k.x&&k.x.hr;if(!h)return;if(!REG[k.c]){REG[k.c]=1;const L0=gen(h,k);if(L0.length)T_(()=>EVD.pack('hr'+k.c,L0))}
 // ชะตาที่รออยู่: ข้อประวัติที่อายุ ≥ อายุเริ่ม → เข้าคิวตรงอายุ
 if(!k.hrQ){k.hrQ=1;const sa=k.x.sa|0;S.edq=S.edq||[];(h.bg||[]).forEach((b,i)=>{if((b.a|0)>=sa&&(b.a|0)>(S.age|0)-1)S.edq.push({id:id(k,'f'+i),at:Math.max((S.age|0)+1,b.a|0),ctx:{pa:S.age|0}})})}}
const id=(k,s)=>'hq'+k.c+'_'+s;
function gen(h,k){const sa=k.x.sa|0,A=(a,b)=>[sa+a,sa+b],out=[],nm=E(h.n||L('คุณ','you'));const W='*';
 const push=e=>{(e.o||[]).forEach((o,j)=>{if(o.chance&&o.c3){e.o[j]=Object.assign({},o,{chance:[o.chance[0],o.chance[1],o.chance[2],o.c3,o.c4]});delete e.o[j].c3;delete e.o[j].c4}});out.push(Object.assign({w:W,sc:{}},e))};
 // ── ชะตาที่รออยู่ (ข้อประวัติอนาคต)
 (h.bg||[]).forEach((b,i)=>{if((b.a|0)<sa)return;const ch=(b.ch||[]).filter(c=>c&&c.t);const bk=BK[b.k]||BK[''];
  push({id:id(k,'f'+i),root:1,t:`⏳ ${E(b.t||L('ชะตาที่รออยู่','The fate that waited'))}`,x:`${E(b.x||'')}${b.k?` <small>(${bk[0]} ${L(bk[1],bk[2])})</small>`:''}`,
   o:ch.length?ch.map((c,j)=>({t:E(c.t),set:'hq_c'+i+'_'+j+(c.k?',hq_k_'+c.k:'')+(c.kd?',hq_kd_'+c.kd:''),fx:'hqk',hk:[b.k,c.k],log:`${L('ชะตาที่ผู้สร้างโลกเขียนไว้มาถึงแล้ว','The fate written for this world has come')} — ${E(c.t)}`})):[{t:L('ยอมรับชะตา','Accept your fate'),fx:'hqk',hk:[b.k],set:b.k?'hq_k_'+b.k:'',log:L('สิ่งที่ถูกลิขิตไว้ได้เกิดขึ้นแล้ว','What was written has happened')}]})});
 // ── ผลของทางแยกในอดีต (ย้อนมาหา)
 (h.bg||[]).forEach((b,i)=>{(b.ch||[]).filter(c=>c&&c.t).forEach((c,j)=>{const kd=c.kd||'safe';const X={
   kind:[L('🔁 คนที่จำวันนั้นได้','🔁 One who remembers that day'),L(`ตอนอายุ ${b.a|0} ในเรื่อง「${E(b.t)}」 คุณเลือก「${E(c.t)}」 วันนี้มีคนมาคุกเข่าตรงหน้า "ข้าคือคนที่รอดเพราะท่านวันนั้น"`,`At ${b.a|0}, in “${E(b.t)}”, you chose “${E(c.t)}”. Today someone kneels before you: "I lived because of you that day."`),
     [{t:L('🤝 พยุงเขาขึ้นมา','🤝 Help them up'),e:{karma:4,cha:2},log:L('เขาอยู่รับใช้คุณไปหลายปี และไม่เคยเล่าว่าวันนั้นเขาเกือบตายแค่ไหน','They served you for years, never telling how close to death they came that day')},{t:L('🎁 ขอให้ไปช่วยคนอื่นต่อ','🎁 Ask them to pay it forward'),e:{karma:6},log:L('เขาไปจริงๆ และส่งจดหมายมาทุกปีว่าช่วยใครไปบ้าง','They really did, and wrote every year about who they helped')}]],
   cruel:[L('🔁 สิ่งที่ตามมาจากวันนั้น','🔁 What followed from that day'),L(`ตอนอายุ ${b.a|0} ในเรื่อง「${E(b.t)}」 คุณเลือก「${E(c.t)}」 มีคนเห็น และเขาเก็บมันไว้จนถึงวันนี้`,`At ${b.a|0}, in “${E(b.t)}”, you chose “${E(c.t)}”. Someone saw, and kept it until today.`),
     [{t:L('⚔️ ปิดปากเขา','⚔️ Silence them'),chance:[.5,{karma:-6,fame:2},{hp:-25,fame:-6}],c3:L('เรื่องเงียบไปอีกครั้ง คุณรู้ว่ามันจะไม่เงียบตลอดไป','It goes quiet again. You know it won\'t stay quiet'),c4:L('เขาเร็วกว่าที่คิด และเรื่องเก่ากระจายไปทั่ว','They were faster than you thought, and the old story spreads')},{t:L('🙇 ยอมรับ ชดใช้','🙇 Admit it, make amends'),e:{karma:6,mp:-.15,fame:-2},log:L('คุณจ่ายสิ่งที่จ่ายได้ บางอย่างจ่ายคืนไม่ได้','You paid what could be paid. Some things can\'t be')}]],
   risk:[L('🔁 แผลจากวันที่กล้าเกินไป','🔁 The scar from a reckless day'),L(`สิ่งที่คุณ「${E(c.t)}」ตอนอายุ ${b.a|0} ทิ้งรอยไว้ วันนี้มันกลายเป็นตำนานเล็กๆ ที่คนแถวนี้เล่าต่อ`,`What you did — “${E(c.t)}” at ${b.a|0} — left a mark. Today it has become a small local legend.`),
     [{t:L('😏 ยอมรับว่าเป็นคุณ','😏 Admit it was you'),e:{fame:6},log:L('เด็กๆ เริ่มเลียนแบบคุณ บางคนเจ็บตัว','Kids start copying you. Some get hurt')},{t:L('🤐 ปฏิเสธ','🤐 Deny it'),e:{int:1},log:L('ตำนานเป็นของคนอื่นไป คุณยิ้มอยู่คนเดียว','The legend goes to someone else. You smile alone')}]],
   safe:[L('🔁 ถ้าวันนั้น…','🔁 If only that day…'),L(`ตอนอายุ ${b.a|0} คุณเลือก「${E(c.t)}」 มันพาคุณรอดมาถึงวันนี้ แต่คืนนี้คุณฝันว่าเลือกอีกทาง`,`At ${b.a|0} you chose “${E(c.t)}”. It kept you alive to this day, but tonight you dreamt of the other path.`),
     [{t:L('🕯️ ไปที่ที่เกิดเรื่อง','🕯️ Go back to where it happened'),e:{karma:3,hp:3},log:L('ที่นั่นไม่เหลืออะไร นอกจากต้นไม้ที่โตขึ้นมาแทน','Nothing remains there but a tree that grew in its place')},{t:L('😶 ไม่คิดถึงมัน','😶 Don\'t think about it'),e:{hp:-3}}]]}[kd]||null;if(!X)return;
  push({id:id(k,'c'+i+'_'+j),need:'hq_c'+i+'_'+j,age:A(Math.max(3,8-(b.a|0)%5),40),p:.09,once:1,t:X[0],x:X[1],o:X[2].map(o=>o.chance?{t:o.t,chance:[o.chance[0],o.chance[1],o.chance[2],o.c3,o.c4]}:o)})})});
 // ── ผลติดตัวจากประวัติ → เรื่องที่ตามมา
 const ENm=(h.tie||[]).find(t=>t.rl==='enemy'&&t.n);
 const KX={orphan:[L('👣 คนที่อ้างว่าเป็นครอบครัวแท้ๆ','👣 Someone claiming to be your real family'),L('ผู้หญิงแปลกหน้ามายืนหน้าประตู บอกว่าเป็นน้าแท้ๆ ของคุณ ในมือมีผ้าห่อตัวเด็กสีซีดที่คุณไม่เคยเห็น แต่รอยปักตรงมุมเป็นชื่อเล่นของคุณ','A stranger at the door says she is your real aunt. She holds a faded baby wrap you\'ve never seen, but the corner is embroidered with your childhood name.'),
   [{t:L('🫂 เชื่อ ยอมรับเธอ','🫂 Believe her'),chance:[.6,{karma:3,cha:2},{mp:-.25}],c3:L('เธอเล่าเรื่องพ่อแม่ให้ฟังทั้งคืน เรื่องที่คุณไม่เคยรู้ว่าอยากรู้มากแค่ไหน','She tells you about your parents all night — things you never knew you needed'),c4:L('สามเดือนต่อมาเธอหายไปพร้อมเงินเก็บ ผ้าห่อตัวนั้นซื้อมาจากตลาด','Three months later she vanished with your savings. The wrap was bought at a market')},{t:L('🔍 ถามเรื่องที่มีแค่ครอบครัวรู้','🔍 Ask what only family would know'),e:{int:2},log:L('เธอตอบได้ข้อเดียว แล้วร้องไห้ "ข้าแค่อยากมีครอบครัวเหมือนกัน"','She gets one answer right, then cries: "I just wanted a family too."')},{t:L('🚪 ปิดประตู','🚪 Close the door'),e:{hp:-2}}]],
  scar:[L('🦴 แผลเก่ากำเริบ','🦴 The old wound flares'),L('แผลที่ติดตัวมาตั้งแต่ก่อนเรื่องจะเริ่ม เจ็บขึ้นมาในวันที่สำคัญที่สุด','The wound you carried from before this story began flares on the day that matters most.'),
   [{t:L('🦿 ฝืนต่อ','🦿 Push through'),chance:[.5,{fame:5,hp:-10},{hp:-25,pw:-.04}],c3:L('คุณทำได้ และไม่มีใครรู้ว่าเจ็บแค่ไหน','You did it, and nobody knew how much it hurt'),c4:L('ร่างกายยอมแพ้ก่อนใจ','Your body gave up before your will did')},{t:L('🛏️ ยอมพัก','🛏️ Rest'),e:{pw:-.02,hp:12}}]],
  skill:[L('📜 เจ้าของวิชาตามมาทวง','📜 The art\'s true owner comes'),L('ชายชราคนหนึ่งจำท่าของคุณได้ "วิชานี้เป็นของสำนักข้า เจ้าได้มาจากไหน"','An old man recognises your moves. "That art belongs to my school. Where did you learn it?"'),
   [{t:L('⚔️ วิชาเป็นของคนที่ใช้มัน','⚔️ An art belongs to whoever uses it'),chance:[.5,{pw:.05,fame:4},{hp:-25}],grow:1,c3:L('เขาแพ้ แล้วหัวเราะ "อย่างน้อยมันไม่ตายไปกับข้า"','He loses, and laughs: "At least it won\'t die with me."'),c4:L('เขาชนะ แล้วไม่เอาอะไรคืน แค่บอกให้ใช้ให้ดี','He wins, takes nothing back, and tells you to use it well')},{t:L('🙇 ขอเรียนต่อให้ถูกต้อง','🙇 Ask to learn it properly'),e:{pw:.04,int:2,karma:2}}]],
  rich:[L('💰 ญาติแย่งมรดก','💰 Relatives fight over the inheritance'),L('ลุงป้าที่ไม่เคยมาหาโผล่มาพร้อมกันทั้งตระกูล ทุกคนถือกระดาษคนละแผ่น','Uncles and aunts who never visited all arrive at once, each holding a different paper.'),
   [{t:L('⚖️ แบ่งให้ตามจริง','⚖️ Split it fairly'),e:{mp:-.25,karma:4}},{t:L('🛡️ ไม่ให้สักแดง','🛡️ Give them nothing'),e:{cha:-2,mp:.05},log:L('งานศพครั้งถัดไปในตระกูล ไม่มีใครเชิญคุณ','At the next family funeral, nobody invites you')}]],
  poor:[L('🪙 คนที่เคยดูถูกตอนคุณจน','🪙 The one who scorned you when you were poor'),L('เจ้าของร้านที่เคยไล่คุณออกจากหน้าร้านตอนเด็ก วันนี้มาขอยืมเงินคุณ เขาจำคุณไม่ได้','The shopkeeper who chased you off as a child comes to borrow money. He doesn\'t recognise you.'),
   [{t:L('💸 ให้ยืม ไม่บอกว่าเป็นใคร','💸 Lend it, don\'t tell him'),e:{mp:-.1,karma:5}},{t:L('😤 บอกให้รู้ว่าเป็นใคร แล้วปฏิเสธ','😤 Tell him who you are, then refuse'),e:{fame:1,karma:-2},log:L('หน้าเขาซีดลง ความสะใจอยู่ได้ไม่ถึงคืน','His face goes pale. The satisfaction doesn\'t last the night')}]],
  fame:[L('⭐ คนมาท้าพิสูจน์ชื่อ','⭐ Someone challenges your name'),L('ชื่อเสียงเก่าของคุณดังไปถึงคนที่อยากดังกว่า เขามายืนท้าต่อหน้าทุกคน','Your old renown reaches someone hungry for more. He challenges you in front of everyone.'),
   [{t:L('⚔️ รับคำท้า','⚔️ Accept'),chance:[.55,{fame:6},{fame:-8,hp:-15}],grow:1,c3:L('ชื่อคุณดังกว่าเดิม','Your name grows louder'),c4:L('ชื่อเก่าพังในวันเดียว','An old name broken in a day')},{t:L('🙏 ยกชื่อให้เขาไป','🙏 Let him have the name'),e:{fame:-4,karma:3}}]],
  infamy:[L('🩸 ลูกของเหยื่อ','🩸 The victim\'s child'),L('ตราบาปที่ติดตัวมามีหน้าตาแล้ว เด็กหนุ่มคนหนึ่งยืนถือมีดสั่นๆ "ท่านจำพ่อข้าได้ไหม"','The stain you carried now has a face. A young man holds a shaking knife: "Do you remember my father?"'),
   [{t:L('🙇 คุกเข่า ยอมรับ','🙇 Kneel and admit it'),chance:[.55,{karma:10},{hp:-30,karma:4}],c3:L('มีดหล่นจากมือเขา','The knife falls from his hand'),c4:L('มีดไม่หล่น','The knife doesn\'t fall')},{t:L('⚔️ ป้องกันตัว','⚔️ Defend yourself'),e:{karma:-8},log:L('คุณสร้างตราบาปใหม่ในวันที่ควรล้างตราบาปเก่า','You made a new stain on the day you could have washed the old one')}]],
  learn:[L('🧠 อาจารย์เก่าชวนกลับ','🧠 Your old teacher calls you back'),L('อาจารย์ที่สอนคุณอ่านเขียนแก่มากแล้ว ขอให้กลับไปสอนแทนก่อนที่เขาจะตาย','The teacher who taught you to read is very old now, and asks you to take over before he dies.'),
   [{t:L('📚 กลับไปสอน','📚 Go back and teach'),e:{int:3,karma:4,pw:-.02}},{t:L('🙏 ส่งเงินช่วยแทน','🙏 Send money instead'),e:{mp:-.1}}]],
  charm:[L('💬 สองหัวใจ','💬 Two hearts'),L('คนสองคนรักคุณในเวลาเดียวกัน และทั้งคู่เป็นเพื่อนกัน','Two people love you at once — and they are friends.'),
   [{t:L('💞 เลือกคนแรก','💞 Choose the first'),e:{cha:2,karma:-1}},{t:L('💞 เลือกคนที่สอง','💞 Choose the second'),e:{cha:2,karma:-1}},{t:L('🚶 ไม่เลือกใคร','🚶 Choose no one'),e:{karma:3,hp:-3},log:L('ทั้งคู่ยังเป็นเพื่อนกัน และไม่มีใครพูดถึงคุณอีก','They stayed friends, and never spoke of you again')}]],
  vow:[L('🗡️ คนที่คุณสาบานแค้น','🗡️ The one you swore vengeance on'),ENm?L(`คุณเจอ ${E(ENm.n)} แล้ว แก่กว่าที่คิด เขากำลังจูงหลานข้ามถนน`,`You found ${E(ENm.n)}. Older than you imagined, walking a grandchild across the road.`):L('คนที่คุณสาบานจะฆ่าตั้งแต่เด็ก ตอนนี้แก่แล้ว และกำลังจูงหลานข้ามถนน','The one you swore to kill as a child is old now, walking a grandchild across the road.'),
   [{t:L('🗡️ ทำตามคำสาบาน','🗡️ Keep your vow'),e:{karma:-10,pw:.03},set:'hq_vowK',log:L('เด็กคนนั้นร้องไห้เหมือนที่คุณเคยร้องไห้','The child cried the way you once cried')},{t:L('🚶 เดินผ่านไป','🚶 Walk past'),e:{karma:8},set:'hq_vowF',log:L('คำสาบานที่แบกมาทั้งชีวิตหนักน้อยลงกว่าที่คิด','The vow you carried all your life weighed less than you thought')}]],
  kind:[L('🤲 บุญที่ย้อนกลับ','🤲 Kindness returned'),L('ในวันที่คุณตกต่ำที่สุด มีคนที่คุณเคยช่วยไว้ตั้งแต่ก่อนเรื่องจะเริ่ม เดินเข้ามาพร้อมข้าวหนึ่งหม้อ','On your lowest day, someone you helped long before this story began walks in with a pot of rice.'),
   [{t:L('🍚 รับไว้','🍚 Accept'),e:{hp:12,karma:2}}]],
  sick:[L('🤒 โรคติดตัวกำเริบ','🤒 The illness returns'),L('ไอเป็นเลือดตอนเช้า หมอเทวดาอยู่ห่างไปสามเมือง ค่ารักษาเท่ากับทุกอย่างที่มี','You cough blood in the morning. The miracle doctor is three cities away and costs everything you own.'),
   [{t:L('🧳 ไปหาหมอเทวดา','🧳 Go to the doctor'),chance:[.6,{hp:20,mp:-.4},{mp:-.4,hp:-10}],c3:L('ยาขมจนลืมชื่อตัวเอง แต่คุณหายใจได้เต็มปอดเป็นครั้งแรก','The medicine is bitter enough to forget your name, but you breathe deep for the first time'),c4:L('หมอเทวดาตายก่อนคุณไปถึงสองวัน','The doctor died two days before you arrived')},{t:L('🏠 อยู่บ้านกับคนที่รัก','🏠 Stay home with loved ones'),e:{karma:3,hp:-8}}]]};
 Object.keys(KX).forEach(key=>{const X=KX[key];push({id:id(k,'k_'+key),need:'hq_k_'+key,age:A(4,38),p:.07,once:1,t:X[0],x:X[1],o:X[2].map(o=>o.chance?{t:o.t,chance:[o.chance[0],o.chance[1],o.chance[2],o.c3,o.c4],grow:o.grow}:o)})});
 // ── คนสำคัญ
 (h.tie||[]).forEach((t,i)=>{if(!t.n)return;const n=E(t.n),ic=E(t.ic||RL[t.rl][0]),P='t'+i,R=t.rl,Sx=t.st;const rt=(s,e)=>push(Object.assign({id:id(k,P+s),root:1},e));
  if(Sx==='lost'){push({id:id(k,P+'a'),age:A(2,28),p:.12,once:1,t:`${ic} ${L(`ข่าวของ${n}`,`News of ${n}`)}`,x:L(`พ่อค้าเร่บอกว่าเห็นคนหน้าเหมือน${n}ที่เมืองชายแดน ${R==='lover'?'ยังใส่ปิ่นอันเดิม':'มีแผลเป็นที่คิ้วเหมือนกัน'}`,`A peddler says he saw someone who looks like ${n} in a border town.`),
    o:[{t:L('🧳 ทิ้งทุกอย่างไปตามหา','🧳 Drop everything and search'),e:{mp:-.15,pw:-.02},next:[id(k,P+'b'),1,3]},{t:L('📮 ฝากจดหมายไปกับพ่อค้า','📮 Send a letter with the peddler'),next:[id(k,P+'c'),3,8]},{t:L('😶 คงไม่ใช่หรอก','😶 Probably not them'),e:{hp:-2},log:L(`คืนนั้นคุณนอนไม่หลับ นึกถึง${n}ทั้งคืน`,`You lie awake all night thinking of ${n}`)}]});
   rt('b',{t:`${ic} ${L(`เจอ${n}แล้ว`,`You found ${n}`)}`,x:L(`${n}ยืนอยู่ตรงหน้า โตขึ้น ผอมลง และมีชีวิตที่ไม่มีคุณอยู่ในนั้นมาหลายปี`,`${n} stands before you — older, thinner, with years of a life you weren't part of.`),
    o:[{t:L('🫂 กอดไว้','🫂 Hold them'),chance:[.6,{karma:5,cha:2,hp:8},{hp:-6}],set:'hq_'+P+'met',c3:L(`${n}ร้องไห้ในอ้อมแขนคุณ เหมือนตอนเด็กที่หกล้ม`,`${n} cries in your arms like a child who fell`),c4:L(`${n}ตัวแข็งทื่อในอ้อมแขน แล้วค่อยๆ ผลักคุณออก "ช้าไปแล้ว"`,`${n} stiffens, then slowly pushes you away: "Too late."`)},{t:L('🗣️ ถามว่าหายไปไหนมา','🗣️ Ask where they\'ve been'),e:{int:1},set:'hq_'+P+'met',log:L(`${n}เล่าทั้งคืน เรื่องที่คุณไม่อยากได้ยิน แต่ต้องฟัง`,`${n} talks all night — things you didn't want to hear but had to`),next:[id(k,P+'d'),5,15]}]});
   rt('c',{t:`📮 ${L(`จดหมายตอบจาก${n}`,`A reply from ${n}`)}`,x:L(`ลายมือที่จำได้ตั้งแต่เด็ก เขียนสั้นๆ ว่า "ข้ายังอยู่ แต่อย่ามาหาข้าเลย"`,`Handwriting you've known since childhood: "I'm alive. Don't come looking for me."`),
    o:[{t:L('🧳 ไปอยู่ดี','🧳 Go anyway'),e:{mp:-.1},next:[id(k,P+'b'),1,2]},{t:L('📜 เคารพคำขอ','📜 Respect the wish'),e:{karma:3,hp:-3},log:L('คุณเก็บจดหมายไว้ใต้หมอนจนกระดาษขาด','You kept the letter under your pillow until it fell apart')}]});
   rt('d',{t:`${ic} ${L(`${n}ป่วยหนัก`,`${n} falls gravely ill`)}`,x:L(`${n}ที่เพิ่งได้กลับมาอยู่ด้วยกัน ไข้ขึ้นไม่ลดมาเจ็ดวัน "อย่างน้อยครั้งนี้ข้าก็ไม่ได้หายไปเฉยๆ"`,`${n}, finally back with you, has had a fever for seven days. "At least this time I didn't just vanish."`),
    o:[{t:L('🫗 ทำทุกทางเพื่อรักษา','🫗 Do everything to save them'),chance:[.45,{mp:-.3,karma:5},{mp:-.3,hp:-8}],c3:L(`${n}รอด และไม่เคยหายไปไหนอีก`,`${n} survives, and never leaves again`),c4:L(`${n}จากไปตอนรุ่งสาง มือยังจับมือคุณอยู่`,`${n} passes at dawn, still holding your hand`)}]})}
  else if(Sx==='dead'){push({id:id(k,P+'a'),age:A(3,30),p:.1,once:1,t:`${ic} ${L(`ความจริงเรื่องการตายของ${n}`,`The truth about ${n}'s death`)}`,x:L(`คนแปลกหน้าเมาเหล้าพูดถึงคืนที่${n}ตาย เขารู้รายละเอียดที่คนนอกไม่ควรรู้`,`A drunk stranger talks about the night ${n} died. He knows things an outsider shouldn't.`),
    o:[{t:L('🔍 สืบต่อ','🔍 Dig deeper'),next:[id(k,P+'b'),1,4]},{t:L('🕯️ ปล่อยให้คนตายได้พัก','🕯️ Let the dead rest'),e:{karma:3},log:L(`คุณจุดธูปให้${n} แล้วไม่ถามอะไรอีก`,`You light incense for ${n} and ask no more`)}]});
   rt('b',{t:`🗡️ ${L(`คนที่ทำให้${n}ตาย`,`The one who killed ${n}`)}`,x:L(`คุณเจอเขาแล้ว เขาไม่ใช่ปีศาจ เป็นแค่คนธรรมดาที่กลัวมากในคืนนั้น และกลัวทุกคืนตั้งแต่นั้น`,`You found him. Not a monster — just an ordinary man who was terrified that night, and every night since.`),
    o:[{t:L('⚔️ ชำระแค้น','⚔️ Take revenge'),chance:[.6,{pw:.03,karma:-6},{hp:-30}],grow:1,c3:L(`มันจบแล้ว คุณยืนอยู่หน้าหลุมศพ${n}ทั้งวันแต่ไม่รู้จะพูดอะไร`,`It's over. You stand at ${n}'s grave all day with nothing to say`),c4:L('เขาสู้เหมือนคนที่ไม่มีอะไรจะเสีย','He fought like a man with nothing to lose')},{t:L('🕊️ ยกโทษ','🕊️ Forgive'),e:{karma:10,hp:-4},log:L('มันไม่ได้ทำให้หายเจ็บ แต่ทำให้คุณนอนหลับ','It didn\'t stop the hurt, but it let you sleep')}]})}
  else if(R==='lover'){push({id:id(k,P+'a'),age:A(1,20),p:.13,once:1,t:`💞 ${n}`,x:L(`${n}กลับมาที่${'{home}'} ยังยิ้มแบบเดิม แต่ถามคำถามที่รอมาหลายปี "เราจะเอายังไงกันต่อ"`,`${n} returns, same smile, and asks the question they've held for years: "So what are we?"`),
    o:[{t:L('💍 แต่งงานกัน','💍 Marry'),e:{cha:3,karma:3,hp:6},set:'hq_'+P+'wed',log:L(`งานเล็กๆ คนมาไม่ถึงสิบ ${n}ร้องไห้ตั้งแต่ต้นจนจบ`,`A small wedding, fewer than ten guests. ${n} cries from start to finish`),next:[id(k,P+'w'),15,30]},{t:L('⏳ ขอเวลาอีกหน่อย','⏳ Ask for more time'),next:[id(k,P+'b'),4,9]},{t:L('💔 ให้เขาไปมีชีวิตใหม่','💔 Let them go'),e:{karma:2,hp:-5}}]});
   rt('b',{t:`💌 ${L(`การ์ดแต่งงานของ${n}`,`${n}'s wedding card`)}`,x:L(`การ์ดแต่งงานส่งมาถึงคุณ ชื่อเจ้าบ่าว/เจ้าสาวไม่ใช่คุณ ท้ายการ์ดเขียนด้วยลายมือ "ข้ารอแล้วนะ"`,`A wedding card arrives. The other name isn't yours. At the bottom, handwritten: "I did wait."`),o:[{t:L('🎁 ไปร่วมงาน ยิ้มให้','🎁 Attend, and smile'),e:{karma:4,hp:-4}},{t:L('🍶 ไม่ไป','🍶 Don\'t go'),e:{hp:-6}}]});
   rt('w',{t:`🕯️ ${L(`${n}จากไปก่อน`,`${n} goes first`)}`,x:L(`หลายสิบปีด้วยกัน วันนี้${n}หลับไปแล้วไม่ตื่น บนโต๊ะมีชาสองถ้วยที่เพิ่งชงเหมือนทุกเช้า`,`Decades together. Today ${n} slept and didn't wake. Two cups of tea sit on the table, freshly made as every morning.`),o:[{t:L('🍵 ดื่มชาถ้วยของเขา','🍵 Drink their cup'),e:{karma:3,hp:-8},log:L('คุณชงชาสองถ้วยทุกเช้าจนวันสุดท้าย','You made two cups every morning until your last day')}]})}
  else if(R==='rival'){push({id:id(k,P+'a'),age:A(1,15),p:.13,once:1,t:`⚔️ ${L(`${n}มาท้า`,`${n} challenges you`)}`,x:L(`${n}ยืนรอที่ลานกว้าง "ครั้งก่อนยังไม่จบ"`,`${n} waits in the square. "Last time wasn't finished."`),o:[{t:L('⚔️ สู้','⚔️ Fight'),chance:[.5,{fame:5,pw:.03},{hp:-15,fame:-2}],grow:1,c3:L(`${n}ล้มลงแล้วหัวเราะ "ปีหน้าเจอกัน"`,`${n} falls and laughs: "Same time next year."`),c4:L(`${n}ชนะ แล้วยื่นมือดึงคุณลุก "อย่าเพิ่งแก่นะ"`,`${n} wins and pulls you up: "Don't get old on me."`),next:[id(k,P+'b'),6,14]},{t:L('🍶 ชวนดื่มแทน','🍶 Share a drink instead'),e:{cha:2},next:[id(k,P+'b'),6,14]}]});
   rt('b',{t:`⚔️ ${L(`${n}ขอความช่วยเหลือ`,`${n} asks for help`)}`,x:L(`คู่แข่งตลอดชีวิตของคุณ ถูกศัตรูที่ใหญ่กว่าตามล่า คนแรกที่เขานึกถึงคือคุณ`,`Your lifelong rival is hunted by a bigger enemy. You're the first person they thought of.`),o:[{t:L('🛡️ ไปช่วย','🛡️ Go help'),chance:[.55,{fame:6,karma:4},{hp:-30}],grow:1,c3:L(`คุณกับ${n}ยืนหลังชนหลังเป็นครั้งแรก`,`You and ${n} fight back to back for the first time`),c4:L(`คุณไปถึงช้าไปครึ่งก้าน ${n}รอดแต่เสียแขนข้างหนึ่ง`,`You arrive a moment late. ${n} lives but loses an arm`)},{t:L('😶 นี่ไม่ใช่เรื่องของเรา','😶 Not our fight'),e:{karma:-4},log:L(`ปีต่อมาไม่มีใครมาท้าคุณที่ลานกว้างอีก`,`The next year, no one waits for you in the square`)}]})}
  else if(R==='enemy'){push({id:id(k,P+'a'),age:A(2,25),p:.12,once:1,t:`👹 ${L(`${n}ปรากฏตัว`,`${n} appears`)}`,x:L(`${n}ยืนขวางทางพร้อมลูกน้อง ${'{law}'}ไม่อยู่แถวนี้`,`${n} blocks your road with his men. No law nearby.`),o:[{t:L('⚔️ สู้','⚔️ Fight'),chance:[.45,{fame:6,pw:.03},{hp:-30}],grow:1,c3:L(`${n}ถอยไป "ยังไม่จบ"`,`${n} retreats: "This isn't over."`),c4:L(`${n}ทิ้งรอยไว้ให้คุณจำ`,`${n} leaves you a scar to remember`),next:[id(k,P+'b'),5,15],nextF:[id(k,P+'b'),5,15]},{t:L('🏃 หนี','🏃 Run'),e:{fame:-3},next:[id(k,P+'b'),5,15]}]});
   rt('b',{t:`👹 ${L(`ครั้งสุดท้ายกับ${n}`,`The last time with ${n}`)}`,x:L(`${n}แก่ลง คุณก็เช่นกัน ทั้งคู่รู้ว่านี่คือครั้งสุดท้าย`,`${n} has grown old, and so have you. You both know this is the last time.`),o:[{t:L('⚔️ จบมันที่นี่','⚔️ End it here'),chance:[.55,{fame:10,karma:-3},{hp:-45}],grow:1,c3:L(`${n}ล้มลง คำสุดท้ายคือชื่อของใครบางคนที่คุณไม่รู้จัก`,`${n} falls. His last word is a name you don't know`),c4:L(`${n}ชนะ แต่ไม่ฆ่าคุณ "อยู่ให้แก่ตายอย่างข้า"`,`${n} wins but spares you: "Live long enough to grow old like me."`)},{t:L('🍵 นั่งคุยกันครั้งแรก','🍵 Talk for the first time'),e:{karma:8},log:L(`ศัตรูตลอดชีวิตเล่าเรื่องลูกสาวให้ฟัง คุณไม่รู้ว่าเขามีลูก`,`Your lifelong enemy tells you about his daughter. You never knew he had one`)}]})}
  else if(R==='mentor'){push({id:id(k,P+'a'),age:A(1,18),p:.12,once:1,t:`🧓 ${L(`บทเรียนสุดท้ายของ${n}`,`${n}'s last lesson`)}`,x:L(`${n}เรียกคุณมาตอนตีห้า "วันนี้ข้าจะสอนสิ่งที่ข้าไม่เคยสอนใคร"`,`${n} calls you at dawn: "Today I teach what I never taught anyone."`),o:[{t:L('🙇 ตั้งใจเรียน','🙇 Learn'),e:{pw:.05,int:2},next:[id(k,P+'b'),5,15]},{t:L('❓ ถามว่าทำไมต้องวันนี้','❓ Ask why today'),e:{int:2},log:L(`${n}ไม่ตอบ แต่มือที่จับดาบสั่นกว่าที่เคย`,`${n} doesn't answer, but the hand on the sword shakes more than before`),next:[id(k,P+'b'),2,6]}]});
   rt('b',{t:`🕯️ ${L(`${n}ใกล้ถึงเวลา`,`${n}'s time is near`)}`,x:L(`${n}นอนอยู่บนเตียง ยื่นของสิ่งเดียวที่มีให้ "ข้าสอนเจ้าได้ไม่หมด ที่เหลือเจ้าต้องหาเอง"`,`${n} lies in bed and hands you the one thing they own: "I couldn't teach you everything. Find the rest yourself."`),o:[{t:L('🫴 รับไว้','🫴 Take it'),e:{pw:.03,karma:3},log:L(`คุณสอนศิษย์ด้วยคำพูดของ${n}ไปจนวันสุดท้าย`,`You taught your own students with ${n}'s words until the end`)}]})}
  else{// ญาติ/เพื่อน ที่ยังอยู่
   push({id:id(k,P+'a'),age:A(3,25),p:.12,once:1,t:`${ic} ${L(`${n}มาขอความช่วยเหลือ`,`${n} needs your help`)}`,x:L(`${n}มาหาตอนดึก ติดหนี้คนที่ไม่ควรติด และไม่มีใครเหลือให้หันไปหาแล้ว`,`${n} comes late at night — in debt to the wrong people, with nobody else left.`),o:[{t:L('💸 ช่วยใช้หนี้','💸 Pay the debt'),e:{mp:-.25,karma:5},next:[id(k,P+'b'),8,20]},{t:L('⚔️ ไปจัดการคนพวกนั้น','⚔️ Deal with them'),chance:[.5,{fame:4},{hp:-25}],grow:1,c3:L('พวกนั้นไม่มาอีก','They never come back'),c4:L(`คุณกับ${n}กลับบ้านพร้อมรอยช้ำทั้งตัว`,`You and ${n} come home bruised all over`),next:[id(k,P+'b'),8,20]},{t:L('🚪 ครั้งนี้ช่วยตัวเองเถอะ','🚪 Help yourself this time'),e:{cha:-2},log:L(`${n}เดินออกไปในความมืด ไม่หันกลับมา`,`${n} walks into the dark without looking back`)}]});
   rt('b',{t:`${ic} ${L(`งานศพของ${n}`,`${n}'s funeral`)}`,x:L(`${n}จากไปก่อนวัยอันควร ที่งานศพมีคนที่${n}เคยช่วยมากกว่าที่คุณคิด และหลายคนรู้จักชื่อคุณจากปาก${n}`,`${n} died too early. More people came than you expected, and many knew your name from ${n}'s stories.`),o:[{t:L('🗣️ ขึ้นพูดไว้อาลัย','🗣️ Give the eulogy'),e:{karma:3,cha:1},log:L('คุณพูดได้สามประโยคก่อนเสียงจะหายไป','You managed three sentences before your voice gave out')}]})}});
 genX(h,k,push,A);
 return out}
// ผลของ "ชะตาที่รออยู่"
// ตัวเอกที่ไม่ได้ถูกเลือก → โผล่ในชีวิตคนที่ถูกเลือก
function genX(h,k,push,A){const all=[h].concat((h.hx||[]).filter(x=>x&&x.n));const me=k.hrX|0;all.forEach((x,i)=>{if(i===me||!x.n)return;const n=E(x.n);
 push({id:id(k,'ox'+i),age:A(3,30),p:.1,once:1,t:`${x.an?'🐾':'🦸'} ${n}${x.ep?` 「${E(x.ep)}」`:''}`,x:L(`คุณเจอคนที่ทุกคนบอกว่าชะตาคล้ายคุณราวกับเงาสะท้อน ${x.q?`เขาพูดประโยคติดปากออกมาโดยไม่รู้ตัว "${E(x.q)}"`:''}`,`You meet someone whose fate mirrors yours. ${x.q?`They mutter their usual line: "${E(x.q)}"`:''}`),
  o:[{t:L('🤝 เป็นเพื่อนกัน','🤝 Become friends'),e:{cha:2,karma:2},set:'hq_ox'+i+'f',log:L(`คุณกับ${n}เล่าอดีตให้กันฟังทั้งคืน แล้วพบว่าเป็นเรื่องเดียวกันคนละมุม`,`You and ${n} trade pasts all night and find it\'s the same story from two sides`),next:[id(k,'oy'+i),6,18]},
   {t:L('⚔️ ท้าประลอง','⚔️ Challenge them'),chance:[.5,{pw:.04,fame:4},{hp:-15}],grow:1,c3:L(`${n}ล้มลงแล้วหัวเราะ`,`${n} falls and laughs`),c4:L(`${n}ชนะ แล้วยื่นมือให้`,`${n} wins and offers a hand`),set:'hq_ox'+i+'r',next:[id(k,'oy'+i),6,18]},{t:L('🚶 เดินผ่านไป','🚶 Walk past'),e:{int:1}}]});
 push({id:id(k,'oy'+i),root:1,t:`${x.an?'🐾':'🦸'} ${L(`${n}มาหาอีกครั้ง`,`${n} returns`)}`,x:L(`${n}มาพร้อมข่าวว่าคนในอดีตของพวกคุณยังไม่จบเรื่อง และอยากให้คุณไปด้วยกัน`,`${n} brings word that someone from your shared past isn\'t finished with you`),
  o:[{t:L('🧭 ไปด้วยกัน','🧭 Go together'),chance:[.6,{fame:6,karma:3},{hp:-25}],grow:1,c3:L('สองคนที่ชะตาเหมือนกันจบเรื่องเก่าได้ในวันเดียว','Two of the same fate close the old story in a day'),c4:L(`คุณรอด แต่${n}ไม่รอด`,`You survive. ${n} does not`)},{t:L('🙏 ให้เขาไปคนเดียว','🙏 Let them go alone'),e:{hp:-3},log:L(`${n}ไม่กลับมา มีแค่จดหมายที่เขียนว่า "ไม่โกรธนะ"`,`${n} never returns — only a note: "No hard feelings."`)}]})})}
(window._evfx=window._evfx||{}).hqk=(ctx,o)=>{const ks=(o&&o.hk)||[];let t='';ks.forEach(k=>{if(k&&BK[k])t+=BK[k][3]()});if(t)T_(()=>log(`⏳ ${L('ชะตาเปลี่ยนตัวคุณ','Fate changes you')}${t}`,'sum'))};

// =================================================================== 👕 ชุดของตัวเอก (มีผลกับภาพจริง · เข้าสำนัก/ฝ่าย = เปลี่ยนเป็นชุดที่นั่น)
T_(()=>{if(typeof meLook!=='function'||meLook._hr)return;const _ml=meLook;meLook=function(){const o=_ml.apply(this,arguments);try{const k=S&&S.pvK,O=k&&k.hrO;if(O&&!S.faction&&!S.path){const P=(OL[O.ol]||[])[3];if(P)Object.assign(o,P);if(O.rb)o.robe=O.rb;if(O.hat==='none')o.hat=null;else if(O.hat)o.hat=O.hat;if(o.hat==='bald'&&S.gender==='หญิง')o.hat=null}}catch(e){}return o};meLook._hr=1;window.meLook=meLook});

// =================================================================== 🗨️ คำพูดติดปาก · 📜 เมนู · ตอนจบ
let lastQ=-9;
H.on('picked','pv4',({title,opt})=>{const k=K(),h=HRp();if(!k||!h||!h.q||!k.hrD||(k.hrS&&k.hrS.skip))return;const a=S.age|0;if(a-lastQ<4)return;const t=String(title||'')+String(opt&&opt.t||'');
 if(/⚔️|🗡️|💀|ดวล|สู้|บุก|ศึก|ฆ่า|ท้า|fight|duel/i.test(t)&&Math.random()<.35){lastQ=a;T_(()=>log(`🗨️ ${E(S.name)}: "${E(h.q)}"`,'sum'))}});
H.on('menu','pv4',m=>{try{const k=K(),h=HRp();if(!k||!h||!k.hrD||k.hrS&&k.hrS.skip)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.hrMB'))return;g.insertAdjacentHTML('beforeend',`<button class="opt hrMB" onclick="_pv4.me()">🦸 ${L('ตัวเอกของโลกนี้','This world\'s lead')}<small>${E(h.ep||h.n||'')}</small></button>`)}catch(e){}});
function me(){const k=K(),h=HRp();if(!k||!h)return;const f=S.edf||{};const ch=k.hrS&&k.hrS.ch||{};
 T_(()=>modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="hrFb">${card(Object.assign({},h,{n:S.name}),k.x.sa)}<h4>📜 ${L('อดีต','The past')}</h4>${(h.bg||[]).map((b,i)=>{const c=ch[i]!=null?(b.ch||[]).filter(z=>z&&z.t)[ch[i]]:null;const fut=(b.a|0)>=(k.x.sa|0);return`<div class="hrLn">${fut?'⏳':'📜'} ${b.a|0} — <b>${E(b.t)}</b>${c?` → 「${E(c.t)}」`:''}${fut&&(S.age|0)<(b.a|0)?` <small>${L('ยังไม่ถึง','not yet')}</small>`:''}</div>`}).join('')}
 <h4>👥 ${L('คนสำคัญ','People')}</h4>${(h.tie||[]).map((t,i)=>`<div class="hrLn">${E(t.ic||RL[t.rl][0])} <b>${E(t.n)}</b> · ${L(RL[t.rl][1],RL[t.rl][2])}${f['hq_t'+i+'met']?' · 🫂 '+L('ได้เจอกันแล้ว','reunited'):''}${f['hq_t'+i+'wed']?' · 💍':''}</div>`).join('')}</div>`,'hrMe'));setTimeout(()=>{const cv=document.querySelector('#modal .hrCv2');if(cv)T_(()=>drawPortrait(cv,meLook(),1))},40)}
H.on('death','pv4',()=>{const k=T_(()=>S&&S.pvK),h=k&&k.x&&k.x.hr;if(!h||!k.hrD||k.hrS&&k.hrS.skip)return;T_(()=>addFeed('ev',`🦸 <b>${E(S.name)}</b>${h.ep?` 「${E(h.ep)}」`:''} — ${L('จบเรื่องของตัวเอกคนนี้','the end of this lead\'s story')}${h.q?`<br>🗨️ "${E(h.q)}"`:''}`,'myth'))});

const css=document.createElement('style');css.textContent=`.pvW .hrTop{display:flex;gap:10px;align-items:center}.pvW .hrCv{width:112px;height:112px;image-rendering:pixelated;border-radius:12px;background:#1c1a28;border:1px solid #ffffff22;flex:none}
.pvW .hrSw,#modal[data-k="hrFb"] .hrSw{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-2px;border:1px solid #fff4}
.pvW .hrR{display:flex;gap:6px;align-items:center;margin:6px 0}.pvW .hrR>input,.pvW .hrR>select{flex:1;min-width:0;min-height:36px;box-sizing:border-box;padding:6px 8px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit;font-size:13px}.pvW .hrR>select option{background:#1c1a28}.pvW .hrA{font-size:12px;opacity:.75;flex:none}.pvW .hrN{flex:0 0 64px!important;width:64px}
.pvW .hrX{flex:none;width:36px;height:36px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit;cursor:pointer}.pvW .hrFk{border-left:2px solid #ffd76a55;padding-left:8px;margin:6px 0}.pvW .hrBg textarea{width:100%;box-sizing:border-box}
.pvW .hrSel{width:100%;min-height:36px;padding:6px 8px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit;font-size:13px}.pvW .hrSel option{background:#1c1a28}
.pvW .hrTag{font-size:11.5px;opacity:.85;padding:2px 6px;border-radius:8px;background:#ffffff10}.pvW .hrIc{width:44px;text-align:center}
.pvW .hrCard,#modal[data-k="hrFb"] .hrCard,#modal[data-k="hrMe"] .hrCard{display:flex;gap:10px;align-items:flex-start;margin:8px 0 10px;padding:10px;border-radius:12px;background:#ffffff0a;border:1px solid #ffd76a44}
.pvW .hrCv2,#modal[data-k="hrFb"] .hrCv2,#modal[data-k="hrMe"] .hrCv2{width:84px;height:84px;flex:none;image-rendering:pixelated;border-radius:10px;background:#1c1a28}
.hrCard .hrMeta{font-size:12px;opacity:.75;margin:2px 0 4px}.hrCard .hrQ{font-style:italic;font-size:13px;margin:4px 0}.hrLn{font-size:13px;margin:3px 0;line-height:1.45}
.hrCard .hrPp{display:inline-block;margin:4px 6px 0 0;padding:3px 8px;border-radius:10px;background:#ffffff10;font-size:12.5px}
#modal[data-k="hrFb"] .hrAge{font-size:12.5px;opacity:.75;margin:0 0 4px;letter-spacing:.02em}#modal[data-k="hrFb"] .hrFx{font-size:13px;opacity:.9}#modal[data-k="hrFb"] .hrSk{margin-top:10px;width:100%}`;document.head.appendChild(css);
window._pv4={sec,s,l,bs,cs,ts,xs,fill,tag,take,pk,me,card,look,gen,BK,PS,OL};
try{wReady('pv4')}catch(e){}
})();
