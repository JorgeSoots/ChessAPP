import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import GameScreen from '../screens/GameScreen';
import ProfileScreen from '../screens/PerfileScreen';
import SplashScreen from '../screens/SplashScreen';
import SettingsScreen from '../screens/SettingsScreen';
import MultiplayerScreen from '../screens/MultiplayerScreen';
import TournamentScreen from '../screens/TournamentScreen';



const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
  <Stack.Screen name="Splash" component={SplashScreen} />
  <Stack.Screen name="Settings" component={SettingsScreen} />
  <Stack.Screen name="Multiplayer" component={MultiplayerScreen} />
  <Stack.Screen name="Tournament" component={TournamentScreen} />
  <Stack.Screen name="Home" component={HomeScreen} />
  <Stack.Screen name="Game" component={GameScreen} />
  <Stack.Screen name="Profile" component={ProfileScreen} />
</Stack.Navigator>

  );
}