
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";

export default function CacheClearedBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { t } = useTranslation();

  if (dismissed) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.banner}
        onPress={() => setDismissed(true)}
        accessibilityRole="button"
        accessibilityLabel={t("dismissCacheNotification")}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✓</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>
            {t("cacheCleared")}
          </Text>

          <Text style={styles.description}>
            {t("cacheClearedDescription")}
          </Text>
        </View>

        <Text style={styles.close}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 8,
    zIndex: 999,
  },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D1EEDB",
    borderColor: "#75C995",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#269B57",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 17,
  },
  textContainer: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#155B32",
  },
  description: {
    fontSize: 12,
    lineHeight: 17,
    color: "#155B32",
  },
  close: {
    fontSize: 16,
    color: "#155B32",
    padding: 4,
  },
});
