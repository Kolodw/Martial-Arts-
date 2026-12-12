#!/usr/bin/env python3
"""เปิดมินิเกมกลาง (MGX) ทุกแบบในแต่ละโลก แล้วเช็คว่าปุ่มในหน้ามินิเกม "กดถึงจริง" ไม่ถูกอะไรทับ
(จับบั๊กแบบ CSS ของโลกหนึ่งไปทำเลย์เอาต์มินิเกมพังในอีกโลก เช่น ปุ่มเริ่มรับศึกในทะลุฟ้า)
ใช้:  python3 tools/bot/mgcheck.py [murim sky fog ...]   (ต้องเปิด python3 -m http.server 8765 ไว้)"""
import sys, os, re
from playwright.sync_api import sync_playwright
URL = os.environ.get('BOT_URL', 'http://localhost:8765/index.html')
WORLDS = sys.argv[1:] or ['murim', 'sky', 'fog', 'mw']
SJ = {'beast': "wpSel('beast');window._bpDirect=1;goBeastLife();setTimeout(()=>{const b=[...document.querySelectorAll('#modal button')].find(b=>b.offsetParent&&/เกิด/.test(b.textContent));b&&b.click()},2500)",
      'hell': "wpSel('murim');CFG.chm=1;qStart()",
      'mw': "wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},4000)",
      'sky': "wpSel('sky');skyStart();setTimeout(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/ใช้ชีวิต/.test(b.textContent));b&&b.click()},5000)",
      'fog': "wpSel('fog');window._fogSel=0;fogStart();setTimeout(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled&&/ใช้ชีวิต/.test(b.textContent));b&&b.click()},5000)"}
RDY = r"""()=>{const r=document.getElementById('mgRdy');if(!r)return 0;const b=[...r.querySelectorAll('button')].find(b=>/พร้อม|เริ่ม/.test(b.textContent))||r.querySelector('button')||r;b.click();return 1}"""
HIT = r"""()=>{try{if(window._obCoOff&&document.getElementById('coach'))_obCoOff(1)}catch(e){}document.querySelectorAll('#coach,#ctOv').forEach(e=>e.remove());const m=document.getElementById('modal');if(!m||!modalOpen)return {open:false};const bad=[];
 for(const b of m.querySelectorAll('button')){if(!b.offsetParent||b.disabled)continue;const r=b.getBoundingClientRect();if(r.width<4||r.height<4)continue;
  const x=r.left+r.width/2,y=r.top+r.height/2;if(y<0||y>innerHeight)continue;const e=document.elementFromPoint(x,y);
  if(!e||!(e===b||b.contains(e))){const o=e&&(e.closest('button')||e);bad.push((b.id||b.textContent.trim().slice(0,14))+' ⟵ ทับโดย '+(o?(o.id||o.className||o.tagName).toString().slice(0,30)+' "'+(o.textContent||'').trim().slice(0,12)+'"':'?'))}}
 return {open:true,k:m.dataset.k,bad}}"""
