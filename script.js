
const carousel = document.querySelector(".carousel");
const slides = carousel.querySelectorAll(".slide");

const previous = carousel.querySelector(".previous");
const next = carousel.querySelector(".next");

let currentSlide = 0;

// Display selected slide
function showSlide(index) {

    currentSlide =
        (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.hidden = i !== currentSlide;
    });

}

// Previous slide
previous.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

// Next slide
next.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

// Keyboard navigation
carousel.addEventListener("keydown", (event) => {

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous.focus();
        showSlide(currentSlide - 1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        next.focus();
        showSlide(currentSlide + 1);
    }

});

// Initialize carousel
showSlide(0);
