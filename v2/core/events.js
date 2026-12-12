// ตัวอ่านเหตุการณ์ (รูปแบบ EVD.pack เดิม · ดูหัวไฟล์ w/evd.js) · ทุกโลกใช้ตัวเดียวกัน
// ตัวเลือกที่ใช้ระบบที่ v2 ยังไม่มี ถูกซ่อน · เรื่องที่ไม่เหลือตัวเลือก ไม่ถูกสุ่ม (SPEC ข้อ 3)

const UNSUP_OPT = ['fx', 'mg', 'fight', 'gd', 'r20', 'r20c', 'bw2', 'mt', 'w5', 'rz', 'san', 'okset', 'ok', 'ng'];
const OLD_ONLY = ['wsub', 'ch', 'mws', 'ow', 'sw', 'wear', 'sect', 'wt'];
const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]️?|️|‍/gu;

export const clean = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(EMOJI, '').replace(/\s{2,}/g, ' ').trim();

export function makeEVD() {
  const byId = {}, all = [], packs = {};
  return {
    byId, all, packs,
    pack(name, list) {
      packs[name] = (list || []).length;
      for (const e of list || []) { if (!e || !e.id || byId[e.id] || !Array.isArray(e.o)) continue; byId[e.id] = e; all.push(e); }
    }
  };
}

const anyFlag = (S, v) => String(v).split('|').some(k => S.flags[k.trim()]);

export function cond(c, S, world) {
  if (!c) return true;
  for (const k in c) {
    const v = c[k];
    if (k === 'age') { if (S.age < v[0] || S.age > v[1]) return false; }
    else if (k === 'flag') { if (!anyFlag(S, v)) return false; }
    else if (k === 'no') { if (anyFlag(S, v)) return false; }
    else if (k === 'realm') { if ((S.realm | 0) < v) return false; }
    else if (k === 'sect') { if (!!S.flags.sect !== !!v) return false; }
    else if (k === 'karma') { if (v < 0 ? (S.karma | 0) > v : (S.karma | 0) < v) return false; }
    else if ((+S[k] || 0) < v) return false;
  }
  return true;
}

export function usableOpts(e, S, world) {
  return (e.o || []).map((o, i) => ({ o, i })).filter(({ o }) =>
    o && o.t && !UNSUP_OPT.some(k => o[k] != null) && cond(o.if, S, world) && (!o.pay || (+S.money || 0) >= o.pay));
}

export function eligible(e, S, world, { force = false } = {}) {
  if (!e || (!force && e.root)) return false;
  const w = e.w === '*' || e.w == null ? ['*'] : [].concat(e.w);
  if (!w.includes('*') && !w.includes(world.id)) return false;
  if (OLD_ONLY.some(k => e[k] != null)) return false;
  if (!force) {
    if (e.age && (S.age < e.age[0] || S.age > e.age[1])) return false;
    if (e.once && S.done[e.id]) return false;
    if (e.cd && S.cd[e.id] != null && S.age - S.cd[e.id] < e.cd) return false;
  }
  if (e.need && !anyFlag(S, e.need)) return false;
  if (e.not && anyFlag(S, e.not)) return false;
  if (e.all && !e.all.every(k => S.flags[k])) return false;
  return usableOpts(e, S, world).length > 0;
}

function words(world, S, ctx) {
  return Object.assign({}, world.words, {
    name: S.name, npc: ctx.npc, ago: ctx.pa != null ? Math.max(1, S.age - ctx.pa) : '', prev: ctx.npc, pay: ctx.pay
  });
}
export function fill(s, world, S, ctx) {
  const W = words(world, S, ctx || {});
  return clean(String(s || '').replace(/\{(\w+)\}/g, (m, k) => (W[k] != null ? W[k] : '')));
}

export function cardFromEvent(e, S, world, rng, ctx = {}, level) {
  ctx = Object.assign({}, ctx);
  if (!ctx.npc) ctx.npc = rng.pick(world.names.npc);
  if (ctx.r0 == null) ctx.r0 = S.realm | 0;
  const opts = usableOpts(e, S, world);
  const payOpt = opts.find(x => x.o.pay);
  if (payOpt) ctx.pay = `${payOpt.o.pay} ${world.words.cur}`;
  return {
    id: e.id, src: 'evd', level: level || e.level || 'normal', ctx,
    title: fill(e.t, world, S, ctx), text: fill(e.x, world, S, ctx),
    opts: opts.map(({ o, i }) => ({ i, t: fill(o.t, world, S, ctx), s: o.s ? fill(o.s, world, S, ctx) : '', odds: o.chance ? oddsOf(o, S, ctx) : null }))
  };
}

