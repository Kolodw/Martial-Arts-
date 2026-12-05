// ============================================================
// /w/bwild.js 🐺 ป่าที่มีชีวิต — อัปเกรดโลกสัตว์อสูร (เฉพาะร่างสัตว์ S.beastMode && !human · BLOCK ทางเข้าใน app.js · ใช้จุดเกาะ H)
//  สถานะ S._bw {se ฤดู 0-3, c ตัวนับวิวัฒนาการ {meat,herb,moon,shadow,water,human}, tr [ลักษณะกลายพันธุ์], nx เกณฑ์ถัดไป,
//              hk เด็กพราน {n,rel,ch,at,y0}|null, hkD จบสายแล้ว, al เป็นจ่าฝูง, mg {w,l}}
//  🌦️ ฤดูกาล: หมุน ฝน→แล้ง→หิมะ→ผลิบาน (20% ผิดเพี้ยน: ข้าม/ซ้ำ) · ผลติดตัวรายปีเล็กน้อย · ธง S.edf.bsR/bsD/bsS/bsB ให้ evp-bst.js
//  🎲 ตัวเลือกเหตุการณ์: ทุกปี 62% ยิง 1 เรื่องจาก bx_* (evp-bst.js) + 22% อีก 1 เรื่อง · 8% ล่าเหยื่อเฉยๆ (มินิเกม)
//  🎮 มินิเกม #modal[data-k="bwmg"]: chase ไล่ล่า (ตะครุบตอนเหยื่ออยู่ในเขต) · trap หนีกับดัก (เลือกทางทีละคอลัมน์ มีกลิ่นใบ้ที่อาจหลอก) · alpha ชิงจ่าฝูง (อ่านท่าทีคู่ต่อสู้ที่อาจหลอก)
//     โหมดอัตโนมัติ = คิดผลทันทีตามโอกาส · ปิดหน้าต่างกลางคัน = แพ้ · bwMG(kind) ทดสอบได้
//  🏹 มนุษย์ที่จำคุณได้: เด็กพราน 4 ภาค (ติดกับดัก → นายพรานหนุ่ม → ผู้พิทักษ์ป่า/แม่ทัพล่าอสูร → บทสุดท้าย) ตามความสัมพันธ์ rel
//  🧬 กลายพันธุ์: ตัวนับเพิ่มจากสิ่งที่กิน/ทำ (fx ในเหตุการณ์ + โฟกัสรายปี) → ครบเกณฑ์สุ่ม ได้ลักษณะตามสองทางที่เด่นสุด (สูงสุด 4) · มีผลต่อมินิเกม
//  📋 ปุ่ม "🌲 ป่าและสายพันธุ์" ในเมนู (H menu) → #modal[data-k="bwpan"]
// ============================================================
try{(()=>{if(window._bwx)return;window._bwx=1;
const $$=id=>document.getElementById(id);
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s==null?'':s)}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)];
const on=()=>{try{return!!(S&&S.alive&&S.beastMode&&!S.beastMode.human)}catch(e){return false}};
const isAuto=()=>{try{return!!auto}catch(e){return false}};
const lg=(h,c)=>{try{log(h,c||'good')}catch(e){}};
const B=()=>{if(!S._bw||typeof S._bw!=='object')S._bw={se:rnd(0,3),c:{meat:0,herb:0,moon:0,shadow:0,water:0,human:0},tr:[],nx:rnd(6,9),hk:null,hkD:0,al:0,mg:{w:0,l:0}};return S._bw};
const pw=k=>{try{const g=pctPow(k);S.power+=g;return g}catch(e){const g=Math.round((S.power||0)*k*.5);S.power+=g;return g}};
const fp=v=>{try{return typeof kmb==='function'?kmb(v):fmt(v)}catch(e){return v}};
const mhp=()=>Math.max(1,+S.maxHp||100);
const hurt=f=>{const d=Math.round(mhp()*f);S.hp=Math.max(1,(S.hp|0)-d);return d};
const heal=f=>{const d=Math.round(mhp()*f);S.hp=Math.min(mhp(),(S.hp|0)+d);return d};
const tot=()=>{try{return typeof total==='function'?total():(S.power||1)}catch(e){return S.power||1}};
const has=k=>B().tr.includes(k);

// ---------------------------------------------------------------- 🌦️ ฤดูกาล
const SE=[['🌧️','ฤดูฝน','bsR','เหยื่อชุม แต่น้ำป่าอันตราย'],['☀️','ฤดูแล้ง','bsD','น้ำหายาก เสี่ยงไฟป่า'],['❄️','ฤดูหิมะ','bsS','อาหารน้อย ปราณเย็นเข้มข้น'],['🌸','ฤดูผลิบาน','bsB','ผลไม้วิญญาณสุก ความรักผลิบาน']];
function season(){const b=B();const r=Math.random();let odd='';if(r<.1){b.se=(b.se+2)%4;odd=' <small>(ฤดูกาลแปรปรวน ข้ามไปหนึ่งฤดู)</small>'}else if(r<.2){odd=' <small>(ฤดูเดิมลากยาวอีกปี)</small>'}else b.se=(b.se+1)%4;
 const s=SE[b.se];S.edf=S.edf||{};SE.forEach(x=>delete S.edf[x[2]]);S.edf[s[2]]=1;if(b.al)S.edf.bwA=1;else delete S.edf.bwA;if(b.tr.length)S.edf.bwT=1;
 let fx='';try{if(b.se===0){const g=pw(.02);fx=`⚡ +${fp(g)}`}else if(b.se===1){if(has('water')||has('wdragon'))fx='เกล็ดธาราช่วยไว้ ไม่กระหายน้ำ';else fx=`❤️ −${hurt(.04)}`}
  else if(b.se===2){if(has('moon')||has('herbmoon'))fx='ขนเงินจันทร์กันหนาวได้';else fx=`❤️ −${hurt(.03)}`;if(typeof S.qi==='number')S.qi=+(S.qi+.5).toFixed(1)}else{fx=`❤️ +${heal(.06)}`;try{joy(3)}catch(e){}}}catch(e){}
 lg(`${s[0]} <b>${s[1]}</b>มาถึงป่า — ${s[3]}${odd} <small style="opacity:.8">(${fx})</small>`,'sum')}

