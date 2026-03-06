import { View, Text, Pressable, StyleSheet } from "react-native";
import { tokens } from "../tokens";

interface DetailTopBarProps {
  title: string;
  onBack?: () => void;
}

export function DetailTopBar({ title, onBack }: DetailTopBarProps) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <View style={styles.chevronContainer}>
          <View style={[styles.chevronLine, styles.chevronTop]} />
          <View style={[styles.chevronLine, styles.chevronBottom]} />
        </View>
      </Pressable>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 52,
    paddingHorizontal: 24,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  title: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  spacer: {
    width: 40,
  },
});
