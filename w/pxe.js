// 🎭 pxe.js — ฉากพิกเซลอ้างอิงเหตุการณ์ (ต่อจาก pxs.js · โหลดโดย pxs)
//  ก. เหตุการณ์สั่งฉากได้ตรงๆ: ช่อง sc ในเหตุการณ์ข้อมูล (evd.js) และในตัวเลือก · เดาจากข้อความเมื่อไม่มี sc · เส้นเรื่องยาว (story.js) มีสถานที่ประจำ
//  ข. ตัวละครในเรื่องโผล่จริง: คู่แค้น (แผลที่เคยฟัน) · อาจารย์ (แก่ลงตามปี) · พ่อแม่ · คนแปลกหน้าตามบทบาท · สัตว์เลี้ยง · พาหนะ
//  ค. ร่องรอยค้างในโลก: อาวุธที่ได้ · ชายคาบ้านตามฐานะ · สำนักของตัวเอง · ป่าไหม้/หมู่บ้านพัง (ค่อยๆ ซ่อม) · หลุมศพ/ป้ายวิญญาณ · ธงฉายา
//  ง. ความทรงจำ: ภาพเก่าซ้อนจางๆ · กลับที่เดิม (อดีต|ปัจจุบัน) · แว้บชาติก่อน
//  จ. ลางบอกเหตุบนฟ้า · เงาคนรอเรื่องปีหน้า · ฉากก่อนศึก
//  ฉ. ภาพประจำเหตุการณ์ในอัลบั้ม · แถบไทม์ไลน์ตอนจบชีวิต · กรอบทองเหตุการณ์หายาก (นับข้ามชีวิต) · เทียบตัวเลือกกับชีวิตก่อน
//  ช. ร่างกาย (ตาบอด/ขาเจ็บ/อดอยาก) · ชุดตามสถานะ · ฤดูตามเนื้อเรื่อง · ฝูงชนตามงาน
//  ซ. เฉพาะโลก: ลานประลอง/ประกาศจับ · สายฟ้าทัณฑ์ตามจำนวน/เตาโอสถตามคุณภาพ · ฝูงสัตว์อสูร · วงแหวนวิญญาณ · ของยุคใหม่
//  สถานะใน S: S.pxeG (หลุมศพ) · S.pxeP (ร่องรอยสถานที่) · S.pxeK (คนที่ยังมีชีวิต) · S.pxeWx (ฤดูตามเรื่อง) · S.pxeM (อาจารย์) · S.pxeA (สถานที่เส้นเรื่อง)
//  ปิดได้ที่ ☰ → 🎨 → 🎭
(()=>{
const X=window._pxs;if(!X){try{wReady('pxe')}catch(e){}return}
const {EXT,PROP,PW,PKW,POSE,CF,lookOf,hsh,setMood,propAdd,moodOn,VIEW}=X;
const now=()=>performance.now(),cl=(v,a,b)=>v<a?a:v>b?b:v,strip=h=>String(h||'').replace(/<[^>]+>/g,' ');
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const on=()=>{try{return X.on()&&CF.evx&&S&&S.alive}catch(e){return false}};
const wk=()=>X.wk(),ANC=w=>/^(murim|xian|god|soul|sg)$/.test(w),MOD=w=>/^(mw|fog|sky)$/.test(w);
const isBeast=()=>{try{return!!(S.beastMode&&!S.beastMode.human)}catch(e){return false}};
const shade=(c,a)=>{try{return shd(c,a)}catch(e){return c}};
const R=(seed,n)=>Math.abs(seed|0)%n;

// =====================================================================
// ก. ตัวกำกับฉาก
// =====================================================================
const C={who:[],wT:0,crowd:'',cT:0,act:'',aT:0,storm:0,bolts:null,brew:null,show:0,mem:null,back:null,past:null,arc:null,ex:0,evId:null,evT:0,evRare:0,seed:1,npc:'',npcAs:'',npcT:0,why:[],whyT:0,src:''};
function setWx(k){try{S.pxeWx={k,a:S.age|0}}catch(e){}}
const PX=()=>window._pxi;
// ชื่อจริงจากสถานะเกม (ใช้จับชื่อในข้อความ)
function names(){const K={};try{K.master=S.smaster&&S.smaster.n||'';K.nem=S.nem&&S.nem.alive&&!S.nem.peace?S.nem.n:'';K.parents=(S.parents||[]).some(p=>p&&p.alive);K.spouse=spName();K.kids=(S.children||[]).filter(c=>c&&c.alive!==false).map(c=>c.n);
 const f=xfoe();if(f)K.xfoe=[f.n,f.alias].filter(Boolean);if(C.npc&&now()-C.npcT<60000)K.npc=C.npc}catch(e){}return K}
function spName(){try{return S.spouse?(typeof S.spouse==='string'?S.spouse:S.spouse.n):''}catch(e){return''}}
function xfoe(){try{const f=LS.get('murim_xfoe',null);return f&&f.n?f:null}catch(e){return null}}
// เหตุผลของฉาก (ป้าย "ฉากนี้มาจาก…")
function whyOf(sc){const P=PX(),o=[];if(!P)return o;[].concat(sc.who||[]).forEach(r=>o.push(P.RN[r]||r));if(sc.crowd)o.push(P.CN[sc.crowd]||sc.crowd);if(sc.wx)o.push(P.WN[sc.wx]||sc.wx);
 if(sc.place)o.push(sc.place==='burn'?'ป่าไหม้':'หมู่บ้านถูกปล้น');if(sc.bolts)o.push(`สายฟ้าทัณฑ์ ${sc.bolts} สาย`);if(sc.brew)o.push('หลอมโอสถ');if(sc.mem)o.push('ความทรงจำ');if(sc.back)o.push('กลับที่เดิม');if(sc.past)o.push('ชาติก่อน');if(sc.storm)o.push('ก่อนศึก');if(sc.show)o.push('ได้อาวุธ');if(sc.act)o.push('ท่าหลังเลือก');return o}
function cue(sc,d,src,why){if(!sc||!S)return;const t=now(),D=d||14000;
 if(sc.who){C.who=[].concat(sc.who).slice(0,4);C.wT=t+D;C.seed=(Math.random()*1e6)|0;if(sc.as)C.npcAs=sc.as}
 if(sc.crowd){C.crowd=sc.crowd;C.cT=t+D}
 if(sc.act){C.act=sc.act;C.aT=t;if(sc.act==='fight')setMood('fight',3000)}
 if(sc.mood)setMood(sc.mood,3000);
 if(sc.prop)[].concat(sc.prop).forEach(k=>{try{propAdd(k)}catch(e){}});
 if(sc.wx)setWx(sc.wx);
 if(sc.storm)C.storm=t+D;
 if(sc.bolts)C.bolts={n:cl(sc.bolts|0,1,9),t0:t+300};
 if(sc.brew)C.brew={c:sc.brew,t0:t};
 if(sc.show)C.show=t;
 if(sc.mem)memGo();if(sc.back)backGo();if(sc.past)pastGo();
 if(sc.place)placeMark(sc.place);
 if(sc.loc)C.loc={k:sc.loc,u:t+Math.max(D,20000)};
 const w=why&&why.length?why:whyOf(sc);if(w.length){C.why=w.slice(0,6);C.src=src||'';C.whyT=t+D}}
function guess(t){const P=PX();if(!P)return{sc:{},why:[]};return P.infer(t,names())}
// ---------- ทางเข้าจาก evd.js ----------
window._pxe={loc:(k,ms)=>{try{if(on()&&k)C.loc={k,u:now()+(ms||20000)}}catch(e){}},cue:(sc,d)=>{try{if(on()){cue(sc,d,'ข้อมูลฉากของตัวเลือก');C.ex=now()+600}}catch(e){}},
 ev(e,ctx){try{if(!on()||!e)return;C.evId=e.id;C.evT=now();C.evRare=(e.once||(e.p!=null&&e.p<=.02))?1:0;C.npc=(ctx&&ctx.npc)||'';C.npcT=now();C.npcAs='';
  if(e.sc){cue(e.sc,16000,`ข้อมูลฉากของเหตุการณ์ “${strip(e.t).trim().slice(0,28)}”`);C.ex=now()+600}}catch(x){}}};
// =====================================================================
// ข. ตัวละครในฉาก (วาดลงฉากเดิมก่อนแปลงพิกเซล → สีเข้าชุดเดียวกัน)
// =====================================================================
const RL={beggar:{robe:'#7a6a58',patch:1,staff:'#6a4a2a',belt:'#4a3a2a'},merchant:{robe:'#b8864a',trim:'#6a4a2a',belt:'#6a4a2a',jade:1},monk:{robe:'#d8842a',trim:'#8a3a1a',hat:'bald',belt:'#8a3a1a',g:'ชาย'},
 taoist:{robe:'#4a5a7a',trim:'#e8e8e8',hat:'hood',hoodC:'#3a4a6a',staff:'#8a6a3a'},soldier:{robe:'#5a3a2a',arm:'#9a9aa6',belt:'#2a2a2a',sword:'#c8ccd6',g:'ชาย'},police:{robe:'#2a3a6a',trim:'#c8a040',belt:'#1a1a2a',hat:'visor'},
 bandit:{robe:'#2a2a2e',hat:'mask',maskC:'#1a1a1a',sword:'#b8bcc6',belt:'#6a1a1a',g:'ชาย'},official:{robe:'#a8282a',trim:'#e8c860',belt:'#e8c860',hat:'official',g:'ชาย'},doctor:{robe:'#e8e4d8',trim:'#4a8a6a',belt:'#4a8a6a'},teacher:{robe:'#5a6a8a',trim:'#e8e8e8',belt:'#3a3a4a'},
 elder:{robe:'#8a7a6a',age:72,old:1,hair:'#e6e6e6',staff:'#7a5030'},beauty:{g:'หญิง',robe:'#e87aa0',trim:'#fff0f4',age:19},youth:{g:'ชาย',age:20},child:{age:8}};
function roleLook(r,i,nm){const sd=nm?hsh(nm):hsh(r+C.seed+i),D=RL[r]||{},g=D.g||(sd%2?'ชาย':'หญิง'),age=D.age||(24+sd%24);const o=Object.assign(lookOf(nm||(r+sd),g,age,sd),D);
 if(age>=60){o.hair='#e6e6e6';o.old=1;if(g==='ชาย')o.beard='#f0f0f0'}else if(age>=45&&g==='ชาย'&&sd%3===0)o.beard='#5a5a62';return{o,tag:r}}
function nemLook(){const n=S.nem.n,sd=hsh(n),g=S.nem.g||(sd%3?'ชาย':'หญิง'),o=lookOf(n,g,Math.max(16,(S.age|0)+(sd%9)-4),sd);o.robe=['#3a1a2a','#1a2a3a','#2a2a2a','#4a1a1a','#1a3a2a'][sd%5];o.belt='#a01020';o.trim='#111';o.sword='#c8ccd6';return{o,tag:'nem'}}
function xfoeLook(){const f=xfoe();if(!f)return null;const sd=hsh(String(f.seed||f.n)),g=sd%2?'ชาย':'หญิง',o=lookOf('xf'+sd,g,Math.max(18,(S.age|0)),sd);o.robe='#2a1030';o.trim='#c8183a';o.belt='#c8183a';o.aura='#a01a3a';return{o,tag:'xfoe'}}
function masterLook(){const m=S.smaster;if(!m)return null;const n=m.n||'อาจารย์';if(!S.pxeM||S.pxeM.n!==n)S.pxeM={n,a:S.age|0};const age=58+((S.age|0)-S.pxeM.a),sd=hsh(n),g=m.g||'ชาย';
 const o=lookOf(n,g,age,sd);o.old=1;o.hair=age>=64?'#eeeeee':'#9a9aa2';if(g==='ชาย')o.beard=age>=64?'#f4f4f4':'#8a8a92';o.robe=['#e8e4d8','#4a5a7a','#6a4a3a','#2a3a4a'][sd%4];o.trim='#c8a040';if(age>=75)o.staff='#7a5030';return{o,tag:'master'}}
// หน้าตาคนในครอบครัว: ใช้ตัวกำหนดสีเดียวกับฉากเดิมของเกม (แม่ = seed+3 · คู่ชีวิต = seed+7 · ลูกคนที่ i = seed+i*13) ให้หน้าตรงกันทุกที่
const AV=(sd,g)=>{try{return avatarCols(sd,g)}catch(e){return{skin:'#e8c0a0',hair:'#2a2020',robe:'#6a6aa8'}}};
const momDrawn=type=>type==='cradle'||(type==='home'&&(S.age|0)<10);
function parentLooks(type){const L=[];try{(S.parents||[]).forEach(p=>{if(!p||!p.alive)return;const fem=p.g==='หญิง'||/แม่|มารดา/.test(p.role||'');if(fem&&momDrawn(type))return;const c=AV((S.seed|0)+(fem?3:11),fem?'หญิง':'ชาย'),age=(p.age|0)+(S.age|0);
  const o={age,g:fem?'หญิง':'ชาย',skin:c.skin,hair:age>=60?'#e6e6e6':age>=48?'#8a8a94':c.hair,robe:fem?'#c86a8a':'#6a7a5a',old:age>=65};if(age>=55&&!fem)o.beard=age>=62?'#f0f0f0':'#6a6a72';L.push({o,tag:'parent'})})}catch(e){}return L.slice(0,2)}
function spouseLook(){try{if(!spName())return null;const g=S.gender==='ชาย'?'หญิง':'ชาย',c=AV((S.seed|0)+7,g);return{o:{age:S.age,g,skin:c.skin,hair:(S.age|0)>=60?'#e6e6e6':c.hair,robe:'#ff8fb3',old:(S.age|0)>=65},tag:'spouse'}}catch(e){return null}}
function kidLook(){try{const A=(S.children||[]).filter(c=>c&&c.alive!==false);if(!A.length)return null;let i=0;A.forEach((c,k)=>{if((c.age|0)<(A[i].age|0))i=k});const k=A[i],g=i%2?'หญิง':'ชาย',c=AV((S.seed|0)+i*13,g);
  return{o:{age:Math.max(3,k.age|0),g:k.g||g,skin:c.skin,hair:c.hair,robe:['#6fbf73','#e0a030','#5b8def'][i%3]},tag:'kid'}}catch(e){return null}}
const famDrawn=()=>window._pxsFam===frame;
function forRole(r,i,type){if(r==='nem')return S.nem&&S.nem.n?[nemLook()]:[];if(r==='xfoe'){const x=xfoeLook();return x?[x]:[]}if(r==='master'){const m=masterLook();return m?[m]:[roleLook('elder',i)]}if(r==='parents')return parentLooks(type);
 if(r==='spouse'){if(famDrawn())return[];const s=spouseLook();return s?[s]:[]}if(r==='kid'){if(famDrawn())return[];const k=kidLook();return k?[k]:[roleLook('child',i)]}
 if(r==='npc')return C.npc?[roleLook(C.npcAs||'youth',i,C.npc)]:[];if(MOD(wk())&&r==='soldier')r='police';return[roleLook(r,i)]}
const CALMS={home:1,village:1,farm:1,teahouse:1,yard:1,market:1,library:1,cradle:1},TRAIN={waterfall:1,peak:1,yard:1};
const FIG=[];// ตำแหน่งตัวละครเฟรมนี้ (ไว้ให้ชั้นบนวาดแผล/อีโมต)
function drawP(ctx,x,y,o,pose){ctx.setTransform(6,0,0,6,0,0);g=ctx;PS=6;ctx.imageSmoothingEnabled=false;person(x,y,o,pose||'stand')}
function host(ctx,type){FIG.length=0;if(!S||!S.alive||isBeast())return false;const t=now(),mx=meX|0,my=meY|0,se=(typeof sceneEvt!=='undefined'&&sceneEvt);let near=[];
 if(C.wT>t){C.who.forEach((r,i)=>{forRole(r,i,type).forEach(z=>z&&near.push(z))})}
 else if(!se){if((S.age|0)<16&&CALMS[type])near=parentLooks(type);if(!near.length&&S.smaster&&TRAIN[type]&&S.focus!=='love'){const m=masterLook();if(m)near.push(m)}
  if(!near.length&&CALMS[type]&&!famDrawn()&&S.focus!=='love'&&moodOn()!=='fight'){const sp=spouseLook(),k=kidLook();if(sp)near.push(sp);if(k&&(k.o.age|0)<16)near.push(k)}}
 near=near.slice(0,3);
 const back=[],cr=C.cT>t?C.crowd:'',fam=(S.fame|0)>=30000||!!S.title;
 if(cr==='wedding')['#c83a3a','#e86a8a','#c8a040'].forEach((c,i)=>{const r=roleLook('youth',i+7);r.o.robe=c;r.o.g=i%2?'หญิง':'ชาย';back.push(r)});
 else if(cr==='funeral')[0,1,2].forEach(i=>{const r=roleLook('youth',i+11);r.o.robe='#e8e8e0';r.o.trim='#c8c8c0';r.o.stance='cross';back.push(r)});
 else if(cr==='arena'||cr==='festival')[0,1,2,3].forEach(i=>back.push(roleLook(['youth','beauty','elder','merchant'][i],i+3)));
 else if(!se&&S.ownSect&&(type==='yard'||type==='hall')){const n=cl(Math.ceil((S.ownSect.dis|0)/6),1,3);for(let i=0;i<n;i++){const r=roleLook('youth',i+21);r.o.robe='#f4ecd0';r.o.trim='#c8a020';r.o.stance=(i+((frame/40)|0))%2?'ready':'hilt';r.tag='disc';back.push(r)}}
 else if(!se&&fam&&(type==='market'||type==='village'||type==='teahouse'))[0,1].forEach(i=>{const r=roleLook(i?'beauty':'youth',i+31);r.tag='look';back.push(r)});
 // เงาคนรอเรื่องปีหน้า
 let shadow=false;try{shadow=!se&&(S.edq||[]).some(q=>q&&q.at<=(S.age|0)+1)}catch(e){}
 if(!near.length&&!back.length&&!shadow&&type!=='market')return true;
 try{const BX=[-48,48,-64,64];back.slice(0,4).forEach((z,i)=>{let x=mx+BX[i];if(x<2||x>150)x=mx-BX[i];x=cl(x,2,150);drawP(ctx,x,my-3,z.o,z.o.stance?'stand':'stand');FIG.push({x,y:my-3,o:z.o,tag:z.tag})});
  if(type==='market'&&!se&&!back.length)[0,1].forEach(i=>{const sp=i?.55:.38,x=((frame*sp+i*90)%190)-15;if(Math.abs(x-mx)<20)return;const r=roleLook(i?'merchant':'youth',i+41);drawP(ctx,x,my-4,r.o,'walk')});
  if(shadow){const x=cl(mx+(mx>80?-56:56),2,150),o={age:30,g:'ชาย',skin:'#1a1a22',hair:'#08080c',robe:'#101018',belt:'#08080c',trim:'#08080c',hat:'hood',hoodC:'#0c0c12'};drawP(ctx,x,my-3,o,'stand');FIG.push({x,y:my-3,o,tag:'shadow'})}
  const NX=[-15,14,-30];near.forEach((z,i)=>{let x=mx+NX[i];if(x<2)x=mx+[28,30,-30][i];if(x>150)x=mx-[28,30,30][i];x=cl(x,2,150);drawP(ctx,x,my,z.o,'stand');FIG.push({x,y:my,o:z.o,tag:z.tag})})}
 catch(e){console.error('pxe fig',e)}finally{meX=mx;meY=my}
 return true}
EXT.host.push(host);

// =====================================================================
// สไปรต์ (1 ช่อง = 2 พิกเซลบัฟเฟอร์)
// =====================================================================
const SP={
 cat:{f:[['.........','a.a......','aaa.....b','aca....b.','.aaaaaab.','.a.a.a.a.'],['.........','a.a......','aaa......','aca....bb','.aaaaaab.','a.a...a.a']]},
 dog:{f:[['.aa.......','aaaa.....b','acaa....b.','.aaaaaaab.','..aaaaaa..','..a.a.a.a.'],['.aa.......','aaaa......','acaa....bb','.aaaaaaab.','..aaaaaa..','.a..a.a..a']]},
 bird:{f:[['..aa...','.aca...','..ad...','..a....','..aa...','.aaaaa.','aaaaaab','.aaaa..','..e.e..','..e.e..'],['..aa...','.aca...','..ad...','..a....','..aa...','aaaaaa.','.aaaaab','.aaaa..','..e.e..','..e..e.']]},
 monkey:{f:[['.aaa...','acbca..','.bbb...','..a...b','.aaa..b','aaaaab.','.a.a...'],['.aaa...','acbca..','.bbb..b','..a...b','.aaa.b.','aaaaa..','a...a..']]},
 horse:{f:[['............aa..','...........aaab.','..........aaaa..','..........aa....','.baaaaaaaaaa....','bbaaaaaaaaaa....','b.aaaaaaaaaa....','..a.a.....a.a...','..a.a.....a.a...','..c.c.....c.c...'],['............aa..','...........aaab.','..........aaaa..','..........aa....','.baaaaaaaaaa....','bbaaaaaaaaaa....','.baaaaaaaaaa....','..a.a.....a.a...','..a..a....a..a..','..c..c....c..c..']]},
 wolf:{f:[['a.......','aa.....b','aaaaaab.','.aaaaa..','.a.a.a..'],['a.......','aa......','aaaaaabb','.aaaaa..','a.a..a.a']]},
 stump:{f:[['....a.....','...aa..a..','...aaaaa..','....aaa...','....aa....','....aa....','....aa....','...aaaa...','..bbbbbb..']]},
 wanted:{f:[['aaaaaaaaa','abbbbbbba','abcdddcba','abdeeedba','abdeeedba','abbdddbba','abbbbbbba','abfbfbfba','abbbbbbba','aaaaaaaaa']],c:{a:'#5a3a22',b:'#f0e0b0',c:'#c8b080',d:'#3a2a2a',e:'#e8c0a0',f:'#a01a1a'}},
 tablet:{f:[['...aa...','..abba..','..acca..','..abba..','..acca..','..abba..','.dddddd.','dddddddd']],c:{a:'#3a2010',b:'#1a1a1a',c:'#c8a040',d:'#6a3a1a'}},
 photo:{f:[['aaaaaaa','abbbbba','abcccba','abcdcba','abbbbba','aaaaaaa','e.....e']],c:{a:'#1a1a1a',b:'#d8d0c0',c:'#8a7a6a',d:'#e8c0a0',e:'#1a1a1a'}},
 car:{f:[['....aaaaa.......','...abbbbba......','..abbbabbbaaaaa.','.aaaaaaaaaaaaaaa','aaaaaaaaaaaaaaac','aaaaaaaaaaaaaaaa','..dd.......dd...','..dd.......dd...']],c:{a:'#c83a3a',b:'#a8d8f0',c:'#ffe06a',d:'#1a1a1a'}},
 phone:{f:[['aaaa','abba','abba','abba','abba','aaca']],c:{a:'#1a1a22',b:'#6ad0ff',c:'#8a8a96'}},
 rocket:{f:[['...a...','..aba..','..aaa..','..aca..','..aaa..','..aaa..','.daaad.','ddaaadd','d.eee.d','..fff..','...f...']],c:{a:'#e8e8f0',b:'#5ab0ff',c:'#ff5a5a',d:'#8a8a96',e:'#ffb04a',f:'#ffe06a'}},
 lens:{f:[['..aaa...','.abbba..','abbbbba.','abbbbba.','abbbbba.','.abbba..','..aaaca.','......cc']],c:{a:'#c8a040',b:'#bfe8ff',c:'#5a3a22'}},
 trophy:{f:[['aaaaaaa','abaaaba','.aaaaa.','..aaa..','...a...','..bbb..','.bbbbb.']],c:{a:'#ffd25a',b:'#6a4a2a'}}};
const PETC={แมวส้ม:['#e8902a','#a85a1a'],หมาดำ:['#2a2a30','#4a4a52'],นกกระเรียน:['#f4f4f0','#1a1a1a'],ลิงน้อย:['#9a6a3a','#e8c0a0']};
function blit(nc,D,x,y,fi,col,sc){sc=sc||2;const fr=D.f[fi%D.f.length],c=col||D.c||{};for(let yy=0;yy<fr.length;yy++){const row=fr[yy];for(let xx=0;xx<row.length;xx++){const ch=row[xx];if(ch==='.')continue;const k=c[ch];if(!k)continue;nc.fillStyle=k;nc.fillRect(x+xx*sc,y+yy*sc,sc,sc)}}}
const box=(nc,x,y,w,h,c,a)=>{if(a!=null)nc.globalAlpha=a;nc.fillStyle=c;nc.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));if(a!=null)nc.globalAlpha=1};
// ของยุคใหม่/เฉพาะโลก ผ่านระบบพร็อพเดิม
Object.assign(PROP,{car:{w:16,h:8,f:SP.car.f,c:SP.car.c},phone:{w:4,h:6,f:SP.phone.f,c:SP.phone.c},rocket:{w:7,h:11,f:SP.rocket.f,c:SP.rocket.c},lens:{w:8,h:8,f:SP.lens.f,c:SP.lens.c},trophy:{w:7,h:7,f:SP.trophy.f,c:SP.trophy.c}});
try{PW.mw=new RegExp(PW.mw.source+'|car|phone|trophy');PW.sky=new RegExp(PW.sky.source+'|rocket|phone|trophy');PW.fog=new RegExp(PW.fog.source+'|lens')}catch(e){}
PKW.push([/รถยนต์|ขับรถ|รถสปอร์ต|รถเก๋ง|ซื้อรถ/,'car'],[/มือถือ|โทรศัพท์|ไลน์|ข้อความเข้า/,'phone'],[/ยานอวกาศ|จรวด|ปล่อยยาน|ยานรบ/,'rocket'],[/คดี|สืบสวน|เบาะแส|ปริศนา|ร่องรอยฆาตกร/,'lens'],[/เลื่อนตำแหน่ง|ได้รางวัล|ถ้วยรางวัล|แชมป์/,'trophy']);
try{X.CUTS.push([/วิวัฒน์|วิวัฒนาการ|ลอกคราบ|ร่างใหม่|กลายร่าง/,'🐾 วิวัฒน์ร่าง','sunburst',['#8af06a','#f0ffd0']])}catch(e){}

