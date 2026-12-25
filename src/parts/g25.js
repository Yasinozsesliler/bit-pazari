/* ==== 1.25 İLK AÇILIŞ + FERMAN ==== */
/* yeni oyuncu ilk açılışta menüde takılmasın: doğrudan dükkân adı ekranına gelsin (Geri ile menüye dönebilir) */
{const _rm=renderMenu;let _d=0;renderMenu=function(){try{if(!_d){_d=1;if(!hasSave()&&screen==='menu'){screen='name';T('ftue_autoname',{})}}}catch(e){}return _rm.apply(this,arguments)}}
/* Kayıp Ferman tadımlığında "satın al" denince genel mağaza yerine odaklı teklif */
window.g25Ferman=function(){try{if(packOwned('tarih')||!iapLive()){storeOpen();return}T('g25_ferman_view',{});
  const pt=priceOf('tarih')||'₺129,99',pp=priceOf('premium')||'₺199,99';
  modal({icon:'📜',title:'Kayıp Ferman',body:tpl('Fermanın izi Tarih Paketi\'nde: küratör Selin\'in hikâyesi, kaçakçı Necmi ve kılıç, kalkan, miğfer gibi tarihi parçalar. Premium\'da tüm paketler ve reklamsız oyun da var.',{}),
    btns:[{t:tpl('📜 Tarih Paketi · {p}',{p:pt}),cls:'brass',a:'g25:tarih'},{t:tpl('👑 Premium · {p}',{p:pp}),cls:'teal',a:'g25:premium'},{t:'Sonra',cls:'ghost',a:'closeModal'}]});if(modalEl){modalEl.classList.add('g25fm');if(!document.getElementById('g25css')){const st=document.createElement('style');st.id='g25css';st.textContent='.modal.g25fm .btns{flex-direction:column;align-items:stretch}.modal.g25fm .btns .b{width:100%}';document.head.appendChild(st)}}}catch(e){storeOpen()}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act^="g25:"]');if(!b)return;e.stopPropagation();e.preventDefault();const k=b.dataset.act.slice(4);
  if(k==='tarih'||k==='premium'){T('g25_ferman_click',{k});closeModal();iapBuy(k)}},true);
/* ==== /1.25 ==== */
