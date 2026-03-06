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
import { useFadeIn } from "../../src/hooks/useFadeIn";

/* ═══════════════════════════════════════════════════════
   TOGGLE (reused from dashboard/settings pattern)
   ═══════════════════════════════════════════════════════ */
function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable onPress={() => onChange(!checked)}>
      <View
        style={[
          toggleStyles.track,
          {
            backgroundColor: checked ? tokens.color.positive : tokens.color.bgAlt,
            borderColor: checked ? tokens.color.positive : tokens.color.border,
          },
        ]}
      >
        <View style={[toggleStyles.thumb, { left: checked ? 22 : 2.5 }]} />
      </View>
    </Pressable>
  );
}

const toggleStyles = StyleSheet.create({
  track: { width: 48, height: 28, borderRadius: tokens.radius.pill, borderWidth: 1.5, position: "relative" },
  thumb: {
    position: "absolute", top: 2.5, width: 21, height: 21, borderRadius: 10.5,
    backgroundColor: tokens.color.card,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.12, shadowRadius: 3, elevation: 2,
  },
});

/* ═══════════════════════════════════════════════════════
   WHATSAPP CHAT BUBBLE
   ═══════════════════════════════════════════════════════ */
function WABubble({ children, time, buttons }: { children: React.ReactNode; time: string; buttons?: string[] }) {
  return (
    <View style={waStyles.bubbleWrap}>
      <View style={waStyles.bubble}>
        {children}
        <Text style={waStyles.bubbleTime}>{time}</Text>
      </View>
      {buttons && (
        <View style={waStyles.buttonRow}>
          {buttons.map((btn, i) => (
            <View key={i} style={waStyles.button}>
              <Text style={waStyles.buttonText}>{btn}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const waStyles = StyleSheet.create({
  bubbleWrap: { maxWidth: 280, marginBottom: 8 },
  bubble: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 8, borderTopRightRadius: 8, borderBottomRightRadius: 8, borderBottomLeftRadius: 0,
    padding: 8, paddingHorizontal: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 1,
  },
  bubbleTime: { fontSize: 10, color: "#8696A0", textAlign: "right", marginTop: 4 },
  buttonRow: { flexDirection: "row", gap: 4, marginTop: 4 },
  button: {
    flex: 1, padding: 8, borderRadius: 6,
    backgroundColor: tokens.color.bg,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 1,
    alignItems: "center",
  },
  buttonText: { fontSize: 13, fontFamily: tokens.font.semiBold, color: "#008069" },
});

/* ═══════════════════════════════════════════════════════
   SCREEN
   ═══════════════════════════════════════════════════════ */
export default function WhatsAppSettings() {
  const router = useRouter();
  const [connected, setConnected] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [bidRequests, setBidRequests] = useState(true);
  const [stockChecks, setStockChecks] = useState(false);
  const [dailySummary, setDailySummary] = useState(true);

  const fadeMain = useFadeIn(0.05);
  const fadeSub = useFadeIn(0.12);
  const fadePreviews = useFadeIn(0.2);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="WhatsApp Alerts" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Main WhatsApp section */}
          <Animated.View style={[fadeMain, styles.mainCard]}>
            {/* Header toggle */}
            <View style={styles.headerToggle}>
              <View style={styles.waIconRow}>
                <View style={styles.waIcon}>
                  <Text style={styles.waIconText}>W</Text>
                </View>
                <View>
                  <Text style={styles.waTitle}>WhatsApp Alerts</Text>
                  <Text style={styles.waStatus}>
                    {connected ? "Connected: +91 98765 43210" : "Not connected"}
                  </Text>
                </View>
              </View>
              <Toggle checked={connected} onChange={setConnected} />
            </View>

            {connected && (
              <>
                <View style={styles.separator} />

                {/* Sub-toggles */}
                {[
                  { label: "Order alerts", desc: "Buy Now + won bids", value: orderAlerts, onChange: setOrderAlerts },
                  { label: "Bid requests", desc: "New bids with price", value: bidRequests, onChange: setBidRequests },
                  { label: "Stock check requests", desc: "Reply YES/NO with price", value: stockChecks, onChange: setStockChecks },
                  { label: "Daily summary at 9 PM", desc: "Revenue, orders, rating", value: dailySummary, onChange: setDailySummary },
                ].map((item, i, arr) => (
                  <View key={i} style={[styles.subToggleRow, i < arr.length - 1 && styles.subToggleBorder]}>
                    <View style={styles.subToggleInfo}>
                      <Text style={styles.subToggleLabel}>{item.label}</Text>
                      <Text style={styles.subToggleDesc}>{item.desc}</Text>
                    </View>
                    <Toggle checked={item.value} onChange={item.onChange} />
                  </View>
                ))}
              </>
            )}
          </Animated.View>

          {/* What WhatsApp handles vs App only */}
          <Animated.View style={[fadeSub, styles.boundaryCard]}>
            <Text style={styles.sectionLabel}>WHAT GOES WHERE</Text>
            <View style={styles.boundaryColumns}>
              <View style={styles.boundaryCol}>
                <Text style={[styles.boundaryColTitle, { color: tokens.color.whatsappDark }]}>WhatsApp</Text>
                {["Order alerts", "Accept/Reject", "Place bids (reply)", "Stock check Y/N", "Go online/offline", "Daily summary"].map((item, i) => (
                  <View key={i} style={styles.boundaryItem}>
                    <Text style={[styles.boundaryMark, { color: tokens.color.positive }]}>Y</Text>
                    <Text style={styles.boundaryText}>{item}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.boundaryCol}>
                <Text style={[styles.boundaryColTitle, { color: tokens.color.accent }]}>App only</Text>
                {["Pack order + IMEI", "Bidding details", "Analytics/Score", "Offer creation", "Catalogue mgmt", "Settings"].map((item, i) => (
                  <View key={i} style={styles.boundaryItem}>
                    <Text style={[styles.boundaryMark, { color: tokens.color.accent }]}>A</Text>
                    <Text style={styles.boundaryText}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.boundaryNote}>
              <Text style={styles.boundaryNoteText}>
                WhatsApp is an extension, not a replacement. Complex actions always open the app.
              </Text>
            </View>
          </Animated.View>

          {/* Message previews */}
          <Animated.View style={fadePreviews}>
            <Text style={styles.sectionLabel}>MESSAGE PREVIEWS</Text>
            <View style={styles.chatPreviewContainer}>
              {/* Order alert */}
              <Text style={styles.chatLabel}>Order alert</Text>
              <WABubble time="2:18 PM" buttons={["Accept", "Reject", "Open App"]}>
                <Text style={styles.chatBold}>NEW ORDER</Text>
                <Text style={styles.chatText}>Samsung Galaxy S24 Ultra 256GB</Text>
                <Text style={styles.chatText}>Price: ₹1,24,500 - Prepaid</Text>
                <Text style={styles.chatText}>You receive: ₹1,22,010 (after platform fee)</Text>
                <Text style={[styles.chatText, { fontFamily: tokens.font.semiBold, color: "#CF6200" }]}>
                  Time to act: 2 minutes
                </Text>
              </WABubble>

              <View style={{ height: 12 }} />

              {/* Bid request */}
              <Text style={styles.chatLabel}>Bid request</Text>
              <WABubble time="3:45 PM" buttons={["Open App"]}>
                <Text style={styles.chatBold}>BID REQUEST</Text>
                <Text style={styles.chatText}>iPhone 15 Pro Max 256GB</Text>
                <Text style={styles.chatText}>Best bid: ₹1,48,500</Text>
                <Text style={[styles.chatText, { fontStyle: "italic", color: "#667781" }]}>
                  Reply with your price (e.g., "147000")
                </Text>
              </WABubble>

              <View style={{ height: 12 }} />

              {/* Stock check */}
              <Text style={styles.chatLabel}>Stock check</Text>
              <WABubble time="4:12 PM">
                <Text style={styles.chatBold}>STOCK CHECK</Text>
                <Text style={styles.chatText}>Sony WH-1000XM5 (Black)</Text>
                <Text style={[styles.chatText, { fontStyle: "italic", color: "#667781" }]}>
                  Reply: "YES 24999" or "NO"
                </Text>
              </WABubble>

              <View style={{ height: 12 }} />

              {/* Daily summary */}
              <Text style={styles.chatLabel}>Daily summary (9 PM)</Text>
              <WABubble time="9:00 PM">
                <Text style={styles.chatBold}>DAILY SUMMARY</Text>
                <Text style={styles.chatText}>Orders: 6 completed, 1 cancelled</Text>
                <Text style={styles.chatText}>Revenue: ₹3,24,500</Text>
                <Text style={styles.chatText}>You received: ₹3,18,010</Text>
                <Text style={styles.chatText}>Rating: 4.8 (5 reviews)</Text>
                <Text style={[styles.chatText, { fontStyle: "italic", color: "#667781", marginTop: 4 }]}>
                  Reply OFFLINE if closing for tomorrow
                </Text>
              </WABubble>
            </View>
          </Animated.View>

          <View style={{ height: 40 }} />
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

  // Main WhatsApp card
  mainCard: {
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    padding: 18,
    marginBottom: 24,
  },
  headerToggle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  waIconRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  waIcon: {
    width: 36,
    height: 36,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.whatsapp,
    alignItems: "center",
    justifyContent: "center",
  },
  waIconText: { fontSize: 18, fontFamily: tokens.font.extraBold, color: tokens.color.textOn },
  waTitle: { fontSize: 15, fontFamily: tokens.font.bold, color: tokens.color.text },
  waStatus: { fontSize: 12, fontFamily: tokens.font.semiBold, color: tokens.color.positive },
  separator: { height: 1, backgroundColor: tokens.color.border, marginVertical: 14 },

  // Sub toggles
  subToggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  subToggleBorder: { borderBottomWidth: 1, borderBottomColor: tokens.color.borderLight },
  subToggleInfo: { flex: 1, marginRight: 12 },
  subToggleLabel: { fontSize: 14, fontFamily: tokens.font.semiBold, color: tokens.color.text },
  subToggleDesc: { fontSize: 12, fontFamily: tokens.font.regular, color: tokens.color.textSec },

  // Section label
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    textTransform: "uppercase",
    marginBottom: 14,
  },

  // Boundary card
  boundaryCard: {
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    padding: 18,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  boundaryColumns: { flexDirection: "row", gap: 16 },
  boundaryCol: { flex: 1 },
  boundaryColTitle: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  boundaryItem: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
  boundaryMark: { fontSize: 12, fontFamily: tokens.font.bold },
  boundaryText: { fontSize: 12, fontFamily: tokens.font.regular, color: tokens.color.text },
  boundaryNote: {
    marginTop: 12,
    padding: 10,
    paddingHorizontal: 12,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.bgAlt,
  },
  boundaryNoteText: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    lineHeight: 18,
  },

  // Chat previews
  chatPreviewContainer: {
    backgroundColor: "#ECE5DD",
    borderRadius: tokens.radius.md,
    padding: 16,
    paddingHorizontal: 14,
  },
  chatLabel: {
    fontSize: 10,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  chatBold: { fontSize: 13, fontFamily: tokens.font.bold, color: "#303030", marginBottom: 4 },
  chatText: { fontSize: 13, fontFamily: tokens.font.regular, color: "#303030", lineHeight: 19 },
});
