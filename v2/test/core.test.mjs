// เทสต์แกน v2 (ไม่ใช้เบราว์เซอร์): คิว · ตัวอ่านเหตุการณ์ · สุ่มกำเนิด · เล่นจบชีวิตหลายรอบ
// รัน: node v2/test/core.test.mjs [-v]
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Queue, NORMAL_PER_YEAR, CALM_MS } from '../core/queue.js';
import { makeEVD, eligible, usableOpts, resolve, clean } from '../core/events.js';
import { makeRng } from '../core/rng.js';
import { newLife } from '../core/state.js';
import { yearTick } from '../core/loop.js';
import { world } from '../worlds/murim.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const V = process.argv.includes('-v');
let fails = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { fails++; console.log('❌', msg); } else if (V) console.log('✅', msg); };

// ---------- คิว ----------
{
  const q = new Queue(); q.newYear(10);
  q.push({ id: 'a', level: 'normal' }); q.push({ id: 'b', level: 'normal' }); q.push({ id: 'c', level: 'normal' });
  q.push({ id: 'a', level: 'normal' });
  ok(q.items.length === 3, 'คิวไม่รับ id ซ้ำ');
  q.push({ id: 'big', level: 'big' });
  ok(q.next(0).id === 'big', 'เรื่องใหญ่แซงคิว');
}
{
  const q = new Queue(); q.newYear(5); let t = 10000;
  for (const id of ['n1', 'n2', 'n3']) q.push({ id, level: 'normal' });
  const got = []; let c;
  while ((c = q.next(t))) { got.push(c.id); q.closed(t); t += CALM_MS; }
  ok(got.length === NORMAL_PER_YEAR, `เรื่องปกติปีละไม่เกิน ${NORMAL_PER_YEAR} (ได้ ${got.length})`);
  q.push({ id: 'ch', level: 'chain' });
  ok(q.next(t)?.id === 'ch', 'ภาคต่อทันที (chain) ไม่นับงบปี');
  q.closed(t);
  ok(q.next(t + 100) === null, 'หลังปิดหน้าต่างต้องเว้นก่อนเรื่องถัดไป');
  q.setBusy(true, t); ok(q.next(t + 99999) === null, 'ระหว่างมินิเกมไม่มีอะไรเด้ง');
  q.setBusy(false, t + 99999); ok(q.next(t + 99999 + CALM_MS - 1) === null && q.calm(t + 99999 + CALM_MS), 'จบมินิเกมเว้น 1.6 วิ');
  q.newYear(6); ok(q.next(t + 1e6)?.id === 'n3', 'เรื่องที่เกินงบ ขึ้นปีถัดไป');
}

// ---------- ข้อมูลเหตุการณ์ ----------
const evd = makeEVD();
globalThis.window = globalThis; globalThis.EVD = evd;
for (const f of world.dataPacks) vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'w', f + '.js'), 'utf8'), { filename: f });
evd.pack('v2-' + world.id, world.events);
ok(evd.all.length > 50, `โหลดเหตุการณ์ ${evd.all.length} เรื่อง`);
ok(clean('🌕 <b>ดวงจันทร์</b>') === 'ดวงจันทร์', 'ตัดอีโมจิ/แท็กออกจากข้อความ');

// ---------- เล่นจบชีวิต ----------
const ages = [], realms = []; let maxNormal = 0, cards = 0, picks = 0, seen = new Set(), births = new Set();
for (let life = 0; life < 40; life++) {
  const rng = makeRng(1000 + life);
  const S = newLife(world, rng, 1000 + life);
  births.add(S.birth.map(b => b.items.map(i => i.n).join('+')).join('|'));
  const q = new Queue(); let t = 0;
  for (let guard = 0; S.alive && guard < 400; guard++) {
    yearTick(S, world, rng, evd, q);
    let c, normals = 0;
    while ((c = q.next(t))) {
      cards++; seen.add(c.id);
      if (c.level === 'normal') normals++;
      ok(c.opts && c.opts.length > 0, `การ์ด ${c.id} มีตัวเลือก`);
      ok(!/\{\w+\}/.test(c.title + c.text), `การ์ด ${c.id} ไม่มี {ตัวแปร} ค้าง`);
      const k = rng.int(0, c.opts.length - 1);
      const r = c.src === 'sys' ? world.resolveSys(c, k, S, rng) : resolve(c, k, S, world, rng, evd);
      picks++;
      ok(typeof r.text === 'string', `ผลของ ${c.id} เป็นข้อความ`);
      q.closed(t); t += CALM_MS;
      if (!S.alive) break;
    }
    q.deferRemaining();
    maxNormal = Math.max(maxNormal, normals);
  }
  ages.push(S.age); realms.push(S.realm);
  ok(!S.alive, `ชีวิตที่ ${life + 1} จบได้ (อายุ ${S.age})`);
  ok(S.age < 200, `ชีวิตที่ ${life + 1} ไม่วนไม่จบ`);
}
ok(maxNormal <= NORMAL_PER_YEAR, `ทั้ง 40 ชีวิต เรื่องปกติต่อปีไม่เกิน ${NORMAL_PER_YEAR} (สูงสุด ${maxNormal})`);
ok(births.size > 10, `สุ่มกำเนิดหลากหลาย (${births.size} แบบจาก 40 ชีวิต)`);
const avg = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
ok(avg(ages) > 50 && avg(ages) < 130, `อายุเฉลี่ยตอนตายสมเหตุผล (${avg(ages)})`);
ok(Math.max(...realms) >= 3, `บางชีวิตไปได้ถึงขั้นสูง (สูงสุดขั้นที่ ${Math.max(...realms)})`);
console.log(`v2: ${n - fails}/${n} ผ่าน · ${cards} การ์ด ${seen.size} เรื่องไม่ซ้ำ · อายุเฉลี่ย ${avg(ages)} · ขั้นเฉลี่ย ${(realms.reduce((a, b) => a + b, 0) / realms.length).toFixed(1)}`);
if (fails) process.exit(1);
