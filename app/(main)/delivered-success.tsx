import { View, Text, ScrollView, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

export default function DeliveredSuccess() {
  const router = useRouter();

  const fadeBadge = useFadeIn(0.05);
  const fadeTitle = useFadeIn(0.11);
  const fadeSummary = useFadeIn(0.17);
  const fadeEarnings = useFadeIn(0.23);
  const fadeTimeline = useFadeIn(0.3);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.topSpacer} />

          {/* Success badge */}
          <Animated.View style={[fadeBadge, styles.badgeContainer]}>
            <View style={styles.successCircle}>
              <View style={styles.checkmarkContainer}>
                <View style={styles.checkShort} />
                <View style={styles.checkLong} />
              </View>
            </View>
          </Animated.View>

          {/* Title */}
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Delivered</Text>
            <Text style={styles.subtitle}>
              Order has been successfully delivered to the buyer. Payment will be
              settled shortly.
            </Text>
          </Animated.View>

          {/* Order summary */}
          <Animated.View style={[fadeSummary, styles.card]}>
            <Text style={styles.cardSectionLabel}>ORDER SUMMARY</Text>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  Samsung Galaxy S24 Ultra
                </Text>
                <Text style={styles.productVariant}>
                  256GB · Titanium Black
                </Text>
              </View>
            </View>
            <View style={styles.cardDivider} />
            {[
              { label: "Delivered at", value: "1:45 PM, Today" },
              { label: "IMEI verified", value: "Yes" },
              { label: "Buyer OTP verified", value: "Yes" },
            ].map((row, i) => (
              <View
                key={i}
                style={[styles.summaryRow, i < 2 && styles.summaryRowBorder]}
              >
                <Text style={styles.summaryLabel}>{row.label}</Text>
                <Text style={styles.summaryValue}>{row.value}</Text>
              </View>
            ))}
          </Animated.View>

          {/* Earnings */}
          <Animated.View style={[fadeEarnings, styles.earningsCard]}>
            <Text style={styles.cardSectionLabel}>SETTLEMENT</Text>
            {[
              { label: "Order value", value: "\u20B91,29,999", negative: false },
              { label: "Platform fee (2%)", value: "- \u20B92,600", negative: true },
              { label: "Logistics", value: "- \u20B9150", negative: true },
            ].map((row, i) => (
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
              <Text style={styles.earningsTotalValue}>{"\u20B9"}1,27,249</Text>
            </View>
          </Animated.View>

          {/* Settlement timeline */}
          <Animated.View style={[fadeTimeline, styles.settlementCard]}>
            <Text style={styles.settlementLabel}>Payment settlement</Text>
            <Text style={styles.settlementValue}>Tomorrow by 12:00 PM</Text>
            <Text style={styles.settlementHelper}>
              Amount will be credited to your registered bank account
            </Text>
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton
          onPress={() => router.push("/(main)/dashboard")}
        >
          Back to Dashboard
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
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: {
    paddingHorizontal: 24,
  },
  topSpacer: {
    height: 60,
  },
  // Success badge
  badgeContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: tokens.color.positiveSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmarkContainer: {
    width: 24,
    height: 20,
    position: "relative",
  },
  checkShort: {
    position: "absolute",
    bottom: 4,
    left: 2,
    width: 10,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
  },
  checkLong: {
    position: "absolute",
    bottom: 6,
    left: 7,
    width: 18,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "-45deg" }],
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
    marginTop: 28,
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
  // Settlement
  settlementCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.accentSoft,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    marginTop: 16,
  },
  settlementLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    marginBottom: 4,
  },
  settlementValue: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.36,
  },
  settlementHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 6,
    textAlign: "center",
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
