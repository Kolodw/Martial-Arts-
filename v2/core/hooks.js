// จุดเกาะกลางของแกน: ระบบใหม่ต่อที่นี่ ห้ามห่อฟังก์ชันของแกนทับ
// on('year'|'life'|'death'|'picked'|'card', ชื่อ, fn) · ทุกตัวรันแยก try/catch
const L = {};
export const hooks = {
  on(ev, name, fn) { (L[ev] = L[ev] || []).push({ name, fn }); },
  off(name) { for (const k in L) L[k] = L[k].filter(h => h.name !== name); },
  emit(ev, ...a) { for (const h of L[ev] || []) { try { h.fn(...a); } catch (e) { console.error('[hook]', ev, h.name, e); } } },
  list() { const o = {}; for (const k in L) o[k] = L[k].map(h => h.name); return o; }
};
