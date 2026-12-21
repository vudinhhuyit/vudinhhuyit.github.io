// Every page carries Vietnamese and English; this picks which one shows.
// Order: ?lang= in the address, the last choice, the browser's language, then English.
(function () {
  var root = document.documentElement;

  function isSupported(value) {
    return value === "vi" || value === "en";
  }

  function remember(value) {
    try { localStorage.setItem("lang", value); } catch (error) { /* private mode */ }
  }

  function remembered() {
    try { return localStorage.getItem("lang"); } catch (error) { return null; }
  }

  var asked = new URLSearchParams(location.search).get("lang");
  if (isSupported(asked)) remember(asked);
  var choices = [asked, remembered(), (navigator.language || "").slice(0, 2)];
  root.lang = choices.filter(isSupported)[0] || "en";

  function apply(language) {
    root.lang = language;
    document.title = root.getAttribute("data-title-" + language) || document.title;
    document.querySelectorAll("img[data-alt-en]").forEach(function (image) {
      if (!image.dataset.altVi) image.dataset.altVi = image.alt;
      image.alt = language === "vi" ? image.dataset.altVi : image.dataset.altEn;
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === language));
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.lang);
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        remember(button.dataset.setLang);
        apply(button.dataset.setLang);
      });
    });
  });
})();
