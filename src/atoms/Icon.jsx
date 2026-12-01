import { Ionicons } from "@expo/vector-icons";

export default function Icon({
  name,
  size = 22,
  color = "#344054",
}) {
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
    />
  );
}