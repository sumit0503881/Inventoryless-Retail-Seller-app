import { useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
  Dimensions,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { tokens } from "../tokens";

const { height: SCREEN_H } = Dimensions.get("window");

const REASONS = [
  "Out of stock",
  "Price has changed",
  "Cannot deliver to this area",
  "Store is closing soon",
  "Other reason",
] as const;

interface Props {
  visible: boolean;
  onSelect: (reason: string) => void;
  onClose: () => void;
}

export function RejectSheet({ visible, onSelect, onClose }: Props) {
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

  const dismiss = (reason?: string) => {
    translateY.value = withTiming(SCREEN_H, { duration: 300 });
    backdropOpacity.value = withTiming(0, { duration: 300 });
    setTimeout(() => {
      if (reason) onSelect(reason);
      else onClose();
    }, 300);
  };

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => dismiss()} />
        </Animated.View>

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Handle */}
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>

          {/* Title */}
          <Text style={styles.title}>Why are you rejecting?</Text>

          {/* Reason list */}
          {REASONS.map((reason, index) => (
            <Pressable
              key={reason}
              style={[
                styles.reasonRow,
                index < REASONS.length - 1 && styles.reasonRowBorder,
              ]}
              onPress={() => dismiss(reason)}
            >
              <Text style={styles.reasonText}>{reason}</Text>
              <View style={styles.chevron}>
                <View style={[styles.chevronLine, styles.chevronTop]} />
                <View style={[styles.chevronLine, styles.chevronBot]} />
              </View>
            </Pressable>
          ))}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  // Handle
  handleRow: {
    alignItems: "center",
    marginBottom: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: tokens.color.border,
  },
  // Title
  title: {
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 8,
  },
  // Reason rows
  reasonRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  reasonRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  reasonText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  // Chevron
  chevron: {
    width: 10,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  chevronLine: {
    width: 8,
    height: 1.5,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
    position: "absolute",
  },
  chevronTop: {
    transform: [{ rotate: "45deg" }, { translateY: -2.5 }],
  },
  chevronBot: {
    transform: [{ rotate: "-45deg" }, { translateY: 2.5 }],
  },
});
