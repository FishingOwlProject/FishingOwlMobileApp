
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

type Props = {
  visible: boolean;
  languageCode: any;
  listName: string;
  onChangeName: (value: string) => void;
  onClose: () => void;
  onCreate: () => void;
};

export default function CreatePackingListModal({
  visible,
  languageCode,
  listName,
  onChangeName,
  onClose,
  onCreate,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {getTranslation("packing.newList", languageCode)}
            </Text>

            <Pressable onPress={onClose}>
              <Ionicons
                name="close"
                size={25}
                color={colors.text.muted}
              />
            </Pressable>
          </View>

          <Text style={styles.label}>
            {getTranslation("packing.listName", languageCode)}
          </Text>

          <TextInput
            style={styles.input}
            placeholder={getTranslation("packing.namePlaceholder", languageCode)}
            placeholderTextColor={colors.text.muted}
            value={listName}
            onChangeText={onChangeName}
            maxLength={50}
            autoFocus
          />

          <Pressable style={styles.createButton} onPress={onCreate}>
            <Text style={styles.createButtonText}>
              {getTranslation("packing.createList", languageCode)}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    content: {
      width: "100%",
      maxWidth: 420,
      backgroundColor: colors.background.card,
      borderRadius: 20,
      padding: 22,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24,
    },
    title: {
      color: colors.text.main,
      fontSize: 21,
      fontWeight: "700",
    },
    label: {
      color: colors.text.main,
      fontSize: 14,
      fontWeight: "600",
      marginBottom: 9,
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
      marginTop: 20,
    },
    createButtonText: {
      color: colors.text.onPrimary,
      fontSize: 15,
      fontWeight: "600",
    },
  });
