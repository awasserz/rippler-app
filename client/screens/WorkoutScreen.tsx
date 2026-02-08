import React, { useEffect, useState, useCallback } from "react";
import { View, ScrollView, StyleSheet, Pressable, Modal, TextInput, KeyboardAvoidingView, Platform as RNPlatform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useRoute, useNavigation, RouteProp, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { TierBadge } from "@/components/TierBadge";
import { SetRow } from "@/components/SetRow";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { ripplerProgram } from "@/data/rippler-program";
import {
  getLoggedWorkoutForDay,
  saveLoggedWorkout,
  getTargetOverridesForDay,
  saveTargetOverride,
  getGoalWeights,
} from "@/lib/storage";
import { calculateTargetWeight, getDefaultGoals } from "@/data/exercise-percentages";
import {
  WorkoutDay,
  LoggedWorkout,
  LoggedExercise,
  LoggedSet,
  TargetExercise,
  TargetOverride,
} from "@/types/workout";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type WorkoutRouteProp = RouteProp<RootStackParamList, "Workout">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface EffectiveTarget extends TargetExercise {
  isModified?: boolean;
}

export default function WorkoutScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const route = useRoute<WorkoutRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();

  const { week, day } = route.params;
  const weekWorkouts = ripplerProgram.weeks[String(week)] || [];
  const targetWorkout = weekWorkouts.find((w) => w.day === day);

  const [loggedWorkout, setLoggedWorkout] = useState<LoggedWorkout | null>(null);
  const [expandedExercise, setExpandedExercise] = useState<number | null>(0);
  const [targetOverrides, setTargetOverrides] = useState<TargetOverride[]>([]);
  const [goalWeights, setGoalWeights] = useState<Record<string, number>>({});
  
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingExerciseIndex, setEditingExerciseIndex] = useState<number | null>(null);
  const [editWeight, setEditWeight] = useState("");
  const [editReps, setEditReps] = useState("");
  const [editSets, setEditSets] = useState("");

  const getEffectiveTarget = useCallback((target: TargetExercise, index: number): EffectiveTarget => {
    const override = targetOverrides.find((o) => o.exerciseIndex === index);
    
    let baseWeight = target.weight;
    const mergedGoals = { ...getDefaultGoals(), ...goalWeights };
    const calculatedWeight = calculateTargetWeight(
      target.exercise,
      week,
      day,
      index,
      mergedGoals
    );
    if (calculatedWeight !== null) {
      baseWeight = calculatedWeight;
    }

    if (override) {
      return {
        ...target,
        weight: override.weight !== undefined ? override.weight : baseWeight,
        reps: override.reps !== undefined ? override.reps : target.reps,
        sets: override.sets !== undefined ? override.sets : target.sets,
        isModified: true,
      };
    }
    return { ...target, weight: baseWeight, isModified: false };
  }, [targetOverrides, goalWeights, week, day]);

  const initializeLoggedWorkout = useCallback((): LoggedWorkout => {
    if (!targetWorkout) {
      return {
        id: `${week}-${day}`,
        week,
        day,
        dateLogged: new Date().toISOString(),
        exercises: [],
        completed: false,
      };
    }

    return {
      id: `${week}-${day}`,
      week,
      day,
      dateLogged: new Date().toISOString(),
      exercises: targetWorkout.exercises.map((ex, index) => {
        const effective = getEffectiveTarget(ex, index);
        const totalSets =
          typeof effective.sets === "number"
            ? effective.sets
            : parseInt(String(effective.sets).replace("+", ""), 10);

        return {
          tier: ex.tier,
          exercise: ex.exercise,
          sets: Array.from({ length: totalSets }, (_, i) => ({
            setNumber: i + 1,
            weight: "",
            reps: "",
            completed: false,
          })),
        };
      }),
      completed: false,
    };
  }, [week, day, targetWorkout, getEffectiveTarget]);

  const [dataLoaded, setDataLoaded] = useState(false);

  const loadData = async () => {
    setDataLoaded(false);
    const [overrides, logged, goals] = await Promise.all([
      getTargetOverridesForDay(week, day),
      getLoggedWorkoutForDay(week, day),
      getGoalWeights(),
    ]);
    
    setTargetOverrides(overrides);
    setGoalWeights(goals);
    
    if (logged) {
      setLoggedWorkout(logged);
    } else {
      setLoggedWorkout(null);
    }
    setDataLoaded(true);
  };

  useEffect(() => {
    loadData();
  }, [week, day]);

  useEffect(() => {
    if (dataLoaded && !loggedWorkout && targetWorkout) {
      setLoggedWorkout(initializeLoggedWorkout());
    }
  }, [dataLoaded, targetWorkout]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [week, day])
  );

  const handleToggleSetComplete = async (exerciseIndex: number, setIndex: number) => {
    if (!loggedWorkout) return;

    const updated = { ...loggedWorkout };
    updated.exercises = [...updated.exercises];
    updated.exercises[exerciseIndex] = { ...updated.exercises[exerciseIndex] };
    updated.exercises[exerciseIndex].sets = [...updated.exercises[exerciseIndex].sets];
    updated.exercises[exerciseIndex].sets[setIndex] = {
      ...updated.exercises[exerciseIndex].sets[setIndex],
      completed: !updated.exercises[exerciseIndex].sets[setIndex].completed,
    };

    const allCompleted = updated.exercises.every((ex) =>
      ex.sets.every((s) => s.completed)
    );
    updated.completed = allCompleted;

    setLoggedWorkout(updated);
    await saveLoggedWorkout(updated);
  };

  const handleUpdateWeight = async (
    exerciseIndex: number,
    setIndex: number,
    weight: string
  ) => {
    if (!loggedWorkout) return;

    const updated = { ...loggedWorkout };
    updated.exercises = [...updated.exercises];
    updated.exercises[exerciseIndex] = { ...updated.exercises[exerciseIndex] };
    updated.exercises[exerciseIndex].sets = [...updated.exercises[exerciseIndex].sets];
    updated.exercises[exerciseIndex].sets[setIndex] = {
      ...updated.exercises[exerciseIndex].sets[setIndex],
      weight,
    };

    setLoggedWorkout(updated);
    await saveLoggedWorkout(updated);
  };

  const handleUpdateReps = async (
    exerciseIndex: number,
    setIndex: number,
    reps: string
  ) => {
    if (!loggedWorkout) return;

    const updated = { ...loggedWorkout };
    updated.exercises = [...updated.exercises];
    updated.exercises[exerciseIndex] = { ...updated.exercises[exerciseIndex] };
    updated.exercises[exerciseIndex].sets = [...updated.exercises[exerciseIndex].sets];
    updated.exercises[exerciseIndex].sets[setIndex] = {
      ...updated.exercises[exerciseIndex].sets[setIndex],
      reps,
    };

    setLoggedWorkout(updated);
    await saveLoggedWorkout(updated);
  };

  const handleCompleteWorkout = async () => {
    if (!loggedWorkout) return;

    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    const updated = { ...loggedWorkout, completed: true };
    updated.exercises = updated.exercises.map((ex) => ({
      ...ex,
      sets: ex.sets.map((s) => ({ ...s, completed: true })),
    }));

    setLoggedWorkout(updated);
    await saveLoggedWorkout(updated);
    navigation.goBack();
  };

  const openEditModal = (index: number) => {
    if (!targetWorkout) return;
    
    const effective = getEffectiveTarget(targetWorkout.exercises[index], index);
    setEditingExerciseIndex(index);
    setEditWeight(String(effective.weight));
    setEditReps(String(effective.reps));
    setEditSets(String(effective.sets).replace("+", ""));
    setEditModalVisible(true);
  };

  const handleSaveTarget = async () => {
    if (editingExerciseIndex === null) return;

    const override: TargetOverride = {
      week,
      day,
      exerciseIndex: editingExerciseIndex,
      weight: editWeight,
      reps: editReps,
      sets: editSets,
    };

    await saveTargetOverride(override);
    
    const updatedOverrides = [...targetOverrides];
    const existingIndex = updatedOverrides.findIndex(
      (o) => o.exerciseIndex === editingExerciseIndex
    );
    if (existingIndex !== -1) {
      updatedOverrides[existingIndex] = override;
    } else {
      updatedOverrides.push(override);
    }
    setTargetOverrides(updatedOverrides);

    if (loggedWorkout && targetWorkout) {
      const totalSets = parseInt(String(editSets).replace("+", ""), 10);
      const currentSets = loggedWorkout.exercises[editingExerciseIndex]?.sets.length || 0;
      
      if (totalSets !== currentSets) {
        const updated = { ...loggedWorkout };
        updated.exercises = [...updated.exercises];
        updated.exercises[editingExerciseIndex] = {
          ...updated.exercises[editingExerciseIndex],
          sets: Array.from({ length: totalSets }, (_, i) => {
            const existingSet = loggedWorkout.exercises[editingExerciseIndex]?.sets[i];
            return existingSet || {
              setNumber: i + 1,
              weight: "",
              reps: "",
              completed: false,
            };
          }),
        };
        setLoggedWorkout(updated);
        await saveLoggedWorkout(updated);
      }
    }

    setEditModalVisible(false);
    setEditingExerciseIndex(null);

    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  if (!targetWorkout) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Workout not found</ThemedText>
      </View>
    );
  }

  const renderExercise = (
    target: TargetExercise,
    logged: LoggedExercise | undefined,
    index: number
  ) => {
    const effective = getEffectiveTarget(target, index);
    const isExpanded = expandedExercise === index;
    const completedSets = logged?.sets.filter((s) => s.completed).length || 0;
    const totalSets = logged?.sets.length || 0;

    return (
      <View
        key={index}
        style={[styles.exerciseCard, { backgroundColor: theme.backgroundDefault }]}
      >
        <Pressable
          onPress={() => setExpandedExercise(isExpanded ? null : index)}
          style={styles.exerciseHeader}
        >
          <View style={styles.exerciseInfo}>
            <TierBadge tier={target.tier} />
            <ThemedText type="h4" style={styles.exerciseName}>
              {target.exercise}
            </ThemedText>
          </View>
          <View style={styles.exerciseRight}>
            <View
              style={[
                styles.progressBadge,
                {
                  backgroundColor:
                    completedSets === totalSets && totalSets > 0
                      ? theme.success
                      : theme.backgroundSecondary,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.progressText,
                  {
                    color:
                      completedSets === totalSets && totalSets > 0
                        ? "#FFFFFF"
                        : theme.text,
                  },
                ]}
              >
                {completedSets}/{totalSets}
              </ThemedText>
            </View>
            <Feather
              name={isExpanded ? "chevron-up" : "chevron-down"}
              size={20}
              color={theme.textSecondary}
            />
          </View>
        </Pressable>

        <Pressable 
          style={styles.targetInfo}
          onPress={() => openEditModal(index)}
        >
          <View style={styles.targetRow}>
            <ThemedText style={[styles.targetText, { color: theme.textSecondary }]}>
              Target: {effective.weight === "BW" ? "BW" : `${effective.weight} lbs`} x{" "}
              {effective.reps === "Max" ? "Max" : effective.reps} reps x {effective.sets} sets
            </ThemedText>
            <Feather 
              name="edit-2" 
              size={14} 
              color={effective.isModified ? theme.primary : theme.textSecondary} 
            />
          </View>
          {effective.isModified ? (
            <ThemedText style={[styles.modifiedText, { color: theme.primary }]}>
              Modified
            </ThemedText>
          ) : null}
        </Pressable>

        {isExpanded && logged ? (
          <View style={styles.setsContainer}>
            {logged.sets.map((set, setIndex) => (
              <SetRow
                key={setIndex}
                setNumber={set.setNumber}
                targetWeight={effective.weight}
                targetReps={effective.reps}
                loggedSet={set}
                onToggleComplete={() => handleToggleSetComplete(index, setIndex)}
                onUpdateWeight={(weight) =>
                  handleUpdateWeight(index, setIndex, weight)
                }
                onUpdateReps={(reps) => handleUpdateReps(index, setIndex, reps)}
              />
            ))}
          </View>
        ) : null}
      </View>
    );
  };

  const totalSets = loggedWorkout?.exercises.reduce(
    (acc, ex) => acc + ex.sets.length,
    0
  ) || 0;
  const completedSets = loggedWorkout?.exercises.reduce(
    (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
    0
  ) || 0;

  const editingExerciseName = editingExerciseIndex !== null 
    ? targetWorkout.exercises[editingExerciseIndex]?.exercise 
    : "";

  return (
    <>
      <ScrollView
        style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing["4xl"],
          paddingHorizontal: Spacing.lg,
        }}
      >
        <View style={styles.header}>
          <ThemedText type="h1">Week {week}</ThemedText>
          <ThemedText type="h2" style={{ color: theme.primary }}>
            {day}
          </ThemedText>
        </View>

        <View
          style={[
            styles.progressCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <ThemedText style={[styles.progressLabel, { color: theme.textSecondary }]}>
            Overall Progress
          </ThemedText>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: theme.success,
                  width: totalSets > 0 ? `${(completedSets / totalSets) * 100}%` : "0%",
                },
              ]}
            />
          </View>
          <ThemedText type="h4">
            {completedSets} / {totalSets} sets completed
          </ThemedText>
        </View>

        {targetWorkout.exercises.map((target, index) =>
          renderExercise(target, loggedWorkout?.exercises[index], index)
        )}

        <Button onPress={handleCompleteWorkout} style={styles.completeButton}>
          Complete Workout
        </Button>
      </ScrollView>

      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEditModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={RNPlatform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
            <View style={styles.modalHeader}>
              <ThemedText type="h3">Edit Target</ThemedText>
              <Pressable onPress={() => setEditModalVisible(false)}>
                <Feather name="x" size={24} color={theme.text} />
              </Pressable>
            </View>

            <ThemedText style={[styles.modalSubtitle, { color: theme.primary }]}>
              {editingExerciseName}
            </ThemedText>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Weight (lbs or BW)</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: theme.backgroundSecondary,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                value={editWeight}
                onChangeText={setEditWeight}
                placeholder="e.g., 135 or BW"
                placeholderTextColor={theme.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Reps (number or Max)</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: theme.backgroundSecondary,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                value={editReps}
                onChangeText={setEditReps}
                placeholder="e.g., 5 or Max"
                placeholderTextColor={theme.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Sets</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: theme.backgroundSecondary,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                value={editSets}
                onChangeText={setEditSets}
                keyboardType="number-pad"
                placeholder="e.g., 3"
                placeholderTextColor={theme.textSecondary}
              />
            </View>

            <View style={styles.modalButtons}>
              <Button 
                variant="secondary" 
                onPress={() => setEditModalVisible(false)}
                style={styles.modalButton}
              >
                Cancel
              </Button>
              <Button 
                onPress={handleSaveTarget}
                style={styles.modalButton}
              >
                Save
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  progressCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xl,
  },
  progressLabel: {
    fontSize: 12,
    marginBottom: Spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    marginBottom: Spacing.sm,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  exerciseCard: {
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  exerciseInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  exerciseName: {
    marginLeft: Spacing.sm,
  },
  exerciseRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  progressBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "600",
  },
  targetInfo: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  targetRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  targetText: {
    fontSize: 13,
  },
  modifiedText: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  setsContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  completeButton: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    padding: Spacing.xl,
    paddingBottom: Spacing["3xl"],
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  modalSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.xl,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    fontSize: 13,
    marginBottom: Spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  modalButton: {
    flex: 1,
  },
});
