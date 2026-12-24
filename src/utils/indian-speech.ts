import type { LangCode } from "@/i18n/translations";

export const INDIAN_LOCALE_MAP: Record<LangCode, string> = {
  en: "en-IN",
  hi: "hi-IN",
  bn: "bn-IN",
  mr: "mr-IN",
  ta: "ta-IN",
  te: "te-IN",
};

const NATURAL_VOICE_RE = /natural|neural|online|google/i;

function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/_/g, "-");
}

function getLangPrefix(normalizedTag: string): string {
  return normalizedTag.split("-")[0] ?? normalizedTag;
}

export function getIndianLocaleTag(langOrLocale: LangCode | string): string {
  if (langOrLocale in INDIAN_LOCALE_MAP) {
    return INDIAN_LOCALE_MAP[langOrLocale as LangCode];
  }
  const normalized = normalizeTag(langOrLocale);
  const prefix = getLangPrefix(normalized);
  if (prefix in INDIAN_LOCALE_MAP) {
    return INDIAN_LOCALE_MAP[prefix as LangCode];
  }
  return langOrLocale;
}

function pickBestInTier(candidates: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!candidates.length) return null;
  return candidates.find((v) => NATURAL_VOICE_RE.test(v.name)) ?? candidates[0] ?? null;
}

/**
 * Selects the best available browser SpeechSynthesisVoice for an app locale,
 * strictly prioritizing Indian (-IN) packs:
 * 1) Exact normalized lang match (e.g., en-in)
 * 2) Same language prefix AND region IN (e.g., en-IN, hi_IN, hi-IN-x-*)
 * 3) Same language prefix fallback (e.g., en-*, hi-*)
 */
export function pickIndianVoice(langOrLocale: LangCode | string): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const targetTag = normalizeTag(getIndianLocaleTag(langOrLocale));
    const targetPrefix = getLangPrefix(targetTag);

    // 1) Exact normalized match
    const exactMatches = voices.filter((v) => normalizeTag(v.lang) === targetTag);
    const exactPick = pickBestInTier(exactMatches);
    if (exactPick) return exactPick;

    // 2) Same language prefix AND region IN
    const indianRegionMatches = voices.filter((v) => {
      const n = normalizeTag(v.lang);
      const parts = n.split("-");
      return parts[0] === targetPrefix && parts.includes("in");
    });
    const regionPick = pickBestInTier(indianRegionMatches);
    if (regionPick) return regionPick;

    // 3) Same language prefix fallback
    const prefixMatches = voices.filter((v) => {
      const n = normalizeTag(v.lang);
      return getLangPrefix(n) === targetPrefix;
    });
    return pickBestInTier(prefixMatches);
  } catch {
    return null;
  }
}

/**
 * Subscribes to asynchronous browser voice loading via `voiceschanged`.
 * Triggers `onVoicesReady` immediately once if voices are already available.
 */
export function subscribeToVoicesChanged(onVoicesReady: () => void): () => void {
  if (!isSpeechSupported()) return () => {};
  const synth = window.speechSynthesis;
  try {
    synth.getVoices();
    onVoicesReady();
  } catch {
    // Ignore unsupported environments.
  }

  const handler = () => {
    try {
      synth.getVoices();
      onVoicesReady();
    } catch {
      // Ignore unsupported environments.
    }
  };

  if (typeof synth.addEventListener === "function") {
    synth.addEventListener("voiceschanged", handler);
    return () => {
      synth.removeEventListener("voiceschanged", handler);
    };
  }

  const prev = synth.onvoiceschanged;
  synth.onvoiceschanged = (ev) => {
    handler();
    if (typeof prev === "function") {
      prev.call(synth, ev);
    }
  };
  return () => {
    if (synth.onvoiceschanged) {
      synth.onvoiceschanged = prev;
    }
  };
}

export function cancelIndianSpeech(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore unsupported environments.
  }
}

export type SpeakIndianOptions = {
  text: string;
  locale: LangCode | string;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onBoundary?: (event: SpeechSynthesisEvent) => void;
  onEnd?: () => void;
  onError?: (event: SpeechSynthesisErrorEvent | null) => void;
};

/**
 * Speaks `text` using browser-native `window.speechSynthesis` with Indian-locale
 * voice prioritization. Always cancels any active utterance before starting.
 */
export function speakWithIndianVoice(options: SpeakIndianOptions): boolean {
  if (!isSpeechSupported()) {
    options.onError?.(null);
    return false;
  }

  try {
    cancelIndianSpeech();

    const targetTag = getIndianLocaleTag(options.locale);
    const utterance = new SpeechSynthesisUtterance(options.text);
    utterance.lang = targetTag;
    utterance.rate = options.rate ?? 0.94;
    utterance.pitch = options.pitch ?? 1.0;

    const matchedVoice = pickIndianVoice(targetTag);
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    if (options.onStart) {
      utterance.onstart = options.onStart;
    }
    if (options.onBoundary) {
      utterance.onboundary = options.onBoundary;
    }
    if (options.onEnd) {
      utterance.onend = options.onEnd;
    }
    if (options.onError) {
      const errorCb = options.onError;
      utterance.onerror = (event) => errorCb(event);
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onError?.(null);
    return false;
  }
}