// ---------------------------------------------------------------- 🧬 กลายพันธุ์
const CN={meat:'🍖 เนื้อ',herb:'🌿 สมุนไพร',moon:'🌙 ปราณจันทร์',shadow:'🌑 การซุ่ม',water:'🌊 สายน้ำ',human:'🧑 มนุษย์'};
const TR={
 meat:['🦷','เขี้ยวกระดูกเหล็ก','เขี้ยวแข็งจนกัดหินแตก',()=>`⚡ +${fp(pw(.12))}`],
 herb:['🌿','กายสมุนไพร','เลือดกลายเป็นยา บาดแผลหายเร็ว',()=>{S.maxHp=Math.round(mhp()*1.1);return`❤️ สูงสุด +10% · ${heal(1)?'ฟื้นเต็ม':''}`}],
 moon:['🌙','ขนเงินจันทร์','ขนเรืองแสงใต้จันทร์ กันหนาวได้',()=>{S.int=(S.int||0)+5;if(typeof S.qi==='number')S.qi=+(S.qi+2).toFixed(1);return'🧠 +5 · ลมปราณ +2'}],
 shadow:['🌑','เงาไร้เสียง','เดินไม่มีเสียง เหยื่อไม่ทันรู้ตัว (ไล่ล่า: ตะครุบเพิ่ม 1 ครั้ง)',()=>`⚡ +${fp(pw(.05))}`],
 water:['🌊','เกล็ดธารา','ผิวกลายเป็นเกล็ด ไม่กลัวแล้ง',()=>{S.maxHp=Math.round(mhp()*1.15);return'❤️ สูงสุด +15%'}],
 human:['🗣️','ฟังภาษาคนออก','เข้าใจคำพูดมนุษย์ทุกคำ',()=>{S.int=(S.int||0)+6;S.karma=(S.karma||0)+3;return'🧠 +6 · ☯ +3'}],
 'meat+shadow':['🩸','นักฆ่าเงา','ล่าในความมืดไม่เคยพลาด (ไล่ล่า: เขตกว้างขึ้น)',()=>`⚡ +${fp(pw(.1))}`],
 'meat+moon':['🔥','เปลวในเลือด','เลือดร้อนเหมือนไฟ (ชิงจ่าฝูง: เสมอ = ชนะ)',()=>{if(typeof S.qi==='number')S.qi=+(S.qi+1).toFixed(1);return`⚡ +${fp(pw(.1))} · ลมปราณ +1`}],
 'herb+moon':['🍃','ร่างโอสถจันทร์','ฟื้นตัวทุกปีใต้แสงจันทร์',()=>`❤️ +${heal(.5)}`],
 'moon+shadow':['👁️','ตาที่สาม','มองเห็นสิ่งที่ซ่อนอยู่ (หนีกับดัก: กลิ่นใบ้แม่นขึ้นมาก)',()=>{S.int=(S.int||0)+8;return'🧠 +8'}],
 'herb+shadow':['🍂','ใบไม้พราง','กลืนไปกับป่า (หนีกับดัก: กลิ่นใบ้แม่นขึ้น)',()=>`❤️ +${heal(.2)}`],
 'meat+water':['🐊','ขากรรไกรธารา','งับแล้วไม่ปล่อย',()=>`⚡ +${fp(pw(.08))}`],
 'moon+water':['🐉','เกล็ดมังกรน้ำ','เกล็ดสะท้อนแสงจันทร์',()=>{S.maxHp=Math.round(mhp()*1.2);return'❤️ สูงสุด +20%'}],
 'herb+water':['🪷','บัวในเลือด','อยู่ได้ทุกที่ที่มีน้ำ',()=>{S.maxHp=Math.round(mhp()*1.1);return`❤️ สูงสุด +10% · ⚡ +${fp(pw(.04))}`}],
 'human+meat':['😈','กลิ่นคาวมนุษย์','มนุษย์กลัวคุณจนตัวสั่น (ชิงจ่าฝูง: เสมอ = ชนะ)',()=>{S.karma=(S.karma||0)-5;return`⚡ +${fp(pw(.15))} · ☯ −5`}],
 'herb+human':['🕊️','ใจคน','สัตว์ที่มีหัวใจแบบมนุษย์',()=>{S.karma=(S.karma||0)+5;S.cha=(S.cha||0)+5;const k=B().hk;if(k)k.rel++;return'☯ +5 · 💬 +5'}],
 'human+moon':['🕊️','ใจคน','สัตว์ที่มีหัวใจแบบมนุษย์',()=>{S.karma=(S.karma||0)+5;S.cha=(S.cha||0)+5;const k=B().hk;if(k)k.rel++;return'☯ +5 · 💬 +5'}],
 'human+shadow':['🎭','เลียนเสียงคน','เลียนเสียงมนุษย์ได้ (หนีกับดัก: กลิ่นใบ้แม่นขึ้น)',()=>{S.int=(S.int||0)+4;return'🧠 +4'}],
 'human+water':['🧜','วิญญาณท่าน้ำ','ชาวบ้านริมน้ำเล่าลือถึงคุณ',()=>{S.fame=(S.fame||0)+12;return'⭐ +12'}]};
const TKEY=k=>({wdragon:'moon+water'}[k]||k);
function grow(k,n){if(!on()||!CN[k])return;const b=B();b.c[k]=(b.c[k]||0)+(n||1);evo()}
function evo(){const b=B();if(b.tr.length>=4)return;const sum=Object.values(b.c).reduce((x,y)=>x+y,0);if(sum<b.nx)return;b.nx=sum+rnd(7,12);
 const L=Object.entries(b.c).sort((x,y)=>y[1]-x[1]+(Math.random()-.5)*1.5),a=L[0][0],c2=L[1][0];
 const cand=[];if(L[0][1]>=2*Math.max(1,L[1][1]))cand.push(a);cand.push([a,c2].sort().join('+'),a,c2);
 const k=cand.find(x=>TR[x]&&!b.tr.includes(x)&&!(TR[x][1]==='ใจคน'&&b.tr.some(y=>TR[y]&&TR[y][1]==='ใจคน')));if(!k)return;
 b.tr.push(k);S.edf=S.edf||{};S.edf.bwT=1;const t=TR[k];let r='';try{r=t[3]()}catch(e){}
 lg(`🧬 <b>กลายพันธุ์!</b> ${t[0]} <b>${t[1]}</b> — ${t[2]} <small>(${r} · เกิดจาก${CN[a]}${a!==c2?' + '+CN[c2]:''})</small>`,'myth');
 try{island({big:1,ic:t[0],h:'กลายพันธุ์: '+t[1],t:t[2],kind:'gold',ms:6000})}catch(e){}
 try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}}
