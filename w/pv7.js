// ============================================================
// /w/pv7.js 🏛️ โลกเชิงลึก (แท็บ "🏛️ ลึกซึ้ง" · ข้อมูล F.x.p7 · เซิร์ฟเวอร์ตรวจ sanP7 ตามระดับ VIP · api pvw7)
//  🏯 ตระกูล (ข้ามชีวิต) · 💞 ความสัมพันธ์ 3 ตอน · 🧠 NPC ที่จำได้ · 🚩 ฝ่ายแย่งอำนาจ (นับรวมทุกผู้เล่น) · 💹 เศรษฐกิจ · 🕳️ ดันเจี้ยน
//  ⛩️ ศาสนา/ข้อห้าม · 🌀 วิชา · 👹 บอสหลายร่าง · 🏁 ตอนจบลับ · 🎙️ ผู้บรรยาย · 🎬 ฉากเปิด/ปิด · 🏆 ภารกิจสัปดาห์ · 🎐 ของที่ระลึก (ตลาด) · 🪨 จารึก
//  ตอนเล่น: S._p7 · H year/picked/death/menu · filter choice/feed · คิวเหตุการณ์ของตัวเอง (ปีละ 1 เรื่อง)
// ============================================================
(function(){if(window._pv7)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const rp=a=>a[Math.floor(Math.random()*a.length)],Rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const F=()=>T_(()=>_pv._f())||null,rd=()=>T_(()=>_pv.rd()),TIER=()=>T_(()=>_pv.tier())|0;
const api7=(o,b)=>T_(()=>api('pvw7',Object.assign({o},b||{})))||Promise.resolve(null);
const kinds=t=>T_(()=>_pv6.kinds(t))||[];
// ---------- ตาราง
const EK={pw:['⚡','พลัง','Power',{pw:.03}],mp:['💰','เงิน','Money',{mp:.15}],int:['🧠','ปัญญา','Wisdom',{int:2}],cha:['💬','เสน่ห์','Charm',{cha:2}],karma:['☯','กรรมดี','Karma',{karma:3}],fame:['⭐','ชื่อเสียง','Fame',{fame:3}],hp:['❤️','พลังชีวิต','Health',{hp:6}]};
const mul=(k,m)=>{const b=EK[k]?EK[k][3]:{},e={};for(const x in b)e[x]=x==='pw'||x==='mp'?+(b[x]*m).toFixed(3):Math.round(b[x]*m);return e};
const TRG={kind:['🤲','ใจดี','Kind'],cruel:['🗡️','โหด','Ruthless'],risk:['🔥','เสี่ยง/สู้','Risk/fight'],safe:['🛡️','ระวัง','Cautious'],talk:['🗣️','เจรจา','Talk'],med:['🩺','รักษา','Heal'],sneak:['🥷','แอบ','Stealth'],money:['💰','เงิน','Money'],study:['📚','เรียน/ฝึก','Study'],love:['💞','ความรัก','Love']};
const O={
 cu:{none:['·','ปกติ','Normal'],curse:['🌑','คำสาปตระกูล','Family curse'],bless:['🌟','พรของบรรพบุรุษ','Ancestral blessing']},
 ty:{fiance:['💍','คู่หมั้น','Betrothed'],rival:['⚔️','คู่แข่งตลอดชีวิต','Lifelong rival'],sibling:['🧒','พี่น้องที่หายไป','Lost sibling'],mentor:['🧓','อาจารย์','Mentor'],friend:['🤝','เพื่อนวัยเด็ก','Childhood friend']},
 ps:{grateful:['🙏','ตอบแทนบุญคุณ','Repays kindness'],vengeful:['😠','แค้นฝังใจ','Holds grudges'],fickle:['🎲','อ่านใจไม่ออก','Unpredictable']},
 fty:{sect:['🏯','สำนัก','Sect'],empire:['👑','ราชสำนัก','Empire'],rebel:['🔥','กบฏ','Rebels'],merchant:['💰','สมาคมพ่อค้า','Merchants'],cult:['🕯️','ลัทธิ','Cult']},
 el:{none:['·','ไม่มีธาตุ','None'],fire:['🔥','ไฟ','Fire'],water:['💧','น้ำ','Water'],wood:['🌿','ไม้','Wood'],metal:['⚙️','โลหะ','Metal'],earth:['🪨','ดิน','Earth'],light:['✨','แสง','Light'],dark:['🌑','มืด','Dark']},
 how:{self:['🧘','ฝึกเอง','Self-taught'],teach:['🧓','มีคนสอน','Taught'],steal:['🥷','ขโมยมา','Stolen']},
 need:{none:['·','ไม่มีเงื่อนไข','None'],talent:['🎁','ต้องมีพรสวรรค์ (ชื่อ)','Needs talent (name)'],ai:['💭','คู่หู AI ยังอยู่','AI companion alive'],skill:['🌀','ต้องมีวิชา (ชื่อ)','Needs skill (name)'],fam:['🏯','ต้องเกิดในตระกูล (ชื่อ)','Born to family (name)']},
 ck:{age:['🎂','อายุถึง','Age ≥'],nokill:['🕊️','ไม่เคยฆ่าใคร','Never killed'],karma:['☯','กรรมดีอย่างน้อย','Karma ≥'],dark:['🌑','กรรมไม่เกิน','Karma ≤'],fame:['⭐','ชื่อเสียงอย่างน้อย','Fame ≥'],sysfree:['🕊️','ปล่อยระบบเป็นอิสระ','Freed the System'],aion:['💭','คู่หูอยู่ถึงวันตาย','Companion stayed'],fam:['🏯','เกิดในตระกูลลำดับที่ (1,2,…)','Born to family # (1,2,…)'],fac:['🚩','อยู่ฝ่ายลำดับที่ (1,2,…)','Member of faction # (1,2,…)'],dun:['🕳️','พิชิตดันเจี้ยน (ครั้ง)','Dungeons cleared'],sk:['🌀','มีวิชา (จำนวน)','Skills known'],rel:['💞','จบเส้นความสัมพันธ์ (จำนวน)','Bonds completed'],boss:['👹','ชนะร่างสุดท้ายของบอส','Beat the final form']},
 nps:{none:['·','ไม่มี','None'],poet:['🪶','กวี','Poet'],snark:['😏','ประชดประชัน','Sardonic'],news:['📰','ประกาศทางการ','Official bulletin'],enemy:['👁️','บันทึกของศัตรู','The enemy’s diary']},
 sw:{0:['➖','นิ่ง','Stable'],1:['〰️','ขึ้นลงบ้าง','Some swings'],2:['📈','ผันผวน','Volatile'],3:['🎢','บ้าคลั่ง','Wild']},
 wk:{age:['🎂','อายุยืนที่สุด','Longest life'],nokill:['🕊️','อายุยืนโดยไม่ฆ่าใคร','Longest life, no kills'],karma:['☯','กรรมดีสูงสุด','Most karma'],fame:['⭐','ดังที่สุด','Most famous'],dun:['🕳️','ดันเจี้ยนมากที่สุด','Most dungeons'],rich:['💰','รวยที่สุด','Richest']},
 sw2:{open:['🌅','ฉากเปิด (ตอนเกิด)','Opening (birth)'],close:['🌇','ฉากปิด (ตอนตาย)','Closing (death)']},
 ek:Object.fromEntries(Object.entries(EK).map(([k,v])=>[k,[v[0],v[1],v[2]]]))};
// ---------- โครงแบบฟอร์ม: [ช่อง, ชนิด, ค่า, ป้าย/ตัวเลือก, ระดับขั้นต่ำ]
const SCH={
 fam:{ic:'🏯',t:['ตระกูลของโลก','Families'],s:['ผู้เล่นเกิดในตระกูลใดตระกูลหนึ่ง · ชื่อเสียงตระกูลสะสมข้ามชีวิต (ชีวิตก่อนทำพัง ลูกหลานรับกรรม) · ความลับจะถูกเปิดสักวัน · ศัตรูตระกูลตามรังควาน','You’re born into one · family standing carries across lives · secrets surface · feuds follow'],mx:[2,3,4,6],
  f:[['ic','e'],['n','t',24,['ชื่อตระกูล เช่น ตระกูลหลิว','Family name']],['x','t',100,['ประวัติสั้นๆ','Short history']],['sec','t',100,['ความลับของตระกูล','Family secret']],['hl','t',24,['ของตกทอด เช่น กระบี่บรรพบุรุษ','Heirloom']],['hb','s','ek',['ของตกทอดให้','Heirloom gives']],['en','t',24,['ตระกูลศัตรู (ชื่อ)','Rival family']],['cu','s','cu',['พร/คำสาป','Blessing/curse'],1]],d:{ic:'🏯',n:'',x:'',sec:'',hl:'',hb:'pw',en:'',cu:'none'}},
 rel:{ic:'💞',t:['ความสัมพันธ์ที่ตั้งไว้','Destined bonds'],s:['เจอกันตอนอายุที่ตั้ง แล้วเดินเรื่อง 3 ตอน · ผลตอนจบขึ้นกับความผูกพันที่ผู้เล่นสร้าง','Meet at the set age, 3-part arc · the ending depends on the bond you build'],mx:[2,3,5,8],
  f:[['ic','e'],['n','t',24,['ชื่อ','Name']],['ty','s','ty',['เป็น','Is a']],['ag','n',[1,200],['เจอตอนอายุ','Meet at age']],['x','t',100,['รายละเอียด','Details']]],d:{ic:'💞',n:'',ty:'rival',ag:12,x:''}},
 npc:{ic:'🧠',t:['NPC ที่จำคุณได้','NPCs who remember'],s:['โผล่มาเป็นระยะ ทุกครั้งที่คุณช่วย/ทำร้าย หรือเลือกตัวเลือกที่มีชื่อเขา เขาจะจำ แล้ววันหนึ่งจะกลับมาตอบแทนหรือแก้แค้น','They show up over the years and remember everything you did — someday they repay or retaliate'],mx:[2,4,6,8],
  f:[['ic','e'],['n','t',24,['ชื่อ','Name']],['ro','t',24,['บทบาท เช่น เด็กขอทาน','Role']],['ps','s','ps',['นิสัย','Nature']],['x','t',100,['รายละเอียด','Details']]],d:{ic:'🧑',n:'',ro:'',ps:'grateful',x:''}},
 fac:{ic:'🚩',t:['ฝ่ายที่แย่งอำนาจ','Factions'],s:['ผู้เล่นเข้าฝ่ายได้ตอน 14 · ทุกการเลือกที่ตรงแนวทางของฝ่ายช่วยดันฝ่ายนั้น · คะแนนนับรวมทุกผู้เล่นบนเซิร์ฟเวอร์ ฝ่ายที่ครองโลกเปลี่ยนชีวิตของคนรุ่นถัดไป','Join at 14 · choices aligned with a faction push it · tallied across all players; the ruling faction shapes the next generation'],mx:[2,3,4,6],
  f:[['ic','e'],['n','t',24,['ชื่อฝ่าย','Faction name']],['ty','s','fty',['ประเภท','Type']],['k','s','trg',['แนวทาง (ทางเลือกที่ฝ่ายชอบ)','Creed (favoured choices)']],['x','t',100,['อุดมการณ์','Ideology']]],d:{ic:'🚩',n:'',ty:'sect',k:'risk',x:''}},
 dun:{ic:'🕳️',t:['ดันเจี้ยน','Dungeons'],s:['เดินทีละชั้น เลือกประตูเอง (กับดัก/มอนสเตอร์/สมบัติ) · ถอนตัวได้ระหว่างทาง · บอสชั้นสุดท้าย · ตายข้างในคือตายจริง','Floor by floor, pick doors (trap/monster/treasure) · retreat any time · a boss at the bottom · dying inside is real'],mx:[1,1,2,3],
  f:[['ic','e'],['n','t',24,['ชื่อ','Name']],['fl','n',[2,8],['จำนวนชั้น','Floors']],['tr','n',[1,3],['กับดัก (1-3)','Traps (1-3)']],['bs','t',24,['ชื่อบอส','Boss name']],['lo','s','ek',['สมบัติให้','Loot gives']],['ag','n',[0,200],['เข้าได้ตั้งแต่อายุ','Min age']]],d:{ic:'🕳️',n:'',fl:4,tr:2,bs:'',lo:'pw',ag:16}},
 sk:{ic:'🌀',t:['วิชา / ท่า','Skills'],s:['ได้มาระหว่างชีวิต (ฝึกเอง/มีคนสอน/ขโมย) · ตัวเลือกบุก/สู้ทุกเหตุการณ์จะใช้ท่าได้ เพิ่มโอกาสชนะจริง แต่มีผลข้างเคียงตามความแรง · ธาตุแพ้ทางกันกับบอส','Learned during life · every fight option can use them for real odds; stronger moves cost health · elements matter against bosses'],mx:[2,4,6,8],
  f:[['ic','e'],['n','t',24,['ชื่อท่า','Move name']],['el','s','el',['ธาตุ','Element']],['how','s','how',['ได้มาโดย','Learned by']],['pw','n',[1,3],['ความแรง 1-3','Power 1-3']],['x','t',80,['ผลข้างเคียง/คำบรรยาย','Side effect / flavour']]],d:{ic:'🌀',n:'',el:'fire',how:'self',pw:2,x:''}},
 bf:{ic:'👹',t:['บอสหลายร่าง','Multi-phase boss'],s:['ตัวร้ายของโลกเปลี่ยนร่างตามอายุผู้เล่น · ร่างที่มีเงื่อนไข: ถ้ามีครบจะได้ตัวเลือกพิเศษที่ชนะง่ายกว่ามาก','The villain transforms as you age · if you meet a phase’s condition, you get a far better option'],mx:[0,2,3,4],
  f:[['n','t',24,['ชื่อร่าง','Form name']],['ag','n',[1,500],['ปรากฏตอนอายุ','Appears at age']],['need','s','need',['เงื่อนไขพิเศษ','Special condition']],['nv','t',24,['ชื่อที่ต้องมี','Required name']],['x','t',100,['คำบรรยาย','Description']]],d:{n:'',ag:30,need:'none',nv:'',x:''}},
 end:{ic:'🏁',t:['ตอนจบลับ','Secret endings'],s:['ตั้งเงื่อนไขจากทุกระบบในโลก (ฟรี 1 เงื่อนไข · VIP 3 เงื่อนไขพร้อมกัน) · ตอนตายเกมจะเช็ก ถ้าครบจะได้ตอนจบนี้','Conditions drawn from every system (free 1 · VIP up to 3) · checked at death'],mx:[1,2,3,5],
  f:[['ic','e'],['n','t',24,['ชื่อตอนจบ','Ending name']],['x','t',120,['เรื่องตอนจบ','Ending text']],['c','cond']],d:{ic:'🏁',n:'',x:'',c:[{k:'age',v:60}]}},
 sc:{ic:'🎬',t:['ฉากเปิด / ปิด','Opening / closing scenes'],s:['การ์ดภาพเต็มจอทีละฉาก ตอนเกิดและตอนตาย (แตะเพื่อไปต่อ)','Full-screen cards at birth and at death (tap to continue)'],mx:[2,3,4,6],
  f:[['w','s','sw2',['ฉาก','Scene']],['ic','e'],['x','t',120,['ข้อความฉาก','Scene text']]],d:{w:'open',ic:'🌄',x:''}}};
const ONE={
 eco:{ic:'💹',t:['เศรษฐกิจ','Economy'],s:['ราคาสินค้าหลักขึ้นลงทุกปี (ยุคสงคราม/อดอยากทำให้แพง) · มีจังหวะให้ซื้อตุนหรือขายทำกำไร · ราคาแพงจัดกระทบชีวิตจริง','The staple’s price moves each year (war/famine push it up) · buy low, sell high · high prices hurt'],f:[['cur','t',12,['ชื่อเงิน เช่น ตำลึง','Currency']],['gd','t',16,['สินค้าหลัก เช่น ข้าว','Staple good']],['sw','s','sw',['ความผันผวน','Volatility']]]},
 rlg:{ic:'⛩️',t:['ศาสนา / ความเชื่อ','Faith'],s:['เลือกตัวเลือกที่มีคำต้องห้าม = ผิดข้อห้าม (มีป้ายเตือน) · พิธีกรรมทุกไม่กี่ปี · ความศรัทธามีผลตอนตาย · VIP: ล่าคนนอกรีต','Options with taboo words break the taboo (flagged) · rituals every few years · devotion matters at death · VIP: heretic hunts'],on:1,f:[['n','t',24,['ชื่อศาสนา','Faith name']],['god','t',24,['ชื่อเทพ','Deity']],['tab','t',60,['คำต้องห้าม คั่นด้วย , เช่น เนื้อวัว,สุรา','Taboo words, comma separated']],['rit','t',80,['พิธีกรรม','Ritual']],['hunt','c',0,['ล่าคนนอกรีต','Heretic hunts'],1]]},
 nar:{ic:'🎙️',t:['ผู้บรรยาย','Narrator'],s:['แทรกเสียงคนเล่าเรื่องในบันทึกชีวิตเป็นช่วงๆ · VIP เขียนบทเองได้ 6 บรรทัด','A storyteller voice in the life log · VIP: write 6 lines yourself'],f:[['ps','s','nps',['น้ำเสียง','Voice']],['fr','n',[1,3],['ความถี่ 1-3','Frequency 1-3']],['ln','lines',6,['บทพูดเอง (บรรทัดละประโยค)','Your own lines (one per line)'],1]]},
 wq:{ic:'🏆',t:['ภารกิจประจำสัปดาห์','Weekly challenge'],s:['ตารางอันดับเฉพาะโลกนี้ รีเซ็ตทุกสัปดาห์ · ส่งคะแนนอัตโนมัติตอนตาย','A leaderboard just for this world, reset weekly · scored at death'],on:1,f:[['n','t',30,['ชื่อโจทย์','Challenge name']],['k','s','wk',['วัดจาก','Scored by']]]},
 rw:{ic:'🎐',t:['ของที่ระลึกจากโลก','World souvenir'],s:['ผู้เล่นที่จบชีวิตในโลกนี้ได้ 1 ชิ้นเข้ากระเป๋าตลาด 🏮 (ครั้งเดียวต่อคน) · เอาไปขาย/แลกได้','Players who finish a life here get one in their 🏮 market bag (once each) · tradeable'],f:[['ic','e'],['n','t',24,['ชื่อของ','Item name']],['x','t',80,['คำบรรยาย','Description']],['e','s','ek',['เก็บไว้ช่วยเรื่อง','Keeps luck in']]]},
 ins:{ic:'🪨',t:['จารึกของผู้เล่น','Player inscriptions'],s:['ตอนจบชีวิต ผู้เล่นทิ้งข้อความสั้นไว้ในโลกได้ (กรองคำหยาบ) · คนรุ่นหลังจะเดินไปเจอระหว่างเล่น','At death players may leave a short line (filtered) · later players stumble on them'],flag:1}};

// =================================================================== 🛠️ หน้าสร้าง
function P7(){const f=F();if(!f)return{};f.x=f.x||{};const p=f.x.p7=f.x.p7||{};for(const k in SCH)p[k]=p[k]||[];for(const k in ONE)if(!ONE[k].flag)p[k]=p[k]||{};return p}
const lk=n=>TIER()>=n?'':` <span class="p6Lk">🔒 VIP${n}</span>`,dz=n=>TIER()>=(n|0)?'':' disabled';
function fld(path,q,[f,ty,a,lab,n]){const v=q[f],on=(soft)=>`_pv7.set('${path}.${f}',${ty==='n'?'+this.value':ty==='c'?'this.checked?1:0':'this.value'}${soft?',1':''})`,lb=lab?`${E(L(lab[0],lab[1]))}${lk(n|0)}`:'';
 if(ty==='e')return`<input class="w5Ic" maxlength="4" value="${E(v||'')}" oninput="${on(1)}" aria-label="icon">`;
 if(ty==='n')return`<label class="p6L">${lb}<input type="number" min="${a[0]}" max="${a[1]}" value="${v|0}"${dz(n)} onchange="${on()}"></label>`;
 if(ty==='s'){const o=a==='trg'?TRG:O[a];return`<label class="p6L">${lb}<select${dz(n)} onchange="${on()}">${Object.entries(o).map(([k,x])=>`<option value="${k}"${String(v)===k?' selected':''}>${x[0]} ${E(L(x[1],x[2]))}</option>`).join('')}</select></label>`}
 if(ty==='c')return`<label class="w5Ck"><input type="checkbox"${v?' checked':''}${dz(n)} onchange="${on()}"> ${lb}</label>`;
 if(ty==='lines')return`<label class="p6L p7W">${lb}<textarea rows="3"${dz(n)} onchange="_pv7.set('${path}.${f}',this.value.split('\\n').map(s=>s.trim()).filter(Boolean).slice(0,${a}))">${E((v||[]).join('\n'))}</textarea></label>`;
 if(ty==='cond'){const C=v||[],mx=TIER()>=1?3:1;return`<div class="p7W p7C">${C.map((c,j)=>`<div class="p7Cr"><select onchange="_pv7.set('${path}.c.${j}.k',this.value)">${Object.entries(O.ck).map(([k,x])=>`<option value="${k}"${c.k===k?' selected':''}>${x[0]} ${E(L(x[1],x[2]))}</option>`).join('')}</select><input type="number" value="${c.v|0}" aria-label="value" onchange="_pv7.set('${path}.c.${j}.v',+this.value)"><button type="button" class="w5X" aria-label="ลบ" onclick="_pv7.del('${path}.c',${j})">✕</button></div>`).join('')}${C.length<mx?`<button type="button" class="pvSm" onclick="_pv7.addc('${path}')">➕ ${L('เงื่อนไข','Condition')}</button>`:''}${TIER()<1?lk(1)+' '+L('3 เงื่อนไข','3 conditions'):''}</div>`}
 return`<label class="p6L${a>=60?' p7W':''}">${lb}<input maxlength="${a}" value="${E(v||'')}"${dz(n)} oninput="${on(1)}"></label>`}
function box(k){const S0=SCH[k],A=P7()[k],t=TIER(),mx=S0.mx[t];return`<div class="w5Box"><h4>${S0.ic} ${L(S0.t[0],S0.t[1])} <small>${A.length}/${mx}</small>${mx?'':lk(1)}</h4><p class="pvSub">${L(S0.s[0],S0.s[1])}</p>
 ${A.map((q,i)=>`<div class="w5It p6It"><button type="button" class="w5X p6X" aria-label="ลบ" onclick="_pv7.del('${k}',${i})">✕</button><div class="p6R">${S0.f.map(x=>fld(k+'.'+i,q,x)).join('')}</div></div>`).join('')}
 ${A.length<mx?`<button type="button" class="pvSm" onclick="_pv7.add('${k}')">➕ ${L('เพิ่ม','Add')}</button>`:''}</div>`}
function one(k){const S0=ONE[k],p=P7();if(S0.flag)return`<div class="w5Box"><h4>${S0.ic} ${L(S0.t[0],S0.t[1])}</h4><p class="pvSub">${L(S0.s[0],S0.s[1])}</p><label class="w5Ck"><input type="checkbox"${p[k]?' checked':''} onchange="_pv7.set('${k}',this.checked?1:0)"> ${L('เปิดใช้','Enable')}</label></div>`;
 const q=p[k],show=!S0.on||q.on;return`<div class="w5Box"><h4>${S0.ic} ${L(S0.t[0],S0.t[1])}</h4><p class="pvSub">${L(S0.s[0],S0.s[1])}</p>${S0.on?`<label class="w5Ck"><input type="checkbox"${q.on?' checked':''} onchange="_pv7.set('${k}.on',this.checked?1:0)"> ${L('เปิดใช้','Enable')}</label>`:''}${show?`<div class="p6R">${S0.f.map(x=>fld(k,q,x)).join('')}</div>`:''}</div>`}
function sec(){const t=TIER();return`<h4>🏛️ ${L('โลกเชิงลึก','Deep world')}</h4><p class="pvSub">${L('ทุกกล่องทำงานจริงตอนเล่นและเชื่อมกัน: ตระกูลศัตรูอยู่ฝ่ายตรงข้าม · พี่น้องที่หายไปอาจอยู่อีกฝ่าย · ศาสนาห้ามบางทางเลือก · วิชาช่วยในดันเจี้ยนและสู้บอส · ตอนจบลับเช็กจากทุกระบบ (รวมพรสวรรค์/ระบบ/AI ในแท็บ ⚡)','Every box runs in play and links up: rival families sit in rival factions · a lost sibling may be on the other side · faith forbids some choices · skills help in dungeons and boss fights · secret endings check every system (incl. ⚡ tab)')}</p><p class="pvSub">${L('ระดับของคุณ','Your tier')}: <b>${t?'VIP'+t:L('ฟรี','Free')}</b></p>
 ${['fam','rel','npc','fac'].map(box).join('')}${one('eco')}${box('dun')}${one('rlg')}${box('sk')}${box('bf')}${box('end')}${one('nar')}${box('sc')}${one('wq')}${one('rw')}${one('ins')}`}
function walk(path){const p=P7(),ks=path.split('.');let o=p;for(let i=0;i<ks.length-1;i++){const k=ks[i];if(o[k]==null)o[k]=/^\d+$/.test(ks[i+1])?[]:{};o=o[k]}return[o,ks[ks.length-1]]}
function set(path,v,soft){const[o,k]=walk(path);o[k]=v;if(!soft)rd()}
function add(k){const p=P7(),S0=SCH[k];if(p[k].length<S0.mx[TIER()])p[k].push(JSON.parse(JSON.stringify(S0.d)));rd()}
function addc(path){const[o,k]=walk(path+'.c');o[k]=o[k]||[];if(o[k].length<(TIER()>=1?3:1))o[k].push({k:'karma',v:50});rd()}
function del(path,i){const[o,k]=walk(path+'.x');o.splice(i,1);rd()}
function fill(){const p=P7(),t=TIER(),put=(k,a)=>{if(!p[k].length)p[k]=a.slice(0,SCH[k].mx[t])};
 put('fam',[{ic:'🐉',n:'ตระกูลหลง',x:'ตระกูลนักรบที่รับใช้ราชสำนักมาเจ็ดรุ่น',sec:'ปู่ทวดเคยขายเมืองให้ข้าศึก',hl:'กระบี่เกล็ดมังกร',hb:'pw',en:'ตระกูลไป๋',cu:t>=1?'curse':'none'},{ic:'🕊️',n:'ตระกูลไป๋',x:'พ่อค้าผ้าไหมที่ร่ำรวยที่สุดในเมืองหลวง',sec:'เงินตั้งตัวมาจากการค้าทาส',hl:'ลูกคิดหยก',hb:'mp',en:'ตระกูลหลง',cu:'none'}]);
 put('rel',[{ic:'⚔️',n:'เซียวเฟิง',ty:'rival',ag:10,x:'เด็กข้างบ้านที่เก่งกว่าคุณทุกเรื่อง'},{ic:'🧒',n:'อาเหม่ย',ty:'sibling',ag:14,x:'น้องสาวที่หายไปในคืนน้ำท่วม'}]);
 put('npc',[{ic:'🥣',n:'เสี่ยวอู๋',ro:'เด็กขอทาน',ps:'grateful',x:'ผอม หิว แต่ตาเป็นประกาย'},{ic:'🗡️',n:'หลี่ซาน',ro:'นักเลงท้องถิ่น',ps:'vengeful',x:'จำทุกคนที่เคยทำให้เขาเสียหน้า'}]);
 put('fac',[{ic:'🏯',n:'สำนักเขาเขียว',ty:'sect',k:'kind',x:'ใช้วิชาปกป้องผู้อ่อนแอ'},{ic:'🕯️',n:'ลัทธิเปลวดำ',ty:'cult',k:'cruel',x:'พลังต้องแลกด้วยเลือด'}]);
 put('dun',[{ic:'🕳️',n:'ถ้ำหมื่นกระดูก',fl:4,tr:2,bs:'ราชันย์กระดูก',lo:'pw',ag:16}]);
 put('sk',[{ic:'🔥',n:'ฝ่ามือเพลิงสุริยัน',el:'fire',how:'teach',pw:2,x:'แขนไหม้ทุกครั้งที่ใช้'},{ic:'🌑',n:'ก้าวเงาไร้รอย',el:'dark',how:'steal',pw:1,x:''}]);
 put('bf',[{n:'ร่างมนุษย์',ag:25,need:'none',nv:'',x:'ชายหน้าตาธรรมดาที่ยิ้มไม่ถึงตา'},{n:'ร่างอสูรเต็มขั้น',ag:45,need:'skill',nv:'ฝ่ามือเพลิงสุริยัน',x:'ผิวหนังแตกออก เผยเกล็ดสีดำทั้งตัว'}]);
 put('end',[{ic:'🕊️',n:'ผู้ไม่เคยเปื้อนเลือด',x:'คุณตายโดยไม่เคยฆ่าใครเลย และเมืองทั้งเมืองมาส่ง',c:[{k:'nokill',v:0},{k:'age',v:60}].slice(0,t>=1?3:1)}]);
 put('sc',[{w:'open',ic:'🌧️',x:'คืนที่คุณเกิด ฝนตกไม่หยุดเจ็ดวันเจ็ดคืน'},{w:'close',ic:'🕯️',x:'เทียนเล่มสุดท้ายดับลง แต่เรื่องของคุณยังมีคนเล่าต่อ'}]);
 if(!p.eco.gd)Object.assign(p.eco,{cur:'ตำลึง',gd:'ข้าว',sw:2});if(!p.rlg.on)Object.assign(p.rlg,{on:1,n:'ลัทธิจันทรา',god:'เจ้าแม่จันทรา',tab:'เนื้อวัว,สุรา',rit:'จุดโคมลอยในคืนเดือนเพ็ญ',hunt:t>=1?1:0});
 if(!p.nar.ps)Object.assign(p.nar,{ps:'poet',fr:2,ln:[]});if(!p.wq.on)Object.assign(p.wq,{on:1,n:'ใครอยู่รอดนานที่สุดโดยไม่ฆ่าใคร',k:'nokill'});if(!p.rw.n)Object.assign(p.rw,{ic:'🎐',n:'กระดิ่งลมเมืองเก่า',x:'ดังทุกครั้งที่มีคนคิดถึงโลกนี้',e:'karma'});p.ins=1;rd()}

// =================================================================== ▶️ ตอนเล่น
const N7=p=>{if(!p)return null;if(p._n)return p;['fam','rel','npc','fac','dun','sk','bf','end','sc'].forEach(k=>p[k]=(p[k]||[]).filter(c=>c&&(c.n||c.x)));if(p.eco&&!(p.eco.gd||p.eco.cur))p.eco=null;if(p.rlg&&!(p.rlg.on&&p.rlg.god))p.rlg=null;if(p.nar&&!(p.nar.ps&&p.nar.ps!=='none'))p.nar=null;if(p.wq&&!p.wq.on)p.wq=null;if(p.rw&&!p.rw.n)p.rw=null;p._n=1;return p};
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null,PX=()=>{const k=K();return k&&k.x&&N7(k.x.p7)||null},act=()=>T_(()=>S&&S.alive&&S._p7&&PX())||null;
const cur=()=>{const e=PX()&&PX().eco;return e&&e.cur?E(e.cur):L('เงิน','coin')};
const VN=()=>T_(()=>S.pvK.v&&S.pvK.v.n)||T_(()=>S.pvK.vn)||L('ตัวร้ายของโลก','the world’s villain');
// คิวเหตุการณ์ (ปีละไม่เกิน 1 · ที่เลยอายุมาจะเลื่อนไปปีถัดไป)
const Q=(a,k,i,st)=>{const s=S._p7;s.q.push({a:Math.max(a|0,(S.age|0)+1),k,i:i|0,st:st|0})};
function ask(t,x,o){o._rz=1;o._p6=1;o._p7=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1});setTimeout(()=>T_(()=>{if(S&&S.alive)choice(t,x,o)}),650)}
const lg=(h,c)=>T_(()=>log(h,c||''));
let started=0;
setInterval(()=>{try{const k=K(),p=PX();if(!k||!p||k.p7D){started=0;return}if(!started){started=Date.now();return}if(Date.now()-started<2400)return;started=0;start(k,p)}catch(e){console.error('pv7',e)}},900);
function start(k,p){k.p7D=1;const s=S._p7={q:[],fm:-1,fs:0,rl:{},nm:{},fc:-1,fp:{},px:100,pb:0,inv:0,dn:0,dv:0,sk:[],bo:0,kill:0,nr:0,il:[],dom:-1,rd:0};const a=S.age|0;
 // 🏯 ตระกูล (ชื่อเสียงข้ามชีวิต)
 if(p.fam.length){const st=T_(()=>LS.get('murim_p7f_'+k.c,{}))||{};const i=Rn(0,p.fam.length-1),f=p.fam[i],v=+st[i]||0;s.fm=i;
  lg(`${E(f.ic||'🏯')} ${L('คุณเกิดใน','You are born into')} <b>${E(f.n)}</b>${f.x?' — '+E(f.x):''}${v>=3?` · ${L('ชื่อเสียงตระกูลรุ่งเรือง','the family name is honoured')}${eff({fame:Math.min(15,v*2),mp:.1})}`:v<=-3?` · ${L('ตระกูลยังแบกความอัปยศจากรุ่นก่อน','the family still bears the shame of the last generation')}${eff({fame:-Math.min(15,-v*2)})}`:''}`,'epic');
  if(f.hl)Q(Rn(14,20),'heir',i);if(f.sec)Q(Rn(15,35),'sec',i);if(f.en)Q(Rn(16,40),'feud',i);
  if(f.cu==='bless'){if(typeof S.lifespan==='number')S.lifespan+=8;lg(`🌟 ${L('พรของบรรพบุรุษคุ้มครองคุณ','Ancestral blessing watches over you')}${eff({karma:5,hp:10})}`,'sum')}
  if(f.cu==='curse')Q(Rn(20,45),'curse',i)}
 (p.rel||[]).forEach((r,i)=>{s.rl[i]={st:0,b:0,ok:0};Q(r.ag,'rel',i,0)});
 if(p.fac.length)Q(Math.max(14,a+1),'join',0);
 (p.dun||[]).forEach((d,i)=>Q(Math.max(d.ag|0,12)+Rn(0,8),'dun',i));
 if(p.rlg)for(let y=8;y<120;y+=Rn(6,9))if(y>a)Q(y,'rit',0);
 (p.sk||[]).forEach((c,i)=>Q(Rn(9,38),'sk',i));
 (p.bf||[]).forEach((c,i)=>Q(c.ag,'bf',i));
 if(p.eco)s.px=100;
 scenes('open');
 api7('state',{c:k.c}).then(j=>{if(!j||!j.ok||!S||S._p7!==s)return;s.il=(j.i||[]).slice(0,30);
  const F0=j.f||{},sc=p.fac.map((f,i)=>+F0['f'+i]||0),mx=Math.max(...sc,0);if(p.fac.length&&mx>=3){const d=sc.indexOf(mx),f=p.fac[d];s.dom=d;const fx={sect:{pw:.03},empire:{fame:3},rebel:{hp:-4,pw:.02},merchant:{mp:.2},cult:{karma:-4}}[f.ty]||{};
   lg(`🚩 ${L('ยุคนี้','In this age')} <b>${E(f.ic||'🚩')} ${E(f.n)}</b> ${L('ครองโลก — สิ่งที่ผู้เล่นรุ่นก่อนเลือกทำให้เป็นแบบนี้','rules the world — shaped by what earlier players chose')}${eff(fx)}`,'epic')}
  if(p.wq&&(j.w||[]).length)lg(`🏆 ${E(p.wq.n||L('ภารกิจสัปดาห์','Weekly challenge'))}: ${(j.w||[]).slice(0,3).map((x,n)=>`${['🥇','🥈','🥉'][n]} ${E(x.n)} (${x.s})`).join(' · ')}`,'sum')}).catch(()=>{})}

