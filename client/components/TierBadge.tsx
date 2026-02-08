import React from "react";
import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Tier } from "@/types/workout";
import { BorderRadius, Spacing } from "@/constants/theme";

interface TierBadgeProps {
  tier: Tier;
}

export function TierBadge({ tier }: TierBadgeProps) {
  const { theme } = useTheme();

  const getTierColor = () => {
    switch (tier) {
      case "T1":
        return theme.t1;
      case "T2":
        return theme.t2;
      case "T3a":
        return theme.t3a;
      case "T3b":
        return theme.t3b;
      default:
        return theme.primary;
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getTierColor() }]}>
      <ThemedText style={styles.text}>{tier}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    textTransform: "uppercase",
  },
});
