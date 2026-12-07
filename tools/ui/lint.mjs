#!/usr/bin/env node
// ตรวจ UI แบบเรนเดอร์จริง ด้วย sloplint ของ Hallmark (MIT · tools/ui/hallmark) แต่กรองเหลือเฉพาะข้อที่ใช้กับเกมนี้ได้
// ใช้: node tools/ui/lint.mjs [url ...]      (ค่าเริ่มต้น http://localhost:8765/ — เปิดเซิร์ฟเวอร์ทดสอบก่อน)
// ต้องมี puppeteer-core ครั้งแรก: npm i --prefix tools/ui puppeteer-core   (ไม่ commit node_modules)
// เก็บ: คอนทราสต์ (40) · วงโฟกัส (26a) · reduced-motion (27) · canvas ไม่มีป้าย (33) · ปุ่ม disabled ด้วย opacity อย่างเดียว (39a)
//       transition: all (10a) · ป้ายปุ่มตัดบรรทัดที่ 320px (49a) · ตัวอักษรถูกทับ (73) · ตัวอักษรชิดขอบ (72) · ตัวหนังสือเล็กเกินอ่าน (75) · ล้นแนวนอน (34)
// ทิ้ง (เป็นรสนิยมของเว็บแลนดิ้ง ไม่ใช่ของเกมพิกเซล): อีโมจิในปุ่ม · ขีดยาว · สีในสไตล์อินไลน์ · สเกล 4px · ไล่สีม่วง-ฟ้า ฯลฯ
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const KEEP = new Set(['40', '26a', '27', '33', '39a', '10a', '49a', '73', '72', '75', '34']);
const urls = process.argv.slice(2).filter(a => /^https?:/.test(a));
if (!urls.length) urls.push('http://localhost:8765/');
const pp = [join(here, 'node_modules/puppeteer-core'), '/tmp/pp/node_modules/puppeteer-core'].find(existsSync);
if (!pp) { console.error('ไม่มี puppeteer-core → npm i --prefix tools/ui puppeteer-core'); process.exit(2); }
let chrome = process.env.CHROME_PATH;
if (!chrome) { for (const base of ['/opt/pw-browsers', join(process.env.HOME || '', '.cache/ms-playwright')]) { try { for (const d of readdirSync(base).filter(d => /^chromium-/.test(d)).sort().reverse()) { const c = join(base, d, 'chrome-linux64/chrome'); if (existsSync(c)) { chrome = c; break } } } catch (e) {} if (chrome) break } }
const args = [join(here, 'hallmark/sloplint.mjs'), '--scope', 'app', '--genre', 'playful'];
for (const u of urls) args.push('--url', u);
const r = spawnSync(process.execPath, args, { encoding: 'utf8', cwd: join(here, 'hallmark'), env: { ...process.env, HALLMARK_PUPPETEER: pp, ...(chrome ? { CHROME_PATH: chrome } : {}) }, maxBuffer: 1 << 26 });
const out = (r.stdout || '') + (r.stderr || '');
const rows = out.split('\n').filter(l => /^\s+(FAIL|REFLEX|WARN) /.test(l));
const kept = rows.filter(l => KEEP.has((l.trim().split(/\s+/)[1] || '')));
const by = {}; for (const l of kept) { const g = l.trim().split(/\s+/)[1]; (by[g] = by[g] || []).push(l.trim()) }
const NAME = { '40': 'คอนทราสต์ตัวอักษร', '26a': 'วงโฟกัสมองไม่เห็น', '27': 'ไม่มี reduced-motion', '33': 'canvas ไม่มีป้าย', '39a': 'disabled ด้วย opacity อย่างเดียว', '10a': 'transition: all', '49a': 'ป้ายปุ่มตัดบรรทัด', '73': 'ตัวอักษรถูกทับ', '72': 'ตัวอักษรชิดขอบ', '75': 'ตัวหนังสือเล็กเกินอ่าน', '34': 'ล้นแนวนอน' };
const notRun = out.match(/render tier not run:[^\n]*/);
if (notRun) console.log('⚠️ ' + notRun[0]);
if (!kept.length) { console.log(`✅ ไม่พบปัญหาที่เกี่ยวกับเกม (ข้อมูลดิบ ${rows.length} รายการถูกกรองเป็นเรื่องรสนิยม)`); process.exit(0) }
for (const g of Object.keys(by)) { console.log(`\n■ ${NAME[g] || g} (${by[g].length})`); by[g].slice(0, 8).forEach(l => console.log('  ' + l.slice(0, 220))); if (by[g].length > 8) console.log(`  … อีก ${by[g].length - 8}`) }
console.log(`\nรวม ${kept.length} รายการที่เกี่ยวกับเกม · ภาพอยู่ที่ tools/ui/hallmark/.hallmark/shots`);
process.exit(kept.some(l => /^\s*FAIL/.test(l)) ? 1 : 0);
