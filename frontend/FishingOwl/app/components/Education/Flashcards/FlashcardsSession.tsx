import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import { useFetchFlashcards } from "@/app/hooks/useFetchFlashcards/useFetchFlashcards";
import { useFlashcards } from "../../../hooks/useFlashcards/useFlashcards";

import { getTranslation } from "@/app/utils/translation/getTranslation";

import type { FishFlashcard } from "@/app/types/flashcards";

import Flashcard from "./Flashcard";
import FlashcardsProgress from "./FlashcardsProgress";
import FlashcardsResult from "./FlashcardsResult";

export default function FlashcardsSession() {
  const { colors } = useTheme();
  const { language } = useLanguage();

  const {
    flashcards,
    loading,
    error,
  } = useFetchFlashcards();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
      </View>
    );
  }

  if (error || flashcards.length === 0) {
    return (
      <View style={styles.center}>
        <Text
          style={[
            styles.message,
            { color: colors.text.muted },
          ]}
        >
          {getTranslation(
            error
              ? "flashcards.error"
              : "flashcards.empty",
            language
          )}
        </Text>
      </View>
    );
  }

  return (
    <FlashcardsGame
      key={language}
      flashcards={flashcards}
    />
  );
}

type GameProps = {
  flashcards: FishFlashcard[];
};

function FlashcardsGame({
  flashcards,
}: GameProps) {
  const {
    currentCard,
    currentIndex,
    totalCards,
    revealed,
    isFinished,
    knownCount,
    unknownCount,
    skippedCount,
    revealCard,
    markAsKnown,
    markAsUnknown,
    skipCard,
    restart,
    repeatUnknown,
  } = useFlashcards(flashcards);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {isFinished ? (
        <FlashcardsResult
          knownCount={knownCount}
          unknownCount={unknownCount}
          skippedCount={skippedCount}
          totalCards={totalCards}
          onRestart={restart}
          onRepeat={repeatUnknown}
        />
      ) : currentCard ? (
        <>
          <FlashcardsProgress
            currentIndex={currentIndex}
            totalCards={totalCards}
          />

          <Flashcard
            key={currentCard.id}
            card={currentCard}
            revealed={revealed}
            onReveal={revealCard}
            onKnown={markAsKnown}
            onUnknown={markAsUnknown}
            onSkip={skipCard}
          />
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
    paddingTop: 16,
    paddingBottom: 36,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  message: {
    fontSize: 16,
    textAlign: "center",
  },
});