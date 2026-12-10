/* 🏆 ทำเนียบประจำโลก · 👣 เกิดตามรอย (แทนลานประลองที่เอาออก · โจทย์ประจำสัปดาห์เคยอยู่ในไฟล์นี้ เอาออกแล้ว 7 ธ.ค. 2026)
   ข้อมูลขึ้นเซิร์ฟเวอร์ผ่าน det ของชีวิต (w/wg.js แนบ d.wb / d.tr) → api: wbd · trc
   หน้าจอ: #wbIn · คอม ≥900px กว้างขึ้นเป็น 2 คอลัมน์ */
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
#wbIn{--wqG:#e8b84a;--wqGl:#ffe08a;--wqC:#ffffff0d;--wqB:#ffffff1f;--wqT2:#c8bfe6}
#wbIn .wqTop{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}
#wbIn .wqTop button{min-height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--wqB);background:var(--wqC);color:inherit;font-weight:700;font-size:13px;cursor:pointer}
#wbIn .wqTop button.on{background:var(--wqG);border-color:var(--wqG);color:#2a1c00}
#wbIn .wbG{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
#wbIn .wbW{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
#wbIn .wbW button{flex:none;min-height:38px;padding:0 12px;border-radius:999px;border:1px solid var(--wqB);background:transparent;color:inherit;font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer}
#wbIn .wbW button.on{background:var(--wbOn,#ece6ff);color:var(--wbOnT,#17142a);border-color:transparent;font-weight:800}
#wbIn .wbMon{margin:2px 0 0}#wbIn .wbMon .tabb{flex:1}
#wbIn .wbW .wbMine{border-color:var(--wqG)}
#wbIn .wbCur{padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#ffffff12,#ffffff04);border:1px solid #e8b84a55}
#wbIn .wbCur b.t{display:block;font-size:17px;color:var(--wqGl)}
#wbIn .wbCur small{display:block;font-size:12px;color:var(--wqT2);margin-top:2px}
#wbIn .wbPod{display:flex;align-items:flex-end;justify-content:center;gap:8px;padding:4px 0}
#wbIn .wbPod>div{flex:1;max-width:150px;display:flex;flex-direction:column;align-items:center;min-width:0;cursor:default}
#wbIn .wbPod>div.click{cursor:pointer}
#modal .wbPod .nm{font-weight:800;font-size:13px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:4px}
#modal .wbPod .vv{font-size:12px;color:var(--c);font-weight:700;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbPod .base{margin-top:6px;width:100%;border-radius:10px 10px 4px 4px;background:var(--wqC);border:1px solid var(--c);display:flex;justify-content:center;padding-top:6px;box-sizing:border-box;font-weight:800;font-size:13px;color:var(--c)}
#modal .wbPod .md{font-size:30px;line-height:1}
#wbIn .wbL{display:flex;flex-direction:column;gap:6px}
#modal .wbL .r{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:var(--wqC);border:1px dashed var(--wqB);min-height:44px;box-sizing:border-box}
#modal .wbL .r.click{cursor:pointer}#modal .wbL .r.click:hover{border-color:var(--wqG)}
#modal .wbL .r.me{border:2px solid var(--wqG);background:#e8b84a1a}
#modal .wbL .rk{width:30px;text-align:center;font-weight:800;color:var(--wqT2);font-size:13px;flex:none}
#modal .wbL .mid{flex:1;min-width:0}#modal .wbL .mid b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbL .mid small{display:block;font-size:12px;color:var(--wqT2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbL .vv{font-weight:800;color:var(--wqGl);font-size:13px;text-align:right;flex:none;max-width:42%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#modal .wbMeBox{margin-top:4px;padding:10px 12px;border-radius:14px;border:2px solid var(--wqG);background:#e8b84a14;font-size:13px}
#modal .wbEmpty{padding:18px 10px;text-align:center;color:var(--wqT2);font-size:13px;border:1px dashed var(--wqB);border-radius:14px}
@media(min-width:900px){
 #wbIn .wbG{grid-template-columns:200px minmax(0,1fr);align-items:start}
 #wbIn .wbW{flex-direction:column;overflow:visible}
 #wbIn .wbW button{width:100%;text-align:left;border-radius:12px}
 #wbIn .wbMain{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:12px;align-items:start}
 #wbIn .wbMain .wbCur{grid-column:1/-1}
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
@media(prefers-reduced-motion:reduce){#wbIn * *{transition:none!important;animation:none!important}}#modal .wbHid{display:none!important}
#modal .wbSeg{margin:8px 0}
#modal .wbMon{flex-wrap:wrap;gap:4px}#modal .wbMon .tabb{flex:1 1 auto;min-width:0;min-height:40px;white-space:nowrap}
#modal .wbRc .rk{font-size:16px}#modal .wbRc small{white-space:normal;overflow:visible;text-overflow:clip;display:block}
#modal .wbSeg .tabb{flex:1}
`;document.head.appendChild(st);

/* ---------- 🏆 ทำเนียบประจำโลก ---------- */
const WB={w:null,p:'m',c:{}};
const ago=t=>{const m=Math.max(0,Math.floor((Date.now()-(+t||0))/60000));return !t?'':m<1?'เมื่อกี้':m<60?m+' นาทีก่อน':m<1440?Math.floor(m/60)+' ชม.ก่อน':Math.floor(m/1440)+' วันก่อน'};
const rowsH=(L,fmtV,me)=>L.map((e,i)=>`<div class="r${e.lid?' click':''}${e.me?' me':''}"${e.lid?` role="button" tabindex="0" onclick="openLifeView('${E(e.lid)}')"`:''}><span class="rk">${i+4}</span><div class="mid"><b>${E(e.n)}${e.me?' · คุณ':''}</b><small>${e.tr?'👣 ตามรอย '+E(e.tr)+' · ':''}${E(e.d||('อายุ '+F(e.a)+' ปี'))}</small></div><span class="vv">${E(fmtV(e))}</span></div>`).join('');
const podH=(T,fmtV)=>{const cols=['#ffd54a','#c9ccd4','#e0a070'],h=[84,64,52];return`<div class="wbPod">${[1,0,2].filter(i=>T[i]).map(i=>{const e=T[i];return`<div class="${e.lid?'click':''}" style="--c:${cols[i]}"${e.lid?` role="button" tabindex="0" onclick="openLifeView('${E(e.lid)}')"`:''}><span class="md" aria-hidden="true">${['🥇','🥈','🥉'][i]}</span><span class="nm">${E(e.n)}${e.me?' (คุณ)':''}</span><span class="vv">${E(fmtV(e))}</span><span class="base" style="height:${h[i]}px">${i+1}</span></div>`}).join('')}</div>`};
/* แสดงในกรอบหน้าออนไลน์ แท็บทำเนียบเดิม (ไม่เปิดหน้าต่างใหม่): แถบสลับ 🏆 ทำเนียบรวม | 🌍 ประจำโลก ใต้แถบเมนูออนไลน์ */
const segH=on=>`<div class="tabs onSeg wbSeg"><button class="tabb ${on?'':'on'}" onclick="wbOff()">🏆 ทำเนียบรวม</button><button class="tabb ${on?'on':''}" onclick="wbOpen()">🌍 ทำเนียบประจำโลก</button></div><div class="tag2 wbFair" style="text-align:center;margin:2px 0 6px">🎲 นับเฉพาะชีวิตสุ่มเกิด · ✍️ สร้างตัวละครเองไม่ติดอันดับ · 👣 เกิดตามรอยนับเมื่อกำเนิดตรงต้นแบบ</div>`;
const inBoard=()=>{const m=$('modal');return m&&m.dataset.k==='online'&&m.querySelector('.tabs.onNav, .tabs')?m:null};
function ensureSeg(m){let sg=m.querySelector('.wbSeg');if(!sg){const nav=m.querySelector('.tabs.onNav')||m.querySelector('.tabs');if(!nav)return null;nav.insertAdjacentHTML('afterend',segH(WB.on));sg=m.querySelector('.wbSeg')}else{m.querySelectorAll('.wbFair').forEach(e=>e.remove());sg.outerHTML=segH(WB.on);sg=m.querySelector('.wbSeg')}return sg}
async function wbOpen(w){if(w)WB.w=w;if(!WB.w)WB.w=myW()||'murim';WB.on=true;
 const m=inBoard();if(!m||!m.querySelector('.wbSeg, .bdBar')){openOnline._bp=openOnline._bp||'w';openOnline('board');return}
 const sg=ensureSeg(m);if(!sg)return;let el=sg.nextElementSibling;while(el){if(el.id!=='wbIn')el.classList.add('wbHid');el=el.nextElementSibling}
 m.classList.add('wbWide');try{const ob=m.querySelector('.wbSeg .tabb.on');if(ob){const cs=getComputedStyle(ob);m.style.setProperty('--wbOn',cs.backgroundImage&&cs.backgroundImage!=='none'?cs.backgroundImage:cs.backgroundColor);m.style.setProperty('--wbOnT',cs.color)}}catch(e){}let box=m.querySelector('#wbIn');if(!box){sg.insertAdjacentHTML('afterend','<div id="wbIn"></div>');box=m.querySelector('#wbIn')}
 const W0=WN(WB.w),mine=myW();
 const chips=WL.map(x=>`<button class="${x[0]===WB.w?'on':''}${x[0]===mine?' wbMine':''}" onclick="wbOpen('${x[0]}')">${x[1]} ${x[2]}</button>`).join('');
 const top=`<div class="tabs onSeg wbMon"><button class="tabb ${WB.p==='m'?'on':''}" onclick="WB_p('m')">เดือนนี้</button><button class="tabb ${WB.p==='pm'?'on':''}" onclick="WB_p('pm')">เดือนก่อน</button><button class="tabb ${WB.p==='r'?'on':''}" onclick="WB_p('r')">🕯️ ล่าสุด</button><button class="tabb ${WB.p==='me'?'on':''}" onclick="WB_p('me')">🙋 ของฉัน</button></div><p class="tag2" style="margin:4px 0 8px">${WB.p==='r'?'ทุกชีวิตที่เพิ่งจบในโลกนี้ ใหม่สุดอยู่บน · 60 ชีวิตล่าสุด':WB.p==='me'?'ทุกชีวิตของคุณที่จบในโลกนี้ (ไม่ใช่แค่ชีวิตที่ดีที่สุด)':'วัดด้วยค่าของแต่ละโลก · เก็บชีวิตที่ดีที่สุดต่อคน · รีเซ็ตทุกต้นเดือน'}</p>`;
 const cur=`<div class="wbCur"><b class="t">${W0[1]} ${E(W0[2])}</b><small>วัดจาก <b>${E(W0[3])}</b>${mine===WB.w?' · ชีวิตที่คุณเล่นอยู่อยู่ในโลกนี้':''}</small></div>`;
 const shell=body=>{const b=document.getElementById('wbIn');if(b)b.innerHTML=top+`<div class="wbG"><nav class="wbW" aria-label="เลือกโลก">${chips}</nav><div class="wbMain">${cur}${body}</div></div>`};
 const live=()=>WB.on&&document.getElementById('wbIn');
 const key=WB.w+':'+WB.p,c=WB.c[key];
 if(!c||Date.now()-c.t>60000){shell('<div class="wbEmpty">กำลังโหลด…</div>');try{const j=await api('wbd',{w:WB.w,p:WB.p});WB.c[key]={t:Date.now(),j}}catch(e){if(live())shell(`<div class="wbEmpty">โหลดทำเนียบไม่ได้ ${(typeof onlineOK!=='undefined'&&!onlineOK)?'(ยังไม่ได้เชื่อมต่อออนไลน์)':''}<br><button class="gbtn" style="margin-top:8px" onclick="wbOpen()">ลองใหม่</button></div>`);return}
  if(!live()||WB.w+':'+WB.p!==key)return}
 const j=WB.c[key].j,T=j.top||[],fv=e=>e.t||F(e.v);
 if(WB.p==='r'||WB.p==='me'){const R=j.list||[];if(!R.length){shell(`<div class="wbEmpty">${WB.p==='me'?'ยังไม่มีชีวิตของคุณที่จบในโลกนี้<br>ชีวิตที่จบหลังจากนี้จะขึ้นที่นี่ทุกชีวิต':'ยังไม่มีชีวิตที่จบในโลกนี้ช่วงนี้'}</div>`);return}
  shell(`<div class="wbL wbRc">${R.map(e=>`<div class="r${e.lid?' click':''}${e.me?' me':''}"${e.lid?` role="button" tabindex="0" onclick="openLifeView('${E(e.lid)}')"`:''}><span class="rk" aria-hidden="true">🪦</span><div class="mid"><b>${E(e.n)}${e.me&&WB.p==='r'?' · คุณ':''}</b><small>${E(ago(e.tm))} · อายุ ${F(e.a)} ปี${e.c?' · '+E(e.c):''}${e.tr?' · 👣 '+E(e.tr):''}</small></div><span class="vv">${E(fv(e))}</span></div>`).join('')}</div>`);return}
 if(!T.length){shell(`<div class="wbEmpty">ยังไม่มีชีวิตในโลกนี้${WB.p==='m'?'เดือนนี้':'เดือนก่อน'}<br>ชีวิตที่จบในโลกนี้จะขึ้นที่นี่อัตโนมัติ (ชีวิตที่สร้างเองไม่นับ)</div>`);return}
 const meIn=T.some(e=>e.me),me=j.me;
 shell(`<div>${podH(T.slice(0,3),fv)}<p class="tag2" style="text-align:center;margin:4px 0 0">${F(j.n)} คนติดทำเนียบโลกนี้</p>${me&&!meIn?`<div class="wbMeBox">🫵 อันดับของคุณ <b>#${F(me.rk)}</b> · ${E(me.t||F(me.v))}${me.d?'<br><small class="tag2">'+E(me.d)+'</small>':''}</div>`:''}${!me?`<div class="wbMeBox">ยังไม่มีชีวิตของคุณในโลกนี้${WB.p==='m'?'เดือนนี้':''} · จบชีวิตในโลกนี้สักครั้งเพื่อขึ้นทำเนียบ</div>`:''}</div><div class="wbL">${rowsH(T.slice(3),fv)}</div>`)}
window.wbOpen=wbOpen;window.WB_p=p=>{WB.p=p;wbOpen()};
try{H.on('death','wqRc',()=>{WB.c={}})}catch(e){} /* จบชีวิตแล้วเปิดดู ล่าสุด/ของฉัน ต้องเห็นชีวิตที่เพิ่งจบทันที */
window.wbOff=function(){WB.on=false;const m=$('modal');if(m){m.classList.remove('wbWide');const b=m.querySelector('#wbIn');if(b)b.remove();m.querySelectorAll('.wbHid').forEach(e=>e.classList.remove('wbHid'));const sg=m.querySelector('.wbSeg');if(sg)sg.outerHTML=segH(false)}};

/* ---------- 📅 โจทย์ประจำสัปดาห์ ---------- */
const START_MW="wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){console.error('wqStart mw',e)}},1500)";
const START={murim:"wpSel('murim');CFG.chm=0;qStart()",hell:"wpSel('murim');CFG.chm=1;qStart()",xian:"wpSel('xian');qStart()",soul:"wpSel('soul');qStart()",loop:"wpSel('loop');qStart()",mw:"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){console.error('wqStart mw',e)}},1500)",beast:"wpSel('beast');window._bpDirect=1;goBeastLife()",sky:"wpSel('sky');skyStart()",fog:"wpSel('fog');window._fogSel=0;fogStart()",god:"wpSel('xian');qStart()",fan:"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},1500)",ani:"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},1500)"};
const runStart=w=>{const js=START[w]||START.murim;try{closeM()}catch(e){}const go=()=>{try{(0,eval)(js)}catch(e){console.error('wqStart',e);toast('เริ่มชีวิตไม่ได้ ลองเลือกโลกจากหน้าแรกเอง')}};
 /* ยุคปัจจุบันต้องโหลดไฟล์โลกก่อน (qStart เรียก mwBRand/mwBStart) */
 if(/^(mw|fan|ani)$/.test(w)&&typeof window.mwBStart!=='function'&&typeof wLoad==='function'){try{toast('กำลังเตรียมโลก…')}catch(e){}wLoad('mw').then(go,go)}else go()};
const worldNow=()=>{try{if(!S)return'';if(S.ch==='hell')return'hell';if(S.ch==='regress')return'loop';if(S.ch==='soul')return'soul';if(S.beastMode)return'beast';const m=S.mw;if(m){if(m.fog)return'fog';if(m.sky)return'sky';if(m.ani)return'ani';if(m.fan)return'fan';return'mw'}if(S.xt)return'god';if(S.xian)return'xian';return S.ch&&S.ch!=='normal'?S.ch:'murim'}catch(e){return''}};
/* ---------- 👣 เกิดตามรอย ---------- */
const lvW=d=>{if(d.wk2==='mw'&&d.wb&&/^mw_/.test(d.wb.w))return'mw';if(d.wk2)return d.wk2;if(d.look&&d.look.beast)return'beast';if(d.sv)return'soul';if(d.hlg)return'hell';if(d.rg)return'loop';if(d.xt)return'god';if(d.x)return'xian';if(d.wk==='c')return'mw';return'murim'};
const trLabel={murim:'ยุทธภพ',xian:'โลกเซียน',god:'โลกเซียน (เริ่มต้นใหม่ก่อนขึ้นแดนเทพ)',beast:'สัตว์อสูร',soul:'ทวีปดวงจิต',loop:'ย้อนกาล',hell:'ยุทธภพ โหมดอเวจี',sky:'ทะลุฟ้า',fog:'นครม่านหมอก',mw:'ยุคปัจจุบัน (สุ่มโลกย่อย)',fan:'ยุคปัจจุบัน',ani:'ยุคปัจจุบัน'};
let trLid='';
const TRERR={own:'ชีวิตของคุณเอง ตามรอยแบบนับอันดับไม่ได้',new:'ชีวิตนี้เพิ่งขึ้นทำเนียบ ต้องรอให้ครบ 24 ชม. ก่อน',day:'วันนี้ใช้ตามรอยแบบนับอันดับไปแล้ว (วันละครั้ง)',none:'ตั๋วไม่พอ',gone:'ชีวิตนี้หมดอายุจากทำเนียบแล้ว',src:'ชีวิตนี้ใช้ไม่ได้'};
let trChk=null;
const trSel=()=>{const r=document.querySelector('#trCard input[name="trm"]:checked');return r?r.value:'near'};
window.trPick=function(){const v=trSel(),pb=document.getElementById('trPay');if(pb)pb.style.display=v==='exp'?'':'none'};
window.trGo=function(){if(alive())return toast('ต้องจบชีวิตที่เล่นอยู่ก่อน ถึงจะเกิดตามรอยได้');const c=LVC[trLid];if(!c)return;const d=c.j.d,mode=trSel(),ex=mode!=='near';
 let pay='';if(mode==='exp'){if(!trChk||trChk.err)return toast(trChk&&TRERR[trChk.err]||'ตามรอยแบบนับอันดับตอนนี้ไม่ได้');const k=(document.querySelector('#trCard input[name="trk"]:checked')||{}).value;if(!k)return toast('เลือกตั๋วที่จะใช้ก่อนนะ');if(k==='lk'&&!(trChk.lk>=1))return toast('ตั๋วล็อกชะตาไม่พอ');if(k==='gold'&&!(trChk.gold>=3))return toast('ตั๋วทองไม่พอ (ต้องใช้ 3 ใบ)');pay=k}
 const st0=d.st||{},w=lvW(d),B=d.birth||{};LS.set('murim_trp',{lid:trLid,n:String(d.n||'').slice(0,24),age:d.age|0,s:+d.s||0,w,wg:(d.wg||[]).slice(0,9),st:{money:+st0.money||0,fame:+st0.fame||0,karma:+st0.karma||0,int:+st0.int||0,cha:+st0.cha||0},kids:(d.kids||[]).length,ex:ex?1:0,pay,bf:pay?{fam:B.fam||'',tal:B.tal||'',g:B.g||'',tr:(B.traits||[]).slice().sort().join('|')}:null,at:Date.now()});
 if(ex){try{lvCopy();if(pay)setTimeout(()=>{try{toast('👣 ตั้งกำเนิดตามเขาแล้ว · ห้ามปรับอะไรเพิ่ม ไม่งั้นชีวิตนี้จะไม่นับอันดับและไม่หักตั๋ว')}catch(e){}},900)}catch(e){toast('ใช้กำเนิดเดียวกันไม่ได้ เลือก "ใกล้เคียง" แทนนะ')}return}runStart(w)};
const trCardH=(d,lid)=>{const w=lvW(d),ok=(()=>{try{return typeof lvCopyOk==='function'&&lvCopyOk(d)}catch(e){return''}})();
 return`<div id="trCard"><b class="t">👣 เกิดตามรอยคนนี้</b><p>เกิดใน${E(trLabel[w]||'โลกเดียวกัน')} แล้วใช้ชีวิตตามทางของคุณเอง ตอนจบจะเทียบกับ ${E(d.n)} ให้ดูทีละเรื่อง</p>
 <label><input type="radio" name="trm" value="near" checked onchange="trPick()"> <span><b>ใกล้เคียง</b> · โลกเดียวกัน กำเนิดสุ่มใหม่ · ฟรี · ขึ้นทำเนียบได้</span></label>
 ${ok?`<label><input type="radio" name="trm" value="ex" onchange="trPick()"> <span><b>เหมือนเป๊ะ (ฟรี)</b> · ${E(ok)} · ไม่ขึ้นทำเนียบ</span></label>
 <label id="trExpL"><input type="radio" name="trm" value="exp" onchange="trPick()"> <span><b>เหมือนเป๊ะ นับอันดับ</b> · ใช้ตั๋ว ขึ้นทำเนียบได้ พร้อมป้าย 👣 · <span id="trExpS">กำลังเช็ค…</span></span></label>
 <div id="trPay" style="display:none;margin:4px 0 0 18px"><label><input type="radio" name="trk" value="lk"> <span>🔒 ตั๋วล็อกชะตา 1 ใบ <small id="trLk" style="display:inline">(มี …)</small></span></label><label><input type="radio" name="trk" value="gold"> <span>🎟️ ตั๋วทอง 3 ใบ <small id="trGd" style="display:inline">(มี …)</small></span></label>
 <small style="text-align:left;margin-top:4px">หักตั๋วตอนชีวิตเริ่มจริง · วันละครั้ง · ถ้าปรับกำเนิดในหน้าสร้างตัวละคร จะไม่นับอันดับและไม่หักตั๋ว</small></div>`:''}
 <button class="go" onclick="trGo()" ${alive()?'disabled':''}>🐣 เกิดเลย</button><small id="trCnt">${alive()?'ต้องจบชีวิตที่เล่นอยู่ก่อน · ':''}กำลังนับคนที่ตามรอย…</small></div>`};
{const _d=lvDraw;lvDraw=function(tab){const r=_d.apply(this,arguments);try{const c0=LVC[LV.lid],m0=$('modal');if(c0&&m0&&m0.dataset.k==='lifeview'&&c0.j.d&&c0.j.d.tr&&c0.j.d.tr.n&&!m0.querySelector('.trChip')){const h=m0.querySelector('.lvH h3');if(h)h.insertAdjacentHTML('afterend',`<div class="tag2 trChip" style="color:#ffe08a">👣 ตามรอย ${E(c0.j.d.tr.n)}${c0.j.d.tr.tk?' · กำเนิดเดียวกัน':''}</div>`)}}catch(e){}try{if(tab!=='sum')return r;const c=LVC[LV.lid],m=$('modal');if(!c||!m||m.dataset.k!=='lifeview'||m.querySelector('#trCard')||c.j.mine)return r;const d=c.j.d,lid=LV.lid;trLid=lid;
 const at=m.querySelector('.lvB .speclist')||m.querySelector('.lvB .specgrid');if(!at)return r;at.insertAdjacentHTML('beforebegin',trCardH(d,lid));
 trChk=null;if(m.querySelector('#trExpL'))api('trpay',{src:lid,op:'chk'}).then(x=>{if(trLid!==lid)return;trChk=x||{err:'src'};const sEl=document.getElementById('trExpS'),lk=document.getElementById('trLk'),gd=document.getElementById('trGd');if(lk)lk.textContent=`(มี ${F(x.lk||0)} ใบ)`;if(gd)gd.textContent=`(มี ${F(x.gold||0)} ใบ)`;if(x&&x.err&&x.err!=='none'){if(sEl)sEl.textContent=x.err==='new'?`รออีก ${x.h||24} ชม.`:TRERR[x.err]||'ใช้ไม่ได้';const L=document.getElementById('trExpL');if(L){L.style.opacity='.55';const ip=L.querySelector('input');if(ip)ip.disabled=true}}else if(sEl)sEl.textContent=(x.lk>=1||x.gold>=3)?'มีตั๋วพอ':'ตั๋วไม่พอ'}).catch(()=>{const sEl=document.getElementById('trExpS');if(sEl)sEl.textContent='เช็คไม่ได้ (ออฟไลน์)';trChk={err:'src'}});
 api('trc',{lid}).then(x=>{const el=document.getElementById('trCnt');if(el&&trLid===lid)el.textContent=(alive()?'ต้องจบชีวิตที่เล่นอยู่ก่อน · ':'')+((x&&x.n)?`มีคนตามรอยชีวิตนี้จนจบแล้ว ${F(x.n)} คน`:'ยังไม่มีใครตามรอยชีวิตนี้ เป็นคนแรกเลย')}).catch(()=>{const el=document.getElementById('trCnt');if(el)el.textContent=alive()?'ต้องจบชีวิตที่เล่นอยู่ก่อน':'ได้ป้าย 👣 ตามรอย ติดชื่อเขาไว้ตลอดชีวิตนี้'})}catch(e){console.error('trCard',e)}return r}}

/* ---------- ผูกกับชีวิต: เริ่ม · รายปี · จบ ---------- */
H.on('life','wq',S0=>{try{LS.set('murim_wqp',null)}catch(e){}
 try{const p=LS.get('murim_trp',null);if(p){LS.set('murim_trp',null);if(Date.now()-(p.at||0)<15*60e3){S.tr=p;setTimeout(()=>{try{log(`👣 <b>ตามรอย ${E(p.n)}</b> · เขาอยู่ถึงอายุ ${F(p.age)} ปี คะแนนตำนาน ${F(p.s)} · ตอนจบจะเทียบให้ดู`,'myth',true)}catch(e){}},500);
   if(p.pay&&p.bf){let mine={};try{mine=birthInfo()}catch(e){}const same=mine.fam===p.bf.fam&&mine.tal===p.bf.tal&&(!p.bf.g||mine.g===p.bf.g)&&(mine.traits||[]).slice().sort().join('|')===p.bf.tr;
    if(!same){delete S.tr.pay;setTimeout(()=>{try{toast('👣 กำเนิดถูกปรับจากของเขา ชีวิตนี้ไม่นับอันดับ และไม่หักตั๋ว')}catch(e){}},1200)}
    else api('trpay',{src:p.lid,k:p.pay,op:'pay'}).then(x=>{if(!S||!S.alive||S.tr!==p)return;if(x&&x.ok&&x.tok){S.tr.tk=x.tok;S.custom=false;try{log(`👣 ใช้${p.pay==='lk'?'ตั๋วล็อกชะตา 1 ใบ':'ตั๋วทอง 3 ใบ'} · ชีวิตนี้นับอันดับทำเนียบ พร้อมป้าย 👣 ตามรอย ${E(p.n)}`,'myth',true);render()}catch(e){}}else{delete S.tr.pay;toast('👣 '+(TRERR[x&&x.err]||'หักตั๋วไม่สำเร็จ')+' · ชีวิตนี้ไม่นับอันดับ')}}).catch(()=>{delete S.tr.pay;toast('👣 เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ชีวิตนี้ไม่นับอันดับ และไม่หักตั๋ว')})}
 }}}catch(e){}});
/* หน้าจบชีวิตสร้างเสร็จก่อนโชว์ (มีฉากตายคั่น) → ใส่กล่องทันทีที่ #end มีเนื้อหา ถ้าถูกวาดใหม่ทับก็ใส่ซ้ำ จนกว่าผู้เล่นจะเห็นแล้ว */
const endBox=(html,id)=>{let n=0,seen=0;const t=setInterval(()=>{try{n++;const end=$('end');if(!end||(S&&S.alive)){if(n>20)clearInterval(t);return}if(end.innerHTML.length>500&&!document.getElementById(id)){const b=document.createElement('div');b.id=id;b.innerHTML=html;const pn=end.querySelector('.euPane');if(pn){pn.insertBefore(b,pn.firstChild)}else{const rec=end.querySelector('.rec');(rec&&rec.nextSibling)?end.insertBefore(b,rec.nextSibling):end.appendChild(b)}}{const bx=document.getElementById(id),sp=end.querySelector('.euPane[data-p="sum"]');if(bx&&sp&&!sp.contains(bx))sp.insertBefore(bx,sp.firstChild)}if(end.offsetParent!==null&&document.getElementById(id))seen++;if(seen>4||n>400)clearInterval(t)}catch(e){clearInterval(t)}},600)};
const parseN=x=>{const m=String(x==null?'':x).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?+m[0]:null};
H.on('death','wq',()=>{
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
try{H.on('menu','wq',m=>{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('[data-wq]'))return;g.insertAdjacentHTML('beforeend',`<button class="opt" data-wq="2" onclick="wbOpen()">🏆 ทำเนียบประจำโลก<small>อันดับแยกตามโลกที่คุณเล่น</small></button>`)})}catch(e){}
// หน้าออนไลน์ แท็บทำเนียบ: แถบสลับทำเนียบรวม/ประจำโลก อยู่ในกรอบเดียวกัน · กลับมาจากดูชีวิตคนอื่นแล้วยังอยู่ที่ประจำโลก
{const _oo=openOnline;openOnline=function(tab){const t=tab||'chat';try{const m=$('modal');if(m)m.classList.remove('wbWide')}catch(e){}if(t!=='board')WB.on=false;const r=_oo.apply(this,arguments);
 const add=()=>{try{if(t!=='board')return;const m=$('modal');if(!m||m.dataset.k!=='online')return;if(!m.querySelector('.wbSeg'))ensureSeg(m);if(WB.on&&!m.querySelector('#wbIn'))wbOpen()}catch(e){}};Promise.resolve(r).then(()=>{add();setTimeout(add,300)});return r};window.openOnline=openOnline}
try{const m0=document.getElementById('modal');if(m0)new MutationObserver(()=>{try{if(m0.dataset.k!=='online'){m0.classList.remove('wbWide')}}catch(e){}}).observe(m0,{attributes:true,attributeFilter:['data-k']})}catch(e){}
// หน้าแรก: ปุ่ม 🏆 ทำเนียบ (ประจำโลก) ในแถบล่าง ที่เดิมของลาน
setInterval(()=>{try{const nv=document.querySelector('#tDock .nav');if(!nv||nv.querySelector('[data-wq]'))return;const b=document.createElement('button');b.dataset.wq='1';b.setAttribute('onclick','wbOpen()');b.innerHTML='<i>🏆</i>ทำเนียบ';const on=nv.querySelector('[onclick^="openOnline()"]');on?nv.insertBefore(b,on):nv.appendChild(b)}catch(e){}},1500);
})()}catch(e){console.error('wq',e)}
try{wReady('wq')}catch(e){}
