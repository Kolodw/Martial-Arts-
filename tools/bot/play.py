#!/usr/bin/env python3
"""บอตเล่นจริง — เปิดเกมในเบราว์เซอร์ ปล่อยเวลาเดินตามตัวจับเวลาจริงของเกม แล้วกดปุ่มเหมือนผู้เล่น
ใช้หาเวลาค้าง (ปีไม่เดิน) · ข้อผิดพลาด JS · เหตุการณ์ที่วนซ้ำ ในแต่ละโลก
วิธีใช้:  python3 -m http.server 8765  (ที่ root ของ repo)  แล้ว  python3 tools/bot/play.py <world> <วินาที> [out.json]
world = murim xian mw soul loop beast sky fog fan hell short junk
ต้องมี: pip install playwright && playwright install chromium (หรือมี Google Chrome)
ไม่แตะเซฟจริงของใคร — ใช้โปรไฟล์เบราว์เซอร์ชั่วคราวทุกครั้ง"""
import json,sys,time,random,collections,os
from playwright.sync_api import sync_playwright
# TRACE=1 → จดลำดับ choice/modal/closeM/choiceShow ไว้แนบตอนค้าง (หาว่าใครปิด/ทับหน้าต่าง)
TR=r"""()=>{window.__tr=[];const T=m=>{__tr.push((Date.now()%100000)+' '+m)};
const oc=choice;choice=function(t,x,o){T('choice('+String(t).slice(0,24)+') cur='+(choice._cur?String(choice._cur.title).slice(0,20):'-')+' mo='+modalOpen+' k='+document.getElementById('modal').dataset.k);const r=oc.apply(this,arguments);T('  ->cur='+(choice._cur?String(choice._cur.title).slice(0,20):'-')+' q='+(choice._q||[]).length);return r};Object.assign(choice,oc);
{let cv=choice._cur;Object.defineProperty(choice,'_cur',{get(){return cv},set(v){if(v&&v!==cv)T('SETCUR '+String(v.title).slice(0,20)+' '+new Error().stack.split('\n').slice(2,5).join('|').replace(/blob:[^:]+:/g,'b:').replace(/http:\/\/localhost:8765\//g,''));cv=v},configurable:true,enumerable:true});let lc=choice;setInterval(()=>{if(choice!==lc){lc=choice;T('REWRAP choice')}},200)}
{const op=passYear;let n=0,lt=0;passYear=function(){const a0=S&&S.age;const r=op.apply(this,arguments);if(S&&S.age===a0){n++;if(Date.now()-lt>3000){lt=Date.now();T('passYear ไม่เดิน x'+n+' DU='+(typeof DU!=='undefined'&&DU?(DU.name||1):0)+' w='+(chDeq._w?1:0)+' qrY='+S._qrY+' kp='+!!(S.kalpa&&S.kalpa.pend)+' mo='+modalOpen+' cur='+!!choice._cur+' q='+(choice._q||[]).length);n=0}}return r};window.passYear=passYear}
{const mk=document.getElementById('mask'),cl=mk.classList,rm=cl.remove.bind(cl),tg=cl.toggle.bind(cl);const st=()=>new Error().stack.split('\n').slice(2,5).join('|').replace(/blob:[^:]+:/g,'b:').replace(/http:\/\/localhost:8765\//g,'');cl.remove=function(...a){if(a.includes('on')&&cl.contains('on'))T('MASK-OFF mo='+modalOpen+' k='+document.getElementById('modal').dataset.k+' '+st());return rm(...a)};cl.toggle=function(a,f){if(a==='on')T('MASK-TOGGLE '+f+' '+st());return tg(a,f)};const d=Object.getOwnPropertyDescriptor(Element.prototype,'className');Object.defineProperty(mk,'className',{get(){return d.get.call(this)},set(v){T('MASK-CLASSNAME='+v+' '+st());d.set.call(this,v)}});new MutationObserver(()=>{if(modalOpen&&!cl.contains('on')&&!window.__mkW){window.__mkW=1;T('MASK hidden while modalOpen k='+document.getElementById('modal').dataset.k+' pm='+pendModal+' rq='+revealQ.length);setTimeout(()=>window.__mkW=0,1500)}}).observe(mk,{attributes:true,attributeFilter:['class']})}
window.__ckH=()=>{try{if(CK.__h)return;CK.__h=1;let v=CK.hold;let lt=0;Object.defineProperty(CK,'hold',{get(){return v},set(x){if(x>Date.now()+500&&Date.now()-lt>2500){lt=Date.now();T('HOLD+'+(x-Date.now())+' '+new Error().stack.split('\n').slice(2,4).join('|').replace(/blob:[^:]+:/g,'b:').replace(/http:\/\/localhost:8765\//g,''))}v=x},configurable:true,enumerable:true})}catch(e){}};__ckH();setInterval(__ckH,1000);
const om=modal;modal=function(h,k){T('modal k='+k+' h3='+((/<h3>(.*?)<\/h3>/.exec(h)||[])[1]||'').slice(0,24));return om.apply(this,arguments)};window.modal=modal;
const ocm=closeM;closeM=function(){T('closeM cur='+(choice._cur?String(choice._cur.title).slice(0,20):'-')+' '+(new Error().stack.split('\n').slice(2,4).join('|').replace(/http:\/\/localhost:8765\//g,'')));return ocm.apply(this,arguments)};window.closeM=closeM;
const ocr=choiceRun;choiceRun=function(i){T('choiceRun '+i+' cur='+(choice._cur?String(choice._cur.title).slice(0,20):'-'));return ocr.apply(this,arguments)};window.choiceRun=choiceRun;
const osh=choiceShow;choiceShow=function(){T('choiceShow cur='+(choice._cur?String(choice._cur.title).slice(0,20):'-'));return osh.apply(this,arguments)};window.choiceShow=choiceShow;
}"""
W=sys.argv[1] if len(sys.argv)>1 else 'murim';DUR=int(sys.argv[2]) if len(sys.argv)>2 else 180;OUT=sys.argv[3] if len(sys.argv)>3 else f'/tmp/bot_{W}.json'
URL=os.environ.get('BOT_URL','http://localhost:8765/index.html')
CH={'hell':1,'short':2,'junk':3}
STATE=r"""()=>{try{const m=document.getElementById('modal');return{alive:!!(S&&S.alive),age:S?S.age:null,name:S?S.name:null,cur:choice._cur?String(choice._cur.title||'').replace(/<[^>]+>/g,'').slice(0,60):null,
 mo:!!modalOpen,mk:m?m.dataset.k||'':'',paused:!!paused,hid:document.hidden,rq:(typeof revealQ!=='undefined'&&revealQ)?revealQ.length:-1,pm:(typeof pendModal!=='undefined')?!!pendModal:null,acc:typeof acc!=='undefined'?acc:null,len:CFG.len,rdU:Math.round(((window._rdU||0)-Date.now())/1000),ck:(typeof CK!=='undefined')?JSON.stringify(CK).slice(0,80):null,mdv:!!(document.getElementById('mask')&&document.getElementById('mask').classList.contains('on')),q:(choice._q||[]).length,min:!!choice._min,auto:!!auto,spd:speed,off:!!(window._offGame&&window._offGame()),w:(S&&S.mw)?(S.mw.sky?'sky':S.mw.fog?'fog':'mw'):S?(S.beastMode?'beast':S.xian?'xian':S.ch||'murim'):null}}catch(e){return{err:String(e)}}}"""
