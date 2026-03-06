import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { tokens } from "../tokens";

interface InfoCardProps {
  children: React.ReactNode;
  variant?: "success" | "info" | "warning";
}

export function InfoCard({ children, variant = "info" }: InfoCardProps) {
  const variantStyles = {
    success: {
      bg: tokens.color.positiveSoft,
      border: `${tokens.color.positive}18`,
      text: tokens.color.positive,
    },
    info: {
      bg: tokens.color.accentSoft,
      border: tokens.color.accentSoft,
      text: tokens.color.accentText,
    },
    warning: {
      bg: tokens.color.cautionSoft,
      border: tokens.color.cautionSoft,
      text: tokens.color.caution,
    },
  };

  const v = variantStyles[variant];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: v.bg,
          borderColor: v.border,
        },
      ]}
    >
      <Text style={[styles.text, { color: v.text }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    paddingHorizontal: 18,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
  },
  text: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    lineHeight: 21,
  },
});
