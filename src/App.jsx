import { useEffect, useRef, useState } from "react";
import { LIGHTING_PRESETS, MODE_EXTRA } from "./data/lightingPresets.js";
import { exposeThreeGlobal } from "./scene/threeRuntime.js";
import { detectQualityProfile } from "./scene/qualityProfile.js";
import { createAssetLoader } from "./scene/assetLoader.js";
import { createRenderController } from "./scene/renderController.js";
import { initStudioCore } from "./scene/studioCore.js";
import { initArtHelpers } from "./ui/artHelper.js";
import { initLightbox } from "./ui/lightbox.js";
import { Preloader } from "./components/Preloader.jsx";
import { ContactModal } from "./components/ContactModal.jsx";
import { ConciergeModal } from "./components/ConciergeModal.jsx";
import { UxHint } from "./components/UxHint.jsx";

export default function App() {
  const bootedRef = useRef(false);
  const [progress, setProgress] = useState({ percent: 8, label: "Booting React & 3D studio..." });

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    const updateProgress = (nextPct, nextLabel) => {
      setProgress((prev) => ({
        percent: Math.max(prev.percent, Math.min(100, Math.round(nextPct))),
        label: nextLabel || prev.label,
      }));
    };

    const fallbackTimer = setTimeout(() => updateProgress(100, "Ready"), 7000);

    const THREE = exposeThreeGlobal();
    const quality = detectQualityProfile();
    const renderController = createRenderController();
    const assetLoader = createAssetLoader(updateProgress);

    initArtHelpers();
    initLightbox();

    // Lazy-load UI/UX exhibitions strictly on click
    let uiuxReady = null;
    const loadUiuxModule = () => {
      if (!uiuxReady) {
        uiuxReady = import("./ui/exhibitions/uiux/index.js").then((mod) => {
          window.openUxExhibit = undefined;
          mod.mountUiuxExhibitions();
        });
      }
      return uiuxReady;
    };

    window.openUxExhibit = async (idx) => {
      await loadUiuxModule();
      if (typeof window.openUxExhibit === "function") {
        return window.openUxExhibit(idx);
      }
    };

    // Lazy-load secondary exhibition modules after initial boot
    let secondaryLoaded = false;
    const loadExhibitionChunks = () => {
      if (secondaryLoaded) return;
      secondaryLoaded = true;
      Promise.all([
        import("./ui/exhibitions/campaigns/index.js").then((m) => m.mountCampaignExhibitions()),
        import("./ui/exhibitions/paint/index.js").then((m) => m.mountPaintExhibition()),
        import("./ui/exhibitions/photography/index.js").then((m) => m.mountPhotographyExhibition()),
      ]).catch((err) => console.warn("[Hannibal] Lazy exhibition chunk error:", err));
    };

    initStudioCore({
      THREE,
      quality,
      assetLoader,
      renderController,
      lightingPresets: LIGHTING_PRESETS,
      modeExtra: MODE_EXTRA,
      onProgress: (pct, msg) => {
        updateProgress(pct, msg);
        if (pct >= 100) {
          clearTimeout(fallbackTimer);
          if ("requestIdleCallback" in window) {
            window.requestIdleCallback(loadExhibitionChunks, { timeout: 1500 });
          } else {
            setTimeout(loadExhibitionChunks, 250);
          }
        }
      },
    });

    window.addEventListener("pointerdown", loadExhibitionChunks, { once: true, passive: true });

    window.__HANNIBAL_STUDIO__ = {
      quality,
      assetLoader,
      renderController,
      dispose: () => {
        renderController.dispose();
        assetLoader.dispose();
      },
    };
  }, []);

  return (
    <>
      <Preloader percent={progress.percent} label={progress.label} />
      <ContactModal />
      <ConciergeModal />
      <UxHint />
    </>
  );
}
