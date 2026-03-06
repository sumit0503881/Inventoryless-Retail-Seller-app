import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SelectionCard } from "../../src/components/SelectionCard";
import { SellerCancelSheet } from "../../src/components/SellerCancelSheet";
import { useFadeIn } from "../../src/hooks/useFadeIn";

function PackTimer({ minutes, seconds: secs }: { minutes: number; seconds: number }) {
  const total = minutes * 60 + secs;
  const [time, setTime] = useState(total);

  useEffect(() => {
    const i = setInterval(() => setTime((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 600;
  const pct = (time / total) * 100;

  return (
    <View>
      <View style={tStyles.row}>
        <Text style={tStyles.label}>Pack before</Text>
        <Text
          style={[
            tStyles.time,
            { color: urgent ? tokens.color.negative : tokens.color.text },
          ]}
        >
          {m}:{s.toString().padStart(2, "0")}
        </Text>
      </View>
      <View style={tStyles.track}>
        <View
          style={[
            tStyles.fill,
            {
              width: `${pct}%`,
              backgroundColor: urgent ? tokens.color.negative : tokens.color.positive,
            },
          ]}
        />
      </View>
    </View>
  );
}

const tStyles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 },
  label: { fontSize: 13, fontFamily: tokens.font.medium, color: tokens.color.textSec },
  time: { fontSize: 22, fontFamily: tokens.font.bold, fontVariant: ["tabular-nums"], letterSpacing: -0.44 },
  track: { height: 4, borderRadius: tokens.radius.pill, backgroundColor: tokens.color.bgAlt, overflow: "hidden" },
  fill: { height: "100%", borderRadius: tokens.radius.pill },
});

function CheckItem({
  checked,
  onToggle,
  label,
  helper,
  hasBorder,
}: {
  checked: boolean;
  onToggle: () => void;
  label: string;
  helper?: string;
  hasBorder?: boolean;
}) {
  return (
    <Pressable
      onPress={onToggle}
      style={[checkStyles.row, hasBorder && checkStyles.border]}
    >
      <View
        style={[
          checkStyles.box,
          checked ? checkStyles.boxChecked : checkStyles.boxUnchecked,
        ]}
      >
        {checked && (
          <View style={checkStyles.checkmark}>
            <View style={checkStyles.checkShort} />
            <View style={checkStyles.checkLong} />
          </View>
        )}
      </View>
      <View style={checkStyles.textWrap}>
        <Text style={checkStyles.label}>{label}</Text>
        {helper && <Text style={checkStyles.helper}>{helper}</Text>}
      </View>
    </Pressable>
  );
}

const checkStyles = StyleSheet.create({
  row: { flexDirection: "row", gap: 14, alignItems: "flex-start", paddingVertical: 16 },
  border: { borderBottomWidth: 1, borderBottomColor: tokens.color.border },
  box: { width: 24, height: 24, borderRadius: 7, alignItems: "center", justifyContent: "center", marginTop: 1 },
  boxUnchecked: { borderWidth: 2, borderColor: tokens.color.border, backgroundColor: tokens.color.card },
  boxChecked: { backgroundColor: tokens.color.accent },
  checkmark: { width: 12, height: 10, position: "relative" },
  checkShort: { position: "absolute", bottom: 2, left: 0, width: 5, height: 2, backgroundColor: "#FFF", borderRadius: 1, transform: [{ rotate: "45deg" }] },
  checkLong: { position: "absolute", bottom: 3, left: 3, width: 10, height: 2, backgroundColor: "#FFF", borderRadius: 1, transform: [{ rotate: "-45deg" }] },
  textWrap: { flex: 1 },
  label: { fontSize: 15, fontFamily: tokens.font.medium, color: tokens.color.text, lineHeight: 20 },
  helper: { fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer, marginTop: 2, lineHeight: 18 },
});

const DELIVERY_OPTIONS = [
  { id: "self", title: "Self-deliver", description: "You deliver to the buyer directly", detail: "Higher margin, no logistics fee" },
  { id: "partner", title: "Logistics partner", description: "A delivery agent picks up from your store", detail: "₹150 will be deducted from your earnings" },
];

export default function PackOrder() {
  const router = useRouter();
  const [checks, setChecks] = useState({ serial: false, packed: false, invoice: false });
  const [delivery, setDelivery] = useState("");
  const [showCancelSheet, setShowCancelSheet] = useState(false);
  const [imei, setImei] = useState("");
  const [imeiFocused, setImeiFocused] = useState(false);

  const fadeTimer = useFadeIn(0.05);
  const fadeBadge = useFadeIn(0.08);
  const fadeProduct = useFadeIn(0.12);
  const fadeAddress = useFadeIn(0.16);
  const fadeChecklist = useFadeIn(0.22);
  const fadeDelivery = useFadeIn(0.28);

  const allChecked = checks.serial && checks.packed && checks.invoice;
  const canDispatch = allChecked && delivery !== "";

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <DetailTopBar title="Pack Order" onBack={() => router.back()} />
          <View style={styles.content}>
            {/* Timer */}
            <Animated.View style={[fadeTimer, { marginBottom: 24 }]}>
              <PackTimer minutes={25} seconds={0} />
            </Animated.View>

            {/* Status */}
            <Animated.View style={[fadeBadge, styles.badgeRow]}>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>ACCEPTED</Text>
              </View>
            </Animated.View>

            {/* Product card */}
            <Animated.View style={[fadeProduct, styles.card]}>
              <View style={styles.productRow}>
                <View style={styles.flex}>
                  <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
                  <Text style={styles.productVariant}>256GB · Titanium Black · Qty: 1</Text>
                </View>
                <Text style={styles.productPrice}>₹1,29,999</Text>
              </View>
            </Animated.View>

            {/* Delivery address */}
            <Animated.View style={[fadeAddress, styles.card]}>
              <Text style={styles.sectionLabel}>DELIVER TO</Text>
              <Text style={styles.addressLine1}>Flat 402, Tower B, The Palm Springs</Text>
              <Text style={styles.addressLine2}>Sector 45, Gurgaon, Haryana 122003</Text>
              <View style={styles.distancePill}>
                <Text style={styles.distanceText}>2.3 km away</Text>
              </View>
            </Animated.View>

            {/* Packing checklist */}
            <Animated.View style={fadeChecklist}>
              <Text style={[styles.sectionLabel, { marginTop: 8 }]}>PACKING CHECKLIST</Text>
              <CheckItem checked={checks.serial} onToggle={() => setChecks((p) => ({ ...p, serial: !p.serial }))} label="Serial number verified" helper="Check the IMEI/serial matches the product box" hasBorder />
              <CheckItem checked={checks.packed} onToggle={() => setChecks((p) => ({ ...p, packed: !p.packed }))} label="Product packed securely" helper="Sealed box with all accessories and warranty card" hasBorder />
              <CheckItem checked={checks.invoice} onToggle={() => setChecks((p) => ({ ...p, invoice: !p.invoice }))} label="Invoice printed or attached" helper="GST invoice must be included in the package" />

              <Text style={[styles.sectionLabel, { marginTop: 8 }]}>IMEI NUMBER</Text>
              <View style={styles.imeiRow}>
                <View style={[styles.imeiInput, imeiFocused && styles.imeiInputFocused]}>
                  <TextInput
                    style={styles.imeiText}
                    value={imei}
                    onChangeText={(t) => setImei(t.replace(/[^0-9]/g, "").slice(0, 15))}
                    placeholder="Enter 15-digit IMEI"
                    placeholderTextColor={tokens.color.textTer}
                    keyboardType="number-pad"
                    maxLength={15}
                    onFocus={() => setImeiFocused(true)}
                    onBlur={() => setImeiFocused(false)}
                  />
                </View>
                <Pressable style={styles.scanButton} onPress={() => {}}>
                  <Text style={styles.scanButtonText}>Scan</Text>
                </Pressable>
              </View>
              <Text style={styles.imeiHelper}>Dial *#06# on the phone or scan box barcode</Text>
            </Animated.View>

            {/* Delivery method */}
            <Animated.View style={[fadeDelivery, { marginTop: 24 }]}>
              <Text style={styles.sectionLabel}>DELIVERY METHOD</Text>
              {DELIVERY_OPTIONS.map((opt) => (
                <View key={opt.id}>
                  <SelectionCard
                    title={opt.title}
                    description={opt.description}
                    selected={delivery === opt.id}
                    onPress={() => setDelivery(opt.id)}
                    mode="radio"
                  />
                  {delivery === opt.id && (
                    <View style={styles.detailBox}>
                      <Text style={styles.detailText}>{opt.detail}</Text>
                    </View>
                  )}
                </View>
              ))}
            </Animated.View>

            {delivery === "self" && (
              <View style={styles.selfInfo}>
                <Text style={styles.selfInfoText}>
                  Self-delivery saves ₹150. You must deliver within the 4-hour window to maintain your rating.
                </Text>
              </View>
            )}

            {/* Cancel link */}
            <Pressable
              onPress={() => setShowCancelSheet(true)}
              style={styles.cancelLink}
            >
              <Text style={styles.cancelLinkText}>Cancel this order</Text>
            </Pressable>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        <View style={styles.ctaContainer}>
          <PrimaryButton disabled={!canDispatch} onPress={() => router.push(delivery === "self" ? "/(main)/delivery-tracking" : "/(main)/pickup-otp")}>
            {delivery === "self" ? "Mark as Out for Delivery" : "Ready for Pickup"}
          </PrimaryButton>
          {!canDispatch && (
            <Text style={styles.ctaHelper}>Complete checklist and choose delivery method</Text>
          )}
        </View>
      </KeyboardAvoidingView>

      <SellerCancelSheet
        visible={showCancelSheet}
        orderSummary={{
          product: "Samsung Galaxy S24 Ultra",
          variant: "256GB - Titanium Black",
          price: "₹1,29,999",
        }}
        currentCancellationRate={1.2}
        riderAssigned={false}
        onCancel={() => {
          setShowCancelSheet(false);
          router.push("/(main)/seller-cancellation");
        }}
        onClose={() => setShowCancelSheet(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: { paddingHorizontal: 24 },
  badgeRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: tokens.radius.pill, backgroundColor: tokens.color.positiveSoft },
  statusBadgeText: { fontSize: 11, fontFamily: tokens.font.bold, color: tokens.color.positive, letterSpacing: 0.44, textTransform: "uppercase" },
  orderId: { fontSize: 13, fontFamily: tokens.font.medium, color: tokens.color.textTer },
  card: { padding: 18, paddingHorizontal: 20, borderWidth: 1, borderColor: tokens.color.border, borderRadius: tokens.radius.lg, marginBottom: 16 },
  sectionLabel: { fontSize: 11, fontFamily: tokens.font.bold, color: tokens.color.textTer, textTransform: "uppercase", letterSpacing: 0.88, marginBottom: 14 },
  productRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  productName: { fontSize: 16, fontFamily: tokens.font.semiBold, color: tokens.color.text },
  productVariant: { fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer, marginTop: 2 },
  productPrice: { fontSize: 17, fontFamily: tokens.font.bold, color: tokens.color.text },
  addressLine1: { fontSize: 15, fontFamily: tokens.font.medium, color: tokens.color.text, lineHeight: 22 },
  addressLine2: { fontSize: 14, fontFamily: tokens.font.regular, color: tokens.color.textSec, marginTop: 2, lineHeight: 20 },
  distancePill: { marginTop: 10, alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: tokens.radius.pill, backgroundColor: tokens.color.bgAlt },
  distanceText: { fontSize: 12, fontFamily: tokens.font.semiBold, color: tokens.color.textSec },
  fieldLabel: { fontSize: 14, fontFamily: tokens.font.medium, color: tokens.color.textSec, marginBottom: 7 },
  input: { flexDirection: "row", alignItems: "center", height: 54, paddingHorizontal: 18, borderWidth: 1.5, borderColor: tokens.color.border, borderRadius: tokens.radius.md, backgroundColor: tokens.color.card },
  inputFocused: { backgroundColor: tokens.color.accentSoft, borderColor: tokens.color.accent },
  inputText: { flex: 1, fontSize: 16, fontFamily: tokens.font.medium, color: tokens.color.text, letterSpacing: 0.8, padding: 0 },
  helper: { marginTop: 6, fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer },
  detailBox: { marginTop: -4, marginBottom: 10, paddingHorizontal: 18, paddingVertical: 10, borderTopWidth: 1, borderTopColor: tokens.color.border },
  detailText: { fontSize: 13, fontFamily: tokens.font.medium, color: tokens.color.accentText },
  selfInfo: { padding: 14, paddingHorizontal: 18, backgroundColor: tokens.color.positiveSoft, borderLeftWidth: 3, borderLeftColor: tokens.color.positive, borderTopRightRadius: tokens.radius.sm, borderBottomRightRadius: tokens.radius.sm, marginBottom: 16 },
  selfInfoText: { fontSize: 13, fontFamily: tokens.font.medium, color: tokens.color.positive, lineHeight: 19.5 },
  ctaContainer: { paddingTop: 16, paddingHorizontal: 24, paddingBottom: 36, backgroundColor: tokens.color.bg, borderTopWidth: 1, borderTopColor: tokens.color.border },
  ctaHelper: { textAlign: "center", marginTop: 10, fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer },
  cancelLink: { alignItems: "center", paddingVertical: 16, marginTop: 8 },
  cancelLinkText: { fontSize: 13, fontFamily: tokens.font.medium, color: tokens.color.negative },
  imeiRow: { flexDirection: "row", gap: 10, marginBottom: 6 },
  imeiInput: {
    flex: 1, flexDirection: "row", alignItems: "center", height: 54,
    paddingHorizontal: 18, borderWidth: 1.5, borderColor: tokens.color.border,
    borderRadius: tokens.radius.md, backgroundColor: tokens.color.card,
  },
  imeiInputFocused: { backgroundColor: tokens.color.accentSoft, borderColor: tokens.color.accent },
  imeiText: { flex: 1, fontSize: 16, fontFamily: tokens.font.medium, color: tokens.color.text, letterSpacing: 0.8, padding: 0 },
  scanButton: {
    height: 54, paddingHorizontal: 20, borderWidth: 1.5,
    borderColor: tokens.color.accent, borderRadius: tokens.radius.md,
    alignItems: "center", justifyContent: "center",
  },
  scanButtonText: { fontSize: 14, fontFamily: tokens.font.bold, color: tokens.color.accentText },
  imeiHelper: { fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer, marginBottom: 16 },
});
