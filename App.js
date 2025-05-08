import React from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from './src/Screens/HomeScreen';
import ShoppingListScreen from './src/Screens/ShoppingListScreen';
import AddItemScreen from './src/Screens/AddItemScreen';
import itemCard from './src/components/ItemCard';
import TotalSummary from './src/components/TotalSummary';

const Stack = createStackNavigator()

const App = () => {
  return (
    <NavigationContainer>
     <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        /> 
      <Stack.Screen 
        name="Shop" 
        component={ShoppingListScreen} 
        />
      <Stack.Screen 
        name="AddItemScreen" 
        component={AddItemScreen} 
        options={{
          title: 'AddItem',
          headerTitleAlign: 'center', 
          headerStyle: {
            backgroundColor: '#fc8eac', 
          },
        }}
        />
      </Stack.Navigator>
    </NavigationContainer>

  )  
}
export default App;