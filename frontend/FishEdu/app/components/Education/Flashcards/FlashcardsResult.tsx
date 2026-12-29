import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import { getTranslation } from "@/app/utils/translation/getTranslation";

type Props = {
  knownCount: number;
  unknownCount: number;
  skippedCount: number;
  totalCards: number;
  onRestart: () => void;
  onRepeat: () => void;
};

export default function FlashcardsResult({
  knownCount,
  unknownCount,
  skippedCount,
  totalCards,
  onRestart,
  onRepeat,
}: Props) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const isPerfect = knownCount === totalCards;

  const remainingCount = unknownCount + skippedCount;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons
          name={isPerfect ? "trophy" : "school-outline"}
          size={64}
          color={isPerfect ? colors.favorite : colors.primary}
        />

        <Text style={styles.title}>
          {getTranslation("flashcards.finished", language)}
        </Text>

        <Text style={styles.result}>
          {knownCount} / {totalCards}
        </Text>

        <Text style={styles.description}>
          {getTranslation("flashcards.result", language)}
        </Text>

        {isPerfect && (
          <Text style={styles.success}>
            {getTranslation("flashcards.perfect", language)}
          </Text>
        )}

        {skippedCount > 0 && (
          <Text style={styles.description}>
            {getTranslation("flashcards.skipped", language)}
            {" · "}
            {skippedCount}
          </Text>
        )}
      </View>

      {remainingCount > 0 && (
        <Pressable
          style={styles.primaryButton}
          onPress={onRepeat}
        >
          <Text style={styles.primaryText}>
            {getTranslation("flashcards.repeat", language)}
            {" ("}
            {remainingCount}
            {")"}
          </Text>
        </Pressable>
      )}

      <Pressable
        style={styles.secondaryButton}
        onPress={onRestart}
      >
        <Ionicons
          name="refresh-outline"
          size={22}
          color={colors.primary}
        />

        <Text style={styles.secondaryText}>
          {getTranslation("flashcards.restart", language)}
        </Text>
      </Pressable>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      gap: 16,
    },

    card: {
      backgroundColor: colors.background.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.card,
      alignItems: "center",
      padding: 28,
      gap: 14,
    },

    title: {
      fontSize: 24,
      fontWeight: "700",
      color: colors.text.main,
      textAlign: "center",
    },

    result: {
      fontSize: 42,
      fontWeight: "800",
      color: colors.primary,
    },

    description: {
      fontSize: 16,
      color: colors.text.muted,
      textAlign: "center",
    },

    success: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.secondary,
      textAlign: "center",
    },

    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: 14,
      padding: 16,
      alignItems: "center",
    },

    primaryText: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.text.onPrimary,
      textAlign: "center",
    },

    secondaryButton: {
      backgroundColor: colors.background.primarySoft,
      borderRadius: 14,
      padding: 16,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 8,
    },

    secondaryText: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.primary,
    },
  });