import * as THREE from "three";

export interface GpuTier {
  lite: boolean;
  maxPixelRatio: number;
  maxAnisotropy: number;
  shadowMapSize: number;
}

export function detectGpuTier(): GpuTier {
  if (typeof window === "undefined") {
    return { lite: false, maxPixelRatio: 1.5, maxAnisotropy: 8, shadowMapSize: 2048 };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const slowNet =
    Boolean(nav.connection?.saveData) ||
    /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? "");
  const smallTouch =
    window.matchMedia("(pointer: coarse)").matches &&
    Math.min(window.screen.width, window.screen.height) < 820;
  const lowMem = Boolean(nav.deviceMemory && nav.deviceMemory <= 4);

  const lite = slowNet || smallTouch || lowMem;
  return {
    lite,
    maxPixelRatio: lite ? 1.5 : 2,
    maxAnisotropy: lite ? 4 : 16,
    shadowMapSize: lite ? 1024 : 2048,
  };
}

// Frame-rate independent exponential damping
export function damp(current: number, target: number, lambda: number, dt: number): number {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function computeBudgetedDpr(width: number, height: number, lite: boolean): number {
  const budget = lite ? 2_200_000 : 4_200_000;
  const ratioCap = Math.max(1, Math.sqrt(budget / Math.max(1, width * height)));
  const nativeDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  return Math.min(nativeDpr, lite ? 1.5 : 2, ratioCap);
}
