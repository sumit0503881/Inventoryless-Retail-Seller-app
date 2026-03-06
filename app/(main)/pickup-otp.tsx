import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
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

function WaitTimer({ minutes, seconds: secs }: { minutes: number; seconds: number }) {
  const total = minutes * 60 + secs;
  const [time, setTime] = useState(total);

  useEffect(() => {
    const i = setInterval(() => setTime((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(time / 60);
  const s = time % 60;
  const pct = (time / total) * 100;

  return (
    <View>
      <View style={timerStyles.row}>
        <Text style={timerStyles.label}>Rider arriving in</Text>
        <Text style={timerStyles.time}>
          {m}:{s.toString().padStart(2, "0")}
        </Text>
      </View>
      <View style={timerStyles.track}>
        <View
          style={[timerStyles.fill, { width: `${pct}%` }]}
        />
      </View>
    </View>
  );
}

const timerStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  time: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    fontVariant: ["tabular-nums"],
    letterSpacing: -0.44,
  },
  track: {
    height: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.accent,
  },
});

export default function PickupOtp() {
  const router = useRouter();
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpEntered, setOtpEntered] = useState(false);

  const fadeTimer = useFadeIn(0.05);
  const fadeBadge = useFadeIn(0.08);
  const fadeRider = useFadeIn(0.12);
  const fadeProduct = useFadeIn(0.18);
  const fadeOtp = useFadeIn(0.24);
  const fadeInfo = useFadeIn(0.3);

  const handleOtpComplete = (_otp: string) => {
    setOtpEntered(true);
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
          <DetailTopBar title="Pickup Verification" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Timer */}
            <Animated.View style={[fadeTimer, { marginBottom: 24 }]}>
              <WaitTimer minutes={12} seconds={0} />
            </Animated.View>

            {/* Badge */}
            <Animated.View style={[fadeBadge, styles.badgeRow]}>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>AWAITING PICKUP</Text>
              </View>
            </Animated.View>

            {/* Rider info */}
            <Animated.View style={[fadeRider, styles.card]}>
              <Text style={styles.cardSectionLabel}>DELIVERY PARTNER</Text>
              <View style={styles.riderRow}>
                <View style={styles.riderAvatar}>
                  <Text style={styles.riderAvatarText}>R</Text>
                </View>
                <View style={styles.riderInfo}>
                  <Text style={styles.riderName}>Rajesh Kumar</Text>
                  <Text style={styles.riderCompany}>Shadowfax Logistics</Text>
                </View>
              </View>
              <View style={styles.cardDivider} />
              <View style={styles.riderDetailRow}>
                <Text style={styles.riderDetailLabel}>Vehicle</Text>
                <Text style={styles.riderDetailValue}>Two-wheeler</Text>
              </View>
              <View style={[styles.riderDetailRow, styles.riderDetailBorder]}>
                <Text style={styles.riderDetailLabel}>Contact</Text>
                <Text style={styles.riderDetailValue}>+91 98765 XXXXX</Text>
              </View>
            </Animated.View>

            {/* Product */}
            <Animated.View style={[fadeProduct, styles.card]}>
              <View style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>
                    Samsung Galaxy S24 Ultra
                  </Text>
                  <Text style={styles.productVariant}>
                    256GB · Titanium Black · Qty: 1
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* OTP verification */}
            <Animated.View style={[fadeOtp, { marginTop: 8 }]}>
              <Text style={styles.sectionLabel}>PICKUP VERIFICATION</Text>
              <Text style={styles.otpInstruction}>
                Ask the delivery partner for the 4-digit pickup OTP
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
                    Pickup verified. Package handed to delivery partner.
                  </Text>
                </View>
              )}

              <Text style={styles.helper}>
                Verify the OTP before handing over the package to the rider
              </Text>
            </Animated.View>

            {/* Info */}
            <Animated.View style={[fadeInfo, styles.infoBox]}>
              <Text style={styles.infoText}>
                Do not hand over the package without verifying the OTP. This
                protects you in case of disputes.
              </Text>
            </Animated.View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton
            disabled={!otpVerified}
            onPress={() => router.push("/(main)/delivery-tracking")}
          >
            {otpVerified ? "Track Delivery" : "Verify OTP to Continue"}
          </PrimaryButton>
          {!otpVerified && (
            <Text style={styles.ctaHelper}>
              Enter the rider's OTP to hand over the package
            </Text>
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
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 14,
  },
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
    backgroundColor: tokens.color.cautionSoft,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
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
  cardSectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  cardDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 14,
  },
  // Rider
  riderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  riderAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: tokens.color.bgAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  riderAvatarText: {
    fontSize: 20,
    fontFamily: tokens.font.bold,
    color: tokens.color.textSec,
  },
  riderInfo: { flex: 1 },
  riderName: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  riderCompany: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  riderDetailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  riderDetailBorder: {
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  riderDetailLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  riderDetailValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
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
  // OTP
  otpInstruction: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 14,
    marginTop: -6,
  },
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
  helper: {
    marginTop: 8,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 16,
  },
  // Info
  infoBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginBottom: 16,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 19.5,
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
});
