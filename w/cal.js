// ============================================================
// /w/cal.js 📅 ปฏิทินกิจกรรม + 🏆 ทัวร์นาเมนต์มินิเกมรายวัน (ทุกโลก · BLOCK 342 · โหลดเบื้องหลัง)
//  📅 โบนัสตามวัน (เวลาไทย): เสาร์-อาทิตย์ 🌰 เมล็ดชะตา ×2 · พุธ ตลาดนัด 🪙 บ้านผลิต ×1.5 · อังคาร คณะเดินทางเร็วขึ้น 25%
//     · ศุกร์ 18:00–24:00 ของจากการเดินทาง ×2 · จันทร์ XP ฤดูกาล ×1.5 · พฤหัส ทัวร์นาเมนต์เล่นได้ 4 รอบ
//  🎏 เทศกาล (วันที่แน่นอนเท่านั้น): วันพ่อ · ปีใหม่ · วันเด็ก (เสาร์ที่ 2 ม.ค.) · ตรุษจีน 2570 · วาเลนไทน์ · สงกรานต์ · วันแม่ · ฮาโลวีน · 11.11
//     ระหว่างเทศกาล จบชีวิตหรือลงแข่งทัวร์ 1 ครั้ง = ได้ตราเทศกาล (🌰 +5 ครั้งเดียวต่อเทศกาลต่อปี) → สมุดตราเทศกาล
//  🏆 ทัวร์นาเมนต์: เกมของวันมาจากเซิร์ฟเวอร์ (api tnget/tnbeg/tnput) · 3 รอบ/วัน · นับคะแนนดีสุด · ไม่ได้รางวัลในชีวิต (o.daily)
//     วันถัดไปติด 10 อันดับแรก → รับ 🌰 (อันดับ 1 = 12 · 2–3 = 8 · 4–10 = 4) ครั้งเดียว
//  ใช้ร่วม: window._cal.mul(k) k=seed|coin|exp|dur|sxp → idle.js / season.js คูณโบนัส · _cal.today() สำหรับ today.js
//  สถานะ: LS murim_cal {st:{<เทศกาล>:ปี}, yc:<วันที่รับรางวัลแล้ว>, seen:<วันที่เห็นป้าย>}
// ============================================================
try{(()=>{if(window._cal)return;
const $=id=>document.getElementById(id);
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s)}};
const tst=t=>{try{toast(t)}catch(e){}};
const isl=(ic,h,t,ms)=>{try{island({big:1,ic,h,t,kind:'rainbow',ms:ms||5000})}catch(e){tst(ic+' '+h+' · '+t)}};
const on=()=>{try{return !!onlineOK}catch(e){return false}};
// ---------- เวลาไทย ----------
const TH=t=>new Date((t||Date.now())+7*36e5);
const key=t=>TH(t).toISOString().slice(0,10);
const md=t=>key(t).slice(5);
const yr=t=>TH(t).getUTCFullYear();
const dow=t=>TH(t).getUTCDay();
const hr=t=>TH(t).getUTCHours();
const DN=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'],DS=['อา','จ','อ','พ','พฤ','ศ','ส'];
const MN=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const thDate=t=>{const d=TH(t);return d.getUTCDate()+' '+MN[d.getUTCMonth()]};
// เสาร์ที่สองของ ม.ค. (วันเด็ก)
const kidsDay=y=>{const d=new Date(Date.UTC(y,0,1));const off=(6-d.getUTCDay()+7)%7;return '01-'+String(1+off+7).padStart(2,'0')};
// ---------- กิจกรรมประจำสัปดาห์ ----------
const WEEK=[
 {d:[0,6],k:'wkend',ic:'🌰',n:'สุดสัปดาห์เมล็ดชะตา',ds:'จบชีวิตได้ 🌰 เมล็ดชะตา ×2',b:{seed:2}},
 {d:[1],k:'mon',ic:'🗓️',n:'จันทร์เริ่มสัปดาห์',ds:'XP ฤดูกาล ×1.5 · ภารกิจสัปดาห์ชุดใหม่',b:{sxp:1.5}},
 {d:[2],k:'tue',ic:'🧭',n:'อังคารนักเดินทาง',ds:'ส่งคนออกเดินทางใช้เวลาน้อยลง 25%',b:{dur:.75}},
 {d:[3],k:'wed',ic:'🛒',n:'พุธตลาดนัด',ds:'บ้านตระกูลผลิต 🪙 ×1.5',b:{coin:1.5}},
 {d:[4],k:'thu',ic:'🏆',n:'พฤหัสนักแข่ง',ds:'ทัวร์นาเมนต์มินิเกมเล่นได้ 4 รอบ',b:{}},
 {d:[5],k:'fri',ic:'🌙',n:'คืนวันศุกร์',ds:'18:00–24:00 ของจากการเดินทาง ×2',b:{exp:2},h:18},
];
// ---------- เทศกาล (ใส่เฉพาะวันที่แน่นอน) ----------
const FEST=y=>[
 {k:'dad',ic:'💛',n:'วันพ่อ',a:'12-05',z:'12-05',ds:'บ้านตระกูลผลิต 🪙 ×2',b:{coin:2},it:'ดอกพุทธรักษา'},
 {k:'ny',ic:'🎆',n:'ส่งท้ายปีเก่า ต้อนรับปีใหม่',a:'12-24',z:'01-05',ds:'🌰 เมล็ดชะตา ×1.5 · ของจากการเดินทาง ×1.5',b:{seed:1.5,exp:1.5},it:'พลุดอกแรกของปี'},
 {k:'kid',ic:'🎈',n:'วันเด็ก',a:kidsDay(y),z:kidsDay(y),ds:'XP ฤดูกาล ×2',b:{sxp:2},it:'ลูกโป่งสีรุ้ง'},
 ...(y===2027?[{k:'cny',ic:'🧧',n:'ตรุษจีน',a:'02-05',z:'02-08',ds:'บ้านตระกูลผลิต 🪙 ×2 · ของจากการเดินทาง ×1.5',b:{coin:2,exp:1.5},it:'อั่งเปาซองแดง'}]:[]),
 {k:'val',ic:'💘',n:'วาเลนไทน์',a:'02-14',z:'02-14',ds:'XP ฤดูกาล ×1.5 · 🌰 ×1.5',b:{sxp:1.5,seed:1.5},it:'กุหลาบแห้งในสมุด'},
 {k:'skr',ic:'💦',n:'สงกรานต์',a:'04-13',z:'04-15',ds:'ของจากการเดินทาง ×2 · เดินทางเร็วขึ้น 25%',b:{exp:2,dur:.75},it:'ขันน้ำลายคราม'},
 {k:'mom',ic:'💙',n:'วันแม่',a:'08-12',z:'08-12',ds:'บ้านตระกูลผลิต 🪙 ×2',b:{coin:2},it:'พวงมาลัยมะลิ'},
 {k:'hlw',ic:'🎃',n:'ฮาโลวีน',a:'10-31',z:'10-31',ds:'🌰 เมล็ดชะตา ×2',b:{seed:2},it:'ฟักทองแกะสลัก'},
 {k:'d11',ic:'🛍️',n:'11.11',a:'11-11',z:'11-11',ds:'บ้านตระกูลผลิต 🪙 ×2',b:{coin:2},it:'ถุงช้อปปิ้งใบใหญ่'},
];
const inR=(m,a,z)=>a<=z?(m>=a&&m<=z):(m>=a||m<=z);
// เทศกาลที่ครอบวัน t (ปีใหม่ข้ามปี → นับเป็นปีของวันเริ่ม)
function festAt(t){const m=md(t),y=yr(t),L=[];for(const yy of [y,y-1]){for(const f of FEST(yy)){if(yy!==y&&f.a<=f.z)continue;if(inR(m,f.a,f.z)){const fy=f.a<=f.z?y:(m>=f.a?y:y-1);if(!L.some(x=>x.k===f.k))L.push(Object.assign({y:fy},f))}}}return L}
function weekAt(t){const d=dow(t),h=hr(t);return WEEK.filter(w=>w.d.includes(d)&&(!w.h||h>=w.h))}
function weekDay(t){const d=dow(t);return WEEK.filter(w=>w.d.includes(d))}
function active(t){return weekAt(t).concat(festAt(t))}
function mul(k,t){let m=1;try{for(const e of active(t)){const v=e.b&&e.b[k];if(v){if(k==='dur')m=Math.min(m,v);else m=Math.max(m,v)}}}catch(e){}return m}
// ---------- ตราเทศกาล ----------
const D=()=>{const d=LSg('murim_cal',{})||{};d.st=d.st||{};return d};
function stamp(why){try{const L=festAt();if(!L.length)return;const d=D();let got=[];for(const f of L){const id=f.k+f.y;if(d.st[id])continue;d.st[id]={y:f.y,t:Date.now(),it:f.it};got.push(f)}if(!got.length)return;LSs('murim_cal',d);
 try{const I=window._idl&&window._idl.D&&window._idl.D();if(I){I.seed=(I.seed|0)+5*got.length;LSs('murim_idl',I)}}catch(e){}
 got.forEach((f,i)=>setTimeout(()=>isl(f.ic,'ได้ตราเทศกาล'+f.n,`${f.it} · 🌰 +5 ${why||''}`,6000),3200+i*2500))}catch(e){console.error('cal stamp',e)}}
