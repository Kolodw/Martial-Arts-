// ============================================================
// /w/q27.js — ชุดอัปเดต ธ.ค. 2026 (ทุกโลก · โหลดหลังเปิดเกม BLOCK q27 ใน app.js)
//  1) 📌 รอคุณอยู่: ชิปข้างชื่อตัวละคร (#islDock 'wt') นับสิ่งที่ค้าง/กำลังนับถอยหลัง → แตะเปิดรายการ + ปุ่มพาไปทำ
//     เรื่องรอตอบ · เกมหยุด · ประตูนรกถัดไป · เควสใกล้หมดเวลา · ด่านข้ามขั้นทะลุฟ้าดารา · สิ่งที่ยังล็อก (บอกเงื่อนไขปลด)
//  2) 🔓 ปลดล็อกใหม่กลางชีวิต: ทุก 3 ปี เปิดเมนูเดิมแบบไม่วาดจอ (เปิด-เก็บ-ปิดในงานเดียว) เก็บรายการปุ่ม
//     ปุ่มที่ไม่เคยมีในชีวิตนี้ → แจ้ง Dynamic Island + ป้าย "ใหม่" ในเมนู (w/mnu2.js อ่าน window._m2isFresh) จนกว่าจะกดเข้า
//     สถานะ S._q27 = {k:[คีย์ที่เคยเห็น], f:{คีย์:ชื่อ}}
//  3) 🏆 ลีกชะตาประจำสัปดาห์: แทรกในหน้า 📅 ชะตาประจำวัน (modal 'daily2') จาก ?a=dlwk · ระดับ ทองแดง/เงิน/ทอง/ตำนาน
//  4) 📖 บันทึกชีวิต: ช่องค้นหา (S.key + ฟีดที่ยังอยู่บนจอ) + แถบทศวรรษ แตะเพื่อกรอง (ห่อ openLifeLog)
// ============================================================
try{(()=>{
const $$=id=>document.getElementById(id),E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[&<>"']/g,'')}};
const strip=t=>String(t||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
const alive=()=>!!(typeof S!=='undefined'&&S&&S.alive);
const N=n=>{try{return fmt(n)}catch(e){return String(n)}};

// ---------- 1) 📌 รอคุณอยู่ ----------
function sky(){try{return S.mw&&S.mw.sky&&window._sky?_sky.SK():null}catch(e){return null}}
function items(){const L=[];if(!alive())return L;
 const c=choice&&choice._cur;
 if(c&&!(modalOpen&&$$('modal')&&$$('modal').dataset.k==='choice'))L.push({ic:'📩',t:'มีเรื่องรอคุณตอบ',d:`“${strip(c.title).slice(0,46)}” — เวลาจะเดินต่อเมื่อคุณเลือก`,b:'ไปตอบ',f:()=>{closeM();setTimeout(()=>{try{openPend()}catch(e){}},60)},w:1});
 if(paused&&!c&&!modalOpen)L.push({ic:'⏸️',t:'เกมหยุดอยู่',d:'เวลาไม่เดินจนกว่าจะกดเล่นต่อ',b:'▶ เล่นต่อ',f:()=>{try{_pzRes('ผู้เล่นกดเล่นต่อจาก 📌',1)}catch(e){paused=false}closeM();render()},w:1});
 try{const h=S.hell;if(h&&S.ch==='hell'&&h.lv<18&&h.next!=null){const n=h.next-S.age;
  L.push(n<=0&&c?{ic:'🔥',t:`ประตูนรกชั้น ${h.lv+1} พร้อมเปิดแล้ว`,d:'ตอบเรื่องที่ค้างอยู่ก่อน ประตูถึงจะมา',b:'ไปตอบ',f:()=>{closeM();setTimeout(()=>{try{openPend()}catch(e){}},60)},w:1}
   :{ic:'🔥',t:`ประตูนรกชั้น ${h.lv+1}`,d:n>0?`อีก ${n} ปี ประตูจะเปิดเอง (ไม่ได้ค้าง)`:'จะเปิดในปีนี้',tm:Math.max(0,n)})}}catch(e){}
 try{const K=sky();if(K&&K.rk>=0){const R=_sky.RK;if(K.sub>=10&&K.rk<R.length-1){let ok=false;try{ok=R[K.rk].g(K)}catch(e){}if(!ok)L.push({ic:'🔑',t:'ด่านข้ามขั้นยังไม่ผ่าน',d:`ต้อง: ${strip(R[K.rk].gate)}`,b:'🧭 ดูวิธี',f:()=>{try{whyStuck()}catch(e){}},w:1})}
  if(!K.rule)L.push({ic:'🏛️',t:'จัดการนคร (ยังล็อก)',d:(K.rk|0)>=6?'ฝึกให้เต็มขั้นจนเหตุการณ์ “บัลลังก์ว่าง” ขึ้น แล้วชนะให้ได้':'ปลดเมื่อถึงขั้นผู้ข้ามทะเลเพลิงและครองนครได้',lk:1})}}catch(e){}
 try{(typeof questList==='function'?questList():[]).forEach(q=>{const m=/เหลือ (\d+) ปี/.exec(strip(q.p));if(m&&+m[1]<=3&&!/✅/.test(q.p))L.push({ic:q.ic||'⏳',t:strip(q.n).slice(0,40),d:`เหลือ ${m[1]} ปี · ${strip(q.p).slice(0,60)}`,b:'ดูเควส',f:()=>{try{openQuests()}catch(e){}},tm:+m[1]})})}catch(e){}
 return L}
function cnt(L){return L.filter(x=>!x.lk).length}
window.waitOpen=function(){try{const L=items();window._wtL=L;const act=L.filter(x=>!x.lk),lk=L.filter(x=>x.lk);
 const row=(x,i)=>`<div class="wtR${x.w?' w':''}"><span class="ic">${x.ic}</span><div><b>${E(x.t)}</b><small>${E(x.d)}</small></div>${x.b?`<button class="sysb" onclick="window._wtL[${i}].f()">${E(x.b)}</button>`:''}</div>`;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📌 รอคุณอยู่</h3><p class="tag2">ทุกอย่างที่กำลังรอคุณ หรือกำลังนับถอยหลังในชีวิตนี้</p>
 ${act.length?act.map(x=>row(x,L.indexOf(x))).join(''):'<p class="tag2" style="text-align:center;padding:10px 0">✅ ตอนนี้ไม่มีอะไรค้าง เวลาเดินตามปกติ</p>'}
 ${lk.length?`<h5 style="margin:10px 0 4px">🔒 ยังล็อกอยู่</h5>${lk.map(x=>row(x,L.indexOf(x))).join('')}`:''}
 <button class="gbtn" style="width:100%;margin-top:10px" onclick="closeM();setTimeout(()=>{try{whyStuck()}catch(e){}},60)">🧭 ยังติดอยู่? ตรวจเกมค้าง</button>`,'wait')}catch(e){console.error('waitOpen',e)}};
let _wtSig='';
setInterval(()=>{try{if(!alive()||typeof islChipX!=='function'){if(typeof islChipOff==='function'&&_wtSig){islChipOff('wt');_wtSig=''}return}
 const L=items(),n=cnt(L),urg=L.some(x=>x.w);const sig=n+'|'+urg;
 if(!n){if(_wtSig){islChipOff('wt');_wtSig=''}return}
 const c=islChipX('wt','📌',String(n),waitOpen);if(c){c.style.pointerEvents='auto';c.classList.toggle('wtU',urg)}_wtSig=sig}catch(e){}},1500);

// ---------- 2) 🔓 ปลดล็อกใหม่กลางชีวิต ----------
const Q=()=>{if(!S)return null;const q=S._q27||(S._q27={k:[],f:{},y:-9});q.k=q.k||[];q.f=q.f||{};return q};
window._m2isFresh=k=>{try{const q=S&&S._q27;return !!(q&&q.f&&q.f[k])}catch(e){return false}};
window._m2unfresh=k=>{try{const q=S&&S._q27;if(q&&q.f)delete q.f[k]}catch(e){}};
const SKIPK=/claimAll|toTitle|endLifeAsk|saveGame|openUpdate|openReport|openFeedback|mUISet|ตั้งค่า/;
let scanning=0;
function scan(force){const q=Q();if(!q||!alive())return;if(!force&&S.age-q.y<3)return;
 if(scanning||modalOpen||(choice&&choice._cur)||typeof window._m2harvest!=='function'||document.hidden)return;
 scanning=1;q.y=S.age;let L=[];const p0=paused;
 try{openMenu();const m=$$('modal');if(m&&m.dataset.k==='menu')L=window._m2harvest(m)}catch(e){}
 finally{try{closeM()}catch(e){}paused=p0;scanning=0}
 if(!L.length)return;
 const keys=L.filter(x=>!['set','foot'].includes(x.cat)&&!x.today&&!SKIPK.test(x.key)).map(x=>[x.key,x.lab]);
 const first=!q.k.length,known=new Set(q.k),fresh=keys.filter(([k])=>!known.has(k));
 fresh.forEach(([k])=>q.k.push(k));if(q.k.length>600)q.k=q.k.slice(-600);
 if(first||!fresh.length)return;
 fresh.forEach(([k,l])=>{q.f[k]=l});
 const nm=fresh.map(x=>x[1]).slice(0,3).join(' · ');
 try{island({big:1,ic:'🔓',h:fresh.length>1?`ปลดล็อกใหม่ ${fresh.length} อย่าง`:'ปลดล็อกระบบใหม่',t:nm+(fresh.length>3?' …':''),kind:'gold',ms:5200,btns:[{t:'เปิดเมนูดู',f:()=>{try{openMenu()}catch(e){}}}]})}catch(e){}
 try{log(`🔓 <b>ปลดล็อกใหม่</b>: ${E(nm)}${fresh.length>3?' และอื่นๆ':''} — ดูได้ใน ☰ เมนู (มีป้าย “ใหม่”)`,'epic')}catch(e){}}
window._q27scan=scan;
{const _py=passYear;passYear=function(){const a=S&&S.age;const r=_py.apply(this,arguments);try{if(alive()&&S.age!==a)setTimeout(()=>{try{scan()}catch(e){}},900)}catch(e){}return r}}

// ---------- 3) 🏆 ลีกชะตาประจำสัปดาห์ ----------
const TIER=[['🥉','ทองแดง','#c98a5a'],['🥈','เงิน','#c9d2e0'],['🥇','ทอง','#ffd56a'],['👑','ตำนาน','#ff9ae8']];
let WK=null,WKt=0,WKbusy=0;
async function wkLoad(){if(typeof onlineOK==='undefined'||!onlineOK)return null;if(WK&&Date.now()-WKt<60000)return WK;if(WKbusy)return WK;WKbusy=1;try{const j=await api('dlwk');if(j&&j.wk){WK=j;WKt=Date.now()}}catch(e){}WKbusy=0;return WK}
function wkHtml(j){if(!j)return'<div class="dlW"><b>🏆 ลีกประจำสัปดาห์</b><p class="tag2">กำลังโหลด… (ต้องต่อออนไลน์)</p></div>';
 const me=j.me,T=me&&me.tier!=null?TIER[me.tier]:null;
 return `<div class="dlW"><div class="hd"><b>🏆 ลีกประจำสัปดาห์</b><small>รวม ${j.days}/7 วัน · ${N(j.n)} คน · รีเซ็ตทุกวันจันทร์</small></div>
 ${me?`<div class="me" style="--c:${T[2]}"><span class="tb">${T[0]}</span><div><b>ลีก${T[1]} · อันดับ ${N(me.rank)}</b><small>${N(me.p)} แต้ม จาก ${me.d} วัน</small></div></div>`:'<p class="tag2">ยังไม่มีแต้มสัปดาห์นี้ — จบชะตาวันนี้เพื่อเข้าลีก</p>'}
 ${j.top&&j.top.length?`<div class="lb">${j.top.slice(0,5).map((x,i)=>`<div class="r ${x.me?'me':''}"><span class="n">${i+1}</span><span class="x">${E(x.n)}</span><span class="s">${N(x.p)} แต้ม · ${x.d} วัน</span></div>`).join('')}</div>`:''}

 <p class="tag2">แต้มต่อวัน = 10 + สูงสุด 90 ตามจำนวนคนที่คุณชนะในวันนั้น · ตำนาน 5% แรก · ทอง 20% · เงิน 50%</p></div>`}
function chBtn(m,j){try{if(!j||!j.ych||!j.ych.l||m.querySelector('.dlChB'))return;const it=[...m.querySelectorAll('.item')].find(x=>/แชมป์เมื่อวาน/.test(x.textContent));if(!it)return;it.insertAdjacentHTML('beforeend',` <button class="sysb dlChB" onclick="closeM();setTimeout(()=>openLifeView('${E(j.ych.l)}'),80)">📖 ดูชีวิตแชมป์</button>`)}catch(e){}}
function wkInject(){{const m0=$$('modal');if(m0&&modalOpen&&m0.dataset.k==='daily2'&&WK)chBtn(m0,WK)}const m=$$('modal');if(!m||!modalOpen||m.dataset.k!=='daily2'||m.querySelector('.dlW'))return;const a=m.querySelector('.dlS');if(!a)return;
 a.insertAdjacentHTML('afterend',wkHtml(WK));if(!WK||Date.now()-WKt>60000)wkLoad().then(j=>{const x=m.querySelector('.dlW');if(x&&j&&m.dataset.k==='daily2'){x.outerHTML=wkHtml(j);chBtn(m,j)}})}
setInterval(()=>{try{wkInject()}catch(e){}},500);

// ---------- 4) 📖 บันทึกชีวิต: ค้นหา + ทศวรรษ ----------
let LQ='',LD=null;
function llList(){const k=(S.key||[]).map(t=>{const m=/^(\d+) ปี — ([\s\S]*)$/.exec(t);return m?{a:+m[1],t:m[2],s:'k'}:null}).filter(Boolean);
 const q=LQ.trim().toLowerCase();let L=k;
 if(q){const seen=new Set(k.map(x=>strip(x.t)));const fd=[];let age=null;document.querySelectorAll('#feed > *').forEach(e=>{if(e.classList.contains('yr')){const m=/(\d[\d,]*)/.exec(e.textContent);age=m?+m[1].replace(/,/g,''):age;return}const t=strip(e.innerHTML);if(t&&!seen.has(t))fd.push({a:age,t:E(t),s:'f'})});L=k.concat(fd).filter(x=>strip(x.t).toLowerCase().includes(q))}
 if(LD!=null)L=L.filter(x=>x.a!=null&&Math.floor(x.a/10)*10===LD);return L}
function llPaint(){const box=$$('llRes');if(!box)return;const L=llList();
 box.innerHTML=L.length?L.slice().reverse().slice(0,200).map(x=>`<div class="item" style="padding:6px 8px">${x.a!=null?`<b class="px">${x.a}</b> · `:''}${x.t}${x.s==='f'?' <small class="tag2">(ฟีด)</small>':''}</div>`).join(''):'<p class="tag2">ไม่เจอ ลองคำอื่น หรือแตะทศวรรษอีกครั้งเพื่อยกเลิก</p>';
 document.querySelectorAll('#llDec button').forEach(b=>b.classList.toggle('on',+b.dataset.d===LD))}
window._llQ=v=>{LQ=v;llPaint()};window._llD=d=>{LD=LD===d?null:d;llPaint()};
{const _ol=openLifeLog;openLifeLog=function(f){LQ='';LD=null;const r=_ol.apply(this,arguments);try{const m=$$('modal');if(!m||!S)return r;const list=[...m.children].find(x=>x.style&&/max-height/.test(x.getAttribute('style')||''));if(!list)return r;
  const K=(S.key||[]).map(t=>+(/^(\d+) ปี/.exec(t)||[])[1]).filter(x=>!isNaN(x)),D={};K.forEach(a=>{const d=Math.floor(a/10)*10;D[d]=(D[d]||0)+1});const ds=Object.keys(D).map(Number).sort((a,b)=>a-b),mx=Math.max(1,...Object.values(D));
  const dec=ds.length>1&&ds.length<=40?`<div id="llDec">${ds.map(d=>`<button data-d="${d}" onclick="_llD(${d})" title="อายุ ${d}–${d+9}"><i style="height:${Math.round(6+22*D[d]/mx)}px"></i><span>${d>=1000?N(d):d}</span></button>`).join('')}</div>`:'';
  list.insertAdjacentHTML('beforebegin',`<label class="llS">🔎<input type="search" placeholder="ค้นหาในบันทึก เช่น ชื่อคน คัมภีร์ แต่งงาน" oninput="_llQ(this.value)"></label>${dec}`);list.id='llRes'}catch(e){console.error('llx',e)}return r}}

// ---------- 5) ▴ ย่อแผงสถานะ (ทุกโลกทุกโหมด · มือถือ/แท็บเล็ต) ----------
// เดิมเปิดแผงค่าสถานะ (#detail) แล้วปิดได้ทางเดียวคือแตะหัวการ์ดซ้ำ ซึ่งบนมือถือแตะแรกถูกใช้ขยายหัวการ์ด → ผู้เล่นปิดไม่เป็น แผงบังฟีด
window.detailClose=function(){try{detailOpen=false;render();const g=$$('game');if(g)g.scrollTop=0;const f=$$('feed');if(f)f.scrollIntoView({block:'nearest'})}catch(e){}};
setInterval(()=>{try{const d=$$('detail');if(!d)return;const show=!(typeof deskOn!=='undefined'&&deskOn)&&getComputedStyle(d).display!=='none';let b=d.querySelector(':scope>.dtX');
 if(!show){if(b)b.remove();return}if(!b){b=document.createElement('button');b.type='button';b.className='dtX';b.textContent='▴ ย่อแผงสถานะ';b.onclick=ev=>{ev.stopPropagation();detailClose()};d.prepend(b)}else if(d.firstElementChild!==b)d.prepend(b)}catch(e){}},400);
const css=document.createElement('style');css.textContent=`
.wtR{display:flex;gap:10px;align-items:center;padding:9px 10px;margin:6px 0;border-radius:12px;border:1px solid var(--line,#3a3354);background:#ffffff08}
.wtR.w{border-color:#e8b83a;box-shadow:0 0 0 1px #e8b83a55}.wtR .ic{font-size:22px;flex:none}.wtR>div{flex:1;min-width:0}.wtR small{display:block;opacity:.8;font-size:12px;line-height:1.35}.wtR .sysb{flex:none;white-space:nowrap}
#islDock .islChip[data-k="wt"].wtU{box-shadow:0 0 0 2px #e8b83a}
.dlW{margin:8px 0 10px;padding:12px;border-radius:14px;border:1.5px solid #6a5aa8;background:linear-gradient(160deg,#1d1840,#100d24);color:#efe8ff}
.dlW .hd{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap}.dlW .hd small{opacity:.7;font-size:11.5px}
.dlW .me{display:flex;gap:10px;align-items:center;margin:8px 0;padding:8px 10px;border-radius:12px;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}
.dlW .me .tb{font-size:28px}.dlW .me small{display:block;opacity:.8}
.dlW .lb .r{display:flex;gap:8px;align-items:center;padding:4px 6px;font-size:13px;border-bottom:1px dashed #ffffff22}.dlW .lb .r.me{background:#ffd56a22;border-radius:8px}
.dlW .lb .n{width:20px;text-align:center;font-weight:800}.dlW .lb .x{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dlW .lb .s{font-size:12px;opacity:.85;white-space:nowrap}
.dlW .ch{margin-top:8px;padding:8px 10px;border-radius:10px;background:#ffd56a18;border:1px solid #ffd56a55;font-size:13px}.dlW .ch small{display:block;opacity:.75}.dlW .ch .sysb{margin-top:6px}
.dlW .tag2{color:#cfc6ee!important;margin-top:6px;font-size:11.5px}
.llS{display:flex;align-items:center;gap:6px;margin:0 0 8px;padding:0 10px;height:40px;border-radius:12px;border:1px solid var(--line,#555);background:#00000022}
.llS input{flex:1;min-width:0;border:0!important;background:transparent!important;outline:0;font:inherit;color:inherit;box-shadow:none!important;margin:0!important;height:auto!important}
#llDec{display:flex;gap:3px;align-items:flex-end;overflow-x:auto;padding:2px 0 6px;margin-bottom:6px;scrollbar-width:thin}
#llDec button{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:transparent;font:inherit;font-size:10.5px;color:inherit;opacity:.75;padding:0 2px;cursor:pointer}
#detail>.dtX{display:block;width:100%;margin:6px 0 4px;padding:9px;border-radius:12px;border:1.5px solid var(--line,#3a3354);background:#ffffff0d;color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer}
/* 🎮 มินิเกมทุกโลกบนมือถือ: กันแตะเร็วๆ แล้ว iOS ซูมจอ/เลือกข้อความ/เด้งเมนูกดค้าง (ทำให้ 'กดไม่ติด') */
#modal[data-k="qigame"] button,#modal[data-k="qigame"] [onclick],#modal[data-k="fanmg"] button,#modal[data-k="fanmg"] [onclick],#modal[data-k="mhmg"] button,#modal[data-k="mhmg"] [onclick],#modal[data-k="skymg"] button,#modal[data-k="skymg"] [onclick],#modal[data-k="mg"] button,#modal[data-k="mg"] [onclick],#modal[data-k="fogmg"] button,#modal[data-k="fogmg"] [onclick],#modal[data-k="chmg"] button,#modal[data-k="chmg"] [onclick],#modal[data-k="c2mg"] button,#modal[data-k="c2mg"] [onclick]{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#modal[data-k="qigame"] .skBig,#modal[data-k="fanmg"] .skBig,#modal[data-k="mhmg"] .skBig,#modal[data-k="skymg"] .skBig,#modal[data-k="mg"] .skBig,#modal[data-k="fogmg"] .skBig,#modal[data-k="chmg"] .skBig,#modal[data-k="c2mg"] .skBig{touch-action:none}
#llDec button i{display:block;width:16px;border-radius:4px 4px 1px 1px;background:var(--ink,#c9a24a);opacity:.6}#llDec button.on{opacity:1}#llDec button.on i{opacity:1;box-shadow:0 0 0 2px #e8b83a}
`;document.head.appendChild(css);
window._q27={items,scan,wkLoad,wkHtml};
})()}catch(e){console.error('q27',e)}
wReady('q27');
