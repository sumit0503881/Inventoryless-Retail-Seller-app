import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated as RNAnimated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { tokens } from "../../src/tokens";
import { BottomNav } from "../../src/components/BottomNav";
import { useFadeIn } from "../../src/hooks/useFadeIn";
import { IncomingOverlay } from "../../src/components/IncomingOverlay";
import { SwipeCard } from "../../src/components/SwipeCard";
import { BidSheet } from "../../src/components/BidSheet";
import { RejectSheet } from "../../src/components/RejectSheet";
import { StockCheckPriceSheet } from "../../src/components/StockCheckPriceSheet";
import { ReassignedOverlay } from "../../src/components/ReassignedOverlay";
import { playSound, startLoopingSound, stopLoopingSound } from "../../src/utils/sounds";
import { buyNowHaptic, bidHaptic, stockCheckHaptic, successHaptic } from "../../src/utils/haptics";
import { useOrderNotificationListener } from "../../src/utils/notifications";

/* ═══════════════════════════════════════════════════════
   TOGGLE (used in expandable green dot panel)
   ═══════════════════════════════════════════════════════ */
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Pressable onPress={() => onChange(!checked)}>
      <View
        style={[
          toggleStyles.track,
          {
            backgroundColor: checked ? tokens.color.positive : tokens.color.bgAlt,
            borderColor: checked ? tokens.color.positive : tokens.color.border,
          },
        ]}
      >
        <View style={[toggleStyles.thumb, { left: checked ? 22 : 2.5 }]} />
      </View>
    </Pressable>
  );
}

const toggleStyles = StyleSheet.create({
  track: {
    width: 48,
    height: 28,
    borderRadius: tokens.radius.pill,
    borderWidth: 1.5,
    position: "relative",
  },
  thumb: {
    position: "absolute",
    top: 2.5,
    width: 21,
    height: 21,
    borderRadius: 10.5,
    backgroundColor: tokens.color.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2,
  },
});

/* ═══════════════════════════════════════════════════════
   PULSING GREEN DOT
   ═══════════════════════════════════════════════════════ */
function PulsingDot({ online }: { online: boolean }) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (online) {
      opacity.value = withRepeat(
        withSequence(
          withTiming(0.3, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        false,
      );
    } else {
      opacity.value = withTiming(1, { duration: 200 });
    }
  }, [online]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: online ? tokens.color.positive : tokens.color.textTer,
        },
        animStyle,
      ]}
    />
  );
}

/* ═══════════════════════════════════════════════════════
   DRAIN BAR — 4px bar that shrinks left-to-right
   ═══════════════════════════════════════════════════════ */
function DrainBar({ totalSeconds }: { totalSeconds: number }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const i = setInterval(() => setElapsed((p) => p + 1), 1000);
    return () => clearInterval(i);
  }, []);

  const pct = totalSeconds > 0 ? Math.max(0, 1 - elapsed / totalSeconds) : 0;
  const urgent = pct < 0.3;

  return (
    <View style={drainStyles.track}>
      <View
        style={[
          drainStyles.fill,
          {
            width: `${pct * 100}%`,
            backgroundColor: urgent ? tokens.color.negative : tokens.color.caution,
          },
        ]}
      />
    </View>
  );
}

const drainStyles = StyleSheet.create({
  track: {
    height: 4,
    borderTopLeftRadius: tokens.radius.lg,
    borderTopRightRadius: tokens.radius.lg,
    backgroundColor: tokens.color.bgAlt,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 2,
  },
});

/* ═══════════════════════════════════════════════════════
   INLINE TIMER — monospace countdown
   ═══════════════════════════════════════════════════════ */
