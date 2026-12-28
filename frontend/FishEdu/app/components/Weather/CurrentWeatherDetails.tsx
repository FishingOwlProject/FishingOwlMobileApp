import { CurrentWeatherApiResponse } from "@/app/api/weather";
import { AppColors } from "@/app/constants/theme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { Image, Text, View } from "react-native";
import DetailMetric from "./DetailMetric";

export default function CurrentWeatherDetails({
  weather,
  colors,
}: {
  weather: CurrentWeatherApiResponse;
  colors: AppColors;
}) {
  const { t } = useTranslation()
  
  return (
    <View
      style={{
        backgroundColor: colors.background.primarySoft,
        padding: 16,
        borderRadius: 18,
        marginBottom: 16,
      }}
    >
      <Text style={{ color: colors.text.main, fontSize: 17, fontWeight: "700" }}>
        {t("weather.currentConditions")}
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginVertical: 12,
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 48,
              fontWeight: "700",
              color: colors.text.main,
            }}
          >
            {weather.tempC ?? "--"}°
          </Text>

          <Text style={{ color: colors.text.main }}>
            {weather.condition?.text ?? t("weather.unknownConditions")}
          </Text>

          <Text style={{ color: colors.text.muted, fontSize: 12 }}>
            {t("weather.feelsLike")} {weather.feelslikeC ?? "--"}°C
          </Text>
        </View>

        {weather.condition?.icon && (
          <Image
            source={{ uri: `https:${weather.condition.icon}` }}
            style={{ width: 80, height: 80 }}
          />
        )}
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        <DetailMetric
          icon="water-outline"
          label={t("weather.humidity")}
          value={`${weather.humidity ?? "--"}%`}
          colors={colors}
        />

        <DetailMetric
          icon="speedometer-outline"
          label={t("weather.wind")}
          value={`${weather.windKph ?? "--"} km/h`}
          colors={colors}
        />

        <DetailMetric
          icon="speedometer-outline"
          label={t("weather.pressure")}
          value={`${weather.pressureMb ?? "--"} mb`}
          colors={colors}
        />

        <DetailMetric
          icon="sunny-outline"
          label={t("weather.uvIndex")}
          value={`${weather.uv ?? "--"}`}
          colors={colors}
        />

        <DetailMetric
          icon="thermometer-outline"
          label={t("weather.dewPoint")}
          value={`${weather.dewpointC ?? "--"}°C`}
          colors={colors}
        />

        <DetailMetric
          icon="eye-outline"
          label={t("weather.cloudCover")}
          value={`${weather.cloud ?? "--"}%`}
          colors={colors}
        />

        <DetailMetric
          icon="cloud-outline"
          label={t("weather.windGust")}          
          value={`${weather.gustKph ?? "--"} km/h`}
          colors={colors}
        />

        <DetailMetric
          icon="compass-outline"
          label={t("weather.windDirection")}          
          value={weather.windDir ?? "--"}
          colors={colors}
        />
      </View>
    </View>
  );
}