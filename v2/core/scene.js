// ฉากพิกเซล 192×84 · ขยายเป็นจำนวนเต็มเท่านั้น (SPEC ข้อ 1) · ชั้น: ฉากหลัง → ตัวละคร
// ไม่วน rAF ทุกเฟรม: วาดใหม่เมื่อมีอะไรเปลี่ยน + เฟรมหายใจทุก 700 ms ตอนหน้าจอเปิดอยู่
import { drawActor } from './actor.js';

export const SW = 192, SH = 84;

export function makeScene(box) {
  const cv = document.createElement('canvas');
  cv.width = SW; cv.height = SH;
  cv.className = 'px';
  cv.setAttribute('role', 'img');
  box.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const imgs = {};
  let st = { bg: '', look: null, pose: 'stand', age: 20, frame: 0 }, timer = 0, poseUntil = 0;

  function img(src) {
    if (!src) return null;
    if (!imgs[src]) { const im = new Image(); im.onload = draw; im.src = src; imgs[src] = im; }
    return imgs[src].complete && imgs[src].naturalWidth ? imgs[src] : null;
  }
  function fit() {
    const w = box.clientWidth;
    if (!w) return;
    // ขยายเต็มจำนวน: เลือกค่าที่เต็มกรอบ ยอมตัดขอบได้ไม่เกิน 30%
    const up = Math.ceil(w / SW), k = Math.max(1, (up * SW - w) / (up * SW) <= 0.3 ? up : Math.floor(w / SW));
    cv.style.width = SW * k + 'px';
    cv.style.height = SH * k + 'px';
    box.style.height = SH * k + 'px';
  }
  function draw() {
    ctx.fillStyle = '#15112E'; ctx.fillRect(0, 0, SW, SH);
    const bg = img(st.bg);
    if (bg) ctx.drawImage(bg, 0, 0);
    if (st.look) drawActor(ctx, 96, 79, st.look, { pose: st.pose, frame: st.frame, age: st.age });
  }
  function tick() {
    clearTimeout(timer);
    if (Date.now() > poseUntil && st.pose !== 'stand') st.pose = 'stand';
    st.frame ^= 1;
    if (!document.hidden) draw();
    timer = setTimeout(tick, 700);
  }
  try { new ResizeObserver(fit).observe(box); } catch (e) { addEventListener('resize', fit); }
  fit(); tick();
  return {
    set(o) { Object.assign(st, o); draw(); },
    mood(pose, ms = 2600) { st.pose = pose; poseUntil = Date.now() + ms; draw(); },
    label(t) { cv.setAttribute('aria-label', t); },
    fit
  };
}
