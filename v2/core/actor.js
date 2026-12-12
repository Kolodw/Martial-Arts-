// แม่แบบตัวละคร 16×30 (SPEC ข้อ 1) · ทุกโลกใช้แม่แบบเดียว · ผม/ชุดลงสีจากพาเลตตอนวาด
// h ผม · s ผิว · e ตา · r ชุด · R เงาชุด · t ขลิบ · b เข็มขัด · l ขา · k รองเท้า · . ว่าง
import { C, ROBES, HAIRS } from './pal.js';

const BASE = [
  '................',
  '......hhhh......',
  '....hhhhhhhh....',
  '...hhhhhhhhhh...',
  '...hhsssssshh...',
  '...hssssssssh...',
  '...hsesssessh...',
  '....ssssssss....',
  '....ssssssss....',
  '.....ssssss.....',
  '......ssss......',
  '....trrrrrrt....',
  '...rrrtrrtrrr...',
  '..rrrrrttrrrrr..',
  '..rrrrrttrrrrr..',
  '..rRrrrttrrrRr..',
  '..rR.rrttrr.Rr..',
  '..s..bbbbbb..s..',
  '.....rrrrrr.....',
  '.....rrRRrr.....',
  '....rrrRRrrr....',
  '....rrRRRRrr....',
  '....rRR..RRr....',
  '.....ll..ll.....',
  '.....ll..ll.....',
  '.....ll..ll.....',
  '.....ll..ll.....',
  '.....ll..ll.....',
  '....kkk..kkk....',
  '................'
];
// ผมยาว (หญิง/เลือกได้): เติมผมลงไหล่หลัง
const LONG = { 7: [[3, 'h'], [12, 'h']], 8: [[3, 'h'], [12, 'h']], 9: [[3, 'h'], [4, 'h'], [11, 'h'], [12, 'h']], 10: [[3, 'h'], [4, 'h'], [11, 'h'], [12, 'h']] };

function grid(look, pose, frame) {
  let g = BASE.map(r => r.split(''));
  if (look.long) for (const y in LONG) for (const [x, c] of LONG[y]) if (g[y][x] === '.') g[y][x] = c;
  const set = (x, y, c) => { if (g[y] && x >= 0 && x < 16) g[y][x] = c; };
  if (pose === 'joy' || pose === 'train') {
    // แขนชูขึ้น: เอามือข้างตัวออก วาดแขนเสื้อ+มือเหนือไหล่
    set(2, 17, '.'); set(13, 17, '.'); set(2, 16, '.'); set(13, 16, '.'); set(3, 16, '.'); set(12, 16, '.');
    for (const y of [11, 12]) { set(2, y, 'r'); set(13, y, 'r'); }
    set(2, 10, 's'); set(13, 10, 's');
    if (pose === 'train') { set(2, 9, 's'); set(13, 9, 's'); }
  }
  if (pose === 'sad') { set(5, 6, 's'); set(10, 6, 's'); set(5, 7, 'e'); set(10, 7, 'e'); }
  if (pose === 'hurt') { set(5, 6, 'e'); set(10, 6, 'e'); set(6, 6, 'e'); set(9, 6, 'e'); }
  // หายใจ: เฟรม 1 ยกศีรษะขึ้น 1 พิกเซล (เฉพาะท่ายืน)
  if (frame && pose === 'stand') { for (let i = 0; i < 10; i++) g[i] = g[i + 1].slice(); }
  return g;
}

export function drawActor(ctx, x, y, look, { pose = 'stand', frame = 0, age = 20 } = {}) {
  const robe = ROBES[look.robe] || ROBES.blue;
  const hair = age >= 60 ? HAIRS.white : (HAIRS[look.hair] || HAIRS.black);
  const col = { h: hair, s: C.skin, e: C.eye, r: robe[0], R: robe[1], t: look.robe === 'white' ? C.red : C.gold, b: C.legs, l: C.legs, k: C.shoe };
  const g = grid(look, pose, frame);
  const ox = Math.round(x - 8) + (pose === 'hurt' ? 1 : 0), oy = Math.round(y - 30) - (pose === 'joy' && frame ? 1 : 0);
  for (let j = 0; j < 30; j++) for (let i = 0; i < 16; i++) {
    const c = col[g[j][i]];
    if (c) { ctx.fillStyle = c; ctx.fillRect(ox + i, oy + j, 1, 1); }
  }
}

export const ACTOR_W = 16, ACTOR_H = 30;
if (BASE.some(r => r.length !== 16) || BASE.length !== 30) throw new Error('แม่แบบตัวละครต้อง 16×30');