// ---------- 🎬 ฉาก
function scenes(w){const p=PX()||T_(()=>S.pvK.x.p7);const L0=(p&&p.sc||[]).filter(c=>c.w===w);if(!L0.length||T_(()=>auto))return;let i=0;const ov=document.createElement('div');ov.id='p7Sc';ov.setAttribute('role','dialog');document.body.appendChild(ov);
 const show=()=>{if(i>=L0.length){ov.classList.remove('on');setTimeout(()=>ov.remove(),220);return}const c=L0[i++];ov.innerHTML=`<div class="p7Card"><div class="p7Ic">${E(c.ic||'🎬')}</div><p>${E(c.x)}</p><small>${i}/${L0.length} · ${L('แตะเพื่อไปต่อ','tap to continue')}</small></div>`;clearTimeout(ov._t);ov._t=setTimeout(show,4200)};
 ov.onclick=show;requestAnimationFrame(()=>ov.classList.add('on'));show()}

// ---------- 📅 จบปี
H.on('year','pv7',()=>{const p=act();if(!p)return;const s=S._p7,a=S.age|0;
 // 💹 เศรษฐกิจ
 if(p.eco){const era=T_(()=>S._w5&&S._w5.era)||'',d=(Math.random()-.5)*.08*(1+(p.eco.sw|0))+(era==='war'||era==='famine'?.05:era==='golden'?-.03:0);const o=s.px;s.px=cl(Math.round(s.px*(1+d)),40,260);const gd=E(p.eco.gd||L('สินค้า','goods'));
  if(s.px>=150&&a%2===0)lg(`💹 ${gd}${L('แพงจัด','is ruinously expensive')} (${s.px}%) — ${L('ชาวบ้านอดมื้อกินมื้อ','folk skip meals')}${eff({hp:-2,mp:-.04})}`);
  if(Math.abs(s.px-o)>=12&&a>=14){ask(`💹 ${L('ราคา','Price of')} ${gd} ${s.px>o?'📈':'📉'} ${s.px}%`,L(`ปีนี้ราคา${gd}${s.px>o?'พุ่งขึ้น':'ดิ่งลง'} คุณมี${gd}ในมือ ${s.inv} ส่วน`,`${gd} prices ${s.px>o?'soared':'crashed'} this year. You hold ${s.inv} lots`),[
   {t:L(`🛒 ซื้อตุน (ใช้${cur()})`,`🛒 Buy (spend ${cur()})`),f(){s.inv++;s.pb=s.pb?Math.round((s.pb+s.px)/2):s.px;lg(`🛒 ${L('ซื้อ','Bought')} ${gd} @${s.px}%${eff({mp:-.08*s.px/100})}`)}},
   {t:L('💰 ขายที่มีอยู่','💰 Sell what you hold'),f(){if(!s.inv){lg(L('ในโกดังว่างเปล่า','The storehouse is empty'));return}const g=(s.px-s.pb)/100*s.inv;s.inv=0;lg(`💰 ${L('ขาย','Sold')} ${gd} @${s.px}% (${L('ทุน','cost')} ${s.pb}%)${eff({mp:+cl(g*.25,-.4,.6).toFixed(2)})}`,g>0?'sum':'');s.pb=0}},
   {t:L('🤲 แจกคนอดอยาก','🤲 Give to the hungry'),f(){const n=s.inv;s.inv=0;lg(L('คนทั้งตรอกจำชื่อคุณได้','The whole alley remembers your name')+eff({karma:3+n*2,fame:n}),'sum')}},{t:L('🚶 ไม่ยุ่ง','🚶 Stay out'),f(){}}])}}
 // คิว (ปีละเรื่อง)
 const due=s.q.filter(x=>x.a<=a);if(due.length){const e=due[0];s.q=s.q.filter(x=>x!==e);due.slice(1).forEach(x=>x.a=a+1);T_(()=>run(e))}
 else if(p.npc.length&&a>=6&&Math.random()<.09)T_(()=>npcEv());
 else if(p.fac.length&&s.fc>=0&&a>=15&&Math.random()<.08)T_(()=>facEv());
 else if(p.rlg&&p.rlg.hunt&&s.dv<=-3&&Math.random()<.1)T_(()=>huntEv());
 if(p.ins&&(s.il||[]).length&&Math.random()<.06){const x=rp(s.il);lg(`🪨 ${L('คุณเจอจารึกบนหิน','You find words carved in stone')}: “${E(x.t)}” — ${E(x.n)}, ${L('อายุ','age')} ${x.a|0}${x.i?` <button type="button" class="p7Rp" aria-label="${L('รายงานข้อความนี้','Report')}" onclick="_pv7.rpI('${E(S.pvK.c)}','${E(x.i)}',this,0)">🚩</button>${T_(()=>ADM.ok)||T_(()=>S.pvK.mine)?` <button type="button" class="p7Rp" aria-label="ซ่อน" onclick="_pv7.rpI('${E(S.pvK.c)}','${E(x.i)}',this,1)">🛡️</button>`:''}`:''}`,'sum')}});

