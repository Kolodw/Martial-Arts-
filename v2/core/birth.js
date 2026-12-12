// สุ่มกำเนิด: ทุกโลกส่งตารางมา (world.birth) แกนสุ่มให้เหมือนกันหมด
// ตาราง = { id, label, pick: 1 | [{w,v}] (จำนวนที่สุ่ม), items: [{ w, n, d, eff:{...}, train, life, flag, bad, not:['id'] }] }
// eff: money power hp maxHp int cha karma fame (บวกตรงๆ) · train = ตัวคูณการฝึก · life = อายุขัย +ปี

function weighted(list, rng) {
  const tot = list.reduce((a, x) => a + (x.w || 1), 0);
  let r = rng.next() * tot;
  for (const x of list) { r -= x.w || 1; if (r <= 0) return x; }
  return list[list.length - 1];
}

export function rollBirth(tables, rng) {
  const out = [];
  for (const T of tables || []) {
    const n = typeof T.pick === 'number' ? T.pick : weighted(T.pick || [{ w: 1, v: 1 }], rng).v;
    const got = [];
    for (let k = 0; k < n; k++) {
      const pool = T.items.filter(x => !got.includes(x) && !got.some(g => (g.not || []).includes(x.id) || (x.not || []).includes(g.id)));
      if (!pool.length) break;
      got.push(weighted(pool, rng));
    }
    if (got.length) out.push({ table: T.id, label: T.label, items: got.map(x => ({ id: x.id, n: x.n, d: x.d, bad: !!x.bad })) });
    else if (T.none) out.push({ table: T.id, label: T.label, items: [{ id: '', n: T.none, d: '', bad: false }] });
  }
  return out;
}

export function applyBirth(S, rolled, tables) {
  S.birth = rolled;
  S.train = 1; S.lifeBonus = 0;
  for (const r of rolled) {
    const T = (tables || []).find(t => t.id === r.table);
    for (const it of r.items) {
      const x = T && T.items.find(i => i.id === it.id);
      if (!x) continue;
      for (const k in x.eff || {}) {
        if (k === 'maxHp') { S.maxHp = Math.max(30, S.maxHp + x.eff[k]); S.hp = S.maxHp; }
        else if (typeof S[k] === 'number') S[k] = Math.max(k === 'karma' ? -999 : 0, S[k] + x.eff[k]);
      }
      if (x.train) S.train *= x.train;
      if (x.life) S.lifeBonus += x.life;
      if (x.flag) for (const f of String(x.flag).split(',')) S.flags[f.trim()] = 1;
    }
  }
  S.train = Math.round(S.train * 100) / 100;
}
