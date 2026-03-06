import { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Animated,
  StyleSheet,
} from "react-native";
import ReanimatedAnimated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useRouter, useLocalSearchParams } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { useFadeIn } from "../../src/hooks/useFadeIn";

/* ═══════════════════════════════════════════════════════
   TYPES & DATA
   ═══════════════════════════════════════════════════════ */
type OrderState = "delivered" | "settled" | "seller_cancelled" | "buyer_cancelled";

interface TimelineStep {
  label: string;
  time: string;
  completed: boolean;
  current: boolean;
}

const STATUS_CONFIG: Record<OrderState, { label: string; color: string; bg: string }> = {
  delivered: { label: "Delivered", color: tokens.color.positive, bg: tokens.color.positiveSoft },
  settled: { label: "Complete", color: tokens.color.positive, bg: tokens.color.positiveSoft },
  seller_cancelled: { label: "Cancelled", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  buyer_cancelled: { label: "Cancelled by buyer", color: tokens.color.textSec, bg: tokens.color.bgAlt },
};

function getTimeline(state: OrderState): TimelineStep[] {
  const base: TimelineStep[] = [
    { label: "Order placed", time: "Feb 12, 10:32 AM", completed: true, current: false },
    { label: "Accepted", time: "Feb 12, 10:34 AM", completed: true, current: false },
    { label: "Packed", time: "Feb 12, 10:51 AM", completed: true, current: false },
  ];

  if (state === "seller_cancelled") {
    return [
      ...base.slice(0, 2),
      { label: "Cancelled by you", time: "Feb 12, 10:48 AM", completed: false, current: true },
    ];
  }
  if (state === "buyer_cancelled") {
    return [
      base[0],
      { label: "Cancelled by buyer", time: "Feb 12, 10:35 AM", completed: false, current: true },
    ];
  }

  const delivered: TimelineStep[] = [
    ...base,
    { label: "Picked up", time: "Feb 12, 11:15 AM", completed: true, current: false },
    { label: "Delivered", time: "Feb 12, 12:02 PM", completed: true, current: false },
  ];

  if (state === "settled") {
    return [
      ...delivered,
      { label: "Settled", time: "Feb 13, 11:45 AM", completed: true, current: false },
    ];
  }

  // delivered state — settlement is next
  return [
    ...delivered,
    { label: "Settlement pending", time: "Expected Feb 13", completed: false, current: true },
  ];
}

/* ═══════════════════════════════════════════════════════
   PULSING DOT (for current step)
   ═══════════════════════════════════════════════════════ */
function PulsingRing() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.8, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    opacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.6, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
  }, []);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={tlStyles.dotWrapper}>
      <ReanimatedAnimated.View style={[tlStyles.pulsingRing, ringStyle]} />
      <View style={tlStyles.currentDot} />
    </View>
  );
}

/* ═══════════════════════════════════════════════════════
   TIMELINE
   ═══════════════════════════════════════════════════════ */
function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <View style={tlStyles.container}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <View key={i} style={tlStyles.row}>
            {/* Dot column */}
            <View style={tlStyles.dotCol}>
              {step.completed ? (
                <View style={tlStyles.completedDot}>
                  <View style={tlStyles.checkShort} />
                  <View style={tlStyles.checkLong} />
                </View>
              ) : step.current ? (
                <PulsingRing />
              ) : (
                <View style={tlStyles.futureDot} />
              )}
              {!isLast && (
                <View
                  style={[
                    tlStyles.line,
                    { backgroundColor: step.completed ? tokens.color.positive : tokens.color.border },
                  ]}
                />
              )}
            </View>

            {/* Content column */}
            <View style={tlStyles.contentCol}>
              <Text style={[tlStyles.label, step.current && { color: tokens.color.caution }]}>
                {step.label}
              </Text>
              <Text style={tlStyles.time}>{step.time}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const tlStyles = StyleSheet.create({
  container: { marginBottom: 24 },
  row: { flexDirection: "row", minHeight: 48 },
  dotCol: { width: 24, alignItems: "center" },
  dotWrapper: { width: 16, height: 16, alignItems: "center", justifyContent: "center" },
  completedDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: tokens.color.positive,
    alignItems: "center",
    justifyContent: "center",
  },
  checkShort: {
    position: "absolute",
    width: 4,
    height: 1.5,
    backgroundColor: tokens.color.textOn,
    borderRadius: 1,
    left: 3,
    bottom: 5.5,
    transform: [{ rotate: "45deg" }],
  },
  checkLong: {
    position: "absolute",
    width: 8,
    height: 1.5,
    backgroundColor: tokens.color.textOn,
    borderRadius: 1,
    left: 5,
    bottom: 6,
    transform: [{ rotate: "-45deg" }],
  },
  currentDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: tokens.color.caution,
  },
  pulsingRing: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: tokens.color.caution,
  },
  futureDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.bg,
  },
  line: {
    flex: 1,
    width: 2,
    marginVertical: 4,
    borderRadius: 1,
  },
  contentCol: {
    flex: 1,
    marginLeft: 12,
    paddingBottom: 20,
  },
  label: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  time: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    fontVariant: ["tabular-nums"],
    marginTop: 2,
  },
});

