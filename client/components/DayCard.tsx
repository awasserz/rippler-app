import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { WorkoutDay } from "@/types/workout";
import { BorderRadius, Spacing } from "@/constants/theme";

interface DayCardProps {
  workout: WorkoutDay;
  onPress: () => void;
  isCompleted?: boolean;
  completedSets?: number;
  totalSets?: number;
  mainLiftWeight?: number | string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function DayCard({
  workout,
  onPress,
  isCompleted,
  completedSets = 0,
  totalSets = 0,
  mainLiftWeight,
}: DayCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const mainLift = workout.exercises.find((e) => e.tier === "T1");

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        {
          backgroundColor: theme.backgroundDefault,
          borderLeftColor: isCompleted ? theme.success : theme.primary,
        },
        animatedStyle,
      ]}
      testID={`day-card-${workout.day}`}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="h4">{workout.day}</ThemedText>
          {isCompleted ? (
            <View
              style={[styles.completedBadge, { backgroundColor: theme.success }]}
            >
              <Feather name="check" size={14} color="#FFFFFF" />
            </View>
          ) : totalSets > 0 ? (
            <ThemedText
              style={[styles.progressText, { color: theme.textSecondary }]}
            >
              {completedSets}/{totalSets} sets
            </ThemedText>
          ) : null}
        </View>

        {mainLift ? (
          <ThemedText style={[styles.mainLift, { color: theme.textSecondary }]}>
            {mainLift.exercise} - {mainLiftWeight !== undefined ? mainLiftWeight : mainLift.weight} lbs x {mainLift.reps} x{" "}
            {mainLift.sets}
          </ThemedText>
        ) : null}

        <View style={styles.exercises}>
          {workout.exercises.slice(0, 4).map((ex, index) => (
            <View
              key={index}
              style={[styles.exerciseTag, { backgroundColor: theme.backgroundSecondary }]}
            >
              <ThemedText style={styles.exerciseTagText}>{ex.tier}</ThemedText>
            </View>
          ))}
        </View>
      </View>

      <Feather name="chevron-right" size={20} color={theme.textSecondary} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
  },
  mainLift: {
    fontSize: 14,
    marginBottom: Spacing.sm,
  },
  exercises: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  exerciseTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  exerciseTagText: {
    fontSize: 11,
    fontWeight: "600",
  },
  completedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    fontSize: 12,
  },
});
