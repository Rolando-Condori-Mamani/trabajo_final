import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import ProfileScreen from "./src/organisms/ProfileScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ProfileScreen />
    </SafeAreaProvider>
  );
}