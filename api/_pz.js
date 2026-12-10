// ⚔️ ลานรวมพล — ระบบเล่นด้วยกันแบบสด (ฝั่งเซิร์ฟเวอร์ · ฝั่งเกมอยู่ w/pvp.js) · online.js เรียกผ่าน PZ.handle / PZ.ping / PZ.deco / PZ.arena / PZ.life
//  👥 ใครออนอยู่: ข้อมูลติดไปกับ ping เดิม (ไม่ยิงเพิ่ม) · คนที่เปิด "พร้อมรับคำท้า" ดึงสถานะทุก ~12 วิ เฉพาะตอนเปิดไว้
//  ⚔️ ท้าดวลมินิเกม: ⚡ ดวลไว (1 เกม) · ⚔️ สามยก (ชนะ 2 ใน 3) · 🎲 เกมลับ (ไม่รู้เกมจนกดเริ่ม) — ใช้ฝีมือมินิเกมล้วน ไม่ขึ้นกับพลังตัวละคร
//     คะแนน 0..1 ต่อเกม · ต้องกดเริ่มก่อนส่ง (บันทึกเวลาเริ่มที่เซิร์ฟเวอร์) · เร็วกว่า 3.5 วิไม่นับ · คู่เดิมนับอันดับได้วันละ 2 ครั้ง
//  🏟️ ประลองใหญ่ประจำคืน: สมัคร 19:30–20:29 · เริ่ม 20:30 (เวลาไทย) · แพ้คัดออก รอบละ 3 นาที · กติกาเปลี่ยนตามวัน
//  🛡️ กลุ่มผู้เล่น (ระบบเดิม gd:/gdu:/gds:) ได้แต้มกลุ่มเพิ่มจากดวล/ประลองใหญ่/ลานประลอง (ต่อคนต่อสัปดาห์ไม่เกิน GCAP) · ป้ายกลุ่มในแชท/รายชื่อออนไลน์
//  🩸 ศึกชะตา: เอาตัวละครในชีวิตที่เล่นอยู่มาสู้สดแบบผลัดตา (โจมตี/ป้องกัน/ลูกเล่น ชนะทางเป็นวง + วิชา/ของ/นิสัย อย่างละครั้ง)
//     ความแกร่งเทียบในโลกตัวเอง (tier 0..10) ได้เปรียบสูงสุด ±20% · เดิมพันได้ (ตกลงทั้งสองฝ่าย) · 🔎 คิวหาคู่ = "ผู้บุกรุกจากต่างภพ"
//  🗼 หอวีรชน: ชีวิตที่จบแล้วกลายเป็นผู้เฝ้าชั้น · ไต่หอวันละ 5 ครั้ง · เจ้าของตำนานได้แจ้งเตือนเมื่อตำนานล้มผู้ท้าชิง
//  🤝 ชวนเพื่อน: ลิงก์ ?ref=<รหัส> · เพื่อนจบ 3 ชีวิต = ได้ทั้งคู่ (คนชวนสัปดาห์ละไม่เกิน 10)
//  📣 ข่าวในแชทโลกอัตโนมัติ (k:'sys') · ทุกชนิดมีคูลดาวน์กันรก
'use strict';
const POOL = ['rider', 'chain', 'horse', 'swordfly', 'dungeon', 'stampede', 'trap', 'patrol', 'drum', 'forge', 'crit', 'sync', 'board', 'breath', 'incense', 'pour', 'gulp', 'array', 'stars', 'strike', 'combo'];
const LG = [['🥉', 'ทองแดง', 0], ['🥈', 'เงิน', 1100], ['🥇', 'ทอง', 1250], ['💎', 'เพชร', 1400], ['👑', 'จ้าวลาน', 1600], ['🐉', 'ปรมาจารย์เงา', 1800], ['⚔️', 'ราชันลาน', 2000], ['🌌', 'เทพยุทธ์', 2250]];
const lgOf = r => { r = +r || 1000; let k = 0; for (let i = 1; i < LG.length; i++) if (r >= LG[i][2]) k = i; return k };
const DT = [[3, '🗡️', 'นักดวลฝึกหัด'], [10, '⚔️', 'นักดวล'], [25, '🔥', 'ขุนพลดวล'], [50, '🐉', 'ราชันดวล']];
const dtOf = w => { let k = 0; DT.forEach((d, i) => { if (w >= d[0]) k = i + 1 }); return k };
// แต้มกลุ่ม: เทียบกับจบชีวิตหนึ่งครั้งของระบบเดิม (10–55) · ต่อคนต่อสัปดาห์จากลานรวมพลไม่เกิน GCAP
const GCAP = 150;
const chrWk = t => Math.floor((t + 7 * 3600e3 - 4 * 86400e3) / 604800e3);
// กติกาประลองใหญ่ตามวัน (0=อาทิตย์) · dur = เวลาต่อรอบ · at = โอกาสต่อเกม · fin = จำนวนเกมรอบชิง (รวมคะแนน) · hid = ไม่บอกเกมจนกดเริ่ม · one = เกมเดียวทั้งคืน · x = ตัวคูณรางวัล
const TR = {
  fast: { n: '⚡ สายฟ้าแลบ', ds: 'รอบละ 2 นาที เล่นไวเท่านั้น', dur: 120e3 },
  hid: { n: '🎲 เกมลับ', ds: 'ไม่รู้ว่ารอบนี้เกมอะไรจนกดเริ่ม', hid: 1 },
  two: { n: '🔁 สองโอกาส', ds: 'ทุกรอบเล่นได้ 2 ครั้ง นับครั้งที่ดีกว่า', at: 2 },
  fin3: { n: '🏆 ชิงชัยสามเกม', ds: 'รอบชิงเล่น 3 เกมรวมคะแนน', fin: 3 },
  one: { n: '🎯 เจ้าแห่งเกมเดียว', ds: 'ทั้งคืนใช้เกมเดียวกัน ใครชำนาญสุดชนะ', one: 1 },
  big: { n: '👑 ศึกใหญ่สุดสัปดาห์', ds: 'รอบชิง 3 เกมรวมคะแนน · รางวัล ×1.5', fin: 3, x: 1.5 },
};
const TRD = ['mix', 'fast', 'hid', 'two', 'fin3', 'one', 'big'];
const RW = { c: 12, f: 8, s: 6, j: 2 }, GPT = { c: 50, f: 30, s: 20, j: 10 };
const hh = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 } return h };
const thNow = now => new Date(now + 7 * 3600e3);
const dayOf = now => thNow(now).toISOString().slice(0, 10);
const minOf = now => { const t = thNow(now); return t.getUTCHours() * 60 + t.getUTCMinutes() };
const REG0 = 19 * 60 + 30, T0 = 20 * 60 + 30;
const startMs = now => { const t = thNow(now); return Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), 20, 30) - 7 * 3600e3 };
const ruleOf = d => { let k = TRD[new Date(d + 'T12:00:00Z').getUTCDay()]; if (k === 'mix') { const ks = Object.keys(TR).filter(x => x !== 'big'); k = ks[hh('mx' + d) % ks.length] } return Object.assign({ k, dur: 180e3, at: 1, fin: 1, x: 1 }, TR[k]) };
const pick = (seed, n, avoid) => { const out = []; let s = hh(seed); for (let i = 0; out.length < n && i < 200; i++) { s = Math.imul(s ^ (s >>> 15), 2246822507) >>> 0; const g = POOL[s % POOL.length]; if (!out.includes(g) && !(avoid || []).includes(g)) out.push(g) } return out };

