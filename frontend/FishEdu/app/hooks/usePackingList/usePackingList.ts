
import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { PackingItem, PackingList } from "@/app/types/packing";

const STORAGE_KEY = "@packing_lists";

export function usePackingList(id: string) {
  const [list, setList] = useState<PackingList | null>(null);
  const [loading, setLoading] = useState(true);

  const loadList = useCallback(async () => {
    try {
      setLoading(true);

      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const lists: PackingList[] = stored ? JSON.parse(stored) : [];

      const currentList = lists.find((item) => item.id === id);

      setList(currentList ?? null);
    } catch (error) {
      console.error("Błąd pobierania listy:", error);
      setList(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const saveList = async (updatedList: PackingList) => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const lists: PackingList[] = stored ? JSON.parse(stored) : [];

      const updatedLists = lists.map((item) =>
        item.id === updatedList.id ? updatedList : item
      );

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedLists)
      );

      setList(updatedList);

      return true;
    } catch (error) {
      console.error("Błąd zapisywania listy:", error);
      return false;
    }
  };

  const addItem = async (name: string, quantity: number) => {
    if (!list) return false;

    const newItem: PackingItem = {
      id: `${Date.now()}-${Math.random()}`,
      name,
      quantity,
      isPacked: false,
    };

    return saveList({
      ...list,
      items: [...list.items, newItem],
    });
  };

  const editItem = async (
    itemId: string,
    name: string,
    quantity: number
  ) => {
    if (!list) return false;

    const updatedItems = list.items.map((item) =>
      item.id === itemId
        ? { ...item, name, quantity }
        : item
    );

    return saveList({
      ...list,
      items: updatedItems,
    });
  };

  const togglePacked = async (itemId: string) => {
    if (!list) return false;

    const updatedItems = list.items.map((item) =>
      item.id === itemId
        ? { ...item, isPacked: !item.isPacked }
        : item
    );

    return saveList({
      ...list,
      items: updatedItems,
    });
  };

  const deleteItem = async (itemId: string) => {
    if (!list) return false;

    const updatedItems = list.items.filter(
      (item) => item.id !== itemId
    );

    return saveList({
      ...list,
      items: updatedItems,
    });
  };

  return {
    list,
    loading,
    loadList,
    saveList,
    addItem,
    editItem,
    togglePacked,
    deleteItem,
  };
}
