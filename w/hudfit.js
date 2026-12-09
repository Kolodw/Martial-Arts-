// ============================================================
// /w/hudfit.js 📱 แผงสถานะไม่บังเหตุการณ์ (มือถือ · BLOCK 395)
//  ปัญหา: จอมือถือ ~690px มีฉาก 212 + แผงค่าโลก + แถบเควส + แถบยุค ซ้อนกัน → ฟีดเหลือไม่ถึง 1/4 (นครม่านหมอกเหลือ ~80px)
//  ทำ (เฉพาะ body:not(.desk) · จอคอมเหมือนเดิม):
//   1) #hudW (ค่าโลกย่อยยุคปัจจุบัน) → แถวเดียว: ชื่อโลก · ค่าหลัก · หลอดแรก · ค่าแรก ›  (แตะ = สถานะโลกเต็ม wPanel เหมือนเดิม)
//   2) #qTrk (เควสที่ติดตาม) + #mwHud แบบย่อ (แถบยุค) → รวมแถวเดียว #hfRow ไว้เหนือฟีด
//   3) แผงโลกที่สูง: ม่านหมอก/ผู้ข้ามภพ/ชีวิตสัตว์ → พับเหลือค่าหลัก + ปุ่มเป็นแถวเลื่อนข้าง · แตะหัวแผง = ▾ ค่าทั้งหมด (body.hfOpen)
//   4) ชิป 📖 อ่านย้อนอยู่ (#rdChip) → ชิดเหนือแถบปุ่มล่างจริง ไม่ลอยทับแผงโฟกัส · บรรทัดเดียว
//  ไม่ห่อฟังก์ชันกลาง · ไม่แตะเซฟ · ทะลุฟ้าพับอยู่แล้วใน w/one.js
// ============================================================
(function(){
if(window._hfit)return;
const D=document,B=D.body,$i=id=>D.getElementById(id);
const st=D.createElement('style');st.id='hfCss';st.textContent=`
@ #hudW{display:flex!important;align-items:center;gap:8px;padding:6px 10px!important;margin:4px 0!important;min-height:40px}
@ #hudW .hwH{flex:0 1 auto;min-width:0;gap:6px}
@ #hudW .hwN{flex:0 1 auto;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:38vw}
@ #hudW .hwB{flex-direction:row;align-items:baseline;gap:4px}
@ #hudW .hwB b{font-size:15px}
@ #hudW .hwB small,@ #hudW .hwR .hwL,@ #hudW .hwR~.hwR,@ #hudW .hwG span~span,@ #hudW .hwX{display:none!important}
@ #hudW .hwR{flex:1 1 50px;min-width:36px;margin:0!important}
@ #hudW .hwG{flex:0 0 auto;margin:0;flex-wrap:nowrap}
@ #hudW .hwG span{white-space:nowrap}
@ #hudW::after{content:'›';flex:none;font-size:18px;line-height:1;opacity:.55}
@ #hfRow{display:flex;gap:6px;align-items:stretch;margin:4px 0 0}
@ #hfRow>*{margin:0!important;min-width:0}
@ #hfRow>#qTrk{flex:1 1 62%}
@ #hfRow>#mwHud{flex:1 1 38%;display:flex;align-items:center}
@ #hfRow>#mwHud .mwhT{flex:1;min-width:0;padding-right:42px!important}
@ #hfRow>#mwHud .mwHmB{min-width:34px!important;padding:0 6px!important}
@ #hfRow>#mwHud .mwHmB::after{content:''!important}
@ #hfRow>#mwHud:only-child,@ #hfRow>#qTrk:only-child{flex:1 1 100%}
@ #qTrk{position:relative;padding:5px 10px 7px!important}
@ #qTrk .h{min-height:28px}
@ #qTrk .how{display:none}
@ #qTrk .bar{position:absolute;left:10px;right:10px;bottom:3px;height:3px;margin:0}
@ #qTrk .go{min-height:28px;padding:2px 10px}
@:not(.hfOpen) #mwHud.fog{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(108px,1fr);column-gap:10px;align-items:center;padding:7px 10px}
@:not(.hfOpen) #mwHud.fog>*{grid-column:1/-1}
@:not(.hfOpen) #mwHud.fog>.fgR{grid-column:1;margin:2px 0 0;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@:not(.hfOpen) #mwHud.fog>.fgR span{display:none}
@:not(.hfOpen) #mwHud.fog>.fgA{grid-column:2;margin:2px 0 0}
@:not(.hfOpen) #mwHud.fog>.fgG,@:not(.hfOpen) #mwHud.fog>.fgN,@:not(.hfOpen) #mwHud.fog>.fgTl{display:none}
@ #mwHud.fog>.fgB{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin-top:6px}
@ #mwHud.fog>.fgB::-webkit-scrollbar{display:none}
@ #mwHud.fog>.fgB button{flex:0 0 auto;min-width:0;min-height:36px;white-space:nowrap}
@ #mwHud.fog>.fgT{cursor:pointer;white-space:nowrap;align-items:center}
@ #mwHud.fog>.fgT>span:first-child{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}
@ #mwHud.fog>.fgT>span:last-child{flex:0 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-left:8px}
@ #mwHud.fog>.fgT::after,@ #mwHud.ani>.anH::after{content:'▾ ค่าทั้งหมด';flex:none;margin-left:8px;font-size:11px;opacity:.75;white-space:nowrap}
@.hfOpen #mwHud.fog>.fgT::after,@.hfOpen #mwHud.ani>.anH::after{content:'▴ พับ'}
@ #mwHud.fan{display:grid;grid-template-columns:1fr 1fr;column-gap:10px;padding:7px 10px}
@ #mwHud.fan>*{grid-column:1/-1}
@ #mwHud.fan>.fhB{grid-column:auto;margin:0}
@ #mwHud.fan>.fhT,@ #mwHud.fan>.fhS,@ #mwHud.fan>.fhC{display:none}
@ #mwHud.fan>.fhR{margin:0 0 3px}
@ #game>#mwHud.fan::after{display:none!important}
@ #mwHud.ani{display:grid;grid-template-columns:1fr 1fr;column-gap:10px;padding:7px 10px}
@ #mwHud.ani>*{grid-column:1/-1}
@ #mwHud.ani>.anB{grid-column:auto;margin:1px 0}
@ #mwHud.ani>.anH{cursor:pointer;margin-bottom:2px}
@ #mwHud.ani>.anH .ic{font-size:22px}
@:not(.hfOpen) #mwHud.ani>.tag2{display:none}
@ #rdChip.hfFit{white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis}
`.replace(/@/g,'html:root body.hfC.hfC.hfC.hfC.hfC.hfC');D.head.appendChild(st);
const PLAIN=h=>h&&h.id==='mwHud'&&![...h.classList].some(c=>c!=='mwMin');
// แตะหัวแผงที่พับได้ → สลับค่าทั้งหมด
D.addEventListener('click',e=>{try{if(!B.classList.contains('hfC'))return;const t=e.target.closest&&e.target.closest('#mwHud.fog>.fgT,#mwHud.ani>.anH');if(!t||e.target.closest('button'))return;B.classList.toggle('hfOpen')}catch(x){}},true);
function row(on){
 let r=$i('hfRow');const q=$i('qTrk'),h=$i('mwHud'),f=$i('feed');
 if(!on||!f){if(r){[...r.children].forEach(c=>r.parentNode.insertBefore(c,r));r.remove()}return}
 const hIn=PLAIN(h)&&h.classList.contains('mwMin');
 if(!q&&!hIn){if(r){if(h&&h.parentNode===r)r.parentNode.insertBefore(h,r);r.remove()}return}
 if(!r){r=D.createElement('div');r.id='hfRow'}
 if(r.parentNode!==f.parentNode||r.nextElementSibling!==f)f.parentNode.insertBefore(r,f);
 if(q&&q.parentNode!==r)r.insertBefore(q,r.firstChild);
 if(h){if(hIn){if(h.parentNode!==r)r.appendChild(h)}else if(h.parentNode===r)r.parentNode.insertBefore(h,r)}
}
let chB=-1;
function chip(){const c=$i('rdChip');if(!c)return;if(!c.classList.contains('hfFit'))c.classList.add('hfFit');
 const ct=D.querySelector('#game .ctrl');if(!ct)return;const t=ct.getBoundingClientRect().top;if(!(t>0))return;
 const b=Math.round(innerHeight-t+8);if(Math.abs(b-chB)>2||c.style.bottom!==b+'px'){chB=b;c.style.bottom=b+'px'}}
function tick(){try{
 const g=$i('game'),live=!!(g&&g.classList.contains('on'));
 const on=live&&!B.classList.contains('desk')&&!LSg('murim_hfOff',0);
 if(B.classList.contains('hfC')!==on)B.classList.toggle('hfC',on);
 if(!on&&B.classList.contains('hfOpen'))B.classList.remove('hfOpen');
 row(on);if(on)chip()}catch(e){console.error('hudfit',e)}}
function LSg(k,d){try{return window.LS?LS.get(k,d):d}catch(e){return d}}
tick();setInterval(tick,600);addEventListener('resize',tick);
window._hfit={tick,row};
})();
try{wReady('hudfit')}catch(e){}
