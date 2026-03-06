import { Audio } from "expo-av";

type SoundType = "buyNow" | "bidRequest" | "stockCheck" | "outbid" | "bidWon";

const loadedSounds: Partial<Record<SoundType, Audio.Sound>> = {};
let buyNowInterval: ReturnType<typeof setInterval> | null = null;

export async function loadSounds() {
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
    });
    console.log("[Sound] Audio mode set");
  } catch (e) {
    console.warn("[Sound] Audio mode failed:", e);
  }

  try {
    const { sound } = await Audio.Sound.createAsync(
      require("../../assets/sounds/buy_now_alert.m4a")
    );
    loadedSounds.buyNow = sound;
    console.log("[Sound] buyNow loaded OK");
  } catch (e) {
    console.warn("[Sound] buyNow load FAILED:", e);
  }

  try {
    const { sound: bidSound } = await Audio.Sound.createAsync(
      require("../../assets/sounds/bid_request_tone.mp3")
    );
    loadedSounds.bidRequest = bidSound;
    console.log("[Sound] bidRequest loaded OK");
  } catch (e) {
    console.warn("[Sound] bidRequest load FAILED:", e);
  }
}

export async function playSound(type: SoundType) {
  const sound = loadedSounds[type];
  if (!sound) {
    console.warn("[Sound] playSound(" + type + ") — not loaded, skipping");
    return;
  }

  try {
    await sound.setPositionAsync(0);
    await sound.playAsync();
    console.log("[Sound] playing:", type);
  } catch (e) {
    console.warn("[Sound] playback failed:", type, e);
  }
}

export function startLoopingSound(type: SoundType, intervalMs = 5000) {
  stopLoopingSound();
  playSound(type);
  buyNowInterval = setInterval(() => playSound(type), intervalMs);
}

export function stopLoopingSound() {
  if (buyNowInterval) {
    clearInterval(buyNowInterval);
    buyNowInterval = null;
  }
  const sound = loadedSounds.buyNow;
  if (sound) {
    sound.stopAsync().catch(() => {});
  }
}

export async function unloadSounds() {
  stopLoopingSound();
  for (const sound of Object.values(loadedSounds)) {
    try {
      await sound?.unloadAsync();
    } catch {
      // Cleanup not critical
    }
  }
}
