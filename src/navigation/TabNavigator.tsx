import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HomeScreen } from '../features/home';
import { JobsListScreen } from '../features/jobs';
import { SettingsScreen } from '../features/settings';
import { colors } from '../theme';
import type { AppTabParamList } from './types';

const Tab = createBottomTabNavigator<AppTabParamList>();

export const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle: { backgroundColor: colors.surface },
    }}
  >
    <Tab.Screen
      component={HomeScreen}
      name="HomeScreen"
      options={{ title: 'Home' }}
    />
    <Tab.Screen
      component={JobsListScreen}
      name="JobsListScreen"
      options={{ title: 'Jobs' }}
    />
    <Tab.Screen
      component={SettingsScreen}
      name="SettingsScreen"
      options={{ title: 'Settings' }}
    />
  </Tab.Navigator>
);
