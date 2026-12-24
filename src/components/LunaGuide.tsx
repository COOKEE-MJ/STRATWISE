import {
  Compass,
  Maximize2,
  MessageCircle,
  Minimize2,
  Minus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import {
  getLunaReply,
  LUNA_GREETINGS,
  LUNA_SETUP_CHIPS_BY_LANG,
  LUNA_WORKSPACE_CHIPS_BY_LANG,
} from "@/lib/luna-kb";
import { dispatchReplayScreenTour } from "@/lib/tourState";
import { cn } from "@/lib/utils";

type LunaMessage = {
  id: number;
  role: "luna" | "user";
  text: string;
};

type WindowSize = { width: number; height: number };

const DEFAULT_SIZE: WindowSize = { width: 360, height: 480 };
const MIN_WIDTH = 320;
const MIN_HEIGHT = 360;
const MAX_WIDTH_CAP = 920;
const MAX_HEIGHT_CAP = 780;
const STORAGE_KEY = "stratwise:luna-window:v1";
const TRIGGER_POSITION_STORAGE_KEY = "stratwise:luna-trigger-position:v1";
const TRIGGER_EDGE_MARGIN = 12;
const TRIGGER_DRAG_THRESHOLD = 5;

type TriggerPosition = { x: number; y: number };

function readTriggerPosition(): TriggerPosition | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(TRIGGER_POSITION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<TriggerPosition>;
    return typeof parsed.x === "number" && typeof parsed.y === "number"
      ? { x: parsed.x, y: parsed.y }
      : null;
  } catch {
    return null;
  }
}

function writeTriggerPosition(position: TriggerPosition): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TRIGGER_POSITION_STORAGE_KEY, JSON.stringify(position));
  } catch {
    // Ignore storage errors in private mode.
  }
}

function clampTriggerPosition(
  position: TriggerPosition,
  triggerWidth: number,
  triggerHeight: number,
): TriggerPosition {
  if (typeof window === "undefined") return position;
  return {
    x: Math.max(
      TRIGGER_EDGE_MARGIN,
      Math.min(window.innerWidth - triggerWidth - TRIGGER_EDGE_MARGIN, position.x),
    ),
    y: Math.max(
      TRIGGER_EDGE_MARGIN,
      Math.min(window.innerHeight - triggerHeight - TRIGGER_EDGE_MARGIN, position.y),
    ),
  };
}

function getMaxSize(): WindowSize {
  if (typeof window === "undefined") {
    return { width: MAX_WIDTH_CAP, height: MAX_HEIGHT_CAP };
  }
  return {
    width: Math.max(MIN_WIDTH, Math.min(MAX_WIDTH_CAP, window.innerWidth - 48)),
    height: Math.max(MIN_HEIGHT, Math.min(MAX_HEIGHT_CAP, window.innerHeight - 96)),
  };
}

function clampSize(size: WindowSize): WindowSize {
  const max = getMaxSize();
  return {
    width: Math.max(MIN_WIDTH, Math.min(max.width, Math.round(size.width))),
    height: Math.max(MIN_HEIGHT, Math.min(max.height, Math.round(size.height))),
  };
}

function readWindowPrefs(): { size: WindowSize; maximized: boolean } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<{
      width: number;
      height: number;
      maximized: boolean;
    }>;
    const width = typeof parsed.width === "number" ? parsed.width : DEFAULT_SIZE.width;
    const height = typeof parsed.height === "number" ? parsed.height : DEFAULT_SIZE.height;
    return {
      size: clampSize({ width, height }),
      maximized: parsed.maximized === true,
    };
  } catch {
    return null;
  }
}

function writeWindowPrefs(size: WindowSize, maximized: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ width: size.width, height: size.height, maximized }),
    );
  } catch {
    // Ignore storage errors in private mode.
  }
}

