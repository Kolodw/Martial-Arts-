#!/usr/bin/env python3
# ตรวจ UI 10 หน้าจอหลัก ทั้งมือถือ (390) และคอม (1280) แบบเรนเดอร์จริง
# ใช้: python3 tools/ui/audit.py [390,1280] → รายงาน /tmp/ui_audit.json + ภาพ /tmp/ui_audit/*.png
# ตรวจ: ปุ่มทับกัน/ถูกบัง · ปุ่มเล็กกว่า 32px (มือถือ) · ป้ายปุ่มถูกตัด · หลุดขอบจอแนวนอน · ตัวหนังสือ < 11px · คอนทราสต์ต่ำ (พื้นสีทึบ) · ล้นแนวนอน
import asyncio, json, os, sys
from playwright.async_api import async_playwright
URL = os.environ.get('URL', 'http://localhost:8765/')
OUT = '/tmp/ui_audit'; os.makedirs(OUT, exist_ok=True)
WIDTHS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '390,1280').split(',')]

CHECK = r"""(root)=>{
const R=[],vw=innerWidth,vh=innerHeight,mob=vw<600;
const vis=e=>{const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.05)return false;const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.top<vh&&r.right>0&&r.left<vw};
const nm=e=>{const t=(e.innerText||e.getAttribute('aria-label')||e.title||'').trim().replace(/\s+/g,' ').slice(0,28);return (e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+(t?' "'+t+'"':'')};
const sc=e=>{const p=[];let x=e;while(x&&x!==document.body&&p.length<4){p.unshift(x.id?'#'+x.id:x.tagName.toLowerCase()+(typeof x.className==='string'&&x.className?'.'+x.className.trim().split(/\s+/)[0]:''));x=x.parentElement}return p.join('>')};
const base=root?document.querySelector(root):document.body;if(!base)return [{k:'noroot',m:root}];
const btns=[...base.querySelectorAll('button,a[href],[onclick],[role=button],input,select,textarea')].filter(vis).filter(e=>!e.closest('[aria-hidden=true]'));
// 1) ถูกบัง: จุดกลางปุ่มเป็นของคนอื่นที่ไม่ใช่ลูก/แม่
const layerOf=t=>{let x=t;while(x&&x!==document.body){const st=getComputedStyle(x);if(st.position==='fixed'){const r=x.getBoundingClientRect();if(r.width*r.height>vw*vh*.4)return x}x=x.parentElement}return null};
const behind=new Set();
for(const b of btns){const r=b.getBoundingClientRect(),cx=Math.min(vw-1,Math.max(0,r.left+r.width/2)),cy=Math.min(vh-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(cx,cy);if(t&&t!==b&&!b.contains(t)&&!t.contains(b)){const L=layerOf(t);if(L&&!L.contains(b)){behind.add(b);continue}R.push({k:'covered',sev:'HIGH',el:nm(b),by:nm(t),at:sc(b)})}}
const top=btns.filter(b=>!behind.has(b));
// 2) ปุ่มทับกันเอง (กรอบซ้อน > 30% ของปุ่มเล็ก)
for(let i=0;i<top.length;i++)for(let j=i+1;j<top.length;j++){const a=top[i],b=top[j];if(a.contains(b)||b.contains(a))continue;const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();const ix=Math.max(0,Math.min(A.right,B.right)-Math.max(A.left,B.left)),iy=Math.max(0,Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top));const s=Math.min(A.width*A.height,B.width*B.height);if(s>0&&ix*iy/s>.3)R.push({k:'overlap',sev:'HIGH',el:nm(a),by:nm(b),at:sc(a)})}
// 3) ปุ่มเล็ก (มือถือ)
if(mob)for(const b of top){if(b.tagName==='INPUT'&&/checkbox|radio|range/.test(b.type))continue;const r=b.getBoundingClientRect();if(r.width<28||r.height<28)R.push({k:'small',sev:'MEDIUM',el:nm(b),sz:Math.round(r.width)+'x'+Math.round(r.height),at:sc(b)})}
// 4) หลุดขอบจอแนวนอน
for(const b of btns){const r=b.getBoundingClientRect();if(r.right>vw+1||r.left<-1){const s=getComputedStyle(b.parentElement||b);if(/auto|scroll/.test(s.overflowX))continue;let p=b.parentElement,inScroll=false;while(p){const ps=getComputedStyle(p);if(/auto|scroll/.test(ps.overflowX)){inScroll=true;break}p=p.parentElement}if(!inScroll)R.push({k:'offscreen',sev:'HIGH',el:nm(b),x:Math.round(r.left)+'..'+Math.round(r.right),at:sc(b)})}}
// 5) ป้ายปุ่มถูกตัด (ไม่มี ellipsis)
for(const b of btns){if(b.scrollWidth>b.clientWidth+2){const s=getComputedStyle(b);if(s.overflow!=='visible'&&s.textOverflow!=='ellipsis'&&(b.innerText||'').trim())R.push({k:'clipped',sev:'MEDIUM',el:nm(b),at:sc(b)})}}
// 6) ตัวหนังสือเล็ก + คอนทราสต์ (เฉพาะพื้นสีทึบที่หาได้)
const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const sc=/^color\(srgb/.test(c)?1:255;const [r,g,b]=m.slice(0,3).map(v=>{v/=sc;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const bgOf=e=>{let x=e;while(x){const s=getComputedStyle(x);if(s.backgroundImage&&s.backgroundImage!=='none')return null;const c=s.backgroundColor;const m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.92))return c;if(m&&m.length>=4&&+m[3]>.05)return null;x=x.parentElement}return 'rgb(15,12,24)'};
const seen=new Set();let small=0,low=0;
const walker=document.createTreeWalker(base,NodeFilter.SHOW_TEXT);let n;
while(n=walker.nextNode()){const t=n.textContent.trim();if(t.length<2)continue;const e=n.parentElement;if(!e||seen.has(e)||!vis(e))continue;seen.add(e);const s=getComputedStyle(e);const fs=parseFloat(s.fontSize);
 if(fs<11&&small<12){small++;R.push({k:'tiny',sev:'MEDIUM',el:nm(e),fs:fs,at:sc(e)})}
 const bg=bgOf(e);if(!bg||+s.opacity<1)continue;const L1=lum(s.color),L2=lum(bg);if(L1==null||L2==null)continue;const cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const need=fs>=18||(fs>=14&&+s.fontWeight>=700)?3:4.5;if(cr<need&&low<15){low++;R.push({k:'contrast',sev:cr<3?'HIGH':'MEDIUM',el:nm(e),cr:+cr.toFixed(2),fg:s.color,bg,at:sc(e)})}}
// 7) ทั้งหน้าล้นแนวนอน
if(document.scrollingElement.scrollWidth>vw+2)R.push({k:'hscroll',sev:'HIGH',w:document.scrollingElement.scrollWidth});
return R}"""

