import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { FormInput } from "../../src/components/FormInput";
import { useFadeIn } from "../../src/hooks/useFadeIn";

// Toggle component
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Pressable onPress={() => onChange(!checked)}>
      <View
        style={[
          toggleStyles.track,
          {
            backgroundColor: checked ? tokens.color.positive : tokens.color.bgAlt,
            borderColor: checked ? tokens.color.positive : tokens.color.border,
          },
        ]}
      >
        <View
          style={[toggleStyles.thumb, { left: checked ? 22 : 2.5 }]}
        />
      </View>
    </Pressable>
  );
}

const toggleStyles = StyleSheet.create({
  track: {
    width: 48,
    height: 28,
    borderRadius: tokens.radius.pill,
    borderWidth: 1.5,
    position: "relative",
  },
  thumb: {
    position: "absolute",
    top: 2.5,
    width: 21,
    height: 21,
    borderRadius: 10.5,
    backgroundColor: tokens.color.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2,
  },
});

export default function ProductDetail() {
  const router = useRouter();

  // Product data (simulated — would come from route params)
  const [mrp, setMrp] = useState("134999");
  const [sellingPrice, setSellingPrice] = useState("129999");
  const [leastPrice, setLeastPrice] = useState("124999");
  const [stockQty, setStockQty] = useState("3");
  const [deliveryAvailable, setDeliveryAvailable] = useState(true);

  const fadeProduct = useFadeIn(0.05);
  const fadePricing = useFadeIn(0.11);
  const fadeStock = useFadeIn(0.17);
  const fadeDelivery = useFadeIn(0.23);
  const fadeOffers = useFadeIn(0.29);

  const hasChanges = true; // Simplified — track form changes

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
          <DetailTopBar title="Product Detail" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Product header */}
            <Animated.View style={[fadeProduct, styles.productCard]}>
              <View style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productBrand}>Samsung</Text>
                  <Text style={styles.productName}>Galaxy S24 Ultra</Text>
                  <Text style={styles.productVariant}>
                    256GB · Titanium Black
                  </Text>
                </View>
              </View>

              <View style={styles.cardDivider} />

              {/* Quick specs */}
              <View style={styles.specsRow}>
                {[
                  { label: "Category", value: "Smartphones" },
                  { label: "Added", value: "12 Jan 25" },
                  { label: "Orders", value: "8 sold" },
                ].map((item, i) => (
                  <View
                    key={i}
                    style={[
                      styles.specCell,
                      i < 2 && styles.specCellBorder,
                    ]}
                  >
                    <Text style={styles.specLabel}>{item.label}</Text>
                    <Text style={styles.specValue}>{item.value}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            {/* 3-Tier Pricing */}
            <Animated.View style={[fadePricing, { marginTop: 8 }]}>
              <Text style={styles.sectionLabel}>PRICING</Text>

              <FormInput
                label="MRP (Maximum Retail Price)"
                value={mrp}
                onChangeText={(t) => setMrp(t.replace(/[^0-9]/g, ""))}
                placeholder="Maximum retail price"
                prefix={"\u20B9"}
                keyboardType="number-pad"
              />

              <FormInput
                label="Selling price"
                value={sellingPrice}
                onChangeText={(t) => setSellingPrice(t.replace(/[^0-9]/g, ""))}
                placeholder="Price buyers see on ONDC"
                prefix={"\u20B9"}
                keyboardType="number-pad"
                helper="This is the price displayed to buyers on ONDC"
              />

              <FormInput
                label="Least Take Home Price"
                value={leastPrice}
                onChangeText={(t) => setLeastPrice(t.replace(/[^0-9]/g, ""))}
                placeholder="Minimum acceptable price"
                prefix={"\u20B9"}
                keyboardType="number-pad"
                helper="Floor price for auto-bidding. Bids below this will be auto-rejected."
              />
            </Animated.View>

            {/* Stock */}
            <Animated.View style={[fadeStock, { marginTop: 4 }]}>
              <Text style={styles.sectionLabel}>STOCK</Text>

              <FormInput
                label="Available quantity"
                value={stockQty}
                onChangeText={(t) => setStockQty(t.replace(/[^0-9]/g, ""))}
                placeholder="How many in stock?"
                keyboardType="number-pad"
              />

              <View style={styles.stockStatus}>
                <View
                  style={[
                    styles.stockBadge,
                    {
                      backgroundColor:
                        Number(stockQty) > 0
                          ? tokens.color.positiveSoft
                          : tokens.color.negativeSoft,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.stockBadgeText,
                      {
                        color:
                          Number(stockQty) > 0
                            ? tokens.color.positive
                            : tokens.color.negative,
                      },
                    ]}
                  >
                    {Number(stockQty) > 0
                      ? `${stockQty} in stock`
                      : "Out of stock"}
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Delivery availability */}
            <Animated.View style={[fadeDelivery, { marginTop: 8 }]}>
              <Text style={styles.sectionLabel}>DELIVERY</Text>
              <View style={styles.toggleCard}>
                <View style={styles.toggleInfo}>
                  <Text style={styles.toggleTitle}>
                    Delivery available
                  </Text>
                  <Text style={styles.toggleDesc}>
                    When OFF, buyer sees only Store Pickup or Part Pay options
                  </Text>
                </View>
                <Toggle
                  checked={deliveryAvailable}
                  onChange={setDeliveryAvailable}
                />
              </View>

              {!deliveryAvailable && (
                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>
                    Buyers will only see Full Pay + Delivery, Store Pickup, or
                    Part Pay + Store Pickup Only options for this product.
                  </Text>
                </View>
              )}
            </Animated.View>

            {/* Offers section */}
            <Animated.View style={[fadeOffers, { marginTop: 24 }]}>
              <View style={styles.offersHeader}>
                <Text style={styles.sectionLabel}>ACTIVE OFFERS</Text>
                <Pressable
                  onPress={() => router.push("/(main)/offer-management")}
                >
                  <Text style={styles.manageLink}>Manage</Text>
                </Pressable>
              </View>

              <View style={styles.offerCard}>
                <View style={styles.offerRow}>
                  <View style={styles.offerDot} />
                  <View style={styles.offerInfo}>
                    <Text style={styles.offerTitle}>Free screen guard</Text>
                    <Text style={styles.offerDesc}>
                      Included with every purchase
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.offerCard}>
                <View style={styles.offerRow}>
                  <View style={styles.offerDot} />
                  <View style={styles.offerInfo}>
                    <Text style={styles.offerTitle}>
                      {"\u20B9"}2,000 cashback on HDFC cards
                    </Text>
                    <Text style={styles.offerDesc}>
                      Valid until 31 March 2025
                    </Text>
                  </View>
                </View>
              </View>

              <Pressable
                style={styles.addOfferButton}
                onPress={() => router.push("/(main)/offer-management")}
              >
                <Text style={styles.addOfferText}>+ Add offer</Text>
              </Pressable>
            </Animated.View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.back()}>
            Save Changes
          </PrimaryButton>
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
  productBrand: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  productName: {
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    lineHeight: 22,
    marginTop: 1,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
  },
  cardDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 16,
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
  // Section
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
    textTransform: "uppercase",
  },
  // Stock
  stockStatus: {
    marginTop: -8,
    marginBottom: 16,
  },
  stockBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
  },
  stockBadgeText: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
  },
  // Toggle
  toggleCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 12,
  },
  toggleInfo: { flex: 1, marginRight: 16 },
  toggleTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  toggleDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
    lineHeight: 18,
  },
  // Info box
  infoBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginBottom: 16,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 19.5,
  },
  // Offers
  offersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  manageLink: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
    marginBottom: 14,
  },
  offerCard: {
    padding: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginBottom: 10,
  },
  offerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  offerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: tokens.color.positive,
  },
  offerInfo: { flex: 1 },
  offerTitle: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  offerDesc: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  addOfferButton: {
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    borderStyle: "dashed",
    marginTop: 4,
  },
  addOfferText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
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
