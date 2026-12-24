import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { useAppState } from "@/lib/app-state";
import {
  getTourScreenIdForPath,
  isScreenTourDone,
  markScreenTourDone,
  readTourVoiceEnabled,
  REPLAY_TOUR_EVENT,
  SCREEN_TOURS,
  writeTourVoiceEnabled,
  type TourStep,
} from "@/lib/tourState";
import { cn } from "@/lib/utils";

type Rect = { top: number; left: number; width: number; height: number };

const CARD_WIDTH = 340;
const CARD_EST_HEIGHT = 210;
const VIEWPORT_MARGIN = 16;
const SPOTLIGHT_PAD = 6;
const CONNECTOR_GAP = 18;

function pickVoiceForLocale(targetLocale: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const target = targetLocale.toLowerCase();
    const targetPrefix = target.split("-")[0] || target;
    const matchesTarget = (v: SpeechSynthesisVoice) => {
      const lang = v.lang.toLowerCase();
      return lang === target || lang.startsWith(`${targetPrefix}-`) || lang === targetPrefix;
    };
    const isEnglish = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith("en");
    const isNatural = (v: SpeechSynthesisVoice) => /natural|online|neural|google/i.test(v.name);

    return (
      voices.find((v) => matchesTarget(v) && isNatural(v)) ||
      voices.find((v) => matchesTarget(v)) ||
      voices.find((v) => isEnglish(v) && isNatural(v)) ||
      voices.find((v) => isEnglish(v)) ||
      voices[0] ||
      null
    );
  } catch {
    return null;
  }
}

function cancelSpeech(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore unsupported speech synthesis environments.
  }
}

