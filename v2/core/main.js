// เริ่มเกม v2: โหลดโลก → หน้าเกิด → เดินปี → การ์ด → จบชีวิต
import { world } from '../worlds/murim.js';
import { makeEVD, resolve } from './events.js';
import { makeRng, newSeed } from './rng.js';
import { newLife, addFeed, save, load, clear } from './state.js';
import { Queue } from './queue.js';
import { yearTick } from './loop.js';
import { makeScene } from './scene.js';
import { hooks } from './hooks.js';
import * as U from './ui.js';

const SPEED = { 1: 1600, 2: 800 };
let S = null, rng = null, cur = null, paused = false, speed = 1, timer = 0;
const queue = new Queue();
const evd = makeEVD();

// ชุดข้อมูลเดิมเรียก EVD.pack(...) เอง → ให้ชี้มาที่ตัวอ่านของ v2
window.EVD = evd;
function loadPack(name) {
  return new Promise(res => { const s = document.createElement('script'); s.src = `../w/${name}.js`; s.onload = s.onerror = () => res(); document.head.appendChild(s); });
}

const scene = makeScene(U.$('scene'));

function persist() { if (S) { S.rs = rng.s; S.q = queue.items; save(S); } }

// ---------- หน้าเกิด ----------
let cand = null;
function birthScreen() {
  const seed = newSeed();
  rng = makeRng(seed);
  cand = newLife(world, rng, seed);
  U.$('bName').textContent = cand.name;
  const box = U.$('bRolls'); box.textContent = '';
  box.append(U.rollList(cand.birth));
  U.show('sBirth');
}
U.$('bRe').addEventListener('click', birthScreen);
U.$('bGo').addEventListener('click', () => {
  S = cand; cand = null;
  queue.clear(); queue.newYear(0);
  const fam = S.birth.find(b => b.table === 'family')?.items[0]?.n || '';
  const era = S.birth.find(b => b.table === 'era')?.items[0]?.n || '';
  addFeed(S, { k: 'line', t: `${S.name} ลืมตาดูโลกใน${fam}${era ? ' · ' + era : ''}` });
  for (const b of S.birth) if (b.table === 'bone' || b.table === 'trait') for (const it of b.items) if (it.id) addFeed(S, { k: 'small', t: `${b.label}: ${it.n}${it.d ? ' — ' + it.d : ''}` });
  hooks.emit('life', S);
  startGame();
});

// ---------- เล่น ----------
function startGame() {
  U.resetFeed(); U.show('sGame'); U.paintIcons(); scene.fit();
  scene.set({ bg: world.bg.default, look: S.look, age: S.age });
  U.$('place').textContent = 'เขาหัวซาน';
  scene.label(`ฉาก${world.name} ${S.name} อายุ ${S.age}`);
  render();
  if (S.pending) present(S.pending, true);
  persist();
  schedule();
}
function render() { U.renderTop(S, world); U.renderFeed(S); scene.set({ age: S.age, look: S.look }); }
function schedule() { clearTimeout(timer); timer = setTimeout(step, SPEED[speed]); }
function step() {
  if (!S || !S.alive) return;
  if (!paused && !cur) {
    const c = queue.next(performance.now());
    if (c) present(c);
    else if (!queue.pendingBlocking()) { queue.deferRemaining(); yearTick(S, world, rng, evd, queue); render(); persist(); }
  }
  schedule();
}
function present(c, resumed) {
  cur = c; S.pending = c;
  if (c.level === 'big') scene.mood('train', 4000);
  U.showCard(c, S, k => pick(k));
  hooks.emit('card', c);
  if (!resumed) persist();
}
function pick(k) {
  const c = cur, opt = c.opts[k];
  const r = c.src === 'sys' ? world.resolveSys(c, k, S, rng) : resolve(c, k, S, world, rng, evd);
  hooks.emit('picked', { card: c, opt, res: r });
  S.story.push({ age: S.age, t: c.title, p: opt.t });
  if (!S.alive) { S.pending = null; cur = null; persist(); return endScreen(); }
  addFeed(S, { k: 'line', t: c.title });
  addFeed(S, { k: 'pick', t: opt.t });
  if (r.text && r.text !== opt.t) addFeed(S, { k: 'line', t: r.text });
  if (r.eff && r.eff.length) addFeed(S, { k: 'eff', t: r.eff.join(' · ') });
  scene.mood(r.mood || (r.ok === true ? 'joy' : r.ok === false ? 'hurt' : 'stand'));
  S.pending = null; persist(); render();
  U.showResult(c, r, () => { cur = null; U.clearDock(); queue.closed(performance.now()); persist(); });
}