function run(e){const p=PX(),s=S._p7;if(!p)return;const R={heir,sec:secEv,feud,curse,rel:relEv,join,dun:dunGo,rit,sk:skEv,bf:bfEv}[e.k];R&&R(e.i,e.st)}
function heir(i){const f=PX().fam[i];if(!f||!f.hl)return;ask(`${E(f.ic||'🏯')} ${L('ของตกทอด','The heirloom')}`,L(`ผู้อาวุโสของ${E(f.n)}ยื่น「${E(f.hl)}」ให้คุณ "ถึงตาเจ้าแล้ว"`,`The elder of ${E(f.n)} hands you “${E(f.hl)}”: "It's your turn now."`),[{t:L('🙇 รับไว้ด้วยความเคารพ','🙇 Accept with respect'),f(){S._p7.fs+=1;lg(`${E(f.hl)} ${L('อยู่ในมือคุณแล้ว','is yours now')}${eff(mul(f.hb,3))}`,'epic')}},{t:L('💰 แอบเอาไปจำนำ','💰 Pawn it in secret'),f(){S._p7.fs-=2;lg(L('ได้เงินก้อนโต แต่บรรพบุรุษคงไม่ยกโทษ','A fat purse — the ancestors won’t forgive it')+eff({mp:.5,karma:-4}),'')}},{t:L('🙅 ไม่ขอรับ','🙅 Refuse it'),f(){lg(L('คุณอยากเดินทางของตัวเอง','You want your own path')+eff({int:2}),'')}}])}
function secEv(i){const f=PX().fam[i];ask(`🤫 ${L('ความลับของ','The secret of')}${E(f.n)}`,L(`คุณพบหลักฐานว่า: ${E(f.sec)}`,`You find proof: ${E(f.sec)}`),[{t:L('🔒 เก็บเป็นความลับ','🔒 Keep it buried'),f(){lg(L('คุณเผาหลักฐานทิ้ง แต่จำได้ทุกคำ','You burn it, but remember every word')+eff({karma:-1,int:1}))}},{t:L('📣 เปิดเผยต่อสาธารณะ','📣 Make it public'),f(){S._p7.fs-=3;lg(L('ตระกูลอับอาย แต่ผู้คนนับถือความกล้าของคุณ','The family is shamed; people respect your nerve')+eff({fame:6,karma:5}),'epic')}},{t:L('🗝️ ใช้ต่อรองกับผู้อาวุโส','🗝️ Blackmail the elders'),f(){lg(L('ตอนนี้คุณมีเสียงในตระกูล','You now have a voice in the family')+eff({mp:.3,karma:-3}),'')}}])}
function feud(i){const f=PX().fam[i],p=PX();const ef=p.fac.length>1?p.fac[(s7().fc+1+p.fac.length)%p.fac.length]:null;
 ask(`⚔️ ${E(f.n)} ${L('ปะทะ','vs')} ${E(f.en)}`,L(`คนของ${E(f.en)}ดักทำร้ายญาติคุณกลางตลาด${ef?` (พวกเขาหนุนหลังโดย${E(ef.n)})`:''}`,`${E(f.en)} ambush your kin in the market${ef?` (backed by ${E(ef.n)})`:''}`),[
 {t:L('⚔️ แก้แค้น','⚔️ Retaliate'),f(){if(Math.random()<.5+sk7()*.05){S._p7.fs+=2;lg(L('คุณทวงศักดิ์ศรีคืนมาได้','You win back the family’s honour')+eff({fame:5,karma:-2}),'epic')}else lg(L('คุณแพ้ยับ และกลายเป็นตัวตลก','You lose badly and become a joke')+eff({hp:-18,fame:-3}))}},
 {t:L('🕊️ เจรจาสงบศึก','🕊️ Seek a truce'),f(){lg(L('ศึกสงบลงชั่วคราว ไม่มีใครพอใจ','A grudging truce. Nobody is happy')+eff({karma:3,cha:1}))}},
 {t:L('💞 เสนอแต่งงานเชื่อมสองตระกูล','💞 Propose a marriage alliance'),f(){if(Math.random()<.4){S._p7.fs+=3;lg(L('งานแต่งที่ทั้งเมืองไม่เชื่อว่าจะเกิดขึ้น','A wedding nobody believed could happen')+eff({cha:3,mp:.2}),'epic')}else lg(L('พวกเขาหัวเราะใส่หน้า','They laugh in your face')+eff({fame:-2}))}}])}
