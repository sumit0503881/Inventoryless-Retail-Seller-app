import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { useFadeIn } from "../../src/hooks/useFadeIn";

/* ═══════════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════════ */
const PRODUCT = {
  name: "Samsung Galaxy Tab S9",
  variant: "128GB · Graphite",
  price: "55,999",
  returnReason: "Product not as described",
};

const SHIPPED_IMEI = "354832109876543";

const CHECKLIST_ITEMS = [
  "Product received",
  "Correct product",
  "Packaging intact",
  "Powers on",
  "No physical damage",
  "All accessories present",
];

const ISSUE_TYPES = [
  "Does not power on / not functional",
  "Physical damage (scratches, cracks, dents)",
  "Different or wrong product received",
  "IMEI / serial number mismatch",
  "Missing accessories (charger, cable, etc.)",
  "Empty box / nothing inside",
  "Internal parts removed (looks intact outside)",
];

type CheckResult = "pass" | "fail" | null;
type Screen = "inspect" | "dispute" | "accept" | "confirmed" | "disputed";

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function ReturnReceived() {
  const router = useRouter();

  // Screen state
  const [screen, setScreen] = useState<Screen>("inspect");

  // Inspection state
  const [returnedImei, setReturnedImei] = useState("");
  const [checkResults, setCheckResults] = useState<CheckResult[]>(
    CHECKLIST_ITEMS.map(() => null)
  );

  // Dispute state
  const [selectedIssues, setSelectedIssues] = useState<boolean[]>(
    ISSUE_TYPES.map(() => false)
  );
  const [photos, setPhotos] = useState<boolean[]>([false, false, false, false]);
  const [disputeNote, setDisputeNote] = useState("");

  // Animations
  const fadeA = useFadeIn(0.05);
  const fadeB = useFadeIn(0.11);
  const fadeC = useFadeIn(0.17);
  const fadeD = useFadeIn(0.25);

  // Derived state
  const imeiTrimmed = returnedImei.trim();
  const imeiMatch =
    imeiTrimmed.length > 0
      ? imeiTrimmed === SHIPPED_IMEI
        ? "match"
        : "mismatch"
      : null;

  const failCount = checkResults.filter((r) => r === "fail").length;
  const allPass = checkResults.every((r) => r === "pass");
  const anyFail = failCount > 0;
  const allAnswered = checkResults.every((r) => r !== null);
  const showAccept = allPass && imeiMatch === "match";

  const photoCount = photos.filter(Boolean).length;
  const canSubmitDispute = photoCount >= 1 && selectedIssues.some(Boolean);

  // Toggle checklist item
  const setCheck = (index: number, value: CheckResult) => {
    setCheckResults((prev) =>
      prev.map((v, i) => (i === index ? value : v))
    );
  };

  // Toggle issue type
  const toggleIssue = (index: number) => {
    setSelectedIssues((prev) =>
      prev.map((v, i) => (i === index ? !v : v))
    );
  };

  // Add photo (mock)
  const addPhoto = (index: number) => {
    setPhotos((prev) => prev.map((v, i) => (i === index ? true : v)));
  };

  // Remove photo
  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.map((v, i) => (i === index ? false : v)));
  };

  // Pre-select issues based on failed checklist items
  const goToDispute = () => {
    const preSelected = ISSUE_TYPES.map(() => false);
    checkResults.forEach((r, i) => {
      if (r === "fail") {
        // Map checklist failures to issue types
        if (i === 0) preSelected[2] = true; // Product received -> Different product
        if (i === 1) preSelected[2] = true; // Correct product -> Different product
        if (i === 2) preSelected[1] = true; // Packaging intact -> Physical damage
        if (i === 3) preSelected[0] = true; // Powers on -> Does not power on
        if (i === 4) preSelected[1] = true; // No physical damage -> Physical damage
        if (i === 5) preSelected[4] = true; // Accessories -> Missing accessories
      }
    });
    if (imeiMatch === "mismatch") preSelected[3] = true;
    setSelectedIssues(preSelected);
    setScreen("dispute");
  };

  /* ── Confirmed state (post-accept) ── */
  if (screen === "confirmed") {
    return (
      <View style={s.screen}>
        <ScrollView style={s.flex} contentContainerStyle={s.scrollContent}>
          <DetailTopBar title="Return Inspection" onBack={() => router.back()} />
          <View style={s.content}>
            <View style={s.resultIcon}>
              <View style={s.resultCircle}>
                <View style={s.checkmarkContainer}>
                  <View style={s.checkShort} />
                  <View style={s.checkLong} />
                </View>
              </View>
            </View>
            <Text style={s.resultTitle}>Return confirmed</Text>
            <Text style={s.resultDesc}>
              Inspection passed. The refund of {"\u20B9"}{PRODUCT.price} will be
              processed to the buyer within 3-5 business days. Your inventory
              has been auto-restored.
            </Text>
            <Pressable onPress={() => router.back()} style={s.backBtn}>
              <Text style={s.backBtnText}>Back to Orders</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    );
  }

  /* ── Disputed state (post-submit) ── */
  if (screen === "disputed") {
    return (
      <View style={s.screen}>
        <ScrollView style={s.flex} contentContainerStyle={s.scrollContent}>
          <DetailTopBar title="Return Inspection" onBack={() => router.back()} />
          <View style={s.content}>
            <View style={s.resultIcon}>
              <View style={[s.resultCircle, { backgroundColor: tokens.color.cautionSoft }]}>
                <Text style={s.disputeIconText}>!</Text>
              </View>
            </View>
            <Text style={s.resultTitle}>Dispute raised</Text>
            <Text style={s.resultDesc}>
              Your dispute has been escalated to ONDC grievance resolution.
              You'll be notified within 48 hours with next steps. The refund
              is on hold until the dispute is resolved.
            </Text>
            <View style={s.summaryCard}>
              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>Product</Text>
                <Text style={s.summaryValue}>{PRODUCT.name}</Text>
              </View>
              <View style={s.summaryDivider} />
              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>Status</Text>
                <View style={[s.statusBadge, { backgroundColor: tokens.color.cautionSoft }]}>
                  <Text style={[s.statusBadgeText, { color: tokens.color.caution }]}>
                    Dispute in review
                  </Text>
                </View>
              </View>
            </View>
            <Pressable onPress={() => router.back()} style={s.backBtn}>
              <Text style={s.backBtnText}>Back to Orders</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    );
  }

  /* ── Screen C: Accept Return ── */
  if (screen === "accept") {
    return (
      <View style={s.screen}>
        <ScrollView style={s.flex} contentContainerStyle={s.scrollContent}>
          <DetailTopBar title="Return Inspection" onBack={() => setScreen("inspect")} />
          <View style={s.content}>
            {/* Product context with IMEI Match pill */}
            <View style={s.compactProduct}>
              <View style={s.compactProductLeft}>
                <Text style={s.compactProductName}>{PRODUCT.name}</Text>
                <Text style={s.compactProductVariant}>
                  {PRODUCT.variant} · {"\u20B9"}{PRODUCT.price}
                </Text>
              </View>
              <View style={s.matchPill}>
                <Text style={s.matchPillText}>Match</Text>
              </View>
            </View>

            {/* Green success card */}
            <View style={s.successCard}>
              <View style={s.successCircle}>
                <View style={s.checkmarkContainer}>
                  <View style={s.checkShort} />
                  <View style={s.checkLong} />
                </View>
              </View>
              <Text style={s.successTitle}>All checks passed</Text>
              <Text style={s.successSubtitle}>
                6 of 6 items verified. IMEI matches original.
              </Text>
            </View>

            {/* Compact summary */}
            <View style={s.passedList}>
              {CHECKLIST_ITEMS.map((item, i) => (
                <View key={i} style={s.passedRow}>
                  <View style={s.passedCheck}>
                    <View style={s.miniCheckContainer}>
                      <View style={s.miniCheckShort} />
                      <View style={s.miniCheckLong} />
                    </View>
                  </View>
                  <Text style={s.passedLabel}>{item}</Text>
                </View>
              ))}
            </View>

            {/* Refund notice */}
            <Text style={s.refundNotice}>
              Accepting this return will refund {"\u20B9"}{PRODUCT.price} to
              the buyer. The product returns to your inventory.
            </Text>

            {/* Accept Return button */}
            <Pressable
              style={s.acceptBtn}
              onPress={() => setScreen("confirmed")}
            >
              <Text style={s.acceptBtnText}>Accept Return</Text>
            </Pressable>
          </View>
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    );
  }

  /* ── Screen B: Dispute Flow ── */
  if (screen === "dispute") {
    return (
      <View style={s.screen}>
        <ScrollView style={s.flex} contentContainerStyle={s.scrollContent}>
          <DetailTopBar title="Raise Dispute" onBack={() => setScreen("inspect")} />
          <View style={s.content}>
            {/* Product context bar */}
            <Animated.View style={[fadeA, s.compactProduct]}>
              <View style={s.compactProductLeft}>
                <Text style={s.compactProductName}>{PRODUCT.name}</Text>
                <Text style={s.compactProductVariant}>
                  {"\u20B9"}{PRODUCT.price}
                </Text>
              </View>
              <Text style={s.compactTimer}>52:12</Text>
            </Animated.View>

            {/* Issue type selection */}
            <Animated.View style={fadeB}>
              <Text style={s.sectionLabel}>What went wrong?</Text>
              <View style={s.issueList}>
                {ISSUE_TYPES.map((issue, i) => {
                  const selected = selectedIssues[i];
                  return (
                    <Pressable
                      key={i}
                      onPress={() => toggleIssue(i)}
                      style={[
                        s.issueRow,
                        selected && s.issueRowSelected,
                      ]}
                    >
                      <View
                        style={[
                          s.issueCheckbox,
                          selected && s.issueCheckboxSelected,
                        ]}
                      >
                        {selected && (
                          <View style={s.miniCheckContainer}>
                            <View style={[s.miniCheckShort, { backgroundColor: tokens.color.negative }]} />
                            <View style={[s.miniCheckLong, { backgroundColor: tokens.color.negative }]} />
                          </View>
                        )}
                      </View>
                      <Text style={[s.issueLabel, selected && s.issueLabelSelected]}>
                        {issue}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Animated.View>

            {/* Photo upload */}
            <Animated.View style={fadeC}>
              <Text style={s.sectionLabel}>Add photos as evidence</Text>
              <View style={s.photoRow}>
                {photos.map((taken, i) => (
                  <Pressable
                    key={i}
                    onPress={() => {
                      if (taken) return;
                      addPhoto(i);
                    }}
                    style={[
                      s.photoSlot,
                      taken && s.photoSlotTaken,
                    ]}
                  >
                    {taken ? (
                      <View style={s.photoTakenInner}>
                        <Text style={s.photoTakenLabel}>Photo {i + 1}</Text>
                        <Pressable
                          onPress={() => removePhoto(i)}
                          style={s.photoDeleteBtn}
                        >
                          <Text style={s.photoDeleteText}>X</Text>
                        </Pressable>
                      </View>
                    ) : (
                      <View style={s.photoEmptyInner}>
                        <Text style={s.photoPlus}>+</Text>
                        <Text style={s.photoEmptyLabel}>Photo {i + 1}</Text>
                      </View>
                    )}
                  </Pressable>
                ))}
              </View>
              <Text style={s.photoHelper}>
                At least 1 required, up to 4
              </Text>
            </Animated.View>

            {/* Optional text note */}
            <Animated.View style={fadeD}>
              <Text style={s.sectionLabel}>Additional details (optional)</Text>
              <TextInput
                style={s.noteInput}
                placeholder="Describe what you found..."
                placeholderTextColor={tokens.color.textTer}
                value={disputeNote}
                onChangeText={setDisputeNote}
                multiline
                textAlignVertical="top"
              />
            </Animated.View>

            {/* Submit button */}
            <Pressable
              style={[
                s.submitDisputeBtn,
                !canSubmitDispute && s.submitDisputeBtnDisabled,
              ]}
              onPress={() => {
                if (canSubmitDispute) setScreen("disputed");
              }}
              disabled={!canSubmitDispute}
            >
              <Text style={s.submitDisputeBtnText}>Submit Dispute</Text>
            </Pressable>

            <Text style={s.disputeHelper}>
              Dispute goes to ONDC for review. You keep the product until
              resolved. Buyer is not refunded during review.
            </Text>
          </View>
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    );
  }

  /* ── Screen A: Inspection (default) ── */
  return (
    <View style={s.screen}>
      <ScrollView style={s.flex} contentContainerStyle={s.scrollContent}>
        <DetailTopBar title="Return Inspection" onBack={() => router.back()} />

        <View style={s.content}>
          {/* Timer bar */}
          <Animated.View style={[fadeA, s.timerBar]}>
            <Text style={s.timerBarLabel}>Inspect before auto-confirm</Text>
            <Text style={s.timerBarValue}>52:12</Text>
          </Animated.View>

          {/* Product card */}
          <Animated.View style={[fadeA, s.productCard]}>
            <Text style={s.productName}>{PRODUCT.name}</Text>
            <Text style={s.productVariant}>
              {PRODUCT.variant} · {"\u20B9"}{PRODUCT.price}
            </Text>
            <View style={s.productDivider} />
            <Text style={s.returnReason}>{PRODUCT.returnReason}</Text>
          </Animated.View>

          {/* IMEI Verification */}
          <Animated.View style={fadeB}>
            <View style={s.imeiCard}>
              <Text style={s.imeiSectionLabel}>SERIAL / IMEI VERIFICATION</Text>

              <Text style={s.imeiSubLabel}>Shipped (recorded at packing)</Text>
              <Text style={s.imeiValue}>{SHIPPED_IMEI}</Text>

              <View style={s.imeiDivider} />

              <Text style={s.imeiSubLabel}>Returned (scan or enter)</Text>
              <View style={s.imeiInputRow}>
                <TextInput
                  style={s.imeiInput}
                  placeholder="Enter IMEI"
                  placeholderTextColor={tokens.color.textTer}
                  value={returnedImei}
                  onChangeText={setReturnedImei}
                  keyboardType="number-pad"
                  maxLength={15}
                />
                <Pressable style={s.scanBtn}>
                  <Text style={s.scanBtnText}>Scan</Text>
                </Pressable>
              </View>

              {/* Match / Mismatch pill */}
              {imeiMatch !== null && (
                <View
                  style={[
                    s.imeiResultPill,
                    {
                      backgroundColor:
                        imeiMatch === "match"
                          ? tokens.color.positiveSoft
                          : tokens.color.negativeSoft,
                    },
                  ]}
                >
                  <Text
                    style={[
                      s.imeiResultText,
                      {
                        color:
                          imeiMatch === "match"
                            ? tokens.color.positive
                            : tokens.color.negative,
                      },
                    ]}
                  >
                    {imeiMatch === "match" ? "Match" : "Mismatch"}
                  </Text>
                </View>
              )}
            </View>
          </Animated.View>

          {/* Pass/Fail Checklist */}
          <Animated.View style={fadeC}>
            <Text style={s.sectionLabel}>Inspection checklist</Text>
            <Text style={s.sectionSubtitle}>
              Tap the result for each item
            </Text>

            <View style={s.checklistContainer}>
              {CHECKLIST_ITEMS.map((item, i) => {
                const result = checkResults[i];
                return (
                  <View
                    key={i}
                    style={[
                      s.checklistItem,
                      i < CHECKLIST_ITEMS.length - 1 && s.checklistItemBorder,
                    ]}
                  >
                    <Text
                      style={[
                        s.checklistLabel,
                        result === "fail" && s.checklistLabelFail,
                      ]}
                    >
                      {item}
                    </Text>
                    <View style={s.toggleRow}>
                      {/* Pass button */}
                      <Pressable
                        onPress={() => setCheck(i, result === "pass" ? null : "pass")}
                        style={[
                          s.toggleBtn,
                          result === "pass" && s.toggleBtnPass,
                        ]}
                      >
                        <View style={s.miniCheckContainer}>
                          <View
                            style={[
                              s.miniCheckShort,
                              {
                                backgroundColor:
                                  result === "pass"
                                    ? tokens.color.textOn
                                    : tokens.color.textTer,
                              },
                            ]}
                          />
                          <View
                            style={[
                              s.miniCheckLong,
                              {
                                backgroundColor:
                                  result === "pass"
                                    ? tokens.color.textOn
                                    : tokens.color.textTer,
                              },
                            ]}
                          />
                        </View>
                      </Pressable>
                      {/* Fail button */}
                      <Pressable
                        onPress={() => setCheck(i, result === "fail" ? null : "fail")}
                        style={[
                          s.toggleBtn,
                          result === "fail" && s.toggleBtnFail,
                        ]}
                      >
                        <Text
                          style={[
                            s.toggleX,
                            {
                              color:
                                result === "fail"
                                  ? tokens.color.textOn
                                  : tokens.color.textTer,
                            },
                          ]}
                        >
                          X
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </View>
          </Animated.View>

          {/* Result prompt */}
          <Animated.View style={fadeD}>
            {allAnswered && anyFail && (
              <>
                <View style={s.failBox}>
                  <Text style={s.failBoxTitle}>
                    {failCount} issue{failCount > 1 ? "s" : ""} found
                  </Text>
                  <Text style={s.failBoxDesc}>
                    {checkResults
                      .map((r, i) => (r === "fail" ? CHECKLIST_ITEMS[i] : null))
                      .filter(Boolean)
                      .join(", ")}
                    {imeiMatch === "mismatch" ? ", IMEI mismatch" : ""}
                  </Text>
                </View>
                <Pressable style={s.addEvidenceBtn} onPress={goToDispute}>
                  <Text style={s.addEvidenceBtnText}>Add Evidence</Text>
                </Pressable>
              </>
            )}

            {allAnswered && !anyFail && imeiMatch === "mismatch" && (
              <>
                <View style={s.failBox}>
                  <Text style={s.failBoxTitle}>IMEI mismatch</Text>
                  <Text style={s.failBoxDesc}>
                    The returned product IMEI does not match the shipped IMEI.
                  </Text>
                </View>
                <Pressable style={s.addEvidenceBtn} onPress={goToDispute}>
                  <Text style={s.addEvidenceBtnText}>Add Evidence</Text>
                </Pressable>
              </>
            )}

            {showAccept && (
              <Pressable
                style={s.acceptBtn}
                onPress={() => setScreen("accept")}
              >
                <Text style={s.acceptBtnText}>Accept Return</Text>
              </Pressable>
            )}

            {!allAnswered && (
              <Text style={s.hintText}>
                Complete all checklist items and verify IMEI to proceed.
              </Text>
            )}
          </Animated.View>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════
   STYLES
   ═══════════════════════════════════════════════════════ */
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 22, paddingTop: 8 },

  // Timer bar
  timerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: tokens.color.cautionSoft,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: tokens.radius.md,
    marginBottom: 16,
  },
  timerBarLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
  },
  timerBarValue: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
    fontVariant: ["tabular-nums"],
  },

  // Product card
  productCard: {
    padding: 16,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.bgAlt,
    marginBottom: 20,
  },
  productName: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 4,
  },
  productDivider: {
    height: 1,
    backgroundColor: tokens.color.borderLight,
    marginVertical: 10,
  },
  returnReason: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.negative,
  },

  // IMEI verification
  imeiCard: {
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    padding: 16,
    marginBottom: 20,
  },
  imeiSectionLabel: {
    fontSize: 10,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  imeiSubLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 4,
  },
  imeiValue: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    fontVariant: ["tabular-nums"],
    letterSpacing: 1,
    marginBottom: 12,
  },
  imeiDivider: {
    height: 1,
    backgroundColor: tokens.color.borderLight,
    marginBottom: 12,
  },
  imeiInputRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  imeiInput: {
    flex: 1,
    height: 42,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.sm,
    paddingHorizontal: 12,
    fontSize: 15,
    fontFamily: tokens.font.medium,
    fontVariant: ["tabular-nums"],
    color: tokens.color.text,
  },
  scanBtn: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  scanBtnText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textOn,
  },
  imeiResultPill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  imeiResultText: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
  },

  // Section labels
  sectionLabel: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 10,
  },

  // Checklist
  checklistContainer: {
    marginBottom: 20,
  },
  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  checklistItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.borderLight,
  },
  checklistLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    flex: 1,
    marginRight: 12,
  },
  checklistLabelFail: {
    color: tokens.color.negative,
    fontFamily: tokens.font.bold,
  },
  toggleRow: {
    flexDirection: "row",
    gap: 8,
  },
  toggleBtn: {
    width: 34,
    height: 30,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleBtnPass: {
    backgroundColor: tokens.color.positive,
    borderColor: tokens.color.positive,
  },
  toggleBtnFail: {
    backgroundColor: tokens.color.negative,
    borderColor: tokens.color.negative,
  },
  toggleX: {
    fontSize: 13,
    fontFamily: tokens.font.bold,
  },

  // Mini checkmark (shared)
  miniCheckContainer: {
    width: 10,
    height: 8,
    position: "relative",
  },
  miniCheckShort: {
    position: "absolute",
    bottom: 1,
    left: 0,
    width: 4,
    height: 1.5,
    backgroundColor: tokens.color.positive,
    borderRadius: 0.5,
    transform: [{ rotate: "45deg" }],
  },
  miniCheckLong: {
    position: "absolute",
    bottom: 2,
    left: 2,
    width: 8,
    height: 1.5,
    backgroundColor: tokens.color.positive,
    borderRadius: 0.5,
    transform: [{ rotate: "-45deg" }],
  },

  // Fail box
  failBox: {
    backgroundColor: tokens.color.negativeSoft,
    borderRadius: tokens.radius.md,
    padding: 14,
    marginBottom: 14,
  },
  failBoxTitle: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.negative,
    marginBottom: 4,
  },
  failBoxDesc: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.negative,
    lineHeight: 18,
  },

  // Add evidence button
  addEvidenceBtn: {
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.negative,
    alignItems: "center",
    justifyContent: "center",
  },
  addEvidenceBtnText: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },

  // Accept button
  acceptBtn: {
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  acceptBtnText: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },

  hintText: {
    textAlign: "center",
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 8,
  },

  // ── Dispute screen ──
  compactProduct: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    padding: 14,
    marginBottom: 20,
  },
  compactProductLeft: { flex: 1 },
  compactProductName: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  compactProductVariant: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginTop: 2,
  },
  compactTimer: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
    fontVariant: ["tabular-nums"],
    marginLeft: 12,
  },

  // Issue types
  issueList: {
    marginBottom: 20,
  },
  issueRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: tokens.radius.sm,
    marginBottom: 6,
    gap: 10,
  },
  issueRowSelected: {
    backgroundColor: tokens.color.negativeSoft,
  },
  issueCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  issueCheckboxSelected: {
    borderColor: tokens.color.negative,
    backgroundColor: tokens.color.negativeSoft,
  },
  issueLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    flex: 1,
  },
  issueLabelSelected: {
    color: tokens.color.negative,
  },

  // Photo upload
  photoRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
    marginBottom: 6,
  },
  photoSlot: {
    width: 72,
    height: 72,
    borderRadius: tokens.radius.sm,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  photoSlotTaken: {
    borderStyle: "solid",
    borderColor: tokens.color.accent,
  },
  photoEmptyInner: {
    alignItems: "center",
  },
  photoPlus: {
    fontSize: 20,
    color: tokens.color.textTer,
    marginBottom: 2,
  },
  photoEmptyLabel: {
    fontSize: 9,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  photoTakenInner: {
    alignItems: "center",
    width: "100%",
    height: "100%",
    justifyContent: "center",
  },
  photoTakenLabel: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accent,
  },
  photoDeleteBtn: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: tokens.color.negative,
    alignItems: "center",
    justifyContent: "center",
  },
  photoDeleteText: {
    fontSize: 9,
    fontWeight: "700",
    color: tokens.color.textOn,
  },
  photoHelper: {
    fontSize: 11,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 20,
  },

  // Note input
  noteInput: {
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.sm,
    padding: 12,
    minHeight: 60,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.text,
    marginTop: 8,
    marginBottom: 20,
  },

  // Submit dispute
  submitDisputeBtn: {
    height: 52,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.negative,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  submitDisputeBtnDisabled: {
    opacity: 0.4,
  },
  submitDisputeBtnText: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  disputeHelper: {
    fontSize: 11,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    lineHeight: 16,
    textAlign: "center",
    paddingHorizontal: 8,
  },

  // ── Accept screen ──
  matchPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.positiveSoft,
    marginLeft: 12,
  },
  matchPillText: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
  },
  successCard: {
    backgroundColor: tokens.color.positiveSoft,
    borderRadius: tokens.radius.md,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(26,141,79,0.15)",
  },
  successCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.color.positive,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  successTitle: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.positive,
    marginBottom: 4,
  },
  successSubtitle: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
  },
  passedList: {
    marginBottom: 16,
  },
  passedRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    gap: 10,
  },
  passedCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: tokens.color.positiveSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  passedLabel: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.text,
  },
  refundNotice: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    lineHeight: 18,
    marginBottom: 16,
    textAlign: "center",
    paddingHorizontal: 8,
  },

  // ── Result states ──
  resultIcon: {
    alignItems: "center",
    paddingTop: 40,
    marginBottom: 20,
  },
  resultCircle: {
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
    bottom: 4,
    left: 4,
    width: 16,
    height: 3,
    backgroundColor: tokens.color.positive,
    borderRadius: 1.5,
    transform: [{ rotate: "-45deg" }],
  },
  disputeIconText: {
    fontSize: 24,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
  },
  resultTitle: {
    fontSize: 22,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    textAlign: "center",
    letterSpacing: -0.44,
  },
  resultDesc: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 8,
    paddingHorizontal: 12,
    marginBottom: 28,
  },
  summaryCard: {
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
    padding: 16,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  summaryValue: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    flex: 1,
    textAlign: "right",
    marginLeft: 16,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: tokens.color.borderLight,
    marginVertical: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  backBtn: {
    height: 48,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
  },
  backBtnText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
});
