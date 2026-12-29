import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
 
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
 
export default function WeatherUnavailable() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const router = useRouter();
 
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text.main }]}>
        {t("weather.unavailableTitle")}
      </Text>
 
      <Text style={[styles.message, { color: colors.text.muted }]}>
        {t("weather.unavailableMessage")}
      </Text>
 
      <Pressable
        accessibilityRole="button"
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.buttonText}>{t("common.backToHome")}</Text>
      </Pressable>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    padding: 24,
  },
  title: { fontSize: 20, fontWeight: "700", textAlign: "center" },
  message: { fontSize: 14, textAlign: "center" },
  button: {
    minHeight: 46,
    justifyContent: "center",
    borderRadius: 10,
    paddingHorizontal: 20,
  },
  buttonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
});
 