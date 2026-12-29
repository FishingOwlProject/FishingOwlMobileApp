
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

type Props = {
  visible: boolean;
  languageCode: any;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeletePackingItemModal({
  visible,
  languageCode,
  onCancel,
  onConfirm,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="trash-outline"
              size={30}
              color={colors.danger}
            />
          </View>

          <Text style={styles.title}>
            {getTranslation("packing.deleteItemTitle", languageCode)}
          </Text>

          <Text style={styles.description}>
            {getTranslation("packing.deleteItemConfirmation", languageCode)}
          </Text>

          <View style={styles.buttons}>
            <Pressable
              style={styles.cancelButton}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>
                {getTranslation("packing.cancel", languageCode)}
              </Text>
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={onConfirm}
            >
              <Text style={styles.deleteText}>
                {getTranslation("packing.delete", languageCode)}
              </Text>
            </Pressable>
          </View>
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
      maxWidth: 360,
      backgroundColor: colors.background.card,
      borderRadius: 20,
      padding: 24,
      alignItems: "center",
    },
    iconContainer: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.background.dangerSoft,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 18,
    },
    title: {
      color: colors.text.main,
      fontSize: 20,
      fontWeight: "700",
      textAlign: "center",
      marginBottom: 10,
    },
    description: {
      color: colors.text.muted,
      fontSize: 14,
      lineHeight: 21,
      textAlign: "center",
      marginBottom: 24,
    },
    buttons: {
      flexDirection: "row",
      width: "100%",
      gap: 12,
    },
    cancelButton: {
      flex: 1,
      paddingVertical: 13,
      borderRadius: 12,
      alignItems: "center",
      backgroundColor: colors.background.secondarySoft,
    },
    cancelText: {
      color: colors.text.main,
      fontSize: 14,
      fontWeight: "600",
    },
    deleteButton: {
      flex: 1,
      paddingVertical: 13,
      borderRadius: 12,
      alignItems: "center",
      backgroundColor: colors.danger,
    },
    deleteText: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "600",
    },
  });
