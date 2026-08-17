import { NavigationContainer } from '@react-navigation/native';

import { CenteredScreen } from '../components/CenteredScreen';
import { useSessionBootstrap } from '../hooks';
import { useAppSelector } from '../store';
import { AuthNavigator } from './AuthNavigator';
import { TabNavigator } from './TabNavigator';

export const RootNavigator = () => {
  useSessionBootstrap();
  const isAuthenticated = useAppSelector(
    state => state.session.isAuthenticated,
  );
  const isHydrated = useAppSelector(state => state.session.isHydrated);

  if (!isHydrated) {
    return <CenteredScreen title="HAM Jobs" />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <TabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
