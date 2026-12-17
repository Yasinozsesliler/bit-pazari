import os,time,jwt,requests,json
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(p,**k):
    r=requests.get(B+p,headers={'Authorization':'Bearer '+tok()},**k);r.raise_for_status();return r.json()
AID=req('/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
for v in req(f'/v1/apps/{AID}/appStoreVersions',params={'filter[platform]':'IOS','limit':3})['data']:
    a=v['attributes'];print('VERSION',a['versionString'],a['appStoreState'],flush=True)
    for l in req(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations")['data']:
        x=l['attributes'];print('  VLOC',x['locale'],'| kw:',x.get('keywords'),'| promo:',(x.get('promotionalText') or '')[:80],'| desc:',(x.get('description') or '')[:120].replace('\n',' '))
for ai in req(f'/v1/apps/{AID}/appInfos')['data']:
    print('APPINFO',ai['id'],ai['attributes'].get('appStoreState') or ai['attributes'].get('state'))
    for l in req(f"/v1/appInfos/{ai['id']}/appInfoLocalizations")['data']:
        x=l['attributes'];print('  ILOC',x['locale'],'| name:',x.get('name'),'| sub:',x.get('subtitle'))