function curse(i){const f=PX().fam[i];ask(`🌑 ${L('คำสาปของ','The curse of')}${E(f.n)}`,L('ทุกคนในตระกูลเริ่มฝันถึงเรื่องเดียวกัน แล้วญาติคนหนึ่งก็ล้มป่วยโดยไม่มีสาเหตุ','Everyone in the family dreams the same dream, then a cousin falls ill for no reason'),[{t:L('🔍 ตามหาต้นตอ','🔍 Trace its source'),f(){if(Math.random()<.45){f.cu='none';lg(L('คุณแก้คำสาปได้ ต้องแลกด้วยเลือดตัวเอง','You break the curse, at the cost of your own blood')+eff({hp:-12,fame:6,karma:4}),'epic')}else lg(L('ยิ่งขุดยิ่งมืด','The deeper you dig, the darker it gets')+eff({hp:-8}))}},{t:L('🏃 ย้ายออกจากบ้านตระกูล','🏃 Leave the family home'),f(){S._p7.fs-=1;lg(L('คุณรอด แต่ไม่มีใครให้อภัย','You survive; nobody forgives you')+eff({cha:-2}))}}])}
const s7=()=>S._p7,sk7=()=>(S._p7.sk||[]).length;

// ---------- 💞 ความสัมพันธ์ 3 ตอน
const RT={
 fiance:[[L('💍 คู่หมั้นตั้งแต่เกิด','💍 Betrothed since birth'),n=>L(`ผู้ใหญ่บอกว่า${n}คือคู่หมั้นของคุณ คุณเพิ่งเจอหน้ากันวันนี้`,`The elders say ${n} is your betrothed. You meet today`),[[L('🙂 ทำความรู้จัก','🙂 Get to know them'),2,{cha:2}],[L('🙅 ปฏิเสธการหมั้น','🙅 Refuse the match'),-3,{fame:-2,int:1}],[L('🏃 หนีออกจากบ้าน','🏃 Run away'),-5,{hp:-4}]]],
  [L('💍 ก่อนวันแต่ง','💍 Before the wedding'),n=>L(`${n}ถูกครอบครัวกดดันให้ถอนหมั้น เพราะฐานะของคุณ`,`${n}'s family pressures them to break it off — you're beneath them`),[[L('💪 พิสูจน์ตัวเอง','💪 Prove yourself'),3,{pw:.02,fame:3}],[L('🤝 ขอให้เลือกเอง','🤝 Let them choose'),2,{karma:2}],[L('😤 ถอนหมั้นก่อน','😤 Break it off first'),-4,{fame:1}]]],
  [L('💍 บั้นปลาย','💍 Late years'),[n=>L(`${n}แต่งงานกับคุณ และอยู่ข้างกันจนผมขาว`,`${n} married you and stayed by your side until your hair turned white`),n=>L(`${n}แต่งงานกับคนอื่น ทุกปีคุณยังได้จดหมายไม่ลงชื่อ`,`${n} married someone else. Every year an unsigned letter still arrives`)],{cha:4,hp:6},{hp:-4,int:2}]],
 rival:[[L('⚔️ คู่แข่ง','⚔️ The rival'),n=>L(`${n}ชนะคุณทุกเรื่องตั้งแต่เด็ก วันนี้ท้าคุณต่อหน้าทุกคน`,`${n} has beaten you at everything since childhood. Today they challenge you in public`),[[L('⚔️ รับคำท้า','⚔️ Accept'),1,{pw:.02}],[L('🤝 ชวนเป็นเพื่อน','🤝 Offer friendship'),3,{cha:2}],[L('🙄 ไม่สนใจ','🙄 Ignore them'),-2,{}]]],
  [L('⚔️ ศึกตัดสิน','⚔️ The decisive bout'),n=>L(`หลายปีผ่านไป ${n}กลับมาพร้อมวิชาใหม่ และขอดวลครั้งสุดท้าย`,`Years later ${n} returns with new skills for one final duel`),[[L('⚔️ ดวลเต็มกำลัง','⚔️ Fight all-out'),2,{pw:.04,hp:-10},.5],[L('🎭 แกล้งแพ้','🎭 Throw the fight'),4,{karma:3,fame:-3}],[L('🗡️ เล่นสกปรก','🗡️ Fight dirty'),-5,{fame:2,karma:-6}]]],
  [L('⚔️ ปลายทาง','⚔️ Where it ends'),[n=>L(`${n}กลายเป็นเพื่อนที่คุณไว้ใจที่สุด ที่หลุมศพของคุณ เขาวางกระบี่หักไว้หนึ่งเล่ม`,`${n} became the friend you trusted most`),n=>L(`${n}ไม่เคยยกโทษให้ และตายไปพร้อมความแค้น`,`${n} never forgave you and died bitter`)],{fame:5,cha:3},{karma:-3}]],
 sibling:[[L('🧒 ข่าวของพี่น้อง','🧒 News of your sibling'),n=>L(`มีคนบอกว่าเห็นคนหน้าเหมือน${n}ที่เมืองชายแดน`,`Someone saw a face like ${n}'s in a border town`),[[L('🧭 ออกตามหา','🧭 Go searching'),3,{mp:-.1,hp:-3}],[L('💌 จ้างคนสืบ','💌 Hire someone'),1,{mp:-.15}],[L('😔 ปล่อยไป','😔 Let it go'),-2,{}]]],
  [L('🧒 เจอกันอีกครั้ง','🧒 Reunion'),n=>L(`คุณเจอ${n}… อยู่ฝ่ายตรงข้าม ถือดาบชี้มาที่คุณ`,`You find ${n}… on the other side, blade pointed at you`),[[L('🫂 วางอาวุธ เรียกชื่อ','🫂 Drop your weapon, say their name'),4,{karma:4},.6],[L('⚔️ สู้','⚔️ Fight'),-4,{hp:-12,pw:.03}],[L('🏃 หันหลังเดินจากไป','🏃 Walk away'),-1,{hp:-2}]]],
  [L('🧒 สายเลือด','🧒 Blood'),[n=>L(`${n}กลับบ้าน และนั่งกินข้าวร่วมโต๊ะเดียวกันอีกครั้งหลังผ่านไปหลายสิบปี`,`${n} comes home, sharing a table with you again after decades`),n=>L(`${n}หายไปอีกครั้ง คราวนี้ตลอดกาล`,`${n} vanished again — this time for good`)],{hp:8,karma:4},{hp:-6}]],
 mentor:[[L('🧓 อาจารย์','🧓 A mentor'),n=>L(`${n}เห็นอะไรบางอย่างในตัวคุณ แล้วเสนอรับเป็นศิษย์`,`${n} sees something in you and offers to take you as a disciple`),[[L('🙇 ฝากตัวเป็นศิษย์','🙇 Become a disciple'),3,{int:2}],[L('🤔 ขอดูวิชาก่อน','🤔 Ask to see their art first'),1,{int:1}],[L('🙅 ปฏิเสธ','🙅 Decline'),-3,{}]]],
  [L('🧓 บททดสอบ','🧓 The test'),n=>L(`${n}สั่งให้คุณยืนบนยอดเขาท่ามกลางหิมะสามวันสามคืน`,`${n} orders you to stand on the summit in the snow for three days`),[[L('🧊 ทนจนครบ','🧊 Endure it'),4,{hp:-10,pw:.05},.65],[L('🧠 หาทางที่ฉลาดกว่า','🧠 Find a smarter way'),2,{int:3}],[L('😤 ลาออก','😤 Quit'),-5,{}]]],
  [L('🧓 วาระสุดท้ายของอาจารย์','🧓 The master’s end'),[n=>L(`${n}สิ้นใจในอ้อมแขนคุณ ส่งต่อวิชาสุดท้ายให้`,`${n} dies in your arms, passing on a final art`),n=>L(`${n}ตายอย่างโดดเดี่ยว คุณรู้ข่าวช้าไปหนึ่งปี`,`${n} died alone; you heard a year late`)],{pw:.08,int:4},{karma:-2}]],
 friend:[[L('🤝 เพื่อนวัยเด็ก','🤝 Childhood friend'),n=>L(`${n}ชวนคุณแอบไปเล่นริมแม่น้ำทุกเย็น`,`${n} drags you to the river every evening`),[[L('🌊 ไปด้วยกันทุกวัน','🌊 Go every day'),3,{hp:3,cha:1}],[L('📚 อยู่บ้านอ่านหนังสือ','📚 Stay in and study'),-1,{int:2}]]],
  [L('🤝 ขอยืมเงิน','🤝 A loan'),n=>L(`${n}มาหาคุณตอนดึก "ช่วยข้าสักครั้ง ข้าติดหนี้คนไม่ดี"`,`${n} shows up at night: "Help me once. I owe bad people"`),[[L(`💰 ให้ยืม`,`💰 Lend it`),4,{mp:-.25}],[L('🛡️ ไปเคลียร์หนี้ด้วยกัน','🛡️ Face the creditors together'),3,{hp:-8,fame:2}],[L('🙅 ปฏิเสธ','🙅 Say no'),-4,{}]]],
  [L('🤝 มิตรภาพ','🤝 Friendship'),[n=>L(`${n}เป็นคนเดียวที่มาส่งคุณในวันที่ทุกคนหันหลัง`,`${n} is the only one who stands by you when everyone else turns away`),n=>L(`${n}ขายความลับของคุณให้ศัตรู`,`${n} sells your secrets to an enemy`)],{cha:3,karma:3},{fame:-5,hp:-6}]]};
