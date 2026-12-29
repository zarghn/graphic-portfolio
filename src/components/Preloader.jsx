import { useEffect, useState } from "react";

export function Preloader({ percent, label }) {
  const [phase, setPhase] = useState("visible");

  useEffect(() => {
    if (percent < 100) return;
    const t1 = setTimeout(() => setPhase("fading"), 180);
    const t2 = setTimeout(() => setPhase("gone"), 640);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [percent]);

  if (phase === "gone") return null;

  return (
    <div
      id="hb-preloader"
      className={phase === "fading" ? "is-hidden" : ""}
      role="status"
      aria-live="polite"
      aria-label="Loading Hannibal Studio"
    >
      <div className="hb-pre-card">
        <div className="hb-pre-brand">HANNIBAL ATELIER</div>
        <div className="hb-pre-track">
          <div className="hb-pre-bar" id="hb-pre-bar" style={{ width: `${percent}%` }} />
        </div>
        <div className="hb-pre-meta">
          <span id="hb-pre-label">{label}</span>
          <span id="hb-pre-pct">{percent}%</span>
        </div>
      </div>
    </div>
  );
}
