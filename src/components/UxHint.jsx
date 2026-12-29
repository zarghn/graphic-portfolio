import { useEffect, useState } from "react";

export function UxHint() {
  const [compact, setCompact] = useState(() => window.innerWidth <= 640);

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth <= 640);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div id="hannibal-ux-hint" role="note">
      {compact
        ? "Tap any desk folder or open Ask Studio"
        : "Click any desk folder (Graphic \u00b7 UI/UX \u00b7 Paint \u00b7 Photo) \u00b7 Ask Studio"}
    </div>
  );
}
