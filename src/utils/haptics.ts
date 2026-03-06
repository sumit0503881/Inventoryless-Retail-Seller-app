import * as Haptics from "expo-haptics";

/** Buy Now — 3 heavy bursts */
export async function buyNowHaptic() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setTimeout(
      () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
      400,
    );
    setTimeout(
      () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
      800,
    );
  } catch {
    // Haptics not available on all devices
  }
}

/** Bid Request — 2 medium bursts */
export async function bidHaptic() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimeout(
      () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
      300,
    );
  } catch {}
}

/** Stock Check — single light buzz */
export async function stockCheckHaptic() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
}

/** Swipe feedback — selection haptic during drag */
export async function swipeHaptic() {
  try {
    await Haptics.selectionAsync();
  } catch {}
}

/** Outbid — 3 rapid light bursts */
export async function outbidHaptic() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 150);
    setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 300);
  } catch {}
}

/** Success — after accepting/bidding */
export async function successHaptic() {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {}
}
