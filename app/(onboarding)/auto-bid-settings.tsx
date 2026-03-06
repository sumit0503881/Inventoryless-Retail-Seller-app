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
import { InfoCard } from "../../src/components/InfoCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

// Toggle component (same pattern as dashboard/settings)
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Pressable onPress={() => onChange(!checked)}>
      <View
        style={[
          toggleStyles.track,
          {
            backgroundColor: checked ? tokens.color.positive : tokens.color.bgAlt,
            borderColor: checked ? tokens.color.positive : tokens.color.border,
          },
        ]}
      >
        <View
          style={[toggleStyles.thumb, { left: checked ? 22 : 2.5 }]}
        />
      </View>
    </Pressable>
  );
}

const toggleStyles = StyleSheet.create({
  track: {
    width: 48,
    height: 28,
    borderRadius: tokens.radius.pill,
    borderWidth: 1.5,
    position: "relative",
  },
  thumb: {
    position: "absolute",
    top: 2.5,
    width: 21,
    height: 21,
    borderRadius: 10.5,
    backgroundColor: tokens.color.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2,
  },
});

const PRICE_RULES = [
  { id: "aggressive", label: "Aggressive", description: "Auto-bid at your lowest take-home price to win more orders" },
  { id: "balanced", label: "Balanced", description: "Bid slightly above floor price for decent margins" },
  { id: "conservative", label: "Conservative", description: "Bid closer to MRP to maximise profit per order" },
];

const NOTIFY_OPTIONS = [
  { id: "all", label: "All bid activity" },
  { id: "won", label: "Only when I win" },
  { id: "outbid", label: "Only when outbid" },
];

export default function AutoBidSettings() {
  const router = useRouter();

  const [autoBidEnabled, setAutoBidEnabled] = useState(false);
  const [priceRule, setPriceRule] = useState("balanced");
  const [notifyPref, setNotifyPref] = useState("outbid");

  const fadeTitle = useFadeIn(0.05);
  const fadeSubtitle = useFadeIn(0.11);
  const fadeToggle = useFadeIn(0.17);
  const fadeRules = useFadeIn(0.23);
  const fadeNotify = useFadeIn(0.3);

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
      >
        <TopBar step={6} total={7} onBack={() => router.back()} />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Auto-bidding</Text>
          </Animated.View>

          <Animated.View style={fadeSubtitle}>
            <Text style={styles.subtitle}>
              Let the system automatically place bids on your behalf when a
              buyer requests a product you have in stock.
            </Text>
          </Animated.View>

          {/* Enable/Disable toggle */}
          <Animated.View style={[fadeToggle, styles.toggleSection]}>
            <View style={styles.toggleRow}>
              <View style={styles.toggleTextWrap}>
                <Text style={styles.toggleLabel}>Enable auto-bidding</Text>
                <Text style={styles.toggleHelper}>
                  {autoBidEnabled
                    ? "Bids will be placed automatically based on your rules"
                    : "You'll need to manually place bids on each request"}
                </Text>
              </View>
              <Toggle checked={autoBidEnabled} onChange={setAutoBidEnabled} />
            </View>
          </Animated.View>

          {autoBidEnabled && (
            <>
              {/* Pricing strategy */}
              <Animated.View style={[fadeRules, { marginTop: 8 }]}>
                <Text style={styles.sectionLabel}>PRICING STRATEGY</Text>
                {PRICE_RULES.map((rule) => {
                  const isSelected = priceRule === rule.id;
                  return (
                    <Pressable
                      key={rule.id}
                      onPress={() => setPriceRule(rule.id)}
                      style={[
                        styles.ruleCard,
                        isSelected && styles.ruleCardSelected,
                      ]}
                    >
                      <View style={styles.ruleRow}>
                        <View style={styles.ruleTextWrap}>
                          <Text style={styles.ruleTitle}>{rule.label}</Text>
                          <Text style={styles.ruleDesc}>{rule.description}</Text>
                        </View>
                        <View
                          style={[
                            styles.radio,
                            isSelected ? styles.radioSelected : styles.radioDefault,
                          ]}
                        >
                          {isSelected && <View style={styles.radioDot} />}
                        </View>
                      </View>
                    </Pressable>
                  );
                })}

                <View style={styles.infoSpacing}>
                  <InfoCard variant="info">
                    Auto-bidding uses your "Least Take Home Price" as the floor.
                    Set this per product from the Catalogue tab after onboarding.
                  </InfoCard>
                </View>
              </Animated.View>

              {/* Notification preferences */}
              <Animated.View style={fadeNotify}>
                <Text style={styles.sectionLabel}>BID NOTIFICATIONS</Text>
                <View style={styles.notifyRow}>
                  {NOTIFY_OPTIONS.map((opt) => {
                    const isSelected = notifyPref === opt.id;
                    return (
                      <Pressable
                        key={opt.id}
                        onPress={() => setNotifyPref(opt.id)}
                        style={[
                          styles.notifyPill,
                          isSelected ? styles.notifyPillSelected : styles.notifyPillDefault,
                        ]}
                      >
                        <Text
                          style={[
                            styles.notifyPillText,
                            isSelected
                              ? styles.notifyPillTextSelected
                              : styles.notifyPillTextDefault,
                          ]}
                        >
                          {opt.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                <Text style={styles.helper}>
                  Choose when you want to be notified about bid activity
                </Text>
              </Animated.View>
            </>
          )}

          {!autoBidEnabled && (
            <Animated.View style={[fadeRules, styles.skipInfo]}>
              <InfoCard variant="warning">
                You can enable auto-bidding anytime from Settings. Without it,
                you'll need to manually respond to each bid request within the
                time limit.
              </InfoCard>
            </Animated.View>
          )}

          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton
          onPress={() => router.push("/(onboarding)/whatsapp-linking")}
        >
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
    marginTop: 32,
  },
  // Toggle section
  toggleSection: {
    marginTop: 32,
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleTextWrap: {
    flex: 1,
    marginRight: 16,
  },
  toggleLabel: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  toggleHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
    lineHeight: 18,
  },
  // Rule cards
  ruleCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.card,
    marginBottom: 10,
  },
  ruleCardSelected: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  ruleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ruleTextWrap: {
    flex: 1,
    marginRight: 14,
  },
  ruleTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  ruleDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
    lineHeight: 18,
  },
  // Radio
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  radioDefault: {
    borderColor: tokens.color.border,
  },
  radioSelected: {
    borderColor: tokens.color.accent,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: tokens.color.accent,
  },
  // Notification pills
  notifyRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  notifyPill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
  },
  notifyPillDefault: {
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  notifyPillSelected: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  notifyPillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
  },
  notifyPillTextDefault: {
    color: tokens.color.textSec,
  },
  notifyPillTextSelected: {
    color: tokens.color.accent,
  },
  helper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    lineHeight: 18,
  },
  infoSpacing: {
    marginTop: 12,
    marginBottom: 8,
  },
  skipInfo: {
    marginTop: 24,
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
