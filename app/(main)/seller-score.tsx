import {
  View,
  Text,
  ScrollView,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { DetailTopBar } from "../../src/components/DetailTopBar";
import { GradientBar } from "../../src/components/GradientBar";
import { useFadeIn } from "../../src/hooks/useFadeIn";

/* ═══════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════ */
const SCORE = 87;

const METRICS = [
  {
    label: "Fulfillment rate",
    value: 96,
    unit: "%",
    thresholds: [90, 95] as [number, number],
    max: 100,
    inverse: false,
  },
  {
    label: "Response time",
    value: 1.4,
    unit: "m",
    thresholds: [2, 5] as [number, number],
    max: 10,
    inverse: true,
  },
  {
    label: "Cancellation rate",
    value: 1.2,
    unit: "%",
    thresholds: [2, 5] as [number, number],
    max: 10,
    inverse: true,
  },
  {
    label: "Price freshness",
    value: 84,
    unit: "%",
    thresholds: [50, 80] as [number, number],
    max: 100,
    inverse: false,
  },
];

const WEIGHTS = [
  { label: "Fulfillment rate", weight: "40%" },
  { label: "Response time", weight: "25%" },
  { label: "Cancellation rate", weight: "20%" },
  { label: "Price freshness", weight: "15%" },
];

/* ═══════════════════════════════════════════════════════
   CIRCULAR PROGRESS RING (View-based, no SVG)
   ═══════════════════════════════════════════════════════ */
function ScoreRing({ score }: { score: number }) {
  const color =
    score >= 80 ? tokens.color.positive :
    score >= 60 ? tokens.color.caution :
    tokens.color.negative;

  const label =
    score >= 80 ? "Good" :
    score >= 60 ? "Fair" :
    "Needs work";

  // Half-circle rotation approach
  const degrees = (score / 100) * 360;
  const rightDeg = Math.min(degrees, 180);
  const leftDeg = Math.max(degrees - 180, 0);

  return (
    <View style={ringStyles.container}>
      {/* Background track */}
      <View style={ringStyles.track} />

      {/* Right half — clips to right side */}
      <View style={ringStyles.halfClipRight}>
        <View
          style={{
            width: RING_SIZE,
            height: RING_SIZE,
            borderRadius: RING_SIZE / 2,
            borderWidth: RING_WIDTH,
            borderTopColor: "transparent",
            borderRightColor: color,
            borderBottomColor: color,
            borderLeftColor: "transparent",
            position: "absolute",
            right: 0,
            transform: [{ rotate: `${rightDeg - 180}deg` }],
          }}
        />
      </View>

      {/* Left half — clips to left side */}
      {leftDeg > 0 && (
        <View style={ringStyles.halfClipLeft}>
          <View
            style={{
              width: RING_SIZE,
              height: RING_SIZE,
              borderRadius: RING_SIZE / 2,
              borderWidth: RING_WIDTH,
              borderTopColor: color,
              borderRightColor: "transparent",
              borderBottomColor: "transparent",
              borderLeftColor: color,
              position: "absolute",
              left: 0,
              transform: [{ rotate: `${leftDeg - 180}deg` }],
            }}
          />
        </View>
      )}

      {/* Center content */}
      <View style={ringStyles.center}>
        <Text style={[ringStyles.score, { color }]}>{score}</Text>
        <Text style={[ringStyles.label, { color }]}>{label}</Text>
      </View>
    </View>
  );
}

const RING_SIZE = 120;
const RING_WIDTH = 8;

const ringStyles = StyleSheet.create({
  container: {
    width: RING_SIZE,
    height: RING_SIZE,
    position: "relative",
    alignSelf: "center",
  },
  track: {
    position: "absolute",
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: RING_WIDTH,
    borderColor: tokens.color.bgAlt,
  },
  halfClipRight: {
    position: "absolute",
    width: RING_SIZE / 2,
    height: RING_SIZE,
    right: 0,
    overflow: "hidden",
  },
  halfClipLeft: {
    position: "absolute",
    width: RING_SIZE / 2,
    height: RING_SIZE,
    left: 0,
    overflow: "hidden",
  },
  center: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  score: {
    fontSize: 36,
    fontFamily: tokens.font.extraBold,
    letterSpacing: -0.72,
  },
  label: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    marginTop: -2,
  },
});

