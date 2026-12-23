/* Bit Pazarı — Android köprüsü (Capacitor). Web'de her şey sessizce eski davranışa düşer. */
import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { Preferences } from "@capacitor/preferences";
import { LocalNotifications } from "@capacitor/local-notifications";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { AdMob, AdmobConsentStatus } from "@capacitor-community/admob";
import { ADS } from "./ads.config.js";
import { NativePurchases, PURCHASE_TYPE } from "@capgo/native-purchases";
import { Purchases, PURCHASES_ARE_COMPLETED_BY_TYPE, STOREKIT_VERSION } from "@revenuecat/purchases-capacitor";
import { FirebaseAnalytics } from "@capacitor-firebase/analytics";
import { FirebaseCrashlytics } from "@capacitor-firebase/crashlytics";
import { InAppReview } from "@capacitor-community/in-app-review";
import { Share } from "@capacitor/share";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { registerPlugin } from "@capacitor/core";
import { Device } from "@capacitor/device";
const GameCenter = registerPlugin("GameCenter");

const isNative = Capacitor.isNativePlatform();
const platform = Capacitor.getPlatform();
const isIOS = platform === "ios";
const AD_CFG = isIOS ? ADS.ios : ADS.android;
const AD_UNIT = AD_CFG.rewardedId;
const KEY = "bitpazari.v1";
const N = { isNative, platform, notifPerm: "default" };
window.NATIVE = N;
/* 1.24 · açılış hunisi: kayıt yoksa (yeni oyuncu) JS'nin çalıştığını hemen bildir */
let isNewPlayer = false;
try { isNewPlayer = !localStorage.getItem(KEY); } catch (e) {}
N.isNewPlayer = isNewPlayer;

/* ---------- Kayıt: localStorage + Preferences yedeği (WebView verisi silinirse geri yükler) ---------- */
/* Dil: ilk açılışta cihaz diline göre seçilir (Türkçe / Almanca / İspanyolca / Portekizce, değilse İngilizce). Mevcut kaydı olan oyuncu Türkçe'de kalır. */
const LANG_KEY = "bitpazari.lang";
const LANG_FILE = (l) => ({ en: "en.html", de: "de.html", es: "es.html", pt: "pt.html" }[l] || "index.html");
N.lang = ["en", "de", "es", "pt"].includes(document.documentElement.lang) ? document.documentElement.lang : "tr";
async function wantLang() {
  let l = null;
  try { l = localStorage.getItem(LANG_KEY); } catch (e) {}
  if (["tr", "en", "de", "es", "pt"].includes(l)) return l;
  let had = false; try { had = !!localStorage.getItem(KEY); } catch (e) {}
  if (had) l = "tr";
  else { let code = ""; try { code = (await Device.getLanguageCode()).value || ""; } catch (e) { code = navigator.language || ""; } l = /^tr/i.test(code) ? "tr" : /^de/i.test(code) ? "de" : /^es/i.test(code) ? "es" : /^pt/i.test(code) ? "pt" : "en"; }
  try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  return l;
}
N.setLang = (l) => {
  try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  try { Preferences.set({ key: LANG_KEY, value: l }); } catch (e) {}
  location.replace(LANG_FILE(l));
};
window.__BP_PRE = (async () => {
  if (!isNative) return;
  try {
    const ls = localStorage.getItem(KEY);
    const { value } = await Preferences.get({ key: KEY });
    if (!ls && value) localStorage.setItem(KEY, value);
    const lv = (await Preferences.get({ key: LANG_KEY })).value;
    if (lv && !localStorage.getItem(LANG_KEY)) localStorage.setItem(LANG_KEY, lv);
  } catch (e) {}
  const want = await wantLang();
  try { Preferences.set({ key: LANG_KEY, value: want }); } catch (e) {}
  if (want !== N.lang) { location.replace(LANG_FILE(want)); await new Promise(() => {}); }
})();
/* 1.9.0 · Titreşim: @capacitor/haptics kuruluysa yerel titreşim (iPhone'da navigator.vibrate çalışmaz), değilse tarayıcı titreşimi */
const Haptics = registerPlugin("Haptics");
N.haptic = (kind) => {
  if (!isNative) { try { navigator.vibrate && navigator.vibrate(kind === "heavy" ? [60, 40, 60] : kind === "warn" ? [40, 30, 40] : kind === "medium" ? 35 : 18); } catch (e) {} return; }
  const p = kind === "warn" ? Haptics.notification({ type: "WARNING" }) : kind === "heavy" ? Haptics.notification({ type: "ERROR" }) : Haptics.impact({ style: kind === "medium" ? "MEDIUM" : "LIGHT" });
  Promise.resolve(p).catch(() => { try { navigator.vibrate && navigator.vibrate(kind === "light" ? 18 : 35); } catch (e) {} });
};
let saveT = 0;
N.backup = (now) => {
  if (!isNative) return;
  clearTimeout(saveT);
  const go = () => { try { const v = localStorage.getItem(KEY); if (v) Preferences.set({ key: KEY, value: v }); } catch (e) {} };
  if (now) go(); else saveT = setTimeout(go, 1500);
};
if (isNative) {
  const orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { orig.call(this, k, v); if (k === KEY) N.backup(); };
}

