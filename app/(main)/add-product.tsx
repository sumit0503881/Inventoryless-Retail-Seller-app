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
import { SelectionCard } from "../../src/components/SelectionCard";
import { FormInput } from "../../src/components/FormInput";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const METHODS = [
  { id: "scan", title: "Scan barcode", description: "Point your camera at the product barcode" },
  { id: "photo", title: "Upload bill photo", description: "Take a photo of the distributor invoice" },
  { id: "manual", title: "Enter manually", description: "Type product details yourself" },
];

const BRANDS = ["Samsung", "Apple", "Sony", "OnePlus", "Google", "Xiaomi", "Realme", "Vivo", "Oppo", "Other"];

export default function AddProduct() {
  const router = useRouter();
  const [method, setMethod] = useState("");
  const [brand, setBrand] = useState("");
  const [brandOpen, setBrandOpen] = useState(false);
  const [productName, setProductName] = useState("");
  const [mrp, setMrp] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [leastPrice, setLeastPrice] = useState("");
  const [stockQty, setStockQty] = useState("");
  const [returnWindow, setReturnWindow] = useState("7");
  const [cancellationAllowed, setCancellationAllowed] = useState("before_shipping");
  const [policyScope, setPolicyScope] = useState("product");

  const fadeTitle = useFadeIn(0.05);
  const fadeMethods = useFadeIn(0.1);
  const fadeForm = useFadeIn(0.18);

  const canSubmit =
    method === "manual" &&
    brand !== "" &&
    productName.length > 0 &&
    mrp.length > 0 &&
    sellingPrice.length > 0 &&
    stockQty.length > 0;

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
          <DetailTopBar title="Add Product" onBack={() => router.back()} />

          <View style={styles.content}>
            <Animated.View style={fadeTitle}>
              <Text style={styles.title}>Add a product</Text>
              <Text style={styles.subtitle}>
                Choose how you want to add a product to your catalogue
              </Text>
            </Animated.View>

            {/* Method cards */}
            <Animated.View style={[fadeMethods, { marginTop: 28 }]}>
              <Text style={styles.sectionLabel}>ADD METHOD</Text>
              {METHODS.map((m) => (
                <SelectionCard
                  key={m.id}
                  title={m.title}
                  description={m.description}
                  selected={method === m.id}
                  onPress={() => setMethod(m.id)}
                  mode="radio"
                />
              ))}
            </Animated.View>

            {/* Manual entry form */}
            {method === "manual" && (
              <Animated.View style={[fadeForm, { marginTop: 24 }]}>
                <Text style={styles.sectionLabel}>PRODUCT DETAILS</Text>

                {/* Brand select */}
                <View style={styles.selectContainer}>
                  <Text style={styles.fieldLabel}>Brand</Text>
                  <View
                    style={[
                      styles.selectInput,
                      brandOpen && styles.selectInputFocused,
                    ]}
                  >
                    <Text
                      style={[
                        styles.selectValue,
                        !brand && styles.selectPlaceholder,
                      ]}
                      onPress={() => setBrandOpen(!brandOpen)}
                    >
                      {brand || "Select brand"}
                    </Text>
                    <View style={styles.selectChevron}>
                      <View
                        style={[
                          styles.selectChevronLine,
                          { transform: [{ rotate: "45deg" }], left: 0 },
                        ]}
                      />
                      <View
                        style={[
                          styles.selectChevronLine,
                          { transform: [{ rotate: "-45deg" }], right: 0 },
                        ]}
                      />
                    </View>
                  </View>

                  {brandOpen && (
                    <View style={styles.dropdown}>
                      {BRANDS.map((b) => (
                        <Text
                          key={b}
                          onPress={() => {
                            setBrand(b);
                            setBrandOpen(false);
                          }}
                          style={[
                            styles.dropdownItem,
                            brand === b && styles.dropdownItemActive,
                          ]}
                        >
                          {b}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>

                <FormInput
                  label="Product name"
                  value={productName}
                  onChangeText={setProductName}
                  placeholder="e.g. Galaxy S24 Ultra 256GB"
                />

                <FormInput
                  label="MRP"
                  value={mrp}
                  onChangeText={(t) => setMrp(t.replace(/[^0-9]/g, ""))}
                  placeholder="Maximum retail price"
                  prefix="₹"
                  keyboardType="number-pad"
                />

                <FormInput
                  label="Your selling price"
                  value={sellingPrice}
                  onChangeText={(t) => setSellingPrice(t.replace(/[^0-9]/g, ""))}
                  placeholder="Price you want to sell at"
                  prefix="₹"
                  keyboardType="number-pad"
                  helper="This is the price buyers will see on ONDC"
                />

                <FormInput
                  label="Least Take Home Price"
                  value={leastPrice}
                  onChangeText={(t) => setLeastPrice(t.replace(/[^0-9]/g, ""))}
                  placeholder="Minimum acceptable price"
                  prefix="₹"
                  keyboardType="number-pad"
                  helper="Floor price for auto-bidding. Bids below this are auto-rejected."
                />

                <FormInput
                  label="Stock quantity"
                  value={stockQty}
                  onChangeText={(t) => setStockQty(t.replace(/[^0-9]/g, ""))}
                  placeholder="How many do you have?"
                  keyboardType="number-pad"
                />

                {/* Policies */}
                <View style={{ marginTop: 24 }}>
                  <Text style={styles.sectionLabel}>POLICIES</Text>

                  <Text style={styles.fieldLabel}>Return window</Text>
                  <View style={styles.policyPillRow}>
                    {[
                      { id: "none", label: "No returns" },
                      { id: "7", label: "7 days" },
                      { id: "15", label: "15 days" },
                      { id: "30", label: "30 days" },
                    ].map((opt) => (
                      <Pressable
                        key={opt.id}
                        onPress={() => setReturnWindow(opt.id)}
                        style={[styles.policyPill, returnWindow === opt.id && styles.policyPillActive]}
                      >
                        <Text style={[styles.policyPillText, returnWindow === opt.id && styles.policyPillTextActive]}>
                          {opt.label}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={styles.fieldLabel}>Cancellation allowed</Text>
                  <View style={styles.policyPillRow}>
                    {[
                      { id: "before_shipping", label: "Yes, before shipping" },
                      { id: "no", label: "No cancellations" },
                    ].map((opt) => (
                      <Pressable
                        key={opt.id}
                        onPress={() => setCancellationAllowed(opt.id)}
                        style={[styles.policyPill, cancellationAllowed === opt.id && styles.policyPillActive]}
                      >
                        <Text style={[styles.policyPillText, cancellationAllowed === opt.id && styles.policyPillTextActive]}>
                          {opt.label}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={styles.fieldLabel}>Apply to</Text>
                  <View style={styles.policyPillRow}>
                    {[
                      { id: "product", label: "This product only" },
                      { id: "category", label: `Entire category` },
                    ].map((opt) => (
                      <Pressable
                        key={opt.id}
                        onPress={() => setPolicyScope(opt.id)}
                        style={[styles.policyPill, policyScope === opt.id && styles.policyPillActive]}
                      >
                        <Text style={[styles.policyPillText, policyScope === opt.id && styles.policyPillTextActive]}>
                          {opt.label}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </Animated.View>
            )}

            {/* Non-manual methods info */}
            {(method === "scan" || method === "photo") && (
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  {method === "scan"
                    ? "Camera access is required for barcode scanning. This feature will use your device camera to scan product barcodes and auto-fill details."
                    : "Camera access is required for photo upload. Take a clear photo of the distributor invoice and we'll extract product details automatically."}
                </Text>
              </View>
            )}

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton
            disabled={!canSubmit && method !== "scan" && method !== "photo"}
            onPress={() => {
              if (method === "scan") {
                router.push("/(main)/excel-upload");
              } else if (method === "photo") {
                router.push("/(main)/bill-ocr");
              } else {
                router.back();
              }
            }}
          >
            {method === "scan"
              ? "Open Camera"
              : method === "photo"
                ? "Take Photo"
                : "Add to Catalogue"}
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
  title: {
    fontSize: 28,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 32,
    letterSpacing: -0.84,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
    lineHeight: 22.5,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
    textTransform: "uppercase",
  },
  fieldLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 7,
  },
  // Select
  selectContainer: { marginBottom: 20 },
  selectInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 54,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
  },
  selectInputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  selectValue: {
    flex: 1,
    fontSize: 16,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  selectPlaceholder: { color: tokens.color.textTer },
  selectChevron: {
    width: 12,
    height: 8,
    justifyContent: "center",
    position: "relative",
  },
  selectChevronLine: {
    position: "absolute",
    width: 8,
    height: 2,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
  },
  dropdown: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
    overflow: "hidden",
  },
  dropdownItem: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  dropdownItemActive: {
    backgroundColor: tokens.color.accentSoft,
    color: tokens.color.accentText,
    fontFamily: tokens.font.semiBold,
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
    marginTop: 24,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    lineHeight: 19.5,
  },
  // Policy pills
  policyPillRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  policyPill: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: tokens.radius.pill,
    borderWidth: 1, borderColor: tokens.color.border, backgroundColor: tokens.color.card,
  },
  policyPillActive: { backgroundColor: tokens.color.text, borderColor: tokens.color.text },
  policyPillText: { fontSize: 13, fontFamily: tokens.font.semiBold, color: tokens.color.textSec },
  policyPillTextActive: { color: tokens.color.textOn },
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
