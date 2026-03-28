// src/navigation/BottomTabs.js
import React from "react";
import { View, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen    from "../screens/HomeScreen";
import CirclesScreen from "../screens/CirclesScreen";
import ChatScreen    from "../screens/ChatScreen";
import ShareScreen   from "../screens/ShareScreen";
import CalmMindScreen from "../screens/CalmMindScreen";
import EmergencyScreen from "../screens/EmergencyScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { C } from "../utils/theme";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Circles stack: list → chat
function CirclesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CirclesList" component={CirclesScreen} />
      <Stack.Screen name="Chat"        component={ChatScreen}    options={({ route }) => ({ headerShown: true, title: route.params?.circle?.name || "Chat", headerTintColor: C.coral, headerStyle: { backgroundColor: C.white } })} />
    </Stack.Navigator>
  );
}

const TAB_ICONS = { Home: "🏠", Circles: "🤝", Share: "💌", Profile: "👤" };

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: C.coral,
        tabBarInactiveTintColor: C.textLight,
        tabBarStyle: {
          backgroundColor: C.white,
          borderTopColor: C.creamDeep,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 6,
          height: 64,
          shadowColor: "#c87070",
          shadowOpacity: 0.1,
          shadowRadius: 12,
          elevation: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600", marginTop: 2 },
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.45 }}>{TAB_ICONS[route.name]}</Text>
        ),
      })}
    >
      <Tab.Screen name="Home"    component={HomeScreen}    />
      <Tab.Screen name="Circles" component={CirclesStack}  />
      <Tab.Screen name="Share"   component={ShareScreen}   />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