// =====================================================================
// ชั้นบน (วาดลงบัฟเฟอร์หลังแปลงพิกเซล)
// =====================================================================
const IMG=new Map();function img(u){if(!u)return null;let i=IMG.get(u);if(!i){i=new Image();i.src=u;IMG.set(u,i);if(IMG.size>40)IMG.delete(IMG.keys().next().value)}return i.complete&&i.naturalWidth?i:null}
function over(nc,I){if(!S||!S.alive)return;const t=now(),T=I.T,hx=I.fx-I.x0,gy=I.gy,w=I.w,type=I.type,bt=Math.round(I.bandT||0),BX=x=>x*2-I.x0,BY=y=>y*2+I.oy;
 const cut=X.CUT&&t-X.CUT.t0<X.CUT.dur;
 // --- จ. ลางบอกเหตุบนฟ้า (เหตุการณ์ใหญ่ของโลกที่รออยู่) ---
 try{const P=S.wPend;if(P&&(S.age|0)<P.at){let sc='';try{sc=(EV[P.id]&&EV[P.id].sc)||''}catch(e){}omen(nc,I,sc,bt)}}catch(e){}
 // --- ค. ชายคาบ้านตามฐานะ ---
 if(type==='home'&&ANC(w))eave(nc,I,bt);
 // --- ค. ป้ายสำนัก ---
 if(S.ownSect&&(type==='yard'||type==='hall')&&ANC(w)){const sx=cl(hx-22,4,I.OW-50),sy=bt+4;box(nc,sx-2,sy-2,48,16,'#c8a020');box(nc,sx,sy,44,12,'#2a1a10');for(let i=0;i<4;i++)box(nc,sx+5+i*10,sy+3,6,6,'#e8c860');
  const bn=PROP.banner;if(bn){[cl(hx-70,2,I.OW-16),cl(hx+56,2,I.OW-16)].forEach(px=>blit(nc,{f:bn.f},px,gy-bn.h*2,((T/2)|0)%bn.f.length,{a:'#5a3a22',b:'#c8a020',c:'#8a1a1a'}))}}
 // --- ซ. ประกาศจับ ---
 if((S.bounty|0)>0&&/village|market|teahouse|road/.test(type)&&!MOD(w))blit(nc,SP.wanted,cl(hx-62,4,I.OW-22),cl(gy-58,bt+2,I.OH-24),0);
 // --- ค2. สถานที่ของเหตุการณ์ (sc.loc) ---
 locDraw(nc,I,hx,gy,T);
 // --- ค. ร่องรอยสถานที่ ---
 placeDraw(nc,I,hx,gy,type);
 // --- ค. หลุมศพ / ป้ายวิญญาณ ---
 graveDraw(nc,I,hx,gy,type);
 // --- ก. สถานที่ประจำเส้นเรื่อง ---
 if(C.arc&&t<C.arc.until)arcDraw(nc,I,hx,gy);
 // --- ซ. ลานประลอง ---
 if(C.cT>t&&C.crowd==='arena'){const x0=cl(hx-60,0,I.OW),x1=cl(hx+72,0,I.OW);box(nc,x0,gy,x1-x0,4,'#8a8a92');box(nc,x0,gy+4,x1-x0,4,'#5a5a64');for(let x=x0;x<x1;x+=12)box(nc,x,gy+4,2,4,'#3a3a44');[x0,x1-2].forEach(px=>{box(nc,px,gy-34,2,34,'#5a3a22');box(nc,px+(px===x0?2:-10),gy-34,10,7,'#a01a1a')})}
 // --- ข. พาหนะ ---
 try{const m=S.gear&&S.gear.mount;if(m&&!cut&&/road|village|farm|market/.test(type)&&!C.storm){const col=m==='m1'?{a:'#8a8a92',b:'#4a4a52',c:'#2a2a2a'}:m==='m3'?{a:'#a8402a',b:'#3a1a10',c:'#1a1a1a'}:{a:'#7a5030',b:'#2a1a10',c:'#1a1a1a'};
  const sx=hx-44,fl=((T/3)|0)%2;blit(nc,SP.horse,cl(sx,0,I.OW-32),gy-20,fl&&moodOn()!=='fight'?0:0,col);if(m==='m1')box(nc,cl(sx,0,I.OW-32)+24,gy-22,2,4,'#8a8a92')}}catch(e){}
 // --- ข. สัตว์เลี้ยง ---
 try{const p=S.pet;if(p&&!isBeast()&&type!=='cradle'){const k=/แมว/.test(p.t)?'cat':/หมา|สุนัข/.test(p.t)?'dog':/นก|กระเรียน/.test(p.t)?'bird':/ลิง/.test(p.t)?'monkey':'cat',cc=PETC[p.t]||['#c8a070','#6a4a2a'];
  const big=(p.lv|0)>=3||p.spirit,sc=big?3:2,D=SP[k],hop=((T|0)%10<5)?0:-2,fight=moodOn()==='fight'||(C.act==='fight'&&t-C.aT<4000);const px=(fight||(S.gear&&S.gear.mount&&/road|village|farm|market/.test(type)))?hx+28:hx-18-D.f[0][0].length*sc,py=gy-D.f[0].length*sc+(k==='bird'?0:hop);
  blit(nc,D,cl(px,0,I.OW-30),py,((T/3)|0),{a:cc[0],b:cc[1],c:'#1a1a1a',d:'#e83a3a',e:'#3a3a3a'},sc);if(p.spirit&&(T|0)%6<3)box(nc,cl(px,0,I.OW-30)+2,py-4,2,2,'#bff8ff')}}catch(e){}
 // --- ซ. ฝูงสัตว์อสูร ---
 if(isBeast()){const pk=(S.beastMode.pk|0);if(pk>0){const n=cl(Math.ceil(pk/4),1,5),pos=[-40,34,-58,52,-74];for(let i=0;i<n;i++){const px=cl(hx+pos[i],0,I.OW-18),b=(((T|0)+i*3)%8<4)?0:-1;blit(nc,SP.wolf,px,gy-11+b-(i>1?3:0),((T/3)|0)+i,{a:i%2?'#3a3a44':'#4a4a3a',b:'#2a2a30'})}}}
 // --- ซ. วงแหวนวิญญาณ ---
 if((w==='soul'||w==='sg')&&!cut)rings(nc,I,hx,gy,T);
 // --- ตัวละครในฉาก: แผลคู่แค้น · อีโมตคนมอง · ตาเงา ---
 for(const f of FIG){const bx=BX(f.x)+12,by=BY(f.y);
  if(f.tag==='nem'&&S.nem&&(S.nem.w|0)>0){const top=by-48;box(nc,bx+3,top+6,1,1,'#c0505a');box(nc,bx+4,top+7,1,1,'#c0505a');box(nc,bx+5,top+8,1,1,'#a03a44');if((S.nem.w|0)>2)box(nc,bx-5,top+9,4,1,'#a03a44')}
  else if(f.tag==='look'){const ey=by-58+(((T|0)+f.x)%8<4?0:1);box(nc,bx-1,ey,2,5,'#ffe06a');box(nc,bx-1,ey+6,2,2,'#ffe06a')}
  else if(f.tag==='shadow'){if((T|0)%14<12){box(nc,bx-3,by-41,2,1,'#ff3a3a');box(nc,bx+2,by-41,2,1,'#ff3a3a')}}}
 // --- ช./ค. ตัวเรา: ผ้าปิดตา · ธงฉายา · มือยื่นช่วย · ชูอาวุธ · เงินในมือ ---
 heroX(nc,I,t,T);
 // --- จ. ฉากก่อนศึก ---
 if(C.storm>t){const k=cl((C.storm-t)/1500,0,1);box(nc,0,0,I.OW,I.OH,'#0a0c18',.26*k);nc.fillStyle='#c8d0e0';nc.globalAlpha=.55*k;for(let i=0;i<14;i++){const sx=((i*97+T*9)%(I.OW+40))-20,sy=bt+((i*53)%Math.max(10,I.OH-bt-6));nc.fillRect(I.OW-sx,sy,10,1)}
  nc.globalAlpha=k;for(let i=0;i<6;i++){const sx=((i*131+T*6)%(I.OW+20))-10,sy=bt+((i*71+T*1.3)%Math.max(10,I.OH-bt));nc.fillStyle=i%2?'#c86a2a':'#8a4a1a';nc.fillRect((I.OW-sx)&~1,sy&~1,2,2)}nc.globalAlpha=1}
 // --- ซ. สายฟ้าทัณฑ์ (ตามจำนวนจริง) ---
 if(C.bolts){const B=C.bolts,el=t-B.t0;if(el>B.n*650+400)C.bolts=null;else if(el>=0){const i=Math.floor(el/650),ph=el-i*650;if(i<B.n&&ph<260){const sd=i*7919+B.n;let x=hx+((sd%15)-7),y=bt;nc.fillStyle=ph<90?'#ffffff':'#ffe9a0';
   while(y<gy-40){const nx=x+(((sd+y)*31)%9)-4,ny=y+6;for(let yy=y;yy<ny;yy+=2)nc.fillRect((x+(nx-x)*(yy-y)/6)&~1,yy,2,2);x=nx;y=ny}if(ph<90)box(nc,0,0,I.OW,I.OH,'#ffffff',.22)}
   if(i<B.n){box(nc,4,bt+4,(B.n)*6+2,6,'#000000',.4);for(let k=0;k<B.n;k++)box(nc,5+k*6,bt+5,4,4,k<=i?'#ffe06a':'#5a5a6a')}}}
 // --- ซ. เตาโอสถตามคุณภาพ ---
 if(C.brew&&t-C.brew.t0<10000){const q=C.brew.c,lc=q==='gold'?'#ffd25a':q==='bad'?'#3a2a2a':'#5af0a0',px=cl(hx+30,0,I.OW-22),py=gy-16;box(nc,px,py+2,20,12,'#2a2a30');box(nc,px+2,py,16,3,'#4a4a52');box(nc,px+3,py+1,14,2,lc);box(nc,px+3,py+14,3,2,'#1a1a1a');box(nc,px+14,py+14,3,2,'#1a1a1a');
  box(nc,px+4,py+6,12,1,'#5a5a64');for(let i=0;i<5;i++){const yy=py-4-((T*1.2+i*5)%18),xx=px+6+((i*5+(T|0))%9);if(q==='bad'){box(nc,xx-1,yy,4,3,'#2a2a2a',.6)}else{box(nc,xx,yy,2,2,lc,.85);if(q==='gold'&&i%2)box(nc,xx+3,yy-2,1,1,'#ffffff')}}}}
