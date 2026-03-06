export const tokens = {
  color: {
    // Backgrounds
    bg: "#FFFFFF",
    bgAlt: "#F7F7F5",
    card: "#FFFFFF",

    // Accent — ONE color only
    accent: "#4B6BFB",
    accentSoft: "#EEF1FF",
    accentText: "#3B54C4",

    // Neutrals
    text: "#1A1A1A",
    textSec: "#666666",
    textTer: "#999999",
    textOn: "#FFFFFF",

    // Borders
    border: "#EBEBEB",
    borderLight: "#F2F2F2",

    // Status
    positive: "#1A8D4F",
    positiveSoft: "#EDFAF3",
    negative: "#D03E3E",
    negativeSoft: "#FDF1F1",
    caution: "#B07318",
    cautionSoft: "#FEF6E9",

    // Outbid
    outbid: "#8B5CF6",
    outbidSoft: "#F3F0FF",

    // Offer
    offer: "#E85D04",
    offerSoft: "#FFF3E6",

    // WhatsApp
    whatsapp: "#25D366",
    whatsappDark: "#128C7E",
  },

  font: {
    regular: "Inter_400Regular",
    medium: "Inter_500Medium",
    semiBold: "Inter_600SemiBold",
    bold: "Inter_700Bold",
    extraBold: "Inter_800ExtraBold",
  },

  radius: {
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    pill: 9999,
  },

  motion: {
    bezier: [0.22, 1, 0.36, 1] as const,
    duration: 500,
  },
} as const;
