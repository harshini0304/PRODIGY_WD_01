const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = navbar.querySelector("ul");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Toggle menu on mobile
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("open");
});
