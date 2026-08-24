import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} initialRouteName="record">
      <Tabs.Screen name="index" options={{href: null}}/>
      <Tabs.Screen name="record" options={{ title: "Recording", tabBarIcon: ({color, size}) => <Ionicons name="mic-outline" color={color} size={size}></Ionicons>}} />
      <Tabs.Screen name="map" options={{ title: "Map", tabBarIcon: ({color, size}) => <Ionicons name="git-network-outline" color={color} size={size}></Ionicons>}} />

    </Tabs>
  );
}
