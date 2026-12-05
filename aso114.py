import json
KW={'tr':'ikinci el,dükkan,antikacı,tüccar,esnaf,koleksiyon,sahte,istanbul,fosil,pul,yeşilçam,kervan,ticaret',
 'en-US':'flea,market,bargain,haggle,trade,tycoon,collector,fake,merchant,offline,thrift,relic,fossil,caravan',
 'en-GB':'dealer,flea,market,bargain,trade,collector,fake,merchant,store,restore,treasure,thrift,fossil,relic',
 'de-DE':'antiquitäten,flohmarkt,händler,pfandhaus,trödel,auktion,sammler,fälschung,istanbul,fossilien'}
PROMO={'tr':'Yeni: 140 yeni antika, 4 yeni semt ve Anadolu’ya kervan yolu! Her sabah haritada yeni ilanlar, koleksiyoncu evleri ve vapurda pazarlık seni bekliyor.',
 'en-US':'New: 140 new antiques, 4 new districts and a caravan road to Anatolia! Fresh notices on the map every morning, collectors’ homes and deals on the ferry.',
 'de-DE':'Neu: 140 neue Antiquitäten, 4 neue Viertel und eine Karawanenstraße nach Anatolien! Jeden Morgen neue Aushänge, Sammlerhäuser und Schnäppchen auf der Fähre.'}
