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

/* ═══════════════════════════════════════════════════════
   TABS
   ═══════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════
   ACTIVE ORDERS — ACTION NEEDED (timer-first)
   ═══════════════════════════════════════════════════════ */
interface ActionOrder {
  id: string;
  product: string;
  subtext: string;
  label: string;
  timerMinutes: number;
  timerColor: string;
  actionLabel: string;
  actionRoute: string;
}

const ACTION_ORDERS: ActionOrder[] = [
  {
    id: "ORD-4831",
    product: "Samsung Galaxy A54",
    subtext: "128GB, Rider arriving for pickup",
    label: "PACK NOW",
    timerMinutes: 4,
    timerColor: tokens.color.negative,
    actionLabel: "Pack",
    actionRoute: "/(main)/pack-order",
  },
  {
    id: "ORD-4833",
    product: "AirPods Pro 2",
    subtext: "Packed, Deliver by 5:30 PM",
    label: "SELF DELIVERY",
    timerMinutes: 22,
    timerColor: tokens.color.caution,
    actionLabel: "Dispatch",
    actionRoute: "/(main)/delivery-tracking",
  },
  {
    id: "ORD-4837",
    product: "Sony WH-1000XM5",
    subtext: "Buyer unavailable, Attempt 1 of 3",
    label: "DELIVERY FAILED",
    timerMinutes: 38,
    timerColor: tokens.color.caution,
    actionLabel: "Resolve",
    actionRoute: "/(main)/failed-delivery",
  },
  {
    id: "ORD-4841",
    product: "Pixel 8 Pro",
    subtext: "Defective charging port",
    label: "RETURN REQUESTED",
    timerMinutes: 44,
    timerColor: tokens.color.caution,
    actionLabel: "Respond",
    actionRoute: "/(main)/order-detail-v2",
  },
  {
    id: "ORD-4842",
    product: "Samsung Galaxy Tab S9",
    subtext: "Product not as described, Inspect",
    label: "RETURN RECEIVED",
    timerMinutes: 52,
    timerColor: tokens.color.textTer,
    actionLabel: "Inspect",
    actionRoute: "/(main)/return-received",
  },
].sort((a, b) => a.timerMinutes - b.timerMinutes);

/* ═══════════════════════════════════════════════════════
   ACTIVE ORDERS — WAITING (passive)
   ═══════════════════════════════════════════════════════ */
interface WaitingOrder {
  id: string;
  product: string;
  statusText: string;
  timerValue: string;
  timerLabel: string;
}

const WAITING_ORDERS: WaitingOrder[] = [
  {
    id: "ORD-4815",
    product: "iPhone 15 Pro Max",
    statusText: "Packed",
    timerValue: "~6m",
    timerLabel: "Rider ETA",
  },
  {
    id: "ORD-4812",
    product: "Galaxy S24 Ultra",
    statusText: "In transit",
    timerValue: "14m",
    timerLabel: "Picked up",
  },
];

/* ═══════════════════════════════════════════════════════
   HISTORY ORDERS
   ═══════════════════════════════════════════════════════ */
const HISTORY_TABS = [
  { key: "all", label: "All" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "returns", label: "Returns" },
];

interface PastOrder {
  id: string;
  product: string;
  variant: string;
  price: string;
  date: string;
  status: "delivered" | "settled" | "cancelled" | "returned" | "seller_cancelled" | "buyer_cancelled" | "missed" | "declined_reassignment";
}

