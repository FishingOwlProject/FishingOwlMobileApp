import { CurrentWeatherApiResponse } from "@/app/api/weather";
import { AppColors } from "@/app/constants/theme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { memo, useEffect, useState } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import DetailMetric from "./DetailMetric";

const Metric = memo(DetailMetric);

const FADE_OUT_MS = 100;
const FADE_IN_MS = 180;

function useCrossFade<T>(next: T) {
  const [shown, setShown] = useState(next);
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const isStale = next !== shown;
    const animation = Animated.timing(opacity, {
      toValue: isStale ? 0 : 1,
      duration: isStale ? FADE_OUT_MS : FADE_IN_MS,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished && isStale) setShown(() => next);
    });

    return () => animation.stop();
  }, [next, shown, opacity]);

  return [shown, opacity] as const;
}

function CurrentWeatherDetails({
  weather,
  colors,
}: {
  weather: CurrentWeatherApiResponse | null;
  colors: AppColors;
}) {
  const { t } = useTranslation();
  const [data, opacity] = useCrossFade(weather);

  const isLoading = !data;
  const textColor = { color: colors.text.main };
  const icon = data?.condition?.icon;

  return (
    <View
      style={[styles.card, { backgroundColor: colors.background.primarySoft }]}
      accessibilityState={{ busy: isLoading }}
    >
      <Text style={[styles.title, textColor]}>
        {t("weather.currentConditions")}
      </Text>

      <Animated.View style={{ opacity }}>
        <View style={styles.summary}>
          <View style={styles.summaryText}>
            <Text style={[styles.temperature, textColor]} numberOfLines={1}>
              {data?.tempC ?? "--"}°C
            </Text>

            <Text
              style={textColor}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {isLoading
                ? "--"
                : (data.condition?.text ?? t("weather.unknownConditions"))}
            </Text>

            <Text
              style={[styles.feelsLike, { color: colors.text.muted }]}
              numberOfLines={1}
            >
              {t("weather.feelsLike")} {data?.feelslikeC ?? "--"}°C
            </Text>
          </View>

          <View style={styles.icon}>
            {icon ? (
              <Image
                source={{ uri: `https:${icon}` }}
                style={styles.icon}
                fadeDuration={0}
              />
            ) : null}
          </View>
        </View>

        <View style={styles.metrics}>
          <Metric
            icon="water-outline"
            label={t("weather.humidity")}
            value={`${data?.humidity ?? "--"}%`}
            colors={colors}
          />
          <Metric
            icon="speedometer-outline"
            label={t("weather.wind")}
            value={`${data?.windKph ?? "--"} km/h`}
            colors={colors}
          />
          <Metric
            icon="speedometer-outline"
            label={t("weather.pressure")}
            value={`${data?.pressureMb ?? "--"} mb`}
            colors={colors}
          />
          <Metric
            icon="sunny-outline"
            label={t("weather.uvIndex")}
            value={`${data?.uv ?? "--"}`}
            colors={colors}
          />
          <Metric
            icon="thermometer-outline"
            label={t("weather.dewPoint")}
            value={`${data?.dewpointC ?? "--"}°C`}
            colors={colors}
          />
          <Metric
            icon="eye-outline"
            label={t("weather.cloudCover")}
            value={`${data?.cloud ?? "--"}%`}
            colors={colors}
          />
          <Metric
            icon="cloud-outline"
            label={t("weather.windGust")}
            value={`${data?.gustKph ?? "--"} km/h`}
            colors={colors}
          />
          <Metric
            icon="compass-outline"
            label={t("weather.windDirection")}
            value={data?.windDir ?? "--"}
            colors={colors}
          />
        </View>
      </Animated.View>
    </View>
  );
}

export default memo(CurrentWeatherDetails);

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 18, marginBottom: 16 },
  title: { fontSize: 17, fontWeight: "700" },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12,
  },
  summaryText: { flex: 1 },
  temperature: { fontSize: 48, fontWeight: "700" },
  feelsLike: { fontSize: 12 },
  icon: { width: 80, height: 80 },
  metrics: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
});