EXT.over.push(over);
// 🎨 ของแต่งฉาก (หน้าภารกิจ w/aq2.js): ธง · วิญญาณคู่กาย · ท้องฟ้าพิเศษ · แสงตอนทะลวงขั้น
let PXC=LSg('murim_pxc',{own:[],eq:{}})||{own:[],eq:{}};window.addEventListener('pxc',()=>{PXC=LSg('murim_pxc',{own:[],eq:{}})||{own:[],eq:{}}});
const FLC={fl_gold:['#e8b830','#fff4c0','#a87a10'],fl_jade:['#3aa86a','#e0ffe8','#1a6a3a'],fl_ink:['#1a1a2a','#f0f0f0','#4a4a5a'],fl_red:['#c8302a','#ffe0c0','#7a1010']};
const FXC={fx_gold:['#ffd25a','#fff6c0'],fx_ice:['#9ae8ff','#ffffff'],fx_blood:['#ff3a3a','#ffc0a0']};
EXT.over.push((nc,I)=>{const eq=PXC.eq||{};if(!S||!S.alive||!(eq.sp||eq.sk||eq.fx))return;const T=I.T,hx=I.fx-I.x0,gy=I.gy,bt=Math.round(I.bandT||0),W=I.OW,bx=(x,y,w,h,c,a)=>box(nc,x,y,w,h,c,a);
 // ท้องฟ้า (เฉพาะฉากกลางแจ้ง)
 const indoor=I.type==='home'||I.type==='hall'||(typeof FX_IN!=='undefined'&&FX_IN.has(I.type));
 if(eq.sk&&!indoor){const top=bt+2;
  if(eq.sk==='sk_lantern')for(let i=0;i<7;i++){const x=((i*53+T*.25)%(W+20))-10,y=top+30-((T*.35+i*17)%34);bx(x|0,y|0,2,3,i%2?'#ff8a3a':'#ff5a3a',.85);bx(x|0,(y+3)|0,2,1,'#ffe08a',.7)}
  else if(eq.sk==='sk_comet'){const ph=(T%90);if(ph<26){const x=W-ph*W/22,y=top+4+ph*.6;for(let k=0;k<12;k+=2)bx((x+k*2)|0,(y-k*.4)|0,2,1,k?'#9ad8ff':'#ffffff',1-k/12)}}
  else if(eq.sk==='sk_aurora'){for(let x=0;x<W;x+=2){const y=top+6+Math.sin(x/18+T/9)*4;bx(x,y|0,2,6,(x/2|0)%7<4?'#5af0a0':'#a06aff',.18+.08*Math.sin(x/9+T/5))}}
  else if(eq.sk==='sk_sakura')for(let i=0;i<12;i++){const x=((i*41+T*.9)%(W+10))|0,y=(top+((i*29+T*1.1)%Math.max(20,gy-top)))|0;bx(x,y,2,1,'#ffb0c8',.9);bx(x+1,y+1,1,1,'#ff8ab0',.8)}}
 // วิญญาณคู่กาย ลอยข้างหัว
 if(eq.sp&&!isBeast()){const x=hx-14,y=gy-54+Math.round(Math.sin(T/4)*2);
  if(eq.sp==='sp_fox'){bx(x,y+2,8,3,'#ff9a3a',.9);bx(x,y,2,2,'#ff9a3a',.9);bx(x+3,y,2,2,'#ff9a3a',.9);bx(x+7,y+1,3,2,'#ffe0a0',.9);bx(x+1,y+3,1,1,'#2a1a10')}
  else if(eq.sp==='sp_wisp'){bx(x+1,y+1,4,4,'#7ad8ff',.55);bx(x+2,y+2,2,2,'#ffffff',.95);bx(x-3+((T|0)%2),y+3,2,1,'#7ad8ff',.4)}
  else if(eq.sp==='sp_lotus'){bx(x,y+3,8,2,'#ff8ab0',.9);bx(x+1,y+1,2,2,'#ffb0c8',.9);bx(x+5,y+1,2,2,'#ffb0c8',.9);bx(x+3,y,2,3,'#ffd0e0',.95);bx(x+2,y+5,4,1,'#5ab050',.8)}
  else if(eq.sp==='sp_crane'){const f=((T/3)|0)%2;bx(x+2,y+2,6,2,'#f4f4f0');bx(x+7,y,1,3,'#f4f4f0');bx(x+7,y-1,2,1,'#e83a3a');bx(x,y+(f?0:3),4,1,'#e0e0e0');bx(x,y+4,2,1,'#1a1a1a')}}
 // แสงตอนทะลวงขั้น (ช่วงต้นของฉากสั้น)
 if(eq.fx&&X.CUT){const el=now()-X.CUT.t0;if(el>=0&&el<1600){const c=FXC[eq.fx]||FXC.fx_gold,r=8+el/1600*60,cx=hx+12,cy=gy-24;nc.globalAlpha=1-el/1600;nc.fillStyle=c[0];for(let a=0;a<40;a++){const th=a/40*Math.PI*2;nc.fillRect((cx+Math.cos(th)*r)|0,(cy+Math.sin(th)*r*.55)|0,2,2)}nc.fillStyle=c[1];for(let a=0;a<10;a++){const th=a/10*Math.PI*2+el/300;nc.fillRect((cx+Math.cos(th)*r*.6)|0,(cy+Math.sin(th)*r*.35)|0,1,1)}nc.globalAlpha=1}}});
function omen(nc,I,sc,bt){const T=I.T,W=I.OW,top=bt+2;
 if(/war|fight|sect/.test(sc)){nc.globalAlpha=.32;for(let i=0;i<4;i++){const cx=((i*90+T*.4)%(W+60))-30;nc.fillStyle=i%2?'#a01a2a':'#c8302a';for(let x=0;x<34;x+=2)nc.fillRect((cx+x)&~1,top+4+i*3+((x>>2)%2?0:2),2,2)}nc.globalAlpha=1}
 if(/plague|war|demon|shadow/.test(sc)||!sc){for(let i=0;i<3;i++){const a=T/14+i*2.1,cx=W*.5+Math.cos(a)*W*.3,cy=top+10+Math.sin(a*1.3)*6+i*3,f=((T|0)+i)%6<3;nc.fillStyle='#14121a';nc.fillRect(cx|0,cy|0,2,2);nc.fillRect((cx-2)|0,(cy-(f?2:0))|0,2,2);nc.fillRect((cx+2)|0,(cy-(f?2:0))|0,2,2)}}
 if(/portal|tomb|relic|beast/.test(sc)){const cx=W*.72|0;nc.globalAlpha=.35+.2*Math.sin(T/5);nc.fillStyle='#5af0a0';nc.fillRect(cx-1,top,2,24);nc.fillRect(cx-3,top+8,6,8);nc.globalAlpha=1}
 if(!/war|fight|sect|plague|portal|tomb|relic|beast|demon|shadow/.test(sc)){const p=((T*.6)%(W+60))-30;for(let k=0;k<10;k+=2){nc.globalAlpha=1-k/10;nc.fillStyle=k?'#9ad8ff':'#ffffff';nc.fillRect((W-p+k*2)|0,(top+6+k*.5)|0,2,2)}nc.globalAlpha=1}}
function eave(nc,I,bt){const hs=S.gear&&S.gear.house,m=typeof S.money==='number'?S.money:0,tier=hs==='h3'?3:hs==='h2'?2:hs==='h1'?1:m>=20000?2:m>=200?1:0,W=I.OW,y=bt;
 const C0=[['#a8884a','#7a6030','#5a4020'],['#7a5030','#5a3a20','#3a2410'],['#5a6a7a','#3a4a5a','#2a3440'],['#e8b830','#b88a1a','#8a1a1a']][tier];
 box(nc,0,y,W,6,C0[0]);for(let x=0;x<W;x+=6)box(nc,x,y+6,4,2,C0[1]);box(nc,0,y+8,W,2,C0[2]);
 if(tier===0){for(let x=3;x<W;x+=9)box(nc,x,y+2,1,6,'#8a6a3a');for(let x=20;x<W;x+=57)box(nc,x,y+1,6,4,'#1a1410')}
 if(tier>=2)for(let x=0;x<W;x+=6)box(nc,x+1,y+1,2,4,shade(C0[0],.25));
 if(tier===3){box(nc,0,y+10,W,2,'#8a1a1a');[W*.25,W*.75].forEach(px=>{box(nc,px-3,y+10,6,8,'#c8302a');box(nc,px-1,y+18,2,2,'#e8b830')})}}
function rings(nc,I,hx,gy,T){const R0=((S.sv&&S.sv.rings)||[]).slice(0,9);if(!R0.length)return;const RC=['#f0f0f0','#ffe060','#b070ff','#2a1a2a','#ff3a3a','#ffd040','#40c8ff','#ff5ac0','#ffffff'],cx=hx+12,act=/train|fight/.test(moodOn())||t0Fight();
 R0.forEach((r,k)=>{const c=RC[cl(r.t|0,0,8)],ry=gy-8-k*4,rx=15+k,a0=T*.12*(k%2?-1:1);for(let i=0;i<24;i++){const th=a0+i/24*Math.PI*2,s=Math.sin(th);if(i%3===2)continue;nc.globalAlpha=(s>0?.95:.4)*(act?1:.75);nc.fillStyle=c;nc.fillRect((cx+Math.cos(th)*rx)&~1,(ry+s*2.4)|0,2,1)}});nc.globalAlpha=1}
const t0Fight=()=>C.act==='fight'&&now()-C.aT<4000;
function heroX(nc,I,t,T){const o=POSE.o;if(!o||t-POSE.t>400||(o.age|0)<12)return;const bx=dx=>Math.round(POSE.x*2+dx)-I.x0,by=dy=>Math.round(POSE.y*2+dy)+I.oy,Qd=(dx,dy,w,h,c)=>{nc.fillStyle=c;nc.fillRect(bx(dx),by(dy),w,h)};
 const H=48,top=-H+(o.old?2:0),ty=top+13,slv=o.robe||'#888',sk=o.skin||'#e8c0a0';
 if(S.blind){Qd(5,top+5,14,2,'#2a2a3a');Qd(18,top+6,2,4,'#2a2a3a')}
 {const fl=PXC.eq&&PXC.eq.fl,FC=FLC[fl];if((S.title||(S.fame|0)>=30000||FC)&&!X.moodOn()){const wv=((T/2)|0)%2;Qd(21,ty-24,1,26,'#5a3a22');Qd(22,ty-24,7,5+wv,FC?FC[0]:S.title?'#c8a020':'#a01a1a');Qd(23,ty-23,2,2,FC?FC[1]:'#fff4c0');if(FC)Qd(22,ty-19+wv,7,1,FC[2])}}
 const el=t-C.aT;if(el<4500){if(C.act==='help'){const L=FIG.length&&FIG[FIG.length-1].x<(meX|0);if(L){Qd(-6,ty+3,10,3,slv);Qd(-9,ty+3,3,3,sk)}else{Qd(20,ty+3,10,3,slv);Qd(30,ty+3,3,3,sk)}if((T|0)%6<4){const hx2=L?-14:34;Qd(hx2,ty-8,2,2,'#ff5a7a');Qd(hx2+3,ty-8,2,2,'#ff5a7a');Qd(hx2,ty-6,5,2,'#ff5a7a');Qd(hx2+1,ty-4,3,1,'#ff5a7a')}}
  else if(C.act==='take'){Qd(22,ty+12,5,3,'#ffd25a');Qd(23,ty+11,3,1,'#fff0a0')}
  else if(C.act==='refuse'&&(T|0)%8<5){Qd(9,top-8,2,2,'#e8e8f0');Qd(12,top-8,2,2,'#e8e8f0');Qd(15,top-8,2,2,'#e8e8f0')}}
 if(t-C.show<3500){Qd(23,ty-31,2,17,o.sword&&o.sword[0]==='#'?o.sword:'#dfe6ee');Qd(21,ty-15,6,2,'#c8a040');if((T|0)%4<2)Qd(22+((T|0)%3),ty-33,1,1,'#ffffff')}}
// ท่าทางตัวเรา (เรียกจาก pxs ก่อนวาดตัวละคร)
EXT.hero=(o2,x,y,pose,arm)=>{const t=now(),el=t-C.aT,r={x,y};
 try{if(S.inj&&S.inj.y>0&&/bone|leg|knee/.test(S.inj.k)&&pose==='walk')r.y+=((frame|0)%8<4)?1:0;
  const poor=typeof S.money==='number'&&S.money<=0&&(S.age|0)>=10;if(poor){o2.patch=1;if(S.hp<S.maxHp*.5){o2.skin=shade(o2.skin,.12);o2.robe=shade(o2.robe,-.15)}}
  if((S.bounty|0)>=2&&(S.karma|0)<-40&&!o2.hat){o2.hat='mask';o2.maskC='#1a1a1a'}
  if(t-C.show<3500)r.arm='up';
  if(el<4500){if(C.act==='flee'){const d=(meX|0)<80?-1:1;r.x=x+d*Math.min(34,el/60);r.pose='walk'}else if(C.act==='bow'){r.y=y+1;o2.stance='cross'}else if(C.act==='refuse')o2.stance='cross';else if(C.act==='take')o2.stance='hilt';else if(C.act==='help')o2.stance='behind'}}catch(e){}
 return r};
// ฤดูตามเนื้อเรื่อง (ปีนี้เท่านั้น)
EXT.wx=w=>{try{if(C.full)return'none';const z=S.pxeWx;if(z&&z.a===(S.age|0)&&w!=='sky')return z.k}catch(e){}return null};

