// ============================================================
// 🩸 rz.js — ชีวิตดิบขึ้น เลือกได้มากขึ้น (BLOCK 372 · H ล้วน · ทุกโลกที่เป็นคน)
//  🎮 มินิเกมใหม่ 5 แบบ (ลง window._mg2G): rzCare ประคองแม่ทั้งคืน · rzUrge อดใจ · rzMap จำลายแทง · rzPack คัดของทิ้งจากยาน · rzRiver ข้ามแม่น้ำ
//     ใช้จากเหตุการณ์ข้อมูลด้วย fx:'rzmg' + rz:{id,th,win,lose,wl,ll,nw:[ภาคต่อถ้าผ่าน,ต่ำ,สูง],nl:[ภาคต่อถ้าพลาด],set,setl}
//  🔁 เสียงสะท้อน: ตัวเลือกใจดี/ใจร้ายที่เลือกไว้ (ทุกเหตุการณ์) กลับมาอีก 6–25 ปีให้หลัง และอ้างถึงเรื่องเดิม (S._rzM · S._rzE)
//  🧰 ตัวเลือกจากสิ่งที่ฝึกมา: เคยเลือกทางรักษา/เจรจา/แอบบ่อย → เรื่องที่เข้ากันมีข้อพิเศษ (S._rzK)
//  🤝 ต่อรองหาทางกลาง: สำเร็จ = ได้ข้อกลาง + โบนัส · พลาด = เสียหน้าแล้วเลือกใหม่
//  🔍 ถามคนแถวนั้นก่อน: เสียเงินนิดหน่อย แล้วเห็นลางของแต่ละข้อ (ข้อมูลจริงจาก evd: โอกาสสำเร็จ)
//  ⏳ เรื่องฉุกเฉินจับเวลา: ลังเลเกินเวลา = "ลังเลจนสายไป" (ปิดได้ในแถบ · LS murim_rzTm)
//  🧬 นิสัยติดตัว: เลือกแนวเดิมบ่อยจนติดนิสัย (บ้าบิ่น/ระวังตัว/ใจบุญ/ใจดำ) · ข้อที่สวนนิสัยติดป้ายฝืน (S._rzH · S._rzT)
//  🔗 สายใยชีวิต: ตอนจบรวมเรื่องที่ย้อนกลับมาหา (LS murim_rzThr)
// ============================================================
(function(){if(window._rz)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const Rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const by=id=>document.getElementById(id),es=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const eff=e=>T_(()=>window._story&&_story.eff?_story.eff(e):'')||'';
const sfx2=k=>T_(()=>sfx(k));
const W=()=>T_(()=>window._story&&_story.W?_story.W():'murim')||'murim';
const HUMAN=()=>W()!=='beast';
const msg=t=>{const m=by('rzM');if(m)m.innerHTML=t};

// =================================================================== 🎮 มินิเกม
const G={
 rzCare:{n:'ประคองแม่ทั้งคืน',ic:'🫶',mt:'ลูกกตัญญู',t:22,how:'ความต้องการของแม่โผล่ทีละอย่าง แตะให้ทันก่อนวงหมด · 🚪 แม่เดินไปที่ประตู = ด่วนที่สุด',
  init(B,api){const N=12;let done=0,miss=0,k=0,live=[],tm=0;
   const NEED=[['💧','น้ำ'],['🚽','ห้องน้ำ'],['💊','ยา'],['🛏️','ผ้าห่ม'],['😢','ปลอบ'],['🍚','ข้าว'],['🚪','ประตู!']];
   B.innerHTML=`<div id="rzM" style="text-align:center;font-weight:700;margin-bottom:6px">${L('ตีหนึ่ง… แม่ยังไม่หลับ','1 a.m.… Mother is still awake')}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${Array.from({length:9},(_,i)=>`<button class="rzX rzCc" data-i="${i}" style="height:64px;font-size:28px;position:relative"></button>`).join('')}</div>`;
   const cs=[...B.querySelectorAll('.rzCc')];
   const spawn=()=>{if(!api.live())return;if(k>=N){if(!live.length)api.end(Math.max(0,(done-miss*.5)/N));else tm=setTimeout(spawn,300);return}
    const free=cs.map((c,i)=>i).filter(i=>!live.some(l=>l.i===i));if(!free.length){tm=setTimeout(spawn,300);return}
    const i=pk(free),urg=Math.random()<.18,n=urg?NEED[6]:pk(NEED.slice(0,6)),ttl=Math.round((urg?1500:2600)*api.ez),l={i,urg,t0:Date.now(),ttl};live.push(l);k++;
    const c=cs[i];c.innerHTML=`${n[0]}<small style="position:absolute;left:0;right:0;bottom:2px;font-size:10px;opacity:.8">${L(n[1],'')}</small>`;c.style.background=urg?'#5a1a1a':'#2b3040';
    l.to=setTimeout(()=>{if(!api.live())return;const j=live.indexOf(l);if(j<0)return;live.splice(j,1);miss+=urg?2:1;c.innerHTML='💔';c.style.background='#3a1a1a';sfx2('miss');msg(urg?L('แม่เปิดประตูออกไปแล้ว!','Mother walked out the door!'):L('ไม่ทัน… แม่ร้องเรียกคนที่ไม่อยู่แล้ว','Too late… she calls for someone who is gone'));setTimeout(()=>{if(!live.some(x=>x.i===i)){c.innerHTML='';c.style.background=''}},500)},ttl);
    tm=setTimeout(spawn,Math.round(Rn(650,1150)*api.ez))};
   cs.forEach(c=>c.onclick=()=>{if(!api.live())return;const i=+c.dataset.i,l=live.find(x=>x.i===i);if(!l)return;clearTimeout(l.to);live.splice(live.indexOf(l),1);done++;sfx2('hit');c.innerHTML='🤍';c.style.background='#2a4a3a';msg(pk(L(['แม่จับมือคุณไว้','แม่หลับตาลงนิดหนึ่ง','"ขอบใจนะ… หนู"'],['She holds your hand','She closes her eyes a little','"Thank you… dear"'])));setTimeout(()=>{if(!live.some(x=>x.i===i)){c.innerHTML='';c.style.background=''}},400)});
   tm=setTimeout(spawn,500);return{sc:()=>Math.max(0,(done-miss*.5)/N),stop(){clearTimeout(tm);live.forEach(l=>clearTimeout(l.to))}}}},
 rzUrge:{n:'อดใจ',ic:'✊',mt:'คนที่ไม่แตะแก้วนั้น',t:20,how:'แตะสิ่งที่ช่วยให้ผ่านคืนนี้ไปได้ 🚰📞🏃🍵 · ห้ามแตะเหล้าเด็ดขาด แม้มันจะใหญ่ขึ้นและเรียกชื่อคุณ · พลาด 2 ครั้ง = แพ้',
  init(B,api){const N=10;let got=0,slip=0,tm=0,cur=null;
   const GOOD=[['🚰',L('ดื่มน้ำ','Water')],['📞',L('โทรหาเพื่อน','Call a friend')],['🏃',L('ออกไปวิ่ง','Go for a run')],['🍵',L('ชงชา','Tea')],['📓',L('จดบันทึก','Journal')],['🛁',L('อาบน้ำเย็น','Cold shower')]];
   const BAD=[['🍶',L('แก้วเดียวน่า','Just one')],['🍺',L('ไม่มีใครรู้หรอก','No one will know')],['🥃',L('วันนี้หนักนะ','Today was hard')]];
   B.innerHTML=`<div id="rzM" style="text-align:center;font-weight:700;margin-bottom:6px">${L('คืนที่ 1','Night 1')} · ${L('ผ่านไป','held')} 0/${N}</div><div id="rzU" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div>`;
   const A=by('rzU');
   const nx=()=>{if(!api.live())return;if(got>=N){api.end(Math.max(0,1-slip*.35));return}
    const bad=sh(BAD).slice(0,Rn(1,2)),good=pk(GOOD),items=sh([{g:1,v:good}].concat(bad.map(v=>({g:0,v}))).concat(sh(GOOD).filter(x=>x!==good).slice(0,6-bad.length-1).map(v=>({g:2,v}))));
    // g:1 = ตัวที่ต้องแตะ (กะพริบ) · g:2 = ของเฉยๆ แตะได้ไม่เสียแต่ไม่นับ · g:0 = เหล้า
    A.innerHTML=items.map((x,i)=>`<button class="rzX rzUi" data-i="${i}" style="height:70px;font-size:${x.g===0?34:26}px;${x.g===1?'outline:2px solid #7adf9a':''}">${x.v[0]}<small style="display:block;font-size:10px;opacity:.85">${x.v[1]}</small></button>`).join('');
    cur=items;const bs=[...A.querySelectorAll('.rzUi')];let grow=0;const gi=setInterval(()=>{if(!api.live()||cur!==items){clearInterval(gi);return}grow++;bs.forEach((b,i)=>{if(items[i].g===0)b.style.transform=`scale(${1+Math.min(.35,grow*.05)}) rotate(${grow%2?3:-3}deg)`})},Math.round(260*api.ez));
    bs.forEach((b,i)=>b.onclick=()=>{if(!api.live()||cur!==items)return;const x=items[i];if(x.g===0){slip++;sfx2('miss');clearInterval(gi);msg(L(`🍶 แก้วนั้นเข้าปาก (${slip}/2)`,`🍶 That glass touched your lips (${slip}/2)`));if(slip>=2){api.end(got/N*.4);return}setTimeout(nx,600);cur=null;return}
     if(x.g===1){got++;sfx2('hit');clearInterval(gi);msg(`${L('คืนที่','Night')} ${got+1} · ${L('ผ่านไป','held')} ${got}/${N}`);cur=null;setTimeout(nx,300)}else{b.style.opacity=.4}});
    clearTimeout(tm);tm=setTimeout(()=>{if(cur===items&&api.live()){clearInterval(gi);msg(L('ลังเลนานไป… มือเอื้อมไปที่ขวดเอง','You hesitated… your hand reaches for the bottle'));slip++;sfx2('miss');if(slip>=2){api.end(got/N*.4);return}cur=null;setTimeout(nx,600)}},Math.round(2600*api.ez))};
   setTimeout(nx,300);return{sc:()=>Math.max(0,got/N-slip*.35),stop(){clearTimeout(tm)}}}},
 rzMap:{n:'จำลายแทง',ic:'🗺️',mt:'คนที่จำทางได้แม่นที่สุด',t:22,how:'ชายตาบอดเล่าจุดสังเกตทีละจุด จำลำดับให้ได้ แล้วแตะตามลำดับ',
  init(B,api){const POOL=[['🌳','ต้นไม้คู่','Twin trees'],['🗿','หินหน้าคน','Face rock'],['〰️','ลำธารคด','Winding creek'],['🕳️','ถ้ำเตี้ย','Low cave'],['🦴','กองกระดูก','Bone pile'],['⛩️','ศาลร้าง','Ruined shrine'],['🌉','สะพานขาด','Broken bridge'],['🪵','ขอนไม้ล้ม','Fallen log'],['🌸','ต้นท้อแดง','Red peach tree']];
   const n=api.ez>1.25?4:api.ez>1.05?5:6,seq=sh(POOL).slice(0,n);let k=0,show=1;
   B.innerHTML=`<div id="rzM" style="text-align:center;font-weight:700;min-height:44px;font-size:17px">${L('"ฟังให้ดี ข้าจะพูดครั้งเดียว"','"Listen. I will say it once."')}</div><div id="rzMs" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px"></div><div id="rzMp" style="text-align:center;margin-top:6px;font-size:22px;min-height:28px"></div>`;
   seq.forEach((p,i)=>setTimeout(()=>{if(api.live())msg(`${i+1}. ${p[0]} ${L(p[1],p[2])}`)},700+i*Math.round(1100*Math.min(1.4,api.ez))));
   setTimeout(()=>{if(!api.live())return;show=0;msg(L('แตะตามลำดับที่เขาเล่า','Tap them in the order he told you'));
    by('rzMs').innerHTML=sh(POOL).map(p=>`<button class="rzX rzMb" data-k="${p[0]}" style="height:58px;font-size:24px">${p[0]}<small style="display:block;font-size:10px">${L(p[1],p[2])}</small></button>`).join('');
    [...B.querySelectorAll('.rzMb')].forEach(b=>b.onclick=()=>{if(show||!api.live())return;if(b.dataset.k===seq[k][0]){k++;sfx2('hit');b.disabled=true;b.style.opacity=.45;by('rzMp').textContent=seq.slice(0,k).map(x=>x[0]).join(' → ');if(k>=seq.length){msg(L('✅ ใต้หินนั้นมีบางอย่าง','✅ Something lies under that rock'));api.end(1)}}else{sfx2('miss');msg(L('✕ ไม่ใช่ทางนี้… ป่ากลืนคุณไปแล้ว','✕ Wrong turn… the forest swallows you'));api.end(k/seq.length)}})},900+n*Math.round(1100*Math.min(1.4,api.ez)));
   return{sc:()=>k/seq.length}}},
 rzPack:{n:'คัดของทิ้งจากยาน',ic:'📦',mt:'คนที่ตัดใจได้',t:24,how:'ยานต้องเบาลงจนน้ำหนักไม่เกินเส้นแดง · แตะของเพื่อทิ้ง/เก็บคืน · ⚙️ = ของจำเป็น ทิ้งแล้วไม่รอด · แล้วกด "ปล่อยออกนอกยาน"',
  init(B,api){const IT=[['🫁','ถังออกซิเจน','Oxygen tank',30,1],['⚙️','ชุดซ่อมเครื่อง','Repair kit',22,1],['🧯','ถังดับเพลิง','Extinguisher',12,0],['🥫','อาหารกระป๋อง','Canned food',14,0],['💰','ทองคำของพ่อค้า','Merchant gold',26,0],['🎻','ไวโอลินของคุณยาย','Grandma\'s violin',9,0],['📚','ตำราเรียนเด็ก','Kids\' books',8,0],['🛏️','เตียงพับ','Cots',16,0],['🧸','กล่องของเล่น','Toy box',7,0],['🪴','ต้นไม้จากบ้านเกิด','Plant from home',6,0],['🛰️','ชิ้นส่วนดาวเทียม','Satellite part',20,0],['🧪','ตัวอย่างวิจัย','Research samples',11,0]];
   const it=sh(IT).slice(0,10);if(!it.some(x=>x[4]))it[0]=IT[0];if(!it.some(x=>x[0]==='⚙️'))it[1]=IT[1];
   const tot=it.reduce((a,x)=>a+x[3],0),lim=Math.round(tot*.48);const drop=new Set();
   B.innerHTML=`<div id="rzM" style="text-align:center;font-weight:700;margin-bottom:4px"></div><div style="height:12px;border-radius:6px;background:#222;position:relative;overflow:hidden;margin-bottom:6px"><div id="rzPb" style="height:100%;background:#d55;width:100%"></div><div style="position:absolute;top:0;bottom:0;width:2px;background:#fff;left:${Math.round(lim/tot*100)}%"></div></div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px">${it.map((x,i)=>`<button class="rzX rzPi" data-i="${i}" style="padding:7px 4px;font-size:13px;text-align:left">${x[0]} ${L(x[1],x[2])} <b style="float:right;opacity:.7">${x[3]}</b></button>`).join('')}</div><button class="pbtn" id="rzPgo" style="width:100%;margin-top:8px;padding:11px">🚀 ${L('ปล่อยออกนอกยาน','Jettison')}</button>`;
   const up=()=>{const w=it.reduce((a,x,i)=>a+(drop.has(i)?0:x[3]),0);const pb=by('rzPb');if(pb){pb.style.width=Math.round(w/tot*100)+'%';pb.style.background=w<=lim?'#5c9':'#d55'}msg(`${L('น้ำหนัก','Weight')} ${w} / ${lim}`);return w};
   [...B.querySelectorAll('.rzPi')].forEach(b=>b.onclick=()=>{if(!api.live())return;const i=+b.dataset.i;if(drop.has(i)){drop.delete(i);b.style.opacity='';b.style.textDecoration=''}else{drop.add(i);b.style.opacity=.45;b.style.textDecoration='line-through'}sfx2('hit');up()});
   const fin=()=>{const w=up(),dead=it.some((x,i)=>x[4]&&drop.has(i));let sc=w<=lim?1:Math.max(0,1-(w-lim)/lim*2);if(dead)sc=Math.min(sc,.2);const sent=it.filter((x,i)=>drop.has(i)&&/🎻|🧸|🪴|📚/.test(x[0]));
    msg(dead?L('💀 คุณทิ้งของที่ทุกคนต้องใช้หายใจ','💀 You threw out what everyone needed to breathe'):w<=lim?(sent.length?L(`✅ เบาพอแล้ว… ${sent.map(x=>x[0]).join('')} ลอยหายไปในความมืด`,`✅ Light enough… ${sent.map(x=>x[0]).join('')} drift into the dark`):L('✅ เบาพอแล้ว','✅ Light enough')):L('⚠️ ยังหนักเกินไป','⚠️ Still too heavy'));api.end(sc)};
   by('rzPgo').onclick=()=>{if(api.live())fin()};up();return{sc:()=>{const w=it.reduce((a,x,i)=>a+(drop.has(i)?0:x[3]),0);return w<=lim&&!it.some((x,i)=>x[4]&&drop.has(i))?1:0}}}},
 rzRiver:{n:'ข้ามแม่น้ำ',ic:'🌊',mt:'ผู้นำฝูง',t:20,how:'จระเข้ลอยข้ามทางทีละสาย · กด "กระโดด" ตอนช่องหน้าคุณว่าง · 5 สาย',
  init(B,api){const N=5;let k=0,x=0,d=1,tm=0,on=0,hurt=0;
   B.innerHTML=`<div id="rzM" style="text-align:center;font-weight:700">${L('สายน้ำที่','Channel')} 1/${N}</div><div id="rzR" style="position:relative;height:120px;margin:8px 0;border-radius:12px;background:linear-gradient(#1a3a5a,#0d2238);overflow:hidden"><div style="position:absolute;left:50%;top:0;bottom:0;width:54px;margin-left:-27px;border-left:2px dashed #fff6;border-right:2px dashed #fff6"></div><div id="rzC" style="position:absolute;top:38px;font-size:40px;transition:none">🐊</div><div id="rzMe" style="position:absolute;left:50%;bottom:4px;margin-left:-16px;font-size:30px">🦬</div></div><button class="pbtn" id="rzJ" style="width:100%;padding:12px">🦬 ${L('กระโดด','Leap')}</button>`;
   const C=by('rzC'),R=by('rzR');
   const go=()=>{if(!api.live())return;if(k>=N){api.end(Math.max(0,(N-hurt)/N));return}on=1;x=Math.random()<.5?-60:(R.clientWidth||300)+10;d=x<0?1:-1;msg(`${L('สายน้ำที่','Channel')} ${k+1}/${N}`);step()};
   const step=()=>{if(!api.live()||!on)return;x+=d*(2.2+k*.55)/Math.max(.8,api.ez);C.style.left=x+'px';const w=R.clientWidth||300;if(x>w+60||x<-80){x=d>0?-60:w+10}tm=setTimeout(step,16)};
   by('rzJ').onclick=()=>{if(!on||!api.live())return;on=0;clearTimeout(tm);const w=R.clientWidth||300,c=x+24,mid=w/2;const hit=Math.abs(c-mid)<46;if(hit){hurt++;sfx2('miss');msg(L('🩸 ขากรรไกรงับโดน!','🩸 Jaws snap shut on you!'))}else{sfx2('hit');msg(L('💦 พ้นแล้ว','💦 Clear'))}k++;if(hurt>=3){api.end(.2);return}setTimeout(go,550)};
   setTimeout(go,400);return{sc:()=>Math.max(0,(k-hurt)/N),stop(){clearTimeout(tm)}}}}
};
function reg(){const R=window._mg2G;if(!R)return false;for(const k in G)if(!R[k])R[k]=G[k];return true}
if(!reg()){let n=0;const iv=setInterval(()=>{if(reg()||++n>40)clearInterval(iv)},500)}
// fx:'rzmg' — มินิเกมที่ผลพาไปคนละภาคต่อ
function qNext(n,ctx){if(!n)return;const[id,a,b]=n;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id,at:(S.age|0)+Rn(a||0,b||a||1),ctx:{npc:ctx&&ctx.npc,pa:S.age|0,r0:ctx&&ctx.r0}})}
function runMg(ctx,o){const m=o&&o.rz;if(!m)return;const me=T_(()=>S);
 const tx=s=>String(s||'').replace(/\{npc\}/g,(ctx&&ctx.npc)||L('เขา','them'));
 const res=(sc,skip)=>{if(T_(()=>S)!==me||!S||!S.alive)return;const ok=!skip&&sc>=(m.th||.6);const r=eff(ok?m.win:m.lose);
  T_(()=>{S.edf=S.edf||{};const st=ok?m.set:m.setl;if(st)String(st).split(',').forEach(k=>S.edf[k.trim()]=1)});
  T_(()=>log(`${G[m.id]?G[m.id].ic+' ':''}${tx(ok?m.wl:m.ll)||(ok?L('สำเร็จ','Success'):L('ไม่สำเร็จ','Failed'))}${r}`,ok?'epic':''));qNext(ok?m.nw:m.nl,ctx)};
 setTimeout(()=>{try{if(window._mg2H&&(window._mg2G||{})[m.id])_mg2H.play(m.id,{title:m.title,sub:m.sub},res);else res(Math.random(),0)}catch(e){console.error('rzmg',e);res(.5,0)}},450)}
