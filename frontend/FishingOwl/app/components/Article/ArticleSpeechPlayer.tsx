
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import {
  speechRates,
  useArticleSpeech,
} from "@/app/hooks/useArticleSpeech/useArticleSpeech";

type ArticleSpeechPlayerProps = {
  articleText: string;
  languageCode: string;
};

export default function ArticleSpeechPlayer({
  articleText,
  languageCode,
}: ArticleSpeechPlayerProps) {
  const { colors } = useTheme();

  const [expanded, setExpanded] = useState(false);

  const {
    speechStatus,
    speechRate,
    setSpeechRate,
    startReading,
    pauseReading,
    resumeReading,
    stopReading,
  } = useArticleSpeech({
    text: articleText,
    languageCode,
  });

  const isPolish = languageCode === "pl";

  return (
    <View
      style={[
        styles.speechCard,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border.card,
        },
      ]}
    >
      <Pressable
        style={styles.speechHeader}
        onPress={() => setExpanded((previous) => !previous)}
      >
        <View
          style={[
            styles.speechIcon,
            { backgroundColor: colors.background.primarySoft },
          ]}
        >
          <Ionicons
            name="volume-high-outline"
            size={22}
            color={colors.primary}
          />
        </View>

        <View style={styles.speechTitleContainer}>
          <Text style={[styles.speechTitle, { color: colors.text.main }]}>
            {isPolish ? "Czytaj artykuł" : "Listen to article"}
          </Text>

          <Text style={[styles.speechSubtitle, { color: colors.text.muted }]}>
            {speechStatus === "playing"
              ? isPolish
                ? "Czytanie w toku..."
                : "Reading..."
              : speechStatus === "paused"
                ? isPolish
                  ? "Wstrzymano czytanie"
                  : "Reading paused"
                : isPolish
                  ? "Odsłuchaj cały artykuł"
                  : "Listen to the entire article"}
          </Text>
        </View>

        <View style={styles.speechHeaderRight}>
          {speechStatus === "playing" && (
            <View
              style={[
                styles.playingIndicator,
                { backgroundColor: colors.background.primarySoft },
              ]}
            >
              <Ionicons
                name="volume-high"
                size={16}
                color={colors.primary}
              />
            </View>
          )}

          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={21}
            color={colors.text.muted}
          />
        </View>
      </Pressable>

      {expanded && (
        <View style={styles.speechExpandedContent}>
          <View
            style={[
              styles.speechDivider,
              { backgroundColor: colors.border.card },
            ]}
          />

          <View style={styles.speechControls}>
            {speechStatus === "playing" ? (
              <Pressable
                style={[
                  styles.mainSpeechButton,
                  { backgroundColor: colors.primary },
                ]}
                onPress={pauseReading}
              >
                <Ionicons
                  name="pause"
                  size={22}
                  color={colors.text.onPrimary}
                />

                <Text
                  style={[
                    styles.mainSpeechText,
                    { color: colors.text.onPrimary },
                  ]}
                >
                  {isPolish ? "Pauza" : "Pause"}
                </Text>
              </Pressable>
            ) : speechStatus === "paused" ? (
              <Pressable
                style={[
                  styles.mainSpeechButton,
                  { backgroundColor: colors.primary },
                ]}
                onPress={resumeReading}
              >
                <Ionicons
                  name="play"
                  size={22}
                  color={colors.text.onPrimary}
                />

                <Text
                  style={[
                    styles.mainSpeechText,
                    { color: colors.text.onPrimary },
                  ]}
                >
                  {isPolish ? "Wznów" : "Resume"}
                </Text>
              </Pressable>
            ) : (
              <Pressable
                style={[
                  styles.mainSpeechButton,
                  {
                    backgroundColor: colors.primary,
                    opacity: articleText.trim() ? 1 : 0.5,
                  },
                ]}
                onPress={startReading}
                disabled={!articleText.trim()}
              >
                <Ionicons
                  name="play"
                  size={22}
                  color={colors.text.onPrimary}
                />

                <Text
                  style={[
                    styles.mainSpeechText,
                    { color: colors.text.onPrimary },
                  ]}
                >
                  {isPolish ? "Odtwórz" : "Play"}
                </Text>
              </Pressable>
            )}

            <Pressable
              style={[
                styles.stopButton,
                { borderColor: colors.border.subtle },
              ]}
              onPress={stopReading}
              disabled={speechStatus === "idle"}
            >
              <Ionicons
                name="stop"
                size={21}
                color={
                  speechStatus === "idle"
                    ? colors.text.muted
                    : colors.primary
                }
              />
            </Pressable>
          </View>

          <View style={styles.speedSection}>
            <Text style={[styles.speedLabel, { color: colors.text.muted }]}>
              {isPolish ? "Szybkość czytania" : "Reading speed"}
            </Text>

            <View style={styles.speedOptions}>
              {speechRates.map((rate) => {
                const selected = speechRate === rate;

                return (
                  <Pressable
                    key={rate}
                    onPress={() => setSpeechRate(rate)}
                    style={[
                      styles.speedOption,
                      {
                        backgroundColor: selected
                          ? colors.background.primarySoft
                          : colors.background.secondarySoft,
                        borderColor: selected
                          ? colors.primary
                          : colors.border.card,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: selected
                          ? colors.primary
                          : colors.text.muted,
                        fontWeight: selected ? "700" : "500",
                        fontSize: 13,
                      }}
                    >
                      {rate.toString().replace(".", ",")}×
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  speechCard: {
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 22,
    overflow: "hidden",
  },
  speechHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
  },
  speechIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  speechTitleContainer: {
    marginLeft: 12,
    flex: 1,
  },
  speechTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  speechSubtitle: {
    fontSize: 12,
    marginTop: 3,
  },
  speechHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  playingIndicator: {
    width: 30,
    height: 30,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  speechExpandedContent: {
    paddingHorizontal: 13,
    paddingBottom: 14,
  },
  speechDivider: {
    height: 1,
    marginBottom: 14,
  },
  speechControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  mainSpeechButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 11,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  mainSpeechText: {
    fontSize: 14,
    fontWeight: "700",
  },
  stopButton: {
    width: 44,
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  speedSection: {
    marginTop: 16,
  },
  speedLabel: {
    fontSize: 12,
    marginBottom: 9,
  },
  speedOptions: {
    flexDirection: "row",
    gap: 8,
  },
  speedOption: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 9,
    borderRadius: 9,
    borderWidth: 1,
  },
});
