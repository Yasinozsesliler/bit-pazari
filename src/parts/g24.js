/* ==== 1.24 PREMIUM ÇEKİCİLİĞİ ==== */
(function(){const css=`
.g4miss{margin:10px 0;padding:14px;border-radius:18px;text-align:left;background:radial-gradient(120% 120% at 100% 0,rgba(255,211,106,.22),transparent 60%),linear-gradient(180deg,#221a0e,#120d07);box-shadow:inset 0 0 0 1.5px rgba(255,211,106,.55)}
.g4miss small.k{display:block;font-size:11px;letter-spacing:1.5px;color:#ffd36a;text-transform:uppercase}
.g4miss b.t{display:block;font-size:17px;margin:4px 0 8px}
.g4miss ul{margin:0 0 10px;padding-left:18px;font-size:13px;opacity:.9}.g4miss li{margin:3px 0}
.g4save{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0 10px;padding:10px 12px;border-radius:12px;background:rgba(95,209,138,.12);box-shadow:inset 0 0 0 1px rgba(95,209,138,.45);font-size:13px;text-align:left}
.g4save s{opacity:.6}.g4save b{color:#5fd18a;font-size:15px;white-space:nowrap}
.g4ver{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;margin-left:5px;border-radius:50%;background:#e8ab3c;color:#1a1206;font-size:10px;font-weight:900;vertical-align:1px}
.g4vlab{display:block;font-size:12px;color:#e8ab3c;font-weight:700}
#top.g3gold .h2sign{filter:drop-shadow(0 0 8px rgba(255,200,60,.75))}
#top.g3gold .h2sign b,#top.g3gold .h2sign h1,#top.g3gold .h2sign strong{background:linear-gradient(180deg,#fff3c4,#e8ab3c 55%,#a8741f);-webkit-background-clip:text;background-clip:text;color:transparent}
.pin.g4prem .pdot{box-shadow:0 0 0 2px #ffd36a,0 0 14px rgba(255,211,106,.8)}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)})();

/* ---------- 4) Premium semti: Topkapı Saray Mezatı ---------- */
LOCS.push({id:'saray',n:'Topkapı Saray Mezatı',dist:'SULTANAHMET',street:'Babıhümayun Cd.',ic:'👑',c:'#ffd36a',x:150,y:384,price:0,rent:1,rep:0,buy:1.6,rare:2.2,day:1,prem:1,
  sellers:{bilir:3,kurnaz:2,acemi:1},buyers:{zengin:3,koleksiyoncu:3},cats:['osmanli','takı','saat'],
  d:'Sarayın eski hazinedarlarının torunları burada mal satar. Saray eşyası, mücevher ve saat bol; alıcılar dünyanın en cömert koleksiyoncuları. Yalnızca Premium antikacılara açık.'});
{const _mp=mapPins;mapPins=function(){let h=_mp.apply(this,arguments);if(!isPrem())h=h.replace(/(data-act="mapSel:saray"><span class="pdot">)🔒/,'$1👑');h=h.replace(/(data-act="mapSel:saray">[\s\S]*?)<em>[^<]*<\/em>/,'$1<em>👑 Premium</em>');return h.replace(/<button class="pin([^"]*)" (style="[^"]*" data-act="mapSel:saray")/,'<button class="pin$1 g4prem" $2')}}
{const _mc=mapCard;mapCard=function(){let h=_mc.apply(this,arguments);try{if(MAPSEL==='saray'&&!ownsLoc('saray')){
  const btn=isPrem()?`<button class="b brass" data-act="mapBuy:saray">${'👑 Ücretsiz Aç'}<small>${'Premium ayrıcalığı'}</small></button>`:`<button class="b brass" data-act="store">${'👑 Premium ile açılır'}<small>${g3Prem()}</small></button>`;
  h=h.replace(/<button class="b brass" data-act="mapBuy:saray"[\s\S]*?<\/button>/,btn)}}catch(e){}return h}}
{const _mb=mapBuy;mapBuy=function(id){if(id==='saray'&&!isPrem()){closeModal&&closeModal();const v=$('#mapv');if(v)v.remove();T('saray_locked',{});storeOpen();return}return _mb.apply(this,arguments)}}

/* ---------- 1) "Premium olsaydın bugün…" ---------- */
function g4RareEst(){const g=G3();if(g.reD===S.day&&g.reV)return g.reV;let t=0,n=0;try{const pool=catPool().filter(c=>!c.ev&&c.v>=600);for(let i=0;i<8&&pool.length;i++){const it=newItem(pick(pool),{cond:4,fake:false,rar:2});t+=val(it)*.4;n++}}catch(e){}
  g.reD=S.day;g.reV=n?r10(t/n):0;return g.reV}
function g4UstEst(){try{return S.inv.filter(x=>!x.lab&&!x.cert&&!x.chest&&x.cond<5&&x.g3u!==S.day).map(x=>Math.max(0,val(Object.assign({},x,{cond:x.cond+1}))-val(x))).sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0)}catch(e){return 0}}
function g4Miss(){if(isPrem()||!iapLive()||S.day<3)return '';const g=G3();const rare=g4RareEst(),ust=r10(g4UstEst()),lost=g.lostD===S.day?(g.lostN||0):0;let ads=0;try{ads=(MON.rwd||{})[today()]||0}catch(e){}
  const tot=rare+(ust>=100?ust:0);if(tot<200)return '';
  const li=[tpl('✨ Garantili nadir müşteri: yaklaşık <b>+{p}</b> kâr',{p:fmt(rare)})];
  if(ust>=100)li.push(tpl('🌙 Gece Ustası\'na 2 parça daha: <b>+{p}</b> değer',{p:fmt(ust)}));
  if(lost)li.push(tpl('🔨 Son Söz ile kaybettiğin {n} mezat senin olurdu',{n:lost}));
  if(ads)li.push(tpl('🚫 Bugün izlediğin {n} reklamı hiç izlemezdin',{n:ads}));
  return `<section class="g4miss"><small class="k">${'Bugünün hesabı'}</small><b class="t">${tpl('Premium olsaydın bugün yaklaşık +{p} daha kazanırdın',{p:fmt(tot)})}</b><ul>${li.map(x=>'<li>'+x+'</li>').join('')}</ul><button class="b brass" data-act="g24:miss">${tpl('👑 Premium\'a Bak · {p}',{p:g3Prem()})}</button></section>`}
/* kaybedilen mezatları say (Son Söz'ün ücretsiz kolu) */
{const _ss=g3SonSoz;g3SonSoz=function(kind){const X=kind==='au'?AU:HA;const can=X&&!X.done&&!X.you&&X.leader!=='—'&&!X.g3s&&!(kind==='au'&&X.mode!=='buy');const r=_ss.apply(this,arguments);
  if(can&&!isPrem()){const g=G3();if(g.lostD!==S.day){g.lostD=S.day;g.lostN=0}g.lostN++}return r}}
{const _rh=renderEveHub;renderEveHub=function(){let h=_rh.apply(this,arguments);try{const m=g4Miss();if(m){const j=h.indexOf('<section class="grp">');if(j>=0){h=h.slice(0,j)+m+h.slice(j);const g=G3();if(g.mT!==S.day){g.mT=S.day;T('prem_miss_view',{})}}}}catch(e){}return h}}

/* ---------- 2) Mağaza: paketlerin toplamı vs Premium ---------- */
function g4Num(p){if(!p)return null;let s=String(p).replace(/[^\d.,]/g,'');if(!s)return null;
  if(s.includes(',')&&s.includes('.')){s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'')}else if(s.includes(','))s=s.replace(',','.');const n=parseFloat(s);return isFinite(n)?n:null}
function g4Cur(p){return String(p||'').replace(/[\d.,\s]/g,'')}
function g4Save(){const ks=['tarih','figur','korsan','dekor','cirak'];const ps=ks.map(k=>priceOf(k));const pp=priceOf('premium');if(!pp||ps.some(p=>!p))return '';
  const cur=g4Cur(pp);if(ps.some(p=>g4Cur(p)!==cur))return '';const sum=ps.reduce((a,p)=>a+g4Num(p),0),pv=g4Num(pp);if(!sum||!pv||pv>=sum)return '';
  const pct=Math.round((1-pv/sum)*100);const fs=(String(pp).match(/,\d\d\b/)?sum.toFixed(2).replace('.',','):sum.toFixed(2));const sumTxt=String(pp).trim().startsWith(cur)?cur+fs:fs+' '+cur;
  return `<div class="g4save"><span>${'5 paketi ayrı ayrı alsan'} <s>${esc(sumTxt)}</s></span><b>${tpl('%{n} tasarruf',{n:pct})}</b></div>`}
{const _rs=renderStore;renderStore=function(){let h=_rs.apply(this,arguments);try{const sv=g4Save();if(sv){const i=h.indexOf('<div class="g3icons">');if(i>=0)h=h.slice(0,i)+sv+h.slice(i)}}catch(e){}return h}}

/* ---------- 7) Statü: Pazargram onay rozeti ve müşteri tepkisi ---------- */
{const _rg=renderGram;renderGram=function(){let h=_rg.apply(this,arguments);try{if(isPrem())h=h.replace(/(<div class="igbio"><b>[^<]*)(<\/b>)/,`$1<span class="g4ver">✓</span>$2<span class="g4vlab">${'👑 Onaylı Antikacı'}</span>`)}catch(e){}return h}}
{const _bm=g3BuyerMod;g3BuyerMod=function(b){b=_bm.apply(this,arguments);try{if(b&&b.kind==='buyer'&&isPrem()&&!b.vip&&R()<.1){const ln=pick(['Taçlı dükkân burası mı? Herkes senden bahsediyor.','Pazargram\'daki onaylı antikacı sen misin? Sana güvenip geldim.','Altın tabelayı uzaktan gördüm, doğru yerdeyim herhalde.']);b.line=ln+' '+(b.line||'')}}catch(e){}return b}}

/* ---------- 8) Doğru anlar: 7 günlük seri, ilk efsane ---------- */
{const _lt=loginTake;loginTake=function(m){const s=S.streak;const r=_lt.apply(this,arguments);try{if(s===7&&!isPrem()&&iapLive()&&g3Pop('streak7'))setTimeout(()=>g3Ban('streak7','🔥','7 gün üst üste geldin!',tpl('Sen gerçek bir antikacısın. Premium {p}: her gün nadir müşteri, her akşam sandık.',{p:g3Prem()}),'store'),5200)}catch(e){}return r}}
{const _ca=colAdd;colAdd=function(it){const first=it&&it.leg&&!Object.keys(G3().leg||{}).length;const r=_ca.apply(this,arguments);try{if(first&&!isPrem()&&iapLive()&&g3Pop('legend1'))setTimeout(()=>g3Ban('legend1','🏛️','İlk efsanen geldi!','Premium antikacılar Topkapı Saray Mezatı\'nda daha da büyük hazinelere ulaşır.','store'),7000)}catch(e){}return r}}

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act^="g24:"]');if(!b)return;e.stopPropagation();e.preventDefault();const a=b.dataset.act.slice(4);
  if(a==='miss'){T('prem_miss_click',{});storeOpen()}},true);
/* 1.24 · reklam gelmezse: nedenini ölç; teknik bir sorunsa oyuncu cezalandırılmaz (günde 2 kez ödül yine verilir) */
{const _af=window.__adFail;window.__adFail=function(cb){const N=window.NATIVE||{};const why=String(N.lastAdErr||'?');
  if(why==='closed'){T('ad_fail',{why});toast('Reklam bitmeden kapandı, ödül verilmedi.');return}
  const g=G3();if(g.adcD!==S.day){g.adcD=S.day;g.adcN=0}
  if(typeof cb==='function'&&g.adcN<2){g.adcN++;save();T('ad_fail',{why,courtesy:1});T('ad_courtesy',{why});toast('Reklam şu an gelmedi, ödülünü yine de verdik 🎁');try{sfx.ok()}catch(e){}cb();return}
  return _af.call(this,cb)}}
/* yeni oyuncu ilk satışını yapınca reklam/izin pencereleri açılabilir */
{const _ft=FT;FT=function(st){if(st==='first_sell'||st==='day1_end')window.__BP_ADS_OK=1;return _ft.apply(this,arguments)}}
/* ==== /1.24 ==== */
