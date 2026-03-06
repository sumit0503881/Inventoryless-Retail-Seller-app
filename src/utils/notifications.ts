import { useEffect, useRef, useState } from "react";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Platform } from "react-native";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type OrderType = "BUY_NOW" | "BID_REQUEST" | "STOCK_CHECK" | "OUTBID" | "BID_WON" | "BID_LOST" | "REASSIGNED";

export interface OrderNotificationData {
  orderType: OrderType;
  [key: string]: unknown;
}

export interface NotificationCallbacks {
  onBuyNow?: (data: OrderNotificationData) => void;
  onBidRequest?: (data: OrderNotificationData) => void;
  onStockCheck?: (data: OrderNotificationData) => void;
  onOutbid?: (data: OrderNotificationData) => void;
  onBidWon?: (data: OrderNotificationData) => void;
  onBidLost?: (data: OrderNotificationData) => void;
  onReassigned?: (data: OrderNotificationData) => void;
}

// ---------------------------------------------------------------------------
// Channel definitions
// ---------------------------------------------------------------------------

const CHANNELS: Notifications.NotificationChannelInput[] = [
  {
    name: "Buy Now Orders",
    importance: Notifications.AndroidImportance.MAX,
    sound: "buy_now_alert",
    vibrationPattern: [0, 300, 100, 300, 100, 300],
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    enableVibrate: true,
  },
  {
    name: "Bid Requests",
    importance: Notifications.AndroidImportance.HIGH,
    sound: "bid_request_tone",
    vibrationPattern: [0, 200, 100, 200],
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    enableVibrate: true,
  },
  {
    name: "Stock Checks",
    importance: Notifications.AndroidImportance.DEFAULT,
    sound: "stock_check_pop",
    vibrationPattern: [0, 150],
    enableVibrate: true,
  },
  {
    name: "Outbid Alerts",
    importance: Notifications.AndroidImportance.HIGH,
    sound: "outbid_alert",
    vibrationPattern: [0, 100, 50, 100, 50, 100],
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    enableVibrate: true,
  },
  {
    name: "Bid Results",
    importance: Notifications.AndroidImportance.HIGH,
    sound: "bid_result",
    vibrationPattern: [0, 200],
    enableVibrate: true,
  },
];

const CHANNEL_IDS: Record<OrderType, string> = {
  BUY_NOW: "buy_now",
  BID_REQUEST: "bid_request",
  STOCK_CHECK: "stock_check",
  OUTBID: "outbid",
  BID_WON: "bid_won",
  BID_LOST: "bid_lost",
  REASSIGNED: "buy_now",
};

// Configure default notification handling behaviour so incoming notifications
// are shown even when the app is in the foreground.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// ---------------------------------------------------------------------------
// setupNotifications
// ---------------------------------------------------------------------------

/**
 * Registers Android notification channels, requests permissions and returns
 * the Expo push token (or `null` when running in a simulator / permissions
 * are denied).
 */
export async function setupNotifications(): Promise<string | null> {
  // --- Android channels ---------------------------------------------------
  if (Platform.OS === "android") {
    const channelEntries: [string, Notifications.NotificationChannelInput][] = [
      [CHANNEL_IDS.BUY_NOW, CHANNELS[0]],
      [CHANNEL_IDS.BID_REQUEST, CHANNELS[1]],
      [CHANNEL_IDS.STOCK_CHECK, CHANNELS[2]],
      [CHANNEL_IDS.OUTBID, CHANNELS[3]],
      [CHANNEL_IDS.BID_WON, CHANNELS[4]],
      [CHANNEL_IDS.BID_LOST, CHANNELS[4]],
    ];

    for (const [id, config] of channelEntries) {
      await Notifications.setNotificationChannelAsync(id, config);
    }
  }

  // --- Permissions ---------------------------------------------------------
  const { status: existingStatus } =
    await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    return null;
  }

  // --- Push token ----------------------------------------------------------
  if (!Device.isDevice) {
    // Simulators / emulators cannot receive push notifications.
    return null;
  }

  try {
    const tokenData = await Notifications.getExpoPushTokenAsync();
    return tokenData.data;
  } catch {
    // Token retrieval can fail when the project is not configured for push.
    return null;
  }
}