// fx จากเหตุการณ์ข้อมูล
window._evfx=window._evfx||{};
Object.assign(window._evfx,{bwMeat:()=>grow('meat',2),bwHerb:()=>grow('herb',2),bwMoon:()=>grow('moon',2),bwShadow:()=>grow('shadow',2),bwWater:()=>grow('water',2),bwHuman:()=>grow('human',2),
 bwChase:()=>later('chase'),bwTrap:()=>later('trap'),bwAlpha:()=>later('alpha')});

// ---------------------------------------------------------------- 🎮 มินิเกม
let G=null;
function later(kind,cb){let n=0;const go=()=>{if(!on())return;let busy=false;try{busy=!!(choice._cur||modalOpen)}catch(e){}if(busy&&++n<40){setTimeout(go,350);return}mg(kind,cb)};setTimeout(go,450)}
function winP(kind){const b=B(),t=b.tr;if(kind==='chase')return.5+(t.includes('shadow')||t.includes('meat+shadow')?.15:0)+(b.c.meat>8?.05:0);if(kind==='trap')return.5+(t.some(x=>/moon\+shadow|herb\+shadow|human\+shadow/.test(x))?.2:0);return.45+(b.al?.1:0)+(t.some(x=>/meat\+moon|human\+meat|^meat$/.test(x))?.12:0)}
function mg(kind,cb){if(!on())return;if(G)return;
 if(isAuto()){setTimeout(()=>done(kind,Math.random()<winP(kind),cb,1),250);return}
 G={kind,cb,iv:null,end:0};
 if(kind==='chase')chase();else if(kind==='trap')trap();else alpha()}
window.bwMG=k=>{G=null;mg(k||'chase')};
function done(kind,win,cb,au){const g=G;if(!g&&!au)return;if(g){clearInterval(g.iv);g.end=1}G=null;const b=B();b.mg=b.mg||{w:0,l:0};b.mg[win?'w':'l']++;let r='';
 if(kind==='chase'){if(win){r=`⚡ +${fp(pw(.06))} · ❤️ +${heal(.1)}`;grow('meat',1);lg(`🐾 <b>ตะครุบสำเร็จ!</b> เหยื่อหนีไม่พ้นเขี้ยวคุณ <small>(${r})</small>`,'epic')}else{r=`❤️ −${hurt(.06)}`;lg(`🐾 เหยื่อหลุดมือไป คุณวิ่งจนหอบ <small>(${r})</small>`,'')}}
 else if(kind==='trap'){if(win){S.int=(S.int||0)+2;r=`⚡ +${fp(pw(.04))} · 🧠 +2`;grow('shadow',1);lg(`🪤 <b>ผ่านแนวกับดักได้ทั้งแนว</b> นายพรานจะงงไปอีกนาน <small>(${r})</small>`,'epic')}else{r=`❤️ −${hurt(.14)}`;lg(`🪤 กับดักงับขาคุณเข้าเต็มๆ กว่าจะดิ้นหลุดได้เลือดไหลเป็นทาง <small>(${r})</small>`,'bad')}}
 else{if(win){b.al=1;S.edf=S.edf||{};S.edf.bwA=1;S.fame=(S.fame||0)+10;r=`⚡ +${fp(pw(.08))} · ⭐ +10`;lg(`👑 <b>คุณคือจ่าฝูง!</b> ทั้งฝูงก้มหัวให้ เสียงหอนของคุณดังไปทั้งหุบเขา <small>(${r})</small>`,'myth')}else{r=`❤️ −${hurt(.1)}`;S.fame=(S.fame||0)-3;lg(`👑 คุณแพ้ ต้องถอยกลับไปอยู่ท้ายฝูงอีกพักหนึ่ง <small>(${r} · ⭐ −3)</small>`,'')}}
 if(!au){try{const m=$$('modal');if(m&&m.dataset.k==='bwmg')closeM()}catch(e){}}
 try{if(typeof render==='function')render()}catch(e){}
 if(cb)try{cb(win)}catch(e){}}
function shell(t,sub,body){modal(`<h3>${t}</h3><p class="tag2">${sub}</p>${body}<div class="bwMsg" id="bwMsg"></div><button class="sysb bwQuit" onclick="bwQuit()">ยอมแพ้</button>`,'bwmg')}
window.bwQuit=()=>{if(G)done(G.kind,false,G.cb)};
// ปิดหน้าต่างกลางคัน = แพ้
try{const m=$$('modal');if(m)new MutationObserver(()=>{if(G&&!G.end&&m.dataset.k!=='bwmg')setTimeout(()=>{if(G&&!G.end){const m2=$$('modal');if(!m2||m2.dataset.k!=='bwmg')done(G.kind,false,G.cb,1)}},120)}).observe(m,{attributes:true,attributeFilter:['data-k']})}catch(e){}
const msg=(t,c)=>{const e=$$('bwMsg');if(e){e.className='bwMsg '+(c||'');e.innerHTML=t}};
// --- ไล่ล่า
function chase(){const b=B(),tries=3+(has('shadow')||has('meat+shadow')?1:0),need=2,zw=(has('meat+shadow')?24:18);const prey=rp(['🦌','🐗','🐇','🦃','🐐','🦬']);
 shell('🐾 ไล่ล่าเหยื่อ',`แตะ <b>ตะครุบ</b> ตอนเหยื่ออยู่ในเขตสีทอง · ตะครุบได้ ${tries} ครั้ง ต้องโดน ${need} ครั้ง · เหยื่อเปลี่ยนทางและพุ่งได้ทุกเมื่อ`,
 `<div class="bwTrack"><div class="bwZone" id="bwZ"></div><div class="bwPrey" id="bwP">${prey}</div></div><div class="bwInfo" id="bwI"></div><button class="pbtn bwGo" id="bwGo">🐾 ตะครุบ!</button>`);
 let p=rnd(5,90),v=(Math.random()<.5?-1:1)*(.9+Math.random()*.9),dash=0,hit=0,left=tries,zl=0,sp=1;
 const newZ=()=>{zl=rnd(12,82-zw);const z=$$('bwZ');if(z){z.style.left=zl+'%';z.style.width=zw+'%'}};newZ();
 const info=()=>{const i=$$('bwI');if(i)i.textContent=`โดน ${hit}/${need} · เหลือ ${left} ครั้ง`};info();
 G.iv=setInterval(()=>{if(!G||G.end)return;if(Math.random()<.018)v=-v;if(!dash&&Math.random()<.012)dash=14;const s=v*sp*(dash?2.6:1);if(dash)dash--;p+=s;if(p<2){p=2;v=Math.abs(v)}if(p>94){p=94;v=-Math.abs(v)}const e=$$('bwP');if(e)e.style.left=p+'%';else{clearInterval(G.iv)}},30);
 $$('bwGo').onclick=()=>{if(!G||G.end||left<=0)return;left--;const c=p+3;const ok=c>=zl&&c<=zl+zw;if(ok){hit++;msg('✅ งับโดน!','ok')}else msg(rp(['❌ พลาด! มันเบี่ยงตัวทัน','❌ ช้าไปนิดเดียว','❌ มันกระโดดหนีพอดี']),'no');info();sp*=1.18;newZ();
  if(hit>=need){G.end=1;const c=G.cb;setTimeout(()=>{G&&(G.end=0);done('chase',true,c)},500)}else if(left<=0||hit+left<need){G.end=1;const c=G.cb;setTimeout(()=>{G&&(G.end=0);done('chase',false,c)},600)}}}
