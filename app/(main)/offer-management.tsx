import { useState } from "react";
import {
  View,
  Text,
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
import { FormInput } from "../../src/components/FormInput";
import { useFadeIn } from "../../src/hooks/useFadeIn";
import { CreateOfferSheet } from "../../src/components/CreateOfferSheet";

interface Offer {
  id: string;
  type: string;
  title: string;
  description: string;
  active: boolean;
}

const EXISTING_OFFERS: Offer[] = [
  {
    id: "1",
    type: "Freebie",
    title: "Free screen guard",
    description: "Included with every purchase",
    active: true,
  },
  {
    id: "2",
    type: "Cashback",
    title: "\u20B92,000 cashback on HDFC cards",
    description: "Valid until 31 March 2025",
    active: true,
  },
  {
    id: "3",
    type: "Discount",
    title: "5% off for first-time buyers",
    description: "Maximum discount \u20B96,500",
    active: false,
  },
];

const OFFER_TYPES = [
  { id: "freebie", label: "Freebie", desc: "Include a free item with purchase" },
  { id: "cashback", label: "Cashback", desc: "Cashback on specific payment methods" },
  { id: "discount", label: "Discount", desc: "Percentage or flat discount" },
  { id: "bundle", label: "Bundle deal", desc: "Buy together at a reduced price" },
];

export default function OfferManagement() {
  const router = useRouter();
  const [offers, setOffers] = useState(EXISTING_OFFERS);
  const [adding, setAdding] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [offerTitle, setOfferTitle] = useState("");
  const [offerDesc, setOfferDesc] = useState("");
  const [offerValue, setOfferValue] = useState("");
  const [showCreateSheet, setShowCreateSheet] = useState(false);

  const fadeTitle = useFadeIn(0.05);
  const fadeList = useFadeIn(0.11);
  const fadeAdd = useFadeIn(0.17);

  const toggleOffer = (id: string) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o))
    );
  };

  const removeOffer = (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
  };

  const canAdd =
    selectedType !== "" && offerTitle.length > 0 && offerDesc.length > 0;

  const handleAdd = () => {
    if (!canAdd) return;
    const newOffer: Offer = {
      id: Date.now().toString(),
      type: OFFER_TYPES.find((t) => t.id === selectedType)?.label || "",
      title: offerTitle,
      description: offerDesc,
      active: true,
    };
    setOffers((prev) => [...prev, newOffer]);
    setAdding(false);
    setSelectedType("");
    setOfferTitle("");
    setOfferDesc("");
    setOfferValue("");
  };

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <DetailTopBar title="Offers" onBack={() => router.back()} />

          <View style={styles.content}>
            {/* Header */}
            <Animated.View style={fadeTitle}>
              <Text style={styles.title}>Manage Offers</Text>
              <Text style={styles.subtitle}>
                Add offers to make your products more attractive to buyers
              </Text>
            </Animated.View>

            {/* Active offers */}
            <Animated.View style={[fadeList, { marginTop: 28 }]}>
              <Text style={styles.sectionLabel}>
                {offers.length > 0 ? "YOUR OFFERS" : "NO OFFERS YET"}
              </Text>

              {offers.map((offer) => (
                <View key={offer.id} style={styles.offerCard}>
                  <View style={styles.offerHeader}>
                    <View style={styles.offerTypeBadge}>
                      <Text style={styles.offerTypeText}>{offer.type}</Text>
                    </View>
                    <View style={styles.offerActions}>
                      <Pressable
                        onPress={() => toggleOffer(offer.id)}
                        style={[
                          styles.statusPill,
                          {
                            backgroundColor: offer.active
                              ? tokens.color.positiveSoft
                              : tokens.color.bgAlt,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            {
                              color: offer.active
                                ? tokens.color.positive
                                : tokens.color.textTer,
                            },
                          ]}
                        >
                          {offer.active ? "Active" : "Paused"}
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  <Text style={styles.offerTitle}>{offer.title}</Text>
                  <Text style={styles.offerDesc}>{offer.description}</Text>

                  <View style={styles.offerFooter}>
                    <Pressable onPress={() => removeOffer(offer.id)}>
                      <Text style={styles.removeText}>Remove</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </Animated.View>

            {/* Add new offer */}
            <Animated.View style={[fadeAdd, { marginTop: 16 }]}>
              {!adding ? (
                <Pressable
                  style={styles.addButton}
                  onPress={() => setShowCreateSheet(true)}
                >
                  <Text style={styles.addButtonText}>+ Add new offer</Text>
                </Pressable>
              ) : (
                <View style={styles.addForm}>
                  <Text style={styles.sectionLabel}>NEW OFFER</Text>

                  {/* Offer type pills */}
                  <Text style={styles.fieldLabel}>Offer type</Text>
                  <View style={styles.typePillRow}>
                    {OFFER_TYPES.map((type) => {
                      const active = selectedType === type.id;
                      return (
                        <Pressable
                          key={type.id}
                          onPress={() => setSelectedType(type.id)}
                          style={[
                            styles.typePill,
                            active && styles.typePillActive,
                          ]}
                        >
                          <Text
                            style={[
                              styles.typePillText,
                              active && styles.typePillTextActive,
                            ]}
                          >
                            {type.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  {selectedType !== "" && (
                    <View style={styles.typeDesc}>
                      <Text style={styles.typeDescText}>
                        {OFFER_TYPES.find((t) => t.id === selectedType)?.desc}
                      </Text>
                    </View>
                  )}

                  <FormInput
                    label="Offer title"
                    value={offerTitle}
                    onChangeText={setOfferTitle}
                    placeholder="e.g. Free screen guard"
                  />

                  <FormInput
                    label="Description"
                    value={offerDesc}
                    onChangeText={setOfferDesc}
                    placeholder="e.g. Included with every purchase"
                  />

                  {(selectedType === "cashback" ||
                    selectedType === "discount") && (
                    <FormInput
                      label="Value"
                      value={offerValue}
                      onChangeText={(t) =>
                        setOfferValue(t.replace(/[^0-9]/g, ""))
                      }
                      placeholder="Amount or percentage"
                      prefix={selectedType === "cashback" ? "\u20B9" : "%"}
                      keyboardType="number-pad"
                    />
                  )}

                  <View style={styles.addFormActions}>
                    <Pressable
                      onPress={() => {
                        setAdding(false);
                        setSelectedType("");
                        setOfferTitle("");
                        setOfferDesc("");
                        setOfferValue("");
                      }}
                      style={styles.cancelBtn}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </Pressable>
                    <View style={styles.addFormFlex}>
                      <PrimaryButton disabled={!canAdd} onPress={handleAdd}>
                        Add Offer
                      </PrimaryButton>
                    </View>
                  </View>
                </View>
              )}
            </Animated.View>

            <View style={{ height: 24 }} />
          </View>
        </ScrollView>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton onPress={() => router.back()}>
            Save and Go Back
          </PrimaryButton>
        </View>
      </KeyboardAvoidingView>

      <CreateOfferSheet
        visible={showCreateSheet}
        onComplete={() => {
          setShowCreateSheet(false);
          // Add a placeholder offer on completion
          const newOffer: Offer = {
            id: Date.now().toString(),
            type: "Offer",
            title: "New offer created",
            description: "Created via offer sheet",
            active: true,
          };
          setOffers((prev) => [...prev, newOffer]);
        }}
        onClose={() => setShowCreateSheet(false)}
      />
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
  fieldLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 8,
  },
  // Offer card
  offerCard: {
    padding: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    marginBottom: 12,
  },
  offerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  offerTypeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.accentSoft,
  },
  offerTypeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.accentText,
    letterSpacing: 0.44,
    textTransform: "uppercase",
  },
  offerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
  },
  statusText: {
    fontSize: 11,
    fontFamily: tokens.font.semiBold,
  },
  offerTitle: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  offerDesc: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 3,
  },
  offerFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
  removeText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.negative,
  },
  // Add button
  addButton: {
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    borderStyle: "dashed",
  },
  addButtonText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  // Add form
  addForm: {
    padding: 20,
    borderWidth: 1,
    borderColor: tokens.color.accent,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.bg,
  },
  typePillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  typePill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  typePillActive: {
    backgroundColor: tokens.color.text,
    borderColor: tokens.color.text,
  },
  typePillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  typePillTextActive: {
    color: tokens.color.textOn,
  },
  typeDesc: {
    marginBottom: 16,
  },
  typeDescText: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  addFormActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    height: 60,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  cancelBtnText: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
  },
  addFormFlex: { flex: 1 },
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