function relEv(i,st){const p=PX(),r=p.rel[i],s=S._p7,R=RT[r.ty]||RT.friend,z=s.rl[i]||(s.rl[i]={st:0,b:0}),n=`<b>${E(r.n)}</b>`;if(!R)return;
 if(st<2){const[T0,X,ops]=R[st];ask(`${E(r.ic||'💞')} ${T0}`,X(n)+(st===0&&r.x?`<br><small>${E(r.x)}</small>`:''),ops.map(([t,b,e,pc])=>({t,f(){const ok=pc==null||Math.random()<pc;z.b+=ok?b:-Math.abs(b);lg(`${E(r.ic||'💞')} ${E(r.n)}: ${ok?L('ความผูกพันเปลี่ยนไป','the bond shifts'):L('ไม่เป็นอย่างที่หวัง','it doesn’t go as hoped')}${eff(ok?e:{hp:-6})}`,'');z.st=st+1;Q((S.age|0)+Rn(4,12),'rel',i,st+1)}})));return}
 const[T0,ends,eg,eb]=R[2],good=z.b>0;z.st=3;z.ok=1;s.rd++;ask(`${E(r.ic||'💞')} ${T0}`,ends[good?0:1](n),[{t:good?L('💞 จดจำไว้ตลอดไป','💞 Remember it forever'):L('🥀 ยอมรับมัน','🥀 Accept it'),f(){lg(`${E(r.ic||'💞')} ${ends[good?0:1](E(r.n))}${eff(good?eg:eb)}`,good?'epic':'')}}])}

