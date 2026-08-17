import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { UiLanguageCode } from '../types/uiLanguage';

export interface SessionState {
  isAuthenticated: boolean;
  isHydrated: boolean;
  languageCode: UiLanguageCode | null;
}

const initialState: SessionState = {
  isAuthenticated: false,
  isHydrated: false,
  languageCode: null,
};

const sessionSlice = createSlice({
  initialState,
  name: 'session',
  reducers: {
    languageSelected: (state, action: PayloadAction<UiLanguageCode>) => {
      state.languageCode = action.payload;
    },
    sessionAuthenticated: state => {
      state.isAuthenticated = true;
    },
    sessionHydrated: (
      state,
      action: PayloadAction<{ languageCode: UiLanguageCode | null }>,
    ) => {
      state.isHydrated = true;
      state.languageCode = action.payload.languageCode;
    },
    sessionSignedOut: state => {
      state.isAuthenticated = false;
    },
  },
});

export const {
  languageSelected,
  sessionAuthenticated,
  sessionHydrated,
  sessionSignedOut,
} = sessionSlice.actions;

export const sessionReducer = sessionSlice.reducer;