(window._evfx=window._evfx||{}).rzmg=(ctx,o)=>runMg(ctx,o);

// =================================================================== 🧠 อ่านความหมายของตัวเลือก
const RX={kind:/ช่วย|แบ่ง|ยกโทษ|ให้อภัย|ปล่อยไป|ปล่อยเขา|ปล่อยมัน|รักษา|ปกป้อง|เลี้ยงดู|กอด|ขอโทษ|ไว้ชีวิต|บริจาค|แจก|รับเลี้ยง|อุ้ม|ปลอบ|save|help|share|forgive|spare|heal|protect|donate/i,
 cruel:/ฆ่า|ปล้น|ขโมย|ทิ้งเขา|ทิ้งมัน|หักหลัง|ทรมาน|ข่มขู่|โกง|เหยียบ|ทำร้าย|แย่ง|ลอบสังหาร|รีดไถ|ใส่ร้าย|ฟันทิ้ง|kill|rob|steal|betray|torture|threaten|cheat|extort/i,
 risk:/บุก|สู้|ท้า|เสี่ยง|ลุย|กระโดด|ฝ่า|ทุ่ม|ดวล|เดิมพัน|ฝืน|พุ่ง|ตะลุย|attack|fight|charge|risk|gamble|duel|leap/i,
 safe:/หนี|ถอย|ปฏิเสธ|รอดู|เงียบ|หลบ|เลี่ยง|ไม่ยุ่ง|ปล่อยผ่าน|ระวัง|อยู่เฉย|flee|retreat|refuse|wait|avoid|ignore|hide/i};
