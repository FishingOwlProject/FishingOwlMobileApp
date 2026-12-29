
import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { PackingItem, PackingList } from "@/app/types/packing";

const STORAGE_KEY = "@packing_lists";

export function usePackingList(id: string) {
  const [list, setList] = useState<PackingList | null>(null);
  const [loading, setLoading] = useState(true);
  const [previousItems, setPreviousItems] = useState<string[]>([]);

  const getUniqueItemNames = (lists: PackingList[]) => {
    const names = lists.flatMap((packingList) =>
      packingList.items.map((item) => item.name.trim())
    );

    return Array.from(
      new Map(
        names
          .filter(Boolean)
          .map((name) => [name.toLowerCase(), name])
      ).values()
    );
  };

  const loadList = useCallback(async () => {
    try {
      setLoading(true);

      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const lists: PackingList[] = stored ? JSON.parse(stored) : [];

      const currentList = lists.find((item) => item.id === id);

      setList(currentList ?? null);
      setPreviousItems(getUniqueItemNames(lists));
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
      setPreviousItems(getUniqueItemNames(updatedLists));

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


    const addItems = async (
    items: { name: string; quantity: number }[]
    ) => {
    if (!list || items.length === 0) return false;

    const newItems: PackingItem[] = items.map((item) => ({
        id: `${Date.now()}-${Math.random()}`,
        name: item.name.trim(),
        quantity: item.quantity,
        isPacked: false,
    }));

    return saveList({
        ...list,
        items: [...list.items, ...newItems],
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
    addItems,
    editItem,
    togglePacked,
    deleteItem,
    previousItems,
  };
}
