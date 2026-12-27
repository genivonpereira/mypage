// Tema claro/escuro com o atributo data-bs-theme do Bootstrap
const html = document.documentElement;
const icon = document.getElementById("theme-icon");
function setTheme(theme) {
  html.setAttribute("data-bs-theme", theme);
  icon.className =
    "fa-solid " + (theme === "dark" ? "fa-sun" : "fa-moon");
}
setTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");
document.getElementById("theme-toggle").addEventListener("click", () => {
  const theme =
    html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  setTheme(theme);
});

// Fecha o menu mobile ao clicar em um link
document.querySelectorAll("#menu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    bootstrap.Collapse.getInstance(
      document.getElementById("menu"),
    )?.hide();
  });
});
