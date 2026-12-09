// 🧪 ทดสอบ api ตลาด (mk*) + error 10 อันดับ แบบไม่ต้องมี redis จริง (ใช้ tools/test/fakeredis.mjs)
// ใช้: node tools/test/mk.mjs   (check.mjs เรียกให้เอง) · ผ่าน = exit 0
import { startFake } from './fakeredis.mjs';
import * as _net from 'net'; const require_net = () => _net;
import { createRequire } from 'module';
import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const port = 16390 + Math.floor(Math.random() * 500);
const srv = await startFake(port);
process.env.VALKEY_URL = 'redis://127.0.0.1:' + port; process.env.ADMIN_KEY2 = 'admk'; process.env.VAPID_PUB = '';
const _log = console.log; console.log = () => {}; // เงียบข้อความตอนเริ่มของ online.js
const Hd = createRequire(import.meta.url)(path.join(root, 'api/online.js'));
const call = (a, body, q) => new Promise(r => { const qs = new URLSearchParams(Object.assign({ a }, q || {})).toString();
  const req = { method: body ? 'POST' : 'GET', url: '/api/online?' + qs, headers: { 'x-forwarded-for': '1.2.' + Math.floor(Math.random() * 250) + '.4', 'content-type': 'application/json' }, body: body || undefined, socket: { remoteAddress: '1.2.3.4' } };
  let st = 200; const res = { status(s) { st = s; return res }, setHeader() {}, json(j) { r({ st, j }) }, send(t) { r({ st, t: String(t) }) }, end(t) { r({ st, t }) } };
  Hd(req, res).catch(e => r({ err: String(e) })) });
let fail = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fail++; _log('  ❌ ' + m) } };
const A = 'aaa111', B = 'bbb222', P = (id, o) => Object.assign({ id, pn: id }, o || {});
// เริ่ม + เหรียญตั้งต้น
let r = await call('mkget', P(A)); ok(r.j && r.j.ok && r.j.c === 30, 'mkget ให้เหรียญเริ่มต้น 30: ' + JSON.stringify(r.j).slice(0, 80));
r = await call('mkget', null, { id: A }); ok(r.j && /^(m|method)$/.test(r.j.err), 'GET ต้องถูกปฏิเสธ');
// ได้ของตอนจบชีวิต + กันซ้ำ + โควตาวัน
for (let i = 0; i < 4; i++) { r = await call('mkmint', P(A, { lid: 'a' + i, age: 95, w: 'murim', n: 'หลินเฟิง', wp: 'กระบี่หยก', mv: 'กระบี่สะท้านฟ้า' })); ok(r.j.ok && r.j.earn === 41, 'mint ครั้งที่ ' + i) }
r = await call('mkmint', P(A, { lid: 'a9', age: 95 })); ok(r.j.err === 'day', 'mint เกินวันละ 4 ต้องถูกปฏิเสธ');
r = await call('mkmint', P(B, { lid: 'a0', age: 95 })); ok(r.j.err === 'dup', 'ชีวิตเดิม (lid ซ้ำ) รับซ้ำไม่ได้');
r = await call('mkget', P(A)); const inv = r.j.inv || []; ok(inv.length >= 4, 'ได้ของตกทอดเข้าถุง');
const it = inv.find(x => x.t !== 'cs');
// ขาย: ราคาเกินเพดาน / ปกติ
r = await call('mksell', P(A, { i: it.i, pr: 99999 })); ok(r.j.err === 'pr', 'ราคาเกินเพดานต้องถูกปฏิเสธ');
r = await call('mksell', P(A, { i: it.i, pr: 20 })); ok(r.j.ok, 'วางขายได้');
r = await call('mksell', P(B, { i: it.i, pr: 20 })); ok(r.j.err === 'item', 'ขายของคนอื่นไม่ได้');
// ซื้อ: บัญชีใหม่ / ของตัวเอง / ปกติ / ซ้ำ
r = await call('mkbuy', P(B, { i: it.i })); ok(r.j.err === 'new', 'บัญชีที่ยังไม่จบ 3 ชีวิตซื้อไม่ได้');
for (let i = 0; i < 3; i++) await call('mkmint', P(B, { lid: 'b' + i, age: 30 }));
r = await call('mkbuy', P(A, { i: it.i })); ok(r.j.err === 'self', 'ซื้อของตัวเองไม่ได้');
const cA0 = (await call('mkget', P(A))).j.c;
r = await call('mkbuy', P(B, { i: it.i })); ok(r.j.ok && r.j.it.o === B && r.j.it.tr === 1, 'ซื้อสำเร็จ ของเปลี่ยนเจ้าของ');
r = await call('mkbuy', P(B, { i: it.i })); ok(r.j.err === 'gone' || r.j.err === 'busy', 'ซื้อซ้ำไม่ได้');
const g = (await call('mkget', P(A))).j; ok(g.c === cA0 + 18, 'ผู้ขายได้เงินหลังหัก 10% (' + (g.c - cA0) + ')'); ok(g.news.some(x => /ซื้อ/.test(x.m)), 'ผู้ขายได้ข่าว');
// ใช้ + จารึกประวัติ
r = await call('mkuse', P(B, { i: it.i })); ok(r.j.ok, 'ติดตัวชาติหน้าได้');
r = await call('mkhist', P(B, { i: it.i, age: 70, n: 'บี', w: 'xian' })); ok(r.j.ok && r.j.it.h.length === 2, 'จารึกประวัติเพิ่ม 1 บรรทัด');
r = await call('mkhist', P(B, { i: it.i, age: 70 })); ok(r.j.err === 'item', 'จารึกซ้ำโดยไม่ได้ติดตัวไม่ได้');
// วิญญาณ + ข่าวต้องมาจากคนจ้างจริง
r = await call('mknews', P(B, { o: A, k: 'sac', g: 'x' })); ok(r.j.err === 'nohire', 'ส่งข่าวโดยไม่ได้จ้างไม่ได้');
await call('mkgset', P(A, { n: 'หลินเฟิง', a: 95, k: 'sage', pr: 10 }));
r = await call('mkgls', P(B)); ok(r.j.L.length === 1, 'เห็นวิญญาณในรายการ');
r = await call('mkghire', P(B, { o: A })); ok(r.j.ok, 'จ้างวิญญาณได้');
r = await call('mknews', P(B, { o: A, k: 'sac', g: 'หลินเฟิง' })); ok(r.j.ok, 'คนจ้างส่งข่าวได้');
r = await call('mkghire', P(A, { o: A })); ok(r.j.err === 'self', 'จ้างวิญญาณตัวเองไม่ได้');
// พ่อค้าเร่: ตลาดของน้อย → มีของ NPC
r = await call('mkls', P(B)); ok(r.j.L.filter(x => x.sn && /พ่อค้าเร่/.test(x.sn)).length >= 1, 'พ่อค้าเร่วางของเมื่อตลาดโล่ง');
// error 10 อันดับ
for (let i = 0; i < 3; i++) await call('jserr', { id: 'zz00' + i + 'aa', m: 'TypeError: test', l: 1, c: 2, v: 't' });
r = await call('admin', null, { key: 'admk' }); ok(r.t && /🔥 error 10 อันดับ/.test(r.t) && /3 ครั้ง/.test(r.t), 'หน้าผู้ดูแลมี error 10 อันดับ');
// 🏯 ตัวสร้างโลก: เหตุการณ์ที่เขียนเองขึ้นเกมทันที (ไม่มีคิวอนุมัติ) · แท็บลึก p3 ผ่านตัวตรวจ · กรอบ VIP ต้องมีระดับ
{ const ev = [{ t: 'เรื่องทดสอบ', x: 'ผู้สร้างเขียนเอง', a: 10, a2: 60, o: [{ t: 'ช่วย', k: 'good', l: 'ดี' }, { t: 'ไม่ช่วย', k: 'bad', l: 'แย่' }] }];
  r = await call('pvnew', P('pvaaa1', { n: 'โลกทดสอบ', d: 'x', b: 'fan', f: ['fq_guild'], r: [], x: { fs: 'magic', ms: 'zzz', fx: { a: 'fire' }, p3: { tp: [{ t: 'ก', x: 'ข', a: [0, 99], o: [{ t: 'ตก', ch: 150, sf: 'ธง', mp: 999999 }, { t: 'ไม่' }] }], sw: { cl: ['นักดาบ', 'นักเวท'], bad: ['x'] }, hc: { n: 'หลี่', fam: 'orphan' }, om: 'roll' } }, ev }));
  ok(r.j && r.j.ok && r.j.c, 'สร้างโลกฐานแฟนตาซีได้: ' + JSON.stringify(r.j).slice(0, 80));
  const c = r.j && r.j.c; r = await call('pvget', P('pvbbb2', { c }));
  ok(r.j && (r.j.ev || []).length === 1 && r.j.P.eva === 1, 'คนอื่นเห็นเหตุการณ์ทันทีโดยไม่ต้องอนุมัติ');
  const X = (r.j && r.j.P && r.j.P.x) || {};
  ok(X.fs === 'magic' && X.ms === '' && !X.fx, 'fs ผ่าน · ms มั่วถูกล้าง · กรอบ VIP ไม่ให้สายฟรี');
  const tp = X.p3 && X.p3.tp && X.p3.tp[0] && X.p3.tp[0].o[0];
  ok(tp && tp.ch === 100 && tp.mp === 99999 && tp.sf === 'ธง' && X.p3.sw.cl.length === 2 && !X.p3.sw.bad && X.p3.hc.fam === 'orphan' && X.p3.om === 'roll', 'แท็บลึกถูกตรวจและจำกัดค่า') }