/* ---------- Ödüllü reklam (AdMob + UMP/GDPR onayı) ---------- */
let adsReady = null, canAds = true;
/* 1.18.2 · ANR: reklam SDK'sını yalnızca uygulama ekrandayken ve odaktayken başlat */
function waitForeground() {
  return new Promise((res) => {
    const ok = () => document.visibilityState === "visible" && (!document.hasFocus || document.hasFocus());
    if (ok()) return res();
    const t = setInterval(() => { if (ok()) { clearInterval(t); setTimeout(res, 800); } }, 500);
  });
}
async function initAds() {
  try {
    await waitForeground();
    await AdMob.initialize({ initializeForTesting: AD_CFG.testing });
    try {
      const info = await AdMob.requestConsentInfo();
      if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) {
        const r = await AdMob.showConsentForm();
        canAds = r.canRequestAds !== false;
      } else canAds = info.canRequestAds !== false;
    } catch (e) {}
    /* iOS: Apple'ın uygulama takip izni (ATT). Reddedilse de reklamlar kişiselleştirilmeden gösterilir. */
    if (isIOS) {
      try {
        const t = await AdMob.trackingAuthorizationStatus();
        if (t.status === "notDetermined") await AdMob.requestTrackingAuthorization();
      } catch (e) {}
    }
    return true;
  } catch (e) { return false; }
}
N.privacyOptions = async () => { try { await AdMob.showPrivacyOptionsForm(); } catch (e) {} };
/* 1.24 · reklam neden gelmedi? oyun bunu ölçer ve teknik hatada oyuncuyu cezalandırmaz */
N.lastAdErr = "";
N.rewarded = async () => {
  N.lastAdErr = "";
  if (!isNative) { N.lastAdErr = "web"; return false; }
  if (!adsReady) adsReady = initAds();
  if (!(await adsReady)) { N.lastAdErr = "init"; adsReady = null; return false; }
  if (!canAds) { N.lastAdErr = "consent"; return false; }
  /* önceden yüklenmiş reklam varsa anında göster; yoksa şimdi yükle (en fazla 15 sn), başarısızsa bir kez daha dene */
  if (!rwReady) {
    const wait = (ms) => new Promise((r) => setTimeout(() => r(false), ms));
    let ok = await Promise.race([rwLoad(), wait(15000)]);
    if (!ok && !rwLoading) ok = await Promise.race([rwLoad(), wait(8000)]);
    if (!ok) { N.lastAdErr = rwLoading ? "load_timeout" : "load_fail:" + rwErr; setTimeout(rwPreload, 5000); return false; }
  }
  rwReady = false;
  return new Promise((resolve) => {
    let got = false, done = false;
    const fin = (v, why) => { if (done) return; done = true; if (!v) N.lastAdErr = why || "closed"; hs.forEach((h) => h.then((x) => x.remove())); resolve(v); };
    const hs = [
      AdMob.addListener("onRewardedVideoAdReward", () => { got = true; }),
      AdMob.addListener("onRewardedVideoAdDismissed", () => setTimeout(() => fin(got, "closed"), 300)),
      AdMob.addListener("onRewardedVideoAdFailedToShow", () => fin(false, "show_fail")),
    ];
    AdMob.showRewardVideoAd().then(() => { got = true; }).catch(() => fin(false, "show_fail"));
  }).then((v) => { setTimeout(rwPreload, 1500); return v; });
};
/* 1.22.1 · ödüllü reklamı önceden yükle, gösterildikten sonra yenisini hazırla */
let rwReady = false, rwLoading = null, rwFails = 0, rwErr = "";
function rwLoad() {
  if (rwReady) return Promise.resolve(true);
  if (rwLoading) return rwLoading;
  rwLoading = AdMob.prepareRewardVideoAd({ adId: AD_UNIT, isTesting: AD_CFG.testing })
    .then(() => { rwReady = true; rwFails = 0; return true; })
    .catch((e) => { rwFails++; rwErr = String((e && (e.code ?? e.message)) || "x").slice(0, 40); return false; })
    .finally(() => { rwLoading = null; });
  return rwLoading;
}
async function rwPreload() {
  if (!isNative || rwReady) return;
  try {
    if (!adsReady) adsReady = initAds();
    if (!(await adsReady) || !canAds) return;
    const ok = await rwLoad();
    /* 1.24 · 4 denemeden sonra vazgeçmek yerine aralığı açarak denemeye devam et (en fazla 5 dk) */
    if (!ok) setTimeout(rwPreload, Math.min(300000, 20000 * rwFails));
  } catch (e) {}
}
N.rewardedReady = () => rwReady;

