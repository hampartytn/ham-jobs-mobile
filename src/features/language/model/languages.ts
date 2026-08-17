import type { UiLanguageCode } from '../../../types/uiLanguage';

export const UI_LANGUAGES: readonly {
  code: UiLanguageCode;
  label: string;
}[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ta', label: 'தமிழ்' },
];
