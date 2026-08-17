import { Button } from '../../../components/Button';
import { CenteredScreen } from '../../../components/CenteredScreen';
import { useAuthNavigation } from '../../../hooks';
import { MOCK_MOBILE_NUMBER } from '../model/mockAuth';

export const LoginScreen = () => {
  const navigation = useAuthNavigation();

  return (
    <CenteredScreen subtitle="Navigation placeholder" title="Login">
      <Button
        label="Continue"
        onPress={() =>
          navigation.navigate('OTPScreen', {
            mobileNumber: MOCK_MOBILE_NUMBER,
          })
        }
      />
      <Button
        label="Change language"
        onPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
            return;
          }

          navigation.navigate('LanguageSelectionScreen');
        }}
      />
    </CenteredScreen>
  );
};
