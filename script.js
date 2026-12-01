

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const typingText = document.getElementById("typingText");

// Dark and Light Mode

function updateThemeIcon() {
    const isLight = document.body.classList.contains("light-mode");

    themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

if (localStorage.getItem("portfolioTheme") === "light") {
    document.body.classList.add("light-mode");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    localStorage.setItem(
        "portfolioTheme",
        document.body.classList.contains("light-mode")
            ? "light"
            : "dark"
    );

    updateThemeIcon();
});

// Mobile Navigation

menuToggle.setAttribute("aria-expanded", "false");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Typing Animation

const roles = [
    "Frontend Developer",
    "Java Programmer",
    "Python Programmer",
    "AI Enthusiast",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        speed = 1800;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 300;
    } else {
        charIndex += isDeleting ? -1 : 1;
    }

    setTimeout(typeEffect, speed);
}

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion) {
    typeEffect();
}

// Back to Top Button

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });
});

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".section-title, .stat-card, .timeline-card, .skill-card, " +
    ".project-card, .experience-card, .certificate-card, " +
    ".resume-content, .contact-card"
);

if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

// Active Navigation Link

const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
    let current = "home";

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 150) {
            current = section.id;
        }
    });

    if (window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5) {
        current = "contact";
    }

    links.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();