// 🦸 ตัวเอกของโลก (pv4): ค่าถูกตรวจ · อายุเริ่มถึง 80 · ค่ามั่วถูกล้าง
{ r = await call('pvnew', P('pvhhh4', { n: 'โลกตัวเอก', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { sa: 95, hr: { n: 'หลิวเฟิง<script>', ep: 'เด็กหมู่บ้านไฟ', lk: 'hack', ps: 'wild', lo: { hs: 99, hc: 2, sk: -5, rb: 3, ol: 'xx', hat: 'mask' }, bg: [{ a: 120, t: 'บ้านถูกเผา', x: 'คืนนั้น', k: 'orphan', ch: [{ t: 'หนี', kd: 'risk', k: 'scar' }, { t: 'สู้', kd: 'zzz', k: 'zzz' }, { t: 'ยอม' }, { t: 'เกิน' }] }, { t: '' }], tie: [{ n: 'เสี่ยวเหมย', ic: '👧<b>', rl: 'lover', st: 'lost' }, { n: 'x', rl: 'boss', st: 'zombie' }] } } }, []));
  ok(r.j && r.j.ok, 'สร้างโลกมีตัวเอกได้: ' + JSON.stringify(r.j).slice(0, 80)); const c = r.j && r.j.c; r = await call('pvget', P('pvbbb2', { c })); const X = (r.j && r.j.P && r.j.P.x) || {}, h = X.hr || {};
  ok(X.sa === 80 && h.n === 'หลิวเฟิงscript' && h.lk === 'story' && h.ps === 'wild' && h.lo.hs === 8 && h.lo.sk === -1 && h.lo.ol === '' && h.lo.hat === 'mask', 'ตัวเอก: ชื่อถูกล้าง · ค่าถูกจำกัด · อายุเริ่ม ≤80');
  ok((h.bg||[]).length === 1 && h.bg[0].a === 120 && h.bg[0].ch.length === 3 && h.bg[0].ch[1].kd === '' && h.bg[0].ch[1].k === '' && h.tie.length === 2 && h.tie[1].rl === 'kin' && h.tie[1].st === 'alive' && !/</.test(h.tie[0].ic), 'ตัวเอก: ประวัติ/ทางแยก/คนสำคัญถูกตรวจ') }
// 📜 แจ้งเตือนอัปเดตอัตโนมัติ: ping v ใหม่ → อ่าน app.js บนเว็บครั้งเดียว · เลขไม่ตรง app.js = ไม่จด · v เดิมไม่อ่านซ้ำ
{ const _f = globalThis.fetch; let nf = 0; globalThis.fetch = async (u, o) => { if (String(u).includes('/app.js')) { nf++; return new Response("const VERSION='77.2';\nconst CHANGELOG=[\n  {v:'77.2',d:'x',s:'mid',t:'หัวข้อทดสอบ',sub:'รายละเอียด',it:[]}]") } return _f(u, o) };
  r = await call('ping', null, { id: 'ppp111', v: '77.2' }); ok(r.st === 200 && nf === 1, 'ping v ใหม่อ่าน app.js 1 ครั้ง (' + nf + ')');
  r = await call('ping', null, { id: 'ppp111', v: '77.2' }); ok(r.st === 200 && nf === 1, 'ping v เดิมไม่อ่านซ้ำ (' + nf + ')');
  r = await call('ping', null, { id: 'ppp111', v: '77.1' }); ok(r.st === 200 && nf === 1, 'ping v เก่ากว่าไม่ทำอะไร');
  globalThis.fetch = _f }
