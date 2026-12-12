// สุ่มแบบมีเมล็ด: ชีวิตเดียวกันเล่นซ้ำได้ · เทสต์ได้ · สถานะเก็บใน S.rs (เซฟไปด้วย)
export function makeRng(state) {
  const r = {
    s: state >>> 0 || 1,
    next() { let t = (r.s = (r.s + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; },
    int(a, b) { return a + Math.floor(r.next() * (b - a + 1)); },
    pick(arr) { return arr[Math.floor(r.next() * arr.length)]; },
    chance(p) { return r.next() < p; }
  };
  return r;
}
export function newSeed() { return (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0; }