// --- หนีกับดัก
function trap(){const b=B(),acc=(has('moon+shadow')?.88:has('herb+shadow')||has('human+shadow')?.78:.6);const C=4,R=3;let col=0,tr=[...Array(C)].map(()=>rnd(0,R-1)),moved=false;
 shell('🪤 หนีแนวกับดัก',`เดินจากซ้ายไปขวาทีละคอลัมน์ แตะพุ่มไม้ที่จะก้าว · ✨ คือกลิ่นเหล็กที่จมูกคุณจับได้ — <b>บางครั้งจมูกก็หลอกคุณ</b>`,`<div class="bwGrid" id="bwG"></div>`);
 const hint=()=>Math.random()<acc?tr[col]:rp([0,1,2].filter(x=>x!==tr[col]));let h=hint();
 const draw=(boom)=>{const g=$$('bwG');if(!g)return;let s='';for(let r=0;r<R;r++)for(let c=0;c<C;c++){const cur=c===col,past=c<col;let ic=past?'·':'🌿';if(cur&&r===h)ic='✨';if(boom&&c===col&&r===tr[c])ic='🪤';s+=`<button class="bwT${cur?' cur':''}${past?' past':''}" data-r="${r}" data-c="${c}" ${cur&&!boom?'':'disabled'}>${ic}</button>`}g.innerHTML=s;
  g.querySelectorAll('.bwT.cur').forEach(x=>x.onclick=()=>step(+x.dataset.r))};
 const step=r=>{if(!G||G.end)return;if(r===tr[col]){G.end=1;const c=G.cb;draw(true);msg('💥 กับดัก!','no');setTimeout(()=>{G&&(G.end=0);done('trap',false,c)},700);return}
  col++;if(col>=C){G.end=1;const c=G.cb;msg('✅ ผ่านแล้ว!','ok');setTimeout(()=>{G&&(G.end=0);done('trap',true,c)},500);return}
  if(!moved&&col===2&&Math.random()<.3){moved=true;for(let c=col;c<C;c++)tr[c]=rnd(0,R-1);msg('⚠️ ได้ยินเสียงนายพรานย้ายกับดัก! กลิ่นเดิมใช้ไม่ได้แล้ว','warn')}else msg(rp(['ก้าวต่อไป…','ดินนุ่ม ปลอดภัย','กลิ่นเหล็กแรงขึ้น…']),'');h=hint();draw()};
 draw()}
// --- ชิงจ่าฝูง
function alpha(){const b=B(),foe=rp(['จ่าฝูงหูขาด','ตัวผู้หนุ่มขนดำ','นางพญาตาเดียว','เจ้าถิ่นแผลเต็มหน้า']),truth=.65,tieWin=has('meat+moon')||has('human+meat')||has('meat');
 const A=[['roar','😤 ขู่'],['dash','💨 พุ่ง'],['dodge','🌀 หลบ']],BEAT={dash:'roar',roar:'dodge',dodge:'dash'};
 const TELL={roar:['ขนตั้งชัน คำรามต่ำในคอ','อ้าปากโชว์เขี้ยวทั้งแผง'],dash:['ย่อตัวต่ำ ขาหลังเกร็ง','จ้องตาไม่กะพริบ ก้าวเท้าเข้ามา'],dodge:['ถอยครึ่งก้าว หูลู่ไปข้างหลัง','ตัวเอียง ตาเหลือบหาทางออก']};
 let me=0,op=0,rd=0,next=rp(A)[0],show=Math.random()<truth?next:rp(A.map(x=>x[0]).filter(x=>x!==next));
 shell('👑 ชิงตำแหน่งจ่าฝูง',`ดวลกับ <b>${E(foe)}</b> ใครได้ 3 แต้มก่อนชนะ · 💨พุ่ง ชนะ 😤ขู่ · 😤ขู่ ชนะ 🌀หลบ · 🌀หลบ ชนะ 💨พุ่ง · <b>ท่าทีของมันอาจเป็นการหลอก</b>`,
 `<div class="bwSc" id="bwS"></div><div class="bwTell" id="bwTl"></div><div class="bwAc">${A.map(([k,n])=>`<button class="gbtn" data-k="${k}">${n}</button>`).join('')}</div>`);
 const draw=()=>{const s=$$('bwS');if(s)s.innerHTML=`<span>คุณ <b>${me}</b></span><span>ยกที่ ${rd+1}</span><span><b>${op}</b> ${E(foe)}</span>`;const t=$$('bwTl');if(t)t.innerHTML=`👁️ มัน${rp(TELL[show])}…`};draw();
 document.querySelectorAll('#modal[data-k="bwmg"] .bwAc button').forEach(x=>x.onclick=()=>{if(!G||G.end)return;const k=x.dataset.k,n=A.find(a=>a[0]===k)[1],fn=A.find(a=>a[0]===next)[1];
  if(BEAT[k]===next){me++;msg(`✅ คุณ${n} ชนะ มัน${fn}`,'ok')}else if(BEAT[next]===k){op++;msg(`❌ มัน${fn} ชนะ คุณ${n}${show!==next?' <small>(มันหลอกคุณ!)</small>':''}`,'no')}else{if(tieWin){me++;msg(`⚖️ เสมอ แต่เลือดในตัวคุณร้อนกว่า — ได้แต้ม`,'ok')}else msg(`⚖️ ต่างคน${n}ใส่กัน เสมอ`,'')}
  rd++;if(me>=3||op>=3){G.end=1;const c=G.cb,w=me>=3;draw();setTimeout(()=>{G&&(G.end=0);done('alpha',w,c)},700);return}
  next=Math.random()<.35?k:rp(A)[0];show=Math.random()<truth?next:rp(A.map(a=>a[0]).filter(a=>a!==next));draw()})}