// 🌍 โลกที่มีชีวิต (pv5) + ตัวเอกเป็นสัตว์/หลายคน
{ r = await call('pvnew', P('pvwww5', { n: 'โลกมีชีวิต', d: 'x', b: 'beast', f: ['fq_guild'], r: [], x: { hr: { n: 'เขี้ยวเงิน', an: 'หมาป่า', hx: [{ n: 'อีกตัว', an: 'หมี', ps: 'zz', ol: 'sect' }, { n: '' }] }, w5: { by: [50, 10], cal: [{ y: 999, k: 'war', t: 'สงคราม' }, { t: '' }], tv: [{ q: 'เปิดประตูไหม', a0: 'เปิด', a1: 'ปิด', k0: 'karma', k1: 'xx' }], law: [{ n: 'ห้ามดาบ', kw: 'ดาบ', p: 'death' }], dv: [{ n: 'นักเรียน', ty: 'alien', at: 'hostile', bk: 'tech', en: 'merge', y: 9999 }, { ty: 'me', fr: 'โลกเก่า' }, { n: '' }], ach: [{ n: 'อยู่นาน', k: 'age', v: 70 }], en: { n: 'Living' } } } }, []));
  ok(r.j && r.j.ok, 'สร้างโลกมีชีวิตได้: ' + JSON.stringify(r.j).slice(0, 80)); const c = r.j && r.j.c; r = await call('pvget', P('pvbbb2', { c })); const X = (r.j && r.j.P && r.j.P.x) || {}, w = X.w5 || {}, h = X.hr || {};
  ok(w.by && w.by[0] === 50 && w.by[1] === 50 && w.cal.length === 1 && w.cal[0].y === 500 && w.tv[0].k1 === '' && w.law[0].p === 'fine' && w.en.n === 'Living', 'โลกมีชีวิต: ค่าถูกตรวจและจำกัด');
  ok(w.dv && w.dv.length === 2 && w.dv[0].ty === 'person' && w.dv[0].y === 500 && w.dv[0].en === 'merge' && w.dv[1].ty === 'me', 'ผู้มาจากมิติอื่นถูกตรวจ');
  { const P6 = { tl: [{ n: 'ตาทิพย์', r: 'l', p: 300, on: 'kw', kw: 'ไฟ', m: 150, dx: 'cursed', aw: 20, ev: 1 }, { n: 'สอง', on: 'zz' }, { n: 'สาม' }, { n: '' }], sy: { on: 1, n: 'ระบบ', ps: 'evil', an: 2, tw: 'host', q: [{ t: 'ก', k: 'kw', kw: 'x', dl: 99, pn: 'zap' }, { t: 'ข' }, { t: 'ค' }], sh: [{ n: 'ยา', c: 99 }], ln: { hi: 'สวัสดี' } }, ai: { on: 1, n: 'ปู่', pri: 'chaos', en: 'body', al: 1, tr: 500, ln: { ok: 'ดี' } } };
    let q = await call('pvnew', P('pvfre6', { n: 'โลกพลังฟรี', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p6: P6 } })); ok(q.j && q.j.ok, 'สร้างโลกพลัง (ฟรี) ได้');
    q = await call('pvget', P('pvbbb2', { c: q.j && q.j.c })); let p = ((q.j && q.j.P && q.j.P.x) || {}).p6 || {};
    ok(p.tl && p.tl.length === 2 && p.tl[0].on === 'any' && p.tl[0].kw === '' && p.tl[0].m === 0 && p.tl[0].dx === 'none' && p.tl[0].aw === 0 && p.tl[0].p === 100 && p.tl[1].on === 'any', 'พรสวรรค์ฟรี: ตัดลูกเล่น VIP');
    ok(p.sy && p.sy.an === 1 && p.sy.tw === 'none' && p.sy.sh.length === 0 && p.sy.q.length === 2 && p.sy.q[0].dl === 10 && p.sy.q[0].k === 'any' && !p.sy.ln.hi && p.ai.en === 'open' && !p.ai.al && p.ai.tr === 100, 'ระบบ/AI ฟรี: ตัดลูกเล่น VIP');
    q = await call('pvnew', P('pvvip6', { key: 'admk', n: 'โลกพลังวีไอพี', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p6: P6 } })); ok(q.j && q.j.ok, 'สร้างโลกพลัง (VIP) ได้');
    q = await call('pvget', P('pvbbb2', { c: q.j && q.j.c })); p = ((q.j && q.j.P && q.j.P.x) || {}).p6 || {};
    ok(p.tl.length === 3 && p.tl[0].on === 'kw' && p.tl[0].kw === 'ไฟ' && p.tl[0].m === 150 && p.tl[0].dx === 'cursed' && p.tl[0].aw === 20 && p.tl[0].ev === 1 && p.sy.an === 2 && p.sy.tw === 'host' && p.sy.sh[0].c === 20 && p.sy.ln.hi === 'สวัสดี' && p.ai.en === 'body' && p.ai.al === 1, 'VIP: ลูกเล่นครบ');
  }
  { const P7 = { fam: [{ n: 'หลง', cu: 'curse', hb: 'zz' }, { n: 'ไป๋' }, { n: 'สาม' }], rel: [{ n: 'เฟิง', ty: 'alien', ag: 999 }], fac: [{ n: 'ก', ty: 'sect', k: 'kind' }, { n: 'ข', ty: 'cult', k: 'cruel' }], dun: [{ n: 'ถ้ำ', fl: 99 }, { n: 'ถ้ำสอง' }], bf: [{ n: 'ร่างหนึ่ง', ag: 30 }], end: [{ n: 'จบ', c: [{ k: 'age', v: 60 }, { k: 'nokill' }, { k: 'hack' }] }], rlg: { on: 1, god: 'จันทรา', hunt: 1 }, nar: { ps: 'poet', ln: ['ก'] }, wq: { on: 1, k: 'nokill' }, rw: { n: 'กระดิ่ง', ic: '🎐' }, ins: 1 };
    let q = await call('pvnew', P('pvfre7', { n: 'โลกลึกฟรี', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p7: P7 } })); ok(q.j && q.j.ok, 'สร้างโลกลึก (ฟรี) ได้'); const c7 = q.j && q.j.c;
    q = await call('pvget', P('pvbbb2', { c: c7 })); let p = ((q.j && q.j.P && q.j.P.x) || {}).p7 || {};
    ok(p.fam.length === 2 && p.fam[0].cu === 'none' && p.fam[0].hb === 'pw' && p.rel[0].ty === 'friend' && p.rel[0].ag === 200 && p.dun.length === 1 && p.dun[0].fl === 8 && p.bf.length === 0 && p.end[0].c.length === 1 && !p.rlg.hunt && p.nar.ln.length === 0 && p.wq.k === 'nokill' && p.ins === 1, 'โลกลึกฟรี: ค่าถูกตรวจ + ตัดลูกเล่น VIP');
    q = await call('pvnew', P('pvvip7', { key: 'admk', n: 'โลกลึกวีไอพี', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p7: P7 } })); q = await call('pvget', P('pvbbb2', { c: q.j && q.j.c })); p = ((q.j && q.j.P && q.j.P.x) || {}).p7 || {};
    ok(p.fam.length === 3 && p.fam[0].cu === 'curse' && p.dun.length === 2 && p.bf.length === 1 && p.end[0].c.length === 2 && p.rlg.hunt === 1 && p.nar.ln[0] === 'ก', 'โลกลึก VIP: ลูกเล่นครบ');
    q = await call('pvw7', P('pvbbb2', { c: c7, o: 'fac', v: { f0: 2, f1: -9, f9: 3 } })); ok(q.j && q.j.ok, 'ส่งคะแนนฝ่ายได้');
    q = await call('pvw7', P('pvbbb2', { c: c7, o: 'fac', v: { f0: 2 } })); ok(q.j && q.j.rate, 'ส่งคะแนนฝ่ายถี่เกินถูกจำกัด');
    q = await call('pvw7', P('pvbbb2', { c: c7, o: 'wk', s: 77, n: 'หลิน' })); ok(q.j && q.j.ok && q.j.r === 1, 'ภารกิจสัปดาห์: ได้อันดับ');
    await call('pvw7', P('pvccc3', { c: c7, o: 'wk', s: 90, n: 'เฟิง' })); q = await call('pvw7', P('pvbbb2', { c: c7, o: 'wk', s: 10, n: 'หลิน' })); ok(q.j && q.j.r === 2, 'คะแนนต่ำกว่าเดิมไม่ทับ + อันดับขยับ');
    q = await call('pvw7', P('pvbbb2', { c: c7, o: 'ins', t: 'ข้าเคยอยู่ที่นี่ www.spam.com', a: 70, n: 'หลิน' })); ok(q.j && q.j.ok, 'ทิ้งจารึกได้');
    q = await call('pvw7', P('pvbbb2', { c: c7, o: 'ins', t: 'อีกอัน' })); ok(q.j && q.j.rate, 'จารึกถี่เกินถูกจำกัด');
    q = await call('pvw7', P('pvbbb2', { c: c7, o: 'state' })); ok(q.j && q.j.ok && q.j.f.f0 === 2 && q.j.f.f1 === -3 && !q.j.f.f9 && q.j.w.length === 2 && q.j.w[0].n === 'เฟิง' && q.j.i.length === 1 && /ลิงก์/.test(q.j.i[0].t), 'สถานะโลก: ฝ่าย/อันดับ/จารึก (ลิงก์ถูกกรอง)');
    q = await call('mkmint', P('pvsvv1', { lid: 'sv1', age: 40, w: 'murim', n: 'หลิน', pv: c7 })); const sv = ((q.j && q.j.got) || []).find(x => x.t === 'sv'); ok(sv && sv.n === 'กระดิ่ง', 'ได้ของที่ระลึกจากโลกเข้ากระเป๋าตลาด');
    q = await call('mkmint', P('pvsvv1', { lid: 'sv2', age: 40, w: 'murim', n: 'หลิน', pv: c7 })); ok(!((q.j && q.j.got) || []).some(x => x.t === 'sv'), 'ของที่ระลึกได้ครั้งเดียวต่อคน');
  }
  { const P8 = { law: [{ n: 'ฟื้นได้', on: 'death', rv: 9, e: { hp: 500, life: 30 } }, { n: 'สอง', on: 'zz' }, { n: 'สาม' }], race: [{ n: 'จันทร์', life: 3000 }], era: [{ n: 'ยุคหนึ่ง' }], gq: { n: 'ผนึก', goal: 99999, k: 'kind' }, eco: [{ n: 'กวาง', kw: 'ล่า' }], lang: [{ w: 'วะเซ', m: 'ตำลึง' }, { w: '' }], pro: { x: 'คำทำนาย', c: [{ k: 'race', v: 2 }, { k: 'nokill' }, { k: 'realm' }] }, sis: [{ c: 'abc123' }], god: 1, lt: 1, tm: { rate: 500 } };
    let q = await call('pvnew', P('pvfre8', { n: 'โลกกฎฟรี', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p8: P8 } })); ok(q.j && q.j.ok, 'สร้างโลกกฎ (ฟรี) ได้'); const c8 = q.j && q.j.c;
    q = await call('pvget', P('pvbbb2', { c: c8 })); let p = ((q.j && q.j.P && q.j.P.x) || {}).p8 || {};
    ok(p.law.length === 2 && p.law[0].rv === 1 && p.law[0].e.hp === 99 && p.law[1].on === 'year' && p.race[0].life === 200 && p.era.length === 0 && p.gq.goal === 500 && p.lang.length === 1 && p.pro.c.length === 2 && p.sis.length === 0 && !p.god && p.lt === 1 && p.tm.rate === 100, 'โลกกฎฟรี: ค่าถูกตรวจ + ตัดลูกเล่น VIP');
    q = await call('pvnew', P('pvvip8', { key: 'admk', n: 'โลกกฎวีไอพี', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p8: P8 } })); const c9 = q.j && q.j.c; q = await call('pvget', P('pvbbb2', { c: c9 })); p = ((q.j && q.j.P && q.j.P.x) || {}).p8 || {};
    ok(p.law[0].rv === 9 && p.race[0].life === 3000 && p.era.length === 1 && p.gq.goal === 99999 && p.pro.c.length === 3 && p.sis.length === 1 && p.god === 1, 'โลกกฎ VIP: ลูกเล่นครบ');
    q = await call('pvw8', P('pvbbb2', { c: c8, o: 'die', a: 47, g: 9, e: { e0: 3, e9: 2 }, dc: 'ตกเขา', pro: 1, n: 'หลิน' })); ok(q.j && q.j.ok, 'ส่งผลตอนตายได้');
    q = await call('pvw8', P('pvbbb2', { c: c8, o: 'die', a: 47 })); ok(q.j && q.j.rate, 'ส่งผลตอนตายถี่เกินถูกจำกัด');
    q = await call('pvw8', P('pvbbb2', { c: c8, o: 'state' })); ok(q.j && q.j.ok && q.j.gq === 5 && q.j.eco.e0 === 3 && !q.j.eco.e9 && q.j.p.length === 1 && q.j.wk === 0 && !q.j.mine && !Object.keys(q.j.st).length, 'สถานะโลก: ภารกิจร่วม/นิเวศ/ผู้ถูกเลือก (คนอื่นไม่เห็นสถิติ)');
    q = await call('pvw8', P('pvfre8', { c: c8, o: 'state' })); ok(q.j && q.j.mine && q.j.st.da4 === 1 && q.j.st['dc:ตกเขา'] === 1, 'เจ้าของโลกเห็นสถิติการตาย');
    q = await call('pvw8', P('pvfre8', { c: c8, o: 'god', t: 'ฟ้าผ่า', k: 'curse' })); ok(q.j && !q.j.ok, 'โลกฟรีส่งปาฏิหาริย์ไม่ได้');
    q = await call('pvw8', P('pvbbb2', { c: c9, o: 'god', t: 'ฟ้าผ่า', k: 'curse' })); ok(q.j && !q.j.ok, 'คนอื่นส่งปาฏิหาริย์ในโลกที่ไม่ใช่ของตัวเองไม่ได้');
    for (let i = 0; i < 5; i++) q = await call('pvw8', P('pvvip8', { c: c9, o: 'god', t: 'ฝนทอง ' + i, k: 'bless' })); ok(q.j && q.j.ok, 'เจ้าของโลก VIP ส่งปาฏิหาริย์ได้');
    q = await call('pvw8', P('pvvip8', { c: c9, o: 'god', t: 'ครั้งที่หก' })); ok(q.j && q.j.day, 'ปาฏิหาริย์จำกัดวันละ 5');
    q = await call('pvw8', P('pvbbb2', { c: c9, o: 'state' })); ok(q.j && q.j.g.length === 5 && q.j.g[0].k === 'bless', 'ผู้เล่นเห็นปาฏิหาริย์');
  }
  { const nd = k => ({ id: 'n' + k, t: 'เหตุ ' + k, x: 'x', ag: [5, 50], p: 10, o: [{ t: 'ก', to: 'n' + (k + 1), w: [0, 2], e: [{ k: 'hp', f: '-hp/2' }, { k: 'int', f: 'eval(1)' }, { k: 'v:v0', f: 'age*2' }] }] });
    const P9 = { vars: [...Array(9)].map((_, i) => ({ id: 'v' + i, n: 'ค่า' + i, ty: 'stat', mx: 100 })).concat([{ id: 'BAD', n: 'x' }]), nodes: [...Array(9)].map((_, i) => nd(i + 1)), rules: [{ n: 'r', c: { op: 'or', it: [{ k: 'v:v0', c: '>=', v: 5 }, { k: 'age', c: '>', v: 1 }, { k: 'tal', c: '==', v: 'ตาทิพย์' }, { k: 'x', c: '<', v: 1 }] }, e: [{ k: 'pw', f: 'min(10,age)' }] }], gen: { on: 1, car: 300 }, role: { p8: 'ฟ้า', zz: 'x' }, cr: [{ n: 'กฎ', by: 'ใคร' }] };
    let q = await call('pvnew', P('pvown9', { n: 'โลกขั้นสูง', d: 'x', b: 'murim', f: ['fq_guild'], r: [], un: 'เจ้าของ', x: { p9: P9, p8: { law: [{ n: 'กฎเดิม' }] } } })); ok(q.j && q.j.ok, 'สร้างโลกขั้นสูง (ฟรี) ได้'); const c9 = q.j && q.j.c;
    q = await call('pvget', P('pvbbb2', { c: c9 })); let p = ((q.j && q.j.P && q.j.P.x) || {}).p9 || {};
    ok(p.vars.length === 4 && p.nodes.length === 6 && p.rules[0].c.it.length === 3 && p.rules[0].c.op === 'or' && p.nodes[0].o[0].e.length === 3 && p.gen.car === 100 && !p.role.zz && p.role.p8 === 'ฟ้า' && p.cr.length === 1, 'โลกขั้นสูงฟรี: จำกัดจำนวน + ตรวจค่า');
    ok(p.nodes[0].o[0].e.some(e => e.f === 'eval(1)') && !p.nodes[0].o[0].e.some(e => /[;{}]/.test(e.f)), 'สูตรเก็บแค่ตัวอักษรที่อนุญาต (ตัวประเมินฝั่งเครื่องไม่รู้จัก eval จึงได้ 0)');
    q = await call('pvinv', P('pvown9', { c: c9 })); const tk = q.j && q.j.tk; await call('pvjoin', P('pvco1x', { tk, un: 'ฝน' })); { const t2 = (await call('pvinv', P('pvown9', { c: c9 }))).j.tk; await call('pvjoin', P('pvco2x', { tk: t2, un: 'ฟ้า' })) }
    q = await call('pvnew', P('pvco1x', { c: c9, n: 'โลกขั้นสูง', d: 'x', b: 'murim', f: ['fq_guild'], r: [], un: 'ฝน', x: { p9: Object.assign({}, P9, { role: {} }), p8: { law: [{ n: 'ฝนแก้' }] } } })); ok(q.j && q.j.ok, 'ผู้ร่วมสร้างบันทึกได้');
    q = await call('pvget', P('pvbbb2', { c: c9 })); let X = (q.j && q.j.P && q.j.P.x) || {};
    ok(X.p8.law[0].n === 'กฎเดิม' && X.p9.role.p8 === 'ฟ้า', 'ส่วนที่มอบให้คนอื่นดูแล: ผู้ร่วมสร้างคนอื่นแก้ไม่ได้ และแก้บทบาทเองไม่ได้');
    await new Promise(r => setTimeout(r, 10)); q = await call('pvnew', P('pvco2x', { c: c9, n: 'โลกขั้นสูง', d: 'x', b: 'murim', f: ['fq_guild'], r: [], un: 'ฟ้า', x: { p9: P9, p8: { law: [{ n: 'ฟ้าแก้' }] } } }));
    q = await call('pvget', P('pvown9', { c: c9 })); X = (q.j && q.j.P && q.j.P.x) || {}; const hi = (q.j && q.j.P && q.j.P.hist) || []; { const q2 = await call('pvget', P('pvbbb2', { c: c9 })); ok(!(q2.j && q2.j.P && q2.j.P.hist), 'คนนอกไม่เห็นประวัติการแก้') }
    ok(X.p8.law[0].n === 'ฟ้าแก้', 'ผู้ดูแลส่วนนั้นแก้ได้'); ok(hi.length >= 3 && hi[0].by === 'ฟ้า' && hi[0].k.includes('p8'), 'ประวัติการแก้บอกว่าใครแก้ส่วนไหน');
    q = await call('pvlib', P('pvown9', { o: 'put', ty: 'node', n: 'บ่อน้ำ', by: 'เจ้าของ', d: { id: 'n1', t: '<b>บ่อ</b>', o: [] } })); ok(q.j && q.j.ok, 'แชร์ชิ้นส่วนเข้าคลังได้');
    q = await call('pvlib', P('pvown9', { o: 'put', ty: 'node', n: 'อีก', d: { t: 'x' } })); ok(q.j && q.j.rate, 'แชร์ถี่เกินถูกจำกัด');
    q = await call('pvlib', P('pvown9', { o: 'put', ty: 'hack', n: 'x', d: {} })); ok(q.j && !q.j.ok, 'ประเภทแปลกถูกปฏิเสธ');
    q = await call('pvlib', P('pvbbb2', { o: 'ls', ty: 'node' })); ok(q.j && q.j.ok && q.j.L.length === 1 && q.j.L[0].by === 'เจ้าของ' && !/<b>/.test(q.j.L[0].d.t), 'ดูคลังได้ + ข้อความถูกกรอง');
  }
  { const W = (n, x) => ({ n, d: 'x', b: 'murim', f: ['fq_guild'], r: [], un: 'นักเขียน', x: x || {} });
    let q = await call('pvnew', P('pvwri1', W('โลกแรก', { p10: { mu: 'sad', duo: 1, chm: 1, zz: 9 } }))); ok(q.j && q.j.ok, 'สร้างโลกพร้อมตั้งค่าเพลง/ประกวด'); const ca = q.j && q.j.c;
    q = await call('pvget', P('pvfan1', { c: ca })); const uh = q.j && q.j.P && q.j.P.uh; ok(q.j.P.x.p10.mu === 'sad' && q.j.P.x.p10.chm === 1 && !('zz' in q.j.P.x.p10) && uh, 'ค่า p10 ถูกตรวจ');
    q = await call('pvfol', P('pvfan1', { uh, on: 1 })); ok(q.j && q.j.ok && q.j.n === 1 && q.j.me === 1, 'ติดตามผู้สร้างได้');
    q = await call('pvfol', P('pvwri1', { uh, on: 1 })); ok(q.j && !q.j.ok, 'ติดตามตัวเองไม่ได้');
    q = await call('pvfol', P('pvfan1', { uh, o: 'st' })); ok(q.j && q.j.n === 1 && q.j.me === 1 && !q.j.self, 'ดูสถานะติดตาม');
    await new Promise(r => setTimeout(r, 5)); await call('pvnew', P('pvwri2x', W('ไม่เกี่ยว'))); 
    srv.store.delete('pvrl:pvwri1');
    q = await call('pvnew', P('pvwri1', W('โลกที่สอง', { p10: { chm: 1 } }))); const cb = q.j && q.j.c;
    q = await call('pvnt', P('pvfan1', {})); ok(q.j && q.j.ok && q.j.L.length === 1 && q.j.L[0].n === 'โลกที่สอง', 'ผู้ติดตามได้แจ้งเตือนโลกใหม่');
    q = await call('pvnt', P('pvfan1', { clr: 1 })); q = await call('pvnt', P('pvfan1', {})); ok(q.j && q.j.L.length === 0, 'ล้างแจ้งเตือนได้');
    q = await call('pvch', P('pvfan1', { o: 'vote', c: ca })); ok(q.j && q.j.ok, 'โหวตประกวดได้');
    q = await call('pvch', P('pvfan1', { o: 'vote', c: ca })); ok(q.j && q.j.dup, 'โหวตซ้ำไม่ได้');
    q = await call('pvch', P('pvwri1', { o: 'vote', c: ca })); ok(q.j && q.j.own, 'โหวตโลกตัวเองไม่ได้');
    q = await call('pvch', P('pvfan1', { o: 'st' })); ok(q.j && q.j.ok && q.j.th && q.j.top.length >= 1 && q.j.top[0].c === ca && q.j.top[0].v === 1 && q.j.mv.includes(ca), 'ตารางประกวด + ธีมเดือนนี้');
    srv.store.delete('pvrl:pvwri1'); q = await call('pvnew', P('pvwri1', Object.assign(W('โลกแรก แก้แล้ว'), { c: ca })));
    q = await call('pvver', P('pvwri1', { c: ca, o: 'ls' })); ok(q.j && q.j.ok && q.j.L.length === 1 && q.j.L[0].n === 'โลกแรก', 'เก็บเวอร์ชันก่อนหน้า');
    q = await call('pvver', P('pvwri1', { c: ca, o: 'get', i: 0 })); ok(q.j && q.j.ok && q.j.P.n === 'โลกแรก' && q.j.P.x.p10.mu === 'sad', 'โหลดเวอร์ชันเก่าได้');
    q = await call('pvver', P('pvfan1', { c: ca, o: 'ls' })); ok(q.j && !q.j.ok, 'คนนอกดูเวอร์ชันไม่ได้');
    q = await call('pvduo', P('pvduoa', { o: 'new', n: 'เอ', w: 'โลกแรก' })); const r = q.j && q.j.r; ok(r && r.length === 5, 'สร้างห้องเล่นคู่');
    q = await call('pvduo', P('pvduob', { o: 'join', r, n: 'บี' })); ok(q.j && q.j.ok && q.j.side === 'b' && q.j.pn === 'เอ', 'เข้าห้องเล่นคู่');
    q = await call('pvduo', P('pvduoc', { o: 'join', r, n: 'ซี' })); ok(q.j && q.j.full, 'ห้องเต็มคนที่สามเข้าไม่ได้');
    q = await call('pvduo', P('pvduoa', { o: 'push', r, k: 'bless', t: 'ขอให้รอด', a: 20 })); ok(q.j && q.j.ok, 'ส่งพรข้ามชีวิต');
    q = await call('pvduo', P('pvduoa', { o: 'push', r, k: 'ev', t: 'อีกเรื่อง' })); ok(q.j && q.j.rate, 'ส่งถี่เกินถูกจำกัด');
    q = await call('pvduo', P('pvduob', { o: 'pull', r })); ok(q.j && q.j.ok && q.j.L.length === 1 && q.j.L[0].k === 'bless' && q.j.L[0].a === 20, 'อีกฝั่งได้รับ');
    q = await call('pvduo', P('pvduob', { o: 'pull', r })); ok(q.j && q.j.L.length === 0, 'รับแล้วไม่ซ้ำ');
    q = await call('pvduo', P('pvduoc', { o: 'pull', r })); ok(q.j && !q.j.ok, 'คนนอกห้องอ่านไม่ได้');
  }
  { srv.store.delete('pvrl:pvlore1'); const q0 = await call('pvnew', P('pvlore1', { n: 'โลกมีคำอธิบาย', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { lo: 'ย่อหน้าแรก <b>หนา</b>\nบรรทัดต่อ\n\nย่อหน้าสอง www.spam.com\n\n\n\nย่อหน้าสาม' } }));
    const q1 = await call('pvget', P('pvbbb2', { c: q0.j && q0.j.c })); const lo = (q1.j && q1.j.P && q1.j.P.x && q1.j.P.x.lo) || ''; ok(lo.split('\n\n').length === 3 && !/<b>/.test(lo) && /\[ลิงก์\]/.test(lo) && lo.startsWith('ย่อหน้าแรก'), 'คำอธิบายโลกคงย่อหน้า + กรองแท็ก/ลิงก์'); }
  { let q = await call('pvan', P('pvanx1', { o: 'ev', k: 'bopen' })); ok(q.j && q.j.ok, 'นับเหตุการณ์สถิติได้');
    await call('pvan', P('pvanx1', { o: 'ev', k: 'bopen' })); await call('pvan', P('pvanx2', { o: 'ev', k: 'bopen' })); await call('pvan', P('pvanx2', { o: 'ev', k: 'btab:deep' }));
    q = await call('pvan', P('pvanx1', { o: 'ev', k: 'hack<script>' })); ok(q.j && !q.j.ok, 'เหตุการณ์แปลกถูกปฏิเสธ');
    q = await call('pvan', P('pvanx1', { o: 'st' })); ok(q.j && !q.j.ok, 'คนทั่วไปดูสถิติไม่ได้');
    q = await call('pvan', P('pvanx1', { o: 'st', key: 'admk' })); const td = q.j && q.j.d && Object.values(q.j.d).find(o => o.bopen); ok(q.j && q.j.ok && td && td.bopen === 2 && td['btab:deep'] === 1, 'แอดมินดูสถิติได้ · คนเดียวกันนับครั้งเดียวต่อวัน');
    q = await call('pvnew', P('pvrepw1', { n: 'โลกจารึก', d: 'x', b: 'murim', f: ['fq_guild'], r: [], x: { p7: { ins: 1, fam: [{ n: 'หลง' }] } } })); const cw = q.j && q.j.c;
    await call('pvw7', P('pvrepa1', { c: cw, o: 'ins', t: 'ข้อความแย่ๆ', a: 30, n: 'ก' })); q = await call('pvw7', P('pvrepa1', { c: cw, o: 'state' })); const ii = q.j && q.j.i[0] && q.j.i[0].i; ok(ii, 'จารึกมีรหัสอ้างอิง');
    for (const u of ['pvrepb1', 'pvrepb2']) await call('pvw7', P(u, { c: cw, o: 'rep', i: ii })); q = await call('pvw7', P('pvrepa1', { c: cw, o: 'state' })); ok(q.j.i.length === 1, 'รายงาน 2 คนยังไม่ซ่อน');
    q = await call('pvw7', P('pvrepb3', { c: cw, o: 'rep', i: ii })); ok(q.j && q.j.hid, 'รายงานครบ 3 คนซ่อนอัตโนมัติ'); q = await call('pvw7', P('pvrepa1', { c: cw, o: 'state' })); ok(q.j.i.length === 0, 'จารึกที่ถูกซ่อนไม่แสดงแล้ว');
    q = await call('pvw7', P('pvrepb1', { c: cw, o: 'hide', i: 'abc' })); ok(q.j && !q.j.ok, 'คนทั่วไปกดซ่อนเองไม่ได้');
    q = await call('pvw7', P('pvrepw1', { c: cw, o: 'hide', i: 'abc' })); ok(q.j && q.j.ok, 'เจ้าของโลกซ่อนจารึกในโลกตัวเองได้');
    q = await call('pvlib', P('pvlibz1', { o: 'put', ty: 'law', n: 'กฎแย่', by: 'x', d: { n: 'กฎแย่' } })); q = await call('pvlib', P('pvlibz2', { o: 'ls', ty: 'law' })); const li = q.j.L.find(x => x.n === 'กฎแย่').i;
    q = await call('pvlib', P('pvlibz2', { o: 'hide', ty: 'law', i: li })); ok(q.j && !q.j.ok, 'คนทั่วไปซ่อนคลังไม่ได้');
    q = await call('pvlib', P('pvlibz2', { o: 'hide', ty: 'law', i: li, key: 'admk' })); ok(q.j && q.j.ok, 'แอดมินซ่อนชิ้นส่วนในคลังได้');
    q = await call('pvlib', P('pvlibz2', { o: 'ls', ty: 'law' })); ok(!q.j.L.some(x => x.i === li), 'ชิ้นส่วนที่ซ่อนไม่แสดงในคลัง');
  }
  ok(h.an === 'หมาป่า' && h.hx.length === 1 && h.hx[0].ps === '' && h.hx[0].ol === 'sect', 'ตัวเอกเป็นสัตว์ + ตัวเอกหลายคนถูกตรวจ');
  r = await call('pvw5', P('pvbbb2', { c, o: 'tally', v: { v0_1: 1, v9_0: 1, hack: 1, d0_2: 1, d9_1: 1 } })); ok(r.j && r.j.ok, 'ส่งผลโหวตได้');
  r = await call('pvw5', P('pvbbb2', { c, o: 'tally', v: { v0_1: 1 } })); ok(r.j && r.j.rate, 'โหวตรัวถูกกัน');
  r = await call('pvw5', P('pvbbb2', { c, o: 'rumor', n: 'คนเล่า<b>', a: 44, e: 'ตายในสงคราม' })); ok(r.j && r.j.ok, 'ส่งข่าวลือได้');
  r = await call('pvw5', P('pvccc3', { c, o: 'state' })); ok(r.j && r.j.ok && +r.j.t.v0_1 === 1 && !r.j.t.v9_0 && +r.j.t.d0_2 === 1 && !r.j.t.d9_1 && r.j.r[0].n === 'คนเล่าb' && r.j.r[0].a === 44, 'สภาพโลก: นับโหวตเฉพาะที่ถูกต้อง + ข่าวลือ');
  r = await call('pvw5', P('pvccc3', { c, o: 'rv', t: 'สนุกมาก' })); ok(r.j && r.j.need, 'รีวิวต้องเล่นจบก่อน') }