// ---- 🩸 ศึกชะตา ----
const FBEAT = { atk: 'trick', trick: 'def', def: 'atk' }, FACT = ['atk', 'def', 'trick'], FSP = ['art', 'item', 'trait', 'ult'], FTURN = 25e3, FMAX = 6;
// สนามสุ่มต่อศึก (ชื่อสนามตามโลกอยู่ฝั่งเกม): none · trick/atk/def = ท่านั้นชนะแรงขึ้น 25% · dark = ปะทะเสมอแรงขึ้น (16)
const FTER = ['none', 'trick', 'atk', 'def', 'dark'];
const kIn = (k, clean) => { k = k && typeof k === 'object' ? k : {}; const c = (v, n, d) => clean(String(v || ''), n) || d; return { n: c(k.n, 20, 'นิรนาม'), w: String(k.w || '').replace(/[^a-z0-9]/g, '').slice(0, 8), age: Math.max(0, Math.min(99999, Math.round(+k.age || 0))), tier: Math.max(0, Math.min(10, Math.round(+k.tier || 0))), r: c(k.r, 24, ''), art: c(k.art, 24, 'หมัดพื้นฐาน'), item: c(k.item, 24, 'ยาฟื้นกำลัง'), trait: c(k.trait, 24, 'ใจเด็ด'), rv: k.rv ? 1 : 0, ...(lkOk(k.lk) ? { lk: k.lk } : {}) } };
const lkOk = L => { try { return L && typeof L === 'object' && !Array.isArray(L) && JSON.stringify(L).length < 1600 } catch (e) { return false } };
const fMul = (a, b) => Math.max(.8, Math.min(1.2, 1 + .04 * ((a.tier + (a.rv ? 1 : 0)) - b.tier)));
// คำนวณดาเมจหนึ่งตา (ฝั่งเกมมีสำเนาเดียวกันใน w/rally.js fCalc — แก้ต้องแก้คู่กัน)
//  ชนะทาง 22 · เสมอ 10 (สนามมืด 16) · สนามเข้าทาง ×1.25 · ใช้ท่าเดิมติดกัน 2 ตา "ถูกอ่านทาง" ×0.75 (3 ตา ×0.5)
//  วิชา: ไม่แพ้ ×1.8 / แพ้โดน +5 · นิสัย: แพ้ โดนครึ่ง + สวน 8 · ท่าไม้ตาย (เลือด ≤30): ไม่แพ้ ×2.4 / แพ้โดน +10 · ได้เปรียบ tier ±20% · ฟาดแรง (crit) ตาที่ชนะทางด้วยท่าไม้ตาย
function fCalc(x) { const { pa, pb, sa, sb, ka, kb, ter } = x; const r = FBEAT[pa] === pb ? 'a' : FBEAT[pb] === pa ? 'b' : 't', ma = fMul(ka, kb), mb = fMul(kb, ka);
  const tie = ter === 'dark' ? 16 : 10, tb = (act) => ter === act ? 1.25 : 1, rp = (L, p) => L.length >= 2 && L[0] === p && L[1] === p ? .5 : L.length && L[L.length - 1] === p ? .75 : 1;
  const ya = rp(x.la, pa), yb = rp(x.lb, pb);
  let toB = r === 'a' ? 22 * ma * tb(pa) * ya : r === 't' ? tie * ma : 0, toA = r === 'b' ? 22 * mb * tb(pb) * yb : r === 't' ? tie * mb : 0;
  if (sa === 'art') { if (r !== 'b') toB *= 1.8; else toA += 5 } if (sb === 'art') { if (r !== 'a') toA *= 1.8; else toB += 5 }
  if (sa === 'ult') { if (r !== 'b') toB *= 2.4; else toA += 10 } if (sb === 'ult') { if (r !== 'a') toA *= 2.4; else toB += 10 }
  if (sa === 'trait' && r === 'b') { toA *= .5; toB += 8 } if (sb === 'trait' && r === 'a') { toB *= .5; toA += 8 }
  return { r, da: Math.round(toA), db: Math.round(toB), ya: ya < 1 ? ya : 0, yb: yb < 1 ? yb : 0, cr: (sa === 'ult' && r === 'a') || (sb === 'ult' && r === 'b') ? 1 : 0 } }
function fTurn(D, now) { const t = D.ft | 0, rnd = () => FACT[Math.floor(Math.random() * 3)];
  const pa = D.fpa || rnd(), pb = D.fpb || rnd(), U = D.fu || (D.fu = { a: [], b: [] });
  const ok = (s0, u, hp) => s0 && !u.includes(s0) && (s0 !== 'ult' || hp <= 30) ? s0 : '';
  const sa = ok(D.fsa, U.a, D.ha), sb = ok(D.fsb, U.b, D.hb); if (sa) U.a.push(sa); if (sb) U.b.push(sb);
  if (sa === 'item') D.ha = Math.min(100, D.ha + 20); if (sb === 'item') D.hb = Math.min(100, D.hb + 20);
  const o = fCalc({ pa, pb, sa, sb, ha: D.ha, hb: D.hb, ka: D.ka, kb: D.kb, ter: FTER[D.ter | 0], la: D.lsa || [], lb: D.lsb || [] });
  D.ha = Math.max(0, D.ha - o.da); D.hb = Math.max(0, D.hb - o.db); D.lsa = (D.lsa || []).concat([pa]).slice(-2); D.lsb = (D.lsb || []).concat([pb]).slice(-2);
  (D.fl || (D.fl = [])).push({ pa, pb, sa, sb, r: o.r, da: o.da, db: o.db, ha: D.ha, hb: D.hb, ra: !D.fpa ? 1 : 0, rb: !D.fpb ? 1 : 0, ya: o.ya, yb: o.yb, cr: o.cr });
  D.ft = t + 1; D.fpa = D.fpb = D.fsa = D.fsb = ''; D.fts = now;
  if (D.ha <= 0 || D.hb <= 0 || D.ft >= FMAX) { D.st = 'end'; D.w = D.ha > D.hb ? 'a' : D.hb > D.ha ? 'b' : (hh(D.c) & 1 ? 'a' : 'b'); D['w' + D.w] = 1; return 1 } return 0 }
function mk(ctx) {
  const { cmd, pipe, clean, jp, okId, now, W } = ctx;
  const pu = id => String(id || '').slice(0, 12);
  const sys = async (x, key, cd, ex) => { try { if (key && !(await cmd('SET', 'pzac:' + key, 1, 'NX', 'PX', cd || 30000))) return 0; const m = { i: now.toString(36) + Math.random().toString(36).slice(2, 6), t: now, n: '📣 ลานรวมพล', ti: '', k: 'sys', x: String(x).slice(0, 220), ...(ex || {}) }; await pipe([['LPUSH', 'chat', JSON.stringify(m)], ['LTRIM', 'chat', 0, 199]]); return 1 } catch (e) { return 0 } };
  // ---- 🛡️ กลุ่มผู้เล่นเดิม: แต้มลง gds:<สัปดาห์> + gdp:<กลุ่ม>:<สัปดาห์> แบบเดียวกับตอนจบชีวิต ----
  const pts = async (id, n) => { try { if (!okId(id)) return; const p = String(id).slice(0, 12), gid = await cmd('GET', 'gdu:' + p); if (!gid) return; const wk = chrWk(now), ck = 'pzgwm:' + wk;
    const cur = +(await cmd('HGET', ck, p)) || 0, add = Math.max(0, Math.min(n, GCAP - cur)); if (!add) return;
    await pipe([['HINCRBY', ck, p, add], ['EXPIRE', ck, 86400 * 21], ['ZINCRBY', 'gds:' + wk, add, gid], ['EXPIRE', 'gds:' + wk, 86400 * 30], ['HINCRBY', 'gdp:' + gid + ':' + wk, p, add], ['EXPIRE', 'gdp:' + gid + ':' + wk, 86400 * 30]]) } catch (e) {} };
  const gInfo = async gid => gid ? jp(await cmd('GET', 'gd:' + gid)) : null;
  const gOf = async id => { const g = okId(id) ? await cmd('GET', 'gdu:' + String(id).slice(0, 12)) : null; return g ? gInfo(g) : null };
  return { cmd, pipe, clean, jp, okId, now, W, pu, sys, pts, gInfo, gOf };
}

