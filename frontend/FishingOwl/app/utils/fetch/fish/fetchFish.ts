import { FishGetResponse } from "@/app/api/fish";
import { LanguageCode } from "@/app/constants/language";
import {
  createCache,
  getCache,
  getCacheEntry,
  getCacheVersion,
  isCacheValid,
  saveCache,
} from "@/app/services/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchApi } from "../fetchApi";

export type FetchFishReturn = {
  fish: FishGetResponse[];
  isDataStale: boolean;
};

export const fetchFish = async (
  isConnected: boolean | undefined,
  name?: string
): Promise<FetchFishReturn> => {
  const version = getCacheVersion();

  const storedLanguage = await AsyncStorage.getItem("language");
  const language = (storedLanguage || "pl") as LanguageCode;

  const normalizedName = name?.trim().toLowerCase() ?? "";
  const nameIncluded = normalizedName.length > 0;

  const entry = getCacheEntry(await getCache<FishGetResponse>(), "fish", language);
  const localDataExists = Array.isArray(entry?.value);
  const localFish = entry?.value ?? [];
  const isDataStale = !isCacheValid(entry);

  const filterFish = (fish: FishGetResponse[]) =>
    nameIncluded
      ? fish.filter(item => (item.name ?? "").toLowerCase().includes(normalizedName))
      : fish;

  if ((localDataExists && !isDataStale) || isConnected === false) {
    return { fish: filterFish(localFish), isDataStale };
  }

  const queryParams = `language=${encodeURIComponent(language)}&publicationStatus=published`;

  const endpoint = nameIncluded
    ? `fish/search/${encodeURIComponent(normalizedName)}?${queryParams}`
    : `fish?${queryParams}`;

  try {
    const response: unknown = await fetchApi(endpoint);

    let fish: FishGetResponse[];

    if (Array.isArray(response)) {
      fish = response as FishGetResponse[];
    } else if (
      response &&
      typeof response === "object" &&
      "fish" in response &&
      Array.isArray(response.fish)
    ) {
      fish = response.fish as FishGetResponse[];
    } else {
      throw new Error("API returned an invalid fish response.");
    }

    if (!nameIncluded && version === getCacheVersion()) {
      const latest = await getCache<FishGetResponse>();
      await saveCache(createCache(latest, "fish", fish, language));
    }

    return { fish, isDataStale: false };
  } catch (error) {
    if (localDataExists) {
      return { fish: filterFish(localFish), isDataStale: true };
    }

    throw error;
  }
};