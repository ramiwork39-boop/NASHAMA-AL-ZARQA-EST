const langBtn = document.getElementById("langBtn");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
let currentLang = "ar";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach((el) => {
    el.innerHTML = el.dataset[lang];
  });
  langBtn.textContent = lang === "ar" ? "EN" : "عربي";
  menuToggle.setAttribute("aria-label", lang === "ar" ? "فتح القائمة" : "Open menu");
}
langBtn.addEventListener("click", () => setLanguage(currentLang === "ar" ? "en" : "ar"));

menuToggle.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
