import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════
   TOKENS (shared)
   ═══════════════════════════════════════════════════════════════ */
const t = {
  color: {
    bg: "#FFFFFF", bgAlt: "#F7F7F5", card: "#FFFFFF",
    accent: "#4B6BFB", accentSoft: "#F0F2FF", accentText: "#3B54C4",
    text: "#1A1A1A", textSec: "#555555", textTer: "#999999", textOn: "#FFFFFF",
    border: "#EBEBEB",
    positive: "#1A8D4F", positiveBg: "#F0FAF4",
    negative: "#C23B3B", negativeBg: "#FEF2F2",
    caution: "#A06B1B", cautionBg: "#FDF8EF",
  },
  font: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  radius: { sm: "10px", md: "14px", lg: "18px", xl: "24px", pill: "9999px" },
  motion: "cubic-bezier(0.22, 1, 0.36, 1)",
};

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
  const urgent = time < 300;
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
      fontSize: "13px", fontWeight: "600",
      color: urgent ? t.color.negative : t.color.textTer,
      padding: "4px 10px",
      background: urgent ? t.color.negativeBg : t.color.bgAlt,
      borderRadius: t.radius.pill,
      fontVariantNumeric: "tabular-nums",
    }}>
      {m}:{s.toString().padStart(2, "0")}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BADGE
   ═══════════════════════════════════════════════════════════════ */
