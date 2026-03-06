import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════
   TOKENS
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
   TIMER
   ═══════════════════════════════════════════════════════════════ */
function Timer({ minutes = 5, seconds = 0 }) {
  const [time, setTime] = useState(minutes * 60 + seconds);
  useEffect(() => {
    const i = setInterval(() => setTime(prev => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(i);
  }, []);
  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 180;
  const pct = time / (minutes * 60 + seconds) * 100;

  return (
    <div>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "baseline",
        marginBottom: "8px",
      }}>
        <span style={{ fontSize: "13px", fontWeight: "500", color: t.color.textSec }}>
          Time to respond
        </span>
        <span style={{
          fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
          fontSize: "22px", fontWeight: "700",
          color: urgent ? t.color.negative : t.color.text,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.02em",
        }}>
          {m}:{s.toString().padStart(2, "0")}
        </span>
      </div>
      <div style={{
        height: "4px", borderRadius: t.radius.pill,
        background: t.color.bgAlt, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: urgent ? t.color.negative : t.color.accent,
          borderRadius: t.radius.pill,
          transition: "width 1s linear",
        }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ORDER DETAIL SCREEN
   ═══════════════════════════════════════════════════════════════ */
export default function OrderDetail() {
  const [v, setV] = useState(false);
  const [rejecting, setRejecting] = useState(false);

  useEffect(() => { setTimeout(() => setV(true), 60); }, []);

  const f = (d = 0) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : "translateY(10px)",
    transition: `all 0.5s ${t.motion} ${d}s`,
  });

  const rejectReasons = [
    "Out of stock",
    "Price has changed",
    "Cannot deliver to this area",
    "Store is closing soon",
    "Other reason",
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

        {/* ── TOP BAR ── */}
        <div style={{
          ...f(0), padding: "52px 24px 16px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div onClick={() => console.log("back")} style={{
            width: "40px", height: "40px", borderRadius: t.radius.md,
            border: `1px solid ${t.color.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.color.text} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
            </svg>
          </div>
          <span style={{ fontSize: "15px", fontWeight: "600", color: t.color.text }}>
            Order Details
          </span>
          <div style={{ width: "40px" }} />
        </div>

        {/* ── SCROLLABLE CONTENT ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 24px" }}>

          {/* Timer */}
          <div style={{ ...f(0.05), marginBottom: "24px" }}>
            <Timer minutes={2} seconds={45} />
          </div>

          {/* Order type + ID */}
          <div style={{
            ...f(0.08),
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: "20px",
          }}>
            <span style={{
              display: "inline-flex", padding: "5px 12px", borderRadius: t.radius.pill,
              background: t.color.text, color: t.color.textOn,
              fontSize: "11px", fontWeight: "700", letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}>
              Buy Now
            </span>
            <span style={{ fontSize: "13px", color: t.color.textTer, fontWeight: "500" }}>
              ORD-4821
            </span>
          </div>

          {/* ── Product ── */}
          <div style={{
            ...f(0.12),
            padding: "20px",
            border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg,
            marginBottom: "16px",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "14px",
            }}>
              <div style={{
                width: "56px", height: "56px", borderRadius: t.radius.md,
                background: t.color.accentSoft, color: t.color.accentText,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", fontWeight: "700", flexShrink: 0,
              }}>S</div>
              <div>
                <div style={{ fontSize: "17px", fontWeight: "600", color: t.color.text, lineHeight: 1.3 }}>
                  Samsung Galaxy S24 Ultra
                </div>
                <div style={{ fontSize: "13px", color: t.color.textTer, marginTop: "3px" }}>
                  256GB · Titanium Black
                </div>
              </div>
            </div>

            <div style={{ height: "1px", background: t.color.border, margin: "16px 0" }} />

            {/* Specs row */}
            <div style={{ display: "flex", gap: "0" }}>
              {[
                { label: "MRP", value: "₹1,34,999" },
                { label: "Qty", value: "1" },
                { label: "Payment", value: "Prepaid" },
              ].map((item, i) => (
                <div key={i} style={{
                  flex: 1, textAlign: "center",
                  borderRight: i < 2 ? `1px solid ${t.color.border}` : "none",
                  padding: "4px 0",
                }}>
                  <div style={{ fontSize: "12px", color: t.color.textTer, marginBottom: "3px" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: t.color.text }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Buyer Info ── */}
          <div style={{
            ...f(0.18),
            padding: "18px 20px",
            border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg,
            marginBottom: "16px",
          }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em",
              marginBottom: "14px",
            }}>
              Buyer
            </div>

            {[
              { label: "Distance", value: "2.3 km from your store" },
              { label: "Delivery to", value: "Sector 45, Gurgaon 122003" },
              { label: "Delivery window", value: "Within 4 hours" },
            ].map((row, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: i < 2 ? `1px solid ${t.color.border}` : "none",
              }}>
                <span style={{ fontSize: "14px", color: t.color.textTer }}>{row.label}</span>
                <span style={{ fontSize: "14px", fontWeight: "500", color: t.color.text, textAlign: "right" }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* ── Earnings Breakdown ── */}
          <div style={{
            ...f(0.24),
            padding: "18px 20px",
            background: t.color.bgAlt,
            borderRadius: t.radius.lg,
            marginBottom: "16px",
          }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em",
              marginBottom: "14px",
            }}>
              Earnings
            </div>

            {[
              { label: "Order value", value: "₹1,29,999", bold: false },
              { label: "Platform fee (2%)", value: "- ₹2,600", negative: true },
              { label: "Logistics", value: "- ₹150", negative: true },
            ].map((row, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: `1px solid ${t.color.border}`,
              }}>
                <span style={{ fontSize: "14px", color: t.color.textSec }}>{row.label}</span>
                <span style={{
                  fontSize: "14px", fontWeight: "500",
                  color: row.negative ? t.color.negative : t.color.text,
                }}>
                  {row.value}
                </span>
              </div>
            ))}

            {/* Total */}
            <div style={{
              display: "flex", justifyContent: "space-between",
              padding: "14px 0 4px",
            }}>
              <span style={{ fontSize: "16px", fontWeight: "600", color: t.color.text }}>
                You receive
              </span>
              <span style={{ fontSize: "20px", fontWeight: "800", color: t.color.positive, letterSpacing: "-0.02em" }}>
                ₹1,27,249
              </span>
            </div>

            <div style={{ fontSize: "12px", color: t.color.textTer, marginTop: "4px" }}>
              Settlement: Tomorrow by 12:00 PM
            </div>
          </div>

          {/* ── Info notice ── */}
          <div style={{
            ...f(0.3),
            padding: "14px 18px",
            background: t.color.cautionBg,
            borderLeft: `3px solid ${t.color.caution}`,
            borderRadius: `0 ${t.radius.sm} ${t.radius.sm} 0`,
            fontSize: "13px", fontWeight: "500", color: t.color.caution,
            lineHeight: 1.5,
            marginBottom: "16px",
          }}>
            Only accept if you have this exact model in stock. Accepting and then cancelling affects your seller rating.
          </div>

          {/* ── Reject reasons (toggled) ── */}
          {rejecting && (
            <div style={{
              padding: "18px 20px",
              border: `1px solid ${t.color.border}`,
              borderRadius: t.radius.lg,
              marginBottom: "16px",
            }}>
              <div style={{
                fontSize: "15px", fontWeight: "600", color: t.color.text,
                marginBottom: "14px",
              }}>
                Why are you rejecting?
              </div>
              {rejectReasons.map((reason, i) => (
                <div
                  key={i}
                  onClick={() => console.log("Rejected:", reason)}
                  style={{
                    padding: "14px 0",
                    borderBottom: i < rejectReasons.length - 1 ? `1px solid ${t.color.border}` : "none",
                    fontSize: "15px", color: t.color.text,
                    cursor: "pointer",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}
                >
                  {reason}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.color.textTer} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </div>
              ))}
            </div>
          )}

          <div style={{ height: "24px" }} />
        </div>

        {/* ── STICKY CTA ── */}
        <div style={{
          ...f(0.35),
          padding: "16px 24px 36px",
          background: t.color.bg,
          borderTop: `1px solid ${t.color.border}`,
        }}>
          {!rejecting ? (
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setRejecting(true)}
                style={{
                  flex: "0 0 auto", height: "60px", padding: "0 24px",
                  background: t.color.bg, color: t.color.text,
                  border: `1.5px solid ${t.color.border}`,
                  borderRadius: t.radius.lg,
                  fontSize: "16px", fontWeight: "600", fontFamily: t.font,
                  cursor: "pointer",
                }}
              >
                Reject
              </button>
              <button
                onClick={() => console.log("Accepted")}
                style={{
                  flex: 1, height: "60px",
                  background: t.color.accent, color: t.color.textOn,
                  border: "none", borderRadius: t.radius.lg,
                  fontSize: "17px", fontWeight: "700", fontFamily: t.font,
                  cursor: "pointer",
                  boxShadow: `0 4px 14px ${t.color.accent}30`,
                  letterSpacing: "-0.01em",
                }}
              >
                Accept Order
              </button>
            </div>
          ) : (
            <button
              onClick={() => setRejecting(false)}
              style={{
                width: "100%", height: "60px",
                background: t.color.bg, color: t.color.text,
                border: `1.5px solid ${t.color.border}`,
                borderRadius: t.radius.lg,
                fontSize: "16px", fontWeight: "600", fontFamily: t.font,
                cursor: "pointer",
              }}
            >
              Go back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
