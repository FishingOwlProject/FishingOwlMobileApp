import { AppColors } from "@/app/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function DetailMetric({
  icon,
  label,
  value,
  colors,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  colors: AppColors;
}) {
  return (
    <View
      style={{
        width: "47%",
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
      }}
    >
      <Ionicons name={icon} size={20} color={colors.secondary} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.text.muted, fontSize: 11 }}>
          {label}
        </Text>
        <Text style={{ color: colors.text.main, fontWeight: "600" }}>
          {value}
        </Text>
      </View>
    </View>
  );
}