/* ═══════════════════════════════════════════════════════
   ORDER DETAIL V2 SCREEN
   ═══════════════════════════════════════════════════════ */
export default function OrderDetailV2() {
  const router = useRouter();
  const params = useLocalSearchParams<{ state: string }>();
  const state = (params.state as OrderState) || "delivered";

  const fadeStatus = useFadeIn(0.05);
  const fadeProduct = useFadeIn(0.1);
  const fadeTimeline = useFadeIn(0.16);
  const fadeEarnings = useFadeIn(0.22);
  const fadeInfo = useFadeIn(0.28);

  const cfg = STATUS_CONFIG[state] || STATUS_CONFIG.delivered;
  const timeline = getTimeline(state);
  const showEarnings = state === "delivered" || state === "settled";
  const isSettled = state === "settled";

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Order Detail" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Status badge */}
          <Animated.View style={[fadeStatus, styles.badgeRow]}>
            <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
              <Text style={[styles.statusBadgeText, { color: cfg.color }]}>
                {cfg.label}
              </Text>
            </View>
            <Text style={styles.orderId}>ORD-4818</Text>
          </Animated.View>

          {/* Product card */}
          <Animated.View style={[fadeProduct, styles.productCard]}>
            <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
            <Text style={styles.productVariant}>256GB - Titanium Black - Qty: 1</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceValue}>₹1,29,999</Text>
              <View style={styles.prepaidBadge}>
                <Text style={styles.prepaidText}>PREPAID</Text>
              </View>
            </View>
            <View style={styles.imeiRow}>
              <Text style={styles.imeiLabel}>IMEI</Text>
              <Text style={styles.imeiValue}>356789012345678</Text>
            </View>
          </Animated.View>

          {/* Timeline */}
          <Animated.View style={[fadeTimeline]}>
            <Text style={styles.sectionLabel}>TIMELINE</Text>
            <Timeline steps={timeline} />
          </Animated.View>

          {/* Earnings card */}
          {showEarnings && (
            <Animated.View style={[fadeEarnings, styles.earningsCard]}>
              <View style={styles.earningsRow}>
                <Text style={styles.earningsLabel}>Selling price</Text>
                <Text style={styles.earningsValue}>₹1,29,999</Text>
              </View>
              <View style={styles.earningsRow}>
                <Text style={styles.earningsLabel}>Platform fee (2%)</Text>
                <Text style={styles.earningsValueNeg}>- ₹2,600</Text>
              </View>
              <View style={styles.earningsTotal}>
                <Text style={styles.earningsTotalLabel}>You receive</Text>
                <Text style={styles.earningsTotalValue}>₹1,27,399</Text>
              </View>
              {isSettled && (
                <Text style={styles.settledText}>Settled to HDFC ****4521</Text>
              )}
            </Animated.View>
          )}

          {/* Conditional info block */}
          {state === "seller_cancelled" && (
            <Animated.View style={[fadeInfo, styles.warningBlock]}>
              <Text style={styles.warningText}>
                This cancellation affects your seller score. Your current cancellation rate is 1.2%.
              </Text>
            </Animated.View>
          )}

          {state === "buyer_cancelled" && (
            <Animated.View style={[fadeInfo, styles.infoBlock]}>
              <Text style={styles.infoText}>
                No impact on your seller score. The buyer cancelled this order before pickup.
              </Text>
            </Animated.View>
          )}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },

  // Status badge
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: tokens.radius.pill,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    letterSpacing: 0.44,
    textTransform: "uppercase",
  },
  orderId: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },

  // Product card
  productCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginBottom: 24,
  },
  productName: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
  priceValue: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.36,
  },
  prepaidBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.positiveSoft,
  },
  prepaidText: {
    fontSize: 10,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
    letterSpacing: 0.6,
  },
  imeiRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  imeiLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
  },
  imeiValue: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    fontVariant: ["tabular-nums"],
  },

  // Section label
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    textTransform: "uppercase",
    marginBottom: 16,
  },

  // Earnings card
  earningsCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
  earningsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  earningsLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  earningsValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  earningsValueNeg: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.negative,
  },
  earningsTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 12,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  earningsTotalLabel: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  earningsTotalValue: {
    fontSize: 20,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.positive,
    letterSpacing: -0.4,
  },
  settledText: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
    marginTop: 10,
  },

  // Warning block (seller cancel)
  warningBlock: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginBottom: 16,
  },
  warningText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 19.5,
  },

  // Info block (buyer cancel)
  infoBlock: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.sm,
    marginBottom: 16,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    lineHeight: 19.5,
  },
});
