import os,time,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(m,p,**k):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},**k)
    if r.status_code>=400:print('HTTP',r.status_code,m,p,r.text[:1500],flush=True);return None
    return r.json() if r.text else {}
AID=req('GET','/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
for k in ('korsan','figur'):
    for i in range(20):
        x=next(x for x in req('GET',f'/v1/apps/{AID}/inAppPurchasesV2',params={'limit':100})['data'] if x['attributes']['productId'].endswith('.'+k))
        st=x['attributes']['state'];print(k,st,flush=True)
        if st!='MISSING_METADATA':break
        if i==0:
            sc=req('GET',f"/v2/inAppPurchases/{x['id']}/appStoreReviewScreenshot")
            print('shot',sc and sc.get('data') and sc['data']['attributes'].get('assetDeliveryState'))
            for loc in (req('GET',f"/v2/inAppPurchases/{x['id']}/inAppPurchaseLocalizations") or {}).get('data',[]):print('loc',loc['attributes'])
        time.sleep(20)
    if st=='READY_TO_SUBMIT':
        r=req('POST','/v1/inAppPurchaseSubmissions',json={'data':{'type':'inAppPurchaseSubmissions','relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':x['id']}}}}})
        print('submitted' if r is not None else 'submit failed',k,flush=True)
for x in req('GET',f'/v1/apps/{AID}/inAppPurchasesV2',params={'limit':100})['data']:
    if x['attributes']['productId'].split('.')[-1] in('korsan','figur','baslangic'):print('FINAL',x['attributes']['productId'],x['attributes']['state'])
