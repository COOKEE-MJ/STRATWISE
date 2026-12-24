import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cog,
  Compass,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Volume2,
  VolumeX,
  BarChart3,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { AgentRobotArt } from "@/components/AgentRobotArt";
import { AGENT_DECK_COPY, type AgentDeckId } from "@/i18n/agent-deck-data";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD_PX = 64;
const AUTO_PLAY_MS = 6500;
const WORD_REVEAL_MS = 115;

const HEADER_ICONS: Record<AgentDeckId, typeof Cog> = {
  intro: Cog,
  agentA: ShieldCheck,
  agentB: Search,
  agentC: BarChart3,
  agentD: TrendingUp,
  agentE: Compass,
  agentF: ShieldAlert,
};

function pickVoiceForLocale(targetLang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const targetLower = targetLang.toLowerCase();
  const baseLang = targetLower.split("-")[0] ?? "en";

  const isNatural = (v: SpeechSynthesisVoice) => /natural|neural|online|google/i.test(v.name);

  const exactNatural = voices.find((v) => v.lang.toLowerCase() === targetLower && isNatural(v));
  if (exactNatural) return exactNatural;

  const exact = voices.find((v) => v.lang.toLowerCase() === targetLower);
  if (exact) return exact;

  const baseNatural = voices.find(
    (v) => v.lang.toLowerCase().startsWith(`${baseLang}-`) && isNatural(v),
  );
  if (baseNatural) return baseNatural;

  const baseMatch = voices.find((v) => v.lang.toLowerCase().startsWith(baseLang));
  if (baseMatch) return baseMatch;

  const enIn = voices.find((v) => v.lang.toLowerCase().startsWith("en-in") && isNatural(v));
  if (enIn) return enIn;

  return voices.find((v) => v.lang.toLowerCase().startsWith("en")) ?? voices[0] ?? null;
}

function countWordsUpToChar(text: string, charIndex: number): number {
  if (charIndex <= 0) return 1;
  const slice = text.slice(0, charIndex).trim();
  if (!slice) return 1;
  return slice.split(/\s+/).length;
}

