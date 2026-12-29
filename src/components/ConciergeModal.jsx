import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile.js";
import { CONCIERGE_DISCIPLINES, CONCIERGE_DOCS } from "../data/conciergeDocs.js";

const QUICK_CHIPS = [
  { label: "List all portfolio projects", query: "List all portfolio projects" },
  { label: "Graphic Design & Branding", query: "Tell me about Graphic Design & Branding" },
  { label: "UI/UX Case Studies", query: "Tell me about UI/UX case studies" },
  { label: "Digital & Traditional Art", query: "Tell me about Paint" },
  { label: "Contact Zahra", query: "How can I contact Zahra?" },
];

function searchArchive(query) {
  const clean = String(query || "").toLowerCase().trim();
  if (!clean) return "";
  if (/^(hi+|hey+|hello+|yo+|salam)$/.test(clean)) {
    return `Welcome to ${PROFILE.name}'s Hannibal Studio. Ask about Graphic Design, UI/UX, Painting, Photography, or Contact details.`;
  }
  if (/^(thanks|thank you|thx|ty)$/.test(clean)) {
    return "You're welcome! Let me know if you want details on any project or contact link.";
  }
  const terms = clean
    .replace(/[^a-z0-9.+#/-]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);

  let best = null;
  let bestScore = 0;
  for (const doc of CONCIERGE_DOCS) {
    const hay = `${doc.title} ${doc.tags.join(" ")} ${doc.body}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (doc.tags.includes(t)) score += 3;
      else if (hay.includes(t)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = doc;
    }
  }
  if (!best) {
    return "No direct match found. Try asking about: all projects, Graphic Design, UI/UX, Paint, Photography, or Contact.";
  }
  return `${best.title}\n\n${best.body}`;
}

export function ConciergeModal() {
  const dialogRef = useRef(null);
  const logRef = useRef(null);
  const [activeTab, setActiveTab] = useState("guide");
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);

  const notifyOverlay = () => window.dispatchEvent(new Event("studio:overlay-change"));

  const openModal = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.showModal === "function") {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute("open", "");
    }
    notifyOverlay();
  };

  const closeModal = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.close === "function" && dlg.open) dlg.close();
    else dlg.removeAttribute("open");
    notifyOverlay();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) closeModal();
        else openModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  const ask = (rawQuestion) => {
    const text = String(rawQuestion || "").trim();
    if (!text) return;
    const reply = searchArchive(text);
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + "-u", role: "user", text },
      { id: Date.now() + "-b", role: "bot", text: reply },
    ]);
    setActiveTab("chat");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ask(inputValue);
    setInputValue("");
  };

  return (
    <>
      <button id="hb-ask-btn" type="button" aria-label="Open Hannibal Studio Guide" onClick={openModal}>
        <span className="hb-dot" aria-hidden="true" />
        <span>Ask Studio</span>
        <kbd>Ctrl+K</kbd>
      </button>

      <dialog
        id="hb-concierge"
        ref={dialogRef}
        data-tab={activeTab}
        aria-label="Hannibal Studio Guide"
        onClose={notifyOverlay}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        <div className="hb-cg-head">
          <div>
            <h2 className="hb-cg-title">Hannibal Studio — Dossier &amp; Guide</h2>
            <p className="hb-cg-sub">{PROFILE.name} · All 4 Desk Disciplines &amp; Local Archive</p>
          </div>
          <button type="button" className="hb-cg-close" id="hb-cg-close" aria-label="Close" onClick={closeModal}>
            ×
          </button>
        </div>

        <div className="hb-cg-tabs">
          <button
            type="button"
            className={`hb-cg-tab${activeTab === "guide" ? " active" : ""}`}
            onClick={() => setActiveTab("guide")}
          >
            About &amp; Sections
          </button>
          <button
            type="button"
            className={`hb-cg-tab${activeTab === "chat" ? " active" : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            Ask Archive
          </button>
        </div>

        <div className="hb-cg-body">
          <aside className="hb-cg-aside">
            <div className="hb-cg-bio">
              <div className="hb-cg-kicker">About the Creator</div>
              <h3 className="hb-cg-name">{PROFILE.name} ({PROFILE.handle})</h3>
              <p className="hb-cg-text">{PROFILE.bio}</p>
              <div className="hb-cg-links">
                <a href={`mailto:${PROFILE.email}`}>Email</a>
                <a href={PROFILE.behance} target="_blank" rel="noopener noreferrer">Behance ↗</a>
                <a href={PROFILE.pinterest} target="_blank" rel="noopener noreferrer">Pinterest ↗</a>
              </div>
            </div>

            <div className="hb-cg-sec-title">4 Desk Disciplines (Click to inspect)</div>
            <div className="hb-cg-grid">
              {CONCIERGE_DISCIPLINES.map((d) => (
                <button type="button" className="hb-cg-card" key={d.title} onClick={() => ask(d.query)}>
                  <strong>{d.title}</strong>
                  <span>{d.summary}</span>
                </button>
              ))}
            </div>

            <div className="hb-cg-tip">
              <strong>How to explore:</strong> Click any discipline on the 3D desk (Graphic, UI/UX, Paint, or Photography)
              to open its folder. Click any banner or image to inspect it full-screen with Back / Prev / Next controls,
              or use the Open Exhibition button for the full project page.
            </div>
          </aside>

          <div className="hb-cg-chat">
            <div className="hb-cg-log" id="hb-cg-log" ref={logRef}>
              <p className="hb-cg-text">
                Ask anything about Graphic Design, UI/UX, Painting, Photography, or contact channels:
              </p>
              <div className="hb-cg-chips">
                {QUICK_CHIPS.map((chip) => (
                  <button type="button" className="hb-cg-chip" key={chip.label} onClick={() => ask(chip.query)}>
                    {chip.label}
                  </button>
                ))}
              </div>
              {messages.map((msg) => (
                <div className={`hb-cg-msg ${msg.role}`} key={msg.id}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="hb-cg-foot">
              <form className="hb-cg-form" onSubmit={handleSubmit}>
                <input
                  className="hb-cg-input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about any project, discipline, or contact..."
                  autoComplete="off"
                />
                <button type="submit" className="hb-cg-send">Ask</button>
              </form>
              <div className="hb-cg-meta">
                <span>Instant local archive search · React + Vite</span>
                <span>Ctrl+K / Esc</span>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
