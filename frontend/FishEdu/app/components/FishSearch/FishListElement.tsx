
import { FishGetResponse } from "@/app/api/fish";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getBaseURL } from "@/app/utils/getBaseURL";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native"
import { Image } from "expo-image"
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";

type LocalProps = {
  fish: FishGetResponse;
  imageUrl?: string;
  name: string;
};

export default function FishListElement({
  fish,
  name,
  imageUrl,
}: LocalProps) {
  const { t } = useTranslation()

  const { colors } = useTheme();
  const styles = createStyles(colors);

  const handlePress = () => {
    router.push({
      pathname: "/fish/[id]",
      params: {
        id: String(fish.id),
        fish: JSON.stringify(fish),
      },
    });
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={{
          uri: imageUrl
            ? getBaseURL() + imageUrl
            : undefined,
        }}
        style={styles.image}
        contentFit="cover"
        contentPosition="left center"
      />

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text>

          <Text numberOfLines={1} style={styles.latinName}>
            {fish.latinName}
          </Text>
        </View>

        <Text numberOfLines={1} style={styles.family}>
          {fish.family}
        </Text>

        <View style={styles.bottomRow}>
          <View
            style={[
              styles.statusBadge,
              fish.isInvasive
                ? styles.invasiveBadge
                : styles.nativeBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                fish.isInvasive
                  ? styles.invasiveText
                  : styles.nativeText,
              ]}
            >
              {fish.isInvasive ? t('fishDetails.invasive') : t('fishDetails.native')}
            </Text>
          </View>

          <View style={styles.arrow}>
            <Text style={styles.arrowText}>›</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      minHeight: 116,
      padding: 9,
      gap: 13,
      backgroundColor: colors.background.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border.card,
      overflow: "hidden",
    },

    cardPressed: {
      opacity: 0.75,
      transform: [{ scale: 0.99 }],
    },

    image: {
      width: 110,
      height: 98,
      borderRadius: 10,
      backgroundColor: colors.background.secondarySoft,
    },

    content: {
      flex: 1,
      justifyContent: "center",
      gap: 5,
      minWidth: 0,
    },

    titleContainer: {
      gap: 1,
    },

    name: {
      color: colors.text.main,
      fontSize: 20,
      fontWeight: "700",
    },

    latinName: {
      color: colors.text.muted,
      fontSize: 12,
      fontStyle: "italic",
    },

    family: {
      color: colors.text.muted,
      fontSize: 13,
    },

    bottomRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 3,
    },

    statusBadge: {
      paddingHorizontal: 9,
      paddingVertical: 5,
      borderRadius: 20,
    },

    nativeBadge: {
      backgroundColor: colors.background.secondarySoft,
    },

    invasiveBadge: {
      backgroundColor: colors.background.dangerSoft,
    },

    statusText: {
      fontSize: 10,
      fontWeight: "600",
    },

    nativeText: {
      color: colors.secondary,
    },

    invasiveText: {
      color: colors.danger,
    },

    arrow: {
      width: 25,
      height: 25,
      alignItems: "center",
      justifyContent: "center",
    },

    arrowText: {
      color: colors.text.muted,
      fontSize: 27,
      lineHeight: 27,
    },
  });
