
import { Cache, CacheEntry } from "@/app/types/cache"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { STALE_TIME } from "../constants/cache"
import { LanguageCode } from "../constants/language"

const KEY = "APP_CACHE"

export async function getCache<T>(): Promise<Cache<T> | null> {
  try {
    const item = await AsyncStorage.getItem(KEY)

    if (!item) {
      return null
    }

    const cache = JSON.parse(item) as Cache<T>


    return cache
  } catch (error) {
    return null
  }
}

export async function saveCache<T>(cache: Cache<T> | null): Promise<void> {
  if (cache === null) {
    return
  }

  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(cache))

  } catch (error) {
    throw error
  }
}

export function createCache<T>(
  oldCache: Cache<T> | null,
  localStorageId: string,
  apiData: T[],
  language: LanguageCode
): Cache<T> {
  const newCache: Cache<T> = {
    ...oldCache,
    [localStorageId]: {
      ...oldCache?.[localStorageId],
      [language]: {
        value: apiData,
        lastSaveTime: Date.now(),
      },
    },
  } as Cache<T>

  return newCache
}

export function isCacheValid<T>(
  cacheEntry: CacheEntry<T> | undefined
): boolean {
  if (!cacheEntry) {
    return false
  }

  const age = Date.now() - cacheEntry.lastSaveTime

  const isValid =
    age >= 0 &&
    age < STALE_TIME &&
    Array.isArray(cacheEntry.value)

  return isValid
}

export function getCacheEntry<T>(
  cache: Cache<T> | null,
  localStorageId: string,
  language: LanguageCode
): CacheEntry<T> | undefined {
  const entry = cache?.[localStorageId]?.[language]

  return entry
}

export async function clearCache(): Promise<void> {
  await AsyncStorage.multiRemove([KEY]);
}