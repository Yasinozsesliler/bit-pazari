"""App Store Connect API yardımcısı (GitHub Actions'ta çalışır).
MODE dosyası: kesif (yalnız okur) | olustur | gonder"""
import os, sys, time, json, hashlib, jwt, requests
B='https://api.appstoreconnect.apple.com'
KEY=open(os.environ['KEYFILE']).read(); KID=os.environ['ASC_KEY_ID']; ISS=os.environ['ASC_ISSUER_ID']
BUNDLE='com.ozsstudio.bitpazari'
def tok():
    n=int(time.time());return jwt.encode({'iss':ISS,'iat':n,'exp':n+1100,'aud':'appstoreconnect-v1'},KEY,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
def req(m,path,body=None,ok=(200,201,204),params=None):
    r=requests.request(m,path if path.startswith('http') else B+path,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},json=body,params=params,timeout=60)
    if r.status_code not in ok:
        print('!!',m,path,r.status_code,r.text[:1500]);raise SystemExit(1)
    return r.json() if r.text else {}
def get(path,**p): return req('GET',path,params=p or None)
def allp(path,**p):
    out=[];j=get(path,**p)
    while True:
        out+=j.get('data',[]);nx=j.get('links',{}).get('next')
        if not nx:return out
        j=req('GET',nx)
app=get('/v1/apps',**{'filter[bundleId]':BUNDLE})['data'][0];AID=app['id']
print('APP',AID,app['attributes']['name'],'primaryLocale',app['attributes'].get('primaryLocale'))
MODE=open(os.path.join(os.path.dirname(__file__),'MODE')).read().strip()
print('MODE',MODE)
def iaps(): return allp(f'/v1/apps/{AID}/inAppPurchasesV2',limit=200)
if MODE=='kesif':
    for i in iaps():
        a=i['attributes'];print('IAP',i['id'],a['productId'],a['inAppPurchaseType'],a['state'],'|',a['name'])
        for l in allp(f"/v2/inAppPurchases/{i['id']}/inAppPurchaseLocalizations"):
            print('   loc',l['attributes'].get('locale'),'|',l['attributes'].get('name'),'|',l['attributes'].get('description'))
        try:
            ps=get(f"/v2/inAppPurchases/{i['id']}/iapPriceSchedule",**{'include':'manualPrices,baseTerritory'})
            for inc in ps.get('included',[]): print('   price-inc',inc['type'],inc['id'],json.dumps(inc.get('attributes'))[:120])
        except SystemExit: pass
        try:
            av=get(f"/v2/inAppPurchases/{i['id']}/inAppPurchaseAvailability")
            print('   avail',json.dumps(av['data']['attributes']))
        except SystemExit: pass
    for v in allp(f'/v1/apps/{AID}/appStoreVersions',limit=10):
        a=v['attributes'];print('VER',v['id'],a['versionString'],a['appStoreState'],a.get('appVersionState'))
    for ai in allp(f'/v1/apps/{AID}/appInfos'):
        print('APPINFO',ai['id'],ai['attributes'].get('appStoreState'),ai['attributes'].get('state'))
        for l in allp(f"/v1/appInfos/{ai['id']}/appInfoLocalizations"): print('   ailoc',l['attributes']['locale'],'|',l['attributes'].get('name'),'|',l['attributes'].get('subtitle'))
    for b in allp('/v1/builds',**{'filter[app]':AID,'sort':'-uploadedDate','limit':5,'include':'preReleaseVersion'}):
        a=b['attributes'];print('BUILD',b['id'],a['version'],a['processingState'],a.get('usesNonExemptEncryption'),a.get('uploadedDate'))
    r=get(f'/v1/apps/{AID}/reviewSubmissions',**{'filter[platform]':'IOS','limit':5})
    for s in r.get('data',[]): print('REVSUB',s['id'],s['attributes'])

