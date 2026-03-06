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

const ATTEMPTS = [
  { date: "14 Feb, 12:30 PM", reason: "Customer not available", status: "Failed" },
  { date: "13 Feb, 11:15 AM", reason: "Incorrect address", status: "Failed" },
];

export default function FailedDelivery() {
  const router = useRouter();
  const [action, setAction] = useState<"" | "reattempt" | "rto">("");
  const [confirmed, setConfirmed] = useState(false);

  const fadeBadge = useFadeIn(0.05);
  const fadeProduct = useFadeIn(0.11);
  const fadeAttempts = useFadeIn(0.17);
  const fadeActions = useFadeIn(0.23);
  const fadeInfo = useFadeIn(0.29);

  if (confirmed) {
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Delivery Update" onBack={() => router.back()} />

          <View style={styles.content}>
            <View style={styles.confirmedIcon}>
              <View style={styles.confirmedCircle}>
                <View style={styles.checkmarkContainer}>
                  <View style={styles.checkShort} />
                  <View style={styles.checkLong} />
                </View>
              </View>
            </View>

            <Text style={styles.confirmedTitle}>
              {action === "reattempt" ? "Re-delivery scheduled" : "Return initiated"}
            </Text>
            <Text style={styles.confirmedDesc}>
              {action === "reattempt"
                ? "The logistics partner will attempt delivery again within 24 hours. You will be notified when the rider is assigned."
                : "The product is being returned to your store. Expected arrival within 2-3 business days. Your inventory will be auto-restored."}
            </Text>

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Action</Text>
                <Text style={styles.summaryValue}>
                  {action === "reattempt" ? "Re-attempt delivery" : "Return to seller (RTO)"}
                </Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Status</Text>
                <View style={[styles.statusBadge, {
                  backgroundColor: action === "reattempt"
                    ? tokens.color.accentSoft
                    : tokens.color.cautionSoft,
                }]}>
                  <Text style={[styles.statusBadgeText, {
                    color: action === "reattempt"
                      ? tokens.color.accentText
                      : tokens.color.caution,
                  }]}>
                    {action === "reattempt" ? "Scheduled" : "In transit"}
                  </Text>
                </View>
              </View>
            </View>

            {action === "rto" && (
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  Once the product is received and inspected, your inventory
                  will be updated automatically. Any logistics charges for the
                  return will be shown in your settlement.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.back()}>
            Back to Dashboard
          </PrimaryButton>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Failed Delivery" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Alert banner */}
          <Animated.View style={[fadeBadge, styles.alertBanner]}>
            <Text style={styles.alertText}>
              Delivery could not be completed after {ATTEMPTS.length} attempts
            </Text>
          </Animated.View>

          {/* Product card */}
          <Animated.View style={[fadeProduct, styles.productCard]}>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
                <Text style={styles.productVariant}>
                  256GB · Titanium Black · Qty: 1
                </Text>
              </View>
            </View>
            <View style={styles.productDivider} />
            <View style={styles.productMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Value</Text>
                <Text style={styles.metaValue}>₹1,29,999</Text>
              </View>
            </View>
          </Animated.View>

          {/* Delivery attempts */}
          <Animated.View style={fadeAttempts}>
            <Text style={styles.sectionLabel}>DELIVERY ATTEMPTS</Text>
            {ATTEMPTS.map((attempt, i) => (
              <View
                key={i}
                style={[
                  styles.attemptCard,
                  i < ATTEMPTS.length - 1 && { marginBottom: 10 },
                ]}
              >
                <View style={styles.attemptHeader}>
                  <Text style={styles.attemptDate}>{attempt.date}</Text>
                  <View style={styles.failedBadge}>
                    <Text style={styles.failedBadgeText}>{attempt.status}</Text>
                  </View>
                </View>
                <Text style={styles.attemptReason}>
                  Reason: {attempt.reason}
                </Text>
              </View>
            ))}
          </Animated.View>

          {/* Action selection */}
          <Animated.View style={[fadeActions, { marginTop: 24 }]}>
            <Text style={styles.sectionLabel}>CHOOSE ACTION</Text>

            <Pressable
              onPress={() => setAction("reattempt")}
              style={[
                styles.actionCard,
                action === "reattempt" && styles.actionCardActive,
              ]}
            >
              <View style={styles.actionHeader}>
                <View style={[
                  styles.radioOuter,
                  action === "reattempt" && styles.radioOuterActive,
                ]}>
                  {action === "reattempt" && <View style={styles.radioInner} />}
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionTitle}>Re-attempt delivery</Text>
                  <Text style={styles.actionDesc}>
                    Logistics partner will try delivering again within 24 hours
                  </Text>
                </View>
              </View>
            </Pressable>

            <Pressable
              onPress={() => setAction("rto")}
              style={[
                styles.actionCard,
                action === "rto" && styles.actionCardActive,
              ]}
            >
              <View style={styles.actionHeader}>
                <View style={[
                  styles.radioOuter,
                  action === "rto" && styles.radioOuterActive,
                ]}>
                  {action === "rto" && <View style={styles.radioInner} />}
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionTitle}>Return to seller (RTO)</Text>
                  <Text style={styles.actionDesc}>
                    Product will be returned to your store. Inventory auto-restored
                    on receipt.
                  </Text>
                </View>
              </View>
            </Pressable>
          </Animated.View>

          {/* Info */}
          <Animated.View style={[fadeInfo, { marginTop: 16 }]}>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                If the buyer cancels during re-attempt, a full refund will be
                processed automatically. Logistics charges may apply for
                return-to-origin shipments.
              </Text>
            </View>
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      <View style={styles.ctaContainer}>
        <PrimaryButton
          disabled={action === ""}
          onPress={() => setConfirmed(true)}
        >
          {action === "reattempt"
            ? "Schedule Re-delivery"
            : action === "rto"
              ? "Initiate Return"
              : "Select an action"}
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
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
    textTransform: "uppercase",
  },
  // Alert
  alertBanner: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.negativeSoft,
    borderRadius: tokens.radius.md,
    marginBottom: 20,
  },
  alertText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.negative,
    textAlign: "center",
  },
  // Product
  productCard: {
    padding: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 24,
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  productInfo: { flex: 1 },
  productName: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  productDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 14,
  },
  productMeta: {
    flexDirection: "row",
    gap: 24,
  },
  metaItem: {},
  metaLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  metaValue: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginTop: 2,
  },
  // Attempts
  attemptCard: {
    padding: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
  },
  attemptHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  attemptDate: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  failedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.negativeSoft,
  },
  failedBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.negative,
  },
  attemptReason: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 6,
  },
  // Actions
  actionCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 10,
  },
  actionCardActive: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  actionHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  radioOuterActive: {
    borderColor: tokens.color.accent,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: tokens.color.accent,
  },
  actionInfo: { flex: 1 },
  actionTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  actionDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 3,
    lineHeight: 18,
  },
  // Info
  infoBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 19.5,
  },
  // Confirmed state
  confirmedIcon: {
    alignItems: "center",
    marginBottom: 24,
    marginTop: 20,
  },
  confirmedCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: tokens.color.positiveSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmarkContainer: {
    width: 20,
    height: 16,
    position: "relative",
  },
  checkShort: {
    position: "absolute",
    bottom: 3,
    left: 0,
    width: 8,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
  },
  checkLong: {
    position: "absolute",
    bottom: 5,
    left: 5,
    width: 16,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "-45deg" }],
  },
  confirmedTitle: {
    fontSize: 22,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    textAlign: "center",
    letterSpacing: -0.55,
  },
  confirmedDesc: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 22.5,
    paddingHorizontal: 8,
  },
  // Summary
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
    alignItems: "center",
    paddingVertical: 8,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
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
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
  },
  statusBadgeText: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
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
