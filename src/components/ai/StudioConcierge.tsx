"use client";

import { useState, useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CornerDownLeft, X } from "lucide-react";
import { RiveEmblem } from "@/components/creative/RiveEmblem";
import { KeymodeArtSwitch } from "@/components/ui/KeymodeArtSwitch";
import { modalFade } from "@/lib/motion/transitions";
import type { KeymodeArtDirection } from "@/types/portfolio";

interface StudioConciergeProps {
  open: boolean;
  onClose: () => void;
  onJumpToUx?: (index: number) => void;
}

const SUGGESTIONS = [
  "سلام! لیست همه پروژه‌ها رو بگو",
  "پروژه‌های گرافیکی و برندینگ چیا هستن؟",
  "Compare Keymode's dark & light art directions",
  "Tell me about Paint & Photography",
];

export function StudioConcierge({ open, onClose, onJumpToUx }: StudioConciergeProps) {
  const [previewArt, setPreviewArt] = useState<KeymodeArtDirection>("dark");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, append, status } = useChat({
    api: "/api/concierge",
    streamProtocol: "text",
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, busy]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label="Studio RAG Concierge"
            {...modalFade}
            className="flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-brass/35 bg-espresso text-parchment shadow-[0_40px_110px_rgba(0,0,0,0.88)]"
          >
            <header className="flex items-center justify-between border-b border-brass/20 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <RiveEmblem active={busy} />
                <div>
                  <h2 className="font-serif text-base font-semibold leading-none text-parchment">
                    Studio Concierge
                  </h2>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-parchment/55">
                    All Projects · FA / EN · RAG + OpenAI
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close concierge"
                className="grid h-8 w-8 place-items-center rounded-full border border-brass/25 text-parchment/75 transition hover:border-brass hover:text-parchment"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-parchment/75">
                    Ask in English or Persian about any project across Graphic Design, UI/UX,
                    Digital &amp; Traditional Painting, Photography, tech stack, or contact info.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        dir="auto"
                        onClick={() => void append({ role: "user", content: prompt })}
                        className="rounded-full border border-brass/25 bg-white/[0.03] px-3 py-1.5 text-xs text-parchment/85 transition hover:border-brass hover:bg-brass/10"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                  <KeymodeArtSwitch mode={previewArt} onChange={setPreviewArt} />
                </div>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    dir="auto"
                    className={`rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "ml-8 border border-brass/30 bg-brass/15 text-parchment"
                        : "mr-6 border border-white/10 bg-white/[0.03] text-parchment/90"
                    }`}
                  >
                    {m.content}
                  </div>
                ))
              )}

              {busy && (
                <p className="font-mono text-[11px] tracking-wider text-brass/80">
                  Retrieving archive context...
                </p>
              )}
            </div>

            <footer className="border-t border-brass/20 bg-black/30 px-4 py-3">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  dir="auto"
                  value={input}
                  onChange={handleInputChange}
                  placeholder="سلام! درباره هر پروژه‌ای بپرس (Graphic, UI/UX, Paint, Photo)..."
                  className="h-10 flex-1 rounded-xl border border-brass/25 bg-black/45 px-3.5 text-sm text-parchment placeholder:text-parchment/40 focus:border-brass focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brass px-3.5 text-xs font-semibold text-espresso transition hover:brightness-110 disabled:opacity-45"
                >
                  <span>Ask</span>
                  <CornerDownLeft className="h-3.5 w-3.5" />
                </button>
              </form>

              {onJumpToUx && (
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-parchment/55">
                  <span className="font-mono">Press ⌘K / Ctrl+K anytime</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToUx(0);
                    }}
                    className="inline-flex items-center gap-1 font-mono text-brass hover:underline"
                  >
                    Open Keymode Case Study
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </footer>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
