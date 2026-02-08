import React from "react";
import { View, StyleSheet, Pressable, TextInput } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { LoggedSet } from "@/types/workout";
import { BorderRadius, Spacing } from "@/constants/theme";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface SetRowProps {
  setNumber: number;
  targetWeight: number | string;
  targetReps: number | string;
  loggedSet?: LoggedSet;
  onToggleComplete: () => void;
  onUpdateWeight: (weight: string) => void;
  onUpdateReps: (reps: string) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function SetRow({
  setNumber,
  targetWeight,
  targetReps,
  loggedSet,
  onToggleComplete,
  onUpdateWeight,
  onUpdateReps,
}: SetRowProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const isCompleted = loggedSet?.completed ?? false;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleToggle = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    scale.value = withSequence(
      withSpring(0.95, { damping: 15 }),
      withSpring(1, { damping: 15 })
    );
    onToggleComplete();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isCompleted
            ? `${theme.success}15`
            : theme.backgroundSecondary,
        },
      ]}
    >
      <View style={styles.setNumber}>
        <ThemedText style={[styles.setLabel, { color: theme.textSecondary }]}>
          Set {setNumber}
        </ThemedText>
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.targetLabel, { color: theme.textSecondary }]}>
          {targetWeight === "BW" ? "BW" : `${targetWeight}`}
        </ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
          value={loggedSet?.weight?.toString() ?? ""}
          onChangeText={onUpdateWeight}
          placeholder={targetWeight === "BW" ? "BW" : String(targetWeight)}
          placeholderTextColor={theme.textSecondary}
          keyboardType="numeric"
          testID={`set-${setNumber}-weight-input`}
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.targetLabel, { color: theme.textSecondary }]}>
          {targetReps === "Max" ? "Max" : `${targetReps}`}
        </ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
          value={loggedSet?.reps?.toString() ?? ""}
          onChangeText={onUpdateReps}
          placeholder={targetReps === "Max" ? "Max" : String(targetReps)}
          placeholderTextColor={theme.textSecondary}
          keyboardType="numeric"
          testID={`set-${setNumber}-reps-input`}
        />
      </View>

      <AnimatedPressable
        onPress={handleToggle}
        style={[
          styles.checkButton,
          {
            backgroundColor: isCompleted ? theme.success : theme.backgroundDefault,
            borderColor: isCompleted ? theme.success : theme.border,
          },
          animatedStyle,
        ]}
        testID={`set-${setNumber}-complete-button`}
      >
        <Feather
          name={isCompleted ? "check" : "circle"}
          size={20}
          color={isCompleted ? "#FFFFFF" : theme.textSecondary}
        />
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  setNumber: {
    width: 50,
  },
  setLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  inputGroup: {
    flex: 1,
  },
  targetLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  input: {
    height: 36,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    paddingHorizontal: Spacing.sm,
    fontSize: 14,
    fontWeight: "500",
  },
  checkButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
});
