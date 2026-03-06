import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════
   DESIGN TOKENS — Professional, Restrained, Warm
   Only ONE accent color. Everything else is warm neutrals.
   ═══════════════════════════════════════════════════════════════ */
const t = {
  color: {
    // Page
    bg:           "#F9F8F6",
    bgSoft:       "#F3F1EE",
    bgCard:       "#FFFFFF",

    // Single accent — soft confident blue
    accent:       "#4B6BFB",
    accentSoft:   "#F0F2FF",
    accentMuted:  "#E0E5FF",
    accentText:   "#3B54C4",

    // Neutrals — warm tones
    text:         "#1A1816",
    textSecondary:"#5C5650",
    textTertiary: "#9B9490",
    textOnAccent: "#FFFFFF",

    // Borders
    border:       "#E8E5E1",
    borderFocus:  "#4B6BFB",

    // Minimal status — only where essential
    positive:     "#2D8A4E",
    positiveBg:   "#F2F9F5",
    negative:     "#C23B3B",
    negativeBg:   "#FCF3F3",
    caution:      "#A06B1B",
    cautionBg:    "#FDF8EF",
  },

  font: {
    family: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    display:  { size: "32px", weight: "700", height: "1.15", spacing: "-0.025em" },
    title:    { size: "22px", weight: "600", height: "1.25", spacing: "-0.015em" },
    heading:  { size: "17px", weight: "600", height: "1.35" },
    body:     { size: "16px", weight: "400", height: "1.55" },
    label:    { size: "14px", weight: "500", height: "1.4" },
    small:    { size: "13px", weight: "400", height: "1.4" },
    caption:  { size: "11px", weight: "600", height: "1.3", spacing: "0.06em" },
    mono:     { family: "'JetBrains Mono', 'SF Mono', monospace" },
  },

  radius: { sm: "12px", md: "16px", lg: "20px", xl: "28px", pill: "9999px" },
  space:  { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", xxl: "48px" },

  shadow: {
    subtle: "0 1px 2px rgba(26,24,22,0.04)",
    soft:   "0 2px 8px rgba(26,24,22,0.06)",
    medium: "0 4px 16px rgba(26,24,22,0.08)",
  },

  motion: {
    smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
    fast:   "0.15s",
    normal: "0.25s",
  },
};

/* ═══════════════════════════════════════════════════════════════
   BUTTON — Text only. No icons. Big, clear, confident.
   ═══════════════════════════════════════════════════════════════ */
function Button({ children, variant = "primary", size = "large", fullWidth = true, disabled, onClick }) {
  const [pressed, setPressed] = useState(false);

  const config = {
    primary: {
      bg: t.color.accent, color: t.color.textOnAccent,
      shadow: `0 4px 12px ${t.color.accent}30`,
    },
    secondary: {
      bg: t.color.bgCard, color: t.color.text,
      border: `1.5px solid ${t.color.border}`,
    },
    positive: {
      bg: t.color.positive, color: t.color.textOnAccent,
      shadow: `0 4px 12px ${t.color.positive}30`,
    },
    negative: {
      bg: t.color.negativeBg, color: t.color.negative,
      border: `1.5px solid ${t.color.negative}20`,
    },
    ghost: {
      bg: "transparent", color: t.color.accentText,
    },
  };

  const heights = { large: "60px", medium: "50px", small: "42px" };
  const sizes = { large: t.font.heading.size, medium: t.font.label.size, small: t.font.label.size };
  const c = config[variant];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        width: fullWidth ? "100%" : "auto",
        height: heights[size],
        padding: size === "small" ? "0 20px" : "0 28px",
        background: disabled ? t.color.bgSoft : c.bg,
        color: disabled ? t.color.textTertiary : c.color,
        border: c.border || "none",
        borderRadius: t.radius.lg,
        fontSize: sizes[size],
        fontWeight: "600",
        fontFamily: t.font.family,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: disabled ? "none" : (c.shadow || "none"),
        transform: pressed && !disabled ? "scale(0.975)" : "scale(1)",
        transition: `all ${t.motion.fast} ${t.motion.smooth}`,
        opacity: disabled ? 0.45 : 1,
        letterSpacing: "-0.01em",
      }}
    >
      {children}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CARD
   ═══════════════════════════════════════════════════════════════ */
