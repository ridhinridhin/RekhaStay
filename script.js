// ================================
// MOBILE MENU
// ================================
function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}


// ================================
// GALLERY SLIDER
// ================================
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 3000);


// ================================
// BOOKING POPUP
// ================================
function openBooking() {
    document.getElementById("bookingPopup").style.display = "flex";
}

function closeBooking() {
    document.getElementById("bookingPopup").style.display = "none";
}


// ================================
// COOKIE BANNER
// ================================
function acceptCookies() {
    document.getElementById("cookieBanner").style.display = "none";
}


// ================================
// HERO BACKGROUND SLIDER
// ================================
let heroSlides = document.querySelectorAll(".hero-slide");
let heroIndex = 0;

setInterval(() => {
    heroSlides[heroIndex].classList.remove("active");
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add("active");
}, 4000);


// ================================
// HEADER SCROLL EFFECT
// ================================
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > window.innerHeight - 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ================================
// NAV ACTIVE LINK ON SCROLL
// ================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});


// ================================
// HERO BUTTONS COLOR EXCHANGE
// ================================
const bookBtn = document.querySelector(".book-btn");
const messageBtn = document.querySelector(".message-btn");

// Store original colors
const bookOriginal = { bg: "#d4af37", color: "#000" };
const messageOriginal = { bg: "transparent", color: "#d4af37" };

// Swap function
function swapColors(onHover) {
    if(onHover) {
        bookBtn.style.backgroundColor = messageOriginal.bg;
        bookBtn.style.color = messageOriginal.color;

        messageBtn.style.backgroundColor = bookOriginal.bg;
        messageBtn.style.color = bookOriginal.color;
    } else {
        bookBtn.style.backgroundColor = bookOriginal.bg;
        bookBtn.style.color = bookOriginal.color;

        messageBtn.style.backgroundColor = messageOriginal.bg;
        messageBtn.style.color = messageOriginal.color;
    }
}

// Add hover events
bookBtn.addEventListener("mouseenter", () => swapColors(true));
bookBtn.addEventListener("mouseleave", () => swapColors(false));
messageBtn.addEventListener("mouseenter", () => swapColors(true));
messageBtn.addEventListener("mouseleave", () => swapColors(false));


