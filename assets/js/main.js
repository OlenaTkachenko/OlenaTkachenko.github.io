const yearElement = document.querySelector("[data-current-year]");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

document.querySelectorAll(".kitty-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("kitty-mode");
    button.setAttribute("aria-pressed", String(enabled));
  });
});
