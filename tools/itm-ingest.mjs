// 🖼️ นำรูปไอเทมที่เจนจาก ChatGPT เข้าเกม — node tools/itm-ingest.mjs <โฟลเดอร์รูป>
//  รูปชื่อ p001.png … (ตรงกับ docs/itm-prompts/p001.md) · ตาราง 4×4 ขนาดใดก็ได้ (ปกติ 1024×1024)
//  ทำ: ตัด 16 ช่อง → ย่อเหลือ 64px (ตัดขอบว่างให้ของอยู่กลาง) → รวมเป็นชีต itm/itm<N>.webp (8×12 = 96 ช่อง) → อัปเดต itm/map.json {id:[N,ช่อง]}
//  ต้องมี python3 + Pillow (pip install pillow)
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = process.argv[2];
if (!dir) { console.log('ใช้: node tools/itm-ingest.mjs <โฟลเดอร์ที่มี p001.png …>'); process.exit(1) }
const list = JSON.parse(fs.readFileSync(path.join(root, 'docs/itm-prompts/list.json'), 'utf8'));
const py = `
import json,sys,os
from PIL import Image
root,src=sys.argv[1],sys.argv[2]
L=json.load(open(os.path.join(root,'docs/itm-prompts/list.json')))
mp_path=os.path.join(root,'itm/map.json');os.makedirs(os.path.join(root,'itm'),exist_ok=True)
mp=json.load(open(mp_path)) if os.path.exists(mp_path) else {}
cells=[]
for g in L:
  f=os.path.join(src,g['img']+'.png')
  if not os.path.exists(f): continue
  im=Image.open(f).convert('RGBA');W,H=im.size;cw,ch=W/4,H/4
  for k,iid in enumerate(g['ids']):
    c=im.crop((int((k%4)*cw),int((k//4)*ch),int((k%4+1)*cw),int((k//4+1)*ch)))
    bb=c.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
    if bb:
      c=c.crop(bb);s=max(c.size);sq=Image.new('RGBA',(s,s),(0,0,0,0));sq.paste(c,((s-c.size[0])//2,(s-c.size[1])//2));c=sq
    c=c.resize((56,56),Image.LANCZOS);t=Image.new('RGBA',(64,64),(0,0,0,0));t.paste(c,(4,4),c);cells.append((iid,t))
# ต่อจากชีตเดิม: ช่องที่มีรูปแล้วเก็บไว้ ของใหม่ใส่ต่อท้าย
used={}
for iid,(sh,ci) in mp.items(): used.setdefault(sh,set()).add(ci)
sheets={}
def sheet(n):
  if n not in sheets:
    p=os.path.join(root,'itm','itm%d.webp'%n)
    sheets[n]=Image.open(p).convert('RGBA') if os.path.exists(p) else Image.new('RGBA',(512,768),(0,0,0,0))
  return sheets[n]
n=1;ci=0
for iid,t in cells:
  if iid in mp: sh,c0=mp[iid];sheet(sh).paste(t,((c0%8)*64,(c0//8)*64));continue
  while ci in used.get(n,set()) or ci>=96:
    if ci>=96: n+=1;ci=0
    else: ci+=1
  sheet(n).paste(t,((ci%8)*64,(ci//8)*64));mp[iid]=[n,ci];used.setdefault(n,set()).add(ci);ci+=1
for k,im in sheets.items(): im.save(os.path.join(root,'itm','itm%d.webp'%k),'WEBP',quality=85,method=6)
json.dump(mp,open(mp_path,'w'))
print('นำเข้า',len(cells),'ชิ้น · ชีต',sorted(sheets),'· มีรูปรวม',len(mp))
`;
execFileSync('python3', ['-c', py, root, path.resolve(dir)], { stdio: 'inherit' });
