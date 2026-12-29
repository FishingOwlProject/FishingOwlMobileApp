
import { StyleSheet, Text, View } from "react-native";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

type PackingProgressProps = {
  packedCount: number;
  totalCount: number;
};

export default function PackingProgress({
  packedCount,
  totalCount,
}: PackingProgressProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const { languageCode } = useLanguage();

  const progress = totalCount > 0 ? packedCount / totalCount : 0;

  return (
    <View style={styles.progressCard}>
      <View style={styles.progressHeader}>
        <View>
          <Text style={styles.progressTitle}>
            {getTranslation("packing.packingProgress", languageCode)}
          </Text>

          <Text style={styles.progressSubtitle}>
            {getTranslation("packing.packedCount", languageCode)}{" "}
            {packedCount} {getTranslation("packing.of", languageCode)}{" "}
            {totalCount} {getTranslation("packing.itemsCount", languageCode)}
          </Text>
        </View>

        <Text style={styles.progressPercentage}>
          {Math.round(progress * 100)}%
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    progressCard: {
      backgroundColor: colors.background.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border.card,
      padding: 16,
      marginBottom: 24,
    },
    progressHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14,
    },
    progressTitle: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "700",
    },
    progressSubtitle: {
      color: colors.text.muted,
      fontSize: 13,
      marginTop: 5,
    },
    progressPercentage: {
      color: colors.primary,
      fontSize: 22,
      fontWeight: "700",
    },
    progressBackground: {
      height: 8,
      borderRadius: 10,
      backgroundColor: colors.background.secondarySoft,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      backgroundColor: colors.primary,
      borderRadius: 10,
    },
  });
