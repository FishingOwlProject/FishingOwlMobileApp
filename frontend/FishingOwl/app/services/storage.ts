import { Cache, CacheEntry } from "@/app/types/cache"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { STALE_TIME } from "../constants/cache"
import { LanguageCode } from "../constants/language"

const KEY = "APP_CACHE"
const OLD_KEYS = ["fish"]

const listeners = new Set<() => void>()

export function onCacheCleared(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

let cacheVersion = 0

export function getCacheVersion(): number {
  return cacheVersion
}

export async function getCache<T>(): Promise<Cache<T> | null> {
  try {
    const item = await AsyncStorage.getItem(KEY)
    return item ? (JSON.parse(item) as Cache<T>) : null
  } catch {
    return null
  }
}

export async function saveCache<T>(cache: Cache<T> | null): Promise<void> {
  if (cache === null) return
  await AsyncStorage.setItem(KEY, JSON.stringify(cache))
}

export function createCache<T>(
  oldCache: Cache<T> | null,
  localStorageId: string,
  apiData: T[],
  language: LanguageCode
): Cache<T> {
  return {
    ...oldCache,
    [localStorageId]: {
      ...oldCache?.[localStorageId],
      [language]: { value: apiData, lastSaveTime: Date.now() },
    },
  } as Cache<T>
}

export function isCacheValid<T>(cacheEntry: CacheEntry<T> | undefined): boolean {
  if (!cacheEntry) return false

  const age = Date.now() - cacheEntry.lastSaveTime
  return age >= 0 && age < STALE_TIME && Array.isArray(cacheEntry.value)
}

export function getCacheEntry<T>(
  cache: Cache<T> | null,
  localStorageId: string,
  language: LanguageCode
): CacheEntry<T> | undefined {
  return cache?.[localStorageId]?.[language]
}

export async function clearCache(): Promise<void> {
  cacheVersion++
  await AsyncStorage.multiRemove([KEY, ...OLD_KEYS])
  listeners.forEach((listener) => listener())
}