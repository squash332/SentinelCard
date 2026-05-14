package com.sentinelcard;

import android.content.SharedPreferences;
import android.nfc.cardemulation.HostApduService;
import android.os.Bundle;
import android.util.Log;

public class CardEmulationService extends HostApduService {

    private static final byte[] SELECT_AID = {
        0x00, (byte)0xA4, 0x04, 0x00,
        0x07,
        (byte)0xF0, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06
    };

    private static final byte[] GET_UID_CMD = { 0x00, (byte)0xB0, 0x00, 0x00, 0x00 };

    private static final byte[] OK   = { (byte)0x90, 0x00 };
    private static final byte[] FAIL = { (byte)0x6F, 0x00 };

    @Override
    public byte[] processCommandApdu(byte[] apdu, Bundle extras) {
        Log.d("HCE", "APDU received, length=" + apdu.length);
        if (startsWith(apdu, SELECT_AID)) {
            Log.d("HCE", "SELECT AID matched");
            return OK;
        }

        if (startsWith(apdu, GET_UID_CMD)) {
            String uid = getSavedUid();
            if (uid == null || uid.isEmpty()) return FAIL;

            byte[] uidBytes = hexToBytes(uid);
            if (uidBytes == null) return FAIL;

            byte[] response = new byte[uidBytes.length + 2];
            System.arraycopy(uidBytes, 0, response, 0, uidBytes.length);
            response[uidBytes.length]     = (byte)0x90;
            response[uidBytes.length + 1] = 0x00;
            return response;
        }

        return FAIL;
    }

    @Override
    public void onDeactivated(int reason) {}

    private String getSavedUid() {
        SharedPreferences prefs = getSharedPreferences("SentinelCard", MODE_PRIVATE);
        return prefs.getString("card_uid", null);
    }

    private boolean startsWith(byte[] array, byte[] prefix) {
        if (array.length < prefix.length) return false;
        for (int i = 0; i < prefix.length; i++) {
            if (array[i] != prefix[i]) return false;
        }
        return true;
    }

    private byte[] hexToBytes(String hex) {
        hex = hex.replaceAll("[^0-9A-Fa-f]", "");
        if (hex.length() % 2 != 0) return null;
        byte[] bytes = new byte[hex.length() / 2];
        for (int i = 0; i < bytes.length; i++) {
            bytes[i] = (byte) Integer.parseInt(hex.substring(i * 2, i * 2 + 2), 16);
        }
        return bytes;
    }
}
