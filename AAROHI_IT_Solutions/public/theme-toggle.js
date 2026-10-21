(() => {
  "use strict";
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll("[data-theme-choice]"));
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (!buttons.length) return;

  function setTheme(mode, savePreference = true) {
    const theme = mode === "day" ? "day" : "night";
    root.setAttribute("data-theme", theme);
    buttons.forEach((button) => {
      const selected = button.dataset.themeChoice === theme;
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute(
        "aria-label",
        selected
          ? `${theme === "day" ? "Sky Blue day" : "Graphite Ice night"} mode selected`
          : `Switch to ${theme === "day" ? "Graphite Ice night" : "Sky Blue day"} mode`
      );
    });
    if (themeMeta) themeMeta.setAttribute("content", theme === "day" ? "#DDE2E6" : "#222A32");
    if (savePreference) {
      try { localStorage.setItem("aarohi-theme-mode", theme); } catch (error) {}
    }
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => setTheme(button.dataset.themeChoice));
  });
  setTheme(root.getAttribute("data-theme") === "day" ? "day" : "night", false);
})();