async def prep(pg):
    await pg.add_init_script("try{localStorage.setItem('murim_lang','th');localStorage.setItem('murim_tut','1');localStorage.setItem('murim_coach','1');localStorage.setItem('murim_cp','1')}catch(e){}")
    await pg.goto(URL, wait_until='domcontentloaded'); await pg.wait_for_timeout(5000)
    await pg.evaluate("try{LS.set('murim_ctour',1);LS.set('murim_ctour2',1);document.querySelectorAll('#cpOv,#coach,.tut-hole,#ctOv').forEach(e=>e.remove())}catch(e){}")

SCREENS = [
 ('home', "try{closeM()}catch(e){};toTitle();scrollTo(0,0)", None),
 ('worlds', "try{closeM()}catch(e){};toTitle();const p=document.getElementById('wPick');p&&p.scrollIntoView({block:'start'})", None),
 ('birth', "try{closeM()}catch(e){};goBirth()", None),
 ('play', "try{closeM()}catch(e){};choice._cur=null;scrollTo(0,0)", 'GAME'),
 ('event', "try{closeM()}catch(e){};choice._cur=null;choice('🧪 เหตุการณ์ทดสอบความยาว','ชายชราท่าทางลึกลับยื่นกล่องไม้เก่าให้คุณ พร้อมบอกว่าข้างในมีสิ่งที่คุณตามหามาทั้งชีวิต แต่ต้องแลกด้วยความทรงจำที่สำคัญที่สุดหนึ่งเรื่อง',[{t:'📦 รับกล่องไว้แล้วเปิดดูทันทีโดยไม่สนใจคำเตือนของชายชรา',s:'เสี่ยง · อาจได้ของล้ำค่า',f(){}},{t:'🙅 ปฏิเสธอย่างสุภาพ',f(){}},{t:'🗡️ ถามว่าเขาเป็นใคร',f(){}}])", 'GAME'),
 ('menu', "try{closeM()}catch(e){};choice._cur=null;openMenu()", 'GAME'),
 ('online', "try{closeM()}catch(e){};openOnline('chat')", 'GAME'),
 ('minigame', "try{closeM()}catch(e){};choice._cur=null;window._wd3&&_wd3.storm(()=>{})", 'GAME'),
 ('ghostrules', "try{closeM()}catch(e){};const o=document.getElementById('hrtOv');o&&o.remove();localStorage.setItem('murim_ghrJS','0');wLoad('ghr').then(()=>{_ghr.enter('hosp');setTimeout(()=>{const b=document.getElementById('ghIn');b&&b.click()},400)})", 'GAME'),
 ('end', "try{closeM()}catch(e){};const o=document.getElementById('hrtOv');o&&o.remove();const g=document.getElementById('ghr');g&&g.remove();choice._cur=null;S.age=67;S.cause='ชราภาพ';S.hp=0;S.alive=false;endGame();setTimeout(()=>{const r=document.getElementById('recap');r&&r.click()},1500)", 'GAME'),
]