// ---------- 🧠 NPC ที่จำได้
function npcEv(){const p=PX(),s=S._p7,i=Rn(0,p.npc.length-1),c=p.npc[i],m=s.nm[i]|0,n=`<b>${E(c.n)}</b>${c.ro?` (${E(c.ro)})`:''}`,ic=E(c.ic||'🧑');
 const grudge=c.ps==='vengeful'?-1:c.ps==='fickle'?(Math.random()<.5?1:-1):0;
 if(m>=3&&!s['np'+i]){s['np'+i]=1;ask(`${ic} ${L('การตอบแทน','Repaid')}`,L(`${n}จำได้ว่าคุณเคยช่วยไว้ ${m} ครั้ง วันนี้เขามาพร้อมสิ่งที่คุณต้องการที่สุด`,`${n} remembers your ${m} kindnesses, and comes bearing what you need most`),[{t:L('🙏 รับน้ำใจ','🙏 Accept'),f(){lg(`${ic} ${E(c.n)}: "${L('ข้าไม่เคยลืม','I never forgot')}"`+eff({mp:.3,hp:10,fame:4}),'epic')}}]);return}
 if(m+grudge<=-3&&!s['nr'+i]){s['nr'+i]=1;ask(`${ic} ${L('การแก้แค้น','Revenge')}`,L(`${n}ไม่เคยลืมสิ่งที่คุณทำ คืนนี้เขามาพร้อมพวก`,`${n} never forgot what you did. Tonight they come with friends`),[{t:L('⚔️ สู้','⚔️ Fight'),f(){Math.random()<.5+sk7()*.06?lg(L('คุณรอด แต่ความแค้นยังไม่จบ','You survive; the grudge lives on')+eff({hp:-10,karma:-1})):lg(L('คุณถูกซ้อมจนแทบเอาชีวิตไม่รอด','You are beaten within an inch of your life')+eff({hp:-28}))}},{t:L('🙇 ขอโทษต่อหน้าทุกคน','🙇 Apologise in front of everyone'),f(){s.nm[i]=0;lg(L('เขาถุยน้ำลายใส่ แล้วเดินจากไป บางทีนั่นก็พอแล้ว','They spit at your feet and leave. Maybe that’s enough')+eff({fame:-4,karma:4}))}}]);return}
 ask(`${ic} ${E(c.n)}`,`${n}${c.x?' — '+E(c.x):''}<br><small>${L('เขาจำคุณได้','They remember you')}: ${m>0?'🙂'.repeat(Math.min(3,m)):m<0?'😠'.repeat(Math.min(3,-m)):'·'}</small>`,[
  {t:L('🤲 ช่วยเหลือ','🤲 Help them'),f(){s.nm[i]=m+1;lg(`${ic} ${E(c.n)} ${L('มองคุณนานกว่าปกติ','looks at you a moment longer')}${eff({karma:2,mp:-.03})}`)}},
  {t:L('🚶 เดินผ่าน','🚶 Walk past'),f(){}},
  {t:L('😤 ไล่ไป / เอาเปรียบ','😤 Drive them off / exploit'),f(){s.nm[i]=m-1;lg(`${ic} ${E(c.n)} ${L('ก้มหน้า แต่มือกำแน่น','bows their head, fists clenched')}${eff({mp:.04,karma:-2})}`)}}])}

// ---------- 🚩 ฝ่าย
function join(){const p=PX(),s=S._p7;const o=p.fac.map((f,i)=>({t:`${E(f.ic||'🚩')} ${E(f.n)}${s.dom===i?' 👑':''}`,s:`${L(O.fty[f.ty][1],O.fty[f.ty][2])} · ${TRG[f.k][0]} ${L(TRG[f.k][1],TRG[f.k][2])}${f.x?' · '+E(f.x):''}`,f(){s.fc=i;lg(`🚩 ${L('คุณเข้าร่วม','You join')} <b>${E(f.n)}</b>`+eff({fame:2}),'epic')}}));
 o.push({t:L('🚶 ไม่เข้าข้างใคร','🚶 Stay independent'),f(){lg(L('คุณเลือกเดินคนเดียว','You walk alone')+eff({int:2}))}});ask(`🚩 ${L('ถึงเวลาเลือกข้าง','Time to pick a side')}`,L('ทุกฝ่ายส่งคนมาทาบทามคุณ','Every faction sends someone to recruit you'),o)}
function facEv(){const p=PX(),s=S._p7,f=p.fac[s.fc];if(!f)return;const ot=p.fac.filter((x,i)=>i!==s.fc);
 ask(`${E(f.ic||'🚩')} ${L('ภารกิจของ','A task from')} ${E(f.n)}`,L(`ฝ่ายต้องการให้คุณทำสิ่งที่ตรงกับแนวทาง ${TRG[f.k][0]} ${TRG[f.k][1]}`,`They need you to act by their creed: ${TRG[f.k][0]} ${TRG[f.k][2]}`),[
  {t:`${TRG[f.k][0]} ${L('ทำตามคำสั่ง','Carry it out')}`,f(){s.fp[s.fc]=(s.fp[s.fc]|0)+2;lg(`🚩 ${E(f.n)} ${L('แข็งแกร่งขึ้นเพราะคุณ','grows stronger because of you')}${eff(f.ty==='cult'?{pw:.04,karma:-3}:f.ty==='merchant'?{mp:.2}:{fame:3,pw:.02})}`,'sum')}},
  {t:L('🙅 ปฏิเสธ','🙅 Refuse'),f(){lg(L('หัวหน้าฝ่ายจดชื่อคุณไว้','The leaders take note of your name')+eff({fame:-2}))}},
  ...(ot.length?[{t:L(`🗡️ ขายข่าวให้${E(ot[0].n)}`,`🗡️ Sell secrets to ${E(ot[0].n)}`),f(){const j=p.fac.indexOf(ot[0]);s.fp[j]=(s.fp[j]|0)+2;s.fp[s.fc]=(s.fp[s.fc]|0)-2;lg(L('เงินก้อนโต และความหวาดระแวงไปตลอดชีวิต','A fat purse and a lifetime of paranoia')+eff({mp:.4,karma:-5}))}}]:[])])}
function huntEv(){const p=PX(),r=p.rlg;ask(`🔥 ${L('ล่าคนนอกรีต','Heretic hunt')}`,L(`ผู้ศรัทธา${E(r.god)}รู้ว่าคุณฝ่าฝืนข้อห้ามซ้ำแล้วซ้ำเล่า`,`Followers of ${E(r.god)} know you broke the taboo again and again`),[{t:L('🙏 สารภาพ ขอไถ่บาป','🙏 Confess and atone'),f(){S._p7.dv=0;lg(L('คุณถูกโบยต่อหน้าฝูงชน','You are flogged before the crowd')+eff({hp:-12,karma:3}))}},{t:L('🏃 หนี','🏃 Flee'),f(){if(S._w5){S._w5.wt=Math.min(5,(S._w5.wt|0)+1)}lg(L('คุณกลายเป็นคนที่ถูกตามล่า','You are now hunted')+eff({fame:-3,mp:-.2}))}},{t:L('⚔️ ต่อต้าน','⚔️ Resist'),f(){Math.random()<.45?lg(L('ผู้ล่าถอยไป แต่เรื่องเล่าลือไปทั่ว','The hunters fall back; the story spreads')+eff({fame:6,hp:-10}),'epic'):lg(L('คุณเกือบถูกเผาทั้งเป็น','You were nearly burned alive')+eff({hp:-30}))}}])}
function rit(){const p=PX(),r=p.rlg;if(!r)return;ask(`⛩️ ${E(r.n||L('พิธีกรรม','Ritual'))}`,`${E(r.rit||L('ถึงวันพิธีกรรมของโลกนี้','It’s the day of the world’s rite'))} — ${L('เพื่อบูชา','in honour of')} <b>${E(r.god)}</b>`,[{t:L('🙏 เข้าร่วมด้วยใจศรัทธา','🙏 Take part with devotion'),f(){S._p7.dv+=2;lg(L('ใจคุณสงบอย่างประหลาด','Your heart grows strangely still')+eff({karma:2,hp:3}))}},{t:L('🎭 ไปแค่ให้เห็นหน้า','🎭 Show up for appearances'),f(){lg(L('ไม่มีใครรู้ นอกจากคุณ','Nobody knows but you')+eff({cha:1}))}},{t:L('🚫 ไม่ไป','🚫 Skip it'),f(){S._p7.dv-=1;lg(L('ผู้คนเริ่มซุบซิบ','People start to whisper')+eff({fame:-1}))}}])}

