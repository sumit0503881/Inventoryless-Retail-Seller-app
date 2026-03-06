import { useState } from "react";
import { View, Text, ScrollView, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { TopBar } from "../../src/components/TopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SelectionCard } from "../../src/components/SelectionCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const CATEGORIES = [
  {
    id: "mobile",
    title: "Mobile Phones",
    description: "Smartphones, feature phones, accessories",
  },
  {
    id: "computers",
    title: "Computers & Laptops",
    description: "Desktops, laptops, peripherals",
  },
  {
    id: "audio",
    title: "Audio & Wearables",
    description: "Headphones, earbuds, smartwatches",
  },
  {
    id: "home",
    title: "Home Electronics",
    description: "TVs, ACs, washing machines, kitchen",
  },
  {
    id: "general",
    title: "General Electronics",
    description: "Batteries, cables, mixed inventory",
  },
];

export default function CategorySelection() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const fadeTitle = useFadeIn(0.05);
  const fadeSubtitle = useFadeIn(0.11);
  const fadeCards = useFadeIn(0.17);

  const toggleCategory = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
      >
        <TopBar
          step={2}
          total={7}
          onBack={() => router.back()}
        />

        <View style={styles.content}>
          <Animated.View style={fadeTitle}>
            <Text style={styles.title}>What do you sell?</Text>
          </Animated.View>

          <Animated.View style={fadeSubtitle}>
            <Text style={styles.subtitle}>
              Pick the category that best describes your store
            </Text>
          </Animated.View>

          <Animated.View style={[fadeCards, styles.cardsContainer]}>
            {CATEGORIES.map((cat) => (
              <SelectionCard
                key={cat.id}
                title={cat.title}
                description={cat.description}
                selected={selected.includes(cat.id)}
                onPress={() => toggleCategory(cat.id)}
                mode="checkbox"
              />
            ))}
          </Animated.View>
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.ctaContainer}>
        <PrimaryButton
          disabled={selected.length === 0}
          onPress={() => router.push("/(onboarding)/store-details")}
        >
          Continue
        </PrimaryButton>
        {selected.length === 0 && (
          <Text style={styles.ctaHelper}>
            Select at least one category to continue
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.bg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    flex: 1,
  },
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
  cardsContainer: {
    marginTop: 32,
  },
  ctaContainer: {
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 36,
    backgroundColor: tokens.color.bg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  ctaHelper: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
});
