import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { useUserLocation } from "@/app/hooks/useUserLocation/useUserLocation";
import { Coords } from "@/app/services/location";
import { ComponentType, Fragment, ReactNode } from "react";
import { ActivityIndicator, Linking, Pressable, Text, View } from "react-native";

export default function LocationGate({
  children,
  Wrapper = Fragment,
}: {
  children: (coords: Coords) => ReactNode;
  Wrapper?: ComponentType<{ children: ReactNode }>;
}) {
  const { t } = useTranslation() 
  const { colors } = useTheme();
  const { status, coords, timedOut, requestPermission, retry } =
    useUserLocation();

  console.warn(coords)

  if (status === "granted" && coords) return <>{children(coords)}</>;

  const needsPermission = status === "undetermined" || status === "denied";
  const loading = !needsPermission && !timedOut;

  const message = needsPermission
    ? t("location.permissionNeeded")
    : timedOut
      ? t("location.notFound")
      : t("location.finding");

  const button = (label: string, onPress: () => void) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={{
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 11,
        alignItems: "center",
      }}
    >
      <Text style={{ color: colors.text.onPrimary, fontWeight: "600" }}>
        {label}
      </Text>
    </Pressable>
  );

  return (
    <Wrapper>
      <View
        style={{
          backgroundColor: colors.background.card,
          borderColor: colors.border.card,
          borderWidth: 1,
          borderRadius: 18,
          padding: 16,
          gap: 12,
          minHeight: 300
        }}
      >
        <Text style={{ color: colors.text.muted, fontSize: 64 }}>{message}</Text>
        {loading && <ActivityIndicator color={colors.primary} size={"large"} />}

        {needsPermission && button(t("location.allow"), requestPermission)}
        {status === "denied" && button(t("location.openSettings"), Linking.openSettings)}
        {status === "granted" && timedOut && button(t("weather.retry"), retry)}
      </View>
    </Wrapper>
  );
}