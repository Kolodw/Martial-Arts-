// ============================================================
// /w/hcap.js 🎚️ ชะตาบังคับก่อนเกิด (BLOCK 384 · ทุกโลก · H ล้วน)
//  หน้าแรก: แถว "🎚️ ชะตาบังคับ" ใต้ ② เลือกโหมด (#wPick) → เลือกข้อจำกัดได้สูงสุด 3 ข้อ (LS murim_hcap · ติดไปทุกชีวิตจนกว่าจะปิด)
//  ผลกับคะแนนทำเนียบ: เซิร์ฟเวอร์คูณ ×(1+0.15 ต่อข้อ) จาก d.hc ใน lifeDetail (api/online.js 'life') · ติดป้าย 🔥 ในหน้าดูชีวิต
//  ข้อจำกัด (คีย์ต้องตรงกับ HC ใน api/online.js):
//   orph กำพร้า (พ่อแม่จากไปตั้งแต่เกิด) · half อายุขัยครึ่งเดียว (อายุขัยที่เพิ่มระหว่างชีวิตได้แค่ครึ่ง) · debt เกิดมาติดหนี้ (เงิน 0 + เจ้าหนี้เก็บดอกถึงอายุ 30)
//   nolove ห้ามแต่งงาน (ตัวเลือกแต่ง/รับรัก/คบหาถูกซ่อน) · noauto ห้ามออโต้ · weak ร่างอ่อนแอ (พลังชีวิตสูงสุด 60%)
//   nohint ไม่มีคำใบ้ (ซ่อนคำอธิบายใต้ตัวเลือก) · hunt มีคนตามล่า (ตั้งแต่ 8 ขวบ ปีละ ~7% โดนลอบทำร้าย)
//  สถานะ: S._hcap {k:[...], last: อายุขัยล่าสุด (ใช้กับ half)} · ชีวิตที่สร้างเอง (custom) ไม่ติดทำเนียบอยู่แล้ว
// ============================================================
try{(()=>{
if(window._hcapJs)return;window._hcapJs=1;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const HC=[
 ['orph','🕯️','กำพร้า','พ่อแม่จากไปตั้งแต่คุณยังจำความไม่ได้'],
 ['half','⏳','อายุขัยครึ่งเดียว','อายุขัยตั้งต้นและที่ได้เพิ่มระหว่างชีวิตเหลือครึ่งเดียว'],
 ['debt','💸','เกิดมาติดหนี้','เริ่มด้วยเงิน 0 และเจ้าหนี้มาเก็บดอกทุกปีจนอายุ 30'],
 ['nolove','💔','ห้ามแต่งงาน','ตัวเลือกแต่งงาน รับรัก หรือคบหาจะไม่ขึ้น'],
 ['noauto','🤖','ห้ามออโต้','เปิดออโต้ไม่ได้ทั้งชีวิต ต้องเลือกเองทุกเรื่อง'],
 ['weak','🩸','ร่างอ่อนแอ','พลังชีวิตสูงสุดเหลือ 60%'],
 ['nohint','🙈','ไม่มีคำใบ้','ซ่อนคำอธิบายผลลัพธ์ใต้ตัวเลือกทุกข้อ'],
 ['hunt','🗡️','มีคนตามล่า','ตั้งแต่ 8 ขวบ มีคนลอบทำร้ายคุณเป็นระยะ']];
const OK=new Set(HC.map(x=>x[0]));
const cur=()=>{const v=LSg('murim_hcap',[]);return Array.isArray(v)?v.filter(k=>OK.has(k)).slice(0,3):[]};
const mult=n=>(1+0.15*n).toFixed(2).replace(/0$/,'');
window._hcapList=HC;

// ---------- CSS ----------
const st=document.createElement('style');st.id='hcapCss';st.textContent=`
html body.desk #mask #modal.dkM[data-k="hcap"],body.desk #modal[data-k="hcap"]{width:min(560px,calc(100vw - 32px))!important;max-width:560px!important}
#hcRow{display:flex;align-items:center;gap:10px;width:100%;margin:10px 0 2px;padding:10px 12px;min-height:48px;border-radius:14px;border:1px dashed #6e6488;background:rgba(255,255,255,.03);color:#d9cfb8;font:inherit;font-size:13.5px;text-align:left;cursor:pointer}
#hcRow.on{border-style:solid;border-color:#f2c14e;background:rgba(242,193,78,.08)}#hcRow b{color:#efe6d4}#hcRow small{display:block;font-size:11.5px;color:#a9a2bd}#hcRow .hcF{margin-left:auto;flex:none;font-weight:700;color:#f2c14e}
#modal[data-k="hcap"] .hcL{display:grid;gap:6px;margin:10px 0}#modal[data-k="hcap"] .hcI{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:8px 12px;border-radius:14px;border:1px solid #3a3354;background:#1c1929;color:#d9cfb8;font:inherit;text-align:left;cursor:pointer}
#modal[data-k="hcap"] .hcI i{font-style:normal;font-size:20px;flex:none}#modal[data-k="hcap"] .hcI b{display:block;color:#efe6d4;font-size:14px}#modal[data-k="hcap"] .hcI small{display:block;font-size:12px;color:#a9a2bd}
#modal[data-k="hcap"] .hcI.on{border-color:#f2c14e;background:rgba(242,193,78,.1)}#modal[data-k="hcap"] .hcI.on b{color:#f2c14e}#modal[data-k="hcap"] .hcI:disabled{opacity:.45;cursor:default}
#modal[data-k="hcap"] .hcS{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);font-size:13px;color:#cfc7b4}#modal[data-k="hcap"] .hcS b{color:#f2c14e}
body.hcNoHint #modal[data-k="choice"] .opt small,body.hcNoHint #modal[data-k="choice"] .opt .sttag,body.hcNoHint #modal .clMore{display:none!important}`;
document.head.appendChild(st);

// ---------- หน้าแรก: แถวใต้ ② เลือกโหมด ----------
function rowHTML(){const L=cur();return L.length?`<span>🎚️</span><span><b>ชะตาบังคับ ${L.length} ข้อ</b><small>${L.map(k=>{const h=HC.find(x=>x[0]===k);return h?h[1]+' '+h[2]:''}).join(' · ')}</small></span><span class="hcF">🔥 ×${mult(L.length)}</span>`
 :`<span>🎚️</span><span><b>ชะตาบังคับ (โหมดยาก)</b><small>ตั้งข้อจำกัดก่อนเกิด แลกคะแนนทำเนียบสูงขึ้น</small></span><span class="hcF">›</span>`}
function mount(){try{const t=document.getElementById('title');if(!t||t.offsetParent===null)return;const wp=document.querySelector('#wPick');if(!wp)return;let r=document.getElementById('hcRow');
 if(!r){const c=wp.querySelector('.wpC');r=document.createElement('button');r.type='button';r.id='hcRow';r.onclick=()=>hcOpen();if(c&&c.parentNode)c.insertAdjacentElement('afterend',r);else wp.appendChild(r)}
 const h=rowHTML();if(r._h!==h){r._h=h;r.innerHTML=h}const on=cur().length>0;if(r.classList.contains('on')!==on)r.classList.toggle('on',on)}catch(e){}}
setTimeout(mount,1200);setInterval(()=>{try{if(!document.hidden&&!(S&&S.alive))mount()}catch(e){}},1500);

// ---------- หน้าเลือก ----------
window.hcOpen=function(){try{const L=cur();modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🎚️ ชะตาบังคับก่อนเกิด</h3><p class="tag2">เลือกได้สูงสุด 3 ข้อ · ใช้กับทุกชีวิตต่อจากนี้จนกว่าจะปิด · ทุกข้อเพิ่มคะแนนที่ขึ้นทำเนียบ 15% และติดป้าย 🔥</p>
 <div class="hcL">${HC.map(h=>{const on=L.includes(h[0]);return`<button type="button" class="hcI ${on?'on':''}" ${!on&&L.length>=3?'disabled':''} onclick="hcTog('${h[0]}')"><i>${h[1]}</i><span><b>${on?'✓ ':''}${E(h[2])}</b><small>${E(h[3])}</small></span></button>`}).join('')}</div>
 <div class="hcS">${L.length?`เลือกแล้ว <b>${L.length}</b> ข้อ · คะแนนขึ้นทำเนียบ <b>×${mult(L.length)}</b> · มีผลตั้งแต่ชีวิตหน้า`:'ยังไม่ได้เลือก · เล่นแบบปกติ'}</div>
 <div style="display:flex;gap:8px;margin-top:12px">${L.length?`<button class="gbtn" style="flex:1" onclick="hcClear()">ล้างทั้งหมด</button>`:''}<button class="pbtn" style="flex:1" onclick="closeM()">เสร็จแล้ว</button></div>`,'hcap')}catch(e){console.error(e)}};
window.hcTog=function(k){try{let L=cur();if(L.includes(k))L=L.filter(x=>x!==k);else if(L.length<3)L.push(k);LSs('murim_hcap',L);const m=document.getElementById('modal'),sc=m?m.scrollTop:0;hcOpen();if(m)m.scrollTop=sc;mount()}catch(e){}};
window.hcClear=function(){LSs('murim_hcap',[]);hcOpen();mount()};

// ---------- ผลระหว่างชีวิต ----------
const has=k=>!!(S&&S._hcap&&S._hcap.k&&S._hcap.k.includes(k));
// ร่างอ่อนแอ: พลังชีวิตสูงสุด = 60% ของค่าที่ควรเป็น (เกมคำนวณฐานใหม่ทุกปี → เก็บยอดที่หักไว้ใน wk แล้วหักเพิ่มตามฐานที่โต)
const weak=T=>{try{const X=T._hcap;if(!X||!T.maxHp)return;const U=T.maxHp+(X.wk|0),D=Math.max(10,Math.round(U*.6)),d=T.maxHp-D;if(d>0){T.maxHp-=d;X.wk=(X.wk|0)+d;if(T.hp>T.maxHp)T.hp=T.maxHp}}catch(e){}};
H.on('life','hcap',S0=>{try{const L=cur();document.body.classList.remove('hcNoHint');if(!L.length){S0._hcap=null;return}S0._hcap={k:L.slice(),last:0};
 if(L.includes('orph')){try{(S0.parents||[]).forEach(p=>p.alive=false);S0.flags=S0.flags||{};S0.flags.lostParents=1}catch(e){}}
 if(L.includes('half')){S0.lifespan=Math.max(12,Math.round((+S0.lifespan||60)/2))}S0._hcap.last=+S0.lifespan||0;
 if(L.includes('debt'))S0.money=0;
 S0._hcap.wk=0;if(L.includes('weak'))weak(S0);
 if(L.includes('nohint'))document.body.classList.add('hcNoHint');
 if(L.includes('noauto')){try{if(auto)toggleAuto()}catch(e){}}
 setTimeout(()=>{try{if(S===S0)log(`🎚️ <b>ชะตาบังคับ</b>: ${L.map(k=>{const h=HC.find(x=>x[0]===k);return h?h[1]+' '+h[2]:''}).join(' · ')} — คะแนนขึ้นทำเนียบ ×${mult(L.length)}${L.includes('orph')?' · พ่อแม่จากไปตั้งแต่คุณยังจำความไม่ได้':''}`,'sum')}catch(e){}},900)}catch(e){}});
H.on('year','hcap',()=>{try{if(!S||!S._hcap||!S.alive)return;const X=S._hcap;
 if(has('half')){const L=+S.lifespan||0;if(L>X.last){S.lifespan=X.last+Math.max(0,Math.round((L-X.last)/2))}X.last=+S.lifespan||0}
 if(has('weak'))weak(S);
 if(has('debt')&&S.age<=30&&S.age>=12&&(+S.money||0)>0){const c=Math.max(1,Math.round(S.money*.1));S.money-=c;if(S.age%5===0)log(`💸 เจ้าหนี้มาเก็บดอกตามสัญญาหนี้ตั้งแต่เกิด (−${c})`,'')}
 if(has('noauto')&&auto){try{toggleAuto()}catch(e){}try{toast('🎚️ ชะตาบังคับ: ห้ามออโต้')}catch(e){}}
 if(has('hunt')&&S.age>=8&&Math.random()<.07&&S.maxHp){const d=Math.max(1,Math.round(S.maxHp*(.12+Math.random()*.12)));S.hp=Math.max(1,(+S.hp||0)-d);log(`🗡️ คนที่ตามล่าคุณมาตั้งแต่เกิดลอบทำร้ายอีกครั้ง (−${d} พลังชีวิต)`,'bad')}}catch(e){}});
H.on('death','hcap',()=>{try{document.body.classList.remove('hcNoHint');const L=S&&S._hcap&&S._hcap.k;if(!L||!L.length||!window._crEndBox)return;
 _crEndBox(`<div class="crEnd"><h4>🔥 ชะตาบังคับ ${L.length} ข้อ</h4><p class="tag2" style="margin:2px 0 0">${L.map(k=>{const h=HC.find(x=>x[0]===k);return h?h[1]+' '+E(h[2]):''}).join(' · ')}<br>คะแนนที่ขึ้นทำเนียบคูณ <b style="color:#f2c14e">×${mult(L.length)}</b></p></div>`,'hcEndBox')}catch(e){}});
const NOLOVE=/แต่งงาน|สู่ขอ|ขอแต่ง|แต่งเข้า|รับรัก|ตกลงคบ|คบกัน|เป็นแฟน|รับหมั้น|หมั้นหมาย|ขอคบ|ตอบตกลง.*รัก/;
H.filter('choice','hcap',a=>{try{if(!a||!has('nolove')||!Array.isArray(a.opts))return a;const keep=a.opts.filter(o=>!NOLOVE.test(String(o&&o.t||'').replace(/<[^>]+>/g,'')));if(!keep.length||keep.length===a.opts.length)return a;return Object.assign({},a,{opts:keep})}catch(e){return a}});
// แนบข้อจำกัดไปกับชีวิต (เซิร์ฟเวอร์คูณคะแนน)
{const _ld=lifeDetail;lifeDetail=function(){const d=_ld.apply(this,arguments);try{if(d&&S&&S._hcap&&S._hcap.k&&S._hcap.k.length)d.hc=S._hcap.k.slice(0,3)}catch(e){}return d};window.lifeDetail=lifeDetail}
// ป้าย 🔥 ในหน้าดูชีวิตคนอื่น
try{if(typeof lvDraw==='function'){const _d=lvDraw;lvDraw=function(){const r=_d.apply(this,arguments);try{const c0=LVC[LV.lid],m0=document.getElementById('modal'),hc=c0&&c0.j&&c0.j.d&&c0.j.d.hc;if(m0&&m0.dataset.k==='lifeview'&&Array.isArray(hc)&&hc.length&&!m0.querySelector('.hcChip')){const h=m0.querySelector('.lvH h3');if(h)h.insertAdjacentHTML('afterend',`<div class="tag2 hcChip" style="color:#f2c14e">🔥 ชะตาบังคับ ${hc.length} ข้อ · ${hc.map(k=>{const x=HC.find(y=>y[0]===k);return x?x[1]+' '+E(x[2]):''}).join(' · ')}</div>`)}}catch(e){}return r};window.lvDraw=lvDraw}}catch(e){}
})()}catch(e){console.error('hcap',e)}
try{wReady('hcap')}catch(e){}
