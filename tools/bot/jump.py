#!/usr/bin/env python3
"""⏩ ข้ามปีเร็วไปกลางเกม (ใช้กับ beat.py / play.py ผ่าน JUMP=<อายุ>)
บอส: ทดสอบไม่ต้องเล่นเรียงปี ข้ามไปเลย เพราะต้องเช็คเรทเกมกลางเกมด้วย
วิธี: เปิดออโต้ + ความเร็ว 16 ให้เกมเลือกเอง (ตัวละครโตจริง ไม่ได้ยัดค่า) · ปิดหน้าต่างอื่น/มินิเกมแบบรีบ
ตายก่อนถึง → เกิดใหม่แล้วลองอีก (คืนอายุที่ตายไว้ในผล)
ใช้เดี่ยว: python3 tools/bot/jump.py <โลก> <อายุ>"""
import time

# ปิดหน้าต่างที่ไม่ใช่ตัวเลือก (ออโต้เลือกตัวเลือกให้เอง) · มินิเกม → ปุ่มออโต้/ข้าม/ยอมแพ้
SKIP=r"""()=>{try{const mk=document.getElementById('modal'),k=modalOpen&&mk?mk.dataset.k||'':'';
 for(const id of ['cpOv','coach','tipCard'])document.querySelectorAll('#'+id).forEach(e=>e.remove());
 try{if(document.getElementById('ctOv')&&typeof ctEnd==='function')ctEnd()}catch(e){}
 const vis=b=>b&&b.getClientRects().length&&!b.disabled;
 const ov=document.querySelector('#hrtOv,#xsEnd,#ghr,#mgRdy');
 if(ov){const bs=[...ov.querySelectorAll('button')].filter(vis);const p=bs.find(b=>/ออโต้|อัตโนมัติ|ข้าม|ยอมแพ้|ตกลง|ปิด|ไปต่อ/.test(b.textContent||''))||bs[0];if(p){p.click();return 'ov'}}
 if(k==='choice'){if(!choice._cur)return'';const age=S.age;const w=window.__jw=window.__jw||{};if(w.t!==choice._cur.title){w.t=choice._cur.title;w.at=Date.now()}
  if(Date.now()-w.at>1500){choiceRun(Math.floor(Math.random()*(choice._cur.opts||[0]).length));w.t=null;return'pick'}return''}
 if(k){const bs=[...mk.querySelectorAll('button')].filter(vis);
  const p=bs.find(b=>/ออโต้|อัตโนมัติ|ข้าม|ยอมแพ้|รับพลัง|ตกลง|เข้าใจ|ไปต่อ|เริ่ม/.test(b.textContent||'')&&!/ซื้อ|เติม|ลบ|เกิดใหม่|จบชีวิต|กลับหน้าแรก/.test(b.textContent||''));
  if(p){p.click();return 'btn:'+k}const x=mk.querySelector('.xbtn');if(x)x.click();else closeM();return 'close:'+k}
 if(paused)togglePause();return''}catch(e){return 'err '+e}}"""

STK=r"""()=>{const m=document.getElementById('modal');const o={};const t=(k,f)=>{try{o[k]=f()}catch(e){o[k]='x'}};
 t('mk',()=>modalOpen?m.dataset.k:'');t('cur',()=>String((choice._cur||{}).title||'').slice(0,40));t('q',()=>choice._q.length);t('paused',()=>paused);t('auto',()=>auto);t('speed',()=>speed);
 t('acc',()=>acc);t('rq',()=>revealQ.length);t('hold',()=>CK.hold?CK.hold-Date.now():0);t('timer',()=>!!timer);t('guard',()=>(window._guard&&_guard.log||[]).slice(-3));
 t('ov',()=>[...document.querySelectorAll('body > div')].filter(e=>{const z=+getComputedStyle(e).zIndex;return z>=100&&e.getClientRects().length&&e.getBoundingClientRect().height>200}).map(e=>e.id+'.'+String(e.className).slice(0,30)).slice(0,5));
 t('pz',()=>window._pzWhy||window._pzR||'');return o}"""

