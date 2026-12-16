/* Ponto de entrada: inicializa navegação, ano, catálogo e efeitos da página. */
import { initReveal } from "./animations.js";
import { initParallax } from "./parallax.js";
import { renderCatalog } from "./catalog.js";
import { initQuoteForm } from "./form.js";

const menuButton = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-nav]");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const header = document.querySelector("[data-header]");
const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

renderCatalog(document.querySelector("[data-catalog]"));
initReveal();
initParallax();
initQuoteForm();
