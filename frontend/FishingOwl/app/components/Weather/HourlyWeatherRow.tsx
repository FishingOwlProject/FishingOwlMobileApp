import { HourlyForecastApiResponse } from "@/app/api/weather";
import { AppColors } from "@/app/constants/theme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { Ionicons } from "@expo/vector-icons";
import { memo } from "react";
import { Image, Text, View } from "react-native";

function HourlyWeatherRow({
  hour,
  colors,
}: {
  hour: HourlyForecastApiResponse;
  colors: AppColors;
}) {
  const { t } = useTranslation()
  
  const time = hour.time?.split(" ")[1] ?? "--:--";

  return (
    <View
      style={{
        backgroundColor: colors.background.card,
        borderRadius: 14,
        padding: 12,
        marginBottom: 9,
        borderWidth: 1,
        borderColor: colors.border.card,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <View style={{ width: 48 }}>
        <Text style={{ color: colors.text.main, fontWeight: "600" }}>
          {time}
        </Text>
      </View>

      <View style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 8 }}>
        {hour.condition?.icon ? (
          <Image
            source={{ uri: `https:${hour.condition.icon}` }}
            style={{ width: 38, height: 38 }}
          />
        ) : (
          <Ionicons name="cloud-outline" size={28} color={colors.primary} />
        )}

        <View style={{ flex: 1 }}>
          <Text
            numberOfLines={1}
            style={{ color: colors.text.main, fontSize: 12 }}
          >
            {hour.condition?.text ?? t("weather.unknownConditions")}
          </Text>

          <Text style={{ color: colors.text.muted, fontSize: 11 }}>
            {t("weather.wind")} {hour.windKph ?? "--"} km/h
          </Text>
        </View>
      </View>

      <View style={{ alignItems: "flex-end", width: 65 }}>
        <Text style={{ color: colors.text.main, fontSize: 17, fontWeight: "700" }}>
          {hour.tempC ?? "--"}°
        </Text>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
          <Ionicons name="rainy-outline" size={12} color={colors.primary} />
          <Text style={{ color: colors.text.muted, fontSize: 11 }}>
            {hour.chanceOfRain ?? 0}%
          </Text>
        </View>

        {(hour.chanceOfSnow ?? 0) > 0 && (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
            <Ionicons name="snow-outline" size={12} color={colors.primary} />
            <Text style={{ color: colors.text.muted, fontSize: 11 }}>
              {hour.chanceOfSnow}%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
export default memo(HourlyWeatherRow)