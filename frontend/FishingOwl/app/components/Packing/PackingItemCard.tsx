
import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { PackingItem } from "@/app/types/packing";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

type PackingItemCardProps = {
  item: PackingItem;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function PackingItemCard({
  item,
  onToggle,
  onEdit,
  onDelete,
}: PackingItemCardProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const { languageCode } = useLanguage();

  return (
    <View
      style={[
        styles.itemCard,
        item.isPacked && styles.packedCard,
      ]}
    >
      <Pressable
        style={styles.checkbox}
        onPress={onToggle}
      >
        <Ionicons
          name={item.isPacked ? "checkbox" : "square-outline"}
          size={25}
          color={
            item.isPacked
              ? colors.primary
              : colors.text.muted
          }
        />
      </Pressable>

      <Pressable
        style={styles.itemInfo}
        onPress={onToggle}
      >
        <Text
          style={[
            styles.itemName,
            item.isPacked && styles.packedText,
          ]}
        >
          {item.name}
        </Text>

        <Text style={styles.itemQuantity}>
          {getTranslation("packing.quantity", languageCode)}: {item.quantity}
        </Text>
      </Pressable>

      <Pressable
        style={styles.actionButton}
        onPress={onEdit}
      >
        <Ionicons
          name="create-outline"
          size={20}
          color={colors.primary}
        />
      </Pressable>

      <Pressable
        style={styles.actionButton}
        onPress={onDelete}
      >
        <Ionicons
          name="trash-outline"
          size={20}
          color={colors.danger}
        />
      </Pressable>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    itemCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background.card,
      borderWidth: 1,
      borderColor: colors.border.card,
      borderRadius: 14,
      padding: 12,
    },
    packedCard: {
      opacity: 0.7,
    },
    checkbox: {
      padding: 4,
    },
    itemInfo: {
      flex: 1,
      marginLeft: 9,
    },
    itemName: {
      color: colors.text.main,
      fontSize: 15,
      fontWeight: "600",
    },
    packedText: {
      textDecorationLine: "line-through",
      color: colors.text.muted,
    },
    itemQuantity: {
      color: colors.text.muted,
      fontSize: 12,
      marginTop: 4,
    },
    actionButton: {
      padding: 7,
    },
  });
