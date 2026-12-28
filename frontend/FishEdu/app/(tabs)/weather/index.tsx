import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useCallback, useDeferredValue, useState } from "react";

import { HourlyForecastApiResponse } from "@/app/api/weather";
import Container from "@/app/components/ui/Container";
import DailyWeatherSummary from "@/app/components/Weather/DailyWeatherSummary";
import HourlyWeatherRow from "@/app/components/Weather/HourlyWeatherRow";
import LocationGate from "@/app/components/Weather/LocationGate";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { Coords } from "@/app/services/location";
import CurrentWeatherDetails from "../../components/Weather/CurrentWeatherDetails";
import DaySelector from "../../components/Weather/DaySelector";
import { useFetchTodayWeather } from "../../hooks/weather/useFetchTodayWeather";
import { useFetchWeatherForecast } from "../../hooks/weather/useFetchWeatherForecast";

export default function WeatherScreen() {
  return (
    <LocationGate Wrapper={Container}>
      {(coords) => <WeatherContent {...coords} />}
    </LocationGate>
  );
}

function WeatherContent({ latitude, longitude }: Coords) {
  const { t } = useTranslation()
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [selectedDay, setSelectedDay] = useState(0);

  const {
    data: currentWeather,
    loading: currentLoading,
  } = useFetchTodayWeather({ latitude: latitude, longitude: longitude });

  const {
    data: forecast,
    loading: forecastLoading,
    error,
    refetch,
  } = useFetchWeatherForecast({ latitude, longitude });

  const days = forecast?.forecastday ?? [];
  const isLoading = currentLoading || forecastLoading;

  const deferredDay = useDeferredValue(selectedDay);

  const renderHour = useCallback(
    ({ item }: { item: HourlyForecastApiResponse }) => (
      <HourlyWeatherRow hour={item} colors={colors} />
    ),
    [colors]
  );

  const selectedForecast = days[deferredDay];

  if (isLoading) {
    return (
      <Container>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.muted}>{t("weather.loadingForecast")}</Text>
        </View>
      </Container>
    );
  }

  if (error || !selectedForecast) {
    return (
      <Container>
        <View style={styles.center}>
          <Ionicons
            name="cloud-offline-outline"
            size={42}
            color={colors.text.muted}
          />
          <Text style={styles.title}>{t("weather.unavailableTitle")}</Text>
          <Text style={styles.muted}>
            {t("weather.checkConnection")}
          </Text>
          <Pressable style={styles.retryButton} onPress={refetch}>
            <Text style={styles.retryText}>{t("weather.retry")}</Text>
          </Pressable>
        </View>
      </Container>
    );
  }

  return (
    <Container>
      <FlatList
        style={styles.screen}
        contentContainerStyle={styles.content}
        data={selectedForecast.hour}
        keyExtractor={(_, index) => String(index)}
        renderItem={renderHour}
        initialNumToRender={6}
        windowSize={5}
        ListHeaderComponent={
          <View>
            <Text style={styles.screenTitle}>{t("weather.forecastTitle")}</Text>
  
            <Text style={styles.muted}>
              {t("weather.forecastSubtitle")}
            </Text>
  
            <DaySelector
              days={days}
              selectedDay={selectedDay}
              onSelect={setSelectedDay}
              colors={colors}
            />
  
            {deferredDay === 0 && currentWeather && (
              <CurrentWeatherDetails
                weather={currentWeather}
                colors={colors}
              />
            )}
            
            <DailyWeatherSummary
              day={selectedForecast}
              colors={colors}
              isToday={selectedDay === 0}
            />
  
            <Text style={styles.sectionTitle}>{t("weather.forecastTitle")}</Text>
            <Text style={[styles.muted, styles.bottom]}>
              {t("weather.hourlySubtitle")}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.muted}>{t("weather.noHourly")}</Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background.app,
    },
    content: {
      padding: 16,
      paddingBottom: 32,
    },
    screenTitle: {
      color: colors.text.main,
      fontSize: 24,
      fontWeight: "700",
    },
    sectionTitle: {
      color: colors.text.main,
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 5,
    },
    title: {
      color: colors.text.main,
      fontSize: 18,
      fontWeight: "700",
    },
    muted: {
      color: colors.text.muted,
      fontSize: 13,
      marginTop: 4,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background.app,
      padding: 24,
      gap: 10,
    },
    retryButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 20,
      paddingVertical: 11,
      borderRadius: 12,
      marginTop: 10,
    },
    retryText: {
      color: colors.text.onPrimary,
      fontWeight: "600",
    },

    bottom: {
      paddingBottom: 12
    }
  });
