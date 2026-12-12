// คิวเหตุการณ์ตัวเดียวของทั้งเกม (SPEC ข้อ 2) · ไม่แตะ DOM · เวลาส่งเข้ามาเอง (เทสต์ได้)
// ระดับ: small = ลงบันทึกเลย ไม่เข้าคิว · normal = ≤ NORMAL_PER_YEAR ต่อปี · big = แซงคิว · chain = ภาคต่อทันที (ไม่นับงบปี)
export const NORMAL_PER_YEAR = 2;
export const CALM_MS = 1600;
const RANK = { big: 0, chain: 1, normal: 2 };

export class Queue {
  constructor() {
    this.items = [];
    this.age = 0;
    this.normalsThisYear = 0;
    this.busyUntil = 0;    // มินิเกม/ฉากเต็มจอ ถือคิวไว้
    this.busy = false;
    this.lastClose = -Infinity;
  }
  newYear(age) { this.age = age; this.normalsThisYear = 0; }
  has(id) { return this.items.some(c => c.id === id); }
  // คืน true ถ้ารับเข้าคิว
  push(card) {
    if (!card || card.level === 'small') return false;
    if (card.id && this.has(card.id)) return false;
    card.level = RANK[card.level] == null ? 'normal' : card.level;
    if (card.level === 'normal' && card.notBefore == null) card.notBefore = this.age;
    this.items.push(card);
    this.items.sort((a, b) => RANK[a.level] - RANK[b.level]);
    return true;
  }
  setBusy(on, now) { this.busy = !!on; if (!on) this.lastClose = now; }
  closed(now) { this.lastClose = now; }
  calm(now) { return !this.busy && now - this.lastClose >= CALM_MS; }
  // หยิบเรื่องถัดไปที่แสดงได้ตอนนี้ (หรือ null)
  next(now) {
    if (!this.calm(now)) return null;
    for (let i = 0; i < this.items.length; i++) {
      const c = this.items[i];
      if (c.level === 'normal') {
        if (this.normalsThisYear >= NORMAL_PER_YEAR || c.notBefore > this.age) continue;
        this.normalsThisYear++;
      }
      this.items.splice(i, 1);
      return c;
    }
    return null;
  }
  // เรื่องปกติที่เกินงบปีนี้ เลื่อนไปปีหน้า
  deferRemaining() { for (const c of this.items) if (c.level === 'normal' && c.notBefore <= this.age) c.notBefore = this.age + 1; }
  pendingBlocking() { return this.items.some(c => c.level !== 'normal' || (c.notBefore <= this.age && this.normalsThisYear < NORMAL_PER_YEAR)); }
  clear() { this.items = []; }
  toJSON() { return { items: this.items.map(c => ({ ...c, run: undefined })), age: this.age, normalsThisYear: this.normalsThisYear }; }
}
