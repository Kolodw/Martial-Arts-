#!/usr/bin/env python3
"""หา CSS ชนกันข้ามไฟล์ (ข้ามโลก)

กฎ CSS ที่ขึ้นต้นด้วย .class เปล่า ๆ (ไม่มี #id / body.xxx / [data-k] นำหน้า) มีผลทั้งเกม
ถ้าไฟล์อื่นใช้ class ชื่อเดียวกันใน HTML ของตัวเอง หน้าตาจะพังแบบที่เจอใน .sgL (ทะลุฟ้า × มินิเกมป้องกัน)

ใช้:  python3 tools/cssclash.py          รายงาน
      python3 tools/cssclash.py --strict ออกด้วยโค้ด 1 ถ้าเจอ (ใช้ก่อน push)
"""
import re, glob, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = [os.path.join(ROOT, 'app.js')] + sorted(glob.glob(os.path.join(ROOT, 'w', '*.js'))) \
    + sorted(glob.glob(os.path.join(ROOT, '*.css'))) + sorted(glob.glob(os.path.join(ROOT, 'w', '*.css')))
FILES = [f for f in FILES if os.path.exists(f)]
# คลาสที่ตั้งใจให้ใช้ร่วมกันทั้งเกม
SHARED = set('modal opt item tag tag2 pbtn btn bar fill cb cbL xbtn mask on off hid dim gold red green blue s sm lg row col box top bot card tip ok no bad good warn sel act cur dis lock lk new hot big small mini ico n t v k b r1 r2 r3 r4 r5 rare epic leg fgVc'.split())
# ตรวจแล้ว (5/12/2026) เป็นการแต่งทับแบบตั้งใจ ไม่ใช่ชนกัน
SHARED |= set('brtr dk-age dk-name eqTi gbtn lvB m2l mgrid mwhT mwseg pfav pfsec sub bub seg tbh spCard mhOpt arsi arttl cxbody frprev gdIc gdIcs gdL gdWar aqNote'.split())  # aqNote: w/aq2.js จัดตำแหน่งในการ์ดต่อเนื่อง (8/12/2026)
# ตัวเลือกที่ถือว่า scope แล้ว (มีตัวจับเฉพาะนำหน้า)
SCOPED = re.compile(r'(#[\w-]+|body\.[\w-]+|html|\[data-|:is\(#|:where\(#|\.(sky|fog|soul|beast|hell|mw|fan|god)W\b)')

css_chunk = re.compile(r'`([^`]{40,}?)`', re.S)
rule_re = re.compile(r'([^{}@]+)\{[^{}]*\}')
cls_use = re.compile(r'class=\\?["\']([^"\'$`{}]+)\\?["\']')

defs = {}   # cls -> set(files) where defined unscoped (leftmost compound)
anydef = {}  # cls -> files ที่มีกฎ CSS แตะคลาสนี้ (scope หรือไม่ก็ได้)
uses = {}   # cls -> set(files) where used in markup
for f in FILES:
    s = open(f, encoding='utf-8').read()
    name = os.path.relpath(f, ROOT)
    # อ่านทั้งไฟล์ตรง ๆ (จับคู่ backtick ไม่น่าเชื่อถือในโค้ดที่ซ้อน template) — เอาเฉพาะบล็อกที่หน้าตาเป็น CSS
    for m in rule_re.finditer(s):
        body = s[m.end(1)+1:m.end()-1]
        if not re.match(r'\s*-?[a-z-]+\s*:', body):
            continue
        selpart = re.split(r'[;`\'"\n]', m.group(1))[-1]
        for sel in selpart.split(','):
            sel = sel.strip()
            for cc in re.findall(r'\.([A-Za-z][\w-]*)', sel):
                anydef.setdefault(cc, set()).add(name)
            if not sel.startswith('.') or '${' in sel:
                continue
            first = re.split(r'[\s>+~]', sel, maxsplit=1)[0]
            if SCOPED.search(first):
                continue
            c = re.match(r'\.([\w-]+)', first)
            if c:
                defs.setdefault(c.group(1), set()).add(name)
    for m in cls_use.finditer(s):
        for c in m.group(1).split():
            uses.setdefault(c, set()).add(name)

clash = []
for c, df in defs.items():
    if c in SHARED or len(c) < 3:
        continue
    # ชนจริง = มีอีกไฟล์ที่ทั้งใช้คลาสนี้และเขียน CSS ของตัวเองให้มัน (เจ้าของสองคน)
    other = (uses.get(c, set()) & anydef.get(c, set())) - df
    if other:
        clash.append((c, sorted(df), sorted(other)))
for c, df, ot in sorted(clash):
    print(f'.{c:16} นิยามใน {",".join(df):28} แต่ใช้ใน {",".join(ot)}')
print(f'-- {len(clash)} คลาสที่อาจชนกัน')
if '--strict' in sys.argv and clash:
    sys.exit(1)
