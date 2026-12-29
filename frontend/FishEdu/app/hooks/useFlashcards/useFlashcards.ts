import { useState } from "react";
import type { FishFlashcard } from "@/app/types/flashcards";

function shuffleCards(cards: FishFlashcard[]) {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function useFlashcards(flashcards: FishFlashcard[]) {
  const [cards, setCards] = useState(() => shuffleCards(flashcards));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [unknownCards, setUnknownCards] = useState<FishFlashcard[]>([]);
  const [skippedCards, setSkippedCards] = useState<FishFlashcard[]>([]);

  const currentCard = cards[currentIndex];
  const totalCards = cards.length;
  const isFinished = currentIndex >= totalCards;
  const knownCount = currentIndex - unknownCards.length - skippedCards.length;

  function revealCard() {
    if (currentCard) setRevealed(true);
  }

  function nextCard() {
    setRevealed(false);
    setCurrentIndex(currentIndex + 1);
  }

  function markAsKnown() {
    if (!currentCard || !revealed) return;
    nextCard();
  }

  function markAsUnknown() {
    if (!currentCard || !revealed) return;
    setUnknownCards([...unknownCards, currentCard]);
    nextCard();
  }

  function skipCard() {
    if (!currentCard) return;
    setSkippedCards([...skippedCards, currentCard]);
    nextCard();
  }

  function startRound(items: FishFlashcard[]) {
    setCards(shuffleCards(items));
    setCurrentIndex(0);
    setRevealed(false);
    setUnknownCards([]);
    setSkippedCards([]);
  }

  function restart() {
    startRound(flashcards);
  }

  function repeatUnknown() {
    const remaining = [...unknownCards, ...skippedCards];
    if (remaining.length) startRound(remaining);
  }

  return {
    currentCard, currentIndex, totalCards, revealed, isFinished, knownCount,
    unknownCount: unknownCards.length,
    skippedCount: skippedCards.length,
    revealCard, markAsKnown, markAsUnknown, skipCard, restart, repeatUnknown,
  };
}
