import { createMMKV } from 'react-native-mmkv';

import { isUiLanguageCode, type UiLanguageCode } from '../../types/uiLanguage';

const LANGUAGE_KEY = 'uiLanguageCode';

const preferences = createMMKV({
  id: 'ham-jobs-preferences',
});

export interface PreferencesStorage {
  getLanguageCode(): Promise<UiLanguageCode | null>;
  setLanguageCode(code: UiLanguageCode): Promise<void>;
}

export const preferencesStorage: PreferencesStorage = {
  getLanguageCode: () => {
    const value = preferences.getString(LANGUAGE_KEY);

    return Promise.resolve(value && isUiLanguageCode(value) ? value : null);
  },
  setLanguageCode: code => {
    preferences.set(LANGUAGE_KEY, code);
    return Promise.resolve();
  },
};
