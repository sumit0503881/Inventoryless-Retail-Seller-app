/* ═══════════════════════════════════════════════════════════════
   ONDC SELLER APP — DESIGN TOKENS
   ═══════════════════════════════════════════════════════════════
   RULES:
   1. Import this file in EVERY screen and component
   2. Do NOT add new colors, fonts, or radii
   3. Do NOT modify these values
   4. If a screen needs a color not listed here, you're doing it wrong
   ═══════════════════════════════════════════════════════════════ */

export const tokens = {
  color: {
    // Backgrounds
    bg:           "#FFFFFF",     // Page background — always white
    bgAlt:        "#F7F7F5",     // Secondary bg — progress bars, stat cards, earnings
    card:         "#FFFFFF",     // Card background

    // Accent — ONE color only
    accent:       "#4B6BFB",     // Primary buttons, active states, slider
    accentSoft:   "#F0F2FF",     // Focused inputs, info cards, selected radio bg
    accentText:   "#3B54C4",     // Info text, links

    // Neutrals — warm tones
    text:         "#1A1A1A",     // Headings, primary text, prices
    textSec:      "#555555",     // Body text, labels
    textTer:      "#999999",     // Helper text, placeholders, timestamps
    textOn:       "#FFFFFF",     // Text on accent/dark backgrounds

    // Borders
    border:       "#EBEBEB",     // All borders, dividers

    // Status — use SPARINGLY, only for actual status
    positive:     "#1A8D4F",     // Verified, success, earnings
    positiveBg:   "#F0FAF4",     // Success card bg, store-online bar
    negative:     "#C23B3B",     // Errors, urgent timer, deductions
    negativeBg:   "#FEF2F2",     // Error bg, store-offline bar
    caution:      "#A06B1B",     // Bid request badge, warnings
    cautionBg:    "#FDF8EF",     // Warning card bg
  },

  font: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",

  radius: {
    sm:   "10px",    // Info box corners
    md:   "14px",    // Inputs, small buttons, nav icons
    lg:   "18px",    // Cards, main buttons, order cards
    xl:   "24px",    // Slider track, bottom sheet
    pill: "9999px",  // Badges, pills, toggle
  },

  motion: "cubic-bezier(0.22, 1, 0.36, 1)",
};

/* ═══════════════════════════════════════════════════════════════
   TYPOGRAPHY SCALE (for reference — use inline, not classes)
   ═══════════════════════════════════════════════════════════════
   Hero:          36px / 900 / -0.035em / 1.1
   Page title:    28px / 800 / -0.03em  / 1.15
   Store name:    22px / 800 / -0.025em / 1.25
   Section head:  17px / 600
   Body:          16px / 500 / 1.55
   Label:         14px / 500
   Small/Helper:  13px / 400-500 / 1.4
   Caption:       11px / 700 / 0.08em / uppercase
   Price large:   20-22px / 700-800 / -0.02em
   Timer:         22px / 700 / mono / tabular-nums
   Button:        17px / 700
   ═══════════════════════════════════════════════════════════════ */
