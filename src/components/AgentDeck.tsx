import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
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
import { AGENT_DECK_COPY } from "@/i18n/agent-deck-data";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD_PX = 64;
const AUTO_PLAY_MS = 6500;
const WORD_REVEAL_MS = 115;

function pickVoiceForLocale(targetLang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const targetLower = targetLang.toLowerCase();
  const baseLang = targetLower.split("-")[0] ?? "en";

  const isNatural = (v: SpeechSynthesisVoice) => /natural|neural|online|google/i.test(v.name);

  // 1) Exact locale + natural/neural/Google
  const exactNatural = voices.find((v) => v.lang.toLowerCase() === targetLower && isNatural(v));
  if (exactNatural) return exactNatural;

  // 2) Exact locale
  const exact = voices.find((v) => v.lang.toLowerCase() === targetLower);
  if (exact) return exact;

  // 3) Same base language + natural
  const baseNatural = voices.find(
    (v) => v.lang.toLowerCase().startsWith(`${baseLang}-`) && isNatural(v),
  );
  if (baseNatural) return baseNatural;

  // 4) Same base language
  const baseMatch = voices.find((v) => v.lang.toLowerCase().startsWith(baseLang));
  if (baseMatch) return baseMatch;

  // 5) Fallback to en-IN natural or any English voice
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

  // Ensure voices are loaded cleanly across browsers.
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

  // Cleanup timers and speech on unmount.
  useEffect(() => {
    return () => {
      cancelSpeech();
      clearRevealTimer();
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, [cancelSpeech, clearRevealTimer]);

  // Cancel speech immediately if language changes or voice is muted.
  useEffect(() => {
    if (!voiceEnabled) {
      cancelSpeech();
    }
  }, [voiceEnabled, cancelSpeech]);

  // Word-by-word speech reveal + optional native SpeechSynthesis playback.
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
      // Show first word immediately so the bubble feels alive.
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

          // Safety timer fallback in case the browser never fires onboundary.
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

  // Auto-play progression (pauses on hover, drag, or manual toggle).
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
          50% { height: 14px; }
        }
        .sw-cursor-blink {
          animation: sw-blink 0.85s steps(1, end) infinite;
        }
        .sw-wave-bar-1 { animation: sw-bar 0.55s ease-in-out infinite; }
        .sw-wave-bar-2 { animation: sw-bar 0.55s ease-in-out 0.14s infinite; }
        .sw-wave-bar-3 { animation: sw-bar 0.55s ease-in-out 0.28s infinite; }
        .sw-wave-bar-4 { animation: sw-bar 0.55s ease-in-out 0.42s infinite; }
        @media (prefers-reduced-motion: reduce) {
          .sw-cursor-blink,
          .sw-wave-bar-1,
          .sw-wave-bar-2,
          .sw-wave-bar-3,
          .sw-wave-bar-4 {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-12">
        {/* Section header */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
            {copy.eyebrow}
          </p>
          <h2 className="font-heading mt-2 text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Control bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-[#57534E]">
            <span className="rounded-full border border-[#E5E2DC] bg-white px-3 py-1 font-semibold text-[#1C1917] tabular-nums">
              {copy.cardOf(activeIndex + 1, total)}
            </span>
            <span className="hidden text-xs text-[#78716C] sm:inline">{copy.hint}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-pressed={autoPlay}
              aria-label={copy.ariaAutoPlayToggle(autoPlay)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none",
                autoPlay
                  ? "border-[#1C1917] bg-[#1C1917] text-[#F6F5F2]"
                  : "border-[#E5E2DC] bg-white text-[#1C1917] hover:bg-[#FAF9F6]",
              )}
            >
              {autoPlay ? (
                <>
                  <Pause className="size-3.5" aria-hidden="true" />
                  {copy.pause}
                </>
              ) : (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  {copy.autoPlay}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleVoice}
              aria-pressed={voiceEnabled}
              aria-label={copy.ariaVoiceToggle(voiceEnabled)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none",
                voiceEnabled
                  ? "border-[#B45309] bg-[#B45309] text-white"
                  : "border-[#E5E2DC] bg-white text-[#1C1917] hover:bg-[#FAF9F6]",
              )}
            >
              {voiceEnabled ? (
                <>
                  <Volume2 className="size-3.5" aria-hidden="true" />
                  {copy.voiceOn}
                </>
              ) : (
                <>
                  <VolumeX className="size-3.5" aria-hidden="true" />
                  {copy.muted}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Stacked Deck Stage */}
        <div
          className="relative mt-6 pb-8 outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F5F2]"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.ariaDeck}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative mx-auto min-h-[370px] max-w-3xl sm:min-h-[300px]">
            {/* Peeking background cards */}
            {[3, 2, 1].map((offset) => {
              const idx = (activeIndex + offset) % total;
              const card = cards[idx] ?? cards[0];
              const translateY = offset * 10;
              const scale = 1 - offset * 0.035;
              const opacity = offset === 1 ? 0.85 : offset === 2 ? 0.6 : 0.35;
              return (
                <div
                  key={`${card.id}-peek-${offset}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl border border-[#E5E2DC] bg-white shadow-sm transition-transform duration-300"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    opacity,
                    zIndex: 10 - offset,
                  }}
                />
              );
            })}

            {/* Active front card */}
            <article
              key={`${activeCard.id}-${lang}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className={cn(
                "relative z-20 flex min-h-[370px] cursor-grab flex-col items-center gap-6 rounded-3xl border border-[#E5E2DC] bg-white p-6 shadow-md select-none active:cursor-grabbing sm:min-h-[300px] sm:flex-row sm:items-center sm:p-8",
                !isDragging && "transition-all duration-200 ease-out",
              )}
              style={{
                touchAction: "pan-y",
                transform:
                  exitDirection === "left"
                    ? "translateX(-48px) rotate(-3deg) scale(0.97)"
                    : exitDirection === "right"
                      ? "translateX(48px) rotate(3deg) scale(0.97)"
                      : `translateX(${dragX}px) rotate(${dragX * 0.035}deg)`,
                opacity: exitDirection ? 0.2 : 1,
              }}
            >
              {/* Robot illustration */}
              <AgentRobotArt
                id={activeCard.id}
                active={exitDirection === null}
                speaking={isSpeaking}
              />

              {/* Speech & details */}
              <div className="flex min-w-0 flex-1 flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold tracking-wide text-[#B45309] uppercase">
                    {activeCard.badge}
                  </span>

                  {isSpeaking && (
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#B45309]/30 bg-[#FEF3C7]/60 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]"
                      aria-live="polite"
                    >
                      <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                        <span className="sw-wave-bar-1 w-0.5 rounded-full bg-[#B45309]" />
                        <span className="sw-wave-bar-2 w-0.5 rounded-full bg-[#B45309]" />
                        <span className="sw-wave-bar-3 w-0.5 rounded-full bg-[#B45309]" />
                        <span className="sw-wave-bar-4 w-0.5 rounded-full bg-[#B45309]" />
                      </span>
                      {copy.speaking}
                    </span>
                  )}
                </div>

                <h3 className="font-heading mt-2.5 text-2xl leading-tight font-semibold tracking-[-0.02em] text-[#1C1917]">
                  {activeCard.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#78716C]">{activeCard.role}</p>

                {/* Vintage speech bubble */}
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
                  className="relative mt-4 min-h-[112px] cursor-pointer rounded-2xl border border-[#E5E2DC] bg-[#F6F5F2] p-4 text-[15px] leading-relaxed text-[#1C1917] transition-colors hover:border-[#B45309]/40 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none sm:text-base"
                  aria-live="polite"
                >
                  <span
                    className="pointer-events-none absolute top-1/2 -left-2 hidden size-3.5 -translate-y-1/2 rotate-45 border-b border-l border-[#E5E2DC] bg-[#F6F5F2] sm:block"
                    aria-hidden="true"
                  />
                  <p>
                    {visibleText}
                    {isRevealing && (
                      <span
                        className="sw-cursor-blink ml-1 inline-block h-4 w-[2px] bg-[#B45309] align-middle"
                        aria-hidden="true"
                      />
                    )}
                  </p>
                </div>

                {/* Subtle replay trigger when finished */}
                {!isRevealing && (
                  <div className="mt-2.5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#78716C] transition-colors hover:bg-[#F6F5F2] hover:text-[#1C1917] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
                    >
                      <RotateCcw className="size-3.5" aria-hidden="true" />
                      {copy.replay}
                    </button>
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>

        {/* Navigation footer: Prev / 7 dots / Next */}
        <div className="mt-2 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white px-4 py-2 text-sm font-semibold text-[#1C1917] shadow-sm transition-colors hover:bg-[#FAF9F6] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            {copy.prev}
          </button>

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
                    "h-2.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:outline-none",
                    isCurrent ? "w-7 bg-[#B45309]" : "w-2.5 bg-[#D6D3CD] hover:bg-[#A8A29E]",
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-sm font-semibold text-[#F6F5F2] shadow-sm transition-colors hover:bg-[#292524] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
          >
            {copy.next}
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
