import { useRef } from "react";
import { Text, Pressable, Animated, StyleSheet } from "react-native";
import { tokens } from "../tokens";

interface SmallButtonProps {
  children: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
}

export function SmallButton({
  children,
  onPress,
  variant = "secondary",
}: SmallButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const isPrimary = variant === "primary";

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={[
          styles.button,
          isPrimary ? styles.buttonPrimary : styles.buttonSecondary,
          { transform: [{ scale }] },
        ]}
      >
        <Text
          style={[
            styles.text,
            isPrimary ? styles.textPrimary : styles.textSecondary,
          ]}
        >
          {children}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 42,
    paddingHorizontal: 20,
    borderRadius: tokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: tokens.color.accent,
  },
  buttonSecondary: {
    backgroundColor: tokens.color.card,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
  },
  text: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
  },
  textPrimary: {
    color: tokens.color.textOn,
  },
  textSecondary: {
    color: tokens.color.text,
  },
});
