import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { FormInput } from "../../src/components/FormInput";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const CATEGORIES = [
  "Order issue",
  "Payment / Settlement",
  "Product listing",
  "Delivery problem",
  "Account / KYC",
  "Technical issue",
  "Other",
];

export default function ReportProblem() {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [orderId, setOrderId] = useState("");
  const [description, setDescription] = useState("");
  const [descFocused, setDescFocused] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fadeTitle = useFadeIn(0.05);
  const fadeCategory = useFadeIn(0.11);
  const fadeForm = useFadeIn(0.17);

  const canSubmit = category !== "" && description.length >= 10;

  if (submitted) {
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Report Sent" onBack={() => router.back()} />

          <View style={styles.content}>
            <View style={styles.successSpacer} />

            <View style={styles.successCircle}>
              <View style={styles.checkmarkContainer}>
                <View style={styles.checkShort} />
                <View style={styles.checkLong} />
              </View>
            </View>

            <Text style={styles.successTitle}>Report Submitted</Text>
            <Text style={styles.successSubtitle}>
              Your issue has been reported. Our support team will review it
              and get back to you within 24 hours.
            </Text>

            <View style={styles.ticketCard}>
              <Text style={styles.ticketLabel}>Ticket ID</Text>
              <Text style={styles.ticketValue}>TKT-{Date.now().toString().slice(-6)}</Text>
            </View>

            <View style={styles.ticketCard}>
              <Text style={styles.ticketLabel}>Category</Text>
              <Text style={styles.ticketValue}>{category}</Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.back()}>
            Back to Settings
          </PrimaryButton>
        </View>
      </View>
    );
  }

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
          <DetailTopBar title="Report a Problem" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Title */}
            <Animated.View style={fadeTitle}>
              <Text style={styles.title}>What went wrong?</Text>
              <Text style={styles.subtitle}>
                Tell us about the issue and we will help resolve it
              </Text>
            </Animated.View>

            {/* Category selection */}
            <Animated.View style={[fadeCategory, { marginTop: 28 }]}>
              <Text style={styles.sectionLabel}>ISSUE CATEGORY</Text>
              <View style={styles.categoryGrid}>
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <Pressable
                      key={cat}
                      onPress={() => setCategory(cat)}
                      style={[
                        styles.categoryPill,
                        active && styles.categoryPillActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.categoryText,
                          active && styles.categoryTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Animated.View>

            {/* Detail form */}
            {category !== "" && (
              <Animated.View style={[fadeForm, { marginTop: 24 }]}>
                <Text style={styles.sectionLabel}>DETAILS</Text>

                {(category === "Order issue" ||
                  category === "Payment / Settlement" ||
                  category === "Delivery problem") && (
                  <FormInput
                    label="Order ID (optional)"
                    value={orderId}
                    onChangeText={setOrderId}
                    placeholder="e.g. ORD-4821"
                    autoCapitalize="characters"
                  />
                )}

                <Text style={styles.fieldLabel}>Describe the issue</Text>
                <View
                  style={[
                    styles.textArea,
                    descFocused && styles.textAreaFocused,
                  ]}
                >
                  <TextInput
                    style={styles.textAreaInput}
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Explain what happened in detail so we can help faster..."
                    placeholderTextColor={tokens.color.textTer}
                    multiline
                    numberOfLines={5}
                    textAlignVertical="top"
                    onFocus={() => setDescFocused(true)}
                    onBlur={() => setDescFocused(false)}
                  />
                </View>
                <Text style={styles.charCount}>
                  {description.length} / 500 characters
                </Text>
              </Animated.View>
            )}

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton
            disabled={!canSubmit}
            onPress={() => setSubmitted(true)}
          >
            Submit Report
          </PrimaryButton>
          {!canSubmit && category !== "" && (
            <Text style={styles.ctaHelper}>
              Describe the issue in at least 10 characters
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
    textTransform: "uppercase",
  },
  fieldLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 7,
  },
  // Categories
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  categoryPillActive: {
    backgroundColor: tokens.color.text,
    borderColor: tokens.color.text,
  },
  categoryText: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
  },
  categoryTextActive: {
    color: tokens.color.textOn,
  },
  // Text area
  textArea: {
    minHeight: 120,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
  },
  textAreaFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  textAreaInput: {
    fontSize: 15,
    fontFamily: tokens.font.regular,
    color: tokens.color.text,
    lineHeight: 22,
    padding: 0,
    minHeight: 90,
  },
  charCount: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    textAlign: "right",
  },
  // Success state
  successSpacer: { height: 60 },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: tokens.color.positiveSoft,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 24,
  },
  checkmarkContainer: {
    width: 24,
    height: 20,
    position: "relative",
  },
  checkShort: {
    position: "absolute",
    bottom: 4,
    left: 2,
    width: 10,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
  },
  checkLong: {
    position: "absolute",
    bottom: 6,
    left: 7,
    width: 18,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "-45deg" }],
  },
  successTitle: {
    fontSize: 28,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 32,
    letterSpacing: -0.84,
    textAlign: "center",
  },
  successSubtitle: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 8,
    lineHeight: 22.5,
    textAlign: "center",
  },
  ticketCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginTop: 16,
  },
  ticketLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  ticketValue: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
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
