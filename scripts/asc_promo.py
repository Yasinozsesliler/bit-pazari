import os,time,jwt,requests,json
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(m,p,**k):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},**k)
    if r.status_code>=400:print('HTTP',r.status_code,r.text[:500]);r.raise_for_status()
    return r.json() if r.text else {}
A=json.load(open('store/aso.json'))
AID=req('GET','/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
v=[x for x in req('GET',f'/v1/apps/{AID}/appStoreVersions',params={'filter[platform]':'IOS','limit':5})['data'] if x['attributes']['appStoreState']=='READY_FOR_SALE'][0]
for l in req('GET',f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations")['data']:
    loc=l['attributes']['locale'];p=A['versions'].get(loc,{}).get('promotionalText')
    if p:req('PATCH','/v1/appStoreVersionLocalizations/'+l['id'],json={'data':{'type':'appStoreVersionLocalizations','id':l['id'],'attributes':{'promotionalText':p}}});print('promo set',loc,v['attributes']['versionString'])
