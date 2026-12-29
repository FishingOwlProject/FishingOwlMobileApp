
import { FishGetResponse } from "@/app/api/fish";
import { useFavorites } from "@/app/hooks/useFavorites/useFavorites";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { getBaseURL } from "@/app/utils/getBaseURL";

import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import FishDetailsHeader from "./FishDetailsHeader";
import FishInfoCard from "./FishInfoCard";

type FishParams = {
  id: string;
  fish?: string;
  fromFavorites?: string;
};

const normalizeParam = (param?: string | string[]) =>
  Array.isArray(param) ? param[0] : param;

const parseFishParam = (param?: string | string[]) => {
  const rawFish = normalizeParam(param);

  if (!rawFish) return undefined;

  try {
    return JSON.parse(rawFish) as FishGetResponse;
  } catch {
    return undefined;
  }
};

export default function FishDetails() {
  const params = useLocalSearchParams<FishParams>();
  const fromFavorites = params.fromFavorites === "true";

  const { languageCode } = useLanguage();
  const { colors } = useTheme();

  const fish = useMemo(
    () => parseFishParam(params.fish),
    [params.fish]
  );

  const fishId = Number(
    normalizeParam(params.id) ?? fish?.id
  );

  const {
    favorites,
    ready,
    toggleFavorite,
  } = useFavorites();

  const isFavorite = favorites.fish_ids.includes(fishId);

  const canToggleFavorite =
    ready &&
    Number.isSafeInteger(fishId) &&
    fishId > 0;

  const handleBack = () => {
    if (fromFavorites) {
      router.replace("/(tabs)/favorite/favorites");
    } else {
      router.back();
    }
  };

  const handleToggleFavorite = async () => {
    if (!canToggleFavorite || !fish) return;

    await toggleFavorite("fish", fishId, fish);
  };

  const imageUri = fish?.image
    ? `${getBaseURL()}${fish.image}`
    : undefined;

  return (
    <View style={styles.screen}>
      {!fish ? (
        <View style={styles.emptyContainer}>
          <Text
            style={[
              styles.emptyText,
              { color: colors.text.muted },
            ]}
          >
            {getTranslation(
              "fishDetails.noFishData",
              languageCode
            )}
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <FishDetailsHeader
            imageUri={imageUri}
            name={fish.name}
            latinName={fish.latinName}
            languageCode={languageCode}
            isFavorite={isFavorite}
            canToggleFavorite={canToggleFavorite}
            onBack={handleBack}
            onToggleFavorite={() => void handleToggleFavorite()}
          />

          <View style={styles.detailsContent}>
            <FishInfoCard
              isInvasive={fish.isInvasive}
              family={fish.family}
              habitatType={fish.habitatType}
              description={fish.description}
              minProtectionLength={fish.minProtectionLength}
              maxProtectionLength={fish.maxProtectionLength}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "transparent",
  },

  content: {
    paddingBottom: 32,
  },

  detailsContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
