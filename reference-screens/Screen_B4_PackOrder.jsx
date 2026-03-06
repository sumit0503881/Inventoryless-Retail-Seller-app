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
  const urgent = time < 600;
  const pct = time / (minutes * 60 + seconds) * 100;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px" }}>
        <span style={{ fontSize: "13px", fontWeight: "500", color: t.color.textSec }}>Pack before</span>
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
          background: urgent ? t.color.negative : t.color.positive,
          borderRadius: t.radius.pill, transition: "width 1s linear",
        }} />
      </div>
    </div>
  );
}

export default function PackOrder() {
  const [v, setV] = useState(false);
  const [checks, setChecks] = useState({ serial: false, packed: false, invoice: false });
  const [delivery, setDelivery] = useState("");
  const [imei, setImei] = useState("");

  useEffect(() => { setTimeout(() => setV(true), 60); }, []);

  const f = (d = 0) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : "translateY(10px)",
    transition: `all 0.5s ${t.motion} ${d}s`,
  });

  const allChecked = checks.serial && checks.packed && checks.invoice;
  const canDispatch = allChecked && delivery && imei.length >= 15;

  function Checkbox({ checked, onChange, label, helper }) {
    return (
      <div
        onClick={() => onChange(!checked)}
        style={{
          display: "flex", gap: "14px", alignItems: "flex-start",
          padding: "16px 0", cursor: "pointer",
        }}
      >
        <div style={{
          width: "24px", height: "24px", borderRadius: "7px", flexShrink: 0,
          border: checked ? "none" : `2px solid ${t.color.border}`,
          background: checked ? t.color.accent : t.color.card,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.15s ease", marginTop: "1px",
        }}>
          {checked && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          )}
        </div>
        <div>
          <div style={{ fontSize: "15px", fontWeight: "500", color: t.color.text, lineHeight: 1.3 }}>
            {label}
          </div>
          {helper && (
            <div style={{ fontSize: "13px", color: t.color.textTer, marginTop: "2px", lineHeight: 1.4 }}>
              {helper}
            </div>
          )}
        </div>
      </div>
    );
  }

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
          <span style={{ fontSize: "15px", fontWeight: "600", color: t.color.text }}>Pack Order</span>
          <div style={{ width: "40px" }} />
        </div>

        {/* ── CONTENT ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 24px" }}>

          {/* Timer */}
          <div style={{ ...f(0.05), marginBottom: "24px" }}>
            <Timer minutes={25} seconds={0} />
          </div>

          {/* Status + ID */}
          <div style={{
            ...f(0.08),
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: "20px",
          }}>
            <span style={{
              padding: "5px 12px", borderRadius: t.radius.pill,
              background: t.color.positiveBg, color: t.color.positive,
              fontSize: "11px", fontWeight: "700", letterSpacing: "0.04em", textTransform: "uppercase",
            }}>
              Accepted
            </span>
            <span style={{ fontSize: "13px", color: t.color.textTer, fontWeight: "500" }}>
              ORD-4821
            </span>
          </div>

          {/* Product summary */}
          <div style={{
            ...f(0.12),
            padding: "18px 20px", border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg, marginBottom: "16px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: t.radius.md,
                background: t.color.accentSoft, color: t.color.accentText,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", fontWeight: "700", flexShrink: 0,
              }}>S</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "16px", fontWeight: "600", color: t.color.text }}>
                  Samsung Galaxy S24 Ultra
                </div>
                <div style={{ fontSize: "13px", color: t.color.textTer, marginTop: "2px" }}>
                  256GB · Titanium Black · Qty: 1
                </div>
              </div>
              <div style={{ fontSize: "17px", fontWeight: "700", color: t.color.text }}>
                ₹1,29,999
              </div>
            </div>
          </div>

          {/* Delivery address */}
          <div style={{
            ...f(0.16),
            padding: "18px 20px", border: `1px solid ${t.color.border}`,
            borderRadius: t.radius.lg, marginBottom: "16px",
          }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px",
            }}>
              Deliver to
            </div>
            <div style={{ fontSize: "15px", fontWeight: "500", color: t.color.text, lineHeight: 1.45 }}>
              Flat 402, Tower B, The Palm Springs
            </div>
            <div style={{ fontSize: "14px", color: t.color.textSec, marginTop: "2px", lineHeight: 1.4 }}>
              Sector 45, Gurgaon, Haryana 122003
            </div>
            <div style={{
              display: "inline-flex", marginTop: "10px",
              padding: "4px 10px", borderRadius: t.radius.pill,
              background: t.color.bgAlt, fontSize: "12px", fontWeight: "600", color: t.color.textSec,
            }}>
              2.3 km away
            </div>
          </div>

          {/* ── PACKING CHECKLIST ── */}
          <div style={f(0.22)}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em",
              marginBottom: "4px", marginTop: "8px",
            }}>
              Packing checklist
            </div>

            <div style={{
              borderBottom: `1px solid ${t.color.border}`,
            }}>
              <Checkbox
                checked={checks.serial}
                onChange={v => setChecks(p => ({ ...p, serial: v }))}
                label="Serial number verified"
                helper="Match the IMEI/serial with the product box"
              />
            </div>
            <div style={{
              borderBottom: `1px solid ${t.color.border}`,
            }}>
              <Checkbox
                checked={checks.packed}
                onChange={v => setChecks(p => ({ ...p, packed: v }))}
                label="Product packed securely"
                helper="Sealed box with all accessories and warranty card"
              />
            </div>
            <div>
              <Checkbox
                checked={checks.invoice}
                onChange={v => setChecks(p => ({ ...p, invoice: v }))}
                label="Invoice printed or attached"
                helper="GST invoice must be included in the package"
              />
            </div>
          </div>

          {/* ── IMEI ENTRY ── */}
          <div style={{ ...f(0.28), marginTop: "24px" }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "14px",
            }}>
              Product verification
            </div>

            <div style={{ marginBottom: "7px" }}>
              <label style={{ fontSize: "14px", fontWeight: "500", color: t.color.textSec }}>
                IMEI / Serial number
              </label>
            </div>
            <div style={{
              display: "flex", alignItems: "center",
              height: "54px", padding: "0 18px",
              background: t.color.card,
              border: `1.5px solid ${t.color.border}`,
              borderRadius: t.radius.md,
            }}>
              <input
                value={imei}
                onChange={e => setImei(e.target.value.replace(/[^0-9]/g, "").slice(0, 15))}
                placeholder="Enter 15-digit IMEI"
                style={{
                  flex: 1, border: "none", outline: "none", background: "transparent",
                  fontSize: "16px", fontWeight: "500", color: t.color.text,
                  fontFamily: t.font, width: "100%",
                  letterSpacing: "0.05em",
                }}
              />
            </div>
            <p style={{ marginTop: "6px", fontSize: "13px", color: t.color.textTer }}>
              This will be shared with the buyer for warranty registration
            </p>
          </div>

          {/* ── DELIVERY METHOD ── */}
          <div style={{ ...f(0.34), marginTop: "24px" }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: t.color.textTer,
              textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "14px",
            }}>
              Delivery method
            </div>

            {[
              {
                id: "self",
                title: "Self-deliver",
                desc: "You deliver to the buyer directly",
                detail: "Higher margin, no logistics fee",
              },
              {
                id: "partner",
                title: "Logistics partner",
                desc: "A delivery agent picks up from your store",
                detail: "₹150 will be deducted from your earnings",
              },
            ].map((opt) => {
              const selected = delivery === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => setDelivery(opt.id)}
                  style={{
                    padding: "16px 18px",
                    border: `1.5px solid ${selected ? t.color.accent : t.color.border}`,
                    background: selected ? t.color.accentSoft : t.color.card,
                    borderRadius: t.radius.lg,
                    cursor: "pointer",
                    marginBottom: "10px",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: "600", color: t.color.text }}>
                        {opt.title}
                      </div>
                      <div style={{ fontSize: "13px", color: t.color.textTer, marginTop: "2px" }}>
                        {opt.desc}
                      </div>
                    </div>
                    <div style={{
                      width: "22px", height: "22px", borderRadius: "50%",
                      border: `2px solid ${selected ? t.color.accent : t.color.border}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 0.15s ease",
                    }}>
                      {selected && (
                        <div style={{
                          width: "12px", height: "12px", borderRadius: "50%",
                          background: t.color.accent,
                        }} />
                      )}
                    </div>
                  </div>
                  {selected && (
                    <div style={{
                      marginTop: "10px", paddingTop: "10px",
                      borderTop: `1px solid ${t.color.border}`,
                      fontSize: "13px", color: t.color.accentText, fontWeight: "500",
                    }}>
                      {opt.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Info */}
          {delivery === "self" && (
            <div style={{
              ...f(0.38),
              padding: "14px 18px",
              background: t.color.positiveBg,
              borderLeft: `3px solid ${t.color.positive}`,
              borderRadius: `0 ${t.radius.sm} ${t.radius.sm} 0`,
              fontSize: "13px", fontWeight: "500", color: t.color.positive,
              lineHeight: 1.5, marginBottom: "16px",
            }}>
              Self-delivery saves ₹150. You must deliver within the 4-hour window to maintain your rating.
            </div>
          )}

          <div style={{ height: "24px" }} />
        </div>

        {/* ── STICKY CTA ── */}
        <div style={{
          padding: "16px 24px 36px",
          background: t.color.bg, borderTop: `1px solid ${t.color.border}`,
        }}>
          <button
            onClick={() => console.log("Dispatched")}
            disabled={!canDispatch}
            style={{
              width: "100%", height: "60px",
              background: canDispatch ? t.color.accent : t.color.bgAlt,
              color: canDispatch ? t.color.textOn : t.color.textTer,
              border: "none", borderRadius: t.radius.lg,
              fontSize: "17px", fontWeight: "700", fontFamily: t.font,
              cursor: canDispatch ? "pointer" : "not-allowed",
              boxShadow: canDispatch ? `0 4px 14px ${t.color.accent}30` : "none",
              letterSpacing: "-0.01em",
              transition: "all 0.15s ease",
            }}
          >
            {delivery === "self" ? "Mark as Out for Delivery" : "Ready for Pickup"}
          </button>
          {!canDispatch && (
            <p style={{
              textAlign: "center", marginTop: "10px",
              fontSize: "13px", color: t.color.textTer,
            }}>
              Complete checklist, enter IMEI, and choose delivery method
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
