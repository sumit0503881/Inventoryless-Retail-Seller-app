import { View, Text, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

export default function AcceptedConfirmation() {
  const router = useRouter();

  const fadeBadge = useFadeIn(0.05);
  const fadeTitle = useFadeIn(0.11);
  const fadeSummary = useFadeIn(0.17);
  const fadeNext = useFadeIn(0.24);
  const fadeSettlement = useFadeIn(0.3);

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
          <Text style={styles.title}>Order accepted</Text>
          <Text style={styles.subtitle}>
            The buyer has been notified. Now pack the order and get it ready for
            dispatch.
          </Text>
        </Animated.View>

        {/* Order summary */}
        <Animated.View style={[fadeSummary, styles.card]}>
          <Text style={styles.cardSectionLabel}>ORDER SUMMARY</Text>
          <View style={styles.productRow}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
              <Text style={styles.productVariant}>256GB · Titanium Black</Text>
            </View>
          </View>
          <View style={styles.cardDivider} />
          <View style={[styles.summaryRow, styles.summaryRowBorder]}>
            <Text style={styles.summaryLabel}>Order value</Text>
            <Text style={styles.summaryValue}>{"\u20B9"}1,29,999</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>You receive</Text>
            <Text style={styles.summaryValuePositive}>{"\u20B9"}1,27,249</Text>
          </View>
        </Animated.View>

        {/* Next steps */}
        <Animated.View style={[fadeNext, styles.nextCard]}>
          <Text style={styles.cardSectionLabel}>NEXT STEPS</Text>
          {[
            { step: "1", text: "Pack the product securely with all accessories" },
            { step: "2", text: "Print and attach the GST invoice" },
            { step: "3", text: "Choose delivery method and dispatch" },
          ].map((item, i) => (
            <View
              key={i}
              style={[styles.stepRow, i < 2 && styles.stepRowBorder]}
            >
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>{item.step}</Text>
              </View>
              <Text style={styles.stepText}>{item.text}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Settlement */}
        <Animated.View style={[fadeSettlement, styles.settlementCard]}>
          <Text style={styles.settlementLabel}>Settlement</Text>
          <Text style={styles.settlementValue}>Tomorrow by 12:00 PM</Text>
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
  summaryValuePositive: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
  },
  // Next steps
  nextCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginTop: 16,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 10,
  },
  stepRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  stepBadgeText: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    lineHeight: 20,
    marginTop: 2,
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
