import { StyleSheet, Text, View } from "react-native";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

type Props = {
  currentIndex: number;
  totalCards: number;
};

export default function FlashcardsProgress({
  currentIndex,
  totalCards,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const progress =
    totalCards > 0
      ? ((currentIndex + 1) / totalCards) * 100
      : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>
        {currentIndex + 1} / {totalCards}
      </Text>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%` },
          ]}
        />
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      gap: 10,
      marginBottom: 8,
    },

    counter: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.text.muted,
      textAlign: "center",
    },

    progressBackground: {
      width: "100%",
      height: 7,
      borderRadius: 10,
      backgroundColor: colors.border.card,
      overflow: "hidden",
    },

    progressFill: {
      height: "100%",
      borderRadius: 10,
      backgroundColor: colors.primary,
    },
  });