const HISTORY_ORDERS: PastOrder[] = [
  {
    id: "ORD-4818",
    product: "Samsung Galaxy S24 Ultra",
    variant: "256GB · Titanium Black",
    price: "₹1,29,999",
    date: "Feb 12, 2026",
    status: "settled",
  },
  {
    id: "ORD-4815",
    product: "iPhone 15 Pro Max",
    variant: "256GB · Natural Titanium",
    price: "₹1,51,999",
    date: "Feb 11, 2026",
    status: "delivered",
  },
  {
    id: "ORD-4812",
    product: "Sony WH-1000XM5",
    variant: "Midnight Blue",
    price: "₹28,999",
    date: "Feb 10, 2026",
    status: "delivered",
  },
  {
    id: "ORD-4808",
    product: "OnePlus 12",
    variant: "256GB · Flowy Emerald",
    price: "₹64,999",
    date: "Feb 9, 2026",
    status: "seller_cancelled",
  },
  {
    id: "ORD-4805",
    product: "Apple AirPods Pro 2",
    variant: "USB-C · White",
    price: "₹24,900",
    date: "Feb 8, 2026",
    status: "delivered",
  },
  {
    id: "ORD-4801",
    product: "Samsung Galaxy Tab S9",
    variant: "128GB · Graphite",
    price: "₹74,999",
    date: "Feb 7, 2026",
    status: "returned",
  },
  {
    id: "ORD-4799",
    product: "Google Pixel 8 Pro",
    variant: "128GB · Bay",
    price: "₹83,999",
    date: "Feb 6, 2026",
    status: "buyer_cancelled",
  },
  {
    id: "ORD-4796",
    product: "Samsung Galaxy Z Fold 5",
    variant: "256GB · Phantom Black",
    price: "₹1,54,999",
    date: "Feb 5, 2026",
    status: "missed",
  },
  {
    id: "ORD-4793",
    product: "OnePlus Buds Pro 2",
    variant: "Arbor Green",
    price: "₹11,999",
    date: "Feb 4, 2026",
    status: "declined_reassignment",
  },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  delivered: { label: "Delivered", color: tokens.color.positive, bg: tokens.color.positiveSoft },
  settled: { label: "Settled", color: tokens.color.positive, bg: tokens.color.positiveSoft },
  cancelled: { label: "Cancelled", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  returned: { label: "Returned", color: tokens.color.caution, bg: tokens.color.cautionSoft },
  seller_cancelled: { label: "Cancelled by you", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  buyer_cancelled: { label: "Cancelled by buyer", color: tokens.color.textTer, bg: tokens.color.bgAlt },
  missed: { label: "Missed", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  declined_reassignment: { label: "Declined reassignment", color: tokens.color.textTer, bg: tokens.color.bgAlt },
};

function formatShortDate(date: string): string {
  const parts = date.split(", ");
  return parts[0] ?? date;
}

/* ═══════════════════════════════════════════════════════
   ORDERS TAB SCREEN
   ═══════════════════════════════════════════════════════ */
export default function OrdersTab() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("active");
  const [historyFilter, setHistoryFilter] = useState("all");

  const fadeHeader = useFadeIn(0);
  const fadeTabs = useFadeIn(0.06);
  const fadeContent = useFadeIn(0.14);

  const filteredHistory = HISTORY_ORDERS.filter((o) => {
    if (historyFilter === "all") return true;
    if (historyFilter === "completed") return o.status === "delivered" || o.status === "settled";
    if (historyFilter === "cancelled") return o.status === "cancelled" || o.status === "seller_cancelled" || o.status === "buyer_cancelled" || o.status === "missed" || o.status === "declined_reassignment";
    if (historyFilter === "returns") return o.status === "returned";
    return true;
  });

  const TABS = [
    { key: "active", label: `Active (${ACTION_ORDERS.length})` },
    { key: "history", label: "History" },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View style={[fadeHeader, styles.header]}>
          <Text style={styles.title}>Orders</Text>
        </Animated.View>

        {/* Active / History toggle */}
        <Animated.View style={[fadeTabs, styles.tabsContainer]}>
          <View style={styles.tabToggle}>
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActiveTab(tab.key)}
                  style={[styles.tabToggleItem, isActive && styles.tabToggleItemActive]}
                >
                  <Text style={[styles.tabToggleText, isActive && styles.tabToggleTextActive]}>
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>

        {/* ── ACTIVE TAB ── */}
        {activeTab === "active" && (
          <Animated.View style={fadeContent}>
            {/* Action needed zone */}
            {ACTION_ORDERS.length > 0 && (
              <View style={styles.actionZone}>
                <Text style={styles.zoneLabel}>
                  {ACTION_ORDERS.length} {ACTION_ORDERS.length === 1 ? "needs action" : "need action"}
                </Text>

                {ACTION_ORDERS.map((order, i) => (
                  <View
                    key={order.id}
                    style={[
                      styles.actionCard,
                      i < ACTION_ORDERS.length - 1 && { marginBottom: 10 },
                    ]}
                  >
                    <View style={styles.actionCardRow}>
                      {/* Left side */}
                      <View style={styles.actionCardLeft}>
                        <Text style={styles.actionLabel}>{order.label}</Text>
                        <Text style={styles.actionProduct} numberOfLines={1}>
                          {order.product}
                        </Text>
                        <Text style={styles.actionSubtext} numberOfLines={1}>
                          {order.subtext}
                        </Text>
                      </View>

                      {/* Right side — timer + pill */}
                      <View style={styles.actionCardRight}>
                        <Text
                          style={[
                            styles.actionTimer,
                            { color: order.timerColor },
                          ]}
                        >
                          {order.timerMinutes}m
                        </Text>
                        <Pressable
                          style={styles.actionPill}
                          onPress={() => router.push(order.actionRoute as any)}
                        >
                          <Text style={styles.actionPillText}>
                            {order.actionLabel}
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Waiting zone */}
            {WAITING_ORDERS.length > 0 && (
              <View style={styles.waitingZone}>
                <Text style={styles.zoneLabel}>
                  {WAITING_ORDERS.length} in progress
                </Text>

                {WAITING_ORDERS.map((order, i) => (
                  <Pressable
                    key={order.id}
                    onPress={() =>
                      router.push({
                        pathname: "/(main)/order-detail-v2",
                        params: { state: "delivered" },
                      })
                    }
                    style={[
                      styles.waitingRow,
                      i < WAITING_ORDERS.length - 1 && styles.waitingRowBorder,
                    ]}
                  >
                    <View style={styles.waitingInfo}>
                      <Text style={styles.waitingProduct} numberOfLines={1}>
                        {order.product}
                      </Text>
                      <Text style={styles.waitingStatus}>{order.statusText}</Text>
                    </View>
                    <View style={styles.waitingRight}>
                      <Text style={styles.waitingTimer}>{order.timerValue}</Text>
                      <Text style={styles.waitingTimerLabel}>{order.timerLabel}</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            )}

            {/* Empty active */}
            {ACTION_ORDERS.length === 0 && WAITING_ORDERS.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No active orders right now</Text>
              </View>
            )}
          </Animated.View>
        )}

        {/* ── HISTORY TAB ── */}
        {activeTab === "history" && (
          <Animated.View style={fadeContent}>
            {/* History sub-filters */}
            <View style={styles.historyFilters}>
              {HISTORY_TABS.map((tab) => {
                const isActive = historyFilter === tab.key;
                return (
                  <Pressable
                    key={tab.key}
                    onPress={() => setHistoryFilter(tab.key)}
                    style={[styles.historyFilterTab, isActive && styles.historyFilterTabActive]}
                  >
                    <Text style={[styles.historyFilterText, isActive && styles.historyFilterTextActive]}>
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* History rows */}
            <View style={styles.historyContainer}>
              {filteredHistory.map((order, i) => {
                const isLast = i === filteredHistory.length - 1;
                const cfg = STATUS_CONFIG[order.status];

                return (
                  <Pressable
                    key={order.id}
                    onPress={() => {
                      const stateMap: Record<string, string> = {
                        delivered: "delivered",
                        settled: "settled",
                        cancelled: "seller_cancelled",
                        returned: "delivered",
                        seller_cancelled: "seller_cancelled",
                        buyer_cancelled: "buyer_cancelled",
                        missed: "seller_cancelled",
                        declined_reassignment: "seller_cancelled",
                      };
                      router.push({
                        pathname: "/(main)/order-detail-v2",
                        params: { state: stateMap[order.status] || "delivered" },
                      });
                    }}
                    style={[styles.historyRow, !isLast && styles.historyRowBorder]}
                  >
                    <View style={styles.historyInfo}>
                      <Text style={styles.historyProduct} numberOfLines={1}>
                        {order.product}
                      </Text>
                      <Text style={styles.historyMeta}>
                        {order.variant} · {order.price}
                      </Text>
                    </View>

                    <View style={styles.historyRight}>
                      <View style={[styles.historyBadge, { backgroundColor: cfg.bg }]}>
                        <Text style={[styles.historyBadgeText, { color: cfg.color }]}>
                          {cfg.label}
                        </Text>
                      </View>
                      <Text style={styles.historyDate}>
                        {formatShortDate(order.date)}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}

              {filteredHistory.length === 0 && (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No orders in this category</Text>
                </View>
              )}
            </View>
          </Animated.View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav />
    </View>
  );
}

/* ═══════════════════════════════════════════════════════
   STYLES
   ═══════════════════════════════════════════════════════ */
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

  // Tab toggle
  tabsContainer: { paddingHorizontal: 24, marginBottom: 20 },
  tabToggle: {
    flexDirection: "row",
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    padding: 3,
  },
  tabToggleItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: tokens.radius.sm,
    alignItems: "center",
  },
  tabToggleItemActive: {
    backgroundColor: tokens.color.bg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1,
  },
  tabToggleText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  tabToggleTextActive: {
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },

  // Zone labels
  zoneLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 12,
  },

  // Action zone — white bg, no warm tint
  actionZone: {
    paddingTop: 16,
    paddingHorizontal: 22,
    paddingBottom: 20,
  },

  // Action card — clean white, 1px border, NO left-border strip
  actionCard: {
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.bg,
    borderWidth: 1,
    borderColor: tokens.color.border,
    padding: 14,
    paddingHorizontal: 16,
  },
  actionCardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionCardLeft: {
    flex: 1,
    marginRight: 12,
  },
  actionCardRight: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  actionLabel: {
    fontSize: 10,
    fontFamily: tokens.font.bold,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: tokens.color.textTer,
    marginBottom: 4,
  },
  actionProduct: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 2,
  },
  actionSubtext: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  actionTimer: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    fontVariant: ["tabular-nums"],
    marginBottom: 6,
  },
  actionPill: {
    backgroundColor: tokens.color.accent,
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: tokens.radius.pill,
  },
  actionPillText: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textOn,
  },

  // Waiting zone — gray background
  waitingZone: {
    backgroundColor: tokens.color.bgAlt,
    paddingTop: 16,
    paddingHorizontal: 22,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: tokens.color.borderLight,
  },
  waitingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  waitingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.borderLight,
  },
  waitingInfo: {
    flex: 1,
    marginRight: 12,
  },
  waitingProduct: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  waitingStatus: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 1,
  },
  waitingRight: {
    alignItems: "flex-end",
  },
  waitingTimer: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textTer,
    fontVariant: ["tabular-nums"],
  },
  waitingTimerLabel: {
    fontSize: 11,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 1,
  },

  // History filters
  historyFilters: {
    flexDirection: "row",
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
    marginBottom: 4,
  },
  historyFilterTab: {
    paddingBottom: 12,
    marginRight: 24,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  historyFilterTabActive: {
    borderBottomColor: tokens.color.text,
  },
  historyFilterText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  historyFilterTextActive: {
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },

  // History rows
  historyContainer: { paddingHorizontal: 24, paddingTop: 4 },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  historyRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  historyInfo: { flex: 1, minWidth: 0 },
  historyProduct: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  historyMeta: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 1,
  },
  historyRight: {
    alignItems: "flex-end",
  },
  historyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  historyBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  historyDate: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },

  // Empty state
  emptyContainer: { paddingVertical: 60, alignItems: "center" },
  emptyText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
});