// ⛩️ แดนเทพ/เซียน/ทะลุฟ้า: อายุเริ่มได้ถึง 10,000 · เพดานอายุโลกต้องมากกว่าอายุเริ่ม
{ r = await call('pvnew', P('pvggg7', { n: 'แดนเทพทดสอบ', d: 'x', b: 'god', f: ['fq_guild'], r: [], x: { sa: 12000, cap: 15000, hr: { n: 'เทพน้อย', gb: 'reborn', sx: 999999 } } }, []));
  ok(r.j && r.j.ok, 'สร้างโลกแดนเทพได้: ' + JSON.stringify(r.j).slice(0, 80)); const c = r.j && r.j.c; r = await call('pvget', P('pvbbb2', { c })); const X = (r.j && r.j.P && r.j.P.x) || {};
  ok(X.sa === 10000 && X.cap === 15000, 'แดนเทพ: อายุเริ่ม ≤10,000 · เพดานอายุ 15,000 ผ่าน (' + X.sa + '/' + X.cap + ')');
  ok(X.hr && X.hr.gb === 'reborn' && X.hr.sx === 100000, 'พระเอกเทพ: กำเนิด + อายุวิญญาณถูกจำกัด') }
// 🏆 ทำเนียบประจำโลก + 👣 ตามรอย (ค่ามากับ det ของชีวิต)
{ const wkNow = Math.floor((Date.now() + 7 * 3600e3 - 4 * 86400e3) / 604800e3);
  const q0 = { id: 'x' };
  const life = (id, lid, wb, wq, age) => call('life', P(id, { n: id, s: 100, age, r: 'x', ver: '23.2', lid, pub: 1, det: JSON.stringify({ st: { pow: 50, fame: 1, money: 10 }, wb, wq }) }));
  await life(A, 'wba1xx', { w: 'mw_tower', v: 4100, t: 'ชั้น 41' }, { wk: wkNow, id: q0.id, v: 5, t: 't', n: 1 }, 40);
  await life(A, 'wba2xx', { w: 'mw_tower', v: 900, t: 'ชั้น 9' }, { wk: wkNow, id: q0.id, v: 3, n: 2 }, 41);
  await life(B, 'wbb1xx', { w: 'mw_tower', v: 8800, t: 'ชั้น 88' }, { wk: wkNow - 5, id: q0.id, v: 999 }, 50);
  await life(B, 'wbb2xx', { w: 'nope', v: 1 }, null, 30);
  let w = (await call('wbd', P(A, { w: 'mw_tower' }))).j;
  ok(w.top && w.top.length === 2 && w.top[0].v === 8800 && w.top[1].v === 4100, 'wb: เก็บชีวิตดีสุดต่อคน เรียงถูก: ' + JSON.stringify(w.top && w.top.map(x => x.v)));
  ok(w.me && w.me.rk === 2 && w.me.t === 'ชั้น 41', 'wb: อันดับของฉันถูก');
  ok((await call('wbd', P(A, { w: 'xx' }))).j.err === 'w', 'wb: โลกที่ไม่มีถูกปฏิเสธ');
  const rT = await call('life', P(B, { n: B, s: 1, age: 20, r: 'x', ver: '23.2', lid: 'trb3xx', pub: 1, det: JSON.stringify({ st: { pow: 5 }, tr: { lid: 'wba1xx' } }) })); if (process.env.DBG) _log(JSON.stringify(rT));
  const rC = await call('trc', P(A, { lid: 'wba1xx' })); if (process.env.DBG) _log(JSON.stringify(rC)); ok(rC.j.n === 1, 'trc: นับคนตามรอย') }
