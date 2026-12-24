import { MessageCircle, Minus, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { useAppState } from "@/lib/app-state";
import { getLunaReply, LUNA_GREETING, LUNA_SETUP_CHIPS, LUNA_WORKSPACE_CHIPS } from "@/lib/luna-kb";

type LunaMessage = {
  id: number;
  role: "luna" | "user";
  text: string;
};

export function LunaGuide() {
  const { isRegistered } = useAppState();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<LunaMessage[]>([
    { id: 1, role: "luna", text: LUNA_GREETING },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  const chips = isRegistered ? LUNA_WORKSPACE_CHIPS : LUNA_SETUP_CHIPS;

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

  const askLuna = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const reply = getLunaReply(text, isRegistered);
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

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-testid="luna-trigger"
        aria-label="Open Luna assistant guide"
        className="fixed right-6 bottom-6 z-50 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B45309] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#92400E] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:outline-none print:hidden"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Ask Luna
      </button>
    );
  }

  return (
    <section
      aria-label="Luna Assistant Guide"
      data-testid="luna-panel"
      className="fixed right-6 bottom-6 z-50 flex max-h-[480px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#E5E2DC] bg-white shadow-2xl print:hidden"
    >
      {/* Header */}
      <header className="shrink-0 bg-[#1C1917] px-4 py-3 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#B45309]/25 text-[#F59E0B]">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-sm font-semibold">Luna · Assistant Guide</h2>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#14532D] px-2 py-0.5 text-xs font-medium text-[#86EFAC]">
                  <span className="size-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  Online
                </span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize Luna"
              className="cursor-pointer rounded-md p-1 text-[#C7C1B8] transition-colors hover:bg-[#2E2924] hover:text-white"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Luna"
              className="cursor-pointer rounded-md p-1 text-[#C7C1B8] transition-colors hover:bg-[#2E2924] hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="mt-1 text-xs text-[#C7C1B8]">
          Ask about how to use the app, where to find things, or features
        </p>
      </header>

      {/* Messages */}
      <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto bg-[#F6F5F2] p-3.5">
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <p
              className={
                m.role === "user"
                  ? "max-w-[85%] rounded-xl rounded-br-sm bg-[#1C1917] px-3 py-2 text-xs leading-relaxed text-white"
                  : "max-w-[90%] rounded-xl rounded-bl-sm border border-[#E5E2DC] bg-white px-3 py-2 text-xs leading-relaxed text-[#1C1917]"
              }
            >
              {m.text}
            </p>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Quick-reply chips */}
      <div
        className="max-h-24 shrink-0 overflow-y-auto border-t border-[#E5E2DC] bg-white px-3 py-2"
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
          placeholder="Ask Luna about navigating, features, or help..."
          aria-label="Ask Luna"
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
