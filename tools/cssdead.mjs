// tools/cssdead.mjs — หาคลาส/id ใน CSS ที่ไม่มีโค้ดไหนใส่ให้ใครเลย (CSS ตาย) · ใช้คู่กับรายการกฎที่ดึงจากเบราว์เซอร์ (/tmp/css_rules.json)
// วิธีคิดแบบระวัง: ชื่อจะถือว่า "ตาย" ก็ต่อเมื่อชื่อนั้นโผล่ในซอร์สทั้งหมดเฉพาะในตัวเลือก CSS เท่านั้น และไม่มีรูปแบบต่อสตริง (prefix+ตัวแปร) ที่สร้างชื่อนี้ได้
import fs from 'fs';import path from 'path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const files=['app.js','index.html',...fs.readdirSync(root+'/w').filter(f=>/\.(js|css|html)$/.test(f)).map(f=>'w/'+f),...fs.readdirSync(root).filter(f=>/\.html$/.test(f)&&f!=='index.html')];
const src=files.map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n');
const rules=JSON.parse(fs.readFileSync(process.argv[2]||'/tmp/css_rules.json','utf8'));
const tok=s=>[...s.replace(/\[[^\]]*\]/g,'').matchAll(/([.#])(-?[_a-zA-Z][\w-]*)/g)].map(m=>m[1]+m[2]);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const cache=new Map();
function alive(t){if(cache.has(t))return cache.get(t);const n=t.slice(1);let ok=false;
 // ชื่อเต็มโผล่นอกบริบทตัวเลือก CSS (เช่น className='x' · classList.add('x') · id="x" · class="a x")
 const re=new RegExp('(^|[^\\w.#-])'+esc(n)+'(?![\\w-])','g');let m;while((m=re.exec(src))){const pre=src.slice(Math.max(0,m.index-1),m.index+1);const ch=src[m.index]||'';
  // ถ้านำหน้าด้วย . หรือ # ตรงๆ = ตัวเลือก CSS (ไม่นับ) — regex ด้านบนตัดกรณีนี้แล้ว
  ok=true;break}
 if(!ok){// ชื่อที่สร้างจากการต่อสตริง: prefix ก่อนตัวเลข/ขีดสุดท้าย ตามด้วย ' " ` + หรือ ${
  const pf=[n.replace(/\d+$/,''),n.replace(/[^-_]+$/,'')].filter(p=>p&&p!==n&&p.length>=2);
  for(const p of pf){if(new RegExp('(^|[^\\w-])'+esc(p)+'(\'|"|`|\\$\\{|\\s*\\+)').test(src)){ok=true;break}}}
 cache.set(t,ok);return ok}
const dead=[],deadTok=new Set();let star=0;
for(const [sel,media] of rules){const parts=sel.split(/,(?![^()]*\))/);const allDead=parts.every(p=>tok(p.replace(/:not\([^)]*\)/g,'')).some(t=>{if(!alive(t)){deadTok.add(t);return true}return false}));if(allDead)dead.push(sel)}
console.log('rules',rules.length,'dead rules',dead.length,'dead tokens',deadTok.size);
if(process.argv.includes('-v'))console.log([...deadTok].slice(0,200).join(' '));
if(process.argv.includes('-r'))console.log(dead.slice(0,80).join('\n'));
fs.writeFileSync('/tmp/css_deadtok.json',JSON.stringify([...deadTok]));
