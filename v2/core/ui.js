// วาดหน้าจอจากสถานะ · ข้อความทุกชิ้นใส่ด้วย textContent (ข้อมูลเหตุการณ์อาจมาจากผู้เล่นในอนาคต)
import { icon } from './icons.js';

export const $ = id => document.getElementById(id);
export function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
export function show(id) { for (const s of document.querySelectorAll('.scr')) s.classList.toggle('on', s.id === id); $('nav').style.display = id === 'sGame' ? '' : 'none'; }
export function paintIcons(root = document) { for (const n of root.querySelectorAll('[data-i]')) if (!n.firstChild) n.innerHTML = icon(n.dataset.i, n.closest('.main') ? 20 : 18); }

export function renderTop(S, world) {
  document.documentElement.style.setProperty('--acc', world.accent);
  $('gName').textContent = S.name;
  $('gAge').textContent = `อายุ ${S.age}`;
  $('gRank').textContent = world.realmName(S);
  $('hpB').style.width = Math.round(100 * S.hp / S.maxHp) + '%';
  $('prB').style.width = Math.round(100 * world.progress(S)) + '%';
  $('goal').textContent = world.goal(S);
  if (!$('ava').firstChild) $('ava').innerHTML = icon('person', 24);
  if (!$('icHp').firstChild) { $('icHp').innerHTML = icon('heart', 12); $('icPr').innerHTML = icon('star', 12); }
}

let shownFeed = 0, lastAge = null;
export function resetFeed() { $('feed').textContent = ''; shownFeed = 0; lastAge = null; }
export function renderFeed(S) {
  const f = $('feed');
  if (shownFeed > S.feed.length) resetFeed();
  for (; shownFeed < S.feed.length; shownFeed++) {
    const x = S.feed[shownFeed];
    if (x.age !== lastAge) { f.appendChild(el('div', 'yr', `อายุ ${x.age}`)); lastAge = x.age; }
    f.appendChild(el('p', 'ln ' + (x.k || ''), x.k === 'pick' ? `คุณเลือก: ${x.t}` : x.t));
  }
  // เก็บแค่ 160 บรรทัดล่าสุดในหน้า
  while (f.childElementCount > 160) f.removeChild(f.firstChild);
  f.scrollTop = f.scrollHeight;
}

export function showCard(card, S, onPick) {
  const d = $('dock'); d.textContent = '';
  const c = el('div', 'card' + (card.level === 'big' ? ' big' : ''));
  const meta = el('div', 'meta'); meta.append(el('i'), el('span', '', card.level === 'big' ? `อายุ ${S.age} · เรื่องสำคัญ · ระบบไม่เลือกแทน` : `อายุ ${S.age} · เหตุการณ์ปีนี้`));
  c.append(meta, el('h2', '', card.title));
  if (card.text) c.append(el('p', '', card.text));
  const opts = el('div', 'opts');
  card.opts.forEach((o, k) => {
    const b = el('button', 'opt'); b.type = 'button';
    b.append(el('b', '', o.t));
    const hint = [o.s, o.odds != null ? `โอกาส ${Math.round(o.odds * 100)}%` : ''].filter(Boolean).join(' · ');
    if (hint) b.append(el('small', '', hint));
    b.addEventListener('click', () => onPick(k), { once: true });
    opts.append(b);
  });
  c.append(opts); d.append(c);
  opts.querySelector('button')?.focus({ preventScroll: true });
}

export function showResult(card, res, onNext) {
  const d = $('dock'); d.textContent = '';
  const c = el('div', 'card res');
  const meta = el('div', 'meta');
  const tag = el('span', 'tag' + (res.ok === true ? ' ok' : res.ok === false ? ' bad' : ''), res.ok === true ? 'สำเร็จ' : res.ok === false ? 'พลาด' : 'ผลที่ตามมา');
  meta.append(tag, el('span', '', card.title));
  c.append(meta);
  if (res.text) c.append(el('p', '', res.text));
  if (res.eff && res.eff.length) c.append(el('div', 'effs', res.eff.join(' · ')));
  const b = el('button', 'go', 'ไปต่อ'); b.type = 'button';
  b.addEventListener('click', onNext, { once: true });
  c.append(b); d.append(c);
  b.focus({ preventScroll: true });
}
export function clearDock() { $('dock').textContent = ''; }

export function openPanel(title, build) {
  const p = $('panel'), body = $('panelBody');
  body.textContent = '';
  body.append(el('h2', '', title));
  build(body);
  const close = el('button', 'go ghost', 'ปิด'); close.type = 'button';
  close.addEventListener('click', closePanel);
  body.append(close);
  p.classList.add('on');
  close.focus({ preventScroll: true });
}
export function closePanel() { $('panel').classList.remove('on'); }

export function kv(pairs) {
  const g = el('div', 'kv');
  for (const [k, v] of pairs) { const d = el('div'); d.append(el('span', '', k), el('b', '', String(v))); g.append(d); }
  return g;
}

export function rollList(birth) {
  const wrap = el('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  for (const r of birth || []) {
    const box = el('div', 'roll');
    box.append(el('div', 'lb', r.label));
    for (const it of r.items) { const d = el('div', 'it' + (it.bad ? ' bad' : '')); d.append(el('b', '', it.n)); if (it.d) d.append(el('small', '', it.d)); box.append(d); }
    wrap.append(box);
  }
  return wrap;
}
