import os,time,sys,glob,hashlib,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
DRY=os.environ.get('DRY','0')=='1'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(m,p,ok404=False,**k):
    r=requests.request(m,B+p if p.startswith('/') else p,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},**k)
    if r.status_code>=400:
        print('HTTP',r.status_code,m,p,r.text[:800],flush=True)
        if ok404:return {}
        r.raise_for_status()
    return r.json() if r.text else {}
AID=req('GET','/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
iaps={x['attributes']['productId'].split('.')[-1]:x for x in req('GET',f'/v1/apps/{AID}/inAppPurchasesV2',params={'limit':100})['data']}
def price(iid):
    s=req('GET',f'/v2/inAppPurchases/{iid}/iapPriceSchedule',ok404=True).get('data')
    if not s:return '-'
    out=[]
    for kind in('manualPrices','automaticPrices'):
        d=req('GET',f"/v1/inAppPurchasePriceSchedules/{s['id']}/{kind}",ok404=True,params={'include':'inAppPurchasePricePoint,territory','filter[territory]':'TUR','limit':10})
        pp={i['id']:i['attributes'].get('customerPrice') for i in d.get('included',[]) if i['type']=='inAppPurchasePricePoints'}
        for x in d.get('data',[]):
            r=x['relationships']['inAppPurchasePricePoint']['data']
            if r:out.append(kind[:3]+':'+str(pp.get(r['id'])))
    return ' '.join(out) or '?'
for k,x in sorted(iaps.items()):print('IAP',k,x['attributes']['inAppPurchaseType'],x['attributes']['state'],price(x['id']),flush=True)
def point(iid,tl):
    nxt=f'/v2/inAppPurchases/{iid}/pricePoints?filter[territory]=TUR&limit=200'
    while nxt:
        d=req('GET',nxt)
        for p in d['data']:
            if abs(float(p['attributes']['customerPrice'])-tl)<0.001:return p['id']
        nxt=d.get('links',{}).get('next')
    sys.exit(f'no price point {tl}')
def set_price(iid,tl):
    pid=point(iid,tl);print('price point',tl,pid,flush=True)
    if DRY:return
    req('POST','/v1/inAppPurchasePriceSchedules',json={'data':{'type':'inAppPurchasePriceSchedules','relationships':{
        'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},
        'baseTerritory':{'data':{'type':'territories','id':'TUR'}},
        'manualPrices':{'data':[{'type':'inAppPurchasePrices','id':'${p0}'}]}}},
        'included':[{'type':'inAppPurchasePrices','id':'${p0}','attributes':{'startDate':None},'relationships':{
            'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}},
            'inAppPurchasePricePoint':{'data':{'type':'inAppPurchasePricePoints','id':pid}}}}]})
    print('price set',tl,flush=True)
NEW={
 'korsan':dict(name='Korsan Sandığı',tl=69.99,
   loc={'tr':('Korsan Sandığı','24 korsan ve denizci hazinesi, 3 yeni seri'),'en-US':("Pirate's Chest",'24 pirate and sailor treasures, 3 new series')},
   note='Non-consumable content pack. Unlocks 24 pirate and sailor themed items and 3 collection series inside the game. Open the Store (Mağaza) from the main menu to see the pack.'),
 'figur':dict(name='Figür Paketi',tl=69.99,
   loc={'tr':('Figür Paketi','Fantastik figür koleksiyonu ve yeni seriler'),'en-US':('Figure Pack','Fantasy figure collection and new series')},
   note='Non-consumable content pack. Unlocks the fantasy figure collection items and their collection series inside the game. Open the Store (Mağaza) from the main menu to see the pack.'),
}
def screenshot(iid,path):
    if not path or not os.path.exists(path):print('no screenshot',path);return
    data=open(path,'rb').read()
    r=req('POST','/v1/inAppPurchaseAppStoreReviewScreenshots',json={'data':{'type':'inAppPurchaseAppStoreReviewScreenshots','attributes':{'fileName':os.path.basename(path),'fileSize':len(data)},
        'relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}}}}})['data']
    for op in r['attributes']['uploadOperations']:
        h={x['name']:x['value'] for x in op['requestHeaders']}
        requests.request(op['method'],op['url'],headers=h,data=data[op['offset']:op['offset']+op['length']]).raise_for_status()
    req('PATCH','/v1/inAppPurchaseAppStoreReviewScreenshots/'+r['id'],json={'data':{'type':'inAppPurchaseAppStoreReviewScreenshots','id':r['id'],
        'attributes':{'uploaded':True,'sourceFileChecksum':hashlib.md5(data).hexdigest()}}})
    print('screenshot uploaded',path,flush=True)
for k,c in NEW.items():
    if k in iaps:print('exists',k,iaps[k]['attributes']['state']);continue
    if DRY:print('would create',k);continue
    iid=req('POST','/v2/inAppPurchases',json={'data':{'type':'inAppPurchases','attributes':{'name':c['name'],'productId':'com.ozsstudio.bitpazari.'+k,
        'inAppPurchaseType':'NON_CONSUMABLE','reviewNote':c['note'],'familySharable':False},
        'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id'];print('created',k,iid,flush=True)
    for loc,(n,d) in c['loc'].items():
        req('POST','/v1/inAppPurchaseLocalizations',json={'data':{'type':'inAppPurchaseLocalizations','attributes':{'locale':loc,'name':n,'description':d},
            'relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}}}}});print('loc',loc,flush=True)
    terr=[]; nxt='/v1/territories?limit=200'
    while nxt:
        d=req('GET',nxt);terr+=[{'type':'territories','id':t['id']} for t in d['data']];nxt=d.get('links',{}).get('next')
    req('POST','/v1/inAppPurchaseAvailabilities',json={'data':{'type':'inAppPurchaseAvailabilities','attributes':{'availableInNewTerritories':True},
        'relationships':{'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},'availableTerritories':{'data':terr}}}});print('availability',len(terr),flush=True)
    set_price(iid,c['tl'])
    screenshot(iid,f'store/iap-review/{k}.png')
if 'baslangic' in iaps:set_price(iaps['baslangic']['id'],59.99)
print('--- after')
iaps={x['attributes']['productId'].split('.')[-1]:x for x in req('GET',f'/v1/apps/{AID}/inAppPurchasesV2',params={'limit':100})['data']}
for k in('korsan','figur','baslangic'):
    if k in iaps:print('IAP',k,iaps[k]['attributes']['state'],price(iaps[k]['id']))
