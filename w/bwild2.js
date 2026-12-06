// ============================================================
// /w/bwild2.js 🐾 โลกสัตว์ ชั้นสอง (ต่อจาก bwild.js · เฉพาะร่างสัตว์ S.beastMode && !human · BLOCK 365 · ใช้จุดเกาะ H)
//  สถานะ S._bw2 {pr ตำแหน่ง 0-4, mt คู่ (ชื่อ), cb ลูก, hm ใจมนุษย์ -5..5, fr เพื่อนต่างสายพันธุ์ {sp,n}, br สายวิวัฒน์ที่ได้ฉายาแล้ว, hr ทายาทของใคร}
//  🧬 ต้นไม้วิวัฒน์: สายตามตัวนับใน S._bw.c ที่เด่นที่สุด (นักล่า/ผู้รักษา/จันทรา/เงา/สายน้ำ/ครึ่งคน) · ถึงร่างที่ 2 ได้ฉายาสาย
//  🐺 ตำแหน่งในฝูง/ถิ่น 5 ขั้น · 💞 คู่และลูก · ตายตอนมีลูก → LS murim_bwHeir ชีวิตสัตว์ถัดไป (สายพันธุ์เดียวกัน 3 วัน) เกิดเป็นทายาท
//  🏘️ ใจมนุษย์ (hm) · 🦊 เพื่อนต่างสายพันธุ์ · 🏁 ตอนจบโลกสัตว์ 6 แบบ
//  ธงให้ evp-bst2.js: bw2_pack bw2_solo bw2_mate bw2_cub bw2_fr bw2_hmP bw2_hmN bw2_pr2 bw2_pr4 · ผลจากเหตุการณ์ fx:'bw2' + bw2:{pr,hm,mt,cb,fr}
// ============================================================
try{(()=>{if(window._bw2)return;
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s==null?'':s)}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)];
const on=()=>{try{return!!(S&&S.alive&&S.beastMode&&!S.beastMode.human)}catch(e){return false}};
const lg=(h,c)=>{try{log(h,c||'good')}catch(e){}};
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ef=o=>{try{return window._story&&_story.eff?_story.eff(o):''}catch(e){return''}};
const PACK=['หมาป่า','วานร','กระเรียน','ปลาคาร์ป'];
const sp=()=>{try{return S.beastMode.sp||'สัตว์'}catch(e){return'สัตว์'}};
const isPack=()=>PACK.includes(sp());
const RANK=()=>isPack()?['ลูกฝูง','นักล่าในฝูง','ผู้คุ้มกันฝูง','รองจ่าฝูง','จ่าฝูง']:['สัตว์จร','เจ้าของถ้ำ','เจ้าถิ่น','ผู้ครองหุบ','เจ้าแห่งป่า'];
const BR={meat:['🩸','สายนักล่า','กินเนื้อ ล่าไม่ยั้ง'],herb:['🌿','สายผู้รักษา','กินสมุนไพร รักษาตัวเองและคนอื่น'],moon:['🌕','สายจันทรา','บำเพ็ญใต้แสงจันทร์'],shadow:['🌑','สายเงา','ซ่อนตัว ลอบเร้น'],water:['💧','สายสายน้ำ','ใกล้น้ำ ไหลไปตามทาง'],human:['🧍','สายครึ่งคน','ใกล้มนุษย์ เข้าใจภาษาคน']};
const STG=['ลูกสัตว์','สัตว์ป่า','อสูร','อสูรเทพ','อสูรศักดิ์สิทธิ์'];
const B2=()=>{if(!S._bw2||typeof S._bw2!=='object')S._bw2={pr:0,mt:'',cb:0,hm:0,fr:null,br:'',hr:'',ini:0};return S._bw2};
const domBr=()=>{try{const c=(S._bw&&S._bw.c)||{};const k=Object.keys(BR).sort((a,b)=>(c[b]|0)-(c[a]|0))[0];return(c[k]|0)>0?k:''}catch(e){return''}};
function sync(){const b=B2(),f=(S.edf=S.edf||{});f.bw2_pack=isPack()?1:0;f.bw2_solo=isPack()?0:1;f.bw2_mate=b.mt?1:0;f.bw2_cub=b.cb>0?1:0;f.bw2_fr=b.fr?1:0;f.bw2_hmP=b.hm>=2?1:0;f.bw2_hmN=b.hm<=-2?1:0;f.bw2_pr2=b.pr>=2?1:0;f.bw2_pr4=b.pr>=4?1:0;f.bw2_nomate=b.mt?0:1}
// ---------- ผลจากเหตุการณ์ (fx:'bw2') ----------
(window._evfx=window._evfx||{}).bw2=(ctx,o)=>{try{if(!on())return;const b=B2(),d=o&&o.bw2;if(!d)return;let t='';
 if(d.pr){const n=Math.max(0,Math.min(4,b.pr+d.pr));if(n!==b.pr){b.pr=n;t+=` · 🐾 ตำแหน่ง: ${RANK()[n]}`}}
 if(d.hm){b.hm=Math.max(-5,Math.min(5,b.hm+d.hm));t+=` · 🏘️ ใจมนุษย์ ${d.hm>0?'+':''}${d.hm}`}
 if(d.mt&&!b.mt){b.mt=typeof d.mt==='string'?d.mt:rp(['แสงหิมะ','เงาพุ่ม','หางไฟ','ตาอำพัน','รอยจันทร์','เสียงลม']);t+=` · 💞 คู่ของคุณ: ${E(b.mt)}`}
 if(d.cb){b.cb=Math.max(0,b.cb+d.cb);t+=` · 🍼 ลูก ${b.cb} ตัว`}
 if(d.fr&&!b.fr){b.fr={sp:d.fr,n:rp(['หูยาว','ขนปุย','ตาเดียว','หางกุด','จุดดำ'])};t+=` · 🦊 เพื่อนใหม่: ${E(b.fr.sp)}ชื่อ${E(b.fr.n)}`}
 sync();if(t)lg(`<small style="opacity:.85">${t.slice(3)}</small>`,'sum')}catch(e){console.error('bw2 fx',e)}};
