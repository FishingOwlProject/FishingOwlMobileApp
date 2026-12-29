
import { Stack } from "expo-router";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import FishDetails from "@/app/components/FishDetails/FishDetails";


export default function FishDetailsScreen() {
  const { colors } = useTheme();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background.app,
          },
        }}
      />

      <FishDetails />
    </>
  );
}
