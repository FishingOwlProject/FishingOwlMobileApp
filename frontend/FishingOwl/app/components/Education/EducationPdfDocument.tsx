
import { AppColors } from "@/app/constants/theme";
import EducationFeedback from "@/app/components/Education/EducationFeedback";
import { useEducationPdf } from "@/app/hooks/useEducationPdf/useEducationPdf";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { isRunningInExpoGo } from "expo";
import * as Sharing from "expo-sharing";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function EducationPdfDocument({ url }: { url: string }) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const {
    loading,
    localUri,
    hasError,
    onError,
    viewerKey,
  } = useEducationPdf(url);

  if (hasError) {
    return (
      <EducationFeedback
        fullScreen={false}
        icon="document-text-outline"
        message={getTranslation("education.pdf.error", language)}
      />
    );
  }

  if (loading) {
    return (
      <EducationFeedback
        fullScreen={false}
        loading
        message={getTranslation("education.pdf.downloading", language)}
      />
    );
  }

  if (!localUri) {
    return null;
  }
    if (isRunningInExpoGo()) {
    const handleOpenPdf = async () => {
      try {
        const available = await Sharing.isAvailableAsync();

        if (!available) {
          Alert.alert(getTranslation("education.pdf.error", language));
          return;
        }

        await Sharing.shareAsync(localUri, {
          mimeType: "application/pdf",
          UTI: "com.adobe.pdf",
        });
      } catch {
        Alert.alert(getTranslation("education.pdf.error", language));
      }
    };

    return (
      <View style={styles.externalContainer}>
        <Pressable
          style={styles.externalButton}
          onPress={handleOpenPdf}
          accessibilityRole="button"
        >
          <Text style={styles.externalButtonText}>
            {getTranslation("education.pdf.openExternal", language)}
          </Text>
        </Pressable>
      </View>
    );
  }

  const { PdfView } = require(
    "@kishannareshpal/expo-pdf"
  ) as typeof import("@kishannareshpal/expo-pdf");

  return (
    <View style={styles.viewport}>
      <PdfView
        key={`${localUri}-${viewerKey}`}
        uri={localUri}
        style={styles.pdf}
        onError={onError}
      />
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    viewport: {
      flex: 1,
      width: "100%",
      overflow: "hidden",
    },

    pdf: {
      flex: 1,
      width: "100%",
      backgroundColor: colors.background.app,
    },
        externalContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
    },

    externalButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 24,
      paddingVertical: 14,
      borderRadius: 12,
    },

    externalButtonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
    },
  });
