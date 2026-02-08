import React, { useEffect, useState, useCallback } from "react";
import { View, FlatList, StyleSheet, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { WeekSelector } from "@/components/WeekSelector";
import { DayCard } from "@/components/DayCard";
import { useTheme } from "@/hooks/useTheme";
import { ripplerProgram } from "@/data/rippler-program";
import { getLoggedWorkouts, getCurrentWeek, setCurrentWeek, getGoalWeights } from "@/lib/storage";
import { calculateTargetWeight, getDefaultGoals } from "@/data/exercise-percentages";
import { WorkoutDay, LoggedWorkout } from "@/types/workout";
import { Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProgramScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();

  const [selectedWeek, setSelectedWeek] = useState(1);
  const [loggedWorkouts, setLoggedWorkouts] = useState<LoggedWorkout[]>([]);
  const [goalWeights, setGoalWeights] = useState<Record<string, number>>({});
  const [refreshing, setRefreshing] = useState(false);

  const totalWeeks = Object.keys(ripplerProgram.weeks).length;
  const weekWorkouts = ripplerProgram.weeks[String(selectedWeek)] || [];

  const loadData = async () => {
    const [logged, currentWeek, goals] = await Promise.all([
      getLoggedWorkouts(),
      getCurrentWeek(),
      getGoalWeights(),
    ]);
    setLoggedWorkouts(logged);
    setSelectedWeek(currentWeek);
    setGoalWeights(goals);
  };

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleWeekChange = async (week: number) => {
    setSelectedWeek(week);
    await setCurrentWeek(week);
  };

  const getWorkoutProgress = (workout: WorkoutDay) => {
    const logged = loggedWorkouts.find(
      (w) => w.week === workout.week && w.day === workout.day
    );
    if (!logged) return { isCompleted: false, completedSets: 0, totalSets: 0 };

    let completedSets = 0;
    let totalSets = 0;

    logged.exercises.forEach((ex) => {
      ex.sets.forEach((set) => {
        totalSets++;
        if (set.completed) completedSets++;
      });
    });

    return {
      isCompleted: logged.completed,
      completedSets,
      totalSets,
    };
  };

  const handleDayPress = (workout: WorkoutDay) => {
    navigation.navigate("Workout", {
      week: workout.week,
      day: workout.day,
    });
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <ThemedText type="h1" style={styles.title}>
        The Rippler
      </ThemedText>
      <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
        12-Week Strength Program
      </ThemedText>
      <WeekSelector
        totalWeeks={totalWeeks}
        currentWeek={selectedWeek}
        onWeekChange={handleWeekChange}
      />
      <ThemedText type="h4" style={styles.weekTitle}>
        Week {selectedWeek}
      </ThemedText>
    </View>
  );

  const getMainLiftWeight = (workout: WorkoutDay): number | string | undefined => {
    const mainLift = workout.exercises.find((e) => e.tier === "T1");
    if (!mainLift) return undefined;

    const mainLiftIndex = workout.exercises.findIndex((e) => e.tier === "T1");
    const mergedGoals = { ...getDefaultGoals(), ...goalWeights };
    const calculatedWeight = calculateTargetWeight(
      mainLift.exercise,
      workout.week,
      workout.day,
      mainLiftIndex,
      mergedGoals
    );

    return calculatedWeight !== null ? calculatedWeight : mainLift.weight;
  };

  const renderItem = ({ item }: { item: WorkoutDay }) => {
    const progress = getWorkoutProgress(item);
    const mainLiftWeight = getMainLiftWeight(item);
    return (
      <DayCard
        workout={item}
        onPress={() => handleDayPress(item)}
        isCompleted={progress.isCompleted}
        completedSets={progress.completedSets}
        totalSets={progress.totalSets}
        mainLiftWeight={mainLiftWeight}
      />
    );
  };

  return (
    <FlatList
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      data={weekWorkouts}
      renderItem={renderItem}
      keyExtractor={(item) => `${item.week}-${item.day}`}
      ListHeaderComponent={renderHeader}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.xs,
  },
  subtitle: {
    marginBottom: Spacing.lg,
  },
  weekTitle: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
});
