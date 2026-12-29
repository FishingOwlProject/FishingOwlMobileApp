import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useFetchQuery } from "@/app/hooks/useFetchQuery/useFetchQuery";
import type { FishFlashcard } from "@/app/types/flashcards";

export const useFetchFlashcards = () => {
  const { language } = useLanguage();

  const {
    data,
    loading,
    error,
  } = useFetchQuery<FishFlashcard>({
    endpoint: "fish?publicationStatus=published",
    localStorageId: "fish_flashcards_v2",
    language,
  });

  const flashcards = data.filter(
    (fish) =>
      fish.image?.trim() &&
      fish.name?.trim()
  );

  return {
    flashcards,
    loading,
    error,
  };
};