import type {
  FishingMethodDetailsData,
} from "@/app/types/fishingMethods";

import { useFetchFishingMethods } from "../useFetchFishingMethods/useFetchFishingMethods";
import { useFetchFishingTechniques } from "../useFetchFishingTechniques/useFetchFishingTechniques";

export const useFetchFishingMethodDetails = (
  id: number | null
) => {
  const {
    data: methods,
    error: methodsError,
    loading: methodsLoading,
    refetch: refetchMethods,
  } = useFetchFishingMethods();

  const {
    data: techniques,
    error: techniquesError,
    loading: techniquesLoading,
    refetch: refetchTechniques,
  } = useFetchFishingTechniques();

  const method = methods.find(
    (item) => item.id === id
  );

  const methodTechniques = techniques.filter(
    (technique) => technique.fishingMethodId === id
  );

  const data: FishingMethodDetailsData | null = method
    ? {
        ...method,
        techniques: methodTechniques,
      }
    : null;

  const loading =
    methodsLoading || techniquesLoading;

  const error =
    methodsError || techniquesError;

  const refetch = () => {
    refetchMethods();
    refetchTechniques();
  };

  return {
    data,
    error,
    loading,
    refetch,
  };
};