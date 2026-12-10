// ⚔️ ลานรวมพล — ระบบเล่นด้วยกันแบบสด (ฝั่งเซิร์ฟเวอร์ · ฝั่งเกมอยู่ w/pvp.js) · online.js เรียกผ่าน PZ.handle / PZ.ping / PZ.deco / PZ.arena / PZ.life
//  👥 ใครออนอยู่: ข้อมูลติดไปกับ ping เดิม (ไม่ยิงเพิ่ม) · คนที่เปิด "พร้อมรับคำท้า" ดึงสถานะทุก ~12 วิ เฉพาะตอนเปิดไว้
//  ⚔️ ท้าดวลมินิเกม: ⚡ ดวลไว (1 เกม) · ⚔️ สามยก (ชนะ 2 ใน 3) · 🎲 เกมลับ (ไม่รู้เกมจนกดเริ่ม) — ใช้ฝีมือมินิเกมล้วน ไม่ขึ้นกับพลังตัวละคร
//     คะแนน 0..1 ต่อเกม · ต้องกดเริ่มก่อนส่ง (บันทึกเวลาเริ่มที่เซิร์ฟเวอร์) · เร็วกว่า 3.5 วิไม่นับ · คู่เดิมนับอันดับได้วันละ 2 ครั้ง
//  🏟️ ประลองใหญ่ประจำคืน: สมัคร 19:30–20:29 · เริ่ม 20:30 (เวลาไทย) · แพ้คัดออก รอบละ 3 นาที · กติกาเปลี่ยนตามวัน
//  🛡️ กลุ่มผู้เล่น (ระบบเดิม gd:/gdu:/gds:) ได้แต้มกลุ่มเพิ่มจากดวล/ประลองใหญ่/ลานประลอง (ต่อคนต่อสัปดาห์ไม่เกิน GCAP) · ป้ายกลุ่มในแชท/รายชื่อออนไลน์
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

function mk(ctx) {
  const { cmd, pipe, clean, jp, okId, now, W } = ctx;
  const pu = id => String(id || '').slice(0, 12);
  const sys = async (x, key, cd) => { try { if (key && !(await cmd('SET', 'pzac:' + key, 1, 'NX', 'PX', cd || 30000))) return 0; const m = { i: now.toString(36) + Math.random().toString(36).slice(2, 6), t: now, n: '📣 ลานรวมพล', ti: '', k: 'sys', x: String(x).slice(0, 220) }; await pipe([['LPUSH', 'chat', JSON.stringify(m)], ['LTRIM', 'chat', 0, 199]]); return 1 } catch (e) { return 0 } };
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
  const v = { cid: D.c, st: D.st, m: D.m, me, on: D[op + 'n'], i: D.i, wa: D.wa | 0, wb: D.wb | 0, w: D.w || '', r: D.r.map(x => ({ g: x.g, sa: Math.round(x.sa * 100), sb: Math.round(x.sb * 100), w: x.w })), t: D.t };
  if (D.st === 'play') { const g = D.g[D.i]; v.g = D.m === 'hid' && !D['s' + me + D.i] ? '?' : g; v.mine = D['c' + me + D.i] != null ? 1 : 0; v.his = D['c' + op + D.i] != null ? 1 : 0; v.started = D['s' + me + D.i] ? 1 : 0;
    const f = D['f' + op + D.i] || D['f' + me + D.i]; if (f && !(v.mine && v.his)) v.dl = f + 100e3 }
  return v };
async function dLoad(X, cid) { return cid ? X.jp(await X.cmd('GET', 'pzc:' + cid)) : null }
async function dSave(X, D, ex) { await X.cmd('SET', 'pzc:' + D.c, JSON.stringify(D), 'EX', ex || 900) }
// หมดเวลา: อีกฝ่ายส่งคะแนนแล้วเกิน 100 วิ = ยกนี้แพ้ · ไม่มีใครเริ่มเลย 4 นาที = ยกเลิก
async function dTime(X, D) { if (!D || D.st !== 'play') return D; const i = D.i, now = X.now;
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
  if (D.m !== 'q') { const sc = D.m === 'b3' ? ` ${D['w' + D.w]}–${D['w' + (D.w === 'a' ? 'b' : 'a')] | 0}` : ''; await X.sys(`⚔️ ${wn} ชนะ ${ln}${sc} ใน${D.m === 'b3' ? 'ดวลสามยก' : 'ดวลเกมลับ'}`, 'duel', 40e3) } }

