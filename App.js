import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import LiderlerScreen from './src/screens/LiderlerScreen.js';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';
import DetayScreen from './src/screens/DetayScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function AnaSekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'Liderler' ? 'trophy' : 'bookmark';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1b6ca8',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Liderler"
        component={LiderlerScreen}
        options={{ title: 'Günlük Liderler' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="AnaSayfa"
          component={AnaSekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayScreen}
          options={{ title: 'Oyuncu Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}