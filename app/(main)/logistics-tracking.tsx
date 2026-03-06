import { useState, useEffect } from "react";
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
import { useFadeIn } from "../../src/hooks/useFadeIn";

interface TimelineStep {
  label: string;
  time: string;
  done: boolean;
}

const TIMELINE: TimelineStep[] = [
  { label: "Order packed", time: "10:52 AM", done: true },
  { label: "Rider assigned", time: "11:05 AM", done: true },
  { label: "Picked up from store", time: "11:22 AM", done: true },
  { label: "In transit", time: "11:45 AM", done: true },
  { label: "Out for delivery", time: "12:30 PM", done: false },
  { label: "Delivered", time: "\u2014", done: false },
];

function ETATimer() {
  const [minutes, setMinutes] = useState(42);

  useEffect(() => {
    const i = setInterval(() => setMinutes((prev) => Math.max(0, prev - 1)), 60000);
    return () => clearInterval(i);
  }, []);

  return (
    <View style={etaStyles.container}>
      <Text style={etaStyles.label}>Estimated delivery</Text>
      <Text style={etaStyles.value}>{minutes} min remaining</Text>
    </View>
  );
}

const etaStyles = StyleSheet.create({
  container: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.accentSoft,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    marginBottom: 4,
  },
  value: {
    fontSize: 22,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    letterSpacing: -0.44,
  },
});

export default function LogisticsTracking() {
  const router = useRouter();

  const fadeBadge = useFadeIn(0.05);
  const fadeRider = useFadeIn(0.11);
  const fadeTimeline = useFadeIn(0.17);
  const fadeEta = useFadeIn(0.23);
  const fadeTracking = useFadeIn(0.29);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Track Delivery" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Status badge */}
          <Animated.View style={[fadeBadge, styles.badgeRow]}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>IN TRANSIT</Text>
            </View>
          </Animated.View>

          {/* Rider info card */}
          <Animated.View style={[fadeRider, styles.riderCard]}>
            <Text style={styles.sectionLabel}>DELIVERY PARTNER</Text>
            <View style={styles.riderRow}>
              <View style={styles.riderAvatar}>
                <Text style={styles.riderAvatarText}>RK</Text>
              </View>
              <View style={styles.riderInfo}>
                <Text style={styles.riderName}>Rajesh Kumar</Text>
                <Text style={styles.riderCompany}>Shadowfax Logistics</Text>
              </View>
            </View>

            <View style={styles.riderDivider} />

            <View style={styles.riderDetails}>
              {[
                { label: "Vehicle", value: "Bike · DL-5S-AB-1234" },
                { label: "Phone", value: "+91 98765 43210" },
                { label: "Pickup OTP", value: "Verified" },
              ].map((row, i) => (
                <View
                  key={i}
                  style={[
                    styles.riderDetailRow,
                    i < 2 && styles.riderDetailBorder,
                  ]}
                >
                  <Text style={styles.riderDetailLabel}>{row.label}</Text>
                  <Text
                    style={[
                      styles.riderDetailValue,
                      row.label === "Pickup OTP" && {
                        color: tokens.color.positive,
                      },
                    ]}
                  >
                    {row.value}
                  </Text>
                </View>
              ))}
            </View>

            <Pressable style={styles.contactButton}>
              <Text style={styles.contactButtonText}>Contact rider</Text>
            </Pressable>
          </Animated.View>

          {/* ETA */}
          <Animated.View style={fadeEta}>
            <ETATimer />
          </Animated.View>

          {/* Timeline */}
          <Animated.View style={[fadeTimeline, { marginTop: 4 }]}>
            <Text style={styles.sectionLabel}>DELIVERY PROGRESS</Text>
            <View style={styles.timeline}>
              {TIMELINE.map((step, i) => {
                const isLast = i === TIMELINE.length - 1;
                const circleColor = step.done
                  ? tokens.color.accent
                  : tokens.color.border;

                return (
                  <View key={i} style={styles.timelineStep}>
                    <View style={styles.timelineLeft}>
                      <View
                        style={[
                          styles.timelineCircle,
                          step.done
                            ? { backgroundColor: circleColor }
                            : { borderWidth: 2, borderColor: tokens.color.border },
                        ]}
                      />
                      {!isLast && (
                        <View
                          style={[
                            styles.timelineLine,
                            {
                              backgroundColor: TIMELINE[i + 1].done
                                ? tokens.color.accent
                                : tokens.color.border,
                            },
                          ]}
                        />
                      )}
                    </View>
                    <View style={styles.timelineContent}>
                      <Text
                        style={[
                          styles.timelineLabel,
                          !step.done && styles.timelineLabelPending,
                        ]}
                      >
                        {step.label}
                      </Text>
                      <Text style={styles.timelineTime}>{step.time}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </Animated.View>

          {/* Tracking URL */}
          <Animated.View style={[fadeTracking, styles.trackingCard]}>
            <Text style={styles.trackingLabel}>Live tracking link</Text>
            <Text style={styles.trackingUrl}>
              https://track.shadowfax.in/ord-4821
            </Text>
            <Pressable style={styles.copyButton}>
              <Text style={styles.copyButtonText}>Copy link</Text>
            </Pressable>
            <Text style={styles.trackingHelper}>
              Share this link with the buyer for real-time delivery tracking
            </Text>
          </Animated.View>

          {/* Product */}
          <View style={styles.productCard}>
            <View style={styles.productRow}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>Samsung Galaxy S24 Ultra</Text>
                <Text style={styles.productVariant}>
                  256GB · Titanium Black · Qty: 1
                </Text>
              </View>
            </View>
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
  // Badge
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.accentSoft,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.accentText,
    letterSpacing: 0.44,
    textTransform: "uppercase",
  },
  orderId: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.88,
    marginBottom: 14,
  },
  // Rider
  riderCard: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 20,
  },
  riderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  riderAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: tokens.color.bgAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  riderAvatarText: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    color: tokens.color.textSec,
  },
  riderInfo: { flex: 1 },
  riderName: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  riderCompany: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  riderDivider: {
    height: 1,
    backgroundColor: tokens.color.border,
    marginVertical: 14,
  },
  riderDetails: {},
  riderDetailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  riderDetailBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  riderDetailLabel: {
    fontSize: 14,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  riderDetailValue: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  contactButton: {
    height: 42,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
  },
  contactButtonText: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  // Timeline
  timeline: { marginBottom: 24 },
  timelineStep: {
    flexDirection: "row",
    minHeight: 48,
  },
  timelineLeft: {
    width: 24,
    alignItems: "center",
  },
  timelineCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
    marginBottom: 4,
    borderRadius: 1,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 14,
  },
  timelineLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    lineHeight: 20,
  },
  timelineLabelPending: {
    color: tokens.color.textTer,
  },
  timelineTime: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  // Tracking
  trackingCard: {
    padding: 18,
    paddingHorizontal: 20,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.lg,
    marginBottom: 20,
  },
  trackingLabel: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 6,
  },
  trackingUrl: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.accentText,
    marginBottom: 12,
  },
  copyButton: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accentSoft,
    marginBottom: 8,
  },
  copyButtonText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  trackingHelper: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  // Product
  productCard: {
    padding: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  productInfo: { flex: 1 },
  productName: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  productVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
});
