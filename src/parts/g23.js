/* ==== 1.23 BÜYÜME ==== */
const G3=()=>{S.g23=S.g23||{};return S.g23};
const g3st=k=>(S.st&&S.st[k])||0;
(function(){const css=`
.g3stamp{position:fixed;left:50%;top:38%;z-index:90;pointer-events:none;transform:translate(-50%,-50%) rotate(-12deg) scale(2.4);opacity:0;font:900 44px/1 Georgia,serif;letter-spacing:3px;color:#e04a3a;border:6px solid #e04a3a;border-radius:12px;padding:8px 18px;background:rgba(255,248,236,.92);box-shadow:0 10px 40px rgba(0,0,0,.45);animation:g3st 1.15s cubic-bezier(.2,1.4,.4,1) forwards}
@keyframes g3st{0%{opacity:0;transform:translate(-50%,-50%) rotate(-12deg) scale(2.4)}22%{opacity:1;transform:translate(-50%,-50%) rotate(-12deg) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) rotate(-12deg) scale(.96)}}
.g3hand{position:fixed;z-index:85;pointer-events:none;font-size:38px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5));animation:g3hand 1s ease-in-out infinite}
@keyframes g3hand{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-10px)}}
.g3ring{position:fixed;z-index:84;pointer-events:none;border-radius:14px;box-shadow:0 0 0 3px #ffd36a,0 0 18px 4px rgba(255,200,80,.7);animation:g3ring 1s ease-in-out infinite}
@keyframes g3ring{50%{box-shadow:0 0 0 5px #ffd36a,0 0 26px 8px rgba(255,200,80,.85)}}
.g3x2{position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:70;display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:16px;background:linear-gradient(180deg,#2b2113,#17110a);box-shadow:0 0 0 1.5px #e8ab3c,0 10px 30px rgba(0,0,0,.5);color:#fde9c4;font:600 14px/1.2 system-ui;animation:g3up .35s ease-out}
.g3x2 b{color:#ffd36a}.g3x2 button{font:inherit}
@keyframes g3up{from{opacity:0;transform:translate(-50%,20px)}}
.g3lst{display:flex;flex-direction:column;gap:8px;text-align:left;margin-top:6px}
.g3li{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.g3li.ok{box-shadow:inset 0 0 0 1.5px rgba(95,209,138,.6)}
.g3li .g3ic{font-size:22px;width:28px;text-align:center;flex:none}
.g3li .g3t{flex:1;min-width:0}.g3li .g3t b{display:block;font-size:14px}.g3li .g3t small{display:block;font-size:12px;opacity:.75}
.g3li .g3pb{height:5px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:5px;overflow:hidden}.g3li .g3pb i{display:block;height:100%;background:#e8ab3c}
.g3li button{flex:none}
.g3guide{margin:10px 0;padding:14px;border-radius:18px;background:radial-gradient(120% 120% at 0 0,rgba(232,171,60,.22),transparent 60%),linear-gradient(180deg,#1d1710,#110d08);box-shadow:inset 0 0 0 1.5px rgba(232,171,60,.55);text-align:left}
.g3guide>small{display:block;font-size:11px;letter-spacing:1.5px;color:#e8ab3c;text-transform:uppercase}
.g3guide b{display:block;font-size:17px;margin:3px 0}.g3guide p{margin:0 0 10px;font-size:13px;opacity:.85}
.g3guide .g3row{display:flex;gap:8px}.g3guide .g3row .b{flex:1}
.g3dots{display:flex;gap:4px;margin:6px 0 10px}.g3dots i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.12)}.g3dots i.on{background:#e8ab3c}
.g3crown{display:inline-block;margin-left:4px;font-size:.9em;filter:drop-shadow(0 0 4px rgba(255,200,60,.8))}
#top.g3gold .h2sign{filter:drop-shadow(0 0 6px rgba(255,200,60,.55))}
.g3icons{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 8px}
.g3icons div{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:12px;background:rgba(255,211,106,.1);box-shadow:inset 0 0 0 1px rgba(255,211,106,.35);text-align:center}
.g3icons span{font-size:26px}.g3icons small{font-size:11px;line-height:1.2;font-weight:700}
.g3today{position:relative;overflow:hidden}
.g3leg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}
.g3leg div{padding:8px 4px;border-radius:10px;text-align:center;background:rgba(255,255,255,.05);font-size:11px;opacity:.55}
.g3leg div.on{opacity:1;background:rgba(255,176,32,.16);box-shadow:inset 0 0 0 1px rgba(255,176,32,.6)}
.g3leg div span{display:block;font-size:20px}
.g3thx .ic{font-size:64px;animation:g3pop .7s cubic-bezier(.2,1.6,.4,1)}
@keyframes g3pop{from{transform:scale(.2) rotate(-30deg);opacity:0}}
.icard .g3hold{position:absolute;top:6px;left:6px;font-size:11px;padding:2px 6px;border-radius:8px;background:#2a6fb0;color:#fff}
.icard{position:relative}
.pktag.lock{position:static!important;transform:none!important;display:inline-block!important;top:auto!important;left:auto!important}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)})();

/* ---- ortak: günde en fazla 1 satış penceresi (madde 42) ---- */
function g3Pop(k){if(isPrem()||!iapLive())return false;MON.g3p=MON.g3p||{};const d=today();if(MON.g3p.d===d)return false;MON.g3p={d,k};monSave();return true}
function g3Ban(k,ic,title,sub,act,btn){if(document.querySelector('.monnudge'))return;T('g3_banner',{k});
  setTimeout(()=>{if(document.querySelector('.monnudge'))return;const el=document.createElement('div');el.className='monnudge';
    el.innerHTML='<span>'+ic+'</span><div><b>'+title+'</b><small>'+sub+'</small></div><button class="b brass sm" data-act="'+act+'">'+(btn||'Bak')+'</button><button class="mnx" aria-label="Kapat">✕</button>';
    el.querySelector('.mnx').onclick=()=>el.remove();el.querySelector('.b').addEventListener('click',()=>{T('g3_banner_click',{k});el.remove()});$('#app').appendChild(el);setTimeout(()=>el.remove(),10000)},700)}
const g3Prem=()=>priceOf('premium')||'₺199,99';

/* =========================================================
   OYUNCU GERİ BİLDİRİMİ
   ========================================================= */
/* Kilitli sandık: raftan dokununca açılır */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act^="viewInv:"]');if(!b)return;const it=itemById(b.dataset.act.slice(8));if(!it||!it.chest)return;
  e.stopPropagation();e.preventDefault();S.inv=S.inv.filter(x=>x.id!==it.id);T('chest_open_inv',{});sfx.tap();openChest(it)},true);
/* Raf: sandık etiketi, atölyede bekleyen, sahte hurda */
{const _ri=renderInv;renderInv=function(){let h=_ri.apply(this,arguments);
  S.inv.forEach(x=>{const a='data-act="viewInv:'+x.id+'">';if(x.chest)h=h.replace(a,a+'<span class="g3hold" style="background:#c8925a">'+'Dokun, aç!'+'</span>');
    else if(x.ws)h=h.replace(a,a+'<span class="g3hold">'+'🛠️ Atölyede'+'</span>')});
  const fk=S.inv.filter(x=>!x.chest&&!x.lab&&x.fake&&x.known&&(x.known.expert||x.known.suspect));
  if(fk.length){const sec=`<div class="card"><h3 class="h" style="font-size:19px">${'Sahte olduğu belli mallar'}</h3><p class="sub" style="margin:0 0 8px">${'Rafı işgal etmesin: hurdacıya ver, rafından çıksın.'}</p><div class="g3lst">${fk.map(x=>`<div class="g3li"><span class="g3ic">${icon(x)}</span><span class="g3t"><b>${esc(x.n)}</b><small>${tpl('Hurdacı {p} verir',{p:fmt(g3Scrap(x))})}</small></span><button class="b ghost sm" data-act="g23:scrap:${x.id}">${'🗑️ Hurdaya ver'}</button></div>`).join('')}</div></div>`;
    h=h.replace('<div class="igrid">',sec+'<div class="igrid">')}
  return h}}
function g3Scrap(x){return Math.max(10,r10((x.worth||x.appear*.08)*.6))}
/* Tamir: rafa koymadan atölyede beklet (müşteri o malı istemez) */
{const _rr=renderRepair;renderRepair=function(){let h=_rr.apply(this,arguments);
  const list=S.inv.filter(x=>!x.lab&&!x.cert&&!x.chest&&(x.cond<5||x.ws));if(!list.length)return h;
  const sec=`<div class="ecard"><h3 class="eh">${'Atölyede beklet'}</h3><p class="sub" style="margin:0 0 8px">${'Tamiri birkaç gün sürecek parçayı rafa koyma: müşteriler onu istemez, istediğin gün tamire devam edersin. Hazır olunca rafa çıkar.'}</p><div class="g3lst">${list.map(x=>`<div class="g3li${x.ws?' ok':''}"><span class="g3ic">${icon(x)}</span><span class="g3t"><b>${esc(x.n)}</b><small>${x.ws?'Atölyede bekliyor, satışa kapalı':'Rafta, satışta'}</small></span><button class="b ${x.ws?'brass':'ghost'} sm" data-act="g23:ws:${x.id}">${x.ws?'Rafa çıkar':'Atölyeye al'}</button></div>`).join('')}</div></div>`;
  return h.replace('<div class="ecard"><h3 class="eh">',sec+'<div class="ecard"><h3 class="eh">')}}
/* atölyedeki mallar müşteri seçiminde görünmez */
{const _sb=spawnBuyer;spawnBuyer=function(vip){const all=S.inv,free=all.filter(x=>!x.ws&&!x.chest&&!x.lab);if(!all.some(x=>x.ws))return g3BuyerMod(_sb.call(this,vip));
  if(!free.length)return spawnSeller();S.inv=all.filter(x=>!x.ws);let r;try{r=_sb.call(this,vip)}finally{S.inv=all}return g3BuyerMod(r)}}
/* İkna et / hikâye: sonucu görmek için kaydırmaya gerek kalmasın */
function g3ShowBubble(){setTimeout(()=>{const b=document.querySelector('.bubble');if(b&&b.scrollIntoView){const r=b.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-40)b.scrollIntoView({block:'center',behavior:'smooth'})}},80)}
{const _t=talk;talk=function(k){const r=_t.apply(this,arguments);if(k!=='takas')g3ShowBubble();return r}}
{const _p=persuade;persuade=function(){const r=_p.apply(this,arguments);g3ShowBubble();return r}}
/* Yetenek ağacı dolunca: Ustalık puanları */
const g3SkAll=()=>(S.skills||[]).length>=SKILLS.reduce((a,b)=>a+b.n.length,0);
const g3Mp=()=>Math.min(15,G3().mp||0);
{const _rs=renderSkills;renderSkills=function(){let h=_rs.apply(this,arguments);if(!g3SkAll())return h;const g=G3(),cash=r10(800+S.day*40);
  const box=`<div class="card g3guide"><small>${'Yetenek ağacı tamam'}</small><b>${'Ustalık Puanları'}</b><p>${'Bütün yetenekleri açtın. Artık her puanı kalıcı bir ustalığa ya da nakde çevirebilirsin.'}</p>
   <div class="g3lst"><div class="g3li"><span class="g3ic">📈</span><span class="g3t"><b>${tpl('Kalıcı satış bonusu: %{n}',{n:g3Mp()})}</b><small>${'Her puan alıcıların ödemeye razı olduğu fiyatı %1 artırır (en fazla %15).'}</small></span><button class="b brass sm" data-act="g23:mp" ${S.sp<1||g3Mp()>=15?'disabled':''}>${'1 puan'}</button></div>
   <div class="g3li"><span class="g3ic">💰</span><span class="g3t"><b>${tpl('Puanı bozdur: {p}',{p:fmt(cash)})}</b><small>${'Kasana anında nakit eklenir.'}</small></span><button class="b ghost sm" data-act="g23:spc" ${S.sp<1?'disabled':''}>${'1 puan'}</button></div></div></div>`;
  return h.replace('<div class="sktitle">',box+'<div class="sktitle">')}}

/* =========================================================
   İLK DAKİKALAR (1-7)
   ========================================================= */
/* 2: ilk sahte (3. müşteri civarı), 3: ilk gün nadir, 8: yarının satıcısı, 16: semt efsanesi, 28: premium nadir müşteri */
function g3RareSeller(rar,tag,line){const pool=catPool().filter(c=>!c.ev&&c.v>=600);const it=newItem(pick(pool.length?pool:catPool()),{cond:3+(R()<.5?1:0),fake:false,rar});const c=mkSeller(it,'acemi');
  c.ask=r10(it.appear*rf(.55,.7));c.minAccept=r10(c.ask*.8);c.patience=Math.max(c.patience,4);c.maxPat=Math.max(c.maxPat,4);if(tag)c.tag=tag;if(line)c.line=line;it.g3r=1;return c}
{const _ss=spawnSeller;spawnSeller=function(){const g=G3();
  /* 2) ilk sahte */
  if(!g.fk1&&S.day<=2&&S.ci>=2&&S.ft&&S.ft.first_buy){g.fk1=1;const pool=catPool().filter(c=>c.f&&!c.ev);const it=newItem(pick(pool.length?pool:catPool()),{cond:4,fake:true});const c=mkSeller(it,'kurnaz');
    c.ask=r10(it.appear*.7);c.minAccept=r10(c.ask*.75);c.line=tpl('Bu {i} tamamen hakiki, dededen kalma! {p} ver, senin olsun.',{i:it.n,p:fmt(c.ask)});c.g3fake=1;T('ftue_fake_seller',{});return c}
  /* 3) ilk gün nadir parça */
  if(!g.r1&&S.day===1&&S.ci>=dayLen()-3){g.r1=1;return g3RareSeller(2,null,'Tavan arasında buldum bunu. Pek bir şey anlamam, sen bakarsın…')}
  /* 8) dün akşam haber verilen satıcı */
  if(g.tm&&g.tm.k==='rare'&&g.tm.day===S.day&&!g.tm.done&&S.ci>=1){g.tm.done=1;return g3RareSeller(R()<.3?3:2,'Haber verilen satıcı','Dün haber yollamıştım, hani o özel parça… İşte getirdim.')}
  /* 28) premium: her gün garantili nadir müşteri */
  if(isPrem()&&g.prd!==S.day&&S.ci>=2){g.prd=S.day;setTimeout(()=>toast('👑 Premium müşterin geldi: elinde nadir bir parça var!'),700);return g3RareSeller(R()<.3?3:2,'👑 Premium müşteri')}
  /* 16) semt efsanesi */
  const L=curLoc();g.leg=g.leg||{};if(S.day>=4&&LOCS.indexOf(L)<9&&!g.leg[L.id]&&g.legD!==S.day&&R()<.035){const pool=catPool().filter(c=>!c.ev&&c.v>=1200);const it=newItem(pick(pool.length?pool:catPool()),{cond:5,fake:false,rar:3});it.leg=L.id;it.g3r=1;g.legD=S.day;
    const c=mkSeller(it,'bilir');c.ask=r10(it.appear*.62);c.minAccept=r10(c.ask*.85);c.tag=tpl('{d} efsanesi',{d:L.dist});c.line=tpl('Bu parça {d} semtinin efsanesidir derler. Kimseye göstermedim, sana gösteriyorum.',{d:L.dist});return c}
  return _ss.apply(this,arguments)}}
/* nadir/efsane parça alınca kutlama */
{const _ca=colAdd;colAdd=function(it){const r=_ca.apply(this,arguments);try{if(it&&it.g3r&&!it.g3c){it.g3c=1;const g=G3();
    if(it.leg){g.leg=g.leg||{};g.leg[it.leg]=S.day;const n=Object.keys(g.leg).length;T('legend_found',{loc:it.leg,n});
      setTimeout(()=>{burst(60);sfx.ok();setTimeout(sfx.cash,200);modal({icon:'<span class="bigtrophy">🏛️</span>',title:'Semt efsanesi bulundu!',body:tpl('{i} artık senin. İstanbul\'un 9 semtinin efsanesinden <b>{n}/9</b> tanesini topladın.',{i:esc(it.n),n})+(n>=9?'<br><br>'+tpl('<b>Bütün efsaneler sende!</b> Kasana {p} eklendi.',{p:fmt(25000)}):''),btns:[{t:'Harika!',cls:'brass',a:'closeModal'}]});if(n>=9&&!g.legDone){g.legDone=1;S.money+=25000;save();render()}},1500)}
    else setTimeout(()=>{burst(40);sfx.ok();modal({icon:'✨',title:'Nadir parça çıktı!',body:tpl('{i} sıradan bir mal değil: <b>{r}</b>! Değeri yaklaşık {v}. Bir koleksiyoncuya iyi fiyata gider.',{i:esc(it.n),r:RN[it.rar]||'',v:fmt(val(it))}),btns:[{t:'Rafa koy',cls:'brass',a:'closeModal'}]})},1500)}}catch(e){}return r}}
/* 5) SATILDI! damgası + 44) kârı 2 katına çıkar */
{const _ds=doSell;doSell=function(price,honest){const c=S.cust,it=c&&itemById(c.itemId),paid=it?it.paid:0;const first=!g3st('sell');const r=_ds.apply(this,arguments);
  try{const el=document.createElement('div');el.className='g3stamp';el.textContent='SATILDI!';document.body.appendChild(el);setTimeout(()=>el.remove(),1300);if(first)setTimeout(()=>burst(50),200);
    const prof=price-paid;g3Cat(it);g3WkTick();
    if(prof>=300&&!isPrem()&&adOk()){const g=G3();g.x2=g.x2&&g.x2.d===S.day?g.x2:{d:S.day,n:0};if(g.x2.n<3)g3X2(Math.min(prof,1500+S.day*50))}}catch(e){}return r}}
function g3X2(bonus){const old=document.querySelector('.g3x2');if(old)old.remove();const el=document.createElement('div');el.className='g3x2';
  el.innerHTML=`<span>📺</span><span>${tpl('Kârı 2 katına çıkar: <b>+{p}</b>',{p:fmt(bonus)})}</span><button class="b brass sm">${'İzle'}</button><button class="mnx" aria-label="Kapat" style="background:none;border:0;color:inherit;font-size:16px">✕</button>`;
  el.querySelector('.mnx').onclick=()=>el.remove();el.querySelector('.b').onclick=()=>{el.remove();adShow(()=>{adUse();const g=G3();g.x2.n++;S.money+=bonus;logT('gift',{n:'Satış bonusu (2x)',i:'📺'},bonus);sfx.cash();burst(24);toast(tpl('+{p} satış bonusu',{p:fmt(bonus)}));save();render()},'Satış 2x')};
  document.body.appendChild(el);setTimeout(()=>el.remove(),7000)}
/* 6) El ile gösterim: ilk gün kritik düğmeler */
let g3HandT=0;
function g3Hand(){const old=document.querySelectorAll('.g3hand,.g3ring');old.forEach(e=>e.remove());if(screen!=='game'||S.day>2||modalEl)return;const c=S.cust;if(!c||c.done||S.phase!=='shop')return;const g=G3();
  let sel=null;if(c.g3fake&&!(c.item.known&&c.item.known.insp))sel='[data-act="view"]';
  else if(S.day===1&&!g3st('buy')&&c.kind==='seller')sel='[data-act="offer"]';
  else if(!g3st('sell')&&c.kind==='buyer')sel='[data-act="acceptAsk"],[data-act="propose"]';
  if(!sel)return;const b=[...document.querySelectorAll(sel)].find(x=>x.offsetParent);if(!b)return;const r=b.getBoundingClientRect();if(r.width<10||r.bottom<0||r.top>innerHeight)return;
  const ring=document.createElement('div');ring.className='g3ring';Object.assign(ring.style,{left:r.left-4+'px',top:r.top-4+'px',width:r.width+8+'px',height:r.height+8+'px'});
  const h=document.createElement('div');h.className='g3hand';h.textContent='👆';Object.assign(h.style,{left:r.left+r.width/2-14+'px',top:r.bottom-6+'px'});document.body.appendChild(ring);document.body.appendChild(h)}
document.addEventListener('click',()=>{document.querySelectorAll('.g3hand,.g3ring').forEach(e=>e.remove())},true);
/* ilk sahte: incelediyse tebrik */


/* =========================================================
   REHBER: Dedenin Defteri (4 + oyuncu geri bildirimi)
   ========================================================= */
const G3R=[
 {ic:'🤝',n:'İlk alışını yap',d:'Bir satıcıyla pazarlık et, malını al.',f:()=>g3st('buy'),go:null},
 {ic:'💵',n:'İlk satışını yap',d:'Rafındaki bir malı alıcıya kârla sat.',f:()=>g3st('sell'),go:null},
 {ic:'🔍',n:'Bir parçayı aletlerle incele',d:'Satıcının malına dokun, büyüteç, UV ya da teraziyle bak.',f:()=>g3st('tool'),go:null},
 {ic:'🕵️',n:'Bir sahteyi yakala',d:'Şüpheli parçayı incele, sahteyse alma.',f:()=>g3st('fakeSpot'),go:null},
 {ic:'🛠️',n:'Bir parçayı tamir et',d:'Akşam Tamir Atölyesi\'nde yıpranmış malı onar, değeri artsın.',f:()=>g3st('repair')+g3st('diy'),go:'repair',u:'repair'},
 {ic:'📦',n:'Online mezattan bir şey al ya da sat',d:'Akşam Online Mezat\'ta teklif ver.',f:()=>g3st('aucWin')+g3st('aucSell'),go:'auction',u:'auction'},
 {ic:'🚚',n:'Bir paket gönder',d:'Sattığın malı Kargo Masası\'nda paketle.',f:()=>g3st('ship'),go:'kargo',u:'kargo'},
 {ic:'🔬',n:'ONAY Lab\'a parça gönder',d:'Sertifikalı mal daha pahalıya satılır. Önce tamir, sonra sertifika!',f:()=>g3st('cert')+(S.inv.some(x=>x.lab||x.cert)?1:0),go:'lab',u:'lab'},
 {ic:'🔨',n:'Mezat Gecesi\'nde mal sat',d:'Kalabalık önünde çekiç vurdur.',f:()=>g3st('mezat'),go:'mezat',u:'gece'},
 {ic:'📖',n:'Albüme 12 parça işle',d:'Farklı ürünler al, koleksiyon serilerini tamamla.',f:()=>colHave(),need:12,go:'col'},
 {ic:'🏛️',n:'Müze Katı\'na bak',d:'Tamamlanan serileri sergile, her sabah giriş ücreti kazan.',f:()=>g3st('muzeEx')+g3st('muzeDon')+(G3().mv?1:0),go:'muze'},
 {ic:'🗺️',n:'İkinci semtte dükkân aç',d:'Haritadan yeni bir semt seç; her semtin müşterisi farklı.',f:()=>(S.locs||['bit']).length-1,go:'map'}];
const g3Rw=()=>r10(250+S.day*30);
function g3Ri(){const g=G3();return Math.min(g.ri||0,G3R.length)}
function g3Guide(){const i=g3Ri();if(i>=G3R.length)return '';const s=G3R[i],need=s.need||1,v=Math.min(need,s.f()),ok=v>=need;
  const lock=s.u&&!unlocked(s.u);
  return `<section class="g3guide"><small>${tpl('Dedenin Defteri · {a}/{b}',{a:i+1,b:G3R.length})}</small><div class="g3dots">${G3R.map((x,k)=>`<i class="${k<i?'on':''}"></i>`).join('')}</div>
   <b>${s.ic} ${s.n}</b><p>${lock?tpl('{d}. günde açılır.',{d:UNL[s.u]}):s.d}${need>1?' ('+v+'/'+need+')':''}</p>
   <div class="g3row">${ok?`<button class="b brass" data-act="g23:rc">${tpl('Ödülü al · {p}',{p:fmt(g3Rw())})}</button>`:(s.go&&!lock?`<button class="b ghost" data-act="g23:go:${s.go}">${'Göster'}</button>`:`<span class="sub" style="margin:0;align-self:center">${tpl('Ödül: {p}',{p:fmt(g3Rw())})}</span>`)}</div></section>`}
function g3Go(k){closeModal();if(k==='col'){S.tab='skills';ustTab='col';screen='game';render();return}if(k==='map'){try{mapOpen()}catch(e){}return}if(k==='muze'){G3().mv=1}
  if(S.phase==='dayEnd'){if(k==='mezat'&&!unlocked('gece'))return;AU=null;eve=k;render();const m=$('#main');if(m)m.scrollTop=0}else toast('Akşam, dükkânı kapatınca buradasın.')}
/* ilk alıştan sonra dedenin mektubu */
{const _ft=FT;FT=function(st){const had=S.ft&&S.ft[st];const r=_ft.apply(this,arguments);if(st==='first_buy'&&!had){setTimeout(()=>{if(modalEl)return;modal({icon:'✉️',title:'Dedenin mektubu',
  body:'Evladım, ilk malını aldın, aferin! Defterime sana birkaç iş yazdım: önce bir mal sat, sonra bir parçayı aletlerle incele, bir de sahte yakala. Her birinin ödülü var. Defteri akşamları kepenk inince görürsün.<br><br><i>— Deden</i>',
  btns:[{t:'Tamam dede',cls:'brass',a:'closeModal'}]})},1800)}return r}}
function g3RCheck(){const c=S.cust;if(c&&c.g3fake&&!c.g3ok&&c.item&&c.item.known&&(c.item.known.suspect||c.item.known.expert&&c.item.fake)){c.g3ok=1;setTimeout(()=>{toast('🕵️ Aferin! Sahteyi yakaladın. Bu malı alma.');T('ftue_fake_spot',{})},700)}const i=g3Ri();if(i>=G3R.length)return;const s=G3R[i];const g=G3();if(s.f()>=(s.need||1)&&g.rt!==i){g.rt=i;toast(tpl('✉️ Defter görevi tamam: {n}! Ödülünü akşam al.',{n:s.n}))}}

/* =========================================================
   GERİ DÖNÜŞ KANCALARI (7-15)
   ========================================================= */
function g3Morning(yd){const out=[];const g=G3();
  /* 7) dünün özeti */
  if(S.day>=2&&S.day<=5&&yd)out.push(tpl('📈 Dün kasana <b>{p}</b> girdi. Raftaki malların değeri {v}. Böyle devam!',{p:(yd>=0?'+':'−')+fmt(Math.abs(yd)),v:fmt(invValue())}));
  if(yd>0&&yd>(g.best||0)&&S.day>3){out.push(tpl('🏆 Dün <b>rekor gün</b> yaptın: {p}!',{p:fmt(yd)}))}if(yd>0)g.best=Math.max(g.best||0,yd);
  /* 11) gece ustası */
  const done=S.inv.filter(x=>x.g3u===S.day-1);done.forEach(x=>{delete x.g3u;condUp(x,1)});if(done.length)out.push(tpl('🌙 Gece Ustası işini bitirdi: {l} bir kademe yükseldi.',{l:done.map(x=>'<b>'+esc(x.n)+'</b>').join(', ')}));
  S.inv.forEach(x=>{if(x.g3u&&x.g3u<S.day-1)delete x.g3u});
  /* 8 / 12) haber verilen müşteriler */
  if(g.tm&&g.tm.day===S.day)out.push(g.tm.k==='vip'?'💼 Haber verilen koleksiyoncu bugün ilk müşterin olacak. Fiyatı yüksek tut!':'📦 Haber yollayan satıcı bugün özel parçasını getiriyor. Kasanda para bulunsun!');
  if(g.dm&&g.dm.day===S.day){const it=itemById(g.dm.id);if(it){S.vipDay=S.day;out.push(tpl('📱 Pazargram\'dan mesaj: biri <b>{i}</b> için dükkâna geliyor. İlk müşterin o!',{i:esc(it.n)}))}else g.dm=null}
  /* 13) pazar büyük mezatı */
  if(new Date().getDay()===0&&S.day>=3)out.push('🔨 Bugün <b>Pazar Büyük Mezatı</b> var! Akşam Online Mezat\'ta değerli bir lot seni bekliyor.');
  /* 22) haftalık görev sıfırlandı mı */
  g3Wk();
  /* 17) dükkân seviyesi */
  g3LvlCheck(out);
  return out}
/* 8) yarının müşterisi önizlemesi (akşam belirlenir) */
function g3Tomorrow(){const g=G3();if(g.tm&&g.tm.day===S.day+1)return g.tm;const hasInv=S.inv.some(x=>!x.chest&&!x.lab&&!x.ws);
  const k=hasInv&&R()<.5?'vip':'rare';g.tm={day:S.day+1,k};if(k==='vip')S.vipDay=S.day+1;
  /* 12) Pazargram DM: değerli bir mal için ertesi gün alıcı */
  const best=S.inv.filter(x=>!x.chest&&!x.lab&&!x.ws).sort((a,b)=>val(b)-val(a))[0];if(k!=='vip'&&best&&val(best)>=700&&R()<.5)g.dm={day:S.day+1,id:best.id,n:best.n};else g.dm=null;
  save();return g.tm}
/* 12) DM / vip alıcısını o mala yönlendir + 20) müze küratörü + Ustalık bonusu */
function g3BuyerMod(b){try{if(!b||b.kind!=='buyer')return b;const g=G3();
  if(b.vip&&g.dm&&g.dm.day===S.day){const it=itemById(g.dm.id);if(it&&!it.ws){b.itemId=it.id;b.maxPay=r10(val(it)*rf(1.3,1.55));b.tag='Pazargram takipçisi';b.line=tpl('Pazargram\'da {i} fotoğrafını gördüm, çok beğendim! Hâlâ satılık mı?',{i:it.n})}g.dm=null}
  const don=((S.muze||{}).don||[]).length;if(!b.vip&&don>=2&&R()<(don>=4?.1:.06)){const it=itemById(b.itemId);if(it){b.maxPay=r10(b.maxPay*1.25);b.tag='Müze küratörü';b.line=tpl('Müzeye yaptığın bağışları duydum. {i} koleksiyonumuza çok yakışır.',{i:it.n})}}
  if(g3Mp())b.maxPay=r10(b.maxPay*(1+g3Mp()/100))}catch(e){}return b}
/* 10 / 15) giriş serisi ödülleri */
{const _lt=loginTake;loginTake=function(m){const s=S.streak;const r=_lt.apply(this,arguments);try{const bon={3:500,7:1000,14:2500,21:3000,30:6000}[s];
    if(bon){const v=r10(bon*(1+S.day/40));S.money+=v;logT('gift',{n:tpl('{n} günlük seri bonusu',{n:s}),i:'🔥'},v);setTimeout(()=>toast(tpl('🔥 {n} gün üst üste! Seri bonusu +{p}',{n:s,p:fmt(v)})),900)}
    if(s===14||s===30){const it=giveItem(s===30?3:2,true);setTimeout(()=>{toast(tpl('{n}. gün hediyesi: {i} rafına kondu!',{n:s,i:it.n}))},2200)}save();render()}catch(e){}return r}}
/* 13) gerçek takvimde pazar: online mezata büyük lot */
{const _gl=genLots;genLots=function(){const r=_gl.apply(this,arguments);try{if(new Date().getDay()===0&&S.day>=3&&S.lots&&!S.lots.sun&&!S.lots.list.some(l=>l.grand)){S.lots.sun=1;const l=grandLot();l.user='Pazar Büyük Mezatı';S.lots.list.unshift(l);save()}}catch(e){}return r}}
/* 20) müze bağışı: prestij ve yeni müşteri tipi */
{const _md=mzDon;mzDon=function(id){const n0=((S.muze||{}).don||[]).length;const r=_md.apply(this,arguments);const n=((S.muze||{}).don||[]).length;
  if(n>n0){if(n===2)setTimeout(()=>modal({icon:'🏛️',title:'Müze çevresi seni tanıyor',body:'İki bağış yaptın. Artık zaman zaman <b>müze küratörleri</b> dükkânına gelecek ve değerli parçalara <b>%25 daha fazla</b> ödeyecek.',btns:[{t:'Harika',cls:'brass',a:'closeModal'}]}),900);
    if(n===4)setTimeout(()=>toast('🏛️ 4 bağış: küratörler artık daha sık geliyor!'),900)}return r}}

/* =========================================================
   UZUN HEDEFLER (16, 17, 19, 22)
   ========================================================= */
const G3LV=[[0,'Tezgâh','🧺'],[15000,'Dükkân','🏚️'],[50000,'Mağaza','🏪'],[150000,'Antika Evi','🏛️'],[400000,'Galeri','🖼️']];
const g3Worth=()=>Math.round(S.money+invValue());
function g3Lv(){let l=0;const w=g3Worth();G3LV.forEach(([t],i)=>{if(w>=t)l=i});return Math.max(l,G3().lvMax||0)}
function g3LvlCheck(out){const g=G3(),l=g3Lv();if(l>(g.lvMax||0)){g.lvMax=l;const v=r10(2000*l*l);S.money+=v;addRep(3);T('shop_tier',{l});
  const msg=tpl('{ic} Dükkânın büyüdü: artık bir <b>{n}</b>! Kutlama bonusu {p}, itibar +3.',{ic:G3LV[l][2],n:G3LV[l][1],p:fmt(v)});if(out)out.push(msg);else setTimeout(()=>{burst(50);modal({icon:G3LV[l][2],title:'Dükkânın büyüdü!',body:msg,btns:[{t:'Harika',cls:'brass',a:'closeModal'}]})},600)}}
/* 19) ünvan: seviye atlayınca yeni ünvanı kutla */
{const _gx=gainXP;gainXP=function(n){const t0=skTitle(),lv0=S.lv;const r=_gx.apply(this,arguments);try{const t1=G3T();if(S.lv>lv0&&G3().tt!==t1&&G3TL.some(([m])=>m===S.lv)){G3().tt=t1;setTimeout(()=>{if(modalEl)return;burst(40);modal({icon:'🎖️',title:tpl('Yeni ünvan: {t}',{t:t1}),body:tpl('{s}. seviyeye ulaştın. Çarşıda artık sana <b>{t}</b> diyorlar.',{s:S.lv,t:t1}),btns:[{t:'Devam',cls:'brass',a:'closeModal'}]})},1600)}}catch(e){}return r}}
const G3TL=[[1,'Çırak'],[5,'Esnaf'],[12,'Usta'],[20,'Ekspert'],[30,'Efsane Antikacı']];
function G3T(){let t=G3TL[0][1];G3TL.forEach(([m,x])=>{if(S.lv>=m)t=x});return t}
/* 22) haftalık görevler (gerçek hafta, pazartesi yenilenir) */
const G3WP=[['sell','Mal sat','💵',[12,20]],['buy','Mal al','🤝',[10,16]],['fakeSpot','Sahte yakala','🕵️',[2,4]],['repair','Usta tamiri','🛠️',[2,4]],['diy','Kendin restore et','✨',[2,3]],['aucWin','Online mezat kazan','📦',[2,3]],['mezat','Mezat Gecesi\'nde sat','🔨',[2,4]],['ship','Paket gönder','🚚',[3,5]],['rare','Nadir parça bul','💎',[2,3]],['tool','Aletle incele','🔍',[8,14]],['talk','Sohbetle pazarlık','💬',[5,9]],['chest','Sandık aç','🗝️',[1,2]]];
function g3WeekId(){const d=new Date();const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return dstr(d)}
function g3Wk(){const g=G3(),id=g3WeekId();if(g.wk&&g.wk.id===id)return g.wk;const pool=G3WP.slice().sort(()=>R()-.5).slice(0,5);
  g.wk={id,t:pool.map(([k,n,ic,[a,b]])=>({k,n,ic,need:a+Math.floor(R()*(b-a+1)),b0:g3st(k),c:0}))};return g.wk}
const g3WkV=t=>Math.min(t.need,g3st(t.k)-t.b0);
const g3WkRw=()=>r10(900+S.day*40);
function g3WkTick(){try{const w=g3Wk();w.t.forEach(t=>{if(!t.c&&!t.ann&&g3WkV(t)>=t.need){t.ann=1;setTimeout(()=>toast(tpl('📋 Haftalık görev tamam: {n}! Ödülünü akşam al.',{n:t.n})),1400)}})}catch(e){}}
function g3WkModal(){const w=g3Wk(),rw=g3WkRw(),pm=isPrem();
  const rows=w.t.map((t,i)=>{const v=g3WkV(t),ok=v>=t.need;return `<div class="g3li${t.c?' ok':''}"><span class="g3ic">${t.ic}</span><span class="g3t"><b>${t.n} · ${v}/${t.need}</b><div class="g3pb"><i style="width:${v/t.need*100}%"></i></div></span>${t.c?'<span>✓</span>':ok?`<button class="b brass sm" data-act="g23:wc:${i}">${fmt(pm?rw*2:rw)}</button>`:''}</div>`}).join('');
  modal({icon:'📋',title:'Haftalık Görevler',body:`${tpl('Her pazartesi yenilenir. Her görev {p} kazandırır.',{p:fmt(rw)})}${pm?' <b>👑 Premium: ödüller 2 kat.</b>':' <b>👑 Premium\'da ödüller 2 kat.</b>'}<div class="g3lst">${rows}</div>`,btns:[{t:'Kapat',cls:'ghost',a:'closeModal'}].concat(pm||!iapLive()?[]:[{t:'👑 Premium',cls:'brass',a:'store'}])})}

/* =========================================================
   PREMIUM (26, 28-31, 33-35)
   ========================================================= */
/* 34) Saray Hazinesi: yalnızca Premium Sandığı'ndan çıkar */
const G3SAR=['ferman','tugra','hancer','yatagan','resat','besibir','hamamtasi','gulabdan'].filter(k=>CAT.some(c=>c.k===k));
const g3SarHave=()=>G3SAR.filter(k=>(G3().sar||{})[k]);
function g3PcModal(){const g=G3(),pm=isPrem(),open=pm&&g.pc!==S.day,have=g3SarHave();
  const sar=`<div class="g3leg">${G3SAR.map(k=>{const c=catOf(k),on=(g.sar||{})[k];return `<div class="${on?'on':''}"><span>${on?c.i:'❔'}</span>${on?esc(c.n):'???'}</div>`}).join('')}</div>`;
  modal({icon:'👑',title:'Premium Sandığı',body:(pm?(open?'Bu akşamki sandığın hazır! İçinden para ve nadir bir parça çıkar; bazen de Saray Hazinesi\'nden bir eser.':'Bugünkü sandığını açtın. Yarın akşam yenisi gelecek.'):'Premium oyuncular her akşam bu sandığı açar: para, nadir parça ve sadece burada bulunan <b>Saray Hazinesi</b> eserleri.')
   +`<br><br><b>${tpl('Saray Hazinesi {a}/{b}',{a:have.length,b:G3SAR.length})}</b>${sar}`,
   btns:open?[{t:'Sandığı Aç',cls:'brass',a:'g23:pco'}]:pm?[{t:'Kapat',cls:'ghost',a:'closeModal'}]:[{t:'Kapat',cls:'ghost',a:'closeModal'},{t:tpl('👑 Premium · {p}',{p:g3Prem()}),cls:'brass',a:'store'}]})}
function g3PcOpen(){const g=G3();if(!isPrem()||g.pc===S.day)return;g.pc=S.day;const cash=r10(800+S.day*50);S.money+=cash;logT('gift',{n:'Premium Sandığı',i:'👑'},cash);g.sar=g.sar||{};
  const miss=G3SAR.filter(k=>!g.sar[k]);let it,sar=false;
  if(miss.length&&R()<.35){const k=pick(miss);it=newItem(catOf(k),{cond:5,fake:false,rar:2});it.paid=0;it.isNew=true;it.n=tpl('Saray Hazinesi: {n}',{n:it.n});S.inv.push(it);colAdd(it);g.sar[k]=S.day;sar=true}
  else it=giveItem(R()<.25?2:1,true);T('prem_chest',{sar:sar?1:0});closeModal();burst(50);sfx.ok();setTimeout(sfx.cash,200);
  if(sar&&g3SarHave().length===G3SAR.length&&!g.sarDone){g.sarDone=1;S.money+=30000}
  save();render();setTimeout(()=>modal({icon:sar?'🏺':'🎁',title:sar?'Saray Hazinesi!':'Sandık açıldı',body:tpl('Kasana {p} eklendi ve rafına <b>{i}</b> kondu.',{p:fmt(cash),i:esc(it.n)})+(sar?'<br>'+tpl('Saray Hazinesi {a}/{b}',{a:g3SarHave().length,b:G3SAR.length}):'')+(g.sarDone===1&&sar&&g3SarHave().length===G3SAR.length?'<br><b>'+tpl('Hazine tamamlandı! +{p}',{p:fmt(30000)})+'</b>':''),btns:[{t:'Harika',cls:'brass',a:'closeModal'}]}),300)}
/* 29) Premium: aletlerle incelemek satıcıyı sabırsızlandırmaz (kaynakta) */
/* 30 / 37) Son Söz: mezatı kaybederken Premium son teklifi verir */
function g3SonSoz(kind){const X=kind==='au'?AU:HA;if(!X||X.done||X.you||X.leader==='—'||X.g3s)return false;if(kind==='au'&&X.mode!=='buy')return false;
  const nb=r10(X.bid+inc(X.bid));if(!isPrem()){X.g3s=1;if(iapLive()&&g3Pop('sonsoz'))g3Ban('sonsoz','👑','Son saniyede kaçtı…',tpl('Premium olsaydın "Son Söz" hakkınla {p} verip kapardın.',{p:fmt(nb)}),'store');return false}
  if(nb>S.money)return false;X.g3s=1;X.end=performance.now()+3200;
  const el=document.createElement('div');el.className='g3x2';el.style.top='210px';el.innerHTML=`<span>👑</span><span>${tpl('Son Söz: <b>{p}</b> ver, mezatı kapat!',{p:fmt(nb)})}</span><button class="b brass sm">${'Kap!'}</button>`;
  el.querySelector('.b').onclick=()=>{el.remove();if(X.done)return;X.bid=nb;X.you=true;X.leader='Sen';X.feed.unshift({w:'Sen',v:nb});if(kind==='au')X.npcMax=Math.min(X.npcMax,nb-1);else{X.max=Math.min(X.max||0,nb-1);(X.bd||[]).forEach(b=>b.max=Math.min(b.max,nb-1))}T('son_soz',{k:kind});X.end=performance.now()+600;sfx.ok()};
  document.body.appendChild(el);setTimeout(()=>el.remove(),3300);return true}
{const _ae=auEnd;auEnd=function(){if(g3SonSoz('au'))return;return _ae.apply(this,arguments)}}
{const _he=hEnd;hEnd=function(){if(g3SonSoz('ha'))return;return _he.apply(this,arguments)}}
/* 35) taç ve altın tabela */
{const _rt=renderTop;renderTop=function(){const r=_rt.apply(this,arguments);try{const top=$('#top');if(top){top.classList.toggle('g3gold',isPrem());if(isPrem()){const sg=top.querySelector('.h2sign');if(sg&&!sg.querySelector('.g3crown')){const c=document.createElement('span');c.className='g3crown';c.textContent='👑';sg.appendChild(c)}}}}catch(e){}return r}}

/* =========================================================
   TEKLİF ZAMANLAMASI (36-43)
   ========================================================= */
/* 38) fatura ödenemiyorsa */
{const _bm=billMorning;billMorning=function(yd){const r=_bm.apply(this,arguments);try{const b=S.bill;const due=b&&b.list?b.list.filter(x=>!x.paid):[];const tot=due.reduce((a,x)=>a+x.amt,0);
  if(due.length&&tot>S.money&&iapLive()&&!isPrem()&&g3Pop('bill')){setTimeout(()=>{const kb=MON.kb||0;if(kb>=tot*.5)g3Ban('bill','🐷','Kasa sıkışık mı?',tpl('Kumbaranda {p} birikti. Kır, faturayı öde!',{p:fmt(kb)}),'g23:kb','Kumbara');else if(bsOn&&bsOn())g3Ban('bill','🎒','Faturalar birikti',tpl('Başlangıç Paketi {p}: oyun parası ile hemen rahatla.',{p:priceOf('baslangic')||''}),'store');else g3Ban('bill','👑','Faturalar birikti','Premium oyuncuya her gün garantili nadir müşteri gelir.','store')},5000)}}catch(e){}return r}}
/* 41) kişiye özel teklif: en çok sattığın türe göre */
const G3CP={osmanli:'tarih',oyuncak:'figur',saat:'premium',takı:'premium'};
function g3Cat(it){if(!it)return;const s=SERIES.find(x=>x.ks.includes(it.k));if(!s)return;const g=G3();g.cs=g.cs||{};g.cs[s.id]=(g.cs[s.id]||0)+1}
function g3Personal(){if(!iapLive()||isPrem())return;const g=G3();const top=Object.entries(g.cs||{}).sort((a,b)=>b[1]-a[1])[0];if(!top||top[1]<3)return;
  const pk=G3CP[top[0]]||'premium';if(pk!=='premium'&&packOwned(pk))return;if(!g3Pop('personal'))return;const s=SERIES.find(x=>x.id===top[0]);
  const tx={tarih:['📜',tpl('{s} serisini seviyorsun',{s:s.n}),'Tarih Paketi\'nde 42 dönem eseri: kılıç, kalkan, ferman…'],figur:['🗿',tpl('{s} senin işin',{s:s.n}),'Figür Paketi\'nde 15 koleksiyon figürü seni bekliyor.'],premium:['👑',tpl('{s} ustası oldun',{s:s.n}),'Premium\'da her gün garantili nadir müşteri ve tüm paketler.']}[pk];
  g3Ban('personal',tx[0],tx[1],tx[2],'store')}
/* 42) bugüne özel paket: bugün alana oyun içi hediye */
function g3Today(){if(!iapLive()||isPrem())return null;const pks=['tarih','figur','korsan','dekor','cirak'].filter(k=>!packOwned(k)&&priceOf(k));if(!pks.length)return null;
  const d=new Date();const k=pks[(d.getDate()+d.getMonth()*31)%pks.length];const end=new Date();end.setHours(23,59,59,999);return{k,end:end.getTime(),cash:5000}}
const G3PN={tarih:['📜','Tarih Paketi'],figur:['🗿','Figür Paketi'],korsan:['🏴‍☠️','Korsan Sandığı'],dekor:['🎨','Dekor Paketi'],cirak:['🧢','Çırak Paketi']};
function g3TodayCard(){const t=g3Today();if(!t)return '';const p=G3PN[t.k];
  return `<section class="st-card g3today"><span class="st-flag">⏰ ${'Sadece bugün'}</span><div class="st-ic">${p[0]}</div><h2>${p[1]}</h2><p class="st-lead">${tpl('Bugün alırsan hediye: {p} oyun parası + 1 nadir parça',{p:fmt(t.cash)})}</p><p class="sub mct" data-ends="${t.end}" style="margin:0 0 8px">${fmtLeft(t.end-Date.now())}</p><button class="st-buy" data-act="buy:${t.k}">${esc(priceOf(t.k))} · ${'Satın Al'}</button></section>`}
{const _sd=storeDealCard;storeDealCard=function(){return _sd.apply(this,arguments)+g3TodayCard()}}
/* 43) satın alma sonrası kutlama ve anında ödül */
{const _it=iapThanks;iapThanks=function(k){const r=_it.apply(this,arguments);if(!['premium','firsat','tarih','figur','korsan','dekor','cirak'].includes(k))return r;try{const g=G3();const big=k==='premium'||k==='firsat';const t=g3Today();
  let cash=r10((big?3000:1200)+S.day*(big?120:50));if(t&&t.k===k&&g.tdy!==today()){g.tdy=today();cash+=t.cash}
  const it=giveItem(big?3:2,true);S.money+=cash;logT('gift',{n:'Teşekkür hediyesi',i:'🎁'},cash);T('iap_thanks_gift',{k,cash});save();
  setTimeout(()=>{burst(80);setTimeout(()=>burst(50),500);modal({icon:'<span class="g3thx"><span class="ic">'+(big?'👑':'🎁')+'</span></span>',title:big?'Premium\'a hoş geldin!':'Teşekkürler!',
    body:(big?'Artık reklam yok, bütün paketler açık, her akşam Premium Sandığı ve her gün garantili nadir müşteri seni bekliyor.<br><br>':'')+tpl('Teşekkür hediyen: kasana <b>{p}</b> ve rafına <b>{i}</b>!',{p:fmt(cash),i:esc(it.n)}),btns:[{t:'Harika!',cls:'brass',a:'closeModal'}]});render()},1200)}catch(e){}return r}}

/* =========================================================
   AKŞAM KARTLARI
   ========================================================= */
function g3Row(act,ic,c,t,sub,badge,cls){return `<button class="erow2" style="--tc:${c}" data-act="${act}"><span class="ri" style="font-size:22px">${ic}</span><span class="rt"><b>${t}</b><small>${sub}</small></span>${badge?`<span class="rs ${cls||''}">${badge}</span>`:''}<span class="chev">›</span></button>`}
function g3Hub(){const g=G3(),tm=g3Tomorrow(),w=g3Wk(),wc=w.t.filter(t=>!t.c&&g3WkV(t)>=t.need).length,wd=w.t.filter(t=>t.c).length;
  const gd=S.day>=7?(7-S.day%7)%7:7-S.day,sun=new Date().getDay()===0;const lv=g3Lv(),nx=G3LV[lv+1];
  const ust=S.inv.filter(x=>x.g3u===S.day).length,uMax=isPrem()?3:1;const legN=Object.keys(g.leg||{}).length;
  const tmTx=tm.k==='vip'?'Yarın zengin bir koleksiyoncu rafındaki en değerli parçayı sormaya gelecek. Rafını dolu tut!':'Yarın bir satıcı nadir bir parça getirecek. Kasanda para bulunsun!';
  return `<section class="grp"><h3>${'Çarşı Takvimi'}</h3>
   <div class="erow2" style="--tc:#5fb0f0"><span class="ri" style="font-size:22px">📅</span><span class="rt"><b>${'Yarın'}</b><small>${tmTx}${g.dm&&g.dm.day===S.day+1?' '+tpl('Bir Pazargram takipçisi de {i} için gelecek.',{i:esc(g.dm.n)}):''}</small></span></div>
   ${S.day>=3?g3Row('eve:auction','🏆','#c23a2f',sun?'Pazar Büyük Mezatı':'Haftanın Büyük Mezatı',sun?'Bugün Online Mezat\'ta değerli bir lot var!':gd===0?'Bugün! Online Mezat\'a bak.':tpl('{n} gün sonra Online Mezat\'ta',{n:gd}),sun||gd===0?'Bugün':tpl('{n} gün',{n:gd}),sun||gd===0?'ok':'info'):''}
   ${S.day>=3?g3Row('g23:ust','🌙','#8a7ad6','Gece Ustası',tpl('Bir parçayı ustaya bırak, sabaha bir kademe yükselsin. Gecede {n} parça{x}.',{n:uMax,x:isPrem()?' (👑)':''}),ust?tpl('{n}/{m}',{n:ust,m:uMax}):'',ust?'ok':''):''}
   ${g3Row('g23:wk','📋','#e8ab3c','Haftalık Görevler',tpl('{a}/5 tamam · her pazartesi yenilenir',{a:wd}),wc?tpl('{n} ödül',{n:wc}):'',wc?'ok':'')}
   ${iapLive()||isPrem()?g3Row('g23:pc','👑','#ffd36a','Premium Sandığı',isPrem()?(g.pc===S.day?'Yarın akşam yenisi':'Bu akşamki sandığın hazır!'):'Premium ile her akşam aç · Saray Hazinesi',isPrem()&&g.pc!==S.day?'Aç':tpl('{a}/{b}',{a:g3SarHave().length,b:G3SAR.length}),isPrem()&&g.pc!==S.day?'ok':''):''}
   ${g3Row('g23:lvl',G3LV[lv][2],'#c8925a',tpl('{n} · {t}',{n:G3LV[lv][1],t:G3T()}),nx?tpl('Sonraki: {n} ({p} servet)',{n:nx[1],p:fmt(nx[0])}):'Dükkânın en üst seviyede!',tpl('{a}/9 efsane',{a:legN}),legN?'info':'')}
  </section>`}
function g3LvlModal(){const g=G3(),lv=g3Lv(),w=g3Worth();const L=LOCS.slice(0,9);
  modal({icon:G3LV[lv][2],title:tpl('{n} · {t}',{n:G3LV[lv][1],t:G3T()}),body:`<div class="g3lst">${G3LV.map(([t,n,ic],i)=>`<div class="g3li${i<=lv?' ok':''}"><span class="g3ic">${ic}</span><span class="g3t"><b>${n}</b><small>${i<=lv?'Ulaştın':tpl('{p} servet',{p:fmt(t)})}</small></span>${i<=lv?'✓':''}</div>`).join('')}</div>
   <br>${tpl('Servetin (kasa + raf): <b>{p}</b>',{p:fmt(w)})}<br><br><b>${tpl('Semt Efsaneleri {a}/9',{a:Object.keys(g.leg||{}).length})}</b><br><small>${'Her semtte bir efsane parça saklı. O semtte dükkân işlet, satıcılara dikkat et.'}</small>
   <div class="g3leg">${L.map(l=>`<div class="${(g.leg||{})[l.id]?'on':''}"><span>${(g.leg||{})[l.id]?'🏆':l.ic}</span>${esc(l.n)}</div>`).join('')}</div>`,btns:[{t:'Kapat',cls:'ghost',a:'closeModal'}]})}
function g3UstModal(){const uMax=isPrem()?3:1,used=S.inv.filter(x=>x.g3u===S.day).length;const list=S.inv.filter(x=>!x.lab&&!x.cert&&!x.chest&&x.cond<5);
  modal({icon:'🌙',title:'Gece Ustası',body:tpl('Usta geceleri çalışır: bıraktığın parça sabaha bir kademe yükselir, üstelik bedava. Bu gece {a}/{b} parça.',{a:used,b:uMax})+(isPrem()?'':' <b>'+'👑 Premium: gecede 3 parça.'+'</b>')+`<div class="g3lst">${list.length?list.map(x=>`<div class="g3li${x.g3u===S.day?' ok':''}"><span class="g3ic">${icon(x)}</span><span class="g3t"><b>${esc(x.n)}</b><small>${stars(x.cond)} → ${stars(x.cond+1)}</small></span>${x.g3u===S.day?'✓':`<button class="b brass sm" data-act="g23:ub:${x.id}" ${used>=uMax?'disabled':''}>${'Bırak'}</button>`}</div>`).join(''):`<p class="sub" style="margin:0">${'Tamir edilecek parça yok.'}</p>`}</div>`,
   btns:[{t:'Kapat',cls:'ghost',a:'closeModal'}]})}

/* =========================================================
   KAYNAĞA BAĞLANTI: akşam ekranı, sabah, render
   ========================================================= */
{const _rh=renderEveHub;renderEveHub=function(){let h=_rh.apply(this,arguments);try{const j=h.indexOf('<section class="grp">');if(j>=0)h=h.slice(0,j)+g3Guide()+g3Hub()+h.slice(j)}catch(e){}return h}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{g3RCheck();clearTimeout(g3HandT);g3HandT=setTimeout(g3Hand,450);if(S.phase==='dayEnd'&&screen==='game'&&G3().pzD!==S.day){G3().pzD=S.day;setTimeout(g3Personal,4000)}}catch(e){}return r}}
/* bildirim planı: pazargram ve büyük mezat */
{const _np=window.BP_NOTIF_PLAN;window.BP_NOTIF_PLAN=function(){const out=_np?_np():[];try{const g=G3(),now=Date.now();const add=(id,at,body)=>{if(at>now+60e3)out.push({id,at,body})};
  if(g.dm&&g.dm.day===S.day+1){const t=new Date();t.setDate(t.getDate()+1);t.setHours(13,0,0,0);add(6,t.getTime(),tpl('📱 Pazargram: biri {i} için teklif bıraktı! Dükkânı aç.',{i:g.dm.n}))}
  if(S.day>=6&&(7-S.day%7)%7<=1){const t=new Date();t.setDate(t.getDate()+1);t.setHours(20,0,0,0);add(7,t.getTime(),'🔨 Haftanın Büyük Mezatı yaklaşıyor. Değerli lot seni bekliyor!')}
  if(g.tm&&g.tm.day===S.day+1&&g.tm.k==='rare'){const t=new Date();t.setDate(t.getDate()+1);t.setHours(11,30,0,0);add(8,t.getTime(),'📦 Haber yollayan satıcı nadir parçasıyla kapında. Kaçırma!')}}catch(e){}return out}}
/* eylemler */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act^="g23:"]');if(!b)return;e.stopPropagation();e.preventDefault();const a=b.dataset.act.slice(4),[k,arg]=[a.split(':')[0],a.split(':').slice(1).join(':')];const g=G3();
  if(k==='scrap'){const x=itemById(arg);if(!x)return;const v=g3Scrap(x);S.inv=S.inv.filter(y=>y.id!==x.id);S.money+=v;logT('sell',x,v);sfx.cash();toast(tpl('{i} hurdacıya gitti: +{p}',{i:x.n,p:fmt(v)}));T('scrap_fake',{});save();render();return}
  if(k==='ws'){const x=itemById(arg);if(!x)return;x.ws=x.ws?0:1;sfx.tap();toast(x.ws?'Atölyeye alındı: müşteriler bu malı istemeyecek.':'Rafa çıkarıldı: artık satışta.');save();render();return}
  if(k==='mp'){if(S.sp<1||g3Mp()>=15)return;S.sp--;g.mp=(g.mp||0)+1;sfx.ok();toast(tpl('Kalıcı satış bonusu %{n}',{n:g3Mp()}));save();render();return}
  if(k==='spc'){if(S.sp<1)return;S.sp--;const v=r10(800+S.day*40);S.money+=v;sfx.cash();toast(tpl('+{p} ustalık nakdi',{p:fmt(v)}));save();render();return}
  if(k==='rc'){const i=g3Ri(),s=G3R[i];if(!s||s.f()<(s.need||1))return;g.ri=i+1;const v=g3Rw();S.money+=v;gainXP(25);logT('gift',{n:'Defter görevi: '+s.n,i:'✉️'},v);T('guide_step',{i:i+1});sfx.cash();burst(30);
    if(g.ri>=G3R.length){setTimeout(()=>modal({icon:'📖',title:'Dedenin Defteri bitti!',body:'Çarşının bütün köşelerini öğrendin. Deden seninle gurur duyardı. Hediyen: kasana '+fmt(5000)+'.',btns:[{t:'Teşekkürler dede',cls:'brass',a:'closeModal'}]}),500);S.money+=5000}save();render();return}
  if(k==='go'){g3Go(arg);return}
  if(k==='wk'){g3WkModal();return}
  if(k==='wc'){const w=g3Wk(),t=w.t[+arg];if(!t||t.c||g3WkV(t)<t.need)return;t.c=1;const v=g3WkRw()*(isPrem()?2:1);S.money+=v;gainXP(30);logT('gift',{n:'Haftalık görev: '+t.n,i:'📋'},v);T('week_task',{k:t.k});sfx.cash();burst(24);save();render();g3WkModal();return}
  if(k==='pc'){g3PcModal();return}
  if(k==='pco'){g3PcOpen();return}
  if(k==='lvl'){g3LvlModal();return}
  if(k==='ust'){g3UstModal();return}
  if(k==='ub'){const x=itemById(arg),uMax=isPrem()?3:1;if(!x||S.inv.filter(y=>y.g3u===S.day).length>=uMax)return;x.g3u=S.day;sfx.ok();save();render();g3UstModal();return}
  if(k==='kb'){try{kbOpen()}catch(e){storeOpen()}return}
},true);

/* 26 / 31) Premium kartı: dört büyük ikon, reklamsız en başta, yeni faydalar (dilden bağımsız ekleme) */
{const _rs=renderStore;renderStore=function(){let h=_rs.apply(this,arguments);try{const i=h.indexOf('<section class="st-card prem">');if(i<0)return h;const u=h.indexOf('<ul>',i),ue=h.indexOf('</ul>',u);if(u<0||ue<0)return h;
  let lis=h.slice(u+4,ue).match(/<li>[\s\S]*?<\/li>/g)||[];const ad=lis.findIndex(x=>x.startsWith('<li>🚫'));if(ad>0)lis.unshift(lis.splice(ad,1)[0]);
  const extra=['🎁 '+'Her akşam <b>Premium Sandığı</b> ve sadece orada çıkan <b>Saray Hazinesi</b>','✨ '+'Her gün <b>garantili nadir müşteri</b>','🔨 '+'Mezatta <b>Son Söz</b> hakkı, gecede 3 parça <b>Gece Ustası</b>','🔍 '+'Aletlerle incelerken satıcı <b>sabırsızlanmaz</b>','📋 '+'Haftalık görev ödülleri <b>2 kat</b>'].map(x=>'<li>'+x+'</li>');
  lis.splice(1,0,...extra);
  const icons=`<div class="g3icons"><div><span>🚫</span><small>${'Reklamsız'}</small></div><div><span>📦</span><small>${'Tüm paketler'}</small></div><div><span>🎁</span><small>${'Her akşam sandık'}</small></div><div><span>✨</span><small>${'Her gün nadir müşteri'}</small></div></div>`;
  h=h.slice(0,u)+icons+'<ul>'+lis.join('')+h.slice(ue)}catch(e){}return h}}
{const _stb=storeTable;storeTable=function(){const h=_stb.apply(this,arguments);const j=h.lastIndexOf('</div>');return h.slice(0,j)+`<div class="st-tr"><span>${'Premium Sandığı (her akşam)'}</span><span>—</span><b>✓</b></div><div class="st-tr"><span>${'Garantili nadir müşteri'}</span><span>—</span><b>${'Her gün'}</b></div>`+h.slice(j)}}
/* 46) beşinci reklamda Premium hatırlatması (1.22.1'deki 3. reklam yerine) */
/* ==== /1.23 ==== */
