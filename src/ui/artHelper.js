export function initArtHelpers() {
/* Art images: the build creates AVIF (full) + AVIF/WebP (900px, phones). In dev (built:false) the original .webp is used. */
window.ART = { built: false, avif: false };
(function () { try { var i = new Image(); i.onload = function () { window.ART.avif = i.width > 0; }; i.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A="; } catch (e) {} })();
window.artUrl = function (p, mode) {
  if (!window.ART.built || !/\.webp$/.test(p)) return p;
  if (mode === "thumb") return window.ART.avif ? p.replace(/\.webp$/, ".avif") : p;
  var d = p.lastIndexOf("/"), dir = p.slice(0, d + 1), file = p.slice(d + 1);
  var small = window.matchMedia && matchMedia("(max-width: 820px)").matches;
  if (!window.ART.avif || (mode === "fit" && small)) dir += "m/";
  return dir + file.replace(/\.webp$/, window.ART.avif ? ".avif" : ".webp");
};

/* Scoped contrast guard: observes ONLY #ux (no global DOM thrashing) and preserves custom-designed Keymode & Senior Dossier controls. */
(function () {
  function rgba(c) { var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(",").map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
  function lum(c) { var f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function fix(root) {
    root.querySelectorAll("button, a").forEach(function (e) {
      if (e.closest(".kmv-root, .uxp-wrap")) return;
      if (!e.textContent.trim()) return;
      var cs = getComputedStyle(e); if (cs.display === "none") return;
      var bg = rgba(cs.backgroundColor), fg = rgba(cs.color);
      if (!bg || !fg || bg.a < .99) return;
      var fs = parseFloat(cs.fontSize), big = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
      if (ratio(fg, bg) >= (big ? 3 : 4.5)) return;
      var dark = { r: 18, g: 16, b: 12 }, light = { r: 255, g: 255, b: 255 };
      e.style.color = ratio(dark, bg) >= ratio(light, bg) ? "#12100c" : "#ffffff";
    });
  }
  function attach() {
    var u = document.getElementById("ux");
    if (!u) return false;
    var t;
    new MutationObserver(function () {
      if (!u.classList.contains("on")) return;
      clearTimeout(t);
      t = setTimeout(function () { if (u.classList.contains("on")) fix(u); }, 280);
    }).observe(u, { childList: true, attributes: true, attributeFilter: ["class"] });
    return true;
  }
  if (!attach()) {
    window.addEventListener("DOMContentLoaded", function () {
      if (!attach()) {
        var bootObs = new MutationObserver(function () { if (attach()) bootObs.disconnect(); });
        bootObs.observe(document.body, { childList: true });
      }
    }, { once: true });
  }
})();
}
