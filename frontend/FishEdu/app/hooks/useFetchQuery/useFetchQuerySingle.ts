
import { fetchDataSingle } from "@/app/services/api";
import {
  createCache,
  getCache,
  getCacheEntry,
  isCacheValid,
  saveCache,
} from "@/app/services/storage";

import { CacheEntry } from "@/app/types/cache";
import { FetchQueryArguments } from "@/app/types/fetch";
import { UseFetchQueryReturnSingle } from "@/app/types/useFetchQueryReturnSingle";
import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl";

import { useNetworkState } from "expo-network";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";

export function useFetchQuerySingle<T>({
  endpoint,
  localStorageId,
  language,
  apiLanguage,
}: FetchQueryArguments): UseFetchQueryReturnSingle<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const [requestVersion, setRequestVersion] = useState(0);

  const forceFetchRef = useRef(false);

  const { isConnected } = useNetworkState();

  const refetch = useCallback(() => {
    forceFetchRef.current = true;
    setRequestVersion((previous) => previous + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadData() {
        setLoading(true);
        setError(null);

        try {
          if (!language) {
            throw new Error("Language not found");
          }

          const cache = await getCache<T>();

          const cachedEntry: CacheEntry<T> | undefined =
            getCacheEntry(cache, localStorageId, language);

          const cacheValid = isCacheValid<T>(cachedEntry);

          const cachedValue: T | undefined =
            cacheValid && cachedEntry
              ? cachedEntry.value?.[0]
              : undefined;

          // Offline: use cache if available.
          if (isConnected === false) {
            if (isActive) {
              setData(cachedValue ?? null);
            }

            return;
          }

          const shouldForceFetch = forceFetchRef.current;
          forceFetchRef.current = false;

          // Online: use valid cache unless forced to refresh.
          if (
            !shouldForceFetch &&
            cachedValue !== undefined
          ) {
            if (isActive) {
              setData(cachedValue);
              console.info("[useFetchQuerySingle] Fetched from cache");
            }

            return;
          }

          const url = `${getBaseApiUrl()}/${endpoint}`;

          const apiData = await fetchDataSingle<T>(
            url,
            apiLanguage
          );

          if (!isActive) return;

          console.info(
            "[useFetchQuerySingle] API request successful:",
            apiData
          );

          setData(apiData);

          const newCache = createCache<T>(
            cache,
            localStorageId,
            [apiData],
            language
          );

          await saveCache(newCache);

          console.info(
            "[useFetchQuerySingle] Cache successfully updated"
          );

        } catch (err) {
          if (isActive) {
            console.error(
              "[useFetchQuerySingle] Data loading failed:",
              err
            );

            setError(err as Error);
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      }

      void loadData();

      return () => {
        isActive = false;
      };
    }, [
      endpoint,
      localStorageId,
      language,
      isConnected,
      apiLanguage,
      requestVersion,
    ])
  );

  return {
    data,
    loading,
    error,
    refetch,
  };
}
