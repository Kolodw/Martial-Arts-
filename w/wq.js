/* 🏆 ทำเนียบประจำโลก · 👣 เกิดตามรอย · 📅 โจทย์ประจำสัปดาห์ (แทนลานประลองที่เอาออก)
   ข้อมูลขึ้นเซิร์ฟเวอร์ผ่าน det ของชีวิต (w/wg.js แนบ d.wb / d.wq / d.tr) → api: wb · wq · trc
   หน้าจอ: #modal[data-k="wb"] / [data-k="wq"] · คอม ≥900px กว้างขึ้นเป็น 2 คอลัมน์ */
try{(()=>{
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}};
const F=n=>{try{return fmt(n)}catch(e){return String(n)}};
const alive=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const WL=[['murim','⚔️','ยุทธภพ','ขั้นและพลังรวม'],['xian','☁️','เซียน','ขั้นและพลังรวม'],['god','🌟','แดนเทพ','ขั้นและพลังรวม'],['beast','🐉','สัตว์อสูร','ขั้นและพลังรวม'],['soul','⭕','ดวงจิต','ระดับจิต + วงแหวน'],['loop','🔁','ย้อนกาล','อายุที่รอด (หลุดพ้นนำหน้า)'],['hell','🔥','อเวจี','ชั้นนรกที่ผ่าน'],['sky','🌠','ทะลุฟ้า','ขั้นและพลังรวม'],['fog','🌉','ม่านหมอก','ธรณี + หลักยึด'],['fan','✨','แฟนตาซี','เลเวล'],['ani','🐾','สัตว์ยุคปัจจุบัน','ชื่อเสียง'],
 ['mw_normal','🏙️','คนธรรมดา','เงินที่มี'],['mw_hunter','🌀','ฮันเตอร์','แรงก์ + พลังฮันเตอร์'],['mw_under','🌃','โลกใต้ดิน','ย่านที่คุม + อิทธิพล'],['mw_ghost','👻','ผีไทย','คดีที่ปิด + บารมี'],['mw_loop','🔂','วนลูป','เบาะแส + ความทรงจำ'],['mw_zombie','🧟','ซอมบี้','คนในที่พัก + เสบียง'],['mw_tower','🏰','หอคอย','ชั้นที่ปีนถึง'],['mw_game','🎮','ระบบเกม','เลเวล'],['mw_gatewon','💀','เกตชนะ','พื้นที่ยึดคืน'],['mw_doom','☄️','วันสิ้นโลก','รอด + เตรียมตัว']];
const WN=k=>WL.find(x=>x[0]===k)||WL[0];
const myW=()=>{try{const b=window._wbOf&&_wbOf();return b&&b.w}catch(e){return null}};
const avOf=(i,me)=>me?'🫵':['🥇','🥈','🥉'][i]||'';

/* ---------- CSS (ขึ้นต้นด้วยตัวจับของตัวเองทุกข้อ) ---------- */
const st=document.createElement('style');st.textContent=`
#modal[data-k="wb"],#modal[data-k="wq"]{--wqG:#e8b84a;--wqGl:#ffe08a;--wqC:#ffffff0d;--wqB:#ffffff1f;--wqT2:#c8bfe6}
#modal[data-k="wb"] .wqTop,#modal[data-k="wq"] .wqTop{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}
#modal[data-k="wb"] .wqTop button,#modal[data-k="wq"] .wqTop button{min-height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--wqB);background:var(--wqC);color:inherit;font-weight:700;font-size:13px;cursor:pointer}
#modal[data-k="wb"] .wqTop button.on,#modal[data-k="wq"] .wqTop button.on{background:var(--wqG);border-color:var(--wqG);color:#2a1c00}
#modal[data-k="wb"] .wbG,#modal[data-k="wq"] .wbG{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
#modal[data-k="wb"] .wbW{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
#modal[data-k="wb"] .wbW button{flex:none;min-height:38px;padding:0 12px;border-radius:999px;border:1px solid var(--wqB);background:transparent;color:inherit;font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer}
#modal[data-k="wb"] .wbW button.on{background:#ece6ff;color:#17142a;border-color:#ece6ff;font-weight:800}
#modal[data-k="wb"] .wbW .wbMine{border-color:var(--wqG)}
#modal[data-k="wb"] .wbCur,#modal[data-k="wq"] .wqCard{padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#ffffff12,#ffffff04);border:1px solid #e8b84a55}
#modal[data-k="wb"] .wbCur b.t{display:block;font-size:17px;color:var(--wqGl)}
#modal[data-k="wb"] .wbCur small,#modal[data-k="wq"] .wqCard small{display:block;font-size:12px;color:var(--wqT2);margin-top:2px}
#modal[data-k="wb"] .wbPod,#modal[data-k="wq"] .wbPod{display:flex;align-items:flex-end;justify-content:center;gap:8px;padding:4px 0}
#modal[data-k="wb"] .wbPod>div,#modal[data-k="wq"] .wbPod>div{flex:1;max-width:150px;display:flex;flex-direction:column;align-items:center;min-width:0;cursor:default}
#modal[data-k="wb"] .wbPod>div.click,#modal[data-k="wq"] .wbPod>div.click{cursor:pointer}
#modal .wbPod .nm{font-weight:800;font-size:13px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:4px}
#modal .wbPod .vv{font-size:12px;color:var(--c);font-weight:700;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbPod .base{margin-top:6px;width:100%;border-radius:10px 10px 4px 4px;background:var(--wqC);border:1px solid var(--c);display:flex;justify-content:center;padding-top:6px;box-sizing:border-box;font-weight:800;font-size:13px;color:var(--c)}
#modal .wbPod .md{font-size:30px;line-height:1}
#modal[data-k="wb"] .wbL,#modal[data-k="wq"] .wbL{display:flex;flex-direction:column;gap:6px}
#modal .wbL .r{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:var(--wqC);border:1px dashed var(--wqB);min-height:44px;box-sizing:border-box}
#modal .wbL .r.click{cursor:pointer}#modal .wbL .r.click:hover{border-color:var(--wqG)}
#modal .wbL .r.me{border:2px solid var(--wqG);background:#e8b84a1a}
#modal .wbL .rk{width:30px;text-align:center;font-weight:800;color:var(--wqT2);font-size:13px;flex:none}
#modal .wbL .mid{flex:1;min-width:0}#modal .wbL .mid b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbL .mid small{display:block;font-size:12px;color:var(--wqT2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbL .vv{font-weight:800;color:var(--wqGl);font-size:13px;text-align:right;flex:none;max-width:42%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbMeBox{margin-top:4px;padding:10px 12px;border-radius:14px;border:2px solid var(--wqG);background:#e8b84a14;font-size:13px}
#modal .wbEmpty{padding:18px 10px;text-align:center;color:var(--wqT2);font-size:13px;border:1px dashed var(--wqB);border-radius:14px}
#modal[data-k="wq"] .wqCard{background:linear-gradient(160deg,#1f3a2a99,#ffffff06 70%);border:2px solid #6fd39a}
#modal[data-k="wq"] .wqCard .wk{display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:700;color:#9ff0c0}
#modal[data-k="wq"] .wqCard h4{margin:6px 0 2px;font-size:21px;line-height:1.3;color:#fff}
#modal[data-k="wq"] .wqCard p{margin:4px 0 0;font-size:13px;color:#cfe9da;line-height:1.55}
#modal[data-k="wq"] .wqChips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#modal[data-k="wq"] .wqChips span{padding:4px 10px;border-radius:999px;background:#00000040;font-size:12px}
#modal[data-k="wq"] .wqGo{margin-top:12px;width:100%;min-height:50px;border-radius:14px;border:0;background:linear-gradient(180deg,#9ff0c0,#4fbf86);color:#0d2a1a;font-weight:800;font-size:17px;box-shadow:0 3px 0 #2e7d55;cursor:pointer}
#modal[data-k="wq"] .wqGo:disabled{opacity:.6;cursor:not-allowed}
#modal[data-k="wq"] .wqSt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#modal[data-k="wq"] .wqSt div{padding:8px;border-radius:12px;background:var(--wqC);text-align:center}
#modal[data-k="wq"] .wqSt b{display:block;font-size:16px;color:var(--wqGl)}#modal[data-k="wq"] .wqSt small{font-size:12px;color:var(--wqT2)}
#modal[data-k="wq"] .wqNx{font-size:12px;color:var(--wqT2);text-align:center;padding:4px}
#modal .wqH4{margin:4px 0 0;font-size:15px}
@media(min-width:900px){
 #modal[data-k="wb"],#modal[data-k="wq"]{width:min(1040px,calc(100vw - 40px))!important;max-width:none!important;max-height:88vh!important;max-height:88dvh!important}
 #modal[data-k="wb"] .wbG{grid-template-columns:200px minmax(0,1fr);align-items:start}
 #modal[data-k="wb"] .wbW{flex-direction:column;overflow:visible;position:sticky;top:0}
 #modal[data-k="wb"] .wbW button{width:100%;text-align:left;border-radius:12px}
 #modal[data-k="wb"] .wbMain{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:12px;align-items:start}
 #modal[data-k="wb"] .wbMain .wbCur{grid-column:1/-1}
 #modal[data-k="wq"] .wbG{grid-template-columns:minmax(0,380px) minmax(0,1fr);align-items:start}
}
#trCard{margin:10px 0;padding:12px 14px;border-radius:16px;background:linear-gradient(160deg,#3a2a12cc,#22182ccc);border:2px solid #e8b84a}
#trCard b.t{display:block;font-size:17px;color:#ffe08a}#trCard p{margin:4px 0 0;font-size:13px;line-height:1.55;color:#eadfc4}
#trCard label{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 10px;margin-top:6px;border-radius:10px;background:#00000033;font-size:13px;cursor:pointer}
#trCard input{width:18px;height:18px;accent-color:#e8b84a;flex:none}
#trCard .go{margin-top:10px;width:100%;min-height:48px;border-radius:14px;border:0;background:linear-gradient(180deg,#ffd76a,#e8a92c);color:#3a2400;font-weight:800;font-size:16px;box-shadow:0 3px 0 #a8701a;cursor:pointer}
#trCard small{display:block;margin-top:6px;text-align:center;font-size:12px;color:#d6c7a0}
.trEnd{margin:10px 0;padding:12px;border-radius:16px;border:2px solid #e8b84a;background:#e8b84a12}
.trEnd h4{margin:0;font-size:17px;color:#ffe08a}.trEnd .sc{font-size:13px;opacity:.85;margin:2px 0 8px}
.trEnd .rw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,1fr);gap:6px;align-items:center;padding:7px 10px;margin-top:5px;border-radius:10px;background:#ffffff0d;font-size:13px}
.trEnd .rw .k{text-align:center;opacity:.85;font-size:12px}.trEnd .rw .a{font-weight:700}.trEnd .rw .b{text-align:right;font-weight:700}
.trEnd .rw .w{color:#7ad0ff}.trEnd .rw .l{opacity:.6}.trEnd .rw .g{color:#ffe08a}
.trEnd .bt{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.trEnd .bt button{flex:1;min-width:140px;min-height:44px}
@media(prefers-reduced-motion:reduce){#modal[data-k="wb"] *,#modal[data-k="wq"] *{transition:none!important;animation:none!important}}`;document.head.appendChild(st);

/* ---------- 🏆 ทำเนียบประจำโลก ---------- */
const WB={w:null,p:'m',c:{}};
const rowsH=(L,fmtV,me)=>L.map((e,i)=>`<div class="r${e.lid?' click':''}${e.me?' me':''}"${e.lid?` role="button" tabindex="0" onclick="openLifeView('${E(e.lid)}')"`:''}><span class="rk">${i+4}</span><div class="mid"><b>${E(e.n)}${e.me?' · คุณ':''}</b><small>${E(e.d||('อายุ '+F(e.a)+' ปี'))}</small></div><span class="vv">${E(fmtV(e))}</span></div>`).join('');
const podH=(T,fmtV)=>{const cols=['#ffd54a','#c9ccd4','#e0a070'],h=[84,64,52];return`<div class="wbPod">${[1,0,2].filter(i=>T[i]).map(i=>{const e=T[i];return`<div class="${e.lid?'click':''}" style="--c:${cols[i]}"${e.lid?` role="button" tabindex="0" onclick="openLifeView('${E(e.lid)}')"`:''}><span class="md" aria-hidden="true">${['🥇','🥈','🥉'][i]}</span><span class="nm">${E(e.n)}${e.me?' (คุณ)':''}</span><span class="vv">${E(fmtV(e))}</span><span class="base" style="height:${h[i]}px">${i+1}</span></div>`}).join('')}</div>`};
async function wbOpen(w){if(w)WB.w=w;if(!WB.w)WB.w=myW()||'murim';const W0=WN(WB.w),mine=myW();
 const chips=WL.map(x=>`<button class="${x[0]===WB.w?'on':''}${x[0]===mine?' wbMine':''}" onclick="wbOpen('${x[0]}')">${x[1]} ${x[2]}</button>`).join('');
 const top=`<button class="xbtn" onclick="closeM()" aria-label="ปิด">✕</button><h3>🏆 ทำเนียบประจำโลก</h3><p class="tag2">อันดับแยกตามโลก วัดด้วยค่าของโลกนั้นเอง · เก็บชีวิตที่ดีที่สุดของแต่ละคน · รีเซ็ตทุกต้นเดือน</p>
 <div class="wqTop"><button class="${WB.p==='m'?'on':''}" onclick="WB_p('m')">🌙 เดือนนี้</button><button class="${WB.p==='pm'?'on':''}" onclick="WB_p('pm')">⏮️ เดือนก่อน</button><button onclick="wqOpen()">🗓️ โจทย์ประจำสัปดาห์</button><button onclick="openOnline('board')">🏆 ทำเนียบรวม</button></div>`;
 const cur=`<div class="wbCur"><b class="t">${W0[1]} ${E(W0[2])}</b><small>วัดจาก <b>${E(W0[3])}</b>${mine===WB.w?' · ชีวิตที่คุณเล่นอยู่อยู่ในโลกนี้':''}</small></div>`;
 const shell=body=>modal(top+`<div class="wbG"><nav class="wbW" aria-label="เลือกโลก">${chips}</nav><div class="wbMain">${cur}${body}</div></div>`,'wb');
 const key=WB.w+':'+WB.p,c=WB.c[key];
 if(!c||Date.now()-c.t>60000){shell('<div class="wbEmpty">กำลังโหลด…</div>');try{const j=await api('wbd',{w:WB.w,p:WB.p});WB.c[key]={t:Date.now(),j}}catch(e){if($('modal').dataset.k==='wb')shell(`<div class="wbEmpty">โหลดทำเนียบไม่ได้ ${(typeof onlineOK!=='undefined'&&!onlineOK)?'(ยังไม่ได้เชื่อมต่อออนไลน์)':''}<br><button class="gbtn" style="margin-top:8px" onclick="wbOpen()">ลองใหม่</button></div>`);return}
  if($('modal').dataset.k!=='wb')return;if(WB.w+':'+WB.p!==key)return}
 const j=WB.c[key].j,T=j.top||[],fv=e=>e.t||F(e.v);
 if(!T.length){shell(`<div class="wbEmpty">ยังไม่มีชีวิตในโลกนี้${WB.p==='m'?'เดือนนี้':'เดือนก่อน'}<br>ชีวิตที่จบในโลกนี้จะขึ้นที่นี่อัตโนมัติ (ชีวิตที่สร้างเองไม่นับ)</div>`);return}
 const meIn=T.some(e=>e.me),me=j.me;
 shell(`<div>${podH(T.slice(0,3),fv)}<p class="tag2" style="text-align:center;margin:4px 0 0">${F(j.n)} คนติดทำเนียบโลกนี้</p>${me&&!meIn?`<div class="wbMeBox">🫵 อันดับของคุณ <b>#${F(me.rk)}</b> · ${E(me.t||F(me.v))}${me.d?'<br><small class="tag2">'+E(me.d)+'</small>':''}</div>`:''}${!me?`<div class="wbMeBox">ยังไม่มีชีวิตของคุณในโลกนี้${WB.p==='m'?'เดือนนี้':''} · จบชีวิตในโลกนี้สักครั้งเพื่อขึ้นทำเนียบ</div>`:''}</div><div class="wbL">${rowsH(T.slice(3),fv)}</div>`)}
window.wbOpen=wbOpen;window.WB_p=p=>{WB.p=p;wbOpen()};

/* ---------- 📅 โจทย์ประจำสัปดาห์ ---------- */
const WQ={c:null,p:'w'};
const WQM={pow:()=>{try{return Math.round(total())}catch(e){return Math.round(+S.power||0)}},sl:()=>S.sv?(S.sv.lv|0):0,money:()=>Math.round(+S.money||0),hl:()=>S.hell?(S.hell.lv|0):0,fog:()=>{const K=S.mw&&S.mw.fog;return K?(K.tier|0)*1000+Math.round(K.anc||0):0},age:()=>S.age|0,rg:()=>(S.age|0)+(S.flags&&S.flags.rgFree?100:0)};
const WQV=(q,v)=>q.m==='money'?F(v)+' บาท':q.m==='fog'?'ธรณี '+Math.floor(v/1000)+' · หลักยึด '+(v%1000):q.m==='hl'?'ชั้น '+F(v):q.m==='sl'?'จิต '+F(v):q.m==='age'?F(v)+' ปี':q.m==='rg'?(v>=100&&false?'':F(v)+' แต้ม'):F(v)+' '+(q.u||'');
const START_MW="wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){console.error('wqStart mw',e)}},1500)";
const START={murim:"wpSel('murim');CFG.chm=0;qStart()",hell:"wpSel('murim');CFG.chm=1;qStart()",xian:"wpSel('xian');qStart()",soul:"wpSel('soul');qStart()",loop:"wpSel('loop');qStart()",mw:"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){console.error('wqStart mw',e)}},1500)",beast:"wpSel('beast');window._bpDirect=1;goBeastLife()",sky:"wpSel('sky');skyStart()",fog:"wpSel('fog');window._fogSel=0;fogStart()",god:"wpSel('xian');qStart()",fan:"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},1500)",ani:"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},1500)"};
const runStart=w=>{const js=START[w]||START.murim;try{closeM()}catch(e){}const go=()=>{try{(0,eval)(js)}catch(e){console.error('wqStart',e);toast('เริ่มชีวิตไม่ได้ ลองเลือกโลกจากหน้าแรกเอง')}};
 /* ยุคปัจจุบันต้องโหลดไฟล์โลกก่อน (qStart เรียก mwBRand/mwBStart) */
 if(/^(mw|fan|ani)$/.test(w)&&typeof window.mwBStart!=='function'&&typeof wLoad==='function'){try{toast('กำลังเตรียมโลก…')}catch(e){}wLoad('mw').then(go,go)}else go()};
const worldNow=()=>{try{if(!S)return'';if(S.ch==='hell')return'hell';if(S.ch==='regress')return'loop';if(S.ch==='soul')return'soul';if(S.beastMode)return'beast';const m=S.mw;if(m){if(m.fog)return'fog';if(m.sky)return'sky';if(m.ani)return'ani';if(m.fan)return'fan';return'mw'}if(S.xt)return'god';if(S.xian)return'xian';return S.ch&&S.ch!=='normal'?S.ch:'murim'}catch(e){return''}};
const wkRange=end=>{try{const TH=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],a=new Date(end-7*864e5+7*36e5),b=new Date(end-864e5+7*36e5);return a.getUTCMonth()===b.getUTCMonth()?`${a.getUTCDate()}–${b.getUTCDate()} ${TH[b.getUTCMonth()]}`:`${a.getUTCDate()} ${TH[a.getUTCMonth()]} – ${b.getUTCDate()} ${TH[b.getUTCMonth()]}`}catch(e){return'โจทย์สัปดาห์นี้'}};
const leftH=ms=>{if(ms<=0)return'จบแล้ว';const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return d>0?`เหลือ ${d} วัน ${h} ชม.`:`เหลือ ${h} ชม. ${Math.floor(ms%36e5/6e4)} นาที`};
async function wqOpen(p){if(p)WQ.p=p;const top=`<button class="xbtn" onclick="closeM()" aria-label="ปิด">✕</button><h3>🗓️ โจทย์ประจำสัปดาห์</h3><p class="tag2">ทุกคนเล่นโจทย์เดียวกันทั้งสัปดาห์ · เล่นซ้ำได้ไม่จำกัด เก็บรอบที่ดีที่สุด · โจทย์ใหม่ทุกวันจันทร์</p>
 <div class="wqTop"><button onclick="openDaily2()">📅 ชะตาวันนี้</button><button class="${WQ.p==='w'?'on':''}" onclick="wqOpen('w')">🗓️ โจทย์สัปดาห์นี้</button><button class="${WQ.p==='pw'?'on':''}" onclick="wqOpen('pw')">⏮️ สัปดาห์ก่อน</button><button onclick="wbOpen()">🏆 ทำเนียบประจำโลก</button></div>`;
 const shell=b=>modal(top+b,'wq');const key=WQ.p;
 if(!WQ.c||WQ.c.p!==key||Date.now()-WQ.c.t>45000){shell('<div class="wbEmpty">กำลังโหลด…</div>');try{const j=await api('wq',{p:key});WQ.c={t:Date.now(),p:key,j}}catch(e){if($('modal').dataset.k==='wq')shell(`<div class="wbEmpty">โหลดโจทย์ไม่ได้ ${(typeof onlineOK!=='undefined'&&!onlineOK)?'(ยังไม่ได้เชื่อมต่อออนไลน์)':''}<br><button class="gbtn" style="margin-top:8px" onclick="wqOpen()">ลองใหม่</button></div>`);return}if($('modal').dataset.k!=='wq'||WQ.p!==key)return}
 const j=WQ.c.j,q=j.q,W0=WN(q.w==='mw'?'mw_normal':q.w),past=key==='pw',fv=e=>WQV(q,e.v),T=j.top||[],meIn=T.some(e=>e.me),cur=S&&S.alive&&S.wq&&S.wq.id===q.id&&S.wq.wk===q.wk;
 const tries=+(LS.get('murim_wqn_'+q.wk,0)||0);
 const card=`<div class="wqCard"><div class="wk"><span>📅 ${wkRange(j.end)}</span><span>${past?'จบแล้ว':leftH(j.end-Date.now())}</span></div><h4>${E(q.ic)} ${E(q.t)}</h4><p>${E(q.d)}</p>
  <div class="wqChips"><span>${W0[1]} ${E(q.w==='hell'?'ยุทธภพ โหมดอเวจี':q.w==='mw'?'ยุคปัจจุบัน':W0[2])}</span><span>🎯 ผ่านเมื่อถึง ${E(WQV(q,q.ok))}</span>${q.a?`<span>⏳ นับถึงอายุ ${q.a} ปี</span>`:''}<span>🔁 เล่นซ้ำได้ เอารอบดีสุด</span></div>
  ${past?'':cur?`<div class="wbMeBox" style="margin-top:10px">▶ ชีวิตที่เล่นอยู่กำลังทำโจทย์นี้ · ดีสุดตอนนี้ <b>${E(WQV(q,S.wq.v||0))}</b></div>`:`<button class="wqGo" onclick="wqGo()" ${alive()?'disabled':''}>🐣 เล่นโจทย์นี้${tries?` (รอบที่ ${tries+1})`:''}</button>${alive()?'<small>ต้องจบชีวิตที่เล่นอยู่ก่อน ถึงจะเริ่มโจทย์ได้</small>':''}`}</div>`;
 const stats=`<div class="wqSt"><div><b>${F(j.np)}</b><small>คนเล่นแล้ว</small></div><div><b>${j.np?Math.round(j.no/j.np*100):0}%</b><small>ทำผ่าน</small></div><div><b>${j.me?'#'+F(j.me.rk):'—'}</b><small>อันดับคุณ</small></div></div>`;
 const nx=past?'':`<p class="wqNx">สัปดาห์หน้า: ${E(j.nx.ic)} ${E(j.nx.t)}</p>`;
 const brd=T.length?`${podH(T.slice(0,3),fv)}${j.me&&!meIn?`<div class="wbMeBox">🫵 อันดับของคุณ <b>#${F(j.me.rk)}</b> · ${E(WQV(q,j.me.v))}</div>`:''}<div class="wbL">${T.slice(3).map((e,i)=>`<div class="r${e.lid?' click':''}${e.me?' me':''}"${e.lid?` role="button" tabindex="0" onclick="openLifeView('${E(e.lid)}')"`:''}><span class="rk">${i+4}</span><div class="mid"><b>${E(e.n)}${e.me?' · คุณ':''}</b><small>อายุ ${F(e.a)} ปี · เล่น ${F(e.k)} รอบ</small></div><span class="vv">${E(fv(e))}</span></div>`).join('')}</div>`:`<div class="wbEmpty">ยังไม่มีใครส่งผล${past?'':' เป็นคนแรกเลย'}</div>`;
 shell(`<div class="wbG"><div style="display:flex;flex-direction:column;gap:10px">${card}${stats}${nx}</div><div style="display:flex;flex-direction:column;gap:8px"><h4 class="wqH4">🏆 กระดาน${past?'สัปดาห์ก่อน':'สัปดาห์นี้'}</h4>${brd}</div></div>`)}
window.wqOpen=wqOpen;
window.wqGo=function(){if(alive())return toast('ต้องจบชีวิตที่เล่นอยู่ก่อน ถึงจะเริ่มโจทย์ได้');const j=WQ.c&&WQ.c.j;if(!j||WQ.c.p!=='w')return wqOpen('w');const q=j.q;
 const n=(+(LS.get('murim_wqn_'+q.wk,0)||0))+1;LS.set('murim_wqn_'+q.wk,n);LS.set('murim_wqp',{wk:q.wk,id:q.id,w:q.w,m:q.m,a:q.a||0,ok:q.ok,u:q.u||'',t:q.t,ic:q.ic,n,at:Date.now()});runStart(q.w)};

/* ---------- 👣 เกิดตามรอย ---------- */
const lvW=d=>{if(d.wk2==='mw'&&d.wb&&/^mw_/.test(d.wb.w))return'mw';if(d.wk2)return d.wk2;if(d.look&&d.look.beast)return'beast';if(d.sv)return'soul';if(d.hlg)return'hell';if(d.rg)return'loop';if(d.xt)return'god';if(d.x)return'xian';if(d.wk==='c')return'mw';return'murim'};
const trLabel={murim:'ยุทธภพ',xian:'โลกเซียน',god:'โลกเซียน (เริ่มต้นใหม่ก่อนขึ้นแดนเทพ)',beast:'สัตว์อสูร',soul:'ทวีปดวงจิต',loop:'ย้อนกาล',hell:'ยุทธภพ โหมดอเวจี',sky:'ทะลุฟ้า',fog:'นครม่านหมอก',mw:'ยุคปัจจุบัน (สุ่มโลกย่อย)',fan:'ยุคปัจจุบัน',ani:'ยุคปัจจุบัน'};
let trLid='';
window.trGo=function(){if(alive())return toast('ต้องจบชีวิตที่เล่นอยู่ก่อน ถึงจะเกิดตามรอยได้');const c=LVC[trLid];if(!c)return;const d=c.j.d,ex=!!(document.querySelector('#trCard input[value="ex"]:checked'));
 const st0=d.st||{},w=lvW(d);LS.set('murim_trp',{lid:trLid,n:String(d.n||'').slice(0,24),age:d.age|0,s:+d.s||0,w,wg:(d.wg||[]).slice(0,9),st:{money:+st0.money||0,fame:+st0.fame||0,karma:+st0.karma||0,int:+st0.int||0,cha:+st0.cha||0},kids:(d.kids||[]).length,ex:ex?1:0,at:Date.now()});
 if(ex){try{lvCopy()}catch(e){toast('ใช้กำเนิดเดียวกันไม่ได้ เลือก "ใกล้เคียง" แทนนะ')}return}runStart(w)};
const trCardH=(d,lid)=>{const w=lvW(d),ok=(()=>{try{return typeof lvCopyOk==='function'&&lvCopyOk(d)}catch(e){return''}})();
 return`<div id="trCard"><b class="t">👣 เกิดตามรอยคนนี้</b><p>เกิดใน${E(trLabel[w]||'โลกเดียวกัน')} แล้วใช้ชีวิตตามทางของคุณเอง ตอนจบจะเทียบกับ ${E(d.n)} ให้ดูทีละเรื่อง</p>
 <label><input type="radio" name="trm" value="near" checked> <span><b>ใกล้เคียง</b> · โลกเดียวกัน กำเนิดสุ่มใหม่ ยังขึ้นทำเนียบได้</span></label>
 ${ok?`<label><input type="radio" name="trm" value="ex"> <span><b>เหมือนเป๊ะ</b> · ${E(ok)} (นับเป็นชีวิตสร้างเอง ไม่ขึ้นทำเนียบ)</span></label>`:''}
 <button class="go" onclick="trGo()" ${alive()?'disabled':''}>🐣 เกิดเลย</button><small id="trCnt">${alive()?'ต้องจบชีวิตที่เล่นอยู่ก่อน · ':''}กำลังนับคนที่ตามรอย…</small></div>`};
{const _d=lvDraw;lvDraw=function(tab){const r=_d.apply(this,arguments);try{if(tab!=='sum')return r;const c=LVC[LV.lid],m=$('modal');if(!c||!m||m.dataset.k!=='lifeview'||m.querySelector('#trCard')||c.j.mine)return r;const d=c.j.d,lid=LV.lid;trLid=lid;
 const at=m.querySelector('.lvB .speclist')||m.querySelector('.lvB .specgrid');if(!at)return r;at.insertAdjacentHTML('beforebegin',trCardH(d,lid));
 api('trc',{lid}).then(x=>{const el=document.getElementById('trCnt');if(el&&trLid===lid)el.textContent=(alive()?'ต้องจบชีวิตที่เล่นอยู่ก่อน · ':'')+((x&&x.n)?`มีคนตามรอยชีวิตนี้จนจบแล้ว ${F(x.n)} คน`:'ยังไม่มีใครตามรอยชีวิตนี้ เป็นคนแรกเลย')}).catch(()=>{const el=document.getElementById('trCnt');if(el)el.textContent=alive()?'ต้องจบชีวิตที่เล่นอยู่ก่อน':'ได้ป้าย 👣 ตามรอย ติดชื่อเขาไว้ตลอดชีวิตนี้'})}catch(e){console.error('trCard',e)}return r}}

/* ---------- ผูกกับชีวิต: เริ่ม · รายปี · จบ ---------- */
H.on('life','wq',S0=>{try{const p=LS.get('murim_wqp',null);if(p){LS.set('murim_wqp',null);if(Date.now()-(p.at||0)<10*60e3)setTimeout(()=>{if(!S||!S.alive)return;const wn=worldNow(),okW=p.w===wn||(p.w==='mw'&&/^(mw|ani|fan)$/.test(wn));
   if(okW&&(!S.custom||(S.mw&&S.mw.native))){S.wq={wk:p.wk,id:p.id,m:p.m,a:p.a,ok:p.ok,u:p.u,t:p.t,ic:p.ic,n:p.n,v:0};setTimeout(()=>{try{log(`📅 <b>โจทย์ประจำสัปดาห์</b>: ${E(p.ic)} ${E(p.t)} · ผ่านเมื่อถึง ${E(WQV(p,p.ok))}${p.a?' ก่อนอายุ '+p.a:''} · ทำให้ดีที่สุดแล้วผลขึ้นกระดานเองตอนจบชีวิต`,'myth',true)}catch(e){}},400)}
   else{try{toast('ชีวิตนี้ไม่ได้อยู่ในโลกของโจทย์ เลยไม่นับเป็นรอบโจทย์')}catch(e){}}},1500)}}catch(e){}
 try{const p=LS.get('murim_trp',null);if(p){LS.set('murim_trp',null);if(Date.now()-(p.at||0)<15*60e3){S.tr=p;setTimeout(()=>{try{log(`👣 <b>ตามรอย ${E(p.n)}</b> · เขาอยู่ถึงอายุ ${F(p.age)} ปี คะแนนตำนาน ${F(p.s)} · ตอนจบจะเทียบให้ดู`,'myth',true)}catch(e){}},500)}}}catch(e){}});
const wqTick=()=>{try{const q=S&&S.alive&&S.wq;if(!q)return;if(q.a&&S.age>q.a)return;const f=WQM[q.m];if(!f)return;const v=f();if(v>(q.v||0)){q.v=v;q.vt=WQV(q,v)}}catch(e){}};
H.on('year','wq',()=>wqTick());
/* หน้าจบชีวิตสร้างเสร็จก่อนโชว์ (มีฉากตายคั่น) → ใส่กล่องทันทีที่ #end มีเนื้อหา ถ้าถูกวาดใหม่ทับก็ใส่ซ้ำ จนกว่าผู้เล่นจะเห็นแล้ว */
const endBox=(html,id)=>{let n=0,seen=0;const t=setInterval(()=>{try{n++;const end=$('end');if(!end||(S&&S.alive)){if(n>20)clearInterval(t);return}if(end.innerHTML.length>500&&!document.getElementById(id)){const b=document.createElement('div');b.id=id;b.innerHTML=html;const pn=end.querySelector('.euPane');if(pn){pn.insertBefore(b,pn.firstChild)}else{const rec=end.querySelector('.rec');(rec&&rec.nextSibling)?end.insertBefore(b,rec.nextSibling):end.appendChild(b)}}{const bx=document.getElementById(id),sp=end.querySelector('.euPane[data-p="sum"]');if(bx&&sp&&!sp.contains(bx))sp.insertBefore(bx,sp.firstChild)}if(end.offsetParent!==null&&document.getElementById(id))seen++;if(seen>4||n>400)clearInterval(t)}catch(e){clearInterval(t)}},600)};
const parseN=x=>{const m=String(x==null?'':x).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?+m[0]:null};
H.on('death','wq',()=>{try{const q=S.wq;if(q){wqTick();const pass=(q.v||0)>=q.ok;endBox(`<div class="trEnd" style="border-color:#6fd39a;background:#6fd39a14"><h4 style="color:#9ff0c0">📅 โจทย์สัปดาห์: ${E(q.ic)} ${E(q.t)}</h4><div class="sc">ผลรอบนี้ <b>${E(WQV(q,q.v||0))}</b> · ${pass?'✅ ผ่านโจทย์':'❌ ยังไม่ถึง '+E(WQV(q,q.ok))} · รอบที่ ${F(q.n||1)}</div><p class="tag2" style="margin:0">ผลขึ้นกระดานพร้อมชีวิตนี้ (ถ้าดีกว่ารอบก่อนของคุณ)</p><div class="bt"><button class="pbtn" onclick="wqOpen('w')">🏆 ดูกระดานโจทย์</button></div></div>`,'wqEndBox')}}catch(e){console.error('wqEnd',e)}
 try{const p=S.tr;if(!p)return;let me={};try{me=lifeDetail(0)||{}}catch(e){}let sc=0;try{sc=lifeScore()}catch(e){}
  const R=[['⏳ อายุที่อยู่ถึง',S.age|0,p.age,1,v=>F(v)+' ปี'],['📜 คะแนนตำนาน',sc,p.s,1,F],['💰 เงิน',Math.round(+S.money||0),p.st.money,1,F],['⭐ ชื่อเสียง',Math.round(+S.fame||0),p.st.fame,1,F],['☯️ กรรม',Math.round(+S.karma||0),p.st.karma,1,v=>(v>0?'+':'')+F(v)],['📖 ปัญญา',Math.round(+S.int||0),p.st.int,1,F]];
  (p.wg||[]).forEach(x=>{const o=(me.wg||[]).find(y=>y[1]===x[1]);if(!o)return;const a=parseN(o[2]),b=parseN(x[2]);if(a==null||b==null||/ตัวตน/.test(x[1]))return;if(R.length<11)R.push([x[0]+' '+x[1],a,b,1,null,o[2],x[2]])});
  let w=0,l=0;const rows=R.map(r=>{const a=+r[1]||0,b=+r[2]||0,win=a>b,tie=a===b;if(!tie){win?w++:l++}const fa=r[5]!=null?r[5]:r[4](a),fb=r[6]!=null?r[6]:r[4](b);
   return`<div class="rw"><span class="a ${tie?'':win?'w':'l'}">${E(fa)}</span><span class="k">${E(r[0])}</span><span class="b ${tie?'':win?'l':'g'}">${E(fb)}</span></div>`}).join('');
  endBox(`<div class="trEnd"><h4>👣 เทียบกับ ${E(p.n)}</h4><div class="sc">${w>l?'🎉 ':''}คุณชนะ <b>${w}</b> · แพ้ <b>${l}</b>${p.ex?' · เกิดแบบเดียวกันเป๊ะ':' · เกิดในโลกเดียวกัน'}</div><div class="rw" style="background:none;padding-top:0"><span class="a">คุณ</span><span class="k"></span><span class="b">${E(p.n)}</span></div>${rows}
   <div class="bt"><button class="gbtn" onclick="openLifeView('${E(p.lid)}')">👁️ ดูชีวิตเขา</button><button class="pbtn" onclick="trAgain()">👣 ตามรอยอีกครั้ง</button></div></div>`,'trEndBox');
  window._trLast=p}catch(e){console.error('trEnd',e)}});
window.trAgain=function(){const p=window._trLast;if(!p)return;if(alive())return toast('ต้องจบชีวิตที่เล่นอยู่ก่อน');const q=Object.assign({},p,{at:Date.now(),ex:0});LS.set('murim_trp',q);runStart(q.w)};

/* ---------- ทางเข้า ---------- */
// เมนู ☰ ในเกม
try{H.on('menu','wq',m=>{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('[data-wq]'))return;g.insertAdjacentHTML('beforeend',`<button class="opt" data-wq="1" onclick="wqOpen('w')">🗓️ โจทย์ประจำสัปดาห์<small>${S&&S.wq?'กำลังทำโจทย์ · ดีสุด '+E(S.wq.vt||'0'):'ทุกคนเล่นโจทย์เดียวกัน แข่งกันบนกระดาน'}</small></button><button class="opt" data-wq="2" onclick="wbOpen()">🏆 ทำเนียบประจำโลก<small>อันดับแยกตามโลกที่คุณเล่น</small></button>`)})}catch(e){}
// หน้าออนไลน์ แท็บทำเนียบ: ปุ่มไปทำเนียบประจำโลก/โจทย์สัปดาห์
{const _oo=openOnline;openOnline=function(tab){const r=_oo.apply(this,arguments);const add=()=>{try{if((tab||'chat')!=='board')return;const m=$('modal');if(!m||m.dataset.k!=='online'||m.querySelector('.wqEnt'))return;const t=m.querySelector('.tabs');if(!t)return;t.insertAdjacentHTML('afterend',`<div class="wqEnt" style="display:flex;gap:6px;margin:6px 0"><button class="pbtn" style="flex:1;min-height:42px" onclick="wbOpen()">🌍 ทำเนียบประจำโลก</button><button class="gbtn" style="flex:1;min-height:42px" onclick="wqOpen('w')">🗓️ โจทย์ประจำสัปดาห์</button></div>`)}catch(e){}};Promise.resolve(r).then(()=>{add();setTimeout(add,300)});return r};window.openOnline=openOnline}
// หน้าชะตาวันนี้ (daily2): แถบสลับ ชะตาวันนี้ ↔ โจทย์สัปดาห์
try{const css=document.createElement('style');css.textContent='#modal[data-k="daily2"] .wqTop{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}#modal[data-k="daily2"] .wqTop button{min-height:40px;padding:0 14px;border-radius:12px;border:1px solid #ffffff1f;background:#ffffff0d;color:inherit;font-weight:700;font-size:13px;cursor:pointer}#modal[data-k="daily2"] .wqTop button.on{background:#e8b84a;border-color:#e8b84a;color:#2a1c00}';document.head.appendChild(css);
 const m=document.getElementById('modal');if(m)new MutationObserver(()=>{try{if(m.dataset.k!=='daily2'||m.querySelector('.wqTop'))return;const h=m.querySelector('h3');if(h)h.insertAdjacentHTML('afterend','<div class="wqTop"><button class="on">📅 ชะตาวันนี้</button><button onclick="wqOpen(\'w\')">🗓️ โจทย์สัปดาห์</button><button onclick="wbOpen()">🏆 ทำเนียบประจำโลก</button></div>')}catch(e){}}).observe(m,{childList:true})}catch(e){}
// หน้าแรก: ปุ่ม 🏆 ทำเนียบ (ประจำโลก) ในแถบล่าง ที่เดิมของลาน · โจทย์สัปดาห์อยู่ในหน้าชะตาวันนี้
setInterval(()=>{try{const nv=document.querySelector('#tDock .nav');if(!nv||nv.querySelector('[data-wq]'))return;const b=document.createElement('button');b.dataset.wq='1';b.setAttribute('onclick','wbOpen()');b.innerHTML='<i>🏆</i>ทำเนียบ';const on=nv.querySelector('[onclick^="openOnline()"]');on?nv.insertBefore(b,on):nv.appendChild(b)}catch(e){}},1500);
})()}catch(e){console.error('wq',e)}
try{wReady('wq')}catch(e){}
