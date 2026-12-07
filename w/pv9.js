// ============================================================
// /w/pv9.js 🧩 ขั้นสูง (แท็บ "🧩 ขั้นสูง" · ข้อมูล F.x.p9 · เซิร์ฟเวอร์ sanP9 · api pvlib)
//  ค่ากำหนดเอง (ไม่จำกัดช่วง · ตัวนับ · ธง · แถบบนจอ) · เกณฑ์อัตโนมัติ · ตัวสร้างเงื่อนไขรวม (และ/หรือ/ไม่ ข้ามทุกระบบ) · ผลแบบสูตร
//  ล็อก/ซ่อนตัวเลือกทุกเหตุการณ์ · แผนผังเหตุการณ์ลากต่อ · NPC มีชีวิต · สถานที่ (ต่อยอดแผนที่เดิม x.pl) · มินิเกมประกอบเอง · ของ+คราฟต์
//  หลายรุ่น (ต่อยอด _pv.heir) · คลังชิ้นส่วนแชร์ · บทบาท/ประวัติผู้ร่วมสร้าง · แผงทดสอบตอน "ทดลองเล่น"
//  ตอนเล่น: S._p9 {v,it,f,q,dn,np,rf,gen} · ตัวประเมินสูตรเขียนเอง (ไม่ใช้ eval)
// ============================================================
(function(){if(window._pv9)return;
const EN=()=>typeof LANG!=='undefined'&&LANG==='en',L=(t,e)=>EN()?e:t;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const rp=a=>a[Math.floor(Math.random()*a.length)],Rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const eff=o=>T_(()=>window._story&&_story.eff?_story.eff(o):'')||'';
const kinds=t=>T_(()=>_pv6.kinds(t))||[];
const lg=(h,c)=>T_(()=>log(h,c||''));
const R8=t=>T_(()=>_pv8.R(t))||E(t||'');
// ---------- ตัวประเมินสูตร (บวก ลบ คูณ หาร % เปรียบเทียบ && || ?: และฟังก์ชัน min max abs floor ceil round rnd)
function parse(src){const tk=[];const re=/\s*(\d+\.?\d*|[A-Za-z_][A-Za-z0-9_:]*|<=|>=|==|!=|&&|\|\||[-+*/%()<>?:,!])/y;let m,i=0;src=String(src||'');while(i<src.length){re.lastIndex=i;m=re.exec(src);if(!m){if(/\s/.test(src[i])){i++;continue}throw 0}tk.push(m[1]);i=re.lastIndex}let p=0;const pk=()=>tk[p],nx=()=>tk[p++];
 const prim=()=>{const t=nx();if(t==null)throw 0;if(t==='('){const v=tern();if(nx()!==')')throw 0;return v}if(t==='-'){const v=un();return c=>-v(c)}if(t==='!'){const v=un();return c=>v(c)?0:1}if(/^\d/.test(t)){const n=+t;return()=>n}
  if(pk()==='('){nx();const a=[];if(pk()!==')'){a.push(tern());while(pk()===','){nx();a.push(tern())}}if(nx()!==')')throw 0;const F={min:Math.min,max:Math.max,abs:Math.abs,floor:Math.floor,ceil:Math.ceil,round:Math.round,rnd:(x,y)=>Rn(Math.round(x||0),Math.round(y==null?x:y))}[t];if(!F)throw 0;return c=>F(...a.map(f=>f(c)))}
  return c=>+c(t)||0};
 const un=()=>prim();const bin=(nf,ops)=>()=>{let l=nf();while(ops.includes(pk())){const o=nx(),r=nf(),L0=l;l=c=>{const a=L0(c),b=r(c);switch(o){case'*':return a*b;case'/':return b?a/b:0;case'%':return b?a%b:0;case'+':return a+b;case'-':return a-b;case'<':return+(a<b);case'>':return+(a>b);case'<=':return+(a<=b);case'>=':return+(a>=b);case'==':return+(a==b);case'!=':return+(a!=b);case'&&':return a&&b?1:0;case'||':return a||b?1:0}}}return l};
 const mul=bin(un,['*','/','%']),add=bin(mul,['+','-']),cmp=bin(add,['<','>','<=','>=','==','!=']),and=bin(cmp,['&&']),or=bin(and,['||']);
 function tern(){const c=or();if(pk()==='?'){nx();const a=tern();if(nx()!==':')throw 0;const b=tern();return x=>c(x)?a(x):b(x)}return c}
 const f=tern();if(p!==tk.length)throw 0;return f}
const FC={};const fx=(src,c)=>{try{const f=FC[src]||(FC[src]=parse(src));const v=f(c||val);return isFinite(v)?v:0}catch(e){return 0}};
const fxOk=src=>{try{parse(src);return true}catch(e){return false}};
// ---------- ค่าทุกอย่างในเกม (ใช้ทั้งในสูตรและเงื่อนไข)
const K=()=>T_(()=>S&&S.alive&&S.pvK)||null,PX=()=>{const k=K();return k&&k.x&&k.x.p9||null},s9=()=>T_(()=>S._p9)||null;
const money=()=>T_(()=>typeof S.money==='number'?S.money:S.mw&&S.mw.money)||0;
function val(k){const s=s9()||{},K0=T_(()=>S.pvK)||{},n=x=>+T_(()=>S[x])||0;
 if(k.startsWith('v:'))return+((s.v||{})[k.slice(2)])||0;if(k.startsWith('it:'))return+((s.it||{})[k.slice(3)])||0;if(k.startsWith('nd:'))return(s.dn||{})[k.slice(3)]?1:0;if(k.startsWith('fl:'))return T_(()=>S.edf[k.slice(3)])?1:0;
 if(PX()&&s.v&&Object.prototype.hasOwnProperty.call(s.v,k))return+s.v[k]||0;
 switch(k){case'age':return S.age|0;case'hp':return n('hp');case'power':case'pw':return n('power');case'money':case'mp':return money();case'int':case'cha':case'karma':case'fame':return n(k);case'life':return n('lifespan');
  case'cs1':return T_(()=>K0.cv[0])|0;case'cs2':return T_(()=>K0.cv[1])|0;case'fac':return K0.fac==null?-1:K0.fac;case'loc':return K0.loc==null?-1:K0.loc;
  case'fam':return T_(()=>S._p7.fm);case'fac7':return T_(()=>S._p7.fc);case'race':return T_(()=>S._p8.rc);case'realm':return T_(()=>S._p8.rm)|0;case'kill':return T_(()=>S._p7.kill)|0;case'sl':return T_(()=>S._p6.sl)|0;case'trust':return T_(()=>S._p6.b)|0;case'gen':return(s.gen|0)}return 0}
// เงื่อนไขรวม {op:and|or, not, it:[{k,c,v}]} · ค่าตัวอักษร: tal (ชื่อพรสวรรค์) · str เปรียบเทียบชื่อ
function cond(c){if(!c||!c.it||!c.it.length)return true;const one=d=>{if(d.k==='tal')return T_(()=>S._p6.t.some(t=>t.on&&S.pvK.x.p6.tl[t.i].n===String(d.v)))?d.c!=='!=':d.c==='!=';
  if(d.k==='sk')return T_(()=>S._p7.sk.some(i=>S.pvK.x.p7.sk[i].n===String(d.v)))?d.c!=='!=':d.c==='!=';
  const a=val(d.k),b=typeof d.v==='number'?d.v:fx(String(d.v));switch(d.c){case'>':return a>b;case'<':return a<b;case'<=':return a<=b;case'==':return a==b;case'!=':return a!=b;default:return a>=b}};
 const r=c.op==='or'?c.it.some(one):c.it.every(one);return c.not?!r:r}
// ผล: [{k:เป้าหมาย, f:สูตร}]
function setV(id,x,quiet){const p=PX(),s=s9();if(!p||!s)return'';const d=(p.vars||[]).find(v=>v.id===id);if(!d)return'';const o=+s.v[id]||0,n=d.ty==='flag'?(x?1:0):cl(Math.round(x*100)/100,d.mn,d.mx);s.v[id]=n;hud();if(quiet||n===o)return'';return` <small class="gain">${E(d.ic||'📊')} ${E(d.n)} ${d.ty==='flag'?(n?'✔':'✖'):(n>o?'+':'')+(d.ty==='flag'?'':Math.round((n-o)*100)/100)}${d.ty==='flag'?'':` (${n})`}</small>`}
function ap(es){if(!es||!es.length)return'';let out='';const o={};for(const e of es){const v=fx(e.f);if(!v&&!e.k.startsWith('v:'))continue;const k=e.k;
  if(k.startsWith('v:'))out+=setV(k.slice(2),(+(s9().v||{})[k.slice(2)]||0)+v);
  else if(k.startsWith('it:')){const s=s9(),i=k.slice(3),it=T_(()=>PX().items[+i]);s.it[i]=Math.max(0,(+s.it[i]||0)+Math.round(v));if(it)out+=` <small class="gain">${E(it.ic||'📦')} ${E(it.n)} ${v>0?'+':''}${Math.round(v)}</small>`}
  else if(k==='money'){const t=T_(()=>typeof S.money==='number'?S:S.mw);if(t){t.money=Math.max(0,Math.round((t.money||0)+v));out+=` <small class="gain">💰 ${v>0?'+':''}${Math.round(v).toLocaleString()}</small>`}}
  else if(k==='life'){if(typeof S.lifespan==='number'){S.lifespan=Math.max(5,Math.round(S.lifespan+v));out+=` <small class="gain">⏳ ${v>0?'+':''}${Math.round(v)}</small>`}}
  else if(k==='cs1'||k==='cs2'){const K0=T_(()=>S.pvK);if(K0&&K0.cv){const j=k==='cs1'?0:1;K0.cv[j]=cl((K0.cv[j]|0)+Math.round(v),0,100)}}
  else if(k==='pw'||k==='mp')o[k]=(o[k]||0)+v/100;else if(['hp','int','cha','karma','fame'].includes(k))o[k]=(o[k]||0)+Math.round(v)}
 return eff(o)+out}
// ข้อความ: ป้ายของ pv8 + {$id} = ค่าตอนนี้
const R=t=>R8(String(t||'').replace(/\{\$([a-z][a-z0-9]{0,7})\}/g,(m,id)=>String(+((s9()||{}).v||{})[id]||0)));

// =================================================================== ▶️ ตอนเล่น
const act=()=>T_(()=>S&&S.alive&&S._p9&&PX())||null;
function ask(t,x,o){o._rz=1;o._p6=1;o._p7=1;o._p8=1;o._p9=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1;z._p8x=1;z._p9x=1});setTimeout(()=>T_(()=>{if(S&&S.alive)choice(t,x,o)}),600)}
let started=0;
setInterval(()=>{try{const k=K(),p=PX();if(!k||!p||k.p9D){started=0;return}if(!started){started=Date.now();return}if(Date.now()-started<2800)return;started=0;start(k,p)}catch(e){console.error('pv9',e)}},900);
function start(k,p){k.p9D=1;const s=S._p9={v:{},it:{},q:[],dn:{},np:[],rf:{},re:{},gen:1,met:{}};(p.vars||[]).forEach(d=>s.v[d.id]=d.v0|0);
 // 👑 หลายรุ่น: รับมรดกจากรุ่นก่อน (เฉพาะเมื่อกดเล่นต่อเป็นรุ่นถัดไป)
 const G=T_(()=>LS.get('murim_p9gen_'+k.c,null));if(p.gen&&G&&G.go&&Date.now()-(G.at||0)<20*60e3){s.gen=(G.g|0)+1;for(const id in G.v||{})if(id in s.v)setV(id,G.v[id],1);for(const i in G.it||{})s.it[i]=G.it[i];
  lg(`👑 ${L('รุ่นที่','Generation')} <b>${s.gen}</b>${p.gen.ttl?` ${L('ของ','of')} <b>${R(p.gen.ttl)}</b>`:''} — ${L('คุณได้รับมรดกจากรุ่นก่อน','you inherit from those before you')}${G.n?` (${E(G.n)})`:''}`,'epic');T_(()=>LS.set('murim_p9gen_'+k.c,null))}
 (p.npc||[]).forEach((c,i)=>s.np[i]={ag:c.ag0|0,st:'single',sp:'',ch:0,fac:c.fac||'',rel:0,dead:0});
 hud();if(T_(()=>k.c==='ztest'))setTimeout(tpanel,1500)}