// 👣 ตามรอยแบบนับอันดับ: ตรวจ/จ่ายตั๋ว + ชีวิตที่มีตั๋วขึ้นทำเนียบ
{ const C = 'ccc333', life = (id, lid, o, cu) => call('life', P(id, Object.assign({ n: id, s: 100, age: 40, r: 'x', ver: '23.2', lid, pub: 1, cu: cu ? 1 : 0, det: JSON.stringify(Object.assign({ st: { pow: 50 } }, o || {})) })));
  await life(A, 'srca1xx', {});
  let r = (await call('trpay', P(A, { src: 'srca1xx', op: 'chk' }))).j; ok(r.err === 'own', 'trpay: ชีวิตตัวเองไม่ได้');
  r = (await call('trpay', P(C, { src: 'srca1xx', op: 'chk' }))).j; ok(r.ok && r.lk === 0, 'trpay chk: ผ่าน ตั๋ว 0');
  r = (await call('trpay', P(C, { src: 'srca1xx', op: 'pay', k: 'lk' }))).j; ok(r.err === 'none', 'trpay: ตั๋วไม่พอจ่ายไม่ได้');
  await call('trpay', P(C, { src: 'srca1xx', op: 'chk' }));
  // เติมตั๋วล็อกให้ C ผ่านคำสั่งตรง (fake redis)
  await new Promise(res => { const so = require_net().connect(port, '127.0.0.1', () => { so.write('*3\r\n$3\r\nSET\r\n$10\r\nlkc:ccc333\r\n$1\r\n1\r\n'); setTimeout(() => { so.end(); res() }, 80) }) });
  r = (await call('trpay', P(C, { src: 'srca1xx', op: 'pay', k: 'lk' }))).j; ok(r.ok && r.tok && r.lk === 0, 'trpay: จ่ายตั๋วล็อกได้ token: ' + JSON.stringify(r).slice(0, 80));
  const r2 = (await call('trpay', P(C, { src: 'srca1xx', op: 'chk' }))).j; ok(r2.err === 'day', 'trpay: วันละครั้ง');
  const lr = await life(C, 'trcc1xx', { tr: { lid: 'srca1xx', n: A, tk: r.tok } }, 1); ok(lr.j.ok && !lr.j.skip, 'ชีวิตตามรอยที่มีตั๋ว ขึ้นทำเนียบ (ไม่ skip): ' + JSON.stringify(lr.j));
  const lr2 = await life(C, 'trcc2xx', { tr: { lid: 'srca1xx', n: A, tk: r.tok } }, 0); ok(lr2.j.skip, 'ใช้ตั๋วซ้ำไม่ได้ → ถือเป็นชีวิตสร้างเอง') }