CLICK=r"""()=>{const vis=b=>b&&b.offsetParent&&!b.disabled&&getComputedStyle(b).pointerEvents!=='none';
 document.querySelectorAll('[data-bot]').forEach(e=>e.removeAttribute('data-bot'));const hov=document.getElementById('hrtOv')||document.getElementById('xsEnd');if(hov){const hb=[...hov.querySelectorAll('button')].filter(vis);if(hb.length){const x=hb[Math.floor(Math.random()*hb.length)];x.setAttribute('data-bot','1');return'hrt'}}const rdy=document.querySelector('#mgRdy button');if(rdy&&vis(rdy)){rdy.setAttribute('data-bot','1');return'ready'}const m0=document.getElementById('modal');if(choice._cur&&!modalOpen){try{choiceShow()}catch(e){}return'show'}if(modalOpen&&!document.getElementById('mask').classList.contains('on'))return'wait-hidden';if(!m0)return'';const all=[...document.querySelectorAll('button,[onclick]')].filter(vis);const txt=b=>(b.textContent||'').trim();const oc=b=>b.getAttribute('onclick')||'';
 const skipTour=all.find(b=>/ไม่ต้องสอนแล้ว/.test(txt(b)));if(skipTour){skipTour.setAttribute('data-bot','1');return'tour'}
 const m=document.getElementById('modal');const inM=m?all.filter(b=>m.contains(b)):[];
 const opts=inM.filter(b=>b.matches('.opt[data-i]'));if(opts.length){const b=opts[Math.floor(Math.random()*opts.length)];b.setAttribute('data-bot','1');return'opt:'+txt(b).slice(0,24)}
 const meta=/chInfoTog|chLockTog|minChoice|LS\.set|toggle|Tog\(|share|copy|buy|shop|pay|slip|reset|clearSave|endLife|goHome|delSave|openRealm/i; // openRealm: ปุ่มเปิดคัมภีร์ในหน้า 📖 โลกนี้ (w/kq.js) พาไปหน้าคัมภีร์ทะลุฟ้าที่บอตปิดไม่เป็น
 const bad=/✕|ปิด|ยกเลิก|ลบ|จบชีวิตนี้|เกิดใหม่|กลับหน้าแรก|ซื้อ|เติม|สลิป|ตั๋ว|รีเซ็ต|แชร์|คัดลอก|ดาวน์โหลด|ไม่ต้องถามอีก|ย่อไว้/;
 const ok=inM.filter(b=>(!meta.test(oc(b))||/เข้าใจแล้ว|ตกลง|เริ่มเลย/.test(txt(b)))&&!bad.test(txt(b)));const pref=ok.filter(b=>/ข้าม|ถัดไป|ตกลง|เข้าใจ|เริ่ม|ไปต่อ|ยืนยัน|รับ|เลือก|เกิด|ดำเนินต่อ/.test(txt(b)));
 const c=pref.length?pref:ok;if(c.length){const b=c[Math.floor(Math.random()*Math.min(c.length,5))];b.setAttribute('data-bot','1');return txt(b).slice(0,30)}
 const x=inM.find(b=>/✕|ปิด/.test(txt(b)));if(x){x.setAttribute('data-bot','1');return'close'}try{closeM()}catch(e){}return'closeM'}"""
