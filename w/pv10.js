// ============================================================
// /w/pv10.js 🎬 ส่วนเสริมตอนเล่นของโลกผู้สร้าง (ข้อมูล F.x.p10 · api pvduo)
//  🎵 เพลงตามอารมณ์ (ปรับ BGM เดิมผ่าน window._bgmT/_bgmC · กล่องในแผนผังเปลี่ยนอารมณ์ได้) · 🖼️ ภาพพิกเซลในกล่องเหตุการณ์ (ใช้ _pv3.pxImg)
//  🃏 การ์ดชีวิตแชร์ได้ตอนตาย (canvas) · 👥 โหมดเล่นคู่ (ห้อง 5 ตัว · ส่งเหตุการณ์/พร/คำสาปข้ามชีวิต)
// ============================================================
(function(){if(window._pv10)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const lg=(h,c)=>T_(()=>log(h,c||''));
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null,PX=()=>{const k=K();return k&&k.x&&k.x.p10||null};
// ---------- 🎵 อารมณ์เพลง (ความเร็ว + คอร์ด · calm = เพลงเดิมของเกม)
const MOOD={calm:null,
 tense:[96,[[0,1,3,6,7],[1,3,6,8,10],[0,3,6,9,11],[1,4,6,9,10],[0,1,3,6,7],[2,3,6,8,11],[0,3,6,9,10],[1,3,6,7,10]]],
 sad:[54,[[0,3,7,10,12],[5,8,12,15,17],[3,7,10,12,14],[7,10,14,15,19],[0,3,7,10,12],[8,12,15,17,20],[5,8,12,14,17],[7,11,14,17,19]]],
 epic:[86,[[0,4,7,11,12],[5,9,12,14,16],[7,11,14,16,19],[9,12,16,19,21],[0,4,7,12,16],[5,9,12,16,17],[2,7,11,14,19],[7,12,16,19,24]]],
 eerie:[60,[[0,2,4,6,8],[1,3,5,7,9],[0,2,6,8,10],[2,4,6,8,10],[0,4,6,8,10],[1,5,7,9,11],[0,2,4,8,10],[3,5,7,9,11]]],
 joy:[104,[[0,4,7,9,12],[5,9,12,14,16],[7,11,14,16,19],[0,4,7,9,12],[2,5,9,12,14],[5,9,12,16,17],[7,11,14,17,19],[0,4,7,12,16]]]};
const MN={calm:['🍃','สงบ','Calm'],tense:['⚡','ตึงเครียด','Tense'],sad:['🌧️','เศร้า','Sad'],epic:['⚔️','ยิ่งใหญ่','Epic'],eerie:['👁️','หลอน','Eerie'],joy:['🌸','สดใส','Joyful']};
function mood(m){const M=MOOD[m];if(M){window._bgmT=M[0];window._bgmC=M[1]}else{window._bgmT=0;window._bgmC=null}}
// ---------- เริ่มชีวิตในโลกผู้สร้าง
let started=0,cur=null;
setInterval(()=>{try{const k=T_(()=>S&&S.alive&&S.pvK);if(!k){if(cur&&!T_(()=>S&&S.alive)){cur=null;mood('')}return}if(k===cur)return;if(!started){started=Date.now();return}if(Date.now()-started<2000)return;started=0;cur=k;S._p10=S._p10||{dq:[],dl:0};const p=k.x&&k.x.p10;mood(p&&p.mu||'');if(T_(()=>S._p10.duo))duoPoll()}catch(e){}},1000);
H.on('life','pv10',()=>{mood('');cur=null});
// ---------- 🃏 การ์ดชีวิต + 👥 ปิดห้อง
H.on('death','pv10',()=>{const k=T_(()=>S&&S.pvK);mood('');if(!k)return;T_(()=>_pv.ev('wend'));const p=k.x&&k.x.p10||{};clearInterval(DT);
 const lines=[...document.querySelectorAll('#feed .epic,#feed .myth')].map(e=>strip(e.innerText||e.textContent)).filter(t=>t.length>6).slice(0,5);const info={w:k.n||'',n:String(S.name||''),a:S.age|0,dc:String(S.deathCause||''),L:lines,by:k.un||''};S._p10card=info;
 if(T_(()=>S._p10.duo))duoSend('ev',L(`${info.n} จากไปแล้วตอนอายุ ${info.a} ปี${info.dc?` (${info.dc})`:''}`,`${info.n} has died at ${info.a}${info.dc?` (${info.dc})`:''}`),'k');
 let n=0;const iv=setInterval(()=>{const el=document.getElementById('end');if(++n>30){clearInterval(iv);return}if(!el||el.querySelector('.p10Rc'))return;clearInterval(iv);
  el.insertAdjacentHTML('beforeend',(p.card===0?'':`<div class="p10C"><button class="gbtn" onclick="_pv10.card()">🃏 ${L('การ์ดชีวิตนี้ (แชร์ได้)','Life card (shareable)')}</button><div class="p10Cv"></div></div>`)+`<div class="p10Rc"></div>`);recs(k)},500)});
// 🔁 จบชีวิตแล้วมีโลกถัดไปให้เล่น: เทียบสิ่งที่มีในโลก (แท็ก) + แบบโลกเดียวกัน + อารมณ์เดียวกัน
async function recs(k){const box=document.querySelector('#end .p10Rc');if(!box)return;try{await wLoad('pv10e')}catch(e){}const TG=T_(()=>_pv10e.tagsOf),FT=T_(()=>_pv10e.FT)||{};if(!TG)return box.remove();
 const R0=await Promise.all(['hot','new','pick'].map(o=>T_(()=>api('pvls',{k:o}).catch(()=>null)))).catch(()=>[]);const m=new Map();R0.forEach(j=>((j&&j.L)||[]).forEach(P=>{if(P.c!==k.c&&!P.mine&&!m.has(P.c))m.set(P.c,P)}));
 const me=TG({x:k.x||{}}),mu=(k.x&&k.x.p10||{}).mu||'',L0=[...m.values()].map(P=>{const t=TG(P),sh=t.filter(x=>me.includes(x));return{P,sh,s:sh.length*2+(P.b===k.b?2:0)+(mu&&(P.x&&P.x.p10||{}).mu===mu?1:0)+Math.min(1,(P.pl|0)/50)}}).sort((a,b)=>b.s-a.s).slice(0,3);
 if(!L0.length)return box.remove();box.innerHTML=`<h4>🔁 ${L('โลกที่คล้ายกัน ลองต่อเลย','Similar worlds to try next')}</h4>${L0.map(({P,sh})=>`<button type="button" class="p10Rw" onclick="try{_pv.ev('wnext')}catch(e){}_pv.view('${E(P.c)}')"><b>${E(P.n)}</b><small>${L('โดย','by')} ${E(P.un||'?')}${sh.length?` · ${L('มีเหมือนกัน','also has')} ${sh.map(x=>(FT[x]||[''])[0]).join(' ')}`:''}</small>${(P.x&&P.x.lo)?`<i>${E(String(P.x.lo).split(/\n\s*\n/)[0].slice(0,90))}</i>`:''}</button>`).join('')}`}
function wrap(x,t,w){const out=[];let line='';for(const ch of Array.from(t)){const tt=line+ch;if(x.measureText(tt).width>w&&line){out.push(line);line=ch}else line=tt}if(line)out.push(line);return out}
function card(){T_(()=>_pv.ev('wcard'));const I=S._p10card;const box=document.querySelector('#end .p10Cv');if(!I||!box)return;const cv=document.createElement('canvas');cv.width=720;cv.height=1000;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#1c1a2b');g.addColorStop(1,'#0c0b12');x.fillStyle=g;x.fillRect(0,0,720,1000);x.strokeStyle='#f5c54288';x.lineWidth=4;x.strokeRect(24,24,672,952);
 const F0='"Sarabun","Noto Sans Thai",sans-serif';x.fillStyle='#f5c542';x.font=`700 30px ${F0}`;x.fillText(`🌏 ${I.w}`.slice(0,40),56,96);x.fillStyle='#bdb5a1';x.font=`22px ${F0}`;x.fillText(L(`โลกของ ${I.by}`,`a world by ${I.by}`),56,132);
 x.fillStyle='#f4ecd8';x.font=`700 52px ${F0}`;x.fillText(I.n.slice(0,18),56,220);x.font=`28px ${F0}`;x.fillStyle='#d8cfb8';x.fillText(L(`อายุ ${I.a} ปี`,`Age ${I.a}`)+(I.dc?` · ${I.dc}`.slice(0,40):''),56,268);
 let y=340;x.font=`24px ${F0}`;I.L.forEach(t=>{wrap(x,'• '+t,600).slice(0,3).forEach(l=>{if(y<900){x.fillStyle='#e9e1cc';x.fillText(l,56,y);y+=36}});y+=14});
 x.fillStyle='#8a8370';x.font=`22px ${F0}`;x.fillText('1inanovel.com · 1 ใน นวนิยาย',56,950);
 box.innerHTML='';const img=new Image();img.alt=L('การ์ดชีวิต','Life card');img.src=cv.toDataURL('image/png');img.className='p10Img';box.appendChild(img);
 const row=document.createElement('div');row.className='p10Row';row.innerHTML=`<button class="gbtn" id="p10Sh">📤 ${L('แชร์','Share')}</button><a class="gbtn" download="life-card.png" href="${img.src}">💾 ${L('บันทึกรูป','Save image')}</a>`;box.appendChild(row);
 const sh=row.querySelector('#p10Sh');if(!navigator.share)sh.remove();else sh.onclick=()=>cv.toBlob(b=>{const f=new File([b],'life-card.png',{type:'image/png'});const d={title:I.w,text:L(`ชีวิตของ ${I.n} ในโลก「${I.w}」`,`${I.n}'s life in “${I.w}”`),url:location.origin};T_(()=>navigator.share(navigator.canShare&&navigator.canShare({files:[f]})?Object.assign(d,{files:[f]}):d).catch(()=>{}))})}
// ---------- 👥 โหมดเล่นคู่
const A=(o,b)=>T_(()=>api('pvduo',Object.assign({o},b||{})))||Promise.resolve(null);
let DT=0;
H.on('menu','pv10',m=>{try{const k=K(),p=PX();if(!k||!p||!p.duo)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.p10MB'))return;const d=T_(()=>S._p10.duo);g.insertAdjacentHTML('beforeend',`<button class="opt p10MB" onclick="_pv10.duoUI()">👥 ${L('เล่นคู่','Play together')}<small>${d?`${L('ห้อง','Room')} ${E(d.r)}${d.pn?' · '+E(d.pn):''}`:L('ชวนเพื่อนเล่นพร้อมกัน','Invite a friend')}</small></button>`)}catch(e){}});
function duoUI(){const d=T_(()=>S._p10.duo);T_(()=>modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>👥 ${L('เล่นคู่ข้ามชีวิต','Linked lives')}</h3><p class="tag2">${L('สองคนเล่นโลกนี้พร้อมกันคนละชีวิต · เรื่องสำคัญของคนหนึ่งจะโผล่เป็นเหตุการณ์ของอีกคน และส่งพรหรือคำสาปให้กันได้','Two people, two lives, one world · each other’s big moments appear as events; send blessings or curses')}</p>
 ${d?`<p>${L('ห้อง','Room')} <b class="p10Code">${E(d.r)}</b> · ${d.pn?`${L('คู่ของคุณ','Partner')}: <b>${E(d.pn)}</b>`:L('รอเพื่อนเข้าห้อง…','Waiting for your friend…')}</p><button class="opt" onclick="_pv10.duoLeave()">🚪 ${L('ออกจากห้อง','Leave room')}</button>`
 :`<button class="opt" onclick="_pv10.duoNew()">➕ ${L('สร้างห้อง แล้วส่งรหัสให้เพื่อน','Create a room, send the code')}</button><div class="p10J"><label for="p10JC">${L('หรือใส่รหัสห้องของเพื่อน','Or enter a friend’s code')}</label><div class="p10Row"><input id="p10JC" maxlength="5" autocomplete="off" style="text-transform:uppercase"><button class="gbtn" onclick="_pv10.duoJoin()">${L('เข้าห้อง','Join')}</button></div></div>`}`,'p10duo'))}
function duoNew(){const k=K();if(!k)return;T_(()=>_pv.ev('wduo'));A('new',{n:String(S.name||'').slice(0,20),w:k.n}).then(j=>{if(!j||!j.ok)return T_(()=>toast(L('สร้างห้องไม่สำเร็จ','Could not create room')));S._p10.duo={r:j.r,side:'a',pn:''};duoPoll();duoUI()})}
function duoJoin(){const r=((document.getElementById('p10JC')||{}).value||'').trim().toUpperCase();if(r.length<5)return;A('join',{r,n:String(S.name||'').slice(0,20)}).then(j=>{if(!j||!j.ok)return T_(()=>toast(j&&j.full?L('ห้องเต็มแล้ว','Room is full'):L('ไม่พบห้องนี้','Room not found')));S._p10.duo={r,side:j.side,pn:j.pn||''};duoSend('hello',L(`${S.name} เข้ามาในอีกชีวิตหนึ่งของโลกนี้แล้ว`,`${S.name} has entered another life in this world`));duoPoll();duoUI()})}
function duoLeave(){if(S._p10)S._p10.duo=null;clearInterval(DT);T_(()=>closeM())}
function duoSend(k,t,force){const d=T_(()=>S._p10.duo);if(!d)return;const s=S._p10;if(!force&&Date.now()-(s.dl||0)<20000){s.dq.push([k,t]);s.dq=s.dq.slice(-3);return}s.dl=Date.now();A('push',{r:d.r,k,t:String(t).slice(0,120),a:S.age|0}).catch(()=>{})}
function duoPoll(){clearInterval(DT);DT=setInterval(()=>{const d=T_(()=>S&&S.alive&&S._p10&&S._p10.duo);if(!d){clearInterval(DT);return}const s=S._p10;if(s.dq.length&&Date.now()-(s.dl||0)>20000){const[k,t]=s.dq.shift();duoSend(k,t,1)}
 A('pull',{r:d.r}).then(j=>{if(!j||!j.ok)return;if(j.pn)d.pn=j.pn;(j.L||[]).forEach(recv)}).catch(()=>{})},25000)}
function recv(m){const d=S._p10.duo,pn=E(d.pn||L('คู่ของคุณ','your partner'));
 if(m.k==='hello')return lg(`👥 ${E(m.t)}`,'epic');
 if(m.k==='bless')return lg(`👥 ✨ ${pn} ${L('ส่งพรข้ามชีวิตมาให้','sends a blessing across lives')}: “${E(m.t)}”${eff({hp:12,karma:2,mp:.08})}`,'epic');
 if(m.k==='curse')return lg(`👥 🌑 ${pn} ${L('ส่งคำสาปมาให้','sends a curse')}: “${E(m.t)}”${eff({hp:-10,mp:-.08})}`,'');
 const o=[{t:L('✨ ส่งพรให้','✨ Send a blessing'),f(){duoSend('bless',L('ขอให้ผ่านไปได้','May you make it through'),1);lg(L('คุณส่งพรข้ามชีวิตไปให้','You send a blessing across lives')+eff({karma:2}))}},{t:L('🌑 ส่งคำสาป','🌑 Send a curse'),f(){duoSend('curse',L('สมน้ำหน้า','Serves you right'),1);lg(L('คุณยิ้มมุมปาก','You smirk')+eff({karma:-3}))}},{t:L('👀 ได้แต่มองดู','👀 Just watch'),f(){}}];
 o._rz=1;o._p6=1;o._p7=1;o._p8=1;o._p9=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1;z._p8x=1;z._p9x=1});setTimeout(()=>T_(()=>{if(S&&S.alive)choice(`👥 ${L('ในอีกชีวิตหนึ่ง','In another life')} — ${pn}`,`${L('อายุ','Age')} ${m.a|0}: ${E(m.t)}`,o)}),600)}
// เรื่องสำคัญของเรา (epic) → ส่งให้คู่
H.filter('feed','pv10',a=>{try{if(a&&/epic|myth/.test(a.cls||'')&&T_(()=>S._p10.duo)&&!/👥/.test(a.html))duoSend('ev',strip(a.html).slice(0,120))}catch(e){}return a});
const css=document.createElement('style');css.textContent=`#end .p10C{margin:12px 0}#end .p10Rc{margin:14px 0;display:flex;flex-direction:column;gap:8px}#end .p10Rc h4{margin:0}#end .p10Rw{display:flex;flex-direction:column;gap:2px;text-align:left;padding:10px 12px;border-radius:12px;background:#ffffff0a;border:1px solid #ffffff22;color:inherit;font:inherit;min-height:44px;cursor:pointer}#end .p10Rw small{opacity:.75}#end .p10Rw i{opacity:.8;font-size:13px;line-height:1.5}#end .p10Img{display:block;width:min(100%,360px);height:auto;margin:10px 0;border-radius:12px}#end .p10Row,#modal .p10Row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#modal .p10J .p10Row input{flex:1;min-width:0;min-height:44px;font-size:18px;letter-spacing:3px}#modal .p10Code{font-size:22px;letter-spacing:4px;color:#f5c542}#modal .p10J{margin-top:12px}`;document.head.appendChild(css);
window._pv10={mood,MN,card,duoUI,duoNew,duoJoin,duoLeave};
try{wReady('pv10')}catch(e){}
})();
