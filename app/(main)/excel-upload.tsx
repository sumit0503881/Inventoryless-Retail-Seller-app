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

interface ExtractedProduct {
  name: string;
  brand: string;
  mrp: string;
  qty: number;
  matched: boolean;
}

const EXTRACTED: ExtractedProduct[] = [
  { name: "Galaxy S24 Ultra 256GB", brand: "Samsung", mrp: "\u20B91,34,999", qty: 3, matched: true },
  { name: "iPhone 15 Pro Max 256GB", brand: "Apple", mrp: "\u20B91,59,900", qty: 2, matched: true },
  { name: "WH-1000XM5", brand: "Sony", mrp: "\u20B928,999", qty: 5, matched: true },
  { name: "Galaxy Tab S9 FE", brand: "Samsung", mrp: "\u20B944,999", qty: 1, matched: false },
  { name: "OnePlus 12 256GB", brand: "OnePlus", mrp: "\u20B964,999", qty: 2, matched: true },
];

export default function ExcelUpload() {
  const router = useRouter();
  const [stage, setStage] = useState<"upload" | "processing" | "review">("upload");

  const fadeTitle = useFadeIn(0.05);
  const fadeContent = useFadeIn(0.11);

  const handleUpload = () => {
    setStage("processing");
    setTimeout(() => setStage("review"), 1500);
  };

  if (stage === "review") {
    const matched = EXTRACTED.filter((p) => p.matched).length;
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Review Import" onBack={() => router.back()} />

          <View style={styles.content}>
            <Text style={styles.title}>Review products</Text>
            <Text style={styles.subtitle}>
              {EXTRACTED.length} products found in your file. {matched} matched
              with GTIN database.
            </Text>

            {/* Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{EXTRACTED.length}</Text>
                <Text style={styles.statLabel}>Total found</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={[styles.statValue, { color: tokens.color.positive }]}>
                  {matched}
                </Text>
                <Text style={styles.statLabel}>Auto-matched</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={[styles.statValue, { color: tokens.color.caution }]}>
                  {EXTRACTED.length - matched}
                </Text>
                <Text style={styles.statLabel}>Needs review</Text>
              </View>
            </View>

            {/* Product list */}
            <Text style={styles.sectionLabel}>EXTRACTED PRODUCTS</Text>
            {EXTRACTED.map((product, i) => (
              <View
                key={i}
                style={[
                  styles.productCard,
                  !product.matched && styles.productCardWarning,
                ]}
              >
                <View style={styles.productHeader}>
                  <View style={styles.productInfo}>
                    <Text style={styles.productBrand}>{product.brand}</Text>
                    <Text style={styles.productName}>{product.name}</Text>
                  </View>
                  <View
                    style={[
                      styles.matchBadge,
                      {
                        backgroundColor: product.matched
                          ? tokens.color.positiveSoft
                          : tokens.color.cautionSoft,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.matchText,
                        {
                          color: product.matched
                            ? tokens.color.positive
                            : tokens.color.caution,
                        },
                      ]}
                    >
                      {product.matched ? "Matched" : "Review"}
                    </Text>
                  </View>
                </View>
                <View style={styles.productMeta}>
                  <Text style={styles.metaText}>MRP: {product.mrp}</Text>
                  <Text style={styles.metaText}>Qty: {product.qty}</Text>
                </View>
              </View>
            ))}

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.back()}>
            {`Import ${EXTRACTED.length} Products`}
          </PrimaryButton>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Excel Upload" onBack={() => router.back()} />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Upload catalogue</Text>
            <Text style={styles.subtitle}>
              Upload an Excel file with your product details. We will
              auto-match products using GTIN barcodes.
            </Text>
          </Animated.View>

          <Animated.View style={[fadeContent, { marginTop: 32 }]}>
            {/* Download template */}
            <Text style={styles.sectionLabel}>STEP 1: DOWNLOAD TEMPLATE</Text>
            <Pressable style={styles.templateCard}>
              <View style={styles.templateInfo}>
                <Text style={styles.templateTitle}>
                  ONDC Product Template.xlsx
                </Text>
                <Text style={styles.templateDesc}>
                  Pre-formatted with required columns: Name, Brand, GTIN,
                  MRP, Selling Price, Stock
                </Text>
              </View>
              <View style={styles.downloadBadge}>
                <Text style={styles.downloadText}>Download</Text>
              </View>
            </Pressable>

            {/* Upload area */}
            <Text style={[styles.sectionLabel, { marginTop: 28 }]}>
              STEP 2: UPLOAD YOUR FILE
            </Text>

            {stage === "upload" ? (
              <Pressable style={styles.uploadArea} onPress={handleUpload}>
                <View style={styles.uploadIconCircle}>
                  <View style={styles.uploadArrow} />
                  <View style={styles.uploadBase} />
                </View>
                <Text style={styles.uploadTitle}>
                  Tap to select your Excel file
                </Text>
                <Text style={styles.uploadDesc}>
                  Supports .xlsx and .csv files up to 5MB
                </Text>
              </Pressable>
            ) : (
              <View style={styles.processingCard}>
                <Text style={styles.processingTitle}>Processing file...</Text>
                <Text style={styles.processingDesc}>
                  Extracting products and matching GTIN barcodes
                </Text>
                <View style={styles.progressTrack}>
                  <View style={styles.progressFill} />
                </View>
              </View>
            )}

            {/* Info */}
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                GTIN barcodes are auto-matched to standard product names from
                the ONDC registry. Products without a match will need manual
                review.
              </Text>
            </View>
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
  // Template
  templateCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
  },
  templateInfo: { flex: 1, marginRight: 14 },
  templateTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  templateDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
    lineHeight: 18,
  },
  downloadBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accentSoft,
  },
  downloadText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  // Upload
  uploadArea: {
    padding: 32,
    borderWidth: 2,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    borderStyle: "dashed",
    alignItems: "center",
    marginBottom: 20,
  },
  uploadIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  uploadArrow: {
    width: 3,
    height: 16,
    backgroundColor: tokens.color.accent,
    borderRadius: 1.5,
  },
  uploadBase: {
    width: 16,
    height: 3,
    backgroundColor: tokens.color.accent,
    borderRadius: 1.5,
    marginTop: 2,
  },
  uploadTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  uploadDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 4,
  },
  // Processing
  processingCard: {
    padding: 24,
    borderWidth: 1,
    borderColor: tokens.color.accent,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.accentSoft,
    alignItems: "center",
    marginBottom: 20,
  },
  processingTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  processingDesc: {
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
    marginTop: 16,
    overflow: "hidden",
  },
  progressFill: {
    width: "65%",
    height: "100%",
    backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.pill,
  },
  // Info
  infoBox: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.accentSoft,
    borderLeftWidth: 3,
    borderLeftColor: tokens.color.accent,
    borderTopRightRadius: tokens.radius.sm,
    borderBottomRightRadius: tokens.radius.sm,
  },
  infoText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    lineHeight: 19.5,
  },
  // Review stats
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 14,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // Product cards
  productCard: {
    padding: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginBottom: 10,
  },
  productCardWarning: {
    borderColor: tokens.color.caution,
    backgroundColor: tokens.color.cautionSoft,
  },
  productHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  productInfo: { flex: 1, marginRight: 10 },
  productBrand: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  productName: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginTop: 1,
  },
  matchBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  matchText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  productMeta: {
    flexDirection: "row",
    gap: 16,
    marginTop: 8,
  },
  metaText: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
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
