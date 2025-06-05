import { NavigationContainer } from '@react-navigation/native';
import * as React from 'react';
import AppNavigator from './src/navigations/AppNavigator';

const App = () => {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;
