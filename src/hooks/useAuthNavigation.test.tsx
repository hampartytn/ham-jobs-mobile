import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { renderHook } from '@testing-library/react-native';
import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

import type { AuthStackParamList } from '../navigation/types';
import { useAuthNavigation } from './useAuthNavigation';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const wrapper = ({ children }: PropsWithChildren) => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="LoginScreen">{() => <View>{children}</View>}</Stack.Screen>
    </Stack.Navigator>
  </NavigationContainer>
);

describe('useAuthNavigation', () => {
  test('returns navigation helpers from the auth stack', async () => {
    const { result } = await renderHook(useAuthNavigation, { wrapper });

    expect(typeof result.current.navigate).toBe('function');
    expect(typeof result.current.goBack).toBe('function');
  });
});
