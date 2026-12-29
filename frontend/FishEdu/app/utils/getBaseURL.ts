import Constants from "expo-constants";
import { Platform } from "react-native";

export const getBaseURL = () => {
  const port = "8000";
  const host = Constants.expoConfig?.hostUri?.split(":")[0];

  if (__DEV__ && host && host !== "localhost" && host !== "127.0.0.1") {
    return `http://${host}:${port}`;
  }

  const address =
    Platform.OS === "android"
      ? "10.0.2.2"
      : "localhost";

  return `http://${address}:${port}`;
};