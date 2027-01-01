
import { useCallback, useState } from "react"
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native"

import { AppColors } from "@/app/constants/theme"
import { useTheme } from "@/app/hooks/useTheme/useTheme"
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation"
import { clearCache } from "@/app/services/storage"
import { useFocusEffect } from "expo-router"
import CacheClearedBanner from "./ClearCacheBanner"
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function ClearCacheButton() {
  const { t } = useTranslation()
  const { colors } = useTheme()

  const [showNotification, setShowNotification] = useState(false)
  const [clearing, setClearing] = useState(false)

  const styles = createStyles(colors)

  const handleClearCache = async () => {
    if (clearing) return

    try {
      setClearing(true)
      await clearCache()
      console.log(await AsyncStorage.getAllKeys())
      setShowNotification(true)
    } catch (error) {
    } finally {
      setClearing(false)
    }
  }

    useFocusEffect(
      useCallback(() => {
        return () => {
          setShowNotification(false)
        }
      }, [])
  )

  return (
    <>
      <View>
        <Pressable
          onPress={handleClearCache}
          style={styles.button}
          disabled={clearing}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            {t("settings.clearCache")}
          </Text>
        </Pressable>

      </View>
      {showNotification && <CacheClearedBanner />}
    </>
  )
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    button: {
      marginInline: "auto",
      backgroundColor: colors.primary,
      paddingBlock: 12,
      paddingInline: 24,
      borderRadius: 8,
      minWidth: 300
    },
    buttonText: {
      fontWeight: "400",
      color: 'white',
      fontSize: 18,
      textAlign: 'center'
    },
  })