const SK={med:/รักษา|หมอ|ยา|สมุนไพร|ทำแผล|พยาบาล|ปฐมพยาบาล|heal|medic|herb|bandage/i,talk:/เจรจา|ต่อรอง|โน้มน้าว|พูดคุย|ขอร้อง|อธิบาย|ไกล่เกลี่ย|negotiat|persuad|talk|plead/i,sneak:/แอบ|ซ่อน|ลอบ|ย่อง|สืบ|ปลอมตัว|ดักฟัง|sneak|hide|spy|disguise|eavesdrop/i};
const kindOf=t=>{t=strip(t);for(const k of['cruel','kind','risk','safe'])if(RX[k].test(t))return k;return''};
const OPP={risk:'safe',safe:'risk',kind:'cruel',cruel:'kind'};
const TRN={risk:['บ้าบิ่น','Reckless'],safe:['ระวังตัว','Cautious'],kind:['ใจบุญ','Kind-hearted'],cruel:['ใจดำ','Cold-blooded']};
const SKIP=/ทัณฑ์|ร้าน|เมนู|ตั้งค่า|กระเป๋า|สมุด|มินิเกม|ตลาด|เลือกโลก|เลือกเส้นทาง|ชะตา\s*\d|ถอดวิญญาณ|Menu|Shop|Settings/i;
const mine=a=>a&&a.opts&&(a.opts._rz||a.opts.some(o=>o&&o._rzx));

