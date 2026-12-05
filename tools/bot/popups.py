#!/usr/bin/env python3
"""🪟 ตรวจหน้าต่างเด้งช่วงต้นชีวิต — รัน play.py พร้อมตัวบันทึกทุกครั้งที่ #modal เปลี่ยน แล้วสรุป
ใช้:  python3 tools/bot/popups.py [โลก] [วินาที] [new|old]
 - เด้งเอง = หน้าต่างที่เปิดโดยไม่มีการแตะใน 1.2 วิก่อนหน้า
 - ทับกัน = หน้าต่างเด้งเองขึ้นมาแทนหน้าต่างอื่นที่ยังเปิดอยู่ (ของเดิมหายไปโดยผู้เล่นไม่ได้ปิด)
 new = เครื่องใหม่ (ยังไม่เคยจบชีวิต) · old = ผู้เล่นเก่า (ค่าเริ่ม)"""
import json,os,subprocess,sys,collections
W=sys.argv[1] if len(sys.argv)>1 else 'murim';SEC=sys.argv[2] if len(sys.argv)>2 else '300';MODE=sys.argv[3] if len(sys.argv)>3 else 'old'
REC=r"""(()=>{const X=window.__botX={ev:[],t0:Date.now()};let lastTap=0,prev='',prevOpen=false;
addEventListener('pointerdown',()=>{lastTap=Date.now()},true);addEventListener('click',()=>{lastTap=Date.now()},true);
let pi='';setInterval(()=>{try{const e=document.getElementById('isl');const tx=e&&e.classList.contains('on')?(e.textContent||'').trim().slice(0,50):'';if(tx&&tx!==pi)X.ev.push({t:Math.round((Date.now()-X.t0)/1000),k:'isl',h:tx,self:1,over:'',age:(typeof S!=='undefined'&&S)?S.age:null});pi=tx}catch(e){}},250);
setInterval(()=>{try{const m=document.getElementById('modal');if(!m)return;const open=!!window.modalOpen||(typeof modalOpen!=='undefined'&&modalOpen);const k=m.dataset.k||'';const h=((m.querySelector('h3,h2,b')||{}).textContent||'').trim().slice(0,40);const sig=open?k+'|'+h:'';
 if(sig!==prev){if(open){const self=Date.now()-lastTap>1200;X.ev.push({t:Math.round((Date.now()-X.t0)/1000),k,h,self:self?1:0,over:(self&&prevOpen)?prev:'',age:(typeof S!=='undefined'&&S)?S.age:null})}prev=sig;prevOpen=open}}catch(e){}},120)})();"""
if MODE=='new':REC="try{localStorage.removeItem('murim_stats')}catch(e){};"+REC
env=dict(os.environ,BOT_INIT=REC)
out=f'/tmp/pop_{W}.json'
subprocess.run([sys.executable,os.path.join(os.path.dirname(__file__),'play.py'),W,SEC,out],env=env)
r=json.load(open(out));ev=(r.get('extra') or {}).get('ev') or []
isl=[e for e in ev if e['k']=='isl'];ev=[e for e in ev if e['k']!='isl']
selfs=[e for e in ev if e['self']];over=[e for e in selfs if e['over'] and e['k']!='choice']
print(f"\n🪟 {W} {SEC} วิ · หน้าต่างทั้งหมด {len(ev)} · ทับกัน (ไม่นับตัวเลือก) {len(over)}")
c=collections.Counter((e['k'],e['h']) for e in selfs if e['k']!='choice')
print(f"  ตัวเลือกเหตุการณ์ (เกมปกติ) {sum(1 for e in selfs if e['k']=='choice')} · หน้าต่างอื่นที่เด้งเอง {sum(1 for e in selfs if e['k']!='choice')}")
print(f"  ป้ายแจ้งเตือน (island) {len(isl)} · นาทีแรก {sum(1 for e in isl if e['t']<=60)}")
for e in isl[:25]:print(f"    t={e['t']:>3}s อายุ {e['age']}: {e['h']}")
for (k,h),n in c.most_common(15):print(f"  เด้งเอง ×{n}  [{k}] {h}")
for e in over[:15]:print(f"  ⚠️ ทับ t={e['t']}s อายุ {e['age']}: [{e['k']}] {e['h']}  ← ทับ {e['over']}")
first=[e for e in selfs if e['t']<=300]
print(f"  5 นาทีแรก: หน้าต่างอื่นเด้งเอง {sum(1 for e in first if e['k']!='choice')} ครั้ง")
