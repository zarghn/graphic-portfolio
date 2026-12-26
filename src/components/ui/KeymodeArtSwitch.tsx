"use client";

import { useRef, useEffect } from "react";
import { KEYMODE_PALETTES } from "@/data/portfolio";
import { staggerCardsIn } from "@/lib/motion/gsapHelpers";
import type { KeymodeArtDirection } from "@/types/portfolio";

interface KeymodeArtSwitchProps {
  mode: KeymodeArtDirection;
  onChange: (mode: KeymodeArtDirection) => void;
}

export function KeymodeArtSwitch({ mode, onChange }: KeymodeArtSwitchProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const tokens = KEYMODE_PALETTES[mode];

  useEffect(() => {
    if (!rowRef.current) return;
    const nodes = rowRef.current.querySelectorAll("[data-swatch]");
    const anim = staggerCardsIn(nodes);
    return () => {
      anim.kill();
    };
  }, [mode]);

  return (
    <div className="rounded-xl border border-brass/20 bg-espresso/80 p-3">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-brass">
          Keymode Art Direction
        </span>
        <div className="inline-flex rounded-full border border-brass/25 bg-black/40 p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => onChange("dark")}
            className={`rounded-full px-2.5 py-1 transition ${
              mode === "dark" ? "bg-brass text-espresso font-semibold" : "text-parchment/70 hover:text-parchment"
            }`}
          >
            Dark
          </button>
          <button
            type="button"
            onClick={() => onChange("light")}
            className={`rounded-full px-2.5 py-1 transition ${
              mode === "light" ? "bg-brass text-espresso font-semibold" : "text-parchment/70 hover:text-parchment"
            }`}
          >
            Light RTL
          </button>
        </div>
      </div>

      <div ref={rowRef} className="grid grid-cols-5 gap-1.5">
        {tokens.map((token) => (
          <div
            key={token.hex}
            data-swatch
            className="overflow-hidden rounded-lg border border-white/10"
            title={`${token.label} (${token.hex}) — ${token.role}`}
          >
            <div className="h-7 w-full" style={{ backgroundColor: token.hex }} />
            <div className="bg-black/45 px-1.5 py-1 font-mono text-[9px] text-parchment/80">
              {token.hex}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
