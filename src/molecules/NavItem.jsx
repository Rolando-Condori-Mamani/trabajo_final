import { Pressable, StyleSheet } from "react-native";
import Icon from "../atoms/Icon";

export default function NavItem({
  icon,
  active,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.container}
    >
      <Icon
        name={icon}
        size={29}
        color={active ? "#25B568" : "#475467"}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 55,
  },
});
