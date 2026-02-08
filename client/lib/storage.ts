import AsyncStorage from "@react-native-async-storage/async-storage";
import { Exercise, LoggedWorkout, TargetOverride } from "@/types/workout";
import { ripplerProgram } from "@/data/rippler-program";

const KEYS = {
  EXERCISES: "@rippler/exercises",
  LOGGED_WORKOUTS: "@rippler/logged_workouts",
  CURRENT_WEEK: "@rippler/current_week",
  TARGET_OVERRIDES: "@rippler/target_overrides",
  GOAL_WEIGHTS: "@rippler/goal_weights",
};

export async function getExercises(): Promise<Exercise[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.EXERCISES);
    if (data) {
      return JSON.parse(data);
    }
    const defaultExercises: Exercise[] = ripplerProgram.exercises.map(
      (name, index) => ({
        id: `ex_${index}`,
        name,
      })
    );
    await AsyncStorage.setItem(KEYS.EXERCISES, JSON.stringify(defaultExercises));
    return defaultExercises;
  } catch (error) {
    console.error("Error getting exercises:", error);
    return [];
  }
}

export async function saveExercises(exercises: Exercise[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.EXERCISES, JSON.stringify(exercises));
  } catch (error) {
    console.error("Error saving exercises:", error);
  }
}

export async function addExercise(name: string, notes?: string): Promise<Exercise> {
  const exercises = await getExercises();
  const newExercise: Exercise = {
    id: `ex_${Date.now()}`,
    name,
    notes,
  };
  exercises.push(newExercise);
  await saveExercises(exercises);
  return newExercise;
}

export async function updateExercise(
  id: string,
  updates: Partial<Exercise>
): Promise<void> {
  const exercises = await getExercises();
  const index = exercises.findIndex((e) => e.id === id);
  if (index !== -1) {
    exercises[index] = { ...exercises[index], ...updates };
    await saveExercises(exercises);
  }
}

export async function deleteExercise(id: string): Promise<void> {
  const exercises = await getExercises();
  const filtered = exercises.filter((e) => e.id !== id);
  await saveExercises(filtered);
}

export async function getLoggedWorkouts(): Promise<LoggedWorkout[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.LOGGED_WORKOUTS);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("Error getting logged workouts:", error);
    return [];
  }
}

export async function saveLoggedWorkout(workout: LoggedWorkout): Promise<void> {
  try {
    const workouts = await getLoggedWorkouts();
    const existingIndex = workouts.findIndex((w) => w.id === workout.id);
    if (existingIndex !== -1) {
      workouts[existingIndex] = workout;
    } else {
      workouts.push(workout);
    }
    await AsyncStorage.setItem(KEYS.LOGGED_WORKOUTS, JSON.stringify(workouts));
  } catch (error) {
    console.error("Error saving logged workout:", error);
  }
}

export async function deleteLoggedWorkout(id: string): Promise<void> {
  try {
    const workouts = await getLoggedWorkouts();
    const filtered = workouts.filter((w) => w.id !== id);
    await AsyncStorage.setItem(KEYS.LOGGED_WORKOUTS, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error deleting logged workout:", error);
  }
}

export async function getLoggedWorkoutForDay(
  week: number,
  day: string
): Promise<LoggedWorkout | null> {
  const workouts = await getLoggedWorkouts();
  return workouts.find((w) => w.week === week && w.day === day) || null;
}

export async function getCurrentWeek(): Promise<number> {
  try {
    const data = await AsyncStorage.getItem(KEYS.CURRENT_WEEK);
    if (data) {
      return parseInt(data, 10);
    }
    return 1;
  } catch (error) {
    console.error("Error getting current week:", error);
    return 1;
  }
}

export async function setCurrentWeek(week: number): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.CURRENT_WEEK, week.toString());
  } catch (error) {
    console.error("Error setting current week:", error);
  }
}

export async function getTargetOverrides(): Promise<TargetOverride[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.TARGET_OVERRIDES);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("Error getting target overrides:", error);
    return [];
  }
}

export async function saveTargetOverride(override: TargetOverride): Promise<void> {
  try {
    const overrides = await getTargetOverrides();
    const existingIndex = overrides.findIndex(
      (o) =>
        o.week === override.week &&
        o.day === override.day &&
        o.exerciseIndex === override.exerciseIndex
    );
    if (existingIndex !== -1) {
      overrides[existingIndex] = override;
    } else {
      overrides.push(override);
    }
    await AsyncStorage.setItem(KEYS.TARGET_OVERRIDES, JSON.stringify(overrides));
  } catch (error) {
    console.error("Error saving target override:", error);
  }
}

export async function getTargetOverride(
  week: number,
  day: string,
  exerciseIndex: number
): Promise<TargetOverride | null> {
  const overrides = await getTargetOverrides();
  return (
    overrides.find(
      (o) => o.week === week && o.day === day && o.exerciseIndex === exerciseIndex
    ) || null
  );
}

export async function getTargetOverridesForDay(
  week: number,
  day: string
): Promise<TargetOverride[]> {
  const overrides = await getTargetOverrides();
  return overrides.filter((o) => o.week === week && o.day === day);
}

export async function getGoalWeights(): Promise<Record<string, number>> {
  try {
    const data = await AsyncStorage.getItem(KEYS.GOAL_WEIGHTS);
    if (data) {
      return JSON.parse(data);
    }
    return {};
  } catch (error) {
    console.error("Error getting goal weights:", error);
    return {};
  }
}

export async function saveGoalWeights(
  goalWeights: Record<string, number>
): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.GOAL_WEIGHTS, JSON.stringify(goalWeights));
  } catch (error) {
    console.error("Error saving goal weights:", error);
  }
}

export async function getGoalWeight(exerciseName: string): Promise<number | null> {
  const goals = await getGoalWeights();
  return goals[exerciseName] || null;
}

export async function setGoalWeight(
  exerciseName: string,
  weight: number
): Promise<void> {
  const goals = await getGoalWeights();
  goals[exerciseName] = weight;
  await saveGoalWeights(goals);
}