// ---------- 🌀 วิชา
function skEv(i){const p=PX(),c=p.sk[i],s=S._p7;if(!c||s.sk.includes(i))return;const nm=`<b>${E(c.ic||'🌀')} ${E(c.n)}</b> ${O.el[c.el][0]}`;
 const ops={self:[[L('🧘 ฝึกจนกว่าจะได้','🧘 Train until it comes'),.6,{hp:-6}],[L('😮‍💨 พอแค่นี้','😮‍💨 Give up'),0,{}]],teach:[[L('🙇 ขอเรียน','🙇 Ask to learn'),.75,{mp:-.1}],[L('🤨 ไม่ไว้ใจ','🤨 Don’t trust it'),0,{}]],steal:[[L('🥷 ขโมยคัมภีร์','🥷 Steal the manual'),.55,{karma:-4}],[L('🙅 ไม่ใช่ทางของข้า','🙅 Not my way'),0,{karma:1}]]}[c.how];
 ask(`🌀 ${L('โอกาสได้วิชา','A chance at a technique')}`,{self:L(`คุณรู้สึกว่าพลังในตัวพยายามจะกลายเป็น ${nm}`,`You feel your power trying to become ${nm}`),teach:L(`ผู้เฒ่าคนหนึ่งเสนอสอน ${nm}`,`An old master offers to teach ${nm}`),steal:L(`คัมภีร์ ${nm} อยู่ในห้องของคนอื่น ประตูไม่ได้ล็อก`,`The manual for ${nm} sits in someone else’s room. The door is unlocked`)}[c.how],
  ops.map(([t,pc,e])=>({t,f(){if(pc&&Math.random()<pc){s.sk.push(i);lg(`🌀 ${L('ได้วิชา','Learned')} ${nm}${c.x?` <small>(${E(c.x)})</small>`:''}${eff(Object.assign({pw:.03*c.pw},e))}`,'epic')}else if(pc){lg(L('ยังไม่สำเร็จ…','Not yet…')+eff(e));Q((S.age|0)+Rn(3,9),'sk',i)}else lg(L('คุณปล่อยโอกาสนี้ไป','You let this one pass')+eff(e))}})))}
// ใช้ท่ากับตัวเลือกสู้ทุกเหตุการณ์
H.filter('choice','pv7',a=>{const p=act();if(!p||!a||!Array.isArray(a.opts)||a.opts.length<2||a.opts.length>8||a.opts._p7||a.opts.some(o=>!o||o._p7x||typeof o.f!=='function'))return a;const s=S._p7,tt=strip(a.title);if(/ร้าน|เมนู|ตั้งค่า|Menu|Shop|Settings/.test(tt))return a;
 const tab=p.rlg&&p.rlg.tab?p.rlg.tab.split(/[,，\s]+/).filter(Boolean):[],npcs=p.npc.map((c,i)=>[c,i]).filter(([c])=>c.n&&(tt+strip(a.text)).includes(c.n));
 const known=s.sk.map(i=>p.sk[i]).filter(Boolean);let touched=0;
 const opts=a.opts.map(o=>{const t=strip(o.t),ks=kinds(t),tags=[];let fx=null;
  if(known.length&&ks.includes('risk')){const c=known.reduce((x,y)=>(y.pw|0)>(x.pw|0)?y:x);tags.push(`🌀${E(c.n)}`);fx=()=>{lg(`🌀 ${L('ใช้','You use')} <b>${E(c.n)}</b>${eff({pw:.012*c.pw,hp:-(c.pw*2)})}`,'sum')}}
  if(tab.some(w=>t.includes(w)))tags.push(`⛔${L('ข้อห้าม','taboo')}`);
  if(!tags.length)return o;touched=1;const f0=o.f;return Object.assign({},o,{s:(o.s?o.s+' · ':'')+tags.join(' · '),f(){const r=f0&&f0.apply(this,arguments);T_(()=>fx&&fx());return r}})});
 const out=touched?opts:a.opts.slice();out._p7=1;['_rz','_p6'].forEach(k=>{if(a.opts[k])out[k]=1});
 const note=npcs.length?`<div class="p6P">🧠 ${npcs.map(([c,i])=>`${E(c.ic||'🧑')} ${E(c.n)} ${(s.nm[i]|0)>0?'🙂':(s.nm[i]|0)<0?'😠':'·'}`).join(' · ')} ${L('— เขาจำได้ว่าคุณทำอะไรไว้','— they remember what you did')}</div>`:'';
 return Object.assign({},a,{opts:out,text:(a.text||'')+note})});
// ---------- 👹 บอสหลายร่าง
function bfEv(i){const p=PX(),c=p.bf[i],s=S._p7,last=i===p.bf.length-1,vn=E(VN());let met=0;const nv=String(c.nv||'').trim();
 if(c.need==='ai')met=T_(()=>S._p6&&S.pvK.x.p6.ai&&!S._p6.ae)?1:0;
 else if(c.need==='talent')met=T_(()=>S._p6.t.some(t=>t.on&&(!nv||S.pvK.x.p6.tl[t.i].n===nv)))?1:0;
 else if(c.need==='skill')met=s.sk.some(j=>!nv||p.sk[j].n===nv)?1:0;
 else if(c.need==='fam')met=s.fm>=0&&(!nv||p.fam[s.fm].n===nv)?1:0;
 const o=[{t:L('⚔️ สู้สุดกำลัง','⚔️ Fight with everything'),f(){win(Math.random()<.38+sk7()*.06+(S._p7.fc>=0?.04:0))}},{t:L('🏃 ถอยไปตั้งหลัก','🏃 Fall back'),f(){lg(L('คุณรอด แต่เมืองหนึ่งต้องจ่ายราคา','You survive; a town pays the price')+eff({karma:-2,fame:-2}))}}];
 if(met)o.unshift({t:`✨ ${L('ใช้สิ่งที่โชคชะตาเตรียมไว้','Use what fate prepared')}${nv?` — ${E(nv)}`:''}`,s:L('เงื่อนไขของร่างนี้ครบ','You meet this form’s condition'),f(){win(Math.random()<.85)}});
 function win(ok){if(ok){if(last)s.bo=1;lg(`👹 ${vn} — ${E(c.n)} ${L('พ่ายแพ้','is defeated')}${last?' · '+L('นี่คือร่างสุดท้าย','that was the final form'):''}${eff({fame:last?15:6,pw:.04})}`,'epic')}else lg(`👹 ${vn} ${L('เหยียบคุณจมดิน','grinds you into the dirt')}${eff({hp:-25})}`)}
 ask(`👹 ${vn}: ${E(c.n)}`,`${E(c.x||'')}${met?`<br>✨ ${L('คุณมีสิ่งที่ร่างนี้กลัว','You hold what this form fears')}`:c.need!=='none'?`<br><small>${L('ร่างนี้มีจุดอ่อนบางอย่าง…','This form has a weakness…')}</small>`:''}`,o)}
// ---------- 🕳️ ดันเจี้ยน
function dunGo(i){const p=PX(),d=p.dun[i];if(!d)return;ask(`${E(d.ic||'🕳️')} ${E(d.n)}`,L(`ทางเข้า${E(d.n)}อยู่ตรงหน้า ${d.fl} ชั้น ข้างล่างสุดมี${E(d.bs||'บางอย่าง')}รออยู่`,`The entrance to ${E(d.n)}: ${d.fl} floors, ${E(d.bs||'something')} waits at the bottom`),[{t:L('🔦 ลงไป','🔦 Descend'),f(){floor(i,1,0)}},{t:L('🚶 ไม่ใช่วันนี้','🚶 Not today'),f(){Q((S.age|0)+Rn(5,12),'dun',i)}}])}
function floor(i,n,loot){const p=PX(),d=p.dun[i];if(!S||!S.alive||!d)return;const s=S._p7;
 if(n>d.fl){const pc=cl(.35+sk7()*.08+Math.min(.15,(S.int|0)*.002)-(S.hp<40?.15:0),.1,.85);ask(`👹 ${E(d.bs||L('ผู้เฝ้า','The guardian'))}`,L(`ชั้นล่างสุด ${E(d.bs||'ผู้เฝ้า')}ลืมตาขึ้น · โอกาสชนะราว ${Math.round(pc*100)}%`,`At the bottom, ${E(d.bs||'the guardian')} opens its eyes · ~${Math.round(pc*100)}% to win`),[
  {t:L('⚔️ สู้','⚔️ Fight'),f(){if(Math.random()<pc){s.dn++;lg(`${E(d.ic||'🕳️')} ${L('พิชิต','Conquered')} <b>${E(d.n)}</b>!${eff(Object.assign(mul(d.lo,4+loot),{fame:6}))}`,'epic')}else hurt(30,L(`ตายใน${d.n}`,`died in ${d.n}`))}},{t:L('🏃 หนีพร้อมของที่ได้','🏃 Flee with your loot'),f(){out(loot)}}]);return}
 const doors=[0,1,2].map(()=>{const r=Math.random();return r<.1+d.tr*.12?'trap':r<.6?'mon':'gold'});
 ask(`${E(d.ic||'🕳️')} ${E(d.n)} · ${L('ชั้น','Floor')} ${n}/${d.fl}`,L(`ประตูสามบาน เสียงหยดน้ำ และกลิ่นสนิม · ❤️ ${S.hp|0} · 🎒 ${loot}`,`Three doors, dripping water, the smell of rust · ❤️ ${S.hp|0} · 🎒 ${loot}`),[
  ...['⬅️','⬆️','➡️'].map((ic,j)=>({t:`${ic} ${L('ประตู','Door')} ${j+1}`,f(){const r=doors[j];if(r==='gold'){lg(`💎 ${L('ห้องสมบัติ','A treasure room')}`+eff(mul(d.lo,1)),'sum');floor(i,n+1,loot+1)}
   else if(r==='trap'){if(Math.random()<.3+Math.min(.3,(S.int|0)*.004)){lg(L('🪤 คุณเห็นกับดักทันพอดี','🪤 You spot the trap just in time'));floor(i,n+1,loot)}else{hurt(8+d.tr*5,L(`ตายเพราะกับดักใน${d.n}`,`killed by a trap in ${d.n}`));if(S.alive)floor(i,n+1,loot)}}
   else{if(Math.random()<.55+sk7()*.07){lg(L('👾 คุณจัดการมอนสเตอร์ได้','👾 You put the monster down')+eff({pw:.01}));floor(i,n+1,loot+1)}else{hurt(14,L(`ถูกมอนสเตอร์ใน${d.n}ฆ่า`,`slain by a monster in ${d.n}`));if(S.alive)floor(i,n+1,loot)}}}})),
  {t:L('🏃 ถอนตัว','🏃 Retreat'),f(){out(loot)}}])}
function hurt(v,why){S.hp=(S.hp|0)-v;lg(`🩸 -${v} ❤️`);if(S.hp<=0){S.deathCause=why;T_(()=>checkDeath())}}
function out(l){lg(L(`🏃 คุณกลับขึ้นมาพร้อมของ ${l} ชิ้น`,`🏃 You climb out with ${l} finds`)+eff({mp:.06*l}),'')}

// ---------- 📝 จดตัวเลือก
H.on('picked','pv7',({title,opt})=>{const p=act();if(!p||!opt||opt._p7x)return;const s=S._p7,t=strip(opt.t),ks=kinds(t);
 if(/ฆ่า|สังหาร|kill|slay/i.test(t))s.kill++;
 if(ks.includes('kind'))s.fs+=.2;if(ks.includes('cruel'))s.fs-=.3;
 p.fac.forEach((f,i)=>{if(ks.includes(f.k))s.fp[i]=(s.fp[i]|0)+1});
 const tab=p.rlg&&p.rlg.tab?p.rlg.tab.split(/[,，\s]+/).filter(Boolean):[];if(tab.some(w=>t.includes(w))){s.dv-=1;lg(`⛔ ${L('คุณผิดข้อห้ามของ','You broke the taboo of')} ${E(p.rlg.god)}${eff({karma:-2})}`)}
 const tt=strip(title)+' '+t;p.npc.forEach((c,i)=>{if(c.n&&tt.includes(c.n)){if(ks.includes('kind'))s.nm[i]=(s.nm[i]|0)+1;if(ks.includes('cruel'))s.nm[i]=(s.nm[i]|0)-1}})});
