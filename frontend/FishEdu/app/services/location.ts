import RNLocation from "react-native-location";

export type Coords = { latitude: number; longitude: number };

const PERMISSION = {
  ios: "whenInUse",
  android: { detail: "fine" },
} as const;

RNLocation.configure({
  distanceFilter: 0,
  desiredAccuracy: {
    ios: "best",
    android: "highAccuracy",
  },
  androidProvider: "auto",
  interval: 5000,
  fastestInterval: 2000,
  maxWaitTime: 5000,
  activityType: "other",
  allowsBackgroundLocationUpdates: false,
  pausesLocationUpdatesAutomatically: true,
  showsBackgroundLocationIndicator: false,
});

export const hasLocationPermission = () =>
  RNLocation.checkPermission(PERMISSION);

export const requestLocationPermission = () =>
  RNLocation.requestPermission(PERMISSION);

export const watchLocation = (onChange: (coords: Coords) => void) =>
  RNLocation.subscribeToLocationUpdates((locations) => {
    const latest = locations[locations.length - 1];
    if (!latest) return;

    onChange({
      latitude: latest.latitude,
      longitude: latest.longitude,
    });
  });