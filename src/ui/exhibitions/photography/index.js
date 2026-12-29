import "./photography.css";

let mounted = false;
export function mountPhotographyExhibition() {
  if (mounted) return;
  mounted = true;
(() => {
  "use strict";
  // One entry per photograph (the reel adapts to however many you list).
  // { src: "full image", thumb: "small preview (optional)", title: "Title" }. Add new photos at the end.
  const PHOTO_FRAMES = [
    { src: "assets/photography/photo-01.webp", thumb: "assets/photography/thumbs/photo-01.webp", title: "Through the Curtain" },
    { src: "assets/photography/photo-02.webp", thumb: "assets/photography/thumbs/photo-02.webp", title: "Courtyard Through Branches" },
    { src: "assets/photography/photo-03.webp", thumb: "assets/photography/thumbs/photo-03.webp", title: "Courtyard, Parked Cars" },
    { src: "assets/photography/photo-04.webp", thumb: "assets/photography/thumbs/photo-04.webp", title: "Bird on a Branch" },
    { src: "assets/photography/photo-05.webp", thumb: "assets/photography/thumbs/photo-05.webp", title: "Gazebo in the Yard" },
    { src: "assets/photography/photo-06.webp", thumb: "assets/photography/thumbs/photo-06.webp", title: "Balconies" },
    { src: "assets/photography/photo-07.webp", thumb: "assets/photography/thumbs/photo-07.webp", title: "Blue Spires" },
    { src: "assets/photography/photo-08.webp", thumb: "assets/photography/thumbs/photo-08.webp", title: "Clock Tower at Dusk" },
    { src: "assets/photography/photo-09.webp", thumb: "assets/photography/thumbs/photo-09.webp", title: "Carved Wooden Columns" },
    { src: "assets/photography/photo-10.webp", thumb: "assets/photography/thumbs/photo-10.webp", title: "Cable Cars Above the City" },
    { src: "assets/photography/photo-11.webp", thumb: "assets/photography/thumbs/photo-11.webp", title: "Park Promenade" },
    { src: "assets/photography/photo-12.webp", thumb: "assets/photography/thumbs/photo-12.webp", title: "Tulips and Pansies" },
    { src: "assets/photography/photo-13.webp", thumb: "assets/photography/thumbs/photo-13.webp", title: "Laptop by Candlelight" },
    { src: "assets/photography/photo-14.webp", thumb: "assets/photography/thumbs/photo-14.webp", title: "Mountain Village in the Clouds" },
    { src: "assets/photography/photo-15.webp", thumb: "assets/photography/thumbs/photo-15.webp", title: "Road Through the Forest" },
    { src: "assets/photography/photo-16.webp", thumb: "assets/photography/thumbs/photo-16.webp", title: "Village Below the Hills" },
    { src: "assets/photography/photo-17.webp", thumb: "assets/photography/thumbs/photo-17.webp", title: "Mud-Brick Alley" },
    { src: "assets/photography/photo-18.webp", thumb: "assets/photography/thumbs/photo-18.webp", title: "Controller in Cyan Light" },
    { src: "assets/photography/photo-19.webp", thumb: "assets/photography/thumbs/photo-19.webp", title: "Arched Window and Plane Tree" },
    { src: "assets/photography/photo-20.webp", thumb: "assets/photography/thumbs/photo-20.webp", title: "Golden Branches" },
    { src: "assets/photography/photo-21.webp", thumb: "assets/photography/thumbs/photo-21.webp", title: "Photographer at Work" },
    { src: "assets/photography/photo-22.webp", thumb: "assets/photography/thumbs/photo-22.webp", title: "Autumn Through the Branches" },
    { src: "assets/photography/photo-23.webp", thumb: "assets/photography/thumbs/photo-23.webp", title: "Old Roof and Pigeon" },
    { src: "assets/photography/photo-24.webp", thumb: "assets/photography/thumbs/photo-24.webp", title: "Waiting in Shadow" },
    { src: "assets/photography/photo-25.webp", thumb: "assets/photography/thumbs/photo-25.webp", title: "Sunglasses, Overhead" },
    { src: "assets/photography/photo-26.webp", thumb: "assets/photography/thumbs/photo-26.webp", title: "Garage, Red Wall" },
    { src: "assets/photography/photo-27.webp", thumb: "assets/photography/thumbs/photo-27.webp", title: "Portrait with Red Glasses" },
    { src: "assets/photography/photo-28.webp", thumb: "assets/photography/thumbs/photo-28.webp", title: "Portrait in the Ruins" },
    { src: "assets/photography/photo-29.webp", thumb: "assets/photography/thumbs/photo-29.webp", title: "Yellow Shirt in the Forest" },
    { src: "assets/photography/photo-30.webp", thumb: "assets/photography/thumbs/photo-30.webp", title: "Gnarled Trunk" },
    { src: "assets/photography/photo-31.webp", thumb: "assets/photography/thumbs/photo-31.webp", title: "Books Behind Leaves" },
    { src: "assets/photography/photo-32.webp", thumb: "assets/photography/thumbs/photo-32.webp", title: "Sunlit Undergrowth" },
    { src: "assets/photography/photo-33.webp", thumb: "assets/photography/thumbs/photo-33.webp", title: "Picnic, Phone and Cookie" },
    { src: "assets/photography/photo-34.webp", thumb: "assets/photography/thumbs/photo-34.webp", title: "Stained-Glass Doorway" },
    { src: "assets/photography/photo-35.webp", thumb: "assets/photography/thumbs/photo-35.webp", title: "Tiled Inscription" },
    { src: "assets/photography/photo-36.webp", thumb: "assets/photography/thumbs/photo-36.webp", title: "Colored Light on the Floor" },
    { src: "assets/photography/photo-37.webp", thumb: "assets/photography/thumbs/photo-37.webp", title: "Caravan Statues and Tower" },
    { src: "assets/photography/photo-38.webp", thumb: "assets/photography/thumbs/photo-38.webp", title: "Black Cat in Evening Light" },
    { src: "assets/photography/photo-39.webp", thumb: "assets/photography/thumbs/photo-39.webp", title: "Ivy and Old Sign" },
    { src: "assets/photography/photo-40.webp", thumb: "assets/photography/thumbs/photo-40.webp", title: "Street of Blue Spires" }
  ];
  // Optional transparent PNG/SVG of a metal reel. Leave empty for the inline SVG.
  const FILM_REEL_ASSET_URL = "";

  const N = PHOTO_FRAMES.length;
  const HAS_PHOTOS = PHOTO_FRAMES.some(Boolean);
  const EMPTY_LABEL = HAS_PHOTOS ? "EMPTY SLOT" : "NEW PHOTOGRAPHS ARE BEING CURATED";
  const number = i => String(i + 1).padStart(2, "0");
  const wrap = i => (i % N + N) % N;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let ui = null;
  function frameData(i) {
    const entry = PHOTO_FRAMES[i];
    if (!entry) return null;
    const src = typeof entry === "string" ? entry : entry.src;
    if (!src || typeof src !== "string") return null;
    let name = src.split(/[?#]/)[0].split("/").pop().replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
    try { name = decodeURIComponent(name); } catch (_) {}
    return {src, thumb: (typeof entry === "object" && entry.thumb) ? String(entry.thumb) : src, title: typeof entry === "object" && entry.title ? String(entry.title) : name};
  }
  function reelSVG() {
    const holes = Array.from({length: 6}, (_, i) =>
      '<ellipse cx="200" cy="77" rx="38" ry="51" transform="rotate(' + (i * 60) + ' 200 200)" fill="black"/>'
    ).join("");
    const grooves = Array.from({length: 15}, (_, i) =>
      '<circle cx="200" cy="200" r="' + (77 + i * 6.5) + '" fill="none" stroke="#333" stroke-width="1"/>'
    ).join("");
    const screws = Array.from({length: 6}, (_, i) =>
      '<g transform="rotate(' + (i * 60 + 30) + ' 200 200)"><circle cx="200" cy="48" r="4" fill="url(#fr-edge)" stroke="#202020"/>' +
      '<path d="M197 48h6" stroke="#292929" stroke-width="1.4"/></g>'
    ).join("");
    return '<svg viewBox="0 0 400 400" aria-hidden="true"><defs>' +
      '<radialGradient id="fr-steel" cx="28%" cy="20%" r="85%"><stop stop-color="#b1b1b1"/>' +
      '<stop offset=".23" stop-color="#626262"/><stop offset=".46" stop-color="#363636"/>' +
      '<stop offset=".65" stop-color="#777"/><stop offset="1" stop-color="#282828"/></radialGradient>' +
      '<linearGradient id="fr-edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dedede"/>' +
      '<stop offset=".28" stop-color="#555"/><stop offset=".56" stop-color="#b1b1b1"/><stop offset="1" stop-color="#303030"/></linearGradient>' +
      '<mask id="fr-cuts"><rect width="400" height="400" fill="white"/>' + holes +
      '<circle cx="200" cy="200" r="22" fill="black"/></mask></defs>' +
      '<g class="fr-wheel"><circle cx="200" cy="200" r="197" fill="#242424" stroke="#777" stroke-width="3"/>' +
      '<circle cx="200" cy="200" r="174" fill="#161616"/>' + grooves +
      '<circle cx="200" cy="200" r="192" fill="url(#fr-steel)" mask="url(#fr-cuts)"/>' +
      '<circle cx="200" cy="200" r="190" fill="none" stroke="url(#fr-edge)" stroke-width="5"/>' +
      '<circle cx="200" cy="200" r="180" fill="none" stroke="#222" stroke-width="2"/>' + screws +
      '<circle cx="200" cy="200" r="39" fill="url(#fr-edge)" stroke="#252525" stroke-width="3"/>' +
      '<circle cx="200" cy="200" r="25" fill="#222" stroke="#999" stroke-width="2"/>' +
      '<circle cx="200" cy="200" r="12" fill="#111" stroke="#666" stroke-width="3"/></g></svg>';
  }
  function createRoom() {
    const host = document.createElement("div");
    host.id = "photography-screening-room";
    document.body.appendChild(host);
    const root = host.attachShadow({mode: "open"});
    root.innerHTML = '<style>' + "/* FRAMES · all effects and variables are confined to the screening room. */\n.frames-room {\n  --grain-opacity: 0.016;\n  --scratch-intensity: 0.025;\n  --flicker-strength: 0.008;\n  --shutter-delay: 220ms;\n  --ink: #e6e6e4;\n  --muted: #a0a0a0;\n  --line: #484848;\n  --mono: \"IBM Plex Mono\", \"Courier New\", monospace;\n  --serif: \"Cormorant Garamond\", \"Playfair Display\", \"Times New Roman\", serif;\n  color: var(--ink);\n  font-family: var(--mono);\n}\n.frames-room *, .frames-room *::before, .frames-room *::after { box-sizing: border-box; }\n.frames-room [hidden] { display: none !important; }\n.frames-room button {\n  font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer;\n}\n.frames-room button:focus-visible {\n  outline: 1px solid var(--ink); outline-offset: 4px;\n}\n.frames-room dialog {\n  position: fixed; inset: 0; width: 100%; height: 100%; height: 100dvh;\n  max-width: none; max-height: none; margin: 0; padding: 0; border: 0;\n  background: #0a0a0b; color: var(--ink); overflow: hidden;\n}\n.frames-room dialog:not([open]) { display: none; }\n.frames-room dialog::backdrop { background: #0a0a0b; }\n.frames-room .fr-view {\n  position: relative; display: flex; flex-direction: column;\n  width: 100%; height: 100%; min-height: 0; overflow: hidden;\n  background: radial-gradient(ellipse at 8% 5%,#1c1c20 0%,#0d0d10 28%,#050507 68%);\n}\n.frames-room .fr-view::after {\n  content: \"\"; position: absolute; inset: 0; z-index: 2; pointer-events: none;\n  background: radial-gradient(ellipse at center,transparent 42%,#0a0a0b9c 100%);\n}\n.frames-room .fr-top {\n  position: absolute; inset: 0 0 auto; z-index: 6; display: flex;\n  align-items: center; justify-content: space-between;\n  padding: clamp(16px,2.6vw,42px) clamp(18px,3vw,48px);\n  font-size: clamp(10px,.85vw,14px); letter-spacing: .06em;\n}\n.frames-room .fr-actions { display: flex; align-items: center; gap: 10px; }\n.frames-room .fr-actions button:hover, .frames-room .fr-close:hover {\n  text-decoration: underline; text-underline-offset: 5px;\n}\n.frames-room .fr-close { margin-left: 10px; font-size: 22px; line-height: 1; }\n.frames-room .fr-stage {\n  position: relative; flex: 1 1 auto; min-height: 0; overflow: hidden;\n}\n.frames-room .fr-reel {\n  position: absolute; z-index: 1; width: clamp(225px,28vw,500px);\n  left: -5.5%; top: clamp(-140px,-6vw,-55px); pointer-events: none;\n  filter: drop-shadow(9px 15px 12px #080808a8);\n}\n.frames-room .fr-reel svg, .frames-room .fr-reel img { display: block; width: 100%; height: auto; }\n.frames-room .fr-wheel { transform-origin: 200px 200px; animation: fr-spin 11s linear infinite; }\n.frames-room .fr-view:not(.is-running) .fr-wheel { animation-play-state: paused; }\n.frames-room .fr-reel.is-nudging { animation: fr-nudge 180ms steps(3,end); }\n@keyframes fr-spin { to { transform: rotate(360deg); } }\n@keyframes fr-nudge { 50% { transform: rotate(2deg); } }\n.frames-room .fr-ribbon {\n  position: absolute; z-index: 1; pointer-events: none; left: 9%; top: 10%;\n  width: 44%; height: 44%;\n}\n.frames-room .fr-heading {\n  position: absolute; z-index: 1; top: 12%; left: 50%; margin: 0;\n  transform: translateX(-50%) scaleX(.90); transform-origin: center;\n  font: 700 clamp(76px,17.4vw,340px)/.78 var(--serif);\n  letter-spacing: -.07em; white-space: nowrap; user-select: none;\n  color: #eaeae8;\n  background: repeating-linear-gradient(95deg,#eaeae8 0 7px,#cececc 7.5px 8px,#eaeae8 9px 17px);\n  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;\n}\n.frames-room .fr-projection {\n  position: absolute; z-index: 3; left: 50%; top: 32%;\n  width: min(52vw,1100px,80vh); transform: translateX(-50%);\n}\n.frames-room .fr-gate {\n  display: block; position: relative; width: 100%;\n  padding: clamp(9px,1.25vw,23px);\n  border: 1px solid #656565 !important; border-radius: clamp(13px,1.6vw,28px);\n  background: linear-gradient(145deg,#222226,#111114 22%,#18181c 75%,#0a0a0c) !important;\n  box-shadow: 0 14px 28px #080808a6, inset 0 0 0 3px #252525, inset 0 0 0 4px #454545;\n  cursor: zoom-in !important; touch-action: pan-y; overflow: hidden;\n}\n.frames-room .fr-aperture {\n  position: relative; display: grid; place-items: center;\n  aspect-ratio: 1.7; overflow: hidden;\n  border: 1px solid #414141; border-radius: 5px; background: #111112;\n}\n.frames-room .fr-projection-img {\n  display: block; width: 100%; height: 100%; max-height: 100%;\n  object-fit: contain; pointer-events: none; user-select: none;\n}\n.frames-room .fr-empty {\n  display: grid; place-content: center; gap: 8px; text-align: center;\n  width: 100%; height: 100%; color: var(--muted);\n  background: radial-gradient(ellipse at center,#202020,#111112 72%);\n}\n.frames-room .fr-empty strong {\n  font: 400 clamp(18px,2.5vw,42px)/1 var(--mono); color: #bcbcbc; letter-spacing: .12em;\n}\n.frames-room .fr-empty small { font: 500 clamp(9px,.7vw,12px)/1.5 var(--mono); letter-spacing: .1em; }\n.frames-room .fr-registration { position: absolute; inset: 7px; pointer-events: none; }\n.frames-room .fr-registration i {\n  position: absolute; width: clamp(10px,1.2vw,22px); height: clamp(10px,1.2vw,22px);\n  border: 0 solid #e6e6e4; opacity: .8;\n}\n.frames-room .fr-registration i:nth-child(1) { top: 0; left: 0; border-width: 1px 0 0 1px; }\n.frames-room .fr-registration i:nth-child(2) { top: 0; right: 0; border-width: 1px 1px 0 0; }\n.frames-room .fr-registration i:nth-child(3) { bottom: 0; left: 0; border-width: 0 0 1px 1px; }\n.frames-room .fr-registration i:nth-child(4) { bottom: 0; right: 0; border-width: 0 1px 1px 0; }\n.frames-room .fr-caption {\n  margin: clamp(10px,1.5vh,22px) 0 0; color: var(--muted); text-align: center;\n  font-size: clamp(9px,.8vw,13px); letter-spacing: .06em; overflow-wrap: anywhere;\n}\n.frames-room .fr-numbers {\n  position: absolute; z-index: 4; left: clamp(16px,3vw,48px); top: 41%;\n  display: grid; gap: clamp(8px,1.4vh,20px); width: 19%;\n}\n.frames-room .fr-numbers button {\n  position: relative; width: fit-content; padding: 3px 0; color: #888;\n  font: 500 clamp(15px,2vw,34px)/1.2 var(--mono); text-align: left;\n}\n.frames-room .fr-numbers button.is-active { color: var(--ink); white-space: nowrap; }\n.frames-room .fr-numbers button.is-active::after {\n  content: \"\"; position: absolute; left: calc(100% + 12px); top: 50%;\n  width: clamp(24px,6vw,110px); border-top: 1px solid var(--ink);\n}\n.frames-room .fr-numbers button.is-active::before {\n  content: \"\"; position: absolute; left: calc(100% + 12px + clamp(24px,6vw,110px) - 5px);\n  top: calc(50% - 3px); width: 7px; height: 7px;\n  border: solid var(--ink); border-width: 1px 1px 0 0; transform: rotate(45deg);\n}\n.frames-room .fr-grain {\n  position: absolute; inset: 0; z-index: 5; width: 100%; height: 100%;\n  opacity: var(--grain-opacity); pointer-events: none; mix-blend-mode: screen;\n}\n.frames-room .fr-view.is-running .fr-aperture-content {\n  animation: fr-weave 1.35s steps(1,end) infinite, fr-lamp 2.7s steps(1,end) infinite;\n}\n.frames-room .fr-aperture-content { position: absolute; inset: 0; width: 100%; height: 100%; display: grid; place-items: center; min-height: 0; }\n.frames-room .fr-projection-img { min-height: 0; min-width: 0; }\n@keyframes fr-weave {\n  0%,100% { transform: translate(0,0); }\n  13% { transform: translate(1px,-1px); }\n  31% { transform: translate(-1px,1px); }\n  55% { transform: translate(.8px,1px); }\n  78% { transform: translate(-1px,-1px); }\n}\n@keyframes fr-lamp {\n  0%,100% { opacity: 1; }\n  17% { opacity: calc(1 - var(--flicker-strength)); }\n  21% { opacity: 1; }\n  66% { opacity: calc(1 - var(--flicker-strength) * .45); }\n}\n.frames-room .fr-shutter {\n  position: absolute; inset: 0; z-index: 2; background: #0a0a0b; opacity: 0; pointer-events: none;\n}\n.frames-room .fr-view.is-switching .fr-shutter {\n  animation: fr-shutter var(--shutter-delay) steps(1,end) both;\n}\n.frames-room .fr-view.is-switching .fr-aperture-content {\n  animation: fr-slip var(--shutter-delay) steps(1,end) both;\n}\n@keyframes fr-shutter { 0%,100% { opacity: 0; } 16%,49% { opacity: .97; } 73% { opacity: .18; } }\n@keyframes fr-slip {\n  0%,100% { transform: translate(0,0); }\n  28% { transform: translate(1px,4px); }\n  57% { transform: translate(-1px,-2px); }\n  78% { transform: translate(0,1px); }\n}\n.frames-room .fr-timeline {\n  position: relative; z-index: 4; flex: 0 0 auto;\n  margin: 0 clamp(14px,2.7vw,44px) clamp(12px,2.4vh,32px);\n  overflow-x: auto; overflow-y: hidden; scrollbar-width: thin; scrollbar-color: #666 #171718;\n}\n.frames-room .fr-track { position: relative; width: 100%; min-width: 0; }\n.frames-room .fr-ruler {\n  position: relative; height: 17px; margin-bottom: 5px;\n  background: linear-gradient(#555,#555) center / 100% 1px no-repeat;\n  display: grid; grid-template-columns: repeat(20,minmax(0,1fr));\n}\n.frames-room .fr-ruler i { position: relative; }\n.frames-room .fr-ruler i::before {\n  content: \"\"; position: absolute; top: 4px; left: 50%; height: 9px; border-left: 1px solid #666;\n}\n.frames-room .fr-playhead {\n  position: absolute; z-index: 1; top: 4px; left: calc(2.5% + var(--progress,0) * 95%);\n  width: 8px; height: 8px; transform: translateX(-50%); background: var(--ink);\n  transition: left .25s ease;\n}\n.frames-room .fr-thumbs {\n  display: grid; grid-template-columns: repeat(20,minmax(0,1fr)); gap: clamp(3px,.4vw,8px);\n}\n.frames-room .fr-thumb { display: grid; gap: 5px; min-width: 0; text-align: center; color: var(--muted) !important; }\n.frames-room .fr-mini {\n  display: grid; place-items: center; position: relative; aspect-ratio: 1.55;\n  background: #1d1d1e; border: 1px solid #414141; border-radius: 3px; overflow: hidden;\n}\n.frames-room .fr-mini::after {\n  content: \"\"; position: absolute; inset: 23%; border: 1px solid #494949; pointer-events: none;\n}\n.frames-room .fr-mini.has-image::after { display: none; }\n.frames-room .fr-mini img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(100%) contrast(1.08) brightness(.75); }\n.frames-room .fr-thumb.is-active { color: var(--ink) !important; }\n.frames-room .fr-thumb.is-active .fr-mini { border-color: var(--ink); box-shadow: 0 0 8px #e6e6e44d; }\n.frames-room .fr-thumb.is-active img { filter: none; }\n.frames-room .fr-thumb small { font: 500 clamp(9px,.7vw,12px)/1.2 var(--mono); }\n.frames-room .fr-overlay {\n  display: flex; flex-direction: column; height: 100%; min-height: 0; padding: clamp(18px,3vw,48px);\n  background: #0a0a0b;\n}\n.frames-room .fr-overlay-head {\n  display: flex; justify-content: space-between; align-items: center; gap: 14px;\n  font-size: clamp(11px,1vw,16px); letter-spacing: .07em;\n}\n.frames-room .fr-overlay-head h2 { margin: 0; font: inherit; }\n.frames-room .fr-index-grid {\n  display: grid; grid-template-columns: repeat(auto-fill,minmax(110px,1fr)); gap: 14px;\n  align-content: start; overflow: auto; padding: 24px 5px 8px;\n}\n.frames-room .fr-index-grid .fr-mini { width: 100%; }\n.frames-room .fr-index-grid .fr-thumb.is-active .fr-mini,\n.frames-room .fr-index-grid .fr-thumb:hover .fr-mini { border-color: var(--ink); }\n.frames-room .fr-index-grid .fr-thumb:hover img { filter: none; }\n.frames-room .fr-light-stage {\n  flex: 1; min-height: 0; display: grid; place-items: center; padding: 20px 0;\n}\n.frames-room .fr-light-stage img { max-width: 100%; max-height: 100%; object-fit: contain; }\n.frames-room .fr-light-stage .fr-empty { width: min(70vw,720px); height: min(48vh,420px); border: 1px solid var(--line); }\n.frames-room .fr-light-nav { display: flex; align-items: center; justify-content: center; gap: 24px; font-size: 12px; }\n.frames-room .fr-light-nav button:hover { text-decoration: underline; text-underline-offset: 4px; }\n@media (max-width: 900px) {\n  .frames-room .fr-reel { width: 32vw; top: -45px; left: -7%; }\n  .frames-room .fr-projection { width: min(65vw,80vh); top: 32%; }\n  .frames-room .fr-numbers { left: 2%; }\n  .frames-room .fr-track { min-width: 1040px; }\n}\n@media (max-width: 600px) {\n  .frames-room .fr-view { overflow-y: auto; }\n  .frames-room .fr-stage { flex: 1 0 max(500px,70vh); min-height: 54vh; overflow: hidden; }\n  .frames-room .fr-top { padding: 16px; }\n  .frames-room .fr-reel { top: -8%; left: -15%; width: 42vw; }\n  .frames-room .fr-ribbon { top: 10%; left: 15%; width: 42%; height: 25%; }\n  .frames-room .fr-heading { top: 16%; font-size: clamp(60px,21vw,130px); }\n  .frames-room .fr-projection { top: 43%; width: 92%; }\n  .frames-room .fr-aperture { height: clamp(150px,42vw,240px); aspect-ratio: auto; }\n  .frames-room .fr-numbers {\n    top: 32%; left: 50%; transform: translateX(-50%); width: auto; display: flex; gap: 12px;\n  }\n  .frames-room .fr-numbers button { font-size: 12px; }\n  .frames-room .fr-numbers button::before, .frames-room .fr-numbers button::after { display: none !important; }\n  .frames-room .fr-timeline { margin: 0 12px 14px; }\n  .frames-room .fr-track { min-width: 1200px; }\n  .frames-room .fr-index-grid { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 10px; }\n}\n/* ---- final polish: bigger frame, no shake, light grain on the photo only (never on the camera frame) ---- */\n.frames-room .fr-view.is-running .fr-aperture-content { animation: none !important; }\n.frames-room .fr-grain { display: none !important; }\n.frames-room .fr-aperture-content::after, .frames-room .fr-light-stage::after {\n  content: ''; position: absolute; inset: 0; z-index: 4; pointer-events: none;\n  background-image: url(data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27180%27%20height%3D%27180%27%3E%3Cfilter%20id%3D%27n%27%20x%3D%270%27%20y%3D%270%27%20width%3D%27100%25%27%20height%3D%27100%25%27%3E%3CfeTurbulence%20type%3D%27fractalNoise%27%20baseFrequency%3D%270.85%27%20numOctaves%3D%272%27%20stitchTiles%3D%27stitch%27%2F%3E%3CfeColorMatrix%20values%3D%270.33%200.33%200.33%200%200%200.33%200.33%200.33%200%200%200.33%200.33%200.33%200%200%200%200%200%201%200%27%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20filter%3D%27url%28%23n%29%27%2F%3E%3C%2Fsvg%3E); background-size: 180px 180px;\n  mix-blend-mode: overlay; opacity: .35;\n}\n.frames-room .fr-light-stage { position: relative; }\n.frames-room .fr-light-stage img { position: absolute; inset: 20px 0; width: 100%; height: calc(100% - 40px); max-width: none; max-height: none; object-fit: contain; }\n@media (min-width: 601px) {\n  .frames-room .fr-projection { top: 16%; width: min(68vw, 1200px, calc((100vh - 290px) * 1.3)); }\n  .frames-room .fr-stage { container-type: size; }\n  .frames-room .fr-projection { width: min(68cqw, 1200px, calc((84cqh - 46px) * 1.3)); }\n  .frames-room .fr-aperture { aspect-ratio: 1.3; }\n  .frames-room .fr-heading { top: 2%; font-size: clamp(70px,13.5vw,300px); }\n}\n@media (max-width: 600px) {\n  .frames-room .fr-stage { flex: 1 0 max(700px, 86vh); }\n  .frames-room .fr-projection { top: 37%; width: 94%; }\n  .frames-room .fr-aperture { height: clamp(300px, 92vw, 470px); aspect-ratio: auto; }\n}\n\n.frames-room .fr-numbers button { min-height: 36px; min-width: 34px; }\n.frames-room .fr-actions button, .frames-room .fr-actions .fr-close { min-height: 40px; min-width: 40px; padding-left: 10px; padding-right: 10px; }\n@media (prefers-reduced-motion: reduce) {\n  .frames-room *, .frames-room *::before, .frames-room *::after {\n    animation-duration: .01ms !important; animation-iteration-count: 1 !important;\n    transition-duration: .01ms !important; scroll-behavior: auto !important;\n  }\n  .frames-room .fr-grain { display: none; }\n}\n" + '</style><div class="frames-room">' +
      '<dialog class="fr-main" aria-label="Photography screening room">' +
      '<div class="fr-view"><div class="fr-top"><span>REEL NO. 01</span><div class="fr-actions">' +
      '<button type="button" data-action="play">PAUSE</button><span aria-hidden="true">/</span>' +
      '<button type="button" data-action="index">INDEX</button>' +
      '<button type="button" class="fr-close" data-action="close" aria-label="Close screening room" title="Close screening room">×</button></div></div>' +
      '<div class="fr-stage"><div class="fr-reel"></div>' +
      '<svg class="fr-ribbon" viewBox="0 0 650 260" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 230 C145 255 220 40 360 47 S520 115 650 202" fill="none" stroke="#171717" stroke-width="19"/>' +
      '<path d="M0 222 C145 247 220 32 360 39 S520 107 650 194 M0 238 C145 263 220 48 360 55 S520 123 650 210" fill="none" stroke="#777" stroke-width="2" stroke-dasharray="3 7"/></svg>' +
      '<h1 class="fr-heading">FRAMES</h1><div class="fr-numbers" aria-label="Nearby frames"></div>' +
      '<div class="fr-projection"><button type="button" class="fr-gate" data-action="light" aria-label="Inspect current frame">' +
      '<span class="fr-aperture"><span class="fr-aperture-content"><img class="fr-projection-img" alt="" hidden draggable="false">' +
      '<span class="fr-empty"><strong></strong><small>' + EMPTY_LABEL + '</small></span></span>' +
      '<span class="fr-registration" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="fr-shutter" aria-hidden="true"></span></span></button>' +
      '<p class="fr-caption" aria-live="polite"></p></div></div>' +
      '<canvas class="fr-grain" aria-hidden="true"></canvas>' +
      '<div class="fr-timeline" aria-label="Frame timeline"><div class="fr-track">' +
      '<div class="fr-ruler" aria-hidden="true"><span class="fr-playhead"></span></div><div class="fr-thumbs"></div></div></div>' +
      '</div></dialog>' +
      '<dialog class="fr-index" aria-label="Contact sheet index"><div class="fr-overlay">' +
      '<div class="fr-overlay-head"><h2>CONTACT SHEET / ' + N + ' FRAMES</h2>' +
      '<button type="button" data-action="close-index">CLOSE ×</button></div><div class="fr-index-grid"></div></div></dialog>' +
      '<dialog class="fr-light" aria-label="Clean frame lightbox"><div class="fr-overlay">' +
      '<div class="fr-overlay-head"><h2 class="fr-light-label"></h2><button type="button" data-action="close-light">CLOSE ×</button></div>' +
      '<div class="fr-light-stage"><img alt="" hidden><span class="fr-empty"><strong></strong><small>' + EMPTY_LABEL + '</small></span></div>' +
      '<div class="fr-light-nav"><button type="button" data-action="prev">← PREV</button>' +
      '<span class="fr-light-count"></span><button type="button" data-action="next">NEXT →</button></div></div></dialog></div>';
    const $ = s => root.querySelector(s), all = s => Array.from(root.querySelectorAll(s));
    const main = $(".fr-main"), view = $(".fr-view"), index = $(".fr-index"), light = $(".fr-light");
    const gate = $(".fr-gate"), reel = $(".fr-reel"), timeline = $(".fr-timeline");
    if (FILM_REEL_ASSET_URL) {
      const custom = document.createElement("img");
      custom.alt = ""; custom.src = FILM_REEL_ASSET_URL;
      custom.onerror = () => { reel.innerHTML = reelSVG(); };
      reel.appendChild(custom);
    } else reel.innerHTML = reelSVG();
    let active = 0, playing = !reduced.matches && HAS_PHOTOS, hovering = false, timer = 0, swap = 0, clear = 0;
    let grainTimer = 0, nudged = 0, pointer = null, suppressClick = 0;
    if (!HAS_PHOTOS) {
      root.querySelectorAll('.fr-actions [data-action="play"], .fr-actions [data-action="index"], .fr-actions > span, .fr-thumbs, .fr-ruler, .fr-numbers').forEach(e => { e.hidden = true; });
    }
    const thumbButtons = [], indexButtons = [];
    function makeThumb(i, parent, list) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "fr-thumb"; b.dataset.frame = String(i);
      b.setAttribute("aria-label", "Frame " + number(i) + (frameData(i) ? " — " + frameData(i).title : " — empty slot"));
      const mini = document.createElement("span"); mini.className = "fr-mini";
      const f = frameData(i);
      if (f) {
        const img = document.createElement("img"); img.alt = ""; img.loading = "lazy"; img.decoding = "async"; img.src = artUrl(f.thumb, "thumb");
        mini.classList.add("has-image"); mini.appendChild(img);
        img.onerror = () => {img.remove(); mini.classList.remove("has-image");};
      }
      const n = document.createElement("small"); n.textContent = number(i);
      b.append(mini, n); parent.appendChild(b); list.push(b);
    }
    for (let i = 0; i < N; i++) {
      const tick = document.createElement("i"); $(".fr-ruler").appendChild(tick);
      makeThumb(i, $(".fr-thumbs"), thumbButtons); makeThumb(i, $(".fr-index-grid"), indexButtons);
    }
    function label(i) {
      const f = frameData(i);
      if (!HAS_PHOTOS) return "COMING SOON";
      return number(i) + " / " + String(N).padStart(2, "0") + " — " + (f ? f.title.toUpperCase() : (HAS_PHOTOS ? "EMPTY SLOT" : "COMING SOON"));
    }
    function paintImage(container, i) {
      const img = container.querySelector("img"), empty = container.querySelector(".fr-empty");
      const f = frameData(i);
      img.onerror = null; img.hidden = true; img.removeAttribute("src");
      empty.hidden = false; empty.querySelector("strong").textContent = HAS_PHOTOS ? "FRAME " + number(i) : "COMING SOON";
      empty.querySelector("small").textContent = EMPTY_LABEL;
      if (f) {
        img.alt = f.title; img.hidden = false; empty.hidden = true;
        img.onerror = () => {
          img.hidden = true; empty.hidden = false;
          empty.querySelector("small").textContent = "IMAGE UNAVAILABLE";
        };
        img.decoding = "async"; img.src = artUrl(f.src, (container && container.classList && container.classList.contains("fr-light-stage")) ? "full" : "fit");
      } else img.alt = "";
    }
    function nearby() {
      const box = $(".fr-numbers"); box.replaceChildren();
      for (let d = -2; d <= 2; d++) {
        const i = wrap(active + d), b = document.createElement("button");
        b.type = "button"; b.dataset.frame = String(i); b.textContent = d === 0 ? "[ " + number(i) + " ]" : number(i);
        b.classList.toggle("is-active", d === 0);
        b.setAttribute("aria-label", "Go to frame " + number(i)); box.appendChild(b);
      }
    }
    function mark() {
      $(".fr-caption").textContent = label(active);
      $(".fr-playhead").style.setProperty("--progress", N > 1 ? active / (N - 1) : 0);
      thumbButtons.concat(indexButtons).forEach(b => {
        const current = +b.dataset.frame === active;
        b.classList.toggle("is-active", current);
        b.setAttribute("aria-current", current ? "true" : "false");
      });
      nearby();
      const thumb = thumbButtons[active];
      if (timeline.scrollWidth > timeline.clientWidth && thumb.offsetWidth) {
        const a = thumb.getBoundingClientRect(), r = timeline.getBoundingClientRect();
        timeline.scrollTo({left: timeline.scrollLeft + a.left + a.width / 2 - r.left - r.width / 2,
          behavior: reduced.matches ? "instant" : "smooth"});
      }
      if (light.open) {
        $(".fr-light-label").textContent = label(active);
        $(".fr-light-count").textContent = number(active) + " / " + N;
        paintImage($(".fr-light-stage"), active);
      }
    }
    function delayMs() {
      const val = getComputedStyle(view).getPropertyValue("--shutter-delay").trim();
      const n = parseFloat(val);
      return Number.isFinite(n) ? Math.max(0, val.endsWith("ms") ? n : n * 1000) : 220;
    }
    function choose(i, shutter = true) {
      const next = wrap(i);
      if (next === active) return;
      active = next; clearTimeout(swap); clearTimeout(clear); mark();
      view.classList.remove("is-switching");
      if (shutter && !reduced.matches && main.open) {
        void view.offsetWidth;
        view.classList.add("is-switching");
        const ms = delayMs();
        swap = setTimeout(() => paintImage($(".fr-aperture-content"), active), ms * .50);
        clear = setTimeout(() => view.classList.remove("is-switching"), ms + 30);
      } else paintImage($(".fr-aperture-content"), active);
      if (shutter && !playing && !reduced.matches) {
        reel.classList.remove("is-nudging"); void reel.offsetWidth; reel.classList.add("is-nudging");
        clearTimeout(nudged); nudged = setTimeout(() => reel.classList.remove("is-nudging"), 200);
      }
      schedule();
    }
    // Small repeating 128px silver-halide buffer, updated at 10 fps only while running.
    const canvas = $(".fr-grain"), ctx = canvas.getContext("2d");
    const tile = document.createElement("canvas"); tile.width = tile.height = 128;
    const tc = tile.getContext("2d"), pixels = tc?.createImageData(128,128);
    function grain() {
      if (!ctx || !tc || !pixels || reduced.matches || !main.open || document.hidden) return;
      const w = Math.min(1024, Math.max(1, Math.round(view.clientWidth * .75)));
      const h = Math.min(640, Math.max(1, Math.round(view.clientHeight * .75)));
      if (canvas.width !== w || canvas.height !== h) {canvas.width = w; canvas.height = h;}
      const p = pixels.data;
      for (let i = 0; i < p.length; i += 4) {
        const v = (108 + Math.random() * 44) | 0;
        p[i] = p[i + 1] = p[i + 2] = v; p[i + 3] = 255;
      }
      tc.putImageData(pixels, 0, 0);
      ctx.clearRect(0,0,w,h); ctx.fillStyle = ctx.createPattern(tile,"repeat"); ctx.fillRect(0,0,w,h);
      const strength = parseFloat(getComputedStyle(view).getPropertyValue("--scratch-intensity")) || 0;
      if (Math.random() < strength * .22) {
        const x = Math.random() * w, y = Math.random() * h * .3;
        ctx.strokeStyle = "rgba(235,235,235," + Math.min(.35, strength) + ")";
        ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x + 1,y + h * (.2 + Math.random() * .55)); ctx.stroke();
      }
    }
    function running() { return main.open && playing && !hovering && !index.open && !light.open && !document.hidden; }
    function grainActive() { return false; } // grain is now a static CSS overlay on the photo only
    function schedule() {
      clearTimeout(timer); timer = 0;
      const run = running();
      view.classList.toggle("is-running", run);
      $('[data-action="play"]').textContent = playing ? "PAUSE" : "PLAY";
      $('[data-action="play"]').setAttribute("aria-label", playing ? "Pause autoplay" : "Play slideshow");
      if (run) {
        timer = setTimeout(() => choose(active + 1), 4500);
      }
      // Keep ambient grain gently alive even while hovering over a frame so it NEVER freezes!
      if (grainActive()) {
        if (!grainTimer) { grain(); grainTimer = setInterval(grain, 85); }
      } else if (grainTimer) {
        clearInterval(grainTimer); grainTimer = 0;
      }
    }
    function closeRoom() {
      if (index.open) index.close(); if (light.open) light.close();
      main.close();
    }
    function openIndex() { index.showModal(); schedule(); }
    function openLight() {
      $(".fr-light-label").textContent = label(active);
      $(".fr-light-count").textContent = number(active) + " / " + N;
      paintImage($(".fr-light-stage"), active); light.showModal(); schedule();
    }
    root.addEventListener("click", e => {
      if (e.target === index) {index.close(); return;}
      if (e.target === light || e.target === $(".fr-light-stage")) {light.close(); return;}
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.frame !== undefined) {
        if (index.open) index.close();
        choose(+b.dataset.frame); schedule(); return;
      }
      switch (b.dataset.action) {
        case "play": playing = !playing; schedule(); break;
        case "index": openIndex(); break;
        case "light": if (HAS_PHOTOS && performance.now() > suppressClick) openLight(); break;
        case "close": closeRoom(); break;
        case "close-index": index.close(); schedule(); break;
        case "close-light": light.close(); schedule(); break;
        case "prev": choose(active - 1, false); break;
        case "next": choose(active + 1, false); break;
      }
    });
    gate.addEventListener("pointerenter", e => {if (e.pointerType === "mouse") {hovering = true; schedule();}});
    gate.addEventListener("pointerleave", e => {if (e.pointerType === "mouse") {hovering = false; schedule();}});
    gate.addEventListener("pointerdown", e => {
      pointer = {id:e.pointerId, x:e.clientX};
      try { gate.setPointerCapture(e.pointerId); } catch (_) {}
    });
    gate.addEventListener("pointerup", e => {
      if (!pointer || pointer.id !== e.pointerId) return;
      const dx = e.clientX - pointer.x; pointer = null;
      if (Math.abs(dx) > 38) {
        suppressClick = performance.now() + 400; choose(active + (dx < 0 ? 1 : -1));
      }
    });
    gate.addEventListener("pointercancel", () => {pointer = null;});
    [index, light].forEach(d => {
      d.addEventListener("cancel", e => {e.preventDefault(); d.close(); schedule();});
      d.addEventListener("close", schedule);
    });
    main.addEventListener("cancel", e => {e.preventDefault(); closeRoom();});
    main.addEventListener("close", () => {
      hovering = false; clearTimeout(swap); clearTimeout(clear); clearTimeout(nudged);
      view.classList.remove("is-switching"); paintImage($(".fr-aperture-content"), active);
      schedule(); window.dispatchEvent(new Event("photography-archive:close"));
    });
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("keydown", e => {
      if (!main.open) return;
      const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 :
        e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (e.key === "Escape") {
        e.preventDefault(); e.stopImmediatePropagation();
        if (light.open) light.close(); else if (index.open) index.close(); else closeRoom();
        schedule(); return;
      }
      if (step) {
        e.preventDefault(); e.stopImmediatePropagation();
        if (index.open) {
          const focused = root.activeElement, i = focused?.dataset.frame;
          indexButtons[wrap(i === undefined ? active : +i + step)].focus();
        } else choose(active + step, !light.open);
      } else if (e.code === "Space" && !index.open && !light.open &&
                 !["INPUT","TEXTAREA"].includes(e.target?.tagName)) {
        e.preventDefault(); e.stopImmediatePropagation(); playing = !playing; schedule();
      }
    }, true);
    reduced.addEventListener?.("change", () => {if (reduced.matches) playing = false; schedule();});
    nearby(); mark(); paintImage($(".fr-aperture-content"), active);
    return {
      open() {
        if (main.open) return;
        hovering = false; main.showModal(); schedule();
      }
    };
  }
  window.addEventListener("photography-archive:open", () => {
    if (!ui) ui = createRoom();
    ui.open();
  });
})();
}