fails = 0
with sync_playwright() as p:
    try: b = p.chromium.launch(channel='chrome')
    except Exception: b = p.chromium.launch()
    for w in WORLDS:
        pg = b.new_page(viewport={'width': 390, 'height': 844}); errs = []
        pg.on('pageerror', lambda e: errs.append((str(e)[:160]+' @ '+' | '.join([l.strip() for l in str(getattr(e,'stack','') or '').split('\n')[1:3]]))[:420]))
        pg.add_init_script('try{localStorage.setItem("murim_coach","\\"done\\"");localStorage.setItem("murim_mgAuto","0");localStorage.setItem("murim_mgyOff","0");["murim_ctour","murim_ctour2","murim_coOff","murim_r20w"].forEach(k=>localStorage.setItem(k,"1"))}catch(e){}')
        pg.goto(URL); pg.wait_for_timeout(6000)
        pg.evaluate("()=>{try{document.querySelectorAll('#cpOv,#coach').forEach(e=>e.remove());closeM();choice._cur=null;" + SJ.get(w, f"wpSel('{w}');qStart()") + "}catch(e){}}")
        pg.wait_for_timeout(12000 if w in ('sky', 'mw', 'fog', 'beast') else 6000)
        kinds = pg.evaluate("()=>{try{return _mgKinds()}catch(e){return []}}")
        bad_w = []
        for k in kinds:
            pg.evaluate("()=>{try{closeM()}catch(e){}choice._cur=null;auto=false;paused=true;window._mgR=undefined}")
            pg.wait_for_timeout(150)
            pg.evaluate("k=>{try{MGX(k,{t:'test',L:['ก ข','ค ง','จ ฉ'],n:9,N:9},s=>window._mgR=s)}catch(e){console.error(e)}}", k)
            pg.wait_for_timeout(700)
            if pg.evaluate(RDY): pg.wait_for_timeout(500)
            r = pg.evaluate(HIT)
            if r.get('bad'):
                bad_w.append((k, r['bad'][:3]))
            pg.evaluate("()=>{try{if(MGo&&MGo.t)clearInterval(MGo.t)}catch(e){}try{closeM()}catch(e){}}")
        if w == 'sky':  # มินิเกมเฉพาะทะลุฟ้า
            src = open(os.path.join(os.path.dirname(__file__), '..', '..', 'w', 'sky.js'), encoding='utf-8').read()
            sk = set()
            for arr in re.findall(r"const MG(?:\d|ALL)=\[([^\]]*)\]", src): sk |= set(re.findall(r"'(\w+)'", arr))
            jobs = [('sky', k) for k in sorted(sk)] + [('xc', 'dodge'), ('xc', 'lock'), ('wf', 'pair'), ('wf', 'rush'), ('av', 'orb'), ('av', 'simon'), ('av', 'sync')]
            for f, k in jobs:
                pg.evaluate("()=>{try{_sky.mgReset();closeM()}catch(e){}choice._cur=null;auto=false;paused=true}")
                pg.wait_for_timeout(150)
                pg.evaluate("a=>{try{_sky.mgx(a[0],a[1],s=>window._mgR=s)}catch(e){console.error('mgx '+a+' '+e)}}", [f, k])
                pg.wait_for_timeout(700)
                if pg.evaluate(RDY): pg.wait_for_timeout(500)
                r = pg.evaluate(HIT)
                if not r.get('open'): bad_w.append((f + ':' + k, ['ไม่เปิดหน้ามินิเกม']))
                elif r.get('bad'): bad_w.append((f + ':' + k, r['bad'][:3]))
                pg.evaluate("()=>{const b=[...document.querySelectorAll('#modal button')].find(b=>/ข้าม/.test(b.textContent));if(b)b.click()}")
                pg.wait_for_timeout(1600)
            kinds = kinds + [f + ':' + k for f, k in jobs]
            pg.evaluate("()=>{try{_sky.mgReset();closeM()}catch(e){}}")
        # มินิเกมชุดกลาง mg2 (ใช้ทุกโลก/โหมดท้าทาย) + ของเฉพาะโลก (ฮันเตอร์ _mhMg · หมอก _fogMg)
        extra = [("mg2:" + i, "_mg2H.play(%r,{},s=>window._mgR=s)" % i) for i in pg.evaluate("()=>{try{return Object.keys(_mg2G)}catch(e){return []}}")] if (w == 'murim' or os.environ.get('MG2ALL')) else []
        if w == 'mw':
            pg.evaluate("()=>{try{wNeed&&wNeed('mhw')}catch(e){}}"); pg.wait_for_timeout(3000)
            extra += [("mh:" + k, "_mhMg(%r,'ทดสอบ','',{},s=>window._mgR=s)" % k) for k in ['gauge', 'lane', 'mash', 'pick', 'simon', 'tap']]
        if w == 'fog':
            extra += [("fog:" + k, "_fogMg.%s(s=>window._mgR=s)" % k) for k in ['ash', 'gear', 'liar', 'mist', 'dream', 'dw']]
        for name, js in extra:
            pg.evaluate("()=>{try{closeM()}catch(e){}choice._cur=null;auto=false;paused=true;window._mgR=undefined}")
            pg.wait_for_timeout(150)
            ok = pg.evaluate("()=>{try{" + js + ";return 1}catch(e){return String(e).slice(0,80)}}")
            pg.wait_for_timeout(700)
            if pg.evaluate(RDY): pg.wait_for_timeout(500)
            r = pg.evaluate(HIT)
            if ok != 1: bad_w.append((name, ['เรียกไม่ได้: ' + str(ok)]))
            elif not r.get('open'): bad_w.append((name, ['ไม่เปิดหน้ามินิเกม']))
            elif r.get('bad'): bad_w.append((name, r['bad'][:3]))
            pg.evaluate("()=>{const b=[...document.querySelectorAll('#modal button')].find(b=>/ข้าม|ยอมแพ้/.test(b.textContent));if(b)b.click();else try{closeM()}catch(e){}}")
            pg.wait_for_timeout(900)
        kinds = kinds + [n for n, _ in extra]
        print(f'{w}: เช็ค {len(kinds)} มินิเกม · ปุ่มถูกทับ {len(bad_w)} · error {len(errs)}')
        for k, bl in bad_w: print('   ', k, bl)
        for e in errs[:5]: print('    ERR', e)
        fails += len(bad_w) + len(errs)
        pg.close()
    b.close()
sys.exit(1 if fails else 0)
