// Toggle menú hamburguesa
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
});

// Animación de barras de progreso
const progressBars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const value = entry.target.getAttribute("data-skill");
      entry.target.style.width = value + "%";
    }
  });
});

progressBars.forEach(bar => {
  observer.observe(bar);
});

// Validación de formulario
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("¡Gracias por tu mensaje! Te responderé pronto en breve.");
});
