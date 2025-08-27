import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatScreen from "./src/screen/ChatScreen";
import SettingsScreen from "./src/screen/SettingScreen"; // fix typo: SettingScreen → SettingsScreen
import { enableScreens } from 'react-native-screens';


export type RootStackParamList = {
  Chat: undefined;
  Settings: {
    clearChat: () => void;
    changeBotName: (name: string) => void;
  };
};

enableScreens();
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Chat">
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: "Settings" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
