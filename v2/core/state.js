// สถานะชีวิต + เซฟ · เซฟเดียว มีเลขรุ่น (VER) ไว้ย้ายข้อมูลเมื่อโครงเปลี่ยน
import { rollBirth, applyBirth } from './birth.js';
export const SAVE_KEY = 'n1v2_save';
export const VER = 1;
const FEED_MAX = 240;

export function newLife(world, rng, seed) {
  const g = rng.chance(0.5) ? 'm' : 'f';
  const S = {
    v: VER, world: world.id, seed, rs: seed,
    name: rng.pick(world.names[g]), gender: g,
    age: 0, alive: true, cause: '',
    hp: 100, maxHp: 100, power: 10, realm: 0,
    fame: 0, karma: 0, int: rng.int(3, 8), cha: rng.int(3, 8), money: rng.int(20, 120),
    flags: {}, done: {}, cd: {}, edq: [],
    feed: [], story: [],
    look: world.look(rng, g),
    pose: 'stand', year: { age: 0, normal: 0 }, pending: null
  };
  applyBirth(S, rollBirth(world.birth, rng), world.birth);
  world.init?.(S, rng);
  return S;
}

export function addFeed(S, entry) {
  S.feed.push({ age: S.age, ...entry });
  if (S.feed.length > FEED_MAX) S.feed.splice(0, S.feed.length - FEED_MAX);
}

export function save(S, store = globalThis.localStorage) {
  try { store.setItem(SAVE_KEY, JSON.stringify(S)); return true; } catch (e) { return false; }
}
export function load(store = globalThis.localStorage) {
  try {
    const S = JSON.parse(store.getItem(SAVE_KEY) || 'null');
    if (!S || typeof S !== 'object') return null;
    return migrate(S);
  } catch (e) { return null; }
}
export function clear(store = globalThis.localStorage) { try { store.removeItem(SAVE_KEY); } catch (e) {} }

function migrate(S) {
  // ตัวอย่างการย้ายรุ่น: if (S.v === 1) { ...; S.v = 2 }
  if (S.v !== VER) return null;
  return S;
}
