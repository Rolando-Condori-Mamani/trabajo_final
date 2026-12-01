import { View, StyleSheet, Alert } from "react-native";
import SettingItem from "../molecules/SettingItem";

export default function SettingsCard() {
  const options = [
    {
      title: "Language",
      icon: "language-outline",
    },
    {
      title: "Feedback",
      icon: "chatbox-ellipses-outline",
    },
    {
      title: "Rate us",
      icon: "star-outline",
    },
    {
      title: "New Version",
      icon: "arrow-up-circle-outline",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.accountCard}>
        <SettingItem
          icon="person-circle-outline"
          title="Account setting"
          rightIcon="create-outline"
          onPress={() =>
            Alert.alert("Account setting")
          }
        />
      </View>

      <View style={styles.optionsCard}>
        {options.map((item) => (
          <SettingItem
            key={item.title}
            title={item.title}
            icon={item.icon}
            onPress={() =>
              Alert.alert(item.title)
            }
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  accountCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  optionsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
});