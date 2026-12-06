// ============================================================
// /w/wx3.js 🌍 ตัวช่วยชุดโลกอ่อน (หมอก/แฟนตาซี/ทะลุฟ้า/โลกย่อยยุคปัจจุบัน/วิญญาณยุทธ์/สัตว์อสูร)
//  • ธงโลกย่อยทุกปี: fw_<hero|trash|lost|magic|noble> (แฟนตาซี S.mw.fan.w) · wx_<doom|tower|gatewon|hunter> (ยุคปัจจุบันโลกปกติ)
//  • 🧠 สติแห่งหมอก S._fgSan (100 → 0) · _evfx.san (o.san) · ต่ำกว่า 30 ภาพหลอนถี่ขึ้น · ถึง 0 → เหตุการณ์ fz_end แล้วฟื้นเหลือ 40
//  • _evfx.okset: ตั้งธง o.okset เฉพาะเมื่อ chance สำเร็จ (evd ตั้ง ctx.ok)
//  • 🧩 ความลับแต่ละโลก lg_<โลก>_<เลข> เก็บข้ามชาติ LS murim_lg2 · ครบโลก → ฉากเต็มจอ + พรชีวิตหน้าในโลกนั้น · หน้า _wx3.book()
// ============================================================
(function(){if(window._wx3)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const M=()=>window._myth||null,lg=(h,c)=>{try{log(h,c||'')}catch(e){}};
const BOOK={
 fog:['🌫️ นครม่านหมอก',['ผู้ตรวจการกับด้ายแดง','ระฆังครั้งที่สิบสาม','ถ้วยชาสองใบ','หมอกคือความทรงจำ','โรงงานตะเกียงที่ไม่เคยดับ','คนที่ยังรออยู่หัวมุม'],'ผู้ฟังเสียงระฆังที่สิบสาม'],
 fan:['🏰 แฟนตาซี',['ผู้กล้าทุกห้าสิบปี','ดันเจี้ยนของเจ้าเก็บของ','เข็มกลัดไว้อาลัย','ห้องใต้ดินของวิทยาลัย','คืนที่ปากกาชนะดาบ','ดวงจันทร์สองดวงระดับสายตา'],'ผู้รู้เรื่องที่ไม่มีในตำนาน'],
 sky:['🌠 ทะลุฟ้าดารา',['เพลงกล่อมเด็กจากต้นตอดาวตก','ยีนในตลาดมืด','ทางหน่วยเจ็ด'],'ผู้ได้ยินเพลงจากฟ้า'],
 mw:['🏙️ ยุคปัจจุบัน',['นิทานในหลุมหลบภัย','ธงเหลืองข้างกอหญ้า','พรข้อเดียวบนยอดหอ','ผลึกสิบสองก้อน','แรงก์ที่ถูกซ่อน'],'ผู้รอดชีวิตห้าโลก'],
 soul:['💠 วิญญาณยุทธ์',['ทีมเจ็ดประหลาด','กระดูกหมื่นปี'],'ผู้นำทีมเจ็ดประหลาด'],
 beast:['🐺 สัตว์อสูร',['กระต่ายตัวแรกของลูกฝูง','ขนมปังหน้าประตู'],'จ่าฝูงที่ยืนสองขา']};
const HINT={fog:['คดีที่ปากถูกเย็บด้วยด้ายแดง','สมาคมที่รู้ว่าหมอกมาจากไหน','ที่นั่งหัวโต๊ะ','เมื่อสติขาด จงเดินเข้าไป','ปล่องควันที่ลอยทวนลม','คนที่คุณไม่ยอมปล่อย'],fan:['ห้องเรียนที่แตกเป็นสามฝ่าย','สกิลที่ทุกคนหัวเราะ','ชื่อบนเข็มกลัด','นักเรียนที่ไม่ได้กลับบ้าน','บัลลังก์ว่าง','มังกรเด็กที่หายจากรัง'],sky:['ข้อมูลลับเรื่องดาวตก','หมอเถื่อนชั้นใต้ดิน','วิทยุสี่นคร'],mw:['☄️ คืนในหลุมหลบภัย','☄️ สิบปีหลังวันชน','🏰 ชั้นร้อยของหอคอย','💀 เที่ยงคืนวันยึดเมือง','⚡ เครื่องวัดที่ "เสีย"'],soul:['ศึกสถาบันทั้งทวีป','ป่าวิญญาณลึก'],beast:['ลูกฝูงรุ่นใหม่','คืนจันทร์เต็มดวง']};
const G2=()=>LSg('murim_lg2',{})||{};
function scan(){try{if(!S||!S.edf)return;const g=G2();let ch=0;for(const k in S.edf){const m=/^lg_([a-z]+)_(\d+)$/.exec(k);if(!m||!BOOK[m[1]])continue;const w=m[1],i=m[2];g[w]=g[w]||{};if(g[w][i])continue;g[w][i]=1;ch=1;
  const B=BOOK[w],n=Object.keys(g[w]).length,tot=B[1].length;
  setTimeout(()=>{try{island({big:1,ic:'🧩',h:`ความลับ${B[0]} ${n}/${tot}`,t:`「${B[1][+i-1]||''}」 · เก็บข้ามชาติ ดูได้ที่ 🌟 ระบบเสริม`,kind:'rainbow',ms:4500})}catch(e){}},1500);
  if(n>=tot&&!g[w].done){g[w].done=1;g[w].bless=1;setTimeout(()=>{try{M()&&M().cine({ic:'🧩',pre:'ไขความลับครบทั้งโลก',big:B[2],sub:B[0]+' · ชีวิตหน้าในโลกนี้จะได้รับพร',k:'gold',ms:2800})}catch(e){}},3000)}}
 if(ch)LSs('murim_lg2',g)}catch(e){}}
const wk=()=>{try{return M()?M().W():''}catch(e){return''}};
const wOf=Mw=>!Mw?'':Mw.hw>0?'hunter':(Mw.wx&&Mw.wx.on?Mw.wx.id:'');
H.on('life','wx3',()=>{try{if(!S)return;delete S._fgSan;S._wx3B=0;
 setTimeout(()=>{try{const w=wk(),k=w==='fan'||w==='fog'||w==='sky'||w==='soul'||w==='beast'?w:w==='mw'?'mw':'';const g=G2();if(k&&g[k]&&g[k].bless){S._wx3B=k}}catch(e){}},1500)}catch(e){}});
H.on('year','wx3',()=>{try{if(!S||!S.alive)return;S.edf=S.edf||{};const Mw=S.mw;
 if(Mw&&Mw.fan&&Mw.fan.w)S.edf['fw_'+Mw.fan.w]=1;
 else if(Mw&&!Mw.fan&&!Mw.fog&&!Mw.sky){const x=wOf(Mw);if(x)S.edf['wx_'+x]=1}
 if(S._wx3B&&(S.age|0)>=16){const k=S._wx3B;S._wx3B=0;lg(`🧩 พรแห่งผู้ไขความลับ${BOOK[k][0]}จากชาติก่อนตื่นขึ้น${M()?M().eff({pw:.06,int:3}):''}`,'myth')}
 // 🧠 หมอก: สติต่ำ = ภาพหลอนถี่ขึ้น
 if(wk()==='fog'&&S._fgSan!=null&&S._fgSan<30&&Math.random()<.18&&!choice._cur&&!modalOpen&&window.EVD){const id=pk(['fh1','fh2','fh3']);try{EVD.run(id)}catch(e){}}
 scan()}catch(e){console.error('wx3 year',e)}});
H.on('death','wx3',()=>{try{scan()}catch(e){}});
const pk=a=>a[Math.floor(Math.random()*a.length)];
const FX=window._evfx=window._evfx||{};
FX.okset=(ctx,o)=>{try{if(ctx&&ctx.ok===1&&o.okset){S.edf=S.edf||{};String(o.okset).split(',').forEach(k=>S.edf[k.trim()]=1)}}catch(e){}};
FX.san=(ctx,o)=>{try{const d=+o.san||0;const v0=S._fgSan==null?100:S._fgSan,v=Math.max(0,Math.min(100,v0+d));S._fgSan=v;
 const tag=v>=70?'🧠 สติยังมั่นคง':v>=40?'🧠 สติเริ่มสั่นคลอน':v>0?'🧠 สติใกล้ขาด — ภาพหลอนจะถี่ขึ้น':'🌀 สติขาดผึง';
 if(Math.floor(v0/30)!==Math.floor(v/30)||v===0)lg(`${tag} (${v}/100)`,'sum');
 if(v===0&&!S.edf.fz_done){S.edf.fz_done=1;setTimeout(()=>{try{if(S&&S.alive){S._fgSan=40;EVD.run('fz_end')}}catch(e){}},1600)}}catch(e){}};
// ---------- หน้า 🧩 ----------
function book(){const g=G2();modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🧩 ความลับแต่ละโลก</h3><p class="tag2" style="margin-top:-4px">ความลับเก็บข้ามชาติ · ไขครบโลกไหน ชีวิตหน้าในโลกนั้นได้พร (พลัง +6% · ปัญญา +3 ตอนอายุ 16)</p>
 ${Object.keys(BOOK).map(w=>{const B=BOOK[w],h=g[w]||{},n=B[1].filter((_,i)=>h[i+1]).length;return`<div class="wx3W"><div class="wx3H"><b>${B[0]}</b><span>${n}/${B[1].length}${h.done?' · 🏅 '+E(B[2]):''}</span></div><div class="wx3B"><i style="width:${Math.round(n/B[1].length*100)}%"></i></div>${B[1].map((t,i)=>`<div class="wx3I">${h[i+1]?'✅ '+E(t):'❔ <span style="opacity:.7">ร่องรอย: '+E((HINT[w]||[])[i]||'ยังไม่มีใครรู้')+'</span>'}</div>`).join('')}</div>`}).join('')}`,'wx3')}
window._wx3={book,BOOK,scan};
const css=document.createElement('style');css.textContent=`
#modal[data-k="wx3"] .wx3W{margin:8px 0;padding:8px 10px;border-radius:10px;background:rgba(255,215,120,.06);border:1px solid rgba(255,220,150,.18)}
#modal[data-k="wx3"] .wx3H{display:flex;justify-content:space-between;gap:8px;font-size:14px}
#modal[data-k="wx3"] .wx3H span{font-size:12px;opacity:.8}
#modal[data-k="wx3"] .wx3B{height:6px;border-radius:4px;background:rgba(255,255,255,.08);margin:6px 0;overflow:hidden}
#modal[data-k="wx3"] .wx3B i{display:block;height:100%;background:linear-gradient(90deg,#c9962b,#ffd76a)}
#modal[data-k="wx3"] .wx3I{font-size:12.5px;opacity:.85;margin:2px 0}
`;document.head.appendChild(css);
try{wReady('wx3')}catch(e){}
})();