// ---------- 📊 แถบค่าบนจอ (อัปเดตเฉพาะตอนค่าเปลี่ยน)
function hud(){const p=act(),s=s9();let el=document.getElementById('p9Hud');const B=(p&&p.vars||[]).filter(d=>d.bar);if(!p||!B.length){if(el)el.remove();return}
 if(!el){const top=document.querySelector('#game .box.top');if(!top)return;el=document.createElement('div');el.id='p9Hud';top.insertAdjacentElement('afterend',el)}
 const h=B.map(d=>{const v=+s.v[d.id]||0,pc=d.ty==='flag'?(v?100:0):d.mx>d.mn&&d.mx<1e6?cl((v-d.mn)/(d.mx-d.mn)*100,0,100):null;return`<div class="p9B" title="${E(d.n)}"><span>${E(d.ic||'📊')} ${E(d.n)}</span>${pc!=null?`<i><b style="transform:scaleX(${(pc/100).toFixed(3)})"></b></i>`:''}<em>${d.ty==='flag'?(v?'✔':'✖'):v}</em></div>`}).join('');if(el._h!==h){el._h=h;el.innerHTML=h}}
// ---------- 📝 ตัวนับอัตโนมัติ + เกณฑ์
H.on('picked','pv9',({opt})=>{const p=act();if(!p||!opt)return;const s=S._p9,t=strip(opt.t),ks=kinds(t);
 (p.vars||[]).forEach(d=>{if(d.au==='none')return;const hit=d.au==='kw'?String(d.kw||'').split(/[,，\s]+/).filter(Boolean).some(w=>t.includes(w)):ks.includes(d.au);if(hit)setV(d.id,(+s.v[d.id]||0)+(d.ty==='flag'?1:d.d),1)});
 setTimeout(rules,250)});
