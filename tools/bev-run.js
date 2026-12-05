// ตัวแปลงข้อมูลเหตุการณ์โลกสัตว์ → รูปแบบเดียวกับ BEV เดิม (ฝังลงใน w/evp-bev.js โดย tools/bev2data.mjs)
function bevBuild(d){
 const CE={};const ev=(code,ctx)=>{const k=Object.keys(ctx),key=k.join(',')+'|'+code;const f=CE[key]||(CE[key]=new Function(...k,'return ('+code+')'));return f(...k.map(x=>ctx[x]))};
 const callG=(g,ctx)=>BVG[g[0]](...g.slice(1).map(a=>typeof a==='string'&&a[0]==='$'?ctx[a.slice(1)]:a&&typeof a==='object'&&a.e!=null?ev(a.e,ctx):a));
 const tok=(t,ctx)=>{const i=t.indexOf(':'),k=i<0?t:t.slice(0,i),v=i<0?'':t.slice(i+1);
  if(k==='N')return bvN(ctx[v]);if(k==='v')return ctx[v];if(k==='PL')return bvPl();if(k==='CH')return ch(v.split('|'));
  if(k==='E')return ev(v,ctx);if(k==='J')return bvJ(JSON.parse(v).map(g=>callG(g,ctx)));if(k==='G')return callG(JSON.parse(v),ctx);return''};
 const rt=(s,ctx)=>{let o='';for(let i=0;i<s.length;i++){const c=s[i];if(c==='{'&&s[i+1]==='{'){o+='{';i++;continue}if(c==='}'&&s[i+1]==='}'){o+='}';i++;continue}
  if(c==='{'){let j=i+1,d=1,q=0;for(;j<s.length;j++){const x=s[j];if(q){if(x==='\\')j++;else if(x==='"')q=0;continue}if(x==='"')q=1;else if(x==='{')d++;else if(x==='}'&&!--d)break}o+=tok(s.slice(i+1,j),ctx);i=j;continue}o+=c}return o};
 const num=(v,ctx)=>v&&typeof v==='object'?ev(v.e,ctx):v;
 const run=(steps,ctx)=>{for(const st of steps||[]){if(st.let)ctx[st.let[0]]=ev(st.let[1],ctx);else if(st.mem){const M=blM(),[k,op,v]=st.mem;M[k]=op==='+'?(M[k]||0)+v:v}else if(st.if!=null){if(ev(st.if,ctx))run(st.a,ctx);else run(st.b,ctx)}else if(st.log!=null)bvLog(rt(st.log,ctx),st.cls);else if(st.g)callG(st.g,ctx);
  else if(st.p!=null){if(Math.random()<num(st.p,ctx))run(st.a,ctx);else run(st.b,ctx)}
  else if(st.fight)bvFight(rt(st.fight[0],ctx),num(st.fight[1],ctx),()=>run(st.win,ctx),()=>run(st.lose,ctx))}};
 const e={w:d.w,n:d.n,g(){const ctx={};for(const k in d.v){const v=d.v[k];ctx[k]=v[0]==='foe'?bvFoe(v[1]):v[0]==='pl'?bvPl():v[0]==='ch'?ch(v[1]):v[0]==='bv'?ch(BV[v[1]]):v[0]==='e'?ev(v[1],ctx):R(v[1],v[2])}
  const t=rt(d.t,ctx),x=rt(d.x,ctx);return[t,x,d.o.map(o=>{const r={t:rt(o.t,ctx)};if(o.s!=null)r.s=rt(o.s,ctx);if(o.skip)r.skip=true;r.f=function(){run(o.do,ctx)};return r})]}};
 if(d.c)e.c=()=>ev(d.c,{});return e}