// ---------- 🧬 ฉายาสาย ----------
function brCheck(){const b=B2(),st=(S.beastMode&&S.beastMode.st)|0,k=domBr();if(b.br||st<2||!k)return;b.br=k;const r=BR[k];
 lg(`🧬 <b>${E(sp())}${r[1]}</b> — ร่างของคุณเลือกทางของมันแล้ว (${r[2]})${ef(k==='meat'?{pw:.05}:k==='herb'?{hp:20,karma:4}:k==='moon'?{int:5}:k==='shadow'?{cha:3,int:2}:k==='water'?{hp:10,int:3}:{cha:5})}`,'epic');try{island({ic:r[0],h:'สายวิวัฒน์',t:sp()+r[1]})}catch(e){}}
// ---------- 👪 ทายาท ----------
function heirIn(){const b=B2();if(b.ini)return;b.ini=1;try{const H0=LSg('murim_bwHeir',null);if(H0&&H0.sp===sp()&&Date.now()-H0.at<3*864e5){LSs('murim_bwHeir',null);b.hr=H0.n;b.pr=Math.min(2,(H0.pr|0)>=3?1:0);
 lg(`👪 คุณเกิดเป็นลูกของ <b>${E(H0.n)}</b>${H0.pr>=3?` ${E(RANK()[H0.pr])}ที่สัตว์ทั้งถิ่นยังจำได้`:''} กลิ่นของพ่อแม่ยังติดอยู่ที่ถ้ำ${ef({fame:5,hp:10})}`,'epic')}}catch(e){}}
// ---------- 🏁 ตอนจบ ----------
function ending(){const b=S&&S._bw2;if(!b)return null;const st=(S.beastMode&&S.beastMode.st)|0,k=b.br,kar=+S.karma||0,fm=+S.fame||0;
 if(st>=3&&kar>=40)return['🌟','สัตว์เทพ','ร่างของคุณกลายเป็นแสงก่อนจะแตะพื้น ภูเขาลูกนั้นถูกตั้งชื่อตามคุณ'];
 if(b.hm>=4)return['🏘️','ผู้พิทักษ์ที่มนุษย์รัก','หมู่บ้านทำรูปปั้นคุณไว้หน้าทางเข้าป่า เด็กๆ เอาดอกไม้มาวางทุกเช้า'];
 if(b.hm<=-4)return['🏹','ตำนานที่มนุษย์กลัว','พวกเขายังเล่าเรื่องคุณให้เด็กฟังก่อนนอน ให้เด็กไม่กล้าเข้าป่าตอนกลางคืน'];
 if(b.pr>=4)return['👑',RANK()[4]+'ผู้ยิ่งใหญ่','ไม่มีใครในถิ่นนี้กล้าแตะที่ที่คุณเคยนอน มันว่างอยู่อย่างนั้นอีกหลายรุ่น'];
 if(b.cb>=3)return['🍼','บรรพบุรุษของสายเลือด',`ลูก ${b.cb} ตัวของคุณกระจายไปทั่วป่า ทุกตัวมีรอยเดียวกับคุณ`];
 if(b.fr)return['🦊','เพื่อนข้ามสายพันธุ์',`${b.fr.sp}ชื่อ${b.fr.n}มานั่งข้างคุณในวันสุดท้าย แล้วไม่ไปไหนอีกสามวัน`];
 return['🍃','สัตว์ธรรมดาที่มีความสุข','คุณไม่ได้เป็นตำนานของใคร แต่ทุกฤดูที่ผ่านมา คุณได้กินอิ่มและได้นอนอุ่น']}
// ---------- เกาะเหตุการณ์ ----------
H.on('year','bw2',()=>{try{if(!on())return;const b=B2();heirIn();if(S._bw&&S._bw.al&&b.pr<4)b.pr=4;sync();brCheck();
 // ลูกโตแล้วออกจากถ้ำ (ปีละครั้งบ้าง)
 if(b.cb>0&&Math.random()<.08){lg(`🍼 ลูกตัวหนึ่งของคุณโตพอจะออกไปหาถิ่นของตัวเอง มันหันกลับมามองครั้งเดียว${ef({karma:2})}`,'sum')}}catch(e){console.error('bw2',e)}});
