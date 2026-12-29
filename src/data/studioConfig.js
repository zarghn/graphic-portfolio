export const QUALITY_TIERS = {
  low: {
    tier: "low",
    isLow: true,
    dprCap: 1.0,
    shadows: false,
    antialias: false,
    canvasScale: 0.5,
  },
  medium: {
    tier: "medium",
    isLow: false,
    dprCap: 1.5,
    shadows: true,
    antialias: true,
    canvasScale: 0.75,
  },
  high: {
    tier: "high",
    isLow: false,
    dprCap: 2.0,
    shadows: true,
    antialias: true,
    canvasScale: 1.0,
  },
};

export const ASSET_LOADER_CONFIG = {
  dracoDecoderPath: "/assets/decoders/draco/",
  basisTranscoderPath: "/assets/decoders/basis/",
};
