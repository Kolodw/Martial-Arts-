// ============================================================
// /w/gdui.js 🛡️ หน้ากลุ่มผู้เล่นโฉมใหม่ (BLOCK 361) — จัดหน้าใหม่อย่างเดียว ตรรกะ/แต้ม/แชท/บอส/สงครามใช้ของเดิมใน meta.js
//  ยังไม่มีกลุ่ม: แถบ "เข้ากลุ่มแล้วได้อะไร" · แท็บ หากลุ่ม / ตั้งกลุ่มเอง / มีรหัสเชิญ (เปิดมาเจอหากลุ่มก่อน)
//      หากลุ่ม = ค้นหา + กรองแนว + เปิดรับทันที · การ์ดกลุ่มมีแถบจำนวนคน · ตั้งกลุ่ม = การ์ดตัวอย่างสดตามชื่อ/แนว/ตรา
//  อยู่ในกลุ่ม: หัวกลุ่มแบบป้าย · แท็บเป็นแถวเลื่อนข้าง + แท็บ "สมาชิก" (มือถือ) แยกรายชื่อ/ปุ่มจัดการ/ปลดล็อกออกจากห้องประชุม
//      จอคอม: ห้องประชุม (ซ้าย) กับสมาชิก (ขวา) อยู่คู่กัน · หน้าต่างกว้างขึ้น
//  ทำงานเมื่อ #modal[data-k="guild"] · ไม่ห่อฟังก์ชันกลาง (ใช้ MutationObserver) · ปิดได้ LS murim_gdui=0
// ============================================================
(function(){
if(window._gdui)return;
const $=id=>document.getElementById(id);
const off=()=>{try{return String(window.LS?LS.get('murim_gdui',1):1)==='0'}catch(e){return false}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=e=>e?(e.textContent||'').replace(/\s+/g,' ').trim():'';
const isDesk=()=>document.body.classList.contains('desk')||innerWidth>=900;
let TAB='find',MEM=0,Q='',FL='';
const M='#modal[data-k="guild"]';
const css=`
${M}{max-width:min(560px,100%)}
html body.desk ${M},html body ${M}.guW{max-width:min(1000px,96vw)!important;width:min(1000px,96vw)!important}
${M} .guBen{margin:2px 0 10px;padding:11px 13px;border-radius:14px;background:linear-gradient(100deg,#e8b54a2e,#0000003a);border:1px solid #e8b54a66}
${M} .guBen>b{display:block;font-size:14px;margin-bottom:6px}
${M} .guBen>div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
${M} .guBen span{font-size:12px;line-height:1.35;opacity:.92}${M} .guBen span b{display:block;font-size:13px;color:#e8b54a}
${M} .guSeg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;border-radius:14px;background:#0000003a;border:1px solid #ffffff1f;margin:0 0 12px;position:sticky;top:-2px;z-index:3;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
${M} .guSeg button{min-height:42px;border:0;border-radius:11px;background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:600;opacity:.75;cursor:pointer}
${M} .guSeg button.on{background:#e8b54a;color:#2a1a00;opacity:1}
${M} .guP[hidden]{display:none!important}
${M} .guSr{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 12px;border-radius:12px;background:#0000003a;border:1px solid #ffffff26;margin-bottom:8px}
${M} .guSr input{flex:1;border:0!important;background:transparent!important;padding:0!important;outline:none;font-size:15px}
${M} .guCh{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;padding-bottom:2px}${M} .guCh::-webkit-scrollbar{display:none}
${M} .guCh button{flex:none;min-height:36px;padding:0 13px;border-radius:999px;border:1px solid #ffffff26;background:#0000002a;color:inherit;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
${M} .guCh button.on{background:#f6efe2;color:#1a1206;border-color:#f6efe2;font-weight:600}
${M} #gdLst .gdL{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:14px;background:#0000002e;border:1px solid #ffffff1f;margin:0 0 8px}
${M} #gdLst .gdL .r{flex:none;min-width:20px;text-align:center;font-weight:700;opacity:.8}
${M} #gdLst .gdL .i{flex:none;width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:26px;background:#e8b54a22;border:1px solid #e8b54a55}
${M} #gdLst .gdL .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}${M} #gdLst .gdL .t b{font-size:15px}${M} #gdLst .gdL .t small{font-size:11.5px;opacity:.75;line-height:1.35;white-space:normal!important;overflow:visible!important}
${M} #gdLst .gdL>b{flex:none;font-size:13px;opacity:.85}
${M} #gdLst .gdL .guBar{display:block;height:5px;border-radius:3px;background:#ffffff1a;overflow:hidden;margin-top:4px}${M} #gdLst .gdL .guBar i{display:block;height:100%;background:#5fd08a}
${M} #gdLst .gdL .guBar.full i{background:#9a8fa8}
${M} #gdLst .gdL button{flex:none;min-height:40px;padding:0 14px!important;border-radius:12px;font-weight:700}
${M} .guNo{text-align:center;opacity:.7;padding:18px 0}
${M} .guPv{display:flex;align-items:center;gap:12px;padding:13px;border-radius:16px;background:linear-gradient(120deg,#e8b54a33,#0000003a);border:1.5px solid #e8b54a;margin:0 0 12px}
${M} .guPv .i{flex:none;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:30px;background:#0000004a;border:1px solid #e8b54a77}
${M} .guPv b{display:block;font-size:17px}${M} .guPv small{opacity:.8;font-size:12px}
${M} .guSt{font-size:14px;font-weight:700;margin:12px 0 6px}
${M} .guP .gdThs{display:flex!important;overflow-x:auto;scrollbar-width:none;gap:6px!important}${M} .guP .gdThs::-webkit-scrollbar{display:none}
${M} .guP .gdThs button{flex:none;width:136px;min-height:58px}
${M} .guP input{min-height:44px;font-size:15px!important}
${M} .guP .pbtn{min-height:52px;font-size:16px}
${M} .guP .gdRow input{text-align:center;letter-spacing:2px;font-size:17px!important}
/* อยู่ในกลุ่ม */
${M} .gdB .gdHd{padding:14px;margin:0 0 10px;border-radius:16px;background:radial-gradient(120% 120% at 15% 0%,#e8b54a44 0%,#0000003a 60%);border:1px solid #e8b54a55;gap:12px}
${M} .gdB .gdHd .gdIc{width:58px;height:58px;flex:none;display:grid;place-items:center;border-radius:17px;background:#0000004a;box-shadow:0 0 0 2px #e8b54a;font-size:34px}
${M} .gdB .gdNm{font-size:19px}
${M} .gdB .gdTb{display:flex!important;gap:6px!important;overflow-x:auto;scrollbar-width:none;position:sticky;top:-2px;z-index:3;padding:4px 0;margin:0 0 10px!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
${M} .gdB .gdTb::-webkit-scrollbar{display:none}
${M} .gdB .gdTb button{flex:none;min-height:38px;padding:0 14px!important;border-radius:999px!important;white-space:nowrap!important;font-size:13.5px!important;position:relative}
${M} .gdB .gdTb button.on{background:#e8b54a!important;color:#2a1a00!important;border-color:#e8b54a!important}
${M} .gdB .gdTb button .guDot{position:absolute;top:5px;right:6px;width:7px;height:7px;border-radius:50%;background:#ff5a5a}
${M} .gdB .gdCh{max-height:none!important;min-height:200px;height:min(36vh,340px)}
${M} .gdB .gdM{padding:8px 10px!important;border-radius:12px!important;gap:6px}
${M} .gdB .gdM .gdMb{margin-top:2px}${M} .gdB .gdM .gdMb button{min-height:32px!important;padding:2px 10px!important}
${M} .guMH[hidden],${M} .guCH[hidden]{display:none!important}
${M} .gdB.guTw{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,.85fr)!important;gap:0 18px!important;align-items:start}
${M} .gdB.guTw>.gdHd,${M} .gdB.guTw>.gdTb{grid-column:1/-1}
${M} .gdB.guTw .guMH{max-height:min(70vh,640px);overflow:auto;padding-right:4px}
${M} .gdB.guTw #guTbM{display:none!important}
@media (max-width:420px){${M} .guBen span{font-size:11.5px}}
`;
const st=document.createElement('style');st.id='gduiCss';st.textContent=css;document.head.appendChild(st);

// ---------- ยังไม่มีกลุ่ม ----------
const TBN=[['find','หากลุ่ม'],['make','ตั้งกลุ่มเอง'],['code','มีรหัสเชิญ']];
function heads(B){return [...B.children].filter(e=>e.tagName==='H4')}
function newView(B){
 if(B.dataset.gu)return;B.dataset.gu=1;
 const H=heads(B),hTh=H.find(h=>/แนวกลุ่ม/.test(txt(h))),hMk=H.find(h=>/ตั้ง/.test(txt(h))),hCd=H.find(h=>/รหัส/.test(txt(h))),hLs=H.find(h=>/รับสมาชิก|กลุ่มที่/.test(txt(h)));
 if(!hTh||!hMk||!hCd||!hLs)return;
 const kids=[...B.children],ix=e=>kids.indexOf(e);
 const pre=kids.slice(0,ix(hTh)).filter(e=>e.tagName!=='P'), intro=kids.slice(0,ix(hTh)).filter(e=>e.tagName==='P');
 const mk=kids.slice(ix(hTh),ix(hCd)),cd=kids.slice(ix(hCd),ix(hLs)),ls=kids.slice(ix(hLs));
 B.innerHTML='';pre.forEach(e=>B.appendChild(e));
 const ben=document.createElement('div');ben.className='guBen';ben.innerHTML='<b>เข้ากลุ่มแล้วได้อะไร</b><div><span><b>วิชาลับ</b>พลังติดตัวทุกชีวิต</span><span><b>ล้มบอส</b>ตราพิชิตทั้งสัปดาห์</span><span><b>แข่งอันดับ</b>สงครามชิงแดน</span></div>';B.appendChild(ben);
 const seg=document.createElement('div');seg.className='guSeg';seg.setAttribute('role','tablist');seg.innerHTML=TBN.map(([k,n])=>`<button type="button" role="tab" data-t="${k}">${n}</button>`).join('');B.appendChild(seg);
 const P={};TBN.forEach(([k])=>{const d=document.createElement('div');d.className='guP';d.dataset.p=k;P[k]=d;B.appendChild(d)});
 // หากลุ่ม
 P.find.innerHTML=`<label class="guSr"><span aria-hidden="true">🔎</span><input type="search" placeholder="ค้นหาชื่อกลุ่ม" aria-label="ค้นหาชื่อกลุ่ม"></label><div class="guCh"></div>`;
 ls.forEach((e,i)=>{if(i===0&&e.tagName==='H4')return;P.find.appendChild(e)});
 intro.forEach(e=>{e.style.fontSize='12.5px';e.style.opacity='.75';P.find.appendChild(e)});
 const si=P.find.querySelector('input');si.value=Q;si.oninput=()=>{Q=si.value;filt(B)};
 // ตั้งกลุ่ม
 const pv=document.createElement('div');pv.className='guPv';pv.innerHTML='<span class="i"></span><span><b></b><small></small></span>';P.make.appendChild(pv);
 mk.forEach(e=>{if(e.tagName==='H4'){const h=document.createElement('div');h.className='guSt';h.textContent=txt(e).replace(/^\S+\s*/,'');P.make.appendChild(h)}else P.make.appendChild(e)});
 // รหัสเชิญ
 cd.forEach(e=>{if(e.tagName==='H4'){const p=document.createElement('p');p.style.cssText='margin:0 0 10px;opacity:.85';p.textContent='ได้รหัสจากเพื่อนในกลุ่ม ใส่ตรงนี้แล้วเข้าได้ทันที (กลุ่มที่ต้องอนุมัติ หัวหน้าจะเห็นคำขอภายใน 3 วัน)';P.code.appendChild(p)}else P.code.appendChild(e)});
 seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{TAB=b.dataset.t;show(B)});
 const upd=()=>prev(B);P.make.addEventListener('input',upd);P.make.addEventListener('click',()=>setTimeout(upd,0));
 show(B);prev(B);deco(B);
}
function show(B){B.querySelectorAll('.guSeg button').forEach(b=>{const on=b.dataset.t===TAB;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});B.querySelectorAll('.guP').forEach(p=>p.hidden=p.dataset.p!==TAB)}
function prev(B){const pv=B.querySelector('.guPv');if(!pv)return;const th=B.querySelector('.gdThs button.on b'),ic=B.querySelector('.gdIcs button.on'),nm=$('gdNmI'),ds=$('gdDsI');
 const thT=th?txt(th):'',w=thT.replace(/^\S+\s*/,'')||'กลุ่ม';
 const i=pv.querySelector('.i');const h=ic?ic.innerHTML:'';if(i.dataset.h!==h){i.dataset.h=h;i.innerHTML=h}
 pv.querySelector('b').textContent=(nm&&nm.value.trim())||('ชื่อ'+w+'ของคุณ');
 pv.querySelector('small').textContent=[thT||w,'Lv.1 · 1 คน',ds&&ds.value.trim()].filter(Boolean).join(' · ')}
// การ์ดกลุ่ม: แถบจำนวนคน + ชิปกรอง
function deco(B){const L=$('gdLst');if(!L||!B.contains(L))return;const cards=[...L.querySelectorAll('.gdL')];
 cards.forEach(c=>{if(c.dataset.gu)return;c.dataset.gu=1;const t=c.querySelector('.t');const sm=t&&t.querySelector('small');if(!sm)return;
  const m=txt(sm).match(/(\d+)\/(\d+)\s*คน/);c.dataset.th=(txt(sm).split('·')[0]||'').trim();c.dataset.op=/เปิดรับทุกคน/.test(txt(c))&&c.querySelector('button')?1:0;
  if(m){const p=Math.min(100,+m[1]/+m[2]*100);const s=document.createElement('span');s.className='guBar'+(+m[1]>=+m[2]?' full':'');s.innerHTML=`<i style="width:${p}%"></i>`;t.appendChild(s)}});
 const ch=B.querySelector('.guCh');if(ch){const ths=[...new Set(cards.map(c=>c.dataset.th).filter(Boolean))];const key=ths.join('|');
  if(ch.dataset.k!==key){ch.dataset.k=key;const F=[['','ทั้งหมด'],['@op','เปิดรับทันที'],...ths.map(x=>[x,x])];ch.innerHTML=F.map(([k,n])=>`<button type="button" data-f="${E(k)}">${E(n)}</button>`).join('');
   ch.querySelectorAll('button').forEach(b=>b.onclick=()=>{FL=b.dataset.f;filt(B)})}
  ch.hidden=cards.length<2}
 filt(B)}
function filt(B){const L=$('gdLst');if(!L)return;const q=Q.trim().toLowerCase();let n=0;
 L.querySelectorAll('.gdL').forEach(c=>{const ok=(!q||txt(c).toLowerCase().includes(q))&&(!FL||(FL==='@op'?c.dataset.op==='1':c.dataset.th===FL));c.hidden=!ok;c.style.display=ok?'':'none';if(ok)n++});
 B.querySelectorAll('.guCh button').forEach(b=>b.classList.toggle('on',b.dataset.f===FL));
 let no=L.querySelector('.guNo');const any=L.querySelector('.gdL');if(any&&!n){if(!no){no=document.createElement('p');no.className='guNo';no.textContent='ไม่เจอกลุ่มที่ตรง ลองเปลี่ยนคำค้นหรือตัวกรอง';L.appendChild(no)}}else if(no)no.remove()}

// ---------- อยู่ในกลุ่ม ----------
function memView(B){
 const tb=B.querySelector(':scope>.gdTb');if(!tb)return;
 const homeOn=!!tb.querySelector('button.on[onclick*="\'home\'"]')||(!tb.querySelector('button.on')&&MEM);
 let mb=$('guTbM');if(!mb||!tb.contains(mb)){mb=document.createElement('button');mb.id='guTbM';mb.type='button';mb.textContent='สมาชิก';const hb0=tb.querySelector('button[onclick*="\'home\'"]');if(hb0)hb0.after(mb);else tb.appendChild(mb);
  tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b===mb){MEM=1;try{gdGo('home')}catch(x){}return}MEM=0},true)}
 const wide=isDesk();B.classList.toggle('guTw',wide&&homeOn);document.getElementById('modal').classList.toggle('guW',wide);
 // แยกห้องประชุม / สมาชิก (หน้าแรกของกลุ่มเท่านั้น)
 if(homeOn&&!B.querySelector(':scope>.guMH')){const kids=[...B.children];const hM=kids.find(e=>e.tagName==='H4'&&/📥|👥/.test(txt(e)));
  if(hM){const C=document.createElement('div'),Mm=document.createElement('div');C.className='guCH';Mm.className='guMH';const i0=kids.indexOf(tb)+1,i1=kids.indexOf(hM);
   kids.slice(i0,i1).forEach(e=>C.appendChild(e));kids.slice(i1).forEach(e=>Mm.appendChild(e));B.appendChild(C);B.appendChild(Mm)}}
 const C=B.querySelector(':scope>.guCH'),Mm=B.querySelector(':scope>.guMH');
 if(C&&Mm){const showM=wide||MEM,showC=wide||!MEM;if(C.hidden!==!showC)C.hidden=!showC;if(Mm.hidden!==!showM)Mm.hidden=!showM;
  const rq=!!Mm.querySelector('.gdRq');let d=mb.querySelector('.guDot');if(rq&&!d)mb.insertAdjacentHTML('beforeend','<span class="guDot" aria-label="มีคำขอ"></span>');else if(!rq&&d)d.remove()}
 // ปุ่มแท็บ: สมาชิกติดสถานะเลือก
 const hb=tb.querySelector('button[onclick*="\'home\'"]');
 if(homeOn){if(hb)hb.classList.toggle('on',!MEM||wide);mb.classList.toggle('on',!!MEM&&!wide)}else mb.classList.remove('on');
 if(hb&&hb.dataset.gu!=='1'){hb.dataset.gu='1';hb.textContent='ห้องประชุม'}
}
// ---------- ตัวสั่งงาน ----------
let q=0;
function run(){q=0;try{if(off())return;const m=$('modal');if(!m||m.dataset.k!=='guild')return;const b=$('gdBody');if(!b)return;const B=b.querySelector(':scope>.gdB');if(!B)return;
 if(B.querySelector(':scope>.gdHd')||B.querySelector(':scope>.gdTb'))memView(B);
 else if($('gdNmI')&&B.contains($('gdNmI'))){newView(B);deco(B)}}catch(e){console.error('gdui',e)}}
const sch=()=>{if(!q){q=1;Promise.resolve().then(run)}};
function hook(){const m=$('modal');if(!m){setTimeout(hook,1000);return}new MutationObserver(()=>{if(m.dataset.k==='guild')sch()}).observe(m,{childList:true,subtree:true});new MutationObserver(sch).observe(m,{attributes:true,attributeFilter:['data-k']})}
hook();addEventListener('resize',()=>{const m=$('modal');if(m&&m.dataset.k==='guild')sch()});
window._gdui={run,get tab(){return TAB}};
try{wReady('gdui')}catch(e){}
})();