/* ---------- Geçiş reklamı: her 2 günün sonunda, "Kepenkleri Aç"a basınca ---------- */
N.interstitial = async () => {
  if (!isNative || !AD_CFG.interstitialId) return false;
  try {
    if (!adsReady) adsReady = initAds();
    if (!(await adsReady) || !canAds) return false;
    if (!isReady) await AdMob.prepareInterstitial({ adId: AD_CFG.interstitialId, isTesting: AD_CFG.testing });
    isReady = false;
    await new Promise((resolve) => {
      let done = false;
      const fin = () => { if (done) return; done = true; hs.forEach((h) => h.then((x) => x.remove())); resolve(); };
      const hs = [
        AdMob.addListener("interstitialAdDismissed", fin),
        AdMob.addListener("interstitialAdFailedToShow", fin),
      ];
      try { window.BP_PAUSE && window.BP_PAUSE(true); } catch (e) {}
      AdMob.showInterstitial().catch(fin);
      setTimeout(fin, 90000);
    });
    setTimeout(isPreload, 2000);
    return true;
  } catch (e) { isReady = false; return false; }
};
let isReady = false, isLoading = false;
async function isPreload() {
  if (!isNative || isReady || isLoading || !AD_CFG.interstitialId) return;
  try {
    if (!adsReady) adsReady = initAds();
    if (!(await adsReady) || !canAds) return;
    isLoading = true;
    await AdMob.prepareInterstitial({ adId: AD_CFG.interstitialId, isTesting: AD_CFG.testing });
    isReady = true;
  } catch (e) {} finally { isLoading = false; }
}


