import { View, Text, ScrollView, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { useFadeIn } from "../../src/hooks/useFadeIn";

interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  dotColor?: string;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    title: "New order received",
    body: "Samsung Galaxy S24 Ultra · ₹1,29,999",
    time: "2 min ago",
    unread: true,
  },
  {
    id: "2",
    title: "Bid request",
    body: "iPhone 15 Pro Max · 4 sellers bidding",
    time: "15 min ago",
    unread: true,
  },
  {
    id: "3",
    title: "Order delivered",
    body: "Your order was delivered successfully",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "4",
    title: "Payment received",
    body: "₹1,27,249 credited to your bank account",
    time: "2 hours ago",
    unread: false,
  },
  {
    id: "4b",
    title: "₹1,48,500 settled",
    body: "Settled to HDFC Bank ****4521",
    time: "2 hours ago",
    unread: false,
    dotColor: tokens.color.positive,
  },
  {
    id: "5",
    title: "Stock check request",
    body: "Sony WH-1000XM5 · Midnight Blue",
    time: "3 hours ago",
    unread: false,
  },
  {
    id: "5b",
    title: "Order reassigned",
    body: "You didn't pack ORD-4830 in time",
    time: "4 hours ago",
    unread: false,
    dotColor: tokens.color.negative,
  },
  {
    id: "5c",
    title: "Buyer cancelled order",
    body: "OnePlus 12 - No action needed",
    time: "4 hours ago",
    unread: false,
    dotColor: tokens.color.textTer,
  },
  {
    id: "6",
    title: "Daily summary",
    body: "You completed 3 orders and earned ₹2,84,500 today",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "6b",
    title: "Return requested",
    body: "Samsung Galaxy Tab S9 - Product not as described",
    time: "Yesterday",
    unread: false,
    dotColor: tokens.color.offer,
  },
  {
    id: "6c",
    title: "Return window closed",
    body: "iPhone 15 Pro Max - Order complete",
    time: "Yesterday",
    unread: false,
    dotColor: tokens.color.positive,
  },
  {
    id: "7",
    title: "Rating received",
    body: "A buyer rated you 5 stars",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "8",
    title: "New order received",
    body: "Apple AirPods Pro 2 · ₹24,900",
    time: "2 days ago",
    unread: false,
  },
];

export default function Notifications() {
  const router = useRouter();
  const fadeList = useFadeIn(0.08);

  return (
    <View style={styles.screen}>
      <DetailTopBar title="Notifications" onBack={() => router.back()} />

      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={[fadeList, styles.listContainer]}>
          {NOTIFICATIONS.map((notif, i) => (
            <View
              key={notif.id}
              style={[
                styles.notifRow,
                i < NOTIFICATIONS.length - 1 && styles.notifBorder,
                notif.unread && styles.notifUnread,
              ]}
            >
              {notif.dotColor && (
                <View style={[styles.notifDot, { backgroundColor: notif.dotColor }]} />
              )}
              <View style={styles.notifContent}>
                <Text style={styles.notifTitle}>{notif.title}</Text>
                <Text style={styles.notifBody}>{notif.body}</Text>
                <Text style={styles.notifTime}>{notif.time}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  listContainer: { paddingHorizontal: 24 },
  notifRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 16,
    paddingLeft: 0,
  },
  notifDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
    marginTop: 6,
  },
  notifBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  notifUnread: {
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.accent,
    paddingLeft: 14,
    marginLeft: -3,
  },
  notifContent: { flex: 1 },
  notifTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    lineHeight: 20,
  },
  notifBody: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
    lineHeight: 18,
  },
  notifTime: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 6,
  },
});
