import os,time,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(m,p,**k):
    r=requests.request(m,B+p if p.startswith('/') else p,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},**k)
    if r.status_code>=400:print('HTTP',r.status_code,m,p,r.text[:800],flush=True);r.raise_for_status()
    return r.json() if r.text else {}
AID=req('GET','/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
iaps={x['attributes']['productId'].split('.')[-1]:x['id'] for x in req('GET',f'/v1/apps/{AID}/inAppPurchasesV2',params={'limit':100})['data']}
def cur(iid,terr):
    s=req('GET',f'/v2/inAppPurchases/{iid}/iapPriceSchedule')['data']['id']
    for kind in('manualPrices','automaticPrices'):
        d=req('GET',f"/v1/inAppPurchasePriceSchedules/{s}/{kind}",params={'include':'inAppPurchasePricePoint','filter[territory]':terr,'limit':10})
        pp={i['id']:i['attributes'].get('customerPrice') for i in d.get('included',[])}
        for x in d.get('data',[]):
            if x['attributes'].get('endDate'):continue
            r=x['relationships']['inAppPurchasePricePoint']['data']
            if r:return float(pp[r['id']])
def point(iid,terr,val):
    nxt=f'/v2/inAppPurchases/{iid}/pricePoints?filter[territory]={terr}&limit=200'
    while nxt:
        d=req('GET',nxt)
        for p in d['data']:
            if abs(float(p['attributes']['customerPrice'])-val)<0.001:return p['id']
        nxt=d.get('links',{}).get('next')
    raise SystemExit(f'no point {terr} {val}')
NEW={'premium':199.99,'premium_hosgeldin':149.99,'premium_firsat':129.99}
for k,tl in NEW.items():
    iid=iaps[k];tr=cur(iid,'TUR');us=cur(iid,'USA');print(k,'before TUR',tr,'USA',us,flush=True)
    keep=[('TUR',point(iid,'TUR',tl))]
    if us:keep.append(('USA',point(iid,'USA',us)))
    inc=[{'type':'inAppPurchasePrices','id':'${p%d}'%i,'attributes':{'startDate':None},'relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}},'inAppPurchasePricePoint':{'data':{'type':'inAppPurchasePricePoints','id':pid}}}} for i,(t,pid) in enumerate(keep)]
    req('POST','/v1/inAppPurchasePriceSchedules',json={'data':{'type':'inAppPurchasePriceSchedules','relationships':{'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},'baseTerritory':{'data':{'type':'territories','id':'TUR'}},'manualPrices':{'data':[{'type':'inAppPurchasePrices','id':x['id']} for x in inc]}}},'included':inc})
    time.sleep(2);print(k,'after TUR',cur(iid,'TUR'),'USA',cur(iid,'USA'),flush=True)