def main():
  rep={'world':W,'sec':DUR,'lives':0,'years':0,'errors':collections.Counter(),'stucks':[],'repeats':[],'clicks':0,'worlds_seen':collections.Counter()}
  with sync_playwright() as p:
    try:b=p.chromium.launch(channel='chrome')
    except Exception:b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':420,'height':900});pg=ctx.new_page()
    def er(t):
      t=str(t)
      if 'Failed to load resource' in t or 'net::' in t or 'favicon' in t:return
      rep['errors'][t[:220]]+=1
    pg.on('pageerror',lambda e:er('PAGE '+str(e)+' @ '+' | '.join([l.strip() for l in (getattr(e,'stack','') or '').split('\n')[1:3]]).replace('http://localhost:8765/','')));pg.on('console',lambda m:er('CON '+m.text) if m.type=='error' else None)
    pg.add_init_script('try{localStorage.setItem("murim_coach","\\"done\\"");localStorage.setItem("murim_stats",JSON.stringify({lives:9}));["murim_ctour","murim_ctour2","murim_coOff","murim_nothink","murim_r20w"].forEach(k=>localStorage.setItem(k,"1"))}catch(e){}')
    if os.environ.get('BOT_INIT'):pg.add_init_script(os.environ['BOT_INIT'])  # ตัวบันทึกเพิ่มเติม (เช่น tools/bot/popups.py)
    pg.goto(URL);pg.wait_for_timeout(6000)
    SJ={'mw':"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){console.error('BOTSTART '+e)}},4000)",
        'beast':"wpSel('beast');window._bpDirect=1;goBeastLife()",
        'sky':"wpSel('sky');skyStart()",'fan':"wpSel('fan');wLoad('fan').then(()=>{window.fanStart('iso');setTimeout(()=>{try{window.fanGo()}catch(e){console.error('BOTSTART '+e)}},1800)})",'fog':"wpSel('fog');window._fogSel=0;fogStart()"}
    def start():
      k='murim' if W in CH else W
      js=SJ.get(W,f"wpSel('{k}');"+(f"CFG.chm={CH[W]};" if W in CH else '')+"qStart()")
      pg.evaluate("()=>{try{document.querySelectorAll('#cpOv,#coach').forEach(e=>e.remove());closeM();choice._cur=null;"+js+"}catch(e){console.error('BOTSTART '+e)}}")
      pg.wait_for_timeout(5000)
    start()
    if os.environ.get('TRACE'):
      try:pg.evaluate(TR)
      except Exception:pass
    t0=time.time();last_age=None;last_change=time.time();life_titles=collections.Counter();same_mk=0;prev_mk=None;lives=0
    while time.time()-t0<DUR:
      pg.wait_for_timeout(250)
      try:st=pg.evaluate(STATE)
      except Exception as e:rep['errors']['BOT '+str(e)[:120]]+=1;continue
      pg.evaluate("()=>{try{if(window._rdU&&window._rdReset)window._rdReset()}catch(e){}try{if(window._obCoOff&&document.getElementById('coach'))_obCoOff(1)}catch(e){}try{if(document.getElementById('ctOv')&&typeof ctEnd==='function')ctEnd()}catch(e){}try{document.querySelectorAll('#cpOv').forEach(e=>e.remove());if(typeof CFG!=='undefined')CFG.len=250;paused=false;speed=1}catch(e){}}")
      if st.get('w'):rep['worlds_seen'][st['w']]+=1
      if st.get('cur'):life_titles[st['cur']]+=0
      if not st.get('alive') and not st.get('mo'):
        try:
          h=pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.disabled).find(b=>/ใช้ชีวิต|ไปเกิด ▶|^ไปเกิด/.test((b.textContent||'').trim()));if(b){b.setAttribute('data-bot','2');return 1}return 0}")
          if h:pg.click('[data-bot="2"]',timeout=2500);pg.wait_for_timeout(1500);continue
        except Exception:pass
      if not st.get('mo') and not st.get('cur'):
        try:
          if pg.evaluate("()=>!!document.getElementById('hrtOv')"):
            pg.evaluate(CLICK);pg.click('[data-bot=\"1\"]',timeout=2500);last_change=time.time();continue
        except Exception:pass
      if st.get('mo') or st.get('cur'):
        mk=(st.get('mk'),st.get('cur'))
        same_mk=same_mk+1 if mk==prev_mk else 0;prev_mk=mk
        if st.get('mk') in ('duel','play','c2mg','mhmg','qigame','mg','mg2','mgame','rlm') and same_mk>12:
          rep.setdefault('interactive',collections.Counter())[st.get('mk')]+=1
          pg.evaluate("()=>{try{const b=[...document.querySelectorAll('#modal button,#mgRdy button,#mgRdy')].find(b=>b.offsetParent&&/อัตโนมัติ|ออโต้|auto|ยอมแพ้|ข้าม|รับพลัง/i.test(b.textContent||''));if(b)b.click();else closeM()}catch(e){}}");same_mk=0;last_change=time.time();continue
        if same_mk==12 and st.get('mo') and not st.get('cur'):
          # หน้าต่างที่ไม่ใช่เหตุการณ์ (ร้าน/ข้อมูล) เปิดนานเกิน → กดปิดเหมือนคนจริง (เดิมบอตกดปุ่มข้างในวนจนนับเป็นค้าง)
          pg.evaluate("()=>{try{const x=document.querySelector('#modal .xbtn');if(x&&x.offsetParent)x.click();else closeM()}catch(e){}}");pg.wait_for_timeout(400);continue
        if same_mk>25:
          rep['stucks'].append({'kind':'modal-loop','age':st.get('age'),'mk':st.get('mk'),'cur':st.get('cur'),'w':st.get('w')});pg.evaluate("()=>{try{closeM();choice._cur=null}catch(e){}}");same_mk=0
        else:
          t=pg.evaluate(CLICK);rep['clicks']+=1
          try:
            if pg.query_selector('[data-bot="1"]'):pg.click('[data-bot="1"]',timeout=2500)
          except Exception as e:
            m=str(e);i=m.find('intercepts pointer events')
            if i>0:rep['errors']['BLOCKED-CLICK '+m[max(0,i-160):i].split('\n')[-1].strip()[:160]]+=1
            elif 'stable' in m:
              # ปุ่มที่มีแอนิเมชันวนไม่หยุด (กะพริบ/เต้น) → playwright รอ "นิ่ง" ไม่จบ · คนจริงกดได้ปกติ → กดแบบไม่รอนิ่ง
              try:pg.click('[data-bot="1"]',timeout=1500,force=True);rep['errors']['CLICK-FORCED (ปุ่มขยับตลอด) '+str(t)[:30]]+=1
              except Exception as e2:
                gone=pg.evaluate("()=>{const b=document.querySelector('[data-bot=\"1\"]');return !b||!b.offsetParent}")
                if not gone:rep['errors']['CLICK-FAIL '+str(t)[:30]+' :: '+str(e2)[:160]]+=1
            elif pg.evaluate("()=>{const b=document.querySelector('[data-bot=\"1\"]');return !!(b&&b.offsetParent)}"):rep['errors']['CLICK-FAIL '+str(t)[:30]+' :: '+' / '.join(l.strip() for l in m.split('\n')[1:6])[-260:]]+=1
          if st.get('cur') and t and t.startswith('opt:') and st['cur']!=getattr(main,'_lastc',None):life_titles[st['cur']]+=1;main._lastc=st['cur']
      # ตัวเลือกเปลี่ยนเรื่อง (เช่นสอบเข้าสำนักหลายด่าน) = เกมยังเดินอยู่ ไม่นับเป็นปีค้าง · ค้างจริงคือเรื่องเดิมค้างอยู่นานหรือไม่มีอะไรบนจอ
      if st.get('cur') and st.get('cur')!=getattr(main,'_progc',None):main._progc=st.get('cur');last_change=time.time()
      # บันทึกใหม่ขึ้นเรื่อยๆ (ตัวเลือกติดกันหลายเรื่อง · ระบบหน่วงปีให้อ่านทัน) = ยังเดินอยู่ · แต่ถ้าปีไม่เดินเกิน 45 วิ นับว่าค้างแม้ข้อความวิ่ง
      try:
        fc=pg.evaluate("()=>{const f=document.getElementById('feed');return f?f.childElementCount+'/'+((f.lastElementChild||{}).textContent||'').length:''}")
        if fc!=getattr(main,'_fc',None):
          main._fc=fc
          if time.time()-getattr(main,'_agechg',time.time())<45:last_change=time.time()
      except Exception:pass
      if st.get('alive'):
        if st.get('age')!=last_age:
          if last_age is not None and st['age'] is not None and last_age is not None and st['age']>last_age:rep['years']+=st['age']-last_age
          last_age=st.get('age');last_change=time.time();main._agechg=time.time()
        elif time.time()-last_change>float(os.environ.get('STUCK','12')) and not (st.get('mo') and st.get('mk') in ('duel','play','c2mg','mhmg','qigame','mg','mg2','mgame','mgx','skymg','fogmg','chmg','bwmg','mgp','mghall','mgd','aianim','rlm')):  # มินิเกม/หน้าต่างรอคนกด = ไม่ใช่ปีค้าง
          try:
            extra=pg.evaluate("()=>({tk:(()=>{try{return{rq:revealQ.length,hold:CK.hold?CK.hold-Date.now():0,acc,lastNotable:Date.now()-lastNotable}}catch(e){return String(e)}})(),guard:(window._guard&&window._guard.log||[]).slice(-6),mc:(document.getElementById('modal')||{}).className+' | mask:'+(document.getElementById('mask')||{}).className+' | btn:'+document.querySelectorAll('#modal button').length+' | opt:'+[...document.querySelectorAll('#modal button')].slice(0,3).map(b=>{const cs=getComputedStyle(b);return (b.textContent||'').trim().slice(0,8)+'/'+cs.display+'/'+cs.visibility+'/'+b.offsetParent}).join(';'),top:[...document.querySelectorAll('#modal button')].filter(b=>b.offsetParent).slice(0,4).map(b=>{const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return (b.textContent||'').trim().slice(0,10)+' → '+(e?(e===b||b.contains(e)?'OK':(e.id||'')+'.'+String(e.className||'').slice(0,40)+' in '+((e.closest('[id]')||{}).id||'')):'none')}),tmr:typeof timer!=='undefined'?!!timer:null,body:document.body.className.slice(0,120),vis:[...document.querySelectorAll('#game button,#game [onclick]')].filter(b=>b.offsetParent).slice(-12).map(b=>(b.textContent||'').trim().slice(0,18)),log:[...document.querySelectorAll('#log > *, #feed > *')].slice(-3).map(e=>e.textContent.slice(0,80)),tr:(window.__tr||[]).slice(-30),py:(()=>{const o={};const t=(k,f)=>{try{o[k]=f()}catch(e){o[k]='x'}};t('mgQ',()=>window._mgQn&&_mgQn());t('popQ',()=>JSON.stringify(window._popQ&&_popQ()));t('kp',()=>!!(S.kalpa&&S.kalpa.pend));t('xa',()=>!!(S._xa&&S._xa.run));t('wr',()=>!!window._wrOn);t('hell',()=>typeof hellDue==='function'&&hellDue());t('chw',()=>chDeq._w);t('kP',()=>window._kPend);return o})(),free:{mgb:!!(window._mgBusy&&window._mgBusy()),ov:[...document.querySelectorAll('#dsOv,#rvCine,#recap,#mgRdy,#hrtOv,#ghr')].map(e=>e.id),hold:(typeof CK!=='undefined'?CK.hold-Date.now():null),game:document.getElementById('game').classList.contains('on')},gl:(window._guard&&_guard.log||[]).slice(-4),du:(typeof DU!=='undefined'&&DU)?JSON.stringify(DU).slice(0,200):null,rdy:(()=>{const g=document.getElementById('mgRdy');if(!g)return null;const cs=getComputedStyle(g);return cs.display+'/'+cs.visibility+'/'+cs.opacity+'/'+g.getBoundingClientRect().height+' in '+(g.parentElement&&g.parentElement.id)})(),ov:[...document.querySelectorAll('body > div')].filter(e=>{const z=+getComputedStyle(e).zIndex;return z>=1000&&e.offsetParent!==null&&e.getBoundingClientRect().height>200}).map(e=>e.id+'.'+String(e.className).slice(0,30)).slice(0,6)})")
          except Exception:extra=None
          try:
            extra['tk2']=pg.evaluate("()=>new Promise(r=>{const a0=acc,h0=CK.hold;setTimeout(()=>{try{r({acc0:a0,acc1:acc,h0:h0?h0-Date.now():0,h1:CK.hold?CK.hold-Date.now():0,rq:revealQ.length,age:S.age})}catch(e){r(String(e))}},2000)})")
          except Exception as e:extra=extra or {};extra['tk2']=str(e)[:100]
          shot=f'/tmp/bot_{W}_stuck{len(rep["stucks"])}.png'
          try:pg.screenshot(path=shot)
          except Exception:pass
          rep['stucks'].append({'kind':'year-stuck','age':st.get('age'),'state':st,'extra':extra,'shot':shot});last_change=time.time()
          pg.evaluate("()=>{try{closeM();choice._cur=null;paused=false}catch(e){}}")
      elif not st.get('alive') and not st.get('mo') and not st.get('cur') and time.time()-last_change>6:
        if life_titles:rep['repeats'].append([[k,v] for k,v in life_titles.most_common(6) if v>2])
        life_titles=collections.Counter();lives+=1;rep['lives']=lives;last_age=None;start();last_change=time.time()
    if life_titles:rep['repeats'].append([[k,v] for k,v in life_titles.most_common(6) if v>2])
    try:rep['extra']=pg.evaluate("()=>window.__botX||null")
    except Exception:pass
    b.close()
  rep['errors']=rep['errors'].most_common(25);rep['interactive']=dict(rep.get('interactive',{}));rep['worlds_seen']=dict(rep['worlds_seen'])
  json.dump(rep,open(OUT,'w'),ensure_ascii=False,indent=1)
  print(W,'lives',rep['lives'],'years',rep['years'],'errors',len(rep['errors']),'stucks',len(rep['stucks']),'seen',rep['worlds_seen'])
main()
