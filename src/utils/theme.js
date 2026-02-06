const STORAGE_KEY = "recipio-theme";

export function getTheme() {
  return localStorage.getItem(STORAGE_KEY) || "light";
}

export function toggleTheme() {
  const current = getTheme();
  const next = current === "light" ? "dark" : "light";
  localStorage.setItem(STORAGE_KEY, next);
  document.body.classList.toggle("dark", next === "dark");
  return next;
}

export function initTheme() {
  const theme = getTheme();
  document.body.classList.toggle("dark", theme === "dark");
}
