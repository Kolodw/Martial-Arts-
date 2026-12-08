// ============================================================
// /w/cr2.js ✍️ หน้าสร้างตัวละคร (สร้างเอง) รุ่นใหม่ (BLOCK 389 · ห่อ crSteps/crSpent/crDraw/crStart — ไม่ใช่ฟังก์ชันกลาง)
//  1) ขั้นที่เคยเป็น ◀ ▶ ทีละอัน (ยุคสมัย · ชาติกำเนิด · กระดูก/รากวิญญาณ · วิญญาณ) → เห็นทุกตัวเลือกพร้อมแต้มเป็นการ์ด แตะเลือกได้เลย
//     ชาติกำเนิด/กระดูกแสดงเฉพาะที่มีราคาแต้ม (CR_FAM/CR_TAL) · เดิม ◀ ▶ วนไปถึงตัวที่ไม่มีราคา = ได้ของแพงฟรี
//     แต้มของแต่ละการ์ดคำนวณจาก crSpent() จริง (ตามกติกาเดิม/ระบบอื่นที่ห่อไว้) ไม่ได้เขียนตารางแต้มซ้ำ
//  2) 🔮 ทวีปวิญญาณยุทธ์: เดิมใช้หน้าสร้างของยุทธภพทั้งชุด (ยุคสมัย ชาติกำเนิดแบบยุทธภพ ไม่มีแคว้น/ลาง/ดวงจิตพ่อแม่)
//     → ตัดยุคสมัย · เพิ่ม 🗺️ แคว้นที่เกิด · 🔮 ลางดวงจิต (สาย 5 แบบ × ระดับลาง 4 ขั้น ลางสูงใช้แต้ม) · 🧬 ดวงจิตพ่อแม่ (สุ่มใหม่ได้)
//     · ชื่อครอบครัว/พลังแต่กำเนิดแสดงแบบของทวีป (ข้อมูลจาก window._svCr ใน w/soul.js)
//     · ส่งค่าเข้า roll ก่อนเริ่มชีวิต (ห่อ rootOf ชั่วคราวระหว่าง crStart แบบเดียวกับที่ lk ห่อ goBirth) → ระบบทวีปรับไปตั้ง S.svB ตามปกติ
// ============================================================
try{(()=>{
if(window._cr2)return;window._cr2=1;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X=t=>{try{return xT(t)}catch(e){return t}};
const F=n=>{try{return fmt(n)}catch(e){return String(n)}};
const soulOn=()=>{try{return !!(window._svCr&&_svCr.isSoul())}catch(e){return false}};
const OT_COST=[0,2,4,7];
const GRID=new Set(['era','fam','tal','ow','svR','svO','svP']);

const st=document.createElement('style');st.id='cr2Css';st.textContent=`
#create .cr2I{font-size:12.5px;color:#a9a2bd;margin:0 0 8px}
#create .cr2G{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:7px}
#create .cr2O{position:relative;display:flex;flex-direction:column;gap:2px;min-height:58px;padding:9px 11px 9px;border-radius:14px;border:1px solid #3a3354;background:#1c1929;color:#d9cfb8;font:inherit;text-align:left;cursor:pointer}
#create .cr2O b{font-size:14px;color:#efe6d4;padding-right:42px;line-height:1.3}#create .cr2O small{font-size:11.5px;color:#a9a2bd;line-height:1.4}
#create .cr2O .cc{position:absolute;right:8px;top:8px;font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;background:rgba(255,255,255,.07);color:#cfc7b4}
#create .cr2O .cc.ref{color:#7fd39a}#create .cr2O .cc.up{color:#f2c14e}
#create .cr2O.on{border-color:#f2c14e;background:rgba(242,193,78,.1)}#create .cr2O.on b{color:#f2c14e}
#create .cr2O.over{opacity:.5}
#create .cr2T{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}#create .cr2T button{min-height:38px;padding:4px 12px;border-radius:999px;border:1px solid #3a3354;background:#1c1929;color:#d9cfb8;font:inherit;font-size:13px;cursor:pointer}
#create .cr2T button.on{background:linear-gradient(180deg,#f4cc6e,#f2c14e);border-color:#f2c14e;color:#12100d}
#create .cr2P{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 10px}#create .cr2P div{padding:10px;border-radius:14px;border:1px solid #3a3354;background:#1c1929;text-align:center}
#create .cr2P i{display:block;font-style:normal;font-size:26px}#create .cr2P b{display:block;color:#efe6d4;font-size:14px}#create .cr2P small{display:block;font-size:11.5px;color:#a9a2bd}
#create .cr2Btn{width:100%;min-height:44px;border-radius:12px;border:1px solid #3a3354;background:transparent;color:#d9cfb8;font:inherit;cursor:pointer}
@media (min-width:760px){#create .cr2G{grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}}`;
document.head.appendChild(st);

// ---------- ขั้น ----------
{const _cs=crSteps;crSteps=function(){let s=_cs.apply(this,arguments);try{if(C&&!C.lookOnly&&soulOn()){if(C.svR==null){C.svR=1;C.svO={t:'atk',ti:0};C.svP=null}C.era=0;
 s=s.filter(x=>x[1]!=='era').map(x=>x[1]==='fam'?['ครอบครัว','fam']:x[1]==='tal'?['พลังวิญญาณแต่กำเนิด','tal']:x[1]==='ow'?['ดวงวิญญาณ','ow']:x);
 const i=s.findIndex(x=>x[1]==='fam');s.splice(i<0?1:i,0,['แคว้นที่เกิด','svR']);const j=s.findIndex(x=>x[1]==='ow');s.splice(j<0?s.length-1:j,0,['ลางดวงจิต','svO'],['ดวงจิตพ่อแม่','svP'])}}catch(e){}return s}}
{const _sp=crSpent;crSpent=function(){let v=_sp.apply(this,arguments);try{if(C&&!C.lookOnly&&soulOn()&&C.svO)v+=OT_COST[C.svO.ti]||0}catch(e){}return v}}

// ---------- การ์ดตัวเลือก ----------
const tag=(key,i)=>{const base=(()=>{const o=C[key];C[key]=0;const z=crSpent();C[key]=o;return z})();const o=C[key];C[key]=i;const v=crSpent();C[key]=o;const d=v-base;return d>0?`<span class="cc up">${d} แต้ม</span>`:d<0?`<span class="cc ref">คืน ${-d}</span>`:`<span class="cc">ฟรี</span>`};
function opts(key){const A=window._svCr,sl=soulOn();
 if(key==='era')return ERAS.map((v,i)=>[X(v.n),X(v.d||'')]);
 if(key==='fam')return FAMILY.slice(0,CR_FAM.length).map((v,i)=>{if(sl&&A){const f=A.famOf(v);return[`${f[0]} ${f[1]}`,`${X(v.n)} · ${f[2]} · เงินตั้งต้น ${F(v.money||0)}`]}return[X(v.n),X((v.d||(v.heirType?'สืบสายเลือดผู้นำ'+v.heirType+' — ชื่อสำนักสุ่มตอนเกิด':''))+` · เงินตั้งต้น ${F(v.money||0)}`)]});
 if(key==='tal')return TALENT.slice(0,CR_TAL.length).map(v=>{if(sl&&A){const n=A.innOf(v.m);return[n[1],`ตอนปลุกดวงจิตได้ระดับ ${n[2][0]===n[2][1]?n[2][0]:n[2][0]+'–'+n[2][1]} · ความเร็วฝึก ×${(v.m||1).toFixed(1)}`]}return[X(CFG.xian?rootOf(v):v.n),X(v.d||'')+` · ความเร็วฝึก ×${v.m}`]});
 if(key==='ow')return sl?[['⭕ ชาวทวีปวิญญาณ','เกิดและเติบโตในทวีปตามปกติ'],['🌌 ผู้ข้ามมิติ','วิญญาณจากโลกอื่น ความทรงจำตื่นตอน 4–8 ขวบ พร้อมของติดตัว 1 ชิ้น']]:[[CFG.xian?'ชาวโลกเซียน':'ชาวยุทธภพ','เกิดและเติบโตในโลกนี้ตามปกติ'],['🌌 ผู้ข้ามมิติ','วิญญาณจากโลกอื่น ความทรงจำตื่นตอน 4–8 ขวบ พร้อมของติดตัว 1 ชิ้น (สุ่มโลกและของ)']];
 if(key==='svR'&&A)return A.REG.map(r=>[`${r[1]} ${r[2]}`,r[3]]);
 return[]}
function grid(key){const L=opts(key),left=CR_PTS-crSpent();return`<div class="cr2G">${L.map((o,i)=>{const on=C[key]===i,over=!on&&(()=>{const c0=C[key];C[key]=i;const v=CR_PTS-crSpent();C[key]=c0;return v<0})();
 return`<button type="button" class="cr2O ${on?'on':''} ${over?'over':''}" onclick="cr2Set('${key}',${i})"><b>${on?'✓ ':''}${E(o[0])}</b><small>${E(o[1])}</small>${key==='svR'?'':tag(key,i)}</button>`}).join('')}</div>`}
function body(key){const A=window._svCr;
 if(key==='svO'&&A){const O=C.svO||{t:'atk',ti:0};return`<p class="cr2I">ลางที่เห็นในฝันตอนแม่ตั้งครรภ์ บอกว่าดวงจิตจะเอนไปสายไหน · ลางยิ่งชัด ยิ่งเอนแรงและลุ้นของหายากขึ้น</p>
  <div class="cr2T">${Object.entries(A.TYN).map(([k,v])=>`<button type="button" class="${O.t===k?'on':''}" onclick="cr2O('t','${k}')">${E(Array.isArray(v)?v.join(' '):v)}</button>`).join('')}</div>
  <p class="cr2I">${E(A.OMT[O.t]||'')}</p><div class="cr2G">${A.OTIER.map((t,i)=>`<button type="button" class="cr2O ${O.ti===i?'on':''}" onclick="cr2O('ti',${i})"><b>${O.ti===i?'✓ ':''}${E(t.n)}</b><small>เอนไปทางสายนี้ ${Math.round(t.bias*100)}%${t.up?` · ลุ้นหายากขึ้น ${Math.round(t.up*100)}%`:''}${t.dual?` · ลุ้นดวงจิตคู่ ${Math.round(t.dual*100)}%`:''}</small><span class="cc ${OT_COST[i]?'up':''}">${OT_COST[i]?OT_COST[i]+' แต้ม':'ฟรี'}</span></button>`).join('')}</div>`}
 if(key==='svP'&&A){if(!C.svP)rollP();const P=(C.svP||[]).map(id=>A.spOf(id)||[]),RN=['ธรรมดา','หายาก','ล้ำค่า','ตำนาน'];
  return`<p class="cr2I">ดวงจิตของพ่อแม่มีผลกับโอกาสได้ดวงจิตแบบเดียวกัน · ครอบครัวที่ดีขึ้นมีโอกาสได้ดวงจิตหายากขึ้น</p><div class="cr2P">${['👨 พ่อ','👩 แม่'].map((w,i)=>{const p=P[i]||[];return`<div><small>${w}</small><i>${E(p[1]||'❔')}</i><b>${E(p[2]||'—')}</b><small>${E(RN[p[5]|0]||'')}</small></div>`}).join('')}</div><button type="button" class="cr2Btn" onclick="cr2P()">🎲 สุ่มดวงจิตพ่อแม่ใหม่</button>`}
 const intro={era:'ยุคที่เกิดกำหนดเหตุการณ์ใหญ่ของโลก',fam:'ครอบครัวกำหนดเงินตั้งต้นและเส้นทางช่วงเด็ก · ครอบครัวลำบากได้แต้มคืน',tal:soulOn()?'พลังวิญญาณแต่กำเนิดกำหนดระดับตอนปลุกดวงจิตและความเร็วฝึก':(CFG.xian?'รากวิญญาณกำหนดความเร็วฝึกตน':'กระดูกกำหนดความเร็วฝึกวิชา'),ow:'ผู้ข้ามมิติจำชาติก่อนได้และมีของติดตัว',svR:'แคว้นกำหนดสถาบันใกล้บ้าน สัตว์วิญญาณ และเรื่องที่เจอช่วงเด็ก'}[key]||'';
 return`${intro?`<p class="cr2I">${E(intro)}</p>`:''}${grid(key)}`}
function rollP(){try{const A=window._svCr,sh=A.famOf(FAMILY[C.fam]||FAMILY[0])[3].sh;C.svP=[A.spRoll(sh)[0],A.spRoll(sh)[0]]}catch(e){}}
window.cr2Set=function(k,i){try{C[k]=i;if(k==='fam'&&soulOn())C.svP=null;sfx&&sfx('click')}catch(e){}keep(()=>crDraw())};
window.cr2O=function(k,v){try{C.svO=Object.assign({t:'atk',ti:0},C.svO||{},{[k]:v})}catch(e){}keep(()=>crDraw())};
window.cr2P=function(){rollP();keep(()=>crDraw())};
const keep=f=>{const b=document.getElementById('crBody'),sc=b?b.scrollTop:0;f();const b2=document.getElementById('crBody');if(b2)b2.scrollTop=sc};

// ---------- วาด ----------
{const _cd=crDraw;crDraw=function(){try{if(C&&!C.lookOnly){if(C.fam>=CR_FAM.length)C.fam=0;if(C.tal>=CR_TAL.length)C.tal=1}}catch(e){}const r=_cd.apply(this,arguments);try{if(!C||C.lookOnly)return r;const st=crSteps(),key=(st[crStep]||[])[1];if(!GRID.has(key))return r;const b=document.getElementById('crBody');if(!b)return r;
 if((key==='svR'||key==='svO'||key==='svP')&&!soulOn())return r;b.innerHTML=X(body(key));
 const s=document.getElementById('crSum');if(s&&soulOn()){const A=window._svCr,rg=A.REG[C.svR|0],f=A.famOf(FAMILY[C.fam]||FAMILY[0]),O=C.svO||{t:'atk',ti:0},ty=A.TYN[O.t];s.textContent=`${rg?rg[1]+' '+rg[2]:''} · ${f[1]} · ${A.innOf((TALENT[C.tal]||{}).m)[1]} · ${Array.isArray(ty)?ty[1]:ty}`}}catch(e){console.error('cr2',e)}return r}}

// ---------- เริ่มชีวิต: ส่งค่าของทวีปเข้า roll ----------
{const _st=crStart;crStart=function(){if(!(C&&!C.lookOnly&&soulOn()))return _st.apply(this,arguments);const A=window._svCr;if(!C.svP)rollP();
 const inj={svR:(A.REG[C.svR|0]||A.REG[1])[0],svO:{t:(C.svO||{}).t||'atk',ti:(C.svO||{}).ti|0},svP:(C.svP||[]).slice()};const ro=window.rootOf;
 window.rootOf=function(){const v=ro.apply(this,arguments);try{if(typeof roll!=='undefined'&&roll&&roll.custom){Object.assign(roll,JSON.parse(JSON.stringify(inj)));if(roll.f)roll.f.svC=0}}catch(e){}return v};
 try{return _st.apply(this,arguments)}finally{window.rootOf=ro}}}
})()}catch(e){console.error('cr2',e)}
try{wReady('cr2')}catch(e){}
