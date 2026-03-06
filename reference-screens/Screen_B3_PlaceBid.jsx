import { useState, useEffect } from "react";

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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px" }}>
        <span style={{ fontSize: "13px", fontWeight: "500", color: t.color.textSec }}>Time to bid</span>
        <span style={{
          fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
          fontSize: "22px", fontWeight: "700",
          color: urgent ? t.color.negative : t.color.text,
          fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em",
        }}>
          {m}:{s.toString().padStart(2, "0")}
        </span>
      </div>
      <div style={{ height: "4px", borderRadius: t.radius.pill, background: t.color.bgAlt, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: urgent ? t.color.negative : t.color.caution,
          borderRadius: t.radius.pill, transition: "width 1s linear",
        }} />
      </div>
    </div>
  );
}

export default function PlaceBid() {
  const [v, setV] = useState(false);
  const [price, setPrice] = useState("");
  const [focused, setFocused] = useState(false);

  useEffect(() => { setTimeout(() => setV(true), 60); }, []);

  const f = (d = 0) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : "translateY(10px)",
    transition: `all 0.5s ${t.motion} ${d}s`,
  });

  const numPrice = parseInt(price.replace(/,/g, "")) || 0;
  const bestBid = 151999;
  const isCompetitive = numPrice > 0 && numPrice <= bestBid;
  const platformFee = Math.round(numPrice * 0.02);
  const earnings = numPrice - platformFee - 150;

  const formatINR = (n) => {
    if (!n || n <= 0) return "₹0";
    return "₹" + n.toLocaleString("en-IN");
  };

  return (
    <div style={{
      minHeight: "100vh", background: t.color.bg,
      fontFamily: t.font, display: "flex", justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
        input::placeholder { color: ${t.color.textTer}; }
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
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.color.text} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
            </svg>
          </div>
          <span style={{ fontSize: "15px", fontWeight: "600", color: t.color.text }}>Place Bid</span>
          <div style={{ width: "40px" }} />
        </div>

        {/* ── CONTENT ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 24px" }}>

          {/* Timer */}
          <div style={{ ...f(0.05), marginBottom: "24px" }}>
            <Timer minutes={5} seconds={20} />
          </div>

          {/* Badge + ID */}
          <div style={{
            ...f(0.08),
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: "20px",
          }}>
            <span style={{
              padding: "5px 12px", borderRadius: t.radius.pill,
              background: t.color.cautionBg, color: t.color.caution,
              fontSize: "11px", fontWeight: "700", letterSpacing: "0.04em", textTransform: "uppercase",
            }}>
              Bid Request
            </span>
            <span style={{ fontSize: "13px", color: t.color.textTer, fontWeight: "500" }}>
              ORD-4822
            </span>
          </div>

          {/* Product card */}
          <div style={{
            ...f(0.12),
            padding: "20px", border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg, marginBottom: "16px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{
                width: "56px", height: "56px", borderRadius: t.radius.md,
                background: t.color.bgAlt, color: t.color.textSec,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", fontWeight: "700", flexShrink: 0,
              }}>A</div>
              <div>
                <div style={{ fontSize: "17px", fontWeight: "600", color: t.color.text, lineHeight: 1.3 }}>
                  iPhone 15 Pro Max
                </div>
                <div style={{ fontSize: "13px", color: t.color.textTer, marginTop: "3px" }}>
                  256GB · Natural Titanium
                </div>
              </div>
            </div>
          </div>

          {/* Bid landscape */}
          <div style={{
            ...f(0.16),
            padding: "18px 20px", border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg, marginBottom: "16px",
          }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "14px",
            }}>
              Current bids
            </div>
            <div style={{ display: "flex", gap: "0" }}>
              {[
                { label: "Buyer's ask", value: "₹1,48,000" },
                { label: "Best bid", value: "₹1,51,999" },
                { label: "Sellers", value: "4" },
              ].map((s, i) => (
                <div key={i} style={{
                  flex: 1, textAlign: "center",
                  borderRight: i < 2 ? `1px solid ${t.color.border}` : "none",
                  padding: "4px 0",
                }}>
                  <div style={{ fontSize: "12px", color: t.color.textTer, marginBottom: "3px" }}>{s.label}</div>
                  <div style={{ fontSize: "15px", fontWeight: "700", color: t.color.text }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── YOUR PRICE ── */}
          <div style={{
            ...f(0.22),
            marginBottom: "16px",
          }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "14px",
              marginTop: "8px",
            }}>
              Your bid
            </div>

            <div style={{
              display: "flex", alignItems: "center",
              height: "64px", padding: "0 20px",
              background: focused ? t.color.accentSoft : t.color.card,
              border: `2px solid ${focused ? t.color.accent : t.color.border}`,
              borderRadius: t.radius.lg,
              transition: "all 0.15s ease",
            }}>
              <span style={{
                fontSize: "22px", fontWeight: "700", color: t.color.textTer,
                marginRight: "4px",
              }}>₹</span>
              <input
                value={price}
                onChange={e => setPrice(e.target.value.replace(/[^0-9,]/g, ""))}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Enter your price"
                style={{
                  flex: 1, border: "none", outline: "none", background: "transparent",
                  fontSize: "22px", fontWeight: "700", color: t.color.text,
                  fontFamily: t.font, width: "100%", letterSpacing: "-0.02em",
                }}
              />
            </div>

            {/* Price feedback */}
            {numPrice > 0 && (
              <div style={{
                marginTop: "10px", fontSize: "13px", fontWeight: "500",
                color: isCompetitive ? t.color.positive : t.color.caution,
              }}>
                {isCompetitive
                  ? "Your price is competitive — you'll likely win this bid"
                  : "Your price is higher than the current best bid"
                }
              </div>
            )}
          </div>

          {/* Live earnings preview */}
          {numPrice > 0 && (
            <div style={{
              ...f(0.26),
              padding: "18px 20px", background: t.color.bgAlt,
              borderRadius: t.radius.lg, marginBottom: "16px",
            }}>
              <div style={{
                fontSize: "11px", fontWeight: "700", color: t.color.textTer,
                textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px",
              }}>
                Your earnings
              </div>
              {[
                { label: "Your bid", value: formatINR(numPrice) },
                { label: "Platform fee (2%)", value: `- ${formatINR(platformFee)}`, negative: true },
                { label: "Logistics", value: "- ₹150", negative: true },
              ].map((row, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "7px 0",
                  borderBottom: `1px solid ${t.color.border}`,
                }}>
                  <span style={{ fontSize: "14px", color: t.color.textSec }}>{row.label}</span>
                  <span style={{
                    fontSize: "14px", fontWeight: "500",
                    color: row.negative ? t.color.negative : t.color.text,
                  }}>{row.value}</span>
                </div>
              ))}
              <div style={{
                display: "flex", justifyContent: "space-between",
                padding: "12px 0 4px",
              }}>
                <span style={{ fontSize: "16px", fontWeight: "600", color: t.color.text }}>You receive</span>
                <span style={{ fontSize: "20px", fontWeight: "800", color: t.color.positive, letterSpacing: "-0.02em" }}>
                  {formatINR(earnings > 0 ? earnings : 0)}
                </span>
              </div>
            </div>
          )}

          {/* Info */}
          <div style={{
            ...f(0.3),
            padding: "14px 18px",
            background: t.color.accentSoft,
            borderLeft: `3px solid ${t.color.accent}`,
            borderRadius: `0 ${t.radius.sm} ${t.radius.sm} 0`,
            fontSize: "13px", fontWeight: "500", color: t.color.accentText,
            lineHeight: 1.5, marginBottom: "16px",
          }}>
            The buyer sees the lowest bid, not your name. If you win, the order is confirmed and you must fulfil it.
          </div>

          <div style={{ height: "24px" }} />
        </div>

        {/* ── STICKY CTA ── */}
        <div style={{
          padding: "16px 24px 36px",
          background: t.color.bg, borderTop: `1px solid ${t.color.border}`,
        }}>
          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={() => console.log("skip")} style={{
              flex: "0 0 auto", height: "60px", padding: "0 24px",
              background: t.color.bg, color: t.color.text,
              border: `1.5px solid ${t.color.border}`, borderRadius: t.radius.lg,
              fontSize: "16px", fontWeight: "600", fontFamily: t.font, cursor: "pointer",
            }}>
              Skip
            </button>
            <button
              onClick={() => console.log("Bid placed:", price)}
              disabled={numPrice <= 0}
              style={{
                flex: 1, height: "60px",
                background: numPrice > 0 ? t.color.accent : t.color.bgAlt,
                color: numPrice > 0 ? t.color.textOn : t.color.textTer,
                border: "none", borderRadius: t.radius.lg,
                fontSize: "17px", fontWeight: "700", fontFamily: t.font,
                cursor: numPrice > 0 ? "pointer" : "not-allowed",
                boxShadow: numPrice > 0 ? `0 4px 14px ${t.color.accent}30` : "none",
                letterSpacing: "-0.01em",
                transition: "all 0.15s ease",
              }}
            >
              Place Bid
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
