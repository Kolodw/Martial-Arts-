// ============================================================
// /w/vow.js 🕯️ คำสาบานแห่งชีวิต + 📖 เรื่องย่อชีวิตแบบหน้านิยายในหน้าจบ
//  🕯️ เริ่มชีวิต (ชีวิตที่ 3 ขึ้นไป) → เลือกคำสาบาน 1 ใน 3 (หรือไม่สาบาน) · ติดตามตลอดชีวิต · จบชีวิตตัดสินว่ารักษาได้ไหม
//     รักษาได้ → ฉากเต็มจอ + "พรแห่งคำสาบาน" ชีวิตถัดไป (พลัง +5% ตอนอายุ 16) + นับสถิติ · ผิดคำสาบาน → ฉากเงียบๆ ไม่มีโทษ
//     เกณฑ์ปรับจากจำลองเล่นสุ่ม (6 ธ.ค.): กรรม +30/ชื่อเสียง +300 ผ่านเองแทบทุกชีวิต → 120/1,000 · ไม่ฆ่า ต้องอยู่ถึง 60 · ลูก 2 คน
//     S._vw {k,ok,fail,sp,why} · LS murim_vows {n:ทำได้,t:ทั้งหมด,bless:1}
//  📖 เก็บบรรทัดเรื่องใหญ่ (epic/myth) ระหว่างชีวิตด้วย H.filter('feed') → S._vwL · หน้าจบเลือก 5 ฉากเป็น "บท" แบบหน้านิยาย
// ============================================================
(function(){if(window._vow)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<!--[\s\S]*?-->/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const M=()=>window._myth||null;
const W=()=>{try{return M()?M().W():'murim'}catch(e){return'murim'}};
const lives=()=>{try{return(LSg('murim_graves',[])||[]).length}catch(e){return 0}};
const life=()=>{try{return Math.max(40,+S.lifespan||0)}catch(e){return 70}};
const ch=()=>{try{return(S.children||S.kids||[]).length|0}catch(e){return 0}};
const sp=()=>{try{const s=S.spouse;return s?String(s.n||s.name||s):''}catch(e){return''}};
// คำสาบาน: k, ไอคอน, ชื่อ, คำอธิบาย, ใช้ได้ไหม, ผ่านไหมตอนตาย (คืน true/false), ติดตามทุกปี (คืน 'fail' ถ้าผิดแล้ว)
const VW=[
 ['old','🌳','อยู่จนผมขาวทั้งหัว','มีชีวิตถึงอายุขัยเกือบเต็ม (85%)',()=>true,()=>(S.age|0)>=Math.min(life()*.85,110)],
 ['clean','🕊️','มือไม่เปื้อนเลือด','ทั้งชีวิตไม่ฆ่าใครเลยสักคน (ต้องอยู่ถึงอายุ 60)',()=>W()!=='beast',()=>(S.age|0)>=60&&!(S.kills|0),()=>(S.kills|0)>0?'fail':''],
 ['fam','👨‍👩‍👧','บ้านที่เต็มไปด้วยเสียงเด็ก','มีลูกอย่างน้อย 2 คน',()=>W()!=='beast',()=>ch()>=2],
 ['one','💞','รักเดียวตลอดชีวิต','แต่งงานกับคนเดียว และไม่เปลี่ยนคู่จนวันสุดท้าย',()=>W()!=='beast',()=>!!S._vw.sp&&!S._vw.fail,()=>{const s=sp();if(s&&!S._vw.sp)S._vw.sp=s;else if(S._vw.sp&&s&&s!==S._vw.sp)return'fail';return''}],
 ['good','☯️','คนดีของแผ่นดิน','กรรมดีเพิ่มขึ้นอย่างน้อย 120 จากตอนเกิด',()=>true,()=>(S.karma|0)-(S._vw.k0|0)>=120],
 ['high','⛰️','ยืนบนยอดเขา','ไปถึงขั้นพลังเกินครึ่งทางของโลกนี้',()=>['murim','xian','god','soul','sky','beast'].includes(W()),()=>{try{return M().RI()>=M().RMAX()*.5}catch(e){return false}}],
 ['fame','⭐','ชื่อที่คนทั้งแผ่นดินรู้จัก','ชื่อเสียงเพิ่มขึ้นอย่างน้อย 1,000 จากตอนเกิด',()=>true,()=>(S.fame|0)-(S._vw.f0|0)>=1000],
 ['free','🍃','ไม่ก้มหัวให้ใคร','ไม่เข้าสังกัดสำนัก/นิกายใดเลยทั้งชีวิต',()=>['murim','xian'].includes(W()),()=>!S._vw.fail&&(S.age|0)>=25,()=>S.faction?'fail':'']];
const V=k=>VW.find(v=>v[0]===k);
function offer(){if(!S||!S.alive||S._vw)return;if(lives()<2)return;
 const ok=VW.filter(v=>{try{return v[4]()}catch(e){return false}});const pk=[];while(pk.length<3&&ok.length){pk.push(ok.splice(Math.floor(Math.random()*ok.length),1)[0])}
 const st=LSg('murim_vows',{n:0,t:0});
 try{choice('🕯️ คำสาบานแห่งชีวิต',`ก่อนลืมตาดูโลก เสียงหนึ่งถามว่าชีวิตนี้คุณจะสาบานต่อฟ้าว่าอะไร<br><span class="tag2">รักษาคำสาบานได้จนวันสุดท้าย → ฉากพิเศษตอนจบ + พรติดตัวชีวิตหน้า · ผิดคำสาบานไม่มีโทษ${st.t?` · ที่ผ่านมารักษาได้ ${st.n}/${st.t}`:''}</span>`,
  pk.map(v=>({_my:1,t:`${v[1]} ${v[2]}`,s:v[3],f(){S._vw={k:v[0],k0:S.karma|0,f0:S.fame|0,a0:S.age|0};try{log(`🕯️ คุณสาบานต่อฟ้าว่า「${v[2]}」— ${v[3]}`,'myth')}catch(e){}}})).concat([{_my:1,t:'🌫️ ไม่สาบานอะไร',s:'ใช้ชีวิตตามลม',f(){S._vw={k:'',k0:0,f0:0}}}]))}catch(e){}}
// ---------- เกาะ ----------
H.on('life','vow',()=>{try{if(!S)return;delete S._vw;S._vwL=[];const st=LSg('murim_vows',{n:0,t:0});
 if(st.bless){S._vwB=1;st.bless=0;LSs('murim_vows',st)}
 setTimeout(()=>{try{offer()}catch(e){}},2600)}catch(e){}});
H.on('year','vow',()=>{try{if(!S||!S.alive)return;
 if(S._vwB&&(S.age|0)>=16){S._vwB=0;try{log(`🕯️ พรแห่งคำสาบานจากชาติก่อนตื่นขึ้นในตัวคุณ${M()?M().eff({pw:.05,karma:2}):''}`,'myth')}catch(e){}}
 const w=S._vw;if(!w||!w.k||w.fail)return;const v=V(w.k);if(v&&v[6]){const r=v[6]();if(r==='fail'){w.fail=1;try{log(`🕯️ คำสาบาน「${v[2]}」ขาดสะบั้นลงแล้ว…`,'sum')}catch(e){}}}
 if(!w.mid&&(S.age|0)-(w.a0|0)>=30&&!w.fail){w.mid=1;try{log(`🕯️ คุณยังรักษาคำสาบาน「${v?v[2]:''}」ไว้ได้ — ${v?v[3]:''}`,'sum')}catch(e){}}}catch(e){}});
H.filter('feed','vow',a=>{try{if(a&&S&&S.alive&&/epic|myth/.test(a.cls||'')){const t=strip(a.html);if(t.length>12&&!/^🕯️/.test(t)){S._vwL=S._vwL||[];if(S._vwL.length<80)S._vwL.push({a:S.age|0,t:t.slice(0,220),m:/myth/.test(a.cls)?1:0})}}}catch(e){}return a});
let END=null;
H.on('death','vow',()=>{try{if(!S)return;const w=S._vw,v=w&&w.k?V(w.k):null;let res=null;
 if(v){let ok=false;try{ok=!w.fail&&!!v[5]()}catch(e){}res={v,ok};const st=LSg('murim_vows',{n:0,t:0});st.t=(st.t|0)+1;if(ok){st.n=(st.n|0)+1;st.bless=1}LSs('murim_vows',st);
  setTimeout(()=>{try{if(ok&&M())M().cine({ic:v[1],pre:'คำสาบานแห่งชีวิต',big:'รักษาไว้ได้จนวันสุดท้าย',sub:v[2]+' — ชีวิตหน้าจะได้รับพร',k:'gold',ms:2600})}catch(e){}},400)}
 END={res,L:pick(S._vwL||[]),n:String(S.name||''),age:S.age|0};endCard()}catch(e){console.error('vow death',e)}});
// ---------- 📖 เรื่องย่อ ----------
function pick(L){if(!L.length)return[];if(L.length<=5)return L;const out=[L[0]];const mid=L.slice(1,-1);const my=mid.filter(x=>x.m);const pool=(my.length>=3?my:mid);
 const step=pool.length/3;for(let i=0;i<3;i++)out.push(pool[Math.min(pool.length-1,Math.floor(step*i+step/2))]);out.push(L[L.length-1]);
 return out.filter((x,i,a)=>a.indexOf(x)===i).sort((a,b)=>a.a-b.a)}
const TH=['๑','๒','๓','๔','๕','๖'];
function endCard(){let n=0;const iv=setInterval(()=>{n++;if(n>60){clearInterval(iv);return}const e=$('end');if(!e||!e.classList.contains('on')||!END)return;clearInterval(iv);if(e.querySelector('.vwBook'))return;
 const r=END.res;if(!END.L.length&&!r)return;
 const d=document.createElement('div');d.className='vwBook';
 d.innerHTML=`<div class="vwT">📖 เรื่องย่อชีวิตของ ${E(END.n)}</div>${r?`<div class="vwV ${r.ok?'ok':'no'}">${r.v[1]} คำสาบาน「${E(r.v[2])}」 — ${r.ok?'<b>รักษาไว้ได้</b> · ชีวิตหน้าได้พรแห่งคำสาบาน':'ไม่อาจรักษาไว้ได้'}</div>`:''}
 ${END.L.map((x,i)=>`<div class="vwC"><div class="vwH">บทที่ ${TH[i]||i+1} · อายุ ${x.a}</div><p>${E(x.t)}</p></div>`).join('')}<div class="vwEnd">— จบ —</div>`;
 const h=e.querySelector('h2,h3,.endT')||e.firstElementChild;if(h&&h.nextSibling)h.parentNode.insertBefore(d,h.nextSibling);else e.appendChild(d)},500)}
window._vow={offer,V:VW};
const css=document.createElement('style');css.textContent=`
#end .vwBook{margin:10px 0 12px;padding:14px 16px 10px;border-radius:12px;background:linear-gradient(180deg,#f6ecd2,#eadbb6);color:#3b2a16;box-shadow:0 4px 18px rgba(0,0,0,.35),inset 0 0 40px rgba(120,80,30,.18);text-align:left;font-family:'Mitr','Sarabun',sans-serif}
#end .vwBook .vwT{font-weight:700;font-size:16px;text-align:center;border-bottom:1px solid rgba(90,60,20,.3);padding-bottom:6px;margin-bottom:6px}
#end .vwBook .vwV{font-size:13px;padding:6px 8px;border-radius:8px;margin:6px 0;background:rgba(90,60,20,.08)}
#end .vwBook .vwV.ok{background:rgba(190,140,20,.18)}
#end .vwBook .vwC{margin:8px 0}
#end .vwBook .vwH{font-size:12px;font-weight:700;color:#8a5a1c;letter-spacing:.5px}
#end .vwBook p{margin:2px 0 0;font-size:14px;line-height:1.65}
#end .vwBook .vwEnd{text-align:center;font-size:12px;opacity:.6;margin-top:6px}
`;document.head.appendChild(css);
try{wReady('vow')}catch(e){}
})();
