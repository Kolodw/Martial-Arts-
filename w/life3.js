// ============================================================
// /w/life3.js 📚 ชุดทั้งเว็บ ธ.ค. รอบ 3 (BLOCK 357 · เกาะ H ล้วน · ไม่ห่อฟังก์ชันกลาง)
//  🏝️ ติดเกาะเป็นบทในชีวิตหลัก: window._evfx.isleLife (ตัวเลือกใน evp-isle) → หน้าต่างพักชีวิต 'isleLife' + window._isleLife(cb) ใน isle3.js
//  📖 นิยายชีวิต: จบชีวิต → เรียบเรียง S.key เป็นบทๆ (LS murim_lnov ≤10) · lnovOpen(i) · แชร์เป็นข้อความ
//  🌠 ธีมประจำเดือน: ตั้งธง S.edf.mo12 ฯลฯ ทุกปีให้ evp-mth.js · บรรทัดเปิดตอนเริ่มชีวิต
//  📊 สถิติของฉัน: H.picked นับสายการเลือก (LS murim_pstat) + สุสานบรรพชน murim_graves · pstOpen()
//  🟩 ตารางชะตาประจำวัน: S._dg (สัญลักษณ์รายปีเฉพาะชีวิต S.daily) → จบชีวิต LS murim_dgrid[วัน] → ปุ่มแชร์ในหน้า 📅 ชะตาประจำวัน
// ============================================================
try{(()=>{if(window._life3)return;window._life3=1;
const $$=id=>document.getElementById(id);
const LG=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const LP=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const st=document.createElement('style');st.textContent=`
#modal[data-k="lnov"] .lnB{font-family:inherit;line-height:1.85;font-size:14.5px}#modal[data-k="lnov"] .lnC{margin:14px 0 4px;font-size:15px;color:var(--pink,#e05a8a)}
#modal[data-k="lnov"] .lnC small{display:block;font-size:12px;opacity:.75;color:var(--ink,#333);font-style:italic}#modal[data-k="lnov"] .lnP{margin:4px 0;text-indent:1.4em}#modal[data-k="lnov"] .lnP.tw{font-weight:700}
#modal[data-k="lnov"] .lnL{display:flex;flex-direction:column;gap:6px}#modal[data-k="lnov"] .lnL button{text-align:left}
#modal[data-k="pstat"] .psR{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:13px}#modal[data-k="pstat"] .psR i{flex:1;height:10px;border-radius:6px;background:rgba(127,127,127,.2);overflow:hidden}
#modal[data-k="pstat"] .psR i b{display:block;height:100%;background:var(--pink,#e05a8a)}#modal[data-k="pstat"] .psG{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}#modal[data-k="pstat"] .psG div{padding:8px;border-radius:10px;background:var(--card,#fff);border:2px solid var(--line,#ccc);text-align:center;font-size:12px}#modal[data-k="pstat"] .psG b{display:block;font-size:17px}
#modal[data-k="daily2"] .dgSh{width:100%;margin-top:8px}#modal[data-k="daily2"] .dgG{font-size:15px;line-height:1.25;letter-spacing:1px;text-align:center;margin:6px 0;word-break:break-all}`;document.head.appendChild(st);
const tst=t=>{try{toast(t)}catch(e){}};

// ---------------------------------------------------------------- 🏝️ บทติดเกาะในชีวิตหลัก
window._evfx=window._evfx||{};
const islLoad=()=>window.wLoad?wLoad('isle').then(()=>wLoad('isle2')).then(()=>wLoad('isle3')):Promise.reject();
window._evfx.isleLife=()=>{setTimeout(()=>{try{if(typeof auto!=='undefined'&&auto&&typeof toggleAuto==='function')toggleAuto()}catch(e){}
 hold();islLoad().then(()=>{if(typeof window._isleLife!=='function')return quit(1);window._isleLife(done)}).catch(()=>quit(1))},350)};
function hold(){try{modal(`<h3>🏝️ คุณกำลังติดเกาะ…</h3><p class="tag2">ชีวิตหยุดรอจนกว่าคุณจะเอาตัวรอดจากเกาะได้</p><button class="gbtn" style="width:100%" onclick="_isleLifeBack()">🏝️ กลับไปที่เกาะ</button><button class="opt" style="width:100%;margin-top:8px" onclick="_isleLifeQuit()">🏳️ ข้ามไป (รอดแบบเฉียดตาย)</button>`,'isleLife')}catch(e){}}
window._isleLifeBack=()=>{islLoad().then(()=>window._isleLife(done)).catch(()=>quit(1))};
window._isleLifeQuit=()=>quit(0);
function quit(fail){try{if(window.isleClose)isleClose()}catch(e){}window._isleLifeCb=null;done(fail?'rescue':'quit');try{closeM()}catch(e){}}
function done(k,g){try{if(typeof S==='undefined'||!S||!S.alive)return;const d=g?g.day:7;
 const good=!['dead','quit','wil','time','vill','portal'].includes(k);
 if(k==='dead'||k==='quit'){S.hp=Math.max(1,Math.round((S.hp||1)*.5));log(`🏝️ เกือบตายบนเกาะร้างหลังติดอยู่ ${d} วัน เรือกู้ภัยมาเจอตอนคุณหมดสติไปแล้ว ฟื้นขึ้นมาในโรงพยาบาล ร่างกายพังไปครึ่งหนึ่ง`,'bad',true)}
 else if(good){S.fame=(S.fame||0)+8+Math.round(d/3);S.cha=(S.cha||0)+2;log(`🏝️ รอดจากเกาะร้างหลังติดอยู่ ${d} วัน${g&&window._isle&&window._isle.END&&window._isle.END[k]?' — '+window._isle.END[k].n:''} ข่าวลงทุกช่อง ใครๆ ก็เรียกคุณว่า "ผู้รอดชีวิตจากเกาะร้าง"`,'epic',true)}
 else{S.int=(S.int||0)+3;log(`🏝️ กลับมาจากเกาะร้างด้วยเรื่องที่ไม่มีใครเชื่อ (${window._isle&&window._isle.END&&window._isle.END[k]?window._isle.END[k].n:k}) จิตแพทย์บอกว่าเป็นภาวะเครียดหลังเหตุการณ์ คุณไม่เถียง`,'epic',true)}
 S.edf=S.edf||{};S.edf.islC=1;try{render()}catch(e){}}catch(e){console.error('isleLife',e)}}

// ---------------------------------------------------------------- 📖 นิยายชีวิต
const TW=/ตาย|หักหลัง|ทะลวง|แต่งงาน|ลูก|แค้น|สำนัก|ล้างบาง|สูญเสีย|ปลดปล่อย|ตำนาน|ข้ามมิติ|ระบบ|ตื่น|ฟื้น|เหาะ|ประกาศ|แชมป์|จักรพรรดิ|เทพ/;
const CHN=[[0,5,'กำเนิด'],[6,15,'วัยเยาว์'],[16,30,'ก้าวแรกของตำนาน'],[31,50,'กลางทางของชีวิต'],[51,80,'บั้นปลาย'],[81,1e12,'ตำนานที่ไม่ยอมจบ']];
function build(S){const L=(S.key||[]).map(s=>{const m=/^(\d+)\s*ปี\s*—\s*(.*)$/.exec(String(s));return m?{a:+m[1],t:m[2].trim()}:null}).filter(x=>x&&x.t);
 const maxA=S.age|0;let R=CHN;if(maxA>150){const q=Math.ceil(maxA/6);R=[0,1,2,3,4,5].map(i=>[i*q,(i+1)*q-1,['กำเนิด','เติบโต','ก้าวขึ้น','รุ่งโรจน์','จุดสูงสุด','ตำนาน'][i]])}
 const ch=R.map(([a,b,n])=>{const ls=L.filter(x=>x.a>=a&&x.a<=b);if(!ls.length)return null;const tw=ls.filter(x=>TW.test(x.t));const q=(tw[0]||ls[0]).t;return{n,a,b,q:q.length>46?q.slice(0,44)+'…':q,ls:ls.slice(0,40).map(x=>({a:x.a,t:x.t,w:TW.test(x.t)?1:0}))}}).filter(Boolean);
 return{n:S.name||'ไร้นาม',ep:(S.epithet||'').replace(/<[^>]+>/g,''),a:maxA,c:String(S.cause||S.deathCause||'').replace(/<[^>]+>/g,''),w:S.beastMode?'โลกสัตว์อสูร':S.mw?'ยุคปัจจุบัน':S.xt?'แดนเทพ':S.xian?'โลกเซียน':'ยุทธภพ',d:Date.now(),ch}}
try{const hk=()=>{if(!window.H)return setTimeout(hk,1500);
 H.on('death','life3-novel',S=>{try{if(!S||!(S.key||[]).length)return;const N=build(S);if(!N.ch.length)return;const A=LG('murim_lnov',[]);A.unshift(N);LP('murim_lnov',A.slice(0,10));
   setTimeout(()=>tst('📖 ชีวิตนี้ถูกเรียบเรียงเป็นนิยายแล้ว · อ่านได้ที่ 🌟 ระบบเสริม'),2600)}catch(e){console.error('lnov',e)}});
 // 🌠 ธีมเดือน
 H.on('year','life3-month',S=>{try{const m=new Date(Date.now()+7*3600e3).getUTCMonth()+1;S.edf=S.edf||{};for(let i=1;i<=12;i++)delete S.edf['mo'+i];S.edf['mo'+m]=1}catch(e){}});
 H.on('life','life3-month',S=>{try{const m=new Date(Date.now()+7*3600e3).getUTCMonth()+1,T=MTH[m];if(T)setTimeout(()=>{try{log(`${T[0]} <b>ธีมเดือนนี้: ${T[1]}</b> — ${T[2]}`,'sum')}catch(e){}},2200)}catch(e){}});
 // 📊 สายการเลือก
 H.on('picked','life3-stat',({opt})=>{try{const t=String(typeof opt==='string'?opt:Array.isArray(opt)?opt[0]:(opt&&(opt.t||opt.text||opt.label))||'').replace(/<[^>]+>/g,'');if(!t)return;
   const P=LG('murim_pstat',{c:{},n:0});P.n++;for(const [k,re] of CAT)if(re.test(t)){P.c[k]=(P.c[k]|0)+1;break}if(P.n%5===0||P.n<20)LP('murim_pstat',P);else{window._pstQ=P;clearTimeout(window._pstT);window._pstT=setTimeout(()=>LP('murim_pstat',window._pstQ),3000)}}catch(e){}});
 // 🟩 ตารางชะตาประจำวัน
 H.on('year','life3-dgrid',S=>{try{if(!S||!S.daily)return;const ri=typeof realmIdx==='function'?realmIdx():0,pw=typeof total==='function'?total():(S.power||0),hp=S.hp||0,mh=S.maxHp||100,fm=S.fame||0;
   const p=S._dgp;let c='⬜';if(p){if(ri>p.ri)c='🟪';else if(hp<p.hp-mh*.25)c='🟥';else if(pw>p.pw*1.25&&pw-p.pw>5)c='🟩';else if(fm>=p.fm+5)c='🟨'}
   S._dgp={ri,pw,hp,fm};S._dg=((S._dg||'')+c);if([...S._dg].length>150)S._dg=[...S._dg].slice(-150).join('')}catch(e){}});
 H.on('death','life3-dgrid',S=>{try{if(!S||!S.daily||!S._dg)return;const D=LG('murim_dgrid',{});D[S.daily]={g:S._dg,a:S.age|0,n:S.name||'',r:(typeof REALMS!=='undefined'&&typeof realmIdx==='function'&&REALMS[realmIdx()])?REALMS[realmIdx()].n:'',c:String(S.cause||'').replace(/<[^>]+>/g,'').slice(0,30)};
   const K=Object.keys(D).sort().slice(-14);const D2={};K.forEach(k=>D2[k]=D[k]);LP('murim_dgrid',D2)}catch(e){}});
 // ปุ่มในเมนู ☰
 H.on('menu','life3',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.l3B'))return;g.insertAdjacentHTML('beforeend','<button class="opt l3B" onclick="closeM();setTimeout(pstOpen,120)">📊 สถิติของฉัน</button><button class="opt l3B" onclick="closeM();setTimeout(()=>lnovOpen(),120)">📖 นิยายชีวิตที่ผ่านมา</button>')}catch(e){}});
};hk()}catch(e){}

window.lnovOpen=function(i){const A=LG('murim_lnov',[]);
 if(i==null){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📖 นิยายชีวิตที่ผ่านมา</h3>${A.length?`<div class="lnL">${A.map((x,k)=>`<button class="opt" onclick="lnovOpen(${k})">📖 <b>${E(x.n)}</b>${x.ep?' 「'+E(x.ep)+'」':''}<small class="tag2" style="display:block">${E(x.w)} · ${x.a} ปี · ${x.ch.length} บท · ${new Date(x.d).toLocaleDateString('th-TH')}</small></button>`).join('')}</div>`:'<p class="tag2">ยังไม่มีชีวิตที่จบแล้ว — จบชีวิตแรกแล้วเรื่องราวจะถูกเรียบเรียงเป็นนิยายให้อัตโนมัติ</p>'}`,'lnov');return}
 const N=A[i];if(!N)return lnovOpen();
 const body=N.ch.map((c,k)=>`<div class="lnC">บทที่ ${k+1} · ${E(c.n)}<small>「${E(c.q)}」</small></div>`+c.ls.map(l=>`<p class="lnP${l.w?' tw':''}">${l.w?'⚡ ':''}อายุ ${l.a} ปี ${E(l.t)}</p>`).join('')).join('');
 modal(`<button class="xbtn" onclick="lnovOpen()">✕</button><h3>📖 ${E(N.n)}${N.ep?' 「'+E(N.ep)+'」':''}</h3><div class="lnB"><p class="lnP"><b>${E(N.n)}</b> เกิดใน${E(N.w)} และนี่คือเรื่องราวของชีวิตนั้น</p>${body}<p class="lnP" style="margin-top:12px"><b>— ปิดเล่ม —</b> ${E(N.n)}จากไปเมื่ออายุ ${N.a} ปี${N.c?' เพราะ'+E(N.c):''}</p></div>
 ${N.alt?`<div class="item">⏳ <b>เส้นเวลาคู่ขนาน</b> — เส้นทางเดิม: ย้อนจากอายุ ${N.alt.at} ปี (เคยเลือก "${E(N.alt.o)}") จากไปเมื่ออายุ ${N.alt.a} ปี${N.alt.c?' เพราะ'+E(N.alt.c):''} · เส้นทางนี้: ${N.a} ปี${N.c?' เพราะ'+E(N.c):''}</div>`:''}
 <button class="gbtn" style="width:100%;margin-top:10px" onclick="lnovShare(${i})">📤 แชร์นิยายเรื่องนี้</button>${i===0&&typeof altOpen==='function'?'<button class="opt" style="width:100%;margin-top:6px" onclick="altOpen()">⏳ ถ้าตอนนั้นเลือกอีกทาง…</button>':''}`,'lnov')};
window.lnovShare=function(i){const N=LG('murim_lnov',[])[i];if(!N)return;const tw=N.ch.flatMap(c=>c.ls.filter(l=>l.w)).slice(0,5);
 const t=`📖 ${N.n}${N.ep?' 「'+N.ep+'」':''} — ${N.w} ${N.a} ปี\n`+N.ch.map((c,k)=>`บทที่ ${k+1} ${c.n}: ${c.q}`).join('\n')+(tw.length?'\n\n⚡ จุดหักมุม\n'+tw.map(l=>`· อายุ ${l.a}: ${l.t}`).join('\n'):'')+`\n\n— เขียนชีวิตของคุณเองที่ 1inanovel.com`;
 try{if(navigator.share){navigator.share({title:'นิยายชีวิต',text:t}).catch(()=>{});return}}catch(e){}try{navigator.clipboard.writeText(t);tst('📋 คัดลอกนิยายแล้ว')}catch(e){}};

// ---------------------------------------------------------------- 🌠 ธีมเดือน
const MTH={12:['🌠','เดือนดาวหางหางคู่','ดาวหางสองดวงพาดฟ้าทั้งเดือน ผู้คนลือกันว่าเป็นลางเปลี่ยนฟ้า · มีเหตุการณ์พิเศษทุกโลก'],1:['🌕','เดือนจันทร์สีเลือด','จันทร์เต็มดวงสีแดงสามคืนติด คนที่เกิดในเดือนนี้จะฝันถึงอดีตชาติ · มีเหตุการณ์พิเศษทุกโลก'],
 2:['🧧','เดือนอั่งเปาฟ้า','ฟ้าประทานโชคให้คนที่ให้ก่อน'],3:['🌸','เดือนกลีบดอกตก','ทุกการพบมีการจาก'],4:['💦','เดือนน้ำล้างบาป','น้ำชำระทุกอย่าง แม้แต่ความแค้น'],5:['⛈️','เดือนฟ้าคำราม','ฟ้าร้องเรียกคนที่กล้า']};

// ---------------------------------------------------------------- 📊 สถิติของฉัน
const CAT=[['fight',/สู้|ท้า|ฆ่า|โจมตี|ดวล|ประลอง|บุก|ชก|ฟัน|ล้างแค้น/],['help',/ช่วย|ให้|แบ่ง|ไว้ชีวิต|ปกป้อง|รักษา|ยกให้|เลี้ยง/],['flee',/หนี|ถอย|ซ่อน|ปล่อย|เลี่ยง|ไม่ยุ่ง|ช่างมัน|เมิน/],
 ['money',/ซื้อ|ขาย|เงิน|ตำลึง|ค้า|ลงทุน|จ่าย|ทอง/],['love',/รัก|แต่ง|จีบ|หอม|กอด|สารภาพ|ออกเดต/],['train',/ฝึก|อ่าน|เรียน|บำเพ็ญ|ศึกษา|ทะลวง|นั่งสมาธิ/],['risk',/เสี่ยง|ลอง|เดิมพัน|พนัน|กระโดด|ผจญ/]];
const CATN={fight:['⚔️','สายบู๊'],help:['🤝','สายช่วยคน'],flee:['🏃','สายเอาตัวรอด'],money:['💰','สายเงิน'],love:['💞','สายรัก'],train:['📚','สายฝึกฝน'],risk:['🎲','สายเสี่ยง']};
window.pstOpen=function(){const G=LG('murim_graves',[])||[],P=LG('murim_pstat',{c:{},n:0}),ST=LG('murim_stats',{});
 const n=G.length,ages=G.map(g=>+g.a||0),avg=n?Math.round(ages.reduce((a,b)=>a+b,0)/n):0,mx=n?Math.max(...ages):0;
 const cz={};G.forEach(g=>{const c=String(g.c||'ไม่ทราบ').replace(/<[^>]+>/g,'').slice(0,24);cz[c]=(cz[c]|0)+1});const czL=Object.entries(cz).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const tot=Object.values(P.c).reduce((a,b)=>a+b,0)||1,cL=Object.keys(CATN).map(k=>[k,P.c[k]|0]).sort((a,b)=>b[1]-a[1]);const top=cL[0]&&cL[0][1]?CATN[cL[0][0]]:null;
 const old=n?G.reduce((a,b)=>(+b.a||0)>(+a.a||0)?b:a):null;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📊 สถิติของฉัน</h3><p class="tag2">เห็นคนเดียว ไม่ขึ้นทำเนียบ · นับจากเครื่องนี้</p>
 <div class="psG"><div>ชีวิตที่จบแล้ว<b>${n||ST.lives||0}</b></div><div>อายุเฉลี่ย<b>${avg} ปี</b></div><div>อยู่นานสุด<b>${mx} ปี</b></div><div>ตัดสินใจไปแล้ว<b>${P.n||0} ครั้ง</b></div></div>
 ${top?`<div class="item" style="text-align:center">คุณคือ <b>${top[0]} ${top[1]}</b></div>`:''}
 <h4 style="margin:10px 0 4px">🧭 สายการเลือกของคุณ</h4>${cL.map(([k,v])=>`<div class="psR"><span style="width:110px">${CATN[k][0]} ${CATN[k][1]}</span><i><b style="width:${Math.round(v/tot*100)}%"></b></i><span>${Math.round(v/tot*100)}%</span></div>`).join('')}
 <h4 style="margin:12px 0 4px">🪦 ตายเพราะอะไรบ่อยสุด</h4>${czL.length?czL.map(([c,v])=>`<div class="psR"><span style="flex:1">${E(c)}</span><b>${v} ครั้ง</b></div>`).join(''):'<p class="tag2">ยังไม่มีข้อมูล</p>'}
 ${old?`<h4 style="margin:12px 0 4px">👑 ชีวิตที่ยืนยาวที่สุด</h4><div class="item">${E(old.n)} ${old.e?'「'+E(String(old.e).replace(/<[^>]+>/g,''))+'」':''} · ${old.a} ปี · ${E(String(old.r||''))}</div>`:''}`,'pstat')};

// ---------------------------------------------------------------- 🟩 ปุ่มแชร์ตารางในหน้าชะตาประจำวัน
const dgText=(k,x)=>{const a=[...x.g],rows=[];for(let i=0;i<a.length;i+=10)rows.push(a.slice(i,i+10).join(''));return`1 ใน นวนิยาย · ชะตาประจำวัน ${k}\n${x.n} · อายุ ${x.a} ปี${x.r?' · '+x.r:''}\n${rows.slice(0,12).join('\n')}${rows.length>12?'\n…':''}\n🟪ทะลวง 🟩แกร่งขึ้น 🟨ดัง 🟥เจ็บหนัก\n1inanovel.com`};
window.dgShare=function(k){const x=(LG('murim_dgrid',{})||{})[k];if(!x)return;const t=dgText(k,x);try{if(navigator.share){navigator.share({text:t}).catch(()=>{});return}}catch(e){}try{navigator.clipboard.writeText(t);tst('📋 คัดลอกผลแล้ว')}catch(e){}};
setInterval(()=>{try{const m=$$('modal');if(!m||m.dataset.k!=='daily2'||m.querySelector('.dgSh'))return;const D=LG('murim_dgrid',{})||{},k=Object.keys(D).sort().pop();if(!k)return;const x=D[k],a=[...x.g];
 const go=m.querySelector('.dlGo');if(!go)return;go.insertAdjacentHTML('beforebegin',`<div class="item"><b>🟩 ตารางชะตาล่าสุด (${E(k)})</b><div class="dgG">${a.slice(0,60).join('')}${a.length>60?'…':''}</div><button class="gbtn dgSh" onclick="dgShare('${E(k)}')">📤 แชร์ผลแบบตาราง</button></div>`)}catch(e){}},900);

})()}catch(e){console.error('life3',e)}
try{wReady('life3')}catch(e){}
