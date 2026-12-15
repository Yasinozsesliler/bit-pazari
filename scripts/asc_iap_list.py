import os,time,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(p,**k):
    r=requests.get(B+p,headers={'Authorization':'Bearer '+tok()},**k)
    if r.status_code>=400:print('HTTP',r.status_code,p,r.text[:400]);return {}
    return r.json()
AID=req('/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
for x in req(f'/v1/apps/{AID}/inAppPurchasesV2',params={'limit':50})['data']:
    a=x['attributes'];pr=''
    ps=req(f"/v2/inAppPurchases/{x['id']}/iapPriceSchedule/manualPrices",params={'include':'inAppPurchasePricePoint','limit':5})
    for inc in ps.get('included',[]):
        if inc['type']=='inAppPurchasePricePoints':pr+=inc['attributes'].get('customerPrice','')+' '
    print('IAP',a['productId'],a['inAppPurchaseType'],a['state'],'|',a.get('name'),'|',pr)
