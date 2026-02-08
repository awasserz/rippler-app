# Rippler - Workout Tracker App

## Overview

Rippler is a React Native/Expo mobile application designed to transform complex spreadsheet workout plans into a distraction-free mobile experience. The app helps users track their workout progress through a structured program (specifically the "Rippler" powerlifting program), log sets and reps, and review their training history.

The application follows a client-server architecture with an Express backend and a React Native frontend that works across iOS, Android, and web platforms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React Native with Expo SDK 54
- **Navigation**: React Navigation v7 with a combination of:
  - Native Stack Navigator for screen transitions
  - Bottom Tab Navigator for main app sections
- **State Management**: TanStack React Query for server state, React hooks for local state
- **Local Storage**: AsyncStorage for persisting workout logs, exercises, and user preferences
- **Styling**: React Native StyleSheet with a custom theming system supporting light/dark modes
- **Animations**: React Native Reanimated for smooth micro-interactions

### Directory Structure
- `client/` - React Native frontend code
  - `components/` - Reusable UI components (Button, Card, ThemedText, etc.)
  - `screens/` - Screen components (ProgramScreen, WorkoutScreen, HistoryScreen, ExercisesScreen)
  - `navigation/` - Navigation configuration and stack navigators
  - `hooks/` - Custom React hooks (useTheme, useScreenOptions)
  - `constants/` - Theme colors, spacing, typography
  - `types/` - TypeScript type definitions
  - `lib/` - Utility functions and API client
  - `data/` - Hardcoded workout program data
- `server/` - Express backend
- `shared/` - Shared code between client and server (database schema)

### Backend Architecture
- **Framework**: Express.js v5
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` defines database tables
- **API Pattern**: RESTful endpoints prefixed with `/api`

### Data Flow
1. Workout program data is currently hardcoded in `client/data/rippler-program.ts`
2. User workout logs are persisted locally via AsyncStorage
3. Target overrides (custom weight/reps/sets) are stored in AsyncStorage and applied on top of base program data
4. The app supports offline-first functionality for logging workouts
5. Server provides a foundation for future sync capabilities

## App Features

### Goals Tab
- Set goal weights (1RM or training max) for all 16 exercises
- Organized into sections: T1 Main Lifts, T2 Secondary Lifts, T3 Accessories
- Goal weights automatically calculate target weights across all 12 weeks using percentage formulas
- Each week/exercise has a specific percentage multiplier (e.g., Week 1 T1 exercises use ~81.5%, Week 12 uses 100%)
- Changes require explicit save via "Save Goals" button
- Reset to defaults available

### Program Tab
- Browse 12 weeks of the Rippler program with horizontal week selector
- View all training days (Tuesday, Thursday, Saturday, Sunday) with exercise summaries
- **Goal-based weights**: Main lift weights shown on day cards are calculated from goal weights
- Tier-based exercise organization (T1/T2/T3a/T3b) with color-coded badges

### Workout Logging
- Expand exercises to see individual sets
- Log actual weight and reps for each set
- Mark sets complete with checkbox
- Progress bar shows overall completion
- **Goal-calculated targets**: Target weights are automatically calculated from your goal weights using weekly percentages
- **Edit Targets**: Tap the target info row to customize weight/reps/sets for any exercise (changes persist and show "Modified" label)
- Target overrides take precedence over goal-calculated weights

### History Tab
- View all logged workouts chronologically
- See completion status and dates
- Tap to review or continue any workout
- Delete logged workouts

### Exercises Tab
- Browse full exercise library (16 pre-loaded from program)
- Add new exercises with floating action button
- Edit exercise names and add notes
- Delete exercises from library

### Key Design Patterns
- **Theming**: Centralized theme system in `client/constants/theme.ts` with light/dark mode support
- **Component Composition**: Base components (ThemedText, ThemedView) that respect theme context
- **Error Boundaries**: React error boundary pattern for graceful error handling
- **Path Aliases**: `@/` maps to `client/`, `@shared/` maps to `shared/`

## External Dependencies

### Core Technologies
- **Expo SDK 54**: Managed workflow with new architecture enabled
- **PostgreSQL**: Database (configured via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and migrations

### Key Libraries
- **React Navigation**: Navigation container and navigators
- **TanStack React Query**: Data fetching and caching
- **React Native Reanimated**: Animation library
- **React Native Gesture Handler**: Touch handling
- **Expo Haptics**: Tactile feedback on native platforms
- **AsyncStorage**: Local data persistence

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required for server)
- `EXPO_PUBLIC_DOMAIN`: API server domain for client requests
- `REPLIT_DEV_DOMAIN`: Development domain in Replit environment

### Build & Development
- `npm run expo:dev`: Start Expo development server
- `npm run server:dev`: Start Express backend in development
- `npm run db:push`: Push Drizzle schema to database