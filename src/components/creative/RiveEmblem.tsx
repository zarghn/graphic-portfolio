"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { useRiveAmbient } from "@/hooks/useRiveAmbient";

interface RiveCanvasBadgeProps {
  src: string;
  active: boolean;
  className: string;
}

function RiveCanvasBadge({ src, active, className }: RiveCanvasBadgeProps) {
  const { RiveComponent, setActive } = useRiveAmbient({ src });

  useEffect(() => {
    setActive(active);
  }, [active, setActive]);

  return (
    <span className={`inline-block overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <RiveComponent />
    </span>
  );
}

interface RiveEmblemProps {
  active?: boolean;
  rivSrc?: string;
  className?: string;
}

export function RiveEmblem({ active = false, rivSrc, className = "h-5 w-5" }: RiveEmblemProps) {
  if (rivSrc) {
    return <RiveCanvasBadge src={rivSrc} active={active} className={className} />;
  }

  return (
    <motion.span
      aria-hidden="true"
      className={`relative inline-grid place-items-center ${className}`}
      animate={{ rotate: active ? 90 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="h-2 w-2 rounded-full bg-brass shadow-[0_0_12px_rgba(245,201,122,0.85)]" />
      <motion.span
        className="absolute inset-0 rounded-full border border-brass/50"
        animate={{ scale: active ? [1, 1.25, 1] : 1, opacity: active ? [0.7, 0.25, 0.7] : 0.45 }}
        transition={{ duration: 2.2, repeat: active ? Infinity : 0, ease: "easeInOut" }}
      />
    </motion.span>
  );
}
