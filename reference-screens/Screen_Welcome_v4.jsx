import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════
   DESIGN TOKENS — E-commerce grade. Clean. Professional.
   ═══════════════════════════════════════════════════════════════ */
const t = {
  color: {
    bg:           "#FFFFFF",
    bgAlt:        "#F7F7F5",
    card:         "#FFFFFF",
    accent:       "#4B6BFB",
    accentSoft:   "#F0F2FF",
    accentText:   "#3B54C4",
    text:         "#1A1A1A",
    textSec:      "#555555",
    textTer:      "#999999",
    textOn:       "#FFFFFF",
    border:       "#EBEBEB",
    positive:     "#1A8D4F",
    positiveBg:   "#F0FAF4",
  },
  font: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  radius: { sm: "10px", md: "14px", lg: "18px", xl: "24px", pill: "9999px" },
  shadow: { card: "0 1px 3px rgba(0,0,0,0.06)", lifted: "0 4px 16px rgba(0,0,0,0.08)" },
  motion: "cubic-bezier(0.22, 1, 0.36, 1)",
};

/* ═══════════════════════════════════════════════════════════════
   SLIDE CTA
   ═══════════════════════════════════════════════════════════════ */
function SlideCTA({ onComplete }) {
  const ref = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  const [w, setW] = useState(0);
  const thumb = 56; const pad = 4;
  const max = w - thumb - pad * 2;
  const sx = useRef(0);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(e => setW(e[0].contentRect.width));
    setW(ref.current.offsetWidth);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const gx = e => e.touches ? e.touches[0].clientX : e.clientX;
  const start = useCallback(e => { if (done) return; setDragging(true); sx.current = gx(e) - x; e.preventDefault(); }, [done, x]);
  const move = useCallback(e => { if (!dragging || done) return; setX(Math.max(0, Math.min(gx(e) - sx.current, max))); }, [dragging, done, max]);
  const end = useCallback(() => {
    if (!dragging || done) return; setDragging(false);
    if (x > max * 0.8) { setX(max); setDone(true); setTimeout(() => onComplete?.(), 400); }
    else setX(0);
  }, [dragging, done, x, max, onComplete]);

  useEffect(() => {
    if (!dragging) return;
    const o = { passive: false };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
    window.addEventListener("touchmove", move, o); window.addEventListener("touchend", end);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", end); window.removeEventListener("touchmove", move); window.removeEventListener("touchend", end); };
  }, [dragging, move, end]);

  const p = max > 0 ? x / max : 0;

  return (
    <div ref={ref} style={{
      position: "relative", width: "100%", height: `${thumb + pad * 2}px`,
      borderRadius: t.radius.xl, overflow: "hidden",
      background: done ? t.color.accent : t.color.accentSoft,
      userSelect: "none", touchAction: "none",
      transition: done ? "background 0.3s" : "none",
    }}>
      {!dragging && !done && <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(90deg, transparent, rgba(75,107,251,0.06) 50%, transparent)",
        animation: "shimmer 2.5s ease infinite", pointerEvents: "none",
      }} />}

      <div style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center",
        justifyContent: "center", pointerEvents: "none",
        fontSize: "15px", fontWeight: "600", fontFamily: t.font,
        color: done ? t.color.textOn : t.color.accentText,
        opacity: done ? 1 : Math.max(0, 1 - p * 2.5),
        transition: done ? "all 0.3s" : "none",
      }}>
        {done ? "Let's go" : "Slide to get started"}
      </div>

      {!done && <div style={{
        position: "absolute", top: 0, left: 0, bottom: 0,
        width: `${x + thumb + pad * 2}px`,
        background: `linear-gradient(90deg, ${t.color.accent}08, ${t.color.accent}18)`,
        borderRadius: t.radius.xl,
        transition: dragging ? "none" : `width 0.35s ${t.motion}`,
        pointerEvents: "none",
      }} />}

      {!done && <div onMouseDown={start} onTouchStart={start} style={{
        position: "absolute", top: `${pad}px`, left: `${pad + x}px`,
        width: `${thumb}px`, height: `${thumb}px`,
        borderRadius: t.radius.lg, background: t.color.accent,
        boxShadow: dragging ? `0 4px 14px ${t.color.accent}50` : `0 2px 8px ${t.color.accent}35`,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: dragging ? "none" : `left 0.35s ${t.motion}`,
        cursor: dragging ? "grabbing" : "grab", zIndex: 2,
        transform: dragging ? "scale(1.03)" : "scale(1)",
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
        </svg>
      </div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   WELCOME SCREEN
   ═══════════════════════════════════════════════════════════════ */
export default function WelcomeScreen() {
  const [v, setV] = useState(false);
  useEffect(() => { setTimeout(() => setV(true), 60); }, []);
  const f = (d = 0) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : "translateY(12px)",
    transition: `all 0.55s ${t.motion} ${d}s`,
  });

  return (
    <div style={{
      minHeight: "100vh", background: t.color.bg,
      fontFamily: t.font, display: "flex", justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        .link:hover { text-decoration: underline; }
      `}</style>

      <div style={{
        width: "100%", maxWidth: "430px", minHeight: "100vh",
        background: t.color.bg, display: "flex", flexDirection: "column",
      }}>

        {/* ── NAV BAR ── */}
        <div style={{
          ...f(0), padding: "52px 24px 16px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "9px",
              background: t.color.accent,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "14px", fontWeight: "800", color: t.color.textOn,
            }}>O</div>
            <span style={{ fontSize: "16px", fontWeight: "700", color: t.color.text, letterSpacing: "-0.02em" }}>
              ONDC Seller
            </span>
          </div>
          <span className="link" style={{
            fontSize: "14px", fontWeight: "600", color: t.color.accentText, cursor: "pointer",
          }}>
            Sign in
          </span>
        </div>

        {/* ── HERO ── */}
        <div style={{ ...f(0.06), padding: "16px 24px 0" }}>
          <h1 style={{
            fontSize: "36px", fontWeight: "900", color: t.color.text,
            lineHeight: 1.1, letterSpacing: "-0.035em",
          }}>
            Start selling<br />electronics on<br />
            <span style={{ color: t.color.accent }}>ONDC</span>
          </h1>
          <p style={{
            fontSize: "16px", color: t.color.textSec, lineHeight: 1.55,
            marginTop: "14px",
          }}>
            Buyers in your neighbourhood are searching for electronics. Connect with them instantly — no inventory required.
          </p>
        </div>

        {/* ── NUMBERS ── */}
        <div style={{
          ...f(0.14), padding: "28px 24px 0",
          display: "flex", gap: "0",
        }}>
          {[
            { n: "10K+", l: "Active sellers" },
            { n: "₹2Cr+", l: "Daily orders" },
            { n: "4 hrs", l: "Avg delivery" },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1,
              padding: "18px 0",
              textAlign: "center",
              borderRight: i < 2 ? `1px solid ${t.color.border}` : "none",
            }}>
              <div style={{ fontSize: "22px", fontWeight: "800", color: t.color.text, letterSpacing: "-0.02em" }}>
                {s.n}
              </div>
              <div style={{ fontSize: "12px", color: t.color.textTer, marginTop: "4px", fontWeight: "500" }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>

        {/* ── DIVIDER ── */}
        <div style={{ height: "1px", background: t.color.border, margin: "0 24px" }} />

        {/* ── HOW IT WORKS ── */}
        <div style={{ ...f(0.22), padding: "24px 24px 0" }}>
          <div style={{
            fontSize: "11px", fontWeight: "700", color: t.color.textTer,
            textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "18px",
          }}>
            How it works
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              { step: "01", title: "Register your store", desc: "GST, bank account, and store address" },
              { step: "02", title: "Add your products", desc: "Upload catalogue via Excel, bill photo, or manual entry" },
              { step: "03", title: "Receive orders", desc: "Buyers across ONDC apps find and order from your store" },
              { step: "04", title: "Deliver and earn", desc: "Self-deliver or use logistics partners. Get paid in 24hrs" },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: "16px", alignItems: "flex-start",
                padding: "14px 0",
                borderBottom: i < 3 ? `1px solid ${t.color.border}` : "none",
                opacity: v ? 1 : 0,
                transform: v ? "translateX(0)" : "translateX(-8px)",
                transition: `all 0.45s ${t.motion} ${0.28 + i * 0.06}s`,
              }}>
                <span style={{
                  fontSize: "13px", fontWeight: "700", color: t.color.textTer,
                  fontVariantNumeric: "tabular-nums",
                  minWidth: "24px", flexShrink: 0,
                  marginTop: "2px",
                }}>
                  {item.step}
                </span>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: t.color.text }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "13px", color: t.color.textTer, marginTop: "2px", lineHeight: 1.4 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SPACER ── */}
        <div style={{ flex: "1 1 auto", minHeight: "24px" }} />

        {/* ── WHAT YOU NEED ── */}
        <div style={{
          ...f(0.45),
          margin: "0 24px",
          padding: "16px 20px",
          background: t.color.bgAlt,
          borderRadius: t.radius.lg,
          marginBottom: "20px",
        }}>
          <div style={{ fontSize: "13px", fontWeight: "600", color: t.color.textSec, marginBottom: "10px" }}>
            To get started, keep these ready
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {["GST number", "Bank account", "Store address", "Product list"].map((item, i) => (
              <span key={i} style={{
                padding: "6px 14px",
                background: t.color.card,
                border: `1px solid ${t.color.border}`,
                borderRadius: t.radius.pill,
                fontSize: "13px", fontWeight: "500", color: t.color.text,
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div style={{
          ...f(0.55),
          padding: "0 24px 20px",
        }}>
          <SlideCTA onComplete={() => console.log("Navigate to onboarding")} />
        </div>

        {/* ── FOOTER ── */}
        <div style={{
          ...f(0.6),
          padding: "0 24px 36px",
          textAlign: "center",
          fontSize: "12px", color: t.color.textTer,
        }}>
          By continuing, you agree to ONDC's <span className="link" style={{ color: t.color.textSec, cursor: "pointer" }}>Terms of Service</span> and <span className="link" style={{ color: t.color.textSec, cursor: "pointer" }}>Privacy Policy</span>
        </div>
      </div>
    </div>
  );
}
