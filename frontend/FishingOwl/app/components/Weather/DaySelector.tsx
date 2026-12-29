import { ForecastDayApiResponse } from "@/app/api/weather";
import { AppColors } from "@/app/constants/theme";
import { useTranslation } from "@/app/hooks/useTranslation/useTranslation";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";

export default function DaySelector({
  days,
  selectedDay,
  onSelect,
  colors,
}: {
  days: ForecastDayApiResponse[];
  selectedDay: number;
  onSelect: (index: number) => void;
  colors: AppColors;
}) {
  const { t, languageCode } = useTranslation();
  
  return (
    <View style={{ flexDirection: "row", gap: 8, marginVertical: 20 }}>
      {days.map((day, index) => {
        const selected = selectedDay === index;

        const date = new Date(`${day.date}T12:00:00`);

       const label =
        index === 0
          ? t("weather.today")
          : index === 1
            ? t("weather.tomorrow")
            : date.toLocaleDateString(languageCode, { weekday: "short" });

        const temps = day.hour
          .map((hour) => hour.tempC)
          .filter((temp): temp is number => temp !== null);

        const min = temps.length ? Math.min(...temps) : null;
        const max = temps.length ? Math.max(...temps) : null;

        const icon = day.hour.find((hour) => hour.condition?.icon)
          ?.condition?.icon;

        return (
          <Pressable
            key={day.date}
            onPress={() => onSelect(index)}
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 14,
              alignItems: "center",
              gap: 5,
              backgroundColor: selected
                ? colors.primary
                : colors.background.card,
              borderWidth: 1,
              borderColor: selected
                ? colors.primary
                : colors.border.card,
            }}
          >
            <Text
              style={{
                color: selected ? colors.text.onPrimary : colors.text.muted,
                fontWeight: "600",
                fontSize: 12,
              }}
            >
              {label}
            </Text>

            {icon ? (
              <Image
                source={{ uri: `https:${icon}` }}
                style={{ width: 34, height: 34 }}
              />
            ) : (
              <Ionicons
                name="cloud-outline"
                size={30}
                color={selected ? colors.text.onPrimary : colors.primary}
              />
            )}

            <Text
              style={{
                color: selected ? colors.text.onPrimary : colors.text.main,
                fontWeight: "700",
              }}
            >
              {max !== null ? `${Math.round(max)}°` : "--"}
            </Text>

            <Text
              style={{
                color: selected ? colors.text.onPrimary : colors.text.muted,
                fontSize: 11,
              }}
            >
              {min !== null ? `${Math.round(min)}°` : "--"}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
