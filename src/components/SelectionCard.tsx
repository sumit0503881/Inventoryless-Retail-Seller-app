import { View, Text, Pressable, StyleSheet } from "react-native";
import { tokens } from "../tokens";

interface SelectionCardProps {
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
  /** "checkbox" shows a square check, "radio" shows a circle */
  mode?: "checkbox" | "radio";
}

export function SelectionCard({
  title,
  description,
  selected,
  onPress,
  mode = "checkbox",
}: SelectionCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <View
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardDefault,
        ]}
      >
        <View style={styles.row}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>

          {mode === "radio" ? (
            <View
              style={[
                styles.radio,
                selected ? styles.radioSelected : styles.radioDefault,
              ]}
            >
              {selected && <View style={styles.radioDot} />}
            </View>
          ) : (
            <View
              style={[
                styles.checkbox,
                selected ? styles.checkboxSelected : styles.checkboxDefault,
              ]}
            >
              {selected && (
                <View style={styles.checkmark}>
                  <View style={styles.checkmarkShort} />
                  <View style={styles.checkmarkLong} />
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  card: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderRadius: tokens.radius.lg,
  },
  cardDefault: {
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  cardSelected: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginRight: 14,
  },
  title: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  description: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
    lineHeight: 18,
  },
  // Radio
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  radioDefault: {
    borderColor: tokens.color.border,
  },
  radioSelected: {
    borderColor: tokens.color.accent,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: tokens.color.accent,
  },
  // Checkbox
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkboxDefault: {
    borderWidth: 2,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  checkboxSelected: {
    backgroundColor: tokens.color.accent,
  },
  checkmark: {
    width: 12,
    height: 10,
    position: "relative",
  },
  checkmarkShort: {
    position: "absolute",
    bottom: 2,
    left: 0,
    width: 5,
    height: 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  checkmarkLong: {
    position: "absolute",
    bottom: 3,
    left: 3,
    width: 10,
    height: 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 1,
    transform: [{ rotate: "-45deg" }],
  },
});
