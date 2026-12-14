(() => {
  "use strict";

  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-nav");

  if (toggle && navigation) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 981px)").matches) closeMenu();
    });
  }


  const whatsappPrompt = document.querySelector("#whatsapp-prompt");
  const whatsappClose = document.querySelector(".whatsapp-close");
  if (whatsappPrompt && whatsappClose) {
    whatsappClose.addEventListener("click", () => {
      whatsappPrompt.hidden = true;
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
