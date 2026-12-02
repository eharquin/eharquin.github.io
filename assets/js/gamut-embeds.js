// Keeps the embedded GAMUT scenes in the site's light or dark theme.
// Each iframe carries its scene link in data-gamut-scene; the display options are added here.
(function () {
  "use strict";

  function sync() {
    const theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    document.querySelectorAll("iframe[data-gamut-scene]").forEach((frame) => {
      const src = `${frame.dataset.gamutScene}&lock=1&bg=transparent&theme=${theme}`;
      if (frame.getAttribute("src") === src) return;
      // The options live in the URL fragment, and changing only the fragment of a loaded frame
      // does not reload it: GAMUT reads them at start-up. A fresh frame forces a real load.
      const fresh = frame.cloneNode(false);
      fresh.setAttribute("src", src);
      frame.replaceWith(fresh);
    });
  }

  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync);
  else sync();
})();