function oddsOf(o, S, ctx) {
  let p = o.chance[0];
  if (o.grow) p = Math.max(0.12, Math.min(0.95, p + ((S.realm | 0) - (ctx.r0 | 0)) * 0.22));
  return p;
}

// ผลของค่า e:{...} ตามความหมายเดิม (story.js eff) · คืนรายการข้อความผล
export function applyEff(e, S, world) {
  const out = [];
  if (!e) return out;
  const L = world.statNames;
  for (const k in e) {
    const v = e[k];
    if (!v || typeof v !== 'number') continue;
    if (k === 'pw') { const d = Math.round(Math.max(Math.abs(S.power * v), v > 0 ? 3 : 0)) * Math.sign(v); S.power = Math.max(0, S.power + d); out.push(`${L.pw} ${v > 0 ? '+' : ''}${Math.round(v * 100)}%`); }
    else if (k === 'mp') { const d = Math.round(Math.max(Math.abs(S.money * v), v > 0 ? 200 : 0)) * Math.sign(v); S.money = Math.max(0, S.money + d); out.push(`${L.money} ${d > 0 ? '+' : ''}${d.toLocaleString('th-TH')}`); }
    else if (k === 'hp') { S.hp = Math.max(1, Math.min(S.maxHp, S.hp + v)); out.push(`${L.hp} ${v > 0 ? '+' : ''}${v}`); }
    else if (k in L && typeof S[k] === 'number') { S[k] += v; out.push(`${L[k]} ${v > 0 ? '+' : ''}${v}`); }
  }
  return out;
}

function queueNext(S, rng, nx, ctx) {
  if (!nx) return;
  const [id, a, b] = nx;
  if (S.edq.length >= 12 || S.edq.some(q => q.id === id)) return;
  S.edq.push({ id, at: S.age + rng.int(a || 1, b || a || 3), ctx: { npc: ctx.npc, pa: S.age, r0: ctx.r0 } });
}

// ผู้เล่นเลือกตัวเลือก (ดัชนีในการ์ด) → คิดผล · คืน {text, eff[], ok}
export function resolve(card, k, S, world, rng, evd) {
  const e = evd.byId[card.id];
  const opt = card.opts[k];
  if (!e || !opt) return { text: '', eff: [], ok: null };
  const o = e.o[opt.i];
  const ctx = card.ctx || {};
  S.done[e.id] = 1; S.cd[e.id] = S.age;
  if (o.pay) S.money = Math.max(0, (+S.money || 0) - o.pay);
  let eff = [], text = o.log ? fill(o.log, world, S, ctx) : '', ok = null;
  if (o.chance) {
    ok = rng.chance(oddsOf(o, S, ctx));
    eff = applyEff(ok ? o.chance[1] : o.chance[2], S, world);
    const lg = ok ? o.chance[3] : o.chance[4];
    if (lg) text = fill(lg, world, S, ctx);
    if (!ok && o.nextF) queueNext(S, rng, o.nextF, ctx);
  }
  eff = eff.concat(applyEff(o.e, S, world));
  if (o.set) for (const f of String(o.set).split(',')) S.flags[f.trim()] = 1;
  if (ok !== false) queueNext(S, rng, o.next, ctx);
  else if (!o.nextF) queueNext(S, rng, o.next, ctx);
  if (!text) text = opt.t;
  return { text, eff, ok };
}

// สุ่มเรื่องปีนี้ (โอกาสต่อปีของแต่ละเรื่อง) · คืนการ์ดไม่เกิน max
export function rollYear(S, world, rng, evd, max = 2) {
  const hits = [];
  for (const e of evd.all) {
    if (e.root || !eligible(e, S, world)) continue;
    if (rng.chance(e.p == null ? 0.05 : e.p)) hits.push(e);
  }
  for (let i = hits.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [hits[i], hits[j]] = [hits[j], hits[i]]; }
  return hits.slice(0, max).map(e => cardFromEvent(e, S, world, rng));
}

// ภาคต่อที่ถึงเวลา · เรื่องที่ไม่มีแล้ว/ไม่ผ่านเงื่อนไข ทิ้ง
export function dueFollowups(S, world, rng, evd) {
  const out = [];
  S.edq = (S.edq || []).filter(q => {
    if (q.at > S.age) return true;
    const e = evd.byId[q.id];
    if (e && eligible(e, S, world, { force: true })) out.push(cardFromEvent(e, S, world, rng, q.ctx));
    return false;
  });
  return out;
}
