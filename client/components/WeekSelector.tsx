import React from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface WeekSelectorProps {
  totalWeeks: number;
  currentWeek: number;
  onWeekChange: (week: number) => void;
}

export function WeekSelector({
  totalWeeks,
  currentWeek,
  onWeekChange,
}: WeekSelectorProps) {
  const { theme } = useTheme();

  const handleWeekPress = (week: number) => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    onWeekChange(week);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {Array.from({ length: totalWeeks }, (_, i) => i + 1).map((week) => {
        const isSelected = week === currentWeek;
        return (
          <Pressable
            key={week}
            onPress={() => handleWeekPress(week)}
            style={[
              styles.weekButton,
              {
                backgroundColor: isSelected
                  ? theme.primary
                  : theme.backgroundDefault,
                borderColor: isSelected ? theme.primary : theme.border,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.weekText,
                { color: isSelected ? "#FFFFFF" : theme.text },
              ]}
            >
              W{week}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  weekButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  weekText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
