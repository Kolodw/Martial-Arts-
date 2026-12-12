#!/usr/bin/env python3
"""🌬️ ตัววัดความรัวที่ ×1 (gate.sh เรียก · ปิดได้ด้วย BEAT=0)
ผู้เล่นรีวิว: "×1 เหตุการณ์/ตัวเลือกขึ้นรัวจนเลิกเล่น" → วัดแบบคนจริง: ×1 ไม่ออโต้ อ่าน 2.5 วิแล้วกดข้อแรก
ผ่าน = หน้าต่างตัวเลือก (ที่ไม่ใช่ตอนต่อ 🔗) เด้งหลังหน้าต่างก่อนปิดไม่ต่ำกว่า 1 วิ · ไม่เกิน 10 หน้าต่าง/นาที · ไม่มี error JS
· หัวเรื่องมี undefined/NaN (ค่าในเรื่องหาย เช่น ชื่อ S ชนกันระหว่างระบบ) = ไม่ผ่าน
· หน้าต่างอื่นหัวเรื่องเดิมเด้งซ้ำ ≥3 ครั้ง (ปิดแล้วเด้งกลับ เช่น คำแนะนำโลกทะลุฟ้าเคยวนทุก 3 วิ) = ไม่ผ่าน
ใช้: python3 tools/bot/beat.py <โลก> <วินาที> [out.json]   (โลก: murim xian mw soul sky fog)
ไฟล์ผล: {"w","sec","n","per_min","min_gap","fast":[...],"err":[...],"ok"}"""
import json,sys,time,os,re
from playwright.sync_api import sync_playwright
W=sys.argv[1] if len(sys.argv)>1 else 'murim';SEC=int(sys.argv[2]) if len(sys.argv)>2 else 60;OUT=sys.argv[3] if len(sys.argv)>3 else f'/tmp/beat_{W}.json'
URL=os.environ.get('BOT_URL','http://localhost:8765/index.html')
CH={'hell':1,'short':2,'junk':3}
SJ={'mw':"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},4000)",'beast':"wpSel('beast');window._bpDirect=1;goBeastLife()",
    'sky':"wpSel('sky');skyStart()",'fan':"wpSel('fan');wLoad('fan').then(()=>{window.fanStart('iso');setTimeout(()=>{try{window.fanGo()}catch(e){}},1800)})",'fog':"wpSel('fog');window._fogSel=0;fogStart()"}
PROBE=r"""()=>{window.__B={ev:[],t0:Date.now()};let lm=false,lc='';
 setInterval(()=>{try{const mo=modalOpen&&document.getElementById('mask').classList.contains('on');const m=document.getElementById('modal');const k=mo?m.dataset.k:'';
  const ct=k==='choice'?String((choice._cur||{}).title||'').replace(/<[^>]+>/g,'').slice(0,30):(k?String((m.querySelector('h3')||{}).textContent||'').slice(0,30):'');
  if(mo!==lm||ct!==lc){__B.ev.push([Date.now()-__B.t0,mo?'open':'close',k,ct,(m.querySelector('.btChip')||m.dataset.bt==='u')?1:0]);lm=mo;lc=ct}}catch(e){}},50)}"""