export function LunaGuide() {
  const { lang, t } = useLanguage();
  const { isRegistered } = useAppState();
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [size, setSize] = useState<WindowSize>(DEFAULT_SIZE);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<LunaMessage[]>([
    { id: 1, role: "luna", text: LUNA_GREETINGS[lang] },
  ]);
  const [triggerPosition, setTriggerPosition] = useState<TriggerPosition | null>(null);
  const [isDraggingTrigger, setIsDraggingTrigger] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const suppressTriggerClickRef = useRef(false);
  const triggerDragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  const chips = isRegistered ? LUNA_WORKSPACE_CHIPS_BY_LANG[lang] : LUNA_SETUP_CHIPS_BY_LANG[lang];

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0]?.id === 1
        ? [{ id: 1, role: "luna", text: LUNA_GREETINGS[lang] }]
        : prev,
    );
  }, [lang]);

  // Hydrate saved window prefs after mount to stay SSR-safe.
  useEffect(() => {
    const saved = readWindowPrefs();
    if (saved) {
      setSize(saved.size);
      setMaximized(saved.maximized);
    }
  }, []);

  useEffect(() => {
    writeWindowPrefs(size, maximized);
  }, [size, maximized]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const rect = triggerRef.current?.getBoundingClientRect();
      const width = rect?.width ?? 132;
      const height = rect?.height ?? 44;
      const saved = readTriggerPosition();
      const position =
        saved ??
        ({
          x: window.innerWidth - width - TRIGGER_EDGE_MARGIN,
          y: window.innerHeight - height - TRIGGER_EDGE_MARGIN,
        } satisfies TriggerPosition);
      setTriggerPosition(clampTriggerPosition(position, width, height));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      const width = rect?.width ?? 132;
      const height = rect?.height ?? 44;
      setTriggerPosition((current) => {
        if (!current) return current;
        const next = clampTriggerPosition(current, width, height);
        writeTriggerPosition(next);
        return next;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const onTriggerPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    suppressTriggerClickRef.current = false;
    const rect = e.currentTarget.getBoundingClientRect();
    triggerDragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    };
    suppressTriggerClickRef.current = false;
    setIsDraggingTrigger(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onTriggerPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = triggerDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    e.preventDefault();
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.hypot(dx, dy) >= TRIGGER_DRAG_THRESHOLD) {
      drag.moved = true;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const next = clampTriggerPosition(
      { x: drag.originX + dx, y: drag.originY + dy },
      rect.width,
      rect.height,
    );
    setTriggerPosition(next);
  };

  const onTriggerPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = triggerDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    triggerDragRef.current = null;
    suppressTriggerClickRef.current = drag.moved;
    setIsDraggingTrigger(false);
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const next = clampTriggerPosition(
      { x: drag.originX + dx, y: drag.originY + dy },
      rect.width,
      rect.height,
    );
    writeTriggerPosition(next);
    setTriggerPosition(next);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onTriggerPointerCancel = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (triggerDragRef.current?.pointerId !== e.pointerId) return;
    triggerDragRef.current = null;
    suppressTriggerClickRef.current = true;
    setIsDraggingTrigger(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const askLuna = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const reply = getLunaReply(text, isRegistered, lang);
    setMessages((prev) => {
      const nextId = (prev.at(-1)?.id ?? 0) + 1;
      return [
        ...prev,
        { id: nextId, role: "user", text },
        { id: nextId + 1, role: "luna", text: reply },
      ];
    });
    setDraft("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askLuna(draft);
  };

  const toggleMaximize = () => {
    if (maximized) {
      setMaximized(false);
      setSize(clampSize(DEFAULT_SIZE));
    } else {
      setMaximized(true);
    }
  };

  const getActiveSize = useCallback((): WindowSize => {
    if (panelRef.current) {
      const rect = panelRef.current.getBoundingClientRect();
      return clampSize({ width: rect.width, height: rect.height });
    }
    return maximized ? getMaxSize() : size;
  }, [maximized, size]);

  const onResizePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const current = getActiveSize();
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startW: current.width,
      startH: current.height,
    };
    if (maximized) {
      setSize(current);
      setMaximized(false);
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onResizePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    // Anchored bottom-right: moving pointer left increases width, up increases height.
    const nextW = drag.startW + (drag.startX - e.clientX);
    const nextH = drag.startH + (drag.startY - e.clientY);
    setSize(clampSize({ width: nextW, height: nextH }));
  };

  const onResizePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === e.pointerId) {
      dragRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const onResizeKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 64 : 24;
    let deltaW = 0;
    let deltaH = 0;
    if (e.key === "ArrowLeft") deltaW = step;
    else if (e.key === "ArrowRight") deltaW = -step;
    else if (e.key === "ArrowUp") deltaH = step;
    else if (e.key === "ArrowDown") deltaH = -step;
    else return;

    e.preventDefault();
    const base = maximized ? getActiveSize() : size;
    if (maximized) setMaximized(false);
    setSize(clampSize({ width: base.width + deltaW, height: base.height + deltaH }));
  };

  if (!open) {
    const triggerStyle = triggerPosition
      ? { left: `${triggerPosition.x}px`, top: `${triggerPosition.y}px` }
      : undefined;
    return (
      <button
        ref={triggerRef}
        type="button"
        onPointerDown={onTriggerPointerDown}
        onPointerMove={onTriggerPointerMove}
        onPointerUp={onTriggerPointerUp}
        onPointerCancel={onTriggerPointerCancel}
        onClick={() => {
          if (suppressTriggerClickRef.current) {
            suppressTriggerClickRef.current = false;
            return;
          }
          setOpen(true);
        }}
        data-testid="luna-trigger"
        data-tour="luna-trigger"
        aria-label="Open Luna assistant guide"
        style={triggerStyle}
        className={cn(
          "fixed z-50 inline-flex touch-none items-center gap-2 rounded-full bg-[#B45309] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#92400E] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:outline-none print:hidden",
          triggerPosition ? "" : "right-6 bottom-6",
          isDraggingTrigger
            ? "cursor-grabbing shadow-[0_12px_30px_rgba(28,25,23,0.24)]"
            : "cursor-grab shadow-lg",
        )}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {t("luna.askLuna")}
      </button>
    );
  }

  const panelStyle = maximized
    ? {
        width: "min(920px, calc(100vw - 48px))",
        height: "min(780px, calc(100vh - 96px))",
      }
    : {
        width: `min(${size.width}px, calc(100vw - 32px))`,
        height: `min(${size.height}px, calc(100vh - 64px))`,
      };

  return (
    <section
      ref={panelRef}
      aria-label="Luna Assistant Guide"
      data-testid="luna-panel"
      data-maximized={maximized}
      style={panelStyle}
      className="fixed right-6 bottom-6 z-50 flex flex-col overflow-hidden rounded-xl border border-[#E5E2DC] bg-white shadow-2xl print:hidden"
    >
      {/* Top-left cursor & keyboard resize handle */}
      <div
        role="separator"
        tabIndex={0}
        aria-label="Resize Luna window (use arrow keys; hold Shift for larger steps)"
        data-testid="luna-resize-handle"
        onPointerDown={onResizePointerDown}
        onPointerMove={onResizePointerMove}
        onPointerUp={onResizePointerUp}
        onPointerCancel={onResizePointerUp}
        onKeyDown={onResizeKeyDown}
        title="Drag to resize or use arrow keys"
        className="absolute top-0 left-0 z-20 flex size-5 cursor-nwse-resize touch-none items-center justify-center rounded-br-md text-[#C7C1B8] transition-colors hover:bg-[#2E2924] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:outline-none"
      >
        <span className="size-2 border-t-2 border-l-2 border-current" aria-hidden="true" />
      </div>

      {/* Header */}
      <header className="shrink-0 bg-[#1C1917] px-4 py-3 pl-6 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#B45309]/25 text-[#F59E0B]">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-sm font-semibold">{t("luna.title")}</h2>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#14532D] px-2 py-0.5 text-xs font-medium text-[#86EFAC]">
                  <span className="size-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  {t("luna.online")}
                </span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={toggleMaximize}
              data-testid="luna-maximize-button"
              aria-label={maximized ? "Restore Luna window" : "Maximize Luna window"}
              title={maximized ? "Restore Luna window" : "Maximize Luna window"}
              className="cursor-pointer rounded-md p-1 text-[#C7C1B8] transition-colors hover:bg-[#2E2924] hover:text-white"
            >
              {maximized ? (
                <Minimize2 className="size-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="size-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize Luna"
              title="Minimize to Ask Luna pill"
              className="cursor-pointer rounded-md p-1 text-[#C7C1B8] transition-colors hover:bg-[#2E2924] hover:text-white"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Luna"
              title="Close Luna"
              className="cursor-pointer rounded-md p-1 text-[#C7C1B8] transition-colors hover:bg-[#2E2924] hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="text-xs text-[#C7C1B8]">{t("luna.subtitle")}</p>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              dispatchReplayScreenTour();
            }}
            data-testid="luna-replay-tour"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-[#3D3630] bg-[#241F1B] px-2 py-0.5 text-[11px] font-medium text-[#FDE68A] transition-colors hover:bg-[#2F2924] hover:text-white"
          >
            <Compass className="size-3" aria-hidden="true" />
            {t("luna.replayTour")}
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#F6F5F2] p-4">
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <p
              className={cn(
                "leading-relaxed",
                maximized ? "text-sm" : "text-xs",
                m.role === "user"
                  ? "max-w-[85%] rounded-xl rounded-br-sm bg-[#1C1917] px-3.5 py-2 text-white"
                  : "max-w-[90%] rounded-xl rounded-bl-sm border border-[#E5E2DC] bg-white px-3.5 py-2 text-[#1C1917]",
              )}
            >
              {m.text}
            </p>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Quick-reply chips */}
      <div
        className={cn(
          "shrink-0 overflow-y-auto border-t border-[#E5E2DC] bg-white px-3 py-2",
          maximized ? "max-h-32" : "max-h-24",
        )}
        data-testid="luna-chips"
      >
        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => askLuna(chip)}
              className="cursor-pointer rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#44403C] transition-colors hover:border-[#B45309]/50 hover:bg-[#FEF3C7] hover:text-[#92400E]"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="flex shrink-0 items-center gap-2 border-t border-[#E5E2DC] bg-white px-3 py-2.5"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t("luna.placeholder")}
          aria-label={t("luna.askLuna")}
          className="h-9 min-w-0 flex-1 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#B45309] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send message to Luna"
          className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#B45309] text-white transition-colors hover:bg-[#92400E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="size-3.5" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
