#!/usr/bin/env node
// สร้าง docs/map.html — แผนผังโค้ดของเกม (อ่านจากซอร์สจริงทุกครั้ง ไม่ต้องแก้มือ)
// ใช้: node tools/map.mjs   → docs/map.html (ไฟล์เดียว เปิดในเบราว์เซอร์ได้เลย)
// มี: ภาพรวมการโหลด · ไฟล์ใน w/ (คำอธิบายจากหัวไฟล์ · จุดเกาะ H · ตัวแปร S ที่เขียน · LS ที่ใช้ · ใครโหลด) · BLOCK ใน app.js
//     โลก → ไฟล์เหตุการณ์ (evd FILES) · ⚠️ ตัวแปร S ที่หลายไฟล์เขียนพร้อมกัน (เสี่ยงชน) · ช่องค้นหา
import { readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = p => readFileSync(join(ROOT, p), 'utf8');
const app = rd('app.js');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const uniq = a => [...new Set(a)];
const kb = n => (n / 1024).toFixed(n < 10240 ? 1 : 0) + 'KB';

// ---------- BLOCKs ----------
const lines = app.split('\n');
const blocks = [];
lines.forEach((l, i) => { const m = l.match(/^\/\/ BLOCK (\d+[a-z]?):\s*(.*)$/); if (m) blocks.push({ n: m[1], t: m[2].trim(), line: i + 1 }) });
for (let i = 0; i < blocks.length; i++) {
  const a = blocks[i].line, b = i + 1 < blocks.length ? blocks[i + 1].line : lines.length;
  const body = lines.slice(a, b).join('\n');
  blocks[i].loads = uniq([...body.matchAll(/wLoad\('([\w-]+)'\)/g)].map(m => m[1]));
  blocks[i].len = b - a;
}
// ---------- DEP / FILES ----------
const dep = (() => { const m = app.match(/const DEP=(\{[^}]*\})/); try { return m ? Function('return ' + m[1])() : {} } catch (e) { return {} } })();
const evd = rd('w/evd.js');
const files = (() => { const m = evd.match(/const FILES=(\{[\s\S]*?\});/); try { return m ? Function('return ' + m[1])() : {} } catch (e) { return {} } })();
// ---------- w/*.js ----------
const wfiles = readdirSync(join(ROOT, 'w')).filter(f => f.endsWith('.js')).sort();
const loaders = {}; // name → [block numbers]
for (const b of blocks) for (const n of b.loads) (loaders[n] = loaders[n] || []).push(b.n);
// wLoad ที่อยู่นอก BLOCK หรือในไฟล์อื่น
for (const f of wfiles) { const s = rd('w/' + f); for (const m of s.matchAll(/wLoad\('([\w-]+)'\)/g)) (loaders[m[1]] = loaders[m[1]] || []).push('w/' + f.replace(/\.js$/, '')) }
const sOwners = {}; const W = [];
for (const f of wfiles) {
  const s = rd('w/' + f), name = f.replace(/\.js$/, '');
  const head = []; for (const l of s.split('\n').slice(0, 14)) { const m = l.match(/^\s*\/\/\s?(.*)$/); if (!m) { if (head.length) break; else continue } const t = m[1].replace(/^=+$/, '').trim(); if (t) head.push(t) }
  let desc = head.join(' ').replace(/^\/w\/[\w.-]+\s*/, '').slice(0, 260);
  const pack = s.match(/EVD\.pack\('([\w-]+)'/); const evn = (s.match(/\bid:'[\w-]+'/g) || []).length;
  const hooks = uniq([...s.matchAll(/H\.(on|filter)\('(\w+)'/g)].map(m => m[1] === 'filter' ? 'filter:' + m[2] : m[2]));
  const sw = uniq([...s.matchAll(/\bS\.(_?[A-Za-z]\w*)\s*(?:=(?!=)|\|\|=|\?\?=)/g)].map(m => m[1])).filter(k => !['hp', 'age', 'alive', 'money', 'fame', 'karma', 'power', 'happy', 'maxHp', 'lifespan', 'int', 'name'].includes(k));
  sw.forEach(k => (sOwners[k] = sOwners[k] || new Set()).add(name));
  const ls = uniq([...s.matchAll(/LS\.(?:get|set)\('([\w-]+)'/g)].map(m => m[1]));
  const wins = uniq([...s.matchAll(/window\.(_\w+)\s*=/g)].map(m => m[1])).slice(0, 6);
  const worlds = Object.keys(files).filter(w => (files[w] || []).includes(name));
  W.push({ name, size: statSync(join(ROOT, 'w', f)).size, desc, pack: pack && pack[1], evn, hooks, sw, ls, wins, by: loaders[name] || [], deps: dep[name] || [], worlds, ready: /wReady\(/.test(s) });
}
// S ที่ app.js เขียนด้วย (นับเป็นเจ้าของ 'app.js' ถ้าเจอ)
for (const k of Object.keys(sOwners)) if (new RegExp('\\bS\\.' + k + '\\s*(?:=(?!=)|\\|\\|=)').test(app)) sOwners[k].add('app.js');
const shared = Object.entries(sOwners).filter(([, v]) => v.size > 1).map(([k, v]) => [k, [...v]]).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
const hookUse = {}; W.forEach(w => w.hooks.forEach(h => (hookUse[h] = hookUse[h] || []).push(w.name)));
const appHooks = uniq([...app.matchAll(/H\.(on|filter)\('(\w+)','([^']+)'/g)].map(m => (m[1] === 'filter' ? 'filter:' : '') + m[2])); appHooks.forEach(h => (hookUse[h] = hookUse[h] || []).push('app.js'));
const kind = w => w.pack ? 'ev' : /^(mw|sky|fog|soul|fan|god|bwild|bst|xs|xl|pv|mhc|ghr)/.test(w.name) ? 'world' : 'sys';
const date = new Date().toISOString().slice(0, 10);
const tot = { w: W.length, ev: W.reduce((a, w) => a + (w.pack ? w.evn : 0), 0), bytes: W.reduce((a, w) => a + w.size, 0) + app.length };

const css = `:root{--bg:#120f1c;--pn:#1b1729;--ln:#2c2640;--tx:#ece4d2;--mu:#a59bb8;--gd:#e8b54a;--rd:#ff7b6b;--gr:#7be08a;--bl:#7ab8ff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:14px/1.55 system-ui,"Noto Sans Thai",sans-serif}
header{position:sticky;top:0;z-index:5;background:#120f1cf2;border-bottom:1px solid var(--ln);padding:10px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
h1{font-size:17px;margin:0;color:var(--gd)}header small{color:var(--mu)}#q{flex:1;min-width:200px;max-width:420px;background:var(--pn);border:1px solid var(--ln);color:var(--tx);border-radius:10px;padding:8px 12px;font:inherit}
nav{display:flex;gap:6px;flex-wrap:wrap}nav a{color:var(--tx);text-decoration:none;padding:5px 10px;border:1px solid var(--ln);border-radius:999px;font-size:13px}nav a:hover{border-color:var(--gd)}
main{max-width:1200px;margin:0 auto;padding:16px}section{margin:0 0 28px}h2{font-size:16px;margin:0 0 10px;color:var(--gd)}h2 small{color:var(--mu);font-weight:400}
.flow{display:flex;gap:10px;flex-wrap:wrap;align-items:stretch}.fb{flex:1 1 200px;background:var(--pn);border:1px solid var(--ln);border-radius:12px;padding:10px 12px}.fb b{display:block;color:var(--gd);margin-bottom:4px}.fb code{color:var(--bl)}
.arr{align-self:center;color:var(--mu);font-size:20px}
table{width:100%;border-collapse:collapse;background:var(--pn);border:1px solid var(--ln);border-radius:12px;overflow:hidden}th,td{text-align:left;vertical-align:top;padding:7px 10px;border-bottom:1px solid var(--ln)}th{background:#221d33;font-size:12.5px;color:var(--mu);font-weight:600}
td.n{white-space:nowrap;font-weight:700}td.n code{color:var(--gd)}td small{color:var(--mu)}tr:hover td{background:#ffffff06}
.t{display:inline-block;font-size:11.5px;padding:1px 7px;border-radius:999px;border:1px solid var(--ln);margin:1px 2px 1px 0;color:var(--mu);white-space:nowrap}.t.h{color:var(--gr);border-color:#3b5a3f}.t.s{color:var(--bl);border-color:#2f4560}.t.w{color:var(--gd);border-color:#5a4a26}.t.r{color:var(--rd);border-color:#5f2f2a}
.k{font-size:11px;padding:1px 6px;border-radius:6px;margin-left:6px}.k.ev{background:#2f4560}.k.world{background:#5a4a26}.k.sys{background:#3b5a3f}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}.card{background:var(--pn);border:1px solid var(--ln);border-radius:12px;padding:10px 12px}.card b{color:var(--gd)}
.warn{border-color:#5f2f2a}.hide{display:none!important}code{font-family:ui-monospace,Consolas,monospace;font-size:12.5px}
@media (max-width:700px){td{font-size:13px}.hidem{display:none}}`;

const row = w => `<tr data-q="${esc((w.name + ' ' + w.desc + ' ' + w.sw.map(k=>'s.'+k).join(' ') + ' ' + w.hooks.join(' ') + ' ' + w.ls.join(' ') + ' ' + w.by.join(' ')).toLowerCase())}">
<td class="n"><code>w/${esc(w.name)}.js</code><span class="k ${kind(w)}">${kind(w) === 'ev' ? 'เหตุการณ์' : kind(w) === 'world' ? 'โลก' : 'ระบบ'}</span><br><small>${kb(w.size)}${w.pack ? ` · ${w.evn} เรื่อง` : ''}${w.ready ? '' : ' · ไม่มี wReady'}</small></td>
<td>${esc(w.desc) || '<small>—</small>'}</td>
<td class="hidem">${w.by.map(b => `<span class="t w">${/^w\//.test(b) ? esc(b) : 'BLOCK ' + esc(b)}</span>`).join('')}${w.deps.map(d => `<span class="t">ต้องมี ${esc(d)}</span>`).join('')}${w.worlds.map(x => `<span class="t w">evd:${esc(x)}</span>`).join('')}</td>
<td>${w.hooks.map(h => `<span class="t h">${esc(h)}</span>`).join('')}${w.sw.slice(0, 14).map(k => `<span class="t s${sOwners[k] && sOwners[k].size > 1 ? ' r' : ''}">S.${esc(k)}</span>`).join('')}${w.sw.length > 14 ? `<small> +${w.sw.length - 14}</small>` : ''}${w.wins.map(k => `<span class="t">${esc(k)}</span>`).join('')}</td></tr>`;

const html = `<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>แผนผังโค้ด · 1 ใน นวนิยาย</title><style>${css}</style></head><body>
<header><h1>🗺️ แผนผังโค้ด 1 ใน นวนิยาย</h1><small>สร้างจากซอร์สเมื่อ ${date} · node tools/map.mjs</small><input id="q" placeholder="ค้นหา: ชื่อไฟล์ · S._w3 · year · murim_heir · BLOCK 208" autocomplete="off">
<nav><a href="#flow">การโหลด</a><a href="#files">ไฟล์ w/</a><a href="#blocks">BLOCK</a><a href="#hooks">จุดเกาะ H</a><a href="#ev">เหตุการณ์ตามโลก</a><a href="#risk">⚠️ เสี่ยงชน</a></nav></header>
<main>
<section id="flow"><h2>การโหลด <small>${tot.w} ไฟล์ใน w/ · app.js ${lines.length.toLocaleString()} บรรทัด · ${blocks.length} BLOCK · เหตุการณ์ข้อมูล ${tot.ev} เรื่อง · รวม ${(tot.bytes / 1048576).toFixed(1)}MB</small></h2>
<div class="flow"><div class="fb"><b>index.html</b>โหลด <code>app.js</code> ไฟล์เดียว</div><div class="arr">→</div>
<div class="fb"><b>app.js</b>ตัวเกมหลัก (passYear · render · choice …) ต่อด้วย BLOCK ที่ต่อท้ายทีละก้อน · ฟังก์ชันกลาง <b style="display:inline;color:var(--rd)">ห้ามห่อเพิ่ม</b></div><div class="arr">→</div>
<div class="fb"><b>BLOCK n</b>“ทางเข้า” สั้นๆ เรียก <code>wLoad('ชื่อ')</code> · ไฟล์ที่ต้องมีก่อนอยู่ใน <code>DEP</code></div><div class="arr">→</div>
<div class="fb"><b>w/ชื่อ.js</b>ระบบ/โลกจริง · เกาะเกมผ่าน <code>H.on</code>/<code>H.filter</code> · จบด้วย <code>wReady('ชื่อ')</code></div><div class="arr">→</div>
<div class="fb"><b>w/evp-*.js</b>เหตุการณ์ข้อมูล <code>EVD.pack</code> · evd.js เลือกโหลดตามโลก</div></div>
<p><small>DEP: ${Object.entries(dep).map(([k, v]) => `<code>${esc(k)}</code> ← ${v.map(esc).join(', ')}`).join(' · ')}</small></p></section>
<section id="files"><h2>ไฟล์ใน w/ <small>แท็กแดง = ตัวแปร S ที่ไฟล์อื่นเขียนด้วย</small></h2>
<table><thead><tr><th>ไฟล์</th><th>ทำอะไร (จากหัวไฟล์)</th><th class="hidem">โหลดโดย</th><th>จุดเกาะ · S ที่เขียน · ส่งออก</th></tr></thead><tbody>${W.map(row).join('')}</tbody></table></section>
<section id="blocks"><h2>BLOCK ใน app.js <small>${blocks.length} ก้อน · ขอเลขใหม่: node tools/check.mjs --next</small></h2>
<table><thead><tr><th>BLOCK</th><th>เรื่อง</th><th class="hidem">โหลด</th></tr></thead><tbody>${blocks.map(b => `<tr data-q="${esc(('block ' + b.n + ' ' + b.t + ' ' + b.loads.join(' ')).toLowerCase())}"><td class="n"><code>${esc(b.n)}</code><br><small>บรรทัด ${b.line} · ${b.len} บ.</small></td><td>${esc(b.t)}</td><td class="hidem">${b.loads.map(l => `<span class="t w">${esc(l)}</span>`).join('')}</td></tr>`).join('')}</tbody></table></section>
<section id="hooks"><h2>จุดเกาะ H <small>ใครเกาะอะไร (H.on / H.filter)</small></h2><div class="grid">${Object.entries(hookUse).sort((a, b) => b[1].length - a[1].length).map(([h, v]) => `<div class="card" data-q="${esc((h + ' ' + v.join(' ')).toLowerCase())}"><b>${esc(h)}</b> <small>${uniq(v).length} ที่</small><br>${uniq(v).map(x => `<span class="t">${esc(x)}</span>`).join('')}</div>`).join('')}</div></section>
<section id="ev"><h2>เหตุการณ์ข้อมูลตามโลก <small>FILES ใน w/evd.js</small></h2><div class="grid">${Object.entries(files).map(([wd, v]) => `<div class="card" data-q="${esc((wd + ' ' + v.join(' ')).toLowerCase())}"><b>${esc(wd === '*' ? 'ทุกโลก' : wd)}</b><br>${v.map(x => { const f = W.find(w => w.name === x); return `<span class="t s">${esc(x)}${f ? ` · ${f.evn}` : ''}</span>` }).join('')}</div>`).join('')}</div></section>
<section id="risk"><h2>⚠️ ตัวแปร S ที่หลายไฟล์เขียน <small>${shared.length} ตัว · ก่อนตั้งชื่อใหม่ค้นที่นี่ก่อน · บางตัวตั้งใจใช้ร่วม (เช่น S.edf)</small></h2><div class="grid">${shared.map(([k, v]) => `<div class="card warn" data-q="${esc(('s.' + k + ' ' + v.join(' ')).toLowerCase())}"><b>S.${esc(k)}</b> <small>${v.length} ไฟล์</small><br>${v.map(x => `<span class="t">${esc(x)}</span>`).join('')}</div>`).join('')}</div></section>
</main>
<script>const hh=()=>document.documentElement.style.setProperty('--hh',document.querySelector('header').offsetHeight+'px');hh();addEventListener('resize',hh);const q=document.getElementById('q');q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();document.querySelectorAll('[data-q]').forEach(e=>e.classList.toggle('hide',!!v&&!e.dataset.q.includes(v)));document.querySelectorAll('section').forEach(sec=>{const it=sec.querySelectorAll('[data-q]');if(it.length)sec.classList.toggle('hide',!!v&&![...it].some(e=>!e.classList.contains('hide')))})});</script>
</body></html>`;
writeFileSync(join(ROOT, 'docs/map.html'), html);
console.log(`docs/map.html · ${W.length} ไฟล์ · ${blocks.length} BLOCK · ${shared.length} S ใช้ร่วม · ${(html.length / 1024).toFixed(0)}KB`);