// ---------- 🏆 ทัวร์นาเมนต์ ----------
const POOL=['rider','chain','horse','swordfly','dungeon','stampede','trap','patrol','drum','forge','crit','sync','board','breath','incense','pour','gulp','array','stars','strike','combo','xCook','xPok','drTap','mxLeaf','xpBalloon','xpFire','xpWeak','skAstro','xlMeteor'];
const gLocal=k=>{let h=2166136261;for(const c of 'tn'+k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return POOL[h%POOL.length]};
const GG=id=>{try{return(window._mg2G||{})[id]||null}catch(e){return null}};
const nm=()=>{try{return LS.get('murim_pname','')||(S&&S.name)||'นิรนาม'}catch(e){return'นิรนาม'}};
let TN=null,TNt=0;
async function tnFetch(force){if(!on())return null;if(!force&&TN&&Date.now()-TNt<60000&&TN.d===key())return TN;try{const j=await api('tnget',{});if(j&&j.d){TN=j;TNt=Date.now()}}catch(e){}return TN}
function medal(r){return r===1?'🥇':r===2?'🥈':r===3?'🥉':'#'+r}
function yReward(r){return r===1?12:r<=3?8:r<=10?4:0}
async function tnClaimY(){const j=TN;if(!j||!j.ym)return;const d=D(),s=yReward(j.ym.r);if(!s||d.yc===j.yd)return;d.yc=j.yd;LSs('murim_cal',d);
 try{const I=window._idl&&window._idl.D&&window._idl.D();if(I){I.seed=(I.seed|0)+s;LSs('murim_idl',I)}}catch(e){}
 isl('🏆',`ทัวร์เมื่อวาน ${medal(j.ym.r)}`,`🌰 +${s} เมล็ดชะตา · ปลูกได้ที่บ้านตระกูล`,6000)}
let PLAYING=0;
async function tnPlay(){if(PLAYING)return;if(!on()){tst('ทัวร์นาเมนต์ต้องออนไลน์');return}
 try{if(window._mgBusy&&window._mgBusy())return}catch(e){}
 PLAYING=1;let b=null;try{b=await api('tnbeg',{})}catch(e){}
 if(!b||!b.ok){PLAYING=0;tst(b&&b.err==='tries'?'วันนี้ลงแข่งครบแล้ว พรุ่งนี้มาใหม่':'เชื่อมต่อไม่ได้ ลองใหม่อีกที');return}
 const g=b.g;if(!GG(g)){PLAYING=0;tst('เกมของวันยังโหลดไม่เสร็จ ลองอีกครั้ง');return}
 stamp('(ลงแข่งทัวร์)');
 let done=0;const ok=window.mg2Play(g,{daily:1,title:'🏆 ทัวร์ประจำวัน · '+GG(g).n,sub:(GG(g).how||'')+' · เหลืออีก '+b.left+' รอบ'},async(sc,skip)=>{if(done)return;done=1;PLAYING=0;
  if(skip){tst('ข้ามรอบนี้ (นับเป็นหนึ่งรอบ)');setTimeout(()=>calOpen('tn'),400);return}
  let r=null;try{r=await api('tnput',{tk:b.tk,s:sc,n:nm()})}catch(e){}
  setTimeout(()=>{calOpen('tn',r&&r.ok?r:null,sc)},450)});
 if(!ok){PLAYING=0;tst('เปิดเกมไม่สำเร็จ')}}
// ---------- หน้า ----------
let TAB='ev';
function evRow(e,cur){return `<div class="clE${cur?' on':''}"><i>${e.ic}</i><div><b>${E(e.n)}</b><small>${E(e.ds)}${e.h?` (ตั้งแต่ ${e.h}:00)`:''}</small></div></div>`}
function upcoming(){const L=[],seen=new Set(),t0=Date.now();for(let i=1;i<=120&&L.length<6;i++){const t=t0+i*864e5;for(const f of festAt(t)){const id=f.k+f.y;if(seen.has(id))continue;seen.add(id);if(festAt(t0).some(x=>x.k===f.k))continue;L.push({f,t,i})}}return L}
async function calOpen(tab,res,sc){TAB=tab||TAB;const d=D(),now=Date.now();
 const tabs=[['ev','📅 วันนี้'],['tn','🏆 ทัวร์ประจำวัน'],['st','🎏 ตราเทศกาล']];let body='';
 if(TAB==='ev'){const A=weekAt(now),Fs=festAt(now),Dd=weekDay(now).filter(w=>!A.includes(w));
  body=`<p class="tag2" style="text-align:center">วัน${DN[dow(now)]} ${thDate(now)}</p>`+
  (A.length||Fs.length?`<h4>✨ ตอนนี้</h4>`+Fs.map(f=>evRow(f,1)).join('')+A.map(w=>evRow(w,1)).join(''):`<p class="tag2">วันนี้ไม่มีโบนัสพิเศษ ดูวันอื่นด้านล่าง</p>`)+
  (Dd.length?`<h4>⏳ อีกเดี๋ยว</h4>`+Dd.map(w=>evRow(w,0)).join(''):'')+
  `<h4>🗓️ 7 วันข้างหน้า</h4><div class="clWk">${[...Array(7)].map((_,i)=>{const t=now+i*864e5,w=weekDay(t),f=festAt(t);return`<div class="${i?'':'td'}"><small>${i?DS[dow(t)]:'วันนี้'}</small><b>${TH(t).getUTCDate()}</b><span>${f.map(x=>x.ic).concat(w.map(x=>x.ic)).slice(0,2).join('')||'·'}</span></div>`}).join('')}</div>`+
  (()=>{const U=upcoming();return U.length?`<h4>🎏 เทศกาลที่กำลังมา</h4>`+U.map(u=>`<div class="clE"><i>${u.f.ic}</i><div><b>${E(u.f.n)} <small>${thDate(u.t)} · อีก ${u.i} วัน</small></b><small>${E(u.f.ds)}</small></div></div>`).join(''):''})()+
  `<p class="tag2" style="margin-top:8px">ช่วงเทศกาล จบชีวิตหรือลงแข่งทัวร์ 1 ครั้ง = ได้ตราเทศกาล + 🌰 5</p>`}
 else if(TAB==='tn'){const j=await tnFetch(!!res);
  if(!on()||!j)body=`<p class="tag2" style="text-align:center;padding:20px 0">🏆 ทัวร์นาเมนต์ต้องออนไลน์</p>`;
  else{const g=GG(j.g),yg=GG(j.yg);
   body=(res?`<div class="clRes"><b>${Math.round(sc*100)}%</b><small>คะแนนรอบนี้ · ดีสุดวันนี้ ${Math.round((res.best||0)/10)}% · อันดับ ${res.r}/${res.n}</small></div>`:'')+
   `<div class="clG"><i>${g?g.ic:'🎮'}</i><div><b>${g?E(g.n):E(j.g)}</b><small>${g?E(g.how||''):''}</small><small>ผู้เล่นวันนี้ ${j.n} คน · เหลือ ${j.left}/${j.tries} รอบ${j.me?` · ของคุณ ${Math.round(j.me.s/10)}% (${medal(j.me.r)})`:''}</small></div></div>`+
   `<button class="pbtn" style="width:100%" ${j.left>0?'onclick="_cal.play()"':'disabled'}>${j.left>0?'▶ ลงแข่ง':'วันนี้ครบแล้ว · พรุ่งนี้เกมใหม่'}</button>`+
   `<h4>📊 อันดับวันนี้</h4><div class="clLb">${j.top.length?j.top.map((x,i)=>`<div class="${x.me?'me':''}"><span>${medal(i+1)}</span><b>${E(x.n)}</b><small>${Math.round(x.s/10)}%</small></div>`).join(''):'<p class="tag2">ยังไม่มีใครลงแข่ง เป็นคนแรกเลย</p>'}</div>`+
   (j.y&&j.y.length?`<h4>👑 แชมป์เมื่อวาน · ${yg?yg.ic+' '+E(yg.n):''}</h4><div class="clLb">${j.y.map((x,i)=>`<div class="${x.me?'me':''}"><span>${medal(i+1)}</span><b>${E(x.n)}</b><small>${Math.round(x.s/10)}%</small></div>`).join('')}</div>`:'')+
   `<p class="tag2" style="margin-top:6px">เล่นได้วันละ 3 รอบ (พฤหัส 4) นับรอบที่ดีที่สุด · ติด 10 อันดับแรก วันถัดไปรับ 🌰 เมล็ดชะตา (ที่ 1 = 12 · 2–3 = 8 · 4–10 = 4) · ไม่มีผลกับชีวิตที่เล่นอยู่</p>`;
   setTimeout(tnClaimY,600)}}
 else{const all=[];for(const y of [yr()-1,yr()])for(const f of FEST(y))all.push(Object.assign({y},f));
  const got=Object.keys(d.st).length;
  body=`<p class="tag2" style="text-align:center">สะสมแล้ว ${got} ตรา</p><div class="clSt">${all.filter((f,i,a)=>a.findIndex(z=>z.k===f.k)===i).map(f=>{const h=Object.keys(d.st).filter(k=>k.startsWith(f.k)&&/\d{4}$/.test(k)&&k.slice(f.k.length).match(/^\d{4}$/)).sort();return`<div class="${h.length?'ok':''}"><i>${f.ic}</i><b>${E(f.n)}</b><small>${h.length?E(f.it)+' · '+h.map(k=>+k.slice(-4)+543).join(', '):'ยังไม่มี'}</small></div>`}).join('')}</div>`}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="clW"><h3>📅 ปฏิทินกิจกรรม</h3><div class="clTb">${tabs.map(([k,n])=>`<button class="${TAB===k?'on':''}" onclick="_cal.open('${k}')">${n}</button>`).join('')}</div>${body}</div>`,'cal')}
// ---------- สรุปสั้นสำหรับ today.js / ป้าย ----------
function today(){const A=active();return{act:A.map(e=>({ic:e.ic,n:e.n,ds:e.ds})),tn:TN&&TN.d===key()?{left:TN.left,tries:TN.tries,me:TN.me,g:TN.g,ym:TN.ym,yc:D().yc===TN.yd}:null}}
window._cal={mul,open:calOpen,play:tnPlay,today,fetch:tnFetch,stamp,active,festAt,key,_claimY:tnClaimY};
window.calOpen=calOpen;
// ---------- 📅 หน้า วันนี้ทำอะไรดี (today.js) ----------
(window._tdX=window._tdX||[]).push(async(R,T,W,o)=>{const A=active();
 if(o.online){const j=await tnFetch();if(j){const g=GG(j.g);
  if(j.ym&&yReward(j.ym.r)&&D().yc!==j.yd)R.push({k:'tny',ic:'🏆',n:'รางวัลทัวร์เมื่อวาน '+medal(j.ym.r),d:'🌰 +'+yReward(j.ym.r)+' เมล็ดชะตา',go:()=>{closeM();setTimeout(()=>calOpen('tn'),120)},claim:async()=>{await tnClaimY();return'🏆 รางวัลทัวร์'}});
  T.push({k:'tn',ic:g?g.ic:'🏆',n:'ทัวร์มินิเกมประจำวัน'+(g?' · '+E(g.n):''),d:j.me?'อันดับคุณตอนนี้ '+medal(j.me.r)+' จาก '+j.n+' คน':'ยังไม่ได้ลงแข่ง · มีคนเล่นแล้ว '+j.n+' คน',p:[j.tries-j.left,j.tries],gl:'แข่ง',go:()=>{closeM();setTimeout(()=>calOpen('tn'),120)}})}}
 if(A.length)W.unshift({k:'cal',ic:A[0].ic,n:'โบนัสวันนี้: '+A.map(x=>x.n).join(' · '),d:A.map(x=>x.ds).join(' · '),gl:'ปฏิทิน',go:()=>{closeM();setTimeout(()=>calOpen('ev'),120)}})});
// ---------- เกาะเหตุการณ์ ----------
try{H.on('death','cal',()=>{stamp('(จบชีวิตช่วงเทศกาล)')})}catch(e){}
try{H.on('menu','cal',m=>{try{const g=m.querySelector('.mgrid');if(g&&!g.querySelector('.clMB')){const A=active();g.insertAdjacentHTML('beforeend',`<button class="opt clMB" onclick="closeM();setTimeout(()=>calOpen('ev'),120)">📅 ปฏิทินกิจกรรม<small>${A.length?A.map(x=>x.ic).join('')+' '+E(A[0].n):'ทัวร์ประจำวัน · เทศกาล'}</small></button>`)}}catch(e){}})}catch(e){}
try{if(typeof openTitleMenu==='function'){const _t=openTitleMenu;openTitleMenu=function(){const r=_t.apply(this,arguments);try{const g=$('modal').querySelector('.tmgrid,.mgrid');if(g&&!g.querySelector('.clMB'))g.insertAdjacentHTML('beforeend',`<button class="opt clMB" onclick="closeM();setTimeout(()=>calOpen('ev'),120)">📅 ปฏิทินกิจกรรม<small>ทัวร์มินิเกมรายวัน · เทศกาล</small></button>`)}catch(e){}return r}}}catch(e){}
// ป้ายวันละครั้งเมื่อมีโบนัส (หลังเปิดเกม 9 วิ ถ้าไม่มีหน้าต่างค้าง)
setTimeout(()=>{try{const d=D(),k=key();if(d.seen===k)return;const A=active();if(!A.length)return;const go=()=>{try{if(modalOpen||choice._cur){setTimeout(go,4000);return}}catch(e){}const d2=D();d2.seen=k;LSs('murim_cal',d2);isl(A[0].ic,A[0].n,A[0].ds,6500)};go()}catch(e){}},9000);
setTimeout(()=>{tnFetch().then(()=>{try{if(TN&&TN.ym&&yReward(TN.ym.r)&&D().yc!==TN.yd)tnClaimY()}catch(e){}})},12000);
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#modal[data-k="cal"] .clW{display:flex;flex-direction:column;gap:7px}#modal[data-k="cal"] h3{margin:0;padding-right:30px}#modal[data-k="cal"] h4{margin:8px 0 2px}
#modal[data-k="cal"] .clTb{display:flex;gap:4px;overflow-x:auto}#modal[data-k="cal"] .clTb button{flex:0 0 auto;padding:6px 10px;border-radius:16px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font-size:.85em}
#modal[data-k="cal"] .clTb button.on{background:#e9b949;color:#221;border-color:#e9b949;font-weight:700}
#modal[data-k="cal"] .clE{display:grid;grid-template-columns:30px 1fr;gap:8px;align-items:center;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.04)}#modal[data-k="cal"] .clE.on{background:linear-gradient(90deg,#e9b94926,rgba(255,255,255,.04));border:1px solid #e9b94966}
#modal[data-k="cal"] .clE>i{font-style:normal;font-size:22px;text-align:center}#modal[data-k="cal"] .clE b{display:block;font-size:.92em}#modal[data-k="cal"] .clE b small{opacity:.6;font-weight:400}#modal[data-k="cal"] .clE>div>small{opacity:.75;font-size:.8em}
#modal[data-k="cal"] .clWk{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}#modal[data-k="cal"] .clWk div{display:flex;flex-direction:column;align-items:center;padding:5px 0;border-radius:8px;background:rgba(255,255,255,.04)}
#modal[data-k="cal"] .clWk div.td{background:#e9b94930;outline:1px solid #e9b949}#modal[data-k="cal"] .clWk small{font-size:.68em;opacity:.7}#modal[data-k="cal"] .clWk span{font-size:.9em;min-height:1.2em}
#modal[data-k="cal"] .clG{display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:center;padding:8px;border-radius:12px;background:rgba(255,255,255,.05)}#modal[data-k="cal"] .clG>i{font-style:normal;font-size:34px;text-align:center}
#modal[data-k="cal"] .clG b{display:block}#modal[data-k="cal"] .clG small{display:block;opacity:.72;font-size:.8em}
#modal[data-k="cal"] .clRes{text-align:center;padding:8px;border-radius:12px;background:#e9b94922}#modal[data-k="cal"] .clRes b{display:block;font-size:1.8em;color:#e9b949}#modal[data-k="cal"] .clRes small{opacity:.8}
#modal[data-k="cal"] .clLb{display:flex;flex-direction:column;gap:2px;max-height:34vh;overflow:auto}#modal[data-k="cal"] .clLb div{display:grid;grid-template-columns:38px 1fr auto;gap:6px;padding:4px 6px;border-radius:7px;background:rgba(255,255,255,.03);font-size:.9em}
#modal[data-k="cal"] .clLb div.me{background:#e9b94930;font-weight:700}#modal[data-k="cal"] .clLb b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#modal[data-k="cal"] .clSt{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}#modal[data-k="cal"] .clSt div{display:flex;flex-direction:column;align-items:center;text-align:center;padding:8px 4px;border-radius:10px;background:rgba(255,255,255,.04);opacity:.45}
#modal[data-k="cal"] .clSt div.ok{opacity:1;background:#e9b9491c;border:1px solid #e9b94955}#modal[data-k="cal"] .clSt i{font-style:normal;font-size:26px}#modal[data-k="cal"] .clSt small{opacity:.75;font-size:.75em}`;
document.head.appendChild(css);
})()}catch(e){console.error('cal.js',e)}
try{wReady('cal')}catch(e){}
