// ============================================================
// /w/newu.js 🌱 รั้งคนใหม่ (ทุกโลก · โหลดต่อจาก w/grow.js ใน BLOCK 340 · ใช้จุดเกาะ H)
//  ที่มา: กราฟ "คนใหม่หลุดตรงไหน" (7 วันถึง 12-08): เปิดเว็บ→เกิด 59% · เกิด→อายุ 5 เหลือ 2 ใน 3 · ชีวิต 2→5 หาย 80% · กลับวันถัดไป 15%
//  1) หน้าแรกเครื่องใหม่ (ยังไม่เคยเกิด · body.nuNew ใส่ตั้งแต่ app.js): เหลือปุ่ม "🐣 เกิดเลย" ปุ่มเดียว (สุ่มเกิดยุทธภพ ปกติ)
//     + "เลือกโลกเอง ›" เปิดหน้าเต็ม · ป๊อปอัปของล็อกอินไม่เด้งเองจนกว่าจะเกิดครั้งแรก (กดปุ่ม 🎁 เองได้)
//  2) 🎎 พิธีจับของเสี่ยงทาย อายุ 1 ขวบ (3 ชีวิตแรก · ยุทธภพ/เซียน/เทพ/โหมดท้าทาย/ยุคปัจจุบัน) = ตัวเลือกแรกที่เห็นผลทันที
//     (วัยเด็ก 0–4 ขวบของชีวิตแรกเดินเร็วอยู่ที่ w/pace2.js)
//  3) ⏩ ข้ามไปเรื่องสำคัญ (3 ชีวิตแรก อายุ 20+ ที่ ×1): ปุ่มมุมขวาในฉาก → เร่ง ×4 เรื่องจรให้ชะตาเลือก หยุดเองเมื่อเจอเรื่องสำคัญ (w/beat.js) หรือครบ 15 ปี
//  4) การ์ด 🌱 เส้นทางผู้มาใหม่ ในหน้าสรุปชีวิต (5 ชีวิตแรก): ความคืบหน้า 3/5 ชีวิต + รางวัล (ฉายา + สุ่มเกิดเพิ่มชาติหน้า)
//     · ชาติหน้าได้อะไรติดตัว · แนะนำโลกที่ยังไม่เคยลอง · 🔔 เตือนพรุ่งนี้ (เปิดแจ้งเตือน + api pdset d2 ครั้งเดียว)
//  LS: murim_nuD (ชีวิตที่จบ) murim_nuW (โลกที่เคยเกิด) murim_nuRR (สุ่มเกิดเพิ่มรอใช้) murim_nuQ (รางวัลที่รับแล้ว) murim_nuP (ถามแจ้งเตือนแล้ว)
//  S.nuZ (จับของแล้ว) S.nuE (นับชีวิตนี้แล้ว) · window._nu
// ============================================================
try{(()=>{if(window._nu)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const tst=t=>{try{toast(t)}catch(e){}};
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const lives=()=>+((LSg('murim_stats',{})||{}).lives||0);
const grC=()=>{try{return window._grx&&_grx.C()}catch(e){return null}};
const isNew=()=>{const c=grC();return !!(c&&c.d!=='old'&&!((c.n|0)>0))};
let showAll=false;

// ---------------------------------------------------------------- 1) หน้าแรกเครื่องใหม่
function wKey(){try{const wb=window._wbOf&&_wbOf();if(wb&&wb.w)return wb.w}catch(e){}
 try{if(S.beastMode)return'beast';if(S.mw)return S.mw.fog?'fog':S.mw.sky?'sky':S.mw.fan?'fan':S.mw.ani?'ani':'mw';if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'}
function title(){try{const want=isNew()&&!showAll&&!live();if(D.body.classList.contains('nuNew')!==want)D.body.classList.toggle('nuNew',want);
  const t=$i('title');if(!want||!t||$i('nuBox'))return;const big=t.querySelector('.big');if(!big)return;
  big.insertAdjacentHTML('afterend',`<div id="nuBox"><button id="nuGo" type="button">🐣 เกิดเลย</button>
<p>สุ่มเกิดเป็นใครสักคนใน<b>ยุทธภพ</b> · ชีวิตเดินเองทีละปี คุณแค่ตัดสินใจเมื่อเกมถาม</p>
<button id="nuAll" type="button">🗺️ เลือกโลกและโหมดเอง ›</button></div>`);
  $i('nuGo').onclick=()=>{try{crForce=null}catch(e){}try{goBirth()}catch(e){console.error('nuGo',e);showAll=true;title()}};
  $i('nuAll').onclick=()=>{showAll=true;try{$i('nuBox').remove()}catch(e){}title()};
 }catch(e){console.error('nu title',e)}}
title();const tI=setInterval(()=>{title();if(!isNew()){const b=$i('nuBox');if(b)b.remove();if(D.body.classList.contains('nuNew'))D.body.classList.remove('nuNew');clearInterval(tI)}},1500);
// ป๊อปอัปของล็อกอินเด้งเองทุก 20 วิในหน้าแรก → เครื่องใหม่ยังไม่เด้งจนกว่าจะเกิดครั้งแรก (แตะปุ่มเองได้)
try{const _lo=window.lgOpen;if(typeof _lo==='function'&&!_lo._nu){const w=function(){try{const ev=window.event;if(isNew()&&!(ev&&ev.isTrusted))return}catch(e){}return _lo.apply(this,arguments)};w._nu=1;window.lgOpen=w}}catch(e){}

// ---------------------------------------------------------------- 2) 🎎 พิธีจับของเสี่ยงทาย
const ZZ_OK=['murim','xian','god','hell','short','junk','mw'];
const ITEMS={old:[['🗡️ ดาบไม้','ร่างกายแข็งแรงกว่าเด็กทั่วไป',()=>{S.maxHp+=15;S.hp+=15;return'❤️ พลังชีวิตสูงสุด +15'}],
  ['📜 ม้วนตำรา','หัวไว เรียนรู้เร็ว',()=>{S.int+=4;return'🧠 ปัญญา +4'}],
  ['🪙 ถุงเหรียญ','ดวงเงินดี ญาติแวะมาให้ของขวัญ',()=>{S.money+=120;let u='';try{u=' '+curW()}catch(e){}return'💰 +120'+u}],
  ['🌸 ปิ่นดอกไม้','ยิ้มเก่ง ใครเห็นก็เอ็นดู',()=>{S.cha+=4;return'✨ เสน่ห์ +4'}]],
 mw:[['⚽ ลูกบอล','ร่างกายแข็งแรงกว่าเด็กทั่วไป',()=>{S.maxHp+=15;S.hp+=15;return'❤️ พลังชีวิตสูงสุด +15'}],
  ['📚 หนังสือนิทาน','หัวไว เรียนรู้เร็ว',()=>{S.int+=4;return'🧠 ปัญญา +4'}],
  ['💵 ธนบัตร','ดวงเงินดี ญาติแวะมาให้ของขวัญ',()=>{S.money+=120;let u='';try{u=' '+curW()}catch(e){}return'💰 +120'+u}],
  ['🎤 ไมโครโฟนของเล่น','ยิ้มเก่ง ใครเห็นก็เอ็นดู',()=>{S.cha+=4;return'✨ เสน่ห์ +4'}]]};
H.on('year','nu-zz',S0=>{try{if(!S0||!S0.alive||(S0.age|0)!==1||S0.nuZ||lives()>=3)return;let w=wKey();if(S0.ch==='hell'||S0.ch==='short'||S0.ch==='junk')w=S0.mw?'mw':'murim';if(!ZZ_OK.includes(w)||S0.beastMode)return;
 S0.nuZ=1;const L=ITEMS[w==='mw'?'mw':'old'];
 let tr=0;const go=()=>{try{if(!live()||S!==S0)return;const co=$i('coach');if((co&&co.getClientRects().length)||choice._cur||modalOpen){if(++tr<120)setTimeout(go,700);return}choice('🎎 พิธีจับของเสี่ยงทาย',`ครบหนึ่งขวบ ผู้ใหญ่วางของสี่อย่างไว้ตรงหน้า ของชิ้นแรกที่หนูน้อยคว้าจะบอกชะตา<br><small>ของที่จับได้ติดตัวไปทั้งชีวิตนี้</small>`,
  L.map(([t,s,f])=>({t,s,noFate:1,f(){let r='';try{r=f()}catch(e){}try{log(`🎎 <b>จับของเสี่ยงทาย:</b> หนูน้อยคว้า${t}ไว้แน่น ผู้ใหญ่หัวเราะลั่น "${s}" · ${r}`,'good')}catch(e){}}})))}catch(e){console.error('nu zz',e)}};setTimeout(go,300)}catch(e){}});

// ---------------------------------------------------------------- 3) ⏩ ข้ามไปเรื่องสำคัญ
function ffStop(why){const F=window._btFF;if(!F)return;window._btFF=null;try{speed=F.sp||1}catch(e){}chipSet(0);if(why)tst('⏩ หยุดเร่ง · '+why)}
window._btFFstop=ffStop;
function ffGo(){if(!live()||window._btFF)return;window._btFF={sp:(typeof speed!=='undefined'?speed:1),y:S.age|0};try{speed=4;_pzRes('ผู้เล่นกดข้ามไปเรื่องสำคัญ',1)}catch(e){}
 chipSet(2);tst('⏩ เร่งเวลา · เรื่องเล็กให้ชะตาเลือกให้ · หยุดเองเมื่อมีเรื่องสำคัญ')}
// ปุ่มลอยมุมขวาในฉาก (#sceneBox เหนือปุ่มถ่ายภาพ 📸) ไม่ใช้ชิปเกาะ เพราะหน้าจอแบบใหม่ (ux2) ซ่อนชิปไว้ในรายการ "ติดตาม" · แถบล่างโดนการ์ดผลเลือก/เกาะทับ · แถบหัวเป็นแถวเดียวบีบชื่อ
let chip=0;const chipSet=v=>{if(chip===v)return;chip=v;try{let b=$i('nuFF');const top=$i('sceneBox');
 if(!v){if(b)b.remove();return}if(!top)return;if(!b){b=D.createElement('button');b.id='nuFF';b.type='button';top.appendChild(b)}
 b.textContent=v===1?'⏩ ข้ามไปเรื่องสำคัญ':'⏹️ หยุดเร่ง';b.classList.toggle('on',v===2);b.onclick=e=>{e.stopPropagation();if(window._btFF)ffStop('กลับความเร็วปกติ');else ffGo()}}catch(e){}};
setInterval(()=>{try{const F=window._btFF;
 if(F){if(!live())return ffStop('');if((S.age|0)-F.y>=15)return ffStop('ครบ 15 ปี');try{if(auto)return ffStop('')}catch(e){}try{if(choice._cur){if(!F.c0)F.c0=Date.now();else if(Date.now()-F.c0>1500)return ffStop('มีเรื่องให้ตัดสินใจ')}else F.c0=0}catch(e){}return chipSet(2)}
 const ok=live()&&lives()<3&&(S.age|0)>=20&&speed===1&&!auto;chipSet(ok?1:0)}catch(e){}},1000);
H.on('life','nu-ff',()=>ffStop(''));H.on('death','nu-ff',()=>ffStop(''));

// ---------------------------------------------------------------- 4) 🌱 เส้นทางผู้มาใหม่ (หน้าสรุปชีวิต)
const QUEST=[[3,'ผู้เดินสามชาติ',3],[5,'ผู้รู้ห้าชาติ',5]];
const WN={murim:'⚔️ ยุทธภพ',xian:'☁️ โลกเทพเซียน',soul:'⭕ จิตวิญญาณยุทธ์',loop:'🔁 ผู้ย้อนกาล',beast:'🐾 เกิดเป็นสัตว์',mw:'🏙️ ยุคปัจจุบัน',sky:'🌠 ทะลุฟ้าดารา',fog:'🌫️ นครม่านหมอก',fan:'🔮 แฟนตาซี',god:'✨ แดนเทพ'};
const SUG=['fan','mw','xian','soul','beast','loop','fog','sky'];
H.on('life','nu-w',()=>{setTimeout(()=>{try{if(!live())return;const W=LSg('murim_nuW',[])||[];const k=wKey();if(!W.includes(k)){W.push(k);LSs('murim_nuW',W)}}catch(e){}},1500)});
H.on('death','nu-end',S0=>{try{const d0=+LSg('murim_nuD',0)||0;if(d0>=6)return;const s=S0||S;if(s&&s.nuE)return;if(s)s.nuE=1;const d=d0+1;LSs('murim_nuD',d);
 const got=LSg('murim_nuQ',{})||{};let rw='';
 for(const [n,tt,rr] of QUEST)if(d>=n&&!got[n]){got[n]=1;LSs('murim_nuQ',got);try{const T=LSg('murim_ttl',{})||{};if(!T[tt])T[tt]={n:(s&&s.name)||'',t:Date.now(),c:1};LSs('murim_ttl',T)}catch(e){}LSs('murim_nuRR',(+LSg('murim_nuRR',0)||0)+rr);rw=`🎉 ได้ฉายา「${tt}」 + สุ่มเกิดเพิ่ม ${rr} ครั้งในชาติหน้า`}
 let tries=0;const put=()=>{if(++tries>40)return;const e=$i('end');const acts=e&&e.querySelector('.euActs');if(!e||!acts||!e.offsetParent){setTimeout(put,500);return}if(e.querySelector('#nuEnd'))return;acts.insertAdjacentHTML('beforebegin',card(d,rw));wire()};setTimeout(put,800)}catch(e){console.error('nu end',e)}});
function card(d,rw){const nx=QUEST.find(q=>d<q[0]),W=LSg('murim_nuW',[])||[],sg=SUG.find(k=>!W.includes(k));
 const bar=nx?`<div class="nuBar"><i style="width:${Math.round(d/nx[0]*100)}%"></i></div><small>จบไปแล้ว ${d}/${nx[0]} ชีวิต · ครบแล้วได้ฉายา「${nx[1]}」 + สุ่มเกิดเพิ่ม ${nx[2]} ครั้ง</small>`:'';
 let ps='';try{const E=pushEnv();if(d<=3&&!LSg('murim_push',0)&&!LSg('murim_nuP',0)&&!E.inApp&&(E.sup||E.ios)&&!(typeof Notification!=='undefined'&&Notification.permission==='denied'))ps=`<button type="button" class="nuPush">🔔 เตือนฉันพรุ่งนี้ — ของล็อกอินวันที่ 2 รออยู่</button>`}catch(e){}
 return`<div id="nuEnd"><b>🌱 เส้นทางผู้มาใหม่</b>${rw?`<div class="nuRw">${rw}</div>`:''}${bar}
<ul><li>ฉายาและความสำเร็จที่ปลดแล้วเก็บไว้ตลอด ไม่หายเมื่อเกิดใหม่</li><li>👻 เกิดในโลกเดิมอีกครั้ง จะมีเงาของชาตินี้คอยเทียบว่าเก่งกว่าหรือตามหลังตอนอายุเท่ากัน</li>${sg?`<li>อยากลองแนวอื่น? ชาติหน้าลอง <b>${WN[sg]}</b> (เลือกได้ในการ์ดโลกหน้าแรก)</li>`:''}</ul>${ps}</div>`}
function wire(){const b=D.querySelector('#nuEnd .nuPush');if(!b)return;b.onclick=async()=>{LSs('murim_nuP',1);let ok=false;try{ok=await pushOn(b)}catch(e){}
 if(ok){b.textContent='🔔 เปิดแล้ว พรุ่งนี้จะเตือนนะ';b.disabled=true;try{const n=new Date(Date.now()+7*36e5);const at=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1,12)-7*36e5+Math.floor(Math.random()*36e5);api('pdset',{L:[['d2',at]]}).catch(()=>{})}catch(e){}}
 else{try{b.remove()}catch(e){}}}}
// รางวัลสุ่มเกิดเพิ่ม: ใช้ตอนเข้าหน้าเกิดครั้งถัดไป
try{const _gb=window.goBirth;if(typeof _gb==='function'&&!_gb._nu){const w=function(){const r=_gb.apply(this,arguments);try{const n=+LSg('murim_nuRR',0)||0;if(n>0&&!CFG.daily&&rerolls>0){rerolls+=n;$i('rr').textContent=rerolls;LSs('murim_nuRR',0);tst(`🎲 รางวัลผู้มาใหม่: สุ่มเกิดเพิ่ม ${n} ครั้ง`)}}catch(e){}return r};w._nu=1;window.goBirth=w}}catch(e){}

window._nu={isNew,title,ffGo,ffStop,card};
const css=D.createElement('style');css.textContent=`
body.nuNew #title>:not(canvas):not(.big):not(#nuBox):not(#frTopR):not(#frTint),body.nuNew #tDock,body.nuNew #frTopR .g{display:none!important}
#title #nuBox{position:relative;z-index:2;margin:22px 16px 0;padding:18px 16px;border-radius:18px;background:rgba(20,15,32,.86);border:1px solid rgba(255,215,140,.35);text-align:center}
#title #nuBox #nuGo{display:block;width:100%;min-height:64px;border:0;border-radius:14px;font-size:22px;font-weight:700;color:#2a1600;background:linear-gradient(180deg,#ffd77a,#f0a830);box-shadow:0 6px 18px rgba(240,168,48,.35);cursor:pointer}
#title #nuBox #nuGo:active{transform:scale(.98)}
#title #nuBox p{margin:12px 2px 6px;font-size:14px;line-height:1.55;color:#e8e0f0}
#title #nuBox #nuAll{margin-top:6px;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #ffffff2a;background:transparent;color:#cfc6dd;font-size:14px;cursor:pointer}
#title #nuBox button:focus-visible{outline:2px solid #ffd77a;outline-offset:2px}
#sceneBox #nuFF{position:absolute;right:8px;bottom:46px;z-index:4;min-height:32px;padding:0 12px;border-radius:999px;border:1px solid #ffd77a88;background:rgba(20,15,32,.82);color:#ffe2a0;font-size:13px;font-family:inherit;cursor:pointer;white-space:nowrap}#sceneBox #nuFF.on{background:#4a3510;border-color:#ffd77a}#sceneBox #nuFF:focus-visible{outline:2px solid #ffd77a;outline-offset:2px}
#end #nuEnd{margin:10px 0;padding:12px 14px;border-radius:14px;border:1px solid rgba(122,208,138,.4);background:rgba(30,48,36,.55);font-size:14px;line-height:1.5}
#end #nuEnd ul{margin:6px 0 0;padding-left:18px}#end #nuEnd li{margin:2px 0}
#end #nuEnd .nuRw{margin:6px 0;color:#ffd77a;font-weight:700}
#end #nuEnd .nuBar{height:8px;margin:8px 0 4px;border-radius:99px;background:#ffffff1a;overflow:hidden}#end #nuEnd .nuBar i{display:block;height:100%;background:#7ad08a}
#end #nuEnd .nuPush{display:block;width:100%;margin-top:10px;min-height:46px;border-radius:12px;border:1px solid #ffd77a66;background:#ffd77a1a;color:#ffe2a0;font-size:14.5px;cursor:pointer}
@media (prefers-reduced-motion:reduce){#title #nuBox #nuGo:active{transform:none}}`;
D.head.appendChild(css);
})()}catch(e){console.error('newu',e)}
try{wReady('newu')}catch(e){}