function Card({ children, padding = t.space.lg, interactive, onClick, style: s }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
      style={{
        background: t.color.bgCard,
        borderRadius: t.radius.lg,
        padding,
        border: `1px solid ${t.color.border}`,
        boxShadow: hovered ? t.shadow.medium : t.shadow.subtle,
        cursor: interactive ? "pointer" : "default",
        transform: hovered ? "translateY(-1px)" : "none",
        transition: `all ${t.motion.normal} ${t.motion.smooth}`,
        ...s,
      }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   INPUT
   ═══════════════════════════════════════════════════════════════ */
function Input({ label, placeholder, value, onChange, helper, error, verified, prefix }) {
  const [focused, setFocused] = useState(false);
  const border = error ? t.color.negative : focused ? t.color.borderFocus : t.color.border;
  const bg = focused ? t.color.accentSoft : t.color.bgCard;

  return (
    <div style={{ width: "100%" }}>
      {label && (
        <label style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: "6px",
        }}>
          <span style={{ fontSize: t.font.label.size, fontWeight: "500", color: t.color.textSecondary }}>
            {label}
          </span>
          {verified && (
            <span style={{ fontSize: t.font.small.size, fontWeight: "500", color: t.color.positive }}>
              Verified
            </span>
          )}
        </label>
      )}
      <div style={{
        display: "flex", alignItems: "center",
        height: "56px", padding: "0 18px",
        background: bg,
        border: `1.5px solid ${border}`,
        borderRadius: t.radius.md,
        transition: `all ${t.motion.fast} ease`,
      }}>
        {prefix && (
          <span style={{
            fontSize: "17px", fontWeight: "600", color: t.color.textTertiary,
            marginRight: "6px", flexShrink: 0,
          }}>
            {prefix}
          </span>
        )}
        <input
          value={value} onChange={onChange} placeholder={placeholder}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            flex: 1, border: "none", outline: "none", background: "transparent",
            fontSize: "17px", fontWeight: "500", color: t.color.text,
            fontFamily: t.font.family, width: "100%",
          }}
        />
      </div>
      {(helper || error) && (
        <p style={{
          marginTop: "5px", fontSize: t.font.small.size,
          color: error ? t.color.negative : t.color.textTertiary,
        }}>
          {error || helper}
        </p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BADGE — Minimal, text-based status indicator
   ═══════════════════════════════════════════════════════════════ */
function Badge({ children, variant = "default" }) {
  const config = {
    default:  { bg: t.color.bgSoft, color: t.color.textSecondary },
    accent:   { bg: t.color.accentSoft, color: t.color.accentText },
    positive: { bg: t.color.positiveBg, color: t.color.positive },
    caution:  { bg: t.color.cautionBg, color: t.color.caution },
    negative: { bg: t.color.negativeBg, color: t.color.negative },
    dark:     { bg: t.color.text, color: t.color.textOnAccent },
  };
  const c = config[variant];

  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "5px 12px", borderRadius: t.radius.pill,
      background: c.bg, color: c.color,
      fontSize: t.font.caption.size, fontWeight: t.font.caption.weight,
      letterSpacing: t.font.caption.spacing,
      textTransform: "uppercase", whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TOGGLE
   ═══════════════════════════════════════════════════════════════ */
function Toggle({ checked, onChange, label }) {
  return (
    <div
      onClick={() => onChange?.(!checked)}
      style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer", padding: "6px 0",
      }}
    >
      {label && (
        <span style={{ fontSize: t.font.body.size, fontWeight: "500", color: t.color.text }}>
          {label}
        </span>
      )}
      <div style={{
        width: "52px", height: "30px", borderRadius: t.radius.pill,
        background: checked ? t.color.accent : t.color.bgSoft,
        border: `1.5px solid ${checked ? t.color.accent : t.color.border}`,
        position: "relative", flexShrink: 0,
        transition: `all ${t.motion.normal} ${t.motion.smooth}`,
      }}>
        <div style={{
          position: "absolute", top: "3px",
          left: checked ? "24px" : "3px",
          width: "22px", height: "22px", borderRadius: "50%",
          background: t.color.bgCard,
          boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
          transition: `all ${t.motion.normal} ${t.motion.smooth}`,
        }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   COUNTDOWN TIMER
   ═══════════════════════════════════════════════════════════════ */
function Timer({ minutes = 5, seconds = 0 }) {
  const [time, setTime] = useState(minutes * 60 + seconds);
  useEffect(() => {
    const i = setInterval(() => setTime(prev => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);
  const m = Math.floor(time / 60);
  const s = time % 60;
  const isUrgent = time < 300;

  return (
    <span style={{
      fontFamily: t.font.mono.family,
      fontSize: "14px", fontWeight: "600",
      color: isUrgent ? t.color.negative : t.color.textTertiary,
      padding: "4px 10px",
      background: isUrgent ? t.color.negativeBg : t.color.bgSoft,
      borderRadius: t.radius.pill,
      fontVariantNumeric: "tabular-nums",
    }}>
      {m}:{s.toString().padStart(2, "0")} left
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PROGRESS BAR
   ═══════════════════════════════════════════════════════════════ */
function ProgressBar({ current, total }) {
  return (
    <div>
      <div style={{
        display: "flex", justifyContent: "space-between", marginBottom: "6px",
      }}>
        <span style={{ fontSize: t.font.label.size, fontWeight: "500", color: t.color.textSecondary }}>
          Step {current} of {total}
        </span>
      </div>
      <div style={{
        height: "6px", borderRadius: t.radius.pill,
        background: t.color.bgSoft, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", width: `${(current / total) * 100}%`,
          background: t.color.accent, borderRadius: t.radius.pill,
          transition: `width 0.5s ${t.motion.smooth}`,
        }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STAT CARD
   ═══════════════════════════════════════════════════════════════ */
function StatCard({ label, value, change }) {
  return (
    <div style={{
      flex: "0 0 auto", minWidth: "145px", padding: "18px 20px",
      background: t.color.bgCard, borderRadius: t.radius.lg,
      border: `1px solid ${t.color.border}`,
    }}>
      <div style={{ fontSize: t.font.small.size, color: t.color.textTertiary, marginBottom: "8px" }}>
        {label}
      </div>
      <div style={{
        fontSize: "26px", fontWeight: "700", color: t.color.text,
        letterSpacing: "-0.02em",
      }}>
        {value}
      </div>
      {change && (
        <div style={{
          marginTop: "6px", fontSize: t.font.small.size, fontWeight: "500",
          color: change > 0 ? t.color.positive : t.color.negative,
        }}>
          {change > 0 ? "+" : ""}{change}% from yesterday
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ORDER CARD
   ═══════════════════════════════════════════════════════════════ */
function OrderCard({ type, product, variant: productVariant, price, detail, timerMin, timerSec, cta }) {
  const typeLabel = {
    "buy-now": { text: "BUY NOW", badge: "dark" },
    "bid": { text: "BID REQUEST", badge: "caution" },
    "stock-check": { text: "STOCK CHECK", badge: "accent" },
  };
  const cfg = typeLabel[type];

  return (
    <Card interactive padding="20px">
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <Badge variant={cfg.badge}>{cfg.text}</Badge>
        <Timer minutes={timerMin} seconds={timerSec} />
      </div>

      {/* Product */}
      <div style={{
        fontSize: t.font.heading.size, fontWeight: t.font.heading.weight,
        color: t.color.text, marginBottom: "4px",
      }}>
        {product}
      </div>
      {productVariant && (
        <div style={{ fontSize: t.font.small.size, color: t.color.textTertiary, marginBottom: "4px" }}>
          {productVariant}
        </div>
      )}
      {detail && (
        <div style={{ fontSize: t.font.small.size, color: t.color.textSecondary, marginBottom: "18px" }}>
          {detail}
        </div>
      )}

      {/* Bottom row */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        paddingTop: "16px", borderTop: `1px solid ${t.color.border}`,
      }}>
        <span style={{ fontSize: "22px", fontWeight: "700", color: t.color.text, letterSpacing: "-0.02em" }}>
          {price}
        </span>
        <Button variant="primary" size="small" fullWidth={false}>{cta}</Button>
      </div>
    </Card>
  );
}

/* ═══════════════════════════════════════════════════════════════
   INFO BOX
   ═══════════════════════════════════════════════════════════════ */
function InfoBox({ children, variant = "default" }) {
  const config = {
    default: { bg: t.color.accentSoft, border: t.color.accent, color: t.color.accentText },
    caution: { bg: t.color.cautionBg, border: t.color.caution, color: t.color.caution },
    positive:{ bg: t.color.positiveBg, border: t.color.positive, color: t.color.positive },
    negative:{ bg: t.color.negativeBg, border: t.color.negative, color: t.color.negative },
  };
  const c = config[variant];

  return (
    <div style={{
      padding: "14px 18px",
      background: c.bg,
      borderLeft: `3px solid ${c.border}`,
      borderRadius: `0 ${t.radius.sm} ${t.radius.sm} 0`,
      fontSize: t.font.label.size, color: c.color,
      lineHeight: "1.5", fontWeight: "500",
    }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   EARNINGS BREAKDOWN
   ═══════════════════════════════════════════════════════════════ */
function Earnings({ rows, total, note }) {
  return (
    <div style={{
      background: t.color.bgSoft, borderRadius: t.radius.lg,
      padding: t.space.lg, border: `1px solid ${t.color.border}`,
    }}>
      {rows.map((r, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between",
          padding: "10px 0",
          borderBottom: i < rows.length - 1 ? `1px solid ${t.color.border}` : "none",
          fontSize: t.font.body.size,
        }}>
          <span style={{ color: t.color.textSecondary }}>{r.label}</span>
          <span style={{ fontWeight: "600", color: r.deduct ? t.color.negative : t.color.text }}>{r.value}</span>
        </div>
      ))}
      {total && (
        <div style={{
          display: "flex", justifyContent: "space-between",
          paddingTop: "14px", marginTop: "6px",
          borderTop: `2px solid ${t.color.border}`,
        }}>
          <span style={{ fontSize: t.font.heading.size, fontWeight: "600", color: t.color.text }}>{total.label}</span>
          <span style={{ fontSize: "22px", fontWeight: "700", color: t.color.positive }}>{total.value}</span>
        </div>
      )}
      {note && (
        <p style={{ marginTop: "10px", fontSize: t.font.small.size, color: t.color.textTertiary }}>{note}</p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PRODUCT ROW — Catalogue list item
   ═══════════════════════════════════════════════════════════════ */
function ProductRow({ brand, name, price, status, delivery }) {
  const initial = brand.charAt(0).toUpperCase();
  return (
    <Card interactive padding="16px 20px">
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Letter avatar — no images, no emojis */}
        <div style={{
          width: "48px", height: "48px", borderRadius: t.radius.md,
          background: t.color.accentSoft, color: t.color.accentText,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "20px", fontWeight: "700", flexShrink: 0,
        }}>
          {initial}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: t.font.heading.size, fontWeight: "600",
            color: t.color.text, whiteSpace: "nowrap",
            overflow: "hidden", textOverflow: "ellipsis",
          }}>
            {name}
          </div>
          <div style={{
            fontSize: t.font.small.size, color: t.color.textTertiary,
            marginTop: "2px",
          }}>
            {brand}
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: t.font.heading.size, fontWeight: "600", color: t.color.text }}>
            {price}
          </div>
          <div style={{ display: "flex", gap: "6px", marginTop: "4px", justifyContent: "flex-end" }}>
            <Badge variant={status === "In Stock" ? "positive" : "negative"}>{status}</Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION DIVIDER — for the showcase
   ═══════════════════════════════════════════════════════════════ */
function Section({ title, children }) {
  return (
    <div style={{ marginBottom: t.space.xl }}>
      <div style={{
        fontSize: t.font.caption.size, fontWeight: t.font.caption.weight,
        letterSpacing: t.font.caption.spacing, textTransform: "uppercase",
        color: t.color.textTertiary, marginBottom: t.space.md,
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SHOWCASE
   ═══════════════════════════════════════════════════════════════ */
export default function ComponentShowcase() {
  const [t1, setT1] = useState(true);
  const [t2, setT2] = useState(false);
  const [gst, setGst] = useState("");
  const [price, setPrice] = useState("1,29,999");

  return (
    <div style={{
      minHeight: "100vh", background: t.color.bg,
      fontFamily: t.font.family, display: "flex", justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{ width: "100%", maxWidth: "430px", padding: `${t.space.xl} ${t.space.lg} ${t.space.xxl}` }}>

        {/* Header */}
        <div style={{ marginBottom: t.space.xl }}>
          <div style={{
            fontSize: t.font.caption.size, fontWeight: t.font.caption.weight,
            letterSpacing: t.font.caption.spacing, textTransform: "uppercase",
            color: t.color.accentText, marginBottom: t.space.sm,
          }}>
            Design System
          </div>
          <h1 style={{
            fontSize: t.font.display.size, fontWeight: t.font.display.weight,
            lineHeight: t.font.display.height, letterSpacing: t.font.display.spacing,
            color: t.color.text,
          }}>
            ONDC Seller
          </h1>
          <p style={{ fontSize: t.font.body.size, color: t.color.textSecondary, marginTop: "6px" }}>
            Component library for electronics retail
          </p>
        </div>

        {/* BUTTONS */}
        <Section title="Buttons">
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Button>Accept Order</Button>
            <Button variant="positive">Confirm Stock</Button>
            <div style={{ display: "flex", gap: "10px" }}>
              <Button variant="negative" fullWidth>Reject</Button>
              <Button variant="secondary" fullWidth>Skip</Button>
            </div>
            <Button variant="ghost">Back to Dashboard</Button>
            <Button disabled>Processing</Button>
          </div>
        </Section>

        {/* BADGES */}
        <Section title="Status Badges">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <Badge variant="dark">Buy Now</Badge>
            <Badge variant="caution">Bid Request</Badge>
            <Badge variant="accent">Stock Check</Badge>
            <Badge variant="positive">Delivered</Badge>
            <Badge variant="negative">Cancelled</Badge>
            <Badge>2.3 km</Badge>
          </div>
        </Section>

        {/* INPUTS */}
        <Section title="Inputs">
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Input
              label="GST Number"
              placeholder="27AABCU9603R1ZM"
              value={gst}
              onChange={(e) => setGst(e.target.value)}
              helper="15-digit GSTIN"
            />
            <Input
              label="Your Price"
              prefix="₹"
              placeholder="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              verified
            />
            <Input
              label="IMEI Number"
              placeholder="Enter 15-digit IMEI"
              error="Must be exactly 15 digits"
            />
          </div>
        </Section>

        {/* TOGGLES */}
        <Section title="Toggles">
          <Card>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Toggle checked={t1} onChange={setT1} label="Available for delivery" />
              <div style={{ height: "1px", background: t.color.border }} />
              <Toggle checked={t2} onChange={setT2} label="Auto-bidding enabled" />
            </div>
          </Card>
        </Section>

        {/* PROGRESS */}
        <Section title="Progress">
          <Card><ProgressBar current={2} total={4} /></Card>
        </Section>

        {/* TIMERS */}
        <Section title="Countdown">
          <div style={{ display: "flex", gap: "10px" }}>
            <Timer minutes={2} seconds={45} />
            <Timer minutes={45} seconds={0} />
          </div>
        </Section>

        {/* STAT CARDS */}
        <Section title="Dashboard Stats">
          <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "4px" }}>
            <StatCard label="Today's Revenue" value="₹24.5K" change={12} />
            <StatCard label="Orders" value="12" change={8} />
            <StatCard label="Rating" value="4.9" />
          </div>
        </Section>

        {/* ORDER CARDS */}
        <Section title="Order Cards">
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <OrderCard
              type="buy-now"
              product="Galaxy S24 Ultra 256GB"
              variant="Titanium Black"
              price="₹1,29,999"
              detail="Full Prepaid"
              timerMin={2} timerSec={45}
              cta="Accept"
            />
            <OrderCard
              type="bid"
              product="iPhone 15 Pro Max 256GB"
              variant="Natural Titanium"
              price="₹1,51,999"
              detail="Current best bid · 4 sellers"
              timerMin={5} timerSec={20}
              cta="Place Bid"
            />
            <OrderCard
              type="stock-check"
              product="Honeywell HPA300 Filter"
              price="₹4,499"
              detail="Buyer paid 10% deposit"
              timerMin={45} timerSec={0}
              cta="Respond"
            />
          </div>
        </Section>

        {/* INFO BOXES */}
        <Section title="Info Boxes">
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <InfoBox>
              Faster response means higher priority in matching. Missing SLA affects your seller rating.
            </InfoBox>
            <InfoBox variant="caution">
              Only accept if you have this exact model. Rejection after acceptance affects your rating.
            </InfoBox>
            <InfoBox variant="positive">
              Account verified via Penny Drop. Name matches GST registration.
            </InfoBox>
          </div>
        </Section>

        {/* EARNINGS */}
        <Section title="Earnings Breakdown">
          <Earnings
            rows={[
              { label: "Order value", value: "₹1,29,999" },
              { label: "Platform fee (2%)", value: "– ₹2,600", deduct: true },
            ]}
            total={{ label: "You receive", value: "₹1,27,399" }}
            note="Settlement: Tomorrow by 12 PM"
          />
        </Section>

        {/* PRODUCT ROWS */}
        <Section title="Product List">
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <ProductRow brand="Samsung" name="Galaxy S24 Ultra 256GB" price="₹1,29,999" status="In Stock" />
            <ProductRow brand="Apple" name="iPhone 15 Pro Max 256GB" price="₹1,55,000" status="In Stock" />
            <ProductRow brand="Sony" name="WH-1000XM5" price="₹28,999" status="Out of Stock" />
          </div>
        </Section>

      </div>
    </div>
  );
}
