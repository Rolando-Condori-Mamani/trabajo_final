import { View, StyleSheet } from "react-native";
import NavItem from "../molecules/NavItem";

export default function BottomNavigation({
  activeTab,
  onChangeTab,
}) {
  return (
    <View style={styles.container}>
      <NavItem
        icon="home-outline"
        active={activeTab === "home"}
        onPress={() => onChangeTab("home")}
      />

      <NavItem
        icon="calendar-outline"
        active={activeTab === "calendar"}
        onPress={() => onChangeTab("calendar")}
      />

      <NavItem
        icon="person"
        active={activeTab === "profile"}
        onPress={() => onChangeTab("profile")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 5,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
});