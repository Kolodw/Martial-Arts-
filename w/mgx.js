// ============================================================
// /w/mgx.js 🎲 มินิเกมชุดใหม่ 4 เกม (ลงทะเบียนใน _mg2G → ได้ดาว/สถิติ/หอฝึก/คีย์บอร์ดจาก mg3 อัตโนมัติ)
//  xPok 🃏 ป๊อกเด้ง 3 ตา (จั่ว/อยู่ · ป๊อก 8-9 · เด้งเมื่อดอกเดียวกันหรือคู่)
//  xFish 🎣 ตกปลา (กดค้างยกทุ่น ให้ปลาอยู่ในกรอบจนแถบเต็ม)
//  xCook 🍳 ทำอาหารตามออเดอร์ (แตะวัตถุดิบตามลำดับให้ทันเวลา)
//  xGmk ⚫ หมากห้าเม็ดกับอาจารย์ (กระดาน 9×9 · ห้าเม็ดเรียงชนะ)
//  เกิดเองปีละไม่เกินครั้ง (โอกาส ~7%) ตามโลก · เกาะ H.on('year') · ไม่ห่อฟังก์ชันกลาง · รางวัลใช้ตัวคิดผลกลาง _story.eff
// ============================================================
try{(()=>{
const G=window._mg2G;if(!G)return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const eff=e=>{try{return (window._story&&window._story.eff)?window._story.eff(e):''}catch(x){return''}};
const vb=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const WK=()=>{try{if(!S)return'';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.mw){if(S.mw.kid)return'';if(S.mw.fan)return'fan';if(S.mw.fog)return'fog';if(S.mw.sky)return'sky';return'mw'}if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'};
const rwS=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/^\s*\(|\)\s*$/g,'').trim();
// ---------- 🃏 ป๊อกเด้ง ----------
const SU=['♠','♥','♦','♣'],RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const pt=c=>c.r>=9?0:c.r+1;// A=1 … 9=9 · 10/J/Q/K=0
const sumP=h=>h.reduce((a,c)=>a+pt(c),0)%10;
const deng=h=>h.length===2?(h[0].s===h[1].s||h[0].r===h[1].r?2:1):(h.every(c=>c.s===h[0].s)?3:h.every(c=>c.r===h[0].r)?5:1);
const cH=c=>`<span class="xpC${c.s==='♥'||c.s==='♦'?' r':''}">${RK[c.r]}<small>${c.s}</small></span>`;
G.xPok={n:'ป๊อกเด้ง',ic:'🃏',mt:'เซียนป๊อกเด้ง',how:'เล่น 3 ตากับเจ้ามือ · แต้ม = ผลรวมหลักหน่วย (10 J Q K = 0) · ได้ 8 หรือ 9 จาก 2 ใบแรก = ป๊อก ชนะทันที · จะจั่วใบที่ 3 หรืออยู่ก็ได้ · ดอกเดียวกันหรือคู่ = เด้ง ได้หรือเสียคูณ',t:60,
 rw:(x,I)=>{const k=(I&&I.chip)|0;if(!k)return'เสมอตัว';return rwS(eff({mp:k>0?Math.min(.45,k*.06):Math.max(-.3,k*.05),fame:k>=4?3:0}))||(k>0?'ได้เงิน':'เสียเงิน')},
 init(B,api){const I={chip:0,rd:0};let deck=[],P=[],D=[],stage=0;
  const nd=()=>{deck=[];for(let s=0;s<4;s++)for(let r=0;r<13;r++)deck.push({s:SU[s],r});deck.sort(()=>Math.random()-.5)};
  B.innerHTML=`<div class="xpW"><div class="xpR"><small>เจ้ามือ</small><div id="xpD"></div><b id="xpDs"></b></div><div class="xpM" id="xpM">ตาที่ 1/3</div><div class="xpR"><small>คุณ</small><div id="xpP"></div><b id="xpPs"></b></div>
   <div class="xpB"><button class="pbtn" id="xpHit">🃏 จั่ว</button><button class="gbtn" id="xpSt">✋ อยู่</button><button class="gbtn" id="xpNx" style="display:none">▶ ตาต่อไป</button></div><div class="xpCh">ชิป <b id="xpCh">0</b></div></div>`;
  const $q=id=>B.querySelector('#'+id),hit=$q('xpHit'),stb=$q('xpSt'),nx=$q('xpNx');
  const draw=(open)=>{$q('xpP').innerHTML=P.map(cH).join('');$q('xpPs').textContent=`${sumP(P)} แต้ม${deng(P)>1?` · เด้ง ×${deng(P)}`:''}`;
   $q('xpD').innerHTML=open?D.map(cH).join(''):cH(D[0])+'<span class="xpC bk">?</span>';$q('xpDs').textContent=open?`${sumP(D)} แต้ม${deng(D)>1?` · เด้ง ×${deng(D)}`:''}`:'';$q('xpCh').textContent=(I.chip>0?'+':'')+I.chip};
  const fin=(msg)=>{const ps=sumP(P),ds=sumP(D);let d=0;
   const pp=P.length===2&&ps>=8,dp=D.length===2&&ds>=8;
   if(pp&&!dp)d=deng(P);else if(dp&&!pp)d=-deng(D);else if(ps>ds)d=deng(P);else if(ds>ps)d=-deng(D);
   I.chip+=d;draw(1);$q('xpM').innerHTML=(msg?msg+' · ':'')+(d>0?`<b style="color:#7d7">ชนะ +${d}</b>`:d<0?`<b style="color:#f77">แพ้ ${d}</b>`:'เสมอ');vb(d>0?30:[40,30,40]);
   hit.style.display=stb.style.display='none';I.rd++;if(I.rd>=3){setTimeout(()=>api.live()&&api.end(cl((I.chip+3)/6,0,1)),1100)}else nx.style.display=''};
  const deal=()=>{nd();P=[deck.pop(),deck.pop()];D=[deck.pop(),deck.pop()];$q('xpM').textContent=`ตาที่ ${I.rd+1}/3`;hit.style.display=stb.style.display='';nx.style.display='none';draw(0);
   if(sumP(P)>=8||sumP(D)>=8)setTimeout(()=>api.live()&&fin(sumP(P)>=8?'🎉 ป๊อก!':'เจ้ามือป๊อก'),500)};
  const dealer=()=>{if(sumP(D)<=4&&!(D.length===2&&sumP(D)>=8))D.push(deck.pop())};
  hit.onclick=()=>{if(!api.live()||P.length>2)return;P.push(deck.pop());draw(0);dealer();fin()};
  stb.onclick=()=>{if(!api.live())return;dealer();fin()};
  nx.onclick=()=>{if(api.live())deal()};
  deal();api.o.inst=I;return Object.assign(I,{sc:()=>cl((I.chip+3)/6,0,1),stop(){}})}};
// ---------- 🎣 ตกปลา ----------
const FISH={murim:['ปลาตะเพียนทอง','ปลาไหลภูเขา','ปลาคาร์ปแดง'],xian:['ปลาหลีวิญญาณ','ปลามังกรน้อย','ปลาเงินจันทรา'],god:['ปลาหลีวิญญาณ','ปลามังกรน้อย'],mw:['ปลานิล','ปลาช่อน','ปลากะพง','รองเท้าแตะหนึ่งข้าง'],fan:['ปลาเกล็ดคริสตัล','ปลาเงือกน้อย','ปลาไหลไฟฟ้า'],fog:['ปลาไร้ตา','ปลาไหลแม่น้ำเทมส์'],sky:['ปลากลายพันธุ์','ปลาเรืองแสง'],beast:['ปลาแซลมอนตัวโต','ปลาเทราต์'],soul:['ปลาวิญญาณร้อยปี','ปลาเกล็ดเงิน'],loop:['ปลาตะเพียนทอง','ปลาคาร์ปแดง']};
G.xFish={n:'ตกปลา',ic:'🎣',mt:'นักตกปลามือฉมัง',how:'ปลาดิ้นขึ้นลง · กดค้างเพื่อยกกรอบเขียวขึ้น ปล่อยให้กรอบตก · เลี้ยงให้ปลาอยู่ในกรอบจนแถบดึงเต็ม · ถ้าแถบหมด ปลาหลุด',t:30,
 rw:(x,I)=>{if(x<.95)return'ปลาหลุด ได้แต่เหยื่อคืน';const f=(I&&I.f)||'ปลา';return`ได้${f}`+(rwS(eff({hp:8,mp:.04,fame:1}))?' · '+rwS(eff({hp:8,mp:.04,fame:1})):'')},
 init(B,api){const I={f:pk(FISH[WK()]||FISH.murim)};let y=.2,v=0,fy=.5,fv=0,prog=.3,hold=0,raf,last=performance.now();const zh=.26*Math.sqrt(api.ez||1);
  B.innerHTML=`<div class="xfW"><div class="xfT" id="xfT"><div class="xfZ" id="xfZ"></div><div class="xfF" id="xfF">🐟</div></div><div class="xfP"><i id="xfP"></i></div></div><button class="pbtn" id="xfH" style="width:100%;margin-top:10px;padding:14px;font-size:17px;touch-action:none">🎣 กดค้างเพื่อดึง</button>`;
  const Z=B.querySelector('#xfZ'),Fi=B.querySelector('#xfF'),Pg=B.querySelector('#xfP'),Hb=B.querySelector('#xfH');Z.style.height=(zh*100)+'%';
  const on=e=>{e.preventDefault();hold=1},off=()=>{hold=0};Hb.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(k=>Hb.addEventListener(k,off));
  let tgt=.5,tt=0;
  const lp=t=>{if(!api.live())return;const dt=Math.min(40,t-last)/16;last=t;
   v+=(hold?.0042:-.0036)*dt;v*=.92;y=cl(y+v*dt,0,1-zh);if(y<=0||y>=1-zh)v*=-.3;
   tt-=dt;if(tt<=0){tgt=Math.random();tt=R(25,70)/(api.ez||1)}fv+=(tgt-fy)*.0028*dt;fv*=.9;fy=cl(fy+fv*dt,0,1);
   const inz=fy>=y&&fy<=y+zh;prog=cl(prog+(inz?.0042:-.0032)*dt*(api.ez||1),0,1);
   Z.style.bottom=(y*100)+'%';Fi.style.bottom=`calc(${fy*100}% - 12px)`;Pg.style.height=(prog*100)+'%';Z.classList.toggle('in',inz);
   if(prog>=1){vb(60);api.end(1);return}if(prog<=0){vb([60,40,60]);api.end(.2);return}raf=requestAnimationFrame(lp)};raf=requestAnimationFrame(lp);
  api.o.inst=I;return Object.assign(I,{sc:()=>prog>=1?1:prog*.6,stop:()=>cancelAnimationFrame(raf)})}};
// ---------- 🍳 ทำอาหารตามออเดอร์ ----------
const MENU={mw:[['🍗','ข้าวมันไก่',['🍚','🍗','🥒','🌶️']],['🍜','ก๋วยเตี๋ยว',['🍜','🥩','🥬','🌶️']],['🥗','ส้มตำ',['🥭','🍅','🌶️','🥜']],['🍳','กะเพราไข่ดาว',['🍚','🌿','🥩','🍳']],['🍤','ต้มยำกุ้ง',['🍤','🌿','🍋','🌶️']]],
 murim:[['🥟','เกี๊ยวน้ำ',['🥟','🥬','🧄','🍶']],['🍜','บะหมี่เนื้อ',['🍜','🥩','🧄','🌶️']],['🍲','ซุปไก่ตุ๋น',['🍗','🍄','🧄','🍶']],['🥮','ซาลาเปา',['🥮','🥩','🍄','🧄']]],
 fan:[['🥧','พายเนื้อ',['🥧','🥩','🧅','🧈']],['🍲','สตูว์นักผจญภัย',['🥩','🥔','🧅','🍷']],['🍞','ขนมปังน้ำผึ้ง',['🍞','🍯','🧈','🥛']],['🍄','ซุปเห็ดป่า',['🍄','🧅','🥛','🧈']]]};
G.xCook={n:'ทำอาหารตามออเดอร์',ic:'🍳',mt:'พ่อครัวมือไว',how:'ดูออเดอร์แล้วแตะวัตถุดิบตามลำดับที่เขียนไว้ · ผิดลำดับเสียออเดอร์นั้น · ทำให้ได้มากที่สุดภายในเวลา',t:35,
 rw:(x,I)=>{const n=(I&&I.ok)|0;return n?rwS(eff({mp:Math.min(.3,n*.05),cha:n>=5?1:0}))||`เสิร์ฟได้ ${n} จาน`:'ลูกค้าเดินออกจากร้าน'},
 init(B,api){const w=WK(),M=MENU[w==='fan'?'fan':(w==='mw'||w==='fog'||w==='sky')?'mw':'murim'];const I={ok:0,bad:0};let cur=null,step=0;
  const ingr=[...new Set(M.flatMap(m=>m[2]))];
  B.innerHTML=`<div class="xkW"><div class="xkO" id="xkO"></div><div class="xkS" id="xkS"></div><div class="xkG" id="xkG">${ingr.map(g=>`<button class="gbtn" data-g="${g}">${g}</button>`).join('')}</div><div class="tag2" style="text-align:center" id="xkN">เสิร์ฟแล้ว 0 จาน</div></div>`;
  const O=B.querySelector('#xkO'),St=B.querySelector('#xkS'),Nn=B.querySelector('#xkN');
  const next=()=>{cur=pk(M);step=0;O.innerHTML=`<b>${cur[0]} ${cur[1]}</b><div>${cur[2].map((g,i)=>`<span class="xkI" data-i="${i}">${g}</span>`).join('<i>›</i>')}</div>`;St.textContent=''};
  B.querySelectorAll('#xkG button').forEach(b=>b.onclick=()=>{if(!api.live()||!cur)return;const g=b.dataset.g;
   if(g===cur[2][step]){const s=O.querySelector(`.xkI[data-i="${step}"]`);if(s)s.classList.add('ok');step++;vb(12);if(step>=cur[2].length){I.ok++;Nn.textContent=`เสิร์ฟแล้ว ${I.ok} จาน`;St.innerHTML='<b style="color:#7d7">✅ เสิร์ฟ!</b>';if(I.ok>=7){api.end(1);return}setTimeout(()=>api.live()&&next(),350)}}
   else{I.bad++;vb([50,30,50]);St.innerHTML='<b style="color:#f77">❌ ผิดลำดับ ทิ้งจานนี้</b>';setTimeout(()=>api.live()&&next(),500)}});
  next();api.o.inst=I;return Object.assign(I,{sc:()=>cl(I.ok/6,0,1),stop(){}})}};
// ---------- ⚫ หมากห้าเม็ด ----------
const GN=9;
function gWin(b,i,p){const x=i%GN,y=Math.floor(i/GN);for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){let n=1;for(const s of[1,-1]){let cx=x+dx*s,cy=y+dy*s;while(cx>=0&&cy>=0&&cx<GN&&cy<GN&&b[cy*GN+cx]===p){n++;cx+=dx*s;cy+=dy*s}}if(n>=5)return true}return false}
function gScore(b,i,p){const x=i%GN,y=Math.floor(i/GN);let sc=0;for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){let n=1,open=0;for(const s of[1,-1]){let cx=x+dx*s,cy=y+dy*s;while(cx>=0&&cy>=0&&cx<GN&&cy<GN&&b[cy*GN+cx]===p){n++;cx+=dx*s;cy+=dy*s}if(cx>=0&&cy>=0&&cx<GN&&cy<GN&&!b[cy*GN+cx])open++}sc+=n>=5?1e6:Math.pow(10,n)*(open||.1)}return sc}
function gAI(b,lv){let best=-1,bs=-1;for(let i=0;i<GN*GN;i++){if(b[i])continue;const near=[-1,0,1].some(dy=>[-1,0,1].some(dx=>{const x=i%GN+dx,y=Math.floor(i/GN)+dy;return x>=0&&y>=0&&x<GN&&y<GN&&b[y*GN+x]}));if(!near)continue;
  const s=gScore(b,i,2)*1.05+gScore(b,i,1)*lv+Math.random()*30;if(s>bs){bs=s;best=i}}return best<0?40:best}
G.xGmk={n:'หมากห้าเม็ดกับอาจารย์',ic:'⚫',mt:'จอมหมากห้าเม็ด',how:'ผลัดกันวางหมากบนกระดาน 9×9 · ใครเรียงได้ 5 เม็ดติดกันก่อน (แนวนอน ตั้ง หรือทแยง) ชนะ · คุณเดินก่อน (หมากดำ)',t:90,
 rw:(x,I)=>{const r=I&&I.res;return r==='w'?(rwS(eff({int:3,fame:4}))||'ชนะอาจารย์'):r==='d'?(rwS(eff({int:1}))||'เสมอ'):(rwS(eff({int:1}))||'แพ้ แต่ได้บทเรียน')},
 init(B,api){const I={res:''};const b=Array(GN*GN).fill(0);let busy=0;const lv=.85/Math.sqrt(api.ez||1);
  B.innerHTML=`<div class="tag2" id="xgH" style="text-align:center;margin-bottom:6px">ตาคุณ (⚫)</div><div class="xgB" id="xgB">${b.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div>`;
  const cells=[...B.querySelectorAll('#xgB i')],Hh=B.querySelector('#xgH');
  const put=(i,p)=>{b[i]=p;cells[i].className=p===1?'k':'w';cells[i].classList.add('last');cells.forEach((c,j)=>{if(j!==i)c.classList.remove('last')})};
  const end=r=>{I.res=r;Hh.innerHTML=r==='w'?'<b style="color:#7d7">🏆 คุณชนะ!</b>':r==='l'?'<b style="color:#f77">อาจารย์ชนะ</b>':'เสมอ';setTimeout(()=>api.live()&&api.end(r==='w'?1:r==='d'?.55:.15),900)};
  cells.forEach((c,i)=>c.onclick=()=>{if(!api.live()||busy||b[i]||I.res)return;put(i,1);vb(10);if(gWin(b,i,1))return end('w');if(!b.includes(0))return end('d');busy=1;Hh.textContent='อาจารย์กำลังคิด…';
   setTimeout(()=>{if(!api.live())return;const j=gAI(b,lv);put(j,2);busy=0;if(gWin(b,j,2))return end('l');if(!b.includes(0))return end('d');Hh.textContent='ตาคุณ (⚫)'},380)});
  api.o.inst=I;return Object.assign(I,{sc:()=>I.res==='w'?1:I.res==='d'?.55:.15,stop(){}})}};
// ---------- เกิดเองระหว่างชีวิต (ปีละไม่เกินครั้ง) ----------
const OFF={
 xPok:{w:['murim','xian','god','loop','mw','fan','sky','soul'],t:{mw:['🃏 วงป๊อกเด้งงานศพ','คืนสวดอภิธรรมคืนที่สาม ญาติตั้งวงป๊อกเด้งกันหลังศาลา มีที่ว่างพอดีหนึ่งที่'],fan:['🃏 วงไพ่ในโรงเตี๊ยม','นักผจญภัยสามคนชวนเล่นไพ่แต้มแบบทางใต้ "เดิมพันนิดหน่อยพอให้มีลุ้น"'],_:['🃏 วงไพ่หลังโรงเตี๊ยม','เจ้ามือหน้าตาเจ้าเล่ห์ยิ้มให้ "สามตาจบ เสียเท่าไหร่ก็ถือว่าซื้อประสบการณ์"']}},
 xFish:{w:['murim','xian','god','loop','mw','fan','fog','sky','soul','beast'],t:{mw:['🎣 ตกปลาที่บ่อตกปลา','วันหยุดยาว เพื่อนชวนไปบ่อตกปลาชานเมือง ค่าคันละร้อยห้าสิบ'],beast:['🎣 ลำธารฤดูปลาขึ้น','ปลาตัวโตว่ายทวนน้ำขึ้นมาเต็มลำธาร ท้องคุณร้องดังกว่าเสียงน้ำ'],_:['🎣 ริมแม่น้ำยามเย็น','น้ำนิ่ง ลมเย็น มีคันเบ็ดเก่าพิงต้นหลิวอยู่คันหนึ่ง']}},
 xCook:{w:['mw','murim','fan','loop'],t:{mw:['🍳 ร้านตามสั่งขาดคน','ร้านอาหารตามสั่งหน้าปากซอยคนล้นร้าน เจ้าของตะโกนถามว่าใครทำกับข้าวเป็นบ้าง'],fan:['🍳 ครัวโรงเตี๊ยมวุ่นวาย','พ่อครัวประจำโรงเตี๊ยมป่วย คืนนี้มีขบวนอัศวินจองโต๊ะไว้ยี่สิบที่'],_:['🍳 ครัวโรงเตี๊ยมวุ่นวาย','พ่อครัวประจำโรงเตี๊ยมเมาหลับ แขกเต็มทุกโต๊ะ เถ้าแก่ยื่นตะหลิวให้คุณ']}},
 xGmk:{w:['murim','xian','god','loop','soul','mw'],t:{mw:['⚫ ลุงเซียนหมากที่ร้านกาแฟ','ลุงประจำร้านกาแฟวางกระดานหมากห้าเม็ด "ชนะลุงได้ กาแฟแก้วนี้ลุงเลี้ยง"'],_:['⚫ อาจารย์ใต้ต้นสน','ชายชราผมขาวนั่งรออยู่หน้ากระดานหมาก "ชนะข้าได้ ข้าจะบอกเคล็ดวิชาให้หนึ่งข้อ"']}}};
let lastY=-1;
H.on('year','mgx',S=>{try{if(!S||!S.alive||S.age<12)return;if(lastY===S.age)return;lastY=S.age;if(typeof auto!=='undefined'&&auto)return;
 const w=WK();if(!w)return;if(Math.random()>.07)return;const L=Object.keys(OFF).filter(k=>OFF[k].w.includes(w));if(!L.length)return;
 const id=pk(L),o=OFF[id],tt=o.t[w]||o.t._;
 setTimeout(()=>{try{if(!S||!S.alive||choice._cur||(typeof modalOpen!=='undefined'&&modalOpen))return;
  choice(tt[0],tt[1],[{t:`${G[id].ic} ลองเล่น`,s:G[id].n,f(){try{mg2Play(id,{},()=>{})}catch(e){console.error(e)}}},{t:'🚶 ผ่านไป',f(){}}])}catch(e){}},900)}catch(e){}});
window._mgx={ids:Object.keys(OFF),play:id=>{try{mg2Play(id,{},()=>{})}catch(e){console.error(e)}}};
// ---------- CSS (จำกัดในหน้าต่างมินิเกม) ----------
const css=document.createElement('style');css.textContent=`
#modal .xpW{display:flex;flex-direction:column;gap:8px;align-items:center}#modal .xpR{text-align:center}#modal .xpR small{display:block;opacity:.65}#modal .xpR b{display:block;margin-top:3px;font-size:.9em}
#modal .xpR>div{display:flex;gap:6px;justify-content:center;min-height:74px;margin-top:3px}
#modal .xpC{width:50px;height:70px;border-radius:8px;background:#fffdf5;color:#222;border:2px solid #c9a24a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:20px;line-height:1}
#modal .xpC small{font-size:18px}#modal .xpC.r{color:#c4231d}#modal .xpC.bk{background:repeating-linear-gradient(45deg,#7a1f1f,#7a1f1f 6px,#9c2a2a 6px,#9c2a2a 12px);color:#fff}
#modal .xpM{min-height:22px;text-align:center}#modal .xpB{display:flex;gap:8px;width:100%}#modal .xpB button{flex:1;padding:11px}#modal .xpCh{opacity:.85}
#modal .xfW{display:flex;gap:10px;justify-content:center}#modal .xfT{position:relative;width:64px;height:220px;border-radius:12px;background:linear-gradient(#1d4a6e,#0b2236);overflow:hidden;border:2px solid #345}
#modal .xfZ{position:absolute;left:3px;right:3px;border-radius:8px;background:#5ad46a55;border:2px solid #5ad46a}#modal .xfZ.in{background:#5ad46a99}
#modal .xfF{position:absolute;left:50%;transform:translateX(-50%);font-size:24px;line-height:24px}
#modal .xfP{width:14px;height:220px;border-radius:8px;background:rgba(255,255,255,.08);position:relative;overflow:hidden;display:flex;align-items:flex-end}#modal .xfP i{display:block;width:100%;height:30%;background:linear-gradient(#ffe28a,#e8a84a);border-radius:8px}
#modal .xkW{display:flex;flex-direction:column;gap:8px}#modal .xkO{background:rgba(255,255,255,.06);border-radius:10px;padding:8px;text-align:center}#modal .xkO b{display:block;margin-bottom:4px}
#modal .xkO div{font-size:24px;display:flex;justify-content:center;align-items:center;gap:4px}#modal .xkO i{font-style:normal;opacity:.4;font-size:16px}#modal .xkI.ok{opacity:.3;filter:grayscale(1)}
#modal .xkS{min-height:20px;text-align:center}#modal .xkG{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#modal .xkG button{font-size:24px;padding:8px 0;min-height:0}
#modal .xgB{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:3px;background:#b08040;padding:5px;border-radius:8px;width:100%;max-width:330px;margin:0 auto;box-sizing:border-box}
#modal .xgB i{display:block;border-radius:50%;background:#d9b06c;aspect-ratio:1/1;cursor:pointer;touch-action:manipulation}#modal .xgB i.k{background:radial-gradient(circle at 35% 30%,#666,#111)}
#modal .xgB i.w{background:radial-gradient(circle at 35% 30%,#fff,#bbb)}#modal .xgB i.last{box-shadow:0 0 0 2px #e33}`;document.head.appendChild(css);
try{wReady('mgx')}catch(e){}
})()}catch(e){console.error('mgx.js',e)}
