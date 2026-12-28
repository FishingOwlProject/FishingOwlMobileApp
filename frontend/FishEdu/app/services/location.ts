import * as Location from "expo-location";

export type Coords = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: number;
};

export const hasLocationPermission = async () => {
  const permission =
    await Location.getForegroundPermissionsAsync();

  return permission.granted;
};

export const getLocationPermission = async () => {
  return Location.getForegroundPermissionsAsync();
};

export const requestLocationPermission = async () => {
  return Location.requestForegroundPermissionsAsync();
};

const mapLocation = (
  location: Location.LocationObject
): Coords => ({
  latitude: location.coords.latitude,
  longitude: location.coords.longitude,
  accuracy: location.coords.accuracy,
  timestamp: location.timestamp,
});

export const getCurrentLocation = async (): Promise<Coords> => {
  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  const coords = mapLocation(location);

  console.log("CURRENT GPS LOCATION:", coords);

  return coords;
};

export const watchLocation = (
  onChange: (coords: Coords) => void
) => {
  return Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      timeInterval: 5000,
      distanceInterval: 5,
    },
    (location) => {
      const coords = mapLocation(location);

      console.log("GPS UPDATE:", coords);

      onChange(coords);
    }
  );
};
