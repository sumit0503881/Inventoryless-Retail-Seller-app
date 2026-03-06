import { View, StyleSheet } from "react-native";
import { tokens } from "../tokens";

interface GradientBarProps {
  /** Current value (e.g. 1.2 for 1.2%) */
  value: number;
  /** Two thresholds defining green/amber/red zones: [greenEnd, amberEnd] */
  thresholds: [number, number];
  /** Maximum value for the bar scale */
  max: number;
  /** When true, lower values are better (e.g. cancellation rate, response time) */
  inverse?: boolean;
}

export function GradientBar({ value, thresholds, max, inverse }: GradientBarProps) {
  const clampedValue = Math.min(Math.max(value, 0), max);
  const pct = (clampedValue / max) * 100;

  // Zone widths as percentages
  const zone1Pct = (thresholds[0] / max) * 100;
  const zone2Pct = ((thresholds[1] - thresholds[0]) / max) * 100;
  const zone3Pct = 100 - zone1Pct - zone2Pct;

  // Determine marker color based on which zone the value falls in
  let markerColor: string;
  if (inverse) {
    if (clampedValue <= thresholds[0]) markerColor = tokens.color.positive;
    else if (clampedValue <= thresholds[1]) markerColor = tokens.color.caution;
    else markerColor = tokens.color.negative;
  } else {
    if (clampedValue >= thresholds[1]) markerColor = tokens.color.positive;
    else if (clampedValue >= thresholds[0]) markerColor = tokens.color.caution;
    else markerColor = tokens.color.negative;
  }

  // Zone colors depend on inverse flag
  const zoneColors = inverse
    ? [tokens.color.positive, tokens.color.caution, tokens.color.negative]
    : [tokens.color.negative, tokens.color.caution, tokens.color.positive];

  return (
    <View style={styles.container}>
      {/* Track with colored zones */}
      <View style={styles.track}>
        <View style={[styles.zone, { width: `${zone1Pct}%`, backgroundColor: zoneColors[0] }]} />
        <View style={[styles.zone, { width: `${zone2Pct}%`, backgroundColor: zoneColors[1] }]} />
        <View style={[styles.zone, { width: `${zone3Pct}%`, backgroundColor: zoneColors[2] }]} />
      </View>

      {/* Position marker — outer ring (translucent) + solid inner dot */}
      <View style={[styles.markerOuter, { left: `${pct}%`, borderColor: markerColor }]}>
        <View style={[styles.markerDot, { backgroundColor: markerColor }]} />
      </View>
    </View>
  );
}

const OUTER = 14;
const DOT = 10;

const styles = StyleSheet.create({
  container: {
    height: 24,
    justifyContent: "center",
    position: "relative",
  },
  track: {
    height: 6,
    borderRadius: 3,
    flexDirection: "row",
    overflow: "hidden",
  },
  zone: {
    height: "100%",
    opacity: 0.25,
  },
  markerOuter: {
    position: "absolute",
    width: OUTER,
    height: OUTER,
    borderRadius: OUTER / 2,
    marginLeft: -(OUTER / 2),
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  markerDot: {
    width: DOT - 4,
    height: DOT - 4,
    borderRadius: (DOT - 4) / 2,
  },
});