// ---------------------------------------------------------------- 🏹 เด็กพรานที่จำคุณได้
const relT=r=>r>=3?'💚 ผูกพัน':r>=1?'🤝 นับถือกัน':r===0?'😐 หวาดกลัว':'💢 แค้น';
function hk(){const b=B(),k=b.hk;if(!k){if(b.hkD||(S.age|0)<5||Math.random()>.12)return false;const n=(()=>{try{return anyName('ชาย')}catch(e){return'อาเหลียง'}})();b.hk={n,rel:0,ch:0,at:0,y0:S.age|0};return chap()}
 if((S.age|0)<k.at)return false;return chap()}
function nextAt(a,b2){const k=B().hk;k.ch++;k.at=(S.age|0)+rnd(a,b2)}
function endArc(){const b=B();b.hkD=1;b.hk=null}
function fightP(nm,m){try{return fight(nm,Math.round(tot()*m*(.9+Math.random()*.2)))}catch(e){return Math.random()<.5}}
function chap(){const b=B(),k=b.hk,n=E(k.n),ft=`<br><small>🏹 ${n} · ${relT(k.rel)}</small>`,ago=(S.age|0)-k.y0;
 if(k.ch===0){choice('🏹 เด็กพรานติดกับดักตัวเอง',`เด็กผู้ชายอายุราวสิบขวบติดอยู่ในกับดักเหล็กที่พ่อเขาวางไว้ล่า<b>คุณ</b> เขาร้องไห้จนเสียงแหบ ไกลๆ ได้ยินเสียงแม่เขาเรียกชื่อ "<b>${n}</b>"${ft}`,[
   {t:'🦷 งับกับดักให้หลุด',s:'เขาจะจำคุณได้',f(){k.rel+=2;S.karma=(S.karma||0)+3;grow('human',2);nextAt(5,9);lg(`🏹 คุณงับกับดักจนเหล็กงอ ${n}กะโผลกกะเผลกหนีไป แต่หันกลับมามองคุณสามครั้ง`,'good')}},
   {t:'😤 แยกเขี้ยวขู่แล้วเดินจากไป',s:'เขาจะกลัวคุณ',f(){S.fame=(S.fame||0)+2;nextAt(5,9);lg(`🏹 ${n}ฉี่ราดด้วยความกลัว เรื่องสัตว์อสูรในป่าถูกเล่าไปทั้งหมู่บ้าน`,'')}},
   {t:'🍖 เหยื่อมาส่งถึงที่',s:'จบเรื่องนี้ตรงนี้',f(){S.karma=(S.karma||0)-8;heal(.3);grow('human',3);grow('meat',2);endArc();lg(`🏹 คืนนั้นทั้งหมู่บ้านจุดคบไฟตามหา${n}จนเช้า ตั้งแต่นั้นนายพรานทุกคนรู้จักกลิ่นของคุณ`,'bad')}}]);return true}
 if(k.ch===1){if(k.rel>=2)choice('🏹 กระต่ายย่างบนตอไม้',`${n} โตเป็นนายพรานหนุ่มแล้ว เขายืนอยู่ชายป่า วางกระต่ายย่างไว้บนตอไม้ แล้วถอยออกไปสิบก้าว รอดูว่าคุณจะออกมาไหม${ft}`,[
   {t:'ออกไปกินต่อหน้าเขา',f(){k.rel++;heal(.1);nextAt(7,12);lg(`🏹 ${n}ยิ้มกว้าง พูดอะไรบางอย่างที่คุณฟังไม่ออก แต่น้ำเสียงอบอุ่น`,'good')}},
   {t:'รอให้เขาไปก่อนแล้วค่อยกิน',f(){nextAt(7,12);lg(`🏹 คุณกินกระต่ายย่างตอนเขาไปแล้ว ทุกปีจากนั้นมีของกินวางอยู่บนตอไม้ต้นเดิม`,'')}},
   {t:'เดินออกไปให้เห็นหน้า',s:'เสี่ยง',f(){if(Math.random()<.3){k.rel+=2;nextAt(7,12);lg(`🏹 ทันใดนั้นมีลูกศรพุ่งมาจากพุ่มไม้ — เพื่อนพรานของ${n}ซุ่มอยู่! ${n}กระโดดขวางลูกศรไว้ด้วยตัวเอง แล้วตะโกนไล่เพื่อนกลับไป`,'epic')}else{k.rel++;S.int=(S.int||0)+2;nextAt(7,12);lg(`🏹 คุณกับ${n}จ้องตากันนาน ไม่มีใครกลัวใครอีกแล้ว`,'good')}}}]);
  else choice('🏹 นายพรานผู้กลับมาล้างอาย',`${n} กลับมาพร้อมคันธนูและลูกศรอาบยา "ตอนเด็กมันทำข้ากลัวจนฉี่ราด วันนี้ข้าจะเอาหนังมันไปให้พ่อดู!"${ft}`,[
   {t:'⚔️ สู้',s:'ชนะ = เขาแค้นหนักขึ้น',f(){if(fightP(k.n,.85)){k.rel--;pw(.05);lg(`🏹 คุณปัดคันธนูหักกลางมือ${n} เขาวิ่งหนีกลับหมู่บ้านทั้งน้ำตาแห่งความแค้น`,'epic')}else{hurt(.18);lg(`🏹 ลูกศรอาบยาปักไหล่คุณ คุณหนีเข้าป่าลึกทั้งที่ตาพร่า`,'bad')}nextAt(7,12)}},
   {t:'🪤 ล่อให้เขาติดกับดักของตัวเอง',s:'มินิเกม',f(){nextAt(7,12);later('trap',w=>{if(w){k.rel++;lg(`🏹 คุณพา${n}วนจนเขาเหยียบกับดักของตัวเอง แล้วคุณก็… เดินจากไปเฉยๆ เขาจำเรื่องนี้ไปจนวันตาย`,'epic')}})}},
   {t:'จับได้แล้วปล่อยไป',s:'ต้องชนะก่อน',f(){if(fightP(k.n,.95)){k.rel+=2;lg(`🏹 คุณกดเขาไว้กับพื้น เขี้ยวอยู่ห่างคอแค่นิ้วเดียว แล้วคุณก็ถอยออก ${n}นอนตัวสั่นอยู่นาน ไม่เข้าใจว่าทำไม`,'epic')}else{hurt(.15);lg(`🏹 คุณพลาดท่า ${n}หนีไปได้พร้อมขนคุณหนึ่งกระจุก`,'')}nextAt(7,12)}}]);return true}
 if(k.ch===2){if(k.rel>=3)choice('🏹 ผู้พิทักษ์ป่ามาเตือน',`${n} ตอนนี้เป็นผู้พิทักษ์ป่าของแคว้น เขาวิ่งมาที่ปากถ้ำกลางดึก "กองทัพจากเมืองหลวงจะมาล้างป่าเอาแก่นอสูร อีกสามวัน!"${ft}`,[
   {t:'วางแผนสู้ด้วยกัน',f(){S.karma=(S.karma||0)+5;S.fame=(S.fame||0)+8;pw(.06);k.rel++;nextAt(8,14);lg(`🏹 คุณกับ${n}ล่อทัพเข้าหุบเขาที่หมอกลง ทหารหลงทางจนต้องถอยกลับ ทั้งป่ารอดเพราะมนุษย์คนหนึ่งกับสัตว์ตัวหนึ่ง`,'myth')}},
   {t:'พาฝูงหนีไปอีกฟากเขา',f(){S.fame=(S.fame||0)-2;nextAt(8,14);lg(`🏹 ป่าเดิมถูกเผาครึ่งหนึ่ง ${n}ยืนดูควันอยู่ข้างคุณโดยไม่พูดอะไร`,'')}},
   {t:'บุกค่ายทัพเองคนเดียว',s:'เสี่ยงมาก',f(){if(fightP('ค่ายทัพเมืองหลวง',1.3)){pw(.12);S.fame=(S.fame||0)+15;lg(`🏹 คุณบุกค่ายกลางดึก ทหารแตกกระเจิง เรื่อง "อสูรเฝ้าป่า" กลายเป็นตำนานของแคว้น`,'myth')}else{hurt(.35);lg(`🏹 ทหารล้อมคุณไว้ ${n}ต้องแอบปล่อยคุณออกมาทางหลังค่าย`,'bad');k.rel++}nextAt(8,14)}}]);
  else if(k.rel>=1)choice('🏹 นายพรานที่ไม่ถือธนู',`${n} กลายเป็นนายพรานฝีมือดีที่สุดในแถบนี้ วันนี้เขามาที่ปากถ้ำคนเดียว ไม่ถือธนู "พ่อข้าตายแล้ว ทุกคนบอกให้ข้าล่าเจ้าเพื่อเกียรติของตระกูล"${ft}`,[
   {t:'นั่งลงข้างเขา',f(){k.rel++;nextAt(8,14);lg(`🏹 คุณกับ${n}นั่งดูพระอาทิตย์ตกด้วยกัน เขาเล่าเรื่องพ่อให้สัตว์ที่ฟังไม่ออกฟังจนมืด`,'good')}},
   {t:'คำรามไล่ไป',f(){k.rel--;nextAt(8,14);lg(`🏹 ${n}พยักหน้าช้าๆ เหมือนได้คำตอบที่ต้องการแล้ว`,'')}},
   {t:'หันหลังให้เขาเลือกเอง',s:'วัดใจ',f(){if(Math.random()<.55+k.rel*.08){k.rel+=2;lg(`🏹 คุณได้ยินเสียงสายธนูถูกปลดออก ${n}หักคันธนูของพ่อทิ้งไว้หน้าถ้ำ`,'myth')}else{hurt(.2);k.rel-=2;lg(`🏹 ลูกศรปักหลังคุณ ${n}ร้องไห้ไปยิงไป "ขอโทษ… ขอโทษ"`,'bad')}nextAt(8,14)}}]);
  else choice('🏹 แม่ทัพล่าอสูร',`${n} เป็นแม่ทัพล่าอสูรของเมืองหลวงแล้ว ทัพของเขาล้อมป่าไว้สามด้าน ธงทุกผืนมีรูปสัตว์ชนิดเดียวกับคุณถูกลูกศรปัก${ft}`,[
   {t:'🐾 ฝ่าวงล้อมออกไป',s:'มินิเกม',f(){nextAt(8,14);later('chase',w=>{if(w){S.fame=(S.fame||0)+8;lg(`🏹 คุณพุ่งผ่านแนวทหารออกไปได้ ${n}มองตามหลังคุณ ยิ้มแบบที่คนไม่ยอมแพ้ยิ้ม`,'epic')}else{hurt(.2);lg(`🏹 ตาข่ายเหล็กเกือบคลุมตัวคุณ คุณหนีรอดมาได้แบบเลือดอาบ`,'bad')}})}},
   {t:'⚔️ สู้ตรงๆ',f(){if(fightP('ทัพของ'+k.n,1.2)){pw(.1);S.fame=(S.fame||0)+12;lg(`🏹 ทัพแตกพ่าย ${n}ถูกหามกลับเมืองหลวง เขาสาบานว่าจะกลับมาอีก`,'myth')}else{hurt(.3);lg(`🏹 คุณบาดเจ็บหนัก ต้องหนีเข้าป่าลึกไปทั้งปี`,'bad')}nextAt(8,14)}},
   {t:'ถอยไปป่าลึก',f(){S.fame=(S.fame||0)-5;nextAt(8,14);lg(`🏹 ทัพของ${n}ยึดป่าเดิมของคุณไป แต่เขาไม่เจอคุณ`,'')}}]);return true}
 // บทสุดท้าย
 if(k.rel>=3)choice('🏹 หลานของเพื่อนเก่า',`${n} แก่แล้ว ผมขาวทั้งหัว เดินเข้าป่ามาช้าๆ พร้อมเด็กผู้ชายคนหนึ่ง "นี่หลานข้า ข้าอยากให้มันรู้จักเพื่อนที่ไว้ชีวิตข้าเมื่อ ${ago} ปีก่อน"${ft}`,[
   {t:'ยอมให้เด็กลูบหัว',f(){S.karma=(S.karma||0)+8;S.fame=(S.fame||0)+10;try{lsAdd(5)}catch(e){}endArc();lg(`🏹 มือเล็กๆ ลูบหัวคุณเบาๆ ${n}หัวเราะทั้งน้ำตา ปีต่อมาเขาจากไปอย่างสงบ ที่ชายป่ามีศาลเล็กๆ สลักรูปคุณกับเด็กผู้ชายคนหนึ่ง <small>(☯ +8 · ⭐ +10 · อายุขัย +5)</small>`,'myth')}},
   {t:'ทิ้งเขี้ยวซี่หนึ่งไว้ให้',f(){S.fame=(S.fame||0)+15;S.karma=(S.karma||0)+4;endArc();lg(`🏹 คุณถอนเขี้ยวซี่หนึ่งวางไว้ในมือเด็ก ตระกูลของ${n}เก็บมันไว้เป็นของประจำบ้านไปอีกหลายร้อยปี <small>(⭐ +15 · ☯ +4)</small>`,'myth')}}]);
 else if(k.rel>=1)choice('🏹 นายพรานล้มลงกลางป่า',`${n} บาดเจ็บหนักจากเขี้ยวสัตว์อื่น นอนหายใจรวยรินอยู่กลางป่า เขาเห็นคุณแล้วหัวเราะเบาๆ "สุดท้ายก็เป็นเจ้าที่มาเจอข้า"${ft}`,[
   {t:'ลากเขาไปส่งหมู่บ้าน',f(){S.karma=(S.karma||0)+6;S.fame=(S.fame||0)+8;endArc();lg(`🏹 ชาวบ้านเห็นสัตว์อสูรลาก${n}มาส่งถึงหน้าหมู่บ้าน ตั้งแต่นั้นไม่มีใครวางกับดักในป่าของคุณอีกเลย <small>(☯ +6 · ⭐ +8)</small>`,'myth')}},
   {t:'อยู่เป็นเพื่อนจนเขาหลับไป',f(){S.int=(S.int||0)+5;S.karma=(S.karma||0)+3;endArc();lg(`🏹 คุณนอนข้าง${n}ทั้งคืน ลมหายใจเขาช้าลงเรื่อยๆ จนเงียบ คุณหอนครั้งเดียวยาวจนฟ้าสาง <small>(🧠 +5 · ☯ +3)</small>`,'epic')}}]);
 else choice('🏹 ศึกสุดท้ายของแม่ทัพ',`แม่ทัพ ${n} ผมหงอกแล้ว มาคนเดียว ถือดาบเล่มเดียว "ข้าใช้ชีวิตทั้งชีวิตตามล่าเจ้า ตั้งแต่ข้าสิบขวบ วันนี้จบกันสักที"${ft}`,[
   {t:'⚔️ สู้จนจบ',f(){if(fightP(k.n,1.35)){pw(.15);S.fame=(S.fame||0)+15;lg(`🏹 ดาบของ${n}หัก เขาล้มลงแล้วยิ้ม "ในที่สุด… ข้าก็ไม่ต้องกลัวเจ้าอีกแล้ว" <small>(⭐ +15)</small>`,'myth')}else{hurt(.4);lg(`🏹 ดาบเฉือนคุณลึกถึงกระดูก แต่${n}ไม่ฟันซ้ำ "ยังไม่ถึงเวลา" แล้วเดินจากไปตลอดกาล`,'bad')}endArc()}},
   {t:'ก้มหัวให้เขา',s:'ไม่สู้',f(){S.karma=(S.karma||0)+6;endArc();lg(`🏹 ${n}ยืนนิ่งอยู่นาน แล้ววางดาบลงข้างตัวคุณ "เด็กคนนั้นที่กลัวเจ้า… ตายไปนานแล้ว" เขาเดินออกจากป่าโดยไม่หันกลับมา <small>(☯ +6)</small>`,'epic')}}]);
 return true}

