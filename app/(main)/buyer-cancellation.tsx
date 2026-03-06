import { useState } from "react";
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

export default function BuyerCancellation() {
  const router = useRouter();
  const [acknowledged, setAcknowledged] = useState(false);

  const fadeAlert = useFadeIn(0.05);
  const fadeProduct = useFadeIn(0.11);
  const fadeReason = useFadeIn(0.17);
  const fadeRefund = useFadeIn(0.23);
  const fadeInventory = useFadeIn(0.29);

  if (acknowledged) {
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Cancellation Noted" onBack={() => router.back()} />

          <View style={styles.content}>
            <View style={styles.ackSpacer} />

            <View style={styles.infoCircle}>
              <View style={styles.iContainer}>
                <View style={styles.iDot} />
                <View style={styles.iBar} />
              </View>
            </View>

            <Text style={styles.ackTitle}>Cancellation Processed</Text>
            <Text style={styles.ackSubtitle}>
              The buyer has cancelled this order. Stock has been restored to
              your catalogue and any payment will be refunded to the buyer.
            </Text>

            <View style={styles.summaryCard}>
              <Text style={styles.cardSectionLabel}>SUMMARY</Text>
              {[
                { label: "Status", value: "Cancelled by buyer" },
                { label: "Refund", value: "Auto-processed" },
                { label: "Stock restored", value: "Yes (+1 unit)" },
              ].map((row, i) => (
                <View
                  key={i}
                  style={[styles.summaryRow, i < 2 && styles.summaryRowBorder]}
                >
                  <Text style={styles.summaryLabel}>{row.label}</Text>
                  <Text style={styles.summaryValue}>{row.value}</Text>
                </View>
              ))}
            </View>

            <View style={styles.noPenaltyBox}>
              <Text style={styles.noPenaltyText}>
                Buyer-initiated cancellations do not affect your seller
                rating or incur any penalty.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.push("/(main)/dashboard")}>
            Back to Dashboard
          </PrimaryButton>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Buyer Cancelled" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Alert banner */}
          <Animated.View style={[fadeAlert, styles.alertBanner]}>
            <Text style={styles.alertTitle}>Buyer cancelled this order</Text>
            <Text style={styles.alertDesc}>
              The buyer has requested cancellation. Review the details below.
            </Text>
          </Animated.View>

          {/* Product card */}
          <Animated.View style={[fadeProduct, styles.card]}>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  Samsung Galaxy S24 Ultra
                </Text>
                <Text style={styles.productVariant}>
                  256GB · Titanium Black · Qty: 1
                </Text>
              </View>
              <Text style={styles.productPrice}>{"\u20B9"}1,29,999</Text>
            </View>
          </Animated.View>

          {/* Cancellation reason */}
          <Animated.View style={[fadeReason, styles.card]}>
            <Text style={styles.cardSectionLabel}>REASON</Text>
            <Text style={styles.reasonText}>
              Changed my mind — found a better deal
            </Text>
            <View style={styles.timingRow}>
              <Text style={styles.timingLabel}>Cancelled at</Text>
              <Text style={styles.timingValue}>11:34 AM, Today</Text>
            </View>
            <View style={[styles.timingRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.timingLabel}>Order stage</Text>
              <Text style={styles.timingValue}>Before packing</Text>
            </View>
          </Animated.View>

          {/* Refund info */}
          <Animated.View style={[fadeRefund, styles.refundCard]}>
            <Text style={styles.cardSectionLabel}>REFUND</Text>
            <View style={styles.refundRow}>
              <Text style={styles.refundLabel}>Payment method</Text>
              <Text style={styles.refundValue}>Prepaid (UPI)</Text>
            </View>
            <View style={styles.refundRow}>
              <Text style={styles.refundLabel}>Refund amount</Text>
              <Text style={styles.refundValue}>{"\u20B9"}1,29,999</Text>
            </View>
            <View style={[styles.refundRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.refundLabel}>Refund status</Text>
              <View style={styles.refundBadge}>
                <Text style={styles.refundBadgeText}>Auto-processing</Text>
              </View>
            </View>
            <Text style={styles.refundHelper}>
              Refund will be credited to the buyer within 3-5 business days
            </Text>
          </Animated.View>

          {/* Inventory restoration */}
          <Animated.View style={[fadeInventory, styles.inventoryCard]}>
            <Text style={styles.inventoryTitle}>Stock restored</Text>
            <Text style={styles.inventoryDesc}>
              1 unit of Samsung Galaxy S24 Ultra has been added back to your
              catalogue inventory.
            </Text>
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton onPress={() => setAcknowledged(true)}>
          Acknowledge
        </PrimaryButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },
  // Alert banner
  alertBanner: {
    padding: 16,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.cautionSoft,
    borderRadius: tokens.radius.lg,
    marginBottom: 20,
  },
  alertTitle: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.caution,
  },
  alertDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.caution,
    marginTop: 4,
    lineHeight: 19.5,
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
  productPrice: {
    fontSize: 17,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  orderIdRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  orderIdLabel: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  orderIdValue: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  // Reason
  reasonText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    lineHeight: 22,
    marginBottom: 14,
  },
  timingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  timingLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  timingValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  // Refund
  refundCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
  refundRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  refundLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  refundValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  refundBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.positiveSoft,
  },
  refundBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.positive,
  },
  refundHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 10,
  },
  // Inventory
  inventoryCard: {
    padding: 16,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.lg,
    borderWidth: 1,
    borderColor: `${tokens.color.positive}18`,
  },
  inventoryTitle: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.positive,
  },
  inventoryDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.positive,
    marginTop: 4,
    lineHeight: 19.5,
  },
  // Acknowledged state
  ackSpacer: { height: 60 },
  infoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 24,
  },
  iContainer: {
    alignItems: "center",
  },
  iDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: tokens.color.accent,
    marginBottom: 3,
  },
  iBar: {
    width: 4,
    height: 16,
    borderRadius: 2,
    backgroundColor: tokens.color.accent,
  },
  ackTitle: {
    fontSize: 28,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 32,
    letterSpacing: -0.84,
    textAlign: "center",
  },
  ackSubtitle: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
    lineHeight: 22.5,
    textAlign: "center",
  },
  summaryCard: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginTop: 28,
  },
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
  noPenaltyBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.positiveSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.positive,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginTop: 16,
  },
  noPenaltyText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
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