// =================================================================== 📝 จดตัวเลือก (เสียงสะท้อน + นิสัย + สิ่งที่ฝึกมา)
function stOK(){return T_(()=>S&&S.alive&&HUMAN())}
H.on('picked','rz',({title,opt,i})=>{if(!stOK()||!opt||opt._rzx)return;const t=strip(title),o=strip(opt.t);if(!t||!o||SKIP.test(t)||/^🔁/.test(t))return;
 const k=kindOf(o);S._rzH=S._rzH||{risk:0,safe:0,kind:0,cruel:0};S._rzK=S._rzK||{med:0,talk:0,sneak:0};
 for(const s in SK)if(SK[s].test(o))S._rzK[s]++;
 // นิสัย: ฝืน/ตาม
 const tr=S._rzT;
 if(k){if(tr&&k===OPP[tr]){S._rzH[tr]=Math.max(0,S._rzH[tr]-2);T_(()=>log(L(`😣 คุณฝืนนิสัย${TRN[tr][0]}ของตัวเอง ใจสั่นไปทั้งวัน`,`😣 You went against your ${TRN[tr][1].toLowerCase()} nature. Your hands shook all day.`)+eff({hp:-1}),''));
   if(S._rzH[tr]<=S._rzH[k]){S._rzT=null;T_(()=>log(L(`🧬 นิสัย${TRN[tr][0]}ที่ติดตัวมานาน… หายไปแล้ว`,`🧬 The ${TRN[tr][1].toLowerCase()} habit you carried for years… is gone`),'sum'))}}
  S._rzH[k]++;
  if(tr&&k===tr&&Math.random()<.15){const b={kind:{karma:2},risk:{pw:.01},safe:{hp:3},cruel:{mp:.03}}[k];T_(()=>log(L(`🧬 ทำตามนิสัย${TRN[k][0]} ร่างกายไม่ลังเลเลย`,`🧬 True to your ${TRN[k][1].toLowerCase()} nature, you didn't hesitate`)+eff(b),'sum'))}
  if(!S._rzT){const h=S._rzH;if(h[k]>=8&&h[k]>=2*Math.max(1,h[OPP[k]])){S._rzT=k;T_(()=>log(L(`🧬 นิสัยติดตัว: <b>${TRN[k][0]}</b> — ทางเลือกที่สวนนิสัยจะยากขึ้น`,`🧬 A habit takes root: <b>${TRN[k][1]}</b> — going against it will be harder`),'epic'))}}}
 // เสียงสะท้อน: จำเฉพาะใจดี/ใจร้าย
 if((k==='kind'||k==='cruel')&&!/^rz_/.test(String(opt._ev||''))&&W()!=='xian'){S._rzM=S._rzM||[];if(S._rzM.length>=24)S._rzM.splice(Math.floor(Math.random()*12),1);S._rzM.push({t:t.slice(0,42),o:o.slice(0,42),a:S.age|0,k})}
});