// 🧬 มรดกข้ามผู้เล่น: ฝาก/รับของ · ไม่ได้ของตัวเอง · กันสแปม · ชนิด/โลกผิดถูกปฏิเสธ
{ r = await call('l6put', P('lga111', { k: 'gift', w: 'murim', n: 'หลินเฟิง', it: 'กระบี่หยก', m: 'ใช้มันให้ดีกว่าข้า' })); ok(r.j && r.j.ok, 'ฝากของได้');
  r = await call('l6put', P('lga111', { k: 'gift', w: 'murim', n: 'x' })); ok(r.j && r.j.err === 'rate', 'ฝากซ้ำทันทีไม่ได้');
  r = await call('l6get', P('lga111', { k: 'gift', w: 'murim' })); ok(r.j && r.j.ok && r.j.x === null, 'ไม่ได้ของที่ตัวเองฝาก '+JSON.stringify(r).slice(0,120));
  r = await call('l6get', P('lgb222', { k: 'gift', w: 'murim' })); ok(r.j && r.j.x && r.j.x.it === 'กระบี่หยก' && !('id' in r.j.x), 'คนอื่นได้ของ (ไม่มีรหัสผู้เล่นติดมา)');
  r = await call('l6get', P('lgb222', { k: 'hack', w: 'murim' })); ok(r.j && r.j.err === 'k', 'ชนิดแปลกถูกปฏิเสธ') }
