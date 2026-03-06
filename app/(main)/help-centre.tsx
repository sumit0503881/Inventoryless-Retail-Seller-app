import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { useFadeIn } from "../../src/hooks/useFadeIn";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_SECTIONS = [
  {
    title: "GETTING STARTED",
    items: [
      {
        question: "How do I add products to my catalogue?",
        answer:
          "Go to the Catalogue tab, tap the + button at the bottom right. You can add products by scanning a barcode, uploading a bill photo, or entering details manually.",
      },
      {
        question: "How does the bidding system work?",
        answer:
          "When a buyer searches for a product, sellers receive bid requests. You can place a competitive bid with your best price. The buyer sees the lowest bids and can choose. You can also attach offers to make your bid more attractive.",
      },
      {
        question: "What is the Least Take Home Price?",
        answer:
          "This is the minimum price you are willing to accept for a product during auto-bidding. The system will never place a bid below this amount on your behalf.",
      },
    ],
  },
  {
    title: "ORDERS & DELIVERY",
    items: [
      {
        question: "How do I accept or reject an order?",
        answer:
          "When you receive a Buy Now order, open it from the Dashboard. Review the details and tap Accept Order or Reject. You must respond within the SLA timer shown on screen.",
      },
      {
        question: "How does self-delivery work?",
        answer:
          "After packing, you deliver the order yourself. At delivery, enter the product IMEI/serial number and verify the buyer OTP to complete the handover.",
      },
      {
        question: "What is the dual OTP system?",
        answer:
          "The first OTP is for the logistics rider to verify pickup from your store. The second OTP is verified by the delivery person with the buyer to confirm delivery.",
      },
    ],
  },
  {
    title: "PAYMENTS & SETTLEMENT",
    items: [
      {
        question: "When do I receive payment?",
        answer:
          "Payment is settled to your registered bank account within 24 hours of successful delivery. You can see the expected settlement time on the order completion screen.",
      },
      {
        question: "What fees are deducted?",
        answer:
          "A platform fee (typically 2%) and logistics charges are deducted from the order value. The exact breakdown is shown before you accept an order and on the delivery confirmation screen.",
      },
    ],
  },
  {
    title: "ACCOUNT & SUPPORT",
    items: [
      {
        question: "How do I update my store details?",
        answer:
          "Go to Settings, then tap Store Details under the Account section. You can update your address, timings, and other information.",
      },
      {
        question: "How do I contact support?",
        answer:
          "Use the Report a Problem option in Settings to submit a support ticket. You can also reach us through the WhatsApp number linked to your account.",
      },
    ],
  },
];

export default function HelpCentre() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const fadeSearch = useFadeIn(0.05);
  const fadeContent = useFadeIn(0.11);

  const toggleItem = (key: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const filteredSections = FAQ_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter(
      (item) =>
        search === "" ||
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.answer.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((section) => section.items.length > 0);

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <DetailTopBar title="Help Centre" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Search */}
          <Animated.View style={fadeSearch}>
            <Text style={styles.title}>How can we help?</Text>
            <View
              style={[
                styles.searchInput,
                searchFocused && styles.searchInputFocused,
              ]}
            >
              <TextInput
                style={styles.searchText}
                value={search}
                onChangeText={setSearch}
                placeholder="Search help articles"
                placeholderTextColor={tokens.color.textTer}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </View>
          </Animated.View>

          {/* FAQ sections */}
          <Animated.View style={[fadeContent, { marginTop: 24 }]}>
            {filteredSections.map((section, si) => (
              <View key={si} style={styles.faqSection}>
                <Text style={styles.sectionLabel}>{section.title}</Text>

                {section.items.map((item, qi) => {
                  const key = `${si}-${qi}`;
                  const expanded = expandedItems.has(key);

                  return (
                    <Pressable
                      key={qi}
                      onPress={() => toggleItem(key)}
                      style={[
                        styles.faqCard,
                        expanded && styles.faqCardExpanded,
                      ]}
                    >
                      <View style={styles.faqHeader}>
                        <Text style={styles.faqQuestion}>
                          {item.question}
                        </Text>
                        <View style={styles.expandIcon}>
                          <View
                            style={[
                              styles.expandLine,
                              styles.expandLineH,
                            ]}
                          />
                          {!expanded && (
                            <View
                              style={[
                                styles.expandLine,
                                styles.expandLineV,
                              ]}
                            />
                          )}
                        </View>
                      </View>

                      {expanded && (
                        <Text style={styles.faqAnswer}>{item.answer}</Text>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            ))}

            {filteredSections.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  No matching articles found
                </Text>
                <Text style={styles.emptySubtext}>
                  Try a different search term or report a problem
                </Text>
              </View>
            )}
          </Animated.View>

          {/* Contact card */}
          <View style={styles.contactCard}>
            <Text style={styles.contactTitle}>Still need help?</Text>
            <Text style={styles.contactDesc}>
              If you could not find what you are looking for, report a
              problem and our team will get back to you within 24 hours.
            </Text>
            <Pressable
              style={styles.contactButton}
              onPress={() => router.push("/(main)/report-problem")}
            >
              <Text style={styles.contactButtonText}>Report a Problem</Text>
            </Pressable>
          </View>

          <View style={{ height: 40 }} />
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
    marginBottom: 16,
  },
  // Search
  searchInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
  },
  searchInputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  searchText: {
    flex: 1,
    fontSize: 16,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    padding: 0,
  },
  // Section
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  faqSection: {
    marginBottom: 24,
  },
  // FAQ card
  faqCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginBottom: 8,
    backgroundColor: tokens.color.card,
  },
  faqCardExpanded: {
    borderColor: tokens.color.accent,
    backgroundColor: tokens.color.accentSoft,
  },
  faqHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  faqQuestion: {
    flex: 1,
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    lineHeight: 20,
    marginRight: 12,
  },
  expandIcon: {
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  expandLine: {
    position: "absolute",
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
  },
  expandLineH: {
    width: 12,
    height: 2,
  },
  expandLineV: {
    width: 2,
    height: 12,
  },
  faqAnswer: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    lineHeight: 21,
    marginTop: 12,
  },
  // Empty
  emptyContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  emptySubtext: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 4,
  },
  // Contact
  contactCard: {
    padding: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    marginTop: 8,
  },
  contactTitle: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 6,
  },
  contactDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    lineHeight: 19.5,
    textAlign: "center",
    marginBottom: 16,
  },
  contactButton: {
    height: 42,
    paddingHorizontal: 24,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.card,
  },
  contactButtonText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
});
