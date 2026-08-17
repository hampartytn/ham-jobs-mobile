import { Button } from '../../../components/Button';
import { CenteredScreen } from '../../../components/CenteredScreen';
import { useSelectLanguage } from '../hooks/useSelectLanguage';
import { UI_LANGUAGES } from '../model/languages';

export const LanguageSelectionScreen = () => {
  const selectLanguage = useSelectLanguage();

  return (
    <CenteredScreen subtitle="Choose a language to continue" title="Language">
      {UI_LANGUAGES.map(language => (
        <Button
          key={language.code}
          label={language.label}
          onPress={() => {
            selectLanguage(language.code).catch(() => undefined);
          }}
        />
      ))}
    </CenteredScreen>
  );
};
