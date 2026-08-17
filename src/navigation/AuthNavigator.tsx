import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen, OTPScreen } from '../features/auth';
import { LanguageSelectionScreen } from '../features/language';
import { useAppSelector } from '../store';
import { resolveAuthInitialRoute, type AuthStackParamList } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => {
  const languageCode = useAppSelector(state => state.session.languageCode);

  return (
    <Stack.Navigator
      initialRouteName={resolveAuthInitialRoute(languageCode)}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        component={LanguageSelectionScreen}
        name="LanguageSelectionScreen"
      />
      <Stack.Screen component={LoginScreen} name="LoginScreen" />
      <Stack.Screen component={OTPScreen} name="OTPScreen" />
    </Stack.Navigator>
  );
};
