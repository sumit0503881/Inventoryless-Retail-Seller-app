import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { FormInput } from "../../src/components/FormInput";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const ISSUE_TYPES = [
  "Product quality",
  "Wrong product",
  "Missing item",
  "Damaged in transit",
  "Delivery issue",
  "Refund dispute",
  "Other",
];

const PAST_GRIEVANCES = [
  {
    id: "GRV-1042",
    type: "Refund dispute",
    order: "ORD-4790",
    status: "resolved" as const,
    date: "10 Feb 2025",
  },
  {
    id: "GRV-1038",
    type: "Damaged in transit",
    order: "ORD-4762",
    status: "in-progress" as const,
    date: "7 Feb 2025",
  },
];

export default function Grievance() {
  const router = useRouter();
  const [tab, setTab] = useState<"new" | "history">("new");
  const [issueType, setIssueType] = useState("");
  const [orderId, setOrderId] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const fadeTitle = useFadeIn(0.05);
  const fadeTabs = useFadeIn(0.1);
  const fadeContent = useFadeIn(0.16);

  const canSubmit = issueType !== "" && orderId.length > 0 && description.length > 10;

  if (submitted) {
    return (
      <View style={styles.screen}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
          <DetailTopBar title="Grievance Filed" onBack={() => router.back()} />

          <View style={styles.content}>
            <View style={styles.successIcon}>
              <View style={styles.successCircle}>
                <View style={styles.checkmarkContainer}>
                  <View style={styles.checkShort} />
                  <View style={styles.checkLong} />
                </View>
              </View>
            </View>

            <Text style={styles.successTitle}>Grievance submitted</Text>
            <Text style={styles.successDesc}>
              Your complaint has been registered with the ONDC Issue and
              Grievance Management system. You will receive updates via
              notifications.
            </Text>

            <View style={styles.ticketCard}>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketLabel}>Ticket ID</Text>
                <Text style={styles.ticketValue}>GRV-1043</Text>
              </View>
              <View style={styles.ticketDivider} />
              <View style={styles.ticketRow}>
                <Text style={styles.ticketLabel}>Issue type</Text>
                <Text style={styles.ticketValue}>{issueType}</Text>
              </View>
              <View style={styles.ticketDivider} />
              <View style={styles.ticketRow}>
                <Text style={styles.ticketLabel}>Expected response</Text>
                <Text style={styles.ticketValue}>Within 48 hours</Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                ONDC's IGM framework ensures fair resolution for both sellers
                and buyers. You can track the status of this grievance in the
                History tab.
              </Text>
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
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <DetailTopBar title="Grievances" onBack={() => router.back()} />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>Issue and Grievance</Text>
            <Text style={styles.subtitle}>
              File a complaint through ONDC's IGM framework for fair
              dispute resolution between you and buyers.
            </Text>
          </Animated.View>

          {/* Tabs */}
          <Animated.View style={[fadeTabs, styles.tabRow]}>
            <Pressable
              onPress={() => setTab("new")}
              style={[styles.tab, tab === "new" && styles.tabActive]}
            >
              <Text style={[styles.tabText, tab === "new" && styles.tabTextActive]}>
                New Grievance
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTab("history")}
              style={[styles.tab, tab === "history" && styles.tabActive]}
            >
              <Text style={[styles.tabText, tab === "history" && styles.tabTextActive]}>
                History
              </Text>
            </Pressable>
          </Animated.View>

          <Animated.View style={fadeContent}>
            {tab === "new" ? (
              <>
                {/* Issue type */}
                <Text style={styles.sectionLabel}>ISSUE TYPE</Text>
                <View style={styles.pillGrid}>
                  {ISSUE_TYPES.map((type) => (
                    <Pressable
                      key={type}
                      onPress={() => setIssueType(type)}
                      style={[
                        styles.pill,
                        issueType === type && styles.pillActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.pillText,
                          issueType === type && styles.pillTextActive,
                        ]}
                      >
                        {type}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                {/* Order ID */}
                <FormInput
                  label="Order ID"
                  value={orderId}
                  onChangeText={setOrderId}
                  placeholder="e.g. ORD-4821"
                />

                {/* Description */}
                <View style={styles.textareaContainer}>
                  <Text style={styles.fieldLabel}>Describe the issue</Text>
                  <TextInput
                    style={styles.textarea}
                    value={description}
                    onChangeText={(t) =>
                      t.length <= 500 ? setDescription(t) : null
                    }
                    placeholder="Explain the issue in detail. Include any relevant information like product condition, communication with buyer, etc."
                    placeholderTextColor={tokens.color.textTer}
                    multiline
                    textAlignVertical="top"
                  />
                  <Text style={styles.charCount}>{description.length}/500</Text>
                </View>

                {/* Info */}
                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>
                    All grievances are processed through ONDC's IGM (Issue and
                    Grievance Management) framework. Resolution typically takes
                    48-72 hours. Both parties get fair representation.
                  </Text>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.sectionLabel}>PAST GRIEVANCES</Text>
                {PAST_GRIEVANCES.map((g) => (
                  <View key={g.id} style={styles.historyCard}>
                    <View style={styles.historyHeader}>
                      <Text style={styles.historyId}>{g.id}</Text>
                      <View
                        style={[
                          styles.historyBadge,
                          {
                            backgroundColor:
                              g.status === "resolved"
                                ? tokens.color.positiveSoft
                                : tokens.color.accentSoft,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.historyBadgeText,
                            {
                              color:
                                g.status === "resolved"
                                  ? tokens.color.positive
                                  : tokens.color.accentText,
                            },
                          ]}
                        >
                          {g.status === "resolved" ? "Resolved" : "In Progress"}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.historyType}>{g.type}</Text>
                    <View style={styles.historyMeta}>
                      <Text style={styles.historyMetaText}>{g.date}</Text>
                    </View>
                  </View>
                ))}

                {PAST_GRIEVANCES.length === 0 && (
                  <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No past grievances</Text>
                  </View>
                )}
              </>
            )}
          </Animated.View>

          <View style={{ height: 24 }} />
        </View>
      </ScrollView>

      {tab === "new" && (
        <View style={styles.ctaContainer}>
          <PrimaryButton disabled={!canSubmit} onPress={() => setSubmitted(true)}>
            Submit Grievance
          </PrimaryButton>
        </View>
      )}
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
  // Tabs
  tabRow: {
    flexDirection: "row",
    gap: 0,
    marginTop: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    overflow: "hidden",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: tokens.color.card,
  },
  tabActive: {
    backgroundColor: tokens.color.text,
  },
  tabText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  tabTextActive: {
    color: tokens.color.textOn,
  },
  // Pills
  pillGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  pillActive: {
    backgroundColor: tokens.color.text,
    borderColor: tokens.color.text,
  },
  pillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  pillTextActive: {
    color: tokens.color.textOn,
  },
  // Textarea
  textareaContainer: { marginBottom: 20 },
  fieldLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 7,
  },
  textarea: {
    height: 120,
    padding: 14,
    paddingTop: 14,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
    fontSize: 15,
    fontFamily: tokens.font.regular,
    color: tokens.color.text,
    lineHeight: 22,
  },
  charCount: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    textAlign: "right",
    marginTop: 4,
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
  // History
  historyCard: {
    padding: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    marginBottom: 10,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historyId: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  historyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  historyBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  historyType: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginTop: 6,
  },
  historyMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  historyMetaText: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  // Empty
  emptyContainer: { paddingVertical: 60, alignItems: "center" },
  emptyText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  // Success
  successIcon: {
    alignItems: "center",
    marginBottom: 24,
    marginTop: 20,
  },
  successCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: tokens.color.positiveSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmarkContainer: {
    width: 20,
    height: 16,
    position: "relative",
  },
  checkShort: {
    position: "absolute",
    bottom: 3,
    left: 0,
    width: 8,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
  },
  checkLong: {
    position: "absolute",
    bottom: 5,
    left: 5,
    width: 16,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "-45deg" }],
  },
  successTitle: {
    fontSize: 22,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    textAlign: "center",
    letterSpacing: -0.55,
  },
  successDesc: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 22.5,
    paddingHorizontal: 8,
  },
  // Ticket
  ticketCard: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginTop: 28,
    marginBottom: 20,
  },
  ticketRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  ticketDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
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
});
