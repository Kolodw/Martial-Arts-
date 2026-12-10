// 🧪 ทดสอบ ⚔️ ลานรวมพล (api/_pz.js): ดวลสด · ประลองใหญ่ (เลื่อนเวลาได้) · ป้ายในแชท — ใช้ redis ปลอม
// ใช้: node tools/test/pz.mjs   (check.mjs เรียกให้เอง) · ผ่าน = exit 0
import { startFake } from './fakeredis.mjs';
import { createRequire } from 'module';
import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const port = 17390 + Math.floor(Math.random() * 500);
const srv = await startFake(port);
process.env.VALKEY_URL = 'redis://127.0.0.1:' + port; process.env.ADMIN_KEY2 = 'admk'; process.env.VAPID_PUB = '';
const _log = console.log; console.log = () => {};
// นาฬิกาปลอม: เลื่อนเวลาเพื่อทดสอบหน้าต่างสมัคร/รอบประลอง
const RD = Date.now; let OFF = 0; Date.now = () => RD() + OFF;
const atTh = (h, m) => { const t = new Date(RD() + 7 * 3600e3), want = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), h, m) - 7 * 3600e3; OFF = want - RD() };
const Hd = createRequire(import.meta.url)(path.join(root, 'api/online.js'));
const call = (a, body, q) => new Promise(r => { const qs = new URLSearchParams(Object.assign({ a }, q || {})).toString();
  const req = { method: body ? 'POST' : 'GET', url: '/api/online?' + qs, headers: { 'x-forwarded-for': '1.2.' + Math.floor(Math.random() * 250) + '.4', 'content-type': 'application/json' }, body: body || undefined, socket: { remoteAddress: '1.2.3.4' } };
  let st = 200; const res = { status(s) { st = s; return res }, setHeader() {}, json(j) { r({ st, j }) }, send(t) { r({ st, t: String(t) }) }, end(t) { r({ st, t }) } };
  Hd(req, res).catch(e => r({ err: String(e) })) });
