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
import { BottomNav } from "../../src/components/BottomNav";
import { useFadeIn } from "../../src/hooks/useFadeIn";
import { playSound } from "../../src/utils/sounds";

// Toggle component (same as Dashboard)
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

function ToggleRow({
  label,
  checked,
  onChange,
  hasBorder,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hasBorder?: boolean;
}) {
  return (
    <View style={[rowStyles.row, hasBorder && rowStyles.border]}>
      <Text style={rowStyles.label}>{label}</Text>
      <Toggle checked={checked} onChange={onChange} />
    </View>
  );
}

function ChevronRow({
  label,
  hasBorder,
  onPress,
}: {
  label: string;
  hasBorder?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[rowStyles.row, hasBorder && rowStyles.border]}
    >
      <Text style={rowStyles.label}>{label}</Text>
      <View style={rowStyles.chevronRight}>
        <View style={[rowStyles.chevronLine, rowStyles.chevronLineTop]} />
        <View style={[rowStyles.chevronLine, rowStyles.chevronLineBot]} />
      </View>
    </Pressable>
  );
}

function SoundToggleRow({
  label,
  checked,
  onChange,
  onPreview,
  hasBorder,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  onPreview: () => void;
  hasBorder?: boolean;
}) {
  return (
    <View style={[rowStyles.row, hasBorder && rowStyles.border]}>
      <Text style={rowStyles.label}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <Pressable onPress={onPreview}>
          <Text style={{ fontSize: 13, fontFamily: tokens.font.semiBold, color: tokens.color.accentText }}>
            Preview
          </Text>
        </Pressable>
        <Toggle checked={checked} onChange={onChange} />
      </View>
    </View>
  );
}

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  label: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  chevronRight: { width: 8, height: 14, justifyContent: "center" },
  chevronLine: {
    position: "absolute",
    width: 7,
    height: 1.5,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
  },
  chevronLineTop: { top: 2, transform: [{ rotate: "45deg" }] },
  chevronLineBot: { bottom: 2, transform: [{ rotate: "-45deg" }] },
});

export default function Settings() {
  const router = useRouter();
  const [storeOnline, setStoreOnline] = useState(true);
  const [autoAccept, setAutoAccept] = useState(false);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [dailySummary, setDailySummary] = useState(true);
  const [buyNowSound, setBuyNowSound] = useState(true);
  const [bidSound, setBidSound] = useState(true);
  const [stockSound, setStockSound] = useState(true);
  const [vibration, setVibration] = useState(true);

  const fadeTitle = useFadeIn(0);
  const fadeStore = useFadeIn(0.06);
  const fadeNotif = useFadeIn(0.12);
  const fadeSounds = useFadeIn(0.15);
  const fadeAccount = useFadeIn(0.21);
  const fadeSupport = useFadeIn(0.27);
  const fadeSignOut = useFadeIn(0.33);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View style={[fadeTitle, styles.header]}>
          <Text style={styles.title}>Settings</Text>
        </Animated.View>

        {/* Store section */}
        <Animated.View style={[fadeStore, styles.section]}>
          <Text style={styles.sectionLabel}>STORE</Text>
          <ToggleRow
            label="Store online"
            checked={storeOnline}
            onChange={setStoreOnline}
            hasBorder
          />
          <ToggleRow
            label="Auto-accept Buy Now"
            checked={autoAccept}
            onChange={setAutoAccept}
          />
        </Animated.View>

        <View style={styles.divider} />

        {/* Notifications section */}
        <Animated.View style={[fadeNotif, styles.section]}>
          <Text style={styles.sectionLabel}>NOTIFICATIONS</Text>
          <ToggleRow
            label="Order alerts"
            checked={orderAlerts}
            onChange={setOrderAlerts}
            hasBorder
          />
          <ToggleRow
            label="Daily summary"
            checked={dailySummary}
            onChange={setDailySummary}
            hasBorder
          />
          <ChevronRow
            label="WhatsApp Alerts"
            onPress={() => router.push("/(main)/whatsapp-settings")}
          />
        </Animated.View>

        <View style={styles.divider} />

        {/* Sounds section */}
        <Animated.View style={[fadeSounds, styles.section]}>
          <Text style={styles.sectionLabel}>SOUNDS</Text>
          <SoundToggleRow
            label="Buy Now alert"
            checked={buyNowSound}
            onChange={setBuyNowSound}
            onPreview={() => playSound("buyNow")}
            hasBorder
          />
          <SoundToggleRow
            label="Bid request tone"
            checked={bidSound}
            onChange={setBidSound}
            onPreview={() => playSound("bidRequest")}
            hasBorder
          />
          <SoundToggleRow
            label="Stock check sound"
            checked={stockSound}
            onChange={setStockSound}
            onPreview={() => playSound("stockCheck")}
            hasBorder
          />
          <ToggleRow
            label="Vibration"
            checked={vibration}
            onChange={setVibration}
          />
        </Animated.View>

        <View style={styles.divider} />

        {/* Account section */}
        <Animated.View style={[fadeAccount, styles.section]}>
          <Text style={styles.sectionLabel}>ACCOUNT</Text>
          <ChevronRow label="Store details" hasBorder />
          <ChevronRow label="Bank account" hasBorder />
          <ChevronRow label="Documents" />
        </Animated.View>

        <View style={styles.divider} />

        {/* Support section */}
        <Animated.View style={[fadeSupport, styles.section]}>
          <Text style={styles.sectionLabel}>SUPPORT</Text>
          <ChevronRow label="Help centre" hasBorder onPress={() => router.push("/(main)/help-centre")} />
          <ChevronRow label="Report a problem" hasBorder onPress={() => router.push("/(main)/report-problem")} />
          <ChevronRow label="Grievances and disputes" hasBorder onPress={() => router.push("/(main)/grievance")} />
          <ChevronRow label="About ONDC" />
        </Animated.View>

        {/* Sign out */}
        <Animated.View style={[fadeSignOut, styles.signOutContainer]}>
          <Pressable style={styles.signOutButton}>
            <Text style={styles.signOutText}>Sign out</Text>
          </Pressable>
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  // Header
  header: { paddingTop: 52, paddingHorizontal: 24, marginBottom: 8 },
  title: {
    fontSize: 18,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.36,
  },
  // Sections
  section: { paddingHorizontal: 24, paddingTop: 20 },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  divider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginHorizontal: 24,
    marginTop: 4,
  },
  // Sign out
  signOutContainer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: "center",
  },
  signOutButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  signOutText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
});
