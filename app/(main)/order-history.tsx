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
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { useFadeIn } from "../../src/hooks/useFadeIn";

/* ═══════════════════════════════════════════════════════
   TABS
   ═══════════════════════════════════════════════════════ */
const TABS = [
  { key: "all", label: "All" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "returns", label: "Returns" },
];

/* ═══════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════ */
interface PastOrder {
  id: string;
  product: string;
  variant: string;
  price: string;
  earned: string;
  date: string;
  status: "delivered" | "cancelled" | "returned" | "seller_cancelled" | "buyer_cancelled" | "missed" | "declined_reassignment";
  statusLabel: string;
}

const ORDERS: PastOrder[] = [
  {
    id: "ORD-4818",
    product: "Samsung Galaxy S24 Ultra",
    variant: "256GB · Titanium Black",
    price: "₹1,29,999",
    earned: "₹1,27,249",
    date: "Feb 12, 2026",
    status: "delivered",
    statusLabel: "DELIVERED",
  },
  {
    id: "ORD-4815",
    product: "iPhone 15 Pro Max",
    variant: "256GB · Natural Titanium",
    price: "₹1,51,999",
    earned: "₹1,48,909",
    date: "Feb 11, 2026",
    status: "delivered",
    statusLabel: "DELIVERED",
  },
  {
    id: "ORD-4812",
    product: "Sony WH-1000XM5",
    variant: "Midnight Blue",
    price: "₹28,999",
    earned: "₹28,270",
    date: "Feb 10, 2026",
    status: "delivered",
    statusLabel: "DELIVERED",
  },
  {
    id: "ORD-4808",
    product: "OnePlus 12",
    variant: "256GB · Flowy Emerald",
    price: "₹64,999",
    earned: "—",
    date: "Feb 9, 2026",
    status: "cancelled",
    statusLabel: "CANCELLED",
  },
  {
    id: "ORD-4805",
    product: "Apple AirPods Pro 2",
    variant: "USB-C · White",
    price: "₹24,900",
    earned: "₹24,253",
    date: "Feb 8, 2026",
    status: "delivered",
    statusLabel: "DELIVERED",
  },
  {
    id: "ORD-4801",
    product: "Samsung Galaxy Tab S9",
    variant: "128GB · Graphite",
    price: "₹74,999",
    earned: "—",
    date: "Feb 7, 2026",
    status: "returned",
    statusLabel: "RETURNED",
  },
  {
    id: "ORD-4799",
    product: "Google Pixel 8 Pro",
    variant: "128GB · Bay",
    price: "₹83,999",
    earned: "—",
    date: "Feb 6, 2026",
    status: "buyer_cancelled",
    statusLabel: "CANCELLED BY BUYER",
  },
  {
    id: "ORD-4796",
    product: "Samsung Galaxy Z Fold 5",
    variant: "256GB · Phantom Black",
    price: "₹1,54,999",
    earned: "—",
    date: "Feb 5, 2026",
    status: "missed",
    statusLabel: "MISSED",
  },
];

/* ═══════════════════════════════════════════════════════
   STATUS LABEL CONFIG
   ═══════════════════════════════════════════════════════ */
const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  delivered: { label: "Delivered", color: tokens.color.positive, bg: tokens.color.positiveSoft },
  cancelled: { label: "Cancelled", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  returned: { label: "Returned", color: tokens.color.caution, bg: tokens.color.cautionSoft },
  seller_cancelled: { label: "Cancelled by you", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  buyer_cancelled: { label: "Cancelled by buyer", color: tokens.color.textTer, bg: tokens.color.bgAlt },
  missed: { label: "Missed", color: tokens.color.negative, bg: tokens.color.negativeSoft },
  declined_reassignment: { label: "Declined reassignment", color: tokens.color.textTer, bg: tokens.color.bgAlt },
};

/* ═══════════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════════ */
function formatShortDate(date: string): string {
  // "Feb 12, 2026" -> "Feb 12"
  const parts = date.split(", ");
  return parts[0] ?? date;
}

/* ═══════════════════════════════════════════════════════
   ORDER HISTORY SCREEN
   ═══════════════════════════════════════════════════════ */
export default function OrderHistory() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");

  const fadeTabs = useFadeIn(0.08);
  const fadeRows = useFadeIn(0.16);

  const filtered = ORDERS.filter((o) => {
    if (activeTab === "all") return true;
    if (activeTab === "completed") return o.status === "delivered";
    if (activeTab === "cancelled") return o.status === "cancelled" || o.status === "seller_cancelled" || o.status === "buyer_cancelled";
    if (activeTab === "returns") return o.status === "returned";
    return true;
  });

  return (
    <View style={styles.screen}>
      {/* Top bar */}
      <DetailTopBar title="Order History" onBack={() => router.back()} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Tabs */}
        <Animated.View style={[fadeTabs, styles.tabsContainer]}>
          <View style={styles.tabs}>
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActiveTab(tab.key)}
                  style={[styles.tab, active && styles.tabActive]}
                >
                  <Text
                    style={[styles.tabText, active && styles.tabTextActive]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>

        {/* Order Rows */}
        <Animated.View style={[fadeRows, styles.rowsContainer]}>
          {filtered.map((order, i) => {
            const isLast = i === filtered.length - 1;
            const cfg = STATUS_CONFIG[order.status];

            return (
              <Pressable
                key={order.id}
                onPress={() => {
                  const stateMap: Record<string, string> = {
                    delivered: "delivered",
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
                style={[styles.row, !isLast && styles.rowBorder]}
              >
                {/* Middle: product name + variant / price */}
                <View style={styles.info}>
                  <Text style={styles.productName} numberOfLines={1}>
                    {order.product}
                  </Text>
                  <Text style={styles.meta}>
                    {order.variant} · {order.price}
                  </Text>
                </View>

                {/* Right column: status badge + date */}
                <View style={styles.rightCol}>
                  <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                    <Text style={[styles.statusText, { color: cfg.color }]}>
                      {cfg.label}
                    </Text>
                  </View>
                  <Text style={styles.dateText}>
                    {formatShortDate(order.date)}
                  </Text>
                </View>
              </Pressable>
            );
          })}

          {filtered.length === 0 && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No orders in this category</Text>
            </View>
          )}

          <View style={{ height: 80 }} />
        </Animated.View>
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

  // Tabs
  tabsContainer: { paddingHorizontal: 24 },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  tab: {
    paddingBottom: 12,
    marginRight: 24,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabActive: { borderBottomColor: tokens.color.text },
  tabText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  tabTextActive: {
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },

  // Order rows
  rowsContainer: { paddingHorizontal: 24, paddingTop: 4 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },

  // Info column
  info: { flex: 1, minWidth: 0 },
  productName: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  meta: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 1,
  },

  // Right column (status + date)
  rightCol: {
    alignItems: "flex-end",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  statusText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  dateText: {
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
