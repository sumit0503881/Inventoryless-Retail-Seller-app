import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardTypeOptions,
} from "react-native";
import { tokens } from "../tokens";

interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  verified?: boolean;
  prefix?: string;
  disabled?: boolean;
  large?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  maxLength?: number;
}

export function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  helper,
  error,
  verified,
  prefix,
  disabled,
  large,
  keyboardType,
  autoCapitalize,
  maxLength,
}: FormInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      {/* Label row */}
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {verified && <Text style={styles.verified}>Verified</Text>}
      </View>

      {/* Input */}
      <View
        style={[
          styles.inputContainer,
          large && styles.inputLarge,
          disabled && styles.inputDisabled,
          focused && !disabled && styles.inputFocused,
          error ? styles.inputError : null,
        ]}
      >
        {prefix && (
          <Text style={[styles.prefix, large && styles.prefixLarge]}>
            {prefix}
          </Text>
        )}
        <TextInput
          style={[
            styles.input,
            large && styles.inputTextLarge,
            disabled && styles.inputTextDisabled,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={tokens.color.textTer}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          editable={!disabled}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          maxLength={maxLength}
        />
      </View>

      {/* Helper / Error */}
      {(helper || error) && (
        <Text style={[styles.helper, error && styles.helperError]}>
          {error || helper}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 7,
  },
  label: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  verified: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.positive,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.card,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
  },
  inputLarge: {
    height: 60,
  },
  inputDisabled: {
    backgroundColor: tokens.color.bgAlt,
  },
  inputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  inputError: {
    borderColor: tokens.color.negative,
  },
  prefix: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textTer,
    marginRight: 8,
  },
  prefixLarge: {
    fontSize: 18,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    padding: 0,
  },
  inputTextLarge: {
    fontSize: 18,
  },
  inputTextDisabled: {
    color: tokens.color.textTer,
  },
  helper: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    lineHeight: 18,
  },
  helperError: {
    color: tokens.color.negative,
  },
});
