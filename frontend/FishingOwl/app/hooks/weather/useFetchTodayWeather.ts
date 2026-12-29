import { CurrentWeatherApiResponse } from "@/app/api/weather";
import { useFetchQuerySingle } from "../useFetchQuery/useFetchQuerySingle";
import { useLanguage } from "../useLanguage/useLanguage";


interface UseFetchTodayWeatherArguments {
  latitude: number;
  longitude: number;
}

export const useFetchTodayWeather = ({
  latitude,
  longitude,
}: UseFetchTodayWeatherArguments) => {
  const { language } = useLanguage();
  let apiLanguage = language === 'en' ? null : language
  
  const endpoint =
    `weather?latitude=${latitude}&longitude=${longitude}`;

  const localStorageId =
    `todayWeather_${latitude.toFixed(4)}_${longitude.toFixed(4)}`;

  const {
    data,
    error,
    loading,
    refetch,
  } = useFetchQuerySingle<CurrentWeatherApiResponse>({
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