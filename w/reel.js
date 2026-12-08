// ============================================================
// /w/reel.js 🎬 หนังสั้นชีวิต 9:16 (BLOCK 385 · ทุกโลก · H ล้วน)
//  จบชีวิต → เก็บภาพจากอัลบั้ม (S.album · ภาพฉาก 240×84) + ช่วงเวลาสำคัญ (S.key) + สาเหตุ/คะแนน ไว้ใน _reelSnap
//  ปุ่ม "🎬 สร้างหนังสั้น" ในแท็บสรุป → วาดลง canvas 720×1280 แล้วอัดด้วย MediaRecorder (mp4 ถ้าเบราว์เซอร์ทำได้ ไม่งั้น webm) ~20 วิ
//  ทำในเครื่องผู้เล่นทั้งหมด ไม่ส่งอะไรขึ้นเซิร์ฟเวอร์ · ได้ไฟล์แล้วกดบันทึก/แชร์ (navigator.share) ไปลง TikTok/Reels ได้
//  วาดทุกเฟรมเฉพาะตอนกำลังอัด (หยุดทันทีเมื่อจบ/ปิดหน้าต่าง) · prefers-reduced-motion = ไม่ซูมภาพ
// ============================================================
try{(()=>{
if(window._reelJs)return;window._reelJs=1;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>String(s==null?'':s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const W=720,HT=1280,FPS=30;
const st=document.createElement('style');st.id='reelCss';st.textContent=`
html body.desk #mask #modal.dkM[data-k="reel"],body.desk #modal[data-k="reel"]{width:min(520px,calc(100vw - 32px))!important;max-width:520px!important}
#modal[data-k="reel"] .rlStage{position:relative;margin:10px auto;width:min(270px,62vw);aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#0d0b14;border:1px solid #3a3354}
#modal[data-k="reel"] .rlStage canvas,#modal[data-k="reel"] .rlStage video{width:100%;height:100%;display:block;object-fit:contain;background:#0d0b14}
#modal[data-k="reel"] .rlBar{height:6px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden;margin:8px 0}#modal[data-k="reel"] .rlBar i{display:block;height:100%;width:0;background:#f2c14e;transition:width .2s linear}
#modal[data-k="reel"] .rlAct{display:flex;gap:8px;margin-top:10px}#modal[data-k="reel"] .rlAct>*{flex:1}
.reelEnd{margin:10px 0;padding:12px 14px;border:1px solid #3a3354;border-radius:16px;background:rgba(255,255,255,.03);display:flex;align-items:center;gap:12px}
.reelEnd b{display:block;font-size:14.5px}.reelEnd small{display:block;font-size:12px;color:#a9a2bd}.reelEnd button{margin-left:auto;flex:none;min-height:44px}`;
document.head.appendChild(st);

// ---------- เก็บข้อมูลตอนจบ ----------
H.on('death','reel',()=>{try{if(!S)return;let sc=0;try{sc=Math.round(lifeScore())}catch(e){}
 const wl=(()=>{try{const k=window._wg&&_wg.key?_wg.key():'';return({murim:'ยุทธภพ',xian:'โลกเซียน',soul:'ทวีปจิตวิญญาณยุทธ์',beast:'โลกสัตว์อสูร',sky:'ทะลุฟ้าดารา',fan:'แฟนตาซี',fog:'นครม่านหมอก'})[k]||(k.startsWith('mw:')?'ยุคปัจจุบัน':'')}catch(e){return''}})();
 window._reelSnap={n:strip(S.name||'ไร้นาม'),age:S.age|0,w:wl,cause:strip(S.cause||''),s:sc,ep:strip(S.epithet||''),al:(S.album||[]).slice(-7).map(p=>({a:p.a|0,c:strip(p.c),u:p.u})),
  key:(S.key||[]).slice(-12).map(strip).filter(x=>x.length>6)};
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream||(window._sxOff&&_sxOff('reel')))return;
 if(window._crEndBox)_crEndBox(`<div class="reelEnd"><span style="font-size:26px">🎬</span><span><b>หนังสั้นชีวิตนี้</b><small>คลิปแนวตั้ง 20 วิ ลง TikTok / Reels ได้เลย</small></span><button class="pbtn" onclick="reelOpen()">สร้าง</button></div>`,'reelEndBox')}catch(e){}});

// ---------- วาด ----------
const ff=()=>{try{return getComputedStyle(document.body).fontFamily||'sans-serif'}catch(e){return'sans-serif'}};
function wrap(x,t,maxW){const words=[...String(t)];const L=[];let line='';for(const ch of words){const tt=line+ch;if(x.measureText(tt).width>maxW&&line){L.push(line);line=ch}else line=tt}if(line)L.push(line);return L}
function plan(D){const S=[];S.push({k:'open',d:2.6});
 const al=D.al.slice(0,6);al.forEach(p=>S.push({k:'pic',d:2.5,p}));
 const used=new Set(al.map(p=>p.c));const ks=D.key.filter(t=>![...used].some(c=>c&&t.includes(c.slice(0,14)))).slice(-(al.length>=4?2:4));ks.forEach(t=>S.push({k:'line',d:2.2,t}));
 S.push({k:'end',d:3.4});let t=0;for(const s of S){s.t0=t;t+=s.d}return{S,T:t}}
function loadImgs(D){return Promise.all(D.al.map(p=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=p.u}))).then(L=>{D.al.forEach((p,i)=>p.im=L[i]);D.al=D.al.filter(p=>p.im)})}
function frame(x,D,P,t,rm){const F=ff();x.fillStyle='#0d0b14';x.fillRect(0,0,W,HT);
 // ดาวพื้นหลัง (คงที่ตามเมล็ด)
 x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<60;i++){const sx=(i*197)%W,sy=(i*331)%HT;x.fillRect(sx,sy,2,2)}
 const s=P.S.find(z=>t>=z.t0&&t<z.t0+z.d)||P.S[P.S.length-1],lt=t-s.t0,a=Math.min(1,lt/.35,(s.d-lt)/.3);
 x.save();x.globalAlpha=Math.max(0,a);x.textAlign='center';x.textBaseline='middle';
 const typed=(txt,sp)=>{const n=Math.floor(Math.max(0,lt-.3)*sp);return [...txt].slice(0,n).join('')};
 if(s.k==='open'){x.fillStyle='#f2c14e';x.font=`700 34px ${F}`;x.fillText('1 ใน นวนิยาย',W/2,HT*.28);x.fillStyle='#efe6d4';x.font=`700 64px ${F}`;wrap(x,D.n,W-120).slice(0,2).forEach((l,i)=>x.fillText(l,W/2,HT*.42+i*76));
  x.font=`500 34px ${F}`;x.fillStyle='#b9b0cc';x.fillText(`${D.w?D.w+' · ':''}อายุ ${D.age} ปี`,W/2,HT*.58);if(D.ep){x.fillStyle='#f2c14e';x.font=`600 32px ${F}`;x.fillText(`「${D.ep}」`,W/2,HT*.64)}}
 else if(s.k==='pic'){const im=s.p.im,iw=W-60,ih=iw*84/240,z=rm?1:1+.06*(lt/s.d);x.imageSmoothingEnabled=false;x.save();x.translate(W/2,HT*.40);x.scale(z,z);
  x.fillStyle='#000';x.fillRect(-iw/2-6,-ih/2-6,iw+12,ih+12);x.drawImage(im,-iw/2,-ih/2,iw,ih);x.restore();x.strokeStyle='#8a6a34';x.lineWidth=4;x.strokeRect(30-6,HT*.40-ih/2-6,iw+12,ih+12);
  x.fillStyle='#f2c14e';x.font=`700 46px ${F}`;x.fillText(`อายุ ${s.p.a} ปี`,W/2,HT*.40+ih/2+80);x.fillStyle='#efe6d4';x.font=`500 38px ${F}`;wrap(x,typed(s.p.c,28),W-100).slice(0,4).forEach((l,i)=>x.fillText(l,W/2,HT*.40+ih/2+150+i*52))}
 else if(s.k==='line'){const m=s.t.match(/^(\d+)\s*ปี\s*[—-]\s*(.*)$/),ag=m?m[1]:'',tx=m?m[2]:s.t;x.fillStyle='#f2c14e';x.font=`700 46px ${F}`;if(ag)x.fillText(`อายุ ${ag} ปี`,W/2,HT*.36);
  x.fillStyle='#efe6d4';x.font=`600 42px ${F}`;wrap(x,typed(tx,30),W-110).slice(0,6).forEach((l,i)=>x.fillText(l,W/2,HT*.45+i*58))}
 else{x.fillStyle='#b9b0cc';x.font=`500 34px ${F}`;x.fillText('จากไปเมื่ออายุ',W/2,HT*.30);x.fillStyle='#efe6d4';x.font=`700 96px ${F}`;x.fillText(`${D.age} ปี`,W/2,HT*.38);
  if(D.cause){x.font=`500 34px ${F}`;x.fillStyle='#cfc7b4';wrap(x,D.cause,W-120).slice(0,3).forEach((l,i)=>x.fillText(l,W/2,HT*.48+i*46))}
  if(D.s){x.fillStyle='#f2c14e';x.font=`700 40px ${F}`;x.fillText(`คะแนนตำนาน ${D.s.toLocaleString('en-US')}`,W/2,HT*.62)}
  x.fillStyle='#efe6d4';x.font=`700 40px ${F}`;x.fillText('ชีวิตหน้า คุณจะเกิดเป็นใคร?',W/2,HT*.76);x.fillStyle='#f2c14e';x.font=`600 34px ${F}`;x.fillText(`เล่นฟรี · ${location.host||'1inanovel'}`,W/2,HT*.82)}
 x.restore();
 // แถบเวลา
 x.fillStyle='rgba(255,255,255,.15)';x.fillRect(40,HT-50,W-80,6);x.fillStyle='#f2c14e';x.fillRect(40,HT-50,(W-80)*Math.min(1,t/P.T),6)}