// ---------------------------------------------------------------- 🎲 ตัวเลือกเหตุการณ์ประจำปี
function okE(e){const f=S.edf||{},a=S.age|0;if(e.need&&!f[e.need])return false;if(e.not&&f[e.not])return false;const l=(S.edcd||{})[e.id];if(l!=null&&(e.once||a-l<(e.cd==null?10:e.cd)))return false;return true}
function pick(){if(!window.EVD)return null;const L=EVD.list().filter(id=>/^bx_/.test(id)).map(id=>EVD.get(id)).filter(e=>e&&okE(e));if(!L.length)return null;
 const w=e=>(e.wt||1)*(e.need&&/^bs/.test(e.need)?1.6:1);let r=Math.random()*L.reduce((x,e)=>x+w(e),0);for(const e of L){r-=w(e);if(r<=0)return e}return L[0]}
function fireOne(){const e=pick();if(!e)return false;try{return EVD.run(e.id)}catch(x){console.error('bw ev',x);return false}}
H.on('year','bw-season',()=>{if(!on())return;try{season();const f=S.focus;grow(f==='hunt'?'meat':f==='moon'?'moon':f==='roam'?'shadow':'herb',1)}catch(e){console.error('bw season',e)}},{p:-5});
H.on('year','bw',()=>{if(!on())return;setTimeout(()=>{try{if(!on())return;
  if(has('herb+moon'))heal(.08);
  const h=hk();
  if(Math.random()<.62)fireOne();if(!h&&Math.random()<.22)setTimeout(()=>{if(on())fireOne()},200);
  if(Math.random()<.08)later('chase')}catch(e){console.error('bw',e)}},1500)});
