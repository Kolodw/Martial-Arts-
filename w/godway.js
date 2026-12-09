// ============================================================
// /w/godway.js 🧭 ทางขึ้นโลกถัดไป (BLOCK 403) — ยุทธภพ → โลกเซียน → โลกเทพ ให้ผู้เล่นเห็นว่าขาดอะไร โดยไม่ต้องขุดเมนู
//  ปัญหาจริงจากผู้เล่น: "ฝ่าด่านมา 20 ครั้งแล้วไม่ขึ้นโลกเทพ" — ติดเงื่อนไขอยู่โลกเซียน 800 ปี/อายุ 1000 ที่ไม่เคยเห็น และขั้นที่ผ่านเกิน 9 ไม่มีผลอะไรเลย
//  ① แผงสถานะ: บรรทัดความคืบหน้า (แตะดูเช็คลิสต์) — render เรียก window.wayLine()
//  ② ขั้นเหนือขีดจำกัดที่ผ่านเกิน 9 ลดเวลารอขึ้นโลกเทพ ขั้นละ 40 ปี (โหมดสั้น/นรกลดตามสัดส่วน · ลดได้ไม่เกิน 75%) — ครอบ window.godReady
//  ③ เหลือราว 50 ปีบอกล่วงหน้า · ครบเงื่อนไขแจ้งทันทีพร้อมบอกให้กดปุ่ม ⚡
//  ④ ปฏิเสธ/ล้มเหลวทัณฑ์ครบ 2 ครั้ง (S.flags.ascendNo≥2) เดิมทัณฑ์ไม่มาหาเองอีกตลอดชีวิต → 30 ปีต่อมาฟ้ากลับมาเปิดใหม่ + บอกว่ากดเองได้
//  ⑤ เมนู ☰: การ์ด 🧭 เป้าหมายถัดไป บนสุดของหน้าแรกเมนู — w/mnu2.js เรียก window._m2Top()
// ============================================================
try{(()=>{
if(window._godway)return;
const HB=window.H;
const E=s=>{try{return esc(String(s))}catch(e){return String(s)}};
const W=()=>{try{return window._hrt&&window._hrt.wk?window._hrt.wk():(S.xian?'xian':'murim')}catch(e){return''}};
const ok=()=>{try{if(!S||!S.alive||S.beastMode)return false;if(typeof mwOn==='function'&&mwOn())return false;const w=W();return w==='murim'||w==='xian'}catch(e){return false}};
const PER=40;

// ---------- ② ขั้นที่เกิน 9 ลดเวลารอ ----------
const g0=window.godReady;
if(typeof g0==='function'){window.godReady=function(){const g=g0.apply(this,arguments);try{if(!S||!S.xian||S.xt||!g||!g.n||g.ok)return g;const pl=postLv(),extra=Math.max(0,pl-8);if(!extra)return Object.assign({},g,{red:0,extra:0});
  const n=g.n,red=Math.min(Math.round(extra*PER*n.y/800),Math.round(n.y*.75)),ny=n.y-red,na=n.a-red;
  if(S.xAge==null)return g;const y=S.age-S.xAge,tOK=y>=ny||S.age>=na;
  return Object.assign({},g,{tOK,ok:tOK&&g.pOK,left:tOK?0:Math.max(0,Math.min(ny-y,na-S.age)),n:{y:ny,a:na,y0:n.y,a0:n.a},red,extra,y})}catch(e){return g}}}

// ---------- ① บรรทัดในแผงสถานะ ----------
function info(){try{if(!ok())return null;const ri=realmIdx();if(ri<7)return null;
 if(S.xt){const pl=postLv();if(pl>=RS_MAX)return{t:'god',done:1};return{t:'god',pl,max:RS_MAX+1}}
 if(S.xian){const g=godReady(),pl=postLv(),cd=Math.max(0,(S.ascCd||0)-S.age),w=typeof ascWait==='function'?ascWait():0,y=S.xAge!=null?S.age-S.xAge:null;
  return{t:'x2g',pOK:g.pOK,pl:Math.max(0,pl+1),need:9,tOK:g.tOK,y,ny:g.n&&g.n.y,na:g.n&&g.n.a,red:g.red||0,extra:g.extra||0,left:g.left,cd,w,ready:g.ok&&!cd&&w<=0}}
 const g=typeof xianReady==='function'?xianReady():{ok:true},cd=Math.max(0,(S.ascCd||0)-S.age),w=typeof ascWait==='function'?ascWait():0;
 return{t:'m2x',pOK:g.pOK!==false,pl:Math.max(0,(g.pl!=null?g.pl:-1)+1),tOK:g.tOK!==false,left:g.left||0,cd,w,ready:g.ok&&!cd&&w<=0}}catch(e){return null}}
const fy=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
window.wayLine=function(){const I=info();if(!I)return'';const a=`<span class="gwL" onclick="event.stopPropagation();gwOpen()">`;
 if(I.t==='god')return I.done?'':`${a}🌌 เหนือขีดจำกัดโลกเทพ ${Math.min(I.pl+1,I.max)}/${I.max} ขั้น — ครบแล้วจะได้ตอนจบสูงสุด ›</span>`;
 if(I.t==='x2g'){if(I.ready)return `${a}☁️ <b>พร้อมขึ้นโลกเทพแล้ว</b> — กดปุ่ม ⚡ เหนือแถบเวลา ›</span>`;
  const p=[`${I.pOK?'✅':'⏳'} เหนือขีดจำกัด ${I.pl}/9`];
  p.push(I.tOK?'✅ เวลาบ่มเพาะครบ':`⏳ อยู่โลกเซียน ${I.y!=null?fy(I.y):'?'}/${fy(I.ny)} ปี (หรืออายุ ${fy(I.na)})`);
  if(I.red)p.push(`ขั้นที่เกินลดไปแล้ว ${fy(I.red)} ปี`);
  if(I.cd)p.push(`พักฟื้นจากทัณฑ์อีก ${I.cd} ปี`);else if(I.w>0)p.push(`รากฐานอีก ${I.w} ปี`);
  return `${a}☁️ ทางขึ้นโลกเทพ: ${p.join(' · ')} ›</span>`}
 if(I.ready)return `${a}🌤️ <b>พร้อมเหาะสู่โลกเซียนแล้ว</b> — กดปุ่ม ⚡ เหนือแถบเวลา ›</span>`;
 const p=[];if(!I.pOK)p.push(`⏳ เหนือขีดจำกัดอีกนิด (ตอนนี้ ${I.pl})`);if(!I.tOK)p.push(`⏳ อีกราว ${fy(I.left)} ปี`);if(I.cd)p.push(`พักฟื้นจากทัณฑ์อีก ${I.cd} ปี`);else if(I.w>0)p.push(`รากฐานอีก ${I.w} ปี`);
 return p.length?`${a}🌤️ ทางสู่โลกเซียน: ${p.join(' · ')} ›</span>`:''};
window.gwOpen=function(){try{const I=info();if(I&&I.t==='x2g'){if(I.ready&&typeof ascAsk==='function')return ascAsk();if(typeof godCheck==='function')return godCheck()}if(typeof ascForce==='function')return ascForce()}catch(e){}};
// เช็คลิสต์เดิม (godCheck) — เติมบรรทัดอธิบายการลดเวลา
if(typeof window.godCheck==='function'){const gc=window.godCheck;window.godCheck=function(){const r=gc.apply(this,arguments);try{const I=info();const m=document.getElementById('modal');if(I&&I.t==='x2g'&&m&&!m.querySelector('.gwRed')){const p=m.querySelector('p.tag2');const h=`<div class="item gwRed" style="margin:4px 0">⚡ <b>ทางลัด:</b> ผ่านเหนือขีดจำกัดเกินขั้น 9 ได้อีกเท่าไหร่ ลดเวลาที่ต้องรอขั้นละ ${PER} ปี${I.red?` — ตอนนี้ลดไปแล้ว <b>${fy(I.red)} ปี</b> (เกินมา ${I.extra} ขั้น)`:''}</div>`;if(p)p.insertAdjacentHTML('beforebegin',h)}}catch(e){}return r}}

// ---------- ③④ แจ้งล่วงหน้า / ปลดล็อกทัณฑ์ ----------
const isl=(t,big)=>{try{island({big:!!big,ic:'☁️',h:big?'ทางขึ้นโลกถัดไป':'',t,kind:'sys'})}catch(e){try{toast(t)}catch(x){}}};
HB&&HB.on('year','godway',()=>{try{if(!ok())return;const I=info();
 // ④
 const f=S.flags||(S.flags={});if(!S.xt&&(f.ascendNo|0)>=2){if(f.ascNoY==null){f.ascNoY=S.age;log('🌩️ เมฆทัณฑ์จะไม่มาหาเองไปสักพัก — ถ้าพร้อมเมื่อไหร่ กดปุ่ม ⚡ เหนือแถบเวลาเพื่อเรียกทัณฑ์เองได้ทุกเมื่อ','epic')}else if(S.age-f.ascNoY>=30){f.ascendNo=0;f.ascNoY=null;log('🌩️ ผ่านไปสามสิบปี ฟ้าเริ่มก่อเมฆทัณฑ์เหนือศีรษะคุณอีกครั้ง','epic')}}
 if(!I||I.t==='god')return;const tag=I.t;
 // ③
 if(I.ready){if(S._gwOK!==tag){S._gwOK=tag;const t=tag==='x2g'?'ครบทุกเงื่อนไขขึ้นโลกเทพแล้ว — กดปุ่ม ⚡ เหนือแถบเวลาเพื่อฝ่าทัณฑ์':'พร้อมเหาะสู่โลกเซียนแล้ว — กดปุ่ม ⚡ เหนือแถบเวลาเพื่อฝ่าทัณฑ์';log('⚡ <b>'+t+'</b>','myth');isl(t,1)}return}
 S._gwOK=null;const left=Math.max(I.tOK?0:(I.left||0),I.cd||0,I.w||0);
 if(I.pOK&&left>0&&left<=50&&S._gw50!==tag){S._gw50=tag;const t=`อีกราว ${left} ปี ฟ้าจะเปิดทาง${tag==='x2g'?'ขึ้นโลกเทพ':'สู่โลกเซียน'}`;log('☁️ '+t,'epic');isl(t)}
}catch(e){}});

// ---------- ⑤ การ์ดเป้าหมายถัดไปในเมนู ----------
window._m2Top=function(){try{if(!ok())return'';const ri=realmIdx();let h='',t='',bt='',go='';
 if(ri<7){const nx=REALMS[ri+1],cur=REALMS[ri];if(!nx)return'';const p=total(),pc=Math.max(0,Math.min(100,Math.round((p-cur.p)/Math.max(1,nx.p-cur.p)*100)));
  t=`ทะลวงสู่ <b>${E(nx.n)}</b>`;h=`<div class="gwBar"><i style="width:${pc}%"></i></div><small>พลังรวม ${fy(p)} / ${fy(nx.p)} · ขั้นสูงสุดของ${S.xian?'โลกเซียน':'ยุทธภพ'}คือ ${E(REALMS[7].n)} แล้วจึงไปโลกถัดไปได้</small>`}
 else{const I=info();if(!I||(I.t==='god'&&I.done))return'';
  if(I.t==='god'){t='ตอนจบสูงสุดของโลกเทพ';h=`<small>เหนือขีดจำกัดโลกเทพ ${Math.min(I.pl+1,I.max)}/${I.max} ขั้น</small>`}
  else{t=I.t==='x2g'?'ขึ้น <b>โลกเทพ</b>':'เหาะสู่ <b>โลกเซียน</b>';h='<small>'+window.wayLine().replace(/<[^>]+>/g,'').replace(/^[^:]*:\s*/,'').replace(/ ›$/,'')+'</small>';bt=I.ready?'⚡ ฝ่าทัณฑ์เลย':'ดูเงื่อนไขทั้งหมด';go='gwOpen()'}}
 return `<div class="gwCard"><div class="gwT">🧭 เป้าหมายถัดไป: ${t}</div>${h}${bt?`<div role="button" tabindex="0" class="gwB" onclick="closeM();setTimeout(()=>${go},120)">${bt}</div>`:''}</div>`}catch(e){return''}};
// เมนูแบบเดิม (ตอนที่หน้าเมนูแบบใหม่ไม่ทำงาน) — ใส่การ์ดไว้บนสุดด้วย (ใช้ div ไม่ใช่ button เพื่อไม่ให้เมนูแบบใหม่ดูดไปเป็นรายการ)
HB&&HB.on('menu','godway',m=>{try{if(!m||m.querySelector(':scope>.gwCard'))return;const h=window._m2Top();if(!h)return;const g=m.querySelector('.mgrid');const anchor=g?(g.closest(':scope>*')||g):null;const top=[...m.children].find(x=>!x.classList.contains('xbtn')&&x.tagName!=='H3'&&x.tagName!=='BUTTON');if(top)top.insertAdjacentHTML('beforebegin',h);else m.insertAdjacentHTML('beforeend',h)}catch(e){}});

const st=document.createElement('style');st.textContent=`#arcs .gwL{cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px}
#modal .gwCard{margin:4px 0 12px;padding:12px 14px;border-radius:14px;border:1px solid #8a6a34;background:linear-gradient(180deg,#2a2033,#1c1726)}#modal .gwT{font-size:15px;line-height:1.5;margin-bottom:6px}#modal .gwCard small{display:block;font-size:13px;line-height:1.55;opacity:.85}
#modal .gwBar{height:8px;border-radius:6px;background:#ffffff14;overflow:hidden;margin:4px 0 6px}#modal .gwBar i{display:block;height:100%;background:linear-gradient(90deg,#ffb340,#ffd76a)}
#modal .gwB{display:flex;align-items:center;justify-content:center;cursor:pointer;margin-top:10px;width:100%;min-height:42px;box-sizing:border-box;border-radius:12px;border:1px solid #ffd76a;background:#3a2c12;color:#ffe9a8;font:inherit;font-size:14px}`;document.head.appendChild(st);
window._godway={info};
})()}catch(e){console.error('godway',e)}
try{wReady('godway')}catch(e){}
