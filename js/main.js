(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const iconMenu = document.getElementById("icon-menu");
    const iconClose = document.getElementById("icon-close");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (!menuBtn || !mobileMenu) return;

    function toggleMenu(forceState) {
      const isExpanded =
        typeof forceState === "boolean"
          ? forceState
          : menuBtn.getAttribute("aria-expanded") !== "true";

      menuBtn.setAttribute("aria-expanded", String(isExpanded));
      mobileMenu.classList.toggle("hidden", !isExpanded);
      iconMenu.classList.toggle("hidden", isExpanded);
      iconClose.classList.toggle("hidden", !isExpanded);
    }

    menuBtn.addEventListener("click", () => toggleMenu());

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });

    // Close mobile menu on Escape key for keyboard accessibility
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        toggleMenu(false);
        menuBtn.focus();
      }
    });
  });
})();