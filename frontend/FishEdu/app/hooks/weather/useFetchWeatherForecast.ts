import { WeatherForecastApiResponse } from "@/app/api/weather";
import { useFetchQuerySingle } from "../useFetchQuery/useFetchQuerySingle";
import { useLanguage } from "../useLanguage/useLanguage";


interface UseFetchWeatherForecastArguments {
  latitude: number;
  longitude: number;
}

export const useFetchWeatherForecast = ({
  latitude,
  longitude,
}: UseFetchWeatherForecastArguments) => {
  const { language } = useLanguage();

  let apiLanguage = language === 'en' ? null : language

  const endpoint =
    `weather/forecast?latitude=${latitude}&longitude=${longitude}`;

  const localStorageId =
    `weatherForecast_${latitude.toFixed(4)}_${longitude.toFixed(4)}`;

  const {
    data,
    error,
    loading,
    refetch,
  } = useFetchQuerySingle<WeatherForecastApiResponse>({
    endpoint,
    localStorageId,
    language,
    apiLanguage
  });

  return {
    data,
    error,
    loading,
    refetch,
  };
};