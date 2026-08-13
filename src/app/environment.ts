import Config from 'react-native-config';

const DEFAULT_API_BASE_URL = 'http://10.0.2.2:3000/api';

export const environment = Object.freeze({
  apiBaseUrl: Config.API_BASE_URL?.trim() || DEFAULT_API_BASE_URL,
  name: Config.ENV ?? 'development',
});
