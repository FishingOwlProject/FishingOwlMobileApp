import type { EducationLevel } from "@/app/api/education";

import BackButton from "@/app/components/ui/BackButton";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import EducationLevelFilters from "@/app/components/Education/EducationLevelFilters";
import EducationMaterialList from "@/app/components/Education/EducationMaterialList";
import EducationSearchInput from "@/app/components/Education/EducationSearchInput";

import EducationTypeTabs, {
  type EducationTab,
} from "@/app/components/Education/EducationTypeTabs";

import FlashcardsSession from "@/app/components/Education/Flashcards/FlashcardsSession";

import Container from "@/app/components/ui/Container";

import { AppColors } from "@/app/constants/theme";

import { useEducationFavorites } from "@/app/hooks/useEducationFavorites/useEducationFavorites";
import { useFetchEducationMaterials } from "@/app/hooks/useFetchEducationMaterials/useFetchEducationMaterials";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

import { useState } from "react";
import { StyleSheet, View } from "react-native";

type MaterialFilters = {
  type: Exclude<EducationTab, "flashcards">;
  level: EducationLevel | "all";
  search: string;
};

function EducationMaterials({
  type,
  level,
  search,
}: MaterialFilters) {
  const { language } = useLanguage();

  const { data, loading, error } =
    useFetchEducationMaterials({
      language,
      type,
      level,
      search,
    });

  const { favoriteIds } = useEducationFavorites();

  return (
    <EducationMaterialList
      data={data}
      loading={loading}
      error={error}
      favoriteIds={favoriteIds}
    />
  );
}

export default function Education() {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const [type, setType] =
    useState<EducationTab>("all");

  const [level, setLevel] =
    useState<EducationLevel | "all">("all");

  const [search, setSearch] = useState("");

  return (
    <Container>
      <View style={styles.screen}>
        <View style={styles.page}>
          {type === "flashcards" ? (
            <BackButton
              variant="text"
              label={getTranslation("common.back", language)}
              onPress={() => setType("all")}
            />
          ) : (
            <EducationSearchInput
              value={search}
              onChangeText={setSearch}
            />
          )}

          <EducationTypeTabs
            value={type}
            onChange={setType}
          />

          {type === "flashcards" ? (
            <FlashcardsSession key={language} />
          ) : (
            <>
              <EducationLevelFilters
                value={level}
                onChange={setLevel}
              />

              <EducationMaterials
                type={type}
                level={level}
                search={search}
              />
            </>
          )}
        </View>
      </View>
    </Container>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: {
      backgroundColor: colors.background.app,
      flex: 1,
    },

    page: {
      flex: 1,
      gap: 14,
    },
  });