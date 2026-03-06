import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { tokens } from "../tokens";

const { height: SCREEN_H } = Dimensions.get("window");

interface RebidOrder {
  id: string;
  product: string;
  variant: string;
  currentBest: number;
  lastBid: number;
  timerMin: number;
  timerSec: number;
}

interface Props {
  order: RebidOrder;
  visible: boolean;
  onSubmit: (price: string) => void;
  onClose: () => void;
}

export function RebidSheet({ order, visible, onSubmit, onClose }: Props) {
  const [price, setPrice] = useState("");
  const translateY = useSharedValue(SCREEN_H);
  const backdropOpacity = useSharedValue(0);

  const numPrice = parseInt(price.replace(/,/g, "")) || 0;
  const platformFee = Math.round(numPrice * 0.02);
  const logistics = 150;
  const earnings = numPrice - platformFee - logistics;

  const formatINR = (n: number) =>
    n <= 0 ? "₹0" : "₹" + n.toLocaleString("en-IN");

  // Timer
  const [time, setTime] = useState(order.timerMin * 60 + order.timerSec);
  useEffect(() => {
    if (!visible) return;
    const i = setInterval(() => setTime((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(i);
  }, [visible]);
  const timerM = Math.floor(time / 60);
  const timerS = time % 60;

  useEffect(() => {
    if (visible) {
      setPrice("");
      setTime(order.timerMin * 60 + order.timerSec);
      backdropOpacity.value = withTiming(1, { duration: 300 });
      translateY.value = withTiming(0, {
        duration: 400,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      });
    } else {
      backdropOpacity.value = withTiming(0, { duration: 300 });
      translateY.value = withTiming(SCREEN_H, { duration: 300 });
    }
  }, [visible]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const dismiss = (action: "submit" | "cancel") => {
    translateY.value = withTiming(SCREEN_H, { duration: 300 });
    backdropOpacity.value = withTiming(0, { duration: 300 });
    setTimeout(() => {
      if (action === "submit") onSubmit(price);
      else onClose();
    }, 300);
  };

  const quickPrices = [
    { label: `-₹500`, value: String(order.currentBest - 500) },
    { label: `-₹1,000`, value: String(order.currentBest - 1000) },
    { label: `-₹2,000`, value: String(order.currentBest - 2000) },
  ];

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Animated.View style={[styles.backdrop, backdropStyle]} />

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Handle */}
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>

          <ScrollView bounces={false} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            {/* Header */}
            <View style={styles.headerSection}>
              <Text style={styles.rebidLabel}>REBID</Text>
              <Text style={styles.productName}>{order.product}</Text>
              <Text style={styles.productVariant}>{order.variant}</Text>
            </View>

            {/* Info boxes */}
            <View style={styles.infoRow}>
              <View style={styles.infoBox}>
                <Text style={styles.infoBoxLabel}>Beat this</Text>
                <Text style={styles.infoBoxValue}>
                  {formatINR(order.currentBest)}
                </Text>
              </View>
              <View style={[styles.infoBox, styles.infoBoxRight]}>
                <Text style={styles.infoBoxLabel}>Your last bid</Text>
                <Text style={styles.infoBoxValueStruck}>
                  {formatINR(order.lastBid)}
                </Text>
              </View>
            </View>

            {/* Quick bid buttons */}
            <View style={styles.quickBidRow}>
              {quickPrices.map((qb) => {
                const active = price === qb.value;
                return (
                  <Pressable
                    key={qb.label}
                    onPress={() => setPrice(qb.value)}
                    style={[styles.quickBidPill, active && styles.quickBidPillActive]}
                  >
                    <Text style={[styles.quickBidText, active && styles.quickBidTextActive]}>
                      {qb.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Custom price input */}
            <View style={styles.priceInput}>
              <Text style={styles.pricePrefix}>₹</Text>
              <TextInput
                style={styles.priceField}
                value={price}
                onChangeText={(t) => setPrice(t.replace(/[^0-9,]/g, ""))}
                placeholder="Your price"
                placeholderTextColor={tokens.color.textTer}
                keyboardType="number-pad"
              />
            </View>

            {/* Earnings preview */}
            {numPrice > 0 && (
              <View style={styles.earningsCard}>
                <Text style={styles.earningsLabel}>You earn</Text>
                <Text style={styles.earningsValue}>
                  {formatINR(earnings > 0 ? earnings : 0)}
                </Text>
              </View>
            )}

            {/* Actions */}
            <Pressable
              style={[
                styles.submitButton,
                numPrice <= 0 && styles.submitButtonDisabled,
              ]}
              onPress={() => numPrice > 0 && dismiss("submit")}
              disabled={numPrice <= 0}
            >
              <Text
                style={[
                  styles.submitText,
                  numPrice <= 0 && styles.submitTextDisabled,
                ]}
              >
                Place Rebid
              </Text>
            </Pressable>

            {/* Time remaining */}
            <Text style={styles.timeRemaining}>
              {timerM}:{timerS.toString().padStart(2, "0")} remaining
            </Text>

            <View style={{ height: 16 }} />
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: SCREEN_H * 0.85,
  },
  handleRow: {
    alignItems: "center",
    marginBottom: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: tokens.color.border,
  },
  // Header
  headerSection: {
    marginBottom: 20,
  },
  rebidLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.outbid,
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 8,
  },
  productName: {
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // Info boxes
  infoRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  infoBox: {
    flex: 1,
    padding: 14,
    backgroundColor: tokens.color.outbidSoft,
    borderRadius: 14,
  },
  infoBoxRight: {},
  infoBoxLabel: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
    marginBottom: 4,
  },
  infoBoxValue: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  infoBoxValueStruck: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textDecorationLine: "line-through",
  },
  // Quick bid
  quickBidRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  quickBidPill: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
    alignItems: "center",
    justifyContent: "center",
  },
  quickBidPillActive: {
    borderColor: tokens.color.outbid,
    backgroundColor: tokens.color.outbidSoft,
  },
  quickBidText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  quickBidTextActive: {
    color: tokens.color.outbid,
  },
  // Price input
  priceInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 64,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.outbidSoft,
    borderWidth: 2,
    borderColor: tokens.color.outbid,
    borderRadius: 18,
    marginBottom: 12,
  },
  pricePrefix: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    marginRight: 4,
  },
  priceField: {
    flex: 1,
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
    padding: 0,
  },
  // Earnings
  earningsCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: 14,
    marginBottom: 20,
  },
  earningsLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
  },
  earningsValue: {
    fontSize: 18,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
  },
  // Submit
  submitButton: {
    height: 56,
    backgroundColor: tokens.color.outbid,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  submitButtonDisabled: {
    backgroundColor: tokens.color.bgAlt,
  },
  submitText: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  submitTextDisabled: {
    color: tokens.color.textTer,
  },
  timeRemaining: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
});
