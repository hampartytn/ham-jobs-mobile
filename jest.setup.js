jest.mock('react-native-config', () => ({
  API_BASE_URL: 'http://mock.ham.test/api',
  ENV: 'test',
}));

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('react-native-mmkv', () => {
  const memory = new Map();

  return {
    createMMKV: () => ({
      clearAll: () => {
        memory.clear();
      },
      getString: key => memory.get(key),
      remove: key => memory.delete(key),
      set: (key, value) => {
        memory.set(key, value);
      },
    }),
  };
});

jest.mock('react-native-keychain', () => ({
  ACCESSIBLE: {
    WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'WhenUnlockedThisDeviceOnly',
  },
  STORAGE_TYPE: {
    AES_GCM_NO_AUTH: 'KeystoreAESGCM_NoAuth',
  },
  getGenericPassword: jest.fn(async () => false),
  resetGenericPassword: jest.fn(async () => true),
  setGenericPassword: jest.fn(async () => true),
}));
