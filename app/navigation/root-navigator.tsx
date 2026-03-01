import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ClientsScreen from "../screens/clients/clients.page";

export type RootStackParamList = {
  Clients: undefined;
  Client: { clientId?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Clients">
      <Stack.Screen 
        name="Clients" 
        component={ClientsScreen} 
        options={{ title: "לקוחות" }}
      />
      <Stack.Screen 
        name="Client" 
        component={ClientsScreen} 
        options={{ title: "Client Details" }}
      />
    </Stack.Navigator>
  );
}
