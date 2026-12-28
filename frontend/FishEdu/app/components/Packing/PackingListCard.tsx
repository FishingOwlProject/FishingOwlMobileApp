
import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import type { PackingList } from "@/app/(tabs)/packing";

type Props = {
  item: PackingList;
  languageCode: any;
  onPress: () => void;
  onDelete: () => void;
};

export default function PackingListCard({
  item,
  languageCode,
  onPress,
  onDelete,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const packedCount = item.items.filter(
    (element) => element.isPacked
  ).length;

  const totalCount = item.items.length;
  const progress = totalCount > 0 ? packedCount / totalCount : 0;

  return (
    <Pressable style={styles.listCard} onPress={onPress}>
      <View style={styles.cardTop}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="briefcase-outline"
            size={23}
            color={colors.primary}
          />
        </View>

        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>{item.name}</Text>

          <Text style={styles.cardSubtitle}>
            {totalCount}{" "}
            {getTranslation(
              totalCount === 1 ? "packing.item" : "packing.items",
              languageCode
            )}
          </Text>
        </View>

        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            onDelete();
          }}
          hitSlop={10}
          style={styles.deleteButton}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color={colors.danger}
          />
        </Pressable>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressLabels}>
          <Text style={styles.progressText}>
            {getTranslation("packing.packed", languageCode)}: {packedCount}/{totalCount}
          </Text>

          <Text style={styles.progressText}>
            {Math.round(progress * 100)}%
          </Text>
        </View>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress * 100}%` },
            ]}
          />
        </View>
      </View>

      <View style={styles.cardBottom}>
        <Text style={styles.openText}>
          {getTranslation("packing.open", languageCode)}
        </Text>

        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.primary}
        />
      </View>
    </Pressable>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    listCard: {
      backgroundColor: colors.background.card,
      borderRadius: 18,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border.card,
    },
    cardTop: {
      flexDirection: "row",
      alignItems: "center",
    },
    iconContainer: {
      width: 46,
      height: 46,
      borderRadius: 14,
      backgroundColor: colors.background.primarySoft,
      alignItems: "center",
      justifyContent: "center",
    },
    cardTitleContainer: {
      flex: 1,
      marginLeft: 12,
    },
    cardTitle: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "700",
    },
    cardSubtitle: {
      color: colors.text.muted,
      fontSize: 13,
      marginTop: 4,
    },
    deleteButton: {
      padding: 7,
      marginRight: -7,
      marginLeft: 6,
    },
    progressSection: {
      marginTop: 20,
    },
    progressLabels: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    progressText: {
      color: colors.text.muted,
      fontSize: 12,
    },
    progressBackground: {
      height: 7,
      backgroundColor: colors.background.secondarySoft,
      borderRadius: 10,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      backgroundColor: colors.primary,
      borderRadius: 10,
    },
    cardBottom: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 15,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border.card,
    },
    openText: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "600",
    },
  });