res={'w':W,'sec':SEC,'err':[]}
with sync_playwright() as p:
    try: b=p.chromium.launch(channel='chrome')
    except Exception: b=p.chromium.launch()
    pg=b.new_page(viewport={'width':420,'height':860})
    pg.on('pageerror',lambda e:res['err'].append(str(e)[:200]))
    pg.add_init_script('try{localStorage.setItem("murim_coach","\\"done\\"");localStorage.setItem("murim_stats",JSON.stringify({lives:5}));["murim_ctour","murim_ctour2","murim_coOff","murim_nothink","murim_warn20","murim_r20w","murim_tut"].forEach(k=>localStorage.setItem(k,"1"))}catch(e){}')
    pg.route('**/api/**',lambda r:r.fulfill(status=200,content_type='application/json',body='{"ok":0}'))
    pg.goto(URL);pg.wait_for_timeout(6000)
    k0='murim' if W in CH else W
    pg.evaluate("()=>{document.querySelectorAll('#cpOv,#coach').forEach(e=>e.remove());try{closeM()}catch(e){};"+SJ.get(W,f"wpSel('{k0}');"+(f"CFG.chm={CH[W]};" if W in CH else '')+"qStart()")+"}")
    for _ in range(30):
        pg.wait_for_timeout(1000)
        if pg.evaluate("()=>!!(typeof S!=='undefined'&&S&&S.alive&&document.getElementById('game').classList.contains('on')&&!modalOpen)"):break
        # หน้าตั้งค่าก่อนเกิดของบางโลก (ทะลุฟ้า/หมอก/แฟนตาซี) → กดปุ่มหลักไปเรื่อยๆ เหมือนคนรีบเริ่ม
        pg.evaluate(r"""()=>{try{const vis=b=>b&&b.getClientRects().length&&!b.disabled;const all=[...document.querySelectorAll('button,.opt')].filter(vis).filter(b=>!b.closest('#game .ctrl,#tDock .nav,#frTopR'));
          const mk=document.getElementById('modal');if(modalOpen&&mk&&mk.dataset.k==='lgin'){closeM();return}const p=all.find(b=>/🐣\s*เกิด|ใช้ชีวิต/.test(b.textContent||'')&&(b.closest('#modal')||!document.getElementById('title').classList.contains('on')))||all.find(b=>b.matches('#modal .opt'))||all.find(b=>b.closest('#modal')&&/เกิด|ใช้ชีวิต|เริ่ม|ตกลง|ถัดไป|ยืนยัน|ไปต่อ|เข้าใจ|ข้าม/.test(b.textContent||''))||all.find(b=>/ใช้ชีวิต|เริ่ม|ตกลง|ถัดไป|ยืนยัน|ไปต่อ|เข้าใจ|ข้าม/.test(b.textContent||''));if(p)p.click()}catch(e){}}""")
    if os.environ.get('JUMP'):  # ⏩ ข้ามไปกลางเกมก่อนวัด (tools/bot/jump.py)
        sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from jump import jump
        res['jump']=jump(pg,int(os.environ['JUMP']))
        if not res['jump']['ok']:res['err'].append('JUMP '+json.dumps(res['jump'],ensure_ascii=False)[:160])
    pg.evaluate("()=>{try{closeM()}catch(e){};choice._cur=null;choice._q=[];if(paused)togglePause();speed=1;auto=false}")
    if os.environ.get('SHOT'):pg.screenshot(path=os.environ['SHOT'])
    a0=pg.evaluate("()=>S?S.age:-1");pg.evaluate(PROBE);t0=time.time()
    while time.time()-t0<SEC:
        pg.wait_for_timeout(2500)
        try:
            k=pg.evaluate("()=>modalOpen&&document.getElementById('mask').classList.contains('on')&&document.getElementById('modal').dataset.k")
            if k=='choice' and pg.query_selector('#modal .opt'): pg.click('#modal .opt >> nth=0',timeout=1500)
            elif k: pg.evaluate("()=>{const x=document.querySelector('#modal .xbtn');if(x)x.click();else closeM()}")
        except Exception: pass
    ev=pg.evaluate("()=>__B.ev");res['yrs']=pg.evaluate("()=>S?S.age:-1")-a0;res['wk']=pg.evaluate("()=>{try{return _q3.wk()}catch(e){return''}}");res['cl']=pg.evaluate("()=>{try{return _beat.cl.slice(-30)}catch(e){return[]}}");b.close()
opens=[];last_close=None;fast=[]
for t,kind,k,ct,cont in ev:
    if kind=='close': last_close=t;continue
    if k!='choice': continue
    opens.append(t)
    if last_close is not None and not cont:
        g=(t-last_close)/1000
        if g<1.0: fast.append([round(g,2),ct])
pops=[1 for t,kind,k,ct,cont in ev if kind=='open' and k and k!='choice'];res['pops_min']=round(len(pops)/(SEC/60),1);res['popk']=[[round(t/1000,1),k,ct] for t,kind,k,ct,cont in ev if kind=='open' and k and k!='choice']
res['n']=len(opens);res['per_min']=round(len(opens)/(SEC/60),1);res['fast']=fast
import collections as _c
rep=_c.Counter(k+'|'+ct for _,k,ct in res['popk'] if ct and not re.match(r'^(lgin|duel|play|mg|mg2|c2mg|mhmg|qigame|rlm|fogmg|skymg|chmg|fanmg)$',k));res['loop']=[[k,n] for k,n in rep.items() if n>=3]
bad=[x for x in (res.get('cl') or [])+res['popk'] if re.search(r'undefined|NaN|\[object',str(x))];res['bad']=bad
res['ok']=(not bad) and (not fast) and res['per_min']<=10 and not res['err'] and not res['loop']
json.dump(res,open(OUT,'w'),ensure_ascii=False)
print(('✅' if res['ok'] else '❌'),f"{W:6}{(' อายุ'+str(res['jump']['age'])) if res.get('jump') else ''} {res['yrs']} ปี · ตัวเลือก {res['n']} ครั้ง · {res['per_min']}/นาที · หน้าต่างอื่น {res['pops_min']}/นาที · เด้งต่อกันเร็วเกิน {len(fast)} ครั้ง"+(f" {fast[:3]}" if fast else '')+(f" · error {len(res['err'])}" if res['err'] else '')+(f" · หน้าต่างวนเด้งซ้ำ {res['loop']}" if res['loop'] else '')+(f" · หัวเรื่องพัง (undefined/NaN) {bad[:3]}" if bad else ''))
sys.exit(0 if res['ok'] else 1)
