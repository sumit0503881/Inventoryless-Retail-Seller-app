import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SelectionCard } from "../../src/components/SelectionCard";
import { InfoCard } from "../../src/components/InfoCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const FULFILLMENT_OPTIONS = [
  {
    id: "self",
    title: "Self-delivery",
    description: "You deliver to the buyer directly",
  },
  {
    id: "partner",
    title: "Logistics partner",
    description: "A delivery agent picks up from your store",
  },
  {
    id: "pickup",
    title: "Store pickup",
    description: "Buyer picks up from your store",
  },
];

export default function StockConfirmed() {
  const router = useRouter();
  const [sellingPrice, setSellingPrice] = useState("");
  const [priceFocused, setPriceFocused] = useState(false);
  const [fulfillment, setFulfillment] = useState("");

  const fadeProduct = useFadeIn(0.05);
  const fadePrice = useFadeIn(0.11);
  const fadeFulfillment = useFadeIn(0.18);
  const fadeInfo = useFadeIn(0.24);

  const numPrice = parseInt(sellingPrice.replace(/[^0-9]/g, "")) || 0;
  const platformFee = Math.round(numPrice * 0.02);
  const logistics = fulfillment === "partner" ? 150 : 0;
  const earnings = numPrice - platformFee - logistics;
  const canSubmit = numPrice > 0 && fulfillment !== "";

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <DetailTopBar title="Confirm Details" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Product */}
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
              </View>
              <View style={styles.cardDivider} />
              <View style={styles.depositRow}>
                <Text style={styles.depositLabel}>Buyer's deposit</Text>
                <Text style={styles.depositValue}>{"\u20B9"}5,000</Text>
              </View>
              <Text style={styles.depositHelper}>
                Will be adjusted against the final price
              </Text>
            </Animated.View>

            {/* Price entry */}
            <Animated.View style={[fadePrice, { marginTop: 8 }]}>
              <Text style={styles.sectionLabel}>YOUR SELLING PRICE</Text>
              <View
                style={[
                  styles.priceInput,
                  priceFocused && styles.priceInputFocused,
                ]}
              >
                <Text style={styles.pricePrefix}>{"\u20B9"}</Text>
                <TextInput
                  style={styles.priceTextInput}
                  value={sellingPrice}
                  onChangeText={(text) =>
                    setSellingPrice(text.replace(/[^0-9]/g, ""))
                  }
                  onFocus={() => setPriceFocused(true)}
                  onBlur={() => setPriceFocused(false)}
                  placeholder="Enter your price"
                  placeholderTextColor={tokens.color.textTer}
                  keyboardType="number-pad"
                />
              </View>
              <Text style={styles.helper}>
                Set the price the buyer will pay for this product
              </Text>

              {/* Live earnings */}
              {numPrice > 0 && (
                <View style={styles.earningsCard}>
                  <Text style={styles.cardSectionLabel}>YOUR EARNINGS</Text>
                  {[
                    { label: "Selling price", value: `\u20B9${numPrice.toLocaleString("en-IN")}`, negative: false },
                    { label: "Platform fee (2%)", value: `- \u20B9${platformFee.toLocaleString("en-IN")}`, negative: true },
                    ...(fulfillment === "partner"
                      ? [{ label: "Logistics", value: "- \u20B9150", negative: true }]
                      : []),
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
                    <Text style={styles.earningsTotalValue}>
                      {"\u20B9"}{earnings > 0 ? earnings.toLocaleString("en-IN") : "0"}
                    </Text>
                  </View>
                </View>
              )}
            </Animated.View>

            {/* Fulfillment */}
            <Animated.View style={[fadeFulfillment, { marginTop: 16 }]}>
              <Text style={styles.sectionLabel}>DELIVERY METHOD</Text>
              {FULFILLMENT_OPTIONS.map((opt) => (
                <SelectionCard
                  key={opt.id}
                  title={opt.title}
                  description={opt.description}
                  selected={fulfillment === opt.id}
                  onPress={() => setFulfillment(opt.id)}
                  mode="radio"
                />
              ))}
            </Animated.View>

            {/* Info */}
            <Animated.View style={fadeInfo}>
              <InfoCard variant="info">
                Once you confirm, the buyer will receive your price and delivery
                details. The earnest deposit will be adjusted against the final
                payment.
              </InfoCard>
            </Animated.View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton disabled={!canSubmit} onPress={() => router.back()}>
            Confirm and Send to Buyer
          </PrimaryButton>
          {!canSubmit && (
            <Text style={styles.ctaHelper}>
              Enter price and choose delivery method
            </Text>
          )}
        </View>
      </KeyboardAvoidingView>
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
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  cardSectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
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
  // Deposit
  depositRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  depositLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  depositValue: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
  },
  depositHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 4,
  },
  // Price input
  priceInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 64,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.card,
  },
  priceInputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  pricePrefix: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    marginRight: 4,
  },
  priceTextInput: {
    flex: 1,
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
    padding: 0,
  },
  helper: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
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
  // CTA
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 36,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  ctaHelper: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
});
