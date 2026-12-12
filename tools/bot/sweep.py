#!/usr/bin/env python3
"""🧭 ไล่ตรวจทุกช่วงอายุในชีวิตเดียว (บอส: เช็คละเอียดทุกปีทุกอายุ เพราะมีข้ามอายุแล้ว)
ทุก STEP ปี: ข้ามด้วย admSkip (ปุ่มแอดมิน · เปิดอมตะเฉพาะตอนข้าม กันตายกลางทาง) → เล่นแบบคน ×1 เป็นเวลา SEC วิ แล้ววัด
 · ตัวเลือก/นาที ≤10 · หน้าต่างอื่น/นาที · เด้งต่อกัน <1 วิ · ปีค้าง (อายุไม่ขยับ 40 วิ ไม่มีหน้าต่าง)
 · error JS · ค่าใน S เป็น NaN/Infinity · หัวเรื่องมี undefined/NaN · หัวเรื่องเดิมซ้ำ ≥3 ในช่วงเดียว
 · ระหว่างข้ามปี: error JS + ค่าเพี้ยนก็นับ (ทุกปีที่ข้ามผ่าน)
ใช้: python3 tools/bot/sweep.py <โลก> [STEP=10] [SEC=40] [MAX=100] [out.json]
ผลบรรทัดละช่วงอายุ + ไฟล์ json"""
import sys,os,json,time,re,collections
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from jump import SKIP
from playwright.sync_api import sync_playwright
W=sys.argv[1] if len(sys.argv)>1 else 'murim';STEP=int(sys.argv[2]) if len(sys.argv)>2 else 10;SEC=int(sys.argv[3]) if len(sys.argv)>3 else 40
MAX=int(sys.argv[4]) if len(sys.argv)>4 else 100;OUT=sys.argv[5] if len(sys.argv)>5 else f'/tmp/sweep_{W}.json'
URL=os.environ.get('BOT_URL','http://localhost:8765/index.html')
CH={'hell':1,'short':2,'junk':3}
SJ={'mw':"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},4000)",'beast':"wpSel('beast');window._bpDirect=1;goBeastLife()",
    'sky':"wpSel('sky');skyStart()",'fan':"wpSel('fan');wLoad('fan').then(()=>{window.fanStart('iso');setTimeout(()=>{try{window.fanGo()}catch(e){}},1800)})",'fog':"wpSel('fog');window._fogSel=0;fogStart()"}
PROBE=r"""()=>{window.__B={ev:[],t0:Date.now()};let lm=false,lc='';clearInterval(window.__Bi);
 window.__Bi=setInterval(()=>{try{const mo=modalOpen&&document.getElementById('mask').classList.contains('on');const m=document.getElementById('modal');const k=mo?m.dataset.k:'';
  const ct=k==='choice'?String((choice._cur||{}).title||'').replace(/<[^>]+>/g,'').slice(0,40):(k?String((m.querySelector('h3')||{}).textContent||'').slice(0,40):'');
  if(mo!==lm||ct!==lc){__B.ev.push([Date.now()-__B.t0,mo?'open':'close',k,ct,(m.querySelector('.btChip')||m.dataset.bt==='u')?1:0,S?S.age:-1]);lm=mo;lc=ct}}catch(e){}},50)}"""
# ค่าเพี้ยนใน S (ลึก 2 ชั้น) · ข้ามของที่ตั้งใจเป็น Infinity ไม่มี → นับหมด
BAD=r"""()=>{const out=[];const seen=new Set();const chk=(o,p,d)=>{if(!o||typeof o!=='object'||seen.has(o)||d>2)return;seen.add(o);
 for(const k of Object.keys(o).slice(0,400)){const v=o[k];if(typeof v==='number'&&!isFinite(v))out.push(p+k+'='+v);else if(typeof v==='string'&&/\bundefined\b|\bNaN\b|\[object/.test(v)&&v.length<200)out.push(p+k+'="'+v.slice(0,40)+'"');else if(v&&typeof v==='object')chk(v,p+k+'.',d+1)}};
 try{chk(S,'S.',0)}catch(e){}try{if(S&&S.hp>S.maxHp*1.5+10)out.push('hp>maxHp '+S.hp+'/'+S.maxHp)}catch(e){}
 try{const f=document.getElementById('feed');[...(f?f.children:[])].slice(-40).forEach(e=>{const t=e.textContent||'';if(/\bundefined\b|\bNaN\b|\[object/.test(t))out.push('feed: '+t.slice(0,60))})}catch(e){}
 try{const h=document.querySelector('#game .box.top');if(h&&/\bundefined\b|\bNaN\b/.test(h.textContent))out.push('header: '+h.textContent.replace(/\s+/g,' ').slice(0,60))}catch(e){}
 return [...new Set(out)].slice(0,12)}"""