// ⚡ ประกาศิตฟ้า: ระบบตัดสินเองทั้งหมด (ไม่มีคิวรอบอส) · ผิดชัด = ปัดทันทีพร้อมเหตุผล · เร็วเกินจริง = ด่านพิสูจน์ · ตั๋วทองล็อก 24 ชม. · โดนจับระหว่างล็อก = ดึงคืน ยกให้คนถัดไป
{ const raw = (...a) => new Promise(res => { let d = ''; const so = require_net().connect(port, '127.0.0.1', () => so.write('*' + a.length + '\r\n' + a.map(x => { x = String(x); return '$' + Buffer.byteLength(x) + '\r\n' + x + '\r\n' }).join(''))); so.on('data', x => { d += x; setTimeout(() => { so.end(); res(d) }, 40) }) });
  const num = s => +(String(s).match(/^[:$]-?\d+\r\n(-?\d+)?/) || [])[1] || +(String(s).match(/^:(-?\d+)/) || [])[1] || 0;
  const T0 = Date.now() - 3600e3, Ha = 'hqa111', Hb = 'hqb222', Hc = 'hqc333', Hd = 'hqd444';
  await raw('SET', 'hq:s', JSON.stringify({ r: 5, q: 3, g: 'darts', t0: T0, ph: 'on' }));
  const pf = (rv, ext) => Object.assign({ q: 3, ls: T0, a: 20, v: { a: 20, rv } }, ext || {});
  let j = (await call('hq', P(Ha, { o: 'claim', r: 5, n: 'เอ', pf: pf(1) }))).j; ok(j.no && j.why === 'cond' && /เงื่อนไข/.test(j.wt), 'hq: เงื่อนไขไม่ครบ → ปัดทันทีพร้อมเหตุผล ' + JSON.stringify(j).slice(0, 90));
  j = (await call('hq', P(Ha, { o: 'claim', r: 5, n: 'เอ', pf: pf(6) }))).j; ok(j.ok && j.auto && j.st === 'ok', 'hq: แก้แล้วส่งใหม่ได้ · ผ่านตรวจทันที ' + JSON.stringify(j).slice(0, 90));
  let g = (await call('hq', P(Ha, {}))).j; ok(g.ph === 'cd' && g.wn === 'เอ' && g.lk && g.lk.g === 3, 'hq: ผู้พิชิตได้ชื่อทันที ตั๋วทอง 3 ใบล็อกไว้ ' + JSON.stringify({ ph: g.ph, wn: g.wn, lk: g.lk }));
  ok(num(await raw('GET', 'rrg:' + Ha)) === 0, 'hq: ตั๋วทองยังไม่เข้าระหว่างล็อก');
  // ด่านพิสูจน์ (ไม่มีข้อมูลตรวจ)
  j = (await call('hq', P(Hb, { o: 'claim', r: 5, n: 'บี', pf: { q: 3 } }))).j; ok(j.ok && !j.auto && j.tr && j.tr.left === 2, 'hq: ไม่มีข้อมูลตรวจ → ด่านพิสูจน์ ' + JSON.stringify(j).slice(0, 90));
  let s1 = (await call('hq', P(Hb, { o: 'trs' }))).j; ok(s1.ok && s1.k && s1.g, 'hq: เริ่มด่านพิสูจน์ได้');
  j = (await call('hq', P(Hb, { o: 'trd', k: s1.k, sc: 1 }))).j; ok(j.ok && !j.pass && j.left === 1, 'hq: ส่งผลเร็วเกินจริง (<6 วิ) ไม่ผ่าน เหลืออีก 1 ครั้ง ' + JSON.stringify(j));
  s1 = (await call('hq', P(Hb, { o: 'trs' }))).j; await raw('SET', 'hqt:' + Hb, JSON.stringify({ k: s1.k, t: Date.now() - 20e3, r: 5 }));
  j = (await call('hq', P(Hb, { o: 'trd', k: 'ผิด', sc: 1 }))).j; ok(j.err === 'key', 'hq: รหัสด่านผิดใช้ไม่ได้');
  await raw('SET', 'hqt:' + Hb, JSON.stringify({ k: s1.k, t: Date.now() - 20e3, r: 5 }));
  j = (await call('hq', P(Hb, { o: 'trd', k: s1.k, sc: .9 }))).j; ok(j.ok && j.pass && j.st === 'ok', 'hq: ผ่านด่านพิสูจน์ → ได้รางวัลรองทันที ' + JSON.stringify(j));
  ok(num(await raw('GET', 'rrf:' + Hb)) === 2, 'hq: รางวัลรอง ตั๋วธรรมดา 2 ใบ');
  // ประวัติน่าสงสัย → ชิงได้แค่รางวัลรอง
  await raw('LPUSH', 'acsus', JSON.stringify({ fid: Hd, t: Date.now() })); j = (await call('hq', P(Hd, { o: 'claim', r: 5, n: 'ดี', pf: pf(7) }))).j; ok(j.ok && j.nw === 1, 'hq: มีประวัติน่าสงสัย → ได้เฉพาะรางวัลรอง');
  // โดนจับระหว่างล็อก → ดึงคืน ยกให้คนที่ผ่านถัดไป (บี)
  await raw('SADD', 'cheaters', Ha); await raw('DEL', 'hq:lk'); await raw('RPUSH', 'hq:lk', JSON.stringify({ u: Ha, n: 'เอ', g: 3, t: 1, r: 5, ct: 0 }));
  g = (await call('hq', P(Hb, {}))).j; ok(g.wn === 'บี' && g.lk && g.lk.g === 3, 'hq: ดึงตั๋วคืนจากคนโกง ยกตำแหน่งให้คนถัดไป ' + JSON.stringify({ wn: g.wn, lk: g.lk }));
  ok(num(await raw('GET', 'rrg:' + Ha)) === 0, 'hq: คนโกงไม่ได้ตั๋วทอง');
  g = (await call('hq', P(Ha, {}))).j; ok(g.my === 'no' && /ล็อก/.test(g.myw), 'hq: คนโกงเห็นเหตุผลที่ไม่ผ่าน ' + g.myw);
  // ครบ 24 ชม. ไม่มีอะไร → ปลดเอง
  const lk = (await raw('LRANGE', 'hq:lk', 0, -1)); await raw('DEL', 'hq:lk'); await raw('RPUSH', 'hq:lk', JSON.stringify({ u: Hb, n: 'บี', g: 3, t: 1, r: 5, ct: 0 }));
  await call('hq', P(Hc, {})); ok(num(await raw('GET', 'rrg:' + Hb)) === 3, 'hq: ครบเวลาล็อก ปลดตั๋วทองให้เอง (ไม่ต้องรอบอส)');
  g = (await call('hq', P(Hc, { key: 'admk' }))).j; ok(Array.isArray(g.lg) && g.lg.some(x => /ปลดตั๋ว/.test(x.x)) && g.lg.some(x => /ดึงตั๋วคืน/.test(x.x)), 'hq: บอสเห็นสรุปที่ระบบตัดสินไป');
  j = (await call('hq', P(Hc, { o: 'judge', u: Ha, ok: 1, key: 'admk' }))).j; ok(j.ok && j.r !== 'none' && j.r !== 'done', 'hq: บอสกลับคำตัดสินได้ ' + JSON.stringify(j)) }
{ // 📊 cv · 🗳️ wv · 🪦 dm (crowd/dmsg)
  const D = 'ddd444', o = ['ช่วย', 'หนี', 'รอ'];
  let r = (await call('cv', P(A, { t: 'เจอโจรกลางทาง', o, p: 0 }))).j; ok(Array.isArray(r.c) && r.c[0] === 1 && r.c[1] === 0, 'cv: นับยอดตัวเลือก ' + JSON.stringify(r));
  r = (await call('cv', P(B, { t: 'เจอโจรกลางทาง', o: ['หนี', 'ช่วย', 'รอ'], p: 1 }))).j; ok(r.c[0] === 0 && r.c[1] === 2, 'cv: ลำดับตัวเลือกสลับก็นับถูก (ผูกกับชื่อตัวเลือก)');
  ok((await call('cv', P(A, { t: 'x', o: ['a'], p: 0 }))).j.err === 'bad', 'cv: ตัวเลือกเดียวไม่นับ');
  { const rb = (await call('bug', P(A, { n: 'ทดสอบ', k: 'bug', x: 'ตัวเลือกค้างตอนทะลวง', v: '1', g: ['murim', 'hell', 'xxx', 'murim', 'sky', 'fog'] }))).j; ok(rb.ok, 'bug: ส่งพร้อมแท็กได้');
    const lb = (await call('bugs', P(A, {}))).j; const it = (lb.m || []).find(m => m.i === rb.i); ok(it && JSON.stringify(it.g) === JSON.stringify(['murim', 'hell', 'sky']), 'bug: แท็กกรองเฉพาะที่มีจริง ไม่ซ้ำ ไม่เกิน 3 ' + JSON.stringify(it && it.g)) }
  { const td = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
    r = (await call('coh', P(A, { d: td, s: ['v', 'ui', 'go', 'xx', 'ui'], r: 'nu1' }))).j; ok(r.ok, 'coh: รวบหลายขั้นในคำขอเดียว');
    r = (await call('coh', P(B, { d: td, s: 'v' }))).j; ok(r.ok, 'coh: ขั้นเดียวแบบเดิมยังใช้ได้');
    ok((await call('coh', P(A, { d: td, s: ['zz'] }))).j.ok === 0, 'coh: ขั้นที่ไม่รู้จักถูกปฏิเสธ');
    ok((await call('coh', P(A, { d: '2001-01-01', s: ['v'] }))).j.ok === 0, 'coh: วันเก่าเกิน 20 วันถูกปฏิเสธ'); }
  r = (await call('cv', P(A, { t: 'เจอโจรกลางทาง', o: ['หนี', 'ช่วย', 'รอ'], p: 0, peek: 1 }))).j; ok(Array.isArray(r.c) && r.c[0] === 0 && r.c[1] === 2, 'cv peek: อ่านยอดได้ ' + JSON.stringify(r));
  r = (await call('cv', P(A, { t: 'เจอโจรกลางทาง', o: ['หนี', 'ช่วย', 'รอ'], p: 0, peek: 1 }))).j; ok(r.c[1] === 2 && r.c[0] === 0, 'cv peek: ไม่นับเสียงเพิ่ม');
  r = (await call('wv', P(A, { op: 'vote', w: 'murim', o: 1 }))).j; ok(r.w && r.w.murim.now[1] === 1 && r.mine === 1, 'wv: โหวตได้ ' + JSON.stringify(r.w && r.w.murim));
  r = (await call('wv', P(A, { op: 'vote', w: 'murim', o: 0 }))).j; ok(r.w.murim.now[0] === 0 && r.w.murim.now[1] === 1 && r.mine === 1, 'wv: โหวตซ้ำไม่นับ/เปลี่ยนไม่ได้');
  r = (await call('wv', P(B, { op: 'get', w: 'murim' }))).j; ok(r.mine === null && r.wk && r.pw && r.wk !== r.pw, 'wv get: ยังไม่โหวต + มีสัปดาห์นี้/ก่อน');
  ok((await call('wv', P(A, { op: 'vote', w: 'nope', o: 0 }))).j.err === 'w', 'wv: โลกที่ไม่มีถูกปฏิเสธ');
  r = (await call('dm', P(A, { op: 'post', t: 'เจอโจรกลางทาง', tp: 0, a: 17, b: -1 }))).j; ok(r.ok && r.m, 'dm: ทิ้งข้อความได้');
  ok((await call('dm', P(A, { op: 'post', t: 'เจอโจรกลางทาง', tp: 1, a: 2 }))).j.err === 'dup', 'dm: เรื่องเดียวกันทิ้งได้ครั้งเดียว');
  ok((await call('dm', P(A, { op: 'post', t: 'อีกเรื่อง', tp: 99, a: 2 }))).j.err === 'bad', 'dm: แม่แบบนอกช่วงถูกปฏิเสธ');
  ok((await call('dm', P(A, { op: 'post', t: 'อีกเรื่อง', tp: 1, a: 500 }))).j.err === 'bad', 'dm: คำนอกช่วงถูกปฏิเสธ');
  const mid = r.m; ok((await call('dm', P(A, { op: 'vote', m: mid, v: 1 }))).j.err === 'own', 'dm: โหวตข้อความตัวเองไม่ได้');
  r = (await call('dm', P(B, { op: 'vote', m: mid, v: 1 }))).j; ok(r.ok && r.u === 1, 'dm: โหวตได้');
  ok((await call('dm', P(B, { op: 'vote', m: mid, v: -1 }))).j.err === 'dup', 'dm: โหวตซ้ำไม่ได้');
  const ix = (await call('dm', P(B, { op: 'idx' }))).j; const hs = x => { let h = 5381; for (let i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) >>> 0; return h.toString(36) };
  const e = ix.m && ix.m[hs('เจอโจรกลางทาง')]; if (!e) _log(JSON.stringify(ix).slice(0, 300)); ok(e && e[0] === mid && e[1] === 0 && e[2] === 17 && e[4] === 1, 'dm idx: ดัชนีมีข้อความเด่น ' + JSON.stringify(e));
  for (let i = 0; i < 5; i++) await call('dm', P(D, { op: 'post', t: 'เรื่องที่ ' + 'กขคงจฉ'[i], tp: 2, a: 3 }));
  ok((await call('dm', P(D, { op: 'post', t: 'เรื่องที่ ช', tp: 2, a: 3 }))).j.err === 'day', 'dm: วันละ 5 ข้อความ');
  const lh = await call('life', P(D, { n: D, s: 100, age: 40, r: 'x', ver: '23.2', lid: 'hcd1xx', pub: 1, det: JSON.stringify({ st: { pow: 50 }, hc: ['half', 'debt', 'zzz'] }) })); ok(lh.j && !lh.j.err, 'hc: ชีวิตที่มีชะตาบังคับส่งได้ ' + JSON.stringify(lh.j).slice(0, 80));
}
// 📜 ภารกิจโฉมใหม่: ต่อเนื่อง (พลาดได้ 1 วัน/สัปดาห์) · ทั้งเว็บ · กลุ่ม · เส้นเรื่อง · ของแต่งฉาก
{ const raw = (...a) => new Promise(res => { let d = ''; const so = require_net().connect(port, '127.0.0.1', () => so.write('*' + a.length + '\r\n' + a.map(x => { x = String(x); return '$' + Buffer.byteLength(x) + '\r\n' + x + '\r\n' }).join(''))); so.on('data', x => { d += x; setTimeout(() => { so.end(); res(d) }, 40) }) });
  const U = 'aqx111', V = 'aqy222', day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10), dAgo = n => new Date(Date.parse(day + 'T00:00:00Z') - n * 864e5).toISOString().slice(0, 10);
  let x = (await call('aq', P(U, { o: 'x2' }))).j; ok(x.ok && x.cg && x.cg.goal >= 300 && x.stk && x.stk.n === 0 && x.cat && x.cat.fl_gold, 'aq x2: ข้อมูลหน้าใหม่ ' + JSON.stringify(x).slice(0, 100));
  // ต่อเนื่อง: เมื่อวานทำ → วันนี้ +1 · เว้นไป 1 วัน → ใช้สิทธิ์ข้าม · เว้น 2 วันในสัปดาห์เดียวกัน → เริ่มใหม่
  await raw('SET', 'aqk2:' + U, JSON.stringify({ d: dAgo(1), n: 6, b: 6 })); await raw('SET', 'aqn:' + U + ':' + day, 3);
  let j = (await call('aq', P(U, { o: 'all', k: 'd', p: day }))).j; ok(j.ok && j.stk && j.stk.n === 7 && /f2/.test(j.stk.rw), 'aq: ต่อเนื่องครบ 7 วันได้ตั๋ว 2 ' + JSON.stringify(j.stk));
  await raw('SET', 'aqk2:' + V, JSON.stringify({ d: dAgo(2), n: 3, b: 3 })); await raw('SET', 'aqn:' + V + ':' + day, 3);
  j = (await call('aq', P(V, { o: 'all', k: 'd', p: day }))).j; ok(j.stk && j.stk.n === 4 && j.stk.used === 1, 'aq: พลาด 1 วันใช้สิทธิ์ข้าม ไม่เสียสถิติ ' + JSON.stringify(j.stk));
  // ของแต่งฉาก: ตั๋วไม่พอ / พอ / ซ้ำ
  j = (await call('aq', P(U, { o: 'pxb', it: 'fl_gold' }))).j; ok(j.err === 'few' || (j.ok && j.it), 'aq pxb: ตั๋วไม่พอแลกไม่ได้ ' + JSON.stringify(j));
  await raw('SET', 'rrf:' + U, 10); j = (await call('aq', P(U, { o: 'pxb', it: 'fl_gold' }))).j; ok(j.ok && j.f === 6, 'aq pxb: แลกได้ หักตั๋ว 4 ' + JSON.stringify(j));
  j = (await call('aq', P(U, { o: 'pxb', it: 'fl_gold' }))).j; ok(j.dup, 'aq pxb: แลกซ้ำไม่ได้');
  j = (await call('aq', P(U, { o: 'pxb', it: 'fl_red' }))).j; ok(j.err === 'arg', 'aq pxb: ของจากเส้นเรื่องซื้อไม่ได้');
  // เส้นเรื่อง: ได้ของแต่งฉากครั้งแรก · สัปดาห์เดียวกันซ้ำไม่ได้
  j = (await call('aq', P(U, { o: 'stc', c: 'blood' }))).j; ok(j.ok && j.it === 'fl_red', 'aq stc: จบเส้นเรื่องได้ของแต่งฉาก');
  j = (await call('aq', P(U, { o: 'stc', c: 'blood' }))).j; ok(j.dup, 'aq stc: เรื่องเดิมสัปดาห์เดียวกันไม่ได้ซ้ำ');
  // ทั้งเว็บ: ยังไม่ครบ / ต้องร่วมก่อน / ครบแล้วรับได้ครั้งเดียว
  j = (await call('aq', P(U, { o: 'cgc' }))).j; ok(j.err === 'notyet', 'aq cgc: ยังไม่ครบเป้า');
  const W0 = (await call('aq', P(U, { o: 'x2' }))).j.w; await raw('SET', 'cg:' + W0, 99999);
  j = (await call('aq', P(U, { o: 'cgc' }))).j; ok(j.err === 'none', 'aq cgc: ต้องจบชีวิตสัปดาห์นี้ก่อน');
  await call('life', P(U, { n: U, s: 1, age: 20, r: 'x', ver: '23.2', lid: 'cgl1xx' }));
  j = (await call('aq', P(U, { o: 'cgc' }))).j; ok(j.ok && j.f === 2, 'aq cgc: ร่วมแล้วรับได้ ' + JSON.stringify(j));
  j = (await call('aq', P(U, { o: 'cgc' }))).j; ok(j.dup, 'aq cgc: รับซ้ำไม่ได้');
  // กลุ่ม: ไม่มีกลุ่ม → none · มีกลุ่มแต่ยังไม่ครบ → notyet
  j = (await call('aq', P(V, { o: 'gqc' }))).j; ok(j.err === 'none', 'aq gqc: ไม่มีกลุ่ม');
  await raw('SET', 'gdu:' + V, 'g1'); await raw('HSET', 'gdm:g1', V, '{}'); await call('life', P(V, { n: V, s: 1, age: 20, r: 'x', ver: '23.2', lid: 'gql1xx' }));
  x = (await call('aq', P(V, { o: 'x2' }))).j; ok(x.gq && x.gq.me === 1 && x.gq.goal === 10, 'aq x2: นับชีวิตเข้ากลุ่ม ' + JSON.stringify(x.gq));
  j = (await call('aq', P(V, { o: 'gqc' }))).j; ok(j.err === 'notyet', 'aq gqc: ยังไม่ครบเป้ากลุ่ม') }
