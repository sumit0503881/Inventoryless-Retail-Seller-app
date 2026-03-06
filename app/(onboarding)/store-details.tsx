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
import { TopBar } from "../../src/components/TopBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SmallButton } from "../../src/components/SmallButton";
import { FormInput } from "../../src/components/FormInput";
import { SectionLabel } from "../../src/components/SectionLabel";
import { InfoCard } from "../../src/components/InfoCard";
import { SelectionCard } from "../../src/components/SelectionCard";
import { useFadeIn } from "../../src/hooks/useFadeIn";

export default function StoreDetails() {
  const router = useRouter();

  // GST
  const [gst, setGst] = useState("");
  const [gstVerified, setGstVerified] = useState(false);
  const [storeName, setStoreName] = useState("");

  // Seller type
  const [sellerType, setSellerType] = useState("");

  // Bank
  const [accNo, setAccNo] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [bankVerified, setBankVerified] = useState(false);
  const [bankName, setBankName] = useState("");

  // Contact
  const [email, setEmail] = useState("");

  // Address
  const [addr1, setAddr1] = useState("");
  const [addr2, setAddr2] = useState("");
  const [city, setCity] = useState("");
  const [addrState, setAddrState] = useState("");
  const [pincode, setPincode] = useState("");
  const [locationFetched, setLocationFetched] = useState(false);

  // Fade-ins
  const fadeTitle = useFadeIn(0.05);
  const fadeGst = useFadeIn(0.1);
  const fadeBank = useFadeIn(0.18);
  const fadeContact = useFadeIn(0.26);
  const fadeAddress = useFadeIn(0.34);

  // Simulate GST verification
  const handleGSTCheck = () => {
    if (gst.length >= 15) {
      setGstVerified(true);
      setStoreName("Mobile Galaxy Store");
    }
  };

  // Simulate bank verification
  const handleBankVerify = () => {
    if (accNo && ifsc) {
      setBankVerified(true);
      setBankName("Raj Kumar");
    }
  };

  // Simulate GPS
  const handleLocation = () => {
    setLocationFetched(true);
    setAddr1("Shop 12, Ground Floor, Star Mall");
    setCity("Gurgaon");
    setAddrState("Haryana");
    setPincode("122001");
  };

  const canContinue = gstVerified && bankVerified && sellerType && city;

  const STORE_TYPES = [
    {
      id: "small",
      title: "Small Store",
      description: "Single shop, 1-2 staff",
    },
    {
      id: "medium",
      title: "Medium Store",
      description: "Multi-brand, 3-10 staff",
    },
    {
      id: "lfr",
      title: "Large Format Retail",
      description: "Croma, Vijay Sales etc.",
    },
  ];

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
          <TopBar step={3} total={7} onBack={() => router.back()} />

          {/* Title */}
          <Animated.View style={[fadeTitle, styles.titleContainer]}>
            <Text style={styles.title}>
              Tell us about{"\n"}your store
            </Text>
            <Text style={styles.subtitle}>
              We need a few details to set up your seller account. This takes
              about 3 minutes.
            </Text>
          </Animated.View>

          <View style={styles.form}>
            {/* ── GST ── */}
            <Animated.View style={fadeGst}>
              <SectionLabel>Business details</SectionLabel>

              <View style={styles.gstRow}>
                <View style={styles.flex}>
                  <FormInput
                    label="GST Number"
                    value={gst}
                    onChangeText={(text) => {
                      setGst(text.toUpperCase());
                      setGstVerified(false);
                    }}
                    placeholder="e.g. 06AABCU9603R1ZM"
                    helper={
                      !gstVerified
                        ? "Enter your 15-digit GSTIN -- we'll fetch your business name automatically"
                        : undefined
                    }
                    verified={gstVerified}
                    large
                    autoCapitalize="characters"
                    maxLength={15}
                  />
                </View>
                {!gstVerified && gst.length >= 15 && (
                  <View style={styles.gstButton}>
                    <SmallButton
                      onPress={handleGSTCheck}
                      variant="primary"
                    >
                      Verify
                    </SmallButton>
                  </View>
                )}
              </View>

              {gstVerified && (
                <View style={styles.infoCardSpacing}>
                  <InfoCard variant="success">
                    Business name fetched from GST registry -- {storeName}
                  </InfoCard>
                </View>
              )}

              {gstVerified && (
                <FormInput
                  label="Store display name"
                  value={storeName}
                  onChangeText={setStoreName}
                  placeholder="Your store name"
                  helper="This is what buyers will see"
                />
              )}

              <Text style={styles.storeTypeLabel}>Store type</Text>
              <Text style={styles.storeTypeHelper}>
                This helps us match you with the right orders
              </Text>
              {STORE_TYPES.map((type) => (
                <SelectionCard
                  key={type.id}
                  title={type.title}
                  description={type.description}
                  selected={sellerType === type.id}
                  onPress={() => setSellerType(type.id)}
                  mode="radio"
                />
              ))}
            </Animated.View>

            {/* ── BANK ── */}
            <Animated.View style={fadeBank}>
              <SectionLabel>Bank account</SectionLabel>

              <InfoCard variant="info">
                We'll send ₹1 to verify your account. This is called a penny
                drop -- your account name will be matched with your GST
                registration.
              </InfoCard>

              <View style={styles.bankFields}>
                <FormInput
                  label="Account number"
                  value={accNo}
                  onChangeText={setAccNo}
                  placeholder="Enter bank account number"
                  keyboardType="number-pad"
                />

                <FormInput
                  label="IFSC code"
                  value={ifsc}
                  onChangeText={(text) => setIfsc(text.toUpperCase())}
                  placeholder="e.g. SBIN0001234"
                  helper="Found on your cheque book or bank's website"
                  autoCapitalize="characters"
                  maxLength={11}
                />

                {!bankVerified && accNo && ifsc.length >= 11 && (
                  <SmallButton
                    onPress={handleBankVerify}
                    variant="primary"
                  >
                    Verify account
                  </SmallButton>
                )}

                {bankVerified && (
                  <View style={styles.infoCardSpacing}>
                    <InfoCard variant="success">
                      Account verified -- {bankName} (matches GST registration)
                    </InfoCard>
                  </View>
                )}
              </View>
            </Animated.View>

            {/* ── CONTACT ── */}
            <Animated.View style={fadeContact}>
              <SectionLabel>Contact</SectionLabel>

              <FormInput
                label="Mobile number"
                value="98765 43210"
                onChangeText={() => {}}
                prefix="+91"
                disabled
                verified
              />

              <FormInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                helper="Optional -- for settlement receipts and reports"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </Animated.View>

            {/* ── ADDRESS ── */}
            <Animated.View style={fadeAddress}>
              <SectionLabel>Store address</SectionLabel>

              {!locationFetched && (
                <Pressable
                  onPress={handleLocation}
                  style={styles.locationButton}
                >
                  <Text style={styles.locationText}>
                    Use my current location
                  </Text>
                </Pressable>
              )}

              {locationFetched && (
                <View style={styles.infoCardSpacing}>
                  <InfoCard variant="success">
                    Location detected. Your delivery area will cover a 4-hour
                    radius around your store.
                  </InfoCard>
                </View>
              )}

              <FormInput
                label="Address line 1"
                value={addr1}
                onChangeText={setAddr1}
                placeholder="Shop/floor/building name"
              />

              <FormInput
                label="Address line 2"
                value={addr2}
                onChangeText={setAddr2}
                placeholder="Street, landmark (optional)"
              />

              <View style={styles.twoCol}>
                <View style={styles.flex}>
                  <FormInput
                    label="City"
                    value={city}
                    onChangeText={setCity}
                    placeholder="City"
                  />
                </View>
                <View style={styles.colGap} />
                <View style={styles.flex}>
                  <FormInput
                    label="State"
                    value={addrState}
                    onChangeText={setAddrState}
                    placeholder="State"
                  />
                </View>
              </View>

              <FormInput
                label="Pincode"
                value={pincode}
                onChangeText={setPincode}
                placeholder="6-digit pincode"
                keyboardType="number-pad"
                maxLength={6}
              />

              <InfoCard variant="info">
                Your GPS location combined with a 4-hour delivery window defines
                the area buyers can order from. We'll calculate this
                automatically.
              </InfoCard>
            </Animated.View>

            <View style={styles.bottomSpacer} />
          </View>
        </ScrollView>

        {/* Sticky CTA */}
        <View style={styles.ctaContainer}>
          <PrimaryButton
            disabled={!canContinue}
            onPress={() => router.push("/(onboarding)/store-policies")}
          >
            Continue
          </PrimaryButton>
          {!canContinue && (
            <Text style={styles.ctaHelper}>
              Complete all required fields to continue
            </Text>
          )}
        </View>
      </KeyboardAvoidingView>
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
  titleContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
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
  form: {
    paddingHorizontal: 24,
  },
  gstRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  gstButton: {
    marginTop: 27, // align with input (label height + gap)
  },
  infoCardSpacing: {
    marginBottom: 20,
  },
  storeTypeLabel: {
    fontSize: 14,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    marginBottom: 4,
  },
  storeTypeHelper: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 14,
    lineHeight: 18,
  },
  bankFields: {
    marginTop: 18,
  },
  locationButton: {
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: tokens.color.accent,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.accentSoft,
    marginBottom: 18,
  },
  locationText: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
  },
  twoCol: {
    flexDirection: "row",
  },
  colGap: {
    width: 12,
  },
  bottomSpacer: {
    height: 32,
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
