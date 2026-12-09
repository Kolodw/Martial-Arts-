// ============================================================
// /w/fit.js 📐 ปรับหน้าเล่นตามความสูงจอจริง (มือถือ · BLOCK 404)
//  ปัญหา (บอส + ภาพผู้เล่น จอเตี้ยมีแถบ Chrome + ปุ่มนำทาง Android): แถบหัว 80 + ฉาก 212px เท่ากันทุกจอ
//   จอ 640px ฟีดเหลือ 226px · เปิดแผงโฟกัส/แถบเควส/ปุ่ม "ขึ้นสู่โลกเทพ" เพิ่ม → ฟีดเหลือ ~4 บรรทัด · แถบยกเลิก 2 วิ (#q5Bar) ลอยทับปุ่มล่าง
//  ทำ (เฉพาะ body:not(.desk) และไม่ใช่จอแนวนอน mLand):
//   1) ฟีดได้ ≥40% ของจอเสมอ: วัดส่วนที่เหลือทุกครั้งที่ขนาด/เนื้อหาเปลี่ยน แล้วย่อฉาก 212 → ต่ำสุด 64px (ตัดขอบบน ตัวละครยังอยู่) · โตกลับเองเมื่อที่พอ
//   2) จอเตี้ย (<700px) โหมดกระชับ body.fitC: แถบหัวเหลือแถวหลัก · แถวปุ่มข้ามโลกบางลง · ปุ่มล่างเตี้ยลงแต่ยังแตะง่าย (≥44px)
//   3) #q5Bar / #rdChip วางเหนือแผงล่างจริง (วัดจาก .ctrl) ไม่ทับปุ่ม
//   4) ☰ → 📐 การแสดงผล: ฉาก อัตโนมัติ/เต็ม/ย่อ/ซ่อน · ตัวอักษรเล่าเรื่อง เล็ก/กลาง/ใหญ่ (LS murim_fitSc / murim_fitFz)
//   (#game ใช้ 100dvh อยู่แล้ว = ความสูงที่ไม่นับแถบ Chrome)
//  อ่านขนาดเฉพาะตอนจอ/เนื้อหาเปลี่ยน (ResizeObserver + ตัวเช็คทุก 1 วิแบบเทียบค่า) ไม่วนทุกเฟรม
// ============================================================
(function(){
if(window._fit)return;
const D=document,B=D.body,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{return window.LS?LS.get(k,d):d}catch(e){return d}},LSs=(k,v)=>{try{window.LS&&LS.set(k,v)}catch(e){}};
const MAX0=212,MIN=64,SMALL=110;
// ฉากปกติเตี้ยลงตามสัดส่วนจอ 2.3:1 (390px → 161) · แตะฉาก (scn-full ของ app.js) = ขยายได้ถึง 1.6:1 · เลื่อนอ่านฟีด (scn-mini) = เหลือแถบ
const MAXW=()=>Math.round(Math.min(MAX0,(innerWidth-20)/2.3)),FULLW=()=>Math.round(Math.min(340,(innerWidth-20)/1.6));let MAX=MAX0;
const st=D.createElement('style');st.id='fitCss';const P='html:root body.fitM.fitM.fitM.fitM.fitM.fitM';
st.textContent=`
${P} #game>#sceneBox{transition:none}
${P} #sceneBox #pxsView,${P} #sceneBox>canvas#scene{object-fit:cover!important;object-position:50% 100%!important}
${P}.fitH #game>#sceneBox{display:none!important}
${P}.fitC #game>.box.top #qPinRow,${P}.fitC #game>.box.top #t2BrR{display:none!important}
${P}.fitC #game>.box.top #mobAvaW canvas{width:32px!important;height:32px!important}
${P}.fitC #game .ctrl .onrow.hasasc{padding:4px 6px 6px!important}
${P}.fitC #game .ctrl .onrow.hasasc>#ascPill{min-height:34px!important;font-size:13px!important}
${P}.fitC #game .ctrl .crow>button.cb:not(#pauseBtn){min-height:44px!important;padding-top:2px!important;padding-bottom:2px!important}
${P}.fitC #game .ctrl .crow>#pauseBtn{min-height:52px!important}
${P}.fitC #game .ctrl .crow .cbL{font-size:10.5px!important}
${P}.fitC #game #qTrk .how{display:none!important}
html:root body.fitF0 #feed,html:root body.fitF0 #modal .opt,html:root body.fitF0 #modal p{zoom:.9}
html:root body.fitF2 #feed,html:root body.fitF2 #modal .opt,html:root body.fitF2 #modal p{zoom:1.12}
#modal[data-k="fit"] .fitG{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 12px}
#modal[data-k="fit"] .fitG button{min-height:44px;border-radius:10px;border:1px solid #ffffff2a;background:#ffffff0d;color:inherit;font:inherit;font-size:13px;cursor:pointer}
#modal[data-k="fit"] .fitG button.on{border-color:#e0ad52;background:#e0ad5226;color:#f3c878;font-weight:700}
#modal[data-k="fit"] .fitG3{grid-template-columns:repeat(3,1fr)}`;
D.head.appendChild(st);
const mode=()=>String(LSg('murim_fitSc','auto'));
const fz=()=>+LSg('murim_fitFz',1);
const vh=()=>{try{return Math.round((window.visualViewport&&visualViewport.height)||innerHeight)}catch(e){return innerHeight}};
const live=()=>{const g=$i('game');return !!(g&&g.classList.contains('on'))};
const mobile=()=>!B.classList.contains('desk')&&!B.classList.contains('mLand');
let lastH=-1,lastKey='';
function setScene(h){const sc=$i('sceneBox');if(!sc)return;h=Math.round(h);if(h===lastH&&sc.style.getPropertyValue('height')===h+'px')return;lastH=h;sc.style.setProperty('height',h+'px','important');sc.style.setProperty('max-height',h+'px','important');sc.style.setProperty('min-height','0px','important')}
function clearScene(){const sc=$i('sceneBox');if(!sc||lastH===-1)return;lastH=-1;['height','max-height','min-height'].forEach(p=>sc.style.removeProperty(p))}
function cls(c,on){if(B.classList.contains(c)!==on)B.classList.toggle(c,on)}
// ฉากที่ควรเป็น: ฟีดได้ ≥40% ของความสูงจอ
function fit(){try{
 const on=live()&&mobile();cls('fitM',on);const f=fz();cls('fitF0',f===0);cls('fitF2',f===2);
 if(!on){cls('fitC',false);cls('fitH',false);clearScene();return}
 const H=vh(),m=mode();cls('fitC',H<700);cls('fitH',m==='hide');
 const sc=$i('sceneBox'),fd=$i('feed');if(!sc||!fd)return;
 if(m==='hide')return;
 if($i('game').classList.contains('uxS')){clearScene();return} // ผู้เล่นพับฉากเอง (ux2) ไม่ยุ่ง
 MAX=MAXW();if(m==='full'){setScene(FULLW());return}if(m==='small'){setScene(SMALL);return}
 if(sc.classList.contains('scn-full')){setScene(FULLW());return}if(sc.classList.contains('scn-mini')){setScene(MIN);return}
 const S=sc.getBoundingClientRect().height,F=fd.getBoundingClientRect().height;
 const other=H-S-F;const want=Math.max(MIN,Math.min(MAX,H-other-Math.round(H*.40)));
 if(Math.abs(want-S)>=6)setScene(want);
 // ป้ายลอย: วางเหนือแผงล่างจริง
 const ct=D.querySelector('#game .ctrl');if(ct){const top=ct.getBoundingClientRect().top;if(top>0){const b=Math.round(innerHeight-top+8)+'px';const q=$i('q5Bar');if(q&&q.style.bottom!==b)q.style.setProperty('bottom',b,'important')}}
}catch(e){console.error('fit',e)}}
// ตัวเช็ค: ขนาดจอ/แผงล่าง/แถบหัวเปลี่ยน → คำนวณใหม่ (เทียบค่าก่อนทำงาน)
function key(){const c=D.querySelector('#game .ctrl'),t=D.querySelector('#game>.box.top'),q=$i('qTrk'),h=$i('hfRow'),w=$i('mwHud'),u=$i('hudW');const dt=$i('detail'),sb=$i('sceneBox');return [dt&&dt.offsetHeight,sb&&sb.className,vh(),innerWidth,c&&c.offsetHeight,t&&t.offsetHeight,q&&q.offsetHeight,h&&h.offsetHeight,w&&w.offsetHeight,u&&u.offsetHeight,live(),B.classList.contains('desk'),mode(),fz()].join(',')}
function tick(){const k=key();if(k!==lastKey){lastKey=k;fit();setTimeout(fit,80)}}
setInterval(tick,1000);addEventListener('resize',()=>{lastKey='';tick()});try{visualViewport&&visualViewport.addEventListener('resize',()=>{lastKey='';tick()})}catch(e){}
try{const ro=new ResizeObserver(()=>{lastKey='';tick()});const c=D.querySelector('#game .ctrl');if(c)ro.observe(c);const t=D.querySelector('#game>.box.top');if(t)ro.observe(t)}catch(e){}
// แตะฉาก/เลื่อนฟีด (คลาส scn-*) หรือกาง/หุบแผงสถานะ → คำนวณทันที ไม่รอรอบ 1 วิ
{let tries=0;const hook=()=>{const sb=$i('sceneBox'),dt=$i('detail');if(!sb){if(++tries<30)setTimeout(hook,1000);return}try{new MutationObserver(()=>{lastKey='';tick()}).observe(sb,{attributes:true,attributeFilter:['class']});if(dt)new MutationObserver(()=>{lastKey='';tick()}).observe(dt,{attributes:true,attributeFilter:['style','class']})}catch(e){}};hook()}
// q5Bar เพิ่งโผล่ → วางตำแหน่งทันที
try{new MutationObserver(()=>{const q=$i('q5Bar');if(q&&q.classList.contains('on'))fit()}).observe(B,{subtree:false,childList:true})}catch(e){}
setInterval(()=>{const q=$i('q5Bar');if(q&&q.classList.contains('on')&&B.classList.contains('fitM')){const ct=D.querySelector('#game .ctrl');if(ct){const b=Math.round(innerHeight-ct.getBoundingClientRect().top+8)+'px';if(q.style.bottom!==b)q.style.setProperty('bottom',b,'important')}}},300);
// ---------- ☰ เมนู → 📐 การแสดงผล ----------
window.fitOpen=function(){const m=mode(),f=fz();const b=(v,l,cur,fn)=>`<button type="button" class="${cur===v?'on':''}" onclick="${fn}('${v}')">${l}</button>`;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📐 การแสดงผล</h3><p class="tag2">จอเตี้ยแล้วอ่านเรื่องไม่ทัน → ปล่อยไว้ที่ "อัตโนมัติ" เกมจะย่อฉากให้ที่อ่านอย่างน้อย 40% ของจอ</p>
 <h4>🖼️ ภาพฉาก</h4><div class="fitG">${b('auto','อัตโนมัติ',m,'fitSc')}${b('full','เต็ม',m,'fitSc')}${b('small','ย่อ',m,'fitSc')}${b('hide','ซ่อน',m,'fitSc')}</div>
 <h4>🔤 ตัวอักษรเล่าเรื่อง</h4><div class="fitG fitG3">${b('0','เล็ก',String(f),'fitFz')}${b('1','กลาง',String(f),'fitFz')}${b('2','ใหญ่',String(f),'fitFz')}</div>`,'fit')};
window.fitSc=v=>{LSs('murim_fitSc',v);lastKey='';clearScene();tick();fitOpen()};
window.fitFz=v=>{LSs('murim_fitFz',+v);lastKey='';tick();fitOpen()};
try{H.on('menu','fit',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.fitB'))return;g.insertAdjacentHTML('beforeend',`<button class="opt fitB" onclick="closeM();fitOpen()">📐 การแสดงผล<small>ขนาดฉาก · ตัวอักษร</small></button>`)}catch(e){}})}catch(e){}
window._fit={fit,tick,vh};
tick();
})();
try{wReady('fit')}catch(e){}
