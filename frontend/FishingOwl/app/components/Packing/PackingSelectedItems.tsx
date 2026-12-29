
import {
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { AppColors } from "@/app/constants/theme";
import { PackingItemModalStyles } from "./PackingItemModal.styles";

type SelectedItem = {
  name: string;
  quantity: string;
};

type Props = {
  items: SelectedItem[];
  onRemove: (name: string) => void;
  onQuantityChange: (name: string, value: string) => void;
  colors: AppColors;
  styles: PackingItemModalStyles;
  isPolish: boolean;
};

export default function PackingSelectedItems({
  items,
  onRemove,
  onQuantityChange,
  colors,
  styles,
  isPolish,
}: Props) {
  if (items.length === 0) return null;

  return (
    <View style={styles.selectedSection}>
      <Text style={styles.selectedTitle}>
        {isPolish
          ? `Wybrane elementy (${items.length})`
          : `Selected items (${items.length})`}
      </Text>

      {items.map((item) => (
        <View
          key={item.name.toLowerCase()}
          style={styles.selectedCard}
        >
          <View style={styles.selectedHeader}>
            <Text style={styles.selectedName}>
              {item.name}
            </Text>

            <Pressable onPress={() => onRemove(item.name)}>
              <Ionicons
                name="close"
                size={20}
                color="#E05252"
              />
            </Pressable>
          </View>

          <View style={styles.selectedQuantityRow}>
            <Text style={styles.quantityLabel}>
              {isPolish ? "Ilość" : "Quantity"}
            </Text>

            <View style={styles.quantityControls}>
              <Pressable
                style={styles.quantityButton}
                onPress={() =>
                  onQuantityChange(
                    item.name,
                    String(Math.max(1, (Number(item.quantity) || 1) - 1))
                  )
                }
              >
                <Ionicons
                  name="remove"
                  size={17}
                  color={colors.primary}
                />
              </Pressable>

              <TextInput
                style={styles.quantityInput}
                value={item.quantity}
                onChangeText={(value) => {
                  if (/^\d*$/.test(value)) {
                    onQuantityChange(item.name, value);
                  }
                }}
                keyboardType="number-pad"
                selectTextOnFocus
              />

              <Pressable
                style={styles.quantityButton}
                onPress={() =>
                  onQuantityChange(
                    item.name,
                    String((Number(item.quantity) || 0) + 1)
                  )
                }
              >
                <Ionicons
                  name="add"
                  size={17}
                  color={colors.primary}
                />
              </Pressable>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
