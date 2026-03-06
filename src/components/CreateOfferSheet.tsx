import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import Animated from "react-native-reanimated";
import { tokens } from "../tokens";
import { useBottomSheet } from "../hooks/useBottomSheet";

const { height: SCREEN_H } = Dimensions.get("window");

/* ═══════════════════════════════════════════════════════
   STEP INDICATOR
   ═══════════════════════════════════════════════════════ */
function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <View style={siStyles.row}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={[
            siStyles.bar,
            { backgroundColor: i <= current ? tokens.color.accent : tokens.color.border },
          ]}
        />
      ))}
    </View>
  );
}

const siStyles = StyleSheet.create({
  row: { flexDirection: "row", gap: 6, marginBottom: 18 },
  bar: { flex: 1, height: 3, borderRadius: 2 },
});

/* ═══════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════ */
const OFFER_TYPES = [
  { id: "free_item", icon: "+", title: "Free item with purchase", desc: "e.g., Free cover with every phone" },
  { id: "category_discount", icon: "%", title: "Discount on category", desc: "e.g., 10% off all headphones" },
  { id: "product_discount", icon: "₹", title: "Discount on product", desc: "e.g., ₹2,000 off Galaxy S24" },
] as const;

const CATEGORIES = [
  { id: "phones", abbr: "PH", name: "Mobile Phones" },
  { id: "headphones", abbr: "HP", name: "Headphones" },
  { id: "tablets", abbr: "TB", name: "Tablets" },
  { id: "accessories", abbr: "AC", name: "Accessories" },
];

const FREE_ITEMS = [
  { id: "cover", abbr: "BC", name: "Back Cover", worth: "₹499" },
  { id: "guard", abbr: "SG", name: "Screen Guard", worth: "₹299" },
  { id: "earphones", abbr: "EP", name: "Earphones", worth: "₹799" },
];

const DURATIONS = ["3 days", "7 days", "14 days", "30 days"];

type OfferType = (typeof OFFER_TYPES)[number]["id"];

interface Props {
  visible: boolean;
  onComplete: (offer: { type: string; summary: string; duration: string }) => void;
  onClose: () => void;
}

