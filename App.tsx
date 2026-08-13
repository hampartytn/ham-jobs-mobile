import { Providers } from './src/app/Providers';
import { AppNavigator } from './src/navigation/AppNavigator';

const App = () => (
  <Providers>
    <AppNavigator />
  </Providers>
);

export default App;
