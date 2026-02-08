import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { TierBadge } from "@/components/TierBadge";
import { useTheme } from "@/hooks/useTheme";
import { TargetExercise } from "@/types/workout";
import { BorderRadius, Spacing } from "@/constants/theme";

interface ExerciseCardProps {
  exercise: TargetExercise;
  onPress?: () => void;
  loggedData?: {
    weight?: number | string;
    reps?: number | string;
    completedSets?: number;
  };
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ExerciseCard({ exercise, onPress, loggedData }: ExerciseCardProps) {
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

  const formatWeight = (weight: number | string) => {
    if (weight === "BW") return "BW";
    return `${weight} lbs`;
  };

  const formatReps = (reps: number | string) => {
    if (reps === "Max") return "AMRAP";
    return `${reps}`;
  };

  const formatSets = (sets: number | string) => {
    const setsStr = String(sets);
    if (setsStr.includes("+")) {
      return setsStr.replace("+", "+ AMRAP");
    }
    return setsStr;
  };

  const totalSets =
    typeof exercise.sets === "number"
      ? exercise.sets
      : parseInt(String(exercise.sets).replace("+", ""), 10);

  const hasLog = loggedData && loggedData.completedSets !== undefined;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        { backgroundColor: theme.backgroundDefault },
        animatedStyle,
      ]}
    >
      <View style={styles.header}>
        <TierBadge tier={exercise.tier} />
        {hasLog ? (
          <View
            style={[
              styles.progressBadge,
              {
                backgroundColor:
                  loggedData.completedSets === totalSets
                    ? theme.success
                    : theme.secondary,
              },
            ]}
          >
            <ThemedText style={styles.progressText}>
              {loggedData.completedSets}/{totalSets}
            </ThemedText>
          </View>
        ) : null}
      </View>

      <ThemedText type="h3" style={styles.exerciseName}>
        {exercise.exercise}
      </ThemedText>

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <ThemedText style={[styles.detailLabel, { color: theme.textSecondary }]}>
            Weight
          </ThemedText>
          <ThemedText type="h4">{formatWeight(exercise.weight)}</ThemedText>
        </View>

        <View style={styles.detailItem}>
          <ThemedText style={[styles.detailLabel, { color: theme.textSecondary }]}>
            Reps
          </ThemedText>
          <ThemedText type="h4">{formatReps(exercise.reps)}</ThemedText>
        </View>

        <View style={styles.detailItem}>
          <ThemedText style={[styles.detailLabel, { color: theme.textSecondary }]}>
            Sets
          </ThemedText>
          <ThemedText type="h4">{formatSets(exercise.sets)}</ThemedText>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  exerciseName: {
    marginBottom: Spacing.md,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    marginBottom: Spacing.xs,
  },
  progressBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
