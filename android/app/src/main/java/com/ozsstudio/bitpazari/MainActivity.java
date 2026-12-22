package com.ozsstudio.bitpazari;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import com.facebook.FacebookSdk;
import com.facebook.appevents.AppEventsLogger;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Meta SDK yalnızca geçerli (sayısal) uygulama kimliği girildiyse başlar
        try {
            String id = getString(R.string.facebook_app_id);
            if (id != null && id.matches("\\d+")) {
                FacebookSdk.setAutoInitEnabled(true);
                FacebookSdk.setAutoLogAppEventsEnabled(true);
                FacebookSdk.fullyInitialize();
                AppEventsLogger.activateApp(getApplication());
            }
        } catch (Throwable t) { /* Meta başlatılamazsa oyun etkilenmesin */ }
    }
}