// ---------- ประลองใหญ่: เดินสถานะเมื่อมีคนเรียก (ไม่มี cron) ----------
async function tTick(ctx, X) {
  const { cmd, pipe, jp, now } = X; const d = dayOf(now), m = minOf(now), K = 'pzt:' + d;
  let T = jp(await cmd('GET', K));
  if (!T) { if (m < REG0 || m >= T0 + 60) return null; if (!(await cmd('SET', 'pztlk:' + d + ':c', 1, 'NX', 'EX', 7200))) return jp(await cmd('GET', K));
    const ru = ruleOf(d); T = { d, st: 'reg', ru, R: [], r: -1 }; await cmd('SET', K, JSON.stringify(T), 'EX', 86400 * 3);
    await X.sys(`🏟️ ประลองใหญ่คืนนี้เปิดรับสมัครแล้ว! กติกา ${ru.n} — ${ru.ds} · เริ่ม 20:30 กดสมัครที่ ⚔️ ลานรวมพล`, 'treg' + d, 3600e3);
    try { const fans = ((await cmd('SRANDMEMBER', 'pztfan', 150)) || []); if (ctx.noteTo && fans.length) await ctx.withCap(Promise.all(fans.map(f => ctx.noteTo(f, { t: '🏟️ ประลองใหญ่คืนนี้เปิดรับสมัคร', b: `${ru.n} · เริ่ม 20:30 · สมัครก่อนเริ่ม`, u: '/?go=pvp', g: 'pzt-' + d }).catch(() => 0))), 2500) } catch (e) {}
    return T }
  if (T.st === 'reg') {
    if (m >= T0 - 5 && m < T0 && ctx.noteTo && (await cmd('SET', 'pztlk:' + d + ':p', 1, 'NX', 'EX', 7200))) { try { const ids = (await cmd('HKEYS', 'pzte:' + d)) || []; await ctx.withCap(Promise.all(ids.slice(0, 64).map(f => ctx.noteTo(f, { t: '🏟️ ประลองใหญ่เริ่มใน 5 นาที', b: 'เข้าเกมไว้ รอบแรกเริ่ม 20:30', u: '/?go=pvp', g: 'pzt5-' + d }).catch(() => 0))), 2500) } catch (e) {} }
    if (now < startMs(now)) return T;
    if (!(await cmd('SET', 'pztlk:' + d + ':0', 1, 'NX', 'EX', 7200))) return jp(await cmd('GET', K)) || T;
    const E = (await cmd('HGETALL', 'pzte:' + d)) || [], ent = []; for (let i = 0; i + 1 < E.length; i += 2) ent.push([E[i], String(E[i + 1] || 'นิรนาม')]);
    if (ent.length < 2) { T.st = 'end'; T.note = ent.length ? 'คนสมัครไม่พอ (ต้อง 2 คนขึ้นไป)' : 'คืนนี้ไม่มีใครสมัคร'; await cmd('SET', K, JSON.stringify(T), 'EX', 86400 * 3); if (ent.length) await X.sys('🏟️ ประลองใหญ่คืนนี้ยกเลิก คนสมัครไม่ถึง 2 คน — พรุ่งนี้ 20:30 มาใหม่นะ', 'tno' + d, 3600e3); return T }
    let s = hh('sh' + d); for (let i = ent.length - 1; i > 0; i--) { s = Math.imul(s ^ (s >>> 13), 1274126177) >>> 0; const j = s % (i + 1);[ent[i], ent[j]] = [ent[j], ent[i]] }
    T.n = ent.length; T.st = 'run'; T.R = [rMake(T, ent, 0, now)]; T.r = 0; for (const [id] of ent) await X.pts(id, GPT.j);
    await cmd('SET', K, JSON.stringify(T), 'EX', 86400 * 3);
    await X.sys(`🏟️ ประลองใหญ่เริ่มแล้ว! ${ent.length} คน · ${T.ru.n} · รอบแรกมี ${T.R[0].ms.length} คู่`, 'tst' + d, 3600e3);
    return T }
  if (T.st === 'run') {
    const R = T.R[T.r]; if (!R || now < R.t0 + R.dur + 15e3) return T;
    if (!(await cmd('SET', 'pztlk:' + d + ':' + (T.r + 1), 1, 'NX', 'EX', 7200))) return jp(await cmd('GET', K)) || T;
    const S0 = (await cmd('HGETALL', 'pzts:' + d + ':' + T.r)) || [], sc = {}; for (let i = 0; i + 1 < S0.length; i += 2) { const [id, k] = String(S0[i]).split(':'); sc[id] = (sc[id] || 0) + Math.max(0, Math.min(1, +S0[i + 1] || 0)) }
    const adv = [], txt = [];
    R.ms.forEach((M, i) => { if (!M.b) { M.w = 'a'; adv.push([M.a, M.an]); return } const a = M.a in sc ? sc[M.a] : -1, b = M.b in sc ? sc[M.b] : -1; M.sa = a; M.sb = b;
      M.w = a > b ? 'a' : b > a ? 'b' : (hh(d + T.r + i) & 1 ? 'a' : 'b'); const w = M.w === 'a' ? [M.a, M.an] : [M.b, M.bn]; adv.push(w);
      if (txt.length < 6) txt.push(`${M.w === 'a' ? M.an : M.bn} ชนะ ${M.w === 'a' ? M.bn : M.an}`) });
    const cnt = R.ms.reduce((t, M) => t + (M.b ? 2 : 1), 0), ln = cnt <= 2 ? 'รอบชิง' : cnt <= 4 ? 'รอบรองชนะเลิศ' : `รอบ ${cnt} คน`;
    if (adv.length === 1) { T.st = 'end'; T.ch = adv[0][0].slice(0, 12); T.chn = adv[0][1];
      const fin = R.ms[0], ru = adv[0][0] === fin.a ? fin.b : fin.a; T.place = place(T);
      for (const [id, p] of Object.entries(T.place)) if (p !== 'j') await X.pts(id, GPT[p] - GPT.j);
      await pipe([['SET', 'pztch', T.ch + '|' + T.chn, 'EX', 86400], ['ZINCRBY', 'pztw', 1, T.ch], ['HSET', 'pztwn', T.ch, T.chn]]);
      await cmd('SET', K, JSON.stringify(T), 'EX', 86400 * 3);
      await X.sys(`👑 แชมป์ประลองใหญ่คืนนี้: ${T.chn}! ชนะ${ru ? ' ' + (ru === fin.a ? fin.an : fin.bn) : ''} ในรอบชิง (${T.n} คนลงแข่ง · ${T.ru.n}) ได้ป้ายแชมป์ในแชท 24 ชม.`, 'tch' + d, 3600e3);
      return T }
    await X.sys(`🏟️ ${ln}จบแล้ว: ${txt.join(' · ')}${R.ms.length > 6 ? ' …' : ''} — เหลือ ${adv.length} คน`, 'tr' + d + T.r, 3600e3);
    T.R.push(rMake(T, adv, T.r + 1, now)); T.r++;
    await cmd('SET', K, JSON.stringify(T), 'EX', 86400 * 3); return T }
  return T;
}
function rMake(T, ent, r, now) {
  const ms = []; for (let i = 0; i < ent.length; i += 2) { const a = ent[i], b = ent[i + 1]; ms.push(b ? { a: a[0], an: a[1], b: b[0], bn: b[1] } : { a: a[0], an: a[1], b: '', bn: '' }) }
  const fin = ent.length === 2, ru = T.ru, ng = fin ? ru.fin || 1 : 1, used = [].concat(...T.R.map(x => x.gs));
  const gs = ru.one ? pick('one' + T.d, 1) : pick('t' + T.d + r, ng, used);
  return { gs, at: ru.at || 1, dur: (ru.dur || 180e3) + (ng > 1 ? 120e3 : 0), t0: now, ms, hid: ru.hid ? 1 : 0 };
}
function place(T) { const P = {}; T.R.forEach((R, r) => R.ms.forEach(M => { [M.a, M.b].forEach(id => { if (id) P[id] = 'j' }) }));
  const L = T.R.length; if (L >= 2) T.R[L - 2].ms.forEach(M => { [M.a, M.b].forEach(id => { if (id && P[id]) P[id] = 's' }) });
  const F = T.R[L - 1].ms[0]; if (F) { if (F.a) P[F.a] = F.w === 'a' ? 'c' : 'f'; if (F.b) P[F.b] = F.w === 'b' ? 'c' : 'f' } return P }
