const themeButton = document.querySelector(".theme-toggle");
const themeIcon = themeButton.querySelector("span");
const themeStorageKey = "cabana-theme";

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.title = dark ? "Ativar modo claro" : "Ativar modo escuro";
  themeIcon.textContent = dark ? "☀" : "☾";
}

try {
  applyTheme(localStorage.getItem(themeStorageKey) === "dark");
} catch {
  applyTheme(false);
}

themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  applyTheme(dark);
  try {
    localStorage.setItem(themeStorageKey, dark ? "dark" : "light");
  } catch {
    // A troca também funciona em navegadores que bloqueiam armazenamento local.
  }
});