H.on('life','bw',()=>{try{if(S&&S.beastMode)delete S._bw}catch(e){}if(window.EVD&&!EVD.get('bx_r1'))try{wLoad('evp-bst')}catch(e){}});
try{wLoad('evp-bst')}catch(e){}

// ---------------------------------------------------------------- 📋 แผงป่าและสายพันธุ์
window.bwPanel=function(){if(!on())return toast('ใช้ได้เฉพาะตอนเป็นร่างสัตว์');const b=B(),s=SE[b.se],k=b.hk,sum=Object.values(b.c).reduce((x,y)=>x+y,0),mx=Math.max(1,...Object.values(b.c));
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🌲 ป่าและสายพันธุ์</h3>
 <div class="bwCard"><b>${s[0]} ${s[1]}</b><small>${s[3]} · ฤดูหน้าอาจไม่มาตามลำดับ</small></div>
 <h4>🧬 ลักษณะกลายพันธุ์ ${b.tr.length}/4</h4>${b.tr.length?b.tr.map(x=>`<div class="bwTr"><span>${TR[x][0]}</span><div><b>${TR[x][1]}</b><small>${TR[x][2]}</small></div></div>`).join(''):'<p class="tag2">ยังไม่มี · สิ่งที่คุณกินและทำจะค่อยๆ เปลี่ยนร่างกาย</p>'}
 <h4>🍽️ ร่างกายกำลังเอนไปทาง</h4><div class="bwBars">${Object.entries(b.c).map(([kk,v])=>`<div><span>${CN[kk]}</span><i><em style="width:${Math.round(v/mx*100)}%"></em></i></div>`).join('')}</div>
 <p class="tag2">${b.tr.length>=4?'ร่างกายเปลี่ยนจนสุดแล้วในชีวิตนี้':`อีกไม่นานร่างกายจะเปลี่ยนอีกครั้ง… (${Math.max(0,b.nx-sum)<=3?'ใกล้มากแล้ว':'ยังอีกพักหนึ่ง'})`}</p>
 <h4>🏹 มนุษย์ที่จำคุณได้</h4><p class="tag2">${k?`${E(k.n)} · ${relT(k.rel)} · ภาคที่ ${k.ch+1}/4`:b.hkD?'เรื่องของเขาจบลงแล้วในชีวิตนี้':'ยังไม่มีมนุษย์คนไหนที่จำคุณได้'}</p>
 <h4>👑 ฝูง</h4><p class="tag2">${b.al?'คุณคือจ่าฝูง':'ยังไม่ได้เป็นจ่าฝูง'} · ล่า/ดวลชนะ ${b.mg.w|0} แพ้ ${b.mg.l|0}</p>`,'bwpan')};
H.on('menu','bw',m=>{try{if(!on())return;const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.bwMB'))return;const b=B();
 g.insertAdjacentHTML('afterbegin',`<button class="opt bwMB" onclick="closeM();bwPanel()">🌲 ป่าและสายพันธุ์<small>${SE[b.se][0]} ${SE[b.se][1]} · กลายพันธุ์ ${b.tr.length}/4</small></button>`)}catch(e){}});

// ---------------------------------------------------------------- CSS
const st=document.createElement('style');st.textContent=`
#modal[data-k="bwmg"] .bwTrack{position:relative;height:64px;margin:12px 0 6px;border-radius:14px;background:linear-gradient(180deg,#1b2a18,#0f1a0d);border:1px solid #ffffff22;overflow:hidden}
#modal[data-k="bwmg"] .bwZone{position:absolute;top:0;bottom:0;background:linear-gradient(180deg,#ffd56a44,#ffd56a22);border-left:2px solid #ffd56a;border-right:2px solid #ffd56a;transition:left .25s,width .25s}
#modal[data-k="bwmg"] .bwPrey{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:34px;line-height:1;margin-left:3%}
#modal[data-k="bwmg"] .bwInfo{text-align:center;font-size:13px;opacity:.85;margin-bottom:8px}
#modal[data-k="bwmg"] .bwGo{font-size:18px;padding:14px}
#modal[data-k="bwmg"] .bwMsg{min-height:22px;text-align:center;font-size:14px;margin:8px 0}
#modal[data-k="bwmg"] .bwMsg.ok{color:#7ad08a}#modal[data-k="bwmg"] .bwMsg.no{color:#ff8a8a}#modal[data-k="bwmg"] .bwMsg.warn{color:#ffd56a}
#modal[data-k="bwmg"] .bwQuit{margin-top:6px;opacity:.7}
#modal[data-k="bwmg"] .bwGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}
#modal[data-k="bwmg"] .bwT{aspect-ratio:1;border-radius:12px;border:1px solid #ffffff1f;background:#1b2a18;font-size:26px;color:inherit;padding:0}
#modal[data-k="bwmg"] .bwT.cur{background:#26401f;border-color:#9ad08a;box-shadow:0 0 0 2px #9ad08a55}
#modal[data-k="bwmg"] .bwT.past{opacity:.35}#modal[data-k="bwmg"] .bwT:disabled{cursor:default}
#modal[data-k="bwmg"] .bwSc{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:12px;background:#ffffff0a;margin:10px 0;font-size:13px}
#modal[data-k="bwmg"] .bwSc b{font-size:20px;color:#ffd56a}
#modal[data-k="bwmg"] .bwTell{text-align:center;padding:12px;border-radius:12px;background:#2a1418;border:1px solid #ff7a5a44;font-size:15px;margin-bottom:10px}
#modal[data-k="bwmg"] .bwAc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#modal[data-k="bwmg"] .bwAc .gbtn{margin:0;padding:12px 4px;font-size:15px}
#modal[data-k="bwpan"] .bwCard{display:flex;flex-direction:column;gap:2px;padding:12px;border-radius:14px;background:linear-gradient(135deg,#1b2a18,#14101f);border:1px solid #9ad08a44;margin:6px 0 10px}
#modal[data-k="bwpan"] .bwCard b{font-size:18px}#modal[data-k="bwpan"] .bwCard small{opacity:.75}
#modal[data-k="bwpan"] h4{margin:12px 0 6px}
#modal[data-k="bwpan"] .bwTr{display:flex;gap:10px;align-items:center;padding:7px 9px;border-radius:10px;background:#ffffff08;margin-bottom:5px}
#modal[data-k="bwpan"] .bwTr span{font-size:24px}#modal[data-k="bwpan"] .bwTr div{display:flex;flex-direction:column}#modal[data-k="bwpan"] .bwTr small{opacity:.7;font-size:11.5px}
#modal[data-k="bwpan"] .bwBars{display:flex;flex-direction:column;gap:4px}
#modal[data-k="bwpan"] .bwBars>div{display:flex;align-items:center;gap:8px;font-size:12px}#modal[data-k="bwpan"] .bwBars span{width:108px;flex:0 0 108px}
#modal[data-k="bwpan"] .bwBars i{flex:1;height:8px;border-radius:9px;background:#ffffff12;overflow:hidden}#modal[data-k="bwpan"] .bwBars em{display:block;height:100%;background:#9ad08a}
`;document.head.appendChild(st);
window._bw={B,season,evo,grow,mg,hk:()=>hk(),pick,fireOne,winP};
})()}catch(e){console.error('bwild',e)}
try{wReady('bwild')}catch(e){}