PROMO['en-GB']=PROMO['en-US']
DTR="""Bit Pazarı, İstanbul’da geçen bir antika dükkânı simülatörü ve al-sat oyunu. Dededen kalma küçük bir dükkân, bir avuç para ve şehrin en renkli pazarı… Ucuza al, pahalıya sat, sahteyi yakala ve İstanbul’un en ünlü antikacısı ol.

TERAZİDE PAZARLIK
Her gün kapından başka biri girer: acemi satıcı, kurnaz tüccar, aceleci mirasyedi, cebi dolu koleksiyoncu. Teklifini terazide kaydır, müşterinin yüzünü izle. Fazla bastırırsan kapıyı çarpıp gider.

SAHTEYİ SEN YAKALA
Büyüteç, UV lamba ve terazi sana ipucu verir: damga, patina, kâğıt, ağırlık. Kararı sen verirsin: orijinal mi, sahte mi? Her doğru hüküm uzmanlığını büyütür.

350+ ANTİKA, 43 SET
Cep saatleri, Osmanlı paraları, plaklar, emaye tabelalar, sekstantlar, dalgıç başlıkları, film afişleri, fosiller, meteor taşları… Her parça 3 boyutlu, elinde çevirip inceleyebilirsin. Setleri tamamla, kalıcı bonuslar kazan.

İSTANBUL’DA 9 SEMT
Mahalle bit pazarından Kapalıçarşı’ya, Sahaflar Çarşısı’ndan Karaköy Limanı’na, Balat’tan Kuzguncuk’a dükkân aç. Her semtin kendi müşterisi, kendi malı ve kendi itibarı var. Karşı yakaya vapurla geç, vapurda bile pazarlık yap.

HER SABAH YENİ İLAN
Konak boşaltmaları, batık buluntuları, kapanan eczaneler, sahaf mezatları… Haritadaki iğneye git, tezgâh tezgâh gez, fırsatı kap.

ANADOLU’YA KERVAN
Bursa’dan ipek, Kütahya’dan çini, Eskişehir’den lüle taşı, Trabzon’dan bakır, Mardin’den telkari. Yöre malını ucuza al, İstanbul’da kârla sat.

KOLEKSİYONCULAR VE RAKİPLER
Kaptan Rıza sekstant arıyor, Türkan Hanım eski film afişlerini. Aradıkları parçayı bul, kapılarını çal. Rakibin Kurnaz Cemil de boş durmaz: haftayı kaybedersen semtine tabela asar.

DAHA FAZLASI
• Mezat gecelerinde tokmağı sen vur
• e-Mezat’ta internetten sat, paketle, kargola
• Kırık malı onar, değerini katla
• 14 alanda Acemi’den Efsane’ye ustalaş
• Vitrinini sen düzenle, dükkânını büyüt
• El çizimi kâğıt ve mürekkep görünümü
• İnternetsiz de oynanır

Esnaf ol, tüccar gibi düşün. Bit Pazarı seni bekliyor."""
DEN="""Inherit a dusty little shop, a handful of cash and a stall in Istanbul’s most colourful flea market. Buy low, sell high, spot the fakes and become the city’s most famous antique dealer.

HAGGLE ON THE SCALE
Every day someone new walks in: a clueless seller, a crafty trader, an heir in a hurry, a collector with deep pockets. Slide your offer on the scale and watch their face. Push too hard and they’ll storm out.

SPOT THE FAKES
Your loupe, UV lamp and scales give you clues: hallmarks, patina, paper, weight. You make the call: genuine or fake? Every right verdict grows your expertise.

350+ ANTIQUES, 43 SETS
Pocket watches, Ottoman coins, records, enamel signs, sextants, diving helmets, film posters, fossils, meteorites… Every piece is in 3D, ready to turn in your hands. Complete sets for permanent bonuses.

9 ISTANBUL DISTRICTS
Open shops from the neighbourhood flea market to the Grand Bazaar, from the Booksellers’ Bazaar to Karaköy Harbour, from Balat to Kuzguncuk. Each district has its own customers, its own goods and its own reputation. Cross to the Asian side by ferry and haggle on board.

NEW NOTICES EVERY MORNING
House clearances, shipwreck finds, closing pharmacies, bookshop auctions… Follow the pin on the map, browse stall by stall and grab the bargain.

CARAVAN TO ANATOLIA
Silk from Bursa, tiles from Kütahya, meerschaum from Eskişehir, copper from Trabzon, silver filigree from Mardin. Buy regional goods cheap and sell them in Istanbul at a profit.

COLLECTORS AND RIVALS
Captain Rıza wants a sextant, Mrs. Türkan wants old film posters. Find what they’re after and knock on their door. Your rival Cemil never sleeps: lose the week and he hangs his sign in your district.

AND MORE
• Bring down the hammer at auction nights
• Sell online: list, pack and ship
• Restore broken pieces and multiply their value
• Master 14 fields from Novice to Legend
• Arrange your shop window and grow your business
• A hand-drawn paper and ink look
• Plays offline

Think like a merchant. The bazaar is waiting."""
DDE="""Du hast den kleinen Laden deines Großvaters geerbt, in der Kasse liegt nur eine Handvoll Geld. Bit Pazarı ist ein Antiquitäten-Handelsspiel in Istanbul: günstig kaufen, teuer verkaufen, Fälschungen entlarven und der berühmteste Antiquitätenhändler der Stadt werden.

FEILSCHEN AUF DER WAAGE
Jeden Tag kommt jemand anderes durch die Tür: ahnungslose Verkäufer, gerissene Händler, eilige Erben, Sammler mit dicker Brieftasche. Schieb dein Angebot auf der Waage und beobachte ihr Gesicht. Übertreibst du, sind sie weg.

FÄLSCHUNGEN ENTLARVEN
Lupe, UV-Lampe und Waage geben dir Hinweise: Punzen, Patina, Papier, Gewicht. Du entscheidest: echt oder gefälscht? Jedes richtige Urteil stärkt deine Expertise.

350+ ANTIQUITÄTEN, 43 SETS
Taschenuhren, osmanische Münzen, Schallplatten, Emailleschilder, Sextanten, Taucherhelme, Filmplakate, Fossilien, Meteoriten… Jedes Stück in 3D zum Drehen in der Hand. Vervollständige Sets für dauerhafte Boni.

9 VIERTEL IN ISTANBUL
Eröffne Läden vom Flohmarkt im Viertel bis zum Großen Basar, vom Büchermarkt bis zum Hafen Karaköy, von Balat bis Kuzguncuk. Jedes Viertel hat eigene Kunden, eigene Ware und eigenes Ansehen. Setz mit der Fähre auf die asiatische Seite über und feilsche an Bord.

JEDEN MORGEN NEUE AUSHÄNGE
Haushaltsauflösungen, Wrackfunde, schließende Apotheken, Antiquariatsauktionen… Folge der Nadel auf der Karte, stöbere Stand für Stand und schnapp dir das Schnäppchen.

KARAWANE NACH ANATOLIEN
Seide aus Bursa, Fliesen aus Kütahya, Meerschaum aus Eskişehir, Kupfer aus Trabzon, Silberfiligran aus Mardin. Kauf Regionalware günstig und verkaufe sie in Istanbul mit Gewinn.

SAMMLER UND RIVALEN
Kapitän Rıza sucht einen Sextanten, Frau Türkan alte Filmplakate. Finde ihr Wunschstück und klopf an. Dein Rivale Cemil schläft nie: Verlierst du die Woche, hängt er sein Schild in deinem Viertel auf.

UND MEHR
• Schwing den Hammer bei Auktionsabenden
• Online verkaufen: anbieten, verpacken, versenden
• Kaputtes restaurieren und den Wert vervielfachen
• 14 Fächer meistern, vom Neuling zur Legende
• Gestalte dein Schaufenster und lass deinen Laden wachsen
• Handgezeichneter Look aus Papier und Tinte
• Auch offline spielbar

Denk wie ein Händler. Der Basar wartet."""
DESC={'tr':DTR,'en-US':DEN,'en-GB':DEN.replace('Plays offline','Plays offline'),'de-DE':DDE}
for k,v in KW.items(): print(k,'kw',len(v))
for k,v in PROMO.items(): print(k,'promo',len(v))
for k,v in DESC.items(): print(k,'desc',len(v))
P=json.load(open('tools/asc/plan.json'))
P['v114']['keywords']=KW;P['v114']['promo']=PROMO;P['v114']['descFull']=DESC;P['v114']['promoLive']={}
json.dump(P,open('tools/asc/plan.json','w'),ensure_ascii=False,indent=1)