// 🏆 ชีวิตที่ตายแล้วต้องขึ้นทำเนียบประจำโลกเสมอ แม้ค่าจัดอันดับเป็น 0 (จิตยังไม่ตื่น · ขุมนรกชั้น 0 · เงินเป็นศูนย์ ฯลฯ)
{ const W0 = 'wb0aa1bb2cc3';
  for (const [w, lid] of [['soul', 'wb0soul1'], ['hell', 'wb0hell1'], ['mw_normal', 'wb0mwn01']]) {
    const lr = await call('life', P(W0, { n: 'ศูนย์', s: 900, age: 30, r: 'x', ver: '24.5', lid, pub: 1, ch: w === 'soul' ? 'soul' : w === 'hell' ? 'hell' : 'mw_normal', det: JSON.stringify({ st: { pow: 5 }, wb: { w, v: 0, t: 'ศูนย์', d: '' } }) }));
    ok(lr.j && lr.j.ok && !lr.j.skip, 'ชีวิต ' + w + ' ส่งได้: ' + JSON.stringify(lr.j).slice(0, 80));
    const bd = await call('wbd', { id: W0, w }); ok(bd.j && bd.j.top && bd.j.top.some(x => x.lid === lid), 'ชีวิตค่า 0 ต้องขึ้นทำเนียบโลก ' + w + ': ' + JSON.stringify(bd.j).slice(0, 120)) }
  // 🕯️ ชีวิตล่าสุด: ชีวิตที่แย่กว่าชีวิตเดิมก็ต้องเห็น (ทำเนียบหลักเก็บแค่ดีสุดต่อคน)
  await call('life', P(W0, { n: 'ศูนย์', s: 900, age: 31, r: 'x', ver: '24.5', lid: 'wb0soul2', pub: 1, ch: 'soul', det: JSON.stringify({ st: { pow: 5 }, wb: { w: 'soul', v: 500, t: 'ดี', d: '' } }) }));
  await call('life', P(W0, { n: 'ศูนย์', s: 900, age: 32, r: 'x', ver: '24.5', lid: 'wb0soul3', pub: 0, c: 'ตกเขา', ch: 'soul', det: JSON.stringify({ st: { pow: 5 }, wb: { w: 'soul', v: 1, t: 'แย่', d: '' } }) }));
  let rr = await call('wbd', { id: W0, w: 'soul', p: 'r' }); const L0 = (rr.j && rr.j.list) || [];
  ok(L0.length === 3 && L0[0].t === 'แย่' && L0[0].me === 1 && L0[0].c === 'ตกเขา', 'wbd p=r: ชีวิตล่าสุดครบทุกชีวิต เรียงใหม่สุดก่อน: ' + JSON.stringify(rr.j).slice(0, 160));
  rr = await call('wbd', { id: 'zz0aa1bb2cc3', w: 'soul', p: 'r' }); ok(rr.j.list[0].lid === '' && rr.j.list[1].lid === 'wb0soul2', 'wbd p=r: ชีวิตส่วนตัวคนอื่นกดดูไม่ได้');
  rr = await call('wbd', { id: W0, w: 'hell', p: 'me' }); ok(rr.j.list.length === 1 && rr.j.list[0].lid === 'wb0hell1', 'wbd p=me: กรองเฉพาะโลกนี้');
  rr = await call('wbd', { id: 'zz0aa1bb2cc3', w: 'soul', p: 'me' }); ok(rr.j.list.length === 0, 'wbd p=me: คนที่ยังไม่มีชีวิต = ว่าง') }
{ // 💠 หยก → 🔒 ตั๋วล็อกชะตา (redis ปลอมไม่มี EVAL จริง → เช็คแค่ได้ตั๋วเข้ากระเป๋าถูกที่ · ยอดหยกตรวจในของจริง)
  let r = (await call('jdbuy', P('jdl555', { k: 'lk1' }))).j; ok(r.ok && r.ty === 'lk' && r.lk === 1, 'jdbuy lk1: ได้ตั๋วล็อก 1 ' + JSON.stringify(r));
  r = (await call('jdbuy', P('jdl666', { k: 'lk10' }))).j; ok(r.ok && r.ty === 'lk' && r.lk === 10, 'jdbuy lk10: ได้ตั๋วล็อก 10 ' + JSON.stringify(r));
  r = (await call('lkget', P('jdl666', {}))).j; ok(r.c === 10, 'lkget เห็นตั๋วที่ซื้อด้วยหยก');
  ok((await call('jdgift', P('jdl777', { k: 'lk1' }))).j.err === 'item', 'jdgift: ตั๋วล็อกให้เป็นของขวัญไม่ได้');
}
{ // 😂 รีแอคชันแชท
  await call('say', P('chx111', { n: 'ทดสอบ', x: 'สวัสดีทุกคน' }));
  let r = (await call('chat', null)).j; const mi = r.m && r.m.length ? r.m[r.m.length - 1].i || r.m[0].i : ''; ok(!!mi, 'chat: มีข้อความให้กด');
  r = (await call('chre', P('chx222', { i: mi, e: '😂' }))).j; ok(r.ok && r.re['😂'] === 1, 'chre: กดได้');
  { const so = require_net().connect(port, '127.0.0.1', () => so.write('*2\r\n$3\r\nDEL\r\n$11\r\nchrl:chx222\r\n')); await new Promise(z => setTimeout(() => { so.end(); z() }, 80)) } // redis ปลอมไม่หมดอายุ → ลบตัวกันกดรัวเอง
  r = (await call('chre', P('chx222', { i: mi, e: '🔥' }))).j; ok(r.ok && !r.re['😂'] && r.re['🔥'] === 1, 'chre: เปลี่ยนอีโมจิ = ย้ายเสียง ' + JSON.stringify(r));
  ok((await call('chre', P('chx333', { i: mi, e: '💩' }))).j.err === 'bad', 'chre: อีโมจินอกรายการไม่รับ');
  r = (await call('chat', null)).j; const m = r.m.find(x => x.i === mi); ok(m && m.re && m.re['🔥'] === 1, 'chat: ส่งยอดรีแอคชันมาด้วย');
}
{ // 🌐 พบผู้เล่นตามโลก: จับคู่โลกเดียวกันก่อน · รอยแยกข้ามโลก · คู่แค้นได้ก่อน · ห้องส่งโลก/ขั้น/ภารกิจร่วม
  const sk = id => id.slice(0, 6) + id.slice(-4), base = { ri: 2, p: 500, age: 30, n: 'ทดสอบ' };
  const Z = 'pvzomb1111', M1 = 'pvmuri1111', M2 = 'pvmuri2222';
  let r = (await call('meet', P(Z, Object.assign({}, base, { wk: 'mw_zombie', rn: 'ผู้รอดชีวิต' })))).j; ok(r && !r.o, 'meet: คนแรกยังไม่เจอใคร');
  r = (await call('meet', P(M1, Object.assign({}, base, { wk: 'murim', rn: 'ขั้นปราณ' })))).j; ok(r.o && r.o.k === sk(Z) && r.o.rift === 1 && r.o.wk === 'mw_zombie' && r.o.rn === 'ผู้รอดชีวิต', 'meet: ต่างโลกอย่างเดียว = รอยแยก + ส่งโลก/ขั้น ' + JSON.stringify(r.o));
  let same = 0; for (let i = 0; i < 12; i++) { r = (await call('meet', P(M2, Object.assign({}, base, { wk: 'murim' })))).j; if (r.o && r.o.k === sk(M1)) same++ } ok(same >= 7, 'meet: โลกเดียวกันได้ก่อน (' + same + '/12)');
  let rv = 0; for (let i = 0; i < 6; i++) { r = (await call('meet', P(M2, Object.assign({}, base, { wk: 'murim', rv: [sk(Z), 'x!@#'] })))).j; if (r.o && r.o.k === sk(Z) && r.o.rv === 1) rv++ } ok(rv === 6, 'meet: คู่แค้นออนไลน์ได้ก่อนเสมอ (' + rv + '/6)');
  ok(!(await call('meet', P('pvbad01111', Object.assign({}, base, { wk: 'BAD wk!' })))).j.err, 'meet: wk แปลกไม่พัง');
  r = (await call('mtopen', P(M1, Object.assign({}, base, { to: sk(M2), wk: 'murim', rn: 'ขั้นปราณ' })))).j;
  ok(r.ok && r.st.o.wk === 'murim' && typeof r.st.co === 'number' && r.st.co >= 0 && r.st.co <= 6, 'mtopen: ห้องส่งโลกของอีกฝ่าย + เลขภารกิจร่วม ' + JSON.stringify(r.st && { o: r.st.o, co: r.st.co }));
  const rid = r.st && r.st.rid; r = (await call('mtst', P(M2, { rid }))).j; ok(r.ok && r.st.o.rn === 'ขั้นปราณ' && r.st.o.wk === 'murim', 'mtst: อีกฝั่งเห็นโลก/ขั้นของผู้เปิดห้อง');
}
console.log = _log;
console.log(fail ? `❌ ทดสอบตลาด/เซิร์ฟเวอร์ไม่ผ่าน ${fail}/${n}` : `✅ ทดสอบตลาด/เซิร์ฟเวอร์ ${n} ข้อผ่าน`);
srv.close(); process.exit(fail ? 1 : 0);
