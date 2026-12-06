// 🖼️ ใส่ภาพฉาก (sc) ให้เหตุการณ์ข้อมูลที่ยังไม่มี โดยอ่านจากหัวเรื่อง+เนื้อเรื่องด้วยกฎ w/pxi.js
//  ใช้: node tools/sc-fill.mjs          (ดูอย่างเดียว · พิมพ์ตาราง)
//       node tools/sc-fill.mjs --write  (เขียนลงไฟล์ w/evp-*.js · เรื่องที่ไม่พบอะไรจะได้ sc:{} = ตั้งใจให้ฉากว่าง ไม่ต้องเดาตอนเล่น)
//  หลังเขียนแล้ว ให้ไล่อ่านตาราง/แก้มือเรื่องที่ไม่ตรง · node tools/test/ev.mjs จะเตือนถ้าใส่สิ่งที่เนื้อเรื่องไม่พูดถึง
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const c = { console }; c.globalThis = c; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(root, 'w/pxi.js'), 'utf8'), c); const X = c._pxi;
const W = process.argv.includes('--write');
const STR = new Set(['beggar','merchant','monk','taoist','soldier','police','bandit','official','doctor','teacher','elder','beauty','youth','child']);
let n = 0, filled = 0, empty = 0;
for (const f of fs.readdirSync(path.join(root, 'w')).filter(f => /^evp-.*\.js$/.test(f))) {
  const p = path.join(root, 'w', f); let s = fs.readFileSync(p, 'utf8'); if (!/EVD\.pack\(/.test(s)) continue;
  const evs = []; const ctx = { setTimeout() {}, setInterval() {}, H: { on() {}, filter() {} }, EVD: { pack(_, l) { evs.push(...l) } }, wReady() {}, window: {}, console }; vm.createContext(ctx);
  try { vm.runInContext(s, ctx) } catch (e) { console.log('⚠️', f, e.message); continue }
  let ch = false;
  for (const e of evs) { if (!e || !e.id || e.sc !== undefined) continue; n++;
    const t = `${e.t || ''} ${e.x || ''}`; const r = X.infer(t, { master: '§', nem: '§', parents: true, npc: '{npc}' }); const sc = r.sc;
    // {npc} ที่มีบทบาทติดกัน (เช่น "{npc} พ่อค้า") = คนเดียวกัน → ใช้หน้าตามชื่อ แต่แต่งตัวตามบทบาท
    if (sc.who && sc.who.includes('npc')) { const i = t.indexOf('{npc}'); for (const rl of sc.who.filter(x => STR.has(x))) { const re = X.ROLE.find(z => z[0] === rl)[1]; const m = re.exec(t); if (m && Math.abs(m.index - i) <= 18) { sc.as = rl; sc.who = sc.who.filter(x => x !== rl); break } } }
    const js = JSON.stringify(sc).replace(/"(\w+)":/g, '$1:').replace(/"/g, "'");
    if (Object.keys(sc).length) filled++; else empty++;
    console.log(`${e.id.padEnd(14)} ${String(e.t || '').slice(0, 30).padEnd(30)} ${js}  ${r.why.join(' · ')}`);
    if (W) { const a = `id:'${e.id}',`; if (s.includes(a)) { s = s.replace(a, `id:'${e.id}',sc:${js},`); ch = true } }
  }
  if (W && ch) fs.writeFileSync(p, s);
}
console.log(`\n${n} เรื่องที่ยังไม่มีฉาก · มีภาพ ${filled} · ว่าง ${empty}${W ? ' · เขียนแล้ว' : ' (ดูอย่างเดียว ใช้ --write เพื่อเขียน)'}`);