// =====================================================================
// ค2. สถานที่ของเหตุการณ์ (sc.loc หรือ _pxe.loc(k,ms)) — วาดทับฉากประจำโลกแบบโปร่ง ไม่แทนฉากเดิม · ติดคุก (S._r20.pr) = คุกตลอดปี
// =====================================================================
function locNow(){try{if(S&&S._r20&&S._r20.pr>0)return'prison';const pc=S&&S._w5k&&S._w5k.cur;if(pc)return({ice:'p_ice',sea:'p_sea',cry:'p_cry',mech:'p_mech',gar:'p_gar'})[pc]||'';if(C.loc&&now()<C.loc.u)return C.loc.k}catch(e){}return''}
function locDraw(nc,I,hx,gy,T){const k=locNow();if(!k)return;const W=I.OW,H=I.OH,t=(T|0);
 if(C.full&&C.full===k){fullTop(nc,I,k,t);return}
 if(k==='prison'){box(nc,0,0,W,H,'#0c0c14',.45);for(let x=6;x<W;x+=16)box(nc,x,0,3,gy,'#3a3a46');box(nc,0,18,W,3,'#4a4a56');box(nc,0,gy-22,W,3,'#4a4a56');box(nc,cl(hx+40,4,W-30),gy-56,22,14,'#8a9ab8',.35);for(let x=0;x<3;x++)box(nc,cl(hx+44,4,W-30)+x*6,gy-56,2,14,'#3a3a46')}
 else if(k==='cave'){box(nc,0,0,W,H,'#08060a',.55);for(let i=0;i<W;i+=10){const h=8+((i*37)%17);box(nc,i,0,10,h,'#241c1a');box(nc,i,h,10,3,'#30262a')}[[cl(hx-60,4,W-8),gy-40],[cl(hx+56,4,W-8),gy-40]].forEach(([x,y])=>{box(nc,x,y,3,12,'#4a3420');const f=(t+x)%6<3;box(nc,x-1,y-5,5,5,f?'#ffb040':'#ff7a20');box(nc,x,y-8,3,3,'#ffd070',f?.9:.5);box(nc,x-10,y-14,23,22,'#ff9a30',.08)})}
 else if(k==='court'){box(nc,0,0,W,gy,'#1a0e0e',.3);for(const x of [cl(hx-90,0,W),cl(hx-50,0,W),cl(hx+44,0,W),cl(hx+84,0,W)]){if(x>W-10)continue;box(nc,x,14,8,gy-14,'#7a2a22');box(nc,x-2,12,12,4,'#c8a040');box(nc,x-2,gy-4,12,4,'#c8a040')}box(nc,cl(hx-30,0,W),gy-2,60,3,'#8a1a1a');box(nc,0,8,W,4,'#5a1a14')}
 else if(k==='ship'){box(nc,0,0,W,H,'#060a14',.6);const wx=cl(hx-110,6,W-90),wy=Math.max(4,gy-64),ww=80,wh=30;box(nc,wx-2,wy-2,ww+4,wh+4,'#3a4458');box(nc,wx,wy,ww,wh,'#02040a');for(let i=0;i<18;i++){const sx=wx+((i*53+t)%ww),sy=wy+((i*29)%wh);box(nc,sx,sy,1,1,i%5?'#c8d8ff':'#ffe8a0')}for(let x=0;x<W;x+=24)box(nc,x,gy-30,1,30,'#2a3448');box(nc,0,gy-30,W,1,'#2a3448');box(nc,cl(hx+50,4,W-12),gy-20,6,3,(t%8<4)?'#40ff90':'#1a6040')}
 else if(k==='alley'){for(let i=0;i<4;i++){const y=gy-14-i*14,o=((t/3+i*40)|0)%(W+80)-80;box(nc,o,y,120,8,'#c8ccd0',.16);box(nc,o-W/2,y+4,90,6,'#c8ccd0',.12)}const lx=cl(hx+58,4,W-10);box(nc,lx,gy-46,2,46,'#2a2a30');box(nc,lx-3,gy-50,8,5,'#3a3a40');box(nc,lx-1,gy-46,4,3,'#ffd890');box(nc,lx-14,gy-56,30,30,'#ffd890',.07)}
 else if(k==='shelter'){for(let y=gy-48;y<gy;y+=8){box(nc,0,y,W,6,'#4a3a2a',.55);box(nc,0,y+6,W,2,'#2a1e14',.55)}for(const x of [cl(hx-70,0,W-20),cl(hx+50,0,W-20)]){box(nc,x,gy-14,18,14,'#6a5032');box(nc,x,gy-14,18,2,'#8a6a42');box(nc,x+8,gy-14,2,14,'#4a3420')}}
 else if(k==='heaven'){box(nc,0,0,W,gy,'#fff2c8',.12);for(let i=0;i<6;i++){const cx=((i*71+t/4)|0)%(W+40)-20,cy=10+((i*23)%30);box(nc,cx,cy,26,5,'#ffffff',.55);box(nc,cx+5,cy-3,14,4,'#ffffff',.55)}const gx=cl(hx-34,4,W-72);box(nc,gx,gy-50,6,50,'#c84a2a');box(nc,gx+62,gy-50,6,50,'#c84a2a');box(nc,gx-6,gy-54,80,5,'#d8a030');box(nc,gx-2,gy-46,72,3,'#c84a2a')}
 else if(k==='sea'||k==='p_sea'){const by=gy-10;for(let r=0;r<4;r++){const y=by+r*4,o=((t/2+r*9)|0)%12;for(let x=-12+o;x<W;x+=12)box(nc,x,y,7,2,r%2?'#3a6aa0':'#5a8ac8',.85)}box(nc,0,by-2,W,2,'#8ab8e8',.5)}
 else if(k==='space'){box(nc,0,0,W,H,'#02030a',.78);for(let i=0;i<40;i++){const sx=(i*67)%W,sy=(i*41)%(gy-4);box(nc,sx,sy,1,1,((t>>2)+i)%9?'#c8d4ff':'#ffffff')}const px=cl(hx-120,4,W-60),py=gy-34;for(let r=0;r<12;r++){const w2=Math.round(Math.sqrt(144-(r-6)*(r-6))*3);box(nc,px+30-w2,py+r*3,w2*2,3,r<4?'#3a7ac8':r<9?'#2a5a9a':'#1a3a6a')}box(nc,px+18,py+8,14,5,'#4aa05a',.8);box(nc,0,gy-1,W,2,'#1a2030')}
 else if(k==='waste'){box(nc,0,0,W,gy,'#a0502a',.22);for(let x=0;x<W;x+=14){const h=6+((x*31)%22);box(nc,x,gy-h-6,10,h,'#3a2a24',.8);if((x*7)%3===0)box(nc,x+3,gy-h-10,3,4,'#3a2a24',.8)}for(let i=0;i<10;i++){const dx=((i*53+t)%(W+20))-10,dy=gy-8-((i*13)%40);box(nc,dx,dy,2,1,'#d8a070',.6)}box(nc,0,gy-4,W,4,'#6a4028',.5)}
 else if(k==='p_ice'){box(nc,0,0,W,gy,'#a8d0f0',.22);for(let x=0;x<W;x+=22){const h=5+((x*17)%9);box(nc,x,gy-h,18,h,'#e8f4ff',.85)}for(let x=8;x<W;x+=30)box(nc,x,0,3,6+((x*11)%8),'#d8ecff',.8);const lx=cl(hx+60,4,W-10);box(nc,lx,gy-30,2,30,'#5a6a7a');box(nc,lx-2,gy-34,6,4,(t%10<5)?'#fff8a0':'#506070')}
 else if(k==='p_cry'){box(nc,0,0,W,gy,'#c890e8',.14);for(let x=4;x<W;x+=26){const h=10+((x*23)%18);box(nc,x,gy-h,4,h,'#b07ae0',.85);box(nc,x+4,gy-h+4,3,h-4,'#e0b8ff',.85);box(nc,x+1,gy-h-3,2,3,'#f4e0ff',((t>>2)+x)%7?.5:1)}box(nc,0,gy-3,W,3,'#d8b0a0',.5)}
 else if(k==='p_mech'){box(nc,0,0,W,H,'#2a2e34',.35);for(let x=0;x<W;x+=34){box(nc,x,gy-40,14,40,'#3a4048',.85);box(nc,x+3,gy-34,8,4,((t>>3)+x)%5?'#1a2028':'#ff5040',.9);box(nc,x+14,gy-22,20,3,'#4a5058',.85)}box(nc,0,gy-44,W,2,'#4a5058',.6)}
 else if(k==='p_gar'){box(nc,0,0,W,gy,'#3aa050',.14);for(const sx of [0,W-18]){for(let y=0;y<gy;y+=6)box(nc,sx+((y*7)%6),y,12,5,(y/6)%2?'#2a7a3a':'#3a9a4a',.85)}for(let i=0;i<12;i++){const fx=(i*47)%W,fy=gy-10-((i*29+(t>>1))%60);box(nc,fx,fy,2,2,'#d0ffa0',.7)}}
 else if(k==='lab'){box(nc,0,0,W,H,'#0a1a14',.35);for(const x of [cl(hx-80,0,W-14),cl(hx+60,0,W-14)]){box(nc,x,gy-44,12,44,'#2a3a3a');box(nc,x+2,gy-40,8,34,'#40c890',.45);const b=(t+x)%14;box(nc,x+4,gy-10-b*2,2,2,'#b0ffd8',.8)}box(nc,0,gy-50,W,1,'#3a5a50')}}
// =====================================================================
// ค3. ฉากเต็มจอของสถานที่นอกโลก (ทะลุฟ้า: อวกาศ · ยาน · นอกกำแพง · ดาว 5 ดวง)
//     วาดแทนฉากเมืองทั้งฉากลงผืนต้นฉบับ (หน่วยฉาก 160×56 · พื้น y=47) แล้ววาดตัวละครกลับเข้าไป
//     ชั้นบน (locDraw) เติมแค่ส่วนฟ้าที่ยื่นเกินผืน + ประกายที่ไม่ผ่านชุดสี
// =====================================================================
const FULL={space:1,ship:1,waste:1,p_ice:1,p_sea:1,p_cry:1,p_mech:1,p_gar:1};
const FULL_NO={death:1,cradle:1,birth:1,wedding:1};
const FTOP={space:'#04041a',ship:'#141a28',waste:'#3a1c14',p_ice:'#0a1a3a',p_sea:'#1a1040',p_cry:'#120824',p_mech:'#2a1a14',p_gar:'#0a2a2a'};
const fA=(a,fn)=>{const o=g.globalAlpha;g.globalAlpha=a;try{fn()}finally{g.globalAlpha=o}};
// ไล่สีเป็นแถบ + แถวรอยต่อแบบดิเธอร์
function fBand(y0,y1,cs){const n=cs.length,h=(y1-y0)/n;for(let i=0;i<n;i++)P(0,y0+i*h,SW,h+1,cs[i]);for(let i=1;i<n;i++){const y=Math.round(y0+i*h)-1;for(let x=i&1;x<SW;x+=2)P(x,y,1,1,cs[i])}}
// วงกลมแบบแถว (cf(dy) คืนสีของแถว) · clipY = ไม่วาดต่ำกว่าเส้นนี้
function fDisc(cx,cy,r,cf,clipY){for(let dy=-r;dy<=r;dy++){const y=cy+dy;if(clipY!=null&&y>=clipY)break;const w=Math.round(Math.sqrt(r*r-dy*dy));if(w<=0)continue;P(cx-w,y,w*2,1,typeof cf==='function'?cf(dy,w):cf)}}
function fStars(n,seed,ymax,f,cols){for(let i=0;i<n;i++){const x=(srand(seed+i)*SW)|0,y=(srand(seed+i*3+1)*ymax)|0,tw=((f>>1)+i*5)%23;if(tw===0)continue;P(x,y,i%11===0?1.5:.5,i%11===0?1.5:.5,(cols||['#c8d4ff','#ffffff','#ffe8c0'])[i%3])}}
// ผลึกทรงแหลม: ซีกซ้ายสว่าง ซีกขวาเงา ขอบไฮไลต์
function fCrys(x,base,h,w,c1,c2,c3){for(let i=0;i<h;i++){const ww=Math.max(.5,w*Math.min(1,(i+1)/(h*.45)));const y=base-h+i;P(x-ww,y,ww,1,c1);P(x,y,ww,1,c2)}P(x-.5,base-h,.5,h*.6,c3)}
// เนบิวลา: จุดดิเธอร์หนาแน่นตรงกลาง จางออกขอบ (ไม่ใช้ alpha เพราะผ่านชุดสีแล้วเป็นวงทึบ)
function fNeb(cx,cy,r,c,sd){for(let y=-r;y<=r;y++)for(let x=-r*1.6;x<=r*1.6;x++){const d=Math.sqrt((x/1.6)*(x/1.6)+y*y)/r;if(d>1)continue;const n=srand(sd*97+(cx+x)*13+(cy+y)*7);if(n>1.1-d*1.05&&((x+y)&1)===0)continue;if(n<d*.9)continue;P(cx+x,cy+y,1,1,c)}}
const FSC={
 space(f){fBand(0,48,['#04041a','#080828','#100e38','#1a1244','#24164e']);
  fNeb(42,18,16,'#2e1c5a',3);fNeb(58,12,10,'#1c2e66',5);fNeb(30,24,8,'#4a1c4e',7);fNeb(44,17,6,'#5a3a8a',9);
  fStars(80,11,46,f);
  // ดาวเคราะห์มีวงแหวน
  const cx=124,cy=16,r=11;P(cx-19,cy+1,38,1,'#a88a5a');fDisc(cx,cy,r,(dy,w)=>dy<-6?'#f0c890':dy<-2?'#d8a060':dy<3?'#e8b878':dy<7?'#b87a48':'#8a5a38');
  for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(r*r-dy*dy));P(cx+w-3,cy+dy,3,1,'#5a3a2a')}P(cx-19,cy+2,38,1,'#d8c098');P(cx-21,cy+3,6,1,'#a88a5a');P(cx+15,cy+3,6,1,'#a88a5a');
  fDisc(26,9,3,(dy)=>dy<0?'#c8c8d8':'#8a8a9a');P(26,8,1,1,'#6a6a7a');
  if(f%70<8){const k=f%70;for(let i=0;i<6;i++)P(70+k*6-i*2,6+k*2-i*.7,1,.5,i?'#a8c8ff':'#ffffff')}
  // ดาดฟ้าสถานี
  P(0,47,SW,9,'#262c40');P(0,47,SW,1,'#6a7a9a');P(0,48,SW,.5,'#3a4460');for(let x=8;x<SW;x+=18)P(x,48,.5,8,'#1a1e2e');
  const gl=(f>>2)%2?'#40d8ff':'#2aa0d0';P(0,51,SW,.5,gl);
  for(let x=6;x<SW;x+=22){P(x,38,1,9,'#5a6a88');P(x,38,1,.5,'#a8b8d8')}P(0,38,SW,1,'#6a7898');P(0,41,SW,.5,'#4a5670')},
 ship(f){P(0,0,SW,56,'#141a28');P(0,0,SW,6,'#1e2638');for(let x=10;x<SW;x+=24)P(x,4,10,1,(f>>3)%2&&x===58?'#6a8ab0':'#a8d8ff');
  P(12,8,136,31,'#3a4660');P(14,10,132,27,'#02040e');
  // ดาวพุ่ง (ยานกำลังแล่น)
  for(let i=0;i<34;i++){const sp=.6+srand(i+7)*2.4,len=2+sp*2.5,y=10+((srand(i+3)*26)|0),x=14+(((srand(i)*132-f*sp)%132)+132)%132;P(x,y,Math.min(len,146-x),.5,i%6?'#c8d8ff':'#ffe8a0')}
  fDisc(80,58,26,(dy)=>dy<-23?'#8ac8ff':dy<-20?'#3a7ac8':'#2a5aa8',37);fA(.8,()=>{P(64,33,10,2,'#4aa05a');P(90,34,8,2,'#4aa05a')});
  P(58,10,2,27,'#3a4660');P(102,10,2,27,'#3a4660');P(14,10,132,.5,'#5a6a88');
  // คอนโซล
  P(2,38,30,9,'#2a3448');P(2,38,30,1,'#4a5a78');for(let i=0;i<4;i++)P(5+i*6,41,4,2,['#40d8a0','#2a6a8a','#40d8a0','#2a6a8a'][(i+(f>>3))%4]);P(5,44,2,1,(f>>2)%2?'#ff5040':'#5a2020');P(9,44,2,1,'#ffd040');
  P(128,38,30,9,'#2a3448');P(128,38,30,1,'#4a5a78');fDisc(143,42,3,'#0a2a20');const a=f*.25;P(143+Math.cos(a)*2.5,42+Math.sin(a)*2.5,1,1,'#40ff90');P(143,42,.5,.5,'#40ff90');
  P(0,47,SW,9,'#1a2030');P(0,47,SW,.5,'#3a4a68');for(let x=0;x<SW;x+=12)P(x,47,.5,9,'#242c40');P(0,52,SW,.5,'#242c40');P(40,49,80,.5,(f>>2)%2?'#2a8ac8':'#1a5a88')},
 waste(f){fBand(0,40,['#3a1c14','#552818','#743620','#94482a','#b06436']);
  fDisc(40,15,7,'#b8683c');fDisc(40,15,5,'#f4d0a0');P(37,13,2,1,'#fff0d0');
  const sk=(x0,c,hs,seed)=>{for(let x=x0,i=0;x<SW+10;i++){const w=7+((srand(seed+i)*9)|0),h=hs[0]+((srand(seed+i*2)*hs[1])|0);P(x,40-h,w,h,c);if(srand(seed+i*5)>.5)P(x+w-3,40-h-2,2,2,c);if(srand(seed+i*7)>.6)P(x+2,40-h,2,3,'#b06436');x+=w+1+((srand(seed+i*3)*4)|0)}};
  sk(-4,'#5a3024',[10,14],31);sk(2,'#3a1e18',[6,10],57);
  for(let i=0;i<3;i++){const y=26+i*6,o=((f*.6+i*50)%(SW+60))-60;fA(.18,()=>P(o,y,70,3,'#d8a070'))}
  P(0,40,SW,16,'#6a3e24');fBand(42,56,['#6a3e24','#5a3420','#4a2a1a']);P(0,40,SW,.5,'#8a5432');
  [[18,44,10],[60,50,14],[104,45,8],[140,52,12]].forEach(([x,y,w])=>{P(x,y,w,.5,'#3a2214');P(x+w,y,.5,2,'#3a2214')});
  [[8,46],[34,45],[148,46]].forEach(([x,y])=>{P(x,y-2,5,3,'#4a3028');P(x+1,y-3,3,1,'#5a3a2e')});
  P(116,41,18,5,'#5a3a2a');P(119,38,10,3,'#4a2e22');P(121,39,6,2,'#2a1a14');P(118,46,3,2,'#1a1210');P(129,46,3,2,'#1a1210');P(116,43,18,.5,'#8a5432');
  P(96,30,1,17,'#4a3028');P(92,30,9,4,'#4a6a5a');P(93,31,7,1,'#7a9a8a');
  for(let i=0;i<16;i++){const x=(srand(i+90)*SW+f*(.8+srand(i)*.8))%SW,y=20+srand(i+40)*28;P(x,y,1,.5,'#e8b080')}},
 p_ice(f){fBand(0,42,['#070c2c','#0c1646','#142262','#20327e','#34489a','#5a70b8']);fStars(30,21,18,f,['#e8f4ff','#ffffff','#c8e0ff']);
  const ay=x=>7+Math.sin(x*.06+f*.12)*3+Math.sin(x*.15)*1.2;fA(.32,()=>{for(let x=0;x<SW;x+=2)P(x,ay(x),2,5,'#40f0a0')});fA(.22,()=>{for(let x=0;x<SW;x+=2)P(x,ay(x)+5,2,3,'#a070ff')});
  fDisc(132,8,4,(dy)=>dy<-1?'#ffffff':'#d8e4f8');P(133,7,1,1,'#b8c8e0');fDisc(114,5,2,'#c8d8f0');
  const mt=(x,w,h,c,s)=>{for(let i=0;i<h;i++){const ww=w*(i+1)/h;P(x-ww/2,42-h+i,ww,1,c);if(i<h*.35)P(x-ww/2,42-h+i,ww*.55,1,s)}};
  mt(20,46,18,'#5a6cb0','#e8f4ff');mt(64,60,24,'#43549c','#f4faff');mt(112,50,20,'#5a6cb0','#e8f4ff');mt(150,40,15,'#43549c','#e8f4ff');
  P(0,42,SW,14,'#cfe4f6');P(0,42,SW,1,'#f4faff');P(0,47,SW,.5,'#b8d4ec');[[10,50,20],[70,53,30],[120,49,24]].forEach(([x,y,w])=>P(x,y,w,1,'#a8c8e4'));
  [[16,9],[22,13],[28,8],[134,11],[141,15],[147,9]].forEach(([x,h])=>fCrys(x,47,h,2,'#bfe8ff','#7ab8e0','#ffffff'));
  P(104,30,1,17,'#5a6a7a');P(102,28,5,2,'#3a4a5a');const on=f%10<5;P(103,27,3,1,on?'#fff8a0':'#506070');if(on)fA(.25,()=>fDisc(104.5,27.5,4,'#fff8a0'));
  for(let i=0;i<34;i++){const x=(srand(i+200)*SW+f*.25+Math.sin(f*.1+i)*2)%SW,y=(srand(i+300)*56+f*(.4+srand(i)*.5))%47;P(x,y,.5,.5,'#ffffff')}},
 p_sea(f){fBand(0,32,['#140c36','#2a1450','#4a1c62','#7a2a6a','#b04460','#e07850']);fStars(18,41,12,f);
  fDisc(50,32,20,(dy)=>dy<-16?'#f8dcb8':dy<-11?'#f0c8a0':dy<-6?'#d8a888':'#e8bc98',32);fA(.3,()=>fDisc(50,32,23,'#ffb080',32));fA(.35,()=>{P(36,20,28,1,'#c8907a');P(32,25,36,1,'#c8907a')});
  fDisc(130,8,2,'#f0e0ff');fDisc(140,13,1.5,'#d8c8f0');
  fBand(32,56,['#24306a','#1e3c78','#1a4a86','#1a5490']);P(0,32,SW,.5,'#f0a070');
  for(let r=0;r<8;r++){const y=33+r*3,sp=.4+r*.15,o=(f*sp+r*7)%14;for(let x=-14+o;x<SW;x+=14)P(x,y,4+r*.6,.5,r%2?'#5a8ac8':'#8ab8f0')}
  for(let y=33;y<46;y+=2)if((y+(f>>1))%3)P(46+Math.sin(y+f*.3)*2,y,8-(y-33)*.3,.5,'#f0b080');
  const fx=((f*.5)%240)-40;if(fx>0&&fx<SW){P(fx,38,6,2,'#1a2440');P(fx+2,36,2,2,'#1a2440');P(fx+6,39,3,.5,'#8ab8f0')}
  P(36,47,88,3,'#4a5468');P(36,47,88,.5,'#8a98b0');P(36,50,88,.5,'#2a3040');for(const x of [42,80,116]){P(x,50,2,6,'#3a4254');P(x,52+((f>>2)%2)*.5,4,.5,'#8ab8f0')}
  for(let x=40;x<124;x+=14)P(x,48,1,.5,(f>>2)%2?'#40d8ff':'#2a8ac8')},
 p_cry(f){fBand(0,44,['#0e061e','#180a30','#241044','#341858','#4a2470']);fStars(36,61,26,f,['#f4e0ff','#ffffff','#d8b8ff']);
  fA(.3,()=>fDisc(30,11,9,'#f0a0e0'));fDisc(30,11,6,(dy)=>dy<0?'#f8d0f4':'#e0b0e8');P(28,10,2,1,'#c890d0');
  for(let i=0;i<10;i++){const x=8+i*16+((srand(i+5)*6)|0);fCrys(x,44,6+((srand(i)*10)|0),2.5,'#3a2060','#2a1648','#5a3a88')}
  P(0,44,SW,12,'#3a1e58');P(0,44,SW,1,'#6a3a98');P(0,47,SW,9,'#2e1848');
  [[14,30,6],[128,34,7],[100,18,4],[44,14,3.5],[148,12,3],[30,9,2.5],[84,8,2.5]].forEach(([x,h,w],i)=>{fCrys(x,47,h,w,'#c890f0','#8a50c8','#f4e0ff');const tw=((f>>1)+i*4)%12;if(tw<3){P(x-1,47-h-2,2,.5,'#ffffff');P(x-.25,47-h-3,.5,2,'#ffffff')}});
  fA(.25,()=>{P(6,47,22,1,'#e0a8ff');P(118,47,22,1,'#e0a8ff')});
  [[60,52],[70,50],[90,53],[108,51]].forEach(([x,y])=>{P(x,y,1.5,1,'#b07ae0');P(x+.5,y-1,.5,1,'#e0c0ff')});
  for(let i=0;i<14;i++){const x=srand(i+500)*SW,y=46-((srand(i+520)*44+f*(.3+srand(i)*.3))%44);P(x,y,.5,.5,i%2?'#f4e0ff':'#c890f0')}},
 p_mech(f){fBand(0,36,['#24160f','#3a2214','#56301a','#78421e','#9a5626']);
  fA(.35,()=>fDisc(118,12,7,'#ffb050'));fDisc(118,12,4,'#ffd090');
  const fac=[[0,18,20],[22,26,12],[40,14,28],[70,22,18],[96,30,10],[110,18,22],[138,22,16]];
  fac.forEach(([x,w,h])=>{P(x,36-h,w,h,'#1e1a1e');for(let i=2;i<w-2;i+=5)P(x+i,38-h+2,2,1,((f>>3)+i+x)%7?'#3a2a22':'#ffb040')});
  [[10,34],[52,30],[116,32]].forEach(([x,h],i)=>{P(x,36-h,3,h,'#2a2428');P(x-.5,36-h,4,1,'#3a3438');P(x+1,36-h-1,1,1,(f+i*3)%8<4?'#ff3a30':'#5a1a18');for(let k=0;k<4;k++){const t=((f*.5+k*9+i*5)%36),r=1+t*.12;fA(.45-t*.011,()=>fDisc(x+1.5+t*.5,36-h-2-t*.5,r,'#6a5a58'))}});
  const gx=136,gy=22,gr=9,a0=f*.05;fA(.9,()=>{fDisc(gx,gy,gr,'#3a3438');for(let i=0;i<10;i++){const a=a0+i*Math.PI/5;P(gx+Math.cos(a)*(gr+1)-1,gy+Math.sin(a)*(gr+1)-1,2,2,'#3a3438')}fDisc(gx,gy,3,'#1e1a1e');P(gx-.5,gy-.5,1,1,'#5a5458')});
  P(0,30,SW,2,'#5a5048');P(0,30,SW,.5,'#8a7a68');for(let x=12;x<SW;x+=26)P(x,29.5,2,3,'#6a5e52');
  P(0,36,SW,11,'#2a2428');for(let x=4;x<SW;x+=20){P(x,38,12,8,'#34302e');P(x+2,40,8,1,'#4a4440');P(x+5,42,2,2,((f>>2)+x)%6?'#3a3a40':'#40ff90')}
  P(0,47,SW,4,'#2a2a30');for(let x=-((f*1.5)%8);x<SW;x+=8)P(x,47,4,4,'#3e3e46');P(0,47,SW,.5,'#6a6a72');P(0,51,SW,5,'#1a1a20');
  for(let x=-((f*.5)%8);x<SW;x+=8){P(x,52,4,1.5,'#e8c020');P(x+4,52,4,1.5,'#1a1a1a')}
  if(f%30<3){const sx=70+(f%30)*6;for(let i=0;i<4;i++)P(sx+i,40-i*1.5,.5,.5,'#ffe060')}},
 p_gar(f){fBand(0,44,['#06201e','#0c302a','#144236','#1e5842','#2e6e4e']);fStars(14,71,14,f,['#e8fff0','#ffffff','#d0ffd8']);
  fDisc(124,10,5,(dy)=>dy<0?'#f0ffd8':'#d0e8b8');fDisc(110,6,2,'#c8f0e0');
  for(let x=0;x<SW;x+=3){const h=4+((srand(x+700)*6)|0);P(x,44-h,3,h,'#1e4e36')}
  const mush=(x,h,r,cap,dot,glow)=>{P(x-1.5,47-h,3,h,'#d8ccb0');P(x-1.5,47-h,1,h,'#f0e8d0');fDisc(x,47-h,r,(dy)=>dy<-r*.4?cap[0]:cap[1],47-h+1);fA(.35,()=>P(x-r+1,47-h+1,r*2-2,1.5,glow));P(x-r*.5,47-h-r*.6,1.5,1,dot);P(x+r*.3,47-h-r*.4,1,1,dot)};
  mush(18,22,9,['#e05a9a','#b03a7a'],'#ffe0f0','#ff8ad0');mush(138,28,11,['#3ac8b8','#2a9a8a'],'#e0fff8','#80ffe8');mush(44,10,5,['#f0a040','#c07a2a'],'#fff0c8','#ffd080');mush(112,13,6,['#a070e0','#7a4ac0'],'#f0e0ff','#d0a8ff');
  for(const vx of [4,30,70,96,154]){const L=8+((srand(vx)*14)|0);for(let y=0;y<L;y++)P(vx+Math.sin(y*.5+f*.08)*.8,y,1,1,y%3?'#2a8a4a':'#3aa05a');P(vx-.5,L,2,1.5,vx%2?'#ff8ad0':'#f0e060')}
  P(0,47,SW,9,'#1e6a32');P(0,47,SW,1,'#3a9a4a');P(0,51,SW,5,'#18582a');
  for(let x=2;x<SW;x+=5){const h=1+((srand(x+40)*2.5)|0);P(x,47-h,1,h,'#4ab05a')}
  [[8,'#f0e060'],[56,'#ff8ad0'],[76,'#80ffe8'],[100,'#f0e060'],[150,'#ff8ad0']].forEach(([x,c])=>{P(x,45,.5,2,'#3a9a4a');P(x-.5,44.5,1.5,1,c)});
  for(let i=0;i<20;i++){const x=(srand(i+800)*SW+Math.sin(f*.07+i)*3)%SW,y=46-((srand(i+820)*44+f*(.2+srand(i)*.3))%44);P(x,y,.5,.5,i%3?'#d0ffa0':'#ffe0f8')}}
};
function fullHost(ctx,type){C.full='';const k=locNow();if(!FULL[k]||FULL_NO[type]||!FSC[k])return false;
 const ps=ctx.canvas.width/SW,f=frame|0,me=curMe,mx=cl(Math.round(meX||76),18,142),Y=47;
 ctx.setTransform(ps,0,0,ps,0,0);g=ctx;PS=ps;ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;
 FSC[k](f);C.full=k;
 if(!me)return false;
 if(type==='fight'){person(56,Y,me,'stand');const d=sceneEvt&&sceneEvt.data;
  if(d&&d.beast){const eb=d.beast,es=eb.k==='bird'||eb.k==='bug'?1.05:1.2;try{bFlip(()=>drawBeast(g,eb,Math.round(98-16*es),Math.round(Y-22*es),es,frame),98)}catch(e){}}
  else person(96,Y,(d&&d.en)||{age:30,g:'ชาย',skin:'#c8a888',hair:'#111',robe:'#2a2a2a',belt:'#a01020',sword:true},'stand')}
 else{person(mx,Y,me,type==='road'&&f%8<4?'walk':'stand');try{if(typeof petSprite==='function')petSprite(mx+12,Y)}catch(e){}}
 return false}
