import type { ComponentRef } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import PackingItemSuggestions from "./PackingItemSuggestions";
import PackingSelectedItems from "./PackingSelectedItems";
import { createStyles } from "./PackingItemModal.styles";

type SelectedItem = {
  name: string;
  quantity: string;
};

type PackingItemModalProps = {
  visible: boolean;
  editingItemId: string | null;
  initialName?: string;
  initialQuantity?: number;
  previousItems: string[];
  currentItemNames: string[];
  onClose: () => void;
  onSave: (items: { name: string; quantity: number }[]) => void | Promise<void>;
};

export default function PackingItemModal({
  visible,
  editingItemId,
  initialName = "",
  initialQuantity = 1,
  previousItems,
  currentItemNames,
  onClose,
  onSave,
}: PackingItemModalProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const { languageCode } = useLanguage();
  const isPolish = languageCode === "pl";

  const scrollViewRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const selectedItemsRef = useRef<ComponentRef<typeof View>>(null);

  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setSelectedItems(
        editingItemId
          ? [{ name: initialName, quantity: String(initialQuantity) }]
          : []
      );
      setSaving(false);
    }
  }, [visible, editingItemId, initialName, initialQuantity]);

  const suggestions = useMemo(() => {
    const existingNames = new Set(
      currentItemNames.map((name) => name.trim().toLowerCase())
    );

    const uniqueNames = new Map<string, string>();

    previousItems.forEach((name) => {
      const trimmed = name.trim();
      const key = trimmed.toLowerCase();

      if (trimmed && !existingNames.has(key) && !uniqueNames.has(key)) {
        uniqueNames.set(key, trimmed);
      }
    });

    return Array.from(uniqueNames.values());
  }, [previousItems, currentItemNames]);

  const toggleItem = (name: string) => {
    setSelectedItems((previous) => {
      const exists = previous.some(
        (item) => item.name.toLowerCase() === name.toLowerCase()
      );

      if (exists) {
        return previous.filter(
          (item) => item.name.toLowerCase() !== name.toLowerCase()
        );
      }

      return [...previous, { name, quantity: "1" }];
    });
  };

  const addManualItem = (name: string) => {
    const alreadyExists = selectedItems.some(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) return;

    setSelectedItems((previous) => [
      ...previous,
      { name, quantity: "1" },
    ]);
  };

  const updateQuantity = (name: string, value: string) => {
    setSelectedItems((previous) =>
      previous.map((item) =>
        item.name.toLowerCase() === name.toLowerCase()
          ? { ...item, quantity: value }
          : item
      )
    );
  };

  const removeSelectedItem = (name: string) => {
    setSelectedItems((previous) =>
      previous.filter(
        (item) => item.name.toLowerCase() !== name.toLowerCase()
      )
    );
  };

  const handleSave = async () => {
    if (saving || selectedItems.length === 0) return;

    const preparedItems = selectedItems.map((item) => ({
      name: item.name.trim(),
      quantity: Number(item.quantity),
    }));

    const valid = preparedItems.every(
      (item) =>
        item.name.length > 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1
    );

    if (!valid) return;

    setSaving(true);

    try {
      await onSave(preparedItems);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingItemId
                ? getTranslation("packing.editItem", languageCode)
                : getTranslation("packing.addItems", languageCode)}
            </Text>

            <Pressable onPress={onClose} disabled={saving}>
              <Ionicons
                name="close"
                size={25}
                color={colors.text.muted}
              />
            </Pressable>
          </View>

          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollContent}
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator
            keyboardShouldPersistTaps="handled"
          >
            {editingItemId ? (
              <>
                <Text style={styles.inputLabel}>
                  {getTranslation("packing.itemName", languageCode)}
                </Text>

                <TextInput
                  style={styles.input}
                  value={selectedItems[0]?.name ?? ""}
                  onChangeText={(value) =>
                    setSelectedItems((previous) => [
                      {
                        name: value,
                        quantity: previous[0]?.quantity ?? "1",
                      },
                    ])
                  }
                  maxLength={60}
                />

                <Text style={styles.inputLabel}>
                  {getTranslation("packing.quantity", languageCode)}
                </Text>

                <TextInput
                  style={styles.input}
                  value={selectedItems[0]?.quantity ?? "1"}
                  onChangeText={(value) =>
                    setSelectedItems((previous) => [
                      {
                        name: previous[0]?.name ?? "",
                        quantity: value,
                      },
                    ])
                  }
                  keyboardType="number-pad"
                />
              </>
            ) : (
              <>
                <PackingItemSuggestions
                  suggestions={suggestions}
                  selectedItems={selectedItems}
                  onToggleItem={toggleItem}
                  onAddManualItem={addManualItem}
                  colors={colors}
                  styles={styles}
                  isPolish={isPolish}
                />

                <View
                  ref={selectedItemsRef}
                  onLayout={() => {
                    if (selectedItems.length > 0) {
                      selectedItemsRef.current?.measureLayout(
                        scrollViewRef.current as any,
                        (_x, y) => {
                          scrollViewRef.current?.scrollTo({
                            y: Math.max(0, y - 10),
                            animated: true,
                          });
                        },
                        () => {}
                      );
                    }
                  }}
                >
                  <PackingSelectedItems
                    items={selectedItems}
                    onRemove={removeSelectedItem}
                    onQuantityChange={updateQuantity}
                    colors={colors}
                    styles={styles}
                    isPolish={isPolish}
                  />
                </View>
              </>
            )}
          </ScrollView>

          <Pressable
            style={[
              styles.createButton,
              (saving || selectedItems.length === 0) &&
                styles.disabledButton,
            ]}
            onPress={handleSave}
            disabled={saving || selectedItems.length === 0}
          >
            <Text style={styles.createButtonText}>
              {saving
                ? getTranslation("packing.saving", languageCode)
                : editingItemId
                  ? getTranslation("packing.saveChanges", languageCode)
                  : `${getTranslation("packing.addSelected", languageCode)} (${selectedItems.length})`}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
