// 🎬 mh.js — โหมดมังฮัว/อนิเมชันจีน ทุกโลก (BLOCK 345)
//  1) 💬 คอมเมนต์ลอย (ดันมากุ) เฉพาะฉากใหญ่ · 2) 🎬 ฉากปล่อยท่า/ทะลวงขั้นแบบอนิเมชัน (ป้ายพู่กัน + เส้นพลัง ~1 วิ)
//  3) 📖 ชีวิตแบ่งเป็นบท "บทที่ N: …" + "ตอนต่อไป…" ตอนหักมุม + สารบัญตอนจบชีวิต
//  5) 📈 ยอดผู้อ่านนิยายชีวิตนี้ (ดราม่า/หักมุม/ตบหน้า = ผู้อ่านพุ่ง) · จบชีวิตแล้วจัดอันดับเทียบนิยายชีวิตก่อนๆ ของคุณเอง (เก็บในเครื่องนี้)
//  ไม่แตะกติกา/ค่าพลัง · เก็บแค่ S.mhC (บท) S.mhR (ผู้อ่าน) S.mhL (ปีบทล่าสุด) · ไม่ห่อฟังก์ชันกลาง: ใช้ H.filter('feed') H.on('year'/'life'/'death'/'menu')
//  ปิดได้ในเมนู ☰ (LS murim_mh=0) · ข้ามเอฟเฟกต์ภาพตอนออโต้/x4+/ลดการเคลื่อนไหว (บท + ผู้อ่าน ยังนับ)
try{(()=>{if(window._manhua)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const on=()=>LSg('murim_mh',1)!==0;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const quiet=()=>{try{return RM()||(typeof auto!=='undefined'&&auto)||(typeof speed!=='undefined'&&speed>=4)||D.hidden}catch(e){return false}};
const rp=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W=()=>{try{if(window._story&&_story.W)return _story.W()}catch(e){}return'murim'};
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const kfmt=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'M':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'k':String(Math.round(n));
// ---------- จำแนกฉากใหญ่จากบรรทัดบันทึก ----------
const CAT=[['brk',/ทะลวง|บรรลุ|ขึ้นขั้น|ทะลุขั้น|ก้าวสู่ขั้น|ตื่นพลัง|เลื่อนแรงก์/],['slap',/ตบหน้า|หน้าแตก|อึ้งกันทั้ง|เงียบกริบ|ตาค้าง|ไม่มีใครกล้า|ก้มหัว|ขอโทษต่อหน้า/],
 ['boss',/ชนะ.{0,12}(บอส|ประมุข|ราชา|จ้าว|อสูร)|สังหาร|ปิดประตูสีดำ|โค่น/],['twist',/ความลับ|ที่แท้|หักมุม|ทรยศ|ตัวจริง|เปิดเผย/],
 ['rare',/คัมภีร์|ในตำนาน|หายาก|มรดก|อาวุธวิเศษ|ศักดิ์สิทธิ์/],['love',/แต่งงาน|สารภาพรัก|คู่ครอง|จูบ|รักแรก/],['loss',/เสียชีวิต|จากไป|สูญเสีย|ถูกฆ่า|ล้มป่วยหนัก/]];
const catOf=(t,cls)=>{if(!/myth|epic|good|bad/.test(cls||''))return null;for(const[k,re]of CAT)if(re.test(t))return k;return /myth/.test(cls||'')?'big':null};
// ---------- 1) คอมเมนต์ลอย ----------
const DM={
 brk:['ทะลวงแล้ววววว!!!','ฉากนี้รอมาสามสิบตอน','เสียงฟ้าผ่าตอนทะลวงคือดีมาก','ใครบอกว่าขยะ ออกมาเดี๋ยวนี้','ออร่าเต็มจอ 🔥','ผู้เฒ่าสำนักข้างๆ ตกใจจนชาหก','พลังระดับนี้ อีกห้าตอนไปเมืองหลวงแน่','ขนลุกทั้งแขน','ทะลวงกลางศึกแบบนี้มันโกงชัดๆ','เขียนฉากทะลวงเก่งที่สุดในเรื่อง'],
 slap:['ตบหน้าแล้ววววว','เสียงตบดังถึงบ้านฉัน','ใครเรียกเขาว่าขยะ ยืนขึ้น','หน้าแตกยับ 555555','รอฉากนี้มาทั้งชีวิต','ตอนนี้ต้องดูซ้ำ','ไอ้คุณชายนั่นเงียบเป็นเป่าสาก','สะใจจนนอนไม่หลับ','คนดูทั้งโรงเตี๊ยมอ้าปากค้าง','ผู้เขียนรู้ใจคนอ่านจริงๆ'],
 boss:['ล้มบอสแล้ว!!','ท่าสุดท้ายนั่นคือท่าที่อาจารย์สอนตอนแรก ปูทางมาไกลมาก','ศึกนี้ยาวสามตอนคุ้มทุกตอน','ตายแบบนี้สมควรแล้ว','เลือดสาดเต็มจอ','ฉากนี้ควรได้งบอนิเมชันเพิ่ม','แอบร้องตอนเขายืนขึ้นอีกครั้ง'],
 twist:['เดี๋ยวนะ!?','หักมุมจนคอเคล็ด','ปูไว้ตั้งแต่ตอนแรกเลยนี่','ไม่ไว้ใจหมอนี่ตั้งแต่แรกแล้ว','ผู้เขียนกล้ามาก','ย้อนไปอ่านใหม่ด่วน','ใครเดาถูกยกมือ 🙋'],
 rare:['ของดีมาแล้ว','โชคดีแบบตัวเอกนิยาย','ตกหน้าผาแล้วเจอคัมภีร์ ตามสูตร 555','ปู่ในแหวนอยู่ไหน 👀','ของแบบนี้คนอื่นหาทั้งชีวิตไม่เจอ','ประมูลได้เป็นหมื่นตำลึงแน่'],
 love:['คู่นี้ต้องได้กัน!!','ชิปเปอร์ทั้งหลายเฮ','ฉากหวานตัดสลับฉากศึกคือดี','ใจละลาย','ถ้าผู้เขียนให้ตายใครคนนึงจะเลิกอ่าน','อย่าให้มีดราม่าเลยนะขอร้อง'],
 loss:['ไม่นะ…','ผู้เขียนใจร้าย 😭','ร้องไห้กลางรถไฟฟ้า','ทำไมต้องเป็นคนนี้','ตอนนี้ทำลายหัวใจ','ขอวันหยุดไว้อาลัย'],
 big:['ตอนนี้ดีมาก','ตำนานเริ่มตรงนี้','ใครมาจากคลิปสรุปบ้าง','ขนลุก','บันทึกไว้ อีกสิบตอนต้องย้อนกลับมาที่ฉากนี้'],
 death:['จบแล้วจริงๆ เหรอ…','ตำนานบทนี้จบ แต่ชื่อยังอยู่','ขอบคุณที่พาเดินทางมาทั้งชีวิต','จะกลับมาอ่านใหม่ตั้งแต่ต้น','รอภาคต่อชาติหน้า 🙏']};
const DW={mw:['คลิปนี้ต้องไวรัลแน่','ผมอยู่ในซอยเดียวกันเลย 555','ข่าวช่องไหนจะเอาไปออก'],sky:['ฉากอวกาศสวยมาก','ดาวดวงนั้นมีอะไรซ่อนอยู่แน่'],fog:['ฝันร้ายมาก','อ่านตอนกลางคืนไม่ได้แล้ว'],soul:['ดวงจิตแบบนี้หายากมาก','วงแหวนสีนี้!?'],beast:['น้องตัวนี้น่ารักแต่โหด','สายเลือดอสูรตื่นแล้ว'],xian:['ระดับเซียนแล้วยังตื่นเต้นอยู่','สวรรค์สั่นสะเทือน'],murim:['ยุทธภพไม่เคยสงบ','ม้วนตำราใหม่ใช่ไหม']};
const used=new Set();
const pick=k=>{const L=(DM[k]||DM.big).concat(Math.random()<.35?(DW[W()]||[]):[]);const f=L.filter(x=>!used.has(x));const x=rp(f.length?f:L);used.add(x);if(used.size>60)used.clear();return x};
let lastDm=0;
function danmaku(k,n,tr){if(!on()||quiet())return;const now=Date.now();if(now-lastDm<7000)return;try{if(typeof modalOpen!=='undefined'&&modalOpen){if((tr|0)<14)setTimeout(()=>danmaku(k,n,(tr|0)+1),1500);return}}catch(e){}lastDm=now;// หน้าต่างเปิดอยู่ = รอจนปิด (สูงสุด ~20 วิ)

 const host=(()=>{const sb=$i('sceneBox');if(sb&&sb.offsetParent&&sb.getBoundingClientRect().height>90)return sb;const f=$i('feed');return f&&f.offsetParent?f.parentElement:null})();if(!host)return;
 let L=$i('mhDm');if(!L||L.parentNode!==host){if(L)L.remove();L=D.createElement('div');L.id='mhDm';L.setAttribute('aria-hidden','true');if(getComputedStyle(host).position==='static')host.style.position='relative';host.appendChild(L)}
 const H0=host.getBoundingClientRect().height,Wd=host.getBoundingClientRect().width;n=n||rnd(3,5);
 for(let i=0;i<n;i++){const s=D.createElement('span');s.className='mhC'+(i===0?' mhC1':'');s.textContent=pick(k);s.style.top=Math.round(8+((i*37)%Math.max(40,H0-40)))+'px';L.appendChild(s);
  const w=s.getBoundingClientRect().width||160,dur=4200+rnd(0,1400);
  try{s.animate([{transform:`translateX(${Wd+10}px)`},{transform:`translateX(${-w-20}px)`}],{duration:dur,delay:i*rnd(250,520),easing:'linear',fill:'both'}).onfinish=()=>s.remove()}catch(e){setTimeout(()=>s.remove(),6000)}}}
// ---------- 2) ฉากปล่อยท่า ----------
let lastCut=0;
// มีป้าย/หน้าต่างอื่นของเกมกำลังฉลองอยู่กลางจอ = ไม่ซ้อน (เกมมีป้ายตำนาน/หน้าต่างทะลวงของเดิม)
const busyMid=()=>{try{if(typeof modalOpen!=='undefined'&&modalOpen)return true;const e=D.elementFromPoint(innerWidth/2,innerHeight*.42);return !!(e&&!e.closest('#game')&&e!==D.body&&e!==D.documentElement)}catch(x){return false}};
function cutIn(title,sub){if(!on()||quiet()||busyMid())return;const now=Date.now();if(now-lastCut<12000)return;lastCut=now;
 let c=$i('mhCut');if(c)c.remove();c=D.createElement('div');c.id='mhCut';c.setAttribute('aria-hidden','true');
 c.innerHTML=`<div class="mhLines"></div><div class="mhBand"><b>${E(title)}</b>${sub?`<small>${E(sub)}</small>`:''}</div>`;D.body.appendChild(c);
 const b=c.querySelector('.mhBand'),l=c.querySelector('.mhLines');
 try{c.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.82},{opacity:0}],{duration:1500,easing:'ease-out'}).onfinish=()=>c.remove();
  b.animate([{transform:'translateX(-60%) skewX(-12deg)'},{transform:'translateX(0) skewX(-12deg)',offset:.2},{transform:'translateX(3%) skewX(-12deg)',offset:.8},{transform:'translateX(80%) skewX(-12deg)'}],{duration:1500,easing:'cubic-bezier(.2,.8,.3,1)'});
  l.animate([{backgroundPosition:'0 0'},{backgroundPosition:'-600px 0'}],{duration:1500,easing:'linear'})}catch(e){setTimeout(()=>c.remove(),1600)}}
