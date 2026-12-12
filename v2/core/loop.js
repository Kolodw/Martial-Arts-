// เดินปี: อายุ → โลกคิดค่าประจำปี → ภาคต่อที่ถึงเวลา → สุ่มเรื่องใหม่ (ไม่เกินงบปี) · ไม่แตะ DOM
import { addFeed } from './state.js';
import { NORMAL_PER_YEAR } from './queue.js';
import { dueFollowups, rollYear } from './events.js';
import { hooks } from './hooks.js';

export function yearTick(S, world, rng, evd, queue) {
  if (!S.alive) return;
  S.age++;
  queue.newYear(S.age);
  const y = world.yearly(S, rng) || {};
  for (const t of y.lines || []) addFeed(S, { k: 'small', t });
  for (const c of y.cards || []) queue.push(c);
  if (S.alive) {
    for (const c of dueFollowups(S, world, rng, evd)) queue.push(c);
    const waiting = queue.items.filter(c => c.level === 'normal' && c.notBefore <= S.age).length;
    const room = Math.max(0, NORMAL_PER_YEAR - waiting);
    if (room) for (const c of rollYear(S, world, rng, evd, room)) queue.push(c);
  }
  hooks.emit('year', S);
}
