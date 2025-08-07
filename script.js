// Dark Mode Toggle
const darkBtn = document.getElementById("darkModeToggle");
const body = document.body;
let darkMode = false;

// cek preferensi sebelumnya
if (localStorage.getItem("dark-mode") === "enabled") {
  body.classList.add("dark");
  darkBtn.textContent = "☀️";
  darkMode = true;
}

darkBtn.addEventListener("click", () => {
  darkMode = !darkMode;
  if (darkMode) {
    body.classList.add("dark");
    darkBtn.textContent = "☀️";
    localStorage.setItem("dark-mode", "enabled");
  } else {
    body.classList.remove("dark");
    darkBtn.textContent = "🌙";
    localStorage.setItem("dark-mode", "disabled");
  }
});

// Highlight nav
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 90;
  navLinks.forEach((link) => {
    let section = document.querySelector(link.hash);
    if (!section) return;
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});

// Pastikan ini di bawah script.js utama Anda
const sections = document.querySelectorAll(".section-animate");

function revealSections() {
  const windowHeight = window.innerHeight;
  sections.forEach((section) => {
    const pos = section.getBoundingClientRect().top;
    if (pos < windowHeight - 100) {
      section.classList.add("section-visible");
    } else {
      section.classList.remove("section-visible");
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("DOMContentLoaded", revealSections);
