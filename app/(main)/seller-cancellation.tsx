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

const CANCEL_REASONS = [
  {
    id: "out-of-stock",
    label: "Product is out of stock",
    description: "The specific variant or model is no longer available",
  },
  {
    id: "price-change",
    label: "Price has changed significantly",
    description: "Wholesale or market price changed after accepting the order",
  },
  {
    id: "wrong-order",
    label: "Order accepted by mistake",
    description: "Wrong product, quantity, or variant was accepted",
  },
  {
    id: "delivery-issue",
    label: "Cannot deliver to this location",
    description: "The delivery address is outside your serviceable area",
  },
  {
    id: "store-closed",
    label: "Store closing or unavailable",
    description: "Temporary closure, emergency, or holiday",
  },
  {
    id: "other",
    label: "Other reason",
    description: "Any other reason for cancellation",
  },
];

export default function SellerCancellation() {
  const router = useRouter();
  const [selectedReason, setSelectedReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const fadeProduct = useFadeIn(0.05);
  const fadeWarning = useFadeIn(0.11);
  const fadeReasons = useFadeIn(0.17);

  if (confirmed) {
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Order Cancelled" onBack={() => router.back()} />

          <View style={styles.content}>
            <View style={styles.confirmedSpacer} />

            <View style={styles.cancelCircle}>
              <View style={styles.crossContainer}>
                <View style={styles.crossLine1} />
                <View style={styles.crossLine2} />
              </View>
            </View>

            <Text style={styles.confirmedTitle}>Order Cancelled</Text>
            <Text style={styles.confirmedSubtitle}>
              This order has been cancelled. The buyer will be notified
              and any payment will be refunded automatically.
            </Text>

            <View style={styles.impactCard}>
              <Text style={styles.impactTitle}>Impact on your account</Text>
              <View style={styles.impactRow}>
                <Text style={styles.impactLabel}>Cancellation rate</Text>
                <Text style={styles.impactValue}>3.2% (+0.8%)</Text>
              </View>
              <View style={styles.impactRow}>
                <Text style={styles.impactLabel}>Seller rating</Text>
                <Text style={styles.impactValue}>4.6 (-0.1)</Text>
              </View>
              <View style={[styles.impactRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.impactLabel}>Penalty</Text>
                <Text style={[styles.impactValue, { color: tokens.color.negative }]}>
                  {"\u20B9"}250 deducted
                </Text>
              </View>
            </View>

            <View style={styles.tipBox}>
              <Text style={styles.tipText}>
                Frequent cancellations can affect your visibility on ONDC
                and may lead to temporary suspension. Only accept orders
                you can fulfil.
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
        <DetailTopBar title="Cancel Order" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Order summary */}
          <Animated.View style={[fadeProduct, styles.productCard]}>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  Samsung Galaxy S24 Ultra
                </Text>
                <Text style={styles.productVariant}>
                  256GB · Titanium Black · Qty: 1
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Warning */}
          <Animated.View style={[fadeWarning, styles.warningBox]}>
            <Text style={styles.warningTitle}>Before you cancel</Text>
            <Text style={styles.warningText}>
              Cancelling accepted orders affects your seller rating and may
              result in a penalty fee. This action cannot be undone.
            </Text>
          </Animated.View>

          {/* Reasons */}
          <Animated.View style={[fadeReasons, { marginTop: 8 }]}>
            <Text style={styles.sectionLabel}>REASON FOR CANCELLATION</Text>

            {CANCEL_REASONS.map((reason) => {
              const active = selectedReason === reason.id;
              return (
                <Pressable
                  key={reason.id}
                  onPress={() => setSelectedReason(reason.id)}
                  style={[
                    styles.reasonCard,
                    active && styles.reasonCardActive,
                  ]}
                >
                  <View style={styles.reasonRow}>
                    <View style={styles.reasonInfo}>
                      <Text style={styles.reasonLabel}>{reason.label}</Text>
                      <Text style={styles.reasonDesc}>
                        {reason.description}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.radio,
                        active ? styles.radioSelected : styles.radioDefault,
                      ]}
                    >
                      {active && <View style={styles.radioDot} />}
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <View style={styles.ctaRow}>
          <Pressable onPress={() => router.back()} style={styles.goBackButton}>
            <Text style={styles.goBackText}>Go back</Text>
          </Pressable>
          <View style={styles.ctaFlex}>
            <Pressable
              disabled={selectedReason === ""}
              onPress={() => setConfirmed(true)}
              style={[
                styles.cancelButton,
                selectedReason === "" && styles.cancelButtonDisabled,
              ]}
            >
              <Text
                style={[
                  styles.cancelButtonText,
                  selectedReason === "" && styles.cancelButtonTextDisabled,
                ]}
              >
                Cancel Order
              </Text>
            </Pressable>
          </View>
        </View>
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
  // Product card
  productCard: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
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
  // Warning
  warningBox: {
    padding: 16,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.negativeSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.negative,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginBottom: 24,
  },
  warningTitle: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.negative,
    marginBottom: 4,
  },
  warningText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.negative,
    lineHeight: 19.5,
  },
  // Reason cards
  reasonCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 10,
    backgroundColor: tokens.color.card,
  },
  reasonCardActive: {
    borderColor: tokens.color.negative,
    backgroundColor: tokens.color.negativeSoft,
  },
  reasonRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  reasonInfo: { flex: 1, marginRight: 14 },
  reasonLabel: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  reasonDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
    lineHeight: 18,
  },
  // Radio
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  radioDefault: {
    borderColor: tokens.color.border,
  },
  radioSelected: {
    borderColor: tokens.color.negative,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: tokens.color.negative,
  },
  // Confirmed state
  confirmedSpacer: { height: 60 },
  cancelCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: tokens.color.negativeSoft,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 24,
  },
  crossContainer: {
    width: 22,
    height: 22,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  crossLine1: {
    position: "absolute",
    width: 20,
    height: 3,
    backgroundColor: tokens.color.negative,
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
  },
  crossLine2: {
    position: "absolute",
    width: 20,
    height: 3,
    backgroundColor: tokens.color.negative,
    borderRadius: 1.5,
    transform: [{ rotate: "-45deg" }],
  },
  confirmedTitle: {
    fontSize: 28,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 32,
    letterSpacing: -0.84,
    textAlign: "center",
  },
  confirmedSubtitle: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
    lineHeight: 22.5,
    textAlign: "center",
  },
  impactCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginTop: 28,
  },
  impactTitle: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 12,
  },
  impactRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  impactLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  impactValue: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  tipBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginTop: 16,
  },
  tipText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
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
  ctaRow: {
    flexDirection: "row",
    gap: 12,
  },
  goBackButton: {
    height: 60,
    paddingHorizontal: 24,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  goBackText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  ctaFlex: { flex: 1 },
  cancelButton: {
    height: 60,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.negative,
  },
  cancelButtonDisabled: {
    backgroundColor: tokens.color.bgAlt,
  },
  cancelButtonText: {
    fontSize: 17,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
    letterSpacing: -0.17,
  },
  cancelButtonTextDisabled: {
    color: tokens.color.textTer,
  },
});
