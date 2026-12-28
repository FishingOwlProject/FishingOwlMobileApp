
import { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

import Container from "@/app/components/ui/Container";
import BackButton from "@/app/components/ui/BackButton";

import PackingListCard from "@/app/components/Packing/PackingListCard";
import CreatePackingListModal from "@/app/components/Packing/CreatePackingListModal";
import DeletePackingListModal from "@/app/components/Packing/DeletePackingListModal";
import PackingEmptyState from "@/app/components/Packing/PackingEmptyState";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

export type PackingItem = {
  id: string;
  name: string;
  quantity: number;
  isPacked: boolean;
};

export type PackingList = {
  id: string;
  name: string;
  items: PackingItem[];
  createdAt: string;
};

const STORAGE_KEY = "@packing_lists";

export default function PackingListsScreen() {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const { languageCode } = useLanguage();

  const [lists, setLists] = useState<PackingList[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [listName, setListName] = useState("");

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [listToDelete, setListToDelete] = useState<string | null>(null);

  const loadLists = useCallback(async () => {
    try {
      const storedLists = await AsyncStorage.getItem(STORAGE_KEY);

      setLists(storedLists ? JSON.parse(storedLists) : []);
    } catch (error) {
      console.error("Błąd podczas pobierania list:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadLists();
    }, [loadLists])
  );

  const saveLists = async (updatedLists: PackingList[]) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedLists)
      );
      setLists(updatedLists);
    } catch (error) {
      console.error("Błąd podczas zapisywania list:", error);

      Alert.alert(
        getTranslation("packing.error", languageCode),
        getTranslation("packing.saveError", languageCode)
      );
    }
  };

  const createList = async () => {
    const trimmedName = listName.trim();

    if (!trimmedName) {
      Alert.alert(
        getTranslation("packing.missingName", languageCode),
        getTranslation("packing.enterName", languageCode)
      );
      return;
    }

    const newList: PackingList = {
      id: Date.now().toString(),
      name: trimmedName,
      items: [],
      createdAt: new Date().toISOString(),
    };

    const updatedLists = [...lists, newList];

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedLists)
      );

      setLists(updatedLists);
      setListName("");
      setModalVisible(false);

      router.push({
        pathname: "/(tabs)/packing/[id]",
        params: { id: newList.id },
      });
    } catch (error) {
      console.error("Błąd podczas tworzenia listy:", error);

      Alert.alert(
        getTranslation("packing.error", languageCode),
        getTranslation("packing.createError", languageCode)
      );
    }
  };

  const openDeleteModal = (id: string) => {
    setListToDelete(id);
    setDeleteModalVisible(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalVisible(false);
    setListToDelete(null);
  };

  const confirmDelete = async () => {
    if (!listToDelete) return;

    const updatedLists = lists.filter(
      (list) => list.id !== listToDelete
    );

    await saveLists(updatedLists);
    closeDeleteModal();
  };

  const renderList = ({ item }: { item: PackingList }) => (
    <PackingListCard
      item={item}
      languageCode={languageCode}
      onPress={() =>
        router.push({
          pathname: "/(tabs)/packing/[id]",
          params: { id: item.id },
        })
      }
      onDelete={() => openDeleteModal(item.id)}
    />
  );

  return (
    <Container>
      <BackButton
        label={getTranslation("common.back", languageCode)}
        onPress={() => router.replace("/(tabs)")}
      />

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            {getTranslation("packing.title", languageCode)}
          </Text>

          <Text style={styles.subtitle}>
            {getTranslation("packing.subtitle", languageCode)}
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="clipboard-outline"
            size={27}
            color={colors.primary}
          />
        </View>
      </View>

      <Pressable
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons
          name="add"
          size={23}
          color={colors.text.onPrimary}
        />

        <Text style={styles.addButtonText}>
          {getTranslation("packing.create", languageCode)}
        </Text>
      </Pressable>

      {loading || lists.length === 0 ? (
        <PackingEmptyState
          loading={loading}
          languageCode={languageCode}
        />
      ) : (
        <FlatList
          data={lists}
          keyExtractor={(item) => item.id}
          renderItem={renderList}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <CreatePackingListModal
        visible={modalVisible}
        languageCode={languageCode}
        listName={listName}
        onChangeName={setListName}
        onClose={() => {
          setModalVisible(false);
          setListName("");
        }}
        onCreate={createList}
      />

      <DeletePackingListModal
        visible={deleteModalVisible}
        languageCode={languageCode}
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
      />
    </Container>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 24,
      marginBottom: 24,
    },
    title: {
      color: colors.text.main,
      fontSize: 28,
      fontWeight: "700",
    },
    subtitle: {
      color: colors.text.muted,
      fontSize: 14,
      marginTop: 5,
    },
    headerIcon: {
      width: 52,
      height: 52,
      borderRadius: 16,
      backgroundColor: colors.background.primarySoft,
      alignItems: "center",
      justifyContent: "center",
    },
    addButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: colors.primary,
      paddingVertical: 15,
      borderRadius: 14,
      marginBottom: 22,
    },
    addButtonText: {
      color: colors.text.onPrimary,
      fontSize: 16,
      fontWeight: "600",
    },
    listContent: {
      paddingBottom: 30,
      gap: 14,
    },
  });
