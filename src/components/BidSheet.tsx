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

interface BidOrder {
  id: string;
  product: string;
  variant: string;
  price: string;
  bestBid: number;
  sellers: number;
}

interface Props {
  order: BidOrder;
  visible: boolean;
  onSubmit: (price: string) => void;
  onClose: () => void;
}

export function BidSheet({ order, visible, onSubmit, onClose }: Props) {
  const [price, setPrice] = useState("");
  const [selectedOffer, setSelectedOffer] = useState("");
  const translateY = useSharedValue(SCREEN_H);
  const backdropOpacity = useSharedValue(0);

  const numPrice = parseInt(price.replace(/,/g, "")) || 0;
  const isCompetitive = numPrice > 0 && numPrice <= order.bestBid;
  const platformFee = Math.round(numPrice * 0.02);
  const logistics = 150;
  const earnings = numPrice - platformFee - logistics;

  const formatINR = (n: number) =>
    n <= 0 ? "₹0" : "₹" + n.toLocaleString("en-IN");

  useEffect(() => {
    if (visible) {
      setPrice("");
      setSelectedOffer("");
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
          {/* Product */}
          <View style={styles.productSection}>
            <Text style={styles.productName}>{order.product}</Text>
            <Text style={styles.productVariant}>{order.variant}</Text>
          </View>

          {/* Best bid reference */}
          <View style={styles.bestBidRow}>
            <Text style={styles.bestBidLabel}>Beat this</Text>
            <Text style={styles.bestBidValue}>
              ₹{order.bestBid?.toLocaleString("en-IN")}
            </Text>
          </View>

          {/* Price input */}
          <View style={styles.priceInput}>
            <Text style={styles.pricePrefix}>₹</Text>
            <TextInput
              style={styles.priceField}
              value={price}
              onChangeText={(t) => setPrice(t.replace(/[^0-9,]/g, ""))}
              placeholder="Your price"
              placeholderTextColor={tokens.color.textTer}
              keyboardType="number-pad"
              autoFocus
            />
          </View>

          {/* Quick bid buttons */}
          <View style={styles.quickBidRow}>
            {[
              { label: "Match best", value: String(order.bestBid) },
              { label: "-₹500", value: String(order.bestBid - 500) },
              { label: "-₹1,000", value: String(order.bestBid - 1000) },
            ].map((qb) => {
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

          {/* Competitive indicator */}
          {numPrice > 0 && (
            <Text
              style={[
                styles.competitive,
                { color: isCompetitive ? tokens.color.positive : tokens.color.caution },
              ]}
            >
              {isCompetitive
                ? "Competitive — likely to win"
                : "Above current best bid"}
            </Text>
          )}

          {/* Earnings preview */}
          {numPrice > 0 && (
            <View style={styles.earningsCard}>
              <Text style={styles.earningsLabel}>You earn</Text>
              <Text style={styles.earningsValue}>
                {formatINR(earnings > 0 ? earnings : 0)}
              </Text>
            </View>
          )}

          {/* Offer attach */}
          <View style={styles.offerSection}>
            <Text style={styles.offerLabel}>ATTACH AN OFFER</Text>
            <View style={styles.offerRow}>
              {[
                { id: "guard", label: "Free screen guard" },
                { id: "cover", label: "Free back cover" },
                { id: "earphones", label: "Free earphones" },
              ].map((offer) => {
                const active = selectedOffer === offer.id;
                return (
                  <Pressable
                    key={offer.id}
                    onPress={() => setSelectedOffer(active ? "" : offer.id)}
                    style={[styles.offerPill, active && styles.offerPillActive]}
                  >
                    <Text style={[styles.offerPillText, active && styles.offerPillTextActive]}>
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

          {/* Actions */}
          <View style={styles.actions}>
            <Pressable
              style={styles.cancelButton}
              onPress={() => dismiss("cancel")}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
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
                Place Bid
              </Text>
            </Pressable>
          </View>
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
  // Handle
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
  // Product
  productSection: {
    marginBottom: 20,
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
  // Best bid
  bestBidRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: 14,
    marginBottom: 16,
  },
  bestBidLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  bestBidValue: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  // Price input
  priceInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 64,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.accentSoft,
    borderWidth: 2,
    borderColor: tokens.color.accent,
    borderRadius: 18,
    marginBottom: 8,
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
  // Quick bid
  quickBidRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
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
  // Competitive
  competitive: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    marginBottom: 16,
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
  // Offer
  offerSection: {
    marginBottom: 16,
  },
  offerLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 10,
  },
  offerRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  offerPill: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 9999,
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
    borderRadius: 10,
  },
  offerAttachedText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
  },
  // Actions
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingBottom: 16,
  },
  cancelButton: {
    height: 56,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  submitButton: {
    flex: 1,
    height: 56,
    backgroundColor: tokens.color.accent,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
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
});
