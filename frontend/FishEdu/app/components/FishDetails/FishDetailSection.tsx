
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Props = {
  title: string;
  children: string | string[];
  icon: keyof typeof Ionicons.glyphMap;
};

export default function FishDetailSection({
  title,
  children,
  icon,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const [isOpen, setIsOpen] = useState(false);

  const content = Array.isArray(children)
    ? children.filter(Boolean)
    : [children].filter(Boolean);

  if (content.length === 0) return null;

  return (
    <View style={styles.sectionCard}>
      <Pressable
        onPress={() => setIsOpen(current => !current)}
        style={styles.sectionHeader}
      >
        <View style={styles.sectionIconContainer}>
          <Ionicons
            name={icon}
            size={23}
            color={colors.primary}
          />
        </View>

        <Text style={styles.sectionTitle}>
          {title}
        </Text>

        <Ionicons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={21}
          color={colors.text.muted}
        />
      </Pressable>

      {isOpen && (
        <View style={styles.sectionContent}>
          {content.map((paragraph, index) => (
            <Text
              key={`${title}-${index}`}
              style={styles.sectionText}
            >
              {paragraph}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    sectionCard: {
      padding: 13,
      borderRadius: 15,
      backgroundColor: colors.background.card,
      borderWidth: 1,
      borderColor: colors.border.card,
    },

    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      minHeight: 44,
    },

    sectionIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background.primarySoft,
    },

    sectionTitle: {
      flex: 1,
      color: colors.text.main,
      fontSize: 17,
      fontWeight: "700",
    },

    sectionContent: {
      marginTop: 12,
      marginLeft: 52,
      gap: 9,
    },

    sectionText: {
      color: colors.text.main,
      fontSize: 15,
      lineHeight: 22,
    },
  });
