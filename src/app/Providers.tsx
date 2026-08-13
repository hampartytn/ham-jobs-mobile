import type { PropsWithChildren } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { store } from '../store';

export const Providers = ({ children }: PropsWithChildren) => (
  <SafeAreaProvider>
    <ReduxProvider store={store}>{children}</ReduxProvider>
  </SafeAreaProvider>
);
