"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { RiveEmblem } from "@/components/creative/RiveEmblem";
import { StudioConcierge } from "@/components/ai/StudioConcierge";

export function StudioShell() {
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const openUxProject = useCallback((index: number) => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "studio:open-ux", index },
      "*"
    );
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setConciergeOpen((prev) => !prev);
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.data && typeof e.data === "object" && e.data.type === "studio:toggle-concierge") {
        setConciergeOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-espresso">
      <iframe
        ref={frameRef}
        src="/studio.html"
        title="Graphic World — Interactive 3D Hannibal Studio"
        className="block h-full w-full border-0"
        allow="geolocation"
      />

      <motion.button
        type="button"
        onClick={() => setConciergeOpen(true)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Open Studio AI Concierge"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-brass/35 bg-espresso/85 px-3.5 py-2 text-xs font-medium text-parchment shadow-[0_14px_34px_rgba(0,0,0,0.58)] backdrop-blur-md transition hover:border-brass"
      >
        <RiveEmblem active={conciergeOpen} className="h-4 w-4" />
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase">Ask Studio</span>
        <kbd className="hidden rounded border border-brass/30 bg-black/40 px-1.5 py-0.5 font-mono text-[9px] text-brass sm:inline-block">
          ⌘K
        </kbd>
      </motion.button>

      <StudioConcierge
        open={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        onJumpToUx={openUxProject}
      />
    </div>
  );
}
