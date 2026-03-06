import { useState, useEffect } from "react";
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

function SlaTimer({ minutes, seconds: secs }: { minutes: number; seconds: number }) {
  const total = minutes * 60 + secs;
  const [time, setTime] = useState(total);

  useEffect(() => {
    const i = setInterval(() => setTime((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 600;
  const pct = (time / total) * 100;

  return (
    <View>
      <View style={timerStyles.row}>
        <Text style={timerStyles.label}>Time to respond</Text>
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
              backgroundColor: urgent ? tokens.color.negative : tokens.color.positive,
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

export default function StockCheck() {
  const router = useRouter();
  const [responded, setResponded] = useState(false);

  const fadeTimer = useFadeIn(0.05);
  const fadeBadge = useFadeIn(0.08);
  const fadeProduct = useFadeIn(0.12);
  const fadeDeposit = useFadeIn(0.18);
  const fadeInfo = useFadeIn(0.24);

  const handleYes = () => {
    setResponded(true);
    setTimeout(() => {
      router.push("/(main)/stock-confirmed");
    }, 600);
  };

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Stock Check" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Timer */}
          <Animated.View style={[fadeTimer, { marginBottom: 24 }]}>
            <SlaTimer minutes={45} seconds={0} />
          </Animated.View>

          {/* Badge + ID */}
          <Animated.View style={[fadeBadge, styles.badgeRow]}>
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>STOCK CHECK</Text>
            </View>
            <Text style={styles.orderId}>REQ-7301</Text>
          </Animated.View>

          {/* Product card */}
          <Animated.View style={[fadeProduct, styles.card]}>
            <Text style={styles.cardSectionLabel}>BUYER IS LOOKING FOR</Text>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  Samsung Galaxy S24 Ultra
                </Text>
                <Text style={styles.productVariant}>
                  256GB · Titanium Black
                </Text>
              </View>
            </View>
            <View style={styles.cardDivider} />
            <View style={styles.specsRow}>
              {[
                { label: "MRP", value: "\u20B91,34,999" },
                { label: "Qty", value: "1" },
                { label: "Distance", value: "2.3 km" },
              ].map((item, i) => (
                <View
                  key={i}
                  style={[styles.specCell, i < 2 && styles.specCellBorder]}
                >
                  <Text style={styles.specLabel}>{item.label}</Text>
                  <Text style={styles.specValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Deposit info */}
          <Animated.View style={[fadeDeposit, styles.depositCard]}>
            <Text style={styles.cardSectionLabel}>EARNEST DEPOSIT</Text>
            <View style={styles.depositRow}>
              <Text style={styles.depositLabel}>Buyer deposit</Text>
              <Text style={styles.depositValue}>{"\u20B9"}5,000</Text>
            </View>
            <Text style={styles.depositHelper}>
              The buyer has paid an earnest deposit which will be adjusted
              against the final order. This confirms serious buying intent.
            </Text>
          </Animated.View>

          {/* Info */}
          <Animated.View style={[fadeInfo, styles.infoBox]}>
            <Text style={styles.infoText}>
              Confirming stock means the buyer will visit your store or place an
              order. Only confirm if this exact product is available right now.
            </Text>
          </Animated.View>

          {/* Success state */}
          {responded && (
            <View style={styles.successCard}>
              <Text style={styles.successText}>
                Stock confirmed. Redirecting to price entry...
              </Text>
            </View>
          )}

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      {/* CTA */}
      {!responded && (
        <View style={styles.ctaContainer}>
          <View style={styles.ctaRow}>
            <Pressable
              onPress={() => router.back()}
              style={styles.noButton}
            >
              <Text style={styles.noButtonText}>Not Available</Text>
            </Pressable>
            <View style={styles.ctaFlex}>
              <PrimaryButton onPress={handleYes}>
                Yes, In Stock
              </PrimaryButton>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },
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
    backgroundColor: tokens.color.positiveSoft,
  },
  typeBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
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
  // Deposit
  depositCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
  depositRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  depositLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  depositValue: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
    letterSpacing: -0.36,
  },
  depositHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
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
    marginBottom: 16,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 19.5,
  },
  // Success
  successCard: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: `${tokens.color.positive}18`,
  },
  successText: {
    fontSize: 14,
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
  noButton: {
    height: 60,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  noButtonText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  ctaFlex: { flex: 1 },
});
