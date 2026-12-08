// 🎨 สร้างคำสั่งเจนรูปไอเทม (ของสะสม w/itm-*.js) สำหรับ ChatGPT — node tools/itm-prompts.mjs
//  ออก docs/itm-prompts/ : ไฟล์ละ 1 รูป (16 ชิ้น ตาราง 4×4) + README วิธีใช้ + list.json (ลำดับไอเทมในแต่ละรูป ให้ itm-ingest ใช้)
//  ไอเทมที่มีรูปแล้ว (อยู่ใน itm/map.json) ข้ามให้อัตโนมัติ → เพิ่มไอเทมใหม่ทีหลังแล้วรันซ้ำ ได้คำสั่งเฉพาะของใหม่
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'docs/itm-prompts');
const L = [], ctx = { window: {}, wReady() {}, console }; ctx.window.ITM = { add(p, rows) { for (const r of rows) { const a = r.split('|'); L.push({ id: a[0], ic: a[1], n: a[2], r: +a[3], w: a[6] }) } } }; ctx.ITM = ctx.window.ITM; vm.createContext(ctx);
for (const f of ['itm-a', 'itm-m', 'itm-x']) vm.runInContext(fs.readFileSync(path.join(root, 'w', f + '.js'), 'utf8'), ctx);
let have = {}; try { have = JSON.parse(fs.readFileSync(path.join(root, 'itm/map.json'), 'utf8')) } catch (e) {}
const WS = { murim: 'ancient Chinese wuxia martial world (jianghu): herbal medicine, swords, jade, scrolls, inns',
  xian: 'Chinese xianxia cultivation world: spirit stones, flying swords, pill furnaces, talismans, immortal herbs, glowing qi',
  god: 'Chinese heavenly court of the gods: golden clouds, peaches of immortality, celestial armor, divine light',
  soul: 'Douluo-style spirit-master world: spirit bones, spirit-beast rings, hidden weapons, mechanical soul-guide devices, academy items',
  beast: 'wild animal life in a magical forest: things an animal finds or hunts — prey, berries, bones, shiny stones, nests, glowing herbs',
  normal: 'modern-day Thailand everyday life: street food, convenience-store goods, phones, Thai culture objects',
  hunter: 'modern hunter/dungeon-gate world: mana stones, potions, monster parts, hunter association gear',
  under: 'Thai modern underworld/mafia: cash envelopes, brass knuckles, amulets, smuggling, flashy suits',
  ghost: 'Thai folk ghost & spirit world: amulets, takrut, holy water, sai sin string, shrines, offerings',
  loop: 'time-loop thriller in a modern city: notebooks, clocks, photos, keys, everyday objects with an eerie touch',
  zombie: 'zombie apocalypse survival: canned food, improvised weapons, medical supplies, radios, barricades',
  tower: 'climbing a magical tower floor by floor: potions, floor keys, guardian weapons, trap-detecting gear',
  game: 'real world turned into an RPG game system: potions, loot boxes, skill books, titles shown as glowing badges, UI-like items',
  gatewon: 'post-apocalyptic city ruled by monsters after the gates won: scavenged gear, mana crystals, makeshift shields',
  doom: 'meteor doomsday survival: bunker supplies, radiation gear, oxygen tanks, solar panels, evacuation tickets',
  sky: 'walled megacity in an age of beast tides and gene evolution: beast cores, gene serums, hunter armor, sci-fi military gear',
  fog: 'steampunk Victorian city under a supernatural fog: brass gadgets, gas lamps, occult ritual items, detective tools',
  fan: 'classic western fantasy adventurer guild: potions, swords, staves, elven and dwarven gear, dragon parts' };
const RN = ['', 'common', 'uncommon', 'rare', 'epic', 'legendary'], RG = ['', 'plain', 'subtle green sheen', 'soft blue glow', 'purple magical glow', 'golden radiant glow'];
fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (/^p\d+\.md$/.test(f)) fs.unlinkSync(path.join(out, f));
const todo = L.filter(it => !have[it.id]), list = []; let n = 0;
for (const w of Object.keys(WS)) { const W = todo.filter(it => it.w === w); for (let i = 0; i < W.length; i += 16) { const g = W.slice(i, i + 16); n++; const id = 'p' + String(n).padStart(3, '0'); list.push({ img: id, ids: g.map(x => x.id) });
  const txt = `Create ONE square image, 1024×1024 px, PNG with a fully transparent background.
It is a sprite sheet: an invisible 4×4 grid (4 columns × 4 rows), each cell exactly 256×256 px, one game item icon centered in each cell, ${g.length} icons total${g.length < 16 ? ' (leave the remaining cells completely empty)' : ''}.
NO text, NO letters, NO numbers, NO labels, NO grid lines, NO borders, NO background color, NO shadows on the floor.

Art style (keep identical in every cell): chunky pixel-art-inspired mobile game icon, crisp bold dark outline, soft cel shading lit from the top-left, rich but not neon colors, slight 3/4 view, each object fills about 75% of its cell with even padding. Match the attached style reference if one is attached (items13.webp from the game).
World theme: ${WS[w]}.
Rarity shows only as a faint aura around the object (common = none … legendary = golden glow). Do not draw rarity frames.

Icons in reading order (row 1 left→right, then row 2 …). Names are Thai — draw the OBJECT the name describes, never the words:
${g.map((x, k) => `${k + 1}. ${x.n} — rarity: ${RN[x.r]} (${RG[x.r]}) — emoji hint: ${x.ic}`).join('\n')}`;
  fs.writeFileSync(path.join(out, id + '.md'), txt) } }
fs.writeFileSync(path.join(out, 'list.json'), JSON.stringify(list));
fs.writeFileSync(path.join(out, 'README.md'), `# คำสั่งเจนรูปไอเทม (${todo.length} ชิ้น · ${n} รูป)
1. เปิด ChatGPT แนบรูป \`items13.webp\` (ไฟล์รูปไอเทมเดิมของเกม) เป็นตัวอย่างสไตล์
2. คัดลอกข้อความทั้งไฟล์ \`p001.md\` ไปวาง → ได้รูป 1024×1024 พื้นใส 16 ชิ้น
3. เซฟรูปชื่อ \`p001.png\` (ตรงกับชื่อไฟล์คำสั่ง) ทำซ้ำจนครบ หรือทำเฉพาะบางรูปก่อนก็ได้
4. ส่งรูปทั้งหมดมา หรือวางไว้ในโฟลเดอร์ \`itm-raw/\` แล้วรัน \`node tools/itm-ingest.mjs itm-raw\`
   → ตัดเป็นช่อง 64px รวมเป็นชีต \`itm/itm<เลข>.webp\` + \`itm/map.json\` เกมเปลี่ยนจากอีโมจิเป็นรูปเอง
- ถ้ารูปไหนพื้นไม่ใส/มีตัวหนังสือ ให้สั่งใหม่: "remove the background and all text, keep the 4×4 layout"
- เพิ่มไอเทมใหม่ทีหลัง: รัน \`node tools/itm-prompts.mjs\` ใหม่ จะได้คำสั่งเฉพาะชิ้นที่ยังไม่มีรูป
`);
console.log(`🎨 ${todo.length} ชิ้นยังไม่มีรูป → ${n} คำสั่ง (docs/itm-prompts/p001.md …) · มีรูปแล้ว ${L.length - todo.length}`);
