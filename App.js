import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './Login';
import RegisterUser from './RegisterUser';
import quoteScreen from './quoteScreen';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen 
          name="Login" 
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="RegisterUser" 
          component={RegisterUser}
          options={{ title: 'Cadastro' }}
        />

        <Stack.Screen 
          name="Home" 
          component={quoteScreen}
          options={{ headerShown: false }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}