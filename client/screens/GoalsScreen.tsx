import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Card } from "@/components/Card";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getGoalWeights, saveGoalWeights } from "@/lib/storage";
import {
  getDefaultGoals,
  getExerciseListForGoals,
} from "@/data/exercise-percentages";

export default function GoalsScreen() {
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  const [goals, setGoals] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const loadGoals = useCallback(async () => {
    setLoading(true);
    try {
      const savedGoals = await getGoalWeights();
      const defaultGoals = getDefaultGoals();
      const mergedGoals = { ...defaultGoals, ...savedGoals };
      setGoals(mergedGoals);
      setHasChanges(false);
    } catch (error) {
      console.error("Error loading goals:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadGoals();
    }, [loadGoals])
  );

  const handleGoalChange = (exercise: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setGoals((prev) => ({ ...prev, [exercise]: numValue }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveGoalWeights(goals);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setHasChanges(false);
    } catch (error) {
      console.error("Error saving goals:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    const defaultGoals = getDefaultGoals();
    setGoals(defaultGoals);
    setHasChanges(true);
  };

  const exerciseList = getExerciseListForGoals();
  const mainLifts = exerciseList.slice(0, 4);
  const t2Lifts = exerciseList.slice(4, 8);
  const t3Lifts = exerciseList.slice(8);

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.primary} />
      </ThemedView>
    );
  }

  const renderExerciseInput = (exercise: string, label?: string) => {
    const isBodyweight = exercise === "Pull Ups";

    return (
      <View key={exercise} style={styles.inputRow}>
        <ThemedText style={styles.exerciseLabel}>
          {label || exercise}
        </ThemedText>
        {isBodyweight ? (
          <View
            style={[
              styles.inputDisabled,
              { backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <ThemedText style={styles.bodyweightText}>BW</ThemedText>
          </View>
        ) : (
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundSecondary,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            value={goals[exercise]?.toString() || ""}
            onChangeText={(text) => handleGoalChange(exercise, text)}
            keyboardType="decimal-pad"
            placeholder="0"
            placeholderTextColor={theme.textSecondary}
          />
        )}
        <ThemedText style={styles.unitLabel}>lbs</ThemedText>
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing.md,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.description}>
          Enter your goal or training max for each exercise. Targets throughout
          the 12-week program will be calculated based on these values.
        </ThemedText>

        <Card style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            T1 - Main Lifts (1RM Goals)
          </ThemedText>
          {mainLifts.map((exercise) => renderExerciseInput(exercise))}
        </Card>

        <Card style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            T2 - Secondary Lifts
          </ThemedText>
          {t2Lifts.map((exercise) => renderExerciseInput(exercise))}
        </Card>

        <Card style={styles.section}>
          <ThemedText style={styles.sectionTitle}>T3 - Accessories</ThemedText>
          {t3Lifts.map((exercise) => renderExerciseInput(exercise))}
        </Card>

        <View style={styles.buttonRow}>
          <Pressable
            style={[
              styles.button,
              styles.resetButton,
              { borderColor: theme.border },
            ]}
            onPress={handleReset}
          >
            <ThemedText style={styles.resetButtonText}>Reset Defaults</ThemedText>
          </Pressable>

          <Pressable
            style={[
              styles.button,
              styles.saveButton,
              {
                backgroundColor: hasChanges ? theme.primary : theme.border,
                opacity: saving ? 0.7 : 1,
              },
            ]}
            onPress={handleSave}
            disabled={saving || !hasChanges}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <ThemedText style={styles.saveButtonText}>
                {hasChanges ? "Save Goals" : "Saved"}
              </ThemedText>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: Spacing.lg,
    opacity: 0.8,
  },
  section: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: Spacing.md,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  exerciseLabel: {
    flex: 1,
    fontSize: 14,
  },
  input: {
    width: 80,
    height: 40,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.sm,
    fontSize: 16,
    textAlign: "center",
  },
  inputDisabled: {
    width: 80,
    height: 40,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  bodyweightText: {
    fontSize: 14,
    fontWeight: "600",
    opacity: 0.6,
  },
  unitLabel: {
    width: 30,
    marginLeft: Spacing.xs,
    fontSize: 14,
    opacity: 0.6,
  },
  buttonRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: "center",
    alignItems: "center",
  },
  resetButton: {
    borderWidth: 1,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {},
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