// ---------- 3) บท + ผู้อ่าน ----------
const CT={
 brk:['ประตูที่ถูกปิดมาทั้งชีวิต','ฟ้าผ่ากลางคืน','ก้าวเดียวที่คนทั้งเมืองรอ','ขีดจำกัดแตกเป็นเสี่ยง','จากขยะสู่ผู้ที่ไม่มีใครกล้ามองข้าม'],
 slap:['ใครกันแน่ที่ตาบอด','เสียงตบที่ดังไปทั้งสำนัก','คนที่พวกเจ้าดูถูก','งานเลี้ยงที่ไม่มีใครลืม','สามปีที่รอคอย'],
 boss:['เลือดบนบันไดหิน','ศึกที่ไม่มีใครคิดว่าจะชนะ','ดาบสุดท้ายของคืนนั้น','เมื่อฟ้าเปลี่ยนสี'],
 twist:['ความจริงใต้หน้ากาก','คนที่ไว้ใจที่สุด','สิ่งที่อาจารย์ไม่เคยบอก','ทุกอย่างเริ่มผิดตั้งแต่วันนั้น'],
 rare:['ของที่ไม่ควรอยู่ในมือเด็กคนนี้','สมบัติใต้หน้าผา','สิ่งที่โชคชะตาทิ้งไว้ให้'],
 love:['คนที่ยืนข้างกันใต้หิมะ','สัญญาใต้ต้นท้อ','ใจที่ไม่ยอมแพ้'],
 loss:['ฝนที่ไม่ยอมหยุด','ชื่อที่ไม่มีวันลืม','คืนที่ทุกอย่างหายไป'],
 big:['ตำนานบทใหม่','วันที่โลกจำชื่อ','จุดเปลี่ยน']};
