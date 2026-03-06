import { useRef, useEffect } from "react";
import { Animated, Easing, ViewStyle } from "react-native";

/**
 * Returns animated style for fade-in + slide-up on mount.
 * Mirrors the `f(delay)` pattern from reference screens.
 *
 * @param delay - delay multiplier in seconds (e.g. 0.05, 0.11, 0.17)
 */
export function useFadeIn(delay: number = 0): Animated.WithAnimatedObject<ViewStyle> {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    const delayMs = 60 + delay * 1000;

    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        delay: delayMs,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        delay: delayMs,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }),
    ]);

    animation.start();
  }, []);

  return {
    opacity,
    transform: [{ translateY }],
  };
}
