import { EducationLevel, EducationMaterial, EducationMaterialType } from "@/app/api/education";
import { LanguageCode } from "@/app/constants/language";
import {
  createCache,
  getCache,
  getCacheEntry,
  getCacheVersion,
  isCacheValid,
  saveCache,
} from "@/app/services/storage";
import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

type Filters = {
  language: LanguageCode;
  type: EducationMaterialType | "all";
  level: EducationLevel | "all";
  search: string;
};

type FetchState = {
  url: string | null;
  data: EducationMaterial[];
  loading: boolean;
  error: boolean;
};

export const useFetchEducationMaterials = ({ language, type, level, search }: Filters) => {
  const query = search.trim();

  const params = new URLSearchParams({ language });
  params.set("level", level);
  params.set("material_type", type);
  if (query) params.set("query", query);

  const url = `${getBaseApiUrl()}/education-materials?${params.toString()}`;
  // search results are not cached
  const cacheId = query ? null : `education:${level}:${type}`;

  const [state, setState] = useState<FetchState>({
    url: null,
    data: [],
    loading: true,
    error: false,
  });

  useFocusEffect(
    useCallback(() => {
      const controller = new AbortController();

      const load = async () => {
        const version = getCacheVersion();
        const entry = cacheId
          ? getCacheEntry(await getCache<EducationMaterial>(), cacheId, language)
          : undefined;

        if (controller.signal.aborted) return;

        if (entry && isCacheValid(entry)) {
          setState({ url, data: entry.value, loading: false, error: false });
          return;
        }

        setState({ url, data: [], loading: true, error: false });

        try {
          const response = await fetch(url, { signal: controller.signal });
          if (!response.ok) throw new Error("Could not fetch education materials");
          const data = (await response.json()) as EducationMaterial[];
          if (controller.signal.aborted) return;

          setState({ url, data, loading: false, error: false });

          // don't save if the cache was cleared while we were waiting
          if (cacheId && version === getCacheVersion()) {
            try {
              const latest = await getCache<EducationMaterial>();
              await saveCache(createCache(latest, cacheId, data, language));
            } catch (saveError) {
              console.warn("Could not cache education materials:", saveError);
            }
          }
        } catch {
          if (controller.signal.aborted) return;

          // offline or server error: fall back to old cached data
          setState({ url, data: entry?.value ?? [], loading: false, error: !entry });
        }
      };

      // wait only while the user is typing a search
      const delay = setTimeout(load, query ? 250 : 0);

      return () => {
        controller.abort();
        clearTimeout(delay);
      };
    }, [url, cacheId, language, query])
  );

  const isCurrentRequest = state.url === url;
  return {
    data: isCurrentRequest ? state.data : [],
    loading: !isCurrentRequest || state.loading,
    error: isCurrentRequest && state.error,
  };
};