const TEASE=['ตอนต่อไป — มีคนรู้ความลับนี้แล้ว…','ตอนต่อไป — ใครอยู่เบื้องหลังทั้งหมด?','ตอนต่อไป — ราคาที่ต้องจ่ายยังไม่มา','ตอนต่อไป — เงาที่ตามมาตั้งแต่เด็ก','ตอนต่อไป — คนที่หายไปจะกลับมา'];
const RW={brk:[800,2600],slap:[1500,4200],boss:[1200,3600],twist:[1600,5200],rare:[500,1600],love:[700,2200],loss:[1000,3200],big:[600,2000]};
function mh(){if(!S)return null;S.mhC=S.mhC||[];if(S.mhR==null)S.mhR=rnd(12,60);return S}
function chapter(k,src){const s=mh();if(!s)return;const a=S.age|0;if(S.mhL!=null&&a-S.mhL<4)return;S.mhL=a;
 const usedT=new Set(S.mhC.map(c=>c.t));const L=(CT[k]||CT.big).filter(t=>!usedT.has(t));const t=rp(L.length?L:CT[k]||CT.big);const n=S.mhC.length+1;
 S.mhC.push({n,a,t,k});if(S.mhC.length>60)S.mhC.splice(1,1);
 try{addFeed('ev',`<span class="mhChT">📖 บทที่ ${n}</span><b>${E(t)}</b><span class="mhChR">👁 ผู้อ่าน ${kfmt(S.mhR)}</span>`,'mhCh')}catch(e){}}
