const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.querySelector(".slide-menu");

// Open menu
openBtn.addEventListener("click", () => {
  mobileMenu.style.right = "0";
  document.body.style.overflow = "hidden";
});

// Close menu
closeBtn.addEventListener("click", () => {
  mobileMenu.style.right = "-100%";
  document.body.style.overflow = "auto";
});
