import { WorkoutProgram } from "@/types/workout";

export const ripplerProgram: WorkoutProgram = {
  exercises: [
    "Back Extensions",
    "Bench",
    "CGBP",
    "DB Pull Over",
    "EZ Bar Curl",
    "Incline Bench",
    "Incline DB Press",
    "Leg Press",
    "Leverage Row",
    "OHP",
    "Pull Ups",
    "Rear Delt Flyes",
    "Seated DB Press",
    "Side Lateral",
    "Squat",
    "TB Deadlift",
  ],
  weeks: {
    "1": [
      {
        week: 1,
        day: "Tuesday",
        dateSerial: 44705,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 153, reps: 5, sets: 3 },
          { tier: "T2", exercise: "Incline Bench", weight: 116, reps: 6, sets: 5 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 1,
        day: "Thursday",
        dateSerial: 44707,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 174.25, reps: 5, sets: 3 },
          { tier: "T2", exercise: "Back Extensions", weight: 36, reps: 6, sets: 5 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 1,
        day: "Saturday",
        dateSerial: 44709,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 102, reps: 5, sets: 3 },
          { tier: "T2", exercise: "CGBP", weight: 128, reps: 6, sets: 5 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 1,
        day: "Sunday",
        dateSerial: 44710,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 255, reps: 5, sets: 3 },
          { tier: "T2", exercise: "Leg Press", weight: 280, reps: 6, sets: 5 },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 5 },
        ],
      },
    ],
    "2": [
      {
        week: 2,
        day: "Tuesday",
        dateSerial: 44712,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 162, reps: 3, sets: "4+" },
          { tier: "T2", exercise: "Incline Bench", weight: 123.25, reps: 5, sets: 5 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 2,
        day: "Thursday",
        dateSerial: 44714,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 184.5, reps: 3, sets: "4+" },
          { tier: "T2", exercise: "Back Extensions", weight: 38.25, reps: 5, sets: 5 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 2,
        day: "Saturday",
        dateSerial: 44716,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 108, reps: 3, sets: "4+" },
          { tier: "T2", exercise: "CGBP", weight: 136, reps: 5, sets: 5 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 2,
        day: "Sunday",
        dateSerial: 44717,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 270, reps: 3, sets: "4+" },
          { tier: "T2", exercise: "Leg Press", weight: 297.5, reps: 5, sets: 5 },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 5 },
        ],
      },
    ],
    "3": [
      {
        week: 3,
        day: "Tuesday",
        dateSerial: 44719,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 157.5, reps: 4, sets: 3 },
          { tier: "T2", exercise: "Incline Bench", weight: 130.5, reps: 4, sets: "5+" },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 3,
        day: "Thursday",
        dateSerial: 44721,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 179.375, reps: 4, sets: 3 },
          { tier: "T2", exercise: "Back Extensions", weight: 40.5, reps: 4, sets: "5+" },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 3,
        day: "Saturday",
        dateSerial: 44723,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 105, reps: 4, sets: 3 },
          { tier: "T2", exercise: "CGBP", weight: 144, reps: 4, sets: "5+" },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 5 },
        ],
      },
      {
        week: 3,
        day: "Sunday",
        dateSerial: 44724,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 262.5, reps: 4, sets: 3 },
          { tier: "T2", exercise: "Leg Press", weight: 315, reps: 4, sets: "5+" },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 5 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 5 },
        ],
      },
    ],
    "4": [
      {
        week: 4,
        day: "Tuesday",
        dateSerial: 44726,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 165, reps: 2, sets: 5 },
          { tier: "T2", exercise: "Incline Bench", weight: 120, reps: 6, sets: 4 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 50, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "Side Lateral", weight: 15, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 4,
        day: "Thursday",
        dateSerial: 44728,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 190, reps: 2, sets: 5 },
          { tier: "T2", exercise: "Back Extensions", weight: 35, reps: 6, sets: 4 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 4,
        day: "Saturday",
        dateSerial: 44730,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 110, reps: 2, sets: 5 },
          { tier: "T2", exercise: "CGBP", weight: 130, reps: 6, sets: 4 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 4,
        day: "Sunday",
        dateSerial: 44731,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 280, reps: 2, sets: 5 },
          { tier: "T2", exercise: "Leg Press", weight: 290, reps: 6, sets: 4 },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 4 },
        ],
      },
    ],
    "5": [
      {
        week: 5,
        day: "Tuesday",
        dateSerial: 44733,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 160, reps: 4, sets: "3+" },
          { tier: "T2", exercise: "Incline Bench", weight: 125, reps: 5, sets: 4 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 5,
        day: "Thursday",
        dateSerial: 44735,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 185, reps: 4, sets: "3+" },
          { tier: "T2", exercise: "Back Extensions", weight: 40, reps: 5, sets: 4 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 5,
        day: "Saturday",
        dateSerial: 44737,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 110, reps: 4, sets: "3+" },
          { tier: "T2", exercise: "CGBP", weight: 140, reps: 5, sets: 4 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 5,
        day: "Sunday",
        dateSerial: 44738,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 270, reps: 4, sets: "3+" },
          { tier: "T2", exercise: "Leg Press", weight: 305, reps: 5, sets: 4 },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 4 },
        ],
      },
    ],
    "6": [
      {
        week: 6,
        day: "Tuesday",
        dateSerial: 44740,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 170, reps: 2, sets: 4 },
          { tier: "T2", exercise: "Incline Bench", weight: 135, reps: 4, sets: "4+" },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 6,
        day: "Thursday",
        dateSerial: 44742,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 195, reps: 2, sets: 4 },
          { tier: "T2", exercise: "Back Extensions", weight: 40, reps: 4, sets: "4+" },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 6,
        day: "Saturday",
        dateSerial: 44744,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 115, reps: 2, sets: 4 },
          { tier: "T2", exercise: "CGBP", weight: 150, reps: 4, sets: "4+" },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 4 },
        ],
      },
      {
        week: 6,
        day: "Sunday",
        dateSerial: 44745,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 285, reps: 2, sets: 4 },
          { tier: "T2", exercise: "Leg Press", weight: 325, reps: 4, sets: "4+" },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 4 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 4 },
        ],
      },
    ],
    "7": [
      {
        week: 7,
        day: "Tuesday",
        dateSerial: 44747,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 165, reps: 3, sets: 3 },
          { tier: "T2", exercise: "Incline Bench", weight: 125, reps: 6, sets: 3 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 7,
        day: "Thursday",
        dateSerial: 44749,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 190, reps: 3, sets: 3 },
          { tier: "T2", exercise: "Back Extensions", weight: 40, reps: 6, sets: 3 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 7,
        day: "Saturday",
        dateSerial: 44751,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 110, reps: 3, sets: 3 },
          { tier: "T2", exercise: "CGBP", weight: 135, reps: 6, sets: 3 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 7,
        day: "Sunday",
        dateSerial: 44752,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 275, reps: 3, sets: 3 },
          { tier: "T2", exercise: "Leg Press", weight: 310, reps: 6, sets: 3 },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 3 },
        ],
      },
    ],
    "8": [
      {
        week: 8,
        day: "Tuesday",
        dateSerial: 44754,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 165, reps: 3, sets: "3+" },
          { tier: "T2", exercise: "Incline Bench", weight: 130, reps: 5, sets: "3+" },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 8,
        day: "Thursday",
        dateSerial: 44756,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 190, reps: 3, sets: "3+" },
          { tier: "T2", exercise: "Back Extensions", weight: 42.5, reps: 5, sets: "3+" },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 8,
        day: "Saturday",
        dateSerial: 44758,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 110, reps: 3, sets: "3+" },
          { tier: "T2", exercise: "CGBP", weight: 145, reps: 5, sets: "3+" },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 8,
        day: "Sunday",
        dateSerial: 44759,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 280, reps: 3, sets: "3+" },
          { tier: "T2", exercise: "Leg Press", weight: 330, reps: 5, sets: "3+" },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 3 },
        ],
      },
    ],
    "9": [
      {
        week: 9,
        day: "Tuesday",
        dateSerial: 44761,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 175, reps: 2, sets: 3 },
          { tier: "T2", exercise: "Incline Bench", weight: 140, reps: 4, sets: 3 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 60, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "Side Lateral", weight: 24, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 9,
        day: "Thursday",
        dateSerial: 44763,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 200, reps: 2, sets: 3 },
          { tier: "T2", exercise: "Back Extensions", weight: 50, reps: 4, sets: 3 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 70, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 9,
        day: "Saturday",
        dateSerial: 44765,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 120, reps: 2, sets: 3 },
          { tier: "T2", exercise: "CGBP", weight: 155, reps: 4, sets: 3 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 70, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 34, reps: "Max", sets: 3 },
        ],
      },
      {
        week: 9,
        day: "Sunday",
        dateSerial: 44766,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 295, reps: 2, sets: 3 },
          { tier: "T2", exercise: "Leg Press", weight: 350, reps: 4, sets: 3 },
          { tier: "T3a", exercise: "Leverage Row", weight: 120, reps: "Max", sets: 3 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 25, reps: "Max", sets: 3 },
        ],
      },
    ],
    "10": [
      {
        week: 10,
        day: "Tuesday",
        dateSerial: 44768,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 170, reps: 3, sets: 2 },
          { tier: "T2", exercise: "Incline Bench", weight: 130, reps: 6, sets: 2 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 40, reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "Side Lateral", weight: 10, reps: "Max", sets: 2 },
        ],
      },
      {
        week: 10,
        day: "Thursday",
        dateSerial: 44770,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 195, reps: 3, sets: 2 },
          { tier: "T2", exercise: "Back Extensions", weight: 42.5, reps: 6, sets: 2 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 50, reps: "Max", sets: 2 },
        ],
      },
      {
        week: 10,
        day: "Saturday",
        dateSerial: 44772,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 115, reps: 3, sets: 2 },
          { tier: "T2", exercise: "CGBP", weight: 145, reps: 6, sets: 2 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 50, reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 20, reps: "Max", sets: 2 },
        ],
      },
      {
        week: 10,
        day: "Sunday",
        dateSerial: 44773,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 285, reps: 3, sets: 2 },
          { tier: "T2", exercise: "Leg Press", weight: 330, reps: 6, sets: 2 },
          { tier: "T3a", exercise: "Leverage Row", weight: 90, reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 15, reps: "Max", sets: 2 },
        ],
      },
    ],
    "11": [
      {
        week: 11,
        day: "Tuesday",
        dateSerial: 44775,
        exercises: [
          { tier: "T1", exercise: "Bench", weight: 180, reps: 1, sets: 2 },
          { tier: "T2", exercise: "Incline Bench", weight: 140, reps: 5, sets: 2 },
          { tier: "T3a", exercise: "Seated DB Press", weight: 40, reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "Side Lateral", weight: 10, reps: "Max", sets: 2 },
        ],
      },
      {
        week: 11,
        day: "Thursday",
        dateSerial: 44777,
        exercises: [
          { tier: "T1", exercise: "Squat", weight: 205, reps: 1, sets: 2 },
          { tier: "T2", exercise: "Back Extensions", weight: 50, reps: 5, sets: 2 },
          { tier: "T3a", exercise: "Pull Ups", weight: "BW", reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "EZ Bar Curl", weight: 50, reps: "Max", sets: 2 },
        ],
      },
      {
        week: 11,
        day: "Saturday",
        dateSerial: 44779,
        exercises: [
          { tier: "T1", exercise: "OHP", weight: 125, reps: 1, sets: 2 },
          { tier: "T2", exercise: "CGBP", weight: 155, reps: 5, sets: 2 },
          { tier: "T3a", exercise: "Incline DB Press", weight: 50, reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "DB Pull Over", weight: 20, reps: "Max", sets: 2 },
        ],
      },
      {
        week: 11,
        day: "Sunday",
        dateSerial: 44780,
        exercises: [
          { tier: "T1", exercise: "TB Deadlift", weight: 305, reps: 1, sets: 2 },
          { tier: "T2", exercise: "Leg Press", weight: 350, reps: 5, sets: 2 },
          { tier: "T3a", exercise: "Leverage Row", weight: 90, reps: "Max", sets: 2 },
          { tier: "T3b", exercise: "Rear Delt Flyes", weight: 15, reps: "Max", sets: 2 },
        ],
      },
    ],
    "12": [
      {
        week: 12,
        day: "Tuesday",
        dateSerial: 44782,
        exercises: [
          { tier: "T1", exercise: "TEST BENCH 1RM", weight: 188, reps: 1, sets: 1 },
        ],
      },
      {
        week: 12,
        day: "Thursday",
        dateSerial: 44784,
        exercises: [
          { tier: "T1", exercise: "TEST SQUAT 1RM", weight: 214, reps: 1, sets: 1 },
        ],
      },
      {
        week: 12,
        day: "Saturday",
        dateSerial: 44786,
        exercises: [
          { tier: "T1", exercise: "TEST OHP 1RM", weight: 130, reps: 1, sets: 1 },
        ],
      },
      {
        week: 12,
        day: "Sunday",
        dateSerial: 44787,
        exercises: [
          { tier: "T1", exercise: "TEST DEADLIFT 1RM", weight: 318, reps: 1, sets: 1 },
        ],
      },
    ],
  },
};
