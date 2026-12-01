import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import ProfilePage from "./src/pages/ProfilePage";

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ProfilePage />
    </SafeAreaProvider>
  );
}