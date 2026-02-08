export type Tier = "T1" | "T2" | "T3a" | "T3b";

export interface Exercise {
  id: string;
  name: string;
  notes?: string;
}

export interface TargetExercise {
  tier: Tier;
  exercise: string;
  weight: number | string;
  reps: number | string;
  sets: number | string;
}

export interface WorkoutDay {
  week: number;
  day: string;
  dateSerial: number;
  exercises: TargetExercise[];
}

export interface LoggedSet {
  setNumber: number;
  weight: number | string;
  reps: number | string;
  completed: boolean;
}

export interface LoggedExercise {
  tier: Tier;
  exercise: string;
  sets: LoggedSet[];
  notes?: string;
}

export interface LoggedWorkout {
  id: string;
  week: number;
  day: string;
  dateLogged: string;
  exercises: LoggedExercise[];
  completed: boolean;
}

export interface WorkoutProgram {
  exercises: string[];
  weeks: Record<string, WorkoutDay[]>;
}

export interface TargetOverride {
  week: number;
  day: string;
  exerciseIndex: number;
  weight?: number | string;
  reps?: number | string;
  sets?: number | string;
}
