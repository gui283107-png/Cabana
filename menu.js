const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("menu-principal");
const compactMenu = window.matchMedia("(max-width: 760px)");

function fecharMenu(devolverFoco = false) {
  menuToggle.setAttribute("aria-expanded", "false");
  if (devolverFoco) menuToggle.focus();
}

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  const aberto = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!aberto));
});
mainNav.addEventListener("click", (event) => {
  if (compactMenu.matches && event.target.closest("a")) fecharMenu(true);
});
document.addEventListener("click", (event) => {
  if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) fecharMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") fecharMenu(true);
});
compactMenu.addEventListener("change", () => fecharMenu());
