import { View, Text, ScrollView, Pressable, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const STATS = [
  { number: "10K+", label: "Active sellers" },
  { number: "\u20B92Cr+", label: "Daily orders" },
  { number: "4 hrs", label: "Avg delivery" },
];

const STEPS = [
  { step: "01", title: "Register your store", desc: "GST, bank account, and store address" },
  { step: "02", title: "Add your products", desc: "Upload catalogue via Excel, bill photo, or manual entry" },
  { step: "03", title: "Receive orders", desc: "Buyers across ONDC apps find and order from your store" },
  { step: "04", title: "Deliver and earn", desc: "Self-deliver or use logistics partners. Get paid in 24hrs" },
];

const REQUIREMENTS = ["GST number", "Bank account", "Store address", "Product list"];

export default function Welcome() {
  const router = useRouter();

  const fadeNav = useFadeIn(0);
  const fadeHero = useFadeIn(0.06);
  const fadeStats = useFadeIn(0.14);
  const fadeHowItWorks = useFadeIn(0.22);
  const fadeRequirements = useFadeIn(0.36);
  const fadeCta = useFadeIn(0.44);
  const fadeFooter = useFadeIn(0.5);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {/* Nav bar */}
        <Animated.View style={[fadeNav, styles.navBar]}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Text style={styles.brandIconText}>O</Text>
            </View>
            <Text style={styles.brandName}>ONDC Seller</Text>
          </View>
          <Pressable onPress={() => router.push("/(onboarding)/phone-verification")}>
            <Text style={styles.signInLink}>Sign in</Text>
          </Pressable>
        </Animated.View>

        {/* Hero */}
        <Animated.View style={[fadeHero, styles.heroSection]}>
          <Text style={styles.heroTitle}>
            Start selling{"\n"}electronics on{"\n"}
            <Text style={styles.heroAccent}>ONDC</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Buyers in your neighbourhood are searching for electronics. Connect
            with them instantly — no inventory required.
          </Text>
        </Animated.View>

        {/* Stats */}
        <Animated.View style={[fadeStats, styles.statsSection]}>
          <View style={styles.statsRow}>
            {STATS.map((stat, i) => (
              <View
                key={i}
                style={[styles.statCell, i < STATS.length - 1 && styles.statCellBorder]}
              >
                <Text style={styles.statNumber}>{stat.number}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* How it works */}
        <Animated.View style={[fadeHowItWorks, styles.howSection]}>
          <Text style={styles.sectionLabel}>HOW IT WORKS</Text>
          {STEPS.map((item, i) => (
            <View
              key={i}
              style={[styles.stepRow, i < STEPS.length - 1 && styles.stepRowBorder]}
            >
              <Text style={styles.stepNumber}>{item.step}</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{item.title}</Text>
                <Text style={styles.stepDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* What you need */}
        <Animated.View style={[fadeRequirements, styles.requirementsCard]}>
          <Text style={styles.requirementsTitle}>
            To get started, keep these ready
          </Text>
          <View style={styles.pillsRow}>
            {REQUIREMENTS.map((item, i) => (
              <View key={i} style={styles.pill}>
                <Text style={styles.pillText}>{item}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        <View style={{ flex: 1, minHeight: 24 }} />
      </ScrollView>

      {/* CTA */}
      <Animated.View style={[fadeCta, styles.ctaContainer]}>
        <PrimaryButton
          onPress={() => router.push("/(onboarding)/phone-verification")}
        >
          Get Started
        </PrimaryButton>

        {/* Footer */}
        <Animated.View style={[fadeFooter, styles.footer]}>
          <Text style={styles.footerText}>
            By continuing, you agree to ONDC's Terms of Service and Privacy
            Policy
          </Text>
        </Animated.View>
      </Animated.View>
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
  // Nav bar
  navBar: {
    paddingTop: 52,
    paddingHorizontal: 24,
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  brandIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  brandIconText: {
    fontSize: 14,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.textOn,
  },
  brandName: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.32,
  },
  signInLink: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  // Hero
  heroSection: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  heroTitle: {
    fontSize: 36,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    lineHeight: 40,
    letterSpacing: -1.26,
  },
  heroAccent: {
    color: tokens.color.accent,
  },
  heroSubtitle: {
    fontSize: 16,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    lineHeight: 24.8,
    marginTop: 14,
  },
  // Stats
  statsSection: {
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  statsRow: {
    flexDirection: "row",
  },
  statCell: {
    flex: 1,
    paddingVertical: 18,
    alignItems: "center",
  },
  statCellBorder: {
    borderRightWidth: 1,
    borderRightColor: tokens.color.border,
  },
  statNumber: {
    fontSize: 22,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.44,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
    marginTop: 4,
  },
  // Divider
  divider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginHorizontal: 24,
  },
  // How it works
  howSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 18,
  },
  stepRow: {
    flexDirection: "row",
    gap: 16,
    alignItems: "flex-start",
    paddingVertical: 14,
  },
  stepRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  stepNumber: {
    fontSize: 13,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    fontVariant: ["tabular-nums"],
    minWidth: 24,
    marginTop: 2,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  stepDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
    lineHeight: 18.2,
  },
  // Requirements
  requirementsCard: {
    marginHorizontal: 24,
    marginTop: 24,
    padding: 16,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
  },
  requirementsTitle: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
    marginBottom: 10,
  },
  pillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: tokens.color.card,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.pill,
  },
  pillText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  // CTA
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 20,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  // Footer
  footer: {
    paddingTop: 16,
    paddingBottom: 16,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    textAlign: "center",
    lineHeight: 17,
  },
});
