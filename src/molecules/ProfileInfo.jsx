import { View, StyleSheet } from "react-native";
import Avatar from "../atoms/Avatar";
import Text from "../atoms/Text";

export default function ProfileInfo({
  name,
  email,
  image,
}) {
  return (
    <View style={styles.container}>
      <Avatar source={image} />

      <View style={styles.information}>
        <Text size={16} weight="600">
          {name}
        </Text>

        <Text size={10} color="#667085">
          {email}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  information: {
    marginLeft: 14,
    flex: 1,
    gap: 3,
  },
});
