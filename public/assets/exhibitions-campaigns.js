/* Hannibal Campaigns, Gaming, Muraqqa & Social Media Exhibitions (Recovered Classic Script) */
(function () {
  var origAdd = document.addEventListener.bind(document);
  document.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded' && document.readyState !== 'loading' && typeof fn === 'function') {
      Promise.resolve().then(function () { fn.call(document, new Event('DOMContentLoaded')); });
      return;
    }
    return origAdd(type, fn, opts);
  };
  try {
(()=>{
const GAME_CSS="/* Gaming archive. All rules are confined to the ArtShow shadow root. */\n#as.gaming-archive {\n  --ga-bg: #06070b;\n  --ga-surface: #0c0e16;\n  --ga-ink: #f5f7fa;\n  --ga-muted: #b0b5c5;\n  --ga-line: rgba(255,255,255,.12);\n  --ga-cyan: #00f0ff;\n  --ga-pink: #ff1f71;\n  --ga-display: \"Game Archive Display\", \"Arial Black\", Arial, sans-serif;\n  --ga-mono: \"Game Archive Mono\", \"Courier New\", monospace;\n  color: var(--ga-ink);\n  font-family: var(--ga-display);\n  background:\n    radial-gradient(ellipse 52% 38% at 91% 10%, rgba(0,217,235,.22), transparent 74%),\n    radial-gradient(ellipse 60% 44% at 6% 51%, rgba(119,52,223,.23), transparent 76%),\n    radial-gradient(ellipse 47% 35% at 82% 89%, rgba(255,31,113,.16), transparent 72%),\n    linear-gradient(135deg, #06070b 0%, #111026 38%, #07151e 69%, #100b1b 100%);\n  background-attachment: fixed;\n  overscroll-behavior: contain;\n}\n.gaming-archive [hidden] { display: none !important; }\n.gaming-archive button:focus-visible, .gaming-archive a:focus-visible {\n  outline: 2px solid var(--ga-cyan); outline-offset: 4px;\n}\n.gaming-archive .ga-sr {\n  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;\n  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;\n}\n.gaming-archive .ga-exit {\n  position: fixed; top: clamp(14px, 2.2vw, 32px); right: clamp(16px, 3vw, 48px);\n  z-index: 12; padding: 10px 15px; border: 1px solid var(--ga-line); border-radius: 3px;\n  color: var(--ga-ink); background: rgba(10,12,23,.78); backdrop-filter: blur(12px);\n  font: 600 11px/1 var(--ga-mono); letter-spacing: .055em; text-transform: uppercase;\n}\n.gaming-archive .ga-exit:hover { border-color: var(--ga-pink); }\n.gaming-archive .ga-section { position: relative; padding-inline: clamp(20px, 5vw, 88px); }\n.gaming-archive .ga-inner { width: min(100%, 1600px); margin-inline: auto; }\n.gaming-archive .ga-corners { position: absolute; inset: 16px; pointer-events: none; }\n.gaming-archive .ga-corners i {\n  position: absolute; width: clamp(20px, 2.8vw, 42px); height: clamp(20px, 2.8vw, 42px);\n  border: 0 solid rgba(255,255,255,.25);\n}\n.gaming-archive .ga-corners i:nth-child(1) { top: 0; left: 0; border-top-width: 1px; border-left-width: 1px; }\n.gaming-archive .ga-corners i:nth-child(2) { top: 0; right: 0; border-top-width: 1px; border-right-width: 1px; }\n.gaming-archive .ga-corners i:nth-child(3) { bottom: 0; left: 0; border-bottom-width: 1px; border-left-width: 1px; }\n.gaming-archive .ga-corners i:nth-child(4) { bottom: 0; right: 0; border-bottom-width: 1px; border-right-width: 1px; }\n.gaming-archive .ga-tag {\n  margin: 0; color: var(--ga-muted); font: 600 clamp(10px, .8vw, 13px)/1.5 var(--ga-mono);\n  letter-spacing: .09em; text-transform: uppercase;\n}\n.gaming-archive .ga-hero { padding-inline: 0; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; overflow: hidden; }\n.gaming-archive .ga-hero .ga-corners { inset: 16px 16px 48px; }\n.gaming-archive .ga-hero-inner {\n  width: min(100%,1600px); padding-inline: clamp(20px,5vw,88px); position: relative; flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;\n  padding: clamp(62px, 9vh, 108px) 0 clamp(24px, 4vh, 54px);\n}\n.gaming-archive .ga-hero .ga-tag { display: flex; align-items: center; gap: 10px; margin-bottom: clamp(16px, 2vh, 28px); }\n.gaming-archive .ga-hero .ga-tag::before, .gaming-archive .ga-hero .ga-tag::after {\n  content: \"\"; width: 14px; height: 1px; background: var(--ga-cyan); opacity: .75;\n}\n.gaming-archive .ga-hero .ga-tag::after { background: var(--ga-pink); }\n.gaming-archive .ga-stage { position: relative; width: 100%; }\n.gaming-archive .ga-title-stack { pointer-events: none; }\n.gaming-archive .ga-title-row { display: block; width: 100%; height: clamp(36px, min(11.2vw, 16.3vh), 190px); overflow: visible; }\n.gaming-archive .ga-title-row text {\n  font-family: var(--ga-display); font-size: 132px; font-weight: 700; letter-spacing: -5px;\n}\n.gaming-archive .ga-title-solid { fill: var(--ga-ink); filter: drop-shadow(0 0 9px rgba(0,240,255,.18)); }\n.gaming-archive .ga-title-cyan { fill: var(--ga-cyan); opacity: .72; }\n.gaming-archive .ga-title-pink { fill: var(--ga-pink); opacity: .72; }\n.gaming-archive .ga-title-outline { fill: none; stroke: var(--ga-ink); stroke-width: 1px; }\n.gaming-archive .ga-row-2 { opacity: .35; }\n.gaming-archive .ga-row-3 { opacity: .15; }\n.gaming-archive .ga-hero-plates {\n  position: relative; z-index: 2; display: flex; align-items: flex-start; justify-content: center;\n  gap: clamp(22px, 3.5vw, 62px); margin-top: clamp(-295px, -17vw, -44px); padding-bottom: 16px;\n}\n.gaming-archive .ga-hero-card {\n  --tone: var(--ga-cyan); width: clamp(150px, min(19.5vw, 28vh), 318px);\n  rotate: -4deg; background: linear-gradient(140deg,#233441,#0b0e17 30%,#15212b);\n  box-shadow: 0 0 0 1px color-mix(in srgb,var(--tone) 48%,transparent), 0 14px 38px #0008,\n    0 0 30px color-mix(in srgb,var(--tone) 18%,transparent);\n  border-radius: 3px;\n}\n.gaming-archive .ga-hero-card:nth-child(2) { --tone: var(--ga-pink); rotate: 4deg; margin-top: clamp(16px,3vh,38px); }\n.gaming-archive .ga-plate {\n  position: relative; display: block; width: 100%; padding: 4px; border: 1px solid rgba(255,255,255,.17);\n  border-radius: 3px; background: #0c0e16; overflow: hidden; text-align: left;\n  transition: border-color .24s, box-shadow .24s, transform .18s ease-out;\n}\n.gaming-archive .ga-plate img {\n  display: block; width: 100%; aspect-ratio: 9 / 16; object-fit: contain; background: #090a13;\n}\n.gaming-archive .ga-hero-card .ga-plate {\n  transform: perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));\n}\n.gaming-archive .ga-plate:hover, .gaming-archive .ga-plate:focus-visible {\n  border-color: var(--tone, var(--ga-cyan));\n  box-shadow: 0 0 24px color-mix(in srgb,var(--tone,var(--ga-cyan)) 20%,transparent);\n}\n.gaming-archive .ga-plate.has-pointer { cursor: none; }\n.gaming-archive .ga-plate.has-pointer::after {\n  content: \"[ VIEW ]\"; position: absolute; left: var(--px,50%); top: var(--py,50%);\n  transform: translate(-50%,-50%); display: grid; place-items: center; width: 54px; height: 54px;\n  border: 1px solid var(--ga-cyan); border-radius: 50%; background: rgba(6,7,11,.8);\n  color: var(--ga-ink); font: 600 9px/1 var(--ga-mono); pointer-events: none;\n}\n.gaming-archive .ga-card-caption {\n  display: flex; justify-content: space-between; gap: 8px; padding: 6px 9px;\n  color: var(--ga-muted); font: 500 9px/1 var(--ga-mono); letter-spacing: .06em;\n}\n.gaming-archive .ga-callout {\n  position: absolute; top: 67%; display: flex; align-items: center; gap: 10px;\n  color: var(--ga-muted); font: 500 clamp(9px,.75vw,12px)/1.4 var(--ga-mono);\n  text-transform: uppercase; pointer-events: none;\n}\n.gaming-archive .ga-callout::after { content: \"\"; width: clamp(24px,4vw,70px); height: 1px; background: var(--ga-cyan); opacity: .65; }\n.gaming-archive .ga-callout.left { left: 0; }\n.gaming-archive .ga-callout.right { right: 0; flex-direction: row-reverse; }\n.gaming-archive .ga-callout.right::after { background: var(--ga-pink); }\n.gaming-archive .ga-explore {\n  margin-top: 12px; color: var(--ga-muted); font: 600 11px/1.3 var(--ga-mono);\n  letter-spacing: .08em; text-transform: uppercase; padding: 8px;\n}\n.gaming-archive .ga-explore:hover { color: var(--ga-ink); }\n.gaming-archive .ga-ticker {\n  overflow: hidden; border-block: 1px solid var(--ga-line); background: rgba(12,14,22,.74);\n  color: var(--ga-muted); padding: 10px 0; white-space: nowrap;\n}\n.gaming-archive .ga-ticker-track {\n  display: flex; width: max-content; animation: ga-ticker 34s linear infinite;\n  font: 600 10px/1.4 var(--ga-mono); letter-spacing: .11em; text-transform: uppercase;\n}\n.gaming-archive .ga-ticker-track span { padding-right: 18px; }\n.gaming-archive .ga-ticker-track b { color: var(--ga-cyan); padding-right: 18px; }\n@keyframes ga-ticker { to { transform: translateX(-50%); } }\n.gaming-archive .ga-gallery, .gaming-archive .ga-mission { padding-block: clamp(72px, 9vw, 150px); }\n.gaming-archive .ga-gallery { border-bottom: 1px solid var(--ga-line); scroll-margin-top: 62px; }\n.gaming-archive .ga-heading { text-align: center; }\n.gaming-archive .ga-heading h2 {\n  margin: 14px 0; color: var(--ga-ink); font: 700 clamp(38px,6.1vw,100px)/.98 var(--ga-display);\n  letter-spacing: -.065em; text-transform: uppercase;\n}\n.gaming-archive .ga-subtitle { max-width: 580px; margin: 0 auto; color: var(--ga-muted); font-size: clamp(15px,1.3vw,20px); }\n.gaming-archive .ga-filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin: 32px 0 46px; }\n.gaming-archive .ga-filters button {\n  padding: 10px 13px; color: var(--ga-muted); border-bottom: 1px solid transparent;\n  font: 600 11px/1.4 var(--ga-mono); text-transform: uppercase; letter-spacing: .055em;\n}\n.gaming-archive .ga-filters button[aria-pressed=\"true\"] { color: var(--ga-ink); border-color: var(--ga-cyan); }\n.gaming-archive .ga-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: clamp(16px,2vw,34px); }\n.gaming-archive .ga-card {\n  --tone: var(--ga-cyan);\n  display: grid; grid-template-columns: minmax(0,1.05fr) minmax(0,.85fr); gap: clamp(14px,2vw,34px);\n  align-items: center; padding: clamp(13px,1.5vw,26px); border: 1px solid var(--ga-line);\n  background: rgba(12,14,22,.72); backdrop-filter: blur(12px);\n  transition: border-color .24s, box-shadow .24s;\n}\n.gaming-archive .ga-card:hover, .gaming-archive .ga-card:focus-within {\n  border-color: color-mix(in srgb,var(--tone) 48%,transparent);\n  box-shadow: 0 0 30px color-mix(in srgb,var(--tone) 11%,transparent);\n}\n.gaming-archive .ga-card h3 {\n  margin: 10px 0 12px; color: var(--ga-ink); font: 700 clamp(20px,2.1vw,38px)/1.07 var(--ga-display);\n  letter-spacing: -.045em; text-transform: uppercase; overflow-wrap: anywhere;\n}\n.gaming-archive .ga-index, .gaming-archive .ga-pill, .gaming-archive .ga-palette-label {\n  color: var(--ga-muted); font: 500 10px/1.4 var(--ga-mono); text-transform: uppercase; letter-spacing: .06em;\n}\n.gaming-archive .ga-pill { display: inline-block; border: 1px solid var(--ga-line); padding: 5px 8px; }\n.gaming-archive .ga-rule { height: 1px; margin: 19px 0; background: var(--ga-line); }\n.gaming-archive .ga-palette { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 5px 8px; margin-top: 8px; }\n.gaming-archive .ga-swatch {\n  display: flex; align-items: center; gap: 6px; color: var(--ga-muted); text-align: left;\n  font: 500 clamp(9px,.75vw,12px)/1.3 var(--ga-mono); letter-spacing: -.05em;\n}\n.gaming-archive .ga-swatch i { display: block; width: 11px; height: 11px; flex: 0 0 11px; border-radius: 50%; background: var(--swatch); }\n.gaming-archive .ga-swatch[aria-pressed=\"true\"] i { outline: 1px solid var(--swatch); outline-offset: 3px; }\n.gaming-archive .ga-mission { text-align: center; }\n.gaming-archive .ga-mission h2 { font-size: clamp(34px,5.7vw,92px); }\n.gaming-archive .ga-register {\n  display: inline-flex; align-items: center; gap: 12px; margin: 18px 0 0; padding: 16px 22px;\n  color: var(--ga-ink); text-decoration: none; border: 1px solid transparent; border-radius: 3px;\n  background: linear-gradient(#11121b,#11121b) padding-box, linear-gradient(110deg,var(--ga-pink),var(--ga-cyan),var(--ga-pink)) border-box;\n  font: 600 clamp(11px,1vw,14px)/1.2 var(--ga-mono); letter-spacing: .05em; text-transform: uppercase;\n  transition: box-shadow .24s, transform .24s;\n}\n.gaming-archive .ga-register:hover { transform: translateY(-3px); box-shadow: 0 0 24px rgba(255,31,113,.22); }\n.gaming-archive .ga-info {\n  display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); margin-top: clamp(48px,6vw,95px);\n  border: 1px solid var(--ga-line); text-align: left; background: rgba(12,14,22,.65);\n}\n.gaming-archive .ga-info > div { min-width: 0; padding: clamp(16px,2vw,32px); }\n.gaming-archive .ga-info > div + div { border-left: 1px solid var(--ga-line); }\n.gaming-archive .ga-info p { margin: 9px 0 0; color: var(--ga-ink); font-size: clamp(14px,1.2vw,19px); overflow-wrap: anywhere; }\n.gaming-archive .ga-info a { color: var(--ga-ink); text-decoration: underline; text-underline-offset: 3px; }\n.gaming-archive .ga-lightbox {\n  position: fixed; inset: 0; z-index: 120; display: flex; flex-direction: column;\n  padding: 12px clamp(16px,4vw,70px) 22px; background: rgba(3,4,10,.95); backdrop-filter: blur(18px);\n}\n.gaming-archive .ga-lightbar { display: flex; justify-content: space-between; align-items: center; min-height: 60px; border-bottom: 1px solid var(--ga-line); }\n.gaming-archive .ga-lightbar button, .gaming-archive .ga-light-nav {\n  border: 1px solid var(--ga-line); padding: 8px 12px; border-radius: 3px; color: var(--ga-ink);\n  font: 600 12px/1 var(--ga-mono);\n}\n.gaming-archive .ga-light-layout { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0,1fr) minmax(210px,300px); align-items: center; gap: 30px; }\n.gaming-archive .ga-light-stage { height: 100%; min-height: 0; display: grid; grid-template-columns: 40px minmax(0,1fr) 40px; align-items: center; gap: 10px; }\n.gaming-archive .ga-light-image { min-height: 0; height: 100%; display: grid; place-items: center; }\n.gaming-archive .ga-light-image img { width: auto; height: auto; max-width: 100%; max-height: 100%; box-shadow: 0 12px 40px #0008; }\n.gaming-archive .ga-light-info { border-left: 1px solid var(--ga-line); padding-left: 20px; }\n.gaming-archive .ga-light-info h2 { margin: 10px 0; font: 700 clamp(26px,3vw,48px)/1.05 var(--ga-display); }\n@media (max-width: 1100px) {\n  .gaming-archive .ga-callout { display: none; }\n}\n@media (max-width: 900px) {\n  .gaming-archive .ga-card { grid-template-columns: 1fr; align-items: start; }\n  .gaming-archive .ga-card .ga-plate { width: min(100%,340px); margin-inline: auto; }\n}\n@media (max-width: 700px) {\n  .gaming-archive .ga-section { padding-inline: 20px; }\n  .gaming-archive .ga-hero-plates { gap: 16px; margin-top: -6vw; }\n  .gaming-archive .ga-hero-card { width: min(37vw,205px); }\n  .gaming-archive .ga-title-row { height: clamp(34px,10vw,75px); }\n  .gaming-archive .ga-hero-card:nth-child(2) { margin-top: 14px; }\n  .gaming-archive .ga-hero .ga-corners { inset: 8px 8px 44px; }\n  .gaming-archive .ga-grid, .gaming-archive .ga-info { grid-template-columns: 1fr; }\n  .gaming-archive .ga-info > div + div { border-left: 0; border-top: 1px solid var(--ga-line); }\n  .gaming-archive .ga-light-layout { display: flex; flex-direction: column; align-items: stretch; overflow: auto; gap: 15px; }\n  .gaming-archive .ga-light-stage { flex: 0 0 55dvh; height: 55dvh; grid-template-columns: 36px minmax(0,1fr) 36px; gap: 5px; }\n  .gaming-archive .ga-light-info { border-left: 0; border-top: 1px solid var(--ga-line); padding: 14px 0; }\n}\n@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {\n  .gaming-archive .ga-plate.has-pointer { cursor: pointer; }\n  .gaming-archive .ga-plate.has-pointer::after { display: none; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .gaming-archive *, .gaming-archive *::before, .gaming-archive *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }\n}\n.gaming-archive .ga-row-2 { transform: translateX(calc(var(--ga-shift,0px) * -1)); }\n.gaming-archive .ga-row-3 { transform: translateX(var(--ga-shift,0px)); }\n.gaming-archive .ga-reveal { opacity: 0; translate: 0 20px; transition: opacity .55s ease, translate .55s ease; }\n.gaming-archive .ga-reveal.ga-visible, .gaming-archive .ga-reveal:focus-within { opacity: 1; translate: 0 0; }\n@media (prefers-reduced-motion: reduce) {\n  .gaming-archive .ga-reveal { opacity: 1; translate: none; }\n  .gaming-archive .ga-row-2, .gaming-archive .ga-row-3 { transform: none; }\n}\n@media (max-width: 700px) {\n  .gaming-archive .ga-hero { padding-inline: 0; }\n  .gaming-archive .ga-hero-inner { padding-inline: 20px; }\n}\n";

const css=`
:host{all:initial}*{box-sizing:border-box}
#as{position:relative;width:min(1360px,100%);height:min(94vh,960px);margin:auto;border-radius:14px;border:1px solid rgba(200,155,84,0.26);box-shadow:0 44px 120px rgba(0,0,0,0.92);overflow:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none;font:17px/1.6 "Century Gothic","Trebuchet MS",sans-serif;background:var(--bg);color:var(--fg)}
#as::-webkit-scrollbar{display:none}
/* Adaptive Brand-Style Windowed Header Bar (matches each page's visual theme!) */
#as .ga-exit, #as .tr-exit, #as .cf-exit, #as .sp-exit, #as .sr-exit, #as .ub-exit {
  position: sticky !important; top: 14px !important; right: 18px !important; float: right;
  margin: 14px 18px -54px 0 !important; z-index: 60 !important;
}
#as .camp-top-switcher {
  --sw-bg: rgba(14, 12, 11, 0.92); --sw-ink: #f4ead8; --sw-muted: rgba(244,234,216,.62);
  --sw-border: rgba(200,155,84,.22); --sw-pill-bg: rgba(255,255,255,.06);
  --sw-pill-hover: rgba(255,255,255,.11); --sw-active-bg: #c89b54; --sw-active-ink: #140c07;
  --sw-badge-bg: rgba(255,255,255,.08);
  position: sticky; top: 0; z-index: 70;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 14px;
  padding: 11px 22px; background: var(--sw-bg); border-bottom: 1px solid var(--sw-border);
  backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); color: var(--sw-ink);
  font: 600 9.5px/1.2 "IBM Plex Mono", "Courier New", monospace; letter-spacing: .12em; text-transform: uppercase;
}
#as .camp-top-switcher[data-bar-theme="gaming"] {
  --sw-bg: rgba(7, 9, 16, 0.94); --sw-ink: #f5f7fa; --sw-muted: rgba(188,196,216,.68);
  --sw-border: rgba(113,75,219,.30); --sw-pill-bg: rgba(255,255,255,.05);
  --sw-pill-hover: rgba(113,75,219,.18); --sw-active-bg: #714bdb; --sw-active-ink: #ffffff;
  --sw-badge-bg: rgba(113,75,219,.20);
}
#as .camp-top-switcher[data-bar-theme="travel"] {
  --sw-bg: rgba(247, 251, 255, 0.94); --sw-ink: #0f2942; --sw-muted: rgba(15,41,66,.56);
  --sw-border: rgba(15,41,66,.12); --sw-pill-bg: rgba(15,41,66,.05);
  --sw-pill-hover: rgba(2,132,199,.10); --sw-active-bg: #0284c7; --sw-active-ink: #ffffff;
  --sw-badge-bg: rgba(2,132,199,.12);
}
#as .camp-top-switcher[data-bar-theme="cafe"] {
  --sw-bg: rgba(22, 14, 10, 0.94); --sw-ink: #f4e8d4; --sw-muted: rgba(244,232,212,.58);
  --sw-border: rgba(212,163,115,.22); --sw-pill-bg: rgba(244,232,212,.06);
  --sw-pill-hover: rgba(212,163,115,.14); --sw-active-bg: #c68b4b; --sw-active-ink: #160e0a;
  --sw-badge-bg: rgba(198,139,75,.18);
}
#as .camp-top-switcher[data-bar-theme="culture"] {
  --sw-bg: rgba(241, 236, 224, 0.95); --sw-ink: #121c18; --sw-muted: rgba(18,28,24,.56);
  --sw-border: rgba(18,28,24,.12); --sw-pill-bg: rgba(18,28,24,.05);
  --sw-pill-hover: rgba(11,54,60,.10); --sw-active-bg: #0b363c; --sw-active-ink: #f3eee3;
  --sw-badge-bg: rgba(11,54,60,.12);
}
#as .camp-top-switcher[data-bar-theme="posts"] {
  --sw-bg: rgba(246, 247, 251, 0.95); --sw-ink: #11131a; --sw-muted: rgba(17,19,26,.54);
  --sw-border: rgba(17,19,26,.11); --sw-pill-bg: rgba(17,19,26,.05);
  --sw-pill-hover: rgba(79,70,229,.10); --sw-active-bg: #4f46e5; --sw-active-ink: #ffffff;
  --sw-badge-bg: rgba(79,70,229,.12);
}
#as .camp-top-switcher[data-bar-theme="stories"] {
  --sw-bg: rgba(9, 10, 14, 0.94); --sw-ink: #f5f6fa; --sw-muted: rgba(245,246,250,.56);
  --sw-border: rgba(255,255,255,.12); --sw-pill-bg: rgba(255,255,255,.06);
  --sw-pill-hover: rgba(255,255,255,.12); --sw-active-bg: #ff4d6d; --sw-active-ink: #ffffff;
  --sw-badge-bg: rgba(255,77,109,.18);
}
#as .camp-top-switcher[data-bar-theme="banners"] {
  --sw-bg: rgba(11, 12, 16, 0.94); --sw-ink: #f3f4f0; --sw-muted: rgba(243,244,240,.56);
  --sw-border: rgba(255,255,255,.12); --sw-pill-bg: rgba(255,255,255,.06);
  --sw-pill-hover: rgba(255,69,0,.16); --sw-active-bg: #ff4500; --sw-active-ink: #ffffff;
  --sw-badge-bg: rgba(255,69,0,.18);
}
#as .camp-sw-left { display: flex; align-items: center; gap: 11px; min-width: 0; }
#as .camp-sw-monogram {
  width: 30px; height: 30px; border-radius: 7px; display: grid; place-items: center; flex-shrink: 0;
  background: var(--sw-badge-bg); border: 1px solid var(--sw-border);
  font: 700 11px/1 "Playfair Display", Georgia, serif; color: var(--sw-ink);
}
#as .camp-sw-titles { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
#as .camp-sw-titles strong { font-size: 10.5px; letter-spacing: .14em; color: var(--sw-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#as .camp-sw-titles small { font-size: 8.5px; letter-spacing: .13em; color: var(--sw-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#as .camp-sw-pills {
  display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px;
  background: var(--sw-pill-bg); border: 1px solid var(--sw-border); justify-self: center;
}
#as .camp-sw-pills button {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px;
  color: var(--sw-muted); transition: all .18s ease; white-space: nowrap; font-weight: 600;
}
#as .camp-sw-pills button i { width: 6px; height: 6px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
#as .camp-sw-pills button:hover { color: var(--sw-ink); background: var(--sw-pill-hover); }
#as .camp-sw-pills button.is-cur { background: var(--sw-active-bg); color: var(--sw-active-ink); font-weight: 700; box-shadow: 0 4px 14px rgba(0,0,0,.18); }
#as .camp-sw-pills button.is-cur i { background: var(--sw-active-ink) !important; opacity: .75; }
#as .camp-sw-close {
  justify-self: end; padding: 7px 14px; border-radius: 999px;
  border: 1px solid var(--sw-border); background: var(--sw-pill-bg); color: var(--sw-ink);
  font-size: 9px; letter-spacing: .14em; transition: all .18s ease; white-space: nowrap;
}
#as .camp-sw-close:hover { background: var(--sw-active-bg); color: var(--sw-active-ink); border-color: var(--sw-active-bg); }
#as .camp-sw-prog { position: absolute; left: 0; bottom: -1px; height: 2px; width: 0%; background: var(--sw-active-bg); pointer-events: none; transition: width 80ms linear; }
#as.has-camp-bar .ga-exit, #as.has-camp-bar .tr-exit, #as.has-camp-bar .cf-exit, #as.has-camp-bar .mq-exit, #as.has-camp-bar .sp-exit, #as.has-camp-bar .sr-exit, #as.has-camp-bar .ub-exit { display: none !important; }
@media (max-width: 820px) {
  #as .camp-top-switcher { grid-template-columns: 1fr auto; }
  #as .camp-sw-pills { grid-column: 1 / -1; order: 3; max-width: 100%; overflow-x: auto; }
}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0}img{display:block}
.bar{position:sticky;top:0;z-index:30;display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:11px 20px;background:var(--bg);border-bottom:1px solid #8886}
.bar button{border:1px solid currentColor;border-radius:30px;padding:6px 15px;font-size:14px;white-space:nowrap;opacity:.8}.bar button[aria-current]{background:var(--a);color:var(--bg);border-color:var(--a);opacity:1}.prog{position:absolute;left:0;bottom:-1px;height:3px;background:var(--a);width:0}
h1,h2{margin:0;font-weight:400;line-height:1}.k{letter-spacing:.3em;text-transform:uppercase;font-size:12px;color:var(--a);margin:0 0 14px}
.sec{padding:90px max(6vw,calc(50% - 600px))}.pin{position:relative}.st{position:sticky;top:50px;height:calc(100vh - 50px);display:grid;grid-template-columns:1fr minmax(240px,38vh);gap:6vw;align-items:center;padding:0 8vw;overflow:hidden}
.cnt{font:400 clamp(70px,12vw,170px)/1 Georgia,serif;color:var(--a)}.cap{opacity:.75;max-width:340px}
.phone{position:relative;width:min(100%,calc((100vh - 140px)*.5));aspect-ratio:9/18.5;justify-self:center;border:11px solid #0a0a0a;border-radius:44px;background:#000;overflow:hidden;box-shadow:0 0 0 2px #3a3a3a,0 50px 90px -20px var(--a)}
.phone:before{content:"";position:absolute;z-index:3;left:50%;top:9px;width:30%;height:16px;margin-left:-15%;border-radius:20px;background:#000}.phone img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:translateY(calc((var(--i) - var(--k,0))*104%))}
.dots{display:flex;gap:6px;margin-top:18px}.dots i{width:22px;height:4px;border-radius:3px;background:#8884}.dots i.on{background:var(--a)}
.end{padding:90px 6vw 120px;text-align:center}.nx{display:inline-block;margin-top:22px;background:var(--a);color:var(--bg);border-radius:60px;padding:15px 36px;font-size:18px;transition:transform .3s}.nx:hover{transform:scale(1.06) rotate(-1.5deg)}
.zm{position:fixed;inset:0;z-index:50;background:#000e;display:grid;place-items:center;padding:30px;cursor:zoom-out}.zm img{max-width:92vw;max-height:84vh}.zm p{position:fixed;bottom:16px;left:0;right:0;text-align:center;color:#fff;font-size:14px}
.zb{padding:0;background:none;display:block;width:100%}.zb img{width:100%;height:auto}
/* NEON · gaming */
.t-neon{--bg:#09051a;--fg:#efe9ff;--a:#ff2bd6}
.t-neon .hero{position:relative;min-height:calc(100vh - 50px);display:grid;align-content:center;padding:0 8vw;overflow:hidden}.t-neon .hero:before{content:"";position:absolute;left:-50%;right:-50%;bottom:0;height:55%;background:linear-gradient(#ff2bd600,#ff2bd633),repeating-linear-gradient(90deg,#ff2bd6 0 2px,#0000 2px 90px),repeating-linear-gradient(0deg,#ff2bd6 0 2px,#0000 2px 60px);transform:perspective(380px) rotateX(62deg);transform-origin:bottom;opacity:.45;animation:gr 2.4s linear infinite}@keyframes gr{to{background-position:0 0,0 0,0 60px}}
.t-neon .hero:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0000 0 3px,#0003 3px 4px);pointer-events:none;z-index:4}
.t-neon h1{position:relative;z-index:2;font:900 clamp(54px,10vw,150px)/.95 Impact,"Arial Black",sans-serif;text-transform:uppercase;text-shadow:3px 0 #00f0ff,-3px 0 #ff2bd6,0 0 40px #7a3cff;animation:gl 3s steps(1) infinite}@keyframes gl{0%,92%,100%{text-shadow:3px 0 #00f0ff,-3px 0 #ff2bd6,0 0 40px #7a3cff}94%{text-shadow:-9px 2px #00f0ff,9px -2px #ff2bd6;translate:6px 0}97%{text-shadow:8px -2px #00f0ff,-8px 2px #ff2bd6;translate:-5px 0}}
.t-neon .hud{position:absolute;inset:22px;border:2px solid #00f0ff55;clip-path:polygon(0 0,46px 0,46px 2px,calc(100% - 46px) 2px,calc(100% - 46px) 0,100% 0,100% 100%,calc(100% - 46px) 100%,calc(100% - 46px) calc(100% - 2px),46px calc(100% - 2px),46px 100%,0 100%);z-index:3;pointer-events:none}
.t-neon .lv{position:relative;z-index:5;display:flex;gap:14px;margin-top:34px}.t-neon .lv img{height:20vh;width:auto;border:2px solid #00f0ff;border-radius:6px;box-shadow:0 0 22px #00f0ff88;transition:transform .3s,box-shadow .3s}.t-neon .lv img:hover{transform:translateY(-14px) scale(1.07);box-shadow:0 0 36px #ff2bd6}
.t-neon .cnt{text-shadow:0 0 30px var(--a)}.t-neon .phone{box-shadow:0 0 0 2px #00f0ff,0 0 70px #ff2bd699}
/* TRAVEL */
.t-travel{--bg:#f1e6cf;--fg:#2a2017;--a:#d9552b}
.t-travel .hero{position:relative;padding:60px max(6vw,calc(50% - 600px)) 40px;background:radial-gradient(circle at 85% 20%,#ffd67a 0 70px,#ffd67a00 72px),repeating-radial-gradient(ellipse at 20% 80%,#0000 0 22px,#2a201714 22px 23px)}
.t-travel h1{font:italic 400 clamp(50px,9vw,128px)/.95 Georgia,serif;color:#1c5a6e}.tk{display:grid;grid-template-columns:1fr 150px;max-width:780px;margin:36px 0 0;background:#fffaf0;border-radius:18px;box-shadow:0 20px 40px #2a201733;overflow:hidden;rotate:-1.5deg}.tk>div{padding:22px 28px}.tk>div+div{border-left:3px dashed #d9c9a8;text-align:center;background:#1c5a6e;color:#fff}.tk b{font:700 12px monospace;letter-spacing:.2em;display:block;color:#a0714d}.tk div+div b{color:#9fd3df}.tk span{font:700 28px Georgia,serif}
.t-travel .path{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}.t-travel .path path{fill:none;stroke:#d9552b;stroke-width:3;stroke-dasharray:3 14;stroke-linecap:round}
.t-travel .strip{display:flex;gap:36px;overflow-x:auto;padding:50px max(6vw,calc(50% - 600px)) 70px;scroll-snap-type:x mandatory}.t-travel .pol{flex:none;width:clamp(200px,20vw,260px);padding:12px 12px 44px;background:#fffdf6;box-shadow:0 18px 30px #2a20174d;rotate:var(--r);scroll-snap-align:center;position:relative;transition:rotate .3s,translate .3s}.t-travel .pol:hover{rotate:0deg;translate:0 -12px}.pol:before{content:"";position:absolute;left:50%;top:-12px;width:80px;height:24px;margin-left:-40px;background:#e8c46a99;rotate:-3deg}.pol small{position:absolute;left:14px;bottom:12px;font:700 12px monospace;letter-spacing:.2em;color:#a0714d}
.t-travel .air{margin:20px auto 0;max-width:1000px;background:#151a22;border:10px solid #2d3441;border-radius:10px;box-shadow:0 30px 50px #0006}.air p{margin:0;padding:8px 16px;font:700 13px monospace;color:#ffb347;letter-spacing:.2em;display:flex;justify-content:space-between}
/* CAFE */
.t-cafe{--bg:#2a1b12;--fg:#f4e8d4;--a:#e0a15a}
.t-cafe .hero{padding:50px max(6vw,calc(50% - 600px)) 70px;background:repeating-linear-gradient(90deg,#0000 0 120px,#00000026 120px 122px),linear-gradient(#3a2618,#2a1b12)}.t-cafe .board{background:#1d2a25;border:14px solid #8a5a2b;border-radius:6px;padding:44px 50px;box-shadow:0 30px 60px #000a,inset 0 0 60px #0008;font-family:"Segoe Script","Bradley Hand","Comic Sans MS",cursive;rotate:-.8deg}
.t-cafe h1{font-family:"Segoe Script","Bradley Hand",cursive;font-size:clamp(40px,7vw,96px);color:#f6f2e6}.t-cafe .menu{list-style:none;margin:26px 0 0;padding:0;max-width:640px;columns:2 260px}.t-cafe .menu li{display:flex;gap:8px;color:#f6f2e6cc;border-bottom:2px dotted #f6f2e655;padding:5px 0;font-size:18px}.menu b{color:#f4c27a}
.t-cafe .steam{position:absolute;right:12%;top:30px;width:50px;fill:none;stroke:#f6f2e666;stroke-width:3;stroke-linecap:round;stroke-dasharray:30 40;animation:sm 3s linear infinite}@keyframes sm{to{stroke-dashoffset:-140}}
.t-cafe .grid{columns:3 250px;column-gap:30px;padding:60px max(6vw,calc(50% - 600px)) 90px;background:#cdb089;background-image:radial-gradient(circle at 20% 10%,#0000 0 40px,#6b45222a 41px 44px,#0000 45px),radial-gradient(circle at 85% 70%,#0000 0 52px,#6b45222a 53px 57px,#0000 58px)}.t-cafe .card{break-inside:avoid;margin:0 0 36px;display:block;width:100%;background:#fbf6ea;padding:14px 14px 40px;box-shadow:0 16px 26px #2a1b1255;rotate:var(--r);position:relative;transition:rotate .3s,translate .3s}.t-cafe .card:hover{rotate:0deg;translate:0 -8px}.card:before{content:"";position:absolute;left:50%;top:-11px;width:90px;height:22px;margin-left:-45px;background:#c44b3a88}.card small{position:absolute;left:16px;bottom:11px;font:italic 14px Georgia,serif;color:#7b5a37}
/* CULTURE */
.t-culture{--bg:#082f2d;--fg:#f3e7c4;--a:#d8b45f}
.t-culture .hero{position:relative;min-height:calc(100vh - 50px);display:grid;place-items:center;text-align:center;padding:40px;background:radial-gradient(ellipse at 50% 0,#d8b45f44,#0000 60%),repeating-conic-gradient(from 0deg at 50% 50%,#0000 0 15deg,#ffffff06 15deg 30deg)}.t-culture h1{font:400 clamp(44px,8vw,118px)/1 Georgia,serif;background:linear-gradient(100deg,#b8893a,#f6e3a0 40%,#b8893a 60%,#f6e3a0);background-size:250%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:gd 6s linear infinite}@keyframes gd{to{background-position:-250% 0}}
.t-culture .orn{width:min(280px,60vw);height:44px;margin:26px auto 0;background:radial-gradient(circle at 50% 50%,#d8b45f 0 5px,#0000 6px),repeating-linear-gradient(90deg,#d8b45f 0 2px,#0000 2px 14px);-webkit-mask:linear-gradient(90deg,#0000,#000 25%,#000 75%,#0000);mask:linear-gradient(90deg,#0000,#000 25%,#000 75%,#0000)}
.t-culture .arches{display:flex;gap:30px;overflow-x:auto;padding:40px max(6vw,calc(50% - 600px)) 100px;scroll-snap-type:x mandatory}.t-culture .arch{flex:none;width:clamp(210px,22vw,280px);padding:12px;border-radius:999px 999px 14px 14px;background:linear-gradient(#f6e3a0,#b8893a);box-shadow:0 30px 50px #0008;scroll-snap-align:center;transition:translate .35s}.arch:hover{translate:0 -14px}.arch img{width:100%;aspect-ratio:3/5;object-fit:cover;border-radius:999px 999px 6px 6px}
/* STREET */
.t-street{--bg:#0f1218;--fg:#f0ece2;--a:#f2b33d}
.t-street .sky{padding:60px max(6vw,calc(50% - 600px)) 0;background:linear-gradient(#0f1218,#1d2433)}.t-street h1{font:900 clamp(50px,9vw,130px)/.95 Impact,sans-serif;text-transform:uppercase}
.bb{position:relative;margin:70px auto 0;max-width:1180px}.board{position:relative;border:12px solid #20242d;background:#0a0b0e;box-shadow:0 0 0 3px #3b4150,0 40px 60px #000a,0 -28px 90px -10px #f2b33d66;overflow:hidden}.board:before{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(115deg,#fff0 35%,#ffffff18 48%,#fff0 60%);background-size:250% 100%;animation:sh 7s linear infinite;pointer-events:none}@keyframes sh{to{background-position:-250% 0}}
.pan{display:flex;width:max-content;animation:pan 38s linear infinite alternate}.pan img{height:min(46vh,380px);width:auto}@keyframes pan{to{transform:translateX(calc(-100% + min(1156px,90vw) - 24px))}}.still img{width:100%}
.legs{display:flex;justify-content:space-around;padding:0 14%}.legs i{width:20px;height:150px;background:linear-gradient(90deg,#2b303c,#444b5c,#2b303c)}.lamp{position:absolute;top:-38px;width:16px;height:26px;background:#20242d;border-radius:4px 4px 12px 12px}.lamp:after{content:"";position:absolute;left:50%;top:22px;width:150px;height:200px;margin-left:-75px;background:radial-gradient(ellipse at top,#ffe9b066,transparent 70%);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)}
.city{height:130px;margin-top:-6px;background:linear-gradient(#0000,#0f1218),repeating-linear-gradient(90deg,#1b2130 0 40px,#161b27 40px 70px,#202838 70px 120px)}
/* FEED */
.t-feed{--bg:#fbf3ef;--fg:#2a1d22;--a:#d6336c}
.t-feed .hero{padding:70px max(6vw,calc(50% - 600px)) 20px}.t-feed h1{font:italic 400 clamp(48px,8vw,110px)/1 Georgia,serif}.t-feed .phone{background:#fff;box-shadow:0 40px 70px -20px #d6336c88,0 0 0 2px #3a3a3a}.post{position:absolute;left:0;right:0;top:0;height:100%;background:#fff;color:#222;font:12px/1.4 sans-serif;transform:translateY(calc((var(--i) - var(--k,0))*102%));display:flex;flex-direction:column;padding-top:26px}.post header{display:flex;gap:8px;align-items:center;padding:8px 10px;font-weight:700}.post header i{width:26px;height:26px;border-radius:50%;background:conic-gradient(#f9ce34,#ee2a7b,#6228d7,#f9ce34)}.post img{position:static;flex:1;min-height:0;transform:none;object-fit:contain;background:#f4f4f4;width:100%}.post footer{padding:8px 10px 14px}
.t-feed .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:520px;margin:0}.grid3 img{aspect-ratio:1;width:100%;object-fit:cover}
@media(max-width:800px){.st{grid-template-columns:1fr;grid-template-rows:auto 1fr;padding:14px 20px}.t-cafe .grid{columns:2 150px}.tk{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
const host=document.createElement('div');host.setAttribute('data-artshow-host','1');host.style.cssText='position:fixed;inset:0;z-index:9500;display:none;align-items:center;justify-content:center;padding:clamp(8px,1.8vh,20px) clamp(10px,2vw,28px);background:rgba(8,5,3,0.84);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)';document.body.appendChild(host);
new MutationObserver(()=>window.dispatchEvent(new Event('studio:overlay-change'))).observe(host,{attributes:true,attributeFilter:['style']});
host.addEventListener('click',e=>{if(e.target===host){const xb=sh.querySelector('[data-x]');if(xb)xb.click();}});
const sh=host.attachShadow({mode:'open'});sh.innerHTML='<style>'+css+GAME_CSS+'</style><div id="as" role="dialog" aria-label="Artwork exhibition"></div>';
const r=sh.getElementById('as'),$=q=>r.querySelector(q),all=q=>[...r.querySelectorAll(q)];let state={};
const URBAN_BANNERS_CSS = `/* 03 BANNERS — UNIFIED SINGLE-PAGE ARCHITECTURAL BILLBOARD SHOWCASE */
#as.urban-banners {
  --ub-bg: #08090d; --ub-surface: #11131a; --ub-ink: #f4f5f0; --ub-muted: rgba(244,245,240,.60);
  --ub-accent: #ff4500; --ub-line: rgba(255,255,255,.10);
  --ub-display: "Bebas Neue", Impact, "Arial Narrow", sans-serif;
  --ub-sans: "Space Grotesk", Arial, sans-serif;
  --ub-mono: "IBM Plex Mono", "Courier New", monospace;
  background: var(--ub-bg); color: var(--ub-ink);
  font-family: var(--ub-sans); isolation: isolate; overscroll-behavior: contain; scroll-behavior: smooth;
}
#as.urban-banners[data-ub-mode="day"] {
  --ub-bg: #ebeef3; --ub-surface: #ffffff; --ub-ink: #0f1218; --ub-muted: rgba(15,18,24,.60);
  --ub-line: rgba(15,18,24,.12);
}
.urban-banners *, .urban-banners *::before, .urban-banners *::after { box-sizing: border-box; }
.urban-banners .ub-mono { font-family: var(--ub-mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; }
.urban-banners .ub-wrap { max-width: 1220px; margin: 0 auto; padding: 0 clamp(20px, 4.5vw, 56px); }

/* HERO */
.urban-banners .ub-hero {
  position: relative; padding: clamp(54px, 7vw, 88px) 0 clamp(38px, 5vw, 60px);
  border-bottom: 1px solid var(--ub-line); overflow: hidden;
  background: radial-gradient(ellipse at 72% 10%, rgba(255,69,0,.14), transparent 55%), var(--ub-bg);
}
.urban-banners .ub-hero-grid {
  display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap;
}
.urban-banners .ub-kicker { color: var(--ub-accent); font-weight: 600; margin: 0 0 12px; }
.urban-banners .ub-title {
  margin: 0; font-family: var(--ub-display); font-size: clamp(54px, 7.6vw, 104px);
  line-height: .88; letter-spacing: .02em; color: var(--ub-ink);
}
.urban-banners .ub-sub {
  max-width: 520px; margin: 16px 0 0; font-size: 14px; line-height: 1.6; color: var(--ub-muted);
}
.urban-banners .ub-mode-pill {
  display: inline-flex; align-items: center; gap: 6px; padding: 4px; border-radius: 999px;
  background: var(--ub-surface); border: 1px solid var(--ub-line);
}
.urban-banners .ub-mode-pill button {
  padding: 7px 14px; border-radius: 999px; color: var(--ub-muted); font-weight: 600; transition: all .2s ease;
}
.urban-banners .ub-mode-pill button[aria-pressed="true"] {
  background: var(--ub-accent); color: #fff;
}

/* UNIFIED SHOWCASE SECTIONS */
.urban-banners .ub-exhibit {
  padding: clamp(46px, 6vw, 76px) 0; border-bottom: 1px solid var(--ub-line);
}
.urban-banners .ub-ex-head {
  display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  margin-bottom: 24px;
}
.urban-banners .ub-ex-num { color: var(--ub-accent); font-weight: 600; margin: 0 0 6px; }
.urban-banners .ub-ex-title {
  margin: 0; font-family: var(--ub-display); font-size: clamp(34px, 4.6vw, 58px);
  line-height: .96; letter-spacing: .03em; color: var(--ub-ink);
}
.urban-banners .ub-specs {
  display: flex; gap: 10px; flex-wrap: wrap;
}
.urban-banners .ub-spec-chip {
  padding: 6px 11px; border-radius: 4px; background: var(--ub-surface);
  border: 1px solid var(--ub-line); color: var(--ub-muted);
}

/* EXHIBIT 01 & 02: KOUROSH BILLBOARD + MASTER ARTWORK PAIR */
.urban-banners .ub-cinema-frame {
  position: relative; border-radius: 12px; overflow: hidden; cursor: zoom-in;
  border: 1px solid var(--ub-line); background: #050608;
  box-shadow: 0 34px 70px -22px rgba(0,0,0,.72);
  transition: transform .42s cubic-bezier(.22,1,.36,1), box-shadow .35s ease;
}
.urban-banners .ub-cinema-frame:hover { transform: translateY(-5px); box-shadow: 0 42px 84px -20px rgba(255,69,0,.22); }
.urban-banners .ub-cinema-frame img { display: block; width: 100%; height: auto; }
.urban-banners .ub-zoom-tag {
  position: absolute; right: 16px; bottom: 16px; padding: 7px 13px; border-radius: 999px;
  background: rgba(8,9,13,.82); color: #fff; border: 1px solid rgba(255,255,255,.24);
  backdrop-filter: blur(8px); opacity: .88; transition: all .2s ease;
}
.urban-banners .ub-cinema-frame:hover .ub-zoom-tag { background: var(--ub-accent); border-color: var(--ub-accent); }

.urban-banners .ub-split-pair {
  display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, .65fr); gap: 24px; align-items: stretch;
}
.urban-banners .ub-meta-panel {
  display: flex; flex-direction: column; justify-content: space-between; gap: 20px;
  padding: 26px; border-radius: 12px; background: var(--ub-surface); border: 1px solid var(--ub-line);
}
.urban-banners .ub-meta-panel p { margin: 0; font-size: 14px; line-height: 1.65; color: var(--ub-muted); }
.urban-banners .ub-meta-rows { display: grid; gap: 10px; border-top: 1px solid var(--ub-line); padding-top: 16px; }
.urban-banners .ub-meta-row { display: flex; justify-content: space-between; gap: 10px; }
.urban-banners .ub-meta-row span { color: var(--ub-muted); }
.urban-banners .ub-meta-row strong { color: var(--ub-ink); font-weight: 600; }

/* EXHIBIT 03: MAADKALA DIGITAL LIGHTBOX DISPLAY */
.urban-banners .ub-transit-stage {
  position: relative; padding: 20px; border-radius: 16px;
  background: linear-gradient(145deg, #1b172c 0%, #100e1b 55%, #171329 100%);
  border: 1px solid rgba(139,92,246,.34);
  box-shadow: 0 34px 74px -24px rgba(109,40,217,.45), inset 0 1px 0 rgba(255,255,255,.14);
}
.urban-banners .ub-transit-frame {
  position: relative; border-radius: 10px; overflow: hidden; cursor: zoom-in;
  box-shadow: 0 0 0 1px rgba(255,255,255,.12), 0 18px 40px rgba(0,0,0,.55);
}
.urban-banners .ub-transit-frame img { display: block; width: 100%; height: auto; transition: transform .5s ease; }
.urban-banners .ub-transit-frame:hover img { transform: scale(1.015); }

/* EXHIBIT 04: FEREZ ULTRA-WIDE INDUSTRIAL GANTRY FASCIA */
.urban-banners .ub-gantry {
  position: relative; display: flex; flex-direction: column; align-items: center; padding-top: 14px;
}
.urban-banners .ub-gantry-lamps {
  display: flex; justify-content: space-around; width: 92%; margin-bottom: -3px; position: relative; z-index: 4;
}
.urban-banners .ub-gantry-lamp {
  position: relative; width: 32px; height: 12px; border-radius: 5px 5px 2px 2px;
  background: linear-gradient(180deg, #4b5563, #1f2937); box-shadow: 0 3px 8px rgba(0,0,0,.5);
}
.urban-banners .ub-gantry-lamp::after {
  content: ""; position: absolute; left: 50%; top: 100%; transform: translateX(-50%);
  width: 140px; height: 60px; pointer-events: none;
  background: radial-gradient(ellipse at 50% 0%, rgba(255,204,102,.38), transparent 72%);
}
.urban-banners .ub-gantry-board {
  position: relative; width: 100%; padding: 12px; border-radius: 6px; cursor: zoom-in;
  background: linear-gradient(145deg, #272b33, #13161b 55%, #2b3038);
  border: 2px solid #0b0d10; box-shadow: 0 26px 56px -16px rgba(0,0,0,.78);
}
.urban-banners .ub-gantry-board img { display: block; width: 100%; height: auto; border-radius: 2px; }
.urban-banners .ub-gantry-truss {
  width: 96%; height: 16px;
  background: repeating-linear-gradient(60deg, #222730 0 10px, #37404e 10px 13px, #222730 13px 23px);
  border-top: 2px solid #0d1014; border-bottom: 2px solid #0d1014;
}
.urban-banners .ub-gantry-legs {
  display: flex; justify-content: space-between; width: 68%;
}
.urban-banners .ub-gantry-legs i {
  display: block; width: 24px; height: 52px;
  background: linear-gradient(90deg, #161920, #3a4250 38%, #1d222b 72%, #0e1014);
}

/* FOOTER */
.urban-banners .ub-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  padding: 32px 0 44px; color: var(--ub-muted);
}
.urban-banners .ub-btn {
  padding: 10px 18px; border-radius: 999px; border: 1px solid var(--ub-line);
  background: var(--ub-surface); color: var(--ub-ink); font-weight: 600; transition: all .2s ease;
}
.urban-banners .ub-btn:hover { background: var(--ub-accent); border-color: var(--ub-accent); color: #fff; }

/* LIGHTBOX (ALWAYS ABOVE TOP SWITCHER!) */
.urban-banners .ub-lightbox {
  position: fixed; inset: 0; z-index: 120; display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
  justify-items: center; gap: 12px; padding: 22px;
  background: rgba(6,7,11,.94); color: #fff; backdrop-filter: blur(18px);
}
.urban-banners .ub-lb-head {
  width: min(100%, 1180px); display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.urban-banners .ub-lb-back {
  padding: 9px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,.30);
  background: rgba(255,255,255,.08); color: #fff; font-weight: 600; transition: all .2s ease;
}
.urban-banners .ub-lb-back:hover { background: var(--ub-accent); border-color: var(--ub-accent); }
.urban-banners .ub-lb-imgwrap { display: grid; place-items: center; width: 100%; min-height: 0; }
.urban-banners .ub-lb-imgwrap img {
  max-width: 94vw; max-height: 78vh; width: auto; height: auto; object-fit: contain;
  border-radius: 6px; box-shadow: 0 24px 64px rgba(0,0,0,.82);
}

@media (max-width: 860px) {
  .urban-banners .ub-split-pair { grid-template-columns: 1fr; }
}`;

const UB_ASSETS = [
  {src:"assets/kourosh-mobile-billboard.webp", label:"KOUROSH MOBILE · TWILIGHT BILLBOARD", type:"OUTDOOR MOCKUP", w:2048, h:1152},
  {src:"assets/kourosh-mobile-flat.webp", label:"KOUROSH MOBILE · MASTER LAYOUT", type:"PRINT ARTWORK", w:2048, h:1152},
  {src:"assets/d8ecf02ad5.webp", label:"MAADKALA · SOCIAL PROMO BANNER", type:"DIGITAL BANNER", w:1008, h:432},
  {src:"assets/1d57eea8f1.webp", label:"FEREZ · PANORAMIC INDUSTRIAL FASCIA", type:"ULTRA-WIDE 11.8:1", w:2000, h:169}
];
let ubState = null;

function ubCloseLight(s) {
  if (!s?.dialog) return;
  s.dialog.remove(); s.dialog = null; r.style.overflowY = "";
}

function ubDispose() {
  const s = ubState; if (!s) return;
  if (s.dialog) ubCloseLight(s);
  s.controller.abort(); ubState = null; r.style.overflowY = "";
  if (s.previous?.isConnected) requestAnimationFrame(() => s.previous.focus({ preventScroll: true }));
}

function openUrbanBanners(originals) {
  if (ubState) ubDispose();
  const s = ubState = {
    assets: UB_ASSETS, dialog: null, controller: new AbortController(),
    previous: sh.activeElement || document.activeElement
  };
  r.onscroll = null;
  r.className = "urban-banners";
  r.setAttribute("data-ub-mode", "night");
  r.setAttribute("aria-label", "Urban billboards and promotional banners");
  r.innerHTML = `<style>${URBAN_BANNERS_CSS}</style>
    <div class="ub-page">
      <section class="ub-hero">
        <div class="ub-wrap ub-hero-grid">
          <div>
            <p class="ub-mono ub-kicker">03 // PROMOTIONAL BANNERS &amp; URBAN MONOLITHS</p>
            <h1 class="ub-title">LARGE-FORMAT<br>BANNERS</h1>
            <p class="ub-sub">All outdoor billboards, flagship campaign banners, and ultra-wide industrial fascias presented together on one continuous architectural stage.</p>
          </div>
          <div class="ub-mode-pill ub-mono" role="group" aria-label="Lighting mode">
            <button type="button" data-ub-mode-btn="night" aria-pressed="true">NIGHT</button>
            <button type="button" data-ub-mode-btn="day" aria-pressed="false">DAYLIGHT</button>
          </div>
        </div>
      </section>

      <section class="ub-exhibit">
        <div class="ub-wrap">
          <div class="ub-ex-head">
            <div>
              <p class="ub-mono ub-ex-num">01 // FLAGSHIP OUTDOOR INSTALLATION</p>
              <h2 class="ub-ex-title">KOUROSH MOBILE — TWILIGHT BILLBOARD</h2>
            </div>
            <div class="ub-specs ub-mono">
              <span class="ub-spec-chip">16:9 URBAN FORMAT</span>
              <span class="ub-spec-chip">6-MONTH INSTALLMENT CAMPAIGN</span>
            </div>
          </div>
          <figure class="ub-cinema-frame" data-ub-zoom="0">
            <img src="${UB_ASSETS[0].src}" alt="${UB_ASSETS[0].label}" loading="eager" decoding="async" />
            <span class="ub-mono ub-zoom-tag">INSPECT FULL ↗</span>
          </figure>
        </div>
      </section>

      <section class="ub-exhibit">
        <div class="ub-wrap">
          <div class="ub-ex-head">
            <div>
              <p class="ub-mono ub-ex-num">02 // SPLIT-CONTRAST MASTER ARTWORK</p>
              <h2 class="ub-ex-title">KOUROSH MOBILE — FLAT PRINT PLATE</h2>
            </div>
            <div class="ub-specs ub-mono">
              <span class="ub-spec-chip">2048 × 1152 PX</span>
              <span class="ub-spec-chip">MONOCHROME KEY VISUAL</span>
            </div>
          </div>
          <div class="ub-split-pair">
            <figure class="ub-cinema-frame" data-ub-zoom="1">
              <img src="${UB_ASSETS[1].src}" alt="${UB_ASSETS[1].label}" loading="lazy" decoding="async" />
              <span class="ub-mono ub-zoom-tag">INSPECT FULL ↗</span>
            </figure>
            <div class="ub-meta-panel">
              <div>
                <p class="ub-mono ub-ex-num">PRODUCTION BRIEF</p>
                <p>High-contrast split black-and-white composition engineered for instant legibility from highway speed—isolating Apple hardware silhouettes on the dark pivot while anchoring the 6-month installment headline on crisp white.</p>
              </div>
              <div class="ub-meta-rows ub-mono">
                <div class="ub-meta-row"><span>CLIENT</span><strong>Kourosh Mobile</strong></div>
                <div class="ub-meta-row"><span>FORMAT</span><strong>Billboard &amp; Digital</strong></div>
                <div class="ub-meta-row"><span>RATIO</span><strong>16 : 9</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="ub-exhibit">
        <div class="ub-wrap">
          <div class="ub-ex-head">
            <div>
              <p class="ub-mono ub-ex-num">03 // DIGITAL TRANSIT LIGHTBOX</p>
              <h2 class="ub-ex-title">MAADKALA — INSTAGRAM GROWTH BANNER</h2>
            </div>
            <div class="ub-specs ub-mono">
              <span class="ub-spec-chip">1008 × 432 PX</span>
              <span class="ub-spec-chip">21:9 WIDE DIGITAL</span>
            </div>
          </div>
          <div class="ub-transit-stage">
            <figure class="ub-transit-frame" data-ub-zoom="2">
              <img src="${UB_ASSETS[2].src}" alt="${UB_ASSETS[2].label}" loading="lazy" decoding="async" />
              <span class="ub-mono ub-zoom-tag">INSPECT FULL ↗</span>
            </figure>
          </div>
        </div>
      </section>

      <section class="ub-exhibit">
        <div class="ub-wrap">
          <div class="ub-ex-head">
            <div>
              <p class="ub-mono ub-ex-num">04 // ULTRA-WIDE INDUSTRIAL GANTRY</p>
              <h2 class="ub-ex-title">FEREZ — PANORAMIC HEADER FASCIA</h2>
            </div>
            <div class="ub-specs ub-mono">
              <span class="ub-spec-chip">2000 × 169 PX</span>
              <span class="ub-spec-chip">11.8 : 1 PANORAMIC</span>
            </div>
          </div>
          <div class="ub-gantry">
            <div class="ub-gantry-lamps" aria-hidden="true">
              <i class="ub-gantry-lamp"></i><i class="ub-gantry-lamp"></i><i class="ub-gantry-lamp"></i><i class="ub-gantry-lamp"></i><i class="ub-gantry-lamp"></i>
            </div>
            <figure class="ub-gantry-board" data-ub-zoom="3" title="Click to inspect full ultra-wide banner">
              <img src="${UB_ASSETS[3].src}" alt="${UB_ASSETS[3].label}" loading="lazy" decoding="async" />
            </figure>
            <div class="ub-gantry-truss" aria-hidden="true"></div>
            <div class="ub-gantry-legs" aria-hidden="true"><i></i><i></i></div>
          </div>
        </div>
      </section>

      <div class="ub-wrap">
        <footer class="ub-footer ub-mono">
          <span>[ 04 LARGE-FORMAT BANNERS · ALL ON ONE STAGE ]</span>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="ub-btn" data-ub-top>RETURN TO TOP ↑</button>
            <button type="button" class="ub-btn" data-camp-go="1">NEXT · SOCIAL POSTS →</button>
          </div>
        </footer>
      </div>
    </div>`;

  host.style.display = "flex";
  r.scrollTop = 0;

  const openLb = (idx) => {
    const a = s.assets[idx]; if (!a) return;
    if (s.dialog) ubCloseLight(s);
    const lb = document.createElement("div");
    lb.className = "ub-lightbox";
    lb.innerHTML = `<div class="ub-lb-head">
        <button type="button" class="ub-lb-back ub-mono" data-ub-lb-close>← Back to Banners</button>
        <span class="ub-mono">${a.label}</span>
        <button type="button" class="ub-lb-back ub-mono" data-ub-lb-close>×</button>
      </div>
      <div class="ub-lb-imgwrap"><img src="${a.src}" alt="${a.label}" /></div>
      <div class="ub-mono" style="opacity:.68;">${a.type} · ${a.w} × ${a.h} PX</div>`;
    s.dialog = lb;
    r.style.overflowY = "hidden";
    r.appendChild(lb);
  };

  const on = (el, ev, fn, opts = {}) => el.addEventListener(ev, fn, { ...opts, signal: s.controller.signal });
  on(r, "click", (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el) return;
    if (el.closest("[data-ub-lb-close]") || el === s.dialog) { ubCloseLight(s); return; }
    const mb = el.closest("[data-ub-mode-btn]");
    if (mb) {
      r.setAttribute("data-ub-mode", mb.dataset.ubModeBtn);
      r.querySelectorAll("[data-ub-mode-btn]").forEach(b => b.setAttribute("aria-pressed", String(b === mb)));
      return;
    }
    if (el.closest("[data-ub-top]")) { r.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const zm = el.closest("[data-ub-zoom]");
    if (zm) { openLb(Number(zm.dataset.ubZoom)); return; }
  });
  on(window, "keydown", (e) => {
    if (e.key === "Escape" && s.dialog) { e.preventDefault(); e.stopImmediatePropagation(); ubCloseLight(s); }
  }, true);
  return true;
}

const SOCIAL_STORIES_CSS = `/* 02 STORIES — CREATIVE VERTICAL MOCKUP STUDIO (DECK + WADOOD 3-PART ARC + PACKAT SHOP 5-PART THREAD + 4 BRAND STAGES) */
#as.story-studio {
  --sr-bg: #07080d; --sr-surface: #10121a; --sr-ink: #f6f4ef; --sr-muted: rgba(246,244,239,.62);
  --sr-accent: #ff4d6d; --sr-cyan: #22d3ee; --sr-gold: #c9a227; --sr-line: rgba(255,255,255,.10);
  --sr-serif: "Playfair Display", Georgia, serif;
  --sr-sans: "Space Grotesk", Arial, sans-serif;
  --sr-mono: "IBM Plex Mono", "Courier New", monospace;
  background: var(--sr-bg); color: var(--sr-ink);
  font-family: var(--sr-sans); isolation: isolate; overscroll-behavior: contain; scroll-behavior: smooth;
}
.story-studio *, .story-studio *::before, .story-studio *::after { box-sizing: border-box; }
.story-studio .sr-mono { font-family: var(--sr-mono); font-size: 9.5px; letter-spacing: .16em; text-transform: uppercase; }
.story-studio .sr-wrap { max-width: 1240px; margin: 0 auto; padding: 0 clamp(20px, 4.5vw, 56px); }

/* SECTION 01: INTERACTIVE FANNED VERTICAL DECK */
.story-studio .sr-stage-sec {
  position: relative; padding: clamp(46px, 5.8vw, 72px) 0 clamp(42px, 5vw, 62px);
  overflow: hidden; border-bottom: 1px solid var(--sr-line);
}
.story-studio .sr-aura {
  position: absolute; inset: 0; pointer-events: none; transition: background .6s ease;
  background: radial-gradient(ellipse 52% 48% at 50% 58%, rgba(var(--sr-glow, 0,210,190), .22), transparent 72%);
}
.story-studio .sr-head {
  position: relative; z-index: 2; text-align: center; max-width: 760px; margin: 0 auto clamp(24px, 3vw, 38px);
}
.story-studio .sr-kicker { color: var(--sr-accent); font-weight: 600; margin: 0 0 10px; }
.story-studio .sr-title {
  margin: 0; font-family: var(--sr-serif); font-weight: 700; font-style: italic;
  font-size: clamp(40px, 5.4vw, 72px); line-height: .96; letter-spacing: -.02em; color: #fff;
}
.story-studio .sr-sub { margin: 12px auto 0; max-width: 580px; font-size: 13.5px; color: var(--sr-muted); line-height: 1.6; }

.story-studio .sr-deck-stage {
  position: relative; z-index: 2; height: clamp(390px, 48vh, 490px);
  display: flex; align-items: center; justify-content: center; perspective: 1300px;
}
.story-studio .sr-card {
  position: absolute; width: clamp(185px, 18vw, 236px); aspect-ratio: 9 / 16;
  border-radius: 22px; overflow: hidden; padding: 0; border: 1px solid rgba(255,255,255,.16);
  background: #0d0f16; cursor: pointer;
  box-shadow: 0 28px 60px -16px rgba(0,0,0,.85);
  transition: transform .52s cubic-bezier(.22,1,.36,1), opacity .42s ease, filter .42s ease, border-color .3s ease;
}
.story-studio .sr-card img { display: block; width: 100%; height: 100%; object-fit: cover; }
.story-studio .sr-card[data-rel="0"] {
  z-index: 6; transform: translate3d(0, 0, 0) scale(1.06);
  border: 2px solid rgba(255,255,255,.45);
  box-shadow: 0 0 0 8px #0f1118, 0 34px 80px -12px rgba(var(--sr-glow, 0,210,190), .38);
}
.story-studio .sr-card[data-rel="-1"] { z-index: 4; transform: translate3d(-112%, 14px, -70px) rotateY(14deg) scale(.88); opacity: .82; filter: brightness(.74); }
.story-studio .sr-card[data-rel="1"]  { z-index: 4; transform: translate3d(112%, 14px, -70px) rotateY(-14deg) scale(.88); opacity: .82; filter: brightness(.74); }
.story-studio .sr-card[data-rel="-2"] { z-index: 2; transform: translate3d(-205%, 30px, -150px) rotateY(22deg) scale(.74); opacity: .48; filter: brightness(.52); }
.story-studio .sr-card[data-rel="2"]  { z-index: 2; transform: translate3d(205%, 30px, -150px) rotateY(-22deg) scale(.74); opacity: .48; filter: brightness(.52); }
.story-studio .sr-card[data-rel="far"] { z-index: 1; transform: translate3d(0, 40px, -240px) scale(.6); opacity: 0; pointer-events: none; }
.story-studio .sr-prog-bars {
  position: absolute; top: 12px; left: 12px; right: 12px; z-index: 4;
  display: none; gap: 3px; pointer-events: none;
}
.story-studio .sr-card[data-rel="0"] .sr-prog-bars { display: flex; }
.story-studio .sr-prog-bars i { flex: 1; height: 2.5px; border-radius: 3px; background: rgba(255,255,255,.32); }
.story-studio .sr-prog-bars i.on { background: #fff; }

.story-studio .sr-controls {
  position: relative; z-index: 3; display: flex; align-items: center; justify-content: center;
  gap: 10px; flex-wrap: wrap; margin-top: 24px;
}
.story-studio .sr-nav-btn {
  padding: 8px 15px; border-radius: 999px; border: 1px solid var(--sr-line);
  background: var(--sr-surface); color: var(--sr-ink); font-weight: 600; transition: all .2s ease;
}
.story-studio .sr-nav-btn:hover { background: var(--sr-accent); border-color: var(--sr-accent); color: #fff; }
.story-studio .sr-pills { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; max-width: 820px; }
.story-studio .sr-pill {
  padding: 6px 10px; border-radius: 999px; border: 1px solid var(--sr-line);
  background: rgba(255,255,255,.04); color: var(--sr-muted); font-weight: 600; transition: all .2s ease;
}
.story-studio .sr-pill:hover { color: #fff; border-color: rgba(255,255,255,.34); }
.story-studio .sr-pill[aria-pressed="true"] { background: #fff; color: #07080d; border-color: #fff; }

/* SECTION 02: WADOOD TRIP — CONNECTED 3-PHONE CYAN STORY SEQUENCE */
.story-studio .sr-wadood-sec {
  position: relative; padding: clamp(56px, 7vw, 88px) 0 clamp(54px, 6.5vw, 82px);
  background: radial-gradient(ellipse 68% 58% at 50% 45%, rgba(0,196,184,.16) 0%, rgba(4,34,42,.38) 48%, #060a0f 100%);
  border-bottom: 1px solid rgba(34,211,238,.18); overflow: hidden;
}
.story-studio .sr-sec-head {
  display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; flex-wrap: wrap;
  margin-bottom: clamp(30px, 3.8vw, 44px);
}
.story-studio .sr-sec-head h2 {
  margin: 8px 0 0; font-family: var(--sr-serif); font-size: clamp(30px, 4vw, 48px);
  font-weight: 700; line-height: 1.02; color: #fff;
}
.story-studio .sr-wadood-kicker { color: var(--sr-cyan); font-weight: 600; margin: 0; }
.story-studio .sr-wadood-badge {
  padding: 7px 14px; border-radius: 999px; border: 1px solid rgba(34,211,238,.36);
  background: rgba(34,211,238,.10); color: #9cf0f8;
}

.story-studio .sr-trio-stage {
  position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 3vw, 42px); align-items: center; max-width: 980px; margin: 0 auto;
  perspective: 1400px; padding: 14px 0 28px;
}
.story-studio .sr-trio-stage::after {
  content: ""; position: absolute; left: 8%; right: 8%; bottom: 4px; height: 28px;
  background: radial-gradient(ellipse at center, rgba(34,211,238,.24) 0%, transparent 72%);
  pointer-events: none;
}
.story-studio .sr-trio-unit {
  display: flex; flex-direction: column; align-items: center; gap: 16px;
  cursor: zoom-in; background: none; border: 0; padding: 0; color: inherit;
  transition: transform .48s cubic-bezier(.22,1,.36,1);
}
.story-studio .sr-trio-unit:nth-child(1) { transform: rotateY(14deg) translateY(18px); }
.story-studio .sr-trio-unit:nth-child(2) { transform: translateY(-14px) scale(1.04); z-index: 3; }
.story-studio .sr-trio-unit:nth-child(3) { transform: rotateY(-14deg) translateY(18px); }
.story-studio .sr-trio-unit:hover { transform: rotateY(0deg) translateY(-18px) scale(1.06) !important; z-index: 6; }

.story-studio .sr-iphone {
  position: relative; width: min(100%, 248px); padding: 9px; border-radius: 34px;
  background: linear-gradient(145deg, #2b3a44 0%, #11181e 50%, #24333d 100%);
  box-shadow: 0 32px 64px -18px rgba(0,0,0,.88), inset 0 0 0 1.5px rgba(156,240,248,.22);
}
.story-studio .sr-iphone-scr {
  position: relative; width: 100%; aspect-ratio: 9 / 16.4; border-radius: 25px; overflow: hidden; background: #050a0e;
}
.story-studio .sr-iphone-island {
  position: absolute; top: 8px; left: 50%; transform: translateX(-50%); width: 28%; height: 11px;
  border-radius: 99px; background: #04070a; z-index: 4; pointer-events: none;
}
.story-studio .sr-iphone-bars {
  position: absolute; top: 23px; left: 12px; right: 12px; z-index: 4; display: flex; gap: 4px; pointer-events: none;
}
.story-studio .sr-iphone-bars i { flex: 1; height: 2.5px; border-radius: 3px; background: rgba(255,255,255,.30); }
.story-studio .sr-iphone-bars i.on { background: #7cf3ea; }
.story-studio .sr-iphone-scr img { display: block; width: 100%; height: 100%; object-fit: cover; }

.story-studio .sr-trio-step {
  display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px;
  background: rgba(8,22,28,.82); border: 1px solid rgba(34,211,238,.28); color: #c7f9ff;
}
.story-studio .sr-trio-step b { color: var(--sr-cyan); }

.story-studio .sr-trio-rail {
  max-width: 760px; margin: 14px auto 0; display: grid; grid-template-columns: repeat(3, 1fr);
  align-items: center; position: relative; text-align: center;
}
.story-studio .sr-trio-rail::before {
  content: ""; position: absolute; left: 16%; right: 16%; top: 7px; height: 1.5px;
  background: linear-gradient(90deg, rgba(34,211,238,.25), rgba(34,211,238,.9), rgba(34,211,238,.25));
}
.story-studio .sr-rail-dot {
  position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 7px;
  color: rgba(199,249,255,.74);
}
.story-studio .sr-rail-dot i {
  width: 14px; height: 14px; border-radius: 50%; background: #071920;
  border: 2px solid var(--sr-cyan); box-shadow: 0 0 12px rgba(34,211,238,.65);
}

/* SECTION 03: PACKAT SHOP — WARM ARCHIVAL 5-SLIDE CONNECTED STORY THREAD! */
.story-studio .sr-packat-sec {
  position: relative; padding: clamp(58px, 7vw, 88px) 0 clamp(56px, 6.5vw, 84px);
  background-color: #ece6da;
  background-image:
    radial-gradient(ellipse 66% 52% at 50% 42%, rgba(255,253,246,.82), transparent 72%),
    linear-gradient(rgba(186,154,56,.16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(186,154,56,.16) 1px, transparent 1px);
  background-size: 100% 100%, 44px 44px, 44px 44px;
  color: #362619; border-bottom: 1px solid rgba(84,59,40,.16); overflow: hidden;
}
.story-studio .sr-packat-sec .sr-sec-head h2 { color: #2b1d12; }
.story-studio .sr-packat-kicker { color: #a8830d; font-weight: 700; margin: 0; }
.story-studio .sr-packat-badge {
  padding: 7px 14px; border-radius: 999px; border: 1px solid rgba(84,59,40,.30);
  background: rgba(255,252,244,.75); color: #543b28; font-weight: 600;
}
.story-studio .sr-packat-sub {
  margin: -18px 0 32px; max-width: 620px; font-size: 13.5px; line-height: 1.65; color: #634d3b;
}

/* 5-SLIDE FLOWING CONNECTED STORY THREAD STAGE */
.story-studio .sr-thread-stage {
  position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: clamp(12px, 1.8vw, 22px); align-items: center; padding: 20px 0 34px;
  perspective: 1400px;
}
.story-studio .sr-thread-stage::before {
  content: ""; position: absolute; left: 4%; right: 4%; top: 50%; height: 2px;
  background: repeating-linear-gradient(90deg, #b8941c 0 8px, transparent 8px 16px);
  opacity: .55; pointer-events: none; z-index: 0;
}
.story-studio .sr-thread-item {
  position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 12px;
  background: none; border: 0; padding: 0; color: inherit; cursor: zoom-in;
  transition: transform .45s cubic-bezier(.22,1,.36,1);
}
.story-studio .sr-thread-item:nth-child(1) { transform: translateY(16px) rotate(-1.5deg); }
.story-studio .sr-thread-item:nth-child(2) { transform: translateY(-10px) rotate(1.0deg); }
.story-studio .sr-thread-item:nth-child(3) { transform: translateY(10px) rotate(-.8deg); }
.story-studio .sr-thread-item:nth-child(4) { transform: translateY(-12px) rotate(1.2deg); }
.story-studio .sr-thread-item:nth-child(5) { transform: translateY(14px) rotate(-1.2deg); }
.story-studio .sr-thread-item:hover,
.story-studio .sr-thread-item.is-hl {
  transform: translateY(-16px) rotate(0deg) scale(1.055) !important; z-index: 8;
}

.story-studio .sr-pk-phone {
  position: relative; width: 100%; padding: 6px; border-radius: 24px;
  background: linear-gradient(145deg, #3c2e24 0%, #1c140e 55%, #2f231a 100%);
  box-shadow: 0 24px 44px -16px rgba(48,32,16,.44), inset 0 0 0 1px rgba(255,244,218,.24);
  transition: box-shadow .3s ease;
}
.story-studio .sr-thread-item:hover .sr-pk-phone,
.story-studio .sr-thread-item.is-hl .sr-pk-phone {
  box-shadow: 0 32px 58px -12px rgba(168,131,13,.45), 0 0 0 2px #c49c16;
}
.story-studio .sr-pk-scr {
  position: relative; width: 100%; aspect-ratio: 9 / 16; border-radius: 18px; overflow: hidden; background: #edeae4;
}
.story-studio .sr-pk-bars {
  position: absolute; top: 8px; left: 8px; right: 8px; z-index: 4; display: flex; gap: 3px; pointer-events: none;
}
.story-studio .sr-pk-bars i { flex: 1; height: 2.5px; border-radius: 3px; background: rgba(54,38,25,.24); }
.story-studio .sr-pk-bars i.on { background: #b89212; }
.story-studio .sr-pk-scr img { display: block; width: 100%; height: 100%; object-fit: cover; }

.story-studio .sr-pk-tag {
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px;
  background: rgba(255,252,244,.86); border: 1px solid rgba(84,59,40,.24); color: #362619;
  font-weight: 600; box-shadow: 0 4px 12px rgba(48,32,16,.08);
}
.story-studio .sr-pk-tag b { color: #a8830d; }

/* CONNECTED 5-NODE TIMELINE RAIL UNDER PACKAT SHOP THREAD */
.story-studio .sr-pk-rail {
  max-width: 1040px; margin: 8px auto 0; display: grid; grid-template-columns: repeat(5, 1fr);
  align-items: center; position: relative; text-align: center;
}
.story-studio .sr-pk-rail::before {
  content: ""; position: absolute; left: 9%; right: 9%; top: 7px; height: 1.5px;
  background: linear-gradient(90deg, rgba(168,131,13,.25), rgba(168,131,13,.95), rgba(168,131,13,.25));
}
.story-studio .sr-pk-node {
  position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 7px;
  color: #5a4433; background: none; border: 0; padding: 0; cursor: pointer; font-weight: 600;
}
.story-studio .sr-pk-node i {
  width: 14px; height: 14px; border-radius: 50%; background: #ece6da;
  border: 2px solid #b89212; transition: all .22s ease;
}
.story-studio .sr-pk-node:hover i { background: #b89212; transform: scale(1.22); box-shadow: 0 0 12px rgba(184,146,18,.55); }

/* SECTION 04: 4 STANDALONE BRAND MOCKUP PEDESTALS (2×2 BENTO DEVICE SHOWCASE) */
.story-studio .sr-brands-sec { padding: clamp(56px, 7vw, 86px) 0 clamp(38px, 5vw, 56px); }
.story-studio .sr-bento-grid {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(20px, 2.8vw, 32px);
}
.story-studio .sr-bento-card {
  position: relative; display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  align-items: center; gap: 22px; padding: clamp(22px, 2.8vw, 32px); border-radius: 20px;
  background: radial-gradient(circle at 26% 50%, rgba(var(--card-rgb), .20), transparent 64%), #10121b;
  border: 1px solid rgba(255,255,255,.10); text-align: left; color: inherit; cursor: zoom-in; overflow: hidden;
  transition: transform .42s cubic-bezier(.22,1,.36,1), border-color .28s ease, box-shadow .35s ease;
}
.story-studio .sr-bento-card:hover {
  transform: translateY(-6px); border-color: rgba(var(--card-rgb), .55);
  box-shadow: 0 28px 60px -20px rgba(var(--card-rgb), .32);
}
.story-studio .sr-bento-phone-wrap { display: grid; place-items: center; perspective: 900px; }
.story-studio .sr-bento-phone {
  width: min(100%, 192px); padding: 7px; border-radius: 28px;
  background: linear-gradient(145deg, #2c2f3b, #11131a 55%, #232734);
  box-shadow: 0 24px 48px -14px rgba(0,0,0,.85), inset 0 0 0 1px rgba(255,255,255,.18);
  transform: rotateY(12deg) rotateZ(-3deg);
  transition: transform .45s cubic-bezier(.22,1,.36,1);
}
.story-studio .sr-bento-card:nth-child(even) .sr-bento-phone { transform: rotateY(-12deg) rotateZ(3deg); }
.story-studio .sr-bento-card:hover .sr-bento-phone { transform: rotateY(0deg) rotateZ(0deg) scale(1.04); }
.story-studio .sr-bento-phone img { display: block; width: 100%; aspect-ratio: 9 / 16; object-fit: cover; border-radius: 21px; }
.story-studio .sr-bento-copy { display: flex; flex-direction: column; gap: 10px; }
.story-studio .sr-bento-num { color: rgb(var(--card-rgb)); font-weight: 700; }
.story-studio .sr-bento-copy h3 {
  margin: 0; font-family: var(--sr-serif); font-size: clamp(22px, 2.2vw, 30px); font-weight: 700; line-height: 1.08; color: #fff;
}
.story-studio .sr-bento-copy p { margin: 0; font-size: 13px; line-height: 1.6; color: var(--sr-muted); }
.story-studio .sr-bento-cta {
  margin-top: 8px; align-self: flex-start; padding: 7px 14px; border-radius: 999px;
  border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.05); color: #fff;
  transition: all .2s ease;
}
.story-studio .sr-bento-card:hover .sr-bento-cta {
  background: rgb(var(--card-rgb)); border-color: rgb(var(--card-rgb)); color: #07080d; font-weight: 700;
}

.story-studio .sr-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  margin-top: 44px; padding-top: 22px; border-top: 1px solid var(--sr-line); color: var(--sr-muted);
}

/* LIGHTBOX (ALWAYS ABOVE TOP BAR!) */
.story-studio .sr-lightbox {
  position: fixed; inset: 0; z-index: 120; display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
  justify-items: center; gap: 12px; padding: 22px;
  background: rgba(6,7,11,.94); color: #fff; backdrop-filter: blur(18px);
}
.story-studio .sr-lb-head { width: min(100%, 1080px); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.story-studio .sr-lb-imgwrap { display: grid; place-items: center; width: 100%; min-height: 0; }
.story-studio .sr-lb-imgwrap img {
  max-width: 90vw; max-height: 76vh; width: auto; height: auto; object-fit: contain;
  border-radius: 14px; box-shadow: 0 28px 70px rgba(0,0,0,.85);
}
.story-studio .sr-lb-foot { display: flex; align-items: center; gap: 16px; }

@media (max-width: 980px) {
  .story-studio .sr-trio-stage, .story-studio .sr-bento-grid { grid-template-columns: 1fr; }
  .story-studio .sr-trio-unit { transform: none !important; }
  .story-studio .sr-trio-rail, .story-studio .sr-pk-rail { display: none; }
  .story-studio .sr-thread-stage { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .story-studio .sr-thread-stage::before { display: none; }
  .story-studio .sr-thread-item { transform: none !important; }
}
@media (max-width: 560px) {
  .story-studio .sr-bento-card { grid-template-columns: 1fr; text-align: center; }
  .story-studio .sr-bento-cta { align-self: center; }
  .story-studio .sr-card[data-rel="-2"], .story-studio .sr-card[data-rel="2"] { opacity: 0; pointer-events: none; }
}`;

const SR_SOURCES = [
  "assets/d6f91b3633.webp","assets/6bfb196615.webp","assets/a738f352c8.webp",
  "assets/a2c7ca2bcd.webp","assets/953830ef2b.webp",
  "assets/4b7598887b.webp","assets/71c49705a4.webp",
  "assets/packat-story-01.webp","assets/packat-story-02.webp","assets/packat-story-03.webp",
  "assets/packat-story-04.webp","assets/packat-story-05.webp"
];
const SR_TITLES = [
  "WADOOD · 24/7", "WADOOD · MAP", "WADOOD · BOOKING",
  "MASHHAD RESERVE", "RENOVEZ PARIS", "TOOS WASHER", "HIRING CAMPAIGN",
  "PACKAT · 01", "PACKAT · 02", "PACKAT · 03", "PACKAT · 04", "PACKAT · 05"
];
const SR_COLORS = [
  "0,210,190","0,190,170","16,185,129",
  "245,158,11","56,189,248","239,68,68","255,77,109",
  "201,162,39","212,175,55","186,154,56","224,180,34","194,148,54"
];
const SR_STANDALONES = [
  { idx: 3, brand: "MASHHAD RESERVE", title: "24/7 Travel Concierge", desc: "Warm obsidian and gold typography anchored over an ambient support-team photograph for high-trust hospitality communication.", rgb: "245,158,11" },
  { idx: 4, brand: "RENOVEZ PARIS",   title: "Direct Contact Card",   desc: "Clean French corporate navy-and-amber utility story highlighting WhatsApp, telephone, and email contact routes at a glance.", rgb: "56,189,248" },
  { idx: 5, brand: "TOOS WASHER",     title: "Factory Auto Parts",    desc: "High-contrast crimson industrial catalog layout pairing precision gasket cutouts with bold technical product callouts.", rgb: "239,68,68" },
  { idx: 6, brand: "AGENCY STUDIO",   title: "Creative Recruitment",  desc: "Minimal monochrome conceptual visual featuring a single red chair focal point to announce an open creative role.", rgb: "255,77,109" }
];
const SR_PACKAT_ARC = [
  { idx: 7,  step: "01", label: "FIRST IMPRESSION", rail: "01 · THESIS" },
  { idx: 8,  step: "02", label: "CRAFT & TRUST",    rail: "02 · DETAILS" },
  { idx: 9,  step: "03", label: "MINIMAL TOTE",     rail: "03 · CANVAS" },
  { idx: 10, step: "04", label: "COLOR SERIES",     rail: "04 · SPECTRUM" },
  { idx: 11, step: "05", label: "BRAND ELEVATION",  rail: "05 · FINAL CTA" }
];
let srState = null;

function srCloseLight(s) {
  if (!s?.dialog) return;
  s.dialog.remove(); s.dialog = null; r.style.overflowY = "";
}

function srDispose() {
  const s = srState; if (!s) return;
  if (s.dialog) srCloseLight(s);
  s.controller.abort(); srState = null; r.style.overflowY = "";
  if (s.previous?.isConnected) requestAnimationFrame(() => s.previous.focus({ preventScroll: true }));
}

function openSocialStories(originals) {
  const art = SR_SOURCES.map(src => originals.find(a => a.src === src) || { src, width: 1080, height: 1920 });
  if (srState) srDispose();
  const s = srState = {
    art, active: 0, dialog: null, lightIdx: 0, controller: new AbortController(),
    previous: sh.activeElement || document.activeElement
  };
  const N = art.length;
  const num = i => String(i + 1).padStart(2, "0");
  const relPos = (i, act) => {
    let d = i - act;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    return Math.abs(d) <= 2 ? String(d) : "far";
  };

  const wadoodSteps = [
    { idx: 0, step: "01", label: "24/7 SUPPORT" },
    { idx: 1, step: "02", label: "OFFICE MAP" },
    { idx: 2, step: "03", label: "ONLINE BOOKING" }
  ];

  r.onscroll = null;
  r.className = "story-studio";
  r.setAttribute("aria-label", "Instagram vertical stories studio");
  r.innerHTML = `<style>${SOCIAL_STORIES_CSS}</style>
    <div class="sr-page">
      <section class="sr-stage-sec" style="--sr-glow:${SR_COLORS[0]}">
        <div class="sr-aura" aria-hidden="true"></div>
        <div class="sr-wrap">
          <header class="sr-head">
            <p class="sr-mono sr-kicker">01 // VERTICAL STORY ARCHIVE · 12 STORIES · 9:16 FORMAT</p>
            <h1 class="sr-title">Stories Studio</h1>
            <p class="sr-sub">Interactive 9:16 vertical campaigns—featuring two connected story arcs (Wadood Trip &amp; Packat Shop) plus four bespoke standalone brand showcases.</p>
          </header>

          <div class="sr-deck-stage">
            ${art.map((a, i) => `
              <button type="button" class="sr-card" data-sr-card="${i}" data-rel="${relPos(i, 0)}" title="${SR_TITLES[i]}">
                <span class="sr-prog-bars" aria-hidden="true">${art.map((_, bi) => `<i class="${bi <= i ? "on" : ""}"></i>`).join("")}</span>
                <img src="${a.src}" alt="${SR_TITLES[i]}" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" />
              </button>
            `).join("")}
          </div>

          <div class="sr-controls">
            <button type="button" class="sr-nav-btn sr-mono" data-sr-step="-1">‹ PREV</button>
            <div class="sr-pills">
              ${art.map((_, i) => `<button type="button" class="sr-pill sr-mono" data-sr-pick="${i}" aria-pressed="${i === 0}">${num(i)} · ${SR_TITLES[i]}</button>`).join("")}
            </div>
            <button type="button" class="sr-nav-btn sr-mono" data-sr-step="1">NEXT ›</button>
          </div>
        </div>
      </section>

      <section class="sr-wadood-sec" id="sr-wadood">
        <div class="sr-wrap">
          <div class="sr-sec-head">
            <div>
              <p class="sr-mono sr-wadood-kicker">02 // CONNECTED 3-PART STORY SEQUENCE</p>
              <h2>Wadood Trip — Story Arc</h2>
            </div>
            <span class="sr-mono sr-wadood-badge">3 LINKED FRAMES · DARK CYAN SERIES</span>
          </div>

          <div class="sr-trio-stage">
            ${wadoodSteps.map((w, wi) => `
              <button type="button" class="sr-trio-unit" data-sr-zoom="${w.idx}" title="Inspect ${w.label}">
                <div class="sr-iphone">
                  <div class="sr-iphone-scr">
                    <span class="sr-iphone-island" aria-hidden="true"></span>
                    <span class="sr-iphone-bars" aria-hidden="true">${wadoodSteps.map((_, bi) => `<i class="${bi <= wi ? "on" : ""}"></i>`).join("")}</span>
                    <img src="${art[w.idx].src}" alt="Wadood Trip ${w.label}" loading="lazy" decoding="async" />
                  </div>
                </div>
                <span class="sr-trio-step sr-mono"><b>${w.step}</b> ${w.label} ↗</span>
              </button>
            `).join("")}
          </div>

          <div class="sr-trio-rail sr-mono" aria-hidden="true">
            <div class="sr-rail-dot"><i></i><span>PART 01 · SUPPORT</span></div>
            <div class="sr-rail-dot"><i></i><span>PART 02 · LOCATION</span></div>
            <div class="sr-rail-dot"><i></i><span>PART 03 · RESERVATION</span></div>
          </div>
        </div>
      </section>

      <section class="sr-packat-sec" id="sr-packat">
        <div class="sr-wrap">
          <div class="sr-sec-head">
            <div>
              <p class="sr-mono sr-packat-kicker">03 // CONNECTED 5-PART PACKAGING STORY THREAD</p>
              <h2>Packat Shop — Story Sequence</h2>
            </div>
            <span class="sr-mono sr-packat-badge">5 LINKED FRAMES · ARCHIVAL GRID &amp; GOLD</span>
          </div>
          <p class="sr-packat-sub">A cohesive five-slide Instagram story sequence crafted for Packat Shop—guiding viewers from brand first impression and detail craft through custom canvas totes, non-woven color series, and food packaging call-to-action.</p>

          <div class="sr-thread-stage">
            ${SR_PACKAT_ARC.map((p, pi) => `
              <button type="button" class="sr-thread-item" data-sr-zoom="${p.idx}" data-pk-frame="${pi}" title="Inspect Packat Shop ${p.label}">
                <div class="sr-pk-phone">
                  <div class="sr-pk-scr">
                    <span class="sr-pk-bars" aria-hidden="true">${SR_PACKAT_ARC.map((_, bi) => `<i class="${bi <= pi ? "on" : ""}"></i>`).join("")}</span>
                    <img src="${art[p.idx].src}" alt="Packat Shop ${p.label}" loading="lazy" decoding="async" />
                  </div>
                </div>
                <span class="sr-pk-tag sr-mono"><b>${p.step}</b> ${p.label}</span>
              </button>
            `).join("")}
          </div>

          <div class="sr-pk-rail sr-mono">
            ${SR_PACKAT_ARC.map((p, pi) => `
              <button type="button" class="sr-pk-node sr-mono" data-sr-zoom="${p.idx}" data-pk-node="${pi}">
                <i></i><span>${p.rail}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="sr-brands-sec" id="sr-brands">
        <div class="sr-wrap">
          <div class="sr-sec-head">
            <div>
              <p class="sr-mono sr-kicker">04 // CURATED BRAND MOCKUPS</p>
              <h2>Standalone Story Showcases</h2>
            </div>
            <span class="sr-mono" style="color:var(--sr-muted);">CLICK ANY DEVICE TO INSPECT FULL 9:16</span>
          </div>

          <div class="sr-bento-grid">
            ${SR_STANDALONES.map((st, si) => `
              <button type="button" class="sr-bento-card" style="--card-rgb:${st.rgb}" data-sr-zoom="${st.idx}">
                <div class="sr-bento-phone-wrap">
                  <div class="sr-bento-phone">
                    <img src="${art[st.idx].src}" alt="${st.brand} — ${st.title}" loading="lazy" decoding="async" />
                  </div>
                </div>
                <div class="sr-bento-copy">
                  <span class="sr-mono sr-bento-num">0${si + 1} // ${st.brand}</span>
                  <h3>${st.title}</h3>
                  <p>${st.desc}</p>
                  <span class="sr-mono sr-bento-cta">INSPECT 9:16 ↗</span>
                </div>
              </button>
            `).join("")}
          </div>

          <footer class="sr-footer sr-mono">
            <span>[ 12 VERTICAL STORIES · 02 CONNECTED ARCS + 04 BRAND STAGES ]</span>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="sr-nav-btn sr-mono" data-sr-top>RETURN TO TOP ↑</button>
              <button type="button" class="sr-nav-btn sr-mono" data-camp-go="3">NEXT · BANNERS EXHIBITION →</button>
            </div>
          </footer>
        </div>
      </section>
    </div>`;

  host.style.display = "flex";
  r.scrollTop = 0;

  const setActive = (idx) => {
    s.active = ((idx % N) + N) % N;
    const sec = r.querySelector(".sr-stage-sec");
    if (sec) sec.style.setProperty("--sr-glow", SR_COLORS[s.active]);
    r.querySelectorAll("[data-sr-card]").forEach((el, i) => el.setAttribute("data-rel", relPos(i, s.active)));
    r.querySelectorAll("[data-sr-pick]").forEach((el, i) => el.setAttribute("aria-pressed", String(i === s.active)));
  };

  const openLb = (idx) => {
    s.lightIdx = ((idx % N) + N) % N;
    if (s.dialog) srCloseLight(s);
    const lb = document.createElement("div");
    lb.className = "sr-lightbox";
    const renderLb = () => {
      const i = s.lightIdx;
      lb.innerHTML = `<div class="sr-lb-head">
          <button type="button" class="sr-nav-btn sr-mono" data-sr-lb-close>← Back to Stories</button>
          <span class="sr-mono">${num(i)} / ${num(N - 1)} · ${SR_TITLES[i]}</span>
          <button type="button" class="sr-nav-btn sr-mono" data-sr-lb-close>×</button>
        </div>
        <div class="sr-lb-imgwrap"><img src="${s.art[i].src}" alt="${SR_TITLES[i]}" /></div>
        <div class="sr-lb-foot">
          <button type="button" class="sr-nav-btn sr-mono" data-sr-lb-step="-1">← PREV</button>
          <button type="button" class="sr-nav-btn sr-mono" data-sr-lb-step="1">NEXT →</button>
        </div>`;
    };
    renderLb();
    lb.addEventListener("click", (ev) => {
      const b = ev.target instanceof Element ? ev.target : null;
      if (!b) return;
      if (b === lb || b.closest("[data-sr-lb-close]") || b.classList.contains("sr-lb-imgwrap")) { srCloseLight(s); return; }
      const st = b.closest("[data-sr-lb-step]");
      if (st) { s.lightIdx = ((s.lightIdx + Number(st.dataset.srLbStep)) % N + N) % N; renderLb(); }
    });
    s.dialog = lb;
    r.style.overflowY = "hidden";
    r.appendChild(lb);
  };

  const on = (el, ev, fn, opts = {}) => el.addEventListener(ev, fn, { ...opts, signal: s.controller.signal });
  on(r, "pointerover", (e) => {
    const nd = e.target instanceof Element ? e.target.closest("[data-pk-node]") : null;
    if (!nd) return;
    const pi = nd.dataset.pkNode;
    r.querySelectorAll("[data-pk-frame]").forEach(f => f.classList.toggle("is-hl", f.dataset.pkFrame === pi));
  });
  on(r, "pointerout", (e) => {
    if (e.target instanceof Element && e.target.closest("[data-pk-node]")) {
      r.querySelectorAll("[data-pk-frame]").forEach(f => f.classList.remove("is-hl"));
    }
  });
  on(r, "click", (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el || s.dialog) return;
    if (el.closest("[data-sr-top]")) { r.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const st = el.closest("[data-sr-step]");
    if (st) { setActive(s.active + Number(st.dataset.srStep)); return; }
    const pk = el.closest("[data-sr-pick]");
    if (pk) { setActive(Number(pk.dataset.srPick)); return; }
    const zm = el.closest("[data-sr-zoom]");
    if (zm) { openLb(Number(zm.dataset.srZoom)); return; }
    const cd = el.closest("[data-sr-card]");
    if (cd) {
      const idx = Number(cd.dataset.srCard);
      if (idx === s.active) openLb(idx);
      else setActive(idx);
    }
  });
  on(window, "keydown", (e) => {
    if (!srState) return;
    if (s.dialog) {
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); srCloseLight(s); }
      return;
    }
    if (e.key === "ArrowLeft") setActive(s.active - 1);
    else if (e.key === "ArrowRight") setActive(s.active + 1);
  }, true);
  return true;
}

const SOCIAL_POSTS_CSS = `/* 01 POSTS — ORIGINAL V44 3D PLINTH HERO + EXACT 2-4-3 CAROUSELS + ARCHITECTURAL REAL ESTATE GRID */
#as.social-posts {
  --sp-paper: #f5f7fb; --sp-ink: #11131a; --sp-muted: #545b6d;
  --sp-indigo: #4f46e5; --sp-lilac: #d698dc; --sp-navy: #193066;
  --sp-line: #e0e5ed; --sp-dark: #08090e;
  --sp-display: "Game Archive Display", "Space Grotesk", Arial, sans-serif;
  --sp-sans: "Space Grotesk", Arial, sans-serif;
  --sp-serif: "Cormorant Garamond", "Playfair Display", Georgia, serif;
  --sp-mono: "Game Archive Mono", "IBM Plex Mono", "Courier New", monospace;
  color: var(--sp-ink); background: var(--sp-paper);
  font: 15px/1.55 var(--sp-sans); overscroll-behavior: contain; isolation: isolate; scroll-behavior: smooth;
}
.social-posts *, .social-posts *::before, .social-posts *::after { box-sizing: border-box; }
.social-posts button { cursor: pointer; -webkit-tap-highlight-color: transparent; }
.social-posts :focus-visible { outline: 2px solid var(--sp-indigo); outline-offset: 4px; }
.social-posts .sp-page { overflow-x: clip; min-height: 100%; }
.social-posts .sp-wrap { width: min(1360px, 100%); margin: auto; padding-inline: clamp(22px, 5vw, 72px); }
.social-posts .sp-mono {
  font: 500 clamp(9.5px, .82vw, 11.5px)/1.5 var(--sp-mono); letter-spacing: .06em; text-transform: uppercase;
}
.social-posts .sp-tag { margin: 0 0 12px; color: var(--sp-indigo); font-weight: 600; }

/* ORIGINAL V44 HERO — EXACT SCULPTURAL 3D PLINTH + FLOATING ACRYLIC PLATES + TILTED IPHONE */
.social-posts .sp-hero {
  background-color: var(--sp-paper);
  background-image: linear-gradient(#e1e6ef 1px, transparent 1px), linear-gradient(90deg, #e1e6ef 1px, transparent 1px);
  background-size: clamp(95px, 17vw, 240px) clamp(95px, 17vw, 240px);
  background-position: 5vw 8%;
}
.social-posts .sp-hero-inner {
  min-height: clamp(470px, 68svh, 740px); display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); align-items: center; gap: 2%;
}
.social-posts .sp-hero-copy { position: relative; z-index: 2; padding-block: 38px; }
.social-posts .sp-hero-title {
  margin: 0; font: 700 clamp(48px, 6.2vw, 102px)/.89 var(--sp-display);
  letter-spacing: -.055em; text-transform: uppercase; color: var(--sp-ink);
}
.social-posts .sp-hero-title span { display: block; }
.social-posts .sp-hero-copy .sp-sub {
  margin: 20px 0 0; max-width: 42em; font: 500 clamp(10.5px, .95vw, 13.5px)/1.55 var(--sp-mono); color: var(--sp-ink);
}
.social-posts .sp-hero-meta { max-width: 42em; margin: 14px 0 0; color: var(--sp-muted); }
.social-posts .sp-explore {
  display: inline-flex; align-items: center; gap: 9px; margin-top: 22px; color: var(--sp-ink);
  transition: color .2s, transform .2s;
}
.social-posts .sp-explore::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--sp-indigo); }
.social-posts .sp-explore:hover { color: var(--sp-indigo); transform: translateY(2px); }

.social-posts .sp-scene {
  position: relative; height: clamp(350px, 40vw, 600px); perspective: 1200px; isolation: isolate;
}
.social-posts .sp-plinth {
  position: absolute; left: 1%; right: -10%; bottom: 3%; height: 26%; z-index: -1;
  filter: drop-shadow(0 20px 16px #41495824);
}
.social-posts .sp-plinth i { position: absolute; inset: 0; }
.social-posts .sp-plinth .sp-top {
  background: linear-gradient(140deg, #f9fafc 18%, #d9dfe7 80%);
  clip-path: polygon(0 27%, 66% 0, 100% 25%, 35% 61%);
}
.social-posts .sp-plinth .sp-front {
  background: linear-gradient(160deg, #d6dbe3, #bac2cf); clip-path: polygon(0 27%, 35% 61%, 35% 100%, 0 66%);
}
.social-posts .sp-plinth .sp-side {
  background: linear-gradient(120deg, #aeb8c6, #c6cdd7); clip-path: polygon(35% 61%, 100% 25%, 100% 65%, 35% 100%);
}
.social-posts .sp-device {
  --sp-edge: clamp(3px, .38vw, 6px);
  position: relative; width: 100%; padding: var(--sp-edge); border-radius: 12% / 6%;
  background: linear-gradient(105deg, #7c8591 0%, #f3f6fa 7%, #a0aab7 15%, #e8ecf1 42%, #747e8b 82%, #f1f5fa 96%, #8c95a1);
  box-shadow: inset 1px 0 1px #fff, 2px 3px 0 #6f7886, 5px 5px 0 #abb3bf, 0 20px 34px #232a3a38;
  container-type: inline-size;
}
.social-posts .sp-screen {
  position: relative; display: flex; flex-direction: column; justify-content: space-between; aspect-ratio: 9 / 19.5;
  overflow: hidden; border: 2px solid #262b34; border-radius: 10% / 5%; background: #f9faff;
}
.social-posts .sp-screen::after {
  content: ""; position: absolute; bottom: 1.5%; left: 35%; width: 30%; height: 1%;
  border-radius: 100px; background: #252932;
}
.social-posts .sp-island {
  position: absolute; z-index: 2; top: 1.8%; left: 35%; width: 30%; height: 4.1%; border-radius: 100px; background: #191b22;
}
.social-posts .sp-status {
  display: flex; align-items: center; justify-content: space-between; padding: 0 7%;
  height: 12cqw; min-height: 14px; color: #343849; font: 600 4cqw/1 var(--sp-display);
}
.social-posts .sp-status::before { content: "9:41"; }
.social-posts .sp-status::after { content: ""; width: 12%; height: 3cqw; border: 1px solid #555b67; border-radius: 2px; background: #555b67; }
.social-posts .sp-profile {
  display: flex; align-items: center; gap: 5%; padding: 4% 6%; color: #4b5061;
  font: 600 5cqw/1.2 var(--sp-display);
}
.social-posts .sp-avatar { width: 10%; aspect-ratio: 1; background: linear-gradient(140deg, #a5b4fc, var(--sp-indigo)); border-radius: 50%; }
.social-posts .sp-screen-art { position: relative; aspect-ratio: 4 / 5; background: #e6e9f0; overflow: hidden; }
.social-posts .sp-screen-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: 0; transition: opacity .32s; }
.social-posts .sp-screen-art img.is-active { opacity: 1; }
.social-posts .sp-screen-icons { display: flex; align-items: center; gap: 5%; padding: 5% 7% 7%; color: #303543; }
.social-posts .sp-screen-icons svg { width: 8cqw; height: 8cqw; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.social-posts .sp-screen-icons svg:last-child { margin-left: auto; }
.social-posts .sp-hero-device {
  position: absolute; z-index: 3; width: 29%; left: 36%; bottom: 21%;
  transform: rotateY(-14deg) rotateZ(5deg); transform-style: preserve-3d;
  transition: transform .45s cubic-bezier(.2, .75, .2, 1); cursor: zoom-in;
}
.social-posts .sp-scene:hover .sp-hero-device { transform: translateY(-5px) rotateY(-10deg) rotateZ(4deg); }
.social-posts .sp-acrylic {
  position: absolute; width: 29%; padding: 1%; border: 1px solid #f9fbff; border-radius: 5px;
  background: linear-gradient(135deg, #ffffffa8, #dce3f164 55%, #ffffff8a);
  box-shadow: 0 13px 24px #33415a2b, inset 0 0 0 1px #c7cfdb;
  transition: transform .45s cubic-bezier(.2, .75, .2, 1); transform-style: preserve-3d; cursor: zoom-in;
}
.social-posts .sp-acrylic img { width: 100%; height: auto; display: block; border-radius: 2px; }
.social-posts .sp-acrylic::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: linear-gradient(125deg, transparent 25%, #ffffff27 34%, transparent 48%);
}
.social-posts .sp-acrylic-a { left: 4%; top: 32%; z-index: 2; transform: rotateY(19deg) rotateZ(3deg); }
.social-posts .sp-acrylic-b { right: 10%; top: 18%; z-index: 0; transform: translateZ(-80px) rotateY(-17deg) rotateZ(-5deg); }
.social-posts .sp-acrylic-c { right: 0; top: 42%; z-index: 4; transform: rotateY(-18deg) rotateZ(5deg); }

/* TICKER */
.social-posts .sp-ticker {
  overflow: hidden; border-block: 1px solid #c9cfe5; background: #e9edf8; color: #29286d;
}
.social-posts .sp-ticker-track { display: flex; width: max-content; animation: sp-ticker 36s linear infinite; }
.social-posts .sp-ticker-group { display: flex; min-width: 100vw; justify-content: space-around; }
.social-posts .sp-ticker-track span { padding: 10px 24px 10px 0; white-space: nowrap; }
@keyframes sp-ticker { to { transform: translateX(-50%); } }

/* SECTION 02: DARK CAROUSEL ARCHIVE (EXACT 2 - 4 - 3 BAMZI + 2 RENOVEZ — BALANCED REFINED FONT SCALE!) */
.social-posts .sp-dark {
  background: radial-gradient(ellipse 65% 25% at 95% 2%, #1d1a42 0%, transparent 75%), linear-gradient(160deg, #08090e, #11131a);
  color: #f4f6fb; padding: clamp(58px, 6.8vw, 88px) 0 clamp(54px, 6vw, 80px); scroll-margin-top: 64px;
}
.social-posts .sp-dark .sp-tag { color: #b7b4ff; }
.social-posts .sp-dark .sp-section-title {
  margin: 0; font: 700 clamp(32px, 4.1vw, 56px)/.98 var(--sp-display);
  letter-spacing: -.04em; text-transform: uppercase; color: #fff;
}
.social-posts .sp-dark .sp-sub { margin: 10px 0 0; font-size: 13.5px; color: rgba(244,246,251,.64); max-width: 580px; }

.social-posts .sp-rows { display: flex; flex-direction: column; gap: clamp(32px, 4vw, 48px); margin-top: 34px; }
.social-posts .sp-row {
  display: grid; grid-template-columns: 222px minmax(0, 1fr); gap: clamp(20px, 2.8vw, 38px);
  align-items: center; padding: clamp(18px, 2.4vw, 28px); border-radius: 16px;
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.09);
}
.social-posts .sp-row-head {
  grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  padding-bottom: 13px; border-bottom: 1px solid rgba(255,255,255,.09);
}
.social-posts .sp-row-title {
  margin: 0; font: 600 clamp(15px, 1.5vw, 19px)/1.2 var(--sp-sans); letter-spacing: .01em; color: #fff;
}
.social-posts .sp-row-badge {
  padding: 5px 11px; border-radius: 999px; background: rgba(214,152,220,.14);
  border: 1px solid rgba(214,152,220,.34); color: #f0c9f4;
}

.social-posts .sp-phone-col { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.social-posts .sp-phone {
  width: 204px; padding: 7px; border-radius: 26px;
  background: linear-gradient(145deg, #2b3040, #12151f);
  box-shadow: 0 22px 44px rgba(0,0,0,.65), inset 0 0 0 1px rgba(255,255,255,.16);
}
.social-posts .sp-phone-scr { border-radius: 20px; overflow: hidden; background: #fff; color: #111; }
.social-posts .sp-phone-top { display: flex; align-items: center; gap: 7px; padding: 8px 10px 6px; font-size: 9px; font-weight: 700; }
.social-posts .sp-phone-top i { width: 15px; height: 15px; border-radius: 50%; background: var(--sp-indigo); display: inline-block; }
.social-posts .sp-phone-art { position: relative; aspect-ratio: 4 / 5; background: #14161f; overflow: hidden; cursor: zoom-in; }
.social-posts .sp-phone-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .28s ease; }
.social-posts .sp-phone-art img.is-active { opacity: 1; }
.social-posts .sp-phone-bar { display: flex; justify-content: space-between; padding: 6px 10px; font-size: 11px; color: #222; }
.social-posts .sp-controls { display: flex; align-items: center; gap: 8px; }
.social-posts .sp-arrow {
  width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(255,255,255,.22);
  color: #fff; display: grid; place-items: center; transition: all .18s ease;
}
.social-posts .sp-arrow:hover { background: var(--sp-indigo); border-color: var(--sp-indigo); }
.social-posts .sp-dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.28); transition: all .2s ease; }
.social-posts .sp-dot[aria-pressed="true"] { background: var(--sp-lilac); transform: scale(1.3); }
.social-posts .sp-inspect {
  padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.20);
  color: rgba(244,246,251,.84); font-size: 9px; transition: all .18s ease;
}
.social-posts .sp-inspect:hover { background: #fff; color: #0b0d14; }

.social-posts .sp-filmstrip {
  display: grid; grid-template-columns: repeat(var(--sp-count, 3), minmax(0, 1fr)); gap: 13px; align-items: start;
}
.social-posts .sp-film { display: flex; flex-direction: column; gap: 7px; padding: 0; text-align: left; cursor: pointer; }
.social-posts .sp-film-art {
  width: 100%; aspect-ratio: 4 / 5; border-radius: 10px; overflow: hidden;
  border: 2px solid rgba(255,255,255,.10); background: #141724;
  transition: transform .3s ease, border-color .22s ease, box-shadow .28s ease;
}
.social-posts .sp-film[aria-pressed="true"] .sp-film-art {
  border-color: var(--sp-lilac); box-shadow: 0 16px 32px -10px rgba(214,152,220,.38);
}
.social-posts .sp-film:hover .sp-film-art { transform: translateY(-4px); }
.social-posts .sp-film-art img { display: block; width: 100%; height: 100%; object-fit: cover; }
.social-posts .sp-node { color: rgba(244,246,251,.58); font-size: 9px; }
.social-posts .sp-film[aria-pressed="true"] .sp-node { color: var(--sp-lilac); font-weight: 700; }

/* SECTION 03: REAL ESTATE 6-POST COHESIVE GRID (DISTINCT ARCHITECTURAL SERIF + MONOCHROME IG CARD) */
.social-posts .sp-grid-section {
  background-color: #f3f5f9;
  background-image: linear-gradient(rgba(25,48,102,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(25,48,102,.06) 1px, transparent 1px);
  background-size: 160px 160px;
  padding: clamp(60px, 7vw, 94px) 0 clamp(44px, 5vw, 64px); scroll-margin-top: 64px;
}
.social-posts .sp-grid-section .sp-tag { color: var(--sp-navy); }
.social-posts .sp-grid-section .sp-section-title {
  margin: 0; font-family: var(--sp-serif); font-weight: 700;
  font-size: clamp(36px, 4.6vw, 62px); line-height: .98; letter-spacing: -.01em; color: #122146;
}
.social-posts .sp-grid-section .sp-sub { margin: 10px 0 0; font-size: 13.5px; color: var(--sp-muted); max-width: 560px; }
.social-posts .sp-grid-stage {
  display: grid; grid-template-columns: minmax(300px, .44fr) minmax(0, .56fr);
  align-items: center; gap: clamp(24px, 4vw, 56px); margin-block: clamp(28px, 3.8vw, 48px);
}

.social-posts .sp-ig-card {
  position: relative; width: 100%; max-width: 400px; margin: 0 auto;
  border-radius: 18px; overflow: hidden; color: #ffffff;
  background: url("assets/realestate-ig-bg.webp") center / cover no-repeat;
  box-shadow: 0 32px 68px -22px rgba(15,28,60,.46), 0 0 0 1px rgba(25,48,102,.18);
  padding: 24px 20px 20px;
}
.social-posts .sp-ig-card::before {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(16,24,42,.38) 0%, rgba(18,26,44,.22) 48%, rgba(14,20,34,.32) 100%);
}
.social-posts .sp-ig-card > * { position: relative; z-index: 2; }
.social-posts .sp-ig-vert {
  position: absolute; right: 9px; top: 18px; writing-mode: vertical-rl;
  font: 500 9px/1 var(--sp-sans); letter-spacing: .10em; color: rgba(255,255,255,.78); pointer-events: none;
}
.social-posts .sp-ig-handle { margin: 0 0 14px; font: 700 16px/1.1 var(--sp-sans); color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,.30); }
.social-posts .sp-ig-top { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; align-items: center; }
.social-posts .sp-ig-avatar {
  width: 72px; height: 72px; border-radius: 50%; background: #193066;
  border: 2px solid rgba(255,255,255,.45); display: grid; place-items: center;
  box-shadow: 0 10px 24px rgba(10,20,48,.35);
}
.social-posts .sp-ig-avatar svg { width: 40px; height: 40px; }
.social-posts .sp-ig-info-title { font: 600 12px/1.25 var(--sp-sans); color: rgba(255,255,255,.94); margin: 0 0 8px; }
.social-posts .sp-ig-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.social-posts .sp-ig-stats div { display: flex; flex-direction: column; }
.social-posts .sp-ig-stats strong { font: 700 13.5px/1.1 var(--sp-sans); color: #fff; }
.social-posts .sp-ig-stats span { font: 400 10px/1.2 var(--sp-sans); color: rgba(255,255,255,.80); }
.social-posts .sp-ig-bio { margin: 12px 0 14px; font: 400 11.5px/1.4 var(--sp-sans); color: rgba(255,255,255,.90); }
.social-posts .sp-ig-actions { display: grid; grid-template-columns: 1fr 1fr 1fr 34px; gap: 7px; margin-bottom: 15px; }
.social-posts .sp-ig-actions span {
  display: grid; place-items: center; height: 29px; border-radius: 6px;
  border: 1px solid rgba(255,255,255,.68); background: rgba(255,255,255,.10);
  backdrop-filter: blur(8px); font: 600 10.5px/1 var(--sp-sans); color: #fff;
}
.social-posts .sp-ig-tabs {
  display: grid; grid-template-columns: repeat(3, 1fr); justify-items: center;
  padding: 6px 0 9px; border-top: 1px solid rgba(255,255,255,.18); color: rgba(255,255,255,.78); font-size: 13px;
}
.social-posts .sp-ig-tabs span:first-child { color: #fff; border-bottom: 2px solid #fff; padding-bottom: 4px; }
.social-posts .sp-ig-feed {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3px;
  border-radius: 6px; overflow: hidden; box-shadow: 0 12px 28px rgba(0,0,0,.32);
}
.social-posts .sp-ig-tile { position: relative; aspect-ratio: 1; padding: 0; border: 0; overflow: hidden; cursor: zoom-in; background: #fff; }
.social-posts .sp-ig-tile .sp-crop { display: block; width: 100%; height: 100%; background-size: var(--sp-bg-size); background-position: var(--sp-bg-pos); transition: transform .35s ease; }
.social-posts .sp-ig-tile:hover .sp-crop { transform: scale(1.06); }

.social-posts .sp-explosion { position: relative; min-height: clamp(340px, 36vw, 520px); display: grid; place-items: center; perspective: 1200px; isolation: isolate; }
.social-posts .sp-base {
  position: absolute; width: 78%; aspect-ratio: 1.65; top: 52%; left: 11%;
  transform: translateY(-40%) rotateX(47deg) rotateZ(-29deg); transform-style: preserve-3d;
  border: 1px solid #8f9ab7; border-radius: 8px;
  background-image: linear-gradient(#cdd5e5 1px, transparent 1px), linear-gradient(90deg, #cdd5e5 1px, transparent 1px);
  background-size: 12% 18%; box-shadow: 0 8px 0 #d5dce8, 0 15px 22px #44537d23;
}
.social-posts .sp-plane {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4%; width: 70%; margin-bottom: 5%;
  transform: rotateX(47deg) rotateZ(-29deg); transform-style: preserve-3d; z-index: 1;
}
.social-posts .sp-grid-tile {
  position: relative; display: block; aspect-ratio: 1; padding: 3%; border: 1px solid #c4cce2;
  border-radius: 3px; background: linear-gradient(145deg, #ffffffce, #c6d2e780);
  box-shadow: 0 4px 0 #193066, 0 9px 13px #29356835; transform: translateZ(var(--sp-z, 20px));
  transition: transform .28s ease, box-shadow .28s ease; cursor: zoom-in;
}
.social-posts .sp-grid-tile:hover { transform: translateZ(34px) scale(1.04); }
.social-posts .sp-crop { display: block; width: 100%; height: 100%; background-size: var(--sp-bg-size); background-position: var(--sp-bg-pos); }
.social-posts .sp-tech { position: absolute; inset: 0; pointer-events: none; }
.social-posts .sp-tech svg { width: 100%; height: 100%; stroke: rgba(25,48,102,.32); fill: none; stroke-width: 1.2; }
.social-posts .sp-tech span { position: absolute; font-size: 8.5px; color: #36476f; font-weight: 600; }
.social-posts .sp-tech span:nth-of-type(1) { top: 31%; left: 1%; }
.social-posts .sp-tech span:nth-of-type(2) { top: 7%; left: 22%; }
.social-posts .sp-tech span:nth-of-type(3) { top: 8%; right: 1%; }
.social-posts .sp-tech span:nth-of-type(4) { bottom: 13%; left: 2%; }
.social-posts .sp-tech span:nth-of-type(5) { bottom: 2%; left: 38%; }
.social-posts .sp-tech span:nth-of-type(6) { bottom: 18%; right: 1%; }

.social-posts .sp-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  padding-top: 24px; border-top: 1px solid var(--sp-line); color: var(--sp-muted);
}
.social-posts .sp-foot-btn {
  padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(25,48,102,.28);
  background: #fff; color: #122146; font-weight: 600; transition: all .2s ease;
}
.social-posts .sp-foot-btn:hover { background: var(--sp-navy); color: #fff; border-color: var(--sp-navy); }

.social-posts .sp-lightbox {
  position: fixed; inset: 0; z-index: 120; display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
  justify-items: center; gap: 12px; padding: 22px;
  background: rgba(8,10,18,.94); color: #fff; backdrop-filter: blur(18px);
}
.social-posts .sp-lb-head { width: min(100%, 1080px); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.social-posts .sp-lb-btn {
  padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,.30);
  background: rgba(255,255,255,.08); color: #fff; font-weight: 600; transition: all .2s ease;
}
.social-posts .sp-lb-btn:hover { background: var(--sp-indigo); border-color: var(--sp-indigo); }
.social-posts .sp-lb-imgwrap { display: grid; place-items: center; width: 100%; min-height: 0; }
.social-posts .sp-lb-imgwrap img {
  max-width: 90vw; max-height: 76vh; width: auto; height: auto; object-fit: contain;
  border-radius: 10px; box-shadow: 0 28px 68px rgba(0,0,0,.85);
}
.social-posts .sp-lb-tile-zoom {
  width: min(76vw, 520px); aspect-ratio: 1; border-radius: 10px; overflow: hidden;
  box-shadow: 0 28px 68px rgba(0,0,0,.85); background: #fff;
}

@media (max-width: 920px) {
  .social-posts .sp-hero-inner, .social-posts .sp-grid-stage, .social-posts .sp-row { grid-template-columns: 1fr; }
  .social-posts .sp-filmstrip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}`;

const SP_SOURCES = [
  "assets/804e0fd610.webp","assets/72571e45be.webp","assets/455c5cbf6e.webp",
  "assets/afdf83f16a.webp","assets/7017d10b4a.webp","assets/5c10018021.webp",
  "assets/0be81009ce.webp","assets/f85b28644d.webp","assets/8efc423a42.webp",
  "assets/3e29b8e292.webp","assets/d4ac388297.webp","assets/32b154df08.webp"
];
const SP_GROUPS = [
  { title: "BAMZI · LAUNCH INTRO",       slides: [0, 1],       tag: "2-SLIDE CAROUSEL" },
  { title: "BAMZI · CORE SERVICES",      slides: [2, 3, 4, 5], tag: "4-SLIDE CAROUSEL" },
  { title: "BAMZI · GROWTH & STRATEGY",  slides: [6, 7, 8],    tag: "3-SLIDE CAROUSEL" },
  { title: "RENOVEZ PARIS · EDITORIAL",  slides: [9, 10],      tag: "2-SLIDE DUO" }
];
const SP_TILES = ["ENTRY","MODULE","ILLUSTRATION","TYPOGRAPHY","PATTERN","CONTINUITY"];
let spState = null;

function spIcon(name) {
  const paths = {
    heart:'<path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11Z"/>',
    comment:'<path d="M20 11a8 8 0 0 1-8 8H5l1.7-3.2A8 8 0 1 1 20 11Z"/>',
    send:'<path d="m3 11 18-8-8 18-2.7-7.3L3 11Zm7.3 2.7L21 3"/>',
    save:'<path d="M6 4h12v16l-6-4-6 4Z"/>'
  };
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + '</svg>';
}
function spPlinth() {
  return '<div class="sp-plinth" aria-hidden="true"><i class="sp-top"></i><i class="sp-front"></i><i class="sp-side"></i></div>';
}
function spHeroDevice(art, idx) {
  return `<div class="sp-device"><div class="sp-screen"><span class="sp-island"></span><div class="sp-status"></div>`
    + `<div class="sp-profile"><i class="sp-avatar"></i><span>Studio archive</span></div>`
    + `<div class="sp-screen-art"><img src="${art[idx].src}" alt="Featured post" class="is-active" loading="eager" decoding="async" /></div>`
    + `<div class="sp-screen-icons">${["heart","comment","send","save"].map(spIcon).join("")}</div></div></div>`;
}
function spCrop(i) {
  const col = i % 3, row = Math.floor(i / 3);
  const x = 44 + col * 228, y = 44 + row * 225;
  const pos = (v, total) => (100 * v / (total - 206)).toFixed(4) + "%";
  return `--sp-bg-size:364.0777% 250.9709%;--sp-bg-pos:${pos(x, 750)} ${pos(y, 517)};background-image:url("${SP_SOURCES[11]}")`;
}
function spCropMarkup(i) { return `<span class="sp-crop" style='${spCrop(i)}'></span>`; }

function spCloseLight(s) {
  if (!s?.dialog) return;
  s.dialog.remove(); s.dialog = null; r.style.overflowY = "";
}

function spDispose() {
  const s = spState; if (!s) return;
  if (s.dialog) spCloseLight(s);
  s.controller.abort(); spState = null; r.style.overflowY = "";
  if (s.previous?.isConnected) requestAnimationFrame(() => s.previous.focus({ preventScroll: true }));
}

function openSocialPosts(originals) {
  const art = SP_SOURCES.map(src => originals.find(a => a.src === src) || { src, width: 1080, height: 1350 });
  if (spState) spDispose();
  const s = spState = {
    art, slides: SP_GROUPS.map(() => 0), dialog: null, controller: new AbortController(),
    previous: sh.activeElement || document.activeElement
  };
  const num = i => String(i + 1).padStart(2, "0");
  const ticker = "★ SWIPE // VISUAL FEED • INSTAGRAM CAROUSEL ARCHIVE • MULTI-SLIDE SYSTEMS • COHESIVE PROFILE GRIDS ★";
  const tickGroup = `<div class="sp-ticker-group"><span>${ticker}</span><span>${ticker}</span></div>`;

  const rowsHtml = SP_GROUPS.map((g, k) => {
    const films = g.slides.map((srcIdx, n) => `
      <button type="button" class="sp-film" data-sp-row="${k}" data-sp-slide="${n}" aria-pressed="${n === 0}">
        <span class="sp-film-art"><img src="${art[srcIdx].src}" alt="${g.title} slide ${n + 1}" loading="lazy" decoding="async" /></span>
        <span class="sp-node sp-mono">${num(n)}</span>
      </button>`).join("");
    const dots = g.slides.map((_, n) =>
      `<button type="button" class="sp-dot" data-sp-row="${k}" data-sp-slide="${n}" aria-pressed="${n === 0}" aria-label="Slide ${n + 1}"></button>`
    ).join("");
    const phoneImgs = g.slides.map((srcIdx, n) =>
      `<img src="${art[srcIdx].src}" alt="" class="${n === 0 ? "is-active" : ""}" loading="lazy" decoding="async" />`
    ).join("");
    return `<article class="sp-row" data-sp-group="${k}">
      <div class="sp-row-head">
        <h3 class="sp-row-title">${num(k)} // ${g.title}</h3>
        <span class="sp-mono sp-row-badge">${g.tag}</span>
      </div>
      <div class="sp-phone-col">
        <div class="sp-phone">
          <div class="sp-phone-scr">
            <div class="sp-phone-top"><i></i><span>${k < 3 ? "bamzi.creative" : "renovezparis"}</span></div>
            <div class="sp-phone-art" data-sp-inspect="${k}">${phoneImgs}</div>
            <div class="sp-phone-bar"><span>♡ 💬 ✈</span><span>🔖</span></div>
          </div>
        </div>
        <div class="sp-controls">
          <button type="button" class="sp-arrow" data-sp-row="${k}" data-sp-step="-1" aria-label="Previous">‹</button>
          ${dots}
          <button type="button" class="sp-arrow" data-sp-row="${k}" data-sp-step="1" aria-label="Next">›</button>
        </div>
        <span class="sp-mono" data-sp-counter="${k}" style="color:rgba(244,246,251,.62);">01 / ${num(g.slides.length - 1)}</span>
        <button type="button" class="sp-inspect sp-mono" data-sp-inspect="${k}">VIEW ARTWORK ↗</button>
      </div>
      <div class="sp-filmstrip" style="--sp-count:${g.slides.length}">${films}</div>
    </article>`;
  }).join("");

  const igProfileTiles = SP_TILES.map((name, i) =>
    `<button type="button" class="sp-ig-tile" data-sp-tile="${i}" title="Inspect Tile ${num(i)}">${spCropMarkup(i)}</button>`
  ).join("");
  const isoTiles = SP_TILES.map((name, i) =>
    `<button type="button" class="sp-grid-tile" data-sp-tile="${i}" style="--sp-z:${14 + (i % 3) * 5}px" title="Inspect Tile ${num(i)} — ${name}">${spCropMarkup(i)}</button>`
  ).join("");
  const isoLabels = SP_TILES.map((name, i) => `<span class="sp-mono">TILE ${num(i)} // ${name}</span>`).join("");

  r.onscroll = null;
  r.className = "social-posts";
  r.setAttribute("aria-label", "Instagram posts and carousels");
  r.innerHTML = `<style>${SOCIAL_POSTS_CSS}</style>
    <div class="sp-page">
      <section class="sp-hero" aria-labelledby="sp-hero-title">
        <div class="sp-wrap sp-hero-inner">
          <div class="sp-hero-copy">
            <p class="sp-tag sp-mono">01 // THE SOCIAL ATELIER • INSTAGRAM CAROUSEL ARCHIVE</p>
            <h1 id="sp-hero-title" class="sp-hero-title"><span>SWIPE //</span><span>VISUAL</span><span>FEED</span></h1>
            <p class="sp-sub">MULTI-SLIDE CAROUSELS &amp; 6-POST MODULAR GRID SYSTEMS // SOCIAL ARCHIVE 2024–2025</p>
            <p class="sp-hero-meta sp-mono">12 ORIGINAL FILES • 2+4+3 CAROUSEL SEQUENCE • 06 GRID TILES • DIGITAL BRAND ARCHIVE • ELECTRIC INDIGO #4F46E5 • STUDIO 2024–2025</p>
            <button type="button" class="sp-explore sp-mono" data-sp-scroll>EXPLORE THE ARCHIVE ↓</button>
          </div>
          <div class="sp-scene">
            ${spPlinth()}
            <div class="sp-acrylic sp-acrylic-a" data-sp-art="6"><img src="${art[6].src}" alt="Bamzi Carousel 03" loading="eager" /></div>
            <div class="sp-acrylic sp-acrylic-b" data-sp-art="2"><img src="${art[2].src}" alt="Bamzi Carousel 02" loading="eager" /></div>
            <div class="sp-acrylic sp-acrylic-c" data-sp-art="7"><img src="${art[7].src}" alt="Bamzi Carousel 03 Slide 2" loading="eager" /></div>
            <div class="sp-hero-device" data-sp-art="0">${spHeroDevice(art, 0)}</div>
          </div>
        </div>
      </section>

      <div class="sp-ticker sp-mono" aria-hidden="true"><div class="sp-ticker-track">${tickGroup}${tickGroup}</div></div>

      <section class="sp-dark" id="sp-carousel">
        <div class="sp-wrap">
          <p class="sp-tag sp-mono">02 // MULTI-SLIDE CAROUSEL ARCHIVE</p>
          <h2 class="sp-section-title">CAROUSEL SYSTEMS</h2>
          <p class="sp-sub">Exact campaign sequences — Bamzi Creative (2 + 4 + 3 slides) &amp; Renovez Paris editorial pair.</p>
          <div class="sp-rows">${rowsHtml}</div>
        </div>
      </section>

      <section class="sp-grid-section" id="sp-realestate">
        <div class="sp-wrap">
          <p class="sp-tag sp-mono">03 // REAL ESTATE · ARCHITECTURAL PROFILE GRID</p>
          <h2 class="sp-section-title">6-Post Cohesive Grid</h2>
          <p class="sp-sub">3×2 modular real-estate market report feed engineered for continuous profile geometry and instant brand recognition.</p>

          <div class="sp-grid-stage">
            <div class="sp-ig-card" aria-label="Real Estate Instagram Profile Preview">
              <span class="sp-ig-vert">maskan · edition 01</span>
              <div class="sp-ig-handle">maskan.report</div>
              <div class="sp-ig-top">
                <div class="sp-ig-avatar" aria-hidden="true">
                  <svg viewBox="0 0 48 48" fill="none" stroke="#ffffff" stroke-width="2.1">
                    <path d="M10 38V18L24 9L38 18V38"/>
                    <path d="M17 38V24H31V38"/>
                    <path d="M24 14V24M10 38H38"/>
                  </svg>
                </div>
                <div>
                  <div class="sp-ig-info-title">گزارش بازار مسکن · Real Estate</div>
                  <div class="sp-ig-stats">
                    <div><strong>110</strong><span>posts</span></div>
                    <div><strong>2,060</strong><span>followers</span></div>
                    <div><strong>59</strong><span>following</span></div>
                  </div>
                </div>
              </div>
              <div class="sp-ig-bio">Architectural market insights &amp; cohesive editorial grid design for modern real estate.</div>
              <div class="sp-ig-actions" aria-hidden="true">
                <span>Follow</span><span>Message</span><span>Email</span><span>+</span>
              </div>
              <div class="sp-ig-tabs" aria-hidden="true">
                <span>⊞</span><span>▷</span><span>⊡</span>
              </div>
              <div class="sp-ig-feed">${igProfileTiles}</div>
            </div>

            <div class="sp-explosion">
              <div class="sp-base" aria-hidden="true"></div>
              <div class="sp-plane">${isoTiles}</div>
              <div class="sp-tech" aria-hidden="true">
                <svg viewBox="0 0 650 390" preserveAspectRatio="none">
                  <path d="M45 136H105L179 182 M160 44H207L247 97 M603 50H547L493 113 M53 334H120L198 280 M300 369V320 M607 303H554L506 255"/>
                </svg>
                ${isoLabels}
              </div>
            </div>
          </div>

          <footer class="sp-footer sp-mono">
            <span>[ 12 ORIGINAL FILES · 2+4+3 CAROUSELS &amp; 6-POST GRID ]</span>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="sp-foot-btn sp-mono" data-sp-top>RETURN TO TOP ↑</button>
              <button type="button" class="sp-foot-btn sp-mono" data-camp-go="2">NEXT · STORIES STUDIO →</button>
            </div>
          </footer>
        </div>
      </section>
    </div>`;

  host.style.display = "flex";
  r.scrollTop = 0;

  const setRowSlide = (rowIdx, slideIdx) => {
    const g = SP_GROUPS[rowIdx]; if (!g) return;
    const len = g.slides.length;
    const idx = ((slideIdx % len) + len) % len;
    s.slides[rowIdx] = idx;
    const rowEl = r.querySelector(`[data-sp-group="${rowIdx}"]`);
    if (!rowEl) return;
    rowEl.querySelectorAll(".sp-phone-art img").forEach((im, i) => im.classList.toggle("is-active", i === idx));
    rowEl.querySelectorAll(".sp-film").forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    rowEl.querySelectorAll(".sp-dot").forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    const cnt = rowEl.querySelector(`[data-sp-counter="${rowIdx}"]`);
    if (cnt) cnt.textContent = `${num(idx)} / ${num(len - 1)}`;
  };

  const openLightbox = (cfg) => {
    if (s.dialog) spCloseLight(s);
    const lb = document.createElement("div");
    lb.className = "sp-lightbox";
    const render = () => {
      if (cfg.mode === "tile") {
        lb.innerHTML = `<div class="sp-lb-head">
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-close>← Back to Posts</button>
            <span class="sp-mono">TILE ${num(cfg.idx)} // ${SP_TILES[cfg.idx]}</span>
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-close>×</button>
          </div>
          <div class="sp-lb-imgwrap"><div class="sp-lb-tile-zoom">${spCropMarkup(cfg.idx)}</div></div>
          <div style="display:flex;gap:14px;">
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-step="-1">← PREV TILE</button>
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-step="1">NEXT TILE →</button>
          </div>`;
      } else {
        const list = cfg.list;
        const srcIdx = list[cfg.idx];
        lb.innerHTML = `<div class="sp-lb-head">
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-close>← Back to Posts</button>
            <span class="sp-mono">${cfg.title} · ${num(cfg.idx)} / ${num(list.length - 1)}</span>
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-close>×</button>
          </div>
          <div class="sp-lb-imgwrap"><img src="${s.art[srcIdx].src}" alt="${cfg.title}" /></div>
          <div style="display:flex;gap:14px;">
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-step="-1">← PREV</button>
            <button type="button" class="sp-lb-btn sp-mono" data-sp-lb-step="1">NEXT →</button>
          </div>`;
      }
    };
    render();
    lb.addEventListener("click", (ev) => {
      const b = ev.target instanceof Element ? ev.target : null;
      if (!b) return;
      if (b === lb || b.closest("[data-sp-lb-close]") || b.classList.contains("sp-lb-imgwrap")) { spCloseLight(s); return; }
      const st = b.closest("[data-sp-lb-step]");
      if (st) {
        const len = cfg.mode === "tile" ? SP_TILES.length : cfg.list.length;
        cfg.idx = ((cfg.idx + Number(st.dataset.spLbStep)) % len + len) % len;
        render();
      }
    });
    s.dialog = lb;
    r.style.overflowY = "hidden";
    r.appendChild(lb);
  };

  const on = (el, ev, fn, opts = {}) => el.addEventListener(ev, fn, { ...opts, signal: s.controller.signal });
  on(r, "click", (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el || s.dialog) return;
    if (el.closest("[data-sp-scroll]")) { r.querySelector("#sp-carousel")?.scrollIntoView({ behavior: "smooth" }); return; }
    if (el.closest("[data-sp-top]")) { r.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const stepBtn = el.closest("[data-sp-step]");
    if (stepBtn) {
      const k = Number(stepBtn.dataset.spRow);
      setRowSlide(k, s.slides[k] + Number(stepBtn.dataset.spStep));
      return;
    }
    const slBtn = el.closest("[data-sp-slide]");
    if (slBtn) {
      const k = Number(slBtn.dataset.spRow), n = Number(slBtn.dataset.spSlide);
      if (slBtn.classList.contains("sp-film") && s.slides[k] === n) {
        openLightbox({ mode: "carousel", title: SP_GROUPS[k].title, list: SP_GROUPS[k].slides, idx: n });
      } else {
        setRowSlide(k, n);
      }
      return;
    }
    const ins = el.closest("[data-sp-inspect]");
    if (ins) {
      const k = Number(ins.dataset.spInspect);
      openLightbox({ mode: "carousel", title: SP_GROUPS[k].title, list: SP_GROUPS[k].slides, idx: s.slides[k] });
      return;
    }
    const artEl = el.closest("[data-sp-art]");
    if (artEl) {
      const srcIdx = Number(artEl.dataset.spArt);
      openLightbox({ mode: "carousel", title: "FEATURED POST", list: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], idx: srcIdx });
      return;
    }
    const tileEl = el.closest("[data-sp-tile]");
    if (tileEl) {
      openLightbox({ mode: "tile", idx: Number(tileEl.dataset.spTile) });
      return;
    }
  });
  on(window, "keydown", (e) => {
    if (e.key === "Escape" && s.dialog) { e.preventDefault(); e.stopImmediatePropagation(); spCloseLight(s); }
  }, true);
  return true;
}

const CULTURE_CSS = `/* MURAQQA // VISUAL ARCHIVE — Exact Perso-Islamic Exhibition */
#as.culture-showcase {
  --mq-stone: #e8e3d6;
  --mq-paper: #f3eee3;
  --mq-ink: #121c18;
  --mq-muted: #505852;
  --mq-teal: #0b363c;
  --mq-teal-deep: #072429;
  --mq-gold: #c69d52;
  --mq-crimson: #9b1c1c;
  --mq-serif: "Cormorant Garamond", "Playfair Display", Georgia, serif;
  --mq-mono: "IBM Plex Mono", "Courier New", monospace;
  background: var(--mq-stone);
  color: var(--mq-ink);
  font-family: var(--mq-serif);
  isolation: isolate;
  overscroll-behavior: contain;
  scroll-behavior: smooth;
}
.culture-showcase *, .culture-showcase *::before, .culture-showcase *::after { box-sizing: border-box; }
.culture-showcase .mq-mono { font-family: var(--mq-mono); text-transform: uppercase; letter-spacing: .14em; }
.culture-showcase .mq-exit {
  position: sticky; top: 16px; float: right; margin: 16px 20px -56px 0; z-index: 40;
  padding: 9px 16px; border-radius: 999px;
  background: rgba(11,54,60,.88); color: #f3eee3; border: 1px solid rgba(198,157,82,.55);
  font: 600 10px/1 var(--mq-mono); letter-spacing: .16em; text-transform: uppercase;
  cursor: pointer; backdrop-filter: blur(10px); transition: all .22s ease;
}
.culture-showcase .mq-exit:hover { background: var(--mq-gold); color: #091d20; }

.culture-showcase .mq-hero {
  position: relative; padding: clamp(32px, 4.5vw, 56px) clamp(24px, 5vw, 64px) clamp(40px, 5vw, 64px);
  background: radial-gradient(ellipse at 50% 0%, #f1ece0 0%, #e4dfd1 65%, #dad3c2 100%);
  overflow: hidden;
}
.culture-showcase .mq-eyebrow {
  font-size: 10px; font-weight: 600; color: var(--mq-muted); margin: 0 0 18px;
}
.culture-showcase .mq-title {
  margin: 0; font-family: var(--mq-serif); font-weight: 600;
  font-size: clamp(54px, 8.6vw, 118px); line-height: .90; letter-spacing: -.03em; color: #0f1a16;
}
.culture-showcase .mq-title span { display: block; }
.culture-showcase .mq-title span:last-child { font-weight: 700; letter-spacing: -.02em; }
.culture-showcase .mq-meta-bar {
  display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  margin-top: 18px; padding-bottom: 26px; font-size: 10px; line-height: 1.7; color: #36403a;
}
.culture-showcase .mq-scroll-cta {
  font-size: 10px; font-weight: 600; color: var(--mq-ink); cursor: pointer;
  border-bottom: 1px solid rgba(18,28,24,.35); padding-bottom: 2px;
}
.culture-showcase .mq-scroll-cta:hover { color: var(--mq-crimson); border-color: var(--mq-crimson); }

.culture-showcase .mq-accordion-wrap {
  position: relative; margin: 12px auto 10px; max-width: 1120px; padding: 14px 0 32px;
  perspective: 1800px;
}
.culture-showcase .mq-accordion-wrap::after {
  content: ""; position: absolute; left: 6%; right: 6%; bottom: 6px; height: 28px;
  background: radial-gradient(ellipse at center, rgba(28,22,14,.28) 0%, rgba(28,22,14,0) 74%);
  pointer-events: none;
}
.culture-showcase .mq-accordion {
  display: flex; align-items: stretch; justify-content: center; gap: 0;
  transform-style: preserve-3d;
}
.culture-showcase .mq-fold-leaf {
  position: relative; flex: 1 1 0; max-width: 224px; aspect-ratio: 9 / 14.5;
  padding: 10px 8px; background: linear-gradient(160deg, #ede5d4 0%, #dcd0b8 100%);
  border: 1px solid rgba(130,104,68,.38); cursor: pointer;
  transform-origin: center center;
  transition: transform .45s cubic-bezier(.22,1,.36,1), box-shadow .35s ease, filter .3s ease;
  box-shadow: 0 22px 34px -18px rgba(18,14,8,.46);
}
.culture-showcase .mq-fold-leaf:nth-child(odd) {
  transform: rotateY(15deg) skewY(-1.4deg);
  background: linear-gradient(90deg, #e5dcc9 0%, #f2ece0 100%);
}
.culture-showcase .mq-fold-leaf:nth-child(even) {
  transform: rotateY(-15deg) skewY(1.4deg);
  background: linear-gradient(90deg, #d7cbb4 0%, #e7decb 100%);
}
.culture-showcase .mq-fold-leaf:hover {
  transform: rotateY(0deg) translateY(-10px) scale(1.05) !important;
  z-index: 8; box-shadow: 0 32px 48px -14px rgba(14,26,24,.52);
}
.culture-showcase .mq-fold-leaf::after {
  content: ""; position: absolute; inset: 10px 8px; pointer-events: none;
  background: linear-gradient(90deg, rgba(0,0,0,.16) 0%, transparent 22%, transparent 78%, rgba(0,0,0,.10) 100%);
}
.culture-showcase .mq-fold-leaf:nth-child(odd)::after {
  background: linear-gradient(90deg, rgba(255,250,238,.12) 0%, transparent 25%, transparent 72%, rgba(0,0,0,.18) 100%);
}
.culture-showcase .mq-fold-leaf img {
  width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block;
  border: 1px solid rgba(198,157,82,.52);
}
.culture-showcase .mq-fold-caption {
  text-align: right; font-size: 9.5px; color: var(--mq-muted); margin-top: 8px;
}

.culture-showcase .mq-ticker {
  overflow: hidden; background: #f2ede2; color: #16221e;
  border-top: 1px solid rgba(18,28,24,.14); border-bottom: 1px solid rgba(18,28,24,.14);
  padding: 12px 0; white-space: nowrap;
}
.culture-showcase .mq-ticker-track {
  display: inline-flex; align-items: center; gap: 28px;
  font: 600 10.5px/1 var(--mq-mono); letter-spacing: .20em;
  animation: mqTicker 26s linear infinite;
}
.culture-showcase .mq-ticker-track b { color: var(--mq-gold); font-size: 13px; }
@keyframes mqTicker { from { transform: translateX(0); } to { transform: translateX(-50%); } }

.culture-showcase .mq-ceremonial { scroll-margin-top: 62px;
  position: relative; padding: clamp(44px, 5.5vw, 72px) clamp(24px, 5vw, 64px);
  background: radial-gradient(ellipse at 24% 25%, #124c54 0%, #0b363c 48%, #072429 100%);
  color: #f3eee3;
}
.culture-showcase .mq-ceremonial .mq-eyebrow { color: rgba(198,157,82,.88); }
.culture-showcase .mq-sec-title {
  margin: 0 0 8px; font-family: "Bebas Neue", var(--mq-serif);
  font-size: clamp(38px, 5.2vw, 66px); letter-spacing: .04em; line-height: .96;
}
.culture-showcase .mq-sec-sub {
  font-size: 10px; color: rgba(243,238,227,.68); margin: 0 0 32px;
}
.culture-showcase .mq-split {
  display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  gap: clamp(24px, 3.6vw, 48px); align-items: start;
}
.culture-showcase .mq-aperture-box {
  background: linear-gradient(155deg, #c9c1b0 0%, #9f9685 100%);
  padding: 20px; border-radius: 4px;
  box-shadow: inset 0 18px 34px rgba(10,16,18,.48), 0 24px 48px rgba(0,0,0,.38);
}
.culture-showcase .mq-aperture-frame {
  position: relative; width: 100%; aspect-ratio: 3 / 4.2;
  background: #141210; padding: 10px; cursor: zoom-in;
  border: 3px solid #2b241d; box-shadow: 0 14px 28px rgba(0,0,0,.48);
  overflow: hidden;
}
.culture-showcase .mq-aperture-frame img {
  width: 100%; height: 100%; object-fit: contain; display: block;
  transition: transform .45s cubic-bezier(.22,1,.36,1), opacity .28s ease;
}
.culture-showcase .mq-aperture-frame:hover img { transform: scale(1.025); }
.culture-showcase .mq-swatch-strip {
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px;
}
.culture-showcase .mq-swatch-pill {
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px;
  border-radius: 999px; background: rgba(7,28,32,.68); border: 1px solid rgba(243,238,227,.16);
  font: 500 9px/1 var(--mq-mono); color: rgba(243,238,227,.86);
}
.culture-showcase .mq-swatch-pill i {
  width: 9px; height: 9px; border-radius: 50%; display: inline-block; border: 1px solid rgba(255,255,255,.35);
}
.culture-showcase .mq-active-cap {
  margin-top: 12px; font-size: 9.5px; line-height: 1.6; color: rgba(243,238,227,.76);
}

.culture-showcase .mq-slats {
  display: flex; gap: 6px; height: 520px; align-items: stretch;
}
.culture-showcase .mq-slat {
  position: relative; flex: 1 1 0; min-width: 0;
  display: flex; flex-direction: column; overflow: hidden;
  border: 1px solid rgba(243,238,227,.18); background: #081c20;
  cursor: pointer; text-align: left; padding: 0;
  transition: flex .50s cubic-bezier(.22,1,.36,1), border-color .25s ease, box-shadow .3s ease;
}
.culture-showcase .mq-slat.is-active {
  flex: 2.35 1 0; border-color: var(--mq-gold);
  box-shadow: 0 18px 36px rgba(0,0,0,.45);
}
.culture-showcase .mq-slat-head {
  padding: 12px 10px; min-height: 66px; background: rgba(6,22,26,.92);
  border-bottom: 1px solid rgba(243,238,227,.12);
  font: 600 9px/1.45 var(--mq-mono); color: rgba(243,238,227,.78);
}
.culture-showcase .mq-slat.is-active .mq-slat-head { color: #f6e7c4; background: rgba(16,46,52,.96); }
.culture-showcase .mq-slat-head b { display: block; color: var(--mq-gold); font-size: 8.5px; margin-top: 2px; }
.culture-showcase .mq-slat-img {
  position: relative; flex: 1; width: 100%; overflow: hidden; background: #0e1416;
}
.culture-showcase .mq-slat-img img {
  width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block;
  filter: brightness(.82); transition: transform .5s cubic-bezier(.22,1,.36,1), filter .3s ease;
}
.culture-showcase .mq-slat.is-active .mq-slat-img img,
.culture-showcase .mq-slat:hover .mq-slat-img img { filter: brightness(1); transform: scale(1.03); }

.culture-showcase .mq-stories {
  position: relative; padding: clamp(44px, 5.5vw, 72px) clamp(24px, 5vw, 64px) clamp(32px, 4vw, 48px);
  background: radial-gradient(ellipse at 25% 45%, #f1ede4 0%, #e5e0d4 70%, #dcd6c7 100%);
  color: var(--mq-ink);
}
.culture-showcase .mq-stories .mq-sec-title { color: #121c18; }
.culture-showcase .mq-stories .mq-sec-sub { color: var(--mq-muted); }
.culture-showcase .mq-story-stage {
  display: grid; grid-template-columns: minmax(260px, .82fr) minmax(0, 1.18fr);
  gap: clamp(24px, 3.6vw, 48px); align-items: center; margin-top: 18px;
}
.culture-showcase .mq-phone-col {
  display: flex; align-items: center; justify-content: center; gap: 18px;
}
.culture-showcase .mq-active-screen-label {
  font-size: 10px; line-height: 1.6; color: #36403a; text-align: right; max-width: 112px;
}
.culture-showcase .mq-phone {
  position: relative; width: 224px; aspect-ratio: 9 / 18.8;
  border-radius: 34px; padding: 10px;
  background: linear-gradient(155deg, #272c2e 0%, #101315 100%);
  box-shadow: -18px 28px 46px rgba(16,22,20,.36), inset 0 0 0 2px rgba(255,255,255,.12);
  transform: perspective(1000px) rotateY(14deg) rotateZ(-5deg);
  transition: transform .45s cubic-bezier(.22,1,.36,1);
  cursor: zoom-in;
}
.culture-showcase .mq-phone:hover { transform: perspective(1000px) rotateY(4deg) rotateZ(-1deg) translateY(-6px); }
.culture-showcase .mq-phone-screen {
  position: relative; width: 100%; height: 100%; border-radius: 25px; overflow: hidden; background: #081814;
}
.culture-showcase .mq-phone-bars {
  position: absolute; top: 10px; left: 10px; right: 10px; z-index: 4;
  display: flex; gap: 4px; pointer-events: none;
}
.culture-showcase .mq-phone-bars span {
  flex: 1; height: 2.5px; border-radius: 2px; background: rgba(255,255,255,.32);
}
.culture-showcase .mq-phone-bars span.on { background: #ffffff; }
.culture-showcase .mq-phone-screen img {
  width: 100%; height: 100%; object-fit: cover; display: block;
}
.culture-showcase .mq-phone-top {
  position: absolute; top: 18px; left: 12px; right: 12px; z-index: 4;
  display: flex; align-items: center; justify-content: space-between; pointer-events: none;
  font: 600 8px/1 var(--mq-mono); color: rgba(255,255,255,.88); text-shadow: 0 1px 4px rgba(0,0,0,.6);
}
.culture-showcase .mq-phone-bottom {
  position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4;
  display: flex; align-items: center; gap: 7px; pointer-events: none;
}
.culture-showcase .mq-phone-reply {
  flex: 1; padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.36);
  background: rgba(0,0,0,.32); color: rgba(255,255,255,.78);
  font: 500 8px/1 var(--mq-mono); backdrop-filter: blur(4px);
}
.culture-showcase .mq-phone-icons { font-size: 11px; color: rgba(255,255,255,.90); letter-spacing: 3px; }

.culture-showcase .mq-diagonal-wrap { position: relative; padding: 14px 0 36px; }
.culture-showcase .mq-diagonal-cards {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px; align-items: end; position: relative; z-index: 3;
}
.culture-showcase .mq-story-card {
  position: relative; padding: 0; border: 2px solid transparent; border-radius: 10px;
  overflow: hidden; background: #141a18; cursor: pointer;
  box-shadow: 0 18px 34px -14px rgba(14,22,18,.34);
  transition: transform .38s cubic-bezier(.22,1,.36,1), border-color .22s ease, box-shadow .28s ease;
}
.culture-showcase .mq-story-card:nth-child(1) { transform: translateY(42px); }
.culture-showcase .mq-story-card:nth-child(2) { transform: translateY(22px); }
.culture-showcase .mq-story-card:nth-child(3) { transform: translateY(4px); }
.culture-showcase .mq-story-card:nth-child(4) { transform: translateY(-16px); }
.culture-showcase .mq-story-card.is-active {
  border-color: var(--mq-gold);
  box-shadow: 0 24px 44px -10px rgba(11,54,60,.46);
}
.culture-showcase .mq-story-card:hover { filter: brightness(1.06); }
.culture-showcase .mq-story-card img {
  width: 100%; aspect-ratio: 9 / 16; object-fit: cover; display: block;
}
.culture-showcase .mq-timeline-nodes {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px; margin-top: 54px; position: relative; z-index: 4;
}
.culture-showcase .mq-timeline-nodes::before {
  content: ""; position: absolute; left: 6%; right: 6%; top: 2px; height: 2px;
  background: linear-gradient(90deg, rgba(198,157,82,.45), #c69d52, rgba(198,157,82,.45));
  transform: rotate(-7.5deg); transform-origin: center center;
}
.culture-showcase .mq-node-btn:nth-child(1) { transform: translateY(24px); }
.culture-showcase .mq-node-btn:nth-child(2) { transform: translateY(8px); }
.culture-showcase .mq-node-btn:nth-child(3) { transform: translateY(-8px); }
.culture-showcase .mq-node-btn:nth-child(4) { transform: translateY(-24px); }
@media (max-width: 860px) {
  .culture-showcase .mq-timeline-nodes::before { transform: none; }
  .culture-showcase .mq-node-btn { transform: none !important; }
}
.culture-showcase .mq-node-btn {
  position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px;
  cursor: pointer; background: none; border: 0; padding: 0; color: var(--mq-muted);
  font: 600 9.5px/1.2 var(--mq-mono);
}
.culture-showcase .mq-node-btn i {
  width: 14px; height: 14px; border-radius: 50%; background: var(--mq-stone);
  border: 2px solid var(--mq-gold); transition: background .22s ease, transform .22s ease;
}
.culture-showcase .mq-node-btn.is-active { color: #0f1a16; }
.culture-showcase .mq-node-btn.is-active i { background: var(--mq-gold); transform: scale(1.22); box-shadow: 0 0 12px rgba(198,157,82,.75); }

.culture-showcase .mq-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  margin-top: 42px; padding-top: 18px; border-top: 1px solid rgba(18,28,24,.16);
  font-size: 9.5px; color: var(--mq-muted);
}
.culture-showcase .mq-footer-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.culture-showcase .mq-btn {
  padding: 9px 15px; border-radius: 4px; border: 1px solid rgba(18,28,24,.32);
  background: rgba(255,255,255,.55); color: var(--mq-ink);
  font: 600 9.5px/1 var(--mq-mono); cursor: pointer; transition: all .2s ease;
}
.culture-showcase .mq-btn:hover { background: var(--mq-teal); color: #f3eee3; border-color: var(--mq-teal); }
.culture-showcase .mq-btn.primary { background: var(--mq-teal); color: #f3eee3; border-color: var(--mq-teal); }
.culture-showcase .mq-btn.primary:hover { background: var(--mq-gold); color: #0b1c1e; border-color: var(--mq-gold); }

.culture-showcase .mq-light {
  position: fixed; inset: 0; z-index: 120; display: grid; grid-template-rows: auto minmax(0,1fr) auto;
  justify-items: center; gap: 12px; padding: 22px;
  background: rgba(5,16,18,.94); backdrop-filter: blur(18px);
}
.culture-showcase .mq-light-head {
  width: min(100%, 1080px); display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.culture-showcase .mq-light-back {
  padding: 9px 18px; border-radius: 999px; border: 1px solid rgba(198,157,82,.55);
  background: rgba(11,54,60,.75); color: #f3eee3;
  font: 600 9.5px/1 var(--mq-mono); letter-spacing: .14em; text-transform: uppercase; cursor: pointer; transition: all .2s ease;
}
.culture-showcase .mq-light-back:hover { background: var(--mq-gold); color: #091d20; }
.culture-showcase .mq-light-inner {
  display: grid; place-items: center; width: 100%; min-height: 0;
}
.culture-showcase .mq-light-inner img {
  max-width: 90vw; max-height: 76vh; width: auto; height: auto; object-fit: contain;
  border: 2px solid rgba(198,157,82,.55); box-shadow: 0 28px 70px rgba(0,0,0,.8); border-radius: 4px;
}
.culture-showcase .mq-light-cap { font: 500 10px/1.4 var(--mq-mono); color: #e8dec8; letter-spacing: .16em; }

@media (max-width: 860px) {
  .culture-showcase .mq-split, .culture-showcase .mq-story-stage { grid-template-columns: 1fr; }
  .culture-showcase .mq-slats { height: 340px; }
  .culture-showcase .mq-story-card { transform: none !important; }
  .culture-showcase .mq-phone-col { flex-direction: column; }
}`;

const CU_POSTERS = [
  { match: "619fcacb5d", num: "01", title: "RAMADAN MUBARAK", subtitle: "Sacred Ramadan Invitation · Editorial Calligraphic Plate", spec: "70×100 CM // MATTE ARCHIVAL PRINT" },
  { match: "118057b0da", num: "02", title: "MILAD IMAM ALI", subtitle: "Father's Day & Milad Commemoration · Cobalt Geometric Frame", spec: "70×100 CM // METALLIC GOLD FOIL" },
  { match: "30070ad032", num: "03", title: "MUHARRAM", subtitle: "Tasua & Ashura Commemoration · Crimson Drape & Lattice", spec: "70×100 CM // MATTE SCREENPRINT" },
  { match: "eac78b9729", num: "04", title: "EID AL-GHADIR", subtitle: "Eid al-Ghadir Celebration · Emerald & Gold Thuluth", spec: "70×100 CM // ARCHIVAL EDITION" },
  { match: "86bb7daa71", num: "05", title: "SHAHADAT IMAM ALI", subtitle: "Imam Ali Commemoration · Obsidian & Vermilion Calligraphy", spec: "70×100 CM // FINE ART PRINT" }
];
const CU_STORIES = [
  { match: "3965fb5a3b", num: "01", label: "01 // INTRO", title: "Story 01 — Opening Thesis" },
  { match: "4ac851972f", num: "02", label: "02 // CONTEXT", title: "Story 02 — Regional Context" },
  { match: "c5fc129658", num: "03", label: "03 // HISTORY", title: "Story 03 — Historical Timeline" },
  { match: "af03577e88", num: "04", label: "04 // ALLIANCE", title: "Story 04 — Strategic Alliance" }
];
const CU_SWATCHES = ["#9B1C1C", "#0B3B42", "#C29A5B", "#111417", "#F4EFE6"];
let cuState = null;

function cuResolve(originals, specs) {
  return specs.map(sp => {
    const found = originals.find(a => a.src.includes(sp.match));
    return found ? { ...sp, src: found.src } : null;
  });
}

function cuClose() {
  const s = cuState;
  if (!s) return;
  s.controller.abort();
  r.style.overflowY = "";
  r.className = "";
  cuState = null;
  if (s.previous?.isConnected) requestAnimationFrame(() => s.previous.focus({ preventScroll: true }));
}

function openCultureArchive(originals) {
  const posters = cuResolve(originals, CU_POSTERS);
  const stories = cuResolve(originals, CU_STORIES);
  if ([...posters, ...stories].some(x => !x)) return false;
  if (cuState) cuClose();

  const s = cuState = {
    posters, stories, activePoster: 2, activeStory: 0, modal: null,
    previous: document.activeElement, controller: new AbortController()
  };

  const tickItem = "<span>MURAQQA</span><b>★</b><span>PERSO-ISLAMIC GRAPHIC ARCHIVE</span><b>★</b><span>CULTURAL POSTERS &amp; SOCIAL NARRATIVES</span><b>★</b><span>2024–2025</span><b>★</b>";

  r.onscroll = null;
  r.className = "culture-showcase";
  r.setAttribute("aria-label", "Muraqqa Visual Archive — Cultural Exhibition");
  r.innerHTML = `<style>${CULTURE_CSS}</style>
    <button type="button" class="mq-exit" data-x data-cu-exit>Close Exhibition ×</button>
    <section class="mq-hero" id="mq-top">
      <p class="mq-mono mq-eyebrow">01 // THE SACRED MURAQQA • COLLECTION 04</p>
      <h1 class="mq-title"><span>MURAQQA //</span><span>VISUAL ARCHIVE</span></h1>
      <div class="mq-meta-bar mq-mono">
        <div>CULTURAL &amp; CEREMONIAL GRAPHIC DESIGN PORTFOLIO // 09 WORKS //<br>PERSO-ISLAMIC GRAPHIC TRADITION // 2024–2025<br>35.6892° N, 51.3890° E</div>
        <button type="button" class="mq-scroll-cta mq-mono" data-mq-scroll>SCROLL TO UNFOLD ↓</button>
      </div>
      <div class="mq-accordion-wrap">
        <div class="mq-accordion">
          ${posters.map((p, i) => `
            <button type="button" class="mq-fold-leaf" data-mq-fold="${i}" title="${p.title}">
              <img src="${p.src}" alt="${p.title}" loading="eager" />
            </button>
          `).join("")}
        </div>
        <div class="mq-mono mq-fold-caption">FOLD 01–05 // ACCORDION SEQUENCE</div>
      </div>
    </section>

    <div class="mq-ticker" aria-hidden="true">
      <div class="mq-ticker-track">${Array(6).fill(tickItem).join("")}</div>
    </div>

    <section class="mq-ceremonial" id="mq-ceremonial">
      <p class="mq-mono mq-eyebrow">02 // INTERACTIVE SPLIT-APERTURE GALLERY</p>
      <h2 class="mq-sec-title">CEREMONIAL POSTERS</h2>
      <p class="mq-mono mq-sec-sub">DUAL-ZONE KINETIC EXHIBITION STAGE // RECESSED APERTURE &amp; VERTICAL ACCORDION SLATS</p>
      <div class="mq-split">
        <div>
          <div class="mq-aperture-box">
            <div class="mq-aperture-frame" data-mq-zoom-poster title="Click to inspect full poster">
              <img id="mq-active-poster-img" src="${posters[s.activePoster].src}" alt="${posters[s.activePoster].title}" />
            </div>
          </div>
          <div class="mq-swatch-strip">
            ${CU_SWATCHES.map(hex => `<span class="mq-swatch-pill"><i style="background:${hex}"></i>${hex}</span>`).join("")}
          </div>
          <div class="mq-mono mq-active-cap" id="mq-active-poster-cap">
            ACTIVE // ${posters[s.activePoster].num} — ${posters[s.activePoster].title}<br>${posters[s.activePoster].spec}
          </div>
        </div>

        <div class="mq-slats">
          ${posters.map((p, i) => `
            <button type="button" class="mq-slat ${i === s.activePoster ? "is-active" : ""}" data-mq-slat="${i}">
              <div class="mq-slat-head">${p.num} //<br>${p.title}${i === s.activePoster ? "<b>[ACTIVE]</b>" : ""}</div>
              <div class="mq-slat-img"><img src="${p.src}" alt="${p.title}" /></div>
            </button>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="mq-stories" id="mq-stories">
      <p class="mq-mono mq-eyebrow">03 // SOCIAL &amp; NARRATIVE ARCHIVE</p>
      <h2 class="mq-sec-title">SYRIA CAMPAIGN // DIAGONAL STORY TIMELINE</h2>
      <p class="mq-mono mq-sec-sub">FOUR-PART INSTAGRAM STORY SERIES ON A STEPPED TIMELINE</p>

      <div class="mq-story-stage">
        <div class="mq-phone-col">
          <div class="mq-mono mq-active-screen-label" id="mq-phone-label">ACTIVE SCREEN //<br>STORY 01</div>
          <div class="mq-phone" data-mq-zoom-story title="Click to enlarge story">
            <div class="mq-phone-screen">
              <div class="mq-phone-bars" id="mq-phone-bars">
                ${stories.map((_, i) => `<span class="${i === 0 ? "on" : ""}"></span>`).join("")}
              </div>
              <div class="mq-phone-top"><span>● INSTAGRAM</span><span>×</span></div>
              <img id="mq-phone-img" src="${stories[0].src}" alt="${stories[0].title}" />
              <div class="mq-phone-bottom"><span class="mq-phone-reply">Send message</span><span class="mq-phone-icons">♡ ✈</span></div>
            </div>
          </div>
        </div>

        <div class="mq-diagonal-wrap">
          <div class="mq-diagonal-cards">
            ${stories.map((st, i) => `
              <button type="button" class="mq-story-card ${i === 0 ? "is-active" : ""}" data-mq-story="${i}" title="${st.title}">
                <img src="${st.src}" alt="${st.title}" />
              </button>
            `).join("")}
          </div>
          <div class="mq-timeline-nodes">
            ${stories.map((st, i) => `
              <button type="button" class="mq-node-btn ${i === 0 ? "is-active" : ""}" data-mq-story="${i}">
                <i></i><span>${st.label}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <footer class="mq-footer mq-mono">
        <span>[ 09 CAMPAIGNS TOTAL ]</span>
        <span>[ SACRED POSTERS &amp; EDITORIAL ARCHIVE ]</span>
        <div class="mq-footer-actions">
          <button type="button" class="mq-btn" data-mq-top>[ RETURN TO TOP ↑ ]</button>
          <button type="button" class="mq-btn primary" data-camp-go="1">NEXT · GAMING EXHIBITION →</button>
        </div>
      </footer>
    </section>
  `;

  host.style.display = "flex";
  r.scrollTop = 0;

  const setPoster = (idx) => {
    s.activePoster = idx;
    const p = s.posters[idx];
    const imgEl = r.querySelector("#mq-active-poster-img");
    const capEl = r.querySelector("#mq-active-poster-cap");
    if (imgEl) { imgEl.src = p.src; imgEl.alt = p.title; }
    if (capEl) capEl.innerHTML = `ACTIVE // ${p.num} — ${p.title}<br>${p.spec}`;
    r.querySelectorAll(".mq-slat").forEach((el, i) => {
      const act = i === idx;
      el.classList.toggle("is-active", act);
      const hd = el.querySelector(".mq-slat-head");
      if (hd) hd.innerHTML = `${s.posters[i].num} //<br>${s.posters[i].title}${act ? "<b>[ACTIVE]</b>" : ""}`;
    });
  };

  const setStory = (idx) => {
    s.activeStory = idx;
    const st = s.stories[idx];
    const pImg = r.querySelector("#mq-phone-img");
    const pLbl = r.querySelector("#mq-phone-label");
    if (pImg) { pImg.src = st.src; pImg.alt = st.title; }
    if (pLbl) pLbl.innerHTML = `ACTIVE SCREEN //<br>STORY ${st.num}`;
    r.querySelectorAll("#mq-phone-bars span").forEach((bar, i) => bar.classList.toggle("on", i <= idx));
    r.querySelectorAll("[data-mq-story]").forEach(el => el.classList.toggle("is-active", Number(el.dataset.mqStory) === idx));
  };

  const openLightbox = (src, title) => {
    const lb = document.createElement("div");
    lb.className = "mq-light";
    lb.innerHTML = `<div class="mq-light-head"><button type="button" class="mq-light-back" data-mq-lb-close>← Back to Muraqqa</button><span class="mq-light-cap">${title}</span><button type="button" class="mq-light-back" data-mq-lb-close>×</button></div><div class="mq-light-inner"><img src="${src}" alt="${title}" /></div><div class="mq-light-cap">MURAQQA · ARCHIVAL PLATE PREVIEW</div>`;
    lb.addEventListener("click", (ev) => {
      const t = ev.target instanceof Element ? ev.target : null;
      if (t === lb || t?.closest("[data-mq-lb-close]") || t?.classList.contains("mq-light-inner")) {
        lb.remove(); s.modal = null; r.style.overflowY = "";
      }
    });
    r.style.overflowY = "hidden";
    r.appendChild(lb);
    s.modal = lb;
  };

  const on = (el, type, fn, opts = {}) => el.addEventListener(type, fn, { ...opts, signal: s.controller.signal });
  on(r, "click", (e) => {
    if (e.target.closest("[data-cu-exit]")) { cuClose(); host.style.display = "none"; r.innerHTML = ""; return; }
    if (e.target.closest("[data-mq-scroll]")) { r.querySelector("#mq-ceremonial")?.scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-mq-top]")) { r.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const fold = e.target.closest("[data-mq-fold]");
    if (fold) { setPoster(Number(fold.dataset.mqFold)); r.querySelector("#mq-ceremonial")?.scrollIntoView({ behavior: "smooth" }); return; }
    const slat = e.target.closest("[data-mq-slat]");
    if (slat) { setPoster(Number(slat.dataset.mqSlat)); return; }
    const stBtn = e.target.closest("[data-mq-story]");
    if (stBtn) { setStory(Number(stBtn.dataset.mqStory)); return; }
    if (e.target.closest("[data-mq-zoom-poster]")) { const p = s.posters[s.activePoster]; openLightbox(p.src, `${p.num} // ${p.title}`); return; }
    if (e.target.closest("[data-mq-zoom-story]")) { const st = s.stories[s.activeStory]; openLightbox(st.src, st.title); return; }
  });
  on(r, "pointerover", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const slat = e.target.closest?.("[data-mq-slat]");
    if (slat) setPoster(Number(slat.dataset.mqSlat));
  });
  on(window, "keydown", (e) => {
    if (e.key === "Escape" && s.modal) { e.preventDefault(); e.stopImmediatePropagation(); s.modal.remove(); s.modal = null; }
  }, true);

  return true;
}


const CAFE_CSS="/* All Caf\u00e9 styling is confined to this ArtShow view. */\n#as.cafe-showcase {\n  --cf-espresso: #18110d;\n  --cf-walnut: #221812;\n  --cf-oak: #2b1f18;\n  --cf-charcoal: #140f0c;\n  --cf-cream: #f3e9dc;\n  --cf-caramel: #c68b59;\n  --cf-gold: #d4a373;\n  --cf-taupe: #9c8a7a;\n  --cf-line: rgba(243,233,220,.12);\n  --cf-mono: \"Game Archive Mono\", \"JetBrains Mono\", \"Courier New\", monospace;\n  --cf-display: \"Cafe Archive Condensed\", \"Game Archive Display\", Impact, sans-serif;\n  color: var(--cf-cream);\n  background: var(--cf-espresso);\n  font: 16px/1.55 \"Game Archive Display\", Arial, sans-serif;\n  isolation: isolate;\n  overscroll-behavior: contain;\n  scroll-behavior: smooth;\n}\n.cafe-showcase *, .cafe-showcase *::before, .cafe-showcase *::after { box-sizing: border-box; }\n.cafe-showcase :focus-visible { outline: 2px solid var(--cf-gold); outline-offset: 4px; }\n.cafe-showcase button { -webkit-tap-highlight-color: transparent; }\n.cafe-showcase .cf-page { overflow: clip; min-height: 100%; }\n.cafe-showcase .cf-exit {\n  position: fixed; z-index: 9; top: max(16px,env(safe-area-inset-top)); right: max(18px,env(safe-area-inset-right));\n  width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid var(--cf-line);\n  border-radius: 50%; background: rgba(24,17,13,.82); color: var(--cf-cream); font: 23px/1 Arial,sans-serif;\n  transition: border-color .2s, background .2s;\n}\n.cafe-showcase .cf-exit:hover { border-color: var(--cf-caramel); background: var(--cf-oak); }\n.cafe-showcase .cf-section { position: relative; isolation: isolate; }\n.cafe-showcase .cf-grain {\n  position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .03;\n  background-image: url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.87' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E\");\n}\n.cafe-showcase .cf-mono {\n  font: 500 clamp(10px, .9vw, 13px)/1.55 var(--cf-mono);\n  text-transform: uppercase; letter-spacing: .055em;\n}\n.cafe-showcase .cf-eyebrow { color: var(--cf-gold); margin: 0 0 15px; }\n.cafe-showcase .cf-display {\n  margin: 0; font: 700 1em/.9 var(--cf-display); letter-spacing: -.018em; text-transform: uppercase;\n}\n.cafe-showcase .cf-display span { display: block; }\n.cafe-showcase .cf-subtitle { margin: 13px 0 0; color: var(--cf-taupe); }\n.cafe-showcase .cf-inner { width: min(1500px,100%); margin-inline: auto; padding-inline: clamp(20px,5.2vw,88px); }\n.cafe-showcase .cf-hero {\n  min-height: 100vh; min-height: 100svh; display: grid; grid-template-columns: minmax(0,.9fr) minmax(0,1.1fr);\n  background: radial-gradient(ellipse at 2% 10%,rgba(99,63,39,.13),transparent 58%),var(--cf-espresso);\n}\n.cafe-showcase .cf-hero-copy {\n  position: relative; z-index: 2; display: flex; flex-direction: column; justify-content: center; align-items: flex-start;\n  padding: clamp(62px,8vh,110px) clamp(24px,4vw,72px) clamp(45px,7vh,90px) clamp(24px,5.2vw,88px);\n}\n.cafe-showcase .cf-hero-title { font-size: clamp(48px,6.5vw,120px); }\n.cafe-showcase .cf-hero-title .cf-accent { color: var(--cf-caramel); margin-top: .09em; font-size: .86em; }\n.cafe-showcase .cf-hero-description { max-width: 49ch; margin: 24px 0 0; color: var(--cf-cream); }\n.cafe-showcase .cf-hero-meta { margin: 15px 0 0; color: var(--cf-taupe); }\n.cafe-showcase .cf-explore {\n  margin-top: 28px; display: inline-flex; align-items: center; gap: 8px; color: var(--cf-gold);\n  border-bottom: 1px solid rgba(212,163,115,.35); padding: 0 0 5px; transition: color .2s,border-color .2s;\n}\n.cafe-showcase .cf-explore:hover { color: var(--cf-cream); border-color: var(--cf-cream); }\n.cafe-showcase .cf-vignette {\n  position: relative; min-height: 570px; overflow: hidden; isolation: isolate; border-left: 1px solid var(--cf-line);\n  background:\n    radial-gradient(ellipse 40% 41% at 82% 12%,rgba(230,169,99,.24),transparent 76%),\n    radial-gradient(ellipse 75% 57% at 48% 36%,rgba(155,97,58,.20),transparent 80%),\n    repeating-linear-gradient(90deg,rgba(9,5,3,.40) 0 1px,rgba(255,216,170,.035) 2px 3px,transparent 4px 12.5%),\n    repeating-linear-gradient(90deg,#302016 0,#281a12 12.2%,#22170f 12.5%,#302016 12.7%);\n}\n.cafe-showcase .cf-vignette::before {\n  content: \"\"; position: absolute; inset: 0; z-index: -1; opacity: .42; pointer-events: none;\n  background: repeating-linear-gradient(91deg,transparent 0 9px,rgba(235,174,108,.025) 10px,transparent 11px 24px);\n}\n.cafe-showcase .cf-lamp {\n  position: absolute; z-index: 1; top: -2px; right: 10%; width: 36px; height: 124px; pointer-events: none;\n  display: flex; flex-direction: column; align-items: center;\n}\n.cafe-showcase .cf-lamp-wire { height: 42%; width: 2px; background: #20150d; box-shadow: 1px 0 #61452c; }\n.cafe-showcase .cf-lamp-cap {\n  width: 17px; height: 16px; border-radius: 4px 4px 2px 2px;\n  background: linear-gradient(90deg,#352217,#a67748 45%,#48301d);\n}\n.cafe-showcase .cf-lamp-bulb {\n  width: 25px; height: 48px; border-radius: 38% 38% 48% 48%; border: 1px solid #ab7544;\n  background: radial-gradient(ellipse at 50% 62%,#ffe1a3 0 7%,#d69249 25%,#83512b 57%,#48301d 82%);\n  box-shadow: 0 0 24px rgba(232,154,73,.45),0 0 70px rgba(211,136,67,.24);\n}\n.cafe-showcase .cf-shelf {\n  position: absolute; z-index: 0; left: -4%; right: -4%; bottom: 9%; height: 16%; pointer-events: none;\n  background:\n    repeating-linear-gradient(2deg,transparent 0 3px,rgba(22,10,4,.12) 4px 5px,transparent 6px 12px),\n    linear-gradient(175deg,#493022 0%,#69452e 37%,#3b281c 72%,#271a13 73%,#382417 91%,#1a110c 92%);\n  box-shadow: 0 22px 28px rgba(0,0,0,.4),inset 0 1px rgba(230,172,112,.25);\n}\n.cafe-showcase .cf-hero-piece { position: absolute; display: block; z-index: 2; transform-origin: center; }\n.cafe-showcase .cf-hero-piece--primary {\n  width: 77%; bottom: 24%; left: 6%; transform: rotate(-1deg);\n  filter: drop-shadow(0 18px 17px rgba(0,0,0,.58));\n}\n.cafe-showcase .cf-hero-piece--secondary {\n  width: 30%; bottom: 20%; right: 5%; z-index: 3; transform: rotate(2deg);\n  filter: drop-shadow(0 14px 15px rgba(0,0,0,.55));\n}\n.cafe-showcase .cf-hero-piece .cf-mount {\n  display: block;\n  transform: perspective(1000px) rotateX(var(--cf-rx,0deg)) rotateY(var(--cf-ry,0deg));\n  transition: transform .25s cubic-bezier(.2,.7,.2,1);\n}\n.cafe-showcase .cf-hero-piece:hover .cf-mount { transform: translateY(-3px) perspective(1000px) rotateX(var(--cf-rx,0deg)) rotateY(var(--cf-ry,0deg)); }\n.cafe-showcase .cf-wood-frame {\n  display: block; padding: clamp(6px,.8vw,13px); border: 1px solid #60422e;\n  background: repeating-linear-gradient(95deg,rgba(255,206,149,.035) 0 1px,transparent 2px 5px),\n    linear-gradient(140deg,#674731,#382317 25%,#503521 65%,#2a1b12);\n  box-shadow: inset 1px 1px rgba(245,196,143,.22),inset -2px -2px rgba(0,0,0,.6),0 12px 25px rgba(0,0,0,.40);\n}\n.cafe-showcase .cf-mat {\n  display: block; padding: clamp(4px,.55vw,9px); background: #d7c0a4;\n  box-shadow: inset 0 0 0 1px rgba(49,29,15,.3),inset 0 2px 5px rgba(40,24,15,.38);\n}\n.cafe-showcase .cf-art {\n  display: block; width: 100%; overflow: hidden; background: #2b1c13;\n}\n.cafe-showcase .cf-art img { display: block; width: 100%; height: 100%; object-fit: contain; }\n.cafe-showcase .cf-clipboard {\n  position: relative; display: block; padding: clamp(5px,.7vw,11px); border: 1px solid #654b34;\n  border-radius: 3px; background: linear-gradient(120deg,#73583d,#3d2d20 70%,#513a28);\n  box-shadow: inset 1px 1px rgba(255,219,164,.20),inset -2px -2px rgba(0,0,0,.4);\n}\n.cafe-showcase .cf-clip {\n  position: absolute; z-index: 2; top: -7px; left: 36%; width: 28%; height: 13px; border-radius: 4px 4px 2px 2px;\n  background: linear-gradient(180deg,#b28b5b,#5f482d 55%,#9a7549 80%,#432e1d);\n  box-shadow: 0 2px 3px rgba(0,0,0,.5);\n}\n.cafe-showcase .cf-ticker {\n  overflow: hidden; padding: 10px 0; color: var(--cf-cream); background: #51321e;\n  border-block: 1px solid rgba(198,139,89,.65);\n}\n.cafe-showcase .cf-ticker-track { display: flex; width: max-content; animation: cf-ticker 48s linear infinite; }\n.cafe-showcase .cf-ticker-group { display: flex; flex-shrink: 0; min-width: 100vw; justify-content: space-around; }\n.cafe-showcase .cf-ticker-item { flex-shrink: 0; white-space: nowrap; padding-inline: 18px; }\n@keyframes cf-ticker { to { transform: translateX(-50%); } }\n.cafe-showcase .cf-gallery {\n  padding-block: clamp(60px,8vw,125px); overflow: clip;\n  background:\n    linear-gradient(90deg,transparent calc(25% - 1px),var(--cf-line) 25%,transparent calc(25% + 1px),transparent calc(75% - 1px),var(--cf-line) 75%,transparent calc(75% + 1px)),\n    radial-gradient(ellipse at 78% 12%,rgba(198,139,89,.12),transparent 52%),\n    linear-gradient(160deg,#2c1d14,#21160f 60%,#2b1c13);\n  border-bottom: 1px solid rgba(198,139,89,.36);\n}\n.cafe-showcase .cf-gallery-head { margin-bottom: clamp(34px,4vw,68px); }\n.cafe-showcase .cf-gallery-head .cf-display, .cafe-showcase .cf-print-head .cf-display { font-size: clamp(48px,6vw,100px); }\n.cafe-showcase .cf-gallery-layout {\n  display: grid; grid-template-columns: minmax(200px,.75fr) minmax(0,1.6fr); gap: clamp(28px,5vw,92px); align-items: start;\n}\n.cafe-showcase .cf-social { min-width: 0; align-self: stretch; }\n.cafe-showcase .cf-social-inner { position: sticky; top: 24px; display: grid; justify-items: start; gap: 14px; }\n.cafe-showcase .cf-social-label { color: var(--cf-gold); margin: 0; }\n.cafe-showcase .cf-phone {\n  width: min(100%,320px); display: block; padding: 8px; border-radius: 35px; text-align: left;\n  border: 1px solid #716152;\n  background: linear-gradient(135deg,#66574a,#1e1916 22%,#0e0c0b 78%,#655343);\n  box-shadow: 0 20px 38px rgba(0,0,0,.48),0 0 40px rgba(198,139,89,.11),inset 1px 1px rgba(255,255,255,.22);\n  transition: transform .25s,box-shadow .25s;\n}\n.cafe-showcase .cf-phone:hover {\n  transform: translateY(-5px); box-shadow: 0 26px 42px rgba(0,0,0,.5),0 0 48px rgba(198,139,89,.16);\n}\n.cafe-showcase .cf-phone-screen {\n  display: block; overflow: hidden; border-radius: 27px; background: #11100f; color: #f5eee5;\n  border: 1px solid #090807;\n}\n.cafe-showcase .cf-phone-status {\n  display: flex; align-items: center; justify-content: space-between; padding: 10px 16px 3px;\n  font: 600 10px/1.2 Arial,sans-serif;\n}\n.cafe-showcase .cf-status-icons { display: flex; align-items: center; gap: 4px; }\n.cafe-showcase .cf-phone-brand {\n  display: flex; justify-content: space-between; align-items: center; padding: 7px 12px;\n  border-bottom: 1px solid rgba(255,255,255,.09); font: italic 600 clamp(16px,2vw,24px)/1 Georgia,serif;\n}\n.cafe-showcase .cf-icon { width: 19px; height: 19px; display: inline-block; fill: none; stroke: currentColor; stroke-width: 1.6; }\n.cafe-showcase .cf-phone-profile { display: flex; align-items: center; gap: 9px; padding: 10px 12px; }\n.cafe-showcase .cf-avatar {\n  display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; color: #f3e9dc;\n  background: #69482f; border: 1px solid #b88455; font: 700 17px/1 var(--cf-display);\n}\n.cafe-showcase .cf-profile-text { display: grid; font: 600 11px/1.25 Arial,sans-serif; }\n.cafe-showcase .cf-profile-text small { color: #bfb1a3; font: 400 9px/1.4 var(--cf-mono); }\n.cafe-showcase .cf-feed-grid {\n  display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 2px; padding: 0 2px;\n}\n.cafe-showcase .cf-feed-tile {\n  display: block; aspect-ratio: 1; background-image: var(--cf-feed-source);\n  background-size: 371.287129% 255.940594%; background-position: var(--cf-x) var(--cf-y); background-repeat: no-repeat;\n}\n.cafe-showcase .cf-phone-tabs {\n  display: flex; justify-content: space-around; align-items: center; padding: 10px 5px 8px;\n  border-top: 1px solid rgba(255,255,255,.09);\n}\n.cafe-showcase .cf-home-indicator { display: block; width: 32%; height: 3px; margin: 2px auto 7px; border-radius: 99px; background: #dfd8cf; }\n.cafe-showcase .cf-wall {\n  display: grid; grid-template-columns: minmax(0,1.08fr) minmax(0,.92fr); gap: clamp(24px,3vw,55px) clamp(18px,2.4vw,44px);\n  align-items: start;\n}\n.cafe-showcase .cf-wall-card { min-width: 0; margin: 0; }\n.cafe-showcase .cf-wall-card:nth-child(even) { margin-top: clamp(25px,5vw,75px); }\n.cafe-showcase .cf-wall-button { display: block; width: 100%; text-align: left; position: relative; }\n.cafe-showcase .cf-wall-button .cf-wood-frame {\n  transition: transform .25s,box-shadow .25s; transform: translateZ(0);\n}\n.cafe-showcase .cf-wall-button:hover .cf-wood-frame {\n  transform: translateY(-4px); box-shadow: inset 1px 1px rgba(245,196,143,.22),inset -2px -2px rgba(0,0,0,.6),0 18px 32px rgba(0,0,0,.48);\n}\n.cafe-showcase .cf-wall-card--rail .cf-wall-button { padding-top: 18px; }\n.cafe-showcase .cf-wall-card--rail .cf-wood-frame {\n  background: #3c2a1d; padding: 9px; border: 1px solid #725438;\n}\n.cafe-showcase .cf-rail {\n  position: absolute; z-index: 2; left: 5%; right: 5%; top: 11px; height: 9px; border-radius: 2px;\n  background: linear-gradient(#8a5c37,#4d2c19 50%,#6c4328 80%,#342112);\n  box-shadow: 0 3px 5px rgba(0,0,0,.5);\n}\n.cafe-showcase .cf-rail::before {\n  content: \"\"; position: absolute; left: 8%; right: 8%; top: -10px; height: 10px;\n  border: 1px solid #916d49; border-bottom: 0; border-radius: 50% 50% 0 0;\n}\n.cafe-showcase .cf-wall-card--oak .cf-wood-frame {\n  background: repeating-linear-gradient(92deg,rgba(255,221,171,.04) 0 1px,transparent 2px 5px),\n    linear-gradient(135deg,#765137,#4d3321 45%,#654329 70%,#382318);\n  border-color: #8c6543;\n}\n.cafe-showcase .cf-wall-card--board .cf-wood-frame {\n  background: linear-gradient(145deg,#3b3027,#181310 50%,#30241b); border-color: #594635;\n}\n.cafe-showcase .cf-wall-card--board .cf-mat { background: #29211b; }\n.cafe-showcase .cf-spec-tag {\n  position: absolute; z-index: 3; top: 14%; right: -10px; writing-mode: vertical-rl; padding: 8px 5px;\n  background: #d3b58d; color: #3c2718; border: 1px solid #977149; border-radius: 3px;\n  font: 600 8px/1 var(--cf-mono); box-shadow: 0 3px 6px rgba(0,0,0,.3);\n}\n.cafe-showcase .cf-caption { display: block; margin-top: 10px; color: var(--cf-gold); overflow-wrap: anywhere; }\n.cafe-showcase .cf-print {\n  padding-block: clamp(60px,8vw,125px) clamp(24px,4vw,62px);\n  background: radial-gradient(ellipse 60% 38% at 50% 20%,rgba(198,139,89,.10),transparent 75%),var(--cf-espresso);\n}\n.cafe-showcase .cf-print-head { margin-bottom: clamp(23px,3vw,45px); }\n.cafe-showcase .cf-print-stage {\n  position: relative; overflow: hidden; border: 1px solid #68472e; border-radius: 5px;\n  background:\n    radial-gradient(ellipse at 45% 0,rgba(210,151,91,.20),transparent 60%),\n    repeating-linear-gradient(2deg,transparent 0 3px,rgba(17,8,3,.11) 4px 5px,transparent 6px 13px),\n    repeating-linear-gradient(0deg,transparent 0 16%,rgba(12,5,2,.36) 16.1% 16.4%,rgba(206,147,86,.10) 16.5% 16.8%,transparent 17% 33%),\n    linear-gradient(155deg,#513621,#342217 60%,#24160e);\n  box-shadow: inset 0 0 60px rgba(0,0,0,.27);\n}\n.cafe-showcase .cf-brochure-view {\n  position: relative; width: 100%; min-height: clamp(290px,48vw,760px); display: grid; place-items: center;\n  padding: clamp(28px,5vw,85px) clamp(16px,5vw,90px); perspective: 1400px;\n}\n.cafe-showcase .cf-brochure-view::before {\n  content: \"\"; position: absolute; left: 16%; right: 16%; bottom: 10%; height: 10%;\n  border-radius: 50%; background: rgba(0,0,0,.5); filter: blur(15px); pointer-events: none;\n}\n.cafe-showcase .cf-brochure-object {\n  --cf-print-ratio: 325 / 236; --cf-bg-size: 461.538462% 240.677966%;\n  --cf-bg-y: 9.337349%; --cf-pos-1: 22.468085%; --cf-pos-2: 50.12766%; --cf-pos-3: 77.787234%;\n  width: min(74%,820px); aspect-ratio: var(--cf-print-ratio); display: grid; grid-template-columns: repeat(3,minmax(0,1fr));\n  transform-style: preserve-3d;\n  transform: rotateX(var(--cf-rx,3deg)) rotateY(var(--cf-ry,-5deg)) rotateZ(-1.1deg);\n  transition: transform .26s cubic-bezier(.2,.7,.2,1);\n  position: relative; z-index: 1;\n}\n.cafe-showcase .cf-print-stage[data-side=\"b\"] .cf-brochure-object {\n  --cf-print-ratio: 343 / 230; --cf-bg-size: 437.317784% 246.956522%;\n  --cf-bg-y: 88.461538%; --cf-pos-1: 20.743952%; --cf-pos-2: 50.388601%; --cf-pos-3: 80.03455%;\n}\n.cafe-showcase .cf-fold {\n  display: block; position: relative; background-image: var(--cf-brochure-source);\n  background-size: var(--cf-bg-size); background-repeat: no-repeat; backface-visibility: hidden;\n}\n.cafe-showcase .cf-fold:nth-child(1) {\n  background-position: var(--cf-pos-1) var(--cf-bg-y); transform-origin: right center; transform: rotateY(6deg);\n}\n.cafe-showcase .cf-fold:nth-child(2) { background-position: var(--cf-pos-2) var(--cf-bg-y); }\n.cafe-showcase .cf-fold:nth-child(3) {\n  background-position: var(--cf-pos-3) var(--cf-bg-y); transform-origin: left center; transform: rotateY(-6deg);\n}\n.cafe-showcase .cf-fold::after { content: \"\"; position: absolute; inset: 0; pointer-events: none; }\n.cafe-showcase .cf-fold:nth-child(1)::after { background: linear-gradient(90deg,transparent 88%,rgba(42,24,12,.13)); }\n.cafe-showcase .cf-fold:nth-child(2)::after {\n  background: linear-gradient(90deg,rgba(255,235,205,.10),transparent 9%,transparent 88%,rgba(47,25,12,.10));\n}\n.cafe-showcase .cf-fold:nth-child(3)::after { background: linear-gradient(90deg,rgba(255,233,201,.08),rgba(32,17,7,.07)); }\n.cafe-showcase .cf-print-tools {\n  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;\n  padding: 12px clamp(14px,2vw,30px); border-top: 1px solid var(--cf-line);\n  color: var(--cf-gold); background: rgba(24,17,13,.55);\n}\n.cafe-showcase .cf-side-switch { display: inline-flex; gap: 3px; }\n.cafe-showcase .cf-side-button {\n  border: 1px solid var(--cf-line); border-radius: 2px; padding: 5px 9px; color: var(--cf-taupe);\n}\n.cafe-showcase .cf-side-button[aria-pressed=\"true\"] { color: var(--cf-cream); border-color: var(--cf-caramel); background: rgba(198,139,89,.13); }\n.cafe-showcase .cf-outro-bar {\n  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;\n  padding-top: 18px; margin-top: 17px; border-top: 1px solid var(--cf-line); color: var(--cf-taupe);\n}\n.cafe-showcase .cf-top {\n  border: 1px solid rgba(198,139,89,.48); border-radius: 3px; padding: 8px 13px; color: var(--cf-gold);\n  background: rgba(198,139,89,.06); transition: color .2s,background .2s,border-color .2s;\n}\n.cafe-showcase .cf-top:hover { color: var(--cf-cream); background: rgba(198,139,89,.14); border-color: var(--cf-gold); }\n.cafe-showcase .cf-ready [data-cf-reveal] { transition: opacity .5s ease,transform .5s cubic-bezier(.2,.7,.2,1); }\n.cafe-showcase .cf-ready [data-cf-reveal]:not(.cf-visible) { opacity: 0; transform: translateY(19px); }\n.cafe-showcase .cf-lightbox {\n  position: fixed; z-index: 20; inset: 0; display: grid; grid-template-rows: auto minmax(0,1fr) auto;\n  gap: 12px; padding: max(16px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom));\n  background: rgba(16,10,7,.92); color: var(--cf-cream); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);\n  animation: cf-light-in .2s ease both;\n}\n@keyframes cf-light-in { from { opacity: 0; } to { opacity: 1; } }\n.cafe-showcase .cf-light-head, .cafe-showcase .cf-light-controls {\n  display: flex; align-items: center; justify-content: space-between; gap: 12px; width: min(100%,1200px); margin-inline: auto;\n}\n.cafe-showcase .cf-light-scroll { min-height: 0; overflow: auto; overscroll-behavior: contain; }\n.cafe-showcase .cf-light-canvas { display: grid; place-items: center; min-width: 100%; min-height: 100%; }\n.cafe-showcase .cf-light-crop { display: block; position: relative; overflow: hidden; box-shadow: 0 12px 40px rgba(0,0,0,.4); }\n.cafe-showcase .cf-light-crop.cf-cropped img { position: absolute; }\n.cafe-showcase .cf-light-canvas img {\n  display: block; max-width: none; max-height: none; object-fit: contain; cursor: zoom-in;\n}\n.cafe-showcase .cf-light-head-tools { display: flex; align-items: center; gap: 8px; }\n.cafe-showcase .cf-light-action[hidden] { display: none; }\n.cafe-showcase .cf-lightbox.cf-zoomed .cf-light-canvas img { cursor: zoom-out; }\n.cafe-showcase .cf-light-action {\n  min-width: 40px; min-height: 40px; display: grid; place-items: center; padding: 5px 10px;\n  border: 1px solid rgba(243,233,220,.25); border-radius: 4px; color: var(--cf-cream);\n  transition: border-color .2s,background .2s;\n}\n.cafe-showcase .cf-light-action:hover { border-color: var(--cf-gold); background: rgba(198,139,89,.12); }\n.cafe-showcase .cf-light-label { flex: 1; min-width: 0; text-align: center; overflow-wrap: anywhere; }\n.cafe-showcase .cf-light-nav { font: 21px/1 Arial,sans-serif; }\n@media (max-height: 760px) {\n  .cafe-showcase .cf-social-inner { position: static; }\n}\n@media (max-width: 850px) {\n  .cafe-showcase .cf-hero { grid-template-columns: 1fr; grid-template-rows: auto minmax(310px,1fr); }\n  .cafe-showcase .cf-hero-copy { padding: 65px clamp(20px,5vw,42px) 24px; }\n  .cafe-showcase .cf-hero-title { font-size: clamp(46px,10vw,84px); }\n  .cafe-showcase .cf-vignette { min-height: clamp(310px,65vw,550px); border-left: 0; border-top: 1px solid var(--cf-line); }\n  .cafe-showcase .cf-hero-piece--primary { width: 66%; bottom: 24%; left: 11%; }\n  .cafe-showcase .cf-hero-piece--secondary { width: 24%; right: 12%; bottom: 18%; }\n  .cafe-showcase .cf-gallery-layout { grid-template-columns: minmax(160px,.7fr) minmax(0,1.3fr); gap: 22px; }\n  .cafe-showcase .cf-wall { gap: 24px 14px; }\n  .cafe-showcase .cf-wall-card:nth-child(even) { margin-top: 24px; }\n  .cafe-showcase .cf-spec-tag { font-size: 7px; right: -5px; }\n}\n@media (max-width: 620px) {\n  .cafe-showcase .cf-hero-copy { padding-top: 62px; }\n  .cafe-showcase .cf-hero-title { font-size: clamp(43px,11vw,69px); }\n  .cafe-showcase .cf-hero-description { margin-top: 16px; }\n  .cafe-showcase .cf-hero-meta { margin-top: 8px; }\n  .cafe-showcase .cf-explore { margin-top: 15px; }\n  .cafe-showcase .cf-hero { grid-template-rows: auto minmax(245px,1fr); }\n  .cafe-showcase .cf-vignette { min-height: clamp(245px,66vw,410px); }\n  .cafe-showcase .cf-hero-piece--primary { width: 78%; left: 5%; }\n  .cafe-showcase .cf-hero-piece--secondary { width: 29%; right: 4%; }\n  .cafe-showcase .cf-lamp { height: 75px; transform: scale(.75); transform-origin: top center; }\n  .cafe-showcase .cf-gallery-layout { grid-template-columns: minmax(0,1fr); gap: 42px; }\n  .cafe-showcase .cf-social-inner { position: static; justify-items: center; }\n  .cafe-showcase .cf-phone { width: min(80%,300px); }\n  .cafe-showcase .cf-wall { grid-template-columns: minmax(0,1fr); gap: 28px; }\n  .cafe-showcase .cf-wall-card:nth-child(even) { margin-top: 0; }\n  .cafe-showcase .cf-wall-card { width: min(100%,440px); margin-inline: auto; }\n  .cafe-showcase .cf-brochure-object { width: 91%; }\n  .cafe-showcase .cf-brochure-view { min-height: 240px; padding: 24px 10px; }\n  .cafe-showcase .cf-light-controls { gap: 7px; }\n  .cafe-showcase .cf-light-action { min-width: 36px; min-height: 36px; padding: 4px 7px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  #as.cafe-showcase { scroll-behavior: auto; }\n  .cafe-showcase *, .cafe-showcase *::before, .cafe-showcase *::after {\n    animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n#as.cafe-showcase{--cf-espresso:#2d1d15;--cf-walnut:#3d2a1f;--cf-oak:#4a3424;--cf-charcoal:#23160f;--cf-cream:#f4ecdd;--cf-caramel:#b9825a;--cf-gold:#d9b48a;--cf-taupe:#a89785;--cf-line:rgba(244,236,221,.16);--cf-olive:#6e6a4b;--cf-olive-d:#4f4c35;}.cafe-showcase .cf-display{font-weight:800;letter-spacing:.005em;}.cafe-showcase .cf-accent{color:#d9b48a !important;}.cafe-showcase .cf-ticker{background:#6e6a4b;color:#f4ecdd;}.cafe-showcase .cf-eyebrow,.cafe-showcase .cf-mono{color:#d9b48a;}.cafe-showcase .cf-exit{background:#6e6a4b;border-color:#d9b48a;}";
// Café plates are resolved from the existing collection. No artwork is copied or renamed.
const CF_PLATES = [
  ["assets/358e866787.webp", "KAAF ICED COFFEE"],
  ["assets/19ad57245b.webp", "COOKIE COFFEE"],
  ["assets/b0c8004f2f.webp", "SIX-POST SOCIAL GRID"],
  ["assets/b56994c477.webp", "MILK ICE"],
  ["assets/1115abbf13.webp", "KAAF COFFEE SHOP"],
  ["assets/f20e0d7bff.webp", "KAAF POSTER COLLECTION"],
  ["assets/b9ea6b80e4.webp", "COOKIE COFFEE CAMPAIGN"],
  ["assets/ce719ca359.webp", "KOKI TRI-FOLD BROCHURE"]
];
let cfState = null;
const cfEscape = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cfNum = n => String(n+1).padStart(2,"0");
const cfReduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
const cfIcon = name => {
  const paths={
    camera:'<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',
    send:'<path d="M21 3 3 11l7 3 3 7 8-18ZM10 14 21 3"/>',
    home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3Z"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    plus:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7v10M7 12h10"/>',
    heart:'<path d="M20 9c0 5-8 11-8 11S4 14 4 9a4.5 4.5 0 0 1 8-2.7A4.5 4.5 0 0 1 20 9Z"/>',
    profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
    signal:'<path d="M3 19v-3m5 3v-6m5 6V9m5 10V5"/>',
    wifi:'<path d="M3 9a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 3a4 4 0 0 1 6 0"/><circle cx="12" cy="18" r=".8"/>',
    battery:'<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4M5 10v4h12v-4Z"/>'
  };
  return '<svg class="cf-icon" viewBox="0 0 24 24" aria-hidden="true">'+(paths[name]||"")+'</svg>';
};
function cfArt(a,eager=false) {
  return '<span class="cf-art" style="aspect-ratio:'+Number(a.width)+' / '+Number(a.height)+'">'+
    '<img src="'+cfEscape(a.src)+'" width="'+Number(a.width)+'" height="'+Number(a.height)+'" alt="" decoding="async" draggable="false" loading="'+(eager?'eager':'lazy')+'"></span>';
}
function cfHeroPlate(a,i,kind) {
  const mount=kind==="primary" ?
    '<span class="cf-wood-frame"><span class="cf-mat">'+cfArt(a,true)+'</span></span>' :
    '<span class="cf-clipboard"><i class="cf-clip" aria-hidden="true"></i>'+cfArt(a,true)+'</span>';
  return '<button type="button" class="cf-hero-piece cf-hero-piece--'+kind+' cf-tiltable" data-cf-open="'+i+
    '" aria-label="Inspect '+cfEscape(a.title)+'"><span class="cf-mount">'+mount+'</span></button>';
}
function cfPhone(a) {
  // The six square regions come from the single 750 × 517 grid artwork.
  // Reflowing the crops into the phone preserves the artwork; the lightbox shows the complete source.
  const xs=["9.3066%","50%","90.5109%"], ys=["11.4286%","85.3968%"];
  const tiles=ys.flatMap(y=>xs.map(x=>'<span class="cf-feed-tile" style="--cf-x:'+x+';--cf-y:'+y+'"></span>')).join("");
  return '<div class="cf-social-inner"><p class="cf-mono cf-social-label">[ SOCIAL CAMPAIGN // 6-POST INSTAGRAM GRID ]</p>'+
    '<button type="button" class="cf-phone" data-cf-open="2" aria-label="Inspect the six-post Instagram grid">'+
    '<span class="cf-phone-screen" aria-hidden="true">'+
    '<span class="cf-phone-status"><span>9:41</span><span class="cf-status-icons">'+cfIcon("signal")+cfIcon("wifi")+cfIcon("battery")+'</span></span>'+
    '<span class="cf-phone-brand">'+cfIcon("camera")+'<span>Instagram</span>'+cfIcon("send")+'</span>'+
    '<span class="cf-phone-profile"><span class="cf-avatar">K</span><span class="cf-profile-text">KOKI COFFEE<small>6 POSTS</small></span></span>'+
    '<span class="cf-feed-grid">'+tiles+'</span>'+
    '<span class="cf-phone-tabs">'+["home","search","plus","heart","profile"].map(cfIcon).join("")+'</span>'+
    '<i class="cf-home-indicator"></i></span></button></div>';
}
function cfWallCard(a,i,kind) {
  const tag=kind==="oak"?'<span class="cf-spec-tag" aria-hidden="true">PLATE '+cfNum(i)+' / '+a.width+' × '+a.height+'</span>':"";
  const rail=kind==="rail"?'<i class="cf-rail" aria-hidden="true"></i>':"";
  return '<figure class="cf-wall-card cf-wall-card--'+kind+'" data-cf-reveal>'+
    '<button type="button" class="cf-wall-button" data-cf-open="'+a.index+'" aria-label="Inspect '+cfEscape(a.title)+'">'+
    rail+'<span class="cf-wood-frame"><span class="cf-mat">'+cfArt(a)+'</span></span>'+tag+'</button>'+
    '<figcaption class="cf-caption cf-mono">'+cfNum(i)+' // '+cfEscape(a.title)+'</figcaption></figure>';
}
function cfMarkup(p) {
  const ticker="★ THE ROASTERY ATELIER • COFFEE SHOP GRAPHIC DESIGN PORTFOLIO • SOCIAL CAMPAIGNS • PRINT & BRANDING ★";
  const group='<span class="cf-ticker-group">'+Array.from({length:6},()=>
    '<span class="cf-ticker-item">'+ticker.replace("&","&amp;")+'</span>').join("")+'</span>';
  const wall=[1,3,4,5,0,6].map((n,i)=>cfWallCard(p[n],i,i===0?"rail":i===1?"oak":i===2?"board":"espresso")).join("");
  return '<style>'+CAFE_CSS+'</style><div class="cf-page">'+
    '<button type="button" class="cf-exit" data-x data-cf-exit aria-label="Close Cafe showcase" title="Return to portfolio">×</button>'+
    '<section class="cf-section cf-hero" aria-labelledby="cf-hero-title"><i class="cf-grain" aria-hidden="true"></i>'+
    '<div class="cf-hero-copy"><p class="cf-mono cf-eyebrow">01 // THE ROASTERY ATELIER • ARCHIVE</p>'+
    '<h1 class="cf-display cf-hero-title" id="cf-hero-title"><span>CAFE &amp; COFFEE</span>'+
    '<span class="cf-accent">VISUAL CULTURE<br>ARCHIVE</span></h1>'+
    '<p class="cf-mono cf-hero-description">A CURATED PORTFOLIO OF COFFEE SHOP CAMPAIGNS // POSTERS, PRINT SYSTEMS, AND SOCIAL MEDIA ARCHIVES</p>'+
    '<p class="cf-mono cf-hero-meta">MATTE KRAFT &amp; DIGITAL SERIES</p>'+
    '<button type="button" class="cf-explore cf-mono" data-cf-explore>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></button></div>'+
    '<div class="cf-vignette"><span class="cf-lamp" aria-hidden="true"><i class="cf-lamp-wire"></i><i class="cf-lamp-cap"></i><i class="cf-lamp-bulb"></i></span>'+
    '<i class="cf-shelf" aria-hidden="true"></i>'+cfHeroPlate(p[0],0,"primary")+cfHeroPlate(p[1],1,"secondary")+'</div></section>'+
    '<div class="cf-ticker" aria-label="'+cfEscape(ticker)+'"><div class="cf-ticker-track cf-mono" aria-hidden="true">'+group+group+'</div></div>'+
    '<section class="cf-section cf-gallery" aria-labelledby="cf-gallery-title"><i class="cf-grain" aria-hidden="true"></i><div class="cf-inner">'+
    '<div class="cf-gallery-head"><p class="cf-mono cf-eyebrow">[ 02 // CAMPAIGN EXHIBITION ]</p>'+
    '<h2 class="cf-display" id="cf-gallery-title">THE ROASTERY COLLECTION</h2>'+
    '<p class="cf-mono cf-subtitle">A SPATIAL SHOWCASE OF CAFE POSTERS &amp; THE 6-POST INSTAGRAM SOCIAL CAMPAIGN</p></div>'+
    '<div class="cf-gallery-layout"><div class="cf-social" data-cf-reveal>'+cfPhone(p[2])+'</div>'+
    '<div class="cf-wall">'+wall+'</div></div></div></section>'+
    '<section class="cf-section cf-print" aria-labelledby="cf-print-title"><i class="cf-grain" aria-hidden="true"></i><div class="cf-inner">'+
    '<div class="cf-print-head"><p class="cf-mono cf-eyebrow">[ 03 // PRINT &amp; IDENTITY ]</p>'+
    '<h2 class="cf-display" id="cf-print-title">TRI-FOLD MENU BROCHURE</h2>'+
    '<p class="cf-mono cf-subtitle">ENLARGED THREE-PANEL DOUBLE-SIDED UNCOATED KRAFT PAPER BRAND SPECIMEN</p></div>'+
    '<div class="cf-print-stage" data-side="a">'+
    '<button type="button" class="cf-brochure-view cf-tiltable" data-cf-open="7" aria-label="Inspect the tri-fold brochure">'+
    '<span class="cf-brochure-object" aria-hidden="true"><i class="cf-fold"></i><i class="cf-fold"></i><i class="cf-fold"></i></span></button>'+
    '<div class="cf-print-tools"><span class="cf-mono" data-cf-side-label>SIDE A // OUTER PANELS</span>'+
    '<div class="cf-side-switch" role="group" aria-label="Brochure side">'+
    '<button type="button" class="cf-side-button cf-mono" data-cf-side="a" aria-pressed="true">SIDE A</button>'+
    '<button type="button" class="cf-side-button cf-mono" data-cf-side="b" aria-pressed="false">SIDE B</button></div>'+
    '<span class="cf-mono" aria-hidden="true">CLICK TO INSPECT ↗</span></div></div>'+
    '<div class="cf-outro-bar"><span class="cf-mono">TRI-FOLD BROCHURE // MATTE UNCOATED PRINT SPECIMEN</span>'+
    '<button type="button" class="cf-top cf-mono" data-cf-top>[ RETURN TO TOP ↑ ]</button></div></div></section></div>';
}
const CF3_CSS = `
.cf3{--cf3-warm:.45;position:relative;min-height:100%;font-family:'Cormorant Garamond','Playfair Display',Georgia,serif;color:#F3ECE0;background:#140d09;}
.cf3 *{box-sizing:border-box;}
.cf3 .cf3-mono{font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;}
.cf3 section{position:relative;padding:clamp(42px,5.2vw,68px) clamp(24px,5vw,60px);background:var(--bg);color:var(--ink);}
.cf3 .cf3-dark{--bg:#140d09;--ink:#F3ECE0;--mute:rgba(233,210,184,.58);--line:rgba(233,210,184,.14);}
.cf3 .cf3-oat{--bg:#F2ECE2;--ink:#1A110B;--mute:#7A6655;--line:rgba(38,24,14,.14);}
.cf3 .cf3-stone{--bg:#E6DDD0;--ink:#1A110B;--mute:#7A6655;--line:rgba(38,24,14,.14);}

/* REFINED ARCHITECTURAL SECTION HEADER (MATCHES LUXURY REFERENCE) */
.cf3 .cf3-head{margin-bottom:clamp(24px,3.2vw,38px);display:flex;flex-direction:column;gap:4px;}
.cf3 .cf3-head-title{margin:0;font:600 10.5px/1.3 'IBM Plex Mono',monospace;letter-spacing:.18em;text-transform:uppercase;color:var(--ink);}
.cf3 .cf3-head-sub{margin:0;font:500 9px/1.4 'IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--mute);}

/* HERO SECTION */
.cf3 .cf3-hero{padding:0;overflow:hidden;background:radial-gradient(52% 52% at 50% 44%,rgba(204,138,76,.22),transparent 72%),#140d09;}
.cf3 .cf3-hero-stage{position:relative;height:min(58vh,470px);width:100%;display:grid;place-items:center;}
.cf3 .cf3-hero-title{position:relative;z-index:2;margin:0;white-space:nowrap;text-align:center;font:600 clamp(54px,10.2vw,156px)/1 'Cormorant Garamond','Playfair Display',Georgia,serif;color:#F1E9DC;letter-spacing:.01em;text-shadow:0 18px 42px rgba(0,0,0,.48);}
.cf3 .cf3-glass{position:absolute;left:50%;top:53%;transform:translate(-50%,-50%);width:min(24vw,290px);height:auto;z-index:1;filter:drop-shadow(0 28px 42px rgba(0,0,0,.64));-webkit-mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.35) 12%,#000 30%,#000 100%);mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.35) 12%,#000 30%,#000 100%);animation:cfGlassFloat 6.5s ease-in-out infinite;}
@keyframes cfGlassFloat{0%,100%{transform:translate(-50%,-50%)}50%{transform:translate(-50%,-52.5%)}}
.cf3 .cf3-hero-meta{display:flex;justify-content:space-between;align-items:flex-end;padding:0 clamp(24px,5vw,60px) 20px;color:rgba(233,210,184,.58);}
.cf3 .cf3-scroll{width:68px;height:68px;border-radius:50%;border:1px solid rgba(233,210,184,.34);background:rgba(255,248,236,.02);color:#F3ECE0;cursor:pointer;font-size:8px;line-height:1.35;transition:all .24s ease;}
.cf3 .cf3-scroll:hover{background:#E9D2B8;color:#140d09;border-color:#E9D2B8;transform:translateY(-2px);}

/* SLEEK EDITORIAL FLAGSHIP BANNER BANDS (EXACT REFERENCE — NO CHOPPED TEXT!) */
.cf3 .cf3-strips{display:flex;flex-direction:column;border-top:1px solid rgba(233,210,184,.14);background:#0f0906;}
.cf3 .cf3-strip{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:78px;border:0;border-bottom:1px solid rgba(233,210,184,.14);padding:0 clamp(24px,5vw,60px);background:#120b07;cursor:pointer;color:#F3ECE0;overflow:hidden;transition:background .28s ease;}
.cf3 .cf3-strip-bg{position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);object-fit:cover;object-position:center;opacity:.26;filter:blur(4px) brightness(.55) saturate(.9);transition:opacity .35s ease,transform .6s ease;}
.cf3 .cf3-strip::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,9,6,.82) 0%,rgba(15,9,6,.42) 50%,rgba(15,9,6,.82) 100%);pointer-events:none;z-index:1;}
.cf3 .cf3-strip:hover .cf3-strip-bg{opacity:.42;transform:scale(1.03);}
.cf3 .cf3-strip-label{position:relative;z-index:2;font:400 clamp(17px,2.1vw,28px)/1 'Cormorant Garamond','Playfair Display',Georgia,serif;letter-spacing:.07em;color:#F3ECE0;text-transform:uppercase;text-align:center;text-shadow:0 2px 14px rgba(0,0,0,.55);transition:letter-spacing .3s ease,color .25s ease;}
.cf3 .cf3-strip:hover .cf3-strip-label{letter-spacing:.095em;color:#ffffff;}
.cf3 .cf3-strip-foot{position:absolute;left:clamp(24px,5vw,60px);bottom:8px;z-index:2;font-size:8px;color:rgba(233,210,184,.58);}
.cf3 .cf3-strip-cta{position:absolute;right:clamp(24px,5vw,60px);z-index:2;padding:5px 11px;border-radius:999px;border:1px solid rgba(233,210,184,.28);background:rgba(20,13,9,.68);color:rgba(243,236,224,.82);font-size:8.5px;transition:all .22s ease;}
.cf3 .cf3-strip:hover .cf3-strip-cta{background:#E9D2B8;color:#140d09;border-color:#E9D2B8;}

/* SECTION 01: KINETIC SOCIAL SUITE */
.cf3 .cf3-social-sec{border-top:1px solid rgba(38,24,14,.10);}
.cf3 .cf3-social-grid{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,.88fr) minmax(0,1.12fr);gap:clamp(20px,3vw,42px);align-items:center;}
.cf3 .cf3-series-wrap{display:flex;flex-direction:column;gap:8px;}
.cf3 .cf3-series{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}
.cf3 .cf3-cell{margin:0;border:1px solid var(--line);border-radius:5px;aspect-ratio:1/1;overflow:hidden;background:#fff;cursor:zoom-in;box-shadow:0 10px 20px -14px rgba(24,14,8,.34);}
.cf3 .cf3-cell img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .45s ease;}
.cf3 .cf3-cell:hover img{transform:scale(1.06);}
.cf3 .cf3-series-cap{font-size:8.5px;color:var(--mute);}

.cf3 .cf3-diptych{position:relative;display:flex;flex-direction:column;padding:6px 0;}
.cf3 .cf3-diptych figure{position:relative;margin:0;width:72%;border-radius:10px;overflow:hidden;box-shadow:0 22px 36px -18px rgba(18,10,4,.54);cursor:zoom-in;background:#1a110b;transition:transform .4s cubic-bezier(.22,1,.36,1);}
.cf3 .cf3-diptych figure:hover{transform:translateY(-4px) scale(1.02);z-index:4;}
.cf3 .cf3-diptych figure:nth-child(2){align-self:flex-end;margin-top:-18%;width:70%;z-index:2;}
.cf3 .cf3-diptych img{display:block;width:100%;height:auto;}
.cf3 .cf3-dip-cap{position:absolute;left:10px;bottom:10px;padding:4px 8px;border-radius:4px;background:rgba(16,10,6,.76);color:#f3ebe0;font:600 8px/1.3 'IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;backdrop-filter:blur(4px);}

.cf3 .cf3-stories-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;}
.cf3 .cf3-stories{position:relative;width:100%;height:clamp(310px,34vw,410px);display:flex;align-items:center;justify-content:center;}
.cf3 .cf3-story{position:absolute;width:35%;aspect-ratio:9/16;margin:0;overflow:hidden;background:#0e0906;cursor:pointer;transition:transform .52s cubic-bezier(.22,1,.36,1),opacity .45s ease,filter .45s ease;border-radius:12px;box-shadow:0 22px 36px -16px rgba(14,8,4,.54);}
.cf3 .cf3-story img{display:block;width:100%;height:100%;object-fit:cover;}
.cf3 .cf3-story[data-pos='0']{transform:translateX(0) scale(1.06);z-index:3;width:39%;outline:9px solid #120d0a;border-radius:26px;box-shadow:0 28px 48px -14px rgba(10,6,3,.66);}
.cf3 .cf3-story[data-pos='1']{transform:translateX(76%) scale(.84);z-index:2;opacity:.92;filter:brightness(.94);}
.cf3 .cf3-story[data-pos='2']{transform:translateX(-76%) scale(.84);z-index:2;opacity:.92;filter:brightness(.94);}
.cf3 .cf3-story[data-pos='0']::before{content:'';position:absolute;top:7px;left:50%;transform:translateX(-50%);width:28%;height:10px;border-radius:99px;background:#070504;z-index:3;}
.cf3 .cf3-bars{position:absolute;top:21px;left:12px;right:12px;display:none;gap:4px;z-index:3;}
.cf3 .cf3-story[data-pos='0'] .cf3-bars{display:flex;}
.cf3 .cf3-bars b{flex:1;height:2.5px;background:rgba(255,255,255,.35);border-radius:3px;}
.cf3 .cf3-bars b:first-child{background:#fff;}
.cf3 .cf3-stories-cap{font-size:8.5px;color:var(--mute);text-align:center;}

/* SECTION 02: ARCHITECTURAL POSTER GALLERY */
.cf3 .cf3-wall{background-color:#e5dcd0;background-image:linear-gradient(rgba(54,38,24,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(54,38,24,.08) 1px,transparent 1px);background-size:150px 150px;}
.cf3 .cf3-wall::before{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(122deg,rgba(255,243,218,calc(.14 + var(--cf3-warm) * .12)) 0 54px,transparent 54px 146px);}
.cf3 .cf3-wall > *{position:relative;z-index:1;}
.cf3 .cf3-walls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,2.2vw,28px);align-items:end;max-width:1060px;margin:8px auto 6px;}
.cf3 .cf3-frame{margin:0;text-align:center;display:flex;flex-direction:column;align-items:center;}
.cf3 .cf3-mat{width:100%;background:#1c1714;padding:10px;border-radius:2px;box-shadow:0 24px 38px -18px rgba(24,15,8,.56),inset 0 0 0 1px rgba(255,255,255,.08);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s ease;}
.cf3 .cf3-mat:hover{transform:translateY(-6px);box-shadow:0 32px 48px -16px rgba(24,15,8,.68);}
.cf3 .cf3-mat-inner{background:#f5efe4;padding:8px;}
.cf3 .cf3-mat img{display:block;width:100%;aspect-ratio:2/3;object-fit:cover;cursor:zoom-in;}
.cf3 .cf3-wall[data-view=raw] .cf3-mat{background:none;padding:0;box-shadow:none;}
.cf3 .cf3-wall[data-view=raw] .cf3-mat-inner{background:none;padding:0;}
.cf3 .cf3-wall[data-view=raw] .cf3-plaque{display:none;}
.cf3 .cf3-plaque{display:inline-block;margin-top:11px;background:linear-gradient(180deg,#cfa96d,#9d7c47);color:#1a120a;padding:4px 12px;border-radius:2px;font:600 8.5px/1 'IBM Plex Mono',monospace;letter-spacing:.15em;box-shadow:0 3px 8px rgba(20,12,4,.22);}
.cf3 .cf3-controls{display:flex;flex-direction:column;align-items:center;gap:12px;}
.cf3 .cf3-kelvin{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;color:#4a392b;font-size:9px;}
.cf3 .cf3-kelvin input{width:min(260px,62vw);accent-color:#9e7346;}
.cf3 .cf3-kelvin output{min-width:96px;text-align:center;font-weight:600;}
.cf3 .cf3-views{display:flex;gap:8px;}
.cf3 .cf3-views button{background:rgba(255,252,246,.45);border:1px solid rgba(38,24,14,.24);color:var(--ink);padding:6px 13px;border-radius:3px;cursor:pointer;font-size:9px;transition:all .2s ease;}
.cf3 .cf3-views button[aria-pressed=true]{background:var(--ink);color:#f4efe6;border-color:var(--ink);}

/* SECTION 03: COMPACT TILTING SCULPTURAL BROCHURE PHOTO MOCKUP ON DARK BASALT CUBE (EXACT REFERENCE!) */
.cf3 .cf3-brochure{background:radial-gradient(48% 46% at 50% 42%,rgba(196,144,88,.14),transparent 68%),#160f0b;color:#F3ECE0;overflow:hidden;padding-bottom:clamp(26px,3.6vw,40px);}
.cf3 .cf3-watermark{position:absolute;left:0;right:0;top:45%;transform:translateY(-50%);text-align:center;font:600 clamp(72px,14.2vw,216px)/1 'Cormorant Garamond','Playfair Display',Georgia,serif;color:transparent;-webkit-text-stroke:1px rgba(243,236,224,.10);pointer-events:none;letter-spacing:.05em;white-space:nowrap;}
.cf3 .cf3-brochure-stage{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;margin:4px auto 0;padding-top:12px;}

.cf3 .cf3-mockup-stage{position:relative;z-index:4;display:grid;place-items:center;width:min(380px,78vw);height:clamp(245px,28vw,325px);padding:8px;margin-bottom:16px;cursor:zoom-in;}
.cf3 .cf3-mockup-img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;filter:drop-shadow(0 18px 22px rgba(0,0,0,.68));transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .28s ease;animation:cfBrochureFloat 6.2s ease-in-out infinite;}
.cf3 .cf3-mockup-stage:hover .cf3-mockup-img{transform:translateY(-8px) scale(1.04) rotate(1.2deg);}
@keyframes cfBrochureFloat{0%,100%{transform:translateY(0px)}50%{transform:translateY(-6px)}}

/* CLEAN DARK TEXTURED 3D BASALT STONE PEDESTAL — BROCHURE FLOATS ABOVE IT WITHOUT SINKING */
.cf3 .cf3-plinth-wrap{position:relative;z-index:2;width:min(490px,84vw);margin-top:6px;display:flex;flex-direction:column;align-items:center;}
.cf3 .cf3-plinth-top{position:relative;width:100%;height:58px;background:radial-gradient(ellipse at 50% 42%,rgba(4,2,1,.78) 0%,rgba(4,2,1,.34) 36%,transparent 64%),linear-gradient(155deg,#332d29 0%,#231e1b 52%,#161210 100%);clip-path:polygon(13% 0%,87% 0%,100% 100%,0% 100%);border-top:1px solid rgba(243,236,224,.14);}
.cf3 .cf3-plinth-top::after{content:'';position:absolute;inset:0;opacity:.22;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.7'/%3E%3C/svg%3E");}
.cf3 .cf3-plinth-face{position:relative;width:100%;height:74px;background:linear-gradient(108deg,#1c1816 0%,#14110f 52%,#0c0908 100%);box-shadow:inset 0 1px 0 rgba(243,236,224,.10),0 28px 54px rgba(0,0,0,.92);}
.cf3 .cf3-plinth-face::before{content:'';position:absolute;inset:0;opacity:.18;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.7'/%3E%3C/svg%3E");}
.cf3 .cf3-pills{position:relative;z-index:4;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;}
.cf3 .cf3-pill{background:rgba(16,12,9,.56);border:1px solid rgba(233,210,184,.24);color:rgba(243,236,224,.82);padding:8px 14px;border-radius:3px;cursor:pointer;font-size:8.8px;transition:all .2s ease;backdrop-filter:blur(4px);}
.cf3 .cf3-pill:hover{border-color:rgba(233,210,184,.64);color:#fff;background:rgba(233,210,184,.12);}
.cf3 .cf3-pill[aria-pressed=true]{background:#E9D2B8;color:#140d09;border-color:#E9D2B8;font-weight:700;}

/* FOOTER BAR */
.cf3 .cf3-footer{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:34px;padding-top:16px;border-top:1px solid rgba(233,210,184,.12);color:rgba(233,210,184,.48);font-size:8.5px;}
.cf3 .cf3-next-btn{padding:8px 15px;border-radius:999px;border:1px solid rgba(233,210,184,.36);background:rgba(233,210,184,.08);color:#F3ECE0;cursor:pointer;font:600 9px/1 'IBM Plex Mono',monospace;letter-spacing:.14em;text-transform:uppercase;transition:all .2s ease;}
.cf3 .cf3-next-btn:hover{background:#E9D2B8;color:#140d09;}

/* LIGHTBOX */
.cf3 .cf3-lb{position:fixed;inset:0;z-index:120;display:grid;grid-template-rows:auto minmax(0,1fr);justify-items:center;gap:14px;background:rgba(10,6,3,.94);backdrop-filter:blur(18px);padding:22px;overflow:auto;}
.cf3 .cf3-lb[hidden]{display:none;}
.cf3 .cf3-lb-head{width:min(100%,1120px);display:flex;align-items:center;justify-content:space-between;gap:12px;}
.cf3 .cf3-lb-back{padding:9px 18px;border-radius:999px;border:1px solid rgba(233,210,184,.38);background:rgba(255,248,236,.08);color:#F3ECE0;font:600 9.5px/1 'IBM Plex Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:all .2s ease;}
.cf3 .cf3-lb-back:hover{background:#E9D2B8;color:#140d09;border-color:#E9D2B8;}
.cf3 .cf3-lb-body{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;width:100%;min-height:0;}
.cf3 .cf3-lb img{max-width:min(90vw,780px);max-height:78vh;object-fit:contain;border:1px solid rgba(233,210,184,.28);box-shadow:0 30px 60px rgba(0,0,0,.78);border-radius:6px;}
.cf3 .cf3-lb.is-pair img{max-width:min(44vw,620px);max-height:76vh;}

@media (max-width:920px){
 .cf3 .cf3-social-grid{grid-template-columns:1fr;gap:32px;}
 .cf3 .cf3-walls{grid-template-columns:repeat(2,minmax(0,1fr));}
 .cf3 .cf3-plinth-face{height:auto;padding:14px 10px;}
 .cf3 .cf3-glass{width:44vw;}
 .cf3 .cf3-strip-cta{display:none;}
}
@media (prefers-reduced-motion:reduce){
 .cf3 *{transition:none !important;animation:none !important;}
}
`;

const CF3_SOCIAL = [1,2,3,4,5].map(n => `assets/cafe-v3/social-0${n}.webp`);
const CF3_STORIES = [1,2,3].map(n => `assets/cafe-v3/story-0${n}.webp`);
const CF3_POSTERS = [
  {src:"assets/cafe-v3/poster-01.webp", plate:"PLATE I"},
  {src:"assets/cafe-v3/poster-02.webp", plate:"PLATE II"},
  {src:"assets/cafe-v3/poster-04.webp", plate:"PLATE III"},
  {src:"assets/cafe-v3/poster-05.webp", plate:"PLATE IV"}
];

function cf3Markup() {
  const pos = i => `data-pos="${i}"`;
  const series = `
    <div class="cf3-series-wrap">
      <div class="cf3-series">
        <figure class="cf3-cell" data-cf3-zoom="${CF3_SOCIAL[0]}"><img src="${CF3_SOCIAL[0]}" alt="Social post 01" loading="lazy" decoding="async"></figure>
        <figure class="cf3-cell" data-cf3-zoom="assets/cafe-v3/poster-03.webp"><img src="assets/cafe-v3/poster-03.webp" alt="Free Delivery Coffee Post" loading="lazy" decoding="async"></figure>
        <figure class="cf3-cell" data-cf3-zoom="${CF3_SOCIAL[1]}"><img src="${CF3_SOCIAL[1]}" alt="Social post 02" loading="lazy" decoding="async"></figure>
        <figure class="cf3-cell" data-cf3-zoom="${CF3_SOCIAL[2]}"><img src="${CF3_SOCIAL[2]}" alt="Social post 03" loading="lazy" decoding="async"></figure>
        <figure class="cf3-cell" data-cf3-zoom="${CF3_SOCIAL[3]}"><img src="${CF3_SOCIAL[3]}" alt="Social post 04" loading="lazy" decoding="async"></figure>
        <figure class="cf3-cell" data-cf3-zoom="${CF3_SOCIAL[4]}"><img src="${CF3_SOCIAL[4]}" alt="Social post 05" loading="lazy" decoding="async"></figure>
      </div>
      <span class="cf3-mono cf3-series-cap">01 — 06</span>
    </div>`;
  const posters = CF3_POSTERS.map(p => `
    <figure class="cf3-frame">
      <div class="cf3-mat"><div class="cf3-mat-inner"><img src="${p.src}" alt="${p.plate}" data-cf3-zoom="${p.src}" loading="lazy" decoding="async"></div></div>
    </figure>`).join("");
  return `
  <style>${CF3_CSS}</style>
  <div class="cf3" data-tone="espresso">
    <section class="cf3-dark cf3-hero" id="cf3-top">
      <div class="cf3-hero-stage">
        <h1 class="cf3-hero-title">CAFÉ &amp; FOOD</h1>
        <img class="cf3-glass" src="assets/cafe-v3/hero-glass.png" alt="" aria-hidden="true" decoding="async">
      </div>
      <div class="cf3-hero-meta cf3-mono">
        <span>36°17'N 59°36'E · ARCHIVE C-03</span>
        <button type="button" class="cf3-scroll cf3-mono" data-cf3-go="cf3-social">SCROLL<br>TO POUR<br>↓</button>
      </div>
      <div class="cf3-strips">
        <button type="button" class="cf3-strip" data-cf3-zoom="assets/cafe-v3/banner-02.webp" title="View full Kaaf Iced Specialty banner">
          <img class="cf3-strip-bg" src="assets/cafe-v3/banner-02.webp" alt="" aria-hidden="true" loading="lazy" decoding="async">
          <span class="cf3-strip-label">KAAF · ICED SPECIALTY // THE BREW EXPERIENCE</span>
          <span class="cf3-strip-cta cf3-mono">VIEW BANNER ↗</span>
        </button>
        <button type="button" class="cf3-strip" data-cf3-zoom="assets/cafe-v3/banner-01.webp" title="View full Kaaf Daily Ritual banner">
          <img class="cf3-strip-bg" src="assets/cafe-v3/banner-01.webp" alt="" aria-hidden="true" loading="lazy" decoding="async">
          <span class="cf3-strip-label">KOKI · THE DAILY RITUAL // SINGLE ORIGIN</span>
          <span class="cf3-strip-foot cf3-mono">01 / DIGITAL FLAGSHIP BANNERS</span>
          <span class="cf3-strip-cta cf3-mono">VIEW BANNER ↗</span>
        </button>
      </div>
    </section>

    <section class="cf3-oat cf3-social-sec" id="cf3-social">
      <div class="cf3-head">
        <p class="cf3-head-title">01 / KINETIC SOCIAL SUITE</p>
        <p class="cf3-head-sub">KAAF × KOKI CAMPAIGN ECOSYSTEM</p>
      </div>
      <div class="cf3-social-grid">
        ${series}
        <div class="cf3-diptych">
          <figure data-cf3-zoom="assets/cafe-v3/diptych-01.webp">
            <img src="assets/cafe-v3/diptych-01.webp" alt="Kaaf Iced Series" loading="lazy" decoding="async">
            <span class="cf3-dip-cap">KAAF // THE ICED SERIES</span>
          </figure>
          <figure data-cf3-zoom="assets/cafe-v3/diptych-02.webp">
            <img src="assets/cafe-v3/diptych-02.webp" alt="Koki Single Origin" loading="lazy" decoding="async">
            <span class="cf3-dip-cap">KOKI // SINGLE ORIGIN</span>
          </figure>
        </div>
        <div class="cf3-stories-wrap">
          <div class="cf3-stories" data-cf3-stories data-active="0">
            ${CF3_STORIES.map((src,i)=>`
            <figure class="cf3-story" ${pos(i)} data-cf3-story="${i}">
              <span class="cf3-bars"><b></b><b></b><b></b></span>
              <img src="${src}" alt="Story ${i+1}" loading="lazy" decoding="async">
            </figure>`).join("")}
          </div>
          <span class="cf3-mono cf3-stories-cap">STORY COMPOSITION · 1080 × 1920 PX</span>
        </div>
      </div>
    </section>

    <section class="cf3-stone cf3-wall" id="cf3-posters" data-view="wall">
      <div class="cf3-head">
        <p class="cf3-head-title">02 / ARCHITECTURAL POSTER GALLERY</p>
        <p class="cf3-head-sub">EXHIBITION PLATES 01 — 04</p>
      </div>
      <div class="cf3-walls">${posters}</div>
    </section>

    <section class="cf3-dark cf3-brochure" id="cf3-brochure">
      <div class="cf3-head">
        <p class="cf3-head-title">03 / SCULPTURAL TRI-FOLD BROCHURE</p>
        <p class="cf3-head-sub">PHYSICAL COLLATERAL &amp; PRINT SPECIFICATION</p>
      </div>
      <div class="cf3-watermark" aria-hidden="true">COLLATERAL</div>
      <div class="cf3-brochure-stage">
        <div class="cf3-mockup-stage" data-cf3-inspect-brochure title="Click to inspect full resolution brochure">
          <img class="cf3-mockup-img" data-cf3-tri data-state="open" data-side="outer" src="assets/cafe-v3/brochure-3d-open-outer.webp" alt="Koki Coffee Sculptural Tri-Fold Brochure" loading="lazy" decoding="async">
        </div>
        <div class="cf3-plinth-wrap" aria-hidden="true">
          <div class="cf3-plinth-top"></div>
          <div class="cf3-plinth-face"></div>
        </div>
      </div>
      <footer class="cf3-footer cf3-mono">
        <span>PLATES 01–08 / 08 · GRAPHIC WORLD STUDIO · EXHIBITION 02 // CAMPAIGNS</span>
        <button type="button" class="cf3-next-btn" data-camp-go="4">NEXT · MURAQQA CULTURE →</button>
      </footer>
    </section>

    <div class="cf3-lb" data-cf3-lb hidden><div class="cf3-lb-head"><button type="button" class="cf3-lb-back" data-cf3-lb-close>← Back to Café</button><span class="cf3-mono" style="color:rgba(233,210,184,.72);">[ ARTWORK PREVIEW ]</span><button type="button" class="cf3-lb-back" data-cf3-lb-close>×</button></div><div class="cf3-lb-body"><img alt="" data-cf3-lb-img><img alt="" data-cf3-lb-img2 hidden></div></div>
  </div>`;
}

function cf3Apply(s, root) {
  const stories = [...root.querySelectorAll("[data-cf3-story]")];
  const set = a => {
    const box = root.querySelector("[data-cf3-stories]");
    box.dataset.active = String(a);
    stories.forEach((el,i) => el.setAttribute("data-pos", String((i - a + 3) % 3)));
  };
  s.setStory = set;
}

function openCafeArchive(originals) {
  if (cfState) closeCafeArchive();
  const controller = new AbortController();
  const s = cfState = {plates:[], controller, previous:document.activeElement, modal:null,
    lightIndex:0, zoom:1, tiltFrame:0, tilt:null, face:null, reveal:null, resize:null};
  r.onscroll = null;
  r.className = "cafe-showcase cf3-host";
  r.setAttribute("aria-label", "Cafe and coffee design showcase");
  r.innerHTML = cf3Markup();
  host.style.display = "flex"; r.scrollTop = 0;
  const root = r.querySelector(".cf3");
  cf3Apply(s, root);
  const lb = root.querySelector("[data-cf3-lb]"), lbImg = root.querySelector("[data-cf3-lb-img]"), lbImg2 = root.querySelector("[data-cf3-lb-img2]");
  const openLb = (src, src2 = "") => {
    lbImg.src = src;
    if (src2) { lbImg2.src = src2; lbImg2.hidden = false; lb.classList.add("is-pair"); }
    else { lbImg2.hidden = true; lbImg2.removeAttribute("src"); lb.classList.remove("is-pair"); }
    lb.hidden = false;
  };
  const closeLb = () => { lb.hidden = true; lb.classList.remove("is-pair"); lbImg.removeAttribute("src"); lbImg2.hidden = true; lbImg2.removeAttribute("src"); };
  const scrollTo = id => {
    const el = root.querySelector("#" + id); if (!el) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "start"});
  };
  const on = (el, type, fn, opts = {}) => el.addEventListener(type, fn, {...opts, signal: controller.signal});
  on(r, "click", e => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el) return;
    const zoom = el.closest("[data-cf3-zoom]");
    if (zoom) { e.stopPropagation(); openLb(zoom.dataset.cf3Zoom); return; }
    if (el.closest("[data-cf3-lb-close]") || el === lb || el.classList.contains("cf3-lb-body")) { closeLb(); return; }
    const stripBtn = el.closest("[data-cf3-strip]");
    if (stripBtn) {
      const open = stripBtn.dataset.open !== "true";
      stripBtn.dataset.open = String(open); stripBtn.setAttribute("aria-expanded", String(open)); return;
    }
    const story = el.closest("[data-cf3-story]");
    if (story) {
      const i = Number(story.dataset.cf3Story);
      const pos = Number(story.dataset.pos);
      if (pos === 0) { openLb(story.querySelector("img").src); return; }
      s.setStory(i); return;
    }
    const go = el.closest("[data-cf3-go]");
    if (go) { scrollTo(go.dataset.cf3Go); return; }
    const tone = el.closest("[data-cf3-tone]");
    if (tone) {
      root.dataset.tone = tone.dataset.cf3Tone;
      root.querySelectorAll("[data-cf3-tone]").forEach(b => b.setAttribute("aria-pressed", String(b === tone)));
      return;
    }
    const view = el.closest("[data-cf3-view]");
    if (view) {
      const wall = root.querySelector("#cf3-posters");
      wall.dataset.view = view.dataset.cf3View;
      root.querySelectorAll("[data-cf3-view]").forEach(b => b.setAttribute("aria-pressed", String(b === view)));
      return;
    }
    const syncBrochureImg = (tri) => {
      if (!tri) return;
      const st = tri.dataset.state || "open";
      const side = tri.dataset.side || "outer";
      tri.src = st === "folded"
        ? "assets/cafe-v3/brochure-3d-folded.webp"
        : `assets/cafe-v3/brochure-3d-open-${side}.webp`;
    };
    const stBtn = el.closest("[data-cf3-state]");
    if (stBtn) {
      const tri = root.querySelector("[data-cf3-tri]");
      if (tri) { tri.dataset.state = stBtn.dataset.cf3State; syncBrochureImg(tri); }
      root.querySelectorAll("[data-cf3-state]").forEach(b => b.setAttribute("aria-pressed", String(b === stBtn)));
      return;
    }
    const flipBtn = el.closest("[data-cf3-flip]");
    if (flipBtn) {
      const tri = root.querySelector("[data-cf3-tri]");
      if (tri) {
        const nextSide = tri.dataset.side === "inner" ? "outer" : "inner";
        tri.dataset.side = nextSide;
        tri.dataset.state = "open";
        syncBrochureImg(tri);
        flipBtn.setAttribute("aria-pressed", String(nextSide === "inner"));
        root.querySelectorAll("[data-cf3-state]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cf3State === "open")));
      }
      return;
    }
    if (el.closest("[data-cf3-inspect-brochure]")) {
      openLb("assets/cafe-v3/brochure-outer.webp", "assets/cafe-v3/brochure-inner.webp");
      return;
    }
  });
  on(r, "input", e => {
    const k = e.target.closest?.("[data-cf3-kelvin]"); if (!k) return;
    const v = Number(k.value);
    root.style.setProperty("--cf3-warm", String((5200 - v) / 2800));
    const lbl = v <= 2900 ? "DUSK" : v <= 4000 ? "GOLDEN" : "DAYLIGHT";
    root.querySelector("[data-cf3-kelvin-out]").textContent = v + "K " + lbl;
  });
  on(window, "keydown", e => {
    if (!lb.hidden && e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); closeLb(); }
  }, {capture: true});
  root.querySelector(".cf3-exit")?.focus({preventScroll: true});
  return true;
}

function openCafeArchiveLegacy(originals) {

  const plates=CF_PLATES.map(([src,title],index)=>{
    const a=originals.find(x=>x.src===src);
    return a ? {...a,title,index} : null;
  });
  if (plates.some(a=>!a)) return false;
  if (cfState) closeCafeArchive();
  const controller=new AbortController();
  const s=cfState={plates,controller,previous:document.activeElement,modal:null,lightIndex:0,
    zoom:1,tiltFrame:0,tilt:null,face:null,reveal:null,resize:null};
  if (typeof FontFace!=="undefined" && document.fonts) {
    try {
      s.face=new FontFace("Cafe Archive Condensed","url("+TRAVEL_FONT+")",{weight:"700",style:"normal",display:"swap"});
      document.fonts.add(s.face); s.face.load().catch(()=>{});
    } catch (_) { s.face=null; }
  }
  r.onscroll=null; // Discard the generic ArtShow scroll callback for this view.
  r.className="cafe-showcase"; r.setAttribute("aria-label","Cafe and coffee design showcase");
  r.innerHTML=cfMarkup(plates); host.style.display="flex"; r.scrollTop=0;
  $(".cf-phone").style.setProperty("--cf-feed-source",'url("'+plates[2].src+'")');
  $(".cf-print-stage").style.setProperty("--cf-brochure-source",'url("'+plates[7].src+'")');
  const on=(el,type,fn,options={})=>el.addEventListener(type,fn,{...options,signal:controller.signal});
  on(r,"click",cfClick,{capture:true});
  on(r,"keydown",cfPageKey);
  on(r,"pointermove",e=>cfTilt(s,e));
  on(r,"pointerout",e=>{
    if (s.tilt && (!e.relatedTarget || !s.tilt.el.contains(e.relatedTarget))) cfResetTilt(s);
  });
  on(r,"scroll",()=>{if(s.tilt) cfResetTilt(s);},{passive:true});
  on(window,"resize",()=>{if(s.modal) cfFit(s,true);});
  if (typeof IntersectionObserver!=="undefined" && !cfReduced()) {
    const page=$(".cf-page"); page.classList.add("cf-ready");
    s.reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("cf-visible");s.reveal.unobserve(entry.target);}
    }),{root:r,rootMargin:"0px 0px -3% 0px",threshold:.08});
    all("[data-cf-reveal]").forEach(el=>s.reveal.observe(el));
  }
  $(".cf-exit").focus({preventScroll:true});
  return true;
}
function cfScroll(target) {
  const top=target ? r.scrollTop+target.getBoundingClientRect().top-r.getBoundingClientRect().top : 0;
  r.scrollTo({top,behavior:cfReduced()?"auto":"smooth"});
}
function cfTilt(s,e) {
  if (cfReduced() || e.pointerType==="touch") return;
  const el=e.target instanceof Element ? e.target.closest(".cf-tiltable") : null;
  if (!el) return;
  if (!s.tilt || s.tilt.el!==el) {
    cfResetTilt(s); s.tilt={el,rect:el.getBoundingClientRect()};
  }
  const box=s.tilt.rect;
  if (!box.width || !box.height) return;
  const x=Math.max(-.5,Math.min(.5,(e.clientX-box.left)/box.width-.5));
  const y=Math.max(-.5,Math.min(.5,(e.clientY-box.top)/box.height-.5));
  const print=el.classList.contains("cf-brochure-view");
  if (s.tiltFrame) cancelAnimationFrame(s.tiltFrame);
  s.tiltFrame=requestAnimationFrame(()=>{
    el.style.setProperty("--cf-rx",((print?3:0)-y*5).toFixed(2)+"deg");
    el.style.setProperty("--cf-ry",((print?-5:0)+x*6).toFixed(2)+"deg"); s.tiltFrame=0;
  });
}
function cfResetTilt(s) {
  if(s.tiltFrame) cancelAnimationFrame(s.tiltFrame);
  if(s.tilt){s.tilt.el.style.removeProperty("--cf-rx");s.tilt.el.style.removeProperty("--cf-ry");}
  s.tiltFrame=0;s.tilt=null;
}
function cfSetSide(side) {
  if (side!=="a" && side!=="b") return;
  const stage=$(".cf-print-stage"); stage.dataset.side=side;
  all("[data-cf-side]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.cfSide===side)));
  $("[data-cf-side-label]").textContent=side==="a"?"SIDE A // OUTER PANELS":"SIDE B // INNER PANELS";
}
function cfOpenLight(s,index,origin) {
  if (s.modal) return;
  s.lightIndex=index;s.lightOrigin=origin;s.zoom=1;
  s.lightSide=origin?.classList.contains("cf-brochure-view") ? $(".cf-print-stage").dataset.side : null;
  const modal=document.createElement("div");
  modal.className="cf-lightbox";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");
  modal.setAttribute("aria-labelledby","cf-light-title");
  modal.innerHTML='<div class="cf-light-head"><span class="cf-mono">[ ARTWORK INSPECTION ]</span>'+
    '<div class="cf-light-head-tools"><button type="button" class="cf-light-action cf-mono" data-cf-full hidden>FULL SOURCE</button>'+
    '<button type="button" class="cf-light-action cf-light-nav" data-cf-light-close aria-label="Close artwork preview">×</button></div></div>'+
    '<div class="cf-light-scroll"><div class="cf-light-canvas"><span class="cf-light-crop"><img alt="" draggable="false" data-cf-zoom-image></span></div></div>'+
    '<div class="cf-light-controls"><button type="button" class="cf-light-action cf-light-nav" data-cf-light-prev aria-label="Previous artwork">←</button>'+
    '<div class="cf-light-label cf-mono" id="cf-light-title" aria-live="polite"></div>'+
    '<button type="button" class="cf-light-action cf-mono" data-cf-zoom aria-pressed="false">ZOOM 1×</button>'+
    '<button type="button" class="cf-light-action cf-light-nav" data-cf-light-next aria-label="Next artwork">→</button></div>';
  s.modal=modal;$(".cf-page").inert=true;r.style.overflowY="hidden";r.appendChild(modal);
  modal.querySelector("img").addEventListener("load",()=>{if(s.modal===modal)cfFit(s,true);});
  if(typeof ResizeObserver!=="undefined"){
    s.resize=new ResizeObserver(()=>{if(s.modal===modal)cfFit(s,false);});
    s.resize.observe(modal.querySelector(".cf-light-scroll"));
  }
  cfUpdateLight(s);modal.querySelector("[data-cf-light-close]").focus({preventScroll:true});
}
function cfUpdateLight(s) {
  const a=s.plates[s.lightIndex],img=s.modal.querySelector("img");
  s.zoom=1;s.modal.classList.remove("cf-zoomed");
  img.alt=a.title+" — original artwork";img.src=a.src;
  s.modal.querySelector(".cf-light-label").textContent=cfNum(s.lightIndex)+" // "+a.title+(s.lightSide?" // SIDE "+s.lightSide.toUpperCase():"");
  const full=s.modal.querySelector("[data-cf-full]");full.hidden=s.lightIndex!==7;
  full.textContent=s.lightSide?"FULL SOURCE":"SELECTED SIDE";
  const zoom=s.modal.querySelector("[data-cf-zoom]");zoom.textContent="ZOOM 1×";zoom.setAttribute("aria-pressed","false");
  cfFit(s,true);
}
function cfFit(s,center) {
  if (!s.modal) return;
  const view=s.modal.querySelector(".cf-light-scroll"),canvas=s.modal.querySelector(".cf-light-canvas");
  const cropEl=canvas.querySelector(".cf-light-crop"),img=cropEl.querySelector("img");
  if(!view.clientWidth || !view.clientHeight) return;
  const a=s.plates[s.lightIndex],w=Number(a.width),h=Number(a.height);
  // The two printed faces are regions of the original brochure image.
  const crop=s.lightIndex===7 && s.lightSide
    ? (s.lightSide==="a" ? {x:88,y:31,w:325,h:236} : {x:80,y:299,w:343,h:230})
    : {x:0,y:0,w,h};
  const cropped=crop.w!==w || crop.h!==h;
  const scale=Math.min(view.clientWidth/crop.w,view.clientHeight/crop.h,cropped?2.5:1)*s.zoom;
  const iw=Math.round(crop.w*scale),ih=Math.round(crop.h*scale),cw=Math.max(view.clientWidth,iw),ch=Math.max(view.clientHeight,ih);
  cropEl.classList.toggle("cf-cropped",cropped);
  cropEl.style.width=iw+"px";cropEl.style.height=ih+"px";
  img.style.width=Math.round(w*scale)+"px";img.style.height=Math.round(h*scale)+"px";
  img.style.left=cropped?(-crop.x*scale)+"px":"";img.style.top=cropped?(-crop.y*scale)+"px":"";
  canvas.style.width=cw+"px";canvas.style.height=ch+"px";
  if(center){view.scrollLeft=(cw-view.clientWidth)/2;view.scrollTop=(ch-view.clientHeight)/2;}
}
function cfZoom(s) {
  s.zoom=s.zoom===1?2:1;s.modal.classList.toggle("cf-zoomed",s.zoom===2);
  const b=s.modal.querySelector("[data-cf-zoom]");b.textContent="ZOOM "+s.zoom+"×";b.setAttribute("aria-pressed",String(s.zoom===2));
  cfFit(s,true);
}
function cfLightStep(s,n) {
  s.lightIndex=(s.lightIndex+n+s.plates.length)%s.plates.length;s.lightSide=null;cfUpdateLight(s);
}
function cfCloseLight(s) {
  if(!s.modal)return;
  s.resize?.disconnect();s.resize=null;s.modal.remove();s.modal=null;
  $(".cf-page").inert=false;r.style.overflowY="";
  if(s.lightOrigin?.isConnected)s.lightOrigin.focus({preventScroll:true});
}
function cfClick(e) {
  const s=cfState,el=e.target instanceof Element?e.target:null;
  if(!s || !el)return;
  if(el.closest("[data-cf-exit]")){closeCafeArchive();return;} // Shared handler closes the host.
  if(s.modal){
    if(el===s.modal || el.matches(".cf-light-scroll,.cf-light-canvas") || el.closest("[data-cf-light-close]")){cfCloseLight(s);return;}
    if(el.closest("[data-cf-full]")){
      const side=$(".cf-print-stage").dataset.side;
      s.lightSide=s.lightSide?null:side;cfUpdateLight(s);return;
    }
    if(el.closest("[data-cf-light-prev]")){cfLightStep(s,-1);return;}
    if(el.closest("[data-cf-light-next]")){cfLightStep(s,1);return;}
    if(el.closest("[data-cf-zoom],[data-cf-zoom-image]")){cfZoom(s);return;}
    return;
  }
  if(el.closest("[data-cf-explore]")){cfScroll($(".cf-gallery"));return;}
  if(el.closest("[data-cf-top]")){cfScroll(null);return;}
  const side=el.closest("[data-cf-side]");if(side){cfSetSide(side.dataset.cfSide);return;}
  const plate=el.closest("[data-cf-open]");if(plate){cfOpenLight(s,Number(plate.dataset.cfOpen),plate);return;}
}
function cfPageKey(e) {
  const s=cfState;if(!s || s.modal || e.key!=="Tab")return;
  const controls=[...r.querySelectorAll("button:not(:disabled)")],active=r.getRootNode().activeElement;
  if(e.shiftKey && active===controls[0]){e.preventDefault();controls.at(-1)?.focus();}
  else if(!e.shiftKey && active===controls.at(-1)){e.preventDefault();controls[0]?.focus();}
}
// Register before the shared ArtShow Escape handler so the preview closes first.
addEventListener("keydown",e=>{
  const s=cfState;if(!s || !s.modal)return;
  if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();cfCloseLight(s);}
  else if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
    e.preventDefault();e.stopImmediatePropagation();cfLightStep(s,e.key==="ArrowRight"?1:-1);
  } else if(e.key==="Tab"){
    const buttons=[...s.modal.querySelectorAll("button")].filter(b=>!b.hidden && !b.disabled),active=r.getRootNode().activeElement;
    if(e.shiftKey && active===buttons[0]){e.preventDefault();buttons.at(-1).focus();}
    else if(!e.shiftKey && active===buttons.at(-1)){e.preventDefault();buttons[0].focus();}
  }
},true);
function closeCafeArchive() {
  const s=cfState;if(!s)return;
  s.controller.abort();s.reveal?.disconnect();s.resize?.disconnect();cfResetTilt(s);
  if(s.face && document.fonts)document.fonts.delete(s.face);
  r.style.overflowY="";r.className="";cfState=null;
  if(s.previous?.isConnected)requestAnimationFrame(()=>s.previous.focus({preventScroll:true}));
}


/* Barlow Condensed, SIL Open Font License.
Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
const TRAVEL_FONT="assets/fonts/f-479b500c2e.woff2";
const TRAVEL_CSS="/* Travel artwork only. No rules escape the ArtShow's Travel root. */\n#as.travel-showcase {\n  --tr-ink: #0f172a;\n  --tr-muted: #475569;\n  --tr-blue: #0284c7;\n  --tr-sky: #38bdf8;\n  --tr-amber: #f59e0b;\n  --tr-line: rgba(2, 132, 199, .18);\n  --tr-mono: \"Game Archive Mono\", \"JetBrains Mono\", \"Courier New\", monospace;\n  --tr-display: \"Travel Archive Condensed\", \"Game Archive Display\", Impact, \"Arial Narrow\", sans-serif;\n  color: var(--tr-ink);\n  background: #f4faff;\n  font-family: \"Game Archive Display\", Arial, sans-serif;\n  font-size: 16px;\n  line-height: 1.5;\n  overscroll-behavior: contain;\n  scroll-behavior: smooth;\n  isolation: isolate;\n}\n.travel-showcase *, .travel-showcase *::before, .travel-showcase *::after { box-sizing: border-box; }\n.travel-showcase :focus-visible { outline: 2px solid var(--tr-blue); outline-offset: 4px; }\n.travel-showcase button { -webkit-tap-highlight-color: transparent; }\n.travel-showcase .tr-page { min-height: 100%; overflow-x: clip; }\n.travel-showcase .tr-exit {\n  position: fixed; z-index: 8; top: max(18px, env(safe-area-inset-top)); right: max(20px, env(safe-area-inset-right));\n  width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid var(--tr-line);\n  border-radius: 50%; background: rgba(255,255,255,.75); color: var(--tr-muted); font: 23px/1 Arial, sans-serif;\n  box-shadow: 0 3px 12px rgba(30, 83, 122, .08); transition: color .2s, background .2s, transform .2s;\n}\n.travel-showcase .tr-exit:hover { color: var(--tr-blue); background: #fff; transform: rotate(8deg); }\n.travel-showcase .tr-section { position: relative; isolation: isolate; }\n.travel-showcase .tr-mono {\n  font-family: var(--tr-mono); font-size: clamp(10px, 1vw, 13px); font-weight: 500;\n  letter-spacing: .075em; line-height: 1.5; text-transform: uppercase;\n}\n.travel-showcase .tr-eyebrow { color: var(--tr-blue); margin: 0 0 14px; }\n.travel-showcase .tr-display {\n  margin: 0; font: 700 1em/.88 var(--tr-display); letter-spacing: -.018em; text-transform: uppercase;\n}\n.travel-showcase .tr-display span { display: block; }\n.travel-showcase .tr-hero {\n  --tr-hero-height: clamp(240px, 45vh, 490px);\n  --tr-hero-gap: calc(var(--tr-hero-height) * .46);\n  min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center;\n  padding: clamp(55px, 7vh, 100px) 24px 76px;\n  background:\n    radial-gradient(ellipse 58% 42% at 15% 37%, rgba(255,255,255,.90), transparent 74%),\n    radial-gradient(ellipse 45% 48% at 94% 15%, rgba(125,211,252,.30), transparent 72%),\n    linear-gradient(145deg, #e2f2fd 0%, #f4faff 48%, #fff 77%, #e6f4fd 100%);\n  overflow: hidden;\n}\n.travel-showcase .tr-landscape, .travel-showcase .tr-world {\n  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: -1;\n}\n.travel-showcase .tr-hero-head { position: relative; text-align: center; z-index: 2; }\n.travel-showcase .tr-hero .tr-display { font-size: clamp(58px, 9.1vw, 150px); }\n.travel-showcase .tr-count { margin: 18px 0 0; color: var(--tr-muted); }\n.travel-showcase .tr-hero-stage {\n  position: relative; width: min(900px, 100%); height: calc(var(--tr-hero-height) + 48px); margin: clamp(24px, 4vh, 46px) 0 0;\n}\n.travel-showcase .tr-hero-card {\n  position: absolute; top: 0; left: 50%; width: calc(var(--tr-hero-height) * .5625); height: var(--tr-hero-height);\n  display: block; border-radius: 12px; transform-origin: center center; isolation: isolate;\n}\n.travel-showcase .tr-hero-card--left {\n  top: 22px; transform: translateX(calc(-50% - var(--tr-hero-gap))) rotate(-5deg) scale(.91); z-index: 1;\n}\n.travel-showcase .tr-hero-card--center { transform: translateX(-50%); z-index: 3; }\n.travel-showcase .tr-hero-card--right {\n  top: 22px; transform: translateX(calc(-50% + var(--tr-hero-gap))) rotate(5deg) scale(.91); z-index: 2;\n}\n.travel-showcase .tr-hero-tilt {\n  display: block; width: 100%; height: 100%; border-radius: inherit;\n  transform: perspective(900px) rotateX(var(--tr-rx, 0deg)) rotateY(var(--tr-ry, 0deg)) translateY(var(--tr-lift, 0px));\n  transition: transform .28s cubic-bezier(.2,.7,.25,1), box-shadow .28s;\n  box-shadow: 0 22px 36px rgba(22,75,112,.21), 0 4px 10px rgba(22,75,112,.14);\n}\n.travel-showcase .tr-hero-card:hover .tr-hero-tilt { --tr-lift: -5px; box-shadow: 0 27px 42px rgba(22,75,112,.24), 0 5px 12px rgba(22,75,112,.16); }\n.travel-showcase .tr-frame {\n  display: block; width: 100%; height: 100%; overflow: hidden; padding: 5px; border: 1px solid rgba(255,255,255,.95);\n  border-radius: 11px; background: rgba(255,255,255,.85);\n}\n.travel-showcase .tr-frame img {\n  display: block; width: 100%; height: 100%; object-fit: contain; border-radius: 6px; user-select: none; -webkit-user-drag: none;\n}\n.travel-showcase .tr-tag {\n  position: absolute; bottom: 10%; display: grid; place-content: center; gap: 1px; width: 58px; min-height: 72px;\n  padding: 15px 4px 6px; border: 1px solid rgba(139,113,73,.24); border-radius: 10px 10px 5px 5px;\n  background: linear-gradient(145deg, #fffaf0, #e9deca); color: #5b4a33; text-align: center;\n  box-shadow: 0 5px 10px rgba(58,67,72,.16); font: 700 9px/1.15 var(--tr-mono);\n  pointer-events: none;\n}\n.travel-showcase .tr-tag::before {\n  content: \"\"; position: absolute; width: 6px; height: 6px; border: 1px solid #9a8262;\n  border-radius: 50%; background: #d5c6ad; top: 5px; left: calc(50% - 3px);\n}\n.travel-showcase .tr-tag::after {\n  content: \"\"; position: absolute; width: 25px; height: 30px; border: 1px solid #aa987c; border-radius: 50%;\n  top: -22px; left: 15px; transform: rotate(-23deg);\n}\n.travel-showcase .tr-hero-card--left .tr-tag { left: -32px; transform: rotate(-11deg); }\n.travel-showcase .tr-hero-card--right .tr-tag { right: -32px; transform: rotate(11deg); }\n.travel-showcase .tr-hero-bottom {\n  position: absolute; bottom: 22px; left: clamp(22px, 5vw, 80px); right: clamp(22px, 5vw, 80px);\n  display: flex; align-items: end; justify-content: space-between; pointer-events: none;\n}\n.travel-showcase .tr-series { color: var(--tr-muted); }\n.travel-showcase .tr-compass { width: clamp(60px, 7vw, 105px); height: auto; opacity: .83; }\n.travel-showcase .tr-scroll {\n  position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%); display: grid; justify-items: center;\n  gap: 1px; color: var(--tr-muted); white-space: nowrap; transition: color .2s;\n}\n.travel-showcase .tr-scroll:hover { color: var(--tr-blue); }\n.travel-showcase .tr-scroll-arrow { font: 24px/1 Arial,sans-serif; }\n.travel-showcase .tr-ticker {\n  position: relative; overflow: hidden; border-block: 1px solid var(--tr-line); background: rgba(236,248,255,.95);\n  color: var(--tr-ink); padding: 11px 0;\n}\n.travel-showcase .tr-ticker-track { display: flex; width: max-content; animation: tr-ticker 36s linear infinite; }\n.travel-showcase .tr-ticker-group { display: flex; flex-shrink: 0; align-items: center; }\n.travel-showcase .tr-ticker-item { padding-right: 28px; white-space: nowrap; }\n@keyframes tr-ticker { to { transform: translateX(-50%); } }\n.travel-showcase .tr-gallery {\n  position: relative; padding: 0; height: calc(var(--tr-sticky-h, 760px) + var(--tr-track-dist, 3000px));\n  background:\n    radial-gradient(ellipse at 50% 48%, rgba(255,255,255,.95), transparent 65%),\n    linear-gradient(155deg, #e8f5fe, #f7fbff 52%, #e5f3fd);\n}\n.travel-showcase .tr-gallery-sticky {\n  position: sticky; top: var(--tr-bar-h, 52px); height: var(--tr-sticky-h, 760px);\n  display: flex; flex-direction: column; justify-content: center; gap: clamp(8px, 1.4vh, 16px);\n  padding: clamp(12px, 1.8vh, 22px) 0 clamp(12px, 1.8vh, 20px); overflow: hidden;\n}\n.travel-showcase .tr-gallery-head { text-align: center; padding: 0 20px; position: relative; z-index: 2; flex-shrink: 0; }\n.travel-showcase .tr-gallery .tr-display { font-size: clamp(36px, 4.8vw, 72px); line-height: 1.0; }\n.travel-showcase .tr-subtitle { color: var(--tr-muted); margin: 6px 0 0; font-size: 11px; }\n.travel-showcase .tr-carousel { position: relative; display: flex; flex-direction: column; align-items: center; gap: 10px; flex: 1 1 auto; min-height: 0; justify-content: center; }\n.travel-showcase .tr-stage {\n  --tr-slide-width: clamp(134px, min(15.5vw, 24vh), 210px);\n  position: relative; height: clamp(340px, 51vh, 456px); width: 100%; overflow: visible;\n  perspective: 1200px; touch-action: pan-y; user-select: none; cursor: grab; flex-shrink: 0;\n}\n.travel-showcase .tr-stage.tr-dragging { cursor: grabbing; }\n.travel-showcase .tr-slide {\n  position: absolute; top: 50%; left: 50%; width: var(--tr-slide-width);\n  display: grid; gap: 9px; justify-items: stretch; color: var(--tr-ink); transform-origin: center center;\n  will-change: transform, opacity; backface-visibility: hidden; text-align: center; cursor: pointer;\n}\n.travel-showcase .tr-slide .tr-frame {\n  height: auto; aspect-ratio: 9/16; box-shadow: 0 14px 29px rgba(28,81,121,.19), 0 3px 7px rgba(28,81,121,.10);\n  transition: box-shadow .25s, border-color .25s;\n}\n.travel-showcase .tr-slide:hover .tr-frame, .travel-showcase .tr-slide[aria-current=\"true\"] .tr-frame {\n  border-color: rgba(2,132,199,.35); box-shadow: 0 19px 38px rgba(28,81,121,.24), 0 4px 11px rgba(28,81,121,.12);\n}\n.travel-showcase .tr-caption {\n  justify-self: center; max-width: 100%; padding: 5px 10px; border: 1px solid var(--tr-line); border-radius: 5px;\n  color: var(--tr-muted); background: rgba(255,255,255,.78); font: 500 clamp(9px, .85vw, 12px)/1.35 var(--tr-mono);\n  letter-spacing: .025em; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n}\n.travel-showcase .tr-slide[aria-current=\"true\"] .tr-caption { color: var(--tr-blue); border-color: rgba(2,132,199,.32); }\n.travel-showcase .tr-controls {\n  width: min(850px, calc(100% - 36px)); margin: 4px auto 0; display: grid; grid-template-columns: auto minmax(0,1fr) auto;\n  align-items: center; gap: clamp(10px, 2vw, 25px);\n}\n.travel-showcase .tr-control {\n  min-height: 42px; padding: 0 17px; border: 1px solid var(--tr-line); border-radius: 999px;\n  background: rgba(255,255,255,.78); color: var(--tr-ink); box-shadow: 0 4px 9px rgba(35,87,122,.07);\n  transition: border-color .2s, background .2s, transform .2s; white-space: nowrap;\n}\n.travel-showcase .tr-control:hover:not(:disabled) { background: #fff; border-color: var(--tr-blue); transform: translateY(-2px); }\n.travel-showcase .tr-control:disabled { opacity: .42; cursor: default; }\n.travel-showcase .tr-scrub {\n  min-width: 0; display: flex; align-items: center; gap: 12px; padding: 9px 15px;\n  background: rgba(255,255,255,.72); border: 1px solid var(--tr-line); border-radius: 999px;\n}\n.travel-showcase .tr-scrub span { white-space: nowrap; color: var(--tr-muted); }\n.travel-showcase .tr-range {\n  --tr-progress: 0%; flex: 1; width: 0; min-width: 35px; height: 20px; padding: 0; margin: 0;\n  appearance: none; -webkit-appearance: none; background: transparent; cursor: pointer;\n}\n.travel-showcase .tr-range::-webkit-slider-runnable-track {\n  height: 3px; border-radius: 4px; background: linear-gradient(to right, var(--tr-blue) 0 var(--tr-progress), #c9deea var(--tr-progress) 100%);\n}\n.travel-showcase .tr-range::-moz-range-track { height: 3px; border-radius: 4px; background: #c9deea; }\n.travel-showcase .tr-range::-moz-range-progress { height: 3px; border-radius: 4px; background: var(--tr-blue); }\n.travel-showcase .tr-range::-webkit-slider-thumb {\n  appearance: none; -webkit-appearance: none; width: 15px; height: 15px; margin-top: -6px; border-radius: 50%;\n  border: 2px solid #fff; background: var(--tr-amber); box-shadow: 0 0 0 1px rgba(245,158,11,.65), 0 2px 4px rgba(0,0,0,.12);\n}\n.travel-showcase .tr-range::-moz-range-thumb {\n  width: 12px; height: 12px; border-radius: 50%; border: 2px solid #fff; background: var(--tr-amber);\n  box-shadow: 0 0 0 1px rgba(245,158,11,.65);\n}\n.travel-showcase .tr-hint, .travel-showcase .tr-counter { text-align: center; color: var(--tr-muted); }\n.travel-showcase .tr-hint { margin: 8px 0 18px; }\n.travel-showcase .tr-counter { margin: 4px 0 0; font-size: 11px; }\n.travel-showcase .tr-outro {\n  min-height: clamp(350px, 37vw, 530px); display: grid; align-content: center; justify-items: center; text-align: center;\n  padding: 55px 22px; border-top: 1px solid var(--tr-line); overflow: hidden;\n  background: radial-gradient(ellipse 55% 75% at 50% 35%, #fff 12%, transparent 90%), linear-gradient(145deg,#f4faff,#e3f2fc);\n}\n.travel-showcase .tr-world { opacity: .65; }\n.travel-showcase .tr-outro-content { position: relative; z-index: 1; }\n.travel-showcase .tr-outro .tr-display { font-size: clamp(43px, 6.8vw, 105px); }\n.travel-showcase .tr-ticket {\n  position: relative; margin-top: 26px; display: inline-flex; align-items: center; min-height: 48px;\n  border: 1px solid rgba(2,132,199,.38); border-radius: 999px; background: rgba(255,255,255,.83);\n  color: var(--tr-ink); box-shadow: 0 6px 16px rgba(35,87,122,.10); overflow: hidden;\n  transition: transform .2s, border-color .2s, box-shadow .2s;\n}\n.travel-showcase .tr-ticket:hover { transform: translateY(-3px); border-color: var(--tr-blue); box-shadow: 0 9px 18px rgba(35,87,122,.16); }\n.travel-showcase .tr-ticket-mark {\n  align-self: stretch; width: 36px; margin: 0; border-right: 1px dashed rgba(2,132,199,.36); position: relative;\n}\n.travel-showcase .tr-ticket-mark::after {\n  content: \"\"; position: absolute; inset: 12px 10px; opacity: .65;\n  background: repeating-linear-gradient(90deg,var(--tr-blue) 0 1px,transparent 1px 3px,var(--tr-blue) 3px 5px,transparent 5px 7px);\n}\n.travel-showcase .tr-ticket-label { padding: 0 20px; }\n.travel-showcase .tr-lightbox {\n  position: fixed; z-index: 120; inset: 0; display: grid; grid-template-rows: auto minmax(0,1fr) auto;\n  justify-items: center; gap: 12px; padding: max(22px,env(safe-area-inset-top)) max(22px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom));\n  background: rgba(7,18,32,.93); color: #f4faff; backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);\n  animation: tr-light-in .22s ease both;\n}\n@keyframes tr-light-in { from { opacity: 0; } to { opacity: 1; } }\n.travel-showcase .tr-light-head { width: min(100%, 1120px); display: flex; align-items: center; justify-content: space-between; gap: 12px; }\n.travel-showcase .tr-light-back {\n  display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px; border-radius: 999px;\n  border: 1px solid rgba(255,255,255,.32); background: rgba(255,255,255,.08); color: #fff;\n  font: 600 10px/1 var(--tr-mono); letter-spacing: .14em; text-transform: uppercase; transition: all .2s ease;\n}\n.travel-showcase .tr-light-back:hover { background: #0284c7; border-color: #38bdf8; }\n.travel-showcase .tr-light-close {\n  width: 40px; height: 40px; border: 1px solid rgba(255,255,255,.3); border-radius: 50%; color: #fff; font: 26px/1 Arial,sans-serif;\n}\n.travel-showcase .tr-light-image {\n  display: grid; place-items: center; width: 100%; min-height: 0; pointer-events: none;\n}\n.travel-showcase .tr-light-image img {\n  width: 100%; height: 100%; min-height: 0; object-fit: contain; border-radius: 5px;\n  filter: drop-shadow(0 14px 24px rgba(0,0,0,.3)); pointer-events: auto;\n}\n.travel-showcase .tr-light-foot {\n  display: flex; justify-content: center; align-items: center; gap: clamp(12px,3vw,35px); text-align: center;\n}\n.travel-showcase .tr-light-nav {\n  width: 42px; height: 42px; border: 1px solid rgba(255,255,255,.3); border-radius: 50%; color: #fff; font: 20px/1 Arial,sans-serif;\n}\n.travel-showcase .tr-light-close:hover, .travel-showcase .tr-light-nav:hover { background: rgba(255,255,255,.12); }\n.travel-showcase .tr-light-label { min-width: 0; overflow-wrap: anywhere; }\n.travel-showcase .tr-lightbox :focus-visible { outline-color: #7dd3fc; }\n@media (max-width: 640px) {\n  #as.travel-showcase { scroll-behavior: auto; }\n  .travel-showcase .tr-hero { --tr-hero-height: clamp(225px, 39vh, 340px); padding: 62px 16px 76px; }\n  .travel-showcase .tr-hero .tr-display { font-size: clamp(50px, 11.4vw, 76px); }\n  .travel-showcase .tr-hero-stage { height: calc(var(--tr-hero-height) + 35px); margin-top: 25px; }\n  .travel-showcase .tr-hero-card--left, .travel-showcase .tr-hero-card--right { top: 17px; }\n  .travel-showcase .tr-tag { width: 39px; min-height: 48px; font-size: 6px; padding: 11px 2px 3px; }\n  .travel-showcase .tr-tag::after { width: 16px; height: 20px; left: 11px; top: -15px; }\n  .travel-showcase .tr-hero-card--left .tr-tag { left: -18px; }\n  .travel-showcase .tr-hero-card--right .tr-tag { right: -18px; }\n  .travel-showcase .tr-series { display: none; }\n  .travel-showcase .tr-hero-bottom { justify-content: flex-end; bottom: 16px; }\n  .travel-showcase .tr-compass { width: 47px; }\n  .travel-showcase .tr-gallery { height: auto; padding: 36px 0; } .travel-showcase .tr-gallery-sticky { position: static; height: auto; } .travel-showcase .tr-stage { --tr-slide-width: clamp(142px, 44vw, 210px); height: clamp(330px, 88vw, 440px); }\n  .travel-showcase .tr-controls { gap: 7px; width: calc(100% - 20px); }\n  .travel-showcase .tr-control { padding: 0 9px; min-height: 38px; font-size: 10px; }\n  .travel-showcase .tr-scrub { gap: 6px; padding: 6px 7px; }\n  .travel-showcase .tr-scrub span { font-size: 8px; letter-spacing: 0; }\n  .travel-showcase .tr-range { min-width: 20px; }\n  .travel-showcase .tr-gallery .tr-display { font-size: clamp(48px, 11vw, 72px); }\n  .travel-showcase .tr-outro .tr-display { font-size: clamp(39px, 9vw, 65px); }\n}\n@media (max-width: 360px) {\n  .travel-showcase .tr-hero { --tr-hero-height: 205px; }\n  .travel-showcase .tr-hero .tr-display { font-size: 44px; }\n  .travel-showcase .tr-compass { display: none; }\n}\n@media (prefers-reduced-motion: reduce) {\n  #as.travel-showcase { scroll-behavior: auto; }\n  .travel-showcase *, .travel-showcase *::before, .travel-showcase *::after {\n    animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n\n.travel-showcase .tr-contours {\n  position: absolute; z-index: -1; width: clamp(245px, 34vw, 520px); height: auto;\n  color: #609fc4; opacity: .25; pointer-events: none;\n}\n.travel-showcase .tr-contours--top { top: -3%; right: -2%; }\n.travel-showcase .tr-contours--bottom { bottom: -4%; left: -3%; }\n.travel-showcase .tr-flight {\n  position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1;\n  color: #5296bd; opacity: .42; pointer-events: none;\n}\n@media (max-width: 640px) {\n  .travel-showcase .tr-flight { opacity: .22; }\n  .travel-showcase .tr-contours { opacity: .18; }\n}\n";
// Travel is a separate view of the original ArtShow data. No asset is renamed.
const TRAVEL_TITLES = [
  "Travel Tour Directory", "Travel Luggage", "International Tours", "Sri Lanka",
  "Travel Campaign Banner", "Spring Tour Calendar", "Iran Travel Packages", "Tajikistan",
  "Moscow Tours", "Dubai", "Last-Minute Tours", "Parsian Coast",
  "Flight Campaign", "Mashhad Travel Package", "Cruise", "Concert Calendar",
  "Kish Island", "Kish Concert", "Shirbad", "Kish Concert"
];
const trWorldPath = "M0.3,59.4 1.3,47.2 13.2,51.3 15.4,55.6 17.5,55.1 15.0,53.2 17.6,53.0 28.7,56.2 23.7,57.0 24.9,58.2 19.8,57.4 22.0,59.4 19.0,60.4 21.6,61.5 19.1,62.0 12.7,60.3 11.0,58.2 4.3,58.1 2.8,56.3 3.7,56.4 4.2,55.3 0.9,55.9 2.1,58.0ZM138.4,88.7 137.0,91.7 136.1,87.5 133.6,88.3 133.4,89.4 132.9,89.2 133.4,87.4 134.5,87.3 134.8,87.2 131.1,84.4 129.0,84.2 129.2,83.8 129.8,83.8 130.4,83.7 130.4,83.6 128.8,82.5 129.0,82.5 130.4,83.1 130.5,83.1 129.0,81.9 130.2,82.0 127.6,81.4 128.4,79.9 125.7,80.4 124.0,77.0 124.7,80.8 119.3,78.2 122.1,80.4 120.4,80.9 111.5,76.7 114.2,75.9 112.4,75.1 99.3,75.2 97.4,74.3 98.3,73.1 94.6,73.9 95.5,73.2 94.3,72.8 93.1,73.2 92.5,73.0 93.7,71.8 89.2,72.7 89.6,71.3 86.9,72.8 89.1,73.9 87.8,74.4 87.7,75.4 77.8,77.6 80.6,76.0 78.1,76.1 79.5,73.0 86.0,72.6 83.1,71.7 84.9,70.6 74.8,74.4 76.2,75.1 71.5,78.0 74.3,78.9 59.9,86.5 59.9,87.8 59.8,87.3 59.3,87.2 52.0,89.9 51.1,89.1 46.3,91.6 50.6,88.2 54.9,88.6 55.0,86.6 62.7,83.2 62.2,81.3 63.5,81.1 62.3,80.4 64.1,79.3 64.5,78.0 60.5,79.7 59.7,78.5 60.6,78.4 61.0,78.8 61.1,78.7 60.7,78.3 59.6,77.9 58.7,80.3 54.6,78.2 50.8,79.8 49.5,79.6 51.2,78.1 48.7,74.4 50.3,73.1 48.0,74.5 48.5,75.3 44.2,75.8 40.5,73.6 45.7,72.4 41.2,72.4 42.4,70.2 40.6,71.9 38.3,70.3 42.8,67.7 43.3,65.2 52.6,64.1 52.9,62.0 51.3,61.5 53.4,60.5 38.4,60.9 36.2,59.1 38.8,58.9 35.0,58.4 33.0,57.5 34.6,57.3 38.0,55.9 40.3,56.0 39.2,55.7 43.7,54.6 45.2,54.6 45.5,54.7 43.9,55.9 45.3,56.2 52.7,55.9 50.3,55.6 48.7,53.5 51.0,55.0 54.9,55.2 36.6,49.1 45.5,46.7 50.3,42.9 49.7,43.4 55.7,42.1 55.0,42.4 56.2,43.3 57.5,42.2 55.2,42.0 65.4,39.5 67.9,40.3 66.1,41.0 66.7,41.5 69.2,40.3 79.9,42.8 102.1,43.6 107.2,45.0 124.6,48.1 122.3,46.4 123.8,46.8 122.7,46.1 124.5,46.2 126.5,45.7 126.4,44.8 127.4,45.4 128.5,45.3 126.9,46.6 140.5,43.6 133.4,45.4 129.2,47.6 130.0,48.0 130.8,48.0 129.5,47.6 145.8,43.2 144.4,42.1 151.5,46.1 153.8,44.0 152.2,43.9 154.4,43.4 155.5,44.9 154.3,45.9 162.7,44.7 183.6,49.0 179.0,50.4 180.2,50.8 189.2,51.2 194.3,50.2 200.0,52.5 198.3,52.9 202.1,55.4 200.6,54.1 202.5,53.9 201.2,51.8 200.0,51.1 200.3,49.9 204.3,49.7 206.5,48.2 197.8,49.4 199.0,48.3 205.0,47.2 209.8,50.1 216.1,51.2 226.8,50.9 226.2,49.9 227.5,51.0 228.9,51.5 230.4,51.2 225.8,49.1 228.2,48.5 232.2,49.2 231.2,50.2 233.6,49.3 232.0,51.8 235.2,53.3 232.1,53.2 233.8,54.6 233.1,53.6 235.5,53.4 234.8,50.0 240.6,48.2 239.4,46.9 237.1,47.8 240.4,45.5 231.7,43.2 233.9,42.2 231.7,41.4 231.9,39.9 237.4,37.6 245.8,43.4 241.9,45.0 249.1,45.6 246.0,45.9 248.8,47.4 248.7,49.1 252.2,46.2 255.5,47.7 256.1,49.2 254.5,50.3 256.9,53.0 265.2,47.0 262.6,46.2 262.3,44.4 274.2,46.8 272.1,47.4 274.3,48.2 270.4,48.8 274.3,51.9 273.6,53.3 268.4,55.4 266.9,53.7 266.3,54.2 265.6,53.4 264.1,53.2 263.3,53.6 267.5,55.9 262.6,54.7 258.9,54.8 261.5,56.0 257.3,58.6 250.9,56.6 245.8,56.6 252.7,58.6 258.5,59.2 255.2,62.3 249.6,62.4 249.4,64.0 239.5,62.2 239.9,63.1 244.2,63.7 242.9,64.2 243.1,64.2 245.1,63.7 246.1,64.4 247.8,64.6 248.3,65.7 243.2,66.4 244.8,67.1 242.7,67.1 242.1,67.9 243.1,68.6 242.4,68.1 241.0,67.9 242.3,68.3 240.0,69.2 240.9,69.8 236.7,73.7 236.1,78.3 238.3,79.1 237.9,80.9 238.4,79.1 241.2,79.3 243.3,83.6 242.0,85.0 248.4,84.0 263.5,89.9 262.7,91.0 271.5,90.6 271.4,97.4 276.6,102.1 275.0,103.4 277.5,102.6 279.6,104.4 278.5,102.9 279.7,101.5 280.5,102.1 280.7,102.9 281.0,103.0 280.4,101.1 282.2,99.6 280.4,93.6 278.4,92.1 283.9,90.1 285.7,88.9 287.4,86.9 287.4,84.4 286.6,82.6 284.8,80.9 281.8,79.6 283.9,76.2 284.5,76.3 284.9,76.6 285.2,76.7 284.7,72.7 282.8,72.8 284.8,70.5 282.9,68.1 284.8,67.2 292.9,68.7 295.4,67.5 301.2,70.2 300.3,70.8 301.2,71.7 305.8,72.8 306.8,71.9 306.6,75.1 302.7,75.1 306.8,75.7 307.1,78.8 304.8,79.2 310.6,79.9 307.3,82.3 311.1,79.8 311.9,81.8 315.6,78.9 316.5,80.5 318.6,78.3 317.9,76.9 319.5,77.3 318.1,75.9 319.5,76.0 319.6,74.5 319.9,74.2 320.9,74.4 319.9,75.4 323.9,77.6 323.8,78.1 322.3,78.2 322.1,78.4 325.4,79.4 323.4,80.6 326.2,80.1 324.1,81.6 326.5,81.0 325.9,81.8 328.1,82.7 326.3,83.2 329.5,84.4 328.0,85.4 328.6,85.9 326.2,85.4 331.4,89.2 332.4,88.5 331.4,91.0 334.0,90.0 334.9,90.6 334.1,91.1 333.6,91.8 335.7,90.3 335.0,91.1 340.7,92.3 334.5,94.0 337.9,93.4 333.0,95.6 330.9,94.7 330.8,95.0 333.2,95.7 332.2,96.4 338.8,93.4 341.2,94.3 340.6,95.9 343.1,94.8 345.2,96.5 344.0,97.2 344.0,97.9 345.1,98.5 343.1,98.5 345.4,99.0 343.9,99.0 345.5,99.7 344.6,100.6 337.2,102.7 333.5,105.9 315.4,105.8 306.5,112.5 304.5,111.8 302.8,111.5 302.6,111.6 306.3,112.6 302.1,116.8 300.3,117.1 297.2,118.6 294.5,120.8 293.4,120.6 294.6,121.3 294.0,121.4 292.5,122.4 295.8,121.0 299.5,117.6 300.4,117.1 300.8,117.3 304.1,116.1 308.8,111.8 317.9,109.0 321.7,111.3 314.3,113.0 319.9,113.5 318.4,115.8 320.0,115.8 320.7,118.5 325.7,120.5 328.0,119.6 330.6,121.5 321.4,123.7 318.1,127.2 316.2,124.2 324.0,121.2 319.6,121.4 321.5,120.0 320.1,119.0 317.4,121.6 313.4,121.6 313.3,123.5 308.9,123.8 307.8,125.7 306.2,125.3 303.5,128.3 302.7,130.8 305.7,132.8 301.7,132.4 301.4,133.8 297.5,134.0 295.5,134.9 295.0,135.5 294.6,134.0 293.7,136.5 294.5,136.7 294.2,138.8 294.3,138.0 294.3,137.9 293.3,139.5 293.1,140.0 293.3,140.1 291.8,141.4 290.1,139.3 290.5,138.7 291.3,138.5 291.6,138.0 290.6,138.6 290.0,139.2 291.5,142.4 290.6,144.3 289.3,144.6 289.3,143.1 288.8,143.6 288.0,142.8 289.4,139.4 287.2,140.4 288.0,144.2 286.0,142.8 285.4,143.1 286.1,142.2 286.1,141.7 285.9,141.5 285.2,143.3 288.2,144.6 287.5,145.4 286.3,144.1 285.9,143.8 285.7,143.8 288.1,147.3 287.7,147.6 287.1,146.8 286.5,146.5 285.3,146.5 287.4,147.9 288.9,147.7 290.2,151.3 289.0,148.4 289.5,150.4 286.9,149.6 289.7,151.2 286.0,152.1 287.9,154.1 284.9,154.5 285.1,155.2 284.6,155.4 284.1,155.9 283.8,156.2 283.5,157.1 275.4,161.5 273.6,165.2 274.3,165.5 273.5,166.8 274.2,169.8 276.3,174.2 276.5,176.1 276.1,173.8 275.4,173.2 275.7,174.6 277.2,178.3 277.2,178.2 276.9,178.1 277.7,179.5 276.7,184.6 274.6,184.6 275.2,184.3 274.0,182.5 273.3,182.2 273.0,182.2 272.2,180.5 272.8,179.8 272.1,180.3 272.3,178.9 270.3,177.4 271.1,176.3 269.9,176.1 270.5,173.5 270.0,172.0 266.6,169.1 262.9,170.5 260.5,167.9 249.3,168.3 251.8,169.3 250.7,170.6 252.7,172.0 251.6,172.8 250.5,171.1 249.5,170.8 249.4,172.3 248.8,171.5 247.5,172.2 244.9,170.0 239.3,169.5 239.2,170.5 236.8,171.4 236.9,171.1 237.5,170.9 237.5,170.8 236.0,170.2 235.7,172.4 231.5,173.4 232.2,174.4 229.1,176.1 229.4,177.8 228.4,177.4 230.2,182.1 228.1,192.6 229.7,195.9 229.4,196.8 229.5,196.0 228.4,194.3 228.7,195.7 230.1,198.8 233.7,204.8 237.6,206.7 245.9,205.7 249.1,197.6 258.8,196.3 256.0,206.5 255.5,204.4 254.5,205.9 255.0,210.3 253.0,213.7 263.9,213.4 269.1,216.5 268.6,217.1 268.5,216.8 268.4,216.9 268.3,217.1 267.0,228.2 271.6,235.4 274.8,236.0 278.8,233.4 280.7,233.6 286.8,238.7 286.3,236.8 289.9,233.9 290.4,230.2 300.8,224.5 302.5,225.7 300.1,227.2 301.2,229.9 299.7,232.8 301.1,235.2 302.7,233.0 301.2,229.7 306.2,227.6 304.9,227.1 305.5,225.3 310.8,230.7 316.0,230.2 319.2,232.1 323.2,230.7 321.6,230.6 321.5,230.1 328.2,229.9 325.2,230.5 325.0,231.9 327.2,233.3 327.2,232.1 330.6,233.6 328.7,236.6 329.8,237.2 332.8,236.5 335.7,238.3 337.6,240.5 337.0,243.6 338.9,242.3 341.0,246.4 341.8,244.7 349.3,245.1 349.5,246.8 352.9,246.5 357.7,250.5 358.9,257.1 361.4,259.9 357.4,263.8 355.7,267.8 353.6,268.6 355.0,268.9 358.8,266.5 358.8,269.7 362.7,269.2 362.6,269.3 362.6,269.4 362.9,269.7 362.2,272.0 364.0,268.6 365.5,268.8 365.3,267.6 366.0,267.3 365.8,266.9 366.1,266.8 366.4,265.9 368.4,266.1 368.6,265.4 374.1,269.1 375.4,268.1 375.5,270.7 376.8,270.8 375.6,273.9 376.6,272.8 377.0,271.4 377.2,272.6 379.4,270.9 382.7,272.5 385.4,273.0 388.9,272.5 396.7,279.0 402.2,281.1 402.9,289.8 394.3,303.3 391.9,303.6 392.4,304.0 391.5,305.6 391.7,307.0 391.4,306.6 391.3,306.7 391.3,319.1 386.2,332.6 383.3,335.7 376.6,335.6 371.2,338.5 366.5,342.1 367.0,342.2 366.1,343.5 366.3,342.9 365.8,342.8 364.6,343.1 365.7,343.8 364.5,344.8 364.6,353.1 359.1,361.0 355.3,364.5 359.5,359.1 357.5,357.7 353.8,367.5 349.6,372.4 339.3,371.8 337.7,369.6 338.7,367.0 338.3,365.4 337.3,371.2 341.1,374.4 342.5,379.5 338.0,384.4 326.7,385.3 326.8,391.8 319.1,391.7 319.5,395.8 322.9,395.6 323.3,397.7 319.6,397.4 321.4,398.5 318.5,400.6 318.0,404.6 312.3,407.9 314.5,411.1 317.4,411.7 315.6,413.8 317.3,414.0 312.3,417.4 311.4,420.5 309.1,419.6 308.3,420.5 310.1,420.9 307.2,423.9 308.4,425.4 307.3,425.4 306.6,425.6 308.4,425.6 310.1,427.8 309.9,428.0 307.7,427.4 303.2,429.0 302.0,432.7 298.7,431.2 300.5,431.5 302.4,429.6 301.7,429.0 298.4,430.1 299.5,430.5 298.2,430.9 299.0,431.6 296.7,430.7 301.4,428.8 297.6,428.3 297.3,430.1 296.0,429.9 296.6,429.5 295.7,429.3 296.6,429.2 297.5,428.4 295.3,429.0 295.8,428.3 295.2,426.9 296.4,427.5 297.2,427.0 297.0,427.5 297.6,427.6 297.8,426.6 298.5,427.5 297.4,428.2 298.5,428.2 298.7,426.1 298.0,425.4 297.0,424.9 298.4,426.1 296.4,425.5 297.4,426.3 296.1,425.7 296.4,427.3 295.7,426.9 295.3,424.1 293.7,423.4 295.0,423.5 295.7,421.8 294.3,423.1 294.4,421.6 292.5,421.1 294.8,421.4 293.5,419.3 295.3,419.6 294.9,417.4 293.3,418.6 294.7,415.5 293.7,415.3 293.6,414.9 293.0,414.5 293.1,414.3 292.7,414.2 296.6,414.2 295.2,412.7 294.7,413.7 292.4,413.3 294.3,413.0 293.0,412.4 294.5,411.9 294.6,411.1 294.1,410.5 291.8,409.3 289.7,410.4 292.3,408.6 292.6,407.4 295.2,409.6 295.8,406.2 297.7,406.1 296.1,404.8 296.9,404.6 298.0,404.0 298.3,403.2 296.4,402.0 297.7,401.1 297.7,396.3 298.8,396.8 298.7,395.3 297.5,395.1 299.2,394.3 299.2,393.4 295.8,394.8 294.6,392.5 296.6,387.3 295.3,380.8 296.6,380.2 301.0,368.8 301.3,354.4 305.4,330.9 304.7,321.5 289.1,309.6 280.6,289.4 274.6,282.3 274.2,277.1 278.5,271.7 278.4,269.9 277.1,272.2 275.2,270.9 275.3,266.9 276.9,265.7 277.6,261.0 281.1,259.6 281.7,256.0 282.4,255.3 283.0,255.8 284.0,255.5 286.0,251.3 284.9,251.0 285.5,250.2 285.2,243.0 282.1,238.3 284.1,238.1 280.4,234.9 278.6,235.8 276.4,237.8 277.7,240.2 275.4,241.0 274.9,238.8 271.7,237.4 269.9,237.6 269.8,238.4 264.6,232.3 263.1,231.3 263.6,233.6 262.0,232.5 262.0,228.9 256.4,223.0 257.3,221.6 246.3,219.8 238.5,212.7 231.8,214.4 212.5,206.1 206.9,200.7 207.8,196.3 205.6,191.9 200.0,185.0 197.9,183.4 196.9,183.5 197.3,183.4 197.7,182.6 196.8,183.4 196.1,183.1 197.0,181.1 188.4,172.7 188.2,171.6 185.9,167.3 185.9,165.7 180.5,163.3 181.9,169.5 186.5,174.3 192.6,187.1 196.0,190.8 194.5,191.8 193.6,189.7 189.8,186.4 189.4,186.7 188.4,185.5 188.8,183.7 187.8,181.2 185.7,179.0 184.3,179.7 180.5,176.5 183.5,176.8 183.2,174.3 178.6,170.2 174.1,159.7 170.7,156.8 164.9,155.1 159.7,145.8 162.7,144.3 158.3,144.4 154.5,137.2 155.5,118.5 156.1,118.9 155.9,118.7 156.8,118.5 157.3,118.8 157.6,118.8 157.8,118.7 157.5,118.8 157.1,118.4 156.4,118.3 155.3,118.4 155.4,117.2 155.5,118.0 155.7,118.1 156.2,117.1 155.3,116.9 155.2,116.4 156.1,116.2 153.5,111.8 159.0,112.5 157.9,115.0 159.6,113.2 158.1,115.7 159.1,115.8 160.2,115.0 160.6,112.9 159.7,110.6 157.7,109.4 157.6,109.0 158.4,108.9 158.7,108.4 157.9,107.6 156.9,108.2 156.9,108.6 155.6,108.2 156.9,107.6 155.8,107.4 156.2,106.4 155.6,106.0 155.7,107.2 153.5,106.8 154.6,105.2 152.6,105.7 153.1,104.9 153.3,103.8 150.8,105.3 150.6,105.0 150.0,105.2 149.2,105.1 151.1,104.3 151.4,103.7 151.0,103.2 149.5,104.6 149.9,104.2 148.6,103.3 145.1,103.0 146.9,102.5 145.1,102.5 145.7,102.1 145.9,101.6 148.1,101.5 148.3,101.3 144.8,101.4 146.8,99.4 148.1,100.5 147.3,97.8 143.4,99.5 143.8,99.0 144.1,97.7 144.4,97.5 141.7,95.5 144.8,96.6 142.2,95.3 142.8,94.0 141.6,94.5 141.7,94.8 141.0,95.3 140.9,96.1 138.6,94.3 140.3,93.3 137.6,93.0 139.0,93.1 137.9,92.1 139.2,92.2 140.3,89.5 138.5,91.0ZM153.3,109.5 151.5,110.1 150.2,108.5 148.5,108.6 149.8,107.8 143.3,104.3 151.5,105.7 152.3,106.9 153.1,107.6 152.8,107.7 153.3,108.3 157.5,111.7 152.3,110.5ZM192.7,34.8 198.2,35.9 200.5,38.9 202.1,38.0 199.6,33.6 206.0,34.3 210.1,39.0 209.5,40.6 219.8,44.5 212.5,44.9 213.4,46.7 217.3,46.5 214.0,47.7 203.9,45.5 197.1,47.9 185.4,48.8 184.6,46.5 177.8,46.1 173.8,44.0 181.9,42.9 187.3,43.3 190.3,42.9 183.4,41.7 173.5,42.0 171.1,40.9 180.4,39.1 169.1,38.4 171.8,35.6 181.7,33.3 183.4,34.1 181.8,35.9 186.1,34.5 191.1,35.4 189.2,36.5 189.6,37.0 195.1,36.3ZM231.9,37.9 227.0,38.0 227.2,39.5 224.3,39.7 214.6,35.1 222.9,33.9 217.7,33.0 221.0,33.2 219.8,31.9 224.5,32.4 230.0,31.9 228.7,33.0 230.1,33.4 226.3,34.5 230.1,35.7 231.8,35.3ZM179.7,33.0 166.0,36.8 165.4,37.9 165.2,39.1 158.9,40.5 150.3,37.8 156.2,32.1 153.5,30.3 173.8,30.6ZM205.5,28.1 182.1,29.3 191.9,27.5 173.1,27.3 180.5,26.0 174.3,26.4 181.0,25.5 175.8,25.4 181.5,24.6 178.0,24.2 180.9,23.5 197.5,26.7 193.4,23.8 197.9,22.4 199.8,24.2 198.6,25.0 201.0,25.1 199.9,25.8 207.2,26.1ZM227.5,27.2 229.0,27.8 220.0,27.1 225.2,26.0 214.9,26.7 214.2,26.3 215.9,25.5 218.7,25.9 219.7,25.7 216.6,23.8 222.4,25.5 223.8,24.6 219.5,23.5 226.5,23.0 228.7,23.6 227.9,25.9 229.8,27.0ZM165.0,25.1 158.2,24.8 169.0,20.9 179.5,21.0 176.7,21.5 178.5,22.1 175.1,24.0 172.1,23.8 172.6,22.5ZM206.6,15.2 222.2,16.5 225.1,18.6 222.4,19.5 219.3,18.2 214.6,17.6 209.8,18.0 208.2,17.2 213.0,16.5ZM277.3,63.5 268.0,62.4 263.1,65.5 261.9,63.5 257.7,63.8 260.6,62.4 260.7,58.4 262.5,56.7 264.1,58.9 272.9,61.2 272.2,62.8ZM235.5,47.5 223.4,46.9 228.0,44.3ZM238.1,35.2 240.4,36.2 235.5,37.7 236.7,37.2 234.3,35.1 234.1,32.4 239.6,30.9 249.5,31.7 244.0,35.4ZM279.6,28.5 245.8,29.4 241.5,24.0 235.0,24.4 236.7,24.1 230.7,22.8 247.4,23.1 248.7,23.6 245.7,23.5 252.2,24.3 245.5,24.3 249.5,24.9 246.8,25.0 246.9,25.6 250.1,25.1 252.9,26.9 274.7,25.8 279.0,26.8 276.5,28.1ZM226.6,17.3 229.3,16.3 236.6,17.7 230.9,19.5ZM238.6,12.0 231.4,11.5 239.5,10.9 234.6,10.0 241.0,8.2 254.1,12.2 256.4,11.3 255.4,12.2 258.4,12.8 257.1,14.0 264.1,14.8 256.5,16.8 255.1,15.7 255.8,17.1 253.3,16.9 253.3,18.3 250.0,16.9 251.5,18.3 244.4,18.2 241.7,17.4 245.4,17.1 238.1,15.7 249.0,14.9 235.4,14.8 233.9,14.2 238.1,13.3 231.1,12.2 237.8,12.6 236.6,12.2ZM294.0,200.0 284.1,201.4 285.6,198.8 283.2,198.6 281.2,195.7 272.7,194.0 272.6,192.4 270.1,192.3 266.6,194.8 264.0,194.9 268.8,191.4 271.6,190.8 274.6,191.3 276.1,190.9 276.6,191.6 278.4,191.7 279.6,193.3 285.1,195.7 284.5,194.8 286.4,196.7 289.7,197.3 289.7,198.6ZM285.4,50.7 288.1,49.2 291.7,49.8 289.1,52.5 286.2,52.6ZM299.2,52.8 292.3,46.8 287.2,48.1 290.0,46.4 280.5,41.8 278.9,42.6 281.1,44.3 261.7,43.9 260.1,42.3 253.0,42.2 251.2,40.5 258.3,40.8 250.4,39.7 249.7,37.9 253.6,33.2 263.6,32.0 259.1,35.4 260.0,37.6 264.3,39.9 263.4,39.9 258.8,40.8 264.4,41.0 264.9,38.7 263.2,38.7 262.3,38.0 261.1,37.7 261.0,37.6 266.2,37.6 262.0,34.9 266.8,35.3 262.6,34.2 267.7,34.6 263.4,33.8 273.5,32.3 277.1,35.3 273.9,36.9 276.4,36.1 275.0,38.0 278.7,37.3 277.3,36.6 278.3,36.1 284.0,38.4 280.9,36.9 286.1,37.2 281.8,36.3 284.4,35.3 291.1,36.1 287.7,38.1 293.8,37.4 290.5,39.1 292.6,38.7 291.5,40.2 295.5,38.4 293.6,39.5 295.7,39.0 294.7,40.6 296.0,39.7 297.1,39.9 296.5,40.1 296.0,40.7 296.2,40.8 298.5,38.7 302.5,39.9 301.5,40.6 299.9,40.5 297.8,41.4 299.5,41.3 298.4,42.0 303.8,40.6 300.1,42.6 302.3,42.3 301.3,43.9 302.8,41.9 305.8,41.2 306.2,41.2 304.3,41.9 304.2,42.4 310.1,42.1 309.8,42.8 306.1,43.4 304.2,44.4 311.6,43.1 313.6,44.8 311.1,44.6 305.5,45.4 314.5,46.0 308.3,45.9 311.7,47.7 309.5,47.5 309.4,47.7 307.5,47.4 307.2,47.5 314.8,48.8 312.8,49.0 311.7,49.1 311.5,49.3 315.6,50.9 316.9,49.7 316.6,51.3 317.2,50.3 318.4,51.5 318.3,50.5 320.1,50.2 319.3,50.4 318.9,51.3 322.5,52.4 320.0,52.2 322.3,52.5 320.5,52.9 320.3,53.3 323.8,52.6 322.9,53.3 322.8,53.4 322.9,53.5 324.5,52.3 322.7,53.9 327.5,53.2 329.8,54.5 325.3,55.4 327.9,56.4 326.9,56.5 325.2,56.0 324.8,56.1 327.0,57.0 325.4,56.8 326.2,57.2 326.0,57.8 323.6,56.7 323.5,59.9 318.0,57.3 321.2,55.4 316.9,56.6 316.8,56.3 317.7,55.9 318.1,55.3 313.7,54.5 311.1,54.9 313.4,56.7 309.7,55.5 308.8,55.9 311.0,56.2 311.0,58.1 313.1,57.6 314.7,60.3 317.5,60.1 317.5,61.2 319.2,61.3 317.6,61.8 320.4,62.7 319.5,63.3 320.7,65.1 320.2,65.0 319.6,63.9 318.6,63.3 320.5,66.2 318.7,65.9 319.0,67.3 308.4,63.5 316.5,69.4 301.7,65.7 299.6,64.5 301.1,64.6 302.1,64.0 298.1,63.2 296.4,60.7 294.7,60.8 295.0,61.3 294.2,61.7 292.6,59.9 292.6,61.6 289.4,60.8 289.6,61.6 286.9,61.8 287.0,62.2 282.5,60.5 285.0,58.1 290.6,60.5 291.1,59.3 289.0,58.6 295.9,58.2 293.1,56.0ZM275.3,32.6 288.7,34.8 279.0,35.3ZM330.3,5.2 307.5,7.1 315.0,7.8 305.0,8.8 321.0,7.9 298.8,11.9 304.2,12.4 302.4,13.2 283.2,14.6 293.1,15.0 293.2,15.5 280.8,15.5 292.7,17.0 287.1,17.2 291.6,17.8 282.7,18.8 284.1,20.1 281.4,21.0 272.4,19.8 274.5,20.9 272.6,21.4 284.1,22.5 274.8,24.7 275.6,23.8 270.2,22.5 271.8,23.7 268.4,22.7 268.9,23.8 265.9,23.0 263.3,24.2 250.9,23.3 259.4,21.4 254.9,19.3 265.4,21.0 268.1,20.9 267.1,20.5 269.5,19.8 271.3,18.6 264.6,20.3 265.5,19.7 262.8,19.4 265.8,19.1 262.0,19.0 266.6,18.3 264.0,18.2 265.0,17.0 262.5,18.5 256.8,18.4 258.5,16.6 271.3,17.0 268.7,16.2 272.9,16.2 273.7,15.5 270.7,16.1 264.6,15.6 265.4,15.2 266.7,15.5 268.2,15.6 268.4,15.5 259.8,13.3 263.2,12.8 259.7,11.6 276.1,13.9 278.5,13.5 268.9,11.5 283.2,10.8 277.9,10.6 287.5,9.9 280.7,9.8 286.8,8.0 263.6,11.0 259.0,10.7 271.2,8.8 256.4,10.5 251.5,9.7 259.2,9.4 264.6,8.5 250.5,9.4 249.0,8.9 257.6,7.9 244.6,7.3 265.0,6.6 258.7,5.6 264.7,4.8 279.9,6.8 270.2,5.0 281.9,4.1 277.3,3.3 290.6,4.3 285.0,3.2 285.7,3.0 320.3,3.4ZM301.6,208.3 293.1,205.8 299.0,205.4 298.1,202.6 296.0,201.9 296.8,201.0 305.7,201.8 310.2,205.2 303.6,205.8ZM319.1,435.1 300.2,435.1 300.0,434.5 308.3,434.5 305.0,432.4 307.4,431.0 304.2,430.9 304.4,429.2 307.2,428.2 312.3,432.7ZM364.0,268.3 359.5,269.2 359.3,264.4 365.6,264.4ZM352.6,117.2 351.2,115.5 349.5,116.6 350.5,114.8 349.8,113.4 345.2,116.6 348.1,114.0 335.0,113.2 338.1,111.3 335.4,111.5 337.7,109.5 337.9,109.4 337.9,109.6 338.3,109.6 338.7,109.9 339.2,109.9 338.3,108.7 339.7,108.4 341.4,103.5 344.7,101.6 346.0,101.7 344.2,102.4 345.2,103.3 342.1,108.1 344.1,106.2 345.9,106.8 344.1,108.5 346.8,108.1 346.2,109.7 351.4,108.9 349.5,111.7 352.8,111.2 350.2,112.3 350.2,113.4 351.2,114.4 353.0,112.4 352.1,114.4 353.8,114.5ZM359.1,60.3 355.2,62.1 357.7,59.6 355.0,60.2 355.5,58.6 354.0,58.6 359.6,57.4 354.2,58.4 353.6,57.1 353.3,57.5 352.0,57.3 356.3,56.7 356.3,56.2 351.5,56.4 361.1,53.4 351.5,56.2 351.0,54.9 354.4,54.8 351.5,54.5 354.9,53.8 350.1,53.0 355.0,52.2 357.8,53.0 360.1,52.8 356.9,52.2 358.0,52.0 352.3,52.3 350.6,52.7 350.3,52.5 354.0,50.9 359.2,51.8 360.6,51.9 360.9,51.7 357.4,51.1 360.4,50.7 358.2,50.3 350.7,51.5 352.3,50.1 353.9,50.4 355.0,50.4 355.4,50.3 351.9,49.6 360.6,50.5 357.1,49.6 358.5,49.6 357.3,49.4 357.9,49.3 357.9,48.9 359.0,48.7 358.8,48.6 354.3,49.6 351.7,49.2 352.5,49.2 354.5,48.6 353.8,48.6 358.7,48.3 358.1,46.7 360.2,47.4 359.2,46.7 360.3,46.7 360.7,46.4 358.0,46.4 360.5,43.9 348.2,41.9 359.3,42.9 359.7,42.3 354.9,40.4 356.5,39.6 354.0,40.3 357.3,39.2 352.8,39.5 356.2,38.9 356.5,38.5 352.0,38.6 353.1,38.2 353.7,37.6 351.8,38.4 351.2,36.5 350.1,39.4 344.7,38.7 347.6,37.9 348.5,37.5 348.9,37.0 346.5,37.9 348.1,36.5 345.4,36.2 349.2,36.1 347.2,36.0 347.8,34.5 345.3,34.3 347.0,33.4 344.3,32.5 345.5,32.3 344.1,30.5 340.8,31.1 343.9,29.6 336.9,27.1 337.8,26.0 330.8,24.6 309.9,24.9 306.6,23.9 311.2,23.0 301.7,21.9 316.5,20.4 297.1,18.3 317.3,15.3 319.9,14.0 319.3,12.5 322.8,12.1 312.4,11.7 330.9,8.9 329.8,6.9 343.2,8.4 334.8,6.3 348.8,5.1 351.2,5.9 350.5,7.6 350.9,7.8 351.5,7.8 352.9,6.2 361.3,7.5 358.1,6.5 362.7,6.5 358.0,4.7 375.9,7.0 377.3,6.8 375.2,6.3 376.7,5.9 376.2,5.4 382.5,5.6 372.9,3.9 389.5,5.0 369.7,3.3 379.5,3.4 374.7,3.0 373.8,2.7 392.7,3.9 391.3,3.2 397.6,2.7 392.0,1.8 414.9,1.2 428.8,2.2 407.1,2.6 409.8,3.0 401.1,3.4 429.9,2.6 431.2,3.1 428.0,3.8 440.8,4.3 408.8,7.0 431.6,6.3 426.7,8.1 441.5,6.6 433.7,10.7 445.3,7.2 447.3,7.5 445.9,8.2 452.4,8.1 457.5,6.8 468.4,7.9 457.2,10.5 452.1,10.3 449.1,10.8 445.9,10.5 442.1,10.8 456.2,11.2 454.3,11.9 445.9,11.7 444.0,12.2 446.6,13.5 445.5,15.1 447.6,15.0 441.7,16.4 439.0,19.8 440.1,20.2 441.8,18.9 446.9,19.8 441.9,20.3 448.5,21.1 448.6,22.8 443.0,22.1 436.8,22.9 445.4,24.7 438.9,25.1 446.3,25.9 445.6,27.8 438.2,26.1 443.0,27.8 437.7,27.8 442.6,28.0 441.3,29.3 447.3,29.9 438.7,29.5 437.6,30.4 439.4,32.5 439.5,31.2 443.6,31.7 442.9,33.1 428.6,31.5 431.4,32.9 423.0,34.1 430.4,34.3 423.9,35.0 429.8,35.1 431.7,35.9 428.0,36.3 439.2,38.5 437.5,39.1 437.6,40.0 439.5,39.2 438.0,40.6 440.3,42.2 435.2,42.5 431.6,39.7 420.5,37.2 424.1,38.5 420.9,39.0 429.4,39.7 422.4,40.4 418.8,42.5 426.9,42.7 420.8,43.8 438.7,43.5 418.4,49.6 417.1,48.9 412.3,50.0 409.8,48.2 411.0,50.4 407.8,51.2 403.6,55.4 400.5,55.1 401.1,56.1 397.0,56.3 396.7,57.2 395.3,56.7 394.8,56.8 396.8,55.5 394.9,55.1 393.1,56.4 393.8,57.6 390.7,57.3 388.3,58.0 389.1,59.3 385.8,59.2 387.9,61.6 384.5,61.9 387.4,63.7 384.8,63.2 386.8,64.3 384.5,64.3 385.1,64.6 385.8,64.9 384.6,64.5 384.1,64.2 383.6,64.4 384.9,65.5 382.8,65.6 384.0,66.4 382.5,66.1 380.1,66.7 382.9,67.8 380.6,67.4 383.0,69.0 379.9,71.1 381.6,71.9 378.9,71.8 381.3,73.1 377.2,73.3 380.3,75.0 377.5,74.1 376.1,75.3 374.5,75.0 375.7,74.7 376.5,73.5 374.5,74.9 376.0,73.0 372.6,73.7 374.3,72.5 371.7,73.0 373.6,72.2 374.4,71.6 373.6,71.4 373.3,72.1 372.8,72.3 372.1,72.4 372.0,72.4 373.3,71.7 373.0,71.1 366.0,72.7 367.5,72.2 365.5,72.2 367.1,72.0 366.9,71.1 363.9,71.0 366.0,70.5 363.1,70.4 365.0,70.2 360.2,67.4 361.9,65.7 360.0,66.5 360.9,65.2 358.1,64.8 360.3,64.6 357.7,64.5 359.7,63.8 356.8,63.7 361.0,62.4 356.2,62.2 358.5,62.1 360.6,61.3 358.8,60.7 362.3,61.7 358.4,58.9ZM479.3,249.9 465.3,240.4 466.2,239.7 463.4,237.9 464.2,236.3 462.3,232.9 456.9,228.0 458.3,226.0 455.7,226.8 455.4,224.8 453.3,224.6 456.5,224.2 456.9,223.9 456.8,223.5 457.2,223.4 457.2,223.3 453.5,224.1 453.7,221.2 454.4,222.1 455.1,221.4 457.4,221.4 457.5,221.4 457.5,221.2 456.8,221.1 455.2,221.4 454.5,221.7 454.1,221.7 454.5,219.1 453.4,220.2 451.3,217.3 454.1,214.1 455.5,207.2 454.1,202.8 454.4,202.7 454.8,202.3 455.0,200.2 454.4,198.7 453.0,197.2 452.5,198.1 459.8,181.4 464.0,176.0 471.5,171.6 474.3,161.4 481.0,156.8 483.5,151.3 494.6,153.5 502.9,149.1 527.1,146.4 528.8,148.3 530.9,147.9 529.1,149.9 531.0,153.0 527.8,156.4 528.7,157.8 542.2,161.9 543.8,165.1 552.7,168.6 555.7,166.9 555.8,162.6 560.3,160.2 570.0,164.6 580.6,166.9 586.4,164.4 589.1,166.1 592.0,166.2 594.6,165.6 596.1,163.9 600.0,155.2 600.6,148.2 591.1,150.5 585.2,147.8 582.4,150.2 579.0,147.8 577.9,148.8 578.1,148.1 576.9,148.6 576.1,148.5 578.7,147.4 575.7,147.6 575.7,144.4 572.9,143.5 575.5,142.9 574.2,142.3 574.8,139.4 572.4,139.7 572.8,138.0 580.6,136.9 583.2,135.8 581.0,134.2 586.8,134.6 592.6,131.7 597.3,131.5 606.5,135.2 611.5,135.2 616.0,132.4 615.1,129.5 601.6,121.8 604.8,121.4 605.4,119.2 607.2,119.0 604.8,117.1 609.1,115.3 597.2,119.0 598.2,118.2 597.7,117.6 596.7,118.7 598.1,121.2 600.8,120.9 601.8,121.3 594.3,124.3 590.2,121.1 593.6,119.7 593.4,118.8 588.3,118.3 587.5,117.4 589.9,117.8 590.7,117.2 588.2,115.3 588.6,117.2 587.3,116.7 582.3,119.8 582.3,122.9 580.2,122.5 579.3,127.2 576.3,130.3 580.5,134.9 576.5,135.0 572.7,137.9 574.4,136.0 567.8,135.1 565.8,135.9 567.8,137.6 564.8,137.4 565.8,138.3 562.7,136.6 564.8,140.6 562.6,141.7 566.9,145.0 565.5,144.2 563.9,144.6 564.4,145.6 565.3,146.0 563.1,145.8 564.4,149.3 563.0,148.1 562.5,149.4 558.7,144.5 564.5,143.9 558.6,143.3 558.6,142.7 558.0,141.8 557.6,141.8 558.8,141.2 553.6,136.7 554.4,132.4 546.9,127.4 545.7,126.9 544.3,127.1 541.2,122.0 540.4,121.4 539.8,121.3 538.6,123.1 538.4,120.5 536.4,120.0 534.4,120.7 533.8,121.4 534.4,124.8 540.9,131.5 544.8,132.0 544.4,133.5 551.4,137.6 546.8,136.8 545.8,138.8 547.8,141.1 544.7,144.5 543.4,144.3 545.0,141.5 543.4,137.8 530.9,130.6 528.1,125.5 524.3,124.2 517.2,128.5 514.0,126.9 509.0,128.0 508.8,132.3 501.9,135.6 499.1,139.6 500.7,142.0 494.1,148.3 487.7,148.4 484.4,150.6 481.0,146.6 475.0,147.4 476.1,143.0 474.3,142.3 474.7,142.3 475.2,141.9 475.7,140.9 473.6,141.8 476.2,135.7 476.0,130.7 474.4,128.2 478.7,126.2 494.7,127.6 497.0,120.6 498.5,122.7 498.6,122.4 496.9,118.3 494.1,116.6 495.2,115.4 487.9,113.6 486.9,112.8 488.4,112.0 486.8,111.2 496.2,110.9 494.6,107.6 496.9,108.7 501.1,108.4 504.6,106.1 504.8,103.7 511.9,102.7 509.6,101.8 511.9,102.1 511.1,101.7 511.7,101.7 511.2,101.1 510.7,101.0 515.5,96.3 523.6,96.2 524.1,94.5 525.8,94.6 526.6,95.4 527.3,95.6 523.9,93.2 525.0,92.5 522.5,87.5 522.8,85.6 524.3,86.3 525.2,85.3 525.2,86.1 525.9,86.2 525.6,84.9 527.5,84.5 525.3,84.5 524.1,84.9 523.4,85.7 523.8,86.0 522.9,85.7 523.9,84.3 529.6,82.4 527.2,85.9 530.5,86.5 526.6,88.8 526.2,91.6 527.3,92.6 531.8,94.4 536.2,92.8 536.4,93.3 537.4,93.8 538.4,93.8 538.2,94.0 538.6,94.3 538.4,94.5 538.4,94.6 540.5,95.4 538.2,93.7 549.7,91.6 553.8,93.0 558.6,88.7 557.0,91.1 559.0,91.2 558.3,86.1 560.4,82.9 567.8,83.9 568.2,80.5 565.9,80.5 565.2,77.8 583.9,75.6 579.7,73.0 574.1,73.3 563.6,75.9 564.1,74.2 559.5,73.5 560.3,70.5 558.5,67.2 559.7,65.2 561.1,65.4 562.0,65.0 570.7,59.7 568.6,56.8 562.9,56.8 559.1,58.6 560.1,59.2 558.4,60.1 560.0,61.4 557.4,63.4 548.2,67.5 547.7,73.1 549.9,73.4 552.0,76.0 553.0,76.0 550.0,77.2 550.3,77.4 550.6,77.4 551.3,77.1 551.8,77.4 550.8,77.4 549.7,78.9 549.1,77.9 544.9,79.6 547.1,80.0 545.6,80.1 546.4,83.2 544.0,87.6 543.3,87.2 540.9,87.3 539.4,89.8 535.6,89.8 536.3,88.8 534.6,86.9 535.9,86.1 532.5,82.5 533.0,80.5 531.2,80.5 531.8,78.5 529.8,77.8 529.7,75.6 528.6,78.3 522.6,81.3 515.5,79.6 515.4,78.3 515.9,78.9 517.3,79.0 518.4,78.3 516.3,78.2 518.2,76.7 515.3,77.6 514.4,76.7 519.7,73.7 515.9,75.3 515.9,74.1 514.3,74.2 515.7,74.0 515.9,73.8 516.0,73.1 513.9,72.0 519.7,72.6 521.4,71.4 514.4,71.8 515.6,71.0 513.7,70.9 516.1,70.7 513.9,69.8 515.0,69.3 516.4,69.9 518.9,69.4 518.0,69.6 516.6,69.3 515.1,69.2 514.3,69.4 515.0,69.0 514.1,68.5 517.7,68.8 516.5,68.3 518.6,67.6 519.3,68.7 519.5,68.7 519.8,68.7 520.0,68.7 520.6,68.3 518.9,67.5 517.3,67.6 518.5,67.5 517.4,67.2 522.6,66.9 521.3,66.5 520.3,66.7 519.4,66.8 519.3,66.7 520.1,65.9 520.8,66.2 522.4,66.1 522.7,66.5 523.7,67.0 522.6,66.0 521.9,65.9 522.5,65.6 523.1,66.3 524.2,66.5 522.7,65.5 524.8,65.2 524.1,64.6 525.3,65.0 526.2,64.7 526.9,63.9 527.3,64.9 530.3,64.4 531.9,62.7 526.5,63.5 528.3,63.0 529.1,61.4 531.2,61.7 534.0,59.8 531.2,60.1 533.9,59.6 533.9,59.5 535.1,59.2 535.9,58.6 534.0,58.9 535.5,58.2 534.3,57.7 535.2,56.7 536.6,56.9 536.2,56.2 535.2,56.3 538.4,56.0 539.3,55.4 536.2,55.9 538.9,54.0 537.6,53.6 543.7,52.8 539.8,52.6 544.2,51.6 541.0,50.8 544.1,50.5 544.6,50.2 544.1,50.0 543.9,50.1 543.3,50.1 543.2,50.0 542.8,50.2 542.4,50.1 544.4,49.4 544.6,50.1 545.0,50.3 545.1,50.6 545.8,50.8 544.7,49.3 549.6,49.0 545.7,48.6 549.1,48.1 547.9,47.8 549.4,47.9 548.4,47.4 550.4,46.6 550.4,45.6 554.1,46.4 552.6,45.1 556.4,44.0 555.4,46.2 559.1,43.9 561.4,44.7 559.8,43.0 560.8,43.5 563.8,43.3 561.9,43.8 564.8,44.1 568.3,40.9 572.0,41.2 569.9,43.7 578.3,40.5 576.8,42.0 578.6,41.7 577.8,43.7 580.0,41.2 586.3,42.8 579.4,43.4 581.9,45.0 589.0,44.0 592.0,44.8 589.4,45.7 593.1,45.7 593.2,46.4 591.8,46.8 591.7,47.2 599.9,46.5 613.9,51.2 614.4,53.9 607.1,56.3 595.8,54.8 591.5,53.0 590.0,52.8 588.5,52.9 596.8,56.8 595.3,58.4 596.5,61.0 604.0,63.4 605.6,61.8 601.2,59.9 612.5,61.1 612.5,60.3 610.4,58.0 617.2,54.8 622.7,56.9 623.7,53.6 621.6,52.5 623.4,50.0 620.2,48.1 629.3,49.8 624.8,52.2 628.9,54.1 636.4,51.3 635.0,50.4 645.6,49.1 645.2,48.3 648.4,47.3 650.3,47.1 651.6,47.1 648.9,47.4 649.8,48.9 647.8,49.4 652.3,49.7 663.6,47.1 665.8,49.2 669.4,47.4 667.1,45.3 669.2,44.3 678.1,45.3 689.7,49.6 692.3,47.2 689.2,45.3 686.2,44.9 685.6,45.3 687.0,41.6 685.1,40.6 689.9,38.7 692.6,34.7 698.8,34.8 702.3,35.4 699.5,39.3 702.3,41.2 701.6,47.3 704.3,48.4 704.6,48.8 698.1,53.5 698.8,54.4 696.4,54.9 695.3,54.5 696.3,54.2 696.5,54.1 695.3,54.3 694.2,53.7 691.6,53.9 694.2,55.2 700.2,55.7 707.6,51.2 707.3,47.8 712.8,47.2 714.8,48.6 714.1,50.9 715.8,51.6 719.6,51.6 715.3,51.0 717.1,49.3 715.7,47.3 704.9,46.6 704.2,44.7 706.4,41.9 702.8,39.4 708.2,37.3 707.6,35.1 710.3,35.9 709.1,39.6 713.7,40.6 717.8,41.1 719.6,41.0 719.7,40.7 711.1,37.9 717.0,38.0 714.9,37.3 718.0,36.4 731.3,38.5 728.0,42.2 728.7,43.3 730.3,40.8 729.6,43.4 731.0,43.7 732.7,42.4 730.9,40.4 732.3,38.8 724.2,35.9 723.6,32.7 741.9,31.8 738.3,33.0 738.4,33.5 741.1,34.5 738.5,33.1 742.1,32.6 743.5,31.7 738.6,30.3 742.4,30.3 741.1,29.6 738.2,29.4 741.5,29.5 743.9,28.2 741.6,27.8 744.3,27.9 761.6,25.3 757.9,25.2 760.2,24.7 767.9,25.5 774.5,24.3 776.6,25.8 777.4,24.8 774.6,23.5 784.0,23.9 780.2,22.3 789.1,19.7 795.3,20.8 789.3,21.7 798.6,22.2 795.7,23.5 808.4,22.7 816.4,25.6 812.0,25.6 815.9,27.0 797.6,32.6 791.9,35.3 808.1,32.3 804.3,32.1 805.6,31.3 813.4,31.4 815.1,32.6 814.3,33.1 815.3,34.2 814.2,35.0 814.4,35.4 814.9,35.6 816.9,35.8 814.3,35.1 816.8,33.4 815.2,32.9 829.0,32.7 832.6,34.6 840.9,35.1 839.8,34.7 845.4,32.0 859.6,34.4 856.4,34.8 855.9,35.2 858.9,35.6 856.9,35.4 855.3,35.6 859.7,37.3 854.6,36.3 864.0,41.6 868.7,37.8 874.1,40.0 889.0,39.3 887.0,37.8 889.4,37.0 886.4,36.9 892.0,35.8 890.9,34.8 908.1,36.7 905.5,38.1 906.5,37.3 904.5,36.9 902.5,38.7 905.7,38.3 908.9,36.6 915.6,37.2 916.8,38.1 913.4,38.7 923.7,41.4 942.3,41.3 944.7,43.0 943.8,44.7 947.0,45.0 947.1,46.7 948.4,47.1 946.7,48.6 948.8,47.3 949.2,45.5 955.6,44.6 966.1,44.6 974.0,47.9 975.4,46.9 972.7,45.1 973.9,44.7 973.6,43.5 989.2,44.3 996.6,45.8 999.7,47.0 999.7,59.4 996.0,60.9 991.5,59.4 989.7,59.4 992.5,60.2 989.0,59.7 984.6,60.6 993.0,60.4 998.8,67.1 997.4,68.1 991.6,66.3 992.4,67.2 979.8,70.8 973.0,75.6 970.0,73.3 961.8,75.8 962.1,73.7 957.9,76.0 954.5,75.2 950.0,81.3 953.7,82.5 952.2,85.5 953.4,85.6 953.8,87.3 951.1,86.7 949.3,89.3 950.3,91.8 944.6,93.6 944.6,97.0 940.1,97.2 939.7,100.5 935.2,104.0 932.1,90.1 935.4,82.4 939.8,81.7 949.8,74.0 954.9,72.5 955.9,68.2 960.1,67.6 953.9,67.2 953.7,70.1 944.9,73.5 945.7,72.1 943.8,71.4 945.4,69.2 936.2,70.1 928.4,75.7 928.2,77.0 931.1,77.9 920.4,79.0 923.1,77.8 914.9,76.0 913.7,77.7 897.7,77.3 875.5,91.4 880.1,92.1 879.9,94.8 880.7,93.7 882.6,93.1 881.5,95.6 888.2,93.2 892.8,96.4 890.9,96.9 893.2,99.9 890.8,102.6 889.4,111.5 875.4,127.1 869.9,129.6 866.2,127.6 860.5,132.5 860.3,135.5 854.2,138.9 853.9,140.6 859.5,147.3 858.3,153.6 857.2,153.1 854.8,153.8 853.7,155.5 853.5,154.5 852.2,155.1 851.4,156.0 851.8,154.4 850.7,153.4 852.4,150.4 851.3,148.3 850.4,148.2 851.4,147.3 852.4,148.3 852.9,147.5 851.9,144.9 846.3,144.0 849.0,142.4 847.6,141.8 848.5,139.4 845.5,137.8 842.3,138.7 836.6,142.1 838.7,140.0 836.7,139.5 839.7,136.5 836.6,135.2 830.4,140.8 827.0,140.9 827.0,143.2 830.4,144.0 831.0,146.9 835.4,144.9 840.8,146.2 840.3,147.8 833.6,149.9 831.1,153.8 838.7,164.0 832.3,162.1 832.2,162.6 833.4,163.3 835.4,163.2 838.8,166.6 835.6,168.5 835.3,168.2 834.7,168.2 834.5,168.2 834.4,168.6 834.0,168.5 833.7,168.8 837.2,168.4 838.1,169.6 838.7,169.8 839.2,169.8 837.3,171.1 838.7,170.6 838.9,171.8 836.5,173.1 837.8,174.9 836.6,174.5 836.0,175.8 834.9,175.4 833.7,180.0 832.2,179.5 833.2,180.9 830.8,181.5 831.2,182.1 831.5,182.2 832.5,182.0 832.4,184.0 831.4,183.2 829.5,186.6 828.2,186.1 827.2,186.8 828.1,187.5 823.7,190.1 823.6,191.6 818.6,192.1 817.5,193.7 816.2,191.0 815.0,191.1 814.5,191.7 815.2,194.1 814.3,192.7 813.6,195.0 806.6,196.3 806.0,198.2 807.0,199.3 806.3,200.0 804.4,195.3 803.2,196.4 801.3,194.7 796.3,197.6 793.4,204.2 802.6,215.7 804.1,223.9 803.3,223.9 802.8,228.0 798.0,231.0 797.2,230.0 796.5,230.1 795.6,231.2 796.2,232.3 795.3,231.4 796.4,232.5 796.3,232.7 794.8,231.5 795.9,233.6 793.9,232.2 795.0,234.2 791.3,236.7 791.7,231.9 788.5,230.0 787.8,230.6 787.6,228.6 786.5,229.4 786.3,226.8 784.2,224.6 780.2,223.9 780.5,221.2 777.7,221.8 775.7,234.5 777.4,234.4 779.0,241.1 786.4,246.7 789.5,259.4 788.8,258.4 787.5,259.6 781.4,254.6 781.6,254.2 781.4,253.3 779.3,250.0 779.6,248.9 778.1,243.1 774.0,237.3 773.0,237.8 774.7,226.9 771.5,211.6 769.1,208.8 768.6,211.6 767.1,211.0 765.0,214.3 764.9,212.9 763.5,214.0 763.9,212.6 762.7,213.6 763.0,213.0 763.1,211.7 761.8,213.5 762.8,208.5 761.3,202.7 760.9,204.4 759.7,202.9 760.7,203.2 760.9,203.0 761.1,202.8 760.4,201.1 758.7,200.5 758.7,201.3 758.5,199.1 758.1,200.4 757.7,200.2 755.3,193.2 754.1,191.7 752.6,192.7 751.7,189.5 750.7,189.9 751.2,190.4 751.7,190.6 751.3,191.2 751.3,191.3 751.4,191.7 751.5,191.7 751.3,191.8 751.0,192.2 751.7,193.4 751.1,193.6 750.6,195.2 750.0,193.0 748.9,195.5 749.0,193.5 748.4,195.4 747.3,194.1 746.5,195.9 746.3,193.9 745.2,195.9 745.0,194.0 744.2,193.2 744.9,194.3 741.4,196.7 740.1,200.8 736.9,201.5 728.6,211.6 723.0,214.3 721.8,231.3 719.2,233.9 720.4,234.4 720.7,234.8 717.8,235.0 715.3,238.2 712.6,235.6 704.0,213.2 701.8,201.3 702.5,193.7 701.1,193.4 700.4,193.7 700.0,197.3 695.7,198.2 691.5,193.6 694.9,192.8 695.8,191.1 691.3,191.4 690.0,189.9 691.2,188.7 687.4,188.6 687.6,188.1 686.5,186.3 686.8,185.9 684.5,183.3 671.5,185.1 660.5,183.1 657.8,178.4 655.9,178.4 652.2,180.4 649.2,179.8 642.8,175.9 639.0,168.8 633.2,169.1 633.3,170.0 633.8,170.9 632.5,171.4 635.6,176.9 639.3,179.9 641.0,186.0 641.6,182.1 643.3,182.4 642.4,187.3 644.2,188.4 650.3,187.8 651.6,186.9 651.8,185.9 653.7,184.5 654.3,183.4 655.4,182.7 656.1,181.2 656.9,180.9 657.3,186.7 663.2,189.7 666.1,193.8 660.7,200.0 660.7,203.9 654.0,207.6 652.9,210.2 645.9,212.0 645.1,214.6 635.2,219.5 622.1,224.1 620.1,222.1 617.5,208.8 608.8,197.3 606.8,189.0 604.0,187.1 603.5,184.6 597.8,175.6 596.0,175.4 597.2,170.9 595.1,176.6 590.5,169.4 590.6,172.7 597.6,186.7 599.4,188.6 599.1,191.5 602.5,194.3 604.0,204.4 607.2,206.9 610.3,216.2 610.8,214.9 614.4,217.7 620.4,224.4 618.2,227.5 619.9,227.1 623.9,231.0 641.1,226.0 642.5,226.5 641.7,230.8 642.8,230.8 633.2,249.6 613.5,269.7 608.9,278.3 607.7,282.6 609.9,285.5 609.4,291.5 610.3,295.1 612.9,297.1 612.7,312.2 608.5,316.9 602.3,319.7 597.6,325.4 596.9,325.9 596.2,325.1 596.0,325.0 595.9,325.1 598.8,333.2 598.6,339.2 590.2,345.1 591.5,345.4 590.0,353.1 583.4,361.8 571.4,370.4 562.7,370.3 555.6,372.9 551.2,371.3 549.6,366.6 550.5,363.1 542.5,349.3 540.3,334.3 532.5,318.6 534.8,305.7 538.3,300.5 536.1,292.1 537.2,289.8 534.1,282.8 536.6,282.0 535.7,281.8 534.4,282.4 524.2,265.4 525.0,266.3 526.0,262.5 526.4,263.3 527.8,263.0 525.8,261.9 527.4,260.2 526.0,259.9 527.1,250.6 525.6,251.1 522.7,247.9 523.0,249.3 519.6,248.7 519.1,249.8 518.8,248.5 518.7,248.4 519.1,249.9 516.5,250.0 514.7,245.0 514.0,245.5 509.4,243.4 510.5,242.8 494.2,248.7 491.3,246.7ZM631.8,128.6 637.6,136.0 639.5,136.5 640.0,137.4 637.5,137.6 635.9,140.8 636.3,145.4 644.2,148.8 650.0,148.0 650.0,141.5 647.7,140.6 649.3,139.6 646.5,136.5 647.0,134.7 649.2,136.1 652.1,134.8 649.1,131.3 647.1,131.8 646.9,134.8 645.6,131.5 646.5,129.6 642.4,128.2 639.5,124.3 643.2,123.9 641.6,122.7 642.8,121.2 647.9,121.3 646.5,120.7 647.4,116.4 642.2,115.7 637.0,117.4 635.3,119.8 631.6,120.0 629.7,124.1 631.7,127.1 632.1,125.9 632.5,125.9ZM482.2,99.5 471.8,101.7 473.4,100.8 471.0,99.8 475.7,98.3 472.4,98.7 475.3,96.6 471.7,96.0 473.4,94.6 471.9,93.4 476.4,93.5 477.4,92.1 475.6,92.0 479.5,89.8 483.1,90.3 484.9,92.6 482.3,94.1 483.4,97.4ZM437.1,62.9 440.2,60.7 433.2,60.0 439.7,58.2 431.8,58.0 435.3,57.5 433.7,56.9 435.5,57.0 433.9,56.4 434.8,55.8 437.9,56.8 435.8,55.1 440.7,56.4 439.5,57.2 441.4,59.1 443.9,56.1 449.8,57.6 449.2,55.9 459.5,55.3 457.8,56.1 462.5,59.4 458.7,61.9 457.0,61.5 453.3,63.4 452.9,63.0 450.3,63.6 450.1,64.3 449.1,64.2 449.5,64.4ZM523.3,140.5 522.8,135.0 526.5,134.5 526.6,140.7ZM499.9,95.5 500.0,97.6 504.6,98.0 504.4,100.2 501.1,102.1 503.8,103.1 490.4,104.6 489.9,106.0 484.2,106.5 488.3,102.9 491.6,102.9 493.4,101.1 485.4,101.2 489.0,98.7 486.8,97.9 488.4,96.6 491.5,95.9 492.0,96.4 492.5,96.2 492.2,93.4 489.9,92.5 491.6,91.1 485.8,91.5 486.8,87.2 484.0,90.1 486.1,85.6 482.7,85.7 485.0,84.4 483.9,82.1 485.9,82.1 484.9,81.3 486.1,79.6 491.6,79.6 487.7,82.9 495.1,83.2 490.8,86.7 492.6,87.1 489.3,87.5 495.5,89.2 500.4,95.4 499.2,95.0 498.2,95.0 498.0,95.1ZM542.0,148.5 534.7,144.3 543.5,143.5ZM552.8,17.4 545.4,23.3 543.1,22.4 545.9,22.0 538.6,20.3 545.1,20.6 540.9,19.9 547.6,19.5 547.2,19.0 538.8,19.7 537.7,18.7 539.8,18.9 548.0,17.5 542.7,16.2 536.1,18.2 534.3,17.3 536.7,17.1 531.5,15.8 534.7,16.0 532.5,15.5 533.7,14.7 529.7,14.0 538.3,12.9 534.6,13.9 539.0,14.9 540.4,13.1 545.8,15.9 543.5,13.3 545.3,12.3 550.3,13.4 549.0,14.5 551.0,13.7 552.6,15.2 559.8,16.2ZM558.0,20.5 560.2,19.1 558.3,18.4 567.8,19.4 564.5,21.1ZM570.5,14.6 557.8,14.5 554.5,13.8 562.1,13.2 549.4,12.1 555.1,11.9 554.6,11.0 561.9,12.6 563.3,10.9 564.9,11.2 564.2,11.3 564.9,11.5 564.0,11.8 563.9,12.0 564.2,12.2 575.7,12.2ZM624.5,343.1 621.4,340.2 620.1,333.4 623.5,326.3 622.0,318.5 623.5,314.4 629.1,313.7 631.8,309.6 631.7,311.0 633.3,309.9 633.1,306.3 635.5,305.6 636.8,301.1 640.2,312.0 639.4,313.7 637.9,312.4 638.4,316.4 630.9,341.8ZM647.0,35.9 645.5,35.4 649.3,33.6 656.8,33.8 653.1,36.2 654.4,37.0 653.4,37.9 660.1,41.6 648.7,41.4 650.7,40.4 648.5,40.0 649.9,39.3 642.8,38.4ZM722.1,243.3 721.4,237.8 721.7,238.5 722.4,233.5 723.9,233.9 722.0,232.9 722.9,232.7 724.5,234.5 725.4,236.9 726.0,236.9 727.5,241.6 724.2,244.9ZM655.7,27.6 669.7,24.2 691.8,22.9 661.6,29.6 663.1,30.6 657.1,31.7 660.0,32.4 657.6,32.4 659.0,33.1 657.6,33.7 649.0,32.1 658.3,29.2 655.0,28.8 657.4,28.4ZM776.1,16.2 757.9,13.9 763.8,12.2 778.0,13.2 775.1,14.8 777.6,15.9ZM755.9,11.6 759.2,11.7 754.0,11.6 765.4,8.7 764.2,8.6 766.0,8.5 772.1,10.3 769.8,10.5 770.0,11.8 762.6,12.1 760.3,12.6ZM814.6,289.6 792.3,284.8 794.7,282.1 801.0,283.2 802.6,285.1 806.6,285.5 808.4,283.7 812.7,285.1 813.2,287.2 814.3,287.8 817.9,288.0 817.7,290.3 818.4,291.0ZM794.6,273.0 793.7,282.1 792.4,280.7 790.4,280.9 790.4,282.2 784.2,276.1 775.4,262.8 774.4,258.1 771.5,256.4 764.5,246.1 770.9,247.1 772.7,250.7 780.4,257.9 780.7,256.4 781.7,258.2 783.7,259.2 783.9,260.4 784.5,261.1 786.3,262.0 784.5,262.8 788.1,262.7 786.9,264.4 787.1,265.8 789.9,266.8 791.3,270.3 790.4,272.3 793.4,271.1ZM808.4,202.0 806.3,205.0 805.7,205.5 805.7,205.9 804.9,205.9 804.5,206.6 803.2,206.2 801.8,203.1 807.4,200.3ZM776.2,18.6 784.2,14.3 786.5,14.7 784.4,16.2 788.4,15.2 792.8,17.0ZM836.9,269.3 839.5,275.0 841.4,277.4 838.1,278.8 835.8,274.6 836.2,272.0 833.9,272.9 834.6,281.2 831.7,281.1 832.4,276.1 829.9,272.3 833.0,266.2 832.3,263.6 834.1,260.5 834.9,261.1 835.9,259.3 844.3,261.0 847.7,258.3 845.3,262.3 833.7,263.0 835.2,268.0 842.9,265.8ZM822.8,269.2 822.1,274.9 818.5,276.7 817.7,273.7 815.6,274.4 814.0,272.8 810.8,274.8 810.4,272.2 806.3,273.0 805.7,267.7 804.9,266.3 803.5,266.3 802.4,261.0 804.6,257.0 805.4,258.3 809.4,259.3 808.4,258.7 809.6,255.2 813.9,253.7 816.7,249.1 820.4,248.2 824.4,241.5 824.4,242.9 825.4,241.6 825.8,242.8 827.0,243.3 826.3,245.2 831.3,246.8 828.2,248.3 829.3,249.9 826.8,249.7 826.0,250.5 827.1,252.2 826.3,251.7 825.1,252.3 830.6,260.5 827.5,260.1 826.7,266.0ZM844.7,224.0 840.4,219.8 840.5,222.2 838.1,219.8 835.1,220.2 836.1,217.9 833.6,217.1 832.7,213.6 832.8,212.2 833.7,213.2 834.5,212.9 835.0,205.4 839.8,205.9 840.4,209.9 837.2,215.7 838.7,219.7 839.5,219.9 840.8,218.6 842.0,220.5 844.3,220.3 843.1,220.9ZM835.7,194.9 833.8,189.0 837.8,184.3 838.6,186.4ZM847.6,290.7 853.6,290.0 843.0,296.1 843.5,293.8ZM854.4,258.1 855.7,256.7 855.0,261.1 857.6,258.7 856.1,261.2 858.1,262.9 855.2,262.6 856.8,266.4 854.6,264.3ZM849.1,244.9 844.6,243.5 845.1,240.4 843.6,239.1 838.6,241.1 842.8,236.2 843.6,238.6 848.7,235.3 848.5,232.8 850.6,234.4 851.7,240.8 850.6,243.9 849.6,240.6 849.1,240.8 848.3,242.7ZM917.5,375.7 916.6,381.3 910.4,382.8 906.2,385.1 906.7,386.4 904.1,383.6 903.5,383.6 902.6,384.4 901.9,383.9 902.6,382.4 898.7,385.5 893.2,384.2 888.3,380.5 885.9,375.2 888.0,377.3 887.1,374.6 883.6,375.4 884.9,372.7 883.6,370.7 882.6,373.8 880.1,374.2 881.8,373.2 883.1,369.1 882.7,365.6 877.7,373.4 875.3,372.1 876.4,372.2 875.7,370.3 871.3,364.3 864.3,362.4 850.0,364.9 843.1,370.1 833.4,370.0 827.6,373.8 822.2,372.9 819.5,371.1 819.4,368.8 820.5,369.1 821.4,368.0 821.4,363.3 814.3,345.6 816.4,346.7 815.1,344.3 815.3,343.6 817.3,346.2 815.0,340.2 815.7,334.4 816.7,332.2 817.7,334.1 824.4,328.0 836.5,324.8 841.4,315.1 843.3,318.8 844.3,316.4 843.3,314.3 844.1,315.1 844.2,314.5 845.1,315.0 845.5,314.9 845.8,315.0 846.8,315.1 847.0,315.1 845.6,314.8 845.5,312.3 847.7,312.3 846.8,311.1 848.4,311.1 847.6,309.8 848.9,308.2 849.8,309.5 850.2,307.2 853.9,307.3 856.2,309.8 855.9,310.2 855.6,312.2 856.4,311.9 856.1,310.8 856.8,310.8 857.0,309.9 860.4,311.2 861.1,309.8 859.4,308.6 862.7,302.5 868.8,301.7 868.6,300.2 868.0,299.6 866.9,299.7 866.0,299.1 866.6,298.5 867.2,299.4 867.6,298.5 868.5,299.7 870.9,300.8 875.6,302.2 877.5,300.5 877.8,302.7 878.5,302.6 878.3,301.8 879.3,300.9 880.5,302.3 877.5,305.4 876.2,310.4 879.8,313.6 886.1,316.6 886.8,317.9 890.3,318.9 892.9,314.0 894.5,303.5 893.3,302.9 896.0,297.1 899.4,308.8 901.4,308.0 903.7,310.5 903.9,315.2 906.5,323.1 913.3,327.1 915.7,334.2 918.5,333.7 918.9,337.4 921.0,339.2 921.6,339.0 925.1,345.1 925.6,345.0 925.1,348.9 926.8,353.5 925.2,361.1ZM889.1,288.9 885.9,289.6 886.4,287.3 885.2,286.2 886.5,286.3 886.8,286.0 884.9,285.4 886.6,285.5 884.3,281.4 872.2,275.7 871.8,272.8 869.2,276.4 868.9,273.9 866.6,272.3 871.3,272.1 872.1,270.2 867.5,270.7 866.6,268.4 863.8,268.1 864.6,266.2 867.9,264.7 872.2,265.9 872.7,270.9 875.3,274.1 882.9,268.2 901.4,275.6 905.0,278.7 904.9,280.8 910.6,283.5 908.2,285.4 912.7,292.0 919.1,295.7 917.3,297.2 910.3,295.3 905.8,289.0 901.5,287.1 899.0,286.9 899.9,288.6 898.2,288.4 899.0,289.4 896.4,289.5 895.9,289.7 895.4,289.2 895.0,289.2 894.9,289.4 898.3,291.1 896.3,292.9 895.0,292.3 892.0,292.5ZM863.4,275.7 855.1,273.5 859.8,272.3 862.7,273.4ZM866.9,160.2 862.9,166.3 863.3,164.1 862.7,165.8 861.4,165.0 862.8,160.7 861.8,159.4 862.1,161.1 860.4,161.4 859.9,158.9 863.0,157.1 865.7,157.9ZM870.7,158.8 869.5,160.9 866.7,158.9 869.3,156.5 869.8,157.1 874.0,156.1 872.7,159.3ZM876.1,158.2 875.9,154.7 867.7,155.7 867.3,156.1 867.1,157.4 866.8,157.6 863.5,156.0 869.7,151.9 878.0,151.7 879.9,146.4 881.5,145.9 881.2,146.6 880.4,146.7 880.2,147.2 881.5,148.2 887.3,143.9 888.5,136.2 893.0,133.6 894.6,139.5 891.5,144.2 891.3,151.6 888.5,154.1 889.2,152.0 888.2,151.7 885.7,155.0 885.6,153.4 884.0,155.0 880.6,155.1 880.1,153.5 879.2,154.8 880.3,156.1ZM909.3,398.1 908.1,400.4 905.6,400.3 902.0,391.1 902.1,391.4 903.1,391.7 903.5,391.4 906.2,392.7 907.2,392.8 911.7,391.7 912.1,396.0 911.6,395.2 910.8,397.1 911.1,399.2ZM916.7,283.3 912.1,280.9 916.3,280.9 917.0,279.3 917.1,281.0 919.2,280.8 921.3,279.0 920.9,276.7 923.4,277.2 922.5,280.7ZM898.1,131.1 890.3,130.0 892.2,132.4 889.0,133.5 888.5,129.8 889.9,127.6 892.8,127.7 893.5,121.0 899.2,125.2 902.1,125.8 903.7,124.4 903.0,126.2 903.5,127.6 905.1,127.5ZM896.3,92.8 897.8,101.9 902.1,110.9 900.2,109.0 897.9,108.6 899.1,108.8 897.2,109.4 896.0,113.7 899.0,118.1 898.4,119.2 896.2,117.0 894.7,119.5 895.2,103.2 893.4,100.8 893.8,96.1 896.4,95.6 895.2,93.2 896.0,93.4ZM897.3,26.4 894.5,26.2 896.3,28.0 899.2,28.4 886.2,29.3 880.2,27.1 881.7,27.1 881.8,25.3 884.5,24.9 884.8,24.5 886.2,24.4 890.1,26.2 892.5,24.5 903.9,26.6 900.0,28.2 895.8,27.1ZM974.4,406.7 969.5,410.1 962.4,407.9 967.7,401.8 974.6,398.0 979.2,391.0 979.6,390.7 980.5,390.7 980.8,393.2 984.2,392.2 983.2,393.1 983.9,394.9 979.8,399.4 980.8,401.2 976.0,402.5ZM989.1,392.7 985.0,393.0 986.6,389.4 982.7,386.9 985.0,385.4 985.9,379.9 984.7,379.8 984.8,377.3 983.1,376.1 983.6,377.8 979.7,371.6 984.3,374.0 985.2,379.4 987.8,380.5 987.1,378.2 987.6,378.1 988.9,381.7 992.1,382.9 996.0,381.9 994.1,386.9 991.8,386.6Z"; // Simplified Natural Earth public-domain coastline.
let trState = null;
const trNum = n => String(n + 1).padStart(2, "0");
const trCount = n => String(n).padStart(2, "0");
const trEscape = s => String(s).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));
const trClamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const trMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
const trPlane = '<path d="M-16 0 -4 -2 4 -13 8 -13 4 -2 15 0 4 2 8 13 4 13 -4 2Z"/>';
const trTopography = (cls, flip = false) => {
  const contour = "M-40 213 C31 182 47 104 123 94 C188 85 184 27 254 14 C320 2 350 34 412 -25 L455 -60";
  const lines = Array.from({length:13}, (_,i) =>
    '<path d="'+contour+'" transform="translate('+(-i*4)+' '+(i*14-84)+')"/>'
  ).join("");
  return '<svg class="tr-contours '+cls+'" viewBox="0 0 430 300" aria-hidden="true" '+
    (flip ? 'style="transform:rotate(180deg)"' : '')+
    '><g fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">'+lines+'</g></svg>';
};
const trHeroLines = () =>
  trTopography("tr-contours--top") + trTopography("tr-contours--bottom", true) +
  '<svg class="tr-flight" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">'+
  '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 9" vector-effect="non-scaling-stroke">'+
  '<path d="M-25 410 C110 248 189 321 318 228 S522 102 665 151"/>'+
  '<path d="M815 132 C1027 192 1170 259 1465 109"/></g>'+
  '<g fill="currentColor"><g transform="translate(242 273) rotate(-25)">'+trPlane+'</g>'+
  '<circle cx="1102" cy="216" r="4"/></g></svg>';
const trCompass = () =>
  '<svg class="tr-compass" viewBox="0 0 100 100" aria-hidden="true">'+
  '<circle cx="50" cy="50" r="47" fill="rgba(255,255,255,.55)" stroke="#7faac5" stroke-width="1.2"/>'+
  '<circle cx="50" cy="50" r="39" fill="none" stroke="#9fc3d8" stroke-width="1" stroke-dasharray="1 3"/>'+
  '<path d="M50 15 56 44 85 50 56 56 50 85 44 56 15 50 44 44Z" fill="#d1e9f6" stroke="#5796bd" stroke-width=".8"/>'+
  '<path d="M50 15 56 44 50 50 44 44Z" fill="#0284c7"/>'+
  '<path d="M50 50 56 56 50 85 44 56Z" fill="#69a9cc"/>'+
  '<path d="M50 50 56 44 85 50 56 56Z" fill="#f2b744"/>'+
  '<circle cx="50" cy="50" r="3.2" fill="#0f527a"/>'+
  '<g fill="#487b9c" font-size="7" font-family="monospace" text-anchor="middle">'+
  '<text x="50" y="10">N</text><text x="94" y="53">E</text><text x="50" y="97">S</text><text x="6" y="53">W</text></g></svg>';
const trWorld = () =>
  '<svg class="tr-world" viewBox="0 0 1000 455" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
  '<path class="tr-map-land" d="'+trWorldPath+'" fill="#89bedc" fill-rule="evenodd" opacity=".44"/>'+
  '<g fill="none" stroke="#5b9fc4" stroke-width="1.2" stroke-dasharray="4 6" opacity=".75">'+
  '<path d="M125 228 Q265 82 443 182"/><path d="M486 181 Q675 71 865 206"/>'+
  '<path d="M276 314 Q394 245 486 181"/></g>'+
  '<g fill="#559ac0" opacity=".8"><circle cx="125" cy="228" r="3"/><circle cx="865" cy="206" r="3"/>'+
  '<g transform="translate(318 137) rotate(-9) scale(.7)">'+trPlane+'</g>'+
  '<g transform="translate(718 139) rotate(13) scale(.7)">'+trPlane+'</g></g></svg>';
function trTitle(a) { return a.t || TRAVEL_TITLES[a.i] || "Travel Poster " + trNum(a.i); }
function trFrame(a, eager) {
  const src = trEscape(a.src);
  return '<span class="tr-frame"><img '+(eager ? 'src="'+src+'" loading="eager"' : 'data-src="'+src+'" loading="lazy"')+
    ' alt="" decoding="async" draggable="false"></span>';
}
function trHeroCard(a, side) {
  const tag = side === "center" ? "" : '<span class="tr-tag" aria-hidden="true"><span>SERIES</span><strong>'+trNum(a.i)+'</strong></span>';
  return '<button type="button" class="tr-hero-card tr-hero-card--'+side+'" data-tr-open="'+a.i+
    '" aria-label="View '+trEscape(trTitle(a))+'"><span class="tr-hero-tilt">'+trFrame(a, true)+'</span>'+tag+'</button>';
}
function trSlide(a) {
  return '<button type="button" class="tr-slide" data-tr-slide="'+a.i+'" tabindex="-1" aria-label="View '+
    trEscape(trTitle(a))+'">'+trFrame(a, false)+'<span class="tr-caption">['+trNum(a.i)+' // '+trEscape(trTitle(a))+']</span></button>';
}
const TRAVEL_BILLBOARD_CSS = ".travel-showcase .tr-billboard{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;padding:clamp(28px,4vw,48px) 24px clamp(12px,2vw,20px);text-align:center;background:linear-gradient(180deg,#e9f4fc 0%,#dfeef9 58%,#eef6fc 100%);}"+
".travel-showcase .tr-bb-rig{position:relative;width:min(1080px,100%);display:flex;flex-direction:column;align-items:center;}"+
".travel-showcase .tr-bb-lamps{display:flex;justify-content:space-around;width:86%;padding:0 12px;margin-bottom:-4px;position:relative;z-index:4;pointer-events:none;}"+
".travel-showcase .tr-bb-lamp{position:relative;width:36px;height:14px;background:linear-gradient(180deg,#334150,#18212b);border-radius:6px 6px 2px 2px;box-shadow:0 4px 10px rgba(0,0,0,.35);}"+
".travel-showcase .tr-bb-lamp::before{content:'';position:absolute;left:50%;top:100%;transform:translateX(-50%);width:4px;height:10px;background:#1d2732;}"+
".travel-showcase .tr-bb-lamp::after{content:'';position:absolute;left:50%;top:100%;transform:translateX(-50%);width:150px;height:78px;background:radial-gradient(ellipse at 50% 0%,rgba(255,250,226,.52) 0%,rgba(255,250,226,.14) 44%,transparent 75%);pointer-events:none;}"+
".travel-showcase .tr-billboard-frame{position:relative;margin:0;width:100%;padding:14px;background:linear-gradient(145deg,#252e38 0%,#141a21 48%,#2b3540 100%);border:2px solid #0e1318;border-radius:6px;box-shadow:0 28px 54px -18px rgba(10,28,48,.62),inset 0 1px 0 rgba(255,255,255,.16);z-index:2;}"+
".travel-showcase .tr-billboard-frame::after{content:'';position:absolute;inset:14px;box-shadow:inset 0 12px 24px rgba(0,0,0,.22);pointer-events:none;}"+
".travel-showcase .tr-billboard-frame img{display:block;width:100%;height:auto;border-radius:2px;}"+
".travel-showcase .tr-bb-catwalk{width:96%;height:11px;background:repeating-linear-gradient(90deg,#1c242d 0 14px,#313d4a 14px 17px);border-top:2px solid #0e1318;border-bottom:2px solid #0e1318;box-shadow:0 6px 12px rgba(10,24,40,.35);z-index:2;}"+
".travel-showcase .tr-bb-pillars{display:flex;justify-content:space-between;width:54%;position:relative;z-index:1;}"+
".travel-showcase .tr-bb-pillar{width:28px;height:68px;background:linear-gradient(90deg,#161d25 0%,#3c4856 36%,#242d37 68%,#10151b 100%);box-shadow:inset 0 8px 14px rgba(0,0,0,.55),0 10px 18px rgba(10,24,40,.28);border-radius:0 0 3px 3px;}"+
".travel-showcase .tr-bb-shadow{width:70%;height:14px;margin-top:-6px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(14,34,56,.34) 0%,rgba(14,34,56,0) 72%);}"+
".travel-showcase .tr-billboard-caption{margin:6px 0 0;font-size:11px;letter-spacing:.14em;opacity:.72;}";
const TRAVEL_SCREENS_CSS = ".travel-showcase .tr-screens{position:relative;padding:clamp(22px,3.2vw,38px) clamp(18px,4vw,48px) clamp(40px,5vw,64px);}"+
".travel-showcase .tr-screens-stage{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(22px,3vw,42px);align-items:center;max-width:1240px;margin:22px auto 0;}"+
".travel-showcase .tr-screen{margin:0;position:relative;display:flex;flex-direction:column;align-items:center;transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .55s ease;}"+
".travel-showcase .tr-screen:hover{transform:translateY(-8px) scale(1.02);}"+
".travel-showcase .tr-screen-a img{display:block;width:100%;height:auto;border-radius:16px;box-shadow:0 26px 52px -20px rgba(14,40,70,.48);}"+
".travel-showcase .tr-screen-b img{display:block;width:100%;height:auto;border-radius:0;box-shadow:none;filter:drop-shadow(0 26px 32px rgba(14,38,68,.34));animation:trLaptopFloat 5.6s ease-in-out infinite;}"+
".travel-showcase .tr-screen figcaption{margin-top:14px;font-size:12px;letter-spacing:.14em;opacity:.76;text-align:center;}"+
"@keyframes trLaptopFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}"+
".travel-showcase .tr-anim-reveal{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .75s cubic-bezier(.22,1,.36,1);}"+
".travel-showcase .tr-anim-reveal.is-in{opacity:1;transform:translateY(0);}"+
".travel-showcase .tr-compass{animation:trCompassDrift 18s linear infinite;}"+
"@keyframes trCompassDrift{0%{transform:rotate(0deg)}50%{transform:rotate(18deg)}100%{transform:rotate(0deg)}}"+
".travel-showcase .tr-outro-actions{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:center;margin-top:22px;}"+
"@media (max-width:780px){.travel-showcase .tr-screens-stage{grid-template-columns:minmax(0,1fr);gap:28px;}}";
function trScreens(items) {
  const [a,b]=items;
  const fig=(it,cls)=>'<figure class="tr-screen '+cls+'"><img src="'+trEscape(it.src)+'" alt="'+trEscape(it.alt)+'" loading="lazy" decoding="async" draggable="false"><figcaption class="tr-mono">'+trEscape(it.tag)+'</figcaption></figure>';
  return '<section class="tr-section tr-screens" aria-label="Digital campaign screens"><p class="tr-mono tr-eyebrow">[ 04 // DIGITAL SCREENS ]</p><div class="tr-screens-stage">'+fig(a,'tr-screen-a')+fig(b,'tr-screen-b')+'</div></section>';
}
function trMarkup(plates) {
  const ticker = "★ TRAVEL POSTER DESIGN • CAMPAIGN ARCHIVE • VISUAL EXPLORATION • CURATED COLLECTION ★";
  const group = '<span class="tr-ticker-group">'+Array.from({length:4}, () =>
    '<span class="tr-ticker-item">'+ticker+'</span>').join("")+'</span>';
  return '<style>'+TRAVEL_CSS+TRAVEL_BILLBOARD_CSS+TRAVEL_SCREENS_CSS+'</style><div class="tr-page">'+
    '<button type="button" class="tr-exit" data-x data-tr-exit aria-label="Close Travel showcase" title="Return to portfolio">×</button>'+
    '<section class="tr-section tr-hero" aria-labelledby="tr-hero-title">'+trHeroLines()+
    '<div class="tr-hero-head"><p class="tr-mono tr-eyebrow">01 // TRAVEL POSTER COLLECTION</p>'+
    '<h1 class="tr-display" id="tr-hero-title"><span>THE EXPEDITION</span><span>POSTER ARCHIVE</span></h1>'+
    '<p class="tr-mono tr-count">[ '+trCount(plates.length)+' POSTERS // TRAVEL SERIES ]</p></div>'+
    '<div class="tr-hero-stage">'+
    plates.slice(0,3).map((a,i)=>trHeroCard(a,["left","center","right"][i] || "center")).join("")+
    '</div><div class="tr-hero-bottom"><span class="tr-mono tr-series">VISUAL DESIGN // TRAVEL SERIES</span>'+trCompass()+'</div>'+
    '<button type="button" class="tr-scroll tr-mono" data-tr-explore>SCROLL TO EXPLORE <span class="tr-scroll-arrow" aria-hidden="true">↓</span></button></section>'+
    '<div class="tr-ticker" aria-label="'+ticker+'"><div class="tr-ticker-track tr-mono" aria-hidden="true">'+group+group+'</div></div>'+
    '<section class="tr-section tr-gallery" aria-labelledby="tr-gallery-title"><div class="tr-gallery-sticky"><div class="tr-gallery-head">'+
    '<p class="tr-mono tr-eyebrow">[ 02 // POSTER ARCHIVE ]</p><h2 class="tr-display" id="tr-gallery-title">CHASING HORIZONS</h2>'+
    '<p class="tr-mono tr-subtitle">SCROLL, DRAG OR SWIPE TO EXPLORE THE TRAVEL POSTER SERIES</p></div>'+
    '<div class="tr-carousel" role="region" aria-label="Travel poster carousel">'+
    '<div class="tr-stage" tabindex="0" aria-label="Poster carousel. Use left and right arrow keys to move.">'+plates.map(trSlide).join("")+'</div>'+
    '<div class="tr-controls"><button type="button" class="tr-control tr-mono" data-tr-prev>‹ PREV</button>'+
    '<label class="tr-scrub"><span class="tr-mono">[ '+trNum(0)+' ]</span>'+
    '<input type="range" class="tr-range" min="0" max="'+Math.max(0,plates.length-1)+'" value="0" step="1" aria-label="Poster position">'+
    '<span class="tr-mono">[ '+trCount(plates.length)+' ]</span></label>'+
    '<button type="button" class="tr-control tr-mono" data-tr-next>NEXT ›</button></div>'+
    '<p class="tr-mono tr-counter" data-tr-counter aria-live="polite" aria-atomic="true"></p></div></div></section>'+
    (plates.billboard ? '<section class="tr-section tr-billboard" aria-label="Travel campaign billboard"><p class="tr-mono tr-eyebrow">[ 03 // HIGHWAY BILLBOARD ]</p>'+
    '<div class="tr-bb-rig"><div class="tr-bb-lamps" aria-hidden="true"><i class="tr-bb-lamp"></i><i class="tr-bb-lamp"></i><i class="tr-bb-lamp"></i><i class="tr-bb-lamp"></i></div>'+
    '<figure class="tr-billboard-frame"><img src="'+trEscape(plates.billboard.src)+'" alt="'+trEscape(trTitle(plates.billboard))+'" loading="lazy" decoding="async" draggable="false"></figure>'+
    '<div class="tr-bb-catwalk" aria-hidden="true"></div><div class="tr-bb-pillars" aria-hidden="true"><span class="tr-bb-pillar"></span><span class="tr-bb-pillar"></span></div><div class="tr-bb-shadow" aria-hidden="true"></div></div>'+
    '<p class="tr-mono tr-billboard-caption">['+trTitle(plates.billboard)+']</p></section>' : '')+
    (plates.screens ? trScreens(plates.screens) : '')+'<section class="tr-section tr-outro" aria-labelledby="tr-outro-title">'+trWorld()+
    '<div class="tr-outro-content"><p class="tr-mono tr-eyebrow">[ 05 // END OF ARCHIVE ]</p>'+
    '<h2 class="tr-display" id="tr-outro-title"><span>END OF THE JOURNEY</span><span>TRAVEL POSTER SERIES</span></h2>'+
    '<div class="tr-outro-actions"><button type="button" class="tr-ticket" data-tr-top><span class="tr-ticket-mark" aria-hidden="true"></span>'+
    '<span class="tr-ticket-label tr-mono">RETURN TO TOP ↑</span></button>'+
    '<button type="button" class="tr-ticket" data-camp-go="3"><span class="tr-ticket-mark" aria-hidden="true"></span>'+
    '<span class="tr-ticket-label tr-mono">NEXT · CAFE EXHIBITION →</span></button></div></div></section></div>';
}
function openTravelArchive(plates) {
  if (!plates.length) return;
  if (trState) closeTravelArchive();
  const previous = document.activeElement;
  const overflow = document.body.style.overflow;
  const controller = new AbortController();
  const s = trState = {
    plates, previous, overflow, controller, position:0, target:0, velocity:0,
    frame:0, tiltFrame:0, lastTime:0, active:-1, modal:null, drag:null, suppressUntil:0,
    stage:null, step:180, width:0, slideWidth:0, face:null, visible:[]
  };
  // A private font family is registered only while this view is open.
  if (typeof FontFace !== "undefined" && document.fonts) {
    try {
      s.face = new FontFace("Travel Archive Condensed", "url("+TRAVEL_FONT+")", {weight:"700",style:"normal",display:"swap"});
      document.fonts.add(s.face);
      s.face.load().catch(()=>{});
    } catch (_) { s.face = null; }
  }
  document.body.style.overflow = "hidden";
  r.onscroll = null; // The shared exhibition may have left a scroll handler.
  r.className = "travel-showcase";
  r.setAttribute("aria-label", "Travel poster design showcase");
  r.innerHTML = trMarkup(plates);
  host.style.display = "flex";
  r.scrollTop = 0;
  s.galleryTrack = $(".tr-gallery");
  s.barH = 0;
  s.stage = $(".tr-stage");
  s.slides = all(".tr-slide");
  s.range = $(".tr-range");
  s.counter = $("[data-tr-counter]");
  s.prev = $("[data-tr-prev]");
  s.next = $("[data-tr-next]");
  const on = (target, name, fn, opts={}) => target.addEventListener(name, fn, {...opts, signal:controller.signal});
  const resize = () => {
    if (trState !== s) return;
    const barH = r.querySelector(".camp-top-switcher")?.offsetHeight || 0;
    s.barH = barH;
    const stickyH = Math.max(500, r.clientHeight - barH);
    const trackDist = Math.max(1800, (s.plates.length - 1) * 195);
    if (s.galleryTrack) {
      s.galleryTrack.style.setProperty("--tr-bar-h", barH + "px");
      s.galleryTrack.style.setProperty("--tr-sticky-h", stickyH + "px");
      s.galleryTrack.style.setProperty("--tr-track-dist", trackDist + "px");
    }
    s.width = s.stage.clientWidth || window.innerWidth || 800;
    s.tiltCard = null;
    s.slideWidth = s.slides[0]?.offsetWidth || Math.min(210, s.width * .17);
    s.step = Math.max(85, Math.min(s.width * .28, s.slideWidth * .92));
    trSyncFromScroll(s);
    trRender(s);
  };
  if (typeof ResizeObserver !== "undefined") {
    s.observer = new ResizeObserver(resize);
    s.observer.observe(s.stage);
    s.observer.observe(r);
  } else on(window, "resize", resize);
  on(r, "click", trClick, {capture:true});
  on(r, "keydown", trKey);
  on($(".tr-carousel"), "wheel", e => trWheel(s, e), {passive:false});
  on(s.range, "input", () => trGo(s, Number(s.range.value), true));
  on(s.stage, "pointerdown", e => trPointerDown(s, e));
  on(window, "pointermove", e => trPointerMove(s, e), {passive:false});
  on(window, "pointerup", e => trPointerUp(s, e));
  on(window, "pointercancel", e => trPointerUp(s, e, true));
  on(r, "pointermove", e => trTilt(s, e));
  on(r, "scroll", () => { s.tiltCard=null; trSyncFromScroll(s); }, {passive:true});
  requestAnimationFrame(resize);
  on(r, "pointerout", e => {
    const card = e.target instanceof Element ? e.target.closest(".tr-hero-card") : null;
    if (card && !card.contains(e.relatedTarget)) {
      if (s.tiltFrame) cancelAnimationFrame(s.tiltFrame);
      s.tiltFrame=0; s.tiltCard=null;
      card.style.removeProperty("--tr-rx"); card.style.removeProperty("--tr-ry");
    }
  });
  if ("IntersectionObserver" in window && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    const trObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); trObs.unobserve(e.target); }
    }), { root: r, threshold: 0.12 });
    r.querySelectorAll(".tr-gallery-head, .tr-billboard-frame, .tr-screen, .tr-outro-content").forEach(el => {
      el.classList.add("tr-anim-reveal"); trObs.observe(el);
    });
  }
  resize();
  $(".tr-exit").focus({preventScroll:true});
}
function trRender(s) {
  const active = trClamp(Math.round(s.position), 0, s.plates.length-1);
  for (let i=0; i<s.slides.length; i++) {
    const el=s.slides[i], d=i-s.position, a=Math.abs(d), sign=Math.sign(d);
    const visible = a < 3.75;
    if (s.visible[i] !== visible) {
      s.visible[i]=visible;
      el.style.visibility = visible ? "visible" : "hidden";
      el.style.pointerEvents = visible ? "auto" : "none";
      el.style.willChange = visible ? "transform, opacity" : "auto";
      el.setAttribute("aria-hidden", String(!visible));
    }
    if (!visible) continue;
    const x = d*s.step;
    const y = Math.min(a*a*3.2, 40);
    const z = -Math.min(a*48, 180);
    const rot = -sign*Math.min(a*12, 30);
    const scale = 1-Math.min(a*.075, .25);
    const opacity = trClamp((3.75-a)/.65, 0, 1);
    el.style.transform = "translate(-50%, -50%) translate3d("+x.toFixed(2)+"px,"+y.toFixed(2)+"px,"+z.toFixed(2)+"px) rotateY("+rot.toFixed(2)+"deg) scale("+scale.toFixed(3)+")";
    el.style.opacity = String(opacity);
    el.style.zIndex = String(100-Math.round(a*18));
    const img=el.querySelector("img[data-src]");
    if (img && a < 3.5) { img.src=img.dataset.src; img.removeAttribute("data-src"); }
  }
  if (active !== s.active) {
    s.active=active;
    s.slides.forEach((el,i) => {
      if (i===active) { el.setAttribute("aria-current","true"); el.tabIndex=0; }
      else { el.removeAttribute("aria-current"); el.tabIndex=-1; }
    });
    s.counter.textContent = trNum(active)+" // "+trCount(s.plates.length)+" • ACTIVE";
    s.prev.disabled = active===0;
    s.next.disabled = active===s.plates.length-1;
    s.range.value=String(active);
    s.range.setAttribute("aria-valuetext", trNum(active)+" of "+s.plates.length+" — "+trTitle(s.plates[active]));
  }
  s.range.style.setProperty("--tr-progress", (s.position/Math.max(1,s.plates.length-1)*100).toFixed(2)+"%");
}
function trTrackMetrics(s) {
  const track = s.galleryTrack;
  if (!track) return null;
  const barH = r.querySelector(".camp-top-switcher")?.offsetHeight || s.barH || 0;
  s.barH = barH;
  const stickyH = Math.max(460, r.clientHeight - barH);
  const maxScroll = Math.max(0, track.offsetHeight - stickyH);
  const top = r.scrollTop + track.getBoundingClientRect().top - r.getBoundingClientRect().top - barH;
  return { top, maxScroll, barH, stickyH };
}
function trSyncFromScroll(s) {
  if (!s || trState !== s || s.modal || s.drag || !s.galleryTrack) return;
  const m = trTrackMetrics(s);
  if (!m || m.maxScroll < 40) return;
  const raw = (r.scrollTop - m.top) / m.maxScroll;
  const prog = trClamp(raw, 0, 1);
  const nextTarget = prog * Math.max(0, s.plates.length - 1);
  if (Math.abs(nextTarget - s.target) > 0.0005) {
    s.target = nextTarget;
    if (trMotion()) {
      s.position = s.target; s.velocity = 0; trRender(s);
    } else if (!s.frame) {
      s.lastTime = 0; s.frame = requestAnimationFrame(trTick);
    }
  }
}
function trWheel(s,e) {
  if (s.modal) return;
  // Vertical mouse wheel natively scrolls the sticky track (scrubs posters 01->17, then continues to Section 03!).
  // Horizontal trackpad swipes also advance the same sticky track smoothly.
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.15 && s.galleryTrack) {
    const m = trTrackMetrics(s);
    if (m && m.maxScroll > 40) {
      e.preventDefault();
      r.scrollTop = trClamp(r.scrollTop + e.deltaX * 1.6, m.top, m.top + m.maxScroll);
    }
  }
}
function trTick(time) {
  const s=trState;
  if (!s) return;
  const dt=Math.min(.04, Math.max(.001, (time-(s.lastTime || time-16))/1000));
  s.lastTime=time;
  s.velocity += (s.target-s.position)*210*dt;
  s.velocity *= Math.exp(-22*dt);
  s.position += s.velocity*dt;
  if (s.position<0 || s.position>s.plates.length-1) {
    s.position=trClamp(s.position,0,s.plates.length-1); s.velocity=0;
  }
  trRender(s);
  if (Math.abs(s.target-s.position)<.001 && Math.abs(s.velocity)<.015) {
    s.position=s.target; s.velocity=0; s.frame=0; s.lastTime=0; trRender(s);
  } else s.frame=requestAnimationFrame(trTick);
}
function trGo(s, index, instant = false) {
  if (trState!==s) return;
  const idx = trClamp(Math.round(index), 0, s.plates.length-1);
  s.target = idx;
  const m = trTrackMetrics(s);
  if (m && m.maxScroll > 40) {
    const destTop = m.top + (idx / Math.max(1, s.plates.length - 1)) * m.maxScroll;
    r.scrollTo({ top: destTop, behavior: (instant || trMotion()) ? "auto" : "smooth" });
  }
  if (trMotion()) {
    if (s.frame) cancelAnimationFrame(s.frame);
    s.frame=0; s.lastTime=0; s.position=s.target; s.velocity=0; trRender(s);
  } else if (!s.frame) { s.lastTime=0; s.frame=requestAnimationFrame(trTick); }
}
function trPointerDown(s,e) {
  if (e.isPrimary===false || (e.pointerType==="mouse" && e.button!==0) || s.modal) return;
  if (s.frame) cancelAnimationFrame(s.frame);
  s.frame=0; s.lastTime=0; s.velocity=0;
  s.drag={id:e.pointerId, x:e.clientX, y:e.clientY, start:s.position,
    lastX:e.clientX, lastTime:performance.now(), speed:0, moving:false};
}
function trPointerMove(s,e) {
  const d=s.drag;
  if (!d || e.pointerId!==d.id) return;
  const dx=e.clientX-d.x, dy=e.clientY-d.y;
  if (!d.moving) {
    if (Math.abs(dy)>10 && Math.abs(dy)>Math.abs(dx)) { s.drag=null; trGo(s,Math.round(s.position)); return; }
    if (Math.abs(dx)<8 || Math.abs(dx)<Math.abs(dy)) return;
    d.moving=true; s.stage.classList.add("tr-dragging");
    try { s.stage.setPointerCapture(e.pointerId); } catch (_) {}
  }
  if (e.cancelable) e.preventDefault();
  const now=performance.now(), elapsed=Math.max(8,now-d.lastTime);
  d.speed=(d.lastX-e.clientX)/s.step*1000/elapsed;
  d.lastX=e.clientX; d.lastTime=now;
  s.position=trClamp(d.start-dx/s.step,0,s.plates.length-1);
  s.target=Math.round(s.position); trRender(s);
}
function trPointerUp(s,e,cancelled=false) {
  const d=s.drag;
  if (!d || e.pointerId!==d.id) return;
  s.drag=null; s.stage.classList.remove("tr-dragging");
  try { if (s.stage.hasPointerCapture(e.pointerId)) s.stage.releasePointerCapture(e.pointerId); } catch (_) {}
  if (d.moving) {
    s.suppressUntil=performance.now()+300;
    const speed=performance.now()-d.lastTime>100 ? 0 : trClamp(d.speed,-7,7);
    trGo(s,Math.round(s.position+(cancelled?0:speed*.12)),true);
  } else trGo(s,Math.round(s.position),true);
}
function trTilt(s,e) {
  if (trMotion() || e.pointerType==="touch" || s.drag) return;
  const card=e.target instanceof Element ? e.target.closest(".tr-hero-card") : null;
  if (!card) return;
  if (s.tiltCard!==card) { s.tiltCard=card; s.tiltRect=card.getBoundingClientRect(); }
  const rect=s.tiltRect;
  const rx=trClamp((e.clientY-rect.top)/rect.height-.5,-.5,.5)*-9;
  const ry=trClamp((e.clientX-rect.left)/rect.width-.5,-.5,.5)*9;
  if (s.tiltFrame) cancelAnimationFrame(s.tiltFrame);
  s.tiltFrame=requestAnimationFrame(()=>{
    card.style.setProperty("--tr-rx", rx.toFixed(2)+"deg");
    card.style.setProperty("--tr-ry", ry.toFixed(2)+"deg"); s.tiltFrame=0;
  });
}
function trOpenLight(s,index,origin) {
  if (s.modal) return;
  const page=$(".tr-page");
  s.lightFocus=origin || r.getRootNode().activeElement;
  s.lightIndex=trClamp(index,0,s.plates.length-1);
  s.lightFromSlide=!!origin?.closest(".tr-slide");
  const modal=document.createElement("div");
  modal.className="tr-lightbox"; modal.setAttribute("role","dialog");
  modal.setAttribute("aria-modal","true"); modal.setAttribute("aria-label","Travel poster preview");
  modal.innerHTML='<div class="tr-light-head"><button type="button" class="tr-light-back" data-tr-light-close>← Back to Travel</button><span class="tr-mono">[ POSTER PREVIEW ]</span>'+
    '<button type="button" class="tr-light-close" data-tr-light-close aria-label="Close poster preview">×</button></div>'+
    '<div class="tr-light-image"><img alt="" draggable="false"></div>'+
    '<div class="tr-light-foot"><button type="button" class="tr-light-nav" data-tr-light-prev aria-label="Previous poster">←</button>'+
    '<div class="tr-light-label tr-mono" data-tr-light-label aria-live="polite"></div>'+
    '<button type="button" class="tr-light-nav" data-tr-light-next aria-label="Next poster">→</button></div>';
  s.modal=modal; page.inert=true; r.style.overflowY="hidden"; r.appendChild(modal);
  trLightUpdate(s);
  modal.querySelector("[data-tr-light-close]").focus({preventScroll:true});
}
function trLightUpdate(s) {
  const a=s.plates[s.lightIndex], img=s.modal.querySelector("img");
  img.src=a.src; img.alt=trTitle(a)+" — original travel poster";
  s.modal.querySelector("[data-tr-light-label]").textContent="["+trNum(a.i)+" // "+trTitle(a)+"]";
}
function trLightStep(s,delta) {
  s.lightIndex=(s.lightIndex+delta+s.plates.length)%s.plates.length;
  trLightUpdate(s);
}
function trCloseLight(s) {
  if (!s.modal) return;
  s.modal.remove(); s.modal=null;
  const page=$(".tr-page"); if (page) page.inert=false;
  r.style.overflowY="";
  if (s.lightFromSlide) {
    if (s.frame) cancelAnimationFrame(s.frame);
    s.frame=0; s.lastTime=0; s.velocity=0; s.position=s.target=s.lightIndex; trRender(s);
    s.slides[s.lightIndex]?.focus({preventScroll:true});
  } else if (s.lightFocus?.isConnected) s.lightFocus.focus({preventScroll:true});
}
function trScrollTo(target) {
  const barH = r.querySelector(".camp-top-switcher")?.offsetHeight || 0;
  const top = target ? Math.max(0, r.scrollTop + target.getBoundingClientRect().top - r.getBoundingClientRect().top - barH) : 0;
  r.scrollTo({top,behavior:trMotion()?"auto":"smooth"});
}
function trClick(e) {
  const s=trState, el=e.target instanceof Element ? e.target : null;
  if (!s || !el) return;
  if (el.closest("[data-tr-exit]")) { closeTravelArchive(); return; }
  if (s.modal) {
    if (el===s.modal || el.closest("[data-tr-light-close]")) { trCloseLight(s); return; }
    if (el.closest("[data-tr-light-prev]")) { trLightStep(s,-1); return; }
    if (el.closest("[data-tr-light-next]")) { trLightStep(s,1); return; }
    return;
  }
  if (el.closest("[data-tr-explore]")) { trScrollTo($(".tr-gallery")); return; }
  if (el.closest("[data-tr-top]")) { trScrollTo(null); return; }
  if (el.closest("[data-tr-prev]")) { trGo(s,Math.round(s.position)-1); return; }
  if (el.closest("[data-tr-next]")) { trGo(s,Math.round(s.position)+1); return; }
  const hero=el.closest("[data-tr-open]");
  if (hero) { trOpenLight(s,Number(hero.dataset.trOpen),hero); return; }
  const slide=el.closest("[data-tr-slide]");
  if (slide) {
    if (performance.now()<s.suppressUntil) { e.preventDefault(); e.stopPropagation(); return; }
    const index=Number(slide.dataset.trSlide);
    if (index===Math.round(s.position)) trOpenLight(s,index,slide);
    else trGo(s,index);
  }
}
function trKey(e) {
  const s=trState;
  if (!s || s.modal) return;
  if (e.key==="Tab") {
    const controls=[...r.querySelectorAll('button:not(:disabled):not([tabindex="-1"]), input:not(:disabled), .tr-stage')];
    const active=r.getRootNode().activeElement;
    if (e.shiftKey && active===controls[0]) { e.preventDefault(); controls.at(-1)?.focus(); }
    else if (!e.shiftKey && active===controls.at(-1)) { e.preventDefault(); controls[0]?.focus(); }
    return;
  }
  const el=e.target instanceof Element ? e.target : null;
  if (!el || !el.closest(".tr-carousel") || el.matches("input")) return;
  if ((e.key==="Enter" || e.key===" ") && el===s.stage) {
    e.preventDefault(); trOpenLight(s,Math.round(s.position),s.stage);
  } else if (e.key==="ArrowLeft" || e.key==="ArrowRight") {
    e.preventDefault();
    if (el.closest(".tr-slide")) s.stage.focus({preventScroll:true});
    trGo(s,s.target+(e.key==="ArrowRight"?1:-1));
  } else if (e.key==="Home" || e.key==="End") {
    e.preventDefault();
    if (el.closest(".tr-slide")) s.stage.focus({preventScroll:true});
    trGo(s,e.key==="Home"?0:s.plates.length-1);
  }
}
// This listener runs before ArtShow's shared Escape handler.
addEventListener("keydown", e => {
  const s=trState;
  if (!s || !s.modal) return;
  if (e.key==="Escape") {
    e.preventDefault(); e.stopImmediatePropagation(); trCloseLight(s);
  } else if (e.key==="ArrowLeft" || e.key==="ArrowRight") {
    e.preventDefault(); e.stopImmediatePropagation(); trLightStep(s,e.key==="ArrowRight"?1:-1);
  } else if (e.key==="Tab") {
    const buttons=[...s.modal.querySelectorAll("button")], active=r.getRootNode().activeElement;
    if (e.shiftKey && active===buttons[0]) { e.preventDefault(); buttons.at(-1).focus(); }
    else if (!e.shiftKey && active===buttons.at(-1)) { e.preventDefault(); buttons[0].focus(); }
  }
}, true);
function closeTravelArchive() {
  const s=trState;
  if (!s) return;
  s.controller.abort(); s.observer?.disconnect();
  if (s.frame) cancelAnimationFrame(s.frame);
  if (s.tiltFrame) cancelAnimationFrame(s.tiltFrame);
  if (s.face && document.fonts) document.fonts.delete(s.face);
  document.body.style.overflow=s.overflow;
  r.style.overflowY=""; r.className="";
  trState=null;
  if (s.previous?.isConnected) requestAnimationFrame(()=>s.previous.focus({preventScroll:true}));
  // The shared ArtShow close handler clears the host after this cleanup.
}


// IAUM GAMEJAM, using the six original files in the Gaming collection.
let gaState = null;
let gaDialog = null;

const gaPlates = [
  { source: 5, title: "Arcade Edition", category: "Competition", colors: ["#E602A1","#521762","#210A40","#E586BB"] },
  { source: 0, title: "Key Visual", category: "Competition", colors: ["#B3009F","#76018D","#1A0225","#B39081"] },
  { source: 2, title: "VR & Game Design", category: "Competition", colors: ["#FD349D","#02173B","#C8A5A6","#FFFFFF"] },
  { source: 1, title: "Tournament & Console", category: "Competition", colors: ["#C61968","#1D284D","#D7DDE5","#0F6278"] },
  { source: 3, title: "Gamejam Rules & Specs", category: "Guidelines", colors: ["#0B2098","#485598","#020202","#BCC5D7"] },
  { source: 4, title: "3D Modeling Workshop", category: "Workshop", colors: ["#A03B93","#155889","#181C24","#DBD2E1"] }
];

const gaCorners = '<div class="ga-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';
const gaNumber = n => String(n).padStart(2,"0");
const gaTitleRow = row => {
  const text = (cls, transform="") => '<text x="4" y="98" textLength="992" lengthAdjust="spacingAndGlyphs" vector-effect="non-scaling-stroke" class="'+cls+'" '+(transform?'transform="'+transform+'"':'')+'>IAUM GAMEJAM</text>';
  return '<svg class="ga-title-row ga-row-'+row+'" viewBox="0 0 1000 112" preserveAspectRatio="none" aria-hidden="true">'
    + (row===1 ? text("ga-title-cyan","translate(-1.8 1.1)")+text("ga-title-pink","translate(1.8 1.1)")+text("ga-title-solid") : text("ga-title-outline")) + '</svg>';
};
const gaSwatches = colors => colors.map(c =>
  '<button type="button" class="ga-swatch" data-game-color="'+c+'" aria-label="Select color '+c+'" aria-pressed="false" style="--swatch:'+c+'"><i aria-hidden="true"></i><span>'+c+'</span></button>'
).join("");
const gaPlate = (p,i,hero=false) =>
  '<button type="button" class="ga-plate" data-game-open="'+i+'" '+(hero?'data-game-tilt':'')+' aria-label="View '+p.title+'">'
    + '<img src="'+p.src+'" alt="'+p.title+'" '+(hero?'loading="eager"':'loading="lazy"')+' decoding="async" draggable="false">'
  + '</button>';

function openGamingArchive(originals) {
  const plates = gaPlates.map(p => ({...p, src: originals[p.source].src}));
  gaState = {plates, index:0, previous:document.activeElement, overflow:document.body.style.overflow, observer:null};
  document.body.style.overflow = "hidden";
  r.className = "gaming-archive";
  r.setAttribute("aria-label","IAUM GAMEJAM gaming archive");
  r.innerHTML = '<button type="button" class="ga-exit" data-x data-game-exit aria-label="Return to portfolio">Return to portfolio ×</button>'
    + '<section class="ga-section ga-hero" aria-labelledby="ga-title">'+gaCorners
    + '<div class="ga-inner ga-hero-inner"><p class="ga-tag">[ 01 // Gaming ]</p>'
    + '<h1 id="ga-title" class="ga-sr">IAUM GAMEJAM</h1><div class="ga-stage"><div class="ga-title-stack" aria-hidden="true">'
    + [1,2,3].map(gaTitleRow).join("") + '</div><div class="ga-hero-plates">'
    + plates.slice(0,2).map((p,i)=>'<div class="ga-hero-card">'+gaPlate(p,i,true)
        + '<div class="ga-card-caption" aria-hidden="true"><span>FIG. '+gaNumber(i+1)+'</span><span>9:16 ↗</span></div></div>').join("")
    + '</div><span class="ga-callout left" aria-hidden="true">[ 01 // Arcade edition ]</span>'
    + '<span class="ga-callout right" aria-hidden="true">[ 02 // Key visual ]</span></div>'
    + '<button type="button" class="ga-explore" data-game-explore>Explore archive ↓</button></div>'
    + '<div class="ga-ticker"><span class="ga-sr">IAUM GAMEJAM · Islamic Azad University of Mashhad · Campaign and poster archive</span>'
    + '<div class="ga-ticker-track" aria-hidden="true">'+Array(6).fill('<span>IAUM GAMEJAM</span><b>•</b><span>Islamic Azad University of Mashhad</span><b>•</b><span>Campaign &amp; poster archive</span><b>•</b>').join("")+'</div></div></section>'
    + '<section class="ga-section ga-gallery" id="ga-gallery" aria-labelledby="ga-gallery-title"><div class="ga-inner">'+gaCorners
    + '<header class="ga-heading"><p class="ga-tag">[ 02 // Campaign gallery ]</p><h2 id="ga-gallery-title">The Gaming Hall</h2>'
    + '<p class="ga-subtitle">A curated collection of campaign posters from the first IAUM GAMEJAM.</p></header>'
    + '<div class="ga-filters" role="group" aria-label="Filter posters">'
    + ["All","Competition","Workshop","Guidelines"].map((f,i)=>'<button type="button" data-game-filter="'+f+'" aria-pressed="'+(i===0)+'">'+f+'</button>').join("")
    + '</div><p class="ga-sr" aria-live="polite" data-game-count>4 posters</p><div class="ga-grid">'
    + plates.slice(2).map((p,j)=>{const i=j+2;return '<article class="ga-card" data-game-card="'+p.category+'" style="--tone:'+p.colors[0]+'">'
        + gaPlate(p,i) + '<div><span class="ga-index">[ #'+gaNumber(i+1)+' ]</span><h3>'+p.title+'</h3>'
        + '<span class="ga-pill">'+p.category+'</span><div class="ga-rule"></div><span class="ga-palette-label">Color palette</span>'
        + '<div class="ga-palette" role="group" aria-label="Color palette">'+gaSwatches(p.colors)+'</div></div></article>';}).join("")
    + '</div></div></section>'
    + '<section class="ga-section ga-mission" aria-labelledby="ga-mission-title"><div class="ga-inner">'+gaCorners
    + '<header class="ga-heading"><p class="ga-tag">[ 03 // Mission control ]</p><h2 id="ga-mission-title">Ready to insert coin?<br>Join IAUM GAMEJAM</h2>'
    + '<button type="button" class="ga-register" data-camp-go="2">Next Exhibition · Travel →</button></header>'
    + '<div class="ga-info"><div><span class="ga-tag">[ Event dates ]</span><p>10–12 Bahman 1403</p></div>'
    + '<div><span class="ga-tag">[ Venue ]</span><p>Islamic Azad University of Mashhad (IAUM)</p></div>'
    + '<div><span class="ga-tag">[ Organizer ]</span><p>IAUM Computer Game Development Association</p></div>'
    + '<div><span class="ga-tag">[ Connect ]</span><p><a href="https://mashhad.iau.ir/game/fa" target="_blank" rel="noopener noreferrer">Event website ↗</a><br>'
    + '<a href="https://t.me/iaum_game" target="_blank" rel="noopener noreferrer">@iaum_game ↗</a></p></div></div></div></section>';
  r.onscroll = () => {
    if (!gaState || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const shift = Math.min(r.scrollTop, r.clientHeight || 800) * .09;
    r.style.setProperty("--ga-shift", shift+"px");
  };
  if ("IntersectionObserver" in window && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("ga-visible");observer.unobserve(e.target);}
    }),{root:r,threshold:.1});
    r.querySelectorAll(".ga-card, .ga-gallery .ga-heading, .ga-mission .ga-heading").forEach(el=>{
      el.classList.add("ga-reveal");observer.observe(el);
    });
    gaState.observer = observer;
  }
  host.style.display = "flex";
  r.scrollTop = 0;
  r.querySelector("[data-game-exit]").focus({preventScroll:true});
}

function closeGamingArchive() {
  if (!gaState) return;
  gaState.observer?.disconnect();
  document.body.style.overflow = gaState.overflow;
  const previous = gaState.previous;
  gaState = null; gaDialog = null; r.onscroll = null;
  r.style.removeProperty("--ga-shift");
  r.style.overflowY = ""; r.className = "";
  if (previous?.isConnected) requestAnimationFrame(()=>previous.focus({preventScroll:true}));
}

function showGamingPlate(index) {
  if (!gaState) return;
  const n = gaState.plates.length;
  gaState.index = (index+n)%n;
  const p = gaState.plates[gaState.index];
  if (!gaDialog) {
    gaState.lightFocus = r.getRootNode().activeElement;
    gaDialog = document.createElement("div");
    gaDialog.className = "ga-lightbox";
    gaDialog.setAttribute("role","dialog");gaDialog.setAttribute("aria-modal","true");gaDialog.setAttribute("aria-labelledby","ga-light-title");
    gaDialog.innerHTML = '<div class="ga-lightbar"><button type="button" data-game-light-close style="border-radius:999px;padding:9px 16px;">← Back to Gaming</button><span class="ga-tag">IAUM // Archive</span><button type="button" data-game-light-close aria-label="Close poster viewer" style="border-radius:999px;padding:9px 14px;">Close ×</button></div>'
      + '<div class="ga-light-layout"><div class="ga-light-stage"><button class="ga-light-nav" type="button" data-game-prev aria-label="Previous poster">←</button>'
      + '<div class="ga-light-image"><img alt=""></div><button class="ga-light-nav" type="button" data-game-next aria-label="Next poster">→</button></div>'
      + '<div class="ga-light-info"><span class="ga-tag" data-game-number aria-live="polite"></span><h2 id="ga-light-title"></h2>'
      + '<span class="ga-pill" data-game-category></span><div class="ga-rule"></div><span class="ga-palette-label">Color palette</span>'
      + '<div class="ga-palette" data-game-light-palette></div><p class="ga-tag" style="margin-top:20px">FORMAT / 9:16</p></div></div>';
    r.appendChild(gaDialog);
    r.style.overflowY = "hidden";
    gaDialog.querySelector("[data-game-light-close]").focus();
  }
  const img=gaDialog.querySelector("img");img.src=p.src;img.alt=p.title;
  gaDialog.querySelector("#ga-light-title").textContent=p.title;
  gaDialog.querySelector("[data-game-number]").textContent="[ #"+gaNumber(gaState.index+1)+" / "+gaNumber(n)+" ]";
  gaDialog.querySelector("[data-game-category]").textContent=p.category;
  gaDialog.querySelector("[data-game-light-palette]").innerHTML=p.colors.map(c=>
    '<span class="ga-swatch" style="--swatch:'+c+'"><i aria-hidden="true"></i>'+c+'</span>').join("");
}

function closeGamingPlate() {
  if (!gaDialog) return;
  gaDialog.remove();gaDialog=null;r.style.overflowY="";
  if (gaState?.lightFocus?.isConnected) gaState.lightFocus.focus({preventScroll:true});
}

r.addEventListener("click", e=>{
  if (!gaState) return;
  const el=e.target instanceof Element?e.target:null;
  if(!el)return;
  if(el.closest("[data-game-exit]")){closeGamingArchive();return;} // ArtShow handles data-x.
  if(el===gaDialog||el.closest("[data-game-light-close]")){closeGamingPlate();return;}
  if(el.closest("[data-game-prev]")){showGamingPlate(gaState.index-1);return;}
  if(el.closest("[data-game-next]")){showGamingPlate(gaState.index+1);return;}
  const plate=el.closest("[data-game-open]");
  if(plate){showGamingPlate(Number(plate.dataset.gameOpen));return;}
  if(el.closest("[data-game-explore]")){
    const gallery=r.querySelector("#ga-gallery");
    const top=r.scrollTop+gallery.getBoundingClientRect().top-r.getBoundingClientRect().top;
    r.scrollTo({top,behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return;
  }
  const filter=el.closest("[data-game-filter]");
  if(filter){
    const f=filter.dataset.gameFilter;
    r.querySelectorAll("[data-game-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===filter)));
    let count=0;
    r.querySelectorAll("[data-game-card]").forEach(c=>{c.hidden=f!=="All"&&c.dataset.gameCard!==f;if(!c.hidden){c.classList.add("ga-visible");count++;}});
    r.querySelector("[data-game-count]").textContent=count+" "+(count===1?"poster":"posters");return;
  }
  const swatch=el.closest("[data-game-color]");
  if(swatch){
    const card=swatch.closest(".ga-card"),color=swatch.dataset.gameColor;
    if(!card)return;
    const selected=card.dataset.pinnedTone===color?"":color;
    card.dataset.pinnedTone=selected;
    card.style.setProperty("--tone",selected||gaState.plates[Number(card.querySelector("[data-game-open]").dataset.gameOpen)].colors[0]);
    card.querySelectorAll("[data-game-color]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.gameColor===selected)));
  }
});

r.addEventListener("pointermove",e=>{
  if(!gaState||gaDialog||e.pointerType!=="mouse"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
  const plate=e.target.closest?.(".ga-plate");
  if(!plate)return;
  const b=plate.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  plate.style.setProperty("--px",x*100+"%");plate.style.setProperty("--py",y*100+"%");
  plate.classList.add("has-pointer");
  if(plate.hasAttribute("data-game-tilt")){
    plate.style.setProperty("--rx",(0.5-y)*8+"deg");plate.style.setProperty("--ry",(x-0.5)*8+"deg");
  }
},{passive:true});
r.addEventListener("pointerout",e=>{
  if(!gaState)return;
  const plate=e.target.closest?.(".ga-plate");
  if(plate&&!plate.contains(e.relatedTarget)){plate.classList.remove("has-pointer");plate.style.removeProperty("--rx");plate.style.removeProperty("--ry");}
  const swatch=e.target.closest?.("[data-game-color]");
  if(swatch&&!swatch.contains(e.relatedTarget)){
    const card=swatch.closest(".ga-card");
    if(card){const p=gaState.plates[Number(card.querySelector("[data-game-open]").dataset.gameOpen)];card.style.setProperty("--tone",card.dataset.pinnedTone||p.colors[0]);}
  }
});
r.addEventListener("pointerover",e=>{
  if(!gaState)return;
  const swatch=e.target.closest?.("[data-game-color]"),card=swatch?.closest(".ga-card");
  if(card)card.style.setProperty("--tone",swatch.dataset.gameColor);
});
r.addEventListener("focusin",e=>{
  if(!gaState)return;
  const swatch=e.target.closest?.("[data-game-color]"),card=swatch?.closest(".ga-card");
  if(card)card.style.setProperty("--tone",swatch.dataset.gameColor);
});
r.addEventListener("focusout",e=>{
  if(!gaState)return;
  const swatch=e.target.closest?.("[data-game-color]"),card=swatch?.closest(".ga-card");
  if(card){const p=gaState.plates[Number(card.querySelector("[data-game-open]").dataset.gameOpen)];card.style.setProperty("--tone",card.dataset.pinnedTone||p.colors[0]);}
});
addEventListener("keydown",e=>{
  if(!gaState||!gaDialog)return;
  if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();closeGamingPlate();}
  else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();e.stopImmediatePropagation();showGamingPlate(gaState.index+(e.key==="ArrowRight"?1:-1));}
  else if(e.key==="Tab"){
    const controls=[...gaDialog.querySelectorAll("button")],active=r.getRootNode().activeElement;
    if(e.shiftKey&&active===controls[0]){e.preventDefault();controls.at(-1).focus();}
    else if(!e.shiftKey&&active===controls.at(-1)){e.preventDefault();controls[0].focus();}
  }
},true);

const reel=(items,k,label,cls='')=>`<div class="pin ${cls}" data-n="${items.length}"><div class="st"><div><p class="k">${k}</p><div class="cnt">01</div><p class="cap">${label}</p><div class="dots">${items.map(()=>'<i></i>').join('')}</div></div><div class="phone">${items.map((a,i)=>`<img style="--i:${i}" src="${a.src}" alt="${a.n}">`).join('')}</div></div></div>`;
const T=(h,f)=>/gaming/i.test(h)?'neon':/travel/i.test(h)?'travel':/caf|food/i.test(h)?'cafe':/religious|cultur/i.test(h)?'culture':/outdoor|billboard/i.test(h)?'street':/posts/i.test(h)&&f==='folder-03'?'feed':'reel';
// Travel posters removed from the carousel (by original index), and the banner shown as a billboard.
const TRAVEL_REMOVE=[13,17], TRAVEL_BILLBOARD=4;
function trPrepare(A){
  const list=A.filter(a=>!TRAVEL_REMOVE.includes(a.i) && a.i!==TRAVEL_BILLBOARD)
    .map((a,k)=>({...a,i:k,t:TRAVEL_TITLES[a.i]}));
  const banner=A.find(a=>a.i===TRAVEL_BILLBOARD);
  list.billboard=banner ? {...banner,t:TRAVEL_TITLES[banner.i]} : null;
  list.screens=[{src:'assets/travel-screens/laptop-mashhad.webp',alt:'Mashhad rail tours on laptop',tag:'[ 04.1 // RAIL TOURS · LAPTOP ]'},{src:'assets/travel-screens/laptop-karvan-float.webp',alt:'Nowruz and travel campaigns on laptops',tag:'[ 04.2 // CAMPAIGN · LAPTOPS ]'}];
  return list;
}
window.openArtShow=(fd,idx,fid)=>{
 const projs=fd.spreads.map((s,i)=>[s,i]).filter(([s])=>s.gallery&&s.gallery.length),sp=fd.spreads[idx];if(!sp||!sp.gallery)return;
 fid=fid||state.fid||(fd.title==='Social Media'?'folder-03':'folder-02');state={fd,idx,fid};
 const A=sp.gallery.map((g,i)=>({...g,i,ra:g.width/g.height,n:'Artwork '+String(i+1).padStart(2,'0')})),th=T(sp.heading,fid);
 const injectThemedBar = (theme, mono, titleText, subText, items, activeSpreadIdx) => {
   r.classList.add("has-camp-bar");
   const nav = document.createElement("div");
   nav.className = "camp-top-switcher";
   nav.setAttribute("data-bar-theme", theme);
   nav.innerHTML = `<div class="camp-sw-left"><span class="camp-sw-monogram">${mono}</span>`
     + `<div class="camp-sw-titles"><strong>${titleText}</strong><small>${subText}</small></div></div>`
     + `<div class="camp-sw-pills">`
     + items.map(([si, lbl, dot]) =>
         `<button type="button" class="${si===activeSpreadIdx?'is-cur':''}" data-camp-go="${si}"><i style="background:${dot}"></i>${lbl}</button>`
       ).join("")
     + `</div><button type="button" class="camp-sw-close" data-x>ESC · CLOSE ×</button><div class="camp-sw-prog"></div>`;
   r.insertBefore(nav, r.firstChild);
   const prog = nav.querySelector(".camp-sw-prog");
   const prevScroll = r.onscroll;
   r.onscroll = (ev) => {
     if (typeof prevScroll === "function") prevScroll(ev);
     if (prog) prog.style.width = (r.scrollTop / Math.max(1, r.scrollHeight - r.clientHeight) * 100) + "%";
   };
 };
 const CAMP_ITEMS = [[1,"01 Gaming","#714BDB"],[2,"02 Travel","#0284C7"],[3,"03 Cafe","#C68B4B"],[4,"04 Culture","#0B3B42"]];
 const SOC_ITEMS  = [[1,"01 Posts","#4F46E5"],[2,"02 Stories","#FF4D6D"],[3,"03 Banners","#FF4500"]];
 if(fid==='folder-02' && sp.shortName==='Gaming'){openGamingArchive(A);injectThemedBar('gaming','01','GAMING & ESPORTS','CM-01 · IAUM GAMEJAM',CAMP_ITEMS,1);return;}
 if(fid==='folder-02' && sp.shortName==='Travel'){openTravelArchive(trPrepare(A));injectThemedBar('travel','02','TRAVEL & TOURISM','CM-02 · KARVAN SAFAR',CAMP_ITEMS,2);return;}
 if(fid==='folder-02' && sp.shortName==='Cafe' && openCafeArchive(A)){injectThemedBar('cafe','03','CAFÉ & FOOD','CM-03 · KAAF & KOKI',CAMP_ITEMS,3);return;}
 if(fid==='folder-02' && sp.shortName==='Culture' && openCultureArchive(A)){injectThemedBar('culture','04','MURAQQA ARCHIVE','CM-04 · PERSO-ISLAMIC',CAMP_ITEMS,4);return;}
 if(fid==='folder-03' && sp.socialCollection==='posts' && openSocialPosts(A)){injectThemedBar('posts','01','SOCIAL MEDIA POSTS','SM-01 · EDITORIAL FEED',SOC_ITEMS,1);return;}
 if(fid==='folder-03' && sp.shortName==='02 Stories' && sp.socialCollection==='stories' && openSocialStories(A)){injectThemedBar('stories','02','STORIES & VERTICAL','SM-02 · 9:16 STUDIO',SOC_ITEMS,2);return;}
 if(fid==='folder-03' && sp.shortName==='03 Banners' && sp.socialCollection==='banners' && openUrbanBanners(A)){injectThemedBar('banners','03','PROMOTIONAL BANNERS','SM-03 · URBAN MONOLITH',SOC_ITEMS,3);return;}
 r.setAttribute('aria-label','Artwork exhibition');

 const stories=A.filter(a=>a.ra>.5&&a.ra<.62),wide=A.filter(a=>a.ra>=2.4),rest=A.filter(a=>!stories.includes(a)&&!wide.includes(a));
 const nxt=projs[(projs.findIndex(p=>p[1]===idx)+1)%projs.length],z=a=>`data-z="${a.i}" aria-label="Enlarge ${a.n}"`,rot=k=>((k*37)%7-3)*1.3;
 const bar=`<div class="bar"><button data-x>← Back to the archive</button>${projs.map(([s,i])=>`<button data-go="${i}" ${i===idx?'aria-current="true"':''}>${s.shortName||s.heading}</button>`).join('')}<div class="prog"></div></div>`;
 const end=`<section class="end"><p class="k">Next collection</p><h2>${nxt[0].heading}</h2><button class="nx" data-go="${nxt[1]}">Open →</button></section>`;
 let body='';
 if(th==='neon')body=`<header class="hero"><i class="hud"></i><p class="k">Player one · press start</p><h1>${sp.heading}</h1><div class="lv">${A.slice(0,6).map(a=>`<img src="${a.src}" alt="">`).join('')}</div></header>${reel(stories.length?stories:A,'Level select','Scroll to play through the stories.')}${rest.length?`<section class="sec"><div class="lv" style="flex-wrap:wrap">${rest.map(a=>`<button class="zb" ${z(a)} style="width:30%"><img src="${a.src}" alt="${a.n}"></button>`).join('')}</div></section>`:''}`;
 else if(th==='travel')body=`<header class="hero"><svg class="path" viewBox="0 0 1000 1400" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 120C300 20 420 380 700 300S980 560 700 760 160 980 520 1180s400 120 520 160"/></svg><p class="k">Boarding now</p><h1>${sp.heading}</h1><div class="tk"><div><b>FROM</b><span>Home</span> &nbsp; ✈ &nbsp; <b style="display:inline">TO</b> <span>Anywhere</span><br><b style="margin-top:10px">${A.length} DESTINATIONS · ORIGINAL ARTWORK</b></div><div><b>GATE</b><span>${String(idx).padStart(2,'0')}</span></div></div></header><div class="strip">${[...stories,...rest].map((a,k)=>`<button class="pol" ${z(a)} style="--r:${rot(k)}deg"><img src="${a.src}" alt="${a.n}" style="width:100%"><small>STOP ${String(k+1).padStart(2,'0')}</small></button>`).join('')}</div>${wide.map(a=>`<section class="sec" style="padding-top:20px"><p class="k">Departures</p><div class="air"><p><span>BANNER</span><span>ON TIME</span></p><img src="${a.src}" alt="${a.n}" style="width:100%"></div></section>`).join('')}`;
 else if(th==='cafe')body=`<header class="hero"><svg class="steam" viewBox="0 0 40 80" aria-hidden="true"><path d="M12 76C2 60 24 50 12 34S20 12 16 4"/><path d="M28 76C40 58 16 48 28 30S22 14 30 6"/></svg><div class="board"><p class="k" style="font-family:sans-serif">Fresh today</p><h1>${sp.heading}</h1><ul class="menu">${A.slice(0,10).map((a,k)=>`<li><b>${k+1}.</b> Original artwork <span style="flex:1"></span> ✓</li>`).join('')}</ul></div></header><section class="grid">${A.map((a,k)=>`<button class="card" ${z(a)} style="--r:${rot(k)}deg"><img src="${a.src}" alt="${a.n}" style="width:100%"><small>No. ${k+1}</small></button>`).join('')}</section>`;
 else if(th==='culture')body=`<header class="hero"><div><p class="k">Original artwork</p><h1>${sp.heading}</h1><div class="orn"></div></div></header><div class="arches">${A.map(a=>`<button class="arch" ${z(a)}><img src="${a.src}" alt="${a.n}"></button>`).join('')}</div>`;
 else if(th==='street')body=`<header class="sky"><p class="k">After dark</p><h1>${sp.heading}</h1>${A.map(a=>`<div class="bb"><i class="lamp" style="left:18%"></i><i class="lamp" style="left:50%"></i><i class="lamp" style="left:82%"></i><div class="board">${a.ra>=5?`<div class="pan"><img src="${a.src}" alt="${a.n}"></div>`:`<div class="still"><img src="${a.src}" alt="${a.n}"></div>`}</div><div class="legs"><i></i><i></i></div></div>`).join('')}<div class="city"></div></header>`;
 else if(th==='feed')body=`<header class="hero"><p class="k">@zahra · posts</p><h1>${sp.heading}</h1></header>${reel(A,'Scroll the feed','Twelve posts, as they appear in the app.','feedreel')}<section class="sec"><p class="k">Profile grid</p><div class="grid3">${A.map(a=>`<button class="zb" ${z(a)}><img src="${a.src}" alt="${a.n}"></button>`).join('')}</div></section>`;
 else body=`<header class="hero" style="padding:80px max(6vw,calc(50% - 600px)) 20px"><p class="k">Original artwork</p><h1 style="font:italic 400 clamp(48px,8vw,110px)/1 Georgia,serif">${sp.heading}</h1></header>${reel(A,'The reel','Scroll to flip through the designs.')}`;
 r.innerHTML=bar+body+end;r.className='t-'+th;host.style.display='flex';r.scrollTop=0;r.A=A;
 if(th==='feed')all('.phone img').forEach((im,i)=>{const p=document.createElement('div');p.className='post';p.style.setProperty('--i',i);p.innerHTML=`<header><i></i>zahra.design</header>`;im.replaceWith(p);p.appendChild(im);p.insertAdjacentHTML('beforeend','<footer>♡ ♡ ➤ &nbsp; Liked by 1,204 people</footer>')});
 const ph=$('.phone'),pins=all('.pin');pins.forEach(p=>p.style.height=(p.dataset.n*65+100)+'vh');
 r.onscroll=()=>{$('.prog').style.width=r.scrollTop/(r.scrollHeight-r.clientHeight||1)*100+'%';const pin=$('.pin');if(pin){const n=+pin.dataset.n,tr=pin.offsetHeight-pin.firstElementChild.offsetHeight,v=Math.max(0,Math.min(1,-(pin.getBoundingClientRect().top-50)/tr))*(n-1);ph.style.setProperty('--k',v);const c=Math.round(v);$('.cnt').textContent=String(c+1).padStart(2,'0');all('.dots i').forEach((d,j)=>d.classList.toggle('on',j<=c))}
  const pa=$('.path path');if(pa){const L=pa.getTotalLength(),h=$('.hero');pa.style.strokeDasharray='3 14'}};r.onscroll();
};
r.addEventListener('click',e=>{const cg=e.target.closest('[data-camp-go]');if(cg){e.preventDefault();e.stopImmediatePropagation();const ni=Number(cg.dataset.campGo);if(cuState)cuClose();if(trState)closeTravelArchive();if(gaState)closeGamingArchive();if(cfState)closeCafeArchive();if(spState)spDispose();if(srState)srDispose();if(ubState)ubDispose();if(state&&state.fd)window.openArtShow(state.fd,ni,state.fid);return;}const zm=e.target.closest('.zm');if(zm){zm.remove();return}const b=e.target.closest('button');if(!b)return;
 if('x'in b.dataset){e.preventDefault();e.stopImmediatePropagation();if(cuState)cuClose();if(trState)closeTravelArchive();if(gaState)closeGamingArchive();if(cfState)closeCafeArchive();if(spState)spDispose();if(srState)srDispose();if(ubState)ubDispose();host.style.display='none';r.innerHTML='';return;}else if(b.dataset.go!==undefined)window.openArtShow(state.fd,+b.dataset.go,state.fid);
 else if(b.dataset.z!==undefined){const a=r.A[+b.dataset.z],d=document.createElement('div');d.className='zm';d.innerHTML=`<img src="${a.src}" alt="${a.n}"><p>${a.n} · click to close</p>`;r.appendChild(d)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&host.style.display==='flex'){const zm=$('.zm');zm?zm.remove():$('[data-x]').click()}},true);
})();
  } finally {
    document.addEventListener = origAdd;
  }
})();
