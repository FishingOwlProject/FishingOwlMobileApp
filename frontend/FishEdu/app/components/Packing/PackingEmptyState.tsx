
import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

type Props = {
  languageCode: any;
  loading: boolean;
};

export default function PackingEmptyState({ languageCode, loading }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  if (loading) {
    return (
      <Text style={styles.text}>
        {getTranslation("packing.loading", languageCode)}
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Ionicons
          name="file-tray-outline"
          size={48}
          color={colors.text.muted}
        />
      </View>

      <Text style={styles.title}>
        {getTranslation("packing.emptyTitle", languageCode)}
      </Text>

      <Text style={styles.text}>
        {getTranslation("packing.emptyDescription", languageCode)}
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
      paddingBottom: 70,
    },
    icon: {
      width: 94,
      height: 94,
      borderRadius: 30,
      backgroundColor: colors.background.card,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
    },
    title: {
      color: colors.text.main,
      fontSize: 18,
      fontWeight: "700",
      textAlign: "center",
      marginBottom: 9,
    },
    text: {
      color: colors.text.muted,
      fontSize: 14,
      textAlign: "center",
      lineHeight: 21,
    },
  });