P=json.load(open(os.path.join(os.path.dirname(__file__),'plan.json'),encoding='utf-8'))
def iap_state(iid): return get(f'/v2/inAppPurchases/{iid}')['data']['attributes']['state']
if MODE in('olustur','hepsi'):
    ex={i['attributes']['productId']:i for i in iaps()}
    kese=ex['com.ozsstudio.bitpazari.kese']['id']
    av=get(f'/v2/inAppPurchases/{kese}/inAppPurchaseAvailability')['data']
    terr=[{'type':'territories','id':t['id']} for t in allp(f"/v1/inAppPurchaseAvailabilities/{av['id']}/availableTerritories",limit=200)]
    print('territories',len(terr))
    for x in P['iap']:
        if x['pid'] in ex: iid=ex[x['pid']]['id'];print('var',x['pid'],iid)
        else:
            iid=req('POST','/v2/inAppPurchases',{'data':{'type':'inAppPurchases','attributes':{'name':x['ref'],'productId':x['pid'],'inAppPurchaseType':'CONSUMABLE','reviewNote':x['note'],'familySharable':False},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
            print('olusturuldu',x['pid'],iid)
        have={l['attributes']['locale'] for l in allp(f'/v2/inAppPurchases/{iid}/inAppPurchaseLocalizations')}
        for loc,(n,d) in x['loc'].items():
            if loc in have: continue
            req('POST','/v1/inAppPurchaseLocalizations',{'data':{'type':'inAppPurchaseLocalizations','attributes':{'locale':loc,'name':n,'description':d},'relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}}}}});print('  loc',loc)
        # fiyat
        has_price=False
        try:
            ps=req('GET',f'/v2/inAppPurchases/{iid}/iapPriceSchedule',params={'include':'manualPrices'},ok=(200,404))
            has_price=any(i['type']=='inAppPurchasePrices' for i in ps.get('included',[]))
        except SystemExit: pass
        if not has_price:
            pts=allp(f'/v2/inAppPurchases/{iid}/pricePoints',**{'filter[territory]':'TUR','limit':200})
            pp=[p for p in pts if p['attributes']['customerPrice']==x['price']]
            if not pp: print('!! fiyat noktasi yok',x['price'],[p['attributes']['customerPrice'] for p in pts][:80]);raise SystemExit(1)
            req('POST','/v1/inAppPurchasePriceSchedules',{'data':{'type':'inAppPurchasePriceSchedules','relationships':{'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},'baseTerritory':{'data':{'type':'territories','id':'TUR'}},'manualPrices':{'data':[{'type':'inAppPurchasePrices','id':'${p0}'}]}}},
               'included':[{'type':'inAppPurchasePrices','id':'${p0}','attributes':{'startDate':None},'relationships':{'inAppPurchasePricePoint':{'data':{'type':'inAppPurchasePricePoints','id':pp[0]['id']}}}}]})
            print('  fiyat',x['price'])
        # bulunabilirlik
        a=req('GET',f'/v2/inAppPurchases/{iid}/inAppPurchaseAvailability',ok=(200,404))
        if not a.get('data'):
            req('POST','/v1/inAppPurchaseAvailabilities',{'data':{'type':'inAppPurchaseAvailabilities','attributes':{'availableInNewTerritories':True},'relationships':{'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},'availableTerritories':{'data':terr}}}});print('  ulkeler',len(terr))
        # inceleme görseli
        s=req('GET',f'/v2/inAppPurchases/{iid}/appStoreReviewScreenshot',ok=(200,404))
        if not s.get('data'):
            fp=os.path.join(os.path.dirname(__file__),x['shot']);data=open(fp,'rb').read()
            r=req('POST','/v1/inAppPurchaseAppStoreReviewScreenshots',{'data':{'type':'inAppPurchaseAppStoreReviewScreenshots','attributes':{'fileName':x['shot'],'fileSize':len(data)},'relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}}}}})['data']
            for op in r['attributes']['uploadOperations']:
                h={k['name']:k['value'] for k in op.get('requestHeaders',[])}
                rr=requests.request(op['method'],op['url'],headers=h,data=data[op['offset']:op['offset']+op['length']],timeout=120);print('  upload',rr.status_code)
            req('PATCH',f"/v1/inAppPurchaseAppStoreReviewScreenshots/{r['id']}",{'data':{'type':'inAppPurchaseAppStoreReviewScreenshots','id':r['id'],'attributes':{'uploaded':True,'sourceFileChecksum':hashlib.md5(data).hexdigest()}}});print('  gorsel')
        print('  durum',iap_state(iid))
    # ---- 1.9.0 sürümü ----
    vs={v['attributes']['versionString']:v for v in allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})}
    if P['version'] in vs: VID=vs[P['version']]['id']
    else:
        VID=req('POST','/v1/appStoreVersions',{'data':{'type':'appStoreVersions','attributes':{'platform':'IOS','versionString':P['version'],'releaseType':'AFTER_APPROVAL'},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
    print('VERSION',VID)
    locs={l['attributes']['locale']:l for l in allp(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')}
    print('version locales',list(locs))
    tr=locs.get('tr')['attributes']
    if 'de-DE' not in locs:
        d=P['de'];r=req('POST','/v1/appStoreVersionLocalizations',{'data':{'type':'appStoreVersionLocalizations','attributes':{'locale':'de-DE','description':d['description'],'keywords':d['keywords'],'promotionalText':d['promo'],'supportUrl':tr.get('supportUrl'),'marketingUrl':tr.get('marketingUrl')},'relationships':{'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
        locs['de-DE']=r['data'];print('de-DE surum metni eklendi')
    for loc,txt in P['whatsNew'].items():
        if loc in locs: req('PATCH',f"/v1/appStoreVersionLocalizations/{locs[loc]['id']}",{'data':{'type':'appStoreVersionLocalizations','id':locs[loc]['id'],'attributes':{'whatsNew':txt}}});print('whatsNew',loc)
    # app info (ad, alt başlık) de-DE
    ai=[a for a in allp(f'/v1/apps/{AID}/appInfos') if a['attributes'].get('state')!='READY_FOR_DISTRIBUTION' and a['attributes'].get('appStoreState')!='READY_FOR_SALE']
    if ai:
        al={l['attributes']['locale']:l for l in allp(f"/v1/appInfos/{ai[0]['id']}/appInfoLocalizations")}
        if 'de-DE' not in al:
            t=al['tr']['attributes'];req('POST','/v1/appInfoLocalizations',{'data':{'type':'appInfoLocalizations','attributes':{'locale':'de-DE','name':P['de']['name'],'subtitle':P['de']['subtitle'],'privacyPolicyUrl':t.get('privacyPolicyUrl')},'relationships':{'appInfo':{'data':{'type':'appInfos','id':ai[0]['id']}}}}});print('de-DE ad/alt baslik eklendi')
    else: print('!! duzenlenebilir appInfo yok')
    # derleme
    b=allp('/v1/builds',**{'filter[app]':AID,'filter[version]':P['build'],'filter[preReleaseVersion.version]':P['version']})
    if not b: print('!! derleme yok');raise SystemExit(1)
    req('PATCH',f'/v1/appStoreVersions/{VID}/relationships/build',{'data':{'type':'builds','id':b[0]['id']}});print('build bagli',b[0]['attributes']['version'])
    print('SURUM DURUMU',get(f'/v1/appStoreVersions/{VID}')['data']['attributes']['appStoreState'])
if MODE in('durum','gonder'):
    ex={i['attributes']['productId']:i for i in iaps()}
    for x in P['iap']:
        iid=ex[x['pid']]['id'];a=ex[x['pid']]['attributes']
        s=req('GET',f'/v2/inAppPurchases/{iid}/appStoreReviewScreenshot',ok=(200,404)).get('data') or {}
        print('IAP',x['pid'],a['state'],'| gorsel',(s.get('attributes') or {}).get('assetDeliveryState'))
    for ai in allp(f'/v1/apps/{AID}/appInfos'):
        print('APPINFO',ai['id'],ai['attributes'].get('state'),[l['attributes']['locale'] for l in allp(f"/v1/appInfos/{ai['id']}/appInfoLocalizations")])
if MODE=='gonder':
    ai=[a for a in allp(f'/v1/apps/{AID}/appInfos') if a['attributes'].get('state')=='PREPARE_FOR_SUBMISSION'][0]
    al={l['attributes']['locale']:l for l in allp(f"/v1/appInfos/{ai['id']}/appInfoLocalizations")}
    t=al['tr']['attributes'];d=al['de-DE']
    print('de-DE once',d['attributes'].get('name'),'|',d['attributes'].get('subtitle'))
    req('PATCH',f"/v1/appInfoLocalizations/{d['id']}",{'data':{'type':'appInfoLocalizations','id':d['id'],'attributes':{'name':P['de']['name'],'subtitle':P['de']['subtitle'],'privacyPolicyUrl':t.get('privacyPolicyUrl')}}});print('de-DE ad/alt baslik yazildi')
    for x in P['iap']:
        i=ex[x['pid']]
        if i['attributes']['state']=='READY_TO_SUBMIT':
            req('POST','/v1/inAppPurchaseSubmissions',{'data':{'type':'inAppPurchaseSubmissions','relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':i['id']}}}}});print('IAP gonderildi',x['pid'])
    vs={v['attributes']['versionString']:v for v in allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})}
    VID=vs[P['version']]['id']
    open_=[s for s in get(f'/v1/apps/{AID}/reviewSubmissions',**{'filter[platform]':'IOS','filter[state]':'READY_FOR_REVIEW,UNRESOLVED_ISSUES','limit':5}).get('data',[])]
    RS=open_[0]['id'] if open_ else req('POST','/v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
    items=get(f'/v1/reviewSubmissions/{RS}/items').get('data',[])
    if not items: req('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':RS}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
    r=req('PATCH',f'/v1/reviewSubmissions/{RS}',{'data':{'type':'reviewSubmissions','id':RS,'attributes':{'submitted':True}}})
    print('INCELEMEYE GONDERILDI',r['data']['attributes'])
    print('SURUM',get(f'/v1/appStoreVersions/{VID}')['data']['attributes']['appStoreState'])
    for i in iaps():
        if i['attributes']['productId'] in [x['pid'] for x in P['iap']]: print('IAP',i['attributes']['productId'],i['attributes']['state'])

if MODE=='v113geri':
    import time
    subs=get(f'/v1/apps/{AID}/reviewSubmissions',**{'filter[platform]':'IOS','filter[state]':'WAITING_FOR_REVIEW,IN_REVIEW','limit':5}).get('data',[])
    for sb in subs:
        print('IPTAL',sb['id'],sb['attributes']['state']);req('PATCH',f"/v1/reviewSubmissions/{sb['id']}",{'data':{'type':'reviewSubmissions','id':sb['id'],'attributes':{'canceled':True}}})
    vs0=allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})
    v=[x for x in vs0 if x['attributes']['versionString']=='1.12.0']
    if v:
        VID0=v[0]['id']
        for i in range(30):
            st=get(f'/v1/appStoreVersions/{VID0}')['data']['attributes']['appStoreState'];print('durum',st)
            if st in('PREPARE_FOR_SUBMISSION','DEVELOPER_REJECTED','REJECTED','METADATA_REJECTED'):break
            time.sleep(20)
        req('PATCH',f'/v1/appStoreVersions/{VID0}',{'data':{'type':'appStoreVersions','id':VID0,'attributes':{'versionString':'1.13.0'}}});print('SURUM 1.12.0 -> 1.13.0')
    for i in range(20):
        op=get(f'/v1/apps/{AID}/reviewSubmissions',**{'filter[platform]':'IOS','filter[state]':'CANCELING','limit':5}).get('data',[])
        if not op:break
        print('iptal suruyor');time.sleep(15)
    MODE='v113gonder'
OTO=False
if MODE=='gizlilik':
    ai=allp(f'/v1/apps/{AID}/appInfos')
    for a in ai:
        for l in allp(f"/v1/appInfos/{a['id']}/appInfoLocalizations"): print('GIZLILIK',l['attributes']['locale'],l['attributes'].get('privacyPolicyUrl'))
    raise SystemExit(0)
if MODE=='oto115':
    vs0={v['attributes']['versionString']:v['attributes']['appStoreState'] for v in allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})}
    print('OTO 1.14:',vs0.get('1.14.0'),'| 1.15:',vs0.get('1.15.0'))
    if vs0.get('1.15.0') in('WAITING_FOR_REVIEW','IN_REVIEW','PENDING_DEVELOPER_RELEASE','READY_FOR_SALE'): raise SystemExit('1.15 zaten gonderilmis')
    if vs0.get('1.14.0')!='READY_FOR_SALE': raise SystemExit('BEKLE: 1.14 henuz yayinda degil')
    OTO=True;MODE='v115'
if MODE in('v191','v191gonder','v110','v110gonder','v111','v111gonder','v112','v112gonder','v113','v113gonder','v114','v114gonder','v115','v115gonder','v116','v116gonder'):
    Q=P[MODE[:4]]
    vs=allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':200})
    print('TUM SURUMLER',[(v['attributes']['versionString'],v['attributes']['appStoreState']) for v in vs][:8])
    live=[v for v in vs if v['attributes']['appStoreState']=='READY_FOR_SALE']
    if live and MODE in('v191','v110','v111','v112','v113','v114','v115','v116') and Q.get('promoLive'):
        for l in allp(f"/v1/appStoreVersions/{live[0]['id']}/appStoreVersionLocalizations"):
            loc=l['attributes']['locale']
            if loc in Q['promoLive'] and not l['attributes'].get('promotionalText'):
                req('PATCH',f"/v1/appStoreVersionLocalizations/{l['id']}",{'data':{'type':'appStoreVersionLocalizations','id':l['id'],'attributes':{'promotionalText':Q['promoLive'][loc]}}});print('YAYINDAKI tanitim metni',loc)
    vv={v['attributes']['versionString']:v for v in vs}
    if Q['version'] in vv: VID=vv[Q['version']]['id']
    else:
        VID=req('POST','/v1/appStoreVersions',{'data':{'type':'appStoreVersions','attributes':{'platform':'IOS','versionString':Q['version'],'releaseType':'AFTER_APPROVAL'},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id'];print('SURUM olusturuldu',Q['version'])
    print('VERSION',VID,get(f'/v1/appStoreVersions/{VID}')['data']['attributes']['appStoreState'])
    locs={l['attributes']['locale']:l for l in allp(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')}
    print('version locales',list(locs))
    if MODE in('v191','v110','v111','v112','v113','v113gonder','v114','v114gonder','v115','v115gonder','v116','v116gonder'):
        for nl in Q.get('newLocs',[]):
            if nl in locs: continue
            us=locs['en-US']['attributes']
            r=req('POST','/v1/appStoreVersionLocalizations',{'data':{'type':'appStoreVersionLocalizations','attributes':{'locale':nl,'description':Q['descFull'][nl],'supportUrl':us.get('supportUrl'),'marketingUrl':us.get('marketingUrl')},'relationships':{'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
            locs[nl]=r['data'];print('YENI DIL surum sayfasi',nl)
        if 'en-GB' not in locs:
            us=locs['en-US']['attributes']
            r=req('POST','/v1/appStoreVersionLocalizations',{'data':{'type':'appStoreVersionLocalizations','attributes':{'locale':'en-GB','description':us['description'],'supportUrl':us.get('supportUrl'),'marketingUrl':us.get('marketingUrl')},'relationships':{'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
            locs['en-GB']=r['data'];print('en-GB surum sayfasi eklendi')
        for loc,l in locs.items():
            a=dict(l['attributes']);att={}
            if loc in Q['whatsNew']: att['whatsNew']=Q['whatsNew'][loc]
            if loc in Q['keywords']: att['keywords']=Q['keywords'][loc]
            if loc in Q['promo']: att['promotionalText']=Q['promo'][loc]
            d=a.get('description') or ''
            for o,n in Q.get('desc',[]): d=d.replace(o,n)
            ap=Q.get('descAppend',{}).get(loc)
            if ap and ap.split('\n')[0] not in d: d=d.rstrip()+'\n\n'+ap
            if loc in Q.get('descFull',{}): d=Q['descFull'][loc]
            if d and d!=a.get('description'): att['description']=d;print('  aciklama guncellendi',loc)
            if att: req('PATCH',f"/v1/appStoreVersionLocalizations/{l['id']}",{'data':{'type':'appStoreVersionLocalizations','id':l['id'],'attributes':att}});print('surum metni',loc,list(att))
        ai=[a for a in allp(f'/v1/apps/{AID}/appInfos') if a['attributes'].get('state')!='READY_FOR_DISTRIBUTION']
        if ai and Q['info']:
            al={l['attributes']['locale']:l for l in allp(f"/v1/appInfos/{ai[0]['id']}/appInfoLocalizations")}
            pp=al['tr']['attributes'].get('privacyPolicyUrl')
            for loc,(n,st) in Q['info'].items():
                if loc in al: req('PATCH',f"/v1/appInfoLocalizations/{al[loc]['id']}",{'data':{'type':'appInfoLocalizations','id':al[loc]['id'],'attributes':{'name':n,'subtitle':st}}});print('ad/alt baslik',loc)
                else: req('POST','/v1/appInfoLocalizations',{'data':{'type':'appInfoLocalizations','attributes':{'locale':loc,'name':n,'subtitle':st,'privacyPolicyUrl':pp},'relationships':{'appInfo':{'data':{'type':'appInfos','id':ai[0]['id']}}}}});print('ad/alt baslik EKLENDI',loc)
        elif Q['info']: print('!! duzenlenebilir appInfo yok')
    bs=allp('/v1/builds',**{'filter[app]':AID,'filter[preReleaseVersion.version]':Q['version'],'sort':'-uploadedDate','limit':10})
    for b in bs: print('BUILD',b['attributes']['version'],b['attributes']['processingState'],b['attributes'].get('uploadedDate'))
    ok=[b for b in bs if b['attributes']['processingState']=='VALID']
    if ok:
        b=max(ok,key=lambda b:int(b['attributes']['version']))
        if b['attributes'].get('usesNonExemptEncryption') is None:
            req('PATCH',f"/v1/builds/{b['id']}",{'data':{'type':'builds','id':b['id'],'attributes':{'usesNonExemptEncryption':False}}})
        req('PATCH',f'/v1/appStoreVersions/{VID}/relationships/build',{'data':{'type':'builds','id':b['id']}});print('BUILD BAGLANDI',b['attributes']['version'])
    else: print('henuz islenmis derleme yok')
    if MODE.endswith('gonder'):
        if not ok: raise SystemExit('derleme yok, gonderilmedi')
        open_=get(f'/v1/apps/{AID}/reviewSubmissions',**{'filter[platform]':'IOS','filter[state]':'READY_FOR_REVIEW,UNRESOLVED_ISSUES','limit':5}).get('data',[])
        RS=open_[0]['id'] if open_ else req('POST','/v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
        if MODE=='v116gonder':
            ex={i['attributes']['productId']:i for i in iaps()}
            for x in P['u116']['iap']:
                i=ex.get(x['pid'])
                if i and i['attributes']['state']=='READY_TO_SUBMIT':
                    req('POST','/v1/inAppPurchaseSubmissions',{'data':{'type':'inAppPurchaseSubmissions','relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':i['id']}}}}},ok=(200,201,409));print('IAP gonderildi',x['k'])
            for g in allp(f'/v1/apps/{AID}/subscriptionGroups'):
                for sb in allp(f"/v1/subscriptionGroups/{g['id']}/subscriptions"):
                    if sb['attributes'].get('state')=='READY_TO_SUBMIT':
                        req('POST','/v1/subscriptionSubmissions',{'data':{'type':'subscriptionSubmissions','relationships':{'subscription':{'data':{'type':'subscriptions','id':sb['id']}}}}},ok=(200,201,409));print('abonelik gonderildi',sb['attributes']['productId'])
        items=get(f'/v1/reviewSubmissions/{RS}/items').get('data',[])
        if not items:
            req('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':RS}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
        if MODE=='v116gonder':
            for e in allp(f'/v1/apps/{AID}/appEvents'):
                if e['attributes'].get('eventState')=='READY_FOR_REVIEW' or e['attributes'].get('eventState')=='DRAFT':
                    req('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':RS}},'appEvent':{'data':{'type':'appEvents','id':e['id']}}}}},ok=(200,201,409));print('etkinlik eklendi',e['attributes']['referenceName'])
        r=req('PATCH',f'/v1/reviewSubmissions/{RS}',{'data':{'type':'reviewSubmissions','id':RS,'attributes':{'submitted':True}}})
        print('INCELEMEYE GONDERILDI',r['data']['attributes'])
    print('SURUM DURUMU',get(f'/v1/appStoreVersions/{VID}')['data']['attributes']['appStoreState'])

if OTO: MODE='shots115'
if MODE in('shots191','shots110','shots114','shots115'):
    SV={'shots191':'1.9.1','shots110':'1.10.0','shots114':'1.14.0','shots115':'1.15.0'}[MODE]
    import glob
    vs=allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})
    VID=[v for v in vs if v['attributes']['versionString']==SV][0]['id']
    D=os.path.join(os.path.dirname(__file__),MODE)
    for l in allp(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations'):
        loc=l['attributes']['locale'];L={'tr':'tr','en-US':'en','en-GB':'en','de-DE':'de','es-MX':'es','es-ES':'es','pt-BR':'pt'}.get(loc)
        if not L: continue
        if MODE=='shots115' and L not in('es','pt'): continue
        sets={ss['attributes']['screenshotDisplayType']:ss for ss in allp(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets")}
        if MODE in('shots110','shots114','shots115') and 'APP_IPHONE_61' in sets:
            for sc in allp(f"/v1/appScreenshotSets/{sets['APP_IPHONE_61']['id']}/appScreenshots"): req('DELETE',f"/v1/appScreenshots/{sc['id']}")
            print('eski 6.1 gorseller silindi',loc)
        if 'APP_IPHONE_67' in sets:
            SID=sets['APP_IPHONE_67']['id']
            for sc in allp(f'/v1/appScreenshotSets/{SID}/appScreenshots'): req('DELETE',f"/v1/appScreenshots/{sc['id']}")
        else:
            SID=req('POST','/v1/appScreenshotSets',{'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':'APP_IPHONE_67'},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':l['id']}}}}})['data']['id']
        for fp in sorted(glob.glob(f'{D}/{L}-*.jpg')):
            data=open(fp,'rb').read();fn=os.path.basename(fp)
            r=req('POST','/v1/appScreenshots',{'data':{'type':'appScreenshots','attributes':{'fileName':fn,'fileSize':len(data)},'relationships':{'appScreenshotSet':{'data':{'type':'appScreenshotSets','id':SID}}}}})['data']
            for op in r['attributes']['uploadOperations']:
                h={k['name']:k['value'] for k in op.get('requestHeaders',[])}
                requests.request(op['method'],op['url'],headers=h,data=data[op['offset']:op['offset']+op['length']],timeout=120)
            req('PATCH',f"/v1/appScreenshots/{r['id']}",{'data':{'type':'appScreenshots','id':r['id'],'attributes':{'uploaded':True,'sourceFileChecksum':hashlib.md5(data).hexdigest()}}})
        time.sleep(20)
        st=[sc['attributes'].get('assetDeliveryState',{}).get('state') for sc in allp(f'/v1/appScreenshotSets/{SID}/appScreenshots')]
        print('GORSEL',loc,len(st),st)
    for l in allp(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations'):
        for ss in allp(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets"):
            print('SHOTSET',l['attributes']['locale'],ss['attributes']['screenshotDisplayType'],len(allp(f"/v1/appScreenshotSets/{ss['id']}/appScreenshots")))

if MODE=='shots111':
    import glob
    vs=allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})
    VID=[v for v in vs if v['attributes']['versionString']=='1.11.0'][0]['id']
    D=os.path.join(os.path.dirname(__file__),'shots111')
    for l in allp(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations'):
        loc=l['attributes']['locale'];L={'tr':'tr','en-US':'en','en-GB':'en','de-DE':'de'}.get(loc)
        if not L: continue
        sets={ss['attributes']['screenshotDisplayType']:ss for ss in allp(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets")}
        if 'APP_IPHONE_67' not in sets: print('!! set yok',loc);continue
        SID=sets['APP_IPHONE_67']['id'];old=allp(f'/v1/appScreenshotSets/{SID}/appScreenshots')
        old=[sc for sc in old if not sc['attributes'].get('fileName','').startswith(L+'-a') and not sc['attributes'].get('fileName','').startswith(L+'-b')]
        keep=old[:8];[req('DELETE',f"/v1/appScreenshots/{sc['id']}") for sc in old[8:]]
        new=[]
        for fp in sorted(glob.glob(f'{D}/{L}-*.jpg')):
            data=open(fp,'rb').read();fn=os.path.basename(fp)
            r=req('POST','/v1/appScreenshots',{'data':{'type':'appScreenshots','attributes':{'fileName':fn,'fileSize':len(data)},'relationships':{'appScreenshotSet':{'data':{'type':'appScreenshotSets','id':SID}}}}})['data']
            for op in r['attributes']['uploadOperations']:
                h={k['name']:k['value'] for k in op.get('requestHeaders',[])}
                requests.request(op['method'],op['url'],headers=h,data=data[op['offset']:op['offset']+op['length']],timeout=120)
            req('PATCH',f"/v1/appScreenshots/{r['id']}",{'data':{'type':'appScreenshots','id':r['id'],'attributes':{'uploaded':True,'sourceFileChecksum':hashlib.md5(data).hexdigest()}}});new.append(r['id'])
        time.sleep(15)
        order=[x for x in new]+[sc['id'] for sc in keep]
        req('PATCH',f'/v1/appScreenshotSets/{SID}/relationships/appScreenshots',{'data':[{'type':'appScreenshots','id':i} for i in order]})
        st=[(sc['attributes'].get('fileName'),sc['attributes'].get('assetDeliveryState',{}).get('state')) for sc in allp(f'/v1/appScreenshotSets/{SID}/appScreenshots')]
        print('GORSEL',loc,len(st),st[:3])

if MODE=='aso':
    for v in allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':3}):
        a=v['attributes'];print('VER',a['versionString'],a['appStoreState'])
        for l in allp(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations"):
            la=l['attributes'];print('  VLOC',la['locale'],'| KW:',la.get('keywords'),'| PROMO:',(la.get('promotionalText') or '')[:170])
            print('  DESC',la['locale'],(la.get('description') or '').replace('\n',' / ')[:600])
        break
    for ai in allp(f'/v1/apps/{AID}/appInfos'):
        print('APPINFO',ai['attributes'].get('state'))
        for l in allp(f"/v1/appInfos/{ai['id']}/appInfoLocalizations"): print('  AILOC',l['attributes']['locale'],'|',l['attributes'].get('name'),'|',l['attributes'].get('subtitle'))
        try:
            pc=get(f"/v1/appInfos/{ai['id']}/primaryCategory"); print('  CAT',pc['data']['id'] if pc.get('data') else None)
            sc=get(f"/v1/appInfos/{ai['id']}/secondaryCategory"); print('  CAT2',sc['data']['id'] if sc.get('data') else None)
        except SystemExit: pass
    try:
        r=get(f'/v1/apps/{AID}/customerReviews',**{'limit':50,'sort':'-createdDate'})
        print('REVIEWS',len(r.get('data',[])),[ (x['attributes']['rating'],x['attributes'].get('territory')) for x in r.get('data',[])][:50])
    except SystemExit: pass
    try:
        r=get(f'/v1/apps/{AID}/appStoreVersionExperimentsV2',limit=5); print('PPO',len(r.get('data',[])))
    except SystemExit: pass
    try:
        r=get(f'/v1/apps/{AID}/appCustomProductPages',limit=10); print('CPP',[x['attributes'].get('name') for x in r.get('data',[])])
    except SystemExit: pass
    vs=allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':1})
    vl=allp(f"/v1/appStoreVersions/{vs[0]['id']}/appStoreVersionLocalizations")
    for l in vl:
        for ss in allp(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets"):
            print('SHOTSET',l['attributes']['locale'],ss['attributes']['screenshotDisplayType'],len(allp(f"/v1/appScreenshotSets/{ss['id']}/appScreenshots")))
        for ps in allp(f"/v1/appStoreVersionLocalizations/{l['id']}/appPreviewSets"):
            print('PREVIEWSET',l['attributes']['locale'],ps['attributes']['previewType'])

if OTO:
    vs=allp(f'/v1/apps/{AID}/appStoreVersions',**{'filter[platform]':'IOS','limit':20})
    VID=[v for v in vs if v['attributes']['versionString']=='1.15.0'][0]['id']
    b=get(f'/v1/appStoreVersions/{VID}/build').get('data')
    if not b: raise SystemExit('derleme bagli degil, gonderilmedi')
    open_=get(f'/v1/apps/{AID}/reviewSubmissions',**{'filter[platform]':'IOS','filter[state]':'READY_FOR_REVIEW,UNRESOLVED_ISSUES','limit':5}).get('data',[])
    RS=open_[0]['id'] if open_ else req('POST','/v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
    if not get(f'/v1/reviewSubmissions/{RS}/items').get('data'):
        req('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':RS}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
    r=req('PATCH',f'/v1/reviewSubmissions/{RS}',{'data':{'type':'reviewSubmissions','id':RS,'attributes':{'submitted':True}}})
    print('1.15 INCELEMEYE GONDERILDI',r['data']['attributes'].get('state'))
    print('SURUM DURUMU',get(f'/v1/appStoreVersions/{VID}')['data']['attributes']['appStoreState'])

def upload_asset(create_path,typ,rel,fp,extra_attr=None,cks=True):
    data=open(os.path.join(os.path.dirname(__file__),fp),'rb').read();attr={'fileName':fp,'fileSize':len(data)};attr.update(extra_attr or {})
    r=req('POST',create_path,{'data':{'type':typ,'attributes':attr,'relationships':rel}})['data']
    for op in r['attributes']['uploadOperations']:
        h={k['name']:k['value'] for k in op.get('requestHeaders',[])}
        requests.request(op['method'],op['url'],headers=h,data=data[op['offset']:op['offset']+op['length']],timeout=120)
    at={'uploaded':True}
    if cks: at['sourceFileChecksum']=hashlib.md5(data).hexdigest()
    req('PATCH',f"{create_path}/{r['id']}",{'data':{'type':typ,'id':r['id'],'attributes':at}})
    return r['id']
if MODE=='urun116':
    U=P['u116'];ex={i['attributes']['productId']:i for i in iaps()};fails=[]
    kese=ex['com.ozsstudio.bitpazari.kese']['id']
    av=get(f'/v2/inAppPurchases/{kese}/inAppPurchaseAvailability')['data']
    terr=[{'type':'territories','id':t['id']} for t in allp(f"/v1/inAppPurchaseAvailabilities/{av['id']}/availableTerritories",limit=200)]
    print('territories',len(terr))
    def cur_price(pid):
        iid=ex[pid]['id'];ps=get(f'/v2/inAppPurchases/{iid}/iapPriceSchedule')['data']
        mp=get(f"/v1/inAppPurchasePriceSchedules/{ps['id']}/manualPrices",**{'include':'inAppPurchasePricePoint','filter[territory]':'TUR'})
        for inc in mp.get('included',[]):
            if inc['type']=='inAppPurchasePricePoints':return float(inc['attributes']['customerPrice'])
    for x in U['iap']:
        try:
            if x['pid'] in ex: iid=ex[x['pid']]['id'];print('var',x['pid'],ex[x['pid']]['attributes']['state'])
            else:
                iid=req('POST','/v2/inAppPurchases',{'data':{'type':'inAppPurchases','attributes':{'name':x['ref'],'productId':x['pid'],'inAppPurchaseType':x['type'],'reviewNote':x['note'],'familySharable':False},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
                print('olusturuldu',x['pid'])
            have={l['attributes']['locale'] for l in allp(f'/v2/inAppPurchases/{iid}/inAppPurchaseLocalizations')}
            for loc,(n,d) in x['loc'].items():
                if loc in have: continue
                req('POST','/v1/inAppPurchaseLocalizations',{'data':{'type':'inAppPurchaseLocalizations','attributes':{'locale':loc,'name':n,'description':d},'relationships':{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}}}}})
            has_price=False
            ps=req('GET',f'/v2/inAppPurchases/{iid}/iapPriceSchedule',params={'include':'manualPrices'},ok=(200,404))
            has_price=any(i['type']=='inAppPurchasePrices' for i in ps.get('included',[]))
            if not has_price:
                pts=allp(f'/v2/inAppPurchases/{iid}/pricePoints',**{'filter[territory]':'TUR','limit':200})
                if x['price'].startswith('auto40:'):
                    base=cur_price('com.ozsstudio.bitpazari.'+x['price'][7:]);tgt=base*.6
                    cand=sorted([p for p in pts if float(p['attributes']['customerPrice'])<=tgt+.01],key=lambda p:-float(p['attributes']['customerPrice']))
                    pp=cand[:1];print('  taban',base,'hedef',round(tgt,2),'secilen',pp[0]['attributes']['customerPrice'] if pp else None)
                else: pp=[p for p in pts if p['attributes']['customerPrice']==x['price']]
                if not pp: print('!! fiyat noktasi yok',x['price'],sorted({p['attributes']['customerPrice'] for p in pts},key=float)[:120]);raise SystemExit(1)
                req('POST','/v1/inAppPurchasePriceSchedules',{'data':{'type':'inAppPurchasePriceSchedules','relationships':{'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},'baseTerritory':{'data':{'type':'territories','id':'TUR'}},'manualPrices':{'data':[{'type':'inAppPurchasePrices','id':'${p0}'}]}}},
                   'included':[{'type':'inAppPurchasePrices','id':'${p0}','attributes':{'startDate':None},'relationships':{'inAppPurchasePricePoint':{'data':{'type':'inAppPurchasePricePoints','id':pp[0]['id']}}}}]})
                print('  fiyat',pp[0]['attributes']['customerPrice'])
            a=req('GET',f'/v2/inAppPurchases/{iid}/inAppPurchaseAvailability',ok=(200,404))
            if not a.get('data'):
                req('POST','/v1/inAppPurchaseAvailabilities',{'data':{'type':'inAppPurchaseAvailabilities','attributes':{'availableInNewTerritories':True},'relationships':{'inAppPurchase':{'data':{'type':'inAppPurchases','id':iid}},'availableTerritories':{'data':terr}}}})
            s=req('GET',f'/v2/inAppPurchases/{iid}/appStoreReviewScreenshot',ok=(200,404))
            if not s.get('data'): upload_asset('/v1/inAppPurchaseAppStoreReviewScreenshots','inAppPurchaseAppStoreReviewScreenshots',{'inAppPurchaseV2':{'data':{'type':'inAppPurchases','id':iid}}},x['shot'])
            print('  durum',x['k'],iap_state(iid))
        except SystemExit: fails.append(x['pid'])
    # ---- abonelik ----
    try:
        S_=U['sub'];gs=allp(f'/v1/apps/{AID}/subscriptionGroups')
        g=[x for x in gs if x['attributes']['referenceName']==S_['group']]
        GID=g[0]['id'] if g else req('POST','/v1/subscriptionGroups',{'data':{'type':'subscriptionGroups','attributes':{'referenceName':S_['group']},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
        have={l['attributes']['locale'] for l in allp(f'/v1/subscriptionGroups/{GID}/subscriptionGroupLocalizations')}
        for loc,n in S_['groupLoc'].items():
            if loc not in have: req('POST','/v1/subscriptionGroupLocalizations',{'data':{'type':'subscriptionGroupLocalizations','attributes':{'locale':loc,'name':n},'relationships':{'subscriptionGroup':{'data':{'type':'subscriptionGroups','id':GID}}}}})
        subs=allp(f'/v1/subscriptionGroups/{GID}/subscriptions');sb=[x for x in subs if x['attributes']['productId']==S_['pid']]
        SID=sb[0]['id'] if sb else req('POST','/v1/subscriptions',{'data':{'type':'subscriptions','attributes':{'name':S_['ref'],'productId':S_['pid'],'subscriptionPeriod':S_['period'],'familySharable':False,'reviewNote':S_['note'],'groupLevel':1},'relationships':{'group':{'data':{'type':'subscriptionGroups','id':GID}}}}})['data']['id']
        print('abonelik',SID)
        have={l['attributes']['locale'] for l in allp(f'/v1/subscriptions/{SID}/subscriptionLocalizations')}
        for loc,(n,d) in S_['loc'].items():
            if loc not in have: req('POST','/v1/subscriptionLocalizations',{'data':{'type':'subscriptionLocalizations','attributes':{'locale':loc,'name':n,'description':d},'relationships':{'subscription':{'data':{'type':'subscriptions','id':SID}}}}})
        pr=allp(f'/v1/subscriptions/{SID}/prices',limit=200)
        if len(pr)<10:
            pts=allp(f'/v1/subscriptions/{SID}/pricePoints',**{'filter[territory]':'TUR','limit':200});pp=[p for p in pts if p['attributes']['customerPrice']==S_['price']]
            if not pp: print('!! abonelik fiyat noktasi yok',sorted({p['attributes']['customerPrice'] for p in pts},key=float)[:150]);raise SystemExit(1)
            eq=allp(f"/v1/subscriptionPricePoints/{pp[0]['id']}/equalizations",**{'limit':200,'include':'territory'})
            allpp=[(pp[0]['id'],'TUR')]+[(e['id'],e['relationships']['territory']['data']['id']) for e in eq]
            n=0
            for ppid,t in allpp:
                r=req('POST','/v1/subscriptionPrices',{'data':{'type':'subscriptionPrices','attributes':{'startDate':None,'preserveCurrentPrice':False},'relationships':{'subscription':{'data':{'type':'subscriptions','id':SID}},'subscriptionPricePoint':{'data':{'type':'subscriptionPricePoints','id':ppid}},'territory':{'data':{'type':'territories','id':t}}}}},ok=(201,409))
                n+=1
            print('  abonelik fiyatlari',n)
        a=req('GET',f'/v1/subscriptions/{SID}/subscriptionAvailability',ok=(200,404))
        if not a.get('data'): req('POST','/v1/subscriptionAvailabilities',{'data':{'type':'subscriptionAvailabilities','attributes':{'availableInNewTerritories':True},'relationships':{'subscription':{'data':{'type':'subscriptions','id':SID}},'availableTerritories':{'data':terr}}}})
        s=req('GET',f'/v1/subscriptions/{SID}/appStoreReviewScreenshot',ok=(200,404))
        if not s.get('data'): upload_asset('/v1/subscriptionAppStoreReviewScreenshots','subscriptionAppStoreReviewScreenshots',{'subscription':{'data':{'type':'subscriptions','id':SID}}},S_['shot'])
        print('  abonelik durum',get(f'/v1/subscriptions/{SID}')['data']['attributes'].get('state'))
    except SystemExit: fails.append('abonelik')
    # ---- uygulama içi etkinlik ----
    try:
        E_=U['event'];evs=allp(f'/v1/apps/{AID}/appEvents');e=[x for x in evs if x['attributes']['referenceName']==E_['ref']]
        if e: EID=e[0]['id']
        else:
            sch=[{'territories':[t['id'] for t in terr],'publishStart':E_['publish'],'eventStart':E_['start'],'eventEnd':E_['end']}]
            EID=req('POST','/v1/appEvents',{'data':{'type':'appEvents','attributes':{'referenceName':E_['ref'],'badge':E_['badge'],'primaryLocale':'tr','priority':'NORMAL','purpose':'APPROPRIATE_FOR_ALL_USERS','purchaseRequirement':'NO_COST_ASSOCIATED','territorySchedules':sch},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})['data']['id']
        print('etkinlik',EID)
        locs={l['attributes']['locale']:l['id'] for l in allp(f'/v1/appEvents/{EID}/localizations')}
        for loc,(n,sd,ld) in E_['loc'].items():
            if loc not in locs: locs[loc]=req('POST','/v1/appEventLocalizations',{'data':{'type':'appEventLocalizations','attributes':{'locale':loc,'name':n,'shortDescription':sd,'longDescription':ld},'relationships':{'appEvent':{'data':{'type':'appEvents','id':EID}}}}})['data']['id']
        for loc,lid in locs.items():
            got=set()
            for x in allp(f'/v1/appEventLocalizations/{lid}/appEventScreenshots'):
                st=((x['attributes'].get('assetDeliveryState') or {}).get('state'))
                if st in('AWAITING_UPLOAD','FAILED'): req('DELETE',f"/v1/appEventScreenshots/{x['id']}");print('  silindi',loc,st)
                else: got.add(x['attributes'].get('appEventAssetType'))
            for typ,fp in (('EVENT_CARD',E_['card']),('EVENT_DETAILS_PAGE',E_['page'])):
                if typ not in got: upload_asset('/v1/appEventScreenshots','appEventScreenshots',{'appEventLocalization':{'data':{'type':'appEventLocalizations','id':lid}}},fp,{'appEventAssetType':typ},cks=False)
        print('  etkinlik durum',get(f'/v1/appEvents/{EID}')['data']['attributes'].get('eventState'))
    except SystemExit: fails.append('etkinlik')
    print('URUN116 BITTI hatalar:',fails)

if MODE=='durum116':
    U=P['u116'];ex={i['attributes']['productId']:i for i in iaps()}
    for x in U['iap']:
        i=ex.get(x['pid']);print('IAP',x['k'],i['attributes']['state'] if i else 'YOK')
    for g in allp(f'/v1/apps/{AID}/subscriptionGroups'):
        for sb in allp(f"/v1/subscriptionGroups/{g['id']}/subscriptions"): print('SUB',sb['attributes']['productId'],sb['attributes'].get('state'))
    for e in allp(f'/v1/apps/{AID}/appEvents'):
        print('EVENT',e['attributes']['referenceName'],e['attributes'].get('eventState'))
        for l in allp(f"/v1/appEvents/{e['id']}/localizations"):
            print('  ',l['attributes']['locale'],[(x['attributes'].get('appEventAssetType'),(x['attributes'].get('assetDeliveryState') or {}).get('state')) for x in allp(f"/v1/appEventLocalizations/{l['id']}/appEventScreenshots")])
