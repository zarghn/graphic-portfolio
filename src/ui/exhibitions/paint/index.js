let mounted = false;
export function mountPaintExhibition() {
  if (mounted) return;
  mounted = true;
(() => {
  "use strict";
  const DIGITAL_WORKS = [
    { file: "Untitled_Artwork.webp", title: "Crimson Gaze",    medium: "DIGITAL IMPASTO", dims: "2048 × 1661 PX", palette: ["#130808","#502222","#321413","#E3ADA3","#B58980","#59312F"] },
    { file: "page-two.webp",           title: "Passing Figure",  medium: "DIGITAL STUDY",   dims: "1269 × 2048 PX", palette: ["#120B09","#514944","#36302C","#6C332D","#4A1C18","#796E69"] },
    { file: "IMG_0722.webp",         title: "Window Study",    medium: "MONOCHROME INK",  dims: "1430 × 2048 PX", palette: ["#EAEAEA","#414141","#9C9C9C","#FFFFFF","#C8C8C8","#2A2A2A"] },
    { file: "background.webp",          title: "Red Glasses",     medium: "PORTRAIT STUDY",  dims: "945 × 2048 PX",  palette: ["#8D0606","#110303","#CE9E47","#482218","#B91C1C","#490606"] },
    { file: "last.webp",             title: "The Familiar",    medium: "DIGITAL OIL",     dims: "1430 × 2048 PX", palette: ["#2C2925","#2F1A12","#120D09","#4E3425","#402B20","#B3977E"] },
    { file: "IMG_0616.webp",         title: "Ember Tree",      medium: "ATMOSPHERIC ART", dims: "1447 × 2048 PX", palette: ["#1A0A08","#92292E","#550E0C","#830F0E","#77716D","#7A4342"] },
    { file: "IMG_0536.webp",         title: "House at Dusk",   medium: "LANDSCAPE STUDY", dims: "2048 × 1447 PX", palette: ["#2E201A","#7F5B3C","#4F3928","#684E36","#3D2A1F","#9F6E40"] }
  ];

  // Add only your own real work here (one object per piece), then put the files in assets/traditional-art/.
  // { file: "name.webp", title: "...", category: "dry"|"wet"|"oil", medium: "...", paper: "...", year: "YYYY",
  //   desc: "short description", paper: "optional", tech: "optional", swatches: [{ name: "...", css: "#aaa" }] (optional) }
  const TRAD_WORKS = [
    { file: "a-beautiful-curse.webp", title: "A Beautiful Curse", category: "dry", medium: "Pencil / charcoal on paper", year: "2026",
      desc: "Not every monster is born from darkness. Some simply learn to embrace the parts of themselves the world refuses to understand." },
    { file: "the-weight-of-silence.webp", title: "The Weight of Silence", category: "dry", medium: "Pencil / charcoal on paper", year: "2020",
      desc: "A quiet presence moving through a world of shadows. Sometimes, the smallest souls carry the deepest mysteries." },
    { file: "a-gentle-hold.webp", title: "A Gentle Hold", category: "dry", medium: "Pencil / charcoal on paper",
      desc: "Sometimes, words are unnecessary. A simple touch can carry the warmth, trust, and comfort that words cannot express." },
    { file: "beneath-the-smile.webp", title: "Beneath the Smile", category: "dry", medium: "Pencil / charcoal on paper",
      desc: "A face we recognize, a truth we rarely see. Beneath the surface, the human form reveals its fragile structure — a reminder that beauty, identity, and mortality are never as separate as they seem." },
    { file: "the-last-grace.webp", title: "The Last Grace", category: "dry", medium: "Pencil / charcoal on paper",
      desc: "Once touched by heaven, now consumed by his own fall. Somewhere between beauty and damnation, an angel loses everything he once was — and becomes something he can never undo." },
    { file: "laughter-without-joy.webp", title: "Laughter Without Joy", category: "dry", medium: "Pencil / charcoal on paper",
      desc: "A grin stretched far past the point of joy. Behind the laughter, something is breaking — and no one is laughing along." }
  ];

  const digSrc = (f, mode) => artUrl("assets/digital-painting/" + encodeURIComponent(f), mode || "fit");
  const trSrc  = (f, mode) => artUrl("assets/traditional-art/" + encodeURIComponent(f), mode || "fit");
  const pad2   = i => String(i + 1).padStart(2, "0");

  const PAINT_CSS = `
:host {
  --stone: #f4f1ea; --ink: #121214; --muted: #66615a; --line: rgba(18,18,20,.10);
  --oak-hi: #dfcca9; --oak-mid: #c5ab82; --oak-lo: #8e724d;
  --mk-slate: #1c2833; --mk-navy: #14212e; --mk-wall: #dfd5c5; --mk-red: #cc442b; --mk-brass: #c9ae78;
  --serif: "Cormorant Garamond", "Playfair Display", Georgia, serif;
  --sans: "Space Grotesk", Arial, sans-serif;
  --mono: "IBM Plex Mono", "Courier New", monospace;
}
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }

/* WINDOWED EXHIBITION MODAL (MATCHES ENTIRE PORTFOLIO) */
dialog.folder {
  position: fixed; inset: 0; margin: auto; padding: 0;
  width: min(1360px, calc(100vw - 32px)); height: min(94vh, 960px);
  max-width: none; max-height: none;
  border-radius: 14px; border: 1px solid rgba(200,155,84,.28);
  box-shadow: 0 44px 120px rgba(0,0,0,.92);
  overflow: hidden; background: var(--stone); color: var(--ink);
}
dialog.folder::backdrop {
  background: rgba(8,5,3,.84); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
}
dialog.folder[open] { display: flex; flex-direction: column; }

/* ADAPTIVE BRAND-STYLE STICKY TOP BAR */
.pt-topbar {
  --tb-bg: rgba(244,241,234,.95); --tb-ink: #121214; --tb-muted: rgba(18,18,20,.76);
  --tb-border: rgba(18,18,20,.11); --tb-pill-bg: rgba(18,18,20,.05);
  --tb-act-bg: #141416; --tb-act-ink: #f4f1ea;
  flex: 0 0 auto; position: relative; z-index: 40;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 14px;
  padding: 11px 22px; background: var(--tb-bg); border-bottom: 1px solid var(--tb-border);
  backdrop-filter: blur(18px); color: var(--tb-ink);
  font: 600 9.5px/1.2 var(--mono); letter-spacing: .12em; text-transform: uppercase;
  transition: background .3s ease, color .3s ease;
}
.folder[data-mode="traditional"] .pt-topbar {
  --tb-bg: rgba(22,33,44,.96); --tb-ink: #f4eee2; --tb-muted: rgba(244,238,226,.58);
  --tb-border: rgba(244,238,226,.14); --tb-pill-bg: rgba(255,255,255,.06);
  --tb-act-bg: #cc442b; --tb-act-ink: #ffffff;
}
.pt-tb-left { display: flex; align-items: center; gap: 11px; min-width: 0; }
.pt-tb-mono {
  width: 30px; height: 30px; border-radius: 7px; display: grid; place-items: center; flex-shrink: 0;
  background: var(--tb-pill-bg); border: 1px solid var(--tb-border);
  font: 700 11px/1 var(--serif); color: var(--tb-ink);
}
.pt-tb-titles { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.pt-tb-titles strong { font-size: 10.5px; letter-spacing: .14em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pt-tb-titles small { font-size: 8.5px; color: var(--tb-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pt-tb-pills {
  display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px;
  background: var(--tb-pill-bg); border: 1px solid var(--tb-border); justify-self: center;
}
.pt-tb-pills button {
  display: inline-flex; align-items: center; gap: 7px; padding: 12px 16px; border-radius: 999px;
  color: var(--tb-muted); font-weight: 600; transition: all .2s ease; white-space: nowrap;
}
.pt-tb-pills button i { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.pt-tb-pills button:hover { color: var(--tb-ink); }
.pt-tb-pills button[aria-selected="true"] { background: var(--tb-act-bg); color: var(--tb-act-ink); font-weight: 700; }
.pt-tb-pills button[aria-selected="true"] i { background: var(--tb-act-ink) !important; opacity: .75; }
.pt-tb-close {
  justify-self: end; padding: 12px 16px; border-radius: 999px;
  border: 1px solid var(--tb-border); background: var(--tb-pill-bg); color: var(--tb-ink);
  font-size: 9px; letter-spacing: .14em; transition: all .2s ease;
}
.pt-tb-close:hover { background: var(--tb-act-bg); color: var(--tb-act-ink); border-color: var(--tb-act-bg); }
.pt-prog { position: absolute; left: 0; bottom: -1px; height: 2px; width: 0%; background: var(--tb-act-bg); transition: width 70ms linear; }

/* SCROLLABLE VIEWPORT (NO SCROLLBAR!) */
.pt-viewport {
  flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden;
  scrollbar-width: none; -ms-overflow-style: none; scroll-behavior: smooth;
}
.pt-viewport::-webkit-scrollbar { display: none; }

/* ============================================================================
   TAB 01: CHROMA — EXACT MATCH TO Gemini_Generated_Image (12).jpeg
   ============================================================================ */
.ch-page { background: var(--stone); color: var(--ink); font-family: var(--serif); }
.ch-mono { font-family: var(--mono); font-size: 9.5px; letter-spacing: .16em; text-transform: uppercase; }

/* REALISTIC OAK GALLERY FRAME */
.ch-oak-frame {
  display: block; padding: 11px; border-radius: 2px;
  background: linear-gradient(145deg, var(--oak-hi) 0%, var(--oak-mid) 46%, var(--oak-lo) 100%);
  box-shadow: 0 24px 44px -16px rgba(18,14,10,.36), inset 0 1px 0 rgba(255,255,255,.55), inset 0 -1px 2px rgba(56,38,16,.38);
}
.ch-oak-mat {
  display: block; padding: 12px; background: #fbf9f4;
  box-shadow: inset 0 2px 6px rgba(24,18,12,.14);
}
.ch-oak-mat img { display: block; width: 100%; height: 100%; object-fit: cover; }

/* SECTION 01: CHROMA HERO TRIPTYCH */
.ch-hero {
  position: relative; padding: clamp(28px, 4vw, 48px) clamp(26px, 5vw, 72px) clamp(28px, 3.6vw, 44px);
  background-color: var(--stone);
  background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 100% 34%, 33.333% 100%;
  overflow: hidden;
}
.ch-coord {
  position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
  writing-mode: vertical-rl; font: 500 8.5px/1 var(--mono); letter-spacing: .18em; color: var(--muted);
}
.ch-hero-stage { position: relative; max-width: 1060px; margin: 0 auto; padding-top: clamp(32px, 5vw, 66px); }
.ch-hero-word {
  position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100%; text-align: center;
  margin: 0; font-family: var(--serif); font-weight: 400;
  font-size: clamp(86px, 16vw, 224px); line-height: .82; letter-spacing: -.03em; color: #121214;
  z-index: 1; user-select: none; white-space: nowrap;
}
.ch-triptych {
  position: relative; z-index: 2; display: grid;
  grid-template-columns: .94fr 1.12fr .88fr; gap: clamp(18px, 2.8vw, 38px);
  align-items: center; max-width: 820px; margin: clamp(34px, 5.2vw, 72px) auto 0;
}
.ch-trip-btn {
  position: relative; display: block; text-align: left;
  transition: transform .42s cubic-bezier(.22,1,.36,1);
}
.ch-trip-btn:nth-child(1) { transform: translateY(18px); }
.ch-trip-btn:nth-child(2) { transform: translateY(-10px); }
.ch-trip-btn:nth-child(3) { transform: translateY(10px); }
.ch-trip-btn:hover { transform: translateY(-16px) scale(1.03) !important; z-index: 5; }
.ch-trip-btn .ch-oak-mat { aspect-ratio: 4 / 5; }
.ch-trip-btn:nth-child(2) .ch-oak-mat { aspect-ratio: 4 / 4.9; }

.ch-seal {
  position: absolute; right: -28px; bottom: -26px; width: 92px; height: 92px; z-index: 6;
  pointer-events: none; color: #181715;
}
.ch-seal svg { width: 100%; height: 100%; }
.ch-seal .ch-seal-ring { transform-origin: 50px 50px; animation: chSpin 22s linear infinite; }
@keyframes chSpin { to { transform: rotate(360deg); } }

.ch-hero-foot {
  text-align: center; margin-top: clamp(32px, 4vw, 48px); color: #36332e; font-weight: 600;
}
.ch-ticker {
  overflow: hidden; white-space: nowrap; padding: 11px 0; background: #fbf9f4;
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); color: #242220;
}
.ch-ticker-track { display: inline-flex; gap: 36px; animation: chTick 28s linear infinite; }
@keyframes chTick { to { transform: translateX(-50%); } }

/* SECTION 02: SPATIAL // EXHIBITION (DARK MUSEUM GALLERY WALL) */
.ch-spatial {
  position: relative; padding: clamp(46px, 5.6vw, 68px) clamp(24px, 4.5vw, 58px) clamp(38px, 4.5vw, 54px);
  background:
    radial-gradient(ellipse 30% 42% at 22% 16%, rgba(255,244,218,.11), transparent 70%),
    radial-gradient(ellipse 30% 42% at 50% 14%, rgba(255,244,218,.12), transparent 70%),
    radial-gradient(ellipse 30% 42% at 78% 16%, rgba(255,244,218,.10), transparent 70%),
    linear-gradient(180deg, #0f1012 0%, #151619 72%, #0a0b0d 72.5%, #111216 100%);
  color: #f4f1ea; overflow: hidden;
}
.ch-spatial-head p { margin: 0 0 8px; color: rgba(244,241,234,.55); }
.ch-spatial-head h2 {
  margin: 0; font-family: var(--serif); font-weight: 400;
  font-size: clamp(32px, 4.4vw, 54px); letter-spacing: .04em; line-height: 1; color: #fff;
}
.ch-wall-rail {
  display: grid; grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: clamp(10px, 1.4vw, 18px); align-items: end;
  margin: clamp(34px, 4.5vw, 56px) auto clamp(28px, 3.6vw, 42px);
  perspective: 1400px;
}
.ch-wall-slot {
  position: relative; display: flex; flex-direction: column; align-items: center;
  padding-top: 30px; cursor: pointer; transition: transform .4s cubic-bezier(.22,1,.36,1), filter .3s ease;
}
.ch-wall-slot:nth-child(1) { transform: scale(1.06); }
.ch-wall-slot:nth-child(2) { transform: scale(1.01); }
.ch-wall-slot:nth-child(3) { transform: scale(.96); }
.ch-wall-slot:nth-child(4) { transform: scale(.92); }
.ch-wall-slot:nth-child(5) { transform: scale(.88); }
.ch-wall-slot:nth-child(6) { transform: scale(.84); }
.ch-wall-slot:nth-child(7) { transform: scale(.80); }
.ch-wall-slot:hover, .ch-wall-slot.is-focus {
  transform: translateY(-10px) scale(1.08) !important; z-index: 6;
}
.ch-wall-num {
  position: absolute; top: -4px; left: 50%; transform: translateX(-50%);
  font-family: var(--serif); font-size: clamp(30px, 4vw, 58px); line-height: 1;
  color: rgba(244,241,234,.14); pointer-events: none; transition: color .25s ease;
}
.ch-wall-slot.is-focus .ch-wall-num, .ch-wall-slot:hover .ch-wall-num { color: rgba(223,204,169,.52); }
.ch-wall-slot .ch-oak-frame { width: 100%; padding: 6px; box-shadow: 0 22px 42px rgba(0,0,0,.78); }
.ch-wall-slot .ch-oak-mat { padding: 7px; aspect-ratio: 4 / 5.1; }
.ch-wall-slot.is-focus .ch-oak-frame { box-shadow: 0 0 0 2px #dfcca9, 0 26px 52px rgba(0,0,0,.92); }

.ch-scrubber {
  display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center;
  margin: 0 auto; padding: 10px 20px; border-radius: 4px;
  background: rgba(20,21,25,.88); border: 1px solid rgba(255,255,255,.12);
}
.ch-scrubber-wrap { text-align: center; }
.ch-scrub-btn {
  display: inline-flex; align-items: center; gap: 6px; color: rgba(244,241,234,.46);
  transition: color .2s ease; padding: 10px 8px;
}
.ch-scrub-btn:hover, .ch-scrub-btn.is-focus { color: #fff; font-weight: 700; }
.ch-scrub-btn.is-focus::after {
  content: ""; width: 7px; height: 7px; border-radius: 50%; background: #fff; display: inline-block;
  box-shadow: 0 0 10px rgba(255,255,255,.8);
}

/* SECTION 03: THE ARCHIVE INDEX + LIVE CIRCULAR MAGNIFIER LOUPE */
.ch-index {
  position: relative; padding: clamp(48px, 6vw, 76px) clamp(26px, 5vw, 72px) clamp(40px, 5vw, 56px);
  background-color: var(--stone);
  background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 320px 320px;
}
.ch-index-head p { margin: 0 0 8px; color: var(--muted); }
.ch-index-head h2 {
  margin: 0 0 clamp(26px, 3.5vw, 40px); font-family: var(--serif); font-weight: 400;
  font-size: clamp(34px, 4.4vw, 54px); letter-spacing: .02em; line-height: 1;
}
.ch-index-grid {
  display: grid; grid-template-columns: minmax(260px, .82fr) minmax(0, 1.18fr);
  gap: clamp(28px, 4.5vw, 64px); align-items: center;
}
.ch-list { display: flex; flex-direction: column; gap: 6px; }
.ch-list-btn {
  display: flex; align-items: baseline; gap: 14px; padding: 9px 10px; border-radius: 4px;
  text-align: left; color: rgba(18,18,20,.64); transition: all .22s ease;
}
.ch-list-btn:hover { color: var(--ink); background: rgba(18,18,20,.04); }
.ch-list-btn.is-active { color: var(--ink); padding-left: 16px; }
.ch-list-arr { font: 500 16px/1 var(--mono); opacity: 0; transition: opacity .2s ease; width: 18px; }
.ch-list-btn.is-active .ch-list-arr { opacity: 1; }
.ch-list-num { font: 500 18px/1 var(--serif); color: var(--muted); min-width: 24px; }
.ch-list-name { font: 500 clamp(22px, 2.3vw, 31px)/1.12 var(--serif); display: block; }
.ch-list-btn.is-active .ch-list-name { font-style: italic; font-weight: 700; }
.ch-list-sub { display: block; margin-top: 3px; font: 500 8.5px/1.2 var(--mono); letter-spacing: .14em; color: var(--muted); }

.ch-inspector {
  display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(175px, .68fr);
  gap: 24px; align-items: center;
}
.ch-active-frame-wrap { position: relative; cursor: zoom-in; }
.ch-active-frame-wrap .ch-oak-mat { aspect-ratio: 4 / 4.8; background: #fbf9f4; }
.ch-active-frame-wrap img { width: 100%; height: 100%; object-fit: cover; }

.ch-detail-col { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; }
.ch-loupe {
  width: 146px; height: 146px; border-radius: 50%; margin-left: -48px; position: relative; z-index: 4;
  border: 3px solid #fbf9f4;
  box-shadow: 0 18px 36px rgba(18,14,10,.30), 0 0 0 1px rgba(18,18,20,.14);
  background-repeat: no-repeat; background-size: 270%; background-position: 50% 38%;
  transition: background-position .12s ease-out;
}
.ch-swatches { display: flex; gap: 7px; flex-wrap: wrap; }
.ch-swatches i {
  width: 20px; height: 20px; border-radius: 50%; display: block;
  border: 1px solid rgba(18,18,20,.18); box-shadow: inset 0 1px 2px rgba(255,255,255,.35);
}
.ch-placard {
  width: 100%; padding: 12px 14px; background: #fbf9f4; border: 1px solid var(--line);
  box-shadow: 0 8px 20px -12px rgba(18,14,10,.22);
}
.ch-placard strong { display: block; font: 700 15px/1.2 var(--serif); color: var(--ink); }
.ch-placard small { display: block; margin-top: 4px; font: 500 8.5px/1.5 var(--mono); color: var(--muted); letter-spacing: .12em; }
.ch-top-btn { min-height: 40px;
  align-self: flex-end; margin-top: 10px; padding: 8px 14px; border: 1px solid rgba(18,18,20,.30);
  background: rgba(255,255,255,.65); font: 600 9px/1 var(--mono); letter-spacing: .14em; transition: all .2s ease;
}
.ch-top-btn:hover { background: var(--ink); color: var(--stone); }

/* ============================================================================
   TAB 02: MARK // MAKING — EXACT MATCH TO Gemini_Generated_Image (10).jpeg
   ============================================================================ */
.mk-page { background: var(--mk-slate); color: #f5f1e8; font-family: var(--sans); }
.mk-mono { font-family: var(--mono); font-size: 9.5px; letter-spacing: .15em; text-transform: uppercase; }

/* SECTION 01: DARK SLATE WORKBENCH HERO */
.mk-hero {
  position: relative; padding: clamp(32px, 4.2vw, 52px) clamp(26px, 5vw, 68px) clamp(30px, 3.8vw, 44px);
  background:
    linear-gradient(128deg, rgba(255,244,224,.10) 0%, transparent 28%),
    radial-gradient(ellipse 68% 58% at 54% 44%, #253645 0%, #1a2733 58%, #131d27 100%);
  overflow: hidden;
}
.mk-hero-eyebrow { margin: 0 0 24px; color: rgba(245,241,232,.74); }
.mk-bench-stage {
  position: relative; max-width: 1040px; margin: 0 auto; min-height: clamp(320px, 40vw, 430px);
  display: flex; align-items: center; justify-content: center; gap: clamp(14px, 2.2vw, 30px);
  padding: 26px 24px 36px;
}
/* DECORATIVE DRAFTING RULER & CHARCOAL STICKS ON WORKBENCH */
.mk-wood-ruler {
  position: absolute; top: -6px; right: 10%; width: 220px; height: 22px; border-radius: 2px;
  background: repeating-linear-gradient(90deg, rgba(40,26,12,.6) 0 1px, transparent 1px 10px), linear-gradient(180deg, #d7b278, #b0884f);
  transform: rotate(15deg); box-shadow: 0 10px 18px rgba(0,0,0,.45); pointer-events: none; z-index: 1;
}
.mk-charcoal-1, .mk-charcoal-2 {
  position: absolute; right: 5%; bottom: 20%; width: 11px; height: 118px; border-radius: 2px;
  background: linear-gradient(90deg, #1b1d20, #383b40 42%, #0e1012);
  box-shadow: 6px 10px 14px rgba(0,0,0,.55); pointer-events: none; z-index: 1;
}
.mk-charcoal-1 { transform: rotate(22deg); }
.mk-charcoal-2 { right: 3.4%; bottom: 16%; height: 102px; transform: rotate(-10deg); }

.mk-deckle-card {
  position: relative; z-index: 3; width: clamp(175px, 23vw, 260px); aspect-ratio: 3 / 4;
  padding: 12px; background: #f2ece0;
  box-shadow: 0 26px 46px rgba(6,10,16,.62), inset 0 0 18px rgba(140,115,82,.14);
  clip-path: polygon(1% 0%, 99% 1%, 100% 99%, 0% 100%);
  cursor: zoom-in; transition: transform .42s cubic-bezier(.22,1,.36,1);
}
.mk-deckle-card:nth-of-type(1) { transform: rotate(-6deg) translateY(-10px); }
.mk-deckle-card:nth-of-type(2) { transform: rotate(3deg) translateY(8px); }
.mk-deckle-card:nth-of-type(3) { transform: rotate(8deg) translateY(22px); }
.mk-deckle-card:hover { transform: rotate(0deg) translateY(-14px) scale(1.04) !important; z-index: 8; }
.mk-deckle-card img { display: block; width: 100%; height: 100%; object-fit: cover; }

.mk-hero-bottom {
  position: relative; z-index: 4; display: flex; align-items: flex-end; justify-content: space-between;
  gap: 20px; flex-wrap: wrap; margin-top: -12px;
}
.mk-title-lockup { display: flex; align-items: flex-end; gap: 18px; flex-wrap: wrap; }
.mk-title {
  margin: 0; font-family: var(--sans); font-weight: 700;
  font-size: clamp(46px, 6.2vw, 82px); line-height: .90; letter-spacing: -.03em; color: #f5f1e8;
}
.mk-stamp-pill {
  padding: 7px 14px; border: 2px solid var(--mk-red); color: #ef674b;
  font: 700 11px/1 var(--mono); letter-spacing: .12em; transform: rotate(-3.5deg);
  background: rgba(204,68,43,.08); margin-bottom: 10px;
}
.mk-scroll-link { min-height: 40px; display: inline-flex; align-items: center;
  color: rgba(245,241,232,.78); border-bottom: 1px solid rgba(245,241,232,.35); padding: 10px 0 3px;
  transition: color .2s ease;
}
.mk-scroll-link:hover { color: #fff; border-color: #fff; }

/* HORIZONTAL DRAFTING RULER DIVIDER */
.mk-ruler-bar {
  position: relative; height: 26px; background: #141f2a;
  border-top: 1px solid rgba(255,255,255,.22); border-bottom: 1px solid rgba(255,255,255,.16);
  display: flex; align-items: flex-end; justify-content: space-between; padding: 0 28px 4px;
  background-image:
    repeating-linear-gradient(90deg, rgba(245,241,232,.32) 0 1px, transparent 1px 10px),
    repeating-linear-gradient(90deg, rgba(245,241,232,.65) 0 1px, transparent 1px 50px);
  background-size: 100% 7px, 100% 12px; background-repeat: no-repeat; background-position: top left;
  color: rgba(245,241,232,.66); font: 500 8px/1 var(--mono);
}

/* SECTION 02: HANGING WIRE GALLERY (WARM STUDIO WALL + STEEL WIRES + BINDER CLIPS) */
.mk-wire-sec {
  position: relative; padding: clamp(44px, 5.4vw, 66px) clamp(26px, 5vw, 64px) clamp(52px, 6vw, 76px);
  background:
    repeating-linear-gradient(122deg, rgba(255,250,240,.22) 0 84px, transparent 84px 210px),
    linear-gradient(160deg, #e4dac9 0%, #d8ccb8 100%);
  color: #1c242b; overflow: hidden; scroll-margin-top: 56px;
}
.mk-wire-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; flex-wrap: wrap;
  margin-bottom: 34px;
}
.mk-wire-head p { margin: 0 0 6px; color: #5c5347; }
.mk-wire-head h2 {
  margin: 0; font-family: var(--sans); font-weight: 700;
  font-size: clamp(28px, 3.6vw, 44px); letter-spacing: -.02em; color: #19242e;
}
.mk-filters { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
.mk-filter-btn {
  padding: 5px 11px; border-radius: 2px; font: 600 9.5px/1.2 var(--mono); letter-spacing: .12em;
  color: #3d3832; transition: all .2s ease;
}
.mk-filter-btn:hover { background: rgba(28,36,43,.08); }
.mk-filter-btn[aria-pressed="true"] { background: var(--mk-red); color: #fff; }

.mk-wire-rows { display: flex; flex-direction: column; gap: 52px; }
.mk-wire-row { position: relative; padding-top: 24px; }
.mk-wire-svg {
  position: absolute; left: -64px; right: -64px; top: 8px; width: calc(100% + 128px); height: 34px;
  pointer-events: none; z-index: 1;
}
.mk-wire-grid {
  position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(18px, 2.8vw, 34px); align-items: start;
}
.mk-hung {
  position: relative; display: flex; flex-direction: column; align-items: center;
  cursor: pointer; transition: transform .42s cubic-bezier(.22,1,.36,1);
}
.mk-hung:nth-child(odd) { transform: rotate(-1.6deg) translateY(4px); }
.mk-hung:nth-child(even) { transform: rotate(1.8deg) translateY(10px); }
.mk-hung:hover { transform: rotate(0deg) translateY(-10px) scale(1.04) !important; z-index: 6; }

/* REALISTIC BLACK BINDER CLIP */
.mk-clip {
  position: relative; z-index: 4; margin-bottom: -10px; width: 26px; height: 22px;
  display: flex; flex-direction: column; align-items: center; pointer-events: none;
}
.mk-clip-wire {
  width: 14px; height: 10px; border: 1.8px solid #59554f; border-bottom: 0; border-radius: 7px 7px 0 0;
}
.mk-clip-body {
  width: 24px; height: 13px; border-radius: 2px;
  background: linear-gradient(180deg, #323438 0%, #141518 100%);
  box-shadow: 0 4px 8px rgba(0,0,0,.38);
}

.mk-sheet {
  position: relative; width: 100%; padding: 10px; background: #f4efe4;
  box-shadow: 0 20px 32px -14px rgba(42,30,18,.42), inset 0 0 14px rgba(130,108,78,.12);
}
.mk-sheet img { display: block; width: 100%; aspect-ratio: 4 / 4.8; object-fit: cover; }
.mk-num-stamp {
  position: absolute; right: 10px; bottom: 10px; padding: 3px 6px;
  border: 1.5px solid var(--mk-red); background: rgba(244,239,228,.90);
  color: var(--mk-red); font: 700 9.5px/1 var(--mono);
}

/* SECTION 03: OPEN MONOGRAPH SPREAD (DEEP BLUEPRINT NAVY GRID + OPEN SKETCHBOOK) */
.mk-mono-sec {
  position: relative; padding: clamp(46px, 5.8vw, 70px) clamp(26px, 5vw, 64px) clamp(38px, 4.5vw, 52px);
  background-color: var(--mk-navy);
  background-image: linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
  background-size: 72px 72px; color: #f5f1e8; scroll-margin-top: 56px;
}
.mk-mono-head p { margin: 0 0 6px; color: rgba(245,241,232,.56); }
.mk-mono-head h2 {
  margin: 0; font-family: var(--sans); font-weight: 700;
  font-size: clamp(28px, 3.6vw, 42px); letter-spacing: -.02em; color: #fff;
}
.mk-mono-sub { margin: 6px 0 32px; color: rgba(245,241,232,.58); }

.mk-book-stage {
  display: grid; grid-template-columns: 48px minmax(0, 1fr) 48px; align-items: center;
  gap: clamp(14px, 2.4vw, 32px); max-width: 980px; margin: 0 auto;
}
.mk-turn-btn {
  width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
  background: linear-gradient(145deg, #d7be8a, #b1945c); color: #1a140d;
  font: 700 18px/1 var(--mono); box-shadow: 0 10px 24px rgba(0,0,0,.45);
  transition: transform .2s ease, filter .2s ease;
}
.mk-turn-btn:hover { transform: scale(1.08); filter: brightness(1.08); }

.mk-book {
  display: grid; grid-template-columns: 1fr 1fr; border-radius: 6px; padding: 8px;
  background: linear-gradient(145deg, #c6baa3, #9e917a);
  box-shadow: 0 34px 70px rgba(0,0,0,.68);
}
.mk-page-l, .mk-page-r {
  background: #f3eee3; color: #1b2228; padding: clamp(22px, 3vw, 38px);
  min-height: clamp(320px, 34vw, 420px); display: flex; flex-direction: column;
}
.mk-page-l {
  border-radius: 3px 0 0 3px; justify-content: flex-end; gap: 18px;
  background: linear-gradient(90deg, #f3eee3 88%, #dcd4c4 100%);
  border-right: 1px solid rgba(28,24,18,.12);
}
.mk-page-r {
  border-radius: 0 3px 3px 0; justify-content: center; align-items: center;
  background: linear-gradient(90deg, #e1d9c9 0%, #f5f0e5 10%, #f3eee3 100%);
  cursor: zoom-in;
}
.mk-page-r img {
  display: block; max-width: 100%; max-height: 350px; width: auto; height: auto; object-fit: contain;
  box-shadow: 0 12px 24px -10px rgba(24,18,12,.22);
}
.mk-plate-title { margin: 0 0 4px; font: 700 22px/1.15 var(--serif); color: #161d24; }
.mk-plate-spec { margin: 0; font: 500 8.5px/1.6 var(--mono); color: #5a544c; letter-spacing: .12em; }
.mk-plate-desc { margin: 14px 0 0; font: 500 clamp(14px,1.5vw,17px)/1.65 var(--serif); color: #3b3731; max-width: 46ch; }
.mk-plate-desc:empty { display: none; }
.mk-swatch-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.mk-swatch-box { display: flex; flex-direction: column; gap: 6px; }
.mk-swatch-chip {
  width: 100%; aspect-ratio: 1; border-radius: 2px; border: 1px solid rgba(20,18,14,.14);
  box-shadow: inset 0 0 12px rgba(0,0,0,.14);
}
.mk-swatch-lbl { font: 600 7.5px/1.2 var(--mono); color: #544d45; letter-spacing: .08em; }

/* BOTTOM FILMSTRIP DOCK */
.mk-dock-bar {
  display: flex; align-items: center; justify-content: center; gap: 16px; flex-wrap: wrap;
  margin-top: 34px; position: relative;
}
.mk-thumb-dock {
  display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 8px;
  background: rgba(8,14,22,.65); border: 1px solid rgba(255,255,255,.10); overflow-x: auto; max-width: 100%;
}
.mk-thumb {
  position: relative; width: 48px; height: 48px; flex-shrink: 0; padding: 2px;
  border-radius: 3px; border: 2px solid transparent; background: #ede7da; overflow: hidden;
  transition: transform .2s ease, border-color .2s ease;
}
.mk-thumb.is-active { border-color: var(--mk-red); transform: translateY(-3px); }
.mk-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.mk-thumb span {
  position: absolute; right: 2px; bottom: 2px; padding: 1px 3px; font: 700 7.5px/1 var(--mono);
  background: rgba(20,24,28,.82); color: #fff;
}
.mk-top-btn {
  padding: 9px 14px; border: 1px solid rgba(245,241,232,.28); border-radius: 4px;
  background: rgba(255,255,255,.04); color: #f5f1e8; font: 600 9px/1 var(--mono); letter-spacing: .14em;
}
.mk-top-btn:hover { background: var(--mk-red); border-color: var(--mk-red); color: #fff; }

/* UNIFIED PAINT LIGHTBOX (ALWAYS ABOVE TOP BAR!) */
.pt-lightbox {
  position: fixed; inset: 0; z-index: 120; display: grid; grid-template-rows: auto minmax(0,1fr) auto;
  justify-items: center; gap: 12px; padding: 22px;
  background: rgba(8,8,10,.94); color: #f4f1ea; backdrop-filter: blur(18px);
}
.pt-lb-head { width: min(100%, 1120px); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.pt-lb-btn {
  padding: 9px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,.32);
  background: rgba(255,255,255,.08); color: #fff;
  font: 600 9.5px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; transition: all .2s ease;
}
.pt-lb-btn:hover { background: #fff; color: #121214; }
.pt-lb-stage { display: grid; place-items: center; width: 100%; min-height: 0; }
.pt-lb-stage img {
  max-width: 90vw; max-height: 76vh; width: auto; height: auto; object-fit: contain;
  border-radius: 6px; box-shadow: 0 28px 70px rgba(0,0,0,.85);
}
.pt-lb-foot { display: flex; align-items: center; gap: 14px; }

@media (max-width: 920px) {
  .ch-triptych, .ch-index-grid, .ch-inspector, .mk-book { grid-template-columns: 1fr; }
  .ch-wall-rail { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ch-wall-slot { transform: none !important; }
  .ch-loupe { margin-left: 0; }
  .mk-wire-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mk-bench-stage { flex-direction: column; }
  .mk-book-stage { grid-template-columns: 1fr; }
  .mk-turn-btn { display: none; }
}`;

  const SEAL_SVG = `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs><path id="chSealP" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"/></defs>
    <circle cx="50" cy="50" r="46" fill="rgba(244,241,234,.90)" stroke="currentColor" stroke-width=".8"/>
    <g class="ch-seal-ring"><text fill="currentColor" font-size="7.4" font-family="IBM Plex Mono,monospace" letter-spacing="1.6"><textPath href="#chSealP">ATELIER ARCHIVE • 07 WORKS • DIGITAL CANVAS •</textPath></text></g>
    <text x="50" y="57" text-anchor="middle" fill="currentColor" font-size="22" font-family="Cormorant Garamond,Georgia,serif" font-weight="600">07</text>
  </svg>`;

  let ui = null;

  function createPaintExhibition() {
    const host = document.createElement("div");
    host.id = "chroma-paint-archive";
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: "open" });

    let mode = "digital";
    let digIdx = 0;
    let tradIdx = 0;
    let tradFilter = "all";
    let lbState = null;

    const tickerText = "★ CHROMA // DIGITAL CANVAS ARCHIVE • 07 CURATED WORKS • SPATIAL SHOWCASE ★";

    root.innerHTML = `<style>${PAINT_CSS}</style>
      <dialog class="folder" data-mode="digital" aria-label="Paint portfolio exhibition">
        <header class="pt-topbar">
          <div class="pt-tb-left">
            <span class="pt-tb-mono" id="pt-tb-num">01</span>
            <div class="pt-tb-titles">
              <strong id="pt-tb-title">CHROMA · DIGITAL</strong>
              <small id="pt-tb-sub">PA-01 · 07 DIGITAL CANVASES</small>
            </div>
          </div>
          <nav class="pt-tb-pills" role="tablist" aria-label="Paint collections">
            <button type="button" role="tab" data-tab="digital" aria-selected="true"><i style="background:#b91c1c"></i>01 Digital · CHROMA</button>
            <button type="button" role="tab" data-tab="traditional" aria-selected="false"><i style="background:#cc442b"></i>02 Traditional · MARK</button>
          </nav>
          <button type="button" class="pt-tb-close" data-act="close">ESC · CLOSE ×</button>
          <div class="pt-prog" id="pt-prog"></div>
        </header>

        <div class="pt-viewport" id="pt-viewport">
          <!-- TAB 01: CHROMA (DIGITAL PAINTING) -->
          <div class="ch-page" id="panel-digital">
            <section class="ch-hero" id="ch-top">
              <span class="ch-coord" aria-hidden="true">48°51'N 2°21'E // ATELIER ARCHIVE</span>
              <div class="ch-hero-stage">
                <h1 class="ch-hero-word">CHROMA</h1>
                <div class="ch-triptych">
                  ${[0, 2, 4].map((wi, k) => `
                    <button type="button" class="ch-trip-btn" data-ch-open="${wi}" title="${DIGITAL_WORKS[wi].title}">
                      <span class="ch-oak-frame"><span class="ch-oak-mat"><img src="${digSrc(DIGITAL_WORKS[wi].file)}" alt="${DIGITAL_WORKS[wi].title}" loading="eager" /></span></span>
                      ${k === 2 ? `<span class="ch-seal">${SEAL_SVG}</span>` : ""}
                    </button>
                  `).join("")}
                </div>
              </div>
              <p class="ch-mono ch-hero-foot">01 // THE DIGITAL GALLERY • CURATED EXHIBITION // 07 WORKS</p>
            </section>

            <div class="ch-ticker ch-mono" aria-hidden="true">
              <div class="ch-ticker-track">${Array(6).fill(`<span>${tickerText}</span>`).join("")}</div>
            </div>

            <section class="ch-spatial" id="ch-spatial">
              <div class="ch-spatial-head">
                <p class="ch-mono">02 // CURATED SEQUENCE</p>
                <h2>SPATIAL // EXHIBITION</h2>
              </div>
              <div class="ch-wall-rail">
                ${DIGITAL_WORKS.map((w, i) => `
                  <button type="button" class="ch-wall-slot ${i === 0 ? "is-focus" : ""}" data-ch-wall="${i}" title="${w.title}">
                    <span class="ch-wall-num">${pad2(i)}</span>
                    <span class="ch-oak-frame"><span class="ch-oak-mat"><img src="${digSrc(w.file)}" alt="${w.title}" loading="lazy" /></span></span>
                  </button>
                `).join("")}
              </div>
              <div class="ch-scrubber-wrap">
                <div class="ch-scrubber ch-mono">
                  ${DIGITAL_WORKS.map((_, i) => `<button type="button" class="ch-scrub-btn ch-mono ${i === 0 ? "is-focus" : ""}" data-ch-scrub="${i}">${pad2(i)}</button>`).join("")}
                  <span style="opacity:.45;margin-left:6px;">// NAVIGATE ROOM</span>
                </div>
              </div>
            </section>

            <section class="ch-index" id="ch-index">
              <div class="ch-index-head">
                <p class="ch-mono">03 // ARCHIVE INDEX</p>
                <h2>THE ARCHIVE INDEX</h2>
              </div>
              <div class="ch-index-grid">
                <div class="ch-list">
                  ${DIGITAL_WORKS.map((w, i) => `
                    <button type="button" class="ch-list-btn ${i === 0 ? "is-active" : ""}" data-ch-idx="${i}">
                      <span class="ch-list-arr">→</span>
                      <span class="ch-list-num">${pad2(i)}</span>
                      <span>
                        <span class="ch-list-name">${w.title}</span>
                        <span class="ch-list-sub">${w.medium} · ${w.dims}</span>
                      </span>
                    </button>
                  `).join("")}
                </div>
                <div class="ch-inspector">
                  <div class="ch-active-frame-wrap" id="ch-active-wrap" data-ch-open-cur title="Click to inspect full resolution">
                    <span class="ch-oak-frame"><span class="ch-oak-mat"><img id="ch-active-img" src="${digSrc(DIGITAL_WORKS[0].file)}" alt="${DIGITAL_WORKS[0].title}" /></span></span>
                  </div>
                  <div class="ch-detail-col">
                    <div class="ch-loupe" id="ch-loupe" style="background-image:url('${digSrc(DIGITAL_WORKS[0].file)}')"></div>
                    <div class="ch-swatches" id="ch-swatches">
                      ${DIGITAL_WORKS[0].palette.map(hex => `<i style="background:${hex}" title="${hex}"></i>`).join("")}
                    </div>
                    <div class="ch-placard">
                      <strong id="ch-placard-title">${DIGITAL_WORKS[0].title}</strong>
                      <small id="ch-placard-meta">${DIGITAL_WORKS[0].medium}<br>${DIGITAL_WORKS[0].dims}</small>
                    </div>
                    <button type="button" class="ch-top-btn" data-pt-top>[ RETURN TO TOP ↑ ]</button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- TAB 02: MARK // MAKING (TRADITIONAL ART) -->
          <div class="mk-page" id="panel-traditional" hidden>
            <section class="mk-hero" id="mk-top">
              <p class="mk-mono mk-hero-eyebrow">01 // THE STUDIO WORKBENCH • TRADITIONAL DRAWING ARCHIVE</p>
              <div class="mk-bench-stage">
                <div class="mk-wood-ruler" aria-hidden="true"></div>
                <div class="mk-charcoal-1" aria-hidden="true"></div>
                <div class="mk-charcoal-2" aria-hidden="true"></div>
                ${[0, 1, 2].filter(ti => TRAD_WORKS[ti]).map(ti => `
                  <button type="button" class="mk-deckle-card" data-mk-open="${ti}" title="${TRAD_WORKS[ti].title}">
                    <img src="${trSrc(TRAD_WORKS[ti].file)}" alt="${TRAD_WORKS[ti].title}" loading="lazy" />
                  </button>
                `).join("")}
              </div>
              <div class="mk-hero-bottom">
                <div class="mk-title-lockup">
                  <h1 class="mk-title">MARK //<br>MAKING</h1>
                  <span class="mk-stamp-pill">[ ARCHIVE: ${pad2(TRAD_WORKS.length - 1)} WORKS ]</span>
                </div>
                <button type="button" class="mk-mono mk-scroll-link" data-mk-scroll>SCROLL TO EXPLORE ARCHIVE ↓</button>
              </div>
            </section>

            <div class="mk-ruler-bar" aria-hidden="true">
              <span>0</span><span>5</span><span>10</span><span>15</span><span>25</span><span>50 CM</span>
            </div>

            <section class="mk-wire-sec" id="mk-wire">
              <div class="mk-wire-head">
                <div>
                  <p class="mk-mono">02 // STUDIO WIRE GALLERY — ${pad2(TRAD_WORKS.length - 1)} ORIGINAL WORKS</p>
                  <h2>HANGING WIRE GALLERY</h2>
                </div>
                <div class="mk-filters" role="group" aria-label="Filter by medium">
                  <button type="button" class="mk-filter-btn" data-mk-filter="all" aria-pressed="true">[ ALL ${pad2(TRAD_WORKS.length - 1)} ]</button>
                  <button type="button" class="mk-filter-btn" data-mk-filter="dry" aria-pressed="false">[ DRY ]</button>
                  <button type="button" class="mk-filter-btn" data-mk-filter="wet" aria-pressed="false">[ WET ]</button>
                  <button type="button" class="mk-filter-btn" data-mk-filter="oil" aria-pressed="false">[ OIL ]</button>
                </div>
              </div>
              <div class="mk-wire-rows" id="mk-wire-rows"></div>
            </section>

            <section class="mk-mono-sec" id="mk-monograph">
              <div class="mk-mono-head">
                <p class="mk-mono">03 // STUDIO MONOGRAPH</p>
                <h2>OPEN MONOGRAPH SPREAD</h2>
                <p class="mk-mono mk-mono-sub">MATERIAL ANALYSIS &amp; TECHNICAL PLATES</p>
              </div>
              <div class="mk-book-stage">
                <button type="button" class="mk-turn-btn" data-mk-step="-1" aria-label="Previous plate">←</button>
                <div class="mk-book">
                  <div class="mk-page-l">
                    <div>
                      <h3 class="mk-plate-title" id="mk-pl-title"></h3>
                      <p class="mk-plate-spec" id="mk-pl-spec"></p>
                      <p class="mk-plate-desc" id="mk-pl-desc"></p>
                    </div>
                    <div class="mk-swatch-grid" id="mk-pl-swatches"></div>
                  </div>
                  <div class="mk-page-r" data-mk-open-cur title="Click to inspect full resolution">
                    <img id="mk-pl-img" src="" alt="" />
                  </div>
                </div>
                <button type="button" class="mk-turn-btn" data-mk-step="1" aria-label="Next plate">→</button>
              </div>

              <div class="mk-dock-bar">
                <div class="mk-thumb-dock" id="mk-thumb-dock">
                  ${TRAD_WORKS.map((w, i) => `
                    <button type="button" class="mk-thumb ${i === 0 ? "is-active" : ""}" data-mk-pick="${i}" title="${w.title}">
                      <img src="${trSrc(w.file)}" alt="${w.title}" loading="lazy" />
                      <span>${pad2(i)}</span>
                    </button>
                  `).join("")}
                </div>
                <button type="button" class="mk-top-btn" data-pt-top>[ ↑ TOP ]</button>
              </div>
            </section>
          </div>
        </div>
      </dialog>`;

    const folder = root.querySelector("dialog.folder");
    const viewport = root.querySelector("#pt-viewport");
    const progBar = root.querySelector("#pt-prog");

    const renderWireGallery = () => {
      const container = root.querySelector("#mk-wire-rows");
      const items = TRAD_WORKS.map((w, idx) => ({ ...w, idx })).filter(w => tradFilter === "all" || w.category === tradFilter);
      const chunks = [];
      for (let i = 0; i < items.length; i += 4) chunks.push(items.slice(i, i + 4));
      container.innerHTML = chunks.map(row => `
        <div class="mk-wire-row">
          <svg class="mk-wire-svg" viewBox="0 0 1200 34" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,4 Q600,26 1200,4" fill="none" stroke="#47423c" stroke-width="1.5" opacity=".75"/>
          </svg>
          <div class="mk-wire-grid">
            ${row.map(w => `
              <button type="button" class="mk-hung" data-mk-select="${w.idx}" title="${w.title} (${w.medium})">
                <span class="mk-clip" aria-hidden="true"><span class="mk-clip-wire"></span><span class="mk-clip-body"></span></span>
                <span class="mk-sheet">
                  <img src="${trSrc(w.file)}" alt="${w.title}" loading="lazy" />
                  <span class="mk-num-stamp">${pad2(w.idx)}</span>
                </span>
              </button>
            `).join("")}
          </div>
        </div>
      `).join("");
    };

    const selectDigital = (idx) => {
      digIdx = ((idx % DIGITAL_WORKS.length) + DIGITAL_WORKS.length) % DIGITAL_WORKS.length;
      const w = DIGITAL_WORKS[digIdx];
      const url = digSrc(w.file);
      root.querySelector("#ch-active-img").src = url;
      root.querySelector("#ch-active-img").alt = w.title;
      const loupe = root.querySelector("#ch-loupe");
      loupe.style.backgroundImage = `url('${url}')`;
      loupe.style.backgroundPosition = "50% 38%";
      root.querySelector("#ch-swatches").innerHTML = w.palette.map(hex => `<i style="background:${hex}" title="${hex}"></i>`).join("");
      root.querySelector("#ch-placard-title").textContent = w.title;
      root.querySelector("#ch-placard-meta").innerHTML = `${w.medium}<br>${w.dims}`;
      root.querySelectorAll("[data-ch-idx]").forEach(b => b.classList.toggle("is-active", Number(b.dataset.chIdx) === digIdx));
      root.querySelectorAll("[data-ch-wall]").forEach(b => b.classList.toggle("is-focus", Number(b.dataset.chWall) === digIdx));
      root.querySelectorAll("[data-ch-scrub]").forEach(b => b.classList.toggle("is-focus", Number(b.dataset.chScrub) === digIdx));
    };

    const selectTrad = (idx) => {
      if (!TRAD_WORKS.length) return;
      tradIdx = ((idx % TRAD_WORKS.length) + TRAD_WORKS.length) % TRAD_WORKS.length;
      const w = TRAD_WORKS[tradIdx];
      root.querySelector("#mk-pl-title").textContent = w.title;
      root.querySelector("#mk-pl-spec").innerHTML = ["PLATE " + pad2(tradIdx) + (w.medium ? " // " + w.medium.toUpperCase() : ""), [w.paper, w.year, w.tech].filter(Boolean).join(" // ")].filter(Boolean).join("<br>");
      root.querySelector("#mk-pl-desc").textContent = w.desc || "";
      root.querySelector("#mk-pl-img").src = trSrc(w.file);
      root.querySelector("#mk-pl-img").alt = w.title;
      root.querySelector("#mk-pl-swatches").innerHTML = (w.swatches || []).map(sw => `
        <div class="mk-swatch-box">
          <span class="mk-swatch-chip" style="background:${sw.css}"></span>
          <span class="mk-swatch-lbl">${sw.name}</span>
        </div>
      `).join("");
      root.querySelectorAll("[data-mk-pick]").forEach(b => b.classList.toggle("is-active", Number(b.dataset.mkPick) === tradIdx));
    };

    {
      const cats = new Set(TRAD_WORKS.map(w => w.category));
      root.querySelectorAll("[data-mk-filter]").forEach(b => { if (b.dataset.mkFilter !== "all" && !cats.has(b.dataset.mkFilter)) b.style.display = "none"; });
      if (cats.size <= 1) { const g = root.querySelector(".mk-filters"); if (g) g.style.display = "none"; }
    }
    if (!TRAD_WORKS.length) {
      const pn = root.querySelector("#panel-traditional");
      Array.from(pn.children).forEach(c => { c.hidden = true; });
      pn.insertAdjacentHTML("afterbegin", '<section class="mk-soon" style="min-height:calc(min(94vh,960px) - 58px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:48px 24px;background:var(--mk-navy);color:#f4eee2"><p style="margin:0;font:600 10px/1.4 var(--mono);letter-spacing:.2em;opacity:.7">MARK // MAKING · TRADITIONAL DRAWING ARCHIVE</p><h2 style="margin:0;font:600 clamp(40px,8vw,96px)/1 var(--serif);letter-spacing:.01em">Coming soon</h2><p style="margin:0;max-width:44ch;font:400 13px/1.7 var(--mono);opacity:.75">The hand-made drawings and paintings are being scanned and will be added here.</p></section>');
    }

    const switchMode = (next) => {
      mode = next === "traditional" ? "traditional" : "digital";
      folder.setAttribute("data-mode", mode);
      root.querySelector("#panel-digital").hidden = (mode !== "digital");
      root.querySelector("#panel-traditional").hidden = (mode !== "traditional");
      root.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === mode)));
      root.querySelector("#pt-tb-num").textContent = mode === "digital" ? "01" : "02";
      root.querySelector("#pt-tb-title").textContent = mode === "digital" ? "CHROMA · DIGITAL" : "MARK // MAKING";
      root.querySelector("#pt-tb-sub").textContent = mode === "digital" ? "PA-01 · 07 DIGITAL CANVASES" : (TRAD_WORKS.length ? "PA-02 · " + pad2(TRAD_WORKS.length - 1) + " TRADITIONAL STUDIES" : "PA-02 · COMING SOON");
      viewport.scrollTop = 0;
      progBar.style.width = "0%";
    };

    const closeLightbox = () => {
      if (!lbState) return;
      lbState.el.remove();
      lbState = null;
    };

    const openLightbox = (kind, idx) => {
      closeLightbox();
      const list = kind === "traditional" ? TRAD_WORKS : DIGITAL_WORKS;
      if (!list.length) return;
      const getUrl = kind === "traditional" ? (w => trSrc(w.file, "full")) : (w => digSrc(w.file, "full"));
      const backLabel = kind === "traditional" ? "← Back to Mark // Making" : "← Back to Chroma";
      const lb = document.createElement("div");
      lb.className = "pt-lightbox";
      let cur = ((idx % list.length) + list.length) % list.length;

      const render = () => {
        const w = list[cur];
        lb.innerHTML = `<div class="pt-lb-head">
            <button type="button" class="pt-lb-btn" data-pt-lb-close>${backLabel}</button>
            <span class="ch-mono">${pad2(cur)} / ${pad2(list.length - 1)} · ${w.title}</span>
            <button type="button" class="pt-lb-btn" data-pt-lb-close>×</button>
          </div>
          <div class="pt-lb-stage"><img src="${getUrl(w)}" alt="${w.title}" /></div>
          <div class="pt-lb-foot">
            <button type="button" class="pt-lb-btn" data-pt-lb-step="-1">← PREV</button>
            <button type="button" class="pt-lb-btn" data-pt-lb-step="1">NEXT →</button>
          </div>`;
      };
      render();
      lb.addEventListener("click", (ev) => {
        const el = ev.target instanceof Element ? ev.target : null;
        if (!el) return;
        if (el === lb || el.closest("[data-pt-lb-close]") || el.classList.contains("pt-lb-stage")) { closeLightbox(); return; }
        const st = el.closest("[data-pt-lb-step]");
        if (st) { cur = ((cur + Number(st.dataset.ptLbStep)) % list.length + list.length) % list.length; render(); }
      });
      folder.appendChild(lb);
      lbState = { el: lb };
    };

    // Live magnifier loupe follows mouse across the active CHROMA painting!
    const activeWrap = root.querySelector("#ch-active-wrap");
    activeWrap.addEventListener("pointermove", (e) => {
      const rect = activeWrap.getBoundingClientRect();
      const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      root.querySelector("#ch-loupe").style.backgroundPosition = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
    }, { passive: true });

    viewport.addEventListener("scroll", () => {
      const pct = viewport.scrollTop / Math.max(1, viewport.scrollHeight - viewport.clientHeight) * 100;
      progBar.style.width = pct.toFixed(1) + "%";
    }, { passive: true });

    folder.addEventListener("click", (e) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el || lbState) return;
      if (el.closest('[data-act="close"]')) { folder.close(); return; }
      const tab = el.closest("[data-tab]");
      if (tab) { switchMode(tab.dataset.tab); return; }
      if (el.closest("[data-pt-top]")) { viewport.scrollTo({ top: 0, behavior: "smooth" }); return; }
      if (el.closest("[data-mk-scroll]")) { root.querySelector("#mk-wire")?.scrollIntoView({ behavior: "smooth" }); return; }

      // CHROMA interactions
      const chOpen = el.closest("[data-ch-open]");
      if (chOpen) { selectDigital(Number(chOpen.dataset.chOpen)); openLightbox("digital", digIdx); return; }
      if (el.closest("[data-ch-open-cur]")) { openLightbox("digital", digIdx); return; }
      const chWall = el.closest("[data-ch-wall]");
      if (chWall) {
        const i = Number(chWall.dataset.chWall);
        if (i === digIdx) openLightbox("digital", i);
        else selectDigital(i);
        return;
      }
      const chScrub = el.closest("[data-ch-scrub]");
      if (chScrub) { selectDigital(Number(chScrub.dataset.chScrub)); return; }
      const chIdx = el.closest("[data-ch-idx]");
      if (chIdx) { selectDigital(Number(chIdx.dataset.chIdx)); return; }

      // MARK // MAKING interactions
      const mkF = el.closest("[data-mk-filter]");
      if (mkF) {
        tradFilter = mkF.dataset.mkFilter;
        root.querySelectorAll("[data-mk-filter]").forEach(b => b.setAttribute("aria-pressed", String(b === mkF)));
        renderWireGallery();
        return;
      }
      const mkOpen = el.closest("[data-mk-open]");
      if (mkOpen) { selectTrad(Number(mkOpen.dataset.mkOpen)); openLightbox("traditional", tradIdx); return; }
      if (el.closest("[data-mk-open-cur]")) { openLightbox("traditional", tradIdx); return; }
      const mkSel = el.closest("[data-mk-select]");
      if (mkSel) {
        selectTrad(Number(mkSel.dataset.mkSelect));
        root.querySelector("#mk-monograph")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      const mkPick = el.closest("[data-mk-pick]");
      if (mkPick) { selectTrad(Number(mkPick.dataset.mkPick)); return; }
      const mkStep = el.closest("[data-mk-step]");
      if (mkStep) { selectTrad(tradIdx + Number(mkStep.dataset.mkStep)); return; }
    });

    // Hovering any index row in CHROMA smoothly previews that painting in real time!
    folder.addEventListener("pointerover", (e) => {
      const chIdx = e.target instanceof Element ? e.target.closest("[data-ch-idx]") : null;
      if (chIdx && (!e.pointerType || e.pointerType === "mouse")) selectDigital(Number(chIdx.dataset.chIdx));
    });

    folder.addEventListener("cancel", (e) => {
      e.preventDefault();
      if (lbState) closeLightbox();
      else folder.close();
    });
    folder.addEventListener("close", () => {
      closeLightbox();
      window.dispatchEvent(new Event("paint-archive:close"));
    });
    window.addEventListener("keydown", (e) => {
      if (!folder.open) return;
      if (e.key === "Escape") {
        e.preventDefault(); e.stopImmediatePropagation();
        if (lbState) closeLightbox();
        else folder.close();
      }
    }, true);

    renderWireGallery();
    selectDigital(0);
    selectTrad(0);

    return {
      open() {
        if (folder.open) return;
        folder.showModal();
        switchMode("digital");
      }
    };
  }

  window.addEventListener("paint-archive:open", () => {
    if (!ui) ui = createPaintExhibition();
    ui.open();
  });
})();
}
