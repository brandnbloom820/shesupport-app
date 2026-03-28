// App.js  — root entry point for Expo
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { View, Text, ActivityIndicator } from "react-native";

import { AuthProvider, useAuth } from "./src/context/AuthContext";
import AuthScreen  from "./src/screens/AuthScreen";
import BottomTabs  from "./src/navigation/BottomTabs";
import EmergencyScreen from "./src/screens/EmergencyScreen";
import CalmMindScreen  from "./src/screens/CalmMindScreen";
import { C } from "./src/utils/theme";

const Stack = createNativeStackNavigator();

// Banner shown at top of every screen
function NotificationBanner() {
  return (
    <View style={{ backgroundColor: C.coral, paddingVertical: 8, paddingHorizontal: 16, alignItems: "center" }}>
      <Text style={{ color: "#fff", fontSize: 12 }}>🤍 316 moms are here with you right now</Text>
    </View>
  );
}

function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: C.cream }}>
        <Text style={{ fontSize: 40, marginBottom: 16 }}>🌷</Text>
        <ActivityIndicator color={C.coral} />
      </View>
    );
  }

  if (!user) return <AuthScreen />;

  return (
    <View style={{ flex: 1 }}>
      <NotificationBanner />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main"      component={BottomTabs}      />
          <Stack.Screen name="Emergency" component={EmergencyScreen}
            options={{ headerShown: true, title: "Emergency Help 🛟", headerTintColor: C.coral, headerStyle: { backgroundColor: C.white } }} />
          <Stack.Screen name="CalmMind" component={CalmMindScreen}
            options={{ headerShown: true, title: "Calm Mind 🧠",      headerTintColor: C.coral, headerStyle: { backgroundColor: C.white } }} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </AuthProvider>
  );
}
