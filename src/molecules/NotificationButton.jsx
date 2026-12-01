import { View, Pressable, StyleSheet } from "react-native";
import Icon from "../atoms/Icon";
import Text from "../atoms/Text";

export default function NotificationButton({
  count,
  onPress,
}) {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
      accessibilityLabel="Notifications"
    >
      <Icon
        name="notifications-outline"
        size={21}
      />

      {count > 0 && (
        <View style={styles.badge}>
          <Text
            size={9}
            color="#FFFFFF"
            weight="600"
          >
            {count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: 25,
    backgroundColor: "#F7F7F7",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -1,
    right: 0,
    width: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: "#F23F42",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
});