// =================================================================== 🧰🤝🔍🧬⏳ เพิ่ม/ปรับตัวเลือกก่อนแสดง
const CTX={med:/บาดเจ็บ|ป่วย|เลือด|ไข้|พิษ|ล้ม|แผล|หมดสติ|ไอ|โรค|injur|sick|wound|fever|poison|bleed/i,talk:/ทะเลาะ|ขัดแย้ง|ข่มขู่|โจร|ทวง|ปะทะ|ด่า|เถียง|ไม่พอใจ|ขู่|quarrel|threat|bandit|argue|demand/i,sneak:/ความลับ|ซ่อน|สืบ|ปริศนา|ศัตรู|ตามล่า|หายตัว|secret|hidden|mystery|enemy|hunt/i};
const PREP={med:['🩺','ใช้ความรู้รักษาที่สั่งสมมา','Use the healing you\'ve learned',{hp:8,karma:2},'มือคุณรู้ว่าต้องทำอะไรก่อนที่หัวจะคิดทัน','Your hands knew what to do before your mind caught up'],
 talk:['🗣️','เจรจาด้วยปากที่ฝึกมาทั้งชีวิต','Talk it down, like you always do',{fame:2,cha:1},'คำพูดที่ถูกจังหวะทำให้ทุกคนวางมือลง','The right words at the right moment made everyone lower their hands'],
 sneak:['🥷','ใช้ฝีมือแอบที่ติดตัวมา','Use the stealth you\'ve honed',{mp:.05,int:1},'ไม่มีใครเห็นคุณ จนคุณอยากให้เห็น','No one saw you until you wanted them to']};
