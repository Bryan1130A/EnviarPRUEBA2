import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { Screen1 } from '../screens/Screen1';
import { Screen4 } from '../screens/Screen4';
import { Screen5 } from '../screens/Screen5';



export type RootStackParamList = {
  Bienvenida: undefined;
  Division: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
export const StackNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Bienvenida">
        <Stack.Screen name="Bienvenida" component={Screen1} />
        <Stack.Screen name="Division" component={Screen4} />
        <Stack.Screen name="Division" component={Screen5} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigator;