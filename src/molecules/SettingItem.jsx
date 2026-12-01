import { Pressable, StyleSheet } from "react-native";
import Icon from "../atoms/Icon";
import Text from "../atoms/Text";

export default function SettingItem({
  icon,
  title,
  rightIcon = "chevron-forward",
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && { opacity: 0.5 },
      ]}
    >
      <Icon name={icon} size={20} />

      <Text size={17} style={styles.title}>
        {title}
      </Text>

      <Icon
        name={rightIcon}
        size={17}
        color="#98A2B3"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 43,
    paddingHorizontal: 5,
  },
  title: {
    flex: 1,
    marginLeft: 20,
  },
});
