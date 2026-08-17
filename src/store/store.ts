import { configureStore } from '@reduxjs/toolkit';

import { api } from './api';
import { sessionReducer } from './sessionSlice';

export const store = configureStore({
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(api.middleware),
  reducer: {
    [api.reducerPath]: api.reducer,
    session: sessionReducer,
  },
  devTools: __DEV__,
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
