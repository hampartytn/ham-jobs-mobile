import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '../../../components/Button';
import { CenteredScreen } from '../../../components/CenteredScreen';
import type { AuthStackParamList } from '../../../navigation/types';
import { sessionAuthenticated, useAppDispatch } from '../../../store';

type OTPScreenProps = NativeStackScreenProps<AuthStackParamList, 'OTPScreen'>;

export const OTPScreen = ({ route }: OTPScreenProps) => {
  const dispatch = useAppDispatch();

  return (
    <CenteredScreen
      subtitle={`Context: ${route.params.mobileNumber}`}
      title="OTP"
    >
      <Button
        label="Verify"
        onPress={() => {
          dispatch(sessionAuthenticated());
        }}
      />
    </CenteredScreen>
  );
};