/* ═══════════════════════════════════════════════════════
   SELLER SCORE SCREEN
   ═══════════════════════════════════════════════════════ */
export default function SellerScore() {
  const router = useRouter();

  const fadeHeader = useFadeIn(0.05);
  const fadeRing = useFadeIn(0.1);
  const fadeMetrics = useFadeIn(0.18);
  const fadeWeights = useFadeIn(0.26);

  const needsImprovement = SCORE < 80;

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        <DetailTopBar title="Seller Score" onBack={() => router.back()} />

        <View style={styles.content}>
          {/* Score header */}
          <Animated.View style={[fadeHeader, styles.scoreHeader]}>
            <Text style={styles.yourScoreLabel}>YOUR SCORE</Text>
            <Text style={styles.periodText}>Last 30 days</Text>
          </Animated.View>

          {/* Circular progress ring */}
          <Animated.View style={[fadeRing, styles.ringSection]}>
            <ScoreRing score={SCORE} />

            {/* Needs improvement warning */}
            {needsImprovement && (
              <View style={styles.improvementWarning}>
                <Text style={styles.improvementText}>
                  Your score needs improvement. Focus on the metrics below to increase it.
                </Text>
              </View>
            )}
          </Animated.View>

          {/* 4 Metric cards */}
          <Animated.View style={fadeMetrics}>
            {METRICS.map((metric, i) => {
              let valueColor: string;
              if (metric.inverse) {
                valueColor =
                  metric.value <= metric.thresholds[0] ? tokens.color.positive :
                  metric.value <= metric.thresholds[1] ? tokens.color.caution :
                  tokens.color.negative;
              } else {
                valueColor =
                  metric.value >= metric.thresholds[1] ? tokens.color.positive :
                  metric.value >= metric.thresholds[0] ? tokens.color.caution :
                  tokens.color.negative;
              }

              return (
                <View
                  key={i}
                  style={[styles.metricCard, i < METRICS.length - 1 && styles.metricCardBorder]}
                >
                  <View style={styles.metricHeader}>
                    <Text style={styles.metricLabel}>{metric.label}</Text>
                    <Text style={[styles.metricValue, { color: valueColor }]}>
                      {metric.value}{metric.unit}
                    </Text>
                  </View>
                  <GradientBar
                    value={metric.value}
                    thresholds={metric.thresholds}
                    max={metric.max}
                    inverse={metric.inverse}
                  />
                </View>
              );
            })}
          </Animated.View>

          {/* What affects your score */}
          <Animated.View style={[fadeWeights, styles.weightsSection]}>
            <Text style={styles.sectionLabel}>WHAT AFFECTS YOUR SCORE</Text>
            {WEIGHTS.map((item, i) => (
              <View
                key={i}
                style={[styles.weightRow, i < WEIGHTS.length - 1 && styles.weightRowBorder]}
              >
                <Text style={styles.weightLabel}>{item.label}</Text>
                <View style={styles.weightBadge}>
                  <Text style={styles.weightBadgeText}>{item.weight}</Text>
                </View>
              </View>
            ))}
          </Animated.View>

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

  // Score header
  scoreHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  yourScoreLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
  },
  periodText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },

  // Ring section
  ringSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  improvementWarning: {
    marginTop: 16,
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: tokens.color.cautionSoft,
    borderRadius: tokens.radius.sm,
    width: "100%",
  },
  improvementText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.caution,
    lineHeight: 19.5,
    textAlign: "center",
  },

  // Metric cards
  metricCard: {
    paddingVertical: 16,
  },
  metricCardBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  metricHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  metricLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  metricValue: {
    fontSize: 16,
    fontFamily: tokens.font.bold,
    fontVariant: ["tabular-nums"],
  },

  // Section label
  sectionLabel: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textTer,
    letterSpacing: 0.88,
    textTransform: "uppercase",
    marginBottom: 14,
  },

  // Weights section
  weightsSection: {
    marginTop: 32,
  },
  weightRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  weightRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  weightLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
  },
  weightBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.accentSoft,
  },
  weightBadgeText: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
    color: tokens.color.accentText,
  },
});
