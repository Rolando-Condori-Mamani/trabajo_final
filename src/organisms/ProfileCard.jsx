import { View, StyleSheet, Alert } from "react-native";
import ProfileInfo from "../molecules/ProfileInfo";
import NotificationButton from "../molecules/NotificationButton";

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <ProfileInfo
        name="Sadek Hossen"
        email="sadekbranding@gmail.com"
      />

      <NotificationButton
        count={3}
        onPress={() =>
          Alert.alert(
            "Notifications",
            "You have 3 new notifications."
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
});