function Badge({ children, variant = "default" }) {
  const config = {
    default: { bg: t.color.bgAlt, color: t.color.textSec },
    accent:  { bg: t.color.accentSoft, color: t.color.accentText },
    positive:{ bg: t.color.positiveBg, color: t.color.positive },
    caution: { bg: t.color.cautionBg, color: t.color.caution },
    negative:{ bg: t.color.negativeBg, color: t.color.negative },
    dark:    { bg: t.color.text, color: t.color.textOn },
  };
  const c = config[variant];
  return (
    <span style={{
      display: "inline-flex", padding: "4px 10px", borderRadius: t.radius.pill,
      background: c.bg, color: c.color,
      fontSize: "11px", fontWeight: "700", letterSpacing: "0.04em",
      textTransform: "uppercase", whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TOGGLE
   ═══════════════════════════════════════════════════════════════ */
function Toggle({ checked, onChange }) {
  return (
    <div
      onClick={() => onChange?.(!checked)}
      style={{
        width: "48px", height: "28px", borderRadius: t.radius.pill,
        background: checked ? t.color.positive : t.color.bgAlt,
        border: `1.5px solid ${checked ? t.color.positive : t.color.border}`,
        position: "relative", cursor: "pointer", flexShrink: 0,
        transition: `all 0.25s ${t.motion}`,
      }}
    >
      <div style={{
        position: "absolute", top: "2.5px",
        left: checked ? "22px" : "2.5px",
        width: "21px", height: "21px", borderRadius: "50%",
        background: t.color.card,
        boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
        transition: `all 0.25s ${t.motion}`,
      }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   DASHBOARD
   ═══════════════════════════════════════════════════════════════ */
export default function Dashboard() {
  const [v, setV] = useState(false);
  const [storeOnline, setStoreOnline] = useState(true);
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => { setTimeout(() => setV(true), 60); }, []);

  const f = (d = 0) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : "translateY(10px)",
    transition: `all 0.5s ${t.motion} ${d}s`,
  });

  const orders = [
    {
      id: "ORD-4821",
      type: "buy-now",
      badge: "Buy Now",
      badgeVariant: "dark",
      product: "Samsung Galaxy S24 Ultra",
      variant: "256GB · Titanium Black",
      price: "₹1,29,999",
      detail: "Prepaid",
      timerMin: 2, timerSec: 45,
      cta: "Accept",
    },
    {
      id: "ORD-4822",
      type: "bid",
      badge: "Bid Request",
      badgeVariant: "caution",
      product: "iPhone 15 Pro Max",
      variant: "256GB · Natural Titanium",
      price: "₹1,51,999",
      detail: "4 sellers bidding",
      timerMin: 5, timerSec: 20,
      cta: "Place Bid",
    },
    {
      id: "ORD-4823",
      type: "stock-check",
      badge: "Stock Check",
      badgeVariant: "accent",
      product: "Sony WH-1000XM5",
      variant: "Midnight Blue",
      price: "₹28,999",
      detail: "10% deposit paid",
      timerMin: 44, timerSec: 12,
      cta: "Respond",
    },
  ];

  const stats = [
    { label: "Revenue", value: "₹2,84,500", change: "+18%" },
    { label: "Orders", value: "14", change: "+3" },
    { label: "Rating", value: "4.8", change: null },
  ];

  const tabs = [
    { key: "orders", label: "Incoming", count: 3 },
    { key: "active", label: "Active", count: 2 },
    { key: "completed", label: "Completed", count: null },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: t.color.bg,
      fontFamily: t.font, display: "flex", justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{
        width: "100%", maxWidth: "430px", minHeight: "100vh",
        background: t.color.bg, display: "flex", flexDirection: "column",
      }}>

        {/* ── HEADER ── */}
        <div style={{
          ...f(0), padding: "52px 24px 0",
        }}>
          {/* Top row */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: "20px",
          }}>
            <div>
              <div style={{ fontSize: "13px", color: t.color.textTer, fontWeight: "500" }}>
                Good morning
              </div>
              <div style={{
                fontSize: "22px", fontWeight: "800", color: t.color.text,
                letterSpacing: "-0.025em", marginTop: "2px",
              }}>
                Mobile Galaxy Store
              </div>
            </div>
            {/* Notification bell */}
            <div style={{
              width: "42px", height: "42px", borderRadius: t.radius.md,
              border: `1px solid ${t.color.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", position: "relative",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.color.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
              </svg>
              <div style={{
                position: "absolute", top: "8px", right: "9px",
                width: "8px", height: "8px", borderRadius: "50%",
                background: t.color.negative, border: `2px solid ${t.color.bg}`,
              }} />
            </div>
          </div>

          {/* Store status bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 18px",
            background: storeOnline ? t.color.positiveBg : t.color.negativeBg,
            borderRadius: t.radius.lg,
            marginBottom: "24px",
            transition: "background 0.3s ease",
          }}>
            <div>
              <div style={{
                fontSize: "15px", fontWeight: "600",
                color: storeOnline ? t.color.positive : t.color.negative,
              }}>
                {storeOnline ? "Your store is live" : "Your store is offline"}
              </div>
              <div style={{
                fontSize: "13px", color: storeOnline ? t.color.positive : t.color.negative,
                opacity: 0.7, marginTop: "1px",
              }}>
                {storeOnline ? "Buyers can see your products" : "You won't receive new orders"}
              </div>
            </div>
            <Toggle checked={storeOnline} onChange={setStoreOnline} />
          </div>
        </div>

        {/* ── TODAY'S NUMBERS ── */}
        <div style={{ ...f(0.08), padding: "0 24px" }}>
          <div style={{
            fontSize: "11px", fontWeight: "700", color: t.color.textTer,
            textTransform: "uppercase", letterSpacing: "0.08em",
            marginBottom: "14px",
          }}>
            Today
          </div>

          <div style={{
            display: "flex", gap: "0",
            border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg,
            overflow: "hidden",
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                flex: 1, padding: "16px 0", textAlign: "center",
                borderRight: i < 2 ? `1px solid ${t.color.border}` : "none",
              }}>
                <div style={{
                  fontSize: "20px", fontWeight: "800", color: t.color.text,
                  letterSpacing: "-0.02em",
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontSize: "12px", color: t.color.textTer, marginTop: "3px", fontWeight: "500",
                }}>
                  {s.label}
                </div>
                {s.change && (
                  <div style={{
                    fontSize: "12px", fontWeight: "600",
                    color: t.color.positive, marginTop: "2px",
                  }}>
                    {s.change}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div style={{ height: "1px", background: t.color.border, margin: "24px 24px 0" }} />

        {/* ── TABS ── */}
        <div style={{ ...f(0.16), padding: "20px 24px 0" }}>
          <div style={{ display: "flex", gap: "0", borderBottom: `1px solid ${t.color.border}` }}>
            {tabs.map(tab => {
              const active = activeTab === tab.key;
              return (
                <div
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    padding: "0 0 12px",
                    marginRight: "24px",
                    fontSize: "14px",
                    fontWeight: active ? "700" : "500",
                    color: active ? t.color.text : t.color.textTer,
                    borderBottom: active ? `2px solid ${t.color.text}` : "2px solid transparent",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "6px",
                    transition: "all 0.2s ease",
                  }}
                >
                  {tab.label}
                  {tab.count !== null && (
                    <span style={{
                      fontSize: "11px", fontWeight: "700",
                      padding: "2px 7px", borderRadius: t.radius.pill,
                      background: active ? t.color.text : t.color.bgAlt,
                      color: active ? t.color.textOn : t.color.textTer,
                    }}>
                      {tab.count}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── ORDER CARDS ── */}
        <div style={{
          flex: 1, padding: "16px 24px 0",
          overflowY: "auto",
        }}>
          {orders.map((order, i) => (
            <div key={order.id} style={{
              ...f(0.22 + i * 0.06),
              border: `1px solid ${t.color.border}`,
              borderRadius: t.radius.lg,
              padding: "18px",
              marginBottom: "12px",
              background: t.color.card,
            }}>
              {/* Row 1: Badge + Timer */}
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "14px",
              }}>
                <Badge variant={order.badgeVariant}>{order.badge}</Badge>
                <Timer minutes={order.timerMin} seconds={order.timerSec} />
              </div>

              {/* Row 2: Product info */}
              <div style={{
                fontSize: "16px", fontWeight: "600", color: t.color.text,
                lineHeight: 1.3, marginBottom: "3px",
              }}>
                {order.product}
              </div>
              <div style={{
                fontSize: "13px", color: t.color.textTer, marginBottom: "14px",
              }}>
                {order.variant} · {order.detail}
              </div>

              {/* Row 3: Price + CTA */}
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "14px",
                borderTop: `1px solid ${t.color.border}`,
              }}>
                <span style={{
                  fontSize: "20px", fontWeight: "800", color: t.color.text,
                  letterSpacing: "-0.02em",
                }}>
                  {order.price}
                </span>
                <button style={{
                  height: "42px", padding: "0 22px",
                  background: order.type === "buy-now" ? t.color.accent : t.color.card,
                  color: order.type === "buy-now" ? t.color.textOn : t.color.text,
                  border: order.type === "buy-now" ? "none" : `1.5px solid ${t.color.border}`,
                  borderRadius: t.radius.md,
                  fontSize: "14px", fontWeight: "600", fontFamily: t.font,
                  cursor: "pointer",
                  boxShadow: order.type === "buy-now" ? `0 2px 8px ${t.color.accent}30` : "none",
                }}>
                  {order.cta}
                </button>
              </div>

              {/* Order ID */}
              <div style={{
                fontSize: "12px", color: t.color.textTer, marginTop: "10px",
              }}>
                {order.id}
              </div>
            </div>
          ))}

          {/* Empty space for scroll */}
          <div style={{ height: "80px" }} />
        </div>

        {/* ── BOTTOM NAV ── */}
        <div style={{
          position: "sticky", bottom: 0,
          padding: "0 0 8px",
          background: t.color.bg,
          borderTop: `1px solid ${t.color.border}`,
        }}>
          <div style={{
            display: "flex", justifyContent: "space-around",
            padding: "10px 16px 20px",
          }}>
            {[
              { label: "Home", active: true, icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              )},
              { label: "Orders", active: false, icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>
                </svg>
              )},
              { label: "Catalogue", active: false, icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>
                </svg>
              )},
              { label: "Analytics", active: false, icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              )},
              { label: "Settings", active: false, icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              )},
            ].map((nav, i) => (
              <div
                key={i}
                style={{
                  display: "flex", flexDirection: "column",
                  alignItems: "center", gap: "4px",
                  cursor: "pointer",
                  color: nav.active ? t.color.accent : t.color.textTer,
                  minWidth: "48px",
                }}
              >
                {nav.icon}
                <span style={{
                  fontSize: "11px", fontWeight: nav.active ? "700" : "500",
                }}>
                  {nav.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
