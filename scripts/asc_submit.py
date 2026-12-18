import os,time,json,sys,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=os.environ['ASC_KEY_P8']
BUNDLE='com.ozsstudio.bitpazari';VER=os.environ['VER'];BUILD=os.environ['BUILD']
NOTES={'tr':os.environ['NOTES_TR'],'en-US':os.environ['NOTES_EN']}
B='https://api.appstoreconnect.apple.com'
def tok():return jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(m,p,**k):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},**k)
    if r.status_code>=400:print('HTTP',r.status_code,m,p,r.text[:1500]);r.raise_for_status()
    return r.json() if r.text else {}
app=req('GET','/v1/apps',params={'filter[bundleId]':BUNDLE})['data'][0];AID=app['id'];print('app',AID)
# build
bid=None
for i in range(60):
    d=req('GET','/v1/builds',params={'filter[app]':AID,'filter[version]':BUILD,'filter[preReleaseVersion.version]':VER})['data']
    if d:
        st=d[0]['attributes']['processingState'];print('build',d[0]['id'],st,flush=True)
        if st=='VALID':bid=d[0]['id'];b=d[0];break
        if st in('FAILED','INVALID'):sys.exit('build invalid')
    else:print('build not found yet',flush=True)
    time.sleep(30)
if not bid:sys.exit('build not ready')
if b['attributes'].get('usesNonExemptEncryption') is None:
    req('PATCH','/v1/builds/'+bid,json={'data':{'type':'builds','id':bid,'attributes':{'usesNonExemptEncryption':False}}});print('encryption set')
# version
vs=req('GET',f'/v1/apps/{AID}/appStoreVersions',params={'filter[platform]':'IOS','limit':10})['data']
for v in vs:print('ver',v['id'],v['attributes']['versionString'],v['attributes']['appStoreState'])
EDIT={'PREPARE_FOR_SUBMISSION','DEVELOPER_REJECTED','REJECTED','METADATA_REJECTED','INVALID_BINARY'}
v=next((x for x in vs if x['attributes']['versionString']==VER),None) or next((x for x in vs if x['attributes']['appStoreState'] in EDIT),None)
old=next((x for x in vs if x['attributes']['versionString']!=VER and x['attributes']['appStoreState'] in('WAITING_FOR_REVIEW','IN_REVIEW')),None)
if old and os.environ.get('REPLACE_OLD')=='1':
    for sb in req('GET','/v1/reviewSubmissions',params={'filter[app]':AID,'filter[platform]':'IOS','filter[state]':'WAITING_FOR_REVIEW,IN_REVIEW'})['data']:
        req('PATCH','/v1/reviewSubmissions/'+sb['id'],json={'data':{'type':'reviewSubmissions','id':sb['id'],'attributes':{'canceled':True}}});print('canceled submission',sb['id'],old['attributes']['versionString'])
    for i in range(40):
        st=req('GET','/v1/appStoreVersions/'+old['id'])['data']['attributes']['appStoreState'];print('old state',st,flush=True)
        if st in EDIT:break
        time.sleep(15)
    vs=req('GET',f'/v1/apps/{AID}/appStoreVersions',params={'filter[platform]':'IOS','limit':10})['data']
    v=next((x for x in vs if x['attributes']['versionString']==VER),None) or next((x for x in vs if x['attributes']['appStoreState'] in EDIT),None)
if v and v['attributes']['appStoreState'] in('WAITING_FOR_REVIEW','IN_REVIEW'):
    sys.exit('version already in review: '+v['attributes']['appStoreState'])
