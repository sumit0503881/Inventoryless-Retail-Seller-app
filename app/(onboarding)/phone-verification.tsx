import { useState, useRef } from "react";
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
import { TopBar } from "../../src/components/TopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { OtpInput } from "../../src/components/OtpInput";
import { useCountdown } from "../../src/hooks/useCountdown";
import { useFadeIn } from "../../src/hooks/useFadeIn";

type ScreenState = "input" | "otp-sent" | "verifying" | "verified";

export default function PhoneVerification() {
  const router = useRouter();
  const [state, setState] = useState<ScreenState>("input");
  const [phone, setPhone] = useState("");
  const [phoneFocused, setPhoneFocused] = useState(false);
  const countdown = useCountdown(30);

  // Fade-in animations
  const fadeTitle = useFadeIn(0.05);
  const fadeSubtitle = useFadeIn(0.11);
  const fadeInput = useFadeIn(0.17);

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, "").slice(0, 10);
    if (digits.length > 5) {
      return `${digits.slice(0, 5)} ${digits.slice(5)}`;
    }
    return digits;
  };

  const phoneDigits = phone.replace(/\s/g, "");

  const handleSendOtp = () => {
    if (phoneDigits.length < 10) return;
    setState("otp-sent");
    countdown.start();
  };

  const handleOtpComplete = (_otp: string) => {
    setState("verifying");
    setTimeout(() => {
      setState("verified");
      setTimeout(() => {
        router.push("/(onboarding)/category-selection");
      }, 800);
    }, 1500);
  };

  const handleChange = () => {
    setState("input");
  };

  const handleResend = () => {
    countdown.start();
  };

  const getButtonLabel = () => {
    switch (state) {
      case "input":
        return "Send OTP";
      case "otp-sent":
        return "Verify OTP";
      case "verifying":
        return "Verifying...";
      case "verified":
        return "Continue";
    }
  };

  const isButtonDisabled = () => {
    switch (state) {
      case "input":
        return phoneDigits.length < 10;
      case "otp-sent":
        return true; // OTP auto-submits on 4th digit
      case "verifying":
        return true;
      case "verified":
        return false;
    }
  };

  const handleButtonPress = () => {
    switch (state) {
      case "input":
        handleSendOtp();
        break;
      case "verified":
        router.push("/(onboarding)/category-selection");
        break;
    }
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
          <TopBar
            step={1}
            total={7}
            onBack={() => router.canGoBack() && router.back()}
          />

          <View style={styles.content}>
            {/* Title */}
            <Animated.View style={fadeTitle}>
              <Text style={styles.title}>Verify your{"\n"}phone number</Text>
            </Animated.View>

            {/* Subtitle */}
            <Animated.View style={fadeSubtitle}>
              <Text style={styles.subtitle}>
                We'll send an OTP to confirm your number
              </Text>
            </Animated.View>

            {/* STATE: input */}
            {state === "input" && (
              <Animated.View style={fadeInput}>
                <Text style={styles.sectionLabel}>PHONE NUMBER</Text>
                <View
                  style={[
                    styles.phoneInputContainer,
                    phoneFocused && styles.phoneInputFocused,
                  ]}
                >
                  <Text style={styles.phonePrefix}>+91</Text>
                  <TextInput
                    style={styles.phoneInput}
                    value={phone}
                    onChangeText={(text) => setPhone(formatPhone(text))}
                    onFocus={() => setPhoneFocused(true)}
                    onBlur={() => setPhoneFocused(false)}
                    placeholder="98765 43210"
                    placeholderTextColor={tokens.color.textTer}
                    keyboardType="number-pad"
                    maxLength={11} // 10 digits + 1 space
                  />
                </View>
              </Animated.View>
            )}

            {/* STATE: otp-sent / verifying */}
            {(state === "otp-sent" || state === "verifying") && (
              <View>
                {/* Phone display with Change link */}
                <View style={styles.phoneDisplay}>
                  <Text style={styles.phoneDisplayText}>
                    +91 {phone}
                  </Text>
                  <Pressable onPress={handleChange}>
                    <Text style={styles.changeLink}>Change</Text>
                  </Pressable>
                </View>

                <Text style={styles.sectionLabel}>ENTER OTP</Text>
                <OtpInput
                  length={4}
                  onComplete={handleOtpComplete}
                />

                {/* Timer / Resend */}
                <View style={styles.timerContainer}>
                  {countdown.isActive ? (
                    <Text style={styles.timerText}>
                      Resend in {countdown.formatted}
                    </Text>
                  ) : countdown.isExpired ? (
                    <Pressable onPress={handleResend}>
                      <Text style={styles.resendLink}>Resend OTP</Text>
                    </Pressable>
                  ) : null}
                </View>
              </View>
            )}

            {/* STATE: verified */}
            {state === "verified" && (
              <View style={styles.successCard}>
                <Text style={styles.successText}>
                  Phone number verified
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Sticky CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton
            disabled={isButtonDisabled()}
            onPress={handleButtonPress}
          >
            {getButtonLabel()}
          </PrimaryButton>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.bg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 32,
    letterSpacing: -0.84,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
    lineHeight: 22.5,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 14,
    marginTop: 32,
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.card,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
  },
  phoneInputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  phonePrefix: {
    fontSize: 18,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textTer,
    marginRight: 8,
  },
  phoneInput: {
    flex: 1,
    fontSize: 18,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  phoneDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 32,
    marginBottom: 8,
  },
  phoneDisplayText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  changeLink: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  timerContainer: {
    alignItems: "center",
    marginTop: 24,
  },
  timerText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
    fontVariant: ["tabular-nums"],
  },
  resendLink: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  successCard: {
    marginTop: 32,
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: `${tokens.color.positive}18`,
  },
  successText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
    lineHeight: 21,
  },
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 36,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
});
