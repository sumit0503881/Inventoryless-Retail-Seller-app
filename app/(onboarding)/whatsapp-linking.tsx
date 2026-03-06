import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { TopBar } from "../../src/components/TopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SmallButton } from "../../src/components/SmallButton";
import { InfoCard } from "../../src/components/InfoCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

type LinkState = "input" | "linking" | "linked";

export default function WhatsAppLinking() {
  const router = useRouter();

  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [numberFocused, setNumberFocused] = useState(false);
  const [useSameNumber, setUseSameNumber] = useState(false);
  const [linkState, setLinkState] = useState<LinkState>("input");

  const fadeTitle = useFadeIn(0.05);
  const fadeSubtitle = useFadeIn(0.11);
  const fadeInput = useFadeIn(0.17);
  const fadeFeatures = useFadeIn(0.24);

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, "").slice(0, 10);
    if (digits.length > 5) {
      return `${digits.slice(0, 5)} ${digits.slice(5)}`;
    }
    return digits;
  };

  const phoneDigits = whatsappNumber.replace(/\s/g, "");

  const handleUseSame = () => {
    setUseSameNumber(true);
    setWhatsappNumber("98765 43210");
  };

  const handleConnect = () => {
    setLinkState("linking");
    setTimeout(() => {
      setLinkState("linked");
    }, 1200);
  };

  const FEATURES = [
    { title: "New order alerts", description: "Get notified instantly when a new order or bid request comes in" },
    { title: "Status updates", description: "Receive packing reminders, delivery confirmations, and settlement updates" },
    { title: "Daily summary", description: "End-of-day report with orders, revenue, and pending actions" },
  ];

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
          <TopBar step={7} total={7} onBack={() => router.back()} />

          <View style={styles.content}>
            <Animated.View style={fadeTitle}>
              <Text style={styles.title}>Connect{"\n"}WhatsApp</Text>
            </Animated.View>

            <Animated.View style={fadeSubtitle}>
              <Text style={styles.subtitle}>
                Get order alerts, status updates, and daily summaries directly on
                WhatsApp. Never miss an order again.
              </Text>
            </Animated.View>

            {/* Phone number input */}
            <Animated.View style={[fadeInput, { marginTop: 32 }]}>
              <Text style={styles.sectionLabel}>WHATSAPP NUMBER</Text>

              {linkState === "input" && (
                <>
                  <View
                    style={[
                      styles.phoneInputContainer,
                      numberFocused && styles.phoneInputFocused,
                    ]}
                  >
                    <Text style={styles.phonePrefix}>+91</Text>
                    <TextInput
                      style={styles.phoneInput}
                      value={whatsappNumber}
                      onChangeText={(text) => {
                        setUseSameNumber(false);
                        setWhatsappNumber(formatPhone(text));
                      }}
                      onFocus={() => setNumberFocused(true)}
                      onBlur={() => setNumberFocused(false)}
                      placeholder="Enter WhatsApp number"
                      placeholderTextColor={tokens.color.textTer}
                      keyboardType="number-pad"
                      maxLength={11}
                    />
                  </View>

                  {!useSameNumber && (
                    <View style={styles.sameNumberRow}>
                      <SmallButton
                        onPress={handleUseSame}
                        variant="secondary"
                      >
                        Use registered number
                      </SmallButton>
                    </View>
                  )}

                  {phoneDigits.length >= 10 && (
                    <View style={styles.connectButton}>
                      <SmallButton
                        onPress={handleConnect}
                        variant="primary"
                      >
                        Connect
                      </SmallButton>
                    </View>
                  )}
                </>
              )}

              {linkState === "linking" && (
                <View style={styles.linkingCard}>
                  <Text style={styles.linkingText}>
                    Connecting to WhatsApp...
                  </Text>
                  <Text style={styles.linkingHelper}>
                    +91 {whatsappNumber}
                  </Text>
                </View>
              )}

              {linkState === "linked" && (
                <View style={styles.successCard}>
                  <Text style={styles.successText}>
                    WhatsApp connected
                  </Text>
                  <Text style={styles.successNumber}>
                    +91 {whatsappNumber}
                  </Text>
                </View>
              )}
            </Animated.View>

            {/* What you'll receive */}
            <Animated.View style={fadeFeatures}>
              <Text style={[styles.sectionLabel, { marginTop: 32 }]}>
                WHAT YOU'LL RECEIVE
              </Text>
              {FEATURES.map((feature, i) => (
                <View
                  key={i}
                  style={[
                    styles.featureRow,
                    i < FEATURES.length - 1 && styles.featureRowBorder,
                  ]}
                >
                  <View style={styles.featureDot} />
                  <View style={styles.featureTextWrap}>
                    <Text style={styles.featureTitle}>{feature.title}</Text>
                    <Text style={styles.featureDesc}>{feature.description}</Text>
                  </View>
                </View>
              ))}

              <View style={styles.infoSpacing}>
                <InfoCard variant="info">
                  You can change your WhatsApp notification preferences anytime
                  from Settings.
                </InfoCard>
              </View>
            </Animated.View>

            <View style={styles.bottomSpacer} />
          </View>
        </ScrollView>

        {/* Sticky CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton
            onPress={() => router.replace("/(onboarding)/onboarding-complete")}
          >
            {linkState === "linked" ? "Complete Setup" : "Skip for now"}
          </PrimaryButton>
          {linkState !== "linked" && (
            <Text style={styles.ctaHelper}>
              You can connect WhatsApp later from Settings
            </Text>
          )}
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
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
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
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  // Phone input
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
  sameNumberRow: {
    marginTop: 12,
    alignItems: "flex-start",
  },
  connectButton: {
    marginTop: 16,
    alignItems: "flex-start",
  },
  // Linking state
  linkingCard: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
  },
  linkingText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  linkingHelper: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 4,
  },
  // Success state
  successCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: `${tokens.color.positive}18`,
  },
  successText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.positive,
  },
  successNumber: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.positive,
    marginTop: 2,
  },
  // Features list
  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 14,
    gap: 14,
  },
  featureRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  featureDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: tokens.color.accent,
    marginTop: 6,
  },
  featureTextWrap: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  featureDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
    lineHeight: 18,
  },
  infoSpacing: {
    marginTop: 16,
  },
  bottomSpacer: {
    height: 32,
  },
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
