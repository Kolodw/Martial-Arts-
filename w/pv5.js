// ============================================================
// /w/pv5.js 🌍 โลกที่มีชีวิต (โหลดจาก w/pv.js · แท็บ "🌍 มีชีวิต" ในโหมดละเอียด · ข้อมูล F.x.w5 · เซิร์ฟเวอร์ sanW5 + ?a=pvw5)
//  ผู้สร้างตั้ง: 📅 ปฏิทินประวัติศาสตร์ (ปีของโลก + ช่วงปีเกิด) · 🗳️ คำถามที่ผู้เล่นทุกคนช่วยกันตัดสิน (นับรวมบนเซิร์ฟเวอร์) · ⚖️ กฎหมาย/ค่าหัว
//   · 💼 อาชีพ · 🪜 ขั้นพลังของโลก · 🍂 ฤดูกาล · 🦠 โรคประจำถิ่น · 🐾 สัตว์คู่ใจ · 🏠 บ้าน · 🎬 บท+จุดเซฟ · ✉️ จดหมายจากผู้สร้าง · 🏆 ความสำเร็จ · 🌐 ชื่อ/คำโปรยอังกฤษ
//  ช่วยผู้สร้าง: 🧪 จำลอง 200 ชีวิต (ประมาณการจากข้อมูลโลก) · 🎞️ การ์ดตัวอย่างโลก · 💬 รีวิวผู้เล่น + ผู้สร้างตอบ · 📰 ข่าวลือจากผู้เล่นจริง
//  ตอนเล่น: S._w5 {by,wt,job,jl,home,pet,pb,tr,ach,kill,votes,ssn,era,cp} · ธง S.edf.w5* · H year/picked/death · เหตุการณ์สร้างเอง EVD.pack('w5'+code)
// ============================================================
(function(){if(window._pv5)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=a=>a[Math.floor(Math.random()*a.length)],Rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const api2=(o,b)=>T_(()=>api('pvw5',Object.assign({o},b||{})))||Promise.resolve(null);
const F=()=>T_(()=>_pv._f())||null,rd=()=>T_(()=>_pv.rd());
// ---------- ตารางค่า
const CK={war:['⚔️','สงคราม','War',{pw:.02,hp:-10}],plague:['🦠','โรคระบาด','Plague',{hp:-15}],famine:['🌾','ข้าวยากหมากแพง','Famine',{mp:-.3}],golden:['🌟','ยุครุ่งเรือง','Golden age',{mp:.3,cha:2}],
 fall:['🏚️','ราชวงศ์ล่ม','A dynasty falls',{fame:-3,int:2}],disaster:['🌋','ภัยพิบัติ','Disaster',{hp:-12,mp:-.2}],miracle:['✨','ปาฏิหาริย์','Miracle',{karma:5,hp:10}],none:['📜','เรื่องเล่า','Chronicle',{}]};
const EK=[['','—'],['pw','⚡ พลัง'],['mp','💰 เงิน'],['int','🧠 ปัญญา'],['cha','💬 เสน่ห์'],['karma','☯ กรรม'],['fame','⭐ ชื่อเสียง'],['hp','❤️ เลือด']];
const EKV={pw:{pw:.04},mp:{mp:.3},int:{int:3},cha:{cha:3},karma:{karma:6},fame:{fame:6},hp:{hp:12}};
const SK={cold:['❄️','หนาวยาว','Long winter',{hp:-3}],hot:['☀️','ร้อนแล้ง','Scorching',{hp:-2}],rain:['🌧️','ฝนชุก','Rains',{}],harvest:['🌾','เก็บเกี่ยว','Harvest',{mp:.05}],dark:['🌑','ฟ้ามืด','Dark sky',{karma:-1,pw:.01}],bloom:['🌸','ดอกไม้บาน','Bloom',{cha:1}]};
const LP={fine:['💸','ปรับเงิน','Fine'],jail:['⛓️','จำคุก','Jail'],hunt:['🗡️','ตามล่า','Manhunt']};
const AK={age:['🎂','อายุถึง','Reach age'],nokill:['🕊️','ไม่เคยฆ่าใคร (ถึงอายุ)','Never kill (until age)'],karma:['☯','กรรมอย่างน้อย','Karma at least'],dark:['🌑','กรรมต่ำกว่า','Karma below'],fame:['⭐','ชื่อเสียงอย่างน้อย','Fame at least'],
 tier:['🪜','ขั้นพลังอย่างน้อย (ลำดับ)','Power tier at least (#)'],job:['💼','ทำงานจนเกษียณ (ปี)','Work for (years)'],law:['⚖️','ไม่เคยผิดกฎ','Never break a law'],wanted:['🗡️','ค่าหัวสูงสุดอย่างน้อย','Max bounty at least'],pet:['🐾','อยู่กับสัตว์คู่ใจ (ปี)','Years with a pet'],home:['🏠','บ้านระดับ','Home level']};
const opt=(arr,cur)=>arr.map(([v,n])=>`<option value="${E(v)}"${String(cur)===String(v)?' selected':''}>${E(n)}</option>`).join('');
// ---------- โครงข้อมูล (ฝั่งเซิร์ฟเวอร์ตรวจซ้ำแบบเดียวกัน)
// 🌀 มิติอื่น: ชนิด · ท่าที · สิ่งที่นำมา · ตอนจบ
const DVT={person:['🧍','คนคนเดียว','A person'],group:['👥','กลุ่ม/กองทัพ','A group / army'],thing:['📦','สิ่งของ/เทคโนโลยี','An object / technology'],rift:['🌀','ประตูมิติเปิดค้าง','A rift left open'],swap:['🔄','สลับร่างกับคนในโลกนี้','Swaps bodies with a local'],me:['🫵','ตัวผู้เล่นเองข้ามมิติมา','The player is the outsider']};
const DVA={lost:['😵','หลงทาง/สับสน','Lost & confused'],friend:['🤝','เป็นมิตร','Friendly'],hostile:['🗡️','มุ่งร้าย','Hostile'],hidden:['🎭','ซ่อนจุดประสงค์','Hidden agenda'],messiah:['✨','ถูกเชื่อว่าเป็นผู้มาโปรด','Taken for a saviour']};
const DVB={know:['📚','ความรู้','Knowledge',{int:4},'golden'],tech:['⚙️','เทคโนโลยี','Technology',{mp:.3},'golden'],magic:['🔮','พลังแปลกประหลาด','Strange power',{pw:.05},''],plague:['🦠','โรคที่โลกนี้ไม่เคยมี','A disease this world never knew',{hp:-12},'plague'],army:['⚔️','สงคราม','War',{hp:-10,pw:.03},'war'],love:['💞','ความรัก','Love',{cha:3},''],omen:['🔭','คำทำนายถึงจุดจบของโลก','A prophecy of the end',{karma:3},'fall'],none:['·','ไม่มีอะไร','Nothing',{},'']};
const DVE={stay:['🏠','อยู่ต่อ กลายเป็นส่วนหนึ่งของโลก','Stays and belongs'],return:['🚪','กลับมิติเดิม','Returns home'],die:['🕯️','ตายในโลกนี้','Dies here'],rule:['👑','ยึดอำนาจ','Seizes power'],merge:['🌐','สองโลกเริ่มผสานกัน','The two worlds begin to merge'],open:['❓','ให้ผู้เล่นตัดสิน','Left to the player']};
const SCH={
 cal:{mx:8,ic:'📅',t:['ปฏิทินประวัติศาสตร์','History calendar'],s:['เหตุการณ์ใหญ่ตามปีของโลก ใครเกิดยุคไหนก็เจอยุคนั้น · ผู้เล่นได้เลือกรับมือ และผลค้างอยู่ในโลก','Big events by world year — whoever lives then faces them'],f:[['y','n',0,500,'ปีที่'],['k','s',Object.entries(CK).map(([k,v])=>[k,v[0]+' '+v[1]])],['t','t',40,'สงครามสามแคว้น'],['x','x',160,'กองทัพเหนือข้ามแม่น้ำมาในฤดูหนาว ทุกหมู่บ้านต้องส่งคน']],d:()=>({y:30,k:'war',t:'',x:''})},
 tv:{mx:3,ic:'🗳️',t:['คำถามที่ผู้เล่นทุกคนตัดสิน','Questions every player decides'],s:['ทุกชีวิตได้เลือก 1 ครั้ง ผลนับรวมทุกคนบนเซิร์ฟเวอร์ · ฝั่งที่ชนะคือโลกที่คนถัดไปเกิดมาเจอ','Each life votes once; the tally decides the world the next players are born into'],f:[['q','t',60,'ควรเปิดประตูเมืองรับผู้ลี้ภัยไหม'],['a0','t',30,'เปิด'],['e0','x',90,'เมืองแออัด แต่ไม่มีใครตายหน้าประตู'],['k0','s',EK],['a1','t',30,'ปิด'],['e1','x',90,'เมืองสงบ แต่นอกกำแพงมีหลุมศพเพิ่มขึ้นทุกปี'],['k1','s',EK]],d:()=>({q:'',a0:'',e0:'',k0:'karma',a1:'',e1:'',k1:'mp'})},
 law:{mx:4,ic:'⚖️',t:['กฎหมายของโลก','Laws'],s:['ถ้าตัวเลือกที่ผู้เล่นกดมีคำต้องห้าม = ผิดกฎ ค่าหัวขึ้น แล้วจะมีทหารมาตาม','If a chosen option contains a banned word, the bounty rises and guards come'],f:[['ic','e'],['n','t',30,'ห้ามพกดาบในเมือง'],['kw','t',60,'ดาบ,ชักกระบี่,ฟัน'],['p','s',Object.entries(LP).map(([k,v])=>[k,v[0]+' '+v[1]])]],d:()=>({ic:'⚖️',n:'',kw:'',p:'fine'})},
 job:{mx:5,ic:'💼',t:['อาชีพ','Jobs'],s:['อายุ 15+ มีงานให้เลือก · รายได้ทุกปี · เลื่อนขั้น ตกงาน ลาออกได้','From 15: pick a job · yearly pay · promotions and layoffs'],f:[['ic','e'],['n','t',30,'คนเฝ้าประภาคาร'],['pay','n',1,5,'รายได้ 1–5'],['d','t',80,'ได้เห็นเรือทุกลำก่อนใคร']],d:()=>({ic:'💼',n:'',pay:2,d:''})},
 tier:{mx:9,ic:'🪜',t:['ขั้นพลังของโลก','Power tiers'],s:['ชื่อขั้นแทนขั้นเดิมของเกม (เรียงจากต่ำ) · ติ๊กด่านทดสอบ = ต้องผ่านมินิเกมตอนทะลวง','Names replace the game\'s tiers (low → high) · trial = minigame on breakthrough'],f:[['n','t',24,'อัศวินฝึกหัด']],d:()=>({n:''})},
 ssn:{mx:4,ic:'🍂',t:['ฤดูของโลก','Seasons'],s:['วนตามปีของโลก แต่ละฤดูยาวกี่ปีก็ได้','Cycle by world year, any length'],f:[['ic','e'],['n','t',20,'หน้าหนาวยาว'],['y','n',1,10,'ยาว (ปี)'],['k','s',Object.entries(SK).map(([k,v])=>[k,v[0]+' '+v[1]])]],d:()=>({ic:'❄️',n:'',y:2,k:'cold'})},
 dis:{mx:3,ic:'🦠',t:['โรคประจำถิ่น','Local diseases'],s:['ติดได้ทุกปี (ยุคโรคระบาดติดง่ายขึ้น) · มียาแก้ที่ต้องหา','Can strike any year (more during plagues) · has a cure to seek'],f:[['ic','e'],['n','t',30,'ไข้หมอกเหลือง'],['cure','t',30,'ดอกบัวหิมะ'],['d','t',80,'ไอเป็นหมอกสีเหลือง']],d:()=>({ic:'🦠',n:'',cure:'',d:''})},
 pet:{mx:3,ic:'🐾',t:['สัตว์คู่ใจของโลก','Companion animals'],s:['เจอระหว่างชีวิต เลี้ยงได้ ผูกพันขึ้นทุกปี และวันหนึ่งก็จากไป','Met in life, grows closer each year, and one day leaves'],f:[['ic','e'],['n','t',20,'จิ้งจอกสามหาง'],['d','t',60,'กินแต่ผลท้อ']],d:()=>({ic:'🦊',n:'',d:''})},
 home:{mx:4,ic:'🏠',t:['บ้านที่อัปเกรดได้','Home upgrades'],s:['ระดับ 1 → 4 แต่ละขั้นแพงขึ้น · บ้านดีขึ้น = ฟื้นตัวดีขึ้น','Level 1 → 4, pricier each time · better home = better recovery'],f:[['ic','e'],['n','t',24,'กระท่อมริมน้ำ']],d:()=>({ic:'🏠',n:''})},
 chap:{mx:10,ic:'🎬',t:['บทของเรื่อง','Chapters'],s:['ขึ้นเป็นหน้าบทตามอายุ · เปิดจุดเซฟ = ตายแล้วเริ่มใหม่จากต้นบทล่าสุดได้','Chapter cards by age · checkpoints let players restart from the latest chapter'],f:[['a','n',0,10000,'อายุ'],['t','t',40,'บทที่หนึ่ง: เถ้าถ่าน'],['x','x',160,'']],d:()=>({a:0,t:'',x:''})},
 let:{mx:4,ic:'✉️',t:['จดหมายจากผู้สร้าง','Letters from the creator'],s:['อายุ = ได้รับตอนอายุนั้น · −1 = หลังตาย · −2 = หลังได้ความสำเร็จครบ','Age = received at that age · −1 = after death · −2 = after all achievements'],f:[['a','n',-2,10000,'อายุ'],['t','x',200,'ถ้าอ่านอยู่ แปลว่าคุณมาไกลกว่าที่ข้าคิด']],d:()=>({a:-1,t:''})},
 dv:{mx:6,ic:'🌀',t:['คนและสิ่งจากมิติอื่น','Visitors from other dimensions'],s:['ตั้งได้อิสระ: ใครหรืออะไร มาจากไหน มาตอนไหน มายังไง ตั้งใจอะไร นำอะไรมา และสุดท้ายเป็นยังไง · ผู้เล่นเลือกรับมือเอง ผลค้างอยู่ในโลก (ยุค ฝ่าย กฎหมาย ค่าหัว) และนับรวมทุกผู้เล่น — คนรุ่นหลังเกิดมาเจอผลของสิ่งที่คนรุ่นก่อนทำกับผู้มาเยือน','Free-form: who/what, from where, when, how, intent, what they bring, how it ends · players choose how to respond; results persist (eras, laws, bounties) and are tallied across all players'],
  f:[['ic','e'],['n','t',30,'นักเรียน ม.5 จากกรุงเทพ'],['ty','s',Object.entries(DVT).map(([k,v])=>[k,v[0]+' '+v[1]])],['fr','t',30,'โลกปี 2026'],['y','n',0,500,'ปีของโลก (0=สุ่ม)'],['at','s',Object.entries(DVA).map(([k,v])=>[k,v[0]+' '+v[1]])],['bk','s',Object.entries(DVB).map(([k,v])=>[k,v[0]+' '+v[1]])],['en','s',Object.entries(DVE).map(([k,v])=>[k,v[0]+' '+v[1]])],['x','x',160,'ตกลงมาจากฟ้าพร้อมโทรศัพท์ที่แบตเหลือ 3%'],['ex','x',120,'ตอนจบ (เขียนเองได้): สุดท้ายเขาเปิดโรงเรียนสอนตัวเลขอารบิก']],d:()=>({ic:'🌀',n:'',ty:'person',fr:'',y:0,at:'lost',bk:'know',en:'stay',x:'',ex:''})},
 ach:{mx:6,ic:'🏆',t:['ความสำเร็จของโลก','World achievements'],s:['เช็คตอนจบชีวิต · ผู้เล่นสะสมได้ในโลกนี้','Checked at death · collected per world'],f:[['ic','e'],['n','t',30,'คนที่ไม่เคยชักดาบ'],['k','s',Object.entries(AK).map(([k,v])=>[k,v[0]+' '+v[1]])],['v','n',-999,99999,'ค่า']],d:()=>({ic:'🏆',n:'',k:'age',v:60})}};
const W5=()=>{const f=F();if(!f)return{};f.x.w5=f.x.w5||{by:[0,40],tt:0,cp:1,en:{n:'',d:'',lo:''}};const w=f.x.w5;for(const k in SCH)w[k]=w[k]||[];w.by=w.by||[0,40];w.en=w.en||{n:'',d:'',lo:''};return w};
function fld(k,i,q,[f,ty,a,b,ph]){const v=q[f];const on=(soft)=>`_pv5.ls('${k}',${i},'${f}',this.value${soft?',1':''})`;
 if(ty==='e')return`<input class="w5Ic" maxlength="4" value="${E(v||'')}" oninput="${on(1)}">`;
 if(ty==='n')return`<label class="w5N">${E(L(ph||'',''))}<input type="number" min="${a}" max="${b}" value="${v|0}" onchange="${on()}"></label>`;
 if(ty==='s')return`<select onchange="${on()}">${opt(a.map(([x,n])=>[x,n]),v)}</select>`;
 if(ty==='x')return`<textarea maxlength="${a}" rows="2" placeholder="${E(b||'')}" oninput="${on(1)}">${E(v||'')}</textarea>`;
 return`<input maxlength="${a}" placeholder="${E(b||'')}" value="${E(v||'')}" oninput="${on(1)}">`}
function box(k){const S0=SCH[k],A=W5()[k];return`<div class="w5Box"><h4>${S0.ic} ${L(S0.t[0],S0.t[1])} <small>${A.length}/${S0.mx}</small></h4><p class="pvSub">${L(S0.s[0],S0.s[1])}</p>
 ${A.map((q,i)=>`<div class="w5It"><div class="w5R">${S0.f.map(x=>fld(k,i,q,x)).join('')}<button type="button" class="w5X" aria-label="ลบ" onclick="_pv5.ls('${k}',${i},'del')">✕</button></div></div>`).join('')}
 ${A.length<S0.mx?`<button type="button" class="pvSm" onclick="_pv5.ls('${k}',${A.length},'add')">➕ ${L('เพิ่ม','Add')}</button>`:''}${k==='tier'?`<label class="w5Ck"><input type="checkbox" ${W5().tt?'checked':''} onchange="_pv5.top('tt',this.checked?1:0)"> ${L('มีด่านทดสอบตอนทะลวงขั้น (มินิเกม)','Breakthrough trial (minigame)')}</label>`:''}${k==='chap'?`<label class="w5Ck"><input type="checkbox" ${W5().cp?'checked':''} onchange="_pv5.top('cp',this.checked?1:0)"> ${L('เปิดจุดเซฟต้นบท','Chapter checkpoints')}</label>`:''}</div>`}
function sec(){const w=W5();return`<h4>🌍 ${L('โลกที่มีชีวิต','A living world')}</h4><p class="pvSub">${L('ทุกอย่างในแท็บนี้เกิดจริงตอนเล่น และเชื่อมกัน (ยุคสงครามทำให้ข้าวแพง ผิดกฎแล้วตกงาน บ้านดีขึ้นแล้วหายป่วยเร็วขึ้น)','Everything here happens in play, and connects')}</p>
 <div class="w5Box"><h4>🎂 ${L('ปีเกิดของผู้เล่น','Player birth year')}</h4><p class="pvSub">${L('แต่ละชีวิตสุ่มเกิดในช่วงปีนี้ของโลก จึงเจอยุคต่างกัน','Each life is born somewhere in this range')}</p><div class="w5R"><label class="w5N">${L('ตั้งแต่ปี','From')}<input type="number" min="0" max="200" value="${w.by[0]|0}" onchange="_pv5.by(0,this.value)"></label><label class="w5N">${L('ถึงปี','To')}<input type="number" min="0" max="300" value="${w.by[1]|0}" onchange="_pv5.by(1,this.value)"></label></div></div>
 ${Object.keys(SCH).map(box).join('')}
 <div class="w5Box"><h4>🌐 ${L('เวอร์ชันอังกฤษ','English version')}</h4><p class="pvSub">${L('ผู้เล่นที่ตั้งภาษาอังกฤษจะเห็นชื่อ คำโปรย และคัมภีร์โลกชุดนี้','Shown to players using English')}</p>
  <input class="w5W" maxlength="40" placeholder="World name" value="${E(w.en.n)}" oninput="_pv5.en('n',this.value)"><textarea class="w5W" maxlength="120" rows="2" placeholder="Tagline" oninput="_pv5.en('d',this.value)">${E(w.en.d)}</textarea><textarea class="w5W" maxlength="300" rows="3" placeholder="Lore" oninput="_pv5.en('lo',this.value)">${E(w.en.lo)}</textarea></div>
 <div class="w5Box"><h4>🧪 ${L('จำลอง 200 ชีวิต','Simulate 200 lives')}</h4><p class="pvSub">${L('ประมาณการจากข้อมูลโลก (ไม่ใช่เล่นจริง): อายุเฉลี่ย เหตุการณ์ที่แทบไม่มีใครเจอ ตอนจบที่ออก ปฏิทินที่ไม่มีใครทันเห็น','An estimate from your data: lifespan, unseen events, endings, missed calendar years')}</p><button type="button" class="pvSm" style="border-style:solid" onclick="_pv5.sim()">▶️ ${L('จำลองเลย','Run')}</button><div id="w5Sim"></div></div>`}
function ls(k,i,f,v,soft){const A=W5()[k],S0=SCH[k];if(!A)return;if(f==='add'){if(A.length<S0.mx)A.push(S0.d());return rd()}const q=A[i];if(!q)return;if(f==='del'){A.splice(i,1);return rd()}
 const sp=S0.f.find(x=>x[0]===f);if(sp&&sp[1]==='n'){q[f]=Math.max(sp[2],Math.min(sp[3],Math.round(+v||0)))}else q[f]=String(v||'');if(!soft)rd()}
function by(i,v){const w=W5();w.by[i]=Math.max(0,Math.min(i?300:200,Math.round(+v||0)));if(w.by[1]<w.by[0])w.by[1]=w.by[0];rd()}
function top(k,v){W5()[k]=v}function en(k,v){W5().en[k]=String(v||'')}
function fill(){const w=W5();if(!w.cal.length)w.cal.push({y:25,k:'war',t:'สงครามสามแคว้น',x:'กองทัพเหนือข้ามแม่น้ำมาในฤดูหนาว ทุกหมู่บ้านต้องส่งคนไปหนึ่งคน'},{y:48,k:'plague',t:'ไข้หมอกเหลือง',x:'ไอเป็นหมอกสีเหลือง หมู่บ้านริมน้ำเงียบไปทั้งหมู่บ้านในเดือนเดียว'},{y:70,k:'golden',t:'ยุคฟื้นฟู',x:'ฮ่องเต้องค์ใหม่ลดภาษีครึ่งหนึ่ง ตลาดกลับมาคึกคัก'});
 if(!w.tv.length)w.tv.push({q:'ควรเปิดประตูเมืองรับผู้ลี้ภัยจากสงครามไหม',a0:'เปิด',e0:'เมืองแออัด แต่ไม่มีใครตายหน้าประตู',k0:'karma',a1:'ปิด',e1:'เมืองสงบ แต่นอกกำแพงมีหลุมศพเพิ่มขึ้นทุกปี',k1:'mp'});
 if(!w.law.length)w.law.push({ic:'🗡️',n:'ห้ามชักอาวุธในเมือง',kw:'ดาบ,ชักกระบี่,ฟัน,แทง',p:'jail'},{ic:'🌑',n:'ห้ามฝึกวิชามาร',kw:'มาร,ดูดพลัง,ต้องห้าม',p:'hunt'});
 if(!w.job.length)w.job.push({ic:'🏮',n:'คนเฝ้าประภาคาร',pay:2,d:'ได้เห็นเรือทุกลำก่อนใคร'},{ic:'⚒️',n:'ช่างตีเหล็ก',pay:3,d:'มือพองทุกวันแต่ไม่เคยอด'},{ic:'📜',n:'เสมียนศาล',pay:4,d:'รู้ความลับของทุกบ้าน'});
 if(!w.tier.length)['ผู้ฝึกหัด','นักสู้','ผู้กล้า','อัศวิน','ปรมาจารย์','ตำนาน'].forEach(n=>w.tier.push({n}));
 if(!w.ssn.length)w.ssn.push({ic:'❄️',n:'หน้าหนาวยาว',y:2,k:'cold'},{ic:'🌾',n:'หน้าเก็บเกี่ยว',y:1,k:'harvest'});
 if(!w.dis.length)w.dis.push({ic:'🦠',n:'ไข้หมอกเหลือง',cure:'ดอกบัวหิมะ',d:'ไอเป็นหมอกสีเหลือง'});
 if(!w.pet.length)w.pet.push({ic:'🦊',n:'จิ้งจอกสามหาง',d:'กินแต่ผลท้อ และจำทางกลับบ้านได้เสมอ'});
 if(!w.home.length)['กระท่อมริมน้ำ','บ้านไม้สองชั้น','เรือนมีลานบ้าน','คฤหาสน์ริมเขา'].forEach(n=>w.home.push({ic:'🏠',n}));
 if(!w.chap.length)w.chap.push({a:0,t:'บทที่หนึ่ง: เถ้าถ่าน',x:'ทุกเรื่องเริ่มจากไฟ'},{a:18,t:'บทที่สอง: ทางแยก',x:'โลกกว้างกว่าหมู่บ้าน และโหดกว่าที่คิด'},{a:40,t:'บทที่สาม: ราคาของสิ่งที่เลือก',x:''});
 if(!w.let.length)w.let.push({a:-1,t:'ขอบคุณที่ใช้ชีวิตในโลกที่ข้าสร้าง'});
 if(!w.dv.length)w.dv.push({ic:'📱',n:'นักเรียน ม.5 จากกรุงเทพ',ty:'person',fr:'กรุงเทพปี 2026',y:0,at:'lost',bk:'know',en:'open',x:'ตกลงมาจากฟ้าพร้อมโทรศัพท์ที่แบตเหลือ 3%',ex:''},{ic:'⚔️',n:'กองทัพเกราะเหล็ก',ty:'group',fr:'จักรวรรดิไอน้ำ',y:60,at:'hostile',bk:'army',en:'rule',x:'',ex:''});
 if(!w.ach.length)w.ach.push({ic:'🕊️',n:'คนที่ไม่เคยชักดาบ',k:'nokill',v:50},{ic:'🎂',n:'อยู่จนเห็นยุคฟื้นฟู',k:'age',v:70});rd()}

// =================================================================== 🧪 จำลอง (ประมาณการ)
function sim(){const f=F();if(!f)return;const w=W5(),cap=(f.x.cap|0)||0,sa=f.x.sa|0,ev=(f.ev||[]).filter(e=>e.t&&e.t.trim()),N=200;
 const seen=ev.map(()=>0),endC={},cal=w.cal.map(()=>0),chap=w.chap.map(()=>0);let life=0;const ends=(f.x.ends||[]).filter(e=>e&&e.n);const cs0=(f.x.cs||[]).map(c=>c.v0|0);
 for(let r=0;r<N;r++){let L0=Math.round(sa+Math.max(5,58+(Math.random()+Math.random()+Math.random()-1.5)*30));if(cap)L0=Math.min(L0,cap);life+=L0;const by=Rn(w.by[0]|0,Math.max(w.by[0]|0,w.by[1]|0));const cv=cs0.slice();const done=new Set();let q=null;
  for(let a=sa;a<=L0;a++){w.cal.forEach((c,i)=>{if(by+a===(c.y|0))cal[i]++});w.chap.forEach((c,i)=>{if(a===Math.max(sa,c.a|0))chap[i]++});
   let i=-1;if(q!=null&&!done.has(q)){i=q;q=null}else if(Math.random()<.22){const ok=ev.map((e,j)=>j).filter(j=>!done.has(j)&&a>=(ev[j].a|0)&&(!ev[j].a2||a<=ev[j].a2));if(ok.length)i=rp(ok)}
   if(i>=0){done.add(i);seen[i]++;const o=rp((ev[i].o||[]).filter(o=>o.t&&o.t.trim())||[{}])||{};if(o.s1)cv[0]=(cv[0]||0)+(o.s1|0);if(o.s2)cv[1]=(cv[1]||0)+(o.s2|0);if(o.nx!=null&&o.nx>=0)q=o.nx}}
  const hit=ends.find(e=>{const c=e.c;if(!c)return Math.random()<.3;const v=/^cs1/.test(c.k)?cv[0]:/^cs2/.test(c.k)?cv[1]:null;return v==null?Math.random()<.3:(/lt|low|<|min/.test(c.k)?v<(c.v|0):v>=(c.v|0))});const k=hit?hit.n:L('ตอนจบปกติ','Default ending');endC[k]=(endC[k]||0)+1}
 const pc=x=>Math.round(x/N*100),low=ev.map((e,i)=>[e.t,pc(seen[i])]).filter(x=>x[1]<5);
 const h=`<div class="w5Sim"><p>👤 ${L('อายุเฉลี่ยตอนตาย','Average death age')} <b>${Math.round(life/N)}</b>${cap?` · ${L('เพดานอายุโลก','world cap')} ${cap}`:''}</p>
 ${ev.length?`<p>📖 ${L('เหตุการณ์ที่แทบไม่มีใครเจอ (<5%)','Events almost nobody sees (<5%)')}: ${low.length?low.slice(0,8).map(x=>`<b>${E(x[0].slice(0,20))}</b> ${x[1]}%`).join(' · '):'✅ '+L('ไม่มี','none')}</p>`:''}
 ${ends.length?`<p>🏁 ${L('ตอนจบที่ออก','Endings reached')}: ${Object.entries(endC).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${E(k)} ${pc(v)}%`).join(' · ')}${ends.filter(e=>!endC[e.n]).length?` · ⚠️ ${L('ไม่เคยออก','never')}: ${ends.filter(e=>!endC[e.n]).map(e=>E(e.n)).join(', ')}`:''}</p>`:''}
 ${w.cal.length?`<p>📅 ${L('คนที่ทันเห็นแต่ละเหตุการณ์ปฏิทิน','Players alive for each calendar event')}: ${w.cal.map((c,i)=>`${CK[c.k]?CK[c.k][0]:''}${E((c.t||'').slice(0,14))} ${pc(cal[i])}%`).join(' · ')}</p>`:''}
 ${w.chap.length?`<p>🎬 ${L('ไปถึงแต่ละบท','Reached each chapter')}: ${w.chap.map((c,i)=>`${E((c.t||'').slice(0,14))} ${pc(chap[i])}%`).join(' · ')}</p>`:''}
 <p class="pvSub">${L('ตัวเลขเป็นประมาณการจากข้อมูลที่ตั้งไว้ ไม่ได้รันเกมจริง ใช้ดูว่าอะไรเข้าถึงยากเกินไป','Estimates from your settings, not real play')}</p></div>`;const el=document.getElementById('w5Sim');if(el)el.innerHTML=h}

// =================================================================== 🪪 หน้ารวมโลก: รีวิว · ข่าวลือ · ความสำเร็จ · อังกฤษ · การ์ดตัวอย่าง
let RV={};
function tag(){T_(()=>{const m=document.querySelector('#modal .pvW');if(!m||m.querySelector('.w5V'))return;const c=T_(()=>_pv.cur&&_pv.cur());if(!c||!c.P)return;if(!m.querySelector('.pvTop')&&!/ยังไม่มีใครเล่นจบ/.test(m.textContent))return;
 const P=c.P,w=P.x&&P.x.w5||{},A=T_(()=>LS.get('murim_w5a_'+P.c,{}))||{};
 const el=document.createElement('div');el.className='w5V';
 el.innerHTML=`${EN()&&w.en&&w.en.n?`<div class="w5En"><b>🌐 ${E(w.en.n)}</b>${w.en.d?`<br>${E(w.en.d)}`:''}${w.en.lo?`<p class="pvSub">${E(w.en.lo)}</p>`:''}</div>`:''}
  ${(w.cal||[]).length?`<p class="pvSub">📅 ${(w.cal||[]).slice().sort((a,b)=>a.y-b.y).map(q=>`${L('ปี','Y')} ${q.y|0} ${CK[q.k]?CK[q.k][0]:''} ${E(q.t)}`).join(' · ')}</p>`:''}
  ${(w.ach||[]).length?`<p class="pvSub">🏆 ${(w.ach||[]).map((q,i)=>`<span class="w5Ach${A[i]?' on':''}">${E(q.ic||'🏆')} ${E(q.n)}</span>`).join(' ')}</p>`:''}
  <div class="w5State"></div><button type="button" class="pvSm" onclick="_pv5.card()">🎞️ ${L('การ์ดตัวอย่างโลก','World preview card')}</button><div class="w5Rv"><h4>💬 ${L('รีวิวจากคนที่เล่นจบ','Reviews from finishers')}</h4><div class="w5RvL">${L('กำลังโหลด…','Loading…')}</div></div>`;
 const top=m.querySelector('.pvTop')||m.querySelector('.pvEmpty');(top&&top.parentNode?top:m.lastChild).insertAdjacentElement('afterend',el);
 api2('state',{c:P.c}).then(j=>{const st=el.querySelector('.w5State');if(!st||!j||!j.ok)return;const T=j.t||{};const tv=w.tv||[];
  st.innerHTML=(tv.length?tv.map((q,i)=>{const a=+T['v'+i+'_0']||0,b=+T['v'+i+'_1']||0,n=a+b;if(!n)return`<p class="pvSub">🗳️ ${E(q.q)} — ${L('ยังไม่มีใครตัดสิน','no votes yet')}</p>`;const p=Math.round(a/n*100);return`<p class="pvSub">🗳️ ${E(q.q)}: <b>${E(q.a0)}</b> ${p}% · <b>${E(q.a1)}</b> ${100-p}% <small>(${n} ${L('ชีวิต','lives')})</small></p>`}).join(''):'')+
   ((j.r||[]).length?`<p class="pvSub">📰 ${(j.r||[]).slice(0,4).map(r=>`${E(r.n)} ${L('อายุ','age')} ${r.a|0}${r.e?' — '+E(r.e):''}`).join(' · ')}</p>`:'')});
 rvLoad(P,el)})}
function rvLoad(P,el){api2('rvls',{c:P.c}).then(j=>{const b=el.querySelector('.w5RvL');if(!b)return;const L0=(j&&j.ok&&j.L)||[];const mine=!!P.mine;
 b.innerHTML=(L0.length?L0.map(r=>`<div class="w5RvI">“${E(r.t)}” <small>— ${E(r.n||L('ผู้เล่น','player'))}</small>${r.re?`<div class="w5Re">↳ ${L('ผู้สร้าง','Creator')}: ${E(r.re)}</div>`:mine?`<div class="w5R"><input maxlength="80" placeholder="${L('ตอบกลับ','Reply')}" id="w5re${r.i}"><button type="button" class="pvSm" onclick="_pv5.re('${E(P.c)}','${E(r.i)}')">↩️</button></div>`:''}</div>`).join(''):`<p class="pvSub">${L('ยังไม่มีรีวิว','No reviews yet')}</p>`)+
  (!mine?`<div class="w5R"><input maxlength="80" id="w5rvT" placeholder="${L('เล่นจบแล้ว? เขียนรีวิว 1 บรรทัด','Finished? One-line review')}"><button type="button" class="pvSm" onclick="_pv5.rv('${E(P.c)}')">✍️</button></div>`:'')})}
function rv(c){const t=(document.getElementById('w5rvT')||{}).value||'';if(t.trim().length<3)return toast(L('สั้นไป','Too short'));api2('rv',{c,t:t.trim(),n:T_(()=>LS.get('murim_pname',''))||''}).then(j=>{if(j&&j.ok){toast(L('ขอบคุณสำหรับรีวิว','Thanks for the review'));const el=document.querySelector('#modal .w5V');const cur=T_(()=>_pv.cur());if(el&&cur)rvLoad(cur.P,el)}else toast(j&&j.need?L('ต้องเล่นโลกนี้จนจบก่อน','Finish a life in this world first'):j&&j.dup?L('รีวิวไปแล้ว','Already reviewed'):L('ส่งไม่สำเร็จ','Failed'))})}
function re(c,i){const t=(document.getElementById('w5re'+i)||{}).value||'';if(!t.trim())return;api2('rvre',{c,i,t:t.trim()}).then(j=>{if(j&&j.ok){const el=document.querySelector('#modal .w5V');const cur=T_(()=>_pv.cur());if(el&&cur)rvLoad(cur.P,el)}})}
function card(){const c=T_(()=>_pv.cur());if(!c||!c.P)return;const P=c.P,w=P.x&&P.x.w5||{},h=P.x&&P.x.hr;const cv=document.createElement('canvas');cv.width=720;cv.height=1000;const g=cv.getContext('2d');
 g.fillStyle='#14121c';g.fillRect(0,0,720,1000);g.fillStyle=P.col||'#c8553d';g.fillRect(0,0,720,14);g.fillRect(0,986,720,14);
 g.fillStyle='#ffd76a';g.font='bold 54px sans-serif';g.textAlign='center';g.fillText((EN()&&w.en&&w.en.n)||P.n||'',360,110);g.fillStyle='#ddd';g.font='26px sans-serif';const wrap=(t,y,mx)=>{const ws=[...String(t||'')];let ln='',yy=y;for(const ch of ws){if(g.measureText(ln+ch).width>mx){g.fillText(ln,360,yy);ln=ch;yy+=36}else ln+=ch}if(ln)g.fillText(ln,360,yy);return yy+36};
 let y=wrap((EN()&&w.en&&w.en.d)||P.d||'',160,620);
 if(h&&window._pv4){const pc=document.createElement('canvas');pc.width=224;pc.height=224;T_(()=>drawPortrait(pc,_pv4.look(h),1));g.imageSmoothingEnabled=false;g.drawImage(pc,248,y+10,224,224);y+=250;g.fillStyle='#fff';g.font='bold 30px sans-serif';g.fillText('🦸 '+(h.n||'')+(h.ep?' 「'+h.ep+'」':''),360,y);y+=46}
 g.font='24px sans-serif';g.fillStyle='#ffd76a';(c.ev||[]).slice(0,3).forEach(e=>{g.fillText('📖 '+String(e.t).slice(0,28),360,y);y+=40});g.fillStyle='#bbb';(w.cal||[]).slice(0,3).forEach(q=>{g.fillText(`${L('ปี','Year')} ${q.y} ${CK[q.k]?CK[q.k][0]:''} ${String(q.t).slice(0,22)}`,360,y);y+=36});
 g.fillStyle='#888';g.font='22px sans-serif';g.fillText('1inanovel.com/?pv='+P.c,360,960);
 cv.toBlob(b=>{if(!b)return;const f=new File([b],'world-'+P.c+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:P.n}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click()}})}

// =================================================================== ▶️ ตอนเล่น
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null,WX=()=>{const k=K();return k&&k.x&&k.x.w5||null};
const has=w=>w&&Object.keys(SCH).some(k=>(w[k]||[]).length);
const Y=()=>{const s=S._w5;return s?(s.by|0)+(S.age|0):0};
let seen=0;
setInterval(()=>{try{const k=K(),w=WX();if(!k||!has(w)||k.w5D){seen=0;return}if(!seen){seen=Date.now();return}if(Date.now()-seen<2200)return;seen=0;start(k,w)}catch(e){console.error('pv5',e)}},900);
setInterval(()=>{try{const k=K(),w=WX();if(k&&k.w5D&&has(w)&&!REG[k.c]&&window.EVD)reg(k,w)}catch(e){}},3000);
function start(k,w){k.w5D=1;const by=Rn(w.by[0]|0,Math.max(w.by[0]|0,w.by[1]|0));S._w5={by,wt:0,wm:0,job:-1,jl:0,jy:0,home:-1,pet:-1,pb:0,py:0,tr:-1,ach:{},kill:0,law:0,votes:{},era:'',cp:null,ly:{}};
 T_(()=>log(`🌍 ${L(`คุณเกิดในปีที่ <b>${by}</b> ของโลกนี้`,`You were born in year <b>${by}</b> of this world`)}${(w.cal||[]).length?` · ${L('ปีนี้คือปีที่','this is year')} ${Y()}`:''}`,'sum'));
 // ยุคที่ผ่านมาแล้วก่อนเกิด → ผลค้างอยู่ในโลก
 (w.cal||[]).filter(c=>(c.y|0)<by).sort((a,b)=>a.y-b.y).slice(-2).forEach(c=>{S._w5.era=c.k;T_(()=>log(`📜 ${L(`ก่อนคุณเกิด ${by-(c.y|0)} ปี`,`${by-(c.y|0)} years before your birth`)}: ${CK[c.k]?CK[c.k][0]:''} <b>${E(c.t)}</b> — ${L('ผู้คนยังพูดถึงอยู่','people still speak of it')}`,'sum'))});
 // สภาพโลกจากผู้เล่นทุกคน + ข่าวลือ
 api2('state',{c:k.c}).then(j=>{if(!j||!j.ok||!S||S.pvK!==k)return;const T=j.t||{};(w.tv||[]).forEach((q,i)=>{const a=+T['v'+i+'_0']||0,b=+T['v'+i+'_1']||0;if(a+b<1)return;const s=a>=b?0:1,p=Math.round((s?b:a)/(a+b)*100);S.edf=S.edf||{};S.edf['w5v'+i+'_'+s]=1;
   T_(()=>log(`🌐 ${L('โลกที่คุณเกิดมา','The world you were born into')}: <b>${E(q['a'+s])}</b> (${p}% ${L('ของ','of')} ${a+b} ${L('ชีวิตก่อนหน้า','previous lives')}) — ${E(q['e'+s]||'')}${eff(EKV[q['k'+s]]?Object.fromEntries(Object.entries(EKV[q['k'+s]]).map(([x,v])=>[x,v/2])):{})}`,'epic'))});
  (w.dv||[]).forEach((d,i)=>{if(d.ty==='me')return;const c=[0,1,2,3].map(x=>+T['d'+i+'_'+x]||0),n=c.reduce((a,b)=>a+b,0);if(n<2)return;const m=c.indexOf(Math.max(...c)),p=Math.round(c[m]/n*100);S.edf['w5d'+i+'m'+m]=1;
   const txt=[L(`คนส่วนใหญ่ (${p}%) เคยช่วยผู้มาเยือน — ทุกวันนี้ยังมีร่องรอยของ${E(d.fr||'มิติอื่น')}อยู่ในเมือง`,`Most (${p}%) once helped the visitors — traces of ${E(d.fr||'elsewhere')} remain in town`),L(`คนส่วนใหญ่ (${p}%) เลือกเฝ้ามอง — ผู้มาเยือนกลายเป็นตำนานที่ไม่มีใครแน่ใจ`,`Most (${p}%) only watched — the visitors became an uncertain legend`),L(`คนส่วนใหญ่ (${p}%) แจ้งทางการ — ทุกวันนี้กฎหมายเข้มงวดกับคนแปลกหน้า`,`Most (${p}%) reported them — strangers are policed hard today`),L(`คนส่วนใหญ่ (${p}%) หาประโยชน์ — ของจากมิติอื่นกลายเป็นสินค้าตลาดมืด`,`Most (${p}%) exploited them — otherworld goods fill the black market`)][m];
   T_(()=>log(`🌀 ${E(d.ic||'')} ${E(d.n||'')}: ${txt}`,'sum'));if(m===2&&S._w5){S._w5.str=1}})
  (j.r||[]).slice(0,6).forEach((r,i)=>{S._w5.rm=S._w5.rm||[];S._w5.rm.push(r)})});
 (w.dv||[]).forEach((d,i)=>{if(d.ty!=='me')return;const fr=d.fr?E(d.fr):L('อีกโลกหนึ่ง','another world');S.edf=S.edf||{};S.edf['w5me'+i]=1;
  setTimeout(()=>T_(()=>{const o=[{t:L('🤐 ปิดบังว่ามาจากไหน','🤐 Hide where you came from'),_rzx:1,f(){S.edf.w5me_h=1;log(L('คุณเรียนภาษา เลียนแบบท่าทาง และไม่เคยพูดถึงบ้านเกิด','You learn the tongue, copy the manners, never speak of home')+eff({int:2}),'')}},
   {t:L('📣 บอกความจริงทุกคน','📣 Tell everyone the truth'),_rzx:1,f(){S.edf.w5me_r=1;log(L('บางคนหัวเราะ บางคนกลัว บางคนเริ่มกราบไหว้','Some laugh, some fear you, some begin to kneel')+eff({fame:6,cha:-1}),'epic')}},
   {t:L('🧭 ตามหาทางกลับบ้านทันที','🧭 Search for the way home at once'),_rzx:1,f(){S.edf.w5me_s=1;log(L('คุณออกเดินทางตามข่าวลือเรื่องประตูมิติ','You set out following rumours of a rift')+eff({int:1,hp:-3}),'')}}];o._rz=1;
   choice(`🫵 ${E(d.ic||'🌀')} ${L('ตื่นมาในโลกที่ไม่ใช่ของคุณ','You wake in a world not your own')}`,`${L(`คุณจำได้ว่าเมื่อวานยังอยู่ที่${fr}`,`Yesterday you were in ${fr}`)}${d.x?' — '+E(d.x):''}`,o)}),2500);
  // ตัวเองเป็นผู้มาเยือน → ความรู้จากบ้านเกิด + คิดถึงบ้าน + ประตูกลับ
  const B=DVB[d.bk]||DVB.none;S.edq=S.edq||[];const a0=S.age|0;
  EVD.pack('w5me'+k.c+i,[{id:id(k,'me'+i+'a'),root:1,w:'*',sc:{},t:`${B[0]} ${L('ของจากบ้านเกิด','Something from home')}`,x:L(`คุณนึกออกว่าที่${fr}เขาทำแบบนี้กัน และโลกนี้ยังไม่มีใครรู้`,`You remember how they do this in ${fr} — and nobody here knows yet`),o:[{t:L('💡 สอนคนอื่น','💡 Teach others'),e:Object.assign({fame:5},B[3]),fx:'w5dve',dv:i,log:L('สิ่งเล็กๆ จากบ้านเกิดเปลี่ยนชีวิตคนทั้งหมู่บ้าน','A small thing from home changes the whole village')},{t:L('🤫 เก็บไว้ใช้คนเดียว','🤫 Keep it to yourself'),e:{mp:.3,karma:-2}}]},
   {id:id(k,'me'+i+'b'),root:1,w:'*',sc:{},t:L('🌙 คิดถึงบ้าน','🌙 Homesick'),x:L(`คืนนี้คุณฝันถึงเสียงของ${fr} ตื่นมาหมอนเปียก`,`Tonight you dreamt of the sounds of ${fr} and woke with a wet pillow`),o:[{t:L('📝 เขียนจดหมายที่ส่งไม่ได้','📝 Write a letter you can\'t send'),e:{hp:4,karma:2}},{t:L('🏮 สร้างชีวิตใหม่ที่นี่ให้ดีกว่า','🏮 Build a better life here instead'),e:{cha:2,hp:2}}]},
   {id:id(k,'me'+i+'c'),root:1,w:'*',sc:{},t:L('🚪 ประตูกลับบ้าน','🚪 The door home'),x:L(`หลังตามหามาทั้งชีวิต ประตูกลับ${fr}เปิดอยู่ตรงหน้า แต่ที่นี่มีคนที่คุณรักอยู่ด้วย`,`After a lifetime of searching, the door to ${fr} stands open. But people you love are here`),o:[{t:L('🚪 กลับบ้าน','🚪 Go home'),fx:'w5go',dv:i},{t:L('🏠 อยู่ที่นี่ต่อ','🏠 Stay'),e:{karma:6,hp:5},log:L('ประตูค่อยๆ ปิด คุณไม่ได้หันไปมอง','The door closes slowly. You don\'t look back')}]}]);
  S.edq.push({id:id(k,'me'+i+'a'),at:a0+Rn(2,8),ctx:{pa:a0}},{id:id(k,'me'+i+'b'),at:a0+Rn(9,20),ctx:{pa:a0}},{id:id(k,'me'+i+'c'),at:a0+Rn(25,45),ctx:{pa:a0}})});
 chapter(S.age|0,1);reg(k,w)}
// ---------- 📅 ปฏิทิน · 🗳️ คำถาม · 🐾 · 🏠 · 💼 · 📰 = เหตุการณ์ข้อมูล
const REG={};
const id=(k,s)=>'w5'+k.c+'_'+s;
function reg(k,w){if(!window.EVD||REG[k.c])return;REG[k.c]=1;const out=[],push=e=>out.push(Object.assign({w:'*',sc:{}},e));
 (w.cal||[]).forEach((c,i)=>{const C=CK[c.k]||CK.none;push({id:id(k,'cal'+i),root:1,t:`${C[0]} ${L('ปีที่','Year')} ${c.y|0} — ${E(c.t||L(C[1],C[2]))}`,x:E(c.x||''),o:CALO[c.k]?CALO[c.k](c):CALO.none(c)})});
 (w.tv||[]).forEach((q,i)=>{push({id:id(k,'tv'+i),age:[12,60],p:.08,once:1,t:`🗳️ ${E(q.q)}`,x:L('ทุกคนในโลกนี้ต้องเลือกสักวัน และสิ่งที่คนส่วนใหญ่เลือก คือโลกที่คนรุ่นถัดไปจะเกิดมาเจอ','Everyone here must choose someday — and what most choose becomes the world the next generation inherits'),
  o:[0,1].map(s=>({t:E(q['a'+s]||'—'),fx:'w5v',vi:i,vs:s,e:EKV[q['k'+s]]||{},log:`🗳️ ${E(q['a'+s])} — ${E(q['e'+s]||'')}`}))})});
 (w.pet||[]).forEach((p,i)=>{push({id:id(k,'pet'+i),age:[5,40],p:.06,once:1,not:'w5pet',t:`${E(p.ic||'🐾')} ${E(p.n)}`,x:`${E(p.d||'')} — ${L('มันเดินตามคุณมาตั้งแต่ปากทาง และไม่ยอมกลับ','It followed you from the road and won\'t leave')}`,o:[{t:L('🍖 รับเลี้ยง','🍖 Take it in'),set:'w5pet',fx:'w5pet',pi:i,e:{karma:2,cha:1}},{t:L('👋 ไล่ไป','👋 Shoo it away'),log:L('มันมองคุณนานก่อนเดินจากไป','It looks at you a long time before leaving')}]})});
 if((w.home||[]).length)push({id:id(k,'home'),age:[20,70],p:.07,cd:6,t:`🏠 ${L('บ้านหลังใหม่','A better home')}`,x:L('มีบ้านที่ดีกว่าเดิมประกาศขาย ราคาแพง แต่หลังคาไม่รั่ว','A better house is for sale. Pricey, but the roof doesn\'t leak'),o:[{t:L('🏠 ซื้อ','🏠 Buy'),fx:'w5home'},{t:L('🙅 ยังไม่ไหว','🙅 Not yet')}]});
 if((w.job||[]).length)push({id:id(k,'job'),age:[15,55],p:.18,cd:3,not:'w5job',t:`💼 ${L('งานที่เปิดรับ','Openings')}`,x:L('ประกาศรับคนติดอยู่หน้าตลาด','Help-wanted notices by the market'),o:sh3(w.job).map(j=>({t:`${E(j.ic||'💼')} ${E(j.n)}`,s:`${'💰'.repeat(j.pay|0||1)} · ${E(j.d||'')}`,fx:'w5job',ji:w.job.indexOf(j)})).concat([{t:L('🙅 ยังไม่ทำงาน','🙅 Not now')}])});
 (w.dv||[]).forEach((d,i)=>{if(d.ty==='me')return;dvEv(k,d,i).forEach(push)});
 if(out.length)T_(()=>EVD.pack('w5'+k.c,out))}
// 🌀 เส้นเรื่องผู้มาเยือน 3 ตอน: มาถึง (ปฏิกิริยาผู้เล่น) → ผลกระทบต่อโลก (ตามสิ่งที่นำมา + ท่าที) → ตอนจบ (ตามที่ผู้สร้างตั้ง/ให้ผู้เล่นเลือก)
function dvEv(k,d,i){const n=E(d.n||L('ผู้มาเยือน','the visitor')),ic=E(d.ic||'🌀'),fr=d.fr?E(d.fr):L('ที่ไหนสักแห่งที่ไม่ใช่ที่นี่','somewhere not here'),T=DVT[d.ty]||DVT.person,B=DVB[d.bk]||DVB.none,A0=DVA[d.at]||DVA.lost,P='dv'+i,o=[];
 const arr={person:L(`${n} จาก${fr} โผล่มากลางตลาด เสื้อผ้าแปลกตา พูดคำที่ไม่มีใครเข้าใจ`,`${n} from ${fr} appears in the market in strange clothes, speaking words nobody knows`),group:L(`ฟ้าแยกออก แล้ว${n}จาก${fr} ก็เดินลงมาเป็นแถว`,`The sky splits and ${n} from ${fr} march down in ranks`),thing:L(`${n}จาก${fr} ตกลงมาในทุ่งนา ร้อนจนหญ้ารอบๆ ไหม้ ไม่มีใครรู้ว่ามันคืออะไร`,`${n} from ${fr} falls into a rice field, hot enough to scorch the grass. Nobody knows what it is`),rift:L(`รอยแยกสีม่วงเปิดค้างอยู่บนเขาหลังเมือง บางคืนมีเสียง${fr}ลอดออกมา`,`A violet rift hangs open on the hill. Some nights the sounds of ${fr} leak through`),swap:L(`${n}ตื่นมาแล้วบอกว่าตัวเองมาจาก${fr} ทั้งที่ร่างนี้คือคนที่ทุกคนรู้จัก`,`${n} wakes up insisting they come from ${fr}, though the body is someone everyone knows`)}[d.ty]||'';
 o.push({id:id(k,P+'a'),age:d.y?undefined:[6,70],p:d.y?0:.09,root:d.y?1:0,once:1,t:`${ic} ${T[0]} ${n}`,x:`${arr}${d.x?' — '+E(d.x):''}<br><small>${A0[0]} ${L(A0[1],A0[2])}${d.bk&&d.bk!=='none'?` · ${B[0]} ${L(B[1],B[2])}`:''}</small>`,
  o:[{t:L('🤝 ช่วยเหลือ ให้ที่พัก','🤝 Help, give shelter'),fx:'w5dv',dv:i,dc:0,e:{karma:4},set:'w5'+P+'_h',next:[id(k,P+'b'),2,8],log:L(`${n}มองคุณเหมือนคนจมน้ำมองขอนไม้`,`${n} looks at you like a drowning man at driftwood`)},
   {t:L('🔍 สังเกตจากระยะไกล','🔍 Watch from afar'),fx:'w5dv',dv:i,dc:1,e:{int:2},set:'w5'+P+'_w',next:[id(k,P+'b'),2,8]},
   {t:L('📣 แจ้งทางการ','📣 Report to the authorities'),fx:'w5dv',dv:i,dc:2,e:{fame:2,karma:-2},set:'w5'+P+'_r',next:[id(k,P+'b'),2,8],log:L(`ทหารมาลากตัว${n}ไป คืนนั้นคุณนอนไม่หลับ`,`Soldiers drag ${n} away. You don\'t sleep that night`)},
   {t:L('💰 หาประโยชน์','💰 Exploit it'),fx:'w5dv',dv:i,dc:3,e:{mp:.2,karma:-5},set:'w5'+P+'_x',next:[id(k,P+'b'),2,8]}]});
 const imp={golden:L('ความรู้จากมิติอื่นแพร่ไปทั่ว ตลาดคึกคัก ราคาของถูกลง','Knowledge from beyond spreads; markets boom'),plague:L('ไข้ประหลาดเริ่มระบาด หมอทุกคนจนปัญญา','A strange fever spreads; no healer knows it'),war:L('ทุกแคว้นแย่งชิงผู้มาเยือน สงครามปะทุ','Every realm fights to claim the visitor — war breaks out'),fall:L('คำทำนายแพร่ไปทั่ว ราชสำนักสั่นคลอน','The prophecy spreads; the court trembles'),'':L('โลกนี้ไม่เหมือนเดิมอีกต่อไป ช้าๆ แต่แน่นอน','This world will never be quite the same')}[B[4]||''];
 o.push({id:id(k,P+'b'),root:1,t:`${ic} ${L(`ผลจากการมาของ${n}`,`What ${n} changed`)}`,x:`${imp} ${d.at==='hostile'?L(`และตอนนี้${n}เผยตัวว่าไม่ได้มาดี`,`and now ${n} shows they never meant well`):d.at==='hidden'?L(`แล้วคุณก็บังเอิญได้ยินว่า${n}ตามหาอะไรบางอย่างในโลกนี้มาตลอด`,`and you overhear that ${n} has been searching for something here all along`):d.at==='messiah'?L(`ผู้คนเริ่มกราบไหว้${n} ทั้งที่เขาเองก็กลัว`,`people start worshipping ${n}, though they're terrified`):''}`,
  o:[{t:L(`${B[0]} รับสิ่งที่${n}นำมา`,`${B[0]} Embrace what they brought`),fx:'w5dve',dv:i,e:B[3],set:'w5'+P+'_in',next:[id(k,P+'c'),3,15]},{t:L('🛡️ ต้านไว้ ปกป้องวิถีเดิม','🛡️ Resist, protect the old ways'),fx:'w5dve',dv:i,e:{fame:3,int:-1},set:'w5'+P+'_out',next:[id(k,P+'c'),3,15]},
   {t:L(`🗣️ ไปคุยกับ${n}ตรงๆ`,`🗣️ Talk to ${n} directly`),chance:[.6,{cha:3,karma:3},{hp:-15}],c3:L(`${n}เล่าเรื่อง${fr}ให้ฟังทั้งคืน`,`${n} tells you about ${fr} all night`),c4:L(`${n}ตกใจแล้วทำร้ายคุณ`,`${n} panics and lashes out`),next:[id(k,P+'c'),3,15]}].map(x=>x.c3?Object.assign(x,{chance:x.chance.concat([x.c3,x.c4])}):x)});
 const endT={stay:L(`${n}ตัดสินใจอยู่ที่นี่ตลอดไป แต่งงาน มีลูก และสอนเพลงจาก${fr}ให้เด็กๆ`,`${n} stays for good — marries, has children, teaches songs from ${fr}`),return:L(`ประตูกลับ${fr}เปิดขึ้น ${n}ยืนลังเลอยู่หน้าประตู มองมาที่คุณ`,`The door back to ${fr} opens. ${n} hesitates, looking at you`),die:L(`${n}ล้มป่วยด้วยโรคที่ร่างจากมิติอื่นไม่มีภูมิคุ้มกัน และกำลังจะตาย`,`${n} falls ill with something their body can't fight, and is dying`),rule:L(`${n}ยึดอำนาจในเมืองหลวง ใช้สิ่งที่นำมาสร้างกองทัพ`,`${n} seizes the capital, building an army with what they brought`),merge:L(`รอยแยกขยายกว้าง ถนนของ${fr}ซ้อนทับกับถนนของโลกนี้ สองโลกเริ่มผสานกัน`,`The rift widens; streets of ${fr} overlay this world's — the two begin to merge`),open:L(`${n}มาถามคุณว่า "ข้าควรทำยังไงต่อ"`,`${n} asks you: "What should I do now?"`)}[d.en||'open'];
 const endO={stay:[{t:L('🎉 ไปงานแต่ง','🎉 Attend the wedding'),e:{karma:3,cha:2}}],return:[{t:L('👋 บอกให้กลับไป','👋 Tell them to go home'),e:{karma:5,hp:-3},log:L('ประตูปิดลง เหลือแค่ของชิ้นเล็กๆ ที่เขาทิ้งไว้ให้','The door closes, leaving only a small keepsake')},{t:L('🙏 ขอให้อยู่ต่อ','🙏 Ask them to stay'),chance:[.5,{cha:3},{hp:-4}],c3:L('เขาอยู่ และไม่เคยพูดถึงบ้านเกิดอีกเลย','They stay, and never speak of home again'),c4:L('เขาส่ายหน้า แล้วก้าวเข้าประตูไป','They shake their head and step through')},{t:L('🚪 ขอตามไปด้วย','🚪 Ask to go with them'),fx:'w5go',dv:i}],
  die:[{t:L('🫗 อยู่เฝ้าจนวาระสุดท้าย','🫗 Stay until the end'),e:{karma:5,hp:-4},log:L(`คำสุดท้ายเป็นภาษาของ${fr} คุณไม่เข้าใจ แต่จำได้ทุกพยางค์`,`The last words are in the tongue of ${fr}. You don't understand, but remember every syllable`)}],
  rule:[{t:L('⚔️ ต่อต้าน','⚔️ Resist'),chance:[.45,{fame:10,pw:.04},{hp:-35}],grow:1,c3:L('บัลลังก์ของผู้มาเยือนล่มสลาย','The outsider\'s throne falls'),c4:L('คุณถูกประกาศเป็นกบฏ','You are declared a rebel'),fx:'w5rb'},{t:L('🏳️ ยอมรับผู้ปกครองใหม่','🏳️ Accept the new ruler'),e:{mp:.15,karma:-3}}],
  merge:[{t:L('🌐 เดินข้ามไปอีกฝั่ง','🌐 Cross to the other side'),fx:'w5go',dv:i},{t:L('🏠 อยู่ฝั่งนี้','🏠 Stay on this side'),e:{int:3}}],
  open:[{t:L('🏠 อยู่ที่นี่กับเรา','🏠 Stay here with us'),e:{karma:3}},{t:L('🚪 กลับไปเถอะ','🚪 Go home'),e:{karma:2}},{t:L('👑 ใช้สิ่งที่มีเปลี่ยนโลกนี้','👑 Use what you have to change this world'),e:{fame:4},fx:'w5dve',dv:i}]}[d.en||'open'];
 o.push({id:id(k,P+'c'),root:1,t:`${ic} ${L(`ตอนจบของ${n}`,`How ${n}'s story ends`)}`,x:`${endT}${d.ex?`<br><i>${E(d.ex)}</i>`:''}`,o:endO.map(x=>x.c3?Object.assign({},x,{chance:x.chance.concat([x.c3,x.c4])}):x)});
 return o}
const sh3=a=>a.slice().sort(()=>Math.random()-.5).slice(0,3);
const CALO={war:c=>[{t:L('🪖 ไปรบ','🪖 Go to war'),chance:[.55,{pw:.04,fame:6},{hp:-30}],grow:1,set:'w5_war_g'},{t:L('🏃 หนีเกณฑ์ทหาร','🏃 Dodge the draft'),e:{fame:-4},set:'w5_war_r'},{t:L('🛡️ อยู่ปกป้องหมู่บ้าน','🛡️ Stay and defend the village'),e:{karma:5,hp:-10}}].map(o=>Object.assign(o,o.chance?{chance:o.chance.concat([L('คุณกลับมาพร้อมเหรียญกับแผลเป็น เพื่อนร่วมกองครึ่งหนึ่งไม่ได้กลับ','You return with a medal and scars. Half your unit doesn\'t'),L('ขาคุณไม่เหมือนเดิมอีกเลย','Your leg was never the same')])}:{})),
 plague:c=>[{t:L('🩺 ช่วยพยาบาลคนป่วย','🩺 Nurse the sick'),chance:[.6,{karma:8,fame:3},{hp:-25,karma:6}]},{t:L('🚪 ปิดบ้านขังตัวเอง','🚪 Lock yourself in'),e:{hp:-3}},{t:L('🧳 หนีออกนอกเมือง','🧳 Flee the city'),e:{mp:-.15}}].map(o=>o.chance?Object.assign(o,{chance:o.chance.concat([L('คนที่คุณดูแลรอดเกินครึ่ง','More than half you nursed survived'),L('คุณติดไข้ไปด้วย รอดมาได้อย่างหวุดหวิด','You caught it too and barely lived')])}):o),
 famine:c=>[{t:L('🍚 แบ่งข้าวให้เพื่อนบ้าน','🍚 Share your rice'),e:{mp:-.2,karma:6}},{t:L('🔒 เก็บไว้ให้ครอบครัว','🔒 Keep it for family'),e:{karma:-2}},{t:L('💰 ขายข้าวราคาแพง','💰 Sell at famine prices'),e:{mp:.4,karma:-8}}],
 golden:c=>[{t:L('📈 ลงทุนทำการค้า','📈 Invest in trade'),chance:[.65,{mp:.5},{mp:-.2}]},{t:L('📚 เรียนต่อ','📚 Study'),e:{int:4}},{t:L('🎉 ใช้ชีวิตให้คุ้ม','🎉 Enjoy life'),e:{hp:8,cha:2}}].map(o=>o.chance?Object.assign(o,{chance:o.chance.concat([L('กำไรเท่าตัว','Profits doubled'),L('ขาดทุนเพราะเชื่อคนผิด','Lost it trusting the wrong partner')])}):o),
 fall:c=>[{t:L('🏳️ สวามิภักดิ์ราชวงศ์ใหม่','🏳️ Swear to the new dynasty'),e:{mp:.1,karma:-2}},{t:L('🕯️ ภักดีต่อราชวงศ์เก่า','🕯️ Stay loyal to the old'),e:{fame:4,hp:-8}},{t:L('🌫️ หายตัวไปจากเมือง','🌫️ Vanish from the city'),e:{int:2}}],
 disaster:c=>[{t:L('🧱 ขุดหาคนติดใต้ซาก','🧱 Dig for survivors'),chance:[.55,{karma:8,fame:4},{hp:-20}]},{t:L('🏃 พาครอบครัวหนี','🏃 Get your family out'),e:{hp:-4}}].map(o=>o.chance?Object.assign(o,{chance:o.chance.concat([L('คุณดึงเด็กสองคนออกมาได้ทั้งที่มือเลือดไหล','You pulled two children out with bleeding hands'),L('คุณขุดจนหมดแรง แต่เสียงใต้ซากเงียบไปก่อน','You dug until you collapsed, but the voice went quiet first')])}):o),
 miracle:c=>[{t:L('🙏 ไปดูกับตา','🙏 Go see it'),e:{karma:4,hp:10}},{t:L('🤨 ไม่เชื่อ','🤨 Don\'t believe it'),e:{int:2}}],
 none:c=>[{t:L('📜 จดจำไว้','📜 Remember it'),e:{int:1}}]};
// fx
const FX=window._evfx=window._evfx||{};
FX.w5v=(ctx,o)=>{if(S._w5)S._w5.votes[o.vi]=o.vs};
FX.w5dv=(ctx,o)=>{const s=S._w5;if(s){s.dvc=s.dvc||{};s.dvc[o.dv]=o.dc}};
// ผลต่อโลก: สิ่งที่ผู้มาเยือนนำมาเปลี่ยนยุค (ข้าว/งาน/โรค ในระบบเดิมของ pv5 อ่านจาก era)
FX.w5dve=(ctx,o)=>{const w=WX(),s=S._w5;if(!w||!s)return;const d=(w.dv||[])[o.dv];const B=d&&DVB[d.bk];if(B&&B[4]){s.era=B[4];S.edf=S.edf||{};S.edf['w5e_'+B[4]]=1;T_(()=>log(`🌀 ${L('โลกเปลี่ยนเข้าสู่','The world shifts into')} ${CK[B[4]][0]} <b>${L(CK[B[4]][1],CK[B[4]][2])}</b>`,'epic'))}
 if(d&&(d.bk==='magic'||d.bk==='tech')&&(w.law||[]).length&&Math.random()<.35){s.wt=Math.min(5,(s.wt|0)+1);s.wm=Math.max(s.wm|0,s.wt);T_(()=>log(`⚖️ ${L('ทางการเริ่มตามล่าคนที่ใช้ของจากมิติอื่น','The authorities start hunting users of otherworld goods')} · ${L('ค่าหัว','bounty')} ${'🗡️'.repeat(s.wt)}`,''))}};
FX.w5rb=()=>{const s=S._w5;if(s){s.wt=Math.min(5,(s.wt|0)+2);s.wm=Math.max(s.wm|0,s.wt)}};
// ข้ามไปมิติอื่น = จบชีวิตในโลกนี้แบบไม่ตาย
FX.w5go=(ctx,o)=>{const w=WX(),d=w&&(w.dv||[])[o.dv];setTimeout(()=>T_(()=>{if(!S||!S.alive)return;S.deathCause=L(`ก้าวข้ามไป${d&&d.fr?d.fr:'มิติอื่น'} และไม่มีใครในโลกนี้ได้เห็นอีกเลย`,`stepped through to ${d&&d.fr?d.fr:'another world'} and was never seen here again`);S.hp=0;checkDeath()}),900)};
FX.w5pet=(ctx,o)=>{if(S._w5){S._w5.pet=o.pi;S._w5.py=S.age|0;S._w5.pb=1}};
FX.w5home=()=>{const w=WX(),s=S._w5;if(!w||!s)return;const nx=s.home+1;if(nx>=(w.home||[]).length){T_(()=>log(L('🏠 บ้านคุณดีที่สุดแล้ว','🏠 Your home is already the best'),'sum'));return}const cost=[.25,.35,.45,.55][nx]||.5;const h=w.home[nx];T_(()=>log(`🏠 ${L('ย้ายเข้า','Moved into')} <b>${E(h.ic||'🏠')} ${E(h.n)}</b>${eff({mp:-cost})}`,'epic'));s.home=nx};
FX.w5job=(ctx,o)=>{const w=WX(),s=S._w5;if(!w||!s)return;s.job=o.ji;s.jl=0;s.jy=S.age|0;S.edf=S.edf||{};S.edf.w5job=1;const j=w.job[o.ji];T_(()=>log(`💼 ${L('เริ่มงาน','Started work as')} <b>${E(j.ic||'💼')} ${E(j.n)}</b>`,'epic'))};
function chapter(a,first){const w=WX(),s=S._w5,k=K();if(!w||!s)return;let C=(w.chap||[]).map((c,i)=>[c,i]);if(first){const past=C.filter(([c])=>(c.a|0)<=a).sort((x,y)=>y[0].a-x[0].a);C=past.slice(0,1);C.forEach(([c,i])=>(w.chap||[]).forEach((z,j)=>{if((z.a|0)<=(c.a|0))s.ly['c'+j]=1}))}else C=C.filter(([c])=>(c.a|0)===(a|0));C.forEach(([c,i])=>{if(s.ly['c'+i]&&!first)return;s.ly['c'+i]=1;
 T_(()=>log(`🎬 <b>${E(c.t||L('บทใหม่','A new chapter'))}</b>${c.x?`<br><i>${E(c.x)}</i>`:''}`,'myth'));
 if(w.cp)setTimeout(()=>T_(()=>{if(!S||!S.alive)return;saveGame();const d=LS.get(slotKey(S.slot||1),null);if(d){LS.set('murim_w5cp_'+k.c,{a:S.age|0,t:c.t||'',d});s.cp=i}}),1500)})}
// ---------- ทุกปี
H.on('year','pv5',()=>{const k=K(),w=WX(),s=S&&S._w5;if(!k||!w||!s)return;const a=S.age|0,yr=Y();
 chapter(a);
 // 📅 ปฏิทิน (เข้าคิวตรงปีของโลก)
 (w.cal||[]).forEach((c,i)=>{if((c.y|0)===yr&&!s.ly['y'+i]){s.ly['y'+i]=1;s.era=c.k;S.edf=S.edf||{};S.edf['w5e_'+c.k]=1;S.edq=S.edq||[];S.edq.unshift({id:id(k,'cal'+i),at:a,ctx:{pa:a}})}});
 // 🌀 ผู้มาเยือนที่ผู้สร้างตั้งปีของโลกไว้
 (w.dv||[]).forEach((d,i)=>{if(d.ty!=='me'&&(d.y|0)>0&&(d.y|0)===yr&&!s.ly['d'+i]){s.ly['d'+i]=1;S.edq=S.edq||[];S.edq.unshift({id:id(k,'dv'+i+'a'),at:a,ctx:{pa:a}})}});
 // 🍂 ฤดู
 const ss=w.ssn||[];if(ss.length){const tot=ss.reduce((t,q)=>t+Math.max(1,q.y|0),0);let m=yr%tot,ix=0;for(let i=0;i<ss.length;i++){const l=Math.max(1,ss[i].y|0);if(m<l){ix=i;break}m-=l}
  if(s.ssn!==ix){s.ssn=ix;const q=ss[ix],SKq=SK[q.k]||SK.rain;T_(()=>log(`${E(q.ic||SKq[0])} ${L('ฤดู','Season')}: <b>${E(q.n||L(SKq[1],SKq[2]))}</b>${eff(SKq[3])}`,'sum'))}else if(SK[ss[ix].k]&&Math.random()<.3)T_(()=>{const x=eff(SK[ss[ix].k][3]);if(x)log(`${E(ss[ix].ic||'')} ${E(ss[ix].n)}${x}`,'sum')})}
 // 💼 งาน: รายได้ · เลื่อนขั้น · ตกงาน · เกษียณ
 if(s.job>=0&&w.job[s.job]){const j=w.job[s.job],pay=(j.pay|0)||1,mul=s.era==='famine'||s.era==='war'?.6:s.era==='golden'?1.5:1;
  T_(()=>{const x=eff({mp:+(.02*pay*mul*(1+s.jl*.4)).toFixed(3)});if(Math.random()<.25)log(`${E(j.ic||'💼')} ${E(j.n)}${s.jl?' · '+L('ขั้น','rank')+' '+(s.jl+1):''}${x}`,'sum')});
  if(Math.random()<.07&&s.jl<3){s.jl++;T_(()=>log(`📈 ${L('เลื่อนขั้นเป็นระดับ','Promoted to rank')} ${s.jl+1} — ${E(j.n)}${eff({fame:2})}`,'epic'))}
  else if(Math.random()<(s.wt>0?.12:.03)){T_(()=>log(`📉 ${L('ตกงาน','Laid off')} — ${E(j.n)}${s.wt>0?' · '+L('มีคนรู้ว่าคุณมีค่าหัว','someone learned of your bounty'):''}`,''));s.jw=(s.jw|0)+(a-s.jy);s.job=-1;S.edf.w5job=0}
  else if(a>=62){T_(()=>log(`🎉 ${L('เกษียณจากงาน','Retired from')} ${E(j.n)} ${L('หลังทำมา','after')} ${a-s.jy} ${L('ปี','years')}${eff({hp:5})}`,'epic'));s.jw=(s.jw|0)+(a-s.jy);s.job=-1}}
 // 🦠 โรค
 const D=w.dis||[];if(D.length&&!s.dz&&Math.random()<(s.era==='plague'?.12:.03)/(1+Math.max(0,s.home)*.4)){const d=rp(D);s.dz=1;
  setTimeout(()=>T_(()=>{if(!S||!S.alive||choice._cur||modalOpen){s.dz=0;return}const o=[{t:`🧳 ${L('ออกตามหา','Seek out')} ${E(d.cure||L('ยาแก้','a cure'))}`,_rzx:1,f(){s.dz=0;const ok=Math.random()<.6;log(ok?`🌿 ${L('เจอ','Found')} ${E(d.cure||'')} — ${L('หายแล้ว','cured')}${eff({mp:-.15,int:1})}`:`🌫️ ${L('หาไม่เจอ อาการทรุดลง','Couldn\'t find it, getting worse')}${eff({mp:-.1,hp:-15})}`,ok?'epic':'')}},
   {t:`🛏️ ${L('นอนพักรอหาย','Rest it out')}`,_rzx:1,f(){s.dz=0;log(`${E(d.ic||'🦠')} ${E(d.n)}${eff({hp:-Math.round(12/(1+Math.max(0,s.home)*.5))})}`,'')}}];o._rz=1;choice(`${E(d.ic||'🦠')} ${E(d.n)}`,`${E(d.d||'')} ${L('อาการเริ่มตั้งแต่เมื่อคืน','It started last night')}`,o)}),1800)}
 // 🐾 สัตว์คู่ใจ: ผูกพันขึ้น แล้ววันหนึ่งก็จากไป
 if(s.pet>=0&&w.pet[s.pet]){const p=w.pet[s.pet];s.pb++;if(s.pb%4===0)T_(()=>log(`${E(p.ic||'🐾')} ${E(p.n)} ${pk3()}${eff({hp:2})}`,'sum'));
  if(a-s.py>=12&&Math.random()<.15){s.pyd=(s.pyd|0)+(a-s.py);T_(()=>log(`🕯️ ${E(p.ic||'🐾')} <b>${E(p.n)}</b> ${L(`จากไปอย่างสงบใต้ต้นไม้ที่ชอบนอน หลังอยู่ด้วยกัน ${a-s.py} ปี`,`passed peacefully under its favourite tree after ${a-s.py} years together`)}${eff({hp:-5})}`,'myth'));s.pet=-1;S.edf.w5pet=0}}
 // 🏠 บ้านช่วยฟื้นตัว
 if(s.home>=0&&S.hp<S.maxHp&&Math.random()<.3)T_(()=>{S.hp=Math.min(S.maxHp,S.hp+2+s.home*2)});
 // ⚖️ ค่าหัว: ทหารตามมา · ค่อยๆ ลดลง
 if(s.wt>0){if(Math.random()<Math.min(.6,.18*s.wt))law();else if(Math.random()<.2)s.wt--}
 // 🪜 ขั้นพลังของโลก
 const TR=w.tier||[];if(TR.length){const ri=T_(()=>realmIdx())|0,ti=Math.min(TR.length-1,Math.max(0,ri));if(ti>s.tr){if(s.tr>=0&&w.tt&&window._mg2H){const pt=s.tr;s.tr=ti;setTimeout(()=>T_(()=>_mg2H.play('strike',{title:`🪜 ${L('ด่านทดสอบ','Trial')}: ${E(TR[ti].n)}`},(sc,sk)=>{if(!sk&&sc>=.5)log(`🪜 ${L('ผ่านด่าน ขึ้นเป็น','Passed — you are now')} <b>${E(TR[ti].n)}</b>${eff({fame:3})}`,'myth');else{s.tr=pt;log(`🪜 ${L('ตกด่านทดสอบ ยังเป็น','Failed the trial — still')} ${E(TR[pt].n)}${eff({pw:-.03})}`,'')}})),1200)}
   else{s.tr=ti;if(ti>0||a>(K().x.sa|0))T_(()=>log(`🪜 ${L('ขั้นของคุณในโลกนี้','Your tier in this world')}: <b>${E(TR[ti].n)}</b>`,'epic'))}}}
 // ✉️ จดหมายตามอายุ
 (w.let||[]).forEach((q,i)=>{if((q.a|0)===a&&!s.ly['l'+i]){s.ly['l'+i]=1;T_(()=>log(`✉️ <b>${L('จดหมายจากผู้สร้างโลก','A letter from the world\'s creator')}</b><br>“${E(q.t)}”`,'myth'))}});
 // 📰 ข่าวลือจากผู้เล่นจริง
 if((s.rm||[]).length&&Math.random()<.12){const r=s.rm.shift();T_(()=>log(`📰 ${L('ข่าวลือ','Rumour')}: ${L(`เคยมีคนชื่อ <b>${E(r.n)}</b> มีชีวิตอยู่ในโลกนี้ จากไปตอนอายุ ${r.a|0}`,`someone called <b>${E(r.n)}</b> once lived here and died at ${r.a|0}`)}${r.e?` — ${E(r.e)}`:''}`,'sum'))}
});
const pk3=()=>rp(L(['นอนหนุนตักคุณทั้งบ่าย','คาบของแปลกมาให้อีกแล้ว','วิ่งนำทางกลับบ้านตอนคุณหลง','เห่า/ร้องใส่คนแปลกหน้าที่ไม่น่าไว้ใจ'],['naps on your lap all afternoon','brings you something strange again','leads you home when you\'re lost','growls at a stranger you shouldn\'t trust']));
// ---------- ⚖️ ผิดกฎ
H.on('picked','pv5',({title,opt})=>{const k=K(),w=WX(),s=S&&S._w5;if(!k||!w||!s||!opt||opt._rzx)return;const t=String(opt.t||'').replace(/<[^>]+>/g,'')+' '+String(opt.s||'');
 if(/ฆ่า|kill|สังหาร/i.test(t))s.kill++;
 (w.law||[]).forEach((q,i)=>{const kw=String(q.kw||'').split(/[,،\s]+/).map(x=>x.trim()).filter(x=>x.length>=2);if(!kw.length)return;if(kw.some(x=>t.includes(x))){s.wt=Math.min(5,s.wt+(q.p==='hunt'?2:1));s.wm=Math.max(s.wm,s.wt);s.law++;s.lw=i;T_(()=>log(`⚖️ ${L('ผิดกฎ','Law broken')}: <b>${E(q.ic||'⚖️')} ${E(q.n)}</b> · ${L('ค่าหัว','bounty')} ${'🗡️'.repeat(s.wt)}`,''))}})});
function law(){const w=WX(),s=S._w5;const q=(w.law||[])[s.lw|0]||{n:L('กฎของเมือง','city law'),p:'fine'};
 setTimeout(()=>T_(()=>{if(!S||!S.alive||choice._cur||modalOpen)return;const o=[
  {t:`💸 ${L('จ่ายค่าปรับ','Pay the fine')}`,_rzx:1,f(){s.wt=Math.max(0,s.wt-2);log(`⚖️ ${L('จ่ายแล้ว ค่าหัวลดลง','Paid — bounty lowered')}${eff({mp:-.08*s.wt-.1})}`,'')}},
  {t:`🏃 ${L('หนีออกนอกเมือง','Flee the city')}`,_rzx:1,f(){if(Math.random()<.6){log(`🏃 ${L('หนีพ้น แต่ต้องทิ้งของไว้เบื้องหลัง','Escaped, leaving things behind')}${eff({mp:-.1,fame:-2})}`,'')}else{s.wt++;log(`⛓️ ${L('ถูกจับได้ที่ประตูเมือง','Caught at the gate')}${eff({hp:-15,fame:-4})}`,'')}}},
  {t:`⚔️ ${L('สู้','Fight')}`,_rzx:1,f(){if(Math.random()<.45){s.wt=Math.min(5,s.wt+1);s.kill++;log(`⚔️ ${L('ทหารล้ม ค่าหัวขึ้นอีก','The guards fall — your bounty climbs')}${eff({fame:3,karma:-4})}`,'')}else{log(`⛓️ ${q.p==='jail'||q.p==='hunt'?L('ถูกจับเข้าคุก','Thrown in jail'):L('ถูกจับ','Arrested')}${eff({hp:-20,mp:-.15})}`,'');s.wt=0;if(s.job>=0){s.job=-1;S.edf.w5job=0;log(`📉 ${L('ตกงานเพราะติดคุก','Lost your job to the jail time')}`,'')}}}}];o._rz=1;
  choice(`${q.p==='hunt'?'🗡️':'⚖️'} ${L('ทหารมาถึงประตูบ้าน','The guards are at your door')}`,`${L('ข้อหา','Charge')}: <b>${E(q.n)}</b> · ${L('ค่าหัว','bounty')} ${'🗡️'.repeat(Math.max(1,s.wt))}`,o)}),1500)}
// ---------- ตอนจบ: ส่งผลรวม · ข่าวลือ · ความสำเร็จ · จดหมาย · จุดเซฟต้นบท
H.on('death','pv5',()=>{const k=T_(()=>S&&S.pvK),w=k&&k.x&&k.x.w5,s=S&&S._w5;if(!k||!w||!s)return;const a=S.age|0;
 const v={};Object.entries(s.votes||{}).forEach(([i,x])=>v['v'+i+'_'+x]=1);Object.entries(s.dvc||{}).forEach(([i,x])=>v['d'+i+'_'+x]=1);if(Object.keys(v).length)api2('tally',{c:k.c,v});
 api2('rumor',{c:k.c,n:String(S.name||'').slice(0,20),a,e:String(S.cause||'').replace(/<[^>]+>/g,'').slice(0,40)});
 const A=T_(()=>LS.get('murim_w5a_'+k.c,{}))||{},got=[];const jw=(s.jw|0)+(s.job>=0?a-s.jy:0),pw=(s.pyd|0)+(s.pet>=0?a-s.py:0);
 (w.ach||[]).forEach((q,i)=>{const V=q.v|0;const ok={age:a>=V,nokill:!s.kill&&a>=V,karma:(S.karma|0)>=V,dark:(S.karma|0)<V,fame:(S.fame|0)>=V,tier:s.tr+1>=V,job:jw>=V,law:!s.law,wanted:s.wm>=V,pet:pw>=V,home:s.home+1>=V}[q.k];if(ok&&!A[i]){A[i]=1;got.push(q)}});
 T_(()=>LS.set('murim_w5a_'+k.c,A));if(got.length)T_(()=>addFeed('ev',`🏆 ${L('ความสำเร็จของโลกนี้','World achievements')}: ${got.map(q=>`${E(q.ic||'🏆')} <b>${E(q.n)}</b>`).join(' · ')}`,'myth'));
 const all=(w.ach||[]).length&&(w.ach||[]).every((q,i)=>A[i]);(w.let||[]).forEach(q=>{if((q.a|0)===-1||((q.a|0)===-2&&all))T_(()=>addFeed('ev',`✉️ <b>${L('จดหมายจากผู้สร้างโลก','A letter from the world\'s creator')}</b><br>“${E(q.t)}”`,'myth'))});
 if(w.cp&&s.cp!=null){const cp=T_(()=>LS.get('murim_w5cp_'+k.c,null));if(cp&&cp.d){let n=0;const iv=setInterval(()=>{const e=document.getElementById('end');if(++n>30||!e){if(n>30)clearInterval(iv);return}if(e.querySelector('.w5End'))return clearInterval(iv);clearInterval(iv);
  e.insertAdjacentHTML('afterbegin',`<div class="w5End"><button class="gbtn" onclick="_pv5.cpGo('${E(k.c)}')">🎬 ${L('เริ่มใหม่จากต้นบท','Restart from chapter')}「${E(cp.t)}」 · ${L('อายุ','age')} ${cp.a}</button></div>`)},500)}}});
function cpGo(c){const cp=T_(()=>LS.get('murim_w5cp_'+c,null));if(!cp||!cp.d)return;T_(()=>{const n=freeSlot();LS.set(slotKey(n),cp.d);closeM();loadGame(n)})}

const css=document.createElement('style');css.textContent=`.pvW .w5Box{margin:12px 0;padding:10px;border-radius:12px;background:#ffffff06;border:1px solid #ffffff14}.pvW .w5It{border-left:2px solid #ffd76a44;padding-left:8px;margin:6px 0}
.pvW .w5R{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.pvW .w5R>input,.pvW .w5R>select,.pvW .w5R>textarea,.pvW .w5W{flex:1 1 140px;min-width:0;min-height:36px;box-sizing:border-box;padding:6px 8px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit;font-size:13px}.pvW .w5W{width:100%;margin:4px 0}
.pvW .w5R>textarea{flex-basis:100%}.pvW .w5R select option{background:#1c1a28}.pvW .w5Ic{flex:0 0 46px!important;width:46px;text-align:center;min-height:36px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit}
.pvW .w5N{display:flex;align-items:center;gap:4px;font-size:12px;opacity:.9}.pvW .w5N input{width:72px;min-height:36px;padding:4px 6px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit}
.pvW .w5X{flex:none;width:36px;height:36px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;cursor:pointer}.pvW .w5Ck{display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:8px}
.pvW .w5Sim{margin-top:8px;font-size:13px;line-height:1.55}.pvW .w5V{margin:10px 0}.pvW .w5En{padding:8px;border-radius:10px;background:#ffffff0a;margin-bottom:6px}
.pvW .w5Ach{display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border-radius:10px;background:#ffffff0a;opacity:.55}.pvW .w5Ach.on{opacity:1;background:#ffd76a22}
.pvW .w5RvI{font-size:13px;margin:6px 0;padding:6px 8px;border-radius:10px;background:#ffffff08}.pvW .w5Re{font-size:12.5px;opacity:.85;margin-top:4px}
#end .w5End{margin:8px 0}#end .w5End .gbtn{width:100%}`;document.head.appendChild(css);
window._pv5={sec,ls,by,top,en,fill,sim,tag,rv,re,card,cpGo,SCH,CK};
try{wReady('pv5')}catch(e){}
})();