INIT='try{localStorage.setItem("murim_coach","\\"done\\"");localStorage.setItem("murim_stats",JSON.stringify({lives:5}));["murim_ctour","murim_ctour2","murim_coOff","murim_nothink","murim_warn20","murim_r20w","murim_tut"].forEach(k=>localStorage.setItem(k,"1"))}catch(e){}'
rep={'w':W,'step':STEP,'sec':SEC,'bands':[],'jumpErr':[],'jumpBad':[]}
def main():
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':860});errs=[]
    pg.on('pageerror',lambda e:errs.append((str(e).split('\n')[0])[:200]))
    pg.add_init_script(INIT)
    pg.route('**/api/**',lambda r:r.fulfill(status=200,content_type='application/json',body='{"ok":0}'))
    pg.goto(URL,timeout=60000);pg.wait_for_timeout(6000)
    k0='murim' if W in CH else W
    pg.evaluate("()=>{document.querySelectorAll('#cpOv,#coach').forEach(e=>e.remove());try{closeM()}catch(e){};"+SJ.get(W,f"wpSel('{k0}');"+(f"CFG.chm={CH[W]};" if W in CH else '')+"qStart()")+"}")
    for _ in range(30):
      pg.wait_for_timeout(1000)
      if pg.evaluate("()=>!!(typeof S!=='undefined'&&S&&S.alive&&document.getElementById('game').classList.contains('on'))"):break
      if pg.evaluate("()=>typeof S!=='undefined'&&!!S&&S.alive"):pg.evaluate(SKIP)
      else:
            pg.evaluate(r"""()=>{try{const vis=b=>b&&b.getClientRects().length&&!b.disabled;const all=[...document.querySelectorAll('button,.opt')].filter(vis).filter(b=>!b.closest('#game .ctrl,#tDock .nav,#frTopR'));
              const mk=document.getElementById('modal');if(modalOpen&&mk&&mk.dataset.k==='lgin'){closeM();return}const p=all.find(b=>/🐣\s*เกิด|ใช้ชีวิต/.test(b.textContent||'')&&(b.closest('#modal')||!document.getElementById('title').classList.contains('on')))||all.find(b=>b.matches('#modal .opt'))||all.find(b=>b.closest('#modal')&&/เกิด|ใช้ชีวิต|เริ่ม|ตกลง|ถัดไป|ยืนยัน|ไปต่อ|เข้าใจ|ข้าม/.test(b.textContent||''))||all.find(b=>/ใช้ชีวิต|เริ่ม|ตกลง|ถัดไป|ยืนยัน|ไปต่อ|เข้าใจ|ข้าม/.test(b.textContent||''));if(p)p.click()}catch(e){}}""")
    if not pg.evaluate("()=>!!(typeof S!=='undefined'&&S&&S.alive)"):print(f'❌ {W} เริ่มชีวิตไม่ได้');sys.exit(1)
    target=pg.evaluate("()=>S.age")
    while target<=MAX:
      # ⏩ ข้ามไปอายุเป้า (อมตะเฉพาะตอนข้าม)
      e0=len(errs)
      for _ in range(80):
        st=pg.evaluate("()=>({a:!!(S&&S.alive),g:S?S.age:-1})")
        if not st['a'] or st['g']>=target:break
        pg.evaluate(f"()=>{{try{{const g=S.admGod;S.admGod=true;admSkip(Math.min(5,{target}-S.age));if(S)S.admGod=g}}catch(e){{console.error('SWEEP '+e)}}}}")
        pg.wait_for_timeout(200);pg.evaluate(SKIP)
        bad=pg.evaluate(BAD)
        if bad:rep['jumpBad'].append([st['g'],bad])
      if len(errs)>e0:rep['jumpErr'].append([target,collections.Counter(errs[e0:]).most_common(5)])
      st=pg.evaluate("()=>({a:!!(S&&S.alive),g:S?S.age:-1})")
      if not st['a']:rep['died']=st['g'];break
      # ▶ เล่นแบบคน ×1
      pg.evaluate("()=>{try{closeM()}catch(e){};choice._cur=null;choice._q=[];if(paused)togglePause();speed=1;auto=false}")
      pg.evaluate(PROBE);a0=st['g'];e0=len(errs);t0=time.time();lastA=a0;lastT=time.time();stuck=[]
      while time.time()-t0<SEC:
        pg.wait_for_timeout(2500)
        try:
          k=pg.evaluate("()=>modalOpen&&document.getElementById('mask').classList.contains('on')&&document.getElementById('modal').dataset.k")
          if k=='choice' and pg.query_selector('#modal .opt'):
            n=pg.evaluate("()=>document.querySelectorAll('#modal .opt').length");pg.click(f'#modal .opt >> nth={int(time.time()*7)%max(1,n)}',timeout=1500)
          elif k:pg.evaluate(SKIP)
          else:pg.evaluate(SKIP)
          g=pg.evaluate("()=>S&&S.alive?S.age:-1")
          if g<0:break
          if g!=lastA:lastA=g;lastT=time.time()
          elif time.time()-lastT>40 and not k:stuck.append(pg.evaluate("()=>({q:choice._q.length,paused,acc,rq:revealQ.length,g:(window._guard&&_guard.log||[]).slice(-2)})"));lastT=time.time()
        except Exception as ex:pass
      ev=pg.evaluate("()=>__B.ev");dur=time.time()-t0
      opens=[];last_close=None;fast=[]
      for t,kind,k,ct,cont,ag in ev:
        if kind=='close':last_close=t;continue
        if k!='choice':continue
        opens.append(ct)
        if last_close is not None and not cont and (t-last_close)/1000<1.0:fast.append([round((t-last_close)/1000,2),ct])
      pops=[(k,ct) for t,kind,k,ct,cont,ag in ev if kind=='open' and k and k!='choice']
      rpt=collections.Counter(k+'|'+ct for k,ct in pops if ct and not re.match(r'^(lgin|duel|play|mg|mg2|c2mg|mhmg|qigame|rlm|fogmg|skymg|chmg|fanmg|bwmg|mgx|dungeon)$',k))
      crp=collections.Counter(opens)
      g1=pg.evaluate("()=>S?S.age:-1");alive=pg.evaluate("()=>!!(S&&S.alive)")
      band={'age':a0,'to':g1,'yrs':(g1-a0) if g1>=0 else None,'ch_min':round(len(opens)/(dur/60),1),'pop_min':round(len(pops)/(dur/60),1),
            'fast':fast,'stuck':stuck,'err':collections.Counter(errs[e0:]).most_common(5),'bad':pg.evaluate(BAD),
            'loopPop':[[k,n] for k,n in rpt.items() if n>=3],'loopCh':[[k,n] for k,n in crp.items() if n>=3 and k],
            'undef':[x for x in opens+[c for _,c in pops] if re.search(r'undefined|NaN|\[object',x)],'titles':opens[:12]}
      band['ok']=band['ch_min']<=10 and not fast and not stuck and not band['err'] and not band['bad'] and not band['loopPop'] and not band['loopCh'] and not band['undef']
      rep['bands'].append(band)
      flag='✅' if band['ok'] else '❌'
      why=[]
      if band['ch_min']>10:why.append(f"ตัวเลือก {band['ch_min']}/นาที")
      if fast:why.append(f'เด้งต่อ {len(fast)}')
      if stuck:why.append('ปีค้าง')
      if band['err']:why.append('error '+str(band['err'][0][0])[:60])
      if band['bad']:why.append('ค่าเพี้ยน '+band['bad'][0][:50])
      if band['loopPop'] or band['loopCh']:why.append('วนซ้ำ '+str((band['loopPop']+band['loopCh'])[0])[:50])
      if band['undef']:why.append('หัวเรื่องเพี้ยน')
      print(f"{flag} {W:6} อายุ {a0:>3}→{g1:<3} · ตัวเลือก {band['ch_min']}/นาที · หน้าต่างอื่น {band['pop_min']}/นาที {' · '.join(why)}",flush=True)
      if not alive:rep['died']=g1;break
      target=max(target+STEP,g1+1)
    b.close()
  rep['jumpErr']=[[a,e] for a,e in rep['jumpErr']]
  json.dump(rep,open(OUT,'w'),ensure_ascii=False,indent=1)
  if rep['jumpErr'] or rep['jumpBad']:print(f"⚠️ {W} ระหว่างข้ามปี: error {sum(len(e) for _,e in rep['jumpErr'])} ชนิด · ค่าเพี้ยน {len(rep['jumpBad'])} ครั้ง → {OUT}")
  if 'died' in rep:print(f"💀 {W} ตายตอนอายุ {rep['died']}")
main()
