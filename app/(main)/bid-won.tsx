import { useState } from "react";
import { View, Text, Pressable, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

export default function BidWon() {
  const router = useRouter();

  const [delivery, setDelivery] = useState<"rider" | "self">("rider");
  const fadeBadge = useFadeIn(0.05);
  const fadeTitle = useFadeIn(0.11);
  const fadeSummary = useFadeIn(0.17);
  const fadeEarnings = useFadeIn(0.23);
  const fadeNext = useFadeIn(0.3);

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.topSpacer} />

        {/* Win badge */}
        <Animated.View style={[fadeBadge, styles.badgeContainer]}>
          <View style={styles.winCircle}>
            <Text style={styles.winIcon}>1st</Text>
          </View>
        </Animated.View>

        {/* Title */}
        <Animated.View style={fadeTitle}>
          <Text style={styles.title}>You won the bid</Text>
          <Text style={styles.subtitle}>
            Congratulations! The buyer has chosen your offer. This order is now
            confirmed.
          </Text>
        </Animated.View>

        {/* Order summary */}
        <Animated.View style={[fadeSummary, styles.card]}>
          <Text style={styles.cardSectionLabel}>ORDER DETAILS</Text>
          <View style={styles.productRow}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>iPhone 15 Pro Max</Text>
              <Text style={styles.productVariant}>
                256GB · Natural Titanium
              </Text>
            </View>
          </View>
          <View style={styles.cardDivider} />
          {[
            { label: "Winning bid", value: "\u20B91,47,500" },
            { label: "Payment", value: "Prepaid" },
          ].map((row, i) => (
            <View
              key={i}
              style={[styles.summaryRow, i < 1 && styles.summaryRowBorder]}
            >
              <Text style={styles.summaryLabel}>{row.label}</Text>
              <Text style={styles.summaryValue}>{row.value}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Financial breakdown (H2) */}
        <Animated.View style={[fadeEarnings, styles.earningsCard]}>
          <Text style={styles.cardSectionLabel}>PAYMENT SUMMARY</Text>
          <View style={styles.earningsRow}>
            <Text style={styles.earningsLabel}>Selling price</Text>
            <Text style={styles.earningsValue}>{"\u20B9"}1,47,500</Text>
          </View>
          <View style={styles.earningsRow}>
            <Text style={styles.earningsLabel}>Platform fee (2%)</Text>
            <Text style={[styles.earningsValue, { color: tokens.color.textSec }]}>
              - {"\u20B9"}2,950
            </Text>
          </View>
          <View style={styles.earningsTotal}>
            <Text style={styles.earningsTotalLabel}>You receive</Text>
            <Text style={styles.earningsTotalValue}>{"\u20B9"}1,44,550</Text>
          </View>
          <Text style={styles.settlement}>Settlement: Tomorrow by 12:00 PM</Text>
        </Animated.View>

        {/* Logistics toggle (H3) */}
        <Animated.View style={[fadeNext, styles.deliveryCard]}>
          <Text style={styles.cardSectionLabel}>DELIVERY</Text>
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
        </Animated.View>
      </View>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton
          onPress={() => router.push("/(main)/pack-order")}
        >
          Pack Order
        </PrimaryButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  topSpacer: {
    height: 60,
  },
  // Win badge
  badgeContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  winCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  winIcon: {
    fontSize: 22,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.accent,
  },
  // Title
  title: {
    fontSize: 28,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 32,
    letterSpacing: -0.84,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
    lineHeight: 22.5,
    textAlign: "center",
  },
  // Card
  card: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginTop: 24,
  },
  cardSectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  cardDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 14,
  },
  // Product
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  productInfo: { flex: 1 },
  productName: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // Summary rows
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  summaryRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  summaryLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  summaryValue: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  // Earnings
  earningsCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginTop: 16,
  },
  earningsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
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
    paddingTop: 12,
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
  // Delivery toggle
  deliveryCard: {
    marginTop: 16,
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
  // CTA
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 36,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
});