export function CreateOfferSheet({ visible, onComplete, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [offerType, setOfferType] = useState<OfferType>("free_item");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [freeItem, setFreeItem] = useState(FREE_ITEMS[0]);
  const [discountMode, setDiscountMode] = useState<"percent" | "flat">("percent");
  const [discountValue, setDiscountValue] = useState("10");
  const [duration, setDuration] = useState("7 days");
  const { sheetStyle, backdropStyle, animateDismiss } = useBottomSheet(visible);

  const dismiss = () => {
    animateDismiss(() => {
      setStep(0);
      onClose();
    });
  };

  const getPreviewText = (): string => {
    if (offerType === "free_item") {
      return `Free ${freeItem.name} (worth ${freeItem.worth}) with every ${category.name}`;
    }
    if (offerType === "category_discount") {
      const val = discountMode === "percent" ? `${discountValue}%` : `₹${discountValue}`;
      return `${val} off all ${category.name}`;
    }
    const val = discountMode === "percent" ? `${discountValue}%` : `₹${discountValue}`;
    return `${val} off selected products`;
  };

  const handleComplete = () => {
    animateDismiss(() => {
      const typeName = OFFER_TYPES.find((t) => t.id === offerType)?.title ?? "";
      onComplete({ type: typeName, summary: getPreviewText(), duration });
      setStep(0);
    });
  };

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={dismiss} />
        </Animated.View>

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Handle */}
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>

          <ScrollView bounces={false} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <StepIndicator current={step} total={3} />

            {/* ═══ STEP 1: Offer Type ═══ */}
            {step === 0 && (
              <>
                <Text style={styles.stepTitle}>Create an offer</Text>
                <Text style={styles.stepSubtitle}>Choose the type of promotion</Text>

                {OFFER_TYPES.map((type) => {
                  const active = offerType === type.id;
                  return (
                    <Pressable
                      key={type.id}
                      style={[styles.radioCard, active && styles.radioCardActive]}
                      onPress={() => setOfferType(type.id)}
                    >
                      <Text style={styles.radioIcon}>{type.icon}</Text>
                      <View style={styles.radioContent}>
                        <Text style={styles.radioTitle}>{type.title}</Text>
                        <Text style={styles.radioDesc}>{type.desc}</Text>
                      </View>
                      <View style={[styles.radioCircle, active && styles.radioCircleActive]} />
                    </Pressable>
                  );
                })}

                <Pressable style={styles.nextButton} onPress={() => setStep(1)}>
                  <Text style={styles.nextButtonText}>Next</Text>
                </Pressable>
              </>
            )}

            {/* ═══ STEP 2: Scope/Details ═══ */}
            {step === 1 && (
              <>
                <Text style={styles.stepTitle}>
                  {offerType === "free_item" ? "Free item with purchase" : offerType === "category_discount" ? "Category discount" : "Product discount"}
                </Text>
                <Text style={styles.stepSubtitle}>
                  {offerType === "free_item" ? "Choose the main category and the free item" : "Set the category and discount amount"}
                </Text>

                {/* Category selector */}
                <Text style={styles.fieldLabel}>
                  {offerType === "free_item" ? "BUY FROM CATEGORY" : "CATEGORY"}
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectorRow}>
                  {CATEGORIES.map((cat) => {
                    const active = category.id === cat.id;
                    return (
                      <Pressable
                        key={cat.id}
                        style={[styles.selectorPill, active && styles.selectorPillActive]}
                        onPress={() => setCategory(cat)}
                      >
                        <Text style={[styles.selectorAbbr, active && styles.selectorAbbrActive]}>{cat.abbr}</Text>
                        <Text style={[styles.selectorName, active && styles.selectorNameActive]}>{cat.name}</Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                {/* Free item selector (only for free_item type) */}
                {offerType === "free_item" && (
                  <>
                    <Text style={styles.fieldLabel}>GET FREE</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectorRow}>
                      {FREE_ITEMS.map((item) => {
                        const active = freeItem.id === item.id;
                        return (
                          <Pressable
                            key={item.id}
                            style={[styles.selectorPill, active && styles.selectorPillActive]}
                            onPress={() => setFreeItem(item)}
                          >
                            <Text style={[styles.selectorAbbr, active && styles.selectorAbbrActive]}>{item.abbr}</Text>
                            <View>
                              <Text style={[styles.selectorName, active && styles.selectorNameActive]}>{item.name}</Text>
                              <Text style={styles.selectorWorth}>worth {item.worth}</Text>
                            </View>
                          </Pressable>
                        );
                      })}
                    </ScrollView>
                  </>
                )}

                {/* Discount input (for discount types) */}
                {offerType !== "free_item" && (
                  <>
                    <Text style={styles.fieldLabel}>DISCOUNT</Text>
                    <View style={styles.discountToggleRow}>
                      <Pressable
                        style={[styles.discountToggle, discountMode === "percent" && styles.discountToggleActive]}
                        onPress={() => setDiscountMode("percent")}
                      >
                        <Text style={[styles.discountToggleText, discountMode === "percent" && styles.discountToggleTextActive]}>% off</Text>
                      </Pressable>
                      <Pressable
                        style={[styles.discountToggle, discountMode === "flat" && styles.discountToggleActive]}
                        onPress={() => setDiscountMode("flat")}
                      >
                        <Text style={[styles.discountToggleText, discountMode === "flat" && styles.discountToggleTextActive]}>₹ off</Text>
                      </Pressable>
                    </View>
                    <View style={styles.discountInput}>
                      <View style={styles.discountPrefix}>
                        <Text style={styles.discountPrefixText}>{discountMode === "percent" ? "%" : "₹"}</Text>
                      </View>
                      <TextInput
                        style={styles.discountField}
                        value={discountValue}
                        onChangeText={(t) => setDiscountValue(t.replace(/[^0-9]/g, ""))}
                        keyboardType="number-pad"
                        placeholder="0"
                        placeholderTextColor={tokens.color.textTer}
                      />
                    </View>
                  </>
                )}

                {/* Preview */}
                <View style={styles.previewBox}>
                  <Text style={styles.previewLabel}>Buyer will see</Text>
                  <Text style={styles.previewText}>"{getPreviewText()}"</Text>
                </View>

                {/* Nav buttons */}
                <View style={styles.navRow}>
                  <Pressable style={styles.backButton} onPress={() => setStep(0)}>
                    <Text style={styles.backArrow}>←</Text>
                  </Pressable>
                  <Pressable style={styles.nextButtonFlex} onPress={() => setStep(2)}>
                    <Text style={styles.nextButtonText}>Next</Text>
                  </Pressable>
                </View>
              </>
            )}

            {/* ═══ STEP 3: Duration ═══ */}
            {step === 2 && (
              <>
                <Text style={styles.stepTitle}>Set duration</Text>
                <Text style={styles.stepSubtitle}>When should this offer run?</Text>

                {/* Start immediately */}
                <View style={styles.startRow}>
                  <View>
                    <Text style={styles.startTitle}>Start immediately</Text>
                    <Text style={styles.startDesc}>Offer goes live right now</Text>
                  </View>
                  <View style={styles.toggleOn}>
                    <View style={styles.toggleThumb} />
                  </View>
                </View>

                {/* Duration pills */}
                <Text style={styles.fieldLabel}>RUN FOR</Text>
                <View style={styles.durationRow}>
                  {DURATIONS.map((d) => {
                    const active = duration === d;
                    return (
                      <Pressable
                        key={d}
                        style={[styles.durationPill, active && styles.durationPillActive]}
                        onPress={() => setDuration(d)}
                      >
                        <Text style={[styles.durationText, active && styles.durationTextActive]}>{d}</Text>
                      </Pressable>
                    );
                  })}
                </View>

                {/* End date preview */}
                <View style={styles.endDateRow}>
                  <Text style={styles.endDateLabel}>Ends on</Text>
                  <Text style={styles.endDateValue}>
                    {(() => {
                      const days = parseInt(duration) || 7;
                      const end = new Date();
                      end.setDate(end.getDate() + days);
                      return end.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
                    })()}
                  </Text>
                </View>

                {/* Final summary */}
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Offer summary</Text>
                  <Text style={styles.summaryText}>{getPreviewText()}</Text>
                  <Text style={styles.summaryMeta}>
                    Starts now · Ends in {duration} · All items in catalogue
                  </Text>
                </View>

                {/* CTA */}
                <View style={styles.navRow}>
                  <Pressable style={styles.backButton} onPress={() => setStep(1)}>
                    <Text style={styles.backArrow}>←</Text>
                  </Pressable>
                  <Pressable style={styles.startOfferButton} onPress={handleComplete}>
                    <Text style={styles.startOfferText}>Start Offer</Text>
                  </Pressable>
                </View>
              </>
            )}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "flex-end" },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: SCREEN_H * 0.85,
  },
  handleRow: { alignItems: "center", marginBottom: 14 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: tokens.color.border },

  // Step title
  stepTitle: {
    fontSize: 18,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginBottom: 18,
  },

  // Radio cards (Step 1)
  radioCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    paddingHorizontal: 16,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    marginBottom: 10,
  },
  radioCardActive: {
    borderColor: tokens.color.accent,
    borderWidth: 2,
    backgroundColor: "rgba(238,241,255,0.4)",
  },
  radioIcon: { fontSize: 24 },
  radioContent: { flex: 1 },
  radioTitle: { fontSize: 14, fontFamily: tokens.font.bold, color: tokens.color.text },
  radioDesc: { fontSize: 12, fontFamily: tokens.font.regular, color: tokens.color.textSec, marginTop: 1 },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: tokens.color.border,
  },
  radioCircleActive: {
    borderWidth: 6,
    borderColor: tokens.color.accent,
  },

  // Next button
  nextButton: {
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  nextButtonText: { fontSize: 15, fontFamily: tokens.font.bold, color: tokens.color.textOn },

  // Field label
  fieldLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.44,
    marginBottom: 8,
    marginTop: 16,
  },

  // Selector row (categories, free items)
  selectorRow: { marginBottom: 8 },
  selectorPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginRight: 8,
  },
  selectorPillActive: {
    borderColor: tokens.color.accent,
    backgroundColor: "rgba(238,241,255,0.4)",
  },
  selectorAbbr: { fontSize: 14, fontFamily: tokens.font.bold, color: tokens.color.textSec },
  selectorAbbrActive: { color: tokens.color.accentText },
  selectorName: { fontSize: 14, fontFamily: tokens.font.bold, color: tokens.color.text },
  selectorNameActive: { color: tokens.color.text },
  selectorWorth: { fontSize: 11, fontFamily: tokens.font.regular, color: tokens.color.textSec },

  // Discount toggle + input
  discountToggleRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  discountToggle: {
    flex: 1,
    height: 46,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  discountToggleActive: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  discountToggleText: { fontSize: 14, fontFamily: tokens.font.medium, color: tokens.color.textSec },
  discountToggleTextActive: { fontFamily: tokens.font.bold, color: tokens.color.textOn },
  discountInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.accent,
    overflow: "hidden",
    marginBottom: 16,
  },
  discountPrefix: {
    paddingHorizontal: 14,
    height: "100%",
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: tokens.color.border,
    backgroundColor: tokens.color.bgAlt,
  },
  discountPrefixText: { fontSize: 16, fontFamily: tokens.font.semiBold, color: tokens.color.textSec },
  discountField: {
    flex: 1,
    paddingHorizontal: 14,
    fontSize: 24,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    padding: 0,
  },

  // Preview box
  previewBox: {
    backgroundColor: tokens.color.offerSoft,
    borderRadius: tokens.radius.md,
    padding: 12,
    paddingHorizontal: 14,
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.offer,
    marginBottom: 18,
    marginTop: 8,
  },
  previewLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.offer,
    marginBottom: 4,
  },
  previewText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },

  // Nav row
  navRow: { flexDirection: "row", gap: 10, marginTop: 4 },
  backButton: {
    width: 52,
    height: 52,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  backArrow: { fontSize: 18, color: tokens.color.textSec },
  nextButtonFlex: {
    flex: 1,
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
  },

  // Step 3: Duration
  startRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.borderLight,
    marginBottom: 16,
  },
  startTitle: { fontSize: 14, fontFamily: tokens.font.semiBold, color: tokens.color.text },
  startDesc: { fontSize: 12, fontFamily: tokens.font.regular, color: tokens.color.textSec },
  toggleOn: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: tokens.color.positive,
    justifyContent: "center",
    paddingHorizontal: 2,
    alignItems: "flex-end",
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: tokens.color.textOn,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  durationRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  durationPill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: tokens.radius.pill,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
  },
  durationPillActive: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  durationText: { fontSize: 14, fontFamily: tokens.font.medium, color: tokens.color.textSec },
  durationTextActive: { fontFamily: tokens.font.bold, color: tokens.color.textOn },
  endDateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: tokens.color.borderLight,
    marginBottom: 18,
  },
  endDateLabel: { fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textSec },
  endDateValue: { fontSize: 13, fontFamily: tokens.font.bold, color: tokens.color.text },

  // Summary box
  summaryBox: {
    backgroundColor: tokens.color.offerSoft,
    borderRadius: tokens.radius.md,
    padding: 14,
    paddingHorizontal: 16,
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.offer,
    marginBottom: 18,
  },
  summaryLabel: { fontSize: 11, fontFamily: tokens.font.bold, color: tokens.color.offer, marginBottom: 6 },
  summaryText: { fontSize: 15, fontFamily: tokens.font.bold, color: tokens.color.text, lineHeight: 21 },
  summaryMeta: { fontSize: 12, fontFamily: tokens.font.regular, color: tokens.color.textSec, marginTop: 4 },

  // Start Offer button
  startOfferButton: {
    flex: 1,
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.positive,
    alignItems: "center",
    justifyContent: "center",
  },
  startOfferText: { fontSize: 16, fontFamily: tokens.font.bold, color: tokens.color.textOn },
});