let fail = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fail++; _log('  ❌ ' + m) } };
const A = 'pzaaaaaaaaaaaa11', B = 'pzbbbbbbbbbbbb22', C = 'pzcccccccccccc33', Dd = 'pzdddddddddddd44', puOf = x => x.slice(0, 12);
const P = (id, o) => Object.assign({ id }, o || {});
atTh(15, 0);
// 👥 ออนไลน์ + พร้อมรับคำท้า
let r = await call('pzon', P(A, { n: 'หลินเฟิง', w: 'm', r: 1 })); ok(r.j && r.j.ok && Array.isArray(r.j.l), 'pzon คืนรายชื่อ: ' + JSON.stringify(r.j).slice(0, 90));
await call('pzon', P(B, { n: 'ซูเหยา', w: 'x', r: 1 }));
r = await call('pzon', P(C, { n: 'ไม่พร้อม', w: 'm', r: 0 })); ok(r.j.l.length >= 3 && r.j.l[0].r === 1, 'คนพร้อมรับคำท้าขึ้นก่อน');
// ⚔️ ท้าดวล
r = await call('pzch', P(A, { to: puOf(C), m: 'q', n: 'หลินเฟิง' })); ok(r.j.err === 'notready', 'ท้าคนที่ไม่เปิดรับไม่ได้');
r = await call('pzch', P(A, { to: puOf(A), n: 'x' })); ok(r.j.err === 'to', 'ท้าตัวเองไม่ได้');
r = await call('pzch', P(A, { to: puOf(B), m: 'b3', n: 'หลินเฟิง' })); ok(r.j.ok && r.j.d.st === 'wait', 'ท้าดวลสามยกได้'); const cid = r.j.d && r.j.d.cid;
r = await call('pzch', P(C, { to: puOf(B), m: 'q', n: 'x' })); ok(r.j.err === 'busy' || r.j.err === 'notready', 'คนที่มีคำท้าค้างอยู่ รับซ้อนไม่ได้');
r = await call('pzpoll', P(B, { n: 'ซูเหยา', r: 1 })); ok(r.j.inv && r.j.inv.cid === cid && r.j.inv.an === 'หลินเฟิง', 'อีกฝ่ายเห็นคำท้า');
r = await call('ping', null, { id: B, pzn: 'ซูเหยา', pzr: '1' }); ok(r.j && r.j.pzi && r.j.pzi.inv && r.j.pzi.inv.cid === cid, 'ping เดิมแนบคำท้ามาด้วย');
r = await call('pzac', P(B, { cid, ok: 1 })); ok(r.j.ok && r.j.d.st === 'play' && r.j.d.i === 0, 'รับคำท้า เริ่มยกแรก');
r = await call('pzsc', P(A, { cid, i: 0, s: .9 })); ok(r.j.err === 'start', 'ส่งคะแนนโดยไม่กดเริ่มไม่ได้');
r = await call('pzbeg', P(A, { cid })); ok(r.j.ok && r.j.g, 'กดเริ่มยกแรก ได้ชื่อเกม');
r = await call('pzsc', P(A, { cid, i: 0, s: .9 })); ok(r.j.err === 'fast', 'ส่งเร็วกว่า 3.5 วิไม่นับ');
OFF += 5000; r = await call('pzsc', P(A, { cid, i: 0, s: .9 })); ok(r.j.ok && r.j.d.mine === 1 && r.j.d.his === 0, 'A ส่งคะแนนยกแรก');
await call('pzbeg', P(B, { cid })); OFF += 5000; r = await call('pzsc', P(B, { cid, i: 0, s: .4 })); ok(r.j.ok && r.j.d.wa === 1 && r.j.d.i === 1, 'ยกแรก A ชนะ ไปยกสอง');
// ยกสอง: B ไม่ส่งเกิน 100 วิหลัง A ส่ง → B แพ้ยก
await call('pzbeg', P(A, { cid })); OFF += 5000; await call('pzsc', P(A, { cid, i: 1, s: .5 })); OFF += 101000;
r = await call('pzpoll', P(B, { n: 'ซูเหยา', r: 1 })); ok(r.j.d && r.j.d.st === 'end' && r.j.d.w === 'a' && r.j.d.wa === 2, 'หมดเวลา = แพ้ยก · A ชนะ 2–0: ' + JSON.stringify(r.j.d || {}).slice(0, 120));
r = await call('pzdtop', P(A)); ok(r.j.ok && r.j.my === 1 && r.j.l[0].n === 'หลินเฟิง', 'อันดับนักดวลสัปดาห์นี้ '+JSON.stringify(r).slice(0,200));
const E = 'pzeeeeeeeeeeee55';
// 🩸 ศึกชะตา (สดแบบผลัดตา) + เดิมพัน
const KA = { n: 'หลินเฟิง', w: 'murim', age: 40, tier: 6, art: 'ฝ่ามือพิรุณ', item: 'โอสถ', trait: 'ใจเด็ด' }, KB = { n: 'ซูเหยา', w: 'xian', age: 300, tier: 4, art: 'กระบี่เมฆ', item: 'ยาทิพย์', trait: 'เยือกเย็น' };
OFF += 20000; await call('pzon', P(C, { n: 'หลินเฟิง', r: 1 })); await call('pzon', P(B, { n: 'ซูเหยา', r: 1 }));
r = await call('pzch', P(C, { to: puOf(B), m: 'life', n: 'หลินเฟิง' })); ok(r.j.err === 'nolife', 'ศึกชะตาต้องมีตัวละครในชีวิต '+JSON.stringify(r.j));
r = await call('pzch', P(C, { to: puOf(B), m: 'life', n: 'หลินเฟิง', k: KA, stk: 1 })); ok(r.j.ok, 'ท้าศึกชะตาแบบเดิมพัน: ' + JSON.stringify(r.j).slice(0, 80)); const fc = r.j.d && r.j.d.cid;
r = await call('pzpoll', P(B, { n: 'ซูเหยา', r: 1 })); ok(r.j.inv && r.j.inv.m === 'life' && r.j.inv.k && r.j.inv.k.art === 'ฝ่ามือพิรุณ' && r.j.inv.stk === 1, 'อีกฝ่ายเห็นตัวละคร/เดิมพันก่อนรับ');
r = await call('pzac', P(B, { cid: fc, ok: 1, k: KB })); ok(r.j.ok && r.j.d.st === 'play' && r.j.d.ha === 100 && r.j.d.kb.n === 'ซูเหยา', 'รับศึกชะตา เริ่มตาแรก');
r = await call('pzfp', P(C, { cid: fc, t: 0, act: 'atk', sp: 'art' })); ok(r.j.ok && r.j.d.mine === 1 && r.j.d.his === 0, 'A เลือกท่าแล้ว รออีกฝ่าย');
r = await call('pzfp', P(B, { cid: fc, t: 0, act: 'trick' })); ok(r.j.ok && r.j.d.ft === 1 && r.j.d.hb < 100 && r.j.d.ha === 100, 'โจมตีชนะลูกเล่น + วิชา: ' + JSON.stringify(r.j.d && r.j.d.fl).slice(0, 120));
const dmg1 = 100 - r.j.d.hb; ok(dmg1 >= 40 && dmg1 <= 54, 'ดาเมจวิชา ×1.8 + ได้เปรียบ tier ≤ 20% + สนาม (' + dmg1 + ')'); ok(['none','trick','atk','def','dark'].includes(r.j.d.ter), 'มีสนามสุ่ม');
r = await call('pzfv', P(Dd, { cid: fc })); ok(r.j.ok && r.j.d.spec === 1 && r.j.d.an === 'หลินเฟิง' && r.j.d.fl.length === 1, 'คนอื่นดูศึกสดได้');
r = await call('pzfp', P(C, { cid: fc, t: 1, act: 'atk', sp: 'art' })); ok(r.j.d.fu.a.length === 1, 'วิชาใช้ได้ครั้งเดียว');
r = await call('pzfp', P(B, { cid: fc, t: 1, act: 'def', sp: 'ult' })); ok(r.j.d.fu.b.indexOf('ult') < 0, 'ท่าไม้ตายใช้ได้เฉพาะเลือด ≤30');
OFF += 27000; r = await call('pzpoll', P(B, { n: 'ซูเหยา', r: 1 })); ok(r.j.d && r.j.d.ft === 3 && r.j.d.fl[2].rb === 1 && r.j.d.fl[2].ra === 1, 'หมดเวลาตา = สุ่มท่าให้');
for (let t = 2; t < 6; t++) { const d0 = (await call('pzpoll', P(C, { n: 'x' }))).j.d; if (!d0 || d0.st !== 'play') break; await call('pzfp', P(C, { cid: fc, t: d0.ft, act: 'atk' })); await call('pzfp', P(B, { cid: fc, t: d0.ft, act: 'trick' })) }
r = await call('pzpoll', P(C, { n: 'x' })); ok(r.j.d && r.j.d.st === 'end' && r.j.d.w === 'a', 'ศึกจบ A ชนะ: ' + JSON.stringify(r.j.d || {}).slice(0, 100));
// 🔎 คิวหาคู่ (ผู้บุกรุก)
OFF += 100000; r = await call('pzq', P(E, { n: 'เฉิน', k: KA })); ok(r.j.ok && r.j.q === 1, 'เข้าคิวหาคู่');
r = await call('pzpoll', P(Dd, { n: 'ดี' })); ok(r.j.qn === 1, 'คนอื่นเห็นว่ามีผู้ท้าชิงรออยู่');
r = await call('pzq', P(Dd, { n: 'ดี', k: KB })); ok(r.j.ok && r.j.d && r.j.d.st === 'play' && r.j.d.ka.n === 'หลินเฟิง', 'มีคนรอ = จับคู่ทันที');
r = await call('pzpoll', P(E, { n: 'เฉิน' })); ok(r.j.d && r.j.d.st === 'play' && r.j.inq === 0, 'คนในคิวเข้าศึกด้วย');
// 🗼 หอวีรชน
r = await call('pzhadd', P(B, { k: KB })); ok(r.j.ok, 'ส่งตำนานเข้าหอ'); await call('pzhadd', P(C, { k: { ...KA, n: 'เฉินตำนาน', tier: 2 } }));
r = await call('pzhget', P(A, { n: 'หลินเฟิง' })); ok(r.j.ok && r.j.f === 1 && r.j.def && r.j.def.n === 'เฉินตำนาน' && r.j.N === 2, 'ชั้น 1 = ตำนานที่อ่อนสุด: ' + JSON.stringify(r.j).slice(0, 100));
r = await call('pzhbeg', P(A)); ok(r.j.ok && r.j.tk && r.j.left === 4, 'เริ่มไต่หอ'); let htk = r.j.tk;
r = await call('pzhres', P(A, { tk: htk, win: 1, n: 'หลินเฟิง' })); ok(r.j.err === 'fast', 'จบเร็วเกินไม่นับ');
r = await call('pzhbeg', P(A)); htk = r.j.tk; OFF += 7000; r = await call('pzhres', P(A, { tk: htk, win: 1, n: 'หลินเฟิง' })); ok(r.j.ok && r.j.f === 2, 'ชนะ ขึ้นชั้น 2');
r = await call('pzhget', P(A)); ok(r.j.def && r.j.def.n === 'ซูเหยา' && r.j.top[0].n === 'หลินเฟิง', 'ชั้น 2 เจอตำนานถัดไป + อันดับหอ');
r = await call('pzhget', P(C)); ok(r.j.my && r.j.my.l === 1, 'เจ้าของตำนานเห็นสถิติตำนานตัวเอง');
// 🤝 ชวนเพื่อน
r = await call('pzref', P(Dd, { ref: puOf(Dd) })); ok(r.j.err === 'ref', 'ชวนตัวเองไม่ได้');
r = await call('pzref', P(Dd, { ref: puOf(A), n: 'ดี' })); ok(r.j.ok && r.j.seed === 10, 'เพื่อนที่ถูกชวนได้รางวัล');
r = await call('pzref', P(Dd, { ref: puOf(A) })); ok(r.j.err === 'done', 'รับซ้ำไม่ได้');
r = await call('pzrefget', P(A)); ok(r.j.ok && r.j.pend === 1 && r.j.total === 1 && r.j.code === puOf(A), 'คนชวนเห็นรางวัลรอรับ');
r = await call('pzrefclaim', P(A)); ok(r.j.ok && r.j.seed === 10, 'คนชวนรับรางวัล');
// ป้ายในแชท: ยังไม่มีกลุ่ม/ยศ → ไม่มีป้าย แต่ข้อความส่งได้ปกติ
r = await call('say', P(A, { x: 'ทดสอบป้าย', n: 'หลินเฟิง' })); ok(r.j.ok && r.j.m && !r.j.m.pzg, 'แชทโลกยังส่งได้ปกติ: ' + JSON.stringify(r.j).slice(0, 120));
r = await call('pzgnew', P(A, { gn: 'x' })); ok(r.st === 404 || r.j.err, 'ระบบสำนักแยกถูกถอดแล้ว (ใช้กลุ่มผู้เล่นเดิม)');
// 🏟️ ประลองใหญ่
r = await call('pztreg', P(A, { n: 'หลินเฟิง' })); ok(r.j.err === 'time', 'นอกเวลาสมัครไม่ได้');
atTh(19, 40);
for (const [id, nm] of [[A, 'หลินเฟิง'], [B, 'ซูเหยา'], [C, 'เฉิน']]) { r = await call('pztreg', P(id, { n: nm })); ok(r.j.ok && r.j.reg === 1, 'สมัคร ' + nm) }
r = await call('pztget', P(A)); ok(r.j.t && r.j.t.st === 'reg' && r.j.reg === 1 && r.j.ne === 3, 'สถานะเปิดสมัคร: ' + JSON.stringify(r.j.t || {}).slice(0, 80));
atTh(20, 31); r = await call('pzpoll', P(A, { n: 'หลินเฟิง' })); ok(r.j.t && r.j.t.st === 'run' && r.j.t.n === 3, 'เริ่มแข่ง 3 คน: ' + JSON.stringify(r.j.t || {}).slice(0, 100));
// ใครมีคู่ก็เล่น
const st = {}; for (const id of [A, B, C]) { r = await call('pzpoll', P(id, { n: 'x' })); st[id] = r.j.t.my }
const players = [A, B, C].filter(id => st[id] && !st[id].bye);
ok(players.length === 2, 'มี 2 คนได้คู่ อีกคนได้บาย');
for (const id of players) { for (let k = 0; k < (st[id].gs || []).length; k++) { r = await call('pztbeg', P(id, { k })); ok(r.j.ok && r.j.g, 'กดเริ่มรอบ'); OFF += 4000; r = await call('pztsc', P(id, { k, s: id === players[0] ? .8 : .3 })); ok(r.j.ok, 'ส่งคะแนนรอบ') } }
r = await call('pztbeg', P(players[0], { k: 0 })); ok(r.j.err === 'tries' || (r.j.ok && r.j.left >= 0), 'โอกาสต่อเกมจำกัดตามกติกา');
OFF += 200000; r = await call('pztget', P(A)); ok(r.j.t && r.j.t.st === 'run' && r.j.t.r === 1, 'จบรอบแรก ไปรอบชิง: ' + JSON.stringify(r.j.t || {}).slice(0, 120));
OFF += 330000; r = await call('pztget', P(A)); ok(r.j.t && r.j.t.st === 'end' && r.j.t.chn, 'จบการแข่ง มีแชมป์: ' + JSON.stringify(r.j.t || {}).slice(0, 120));
const pls = await Promise.all([A, B, C].map(id => call('pztget', P(id)))); ok(pls.every(x => x.j.t && x.j.t.pl), 'ทุกคนที่ลงได้อันดับ (รับรางวัลได้)');
ok(pls.filter(x => x.j.t.pl === 'c').length === 1, 'แชมป์มีคนเดียว');
// แชทโลกได้ข่าว
r = await call('chat', null, { id: A }); const cx = JSON.stringify(r.j || {}); ok(/แชมป์ประลองใหญ่/.test(cx) && /ดวลสามยก/.test(cx) && /ศึกชะตาเดิมพัน/.test(cx), 'ข่าวอัตโนมัติขึ้นแชทโลก');
console.log = _log;
console.log(fail ? `❌ ทดสอบลานรวมพลไม่ผ่าน ${fail}/${n}` : `✅ ทดสอบลานรวมพล ${n} ข้อผ่าน`);
srv.close(); process.exit(fail ? 1 : 0);