function rules(){const p=act();if(!p)return;const s=S._p9;(p.rules||[]).forEach((r,i)=>{const ok=cond(r.c),was=!!s.re[i];s.re[i]=ok?1:0;if(!ok||was||(r.once&&s.rf[i]))return;s.rf[i]=1;lg(`⚙️ ${r.msg?R(r.msg):`<b>${E(r.n||L('เกณฑ์','Threshold'))}</b>`}${ap(r.e)}`,'sum');if(r.ev)Q(r.ev,0)})}
// ---------- 🔒 ล็อก/ซ่อนตัวเลือกในทุกเหตุการณ์
H.filter('choice','pv9',a=>{const p=act();if(!p||!a||!Array.isArray(a.opts)||a.opts._p9||!(p.locks||[]).length||a.opts.some(o=>!o||o._p9x||typeof o.f!=='function'))return a;
 let ch=0;const out=[];a.opts.forEach(o=>{const t=strip(o.t),L0=p.locks.find(l=>String(l.kw).split(/[,，]+/).map(x=>x.trim()).filter(Boolean).some(w=>t.includes(w)));if(!L0||cond(L0.c)){out.push(o);return}ch=1;
  if(L0.m==='hide')return;out.push(Object.assign({},o,{t:`🔒 ${o.t}`,s:`${L('ต้องการ','Requires')}: ${R(L0.h||condTxt(L0.c))}`,f(){lg(`🔒 ${L('ยังทำไม่ได้','Not yet possible')} — ${R(L0.h||condTxt(L0.c))}`)}}))});
 if(!ch)return a;if(!out.length)return a;out._p9=1;['_rz','_p6','_p7','_p8'].forEach(k=>{if(a.opts[k])out[k]=1});return Object.assign({},a,{opts:out})});
