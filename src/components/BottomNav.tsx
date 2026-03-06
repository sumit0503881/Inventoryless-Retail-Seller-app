import { View, Text, Pressable, StyleSheet } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { tokens } from "../tokens";

interface NavItem {
  key: string;
  label: string;
  href: string;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "Home", href: "/(main)/dashboard" },
  { key: "orders", label: "Orders", href: "/(main)/orders-tab", badge: 5 },
  { key: "catalogue", label: "Catalogue", href: "/(main)/catalogue" },
  { key: "analytics", label: "Stats", href: "/(main)/analytics" },
  { key: "settings", label: "More", href: "/(main)/settings" },
];

// Simple icon shapes built with Views — no icon library
function NavIcon({ name, color }: { name: string; color: string }) {
  switch (name) {
    case "home":
      return (
        <View style={iconStyles.container}>
          {/* House shape */}
          <View
            style={[
              iconStyles.houseRoof,
              { borderBottomColor: color },
            ]}
          />
          <View
            style={[
              iconStyles.houseBody,
              { borderColor: color },
            ]}
          />
        </View>
      );
    case "orders":
      return (
        <View style={iconStyles.container}>
          <View style={[iconStyles.box, { borderColor: color }]} />
          <View
            style={[
              iconStyles.boxLine,
              { backgroundColor: color },
            ]}
          />
        </View>
      );
    case "catalogue":
      return (
        <View style={iconStyles.container}>
          <View style={iconStyles.gridWrap}>
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                style={[iconStyles.gridBox, { borderColor: color }]}
              />
            ))}
          </View>
        </View>
      );
    case "analytics":
      return (
        <View style={iconStyles.container}>
          <View style={iconStyles.barsWrap}>
            <View style={[iconStyles.bar, iconStyles.barShort, { backgroundColor: color }]} />
            <View style={[iconStyles.bar, iconStyles.barTall, { backgroundColor: color }]} />
            <View style={[iconStyles.bar, iconStyles.barMed, { backgroundColor: color }]} />
          </View>
        </View>
      );
    case "settings":
      return (
        <View style={iconStyles.container}>
          <View style={[iconStyles.gear, { borderColor: color }]} />
          <View style={[iconStyles.gearDot, { backgroundColor: color }]} />
        </View>
      );
    default:
      return <View style={iconStyles.container} />;
  }
}

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname.includes(item.href.replace("/(main)", ""));
          const color = isActive ? tokens.color.accent : tokens.color.textTer;

          return (
            <Pressable
              key={item.key}
              onPress={() => router.push(item.href as any)}
              style={styles.navItem}
            >
              <View style={{ position: "relative" }}>
                <NavIcon name={item.key} color={color} />
                {item.badge != null && item.badge > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.navLabel,
                  {
                    color,
                    fontFamily: isActive
                      ? tokens.font.bold
                      : tokens.font.medium,
                  },
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    paddingBottom: 28,
    paddingHorizontal: 16,
  },
  navItem: {
    alignItems: "center",
    gap: 4,
    minWidth: 48,
  },
  navLabel: {
    fontSize: 11,
  },
  badge: {
    position: "absolute" as const,
    top: -6,
    right: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: tokens.color.negative,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700" as const,
    color: tokens.color.textOn,
  },
});

const iconStyles = StyleSheet.create({
  container: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  // Home
  houseRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    marginBottom: -1,
  },
  houseBody: {
    width: 14,
    height: 10,
    borderWidth: 2,
    borderTopWidth: 0,
    borderRadius: 1,
  },
  // Orders (box)
  box: {
    width: 16,
    height: 14,
    borderWidth: 2,
    borderRadius: 2,
    marginTop: 3,
  },
  boxLine: {
    position: "absolute",
    top: 5,
    width: 20,
    height: 2,
    borderRadius: 1,
  },
  // Catalogue (grid)
  gridWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 20,
    height: 20,
    gap: 3,
  },
  gridBox: {
    width: 8,
    height: 8,
    borderWidth: 1.5,
    borderRadius: 1.5,
  },
  // Analytics (bars)
  barsWrap: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 3,
    height: 18,
  },
  bar: {
    width: 4,
    borderRadius: 1,
  },
  barShort: {
    height: 8,
  },
  barTall: {
    height: 16,
  },
  barMed: {
    height: 12,
  },
  // Settings (gear)
  gear: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderRadius: 8,
  },
  gearDot: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
