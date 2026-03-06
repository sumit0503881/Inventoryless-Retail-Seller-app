import { useState, useEffect, useCallback } from "react";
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

interface IncomingOrder {
  id: string;
  product: string;
  variant: string;
  price: string;
  payment: string;
  distance: string;
  earnings: string;
  platformFee?: string;
  timerMin: number;
  timerSec: number;
}

interface Props {
  order: IncomingOrder;
  visible: boolean;
  onAccept: () => void;
  onReject: () => void;
}

function useTimer(min: number, sec: number) {
  const [time, setTime] = useState(min * 60 + sec);
  useEffect(() => {
    const i = setInterval(() => setTime((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(i);
  }, []);
  const m = Math.floor(time / 60);
  const s = time % 60;
  const total = min * 60 + sec;
  const pct = total > 0 ? time / total : 0;
  const urgent = time < 180;
  return { m, s, pct, urgent };
}

export function IncomingOverlay({ order, visible, onAccept, onReject }: Props) {
  const translateY = useSharedValue(SCREEN_H);
  const backdropOpacity = useSharedValue(0);
  const { m, s, pct, urgent } = useTimer(order.timerMin, order.timerSec);
  const [delivery, setDelivery] = useState<"rider" | "self">("rider");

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

  const dismiss = useCallback(
    (action: "accept" | "reject") => {
      translateY.value = withTiming(SCREEN_H, { duration: 300 });
      backdropOpacity.value = withTiming(0, { duration: 300 });
      setTimeout(() => {
        if (action === "accept") onAccept();
        else onReject();
      }, 300);
    },
    [onAccept, onReject],
  );

  const infoItems = [
    { label: "Price", value: order.price },
    { label: "Payment", value: order.payment },
    { label: "Distance", value: order.distance },
  ];

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]} />

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Gradient header */}
          <View style={styles.header}>
            <Text style={styles.headerCaption}>New Order</Text>
            <Text style={styles.headerProduct}>{order.product}</Text>
            <Text style={styles.headerVariant}>{order.variant}</Text>
          </View>

          <View style={styles.body}>
            {/* Timer */}
            <View style={styles.timerSection}>
              <View style={styles.timerRow}>
                <Text style={styles.timerLabel}>Respond within</Text>
                <Text
                  style={[
                    styles.timerValue,
                    urgent && { color: tokens.color.negative },
                  ]}
                >
                  {m}:{s.toString().padStart(2, "0")}
                </Text>
              </View>
              <View style={styles.timerTrack}>
                <View
                  style={[
                    styles.timerFill,
                    {
                      width: `${pct * 100}%`,
                      backgroundColor: urgent
                        ? tokens.color.negative
                        : tokens.color.accent,
                    },
                  ]}
                />
              </View>
            </View>

            {/* Quick info row */}
            <View style={styles.infoRow}>
              {infoItems.map((item, i) => (
                <View
                  key={i}
                  style={[
                    styles.infoCell,
                    i < 2 && styles.infoCellBorder,
                  ]}
                >
                  <Text style={styles.infoCellLabel}>{item.label}</Text>
                  <Text style={styles.infoCellValue}>{item.value}</Text>
                </View>
              ))}
            </View>

            {/* Financial breakdown (H2) */}
            <View style={styles.financialCard}>
              <View style={styles.financialRow}>
                <Text style={styles.financialLabel}>Selling price</Text>
                <Text style={styles.financialValue}>{order.price}</Text>
              </View>
              <View style={styles.financialRow}>
                <Text style={styles.financialLabel}>Platform fee</Text>
                <Text style={[styles.financialValue, { color: tokens.color.textSec }]}>
                  - {order.platformFee || "₹2,490"}
                </Text>
              </View>
              <View style={styles.financialTotal}>
                <Text style={styles.financialTotalLabel}>You receive</Text>
                <Text style={styles.financialTotalValue}>{order.earnings}</Text>
              </View>
            </View>

            {/* Logistics toggle (H3) */}
            <View style={styles.deliverySection}>
              <Text style={styles.deliverySectionLabel}>DELIVERY</Text>
              <View style={styles.deliveryRow}>
                <Pressable
                  style={[styles.deliveryPill, delivery === "rider" && styles.deliveryPillActive]}
                  onPress={() => setDelivery("rider")}
                >
                  <Text style={[styles.deliveryText, delivery === "rider" && styles.deliveryTextActive]}>
                    Need rider
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.deliveryPill, delivery === "self" && styles.deliveryPillActive]}
                  onPress={() => setDelivery("self")}
                >
                  <Text style={[styles.deliveryText, delivery === "self" && styles.deliveryTextActive]}>
                    Self delivery
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <Pressable
                style={styles.rejectButton}
                onPress={() => dismiss("reject")}
              >
                <Text style={styles.rejectText}>Reject</Text>
              </Pressable>
              <Pressable
                style={styles.acceptButton}
                onPress={() => dismiss("accept")}
              >
                <Text style={styles.acceptText}>Accept Order</Text>
              </Pressable>
            </View>
          </View>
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
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheet: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },
  // Header
  header: {
    backgroundColor: tokens.color.accent,
    paddingTop: 28,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerCaption: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: "rgba(255,255,255,0.7)",
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 8,
  },
  headerProduct: {
    fontSize: 24,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.textOn,
    letterSpacing: -0.48,
  },
  headerVariant: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: "rgba(255,255,255,0.75)",
    marginTop: 4,
  },
  // Body
  body: {
    padding: 20,
    paddingHorizontal: 24,
  },
  // Timer
  timerSection: {
    marginBottom: 20,
  },
  timerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 8,
  },
  timerLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  timerValue: {
    fontSize: 28,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.56,
  },
  timerTrack: {
    height: 4,
    borderRadius: 9999,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  timerFill: {
    height: "100%",
    borderRadius: 9999,
  },
  // Info row
  infoRow: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 16,
  },
  infoCell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
  },
  infoCellBorder: {
    borderRightWidth: 1,
    borderRightColor: tokens.color.border,
  },
  infoCellLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 3,
  },
  infoCellValue: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  // Financial breakdown
  financialCard: {
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: 18,
    marginBottom: 14,
  },
  financialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  financialLabel: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  financialValue: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    fontVariant: ["tabular-nums"] as const,
  },
  financialTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  financialTotalLabel: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.positive,
  },
  financialTotalValue: {
    fontSize: 20,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.positive,
    letterSpacing: -0.4,
    fontVariant: ["tabular-nums"] as const,
  },
  // Logistics toggle
  deliverySection: { marginBottom: 20 },
  deliverySectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase" as const,
    letterSpacing: 0.44,
    marginBottom: 8,
  },
  deliveryRow: { flexDirection: "row", gap: 8 },
  deliveryPill: {
    flex: 1,
    height: 42,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  deliveryPillActive: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  deliveryText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  deliveryTextActive: {
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  // Actions
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingBottom: 20,
  },
  rejectButton: {
    height: 60,
    paddingHorizontal: 24,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  rejectText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  acceptButton: {
    flex: 1,
    height: 60,
    backgroundColor: tokens.color.accent,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  acceptText: {
    fontSize: 17,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
    letterSpacing: -0.17,
  },
});
