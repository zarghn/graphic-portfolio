export function initLightbox() {
(function () {
  if (document.getElementById("hb-lightbox")) return;

  var HB_SHADOW_CSS = "#as .camp-top-switcher { background: rgba(18, 4, 7, 0.94) !important; color: #f4e6d2 !important; border-bottom: 1px solid rgba(184, 33, 47, 0.52) !important; } #as .camp-top-switcher button { border-color: rgba(184, 33, 47, 0.42) !important; color: #f2e4cf !important; } #as .camp-top-switcher button.active, #as .camp-top-switcher button:hover { background: #b8212f !important; border-color: #e03a47 !important; color: #ffffff !important; } #as .mq-exit { background: rgba(34, 7, 12, 0.94) !important; border-color: rgba(184, 33, 47, 0.65) !important; color: #f5e7d2 !important; } #as .mq-exit:hover { background: #b8212f !important; border-color: #e03a47 !important; color: #ffffff !important; } #as img, #as .mq-fold-leaf { cursor: zoom-in !important; }";
  function injectShadowTheme(sr) {
    if (!sr || sr.getElementById("hb-shadow-style")) return;
    var st = document.createElement("style");
    st.id = "hb-shadow-style";
    st.textContent = HB_SHADOW_CSS;
    sr.appendChild(st);
  }
  function scanShadows() {
    var els = document.querySelectorAll("*");
    for (var i = 0; i < els.length; i++) {
      if (els[i].shadowRoot) injectShadowTheme(els[i].shadowRoot);
    }
  }
  if (Element.prototype.attachShadow) {
    var origAttach = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) {
      var sr = origAttach.call(this, init);
      if (sr) setTimeout(function () { injectShadowTheme(sr); }, 0);
      return sr;
    };
  }
  setTimeout(scanShadows, 400);
  setInterval(scanShadows, 1800);

  var box = document.createElement("dialog");
  box.id = "hb-lightbox";
  box.setAttribute("aria-label", "Artwork viewer");
  box.innerHTML =
    '<div class="hb-lb-top">' +
      '<button type="button" class="hb-lb-btn hb-lb-back" id="hb-lb-back">\u2190 Back</button>' +
      '<span class="hb-lb-meta" id="hb-lb-meta">01 / 01</span>' +
      '<div class="hb-lb-actions">' +
        '<button type="button" class="hb-lb-btn hb-lb-open-ex" id="hb-lb-open-ex" hidden>Full Exhibition \u2197</button>' +
        '<button type="button" class="hb-lb-btn hb-lb-close" id="hb-lb-close" aria-label="Close">\u00d7</button>' +
      '</div>' +
    '</div>' +
    '<div class="hb-lb-stage" id="hb-lb-stage">' +
      '<button type="button" class="hb-lb-nav hb-lb-prev" id="hb-lb-prev" aria-label="Previous image">\u2039</button>' +
      '<figure class="hb-lb-figure"><img id="hb-lb-img" src="" alt="" /><figcaption id="hb-lb-caption"></figcaption></figure>' +
      '<button type="button" class="hb-lb-nav hb-lb-next" id="hb-lb-next" aria-label="Next image">\u203a</button>' +
    '</div>' +
    '<div class="hb-lb-hint">Use \u2190 \u2192 keys or swipe to browse \u00b7 Esc or Back to return</div>';

  var items = [], idx = 0, sourceExTrigger = null, bypassOnce = false, touchStartX = null;
  var elMeta = box.querySelector("#hb-lb-meta");
  var elImg = box.querySelector("#hb-lb-img");
  var elCap = box.querySelector("#hb-lb-caption");
  var elPrev = box.querySelector("#hb-lb-prev");
  var elNext = box.querySelector("#hb-lb-next");
  var elOpenEx = box.querySelector("#hb-lb-open-ex");
  var elBack = box.querySelector("#hb-lb-back");
  var elClose = box.querySelector("#hb-lb-close");
  var elStage = box.querySelector("#hb-lb-stage");

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function render() {
    if (!items.length) return;
    var cur = items[idx];
    elImg.src = cur.src;
    elImg.alt = cur.caption || "Artwork";
    elCap.textContent = cur.caption || "";
    elMeta.textContent = pad(idx + 1) + " / " + pad(items.length);
    var multi = items.length > 1;
    elPrev.style.visibility = multi ? "visible" : "hidden";
    elNext.style.visibility = multi ? "visible" : "hidden";
    elOpenEx.hidden = !sourceExTrigger;
  }
  function openViewer(list, startIndex, exTrigger) {
    if (!list || !list.length) return;
    if (!box.parentNode) document.body.appendChild(box);
    items = list;
    idx = Math.max(0, Math.min(startIndex, list.length - 1));
    sourceExTrigger = exTrigger || null;
    render();
    if (typeof box.showModal === "function") { if (!box.open) box.showModal(); }
    else { box.setAttribute("open", ""); }
    elBack.focus();
  }
  function closeViewer() {
    if (typeof box.close === "function" && box.open) box.close();
    else box.removeAttribute("open");
    elImg.src = "";
    sourceExTrigger = null;
  }
  function step(delta) {
    if (items.length <= 1) return;
    idx = (idx + delta + items.length) % items.length;
    render();
  }

  elBack.addEventListener("click", closeViewer);
  elClose.addEventListener("click", closeViewer);
  elPrev.addEventListener("click", function (e) { e.stopPropagation(); step(-1); });
  elNext.addEventListener("click", function (e) { e.stopPropagation(); step(1); });
  elOpenEx.addEventListener("click", function () {
    var trg = sourceExTrigger;
    closeViewer();
    if (trg) {
      bypassOnce = true;
      trg.click();
      setTimeout(function () { bypassOnce = false; }, 180);
    }
  });
  elStage.addEventListener("click", function (e) { if (e.target === elStage) closeViewer(); });
  box.addEventListener("cancel", function (e) { e.preventDefault(); closeViewer(); });
  elStage.addEventListener("touchstart", function (e) {
    if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  elStage.addEventListener("touchend", function (e) {
    if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
  }, { passive: true });
  window.addEventListener("keydown", function (e) {
    if (!box.open) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeViewer(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); step(1); }
  }, true);

  function isVisibleImg(img, minW, minH) {
    if (!img || !(img.currentSrc || img.src)) return false;
    var r = img.getBoundingClientRect();
    if (r.width < (minW || 52) || r.height < (minH || 42)) return false;
    var cs = window.getComputedStyle(img);
    return cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity) > 0.05;
  }
  function extractBgUrl(el) {
    if (!el || el.nodeType !== 1) return null;
    var bg = window.getComputedStyle(el).backgroundImage;
    if (!bg || bg === "none") return null;
    var m = bg.match(/url\(["']?([^"')]+)["']?\)/);
    if (!m || !m[1] || m[1].indexOf("data:image/svg") === 0) return null;
    var r = el.getBoundingClientRect();
    return r.width >= 68 && r.height >= 52 ? m[1] : null;
  }
  function getCaption(img, card) {
    if (img && img.alt && img.alt.trim()) return img.alt.trim();
    if (card) {
      var ttl = card.getAttribute && card.getAttribute("title");
      if (ttl && ttl.trim()) return ttl.replace(/^Open\s+/i, "").replace(/\s*Exhibition.*$/i, "").trim();
      var cap = card.querySelector && card.querySelector(".caption, figcaption, h3, h4, .sticky-l2");
      if (cap && cap.textContent && cap.textContent.trim()) return cap.textContent.trim();
    }
    return "";
  }
  function collectScopeImages(scope) {
    var imgs = scope.querySelectorAll("img");
    var seen = {}, list = [];
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (!isVisibleImg(im, 60, 48)) continue;
      if (im.closest && im.closest(".atelier-pass-btn, .cf-pass-btn, .mb-gallery-pass-btn, .boarding-stub-btn, .pk42-book-open, .camp-top-switcher, .ex-switcher")) continue;
      var s = im.currentSrc || im.src;
      if (!s || seen[s]) continue;
      seen[s] = true;
      list.push({ src: s, caption: getCaption(im, im.closest ? im.closest(".mq-fold-leaf, .teaser-hero, .teaser-secondary, .atelier-taped-photo, .cf-polaroid, .mb-mini-pol, .pk42-book-art, .arch, figure, article, button, [data-open-exhibition]") : null) });
    }
    return list;
  }
  function isExplicitActionControl(node) {
    if (!node || typeof node.closest !== "function") return false;
    if (node.closest("#hb-lightbox, #hb-concierge, #hb-ask-btn, #contact-dialog, #contact-toggle, #lighting-toggle, #brand-whisper, #drawer-controls, #hannibal-ux-hint, #focus-loupe, .dossier-dock, .ex-close-btn, .ex-switcher, .camp-top-switcher, .mq-exit, .mq-scroll-cta, [data-mq-scroll], .atelier-pass-btn, .cf-pass-btn, .mb-gallery-pass-btn, .boarding-stub-btn, .pk42-book-open, [data-jump-spread], [data-x], [data-hm-chapter], iframe, canvas, input, select, textarea")) return true;
    var act = node.closest("button, a");
    if (act) {
      var txt = (act.textContent || "").replace(/\s+/g, " ").trim();
      if (/open\s+[a-z0-9\s&.-]*exhibition|close\s+exhibition|return\s+to|scroll\s+to\s+unfold|studio\s+desk/i.test(txt)) return true;
    }
    return false;
  }
  function findClickedArtwork(path, scope) {
    var first = path[0];
    if (first && first.tagName === "IMG" && isVisibleImg(first, 52, 42)) {
      return { img: first, card: first.closest ? first.closest(".mq-fold-leaf, .teaser-hero, .teaser-secondary, .atelier-taped-photo, .cf-polaroid, .mb-mini-pol, .pk42-book-art, .arch, figure, article, button, [data-open-exhibition]") : null, src: first.currentSrc || first.src };
    }
    for (var i = 0; i < path.length && i < 6; i++) {
      var el = path[i];
      if (!el || el === scope || el.nodeType !== 1) break;
      var imgs = el.querySelectorAll ? el.querySelectorAll("img") : [];
      var vis = [];
      for (var k = 0; k < imgs.length; k++) {
        if (isVisibleImg(imgs[k], 64, 50)) vis.push(imgs[k]);
      }
      if (vis.length === 1) {
        return { img: vis[0], card: el, src: vis[0].currentSrc || vis[0].src };
      }
      var bg = extractBgUrl(el);
      if (bg && vis.length === 0) {
        return { img: null, card: el, src: bg };
      }
    }
    return null;
  }

  window.addEventListener("click", function (e) {
    if (bypassOnce || box.open) return;
    var path = typeof e.composedPath === "function" ? e.composedPath() : [e.target];
    var target = path[0];
    if (!target || target.nodeType !== 1) return;
    if (isExplicitActionControl(target)) return;

    var scope = null;
    var isDossier = false;
    for (var i = 0; i < path.length; i++) {
      var n = path[i];
      if (!n) continue;
      if (n.id === "dossier-view") { scope = n; isDossier = true; break; }
      if (n.id === "as") { scope = n; break; }
      if (n.id === "exhibition-window") { scope = n; break; }
    }
    if (!scope) return;

    var hit = findClickedArtwork(path, scope);
    if (!hit || !hit.src) return;

    var exTrigger = isDossier && target.closest ? target.closest("[data-open-exhibition=\"true\"]") : null;
    var list = collectScopeImages(scope);
    var startIdx = -1;
    for (var j = 0; j < list.length; j++) {
      if (list[j].src === hit.src) { startIdx = j; break; }
    }
    if (startIdx < 0) {
      list.unshift({ src: hit.src, caption: getCaption(hit.img, hit.card) });
      startIdx = 0;
    }

    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    openViewer(list, startIdx, exTrigger);
  }, true);
})();
}