def jump(pg, age, limit=240, log=None):
    """เดินเร็วจนอายุ >= age · คืน dict {ok, age, sec, deaths:[อายุที่ตาย], stuck}"""
    t0=time.time();deaths=[];last=None;lt=time.time()
    # ทางเร็ว: ใช้ปุ่มแอดมิน ⏩ ข้ามปี (admSkip ใน app.js · วิ่ง passYear จริงทีละปี ตัวเลือกสุ่ม) ทีละ 5 ปี
    if pg.evaluate("()=>typeof admSkip==='function'"):
        for _ in range(60):
            st=pg.evaluate("()=>({a:!!(S&&S.alive),g:S?S.age:-1})")
            if not st['a'] or st['g']>=age:break
            pg.evaluate(f"()=>{{try{{admSkip(Math.min(5,{age}-S.age))}}catch(e){{console.error('JUMP '+e)}}}}");pg.wait_for_timeout(300);pg.evaluate(SKIP)
    pg.evaluate("()=>{try{auto=true;speed=16;if(typeof CFG!=='undefined')CFG.len=120}catch(e){}}")
    while time.time()-t0<limit:
        pg.wait_for_timeout(200)
        try:st=pg.evaluate("()=>({a:!!(S&&S.alive),g:S?S.age:-1,on:document.getElementById('game').classList.contains('on')})")
        except Exception:continue
        if st['a'] and st['g']>=age:
            pg.evaluate("()=>{try{auto=false;speed=1;CFG.len=250}catch(e){}}")
            return {'ok':True,'age':st['g'],'sec':round(time.time()-t0),'deaths':deaths}
        if not st['a']:
            if last is not None and (not deaths or deaths[-1]!=last):deaths.append(last)
            return {'ok':False,'age':st['g'],'sec':round(time.time()-t0),'deaths':deaths,'dead':True}
        if st['g']!=last:last=st['g'];lt=time.time()
        elif time.time()-lt>40:
            return {'ok':False,'age':st['g'],'sec':round(time.time()-t0),'deaths':deaths,'stuck':pg.evaluate(STK)}
        r=pg.evaluate(SKIP)
        if log is not None and r:log.append([st['g'],r])
        # ออโต้กับความเร็วอาจถูกระบบอื่นรีเซ็ต
        pg.evaluate("()=>{try{if(!auto)auto=true;if(speed<16)speed=16}catch(e){}}")
    return {'ok':False,'age':last,'sec':round(time.time()-t0),'deaths':deaths,'timeout':True}

if __name__=='__main__':
    import sys,json
    from playwright.sync_api import sync_playwright
    W=sys.argv[1] if len(sys.argv)>1 else 'murim';A=int(sys.argv[2]) if len(sys.argv)>2 else 40
    SJ={'mw':"wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){}},4000)",'beast':"wpSel('beast');window._bpDirect=1;goBeastLife()",'sky':"wpSel('sky');skyStart()",'fog':"wpSel('fog');window._fogSel=0;fogStart()"}
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':860});err=[]
        pg.on('pageerror',lambda e:err.append(str(e)[:160]))
        pg.add_init_script('try{localStorage.setItem("murim_coach","\\"done\\"");localStorage.setItem("murim_stats",JSON.stringify({lives:5}));["murim_ctour","murim_ctour2","murim_coOff","murim_nothink","murim_warn20","murim_r20w","murim_tut"].forEach(k=>localStorage.setItem(k,"1"))}catch(e){}')
        pg.route('**/api/**',lambda r:r.fulfill(status=200,content_type='application/json',body='{"ok":0}'))
        pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(6000)
        pg.evaluate("()=>{document.querySelectorAll('#cpOv,#coach').forEach(e=>e.remove());try{closeM()}catch(e){};"+SJ.get(W,f"wpSel('{W}');qStart()")+"}");pg.wait_for_timeout(6000)
        lg=[];r=jump(pg,A,log=lg);r['err']=err[:5];r['acts']=len(lg);print(json.dumps(r,ensure_ascii=False))
        b.close()