EXT.host.unshift(fullHost);
// ส่วนฟ้าที่ยื่นเกินผืนต้นฉบับ (จอสูง) + ประกายสว่างที่ไม่ผ่านชุดสี
function fullTop(nc,I,k,t){const W=I.OW,top=Math.max(0,Math.round(I.top||0));if(top>0){box(nc,0,0,W,top,FTOP[k]||'#000');if(k!=='ship'&&k!=='waste'&&k!=='p_mech')for(let i=0;i<Math.min(60,top);i++){const x=(i*67+13)%W,y=(i*29)%top;if(((t>>2)+i)%9)box(nc,x,y,1,1,'#c8d4ff',.8)}}
 const sx=x=>x*2-I.x0,sy=y=>y*2+I.oy;
 if(k==='space'&&((t>>2)%5)===0)box(nc,sx(26)-1,sy(9)-1,2,2,'#ffffff',.6);
 if(k==='p_ice'){const on=(t%10)<5;if(on)box(nc,sx(103)-3,sy(27)-3,12,8,'#fff8a0',.12)}
 if(k==='p_cry')for(const [x,h] of [[14,30],[128,34]])if(((t>>1)+x)%12<3)box(nc,sx(x)-1,sy(47-h)-4,2,2,'#ffffff',.9)}
// =====================================================================
// ค. ร่องรอยสถานที่ · หลุมศพ
// =====================================================================
function placeMark(k){try{const P=S.pxeP=S.pxeP||[];const loc=k==='burn'?'road':'village';P.push({k,loc,a:S.age|0});while(P.length>4)P.shift()}catch(e){}}
function placeDraw(nc,I,hx,gy,type){const P=S.pxeP;if(!P||!P.length)return;const a=S.age|0;
 for(const p of P){const yrs=a-p.a;if(yrs>8)continue;const ok=p.k==='burn'?/road|peak|waterfall|farm/.test(type):/village|market|farm/.test(type);if(!ok)continue;
  if(p.k==='burn'){const n=yrs<3?3:yrs<6?2:1;for(let i=0;i<n;i++){const px=cl([hx-58,hx+52,hx-84][i],0,I.OW-20);blit(nc,SP.stump,px,gy-18,0,{a:yrs<2?'#1a1412':'#3a2a1a',b:'#2a2a22'});if(yrs>=4)box(nc,px+8,gy-24,4,4,'#5ab050')}}
  else{const st=yrs<2?0:yrs<5?1:2,px=cl(hx-80,0,I.OW-40),py=gy-24;if(st===2)continue;box(nc,px,py+8,32,16,'#8a7050');box(nc,px+12,py+14,8,10,'#2a1a10');
   if(st===0){box(nc,px+20,py+8,12,8,'#2a2420');box(nc,px,py+4,14,4,'#3a2a20');box(nc,px+4,py+1,4,3,'#3a2a20');for(let i=0;i<3;i++){const yy=py-((I.T*.8+i*7)%16);box(nc,px+22+i*2,yy,3,3,'#5a5a5a',.5)}}
   else{box(nc,px-2,py+2,36,6,'#6a4a2a');box(nc,px+2,py-6,2,30,'#a88050');box(nc,px+28,py-6,2,30,'#a88050');box(nc,px+2,py+2,28,2,'#a88050')}}}}
function graveDraw(nc,I,hx,gy,type){const G=S.pxeG;if(!G||!G.length)return;const a=S.age|0,w=I.w;
 if(type==='home'){const D=MOD(w)?SP.photo:SP.tablet,px=cl(hx+44,0,I.OW-20),py=gy-40;box(nc,px-4,py+16,G.length*10+8,2,'#4a2a12');G.slice(-3).forEach((z,i)=>{blit(nc,D,px+i*10,py,0);if(anniv(z,a)){box(nc,px+i*10+6,py-6-((I.T|0)%6),1,4,'#c8c8c8',.6);box(nc,px+i*10+6,py+12,1,4,'#ff6a3a')}});return}
 if(!/farm|village|road/.test(type)||MOD(w))return;const gv=PROP.grave;if(!gv)return;G.slice(-3).forEach((z,i)=>{const px=cl(I.OW-18-i*18,0,I.OW-16);if(Math.abs(px-hx)<30)return;blit(nc,{f:gv.f},px,gy-gv.h*2,0,gv.c);if(anniv(z,a)){const fl=PROP.flower;if(fl)blit(nc,{f:fl.f},px-14,gy-fl.h*2,0,fl.c)}})}
const anniv=(z,a)=>{const d=a-(z.a|0);return d===1||(d>0&&d%5===0)};
function graveAdd(n,r){try{const G=S.pxeG=S.pxeG||[];if(G.some(z=>z.n===n))return;G.push({n,r,a:S.age|0});while(G.length>6)G.shift()}catch(e){}}
function known(){const L=[];try{(S.parents||[]).forEach(p=>p&&p.n&&L.push([p.n,p.role||'พ่อแม่',p.alive!==false]))}catch(e){}try{(S.children||[]).forEach(c=>c&&c.n&&L.push([c.n,'ลูก',c.alive!==false]))}catch(e){}return L}
function aliveScan(){try{const K=S.pxeK=S.pxeK||{};for(const [n,r,al] of known()){if(al)K[n]=1;else if(K[n]){delete K[n];graveAdd(n,r)}}}catch(e){}}

// =====================================================================
// ง. ความทรงจำ · กลับที่เดิม · ชาติก่อน (วาดบนจอแสดงผลโดยตรง)
// =====================================================================
const FL={k:'',t0:0,u:'',cap:''};
function albumPick(old){const A=(S.album||[]).filter(z=>z&&z.u&&(S.age|0)-(z.a|0)>=(old?0:3));if(!A.length)return null;return old?A[0]:A[(Math.random()*A.length)|0]}
function memGo(){const z=albumPick(0);if(!z)return;FL.k='mem';FL.t0=now();FL.u=z.u;FL.cap=`ความทรงจำ · อายุ ${z.a}`;img(z.u)}
function backGo(){const z=albumPick(1);if(!z)return;FL.k='back';FL.t0=now();FL.u=z.u;FL.cap=`ตอนนั้น · อายุ ${z.a}`;img(z.u)}
function pastGo(){const L=LSg('murim_pxsLast',null);if(!L||!L.u)return;FL.k='past';FL.t0=now();FL.u=L.u;FL.cap=`ชาติก่อน · ${String(L.n||'').slice(0,18)}`;img(L.u)}
const DUR={mem:6000,back:6500,past:2200};
EXT.fin.push((vc,OW,OH,U)=>{if(!FL.k)return;const el=now()-FL.t0,d=DUR[FL.k];if(el>d){FL.k='';return}const im=img(FL.u);if(!im)return;const W=OW*U,Hh=OH*U,k=VIEW.rw?W/VIEW.rw:2,bt=(VIEW.bandT||0)*U,bb=(VIEW.bandB||OH)*U,band=bb-bt;
 const p=el<500?el/500:el>d-600?(d-el)/600:1;vc.save();vc.imageSmoothingEnabled=false;const txt=(s,x,y,al)=>{vc.font=`bold ${Math.round(11*k)}px sans-serif`;vc.textAlign=al||'left';vc.lineWidth=Math.max(2,2.5*k);vc.strokeStyle='#000';vc.strokeText(s,x,y);vc.fillStyle='#fff';vc.fillText(s,x,y)};
 if(FL.k==='mem'){const w=Math.min(W*.4,band*1.1),h=w*84/240,x=6*k,y=bt+5*k;vc.globalAlpha=.62*p;try{vc.filter='sepia(.85) contrast(.9)'}catch(e){}vc.drawImage(im,x,y,w,h);try{vc.filter='none'}catch(e){}vc.globalAlpha=.8*p;vc.strokeStyle='#f0e0c0';vc.lineWidth=Math.max(1,1.5*k);vc.strokeRect(x,y,w,h);vc.globalAlpha=p;txt(FL.cap,x+4*k,y+h-5*k)}
 else if(FL.k==='back'){const sl=el<600?el/600:1,half=W/2*sl,iw=im.naturalWidth,ih=im.naturalHeight,sw=iw/2;try{vc.filter='sepia(.9)'}catch(e){}vc.globalAlpha=p;vc.drawImage(im,iw/4,0,sw*sl,ih,0,bt,half,band);try{vc.filter='none'}catch(e){}vc.fillStyle='#fff4d8';vc.fillRect(half-Math.max(1,k),bt,Math.max(2,2*k),band);txt(FL.cap,6*k,bt+16*k);txt('ตอนนี้',W-6*k,bt+16*k,'right')}
 else if(FL.k==='past'){const f=el<180?1-el/180:0;vc.globalAlpha=(el<180?el/180:p)*.7;try{vc.filter='grayscale(.6) contrast(1.1)'}catch(e){}vc.drawImage(im,0,bt,W,band);try{vc.filter='none'}catch(e){}if(f>0){vc.globalAlpha=f;vc.fillStyle='#fff';vc.fillRect(0,0,W,Hh)}vc.globalAlpha=p;txt(FL.cap,W/2,bt+18*k,'center')}
 vc.restore()});

