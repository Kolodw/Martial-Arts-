// 🎨 ตรวจตัวเดาภาพจากข้อความ (w/pxs.js PKW · w/pxi.js) ไม่ให้กลับมามั่ว — check.mjs เรียกให้
//  1) คำกำกวมต้องไม่ขึ้นภาพ (รักษา ผีเสื้อ เรียนรู้ ดื่มน้ำ เงินเดือน สำนัก ฯลฯ) · 2) คำปฏิเสธ/เปรียบเทียบไม่ขึ้นภาพ
//  3) ประโยคชัดๆ ต้องยังขึ้นภาพถูก · 4) ของแต่ละโลกตามรายการ PW (สัตว์ไม่มีดาบ ฯลฯ) · 5) สถานที่ sc.loc
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const src = fs.readFileSync(path.join(root, 'w/pxs.js'), 'utf8');
const grab = n => { const m = src.match(new RegExp('const ' + n + '=([\\s\\S]*?);\\n')); if (!m) throw new Error('ไม่พบ ' + n + ' ใน pxs.js'); return m[1] };
const ctx = {}; vm.createContext(ctx); vm.runInContext(`PKW=${grab('PKW')};PXN=${grab('PXN')};pkHit=${grab('pkHit')};PW=${grab('PW')};`, ctx);
const guess = t => { for (const [re, k] of ctx.PKW) if (ctx.pkHit(re, t)) return k; return '' };
let fail = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fail++; console.log('  ❌ ' + m) } };
for (const t of ['หมอรักษาคนป่วยทั้งหมู่บ้าน', 'ผีเสื้อสีส้มบินวนรอบหัว', 'คุณเรียนรู้ท่าใหม่', 'กวางก้มลงดื่มน้ำ', 'เงินเดือนขึ้นอีกนิด', 'ศิษย์สำนักศัตรูมาหา', 'คุณจดบันทึกทุกอย่าง', 'ไม่มีดาบติดตัว', 'โกรธเหมือนไฟ', 'ร้อนราวกับไฟไหม้'])
  ok(!guess(t), `"${t}" ไม่ควรขึ้นภาพ แต่ได้ ${guess(t)}`);
for (const [t, k] of [['เขาชักดาบออกจากฝัก', 'sword'], ['หีบสมบัติวางกลางห้อง', 'chest'], ['งานศพจัดเงียบๆ', 'grave'], ['คนรักของคุณมาหา', 'heart'], ['ผีตายโหงยืนอยู่ปลายเตียง', 'skull'], ['ทั้งคืนร่ำสุรากับสหาย', 'jar']])
  ok(guess(t) === k, `"${t}" ควรขึ้น ${k} แต่ได้ ${guess(t) || 'ไม่มี'}`);
ok(ctx.PW.beast && !ctx.PW.beast.test('sword') && !ctx.PW.beast.test('book') && !ctx.PW.beast.test('coins'), 'โลกสัตว์ต้องไม่มีดาบ หนังสือ เหรียญ');
ok(ctx.PW.mw && !ctx.PW.mw.test('sword') && !ctx.PW.mw.test('banner'), 'ยุคปัจจุบันต้องไม่มีดาบ/ธงรบ');
const P = { console }; P.globalThis = P; vm.createContext(P); vm.runInContext(fs.readFileSync(path.join(root, 'w/pxi.js'), 'utf8'), P);
for (const [t, k] of [['ห้องขังสี่สิบคน', 'prison'], ['ดันเจี้ยนชั้นสาม', 'cave'], ['บนยานอวกาศ', 'ship'], ['ไปศาลเจ้าหน้าหมู่บ้าน', ''], ['ศาลาริมน้ำ', ''], ['เหมือนติดคุก', ''], ['ออกไปนอกกำแพงตอนพายุฝุ่น', 'waste'], ['คนนอกกำแพงอดอยาก', ''], ['ลอยเคว้งกลางอวกาศ', 'space']])
  ok((P._pxi.infer(t, {}).sc.loc || '') === k, `สถานที่ "${t}" ควรเป็น ${k || 'ไม่มี'}`);
const pxe = fs.readFileSync(path.join(root, 'w/pxe.js'), 'utf8');
for (const k of ['prison', 'cave', 'court', 'ship', 'alley', 'shelter', 'heaven', 'sea', 'lab', 'space', 'waste', 'p_ice', 'p_cry', 'p_mech', 'p_gar']) ok(pxe.includes(`k==='${k}'`), `pxe.js ต้องวาดสถานที่ ${k}`);
// ฉากเต็มจอ: ทุกสถานที่ใน FULL ต้องมีตัววาด · ดาวที่เดินทางไปได้ต้องชี้ไปฉากเต็มจอ · ตัววาดต้องเกาะก่อนตัววาดคนรอบตัว
{const full = (pxe.match(/const FULL=\{([^}]*)\}/) || [, ''])[1].split(',').map(x => x.split(':')[0].trim()).filter(Boolean);
 const fsc = pxe.slice(pxe.indexOf('const FSC={'), pxe.indexOf('function fullHost'));
 ok(full.length >= 8, 'ต้องมีฉากเต็มจออย่างน้อย 8 แบบ');
 for (const k of full) ok(new RegExp(`\\n ${k}\\(f\\)\\{`).test(fsc), `ฉากเต็มจอ ${k} ต้องมีตัววาดใน FSC`);
 const m = pxe.match(/\(\{ice:'([^']+)',sea:'([^']+)',cry:'([^']+)',mech:'([^']+)',gar:'([^']+)'\}\)/);
 ok(m && m.slice(1).every(k => full.includes(k)), 'ดาวทั้ง 5 ดวงต้องเป็นฉากเต็มจอ');
 ok(/EXT\.host\.unshift\(fullHost\)/.test(pxe), 'ฉากเต็มจอต้องวาดก่อนคนรอบตัว (unshift)');
 ok(/if\(C\.full\)return'none'/.test(pxe), 'ฉากเต็มจอต้องปิดหิมะ/ฝนของโลก');
 ok(!/requestAnimationFrame/.test(fsc), 'ฉากเต็มจอห้ามวนเฟรมเอง');}
console.log(fail ? `❌ ตัวเดาภาพไม่ผ่าน ${fail}/${n}` : `✅ ตัวเดาภาพ ${n} ข้อผ่าน`); process.exit(fail ? 1 : 0);