/* ---------- Uygulama içi satın alma (iOS: StoreKit 2 · Android: Google Play Billing) ---------- */
const INAPP = PURCHASE_TYPE.INAPP;
const SUBS = PURCHASE_TYPE.SUBS;
const isSub = (id) => /kulup/.test(String(id));
/* Android'de yalnızca purchaseState "1" (PURCHASED) geçerli; "0" ödeme bekliyor */
const okTx = (t) => t && !t.revocationDate && (t.purchaseState === undefined || t.purchaseState === null || String(t.purchaseState) === "1");
const isPend = (t) => t && t.purchaseState !== undefined && String(t.purchaseState) === "0";
const isCons = (id) => { try { return !!(window.BP_IAP_CONS && window.BP_IAP_CONS(id)); } catch (e) { return false; } };
const SUB_PLAN = "aylik"; /* Play Console'daki abonelik temel plan kimliği */
N.iapOn = isNative;
N.iap = {
  async products(ids) {
    if (!N.iapOn) return [];
    const sub = ids.filter(isSub), one = ids.filter((i) => !isSub(i));
    const a = one.length ? await NativePurchases.getProducts({ productIdentifiers: one, productType: INAPP }).catch(() => ({})) : {};
    const b = sub.length ? await NativePurchases.getProducts({ productIdentifiers: sub, productType: SUBS }).catch(() => ({})) : {};
    return [...(a.products || []), ...(b.products || [])];
  },
  async owned() {
    if (!N.iapOn) return [];
    const r = await NativePurchases.getPurchases({ productType: INAPP, onlyCurrentEntitlements: true });
    const q = await NativePurchases.getPurchases({ productType: SUBS, onlyCurrentEntitlements: true }).catch(() => ({}));
    const all = [...(r.purchases || []), ...(q.purchases || [])].filter(okTx).filter((p) => !p.expirationDate || new Date(p.expirationDate).getTime() > Date.now());
    return [...new Set(all.map((p) => p.productIdentifier))];
  },
  /* sonuç: "ok" | "cancel" | "pending" | "error" */
  lastErr: "",
  async buy(id) {
    if (!N.iapOn) return "error";
    N.iap.lastErr = "";
    try {
      const opt = { productIdentifier: id, productType: isSub(id) ? SUBS : INAPP, quantity: 1 };
      if (!isIOS && isSub(id)) opt.planIdentifier = SUB_PLAN;
      const t = await NativePurchases.purchaseProduct(opt);
      if (isPend(t)) return "pending";
      if (okTx(t)) {
        const rc = rcRecord(id);
        /* Android tüketilebilir: önce RevenueCat görsün, sonra tüketilsin (tekrar alınabilsin) */
        if (!isIOS && isCons(id) && t.purchaseToken) {
          await Promise.race([rc, new Promise((r) => setTimeout(r, 4000))]).catch(() => {});
          NativePurchases.consumePurchase({ purchaseToken: t.purchaseToken }).catch(() => {});
        }
      }
      return okTx(t) ? "ok" : "error";
    } catch (e) {
      const code = String((e && e.code) || "").toUpperCase(), msg = String((e && e.message) || e || "");
      N.iap.lastErr = (code ? code + " " : "") + msg.slice(0, 80);
      const m = (code + " " + msg).toLowerCase();
      if (m.includes("cancel")) return "cancel";
      if (m.includes("pending") || m.includes("deferred")) return "pending";
      /* Android: ürün zaten sahipli (ör. tüketilmemiş kumbara/kese ya da geri yüklenmemiş Premium) */
      if (m.includes("already_owned") || m.includes("already owned")) {
        try {
          const r = await NativePurchases.getPurchases({ productType: INAPP });
          const t = (r.purchases || []).find((p) => p.productIdentifier === id && okTx(p));
          if (t) {
            if (!isIOS && isCons(id) && t.purchaseToken) await NativePurchases.consumePurchase({ purchaseToken: t.purchaseToken }).catch(() => {});
            return "ok";
          }
        } catch (e2) {}
        return isCons(id) ? "error" : "ok";
      }
      return "error";
    }
  },
  async restore() {
    if (!N.iapOn) return [];
    try { await NativePurchases.restorePurchases(); } catch (e) {}
    return N.iap.owned();
  },
};
/* RevenueCat: yalnızca gözlemci (satın almayı oyun yapar, RevenueCat kaydeder ve raporlar) */
const RC_KEY = isIOS ? "appl_JYRJqxyxHKPvuKcahmHlMCqnJfs" : "goog_LWNnpHwyGroRqnxSwgXYbtcHNjl"; /* herkese açık SDK anahtarları */
let rcReady = null;
function rcInit() {
  if (rcReady) return rcReady;
  rcReady = Purchases.configure({
    apiKey: RC_KEY,
    purchasesAreCompletedBy: isIOS ? { type: PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP, storeKitVersion: STOREKIT_VERSION.STOREKIT_2 } : { type: PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP },
  }).then(() => {
    /* önceki sürümlerde satın alanları bir kez RevenueCat'e aktar */
    let done = false; try { done = localStorage.getItem("bitpazari.rcsync") === "1"; } catch (e) {}
    if (!done) Purchases.syncPurchases().then(() => { try { localStorage.setItem("bitpazari.rcsync", "1"); } catch (e) {} }).catch(() => {});
    return true;
  }).catch(() => false);
  return rcReady;
}
function rcRecord(id) {
  /* iOS: StoreKit 2 işlemi kaydedilir · Android: Google Play satın almaları RevenueCat'e eşitlenir */
  try { return rcInit().then((ok) => { if (!ok) return; return isIOS ? Purchases.recordPurchase({ productID: id }).catch(() => {}) : Purchases.syncPurchases().catch(() => {}); }); } catch (e) { return Promise.resolve(); }
}
if (N.iapOn) {
  try { rcInit(); } catch (e) {}
  /* Aile onayı (Ask to Buy) gibi sonradan gelen ya da iade edilen işlemler */
  NativePurchases.addListener("transactionUpdated", (t) => {
    if (isPend(t)) return;
    try { window.BP_IAP_UPDATE && window.BP_IAP_UPDATE(t.productIdentifier, okTx(t)); } catch (e) {}
    if (!okTx(t)) return;
    const rc = rcRecord(t.productIdentifier);
    /* Android: sonradan onaylanan tüketilebilir ürün, RevenueCat gördükten sonra tüketilir */
    if (!isIOS && isCons(t.productIdentifier) && t.purchaseToken) Promise.race([rc, new Promise((r) => setTimeout(r, 4000))]).catch(() => {}).then(() => NativePurchases.consumePurchase({ purchaseToken: t.purchaseToken }).catch(() => {}));
  }).catch(() => {});
}


