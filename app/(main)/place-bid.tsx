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

// Timer with progress bar
function BidTimer({ minutes, seconds: secs }: { minutes: number; seconds: number }) {
  const total = minutes * 60 + secs;
  const [time, setTime] = useState(total);

  useEffect(() => {
    const i = setInterval(() => setTime((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 180;
  const pct = (time / total) * 100;

  return (
    <View>
      <View style={timerStyles.row}>
        <Text style={timerStyles.label}>Time to bid</Text>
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

function formatINR(n: number): string {
  if (!n || n <= 0) return "₹0";
  return "₹" + n.toLocaleString("en-IN");
}

export default function PlaceBid() {
  const router = useRouter();
  const [price, setPrice] = useState("");
  const [priceFocused, setPriceFocused] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState("");

  const fadeTimer = useFadeIn(0.05);
  const fadeBadge = useFadeIn(0.08);
  const fadeProduct = useFadeIn(0.12);
  const fadeBids = useFadeIn(0.16);
  const fadeInput = useFadeIn(0.22);
  const fadeNotice = useFadeIn(0.3);

  const numPrice = parseInt(price.replace(/,/g, "")) || 0;
  const bestBid = 151999;
  const isCompetitive = numPrice > 0 && numPrice <= bestBid;
  const platformFee = Math.round(numPrice * 0.02);
  const logistics = 150;
  const earnings = numPrice - platformFee - logistics;

  const bidStats = [
    { label: "Buyer's ask", value: "₹1,48,000" },
    { label: "Best bid", value: "₹1,51,999" },
    { label: "Sellers", value: "4" },
  ];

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
          <DetailTopBar title="Place Bid" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Timer */}
            <Animated.View style={[fadeTimer, styles.timerSection]}>
              <BidTimer minutes={5} seconds={20} />
            </Animated.View>

            {/* Badge */}
            <Animated.View style={[fadeBadge, styles.badgeRow]}>
              <View style={styles.typeBadge}>
                <Text style={styles.typeBadgeText}>BID REQUEST</Text>
              </View>
            </Animated.View>

            {/* Product card */}
            <Animated.View style={[fadeProduct, styles.card]}>
              <View style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>iPhone 15 Pro Max</Text>
                  <Text style={styles.productVariant}>
                    256GB · Natural Titanium
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Current bids */}
            <Animated.View style={[fadeBids, styles.card]}>
              <Text style={styles.cardSectionLabel}>CURRENT BIDS</Text>
              <View style={styles.statsRow}>
                {bidStats.map((s, i) => (
                  <View
                    key={i}
                    style={[
                      styles.statCell,
                      i < bidStats.length - 1 && styles.statCellBorder,
                    ]}
                  >
                    <Text style={styles.statLabel}>{s.label}</Text>
                    <Text style={styles.statValue}>{s.value}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            {/* Your bid input */}
            <Animated.View style={[fadeInput, styles.bidSection]}>
              <Text style={styles.cardSectionLabel}>YOUR BID</Text>

              <View
                style={[
                  styles.bidInput,
                  priceFocused && styles.bidInputFocused,
                ]}
              >
                <Text style={styles.bidPrefix}>₹</Text>
                <TextInput
                  style={styles.bidTextInput}
                  value={price}
                  onChangeText={(text) =>
                    setPrice(text.replace(/[^0-9,]/g, ""))
                  }
                  onFocus={() => setPriceFocused(true)}
                  onBlur={() => setPriceFocused(false)}
                  placeholder="Enter your price"
                  placeholderTextColor={tokens.color.textTer}
                  keyboardType="number-pad"
                />
              </View>

              {/* Quick bid buttons */}
              <View style={styles.quickBidRow}>
                {[
                  { label: "Match best", value: "151999" },
                  { label: "-\u20B9500", value: "151499" },
                  { label: "-\u20B91,000", value: "150999" },
                ].map((qb) => (
                  <Pressable
                    key={qb.label}
                    onPress={() => setPrice(qb.value)}
                    style={[
                      styles.quickBidPill,
                      price === qb.value && styles.quickBidPillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.quickBidText,
                        price === qb.value && styles.quickBidTextActive,
                      ]}
                    >
                      {qb.label}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Price feedback */}
              {numPrice > 0 && (
                <Text
                  style={[
                    styles.feedback,
                    {
                      color: isCompetitive
                        ? tokens.color.positive
                        : tokens.color.caution,
                    },
                  ]}
                >
                  {isCompetitive
                    ? "Your price is competitive -- you'll likely win this bid"
                    : "Your price is higher than the current best bid"}
                </Text>
              )}
            </Animated.View>

            {/* Live earnings preview */}
            {numPrice > 0 && (
              <View style={styles.earningsCard}>
                <Text style={styles.cardSectionLabel}>YOUR EARNINGS</Text>
                {[
                  { label: "Your bid", value: formatINR(numPrice), negative: false },
                  {
                    label: "Platform fee (2%)",
                    value: `- ${formatINR(platformFee)}`,
                    negative: true,
                  },
                  { label: "Logistics", value: "- ₹150", negative: true },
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
                    {formatINR(earnings > 0 ? earnings : 0)}
                  </Text>
                </View>
              </View>
            )}

            {/* Offer attach */}
            <View style={styles.offerSection}>
              <Text style={styles.cardSectionLabel}>ATTACH AN OFFER</Text>
              <Text style={styles.offerDesc}>
                Make your bid more attractive by including an offer
              </Text>
              <View style={styles.offerOptions}>
                {[
                  { id: "guard", label: "Free screen guard" },
                  { id: "cover", label: "Free back cover" },
                  { id: "earphones", label: "Free earphones" },
                ].map((offer) => {
                  const selected = selectedOffer === offer.id;
                  return (
                    <Pressable
                      key={offer.id}
                      onPress={() =>
                        setSelectedOffer(selected ? "" : offer.id)
                      }
                      style={[
                        styles.offerPill,
                        selected && styles.offerPillActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.offerPillText,
                          selected && styles.offerPillTextActive,
                        ]}
                      >
                        {offer.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              {selectedOffer !== "" && (
                <View style={styles.offerAttached}>
                  <Text style={styles.offerAttachedText}>
                    Offer will be shown to the buyer alongside your bid
                  </Text>
                </View>
              )}
            </View>

            {/* Info notice */}
            <Animated.View style={[fadeNotice, styles.infoBox]}>
              <Text style={styles.infoBoxText}>
                The buyer sees the lowest bid, not your name. If you win, the
                order is confirmed and you must fulfil it.
              </Text>
            </Animated.View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* Sticky CTA */}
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
                disabled={numPrice <= 0}
                onPress={() => router.push("/(main)/bid-placed")}
              >
                Place Bid
              </PrimaryButton>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.bg,
  },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },
  timerSection: { marginBottom: 24 },
  // Badge
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.cautionSoft,
  },
  typeBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
    letterSpacing: 0.44,
  },
  orderId: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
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
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    lineHeight: 22,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
  },
  // Stats
  statsRow: { flexDirection: "row" },
  statCell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 4,
  },
  statCellBorder: {
    borderRightWidth: 1,
    borderRightColor: tokens.color.border,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 3,
  },
  statValue: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  // Bid input
  bidSection: { marginBottom: 16 },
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
  quickBidRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
    marginBottom: 4,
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
  feedback: {
    marginTop: 10,
    fontSize: 13,
    fontFamily: tokens.font.medium,
  },
  // Earnings
  earningsCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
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
  // Info
  infoBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.accentSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.accent,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginBottom: 16,
  },
  infoBoxText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    lineHeight: 19.5,
  },
  // Offer
  offerSection: {
    marginBottom: 16,
  },
  offerDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 12,
  },
  offerOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  offerPill: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: tokens.radius.pill,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  offerPillActive: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  offerPillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  offerPillTextActive: {
    color: tokens.color.accent,
  },
  offerAttached: {
    marginTop: 10,
    padding: 12,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.sm,
  },
  offerAttachedText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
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