export function AgentDeck() {
  const { lang, voiceLang } = useLanguage();
  const copy = AGENT_DECK_COPY[lang];
  const cards = copy.cards;
  const total = cards.length;

  // Strictly initialize at Card 0 (Intro Guide) and progress 0 -> 1 -> 2 -> ... -> 6.
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [revealedWords, setRevealedWords] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);
  const [speechKey, setSpeechKey] = useState(0);

  const pointerStartXRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const boundarySeenRef = useRef(false);

  const activeCard = cards[activeIndex] ?? cards[0];
  const nextCard = cards[(activeIndex + 1) % total] ?? cards[0];
  const HeaderIcon = HEADER_ICONS[activeCard.id];
  const words = useMemo(() => activeCard.speech.trim().split(/\s+/), [activeCard.speech]);
  const isRevealing = revealedWords < words.length;

  const cancelSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancel errors.
      }
    }
    setIsSpeaking(false);
  }, []);

  const clearRevealTimer = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearInterval(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  const goToIndex = useCallback(
    (nextRaw: number, direction?: "left" | "right") => {
      const next = ((nextRaw % total) + total) % total;
      if (next === activeIndex && !direction) return;

      cancelSpeech();
      clearRevealTimer();
      setRevealedWords(0);
      setDragX(0);
      setIsDragging(false);

      const dir = direction ?? (next > activeIndex ? "left" : "right");
      setExitDirection(dir);

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setActiveIndex(next);
        setExitDirection(null);
        transitionTimerRef.current = null;
      }, 170);
    },
    [activeIndex, cancelSpeech, clearRevealTimer, total],
  );

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1, "left");
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1, "right");
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.getVoices();
    const onVoicesChanged = () => {
      window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.addEventListener?.("voiceschanged", onVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", onVoicesChanged);
    };
  }, []);

  useEffect(() => {
    return () => {
      cancelSpeech();
      clearRevealTimer();
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, [cancelSpeech, clearRevealTimer]);

  useEffect(() => {
    if (!voiceEnabled) {
      cancelSpeech();
    }
  }, [voiceEnabled, cancelSpeech]);

  useEffect(() => {
    cancelSpeech();
    clearRevealTimer();
    boundarySeenRef.current = false;
    setRevealedWords(0);

    const text = activeCard.speech;
    const totalWords = words.length;

    const startFallbackReveal = () => {
      clearRevealTimer();
      revealTimerRef.current = window.setInterval(() => {
        setRevealedWords((prev) => {
          if (prev >= totalWords) {
            clearRevealTimer();
            return totalWords;
          }
          return prev + 1;
        });
      }, WORD_REVEAL_MS);
    };

    const startTimer = window.setTimeout(() => {
      setRevealedWords(1);

      if (voiceEnabled && typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = voiceLang;
          utterance.rate = 0.94;
          utterance.pitch = 1.0;

          const matchedVoice = pickVoiceForLocale(voiceLang);
          if (matchedVoice) {
            utterance.voice = matchedVoice;
          }

          utterance.onstart = () => {
            setIsSpeaking(true);
          };

          utterance.onboundary = (event) => {
            if (event.name === "word" || typeof event.charIndex === "number") {
              boundarySeenRef.current = true;
              clearRevealTimer();
              const nextWordCount = countWordsUpToChar(text, event.charIndex);
              setRevealedWords((prev) => Math.min(totalWords, Math.max(prev, nextWordCount)));
            }
          };

          utterance.onend = () => {
            setIsSpeaking(false);
            clearRevealTimer();
            setRevealedWords(totalWords);
          };

          utterance.onerror = () => {
            setIsSpeaking(false);
            if (!boundarySeenRef.current) {
              startFallbackReveal();
            }
          };

          window.speechSynthesis.speak(utterance);

          const checkBoundaryTimer = window.setTimeout(() => {
            if (!boundarySeenRef.current) {
              startFallbackReveal();
            }
          }, 420);

          return () => {
            window.clearTimeout(checkBoundaryTimer);
          };
        } catch {
          startFallbackReveal();
        }
      } else {
        startFallbackReveal();
      }
      return undefined;
    }, 120);

    return () => {
      window.clearTimeout(startTimer);
      clearRevealTimer();
      cancelSpeech();
    };
  }, [
    activeCard.speech,
    words.length,
    voiceEnabled,
    voiceLang,
    lang,
    speechKey,
    cancelSpeech,
    clearRevealTimer,
  ]);

  useEffect(() => {
    if (!autoPlay || isHovered || isDragging || isSpeaking) return;
    const id = window.setInterval(() => {
      handleNext();
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(id);
  }, [autoPlay, isHovered, isDragging, isSpeaking, handleNext]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    pointerStartXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartXRef.current === null) return;
    setDragX(e.clientX - pointerStartXRef.current);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    const delta = dragX;
    pointerStartXRef.current = null;
    setIsDragging(false);

    if (delta <= -SWIPE_THRESHOLD_PX) {
      handleNext();
    } else if (delta >= SWIPE_THRESHOLD_PX) {
      handlePrev();
    } else {
      setDragX(0);
    }
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleToggleVoice = () => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        cancelSpeech();
      } else {
        setSpeechKey((k) => k + 1);
      }
      return next;
    });
  };

  const handleReplay = () => {
    setSpeechKey((k) => k + 1);
  };

  const handleSpeechBubbleClick = () => {
    if (isRevealing) {
      clearRevealTimer();
      setRevealedWords(words.length);
    } else if (voiceEnabled) {
      handleReplay();
    }
  };

  const visibleText = words.slice(0, Math.max(0, revealedWords)).join(" ");

  return (
    <section
      id="agents"
      className="scroll-mt-16 border-t border-[#E5E2DC] bg-[#F6F5F2]"
      data-testid="landing-agent-deck"
    >
      <style>{`
        @keyframes sw-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes sw-bar {
          0%, 100% { height: 4px; }
          50% { height: 13px; }
        }
        .sw-cursor-blink {
          animation: sw-blink 0.85s steps(1, end) infinite;
        }
        .sw-wave-bar-1 { animation: sw-bar 0.55s ease-in-out infinite; }
        .sw-wave-bar-2 { animation: sw-bar 0.55s ease-in-out 0.14s infinite; }
        .sw-wave-bar-3 { animation: sw-bar 0.55s ease-in-out 0.28s infinite; }
        .sw-dot-grid {
          background-image: radial-gradient(#D6D3CD 1px, transparent 1px);
          background-size: 16px 16px;
        }
        @media (prefers-reduced-motion: reduce) {
          .sw-cursor-blink,
          .sw-wave-bar-1,
          .sw-wave-bar-2,
          .sw-wave-bar-3 {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10">
        {/* Editorial Section Header */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            {copy.eyebrow}
          </p>
          <h2 className="font-heading mt-2 text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[#1C1917] uppercase sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Stacked Editorial Deck */}
        <div
          className="relative mt-10 outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F5F2]"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.ariaDeck}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative mx-auto max-w-4xl pt-3 pb-4">
            {/* Subtle fanned paper cards peeking behind (Card 1 directly under Card 0) */}
            {[
              { offset: 3, rotate: "2deg", translateY: "-8px", scale: 0.96, opacity: 0.55 },
              { offset: 2, rotate: "-1.6deg", translateY: "-5px", scale: 0.975, opacity: 0.72 },
              { offset: 1, rotate: "0.7deg", translateY: "5px", scale: 0.99, opacity: 0.9 },
            ].map((layer) => {
              const idx = (activeIndex + layer.offset) % total;
              const card = cards[idx] ?? cards[0];
              return (
                <div
                  key={`${card.id}-peek-${layer.offset}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-3 bottom-4 rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] shadow-xs transition-transform duration-300"
                  style={{
                    transform: `translateY(${layer.translateY}) rotate(${layer.rotate}) scale(${layer.scale})`,
                    opacity: layer.opacity,
                    zIndex: 10 - layer.offset,
                  }}
                />
              );
            })}

            {/* Active Front Card */}
            <article
              key={`${activeCard.id}-${lang}`}
              data-card-index={activeIndex}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className={cn(
                "relative z-20 cursor-grab overflow-hidden rounded-xl border border-[#1C1917] bg-white shadow-[0_6px_24px_-12px_rgba(28,25,23,0.18)] select-none active:cursor-grabbing",
                !isDragging && "transition-all duration-200 ease-out",
              )}
              style={{
                touchAction: "pan-y",
                transform:
                  exitDirection === "left"
                    ? "translateX(-52px) rotate(-2.4deg) scale(0.97)"
                    : exitDirection === "right"
                      ? "translateX(52px) rotate(2.4deg) scale(0.97)"
                      : `translateX(${dragX}px) rotate(${dragX * 0.025}deg)`,
                opacity: exitDirection ? 0.2 : 1,
              }}
            >
              {/* Card Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] bg-[#FFFFFF] px-5 py-3.5 sm:px-6">
                <div className="flex min-w-0 items-center gap-2.5">
                  <HeaderIcon
                    className="size-4 shrink-0 text-[#1C1917]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <h3 className="font-heading truncate text-sm font-bold tracking-[0.04em] text-[#1C1917] uppercase sm:text-base">
                    {activeCard.name}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Status Outline Badge */}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B45309]/60 bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#B45309] uppercase">
                    {isSpeaking && (
                      <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                        <span className="sw-wave-bar-1 w-0.5 rounded-full bg-[#B45309]" />
                        <span className="sw-wave-bar-2 w-0.5 rounded-full bg-[#B45309]" />
                        <span className="sw-wave-bar-3 w-0.5 rounded-full bg-[#B45309]" />
                      </span>
                    )}
                    {activeCard.badge}
                  </span>

                  {/* Voice Toggle Pill */}
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    aria-pressed={voiceEnabled}
                    aria-label={copy.ariaVoiceToggle(voiceEnabled)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] uppercase transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none",
                      voiceEnabled
                        ? "border-[#1C1917] bg-[#1C1917] text-[#F6F5F2]"
                        : "border-[#D6D3CD] bg-[#FAF9F6] text-[#57534E] hover:border-[#1C1917]",
                    )}
                  >
                    {voiceEnabled ? (
                      <Volume2 className="size-3" aria-hidden="true" />
                    ) : (
                      <VolumeX className="size-3" aria-hidden="true" />
                    )}
                    <span>{voiceEnabled ? copy.voiceOn : copy.muted}</span>
                    <span
                      className={cn(
                        "ml-0.5 flex h-3 w-5 items-center rounded-full p-0.5 transition-colors",
                        voiceEnabled ? "bg-[#B45309]" : "bg-[#D6D3CD]",
                      )}
                      aria-hidden="true"
                    >
                      <span
                        className={cn(
                          "size-2 rounded-full bg-white transition-transform",
                          voiceEnabled && "translate-x-2",
                        )}
                      />
                    </span>
                  </button>
                </div>
              </div>

              {/* Dot-grid stage with subtle corner bracket ticks */}
              <div className="sw-dot-grid relative flex min-h-[296px] flex-col items-center gap-6 px-6 py-8 sm:flex-row sm:gap-8 sm:px-10">
                {/* Corner bracket ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 size-3 border-t border-l border-[#1C1917]/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 size-3 border-t border-r border-[#1C1917]/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-[#1C1917]/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 size-3 border-r border-b border-[#1C1917]/40"
                />

                {/* Hovering vintage-tech robot SVG */}
                <AgentRobotArt
                  id={activeCard.id}
                  active={exitDirection === null}
                  speaking={isSpeaking}
                />

                {/* Right column: speech bubble + meta row */}
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleSpeechBubbleClick}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSpeechBubbleClick();
                      }
                    }}
                    aria-live="polite"
                    className="relative min-h-[124px] cursor-pointer rounded-xl border border-[#D6D3CD] bg-[#FAF6F0] px-5 py-4 text-[15px] leading-relaxed text-[#1C1917] transition-colors hover:border-[#1C1917]/50 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none sm:text-base"
                  >
                    {/* Pointer tail aimed left toward robot */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 -left-[7px] hidden size-3 -translate-y-1/2 rotate-45 border-b border-l border-[#D6D3CD] bg-[#FAF6F0] sm:block"
                    />
                    <p className="font-mono text-[14px] leading-relaxed text-[#1C1917] sm:text-[15px]">
                      {visibleText}
                      {isRevealing && (
                        <span
                          aria-hidden="true"
                          className="sw-cursor-blink ml-1 inline-block h-4 w-[2px] bg-[#B45309] align-middle"
                        />
                      )}
                    </p>
                  </div>

                  {/* Bottom meta row: NEXT UP pill + ROLE label + replay */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-1 rounded border border-[#D6D3CD] bg-white px-2.5 py-1 text-[11px] font-semibold tracking-[0.05em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
                      >
                        <span className="text-[#78716C]">{copy.nextUpLabel}:</span>
                        <span>{nextCard.name}</span>
                        <ArrowRight className="size-3 text-[#B45309]" aria-hidden="true" />
                      </button>

                      <span className="text-[11px] font-medium tracking-[0.06em] text-[#57534E] uppercase">
                        {copy.roleLabel}: {activeCard.role}
                      </span>
                    </div>

                    {!isRevealing && (
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-[#78716C] transition-colors hover:bg-white hover:text-[#1C1917] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
                      >
                        <RotateCcw className="size-3" aria-hidden="true" />
                        {copy.replay}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Control Bar: < PREV / NEXT > | 7 Dots | AUTO-PLAY */}
        <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1 rounded-md border border-[#1C1917] bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.05em] text-[#1C1917] uppercase shadow-[2px_2px_0_#1C1917] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#1C1917] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
            >
              <ChevronLeft className="size-3.5" aria-hidden="true" />
              {copy.prev}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1 rounded-md border border-[#1C1917] bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.05em] text-[#1C1917] uppercase shadow-[2px_2px_0_#1C1917] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#1C1917] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
            >
              {copy.next}
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label={copy.ariaDeck}>
            {cards.map((card, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={copy.ariaGoToCard(idx + 1, card.name)}
                  onClick={() => goToIndex(idx)}
                  className={cn(
                    "size-2.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:outline-none",
                    isCurrent ? "scale-110 bg-[#B45309]" : "bg-[#D6D3CD] hover:bg-[#A8A29E]",
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-pressed={autoPlay}
            aria-label={copy.ariaAutoPlayToggle(autoPlay)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D6D3CD] bg-[#FAF9F6] px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
          >
            <span>{autoPlay ? copy.pause : copy.autoPlay}</span>
            <span
              className={cn(
                "flex h-4 w-7 items-center rounded-full p-0.5 transition-colors",
                autoPlay ? "bg-[#B45309]" : "bg-[#57534E]",
              )}
              aria-hidden="true"
            >
              <span
                className={cn(
                  "size-3 rounded-full bg-white transition-transform",
                  autoPlay && "translate-x-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
