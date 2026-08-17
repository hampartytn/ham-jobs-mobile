export const UI_LANGUAGE_CODES = ['en', 'hi', 'ta'] as const;

export type UiLanguageCode = (typeof UI_LANGUAGE_CODES)[number];

export const isUiLanguageCode = (value: string): value is UiLanguageCode =>
  (UI_LANGUAGE_CODES as readonly string[]).includes(value);
