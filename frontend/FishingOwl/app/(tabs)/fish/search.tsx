import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { FishGetResponse } from "@/app/api/fish";
import FishEmpty from "@/app/components/FishSearch/FishEmpty";
import FishList from "@/app/components/FishSearch/FishList";
import FishLoading from "@/app/components/FishSearch/FishLoading";
import BackButton from "@/app/components/ui/BackButton";
import Container from "@/app/components/ui/Container";

import { AppColors } from "@/app/constants/theme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { onCacheCleared } from "@/app/services/storage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import FishSearchInput from "@components/FishSearch/FishSearchInput";
import { fetchFish } from "@utils/fetch/fish/fetchFish";

import { useNetworkState } from "expo-network";
import { router, useFocusEffect } from "expo-router";

type FishFilter = "all" | "native" | "invasive";

export default function FishSearch() {
  const { language } = useLanguage();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [lastFishQuery, setLastFishQuery] = useState("");
  const [fish, setFish] = useState<FishGetResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeFilter, setActiveFilter] =
    useState<FishFilter>("all");

  const [selectedFamily, setSelectedFamily] =
    useState<string | null>(null);

  const [familyModalVisible, setFamilyModalVisible] =
    useState(false);

  const previousLanguage = useRef(language);
  const hasLoaded = useRef(false);
  const networkState = useNetworkState();

  // forget everything on screen when the cache is cleared
  useEffect(
    () =>
      onCacheCleared(() => {
        hasLoaded.current = false;
        setFish([]);
        setLoading(true);
        setLastFishQuery("");
        setActiveFilter("all");
        setSelectedFamily(null);
      }),
    []
  );

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const load = async () => {
        setLoading(true);

        try {
          const { fish } = await fetchFish(
            networkState.isConnected
          );

          if (!isActive) return;

          setFish(fish);
          previousLanguage.current = language;
          // an empty result is retried next time
          hasLoaded.current = fish.length > 0;
        } catch (error) {
          console.error("Loading fish failed:", error);
          if (isActive) {
            setFish([]);
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      if (
        previousLanguage.current !== language ||
        !hasLoaded.current
      ) {
        void load();
      }

      return () => {
        isActive = false;
      };
    }, [language, networkState.isConnected])
  );

  const families = useMemo(() => {
    return [...new Set(
      fish
        .map((item) => item.family?.trim())
        .filter((family): family is string => Boolean(family))
    )].sort((a, b) => a.localeCompare(b, language));
  }, [fish, language]);

  const filteredFish = useMemo(() => {
    return fish.filter((item) => {
      const matchesType =
        activeFilter === "all" ||
        (activeFilter === "native" && !item.isInvasive) ||
        (activeFilter === "invasive" && item.isInvasive);

      const matchesFamily =
        selectedFamily === null ||
        item.family === selectedFamily;

      return matchesType && matchesFamily;
    });
  }, [fish, activeFilter, selectedFamily]);

  function handleBack(): void {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  }

  const renderFilter = (
    filter: FishFilter,
    label: string
  ) => {
    const isActive = activeFilter === filter;

    return (
      <Pressable
        key={filter}
        onPress={() => setActiveFilter(filter)}
        style={[
          styles.filter,
          isActive && (
            filter === "all"
              ? styles.filterAllActive
              : filter === "invasive"
                ? styles.filterInvasiveActive
                : styles.filterNativeActive
          ),
        ]}
        accessibilityRole="button"
        accessibilityState={{ selected: isActive }}
      >
        <Text
          style={[
            styles.filterText,
            isActive && (
              filter === "all"
                ? styles.filterTextAllActive
                : filter === "invasive"
                  ? styles.filterTextInvasiveActive
                  : styles.filterTextNativeActive
            ),
          ]}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <Container>
      <View style={styles.backButtonContainer}>
        <BackButton
          variant="text"
          label={getTranslation("common.back", language)}
          onPress={handleBack}
        />
      </View>

      <View style={styles.page}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>
            {getTranslation("fishSearch.results", language)}
          </Text>
        </View>

        <FishSearchInput
          lastFishQuery={lastFishQuery}
          setLastFishQuery={setLastFishQuery}
          setFish={setFish}
        />

        <View style={styles.filterList}>
          {renderFilter(
            "all",
            getTranslation("fishSearch.filterAll", language)
          )}
          {renderFilter(
            "native",
            getTranslation("fishSearch.filterNative", language)
          )}
          {renderFilter(
            "invasive",
            getTranslation("fishSearch.filterInvasive", language)
          )}
        </View>

        <Pressable
          style={styles.familyButton}
          onPress={() => setFamilyModalVisible(true)}
        >
          <View>
            <Text style={styles.familyLabel}>
              {getTranslation("fishSearch.familyLabel", language)}
            </Text>

            <Text style={styles.familyValue}>
              {selectedFamily ?? getTranslation("fishSearch.allFamilies", language)}
            </Text>
          </View>

          <Text style={styles.familyArrow}>⌄</Text>
        </Pressable>

        <Modal
          visible={familyModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setFamilyModalVisible(false)}
        >
          <Pressable
            style={styles.modalBackground}
            onPress={() => setFamilyModalVisible(false)}
          >
            <Pressable
              style={styles.familyModal}
              onPress={(event) => event.stopPropagation()}
            >
              <Text style={styles.modalTitle}>
                {getTranslation("fishSearch.chooseFamily", language)}
              </Text>

              <FlatList
                data={families}
                keyExtractor={(item) => item}
                ListHeaderComponent={
                  <Pressable
                    style={styles.familyOption}
                    onPress={() => {
                      setSelectedFamily(null);
                      setFamilyModalVisible(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.familyOptionText,
                        selectedFamily === null &&
                          styles.selectedFamilyText,
                      ]}
                    >
                      {getTranslation("fishSearch.allFamilies", language)}
                    </Text>

                    {selectedFamily === null && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </Pressable>
                }
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.familyOption}
                    onPress={() => {
                      setSelectedFamily(item);
                      setFamilyModalVisible(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.familyOptionText,
                        selectedFamily === item &&
                          styles.selectedFamilyText,
                      ]}
                    >
                      {item}
                    </Text>

                    {selectedFamily === item && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </Pressable>
                )}
              />
            </Pressable>
          </Pressable>
        </Modal>

        {loading ? (
          <FishLoading language={language} />
        ) : null}

        {!loading && filteredFish.length === 0 ? (
          <FishEmpty />
        ) : null}

        {!loading && filteredFish.length > 0 ? (
          <FishList fish={filteredFish} />
        ) : null}
      </View>
    </Container>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    page: {
      flex: 1,
      gap: 10,
      paddingBottom: 20,
    },

    resultsHeader: {
      marginTop: 0,
      marginBottom: 0,
    },

    resultsTitle: {
      color: colors.text.main,
      fontSize: 25,
      fontWeight: "700",
      textAlign: "center",
      paddingBottom: 4,
    },

    backButtonContainer: {
      marginTop: -8,
    },

    filterList: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 7,
    },

    filter: {
      backgroundColor: colors.background.card,
      borderColor: colors.border.subtle,
      borderRadius: 20,
      borderWidth: 1,
      paddingHorizontal: 12,
      paddingVertical: 6,
    },

    filterAllActive: {
      backgroundColor: colors.background.primarySoft,
      borderColor: colors.primary,
    },

    filterNativeActive: {
      backgroundColor: colors.background.secondarySoft,
      borderColor: colors.secondary,
    },

    filterInvasiveActive: {
      backgroundColor: colors.background.dangerSoft,
      borderColor: colors.danger,
    },

    filterText: {
      color: colors.text.muted,
      fontSize: 12,
      fontWeight: "600",
    },

    filterTextAllActive: {
      color: colors.primary,
    },

    filterTextNativeActive: {
      color: colors.secondary,
    },

    filterTextInvasiveActive: {
      color: colors.danger,
    },

    familyButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.background.card,
      borderColor: colors.border.subtle,
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 7,
    },

    familyLabel: {
      color: colors.text.muted,
      fontSize: 10,
      marginBottom: 1,
    },

    familyValue: {
      color: colors.text.main,
      fontSize: 13,
      fontWeight: "600",
    },

    familyArrow: {
      color: colors.text.muted,
      fontSize: 22,
    },

    modalBackground: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
    },

    familyModal: {
      width: "100%",
      maxHeight: "70%",
      backgroundColor: colors.background.card,
      borderRadius: 18,
      padding: 18,
    },

    modalTitle: {
      color: colors.text.main,
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 12,
    },

    familyOption: {
      minHeight: 44,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.subtle,
    },

    familyOptionText: {
      color: colors.text.main,
      fontSize: 14,
    },

    selectedFamilyText: {
      color: colors.primary,
      fontWeight: "700",
    },

    checkmark: {
      color: colors.primary,
      fontSize: 18,
      fontWeight: "700",
    },
  });