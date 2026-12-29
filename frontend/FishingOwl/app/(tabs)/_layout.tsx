
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { View } from "react-native";

import { useLanguage } from "../hooks/useLanguage/useLanguage";
import { useTheme } from "../hooks/useTheme/useTheme";
import { LocationProvider } from "../hooks/useUserLocation/useUserLocation";
import { getTranslation } from "../utils/translation/getTranslation";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const { languageCode } = useLanguage();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const renderTabIcon = (
    icon: React.ComponentProps<typeof Ionicons>["name"],
    focused: boolean,
    isHome = false
  ) => (
    <View
      style={{
        width: 58,
        height: 30,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: focused
          ? colors.background.primarySoft
          : "transparent",
      }}
  >
    <Ionicons
      name={icon}
      size={isHome ? 25 : 23}
      color={focused ? colors.primary : colors.text.muted}
    />
  </View>
);

  return (
    <LocationProvider>
      <Tabs
        screenOptions={{
          headerShown: false,

          sceneStyle: {
            backgroundColor: colors.background.app,
          },

          tabBarStyle: {
            backgroundColor: colors.background.card,
            borderTopColor: colors.border.card,
            borderTopWidth: 1,
            height: 68 + insets.bottom,
            paddingTop: 8,
            paddingBottom: 8 + insets.bottom,
            elevation: 8,
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: -2,
            },
            shadowOpacity: 0.06,
            shadowRadius: 8,
          },

          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
          },

          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.text.muted,
        }}
      >
        <Tabs.Screen
          name="fish/search"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="journal"
          options={{
            title: getTranslation("tabs.journal", languageCode),
            tabBarIcon: ({ focused }) =>
              renderTabIcon(
                focused ? "journal" : "journal-outline",
                focused
              ),
          }}
        />

        <Tabs.Screen
          name="index"
          options={{
            title: getTranslation("tabs.home", languageCode),
            tabBarIcon: ({ focused }) =>
              renderTabIcon(
                focused ? "home" : "home-outline",
                focused,
                true
            ),
          }}
        />

        <Tabs.Screen
          name="education"
          options={{
            title: getTranslation("tabs.education", languageCode),
            tabBarIcon: ({ focused }) =>
              renderTabIcon(
                focused ? "library" : "library-outline",
                focused
              ),
          }}
        />

        <Tabs.Screen
          name="articles/index"
          options={{
            href: null,
          }}
        />

        <Tabs.Screen
          name="settings"
          options={{
            href: null,
          }}
        />

        <Tabs.Screen
          name="favorite/favorites"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="waterEtiquette"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="material/pdf"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="material/video"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="material/quiz"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="material/[id]"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="fish/[id]"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="fishingMethods"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="articles/[id]"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="packing/[id]"
          options={{
            href: null,
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="packing/index"
          options={{
            href: null,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="weather"
          options={{
            href: null,
            headerShown: false,
          }}
        />
      </Tabs>
    </LocationProvider>
  );
}
