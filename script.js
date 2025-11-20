// function showPopup(modalId) {
//     const modalEl = document.getElementById(modalId);
//     if (modalEl) {
//         const modal = new bootstrap.Modal(modalEl);
//         modal.show();
//     } else {
//         console.error(`Popup with id "${modalId}" not found.`);
//     }
// }



// Sticky Header
window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// // Testimonial Slider
// const testimonialContainer = document.getElementById('testimonialContainer');
// const prevBtn = document.getElementById('prevBtn');
// const nextBtn = document.getElementById('nextBtn');
// let currentIndex = 0;
// const testimonials = document.querySelectorAll('.testimonial');
// const totalTestimonials = testimonials.length;

// function updateSlider() {
//     testimonialContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
// }

// function nextSlide() {
//     currentIndex = (currentIndex + 1) % totalTestimonials;
//     updateSlider();
// }

// function prevSlide() {
//     currentIndex = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
//     updateSlider();
// }

// nextBtn.addEventListener('click', nextSlide);
// prevBtn.addEventListener('click', prevSlide);

// // Auto slide
// setInterval(nextSlide, 5000);

// Testimonial Slider
const testimonialContainer = document.getElementById('testimonialContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
const testimonials = document.querySelectorAll('.testimonial');
const totalTestimonials = testimonials.length;

function updateSlider() {
    testimonialContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalTestimonials;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
    updateSlider();
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Auto slide
setInterval(nextSlide, 5000);


// -----------------------------------------
// 👉 Swipe Left / Right Support
// -----------------------------------------

let startX = 0;
let endX = 0;

// Touch Start
testimonialContainer.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

// Touch Move (optional to track movement)
testimonialContainer.addEventListener("touchmove", (e) => {
    endX = e.touches[0].clientX;
});

// Touch End – Decide Swipe
testimonialContainer.addEventListener("touchend", () => {
    let diff = startX - endX;

    if (diff > 50) {
        // Swipe left → next slide
        nextSlide();
    } else if (diff < -50) {
        // Swipe right → previous slide
        prevSlide();
    }
});


// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('feature-card')) {
                entry.target.classList.add('animate-fadeInUp');
            } else if (entry.target.classList.contains('about-image')) {
                entry.target.classList.add('animate-slideInLeft');
            } else if (entry.target.classList.contains('about-text')) {
                entry.target.classList.add('animate-slideInRight');
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
});

document.querySelector('.about-image') && observer.observe(document.querySelector('.about-image'));
document.querySelector('.about-text') && observer.observe(document.querySelector('.about-text'));

