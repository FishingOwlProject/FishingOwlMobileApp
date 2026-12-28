import {
  Coords,
  getCurrentLocation,
  getLocationPermission,
  requestLocationPermission,
  watchLocation,
} from "@/app/services/location";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { AppState } from "react-native";

type Status =
  | "checking"
  | "undetermined"
  | "denied"
  | "granted";

type LocationState = {
  status: Status;
  canAskAgain: boolean;
  coords: Coords | null;
  timedOut: boolean;
  requestPermission: () => Promise<void>;
  retry: () => void;
};

const LocationContext =
  createContext<LocationState | null>(null);

function useLocationPermission() {
  const [status, setStatus] =
    useState<Status>("checking");

  const [canAskAgain, setCanAskAgain] =
    useState(true);

  const check = useCallback(async () => {
    try {
      const permission = await getLocationPermission();

      setStatus(
        permission.granted
          ? "granted"
          : permission.status === "denied"
            ? "denied"
            : "undetermined"
      );

      setCanAskAgain(permission.canAskAgain);
    } catch (error) {
      console.error("Permission check failed:", error);
    }
  }, []);

  useEffect(() => {
    check();

    const subscription = AppState.addEventListener(
      "change",
      (state) => {
        if (state === "active") {
          check();
        }
      }
    );

    return () => subscription.remove();
  }, [check]);

  const requestPermission = useCallback(async () => {
    try {
      const permission = await requestLocationPermission();

      setStatus(
        permission.granted ? "granted" : "denied"
      );

      setCanAskAgain(permission.canAskAgain);
    } catch (error) {
      console.error("Permission request failed:", error);
      await check();
    }
  }, [check]);

  return {
    status,
    canAskAgain,
    requestPermission,
  };
}

function useLocationSubscription(enabled: boolean) {
  const [coords, setCoords] =
    useState<Coords | null>(null);

  const [attempt, setAttempt] = useState(0);

  const [timedOut, setTimedOut] =
    useState(false);

  useEffect(() => {
    if (!enabled) {
      setCoords(null);
      setTimedOut(false);
      return;
    }

    let active = true;
    let receivedLocation = false;

    let subscription:
      | Awaited<ReturnType<typeof watchLocation>>
      | null = null;

    setCoords(null);
    setTimedOut(false);

    const handleLocation = (next: Coords) => {
      if (!active) return;

      receivedLocation = true;

      clearTimeout(timer);

      setTimedOut(false);
      setCoords(next);

      console.log("USER LOCATION:", next);
    };

    const timer = setTimeout(() => {
      if (active && !receivedLocation) {
        console.log("GPS LOCATION TIMEOUT");
        setTimedOut(true);
      }
    }, 15000);

    // Request a fresh GPS position.
    getCurrentLocation()
      .then(handleLocation)
      .catch((error) => {
        console.error("Current location error:", error);
      });

    // Continue receiving GPS updates.
    watchLocation(handleLocation)
      .then((result) => {
        if (active) {
          subscription = result;
        } else {
          result.remove();
        }
      })
      .catch((error) => {
        console.error("Location subscription error:", error);
      });

    return () => {
      active = false;
      clearTimeout(timer);
      subscription?.remove();
    };
  }, [enabled, attempt]);

  const retry = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  return {
    coords,
    timedOut,
    retry,
  };
}

export function LocationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const permission = useLocationPermission();

  const location = useLocationSubscription(
    permission.status === "granted"
  );

  return (
    <LocationContext.Provider
      value={{
        ...permission,
        ...location,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useUserLocation() {
  const context = useContext(LocationContext);

  if (!context) {
    throw new Error(
      "useUserLocation must be used inside LocationProvider"
    );
  }

  return context;
}
