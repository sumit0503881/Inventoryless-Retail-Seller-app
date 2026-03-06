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

interface DepositTransaction {
  id: string;
  order: string;
  product: string;
  amount: string;
  status: "held" | "refunded" | "forfeited";
  date: string;
}

const TRANSACTIONS: DepositTransaction[] = [
  {
    id: "DEP-301",
    order: "ORD-4821",
    product: "Galaxy S24 Ultra 256GB",
    amount: "₹12,999",
    status: "held",
    date: "14 Feb 2025",
  },
  {
    id: "DEP-298",
    order: "ORD-4815",
    product: "iPhone 15 Pro Max 256GB",
    amount: "₹15,990",
    status: "refunded",
    date: "12 Feb 2025",
  },
  {
    id: "DEP-295",
    order: "ORD-4802",
    product: "Sony WH-1000XM5",
    amount: "₹2,899",
    status: "forfeited",
    date: "10 Feb 2025",
  },
];

const STATUS_CONFIG = {
  held: {
    bg: tokens.color.cautionSoft,
    color: tokens.color.caution,
    label: "Held",
  },
  refunded: {
    bg: tokens.color.positiveSoft,
    color: tokens.color.positive,
    label: "Refunded",
  },
  forfeited: {
    bg: tokens.color.negativeSoft,
    color: tokens.color.negative,
    label: "Forfeited",
  },
};

export default function EarnestDeposit() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

  const fadeTitle = useFadeIn(0.05);
  const fadeStats = useFadeIn(0.11);
  const fadeFilters = useFadeIn(0.16);
  const fadeList = useFadeIn(0.22);
  const fadeInfo = useFadeIn(0.28);

  const filters = ["All", "Held", "Refunded", "Forfeited"];

  const filtered = TRANSACTIONS.filter((t) => {
    if (activeFilter === "All") return true;
    return t.status === activeFilter.toLowerCase();
  });

  const heldTotal = TRANSACTIONS.filter((t) => t.status === "held").length;
  const refundedTotal = TRANSACTIONS.filter((t) => t.status === "refunded").length;
  const forfeitedTotal = TRANSACTIONS.filter((t) => t.status === "forfeited").length;

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Earnest Deposits" onBack={() => router.back()} />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Earnest money</Text>
            <Text style={styles.subtitle}>
              Track buyer deposits collected during stock checks. Deposits are
              held until order completion and auto-processed based on outcome.
            </Text>
          </Animated.View>

          {/* Stats */}
          <Animated.View style={[fadeStats, styles.statsRow]}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{heldTotal}</Text>
              <Text style={styles.statLabel}>Currently held</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: tokens.color.positive }]}>
                {refundedTotal}
              </Text>
              <Text style={styles.statLabel}>Refunded</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: tokens.color.negative }]}>
                {forfeitedTotal}
              </Text>
              <Text style={styles.statLabel}>Forfeited</Text>
            </View>
          </Animated.View>

          {/* Filters */}
          <Animated.View style={[fadeFilters, styles.filtersRow]}>
            {filters.map((f) => {
              const active = activeFilter === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => setActiveFilter(f)}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}
                  >
                    {f}
                  </Text>
                </Pressable>
              );
            })}
          </Animated.View>

          {/* Transaction list */}
          <Animated.View style={fadeList}>
            <Text style={styles.sectionLabel}>DEPOSIT TRANSACTIONS</Text>
            {filtered.map((txn) => {
              const cfg = STATUS_CONFIG[txn.status];
              return (
                <View key={txn.id} style={styles.txnCard}>
                  <View style={styles.txnHeader}>
                    <Text style={styles.txnId}>{txn.id}</Text>
                    <View
                      style={[styles.txnBadge, { backgroundColor: cfg.bg }]}
                    >
                      <Text style={[styles.txnBadgeText, { color: cfg.color }]}>
                        {cfg.label}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.txnProduct}>{txn.product}</Text>

                  <View style={styles.txnMeta}>
                    <View style={styles.txnMetaItem}>
                      <Text style={styles.txnMetaLabel}>Amount</Text>
                      <Text style={[styles.txnMetaValue, { fontFamily: tokens.font.bold }]}>
                        {txn.amount}
                      </Text>
                    </View>
                    <View style={styles.txnMetaItem}>
                      <Text style={styles.txnMetaLabel}>Date</Text>
                      <Text style={styles.txnMetaValue}>{txn.date}</Text>
                    </View>
                  </View>

                  {txn.status === "held" && (
                    <View style={styles.heldNote}>
                      <Text style={styles.heldNoteText}>
                        Will be refunded on successful delivery or forfeited on
                        buyer cancellation
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}

            {filtered.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No deposits found</Text>
              </View>
            )}
          </Animated.View>

          {/* Info */}
          <Animated.View style={[fadeInfo, { marginTop: 8 }]}>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                Earnest deposits (typically 10% of order value) are collected
                from buyers during stock checks. On successful delivery, the
                deposit is applied to the order total. If the buyer cancels
                after stock confirmation, the deposit may be forfeited as per
                ONDC policy.
              </Text>
            </View>
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>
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
  // Stats
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    padding: 14,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // Filters
  filtersRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  filterPillActive: {
    backgroundColor: tokens.color.text,
    borderColor: tokens.color.text,
  },
  filterText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  filterTextActive: {
    color: tokens.color.textOn,
  },
  // Transaction cards
  txnCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 10,
  },
  txnHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  txnId: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  txnBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  txnBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  txnProduct: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
  },
  txnMeta: {
    flexDirection: "row",
    gap: 20,
    marginTop: 12,
  },
  txnMetaItem: {},
  txnMetaLabel: {
    fontSize: 11,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  txnMetaValue: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    marginTop: 1,
  },
  heldNote: {
    marginTop: 12,
    padding: 10,
    paddingHorizontal: 14,
    backgroundColor: tokens.color.cautionSoft,
    borderRadius: tokens.radius.sm,
  },
  heldNoteText: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 17,
  },
  // Empty
  emptyContainer: { paddingVertical: 60, alignItems: "center" },
  emptyText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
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
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    lineHeight: 19.5,
  },
});
