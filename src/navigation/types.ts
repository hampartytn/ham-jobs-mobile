export type AuthStackParamList = {
  LanguageSelectionScreen: undefined;
  LoginScreen: undefined;
  OTPScreen: {
    mobileNumber: string;
  };
};

export type AppTabParamList = {
  HomeScreen: undefined;
  JobsListScreen: undefined;
  SettingsScreen: undefined;
};

export const resolveAuthInitialRoute = (
  languageCode: string | null,
): keyof AuthStackParamList =>
  languageCode ? 'LoginScreen' : 'LanguageSelectionScreen';
