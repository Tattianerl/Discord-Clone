// Animação das seções
const elements = document.querySelectorAll('.animate');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.animation = "fadeInUp 1s forwards";
    }
  });
}, {threshold: 0.2});
elements.forEach(el => observer.observe(el));

// Menu hamburguer
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

// Fechar menu ao clicar em um link (mobile)
const navItems = navLinks.querySelectorAll("a");
navItems.forEach(item => {
  item.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});
