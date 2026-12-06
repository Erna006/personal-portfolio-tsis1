(function () {
  const STORAGE_KEY = "ys_portfolio_lang";
  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "en";

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (e) {
      console.warn("localStorage unavailable, falling back to default language.");
    }
    return DEFAULT_LANG;
  }

  function applyTranslations(lang) {
    const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const dictionary = TRANSLATIONS[targetLang];
    if (!dictionary) return;

    // Update <html lang="..."> for screen readers and search engines
    document.documentElement.lang = targetLang;

    // Update all text elements mapped via data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dictionary[key] !== undefined) {
        el.textContent = dictionary[key];
      }
    });

    // Update localized aria-labels
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dictionary[key] !== undefined) {
        el.setAttribute("aria-label", dictionary[key]);
      }
    });

    // Update active state on language buttons
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang-btn") === targetLang;
      btn.setAttribute("aria-pressed", String(isSelected));
      if (isSelected) {
        btn.classList.add("bg-white", "text-slate-900", "shadow-sm");
        btn.classList.remove("text-slate-600");
      } else {
        btn.classList.remove("bg-white", "text-slate-900", "shadow-sm");
        btn.classList.add("text-slate-600");
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, targetLang);
    } catch (e) {
      // Ignore storage quota or private-mode restrictions
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initialLang = getSavedLanguage();
    applyTranslations(initialLang);

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenLang = btn.getAttribute("data-lang-btn");
        applyTranslations(chosenLang);
      });
    });
  });
})();