let pend=null;
H.filter('feed','mh',a=>{try{if(!a||!live()||a.type==='year')return a;const cls=a.cls||'',t=strip(a.html);if(/mhCh|mhTs/.test(cls))return a;const k=catOf(t,cls);if(!k)return a;
  const s=mh();const r=RW[k]||RW.big;S.mhR=Math.round(S.mhR+rnd(r[0],r[1])*(1+(S.mhC.length)*.08));
  if(!pend)pend={k,t,at:Date.now()};}catch(e){}return a});
// ทำงานหลังบรรทัดลงบันทึกแล้ว (แยกจาก filter เพื่อไม่ให้ addFeed ซ้อนกัน)
setInterval(()=>{if(!pend)return;const p=pend;pend=null;if(!live())return;try{
 if(p.k==='brk'||p.k==='boss'){const m=p.t.match(/(?:ทะลวง(?:สู่)?|บรรลุ|ขึ้นขั้น|ก้าวสู่ขั้น)\s*([^\s·!—(]{2,24})/);cutIn(p.k==='boss'?'ชัยชนะ':(m?m[1]:'ทะลวงขีดจำกัด'),p.k==='boss'?strip(p.t).slice(0,40):'')}
 danmaku(p.k);chapter(p.k,p.t);
 if(p.k==='twist'&&on()){setTimeout(()=>{try{if(live())addFeed('ev',`<i>— ${E(rp(TEASE))} —</i>`,'mhTs')}catch(e){}},900)}}catch(e){console.error('mh',e)}},600);
H.on('year','mh',()=>{try{const s=mh();if(!s)return;S.mhR=Math.max(10,Math.round(S.mhR*.985));if(!S.mhC.length&&(S.age|0)>=1)chapter('big','')}catch(e){}});
H.on('life','mh',()=>{try{S.mhC=[];S.mhR=rnd(12,60);S.mhL=null}catch(e){}});
// ---------- ตอนจบ: สารบัญ + อันดับเทียบชีวิตก่อนๆ ----------
function shelf(){return LSg('murim_mhShelf',[])}
H.on('death','mh',()=>{try{if(!S||!S.mhC)return;const nm=String(S.name||'ไร้นาม'),r=S.mhR|0;
 const rec={nm,r,a:S.age|0,w:W(),c:S.mhC.map(c=>[c.n,c.t,c.a]),t:Date.now()};const sh=shelf();sh.push(rec);sh.sort((x,y)=>y.r-x.r);while(sh.length>20)sh.pop();LSs('murim_mhShelf',sh);LSs('murim_mhLast',rec);
 const rk=sh.indexOf(rec)+1;
 setTimeout(()=>{try{danmaku('death',4)}catch(e){}try{window.island&&island({big:1,ic:'📖',h:'นิยายชีวิตนี้จบบริบูรณ์',t:`${rec.c.length} บท · 👁 ผู้อ่าน ${kfmt(r)} · อันดับ #${rk} ในชั้นหนังสือของคุณ`,ms:7000,act:{t:'📖 ดูสารบัญ',f:()=>toc(rec,rk)}})}catch(e){}},1800)}catch(e){}});
function toc(rec,rk){rec=rec||LSg('murim_mhLast',null);if(!rec)return;rk=rk||shelf().findIndex(x=>x.t===rec.t)+1;
 const txt=`📖 นิยายชีวิต「${rec.nm}」(${rec.a} ปี) · ผู้อ่าน ${kfmt(rec.r)}\n`+rec.c.map(c=>`บทที่ ${c[0]}: ${c[1]} (อายุ ${c[2]})`).join('\n');
 try{modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📖 นิยายชีวิต「${E(rec.nm)}」</h3><p class="tag2">${rec.a} ปี · ${rec.c.length} บท · 👁 ผู้อ่าน ${kfmt(rec.r)}${rk>0?` · อันดับ #${rk} จาก ${shelf().length} เรื่องในชั้นหนังสือของคุณ`:''}</p>
  <div class="mhToc">${rec.c.map(c=>`<div><span>บทที่ ${c[0]}</span><b>${E(c[1])}</b><small>อายุ ${c[2]}</small></div>`).join('')||'<p class="tag2">ชีวิตนี้เงียบสงบจนไม่มีบทไหนเด่น</p>'}</div>
  ${(rec.bm||[]).length?`<h4 style="margin:14px 0 6px">⭐ ฉากที่เก็บไว้</h4><div class="mhToc">${rec.bm.map(x=>`<div><span>อายุ ${x.a}</span><b style="font-weight:400">${E(x.t)}</b><small></small></div>`).join('')}</div>`:''}
  <button class="pbtn" style="width:100%;margin-top:10px" id="mhCopy">📋 คัดลอกสารบัญไปแชร์</button>
  ${shelf().length?`<h4 style="margin:14px 0 6px">📚 ชั้นหนังสือของคุณ (ผู้อ่านมากสุด)</h4><div class="mhToc">${shelf().slice(0,10).map((x,i)=>`<div><span>#${i+1}</span><b>${E(x.nm)}</b><small>${kfmt(x.r)} · ${x.c.length} บท</small></div>`).join('')}</div>
  <p class="tag2" style="margin-top:8px">อันดับนี้เทียบเฉพาะชีวิตที่เล่นบนเครื่องนี้</p>`:''}`,'mhtoc');
  const b=$i('mhCopy');if(b)b.onclick=()=>{try{navigator.clipboard.writeText(txt).then(()=>toast('คัดลอกแล้ว'),()=>toast('คัดลอกไม่ได้'))}catch(e){toast('คัดลอกไม่ได้')}}}catch(e){console.error('mh toc',e)}}
H.on('menu','mh',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.mhM'))return;
 g.insertAdjacentHTML('beforeend',`<button class="opt mhM" onclick="closeM();_manhua.tocNow()">📖 นิยายชีวิตนี้<small>${S&&S.mhC?S.mhC.length:0} บท · 👁 ${kfmt((S&&S.mhR)||0)} ผู้อ่าน · ชั้นหนังสือ</small></button><button class="opt mhM" onclick="_manhua.tog()">${on()?'🎬 โหมดมังฮัว: เปิด':'🎬 โหมดมังฮัว: ปิด'}<small>คอมเมนต์ลอย · ฉากปล่อยท่า · ป้ายบท</small></button>`)}catch(e){}});
