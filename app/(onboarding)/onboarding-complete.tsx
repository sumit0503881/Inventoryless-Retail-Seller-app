import { View, Text, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

export default function OnboardingComplete() {
  const router = useRouter();

  const fadeTitle = useFadeIn(0.05);
  const fadeSubtitle = useFadeIn(0.11);
  const fadeChecklist = useFadeIn(0.17);
  const fadeCta = useFadeIn(0.25);

  const items = [
    "Phone number verified",
    "Store categories selected",
    "GST and bank account verified",
    "Store policies configured",
    "Catalogue setup method chosen",
    "Auto-bidding preferences set",
    "WhatsApp notifications configured",
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.topSpacer} />

        <Animated.View style={fadeTitle}>
          <Text style={styles.title}>You're all set</Text>
        </Animated.View>

        <Animated.View style={fadeSubtitle}>
          <Text style={styles.subtitle}>
            Your store is ready to go live on ONDC. Here's what we've set up for
            you.
          </Text>
        </Animated.View>

        <Animated.View style={[fadeChecklist, styles.checklist]}>
          {items.map((item, index) => (
            <View key={index} style={styles.checkItem}>
              <View style={styles.checkCircle}>
                <View style={styles.checkmarkContainer}>
                  <View style={styles.checkShort} />
                  <View style={styles.checkLong} />
                </View>
              </View>
              <Text style={styles.checkText}>{item}</Text>
            </View>
          ))}
        </Animated.View>
      </View>

      {/* CTA */}
      <Animated.View style={[fadeCta, styles.ctaContainer]}>
        <PrimaryButton
          onPress={() => router.replace("/(main)/dashboard")}
        >
          Go to Dashboard
        </PrimaryButton>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  topSpacer: {
    height: 80,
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
  checklist: {
    marginTop: 40,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: tokens.color.positiveSoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  checkmarkContainer: {
    width: 12,
    height: 10,
    position: "relative",
  },
  checkShort: {
    position: "absolute",
    bottom: 2,
    left: 0,
    width: 5,
    height: 2,
    backgroundColor: tokens.color.positive,
    borderRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  checkLong: {
    position: "absolute",
    bottom: 3,
    left: 3,
    width: 10,
    height: 2,
    backgroundColor: tokens.color.positive,
    borderRadius: 1,
    transform: [{ rotate: "-45deg" }],
  },
  checkText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    flex: 1,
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
