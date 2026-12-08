// 🔎 สแกน EVENTS ยุทธภพ/เซียนใน app.js ว่าแปลงเป็นข้อมูล (EVD) ได้กี่เรื่อง และขาดความสามารถอะไร (แผนอัปเกรดขั้น 1c/2)
// ใช้: node tools/evscan.mjs [-v]   (ต้องมี acorn: npm i acorn หรือ NODE_PATH ที่มี acorn)
import fs from 'fs'; import { createRequire } from 'module'; const require = createRequire(import.meta.url);
let acorn; for (const p of ['acorn', '/opt/node-tools/node_modules/acorn', '/opt/npm-tools/node_modules/acorn']) { try { acorn = require(p); break } catch (e) {} }
if (!acorn) { console.log('ต้องมี acorn ก่อน: npm i acorn'); process.exit(1) }
const src = fs.readFileSync('app.js', 'utf8'), ast = acorn.parse(src, { ecmaVersion: 'latest' }); const S_ = n => src.slice(n.start, n.end);
let arr; for (const st of ast.body) if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.id.name === 'EVENTS') arr = d.init;
// ความสามารถที่ EVD ยังไม่มี → นับว่าแต่ละอย่างกั้นกี่เรื่อง
const NEED = { 'ตัวเลือกมีเงื่อนไข (if/push/splice)': /\bo\.(push|splice)\(|\bif\(/, 'ต่อสู้ fight()': /\bfight\(/, 'ฝังภาคต่อ plant()': /\bplant\(/, 'สุ่มสำเร็จ roll01/Math.random': /roll01\(|Math\.random/, 'ได้วิชา/อาจารย์ newArt/meetMaster': /newArt\(|meetMaster\(/, 'ของ/อุปกรณ์ has/gearOf/gv': /\bhas\(|gearOf\(|\bgv\(/, 'สำนัก S.faction': /S\.faction/, 'ระบบ S.sys/sysLog': /S\.sys\b|sysLog\(/, 'ข้อความคำนวณ (template ${})': /\$\{/, 'ตัวแปรชั่วคราว (const/let)': /\b(const|let)\s/ };
const cnt = {}, rows = []; let simple = 0;
for (const el of arr.elements) { const t = S_(el); const hit = Object.keys(NEED).filter(k => NEED[k].test(t)); hit.forEach(k => cnt[k] = (cnt[k] || 0) + 1); if (!hit.length) simple++; rows.push([t.slice(0, 70).replace(/\s+/g, ' '), hit.length]) }
console.log(`EVENTS ${arr.elements.length} เรื่อง · แปลงตรงๆ ได้ทันที ${simple} เรื่อง`);
Object.entries(cnt).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${String(v).padStart(3)} เรื่อง ต้องการ: ${k}`));
if (process.argv.includes('-v')) rows.sort((a, b) => a[1] - b[1]).slice(0, 20).forEach(r => console.log(`  [${r[1]}] ${r[0]}`));