const tView = (T, id) => { if (!T) return null; const v = { d: T.d, st: T.st, ru: { k: T.ru.k, n: T.ru.n, ds: T.ru.ds, x: T.ru.x || 1 }, n: T.n || 0, r: T.r, note: T.note || '', chn: T.chn || '', st0: startMs(Date.now()) };
  const R = T.R[T.r]; if (R && T.st === 'run') { v.R = { t0: R.t0, dur: R.dur, at: R.at, ng: R.gs.length, hid: R.hid, left: R.ms.reduce((t, M) => t + (M.b ? 2 : 1), 0) }; const M = R.ms.find(x => x.a === id || x.b === id);
    if (M) { const me = M.a === id ? 'a' : 'b'; v.my = { on: me === 'a' ? M.bn : M.an, bye: !M.b ? 1 : 0, gs: R.hid ? R.gs.map(() => '?') : R.gs } } else v.out = 1 }
  if (T.place && T.place[id]) v.pl = T.place[id];
  v.hist = T.R.slice(-3).map(R => R.ms.slice(0, 8).map(M => ({ an: M.an, bn: M.bn, w: M.w || '', sa: M.sa != null ? Math.round(M.sa * 100) : null, sb: M.sb != null ? Math.round(M.sb * 100) : null })));
  return v };

// ---------- ดวล ----------
const dView = (D, id) => { if (!D) return null; const me = D.a === id ? 'a' : 'b', op = me === 'a' ? 'b' : 'a';
  const v = { cid: D.c, st: D.st, m: D.m, me, on: D[op + 'n'], opu: String(D[op] || '').slice(0, 12), i: D.i, wa: D.wa | 0, wb: D.wb | 0, w: D.w || '', r: D.r.map(x => ({ g: x.g, sa: Math.round(x.sa * 100), sb: Math.round(x.sb * 100), w: x.w })), t: D.t };
  if (D.m === 'life') { v.ka = D.ka; v.kb = D.kb; v.ha = D.ha; v.hb = D.hb; v.ft = D.ft | 0; v.fl = D.fl || []; v.stk = D.stk | 0; v.fu = D.fu || { a: [], b: [] }; v.fdl = (D.fts || D.t) + FTURN; v.ter = FTER[D.ter | 0]; v.mine = D['fp' + me] ? 1 : 0; v.his = D['fp' + op] ? 1 : 0; v.sn = Date.now(); return v }
  if (D.st === 'play') { const g = D.g[D.i]; v.g = D.m === 'hid' && !D['s' + me + D.i] ? '?' : g; v.mine = D['c' + me + D.i] != null ? 1 : 0; v.his = D['c' + op + D.i] != null ? 1 : 0; v.started = D['s' + me + D.i] ? 1 : 0;
    const f = D['f' + op + D.i] || D['f' + me + D.i]; if (f && !(v.mine && v.his)) v.dl = f + 100e3 }
  return v };
async function dLoad(X, cid) { return cid ? X.jp(await X.cmd('GET', 'pzc:' + cid)) : null }
async function dSave(X, D, ex) { await X.cmd('SET', 'pzc:' + D.c, JSON.stringify(D), 'EX', ex || 900) }
// หมดเวลา: อีกฝ่ายส่งคะแนนแล้วเกิน 100 วิ = ยกนี้แพ้ · ไม่มีใครเริ่มเลย 4 นาที = ยกเลิก
async function dTime(X, D) { if (!D || D.st !== 'play') return D; const i = D.i, now = X.now;
  if (D.m === 'life') { if (now > (D.fts || D.t) + FTURN + 1500) { if (!D.fpa && !D.fpb) D.idle = (D.idle | 0) + 1; else D.idle = 0; if ((D.idle | 0) >= 3) { D.st = 'void'; await dSave(X, D, 120); await X.pipe([['DEL', 'pzme:' + D.a], ['DEL', 'pzme:' + D.b]]); return D } if (fTurn(D, now)) await dEnd(X, D); await dSave(X, D, D.st === 'end' ? 300 : 900) } return D }
  for (const [p, q] of [['a', 'b'], ['b', 'a']]) { const f = D['f' + p + i]; if (f && D['c' + q + i] == null && now > f + 100e3) { D['c' + q + i] = 0; D['f' + q + i] = now; await dRes(X, D); return D } }
  if (!D['sa' + i] && !D['sb' + i] && now > (D.ri || D.t) + 240e3) { D.st = 'void'; await dSave(X, D, 120); await X.pipe([['DEL', 'pzme:' + D.a], ['DEL', 'pzme:' + D.b]]) }
  return D }
async function dRes(X, D) { const i = D.i, sa = +D['ca' + i] || 0, sb = +D['cb' + i] || 0;
  const w = sa > sb ? 'a' : sb > sa ? 'b' : ((D['fa' + i] || 0) <= (D['fb' + i] || 0) ? 'a' : 'b');
  D.r.push({ g: D.g[i], sa, sb, w }); D['w' + w] = (D['w' + w] | 0) + 1; const need = D.m === 'b3' ? 2 : 1;
  if (D['w' + w] >= need) { D.st = 'end'; D.w = w; await dEnd(X, D) } else { D.i++; D.ri = X.now }
  await dSave(X, D, D.st === 'end' ? 300 : 900) }
async function dEnd(X, D) { const { cmd, pipe, W, now } = X; const wi = D.w === 'a' ? D.a : D.b, lo = D.w === 'a' ? D.b : D.a, wn = D[D.w + 'n'], ln = D[(D.w === 'a' ? 'b' : 'a') + 'n'];
  const day = dayOf(now), pk = 'pzpr:' + day + ':' + [D.a, D.b].sort().join(':'), c = +(await cmd('INCR', pk)) || 1; await cmd('EXPIRE', pk, 86400 * 2);
  if (c <= 2) { await pipe([['ZINCRBY', 'pzdw:' + W, 1, X.pu(wi)], ['HSET', 'pzdn:' + W, X.pu(wi), wn], ['EXPIRE', 'pzdw:' + W, 86400 * 21], ['EXPIRE', 'pzdn:' + W, 86400 * 21]]); await X.pts(wi, 15); await X.pts(lo, 5) }
  await pipe([['SET', 'pzme:' + D.a, D.c, 'EX', 90], ['SET', 'pzme:' + D.b, D.c, 'EX', 90]]);
  if (D.m === 'life') { await pipe([['ZINCRBY', 'pzfw:' + W, 1, X.pu(wi)], ['HSET', 'pzfn:' + W, X.pu(wi), wn], ['EXPIRE', 'pzfw:' + W, 86400 * 21], ['EXPIRE', 'pzfn:' + W, 86400 * 21]]);
    const kw = D['k' + D.w], kl = D['k' + (D.w === 'a' ? 'b' : 'a')]; const WN = { murim: 'ยุทธภพ', xian: 'เซียน', god: 'โลกเทพ', mw: 'ยุคปัจจุบัน', sky: 'ทะลุฟ้า', fog: 'ม่านหมอก', beast: 'สัตว์อสูร', soul: 'วิญญาณยุทธ์' };
    const x = D.stk ? `🩸 ${wn} ชนะ ${ln} ในศึกชะตาเดิมพัน!` : (kw && kl && kw.tier < kl.tier ? `⚔️ พลิกล็อก! ${wn}${WN[kw.w] ? ' (' + WN[kw.w] + ')' : ''} ล้ม ${ln}${WN[kl.w] ? ' (' + WN[kl.w] + ')' : ''} ในศึกชะตา` : `⚔️ ${wn} ชนะ ${ln} ในศึกชะตา (${D.fl ? D.fl.length : 0} ตา)`);
    await X.sys(x, 'fd', 40e3); return }
  if (D.m !== 'q') { const sc = D.m === 'b3' ? ` ${D['w' + D.w]}–${D['w' + (D.w === 'a' ? 'b' : 'a')] | 0}` : ''; await X.sys(`⚔️ ${wn} ชนะ ${ln}${sc} ใน${D.m === 'b3' ? 'ดวลสามยก' : 'ดวลเกมลับ'}`, 'duel', 40e3) } }

