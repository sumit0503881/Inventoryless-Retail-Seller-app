import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import Animated from "react-native-reanimated";
import { tokens } from "../tokens";
import { useBottomSheet } from "../hooks/useBottomSheet";

const { height: SCREEN_H } = Dimensions.get("window");

const DELIVERY_OPTIONS = [
  { id: "same", label: "Same day" },
  { id: "next", label: "Next day" },
  { id: "2-3", label: "2-3 days" },
] as const;

interface Product {
  name: string;
  variant: string;
  cataloguePrice?: number;
}

interface Props {
  visible: boolean;
  product: Product;
  onConfirm: (price: number, deliveryTime: string) => void;
  onClose: () => void;
}

export function StockCheckPriceSheet({
  visible,
  product,
  onConfirm,
  onClose,
}: Props) {
  const [price, setPrice] = useState(
    product.cataloguePrice ? String(product.cataloguePrice) : "",
  );
  const [deliveryTime, setDeliveryTime] = useState("next");
  const { sheetStyle, backdropStyle, animateDismiss } = useBottomSheet(visible);

  const numPrice = parseInt(price.replace(/,/g, "")) || 0;
  const canConfirm = numPrice > 0;

  const dismiss = () => {
    animateDismiss(() => {
      onClose();
    });
  };

  const handleConfirm = () => {
    if (!canConfirm) return;
    animateDismiss(() => {
      const selectedLabel =
        DELIVERY_OPTIONS.find((o) => o.id === deliveryTime)?.label ?? "Next day";
      onConfirm(numPrice, selectedLabel);
    });
  };

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={dismiss} />
        </Animated.View>

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Handle */}
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>

          {/* Product info */}
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productVariant}>{product.variant}</Text>

          {/* Price input */}
          <View style={[styles.priceInput, canConfirm && styles.priceInputActive]}>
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

          {/* Delivery time */}
          <Text style={styles.deliveryLabel}>DELIVERY TIME</Text>
          <View style={styles.pillRow}>
            {DELIVERY_OPTIONS.map((opt) => {
              const active = deliveryTime === opt.id;
              return (
                <Pressable
                  key={opt.id}
                  onPress={() => setDeliveryTime(opt.id)}
                  style={[styles.pill, active && styles.pillActive]}
                >
                  <View style={styles.radio}>
                    {active && <View style={styles.radioInner} />}
                  </View>
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Confirm button */}
          <Pressable
            style={[styles.confirmButton, canConfirm ? styles.confirmActive : styles.confirmDisabled]}
            onPress={handleConfirm}
            disabled={!canConfirm}
          >
            <Text style={[styles.confirmText, !canConfirm && styles.confirmTextDisabled]}>
              Confirm Availability
            </Text>
          </Pressable>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "flex-end" },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    backgroundColor: tokens.color.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: SCREEN_H * 0.85,
  },

  // Handle
  handleRow: { alignItems: "center", marginBottom: 20 },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: tokens.color.border,
  },

  // Product
  productName: {
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 3,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 20,
  },

  // Price input
  priceInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    paddingHorizontal: 18,
    borderWidth: 2,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
    marginBottom: 24,
  },
  priceInputActive: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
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

  // Delivery time
  deliveryLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 12,
  },
  pillRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 28,
  },
  pill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
  },
  pillActive: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: tokens.color.accent,
  },
  pillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  pillTextActive: {
    color: tokens.color.accent,
  },

  // Confirm button
  confirmButton: {
    height: 56,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmActive: {
    backgroundColor: tokens.color.positive,
  },
  confirmDisabled: {
    backgroundColor: tokens.color.bgAlt,
  },
  confirmText: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  confirmTextDisabled: {
    color: tokens.color.textTer,
  },
});
