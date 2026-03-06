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
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { useFadeIn } from "../../src/hooks/useFadeIn";

interface ExtractedItem {
  name: string;
  qty: number;
  price: string;
  confidence: "high" | "medium" | "low";
}

const OCR_RESULTS: ExtractedItem[] = [
  { name: "Samsung Galaxy S24 Ultra 256GB", qty: 2, price: "\u20B91,29,999", confidence: "high" },
  { name: "Sony WH-1000XM5 Headphones", qty: 3, price: "\u20B928,999", confidence: "high" },
  { name: "Apple AirPods Pro 2nd Gen", qty: 5, price: "\u20B924,900", confidence: "medium" },
  { name: "OnePlus 12 256GB", qty: 1, price: "\u20B962,499", confidence: "low" },
];

export default function BillOcr() {
  const router = useRouter();
  const [stage, setStage] = useState<"capture" | "scanning" | "review">("capture");

  const fadeTitle = useFadeIn(0.05);
  const fadeContent = useFadeIn(0.11);

  const handleCapture = () => {
    setStage("scanning");
    setTimeout(() => setStage("review"), 2000);
  };

  const confidenceConfig = {
    high: { bg: tokens.color.positiveSoft, color: tokens.color.positive, label: "High" },
    medium: { bg: tokens.color.cautionSoft, color: tokens.color.caution, label: "Medium" },
    low: { bg: tokens.color.negativeSoft, color: tokens.color.negative, label: "Low" },
  };

  if (stage === "review") {
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Review Scan" onBack={() => router.back()} />

          <View style={styles.content}>
            <Text style={styles.title}>Review extracted items</Text>
            <Text style={styles.subtitle}>
              {OCR_RESULTS.length} products extracted from your purchase bill.
              Verify the details before importing.
            </Text>

            {/* Confidence summary */}
            <View style={styles.summaryRow}>
              {(["high", "medium", "low"] as const).map((level) => {
                const count = OCR_RESULTS.filter((p) => p.confidence === level).length;
                const cfg = confidenceConfig[level];
                return (
                  <View key={level} style={[styles.summaryPill, { backgroundColor: cfg.bg }]}>
                    <Text style={[styles.summaryPillText, { color: cfg.color }]}>
                      {count} {cfg.label}
                    </Text>
                  </View>
                );
              })}
            </View>

            {/* Extracted items */}
            <Text style={styles.sectionLabel}>EXTRACTED PRODUCTS</Text>
            {OCR_RESULTS.map((item, i) => {
              const cfg = confidenceConfig[item.confidence];
              return (
                <Pressable key={i} style={styles.itemCard}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <View style={[styles.confBadge, { backgroundColor: cfg.bg }]}>
                      <Text style={[styles.confText, { color: cfg.color }]}>
                        {cfg.label}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.itemMeta}>
                    <Text style={styles.metaText}>Qty: {item.qty}</Text>
                    <Text style={styles.metaText}>Price: {item.price}</Text>
                  </View>
                  {item.confidence !== "high" && (
                    <Text style={styles.editHint}>
                      Tap to edit and verify details
                    </Text>
                  )}
                </Pressable>
              );
            })}

            <View style={styles.tipBox}>
              <Text style={styles.tipText}>
                Items with low confidence may have OCR errors. Please verify
                the name, quantity, and price before importing.
              </Text>
            </View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.back()}>
            {`Import ${OCR_RESULTS.length} Products`}
          </PrimaryButton>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Scan Bill" onBack={() => router.back()} />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Scan purchase bill</Text>
            <Text style={styles.subtitle}>
              Take a clear photo of your distributor invoice. We will extract
              product names, quantities, and prices automatically.
            </Text>
          </Animated.View>

          <Animated.View style={[fadeContent, { marginTop: 32 }]}>
            {stage === "capture" ? (
              <>
                {/* Camera area */}
                <Pressable style={styles.cameraArea} onPress={handleCapture}>
                  <View style={styles.cameraIconCircle}>
                    <View style={styles.cameraBody} />
                    <View style={styles.cameraLens} />
                  </View>
                  <Text style={styles.cameraTitle}>Tap to take photo</Text>
                  <Text style={styles.cameraDesc}>
                    Position the full bill in frame for best results
                  </Text>
                </Pressable>

                {/* Tips */}
                <Text style={styles.sectionLabel}>TIPS FOR BEST RESULTS</Text>
                {[
                  "Lay the bill flat on a clean surface",
                  "Ensure good lighting with no shadows",
                  "Include all product rows in the frame",
                  "Avoid crumpled or folded bills",
                ].map((tip, i) => (
                  <View key={i} style={styles.tipRow}>
                    <View style={styles.tipDot} />
                    <Text style={styles.tipItemText}>{tip}</Text>
                  </View>
                ))}
              </>
            ) : (
              <View style={styles.scanningCard}>
                <Text style={styles.scanningTitle}>Scanning bill...</Text>
                <Text style={styles.scanningDesc}>
                  Extracting product details using OCR
                </Text>
                <View style={styles.progressTrack}>
                  <View style={styles.progressFill} />
                </View>
                <Text style={styles.scanningHelper}>
                  This may take a few seconds
                </Text>
              </View>
            )}
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>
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
  // Camera
  cameraArea: {
    padding: 40,
    borderWidth: 2,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    borderStyle: "dashed",
    alignItems: "center",
    marginBottom: 28,
  },
  cameraIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  cameraBody: {
    width: 24,
    height: 16,
    borderWidth: 2.5,
    borderColor: tokens.color.accent,
    borderRadius: 4,
  },
  cameraLens: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: tokens.color.accent,
  },
  cameraTitle: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  cameraDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 4,
    textAlign: "center",
  },
  // Tips
  tipRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: tokens.color.accent,
  },
  tipItemText: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.text,
  },
  // Scanning
  scanningCard: {
    padding: 28,
    borderWidth: 1,
    borderColor: tokens.color.accent,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
  },
  scanningTitle: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  scanningDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 4,
  },
  progressTrack: {
    width: "100%",
    height: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.border,
    marginTop: 18,
    overflow: "hidden",
  },
  progressFill: {
    width: "45%",
    height: "100%",
    backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.pill,
  },
  scanningHelper: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 10,
  },
  // Review
  summaryRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 20,
    marginBottom: 24,
  },
  summaryPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: tokens.radius.pill,
  },
  summaryPillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
  },
  itemCard: {
    padding: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginBottom: 10,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginRight: 10,
  },
  confBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  confText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  itemMeta: {
    flexDirection: "row",
    gap: 16,
    marginTop: 8,
  },
  metaText: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  editHint: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    marginTop: 6,
  },
  tipBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.caution,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
    marginTop: 8,
  },
  tipText: {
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
});