const URG=/🔥|🚨|⚠️|💥|ด่วน|ฉุกเฉิน|ไฟไหม้|จู่โจม|ลอบโจมตี|ซุ่มโจมตี|น้ำป่า|แผ่นดินไหว|ถล่ม|ระเบิด|ไล่ล่า|ambush|fire!|explosion|emergency/i;
let lastPrep=-9,lastNeg=-9,lastAsk=-9;
const wrap=(o,lab,s,f)=>Object.assign({},o,{t:lab,s,_rzx:1,f(){const r=o.f&&o.f.apply(this,arguments);T_(f);return r}});
H.filter('choice','rz',a=>{if(!stOK()||!a||!Array.isArray(a.opts)||a.opts.length<2||a.opts.length>6||mine(a))return a;const t=strip(a.title),x=strip(a.text);if(SKIP.test(t))return a;
 if(a.opts.some(o=>!o||typeof o.f!=='function'))return a;
 const opts=a.opts.slice();opts._rz=1;const age=S.age|0,tr=S._rzT;
 // 🧬 ป้ายฝืนนิสัย
 if(tr)opts.forEach((o,i)=>{if(kindOf(o.t)===OPP[tr])opts[i]=Object.assign({},o,{s:(o.s?o.s+' · ':'')+L('😣 ฝืนนิสัย','😣 against your nature')})});
 // 🧰 ตัวเลือกจากสิ่งที่ฝึกมา (ปีละไม่เกิน 1)
 if(age!==lastPrep&&age>=12){const K=S._rzK||{};for(const s of['med','talk','sneak']){if((K[s]|0)>=3&&CTX[s].test(t+' '+x)){const P=PREP[s];
   const base=opts.find(o=>kindOf(o.t)===(s==='talk'?'safe':s==='med'?'kind':'risk'))||opts[0];
   opts.splice(Math.min(opts.length,3),0,wrap(base,`${P[0]} ${L(P[1],P[2])}`,L(`ทำแบบ「${strip(base.t).slice(0,22)}」แต่ดีกว่า`,`Like “${strip(base.t).slice(0,22)}”, but better`),()=>log(`${P[0]} ${L(P[4],P[5])}${eff(P[3])}`,'epic')));lastPrep=age;break}}}
 // 🤝 ต่อรองหาทางกลาง
 const base=opts.filter(o=>!o._rzx);
 if(base.length>=3&&age>=10&&age-lastNeg>=3&&Math.random()<.11){lastNeg=age;const mid=base[Math.floor(base.length/2)],orig=a;
  opts.push({t:L('🤝 ขอต่อรอง หาทางกลาง','🤝 Negotiate a middle path'),s:L('สำเร็จ = ได้ข้อกลางพร้อมโบนัส · พลาด = เสียหน้าแล้วเลือกใหม่','Success = middle option + bonus · Fail = lose face, choose again'),_rzx:1,f(){
   const pc=Math.min(.8,.5+((S.cha|0)+(S.int|0))*.004);
   if(Math.random()<pc){const r=mid.f&&mid.f();T_(()=>log(L(`🤝 คุยกันจนได้ทางกลาง「${strip(mid.t).slice(0,30)}」 ทุกฝ่ายพอรับได้`,`🤝 You talked your way to a middle path: “${strip(mid.t).slice(0,30)}”`)+eff({cha:1,karma:1}),'epic'));return r}
   T_(()=>log(L('🤝 ต่อรองไม่สำเร็จ อีกฝ่ายหัวเราะใส่หน้า','🤝 The negotiation failed. They laughed in your face')+eff({fame:-2}),''));
   const o2=orig.opts.slice();o2._rz=1;setTimeout(()=>T_(()=>{if(S&&S.alive)choice(orig.title,orig.text+`<p class="tag2">${L('😶 ต่อรองไม่ได้ ต้องเลือกจริงๆ แล้ว','😶 No deal. Now you have to choose.')}</p>`,o2)}),400)}})}
 // 🔍 ถามคนแถวนั้นก่อน
 else if(base.length>=2&&age>=10&&age-lastAsk>=2&&Math.random()<.09){lastAsk=age;const orig=a;
  opts.push({t:L('🔍 ถามคนแถวนั้นก่อน','🔍 Ask around first'),s:L('เสียเงินนิดหน่อย แล้วเห็นลางของแต่ละทาง','Costs a little, shows the signs on each path'),_rzx:1,f(){
   const fee=eff({mp:-.03});T_(()=>log(L('🔍 คุณจ่ายค่าน้ำชาให้คนแถวนั้น แล้วฟังเรื่องที่เขาเล่า','🔍 You buy tea for the locals and listen')+fee,''));
   const o2=orig.opts.map(o=>Object.assign({},o,{s:hint(o)}));o2._rz=1;setTimeout(()=>T_(()=>{if(S&&S.alive)choice(orig.title,orig.text,o2)}),400)}})}
 // ⏳ เรื่องฉุกเฉิน
 if(URG.test(t)&&T_(()=>LS.get('murim_rzTm',1))!=0&&!T_(()=>auto))setTimeout(()=>timer(t,0),250);
 return Object.assign({},a,{opts})});
function hint(o){const k=kindOf(o.t);const pc=o._pc;let h=pc!=null?(pc>=.7?L(`ลางดี · โอกาสราว ${Math.round(pc*100)}%`,`Good signs · ~${Math.round(pc*100)}% chance`):pc>=.45?L(`ครึ่งๆ · โอกาสราว ${Math.round(pc*100)}%`,`Coin flip · ~${Math.round(pc*100)}%`):L(`ลางร้าย · โอกาสราว ${Math.round(pc*100)}%`,`Bad omen · ~${Math.round(pc*100)}%`)):'';
 const kk={risk:L('คนแถวนี้ส่ายหัว "เสี่ยงนะ ได้เยอะเสียเยอะ"','Locals shake their heads: "high risk, high reward"'),safe:L('"ปลอดภัย แต่ไม่ได้อะไรมาก"','"Safe, but you won\'t gain much"'),kind:L('"คนดีๆ มักได้คืนในวันหลัง"','"Kindness tends to come back around"'),cruel:L('"ทำแบบนั้น ระวังมีคนจำ"','"Do that and someone will remember"')}[k]||L('ไม่มีใครรู้ว่าทางนี้จะเป็นยังไง','Nobody knows where this leads');
 return'🔍 '+(h?h+' · ':'')+kk}
// ⏳ จับเวลาในหน้าต่าง
function timer(t0,n){const c=T_(()=>choice._cur);const m=by('modal');if(!c||strip(c.title)!==t0||!m||m.dataset.k!=='choice'||!m.querySelector('h3')){if(n<12)setTimeout(()=>timer(t0,n+1),300);return}if(m.querySelector('.rzTm'))return;
 const tot=(S.lives|0)<3?16000:11000;let left=tot,lt=Date.now();const bar=document.createElement('div');bar.className='rzTm';bar.innerHTML=`<i></i><span>${L('⏳ ต้องตัดสินใจเดี๋ยวนี้','⏳ Decide now')}</span><button type="button">${L('ปิดจับเวลา','Turn off timer')}</button>`;
 const h3=m.querySelector('h3');(h3||m.firstChild)&&m.insertBefore(bar,h3||m.firstChild);const fill=bar.querySelector('i');
 bar.querySelector('button').onclick=e=>{e.stopPropagation();T_(()=>LS.set('murim_rzTm',0));clearInterval(iv);bar.remove()};
 const iv=setInterval(()=>{const now=Date.now(),dt=now-lt;lt=now;if(T_(()=>choice._cur)!==c||!bar.isConnected){clearInterval(iv);return}
  const vis=!document.hidden&&T_(()=>by('mask').classList.contains('on'))&&m.dataset.k==='choice';if(!vis)return;left-=dt;const p=Math.max(0,left/tot);
  const w=Math.round(p*100)+'%';if(fill.style.width!==w)fill.style.width=w;if(p<.3&&!bar.classList.contains('rzL'))bar.classList.add('rzL');
  if(left<=0){clearInterval(iv);const i=c.opts.length-1-(c.opts[c.opts.length-1]&&c.opts[c.opts.length-1]._rzx?1:0);T_(()=>log(L('⏳ คุณลังเลจนสายไป เรื่องตัดสินแทนคุณ','⏳ You hesitated too long. The moment chose for you')+eff({hp:-2}),''));// ระบบกันเลือกแทน (_chAllow) ยอมเฉพาะตอนผู้เล่นเปิดจับเวลาไว้เอง
   window._pzForce=1;try{choiceRun(Math.max(0,i))}catch(e){}finally{window._pzForce=0}}},200)}

