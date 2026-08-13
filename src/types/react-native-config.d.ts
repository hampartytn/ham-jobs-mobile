declare module 'react-native-config' {
  export interface NativeConfig {
    API_BASE_URL?: string;
    ENV?: 'development' | 'test' | 'production';
  }

  const Config: NativeConfig;
  export default Config;
}
