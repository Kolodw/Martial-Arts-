// ============================================================
// /w/rank.js 📜 บัญชีฟ้า-ดิน-มนุษย์ (ยุทธภพ/เซียน/เทพ · ชุด "ลึก+เบียว" · ใช้ window._myth)
//  ยอดฝีมือ 100 คน มีชื่อ ฉายา ขั้นพลัง · ฟ้า 1–20 · ดิน 21–60 · มนุษย์ 61–100 · ทุกปีมีการท้าดวลกันเอง ตาย เกษียณ ดาวรุ่งเข้าใหม่ (ข่าวลงบันทึก)
//  ขั้นพลังถึงระดับคนท้ายบัญชี (หรือชื่อเสียงสูง) → หอบัญชีประกาศชื่อคุณ · ท้าคนอันดับสูงกว่าได้ปีละครั้ง (ชนะ = ยึดอันดับ)
//  คนอันดับต่ำกว่ามาท้าคุณ (รับ/ปฏิเสธ) · ขึ้นชั้นดิน/ฟ้า/สิบอันดับ/อันดับหนึ่ง = รางวัลและฉากเต็มจอ · ดวลใช้ _myth.duel (ท่าไม้ตาย/อาณาเขต/กายพิเศษ/อาวุธคู่ชีพ)
//  สถานะ: S._rk {L:[{n,e,r}], p อันดับเรา (0 = ยังไม่ติด), cy ปีที่ท้าล่าสุด, ny ปีข่าวล่าสุด, top อันดับดีสุด, got:{}}
// ============================================================
try{(()=>{const M=window._myth;if(!M||window._rk)return;
const {E,N,R,pk,lg,isl,eff,cine,alive,busy,CN,RI}=M;
const SUR=['หลี่','จาง','หวัง','หลิว','เฉิน','หยาง','จ้าว','หวง','โจว','อู๋','ซู','หลิน','เซียว','ฉิน','ถัง','ไป๋','มู่','เยี่ยน','กู้','ลั่ว','ซือหม่า','ตงฟาง','หนานกง','เซี่ยโหว','ฉางซุน','ตู้กู','เยี่ยหลิว','มู่หรง'];
const GIV=['เทียนหมิง','ฉางเกอ','อู๋เหิน','จื่อหลาน','เฟยเสวี่ย','อวิ๋นเซียว','ชิงอี','เหยียนเฟิง','ซวงเอ๋อร์','ไห่หลาน','หลงเยว่','เจี้ยนชิว','อู๋โหยว','เหิงซาน','จิ่วเกอ','ปู้ฝาน','หรูเยียน','จิงหง','ซือเยว่','ม่อเหยียน','ไท่ชู','เสวี่ยอิง','หานเจียง','ชางหลาน'];
const EP={murim:[['กระบี่','ฝ่ามือ','ดาบ','หมัด','ทวน','พิณ','เข็มพิษ','เงา','ขลุ่ย','แส้'],['ไร้เทียมทาน','พันลี้','โลหิต','หิมะ','อัสนี','จันทร์คล้อย','ทะเลทราย','ไร้เงา','เมฆา','ปีศาจ','ใต้หล้า','ร่ำไห้','เทวะ','อสูร']],
 xian:[['กระบี่บิน','คาถา','พิณ','เตาหลอม','ผนึก','ยันต์','ธงวิญญาณ','กระดิ่ง'],['เก้าสวรรค์','ไร้ขอบเขต','ดาราพราย','เพลิงกัลป์','น้ำแข็งพันปี','อัสนีม่วง','ทะเลเมฆ','ลมปราณบริสุทธิ์','สังหารเทพ','ฟ้าคราม']]};
const TN=r=>r<=20?['ฟ้า','☁️']:r<=60?['ดิน','⛰️']:['มนุษย์','🧑'];
const RF=()=>{try{const i=realmIdx(),L=REALMS;if(i>=L.length-1)return L.length-1+Math.min(.9,(total()-L[L.length-1].p)/Math.max(1,L[L.length-1].p));return i+Math.max(0,Math.min(.99,(total()-L[i].p)/Math.max(1,L[i+1].p-L[i].p)))}catch(e){return RI()}};
const RN=r=>{try{return REALMS[Math.max(0,Math.min(REALMS.length-1,Math.floor(r)))].n}catch(e){return'ขั้น '+Math.floor(r)}};
function gen(){const ep=EP[M.W()==='murim'?'murim':'xian'],used=new Set(),L=[];const top=Math.max(5.5,M.RMAX()-.3),bot=1.7;
 for(let i=0;i<100;i++){let n;do{n=pk(SUR)+' '+pk(GIV)}while(used.has(n));used.add(n);const r=top-(top-bot)*Math.pow(i/99,.8)+(Math.random()-.5)*.15;L.push({n,e:pk(ep[0])+pk(ep[1]),r:+r.toFixed(2)})}
 L.sort((a,b)=>b.r-a.r);return L}
// เซฟแบบย่อ: S._rk.C = "นามสกุล,ชื่อ,ฉายา1,ฉายา2,ขั้น|…" (ดัชนีในรายการคำ) · ตอนใช้งานแปลงกลับเป็น L ในหน่วยความจำ (ไม่ลงเซฟ)
const EPW=()=>EP[M.W()==='murim'?'murim':'xian'];
function pack(L){const ep=EPW();return L.map(n=>{const[a,b]=String(n.n).split(' ');let e0=ep[0].findIndex(x=>String(n.e).startsWith(x));const e1=e0>=0?ep[1].indexOf(String(n.e).slice(ep[0][e0].length)):-1;
 const si=SUR.indexOf(a),gi=GIV.indexOf(b);if(si<0||gi<0||e0<0||e1<0)return['~'+String(n.n).replace(/[|,~]/g,''),String(n.e).replace(/[|,~]/g,''),'','',n.r].join(',');return[si,gi,e0,e1,(+n.r).toFixed(2)].join(',')}).join('|')}
function unpack(C){const ep=EPW();return String(C||'').split('|').filter(Boolean).map(x=>{const q=x.split(',');if(q[0][0]==='~')return{n:q[0].slice(1),e:q[1],r:+q[4]};return{n:SUR[+q[0]]+' '+GIV[+q[1]],e:ep[0][+q[2]]+ep[1][+q[3]],r:+q[4]}})}
const RKC=new WeakMap();
const RK=()=>{if(!S)return null;if(!S._rk){S._rk={p:0,cy:-99,ny:-99,top:0,got:{}};S._rk.C=pack(gen())}const K=S._rk;
 if(K.L&&!K.C){K.C=pack(K.L)}if(K.L)delete K.L;let L=RKC.get(K);if(!L){L=unpack(K.C);RKC.set(K,L)}return new Proxy(K,{get(t,k){return k==='L'?L:t[k]},set(t,k,v){if(k==='L'){L=v;RKC.set(t,v);t.C=pack(v)}else t[k]=v;return true}})};
const rkSave=K=>{try{K.L=K.L}catch(e){}};
const npcAt=(K,rank)=>{const i=rank-1-(K.p&&K.p<rank?1:0);return K.L[Math.max(0,Math.min(K.L.length-1,i))]};
const fOf=n=>Math.pow(1.75,(n.r-RF()));
const wp=n=>{const f=fOf(n);return Math.max(3,Math.min(97,Math.round(100/(1+Math.pow(f,2.2)))))};
function view(K){const out=[];let j=0;for(let r=1;r<=100;r++){if(K.p===r){out.push({me:1,rank:r});continue}const n=K.L[j++];if(n)out.push(Object.assign({rank:r},n))}return out}
function reward(K,old){const p=K.p;const hit=(k,cond,f)=>{if(cond&&!K.got[k]){K.got[k]=1;try{M.stat('rank',k==='1'?'top1':k)}catch(e){}f()}};
 hit('h',p<=100,()=>{const t=eff({fame:50});lg(`🧑 ชื่อคุณขึ้น<b>บัญชีมนุษย์</b> อันดับ ${p} — คนเริ่มเรียกชื่อคุณในโรงเตี๊ยม${t}`,'epic')});
 hit('d',p<=60,()=>{cine({ic:'⛰️',pre:'บัญชีฟ้า-ดิน-มนุษย์',big:'ขึ้นบัญชีดิน',sub:`อันดับ ${p} · ต่อจากนี้ไม่มีใครเรียกคุณว่าคนธรรมดาอีก`,k:'gold',ms:2600});const t=eff({fame:150,mp:.15});lg(`⛰️ <b>บัญชีดิน อันดับ ${p}</b>${t}`,'myth')});
 hit('s',p<=20,()=>{cine({ic:'☁️',pre:'บัญชีฟ้า-ดิน-มนุษย์',big:'ขึ้นบัญชีฟ้า',sub:`อันดับ ${p} · ยี่สิบคนที่ใต้หล้าต้องเงยหน้ามอง`,k:'gold',ms:3000});const t=eff({fame:400,pw:.05});lg(`☁️ <b>บัญชีฟ้า อันดับ ${p}</b> สำนักใหญ่ทุกแห่งส่งเทียบเชิญมาถึงหน้าประตู${t}`,'myth')});
 hit('t',p<=10,()=>{const t=eff({fame:600});lg(`🏯 <b>สิบยอดฝีมือใต้หล้า</b> — ชื่อคุณถูกจารึกบนศิลาหน้าหอบัญชี${t}`,'myth')});
 hit('1',p===1,()=>{cine({ic:'👑',pre:'บัญชีฟ้า อันดับหนึ่ง',big:'หนึ่งเดียวใต้หล้า',sub:'ไม่มีใครเหลือให้ท้าอีกแล้ว…นอกจากคนที่กำลังจะเกิดขึ้นมา',k:'gold',ms:3600,vib:[80,60,80,60,300]});const t=eff({fame:2000,pw:.1});lg(`👑 <b>อันดับหนึ่งบัญชีฟ้า</b> ใต้หล้าทั้งแผ่นดินเรียกคุณด้วยฉายาเดียว${t}`,'myth');try{S.epithet=S.epithet||'หนึ่งเดียวใต้หล้า'}catch(e){}});
 K.top=K.top?Math.min(K.top,p):p}
function enter(){const K=RK(),r=RF();try{M.tip&&M.tip('rank','📜','บัญชีฟ้า-ดิน-มนุษย์','ท้าคนอันดับสูงกว่าได้ปีละครั้ง (ห่างไม่เกิน 5) ที่ ☰ → 🌟 ชีวิตนี้')}catch(e){}const above=K.L.filter(n=>n.r>r).length;const p=Math.max(21,Math.min(100,above+1));K.p=p;
 cine({ic:'📜',pre:'หอบัญชีฟ้าดินประกาศ',big:`อันดับ ${p}`,sub:`${E(S.name||'')} · ${RN(r)}`,k:'gold',ms:2600});lg(`📜 คนส่งสารจากหอบัญชีตะโกนชื่อคุณกลางตลาด: <b>${E(S.name||'')} บัญชี${TN(p)[0]} อันดับ ${p}</b>`,'myth');reward(K)}
function challenge(rank){const K=RK();if(!K||!K.p||rank>=K.p||(S.age|0)<=K.cy)return;const n=npcAt(K,rank);if(!n)return;K.cy=S.age|0;closeM();
 setTimeout(()=>{const win=M.duel(n.n,fOf(n),{pre:`ท้าดวลอันดับ ${rank} · ${n.n}「${n.e}」`});
  if(win){const old=K.p;K.p=rank;const t=eff({fame:Math.round(20+(100-rank)*1.5)});lg(`⚔️ <b>${E(n.n)}「${E(n.e)}」</b>ทรุดลงคุกเข่า ทั้งลานเงียบกริบ — คุณยึด<b>อันดับ ${rank}</b> (จาก ${old})${t}`,'myth');reward(K)}
  else{const t=eff({hp:-R(12,30),fame:-R(5,15)});lg(`💥 ${E(n.n)}「${E(n.e)}」รับท่าคุณได้หมด แล้วตอบกลับด้วยท่าเดียว คุณกระเด็นออกนอกลาน "กลับไปฝึกอีกสิบปี"${t}`,'bad')}},450)}
function defend(){const K=RK();if(!K||!K.p||K.p>=100)return;const rank=Math.min(100,K.p+R(1,8)),n=npcAt(K,rank);if(!n)return;
 choice(`📜 ${n.n}「${n.e}」มาท้า`,`ยอดฝีมือบัญชี${TN(rank)[0]} อันดับ ${rank} (${RN(n.r)}) ยืนรอที่หน้าประตู "อันดับ ${K.p} ของเจ้า ข้าขอยืมสักวัน"`,[
  {_my:1,t:'⚔️ รับคำท้า',s:`ประเมินโอกาสชนะ ~${wp(n)}%`,f(){const win=M.duel(n.n,fOf(n),{pre:`ป้องกันอันดับ ${K.p}`});if(win){const t=eff({fame:R(15,40)});lg(`🛡️ คุณรักษาอันดับ ${K.p} ไว้ได้ ${E(n.n)}เดินจากไปเงียบๆ${t}`,'epic')}else{const o=K.p;K.p=Math.min(100,K.p+R(3,8));const t=eff({hp:-R(10,25)});lg(`💢 คุณแพ้ ${E(n.n)} อันดับร่วงจาก ${o} เป็น ${K.p}${t}`,'bad')}}},
  {_my:1,t:'🚪 ปิดประตูไม่รับ',s:'เสียหน้า',f(){K.p=Math.min(100,K.p+2);const t=eff({fame:-R(10,25)});lg(`🚪 ข่าวลือว่าคุณ "ไม่กล้ารับคำท้า" แพร่ไปทั่ว อันดับร่วงเป็น ${K.p}${t}`,'')}}])}
function tick(){const K=RK();if(!K)return;const a=S.age|0;
 K.L.forEach(n=>{n.r=+(n.r+(Math.random()-.45)*.06).toFixed(2)});K.L.sort((x,y)=>y.r-x.r);
 const news=[];
 if(Math.random()<.5){const i=R(1,Math.min(60,K.L.length-1)),j=Math.max(0,i-R(1,4));const A=K.L[i],B=K.L[j];if(A&&B&&Math.random()<.5){A.r=+(B.r+.02).toFixed(2);K.L.sort((x,y)=>y.r-x.r);news.push(`⚔️ <b>${E(A.n)}「${E(A.e)}」</b>ล้ม ${E(B.n)}「${E(B.e)}」ยึดอันดับ ${K.L.indexOf(A)+1+(K.p&&K.p<=K.L.indexOf(A)+1?1:0)}`)}}
 if(Math.random()<.18){const i=R(0,K.L.length-1),d=K.L[i];K.L.splice(i,1);const ep=EP[M.W()==='murim'?'murim':'xian'];const nn={n:pk(SUR)+' '+pk(GIV),e:pk(ep[0])+pk(ep[1]),r:+(1.9+Math.random()*1.2).toFixed(2)};K.L.push(nn);K.L.sort((x,y)=>y.r-x.r);
  news.push(i<20?`🕯️ <b>${E(d.n)}「${E(d.e)}」</b>อันดับ ${i+1} บัญชีฟ้า ${pk(['สิ้นชีพในถ้ำปิดด่าน','หายสาบสูญหลังดวลบนยอดเขา','ประกาศวางกระบี่ออกบวช'])} · ดาวรุ่ง ${E(nn.n)}「${E(nn.e)}」เข้าบัญชี`:`🌱 ดาวรุ่ง <b>${E(nn.n)}「${E(nn.e)}」</b>ขึ้นบัญชีมนุษย์`)}
 rkSave(K);
 if(news.length&&(a-K.ny>=2||K.p)){K.ny=a;lg(`<!--fc:rk-->📜 ข่าวหอบัญชี: ${news[0]}`,'sum')}
 if(!K.p){const last=K.L[Math.min(99,K.L.length-1)];if((RF()>=last.r||(S.fame|0)>=2500)&&a>=14)setTimeout(()=>{if(!busy()&&!K.p)enter()},1300);return}
 if(K.p>1&&Math.random()<.12*M.fq())setTimeout(()=>{if(!busy())defend()},1500)}
// ---------- หน้าต่าง ----------
let TAB='s';
function rankOpen(tab){const K=RK();if(!K)return;TAB=tab||(K.p?(K.p<=20?'s':K.p<=60?'d':'h'):TAB);const V=view(K),rng={s:[1,20],d:[21,60],h:[61,100]}[TAB];const can=K.p&&(S.age|0)>K.cy;
 const rows=V.filter(x=>x.rank>=rng[0]&&x.rank<=rng[1]).map(x=>{if(x.me)return`<div class="rkR me"><span>${x.rank}</span><b>${E(S.name||'คุณ')} <small>(คุณ)</small></b><small>${RN(RF())}</small></div>`;
  const ch=can&&x.rank<K.p&&K.p-x.rank<=5;return`<div class="rkR"><span>${x.rank}</span><b>${E(x.n)}<small>「${E(x.e)}」</small></b><small>${RN(x.r)}</small>${ch?`<button onclick="_rk.ch(${x.rank})">⚔️ ท้า ~${wp(x)}%</button>`:''}</div>`}).join('');
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="rkW"><h3>📜 บัญชีฟ้า-ดิน-มนุษย์</h3>
 <p class="tag2" style="text-align:center">${K.p?`คุณ: <b>บัญชี${TN(K.p)[0]} อันดับ ${K.p}</b>${K.top&&K.top<K.p?' · ดีสุด '+K.top:''} · ${can?'ปีนี้ท้าได้ 1 ครั้ง (ห่างไม่เกิน 5 อันดับ)':'ปีนี้ท้าไปแล้ว'}`:`ยังไม่ติดบัญชี · ต้องถึงขั้น <b>${RN(K.L[Math.min(99,K.L.length-1)].r)}</b> หรือชื่อเสียง 2,500`}</p>
 <div class="rkTb">${[['s','☁️ ฟ้า 1–20'],['d','⛰️ ดิน 21–60'],['h','🧑 มนุษย์ 61–100']].map(([k,n])=>`<button class="${TAB===k?'on':''}" onclick="_rk.open('${k}')">${n}</button>`).join('')}</div><div class="rkL">${rows}</div>
 <p class="tag2">ดวลใช้ ⚡ พลังรวม + ✍️ ท่าไม้ตาย + 🌀 อาณาเขต + กายพิเศษ + อาวุธคู่ชีพ · % คือการประเมินคร่าวๆ</p></div>`,'rk')}
// ---------- เกาะเหตุการณ์ ----------
H.on('year','rk',()=>{try{if(!alive()||!CN()||(S.age|0)<10)return;tick()}catch(e){console.error('rank',e)}});
// ปุ่มเมนูย้ายไปอยู่ในหน้า 🌟 ชีวิตนี้ (w/now.js)
window._rk={open:rankOpen,ch:challenge,enter,defend,rk:RK,rf:RF};
const css=document.createElement('style');css.textContent=`
#modal[data-k="rk"] .rkW{display:flex;flex-direction:column;gap:7px}#modal[data-k="rk"] h3{margin:0;padding-right:30px}
#modal[data-k="rk"] .rkTb{display:flex;gap:4px}#modal[data-k="rk"] .rkTb button{flex:1;padding:6px 4px;border-radius:14px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font-size:.8em}
#modal[data-k="rk"] .rkTb button.on{background:#e9b949;color:#221;border-color:#e9b949;font-weight:700}
#modal[data-k="rk"] .rkL{display:flex;flex-direction:column;gap:2px;max-height:50vh;overflow:auto}
#modal[data-k="rk"] .rkR{display:grid;grid-template-columns:30px 1fr auto auto;gap:6px;align-items:center;padding:5px 6px;border-radius:7px;background:rgba(255,255,255,.03);font-size:.88em}
#modal[data-k="rk"] .rkR>span{font-weight:800;color:#e9b949;text-align:center}#modal[data-k="rk"] .rkR b{font-weight:600;overflow:hidden}#modal[data-k="rk"] .rkR b small{display:block;opacity:.6;font-weight:400;font-size:.85em}
#modal[data-k="rk"] .rkR>small{opacity:.65;font-size:.78em;white-space:nowrap}#modal[data-k="rk"] .rkR.me{background:#e9b94930;outline:1px solid #e9b949}
#modal[data-k="rk"] .rkR button{padding:4px 7px;font-size:.75em;border-radius:8px;border:1px solid #ff8a5c88;background:#ff8a5c22;color:inherit;min-height:0;white-space:nowrap}`;
document.head.appendChild(css);
})()}catch(e){console.error('rank.js',e)}
try{wReady('rank')}catch(e){}
