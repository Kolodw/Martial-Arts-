/* 📊 ค่าประจำโลกในทำเนียบ: ฝั่งส่ง (แนบ wg + wk2 ไปกับชีวิต) และฝั่งดู (กล่อง "ค่าประจำโลก" ในแท็บสรุป)
   ย้ายมาจาก mwx.js (ท่อน mwx148) เพราะ mwx โหลดเฉพาะยุคปัจจุบัน → ชีวิตโลกหมอก/สัตว์อสูร/ทะลุฟ้า ไม่เคยส่งค่าโลก และคนที่ยังไม่เคยเข้ายุคปัจจุบันก็ไม่เห็นกล่องนี้
   ค่าของแต่ละโลกมาจาก window._wgX[โลก]() ในไฟล์โลกนั้น (ani fan fog mwb) */
window._wgJs=1;
try{(()=>{
const T=x=>String(x==null?'':x).slice(0,40);
// ฝั่งส่ง: แนบค่าประจำโลก (wg) ไปกับชีวิต
{const _ld=lifeDetail;lifeDetail=function(){const d=_ld.apply(this,arguments);try{if(!d||!S)return d;const g=[];const id=window._widNow?_widNow():'w0';
 const wk=(()=>{try{if(S.beastMode)return'beast';const m=S.mw;if(m){if(m.ani)return'ani';if(m.fan)return'fan';if(m.fog)return'fog';if(m.sky)return'sky';return'mw'}if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'})();d.wk2=wk;
 const X=window._wgX&&window._wgX[wk];let xr=null;try{xr=X?X():null}catch(e){}
 if(xr&&xr.length&&wk!=='mw'){xr.forEach(c=>g.push([c[0],T(c[1]),T(c[2])]))}
 else if(S.beastMode){const m=S.beastMode;g.push(['🐾','สายพันธุ์',T(m.sp)]);try{g.push(['🌟','ขั้นอสูร',T(BL_ST[m.st])])}catch(e){}if(m.el)g.push(['✨','ธาตุ',T(Array.isArray(m.el)?m.el.join(' '):m.el)]);g.push([m.human?'🧑':'🐉','ร่าง',m.human?'แปลงกายเป็นมนุษย์':'ร่างอสูร']);try{g.push(['🏔️','ขั้นพลัง',T(realmLabel().base)])}catch(e){}}
 if(S.mw&&window._mxOf&&!S.mw.sky){const mx=_mxOf(S.mw);if(mx.r)g.push(['🏅','แรงก์/สถานะ',T(mx.r)]);(mx.g||[]).slice(0,6).forEach(c=>g.push([c[0],T(c[1]),T(c[2])]));if(mx.ar)g.push([mx.ar[0],'ตัวตน',T(mx.ar[1])]);if(xr)xr.forEach(c=>{if(g.length<9)g.push([c[0],T(c[1]),T(c[2])])})}
 else if(S.mw&&S.mw.sky){const K=S.mw.sky;try{g.push(['🌠','ขั้น',T(realmLabel().base)])}catch(e){}if(K.gp!=null)g.push(['🧬','แต้มยีน',fmt(K.gp|0)]);if(K.av)g.push(['👥','ร่างแยก',T(K.av.n||K.av.lv||'มี')])}
 else if(S.ch==='soul'&&S.sv){g.push(['⭕','ระดับจิต',S.sv.lv|0]);try{g.push(['🔮','ดวงจิต',T((S.sv.sp||[]).map(s=>spNow(s).n).join(' · ')||'-')])}catch(e){}g.push(['💍','วงแหวน',(S.sv.rings||[]).length+' วง'])}
 else if(S.rg){g.push(['🔁','รอบย้อนกาล',(S.rg.loop|0)+' รอบ']);if(S.flags&&S.flags.rgFree)g.push(['🕊️','หลุดพ้นวงวน','สำเร็จ'])}
 else if(S.ch==='hell'&&S.hell){g.push(['🔥','ชั้นขุมนรก',S.hell.lv|0]);if(S.hell.cs!=null)g.push(['⛓️','ทัณฑ์ที่ผ่าน',S.hell.cs|0])}
 try{const Q=S.mw&&S.mw.ngt;if(Q&&(Q.n||Q.on)){const nr=[['🌑','ราตรีนิรันดร์',(Q.n|0)+' ด่านที่รอด'+(Q.end?' · จบแล้ว':'')],['🧩','ชิ้นส่วนความจริง',(Q.clue|0)+'/6'],['🪙','เงินวิญญาณ',fmt(Q.sm|0)]];while(g.length+nr.length>9)g.pop();g.push(...nr)}}catch(e){}
 if(!g.length&&/^(murim|xian|god)$/.test(wk)){try{g.push(['🏔️','ขั้นพลัง',T(realmLabel().base)])}catch(e){}g.push(['🏯','สังกัด',T(S.faction?S.faction.n:'พเนจร')]);const A=(S.arts||[]).slice().sort((a,b)=>(b.b||0)-(a.b||0));g.push(['📜','วิชาที่รู้',A.length+' วิชา']);if(A[0])g.push(['🗡️','วิชาเด่น',T(A[0].n)]);if(S.kalpa&&S.kalpa.n)g.push(['♾️','ก้าวข้ามกัลป์',(S.kalpa.n|0)+' ครั้ง'])}
 if(g.length)d.wg=g.slice(0,9);
 /* 🏆 ทำเนียบประจำโลก: โลก + ค่าที่ใช้จัดอันดับ (w/wq.js อ่าน · เซิร์ฟเวอร์เก็บชีวิตดีสุดต่อคนต่อเดือน) */
 try{d.wb=wbOf(wk,g)}catch(e){}
 try{if(S.tr&&S.tr.lid){d.tr={lid:String(S.tr.lid).slice(0,16),n:T(S.tr.n||'')};if(S.tr.tk)d.tr.tk=String(S.tr.tk).slice(0,24)}}catch(e){}
}catch(e){}return d}}
function wbOf(wk,g){const num=x=>parseFloat(String(x==null?'':x).replace(/[^0-9.\-]/g,''))||0,first=x=>num(String(x==null?'':x).split('/')[0]),sub=g.filter(x=>!/ตัวตน|แรงก์/.test(x[1])).slice(0,2).map(x=>x[1]+' '+x[2]).join(' · ');
 const pw=()=>{try{return Math.round(total())}catch(e){return Math.round(+S.power||0)}},rl=()=>{try{return realmLabel().base}catch(e){return''}};
 if(S.ch==='hell'&&S.hell)return{w:'hell',v:(S.hell.lv|0)*1e6+(S.age|0),t:'ชั้น '+(S.hell.lv|0),d:sub};
 if(wk==='loop'){const fr=S.flags&&S.flags.rgFree;return{w:'loop',v:(fr?1e6:0)+(S.age|0),t:(fr?'หลุดพ้น · ':'')+'อายุ '+(S.age|0),d:sub}}
 if(wk==='soul'&&S.sv){const r=(S.sv.rings||[]).length;return{w:'soul',v:(S.sv.lv|0)*100+r,t:'จิต '+(S.sv.lv|0)+' · '+r+' วง',d:sub}}
 if(/^(murim|xian|god|beast|sky)$/.test(wk))return{w:wk,v:pw(),t:(rl()||'พลัง')+' · '+fmt(pw()),d:sub};
 if(wk==='fog'){const K=S.mw.fog;return{w:'fog',v:(K.tier|0)*1000+Math.round(K.anc||0),t:'ธรณี '+(K.tier|0),d:sub}}
 if(wk==='fan'){const r=g.find(x=>x[1]==='เลเวล'),lv=r?num(r[2]):1;return{w:'fan',v:lv,t:'Lv '+lv,d:sub}}
 if(wk==='ani'){const K=S.mw.ani;return{w:'ani',v:Math.round(K.fame||0),t:'📣 '+fmt(Math.round(K.fame||0)),d:sub}}
 if(wk==='mw'&&window._mxOf){const mx=_mxOf(S.mw),G=mx.g||[],c=i=>G[i]?G[i][2]:'',w=mx.i||'normal',t0=(mx.r?mx.r:'')+(G[0]?' · '+G[0][1]+' '+G[0][2]:'');let v=0;
  if(w==='hunter'){const RK=['F','E','D','C','B','A','S','SS','SSS'],m=String(mx.r||'').match(/\b(SSS|SS|S|A|B|C|D|E|F)\b/);v=(m?RK.indexOf(m[1])+1:0)*1e7+num(c(0))}
  else if(w==='under')v=first(c(0))*1000+num(c(3));else if(w==='ghost')v=num(c(0))*1000+num(c(1));else if(w==='loop')v=first(c(0))*1000+num(c(1));
  else if(w==='zombie')v=num(c(0))*1000+Math.round(num(c(1))/10);else if(w==='tower')v=first(c(0))*100+first(c(3))*10;else if(w==='game')v=num(c(0))*100+(c(3)==='ล้มแล้ว'?50:0);
  else if(w==='gatewon')v=num(c(0))*10+(c(3)==='จบแล้ว'?1000:0);else if(w==='doom')v=(/ผู้รอด/.test(mx.r||'')?1000:0)+first(c(1))+first(c(2));
  else{v=Math.max(0,Math.round(S.money||0));return{w:'mw_normal',v,t:fmt(v)+' บาท',d:sub}}
  return{w:'mw_'+w,v,t:t0.replace(/^ · /,''),d:sub}}
 /* ยุคปัจจุบันที่ไม่ได้โหลดตัวแยกโลกย่อย (หลงยุคจากโลกโบราณ) → ทำเนียบยุคปัจจุบันปกติด้วยเงิน */
 if(wk==='mw'){const v=Math.max(0,Math.round(S.money||0));return{w:'mw_normal',v,t:fmt(v)+' บาท',d:sub}}
 return null}
window._wbOf=()=>{try{const d=lifeDetail(0);return d&&d.wb}catch(e){return null}};
// ฝั่งดู: วาดตารางค่าประจำโลก (ชีวิตเก่าที่ไม่มี wg ใช้ข้อมูลเท่าที่มี)
function wgOf(d){if(Array.isArray(d.wg)&&d.wg.length)return d.wg;const g=[];
 if(d.sv){g.push(['⭕','ระดับจิต',d.sv.lv|0]);if(d.sv.sp&&d.sv.sp.length)g.push(['🔮','ดวงจิต',d.sv.sp.join(' · ')]);if(d.sv.rg)g.push(['💍','วงแหวน',d.sv.rg.length+' วง'])}
 else if(d.rg){g.push(['🔁','รอบย้อนกาล',(d.rg.loop|0)+' รอบ']);if(d.rg.free)g.push(['🕊️','หลุดพ้นวงวน','สำเร็จ'])}
 else if(d.hlg){g.push(['🔥','บันทึกขุมนรก',d.hlg.length+' เรื่อง']);if(d.hcs!=null)g.push(['⛓️','ทัณฑ์ที่ผ่าน',d.hcs|0])}
 else if(d.wk==='c'&&d.r)g.push(['🏅','แรงก์/สถานะ',d.r]);return g}
const st=document.createElement('style');st.textContent=`.lvWG{margin:8px 0 6px;padding:8px;border-radius:12px;background:linear-gradient(135deg,#ffffff10,#ffffff04);border:1px solid #e8b84a55}.lvWG .lvWGh{margin:0 0 6px;font-size:13px;font-weight:800;color:#ffe08a}.lvWG .specgrid{margin:0}`;document.head.appendChild(st);
{const _d=lvDraw;lvDraw=function(tab){const r=_d.apply(this,arguments);try{if(tab!=='sum')return r;const c=LVC[LV.lid],m=$('modal');if(!c||!m||m.dataset.k!=='lifeview'||m.querySelector('.lvWG'))return r;const d=c.j.d,g=wgOf(d);if(!g.length)return r;
 const w=m.querySelector('.lvW > span:last-child'),grid=m.querySelector('.lvB .specgrid');if(!grid)return r;
 grid.insertAdjacentHTML('beforebegin',`<div class="lvWG"><div class="lvWGh">${w?esc(w.textContent.trim()):'🌍'} · ค่าประจำโลก</div><div class="specgrid">${g.map(x=>`<div>${esc(String(x[0]))} ${esc(String(x[1]))} <b>${esc(String(x[2]))}</b></div>`).join('')}</div></div>`);
 // ยุคปัจจุบัน/ทะลุฟ้า/ดวงจิต: ซ่อนช่องแบบยุทธภพที่ไม่มีความหมาย (ชนะศึกเป็น 0)
 grid.querySelectorAll('div').forEach(x=>{if(/ชนะศึก/.test(x.textContent)&&/\b0\b/.test(x.querySelector('b')?x.querySelector('b').textContent:''))x.remove()});
 /* ชีวิตคนธรรมดา/สัตว์ยุคปัจจุบัน: พลังยุทธ์ ชนะศึก และขั้นพลังแบบยุทธภพไม่มีความหมาย */
 if(d.wk2==='mw'&&!(d.wg||[]).some(x=>/แรงก์/.test(x[1]))||d.wk2==='ani'){grid.querySelectorAll('div').forEach(x=>{if(/พลังรวม|ดัชนีพลัง|ชนะศึก/.test(x.textContent))x.remove()});if(d.r&&/ขั้น/.test(d.r))m.querySelectorAll('.lvH .tag2').forEach(t=>{const k=' · '+esc(d.r);if(t.innerHTML.includes(k))t.innerHTML=t.innerHTML.replace(k,'')})}}catch(e){console.error('lvWG',e)}return r}}
})()}catch(e){console.error('wg',e)}
try{wReady('wg')}catch(e){}
