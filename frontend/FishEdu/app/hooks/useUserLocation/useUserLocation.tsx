import { Coords, hasLocationPermission, requestLocationPermission, watchLocation } from "@/app/services/location";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AppState } from "react-native";

type Status = "checking" | "undetermined" | "denied" | "granted";

type LocationState = {
  status: Status;
  coords: Coords | null;
  timedOut: boolean;
  requestPermission: () => Promise<void>;
  retry: () => void;
};

const LocationContext = createContext<LocationState | null>(null);

function useLocationPermission() {
  const [status, setStatus] = useState<Status>("checking");

  const check = useCallback(async () => {
    const granted = await hasLocationPermission().catch(() => false);
    setStatus((previous) =>
      granted ? "granted" : previous === "denied" ? "denied" : "undetermined"
    );
  }, []);

  useEffect(() => {
    check();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") check();
    });
    return () => subscription.remove();
  }, [check]);

  const requestPermission = useCallback(async () => {
    const granted = await requestLocationPermission().catch(() => false);
    setStatus(granted ? "granted" : "denied");
  }, []);

  return { status, requestPermission };
}

function useLocationSubscription(enabled: boolean) {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setCoords(null);
      return;
    }

    setTimedOut(false);
    const timer = setTimeout(() => setTimedOut(true), 15000);

    const unsubscribe = watchLocation((next) => {
      clearTimeout(timer);
      setCoords((previous) =>
        previous?.latitude === next.latitude &&
        previous?.longitude === next.longitude
          ? previous
          : next
      );
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [enabled, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { coords, timedOut, retry };
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const permission = useLocationPermission();
  const location = useLocationSubscription(permission.status === "granted");

  return (
    <LocationContext.Provider value={{ ...permission, ...location }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useUserLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useUserLocation must be used inside LocationProvider");
  }
  return context;
}