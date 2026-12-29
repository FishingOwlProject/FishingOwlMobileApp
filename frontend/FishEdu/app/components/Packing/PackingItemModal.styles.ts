
import { StyleSheet } from "react-native";
import { AppColors } from "@/app/constants/theme";

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor:  "rgba(80,80,80,0.20)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    modalContent: {
      width: "100%",
      maxWidth: 420,
      maxHeight: "85%",
      backgroundColor: colors.background.card,
      borderRadius: 20,
      padding: 22,
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18,
      flexShrink: 0,
    },
    modalTitle: {
      color: colors.text.main,
      fontSize: 21,
      fontWeight: "700",
    },
    scrollContent: {
      flexShrink: 1,
    },
    scrollContentContainer: {
      paddingBottom: 12,
    },
    suggestionsTitle: {
      color: colors.text.main,
      fontSize: 15,
      fontWeight: "700",
    },
    suggestionsDescription: {
      color: colors.text.muted,
      fontSize: 12,
      marginTop: 4,
      marginBottom: 12,
    },
    suggestionsList: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    suggestionChip: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      paddingHorizontal: 11,
      paddingVertical: 9,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.card,
      backgroundColor: colors.background.app,
    },
    suggestionChipSelected: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    suggestionText: {
      color: colors.text.main,
      fontSize: 13,
      fontWeight: "500",
    },
    suggestionTextSelected: {
      color: colors.text.onPrimary,
    },
    expandButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 7,
      paddingVertical: 12,
    },
    expandButtonText: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "600",
    },
    manualSection: {
      marginTop: 10,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: colors.border.card,
      gap: 10,
    },
    manualRow: {
      flexDirection: "row",
      gap: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border.card,
      borderRadius: 12,
      padding: 13,
      color: colors.text.main,
      fontSize: 14,
      backgroundColor: colors.background.app,
    },
    manualInput: {
      flex: 1,
    },
    manualAddButton: {
      width: 48,
      borderRadius: 12,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    selectedSection: {
      marginTop: 14,
      gap: 7,
    },
    selectedTitle: {
      color: colors.text.main,
      fontSize: 15,
      fontWeight: "700",
      marginBottom: 3,
    },
    selectedCard: {
      backgroundColor: colors.background.app,
      borderWidth: 1,
      borderColor: colors.border.card,
      borderRadius: 10,
      padding: 9,
    },
    selectedHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    selectedName: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "600",
      flex: 1,
    },
    selectedQuantityRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 7,
    },
    quantityLabel: {
      color: colors.text.muted,
      fontSize: 12,
    },
    quantityControls: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    quantityButton: {
      width: 28,
      height: 28,
      borderRadius: 8,
      backgroundColor: colors.background.card,
      borderWidth: 1,
      borderColor: colors.border.card,
      alignItems: "center",
      justifyContent: "center",
    },
    quantityInput: {
      width: 42,
      height: 28,
      padding: 0,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border.card,
      backgroundColor: colors.background.card,
      color: colors.text.main,
      fontSize: 14,
      fontWeight: "600",
      textAlign: "center",
    },
    inputLabel: {
      color: colors.text.main,
      fontSize: 14,
      fontWeight: "600",
      marginTop: 12,
      marginBottom: 8,
    },
    createButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 15,
      alignItems: "center",
      marginTop: 14,
      flexShrink: 0,
    },
    disabledButton: {
      opacity: 0.5,
    },
    createButtonText: {
      color: colors.text.onPrimary,
      fontSize: 15,
      fontWeight: "600",
    },
  });

export type PackingItemModalStyles = ReturnType<typeof createStyles>;