// ---------- ทางเข้า ----------
const ACTS = new Set(['pzon', 'pzwho', 'pzpoll', 'pzch', 'pzac', 'pzcancel', 'pzbeg', 'pzsc', 'pztget', 'pztreg', 'pztun', 'pztbeg', 'pztsc', 'pzdtop', 'pzfp', 'pzq', 'pzqx', 'pzhadd', 'pzhget', 'pzhbeg', 'pzhres', 'pzref', 'pzrefget', 'pzrefclaim', 'pzftop', 'pzfv']);
const SENS = ['pzch', 'pzac', 'pzcancel', 'pzbeg', 'pzsc', 'pztreg', 'pztun', 'pztbeg', 'pztsc', 'pzfp', 'pzq', 'pzqx', 'pzhadd', 'pzhbeg', 'pzhres', 'pzref', 'pzrefclaim'];
async function presence(X, id, q) { const { cmd, pipe, clean, now } = X; if (!X.okId(id)) return;
  const n = clean(String(q.pzn || q.n || ''), 20); if (!n) return; const w = String(q.pzw || q.w || '').replace(/[^a-z0-9]/g, '').slice(0, 8), r = +(q.pzr != null ? q.pzr : q.r) ? 1 : 0;
  const [rt, dw] = await pipe([['HGET', 'arr:' + X.W, id], ['ZSCORE', 'pzdw:' + X.W, X.pu(id)]]); const g = await X.gOf(id);
  const P = { n, w, r, t: now, lg: rt != null ? lgOf(rt) : 0, dt: dtOf(+dw || 0), ...(g ? { gt: g.ic || '🛡️', gn: g.n } : {}) };
  await pipe([['HSET', 'pzp', X.pu(id), JSON.stringify(P)], ['ZADD', 'pzpz', now, X.pu(id)], ['HSET', 'pupid', X.pu(id), id]]) }
async function who(X, id) { const { cmd, now } = X; const ids = ((await cmd('ZRANGEBYSCORE', 'pzpz', now - 600e3, '+inf')) || []).slice(-80); if (!ids.length) return [];
  const raw = (await cmd('HMGET', 'pzp', ...ids)) || [], me = X.pu(id);
  return ids.map((p, i) => { const v = X.jp(raw[i]); if (!v) return null; return { pu: p, n: v.n, w: v.w, r: v.r && now - v.t < 60e3 ? 1 : 0, lg: v.lg | 0, dt: v.dt | 0, gt: v.gt || '', gn: v.gn || '', ago: Math.round((now - v.t) / 1000), me: p === me ? 1 : 0 } }).filter(Boolean).sort((a, b) => b.r - a.r || a.ago - b.ago) }