function useTimer(minutes: number, seconds: number) {
  const [time, setTime] = useState(minutes * 60 + seconds);
  useEffect(() => {
    const i = setInterval(() => setTime((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(i);
  }, []);
  const m = Math.floor(time / 60);
  const s = time % 60;
  const urgent = time < 180;
  return { time, m, s, urgent, formatted: `${m}:${s.toString().padStart(2, "0")}` };
}

/* ═══════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════ */

const INCOMING_BUY_NOW = {
  id: "ORD-4821",
  product: "Samsung Galaxy S24 Ultra",
  variant: "256GB · Titanium Black",
  price: "₹1,29,999",
  payment: "Prepaid",
  distance: "2.3 km",
  earnings: "₹1,27,249",
  timerMin: 2,
  timerSec: 45,
};

const BID_REQUESTS = [
  {
    id: "ORD-4822",
    product: "iPhone 15 Pro Max",
    variant: "256GB · Natural Titanium",
    price: "₹1,51,999",
    bestBid: 151999,
    benchmark: 149000,
    sellers: 4,
    timerMin: 5,
    timerSec: 20,
  },
  {
    id: "ORD-4825",
    product: "OnePlus 12",
    variant: "256GB · Flowy Emerald",
    price: "₹64,999",
    bestBid: 63500,
    benchmark: 62000,
    sellers: 3,
    timerMin: 8,
    timerSec: 0,
  },
  {
    id: "ORD-4826",
    product: "Samsung Galaxy Z Fold 5",
    variant: "256GB · Phantom Black",
    price: "₹1,54,999",
    bestBid: 152000,
    benchmark: 150000,
    sellers: 5,
    timerMin: 4,
    timerSec: 15,
  },
  {
    id: "ORD-4827",
    product: "Google Pixel 8 Pro",
    variant: "128GB · Bay",
    price: "₹83,999",
    bestBid: 82000,
    benchmark: 80000,
    sellers: 2,
    timerMin: 10,
    timerSec: 0,
  },
];

const STOCK_CHECKS = [
  {
    id: "ORD-4823",
    product: "Sony WH-1000XM5",
    variant: "Midnight Blue",
    price: "₹28,999",
    timerMin: 44,
  },
];

const IN_PROGRESS_PACK = [
  { id: "ORD-4815", product: "MacBook Air M3", price: "₹1,14,900", riderEtaMin: 12 },
];

const IN_PROGRESS_WAY = [
  { id: "ORD-4812", product: "AirPods Pro 2", price: "₹24,900", status: "Picked up 5 min ago" },
  { id: "ORD-4810", product: "iPad Air M2", price: "₹64,900", status: "Delivered" },
];

const TODAY_STATS = { revenue: "₹2.8L", orders: 14 };

const REASSIGNED_ORDER = {
  id: "ORD-4830",
  product: "Samsung Galaxy S24 Ultra",
  variant: "256GB · Titanium Black",
  price: "₹1,24,500",
  payment: "Prepaid",
  distance: "3.1 km",
  platformFee: "₹2,490",
  youReceive: "₹1,22,010",
};

const RETURN_REQUEST = {
  product: "Samsung Galaxy Tab S9",
  reason: "Product not as described",
};

/* ═══════════════════════════════════════════════════════
   BID CARD CONTENT — inside SwipeCard
   ═══════════════════════════════════════════════════════ */
function BidCardContent({
  bid,
  index,
  total,
}: {
  bid: (typeof BID_REQUESTS)[0];
  index: number;
  total: number;
}) {
  const { formatted, urgent } = useTimer(bid.timerMin, bid.timerSec);
  const totalSec = bid.timerMin * 60 + bid.timerSec;

  return (
    <View style={styles.bidCard}>
      {/* Drain bar */}
      <DrainBar totalSeconds={totalSec} />

      <View style={styles.bidCardInner}>
        {/* Counter pill + hint */}
        <View style={styles.bidCardTopRow}>
          <View style={styles.counterPill}>
            <Text style={styles.counterText}>{index + 1} of {total}</Text>
          </View>
          <Text style={styles.swipeHintText}>Swipe to act</Text>
        </View>

        {/* Product */}
        <Text style={styles.bidCardProduct}>{bid.product}</Text>
        <Text style={styles.bidCardVariant}>
          {bid.variant} · {bid.sellers} sellers bidding
        </Text>

        {/* Best bid box with timer */}
        <View style={styles.bestBidBox}>
          <View>
            <Text style={styles.bestBidLabel}>Best bid</Text>
            <Text style={styles.bestBidValue}>
              ₹{bid.bestBid?.toLocaleString("en-IN")}
            </Text>
            <Text style={styles.benchmarkText}>
              Benchmark: ₹{bid.benchmark?.toLocaleString("en-IN")}
            </Text>
          </View>
          <Text
            style={[
              styles.timerInBox,
              urgent && { color: tokens.color.negative },
            ]}
          >
            {formatted}
          </Text>
        </View>

        {/* Dot indicators */}
        <View style={styles.dots}>
          {Array.from({ length: total }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === index ? styles.dotActive : styles.dotUnseen,
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════
   STOCK CHECK CARD — blue-tinted with left accent strip
   ═══════════════════════════════════════════════════════ */
function StockCheckCard({
  sc,
  onResponse,
}: {
  sc: (typeof STOCK_CHECKS)[0];
  onResponse: (inStock: boolean) => void;
}) {
  const { formatted } = useTimer(sc.timerMin, 0);

  return (
    <View style={styles.stockCard}>
      <View style={styles.stockCardTopRow}>
        <Text style={styles.stockLabel}>STOCK CHECK</Text>
        <Text style={styles.stockTimer}>{formatted}</Text>
      </View>
      <Text style={styles.stockProduct}>{sc.product}</Text>
      <Text style={styles.stockVariant}>{sc.variant}</Text>
      <View style={styles.stockActions}>
        <Pressable
          style={styles.stockNoBtn}
          onPress={() => onResponse(false)}
        >
          <Text style={styles.stockNoText}>No</Text>
        </Pressable>
        <Pressable
          style={styles.stockYesBtn}
          onPress={() => onResponse(true)}
        >
          <Text style={styles.stockYesText}>Yes, In Stock</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════
   PACK NOW ROW — amber with left caution strip
   ═══════════════════════════════════════════════════════ */
function PackNowRow({
  order,
  onPress,
}: {
  order: (typeof IN_PROGRESS_PACK)[0];
  onPress: () => void;
}) {
  const [etaSec, setEtaSec] = useState(order.riderEtaMin * 60);
  useEffect(() => {
    const i = setInterval(() => setEtaSec((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(i);
  }, []);
  const m = Math.floor(etaSec / 60);
  const s = etaSec % 60;

  return (
    <Pressable onPress={onPress} style={styles.packRow}>
      <View style={styles.packRowBody}>
        <Text style={styles.packProduct} numberOfLines={1}>{order.product}</Text>
        <Text style={styles.packEta}>
          Rider in {m}:{s.toString().padStart(2, "0")} · Pack now
        </Text>
      </View>
      <Pressable style={styles.packButton} onPress={onPress}>
        <Text style={styles.packButtonText}>Pack</Text>
      </Pressable>
    </Pressable>
  );
}

/* ═══════════════════════════════════════════════════════
   DASHBOARD
   ═══════════════════════════════════════════════════════ */
export default function Dashboard() {
  const router = useRouter();
  const [storeOnline, setStoreOnline] = useState(true);
  const [showOverlay, setShowOverlay] = useState(true);
  const [bidSheetOrder, setBidSheetOrder] = useState<(typeof BID_REQUESTS)[0] | null>(null);
  const [currentBidIdx, setCurrentBidIdx] = useState(0);
  const [dismissed, setDismissed] = useState<number[]>([]);
  const [stockDismissed, setStockDismissed] = useState<number[]>([]);
  const [showStatusPanel, setShowStatusPanel] = useState(false);
  const statusPanelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [stockPriceSheet, setStockPriceSheet] = useState<{
    visible: boolean;
    stockItem: (typeof STOCK_CHECKS)[0] | null;
  }>({ visible: false, stockItem: null });
  const [showReassigned, setShowReassigned] = useState(false);
  const [buyerCancelToast, setBuyerCancelToast] = useState("");
  const [showReturnCard, setShowReturnCard] = useState(true);

  const fadeHeader = useFadeIn(0);
  const fadeCards = useFadeIn(0.08);
  const fadeProgress = useFadeIn(0.2);

  // Trigger haptics on mount (simulating notification arrival)
  useEffect(() => {
    if (showOverlay) {
      buyNowHaptic();
      startLoopingSound("buyNow");
    }
    return () => stopLoopingSound();
  }, []);

  // Auto-collapse status panel after 3s
  useEffect(() => {
    if (showStatusPanel) {
      statusPanelTimer.current = setTimeout(() => setShowStatusPanel(false), 3000);
      return () => {
        if (statusPanelTimer.current) clearTimeout(statusPanelTimer.current);
      };
    }
  }, [showStatusPanel]);

  const activeBids = BID_REQUESTS.filter((_, i) => !dismissed.includes(i));
  const activeStocks = STOCK_CHECKS.filter((_, i) => !stockDismissed.includes(i));
  const totalActions = activeBids.length + activeStocks.length;

  const currentBid =
    currentBidIdx < BID_REQUESTS.length && !dismissed.includes(currentBidIdx)
      ? BID_REQUESTS[currentBidIdx]
      : null;

  const advanceBidIdx = (extraDismissed: number[] = []) => {
    const allDismissed = [...dismissed, ...extraDismissed];
    let next = currentBidIdx + 1;
    while (next < BID_REQUESTS.length && allDismissed.includes(next)) next++;
    if (next < BID_REQUESTS.length) setCurrentBidIdx(next);
  };

  const handleAcceptBuyNow = () => {
    stopLoopingSound();
    successHaptic();
    setShowOverlay(false);
    router.push("/(main)/pack-order");
  };

  const handleRejectBuyNow = () => {
    handleRejectBuyNowTap();
  };

  const handleSwipeRight = () => {
    if (currentBid) setBidSheetOrder(currentBid);
  };

  const handleSwipeLeft = () => {
    setDismissed((p) => [...p, currentBidIdx]);
    advanceBidIdx([currentBidIdx]);
  };

  const handleBidSubmit = (_price: string) => {
    successHaptic();
    setBidSheetOrder(null);
    setDismissed((p) => [...p, currentBidIdx]);
    advanceBidIdx([currentBidIdx]);
  };

  const handleStockResponse = (idx: number, inStock: boolean) => {
    if (inStock) {
      // Open price sheet instead of dismissing
      setStockPriceSheet({ visible: true, stockItem: STOCK_CHECKS[idx] });
    } else {
      successHaptic();
      setStockDismissed((p) => [...p, idx]);
    }
  };

  // Notification listener
  useOrderNotificationListener({
    onBuyNow: () => {
      setShowOverlay(true);
      buyNowHaptic();
      startLoopingSound("buyNow");
    },
    onBidRequest: () => {
      bidHaptic();
      playSound("bidRequest");
    },
    onStockCheck: () => {
      stockCheckHaptic();
      playSound("stockCheck");
    },
    onReassigned: () => {
      buyNowHaptic();
      setShowReassigned(true);
    },
  });

  const [showRejectSheet, setShowRejectSheet] = useState(false);

  const handleRejectBuyNowTap = () => {
    stopLoopingSound();
    setShowOverlay(false);
    setShowRejectSheet(true);
  };

  const handleRejectReasonSelected = (_reason: string) => {
    setShowRejectSheet(false);
    // Simulate a reassigned order arriving 2s after rejection
    setTimeout(() => {
      buyNowHaptic();
      setShowReassigned(true);
    }, 2000);
  };

  const handleRejectSheetClose = () => {
    setShowRejectSheet(false);
  };

  const packCount = IN_PROGRESS_PACK.length;
  const wayCount = IN_PROGRESS_WAY.length;
  const requestCount = activeStocks.length + (showReturnCard ? 1 : 0);
  const allCleared =
    activeBids.length === 0 &&
    activeStocks.length === 0 &&
    !showReturnCard &&
    packCount === 0 &&
    wayCount === 0 &&
    !showOverlay;

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {/* ── COMPRESSED HEADER (70px) ── */}
        <RNAnimated.View style={[fadeHeader, styles.header]}>
          <View style={styles.headerRow}>
            {/* Store name + green dot */}
            <Pressable
              onPress={() => setShowStatusPanel((p) => !p)}
              style={styles.storeNameRow}
            >
              <Text style={styles.storeName}>Mobile Galaxy Store</Text>
              <PulsingDot online={storeOnline} />
            </Pressable>

            <View style={styles.headerRight}>
              {/* Stats pill */}
              <View style={styles.statsPill}>
                <Text style={styles.statsPillText}>
                  {TODAY_STATS.revenue} · {TODAY_STATS.orders}
                </Text>
              </View>

              {/* Notification bell */}
              <Pressable
                onPress={() => router.push("/(main)/notifications")}
                style={styles.bellButton}
              >
                <View style={styles.bellBody} />
                <View style={styles.bellBase} />
                <View style={styles.bellBadge}>
                  <Text style={styles.bellBadgeText}>3</Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Expandable status panel */}
          {showStatusPanel && (
            <View style={styles.statusPanel}>
              <View>
                <Text
                  style={[
                    styles.statusTitle,
                    { color: storeOnline ? tokens.color.positive : tokens.color.negative },
                  ]}
                >
                  {storeOnline ? "Store is live" : "Store offline"}
                </Text>
                <Text
                  style={[
                    styles.statusSub,
                    { color: storeOnline ? tokens.color.positive : tokens.color.negative },
                  ]}
                >
                  {storeOnline ? "Buyers can see your products" : "You won't receive new orders"}
                </Text>
              </View>
              <Toggle checked={storeOnline} onChange={setStoreOnline} />
            </View>
          )}

          {/* Score warning bar */}
          <Pressable
            onPress={() => router.push("/(main)/seller-score")}
            style={styles.scoreWarning}
          >
            <Text style={styles.scoreWarningText}>
              Fulfillment rate dropped to 91% — pack orders on time
            </Text>
          </Pressable>
        </RNAnimated.View>

        {/* ── ZONE 1: BIDS ── */}
        {activeBids.length > 0 && currentBid && (
          <RNAnimated.View style={[fadeCards, styles.bidsZone]}>
            <View style={styles.zoneLabelRow}>
              <Text style={styles.bidsZoneLabel}>
                {activeBids.length} bids
              </Text>
              <Text style={styles.bidsZoneHint}>Swipe to browse</Text>
            </View>
            <SwipeCard
              key={currentBidIdx}
              onSwipeRight={handleSwipeRight}
              onSwipeLeft={handleSwipeLeft}
              leftLabel="Skip"
              rightLabel="Bid"
            >
              <BidCardContent
                bid={currentBid}
                index={activeBids.indexOf(currentBid)}
                total={activeBids.length}
              />
            </SwipeCard>
          </RNAnimated.View>
        )}

        {/* ── ZONE 2: REQUESTS ── */}
        {(activeStocks.length > 0 || showReturnCard) && (
          <RNAnimated.View style={[fadeCards, styles.requestsZone]}>
            <Text style={styles.requestsZoneLabel}>
              {requestCount} {requestCount === 1 ? "request" : "requests"}
            </Text>

            {/* Stock Checks */}
            {activeStocks.map((sc, i) => (
              <StockCheckCard
                key={sc.id}
                sc={sc}
                onResponse={(inStock) => handleStockResponse(i, inStock)}
              />
            ))}

            {/* Return request */}
            {showReturnCard && (
              <View style={styles.returnCard}>
                <View style={styles.returnCardTopRow}>
                  <Text style={styles.returnLabel}>RETURN REQUESTED</Text>
                </View>
                <Text style={styles.returnProduct}>{RETURN_REQUEST.product}</Text>
                <Text style={styles.returnReason}>Reason: {RETURN_REQUEST.reason}</Text>
                <View style={styles.returnActions}>
                  <Pressable
                    style={styles.returnDisputeBtn}
                    onPress={() => setShowReturnCard(false)}
                  >
                    <Text style={styles.returnDisputeText}>Dispute</Text>
                  </Pressable>
                  <Pressable
                    style={styles.returnAcceptBtn}
                    onPress={() => {
                      successHaptic();
                      setShowReturnCard(false);
                    }}
                  >
                    <Text style={styles.returnAcceptText}>Accept Return</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </RNAnimated.View>
        )}

        {/* ── ZONE 3: STATUS ── */}
        {(packCount > 0 || wayCount > 0) && (
          <RNAnimated.View style={[fadeProgress, styles.statusZone]}>
            <Text style={styles.statusZoneLabel}>
              {packCount > 0 ? `${packCount} to pack` : ""}
              {packCount > 0 && wayCount > 0 ? " · " : ""}
              {wayCount > 0 ? `${wayCount} on the way` : ""}
            </Text>

            {/* Pack now rows */}
            {IN_PROGRESS_PACK.map((order) => (
              <PackNowRow
                key={order.id}
                order={order}
                onPress={() => router.push("/(main)/pack-order")}
              />
            ))}

            {/* On the way rows */}
            {wayCount > 0 &&
              IN_PROGRESS_WAY.map((order, i) => (
                <Pressable
                  key={order.id}
                  onPress={() => router.push("/(main)/delivery-tracking")}
                  style={[
                    styles.wayRow,
                    i < IN_PROGRESS_WAY.length - 1 && styles.wayRowBorder,
                  ]}
                >
                  <Text style={styles.wayProduct} numberOfLines={1}>
                    {order.product}
                  </Text>
                  <Text style={styles.wayStatus}>{order.status}</Text>
                </Pressable>
              ))}
          </RNAnimated.View>
        )}

        {/* ── EMPTY STATE ── */}
        {allCleared && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptySub}>
              No pending actions right now
            </Text>
            <View style={styles.emptyStats}>
              <Text style={styles.emptyStatsText}>
                Today: {TODAY_STATS.revenue} revenue · {TODAY_STATS.orders} orders
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav />

      {/* ── OVERLAYS ── */}
      <IncomingOverlay
        order={INCOMING_BUY_NOW}
        visible={showOverlay}
        onAccept={handleAcceptBuyNow}
        onReject={handleRejectBuyNow}
      />

      {bidSheetOrder && (
        <BidSheet
          order={bidSheetOrder}
          visible={!!bidSheetOrder}
          onSubmit={handleBidSubmit}
          onClose={() => setBidSheetOrder(null)}
        />
      )}

      <RejectSheet
        visible={showRejectSheet}
        onSelect={handleRejectReasonSelected}
        onClose={handleRejectSheetClose}
      />

      {stockPriceSheet.stockItem && (
        <StockCheckPriceSheet
          visible={stockPriceSheet.visible}
          product={{
            name: stockPriceSheet.stockItem.product,
            variant: stockPriceSheet.stockItem.variant,
          }}
          onConfirm={() => {
            successHaptic();
            const idx = STOCK_CHECKS.indexOf(stockPriceSheet.stockItem!);
            if (idx >= 0) setStockDismissed((p) => [...p, idx]);
            setStockPriceSheet({ visible: false, stockItem: null });
          }}
          onClose={() => setStockPriceSheet({ visible: false, stockItem: null })}
        />
      )}

      <ReassignedOverlay
        order={REASSIGNED_ORDER}
        visible={showReassigned}
        onAccept={() => {
          successHaptic();
          setShowReassigned(false);
          router.push("/(main)/pack-order");
        }}
        onDecline={() => setShowReassigned(false)}
      />

      {/* Buyer cancel toast */}
      {buyerCancelToast !== "" && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{buyerCancelToast}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },

  // Compressed header
  header: { paddingTop: 52, paddingHorizontal: 24, paddingBottom: 8 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 34,
  },
  storeNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  storeName: {
    fontSize: 18,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.36,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  statsPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
  },
  statsPillText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    fontVariant: ["tabular-nums"],
  },
  bellButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: tokens.color.border,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  bellBody: {
    width: 12,
    height: 10,
    borderWidth: 2,
    borderColor: tokens.color.text,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomWidth: 0,
  },
  bellBase: {
    width: 16,
    height: 2,
    backgroundColor: tokens.color.text,
    borderRadius: 1,
  },
  bellBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: tokens.color.negative,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: tokens.color.bg,
  },
  bellBadgeText: {
    fontSize: 10,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },

  // Status panel (expandable)
  statusPanel: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.bgAlt,
    marginTop: 10,
  },
  statusTitle: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
  },
  statusSub: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 1,
  },

  // Zone 1: Bids
  bidsZone: {
    backgroundColor: "rgba(254,246,233,0.5)",
    paddingTop: 14,
    paddingHorizontal: 22,
    paddingBottom: 18,
  },
  zoneLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  bidsZoneLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: tokens.color.caution,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  bidsZoneHint: {
    fontSize: 11,
    color: tokens.color.textTer,
  },

  // Zone 2: Requests
  requestsZone: {
    paddingTop: 20,
    paddingHorizontal: 22,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: tokens.color.borderLight,
  },
  requestsZoneLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: tokens.color.textTer,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 12,
  },

  // Zone 3: Status
  statusZone: {
    backgroundColor: tokens.color.bgAlt,
    paddingTop: 16,
    paddingHorizontal: 22,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: tokens.color.borderLight,
  },
  statusZoneLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: tokens.color.textSec,
    marginBottom: 12,
  },

  // Bid card
  bidCard: {
    borderWidth: 1,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.card,
    overflow: "hidden",
  },
  bidCardInner: {
    padding: 18,
  },
  bidCardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  counterPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.cautionSoft,
  },
  counterText: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
  },
  swipeHintText: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  bidCardProduct: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginBottom: 3,
  },
  bidCardVariant: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 14,
  },

  // Best bid box
  bestBidBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: tokens.color.bgAlt,
    borderRadius: tokens.radius.md,
  },
  bestBidLabel: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
  },
  bestBidValue: {
    fontSize: 20,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.4,
  },
  benchmarkText: {
    fontSize: 11,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginTop: 2,
  },
  timerInBox: {
    fontSize: 16,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textTer,
    fontVariant: ["tabular-nums"],
  },

  // Dots
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
  },
  dot: {
    height: 5,
    borderRadius: 2.5,
  },
  dotActive: {
    width: 14,
    backgroundColor: tokens.color.caution,
  },
  dotUnseen: {
    width: 5,
    backgroundColor: tokens.color.bgAlt,
  },

  // Stock check card — left-border pattern
  stockCard: {
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.accent,
    backgroundColor: "#EEF1FF60",
    borderTopRightRadius: tokens.radius.md,
    borderBottomRightRadius: tokens.radius.md,
    padding: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  stockCardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 5,
  },
  stockLabel: {
    fontSize: 10,
    fontFamily: tokens.font.bold,
    color: tokens.color.accentText,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  stockTimer: {
    fontSize: 14,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.accentText,
    fontVariant: ["tabular-nums"],
  },
  stockProduct: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    marginBottom: 2,
  },
  stockVariant: {
    fontSize: 12,
    fontFamily: tokens.font.regular,
    color: tokens.color.textSec,
    marginBottom: 12,
  },
  stockActions: {
    flexDirection: "row",
    gap: 8,
  },
  stockNoBtn: {
    flex: 1,
    height: 40,
    borderWidth: 1.5,
    borderColor: tokens.color.negative,
    borderRadius: tokens.radius.sm,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  stockNoText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.negative,
  },
  stockYesBtn: {
    flex: 1,
    height: 40,
    backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  stockYesText: {
    fontSize: 13,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },

  // Pack now row — white card with amber left border + shadow
  packRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.bg,
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.caution,
    padding: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  packRowBody: {
    flex: 1,
    marginRight: 12,
  },
  packProduct: {
    fontSize: 14,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
    marginBottom: 2,
  },
  packEta: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.caution,
    fontVariant: ["tabular-nums"],
  },
  packButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.cautionSoft,
  },
  packButtonText: {
    fontSize: 12,
    fontFamily: tokens.font.bold,
    color: tokens.color.caution,
  },

  // On the way — compact text rows
  wayRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  wayRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.borderLight,
  },
  wayProduct: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textSec,
    flex: 1,
  },
  wayStatus: {
    fontSize: 11,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginLeft: 12,
  },

  // Empty state
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 24,
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 17,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 13,
    fontFamily: tokens.font.regular,
    color: tokens.color.textTer,
    marginBottom: 16,
  },
  emptyStats: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.bgAlt,
  },
  emptyStatsText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },

  // Score warning bar
  scoreWarning: {
    marginTop: 10, padding: 10, paddingHorizontal: 14,
    borderRadius: tokens.radius.sm, backgroundColor: tokens.color.cautionSoft,
  },
  scoreWarningText: {
    fontSize: 12, fontFamily: tokens.font.medium, color: tokens.color.caution,
  },

  // Return request card — left-border pattern
  returnCard: {
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.caution,
    backgroundColor: "rgba(254,246,233,0.25)",
    borderTopRightRadius: tokens.radius.md,
    borderBottomRightRadius: tokens.radius.md,
    padding: 14,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  returnCardTopRow: { marginBottom: 5 },
  returnLabel: {
    fontSize: 10, fontFamily: tokens.font.bold, color: tokens.color.caution,
    textTransform: "uppercase", letterSpacing: 0.8,
  },
  returnProduct: { fontSize: 15, fontFamily: tokens.font.semiBold, color: tokens.color.text, marginBottom: 2 },
  returnReason: { fontSize: 13, fontFamily: tokens.font.regular, color: tokens.color.textTer, marginBottom: 14 },
  returnActions: { flexDirection: "row", gap: 10 },
  returnDisputeBtn: {
    flex: 1, height: 42, borderWidth: 1.5, borderColor: tokens.color.border,
    borderRadius: tokens.radius.md, alignItems: "center", justifyContent: "center",
    backgroundColor: tokens.color.bg,
  },
  returnDisputeText: { fontSize: 14, fontFamily: tokens.font.semiBold, color: tokens.color.textSec },
  returnAcceptBtn: {
    flex: 1, height: 42, backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.md, alignItems: "center", justifyContent: "center",
  },
  returnAcceptText: { fontSize: 14, fontFamily: tokens.font.semiBold, color: tokens.color.textOn },

  // Toast
  toast: {
    position: "absolute", bottom: 100, left: 24, right: 24,
    padding: 14, paddingHorizontal: 18, borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.text,
  },
  toastText: { fontSize: 14, fontFamily: tokens.font.medium, color: tokens.color.textOn, textAlign: "center" },
});