async def to_game(pg):
    await pg.evaluate("try{closeM()}catch(e){};toTitle();goBirth()"); await pg.wait_for_timeout(1500)
    await pg.evaluate("try{startLife()}catch(e){try{document.querySelector('#birth .pbtn, #birth button.go').click()}catch(e2){}}"); await pg.wait_for_timeout(3500)
    await pg.evaluate("try{closeM()}catch(e){};choice._cur=null;try{paused=true}catch(e){}")

async def main():
    rep = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        for w in WIDTHS:
            ctx = await b.new_context(viewport={'width': w, 'height': 820 if w < 600 else 820}, device_scale_factor=2 if w < 600 else 1, is_mobile=w < 600, has_touch=w < 600)
            pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
            await prep(pg); ingame = False
            for name, js, need in SCREENS:
                try:
                    if need == 'GAME' and not ingame:
                        await to_game(pg); ingame = True
                    await pg.evaluate(js); await pg.wait_for_timeout(9000 if name == 'end' else 1800)
                    await pg.evaluate("try{if(document.getElementById('ctOv'))ctEnd();document.querySelectorAll('#cpOv,#coach').forEach(e=>e.remove())}catch(e){}")
                    iss = await pg.evaluate(CHECK, None)
                    await pg.screenshot(path=f'{OUT}/{name}_{w}.png')
                    rep[f'{name}@{w}'] = iss
                    print(f'{name}@{w}: {len(iss)}', flush=True)
                    if name == 'end': ingame = False
                except Exception as e:
                    rep[f'{name}@{w}'] = [{'k': 'error', 'm': str(e)[:200]}]; print(name, w, 'ERR', str(e)[:120])
            rep[f'_errors@{w}'] = errs
            await ctx.close()
        await b.close()
    json.dump(rep, open('/tmp/ui_audit.json', 'w'), ensure_ascii=False, indent=1)
asyncio.run(main())