// =====================================================================
// ก. สถานที่ประจำเส้นเรื่อง (พัง → กำลังซ่อม → สมบูรณ์)
// =====================================================================
function arcDraw(nc,I,hx,gy){const A=C.arc,kind=['house','shrine','bridge','tree'][hsh(A.n)%4],st=A.i>=A.tot?2:A.i<=Math.max(1,Math.floor(A.tot*.4))?0:1,px=cl(hx-96,0,I.OW-46),py=gy,T=I.T;
 const smoke=()=>{for(let i=0;i<3;i++){const yy=py-30-((T*.7+i*8)%18);box(nc,px+16+i*4,yy,4,3,'#4a4a4a',.5)}};
 if(kind==='house'){box(nc,px,py-20,40,20,st===0?'#6a5a4a':'#c8b090');box(nc,px+16,py-12,8,12,'#3a2010');if(st===0){box(nc,px+26,py-20,14,10,'#1a1410');box(nc,px-2,py-24,22,4,'#2a2018');smoke()}else{box(nc,px-4,py-26,48,6,st===2?'#8a2a2a':'#5a3a2a');box(nc,px+2,py-30,36,4,st===2?'#a83a3a':'#6a4a32')}if(st===1){box(nc,px+42,py-34,2,34,'#a88050');box(nc,px-6,py-34,2,34,'#a88050');box(nc,px-6,py-30,50,2,'#a88050')}if(st===2){box(nc,px+4,py-18,4,6,'#ffb04a');box(nc,px+32,py-18,4,6,'#ffb04a')}}
 else if(kind==='shrine'){box(nc,px+8,py-6,24,6,'#7a7a82');box(nc,px+12,py-22,16,16,st===0?'#5a5a5a':'#d8c8a0');box(nc,px+18,py-14,4,8,'#2a1a10');if(st===0){box(nc,px+6,py-26,14,4,'#3a3a3a');smoke()}else{box(nc,px+6,py-28,28,4,st===2?'#3a7a5a':'#4a5a52');box(nc,px+10,py-32,20,4,st===2?'#4a9a6a':'#5a6a62')}if(st===2){box(nc,px+19,py-38,2,6,'#c8a040');box(nc,px+2,py-8,4,8,'#ff9ab0');box(nc,px+34,py-8,4,8,'#ff9ab0')}}
 else if(kind==='bridge'){for(let x=0;x<44;x+=2){const h=Math.round(8*Math.sin(x/44*Math.PI));if(st===0&&x>16&&x<28)continue;box(nc,px+x,py-6-h,2,3,'#8a6a42');if(x%8===0)box(nc,px+x,py-10-h,2,4,'#5a3a22')}box(nc,px+8,py-2,28,2,'#3a6a9a');if(st===1){box(nc,px+18,py-14,2,12,'#a88050');box(nc,px+26,py-14,2,12,'#a88050')}if(st===2){box(nc,px+10,py-20,3,4,'#ff6a3a');box(nc,px+32,py-20,3,4,'#ff6a3a')}}
 else{box(nc,px+18,py-24,6,24,st===0?'#1a1410':'#5a3a22');if(st===0){box(nc,px+12,py-24,6,2,'#1a1410');box(nc,px+24,py-28,6,2,'#1a1410');smoke()}else if(st===1){box(nc,px+14,py-34,14,10,'#4a8a3a');box(nc,px+12,py-4,2,4,'#a88050')}else{box(nc,px+6,py-40,30,18,'#3a8a3a');box(nc,px+10,py-44,22,6,'#5ab050');for(let i=0;i<5;i++)box(nc,px+8+i*6,py-36+(i%2)*6,2,2,'#ff9ab0')}}}

// =====================================================================
// ฉ. อัลบั้ม: ภาพประจำเหตุการณ์ · หายาก · เทียบกับชีวิตก่อน
// =====================================================================
const lifeKey=()=>{try{return String(S.name||'')+'#'+(S.seed|0)}catch(e){return''}};
function rareCount(){return(LSg('murim_pxsRare',{n:0}).n)|0}
function snapEvent(cap,rare,id){try{if(typeof albumSnap!=='function')return;const A=S.album||[],had=A.length&&A[A.length-1].a===(S.age|0);
  if(had){if(rare){const z=A[A.length-1];z.r=1;z.id=id}return}albumSnap(cap);setTimeout(()=>{try{const z=(S.album||[]).slice(-1)[0];if(z&&z.a===(S.age|0)){if(rare)z.r=1;if(id)z.id=id}}catch(e){}},700)}catch(e){}}
function cmpSave(id,ot){setTimeout(()=>{try{const sn=window.__pxSnap&&window.__pxSnap();let u='';if(sn){const c=document.createElement('canvas');c.width=96;c.height=34;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(sn,0,0,96,34);u=c.toDataURL('image/webp',.5);if(u.indexOf('image/webp')<0)u=c.toDataURL('image/jpeg',.6)}
  const M=LSg('murim_pxsEv',{});M[id]={o:ot.slice(0,40),u,a:S.age|0,n:String(S.name||'').slice(0,20),k:lifeKey(),t:Date.now()};const ks=Object.keys(M);if(ks.length>40){ks.sort((a,b)=>(M[a].t||0)-(M[b].t||0)).slice(0,ks.length-40).forEach(k=>delete M[k])}LSs('murim_pxsEv',M)}catch(e){}},900)}
const esc2=s=>String(s||'').replace(/[<>&"]/g,'');

// =====================================================================
// จุดเกาะ
// =====================================================================
try{H.filter('choice','pxe',a=>{try{if(!on()||!a)return a;const t=strip(String(a.title||'')+' '+String(a.text||''));
  if(now()>C.ex){const g2=guess(t);cue(g2.sc,16000,'เดาจากข้อความของเหตุการณ์',g2.why)}
  const m=t.match(/เส้นเรื่อง:\s*([^·]+?)\s*·\s*ตอน\s*(\d+)\/(\d+)/);if(m){C.arc={n:m[1].trim(),i:+m[2],tot:+m[3],until:now()+20000};try{(S.pxeA=S.pxeA||{})[C.arc.n]=C.arc.i}catch(e){}}
  if(C.evId&&now()-C.evT<300&&typeof a.text==='string'){const z=LSg('murim_pxsEv',{})[C.evId];if(z&&z.k!==lifeKey()&&a.text.indexOf('pxeCmp')<0)a=Object.assign({},a,{text:`<div class="pxeCmp">${z.u?`<img src="${z.u}" alt="">`:''}<span>🔁 ชีวิตก่อน (${esc2(z.n)}) เคยเจอเรื่องนี้ตอนอายุ ${z.a|0} และเลือก “${esc2(z.o)}”</span></div>`+a.text})}
 }catch(e){}return a})}catch(e){}
try{H.on('picked','pxe',x=>{try{if(!on()||!x)return;const opt=x.opt||{},ot=strip(opt.t||opt.text||''),t=now();
  if(!(opt.sc&&opt.sc.act)){const P=PX(),r=P&&P.act(ot);if(r){C.act=r.k;C.aT=t;if(r.k==='fight')setMood('fight',3000);C.why=[`ท่าหลังเลือก: “${r.w}”`].concat(C.whyT>t?C.why:[]).slice(0,6);C.whyT=Math.max(C.whyT,t+5000)}}
  if(C.wT>t-1000)C.wT=Math.max(C.wT,t+8000);if(C.cT>t-1000)C.cT=Math.max(C.cT,t+8000);if(C.arc&&C.arc.until>t)C.arc.until=t+12000;
  if(C.evId&&t-C.evT<600000){const id=C.evId,rare=C.evRare;C.evId=null;cmpSave(id,ot);
   if(rare){const R0=LSg('murim_pxsRare',{n:0,ids:{}});R0.ids=R0.ids||{};if(!R0.ids[id]){R0.ids[id]=1;R0.n=(R0.n|0)+1;LSs('murim_pxsRare',R0)}}
   setTimeout(()=>snapEvent(strip(x.title||'').trim().slice(0,30)+' — '+ot.slice(0,28),rare,id),1100)}
  else if(C.arc&&C.arc.i>=C.arc.tot)setTimeout(()=>snapEvent('จบเส้นเรื่อง '+C.arc.n,1,'arc'),1100)}catch(e){}})}catch(e){}
const DIE=/สิ้นใจ|เสียชีวิต|จากไปอย่างสงบ|ตายจาก|ลาโลก|สิ้นลม|ถึงแก่กรรม/;
try{H.filter('feed','pxe',a=>{try{if(!a||!on())return a;const t=strip(a.html);if(t.length<6)return a;
  if(now()>C.ex){const g2=guess(t),sc=g2.sc,big=a.cls==='myth'||a.cls==='epic'||a.cls==='bad';if(!big){delete sc.who;delete sc.crowd;delete sc.loc}if(Object.keys(sc).length)cue(sc,9000,'เดาจากบันทึก “'+t.trim().slice(0,30)+'”',big?g2.why:null)}
  if(DIE.test(t)){for(const [n,r] of known())if(t.includes(n))graveAdd(n,r);try{const sp=S.spouse?(typeof S.spouse==='string'?S.spouse:S.spouse.n):S.pxeSp;if(sp&&t.includes(sp))graveAdd(sp,'คู่ชีวิต')}catch(e){}try{if(S.smaster&&S.smaster.n&&t.includes(S.smaster.n))graveAdd(S.smaster.n,'อาจารย์')}catch(e){}}
 }catch(e){}return a})}catch(e){}
// คนที่หายไปจากสถานะ (คู่ชีวิต/อาจารย์) → ดูบันทึกชีวิตจริง (S.key) ว่าจากไปเพราะเสียชีวิตไหม · ถ้าแค่เลิกรา/แยกทางจะไม่มีหลุม
function diedInLog(n){try{const a=S.age|0;return(S.key||[]).slice(-30).some(k=>{const m=/^(\d+) ปี — ([\s\S]*)$/.exec(k);return m&&+m[1]>=a-2&&m[2].includes(n)&&DIE.test(m[2])})}catch(e){return false}}
try{H.on('year','pxe',()=>{try{if(!S||!S.alive)return;aliveScan();try{const sp=spName();if(S.pxeSp&&S.pxeSp!==sp&&diedInLog(S.pxeSp))graveAdd(S.pxeSp,'คู่ชีวิต');S.pxeSp=sp||null;
  const mn=S.smaster&&S.smaster.n;if(S.pxeM&&S.pxeM.n&&S.pxeM.n!==mn&&diedInLog(S.pxeM.n))graveAdd(S.pxeM.n,'อาจารย์')}catch(e){}if(S.pxeP)S.pxeP=S.pxeP.filter(p=>(S.age|0)-p.a<=8)}catch(e){}})}catch(e){}
try{H.on('life','pxe',()=>{Object.assign(C,{who:[],wT:0,crowd:'',cT:0,act:'',aT:0,storm:0,bolts:null,brew:null,show:0,arc:null,evId:null});FL.k='';setTimeout(()=>{try{aliveScan()}catch(e){}},500)})}catch(e){}

// =====================================================================
// ฉ. ตอนจบชีวิต: แถบไทม์ไลน์ภาพ (กดภาพดูเหตุการณ์ตอนนั้น)
// =====================================================================
try{H.on('death','pxe',S0=>{setTimeout(()=>{try{if(!X.on())return;const E=document.getElementById('end'),A=(S0&&S0.album||[]).filter(z=>z&&z.u).sort((a,b)=>(a.a|0)-(b.a|0));if(!E||A.length<2||E.querySelector('.pxeTL'))return;
  const d=document.createElement('div');d.className='pxeTL';const rc=rareCount(),nr=A.filter(z=>z.r).length;
  d.innerHTML=`<div class="pxeTV"><img alt=""><span></span></div><div class="pxeTS">${A.map((z,i)=>`<button data-i="${i}" class="${z.r?'r':''}"><img src="${z.u}" alt=""><b>${z.a|0}</b></button>`).join('')}</div><small>ไทม์ไลน์ชีวิตนี้ · ${A.length} ภาพ${nr?` · ✨ หายาก ${nr}`:''}${rc?` · สะสมทุกชีวิต ${rc}`:''} · แตะภาพเพื่อดู</small>`;
  E.prepend(d);const V=d.querySelector('.pxeTV'),im=V.querySelector('img'),cp=V.querySelector('span'),S2=d.querySelector('.pxeTS');let i=0,auto=true;
  const show=j=>{i=(j+A.length)%A.length;const z=A[i];im.classList.remove('on');V.classList.toggle('r',!!z.r);setTimeout(()=>{im.src=z.u;cp.textContent=`อายุ ${z.a|0} · ${z.c||''}`;im.classList.add('on')},150);S2.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));const b=S2.children[i];if(b)try{S2.scrollTo({left:b.offsetLeft-S2.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}catch(e){}};
  S2.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;auto=false;show(+b.dataset.i)});
  let n=0;const go=()=>{if(!d.isConnected||!auto)return;show(n);n++;if(n<A.length)setTimeout(go,2400)};go()}catch(e){console.error('pxe tl',e)}},700)})}catch(e){}

// =====================================================================
// ค. ป้าย "ฉากนี้มาจาก…" (กดค้างที่ฉาก · หรือเปิดตลอดในตั้งค่า)
// =====================================================================
function whyNow(){const L=[],t=now(),a=S.age|0,type=VIEW.type||'',esc3=x=>String(x==null?'':x).replace(/[<>&]/g,'');
 if(C.whyT>t&&C.why.length)L.push(`<b>${esc3(C.src||'เหตุการณ์ล่าสุด')}</b>: ${C.why.map(esc3).join(' · ')}`);
 const seen=new Set();for(const f of FIG){if(seen.has(f.tag))continue;seen.add(f.tag);
  if(f.tag==='nem'&&S.nem)L.push(`😈 คู่แค้น ${esc3(S.nem.n)} · คุณชนะ ${S.nem.w|0} ครั้ง${(S.nem.w|0)>0?' (แผลบนหน้าเขา)':''}`);
  else if(f.tag==='master'&&S.smaster)L.push(`👴 อาจารย์ ${esc3(S.smaster.n)} · อายุราว ${f.o.age|0} ปี (แก่ขึ้นตามปีที่เป็นศิษย์)`);
  else if(f.tag==='parent')L.push(`👪 พ่อแม่ที่ยังมีชีวิต: ${(S.parents||[]).filter(p=>p&&p.alive).map(p=>esc3(p.role+' '+p.n)).join(' · ')}`);
  else if(f.tag==='spouse')L.push(`💞 คู่ชีวิต ${esc3(spName())}`);else if(f.tag==='kid')L.push('🧒 ลูกคนเล็กที่ยังไม่โต');
  else if(f.tag==='xfoe'){const x=xfoe();L.push(`👁️ ศัตรูข้ามชาติ ${esc3(x&&(x.alias||x.n))}`)}
  else if(f.tag==='disc'&&S.ownSect)L.push(`🏯 ศิษย์สำนัก${esc3(S.ownSect.n)} (มีศิษย์ ${S.ownSect.dis|0} คน)`);
  else if(f.tag==='look')L.push(`❗ คนรอบข้างจำคุณได้ (${S.title?'ฉายา '+esc3(S.title):'ชื่อเสียง '+(S.fame|0).toLocaleString()})`);
  else if(f.tag==='shadow'){let n='';try{const q=(S.edq||[]).find(q=>q&&q.at<=a+1);const e=q&&window.EVD&&EVD.get(q.id);n=e?strip(e.t).trim():''}catch(e){}L.push(`🌑 มีเรื่องรอคิวปีหน้า${n?` (ภาคต่อของ “${esc3(n)}”)`:''}`)}
  else if(f.tag==='npc'||(C.npc&&f.tag===(C.npcAs||'youth')&&C.wT>t))L.push(`🧑 ${esc3(C.npc)} (ตัวละครเดียวกันจะหน้าเดิมทุกตอน)`)}
 try{if(S.pet&&!isBeast())L.push(`🐾 สัตว์เลี้ยง ${esc3(S.pet.n)} (${esc3(S.pet.t)}${(S.pet.lv|0)>=3||S.pet.spirit?' · ตัวโตตามระดับ':''})`)}catch(e){}
 try{const m=S.gear&&S.gear.mount;if(m&&/road|village|farm|market/.test(type)){const g2=GEAR.mount.find(x=>x.id===m);L.push(`🐎 พาหนะ: ${esc3(g2?g2.n:m)}`)}}catch(e){}
 try{if(type==='home'&&ANC(wk())){const hs=S.gear&&S.gear.house;let n='';try{const g2=hs&&GEAR.house.find(x=>x.id===hs);n=g2?g2.n:''}catch(e){}L.push(`🏠 ชายคาบ้าน: ${n?esc3(n):'ตามเงินที่มี '+(S.money|0).toLocaleString()}`)}}catch(e){}
 try{(S.pxeG||[]).forEach(z=>L.push(`🪦 ${esc3(z.r)} ${esc3(z.n)} (จากไปตอนคุณอายุ ${z.a|0}${anniv(z,a)?' · ครบรอบปีนี้':''})`))}catch(e){}
 try{(S.pxeP||[]).forEach(p=>L.push(`${p.k==='burn'?'🔥 ป่าไหม้':'🏚️ หมู่บ้านถูกปล้น'} เมื่อ ${a-p.a} ปีก่อน`))}catch(e){}
 try{const P=S.wPend;if(P&&a<P.at){let n='';try{n=EV[P.id]&&EV[P.id].n||''}catch(e){}L.push(`🔮 ลางบอกเหตุ: ${esc3(n||'เหตุการณ์ใหญ่')} จะมาในอีก ${P.at-a} ปี`)}}catch(e){}
 if((S.bounty|0)>0)L.push(`📜 ประกาศจับ (ค่าหัว ${S.bounty|0} ครั้ง)`);if(S.title)L.push(`🚩 ธงฉายา “${esc3(S.title)}”`);if(S.blind)L.push('🩹 ผ้าปิดตา (ตาบอด)');
 try{if(S.inj&&S.inj.y>0)L.push(`🦵 บาดเจ็บ (${esc3(S.inj.src||S.inj.k)}) อีก ${S.inj.y|0} ปี`)}catch(e){}
 try{if(S.pxeWx&&S.pxeWx.a===a)L.push(`🌨️ อากาศปีนี้ตามเนื้อเรื่อง (${esc3((PX()&&PX().WN[S.pxeWx.k])||S.pxeWx.k)})`)}catch(e){}
 if(C.arc&&C.arc.until>t)L.push(`🧵 เส้นเรื่อง “${esc3(C.arc.n)}” ตอน ${C.arc.i}/${C.arc.tot}`);
 try{if((wk()==='soul'||wk()==='sg')&&S.sv&&(S.sv.rings||[]).length)L.push(`⭕ วงแหวนวิญญาณ ${(S.sv.rings||[]).length} วง (สีตามอายุวงจริง)`)}catch(e){}
 try{if(isBeast()&&(S.beastMode.pk|0)>0)L.push(`🐺 ลูกฝูง ${S.beastMode.pk|0} ตัว`)}catch(e){}
 return L}
