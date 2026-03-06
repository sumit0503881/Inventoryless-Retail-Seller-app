import { useRef, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  Platform,
} from "react-native";
import { tokens } from "../tokens";

interface OtpInputProps {
  length?: number;
  onComplete: (otp: string) => void;
}

export function OtpInput({ length = 4, onComplete }: OtpInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    // Only accept digits
    const digit = text.replace(/[^0-9]/g, "").slice(-1);

    const newValues = [...values];
    newValues[index] = digit;
    setValues(newValues);

    if (digit && index < length - 1) {
      // Auto-advance to next box
      inputs.current[index + 1]?.focus();
    }

    // Check if complete
    if (digit && index === length - 1) {
      const otp = newValues.join("");
      if (otp.length === length) {
        onComplete(otp);
      }
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === "Backspace" && !values[index] && index > 0) {
      // Move focus to previous box and clear it
      const newValues = [...values];
      newValues[index - 1] = "";
      setValues(newValues);
      inputs.current[index - 1]?.focus();
    }
  };

  const clear = () => {
    setValues(Array(length).fill(""));
    inputs.current[0]?.focus();
  };

  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, index) => {
        const isFocused = focusedIndex === index;
        const hasValue = !!values[index];

        return (
          <TextInput
            key={index}
            ref={(ref) => {
              inputs.current[index] = ref;
            }}
            style={[
              styles.box,
              isFocused && styles.boxFocused,
              hasValue && !isFocused && styles.boxFilled,
            ]}
            value={values[index]}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
            textContentType="oneTimeCode"
            autoComplete={Platform.OS === "android" ? "sms-otp" : "one-time-code"}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  box: {
    width: 54,
    height: 54,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.bg,
    textAlign: "center",
    fontSize: 24,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
  },
  boxFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  boxFilled: {
    borderColor: tokens.color.border,
  },
});