// =================================================================== 🔁 เสียงสะท้อนจากอดีต
const ECHO={kind:[
 {t:['🔁 คนที่จำคุณได้','🔁 Someone remembers you'],x:['{ago} ปีก่อน ในเรื่อง「{t}」 คุณเลือก「{o}」 วันนี้มีคนยืนรออยู่หน้าบ้าน ในมือมีห่อผ้าหนักๆ "ข้ารอวันนี้มานานแล้ว"','{ago} years ago, in “{t}”, you chose “{o}”. Today someone waits at your door with a heavy bundle. "I\'ve waited a long time for this."'],
  o:[[['🙏 รับไว้','🙏 Accept'],{mp:.3,karma:1},['ข้างในเป็นเงินเก็บทั้งชีวิตของเขา กับจดหมายที่เขียนผิดๆ ถูกๆ ว่า "ขอบคุณ"','Inside: his life savings and a misspelled note saying "thank you"']],[['🙅 ปฏิเสธ ให้เก็บไว้ใช้เอง','🙅 Refuse, tell him to keep it'],{karma:4,cha:1},['เขาร้องไห้ แล้วบอกว่าจะส่งต่อให้คนอื่นแบบที่คุณทำ','He cries, and promises to pass it on the way you did']]]},
 {t:['🔁 ลูกของคนที่คุณเคยช่วย','🔁 The child of someone you saved'],x:['เด็กหนุ่มแปลกหน้าคุกเข่าตรงหน้า "พ่อข้าเล่าเรื่อง「{t}」ทุกคืน เรื่องที่คุณ「{o}」 พ่อตายไปแล้ว ก่อนตายสั่งให้ข้ามารับใช้คุณ"','A young stranger kneels. "My father told the story of “{t}” every night — how you chose “{o}”. He\'s gone now. He told me to serve you."'],
  o:[[['🤝 รับเป็นลูกศิษย์/ผู้ช่วย','🤝 Take him in'],{pw:.03,cha:1},['เขาขยันจนน่ากลัว และหัวเราะเหมือนพ่อของเขาทุกอย่าง','He works frighteningly hard, and laughs exactly like his father']],[['🏠 ส่งเขากลับไปใช้ชีวิตของตัวเอง','🏠 Send him home to live his own life'],{karma:3},['เขาเดินจากไปช้าๆ แล้วหันมาโค้งอีกสามครั้ง','He walks off slowly, turning back to bow three more times']]]},
 {t:['🔁 มาช้าไปหนึ่งวัน','🔁 One day too late'],x:['คุณได้ข่าวว่าคนจากเรื่อง「{t}」 ที่คุณเคย「{o}」 ป่วยหนักและอยากเจอคุณ คุณรีบไป แต่ไปถึงวันหลังงานศพ ญาติยื่นจดหมายที่เขาเขียนค้างไว้ครึ่งแผ่นให้','You hear the person from “{t}” — the one you chose to “{o}” — was dying and asked for you. You arrive the day after the funeral. A relative hands you a half-written letter.'],
  o:[[['📜 อ่านจนจบตรงนั้น','📜 Read it there and then'],{karma:2,hp:-3},['ประโยคสุดท้ายที่เขียนทันคือ "ถ้าวันนั้นไม่มีคุณ ข้าคง…"','The last line he managed was: "If you hadn\'t been there that day, I would…"']],[['🕯️ จุดธูปแล้วเก็บจดหมายไว้อ่านทีหลัง','🕯️ Light incense, keep the letter for later'],{karma:2},['จดหมายอยู่ในกระเป๋าเสื้อคุณจนวันสุดท้าย ไม่เคยถูกเปิด','The letter stayed in your pocket until your last day, unopened']]]}],
 cruel:[
 {t:['🔁 คนที่ไม่เคยลืม','🔁 One who never forgot'],x:['{ago} ปีก่อน ในเรื่อง「{t}」 คุณเลือก「{o}」 คุณลืมไปแล้ว แต่คนที่ยืนขวางทางตรงหน้าคืนนี้ไม่เคยลืม ในมือเขามีมีด','{ago} years ago, in “{t}”, you chose “{o}”. You forgot. The one blocking your path tonight never did. He has a knife.'],
  o:[[['⚔️ สู้','⚔️ Fight'],null,null,.55,{fame:2,karma:-2},{hp:-30},['คุณชนะ เขานอนจมเลือดแล้วหัวเราะ "อย่างน้อยข้าก็ได้ลอง"','You win. Bleeding out, he laughs: "At least I tried."'],['มีดเข้าที่ท้อง คุณรอดมาได้ แต่ทุกครั้งที่ฝนตกแผลนี้จะเตือน','The knife finds your gut. You live, but the scar aches every time it rains']],[['🙇 ขอโทษ ยอมรับทุกอย่าง','🙇 Apologize. Own all of it'],null,null,.45,{karma:8},{hp:-20,karma:3},['มือเขาสั่น แล้วมีดก็หล่นลงพื้น เขานั่งร้องไห้กลางถนน','His hand shakes. The knife drops. He sits in the road and weeps'],['คำขอโทษมาช้าเกินไป','The apology came far too late']]]},
 {t:['🔁 ลูกของคนที่คุณทำร้าย','🔁 The child of someone you wronged'],x:['เด็กสาวคนหนึ่งมาสมัครเป็นคนรับใช้ในบ้านคุณ วันที่สามเธอวางยาพิษในชาม ทุกคนในบ้านรู้ก่อนคุณ เธอคือลูกของคนในเรื่อง「{t}」 ที่คุณเลือก「{o}」','A girl takes a job in your house. On day three she poisons your bowl. Everyone knew before you did: she\'s the child of the one from “{t}”, when you chose “{o}”.'],
  o:[[['⚖️ ส่งให้ทางการ','⚖️ Hand her to the law'],{fame:2,karma:-4},['ทางการพาเธอไป เธอไม่ดิ้นเลยสักนิด','They take her away. She doesn\'t struggle at all']],[['🫴 ปล่อยไป พร้อมเงินก้อนหนึ่ง','🫴 Let her go, with money'],{mp:-.2,karma:6},['เธอปาเงินใส่หน้าคุณ แต่ก็เก็บไปหมด','She throws the money in your face — then picks up every coin']]]},
 {t:['🔁 ข่าวลือเก่าที่ฟื้นคืน','🔁 An old rumor returns'],x:['เรื่องที่คุณเคย「{o}」 ใน「{t}」 ถูกแต่งเป็นเพลงล้อเลียน เด็กๆ ร้องตามตลาด คนที่เคยนับถือคุณเริ่มมองต่างไป','What you did in “{t}” — “{o}” — has become a mocking song. Children sing it in the market. People look at you differently now.'],
  o:[[['📣 ออกมายอมรับต่อหน้าทุกคน','📣 Admit it in public'],{fame:-3,karma:5},['บางคนเดินจากไป บางคนเดินเข้ามาจับมือคุณ','Some walk away. Some come up and shake your hand']],[['💰 จ่ายให้คนแต่งเพลงหยุดร้อง','💰 Pay the songwriter to stop'],{mp:-.15,fame:1},['เพลงหยุด แต่ทุกคนรู้ว่าทำไมมันหยุด','The song stops, and everyone knows why']]]}]};