/* ---------- Firebase Analytics (yalnızca telefonda; tarayıcıda sessiz) ---------- */
/* 1.18.2 · oyun içi ekran takibi (Analytics'te "Sayfalar ve ekranlar" raporunda görünür) */
let lastScr = "";
N.screen = (name) => {
  if (!isNative || !name || name === lastScr) return;
  lastScr = name;
  try { FirebaseAnalytics.setCurrentScreen({ screenName: name, screenClassOverride: name }).catch(() => {}); } catch (e) {}
};
setTimeout(() => { if (isNative && isNewPlayer) N.track("ftue_boot_js", { lang: N.lang, plat: platform }); }, 0);
N.track = (name, params) => {
  if (!N.isNative) return;
  try { FirebaseAnalytics.logEvent({ name, params: params || {} }).catch(() => {}); } catch (e) {}
};
N.userProp = (key, value) => {
  if (!N.isNative) return;
  try { FirebaseAnalytics.setUserProperty({ key, value: String(value) }).catch(() => {}); } catch (e) {}
};

/* ---------- Crashlytics: yerel çökmeler otomatik; JS hataları "non-fatal" olarak gider ---------- */
let crN = 0; const crSeen = new Set();
N.crashKey = (key, value) => {
  if (!N.isNative) return;
  try { FirebaseCrashlytics.setCustomKey({ key, value: String(value), type: "string" }).catch(() => {}); } catch (e) {}
};
N.crashLog = (msg) => {
  if (!N.isNative) return;
  try { FirebaseCrashlytics.log({ message: String(msg).slice(0, 300) }).catch(() => {}); } catch (e) {}
};
N.crashErr = (err, where) => {
  if (!N.isNative) return;
  try {
    const msg = String((err && (err.message || err.reason)) || err || "hata").slice(0, 300);
    if (/ResizeObserver|Script error\.?$|NotAllowedError|AbortError|vibrate/i.test(msg)) return;
    const sig = msg + "|" + (where || ""); if (crSeen.has(sig) || crN >= 8) return; crSeen.add(sig); crN++;
    const st = String((err && err.stack) || "").split("\n").slice(0, 12).map((l) => {
      const m = l.match(/at (?:(.*?) \()?(.*?):(\d+):(\d+)\)?$/) || l.match(/(.*?)@(.*?):(\d+):(\d+)$/);
      return m ? { functionName: m[1] || "?", fileName: (m[2] || "").split("/").pop(), lineNumber: +m[3], columnNumber: +m[4] } : null;
    }).filter(Boolean);
    const o = { message: (where ? "[" + where + "] " : "") + msg };
    if (st.length) o.stacktrace = st;
    FirebaseCrashlytics.recordException(o).catch(() => {});
  } catch (e) {}
};
if (isNative) {
  window.addEventListener("error", (e) => N.crashErr(e.error || e.message, "onerror"));
  window.addEventListener("unhandledrejection", (e) => N.crashErr(e.reason, "promise"));
  try { App.getInfo().then((i) => { N.crashKey("app_version", i.version + " (" + i.build + ")"); N.crashKey("lang", N.lang); }).catch(() => {}); } catch (e) {}
}