if v is None:
    v=req('POST','/v1/appStoreVersions',json={'data':{'type':'appStoreVersions','attributes':{'platform':'IOS','versionString':VER},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data'];print('created version',v['id'])
elif v['attributes']['versionString']!=VER:
    req('PATCH','/v1/appStoreVersions/'+v['id'],json={'data':{'type':'appStoreVersions','id':v['id'],'attributes':{'versionString':VER}}});print('renamed version')
VID=v['id']
req('PATCH',f'/v1/appStoreVersions/{VID}/relationships/build',json={'data':{'type':'builds','id':bid}});print('build attached')
for l in req('GET',f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')['data']:
    loc=l['attributes']['locale'];txt=NOTES.get(loc) or (NOTES['tr'] if loc.startswith('tr') else NOTES['en-US'])
    req('PATCH','/v1/appStoreVersionLocalizations/'+l['id'],json={'data':{'type':'appStoreVersionLocalizations','id':l['id'],'attributes':{'whatsNew':txt}}});print('notes',loc)
# ASO: store/aso.json varsa sürüm ve uygulama bilgisi yerelleştirmelerini güncelle
try:
    import json as _j
    if os.path.exists('store/aso.json'):
        A=_j.load(open('store/aso.json'))
        locs={l['attributes']['locale']:l for l in req('GET',f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')['data']}
        for loc,attrs in A.get('versions',{}).items():
            if loc in locs:
                req('PATCH','/v1/appStoreVersionLocalizations/'+locs[loc]['id'],json={'data':{'type':'appStoreVersionLocalizations','id':locs[loc]['id'],'attributes':attrs}});print('aso version',loc,list(attrs))
        infos=req('GET',f'/v1/apps/{AID}/appInfos')['data']
        ed=[i for i in infos if (i['attributes'].get('appStoreState') or i['attributes'].get('state')) not in ('READY_FOR_SALE','READY_FOR_DISTRIBUTION')]
        for ai in ed[:1]:
            il={l['attributes']['locale']:l for l in req('GET',f"/v1/appInfos/{ai['id']}/appInfoLocalizations")['data']}
            for loc,attrs in A.get('appinfo',{}).items():
                if loc in il:
                    req('PATCH','/v1/appInfoLocalizations/'+il[loc]['id'],json={'data':{'type':'appInfoLocalizations','id':il[loc]['id'],'attributes':attrs}});print('aso appinfo',loc,attrs)
        if not ed:print('aso appinfo: düzenlenebilir appInfo yok')
except Exception as e:print('aso error:',e)
# ekran görüntüleri (SHOTS_DIR verilmişse Türkçe sayfadaki iPhone görselleri yenilenir; hata olursa gönderim durmaz)
import glob,hashlib
def shots(VID,SH=None,locs=('tr',)):
    SH=SH if SH is not None else os.environ.get('SHOTS_DIR','');fs=sorted(glob.glob(SH+'/*.jpg')+glob.glob(SH+'/*.png')) if SH else []
    if not fs:print('shots: yok');return
    for l in req('GET',f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')['data']:
        if not any(l['attributes']['locale'].startswith(x) for x in locs):continue
        sets=req('GET',f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets",params={'limit':50})['data']
        for x in sets:print('set',x['attributes']['screenshotDisplayType'],x['id'])
        st=next((x for x in sets if x['attributes']['screenshotDisplayType']=='APP_IPHONE_67'),None)
        if not st:st=req('POST','/v1/appScreenshotSets',json={'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':'APP_IPHONE_67'},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':l['id']}}}}})['data']
        SID=st['id']
        for o in req('GET',f'/v1/appScreenshotSets/{SID}/appScreenshots',params={'limit':50})['data']:req('DELETE','/v1/appScreenshots/'+o['id'])
        ids=[]
        for f in fs:
            b=open(f,'rb').read()
            d=req('POST','/v1/appScreenshots',json={'data':{'type':'appScreenshots','attributes':{'fileName':os.path.basename(f),'fileSize':len(b)},'relationships':{'appScreenshotSet':{'data':{'type':'appScreenshotSets','id':SID}}}}})['data']
            for op in d['attributes']['uploadOperations']:
                h={x['name']:x['value'] for x in op.get('requestHeaders',[])}
                r=requests.request(op['method'],op['url'],headers=h,data=b[op['offset']:op['offset']+op['length']]);r.raise_for_status()
            req('PATCH','/v1/appScreenshots/'+d['id'],json={'data':{'type':'appScreenshots','id':d['id'],'attributes':{'uploaded':True,'sourceFileChecksum':hashlib.md5(b).hexdigest()}}})
            ids.append(d['id']);print('shot',os.path.basename(f),d['id'],flush=True)
        for i in range(30):
            sts=[req('GET','/v1/appScreenshots/'+x)['data']['attributes'].get('assetDeliveryState',{}).get('state') for x in ids]
            print('states',sts,flush=True)
            if all(x=='COMPLETE' for x in sts):break
            if any(x=='FAILED' for x in sts):print('shot FAILED');break
            time.sleep(10)
        req('PATCH',f'/v1/appScreenshotSets/{SID}/relationships/appScreenshots',json={'data':[{'type':'appScreenshots','id':x} for x in ids]});print('order set')
        # eski boyutlardaki iPhone görselleri kalırsa bazı cihazlarda eskiler görünür: onları temizle
        for x in sets:
            t=x['attributes']['screenshotDisplayType']
            if x['id']!=SID and t.startswith('APP_IPHONE'):
                for o in req('GET',f"/v1/appScreenshotSets/{x['id']}/appScreenshots",params={'limit':50})['data']:req('DELETE','/v1/appScreenshots/'+o['id'])
                print('cleared',t)
try:shots(VID)
except Exception as e:print('shots error (gönderim devam ediyor):',e)
try:
    if os.environ.get('SHOTS_EN_DIR'):shots(VID,os.environ['SHOTS_EN_DIR'],('en-US','en-GB'))
except Exception as e:print('en shots error (gönderim devam ediyor):',e)
# submission
subs=req('GET','/v1/reviewSubmissions',params={'filter[app]':AID,'filter[platform]':'IOS','filter[state]':'READY_FOR_REVIEW,UNRESOLVED_ISSUES'})['data']
sid=subs[0]['id'] if subs else req('POST','/v1/reviewSubmissions',json={'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
print('submission',sid)
items=req('GET',f'/v1/reviewSubmissions/{sid}/items')['data']
if not items:
    req('POST','/v1/reviewSubmissionItems',json={'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':sid}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}});print('item added')
r=req('PATCH','/v1/reviewSubmissions/'+sid,json={'data':{'type':'reviewSubmissions','id':sid,'attributes':{'submitted':True}}})
print('SUBMITTED',r['data']['attributes'].get('state'))