async function handle(ctx) {
  const { a, b, id, res } = ctx; const X = mk(ctx); const { cmd, pipe, clean, jp, okId, now, W } = X;
  const post = ctx.req.method === 'POST'; const need = () => { if (!post || !okId(id)) { res.status(403).json({ err: 'id' }); return 0 } return 1 };
  if (a === 'pzwho') { await presence(X, id, b); return res.json({ ok: 1, l: await who(X, id) }) }
  if (a === 'pzon' || a === 'pzpoll') { if (!need()) return; await presence(X, id, b);
    const [inv, me] = await pipe([['GET', 'pzin:' + id], ['GET', 'pzme:' + id]]); let T = null; try { T = await ctx.withCap(tTick(ctx, X), 2500) } catch (e) {} if (T && T.cap) T = jp(await cmd('GET', 'pzt:' + dayOf(now)));
    let iv = null; if (inv) { const D = await dLoad(X, inv); if (D && D.st === 'wait' && D.b === id) iv = { cid: D.c, an: D.an, m: D.m, t: D.t, lg: D.alg | 0, ...(D.ka ? { k: D.ka, stk: D.stk | 0 } : {}) } }
    let dv = null; if (me) { let D = await dLoad(X, me); D = await dTime(X, D); dv = dView(D, id) }
    const qn = ((await cmd('ZRANGEBYSCORE', 'pzfq', now - 90e3, '+inf')) || []).filter(x => x !== id).length, inq = await cmd('ZSCORE', 'pzfq', id);
    const out = { ok: 1, sn: now, qn, inq: inq != null && now - +inq < 90e3 ? 1 : 0, inv: iv, d: dv, t: T && T.st !== 'end' ? tView(T, id) : T ? { st: 'end', chn: T.chn || '', note: T.note || '' } : null };
    if (a === 'pzon') { out.l = await who(X, id); const E = await cmd('HGET', 'pzte:' + dayOf(now), id); out.treg = E ? 1 : 0 }
    else { const E = T && T.st === 'reg' ? await cmd('HGET', 'pzte:' + dayOf(now), id) : null; out.treg = E ? 1 : 0 }
    return res.json(out) }
  if (a === 'pzch') { if (!need()) return; const to = String(b.to || '').replace(/[^a-z0-9]/g, '').slice(0, 12), m = ['q', 'b3', 'hid', 'life'].includes(b.m) ? b.m : 'q', n = clean(String(b.n || ''), 20) || 'นิรนาม';
    if (to.length !== 12 || to === X.pu(id)) return res.json({ err: 'to' });
    const [pv, bid, myd] = await pipe([['HGET', 'pzp', to], ['HGET', 'pupid', to], ['GET', 'pzme:' + id]]); const P = jp(pv);
    if (!P || !bid || !okId(bid)) return res.json({ err: 'off' }); if (!P.r || now - P.t > 60e3) return res.json({ err: 'notready' });
    if (myd) { const D0 = await dLoad(X, myd); if (D0 && (D0.st === 'wait' || D0.st === 'play')) return res.json({ err: 'mybusy' }) }
    const [hisd, hisin] = await pipe([['GET', 'pzme:' + bid], ['GET', 'pzin:' + bid]]); if (hisin) return res.json({ err: 'busy' }); if (hisd) { const D1 = await dLoad(X, hisd); if (D1 && (D1.st === 'wait' || D1.st === 'play')) return res.json({ err: 'busy' }) }
    if (m === 'life' && (!b.k || !(+b.k.age > 0))) return res.json({ err: 'nolife' });
    if (!(await cmd('SET', 'pzrl:' + id, 1, 'NX', 'PX', 12000))) return res.json({ err: 'rate' });
    const dk = 'pzchd:' + dayOf(now) + ':' + id, dn = +(await cmd('INCR', dk)) || 1; await cmd('EXPIRE', dk, 86400 * 2); if (dn > 40) return res.json({ err: 'day' });
    const c = ctx.crypto.randomBytes(6).toString('hex'), rt = await cmd('HGET', 'arr:' + W, id);
    const D = { c, a: id, an: n, b: bid, bn: P.n, m, g: pick(c, 3), st: 'wait', t: now, i: 0, r: [], alg: rt != null ? lgOf(rt) : 0, ...(m === 'life' ? { ka: kIn(b.k, clean), stk: b.stk ? 1 : 0 } : {}) };
    if (!(await cmd('SET', 'pzin:' + bid, c, 'NX', 'EX', 45))) return res.json({ err: 'busy' });
    await dSave(X, D); await cmd('SET', 'pzme:' + id, c, 'EX', 900); return res.json({ ok: 1, d: dView(D, id) }) }
  if (a === 'pzac') { if (!need()) return; const D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12));
    if (!D || D.b !== id || D.st !== 'wait') return res.json({ err: 'gone' }); if (now - D.t > 50e3) { D.st = 'void'; await dSave(X, D, 60); await cmd('DEL', 'pzin:' + id); return res.json({ err: 'late' }) }
    await cmd('DEL', 'pzin:' + id);
    if (!b.ok) { D.st = 'no'; await dSave(X, D, 60); await cmd('SET', 'pzme:' + D.a, D.c, 'EX', 30); return res.json({ ok: 1, d: dView(D, id) }) }
    if (D.m === 'life') { if (!b.k || !(+b.k.age > 0)) return res.json({ err: 'nolife' }); D.kb = kIn(b.k, clean); D.ha = D.hb = 100; D.ft = 0; D.fts = now; D.ter = hh('t' + D.c) % FTER.length; if (b.stk === 0) D.stk = 0 }
    D.st = 'play'; D.ri = now; await dSave(X, D); await pipe([['SET', 'pzme:' + id, D.c, 'EX', 900], ['SET', 'pzme:' + D.a, D.c, 'EX', 900]]);
    if (D.m === 'life') await X.sys(`${D.stk ? '🩸 ศึกเดิมพัน' : '⚔️ ศึกชะตา'}: ${D.an} ปะทะ ${D.bn} เริ่มแล้ว! กดดูศึกสดได้`, 'fds', D.stk ? 20e3 : 60e3, { cid: D.c });
    return res.json({ ok: 1, d: dView(D, id) }) }
  if (a === 'pzcancel') { if (!need()) return; const D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12)); if (!D || (D.a !== id && D.b !== id)) return res.json({ err: 'gone' });
    if (D.st === 'wait' && D.a === id) { D.st = 'void'; await dSave(X, D, 60); await pipe([['DEL', 'pzin:' + D.b], ['DEL', 'pzme:' + id]]); return res.json({ ok: 1 }) }
    if (D.st === 'play') { const me = D.a === id ? 'a' : 'b', op = me === 'a' ? 'b' : 'a'; D.st = 'end'; D.w = op; D.ff = me; D['w' + op] = Math.max(D['w' + op] | 0, D.m === 'b3' ? 2 : 1); await dEnd(X, D); await dSave(X, D, 300); return res.json({ ok: 1, d: dView(D, id) }) }
    await cmd('DEL', 'pzme:' + id); return res.json({ ok: 1 }) }
  if (a === 'pzbeg' || a === 'pzsc') { if (!need()) return; let D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12)); if (!D || (D.a !== id && D.b !== id)) return res.json({ err: 'gone' });
    D = await dTime(X, D); if (D.st !== 'play' || D.m === 'life') return res.json({ ok: 1, d: dView(D, id) }); const me = D.a === id ? 'a' : 'b', i = D.i;
    if (a === 'pzbeg') { if (!D['s' + me + i]) { D['s' + me + i] = now; await dSave(X, D) } return res.json({ ok: 1, g: D.g[i], i, d: dView(D, id) }) }
    if (+b.i !== i) return res.json({ err: 'round', d: dView(D, id) }); if (D['c' + me + i] != null) return res.json({ ok: 1, d: dView(D, id) });
    const st = D['s' + me + i]; if (!st) return res.json({ err: 'start' }); if (now - st < 3500) return res.json({ err: 'fast' });
    D['c' + me + i] = Math.max(0, Math.min(1, +b.s || 0)); D['f' + me + i] = now; const op = me === 'a' ? 'b' : 'a';
    if (D['c' + op + i] != null) await dRes(X, D); else await dSave(X, D);
    return res.json({ ok: 1, d: dView(D, id) }) }
  if (a === 'pzfp') { if (!need()) return; let D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12)); if (!D || (D.a !== id && D.b !== id) || D.m !== 'life') return res.json({ err: 'gone' });
    D = await dTime(X, D); if (D.st !== 'play') return res.json({ ok: 1, d: dView(D, id) }); const me = D.a === id ? 'a' : 'b';
    if (+b.t !== (D.ft | 0)) return res.json({ err: 'turn', d: dView(D, id) }); if (D['fp' + me]) return res.json({ ok: 1, d: dView(D, id) });
    const act = FACT.includes(b.act) ? b.act : FACT[0], sp = FSP.includes(b.sp) && !((D.fu || {})[me] || []).includes(b.sp) ? b.sp : '';
    D['fp' + me] = act; D['fs' + me] = sp; D.idle = 0; if (D.fpa && D.fpb) { if (fTurn(D, now)) await dEnd(X, D) }
    await dSave(X, D, D.st === 'end' ? 300 : 900); return res.json({ ok: 1, d: dView(D, id) }) }
  // 🔎 คิวหาคู่ศึกชะตา (ผู้บุกรุกจากต่างภพ): มีคนรออยู่ = จับคู่ทันที · ไม่มี = เข้าคิว 90 วิ
  if (a === 'pzq' || a === 'pzqx') { if (!need()) return; if (a === 'pzqx') { await cmd('ZREM', 'pzfq', id); return res.json({ ok: 1 }) }
    if (!b.k || !(+b.k.age > 0)) return res.json({ err: 'nolife' }); const myd = await cmd('GET', 'pzme:' + id); if (myd) { const D0 = await dLoad(X, myd); if (D0 && (D0.st === 'wait' || D0.st === 'play')) return res.json({ err: 'mybusy' }) }
    const n = clean(String(b.n || ''), 20) || 'นิรนาม', k = kIn(b.k, clean); const L = ((await cmd('ZRANGEBYSCORE', 'pzfq', now - 90e3, '+inf')) || []).filter(x => x !== id);
    for (const o of L) { if (!(await cmd('SET', 'pzfql:' + o, 1, 'NX', 'PX', 5000))) continue; const oj = jp(await cmd('HGET', 'pzfqd', o)); await cmd('ZREM', 'pzfq', o); if (!oj) continue;
      const od = await cmd('GET', 'pzme:' + o); if (od) { const D1 = await dLoad(X, od); if (D1 && (D1.st === 'wait' || D1.st === 'play')) continue }
      const c = ctx.crypto.randomBytes(6).toString('hex'); const D = { c, a: o, an: oj.n, b: id, bn: n, m: 'life', g: [], st: 'play', t: now, ri: now, i: 0, r: [], ka: oj.k, kb: k, ha: 100, hb: 100, ft: 0, fts: now, stk: 0, qm: 1, ter: hh('t' + c) % FTER.length };
      await dSave(X, D); await pipe([['SET', 'pzme:' + id, c, 'EX', 900], ['SET', 'pzme:' + o, c, 'EX', 900], ['ZREM', 'pzfq', id]]); await X.sys(`👤 ผู้ท้าชิงจากต่างภพ! ${oj.n} ปะทะ ${n} ในศึกชะตา กดดูศึกสดได้`, 'fds', 60e3, { cid: c }); return res.json({ ok: 1, d: dView(D, id) }) }
    await pipe([['ZADD', 'pzfq', now, id], ['HSET', 'pzfqd', id, JSON.stringify({ n, k })]]); return res.json({ ok: 1, q: 1 }) }
  // ---- 🗼 หอวีรชน ----
  if (a === 'pzhadd') { if (!need()) return; const k = kIn(b.k, clean); if (!(k.age > 0)) return res.json({ err: 'k' }); const p = X.pu(id), sc = k.tier * 1000 + Math.min(999, k.age), old = await cmd('ZSCORE', 'pzh', p);
    if (old != null && +old >= sc) return res.json({ ok: 1, keep: 1 }); await pipe([['ZADD', 'pzh', sc, p], ['HSET', 'pzhd', p, JSON.stringify(k)], ['HSET', 'pzhid', p, id]]); return res.json({ ok: 1 }) }
  if (a === 'pzhget' || a === 'pzhbeg') { if (!need()) return; const p = X.pu(id), f = +(await cmd('HGET', 'pzhf:' + W, id)) || 1, N = +(await cmd('ZCARD', 'pzh')) || 0;
    const defAt = async fl => { let idx = fl - 1; for (let t = 0; t < 3; t++, idx++) { const z = await cmd('ZRANGE', 'pzh', idx, idx); const q = z && z[0]; if (!q) return null; if (q === p) continue; const k = jp(await cmd('HGET', 'pzhd', q)); if (k) return { pu: q, k } } return null };
    const day = dayOf(now), tk0 = 'pzht:' + day + ':' + id;
    if (a === 'pzhbeg') { const df = await defAt(f); if (!df) return res.json({ err: 'top' }); const c = +(await cmd('INCR', tk0)) || 1; await cmd('EXPIRE', tk0, 86400 * 2); if (c > 5) return res.json({ err: 'tries' });
      const tk = ctx.crypto.randomBytes(6).toString('hex'); await cmd('SET', 'pzhk:' + tk, JSON.stringify({ id, f, d: df.pu, dn: df.k.n, t: now }), 'EX', 900); return res.json({ ok: 1, tk, f, def: df.k, left: 5 - c, seed: hh(tk) }) }
    const df = await defAt(f), used = +(await cmd('GET', tk0)) || 0, z = (await cmd('ZREVRANGE', 'pzhs:' + W, 0, 9, 'WITHSCORES')) || [], tp = []; for (let i = 0; i + 1 < z.length; i += 2) tp.push([z[i], +z[i + 1]]);
    const tn = tp.length ? (await cmd('HMGET', 'pzhn:' + W, ...tp.map(x => x[0]))) || [] : [], mk0 = jp(await cmd('HGET', 'pzhd', p)), rec = jp(await cmd('HGET', 'pzhrec', p)) || { w: 0, l: 0 };
    return res.json({ ok: 1, f, N, def: df ? df.k : null, left: Math.max(0, 5 - used), top: tp.map((x, i) => ({ n: tn[i] || 'นิรนาม', f: x[1], me: x[0] === p ? 1 : 0 })), my: mk0 ? { k: mk0, w: rec.w | 0, l: rec.l | 0 } : null }) }
  if (a === 'pzhres') { if (!need()) return; const tk = String(b.tk || '').replace(/[^a-f0-9]/g, '').slice(0, 12), T = tk ? jp(await cmd('GET', 'pzhk:' + tk)) : null; if (!T || T.id !== id) return res.json({ err: 'tk' });
    await cmd('DEL', 'pzhk:' + tk); if (now - T.t < 6000) return res.json({ err: 'fast' }); const win = b.win ? 1 : 0, p = X.pu(id), nm = clean(String(b.n || ''), 20) || 'นิรนาม';
    const rec = jp(await cmd('HGET', 'pzhrec', T.d)) || { w: 0, l: 0 }; rec[win ? 'l' : 'w'] = (rec[win ? 'l' : 'w'] | 0) + 1; await cmd('HSET', 'pzhrec', T.d, JSON.stringify(rec));
    let seed = 0, f = T.f; if (win) { f = T.f + 1; await pipe([['HSET', 'pzhf:' + W, id, f], ['EXPIRE', 'pzhf:' + W, 86400 * 21], ['ZADD', 'pzhs:' + W, 'GT', f - 1, p], ['HSET', 'pzhn:' + W, p, nm], ['EXPIRE', 'pzhs:' + W, 86400 * 21], ['EXPIRE', 'pzhn:' + W, 86400 * 21]]); await X.pts(id, 5); if ((f - 1) % 5 === 0) seed = 3;
      if (f - 1 >= 10 && (f - 1) % 10 === 0) await X.sys(`🗼 ${nm} ไต่หอวีรชนถึงชั้น ${f - 1} แล้ว!`, 'hz' + (f - 1), 60e3) }
    else { try { const oid = await cmd('HGET', 'pzhid', T.d); if (oid && ctx.noteTo && (await cmd('SET', 'pzhn:' + dayOf(now) + ':' + T.d, 1, 'NX', 'EX', 86400))) await ctx.withCap(ctx.noteTo(oid, { t: '🗼 ตำนานของคุณล้มผู้ท้าชิง!', b: `${T.dn} เฝ้าหอวีรชนชั้น ${T.f} ล้ม ${nm} ได้`, u: '/?go=pvp', g: 'pzh-' + T.d }), 2000) } catch (e) {} }
    return res.json({ ok: 1, f, seed }) }
  // ---- 🤝 ชวนเพื่อน ----
  if (a === 'pzref') { if (!need()) return; const ref = String(b.ref || '').replace(/[^a-z0-9]/g, '').slice(0, 12); if (ref.length !== 12 || ref === X.pu(id)) return res.json({ err: 'ref' });
    const rid = await cmd('HGET', 'pupid', ref); if (!rid || !okId(rid)) return res.json({ err: 'ref' }); if (!(await cmd('SET', 'pzrefd:' + id, ref, 'NX', 'EX', 86400 * 400))) return res.json({ err: 'done' });
    const wn = +(await cmd('INCR', 'pzrefn:' + W + ':' + ref)) || 1; await cmd('EXPIRE', 'pzrefn:' + W + ':' + ref, 86400 * 14);
    if (wn <= 10) await pipe([['LPUSH', 'pzrefr:' + rid, JSON.stringify({ n: clean(String(b.n || ''), 20) || 'เพื่อนใหม่', t: now })], ['LTRIM', 'pzrefr:' + rid, 0, 29], ['INCR', 'pzrefc:' + rid]]);
    try { if (ctx.noteTo) await ctx.withCap(ctx.noteTo(rid, { t: '🤝 เพื่อนที่คุณชวนเล่นครบ 3 ชีวิตแล้ว!', b: 'เปิดลานรวมพล → อื่นๆ → ชวนเพื่อน เพื่อรับเมล็ดชะตา', u: '/?go=pvp', g: 'pzref' }), 1500) } catch (e) {}
    return res.json({ ok: 1, seed: 10 }) }
  if (a === 'pzrefget' || a === 'pzrefclaim') { if (!need()) return; if (a === 'pzrefclaim') { const L = (await cmd('LRANGE', 'pzrefr:' + id, 0, 29)) || []; await cmd('DEL', 'pzrefr:' + id); return res.json({ ok: 1, n: L.length, seed: Math.min(10, L.length) * 10, l: L.map(jp).filter(Boolean) }) }
    const [c, pl] = await pipe([['GET', 'pzrefc:' + id], ['LLEN', 'pzrefr:' + id]]); return res.json({ ok: 1, code: X.pu(id), total: +c || 0, pend: +pl || 0 }) }
  if (a === 'pzfv') { const D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12)); if (!D || D.m !== 'life') return res.json({ err: 'gone' });
    const v = dView(D, ''); v.me = 'a'; v.on = D.bn; v.an = D.an; v.bn = D.bn; v.spec = 1; delete v.opu; return res.json({ ok: 1, d: v }) }
  if (a === 'pzftop') { const z = (await cmd('ZREVRANGE', 'pzfw:' + W, 0, 9, 'WITHSCORES')) || [], ps = []; for (let i = 0; i + 1 < z.length; i += 2) ps.push([z[i], +z[i + 1]]); const nm = ps.length ? (await cmd('HMGET', 'pzfn:' + W, ...ps.map(x => x[0]))) || [] : [];
    const qn = ((await cmd('ZRANGEBYSCORE', 'pzfq', now - 90e3, '+inf')) || []).filter(x => x !== id).length; return res.json({ ok: 1, l: ps.map((x, i) => ({ n: nm[i] || 'นิรนาม', w: x[1], me: x[0] === X.pu(id) ? 1 : 0 })), my: okId(id) ? +(await cmd('ZSCORE', 'pzfw:' + W, X.pu(id))) || 0 : 0, qn }) }
  if (a === 'pzdtop') { const z = (await cmd('ZREVRANGE', 'pzdw:' + W, 0, 9, 'WITHSCORES')) || [], ps = []; for (let i = 0; i + 1 < z.length; i += 2) ps.push([z[i], +z[i + 1]]);
    const nm = ps.length ? (await cmd('HMGET', 'pzdn:' + W, ...ps.map(x => x[0]))) || [] : []; const my = okId(id) ? +(await cmd('ZSCORE', 'pzdw:' + W, X.pu(id))) || 0 : 0;
    const pw = (() => { const t = new Date(Date.parse(W + 'T00:00:00Z') - 7 * 864e5); return t.toISOString().slice(0, 10) })(); const yr = okId(id) ? await cmd('ZREVRANK', 'pzdw:' + pw, X.pu(id)) : null;
    return res.json({ ok: 1, l: ps.map((x, i) => ({ n: nm[i] || 'นิรนาม', w: x[1], me: x[0] === X.pu(id) ? 1 : 0 })), my, dt: dtOf(my), pw, pr: yr != null && +yr < 3 ? +yr + 1 : 0, DT }) }
  // ---- ประลองใหญ่ ----
  if (a === 'pztget') { let T = null; try { T = await ctx.withCap(tTick(ctx, X), 2500) } catch (e) {} const d = dayOf(now); if (!T || T.cap) T = jp(await cmd('GET', 'pzt:' + d));
    const yd = dayOf(now - 864e5), Y = jp(await cmd('GET', 'pzt:' + yd)); const reg = okId(id) ? await cmd('HGET', 'pzte:' + d, id) : null, ne = +(await cmd('HLEN', 'pzte:' + d)) || 0;
    const z = (await cmd('ZREVRANGE', 'pztw', 0, 4, 'WITHSCORES')) || [], hof = []; for (let i = 0; i + 1 < z.length; i += 2) hof.push([z[i], +z[i + 1]]); const hn = hof.length ? (await cmd('HMGET', 'pztwn', ...hof.map(x => x[0]))) || [] : [];
    return res.json({ ok: 1, sn: now, d, t: T ? tView(T, id) : null, reg: reg ? 1 : 0, ne, ru: (() => { const r = ruleOf(d); return { k: r.k, n: r.n, ds: r.ds, x: r.x || 1 } })(), m: minOf(now), REG0, T0, y: Y ? { d: yd, chn: Y.chn || '', pl: Y.place && Y.place[id] || '', x: Y.ru && Y.ru.x || 1 } : null, hof: hof.map((x, i) => ({ n: hn[i] || 'นิรนาม', c: x[1] })), RW }) }
  if (a === 'pztreg' || a === 'pztun') { if (!need()) return; const d = dayOf(now), m = minOf(now); if (m < REG0 || m >= T0) return res.json({ err: 'time' });
    if (a === 'pztun') { await cmd('HDEL', 'pzte:' + d, id); return res.json({ ok: 1, reg: 0 }) }
    const n = clean(String(b.n || ''), 20) || 'นิรนาม', ne = +(await cmd('HLEN', 'pzte:' + d)) || 0; if (ne >= 64) return res.json({ err: 'full' });
    await pipe([['HSET', 'pzte:' + d, id, n], ['EXPIRE', 'pzte:' + d, 86400 * 3], ['SADD', 'pztfan', id]]); try { await tTick(ctx, X) } catch (e) {} return res.json({ ok: 1, reg: 1, ne: ne + 1 }) }
  if (a === 'pztbeg' || a === 'pztsc') { if (!need()) return; const d = dayOf(now), T = jp(await cmd('GET', 'pzt:' + d)); if (!T || T.st !== 'run') return res.json({ err: 'norun' });
    const R = T.R[T.r], M = R && R.ms.find(x => x.a === id || x.b === id); if (!M || !M.b) return res.json({ err: 'nomatch' }); if (now > R.t0 + R.dur + 15e3) return res.json({ err: 'late' });
    const k = Math.max(0, Math.min(R.gs.length - 1, +b.k || 0)), f = id + ':' + k;
    if (a === 'pztbeg') { const c = +(await cmd('HINCRBY', 'pztc:' + d + ':' + T.r, f, 1)) || 1; await cmd('EXPIRE', 'pztc:' + d + ':' + T.r, 86400); if (c > R.at) return res.json({ err: 'tries' });
      await pipe([['HSET', 'pztt:' + d + ':' + T.r, f, now], ['EXPIRE', 'pztt:' + d + ':' + T.r, 86400]]); return res.json({ ok: 1, g: R.gs[k], k, left: R.at - c, r: T.r }) }
    const st = +(await cmd('HGET', 'pztt:' + d + ':' + T.r, f)) || 0; if (!st) return res.json({ err: 'start' }); if (now - st < 3500) return res.json({ err: 'fast' });
    await cmd('HDEL', 'pztt:' + d + ':' + T.r, f);
    const s = Math.max(0, Math.min(1, +b.s || 0)), old = await cmd('HGET', 'pzts:' + d + ':' + T.r, f); if (old == null || s > +old) await pipe([['HSET', 'pzts:' + d + ':' + T.r, f, s], ['EXPIRE', 'pzts:' + d + ':' + T.r, 86400 * 2]]);
    return res.json({ ok: 1, s: Math.round(Math.max(s, +old || 0) * 100) }) }
  return res.status(404).json({ err: 'pz' });
}
// ping เดิม: อัปเดตสถานะออนไลน์ (ถ้าส่งชื่อมา) + แจ้งคำท้าที่รออยู่ + เดินสถานะประลองใหญ่
async function ping(ctx) { try { const X = mk(ctx), q = ctx.q || {}; if (!X.okId(ctx.id)) return null; if (q.pzn) await presence(X, ctx.id, q);
  try { await ctx.withCap(tTick(ctx, X), 1200) } catch (e) {}
  const [inv, qa] = await X.pipe([['GET', 'pzin:' + ctx.id], ['ZRANGEBYSCORE', 'pzfq', X.now - 90e3, '+inf']]); const qn = (qa || []).filter(x => x !== ctx.id).length; let iv = null;
  if (inv) { const D = await dLoad(X, inv); if (D && D.st === 'wait' && D.b === ctx.id) iv = { cid: D.c, an: D.an, m: D.m, t: D.t, ...(D.ka ? { k: D.ka, stk: D.stk | 0 } : {}) } } return iv || qn ? { inv: iv, qn } : null } catch (e) { return null } }
