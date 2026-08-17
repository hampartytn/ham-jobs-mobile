import { useAuthNavigation } from '../../../hooks';
import { preferencesStorage } from '../../../services/storage/preferencesStorage';
import { languageSelected, useAppDispatch } from '../../../store';
import type { UiLanguageCode } from '../../../types/uiLanguage';

export const useSelectLanguage = () => {
  const dispatch = useAppDispatch();
  const navigation = useAuthNavigation();

  return async (code: UiLanguageCode) => {
    await preferencesStorage.setLanguageCode(code);
    dispatch(languageSelected(code));
    navigation.navigate('LoginScreen');
  };
};
