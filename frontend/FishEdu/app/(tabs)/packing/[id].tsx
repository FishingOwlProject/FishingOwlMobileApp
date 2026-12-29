
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

import Container from "@/app/components/ui/Container";
import BackButton from "@/app/components/ui/BackButton";

import PackingProgress from "@/app/components/Packing/PackingProgress";
import PackingItemCard from "@/app/components/Packing/PackingItemCard";
import PackingItemModal from "@/app/components/Packing/PackingItemModal";
import PackingEmptyItems from "@/app/components/Packing/PackingEmptyItems";
import DeletePackingItemModal from "@/app/components/Packing/DeletePackingItemModal";

import { usePackingList } from "@/app/hooks/usePackingList/usePackingList";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import { PackingItem } from "@/app/types/packing";

export default function PackingListDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { colors } = useTheme();
  const { languageCode } = useLanguage();

  const styles = createStyles(colors);

  const {
    list,
    loading,
    previousItems,
    addItem,
    addItems,
    editItem,
    togglePacked,
    deleteItem,
  } = usePackingList(id);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<PackingItem | null>(null);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

  const openAddModal = () => {
    setEditingItem(null);
    setModalVisible(true);
  };

  const openEditModal = (item: PackingItem) => {
    setEditingItem(item);
    setModalVisible(true);
  };

  const closeItemModal = () => {
    setModalVisible(false);
    setEditingItem(null);
  };

  const handleSaveItem = async (
    items: { name: string; quantity: number }[]
    ) => {
    const success = editingItem
        ? await editItem(
            editingItem.id,
            items[0].name,
            items[0].quantity
        )
        : await addItems(items);

    if (!success) {
        Alert.alert(
        getTranslation("packing.error", languageCode),
        getTranslation("packing.saveItemError", languageCode)
        );
        return;
    }

    closeItemModal();
  };

  const handleTogglePacked = async (itemId: string) => {
    const success = await togglePacked(itemId);

    if (!success) {
      Alert.alert(
        getTranslation("packing.error", languageCode),
        getTranslation("packing.updateItemError", languageCode)
      );
    }
  };

  const openDeleteModal = (itemId: string) => {
    setDeletingItemId(itemId);
    setDeleteModalVisible(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalVisible(false);
    setDeletingItemId(null);
  };

  const confirmDeleteItem = async () => {
    if (!deletingItemId) return;

    const success = await deleteItem(deletingItemId);

    if (!success) {
      Alert.alert(
        getTranslation("packing.error", languageCode),
        getTranslation("packing.deleteItemError", languageCode)
      );
      return;
    }

    closeDeleteModal();
  };

  if (loading) {
    return (
      <Container>
        <BackButton
          label={getTranslation("common.back", languageCode)}
          onPress={() => router.replace("/packing")}
        />

        <Text style={styles.infoText}>
          {getTranslation("packing.loadingList", languageCode)}
        </Text>
      </Container>
    );
  }

  if (!list) {
    return (
      <Container>
        <BackButton
          label={getTranslation("common.back", languageCode)}
          onPress={() => router.replace("/packing")}
        />

        <Text style={styles.infoText}>
          {getTranslation("packing.listNotFound", languageCode)}
        </Text>
      </Container>
    );
  }

  const packedCount = list.items.filter((item) => item.isPacked).length;
  const totalCount = list.items.length;

  return (
    <Container>
      <BackButton
        label={getTranslation("common.back", languageCode)}
        onPress={() => router.replace("/packing")}
      />

      <View style={styles.header}>
        <Text style={styles.title}>{list.name}</Text>

        <Text style={styles.subtitle}>
          {getTranslation("packing.tripSubtitle", languageCode)}
        </Text>
      </View>

      <PackingProgress
        packedCount={packedCount}
        totalCount={totalCount}
      />

      <View style={styles.itemsHeader}>
        <Text style={styles.sectionTitle}>
          {getTranslation("packing.yourItems", languageCode)}
        </Text>

        <Text style={styles.itemsCount}>
          {totalCount} {getTranslation("packing.itemsCount", languageCode)}
        </Text>
      </View>

      <Pressable
        style={styles.addButton}
        onPress={openAddModal}
      >
        <Ionicons
          name="add-circle-outline"
          size={22}
          color={colors.text.onPrimary}
        />

        <Text style={styles.addButtonText}>
          {getTranslation("packing.addItem", languageCode)}
        </Text>
      </Pressable>

      {list.items.length === 0 ? (
        <PackingEmptyItems />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.itemsList}
        >
          {list.items.map((item) => (
            <PackingItemCard
              key={item.id}
              item={item}
              onToggle={() => handleTogglePacked(item.id)}
              onEdit={() => openEditModal(item)}
              onDelete={() => openDeleteModal(item.id)}
            />
          ))}
        </ScrollView>
      )}

      <PackingItemModal
        visible={modalVisible}
        editingItemId={editingItem?.id ?? null}
        initialName={editingItem?.name ?? ""}
        initialQuantity={editingItem?.quantity ?? 1}
        previousItems={previousItems}
        currentItemNames={list.items.map((item) => item.name)}
        onClose={closeItemModal}
        onSave={handleSaveItem}
      />

      <DeletePackingItemModal
        visible={deleteModalVisible}
        languageCode={languageCode}
        onCancel={closeDeleteModal}
        onConfirm={confirmDeleteItem}
      />
    </Container>
  );
}

const createStyles = (colors: import("@/app/constants/theme").AppColors) =>
  StyleSheet.create({
    header: {
      marginTop: 24,
      marginBottom: 22,
    },
    title: {
      color: colors.text.main,
      fontSize: 26,
      fontWeight: "700",
    },
    subtitle: {
      color: colors.text.muted,
      fontSize: 14,
      marginTop: 5,
    },
    itemsHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    sectionTitle: {
      color: colors.text.main,
      fontSize: 19,
      fontWeight: "700",
    },
    itemsCount: {
      color: colors.text.muted,
      fontSize: 13,
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: 13,
      padding: 14,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 8,
      marginBottom: 18,
    },
    addButtonText: {
      color: colors.text.onPrimary,
      fontSize: 15,
      fontWeight: "600",
    },
    itemsList: {
      paddingBottom: 30,
      gap: 10,
    },
    infoText: {
      color: colors.text.muted,
      fontSize: 15,
      textAlign: "center",
      marginTop: 30,
    },
  });
