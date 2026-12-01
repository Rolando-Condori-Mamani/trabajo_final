import { Text as NativeText, StyleSheet } from "react-native";

export default function Text({
  children,
  size = 16,
  color = "#344054",
  weight = "400",
  style,
}) {
  return (
    <NativeText
      style={[
        styles.text,
        {
          fontSize: size,
          color: color,
          fontWeight: weight,
        },
        style,
      ]}
    >
      {children}
    </NativeText>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: "System",
  },
});