import { ReactNode } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import { tokens } from "../tokens";

const THRESHOLD = 100;
const SPRING_CONFIG = { damping: 20, stiffness: 200 };
const FLY_OFF_DURATION = 300;

interface Props {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  leftLabel?: string;
  rightLabel?: string;
}

export function SwipeCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  leftLabel = "Skip",
  rightLabel = "Bid",
}: Props) {
  const translateX = useSharedValue(0);
  const isExiting = useSharedValue(false);

  const handleSwipeRight = () => {
    onSwipeRight?.();
  };

  const handleSwipeLeft = () => {
    onSwipeLeft?.();
  };

  const panGesture = Gesture.Pan()
    .activeOffsetX([-15, 15])
    .onUpdate((e) => {
      if (isExiting.value) return;
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      if (isExiting.value) return;

      if (e.translationX > THRESHOLD) {
        isExiting.value = true;
        translateX.value = withTiming(400, { duration: FLY_OFF_DURATION });
        runOnJS(handleSwipeRight)();
      } else if (e.translationX < -THRESHOLD) {
        isExiting.value = true;
        translateX.value = withTiming(-400, { duration: FLY_OFF_DURATION });
        runOnJS(handleSwipeLeft)();
      } else {
        translateX.value = withSpring(0, SPRING_CONFIG);
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: `${translateX.value * 0.05}deg` },
    ],
    opacity: interpolate(
      Math.abs(translateX.value),
      [0, 300, 400],
      [1, 0.5, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const leftIndicatorStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const rightIndicatorStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  return (
    <View>
      <View style={styles.cardContainer}>
        {/* Left indicator (Skip) */}
        <Animated.View style={[styles.indicator, styles.indicatorLeft, leftIndicatorStyle]}>
          <View style={styles.skipBadge}>
            <Text style={styles.skipText}>{leftLabel}</Text>
          </View>
        </Animated.View>

        {/* Right indicator (Bid) */}
        <Animated.View style={[styles.indicator, styles.indicatorRight, rightIndicatorStyle]}>
          <View style={styles.bidBadge}>
            <Text style={styles.bidText}>{rightLabel}</Text>
          </View>
        </Animated.View>

        {/* Card */}
        <GestureDetector gesture={panGesture}>
          <Animated.View style={cardStyle}>{children}</Animated.View>
        </GestureDetector>
      </View>

      {/* Hint text */}
      <View style={styles.hints}>
        <Text style={styles.hintTextLeft}>← {leftLabel}</Text>
        <Text style={styles.hintTextRight}>{rightLabel} →</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    position: "relative",
  },
  indicator: {
    position: "absolute",
    top: "50%",
    zIndex: 2,
  },
  indicatorLeft: {
    left: 20,
  },
  indicatorRight: {
    right: 20,
  },
  skipBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: tokens.color.negativeSoft,
  },
  skipText: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.negative,
  },
  bidBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: tokens.color.positiveSoft,
  },
  bidText: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
  },
  hints: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  hintTextLeft: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  hintTextRight: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.caution,
  },
});
