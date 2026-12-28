
import { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

type PackingItemModalProps = {
  visible: boolean;
  editingItemId: string | null;
  initialName?: string;
  initialQuantity?: number;
  onClose: () => void;
  onSave: (name: string, quantity: number) => void;
};

export default function PackingItemModal({
  visible,
  editingItemId,
  initialName = "",
  initialQuantity = 1,
  onClose,
  onSave,
}: PackingItemModalProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const { languageCode } = useLanguage();


  const [itemName, setItemName] = useState(initialName);
  const [quantity, setQuantity] = useState(String(initialQuantity));

  useEffect(() => {
    if (visible) {
      setItemName(initialName);
      setQuantity(String(initialQuantity));
    }
  }, [visible, initialName, initialQuantity]);

  const handleSave = () => {
    const trimmedName = itemName.trim();
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      return;
    }

    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 1) {
      return;
    }

    onSave(trimmedName, parsedQuantity);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingItemId
                ? getTranslation("packing.editItem", languageCode)
                : getTranslation("packing.addItem", languageCode)}
            </Text>

            <Pressable onPress={onClose}>
              <Ionicons
                name="close"
                size={25}
                color={colors.text.muted}
              />
            </Pressable>
          </View>

          <Text style={styles.inputLabel}>{getTranslation("packing.itemName", languageCode)}</Text>

          <TextInput
            style={styles.input}
            placeholder={getTranslation("packing.itemNamePlaceholder", languageCode)}
            placeholderTextColor={colors.text.muted}
            value={itemName}
            onChangeText={setItemName}
            maxLength={60}
            autoFocus
          />

          <Text style={styles.inputLabel}>{getTranslation("packing.quantity", languageCode)}</Text>

          <TextInput
            style={styles.input}
            placeholder="1"
            placeholderTextColor={colors.text.muted}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
          />

          <Pressable
            style={styles.createButton}
            onPress={handleSave}
          >
            <Text style={styles.createButtonText}>
              {editingItemId
                ? getTranslation("packing.saveChanges", languageCode)
                : getTranslation("packing.addToList", languageCode)}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    modalContent: {
      width: "100%",
      maxWidth: 420,
      backgroundColor: colors.background.card,
      borderRadius: 20,
      padding: 22,
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 22,
    },
    modalTitle: {
      color: colors.text.main,
      fontSize: 21,
      fontWeight: "700",
    },
    inputLabel: {
      color: colors.text.main,
      fontSize: 14,
      fontWeight: "600",
      marginBottom: 8,
      marginTop: 12,
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border.card,
      borderRadius: 12,
      padding: 14,
      color: colors.text.main,
      fontSize: 15,
      backgroundColor: colors.background.app,
    },
    createButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 15,
      alignItems: "center",
      marginTop: 22,
    },
    createButtonText: {
      color: colors.text.onPrimary,
      fontSize: 15,
      fontWeight: "600",
    },
  });
