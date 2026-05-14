package com.sentinelcard;

import android.content.SharedPreferences;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class NfcModule extends ReactContextBaseJavaModule {

    NfcModule(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return "NfcModule";
    }

    @ReactMethod
    public void setUid(String uid) {
        SharedPreferences prefs = getReactApplicationContext()
            .getSharedPreferences("SentinelCard", ReactApplicationContext.MODE_PRIVATE);
        prefs.edit().putString("card_uid", uid).apply();
    }
}
