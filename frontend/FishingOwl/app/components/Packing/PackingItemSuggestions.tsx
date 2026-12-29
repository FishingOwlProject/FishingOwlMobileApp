
import { useState } from "react";
import {
  Keyboard,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { PackingItemModalStyles } from "./PackingItemModal.styles";

type Props = {
  suggestions: string[];
  selectedItems: { name: string; quantity: string }[];
  onToggleItem: (name: string) => void;
  onAddManualItem: (name: string) => void;
  colors: AppColors;
  styles: PackingItemModalStyles;
  isPolish: boolean;
};

const INITIAL_VISIBLE_SUGGESTIONS = 5;

export default function PackingItemSuggestions({
  suggestions,
  selectedItems,
  onToggleItem,
  onAddManualItem,
  colors,
  styles,
  isPolish,
}: Props) {
  const [showAll, setShowAll] = useState(false);
  const [newItemName, setNewItemName] = useState("");

  const visibleSuggestions = showAll
    ? suggestions
    : suggestions.slice(0, INITIAL_VISIBLE_SUGGESTIONS);

  const handleAdd = () => {
    const name = newItemName.trim();

    if (!name) return;

    Keyboard.dismiss();
    onAddManualItem(name);
    setNewItemName("");
  };

  const isSelected = (name: string) =>
    selectedItems.some(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );

  return (
    <View>
      <Text style={styles.suggestionsTitle}>
        {isPolish ? "Wcześniej używane" : "Previously used"}
      </Text>

      <Text style={styles.suggestionsDescription}>
        {isPolish
          ? "Wybierz rzeczy, które chcesz dodać"
          : "Select the items you want to add"}
      </Text>

      <View style={styles.suggestionsList}>
        {visibleSuggestions.map((name) => {
          const selected = isSelected(name);

          return (
            <Pressable
              key={name.toLowerCase()}
              style={[
                styles.suggestionChip,
                selected && styles.suggestionChipSelected,
              ]}
              onPress={() => onToggleItem(name)}
            >
              <Text
                style={[
                  styles.suggestionText,
                  selected && styles.suggestionTextSelected,
                ]}
              >
                {name}
              </Text>

              <Ionicons
                name={selected ? "checkmark" : "add"}
                size={17}
                color={
                  selected ? colors.text.onPrimary : colors.primary
                }
              />
            </Pressable>
          );
        })}
      </View>

      {suggestions.length > INITIAL_VISIBLE_SUGGESTIONS && (
        <Pressable
          style={styles.expandButton}
          onPress={() => setShowAll((previous) => !previous)}
        >
          <Text style={styles.expandButtonText}>
            {showAll
              ? isPolish
                ? "Zwiń"
                : "Show less"
              : isPolish
                ? `Pokaż wszystkie (${suggestions.length})`
                : `Show all (${suggestions.length})`}
          </Text>

          <Ionicons
            name={showAll ? "chevron-up" : "chevron-down"}
            size={17}
            color={colors.primary}
          />
        </Pressable>
      )}

      <View style={styles.manualSection}>
        <Text style={styles.suggestionsTitle}>
          {isPolish ? "Dodaj nowy element" : "Add a new item"}
        </Text>

        <View style={styles.manualRow}>
          <TextInput
            style={[styles.input, styles.manualInput]}
            placeholder={isPolish ? "Nazwa elementu..." : "Item name..."}
            placeholderTextColor={colors.text.muted}
            value={newItemName}
            onChangeText={setNewItemName}
            onSubmitEditing={handleAdd}
            maxLength={60}
          />

          <Pressable
            style={styles.manualAddButton}
            onPress={handleAdd}
          >
            <Ionicons
              name="add"
              size={22}
              color={colors.text.onPrimary}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
