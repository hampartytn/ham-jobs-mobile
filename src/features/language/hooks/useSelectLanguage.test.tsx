import { configureStore } from '@reduxjs/toolkit';
import { renderHook } from '@testing-library/react-native';
import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { preferencesStorage } from '../../../services/storage/preferencesStorage';
import { api } from '../../../store/api';
import { sessionReducer } from '../../../store/sessionSlice';
import { useSelectLanguage } from './useSelectLanguage';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

jest.mock('../../../services/storage/preferencesStorage', () => ({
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

describe('useSelectLanguage', () => {
  test('persists the language and records it in session state', async () => {
    jest
      .mocked(preferencesStorage)
      .setLanguageCode.mockResolvedValue(undefined);
    const store = createStore();

    const wrapper = ({ children }: PropsWithChildren) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = await renderHook(useSelectLanguage, { wrapper });

    await result.current('ta');

    expect(jest.mocked(preferencesStorage).setLanguageCode.mock.calls).toEqual([
      ['ta'],
    ]);
    expect(store.getState().session.languageCode).toBe('ta');
    expect(mockNavigate).toHaveBeenCalledWith('LoginScreen');
  });
});
