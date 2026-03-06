import { View, Text, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

export default function BidPlaced() {
  const router = useRouter();

  const fadeBadge = useFadeIn(0.05);
  const fadeTitle = useFadeIn(0.11);
  const fadeRank = useFadeIn(0.17);
  const fadeSummary = useFadeIn(0.23);
  const fadeInfo = useFadeIn(0.3);

  return (
    <View style={styles.screen}>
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
          <Text style={styles.title}>Bid placed</Text>
          <Text style={styles.subtitle}>
            Your bid has been submitted. We'll notify you if you're outbid or
            if you win.
          </Text>
        </Animated.View>

        {/* Rank card */}
        <Animated.View style={[fadeRank, styles.rankCard]}>
          <Text style={styles.rankLabel}>YOUR CURRENT RANK</Text>
          <Text style={styles.rankNumber}>2nd</Text>
          <Text style={styles.rankHelper}>out of 5 bids</Text>
        </Animated.View>

        {/* Bid summary */}
        <Animated.View style={[fadeSummary, styles.card]}>
          <Text style={styles.cardSectionLabel}>BID SUMMARY</Text>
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
            { label: "Your bid", value: "\u20B91,49,999" },
            { label: "Best bid", value: "\u20B91,47,500" },
            { label: "Your earnings", value: "\u20B91,46,849", positive: true },
          ].map((row, i) => (
            <View
              key={i}
              style={[styles.summaryRow, i < 2 && styles.summaryRowBorder]}
            >
              <Text style={styles.summaryLabel}>{row.label}</Text>
              <Text
                style={
                  row.positive ? styles.summaryValuePositive : styles.summaryValue
                }
              >
                {row.value}
              </Text>
            </View>
          ))}
        </Animated.View>

        {/* Info */}
        <Animated.View style={[fadeInfo, styles.infoBox]}>
          <Text style={styles.infoText}>
            The buyer will choose the best bid within the time window. If you
            win, the order is confirmed and you must fulfil it.
          </Text>
        </Animated.View>
      </View>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton onPress={() => router.push("/(main)/dashboard")}>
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
  content: {
    flex: 1,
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
  // Rank card
  rankCard: {
    padding: 24,
    backgroundColor: tokens.color.accentSoft,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    marginTop: 24,
  },
  rankLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.accentText,
    letterSpacing: 0.88,
    marginBottom: 8,
  },
  rankNumber: {
    fontSize: 36,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -1.08,
  },
  rankHelper: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 4,
  },
  // Card
  card: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginTop: 16,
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
  summaryValuePositive: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
  },
  // Info
  infoBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.accentSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.accent,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginTop: 16,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    lineHeight: 19.5,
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
