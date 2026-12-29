import { useState } from "react";

import {
  ActivityIndicator,
  Image,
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
import { getBaseURL } from "@/app/utils/getBaseURL";

import type { FishFlashcard } from "@/app/types/flashcards";

type Props = {
  card: FishFlashcard;
  revealed: boolean;
  onReveal: () => void;
  onKnown: () => void;
  onUnknown: () => void;
  onSkip: () => void;
};

export default function Flashcard({
  card,
  revealed,
  onReveal,
  onKnown,
  onUnknown,
  onSkip,
}: Props) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const imageUrl = card.image.startsWith("http")
    ? card.image
    : getBaseURL() + card.image;

  const retryImage = () => {
    setImageError(false);
    setImageLoading(true);
    setAttempt((previous) => previous + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        {getTranslation("flashcards.question", language)}
      </Text>

      <Pressable
        style={styles.card}
        onPress={onReveal}
        disabled={revealed || imageLoading || imageError}
      >
        {!imageError && (
          <Image
            key={attempt}
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="contain"
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageError(true);
              setImageLoading(false);
            }}
          />
        )}

        {imageLoading && (
          <View style={styles.loading}>
            <ActivityIndicator
              size="large"
              color={colors.primary}
            />
          </View>
        )}

        {imageError && (
          <View style={styles.errorContainer}>
            <Ionicons
              name="image-outline"
              size={42}
              color={colors.text.muted}
            />

            <Text style={styles.errorText}>
              {getTranslation(
                "flashcards.imageError",
                language
              )}
            </Text>
          </View>
        )}

        {!imageError && !imageLoading && (
          <View style={styles.answerContainer}>
            {revealed ? (
              <Text style={styles.fishName}>
                {card.name}
              </Text>
            ) : (
              <>
                <Ionicons
                  name="eye-outline"
                  size={23}
                  color={colors.primary}
                />

                <Text style={styles.revealText}>
                  {getTranslation(
                    "flashcards.reveal",
                    language
                  )}
                </Text>
              </>
            )}
          </View>
        )}
      </Pressable>

      {imageError && (
        <View style={styles.actions}>
          <Pressable
            style={styles.retryButton}
            onPress={retryImage}
          >
            <Text style={styles.retryText}>
              {getTranslation(
                "flashcards.retry",
                language
              )}
            </Text>
          </Pressable>

          <Pressable
            style={styles.retryButton}
            onPress={onSkip}
          >
            <Text style={styles.retryText}>
              {getTranslation(
                "flashcards.skip",
                language
              )}
            </Text>
          </Pressable>
        </View>
      )}

      {revealed && !imageError && (
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.actionButton,
              styles.unknownButton,
              pressed && styles.pressed,
            ]}
            onPress={onUnknown}
          >
            <Ionicons
              name="close-circle-outline"
              size={25}
              color={colors.danger}
            />

            <Text style={styles.unknownText}>
              {getTranslation(
                "flashcards.unknown",
                language
              )}
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.actionButton,
              styles.knownButton,
              pressed && styles.pressed,
            ]}
            onPress={onKnown}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={25}
              color={colors.secondary}
            />

            <Text style={styles.knownText}>
              {getTranslation(
                "flashcards.known",
                language
              )}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      gap: 22,
    },

    question: {
      fontSize: 24,
      fontWeight: "700",
      color: colors.text.main,
      textAlign: "center",
    },

    card: {
      backgroundColor: colors.background.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.card,
      overflow: "hidden",
    },

    image: {
      width: "100%",
      aspectRatio: 2,
    },

    loading: {
      ...StyleSheet.absoluteFill,
      justifyContent: "center",
      alignItems: "center",
    },

    answerContainer: {
      minHeight: 80,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      padding: 16,
      gap: 10,
    },

    fishName: {
      fontSize: 24,
      fontWeight: "700",
      color: colors.text.main,
      textAlign: "center",
    },

    revealText: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.primary,
    },

    actions: {
      flexDirection: "row",
      gap: 12,
    },

    actionButton: {
      flex: 1,
      minHeight: 80,
      borderRadius: 16,
      borderWidth: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 12,
      gap: 6,
    },

    unknownButton: {
      backgroundColor: colors.background.dangerSoft,
      borderColor: colors.danger,
    },

    knownButton: {
      backgroundColor: colors.background.secondarySoft,
      borderColor: colors.secondary,
    },

    unknownText: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.danger,
      textAlign: "center",
    },

    knownText: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.secondary,
      textAlign: "center",
    },

    pressed: {
      opacity: 0.65,
    },

    errorContainer: {
      minHeight: 180,
      justifyContent: "center",
      alignItems: "center",
      gap: 12,
    },

    errorText: {
      color: colors.text.muted,
      fontSize: 15,
    },

    retryButton: {
      flex: 1,
      padding: 14,
      borderRadius: 12,
      alignItems: "center",
      backgroundColor: colors.background.primarySoft,
    },

    retryText: {
      color: colors.primary,
      fontWeight: "600",
      fontSize: 15,
    },
  });