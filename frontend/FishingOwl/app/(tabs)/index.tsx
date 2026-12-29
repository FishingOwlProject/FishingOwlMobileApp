
import Container from "@/app/components/ui/Container";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import LocationGate from "../components/Weather/LocationGate";
import WeatherCardMain from "../components/Weather/WeatherCardMain";
import { useLanguage } from "../hooks/useLanguage/useLanguage";
import { getTranslation } from "../utils/translation/getTranslation";

export default function Index() {
  const { language } = useLanguage();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Container>
      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <View style={styles.header}>
            <Text style={styles.heading}>
              {getTranslation("home.welcome", language)}
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={getTranslation("tabs.settings", language)}
              onPress={() => router.push("/(tabs)/settings")}
              style={({ pressed }) =>[
                styles.settingsButton,
                pressed && { opacity: 0.6 },
              ]}
            >
              <Ionicons
              name="settings-outline"
              size={25}
              color={colors.text.main}
              />
            </Pressable>
          </View>
          
          <LocationGate>
            {(coords) => <WeatherCardMain {...coords} />}
          </LocationGate>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {getTranslation("home.explore", language)}
          </Text>

          <View style={styles.tilesContainer}>
            <ButtonRow>
              <Tile
                icon="fish"
                color={colors.primary}
                title={getTranslation("tabs.fishSearch", language)}
                onPress={() => router.push("/(tabs)/fish/search")}
              />

              <Tile
                icon="newspaper"
                color={colors.primary}
                title={getTranslation("tabs.articles", language)}
                onPress={() => router.push("/(tabs)/articles")}
              />
            </ButtonRow>

            <ButtonRow>
              <Tile
                icon="book"
                color={colors.primary}
                title={getTranslation("fishingMethods.title", language)}
                onPress={() => router.push("/(tabs)/fishingMethods")}
              />

              <Tile
                icon="water"
                color={colors.secondary}
                title={getTranslation("home.button.waterEtiquette", language)}
                onPress={() => router.push("/waterEtiquette")}
              />
            </ButtonRow>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {getTranslation("home.shortcuts", language)}
          </Text>

          <View style={styles.shortcutsRow}>
            <Pressable
              style={styles.smallButton}
              onPress={() =>
                router.push("/(tabs)/favorite/favorites")
              }
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="star"
                  size={28}
                  color={colors.favorite}
                />
              </View>

              <Text style={styles.featuredTitle}>
                {getTranslation("home.button.saved", language)}
              </Text>
            </Pressable>

            <Pressable
              style={styles.smallButton}
              onPress={() => router.push("/packing")}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="clipboard-outline"
                  size={28}
                  color={colors.primary}
                />
              </View>

              <Text style={styles.featuredTitle}>
                {getTranslation("home.button.packing", language)}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </Container>
  );
}

function ButtonRow({
  children,
}: {
  children: ReactNode;
}) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return <View style={styles.row}>{children}</View>;
}

type TileProps = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  color: string;
  title: string;
  onPress: () => void;
};

function Tile({
  icon,
  color,
  title,
  onPress,
}: TileProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Pressable
      style={styles.smallButton}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={25}
          color={color}
        />
      </View>

      <Text style={styles.buttonText}>
        {title}
      </Text>
    </Pressable>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    page: {
      flexGrow: 1,
      paddingBottom: 32,
      gap: 24,
      marginTop: 4
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: 8,
      paddingVertical: 16,
      gap: 12,
    },

    heading: {
      flex: 1,
      color: colors.text.main,
      fontSize: 32,
      fontWeight: "700",
    },

    settingsButton: {
      width: 46,
      height: 46,
      borderRadius: 23,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background.card,
      borderWidth: 1,
      borderColor: colors.border.card,
      shadowColor: colors.text.main,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2,
    },

    section: {
      gap: 12,
    },

    sectionTitle: {
      color: colors.text.main,
      fontSize: 22,
      fontWeight: "700",
    },

    tilesContainer: {
      gap: 12,
    },

    row: {
      flexDirection: "row",
      width: "100%",
      columnGap: 12,
    },

    shortcutsRow: {
      flexDirection: "row",
      width: "100%",
      gap: 12,
    },

    smallButton: {
      flex: 1,
      minWidth: 0,
      height: 124,
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderWidth: 1,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 8,
      paddingVertical: 12,
      shadowColor: colors.text.main,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2,
    },

    iconContainer: {
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 7,
    },

    featuredTitle: {
      color: colors.text.main,
      fontSize: 19,
      fontWeight: "600",
      textAlign: "center",
    },

    buttonText: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
      lineHeight: 21,
    },
    weatherCard: {
      marginBottom: 24
    }
  });
