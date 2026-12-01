import { useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import ProfileCard from "./ProfileCard";
import SettingsCard from "./SettingsCard";
import BottomNavigation from "./BottomNavigation";
import LogoutButton from "../atoms/LogoutButton";
import Text from "../atoms/Text";

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState("profile");

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: () =>
            Alert.alert("Logout", "Demo: logout confirmed."),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "profile" ? (
          <>
            <ProfileCard />

            <View style={styles.settings}>
              <SettingsCard />
            </View>

            <View style={styles.logout}>
              <LogoutButton onPress={handleLogout} />
            </View>
          </>
        ) : (
          <View style={styles.otherScreen}>
            <Text size={25} weight="600">
              {activeTab === "home"
                ? "Home"
                : "Calendar"}
            </Text>
          </View>
        )}
      </ScrollView>

      <BottomNavigation
        activeTab={activeTab}
        onChangeTab={setActiveTab}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 25,
  },
  settings: {
    marginTop: 40,
  },
  logout: {
    alignItems: "center",
    marginTop: 40,
  },
  otherScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});