import { useState } from "react";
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
import { GradientBar } from "./GradientBar";

const { height: SCREEN_H } = Dimensions.get("window");

const REASONS = [
  "Out of stock",
  "Price changed",
  "Cannot deliver",
  "Store closing",
  "Other reason",
] as const;

interface OrderSummary {
  product: string;
  variant: string;
  price: string;
}

interface Props {
  visible: boolean;
  orderSummary: OrderSummary;
  currentCancellationRate: number;
  riderAssigned: boolean;
  onCancel: (reason: string) => void;
  onClose: () => void;
}

export function SellerCancelSheet({
  visible,
  orderSummary,
  currentCancellationRate,
  riderAssigned,
  onCancel,
  onClose,
}: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedReason, setSelectedReason] = useState("");
  const { sheetStyle, backdropStyle, animateDismiss } = useBottomSheet(visible);

  const dismiss = () => {
    animateDismiss(() => {
      setStep(1);
      setSelectedReason("");
      onClose();
    });
  };

  const handleReasonSelect = (reason: string) => {
    setSelectedReason(reason);
    setStep(2);
  };

  const handleConfirmCancel = () => {
    animateDismiss(() => {
      setStep(1);
      onCancel(selectedReason);
      setSelectedReason("");
    });
  };

  const handleGoBack = () => {
    setStep(1);
    setSelectedReason("");
  };

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="none">
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={dismiss} />
        </Animated.View>

        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Handle */}
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>

          {step === 1 ? (
            <>
              {/* Step 1: Reason Selection */}
              <Text style={styles.title}>Why are you cancelling?</Text>

              {REASONS.map((reason, index) => (
                <Pressable
                  key={reason}
                  style={[
                    styles.reasonRow,
                    index < REASONS.length - 1 && styles.reasonRowBorder,
                  ]}
                  onPress={() => handleReasonSelect(reason)}
                >
                  <Text style={styles.reasonText}>{reason}</Text>
                  <View style={styles.chevron}>
                    <View style={[styles.chevronLine, styles.chevronTop]} />
                    <View style={[styles.chevronLine, styles.chevronBot]} />
                  </View>
                </Pressable>
              ))}
            </>
          ) : (
            <>
              {/* Step 2: Confirmation */}
              <Text style={styles.title}>Cancel this order?</Text>

              {/* Order summary mini-card */}
              <View style={styles.summaryCard}>
                <Text style={styles.summaryProduct}>{orderSummary.product}</Text>
                <Text style={styles.summaryVariant}>{orderSummary.variant}</Text>
                <Text style={styles.summaryPrice}>{orderSummary.price}</Text>
              </View>

              {/* Selected reason */}
              <View style={styles.reasonDisplay}>
                <Text style={styles.reasonDisplayLabel}>Reason</Text>
                <Text style={styles.reasonDisplayValue}>{selectedReason}</Text>
              </View>

              {/* Cancellation rate bar */}
              <View style={styles.rateSection}>
                <View style={styles.rateHeader}>
                  <Text style={styles.rateLabel}>Your cancellation rate</Text>
                  <Text style={styles.rateValue}>{currentCancellationRate}%</Text>
                </View>
                <GradientBar
                  value={currentCancellationRate}
                  thresholds={[2, 5]}
                  max={10}
                  inverse
                />
              </View>

              {/* Rider assigned warning */}
              {riderAssigned && (
                <View style={styles.riderWarning}>
                  <View style={styles.riderWarningStrip} />
                  <View style={styles.riderWarningBody}>
                    <Text style={styles.riderWarningText}>
                      A rider has already been assigned. Cancelling now may result in a penalty fee.
                    </Text>
                  </View>
                </View>
              )}

              {/* Action buttons */}
              <View style={styles.actions}>
                <Pressable style={styles.goBackButton} onPress={handleGoBack}>
                  <Text style={styles.goBackText}>Go Back</Text>
                </Pressable>
                <Pressable style={styles.confirmCancelButton} onPress={handleConfirmCancel}>
                  <Text style={styles.confirmCancelText}>Yes, Cancel</Text>
                </Pressable>
              </View>
            </>
          )}
        </Animated.View>
      </View>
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

  // Title
  title: {
    fontSize: 17,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 8,
  },

  // Reason rows (Step 1)
  reasonRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  reasonRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  reasonText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  chevron: {
    width: 10,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  chevronLine: {
    width: 8,
    height: 1.5,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
    position: "absolute",
  },
  chevronTop: {
    transform: [{ rotate: "45deg" }, { translateY: -2.5 }],
  },
  chevronBot: {
    transform: [{ rotate: "-45deg" }, { translateY: 2.5 }],
  },

  // Step 2: Summary card
  summaryCard: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    marginBottom: 16,
    marginTop: 8,
  },
  summaryProduct: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  summaryVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  summaryPrice: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    marginTop: 8,
  },

  // Reason display
  reasonDisplay: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    marginBottom: 16,
  },
  reasonDisplayLabel: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  reasonDisplayValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },

  // Rate section
  rateSection: { marginBottom: 16 },
  rateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  rateLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  rateValue: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    fontVariant: ["tabular-nums"],
  },

  // Rider warning
  riderWarning: {
    flexDirection: "row",
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.negativeSoft,
    overflow: "hidden",
    marginBottom: 20,
  },
  riderWarningStrip: {
    width: 3,
    backgroundColor: tokens.color.negative,
  },
  riderWarningBody: {
    flex: 1,
    padding: 12,
    paddingHorizontal: 14,
  },
  riderWarningText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.negative,
    lineHeight: 19,
  },

  // Actions
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  goBackButton: {
    flex: 1,
    height: 56,
    backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  goBackText: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  confirmCancelButton: {
    flex: 1,
    height: 56,
    borderWidth: 1.5,
    borderColor: tokens.color.negative,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  confirmCancelText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.negative,
  },
});
