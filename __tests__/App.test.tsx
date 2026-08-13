import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PlaceholderScreen } from '../src/app/PlaceholderScreen';

test('renders the Step 2 placeholder', async () => {
  await render(
    <SafeAreaProvider>
      <PlaceholderScreen />
    </SafeAreaProvider>,
  );

  expect(screen.getByText('HAM Jobs')).toBeOnTheScreen();
  expect(screen.getByText('Step 2 — foundations ready')).toBeOnTheScreen();
});