// ---------- 🕸️ แผนผังเหตุการณ์
const ND=id=>T_(()=>PX().nodes.find(n=>n.id===id));
function Q(id,w){const s=S._p9;if(!w){setTimeout(()=>T_(()=>runN(id)),900);return}s.q.push({id,a:(S.age|0)+w})}
function runN(id){const n=ND(id),s=S._p9;if(!n||!S.alive)return;s.dn[id]=1;const p=PX(),np=n.np>=0&&p.npc[n.np]?npcTxt(n.np):'';
 const O=n.o.map(o=>{const ok=cond(o.c);if(!ok&&o.m==='hide')return null;return{t:ok?R(o.t):`🔒 ${R(o.t)}`,s:ok?(o.mg>=0&&p.mg[o.mg]?`${E(p.mg[o.mg].ic||'🎯')} ${E(p.mg[o.mg].n)}`:''):`${L('ต้องการ','Requires')}: ${condTxt(o.c)}`,f(){if(!ok){lg(`🔒 ${condTxt(o.c)}`);return}
   const go=(win)=>{const out=ap(win?o.e:[]);lg(`${E(strip(n.t))} → ${R(o.t)}${o.lg?` — ${R(o.lg)}`:''}${out}${o.mg>=0?(win?` · ✅ ${L('สำเร็จ','success')}`:` · ❌ ${L('พลาด','failed')}`):''}`,win?'sum':'');const to=win?o.to:(o.tf||'');if(to)Q(to,Rn(o.w[0]|0,o.w[1]|0));setTimeout(rules,200)};
   if(o.mg>=0&&p.mg[o.mg])mgPlay(o.mg,go);else go(1)}}}).filter(Boolean);
 if(!O.length)return;if(n.mu)T_(()=>_pv10.mood(n.mu));const pxs=T_(()=>S.pvK.x.p3.px)||[],im=n.px>=0&&pxs[n.px]?(T_(()=>_pv3.pxImg(pxs[n.px],96))||''):'';ask(`🕸️ ${R(n.t)}`,`${im?`<div class="p9Px">${im}</div>`:''}${R(n.x)}${np?`<br><small>${np}</small>`:''}`,O)}
// ---------- 🧑 NPC มีชีวิต
const npcTxt=i=>{const p=PX(),c=p.npc[i],z=S._p9.np[i];if(!c||!z)return'';return`${E(c.ic||'🧑')} <b>${E(c.n)}</b> · ${L('อายุ','age')} ${z.ag}${z.dead?' · 🕯️ '+L('เสียชีวิตแล้ว','deceased'):''}${z.st==='married'?` · 💍 ${E(z.sp)}`:''}${z.ch?` · 👶×${z.ch}`:''}${z.fac?` · 🚩 ${E(z.fac)}`:''}`};
const SPN=['หลิน','อวี้','เหม่ย','ฟาง','ซิง','เฉิน','อาน','หยาง','จิน','ซู'],SPE=['Lin','Yu','Mei','Fang','Xing','Chen','An','Yang','Jin','Su'];
function npcYear(){const p=PX(),s=S._p9;(p.npc||[]).forEach((c,i)=>{const z=s.np[i];if(!z||z.dead)return;z.ag++;const met=s.met[i],say=h=>{if(met||Math.random()<.25)lg(`${E(c.ic||'🧑')} <b>${E(c.n)}</b> ${h}`,'')};
 if(z.st==='single'&&z.ag>=18&&z.ag<=45&&Math.random()<.07){z.st='married';z.sp=rp(EN()?SPE:SPN);say(L(`แต่งงานกับ${z.sp}`,`married ${z.sp}`))}
 else if(z.st==='married'&&z.ag<50&&Math.random()<.09){z.ch++;say(L('มีลูกคนใหม่','had a child'))}
 else if(Math.random()<.03){const F0=[].concat(T_(()=>S.pvK.x.p7.fac.map(f=>f.n))||[],T_(()=>S.pvK.x.fa.map(f=>f.n))||[]).filter(x=>x&&x!==z.fac);if(F0.length){z.fac=rp(F0);say(L(`ย้ายไปอยู่กับ${z.fac}`,`joined ${z.fac}`))}}
 if(Math.random()<(z.ag>60?(z.ag-60)*.012+.005:.004)){z.dead=1;say(L('เสียชีวิตแล้ว','has died')+(z.rel>2?eff({hp:-4}):''))}});
 const al=(p.npc||[]).map((c,i)=>i).filter(i=>!s.np[i].dead);if(al.length&&Math.random()<.08){const i=rp(al),c=p.npc[i],z=s.np[i];s.met[i]=1;
  const rv=c.rv&&(p.vars||[]).some(v=>v.id===c.rv)?c.rv:'';const dRel=d=>{z.rel+=d;if(rv)return setV(rv,(+s.v[rv]||0)+d);return''};
  ask(`${E(c.ic||'🧑')} ${E(c.n)}`,`${npcTxt(i)}${c.x?`<br><small>${R(c.x)}</small>`:''}<br><small>${L('ความสัมพันธ์','Bond')}: ${z.rel>0?'🙂'.repeat(Math.min(3,z.rel)):z.rel<0?'😠'.repeat(Math.min(3,-z.rel)):'·'}</small>`,[
   {t:L('🤲 ช่วยเรื่องที่เขากำลังเจอ','🤲 Help with what they face'),f(){lg(`${E(c.n)} ${L('ขอบคุณคุณ','thanks you')}${dRel(1)}${eff({karma:2,mp:-.03})}`)}},
   {t:L('🍵 นั่งคุยเรื่องชีวิต','🍵 Talk about life'),f(){lg(`${E(c.n)}: ${z.st==='married'?L(`"${z.sp}ยังรักข้าเหมือนวันแรก"`,`"${z.sp} still loves me like the first day"`):z.ch?L('"ลูกๆ โตเร็วเหลือเกิน"','"The kids grow so fast"'):L('"บางทีข้าก็เหงา"','"Sometimes I get lonely"')}${dRel(0)}${eff({cha:1})}`)}},
   {t:L('😤 เอาเปรียบ','😤 Take advantage'),f(){lg(`${E(c.n)} ${L('จะจำเรื่องนี้ไป','will remember this')}${dRel(-2)}${eff({mp:.05,karma:-3})}`)}}])}}
