import { resolveAuthInitialRoute } from './types';

describe('resolveAuthInitialRoute', () => {
  test('opens language selection on first launch', () => {
    expect(resolveAuthInitialRoute(null)).toBe('LanguageSelectionScreen');
  });

  test('opens login when a language preference already exists', () => {
    expect(resolveAuthInitialRoute('ta')).toBe('LoginScreen');
  });
});
