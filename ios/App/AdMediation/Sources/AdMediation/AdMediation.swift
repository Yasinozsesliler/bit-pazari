// Adaptörler AdMob tarafından çalışma anında otomatik bulunur; burada kod gerekmez.
import UIKit
import FacebookCore

/// Meta SDK başlatıcı: yükleme/aktivasyon ve satın alma olaylarını Meta'ya bildirir
/// (iOS uygulama yükleme kampanyalarının ölçümü için). Kimlikler Info.plist'te.
public enum MetaBoot {
    public static func start(_ app: UIApplication, _ opts: [UIApplication.LaunchOptionsKey: Any]?) {
        guard let id = Bundle.main.object(forInfoDictionaryKey: "FacebookAppID") as? String, !id.isEmpty, id.allSatisfy({ $0.isNumber }) else { return }
        ApplicationDelegate.shared.application(app, didFinishLaunchingWithOptions: opts)
    }
    public static func open(_ app: UIApplication, _ url: URL, _ opts: [UIApplication.OpenURLOptionsKey: Any]) -> Bool {
        return ApplicationDelegate.shared.application(app, open: url, options: opts)
    }
}