export function SpotlightTour() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { hydrated, isAuthenticated, demoSession } = useAppState();
  const { t, voiceLang } = useLanguage();
  const screenId = useMemo(() => getTourScreenIdForPath(pathname), [pathname]);
  const email = demoSession?.email ?? "";
  const isFirstTimeSignup = demoSession?.isFirstTimeSignup === true;

  const [active, setActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [availableSteps, setAvailableSteps] = useState<TourStep[]>([]);
  const [rect, setRect] = useState<Rect | null>(null);
  const [cardPos, setCardPos] = useState<{
    top: number;
    left: number;
    placement: "top" | "bottom" | "left" | "right";
  }>({ top: 120, left: 24, placement: "bottom" });
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => readTourVoiceEnabled());
  const [speaking, setSpeaking] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const preferredVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  // Load voices immediately and refresh asynchronously via voiceschanged or locale change.
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const updateVoice = () => {
      preferredVoiceRef.current = pickVoiceForLocale(voiceLang);
    };
    updateVoice();
    synth.addEventListener?.("voiceschanged", updateVoice);
    return () => {
      synth.removeEventListener?.("voiceschanged", updateVoice);
    };
  }, [voiceLang]);

  const collectSteps = useCallback((id: NonNullable<typeof screenId>): TourStep[] => {
    const defs = SCREEN_TOURS[id];
    if (typeof document === "undefined") return [];
    return defs.filter((step) => {
      const el = document.querySelector(`[data-tour="${step.target}"]`);
      if (!el) return false;
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0;
    });
  }, []);

  const getStepText = useCallback(
    (step: TourStep) => ({
      title: t(`tour.${step.target}.title` as TranslationKey),
      description: t(`tour.${step.target}.desc` as TranslationKey),
    }),
    [t],
  );

  const speakStep = useCallback(
    (step: TourStep) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        const text = getStepText(step);
        const utterance = new SpeechSynthesisUtterance(`${text.title}. ${text.description}`);
        utterance.lang = voiceLang;
        utterance.rate = 0.94;
        utterance.pitch = 1.0;
        const voice = preferredVoiceRef.current ?? pickVoiceForLocale(voiceLang);
        if (voice) utterance.voice = voice;
        utterance.onstart = () => setSpeaking(true);
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeaking(false);
      }
    },
    [getStepText, voiceLang],
  );

  // Listen for manual replay requests from Luna's header.
  useEffect(() => {
    const handleReplay = () => {
      setReplayNonce((n) => n + 1);
    };
    window.addEventListener(REPLAY_TOUR_EVENT, handleReplay);
    return () => window.removeEventListener(REPLAY_TOUR_EVENT, handleReplay);
  }, []);

  // Auto-open on first-time signups for screens not yet completed, or on manual replay.
  useEffect(() => {
    cancelSpeech();
    setSpeaking(false);

    if (!hydrated || !isAuthenticated || !screenId || !email) {
      setActive(false);
      return;
    }

    const isManualReplay = replayNonce > 0;
    if (!isManualReplay && (!isFirstTimeSignup || isScreenTourDone(email, screenId))) {
      setActive(false);
      return;
    }

    const timer = window.setTimeout(() => {
      const found = collectSteps(screenId);
      if (found.length === 0) {
        setActive(false);
        return;
      }
      setAvailableSteps(found);
      setStepIndex(0);
      setActive(true);
    }, 260);

    return () => window.clearTimeout(timer);
  }, [hydrated, isAuthenticated, screenId, email, isFirstTimeSignup, replayNonce, collectSteps]);

  // Reset replay counter when navigating away from the current screen.
  useEffect(() => {
    setReplayNonce(0);
  }, [pathname]);

  // Cleanup speech on unmount.
  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, []);

  const currentStep = active ? (availableSteps[stepIndex] ?? null) : null;

  const measureAndPosition = useCallback(() => {
    if (!currentStep) return;
    const el = document.querySelector(`[data-tour="${currentStep.target}"]`);
    if (!el) return;

    const raw = el.getBoundingClientRect();
    const nextRect: Rect = {
      top: Math.max(4, raw.top - SPOTLIGHT_PAD),
      left: Math.max(4, raw.left - SPOTLIGHT_PAD),
      width: Math.min(window.innerWidth - 8, raw.width + SPOTLIGHT_PAD * 2),
      height: Math.min(window.innerHeight - 8, raw.height + SPOTLIGHT_PAD * 2),
    };
    setRect(nextRect);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = Math.min(CARD_WIDTH, vw - VIEWPORT_MARGIN * 2);
    const cardH = cardRef.current?.offsetHeight || CARD_EST_HEIGHT;

    const spaceBelow = vh - (nextRect.top + nextRect.height);
    const spaceAbove = nextRect.top;
    const spaceLeft = nextRect.left;
    const spaceRight = vw - (nextRect.left + nextRect.width);

    let placement: "top" | "bottom" | "left" | "right" = "bottom";
    let top = nextRect.top + nextRect.height + CONNECTOR_GAP;
    let left = nextRect.left + nextRect.width / 2 - cardW / 2;

    if (spaceBelow >= cardH + CONNECTOR_GAP + VIEWPORT_MARGIN) {
      placement = "bottom";
      top = nextRect.top + nextRect.height + CONNECTOR_GAP;
    } else if (spaceAbove >= cardH + CONNECTOR_GAP + VIEWPORT_MARGIN) {
      placement = "top";
      top = nextRect.top - cardH - CONNECTOR_GAP;
    } else if (spaceLeft >= cardW + CONNECTOR_GAP + VIEWPORT_MARGIN) {
      placement = "left";
      left = nextRect.left - cardW - CONNECTOR_GAP;
      top = nextRect.top + nextRect.height / 2 - cardH / 2;
    } else if (spaceRight >= cardW + CONNECTOR_GAP + VIEWPORT_MARGIN) {
      placement = "right";
      left = nextRect.left + nextRect.width + CONNECTOR_GAP;
      top = nextRect.top + nextRect.height / 2 - cardH / 2;
    } else {
      placement = "top";
      top = Math.max(VIEWPORT_MARGIN, vh - cardH - VIEWPORT_MARGIN);
    }

    left = Math.min(Math.max(VIEWPORT_MARGIN, left), vw - cardW - VIEWPORT_MARGIN);
    top = Math.min(Math.max(VIEWPORT_MARGIN, top), vh - cardH - VIEWPORT_MARGIN);
    setCardPos({ top, left, placement });
  }, [currentStep]);

  // Smooth-scroll target into view and track position on resize/scroll.
  useEffect(() => {
    if (!currentStep) return;
    const el = document.querySelector(`[data-tour="${currentStep.target}"]`);
    if (el) {
      const box = el.getBoundingClientRect();
      const outOfView = box.top < 64 || box.bottom > window.innerHeight - 24;
      if (outOfView) {
        el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      }
    }

    measureAndPosition();
    const raf = window.requestAnimationFrame(measureAndPosition);
    const t = window.setTimeout(measureAndPosition, 320);

    window.addEventListener("resize", measureAndPosition);
    window.addEventListener("scroll", measureAndPosition, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("resize", measureAndPosition);
      window.removeEventListener("scroll", measureAndPosition, true);
    };
  }, [currentStep, measureAndPosition]);

  // Speak each step automatically when voice is enabled.
  useEffect(() => {
    if (!active || !currentStep) return;
    if (voiceEnabled) {
      speakStep(currentStep);
    } else {
      cancelSpeech();
      setSpeaking(false);
    }
    return () => {
      cancelSpeech();
      setSpeaking(false);
    };
  }, [active, currentStep, voiceEnabled, speakStep]);

  const finishTour = useCallback(() => {
    cancelSpeech();
    setSpeaking(false);
    if (screenId && email) {
      markScreenTourDone(email, screenId);
    }
    setActive(false);
    setReplayNonce(0);
  }, [screenId, email]);

  const handleNext = () => {
    cancelSpeech();
    setSpeaking(false);
    if (stepIndex >= availableSteps.length - 1) {
      finishTour();
      return;
    }
    setStepIndex((i) => i + 1);
  };

  const handleBack = () => {
    cancelSpeech();
    setSpeaking(false);
    setStepIndex((i) => Math.max(0, i - 1));
  };

  const handleToggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    writeTourVoiceEnabled(next);
    if (!next) {
      cancelSpeech();
      setSpeaking(false);
    } else if (currentStep) {
      speakStep(currentStep);
    }
  };

  if (!active || !currentStep || !rect) {
    return null;
  }

  const cardWidthPx =
    typeof window === "undefined"
      ? CARD_WIDTH
      : Math.min(CARD_WIDTH, window.innerWidth - VIEWPORT_MARGIN * 2);
  const cardH = cardRef.current?.offsetHeight || CARD_EST_HEIGHT;

  // Compute connector line points from target edge to card edge.
  let lineStartX = rect.left + rect.width / 2;
  let lineStartY = rect.top + rect.height;
  let lineEndX = cardPos.left + cardWidthPx / 2;
  let lineEndY = cardPos.top;

  if (cardPos.placement === "top") {
    lineStartY = rect.top;
    lineEndY = cardPos.top + cardH;
  } else if (cardPos.placement === "left") {
    lineStartX = rect.left;
    lineStartY = rect.top + rect.height / 2;
    lineEndX = cardPos.left + cardWidthPx;
    lineEndY = cardPos.top + cardH / 2;
  } else if (cardPos.placement === "right") {
    lineStartX = rect.left + rect.width;
    lineStartY = rect.top + rect.height / 2;
    lineEndX = cardPos.left;
    lineEndY = cardPos.top + cardH / 2;
  }

  const isLast = stepIndex === availableSteps.length - 1;
  const stepText = getStepText(currentStep);

  return (
    <div
      className="fixed inset-0 z-[60] print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Product tour: ${stepText.title}`}
      data-testid="spotlight-tour"
    >
      {/* Dimmed overlay with rounded cutout + warm amber connector arrow */}
      <svg
        className="pointer-events-auto fixed inset-0 h-full w-full"
        aria-hidden="true"
        onClick={finishTour}
      >
        <defs>
          <mask id="stratwise-tour-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <rect
              x={rect.left}
              y={rect.top}
              width={rect.width}
              height={rect.height}
              rx="12"
              ry="12"
              fill="black"
            />
          </mask>
          <marker
            id="stratwise-tour-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="#B45309" />
          </marker>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(24, 21, 18, 0.70)"
          mask="url(#stratwise-tour-mask)"
        />
        <rect
          x={rect.left}
          y={rect.top}
          width={rect.width}
          height={rect.height}
          rx="12"
          ry="12"
          fill="none"
          stroke="#B45309"
          strokeWidth="2.5"
          style={{ filter: "drop-shadow(0 0 10px rgba(180, 83, 9, 0.65))" }}
        />
        <line
          x1={lineStartX}
          y1={lineStartY}
          x2={lineEndX}
          y2={lineEndY}
          stroke="#B45309"
          strokeWidth="2"
          markerEnd="url(#stratwise-tour-arrow)"
        />
      </svg>

      {/* Floating white speech-bubble card */}
      <div
        ref={cardRef}
        style={{ top: cardPos.top, left: cardPos.left, width: cardWidthPx }}
        className="fixed z-[61] rounded-xl border border-[#E5E2DC] bg-white p-5 text-[#1C1917] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t("tour.stepCounter", { current: stepIndex + 1, total: availableSteps.length })}
          </span>
          <button
            type="button"
            onClick={handleToggleVoice}
            aria-label={voiceEnabled ? t("tour.muteVoice") : t("tour.unmuteVoice")}
            title={voiceEnabled ? t("tour.muteVoice") : t("tour.unmuteVoice")}
            data-testid="tour-voice-toggle"
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium transition-colors",
              voiceEnabled
                ? "border-[#F5D0A9] bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A]"
                : "border-[#E5E2DC] bg-[#F6F5F2] text-[#78716C] hover:text-[#1C1917]",
            )}
          >
            {speaking && (
              <span
                className="size-1.5 animate-pulse rounded-full bg-[#B45309]"
                aria-hidden="true"
              />
            )}
            {voiceEnabled ? (
              <Volume2 className="size-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <h3 className="mt-2 text-base font-semibold text-[#1C1917]">{stepText.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">{stepText.description}</p>

        <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
          {availableSteps.map((s, idx) => (
            <span
              key={s.target}
              className={cn(
                "h-1.5 rounded-full transition-all",
                idx === stepIndex ? "w-5 bg-[#B45309]" : "w-1.5 bg-[#E5E2DC]",
              )}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E5E2DC] pt-3">
          <button
            type="button"
            onClick={finishTour}
            data-testid="tour-skip"
            className="cursor-pointer text-xs font-medium text-[#78716C] hover:text-[#1C1917] hover:underline"
          >
            {t("tour.skip")}
          </button>
          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="cursor-pointer rounded-lg border border-[#E5E2DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#F6F5F2]"
              >
                {t("tour.back")}
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              data-testid="tour-next"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#B45309] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#92400E]"
            >
              {isLast ? t("tour.gotIt") : t("tour.next")}
              {!isLast && <ArrowRight className="size-3.5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
