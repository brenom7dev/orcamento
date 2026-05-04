import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeView from "../views/home/HomeView";
import OrcamentosView from "../views/orcamentos/OrcamentosView";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#2AA1D9",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeView}
        options={{ title: "Página Inicial", headerShown: false }}
      />
      <Stack.Screen
        name="Orcamentos"
        component={OrcamentosView}
        options={{ title: "Orçamentos", headerShown: true }}
      />
    </Stack.Navigator>
  );
}
