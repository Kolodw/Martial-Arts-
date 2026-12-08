// 🌐 ตรวจของ/คำข้ามโลก — node tools/worldlint.mjs [-v]
//  ① เหตุการณ์ข้อมูล (w/evp-*.js): ข้อความยุคปัจจุบัน (กฎเดียวกับ w/wgate.js) ในเรื่องที่ตั้งให้ขึ้นโลกโบราณ → ถูกกันตอนเล่น = เขียนแล้วไม่มีใครเห็น
//     · เรื่องที่ตั้ง w เป็นโลกโบราณล้วน แต่ถูกกันทุกครั้ง = 🔴 ไม่มีวันขึ้น
//     · เรื่อง w:'*' ที่มีของยุคปัจจุบัน = 🟡 ขึ้นได้แค่โลกสมัยใหม่ (ควรใส่ w ให้ตรง หรือเขียนเหตุผลข้ามโลก)
//  ② เรื่องที่ตั้งให้ขึ้นยุคปัจจุบัน/ทะลุฟ้า แต่ใช้คำยุทธภพ/เซียนโดยไม่มีเหตุผล → 🟠 หลุดโลก
//  ③ ข้อความในไฟล์ระบบของแต่ละโลก (ไม่ใช่ข้อมูลเหตุการณ์): คำของโลกอื่นในสตริง → 🟠 (ดูด้วย -v)
//  เรื่องที่อธิบายเองว่าทำไมข้ามโลก (ข้ามภพ ต่างโลก ชาติก่อน ความฝัน ระบบ …) ไม่นับ
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), V = process.argv.includes('-v');
const gate = fs.readFileSync(path.join(root, 'w/wgate.js'), 'utf8');
const rx = n => { const m = gate.match(new RegExp('const ' + n + '=(/.*?/[a-z]*);')); if (!m) throw new Error('หา ' + n + ' ใน wgate.js ไม่เจอ'); return vm.runInNewContext(m[1]) };
const TECH = rx('TECH'), MODSOC = rx('MODSOC'), WHY = rx('WHY');
// คำยุทธภพ/เซียน (ไม่นับ อาเซียน · เซียนพนัน/หุ้น/บอล = ศัพท์ไทยปกติ · จังหวัดกระบี่ · "จากยุทธภพ" = ผู้ข้ามมาตั้งใจ)
const ANC = /(?<!จาก)ยุทธภพ|จอมยุทธ์|ลมปราณ|เพลงกระบี่|ฝึกกระบี่|พรรคมาร|บำเพ็ญเพียร|ตำลึง|(?<!อา)เซียน(?!พนัน|หุ้น|บอล|ไก่|มวย|เกม)|ขั้นปราณ|คัมภีร์ยุทธ์/;
const OWN = /ล็อกอิน|ข้ามมา|มาจากยุทธภพ|คนจากยุทธภพ/; // เหตุผลเฉพาะเกม (ระบบล็อกอินยุทธภพ ฯลฯ)
const OLD = new Set(['murim', 'xian', 'god', 'soul']), NEWW = new Set(['mw', 'sky']);
const all = [], ctx = { setTimeout() {}, setInterval() {}, H: { on() {}, filter() {} }, EVD: { pack(n, l) { for (const e of l) all.push(Object.assign({ _p: n }, e)) } }, wReady() {}, window: {}, console };
vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(root, 'w')).filter(f => /^evp-.*\.js$/.test(f))) { const s = fs.readFileSync(path.join(root, 'w', f), 'utf8'); if (!/EVD\.pack\(/.test(s)) continue; try { vm.runInContext(s, ctx, { filename: f }) } catch (e) { console.log('โหลดไม่ได้', f, e.message) } }
const txt = e => [e.t, e.x, ...(e.o || []).flatMap(o => [o.t, o.s, o.log, ...(o.chance ? [o.chance[3], o.chance[4]] : [])])].filter(Boolean).join(' ').replace(/<[^>]+>/g, ' ');
const hit = (re, t) => { const m = t.match(re); return m ? m[0] : '' };
const R = { never: [], star: [], leak: [] };
for (const e of all) {
  const t = txt(e); if (WHY.test(t) || OWN.test(t) || /^mlg/.test(e._p)) continue; const ws = e.w === '*' ? null : [].concat(e.w || []);
  const mod = hit(TECH, t) || hit(MODSOC, t);
  if (mod) { if (ws && ws.length && ws.every(w => OLD.has(w))) R.never.push([e, mod]); else if (!ws) R.star.push([e, mod]); }
  const anc = hit(ANC, t); if (anc && ws && ws.length && ws.every(w => NEWW.has(w)) && !e.wear) R.leak.push([e, anc]);
}
const show = (h, L) => { console.log(`${h} ${L.length} เรื่อง`); for (const [e, w] of L.slice(0, V ? 999 : 12)) console.log(`   ${e._p}:${e.id} "${String(e.t).replace(/<[^>]+>/g, '').slice(0, 34)}" ← "${w}"`); if (!V && L.length > 12) console.log('   … (-v ดูทั้งหมด)') };
console.log(`🌐 ตรวจข้ามโลก: เหตุการณ์ข้อมูล ${all.length} เรื่อง`);
show('🔴 ตั้งให้ขึ้นโลกโบราณ แต่มีของยุคปัจจุบัน → ถูกกันทุกครั้ง ไม่มีวันขึ้น:', R.never);
show('🟡 w:\'*\' (ทุกโลก) แต่มีของยุคปัจจุบัน → ขึ้นได้แค่โลกสมัยใหม่ ควรตั้ง w ให้ตรง:', R.star);
show('🟠 ตั้งให้ขึ้นยุคปัจจุบัน/ทะลุฟ้า แต่ใช้คำยุทธภพ/เซียน:', R.leak);
// ③ ไฟล์ระบบของแต่ละโลก
const WF = { 'โลกสมัยใหม่': [/^mw[a-z0-9]*\.js$/, /^sky[a-z0-9]*\.js$/], 'โลกโบราณ': [/^soul[a-z0-9]*\.js$/, /^xt[a-z0-9_]*\.js$/] };
const strs = s => (s.match(/'(?:[^'\\\n]|\\.){6,}'|`(?:[^`\\]|\\.){6,}`/g) || []);
let n3 = 0; const L3 = [];
for (const [g, res] of Object.entries(WF)) for (const f of fs.readdirSync(path.join(root, 'w')).filter(f => res.some(r => r.test(f)))) {
  const s = fs.readFileSync(path.join(root, 'w', f), 'utf8'); for (const q of strs(s)) { if (WHY.test(q)) continue; const w = g === 'โลกสมัยใหม่' ? hit(ANC, q) : (hit(TECH, q) || hit(MODSOC, q)); if (w) { n3++; L3.push(`   ${f}: "${q.replace(/<[^>]+>/g, '').slice(1, 70)}" ← "${w}"`) } } }
console.log(`🟠 ข้อความในไฟล์ระบบที่มีคำของอีกโลก ${n3} จุด`); for (const l of L3.slice(0, V ? 999 : 10)) console.log(l); if (!V && L3.length > 10) console.log('   … (-v ดูทั้งหมด)');
