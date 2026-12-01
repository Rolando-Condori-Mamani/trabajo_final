import { Pressable, StyleSheet } from "react-native";
import Text from "./Text";

export default function LogoutButton({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        pressed && { opacity: 0.7 },
      ]}
    >
      <Text
        size={16}
        color="#FFFFFF"
        weight="600"
      >
        Logout
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#F23F42",
    width: 115,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});