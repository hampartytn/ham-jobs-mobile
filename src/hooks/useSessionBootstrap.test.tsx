import { configureStore } from '@reduxjs/toolkit';
import { renderHook, waitFor } from '@testing-library/react-native';
import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { preferencesStorage } from '../services/storage/preferencesStorage';
import { api } from '../store/api';
import { sessionReducer } from '../store/sessionSlice';
import { useSessionBootstrap } from './useSessionBootstrap';

jest.mock('../services/storage/preferencesStorage', () => ({
  preferencesStorage: {
    getLanguageCode: jest.fn(),
    setLanguageCode: jest.fn(),
  },
}));

const createStore = () =>
  configureStore({
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(api.middleware),
    reducer: {
      [api.reducerPath]: api.reducer,
      session: sessionReducer,
    },
  });

describe('useSessionBootstrap', () => {
  beforeEach(() => {
    jest.mocked(preferencesStorage).getLanguageCode.mockReset();
  });
  test('hydrates the stored language into session state', async () => {
    jest.mocked(preferencesStorage).getLanguageCode.mockResolvedValue('hi');
    const store = createStore();

    const wrapper = ({ children }: PropsWithChildren) => (
      <Provider store={store}>{children}</Provider>
    );

    await renderHook(useSessionBootstrap, { wrapper });

    await waitFor(() => {
      expect(store.getState().session).toEqual({
        isAuthenticated: false,
        isHydrated: true,
        languageCode: 'hi',
      });
    });
  });

  test('still hydrates when preference storage fails', async () => {
    jest
      .mocked(preferencesStorage)
      .getLanguageCode.mockRejectedValue(new Error('unavailable'));
    const store = createStore();

    const wrapper = ({ children }: PropsWithChildren) => (
      <Provider store={store}>{children}</Provider>
    );

    await renderHook(useSessionBootstrap, { wrapper });

    await waitFor(() => {
      expect(store.getState().session.isHydrated).toBe(true);
      expect(store.getState().session.languageCode).toBeNull();
    });
  });
});