// ---------- 🗺️ สถานที่ (ต่อยอดแผนที่เดิม) · 📅 จบปี
H.on('year','pv9',()=>{const p=act();if(!p)return;const s=S._p9,a=S.age|0,K0=S.pvK;
 const lc=K0.loc;if(lc!=null&&lc>=0&&p.ple&&p.ple[lc]){const e=p.ple[lc],pl=T_(()=>K0.x.pl[lc])||{};const o=ap(e.e);if(o&&a%3===0)lg(`${E(pl.ic||'📍')} ${E(pl.n||'')}${o}`);if(e.gi>=0&&p.items[e.gi]&&Math.random()*100<(e.gp|0)){s.it[e.gi]=(+s.it[e.gi]||0)+1;lg(`${E(pl.ic||'📍')} ${L('เก็บได้','Gathered')} ${E(p.items[e.gi].ic||'📦')} ${E(p.items[e.gi].n)}`)}}
 npcYear();
 const due=s.q.filter(x=>x.a<=a);if(due.length){const e=due[0];s.q=s.q.filter(x=>x!==e);due.slice(1).forEach(x=>x.a=a+1);setTimeout(()=>runN(e.id),700)}
 else{const linked=new Set();(p.nodes||[]).forEach(n=>n.o.forEach(o=>{if(o.to)linked.add(o.to);if(o.tf)linked.add(o.tf)}));(p.rules||[]).forEach(r=>r.ev&&linked.add(r.ev));
  const C=(p.nodes||[]).filter(n=>!linked.has(n.id)&&!(n.once&&s.dn[n.id])&&a>=n.ag[0]&&a<=n.ag[1]&&(n.pl<0||K0.loc===n.pl)&&cond(n.c)&&Math.random()*100<(n.p||0));if(C.length)setTimeout(()=>runN(rp(C).id),700)}
 rules();hud()});
// ---------- 🎯 มินิเกมประกอบเอง (ลงทะเบียนในระบบมินิเกมกลาง)
let MG=null;
const PIECE={
 timing:(B,d,done)=>{let hit=0,n=0;const W=[34,24,14][d-1];B.innerHTML=`<p class="p9Mh">${L('แตะตอนเข็มอยู่ในช่องทอง','Tap when the needle is in the gold zone')} (3)</p><div class="p9Tm"><i style="left:${50-W/2}%;width:${W}%"></i><b class="p9Nd" style="animation-duration:${[1.6,1.2,.85][d-1]}s"></b></div><button class="gbtn p9Go">${L('หยุด!','Stop!')}</button>`;
  B.querySelector('.p9Go').onclick=()=>{const bar=B.querySelector('.p9Tm').getBoundingClientRect(),nd=B.querySelector('.p9Nd').getBoundingClientRect(),x=(nd.left+3-bar.left)/bar.width*100;if(Math.abs(x-50)<=W/2)hit++;n++;B.querySelector('.p9Mh').textContent=`${Math.abs(x-50)<=W/2?'✅':'❌'} ${n}/3`;if(n>=3)done(hit/3)}},
 rhythm:(B,d,done)=>{let k=0,ok=0,cur=-1,tm=0;const N=8,ms=[1100,800,560][d-1];B.innerHTML=`<p class="p9Mh">${L('แตะช่องที่สว่าง','Tap the lit tile')}</p><div class="p9Gr">${[...Array(9)].map((_,i)=>`<button data-i="${i}"></button>`).join('')}</div>`;const bs=[...B.querySelectorAll('.p9Gr button')];
  const nx=()=>{if(!MG||!MG.api.live())return;if(cur>=0)bs[cur].classList.remove('on');if(k>=N){done(ok/N);return}cur=Rn(0,8);bs[cur].classList.add('on');k++;clearTimeout(tm);tm=setTimeout(nx,ms)};bs.forEach((b,i)=>b.onclick=()=>{if(i===cur){ok++;b.classList.remove('on');cur=-1;clearTimeout(tm);tm=setTimeout(nx,180)}});nx()},
 door:(B,d,done)=>{let r=0,ok=0;const D=d+2,R0=3;const round=()=>{if(r>=R0){done(ok/R0);return}const g=Rn(0,D-1);B.innerHTML=`<p class="p9Mh">${L('จำประตูที่มีสมบัติ','Remember the treasure door')} (${r+1}/${R0})</p><div class="p9Dr">${[...Array(D)].map((_,i)=>`<button data-i="${i}">${i===g?'💎':'🚪'}</button>`).join('')}</div>`;const bs=[...B.querySelectorAll('.p9Dr button')];
  setTimeout(()=>{bs.forEach(b=>b.textContent='🚪');bs.forEach((b,i)=>b.onclick=()=>{if(i===g)ok++;b.textContent=i===g?'💎':'💨';r++;setTimeout(round,450)})},[900,650,450][d-1])};round()},
 guess:(B,d,done)=>{const T0=[8,7,6][d-1];let t=T0;const g=Rn(1,100);B.innerHTML=`<p class="p9Mh">${L('ทายเลข 1–100','Guess 1–100')} · ${L('เหลือ','left')} <b>${t}</b></p><div class="p9Gs"><input type="number" min="1" max="100" inputmode="numeric" aria-label="guess"><button class="gbtn">${L('ทาย','Guess')}</button></div><p class="p9Mr"></p>`;
  const I=B.querySelector('input'),O=B.querySelector('.p9Mr');B.querySelector('button').onclick=()=>{const v=+I.value;if(!v)return;t--;if(v===g){done(Math.max(.4,t/T0+.4));return}O.textContent=v<g?L('มากกว่านี้ ⬆️','Higher ⬆️'):L('น้อยกว่านี้ ⬇️','Lower ⬇️');B.querySelector('.p9Mh b').textContent=t;if(t<=0)done(0);I.value='';I.focus()}}};
