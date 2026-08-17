import {
  languageSelected,
  sessionAuthenticated,
  sessionHydrated,
  sessionReducer,
  sessionSignedOut,
} from './sessionSlice';

describe('sessionSlice', () => {
  test('hydrates a stored language without authenticating', () => {
    const state = sessionReducer(
      undefined,
      sessionHydrated({ languageCode: 'ta' }),
    );

    expect(state).toEqual({
      isAuthenticated: false,
      isHydrated: true,
      languageCode: 'ta',
    });
  });

  test('keeps language after a mock sign-out', () => {
    const authenticated = sessionReducer(
      sessionReducer(undefined, sessionHydrated({ languageCode: 'hi' })),
      sessionAuthenticated(),
    );

    expect(sessionReducer(authenticated, sessionSignedOut())).toEqual({
      isAuthenticated: false,
      isHydrated: true,
      languageCode: 'hi',
    });
  });

  test('records a language selection', () => {
    const state = sessionReducer(undefined, languageSelected('en'));

    expect(state.languageCode).toBe('en');
  });
});
