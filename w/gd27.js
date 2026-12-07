// ============================================================
// /w/gd27.js 📚 คู่มือ + 📖 สารานุกรม ของชุดอัปเดต ธ.ค. 2026 (BLOCK 353 · ข้อมูลล้วน + H.on ปลดล็อก)
//  คู่มือ: เติมการ์ดลง SYS_GUIDE (หมวดตาม GD_SEC) มีภาษาอังกฤษ te/de ทุกการ์ด · ปุ่ม "เปิดดู" ใช้ชื่อฟังก์ชันใน window
//  สารานุกรม: เติมหมวดใน cxCats (ไม่ใช่ฟังก์ชันกลาง) · ปลดล็อกด้วย cdxAdd ทุกปี/ตอนตาย (H year/death)
//   bwmut กลายพันธุ์ป่า (S._bw.tr) · bwsea ฤดูในป่า (S._bw.se) · mybody กายพิเศษ (S._bdy ตื่นแล้ว) · mywill ปณิธาน (S._wl.p)
//   bfly ผีเสื้อกระพือปีก (S.edcd[bf_*]) · fcard ไพ่ชะตาวัยเด็ก (S.edf.fc_*)
// ============================================================
try{(()=>{if(window._gd27)return;window._gd27=1;
const en=()=>typeof LANG!=='undefined'&&LANG==='en';
// ทางเข้าที่ไม่ได้เป็นฟังก์ชันเดี่ยวใน window
window.gdIdl=()=>{try{window._idl.hub('home')}catch(e){}};
window.gdMkt=()=>{try{window._mkt.open('mk')}catch(e){}};
window.gdNow=()=>{try{window._now.open()}catch(e){}};
window.gdExtra=()=>{try{window._now.extra()}catch(e){}};

// ---------------------------------------------------------------- 📚 คู่มือ
const G=[
 {s:'base',ic:'🌟',t:'ระบบเสริม (หน้าแรก)',go:'gdExtra',
  d:'หน้าแรก → <b>🌟 ระบบเสริม</b> รวมทุกระบบนอกชีวิตไว้ที่เดียว: 🗓️ ฤดูกาล · 🏡 บ้านตระกูล · 📅 ปฏิทินกิจกรรม · 🌳 ต้นตระกูล · 🏮 ตลาดยุทธภพ · ⚙️ ตั้งค่าฉาก',
  te:'Extras (title screen)',de:'Title → <b>🌟 Extras</b> gathers every out-of-life system: 🗓️ Season · 🏡 Family Home · 📅 Event Calendar · 🌳 Family Tree · 🏮 Market · ⚙️ Scene settings'},
 {s:'base',ic:'📌',t:'รอคุณอยู่ · ปลดล็อกใหม่',go:'waitOpen',life:1,
  d:'ชิป <b>📌</b> ข้างชื่อตัวละครนับสิ่งที่ค้าง (เรื่องรอตอบ เกมหยุด ประตูนรกถัดไป เควสใกล้หมดเวลา) แตะแล้วมีปุ่มพาไปทำ · ปุ่มในเมนูที่เพิ่งปลดล็อกกลางชีวิตจะมีป้าย <b>ใหม่</b> จนกว่าจะกดเข้า',
  te:'Waiting for you · New unlocks',de:'The <b>📌</b> chip by your name counts pending things (unanswered events, paused game, next Hell gate, quests about to expire); tap for shortcuts · Menu buttons unlocked mid-life get a <b>NEW</b> tag until opened'},
 {s:'base',ic:'🧰',t:'ความสะดวก: ป้ายชาติก่อน · ค่าบนแถบ · เก็บบรรทัด',
  d:'🏷️ เหตุการณ์ที่เคยเจอ จะมีป้ายใต้ตัวเลือก "ชาติก่อน: เลือกข้อนี้ → ผล" (จำในเครื่องนี้) · 📌 เลือก 2 ค่า (พลัง เงิน กรรม ชื่อเสียง พลังชีวิต) วางบนแถบบน · ⭐ <b>กดค้างบรรทัด</b>ในบันทึกเพื่อเก็บฉากที่ชอบ ไปโผล่ในเครดิตตอนจบ · หน้าจบชีวิตรวมปุ่มแชร์เป็นปุ่มเดียว · กลับมาเล่นจะมีป้ายสรุปสิ่งที่ค้าง',
  te:'Quality of life: past-life tags · top-bar stats · saved lines',de:'🏷️ Events you met before show "Last life: picked this → result" under the option (stored on this device) · 📌 pin 2 stats (power, money, karma, fame, HP) to the top bar · ⭐ <b>long-press a log line</b> to keep it; it shows up in the end credits · the end screen merges all share buttons into one · returning players get a summary of what is pending'},
 {s:'base',ic:'🦸',t:'ตัวเอกของโลก (สร้างโลก)',
  d:'ในการสร้างโลกโหมดละเอียด แท็บ 🦸 ตัวเอก: ตั้งชื่อ ฉายา คำพูดติดปาก นิสัย หน้าตาและชุด · เขียนประวัติก่อนเล่นได้ 6 ข้อ ให้ผู้เล่นเลือกทางแยกในอดีตได้ และผลติดตัวจริง (กำพร้า แผลเก่า มรดก โรค ฯลฯ) · ข้อที่อายุมากกว่าอายุเริ่มจะเกิดจริงตอนถึงอายุนั้น · คนสำคัญ 3 คน แต่ละคนมีเรื่องของตัวเองระหว่างชีวิต · เลือกได้ว่าจะล็อกทุกอย่าง ล็อกแค่ประวัติ หรือให้ผู้เล่นเลือกรับ · อายุเริ่มได้ถึง 80',
  te:'World protagonist (World Builder)',de:'In advanced World Builder, the 🦸 tab: set name, epithet, catchphrase, personality, look and outfit · write up to 6 backstory events, with forks the player chooses and real lasting effects (orphaned, old wound, inheritance, illness…) · entries later than the start age happen in play at that age · up to 3 key people, each with their own story arc · lock everything, lock only the backstory, or let players choose · start age up to 80'},
 {s:'base',ic:'🩸',t:'ชีวิตดิบ: ผลย้อนกลับ · นิสัย · ต่อรอง · ฉุกเฉิน',
  d:'🔁 ตัวเลือกใจดี/ใจร้ายที่คุณเลือกไว้ อาจย้อนกลับมาหาอีก 6–25 ปีให้หลัง พร้อมบอกว่ามาจากเรื่องไหน · 🧰 ถ้าเลือกทางรักษา/เจรจา/แอบบ่อย เรื่องที่เข้ากันจะมีข้อพิเศษให้ · 🤝 บางเรื่องขอต่อรองหาทางกลางได้ (พลาด = เสียหน้าแล้วเลือกใหม่) · 🔍 บางเรื่องจ่ายนิดหน่อยเพื่อถามคนแถวนั้นก่อน จะเห็นลางและโอกาสสำเร็จ · ⏳ เรื่องฉุกเฉินจับเวลา ลังเลเกินเวลา = เรื่องตัดสินแทน (กด "ปิดจับเวลา" ในแถบได้) · 🧬 เลือกแนวเดิมบ่อยจนติดนิสัย ข้อที่สวนนิสัยจะมีป้าย 😣 ฝืนนิสัย · 🔗 ตอนจบชีวิตสรุปเรื่องที่ย้อนกลับมาหา · มีเส้นเรื่องใหม่ เช่น ดูแลแม่ที่หลงลืม ลูกเลี้ยง เลิกเหล้า ลายแทงครึ่งแผ่น ศิษย์ทรยศ แผ่นดินแตก พร้อมมินิเกม 5 แบบ',
  te:'Raw life: echoes · habits · bargaining · emergencies',de:'🔁 Kind or cruel choices may come back 6–25 years later, naming the original event · 🧰 Choose healing/talking/stealth often and matching events get a special option · 🤝 Some events let you negotiate a middle path (fail = lose face and choose again) · 🔍 Pay a little to ask around first and see the omens and odds · ⏳ Emergencies are timed: hesitate too long and the moment chooses for you (tap "Turn off timer" on the bar) · 🧬 Repeating a style forms a habit; options against it are marked 😣 · 🔗 Your life\'s threads are summarized at the end · New arcs: caring for a parent with dementia, a stepchild, quitting drinking, half a treasure map, a traitorous disciple, civil war, with 5 minigames'},
 {s:'base',ic:'🕰️',t:'เหตุการณ์ตามเวลาจริง · หิมะปีใหม่',
  d:'บางเหตุการณ์เกิดเฉพาะตามเวลาจริงของเครื่องคุณ: ตี 1–5 · ตี 5–7 · คืนจันทร์เต็มดวง · คืนเดือนดับ · ศุกร์ 13 · เสาร์-อาทิตย์ · ช่วง <b>17 ธ.ค.–5 ม.ค.</b> มีหิมะกับพลุเล็กบนจอ (ปิดได้ในเมนู) และเรื่องลับปีใหม่ เลือกครบได้กรอบจำกัดเวลา 🧨',
  te:'Real-time events · New Year snow',de:'Some events only happen at your device\'s real time: 1–5 AM · 5–7 AM · full moon · new moon · Friday the 13th · weekends · From <b>Dec 17 – Jan 5</b> there is snow and small fireworks on screen (toggle in the menu) plus secret New Year events that award a limited 🧨 frame'},
 {s:'base',ic:'🦋',t:'ผีเสื้อกระพือปีก',
  d:'เรื่องเล็กตอนเด็ก (อายุ 4–12) เช่น แบ่งข้าวเด็กขอทาน ช่วยลูกหมา แจกันแตก จะ<b>ย้อนกลับมาตอนโต</b> (14–35 ปี) พร้อมบอกว่า "เพราะเมื่อ N ปีก่อน คุณเลือก…" ผลดีหรือร้ายขึ้นกับที่เลือกไว้ · เก็บครบใน 📖 สารานุกรม',
  te:'Butterfly effect',de:'Small childhood moments (age 4–12), like sharing rice with a beggar child, saving a puppy or a broken vase, <b>come back when you are grown</b> (14–35) with "because N years ago you chose…" · good or bad depends on your choice · collect them in the 📖 Codex'},
 {s:'base',ic:'🎴',t:'ไพ่ชะตาวัยเด็ก',
  d:'อายุ 6–10 หญิงชราตาบอดให้จั่วไพ่ 3 ใบ เลือก 1 ใบ (ทั้งหมด 9 ใบ เช่น ผู้ถูกตามล่า จดหมายจากอนาคต เงาสะท้อน) ใบที่เลือกจะเปิด<b>เส้นเรื่อง 2 ตอน</b>ตอนวัยรุ่น/ผู้ใหญ่ · ยุทธภพ โลกเซียน ยุคปัจจุบัน วิญญาณยุทธ์',
  te:'Childhood fate cards',de:'At age 6–10 a blind old woman lets you draw 3 cards and keep 1 (9 in total, e.g. The Hunted, Letter from the Future, The Reflection); your card opens a <b>2-part storyline</b> later in life · Martial, Immortal, Modern and Soul worlds'},
 {s:'base',ic:'📖',t:'นิยายพัง (ลับ)',
  d:'ราว 1 ใน 70 ชีวิต นิยายของคุณจะ<b>เริ่มพัง</b>: ตัวหนังสือเพี้ยน ตัวละครพูดถึงชื่อชีวิตก่อนของคุณ · เล่นผ่านไปจะได้กรอบ 📖 ลับ · การันตีภายใน 110 ชีวิต',
  te:'The broken novel (secret)',de:'About 1 in 70 lives your novel <b>starts to break</b>: garbled text, characters naming your previous life · see it through for a secret 📖 frame · guaranteed within 110 lives'},
 {s:'base',ic:'📅',t:'วันนี้ทำอะไรดี',go:'tdOpen',
  d:'รวมสิ่งที่ทำได้วันนี้: ภารกิจสัปดาห์ บ้านตระกูล คณะเดินทาง ทัวร์มินิเกม ต้นไม้ชะตา · ปุ่ม <b>⚡ รับทั้งหมด</b> เก็บรางวัลที่พร้อมทีเดียว',
  te:'What to do today',de:'Everything available today: weekly missions, family home, travelers, minigame tournament, fate tree · <b>⚡ Claim all</b> collects every ready reward at once'},
 {s:'life',ic:'🏡',t:'บ้านตระกูลข้ามชาติ · ชีวิตเดินเอง',go:'gdIdl',
  d:'<b>⏳ เวลาสะสม</b>: ปิดเกมไว้ทุก 10 นาทีจริง = 1 ปี (สูงสุด 48 ปี) กลับมากด "เดินชีวิตต่อ" แล้วได้ 📜 จดหมายจากชีวิตคุณ · ตัวเลือกสำคัญยังหยุดรอ · <b>🏡 บ้าน 6 ห้อง</b> ผลิต 🪙 ทุกชั่วโมง ให้พรทุกชาติ · <b>🌳 ต้นไม้ชะตา</b> 10 กิ่ง ปลูกด้วย 🌰 จากการจบชีวิต · <b>🧭 ส่งคนเดินทาง</b> 30 นาที–8 ชม. · 📔 ไดอารี่ทุก 10 ปี · 📺 โหมดนอนดู · 👥 ช่วยงานบ้านเพื่อนวันละครั้ง',
  te:'Family Home · Idle life',de:'<b>⏳ Stored time</b>: every 10 real minutes away = 1 year (max 48); press "Continue life" to play it out and get a 📜 letter from your life · important choices still wait for you · <b>🏡 6-room home</b> makes 🪙 hourly and blesses every new life · <b>🌳 Fate Tree</b> 10 branches grown with 🌰 from finished lives · <b>🧭 Travelers</b> 30 min–8 h · 📔 diary every 10 years · 📺 watch mode · 👥 help a friend\'s home once a day'},
 {s:'col',ic:'🌳',t:'ต้นตระกูลข้ามชาติ',go:'treeOpen',
  d:'ทุกชีวิตที่จบเป็นผลบนต้นไม้ ชีวิตแรกอยู่ราก ล่าสุดอยู่ยอด · ผลใหญ่ = อายุยืน · ไอคอนตามโลก · ลูกหลานที่สืบทอดต่อกันด้วยกิ่งสีเดียวกัน · แตะผลเพื่อดูการ์ดและอ่านชีวิตนั้น',
  te:'Family tree across lives',de:'Every finished life is a fruit on the tree, first life at the roots, latest at the top · bigger fruit = longer life · icon = world · heirs are linked by same-colored branches · tap a fruit to read that life'},
 {s:'col',ic:'🃏',t:'อัลบั้มการ์ดชีวิต',go:'nxAlbum',
  d:'ทุกชีวิตที่จบได้การ์ด 1 ใบ ระดับ <b>ธรรมดา · หายาก · ตำนาน · ลับ</b> (เทียบกับชีวิตอื่นของคุณเอง) เก็บได้ 200 ใบ แชร์เป็นรูปได้ · หน้าจบมีช่องเขียน <b>🪦 คำจารึกบนหลุม</b> ผู้เล่นคนอื่นอาจเดินผ่านหลุมของคุณในนิยายของเขา',
  te:'Life card album',de:'Each finished life becomes a card: <b>Common · Rare · Legendary · Secret</b> (ranked against your own lives), up to 200, shareable as an image · the end screen lets you write a <b>🪦 tomb epitaph</b> that other players may find in their own stories'},
 {s:'col',ic:'🦄',t:'ทางที่แทบไม่มีใครเดิน',
  d:'โพล 🌐 หลังเลือกแสดงทุกตัวเลือกเป็นแถบ % · ถ้าคุณเลือกทางที่คนเลือก <b>≤8%</b> ครบ 10 ครั้ง ได้กรอบ 🦄 หายาก',
  te:'The road few take',de:'The 🌐 poll after a choice shows a % bar for every option · pick an option chosen by <b>≤8%</b> of players 10 times to earn the rare 🦄 frame'},
 {s:'net',ic:'⚔️',t:'ท้าเพื่อนเกิดดวงเดียวกัน',go:'grMine',
  d:'จบชีวิตแล้วกด <b>⚔️ ท้าเพื่อน</b> ได้ลิงก์ เพื่อนเปิดแล้วจะเกิดด้วยดวงและชื่อเดียวกับคุณเป๊ะ (สุ่มใหม่ไม่ได้) จบชีวิตแล้วเทียบผลกัน มีอันดับคนรับคำท้า · ยุทธภพ โลกเซียน และโหมดท้าทาย · ดูคำท้าของคุณใน ☰',
  te:'Challenge a friend (same fate)',de:'After a life ends tap <b>⚔️ Challenge</b> for a link; your friend is born with exactly your fate roll and name (no rerolls), then results are compared on a leaderboard · Martial, Immortal and challenge modes · see your challenges in ☰'},
 {s:'net',ic:'🗓️',t:'ฤดูกาล · ภารกิจสัปดาห์ · เป้าร่วม',go:'ssnOpen',
  d:'<b>ภารกิจสัปดาห์</b> 5 ข้อ ทุกคนได้ชุดเดียวกัน เปลี่ยนทุกวันจันทร์ · <b>ฤดูกาล 28 วัน</b> 30 ขั้น รางวัลสุ่มเกิดเพิ่มและฉายาฤดูกาล · <b>เป้าร่วม</b> ทุกคนที่จบชีวิตในสัปดาห์นับรวมกัน ถึงขั้นไหนทุกคนรับได้',
  te:'Season · Weekly missions · Shared goal',de:'<b>Weekly missions</b>: 5, the same for everyone, reset every Monday · <b>28-day season</b> with 30 tiers (extra rerolls, season titles) · <b>Shared goal</b>: every finished life this week counts toward server-wide rewards'},
 {s:'net',ic:'📅',t:'ปฏิทินกิจกรรม · ทัวร์มินิเกมรายวัน',go:'calOpen',
  d:'โบนัสตามวัน (เวลาไทย): เสาร์-อาทิตย์ 🌰×2 · จันทร์ XP ฤดูกาล ×1.5 · อังคาร เดินทางเร็วขึ้น · พุธ 🪙×1.5 · พฤหัส ทัวร์ 4 รอบ · ศุกร์เย็น ของจากเดินทาง ×2 · เทศกาลได้ตราเทศกาล · <b>🏆 ทัวร์มินิเกม</b> เกมเดียวกันทั้งเซิร์ฟ วันละ 3 รอบ ติด 10 อันดับรับ 🌰',
  te:'Event calendar · Daily minigame tournament',de:'Daily bonuses (Thai time): weekend 🌰×2 · Mon season XP ×1.5 · Tue faster travel · Wed 🪙×1.5 · Thu 4 tournament runs · Fri evening travel loot ×2 · festivals give festival stamps · <b>🏆 Tournament</b>: one game for the whole server, 3 runs a day, top 10 earn 🌰'},
 {s:'net',ic:'🏮',t:'ตลาดยุทธภพ',go:'gdMkt',
  d:'ซื้อขายกับผู้เล่นอื่นด้วย <b>ตำลึงวิญญาณ</b> (ได้จากการจบชีวิตเท่านั้น วันละ 4 ชีวิต ไม่ขายด้วยเงินจริง · ค่าธรรมเนียม 10%) · ⚔️ ของตกทอดติดตัวชาติหน้า · 📜 เบาะแสเหตุการณ์พิเศษ · 🏷️ ฉายา · 👻 จ้างวิญญาณผู้เล่นอื่นเป็นสหาย · 🧬 ขายสิทธิ์เกิดในตระกูลคุณ',
  te:'Martial Market',de:'Trade with other players using <b>spirit taels</b> (earned only by finishing lives, 4 a day; never sold for real money · 10% fee) · ⚔️ relics carried into the next life · 📜 clues to special events · 🏷️ titles · 👻 hire another player\'s spirit as a companion · 🧬 sell the right to be born into your clan'},
 {s:'net',ic:'💠',t:'หยกและของพิเศษ',go:'jdOpen',
  d:'<b>1 หยก = 1 บาท</b> เติมด้วยสลิป (50/100/300) ยอดเก็บที่เซิร์ฟเวอร์ · <b>ไม่ซื้อพลัง</b> · ✍️ <b>ฝากตัวละครไว้ในนิยายคนอื่น</b> 30 วัน ออกแบบชื่อ ฉายา ประโยคติดปาก มีรายงานว่ามีคนเจอ/สู้/ผูกพันกี่คน · 🖋️ <b>เหตุการณ์ตามสั่ง</b> (เดือนละ 5 เรื่องทั้งเว็บ ใส่ชื่อเครดิต) · 🎁 <b>ของขวัญ</b> ซื้อเป็นลิงก์ให้เพื่อน ใช้ได้ครั้งเดียว · ร้านค้า แท็บ 💠 หรือ ☰',
  te:'Jade & specials',de:'<b>1 jade = 1 THB</b>, topped up by bank slip (50/100/300), balance kept on the server · <b>no power for sale</b> · ✍️ <b>Put your character in other players\' novels</b> for 30 days with a name, title and catchphrase, plus a report of how many met/fought/bonded with them · 🖋️ <b>Commission an event</b> (5 per month site-wide, with your credit) · 🎁 <b>Gifts</b> as one-time links · Store 💠 tab or ☰'},
 {s:'net',ic:'🎆',t:'อีเวนต์ข้ามปี 2027',go:'nyOpen',
  d:'24 ธ.ค.–5 ม.ค. (เวลาไทย): ทุกชีวิตที่จบนับเข้าเป้ารวมทั้งเว็บ ถึงขั้นรับกรอบปีใหม่ (รับได้ถึง 19 ม.ค.) · ฝากของขวัญข้ามชาติให้ผู้เล่นคนต่อไป · พลุเที่ยงคืน',
  te:'New Year 2027 event',de:'Dec 24 – Jan 5 (Thai time): every finished life counts toward a site-wide goal; tiers unlock New Year frames (claim until Jan 19) · leave a gift for the next player · midnight fireworks'},
 {s:'grow',ic:'🌟',t:'หน้า "ชีวิตนี้" · ชุดลึกและเบียว',go:'gdNow',life:1,
  d:'☰ → <b>🌟 ชีวิตนี้</b> รวมทุกอย่างของชุดนี้ · 🧭 <b>ปณิธาน 6 วิถี</b> ทำตรงวิถีใจมั่นขึ้น 9 ขั้น (ขั้น 6 ได้อาณาเขต) สวนทาง 3 ครั้งใจสั่นคลอน · ✍️ ท่าไม้ตายจากฉากจำในชีวิต · 🩸 <b>กายพิเศษ 8 แบบ</b> ตื่นตอนใกล้ตาย/โดนดูถูก ผนึกได้ · 🗡️ อาวุธคู่ชีพตามข้ามชาติ · 😈 <b>มารในใจ</b> สร้างจากตัวเลือกจริงของคุณ โผล่ตอนทะลวงขั้น · 📜 <b>บัญชีฟ้า-ดิน-มนุษย์</b> 100 อันดับ ท้าได้ปีละครั้ง · ⚙️ ตั้งความถี่/ฉากเต็มจอได้',
  te:'"This Life" page · Deep & epic set',de:'☰ → <b>🌟 This Life</b> collects this whole set · 🧭 <b>6 Resolves</b>: act in line to rise 9 stages (stage 6 grants a domain), go against it 3 times and your heart wavers · ✍️ signature moves born from memorable scenes · 🩸 <b>8 special bodies</b> that awaken near death or when humiliated, can be sealed · 🗡️ a bonded weapon that follows you across lives · 😈 <b>Inner demon</b> built from your real choices, appears at breakthroughs · 📜 <b>Heaven-Earth-Man ranking</b> of 100, challenge once a year · ⚙️ adjust frequency and full-screen scenes'},
 {s:'grow',ic:'🎞️',t:'ชุดอนิเมชันจีน',go:'gdNow',life:1,
  d:'🎵 เพลงเปิดต้นชีวิตและเครดิตตอนจบ (เสียงกู่เจิง ขลุ่ย กลอง) · ชีวิตแบ่ง 5 ภาค แต่ละภาคมีตัวร้าย · 👥 <b>สหาย</b> ได้ถึง 3 คน ช่วยรบ รักษา หรือสละชีพแทน · 🎭 <b>ผู้อยู่หลังม่าน</b> เก็บเบาะแสจันทร์เสี้ยว 4 ชิ้นเพื่อเปิดตัว (อาจเป็นคนในทีม) · 🏟️ <b>ศึกชิงเจ้ายุทธภพ</b> สาย 16 คน · ⛩️ แดนเทพ: ศาลเจ้า ผู้ศรัทธา สงครามเทพ · 💬 คอมเมนต์ลอยฉากใหญ่ · 📸 การ์ดแชร์ท่าไม้ตาย/แชมป์/เครดิต',
  te:'Donghua set',de:'🎵 opening song and end credits (guzheng, flute, drums) · life split into 5 arcs, each with a villain · 👥 up to 3 <b>companions</b> who fight, heal or die for you · 🎭 <b>the one behind the curtain</b>: gather 4 crescent clues to unmask them (maybe a teammate) · 🏟️ <b>16-player martial tournament</b> · ⛩️ Divine realm: shrines, believers, god wars · 💬 floating comments on big scenes · 📸 share cards for moves, titles and credits'},
 {s:'grow',ic:'💔',t:'เส้นเรื่องตบหน้า · ลูกเขยแต่งเข้าบ้าน',
  d:'เส้นเรื่องแนวนิยายจีน 6 เส้น (ถอนหมั้น ห้องประมูล ศิลาทดสอบ ศิษย์พี่ บ้านเกิด แดนลับ) ในยุทธภพและโลกเซียน · 🏮 <b>ลูกเขยแต่งเข้าบ้าน</b> 4 ตอน ซ่อนพลังให้ครอบครัวภรรยาดูถูกจนถึงวันเปิดเผย (ยุทธภพ เซียน ยุคปัจจุบัน)',
  te:'Face-slap arcs · The live-in son-in-law',de:'6 web-novel arcs (broken engagement, auction house, testing stone, senior brother, hometown, secret realm) in the Martial and Immortal worlds · 🏮 <b>Live-in son-in-law</b>, 4 parts: hide your power while your wife\'s family scorns you until the reveal (Martial, Immortal, Modern)'},
 {s:'beast',ic:'🐺',t:'ป่าที่มีชีวิต',go:'bwPanel',life:1,
  d:'🌦️ <b>ฤดูกาล</b> ฝน → แล้ง → หิมะ → ผลิบาน (บางปีแปรปรวน) แต่ละฤดูมีเหตุการณ์และผลต่างกัน · 🎮 <b>มินิเกม</b> ไล่ล่า (ตะครุบตอนเหยื่ออยู่ในเขต) · หนีกับดัก (ดมกลิ่น บางทีกลิ่นหลอก) · ชิงจ่าฝูง · 🧬 <b>กลายพันธุ์</b> ตามสิ่งที่กินและทำ (เนื้อ สมุนไพร ปราณจันทร์ การซุ่ม สายน้ำ มนุษย์) สูงสุด 4 ลักษณะ จาก 18 แบบ · 🏹 <b>เด็กพราน</b>ที่ติดกับดัก จำคุณได้และเติบโตเป็นเพื่อนหรือศัตรู 4 ภาค · ☰ → 🌲 ป่าและสายพันธุ์',
  te:'The living forest',de:'🌦️ <b>Seasons</b> rain → drought → snow → bloom (sometimes erratic), each with its own events and effects · 🎮 <b>Minigames</b>: chase (pounce while prey is in the zone), escape the trap (sniff the path; scents can lie), fight for alpha · 🧬 <b>Mutations</b> from what you eat and do (meat, herbs, moonlight, stealth, water, humans), up to 4 of 18 · 🏹 the trapped <b>hunter boy</b> remembers you and grows into friend or foe over 4 parts · ☰ → 🌲 Forest & lineage'},
 {s:'mw',ic:'🏝️',t:'ติดเกาะ 2.0',go:'isleOpen',
  d:'ยุคปัจจุบัน ทะเลไทย · เล่นเสริม ไม่ขึ้นทำเนียบ · เลือก<b>ของติดตัว</b> 1 อย่างก่อนขึ้นเรือ · 1 วัน = เรื่องกลางวัน + <b>🌙 กลางคืน</b> (เฝ้าไฟ ส่องปู คุยกับเพื่อน สานของ แอบตามคน) · 🎮 <b>มินิเกม 5 แบบ</b> ตกปลา ปั่นไฟ ปีนมะพร้าว ดำน้ำ ผูกแพ · 🔨 <b>สร้างของ 20 อย่างเป็นขั้น</b> (หอก → ฉมวก · เพิง → บ้านต้นไม้) · 🗺️ บ่อน้ำลับ ป่าโกงกาง ผารังนก ศาลพ่อปู่ น้ำขึ้นน้ำลง · 👥 <b>เพื่อน 8 คน</b> มีความลับ ความไว้ใจ โหวต แยกกลุ่ม และอาจจากไป · 🔮 <b>ความลับเกาะ 6 แบบ</b> · ฉากจบ ~20 แบบ · 💀 ตายแล้วรอบหน้าเจอซากตัวเอง · 🍾 ข้อความในขวดจากผู้เล่นจริง · 🎒 สมุดผู้รอดชีวิต 15 ทักษะ · 🏷️ ฉายาเกาะ · 📸 การ์ดแชร์',
  te:'Castaway 2.0',de:'Modern Thai sea · side mode, no leaderboard · pick <b>1 item</b> before boarding · each day = a day event + <b>🌙 night</b> (watch the fire, hunt crabs, talk, craft, follow someone) · 🎮 <b>5 minigames</b>: fishing, fire drill, coconut climb, diving, raft knots · 🔨 <b>20 tiered builds</b> (spear → harpoon, shelter → treehouse) · 🗺️ hidden spring, mangroves, bird cliff, shrine, tides · 👥 <b>8 companions</b> with secrets, trust, votes, splits and deaths · 🔮 <b>6 island secrets</b> · ~20 endings · 💀 die and next run you find your own remains · 🍾 real players\' bottle messages · 🎒 15 survival perks · 🏷️ island titles · 📸 share card'},
 {s:'mw',ic:'🏝️',t:'ติดเกาะ 3.0: เกาะ 5 แบบ · เล่นคู่ · ทำอาหาร',go:'isleOpen',
  d:'🌊 <b>เกาะ 5 แบบ</b> อ่าวไทย อันดามัน หินปูนพังงา เกาะกลางเขื่อน เกาะหน้าหนาว · 📅 <b>กฎประจำสัปดาห์</b> เช่น ไม่มีไฟแช็ก เกาะไม่มีน้ำจืด เพื่อนทุกคนโกหก · 🧑 <b>เลือกพื้นหลัง</b> (ออฟฟิศ ทหาร เชฟ นักศึกษาแพทย์ ลูกชาวประมง) · 👆 <b>แตะแผนที่เดินไปเอง</b> · 🍳 <b>ทำอาหาร 10 สูตร</b> มีสูตรลับ · 🐕 <b>สัตว์เลี้ยง</b> หมา ลิง นกแก้ว · 🧠 ใจแตกแล้วตัวเลือกโกหก · 🛶 <b>งานใหญ่หลายวัน</b> เรือแคนูขุด ประภาคาร · 🤝 <b>ติดเกาะคู่</b> ส่งลิงก์ให้เพื่อน เล่นเกาะเดียวกันคนละฝั่ง ฝากของให้กัน · 🪦 ตายบนเกาะประจำวันแล้วทิ้งคำสุดท้ายให้คนอื่นเจอ',
  te:'Castaway 3.0: 5 islands · duo · cooking',de:'🌊 <b>5 island types</b> (Gulf, Andaman, Phang Nga karst, dam lake, cold-season) · 📅 <b>weekly rules</b> like no lighters, no fresh water, everyone lies · 🧑 <b>pick a background</b> (office, soldier, chef, med student, fisher kid) · 👆 <b>tap the map to travel</b> · 🍳 <b>10 recipes</b> incl. secret ones · 🐕 <b>pets</b>: dog, monkey, parrot · 🧠 broken mind makes options lie · 🛶 <b>multi-day projects</b>: dugout canoe, beacon · 🤝 <b>duo island</b>: share a link, same island from opposite shores, send each other items · 🪦 die on the daily island and leave last words for others'},
 {s:'col',ic:'📖',t:'นิยายชีวิต',go:'lnovOpen',
  d:'จบชีวิตแล้ว เรื่องสำคัญทั้งชีวิตจะถูกเรียบเรียงเป็น<b>นิยายแบ่งบท</b> (กำเนิด วัยเยาว์ ก้าวแรกของตำนาน…) มีจุดหักมุม ⚡ อ่านย้อนหลังได้ 10 ชีวิต แชร์เป็นข้อความได้ · 🌟 ระบบเสริม หรือ ☰',
  te:'Life novels',de:'When a life ends, its key moments are retold as a <b>chaptered novel</b> with ⚡ twists · keep the last 10, share as text · 🌟 Extras or ☰'},
 {s:'col',ic:'📊',t:'สถิติของฉัน',go:'pstOpen',
  d:'ตายเพราะอะไรบ่อยที่สุด อายุเฉลี่ย ชีวิตที่ยืนยาวที่สุด และ<b>สายการเลือก</b>ของคุณ (บู๊ ช่วยคน เอาตัวรอด เงิน รัก ฝึกฝน เสี่ยง) · เห็นคนเดียว ไม่ขึ้นทำเนียบ',
  te:'My stats',de:'Most common causes of death, average age, longest life and your <b>choice style</b> (fighter, helper, survivor, money, love, training, risk) · private, no leaderboard'},
 {s:'base',ic:'🌠',t:'ธีมประจำเดือน',
  d:'ทุกเดือนมีธีมที่ทุกโลกเจอเหมือนกัน · ธันวาคม <b>เดือนดาวหางหางคู่</b> · มกราคม <b>เดือนจันทร์สีเลือด</b> แต่ละธีมมีเส้นเรื่อง 3 ตอนกับเรื่องเดี่ยว',
  te:'Monthly theme',de:'Each month brings a theme shared by every world · December <b>Twin-tailed Comets</b> · January <b>Blood Moon</b> · each has a 3-part story and side events'},
 {s:'net',ic:'🟩',t:'ตารางชะตาประจำวัน',go:'openDaily2',
  d:'จบ 📅 ชะตาประจำวันแล้ว ได้<b>ตารางสีรายปี</b> 🟪 ทะลวง 🟩 แกร่งขึ้น 🟨 ดัง 🟥 เจ็บหนัก แชร์ให้เพื่อนเทียบได้แบบเกมทายคำ',
  te:'Daily fate grid',de:'Finish the 📅 Daily Fate to get a <b>yearly color grid</b> 🟪 breakthrough 🟩 stronger 🟨 famous 🟥 badly hurt — share it Wordle-style'},
 {s:'life',ic:'⏳',t:'ถ้าตอนนั้นเลือกอีกทาง',go:'altOpen',d:'จบชีวิตแล้ว ย้อนกลับไปช่วงก่อน<b>จุดหักมุม</b>ของชีวิตล่าสุด (เก็บไว้ 2 จุด) แล้วเล่นต่อเป็นเส้นเวลาคู่ขนาน ไม่ลบชีวิตเดิม · ท้ายนิยายชีวิตเทียบสองเส้นทางให้ดู',te:'What if I chose differently',de:'After a life ends, rewind to just before a <b>turning point</b> of your latest life (2 kept) and play on as a parallel timeline without erasing the original · the life novel compares both paths'},
 {s:'life',ic:'🎯',t:'ภารกิจลับประจำชีวิต',d:'ทุกชีวิตสุ่มเป้าลับ 1 ข้อจาก 12 แบบ (เช่น ไม่ฆ่าใครเลย มีลูก 3 คน จากไปตอนอายุเลขกลม) อายุ 16 จะมีคำใบ้ลอยๆ แล้ว<b>เฉลยตอนจบ</b> ทำสำเร็จได้ตราไปโชว์ในตู้บ้าน',te:'Secret life mission',de:'Each life rolls 1 of 12 secret goals (no kills, 3 children, die at a round age…) with a vague hint at 16, <b>revealed when the life ends</b> · successes show in your home showcase'},
 {s:'life',ic:'🧬',t:'มรดกข้ามโลก',d:'ชีวิตที่จบ (อายุ 16+) ทิ้งของ 1 ชิ้นให้ชีวิตถัดไปที่เกิด<b>คนละโลก</b> ของจะแปลงรูปตามโลก (กระบี่ แหวนหยก มีดพก ลูกประคำ…) พร้อมเส้นเรื่อง "เจ้าของคนเก่า"',te:'Cross-world heirloom',de:'A finished life (16+) leaves one item to your next life <b>in a different world</b>, reshaped to fit it (sword, jade ring, pocket knife, prayer beads…) with its own short story'},
 {s:'base',ic:'🗝️',t:'ห้องลับ',go:'eggOpen',d:'ความลับ 7 อย่างซ่อนอยู่ทั่วเว็บ หาครบแล้วเปิดห้องลับ อ่านบันทึกหลังกระจก และเริ่ม <b>ชีวิตผู้ไขความลับ</b> ได้',te:'Secret room',de:'7 secrets are hidden around the site · find them all to open the secret room and start a <b>secret-keeper life</b>'},
 {s:'net',ic:'📜',t:'นิยายต่อกัน',go:'cnovOpen',d:'ทุกคนเขียนต่อได้วันละ 1 บรรทัด ครบ 30 บรรทัดเรื่องนั้นจะ<b>กลายเป็นเหตุการณ์ในเกมของทุกคน</b> พร้อมชื่อคนเขียน',te:'Shared story',de:'Everyone adds one line a day · at 30 lines the story <b>becomes an event in everyone\'s game</b>, credited to its writers'},
 {s:'net',ic:'💌',t:'จดหมายถึงคนแปลกหน้า',go:'letterOpen',d:'จบชีวิตแล้วเขียนจดหมายสั้นๆ ระบบสุ่มส่งให้คนที่เพิ่งเริ่มชีวิตใหม่ เขาจะได้อ่านตอนอายุ 18',te:'Letter to a stranger',de:'After a life ends, write a short letter · it goes to someone just starting a new life, who reads it at 18'},
 {s:'col',ic:'⚔️',t:'ศึกวิญญาณบรรพชน',go:'spiritOpen',d:'ชีวิตที่จบแล้วของคุณลุกขึ้นมาประลองกันเองวันละครั้ง ดูบันทึกการต่อสู้และแชมป์ประจำวัน · ไม่มีทำเนียบ',te:'Ancestor duels',de:'Your finished lives rise to duel each other once a day · read the fights and the daily champion · no leaderboard'},
 {s:'col',ic:'🏠',t:'ตู้โชว์บ้าน · สมุดเยี่ยม',go:'homeOpen',d:'ตู้โชว์ของสะสมจากทุกชีวิต (ฉายา ภารกิจลับ ฉายาเกาะ) ส่งลิงก์ให้เพื่อนมาเยี่ยมและ<b>เซ็นสมุดเยี่ยม</b>',te:'Home showcase & guestbook',de:'A showcase of everything from all your lives · share the link so friends can visit and <b>sign your guestbook</b>'},
 {s:'base',ic:'🌦️',t:'บรรยากาศ: ท้องฟ้า · ฝนจริง · ดนตรี',go:'x4Set',d:'ฉากหลังเปลี่ยนสีตาม<b>เวลาจริง</b> (เช้า เย็น กลางคืน) · เปิด <b>ฝนตามอากาศจริงแถวบ้าน</b> ได้ (ขอตำแหน่งคร่าวๆ) · <b>ดนตรีตามอารมณ์เรื่อง</b> ตอนสู้ ตอนเศร้า ตอนรัก · เครดิตตอนจบมีภาพจากเหตุการณ์สำคัญและรายชื่อคนที่เคยพบ',te:'Ambience: sky, real rain, music',de:'The scene tints with your <b>real time of day</b> · opt in to <b>rain from your local weather</b> · <b>mood music</b> for fights, sorrow and love · end credits now show key-moment pictures and people you met'},
 {s:'base',ic:'🗺️',t:'แผนที่ชีวิต',go:'lmapOpen',d:'ความคืบหน้าทุกคอลเลกชันในหน้าเดียว: ชีวิตที่จบ ความสำเร็จ สารานุกรม ฉากจบติดเกาะ ภารกิจลับ ความลับทั่วเว็บ และเรื่องของ<b>ตัวละครประจำเว็บ</b> (ยายมะลิ ชายหมวกฟาง เด็กหญิงถือโคม ที่โผล่ข้ามโลกข้ามชีวิตและจำคุณได้)',te:'Life map',de:'Progress on every collection in one page, including the <b>recurring characters</b> (Grandma Mali, the straw-hat man, the lantern girl) who appear across worlds and lives and remember you'},
 {s:'base',ic:'📕',t:'หน้าจบชีวิต · ชีวิตแรก · สรุปสัปดาห์',d:'จบชีวิตแล้วมีการ์ด <b>📕 ปิดเล่ม</b> รวมทางไปต่อ (นิยาย เครดิต ย้อนเวลา จดหมาย แผนที่ชีวิต) และเฉลยภารกิจลับ · ชีวิตแรกมี<b>เสียงเล่าเรื่อง</b>แนะนำในบันทึกตามอายุ · เปิดเกมครั้งแรกของสัปดาห์จะมี <b>📬 สรุปสัปดาห์</b> · หน้ากระเป๋า/วิชา/สำนักเป็นการ์ดพร้อมช่องค้นหา · 📅 ชะตาประจำวันมีนับถอยหลังและตารางย้อนหลัง',te:'End screen · first life · weekly recap',de:'A <b>📕 The End</b> card gathers what to do next and reveals the secret mission · first lives get a gentle <b>narrator</b> in the log · the first visit each week shows a <b>📬 weekly recap</b> · bag/arts/sect pages are cards with search · 📅 Daily Fate has a countdown and past grids'},
 {s:'mw',ic:'🥽',t:'ล็อกอินยุทธภพ (โลกฮันเตอร์)',go:'mlgOpen',life:1,
  d:'ฮันเตอร์อันดับ E–C อาจเจอแว่นเกมพังในดันเจี้ยน (ชีวิตละครั้ง) → ปุ่ม 🥽 เข้ายุทธภพเอง · ทุกการกระทำ = 1 เดือน ใช้ 🧠 พลังสมอง · ล็อกเอาต์แล้วลมปราณกลายเป็นมานา ท่าดาบกลายเป็นพลังฮันเตอร์ · ตายในยุทธภพ ร่างใหม่เกิด 100 ปีให้หลัง · คนรอบตัวเริ่มสงสัย · มีความลับ 1 ใน 3',
  te:'Murim Login (Hunter world)',de:'E–C rank hunters may find a broken game headset in a dungeon (once per life) → 🥽 enter the martial world yourself · each action = 1 month and costs 🧠 brain power · logging out turns qi into mana and sword skill into hunter power · die inside and your new body is born 100 years later · people around you grow suspicious · 1 of 3 secrets'},
];
try{if(typeof SYS_GUIDE!=='undefined'){G.forEach(g=>{g.nw=1;g.go=g.go||'';if(!SYS_GUIDE.some(x=>x&&x.t===g.t))SYS_GUIDE.push(g)})}}catch(e){console.error('gd27 guide',e)}

// ---------------------------------------------------------------- 📖 สารานุกรม
const MUT=[['meat','🦷','เขี้ยวกระดูกเหล็ก','Iron-bone fangs'],['herb','🌿','กายสมุนไพร','Herbal body'],['moon','🌙','ขนเงินจันทร์','Moon-silver fur'],['shadow','🌑','เงาไร้เสียง','Silent shadow'],['water','🌊','เกล็ดธารา','River scales'],['human','🗣️','ฟังภาษาคนออก','Understands humans'],
 ['meat+shadow','🩸','นักฆ่าเงา','Shadow killer',1],['meat+moon','🔥','เปลวในเลือด','Fire in the blood',1],['herb+moon','🍃','ร่างโอสถจันทร์','Moon-elixir body',1],['moon+shadow','👁️','ตาที่สาม','Third eye',1],['herb+shadow','🍂','ใบไม้พราง','Leaf camouflage',1],['meat+water','🐊','ขากรรไกรธารา','River jaws',1],
 ['moon+water','🐉','เกล็ดมังกรน้ำ','Water-dragon scales',1],['herb+water','🪷','บัวในเลือด','Lotus blood',1],['human+meat','😈','กลิ่นคาวมนุษย์','Scent of man-eater',1],['herb+human','🕊️','ใจคน','Human heart',1],['human+shadow','🎭','เลียนเสียงคน','Voice mimic',1],['human+water','🧜','วิญญาณท่าน้ำ','Spirit of the pier',1]];
const MUTK=k=>k==='human+moon'?'herb+human':k==='wdragon'?'moon+water':k;
const SEA=[['🌧️','ฤดูฝน','Rainy season'],['☀️','ฤดูแล้ง','Dry season'],['❄️','ฤดูหิมะ','Snow season'],['🌸','ฤดูผลิบาน','Bloom season']];
const BOD=[['yin','❄️','กายหยินสุดขั้ว','Extreme Yin Body'],['war','🦴','กระดูกเทพยุทธ์','War God Bones'],['dragon','🐉','เลือดมังกรเจือจาง','Diluted Dragon Blood'],['sword','🗡️','กายกระบี่แต่กำเนิด','Innate Sword Body'],['void','🌫️','กายไร้ธาตุ','Elementless Body',1],['blood','🩸','กายโลหิตอมตะ','Undying Blood Body',1],['star','⭐','ร่างดาวเหนือ','North Star Body',1],['demon','😈','กายปีศาจหลับ','Sleeping Demon Body',1]];
const WIL=[['ken','🗡️','กระบี่ไร้พ่าย','Undefeated Blade'],['fire','🔥','เพลิงพิโรธ','Wrathful Flame'],['mercy','🪷','ใจพุทธะ','Buddha Heart'],['slay','🩸','วิถีสังหาร','Path of Slaughter'],['free','🍃','คนพเนจรไร้พันธะ','Unbound Wanderer'],['guard','🛡️','ผู้พิทักษ์','Guardian']];
const BF=[['bf_beg','🍚','เด็กขอทานหน้าตลาด','The beggar child'],['bf_pup','🐶','ลูกหมาตัวเปียกฝน','The rain-soaked puppy'],['bf_lie','🏺','แจกันแตก','The broken vase'],['bf_seed','🌰','เมล็ดของคนแก่','The old man\'s seed'],['bf_bottle','🍾','จดหมายในขวด','Message in a bottle'],['bf_web','🦋','ผีเสื้อติดใยแมงมุม','Butterfly in the web']];
const FC=[['fc_hunt','🗡️','ไพ่ผู้ถูกตามล่า','The Hunted'],['fc_fire','🔥','ไพ่คืนไฟไหม้','Night of Fire'],['fc_stone','💎','ไพ่หินในกำมือ','Stone in the Palm'],['fc_seer','👁️','ไพ่ตาที่สาม','The Third Eye'],['fc_promise','🤝','ไพ่คำสัญญา','The Promise'],['fc_beast','🐾','ไพ่สัตว์เจ็บ','The Wounded Beast'],['fc_letter','✉️','ไพ่จดหมายจากอนาคต','Letter from the Future',1],['fc_twin','🎭','ไพ่เงาสะท้อน','The Reflection',1],['fc_debt','⚖️','ไพ่หนี้เก่า','The Old Debt',1]];
const nm=(ic,th,e)=>ic+' '+(en()?e:th);
const CATS=()=>[
 {g:'beast',ic:'🧬',t:'กลายพันธุ์ในป่า',te:'Forest mutations',cat:'bwmut',L:MUT.map(x=>[x[0],nm(x[1],x[2],x[3]),!!x[4]])},
 {g:'beast',ic:'🌦️',t:'ฤดูกาลในป่า',te:'Forest seasons',cat:'bwsea',L:SEA.map((x,i)=>[''+i,nm(x[0],x[1],x[2]),0])},
 {g:'pow',ic:'🩸',t:'กายพิเศษ (ตื่นแล้ว)',te:'Special bodies (awakened)',cat:'mybody',L:BOD.map(x=>[x[0],nm(x[1],x[2],x[3]),!!x[4]])},
 {g:'other',ic:'🧭',t:'ปณิธาน 6 วิถี',te:'The 6 Resolves',cat:'mywill',L:WIL.map(x=>[x[0],nm(x[1],x[2],x[3]),0])},
 {g:'other',ic:'🦋',t:'ผีเสื้อกระพือปีก',te:'Butterfly effects',cat:'bfly',L:BF.map(x=>[x[0],nm(x[1],x[2],x[3]),0])},
 {g:'other',ic:'🎴',t:'ไพ่ชะตาวัยเด็ก',te:'Childhood fate cards',cat:'fcard',L:FC.map(x=>[x[0],nm(x[1],x[2],x[3]),!!x[4]])},
];
try{const _cc=window.cxCats;if(typeof _cc==='function'){window.cxCats=function(){const L=_cc.apply(this,arguments);try{CATS().forEach(o=>{if(!L.some(c=>c&&c.cat===o.cat))L.push(o)})}catch(e){}return L}}}catch(e){console.error('gd27 cx',e)}

// ปลดล็อกจากสถานะชีวิตนี้
function scan(){try{if(typeof S==='undefined'||!S||typeof cdxAdd!=='function')return;
 const b=S._bw;if(b&&typeof b==='object'){(b.tr||[]).forEach(k=>cdxAdd('bwmut',MUTK(k)));if(S.beastMode&&typeof b.se==='number')cdxAdd('bwsea',''+b.se)}
 const d=S._bdy;if(d&&d.aw&&d.k)cdxAdd('mybody',d.k);
 const w=S._wl;if(w&&w.p)cdxAdd('mywill',w.p);
 const cd=S.edcd||{};BF.forEach(x=>{if(cd[x[0]]!=null)cdxAdd('bfly',x[0])});
 const f=S.edf||{};FC.forEach(x=>{if(f[x[0]])cdxAdd('fcard',x[0])});
 const C=typeof cdx==='function'?cdx():null;if(C&&C._dirty){delete C._dirty;LS.set('murim_codex',C)}}catch(e){}}
try{if(window.H){H.on('year','gd27',scan);H.on('death','gd27',scan)}}catch(e){}
window._gd27s=scan;
})()}catch(e){console.error('gd27',e)}
try{wReady('gd27')}catch(e){}
