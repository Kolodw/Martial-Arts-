// สรุปผลบอต (tools/gate.sh) · exit 1 ถ้ามี error JS หรือปีค้างนอกมินิเกม
import fs from 'fs';
const KNOWN = /btut|store|tut|rlm/; // rlm = ป๊อปอัปทะลวงขั้น (ผู้เล่นกด "รับพลัง" ได้ · บอตยังไม่กด) // หน้าต่างแนะนำ/ร้านที่บอตปิดวนได้ (ยังไม่ถือว่าพัง · ควรตรวจด้วยคน)
const MG = /duel|play|c2mg|mhmg|qigame|mg2|chmg|skymg|fogmg|mgx|hrtOv|mgd|broll/;
let bad = 0; const rows = [];
// แยกชนิดค้าง: 🔴 ผู้เล่นจริงก็ค้าง (มีเหตุการณ์แต่ไม่มีหน้าต่าง / ไม่มีอะไรบนจอ) · 🟡 หน้าต่างเปิดอยู่ บอตกดไม่ผ่าน (ควรดูด้วยคน) · ⚪ อื่นๆ
const tag = s => { const x = s.state || {}; if (s.kind === 'modal-loop') return '⚪ หน้าต่างวน'; if (x.cur && !x.mo && !x.min) return '🔴 ค้างจริง(เหตุการณ์ไม่มีหน้าต่าง)'; if (x.cur && x.min) return '🔴 ค้างจริง?(ย่อไว้ แถบรอเลือกหาย)'; if (!x.cur && !x.mo) return '🔴 ค้างจริง?(ไม่มีอะไรบนจอ ปีไม่เดิน)'; if (x.mo && x.mk === 'choice') return '🟡 บอตกดตัวเลือกไม่ผ่าน'; return '⚪ ค้าง' };
for (const f of process.argv.slice(2)) { let r; try { r = JSON.parse(fs.readFileSync(f, 'utf8')) } catch { rows.push(`⚠️ อ่าน ${f} ไม่ได้`); bad++; continue }
  const errs = (r.errors || []).filter(([t]) => !/^c:Failed to load resource|404|BOT |^CLICK-FORCED|Blocked call to navigator\.vibrate|BLOCKED-CLICK.*(mgRdy|id="recap"|class="fx2Big"|id="mythCine"|id="dhOP"|id="dsOv"|id="rvCine"|id="nsFx"|id="hwCard")/.test(t)); // CLICK-FORCED = ปุ่มแอนิเมชันวน บอตกดแบบไม่รอนิ่ง (คนกดได้ปกติ) · vibrate = เบราว์เซอร์บล็อกการสั่นก่อนผู้ใช้แตะจอ (ไม่ใช่บั๊ก) · dsOv = ฉากต่อสู้เต็มจอ · rvCine = ฉากเปิดชีวิต (แตะข้ามได้ · w/guard.js เอาออกให้ถ้าค้างเกิน) · recap = ฉากสรุปตอนตาย 4 วิ (ตั้งใจบังจอ มีปุ่มข้าม · ตั้งแต่ 20 พ.ย.) · mgRdy = หน้าพร้อมเล่นมินิเกม (บอตเล่นไม่เป็น)
  const mk = s => String((s.state && s.state.mk) || s.mk || ''); const all = r.stucks || [];
  const known = all.filter(s => KNOWN.test(mk(s))); const st = all.filter(s => !MG.test(mk(s)) && !KNOWN.test(mk(s)));
  const rep = (r.repeats || []).flat().filter(x => x && x[1] > 3);
  const ok = !errs.length && !st.length; if (!ok) bad++;
  rows.push(`${ok ? '✅' : '❌'} ${r.world.padEnd(6)} ปี ${String(r.years).padStart(4)} · ชีวิต ${r.lives} · error ${errs.length} · ค้าง ${st.length}${known.length ? ` · หน้าต่างวน(รู้แล้ว) ${known.map(mk).join(',')}` : ''}${rep.length ? ` · ซ้ำ>3: ${rep.slice(0, 2).map(x => x[0].slice(0, 18) + '×' + x[1]).join(', ')}` : ''}`);
  errs.slice(0, 3).forEach(([t, n]) => rows.push(`     ↳ ${n}× ${t.slice(0, 140)}`)); st.slice(0, 3).forEach(s => rows.push(`     ↳ ${tag(s)} อายุ ${s.age} ${JSON.stringify(s.state || s).slice(0, 140)}`)) }
console.log(rows.join('\n')); console.log(bad ? `\n🛑 บอตไม่ผ่าน ${bad} โลก` : '\n✅ บอตผ่านทุกโลก'); process.exit(bad ? 1 : 0);
