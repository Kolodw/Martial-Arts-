// ============================================================
// /w/demon.js 😈 มารในใจที่รู้จักชีวิตคุณ (ยุทธภพ/เซียน/เทพ · ชุด "ลึก+เบียว" · ใช้ window._myth)
//  เก็บความทรงจำจริงของชีวิตนี้: ตัวเลือกที่ผู้เล่นกด (ฆ่า/ไว้ชีวิต/หักหลัง/ทิ้ง/สัญญา/รัก/แค้น/หนี) + การสูญเสียคนใกล้ตัวจากบันทึก
//  ทะลวงขั้นใหญ่ (ขั้น 3 ขึ้นไป · ชีวิตละ ≤3 ครั้ง · ห่างกัน ≥5 ปี) → ด่านมารในใจ 3 ฉาก ดึงความทรงจำจริงมาถาม
//  ทุกฉากมี 3 ทาง: ยอมรับ · ปฏิเสธ · ตัดขาด — คำตอบที่ "ถูก" ขึ้นกับชนิดความทรงจำ + ปณิธาน (will.js) และมีคำใบ้ซ่อนในเนื้อเรื่อง
//  ผ่าน 3 = จิตใสกระจ่าง (พลัง/ปัญญา) · พลาด 1 = ผ่านแบบมีแผล · พลาด ≥2 = ตราหลงมาร (S._dmk: แรงขึ้นแต่กรรมดิ่ง มีเสียงกระซิบ ล้างได้ด้วยเหตุการณ์)
//  สถานะ: S._mem [{k,t,a}] ≤30 · S._dmt {n ครั้ง, y ปีล่าสุด}
// ============================================================
try{(()=>{const M=window._myth;if(!M||window._ihd)return;
const {E,R,pk,lg,eff,cine,alive,busy,CN,strip}=M;
const KW=[['kill',/ฆ่า|สังหาร|ปลิดชีพ|ตัดหัว|ไม่ไว้ชีวิต|กวาดล้าง/],['spare',/ไว้ชีวิต|ปล่อยไป|ให้อภัย|ปล่อยเขา|ปล่อยนาง/],['betray',/หักหลัง|ทรยศ|แอบขาย|ใส่ร้าย|โกหก/],['leave',/ทิ้ง|จากไป|ไม่กลับ|หนีไป|ปล่อยให้/],
 ['promise',/สัญญา|สาบาน|รับปาก/],['love',/รัก|แต่งงาน|สารภาพ|ขอแต่ง|จูบ/],['revenge',/แค้น|เอาคืน|ล้างแค้น|ชำระ/],['flee',/หนี|ถอย|ยอมแพ้|ก้มหัว/],['greed',/ขโมย|ปล้น|ยึด|แย่ง|โลภ/]];
const LOSS=/(พ่อ|แม่|ภรรยา|สามี|ลูก|อาจารย์|พี่|น้อง|คนรัก|เพื่อนรัก|ศิษย์)[^<]{0,30}(เสียชีวิต|ตายแล้ว|สิ้นใจ|จากไปอย่างสงบ|ถูกฆ่า)/;
const MEM=()=>{if(!S)return[];S._mem=S._mem||[];return S._mem};
function rec(k,t){const L=MEM();if(L.length&&L[L.length-1].k===k&&(S.age|0)-L[L.length-1].a<2)return;L.push({k,t:strip(t).slice(0,36),a:S.age|0});if(L.length>18)L.splice(0,L.length-18)}
// แต่ละชนิด: ภาพในด่าน · คำถามของมาร · คำตอบที่ใจผ่าน (a ยอมรับ / d ปฏิเสธ / c ตัดขาด) · คำใบ้
const SC={
 kill:{x:m=>`คุณยืนอยู่กลางทุ่งที่มีแต่ศพ ทุกศพหน้าเหมือนคนที่คุณเคยฆ่า คนแรกลุกขึ้นพูดว่า "ตอนอายุ ${m.a} เจ้าเลือก「${E(m.t)}」 เจ้ายังจำได้ไหม"`,q:'"เจ้าเป็นฆาตกร เจ้ารู้ตัวไหม"',ok:{a:1,c:1},hint:'ศพไม่ได้โกรธ มันแค่อยากให้คุณมองตรงๆ'},
 spare:{x:m=>`คนที่คุณเคยไว้ชีวิตเมื่ออายุ ${m.a} ยืนยิ้มอยู่ตรงหน้า ข้างหลังเขามีหลุมศพเรียงยาว "ทั้งหมดนี้ข้าฆ่าหลังจากวันที่เจ้า「${E(m.t)}」"`,q:'"ความเมตตาของเจ้าฆ่าคนมากกว่าดาบของเจ้า"',ok:{a:1,d:1},hint:'ตัวเลขบนป้ายหลุมศพเลือนราง เหมือนมีคนแต่งขึ้น'},
 betray:{x:m=>`ทุกคนที่คุณรู้จักหันหลังให้พร้อมกัน เสียงกระซิบดังรอบตัว "อายุ ${m.a} เจ้า「${E(m.t)}」 ตอนนี้ถึงตาเจ้าบ้าง"`,q:'"คนอย่างเจ้าไม่สมควรมีใครอยู่ข้างๆ"',ok:{a:1},hint:'มีคนหนึ่งในฝูงชนไม่ได้หันหลัง เขารอให้คุณพูดความจริง'},
 leave:{x:m=>`เด็กคนหนึ่งนั่งรออยู่หน้าบ้านที่ไม่มีใครกลับมา เขาเงยหน้า "ตอนอายุ ${m.a} ท่าน「${E(m.t)}」 ข้ารอจนโต…แล้วก็แก่"`,q:'"ถ้าย้อนได้ เจ้าจะกลับมาไหม"',ok:{a:1,c:1},hint:'ประตูบ้านเปิดแง้มไว้ ไม่ได้ล็อก'},
 promise:{x:m=>`โซ่ทองพันรอบข้อมือคุณ ปลายโซ่ผูกกับคำพูดเมื่ออายุ ${m.a}「${E(m.t)}」 "สัญญาที่ไม่ได้ทำ จะกลายเป็นโซ่ที่ฉุดเจ้าลงนรก"`,q:'"เจ้าทำตามสัญญาได้ครบหรือเปล่า"',ok:{a:1,d:1},hint:'โซ่เส้นนี้บางกว่าที่เห็น'},
 love:{x:m=>`คนที่คุณรักเดินมาจับมือ ยิ้มเหมือนวันที่「${E(m.t)}」(อายุ ${m.a}) "อยู่ตรงนี้กับข้าเถอะ ไม่ต้องทะลวงขั้นแล้ว ไม่ต้องสู้อีกแล้ว"`,q:'"เลือกข้า หรือเลือกเส้นทาง"',ok:{c:1,a:1},hint:'มือนั้นเย็นเกินไปสำหรับคนที่มีชีวิต'},
 revenge:{x:m=>`ศัตรูที่คุณแค้นนั่งดื่มชาสบายใจ "อายุ ${m.a} เจ้าตั้งใจ「${E(m.t)}」 แต่ดูสิ ความแค้นทำให้เจ้าได้อะไร"`,q:'"ฆ่าข้าอีกครั้งสิ ถ้าใจเจ้ายังว่างพอ"',ok:{c:1},hint:'ถ้วยชาของเขาไม่มีไอร้อน ไม่มีอะไรตรงนี้เป็นของจริง'},
 flee:{x:m=>`คุณกลายเป็นเด็กอายุ ${m.a} อีกครั้ง ยืนอยู่ตรงจุดที่「${E(m.t)}」 ขาสั่นจนยืนไม่ได้`,q:'"เจ้าก็แค่คนขี้ขลาดที่โชคดี"',ok:{a:1,d:1},hint:'เด็กคนนั้นไม่ได้หนีเพราะกลัว เขาหนีเพื่อจะได้มีวันนี้'},
 greed:{x:m=>`กองสมบัติสูงเท่าภูเขาวางอยู่ตรงหน้า ทุกชิ้นมีชื่อเจ้าของเดิมเขียนไว้ ชิ้นบนสุดคือของที่คุณ「${E(m.t)}」เมื่ออายุ ${m.a}`,q:'"เจ้าได้มาด้วยมือตัวเองจริงหรือ"',ok:{a:1,c:1},hint:'ป้ายชื่อเขียนด้วยหมึกที่ยังไม่แห้ง'},
 loss:{x:m=>`${E(m.t)} ยืนอยู่ตรงหน้า เหมือนวันสุดท้ายก่อนจากไป (ตอนคุณอายุ ${m.a}) "ทำไมวันนั้นเจ้าไม่อยู่ตรงนั้น"`,q:'"เจ้าช่วยได้ แต่เจ้าไม่ได้ช่วย"',ok:{a:1,c:1},hint:'เสียงนั้นเป็นเสียงของคุณเอง ไม่ใช่ของเขา'},
 none:{x:()=>`ไม่มีอะไรเลย มีแต่ความมืด และเงาที่หน้าตาเหมือนคุณ "ชีวิตเจ้าว่างเปล่าจนมารยังไม่มีอะไรจะใช้"`,q:'"เจ้ามีชีวิตอยู่เพื่ออะไร"',ok:{d:1,c:1},hint:'เงาพูดช้ากว่าปากของมันครึ่งจังหวะ'}};
const PATHOK={ken:'c',fire:'c',mercy:'a',slay:'c',free:'c',guard:'a'};
function pick3(){const L=MEM().slice();const out=[];const seen=new Set();for(let i=L.length-1;i>=0&&out.length<3;i--){const m=L[i];if(seen.has(m.k))continue;if(Math.random()<.75||i<3){seen.add(m.k);out.push(m)}}
 while(out.length<3)out.push({k:'none',t:'',a:S.age|0});return out.sort(()=>Math.random()-.5)}
let T=null;
function start(why){if(T||!alive())return;if(busy()){setTimeout(()=>start(why),2500);return}try{M.tip&&M.tip('ihd','😈','มารในใจ','ฉากถามจากสิ่งที่คุณเคยทำจริง · คำใบ้อยู่ในบรรทัดตัวเอียง · ปณิธานช่วยตัดสินได้')}catch(e){}const w=M.wl();T={why,L:pick3(),i:0,f:0,p:w.p||''};S._dmt=S._dmt||{n:0,y:-99};S._dmt.n++;S._dmt.y=S.age|0;
 cine({ic:'😈',pre:why||'ทะลวงขั้นใหญ่',big:'ด่านมารในใจ',sub:'ทุกอย่างที่คุณเคยทำ จะกลับมาถามคุณ',k:'blood',ms:2800});setTimeout(step,500)}
function step(){if(!T)return;if(T.i>=T.L.length)return end();const m=T.L[T.i],s=SC[m.k]||SC.none;
 modal(`<div class="ihW"><div class="ihN">ฉาก ${T.i+1}/3 ${'💀'.repeat(T.f)}</div><p>${s.x(m)}</p><p class="ihQ">${s.q}</p><p class="ihH"><i>${s.hint}</i></p>
 <div class="ihB"><button class="opt" onclick="_ihd.ans('a')">🙏 ยอมรับ<small>"ใช่ นั่นคือข้า"</small></button><button class="opt" onclick="_ihd.ans('d')">✋ ปฏิเสธ<small>"เจ้าไม่ใช่ความจริง"</small></button><button class="opt" onclick="_ihd.ans('c')">⚔️ ตัดขาด<small>ฟันภาพตรงหน้าทิ้ง</small></button></div></div>`,'ihd')}
function ans(k){if(!T)return;const m=T.L[T.i],s=SC[m.k]||SC.none;let ok=!!s.ok[k];if(!ok&&T.p&&PATHOK[T.p]===k&&Math.random()<.5)ok=true;if(!ok)T.f++;
 const res=ok?pk(['ภาพตรงหน้าแตกเป็นเสี่ยงเหมือนกระจก','เสียงนั้นเงียบลง แล้วค่อยๆ จางหาย','คุณหายใจออกยาว อากาศเย็นลงทันที']):pk(['ภาพนั้นหัวเราะ แล้วกลืนคุณลงไปลึกกว่าเดิม','เลือดไหลออกจากจมูกคุณโดยไม่รู้ตัว','คุณได้ยินเสียงตัวเองกรีดร้องอยู่ไกลๆ']);
 const n=document.querySelector('#modal .ihB');if(n)n.innerHTML=`<p class="${ok?'ihOk':'ihNo'}">${ok?'✨':'💀'} ${res}</p><button class="pbtn" onclick="_ihd.next()">ไปต่อ</button>`;if(!ok)try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}}
function next(){if(!T)return;T.i++;step()}
function end(){const f=T.f,why=T.why;T=null;closeM();try{M.stat('ihd',f===0?'pass':f===1?'scar':'fall')}catch(e){}
 if(f===0){cine({ic:'🪷',pre:'ผ่านด่านมารในใจ',big:'จิตใสกระจ่าง',sub:'คุณมองทุกอย่างที่เคยทำได้โดยไม่หลบตา',k:'gold',ms:2800});const t=eff({pw:.12,int:6,hp:10});lg(`🪷 <b>ผ่านด่านมารในใจไม่มีพลาด</b> — ทุกความทรงจำกลายเป็นรากฐาน${t}`,'myth');M.gain(6,'ผ่านมารในใจ');if(S._dmk){S._dmk=0;lg('✨ ตราหลงมารบนหน้าผากจางหายไปพร้อมด่านนี้','epic')}}
 else if(f===1){const t=eff({pw:.05,hp:-10});lg(`😮‍💨 คุณผ่านด่านมาได้ แต่มีบางฉากที่ยังตอบไม่ได้ มันจะกลับมาอีก${t}`,'epic')}
 else{S._dmk=(S._dmk|0)+1;cine({ic:'😈',pre:'พ่ายต่อมารในใจ',big:'ตราหลงมาร',sub:'พลังพุ่งขึ้น…แต่บางอย่างในตัวคุณไม่ใช่ของคุณอีกแล้ว',k:'blood',ms:3000});const t=eff({pw:.15,karma:-25,int:-4});lg(`😈 <b>ตราหลงมาร</b>ปรากฏบนหน้าผาก ใจคุณไม่สั่นอีกแล้ว เพราะมันไม่ได้เป็นของคุณคนเดียว${t}`,'bad');try{M.crack('พ่ายมารในใจ')}catch(e){}}}
function whisper(){const L=['"คนข้างๆ เจ้ากำลังคิดจะหักหลัง"','"ฆ่าเขาซะ แล้วทุกอย่างจะง่ายขึ้น"','"เจ้าไม่จำเป็นต้องนอนหลับอีกแล้ว"','"อีกนิดเดียว เจ้าก็จะไม่ต้องรู้สึกอะไรอีก"'];lg(`<!--fc:dm-->😈 เสียงกระซิบ: <i>${pk(L)}</i>`,'bad')}
function cleanse(){choice('🪷 พระธุดงค์ที่ทางแยก',`พระชราจ้องตราบนหน้าผากคุณนาน "ถ้าเจ้ายังอยากเป็นตัวเอง เจ้าต้องยอมเจ็บอีกครั้ง"`,[
 {_my:1,t:'🙏 ขอให้ท่านช่วย',s:'เจ็บหนัก · ล้างตรา',f(){S._dmk=0;const t=eff({hp:-35,pw:-.08,karma:20});lg(`🪷 คุณนั่งสมาธิกับพระชราเจ็ดวันเจ็ดคืน ตราหลงมารหลุดลอกเหมือนสะเก็ดแผล${t}`,'epic')}},
 {_my:1,t:'🚶 เดินผ่านไป',s:'',f(){lg('🚶 คุณเดินผ่านไป เสียงในหัวหัวเราะชอบใจ','')}}])}
// ---------- เกาะเหตุการณ์ ----------
H.on('life','ihd',()=>{T=null});
H.on('picked','ihd',({title,opt})=>{try{if(!alive()||!CN()||!opt||opt._my)return;const t=strip((opt.t||'')+' '+(opt.s||''));for(const [k,re] of KW)if(re.test(t)){rec(k,opt.t||t);break}}catch(e){}});
H.filter('feed','ihd',a=>{try{if(a&&CN()&&alive()){const h=strip(a.html||'');const m=h.match(LOSS);if(m)rec('loss',m[1]+'ของคุณ')}}catch(e){}return a});
M.onRealm((r0,r1)=>{try{if(!CN()||r1<3)return;const d=S._dmt||{n:0,y:-99};if(d.n>=3||(S.age|0)-d.y<5)return;if(Math.random()<.7)setTimeout(()=>start('ทะลวงสู่ขั้นที่ '+r1),2600)}catch(e){}});
H.on('year','ihd',()=>{try{if(T&&!(modalOpen&&document.getElementById('modal').dataset.k==='ihd'))T=null;if(!alive()||!CN()||!S._dmk)return;if(Math.random()<.18)whisper();else if(Math.random()<.06)setTimeout(()=>{if(!busy())cleanse()},1500)}catch(e){}});
window._ihd={start,ans,next,mem:MEM,cleanse};
const css=document.createElement('style');css.textContent=`
#modal[data-k="ihd"]{background:linear-gradient(180deg,#1a0508,#0b0306)!important;border-color:#7a1020!important}
#modal[data-k="ihd"] .ihW{display:flex;flex-direction:column;gap:8px;color:#f3dede}#modal[data-k="ihd"] .ihN{text-align:center;font-weight:800;color:#ff8a95;letter-spacing:1px}
#modal[data-k="ihd"] .ihW>p{margin:0;line-height:1.65}#modal[data-k="ihd"] .ihQ{font-size:1.15em;font-weight:800;color:#ffb3ba;text-align:center}#modal[data-k="ihd"] .ihH{opacity:.55;font-size:.85em;text-align:center}
#modal[data-k="ihd"] .ihB{display:flex;flex-direction:column;gap:6px}#modal[data-k="ihd"] .ihB .opt small{display:block;opacity:.7}
#modal[data-k="ihd"] .ihOk{color:#ffe08a;text-align:center;font-weight:700}#modal[data-k="ihd"] .ihNo{color:#ff6b7a;text-align:center;font-weight:700}`;
document.head.appendChild(css);
})()}catch(e){console.error('demon.js',e)}
try{wReady('demon')}catch(e){}
