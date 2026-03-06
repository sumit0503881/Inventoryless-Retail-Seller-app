# ONDC Inventoryless Retail Seller App

A React Native (Expo) seller application for the **Open Network for Digital Commerce (ONDC)** protocol, designed for inventory-less electronics store owners in India. Sellers receive buyer requests, place competitive bids, and fulfill orders — all without maintaining physical inventory.

## Tech Stack

- **React Native** 0.81.5 + **Expo** 54 (Managed workflow)
- **TypeScript**
- **expo-router** v6 (file-based routing)
- **React Native Reanimated** for animations
- **Expo Notifications** for push notifications

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- **ngrok** v3 (for tunnel mode — see [Tunnel Setup](#tunnel-setup))

## Quick Start

```bash
# Clone the repo
git clone https://github.com/sumit0503881/Inventoryless-Retail-Seller-app.git
cd Inventoryless-Retail-Seller-app

# Install dependencies (postinstall will apply ngrok patches automatically)
npm install --legacy-peer-deps

# Start with LAN (devices must be on same network)
npm start

# Start with tunnel (accessible from any network)
npm run tunnel
```

Scan the QR code with Expo Go to open the app on your phone.

## Tunnel Setup

The bundled `@expo/ngrok` ships with ngrok v2 which no longer connects due to expired TLS certificates. This repo includes automatic fixes via `patch-package` and a post-install script:

1. **`patches/@expo+ngrok+4.1.3.patch`** — patches the ngrok client for v3 API compatibility
2. **`scripts/setup-ngrok.js`** — replaces the bundled v2 binary with a v3 binary from your system

If the post-install script can't find ngrok v3 automatically, install it:

```bash
# Install ngrok v3 globally
npx ngrok version

# Then re-run the setup
node scripts/setup-ngrok.js
```

After setup, `npm run tunnel` will start the app with an ngrok tunnel URL accessible from anywhere.

## Project Structure

```
├── app/
│   ├── (onboarding)/          # Onboarding flow (9 screens)
│   │   ├── welcome.tsx
│   │   ├── phone-verification.tsx
│   │   ├── category-selection.tsx
│   │   ├── store-details.tsx
│   │   ├── store-policies.tsx
│   │   ├── catalogue-setup.tsx
│   │   ├── auto-bid-settings.tsx
│   │   ├── whatsapp-linking.tsx
│   │   └── onboarding-complete.tsx
│   ├── (main)/                # Main app (35+ screens)
│   │   ├── dashboard.tsx
│   │   ├── orders-tab.tsx
│   │   ├── order-detail.tsx
│   │   ├── place-bid.tsx
│   │   ├── pack-order.tsx
│   │   ├── delivery-tracking.tsx
│   │   ├── catalogue.tsx
│   │   ├── analytics.tsx
│   │   └── ...
│   ├── _layout.tsx            # Root layout
│   └── index.tsx              # Entry point
├── src/
│   ├── components/            # 21 reusable components
│   ├── hooks/                 # Custom hooks (countdown, fade-in, bottom-sheet)
│   ├── utils/                 # Notifications, haptics, sounds
│   └── tokens.ts              # Design tokens
├── design-system/             # Design system reference
│   ├── tokens.js              # Color, spacing, typography tokens
│   └── ComponentLibraryV2.jsx # Component reference implementations
├── reference-screens/         # Reference screen implementations (JSX)
├── patches/                   # patch-package patches for ngrok v3
├── scripts/                   # Setup scripts
└── assets/                    # App icons, splash, sounds
```

## App Features

### Onboarding
- Phone/OTP verification
- Electronics category selection
- Store details & policies setup
- Catalogue setup (Bill OCR / Excel upload)
- Auto-bid configuration
- WhatsApp business linking

### Order Management
- Real-time order notifications with sound/haptic alerts
- Competitive bidding system (place bid, outbid alerts, rebid)
- Order lifecycle: Bid → Accept → Pack → Ship → Deliver
- Stock check & price confirmation
- Pickup OTP verification
- Delivery tracking with logistics integration

### Catalogue
- Product listing with search & filters
- Add products via Bill OCR or Excel upload
- Stock management (in-stock/out-of-stock toggle)
- Offer/discount management

### Other
- Seller score & performance analytics
- Cancellation handling (buyer & seller side)
- Returns processing
- Grievance & dispute resolution
- Help centre
- WhatsApp notification settings

## Design System

- **Background**: White (#FFFFFF)
- **Accent**: Blue (#4B6BFB)
- **Font**: Inter (Regular 400, Medium 500, SemiBold 600, Bold 700)
- **Max width**: 430px
- **Animations**: Staggered fade-in (50ms delay per element)
- **Platform**: Mobile-first, no web-specific patterns

## ONDC Protocol

This app implements the **BPP (Buyer Platform Provider)** seller-side of the ONDC retail protocol:

- **Search/Discovery**: Respond to buyer search requests with catalogue
- **Select → Init → Confirm**: Quote generation, order initialization, confirmation
- **Fulfillment**: Pack → Ship → Deliver with real-time status updates
- **Cancellation**: Handle buyer/seller cancellations with ONDC reason codes
- **Returns**: Process return requests and refunds
- **Rating**: Receive and respond to buyer ratings

Reference: [ONDC Protocol Specs](https://ondc.org)

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server (LAN mode) |
| `npm run tunnel` | Start with ngrok tunnel |
| `npm run android` | Start for Android |
| `npm run ios` | Start for iOS |
| `npm run web` | Start for web |

## License

Private — ONDC
