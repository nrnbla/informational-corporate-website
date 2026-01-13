// Hamburger & side menu
const hamburger = document.getElementById("hamburger");
const sideMenu = document.getElementById("side-menu");
const closeBtn = document.getElementById("close-btn");

// open side menu
hamburger.addEventListener("click", () => {
  sideMenu.classList.add("active");
  sideMenu.style.width = "250px";
});

// close side menu
closeBtn.addEventListener("click", () => {
  sideMenu.classList.remove("active");
  sideMenu.style.width = "0";
});

// toggle dropdown inside mobile slide-in
const mobileDropdownBtn = document.querySelectorAll(".mobile-dropdown-btn");

mobileDropdownBtn.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("active");
  });
});

// Image Slider
let slideIndex = 0;
showSlides();

function showSlides() {
  let slides = document.querySelectorAll(".slide");
  slides.forEach(slide => slide.style.display = "none");
  slideIndex++;
  if(slideIndex > slides.length) { slideIndex = 1 }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

document.addEventListener("DOMContentLoaded", function() {
    const accBtns = document.querySelectorAll(".accordion-btn");

    accBtns.forEach(btn => {
        btn.addEventListener("click", function(e) {
            e.stopPropagation(); // stop interference
            this.classList.toggle("active");
            const content = this.nextElementSibling;
            if(content.style.maxHeight){
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});



