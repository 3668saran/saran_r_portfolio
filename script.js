// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("show");

    menuBtn.textContent =
        nav.classList.contains("show") ? "✕" : "☰";
});


// CLOSE MOBILE MENU

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {
        nav.classList.remove("show");
        menuBtn.textContent = "☰";
    });

});


// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".section, .overview-card, .skill-item, .project-card, .timeline-item"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});


// NAVIGATION ACTIVE STATE

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );

    });

});
