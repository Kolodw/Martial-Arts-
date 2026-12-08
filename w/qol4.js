// ============================================================
// /w/qol4.js 🧰 ความสะดวกรอบ 4 (ทุกโลก · โหลดต่อจาก qol3.js)
//  1) 🎯 เป้าที่ตั้งเอง (S.q4Gl ≤3 ต่อชีวิต · ชนิด pow/money/kids/age/fame/karma/evil · มีอายุเส้นตายได้)
//     เช็คทุกปี (H year) → สำเร็จ/พลาดขึ้นเกาะ · จบชีวิตสรุปในแท็บสรุป (_crEndBox ของ crowd.js) · สถิติ LS murim_q4gs
//  2) 👀 ดู % ทั้งเว็บก่อนเลือก: สวิตช์ cvpk ใน 🧩 ระบบเสริม (ค่าเริ่มต้นปิด) → api cv {peek:1} (ไม่นับเสียง) แล้ววาดแถบใต้ตัวเลือก (≥15 เสียง)
//  3) 📸 ถ่ายฉากตอนนี้: ปุ่มมุมขวาบนของ #sceneBox → เก็บเข้าอัลบั้ม (S.album · m:1 = ถ่ายเอง) + แผ่นแชร์/บันทึกรูปใหญ่
//  4) ⚖️ เทียบ 2 ชีวิต: จบชีวิตเก็บสรุปย่อ LS murim_q4lv (≤24) → หน้าเทียบ (ปุ่มในสมุดตำนาน/เมนู/หน้าจบ) ตาราง + กราฟพลังซ้อน
//  5) 🗒️ โน้ตชีวิต: เขียนได้ในหน้า 🌟 ชีวิตนี้ และหน้าจบชีวิต (S.q4Nt) → ติดกับสรุปชีวิต + LS murim_q4nt[โลก] เด้งเตือนตอนเกิดในโลกเดียวกัน
//  6) 🔁 หอฝึกมินิเกม: จบรอบแล้วมีแผ่น "เล่นอีกครั้ง / กลับหอฝึก" (แทน _mgPrac ของ mg3.js · ไม่กระทบชีวิตเหมือนเดิม)
//  7) 🎨 โหมดสีสำหรับคนตาบอดสี (LS murim_q4cb · body.q4cb): ได้ = ฟ้า · เสีย = ส้ม (พื้นบันทึก --good/--bad + สีตัวอักษรแดง/เขียวที่ใช้บ่อย)
//  ไม่ห่อฟังก์ชันกลาง · ไม่แตะกติกา
// ============================================================
try{(()=>{if(window._q4)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const N=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const pw=()=>{try{return Math.round(total())}catch(e){return 0}};
const isl=o=>{try{island(o)}catch(e){try{toast(o.t)}catch(x){}}};
const wk=()=>{try{return window._q3?_q3.wk():''}catch(e){return''}};
const WN={beast:'สัตว์อสูร',fog:'ม่านหมอก',sky:'ทะลุฟ้าดารา',mw:'ยุคปัจจุบัน',soul:'จิตวิญญาณยุทธ์',xian:'เซียน',murim:'ยุทธภพ'};
const wName=k=>WN[String(k||'').split(':')[0]]||'โลกนี้';
const later=(f,ms)=>setTimeout(()=>{try{f()}catch(e){}},ms||120);

// ---------- 1) 🎯 เป้าที่ตั้งเอง ----------
const GT={pow:['⚔️','พลังรวม',()=>pw(),'≥'],money:['💰','เงิน',()=>+S.money||0,'≥'],kids:['👶','จำนวนลูก',()=>Math.max(+S.kids||0,(S.children||[]).length),'≥'],
 age:['⏳','อยู่ถึงอายุ',()=>S.age|0,'≥'],fame:['📣','ชื่อเสียง',()=>+S.fame||0,'≥'],karma:['☯️','กรรมดี',()=>+S.karma||0,'≥'],evil:['😈','กรรมชั่ว',()=>-(+S.karma||0),'≥']};
const gl=()=>{try{return S.q4Gl=S.q4Gl||[]}catch(e){return[]}};
const gTxt=g=>{const t=GT[g.k];return`${t[0]} ${t[1]} ${g.k==='age'?g.v+' ปี':N(g.v)}${g.by?` ก่อนอายุ ${g.by}`:''}`};
const gCur=g=>{try{return GT[g.k][2]()}catch(e){return 0}};
function gCheck(final){const L=gl();if(!L.length)return;const st=LSg('murim_q4gs',{d:0,n:0});
 L.forEach(g=>{if(g.st)return;const c=gCur(g);
  if(c>=g.v&&(!g.by||(S.age|0)<=g.by)){g.st=1;g.at=S.age|0;st.d++;st.n++;isl({ic:'🎯',h:'เป้าที่ตั้งเองสำเร็จ!',t:gTxt(g)+` · ตอนอายุ ${S.age} ปี`,kind:'rainbow',ms:4200})}
  else if((g.by&&(S.age|0)>g.by)||final){g.st=-1;g.at=S.age|0;st.n++;if(!final)isl({ic:'🎯',h:'พลาดเป้าที่ตั้งเอง',t:gTxt(g),kind:'grey',ms:3200})}});LSs('murim_q4gs',st)}
H.on('year','q4-goal',()=>gCheck(false));
H.on('death','q4-goal',()=>{try{const L=gl();if(!L.length)return;gCheck(true);const ok=L.filter(g=>g.st===1).length;
 window._crEndBox&&_crEndBox(`<div class="q4End"><h4>🎯 เป้าที่ตั้งเอง ${ok}/${L.length}</h4><ul>${L.map(g=>`<li>${g.st===1?'✅':'❌'} ${E(gTxt(g))}${g.st===1?` <small>(อายุ ${g.at})</small>`:''}</li>`).join('')}</ul></div>`,'q4GlEnd')}catch(e){}});
function glOpen(){try{if(!live())return toast('เริ่มชีวิตก่อน แล้วค่อยตั้งเป้า');const L=gl(),st=LSg('murim_q4gs',{d:0,n:0});
 const bar=g=>{const c=gCur(g),p=Math.max(0,Math.min(100,Math.round(c/Math.max(1,g.v)*100)));return`<i class="q4Bar"><b style="width:${p}%"></b></i><small>${g.st===1?`✅ สำเร็จตอนอายุ ${g.at}`:g.st===-1?'❌ พลาดแล้ว':`${N(Math.max(0,c))} / ${g.k==='age'?g.v:N(g.v)}${g.by?` · เหลือ ${Math.max(0,g.by-(S.age|0))} ปี`:''}`}</small>`};
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🎯 เป้าที่ตั้งเอง</h3><p class="tag2">ตั้งโจทย์ให้ชีวิตนี้ได้ 3 ข้อ · เกมเช็คให้ทุกปี${st.n?` · ทุกชีวิตสำเร็จ ${st.d}/${st.n} ข้อ`:''}</p>
 <div class="q4Gl">${L.map((g,i)=>`<div class="q4G ${g.st===1?'ok':g.st===-1?'no':''}"><div class="h"><b>${E(gTxt(g))}</b>${g.st?'':`<button class="sysb" aria-label="ลบเป้านี้" onclick="_q4.glDel(${i})">✕</button>`}</div>${bar(g)}</div>`).join('')||'<p class="tag2">ยังไม่มีเป้า ลองตั้งดู เช่น พลัง 10,000 ก่อนอายุ 40</p>'}</div>
 ${L.length<3?`<div class="q4Add"><select id="q4k">${Object.keys(GT).map(k=>`<option value="${k}">${GT[k][0]} ${GT[k][1]}</option>`).join('')}</select>
 <label>ถึง <input id="q4v" type="number" inputmode="numeric" min="1" placeholder="เช่น 10000"></label><label>ก่อนอายุ <input id="q4by" type="number" inputmode="numeric" min="1" placeholder="ไม่จำกัด"></label>
 <button class="pbtn" onclick="_q4.glAdd()">➕ ตั้งเป้า</button></div>`:'<p class="tag2">ตั้งครบ 3 ข้อแล้ว</p>'}`,'q4gl')}catch(e){console.error('q4gl',e)}}
function glAdd(){try{const k=$i('q4k').value,v=Math.floor(+$i('q4v').value),by=Math.floor(+$i('q4by').value)||0;if(!GT[k]||!(v>0))return toast('ใส่ตัวเลขเป้าก่อน');
 if(by&&by<=(S.age|0))return toast('อายุเส้นตายต้องมากกว่าอายุตอนนี้');const L=gl();if(L.length>=3)return;L.push({k,v,by,st:0,t0:S.age|0});gCheck(false);glOpen()}catch(e){}}
function glDel(i){const L=gl();if(L[i]&&!L[i].st)L.splice(i,1);glOpen()}
H.on('menu','q4-goal',m=>{try{if(!live())return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.q4GlB'))return;const L=gl(),ok=L.filter(x=>x.st===1).length;
 g.insertAdjacentHTML('beforeend',`<button class="opt q4GlB" onclick="closeM();setTimeout(()=>_q4.glOpen(),120)">🎯 เป้าที่ตั้งเอง<small>${L.length?`สำเร็จ ${ok}/${L.length}`:'ตั้งโจทย์ท้าทายให้ชีวิตนี้'}</small></button>`)}catch(e){}});

// ---------- 2) 👀 ดู % ทั้งเว็บก่อนเลือก ----------
const PK={};const pkOn=()=>{try{return window._sxOff?!_sxOff('cvpk'):false}catch(e){return false}};
function peek(){try{const m=$i('modal');if(!m||m.dataset.k!=='choice'||!pkOn()||(typeof auto!=='undefined'&&auto))return;const c=choice._cur;if(!c||!c.opts||m.querySelector('.q4Pk'))return;
 const nm=window._crNorm||strip,t=nm(c.title);if(t.length<2||/^🗳️/.test(t))return;const o=c.opts.map(x=>nm(x&&x.t));if(o.length<2)return;
 const draw=r=>{try{if(choice._cur!==c||m.dataset.k!=='choice'||m.querySelector('.q4Pk'))return;const tot=r.reduce((a,b)=>a+(+b||0),0);if(tot<15)return;const mx=Math.max(...r);
  m.querySelectorAll('.opt[data-i]').forEach(b=>{const i=+b.dataset.i;if(!(i>=0&&i<r.length))return;const p=Math.round((+r[i]||0)/tot*100);b.insertAdjacentHTML('beforeend',`<span class="q4Pk${r[i]===mx?' top':''}" aria-label="${p}% ของทั้งเว็บเลือกข้อนี้"><i style="width:${p}%"></i><em>${p}%</em></span>`)})}catch(e){}};
 const key=t+'|'+o.join('|'),hit=PK[key];if(hit&&Date.now()-hit.at<600000)return draw(hit.c);
 if(typeof onlineOK!=='undefined'&&!onlineOK)return;api('cv',{t,o,p:0,peek:1}).then(r=>{if(!r||!Array.isArray(r.c))return;PK[key]={c:r.c,at:Date.now()};draw(r.c)}).catch(()=>{})}catch(e){}}

// ---------- 3) 📸 ถ่ายฉากตอนนี้ ----------
function camBtn(){try{const sb=$i('sceneBox');if(!sb||!live()){return}if($i('q4Cam'))return;sb.insertAdjacentHTML('beforeend','<button id="q4Cam" type="button" aria-label="ถ่ายภาพฉากนี้เก็บเข้าอัลบั้ม" title="ถ่ายภาพฉากนี้">📸</button>');$i('q4Cam').onclick=e=>{e.stopPropagation();snap()}}catch(e){}}
function srcCanvas(){try{return (window.__pxSnap&&__pxSnap())||$i('scene')}catch(e){return $i('scene')}}
function snap(){try{if(!live())return;const cv=srcCanvas();if(!cv||!cv.width)return toast('ตอนนี้ยังถ่ายไม่ได้ ลองเปิดภาพฉากก่อน');
 const last=(()=>{try{const f=$i('feed');const L=f?[...f.querySelectorAll('.bub')]:[];return strip(L.length?L[L.length-1].textContent:'').slice(0,60)}catch(e){return''}})();
 const sm=D.createElement('canvas');sm.width=240;sm.height=84;const x=sm.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cv,0,0,240,84);let u=sm.toDataURL('image/webp',.6);if(!u||u.indexOf('image/webp')<0)u=sm.toDataURL('image/jpeg',.72);
 const A=S.album=S.album||[];A.push({a:S.age|0,c:('📸 '+(last||'ภาพที่ถ่ายเอง')).slice(0,60),u,m:1});if(A.length>24){const j=A.findIndex((p,i)=>i>0&&!p.r);A.splice(j>0?j:1,1)}
 try{const sb=$i('sceneBox');sb.classList.remove('q4Fl');void sb.offsetWidth;sb.classList.add('q4Fl')}catch(e){}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
 isl({ic:'📸',h:'เก็บเข้าอัลบั้มแล้ว',t:`อายุ ${S.age} ปี${last?' · '+E(last.slice(0,34)):''}`,kind:'ok',ms:2600,act:{t:'แชร์รูป',f:()=>share(cv,last)}})}catch(e){console.error('q4cam',e)}}
function share(cv,cap){try{const W=960,Hh=Math.round(W/(cv.width/cv.height||2.857)),c=D.createElement('canvas');c.width=W;c.height=Hh+64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#14111f';x.fillRect(0,0,c.width,c.height);x.drawImage(cv,0,0,W,Hh);
 x.fillStyle='#f3ead6';x.font='bold 26px system-ui,sans-serif';x.fillText(`${S.name||''} · อายุ ${S.age} ปี`,18,Hh+40);x.fillStyle='#b9b0cc';x.font='20px system-ui,sans-serif';x.textAlign='right';x.fillText('1inanovel.com',W-18,Hh+40);
 c.toBlob(b=>{try{if(!b)return;const f=new File([b],'1inanovel.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'1 ใน นวนิยาย',text:cap||''}).catch(()=>{})}else{const a=D.createElement('a');a.href=URL.createObjectURL(b);a.download='1inanovel.png';D.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}}catch(e){}},'image/png')}catch(e){}}

// ---------- 4) ⚖️ เทียบ 2 ชีวิต + 5) 🗒️ โน้ต ----------
const LV='murim_q4lv',NT='murim_q4nt';
const lvAll=()=>LSg(LV,[])||[];
H.on('death','q4-life',()=>{try{if(!S||(S.age|0)<1)return;const h=(S.hist||[]).map(x=>[x[0],x[1]]);const step=Math.max(1,Math.ceil(h.length/40));const hs=h.filter((x,i)=>i%step===0||i===h.length-1);
 const peak=Math.max(pw(),...h.map(x=>x[1]||0));const k=wk();const rec={id:Date.now().toString(36),n:S.name||'',w:k,a:S.age|0,p:peak,m:Math.round(+S.money||0),kd:Math.max(+S.kids||0,(S.children||[]).length),f:Math.round(+S.fame||0),kr:Math.round(+S.karma||0),g:S.q4Gl?S.q4Gl.filter(g=>g.st===1).length+'/'+S.q4Gl.length:'',nt:String(S.q4Nt||'').slice(0,300),h:hs,at:Date.now()};
 const L=lvAll();L.unshift(rec);LSs(LV,L.slice(0,24));if(rec.nt){const A=LSg(NT,{})||{};A[k]={t:rec.nt,n:rec.n,at:rec.at};LSs(NT,A)}
 // หน้าจบ: โน้ต + ปุ่มเทียบ
 window._crEndBox&&_crEndBox(`<div class="q4End"><h4>🗒️ โน้ตถึงตัวเองชาติหน้า</h4><textarea id="q4NtE" maxlength="300" rows="3" placeholder="เช่น สายมารตายเพราะทัณฑ์ ชาติหน้าเก็บยาอายุวัฒนะก่อน">${E(rec.nt)}</textarea><small class="tag2">จะเด้งเตือนตอนเกิดใน${E(wName(k))}ครั้งหน้า · บันทึกเองขณะพิมพ์</small>${L.length>1?`<button class="gbtn" style="width:100%;margin-top:8px" onclick="_q4.cmpOpen('${rec.id}','${E(L[1].id)}')">⚖️ เทียบกับชีวิตก่อน (${E(L[1].n)})</button>`:''}</div>`,'q4NtEnd');
 let tm=0;const bind=()=>{const ta=$i('q4NtE');if(!ta)return setTimeout(bind,500);ta.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const v=ta.value.slice(0,300),L2=lvAll(),r=L2.find(x=>x.id===rec.id);if(r){r.nt=v;LSs(LV,L2)}const A=LSg(NT,{})||{};if(v.trim())A[k]={t:v,n:rec.n,at:Date.now()};else delete A[k];LSs(NT,A)},400)})};setTimeout(bind,600)}catch(e){console.error('q4life',e)}});
H.on('life','q4-note',()=>{try{const k=wk(),A=LSg(NT,{})||{},n=A[k];if(!n||!n.t)return;later(()=>isl({ic:'🗒️',h:`โน้ตจากชาติก่อน (${E(n.n||'')})`,t:E(String(n.t).slice(0,90)),kind:'gold',ms:9000,big:1,pri:1}),1800)}catch(e){}});
function cmpOpen(a,b){try{const L=lvAll();if(L.length<2)return toast('ต้องจบชีวิตอย่างน้อย 2 ชีวิตก่อน (นับตั้งแต่อัปเดตนี้)');
 let A=L.find(x=>x.id===a)||L[0],B=L.find(x=>x.id===b&&x!==A)||L.find(x=>x!==A);
 const opt=(sel)=>L.map(x=>`<option value="${E(x.id)}" ${x===sel?'selected':''}>${E(x.n)} · ${E(wName(x.w))} · ${x.a} ปี</option>`).join('');
 const row=(ic,t,va,vb,f)=>{f=f||N;const w=va>vb?'a':vb>va?'b':'';return`<tr><th>${ic} ${t}</th><td class="${w==='a'?'w':''}">${f(va)}</td><td class="${w==='b'?'w':''}">${f(vb)}</td></tr>`};
 const graph=()=>{const P=[A,B].map(x=>x.h||[]);if(P.some(p=>p.length<2))return'';const W=320,Hh=90,x0=Math.min(...P.map(p=>p[0][0])),x1=Math.max(...P.map(p=>p[p.length-1][0])),ym=Math.max(1,...P.flat().map(q=>q[1]||0));
  const X=v=>4+(v-x0)/Math.max(1,x1-x0)*(W-8),Y=v=>8+(1-v/ym)*(Hh-20);const ln=(p,c,d)=>`<polyline points="${p.map(q=>X(q[0]).toFixed(1)+','+Y(q[1]||0).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2" ${d?'stroke-dasharray="5 4"':''} vector-effect="non-scaling-stroke"/>`;
  return`<div class="q4Gr"><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="กราฟพลังรวมสองชีวิต">${ln(P[0],'#ff6b9a')}${ln(P[1],'#7ab4ff',1)}<text x="4" y="${Hh-2}" font-size="9" fill="currentColor" opacity=".55">${x0} ปี</text><text x="${W-4}" y="${Hh-2}" font-size="9" fill="currentColor" opacity=".55" text-anchor="end">${x1} ปี</text></svg><div class="lg"><span><i style="background:#ff6b9a"></i>${E(A.n)}</span><span><i class="d" style="background:#7ab4ff"></i>${E(B.n)}</span></div></div>`};
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚖️ เทียบ 2 ชีวิต</h3><div class="q4Sel"><select onchange="_q4.cmpOpen(this.value,'${E(B.id)}')" aria-label="ชีวิตแรก">${opt(A)}</select><span>กับ</span><select onchange="_q4.cmpOpen('${E(A.id)}',this.value)" aria-label="ชีวิตที่สอง">${opt(B)}</select></div>
 <table class="q4T"><thead><tr><th></th><th>${E(A.n)}<small>${E(wName(A.w))}</small></th><th>${E(B.n)}<small>${E(wName(B.w))}</small></th></tr></thead><tbody>
 ${row('⏳','อายุ',A.a,B.a)}${row('⚔️','พลังสูงสุด',A.p,B.p)}${row('💰','เงินตอนจบ',A.m,B.m)}${row('👶','ลูก',A.kd,B.kd)}${row('📣','ชื่อเสียง',A.f,B.f)}${row('☯️','กรรม',A.kr,B.kr)}
 ${A.g||B.g?`<tr><th>🎯 เป้าที่ตั้งเอง</th><td>${E(A.g||'—')}</td><td>${E(B.g||'—')}</td></tr>`:''}</tbody></table>${graph()}
 ${A.nt||B.nt?`<div class="q4Nts">${[A,B].filter(x=>x.nt).map(x=>`<p><b>🗒️ ${E(x.n)}:</b> ${E(x.nt)}</p>`).join('')}</div>`:''}<p class="tag2">ตัวที่ดีกว่ามีกรอบเน้น · เก็บไว้ 24 ชีวิตล่าสุดในเครื่องนี้</p>`,'q4cmp')}catch(e){console.error('q4cmp',e)}}
H.on('menu','q4-cmp',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.q4CmB')||lvAll().length<2)return;g.insertAdjacentHTML('beforeend',`<button class="opt q4CmB" onclick="closeM();setTimeout(()=>_q4.cmpOpen(),120)">⚖️ เทียบ 2 ชีวิต<small>อายุ พลัง เงิน ลูก กราฟซ้อนกัน</small></button>`)}catch(e){}});
// โน้ตกลางชีวิต + เป้า ในหน้า 🌟 ชีวิตนี้ › สรุป
function nowDeco(m){try{if(m.querySelector('.q4Now')||!live())return;const tb=m.querySelector('.nwTb'),on=tb&&tb.querySelector('button.on');if(!tb||!on||!/สรุป/.test(on.textContent))return;const L=gl(),ok=L.filter(x=>x.st===1).length;
 const after=m.querySelector('.q3Gr')||tb;after.insertAdjacentHTML('afterend',`<div class="q4Now"><button class="gbtn" onclick="closeM();setTimeout(()=>_q4.glOpen(),120)">🎯 เป้าที่ตั้งเอง${L.length?` · ${ok}/${L.length}`:''}</button>${lvAll().length>=2?`<button class="gbtn" onclick="closeM();setTimeout(()=>_q4.cmpOpen(),120)">⚖️ เทียบ 2 ชีวิต</button>`:''}
 <label class="q4NtL">🗒️ โน้ตชีวิตนี้<textarea id="q4NtN" maxlength="300" rows="2" placeholder="จดไว้เตือนตัวเองชาติหน้า">${E(S.q4Nt||'')}</textarea></label></div>`);
 const ta=$i('q4NtN');if(ta)ta.addEventListener('input',()=>{try{S.q4Nt=ta.value.slice(0,300)}catch(e){}})}catch(e){}}
function bookDeco(m){try{if(m.querySelector('.q4CmBk')||lvAll().length<2)return;const h=m.querySelector('h3');if(h)h.insertAdjacentHTML('afterend',`<button class="gbtn q4CmBk" style="width:100%;margin:4px 0 8px" onclick="_q4.cmpOpen()">⚖️ เทียบ 2 ชีวิต</button>`)}catch(e){}}

// ---------- 6) 🔁 หอฝึกมินิเกม: เล่นอีกครั้ง ----------
function pracPatch(){try{if(!window._mgPrac||window._mgPrac._q4)return;const P=function(id,ch){let was=null;try{was=paused;paused=true}catch(e){}try{closeM()}catch(e){}
 setTimeout(()=>{try{window.mg2Play(id,{daily:1,_ch:!!ch,tag:ch?'🏮 หอฝึก':'🏮 หอฝึก · ไม่กระทบชีวิต'},(sc,skip)=>{try{paused=was}catch(e){}setTimeout(()=>again(id,ch,sc,skip),650)})}catch(e){console.error(e)}},200)};P._q4=1;window._mgPrac=P}catch(e){}}
function again(id,ch,sc,skip){try{if(typeof modalOpen!=='undefined'&&modalOpen)return;const s=skip?0:Math.max(0,Math.min(1,+sc||0)),st=s>=.9?3:s>=.6?2:s>=.3?1:0;
 modal(`<h3>🏮 ${ch?'🔥 ท้าทาย · ':''}จบรอบฝึก</h3><p class="q4Ag">${'★'.repeat(st)}${'☆'.repeat(3-st)} <small>${Math.round(s*100)}%</small></p>
 <div class="q4AgB"><button class="pbtn" onclick="closeM();_mgPrac('${E(id)}',${ch?1:0})">🔁 เล่นอีกครั้ง</button><button class="gbtn" onclick="closeM();setTimeout(()=>window._mgHall&&_mgHall(),80)">🏮 กลับหอฝึก</button></div>`,'q4again')}catch(e){try{window._mgHall&&_mgHall()}catch(x){}}}
pracPatch();{let n=0;const iv=setInterval(()=>{pracPatch();if(++n>40)clearInterval(iv)},3000)}

// ---------- 7) 🎨 โหมดตาบอดสี ----------
const cbOn=()=>LSg('murim_q4cb',0)===1;
const cbApply=()=>{try{D.body.classList.toggle('q4cb',cbOn())}catch(e){}};cbApply();
function cbTog(){LSs('murim_q4cb',cbOn()?0:1);cbApply();isl({ic:'🎨',t:cbOn()?'โหมดตาบอดสี: เปิด (ได้ = ฟ้า · เสีย = ส้ม)':'โหมดตาบอดสี: ปิด',ms:2200});try{const b=D.querySelector('#modal .q4CbB small');if(b)b.textContent=cbOn()?'เปิดอยู่ · ได้ = ฟ้า · เสีย = ส้ม':'ปิดอยู่'}catch(e){}}
H.on('menu','q4-cb',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.q4CbB'))return;g.insertAdjacentHTML('beforeend',`<button class="opt q4CbB" onclick="_q4.cb()">🎨 โหมดสีสำหรับคนตาบอดสี<small>${cbOn()?'เปิดอยู่ · ได้ = ฟ้า · เสีย = ส้ม':'ปิดอยู่'}</small></button>`)}catch(e){}});

// ---------- ตัวเฝ้า #modal (ครั้งเดียว) ----------
try{const mm=$i('modal');if(mm)new MutationObserver(()=>{const k=mm.dataset.k;if(k==='choice')peek();else if(k==='now')nowDeco(mm);else if(k==='book')bookDeco(mm)}).observe(mm,{childList:true})}catch(e){}
H.on('life','q4-cam',()=>later(camBtn,600));setInterval(camBtn,3000);

window._q4={glOpen,glAdd,glDel,cmpOpen,cb:cbTog,snap,peek};
const css=D.createElement('style');css.textContent=`
#q4Cam{position:absolute;right:6px;bottom:6px;z-index:4;width:32px;height:32px;border-radius:50%;border:1px solid #ffffff55;background:#0008;color:#fff;font-size:15px;line-height:30px;text-align:center;cursor:pointer;padding:0;opacity:.8}
#q4Cam:hover,#q4Cam:focus-visible{opacity:1;outline:2px solid #e0a030;outline-offset:1px}
#sceneBox.q4Fl::after{content:'';position:absolute;inset:0;background:#fff;pointer-events:none;animation:q4Flash .32s ease-out forwards;z-index:5}
@keyframes q4Flash{from{opacity:.75}to{opacity:0}}
@media (prefers-reduced-motion:reduce){#sceneBox.q4Fl::after{animation:none;opacity:0}}
#modal .opt .q4Pk{display:flex;align-items:center;gap:6px;margin-top:5px;font-size:11.5px;opacity:.85}
#modal .opt .q4Pk i{display:block;flex:0 0 auto;height:5px;min-width:2px;max-width:60%;border-radius:3px;background:#b9b0cc}
#modal .opt .q4Pk.top i{background:#f2c14e}#modal .opt .q4Pk em{font-style:normal;font-variant-numeric:tabular-nums}
#modal[data-k="q4gl"] .q4G{padding:8px 10px;margin:6px 0;border-radius:10px;border:1px solid var(--line,#5554)}
#modal[data-k="q4gl"] .q4G.ok{border-color:#5ad87a}#modal[data-k="q4gl"] .q4G.no{opacity:.6}
#modal[data-k="q4gl"] .q4G .h{display:flex;justify-content:space-between;align-items:center;gap:8px}
#modal[data-k="q4gl"] .q4Bar{display:block;height:6px;margin:6px 0 3px;border-radius:3px;background:#ffffff1a;overflow:hidden}#modal[data-k="q4gl"] .q4Bar b{display:block;height:100%;background:#e0a030}
#modal[data-k="q4gl"] .q4Add{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:10px;padding:10px;border-radius:10px;border:1px dashed var(--line,#5554)}
#modal[data-k="q4gl"] .q4Add select,#modal[data-k="q4gl"] .q4Add input{min-height:36px;padding:4px 8px;border-radius:8px;border:1px solid var(--line,#5554);background:#0003;color:inherit;font:inherit}
#modal[data-k="q4gl"] .q4Add select{flex:1 1 100%}#modal[data-k="q4gl"] .q4Add input{width:110px}#modal[data-k="q4gl"] .q4Add label{display:flex;align-items:center;gap:6px;font-size:13px}
#modal[data-k="q4gl"] .q4Add .pbtn{flex:1 1 100%}
#modal[data-k="q4cmp"] .q4Sel{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0}
#modal[data-k="q4cmp"] .q4Sel select{flex:1;min-width:130px;min-height:36px;padding:4px 6px;border-radius:8px;border:1px solid var(--line,#5554);background:#0003;color:inherit;font:inherit}
#modal[data-k="q4cmp"] .q4T{width:100%;border-collapse:collapse;margin:8px 0;font-size:13.5px;font-variant-numeric:tabular-nums}
#modal[data-k="q4cmp"] .q4T th,#modal[data-k="q4cmp"] .q4T td{padding:6px;border-bottom:1px solid #ffffff14;text-align:right}
#modal[data-k="q4cmp"] .q4T th:first-child{text-align:left;font-weight:600}#modal[data-k="q4cmp"] .q4T thead th small{display:block;font-weight:400;opacity:.7;font-size:11px}
#modal[data-k="q4cmp"] .q4T td.w{color:#f2c14e;font-weight:700}
#modal[data-k="q4cmp"] .q4Gr svg{width:100%;height:96px}#modal[data-k="q4cmp"] .lg{display:flex;gap:12px;font-size:12px;margin-top:4px}#modal[data-k="q4cmp"] .lg i{display:inline-block;width:14px;height:3px;margin-right:5px;vertical-align:middle}
#modal[data-k="q4cmp"] .q4Nts p{font-size:13px;margin:4px 0}
#modal[data-k="now"] .q4Now{display:grid;gap:6px;margin:8px 0}#modal[data-k="now"] .q4NtL{display:grid;gap:4px;font-size:13px;font-weight:600}
#modal[data-k="now"] .q4NtL textarea,#end .q4End textarea{width:100%;box-sizing:border-box;padding:8px;border-radius:10px;border:1px solid var(--line,#5554);background:#0003;color:inherit;font:inherit;font-size:14px;resize:vertical}
#end .q4End{margin:10px 0;padding:12px 14px;border:1px solid #3a3354;border-radius:16px;background:rgba(255,255,255,.03)}#end .q4End h4{margin:0 0 6px;font-size:15px}#end .q4End ul{margin:4px 0 0;padding-left:18px;font-size:13px}
#modal[data-k="q4again"] .q4Ag{font-size:28px;text-align:center;margin:6px 0;color:#f2c14e}#modal[data-k="q4again"] .q4Ag small{font-size:14px;color:inherit;opacity:.7}
#modal[data-k="q4again"] .q4AgB{display:grid;gap:8px}
body.q4cb{--good:rgba(92,184,255,.2)!important;--bad:rgba(255,169,77,.22)!important}
body.q4cb [style*="color:#ff6b6b"],body.q4cb [style*="color:#ff8a7a"],body.q4cb [style*="color:#ff9a8a"],body.q4cb [style*="color:#ff5a5a"],body.q4cb [style*="color:#ff7a7a"]{color:#ffa94d!important}
body.q4cb [style*="color:#5ad87a"],body.q4cb [style*="color:#7be08f"],body.q4cb [style*="color:#6ad88a"]{color:#5cb8ff!important}
body.q4cb #modal .q3Gr .up,body.q4cb #qPinRow .q3Gh.up{color:#5cb8ff!important}body.q4cb #modal .q3Gr .dn,body.q4cb #qPinRow .q3Gh.dn{color:#ffa94d!important}
body.q4cb #modal[data-k="q4gl"] .q4G.ok{border-color:#5cb8ff}`;
D.head.appendChild(css);
})()}catch(e){console.error('qol4',e)}
try{wReady('qol4')}catch(e){}
