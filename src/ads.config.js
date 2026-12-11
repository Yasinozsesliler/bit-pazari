/* AdMob ayarları. Her platformun kendi "testing" bayrağı var.
   iOS: GERÇEK kimlikler (ca-app-pub-6387108639379747). Uygulama kimliği: ios/App/App/Info.plist > GADApplicationIdentifier
   Android: GERÇEK kimlikler (1.16.1). Uygulama kimliği: android/app/src/main/res/values/strings.xml > admob_app_id
   Unity Ads, AdMob aracılığıyla (mediation, teklif verme) gelir; kodda ayrı bir Unity çağrısı yok. */
export const ADS = {
  android: { testing: false, rewardedId: "ca-app-pub-6387108639379747/7334329293",
             interstitialId: "ca-app-pub-6387108639379747/1431265926" },
  ios:     { testing: false, rewardedId: "ca-app-pub-6387108639379747/5365824891",
             interstitialId: "ca-app-pub-6387108639379747/9357040799" },
};
