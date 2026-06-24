
/* DARK-LIGHT MODE TOGGLE */
const body = document.querySelector("body"),
    nav = document.querySelector("nav"),
    modeToggle = document.querySelector(".dark-light"),
    searchToggle = document.querySelector(".searchBox"),
    // 1. Select the logo image element
    logoImg = document.querySelector(".logo img"); 
   
modeToggle.addEventListener("click" , () => {
    modeToggle.classList.toggle("active");
    body.classList.toggle("dark");

    // 2. Check if dark mode is active and change the src accordingly
    if (body.classList.contains("dark")) {
        logoImg.src = "logo.png"; // Source for dark mode
    } else {
        logoImg.src = "logo_black.png"; // Source for light mode
    }
});

/* HAMBURGER BUTTON */
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("active");
});


/* EMAIL BUTTON */
function openGmailPopup() {

    const gmailUrl =
    "https://accounts.google.com/AccountChooser?continue=" +
    encodeURIComponent(
        "https://mail.google.com/mail/?view=cm&fs=1&to=servantadvertising@gmail.com"
    );

    window.open(
        gmailUrl,
        "gmailPopup",
        "width=700,height=700,resizable=yes,scrollbars=yes"
    );
}

let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');

// Function to update the visibility of slides and dots
function showSlides(index) {
    // Loop back to start or end if index goes out of bounds
    if (index >= slides.length) { slideIndex = 0; }
    if (index < 0) { slideIndex = slides.length - 1; }

    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Add active class to the current slide and dot
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

// Next/Previous Controls
function moveSlide(step) {
    slideIndex += step;
    showSlides(slideIndex);
}

// Dot Controls
function currentSlide(index) {
    slideIndex = index;
    showSlides(slideIndex);
}