/* ---------- Mağaza puanı (Apple/Google kendi penceresini gösterir; sıklığı sistem sınırlar) ---------- */
N.askReview = () => {
  if (!N.isNative) return false;
  try { InAppReview.requestReview().catch(() => {}); return true; } catch (e) { return false; }
};

/* ---------- Paylaşım kartı: PNG'yi önbelleğe yaz, sistem paylaşım sayfasını aç ---------- */
N.shareImage = async (dataUrl, text, url) => {
  try {
    if (N.isNative) {
      const name = "bitpazari-" + Date.now() + ".png";
      const w = await Filesystem.writeFile({ path: name, data: dataUrl.split(",")[1], directory: Directory.Cache });
      await Share.share({ text, url, files: [w.uri], dialogTitle: N.lang === "en" ? "Share" : N.lang === "de" ? "Teilen" : "Paylaş" });
      return true;
    }
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], "bitpazari.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text, url }); return true; }
    const a = document.createElement("a"); a.href = dataUrl; a.download = "bitpazari.png"; a.click(); return true;
  } catch (e) { return false; }
};

/* ---------- Game Center (yalnızca iOS) ---------- */
let gcOk = null;
N.gc = {
  on: isIOS,
  async signIn() {
    if (!isIOS) return false;
    if (gcOk !== null) return gcOk;
    try { const r = await GameCenter.signIn(); gcOk = !!(r && r.ok); } catch (e) { gcOk = false; }
    return gcOk;
  },
  async submit(id, score) {
    if (!isIOS || !gcOk) return false;
    try { const r = await GameCenter.submitScore({ id, score: Math.max(0, Math.round(score)) }); return !!(r && r.ok); } catch (e) { return false; }
  },
  async show(id) {
    if (!isIOS) return false;
    if (!(await N.gc.signIn())) return false;
    try { await GameCenter.showLeaderboard({ id: id || "" }); return true; } catch (e) { return false; }
  },
  ready: () => !!gcOk,
};

