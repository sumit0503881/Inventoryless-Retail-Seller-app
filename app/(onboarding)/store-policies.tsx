import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { TopBar } from "../../src/components/TopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SelectionCard } from "../../src/components/SelectionCard";
import { SectionLabel } from "../../src/components/SectionLabel";
import { InfoCard } from "../../src/components/InfoCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const FULFILLMENT_OPTIONS = [
  {
    id: "self",
    title: "Self-delivery",
    description: "You deliver to the buyer directly",
  },
  {
    id: "partner",
    title: "Logistics partner",
    description: "A delivery agent picks up from your store",
  },
  {
    id: "pickup",
    title: "Store pickup",
    description: "Buyer picks up from your store",
  },
];

const SLA_OPTIONS = [
  { id: "5", label: "5 min" },
  { id: "10", label: "10 min" },
  { id: "15", label: "15 min" },
  { id: "30", label: "30 min" },
];

export default function StorePolicies() {
  const router = useRouter();

  const [openDays, setOpenDays] = useState<string[]>([
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ]);
  const [openTime] = useState("10:00 AM");
  const [closeTime] = useState("8:00 PM");
  const [fulfillment, setFulfillment] = useState<string[]>([]);
  const [acceptSla, setAcceptSla] = useState("10");

  const fadeTitle = useFadeIn(0.05);
  const fadeTiming = useFadeIn(0.11);
  const fadeFulfillment = useFadeIn(0.2);
  const fadeSla = useFadeIn(0.28);

  const toggleDay = (day: string) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleFulfillment = (id: string) => {
    setFulfillment((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const canContinue = openDays.length > 0 && fulfillment.length > 0 && acceptSla;

  const handleFinish = () => {
    // In a real app, this would save and navigate to dashboard
    // For now, we'll just show the flow completes
    router.push("/(onboarding)/catalogue-setup");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
      >
        <TopBar step={4} total={7} onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Title */}
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Store policies</Text>
            <Text style={styles.subtitle}>
              Set your timings, delivery preferences, and response commitments
            </Text>
          </Animated.View>

          {/* ── STORE TIMING ── */}
          <Animated.View style={fadeTiming}>
            <SectionLabel>Store timing</SectionLabel>

            <Text style={styles.fieldLabel}>Open days</Text>
            <View style={styles.daysRow}>
              {DAYS.map((day) => {
                const isSelected = openDays.includes(day);
                return (
                  <Pressable
                    key={day}
                    onPress={() => toggleDay(day)}
                    style={[
                      styles.dayPill,
                      isSelected ? styles.dayPillSelected : styles.dayPillDefault,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayPillText,
                        isSelected
                          ? styles.dayPillTextSelected
                          : styles.dayPillTextDefault,
                      ]}
                    >
                      {day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.timeRow}>
              <View style={styles.timeBlock}>
                <Text style={styles.fieldLabel}>Opening</Text>
                <View style={styles.timeDisplay}>
                  <Text style={styles.timeText}>{openTime}</Text>
                </View>
              </View>
              <View style={styles.timeSeparator}>
                <Text style={styles.timeDash}>to</Text>
              </View>
              <View style={styles.timeBlock}>
                <Text style={styles.fieldLabel}>Closing</Text>
                <View style={styles.timeDisplay}>
                  <Text style={styles.timeText}>{closeTime}</Text>
                </View>
              </View>
            </View>

            <Text style={styles.helper}>
              Orders outside these hours will queue for the next business day
            </Text>
          </Animated.View>

          {/* ── FULFILLMENT ── */}
          <Animated.View style={fadeFulfillment}>
            <SectionLabel>Fulfillment modes</SectionLabel>
            <Text style={styles.helper}>
              Select all delivery methods you support
            </Text>
            <View style={styles.fulfillmentCards}>
              {FULFILLMENT_OPTIONS.map((opt) => (
                <SelectionCard
                  key={opt.id}
                  title={opt.title}
                  description={opt.description}
                  selected={fulfillment.includes(opt.id)}
                  onPress={() => toggleFulfillment(opt.id)}
                  mode="checkbox"
                />
              ))}
            </View>

            {fulfillment.includes("self") && (
              <InfoCard variant="info">
                Self-delivery saves logistics fees. You must deliver within the
                4-hour window to maintain your seller rating.
              </InfoCard>
            )}
          </Animated.View>

          {/* ── SLA ── */}
          <Animated.View style={fadeSla}>
            <SectionLabel>Response time</SectionLabel>
            <Text style={styles.fieldLabel}>
              How quickly will you accept orders?
            </Text>
            <View style={styles.slaRow}>
              {SLA_OPTIONS.map((opt) => {
                const isSelected = acceptSla === opt.id;
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() => setAcceptSla(opt.id)}
                    style={[
                      styles.slaPill,
                      isSelected ? styles.slaPillSelected : styles.slaPillDefault,
                    ]}
                  >
                    <Text
                      style={[
                        styles.slaPillText,
                        isSelected
                          ? styles.slaPillTextSelected
                          : styles.slaPillTextDefault,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.helper}>
              Faster responses improve your seller rating and order priority
            </Text>
          </Animated.View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton disabled={!canContinue} onPress={handleFinish}>
          Continue
        </PrimaryButton>
      </View>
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
  fieldLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 10,
  },
  helper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    lineHeight: 18,
    marginBottom: 8,
  },
  // Days
  daysRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    marginBottom: 24,
  },
  dayPill: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
  },
  dayPillDefault: {
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  dayPillSelected: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  dayPillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
  },
  dayPillTextDefault: {
    color: tokens.color.textSec,
  },
  dayPillTextSelected: {
    color: tokens.color.accent,
  },
  // Time
  timeRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 12,
  },
  timeBlock: {
    flex: 1,
  },
  timeSeparator: {
    paddingHorizontal: 12,
    paddingBottom: 16,
  },
  timeDash: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  timeDisplay: {
    height: 54,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.bgAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  timeText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  // Fulfillment
  fulfillmentCards: {
    marginTop: 6,
    marginBottom: 12,
  },
  // SLA
  slaRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  slaPill: {
    flex: 1,
    height: 48,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  slaPillDefault: {
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  slaPillSelected: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  slaPillText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
  },
  slaPillTextDefault: {
    color: tokens.color.textSec,
  },
  slaPillTextSelected: {
    color: tokens.color.accent,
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
});