// ---------- หน้าต่าง ----------
let REC=null;
window.reelOpen=function(){try{const D=window._reelSnap;if(!D){try{toast('ยังไม่มีชีวิตที่จบให้ทำหนังสั้น')}catch(e){}return}
 modal(`<button class="xbtn" onclick="reelStop();closeM()">✕</button><h3>🎬 หนังสั้นชีวิตของ ${E(D.n)}</h3><p class="tag2">ทำในเครื่องคุณเอง ใช้เวลาประมาณ 20 วิ · ระหว่างนี้อย่าเพิ่งปิดหน้านี้</p>
 <div class="rlStage" id="rlStage"><canvas id="rlCv" width="${W}" height="${HT}"></canvas></div><div class="rlBar"><i id="rlBar"></i></div><p class="tag2" id="rlMsg" style="text-align:center">กำลังเตรียมภาพ…</p><div class="rlAct" id="rlAct"></div>`,'reel');
 const D2=JSON.parse(JSON.stringify(D));loadImgs(D2).then(()=>rec(D2))}catch(e){console.error(e)}};
window.reelStop=function(){try{if(REC){REC.stop=1;if(REC.mr&&REC.mr.state!=='inactive')REC.mr.stop()}}catch(e){}};
function pickMime(){const L=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];for(const m of L){try{if(MediaRecorder.isTypeSupported(m))return m}catch(e){}}return''}
function rec(D){const cv=document.getElementById('rlCv');if(!cv)return;const x=cv.getContext('2d'),P=plan(D),rm=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
 const mime=pickMime();let stream,mr;try{stream=cv.captureStream(FPS);mr=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:3e6}:{videoBitsPerSecond:3e6})}catch(e){const m=document.getElementById('rlMsg');if(m)m.textContent='เบราว์เซอร์นี้อัดวิดีโอไม่ได้ ลองเปิดด้วย Chrome หรือ Safari รุ่นใหม่';return}
 const chunks=[];REC={mr,stop:0};mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
 mr.onstop=()=>{try{const type=(mr.mimeType||mime||'video/webm').split(';')[0],ext=/mp4/.test(type)?'mp4':'webm',blob=new Blob(chunks,{type});if(REC&&REC.stop===1&&!REC.done)return;const url=URL.createObjectURL(blob),fn=`1inanovel-${D.n.replace(/[^\p{L}\p{N}]+/gu,'_').slice(0,24)||'life'}.${ext}`;
  const sg=document.getElementById('rlStage'),ac=document.getElementById('rlAct'),ms=document.getElementById('rlMsg');if(!sg)return;sg.innerHTML=`<video src="${url}" controls playsinline loop autoplay muted></video>`;if(ms)ms.textContent=`เสร็จแล้ว · ${(blob.size/1048576).toFixed(1)} MB · ${ext.toUpperCase()}`;
  const file=(()=>{try{return new File([blob],fn,{type})}catch(e){return null}})(),canShare=file&&navigator.canShare&&navigator.canShare({files:[file]});
  ac.innerHTML=`<a class="gbtn" style="text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center" href="${url}" download="${E(fn)}">💾 บันทึก</a>${canShare?'<button class="pbtn" id="rlShare">📤 แชร์</button>':''}`;
  const sb=document.getElementById('rlShare');if(sb)sb.onclick=()=>{navigator.share({files:[file],title:'1 ใน นวนิยาย',text:`ชีวิตของ ${D.n} · อายุ ${D.age} ปี`}).catch(()=>{})}}catch(e){console.error(e)}};
 const t0=performance.now();mr.start(500);const bar=document.getElementById('rlBar'),ms=document.getElementById('rlMsg');if(ms)ms.textContent='กำลังอัด…';
 const tick=()=>{try{if(!REC||REC.stop||!document.getElementById('rlCv')){try{if(mr.state!=='inactive')mr.stop()}catch(e){}return}const t=(performance.now()-t0)/1000;frame(x,D,P,Math.min(t,P.T),rm);if(bar)bar.style.width=Math.min(100,t/P.T*100)+'%';
  if(t>=P.T+.3){REC.done=1;REC.stop=2;try{mr.stop()}catch(e){}return}requestAnimationFrame(tick)}catch(e){console.error(e)}};requestAnimationFrame(tick)}
})()}catch(e){console.error('reel',e)}
try{wReady('reel')}catch(e){}
