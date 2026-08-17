import { isUiLanguageCode } from './uiLanguage';

describe('isUiLanguageCode', () => {
  test('accepts supported UI languages', () => {
    expect(isUiLanguageCode('en')).toBe(true);
    expect(isUiLanguageCode('hi')).toBe(true);
    expect(isUiLanguageCode('ta')).toBe(true);
  });

  test('rejects unknown values', () => {
    expect(isUiLanguageCode('fr')).toBe(false);
    expect(isUiLanguageCode('')).toBe(false);
  });
});
