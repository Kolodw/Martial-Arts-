// ============================================================
// /w/tourn.js 🏟️ ศึกชิงเจ้ายุทธภพ / ศึกประลองเจ็ดนิกาย / ศึกเทพสวรรค์ (ยุทธภพ/เซียน/เทพ · ชุดอนิเมชันจีน · ใช้ window._myth)
//  ทุก ≥8 ปี (ขั้น 2+ · อายุ 16–90) มีเทียบเชิญ → สายการแข่ง 16 คน (ดึงชื่อจากบัญชีฟ้าดินถ้ามี) · มีม้ามืดซ่อนฝีมือ 1 คน
//  แต่ละรอบเลือกกลยุทธ์: 🔥 บุกเต็มที่ · 👁️ อ่านเชิง (ปัญญาสูงได้เปรียบ) · 🫥 ซ่อนฝีมือ (รอบนี้อ่อนลง รอบหน้าแรงขึ้นมาก) → _myth.duel พร้อมฉาก
//  คู่อื่นจำลองผลพร้อมพลิกล็อก · คอมเมนต์คนดูไหลในหน้าต่าง · แชมป์ = ฉากเต็มจอ ชื่อเสียง ทรัพย์ อันดับบัญชีฟ้าดินขยับขึ้น
//  ปิดหน้าต่างกลางทางได้ กลับมาเล่นต่อจากเมนู · สถานะ S._trn {B[รอบ][คน], rd, hid, out, y, ny}
// ============================================================
try{(()=>{const M=window._myth;if(!M||window._trn)return;
const {E,N,R,pk,lg,eff,cine,alive,busy,CN}=M;
const $m=()=>document.getElementById('modal');
const TN=()=>({murim:['🏟️','ศึกชิงเจ้ายุทธภพ','ลานประลองกลางเมืองหลวง'],xian:['🌀','ศึกประลองเจ็ดนิกาย','ลานหยกลอยฟ้าเหนือทะเลเมฆ'],god:['👑','ศึกเทพสวรรค์','ลานแสงหน้าประตูสวรรค์ชั้นเก้า']}[M.W()]||['🏟️','ศึกชิงเจ้ายุทธภพ','ลานประลอง']);
const RD=['รอบ 16 คน','รอบ 8 คน','รอบรองชนะเลิศ','รอบชิงชนะเลิศ'];
const SUR=['หลี่','จาง','เซียว','ฉิน','ถัง','ไป๋','มู่','กู้','ลั่ว','ตงฟาง','หนานกง','ซือหม่า','ตู้กู','เยี่ยหลิว'],GIV=['อู๋เหิน','ฉางเกอ','จิ่วอิน','เฟยเสวี่ย','ชิงอี','ไห่หลาน','ม่อเหยียน','ซวงหลิง','เทียนหมิง','ปู้ฝาน','จื่อหลาน','หานเจียง'];
const EPS=['กระบี่ไร้เงา','หมัดพันชั่ง','พิณสังหาร','เข็มพิษเจ็ดดาว','ดาบโลหิต','ทวนมังกร','ฝ่ามือหิมะ','เงาจันทร์','อัสนีม่วง','บุปผาร่วง'];
const CHAT=['เดิมพันข้างสนามพลิกแล้ว!','คนนั้นยังไม่ได้ใช้ฝีมือจริงเลยนะ','ใครเชียร์ม้ามืดบ้าง','ท่าเมื่อกี้ข้าดูไม่ทัน','รอบนี้มีคนตายแน่','แทงไว้สิบตำลึง อย่าแพ้นะ!','ลานแตกอีกแล้ว ใครจ่ายค่าซ่อม','เด็กข้างหลังร้องไห้เพราะตกใจ','ตำนานกำลังเกิดตรงหน้าเรา'];
const RF=()=>{try{return window._rk?window._rk.rf():M.RI()}catch(e){return M.RI()}};
const T=()=>S&&S._trn;
function seed(){const me=RF(),L=[];let pool=[];try{const K=window._rk&&window._rk.rk();if(K)pool=K.L.filter(n=>Math.abs(n.r-me)<1.3).slice()}catch(e){}
 pool.sort(()=>Math.random()-.5);for(let i=0;i<15;i++){const p=pool[i];L.push(p?{n:p.n,e:p.e,r:p.r}:{n:pk(SUR)+' '+pk(GIV),e:pk(EPS),r:+(me+(Math.random()-.55)*1.6).toFixed(2)})}
 const dk=R(0,14);L[dk].dark=1;L[dk].r=+(me+.75).toFixed(2);L[dk].e='ไร้ชื่อ';
 L.splice(R(0,15),0,{me:1,n:S.name||'คุณ'});return L}
function start(){const t=TN();S._trn={B:[seed()],rd:0,hid:0,out:0,y:S.age|0,ch:[],cur:1};S._trnY=S.age|0;cine({ic:t[0],pre:t[2],big:t[1],sub:'สิบหกคน · ผู้ชนะคนเดียว',k:'gold',ms:2600});setTimeout(()=>open(),2700)}
const pair=L=>{const P=[];for(let i=0;i<L.length;i+=2)P.push([L[i],L[i+1]]);return P};
function simM(a,b){const d=(a.r||0)-(b.r||0),p=1/(1+Math.pow(2.6,-d*2));const upset=Math.random()<.08;return(Math.random()<p)!==upset?a:b}
function chat(){const t=T();t.ch.push(pk(CHAT));if(t.ch.length>5)t.ch.shift()}
function play(tac){const t=T();if(!t||t.out||t.rd>3)return;const P=pair(t.B[t.rd]),mp=P.find(p=>p[0].me||p[1].me);if(!mp)return;const op=mp[0].me?mp[1]:mp[0];
 let f=Math.pow(1.75,(op.r||0)-RF());if(tac==='all')f/=1.1;if(tac==='read')f/=1+Math.min(.12,(S.int|0)/2000);if(tac==='hide')f/=.88;if(t.hid){f/=1.3;t.hid=0}
 closeM();const w=M.duel(op.n,f,{pre:`${RD[t.rd]} · ${op.n}「${op.e}」`});if(tac==='hide'&&w)t.hid=1;
 if(op.dark&&!w)lg(`🐎 ม้ามืด${E(op.n)}ถอดผ้าคลุมออก ทั้งลานถึงเพิ่งรู้ว่าเขาซ่อนฝีมือมาตลอด`,'epic');
 const nx=P.map(p=>p===mp?(w?(mp[0].me?mp[0]:mp[1]):op):simM(p[0],p[1]));
 if(w){const tx=eff({fame:R(10,25)*(t.rd+1)});lg(`⚔️ ${RD[t.rd]}: ชนะ ${E(op.n)}「${E(op.e)}」${tac==='hide'?' (ยังซ่อนฝีมือไว้)':''}${tx}`,'epic')}
 else{t.out=1;const tx=eff({hp:-R(10,25),fame:R(5,15)*(t.rd+1)});lg(`💢 ${RD[t.rd]}: แพ้ ${E(op.n)}「${E(op.e)}」 ตกรอบ${tx}`,'bad')}
 chat();chat();t.B.push(nx);t.rd++;
 if(t.out){while(t.rd<4){const L=t.B[t.rd];if(L.length<2)break;t.B.push(pair(L).map(p=>simM(p[0],p[1])));t.rd++}}
 const L=t.B[t.B.length-1];if(L.length===1){finish(L[0]);return}setTimeout(open,w?1800:1200)}
function finish(ch){const t=T(),nm=TN();t.done=1;
 if(ch.me){cine({ic:'🏆',pre:nm[1],big:'แชมป์!',sub:'ทั้งลานลุกขึ้นยืน เสียงโห่ร้องดังไปถึงเมืองข้างๆ',k:'gold',ms:3400,vib:[80,60,80,60,300]});const tx=eff({fame:R(400,700),mp:.5,pw:.06});
  lg(`🏆 <b>แชมป์${nm[1]}</b> — ชื่อคุณถูกสลักบนเสาหินหน้า${nm[2]}${tx}`,'myth');try{const K=window._rk&&window._rk.rk();if(K&&K.p){K.p=Math.max(1,K.p-R(8,15));lg(`📜 หอบัญชีเลื่อนอันดับคุณเป็น <b>${K.p}</b>`,'epic')}}catch(e){}try{S._dh&&S._dh.hl.push('แชมป์'+nm[1])}catch(e){}t.win=1}
 else{const best=t.B.findIndex(L=>!L.some(x=>x.me));lg(`🏟️ ${nm[1]}จบลง แชมป์คือ <b>${E(ch.n)}「${E(ch.e||'')}」</b>${best>0?` · คุณไปได้ถึง${RD[best-1]}`:''}`,'epic')}
 setTimeout(open,ch.me?3500:900)}
function open(){const t=T();if(!t)return;try{if(busy()&&$m().dataset.k!=='trn'){setTimeout(open,1500);return}}catch(e){}const nm=TN();const cols=t.B.map((L,i)=>`<div class="tnC"><small>${i<4?RD[i]:'แชมป์'}</small>${L.map(x=>`<div class="tnP ${x.me?'me':''} ${x.dark&&(t.rd>i||t.done)?'dk':''}">${x.me?'⭐ ':''}${E(x.n)}</div>`).join('')}</div>`).join('');
 const P=!t.out&&!t.done?pair(t.B[t.rd]).find(p=>p[0].me||p[1].me):null,op=P?(P[0].me?P[1]:P[0]):null;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="tnW"><h3>${nm[0]} ${nm[1]}</h3><p class="tag2" style="text-align:center">${nm[2]}</p><div class="tnB">${cols}</div>
 <div class="tnCh">${(t.ch||[]).map(c=>`<span>💬 ${E(c)}</span>`).join('')}</div>
 ${op?`<div class="tnN"><b>${RD[t.rd]}: คุณ vs ${E(op.n)}「${E(op.e)}」</b>${t.hid?'<small>🫥 ซ่อนฝีมือรอบก่อนไว้ · รอบนี้แรงขึ้นมาก</small>':''}</div><div class="tnT"><button class="opt" onclick="_trn.play('all')">🔥 บุกเต็มที่<small>ไม่มีอะไรต้องเก็บไว้</small></button><button class="opt" onclick="_trn.play('read')">👁️ อ่านเชิงก่อน<small>ปัญญาสูงยิ่งได้เปรียบ</small></button><button class="opt" onclick="_trn.play('hide')">🫥 ซ่อนฝีมือ<small>รอบนี้เสี่ยง · ถ้ารอด รอบหน้าแรงขึ้นมาก</small></button></div>`:`<p class="tag2" style="text-align:center">${t.win?'🏆 คุณคือแชมป์':t.done?'การแข่งขันจบแล้ว':'คุณตกรอบแล้ว'}</p>`}</div>`,'trn')}
H.on('year','trn',()=>{try{if(!alive()||!CN())return;const a=S.age|0,t=T();if(t&&!t.done&&a-t.y>=2){t.done=1;lg('🏟️ การแข่งขันที่ค้างไว้ปิดฉากลงโดยไม่มีคุณ','sum')}
 if(a<16||a>90||M.RI()<2||a-((S._trnY|0)||-99)<8||Math.random()>.07)return;setTimeout(()=>{if(busy()||!alive())return;const nm=TN();S._trnY=a;
  choice(`${nm[0]} เทียบเชิญ${nm[1]}`,`ม้าเร็วนำเทียบเชิญสีทองมาถึงหน้าบ้าน ${nm[1]}จะจัดที่${nm[2]} ยอดฝีมือรุ่นเดียวกันทั้งแผ่นดินจะมารวมกัน มีข่าวลือว่าปีนี้มี "ม้ามืด" ที่ไม่มีใครรู้ฝีมือ`,[
   {_my:1,t:'⚔️ ลงแข่ง',s:'สายการแข่ง 16 คน',f(){setTimeout(start,400)}},{_my:1,t:'🍵 ไปนั่งดูเฉยๆ',s:'',f(){const tx=eff({int:3});lg(`🍵 คุณนั่งดูอยู่บนอัฒจันทร์ จดท่าของทุกคนไว้ในใจ${tx}`,'')}}])},1800)}catch(e){}});
H.on('menu','trn',m=>{try{const t=T();if(!t||t.done||t.out||!alive())return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.tnMB'))return;g.insertAdjacentHTML('afterbegin',`<button class="opt tnMB" onclick="closeM();setTimeout(()=>_trn.open(),120)">${TN()[0]} กลับไปที่${TN()[1]}<small>${RD[Math.min(3,t.rd)]} รออยู่</small></button>`)}catch(e){}});
window._trn={open,play,start};
const css=document.createElement('style');css.textContent=`
#modal[data-k="trn"] .tnW{display:flex;flex-direction:column;gap:7px}#modal[data-k="trn"] h3{margin:0;text-align:center;padding-right:24px}
#modal[data-k="trn"] .tnB{display:flex;gap:4px;overflow-x:auto;padding-bottom:4px}#modal[data-k="trn"] .tnC{flex:1 0 74px;display:flex;flex-direction:column;justify-content:space-around;gap:2px}
#modal[data-k="trn"] .tnC>small{text-align:center;opacity:.6;font-size:.65em;white-space:nowrap}#modal[data-k="trn"] .tnP{font-size:.66em;padding:3px 4px;border-radius:5px;background:rgba(255,255,255,.05);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal[data-k="trn"] .tnP.me{background:#e9b94933;outline:1px solid #e9b949;font-weight:700}#modal[data-k="trn"] .tnP.dk{color:#ff8a5c}
#modal[data-k="trn"] .tnCh{display:flex;flex-direction:column;gap:2px;font-size:.75em;opacity:.75;max-height:72px;overflow:hidden}
#modal[data-k="trn"] .tnN{text-align:center}#modal[data-k="trn"] .tnN small{display:block;opacity:.75}#modal[data-k="trn"] .tnT{display:flex;flex-direction:column;gap:5px}#modal[data-k="trn"] .tnT .opt small{display:block;opacity:.7}`;
document.head.appendChild(css);
})()}catch(e){console.error('tourn.js',e)}
try{wReady('tourn')}catch(e){}
