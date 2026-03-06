import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { Dimensions } from "react-native";

const SCREEN_H = Dimensions.get("window").height;

/**
 * Reusable bottom sheet animation hook.
 * Returns animated styles for backdrop + sheet, and a dismiss helper.
 */
export function useBottomSheet(visible: boolean) {
  const translateY = useSharedValue(SCREEN_H);
  const backdropOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      backdropOpacity.value = withTiming(1, { duration: 300 });
      translateY.value = withTiming(0, {
        duration: 400,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      });
    } else {
      backdropOpacity.value = withTiming(0, { duration: 300 });
      translateY.value = withTiming(SCREEN_H, { duration: 300 });
    }
  }, [visible]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const animateDismiss = (onDone: () => void) => {
    translateY.value = withTiming(SCREEN_H, { duration: 300 });
    backdropOpacity.value = withTiming(0, { duration: 300 });
    setTimeout(onDone, 300);
  };

  return { sheetStyle, backdropStyle, animateDismiss };
}
