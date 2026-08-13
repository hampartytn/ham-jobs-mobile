import * as Keychain from 'react-native-keychain';

export type TokenName = 'accessToken' | 'refreshToken' | 'registrationToken';

export interface TokenStorage {
  clear(): Promise<void>;
  get(name: TokenName): Promise<string | null>;
  remove(name: TokenName): Promise<void>;
  set(name: TokenName, value: string): Promise<void>;
}

const serviceFor = (name: TokenName) => `com.hamparty.jobs.${name}`;

export const tokenStorage: TokenStorage = {
  clear: async () => {
    await Promise.all([
      tokenStorage.remove('accessToken'),
      tokenStorage.remove('refreshToken'),
      tokenStorage.remove('registrationToken'),
    ]);
  },
  get: async name => {
    const credentials = await Keychain.getGenericPassword({
      service: serviceFor(name),
    });

    return credentials ? credentials.password : null;
  },
  remove: async name => {
    await Keychain.resetGenericPassword({ service: serviceFor(name) });
  },
  set: async (name, value) => {
    await Keychain.setGenericPassword(name, value, {
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      service: serviceFor(name),
    });
  },
};
