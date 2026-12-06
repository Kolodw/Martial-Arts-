// ============================================================
// /w/scard.js 📸 การ์ดแชร์ชุดลึก+เบียว/อนิเมชัน (โหลดใน BLOCK 347 · ใช้ window._myth)
//  _scard.make({k,ic,pre,big,sub,lines[],foot}) → ภาพ 720×1000 สไตล์ภาพหมึก (ตัวอักษรใหญ่ + เส้นฟันทแยง + ตราประทับแดง) → แชร์ไฟล์/ดาวน์โหลด
//  ทางเข้า: ✍️ ท่าไม้ตาย (ปุ่มใต้แต่ละท่าในหน้า will) · 🏆 แชมป์ทัวร์ (หน้าทัวร์ตอนชนะ) · 🎞️ เครดิตตอนจบ (ปุ่มในหน้าเครดิต)
// ============================================================
var MOH=f=>{const H=window._moh||(window._moh=(()=>{const F=[];let t=0;const run=()=>{t=0;for(const g of F){try{g()}catch(e){}}};let mo=null;const hook=()=>{const m=document.getElementById('modal');if(m&&m!==mo){mo=m;ob.observe(m,{childList:true,subtree:true})}};const ob=new MutationObserver(()=>{hook();if(!t)t=setTimeout(run,0)});const st=()=>{try{ob.observe(document.body,{childList:true});hook()}catch(e){}};if(document.body)st();else document.addEventListener('DOMContentLoaded',st);return{on:g=>F.push(g),n:()=>F.length}})());H.on(f)}; // 👁️ ตัวเฝ้าหน้าต่างรวมตัวเดียว (แทนตัวเฝ้าแยกของแต่ละระบบ · now/tree/gdmap/scard)
try{(()=>{const M=window._myth;if(!M||window._scard)return;
const {E}=M;
const SEG=(()=>{try{return new Intl.Segmenter('th',{granularity:'word'})}catch(e){return null}})();
function wrap(x,t,maxW){const out=[];let cur='';const parts=SEG?Array.from(SEG.segment(String(t)),z=>z.segment):Array.from(String(t));for(const ch of parts){const tr=cur+ch;if(x.measureText(tr).width>maxW&&cur){out.push(cur);cur=ch}else cur=tr}if(cur)out.push(cur);return out}
const PAL={gold:['#1a120a','#3b2610','#ffd98a','#ff9a3c'],dom:['#0d0718','#2a1450','#e7d1ff','#b06dff'],blood:['#14040a','#3a0a14','#ffd6dc','#ff3b52'],ink:['#efe6d0','#d9cba8','#1b1b1b','#b8301f']};
async function make(o){const W=720,H=1000,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const P=PAL[o.k]||PAL.gold,light=o.k==='ink';
 const g=x.createRadialGradient(W/2,H*.42,40,W/2,H*.5,H*.75);g.addColorStop(0,P[1]);g.addColorStop(1,P[0]);x.fillStyle=g;x.fillRect(0,0,W,H);
 // ภูเขาหมึก
 x.fillStyle=light?'rgba(30,30,30,.18)':'rgba(255,255,255,.05)';x.beginPath();x.moveTo(0,H);[[0,.78],[.14,.66],[.28,.74],[.42,.6],[.58,.72],[.72,.62],[.88,.7],[1,.64],[1,1]].forEach(([a,b])=>x.lineTo(a*W,b*H));x.fill();
 x.fillStyle=light?'rgba(30,30,30,.32)':'rgba(255,255,255,.08)';x.beginPath();x.moveTo(0,H);[[0,.88],[.2,.8],[.36,.86],[.55,.78],[.74,.87],[.9,.8],[1,.85],[1,1]].forEach(([a,b])=>x.lineTo(a*W,b*H));x.fill();
 // เส้นฟัน
 x.save();x.translate(W/2,H*.47);x.rotate(-.14);const lg=x.createLinearGradient(-W*.7,0,W*.7,0);lg.addColorStop(0,'transparent');lg.addColorStop(.5,P[3]);lg.addColorStop(1,'transparent');x.fillStyle=lg;x.fillRect(-W*.7,-2,W*1.4,4);x.restore();
 x.textAlign='center';x.textBaseline='middle';const F="'Sarabun','Noto Sans Thai',sans-serif";
 x.fillStyle='#fff';x.font=`110px ${F}`;x.fillText(o.ic||'⚡',W/2,H*.2);
 x.fillStyle=light?'#5a4a2a':P[2];x.globalAlpha=.8;x.font=`600 28px ${F}`;x.fillText(String(o.pre||''),W/2,H*.32);x.globalAlpha=1;
 x.fillStyle=P[2];x.shadowColor=P[3];x.shadowBlur=24;let fs=76;x.font=`900 ${fs}px ${F}`;let L=wrap(x,o.big||'',W-90);while(L.length>1&&fs>50){fs-=4;x.font=`900 ${fs}px ${F}`;L=wrap(x,o.big||'',W-90)}while(L.length>3&&fs>40){fs-=6;x.font=`900 ${fs}px ${F}`;L=wrap(x,o.big||'',W-90)}
 L.forEach((l,i)=>x.fillText(l,W/2,H*.44+(i-(L.length-1)/2)*fs*1.15));x.shadowBlur=0;
 x.font=`26px ${F}`;x.fillStyle=light?'#2a2a2a':'#e8e0cc';let y=H*.58;wrap(x,o.sub||'',W-120).slice(0,3).forEach(l=>{x.fillText(l,W/2,y);y+=36});
 x.font=`22px ${F}`;x.globalAlpha=.85;y+=14;(o.lines||[]).slice(0,5).forEach(t=>{wrap(x,t,W-140).slice(0,1).forEach(l=>{x.fillText(l,W/2,y);y+=32})});x.globalAlpha=1;
 // ตราประทับ
 x.save();x.translate(W-110,H-130);x.rotate(-.12);x.strokeStyle='#c0392b';x.fillStyle='rgba(192,57,43,.12)';x.lineWidth=5;x.strokeRect(-55,-55,110,110);x.fillRect(-55,-55,110,110);x.fillStyle='#c0392b';x.font=`800 22px ${F}`;x.fillText('หนึ่งใน',0,-16);x.font=`900 28px ${F}`;x.fillText('นวนิยาย',0,18);x.restore();
 x.textAlign='left';x.font=`600 22px ${F}`;x.fillStyle=light?'#3a3a3a':'rgba(255,255,255,.75)';x.fillText(o.foot||(S&&S.name?S.name:''),40,H-70);x.font=`20px ${F}`;x.globalAlpha=.7;x.fillText('1inanovel.com',40,H-40);x.globalAlpha=1;
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob){try{toast('สร้างภาพไม่สำเร็จ')}catch(e){}return}
 const f=new File([blob],'1inanovel.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'1 ใน นวนิยาย',text:`${o.big||''} · 1inanovel.com`});return}catch(e){if(e&&e.name==='AbortError')return}}
 const u=URL.createObjectURL(blob);const ov=document.createElement('div');ov.id='scOv';ov.innerHTML=`<div class="scB"><img src="${u}" alt=""><div class="scR"><a class="pbtn" href="${u}" download="1inanovel.png">⬇️ บันทึกรูป</a><button class="gbtn" onclick="this.closest('#scOv').remove()">ปิด</button></div><small>กดค้างที่รูปเพื่อบันทึก/แชร์บนมือถือ</small></div>`;document.body.appendChild(ov)}
// ---------- ทางเข้า ----------
function sig(i){try{const a=M.sigs()[i];if(!a)return;const w=M.wl(),P=M.PATHS[w.p];make({k:'gold',ic:P?P.ic:'✍️',pre:'ท่าไม้ตายของ '+(S.name||''),big:'「'+a.n+'」',sub:(a.tier||'')+' · พลัง '+M.N(a.b),lines:(a.src||[]).slice(0,3).map(s=>'"'+s+'"'),foot:(P?'ปณิธาน'+P.n+' · ':'')+(S.name||'')})}catch(e){console.error(e)}}
function champ(){try{const t={murim:'ศึกชิงเจ้ายุทธภพ',xian:'ศึกประลองเจ็ดนิกาย',god:'ศึกเทพสวรรค์'}[M.W()]||'ศึกชิงเจ้ายุทธภพ';make({k:'gold',ic:'🏆',pre:t,big:'แชมป์',sub:(S.name||'')+' · อายุ '+(S.age|0)+' ปี',lines:M.sigs().slice(0,2).map(a=>'ท่าไม้ตาย「'+a.n+'」')})}catch(e){}}
function ed(D){try{make({k:'ink',ic:'🎞️',pre:'จบบริบูรณ์',big:D.ttl,sub:'นำแสดงโดย '+D.n+' ('+D.a+' ปี)',lines:(D.hl||[]).slice(-3).concat(['เพลงปิด「'+D.song+'」']),foot:D.n})}catch(e){}}
// แทรกปุ่มเมื่อหน้าต่างเหล่านั้นเปิด (ไม่ห่อฟังก์ชัน)
MOH(()=>{try{const m=document.getElementById('modal');if(!m)return;const k=m.dataset.k;
 if(k==='will'){m.querySelectorAll('.wlSg').forEach((el,i)=>{if(!el.querySelector('.scBtn'))el.insertAdjacentHTML('beforeend',`<button class="scBtn" onclick="_scard.sig(${i})">📸 การ์ดแชร์</button>`)})}
 if(k==='trn'&&S&&S._trn&&S._trn.win&&!m.querySelector('.scBtn')){const w=m.querySelector('.tnW');if(w)w.insertAdjacentHTML('beforeend','<button class="pbtn scBtn" style="width:100%" onclick="_scard.champ()">📸 แชร์การ์ดแชมป์</button>')}}catch(e){}});
MOH(()=>{try{const e=document.getElementById('dhED');if(e&&!e.querySelector('.scBtn')&&window._dh){const b=document.createElement('button');b.className='edX scBtn';b.style.right='96px';b.textContent='📸 แชร์';b.onclick=()=>{try{_dh.edShare()}catch(x){}};e.appendChild(b)}}catch(x){}});
window._scard={make,sig,champ,ed};
const css=document.createElement('style');css.textContent=`
#modal[data-k="will"] .scBtn{margin-top:5px;padding:4px 9px;font-size:.78em;border-radius:8px;border:1px solid #e9b94988;background:#e9b9491a;color:inherit;min-height:0}
#scOv{position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px}
#scOv .scB{max-width:380px;width:100%;display:flex;flex-direction:column;gap:8px;align-items:center;color:#eee;text-align:center}#scOv img{width:100%;border-radius:12px;box-shadow:0 8px 30px #000}
#scOv .scR{display:flex;gap:8px;width:100%}#scOv .scR>*{flex:1;text-align:center;text-decoration:none}#scOv small{opacity:.6}`;
document.head.appendChild(css);
})()}catch(e){console.error('scard.js',e)}
try{wReady('scard')}catch(e){}
