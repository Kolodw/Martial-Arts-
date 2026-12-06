// 🔎 รายงานตรวจภาพฉาก: เอาข้อความทุกเรื่องในเกม (เหตุการณ์ข้อมูล + ข้อความในโค้ดเดิม) ผ่านกฎ w/pxi.js
//  แล้วสรุปว่าคำไหนดึงอะไรขึ้นฉาก พร้อมตัวอย่างประโยคจริง → ไว้ไล่หาจุดที่จับผิด
//  ใช้: node tools/test/sc.mjs            (เขียน docs/sc-report.md + สรุปบนจอ)
//       node tools/test/sc.mjs --key bandit  (ดูตัวอย่างทั้งหมดของหมวดนั้นบนจอ)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ctx = { console, globalThis: {} }; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'w/pxi.js'), 'utf8'), ctx);
const X = ctx._pxi;
// ---- เหตุการณ์ข้อมูล ----
const evs = []; const ectx = { setTimeout() {}, setInterval() {}, H: { on() {}, filter() {} }, EVD: { pack(n, l) { for (const e of l) evs.push(Object.assign({ _p: n }, e)) } }, wReady() {}, window: {}, console };
vm.createContext(ectx);
for (const f of fs.readdirSync(path.join(root, 'w')).filter(f => /^evp-.*\.js$/.test(f))) { const s = fs.readFileSync(path.join(root, 'w', f), 'utf8'); if (!/EVD\.pack\(/.test(s)) continue; try { vm.runInContext(s, ectx, { filename: f }) } catch (e) {} }
const K = { master: '§อาจารย์§', nem: '§คู่แค้น§', parents: true };
const evText = e => [e.t, e.x].join(' ');
// ---- ข้อความในโค้ดเดิม ----
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/\$\{[^}]{0,80}\}/g, '…').replace(/\s+/g, ' ').trim();
const SKIP = /^(evp-|pxi|pxe|pxs)/;
const srcs = ['app.js', ...fs.readdirSync(path.join(root, 'w')).filter(f => f.endsWith('.js') && !SKIP.test(f)).map(f => 'w/' + f)];
const lines = []; const seen = new Set();
for (const f of srcs) { const s = fs.readFileSync(path.join(root, f), 'utf8'); for (const m of s.matchAll(/`([^`]{12,600})`|'([^'\n]{12,400})'|"([^"\n]{12,400})"/g)) { const t = strip(m[1] || m[2] || m[3] || ''); if (!/[ก-๙]{6}/.test(t) || seen.has(t)) continue; seen.add(t); lines.push({ f, t }) } }
// ---- รวมผล ----
const B = new Map(); const put = (k, t, w) => { if (!B.has(k)) B.set(k, []); B.get(k).push({ t, w }) };
for (const L of lines) { const r = X.infer(L.t, K); for (const w of r.why) { const k = w.split(':')[0].replace(/ \d+ สาย.*/, '').trim(); put(k, L.t, w) } }
const arg = process.argv.indexOf('--key'); if (arg > 0) { const k = process.argv[arg + 1]; const nm = X.RN[k] || X.CN[k] || X.WN[k] || k; for (const x of B.get(nm) || []) console.log('• ' + x.w + '  ⟶  ' + x.t.slice(0, 160)); process.exit(0) }
let md = `# รายงานตรวจภาพฉาก (สร้างโดย tools/test/sc.mjs)\n\nข้อความที่ตรวจ ${lines.length} ประโยค จาก ${srcs.length} ไฟล์ · เหตุการณ์ข้อมูล ${evs.length} เรื่อง\n\n## 1) คำไหนดึงอะไรขึ้นฉาก (ข้อความในโค้ดเดิม)\n\n`;
const keys = [...B.keys()].sort((a, b) => B.get(b).length - B.get(a).length);
for (const k of keys) { const L = B.get(k); md += `### ${k} — ${L.length} ประโยค\n`; const byW = new Map(); for (const x of L) { const w = (x.w.match(/“(.*)”/) || [, ''])[1]; byW.set(w, (byW.get(w) || 0) + 1) } md += `คำที่จับได้: ${[...byW].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([w, n]) => `${w} (${n})`).join(' · ')}\n\n`; for (const x of L.slice(0, 6)) md += `- ${x.t.slice(0, 140)}\n`; md += '\n' }
md += `## 2) เหตุการณ์ข้อมูล: ฉากที่ใส่ไว้ (sc) เทียบกับที่ระบบเดา\n\n| เรื่อง | ใส่ไว้ | ระบบเดา |\n|---|---|---|\n`;
let noSc = 0; for (const e of evs) { const r = X.infer(evText(e), K); if (e.sc == null) noSc++; md += `| ${e.id} ${String(e.t || '').replace(/\|/g, '/')} | ${e.sc ? JSON.stringify(e.sc).replace(/\|/g, '/') : '—'} | ${r.why.join(' · ').replace(/\|/g, '/') || '(ว่าง)'} |\n` }
fs.mkdirSync(path.join(root, 'docs'), { recursive: true }); fs.writeFileSync(path.join(root, 'docs/sc-report.md'), md);
console.log(`🔎 ตรวจ ${lines.length} ประโยค · เหตุการณ์ข้อมูล ${evs.length} เรื่อง (ยังไม่ใส่ฉาก ${noSc}) → docs/sc-report.md`);
for (const k of keys) console.log(`  ${k}: ${B.get(k).length}`);
