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
import { BottomNav } from "../../src/components/BottomNav";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const PERIODS = ["Today", "This Week", "This Month"];

const STATS = [
  { label: "Revenue", value: "₹2,84,500" },
  { label: "Orders", value: "14" },
  { label: "Avg Order", value: "₹20,321" },
  { label: "Settled", value: "₹1,48,500" },
];

const ORDER_TYPES = [
  { label: "Buy Now", count: 8, pct: 60, color: tokens.color.accent },
  { label: "Bid Won", count: 4, pct: 30, color: tokens.color.caution },
  { label: "Stock Check", count: 2, pct: 15, color: tokens.color.positive },
];

const SELLER_METRICS = [
  { label: "Fulfillment rate", value: "96%", color: tokens.color.positive, pct: 96 },
  { label: "Response time", value: "1.4m", color: tokens.color.positive, pct: 86 },
  { label: "Cancellation rate", value: "1.2%", color: tokens.color.positive, pct: 12 },
  { label: "Price freshness", value: "84%", color: tokens.color.positive, pct: 84 },
];

export default function Analytics() {
  const router = useRouter();
  const [period, setPeriod] = useState("Today");

  const fadeTitle = useFadeIn(0);
  const fadePeriod = useFadeIn(0.06);
  const fadeStats = useFadeIn(0.12);
  const fadeOrderTypes = useFadeIn(0.18);
  const fadeRating = useFadeIn(0.24);
  const fadeScore = useFadeIn(0.3);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View style={[fadeTitle, styles.header]}>
          <Text style={styles.title}>Analytics</Text>
        </Animated.View>

        {/* Period pills */}
        <Animated.View style={[fadePeriod, styles.periodRow]}>
          {PERIODS.map((p) => {
            const active = period === p;
            return (
              <Pressable
                key={p}
                onPress={() => setPeriod(p)}
                style={[styles.periodPill, active && styles.periodPillActive]}
              >
                <Text style={[styles.periodText, active && styles.periodTextActive]}>{p}</Text>
              </Pressable>
            );
          })}
        </Animated.View>

        {/* Stats row */}
        <Animated.View style={[fadeStats, styles.statsSection]}>
          <View style={styles.statsRow}>
            {STATS.map((stat, i) => (
              <View
                key={i}
                style={[styles.statCell, i < STATS.length - 1 && styles.statCellBorder]}
              >
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Orders by type */}
        <Animated.View style={[fadeOrderTypes, styles.section]}>
          <Text style={styles.sectionLabel}>ORDERS BY TYPE</Text>
          <View style={styles.card}>
            {ORDER_TYPES.map((type, i) => (
              <View
                key={i}
                style={[styles.typeRow, i < ORDER_TYPES.length - 1 && styles.typeRowBorder]}
              >
                <View style={styles.typeHeader}>
                  <Text style={styles.typeLabel}>{type.label}</Text>
                  <Text style={styles.typeCount}>{type.count}</Text>
                </View>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${type.pct}%`, backgroundColor: type.color },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Seller Score Metrics */}
        <Animated.View style={[fadeRating, styles.section]}>
          <Text style={styles.sectionLabel}>YOUR SELLER SCORE</Text>
          <View style={styles.card}>
            {SELLER_METRICS.map((metric, i) => (
              <View
                key={i}
                style={[styles.metricRow, i < SELLER_METRICS.length - 1 && styles.metricRowBorder]}
              >
                <View style={styles.metricHeader}>
                  <Text style={styles.metricLabel}>{metric.label}</Text>
                  <Text style={[styles.metricValue, { color: metric.color }]}>{metric.value}</Text>
                </View>
                <View style={styles.barTrack}>
                  <View
                    style={[styles.barFill, { width: `${metric.pct}%`, backgroundColor: metric.color }]}
                  />
                </View>
              </View>
            ))}
            <View style={styles.scoreOverall}>
              <Text style={styles.scoreOverallLabel}>Overall: Excellent</Text>
              <Text style={styles.scoreOverallSub}>Your store is highly visible to buyers</Text>
            </View>
          </View>
        </Animated.View>

        {/* Seller Score entry */}
        <Animated.View style={[fadeScore, styles.section]}>
          <Pressable
            style={styles.scoreCard}
            onPress={() => router.push("/(main)/seller-score")}
          >
            <View style={styles.scoreCardLeft}>
              <Text style={styles.scoreCardTitle}>Your Seller Score</Text>
              <Text style={styles.scoreCardSub}>View your performance metrics</Text>
            </View>
            <View style={styles.scoreChevron}>
              <View style={[styles.scoreChevronLine, styles.scoreChevronTop]} />
              <View style={[styles.scoreChevronLine, styles.scoreChevronBot]} />
            </View>
          </Pressable>
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  // Header
  header: { paddingTop: 52, paddingHorizontal: 24, marginBottom: 12 },
  title: {
    fontSize: 18,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.36,
  },
  // Period pills
  periodRow: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 8,
    marginBottom: 24,
  },
  periodPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  periodPillActive: {
    backgroundColor: tokens.color.text,
    borderColor: tokens.color.text,
  },
  periodText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  periodTextActive: { color: tokens.color.textOn },
  // Stats
  statsSection: { paddingHorizontal: 24, marginBottom: 28 },
  statsRow: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    overflow: "hidden",
  },
  statCell: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
  },
  statCellBorder: {
    borderRightWidth: 1,
    borderRightColor: tokens.color.border,
  },
  statValue: {
    fontSize: 15,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
    marginTop: 3,
  },
  // Sections
  section: { paddingHorizontal: 24, marginBottom: 24 },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
    textTransform: "uppercase",
  },
  card: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
  },
  // Order types
  typeRow: { paddingVertical: 12 },
  typeRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  typeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  typeLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  typeCount: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  barTrack: {
    height: 6,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: tokens.radius.pill,
  },
  // Seller Score Metrics
  metricRow: { paddingVertical: 12 },
  metricRowBorder: { borderBottomWidth: 1, borderBottomColor: tokens.color.border },
  metricHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  metricLabel: { fontSize: 14, fontFamily: tokens.font.medium, color: tokens.color.text },
  metricValue: { fontSize: 16, fontFamily: tokens.font.bold, fontVariant: ["tabular-nums"] },
  scoreOverall: { paddingTop: 14, marginTop: 6, borderTopWidth: 1, borderTopColor: tokens.color.border },
  scoreOverallLabel: { fontSize: 15, fontFamily: tokens.font.semiBold, color: tokens.color.positive },
  scoreOverallSub: { fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer, marginTop: 2 },
  // Seller Score card
  scoreCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
  },
  scoreCardLeft: { flex: 1 },
  scoreCardTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  scoreCardSub: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  scoreChevron: {
    width: 10,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  scoreChevronLine: {
    width: 8,
    height: 1.5,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
    position: "absolute",
  },
  scoreChevronTop: {
    transform: [{ rotate: "45deg" }, { translateY: -2.5 }],
  },
  scoreChevronBot: {
    transform: [{ rotate: "-45deg" }, { translateY: 2.5 }],
  },
});
