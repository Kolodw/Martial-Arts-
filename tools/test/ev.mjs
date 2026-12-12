// 🧪 ตรวจเหตุการณ์ข้อมูลทุกชุด (w/evp-*.js) แบบไม่ต้องเปิดเบราว์เซอร์ — check.mjs เรียกให้เอง
//  id ซ้ำ · ภาคต่อ (next/nextF) ชี้ไปเรื่องที่ไม่มี · chance ไม่ครบ [โอกาส,ผลสำเร็จ,ผลพลาด,log สำเร็จ,log พลาด] · คีย์ผลแปลก
//  {ตัวแทน} ที่ไม่รู้จัก · โลกที่ไม่มีจริง · ชุดใน FILES ของ evd.js ที่ไม่มีไฟล์ · เรื่อง root ที่ไม่มีใครชี้มา (ไม่มีทางเกิด)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = new Set(['murim', 'xian', 'god', 'mw', 'sky', 'soul', 'beast']), PH = new Set(['npc', 'cur', 'law', 'home', 'pw', 'sect', 'big', 'prev', 'ago', 'pvM', 'pvA', 'pvV', 'pvR', 'pvL', 'pvD', 'sp', 'fac', 'mst']); // pv* = ชื่อที่ผู้สร้างภพตั้ง (pv.js ใส่ลง WN)
const EK = new Set(['pw', 'hp', 'mp', 'fame', 'karma', 'int', 'cha']);
const all = [], err = [], warn = [];
const MG = new Set((fs.readFileSync(path.join(root, 'w/wmg.js'), 'utf8').match(/^ (\w+):\{n:'/gm) || []).map(x => x.trim().split(':')[0]));
// มินิเกมแดนเทพ (godx2/godx3 ลงทะเบียนแบบ G2.ชื่อ={n:…}) ใช้กับ fx:'gdmg'
const GMG = new Set(['w/godx2.js', 'w/godx3.js'].flatMap(f => { try { return (fs.readFileSync(path.join(root, f), 'utf8').match(/G2\.(\w+)=\{n:'/g) || []).map(x => x.slice(3).split('=')[0]) } catch (e) { return [] } }));
const ctx = { setTimeout() {}, setInterval() {}, H: { on() {}, filter() {} }, EVD: { pack(n, l) { for (const e of l) all.push(Object.assign({ _p: n }, e)) } }, wReady() {}, window: {}, console };
vm.createContext(ctx);
const files = fs.readdirSync(path.join(root, 'w')).filter(f => /^evp-.*\.js$/.test(f) && /EVD\.pack\(/.test(fs.readFileSync(path.join(root, 'w', f), 'utf8'))); // ชุดที่ไม่ใช้ EVD.pack (evp-bev ฯลฯ) มีตัวอ่านของตัวเอง
for (const f of files) { try { vm.runInContext(fs.readFileSync(path.join(root, 'w', f), 'utf8'), ctx, { filename: f }) } catch (e) { err.push(`${f}: โหลดไม่ได้ ${e.message}`) } }
// FILES ใน evd.js
try { const s = fs.readFileSync(path.join(root, 'w/evd.js'), 'utf8'); const m = s.match(/const FILES=(\{[^;]+\});/); const F = vm.runInNewContext('(' + m[1] + ')');
  for (const k in F) for (const n of F[k]) if (!fs.existsSync(path.join(root, 'w', n + '.js'))) err.push(`evd.js FILES ชี้ไป ${n}.js ที่ไม่มี`);
  const listed = new Set(Object.values(F).flat()); const others = fs.readdirSync(path.join(root, 'w')).filter(x => x.endsWith('.js') && !x.startsWith('evp-')).map(x => fs.readFileSync(path.join(root, 'w', x), 'utf8')).join('\n');
  for (const f of files) { const nm = f.replace(/\.js$/, ''); if (!listed.has(nm) && !others.includes("'" + nm + "'")) warn.push(`${f} ไม่อยู่ใน FILES ของ evd.js และไม่มีไฟล์ไหนโหลด`) } } catch (e) { err.push('อ่าน FILES ใน evd.js ไม่ได้: ' + e.message) }
const ids = new Map(); for (const e of all) { if (!e.id) { err.push(`[${e._p}] เรื่องไม่มี id`); continue } if (ids.has(e.id)) err.push(`id ซ้ำ ${e.id} (${ids.get(e.id)} / ${e._p})`); else ids.set(e.id, e._p) }
const pointed = new Set();
const phChk = (e, t, where) => { for (const m of String(t || '').matchAll(/\{(\w+)\}/g)) if (!PH.has(m[1]) && m[1] !== 'pay') err.push(`${e.id}: ${where} มีตัวแทน {${m[1]}} ที่ไม่รู้จัก`) };
const effChk = (e, o, where) => { if (o && typeof o === 'object') for (const k in o) if (!EK.has(k)) err.push(`${e.id}: ${where} มีคีย์ผล "${k}" ที่ตัวคิดผลไม่รู้จัก`) };
// ภาพฉาก sc (pxe.js): คีย์/ค่าที่รู้จัก
const SCK = new Set(['as','who','crowd','act','mood','prop','wx','storm','bolts','brew','show','mem','back','past','place','loc']), SCW = new Set(['nem','master','parents','spouse','kid','beggar','merchant','monk','taoist','soldier','police','bandit','official','doctor','teacher','elder','beauty','youth','child','npc','xfoe']);
const SCV = { as: ['beggar','merchant','monk','taoist','soldier','police','bandit','official','doctor','teacher','elder','beauty','youth','child'], crowd: ['wedding','funeral','arena','festival'], act: ['help','flee','fight','bow','refuse','take'], mood: ['joy','fight','sad','hurt','shock','train'], wx: ['snow','rain','leaves','petals'], brew: ['gold','good','bad'], place: ['burn','raid'], loc: ['prison','cave','court','ship','alley','shelter','heaven','sea','lab','space','waste'] };
const SCP = new Set((fs.readFileSync(path.join(root, 'w/pxs.js'), 'utf8').match(/^ (\w+):\{w:\d+/gm) || []).map(x => x.trim().split(':')[0]).concat(['car','phone','rocket','lens','trophy']));
const PXc = { console }; PXc.globalThis = PXc; vm.createContext(PXc); vm.runInContext(fs.readFileSync(path.join(root, 'w/pxi.js'), 'utf8'), PXc); const PXI = PXc._pxi;
const allText = e => [e.t, e.x, ...(e.o || []).flatMap(o => [o.t, o.s, o.log, ...(o.chance ? [o.chance[3], o.chance[4]] : [])])].filter(Boolean).join(' ');
// ฉากต้องอ้างอิงเนื้อเรื่องจริง: ใส่อะไรใน sc ต้องมีคำที่พูดถึงสิ่งนั้นในเรื่อง (หัวเรื่อง/เนื้อเรื่อง/ตัวเลือก/ผล)
const scReal = (e, sc, where, txt) => { if (!sc || typeof sc !== 'object') return; for (const k in sc) { if (['mood', 'prop', 'act', 'as'].includes(k)) continue; for (const v of [].concat(sc[k])) if (!PXI.supports(k, v, txt)) err.push(`${e.id}: ${where} ใส่ฉาก ${k}=${v} แต่เนื้อเรื่องไม่พูดถึงเลย`) } };
const scChk = (e, sc, where) => { if (sc == null) return; if (typeof sc !== 'object') { err.push(`${e.id}: ${where} sc ต้องเป็นออบเจกต์`); return }
  for (const k in sc) { if (!SCK.has(k)) { err.push(`${e.id}: ${where} sc มีคีย์ "${k}" ที่ฉากไม่รู้จัก`); continue } const v = sc[k];
    if (k === 'who') [].concat(v).forEach(r => { if (!SCW.has(r)) err.push(`${e.id}: ${where} sc.who "${r}" ไม่รู้จัก`) });
    else if (k === 'prop') [].concat(v).forEach(r => { if (!SCP.has(r)) err.push(`${e.id}: ${where} sc.prop "${r}" ไม่มีภาพ`) });
    else if (SCV[k] && !SCV[k].includes(v)) err.push(`${e.id}: ${where} sc.${k} = "${v}" ไม่รู้จัก`) } };
for (const e of all) {
  if (e.w !== '*' && !(Array.isArray(e.w) && e.w.every(x => W.has(x)))) err.push(`${e.id}: โลก w=${JSON.stringify(e.w)} ไม่ถูกต้อง`);
  if (!Array.isArray(e.o) || !e.o.length) { err.push(`${e.id}: ไม่มีตัวเลือก`); continue }
  phChk(e, e.t, 'หัวเรื่อง'); phChk(e, e.x, 'เนื้อเรื่อง'); scChk(e, e.sc, 'เรื่อง'); scReal(e, e.sc, 'เรื่อง', allText(e));
  if (e.age && !(e.age.length === 2 && e.age[0] <= e.age[1])) err.push(`${e.id}: ช่วงอายุผิด ${JSON.stringify(e.age)}`);
  e.o.forEach((o, i) => { const w = `ตัวเลือก ${i + 1}`;
    if (!o.t) err.push(`${e.id}: ${w} ไม่มีข้อความ`); scChk(e, o.sc, w); scReal(e, o.sc, w, allText(e)); phChk(e, o.t, w); phChk(e, o.log, w + ' log'); effChk(e, o.e, w);
    if (o.chance) { if (!Array.isArray(o.chance) || o.chance.length < 3) err.push(`${e.id}: ${w} chance ไม่ครบ`); else { effChk(e, o.chance[1], w + ' ผลสำเร็จ'); effChk(e, o.chance[2], w + ' ผลพลาด'); if (o.chance.length < 5) warn.push(`${e.id}: ${w} chance ไม่มี log สำเร็จ/พลาด (จะขึ้นแค่ชื่อตัวเลือก)`); phChk(e, o.chance[3], w); phChk(e, o.chance[4], w) } }
    if (o.fx === 'mg') { const m = o.mg || {}; if (!MG.has(m.id)) err.push(`${e.id}: ${w} มินิเกม "${m.id}" ไม่มีใน w/wmg.js`); effChk(e, m.win, w + ' มินิเกมผ่าน'); effChk(e, m.lose, w + ' มินิเกมพลาด'); phChk(e, m.wl, w); phChk(e, m.ll, w); if (!m.wl || !m.ll) warn.push(`${e.id}: ${w} มินิเกมไม่มีข้อความผล`) }
    if (o.if) for (const k in o.if) if (!['money', 'int', 'cha', 'pw', 'fame', 'realm', 'karma', 'age', 'flag', 'no', 'sect'].includes(k)) err.push(`${e.id}: ${w} if มีเงื่อนไข "${k}" ที่ตัวอ่านไม่รู้จัก`);
    if (o.fight) { if (!o.fight.n) err.push(`${e.id}: ${w} fight ไม่มีชื่อศัตรู`); for (const [k, r] of [['win', o.win], ['lose', o.lose]]) { if (!r) { err.push(`${e.id}: ${w} fight ไม่มีผล ${k}`); continue } effChk(e, r.e, `${w} ${k}`); phChk(e, r.log, `${w} ${k}`); if (r.next) { if (!ids.has(r.next[0])) err.push(`${e.id}: ${w} ${k} ภาคต่อชี้ไป ${r.next[0]} ที่ไม่มี`); pointed.add(r.next[0]) } } }
    if (o.fx === 'gdmg') { if (!GMG.has(o.mg)) err.push(`${e.id}: ${w} มินิเกมแดนเทพ "${o.mg}" ไม่มีใน godx2/godx3`); for (const [k, r] of [['ok', o.ok], ['ng', o.ng]]) { if (!r) { warn.push(`${e.id}: ${w} gdmg ไม่มีผล ${k}`); continue } effChk(e, r.e, `${w} ${k}`); phChk(e, r.log, `${w} ${k}`); if (r.next) { if (!ids.has(r.next[0])) err.push(`${e.id}: ${w} ${k} ภาคต่อชี้ไป ${r.next[0]} ที่ไม่มี`); pointed.add(r.next[0]) } } }
    if (o.fx && !['mg', 'gdmg', 'san', 'okset', 'strike', 'hum'].includes(o.fx) && !/_evfx\.|_evfx\[|\.(\w+)=\(ctx/.test('')) warn.push(`${e.id}: ${w} fx "${o.fx}" — ตรวจว่ามีตัวจัดการใน window._evfx`)
    for (const nx of [o.next, o.nextF]) if (nx) { if (!ids.has(nx[0])) err.push(`${e.id}: ${w} ภาคต่อชี้ไป ${nx[0]} ที่ไม่มี`); pointed.add(nx[0]) } });
}
for (const e of all) if (e.root && !pointed.has(e.id)) warn.push(`${e.id}: เป็นภาคต่อ (root) แต่ไม่มีเรื่องไหนชี้มา`);
if (process.argv.includes('-v')) warn.forEach(w => console.log('  ⚠️ ' + w));
if (err.length) { err.slice(0, 40).forEach(x => console.log('  ❌ ' + x)); console.log(`❌ เหตุการณ์ข้อมูลผิด ${err.length} จุด (${all.length} เรื่อง ${files.length} ชุด)`); process.exit(1) }
console.log(`✅ เหตุการณ์ข้อมูล ${all.length} เรื่อง ${files.length} ชุด ไม่มีจุดผิด${warn.length ? ` · ข้อสังเกต ${warn.length} (ดูด้วย -v)` : ''}`);
