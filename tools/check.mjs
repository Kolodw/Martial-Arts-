// ✅ ด่านตรวจก่อนขึ้นเว็บ (แผนอัปเกรดขั้น 0 · docs/rework-plan.md) · ไม่ต้องติดตั้งอะไรเพิ่ม
// ใช้:  node tools/check.mjs            ตรวจทั้งหมด (ผิด = exit 1)
//       node tools/check.mjs --next     บอกเลข BLOCK ถัดไปที่ว่าง
//       node tools/check.mjs --baseline อัปเดตเพดานจำนวนตัวห่อ (ใช้เฉพาะตอน "ลด" ตัวห่อลงได้แล้ว)
// ตรวจ: ไวยากรณ์ app.js / w/*.js / api/*.js · เครื่องหมายชนกันของ git · ตัวห่อฟังก์ชันกลางเพิ่มเกินเพดาน · เลข BLOCK ซ้ำ · ขนาดไฟล์หลักโตผิดปกติ
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'); process.chdir(ROOT);
const BASE = 'tools/baseline.json'; const arg = process.argv[2] || '';
const files = ['app.js', ...fs.readdirSync('w').filter(f => f.endsWith('.js')).map(f => 'w/' + f)];
const api = fs.existsSync('api') ? fs.readdirSync('api').filter(f => f.endsWith('.js')).map(f => 'api/' + f) : [];
const src = Object.fromEntries(files.map(f => [f, fs.readFileSync(f, 'utf8')]));
// ฟังก์ชันกลางที่ห้ามห่อเพิ่ม → ใช้ H.on / H.filter (BLOCK 334) แทน
const CORE = ['passYear', 'render', 'openMenu', 'startLife', 'endGame', 'choice', 'choiceRun', 'addFeed', 'log', 'modal', 'closeM', 'checkDeath', 'mwYear', 'randomEvent', 'loadGame', 'saveGame'];
const RX = /(?:const|let|var)\s+[\w$]+\s*=\s*(?:window\.)?([\w$]+)\s*;\s*(?:window\.)?\1\s*=\s*(?:async\s+)?function/g;
function wraps() { const c = {}; for (const f of files) { let m; RX.lastIndex = 0; while ((m = RX.exec(src[f]))) c[m[1]] = (c[m[1]] || 0) + 1 } return c }
const blocks = () => { const n = []; for (const m of src['app.js'].matchAll(/^\/\/ BLOCK (\d+)\b/gm)) n.push(+m[1]); return n };
if (arg === '--next') { console.log(Math.max(0, ...blocks()) + 1); process.exit(0) }
const W = wraps(); const tot = Object.values(W).reduce((a, b) => a + b, 0);
const size = fs.statSync('app.js').size;
if (arg === '--baseline') { const b = { date: new Date().toISOString().slice(0, 10), total: tot, core: Object.fromEntries(CORE.map(k => [k, W[k] || 0])), appBytes: size, maxBlock: Math.max(...blocks()) }; fs.writeFileSync(BASE, JSON.stringify(b, null, 1) + '\n'); console.log('บันทึกเพดานใหม่', b); process.exit(0) }
const base = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : null;
const bad = [], warn = [];
// 1) ไวยากรณ์
for (const f of files) { try { new Function(src[f]) } catch (e) { bad.push(`❌ ไวยากรณ์พัง ${f}: ${e.message}`) } }
for (const f of api) { try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }) } catch (e) { bad.push(`❌ ไวยากรณ์พัง ${f}: ${String(e.stderr || e.message).split('\n').slice(0, 4).join(' ')}`) } }
// 2) เครื่องหมายชนกันของ git
for (const f of [...files, ...api, 'index.html']) { if (!fs.existsSync(f)) continue; const s = src[f] ?? fs.readFileSync(f, 'utf8'); const m = s.match(/^(<{7}|>{7}) /m); if (m) bad.push(`❌ มีเครื่องหมายชนกันของ git ค้างใน ${f}`) }
// 3) ตัวห่อฟังก์ชันกลางห้ามเพิ่ม
if (base) { for (const k of CORE) { const now = W[k] || 0, was = base.core[k] || 0; if (now > was) bad.push(`❌ ห่อ ${k} เพิ่ม ${was} → ${now} · ใช้ H.on/H.filter แทน (ดู BLOCK 334)`); else if (now < was) warn.push(`🎉 ตัวห่อ ${k} ลดลง ${was} → ${now} · รัน --baseline เพื่อล็อกเพดานใหม่`) } }
else warn.push('ยังไม่มี tools/baseline.json · รัน node tools/check.mjs --baseline');
// 4) เลข BLOCK ซ้ำ (เตือน: ของเก่าซ้ำอยู่แล้ว เช็คเฉพาะเลขที่ใหม่กว่าเพดาน)
const bl = blocks(); const seen = {}; bl.forEach(n => seen[n] = (seen[n] || 0) + 1);
const dupNew = Object.keys(seen).filter(n => seen[n] > 1 && (!base || +n >= (base.maxBlock || 0)));
if (dupNew.length) bad.push(`❌ เลข BLOCK ซ้ำ: ${dupNew.join(', ')} · ขอเลขใหม่ด้วย node tools/check.mjs --next`);
// 5) ขนาดไฟล์หลัก
if (base && tot > base.total) warn.push(`⚠️ ตัวห่อทั้งหมด (รวมฟังก์ชันที่ไม่อยู่ในรายการห้าม) เพิ่ม ${base.total} → ${tot} · ห่อฟังก์ชันใหม่ทำให้ลำดับการเรียกซับซ้อนขึ้น · ถ้าเกาะ H ได้ใช้ H`);
if (base && size > base.appBytes + 300 * 1024) warn.push(`⚠️ app.js โตขึ้น ${((size - base.appBytes) / 1024).toFixed(0)} KB จากเพดาน · ระบบใหม่ควรอยู่ใน /w/`);
// 6) CSS ชนกันข้ามโลก (คลาสที่สองไฟล์แย่งกันเป็นเจ้าของ เช่น .sgL ทะลุฟ้า × มินิเกมป้องกัน)
// ชื่อ @keyframes ซ้ำแต่เนื้อต่างกัน → ตัวหลังทับตัวแรกทั้งเว็บ (เคยทำให้แสงปุ่มเล่นต่อกลายเป็นวิ่งทุกเฟรม)
{ const kf = new Map(); for (const f of files) { const s = src[f]; for (const m of s.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) { let i = m.index + m[0].length, d = 1; while (d && i < s.length) { d += (s[i] === '{') - (s[i] === '}'); i++ } const b = s.slice(m.index + m[0].length, i).replace(/\s/g, ''); const L = kf.get(m[1]) || []; L.push([f, s.slice(0, m.index).split('\n').length, b]); kf.set(m[1], L) } }
  const dk = [...kf].filter(([, L]) => new Set(L.map(x => x[2])).size > 1); if (dk.length) bad.push(`❌ ชื่อ @keyframes ซ้ำแต่เนื้อต่างกัน (ตัวหลังทับตัวแรก): ${dk.map(([k, L]) => k + ' (' + L.map(x => x[0] + ':' + x[1]).join(' · ') + ')').join(', ')} · เปลี่ยนชื่อตัวใหม่`) }
