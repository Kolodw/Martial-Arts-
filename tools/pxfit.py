#!/usr/bin/env python3
# ทำภาพให้เข้ากติกาโทนเดียว (CLAUDE.md · v2/SPEC.md ข้อ 1): ขนาดจริง + ลดสีเข้าพาเลต 32 สี
# ใช้: python3 tools/pxfit.py ภาพเข้า.png ภาพออก.png [--w 192 --h 84] [--palette-png v2/art/palette.png]
#   ภาพที่ขยายมาเป็นจำนวนเต็ม (เช่น 384×168, 768×336) จะถูกย่อกลับแบบไม่เบลอ · ขนาดอื่นจะครอบตรงกลางแล้วย่อ
import sys, re, json, argparse
from PIL import Image
ROOT = __file__.rsplit('/tools/', 1)[0]
def palette():
    s = open(ROOT + '/v2/core/pal.js', encoding='utf8').read()
    arr = json.loads(re.search(r'PAL = (\[.*?\]);', s).group(1))
    return [tuple(int(h[i:i+2], 16) for i in (1, 3, 5)) for h in arr]
ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--w', type=int, default=192); ap.add_argument('--h', type=int, default=84)
ap.add_argument('--palette-png', help='เขียนภาพพาเลต 32×1 ไว้ใช้เป็น input_palette ของ Retro Diffusion แล้วจบ', default=None)
a = ap.parse_args()
P = palette()
if a.src == '-' and a.palette_png:
    im = Image.new('RGB', (len(P), 1))
    for i, c in enumerate(P): im.putpixel((i, 0), c)
    im.save(a.palette_png); print('เขียนพาเลต', a.palette_png); sys.exit()
im = Image.open(a.src).convert('RGBA')
W, H = im.size
k = W // a.w
if k >= 1 and W == a.w * k and H == a.h * k:
    im = im.resize((a.w, a.h), Image.NEAREST); how = f'ย่อกลับ ×{k} แบบไม่เบลอ'
else:
    r = max(a.w / W, a.h / H); nw, nh = round(W * r), round(H * r)
    im = im.resize((nw, nh), Image.BOX); l, t = (nw - a.w) // 2, (nh - a.h) // 2
    im = im.crop((l, t, l + a.w, t + a.h)); how = f'ขนาดไม่ลงตัว ({W}×{H}) → ครอบตรงกลางแล้วย่อ · ตรวจด้วยตาอีกที'
px = im.load(); cache = {}
for y in range(a.h):
    for x in range(a.w):
        r_, g, b, al = px[x, y]
        if al < 128: px[x, y] = (0, 0, 0, 0); continue
        c = (r_, g, b)
        if c not in cache: cache[c] = min(P, key=lambda p: (p[0]-c[0])**2*3 + (p[1]-c[1])**2*4 + (p[2]-c[2])**2*2)
        px[x, y] = cache[c] + (255,)
im.save(a.out)
used = len({px[x, y] for y in range(a.h) for x in range(a.w) if px[x, y][3]})
print(f'✅ {a.out} · {a.w}×{a.h} · {how} · ใช้ {used} สีจากพาเลต')
