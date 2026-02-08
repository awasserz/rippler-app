import React, { useEffect, useState, useCallback } from "react";
import { View, FlatList, StyleSheet, RefreshControl, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { getLoggedWorkouts, deleteLoggedWorkout } from "@/lib/storage";
import { LoggedWorkout } from "@/types/workout";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface HistoryCardProps {
  workout: LoggedWorkout;
  onPress: () => void;
  onDelete: () => void;
}

function HistoryCard({ workout, onPress, onDelete }: HistoryCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const completedSets = workout.exercises.reduce(
    (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
    0
  );
  const totalSets = workout.exercises.reduce(
    (acc, ex) => acc + ex.sets.length,
    0
  );

  const dateLogged = new Date(workout.dateLogged);
  const formattedDate = dateLogged.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.historyCard,
        {
          backgroundColor: theme.backgroundDefault,
          borderLeftColor: workout.completed ? theme.success : theme.primary,
        },
        animatedStyle,
      ]}
    >
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View>
            <ThemedText type="h4">
              Week {workout.week} - {workout.day}
            </ThemedText>
            <ThemedText style={[styles.dateText, { color: theme.textSecondary }]}>
              {formattedDate}
            </ThemedText>
          </View>
          {workout.completed ? (
            <View style={[styles.completedBadge, { backgroundColor: theme.success }]}>
              <Feather name="check" size={14} color="#FFFFFF" />
            </View>
          ) : null}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <ThemedText style={[styles.statValue, { color: theme.primary }]}>
              {completedSets}/{totalSets}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
              Sets
            </ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={[styles.statValue, { color: theme.primary }]}>
              {workout.exercises.length}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
              Exercises
            </ThemedText>
          </View>
        </View>

        <View style={styles.exercisesList}>
          {workout.exercises.slice(0, 2).map((ex, index) => (
            <ThemedText
              key={index}
              style={[styles.exerciseText, { color: theme.textSecondary }]}
              numberOfLines={1}
            >
              {ex.tier}: {ex.exercise}
            </ThemedText>
          ))}
        </View>
      </View>

      <Pressable
        onPress={onDelete}
        style={[styles.deleteButton, { backgroundColor: theme.backgroundSecondary }]}
        hitSlop={10}
      >
        <Feather name="trash-2" size={16} color={theme.textSecondary} />
      </Pressable>
    </AnimatedPressable>
  );
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();

  const [workouts, setWorkouts] = useState<LoggedWorkout[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    const logged = await getLoggedWorkouts();
    const sorted = logged.sort(
      (a, b) => new Date(b.dateLogged).getTime() - new Date(a.dateLogged).getTime()
    );
    setWorkouts(sorted);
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

  const handlePress = (workout: LoggedWorkout) => {
    navigation.navigate("Workout", { week: workout.week, day: workout.day });
  };

  const handleDelete = async (id: string) => {
    await deleteLoggedWorkout(id);
    await loadData();
  };

  const completedCount = workouts.filter((w) => w.completed).length;
  const totalCount = workouts.length;

  const renderHeader = () => (
    <View style={styles.header}>
      <ThemedText type="h1">History</ThemedText>
      {totalCount > 0 ? (
        <View style={styles.summaryRow}>
          <View
            style={[styles.summaryCard, { backgroundColor: theme.backgroundDefault }]}
          >
            <ThemedText style={[styles.summaryValue, { color: theme.success }]}>
              {completedCount}
            </ThemedText>
            <ThemedText style={[styles.summaryLabel, { color: theme.textSecondary }]}>
              Completed
            </ThemedText>
          </View>
          <View
            style={[styles.summaryCard, { backgroundColor: theme.backgroundDefault }]}
          >
            <ThemedText style={[styles.summaryValue, { color: theme.primary }]}>
              {totalCount}
            </ThemedText>
            <ThemedText style={[styles.summaryLabel, { color: theme.textSecondary }]}>
              Total Logged
            </ThemedText>
          </View>
        </View>
      ) : null}
    </View>
  );

  const renderItem = ({ item }: { item: LoggedWorkout }) => (
    <HistoryCard
      workout={item}
      onPress={() => handlePress(item)}
      onDelete={() => handleDelete(item.id)}
    />
  );

  const renderEmpty = () => (
    <EmptyState
      image={require("../../assets/images/empty-history.png")}
      title="No Workouts Logged"
      message="Start tracking your workouts in the Program tab to see your progress here."
    />
  );

  return (
    <FlatList
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
          paddingHorizontal: Spacing.lg,
        },
        workouts.length === 0 ? styles.emptyContainer : undefined,
      ]}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      data={workouts}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={totalCount > 0 ? renderHeader : undefined}
      ListEmptyComponent={renderEmpty}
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
  emptyContainer: {
    flexGrow: 1,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  summaryRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  summaryCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: "700",
  },
  summaryLabel: {
    fontSize: 12,
    marginTop: Spacing.xs,
  },
  historyCard: {
    flexDirection: "row",
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
    overflow: "hidden",
  },
  cardContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  dateText: {
    fontSize: 12,
    marginTop: 2,
  },
  completedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginBottom: Spacing.md,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  statLabel: {
    fontSize: 11,
  },
  exercisesList: {
    gap: 2,
  },
  exerciseText: {
    fontSize: 13,
  },
  deleteButton: {
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