// ---------- หน้าตา ----------
const st=D.createElement('style');st.id='mhCss';st.textContent=`
#mhDm{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5}
#mhDm .mhC{position:absolute;left:0;white-space:nowrap;font:700 14px/1.3 Sarabun,system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000,1px 0 2px #000;will-change:transform;opacity:.95}
#mhDm .mhC1{color:#ffe28a}
#mhCut{position:fixed;inset:0;z-index:99980;pointer-events:none;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 50%,#0000 30%,#000a 100%)}
#mhCut .mhLines{position:absolute;inset:-20% 0;background:repeating-linear-gradient(95deg,#ffffff00 0 22px,#ffffff2a 22px 24px,#ffffff00 24px 60px);mix-blend-mode:screen}
#mhCut .mhBand{position:relative;padding:14px 46px;background:linear-gradient(90deg,#0000,var(--fxc,#f0c860) 18%,var(--fxc,#f0c860) 82%,#0000);color:#1a1008;text-align:center;box-shadow:0 0 40px var(--fxc,#f0c860)}
#mhCut .mhBand b{display:block;font:400 clamp(30px,9vw,56px)/1.1 Charm,Mitr,serif;transform:skewX(12deg);letter-spacing:.02em}
#mhCut .mhBand small{display:block;font:600 13px/1.3 Sarabun,sans-serif;transform:skewX(12deg);opacity:.8}
#feed .bub.mhCh{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;justify-content:center;text-align:center;background:none;border:0;border-top:1px solid #ffffff22;border-bottom:1px solid #ffffff22;border-radius:0;padding:10px 6px;margin:12px 0;font-size:17px}
#feed .bub.mhCh b{font-family:Charm,Mitr,serif;font-weight:700;font-size:21px;letter-spacing:.01em}
#feed .bub.mhCh .mhChT{width:100%;font-size:12px;opacity:.65;letter-spacing:.06em}
#feed .bub.mhCh .mhChR{font-size:12px;opacity:.6}
#feed .bub.mhTs{text-align:center;opacity:.75;background:none;border:0;font-size:14px}
#modal .mhToc{display:flex;flex-direction:column;gap:4px}
#modal .mhToc>div{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:baseline;padding:6px 8px;border-radius:8px;background:#ffffff0a}
#modal .mhToc span{opacity:.65;font-size:12px;white-space:nowrap}#modal .mhToc small{opacity:.6;white-space:nowrap}
`;D.head.appendChild(st);
// ฟอนต์พู่กันไทย (Charm) โหลดครั้งเดียว
try{if(!D.querySelector('link[data-mhf]')){const l=D.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Charm:wght@400;700&display=swap';l.dataset.mhf=1;D.head.appendChild(l)}}catch(e){}
window._manhua={danmaku,cutIn,chapter,toc,tocNow:()=>{try{if(S&&S.mhC)toc({nm:S.name||'',r:S.mhR|0,a:S.age|0,c:S.mhC.map(c=>[c.n,c.t,c.a]),bm:(S.qBm||[]).slice(-12)},0)}catch(e){}},tog:()=>{LSs('murim_mh',on()?0:1);try{toast(on()?'🎬 โหมดมังฮัว: เปิด':'🎬 โหมดมังฮัว: ปิด')}catch(e){}try{closeM();openMenu()}catch(e){}}};
})()}catch(e){console.error('mh.js',e)}
try{wReady('mh')}catch(e){}
