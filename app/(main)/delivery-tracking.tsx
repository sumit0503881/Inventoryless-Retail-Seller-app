import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { OtpInput } from "../../src/components/OtpInput";
import { useFadeIn } from "../../src/hooks/useFadeIn";

interface TimelineStep {
  label: string;
  time: string;
  done: boolean;
}

const TIMELINE: TimelineStep[] = [
  { label: "Order accepted", time: "10:30 AM", done: true },
  { label: "Packed", time: "10:52 AM", done: true },
  { label: "Out for delivery", time: "11:15 AM", done: true },
  { label: "Delivered", time: "\u2014", done: false },
];

export default function DeliveryTracking() {
  const router = useRouter();
  const [isSelfDelivery] = useState(true);

  // IMEI entry (moved here from pack-order per v2 spec)
  const [imei, setImei] = useState("");
  const [imeiFocused, setImeiFocused] = useState(false);

  // Buyer OTP verification
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpEntered, setOtpEntered] = useState(false);

  // Open box video
  const [videoRecorded, setVideoRecorded] = useState(false);

  const fadeBadge = useFadeIn(0.05);
  const fadeProduct = useFadeIn(0.1);
  const fadeAddress = useFadeIn(0.15);
  const fadeTimeline = useFadeIn(0.2);
  const fadeImei = useFadeIn(0.26);
  const fadeOtp = useFadeIn(0.32);
  const fadeVideo = useFadeIn(0.38);
  const fadeEta = useFadeIn(0.44);

  const canMarkDelivered = imei.length >= 15 && otpVerified;

  const handleOtpComplete = (_otp: string) => {
    setOtpEntered(true);
    // Simulate OTP verification
    setTimeout(() => {
      setOtpVerified(true);
    }, 800);
  };

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <DetailTopBar title="Delivery" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Status badge */}
            <Animated.View style={[fadeBadge, styles.badgeRow]}>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>OUT FOR DELIVERY</Text>
              </View>
            </Animated.View>

            {/* Product card */}
            <Animated.View style={[fadeProduct, styles.card]}>
              <View style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
                  <Text style={styles.productVariant}>
                    256GB · Titanium Black · Qty: 1
                  </Text>
                </View>
                <Text style={styles.productPrice}>{"\u20B9"}1,29,999</Text>
              </View>
            </Animated.View>

            {/* Delivery address */}
            <Animated.View style={[fadeAddress, styles.card]}>
              <Text style={styles.sectionLabel}>DELIVER TO</Text>
              <Text style={styles.addressLine1}>
                Flat 402, Tower B, The Palm Springs
              </Text>
              <Text style={styles.addressLine2}>
                Sector 45, Gurgaon, Haryana 122003
              </Text>
              <View style={styles.distancePill}>
                <Text style={styles.distanceText}>2.3 km away</Text>
              </View>
            </Animated.View>

            {/* Timeline */}
            <Animated.View style={[fadeTimeline, { marginTop: 8 }]}>
              <Text style={styles.sectionLabel}>DELIVERY PROGRESS</Text>
              <View style={styles.timeline}>
                {TIMELINE.map((step, i) => {
                  const isLast = i === TIMELINE.length - 1;
                  const circleColor = step.done
                    ? step.label === "Out for delivery"
                      ? tokens.color.positive
                      : tokens.color.accent
                    : tokens.color.border;

                  return (
                    <View key={i} style={styles.timelineStep}>
                      {/* Circle + Line column */}
                      <View style={styles.timelineLeft}>
                        <View
                          style={[
                            styles.timelineCircle,
                            step.done
                              ? { backgroundColor: circleColor }
                              : { borderWidth: 2, borderColor: tokens.color.border },
                          ]}
                        />
                        {!isLast && (
                          <View
                            style={[
                              styles.timelineLine,
                              {
                                backgroundColor: TIMELINE[i + 1].done
                                  ? tokens.color.accent
                                  : tokens.color.border,
                              },
                            ]}
                          />
                        )}
                      </View>

                      {/* Content */}
                      <View style={styles.timelineContent}>
                        <Text
                          style={[
                            styles.timelineLabel,
                            !step.done && styles.timelineLabelPending,
                          ]}
                        >
                          {step.label}
                        </Text>
                        <Text style={styles.timelineTime}>{step.time}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </Animated.View>

            {/* IMEI entry — at delivery stage per v2 spec */}
            {isSelfDelivery && (
              <Animated.View style={[fadeImei, { marginTop: 8 }]}>
                <Text style={styles.sectionLabel}>PRODUCT VERIFICATION</Text>
                <Text style={styles.fieldLabel}>IMEI / Serial number</Text>
                <View style={[styles.input, imeiFocused && styles.inputFocused]}>
                  <TextInput
                    style={styles.inputText}
                    value={imei}
                    onChangeText={(t) => setImei(t.replace(/[^0-9]/g, "").slice(0, 15))}
                    onFocus={() => setImeiFocused(true)}
                    onBlur={() => setImeiFocused(false)}
                    placeholder="Enter 15-digit IMEI"
                    placeholderTextColor={tokens.color.textTer}
                    keyboardType="number-pad"
                    maxLength={15}
                  />
                </View>
                <Text style={styles.helper}>
                  Enter IMEI at delivery for buyer warranty registration
                </Text>
              </Animated.View>
            )}

            {/* Buyer OTP verification — at delivery stage */}
            {isSelfDelivery && (
              <Animated.View style={[fadeOtp, { marginTop: 24 }]}>
                <Text style={styles.sectionLabel}>BUYER VERIFICATION</Text>
                <Text style={styles.fieldLabel}>
                  Enter the 4-digit OTP shared by the buyer
                </Text>

                {!otpVerified ? (
                  <View style={styles.otpContainer}>
                    <OtpInput length={4} onComplete={handleOtpComplete} />
                    {otpEntered && !otpVerified && (
                      <Text style={styles.otpVerifying}>Verifying...</Text>
                    )}
                  </View>
                ) : (
                  <View style={styles.otpSuccess}>
                    <Text style={styles.otpSuccessText}>
                      Buyer identity verified
                    </Text>
                  </View>
                )}

                <Text style={styles.helper}>
                  Ask the buyer for the OTP they received to confirm delivery
                </Text>
              </Animated.View>
            )}

            {/* Open box video — at delivery */}
            {isSelfDelivery && (
              <Animated.View style={[fadeVideo, { marginTop: 24 }]}>
                <Text style={styles.sectionLabel}>OPEN BOX DELIVERY</Text>
                <Text style={styles.fieldLabel}>
                  Record an unboxing video with the buyer as proof of delivery
                </Text>

                {!videoRecorded ? (
                  <Pressable
                    style={styles.videoButton}
                    onPress={() => setVideoRecorded(true)}
                  >
                    <View style={styles.videoIconCircle}>
                      <View style={styles.videoTriangle} />
                    </View>
                    <View style={styles.videoButtonInfo}>
                      <Text style={styles.videoButtonTitle}>
                        Record open box video
                      </Text>
                      <Text style={styles.videoButtonDesc}>
                        Tap to start recording with your camera
                      </Text>
                    </View>
                  </Pressable>
                ) : (
                  <View style={styles.videoSuccess}>
                    <Text style={styles.videoSuccessText}>
                      Video recorded successfully
                    </Text>
                    <Text style={styles.videoSuccessHelper}>
                      Will be uploaded as proof of delivery
                    </Text>
                  </View>
                )}

                <Text style={styles.helper}>
                  Open box videos protect both you and the buyer in case of
                  disputes
                </Text>
              </Animated.View>
            )}

            {/* ETA */}
            <Animated.View style={[fadeEta, styles.etaCard]}>
              <Text style={styles.etaLabel}>Estimated delivery</Text>
              <Text style={styles.etaTime}>By 2:30 PM</Text>
            </Animated.View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          {isSelfDelivery ? (
            <>
              <PrimaryButton
                disabled={!canMarkDelivered}
                onPress={() => router.push("/(main)/delivered-success")}
              >
                Mark as Delivered
              </PrimaryButton>
              {!canMarkDelivered && (
                <Text style={styles.ctaHelper}>
                  Enter IMEI and verify buyer OTP to complete delivery
                </Text>
              )}
            </>
          ) : (
            <Pressable style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>
                Contact delivery partner
              </Text>
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },
  // Badge
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.positiveSoft,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
    letterSpacing: 0.44,
    textTransform: "uppercase",
  },
  orderId: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  // Card
  card: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  // Product
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  productInfo: { flex: 1 },
  productName: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  productPrice: {
    fontSize: 17,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  // Address
  addressLine1: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    lineHeight: 22,
  },
  addressLine2: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 2,
    lineHeight: 20,
  },
  distancePill: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
  },
  distanceText: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  // Timeline
  timeline: { marginBottom: 24 },
  timelineStep: {
    flexDirection: "row",
    minHeight: 56,
  },
  timelineLeft: {
    width: 24,
    alignItems: "center",
  },
  timelineCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
    marginBottom: 4,
    borderRadius: 1,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 16,
  },
  timelineLabel: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    lineHeight: 20,
  },
  timelineLabelPending: {
    color: tokens.color.textTer,
  },
  timelineTime: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // IMEI input
  fieldLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 7,
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
  },
  inputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  inputText: {
    flex: 1,
    fontSize: 16,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    letterSpacing: 0.8,
    padding: 0,
  },
  helper: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  // OTP
  otpContainer: {
    marginTop: 4,
  },
  otpVerifying: {
    textAlign: "center",
    marginTop: 12,
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  otpSuccess: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: `${tokens.color.positive}18`,
  },
  otpSuccessText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
    lineHeight: 21,
  },
  // ETA
  etaCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.accentSoft,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 16,
  },
  etaLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    marginBottom: 4,
  },
  etaTime: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
  },
  // CTA
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 36,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  ctaHelper: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  secondaryButton: {
    height: 60,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.card,
  },
  secondaryButtonText: {
    fontSize: 17,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  // Open box video
  videoButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.card,
    gap: 14,
  },
  videoIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  videoTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: tokens.color.accent,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
    marginLeft: 3,
  },
  videoButtonInfo: { flex: 1 },
  videoButtonTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  videoButtonDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  videoSuccess: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: `${tokens.color.positive}18`,
  },
  videoSuccessText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
  },
  videoSuccessHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.positive,
    marginTop: 2,
  },
});
