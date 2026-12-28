import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { useFetchTodayWeather } from "@/app/hooks/weather/useFetchTodayWeather";
import { useFetchWeatherForecast } from "@/app/hooks/weather/useFetchWeatherForecast";
import { useUserLocation } from "@/app/hooks/useUserLocation/useUserLocation";
import { useState } from "react";


type WeatherCardMainProps = {
  latitude: number;
  longitude: number;
};

export default function WeatherCardMain({
  latitude,
  longitude,
}: WeatherCardMainProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const router = useRouter();

  const {
    status,
    canAskAgain,
    requestPermission,
  } = useUserLocation();

  const {
    data: currentWeather,
    loading: currentLoading,
    error: currentError,
  } = useFetchTodayWeather({ latitude, longitude });

  const {
    data: forecast,
    loading: forecastLoading,
  } = useFetchWeatherForecast({ latitude, longitude });

  const [permissionLoading, setPermissionLoading] =
    useState(false);

  const handleLocationPermission = async () => {
    if (status === "denied" && !canAskAgain) {
      await Linking.openSettings();
      return;
    }

    await requestPermission();
  };

  // Permission is still being checked.
  if (status === "checking") {
    return (
      <View style={styles.card}>
        <Text style={styles.muted}>
          Checking location permission...
        </Text>
      </View>
    );
  }

  // Permission is not granted.
  if (status !== "granted") {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Ionicons
            name="location-outline"
            size={28}
            color={colors.primary}
          />

          <Text style={styles.title}>
            {t("weather.title")}
          </Text>
        </View>

        <Text style={styles.muted}>
          {status === "denied"
            ? "Location permission is disabled. Enable it in your device settings to see local weather."
            : "Allow location access to get weather information for your current location."}
        </Text>

        <Pressable
          style={styles.permissionButton}
          onPress={handleLocationPermission}
          disabled={permissionLoading}
        >
          <Ionicons
            name={
              status === "denied"
                ? "settings-outline"
                : "location"
            }
            size={18}
            color="#FFFFFF"
          />

          <Text style={styles.permissionButtonText}>
            {permissionLoading
              ? "Please wait..."
              : status === "denied"
                ? "Open settings"
                : "Allow location"}
          </Text>
        </Pressable>
      </View>
    );
  }

  const todayForecast = forecast?.forecastday[0]?.hour ?? [];

  const rainChance = todayForecast.length
    ? Math.max(
        ...todayForecast.map(
          (hour) => hour.chanceOfRain ?? 0
        )
      )
    : null;

  if (currentLoading || forecastLoading) {
    return (
      <View style={styles.card}>
        <Text style={styles.muted}>
          {t("weather.loading")}
        </Text>
      </View>
    );
  }

  if (currentError || !currentWeather) {
    return (
      <Pressable
        style={styles.card}
        onPress={() => router.push("/(tabs)/weather")}
      >
        <View style={styles.header}>
          <Ionicons
            name="cloud-outline"
            size={24}
            color={colors.primary}
          />

          <Text style={styles.title}>
            {t("weather.title")}
          </Text>
        </View>

        <Text style={styles.muted}>
          {t("weather.unavailableMessage")}
        </Text>

        <Text style={styles.link}>
          {t("weather.tapForForecast")} →
        </Text>
      </Pressable>
    );
  }

  const condition = currentWeather.condition;

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push("/(tabs)/weather")}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            {t("weather.today")}
          </Text>

          <Text style={styles.muted}>
            {condition?.text ??
              t("weather.currentConditions")}
          </Text>
        </View>

        {condition?.icon ? (
          <Image
            source={{ uri: `https:${condition.icon}` }}
            style={styles.weatherIcon}
          />
        ) : (
          <Ionicons
            name="partly-sunny-outline"
            size={42}
            color={colors.primary}
          />
        )}
      </View>

      <View style={styles.temperatureContainer}>
        <Text style={styles.temperature}>
          {currentWeather.tempC ?? "--"}°
        </Text>

        <View>
          <Text style={styles.temperatureUnit}>C</Text>

          <Text style={styles.muted}>
            {t("weather.feelsLike")}{" "}
            {currentWeather.feelslikeC ?? "--"}°
          </Text>
        </View>
      </View>

      <View style={styles.metrics}>
        <Metric
          icon="water-outline"
          label={t("weather.humidity")}
          value={`${currentWeather.humidity ?? "--"}%`}
          colors={colors}
        />

        <Metric
          icon="speedometer-outline"
          label={t("weather.wind")}
          value={`${currentWeather.windKph ?? "--"} km/h`}
          colors={colors}
        />

        <Metric
          icon="rainy-outline"
          label={t("weather.rainChance")}
          value={
            rainChance === null
              ? "--"
              : `${rainChance}%`
          }
          colors={colors}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.link}>
          {t("weather.viewForecast")}
        </Text>

        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.primary}
        />
      </View>
    </Pressable>
  );
}

function Metric({
  icon,
  label,
  value,
  colors,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  colors: AppColors;
}) {
  return (
    <View style={{ flex: 1, gap: 5 }}>
      <Ionicons
        name={icon}
        size={19}
        color={colors.secondary}
      />

      <Text
        style={{
          color: colors.text.main,
          fontWeight: "600",
        }}
      >
        {value}
      </Text>

      <Text
        style={{
          color: colors.text.muted,
          fontSize: 11,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.background.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border.card,
      padding: 16,
      gap: 16,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      color: colors.text.main,
      fontSize: 17,
      fontWeight: "700",
    },
    muted: {
      color: colors.text.muted,
      fontSize: 13,
    },
    weatherIcon: {
      width: 52,
      height: 52,
    },
    temperatureContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    temperature: {
      color: colors.text.main,
      fontSize: 52,
      fontWeight: "700",
    },
    temperatureUnit: {
      color: colors.text.main,
      fontSize: 18,
      fontWeight: "600",
    },
    metrics: {
      flexDirection: "row",
      borderTopWidth: 1,
      borderTopColor: colors.border.subtle,
      paddingTop: 14,
      gap: 10,
    },
    footer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderTopWidth: 1,
      borderTopColor: colors.border.subtle,
      paddingTop: 12,
    },
    link: {
      color: colors.primary,
      fontWeight: "600",
      fontSize: 13,
    },
    permissionButton: {
      backgroundColor: colors.primary,
      borderRadius: 10,
      minHeight: 46,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 9,
      paddingHorizontal: 14,
    },
    permissionButtonText: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "600",
    },
  });