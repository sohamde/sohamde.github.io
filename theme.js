(() => {
  const root = document.documentElement;
  const storageKey = "sohamde-theme";

  // Apply a returning visitor's choice before the stylesheet paints.
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {
    // The switch still works in browsers with storage disabled.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-switch");

    function updateLabel() {
      const label = root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      button.setAttribute("aria-label", label);
      button.title = label;
    }

    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      updateLabel();
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Keep the chosen theme for this visit.
      }
    });

    updateLabel();
    button.hidden = false;
  });
})();