// ---------- 🎙️ ผู้บรรยาย
const NR={poet:['ลมพัดผ่าน ใบไม้ร่วง ชีวิตหนึ่งเดินต่อไป','ทุกการเลือกคือหยดหมึกบนกระดาษที่ไม่มีวันลบ','ฟ้ามองอยู่ แต่ไม่เคยพูด'],snark:['แน่นอน เพราะนั่นคือความคิดที่ดีที่สุดแล้ว','อีกหนึ่งการตัดสินใจที่จะถูกเล่าเป็นเรื่องตลก','ใครจะไปคิดล่ะ… ทุกคนนั่นแหละ'],news:['[ประกาศ] ทางการรับทราบเหตุการณ์ดังกล่าวแล้ว','[ข่าว] ชาวเมืองยังคงพูดถึงเรื่องนี้','[บันทึกทางการ] ไม่มีความเห็นเพิ่มเติม'],enemy:['…มันยังไม่รู้ว่าข้าเฝ้ามองอยู่','ดี ยิ่งแข็งแกร่ง ยิ่งน่าบดขยี้','วันหนึ่ง เจ้าจะเข้าใจว่าทั้งหมดนี้เพื่อใคร']};
const NRE={poet:['The wind moves on; so does a life','Every choice is ink that will not wash out','Heaven watches, never speaks'],snark:['Sure. Because that always works','Another decision for the comedy chronicles','Who could have guessed… everyone'],news:['[Notice] Authorities have noted the incident','[News] Townsfolk are still talking about it','[Record] No further comment'],enemy:['…it still doesn’t know I’m watching','Good. Stronger is more satisfying to crush','One day you’ll understand who this was all for']};
H.filter('feed','pv7',a=>{try{const p=act();if(!a||!p||!p.nar||!/epic|myth/.test(a.cls||''))return a;const s=S._p7;s.nr++;if(s.nr%(5-(p.nar.fr|0))!==0)return a;const own=p.nar.ln||[],ln=own.length&&Math.random()<.7?E(rp(own)):rp((EN()?NRE:NR)[p.nar.ps]||NR.poet);return Object.assign({},a,{html:a.html+`<br><i class="p7N">${O.nps[p.nar.ps][0]} ${ln}</i>`})}catch(e){return a}});

// ---------- ☰ เมนู: สถานะโลก
H.on('menu','pv7',m=>{try{const p=act();if(!p)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.p7MB'))return;g.insertAdjacentHTML('beforeend',`<button class="opt p7MB" onclick="_pv7.panel()">🏛️ ${L('โลกนี้','This world')}<small>${L('ตระกูล ฝ่าย จารึก','families, factions, inscriptions')}</small></button>`)}catch(e){}});
function panel(){const p=act();if(!p)return;const s=S._p7,k=K();T_(()=>closeM());const r=[];
 if(s.fm>=0)r.push(`🏯 ${E(p.fam[s.fm].n)} · ${L('ชื่อเสียงตระกูลที่คุณสร้าง','your family standing')} ${s.fs>=0?'+':''}${s.fs.toFixed(1)}`);
 if(p.fac.length)r.push(`🚩 ${p.fac.map((f,i)=>`${E(f.ic||'🚩')}${E(f.n)}${s.fc===i?' ✅':''}${s.dom===i?' 👑':''} (${s.fp[i]|0})`).join(' · ')}`);
 if(p.eco)r.push(`💹 ${E(p.eco.gd||'')} ${s.px}% · 🎒 ${s.inv}`);if(p.rlg)r.push(`⛩️ ${E(p.rlg.god)} · ${L('ศรัทธา','devotion')} ${s.dv}`);
 if(s.sk.length)r.push(`🌀 ${s.sk.map(i=>E(p.sk[i].n)).join(' · ')}`);if(p.npc.length)r.push(`🧠 ${p.npc.map((c,i)=>`${E(c.ic||'🧑')}${E(c.n)} ${(s.nm[i]|0)>0?'🙂':(s.nm[i]|0)<0?'😠':'·'}`).join(' · ')}`);
 if(Object.keys(s.rl).length)r.push(`💞 ${p.rel.map((x,i)=>`${E(x.ic||'💞')}${E(x.n)} ${s.rl[i]?['·','①','②','✔️'][s.rl[i].st|0]:''}`).join(' · ')}`);
 if((s.il||[]).length)r.push(`🪨 “${E(s.il[0].t)}” — ${E(s.il[0].n)}`);
 const o=[{t:L('✖ ปิด','✖ Close'),f(){}}];o._rz=1;o._p6=1;o._p7=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1});choice(`🏛️ ${L('โลกนี้','This world')}`,r.join('<br>')||'—',o)}

// ---------- 🪦 ตอนตาย: ตอนจบลับ · ตระกูลข้ามชีวิต · ส่งคะแนนฝ่าย/สัปดาห์ · จารึก · ฉากปิด
H.on('death','pv7',()=>{const k=T_(()=>S&&S.pvK),p=k&&k.x&&N7(k.x.p7),s=S&&S._p7;if(!p||!s)return;const a=S.age|0;
 const C={age:v=>a>=v,nokill:()=>!s.kill,karma:v=>(S.karma|0)>=v,dark:v=>(S.karma|0)<=v,fame:v=>(S.fame|0)>=v,sysfree:()=>T_(()=>S._p6&&S._p6.fr)?1:0,aion:()=>T_(()=>S._p6&&S.pvK.x.p6.ai&&!S._p6.ae)?1:0,fam:v=>s.fm===(v|0)-1,fac:v=>s.fc===(v|0)-1,dun:v=>s.dn>=v,sk:v=>s.sk.length>=v,rel:v=>s.rd>=v,boss:()=>!!s.bo};
 const hit=(p.end||[]).find(e=>(e.c||[]).length&&e.c.every(c=>T_(()=>C[c.k]&&C[c.k](c.v))));
 if(hit)S._p7e=hit.n;if(hit)T_(()=>addFeed('ev',`🏁 <b>${L('ตอนจบลับ','Secret ending')}: ${E(hit.ic||'')} ${E(hit.n)}</b><br>${E(hit.x||'')}`,'myth'));
 if(s.fm>=0){const st=T_(()=>LS.get('murim_p7f_'+k.c,{}))||{};st[s.fm]=cl(Math.round(((+st[s.fm]||0)+s.fs+((S.fame|0)>100?1:0)+((S.karma|0)<-30?-1:0))*10)/10,-10,10);T_(()=>LS.set('murim_p7f_'+k.c,st))}
 const v={};p.fac.forEach((f,i)=>{const d=(s.fc===i?2:0)+Math.min(1,(s.fp[i]|0)/4|0);if(d)v['f'+i]=d});if(Object.keys(v).length)api7('fac',{c:k.c,v});
 if(p.wq){const sc={age:a,nokill:s.kill?0:a,karma:Math.max(0,S.karma|0),fame:Math.max(0,S.fame|0),dun:s.dn*100+a,rich:Math.round(T_(()=>typeof S.money==='number'?S.money:S.mw&&S.mw.money)||0)}[p.wq.k]|0;
  api7('wk',{c:k.c,s:sc,n:String(S.name||'').slice(0,20)}).then(j=>{if(j&&j.ok&&j.r)T_(()=>addFeed('ev',`🏆 ${E(p.wq.n||'')}: ${L('อันดับ','rank')} #${j.r} (${sc})`,'myth'))}).catch(()=>{})}
 setTimeout(()=>scenes('close'),600);
 if(p.ins){let n=0;const iv=setInterval(()=>{const e=document.getElementById('end');if(++n>30){clearInterval(iv);return}if(!e||e.querySelector('.p7Ins'))return;clearInterval(iv);
  e.insertAdjacentHTML('beforeend',`<div class="p7Ins"><label for="p7InT">🪨 ${L('ทิ้งจารึกไว้ให้คนรุ่นหลัง','Leave words for those who come after')}</label><div class="p7InR"><input id="p7InT" maxlength="60" placeholder="${L('ไม่เกิน 60 ตัวอักษร','up to 60 characters')}"><button class="gbtn" onclick="_pv7.ins('${E(k.c)}',${a})">${L('สลัก','Carve')}</button></div></div>`)},500)}});
function ins(c,a){const el=document.getElementById('p7InT');if(!el)return;const t=el.value.trim();if(t.length<2)return;el.disabled=1;api7('ins',{c,t,a,n:T_(()=>String(S.name||'').slice(0,20))||''}).then(j=>{const b=el.parentNode.querySelector('button');if(b)b.textContent=j&&j.ok?'✅':j&&j.rate?'⏳':'✖'}).catch(()=>{})}

const css=document.createElement('style');css.textContent=`#modal .p7W{grid-column:1/-1}#modal .p7C .p7Cr{display:grid;grid-template-columns:minmax(0,1fr) 64px 36px;gap:6px;margin:4px 0}#modal .p7C .p7Cr select{min-width:0;width:100%;min-height:36px}#modal .p7C .p7Cr input{min-height:36px}#modal .p7C input{width:100%;box-sizing:border-box}#modal .p6R textarea{width:100%;box-sizing:border-box}
#p7Sc{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;background:#000d;opacity:0;transition:opacity var(--tx-m,200ms) var(--tx-ez,ease)}#p7Sc.on{opacity:1}
#p7Sc .p7Card{max-width:min(86vw,420px);text-align:center;padding:24px 20px;color:#f4ecd8}#p7Sc .p7Ic{font-size:64px;line-height:1.2;margin-bottom:12px}#p7Sc p{font-size:18px;line-height:1.6;margin:0 0 14px}#p7Sc small{opacity:.6}
.p7N{opacity:.75;font-size:.92em}#feed .p7Rp{background:none;border:0;padding:2px 6px;min-height:28px;opacity:.65;cursor:pointer}#end .p7Ins{margin:12px 0;padding:10px;border-radius:12px;background:#ffffff08}#end .p7InR{display:flex;gap:6px;margin-top:6px}#end .p7InR input{flex:1;min-width:0}
@media (prefers-reduced-motion:reduce){#p7Sc{transition:none}}`;document.head.appendChild(css);
function rpI(c,i,el,h){T_(()=>api('pvw7',{o:h?'hide':'rep',c,i,key:T_(()=>admK())||''})).then(j=>{if(el)el.textContent=j&&j.ok?(h||j.hid?'🙈':'✓'):'✖';if(j&&j.ok&&S._p7)S._p7.il=(S._p7.il||[]).filter(x=>x.i!==i)}).catch(()=>{})}
window._pv7={rpI,sec,set,add,addc,del,fill,panel,ins,SCH,ONE};
try{wReady('pv7')}catch(e){}
})();