const WY={el:null,tm:0,until:0,pt:0};
function whyShow(ms){try{const box=document.getElementById('sceneBox');if(!box)return;let el=WY.el;if(!el||!el.isConnected){el=document.createElement('div');el.className='pxeWhy';box.appendChild(el);WY.el=el}
 const L=whyNow();el.innerHTML=`<b>🔎 ฉากนี้มาจาก…</b>${L.length?L.map(x=>`<div>${x}</div>`).join(''):'<div>ฉากปกติ ไม่มีเหตุการณ์หรือร่องรอยพิเศษตอนนี้</div>'}`;el.classList.add('on');WY.until=ms?now()+ms:Infinity}catch(e){}}
function whyHide(){if(WY.el)WY.el.classList.remove('on');WY.until=0}
setInterval(()=>{try{if(CF.why&&on()&&document.getElementById('game')&&document.getElementById('game').classList.contains('on'))whyShow(0);else if(WY.until&&now()>WY.until)whyHide();else if(!CF.why&&WY.until===Infinity)whyHide()}catch(e){}},1000);
document.addEventListener('pointerdown',e=>{try{if(!on()||!e.target.closest||!e.target.closest('#sceneBox'))return;clearTimeout(WY.pt);WY.pt=setTimeout(()=>{whyShow(6000);try{if(navigator.userActivation&&navigator.userActivation.hasBeenActive&&navigator.vibrate)navigator.vibrate(15)}catch(x){}},550)}catch(x){}},{passive:true});
['pointerup','pointercancel','pointermove'].forEach(k=>document.addEventListener(k,e=>{if(k==='pointermove'&&!(e.buttons))return;clearTimeout(WY.pt)},{passive:true}));
{const st=document.createElement('style');st.textContent=`#end .pxeTL{margin:8px 0 10px;text-align:center}#end .pxeTV{position:relative;border-radius:10px;overflow:hidden;line-height:0;background:#000;border:2px solid transparent}#end .pxeTV.r{border-color:#e8b830;box-shadow:0 0 0 1px #ffd76a,0 0 12px #e8b83066}#end .pxeTV img{width:100%;aspect-ratio:240/84;image-rendering:pixelated;opacity:0;transition:opacity .3s}#end .pxeTV img.on{opacity:1}#end .pxeTV span{position:absolute;left:0;right:0;bottom:0;padding:4px 8px;font-size:11.5px;line-height:1.3;color:#fff;background:linear-gradient(transparent,#000c);text-align:left}#end .pxeTS{display:flex;gap:5px;overflow-x:auto;padding:6px 2px;scrollbar-width:thin}#end .pxeTS button{flex:0 0 72px;position:relative;padding:0;border:2px solid #ffffff22;border-radius:6px;overflow:hidden;background:#000;line-height:0;cursor:pointer}#end .pxeTS button.r{border-color:#e8b830}#end .pxeTS button.on{outline:2px solid #fff;outline-offset:-2px}#end .pxeTS img{width:100%;aspect-ratio:240/84;image-rendering:pixelated}#end .pxeTS b{position:absolute;left:2px;top:2px;font-size:10px;line-height:1.2;color:#fff;background:#0009;padding:0 3px;border-radius:3px}#modal .pxeCmp{display:flex;gap:8px;align-items:center;margin:-2px 0 8px;padding:5px;border-radius:8px;background:#0000000f;border:1px dashed #8886;font-size:12px;line-height:1.35}#modal .pxeCmp img{width:96px;flex:0 0 96px;image-rendering:pixelated;border-radius:4px}#sceneBox .pxeWhy{position:absolute;left:6px;right:6px;bottom:30px;z-index:3;max-height:48%;overflow:auto;padding:6px 8px;border-radius:8px;background:#000000d0;color:#fff;font-size:11.5px;line-height:1.45;pointer-events:none;opacity:0;transition:opacity .25s}#sceneBox .pxeWhy.on{opacity:1}#sceneBox .pxeWhy b{color:#ffe07a}`;document.head.appendChild(st)}
window._pxe.C=C;window._pxe.guess=guess;window._pxe.FIG=FIG;window._pxe.whyShow=whyShow;window._pxe.whyNow=whyNow;
// Murim only. Reuse the game's wardrobe and cast. Keep all authored special sprites.
(function inkStage(){
const active=()=>on()&&wk()==='murim'&&!S.beastMode&&!S.mw&&!S.xt&&!S.xian&&!S.sv&&!S.customWorld&&!S.isle;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clock=()=>reduced.matches?0:now()/1000;
function brushes(c){
const {sin:S}=Math
let seed=923,R=()=> (seed=seed*16807%2147483647)/2147483647,I=Math.round
function rect(k,x,y,w,h){c.fillStyle=k;c.fillRect(I(x),I(y),I(w),I(h))}
function oval(k,x,y,a,b=a){c.fillStyle=k;c.beginPath();c.ellipse(I(x),I(y),a,b,0,0,7);c.fill()}
function poly(k,...v){c.fillStyle=k;c.beginPath();for(let i=0;i<v.length;i+=2)c.lineTo(I(v[i]),I(v[i+1]));c.closePath();c.fill()}
function line(k,x,y,u,v,w=1){let n=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)));for(let i=0;i<=n;i++)rect(k,x+(u-x)*i/n,y+(v-y)*i/n,w,w)}
function glow(x,y,r,k){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,k.slice(0,7)+'00');rect(g,x-r,y-r,r*2,r*2)}
function grad(y,h,...a){let g=c.createLinearGradient(0,y,0,y+h);a.forEach((k,i)=>g.addColorStop(i/(a.length-1),k));rect(g,0,y,240,h)}
function temple(x,y){for(let j=0;j<4;j++){let w=21-j*3,b=y-j*11;rect('#102338',x-w+6,b-11,w*2-12,13);for(let i=9-w;i<w-7;i+=4)rect('#ffb263',x+i,b-6,2,4);poly('#0a1c35',x-w-4,b-12,x-w,b-10,x-6,b-14,x,b-19,x+6,b-14,x+w,b-10,x+w+4,b-12,x+w,b-7,x-w,b-7);line('#68a0ab',x-w,b-11,x-6,b-15)}rect('#102338',x, y-62,1,15)}
function bamboo(x,y,w,k,d){line(k,x,y,x+d,0,w);for(let b=y;b>0;b-=26){let a=x+d*(1-b/y);rect('#63938965',a-1,b,w+2,1);let s=R()<.5?1:-1;line(k,a,b,a+s*17,b-14);for(let i=0;i<8;i++){let q=R(),xx=a+s*17*q,yy=b-14*q;poly(k,xx,yy,xx+s*8,yy-2,xx+s*(4+R()*15),yy+R()*22-13)}}}
function actor(o,t,walk=false,reach=0){
 c.save();try{
 const old=o.old||o.age>=60,b=o.robe||'#425989',a=shd(b,-.52),d=shd(b,.34),e=o.trim||'#efc378',h=o.hair||'#131326',l=shd(h,.33),skin=o.skin||'#f6c492',shadow=shd(skin,-.28),z=S(3*t)*1.1,w=S(t*3)*3
 const stride=walk?S(t*11)*5:0
 oval('#020d1cc9',0,1,23,3)
 for(let i of [-10+stride,6-stride]){rect('#051126',i,-14,7,14);rect('#091329',i,-4,11,5);rect('#98a7ad',i,0,11,1)}
 poly(a,-8,-36,7,-36,16,-6,3,-4,0,-15,-5,-3,-21,-6)
 poly(b,-9,-35,0,-35,-6,-6,-19,-8,-13,-19)
 poly(d,-7,-33,-4,-32,-14,-9,-17,-10)
 line(e,-20,-8,-6,-6);line(e,4,-6,14,-8)
 poly(b,3,-33,7,-32,13,-9,7,-8)
 c.translate(0,I(z))
 poly(a,-8,-54,5,-53,11,-45,8,-30,-11,-30,-17,-42)
 poly(b,-7,-53,4,-52,8,-45,5,-33,-8,-33)
 poly(d,-10,-51,-4,-52,6,-39,3,-36)
 line(e,6,-51,-5,-35,2);rect('#0c1525',-10,-36,19,5);rect(e,-9,-35,18,1);rect(e,3,-36,4,4)
 poly(a,-10,-51,-16,-46,-19,-22,-10,-20,-7,-40)
 line(d,-12,-48,-17,-25,2);line(e,-18,-25,-11,-23)
 let ux=16+reach*18,uy=-32-reach*13
 poly(a,5,-51,13,-46,ux,uy-3,ux-2,uy+8,13,-20,6,-35)
 poly(b,7,-50,13,-44,ux-2,uy-3,ux-3,uy+4,12,-28)
 line(d,8,-50,ux-4,uy-4,2);line(e,ux-3,uy-3,ux-4,uy+5,2)
 rect(skin,ux,uy-2,5,5)

 if(o.patch)rect('#836545',-13,-18,6,7)
 if(o.arm){poly(o.arm,-12,-53,-5,-50,-9,-44,-18,-45);line(shd(o.arm,.45),-16,-47,-11,-52,2)}
 if(o.sword){line('#171c31',-10,-33,-34,-8,4);line(o.sword,-10,-33,-34,-8);rect(e,-13,-34,6,3)}
 if(o.belt&&o.belt!=='#00000055')rect(o.belt,-9,-34,12,2)
 const long=o.g==='หญิง'||[2,3,5].includes(o.hs)
 if(long&&!old){for(let j=0;j<4;j++){let px=-9,py=-71;for(let i=1;i<20+(o.hs%4||0)*4;i++){let xx=-9-i*1.15,yy=-72+i*.99+S(t*3-i*.19+j*.4)*i*.17+j*1.5;line(j==3?b:h,px,py,xx,yy,j==3?2:4);px=xx;py=yy}}}
 oval(h,-2,-63,12,13);if(o.hs!==4)oval(h,-6,-76,6,6);if(o.hs!==4)rect(e,-12,-74,12,2)
 poly(skin,-4,-66,9,-66,10,-60,12,-58,10,-57,8,-51,1,-51,-5,-55)
 rect(shadow,0,-54,4,3);rect('#241732',5,-62,5,1);rect('#281529',7,-60,2,S(2*t)>.96?1:3)
 poly(h,-12,-65,-7,-73,5,-73,12,-66,13,-62,5,-67,1,-60,-1,-55,-4,-60,-6,-47,-12,-52)
 line(l,-11,-67,-5,-72,2);line(l,-4,-71,6,-69);rect(skin,-3,-60,3,4)
 if(o.beard){poly(o.beard,-2,-57,5,-54,10,-56,13,-44,15+w,-34,6,-39,1,-47);line(h,3,-54,9,-41);line(l,3,-63,10,-64,2)}
 else if(long){rect(e,-3,-56,1,5);poly(b,-9,-72,-14,-70,-26,-62+w,-33,-65+w,-27,-59+w,-12,-66)}
 if(o.g==='หญิง'){rect(e,-4,-56,1,6);rect('#85e7cb',-5,-51,3,2)}
 if(o.jade)rect('#82dfc3',3,-35,3,4)
 if(o.staff)line(o.staff,20,-55,20,0,2)
 if(o.eye)rect(o.eye,8,-59,1,1)
 if(o._scar)line('#ac4c41',5,-60,7,-55)
 if(o.eyeG)glow(8,-59,5,o.eyeG.slice(0,7)+'77')
 if(o.g==='หญิง')line('#281529',8,-60,10,-61)
 if(o.hat==='straw'){poly('#b98546',-23,-65,-3,-81,21,-65);line('#ffd186',-23,-66,21,-66,2)}
 if(o.hat==='mask')poly('#171529',-4,-58,11,-58,8,-50,-2,-51)
 if(o.hat==='crown'){rect(e,-11,-74,17,4);rect(e,-6,-81,6,9);rect('#b53236',-4,-78,2,4)}
 }finally{c.restore()}
}
return {actor,rect,oval,poly,line,glow,grad,temple,bamboo,R}
}
const special=o=>o.beast||o.wing||o.ow||o.float||o._fst||o.ck&&Object.values(o.ck).some(Boolean)||o.hat&&!['mask','crown','straw'].includes(o.hat);
function size(o){return o.age<3?.49:o.age<7?.61:o.age<12?.74:o.age<16?.88:o.old?.95:1}
const original=person0;
person0=function(x,y,o,pose){
 if(!o||!active()||special(o)||!['stand','walk'].includes(pose)||g.canvas.id!=='scene'||o.stance||o.aura)return original.apply(this,arguments);
 g.save();
 try{
  const s=.207*size(o);
  g.translate(x+3,y);g.scale(s,s);
  brushes(g).actor(o,clock(),pose==='walk');return
 }catch(err){}finally{g.restore()}
 return original.apply(this,arguments)
};
// Add depth without changing the existing season, camera, location or weather.
const ridge=mountains,room=interior;
mountains=function(col,base,amp,ph){
 const result=ridge.apply(this,arguments);
 if(active()&&g.canvas.id==='scene'){
  for(let i=0;i<44;i++){let x=(i*37+ph*11)%SW,y=base-1-Math.sin(i*.79),r=1+i%3;
   for(let j=1;j<5;j++)P(x-j*.28,y-r+j*.65,j*.56,.8,shd(col,-.18))}
  P(0,base-1,SW,1,'#d1fff534')
 }return result
};
interior=function(){
 const result=room.apply(this,arguments);
 if(active()&&g.canvas.id==='scene'){
  for(let x=3;x<SW;x+=30){P(x,2,2,44,'#32172691');P(x,4,2,.5,'#f2bc69');P(x,41,2,.5,'#d6a169')}
  for(let i=0;i<24;i++)P((i*23+clock()*1.5)%SW,6+i*7%39+Math.sin(clock()+i),.45,.45,'#ffe7a688')
 }return result
};
const baseSky=sky,baseGround=ground,baseLamp=lantern;
sky=function(season,mode){
 const result=baseSky.apply(this,arguments);
 if(active()&&g.canvas.id==='scene'){
  const night=mode==='night',dusk=mode==='dusk';
  g.save();
  try{
   const {glow}=brushes(g);
   if(mode!=='gray')glow(dusk?125:138,dusk?34:10,29,night?'#85baff55':dusk?'#ffc47472':'#fff6d877');
   for(let j=0;j<16;j++){
    const x=(j*37+clock()*(.5+j%3*.19))%(SW+32)-32,y=4+j*11%24;
    P(x,y,10+j%5*4,.5,night?'#cce4ff22':'#ffffff45');
    P(x+5,y-.5,6+j%3*2,.5,night?'#cce4ff15':'#ffffff28')
   }
  }finally{g.restore()}
 }return result
};
ground=function(season,y=46,col){
 const result=baseGround.apply(this,arguments);
 if(active()&&g.canvas.id==='scene'){
  P(0,y,SW,1,'#12334b36');
  for(let i=0;i<37;i++){
   const x=(i*29)%SW,top=y+3+i%6;
   P(x,top,2+i%4,.4,'#382a493b');P(x+.5,top-.4,1+i%3,.4,'#fff0b044')
  }
 }return result
};
lantern=function(x,y){
 if(!active()||g.canvas.id!=='scene')return baseLamp.apply(this,arguments);
 g.save();
 try{
  g.scale(1/3,1/3);
  const {glow,oval,rect,line}=brushes(g),u=x*3+Math.sin(clock()*2+x)*3,v=y*3+15;
  line('#30162b',x*3,y*3,u,v-8,2);glow(u,v,26,'#ff9b4099');
  oval('#bd2834',u,v,9,10);oval('#fb6227',u,v,7,9);oval('#ffcb59',u,v,4,9);
  for(let d of [-10,8]){rect('#541829',u-6,v+d,13,3);rect('#fcc65a',u-5,v+d,11,1)}
  line('#f65e31',u,v+11,u+2,v+18,2)
 }finally{g.restore()}
};
// [setting, cast, prop] overrides for authored arcs. No outcome/option text used.
const scenes={
 u3m1:['inn','merchant'],u3m2:['market','challenger'],u3m3:['gate','challenger'],
 u3s1:['hall'],u3s2:['hall','youth','bowl'],u3s3:['arena','elder'],u3s4:['gate'],
 r20w1:['inn'],r20w2:['arch'],r20w3:['cellar'],r20w4:['cave',null,'book'],
 r20w5:['ink'],r20w6:['roof'],r20w7:['gate','heir'],r20w8:['hall',null,'vial'],
 r20w9:['alley'],r20w10:['cellar','man'],r20w11:['inn','beauty','letter'],r20w12:['hall'],
 r20w13:['temple','monk','bowl'],r20c_m1:['market','child'],r20c_m1b:['ink'],r20c_m2:['market']
};
const places=[
 [/ป่าไผ่|ดงไผ่/,'bamboo'],[/ในถ้ำ|ปากถ้ำ|เข้าถ้ำ/,'cave'],[/ใต้สะพาน/,'arch'],[/บนสะพาน|ริมธาร|ริมแม่น้ำ/,'river'],
 [/ในโรงเตี๊ยม|โรงน้ำชา/,'inn'],[/ในตลาด|กลางตลาด|ย่านการค้า/,'market'],[/หอคัมภีร์|ห้องตำรา/,'library'],
 [/ในห้อง|ในบ้าน|ห้องนอน|เรือนพัก/,'home'],[/ลานฝึก|เวทีประลอง|ลานประลอง/,'arena'],[/หน้าประตู|หน้าสำนัก/,'gate'],
 [/กลางป่า|เข้าป่า|ชายป่า|ในป่า/,'forest'],[/ยอดเขา|หน้าผา|บนภูเขา/,'peak'],[/ในคุก|ห้องขัง/,'prison'],
 [/ในตรอก|ตรอกมืด/,'alley'],[/ในวัด|หน้าวัด/,'temple'],[/ห้องโถง|ท้องพระโรง/,'hall']
];
let pending;
const records=new WeakMap();
const ev=window._pxe.ev;
window._pxe.ev=function(e,ctx){
 if(active()&&e){const p=pending={id:e.id,sc:e.sc||{},npc:ctx?.npc};queueMicrotask(()=>{if(pending===p)pending=null})}
 return ev.apply(this,arguments)
};
H.filter('choice','murimInk',a=>{
 if(pending&&a&&Array.isArray(a.opts)&&(!window.EVD||strip(EVD.get(pending.id)?.t).trim()===strip(a.title).trim())){records.set(a.opts,pending);if(a.opts[0])records.set(a.opts[0],pending);pending=null}
 return a
});
function resolve(choiceData){
 const title=strip(choiceData.title).trim(),t=title+' '+strip(choiceData.text);
 let r=records.get(choiceData.opts)||records.get(choiceData.opts?.[0]);
 // Queued choices may be cloned by the game. Only accept an unambiguous exact match.
 if(!r&&window.EVD&&typeof EVD.list==='function'){
  const matches=EVD.list().map(id=>EVD.get(id)).filter(e=>e&&strip(e.t).trim()===title&&(e.w==='*'||e.w?.includes('murim')));
  if(matches.length===1)r={id:matches[0].id,sc:matches[0].sc}
 }
 r=r||{};const sc=r.sc||{};
 const custom=scenes[r.id],place=custom?.[0]||sc.loc||places.find(([re])=>re.test(t))?.[1]||'ink';
 const night=/ยามค่ำ|กลางคืน|ยามดึก|คืนนี้|คืนเดือนมืด|เที่ยงคืน/.test(t)&&!/เช้าวันนี้|กลางวัน/.test(t)||r.id==='r20w9';
 const role=custom?custom[1]:[].concat(sc.who||[])[0]||(/อาจารย์(?:ยื่น|เดิน|เรียก|เอ่ย|พูด|สอน)/.test(t)?'master':/ชายชรา(?:เดิน|ยื่น|เอ่ย)/.test(t)?'elder':null);
 let npc;
 if(role==='heir')npc={...lookOf('r20w7','ชาย',20,hsh('r20w7')),robe:'#722c39',sword:'#b8cee1'};
 else if(role==='challenger')npc={...lookOf('u3m2','ชาย',21,hsh('u3m2')),robe:'#365975'};
 else if(role==='man')npc=lookOf('r20w10','ชาย',34,846);
 else if(role==='monk')npc={...lookOf('monk','ชาย',72,81),hat:'bald',robe:'#c48739',old:1};
 else if(role==='master'&&!S.smaster)npc=roleLook('elder',0,'teacher').o;
 else if(role==='npc'){if(r.npc)npc=roleLook('youth',0,r.npc).o}
 else if(role&&['master','spouse','parents','nem','kid'].includes(role))npc=forRole(role,0,place)[0]?.o;
 else if(role&&(role in RL||role==='youth'))npc=roleLook(role,0,r.id||r.npc||role).o;
 const prop=custom?custom[2]:/ยื่น(?:ม้วน)?คัมภีร์|เปิดตำรา/.test(t)?'book':/ยื่นจดหมาย|เปิดจดหมาย/.test(t)?'letter':null;
 return {place,night,npc,prop,weather:sc.wx||(/ฝนตก|ฝนกระหน่ำ/.test(t)?'rain':/หิมะตก/.test(t)?'snow':''),id:r.id||''}
}
function backdrop(c,{place:p,night}){
 const {grad,rect,oval,poly,line,glow,temple,bamboo,R}=brushes(c);
 const room=['hall','home','inn','library','cellar','prison','teahouse'].includes(p);
 if(room){
  grad(0,120,'#1c1624','#563335','#241928');
  for(let x=0;x<240;x+=24){rect('#251927',x,0,3,100);rect('#b87b48',x,8,3,2)}
  for(let i of [15,167]){
   if(p==='library'||p==='inn'){
    for(let y=15;y<85;y+=20){rect('#2a1821',i,y,56,17);for(let j=0;j<52;j+=6)rect(['#c28954','#637878','#a95640'][Math.floor(R()*3)],i+j,y+R()*4,5,13)}
   }else if(p!=='cellar'){
    rect(night?'#376281':'#dfad70',i,13,58,61);
    for(let j=0;j<=56;j+=8){rect('#452631',i+j,13,2,62);if(p!=='prison')rect('#452631',i,13+j,58,2)}
   }
  }
  if(p==='hall')for(let i of [84,136]){rect('#982a2b',i,0,20,76);rect('#e6b451',i+2,70,16,2);poly('#ffc97c',i+10,20,i+16,32,i+10,44,i+4,32)}
  for(let i=0;i<5;i++)rect('#35202c',0,96+i*5,240,1)
 }else if(['cave','arch'].includes(p)){
  grad(0,120,'#060e20','#48667a','#182034');
  for(let j=0;j<3;j++)for(let x=0;x<240;x+=4){let y=56+j*8-Math.sqrt(Math.max(0,5400-(x-120)**2))+(p==='cave'?R()*26:0);rect(['#42516a','#253047','#111424'][j],x,0,4,Math.max(0,y))}
  for(let i=0;i<48;i++)oval('#131e31',R()*240,104+R()*20,R()*20,6)
 }else if(['bamboo','river','forest','peak','market','alley','gate','roof','arena','temple','yard','village'].includes(p)){
  if(night)grad(0,120,'#071634','#235084','#89bcc2');else grad(0,120,'#406f91','#ffce93','#c06e57');
  glow(113,30,40,'#ffedb681');oval('#fff7cd',113,30,12);
  for(let j=0;j<3;j++)for(let x=0;x<240;x++){let y=65+j*14-25*Math.abs(Math.sin(x*.031+j*7))-7*Math.sin(x*.12+j)-R()*4;rect(['#537a90','#30526b','#163344'][j],x,y,1,120-y)}
  if(['gate','temple','arena','yard'].includes(p)){temple(55,80);temple(187,88);for(let x of [25,202]){rect('#652730',x,9,13,96);rect('#edb964',x,23,13,2)}rect('#211c30',0,0,240,11);rect('#e4aa54',0,10,240,1)}
  if(['market','alley','roof','village'].includes(p))for(let x of [4,188,39,153]){let y=31+R()*26;rect('#522d34',x,y,48,95-y);poly('#1a1a2d',x-9,y+2,x+24,y-18,x+57,y+2);for(let u=5;u<46;u+=9)rect('#ffb858',x+u,y+9,5,15)}
  if(p==='market'||p==='alley'||p==='village'){
   for(let x of [0,182]){
    rect('#291a27',x,70,57,31);rect('#b17448',x,85,57,3);
    for(let i=0;i<9;i++){rect(i%2?'#a13c39':'#e5a556',x+6*i,62,6,10);oval(i%2?'#bc5445':'#f6bf66',x+6*i+3,72,3,3);oval(i%2?'#f09b4a':'#8eaa67',x+6*i+3,83,3,2)}
   }
  }
  if(p==='river')for(let j=0;j<280;j++)rect('#9dedff55',R()*240,78+R()*21,R()*12,1)
  if(p==='bamboo'||p==='forest')for(let i=0;i<22;i++){let x=i%2?R()*54:186+R()*54;if(p==='bamboo')bamboo(x,107,2+R()*4,'#0a2935',R()*32-16);else{rect('#152732',x,0,5,108);oval('#164247',x,R()*23,18,20)}}
  grad(98,22,'#435668','#111729')
 }else{
  grad(0,120,'#101d36','#244461','#121629');glow(120,60,85,'#71bbc568');
  for(let i=0;i<6;i++){c.strokeStyle='#e5c99130';c.beginPath();c.arc(120,61,44+i,0.2+i*.28,5.8);c.stroke()}
 }
 if(p==='roof'){
  for(let i=0;i<240;i+=8){rect('#1b2439',i,92,8,28);line('#697a94',i,92,i-4,118,2)}
  rect('#0e192d',0,91,240,5);rect('#ab8b68',0,91,240,1)
 }
 if(p==='arena')for(let i=0;i<240;i+=16){rect('#3a2331',i,80,3,19);rect('#d79f5a',i,80,3,2);rect('#904039',i,84,16,2)}
 if(p==='temple')for(let i=0;i<7;i++){rect('#293749',77-i*4,76+i*4,87+i*8,4);rect('#859599',77-i*4,76+i*4,87+i*8,1)}
 if(p==='cave')for(let i=0;i<40;i++){let x=R()*240,y=R()*13;poly('#192337',x,y,x+R()*10,y,x+2,y+R()*17)}
 for(let i=0;i<130;i++)rect('#eee5c51a',R()*240,99+R()*21,R()*12,1);
 grad(0,20,'#060c224f','#060c2200');grad(107,13,'#07112000','#071120a1')
}
function mount(h,data){
 const story=resolve(data),me=meLook(),cv=document.createElement('canvas'),bg=document.createElement('canvas');
 cv.width=bg.width=240;cv.height=bg.height=120;cv.className='murimInk';cv.dataset.place=story.place;cv.dataset.event=story.id;cv.setAttribute('aria-hidden','true');
 backdrop(bg.getContext('2d'),story);
 const c=cv.getContext('2d'),{actor,rect,oval,glow,line,poly}=brushes(c);
 const {place:p,npc,prop,weather}=story;
 function figure(o,x,flip){
  let image;
  if(special(o)){
   image=document.createElement('canvas');image.width=168;image.height=186;
   const before=g,scale=PS;
   try{g=image.getContext('2d');PS=6;g.scale(6,6);person(9,29,o,'stand')}finally{g=before;PS=scale}
  }
  return t=>{
   c.save();c.translate(x,105);if(flip)c.scale(-1,1);
   if(image){c.imageSmoothingEnabled=false;c.drawImage(image,-42,-87,84,93)}
   else{const s=size(o);c.scale(s,s);actor(o,t,false,flip && prop==='book' ? .8 : 0)}
   c.restore()
  }
 }
 const hero=figure(me,npc?76:116,false),other=npc&&figure(npc,164,true);
 function paint(t){
  c.drawImage(bg,0,0);
  if(['market','alley','inn','gate','hall','home','library','temple','village'].includes(p))for(let x of [26,214]){
   let u=x+Math.sin(t*2+x)*2;line('#160f26',x,0,u,21);glow(u,30,28,'#ff7a3499');oval('#bc2c2b',u,30,8,11);oval('#ff9735',u,30,5,10);oval('#ffdb7d',u,30,3,9);rect('#52172c',u-5,19,10,3);rect('#5e1f31',u-4,39,8,3);line('#f36038',u,42,u+1,51,2)
  }
  hero(t);if(other)other(t+.55);
  if(prop){
   const held=npc&&prop==='book',x=held?129:npc?120:151,y=held?62:79;
   if(!held){
    if(p==='cave'){poly('#3c4455',x-16,85,x+15,85,x+21,105,x-20,105);rect('#848998',x-16,84,32,3);rect('#21283b',x+6,87,7,16)}
    else{for(let u of [-14,11])rect('#48202b',x+u,88,4,19);rect('#763d2a',x-18,84,36,6);rect('#e3b06c',x-18,84,36,1)}
   }
   glow(x,y,22,'#ffc55f75');
   if(prop==='bowl'){poly('#aed0db',x-10,y-2,x+10,y-2,x+5,y+5,x-5,y+5);oval('#ffedbd',x,y-2,10,2)}
   else if(prop==='vial'){oval('#8bc898',x,y,6,8);rect('#a4ccbb',x-2,y-11,4,6);rect('#ac6741',x-3,y-12,6,3)}
   else{rect('#572332',x-11,y-5,22,10);rect('#ffe0a3',x-10,y-4,20,8);rect('#ba3030',x-1,y-4,3,8);rect('#fffae9',x-10,y-4,20,2)}
  }
  for(let i=0;i<34;i++){
   const x=(i*59+t*8)%240,y=(i*17+t*(weather==='rain'?88:weather==='snow'?17:4))%120;
   if(weather==='rain')line('#dbf3ff81',x,y,x-2,y+7);
   else if(weather==='snow')oval('#fff',x,y,1);
   else if((p==='forest'||p==='bamboo')&&i%4===0)poly('#9eb65c',x,y,x+4,y+3,x+7,y+2);
   else rect('#ffdd8d80',x,y,1,1)
  }
 }
 paint(clock());h.after(cv);h.parentElement.querySelector('.pxsChI')?.remove();
 function loop(){if(!cv.isConnected||!active()||!CF.chil||!document.querySelector('#mask.on #modal[data-k="choice"]'))return;
  if(!document.hidden&&!reduced.matches)paint(clock());setTimeout(loop,document.hidden||reduced.matches?500:70)}
 setTimeout(loop,70)
}
const md=document.getElementById('modal'),style=document.createElement('style');
style.textContent=`
#modal .murimInk{display:block;width:min(100%,46svh);height:auto;margin:4px auto 12px;border-radius:9px;box-sizing:border-box;image-rendering:pixelated;outline:1px solid #b995534d;pointer-events:none}
body.novelUI #mask #modal h3.jScene:has(+.murimInk){background:none!important;min-height:0;padding:3px 0;color:inherit!important;text-shadow:none}
@media(max-height:440px){#modal .murimInk{width:32svh;margin:2px auto 5px}}
`;document.head.appendChild(style);
function portrait(){
 const orig=md.querySelector('#meCv');
 if(!orig||!orig.isConnected)return;
 const alt=md.querySelector('.jLook canvas');
 if(orig.dataset.murimDrawn){
  if(alt&&!alt.dataset.ink){alt.getContext('2d').drawImage(orig,0,0,alt.width,alt.height);alt.dataset.ink='1'}
  return
 }
 const o=meLook();if(special(o))return;
 orig.dataset.murimDrawn='1';
 const dst=orig.getContext('2d'),panel=document.createElement('canvas');panel.width=96;panel.height=108;
 const pen=panel.getContext('2d'),b=brushes(pen);
 function draw(){
  if(!orig.isConnected||!active()||md.dataset.k!=='me'||!md.closest('#mask.on'))return;
  if(!document.hidden){
   b.grad(0,108,'#0f253c','#336070','#131728');b.glow(50,44,42,'#f3d08165');
   b.oval('#102130',48,98,31,4);
   pen.save();pen.translate(50,96);pen.scale(size(o),size(o));b.actor(o,clock());pen.restore();
   dst.save();dst.setTransform(1,0,0,1,0,0);dst.imageSmoothingEnabled=false;dst.drawImage(panel,0,0,orig.width,orig.height);dst.restore();
   const altNow=md.querySelector('.jLook canvas');
   if(altNow&&!altNow.hidden){const ctx=altNow.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(panel,0,0,altNow.width,altNow.height)}
  }
  if(!reduced.matches)setTimeout(draw,90)
 }
 draw()
}
function update(){
 try{
  if(active()&&md?.dataset.k==='me'&&md.closest('#mask.on'))portrait();
  if(!active()||!CF.chil||!md||md.dataset.k!=='choice'||!choice._cur||!md.closest('#mask.on')||md.querySelector('.murimInk'))return;
  const h=md.querySelector('h3');
  if(h){
   const plain=t=>strip(t).replace(/[^a-zA-Z0-9ก-๙]/g,'');
   const key=plain(choice._cur.title);
   if(key&&!plain(h.textContent).includes(key))return;
   mount(h,choice._cur)
  }
 }catch(err){console.warn('Murim illustration',err)}
}
if(md){const ob=new MutationObserver(update);ob.observe(md,{childList:true,subtree:true});ob.observe(md.parentElement,{attributes:true,attributeFilter:['class']});update()}
})();

try{wReady('pxe')}catch(e){}
})();
