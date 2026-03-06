import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════
   TOKENS (shared across all screens)
   ═══════════════════════════════════════════════════════════════ */
const t = {
  color: {
    bg: "#FFFFFF", bgAlt: "#F7F7F5", card: "#FFFFFF",
    accent: "#4B6BFB", accentSoft: "#F0F2FF", accentText: "#3B54C4",
    text: "#1A1A1A", textSec: "#555555", textTer: "#999999", textOn: "#FFFFFF",
    border: "#EBEBEB",
    positive: "#1A8D4F", positiveBg: "#F0FAF4",
    negative: "#C23B3B", negativeBg: "#FEF2F2",
  },
  font: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  radius: { sm: "10px", md: "14px", lg: "18px", xl: "24px", pill: "9999px" },
  motion: "cubic-bezier(0.22, 1, 0.36, 1)",
};

/* ═══════════════════════════════════════════════════════════════
   REUSABLE PIECES
   ═══════════════════════════════════════════════════════════════ */
function TopBar({ step, total, onBack }) {
  return (
    <div style={{ padding: "52px 24px 0" }}>
      {/* Nav row */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: "16px",
      }}>
        <div onClick={onBack} style={{
          width: "40px", height: "40px", borderRadius: t.radius.md,
          border: `1px solid ${t.color.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer",
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.color.text} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
          </svg>
        </div>
        <span style={{ fontSize: "13px", fontWeight: "600", color: t.color.textTer }}>
          Step {step} of {total}
        </span>
        <div style={{ width: "40px" }} /> {/* spacer for centering */}
      </div>

      {/* Progress bar */}
      <div style={{
        height: "4px", borderRadius: t.radius.pill,
        background: t.color.bgAlt, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", width: `${(step / total) * 100}%`,
          background: t.color.accent, borderRadius: t.radius.pill,
          transition: `width 0.5s ${t.motion}`,
        }} />
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: "11px", fontWeight: "700", color: t.color.textTer,
      textTransform: "uppercase", letterSpacing: "0.08em",
      marginBottom: "14px", marginTop: "32px",
    }}>
      {children}
    </div>
  );
}

function Field({ label, helper, error, verified, children }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: "7px",
      }}>
        <label style={{ fontSize: "14px", fontWeight: "500", color: t.color.textSec }}>
          {label}
        </label>
        {verified && (
          <span style={{ fontSize: "13px", fontWeight: "600", color: t.color.positive }}>
            Verified
          </span>
        )}
      </div>
      {children}
      {(helper || error) && (
        <p style={{
          marginTop: "6px", fontSize: "13px", lineHeight: 1.4,
          color: error ? t.color.negative : t.color.textTer,
        }}>
          {error || helper}
        </p>
      )}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, prefix, disabled, large }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{
      display: "flex", alignItems: "center",
      height: large ? "60px" : "54px",
      padding: "0 18px",
      background: disabled ? t.color.bgAlt : focused ? t.color.accentSoft : t.color.card,
      border: `1.5px solid ${focused ? t.color.accent : t.color.border}`,
      borderRadius: t.radius.md,
      transition: "all 0.15s ease",
    }}>
      {prefix && (
        <span style={{
          fontSize: large ? "18px" : "16px", fontWeight: "600",
          color: t.color.textTer, marginRight: "8px", flexShrink: 0,
        }}>
          {prefix}
        </span>
      )}
      <input
        value={value} onChange={onChange} placeholder={placeholder}
        disabled={disabled}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          flex: 1, border: "none", outline: "none", background: "transparent",
          fontSize: large ? "18px" : "16px", fontWeight: "500",
          color: disabled ? t.color.textTer : t.color.text,
          fontFamily: t.font, width: "100%",
        }}
      />
    </div>
  );
}

function SelectInput({ value, onChange, options, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{
      position: "relative",
      height: "54px",
      background: focused ? t.color.accentSoft : t.color.card,
      border: `1.5px solid ${focused ? t.color.accent : t.color.border}`,
      borderRadius: t.radius.md,
      transition: "all 0.15s ease",
    }}>
      <select
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%", height: "100%",
          padding: "0 44px 0 18px",
          border: "none", outline: "none",
          background: "transparent", appearance: "none",
          fontSize: "16px", fontWeight: "500",
          color: value ? t.color.text : t.color.textTer,
          fontFamily: t.font, cursor: "pointer",
        }}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.color.textTer}
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <path d="m6 9 6 6 6-6"/>
      </svg>
    </div>
  );
}

function SuccessCard({ children }) {
  return (
    <div style={{
      padding: "14px 18px",
      background: t.color.positiveBg,
      borderRadius: t.radius.md,
      border: `1px solid ${t.color.positive}18`,
      fontSize: "14px", fontWeight: "500", color: t.color.positive,
      lineHeight: 1.5,
    }}>
      {children}
    </div>
  );
}

function InfoCard({ children }) {
  return (
    <div style={{
      padding: "14px 18px",
      background: t.color.accentSoft,
      borderRadius: t.radius.md,
      fontSize: "13px", fontWeight: "500", color: t.color.accentText,
      lineHeight: 1.5,
    }}>
      {children}
    </div>
  );
}

function PrimaryButton({ children, disabled, onClick }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick} disabled={disabled}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        width: "100%", height: "60px",
        background: disabled ? t.color.bgAlt : t.color.accent,
        color: disabled ? t.color.textTer : t.color.textOn,
        border: "none", borderRadius: t.radius.lg,
        fontSize: "17px", fontWeight: "700", fontFamily: t.font,
        cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: disabled ? "none" : `0 4px 14px ${t.color.accent}30`,
        transform: pressed && !disabled ? "scale(0.975)" : "scale(1)",
        transition: `all 0.15s ${t.motion}`,
        letterSpacing: "-0.01em",
      }}
    >
      {children}
    </button>
  );
}

function SmallButton({ children, onClick, variant = "secondary" }) {
  const [pressed, setPressed] = useState(false);
  const isPrimary = variant === "primary";
  return (
    <button
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        height: "42px", padding: "0 20px",
        background: isPrimary ? t.color.accent : t.color.card,
        color: isPrimary ? t.color.textOn : t.color.text,
        border: isPrimary ? "none" : `1.5px solid ${t.color.border}`,
        borderRadius: t.radius.md,
        fontSize: "14px", fontWeight: "600", fontFamily: t.font,
        cursor: "pointer",
        transform: pressed ? "scale(0.97)" : "scale(1)",
        transition: `all 0.15s ${t.motion}`,
      }}
    >
      {children}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STORE DETAILS SCREEN
   ═══════════════════════════════════════════════════════════════ */
export default function StoreDetails() {
  const [v, setV] = useState(false);
  useEffect(() => { setTimeout(() => setV(true), 60); }, []);

  // Form state
  const [gst, setGst] = useState("");
  const [gstVerified, setGstVerified] = useState(false);
  const [storeName, setStoreName] = useState("");
  const [sellerType, setSellerType] = useState("");
  const [accNo, setAccNo] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [bankVerified, setBankVerified] = useState(false);
  const [bankName, setBankName] = useState("");
  const [phone] = useState("98765 43210");
  const [email, setEmail] = useState("");
  const [addr1, setAddr1] = useState("");
  const [addr2, setAddr2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [locationFetched, setLocationFetched] = useState(false);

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
    setState("Haryana");
    setPincode("122001");
  };

  const canContinue = gstVerified && bankVerified && sellerType && city;

  const f = (d = 0) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : "translateY(10px)",
    transition: `all 0.5s ${t.motion} ${d}s`,
  });

  return (
    <div style={{
      minHeight: "100vh", background: t.color.bg,
      fontFamily: t.font, display: "flex", justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        input::placeholder, select { color: ${t.color.textTer}; }
      `}</style>

      <div style={{
        width: "100%", maxWidth: "430px", minHeight: "100vh",
        background: t.color.bg, display: "flex", flexDirection: "column",
      }}>
        <TopBar step={1} total={4} onBack={() => console.log("back")} />

        {/* ── TITLE ── */}
        <div style={{ ...f(0.05), padding: "24px 24px 0" }}>
          <h1 style={{
            fontSize: "28px", fontWeight: "800", color: t.color.text,
            lineHeight: 1.15, letterSpacing: "-0.03em",
          }}>
            Tell us about<br />your store
          </h1>
          <p style={{
            fontSize: "15px", color: t.color.textSec, marginTop: "8px", lineHeight: 1.5,
          }}>
            We need a few details to set up your seller account. This takes about 3 minutes.
          </p>
        </div>

        {/* ── SCROLLABLE FORM ── */}
        <div style={{ flex: 1, padding: "0 24px", overflowY: "auto" }}>

          {/* ─── GST ─── */}
          <div style={f(0.1)}>
            <SectionLabel>Business details</SectionLabel>

            <Field
              label="GST Number"
              helper={!gstVerified ? "Enter your 15-digit GSTIN — we'll fetch your business name automatically" : null}
              verified={gstVerified}
            >
              <div style={{ display: "flex", gap: "10px" }}>
                <div style={{ flex: 1 }}>
                  <TextInput
                    value={gst}
                    onChange={e => { setGst(e.target.value.toUpperCase()); setGstVerified(false); }}
                    placeholder="e.g. 06AABCU9603R1ZM"
                    large
                  />
                </div>
                {!gstVerified && gst.length >= 15 && (
                  <SmallButton onClick={handleGSTCheck} variant="primary">Verify</SmallButton>
                )}
              </div>
            </Field>

            {gstVerified && (
              <div style={{ marginBottom: "20px" }}>
                <SuccessCard>
                  Business name fetched from GST registry — <strong>{storeName}</strong>
                </SuccessCard>
              </div>
            )}

            {gstVerified && (
              <Field label="Store display name" helper="This is what buyers will see">
                <TextInput value={storeName} onChange={e => setStoreName(e.target.value)} placeholder="Your store name" />
              </Field>
            )}

            <Field label="Store type" helper="This helps us match you with the right orders">
              <SelectInput
                value={sellerType}
                onChange={e => setSellerType(e.target.value)}
                placeholder="Select your store type"
                options={[
                  { value: "small", label: "Small Store — single shop, 1-2 staff" },
                  { value: "medium", label: "Medium Store — multi-brand, 3-10 staff" },
                  { value: "lfr", label: "Large Format Retail — Croma, Vijay Sales etc." },
                ]}
              />
            </Field>
          </div>

          {/* ─── BANK ─── */}
          <div style={f(0.18)}>
            <SectionLabel>Bank account</SectionLabel>

            <InfoCard>
              We'll send ₹1 to verify your account. This is called a penny drop — your account name will be matched with your GST registration.
            </InfoCard>

            <div style={{ marginTop: "18px" }}>
              <Field label="Account number">
                <TextInput
                  value={accNo}
                  onChange={e => setAccNo(e.target.value)}
                  placeholder="Enter bank account number"
                />
              </Field>

              <Field label="IFSC code" helper="Found on your cheque book or bank's website">
                <TextInput
                  value={ifsc}
                  onChange={e => setIfsc(e.target.value.toUpperCase())}
                  placeholder="e.g. SBIN0001234"
                />
              </Field>

              {!bankVerified && accNo && ifsc.length >= 11 && (
                <SmallButton onClick={handleBankVerify} variant="primary">Verify account</SmallButton>
              )}

              {bankVerified && (
                <SuccessCard>
                  Account verified — <strong>{bankName}</strong> (matches GST registration)
                </SuccessCard>
              )}
            </div>
          </div>

          {/* ─── CONTACT ─── */}
          <div style={f(0.26)}>
            <SectionLabel>Contact</SectionLabel>

            <Field label="Mobile number" verified>
              <TextInput
                value={phone}
                prefix="+91"
                disabled
              />
            </Field>

            <Field label="Email" helper="Optional — for settlement receipts and reports">
              <TextInput
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </Field>
          </div>

          {/* ─── ADDRESS ─── */}
          <div style={f(0.34)}>
            <SectionLabel>Store address</SectionLabel>

            {!locationFetched && (
              <div
                onClick={handleLocation}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  gap: "8px", padding: "16px",
                  border: `1.5px dashed ${t.color.accent}`,
                  borderRadius: t.radius.md,
                  background: t.color.accentSoft,
                  cursor: "pointer", marginBottom: "18px",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.color.accentText} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.4 7.05 11.5 7.35 11.76a1 1 0 0 0 1.3 0C13 21.5 20 15.4 20 10a8 8 0 0 0-8-8z"/>
                </svg>
                <span style={{ fontSize: "15px", fontWeight: "600", color: t.color.accentText }}>
                  Use my current location
                </span>
              </div>
            )}

            {locationFetched && (
              <div style={{ marginBottom: "18px" }}>
                <SuccessCard>
                  Location detected. Your delivery area will cover a 4-hour radius around your store.
                </SuccessCard>
              </div>
            )}

            <Field label="Address line 1">
              <TextInput
                value={addr1}
                onChange={e => setAddr1(e.target.value)}
                placeholder="Shop/floor/building name"
              />
            </Field>

            <Field label="Address line 2">
              <TextInput
                value={addr2}
                onChange={e => setAddr2(e.target.value)}
                placeholder="Street, landmark (optional)"
              />
            </Field>

            <div style={{ display: "flex", gap: "12px" }}>
              <div style={{ flex: 1 }}>
                <Field label="City">
                  <TextInput value={city} onChange={e => setCity(e.target.value)} placeholder="City" />
                </Field>
              </div>
              <div style={{ flex: 1 }}>
                <Field label="State">
                  <TextInput value={state} onChange={e => setState(e.target.value)} placeholder="State" />
                </Field>
              </div>
            </div>

            <Field label="Pincode">
              <TextInput value={pincode} onChange={e => setPincode(e.target.value)} placeholder="6-digit pincode" />
            </Field>

            <InfoCard>
              Your GPS location combined with a 4-hour delivery window defines the area buyers can order from. We'll calculate this automatically.
            </InfoCard>
          </div>

          {/* ── SPACER ── */}
          <div style={{ height: "32px" }} />
        </div>

        {/* ── STICKY CTA ── */}
        <div style={{
          padding: "16px 24px 36px",
          background: t.color.bg,
          borderTop: `1px solid ${t.color.border}`,
        }}>
          <PrimaryButton disabled={!canContinue}>
            Continue
          </PrimaryButton>
          {!canContinue && (
            <p style={{
              textAlign: "center", marginTop: "10px",
              fontSize: "13px", color: t.color.textTer,
            }}>
              Complete all required fields to continue
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