/* ---------- Yerel bildirimler ---------- */
N.askNotif = async () => {
  try { const r = await LocalNotifications.requestPermissions(); N.notifPerm = r.display === "granted" ? "granted" : "denied"; } catch (e) {}
  return N.notifPerm;
};
async function scheduleAll() {
  if (N.notifPerm !== "granted") return;
  const now = Date.now(), list = [];
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  const EN = N.lang === "en", DE = N.lang === "de";
  const name = S.shop || (EN ? "Your shop" : DE ? "Dein Laden" : "Dükkânın");
  const add = (id, at, body) => { if (at > now + 5000) list.push({ id, title: "Bit Pazarı", body, schedule: { at: new Date(at) } }); };
  /* oyunun hazırladığı kişisel plan (raftaki eşya, fırsat süresi, hikâye) */
  let plan = null;
  try { plan = window.BP_NOTIF_PLAN ? window.BP_NOTIF_PLAN() : null; } catch (e) {}
  if (plan && plan.length) plan.forEach((x) => add(x.id, x.at, x.body));
  else {
  const t = new Date(); t.setDate(t.getDate() + 1); t.setHours(10, 0, 0, 0);
  add(1, t.getTime(), EN ? `${name} is waiting for you to raise the shutters. Your daily login reward is ready!` : DE ? `${name} wartet darauf, dass du den Rollladen hochziehst. Deine tägliche Anmeldebelohnung ist bereit!` : `${name} kepenkleri açmanı bekliyor. Günlük giriş ödülün hazır!`);
  add(2, now + 3 * 86400e3, EN ? "Sly Cemil is already snapping up the hottest deals… Time to get back to the bazaar!" : DE ? "Der schlaue Cemil schnappt sich schon die besten Angebote… Zurück in den Basar!" : "Kurnaz Cemil kapışılacak mallarını kaptı bile… Pazara dönme vakti!");
  }
  try { const p = await LocalNotifications.getPending(); if (p.notifications.length) await LocalNotifications.cancel(p); } catch (e) {}
  if (list.length) try { await LocalNotifications.schedule({ notifications: list }); } catch (e) {}
}

/* ---------- Geri tuşu ---------- */
function onBack() {
  let handled = false;
  try { handled = window.BP_BACK ? window.BP_BACK() : false; } catch (e) {}
  if (!handled) { N.backup(true); App.minimizeApp(); }
}

if (isNative) {
  document.documentElement.classList.add("native");
  document.documentElement.classList.add("plat-" + platform);
  if (!isIOS) App.addListener("backButton", onBack);
  App.addListener("appStateChange", async ({ isActive }) => {
    try { window.BP_PAUSE && window.BP_PAUSE(!isActive); } catch (e) {}
    if (isActive) { try { const p = await LocalNotifications.getPending(); if (p.notifications.length) await LocalNotifications.cancel(p); } catch (e) {} }
    else { N.backup(true); scheduleAll(); }
  });
  LocalNotifications.checkPermissions().then((r) => {
    N.notifPerm = r.display === "granted" ? "granted" : r.display === "denied" ? "denied" : "default";
    /* izin artık oyunun içinden, gün sonunda nazikçe soruluyor (notifAsk) */
  }).catch(() => {});
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
  if (!isIOS) StatusBar.setBackgroundColor({ color: "#0d1f1c" }).catch(() => {});
  window.addEventListener("load", () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));
  /* 1.24 · yeni oyuncuya ilk saniyelerde takip izni (ATT) / reklam onayı penceresi açma:
     ilk satışını yapınca ya da 3 dakika sonra başlat (oyuncu reklam isterse hemen başlar) */
  const startAds = () => { adsReady = adsReady || initAds(); adsReady.then((ok) => { if (ok) setTimeout(() => { rwPreload(); isPreload(); }, 3000); }); };
  if (!isNewPlayer) setTimeout(startAds, 4000);
  else { const t0 = Date.now(); const iv = setInterval(() => { if (window.__BP_ADS_OK || Date.now() - t0 > 180000) { clearInterval(iv); startAds(); } }, 2000); }
}