// แชทโลก: แนบป้ายกลุ่ม/ลีกลาน/นักดวล/แชมป์คืนนี้ (เซิร์ฟเวอร์เป็นคนใส่ ปลอมไม่ได้)
async function deco(ctx, m) { try { const X = mk(ctx), id = ctx.id; if (!X.okId(id)) return;
  const [rt, dw, ch] = await X.pipe([['HGET', 'arr:' + X.W, id], ['ZSCORE', 'pzdw:' + X.W, X.pu(id)], ['GET', 'pztch']]);
  const G = await X.gOf(id); if (G && G.n) m.pzg = (G.ic || '🛡️') + ' ' + String(G.n).slice(0, 16); const lg = rt != null ? lgOf(rt) : 0; if (lg >= 1) m.alg = lg; const dt = dtOf(+dw || 0); if (dt) m.pzd = dt;
  if (ch && String(ch).split('|')[0] === X.pu(id)) m.pzc = 1 } catch (e) {} }
// ลานประลอง: ชนะ = แต้มกลุ่ม · เลื่อนขึ้นลีกเพชรขึ้นไป = ข่าวในแชท (คนละครั้งต่อลีกต่อสัปดาห์)
async function arena(ctx, o) { try { const X = mk(ctx); if (o.w) await X.pts(o.id, 5); const a = lgOf(o.ra), b = lgOf(o.na);
  if (b > a && b >= 3 && (await X.cmd('SET', 'pzlg:' + X.W + ':' + o.id + ':' + b, 1, 'NX', 'EX', 86400 * 8))) await X.sys(`${LG[b][0]} ${o.nm || 'ใครบางคน'} เลื่อนขึ้นลีก${LG[b][1]}ในลานประลองหมื่นเงา!`, 'lg' + b, 25e3) } catch (e) {} }
// จบชีวิต (แต้มกลุ่มระบบเดิมให้อยู่แล้ว): ติด 3 อันดับแรกของทำเนียบเดือน = ข่าวในแชท
async function life(ctx, o) { try { const X = mk(ctx);   if (o.rk && o.rk <= 3 && (await X.cmd('SET', 'pzlf:' + dayOf(X.now) + ':' + o.id, 1, 'NX', 'EX', 86400))) await X.sys(`🏆 ${o.nm || 'ใครบางคน'} ติดอันดับ ${o.rk} ของทำเนียบเดือนนี้!`, 'life', 60e3) } catch (e) {} }
module.exports = { ACTS, SENS, handle, ping, deco, arena, life, _t: { ruleOf, pick, lgOf, dtOf, dayOf, minOf, TR } };
