import { useRef } from "react";
import {
  Text,
  Pressable,
  Animated,
  StyleSheet,
  Platform,
} from "react-native";
import { tokens } from "../tokens";

interface PrimaryButtonProps {
  children: string;
  disabled?: boolean;
  onPress?: () => void;
}

export function PrimaryButton({
  children,
  disabled,
  onPress,
}: PrimaryButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled) return;
    Animated.spring(scale, {
      toValue: 0.975,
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
      disabled={disabled}
    >
      <Animated.View
        style={[
          styles.button,
          disabled ? styles.buttonDisabled : styles.buttonActive,
          { transform: [{ scale }] },
        ]}
      >
        <Text
          style={[
            styles.text,
            disabled ? styles.textDisabled : styles.textActive,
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
    width: "100%",
    height: 60,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonActive: {
    backgroundColor: tokens.color.accent,
    ...Platform.select({
      ios: {
        shadowColor: tokens.color.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.19,
        shadowRadius: 14,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  buttonDisabled: {
    backgroundColor: tokens.color.bgAlt,
  },
  text: {
    fontSize: 17,
    fontFamily: tokens.font.bold,
    letterSpacing: -0.17,
  },
  textActive: {
    color: tokens.color.textOn,
  },
  textDisabled: {
    color: tokens.color.textTer,
  },
});
