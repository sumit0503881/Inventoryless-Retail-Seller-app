import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

// Countdown timer with progress bar
function ResponseTimer({ minutes, seconds: secs }: { minutes: number; seconds: number }) {
  const total = minutes * 60 + secs;
  const [time, setTime] = useState(total);

  useEffect(() => {
    const i = setInterval(() => setTime((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 180;
  const pct = (time / total) * 100;

  return (
    <View>
      <View style={timerStyles.row}>
        <Text style={timerStyles.label}>Time to respond</Text>
        <Text
          style={[
            timerStyles.time,
            { color: urgent ? tokens.color.negative : tokens.color.text },
          ]}
        >
          {m}:{s.toString().padStart(2, "0")}
        </Text>
      </View>
      <View style={timerStyles.track}>
        <View
          style={[
            timerStyles.fill,
            {
              width: `${pct}%`,
              backgroundColor: urgent ? tokens.color.negative : tokens.color.accent,
            },
          ]}
        />
      </View>
    </View>
  );
}

const timerStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  time: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    fontVariant: ["tabular-nums"],
    letterSpacing: -0.44,
  },
  track: {
    height: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: tokens.radius.pill,
  },
});

const REJECT_REASONS = [
  "Out of stock",
  "Price has changed",
  "Cannot deliver to this area",
  "Store is closing soon",
  "Other reason",
];

export default function OrderDetail() {
  const router = useRouter();
  const [rejecting, setRejecting] = useState(false);

  const fadeTimer = useFadeIn(0.05);
  const fadeBadge = useFadeIn(0.08);
  const fadeProduct = useFadeIn(0.12);
  const fadeBuyer = useFadeIn(0.18);
  const fadeEarnings = useFadeIn(0.24);
  const fadeNotice = useFadeIn(0.3);

  const specs = [
    { label: "MRP", value: "₹1,34,999" },
    { label: "Qty", value: "1" },
    { label: "Payment", value: "Prepaid" },
  ];

  const buyerRows = [
    { label: "Distance", value: "2.3 km from your store" },
    { label: "Delivery to", value: "Sector 45, Gurgaon 122003" },
    { label: "Delivery window", value: "Within 4 hours" },
  ];

  const earningsRows = [
    { label: "Order value", value: "₹1,29,999", negative: false },
    { label: "Platform fee (2%)", value: "- ₹2,600", negative: true },
    { label: "Logistics", value: "- ₹150", negative: true },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Order Details" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Timer */}
          <Animated.View style={[fadeTimer, styles.timerSection]}>
            <ResponseTimer minutes={2} seconds={45} />
          </Animated.View>

          {/* Badge + ID */}
          <Animated.View style={[fadeBadge, styles.badgeRow]}>
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>BUY NOW</Text>
            </View>
            <Text style={styles.orderId}>ORD-4821</Text>
          </Animated.View>

          {/* Product card */}
          <Animated.View style={[fadeProduct, styles.card]}>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
                <Text style={styles.productVariant}>256GB · Titanium Black</Text>
              </View>
            </View>

            <View style={styles.cardDivider} />

            <View style={styles.specsRow}>
              {specs.map((item, i) => (
                <View
                  key={i}
                  style={[
                    styles.specCell,
                    i < specs.length - 1 && styles.specCellBorder,
                  ]}
                >
                  <Text style={styles.specLabel}>{item.label}</Text>
                  <Text style={styles.specValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Buyer info */}
          <Animated.View style={[fadeBuyer, styles.card]}>
            <Text style={styles.cardSectionLabel}>BUYER</Text>
            {buyerRows.map((row, i) => (
              <View
                key={i}
                style={[
                  styles.infoRow,
                  i < buyerRows.length - 1 && styles.infoRowBorder,
                ]}
              >
                <Text style={styles.infoLabel}>{row.label}</Text>
                <Text style={styles.infoValue}>{row.value}</Text>
              </View>
            ))}
          </Animated.View>

          {/* Earnings */}
          <Animated.View style={[fadeEarnings, styles.earningsCard]}>
            <Text style={styles.cardSectionLabel}>EARNINGS</Text>
            {earningsRows.map((row, i) => (
              <View key={i} style={styles.earningsRow}>
                <Text style={styles.earningsLabel}>{row.label}</Text>
                <Text
                  style={[
                    styles.earningsValue,
                    row.negative && { color: tokens.color.negative },
                  ]}
                >
                  {row.value}
                </Text>
              </View>
            ))}
            <View style={styles.earningsTotal}>
              <Text style={styles.earningsTotalLabel}>You receive</Text>
              <Text style={styles.earningsTotalValue}>₹1,27,249</Text>
            </View>
            <Text style={styles.settlement}>Settlement: Tomorrow by 12:00 PM</Text>
          </Animated.View>

          {/* Warning notice */}
          <Animated.View style={[fadeNotice, styles.warningBox]}>
            <Text style={styles.warningText}>
              Only accept if you have this exact model in stock. Accepting and
              then cancelling affects your seller rating.
            </Text>
          </Animated.View>

          {/* Reject reasons */}
          {rejecting && (
            <View style={styles.card}>
              <Text style={styles.rejectTitle}>Why are you rejecting?</Text>
              {REJECT_REASONS.map((reason, i) => (
                <Pressable
                  key={i}
                  onPress={() => router.back()}
                  style={[
                    styles.rejectRow,
                    i < REJECT_REASONS.length - 1 && styles.infoRowBorder,
                  ]}
                >
                  <Text style={styles.rejectText}>{reason}</Text>
                  <View style={styles.chevronRight}>
                    <View style={[styles.chevronLine, styles.chevronLineTop]} />
                    <View style={[styles.chevronLine, styles.chevronLineBot]} />
                  </View>
                </Pressable>
              ))}
            </View>
          )}

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.ctaContainer}>
        {!rejecting ? (
          <View style={styles.ctaRow}>
            <Pressable
              onPress={() => setRejecting(true)}
              style={styles.rejectButton}
            >
              <Text style={styles.rejectButtonText}>Reject</Text>
            </Pressable>
            <View style={styles.ctaFlex}>
              <PrimaryButton onPress={() => router.push("/(main)/accepted-confirmation")}>
                Accept Order
              </PrimaryButton>
            </View>
          </View>
        ) : (
          <Pressable
            onPress={() => setRejecting(false)}
            style={styles.rejectButton}
          >
            <Text style={styles.rejectButtonText}>Go back</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.bg,
  },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },
  // Timer
  timerSection: { marginBottom: 24 },
  // Badge
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.text,
  },
  typeBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
    letterSpacing: 0.44,
  },
  orderId: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  // Card
  card: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
  cardDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 16,
  },
  cardSectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  // Product
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  productInfo: { flex: 1 },
  productName: {
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    lineHeight: 22,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
  },
  // Specs
  specsRow: { flexDirection: "row" },
  specCell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 4,
  },
  specCellBorder: {
    borderRightWidth: 1,
    borderRightColor: tokens.color.border,
  },
  specLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 3,
  },
  specValue: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  // Info rows
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  infoRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  infoLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  infoValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    textAlign: "right",
    flex: 1,
    marginLeft: 16,
  },
  // Earnings
  earningsCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
  earningsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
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
  earningsTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 14,
    paddingBottom: 4,
  },
  earningsTotalLabel: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  earningsTotalValue: {
    fontSize: 20,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.positive,
    letterSpacing: -0.4,
  },
  settlement: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 4,
  },
  // Warning
  warningBox: {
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
  // Reject
  rejectTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 14,
  },
  rejectRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  rejectText: {
    fontSize: 15,
    fontFamily: tokens.font.regular,
    color: tokens.color.text,
  },
  chevronRight: {
    width: 8,
    height: 14,
    justifyContent: "center",
  },
  chevronLine: {
    position: "absolute",
    width: 7,
    height: 1.5,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
  },
  chevronLineTop: {
    top: 2,
    transform: [{ rotate: "45deg" }],
  },
  chevronLineBot: {
    bottom: 2,
    transform: [{ rotate: "-45deg" }],
  },
  // CTA
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 36,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  ctaRow: {
    flexDirection: "row",
    gap: 12,
  },
  rejectButton: {
    height: 60,
    paddingHorizontal: 24,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  rejectButtonText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  ctaFlex: { flex: 1 },
});
