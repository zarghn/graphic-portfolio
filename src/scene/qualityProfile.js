import { QUALITY_TIERS } from "../data/studioConfig.js";

export function detectQualityProfile() {
  const params = new URLSearchParams(window.location.search);
  const forced = params.get("quality");
  if (forced && QUALITY_TIERS[forced]) {
    const t = QUALITY_TIERS[forced];
    return { ...t, dprCap: Math.min(window.devicePixelRatio || 1, t.dprCap) };
  }

  const conn = navigator.connection || {};
  const saveData = Boolean(conn.saveData) || /(^|-)(2g|3g)$/.test(conn.effectiveType || "");
  const isTouchSmall = window.matchMedia?.("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 840;
  const lowMem = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4;
  const lowCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;

  let tierKey = "high";
  if (saveData || isTouchSmall || (lowMem && lowCpu)) {
    tierKey = "low";
  } else if (lowMem || lowCpu || Math.min(window.innerWidth, window.innerHeight) < 900) {
    tierKey = "medium";
  }

  const base = QUALITY_TIERS[tierKey];
  return {
    ...base,
    dprCap: Math.min(window.devicePixelRatio || 1, base.dprCap),
  };
}
