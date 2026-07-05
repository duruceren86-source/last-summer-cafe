const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach(item => observer.observe(item));

const cursorGlow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", event => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".menu-card");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;

    cards.forEach(card => {
      const isMatch = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hide", !isMatch);
    });
  });
});

const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");

form.addEventListener("submit", event => {
  event.preventDefault();
  note.textContent = "Rezervasyon talebin alındı. Tasarım demosunda mesaj gönderimi simüle edildi.";
  form.reset();
});