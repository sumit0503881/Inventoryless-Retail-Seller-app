import { View, Text, Pressable, StyleSheet } from "react-native";
import { tokens } from "../tokens";

interface TopBarProps {
  step: number;
  total: number;
  onBack?: () => void;
}

export function TopBar({ step, total, onBack }: TopBarProps) {
  const progressWidth = `${(step / total) * 100}%` as const;

  return (
    <View style={styles.container}>
      {/* Nav row */}
      <View style={styles.navRow}>
        <Pressable onPress={onBack} style={styles.backButton}>
          {/* Chevron built with rotated Views */}
          <View style={styles.chevronContainer}>
            <View style={[styles.chevronLine, styles.chevronTop]} />
            <View style={[styles.chevronLine, styles.chevronBottom]} />
          </View>
        </Pressable>

        <Text style={styles.stepText}>Step {step} of {total}</Text>

        {/* Spacer for centering */}
        <View style={styles.spacer} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressWidth }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 52,
    paddingHorizontal: 24,
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chevronContainer: {
    width: 10,
    height: 16,
    justifyContent: "center",
  },
  chevronLine: {
    position: "absolute",
    width: 9,
    height: 2,
    backgroundColor: tokens.color.text,
    borderRadius: 1,
    left: 0,
  },
  chevronTop: {
    top: 3,
    transform: [{ rotate: "-45deg" }],
  },
  chevronBottom: {
    bottom: 3,
    transform: [{ rotate: "45deg" }],
  },
  stepText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textTer,
  },
  spacer: {
    width: 40,
  },
  progressTrack: {
    height: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.accent,
  },
});
