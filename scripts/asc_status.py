import os,time,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(p,**k):
    r=requests.get(B+p,headers={'Authorization':'Bearer '+tok()},**k);r.raise_for_status();return r.json()
AID=req('/v1/apps',params={'filter[bundleId]':'com.ozsstudio.bitpazari'})['data'][0]['id']
for v in req(f'/v1/apps/{AID}/appStoreVersions',params={'filter[platform]':'IOS','limit':5})['data']:
    a=v['attributes'];print('VERSION',a['versionString'],a['appStoreState'],a.get('appVersionState'),a.get('releaseType'),a.get('createdDate'))
