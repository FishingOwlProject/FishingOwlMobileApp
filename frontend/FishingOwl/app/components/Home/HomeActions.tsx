import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import HomeActionCard from "./HomeActionCard";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function HomeActions() {
  const { language } = useLanguage();

  return (
    <View style={styles.buttonsContainer}>
      <HomeActionCard
        icon="leaf"
        label={getTranslation("home.button.waterEtiquette", language)}
        onPress={() => router.push("/waterEtiquette")}
      />

      <HomeActionCard
        icon="book"
        label={getTranslation("home.button.fishingMethods", language)}
        onPress={() => router.push("/(tabs)/fishingMethods")}
      />

      <HomeActionCard
        icon="newspaper"
        label={getTranslation("tabs.articles", language)}
        onPress={() => router.push("/(tabs)/articles")}
      />

      <HomeActionCard
        icon="time"
        label={getTranslation("home.button.fishProtection", language)}
      />

      <HomeActionCard
        icon="time"
        label={getTranslation("home.button.saved", language)}
      />

      <HomeActionCard
        icon="clipboard"
        label={getTranslation("home.button.packing", language)}
        onPress={() => router.push("/packing/index")}
        
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buttonsContainer: {
    flexDirection: "row",
    flexGrow: 1,
    flexWrap: "wrap",
    gap: 12,
  },
});