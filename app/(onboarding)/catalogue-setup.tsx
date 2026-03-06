import { useState } from "react";
import { View, Text, ScrollView, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { TopBar } from "../../src/components/TopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SelectionCard } from "../../src/components/SelectionCard";
import { InfoCard } from "../../src/components/InfoCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const METHODS = [
  {
    id: "excel",
    title: "Upload Excel file",
    description:
      "Use our template to bulk-upload your product catalogue from a spreadsheet",
  },
  {
    id: "ocr",
    title: "Scan purchase bill",
    description:
      "Take a photo of your distributor invoice and we'll extract product details automatically",
  },
  {
    id: "manual",
    title: "Add manually",
    description:
      "Enter product details one by one — best for small catalogues",
  },
];

export default function CatalogueSetup() {
  const router = useRouter();
  const [method, setMethod] = useState("");

  const fadeTitle = useFadeIn(0.05);
  const fadeSubtitle = useFadeIn(0.11);
  const fadeMethods = useFadeIn(0.17);
  const fadeInfo = useFadeIn(0.25);

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
      >
        <TopBar step={5} total={7} onBack={() => router.back()} />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Set up your{"\n"}catalogue</Text>
          </Animated.View>

          <Animated.View style={fadeSubtitle}>
            <Text style={styles.subtitle}>
              Choose how you want to add products. You can always add more later
              from the Catalogue tab.
            </Text>
          </Animated.View>

          <Animated.View style={[fadeMethods, styles.methodsContainer]}>
            <Text style={styles.sectionLabel}>ADD METHOD</Text>
            {METHODS.map((m) => (
              <SelectionCard
                key={m.id}
                title={m.title}
                description={m.description}
                selected={method === m.id}
                onPress={() => setMethod(m.id)}
                mode="radio"
              />
            ))}
          </Animated.View>

          {method === "excel" && (
            <Animated.View style={fadeInfo}>
              <InfoCard variant="info">
                We'll provide a pre-formatted Excel template. Fill in your
                products and upload — GTIN barcodes are auto-matched to standard
                product names.
              </InfoCard>
            </Animated.View>
          )}

          {method === "ocr" && (
            <Animated.View style={fadeInfo}>
              <InfoCard variant="info">
                Take a clear photo of your distributor purchase bill. We'll
                extract product names, quantities, and prices using OCR. You can
                review and edit before saving.
              </InfoCard>
            </Animated.View>
          )}

          {method === "manual" && (
            <Animated.View style={fadeInfo}>
              <InfoCard variant="info">
                You'll be able to add products one at a time from the Catalogue
                tab. Each product needs a name, brand, MRP, selling price, and
                stock quantity.
              </InfoCard>
            </Animated.View>
          )}

          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton
          disabled={method === ""}
          onPress={() => router.push("/(onboarding)/auto-bid-settings")}
        >
          Continue
        </PrimaryButton>
        {method === "" && (
          <Text style={styles.ctaHelper}>
            Select a method to continue
          </Text>
        )}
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
  },
  methodsContainer: {
    marginTop: 32,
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