let echoBusy=0;
H.on('year','rz-echo',()=>{if(!stOK()||W()==='xian')return;const M=S._rzM||[],a=S.age|0;if(!M.length||a-(S._rzY|0)<4||Math.random()>.075)return;
 const c=M.filter(m=>a-m.a>=6&&a-m.a<=40);if(!c.length)return;const m=pk(c);
 setTimeout(()=>{T_(()=>{if(echoBusy||!S||!S.alive||choice._cur||modalOpen)return;echoBusy=1;setTimeout(()=>echoBusy=0,3000);
  S._rzY=a;S._rzM.splice(S._rzM.indexOf(m),1);const E=pk(ECHO[m.k]),ago=a-m.a,sub=s=>s.replace(/\{ago\}/g,ago).replace(/\{t\}/g,es(m.t)).replace(/\{o\}/g,es(m.o));
  const rec=r=>{S._rzE=S._rzE||[];S._rzE.push({a:m.a,b:a,t:m.t,o:m.o,r:strip(r).slice(0,60)})};
  const opts=E.o.map(z=>({t:L(z[0][0],z[0][1]),_rzx:1,f(){let lg,fx;if(z[3]!=null){const ok=Math.random()<z[3];fx=eff(ok?z[4]:z[5]);lg=L((ok?z[6]:z[7])[0],(ok?z[6]:z[7])[1])}else{fx=eff(z[1]);lg=L(z[2][0],z[2][1])}rec(lg);T_(()=>log(`🔁 ${lg}${fx}`,'epic'))}}));opts._rz=1;
  choice(L(E.t[0],E.t[1]),L(sub(E.x[0]),sub(E.x[1])),opts)})},1600)});

// =================================================================== 🔗 สายใยชีวิต (ตอนจบ)
H.on('death','rz-thr',()=>{const E=T_(()=>S&&S._rzE)||[];const tr=T_(()=>S&&S._rzT);if(!E.length&&!tr)return;
 const h=E.slice(-5).map(e=>L(`อายุ ${e.a} 「${es(e.o)}」 → อายุ ${e.b}: ${es(e.r)}`,`Age ${e.a} “${es(e.o)}” → age ${e.b}: ${es(e.r)}`));
 T_(()=>addFeed('ev',`🔗 <b>${L('สายใยชีวิตนี้','Threads of this life')}</b>${tr?` · 🧬 ${L(TRN[tr][0],TRN[tr][1])}`:''}${h.length?'<br>'+h.join('<br>'):''}`,'myth'));
 T_(()=>{const A=LS.get('murim_rzThr',[])||[];A.unshift({n:S.name,w:W(),tr,e:E.slice(-5)});LS.set('murim_rzThr',A.slice(0,10))})});
H.on('life','rz',s=>{lastPrep=lastNeg=lastAsk=-9});

// =================================================================== CSS
const css=document.createElement('style');css.textContent=`#modal[data-k="mg2"] .rzX{border:1px solid rgba(255,255,255,.18);border-radius:10px;background:#2b3040;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}#modal[data-k="mg2"] .rzX:active{transform:scale(.97)}
#modal[data-k="choice"] .rzTm{position:relative;display:flex;align-items:center;gap:8px;margin:2px 0 8px;padding:6px 8px;border-radius:10px;background:#2a1616;border:1px solid #a33;font-size:13px;font-weight:700;overflow:hidden}
#modal[data-k="choice"] .rzTm i{position:absolute;left:0;top:0;bottom:0;width:100%;background:#a3333355;transition:width .2s linear}
#modal[data-k="choice"] .rzTm span{position:relative;flex:1}
#modal[data-k="choice"] .rzTm button{position:relative;font-size:11px;padding:4px 8px;border-radius:8px;border:1px solid #fff4;background:#0003;color:inherit;min-height:28px}
#modal[data-k="choice"] .rzTm.rzL{border-color:#f55}
@media (prefers-reduced-motion:reduce){#modal[data-k="choice"] .rzTm i{transition:none}}`;document.head.appendChild(css);
window._rz={G,kindOf,hint,runMg,ECHO};
try{wReady('rz')}catch(e){}
})();
