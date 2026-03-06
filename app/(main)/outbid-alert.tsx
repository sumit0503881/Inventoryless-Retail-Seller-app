import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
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
import { useFadeIn } from "../../src/hooks/useFadeIn";

function BidTimer({ minutes, seconds: secs }: { minutes: number; seconds: number }) {
  const total = minutes * 60 + secs;
  const [time, setTime] = useState(total);

  useEffect(() => {
    const i = setInterval(() => setTime((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 120;
  const pct = (time / total) * 100;

  return (
    <View>
      <View style={timerStyles.row}>
        <Text style={timerStyles.label}>Time remaining</Text>
        <Text
          style={[
            timerStyles.time,
            { color: urgent ? tokens.color.negative : tokens.color.text },
          ]}
        >
          {m}:{s.toString().padStart(2, "0")}
        </Text>
      </View>
      <View style={timerStyles.track}>
        <View
          style={[
            timerStyles.fill,
            {
              width: `${pct}%`,
              backgroundColor: urgent ? tokens.color.negative : tokens.color.caution,
            },
          ]}
        />
      </View>
    </View>
  );
}

const timerStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  time: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    fontVariant: ["tabular-nums"],
    letterSpacing: -0.44,
  },
  track: {
    height: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: tokens.radius.pill,
  },
});

const OFFER_OPTIONS = [
  { id: "cover", label: "Free back cover", value: "\u20B9499" },
  { id: "guard", label: "Free screen guard", value: "\u20B9299" },
  { id: "earphones", label: "Free wired earphones", value: "\u20B9199" },
];

export default function OutbidAlert() {
  const router = useRouter();
  const [newPrice, setNewPrice] = useState("");
  const [priceFocused, setPriceFocused] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState("");

  const fadeTimer = useFadeIn(0.05);
  const fadeAlert = useFadeIn(0.08);
  const fadeComparison = useFadeIn(0.14);
  const fadeInput = useFadeIn(0.2);
  const fadeOffer = useFadeIn(0.26);

  const numPrice = parseInt(newPrice.replace(/,/g, "")) || 0;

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
          <DetailTopBar title="Outbid Alert" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Timer */}
            <Animated.View style={[fadeTimer, { marginBottom: 24 }]}>
              <BidTimer minutes={3} seconds={15} />
            </Animated.View>

            {/* Alert banner */}
            <Animated.View style={[fadeAlert, styles.alertBanner]}>
              <Text style={styles.alertText}>
                You've been outbid on this product. Place a new bid or add an
                offer to improve your chances.
              </Text>
            </Animated.View>

            {/* Product */}
            <Animated.View style={[fadeComparison, styles.card]}>
              <View style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>iPhone 15 Pro Max</Text>
                  <Text style={styles.productVariant}>
                    256GB · Natural Titanium
                  </Text>
                </View>
              </View>

              <View style={styles.cardDivider} />

              {/* Comparison */}
              <Text style={styles.cardSectionLabel}>BID COMPARISON</Text>
              <View style={styles.comparisonRow}>
                <View style={styles.comparisonCell}>
                  <Text style={styles.comparisonLabel}>Your bid</Text>
                  <Text style={styles.comparisonYours}>{"\u20B9"}1,49,999</Text>
                </View>
                <View style={styles.comparisonDivider} />
                <View style={styles.comparisonCell}>
                  <Text style={styles.comparisonLabel}>New lowest</Text>
                  <Text style={styles.comparisonLowest}>{"\u20B9"}1,47,500</Text>
                </View>
              </View>

              <View style={styles.diffPill}>
                <Text style={styles.diffText}>
                  You're {"\u20B9"}2,499 higher than the best bid
                </Text>
              </View>
            </Animated.View>

            {/* New bid input */}
            <Animated.View style={[fadeInput, { marginTop: 8 }]}>
              <Text style={styles.sectionLabel}>REVISE YOUR BID</Text>
              <View
                style={[
                  styles.bidInput,
                  priceFocused && styles.bidInputFocused,
                ]}
              >
                <Text style={styles.bidPrefix}>{"\u20B9"}</Text>
                <TextInput
                  style={styles.bidTextInput}
                  value={newPrice}
                  onChangeText={(text) =>
                    setNewPrice(text.replace(/[^0-9,]/g, ""))
                  }
                  onFocus={() => setPriceFocused(true)}
                  onBlur={() => setPriceFocused(false)}
                  placeholder="Enter new price"
                  placeholderTextColor={tokens.color.textTer}
                  keyboardType="number-pad"
                />
              </View>

              {/* Quick bid buttons */}
              <View style={styles.quickBidRow}>
                {[
                  { label: "Match best", value: "147500" },
                  { label: "-\u20B9500", value: "147000" },
                  { label: "-\u20B91,000", value: "146500" },
                ].map((qb) => (
                  <Pressable
                    key={qb.label}
                    onPress={() => setNewPrice(qb.value)}
                    style={[
                      styles.quickBidPill,
                      newPrice === qb.value && styles.quickBidPillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.quickBidText,
                        newPrice === qb.value && styles.quickBidTextActive,
                      ]}
                    >
                      {qb.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Animated.View>

            {/* Offer counter-weapon */}
            <Animated.View style={[fadeOffer, { marginTop: 24 }]}>
              <Text style={styles.sectionLabel}>ADD AN OFFER</Text>
              <Text style={styles.offerHelper}>
                Attach a freebie to make your bid more attractive without
                lowering your price
              </Text>
              {OFFER_OPTIONS.map((opt) => {
                const isSelected = selectedOffer === opt.id;
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() =>
                      setSelectedOffer(isSelected ? "" : opt.id)
                    }
                    style={[
                      styles.offerCard,
                      isSelected && styles.offerCardSelected,
                    ]}
                  >
                    <View style={styles.offerRow}>
                      <View style={styles.offerTextWrap}>
                        <Text style={styles.offerTitle}>{opt.label}</Text>
                        <Text style={styles.offerValue}>Worth {opt.value}</Text>
                      </View>
                      <View
                        style={[
                          styles.checkbox,
                          isSelected
                            ? styles.checkboxChecked
                            : styles.checkboxDefault,
                        ]}
                      >
                        {isSelected && (
                          <View style={styles.checkInner}>
                            <View style={styles.checkInnerShort} />
                            <View style={styles.checkInnerLong} />
                          </View>
                        )}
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
            <Pressable
              onPress={() => router.back()}
              style={styles.skipButton}
            >
              <Text style={styles.skipButtonText}>Skip</Text>
            </Pressable>
            <View style={styles.ctaFlex}>
              <PrimaryButton
                disabled={numPrice <= 0 && selectedOffer === ""}
                onPress={() => router.push("/(main)/bid-placed")}
              >
                Update Bid
              </PrimaryButton>
            </View>
          </View>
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
  // Alert
  alertBanner: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginBottom: 20,
  },
  alertText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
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
  cardDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 14,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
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
  // Comparison
  comparisonRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  comparisonCell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  comparisonDivider: {
    width: 1,
    height: 40,
    backgroundColor: tokens.color.border,
  },
  comparisonLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 4,
  },
  comparisonYours: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.negative,
    letterSpacing: -0.36,
  },
  comparisonLowest: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
    letterSpacing: -0.36,
  },
  diffPill: {
    marginTop: 12,
    padding: 10,
    paddingHorizontal: 14,
    backgroundColor: tokens.color.negativeSoft,
    borderRadius: tokens.radius.md,
    alignItems: "center",
  },
  diffText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.negative,
  },
  // Bid input
  bidInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 64,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.card,
  },
  bidInputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  bidPrefix: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    marginRight: 4,
  },
  bidTextInput: {
    flex: 1,
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
    padding: 0,
  },
  // Quick bids
  quickBidRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  quickBidPill: {
    flex: 1,
    height: 40,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
    alignItems: "center",
    justifyContent: "center",
  },
  quickBidPillActive: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  quickBidText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  quickBidTextActive: {
    color: tokens.color.accent,
  },
  // Offer
  offerHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    lineHeight: 18,
    marginBottom: 12,
    marginTop: -6,
  },
  offerCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.card,
    marginBottom: 10,
  },
  offerCardSelected: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  offerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  offerTextWrap: { flex: 1, marginRight: 14 },
  offerTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  offerValue: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // Checkbox
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkboxDefault: {
    borderWidth: 2,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  checkboxChecked: {
    backgroundColor: tokens.color.accent,
  },
  checkInner: {
    width: 12,
    height: 10,
    position: "relative",
  },
  checkInnerShort: {
    position: "absolute",
    bottom: 2,
    left: 0,
    width: 5,
    height: 2,
    backgroundColor: "#FFF",
    borderRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  checkInnerLong: {
    position: "absolute",
    bottom: 3,
    left: 3,
    width: 10,
    height: 2,
    backgroundColor: "#FFF",
    borderRadius: 1,
    transform: [{ rotate: "-45deg" }],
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
  skipButton: {
    height: 60,
    paddingHorizontal: 24,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  skipButtonText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  ctaFlex: { flex: 1 },
});