// ---------- จบชีวิต ----------
function endScreen() {
  clearTimeout(timer);
  hooks.emit('death', S);
  const sum = world.summary(S), b = U.$('endBody');
  b.textContent = '';
  b.append(U.el('p', 'mut', 'จบชีวิตหนึ่ง'), U.el('h1', 'hero', sum.title), U.el('p', 'rk', sum.line), U.kv(sum.stats));
  if (S.story.length) {
    const box = U.el('div', 'roll'); box.append(U.el('div', 'lb', 'ทางที่คุณเลือก'));
    for (const x of S.story.slice(-8)) { const d = U.el('div', 'it'); d.append(U.el('b', '', `อายุ ${x.age} · ${x.t}`), U.el('small', '', x.p)); box.append(d); }
    b.append(box);
  }
  const btns = U.el('div', 'btns'), go = U.el('button', 'go', 'เกิดใหม่');
  go.type = 'button'; go.addEventListener('click', () => { clear(); S = null; birthScreen(); });
  btns.append(go); b.append(btns);
  U.show('sEnd');
  persist();
}

// ---------- แถบล่าง ----------
U.$('play').addEventListener('click', () => {
  paused = !paused;
  U.$('playT').textContent = paused ? 'เล่นต่อ' : 'หยุด';
  U.$('play').setAttribute('aria-label', paused ? 'เดินเวลาต่อ' : 'หยุดเวลา');
  const i = U.$('play').querySelector('[data-i]'); i.dataset.i = paused ? 'play' : 'pause'; i.textContent = ''; U.paintIcons(U.$('play'));
});
for (const b of document.querySelectorAll('[data-p]')) b.addEventListener('click', () => panel(b.dataset.p));
U.$('panel').addEventListener('click', e => { if (e.target.id === 'panel') U.closePanel(); });
addEventListener('keydown', e => { if (e.key === 'Escape') U.closePanel(); });

function panel(p) {
  if (!S) return;
  if (p === 'char') U.openPanel(S.name, b => {
    b.append(U.el('p', 'rk', `${world.realmName(S)} · อายุ ${S.age}`),
      U.kv([['ชีวิต', `${S.hp}/${S.maxHp}`], ['วรยุทธ์', S.power], ['ชื่อเสียง', S.fame], ['กรรม', S.karma], ['ปัญญา', S.int], ['เสน่ห์', S.cha], ['เงิน', `${S.money} ${world.words.cur}`], ['การฝึก', `×${S.train}`]]),
      U.rollList(S.birth));
  });
  if (p === 'story') U.openPanel('เรื่องของฉัน', b => {
    if (!S.story.length) b.append(U.el('p', 'note', 'ยังไม่ได้เลือกเรื่องสำคัญ'));
    const box = U.el('div', 'roll');
    for (const x of S.story.slice().reverse()) { const d = U.el('div', 'it'); d.append(U.el('b', '', `อายุ ${x.age} · ${x.t}`), U.el('small', '', x.p)); box.append(d); }
    if (S.story.length) b.append(box);
  });
  if (p === 'goal') U.openPanel('เป้าหมาย', b => {
    b.append(U.el('p', '', world.goal(S)), U.el('p', 'note', `ความคืบหน้า ${Math.round(world.progress(S) * 100)}% · ฝึกทุกปีโดยอัตโนมัติ · เรื่องที่เลือกเพิ่มหรือลดได้`));
    const box = U.el('div', 'roll');
    world.realms.forEach((r, i) => box.append(U.el('div', 'it' + (i === (S.realm | 0) ? '' : ''), `${i <= S.realm ? '■' : '□'} ${r.n}`)));
    b.append(box);
  });
  if (p === 'menu') U.openPanel('เมนู', b => {
    const sp = U.el('button', 'go ghost', `ความเร็ว ×${speed} (แตะเพื่อเปลี่ยน)`); sp.type = 'button';
    sp.addEventListener('click', () => { speed = speed === 1 ? 2 : 1; sp.textContent = `ความเร็ว ×${speed} (แตะเพื่อเปลี่ยน)`; });
    const nw = U.el('button', 'go ghost', 'เริ่มชีวิตใหม่ (ชีวิตนี้จะหายไป)'); nw.type = 'button';
    nw.addEventListener('click', () => { if (nw.dataset.sure) { U.closePanel(); clearTimeout(timer); clear(); S = null; cur = null; queue.clear(); U.clearDock(); birthScreen(); } else { nw.dataset.sure = 1; nw.textContent = 'แตะอีกครั้งเพื่อยืนยัน'; } });
    const back = U.el('a', 'go ghost', 'กลับเวอร์ชันคลาสสิก'); back.href = '/';
    b.append(sp, nw, back, U.el('p', 'note', 'เวอร์ชันใหม่กำลังทดลอง: มีโลกยุทธภพโลกเดียว ภาพเป็นภาพชั่วคราว'));
  });
}

// ---------- เริ่ม ----------
(async function boot() {
  await Promise.all(world.dataPacks.map(loadPack));
  evd.pack('v2-' + world.id, world.events);
  const saved = load();
  if (saved && saved.world === world.id) {
    S = saved; rng = makeRng(S.rs || S.seed);
    queue.items = S.q || []; queue.newYear(S.age); queue.normalsThisYear = 2;
    if (S.alive) return startGame();
    return endScreen();
  }
  birthScreen();
})();
window._v2 = { get S() { return S; }, queue, evd, hooks, world };
