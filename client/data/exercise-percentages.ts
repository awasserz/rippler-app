import { ripplerProgram } from "./rippler-program";

export interface ExerciseReference {
  name: string;
  goalWeight: number;
}

export interface PercentageEntry {
  week: number;
  day: string;
  exerciseIndex: number;
  percentage: number;
  reps: number | "Max";
  sets: number | string;
}

const REFERENCE_GOALS: Record<string, number> = {
  "Bench": 188,
  "Squat": 214,
  "OHP": 130,
  "TB Deadlift": 318,
  "Incline Bench": 145,
  "CGBP": 160,
  "Back Extensions": 50,
  "Leg Press": 350,
  "Seated DB Press": 60,
  "Side Lateral": 24,
  "Incline DB Press": 70,
  "DB Pull Over": 34,
  "Pull Ups": 0,
  "EZ Bar Curl": 70,
  "Leverage Row": 120,
  "Rear Delt Flyes": 25,
  "TEST BENCH 1RM": 188,
  "TEST SQUAT 1RM": 214,
  "TEST OHP 1RM": 130,
  "TEST DEADLIFT 1RM": 318,
};

export function getDefaultGoals(): Record<string, number> {
  return { ...REFERENCE_GOALS };
}

export interface ProgramPercentages {
  [exerciseName: string]: {
    week: number;
    day: string;
    exerciseIndex: number;
    percentage: number;
    reps: number | string;
    sets: number | string;
    originalWeight: number | string;
  }[];
}

const T1_EXERCISES = ["Bench", "Squat", "OHP", "TB Deadlift"];
const T2_EXERCISES = ["Incline Bench", "CGBP", "Back Extensions", "Leg Press"];
const T3_EXERCISES = [
  "Seated DB Press",
  "Side Lateral",
  "Incline DB Press",
  "DB Pull Over",
  "Pull Ups",
  "EZ Bar Curl",
  "Leverage Row",
  "Rear Delt Flyes",
];

const T1_WEEK_PERCENTAGES: Record<number, number> = {
  1: 0.85,
  2: 0.9,
  3: 0.875,
  4: 0.925,
  5: 0.9,
  6: 0.95,
  7: 0.925,
  8: 0.975,
  9: 0.95,
  10: 1.0,
  11: 0.9,
};

const T2_WEEK_PERCENTAGES: Record<number, number> = {
  1: 0.8,
  2: 0.85,
  3: 0.9,
  4: 0.825,
  5: 0.875,
  6: 0.925,
  7: 0.85,
  8: 0.9,
  9: 0.95,
  10: 1.0,
};

function roundToNearestFive(value: number): number {
  return Math.round(value / 5) * 5;
}

export function buildPercentageScheme(): ProgramPercentages {
  const scheme: ProgramPercentages = {};

  for (const weekNum of Object.keys(ripplerProgram.weeks)) {
    const days = ripplerProgram.weeks[weekNum as keyof typeof ripplerProgram.weeks];
    for (const dayData of days) {
      for (let i = 0; i < dayData.exercises.length; i++) {
        const ex = dayData.exercises[i];
        const exerciseName = ex.exercise;
        const weight = ex.weight;

        if (!scheme[exerciseName]) {
          scheme[exerciseName] = [];
        }

        let percentage = 1;
        const refGoal = REFERENCE_GOALS[exerciseName];

        if (typeof weight === "number" && refGoal && refGoal > 0) {
          percentage = weight / refGoal;
        }

        scheme[exerciseName].push({
          week: dayData.week,
          day: dayData.day,
          exerciseIndex: i,
          percentage,
          reps: ex.reps,
          sets: ex.sets,
          originalWeight: weight,
        });
      }
    }
  }

  return scheme;
}

export function calculateTargetWeight(
  exerciseName: string,
  week: number,
  day: string,
  exerciseIndex: number,
  goalWeights: Record<string, number>
): number | string | null {
  const scheme = buildPercentageScheme();
  const entries = scheme[exerciseName];

  if (!entries) return null;

  const entry = entries.find(
    (e) => e.week === week && e.day === day && e.exerciseIndex === exerciseIndex
  );

  if (!entry) return null;

  if (entry.originalWeight === "BW" || exerciseName === "Pull Ups") return "BW";

  const goalWeight = goalWeights[exerciseName];
  if (!goalWeight || goalWeight === 0) {
    return entry.originalWeight as number;
  }

  if (exerciseName.startsWith("TEST ")) {
    return goalWeight;
  }

  if (T3_EXERCISES.includes(exerciseName)) {
    return goalWeight;
  }

  if (T1_EXERCISES.includes(exerciseName)) {
    const percentage = T1_WEEK_PERCENTAGES[week];
    if (!percentage) return entry.originalWeight as number;
    const raw = goalWeight * percentage;
    return week >= 4 ? roundToNearestFive(raw) : raw;
  }

  if (T2_EXERCISES.includes(exerciseName)) {
    const percentage = T2_WEEK_PERCENTAGES[week];
    if (!percentage) return entry.originalWeight as number;
    const raw = goalWeight * percentage;
    return week >= 4 ? roundToNearestFive(raw) : raw;
  }

  return entry.originalWeight as number;
}

export function getExerciseListForGoals(): string[] {
  const mainLifts = ["Bench", "Squat", "OHP", "TB Deadlift"];
  const t2Lifts = ["Incline Bench", "CGBP", "Back Extensions", "Leg Press"];
  const t3Lifts = [
    "Seated DB Press",
    "Side Lateral",
    "Incline DB Press",
    "DB Pull Over",
    "Pull Ups",
    "EZ Bar Curl",
    "Leverage Row",
    "Rear Delt Flyes",
  ];

  return [...mainLifts, ...t2Lifts, ...t3Lifts];
}
