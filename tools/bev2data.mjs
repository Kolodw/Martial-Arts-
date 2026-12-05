// 🔄 แปลงเหตุการณ์โลกสัตว์ (BEV ใน app.js) → ข้อมูลล้วนใน w/evp-bev.js (แผนอัปเกรดขั้น 1c)
// ใช้:  npm i acorn (ครั้งแรก ไว้นอก repo ก็ได้ · NODE_PATH=...)  แล้ว  node tools/bev2data.mjs [--write]
//  · แปลงเฉพาะเรื่องที่เขียนด้วยรูปแบบมาตรฐาน (bvLog / BVG.* / bvJ / bvFight / Math.random) · เรื่องที่มีโค้ดพิเศษคงไว้ใน app.js
//  · ทุกเรื่องที่แปลงต้องให้ผล "ตรงกันทุกตัวอักษร" กับของเดิมในการทดสอบจำลอง (ทุกตัวเลือก × สุ่มได้/ไม่ได้ × สู้ชนะ/แพ้) ไม่งั้นไม่แปลง
//  · --write = เขียน w/evp-bev.js และลบเรื่องที่แปลงแล้วออกจาก BEV ใน app.js
import fs from 'fs'; import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const acorn = require('acorn');
const WRITE = process.argv.includes('--write');
const src = fs.readFileSync('app.js', 'utf8'); const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' });
let arr = null; for (const st of ast.body) if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.id.name === 'BEV') arr = d.init;
if (!arr) { console.log('ไม่เจอ BEV'); process.exit(1) }
class Skip extends Error {}
const S_ = n => src.slice(n.start, n.end);
const lit = n => { if (n.type === 'Literal') return n.value; if (n.type === 'UnaryExpression' && n.operator === '-' && n.argument.type === 'Literal') return -n.argument.value; throw new Skip('lit ' + S_(n).slice(0, 40)) };
const pure = n => { const t = S_(n); if (/[{}`;]|=>|\bfunction\b|\+\+|--|(^|[^=!<>])=(?!=)/.test(t)) throw new Skip('impure ' + t.slice(0, 40)); return t };
const esc = s => String(s).replace(/[{}]/g, m => m === '{' ? '{{' : '}}');
function conv(el) {
  const P = {}; for (const p of el.properties) P[p.key.name] = p;
  const out = { n: lit(P.n.value), w: lit(P.w.value) };
  if (P.c) { const f = P.c.value; if ((f.type === 'ArrowFunctionExpression') && f.body.type !== 'BlockStatement' && !f.params.length) out.c = pure(f.body); else throw new Skip('c ' + S_(f).slice(0, 40)) }
  const g = P.g.value; const body = g.body.body; const vars = {};
  for (const st of body.slice(0, -1)) {
    if (st.type !== 'VariableDeclaration') throw new Skip('stmt');
    for (const d of st.declarations) { const i = d.init, nm = d.id.name;
      if (i.type === 'CallExpression' && i.callee.name === 'bvFoe') vars[nm] = ['foe', i.arguments.length ? lit(i.arguments[0]) : 0];
      else if (i.type === 'CallExpression' && i.callee.name === 'bvPl') vars[nm] = ['pl'];
      else if (i.type === 'CallExpression' && i.callee.name === 'ch' && i.arguments[0].type === 'ArrayExpression') vars[nm] = ['ch', i.arguments[0].elements.map(lit)];
      else if (i.type === 'CallExpression' && i.callee.name === 'ch' && /^BV\.\w+$/.test(S_(i.arguments[0]))) vars[nm] = ['bv', S_(i.arguments[0]).slice(3)];
      else if (i.type === 'CallExpression' && i.callee.name === 'R') vars[nm] = ['R', lit(i.arguments[0]), lit(i.arguments[1])];
      else vars[nm] = ['e', pure(i)] } }
  out.v = vars; const ret = body[body.length - 1]; if (ret.type !== 'ReturnStatement' || ret.argument.type !== 'ArrayExpression') throw new Skip('ret');
  const [ti, tx, op] = ret.argument.elements; out.t = tpl(ti, vars); out.x = tpl(tx, vars);
  out.o = op.elements.map(o => { const Q = {}; for (const p of o.properties) Q[p.key.name] = p; const r = { t: tpl(Q.t.value, vars) };
    if (Q.s) r.s = tpl(Q.s.value, vars); if (Q.skip) r.skip = lit(Q.skip.value) ? 1 : 0;
    const fb = Q.f.value.body; r.do = act(fb.type === 'BlockStatement' ? fb.body : [fb], vars); return r });
  return out }
function arg(a, vars) { if (a.type === 'Identifier' && vars[a.name]) return '$' + a.name; try { return lit(a) } catch (e) { return { e: pure(a) } } }
function expr(e, vars) { // ส่วนในข้อความ → โทเคน
  if (e.type === 'Identifier' && vars[e.name]) return `{v:${e.name}}`;
  if (e.type === 'CallExpression' && e.callee.name === 'bvN' && e.arguments[0].type === 'Identifier') return `{N:${e.arguments[0].name}}`;
  if (e.type === 'CallExpression' && e.callee.name === 'bvPl' && !e.arguments.length) return '{PL}';
  if (e.type === 'CallExpression' && e.callee.name === 'ch' && e.arguments[0].type === 'ArrayExpression') return `{CH:${e.arguments[0].elements.map(lit).map(x => String(x).replace(/[|}]/g, '')).join('|')}}`;
  if (e.type === 'CallExpression' && e.callee.name === 'bvJ' && e.arguments[0].type === 'ArrayExpression') return `{J:${JSON.stringify(e.arguments[0].elements.map(c => gcall(c, vars)))}}`;
  if (e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && e.callee.object.name === 'BVG') return `{G:${JSON.stringify(gcall(e, vars))}}`;
  return `{E:${pure(e)}}` }
function gcall(c, vars) { if (c.type !== 'CallExpression' || c.callee.type !== 'MemberExpression' || c.callee.object.name !== 'BVG') throw new Skip('gcall ' + S_(c).slice(0, 40)); return [c.callee.property.name, ...c.arguments.map(a => arg(a, vars))] }
function tpl(n, vars) { if (n.type === 'Literal') return esc(n.value);
  if (n.type === 'BinaryExpression' && n.operator === '+') return tpl(n.left, vars) + tpl(n.right, vars);
  if (n.type !== 'TemplateLiteral') return expr(n, vars);
  if (n.type === 'TemplateLiteral') { let s = ''; n.quasis.forEach((q, i) => { s += esc(q.value.cooked); if (n.expressions[i]) s += expr(n.expressions[i], vars) }); return s }
  throw new Skip('tpl ' + n.type) }
function act(stmts, vars) { const out = [];
  for (const st of stmts) {
    if (st.type === 'ExpressionStatement') { const e = st.expression;
      if (e.type === 'CallExpression' && e.callee.name === 'bvLog') { out.push({ log: tpl(e.arguments[0], vars), ...(e.arguments[1] ? { cls: lit(e.arguments[1]) } : {}) }); continue }
      if (e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && e.callee.object.name === 'BVG') { out.push({ g: gcall(e, vars) }); continue }
      if (e.type === 'CallExpression' && e.callee.name === 'bvFight') { const [nm, mul, w, l] = e.arguments; const fn = f => { const b = f.body; return act(b.type === 'BlockStatement' ? b.body : [{ type: 'ExpressionStatement', expression: b }], vars) };
        out.push({ fight: [tpl(nm, vars), (() => { try { return lit(mul) } catch (e) { return { e: pure(mul) } } })()], win: fn(w), lose: fn(l) }); continue }
      if (e.type === 'AssignmentExpression' && e.operator === '=' && e.left.type === 'MemberExpression' && e.left.object.type === 'Identifier' && vars[e.left.object.name] && vars[e.left.object.name][0] === 'mem' && !e.left.computed) { const k = e.left.property.name, r = e.right, t = S_(r);
        const inc = t.match(new RegExp('^\\(' + e.left.object.name + '\\.' + k + '\\|\\|0\\)\\+(\\d+)$')); if (inc) { out.push({ mem: [k, '+', +inc[1]] }); continue } try { out.push({ mem: [k, '=', lit(r)] }); continue } catch (x) {} }
      throw new Skip('exp ' + S_(e).slice(0, 50)) }
    if (st.type === 'IfStatement') { const tt = st.test; const blk0 = x => x.type === 'BlockStatement' ? x.body : [x]; if (!(tt.type === 'BinaryExpression' && tt.operator === '<' && S_(tt.left) === 'Math.random()')) { out.push({ if: pure(tt), a: act(blk0(st.consequent), vars), b: st.alternate ? act(blk0(st.alternate), vars) : [] }); continue } const pv = (() => { try { return lit(tt.right) } catch (e) { return { e: pure(tt.right) } } })();
      const blk = x => x.type === 'BlockStatement' ? x.body : [x]; out.push({ p: pv, a: act(blk(st.consequent), vars), b: st.alternate ? act(blk(st.alternate), vars) : [] }); continue }
    if (st.type === 'VariableDeclaration' && st.declarations.length) { for (const d of st.declarations) { if (d.id.type !== 'Identifier') throw new Skip('let'); if (S_(d.init) === 'blM()') { out.push({ let: [d.id.name, 'blM()'] }); vars[d.id.name] = ['mem']; continue } out.push({ let: [d.id.name, pure(d.init)] }); vars[d.id.name] = ['local'] } continue }
    throw new Skip('st ' + st.type) }
  return out }
// ---------- แปลง ----------
const conv_ = [], keep = [];
arr.elements.forEach((el, i) => { try { conv_.push({ i, el, d: conv(el) }) } catch (e) { if (e instanceof Skip) keep.push({ i, n: (el.properties.find(p => p.key.name === 'n') || {}).value?.value, why: e.message }); else throw e } });
// ---------- ทดสอบความตรงกันด้วยสภาพแวดล้อมจำลอง ----------
const RUN = fs.readFileSync(new URL('./bev-run.js', import.meta.url), 'utf8');
function mkEnv(rand, win) { const rec = []; const MEM = {}; const env = {
  S: { xian: false, age: 9, beastMode: { sp: 'หมาป่า' } }, bvSt: () => 2, bvTr: () => 'TR', bvHu: () => 'HU', bvOf: () => 'OF', blM: () => MEM, fmt: x => String(x), esc: x => String(x), BV: new Proxy({}, { get: (t, k) => ['BV.' + String(k) + '1', 'BV.' + String(k) + '2'] }),
  R: (a, b) => a + 1, ch: a => a[a.length - 1], bvFoe: k => ({ n: 'foe' + k }), bvN: b => 'N(' + b.n + ')', bvPl: () => 'PL',
  BVG: new Proxy({}, { get: (t, k) => (...a) => { const s = `G.${String(k)}(${a.map(x => typeof x === 'object' ? 'b:' + x.n : x).join(',')})`; rec.push(s); return s } }),
  bvJ: a => a.join(' · '), bvLog: (t, c) => rec.push('LOG[' + (c || '') + '] ' + t), bvFight: (n, m, w, l) => { rec.push(`FIGHT ${n} ${m}`); (win ? w : l)() }, rec };
  const MR = Math.random; return { env, run(f) { Object.assign(globalThis, env); Math.random = () => rand; try { f() } finally { Math.random = MR } rec.push('MEM ' + JSON.stringify(MEM)); return rec.splice(0) } } }
function evalOrig(el, E) { Object.assign(globalThis, E.env); return (0, eval)('(' + S_(el) + ')') }
function evalData(d, E) { Object.assign(globalThis, E.env); return (0, eval)('(()=>{' + RUN + '\nreturn bevBuild(' + JSON.stringify(d) + ')})()') }
let ok = 0; const bad = [];
for (const c of conv_) { let same = true, why = ''; try {
  for (const rand of [0, .999]) for (const win of [true, false]) {
    const E1 = mkEnv(rand, win), E2 = mkEnv(rand, win); const o = evalOrig(c.el, E1), d = evalData(c.d, E2);
    if ((o.w !== d.w) || (o.n !== d.n) || (!!o.c !== !!d.c)) { same = false; why = 'meta'; break }
    if (o.c) { Object.assign(globalThis, E1.env); const x1 = o.c(); const x2 = d.c(); if (x1 !== x2) { same = false; why = 'c' } }
    const go = E1.run(() => { E1.g = o.g() })[0], gd = E2.run(() => { E2.g = d.g() })[0];
    const a = JSON.stringify(E1.g.slice(0, 2)) + JSON.stringify(E1.g[2].map(x => [x.t, x.s, !!x.skip])), b = JSON.stringify(E2.g.slice(0, 2)) + JSON.stringify(E2.g[2].map(x => [x.t, x.s, !!x.skip]));
    if (a !== b) { same = false; why = 'head ' + a.slice(0, 120) + ' ≠ ' + b.slice(0, 120); break }
    for (let k = 0; k < E1.g[2].length; k++) { const r1 = JSON.stringify(E1.run(() => E1.g[2][k].f())), r2 = JSON.stringify(E2.run(() => E2.g[2][k].f())); if (r1 !== r2) { same = false; why = `opt${k} ${r1.slice(0, 150)} ≠ ${r2.slice(0, 150)}`; break } }
    if (!same) break } } catch (e) { same = false; why = 'ทดสอบพัง ' + e.message.slice(0, 60) }
  if (same) ok++; else { bad.push({ n: c.d.n, why }); keep.push({ i: c.i, n: c.d.n, why: 'ทดสอบไม่ตรง' }) } }
const good = conv_.filter(c => !bad.find(b => b.n === c.d.n));
console.log(`BEV ${arr.elements.length} เรื่อง · แปลงได้และผลตรงกัน ${good.length} · คงไว้ใน app.js ${keep.length}`);
keep.forEach(k => console.log('  คงไว้:', k.n, '—', k.why)); bad.forEach(b => console.log('  ❌', b.n, b.why));
if (!WRITE) process.exit(0);
// ---------- เขียนไฟล์ ----------
const data = good.map(c => c.d);
const out = `// 📦 เหตุการณ์โลกสัตว์ (เดิมคือ BEV ใน app.js) — ข้อมูลล้วน · สร้างโดย tools/bev2data.mjs แล้วแก้ต่อด้วยมือได้\n// รูปแบบ: n ชื่อ · w น้ำหนัก · c เงื่อนไข ('xian' | '!xian') · v ตัวแปร {ชื่อ:['foe',ระดับ] | ['pl'] | ['ch',[ตัวเลือก]] | ['bv','ชื่อรายการใน BV'] | ['R',ต่ำ,สูง]}\n//  t/x/ข้อความตัวเลือก/log: {N:ตัวแปรสัตว์}=ชื่อสัตว์ · {v:ตัวแปร} · {PL}=สถานที่ · {CH:ก|ข|ค}=สุ่มคำ · {J:[[ผล,ค่า]...]}=ผลหลายอย่าง · {G:[ผล,ค่า]}=ผลเดียว · ผล = ชื่อใน BVG (pow hp heal karma joy fame qi int dex item life ...) · '$b' = ตัวแปรสัตว์\n//  do: ลำดับขั้น [{log,cls} | {g:[ผล,ค่า]} | {p:โอกาส,a:[...],b:[...]} | {fight:[ชื่อ,ตัวคูณ],win:[...],lose:[...]}]\n${RUN}\nconst BEV_DATA=${JSON.stringify(data, null, 0).replace(/\},\{"n"/g, '},\n{"n"')};\ntry{const have=new Set(BEV.map(e=>e.n));for(const d of BEV_DATA)if(!have.has(d.n))BEV.push(bevBuild(d))}catch(e){console.error('evp-bev',e)}\ntry{wReady('evp-bev')}catch(e){}\n`;
fs.writeFileSync('w/evp-bev.js', out);
// ลบเรื่องที่แปลงแล้วออกจาก app.js (จากท้ายไปหน้า)
let s2 = src; const rm = good.map(c => c.el).sort((a, b) => b.start - a.start);
for (const el of rm) { let e = el.end; while (/[\s,]/.test(s2[e]) && s2[e] !== '\n') e++; if (s2[e] === '\n') e++; let s = el.start; while (s > 0 && s2[s - 1] === ' ') s--; s2 = s2.slice(0, s) + s2.slice(e) }
fs.writeFileSync('app.js', s2); console.log('เขียน w/evp-bev.js และลบ', rm.length, 'เรื่องจาก app.js แล้ว');
