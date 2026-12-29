import { useEffect, useRef, useState } from "react";
import { CONTACT_CHANNELS } from "../data/contactChannels.js";

function CornerOrnament({ position }) {
  return (
    <span className={`hb-orn hb-orn-${position}`} aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 58 V10 C4 6.5 6.5 4 10 4 H58" />
        <path d="M10 46 V15 C10 12 12 10 15 10 H46" />
        <path d="M10 10 C18 10 22 15 20 22 C18.5 27 13 27 12.5 22.5 C12 19 15.5 17 17.5 19" />
        <path d="M22 10 C28 10 31 14 34 10" />
        <path d="M10 22 C10 28 14 31 10 34" />
        <circle cx="15" cy="15" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="38" cy="10" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="10" cy="38" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

function KickerScroll({ flip = false }) {
  return (
    <svg className={`hb-kicker-scroll${flip ? " flip" : ""}`} viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" aria-hidden="true">
      <path d="M2 6 H26 C31 6 33 2 29 2 C26 2 25 5 28 6 C25 7 26 10 29 10 C33 10 31 6 38 6" />
    </svg>
  );
}

function MenuDivider() {
  return (
    <svg className="hb-div-svg" viewBox="0 0 320 18" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <line x1="8" y1="9" x2="142" y2="9" opacity="0.5" />
      <line x1="178" y1="9" x2="312" y2="9" opacity="0.5" />
      <circle cx="8" cy="9" r="1.8" fill="currentColor" stroke="none" opacity="0.65" />
      <circle cx="312" cy="9" r="1.8" fill="currentColor" stroke="none" opacity="0.65" />
      <path d="M160 3 L167 9 L160 15 L153 9 Z" opacity="0.88" />
      <path d="M142 9 C146 5 149 5 153 9 C149 13 146 13 142 9 Z" opacity="0.55" />
      <path d="M178 9 C174 5 171 5 167 9 C171 13 174 13 178 9 Z" opacity="0.55" />
    </svg>
  );
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } catch (_) {}
  document.body.removeChild(ta);
}

export function ContactModal() {
  const dialogRef = useRef(null);
  const toastTimerRef = useRef(null);
  const [toastMsg, setToastMsg] = useState("");

  const notifyOverlay = () => window.dispatchEvent(new Event("studio:overlay-change"));

  const openDialog = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.showModal === "function") {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute("open", "");
    }
    notifyOverlay();
  };

  const closeDialog = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.close === "function" && dlg.open) dlg.close();
    else dlg.removeAttribute("open");
    notifyOverlay();
  };

  useEffect(() => {
    const trigger = document.getElementById("contact-toggle");
    if (!trigger) return;
    trigger.addEventListener("click", openDialog);
    return () => trigger.removeEventListener("click", openDialog);
  }, []);

  const handleCopy = async (channel) => {
    await copyToClipboard(channel.copyVal);
    setToastMsg(`Copied ${channel.name}: ${channel.copyVal}`);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2200);
  };

  return (
    <dialog
      id="contact-dialog"
      ref={dialogRef}
      aria-labelledby="ct-title"
      onClose={notifyOverlay}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeDialog();
      }}
    >
      <header className="hb-ct-topbar">
        <span>HANNIBAL ATELIER // CONTACT</span>
        <button className="hb-ct-close-top" type="button" aria-label="Close contact" onClick={closeDialog}>
          × CLOSE
        </button>
      </header>

      <div className="hb-ct-stage">
        <section className="hb-coded-menu" aria-label="Contact menu">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <div className="hb-menu-head">
            <div className="hb-menu-kicker-row">
              <KickerScroll />
              <span className="hb-menu-kicker">LE MENU — CONTACT</span>
              <KickerScroll flip />
            </div>
            <h2 className="hb-menu-title" id="ct-title">Let’s talk.</h2>
            <p className="hb-menu-sub">
              Every card is a door — open the channel, or copy the details and send me a note.
            </p>
            <MenuDivider />
          </div>

          <ol className="hb-menu-list" id="ct-grid">
            {CONTACT_CHANNELS.map((c) => {
              const extProps = c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {};
              return (
                <li className="hb-menu-row" key={c.no}>
                  <span className="hb-row-no">{c.no}</span>
                  <div className="hb-row-main">
                    <div className="hb-row-course">{c.course}</div>
                    <a className="hb-row-name" href={c.href} {...extProps}>
                      {c.name}
                    </a>
                    <div className="hb-row-val">{c.display}</div>
                  </div>
                  <div className="hb-row-actions">
                    <a className="hb-row-arrow" href={c.href} {...extProps} aria-label={`Open ${c.name}`}>
                      ↗
                    </a>
                    <div className="hb-row-links">
                      <a href={c.href} {...extProps}>OPEN</a>
                      <span className="hb-row-sep" aria-hidden="true">|</span>
                      <button type="button" className="hb-row-copy" onClick={() => handleCopy(c)}>
                        COPY
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="hb-portrait-col" aria-label="Studio Host">
          <img
            className="hb-portrait-png"
            src="/assets/contact-portrait.png"
            alt="Zahra Qorbany — Hannibal Atelier Host"
            loading="lazy"
          />
          <div className="hb-portrait-shadow" aria-hidden="true" />
        </aside>
      </div>

      <div className={`ct-status${toastMsg ? " show" : ""}`} id="ct-status" role="status" aria-live="polite">
        {toastMsg}
      </div>
    </dialog>
  );
}
