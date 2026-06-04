const themeSelect = document.getElementById("themeSelect");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");

themeSelect.addEventListener("change", function () {
  document.body.className = "";

  if (themeSelect.value === "blue") {
    document.body.classList.add("blue-theme");
  } else if (themeSelect.value === "green") {
    document.body.classList.add("green-theme");
  } else if (themeSelect.value === "dark") {
    document.body.classList.add("dark-theme");
  } else if (themeSelect.value === "light") {
    document.body.classList.add("light-theme");
  }

  localStorage.setItem("portfolioTheme", themeSelect.value);
});

window.addEventListener("load", function () {
  const savedTheme = localStorage.getItem("portfolioTheme") || "purple";
  themeSelect.value = savedTheme;
  themeSelect.dispatchEvent(new Event("change"));
});

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you! Your message has been received.");
  contactForm.reset();
});