function mgReg(){const G=window._mg2G;if(!G||G.p9mg)return;G.p9mg={n:L('ด่านของผู้สร้าง','Creator trial'),ic:'🎯',mt:L('ผ่านด่านที่ผู้สร้างโลกออกแบบ','Clear the trial designed by this world’s creator'),t:90,how:L('ทำตามที่แต่ละด่านบอก','Follow each stage'),
 init(B,api){const m=MG&&MG.m;if(!m){api.end(.5);return}MG.api=api;let i=0,sum=0;const next=()=>{if(!api.live())return;if(i>=m.pc.length){api.end(sum/m.pc.length);return}const pc=m.pc[i++];const W=document.createElement('div');W.className='p9Mg';B.innerHTML='';B.appendChild(W);(PIECE[pc.ty]||PIECE.timing)(W,pc.d|0||2,sc=>{sum+=sc;setTimeout(next,500)})};next()}}}
function mgPlay(i,cb){const m=PX().mg[i];mgReg();MG={m};const fin=sc=>{const win=(sc||0)*100>=(m.ok|0||60);MG=null;cb(win)};setTimeout(()=>{try{if(window._mg2H&&(window._mg2G||{}).p9mg)_mg2H.play('p9mg',{title:m.n,sub:m.x||''},(sc,skip)=>fin(skip?0:sc));else fin(Math.random())}catch(e){console.error('p9mg',e);fin(.5)}},400)}
function mgPreview(m){mgReg();MG={m};try{_mg2H.play('p9mg',{title:m.n,sub:m.x||''},(sc,skip)=>{MG=null;const pc=Math.round((sc||0)*100);T_(()=>toast(`${m.ic||'🎯'} ${pc}% ${pc>=(m.ok|0||60)?'✅ '+L('ผ่าน','pass'):'❌ '+L('ไม่ผ่าน','fail')}`));setTimeout(()=>T_(()=>_pv.rd()),400)})}catch(e){MG=null}}
// ---------- 🎒 ของ + ⚗️ คราฟต์ (เมนู ☰)
H.on('menu','pv9',m=>{try{const p=act();if(!p||!(p.items||[]).length)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.p9MB'))return;const n=Object.values(S._p9.it).reduce((a,b)=>a+(+b||0),0);g.insertAdjacentHTML('beforeend',`<button class="opt p9MB" onclick="_pv9.bag()">🎒 ${L('ของ & คราฟต์','Items & crafting')}<small>${n} ${L('ชิ้น','items')}</small></button>`)}catch(e){}});
function bag(){const p=act();if(!p)return;const s=S._p9;T_(()=>closeM());const o=[];
 p.items.forEach((it,i)=>{const n=+s.it[i]||0;if(n&&it.use)o.push({t:`${E(it.ic||'📦')} ${L('ใช้','Use')} ${E(it.n)} ×${n}`,s:it.x?R(it.x):'',f(){s.it[i]=n-1;lg(`${E(it.ic||'📦')} ${L('ใช้','Used')} <b>${E(it.n)}</b>${ap(it.e)}`,'sum');setTimeout(rules,200)}})});
 (p.rec||[]).forEach(r=>{const out=p.items[r.out];if(!out)return;const can=r.in.every(x=>(+s.it[x.i]||0)>=x.n)&&cond(r.c);const need=r.in.map(x=>`${E((p.items[x.i]||{}).ic||'📦')}${E((p.items[x.i]||{}).n||'?')}×${x.n}`).join(' + ');
  o.push({t:`⚗️ ${can?'':'🔒 '}${E(out.ic||'📦')} ${E(out.n)}`,s:need+(r.c?` · ${condTxt(r.c)}`:''),f(){if(!can){lg(`⚗️ ${L('วัตถุดิบหรือเงื่อนไขยังไม่ครบ','Missing ingredients or conditions')}: ${need}`);return}r.in.forEach(x=>s.it[x.i]=(+s.it[x.i]||0)-x.n);s.it[r.out]=(+s.it[r.out]||0)+1;lg(`⚗️ ${L('คราฟต์สำเร็จ','Crafted')} <b>${E(out.ic||'📦')} ${E(out.n)}</b>`,'epic')}})});
 o.push({t:L('✖ ปิด','✖ Close'),f(){}});o._rz=1;o._p6=1;o._p7=1;o._p8=1;o._p9=1;o.forEach(z=>{z._rzx=1;z._p6x=1;z._p7x=1;z._p8x=1;z._p9x=1});
 const inv=p.items.map((it,i)=>+s.it[i]?`${E(it.ic||'📦')}${E(it.n)}×${s.it[i]}`:'').filter(Boolean).join(' · ');choice(`🎒 ${L('ของ & คราฟต์','Items & crafting')}`,inv||L('ยังไม่มีของ','Nothing yet'),o)}
// ---------- 🪦 ตาย: บันทึกมรดกรุ่นถัดไป + ปุ่มเล่นต่อ
H.on('death','pv9',()=>{const k=T_(()=>S&&S.pvK),p=k&&k.x&&k.x.p9,s=S&&S._p9;if(!p||!s)return;const tp=document.getElementById('p9Tp');if(tp)tp.remove();const hd=document.getElementById('p9Hud');if(hd)hd.remove();
 if(!p.gen)return;const c=(p.gen.car|0)/100,v={};(p.vars||[]).forEach(d=>{if(d.ty!=='flag')v[d.id]=Math.round((+s.v[d.id]||0)*c*100)/100;else if(c>=.5)v[d.id]=s.v[d.id]});const it={};for(const i in s.it)if(+s.it[i])it[i]=Math.floor(s.it[i]*c);
 T_(()=>LS.set('murim_p9gen_'+k.c,{g:s.gen,v,it,n:String(S.name||'').slice(0,20),at:Date.now(),go:0}));
 let n=0;const iv=setInterval(()=>{const el=document.getElementById('end');if(++n>30){clearInterval(iv);return}if(!el||el.querySelector('.p9Gen'))return;clearInterval(iv);
  el.insertAdjacentHTML('beforeend',`<div class="p9Gen"><button class="gbtn" onclick="_pv9.next('${E(k.c)}')">👑 ${L('เล่นต่อเป็นรุ่นที่','Continue as generation')} ${s.gen+1}</button><small>${L('รับค่าต่อ','Inherit')} ${p.gen.car|0}%</small></div>`)},500)});
function next(c){const G=T_(()=>LS.get('murim_p9gen_'+c,null));if(G){G.go=1;G.at=Date.now();T_(()=>LS.set('murim_p9gen_'+c,G))}T_(()=>{if(window._pv&&_pv.heir)_pv.heir();else _pv.again()})}
// ---------- 🧪 แผงทดสอบ (เฉพาะทดลองเล่นจากหน้าสร้าง)
function tpanel(){if(document.getElementById('p9Tp')||!act())return;const d=document.createElement('div');d.id='p9Tp';d.innerHTML=`<button class="p9TpB" onclick="_pv9.tp()" aria-label="test panel">🧪</button><div class="p9TpC"></div>`;document.body.appendChild(d)}
function tp(){const d=document.getElementById('p9Tp');if(!d)return;const c=d.querySelector('.p9TpC'),op=!d.classList.contains('on');d.classList.toggle('on',op);if(op)tpDraw()}
function tpDraw(){const d=document.getElementById('p9Tp'),c=d&&d.querySelector('.p9TpC'),p=act();if(!c||!p)return;const s=S._p9,ok=x=>x?'✅':'❌';
 c.innerHTML=`<h5>🧪 ${L('แผงทดสอบ','Test panel')} · ${L('อายุ','age')} ${S.age|0}</h5><div class="p9TpR"><button onclick="_pv9.tj(1)">⏩ +1</button><button onclick="_pv9.tj(5)">⏩ +5</button><button onclick="_pv9.tpDraw()">🔄</button></div>
 <div class="p9TpR"><select id="p9TK">${['hp','power','money','int','cha','karma','fame','life','cs1','cs2'].concat((p.vars||[]).map(v=>'v:'+v.id)).map(k=>`<option>${k}</option>`).join('')}</select><input id="p9TV" type="number" value="50"><button onclick="_pv9.ts()">${L('ตั้ง','Set')}</button></div>
 ${(p.nodes||[]).length?`<div class="p9TpR"><select id="p9TN">${p.nodes.map(n=>`<option value="${n.id}">${n.id} ${E(n.t)}</option>`).join('')}</select><button onclick="_pv9.tn()">▶ ${L('บังคับเกิด','Force')}</button></div>`:''}
 <div class="p9TpL">${(p.vars||[]).map(v=>`${E(v.ic)} ${E(v.n)} = <b>${+s.v[v.id]||0}</b>`).join('<br>')}
 ${(p.rules||[]).length?`<hr>${p.rules.map((r,i)=>`${ok(cond(r.c))} ⚙️ ${E(r.n||'#'+(i+1))} <small>${condTxt(r.c)}</small>${s.rf[i]?' · '+L('ทำงานแล้ว','fired'):''}`).join('<br>')}`:''}
 ${(p.locks||[]).length?`<hr>${p.locks.map(l=>`${ok(cond(l.c))} 🔒 “${E(l.kw)}” <small>${condTxt(l.c)}</small>`).join('<br>')}`:''}
 ${(p.nodes||[]).length?`<hr>${p.nodes.map(n=>`${ok(cond(n.c)&&(S.age|0)>=n.ag[0]&&(S.age|0)<=n.ag[1])} 🕸️ ${n.id} ${E(n.t)}${s.dn[n.id]?' ✔':''}`).join('<br>')}`:''}
 ${T_(()=>S.pvK.x.p7.end.length)?`<hr>${L('ตอนจบลับ: ดูเงื่อนไขในแท็บ 🏛️','Secret endings: see 🏛️ tab')}`:''}</div>`}
function tj(n){let i=0;const st=()=>{if(i>=n||!S||!S.alive){tpDraw();return}if(document.querySelector('#mask.on')){setTimeout(st,500);return}i++;T_(()=>passYear());setTimeout(st,450)};st()}
function ts(){const k=(document.getElementById('p9TK')||{}).value,v=+(document.getElementById('p9TV')||{}).value||0;if(!k)return;if(k.startsWith('v:'))setV(k.slice(2),v);else if(k==='money'){const t=T_(()=>typeof S.money==='number'?S:S.mw);if(t)t.money=v}else if(k==='life')S.lifespan=v;else if(k==='cs1'||k==='cs2'){if(S.pvK.cv)S.pvK.cv[k==='cs1'?0:1]=cl(v,0,100)}else S[k]=v;T_(()=>render());rules();tpDraw()}
function tn(){const id=(document.getElementById('p9TN')||{}).value;if(id){T_(()=>closeM());runN(id)}}
// ข้อความอธิบายเงื่อนไข (ให้ผู้เล่นอ่าน)
const KN=()=>{const p=PX()||T_(()=>_pv._f().x.p9)||{},o={age:L('อายุ','age'),hp:'❤️',power:'⚡',money:'💰',int:'🧠',cha:'💬',karma:'☯',fame:'⭐',life:'⏳',cs1:L('ค่าพิเศษ 1','custom 1'),cs2:L('ค่าพิเศษ 2','custom 2'),fac:L('ฝ่าย#','faction#'),loc:L('สถานที่#','place#'),fam:L('ตระกูล#','family#'),fac7:L('ฝ่าย(ลึก)#','faction(deep)#'),race:L('เผ่า#','race#'),realm:L('อยู่โลกคู่','in twin realm'),kill:L('ฆ่า','kills'),sl:L('เลเวลระบบ','System lv'),trust:L('ความไว้ใจ AI','AI trust'),gen:L('รุ่น','generation'),tal:L('มีพรสวรรค์','has talent'),sk:L('มีวิชา','knows skill')};(p.vars||[]).forEach(v=>o['v:'+v.id]=`${v.ic||''}${v.n}`);(p.items||[]).forEach((it,i)=>o['it:'+i]=`${it.ic||''}${it.n}`);(p.nodes||[]).forEach(n=>o['nd:'+n.id]=`🕸️${n.t}`);return o};
function condTxt(c){if(!c||!c.it)return'';const N0=KN();const t=c.it.map(d=>`${E(N0[d.k]||d.k)} ${d.c} ${E(d.v)}`).join(c.op==='or'?L(' หรือ ',' or '):L(' และ ',' and '));return c.not?`${L('ไม่ใช่','NOT')} (${t})`:t}
const css=document.createElement('style');css.textContent=`#p9Hud{display:flex;flex-wrap:wrap;gap:4px 10px;padding:4px 10px;font-size:12px}#p9Hud .p9B{display:flex;align-items:center;gap:6px;min-width:0}#p9Hud .p9B span{white-space:nowrap;opacity:.85}#p9Hud .p9B i{display:block;width:64px;height:6px;border-radius:3px;background:#ffffff1f;overflow:hidden}#p9Hud .p9B i b{display:block;height:100%;background:#f5c542;transform-origin:left;transition:transform var(--tx-m,200ms) var(--tx-ez,ease)}#p9Hud .p9B em{font-style:normal;font-weight:700}
#modal .p9Mg{text-align:center}#modal .p9Mh{margin:4px 0 10px;font-weight:700}#modal .p9Tm{position:relative;height:28px;border-radius:14px;background:#ffffff14;overflow:hidden;margin:8px 0 14px}#modal .p9Tm i{position:absolute;top:0;bottom:0;background:#f5c54266}#modal .p9Nd{position:absolute;top:2px;bottom:2px;left:0;width:100%;animation:p9Swing 1.2s ease-in-out infinite alternate}#modal .p9Nd::before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;border-radius:3px;background:#fff}
@keyframes p9Swing{from{transform:translateX(0)}to{transform:translateX(calc(100% - 6px))}}#modal .p9Go{min-width:140px;min-height:44px}
#modal .p9Gr{display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center}#modal .p9Gr button{height:64px;border-radius:12px;background:#ffffff14;border:1px solid #ffffff22}#modal .p9Gr button.on{background:#f5c542;box-shadow:0 0 0 3px #f5c54255}
#modal .p9Dr{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}#modal .p9Dr button{font-size:30px;width:64px;height:76px;border-radius:12px;background:#ffffff14;border:1px solid #ffffff22}#modal .p9Gs{display:flex;gap:8px;justify-content:center}#modal .p9Gs input{width:100px;min-height:44px;text-align:center}
#p9Tp{position:fixed;left:10px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:9000}#p9Tp .p9TpB{width:44px;height:44px;border-radius:50%;background:#1d1d2b;border:1px solid #f5c54288;font-size:20px}#p9Tp .p9TpC{display:none}#p9Tp.on .p9TpC{display:block;position:absolute;left:0;bottom:52px;width:min(320px,86vw);max-height:60vh;overflow:auto;padding:10px;border-radius:12px;background:#15151f;border:1px solid #ffffff22;font-size:12px;line-height:1.5}
#p9Tp .p9TpR{display:flex;gap:6px;margin:6px 0;flex-wrap:wrap}#p9Tp .p9TpR>*{min-height:34px}#p9Tp input{width:70px}#p9Tp h5{margin:0 0 6px}#modal .p9Px{text-align:center;margin-bottom:8px}#modal .p9Px img{image-rendering:pixelated}#end .p9Gen{display:flex;align-items:center;gap:10px;margin:12px 0}
@media (prefers-reduced-motion:reduce){#modal .p9Nd{animation-duration:3s!important}#p9Hud .p9B i b{transition:none}}`;document.head.appendChild(css);
window._pv9={val,cond,fx,fxOk,ap,setV,condTxt,KN,bag,next,tp,tpDraw,tj,ts,tn,mgPlay,mgPreview,runN,hud,R};
// หน้าสร้างอยู่ไฟล์แยก (pv9e.js) เพื่อให้ไฟล์นี้เล็กพอโหลดตอนเล่น
try{wReady('pv9')}catch(e){}
})();
