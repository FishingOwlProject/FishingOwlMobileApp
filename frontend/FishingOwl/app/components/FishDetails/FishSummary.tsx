
import { AppColors } from "@/app/constants/theme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import Ionicons from "@expo/vector-icons/Ionicons";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

type Props = {
  isInvasive: boolean;
  family: string;
  habitatType: string;
  description: string;
};

type InfoTileProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
};

function InfoTile({ icon, label, value }: InfoTileProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.infoTile}>
      <View style={styles.infoIcon}>
        <Ionicons
          name={icon}
          size={21}
          color={colors.primary}
        />
      </View>

      <Text style={styles.infoLabel}>{label}</Text>

      <Text numberOfLines={2} style={styles.infoValue}>
        {value}
      </Text>
    </View>
  );
}

export default function FishSummary({
  isInvasive,
  family,
  habitatType,
  description,
}: Props) {
  const { colors } = useTheme();
  const { languageCode } = useLanguage();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.statusBadge,
          isInvasive
            ? styles.invasiveBadge
            : styles.nativeBadge,
        ]}
      >
        <Ionicons
          name={
            isInvasive
              ? "alert-circle-outline"
              : "leaf-outline"
          }
          size={16}
          color={isInvasive ? colors.danger : colors.primary}
        />

        <Text
          style={[
            styles.statusText,
            {
              color: isInvasive
                ? colors.danger
                : colors.primary,
            },
          ]}
        >
          {getTranslation(
            isInvasive
              ? "fishDetails.invasive"
              : "fishDetails.native",
            languageCode
          )}
        </Text>
      </View>

      <View style={styles.infoGrid}>
        <InfoTile
          icon="fish-outline"
          label={getTranslation(
            "fishDetails.family",
            languageCode
          )}
          value={family}
        />

        <InfoTile
          icon="water-outline"
          label={getTranslation(
            "fishDetails.habitat",
            languageCode
          )}
          value={habitatType}
        />
      </View>


      <View style={styles.mainCard}>
        <View style={styles.cardHeading}>
          <View style={styles.headingIcon}>
            <Ionicons
              name="document-text-outline"
              size={22}
              color={colors.primary}
            />
          </View>

          <Text style={styles.cardTitle}>
            {getTranslation(
              "common.description",
              languageCode
            )}
          </Text>
        </View>

        <Text style={styles.description}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      gap: 14,
    },

    statusBadge: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
    },

    nativeBadge: {
      backgroundColor: colors.background.primarySoft,
    },

    invasiveBadge: {
      backgroundColor: colors.background.dangerSoft,
    },

    statusText: {
      fontSize: 13,
      fontWeight: "700",
    },

    infoGrid: {
      flexDirection: "row",
      gap: 10,
    },

    infoTile: {
      flex: 1,
      minHeight: 116,
      padding: 13,
      borderRadius: 15,
      backgroundColor: colors.background.card,
      borderWidth: 1,
      borderColor: colors.border.card,
      gap: 5,
    },

    infoIcon: {
      marginBottom: 2,
    },

    infoLabel: {
      color: colors.text.muted,
      fontSize: 12,
    },

    infoValue: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "700",
    },

    mainCard: {
      padding: 17,
      borderRadius: 16,
      backgroundColor: colors.background.card,
      borderWidth: 1,
      borderColor: colors.border.card,
      gap: 13,
    },

    cardHeading: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },

    headingIcon: {
      width: 38,
      height: 38,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background.primarySoft,
    },

    cardTitle: {
      color: colors.text.main,
      fontSize: 19,
      fontWeight: "700",
    },

    description: {
      color: colors.text.main,
      fontSize: 15,
      lineHeight: 23,
    },
  });
