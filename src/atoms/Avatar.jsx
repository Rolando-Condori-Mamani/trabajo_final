import { View, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Avatar({ source }) {
  return (
    <View style={styles.container}>
      {source ? (
        <Image source={source} style={styles.image} />
      ) : (
        <Ionicons name="person" size={25} color="#475569" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#E8EDF2",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});