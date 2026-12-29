
import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

export default function PackingEmptyItems() {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const { languageCode } = useLanguage();

  return (
    <View style={styles.container}>
      <Ionicons
        name="file-tray-outline"
        size={46}
        color={colors.text.muted}
      />

      <Text style={styles.title}>
        {getTranslation("packing.emptyItemsTitle", languageCode)}
      </Text>

      <Text style={styles.description}>
        {getTranslation("packing.emptyItemsDescription", languageCode)}
      </Text>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 20,
      paddingBottom: 50,
    },
    title: {
      color: colors.text.main,
      fontSize: 17,
      fontWeight: "700",
      marginTop: 15,
      marginBottom: 7,
    },
    description: {
      color: colors.text.muted,
      fontSize: 14,
      textAlign: "center",
      lineHeight: 21,
    },
  });
