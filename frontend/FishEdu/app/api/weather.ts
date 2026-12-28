export type WeatherConditionApiResponse = {
  text: string | null;
  icon: string | null;
  code: number | null;
}

export type CurrentWeatherApiResponse = {
  lastUpdated: string | null;
  lastUpdatedEpoch: number | null;

  tempC: number | null;
  tempF: number | null;

  feelslikeC: number | null;
  feelslikeF: number | null;

  windchillC: number | null;
  windchillF: number | null;

  heatindexC: number | null;
  heatindexF: number | null;

  dewpointC: number | null;
  dewpointF: number | null;

  condition: WeatherConditionApiResponse | null;

  windMph: number | null;
  windKph: number | null;
  windDegree: number | null;
  windDir: string | null;

  pressureMb: number | null;
  pressureIn: number | null;

  precipMm: number | null;
  precipIn: number | null;

  humidity: number | null;
  cloud: number | null;

  isDay: number | null;
  uv: number | null;

  gustMph: number | null;
  gustKph: number | null;
}

export type HourlyForecastApiResponse = {
  timeEpoch: number | null;
  time: string | null;

  tempC: number | null;
  tempF: number | null;

  condition: WeatherConditionApiResponse | null;

  windMph: number | null;
  windKph: number | null;
  windDegree: number | null;
  windDir: string | null;

  pressureMb: number | null;
  pressureIn: number | null;

  precipMm: number | null;
  precipIn: number | null;
  snowCm: number | null;

  humidity: number | null;
  cloud: number | null;

  feelslikeC: number | null;
  feelslikeF: number | null;

  windchillC: number | null;
  windchillF: number | null;

  heatindexC: number | null;
  heatindexF: number | null;

  dewpointC: number | null;
  dewpointF: number | null;

  willItRain: number | null;
  willItSnow: number | null;

  isDay: number | null;

  visKm: number | null;
  visMiles: number | null;

  chanceOfRain: number | null;
  chanceOfSnow: number | null;

  gustMph: number | null;
  gustKph: number | null;

  uv: number | null;
}

export type ForecastDayApiResponse = {
  date: string;
  dateEpoch: number | null;
  hour: HourlyForecastApiResponse[];
}

export type WeatherForecastApiResponse = {
  forecastday: ForecastDayApiResponse[];
}
