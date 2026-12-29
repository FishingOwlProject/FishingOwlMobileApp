import { ForecastDayApiResponse } from "@/app/api/weather";
import { AppColors } from "@/app/constants/theme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function DailyWeatherSummary({
  day,
  colors,
  isToday,
}: {
  day: ForecastDayApiResponse;
  colors: AppColors;
  isToday: boolean;
}) {
  const { t } = useTranslation()

  const hours = day.hour;

  const temperatures = hours
    .map((hour) => hour.tempC)
    .filter((value): value is number => value !== null);

  const minTemp = temperatures.length
    ? Math.min(...temperatures)
    : null;

  const maxTemp = temperatures.length
    ? Math.max(...temperatures)
    : null;

  const maxRainChance = Math.max(
    0,
    ...hours.map((hour) => hour.chanceOfRain ?? 0)
  );

  const maxSnowChance = Math.max(
    0,
    ...hours.map((hour) => hour.chanceOfSnow ?? 0)
  );

  const totalRain = hours.reduce(
    (total, hour) => total + (hour.precipMm ?? 0),
    0
  );

  const totalSnow = hours.reduce(
    (total, hour) => total + (hour.snowCm ?? 0),
    0
  );

  const condition = hours.find((hour) => hour.condition)?.condition;

  return (
    <View
      style={{
        backgroundColor: colors.background.card,
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border.card,
        gap: 14,
        marginBottom: 18,
      }}
    >
      <View>
        <Text style={{ color: colors.text.main, fontSize: 17, fontWeight: "700" }}>
          {t(isToday ? "weather.todayForecast" : "weather.dailyForecast")}
        </Text>
        <Text style={{ color: colors.text.muted, marginTop: 4 }}>
          {condition?.text ?? t("weather.conditions")}
        </Text>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
        <View style={{ alignItems: "center" }}>
          <Ionicons name="thermometer-outline" size={22} color={colors.secondary} />
          <Text style={{ color: colors.text.main, fontWeight: "700", fontSize: 19 }}>
            {maxTemp !== null ? `${Math.round(maxTemp)}°C` : "--"}
          </Text>
          <Text style={{ color: colors.text.muted, fontSize: 11 }}>{t("weather.highest")}</Text>
        </View>

        <View style={{ alignItems: "center" }}>
          <Ionicons name="thermometer-outline" size={22} color={colors.primary} />
          <Text style={{ color: colors.text.main, fontWeight: "700", fontSize: 19 }}>
            {minTemp !== null ? `${Math.round(minTemp)}°C` : "--"}
          </Text>
          <Text style={{ color: colors.text.muted, fontSize: 11 }}>{t("weather.lowest")}</Text>
        </View>

        <View style={{ alignItems: "center" }}>
          <Ionicons name="rainy-outline" size={22} color={colors.primary} />
          <Text style={{ color: colors.text.main, fontWeight: "700", fontSize: 19 }}>
            {maxRainChance}%
          </Text>
          <Text style={{ color: colors.text.muted, fontSize: 11 }}>{t("weather.rainChance")}</Text>
        </View>

        <View style={{ alignItems: "center" }}>
          <Ionicons name="snow-outline" size={22} color={colors.primary} />
          <Text style={{ color: colors.text.main, fontWeight: "700", fontSize: 19 }}>
            {maxSnowChance}%
          </Text>
          <Text style={{ color: colors.text.muted, fontSize: 11 }}>{t("weather.snowChance")}</Text>
        </View>
      </View>

      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: colors.border.subtle,
          paddingTop: 12,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '3'
          }}
        >
          <Text style={{ color: colors.text.muted, fontSize: 12 }}>
            {t("weather.expectedRain")}: {totalRain.toFixed(1)} mm
          </Text>

          <Text style={{ color: colors.text.muted, fontSize: 12 }}>
            {t("weather.expectedSnow")}: {totalSnow.toFixed(1)} cm
          </Text>
        </View>
      </View>
    </View>
  );
}