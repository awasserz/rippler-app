# Workout Tracker App - Design Guidelines

## Brand Identity

**Purpose**: Transform a complex spreadsheet workout plan into a distraction-free mobile experience that keeps users focused during training sessions.

**Aesthetic Direction**: Focused and Athletic - Clean typography, purposeful layouts, confident use of space. The app should feel like a reliable training partner, not a cluttered dashboard. Think: essential information, zero friction.

**Memorable Element**: Large, tappable workout cards with bold exercise names and a satisfying tap-to-complete interaction. The app celebrates progress without distracting from the workout.

---

## Navigation Architecture

**Root Navigation**: Tab Navigation (3 tabs)

**Screens**:
1. **Today** (Tab 1) - View and complete today's scheduled workout
2. **History** (Tab 2) - Calendar view of past workouts and progress
3. **Profile** (Tab 3) - User settings and workout plan management

**Modal Screens**:
- Exercise Detail - Instructions, form tips, video (if available)
- Edit Workout - Modify exercises, sets, reps
- Import Workout Plan - Upload/paste from spreadsheet

---

## Screen Specifications

### 1. Today Screen
**Purpose**: Start and complete today's workout

**Layout**:
- Transparent header, title "Today", right button: "Edit"
- Scrollable content
- Top inset: headerHeight + Spacing.xl
- Bottom inset: tabBarHeight + Spacing.xl

**Components**:
- Workout title card (e.g., "Upper Body A")
- Exercise cards (list) - each shows exercise name, sets × reps, weight
- Tappable checkbox to mark sets complete
- Floating action button: "Start Workout" (when not in progress)
- Empty state when no workout scheduled (illustration: empty-workout.png)

### 2. History Screen
**Purpose**: Review past workouts and track progress

**Layout**:
- Transparent header, title "History"
- Calendar view at top (shows days with completed workouts)
- Scrollable list below calendar
- Top inset: headerHeight + Spacing.xl
- Bottom inset: tabBarHeight + Spacing.xl

**Components**:
- Mini calendar (current month, dots on completed days)
- Workout history cards (date, workout name, duration, completion status)
- Empty state for new users (illustration: empty-history.png)

### 3. Profile Screen
**Purpose**: Manage settings and workout plan

**Layout**:
- Default header, title "Profile"
- Scrollable content
- Top inset: Spacing.xl
- Bottom inset: tabBarHeight + Spacing.xl

**Components**:
- Avatar (editable, 1 preset generated: avatar-default.png)
- Display name field
- Settings list:
  - Import Workout Plan
  - Rest Timer Settings
  - Weight Units (kg/lb)
  - Theme (Light/Dark)
  - Notifications

### 4. Exercise Detail (Modal)
**Purpose**: View exercise instructions and form guidance

**Layout**:
- Standard modal with close button
- Scrollable content

**Components**:
- Exercise name (large, bold)
- Placeholder image/video area
- Instructions text
- Notes section

### 5. Import Workout Plan (Modal)
**Purpose**: Upload workout plan from spreadsheet

**Layout**:
- Standard modal header with "Cancel" and "Import" buttons
- Scrollable form

**Components**:
- Text area for pasting spreadsheet data
- Format instructions
- Sample format example
- Import button (disabled until valid data pasted)

---

## Color Palette

**Primary**: #1E88E5 (Athletic Blue) - CTAs, active states, progress
**Secondary**: #00ACC1 (Energetic Teal) - Accents, highlights
**Success**: #43A047 (Completed Green) - Checkmarks, finished sets
**Background**: #FAFAFA (Light), #121212 (Dark)
**Surface**: #FFFFFF (Light), #1E1E1E (Dark)
**Text Primary**: #212121 (Light), #FFFFFF (Dark)
**Text Secondary**: #757575 (Light), #B0B0B0 (Dark)
**Disabled**: #BDBDBD

---

## Typography

**Font**: System Font (SF Pro for iOS, Roboto for Android)

**Type Scale**:
- Hero: 32px, Bold (Workout titles)
- H1: 24px, Bold (Screen titles)
- H2: 20px, Semibold (Exercise names)
- Body: 16px, Regular (Instructions, descriptions)
- Caption: 14px, Regular (Metadata, labels)
- Small: 12px, Regular (Timestamps)

---

## Visual Design

- Exercise cards: 12px border radius, subtle elevation (shadow for floating action button only)
- Floating Action Button shadow: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- Checkboxes: Use Feather "circle" (unchecked) and "check-circle" (checked) icons
- Tab icons: "home" (Today), "calendar" (History), "user" (Profile)
- All touchable elements have opacity feedback (0.7) when pressed

---

## Assets to Generate

1. **icon.png** - App icon featuring a dumbbell or checkmark in Athletic Blue
   - WHERE USED: Device home screen

2. **splash-icon.png** - Simplified version of app icon
   - WHERE USED: Launch screen

3. **empty-workout.png** - Illustration of a calendar with gentle checkmark
   - WHERE USED: Today screen when no workout scheduled

4. **empty-history.png** - Illustration of an empty progress chart
   - WHERE USED: History screen for new users

5. **avatar-default.png** - Simple athletic silhouette avatar
   - WHERE USED: Profile screen default avatar

---

**Key Interaction**: Tapping an exercise set checkbox should feel satisfying - use Success color with subtle scale animation (0.95 → 1.0) on completion.