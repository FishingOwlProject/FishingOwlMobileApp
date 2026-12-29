
import { useState } from "react";

import { AppColors } from "@/app/constants/theme";
import { LanguageCode } from "@/app/constants/language";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import BackButton from "@/app/components/ui/BackButton";

import Ionicons from "@expo/vector-icons/Ionicons";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "expo-image";

type Props = {
  imageUri?: string;
  name: string;
  latinName: string;
  languageCode: LanguageCode;
  isFavorite: boolean;
  canToggleFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
};

export default function FishDetailsHeader({
  imageUri,
  name,
  latinName,
  languageCode,
  isFavorite,
  canToggleFavorite,
  onBack,
  onToggleFavorite,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [imageVisible, setImageVisible] = useState(false);

  return (
    <>
      <View style={styles.heroContainer}>
        {imageUri ? (
          <Pressable
            style={styles.imagePressable}
            onPress={() => setImageVisible(true)}
            accessibilityRole="button"
            accessibilityLabel={name}
          >
            <Image
              source={{ uri: imageUri }}
              style={styles.heroImage}
              contentFit="cover"
              contentPosition="left center"
            />
          </Pressable>
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons
              name="fish-outline"
              size={58}
              color={colors.text.muted}
            />
          </View>
        )}

        <View
          pointerEvents="none"
          style={styles.imageOverlay}
        />

        <View style={styles.backButton}>
          <BackButton
            variant="text"
            label={getTranslation("common.back", languageCode)}
            onPress={onBack}
          />
        </View>

        <View style={styles.heroText}>
          <Text style={styles.fishName}>
            {name}
          </Text>

          <Text style={styles.latinName}>
            {latinName}
          </Text>
        </View>

        <Pressable
          onPress={onToggleFavorite}
          disabled={!canToggleFavorite}
          style={[
            styles.favoriteButton,
            !canToggleFavorite && styles.disabledButton,
          ]}
          accessibilityRole="button"
          accessibilityState={{
            selected: isFavorite,
            disabled: !canToggleFavorite,
          }}
          accessibilityLabel={getTranslation(
            "fishDetails.favorite",
            languageCode
          )}
        >
          <Ionicons
            name={isFavorite ? "star" : "star-outline"}
            size={27}
            color={colors.favorite}
          />
        </Pressable>
      </View>


      <Modal
        visible={imageVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setImageVisible(false)}
      >
        <View style={styles.modalContainer}>
          <Pressable
            style={styles.modalBackground}
            onPress={() => setImageVisible(false)}
          />

          {imageUri && (
            <Image
              source={{ uri: imageUri }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          )}

          <Pressable
            onPress={() => setImageVisible(false)}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Zamknij zdjęcie"
          >
            <Ionicons
              name="close"
              size={29}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </Modal>
    </>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    heroContainer: {
      height: 340,
      width: "100%",
      position: "relative",
      overflow: "hidden",
      backgroundColor: colors.background.card,
    },

    imagePressable: {
      width: "100%",
      height: "100%",
    },

    heroImage: {
      width: "100%",
      height: "100%",
    },

    imagePlaceholder: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background.secondarySoft,
    },

    imageOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: 95,
      backgroundColor: "rgba(0,0,0,0.48)",
    },

    backButton: {
      position: "absolute",
      top: 70,
      left: 16,
      zIndex: 2,
    },

    backButtonText: {
      color: "#FFFFFF",
      fontSize: 15,
      fontWeight: "600",
    },

    heroText: {
      position: "absolute",
      bottom: 17,
      left: 18,
      right: 75,
      gap: 2,
    },

    fishName: {
      color: "#FFFFFF",
      fontSize: 30,
      fontWeight: "800",
      textShadowColor: "rgba(0,0,0,0.35)",
      textShadowOffset: { width: 1, height: 2 },
      textShadowRadius: 4,
    },

    latinName: {
      color: "#FFFFFF",
      fontSize: 14,
      fontStyle: "italic",
      opacity: 0.95,
    },

    favoriteButton: {
      position: "absolute",
      bottom: 19,
      right: 18,
      zIndex: 2,
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "rgba(0,0,0,0.45)",
    },

    disabledButton: {
      opacity: 0.5,
    },


    modalContainer: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.96)",
      justifyContent: "center",
      alignItems: "center",
    },

    modalBackground: {
      ...StyleSheet.absoluteFill,
    },

    fullImage: {
      width: "100%",
      height: "95%",
    },

    closeButton: {
      position: "absolute",
      top: 55,
      right: 20,
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: "rgba(255,255,255,0.15)",
      justifyContent: "center",
      alignItems: "center",
    },
  });
