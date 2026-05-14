import { NativeModules } from 'react-native';

const { NfcModule } = NativeModules;

export const saveUidForEmulation = (uid: string): void => {
  NfcModule.setUid(uid);
};