H.on('death','bw2',()=>{try{const b=S&&S._bw2;if(!b||!S.beastMode||S.beastMode.human)return;if(b.cb>0)LSs('murim_bwHeir',{sp:sp(),n:S.name||'สัตว์นิรนาม',pr:b.pr,at:Date.now()});
 const r=ending();if(!r)return;lg(`${r[0]} <b>ตอนจบในโลกสัตว์: ${E(r[1])}</b> — ${E(r[2])}`,'myth');try{island({ic:r[0],h:'ตอนจบในโลกสัตว์',t:r[1]})}catch(e){}}catch(e){}});
H.on('menu','bw2',m=>{try{if(!on())return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.bw2B'))return;g.insertAdjacentHTML('beforeend','<button class="opt bw2B" onclick="_bw2.open()">🧬 ต้นไม้วิวัฒน์และฝูง</button>')}catch(e){}});
function open(){if(!on())return;const b=B2(),st=Math.min(4,(S.beastMode.st|0)),k=b.br||domBr(),c=(S._bw&&S._bw.c)||{},mx=Math.max(1,...Object.values(c).map(v=>v|0)),R=RANK();
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🧬 ต้นไม้วิวัฒน์และฝูง</h3>
 <div class="bw2T">${STG.map((n,i)=>`<div class="${i<st?'done':i===st?'on':''}"><b>${i<2||!k?n:`${n}${BR[k][1]}`}</b>${i===st?'<small>ตอนนี้</small>':''}</div>`).join('<i>›</i>')}</div>
 <p class="tag2">สายวิวัฒน์ขึ้นกับสิ่งที่คุณกินและทำมากที่สุด${b.br?` · ได้ฉายา <b>${E(sp()+BR[b.br][1])}</b> แล้ว`:' · ถึงร่างที่ 3 จะได้ฉายาสาย'}</p>
 <div class="bw2C">${Object.entries(BR).map(([kk,r])=>`<div class="${kk===k?'on':''}"><span>${r[0]} ${r[1]}</span><i><em style="width:${Math.round((c[kk]|0)/mx*100)}%"></em></i></div>`).join('')}</div>
 <h4>🐾 ${isPack()?'ฝูง':'ถิ่น'}</h4><div class="bw2R">${R.map((n,i)=>`<span class="${i===b.pr?'on':i<b.pr?'done':''}">${n}</span>`).join('')}</div>
 <p>${b.mt?`💞 คู่: <b>${E(b.mt)}</b>`:'💞 ยังไม่มีคู่'} · 🍼 ลูก ${b.cb} ตัว${b.fr?` · 🦊 เพื่อน: ${E(b.fr.sp)}ชื่อ${E(b.fr.n)}`:''}${b.hr?` · 👪 ลูกของ ${E(b.hr)}`:''}</p>
 <p>🏘️ ใจมนุษย์ต่อคุณ: <b>${b.hm>=2?'ใจดีกับคุณ':b.hm<=-2?'กลัวและล่าคุณ':'ยังไม่แน่ใจ'}</b> (${b.hm>0?'+':''}${b.hm})</p>`,'bw2')}
const st=document.createElement('style');st.textContent=`#modal[data-k="bw2"] .bw2T{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:8px 0}#modal[data-k="bw2"] .bw2T div{padding:6px 8px;border-radius:10px;background:#ffffff0d;font-size:12px;text-align:center}#modal[data-k="bw2"] .bw2T div.done{opacity:.6}#modal[data-k="bw2"] .bw2T div.on{background:#f2c46d;color:#2a1a12}#modal[data-k="bw2"] .bw2T small{display:block;font-size:10.5px}#modal[data-k="bw2"] .bw2T i{opacity:.5;font-style:normal}
#modal[data-k="bw2"] .bw2C div{display:grid;grid-template-columns:120px 1fr;gap:8px;align-items:center;font-size:12.5px;margin:4px 0}#modal[data-k="bw2"] .bw2C div.on span{color:#f2c46d;font-weight:700}#modal[data-k="bw2"] .bw2C i{height:7px;border-radius:9px;background:#ffffff14;overflow:hidden}#modal[data-k="bw2"] .bw2C em{display:block;height:100%;background:#f2c46d}
#modal[data-k="bw2"] .bw2R{display:flex;flex-wrap:wrap;gap:4px}#modal[data-k="bw2"] .bw2R span{padding:4px 9px;border-radius:999px;background:#ffffff0d;font-size:12px}#modal[data-k="bw2"] .bw2R span.done{opacity:.55}#modal[data-k="bw2"] .bw2R span.on{background:#f2c46d;color:#2a1a12;font-weight:700}`;document.head.appendChild(st);
window._bw2={open,ending,sync};
})()}catch(e){console.error('bwild2.js',e)}
try{wReady('bwild2')}catch(e){}