// ---------- ทางเข้า ----------
const ACTS = new Set(['pzon', 'pzwho', 'pzpoll', 'pzch', 'pzac', 'pzcancel', 'pzbeg', 'pzsc', 'pztget', 'pztreg', 'pztun', 'pztbeg', 'pztsc', 'pzdtop']);
const SENS = ['pzch', 'pzac', 'pzcancel', 'pzbeg', 'pzsc', 'pztreg', 'pztun', 'pztbeg', 'pztsc'];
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
    let iv = null; if (inv) { const D = await dLoad(X, inv); if (D && D.st === 'wait' && D.b === id) iv = { cid: D.c, an: D.an, m: D.m, t: D.t, lg: D.alg | 0 } }
    let dv = null; if (me) { let D = await dLoad(X, me); D = await dTime(X, D); dv = dView(D, id) }
    const out = { ok: 1, sn: now, inv: iv, d: dv, t: T && T.st !== 'end' ? tView(T, id) : T ? { st: 'end', chn: T.chn || '', note: T.note || '' } : null };
    if (a === 'pzon') { out.l = await who(X, id); const E = await cmd('HGET', 'pzte:' + dayOf(now), id); out.treg = E ? 1 : 0 }
    else { const E = T && T.st === 'reg' ? await cmd('HGET', 'pzte:' + dayOf(now), id) : null; out.treg = E ? 1 : 0 }
    return res.json(out) }
  if (a === 'pzch') { if (!need()) return; const to = String(b.to || '').replace(/[^a-z0-9]/g, '').slice(0, 12), m = ['q', 'b3', 'hid'].includes(b.m) ? b.m : 'q', n = clean(String(b.n || ''), 20) || 'นิรนาม';
    if (to.length !== 12 || to === X.pu(id)) return res.json({ err: 'to' });
    const [pv, bid, myd] = await pipe([['HGET', 'pzp', to], ['HGET', 'pupid', to], ['GET', 'pzme:' + id]]); const P = jp(pv);
    if (!P || !bid || !okId(bid)) return res.json({ err: 'off' }); if (!P.r || now - P.t > 60e3) return res.json({ err: 'notready' });
    if (myd) { const D0 = await dLoad(X, myd); if (D0 && (D0.st === 'wait' || D0.st === 'play')) return res.json({ err: 'mybusy' }) }
    const [hisd, hisin] = await pipe([['GET', 'pzme:' + bid], ['GET', 'pzin:' + bid]]); if (hisin) return res.json({ err: 'busy' }); if (hisd) { const D1 = await dLoad(X, hisd); if (D1 && (D1.st === 'wait' || D1.st === 'play')) return res.json({ err: 'busy' }) }
    if (!(await cmd('SET', 'pzrl:' + id, 1, 'NX', 'PX', 12000))) return res.json({ err: 'rate' });
    const dk = 'pzchd:' + dayOf(now) + ':' + id, dn = +(await cmd('INCR', dk)) || 1; await cmd('EXPIRE', dk, 86400 * 2); if (dn > 40) return res.json({ err: 'day' });
    const c = ctx.crypto.randomBytes(6).toString('hex'), rt = await cmd('HGET', 'arr:' + W, id);
    const D = { c, a: id, an: n, b: bid, bn: P.n, m, g: pick(c, 3), st: 'wait', t: now, i: 0, r: [], alg: rt != null ? lgOf(rt) : 0 };
    if (!(await cmd('SET', 'pzin:' + bid, c, 'NX', 'EX', 45))) return res.json({ err: 'busy' });
    await dSave(X, D); await cmd('SET', 'pzme:' + id, c, 'EX', 900); return res.json({ ok: 1, d: dView(D, id) }) }
  if (a === 'pzac') { if (!need()) return; const D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12));
    if (!D || D.b !== id || D.st !== 'wait') return res.json({ err: 'gone' }); if (now - D.t > 50e3) { D.st = 'void'; await dSave(X, D, 60); await cmd('DEL', 'pzin:' + id); return res.json({ err: 'late' }) }
    await cmd('DEL', 'pzin:' + id);
    if (!b.ok) { D.st = 'no'; await dSave(X, D, 60); await cmd('SET', 'pzme:' + D.a, D.c, 'EX', 30); return res.json({ ok: 1, d: dView(D, id) }) }
    D.st = 'play'; D.ri = now; await dSave(X, D); await pipe([['SET', 'pzme:' + id, D.c, 'EX', 900], ['SET', 'pzme:' + D.a, D.c, 'EX', 900]]); return res.json({ ok: 1, d: dView(D, id) }) }
  if (a === 'pzcancel') { if (!need()) return; const D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12)); if (!D || (D.a !== id && D.b !== id)) return res.json({ err: 'gone' });
    if (D.st === 'wait' && D.a === id) { D.st = 'void'; await dSave(X, D, 60); await pipe([['DEL', 'pzin:' + D.b], ['DEL', 'pzme:' + id]]); return res.json({ ok: 1 }) }
    if (D.st === 'play') { const me = D.a === id ? 'a' : 'b', op = me === 'a' ? 'b' : 'a'; D.st = 'end'; D.w = op; D.ff = me; D['w' + op] = Math.max(D['w' + op] | 0, D.m === 'b3' ? 2 : 1); await dEnd(X, D); await dSave(X, D, 300); return res.json({ ok: 1, d: dView(D, id) }) }
    await cmd('DEL', 'pzme:' + id); return res.json({ ok: 1 }) }
  if (a === 'pzbeg' || a === 'pzsc') { if (!need()) return; let D = await dLoad(X, String(b.cid || '').replace(/[^a-f0-9]/g, '').slice(0, 12)); if (!D || (D.a !== id && D.b !== id)) return res.json({ err: 'gone' });
    D = await dTime(X, D); if (D.st !== 'play') return res.json({ ok: 1, d: dView(D, id) }); const me = D.a === id ? 'a' : 'b', i = D.i;
    if (a === 'pzbeg') { if (!D['s' + me + i]) { D['s' + me + i] = now; await dSave(X, D) } return res.json({ ok: 1, g: D.g[i], i, d: dView(D, id) }) }
    if (+b.i !== i) return res.json({ err: 'round', d: dView(D, id) }); if (D['c' + me + i] != null) return res.json({ ok: 1, d: dView(D, id) });
    const st = D['s' + me + i]; if (!st) return res.json({ err: 'start' }); if (now - st < 3500) return res.json({ err: 'fast' });
    D['c' + me + i] = Math.max(0, Math.min(1, +b.s || 0)); D['f' + me + i] = now; const op = me === 'a' ? 'b' : 'a';
    if (D['c' + op + i] != null) await dRes(X, D); else await dSave(X, D);
    return res.json({ ok: 1, d: dView(D, id) }) }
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
  const inv = await X.cmd('GET', 'pzin:' + ctx.id); if (!inv) return null; const D = await dLoad(X, inv); return D && D.st === 'wait' && D.b === ctx.id ? { cid: D.c, an: D.an, m: D.m } : null } catch (e) { return null } }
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
