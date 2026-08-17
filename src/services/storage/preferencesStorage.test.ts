import { createMMKV } from 'react-native-mmkv';

import { preferencesStorage } from './preferencesStorage';

const mmkv = createMMKV({ id: 'ham-jobs-preferences' });

describe('preferencesStorage', () => {
  beforeEach(() => {
    mmkv.clearAll();
  });

  test('returns a stored UI language code', async () => {
    mmkv.set('uiLanguageCode', 'ta');

    await expect(preferencesStorage.getLanguageCode()).resolves.toBe('ta');
  });

  test('returns null when no supported language is stored', async () => {
    await expect(preferencesStorage.getLanguageCode()).resolves.toBeNull();
  });

  test('returns null when the stored value is not a UI language', async () => {
    mmkv.set('uiLanguageCode', 'fr');

    await expect(preferencesStorage.getLanguageCode()).resolves.toBeNull();
  });

  test('persists a UI language in MMKV', async () => {
    await preferencesStorage.setLanguageCode('hi');

    expect(mmkv.getString('uiLanguageCode')).toBe('hi');
  });
});