// ---------------------------------------------------------------------------
// useOrderNotificationListener
// ---------------------------------------------------------------------------

/**
 * Registers foreground notification listeners and dispatches parsed order
 * data to the matching callback. Returns the most recent notification data
 * so components can react declaratively.
 */
export function useOrderNotificationListener(
  callbacks?: NotificationCallbacks,
) {
  const [lastNotification, setLastNotification] =
    useState<OrderNotificationData | null>(null);

  // Keep callbacks in a ref so the effect closure always sees the latest
  // versions without having to re-subscribe on every render.
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  useEffect(() => {
    const handleNotificationData = (data: Record<string, unknown>) => {
      const orderType = data?.orderType as OrderType | undefined;
      if (!orderType) return;

      const parsed: OrderNotificationData = { ...data, orderType };
      setLastNotification(parsed);

      switch (orderType) {
        case "BUY_NOW":
          callbacksRef.current?.onBuyNow?.(parsed);
          break;
        case "BID_REQUEST":
          callbacksRef.current?.onBidRequest?.(parsed);
          break;
        case "STOCK_CHECK":
          callbacksRef.current?.onStockCheck?.(parsed);
          break;
        case "OUTBID":
          callbacksRef.current?.onOutbid?.(parsed);
          break;
        case "BID_WON":
          callbacksRef.current?.onBidWon?.(parsed);
          break;
        case "BID_LOST":
          callbacksRef.current?.onBidLost?.(parsed);
          break;
        case "REASSIGNED":
          callbacksRef.current?.onReassigned?.(parsed);
          break;
      }
    };

    // Fires when a notification is received while the app is foregrounded.
    const receivedSubscription =
      Notifications.addNotificationReceivedListener((notification) => {
        const data = notification.request.content.data as Record<
          string,
          unknown
        >;
        handleNotificationData(data);
      });

    // Fires when the user taps / interacts with a notification.
    const responseSubscription =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data as Record<
          string,
          unknown
        >;
        handleNotificationData(data);
      });

    return () => {
      receivedSubscription.remove();
      responseSubscription.remove();
    };
  }, []);

  return { lastNotification };
}

// ---------------------------------------------------------------------------
// scheduleTestNotification
// ---------------------------------------------------------------------------

const TEST_CONTENT: Record<
  OrderType,
  { title: string; body: string }
> = {
  BUY_NOW: {
    title: "New Buy Now Order!",
    body: "A customer placed a direct purchase order.",
  },
  BID_REQUEST: {
    title: "New Bid Request",
    body: "A buyer is requesting a quote for their order.",
  },
  STOCK_CHECK: {
    title: "Stock Check Required",
    body: "Please verify stock availability for a pending enquiry.",
  },
  OUTBID: {
    title: "You've Been Outbid!",
    body: "Another seller placed a lower bid. Rebid now to stay competitive.",
  },
  BID_WON: {
    title: "Bid Won!",
    body: "Congratulations! Your bid was accepted by the buyer.",
  },
  BID_LOST: {
    title: "Bid Lost",
    body: "Your bid was not selected for this order.",
  },
  REASSIGNED: {
    title: "Reassigned Order!",
    body: "A reassigned order needs your immediate attention.",
  },
};

/**
 * Schedules an immediate local notification for the given order type.
 * Useful during development and QA to verify channel routing and sound
 * configuration.
 */
export async function scheduleTestNotification(
  orderType: OrderType,
): Promise<void> {
  const content = TEST_CONTENT[orderType];
  const channelId = CHANNEL_IDS[orderType];

  await Notifications.scheduleNotificationAsync({
    content: {
      title: content.title,
      body: content.body,
      data: { orderType },
      ...(Platform.OS === "android" ? { channelId } : {}),
    },
    trigger: null, // Fire immediately
  });
}