try { execFileSync('python3', ['tools/cssclash.py', '--strict'], { stdio: 'pipe' }) } catch (e) { if (e.status === 1) bad.push('❌ CSS ชนกันข้ามโลก: ' + String(e.stdout || '').trim().split('\n').slice(0, 5).join(' · ') + ' · ดู python3 tools/cssclash.py'); else warn.push('⚠️ ข้ามตรวจ CSS ชน (ไม่มี python3)') }
// 🧪 เทสต์อัตโนมัติ: เหตุการณ์ข้อมูลทุกชุด + api ตลาด/error (redis ปลอมในหน่วยความจำ · ไม่ต้องต่อเน็ต)
for (const [t, label] of [['tools/test/ev.mjs', 'เหตุการณ์ข้อมูล'], ['tools/test/mk.mjs', 'api ตลาด/เซิร์ฟเวอร์'], ['tools/test/pz.mjs', 'api ลานรวมพล'], ['tools/test/px.mjs', 'ตัวเดาภาพ'], ['v2/test/core.test.mjs', 'แกน v2']]) { try { const o = execFileSync('node', [t], { stdio: 'pipe', timeout: 60000 }).toString().trim().split('\n').pop(); warn.push('🧪 ' + o) } catch (e) { bad.push(`❌ เทสต์${label}ไม่ผ่าน: ` + String(e.stdout || e.message || '').trim().split('\n').slice(0, 6).join(' · ') + ` · ดู node ${t}`) } }
console.log(`📏 app.js ${(size / 1048576).toFixed(2)} MB · ตัวห่อทั้งหมด ${tot}${base ? ` (เพดาน ${base.total})` : ''} · passYear ${W.passYear || 0} · render ${W.render || 0} · openMenu ${W.openMenu || 0} · BLOCK ล่าสุด ${Math.max(...bl)}`);
warn.forEach(x => console.log(x)); bad.forEach(x => console.log(x));
console.log(bad.length ? `\n🛑 ไม่ผ่าน ${bad.length} ข้อ — แก้ก่อนขึ้นเว็บ` : '\n✅ ผ่าน');
process.exit(bad.length ? 1 : 0);
