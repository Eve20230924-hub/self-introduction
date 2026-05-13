const themeToggleButton = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = Array.from(document.querySelectorAll(".content-section"));

if (savedTheme === "light") {
  document.body.classList.add("light");
}

themeToggleButton?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

const setActiveNav = (id) => {
  navLinks.forEach((link) => {
    const isTarget = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isTarget);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveNav(entry.target.id);
      }
    });
  },
  {
    root: null,
    threshold: 0.45,
    rootMargin: "-10% 0px -30% 0px",
  }
);

sections.forEach((section) => sectionObserver.observe(section));
