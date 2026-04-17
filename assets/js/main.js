// Mobile Nav
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

/* ==========================
   TESTIMONIAL SLIDER
=========================== */

let testimonialIndex = 0;
const testimonialElements = document.querySelectorAll(".testimonial");

function showNextTestimonial() {
    // Remove active class
    testimonialElements[testimonialIndex].classList.remove("active");

    // Increment index
    testimonialIndex = (testimonialIndex + 1) % testimonialElements.length;

    // Add active class to next
    testimonialElements[testimonialIndex].classList.add("active");
}

// Rotate every 4 seconds
if (testimonialElements.length > 0) {
    setInterval(showNextTestimonial, 4000);
}

// Simple testimonial slider (you will expand this later)
let current = 0;
const testimonials = document.querySelectorAll(".testimonial");

function rotateTestimonials() {
    testimonials[current].classList.remove("active");
    current = (current + 1) % testimonials.length;
    testimonials[current].classList.add("active");
}


setInterval(rotateTestimonials, 4000);