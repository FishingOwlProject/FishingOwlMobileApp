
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
  minProtectionLength: number | null;
  maxProtectionLength: number | null;
};

export default function FishInfoCard({
  isInvasive,
  family,
  habitatType,
  description,
  minProtectionLength,
  maxProtectionLength,
}: Props) {
  const { colors } = useTheme();
  const { languageCode } = useLanguage();

  const styles = createStyles(colors);

  const statusLabel = getTranslation(
    isInvasive
      ? "fishDetails.invasive"
      : "fishDetails.native",
    languageCode
  );

  const hasProtection =
    minProtectionLength !== null ||
    maxProtectionLength !== null;

  const protectionNone = getTranslation(
    "fishDetails.protectionLength.none",
    languageCode
  );

  return (
    <View style={styles.card}>
      <View style={styles.statusRow}>
        <Ionicons
          name={isInvasive ? "alert-circle-outline" : "leaf-outline"}
          size={21}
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
          {statusLabel}
        </Text>
      </View>

      <View style={styles.divider} />

      <InfoSection
        title={getTranslation(
          "fishDetails.family",
          languageCode
        )}
        icon="git-branch-outline"
        value={family}
        styles={styles}
      />

      <View style={styles.divider} />

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={colors.primary}
          />

          <Text style={styles.sectionTitle}>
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

      <View style={styles.divider} />
      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons
            name="water-outline"
            size={20}
            color={colors.primary}
          />

          <Text style={styles.sectionTitle}>
            {getTranslation(
              "fishDetails.habitat",
              languageCode
            )}
          </Text>
        </View>

        <Text style={styles.description}>
          {habitatType}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons
            name="shield-checkmark-outline"
            size={20}
            color={colors.primary}
          />

          <Text style={styles.sectionTitle}>
            {getTranslation(
              "fishDetails.protectionInPoland",
              languageCode
            )}
          </Text>
        </View>

        {hasProtection ? (
          <View style={styles.protectionValues}>
            {minProtectionLength !== null && (
              <View style={styles.protectionRow}>
                <Text style={styles.protectionLabel}>
                  {getTranslation(
                    "fishDetails.minProtectionLength",
                    languageCode
                  )}
                </Text>

                <Text style={styles.protectionValue}>
                  {minProtectionLength} cm
                </Text>
              </View>
            )}

            {maxProtectionLength !== null && (
              <View style={styles.protectionRow}>
                <Text style={styles.protectionLabel}>
                  {getTranslation(
                    "fishDetails.maxProtectionLength",
                    languageCode
                  )}
                </Text>

                <Text style={styles.protectionValue}>
                  {maxProtectionLength} cm
                </Text>
              </View>
            )}
          </View>
        ) : (
          <Text style={styles.description}>
            {protectionNone}
          </Text>
        )}
      </View>
    </View>
  );
}

type InfoSectionProps = {
  title: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  value: string;
  styles: ReturnType<typeof createStyles>;
};

function InfoSection({
  title,
  icon,
  value,
  styles,
}: InfoSectionProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeading}>
        <Ionicons
          name={icon}
          size={20}
          color={colors.primary}
        />

        <Text style={styles.sectionTitle}>
          {title}
        </Text>
      </View>

      <Text style={styles.description}>
        {value}
      </Text>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderWidth: 1,
      borderRadius: 18,
      padding: 20,
      gap: 22,
    },

    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
    },

    statusText: {
      fontSize: 15,
      fontWeight: "700",
    },

    divider: {
      height: 1,
      backgroundColor: colors.border.subtle,
    },

    section: {
      gap: 10,
    },

    sectionHeading: {
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
    },

    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: colors.text.main,
    },

    description: {
      fontSize: 14,
      lineHeight: 22,
      color: colors.text.muted,
    },

    protectionValues: {
      gap: 12,
    },

    protectionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 12,
    },

    protectionLabel: {
      flex: 1,
      fontSize: 14,
      lineHeight: 21,
      color: colors.text.muted,
    },

    protectionValue: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.text.main,
    },
  });
