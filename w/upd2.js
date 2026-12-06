// 📜 หน้าบันทึกอัปเดตโฉมใหม่ (BLOCK 359 · openUpdate ใน app.js เรียก window._upd2.open() ถ้าโหลดแล้ว)
// รูปแบบรุ่นใหม่ใน CHANGELOG: {v,d,s?:'big'|'mid'|'sm',t?:หัวเรื่อง,sub?:คำโปรย,it:[{c:หมวด,i:อีโมจิ,t:ชื่อเรื่อง,s:บรรทัดสั้น,b:[รายละเอียด],go?:'โค้ดพาไป',gt?:'ป้ายปุ่ม'}]}
// รุ่นเก่า (l:[html]) แสดงเป็นรายการพับได้อัตโนมัติ · ขนาด: s หรือจากเลข x.0=ใหญ่ x.y=ย่อย x.y.z=เล็ก
(function(){
const D=document,E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TX=h=>String(h||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const SZ={big:['ใหญ่','u2Big'],mid:['ย่อย','u2Mid'],sm:['เล็ก','u2Sm']};
const CC={'สร้างโลก':'#f2c46d','โลกเดิมเข้มข้นขึ้น':'#8fa6e8','ติดเกาะ':'#5dcaa5','มินิเกม':'#97c459','ระบบใหม่':'#b9a3f0','ใช้ง่ายขึ้น':'#6fc3e8','แก้บั๊ก':'#e88a7a','หน้าตาใหม่':'#e8a0d0'};
const cc=c=>CC[c]||'#c9b896';
let sel=0,cat='all',sf='all',smO={},opn={};
const L=()=>{try{return CHANGELOG||[]}catch(e){return[]}};
function size(c){if(c.s&&SZ[c.s])return c.s;const p=String(c.v).split('.');return p.length>2?'sm':(p[1]==='0'||p.length<2)?'big':'mid'}
// รุ่นเก่า: แยกอีโมจิ · ชื่อจาก <b> · ที่เหลือเป็นรายละเอียด
function items(c){if(Array.isArray(c.it))return c.it;
 return(c.l||[]).map(h=>{h=String(h);const m=/<b>([\s\S]*?)<\/b>/.exec(h);const t0=TX(h);
  const i=(/^\s*([^\s\wก-๙<]{1,3})\s/.exec(t0)||[])[1]||'•';let t,s;
  if(m){t=TX(m[1]);s=TX(h.slice(m.index+m[0].length)).replace(/^[—\-:·\s]+/,'')}else{t=t0.replace(i,'').trim();s=''}
  if(!t){t=t0.slice(0,40);s=t0.slice(40)}
  return{c:/^(🛠|🐛|🔧)/.test(t0)||/^แก้บั๊ก/.test(t)?'แก้บั๊ก':'',i,t,s,b:[],raw:s.length>90}})}
function summ(c){if(c.t)return c.t;const I=items(c);return I.slice(0,2).map(x=>x.t).join(' · ')}
function tag(s){const z=SZ[s];return`<span class="u2T ${z[1]}">${z[0]}</span>`}
function hero(c,i){const I=items(c),cs=[...new Set(I.map(x=>x.c).filter(Boolean))],bug=I.filter(x=>x.c==='แก้บั๊ก').length;
 return`<div class="u2Hero">
 <div class="u2Row">${i===0?'<span class="u2T u2New">ใหม่</span>':''}${tag(size(c))}<span class="u2M u2R">${E(c.d||'')}</span></div>
 <div class="u2Ht">${E(c.t||('v'+c.v))}</div>${c.sub?`<div class="u2M">${E(c.sub)}</div>`:c.t?'':`<div class="u2M">v${E(c.v)}</div>`}
 <div class="u2St"><span><b>${I.length}</b> เรื่อง</span>${cs.length>1?`<span><b>${cs.length}</b> หมวด</span>`:''}${bug?`<span>🛠️ แก้บั๊ก ${bug}</span>`:''}</div></div>`}
function card(x,k,first){const o=opn[k]!=null?opn[k]:first;const has=(x.b&&x.b.length)||x.go||x.raw;
 return`<div class="u2It${o?' op':''}${has?'':' u2Flat'}" onclick="_upd2.tg('${k}',this)"><div class="u2Ih"><span class="u2Ic">${E(x.i||'•')}</span><b>${E(x.t)}</b>${has?'<span class="u2Ch">⌄</span>':''}</div>
 ${x.s?`<div class="u2M u2S${x.raw?' u2Cl':''}">${E(x.s)}</div>`:''}
 ${has?`<div class="u2X">${x.b&&x.b.length?`<ul>${x.b.map(y=>`<li>${E(y)}</li>`).join('')}</ul>`:''}${x.go?`<button type="button" class="u2Go" onclick="event.stopPropagation();_upd2.go('${k}')">${E(x.gt||'ไปลองเลย')} ›</button>`:''}</div>`:''}</div>`}
function body(c){const I=items(c);const cs=[];I.forEach(x=>{if(x.c&&!cs.includes(x.c))cs.push(x.c)});
 if(cs.length<2)return I.map((x,j)=>card(x,sel+'_'+j,j===0)).join('');
 if(cat!=='all'&&!cs.includes(cat))cat='all';
 let h=`<div class="u2Cf"><button type="button" class="${cat==='all'?'on':''}" onclick="_upd2.cat('all')">ทั้งหมด ${I.length}</button>${cs.map(k=>`<button type="button" class="${cat===k?'on':''}" style="--u2c:${cc(k)}" onclick="_upd2.cat('${E(k)}')">${E(k)} ${I.filter(x=>x.c===k).length}</button>`).join('')}</div>`;
 const noC=I.filter(x=>!x.c);let fi=1;
 cs.concat(noC.length?['']:[]).forEach(k=>{if(cat!=='all'&&cat!==k)return;const G=I.map((x,j)=>[x,j]).filter(([x])=>(x.c||'')===k);
  h+=`<div class="u2G"><span class="u2Sq" style="background:${k?cc(k):'#888'}"></span>${E(k||'อื่นๆ')} <span class="u2M">${G.length} อย่าง</span></div>`+G.map(([x,j])=>{const r=card(x,sel+'_'+j,fi);fi=0;return r}).join('')});
 return h}
function tl(){const A=L();let h='',run=[];
 const flush=()=>{if(!run.length)return;if(run.length===1){h+=row(run[0]);run=[];return}const k=run[0][1];
  if(sf==='all'||sf==='sm'){h+=`<div class="u2Tr" style="--u2d:#888780" onclick="_upd2.sm(${k})"><span class="u2M">เล็ก/แก้บั๊ก ${run.length} ครั้ง · v${E(run[run.length-1][0].v)}–${E(run[0][0].v)} <span class="u2A">${smO[k]?'ย่อ ▴':'กางดู ▾'}</span></span></div>`;if(smO[k])run.forEach(r=>h+=row(r,1))}run=[]};
 const row=([c,i],sub)=>{const s=size(c);if(sf!=='all'&&sf!==s&&!sub)return'';const col=s==='big'?'#f2c46d':s==='mid'?'#3d6fb2':'#888780';
  return`<div class="u2Tr${sub?' u2Sub':''}${s==='big'?' u2TrB':''}" style="--u2d:${col}" onclick="_upd2.pick(${i})">${tag(s)} <b>v${E(c.v)}</b> <span class="u2M">${E(c.d||'')}</span><div class="u2M u2Cl">${E(summ(c))}</div></div>`};
 A.forEach((c,i)=>{if(i===sel)return;if(size(c)==='sm'){run.push([c,i]);return}flush();h+=row([c,i])});flush();
 return h||'<div class="u2M">ยังไม่มีรุ่นที่ตรงกับตัวกรอง</div>'}
function open(){const A=L();if(!A.length)return;if(sel>=A.length)sel=0;const c=A[sel];
 const pills=A.slice(0,3).map((x,i)=>`<button type="button" class="${i===sel?'on':''}" onclick="_upd2.pick(${i})">v${E(x.v)}</button>`).join('')+(sel>=3?`<button type="button" class="on">v${E(c.v)}</button>`:'')+`<button type="button" onclick="_upd2.old()">เก่ากว่า ▾</button>`;
 modal(`<button class="xbtn" onclick="closeUpdate()">✕</button><h3 class="u2h">📜 บันทึกอัปเดต <small>เวอร์ชันของคุณ ${E(VERSION)}</small></h3>
 <div class="u2"><div class="u2P">${pills}</div>${hero(c,sel)}<div class="u2B">${body(c)}</div>
 <div class="u2Oh" id="u2Old"><b>รุ่นก่อนหน้า</b><span class="u2Sf">${[['all','ทั้งหมด'],['big','ใหญ่'],['mid','ย่อย'],['sm','เล็ก']].map(([k,t])=>`<button type="button" class="${sf===k?'on':''}" onclick="_upd2.sf('${k}')">${t}</button>`).join('')}</span></div>
 <div class="u2Tl">${tl()}</div>
 <div class="u2Ft">เจอบั๊กแจ้งได้ที่ ☰ เมนู › แจ้งปัญหา</div>
 <button class="pbtn u2Ok" onclick="closeUpdate()">เข้าใจแล้ว</button></div>`,'update')}
function re(keep){const m=D.getElementById('modal');const sc=m?m.scrollTop:0;try{openUpdate()}catch(e){open()}if(keep&&m)m.scrollTop=sc}
window._upd2={open,
 pick(i){sel=i;cat='all';re();const m=D.getElementById('modal');if(m)m.scrollTop=0},
 cat(k){cat=k;re(1)},sf(k){sf=k;re(1)},sm(k){smO[k]=!smO[k];re(1)},
 tg(k,el){const o=!el.classList.contains('op');opn[k]=o;el.classList.toggle('op',o)},
 old(){const e=D.getElementById('u2Old');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},
 go(k){const[a,b]=String(k).split('_').map(Number);const x=items(L()[a]||{})[b];if(!x||!x.go)return;try{closeUpdate()}catch(e){}setTimeout(()=>{try{new Function(x.go)()}catch(e){console.error('upd2 go',e)}},250)}};
const st=D.createElement('style');st.textContent=`
#modal[data-k="update"] .u2h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}#modal[data-k="update"] .u2h small{margin-left:auto;font-size:11.5px;font-weight:400;color:var(--mut)}
#modal[data-k="update"] .u2h+.mwupd,#modal[data-k="update"] .mwCL{display:none}
#modal[data-k="update"] .u2{font-size:13.5px;line-height:1.55}
#modal[data-k="update"] .u2M{color:var(--mut);font-size:12.5px}
#modal[data-k="update"] .u2P{display:flex;gap:6px;overflow-x:auto;margin:4px 0 10px;padding-bottom:2px}
#modal[data-k="update"] .u2P button,#modal[data-k="update"] .u2Sf button{flex:none;padding:5px 12px;border-radius:999px;border:1px solid #ffffff2e;background:#ffffff08;color:inherit;font:inherit;font-size:12.5px;cursor:pointer}
#modal[data-k="update"] .u2P button.on,#modal[data-k="update"] .u2Sf button.on{background:#f2c46d;color:#3a2405;border-color:#f2c46d;font-weight:700}
#modal[data-k="update"] .u2T{display:inline-block;font-size:11px;padding:1px 8px;border-radius:999px;font-weight:700;line-height:1.6}
#modal[data-k="update"] .u2Big{background:#f2c46d;color:#3a2405}#modal[data-k="update"] .u2Mid{background:#3d6fb2;color:#e6f1fb}#modal[data-k="update"] .u2Sm{background:#ffffff22;color:#d3d1c7}#modal[data-k="update"] .u2New{background:#2c9d5b;color:#fff}
#modal[data-k="update"] .u2Hero{border:1px solid #f2c46d55;border-radius:14px;padding:12px 14px;background:linear-gradient(160deg,#f2c46d1f,#ffffff05 70%)}
#modal[data-k="update"] .u2Row{display:flex;gap:6px;align-items:center}#modal[data-k="update"] .u2R{margin-left:auto}
#modal[data-k="update"] .u2Ht{font-size:20px;font-weight:800;margin:6px 0 2px;line-height:1.3}
#modal[data-k="update"] .u2St{display:flex;gap:14px;margin-top:8px;font-size:12.5px;color:var(--mut)}#modal[data-k="update"] .u2St b{color:#f2c46d}
#modal[data-k="update"] .u2Cf{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 2px}
#modal[data-k="update"] .u2Cf button{padding:4px 10px;border-radius:9px;border:1px solid #ffffff2a;background:none;color:inherit;font:inherit;font-size:12px;cursor:pointer}
#modal[data-k="update"] .u2Cf button.on{border-color:var(--u2c,#f2c46d);color:var(--u2c,#f2c46d);background:#ffffff0d}
#modal[data-k="update"] .u2G{margin:14px 0 4px;font-weight:700;display:flex;align-items:center;gap:6px}#modal[data-k="update"] .u2Sq{width:8px;height:8px;border-radius:2px}
#modal[data-k="update"] .u2B{margin-top:6px}
#modal[data-k="update"] .u2It{border:1px solid #ffffff1c;border-radius:12px;padding:10px 12px;margin:6px 0;background:#ffffff06;cursor:pointer}#modal[data-k="update"] .u2It.u2Flat{cursor:default}
#modal[data-k="update"] .u2Ih{display:flex;gap:8px;align-items:flex-start}#modal[data-k="update"] .u2Ih b{flex:1}#modal[data-k="update"] .u2Ic{flex:none;width:22px;text-align:center}
#modal[data-k="update"] .u2Ch{flex:none;color:var(--mut);transition:transform .2s}#modal[data-k="update"] .u2It.op .u2Ch{transform:rotate(180deg)}
#modal[data-k="update"] .u2S{margin:2px 0 0 30px}
#modal[data-k="update"] .u2Cl{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#modal[data-k="update"] .u2It.op .u2Cl{display:block}
#modal[data-k="update"] .u2X{display:none;margin:6px 0 0 30px}#modal[data-k="update"] .u2It.op .u2X{display:block}
#modal[data-k="update"] .u2X ul{margin:2px 0 6px;padding-left:16px}#modal[data-k="update"] .u2X li{margin:2px 0;font-size:13px}
#modal[data-k="update"] .u2Go{padding:5px 14px;border-radius:10px;border:1px solid #f2c46d;background:none;color:#f2c46d;font:inherit;font-size:12.5px;cursor:pointer}
#modal[data-k="update"] .u2Oh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:20px 0 6px;scroll-margin-top:10px}#modal[data-k="update"] .u2Sf{display:flex;gap:4px}#modal[data-k="update"] .u2Sf button{padding:3px 9px;font-size:11.5px}
#modal[data-k="update"] .u2Tl{border-left:2px solid #ffffff1a;margin:4px 0 0 5px;padding-left:12px}
#modal[data-k="update"] .u2Tr{position:relative;margin:8px 0;padding:4px 0;cursor:pointer}#modal[data-k="update"] .u2Tr:before{content:'';position:absolute;left:-18px;top:9px;width:10px;height:10px;border-radius:50%;background:var(--u2d)}
#modal[data-k="update"] .u2TrB{border:1px solid #f2c46d44;border-radius:12px;padding:8px 10px;background:#ffffff06}#modal[data-k="update"] .u2TrB:before{left:-19px;top:13px;width:12px;height:12px}
#modal[data-k="update"] .u2Sub{margin-left:8px;opacity:.9}#modal[data-k="update"] .u2A{color:#f2c46d}
#modal[data-k="update"] .u2Ft{margin:14px 0 10px;padding:10px;border:1px dashed #ffffff24;border-radius:10px;color:var(--mut);font-size:12.5px}
#modal[data-k="update"] .u2Ok{width:100%;font-size:16px;padding:10px}`;
D.head.appendChild(st);
// หน้าเก่าเปิดค้างอยู่ตอนไฟล์นี้โหลดเสร็จ → วาดใหม่เป็นแบบใหม่
try{const m=D.getElementById('modal');if(typeof modalOpen!=='undefined'&&modalOpen&&m&&m.dataset.k==='update')openUpdate()}catch(e){}
try{wReady('upd2')}catch(e){}
})();
