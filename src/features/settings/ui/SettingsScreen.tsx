import { Button } from '../../../components/Button';
import { CenteredScreen } from '../../../components/CenteredScreen';
import { sessionSignedOut, useAppDispatch } from '../../../store';

export const SettingsScreen = () => {
  const dispatch = useAppDispatch();

  return (
    <CenteredScreen subtitle="Authenticated tab" title="Settings">
      <Button label="Log out" onPress={() => dispatch(sessionSignedOut())} />
    </CenteredScreen>
  );
};
