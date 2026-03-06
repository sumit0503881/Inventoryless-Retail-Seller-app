import { useState, useCallback } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
  Dimensions,
} from "react-native";
import Animated from "react-native-reanimated";
import { tokens } from "../tokens";
import { useBottomSheet } from "../hooks/useBottomSheet";

const { height: SCREEN_H } = Dimensions.get("window");

interface ReassignedOrder {
  id: string;
  product: string;
  variant: string;
  price: string;
  payment: string;
  distance: string;
  platformFee: string;
  youReceive: string;
}

interface Props {
  order: ReassignedOrder;
  visible: boolean;
  onAccept: (delivery: "rider" | "self") => void;
  onDecline: () => void;
}

export function ReassignedOverlay({ order, visible, onAccept, onDecline }: Props) {
  const [delivery, setDelivery] = useState<"rider" | "self">("rider");
  const { sheetStyle, backdropStyle, animateDismiss } = useBottomSheet(visible);

  const dismiss = useCallback(
    (action: "accept" | "decline") => {
      animateDismiss(() => {
        if (action === "accept") onAccept(delivery);
        else onDecline();
      });
    },
    [onAccept, onDecline, delivery, animateDismiss],
  );

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]} />

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Purple gradient header */}
          <View style={styles.header}>
            <View style={styles.badgePill}>
              <Text style={styles.badgeText}>Reassigned Order</Text>
            </View>
            <Text style={styles.headerProduct}>{order.product}</Text>
            <Text style={styles.headerVariant}>{order.variant}</Text>
          </View>

          <View style={styles.body}>
            {/* Price + Payment row */}
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.infoLabel}>Price</Text>
                <Text style={styles.priceValue}>{order.price}</Text>
              </View>
              <View style={styles.infoRight}>
                <Text style={styles.infoLabel}>Payment</Text>
                <Text style={styles.paymentValue}>{order.payment}</Text>
              </View>
            </View>

            {/* Distance + Platform fee row */}
            <View style={[styles.infoRow, styles.infoRowBorder]}>
              <View>
                <Text style={styles.infoLabel}>Distance</Text>
                <Text style={styles.detailValue}>{order.distance}</Text>
              </View>
              <View style={styles.infoRight}>
                <Text style={styles.infoLabel}>Platform fee</Text>
                <Text style={styles.detailValue}>{order.platformFee}</Text>
              </View>
            </View>

            {/* Earnings card */}
            <View style={styles.earningsCard}>
              <Text style={styles.earningsLabel}>You receive</Text>
              <Text style={styles.earningsValue}>{order.youReceive}</Text>
            </View>

            {/* Logistics toggle */}
            <View style={styles.deliverySection}>
              <Text style={styles.deliverySectionLabel}>DELIVERY</Text>
              <View style={styles.deliveryRow}>
                <Pressable
                  style={[styles.deliveryPill, delivery === "rider" && styles.deliveryPillActive]}
                  onPress={() => setDelivery("rider")}
                >
                  <Text style={[styles.deliveryText, delivery === "rider" && styles.deliveryTextActive]}>
                    Need rider
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.deliveryPill, delivery === "self" && styles.deliveryPillActive]}
                  onPress={() => setDelivery("self")}
                >
                  <Text style={[styles.deliveryText, delivery === "self" && styles.deliveryTextActive]}>
                    Self delivery
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Pack immediately warning */}
            <View style={styles.warningBox}>
              <Text style={styles.warningTitle}>Pack immediately</Text>
              <Text style={styles.warningDesc}>
                Rider arriving in ~30 min. Start packing as soon as you accept.
              </Text>
            </View>

            {/* Action buttons */}
            <View style={styles.actions}>
              <Pressable style={styles.declineButton} onPress={() => dismiss("decline")}>
                <Text style={styles.declineText}>Decline</Text>
              </Pressable>
              <Pressable style={styles.acceptButton} onPress={() => dismiss("accept")}>
                <Text style={styles.acceptText}>Accept & Pack</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "flex-end" },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheet: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
    maxHeight: SCREEN_H * 0.9,
  },

  // Header — purple gradient (simulated with solid purple-blue)
  header: {
    backgroundColor: tokens.color.outbid,
    paddingTop: 24,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  badgePill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
    textTransform: "uppercase",
    letterSpacing: 0.66,
  },
  headerProduct: {
    fontSize: 20,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.textOn,
    letterSpacing: -0.4,
  },
  headerVariant: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },

  // Body
  body: {
    padding: 18,
    paddingHorizontal: 24,
  },

  // Info rows
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  infoRowBorder: {
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.borderLight,
  },
  infoRight: { alignItems: "flex-end" },
  infoLabel: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.44,
  },
  priceValue: {
    fontSize: 22,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    fontVariant: ["tabular-nums"],
    marginTop: 2,
  },
  paymentValue: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    marginTop: 4,
  },
  detailValue: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginTop: 2,
  },

  // Earnings
  earningsCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.sm,
    marginTop: 14,
    marginBottom: 14,
  },
  earningsLabel: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.positive,
  },
  earningsValue: {
    fontSize: 20,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.positive,
    fontVariant: ["tabular-nums"],
  },

  // Delivery toggle
  deliverySection: { marginBottom: 14 },
  deliverySectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.44,
    marginBottom: 8,
  },
  deliveryRow: { flexDirection: "row", gap: 8 },
  deliveryPill: {
    flex: 1,
    height: 42,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  deliveryPillActive: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  deliveryText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  deliveryTextActive: {
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },

  // Pack immediately warning
  warningBox: {
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.cautionSoft,
    borderRadius: tokens.radius.sm,
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.caution,
    marginBottom: 20,
  },
  warningTitle: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
    marginBottom: 4,
  },
  warningDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    lineHeight: 19.5,
  },

  // Actions
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingBottom: 20,
  },
  declineButton: {
    flex: 0.4,
    height: 52,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  declineText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  acceptButton: {
    flex: 0.6,
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  acceptText: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
});
