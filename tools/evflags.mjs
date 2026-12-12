// node tools/evflags.mjs — ตรวจชุดเหตุการณ์: ธงที่ตั้งแต่ไม่มีใครอ่าน · ตัวเลือกต่างกันแต่ผลเหมือนกัน · เหตุการณ์ไม่มีผลระยะยาว · ภาคต่อที่ไม่มีใครเรียก (ยกเครื่องโลกเซียน Phase 0)
import fs from 'fs';import vm from 'vm';
const files=fs.readdirSync('w').filter(f=>/^evp-.*\.js$/.test(f));
const P={};const ctx={EVD:{pack(n,l){P[n]=(P[n]||[]).concat(l)}},window:{},console:{log(){},error(){},warn(){}}};ctx.window=ctx;vm.createContext(ctx);
for(const f of files){try{vm.runInContext(fs.readFileSync('w/'+f,'utf8'),ctx,{filename:f})}catch(e){}}
const all=[];for(const n in P)for(const e of P[n])all.push([n,e]);
const isX=e=>e.w==='*'||(e.w||[]).includes('xian');
// ธงที่ถูกอ่านทั้งหมด (need/not/all/if.flag/if.no) รวมจากโค้ดทั้งหมดด้วย (S.edf.X / f.X)
const code=fs.readFileSync('app.js','utf8')+fs.readdirSync('w').filter(f=>f.endsWith('.js')&&!f.startsWith('evp-')).map(f=>fs.readFileSync('w/'+f,'utf8')).join('\n');
const read=new Set();const sets=[];
const walkO=(o,cb)=>{cb(o);for(const k of ['win','lose','ok','ng'])if(o[k])cb(o[k])};
for(const[n,e]of all){for(const k of ['need','not'])if(e[k])read.add(e[k]);(e.all||[]).forEach(x=>read.add(x));
 for(const o of e.o||[]){walkO(o,r=>{if(r.if){if(r.if.flag)read.add(r.if.flag);if(r.if.no)read.add(r.if.no)}if(r.set)String(r.set).split(',').forEach(s=>sets.push([n,e.id,s.trim()]))})}}
const unread=sets.filter(([n,id,s])=>!read.has(s)&&!new RegExp(`edf\\.${s}\\b|edf\\[['"]${s}['"]\\]|['"]${s}['"]`).test(code));
const xs=unread.filter(([n,id])=>{const e=all.find(x=>x[1].id===id)[1];return isX(e)});
console.log('== ชุด/เหตุการณ์ทั้งหมด',all.length,'· โลกเซียน(+ทุกโลก)',all.filter(([n,e])=>isX(e)).length);
console.log('== ธงที่ตั้งแต่ไม่มีเหตุการณ์/โค้ดอ่าน (ทั้งหมด)',unread.length,'· ในโลกเซียน',xs.length);
for(const u of xs)console.log('  ',u.join(' · '));
// ตัวเลือกผลเหมือนกัน: เทียบ e/chance/set/next ไม่รวม log
const sig=o=>JSON.stringify({e:o.e||{},ch:o.chance?[o.chance[0],o.chance[1],o.chance[2]]:0,set:o.set||'',next:o.next?o.next[0]:'',fight:!!o.fight,pay:o.pay||0,fx:o.fx||''});
let same=[];for(const[n,e]of all){if(!isX(e))continue;const os=e.o||[];const g={};os.forEach((o,i)=>{const s=sig(o);(g[s]=g[s]||[]).push(i)});for(const s in g)if(g[s].length>1)same.push(`${n}:${e.id} ตัวเลือก ${g[s].join(',')} ผลเหมือนกัน`)}
console.log('== ตัวเลือกต่างกันแต่ผลเหมือนกัน (เซียน)',same.length);same.slice(0,40).forEach(x=>console.log('  ',x));
// ไม่มีผลระยะยาว: ทุกตัวเลือกไม่มี set/next/nextF/fx/win.next
let flat=[];for(const[n,e]of all){if(!isX(e)||e.root)continue;const lt=(e.o||[]).some(o=>o.set||o.next||o.nextF||o.fx||o.bond||(o.win&&(o.win.set||o.win.next))||(o.lose&&(o.lose.set||o.lose.next)));if(!lt)flat.push(`${n}:${e.id}`)}
console.log('== เหตุการณ์ (ไม่ใช่ภาคต่อ) ไม่มีผลระยะยาวเลย (เซียน+ทุกโลก)',flat.length,'จาก',all.filter(([n,e])=>isX(e)&&!e.root).length);
console.log('   ตัวอย่าง',flat.slice(0,30).join(' '));
// ภาคต่อที่ไม่มีใครเรียก
const ids=new Set(all.map(x=>x[1].id));const called=new Set();for(const[n,e]of all)for(const o of e.o||[])walkO(o,r=>{for(const k of ['next','nextF'])if(r[k])called.add(r[k][0])});
const orphan=all.filter(([n,e])=>e.root&&!called.has(e.id)&&!new RegExp(`['"]${e.id}['"]`).test(code)).map(([n,e])=>n+':'+e.id);
console.log('== ภาคต่อ (root) ที่ไม่มีใครเรียก',orphan.length,orphan.slice(0,30).join(' '));
const miss=[...called].filter(x=>!ids.has(x)&&!/^ink_/.test(x));console.log('== next ชี้ไป id ที่ไม่มี',miss.length,miss.join(' '));
