"use strict";

// Light and dark theme, using the same saved choice as the main site.
// Loaded in the head, so the theme is set before the page first paints.
(function() {
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try {
      var theme = localStorage.getItem("theme");
      return theme === "light" || theme === "dark" ? theme : null;
    } catch (e) {
      return null;
    }
  }

  function apply() {
    root.setAttribute("data-theme", saved() || (media.matches ? "dark" : "light"));
  }

  apply();
  media.addEventListener("change", apply);

  document.addEventListener("DOMContentLoaded", function() {
    var button = document.createElement("button");
    button.className = "theme-toggle";
    button.type = "button";
    button.title = "Toggle dark mode";
    button.setAttribute("aria-label", "Toggle dark mode");
    button.innerHTML =
      '<svg class="theme-toggle__sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<svg class="theme-toggle__moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
    button.addEventListener("click", function() {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
    document.querySelector(".site-header__inner").appendChild(button);
  });
})();
